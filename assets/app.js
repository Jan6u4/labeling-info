/* Labeling-Info (EU) – statische Seite, kein Server, keine Build-Tools.
   Datenformat: siehe docs/datenformat.md.
   Arbeitsstand wird NICHT im Browser gespeichert, nur als Datei (Speichern/Öffnen). */
'use strict';

/* ---------- Feste Listen ---------- */

const LAENDER_ALLE = [
  ['BE', 'Belgien'], ['BG', 'Bulgarien'], ['DK', 'Dänemark'], ['DE', 'Deutschland'], ['EE', 'Estland'],
  ['FI', 'Finnland'], ['FR', 'Frankreich'], ['GR', 'Griechenland'], ['IE', 'Irland'], ['IS', 'Island'],
  ['IT', 'Italien'], ['HR', 'Kroatien'], ['LV', 'Lettland'], ['LI', 'Liechtenstein'], ['LT', 'Litauen'],
  ['LU', 'Luxemburg'], ['MT', 'Malta'], ['NL', 'Niederlande'], ['NO', 'Norwegen'], ['AT', 'Österreich'],
  ['PL', 'Polen'], ['PT', 'Portugal'], ['RO', 'Rumänien'], ['SE', 'Schweden'], ['SK', 'Slowakei'],
  ['SI', 'Slowenien'], ['ES', 'Spanien'], ['CZ', 'Tschechien'], ['HU', 'Ungarn'], ['CY', 'Zypern'],
  ['CH', 'Schweiz'], ['UK', 'Vereinigtes Königreich']
].map(([code, name]) => ({
  code, name,
  region: (code === 'CH' || code === 'UK') ? 'Nicht EU/EWR' : 'EU/EWR',
  gruppen: ['SE', 'DK', 'NO', 'FI', 'IS'].includes(code) ? ['Nordics'] : ['BE', 'NL', 'LU'].includes(code) ? ['Benelux'] : []
}));

const GRUPPEN_VORLAGEN = {
  Nordics: ['SE', 'DK', 'NO', 'FI', 'IS'],
  Benelux: ['BE', 'NL', 'LU']
};

const VERFAHREN = [
  { id: 'NP', name: 'NP', titel: 'Nationales Verfahren' },
  { id: 'MRP', name: 'MRP', titel: 'Verfahren der gegenseitigen Anerkennung' },
  { id: 'DCP', name: 'DCP', titel: 'Dezentrales Verfahren' },
  { id: 'CP', name: 'CP', titel: 'Zentrales Verfahren – Inhalte folgen' }
];

const BEREICHE = [
  { id: 'aeussere_umhuellung', name: 'Äußere Umhüllung', en: 'outer packaging' },
  { id: 'primaerpackmittel', name: 'Primärpackmittel', en: 'inner packaging' },
  { id: 'packungsbeilage', name: 'Packungsbeilage', en: 'PL' },
  { id: 'smpc', name: 'Fachinformation', en: 'SmPC' }
];

const TXT = {
  anforderung: { pflicht: 'Pflicht', nicht_gefordert: 'Nicht gefordert', nicht_erwuenscht: 'Nicht erwünscht' },
  kategorie: { eu_standard: 'EU-Standard', nationale_vorgabe: 'Nationale Vorgabe', besonderheit: 'Besonderheit', offen: 'Offen' },
  herkunft: { legislation: 'Legislation', authority_guidance: 'Authority Guidance', authority_notice: 'Authority Notice', experience: 'Experience' },
  status: { belegt: 'Belegt', zu_pruefen: 'Zu prüfen', platzhalter: 'Platzhalter' },
  abgabe: { rx: 'Verschreibungspflichtig (Rx)', otc: 'Nicht verschreibungspflichtig (OTC)', '': 'Noch offen' },
  abgabeKurz: { rx: 'Rx', otc: 'OTC', '': 'offen' },
  multipack: { einmal_fuer_alle: 'Einmal für alle', je_land: 'Je Land eigenes Feld' }
};

/* ---------- Zustand ---------- */

const daten = {
  laender: new Map(),      // code -> Länderdatei (geladen)
  uebersicht: [],          // aus laender.json
  news: [],
  allgemein: null,
  fehler: []
};

function leererArbeitsstand() {
  return {
    verfahren: 'DCP',
    bereiche: BEREICHE.map(b => b.id),
    laender: [],             // { code, abgabestatus, datenstand_kennung }
    packungsgruppen: [],     // { name, laender, nur_englisch }
    haekchen: new Set()
  };
}

let stand = leererArbeitsstand();
let ungespeichert = false;
const ui = {
  aktivLand: null,
  markiert: new Set(),       // Angaben, die sich seit dem Speichern geändert haben
  markiertLaender: new Set(),
  dateiName: null,
  vergleichNurUnterschiede: false,
  multipackGruppe: 0,
  lexikonModus: 'seite',
  lexikonLand: null,
  lexikonRegion: '',
  lexikonNurAbweichung: false,
  lexikonNurMitDaten: true,
  newsLand: '',
  newsThema: '',
  newsNurNeu: false
};

/* ---------- Hilfen ---------- */

const $ = sel => document.querySelector(sel);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

function datum(s) {
  if (!s) return '–';
  const m = String(s).match(/^(\d{4})(?:-(\d{2}))?(?:-(\d{2}))?/);
  if (!m) return esc(s);
  if (m[3]) return `${m[3]}.${m[2]}.${m[1]}`;
  if (m[2]) return `${m[2]}/${m[1]}`;
  return m[1];
}

function heute() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function isoMitZone(d = new Date()) {
  const p = n => String(n).padStart(2, '0');
  const off = -d.getTimezoneOffset();
  const sign = off >= 0 ? '+' : '-';
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}T${p(d.getHours())}:${p(d.getMinutes())}:${p(d.getSeconds())}${sign}${p(Math.floor(Math.abs(off) / 60))}:${p(Math.abs(off) % 60)}`;
}

/* Datum JJJJ, JJJJ-MM oder JJJJ-MM-TT auf vergleichbare Form bringen */
function datumsSchluessel(s, ende) {
  if (!s) return '';
  const t = String(s).slice(0, 10);
  if (t.length === 4) return t + (ende ? '-12-31' : '-01-01');
  if (t.length === 7) return t + (ende ? '-31' : '-01');
  return t;
}

function monateSeit(s) {
  if (!s) return Infinity;
  const k = datumsSchluessel(s, true);
  const d = new Date(k + 'T00:00:00');
  return (Date.now() - d.getTime()) / (1000 * 60 * 60 * 24 * 30.44);
}

const landInfo = code => {
  const d = daten.laender.get(code);
  const basis = LAENDER_ALLE.find(l => l.code === code) || { code, name: code, region: '', gruppen: [] };
  return d ? { ...basis, ...d.land } : basis;
};
const landName = code => landInfo(code).name;
const hatDaten = code => daten.laender.has(code);
const angabenVon = code => (daten.laender.get(code)?.angaben) || [];
const schluessel = a => a.id.replace(/^[A-Z]{2}-/, '');
const landAusId = id => id.slice(0, 2);
const gewaehlt = code => stand.laender.find(l => l.code === code);

function markiereUngespeichert(wert = true) {
  ungespeichert = wert;
  $('#ungespeichert').hidden = !wert;
}

/* Gilt eine Angabe für den aktuellen Arbeitsstand? */
function gilt(a, code) {
  if (a.verfahren && !a.verfahren.includes(stand.verfahren)) return false;
  const l = gewaehlt(code);
  const abgabe = l ? l.abgabestatus : '';
  if (a.abgabestatus && abgabe && !a.abgabestatus.includes(abgabe)) return false;
  if (!a.bereich.some(b => stand.bereiche.includes(b))) return false;
  return true;
}
const geltendeAngaben = code => angabenVon(code).filter(a => gilt(a, code));

/* ---------- Bausteine für die Anzeige ---------- */

const badge = (klasse, text, titel) => `<span class="badge ${klasse}"${titel ? ` title="${esc(titel)}"` : ''}>${esc(text)}</span>`;
const herkunftBadge = h => badge('h-' + h, TXT.herkunft[h] || h, 'Herkunft der Angabe');
const anforderungBadge = a => badge('a-' + a, TXT.anforderung[a] || a);
const statusBadge = s => s === 'belegt' ? '' : badge('s-' + s, TXT.status[s] || s, 'Prüfstatus der Angabe');
const kategorieBadge = k => k ? badge('k-' + k, TXT.kategorie[k] || k) : '';

function quelleHtml(q, stand_, geprueft) {
  if (!q) return '<div class="quelle quelle-fehlt">Quelle fehlt</div>';
  const teile = [esc(q.dokument)];
  if (q.abschnitt) teile.push(esc(q.abschnitt));
  const link = q.link
    ? ` · <a href="${esc(q.link)}" target="_blank" rel="noopener noreferrer">Quelle öffnen ↗</a>`
    : ' · <span class="quelle-fehlt">Link fehlt noch</span>';
  const zeit = [];
  if (stand_) zeit.push('Stand ' + datum(stand_));
  if (geprueft) zeit.push('geprüft ' + datum(geprueft));
  return `<div class="quelle">Quelle: ${teile.join(', ')}${link}${zeit.length ? ' · ' + zeit.join(' · ') : ''}</div>`;
}

function angabeHtml(a, { haken = false, landZeigen = false } = {}) {
  const erledigt = stand.haekchen.has(a.id);
  const markiert = ui.markiert.has(a.id);
  const bereiche = a.bereich.map(b => BEREICHE.find(x => x.id === b)).filter(Boolean)
    .map(b => badge('b-neutral', `${b.name} (${b.en})`)).join(' ');
  const details = [];
  if (a.details) details.push(`<p>${esc(a.details)}</p>`);
  const fuer = [];
  fuer.push('Verfahren: ' + (a.verfahren ? a.verfahren.join(', ') : 'alle'));
  fuer.push('Abgabestatus: ' + (a.abgabestatus ? a.abgabestatus.map(x => TXT.abgabeKurz[x]).join(', ') : 'alle'));
  if (a.multipack) fuer.push('Mehrländerpackung: ' + TXT.multipack[a.multipack]);
  details.push(`<p class="klein grau">${esc(fuer.join(' · '))}</p>`);
  if (a.herkunft === 'experience') {
    details.push(`<p class="klein">Erfahrung${a.bestaetigt ? ', zuletzt bestätigt ' + datum(a.bestaetigt) : ''}${a.kontext ? ': ' + esc(a.kontext) : ''}</p>`);
  }
  return `
  <div class="angabe${erledigt && haken ? ' erledigt' : ''}${markiert ? ' markiert' : ''}" id="a-${esc(a.id)}">
    ${haken ? `<input type="checkbox" data-aktion="haken" data-id="${esc(a.id)}" ${erledigt ? 'checked' : ''} aria-label="Erledigt: ${esc(a.angabe)}">` : '<span></span>'}
    <div>
      <div class="angabe-kopf">
        ${landZeigen ? badge('b-neutral', a.id.slice(0, 2)) : ''}
        <span class="angabe-titel">${esc(a.angabe)}</span>
        ${anforderungBadge(a.anforderung)}
        ${herkunftBadge(a.herkunft)}
        ${statusBadge(a.status)}
        ${markiert ? badge('geaendert', 'Geändert seit dem Speichern') : ''}
      </div>
      <div class="angabe-text">${esc(a.kurz)}</div>
      ${a.textvorgabe ? `<div class="klein">Textvorgabe: <span class="textvorgabe">${esc(a.textvorgabe)}</span></div>` : ''}
      <details class="mehr"><summary>Details</summary>${details.join('')}<div class="klein">${bereiche}</div></details>
      ${quelleHtml(a.quelle, a.stand, a.zuletzt_geprueft)}
    </div>
  </div>`;
}

function keineLaenderHinweis() {
  return `<div class="leer">Noch keine Länder ausgewählt. <a href="#/einstellungen">Zu den Einstellungen</a></div>`;
}

function cpHinweis() {
  return stand.verfahren === 'CP'
    ? `<div class="info"><p><strong>Zentrales Verfahren (CP):</strong> Die Blue-Box-Angaben der CMDh gelten nur für NP, MRP und DCP. Für CP gilt die Packaging-Guideline der EU-Kommission. Eigene Inhalte für CP folgen; angezeigt werden nur Angaben, die für alle Verfahren gelten.</p></div>`
    : '';
}

/* ---------- Ansicht: Einstellungen ---------- */

function viewEinstellungen() {
  const nachRegion = r => LAENDER_ALLE.filter(l => l.region === r);
  const chip = l => {
    const an = !!gewaehlt(l.code);
    return `<label class="chip${an ? ' an' : ''}" title="${hatDaten(l.code) ? 'Angaben vorhanden' : 'Noch keine Angaben hinterlegt'}">
      <input type="checkbox" data-aktion="land" data-code="${l.code}" ${an ? 'checked' : ''}>
      ${esc(l.name)} <span class="ohne-daten">${l.code}${hatDaten(l.code) ? '' : ' · ohne Daten'}</span></label>`;
  };
  const tabelle = stand.laender.length ? `
    <div class="tabelle-wrap"><table>
      <thead><tr><th>Land</th><th>Abgabestatus</th><th>Angaben</th><th>Datenstand</th><th></th></tr></thead>
      <tbody>${stand.laender.map(l => {
        const d = daten.laender.get(l.code);
        return `<tr>
          <td>${esc(landName(l.code))} <span class="grau klein">${l.code}</span></td>
          <td><select class="feld" data-aktion="abgabe" data-code="${l.code}">
            ${['', 'rx', 'otc'].map(v => `<option value="${v}" ${l.abgabestatus === v ? 'selected' : ''}>${TXT.abgabe[v]}</option>`).join('')}
          </select></td>
          <td>${d ? geltendeAngaben(l.code).length : '<span class="grau">keine Daten</span>'}</td>
          <td class="klein">${d ? esc(d.datenstand.kennung) + ' · ' + datum(d.datenstand.zuletzt_aktualisiert) : '–'}</td>
          <td><button class="knopf klein" data-aktion="land-weg" data-code="${l.code}" type="button">Entfernen</button></td>
        </tr>`;
      }).join('')}</tbody>
    </table></div>
    <div class="zeile" style="margin-top:10px">
      <span class="klein grau">Abgabestatus für alle setzen:</span>
      <button class="knopf klein" type="button" data-aktion="abgabe-alle" data-wert="rx">Rx</button>
      <button class="knopf klein" type="button" data-aktion="abgabe-alle" data-wert="otc">OTC</button>
      <button class="knopf klein" type="button" data-aktion="abgabe-alle" data-wert="">offen</button>
    </div>` : '<p class="grau">Noch keine Länder ausgewählt.</p>';

  return `
  <h1>Einstellungen</h1>
  <p class="lead">Verfahren, Bereiche und Länder wählen. Das Tool fragt keine produktbezogenen Daten ab.
    Den Arbeitsstand sichern Sie über <strong>Speichern</strong> als Datei.</p>
  ${cpHinweis()}
  <div class="karte">
    <div class="feldgruppe">
      <span class="label">Verfahren</span>
      <div class="segment" role="group" aria-label="Verfahren">
        ${VERFAHREN.map(v => `<button type="button" title="${esc(v.titel)}" data-aktion="verfahren" data-wert="${v.id}" class="${stand.verfahren === v.id ? 'an' : ''}">${v.name}${v.id === 'CP' ? ' <span class="klein">(folgt)</span>' : ''}</button>`).join('')}
      </div>
    </div>
    <div class="feldgruppe">
      <span class="label">Bereiche</span>
      <div class="chips">${BEREICHE.map(b => {
        const an = stand.bereiche.includes(b.id);
        return `<label class="chip${an ? ' an' : ''}"><input type="checkbox" data-aktion="bereich" data-wert="${b.id}" ${an ? 'checked' : ''}>${esc(b.name)} <span class="ohne-daten">${esc(b.en)}</span></label>`;
      }).join('')}</div>
    </div>
  </div>
  <div class="karte">
    <div class="zeile-zwischen"><h2>Länder</h2>
      <div class="zeile">
        <button class="knopf klein" type="button" data-aktion="laender-gruppe" data-wert="Nordics">+ Nordics</button>
        <button class="knopf klein" type="button" data-aktion="laender-gruppe" data-wert="Benelux">+ Benelux</button>
        <button class="knopf klein" type="button" data-aktion="laender-mit-daten">+ Alle mit Daten</button>
        <button class="knopf klein" type="button" data-aktion="laender-keine">Auswahl leeren</button>
      </div>
    </div>
    <h4>EU/EWR</h4><div class="chips">${nachRegion('EU/EWR').map(chip).join('')}</div>
    <h4 style="margin-top:14px">Nicht EU/EWR</h4><div class="chips">${nachRegion('Nicht EU/EWR').map(chip).join('')}</div>
  </div>
  <div class="karte">
    <h2>Ausgewählte Länder (${stand.laender.length})</h2>
    <p class="klein grau">Der Abgabestatus kann je Land abweichen (z. B. im DCP).</p>
    ${stand.verfahren === 'NP' && stand.laender.length > 1 ? '<div class="hinweis">Beim nationalen Verfahren ist meist nur ein Land beteiligt.</div>' : ''}
    ${tabelle}
    ${stand.laender.length ? '<p style="margin-top:14px"><a class="knopf primaer" href="#/ergebnis">Zum Ergebnis</a></p>' : ''}
  </div>`;
}

/* ---------- Ansicht: Ergebnis ---------- */

function viewErgebnis() {
  if (!stand.laender.length) return `<h1>Ergebnis je Land</h1>${keineLaenderHinweis()}`;
  if (!ui.aktivLand || !gewaehlt(ui.aktivLand)) ui.aktivLand = stand.laender[0].code;
  const code = ui.aktivLand;

  const liste = stand.laender.map(l => {
    const ang = geltendeAngaben(l.code);
    const fertig = ang.filter(a => stand.haekchen.has(a.id)).length;
    const pct = ang.length ? Math.round(100 * fertig / ang.length) : 0;
    return `<button type="button" data-aktion="aktiv-land" data-code="${l.code}" class="${l.code === code ? 'an' : ''}">
      <span style="flex:1">${esc(landName(l.code))}
        <span class="klein grau">${hatDaten(l.code) ? `${fertig}/${ang.length}` : 'keine Daten'}</span>
        ${ui.markiertLaender.has(l.code) ? badge('geaendert', 'Quelle geändert') : ''}
        ${hatDaten(l.code) && ang.length ? `<div class="fortschritt"><div style="width:${pct}%"></div></div>` : ''}
      </span></button>`;
  }).join('');

  const d = daten.laender.get(code);
  const l = gewaehlt(code);
  let inhalt;
  if (!d) {
    inhalt = `<div class="leer">Für ${esc(landName(code))} sind noch keine Angaben hinterlegt.</div>`;
  } else {
    const ang = geltendeAngaben(code);
    const gezeigt = new Set();
    const bloecke = BEREICHE.filter(b => stand.bereiche.includes(b.id)).map(b => {
      const hier = ang.filter(a => !gezeigt.has(a.id) && a.bereich.includes(b.id));
      hier.forEach(a => gezeigt.add(a.id));
      return `<h3 class="bereich-titel">${esc(b.name)} <span class="grau">${esc(b.en)} · ${hier.length}</span></h3>
        ${hier.length ? hier.map(a => angabeHtml(a, { haken: true })).join('') : '<div class="leer klein">Keine nationalen Angaben für diesen Bereich hinterlegt.</div>'}`;
    }).join('');
    const fertig = ang.filter(a => stand.haekchen.has(a.id)).length;
    inhalt = `
      <div class="karte">
        <div class="zeile-zwischen">
          <div>
            <h2 style="margin-bottom:2px">${esc(d.land.name)}</h2>
            <div class="klein grau">${esc(d.land.behoerde || '')} · ${stand.verfahren} · Abgabestatus ${TXT.abgabeKurz[l.abgabestatus || '']} · ${fertig} von ${ang.length} erledigt</div>
          </div>
          <div class="zeile nicht-drucken">
            <button class="knopf klein" type="button" data-aktion="csv">CSV-Export</button>
            <button class="knopf klein" type="button" data-aktion="drucken">Drucken / PDF</button>
          </div>
        </div>
        <p class="klein grau" style="margin:8px 0 0">Datenstand ${esc(d.datenstand.kennung)} vom ${datum(d.datenstand.zuletzt_aktualisiert)}${d.datenstand.basis ? ' · Basis: ' + esc(d.datenstand.basis) : ''}</p>
      </div>
      ${ui.markiertLaender.has(code) ? '<div class="hinweis">Seit dem Speichern dieses Arbeitsstands haben sich Angaben geändert. Sie sind orange umrandet.</div>' : ''}
      ${bloecke}`;
  }

  return `
  <h1>Ergebnis je Land</h1>
  ${cpHinweis()}
  <div class="ergebnis">
    <nav class="laenderliste" aria-label="Länder">${liste}</nav>
    <section>${inhalt}</section>
  </div>`;
}

/* ---------- Ansicht: Ländervergleich ---------- */

function vergleichsZeilen(codes) {
  const zeilen = new Map();
  for (const c of codes) {
    for (const a of geltendeAngaben(c)) {
      const k = schluessel(a);
      if (!zeilen.has(k)) zeilen.set(k, { key: k, thema: a.thema, angabe: a.angabe, multipack: a.multipack, zellen: {} });
      zeilen.get(k).zellen[c] = a;
    }
  }
  const sig = a => a ? `${a.anforderung}|${(a.textvorgabe || '').trim().toLowerCase()}` : '–';
  for (const z of zeilen.values()) {
    z.unterschied = new Set(codes.map(c => sig(z.zellen[c]))).size > 1;
  }
  return [...zeilen.values()].sort((x, y) => x.thema.localeCompare(y.thema, 'de') || x.angabe.localeCompare(y.angabe, 'de'));
}

function viewVergleich() {
  const codes = stand.laender.map(l => l.code).filter(hatDaten);
  if (!stand.laender.length) return `<h1>Ländervergleich</h1>${keineLaenderHinweis()}`;
  if (codes.length < 2) return `<h1>Ländervergleich</h1><div class="leer">Für den Vergleich mindestens zwei Länder mit hinterlegten Angaben auswählen.</div>`;
  let zeilen = vergleichsZeilen(codes);
  const anzahlUnterschiede = zeilen.filter(z => z.unterschied).length;
  if (ui.vergleichNurUnterschiede) zeilen = zeilen.filter(z => z.unterschied);

  // Gruppierungsvorschläge: bekannte Gruppen, die in der Auswahl vertreten sind
  const vorschlaege = Object.entries(GRUPPEN_VORLAGEN)
    .map(([name, ls]) => ({ name, laender: ls.filter(c => gewaehlt(c)) }))
    .filter(g => g.laender.length >= 2);

  const zelle = a => a
    ? `<td class="zelle" title="${esc(a.kurz)}">${anforderungBadge(a.anforderung)}${a.textvorgabe ? `<div class="klein"><span class="textvorgabe">${esc(a.textvorgabe)}</span></div>` : ''}${a.status !== 'belegt' ? '<div>' + statusBadge(a.status) + '</div>' : ''}</td>`
    : '<td class="zelle zelle-leer" title="Keine Angabe hinterlegt">–</td>';

  return `
  <h1>Ländervergleich</h1>
  <p class="lead">Angaben × Länder für Verfahren ${stand.verfahren} und die gewählten Bereiche. Fahren Sie über eine Zelle für die Kurzfassung.</p>
  ${cpHinweis()}
  ${vorschlaege.length ? `<div class="info"><p><strong>Vorschlag für Mehrländerpackungen:</strong> ${vorschlaege.map(g => `${esc(g.name)} (${g.laender.join(', ')})`).join(' · ')} – <a href="#/multipack">im Multipack prüfen</a></p></div>` : ''}
  <div class="zeile-zwischen" style="margin-bottom:10px">
    <label class="chip${ui.vergleichNurUnterschiede ? ' an' : ''}"><input type="checkbox" data-aktion="nur-unterschiede" ${ui.vergleichNurUnterschiede ? 'checked' : ''}>Nur Unterschiede (${anzahlUnterschiede})</label>
    <span class="klein grau">${codes.length} Länder · ${zeilen.length} Zeilen</span>
  </div>
  <div class="tabelle-wrap"><table class="matrix">
    <thead><tr><th class="sticky">Angabe</th><th>Mehrländer&shy;packung</th>${codes.map(c => `<th>${esc(landName(c))}</th>`).join('')}</tr></thead>
    <tbody>${zeilen.map(z => `<tr class="${z.unterschied ? 'unterschied' : ''}">
      <td class="sticky">${esc(z.angabe)}<div class="klein grau">${esc(z.thema)}</div></td>
      <td class="klein">${z.multipack ? esc(TXT.multipack[z.multipack]) : '–'}</td>
      ${codes.map(c => zelle(z.zellen[c])).join('')}
    </tr>`).join('') || `<tr><td colspan="${codes.length + 2}" class="grau">Keine Zeilen.</td></tr>`}</tbody>
  </table></div>
  ${stand.laender.length > codes.length ? `<p class="klein grau" style="margin-top:8px">Ohne Daten und daher nicht im Vergleich: ${stand.laender.filter(l => !hatDaten(l.code)).map(l => esc(landName(l.code))).join(', ')}</p>` : ''}`;
}

/* ---------- Ansicht: Multipack ---------- */

function pruefeGruppe(g) {
  const ergebnisse = [];
  const ohne = g.laender.filter(c => !hatDaten(c));
  ergebnisse.push(ohne.length
    ? { ok: false, text: `Keine Angaben hinterlegt für: ${ohne.map(landName).join(', ')}` }
    : { ok: true, text: 'Für alle Länder der Gruppe sind Angaben hinterlegt.' });

  const nichtGewaehlt = g.laender.filter(c => !gewaehlt(c));
  if (nichtGewaehlt.length) ergebnisse.push({ ok: false, text: `Nicht in den Einstellungen ausgewählt (Abgabestatus offen): ${nichtGewaehlt.map(landName).join(', ')}` });

  const abgaben = new Set(g.laender.map(c => gewaehlt(c)?.abgabestatus || ''));
  if (abgaben.size > 1) ergebnisse.push({ ok: false, text: 'Abgabestatus unterscheidet sich zwischen den Ländern – Angaben zum Abgabestatus je Land im eigenen Feld.' });
  else ergebnisse.push({ ok: true, text: `Abgabestatus einheitlich (${TXT.abgabeKurz[[...abgaben][0]]}).` });

  const codes = g.laender.filter(hatDaten);
  const zeilen = vergleichsZeilen(codes);
  const konflikte = zeilen.filter(z => {
    const anf = codes.map(c => z.zellen[c]?.anforderung).filter(Boolean);
    return anf.includes('pflicht') && anf.includes('nicht_erwuenscht');
  });
  ergebnisse.push(konflikte.length
    ? { ok: false, text: `Widerspruch: in einem Land Pflicht, in einem anderen nicht erwünscht – ${konflikte.map(z => z.angabe).join(', ')}` }
    : { ok: true, text: 'Keine Angabe ist in einem Land Pflicht und in einem anderen nicht erwünscht.' });

  const textAbw = zeilen.filter(z => z.multipack === 'einmal_fuer_alle' &&
    new Set(codes.map(c => (z.zellen[c]?.textvorgabe || '').trim().toLowerCase()).filter(Boolean)).size > 1);
  ergebnisse.push(textAbw.length
    ? { ok: false, text: `Gemeinsame Angaben mit unterschiedlicher Textvorgabe: ${textAbw.map(z => z.angabe).join(', ')}` }
    : { ok: true, text: 'Gemeinsame Angaben haben keine abweichenden Textvorgaben.' });

  const offen = codes.flatMap(c => geltendeAngaben(c)).filter(a => a.status !== 'belegt').length;
  if (offen) ergebnisse.push({ ok: false, text: `${offen} Angaben der Gruppe sind noch nicht vollständig belegt (zu prüfen / Platzhalter).` });
  return ergebnisse;
}

function viewMultipack() {
  const gruppen = stand.packungsgruppen;
  if (ui.multipackGruppe >= gruppen.length) ui.multipackGruppe = Math.max(0, gruppen.length - 1);
  const g = gruppen[ui.multipackGruppe];

  const auswahl = `
  <div class="karte">
    <div class="zeile-zwischen"><h2>Packungsgruppen</h2>
      <div class="zeile">
        ${Object.keys(GRUPPEN_VORLAGEN).map(n => `<button class="knopf klein" type="button" data-aktion="gruppe-neu" data-wert="${n}">+ ${n}</button>`).join('')}
        <button class="knopf klein" type="button" data-aktion="gruppe-neu" data-wert="">+ Eigene Gruppe</button>
      </div>
    </div>
    ${gruppen.length ? `<div class="segment" role="tablist">${gruppen.map((x, i) => `<button type="button" data-aktion="gruppe-wahl" data-wert="${i}" class="${i === ui.multipackGruppe ? 'an' : ''}">${esc(x.name)} (${x.laender.length})</button>`).join('')}</div>`
      : '<p class="grau">Noch keine Packungsgruppe angelegt. Wählen Sie eine Vorlage oder legen Sie eine eigene Gruppe an. Die Gruppen werden mit dem Arbeitsstand gespeichert.</p>'}
  </div>`;

  if (!g) return `<h1>Multipack</h1><p class="lead">Mehrländerpackung: eine Packung für mehrere Länder.</p>${auswahl}`;

  const codes = g.laender.filter(hatDaten);
  const relevant = c => geltendeAngaben(c).filter(a => a.bereich.includes('aeussere_umhuellung') || a.bereich.includes('primaerpackmittel'));
  const gemeinsam = new Map();
  const jeLand = {};
  for (const c of codes) {
    jeLand[c] = [];
    for (const a of relevant(c)) {
      if (a.anforderung !== 'pflicht') continue;
      if (a.multipack === 'einmal_fuer_alle') {
        const k = schluessel(a);
        if (!gemeinsam.has(k)) gemeinsam.set(k, { angabe: a.angabe, textvorgabe: a.textvorgabe, laender: [] });
        gemeinsam.get(k).laender.push(c);
      } else {
        jeLand[c].push(a);
      }
    }
  }
  const sprachAngaben = codes.flatMap(c => angabenVon(c)).filter(a => /sprach|englisch|language|english/i.test(a.thema + ' ' + a.angabe + ' ' + a.kurz));

  const landChips = LAENDER_ALLE.map(l => {
    const an = g.laender.includes(l.code);
    return `<label class="chip${an ? ' an' : ''}"><input type="checkbox" data-aktion="gruppe-land" data-code="${l.code}" ${an ? 'checked' : ''}>${l.code}</label>`;
  }).join('');

  return `
  <h1>Multipack</h1>
  <p class="lead">Mehrländerpackung: eine Packung für mehrere Länder. Getrennt wird, was <strong>einmal für alle</strong> auf die Packung kommt, und was <strong>je Land</strong> in ein eigenes Feld gehört.
    Berücksichtigt werden Pflichtangaben auf äußerer Umhüllung und Primärpackmittel.</p>
  ${cpHinweis()}
  ${auswahl}
  <div class="karte">
    <div class="zeile-zwischen">
      <div class="zeile">
        <label class="klein">Name <input class="feld" data-aktion="gruppe-name" value="${esc(g.name)}" maxlength="40"></label>
        <label class="chip${g.nur_englisch ? ' an' : ''}"><input type="checkbox" data-aktion="gruppe-englisch" ${g.nur_englisch ? 'checked' : ''}>Variante „nur Englisch“ (Packungsbeilage)</label>
      </div>
      <button class="knopf klein" type="button" data-aktion="gruppe-weg">Gruppe entfernen</button>
    </div>
    <details class="mehr" style="margin-top:10px"><summary>Länder der Gruppe ändern</summary><div class="chips">${landChips}</div></details>
  </div>

  <div class="raster-2">
    <div class="karte">
      <h3>Passt die Gruppe?</h3>
      <ul class="pruefliste">${pruefeGruppe(g).map(e => `<li><span class="${e.ok ? 'ok' : 'warn'}">${e.ok ? '✓' : '!'}</span> ${esc(e.text)}</li>`).join('')}</ul>
      ${g.nur_englisch ? `<div class="info"><p><strong>Variante „nur Englisch“:</strong> ${sprachAngaben.length
        ? 'Hinterlegte Angaben zu Sprache: ' + sprachAngaben.map(a => `<a href="#/lexikon/${a.id.slice(0, 2)}">${esc(a.id)}</a>`).join(', ')
        : 'Zu den beteiligten Ländern sind noch keine Angaben zur Sprache hinterlegt.'} Bitte Zulässigkeit je Land in der Originalquelle prüfen.</p></div>` : ''}
    </div>
    <div class="karte">
      <h3>Schema der Faltschachtel</h3>
      <div class="faltschachtel">
        <div class="feld-gemeinsam">
          <h4>Einmal für alle</h4>
          ${gemeinsam.size ? `<ul>${[...gemeinsam.values()].map(x => `<li>${esc(x.angabe)}${x.textvorgabe ? ` <span class="textvorgabe">${esc(x.textvorgabe)}</span>` : ''} <span class="grau klein">(${x.laender.join(', ')})</span></li>`).join('')}</ul>` : '<p class="klein grau">Keine gemeinsamen Pflichtangaben hinterlegt.</p>'}
        </div>
        <div class="felder-land">
          ${g.laender.map(c => `<div class="feld-land"><h4>${esc(landName(c))} <span class="grau klein">${c}</span></h4>
            ${!hatDaten(c) ? '<p class="klein grau">Keine Daten</p>' : jeLand[c].length ? `<ul>${jeLand[c].map(a => `<li>${esc(a.angabe)}${a.textvorgabe ? ` <span class="textvorgabe">${esc(a.textvorgabe)}</span>` : ''}</li>`).join('')}</ul>` : '<p class="klein grau">Keine eigenen Pflichtangaben hinterlegt.</p>'}
            ${(landInfo(c).sprachen || []).length ? `<p class="klein grau" style="margin:4px 0 0">Sprache: ${esc(landInfo(c).sprachen.join(', '))}</p>` : ''}
          </div>`).join('')}
        </div>
      </div>
    </div>
  </div>`;
}

/* ---------- Ansicht: Länderlexikon ---------- */

function viewLexikon() {
  const umschalter = `<div class="segment" role="group" aria-label="Darstellung">
    <button type="button" data-aktion="lexikon-modus" data-wert="seite" class="${ui.lexikonModus === 'seite' ? 'an' : ''}">Seite</button>
    <button type="button" data-aktion="lexikon-modus" data-wert="tabelle" class="${ui.lexikonModus === 'tabelle' ? 'an' : ''}">Tabelle</button>
  </div>`;
  const legende = `<div class="legende">Herkunft: ${Object.keys(TXT.herkunft).map(herkunftBadge).join(' ')}
    <span>· Prüfstatus:</span> ${badge('s-belegt', 'Belegt')} ${badge('s-zu_pruefen', 'Zu prüfen')} ${badge('s-platzhalter', 'Platzhalter')}</div>`;

  let inhalt;
  if (ui.lexikonModus === 'tabelle') {
    const themen = [...new Set([...daten.laender.values()].flatMap(d => d.angaben.map(a => a.thema)))].sort((a, b) => a.localeCompare(b, 'de'));
    const laender = LAENDER_ALLE.filter(l => (!ui.lexikonRegion || l.region === ui.lexikonRegion) && (!ui.lexikonNurMitDaten || hatDaten(l.code)));
    const rang = { besonderheit: 3, nationale_vorgabe: 2, offen: 1, eu_standard: 0 };
    const zelle = (c, t) => {
      if (!hatDaten(c)) return '<td class="zelle-leer">–</td>';
      let ang = angabenVon(c).filter(a => a.thema === t);
      if (ui.lexikonNurAbweichung) ang = ang.filter(a => a.kategorie !== 'eu_standard');
      if (!ang.length) return '<td class="zelle-leer">–</td>';
      const top = ang.map(a => a.kategorie || 'offen').sort((x, y) => rang[y] - rang[x])[0];
      return `<td class="zelle">${kategorieBadge(top)}<ul style="margin:4px 0 0;padding-left:16px">${ang.map(a => `<li title="${esc(a.kurz)}">${esc(a.angabe)}: ${esc(TXT.anforderung[a.anforderung])}</li>`).join('')}</ul></td>`;
    };
    inhalt = `
      <div class="zeile" style="margin-bottom:10px">
        <select class="feld" data-aktion="lexikon-region">
          <option value="">Alle Regionen</option>
          ${['EU/EWR', 'Nicht EU/EWR'].map(r => `<option ${ui.lexikonRegion === r ? 'selected' : ''}>${r}</option>`).join('')}
        </select>
        <label class="chip${ui.lexikonNurAbweichung ? ' an' : ''}"><input type="checkbox" data-aktion="lexikon-abweichung" ${ui.lexikonNurAbweichung ? 'checked' : ''}>Nur Abweichungen vom EU-Standard</label>
        <label class="chip${ui.lexikonNurMitDaten ? ' an' : ''}"><input type="checkbox" data-aktion="lexikon-mit-daten" ${ui.lexikonNurMitDaten ? 'checked' : ''}>Nur Länder mit Daten</label>
      </div>
      <div class="legende" style="margin-bottom:8px">Kategorie: ${Object.keys(TXT.kategorie).map(kategorieBadge).join(' ')}</div>
      ${themen.length ? `<div class="tabelle-wrap"><table class="matrix">
        <thead><tr><th class="sticky">Land</th>${themen.map(t => `<th>${esc(t)}</th>`).join('')}</tr></thead>
        <tbody>${laender.map(l => `<tr><td class="sticky"><a href="#/lexikon/${l.code}">${esc(l.name)}</a></td>${themen.map(t => zelle(l.code, t)).join('')}</tr>`).join('')}</tbody>
      </table></div>` : '<div class="leer">Noch keine Angaben hinterlegt.</div>'}`;
  } else {
    const code = ui.lexikonLand || stand.laender[0]?.code || [...daten.laender.keys()][0] || 'AT';
    ui.lexikonLand = code;
    const d = daten.laender.get(code);
    const info = landInfo(code);
    const auswahl = `<select class="feld" data-aktion="lexikon-land">${LAENDER_ALLE.map(l => `<option value="${l.code}" ${l.code === code ? 'selected' : ''}>${esc(l.name)}${hatDaten(l.code) ? '' : ' (keine Daten)'}</option>`).join('')}</select>`;
    let profil;
    if (!d) {
      profil = `<div class="leer">Für ${esc(info.name)} sind noch keine Angaben hinterlegt.</div>`;
    } else {
      const themen = new Map();
      d.angaben.forEach(a => { if (!themen.has(a.thema)) themen.set(a.thema, []); themen.get(a.thema).push(a); });
      profil = `
        <div class="karte">
          <h2>${esc(info.name)} <span class="grau klein">${code}</span></h2>
          <div class="profil-basis">
            <div><span>Behörde</span>${esc(info.behoerde || '–')}</div>
            <div><span>Sprachen</span>${esc((info.sprachen || []).join(', ') || '–')}</div>
            <div><span>Region / Gruppen</span>${esc(info.region)}${info.gruppen?.length ? ' · ' + esc(info.gruppen.join(', ')) : ''}</div>
            <div><span>Datenstand</span>${esc(d.datenstand.kennung)} vom ${datum(d.datenstand.zuletzt_aktualisiert)}</div>
          </div>
          ${d.datenstand.basis ? `<p class="klein grau" style="margin:0">Basis: ${esc(d.datenstand.basis)}</p>` : ''}
        </div>
        ${[...themen.entries()].map(([t, ang]) => `<h3 class="bereich-titel">${esc(t)} <span class="grau">${ang.length}</span></h3>${ang.map(a => angabeHtml(a)).join('')}`).join('')}`;
    }
    inhalt = `<div class="zeile" style="margin-bottom:12px">${auswahl}</div>${profil}`;
  }

  return `
  <div class="zeile-zwischen"><h1>Länderlexikon</h1>${umschalter}</div>
  <p class="lead">Alle hinterlegten Angaben je Land – unabhängig von Verfahren und Auswahl.</p>
  ${legende}
  <div style="margin-top:14px">${inhalt}</div>`;
}

/* ---------- Ansicht: News ---------- */

function viewNews() {
  const alle = [...daten.news].sort((a, b) => String(b.datum).localeCompare(String(a.datum)));
  const laender = [...new Set(alle.map(n => n.land))].sort();
  const themen = [...new Set(alle.map(n => n.thema))].sort((a, b) => a.localeCompare(b, 'de'));
  const liste = alle.filter(n =>
    (!ui.newsLand || n.land === ui.newsLand) &&
    (!ui.newsThema || n.thema === ui.newsThema) &&
    (!ui.newsNurNeu || monateSeit(n.datum) <= 2));
  return `
  <h1>News</h1>
  <p class="lead">Neuigkeiten der Behörden zu Kennzeichnung und Packungsbeilage.</p>
  <div class="zeile" style="margin-bottom:12px">
    <select class="feld" data-aktion="news-land"><option value="">Alle Länder</option>${laender.map(c => `<option value="${c}" ${ui.newsLand === c ? 'selected' : ''}>${esc(landName(c))}</option>`).join('')}</select>
    <select class="feld" data-aktion="news-thema"><option value="">Alle Themen</option>${themen.map(t => `<option ${ui.newsThema === t ? 'selected' : ''}>${esc(t)}</option>`).join('')}</select>
    <label class="chip${ui.newsNurNeu ? ' an' : ''}"><input type="checkbox" data-aktion="news-neu" ${ui.newsNurNeu ? 'checked' : ''}>Nur neue (letzte 2 Monate)</label>
  </div>
  ${liste.length ? liste.map(n => `
    <article class="news-eintrag">
      <div class="meta"><span>${datum(n.datum)}</span><span>${esc(landName(n.land))}</span><span>${esc(n.behoerde)}</span><span>${esc(n.thema)}</span>${herkunftBadge(n.herkunft)}</div>
      <h3>${esc(n.titel)}</h3>
      <p>${esc(n.kurz)}</p>
      <div class="meta">
        ${n.inkrafttreten ? `<span>Inkrafttreten: <strong>${datum(n.inkrafttreten)}</strong></span>` : ''}
        ${n.uebergangsfrist ? `<span>Übergangsfrist: ${esc(n.uebergangsfrist)}</span>` : ''}
        ${(n.lexikon_ids || []).length ? `<span>Im Lexikon: ${n.lexikon_ids.map(id => `<a href="#/lexikon/${esc(landAusId(id))}">${esc(id)}</a>`).join(', ')}</span>` : ''}
      </div>
      ${quelleHtml(n.quelle)}
    </article>`).join('') : '<div class="leer">Keine Einträge für diese Auswahl.</div>'}`;
}

/* ---------- Ansicht: Allgemeine Informationen ---------- */

function viewAllgemein() {
  const a = daten.allgemein;
  if (!a) return '<h1>Allgemeine Informationen</h1><div class="leer">Die allgemeinen Informationen konnten nicht geladen werden.</div>';
  return `
  <h1>Allgemeine Informationen</h1>
  <p class="lead">Rechtsgrundlagen und Leitlinien, die für alle Länder gelten. Stand ${datum(a.datenstand.zuletzt_aktualisiert)}.</p>
  ${a.abschnitte.map(s => `
    <div class="karte">
      <div class="angabe-kopf" style="margin-bottom:6px"><h3 style="margin:0">${esc(s.titel)}</h3>${herkunftBadge(s.herkunft)}${statusBadge(s.status)}</div>
      <p>${esc(s.kurz)}</p>
      ${s.punkte.length ? `<ul>${s.punkte.map(p => `<li>${esc(p)}</li>`).join('')}</ul>` : ''}
      ${quelleHtml(s.quelle, s.stand)}
    </div>`).join('')}`;
}

/* ---------- Ansicht: Pflege ---------- */

function viewPflege() {
  const sortiert = [...LAENDER_ALLE].sort((a, b) => hatDaten(b.code) - hatDaten(a.code));
  const zeilen = sortiert.map(l => {
    const d = daten.laender.get(l.code);
    if (!d) return `<tr><td>${esc(l.name)} <span class="grau klein">${l.code}</span></td><td colspan="7" class="grau">Keine Daten</td></tr>`;
    const ang = d.angaben;
    const z = s => ang.filter(a => a.status === s).length;
    const ohneLink = ang.filter(a => !a.quelle?.link).length;
    const alt = ang.filter(a => monateSeit(a.zuletzt_geprueft || a.stand) > 12).length;
    const aeltest = ang.map(a => a.zuletzt_geprueft || '').filter(Boolean).sort()[0];
    return `<tr>
      <td><a href="#/lexikon/${l.code}">${esc(l.name)}</a> <span class="grau klein">${l.code}</span></td>
      <td class="klein">${esc(d.datenstand.kennung)}<br><span class="grau">${datum(d.datenstand.zuletzt_aktualisiert)}</span></td>
      <td>${ang.length}</td>
      <td>${z('belegt')}</td>
      <td>${z('zu_pruefen') ? badge('s-zu_pruefen', z('zu_pruefen')) : 0}</td>
      <td>${z('platzhalter') ? badge('s-platzhalter', z('platzhalter')) : 0}</td>
      <td>${ohneLink ? badge('s-zu_pruefen', ohneLink) : 0}</td>
      <td>${alt ? badge('s-zu_pruefen', alt) : 0}<span class="grau klein"> ${aeltest ? '· ältest ' + datum(aeltest) : ''}</span></td>
    </tr>`;
  }).join('');

  const offen = [...daten.laender.values()].flatMap(d => d.angaben).filter(a => a.status !== 'belegt' || !a.quelle?.link);
  const allgOffen = (daten.allgemein?.abschnitte || []).filter(s => s.status !== 'belegt' || !s.quelle?.link);
  const newsOffen = daten.news.filter(n => !n.quelle?.link);

  return `
  <h1>Pflege-Übersicht</h1>
  <p class="lead">Stand der Daten je Land: was belegt ist, was noch zu prüfen ist und welche Angaben länger nicht geprüft wurden (älter als 12 Monate).
    Änderungen laufen über eine Änderungsliste zur Freigabe und werden dann ins Repository übernommen.</p>
  ${daten.fehler.length ? `<div class="hinweis"><p><strong>Ladefehler:</strong> ${daten.fehler.map(esc).join(' · ')}</p></div>` : ''}
  <div class="tabelle-wrap"><table>
    <thead><tr><th>Land</th><th>Datenstand</th><th>Angaben</th><th>Belegt</th><th>Zu prüfen</th><th>Platzhalter</th><th>Ohne Link</th><th>Prüfung &gt; 12 Monate</th></tr></thead>
    <tbody>${zeilen}</tbody>
  </table></div>

  <div class="karte" style="margin-top:16px">
    <h2>Offene Punkte (${offen.length + allgOffen.length + newsOffen.length})</h2>
    ${offen.length + allgOffen.length + newsOffen.length ? `<div class="tabelle-wrap"><table>
      <thead><tr><th>ID</th><th>Angabe</th><th>Status</th><th>Quelle</th></tr></thead>
      <tbody>
        ${offen.map(a => `<tr><td class="klein"><a href="#/lexikon/${landAusId(a.id)}">${esc(a.id)}</a></td><td>${esc(a.angabe)}</td><td>${badge('s-' + a.status, TXT.status[a.status])}${a.quelle?.link ? '' : ' ' + badge('s-zu_pruefen', 'Link fehlt')}</td><td class="klein">${esc(a.quelle?.dokument || '')}</td></tr>`).join('')}
        ${allgOffen.map(s => `<tr><td class="klein"><a href="#/allgemein">${esc(s.id)}</a></td><td>${esc(s.titel)}</td><td>${badge('s-' + s.status, TXT.status[s.status])}${s.quelle?.link ? '' : ' ' + badge('s-zu_pruefen', 'Link fehlt')}</td><td class="klein">${esc(s.quelle?.dokument || '')}</td></tr>`).join('')}
        ${newsOffen.map(n => `<tr><td class="klein"><a href="#/news">${esc(n.id)}</a></td><td>${esc(n.titel)}</td><td>${badge('s-zu_pruefen', 'Link fehlt')}</td><td class="klein">${esc(n.quelle?.dokument || '')}</td></tr>`).join('')}
      </tbody></table></div>` : '<p class="ok">Keine offenen Punkte.</p>'}
  </div>`;
}

/* ---------- Routing und Darstellung ---------- */

const VIEWS = {
  einstellungen: viewEinstellungen, ergebnis: viewErgebnis, vergleich: viewVergleich, multipack: viewMultipack,
  lexikon: viewLexikon, news: viewNews, allgemein: viewAllgemein, pflege: viewPflege
};

function aktuelleView() {
  const teile = location.hash.replace(/^#\/?/, '').split('/');
  return { view: VIEWS[teile[0]] ? teile[0] : 'einstellungen', param: teile[1] };
}

function render({ scroll = false } = {}) {
  const { view } = aktuelleView();
  document.querySelectorAll('#nav a').forEach(a => a.classList.toggle('aktiv', a.dataset.view === view));
  const y = window.scrollY;
  $('#inhalt').innerHTML = VIEWS[view]();
  if (scroll) window.scrollTo(0, 0); else window.scrollTo(0, y);
}

window.addEventListener('hashchange', () => {
  const { view, param } = aktuelleView();
  if (view === 'lexikon' && param) { ui.lexikonLand = param.toUpperCase(); ui.lexikonModus = 'seite'; }
  render({ scroll: true });
});

/* ---------- Eingaben ---------- */

function setzeLand(code, an) {
  if (an && !gewaehlt(code)) {
    stand.laender.push({ code, abgabestatus: '', datenstand_kennung: daten.laender.get(code)?.datenstand.kennung ?? null });
    const reihenfolge = LAENDER_ALLE.map(l => l.code);
    stand.laender.sort((a, b) => reihenfolge.indexOf(a.code) - reihenfolge.indexOf(b.code));
  } else if (!an) {
    stand.laender = stand.laender.filter(l => l.code !== code);
  }
}

document.addEventListener('click', e => {
  const el = e.target.closest('[data-aktion]');
  if (!el || el.tagName === 'INPUT' || el.tagName === 'SELECT') return;
  const { aktion, wert, code } = el.dataset;
  let aendert = true;
  switch (aktion) {
    case 'verfahren': stand.verfahren = wert; break;
    case 'land-weg': setzeLand(code, false); break;
    case 'abgabe-alle': stand.laender.forEach(l => { l.abgabestatus = wert; }); break;
    case 'laender-gruppe': GRUPPEN_VORLAGEN[wert].forEach(c => setzeLand(c, true)); break;
    case 'laender-mit-daten': [...daten.laender.keys()].forEach(c => setzeLand(c, true)); break;
    case 'laender-keine': stand.laender = []; break;
    case 'aktiv-land': ui.aktivLand = code; aendert = false; render({ scroll: true }); return;
    case 'csv': exportCsv(); return;
    case 'drucken': window.print(); return;
    case 'gruppe-neu': {
      const name = wert || 'Eigene Gruppe';
      const laender = wert ? [...GRUPPEN_VORLAGEN[wert]] : stand.laender.map(l => l.code);
      stand.packungsgruppen.push({ name, laender, nur_englisch: false });
      ui.multipackGruppe = stand.packungsgruppen.length - 1;
      break;
    }
    case 'gruppe-wahl': ui.multipackGruppe = Number(wert); aendert = false; break;
    case 'gruppe-weg': stand.packungsgruppen.splice(ui.multipackGruppe, 1); ui.multipackGruppe = 0; break;
    case 'lexikon-modus': ui.lexikonModus = wert; aendert = false; break;
    default: return;
  }
  if (aendert) markiereUngespeichert();
  render();
});

document.addEventListener('change', e => {
  const el = e.target.closest('[data-aktion]');
  if (!el) return;
  const { aktion, code, id, wert } = el.dataset;
  let aendert = true;
  switch (aktion) {
    case 'land': setzeLand(code, el.checked); break;
    case 'bereich':
      stand.bereiche = el.checked ? [...new Set([...stand.bereiche, wert])] : stand.bereiche.filter(b => b !== wert);
      stand.bereiche.sort((a, b) => BEREICHE.findIndex(x => x.id === a) - BEREICHE.findIndex(x => x.id === b));
      break;
    case 'abgabe': gewaehlt(code).abgabestatus = el.value; break;
    case 'haken': el.checked ? stand.haekchen.add(id) : stand.haekchen.delete(id); break;
    case 'gruppe-land': {
      const g = stand.packungsgruppen[ui.multipackGruppe];
      g.laender = el.checked ? [...new Set([...g.laender, code])] : g.laender.filter(c => c !== code);
      break;
    }
    case 'gruppe-englisch': stand.packungsgruppen[ui.multipackGruppe].nur_englisch = el.checked; break;
    case 'gruppe-name': stand.packungsgruppen[ui.multipackGruppe].name = el.value.trim() || 'Gruppe'; break;
    case 'nur-unterschiede': ui.vergleichNurUnterschiede = el.checked; aendert = false; break;
    case 'lexikon-land': ui.lexikonLand = el.value; aendert = false; break;
    case 'lexikon-region': ui.lexikonRegion = el.value; aendert = false; break;
    case 'lexikon-abweichung': ui.lexikonNurAbweichung = el.checked; aendert = false; break;
    case 'lexikon-mit-daten': ui.lexikonNurMitDaten = el.checked; aendert = false; break;
    case 'news-land': ui.newsLand = el.value; aendert = false; break;
    case 'news-thema': ui.newsThema = el.value; aendert = false; break;
    case 'news-neu': ui.newsNurNeu = el.checked; aendert = false; break;
    default: return;
  }
  if (aendert) markiereUngespeichert();
  render();
});

/* Warnung beim Schließen mit ungespeicherten Änderungen */
window.addEventListener('beforeunload', e => {
  if (!ungespeichert) return;
  e.preventDefault();
  e.returnValue = '';
});

/* ---------- CSV-Export ---------- */

function exportCsv() {
  const zeilen = [['Land', 'Bereich', 'Thema', 'Angabe', 'Anforderung', 'Textvorgabe', 'Kurzfassung', 'Herkunft', 'Prüfstatus', 'Quelle', 'Abschnitt', 'Link', 'Stand', 'Erledigt']];
  for (const l of stand.laender) {
    for (const a of geltendeAngaben(l.code)) {
      zeilen.push([l.code,
        a.bereich.map(b => BEREICHE.find(x => x.id === b)?.en || b).join(', '),
        a.thema, a.angabe, TXT.anforderung[a.anforderung], a.textvorgabe || '', a.kurz,
        TXT.herkunft[a.herkunft], TXT.status[a.status], a.quelle?.dokument || '', a.quelle?.abschnitt || '', a.quelle?.link || '',
        a.stand, stand.haekchen.has(a.id) ? 'ja' : 'nein']);
    }
  }
  const csv = '﻿' + zeilen.map(z => z.map(v => `"${String(v).replace(/"/g, '""')}"`).join(';')).join('\r\n');
  herunterladen(new Blob([csv], { type: 'text/csv;charset=utf-8' }), `labeling-checkliste-${heute()}.csv`);
}

function herunterladen(blob, name) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = name;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/* ---------- Arbeitsstand speichern / öffnen ---------- */

function arbeitsstandJson() {
  return {
    format: 'labeling-info-arbeitsstand',
    format_version: 1,
    gespeichert_am: isoMitZone(),
    verfahren: stand.verfahren,
    bereiche: stand.bereiche,
    laender: stand.laender.map(l => ({
      code: l.code,
      ...(l.abgabestatus ? { abgabestatus: l.abgabestatus } : {}),
      datenstand_kennung: daten.laender.get(l.code)?.datenstand.kennung ?? null
    })),
    packungsgruppen: stand.packungsgruppen,
    haekchen: [...stand.haekchen].sort()
  };
}

async function speichern() {
  const inhalt = JSON.stringify(arbeitsstandJson(), null, 2);
  const name = ui.dateiName || `labeling-arbeitsstand-${heute()}.json`;
  if (window.showSaveFilePicker) {
    try {
      const handle = await window.showSaveFilePicker({ suggestedName: name, types: [{ description: 'Arbeitsstand (JSON)', accept: { 'application/json': ['.json'] } }] });
      const w = await handle.createWritable();
      await w.write(inhalt); await w.close();
      ui.dateiName = handle.name;
      nachSpeichern();
      return;
    } catch (err) {
      if (err && err.name === 'AbortError') return;
      // sonst auf normalen Download ausweichen
    }
  }
  herunterladen(new Blob([inhalt], { type: 'application/json' }), name);
  nachSpeichern();
}

function nachSpeichern() {
  stand.laender.forEach(l => { l.datenstand_kennung = daten.laender.get(l.code)?.datenstand.kennung ?? null; });
  ui.markiert.clear(); ui.markiertLaender.clear();
  markiereUngespeichert(false);
  render();
}

function oeffnen() {
  if (ungespeichert && !confirm('Es gibt ungespeicherte Änderungen. Trotzdem einen anderen Arbeitsstand öffnen?')) return;
  const input = $('#datei-input');
  input.value = '';
  input.click();
}

$('#datei-input').addEventListener('change', async e => {
  const datei = e.target.files[0];
  if (!datei) return;
  let j;
  try { j = JSON.parse(await datei.text()); } catch { return zeigeDialog('<h2>Datei nicht lesbar</h2><p>Die Datei ist keine gültige JSON-Datei.</p>'); }
  if (j.format !== 'labeling-info-arbeitsstand') return zeigeDialog('<h2>Falsches Dateiformat</h2><p>Die Datei ist kein Arbeitsstand dieses Tools.</p>');
  ladeArbeitsstand(j, datei.name);
});

function ladeArbeitsstand(j, dateiName) {
  const gespeichert = datumsSchluessel(String(j.gespeichert_am || '').slice(0, 10));
  const abgleich = [];
  const geaendert = new Set();
  const alleIds = new Set([...daten.laender.values()].flatMap(d => d.angaben.map(a => a.id)));
  const haekchen = new Set(j.haekchen || []);
  const entfernt = [...haekchen].filter(id => !alleIds.has(id));

  for (const l of j.laender || []) {
    const d = daten.laender.get(l.code);
    const neu = d?.datenstand.kennung ?? null;
    if (!d || neu === l.datenstand_kennung) { abgleich.push({ code: l.code, gleich: true, alt: l.datenstand_kennung, neu }); continue; }
    const ids = d.angaben.filter(a => !gespeichert || datumsSchluessel(a.geaendert_am, true) >= gespeichert).map(a => a.id);
    ids.forEach(id => geaendert.add(id));
    abgleich.push({ code: l.code, gleich: false, alt: l.datenstand_kennung, neu, ids });
  }

  stand = {
    verfahren: j.verfahren || 'DCP',
    bereiche: Array.isArray(j.bereiche) && j.bereiche.length ? j.bereiche : BEREICHE.map(b => b.id),
    laender: (j.laender || []).map(l => ({ code: l.code, abgabestatus: l.abgabestatus || '', datenstand_kennung: l.datenstand_kennung ?? null })),
    packungsgruppen: (j.packungsgruppen || []).map(g => ({ name: g.name || 'Gruppe', laender: g.laender || [], nur_englisch: !!g.nur_englisch })),
    haekchen: new Set([...haekchen].filter(id => alleIds.has(id)))
  };
  ui.dateiName = dateiName;
  ui.markiert = geaendert;
  ui.markiertLaender = new Set(abgleich.filter(x => !x.gleich && x.ids.length).map(x => x.code));
  ui.aktivLand = null;
  markiereUngespeichert(entfernt.length > 0);

  const geaenderteHaken = [...geaendert].filter(id => stand.haekchen.has(id));
  const zeilen = abgleich.map(x => `<tr><td>${esc(landName(x.code))}</td><td class="klein">${esc(x.alt || '–')}</td><td class="klein">${esc(x.neu || '–')}</td>
    <td>${x.gleich ? '<span class="ok">unverändert</span>' : `<span class="warn">${x.ids.length} Angabe(n) geändert</span>`}</td></tr>`).join('');
  const html = `
    <h2>Arbeitsstand geöffnet</h2>
    <p class="klein grau">${esc(dateiName)} · gespeichert am ${datum(j.gespeichert_am)}</p>
    <h3>Abgleich mit dem aktuellen Datenstand</h3>
    <div class="tabelle-wrap"><table><thead><tr><th>Land</th><th>Gespeichert</th><th>Aktuell</th><th>Ergebnis</th></tr></thead><tbody>${zeilen || '<tr><td colspan="4">Keine Länder</td></tr>'}</tbody></table></div>
    ${entfernt.length ? `<div class="hinweis" style="margin-top:12px"><p>${entfernt.length} abgehakte Angabe(n) gibt es nicht mehr und wurden entfernt: ${entfernt.map(esc).join(', ')}</p></div>` : ''}
    ${geaendert.size ? `<p style="margin-top:12px">Geänderte Angaben sind im Ergebnis orange umrandet.</p>` : '<p style="margin-top:12px" class="ok">Keine Änderungen seit dem Speichern.</p>'}
    ${geaenderteHaken.length ? `<label class="chip an"><input type="checkbox" id="haken-zuruecksetzen" checked> Häkchen der ${geaenderteHaken.length} geänderten Angabe(n) zurücksetzen</label>` : ''}`;
  zeigeDialog(html, () => {
    const box = document.getElementById('haken-zuruecksetzen');
    if (box && box.checked) {
      geaenderteHaken.forEach(id => stand.haekchen.delete(id));
      markiereUngespeichert();
    }
    location.hash = '#/ergebnis';
    render();
  });
  render();
}

function zeigeDialog(html, beiOk) {
  const d = $('#dialog');
  d.innerHTML = `<div class="dialog-innen">${html}</div><div class="dialog-knoepfe"><button class="knopf primaer" type="button" id="dialog-ok">OK</button></div>`;
  d.querySelector('#dialog-ok').addEventListener('click', () => { d.close(); if (beiOk) beiOk(); });
  d.showModal();
}

$('#btn-speichern').addEventListener('click', speichern);
$('#btn-oeffnen').addEventListener('click', oeffnen);
document.addEventListener('keydown', e => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 's') { e.preventDefault(); speichern(); }
});

/* ---------- Daten laden ---------- */

async function ladeJson(pfad) {
  const r = await fetch(pfad, { cache: 'no-cache' });
  if (!r.ok) throw new Error(`${pfad}: HTTP ${r.status}`);
  return r.json();
}

async function start() {
  try {
    const uebersicht = await ladeJson('daten/laender.json');
    daten.uebersicht = uebersicht.laender || [];
    const ergebnisse = await Promise.allSettled(daten.uebersicht.map(l => ladeJson('daten/' + l.datei)));
    ergebnisse.forEach((r, i) => {
      if (r.status === 'fulfilled') daten.laender.set(r.value.land.code, r.value);
      else daten.fehler.push(String(r.reason?.message || r.reason));
    });
  } catch (err) {
    daten.fehler.push(String(err.message || err));
  }
  const [news, allgemein] = await Promise.allSettled([ladeJson('daten/news.json'), ladeJson('daten/allgemein.json')]);
  if (news.status === 'fulfilled') daten.news = news.value.eintraege || []; else daten.fehler.push(String(news.reason?.message || news.reason));
  if (allgemein.status === 'fulfilled') daten.allgemein = allgemein.value; else daten.fehler.push(String(allgemein.reason?.message || allgemein.reason));

  if (location.protocol === 'file:' && daten.laender.size === 0) {
    $('#inhalt').innerHTML = `<div class="hinweis"><p>Die Seite muss über GitHub Pages (oder einen Webserver) geöffnet werden – direkt als Datei kann der Browser die Daten nicht laden.</p></div>`;
    return;
  }
  const { view, param } = aktuelleView();
  if (view === 'lexikon' && param) ui.lexikonLand = param.toUpperCase();
  render();
}

start();
