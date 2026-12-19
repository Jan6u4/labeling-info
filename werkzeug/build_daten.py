#!/usr/bin/env python3
"""Builds daten/laender/XX.json, daten/laender.json and daten/news.json from the
knowledge base in wissen/ (Markdown, one statement block per '### ID – title').
Run from the repository root:  python3 werkzeug/build_daten.py
"""
import json, re, glob, os, datetime

HEUTE = os.environ.get("DATENSTAND", datetime.date.today().isoformat())
NAMEN = {"AT":"Österreich","BE":"Belgien","BG":"Bulgarien","CY":"Zypern","CZ":"Tschechien","DE":"Deutschland",
 "DK":"Dänemark","EE":"Estland","ES":"Spanien","FI":"Finnland","FR":"Frankreich","GR":"Griechenland","HR":"Kroatien",
 "HU":"Ungarn","IE":"Irland","IS":"Island","IT":"Italien","LI":"Liechtenstein","LT":"Litauen","LU":"Luxemburg",
 "LV":"Lettland","MT":"Malta","NL":"Niederlande","NO":"Norwegen","PL":"Polen","PT":"Portugal","RO":"Rumänien",
 "SE":"Schweden","SI":"Slowenien","SK":"Slowakei","CH":"Schweiz","UK":"Vereinigtes Königreich"}
GRUPPEN = {**{c:["Nordics"] for c in ["SE","DK","NO","FI","IS"]}, **{c:["Benelux"] for c in ["BE","NL","LU"]},
           **{c:["Baltics"] for c in ["EE","LV","LT"]}}
URL = re.compile(r'https?://[^\s)|>\]"`]+')
FELD = re.compile(r'^- (Requirement|Applies to|Mandatory wording|Symbol/icon|Details|Source|Status):\s?(.*)$')
MON = {m:i+1 for i,m in enumerate(["january","february","march","april","may","june","july","august","september","october","november","december"])}

THEMEN = [("bluebox","Blue box / national particulars"),("symbols","Symbols and pictograms"),("safety-features","Safety features"),
 ("braille","Braille"),("mockups","Mock-ups and artwork"),("text-changes","Text changes"),("leaflet","Package leaflet"),
 ("multi-country-packs","Multi-country packs"),("otc","OTC"),("adr-reporting","ADR reporting (Appendix V)"),
 ("languages","Languages"),("authority","Authority and legal basis"),("upcoming","Upcoming changes"),("other","Other")]
BLUEBOX = "https://www.hma.eu/fileadmin/dateien/Human_Medicines/CMD_h_/procedural_guidance/Application_for_MA/CMDh_258_2012_Rev28_2026_10_clean_-_BlueBox_requirements.pdf"

def thema_aus_id(i):
    rest = i[3:]
    for k, name in THEMEN:
        if rest == k or rest.startswith(k + "-"): return name
    return "Other"

def text(s):
    """plain text for the site: drop Markdown emphasis and code marks"""
    return re.sub(r'\*\*|`', '', s).strip()

def kurznamen(zeilen):
    """'- **Name** = long title – URL' lines at the top of a country file -> {name: url}"""
    out = {}
    for z in zeilen:
        if z.startswith("## "): break
        for m in re.finditer(r'\*\*([^*]+)\*\*\s*=\s*(.*?)(?=;\s*\*\*[^*]+\*\*\s*=|$)', z):
            u = URL.findall(m[2])
            if u: out[m[1].strip()] = sauber(u[0]).split("#")[0]
    return out

def link_ableiten(dok, namen):
    """find the first known short name (or the CMDh blue-box number) in the source text and build its link"""
    kand = dict(namen); kand.setdefault("CMDh/258/2012", BLUEBOX); kand.setdefault("Blue box Rev. 28", BLUEBOX); kand.setdefault("Blue-box", BLUEBOX)
    best = None
    for name, url in kand.items():
        pos = dok.find(name)
        if pos >= 0 and (best is None or pos < best[0]): best = (pos, name, url)
    if not best: return None
    pos, name, url = best
    nach = dok[pos + len(name): pos + len(name) + 60].split(";")[0]
    m = re.search(r'#page=(\d+)', nach) or re.search(r'\bpp?\.\s*(\d+)', nach)
    if m and ".pdf" in url.lower(): url += "#page=" + m[1]
    return url

def leer(s): return s.strip() in ("", "–", "-", "—")
def sauber(u): return u.rstrip(".,;:")

def bereich(seg):
    s = seg.lower(); out = []
    if re.search(r'\bsmpc\b', s): out.append("smpc")
    if re.search(r'\bpl\b|leaflet', s): out.append("packungsbeilage")
    if re.search(r'\binner\b|blister|immediate|primary', s): out.append("primaerpackmittel")
    if re.search(r'\bouter\b|blue box|pack\b|carton|label', s): out.append("aeussere_umhuellung")
    if re.search(r'process|artwork|mock', s) or not out: out.append("prozess")
    return out

def verfahren(seg):
    v = [x for x in ["NP","MRP","DCP","CP"] if re.search(r'\b'+x+r'\b', seg)]
    if re.search(r'\bnational\b', seg, re.I) and "NP" not in v: v.insert(0, "NP")
    return v or None

def abgabe(seg):
    rx = bool(re.search(r'\brx\b|prescription-only|\bpom\b', seg, re.I)); otc = bool(re.search(r'\botc\b|non-prescription', seg, re.I))
    if rx and not otc: return ["rx"]
    if otc and not rx: return ["otc"]
    return None

def herkunft(src):
    if re.search(r'\b(Act|Law|Decree|Regulation|Directive|Ordinance|Order|Code|Gesetz|Verordnung|AMG|BEK|Royal|Lei|Ley|Legge|D\.Lgs|Pravilnik|Rozporz)', src) or "§" in src:
        return "legislation"
    return "authority_guidance"

def datum_iso(s):
    s = s.strip()
    m = re.match(r'^(\d{1,2})\.(\d{1,2})\.(\d{4})$', s)
    if m: return f"{m[3]}-{int(m[2]):02d}-{int(m[1]):02d}"
    m = re.match(r'^(\d{1,2}) (\w+) (\d{4})$', s)
    if m and m[2].lower()[:3] in {k[:3] for k in MON}:
        mo = next(v for k,v in MON.items() if k[:3]==m[2].lower()[:3]); return f"{m[3]}-{mo:02d}-{int(m[1]):02d}"
    m = re.match(r'^(\w+) (\d{4})$', s)
    if m and m[1].lower() in MON: return f"{m[2]}-{MON[m[1].lower()]:02d}"
    m = re.match(r'^(\d{1,2})[./](\d{4})$', s)
    if m: return f"{m[2]}-{int(m[1]):02d}"
    m = re.match(r'^(\d{4})(-\d{2})?(-\d{2})?$', s)
    if m: return s
    return None

def lies_land(pfad):
    code = os.path.basename(pfad)[:2]
    zeilen = open(pfad, encoding="utf-8").read().splitlines()
    namen = kurznamen(zeilen)
    angaben, news, thema, akt, feld, modus = [], [], "General", None, None, "angaben"
    def fertig():
        nonlocal akt
        if akt and "Requirement" in akt["f"]: angaben.append(akt)
        akt = None
    for z in zeilen:
        if z.startswith("## "):
            fertig(); t = z[3:].strip()
            if t.lower().startswith("authority updates"): modus = "news"
            elif t.lower().startswith(("sources","open points")): modus = "ende"
            else: modus = "angaben"; thema = re.sub(r'^\d+\.\s*', '', t)
            continue
        if modus == "news":
            m = re.match(r'^- (.+?) [–-] (.+)$', z)
            if m and datum_iso(m[1]): news.append((datum_iso(m[1]), m[2]))
            continue
        if modus != "angaben": continue
        m = re.match(r'^### ([A-Z]{2}-[A-Za-z0-9\-]+)\s*(?:[–-]\s*(.*))?$', z)
        if m:
            fertig(); akt = {"id": m[1], "titel": (m[2] or "").strip(), "thema": thema, "f": {}}; feld = None; continue
        if akt is None: continue
        m = FELD.match(z)
        if m: feld = m[1]; akt["f"][feld] = m[2].strip(); continue
        if feld and z.strip() and not z.startswith("#"): akt["f"][feld] += " " + z.strip()
    fertig()
    return code, angaben, news, namen

def angabe_json(a, namen):
    f = a["f"]; teile = [t.strip() for t in f.get("Applies to", "").split(";")] + ["", "", ""]
    src = f.get("Source", ""); links = [sauber(u) for u in URL.findall(src)]
    dok = re.sub(r'\s*[–-]\s*$', '', URL.sub('', src)).strip()
    dok = re.sub(r'\s+[–-]\s+;', ' ;', dok); dok = re.sub(r'\s{2,}', ' ', dok).strip(" ;–-")
    status = f.get("Status", "").lower()
    tv = f.get("Mandatory wording", ""); sym = f.get("Symbol/icon", "")
    titel = text(a["titel"]) or a["id"]
    dok = text(re.sub(r'\(?#page=\d+\)?', '', dok)).strip(" ,;")
    abgeleitet = False
    if not links:
        u = link_ableiten(text(src), namen)
        if u: links, abgeleitet = [u], True
    return {
        "id": a["id"], "thema": thema_aus_id(a["id"]), "bereich": bereich(teile[0]), "angabe": titel,
        "anforderung": "siehe_text", "kategorie": "nationale_vorgabe",
        "verfahren": verfahren(teile[1]), "abgabestatus": abgabe(teile[2] or teile[1]), "multipack": "je_land",
        "kurz": text(f.get("Requirement", "")), "details": "" if leer(f.get("Details", "")) else text(f["Details"]),
        "textvorgabe": None if leer(tv) else text(tv), "symbol": None if leer(sym) else text(sym),
        "herkunft": herkunft(src),
        "quelle": {"dokument": dok or "Source missing", "abschnitt": None, "link": links[0] if links else None},
        "weitere_links": links[1:], "link_abgeleitet": abgeleitet,
        "stand": HEUTE[:7], "zuletzt_geprueft": HEUTE, "geaendert_am": HEUTE,
        "status": "belegt" if status.startswith("verified") else "zu_pruefen",
    }

def news_json(code, datum, t, n):
    links = [sauber(u) for u in URL.findall(t)]
    t = text(URL.sub('', t))
    teile = [x.strip(" .–-") for x in re.split(r'\s[–-](?:\s|$)', t) if x.strip(" .–-") and "quellen/" not in x and "../" not in x]
    kopf = teile[0] if teile else t
    m = re.match(r'^([^:]{2,40}):\s*(.+)$', kopf)
    behoerde, kopf = (m[1].strip(), m[2].strip()) if m else ("", kopf)
    rest = teile[1:]
    if not rest:
        s = re.split(r'(?<=[.!?])\s+', kopf, maxsplit=1)
        kopf, rest = s[0].rstrip("."), ([s[1]] if len(s) > 1 else [])
    return {"id": f"{datum}-{code}-{n:02d}", "datum": datum, "land": code, "behoerde": behoerde, "thema": "Authority update",
            "titel": kopf, "kurz": " – ".join(rest), "herkunft": "authority_notice",
            "inkrafttreten": None, "uebergangsfrist": None,
            "quelle": {"dokument": behoerde or "Authority website", "abschnitt": None, "link": links[0] if links else None},
            "lexikon_ids": []}

def main():
    liste, alle_news, summe = [], [], 0
    reihenfolge = [c for c in NAMEN]
    for code in reihenfolge:
        pfad = f"wissen/laender/{code}.md"
        if not os.path.exists(pfad): continue
        code, angaben, news, namen = lies_land(pfad)
        ids = set(); out = []
        for a in angaben:
            j = angabe_json(a, namen)
            k = 2
            while j["id"] in ids:  # same ID used twice in the source file: keep both, number the later one
                print("note: duplicate id", j["id"]); j["id"] = f"{a['id']}-{k}"; k += 1
            ids.add(j["id"]); out.append(j)
        summe += len(out)
        land = {"format": "labeling-info-land", "format_version": 1,
                "land": {"code": code, "name": NAMEN[code], "region": "Nicht EU/EWR" if code in ("CH","UK") else "EU/EWR",
                         "gruppen": GRUPPEN.get(code, [])},
                "datenstand": {"kennung": HEUTE + "a", "zuletzt_aktualisiert": HEUTE,
                               "basis": f"Knowledge base wissen/laender/{code}.md (research {HEUTE})"},
                "angaben": out}
        json.dump(land, open(f"daten/laender/{code}.json", "w", encoding="utf-8"), ensure_ascii=False, indent=2)
        liste.append({"code": code, "name": NAMEN[code], "region": land["land"]["region"], "gruppen": land["land"]["gruppen"],
                      "datei": f"laender/{code}.json", "zuletzt_aktualisiert": HEUTE})
        for n, (d, t) in enumerate(news, 1): alle_news.append(news_json(code, d, t, n))
    json.dump({"format": "labeling-info-laenderliste", "format_version": 1, "laender": liste},
              open("daten/laender.json", "w", encoding="utf-8"), ensure_ascii=False, indent=2)
    alle_news.sort(key=lambda n: n["datum"], reverse=True)
    json.dump({"format": "labeling-info-news", "format_version": 1, "eintraege": alle_news},
              open("daten/news.json", "w", encoding="utf-8"), ensure_ascii=False, indent=2)
    print(len(liste), "countries,", summe, "items,", len(alle_news), "news")

if __name__ == "__main__":
    main()
