/* Labeling-Info (EU) – static page, no server, no build tools.
   Data format: see docs/datenformat.md (field names are German, the user interface is English).
   The working state is NOT stored in the browser, only as a file (Open/Save). */
'use strict';

/* ---------- Fixed lists ---------- */

const LAENDER_ALLE = [
  'AT', 'BE', 'BG', 'CY', 'CZ', 'DE', 'DK', 'EE', 'ES', 'FI', 'FR', 'GR', 'HR', 'HU', 'IE',
  'IS', 'IT', 'LI', 'LT', 'LU', 'LV', 'MT', 'NL', 'NO', 'PL', 'PT', 'RO', 'SE', 'SI', 'SK',
  'CH', 'UK'
].map(code => ({
  code,
  region: (code === 'CH' || code === 'UK') ? 'Nicht EU/EWR' : 'EU/EWR',
  gruppen: ['SE', 'DK', 'NO', 'FI', 'IS'].includes(code) ? ['Nordics'] : ['BE', 'NL', 'LU'].includes(code) ? ['Benelux'] : []
}));

const REGION_TXT = { 'EU/EWR': 'EU/EEA', 'Nicht EU/EWR': 'Non-EU/EEA' };

const GRUPPEN_VORLAGEN = {
  Nordics: ['SE', 'DK', 'NO', 'FI', 'IS'],
  Benelux: ['BE', 'NL', 'LU']
};

const VERFAHREN = [
  { id: 'NP', titel: 'National procedure' },
  { id: 'MRP', titel: 'Mutual recognition procedure' },
  { id: 'DCP', titel: 'Decentralised procedure' },
  { id: 'CP', titel: 'Centralised procedure' }
];

const BEREICHE = [
  { id: 'aeussere_umhuellung', name: 'Outer packaging' },
  { id: 'primaerpackmittel', name: 'Inner packaging' },
  { id: 'packungsbeilage', name: 'Package leaflet (PL)' },
  { id: 'smpc', name: 'SmPC' },
  { id: 'prozess', name: 'Process / artwork' }
];

/* Documents of the knowledge base (wissen/*.md), shown in the view "Guides" */
const GUIDES = [
  { id: 'what-goes-where', titel: 'What goes where', kurz: 'Which information belongs in SmPC, package leaflet, outer and inner packaging and blue box – EU baseline and national additions.' },
  { id: 'how-to-submit-text-changes', titel: 'How to submit text changes', kurz: 'Type IA, IB, II and Article 61(3): when, where, with which documents – with worked examples and national routes.' },
  { id: 'text-changes', titel: 'Text changes – triggers and rules', kurz: 'What triggers a change, timelines, translations, implementation, checklist.' },
  { id: 'eu-framework', titel: 'EU framework', kurz: 'Directive 2001/83/EC Title V, QRD templates and appendices, Commission guidelines, safety features, symbols.' },
  { id: 'eu-updates', titel: 'EU updates', kurz: 'What EMA, CMDh, QRD and the Commission have published since 2025.' },
  { id: 'symbols', titel: 'Symbols and pictograms', kurz: 'All required or accepted symbols across countries.' },
  { id: 'maintenance', titel: 'Keeping the data current', kurz: 'Which source to watch for which data, how to spot a new version, calendar of next dates.' },
  { id: 'STATUS', titel: 'Coverage and open points', kurz: 'Coverage per country, contradictions to settle with authorities, gaps, sources that could not be read.' },
  { id: 'laender/_nordic-packages', titel: 'Nordic packages', kurz: 'Shared packs for DK, FI, IS, NO, SE.' },
  { id: 'laender/_baltic-packages', titel: 'Baltic packages', kurz: 'Common Baltic package procedure and CZ/SK shared packs.' },
  { id: 'bluebox/_changes-rev28', titel: 'Blue box: changes in Rev. 28', kurz: 'What changed in the CMDh blue-box document versus Rev. 27.' }
];

const TXT = {
  anforderung: { pflicht: 'Mandatory', nicht_gefordert: 'Not required', nicht_erwuenscht: 'Not wanted', siehe_text: 'See text' },
  kategorie: { eu_standard: 'EU standard', nationale_vorgabe: 'National requirement', besonderheit: 'Special case', offen: 'Open' },
  herkunft: { legislation: 'Legislation', authority_guidance: 'Authority Guidance', authority_notice: 'Authority Notice', experience: 'Experience' },
  status: { belegt: 'Verified', zu_pruefen: 'To be checked', platzhalter: 'Placeholder' },
  abgabe: { rx: 'Prescription only (Rx)', otc: 'Non-prescription (OTC)', '': 'Not yet set' },
  abgabeKurz: { rx: 'Rx', otc: 'OTC', '': 'not set' },
  multipack: { einmal_fuer_alle: 'Once for all', je_land: 'Separate field per country' }
};

/* ---------- State ---------- */

const daten = {
  laender: new Map(),      // code -> country file (loaded)
  uebersicht: [],          // from laender.json
  news: [],
  allgemein: null,
  guides: new Map(),       // id -> Markdown text (loaded on demand), null = failed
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
  markiert: new Set(),       // items changed since the working state was saved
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

/* ---------- Helpers ---------- */

const $ = sel => document.querySelector(sel);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

function datum(s) {
  if (!s) return '–';
  const m = String(s).match(/^(\d{4})(?:-(\d{2}))?(?:-(\d{2}))?/);
  if (!m) return esc(s);
  if (m[3]) return `${m[1]}-${m[2]}-${m[3]}`;
  if (m[2]) return `${m[1]}-${m[2]}`;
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

/* YYYY, YYYY-MM or YYYY-MM-DD to a comparable form */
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
  const basis = LAENDER_ALLE.find(l => l.code === code) || { code, region: '', gruppen: [] };
  return d ? { ...basis, ...d.land, code } : basis;
};
const hatDaten = code => daten.laender.has(code);
const angabenVon = code => (daten.laender.get(code)?.angaben) || [];
const schluessel = a => a.id.replace(/^[A-Z]{2}-/, '');
const landAusId = id => id.slice(0, 2);
const gewaehlt = code => stand.laender.find(l => l.code === code);
const bereichName = id => BEREICHE.find(b => b.id === id)?.name || id;

function markiereUngespeichert(wert = true) {
  ungespeichert = wert;
  $('#ungespeichert').hidden = !wert;
}

/* Does an item apply to the current working state? */
function gilt(a, code) {
  if (a.verfahren && !a.verfahren.includes(stand.verfahren)) return false;
  const l = gewaehlt(code);
  const abgabe = l ? l.abgabestatus : '';
  if (a.abgabestatus && abgabe && !a.abgabestatus.includes(abgabe)) return false;
  if (!a.bereich.some(b => stand.bereiche.includes(b))) return false;
  return true;
}
const geltendeAngaben = code => angabenVon(code).filter(a => gilt(a, code));

/* ---------- Building blocks ---------- */

const badge = (klasse, text, titel) => `<span class="badge ${klasse}"${titel ? ` title="${esc(titel)}"` : ''}>${esc(text)}</span>`;
const herkunftBadge = h => badge('h-' + h, TXT.herkunft[h] || h, 'Origin of the information');
const anforderungBadge = a => badge('a-' + a, TXT.anforderung[a] || a);
const statusBadge = s => s === 'belegt' ? '' : badge('s-' + s, TXT.status[s] || s, 'Review status');
const kategorieBadge = k => k ? badge('k-' + k, TXT.kategorie[k] || k) : '';

function quelleHtml(q, stand_, geprueft, a) {
  if (!q) return '<div class="quelle quelle-fehlt">Source missing</div>';
  const teile = [esc(q.dokument)];
  if (q.abschnitt) teile.push(esc(q.abschnitt));
  const ext = (u, t) => `<a href="${esc(u)}" target="_blank" rel="noopener noreferrer">${t} ↗</a>`;
  let link = q.link
    ? ' · ' + ext(q.link, a?.link_abgeleitet ? 'Open source (from the source list)' : 'Open source')
    : (a ? ` · <a href="#/guides/laender/${esc(landAusId(a.id))}">Sources in the country file</a>` : ' · <span class="quelle-fehlt">Link missing</span>');
  (a?.weitere_links || []).forEach((u, i) => { link += ' · ' + ext(u, 'Source ' + (i + 2)); });
  const zeit = [];
  if (stand_) zeit.push('as of ' + datum(stand_));
  if (geprueft) zeit.push('checked ' + datum(geprueft));
  return `<div class="quelle">Source: ${teile.join(', ')}${link}${zeit.length ? ' · ' + zeit.join(' · ') : ''}</div>`;
}

function angabeHtml(a, { haken = false } = {}) {
  const erledigt = stand.haekchen.has(a.id);
  const markiert = ui.markiert.has(a.id);
  const bereiche = a.bereich.map(b => badge('b-neutral', bereichName(b))).join(' ');
  const details = [];
  if (a.details) details.push(`<p>${esc(a.details)}</p>`);
  const fuer = [];
  fuer.push(a.id);
  fuer.push('Procedure: ' + (a.verfahren ? a.verfahren.join(', ') : 'all'));
  fuer.push('Legal status: ' + (a.abgabestatus ? a.abgabestatus.map(x => TXT.abgabeKurz[x]).join(', ') : 'all'));
  if (a.multipack) fuer.push('Multi-country pack: ' + TXT.multipack[a.multipack]);
  details.push(`<p class="klein grau">${esc(fuer.join(' · '))}</p>`);
  if (a.herkunft === 'experience') {
    details.push(`<p class="klein">Experience${a.bestaetigt ? ', last confirmed ' + datum(a.bestaetigt) : ''}${a.kontext ? ': ' + esc(a.kontext) : ''}</p>`);
  }
  return `
  <div class="angabe${erledigt && haken ? ' erledigt' : ''}${markiert ? ' markiert' : ''}" id="a-${esc(a.id)}">
    ${haken ? `<input type="checkbox" data-aktion="haken" data-id="${esc(a.id)}" ${erledigt ? 'checked' : ''} aria-label="Done: ${esc(a.angabe)}">` : '<span></span>'}
    <div>
      <div class="angabe-kopf">
        <span class="angabe-titel">${esc(a.angabe)}</span>
        ${anforderungBadge(a.anforderung)}
        ${herkunftBadge(a.herkunft)}
        ${statusBadge(a.status)}
        ${markiert ? badge('geaendert', 'Changed since saving') : ''}
      </div>
      <div class="angabe-text">${esc(a.kurz)}</div>
      ${a.textvorgabe ? `<div class="klein">Required text: <span class="textvorgabe">${esc(a.textvorgabe)}</span></div>` : ''}
      ${a.symbol ? `<div class="klein">Symbol: ${esc(a.symbol)}</div>` : ''}
      <details class="mehr"><summary>Details</summary>${details.join('')}<div class="klein">${bereiche}</div></details>
      ${quelleHtml(a.quelle, a.stand, a.zuletzt_geprueft, a)}
    </div>
  </div>`;
}

function keineLaenderHinweis() {
  return `<div class="leer">No countries selected yet. <a href="#/einstellungen">Go to Settings</a></div>`;
}

function cpHinweis() {
  return stand.verfahren === 'CP'
    ? `<div class="info"><p><strong>Centralised procedure (CP):</strong> The CMDh blue-box requirements apply only to NP, MRP and DCP. For CP, the European Commission packaging guideline applies. CP-specific content will follow; only items that apply to all procedures are shown.</p></div>`
    : '';
}

/* ---------- View: Settings ---------- */

function viewEinstellungen() {
  const nachRegion = r => LAENDER_ALLE.filter(l => l.region === r);
  const chip = l => {
    const an = !!gewaehlt(l.code);
    return `<label class="chip${an ? ' an' : ''}" title="${hatDaten(l.code) ? 'Data available' : 'No data yet'}">
      <input type="checkbox" data-aktion="land" data-code="${l.code}" ${an ? 'checked' : ''}>
      ${l.code}${hatDaten(l.code) ? '' : ' <span class="ohne-daten">no data</span>'}</label>`;
  };
  const tabelle = stand.laender.length ? `
    <div class="tabelle-wrap"><table>
      <thead><tr><th>Country</th><th>Legal status</th><th>Items</th><th>Data version</th><th></th></tr></thead>
      <tbody>${stand.laender.map(l => {
        const d = daten.laender.get(l.code);
        return `<tr>
          <td><strong>${l.code}</strong></td>
          <td><select class="feld" data-aktion="abgabe" data-code="${l.code}">
            ${['', 'rx', 'otc'].map(v => `<option value="${v}" ${l.abgabestatus === v ? 'selected' : ''}>${TXT.abgabe[v]}</option>`).join('')}
          </select></td>
          <td>${d ? geltendeAngaben(l.code).length : '<span class="grau">no data</span>'}</td>
          <td class="klein">${d ? esc(d.datenstand.kennung) + ' · ' + datum(d.datenstand.zuletzt_aktualisiert) : '–'}</td>
          <td><button class="knopf klein" data-aktion="land-weg" data-code="${l.code}" type="button">Remove</button></td>
        </tr>`;
      }).join('')}</tbody>
    </table></div>
    <div class="zeile" style="margin-top:10px">
      <span class="klein grau">Set legal status for all:</span>
      <button class="knopf klein" type="button" data-aktion="abgabe-alle" data-wert="rx">Rx</button>
      <button class="knopf klein" type="button" data-aktion="abgabe-alle" data-wert="otc">OTC</button>
      <button class="knopf klein" type="button" data-aktion="abgabe-alle" data-wert="">not set</button>
    </div>` : '<p class="grau">No countries selected yet.</p>';

  return `
  <h1>Settings</h1>
  <p class="lead">Choose the procedure, the documents and the countries. The tool does not ask for any product-related data.
    Use <strong>Save</strong> to keep your working state as a file.</p>
  ${cpHinweis()}
  <div class="karte">
    <div class="feldgruppe">
      <span class="label">Procedure</span>
      <div class="segment" role="group" aria-label="Procedure">
        ${VERFAHREN.map(v => `<button type="button" title="${esc(v.titel)}" data-aktion="verfahren" data-wert="${v.id}" class="${stand.verfahren === v.id ? 'an' : ''}">${v.id}${v.id === 'CP' ? ' <span class="klein">(to follow)</span>' : ''}</button>`).join('')}
      </div>
    </div>
    <div class="feldgruppe">
      <span class="label">Documents</span>
      <div class="chips">${BEREICHE.map(b => {
        const an = stand.bereiche.includes(b.id);
        return `<label class="chip${an ? ' an' : ''}"><input type="checkbox" data-aktion="bereich" data-wert="${b.id}" ${an ? 'checked' : ''}>${esc(b.name)}</label>`;
      }).join('')}</div>
    </div>
  </div>
  <div class="karte">
    <div class="zeile-zwischen"><h2>Countries</h2>
      <div class="zeile">
        <button class="knopf klein" type="button" data-aktion="laender-gruppe" data-wert="Nordics">+ Nordics</button>
        <button class="knopf klein" type="button" data-aktion="laender-gruppe" data-wert="Benelux">+ Benelux</button>
        <button class="knopf klein" type="button" data-aktion="laender-mit-daten">+ All with data</button>
        <button class="knopf klein" type="button" data-aktion="laender-keine">Clear selection</button>
      </div>
    </div>
    <h4>EU/EEA</h4><div class="chips">${nachRegion('EU/EWR').map(chip).join('')}</div>
    <h4 style="margin-top:14px">Non-EU/EEA</h4><div class="chips">${nachRegion('Nicht EU/EWR').map(chip).join('')}</div>
  </div>
  <div class="karte">
    <h2>Selected countries (${stand.laender.length})</h2>
    <p class="klein grau">The legal status can differ per country (e.g. in a DCP).</p>
    ${stand.verfahren === 'NP' && stand.laender.length > 1 ? '<div class="hinweis">A national procedure usually involves only one country.</div>' : ''}
    ${tabelle}
    ${stand.laender.length ? '<p style="margin-top:14px"><a class="knopf primaer" href="#/ergebnis">Go to results</a></p>' : ''}
  </div>`;
}

/* ---------- View: Results ---------- */

function viewErgebnis() {
  if (!stand.laender.length) return `<h1>Results per country</h1>${keineLaenderHinweis()}`;
  if (!ui.aktivLand || !gewaehlt(ui.aktivLand)) ui.aktivLand = stand.laender[0].code;
  const code = ui.aktivLand;

  const liste = stand.laender.map(l => {
    const ang = geltendeAngaben(l.code);
    const fertig = ang.filter(a => stand.haekchen.has(a.id)).length;
    const pct = ang.length ? Math.round(100 * fertig / ang.length) : 0;
    return `<button type="button" data-aktion="aktiv-land" data-code="${l.code}" class="${l.code === code ? 'an' : ''}">
      <span style="flex:1"><strong>${l.code}</strong>
        <span class="klein grau">${hatDaten(l.code) ? `${fertig}/${ang.length}` : 'no data'}</span>
        ${ui.markiertLaender.has(l.code) ? badge('geaendert', 'Source changed') : ''}
        ${hatDaten(l.code) && ang.length ? `<div class="fortschritt"><div style="width:${pct}%"></div></div>` : ''}
      </span></button>`;
  }).join('');

  const d = daten.laender.get(code);
  const l = gewaehlt(code);
  let inhalt;
  if (!d) {
    inhalt = `<div class="leer">No data available for ${code} yet.</div>`;
  } else {
    const ang = geltendeAngaben(code);
    const gezeigt = new Set();
    const bloecke = BEREICHE.filter(b => stand.bereiche.includes(b.id)).map(b => {
      const hier = ang.filter(a => !gezeigt.has(a.id) && a.bereich.includes(b.id));
      hier.forEach(a => gezeigt.add(a.id));
      return `<h3 class="bereich-titel">${esc(b.name)} <span class="grau">${hier.length}</span></h3>
        ${hier.length ? hier.map(a => angabeHtml(a, { haken: true })).join('') : '<div class="leer klein">No national items for this document.</div>'}`;
    }).join('');
    const fertig = ang.filter(a => stand.haekchen.has(a.id)).length;
    inhalt = `
      <div class="karte">
        <div class="zeile-zwischen">
          <div>
            <h2 style="margin-bottom:2px">${code}</h2>
            <div class="klein grau">${esc(d.land.behoerde || '')} · ${stand.verfahren} · Legal status ${TXT.abgabeKurz[l.abgabestatus || '']} · ${fertig} of ${ang.length} done</div>
          </div>
          <div class="zeile nicht-drucken">
            <button class="knopf klein" type="button" data-aktion="csv">CSV export</button>
            <button class="knopf klein" type="button" data-aktion="drucken">Print / PDF</button>
          </div>
        </div>
        <p class="klein grau" style="margin:8px 0 0">Data version ${esc(d.datenstand.kennung)} of ${datum(d.datenstand.zuletzt_aktualisiert)}${d.datenstand.basis ? ' · Basis: ' + esc(d.datenstand.basis) : ''}</p>
      </div>
      ${ui.markiertLaender.has(code) ? '<div class="hinweis">Items have changed since this working state was saved. They are outlined in orange.</div>' : ''}
      ${bloecke}`;
  }

  return `
  <h1>Results per country</h1>
  ${cpHinweis()}
  <div class="ergebnis">
    <nav class="laenderliste" aria-label="Countries">${liste}</nav>
    <section>${inhalt}</section>
  </div>`;
}

/* ---------- View: Comparison ---------- */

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
  return [...zeilen.values()].sort((x, y) => x.thema.localeCompare(y.thema, 'en') || x.angabe.localeCompare(y.angabe, 'en'));
}

function viewVergleich() {
  const codes = stand.laender.map(l => l.code).filter(hatDaten);
  if (!stand.laender.length) return `<h1>Country comparison</h1>${keineLaenderHinweis()}`;
  if (codes.length < 2) return `<h1>Country comparison</h1><div class="leer">Select at least two countries with data to compare.</div>`;
  let zeilen = vergleichsZeilen(codes);
  const anzahlUnterschiede = zeilen.filter(z => z.unterschied).length;
  if (ui.vergleichNurUnterschiede) zeilen = zeilen.filter(z => z.unterschied);

  const vorschlaege = Object.entries(GRUPPEN_VORLAGEN)
    .map(([name, ls]) => ({ name, laender: ls.filter(c => gewaehlt(c)) }))
    .filter(g => g.laender.length >= 2);

  const zelle = a => a
    ? `<td class="zelle" title="${esc(a.kurz)}">${anforderungBadge(a.anforderung)}${a.textvorgabe ? `<div class="klein"><span class="textvorgabe">${esc(a.textvorgabe)}</span></div>` : ''}${a.status !== 'belegt' ? '<div>' + statusBadge(a.status) + '</div>' : ''}</td>`
    : '<td class="zelle zelle-leer" title="No item">–</td>';

  return `
  <h1>Country comparison</h1>
  <p class="lead">Items × countries for procedure ${stand.verfahren} and the selected documents. Hover over a cell to see the summary.</p>
  ${cpHinweis()}
  ${vorschlaege.length ? `<div class="info"><p><strong>Suggestion for multi-country packs:</strong> ${vorschlaege.map(g => `${esc(g.name)} (${g.laender.join(', ')})`).join(' · ')} – <a href="#/multipack">check in Multipack</a></p></div>` : ''}
  <div class="zeile-zwischen" style="margin-bottom:10px">
    <label class="chip${ui.vergleichNurUnterschiede ? ' an' : ''}"><input type="checkbox" data-aktion="nur-unterschiede" ${ui.vergleichNurUnterschiede ? 'checked' : ''}>Differences only (${anzahlUnterschiede})</label>
    <span class="klein grau">${codes.length} countries · ${zeilen.length} rows</span>
  </div>
  <div class="tabelle-wrap"><table class="matrix">
    <thead><tr><th class="sticky">Item</th><th>Multi-country pack</th>${codes.map(c => `<th>${c}</th>`).join('')}</tr></thead>
    <tbody>${zeilen.map(z => `<tr class="${z.unterschied ? 'unterschied' : ''}">
      <td class="sticky">${esc(z.angabe)}<div class="klein grau">${esc(z.thema)}</div></td>
      <td class="klein">${z.multipack ? esc(TXT.multipack[z.multipack]) : '–'}</td>
      ${codes.map(c => zelle(z.zellen[c])).join('')}
    </tr>`).join('') || `<tr><td colspan="${codes.length + 2}" class="grau">No rows.</td></tr>`}</tbody>
  </table></div>
  ${stand.laender.length > codes.length ? `<p class="klein grau" style="margin-top:8px">No data, therefore not compared: ${stand.laender.filter(l => !hatDaten(l.code)).map(l => l.code).join(', ')}</p>` : ''}`;
}

/* ---------- View: Multipack ---------- */

function pruefeGruppe(g) {
  const ergebnisse = [];
  const ohne = g.laender.filter(c => !hatDaten(c));
  ergebnisse.push(ohne.length
    ? { ok: false, text: `No data available for: ${ohne.join(', ')}` }
    : { ok: true, text: 'Data is available for all countries in the group.' });

  const nichtGewaehlt = g.laender.filter(c => !gewaehlt(c));
  if (nichtGewaehlt.length) ergebnisse.push({ ok: false, text: `Not selected in Settings (legal status not set): ${nichtGewaehlt.join(', ')}` });

  const abgaben = new Set(g.laender.map(c => gewaehlt(c)?.abgabestatus || ''));
  if (abgaben.size > 1) ergebnisse.push({ ok: false, text: 'Legal status differs between countries – legal status goes in a separate field per country.' });
  else ergebnisse.push({ ok: true, text: `Legal status is the same everywhere (${TXT.abgabeKurz[[...abgaben][0]]}).` });

  const codes = g.laender.filter(hatDaten);
  const zeilen = vergleichsZeilen(codes);
  const konflikte = zeilen.filter(z => {
    const anf = codes.map(c => z.zellen[c]?.anforderung).filter(Boolean);
    return anf.includes('pflicht') && anf.includes('nicht_erwuenscht');
  });
  ergebnisse.push(konflikte.length
    ? { ok: false, text: `Conflict: mandatory in one country, not wanted in another – ${konflikte.map(z => z.angabe).join(', ')}` }
    : { ok: true, text: 'No item is mandatory in one country and not wanted in another.' });

  const textAbw = zeilen.filter(z => z.multipack === 'einmal_fuer_alle' &&
    new Set(codes.map(c => (z.zellen[c]?.textvorgabe || '').trim().toLowerCase()).filter(Boolean)).size > 1);
  ergebnisse.push(textAbw.length
    ? { ok: false, text: `Shared items with different required text: ${textAbw.map(z => z.angabe).join(', ')}` }
    : { ok: true, text: 'Shared items have no differing required text.' });

  const offen = codes.flatMap(c => geltendeAngaben(c)).filter(a => a.status !== 'belegt').length;
  if (offen) ergebnisse.push({ ok: false, text: `${offen} items in this group are not fully verified yet (to be checked / placeholder).` });
  return ergebnisse;
}

function viewMultipack() {
  const gruppen = stand.packungsgruppen;
  if (ui.multipackGruppe >= gruppen.length) ui.multipackGruppe = Math.max(0, gruppen.length - 1);
  const g = gruppen[ui.multipackGruppe];

  const auswahl = `
  <div class="karte">
    <div class="zeile-zwischen"><h2>Pack groups</h2>
      <div class="zeile">
        ${Object.keys(GRUPPEN_VORLAGEN).map(n => `<button class="knopf klein" type="button" data-aktion="gruppe-neu" data-wert="${n}">+ ${n}</button>`).join('')}
        <button class="knopf klein" type="button" data-aktion="gruppe-neu" data-wert="">+ Custom group</button>
      </div>
    </div>
    ${gruppen.length ? `<div class="segment" role="tablist">${gruppen.map((x, i) => `<button type="button" data-aktion="gruppe-wahl" data-wert="${i}" class="${i === ui.multipackGruppe ? 'an' : ''}">${esc(x.name)} (${x.laender.length})</button>`).join('')}</div>`
      : '<p class="grau">No pack group yet. Pick a template or create a custom group. Groups are saved with the working state.</p>'}
  </div>`;

  if (!g) return `<h1>Multipack</h1><p class="lead">Multi-country pack: one pack for several countries.</p>${auswahl}`;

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
  <p class="lead">Multi-country pack: one pack for several countries. It separates what appears <strong>once for all</strong> on the pack from what goes in a <strong>separate field per country</strong>.
    Mandatory items on outer and inner packaging are considered.</p>
  ${cpHinweis()}
  ${auswahl}
  <div class="karte">
    <div class="zeile-zwischen">
      <div class="zeile">
        <label class="klein">Name <input class="feld" data-aktion="gruppe-name" value="${esc(g.name)}" maxlength="40"></label>
        <label class="chip${g.nur_englisch ? ' an' : ''}"><input type="checkbox" data-aktion="gruppe-englisch" ${g.nur_englisch ? 'checked' : ''}>English-only variant (package leaflet)</label>
      </div>
      <button class="knopf klein" type="button" data-aktion="gruppe-weg">Remove group</button>
    </div>
    <details class="mehr" style="margin-top:10px"><summary>Change countries in this group</summary><div class="chips">${landChips}</div></details>
  </div>

  <div class="raster-2">
    <div class="karte">
      <h3>Does the group fit?</h3>
      <ul class="pruefliste">${pruefeGruppe(g).map(e => `<li><span class="${e.ok ? 'ok' : 'warn'}">${e.ok ? '✓' : '!'}</span> ${esc(e.text)}</li>`).join('')}</ul>
      ${g.nur_englisch ? `<div class="info"><p><strong>English-only variant:</strong> ${sprachAngaben.length
        ? 'Items on language: ' + sprachAngaben.map(a => `<a href="#/lexikon/${a.id.slice(0, 2)}">${esc(a.id)}</a>`).join(', ')
        : 'No items on language are available for these countries yet.'} Please check per country in the original source whether this is allowed.</p></div>` : ''}
    </div>
    <div class="karte">
      <h3>Carton layout</h3>
      <div class="faltschachtel">
        <div class="feld-gemeinsam">
          <h4>Once for all</h4>
          ${gemeinsam.size ? `<ul>${[...gemeinsam.values()].map(x => `<li>${esc(x.angabe)}${x.textvorgabe ? ` <span class="textvorgabe">${esc(x.textvorgabe)}</span>` : ''} <span class="grau klein">(${x.laender.join(', ')})</span></li>`).join('')}</ul>` : '<p class="klein grau">No shared mandatory items.</p>'}
        </div>
        <div class="felder-land">
          ${g.laender.map(c => `<div class="feld-land"><h4>${c}</h4>
            ${!hatDaten(c) ? '<p class="klein grau">No data</p>' : jeLand[c].length ? `<ul>${jeLand[c].map(a => `<li>${esc(a.angabe)}${a.textvorgabe ? ` <span class="textvorgabe">${esc(a.textvorgabe)}</span>` : ''}</li>`).join('')}</ul>` : '<p class="klein grau">No country-specific mandatory items.</p>'}
            ${(landInfo(c).sprachen || []).length ? `<p class="klein grau" style="margin:4px 0 0">Language: ${esc(landInfo(c).sprachen.join(', '))}</p>` : ''}
          </div>`).join('')}
        </div>
      </div>
    </div>
  </div>`;
}

/* ---------- View: Country reference ---------- */

function viewLexikon() {
  const umschalter = `<div class="segment" role="group" aria-label="View">
    <button type="button" data-aktion="lexikon-modus" data-wert="seite" class="${ui.lexikonModus === 'seite' ? 'an' : ''}">Page</button>
    <button type="button" data-aktion="lexikon-modus" data-wert="tabelle" class="${ui.lexikonModus === 'tabelle' ? 'an' : ''}">Table</button>
  </div>`;
  const legende = `<div class="legende">Origin: ${Object.keys(TXT.herkunft).map(herkunftBadge).join(' ')}
    <span>· Review status:</span> ${badge('s-belegt', TXT.status.belegt)} ${badge('s-zu_pruefen', TXT.status.zu_pruefen)} ${badge('s-platzhalter', TXT.status.platzhalter)}</div>`;

  let inhalt;
  if (ui.lexikonModus === 'tabelle') {
    const themen = [...new Set([...daten.laender.values()].flatMap(d => d.angaben.map(a => a.thema)))].sort((a, b) => a.localeCompare(b, 'en'));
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
          <option value="">All regions</option>
          ${['EU/EWR', 'Nicht EU/EWR'].map(r => `<option value="${r}" ${ui.lexikonRegion === r ? 'selected' : ''}>${REGION_TXT[r]}</option>`).join('')}
        </select>
        <label class="chip${ui.lexikonNurAbweichung ? ' an' : ''}"><input type="checkbox" data-aktion="lexikon-abweichung" ${ui.lexikonNurAbweichung ? 'checked' : ''}>Deviations from EU standard only</label>
        <label class="chip${ui.lexikonNurMitDaten ? ' an' : ''}"><input type="checkbox" data-aktion="lexikon-mit-daten" ${ui.lexikonNurMitDaten ? 'checked' : ''}>Countries with data only</label>
      </div>
      <div class="legende" style="margin-bottom:8px">Category: ${Object.keys(TXT.kategorie).map(kategorieBadge).join(' ')}</div>
      ${themen.length ? `<div class="tabelle-wrap"><table class="matrix">
        <thead><tr><th class="sticky">Country</th>${themen.map(t => `<th>${esc(t)}</th>`).join('')}</tr></thead>
        <tbody>${laender.map(l => `<tr><td class="sticky"><a href="#/lexikon/${l.code}">${l.code}</a></td>${themen.map(t => zelle(l.code, t)).join('')}</tr>`).join('')}</tbody>
      </table></div>` : '<div class="leer">No data yet.</div>'}`;
  } else {
    const code = ui.lexikonLand || stand.laender[0]?.code || [...daten.laender.keys()][0] || 'AT';
    ui.lexikonLand = code;
    const d = daten.laender.get(code);
    const info = landInfo(code);
    const auswahl = `<select class="feld" data-aktion="lexikon-land">${LAENDER_ALLE.map(l => `<option value="${l.code}" ${l.code === code ? 'selected' : ''}>${l.code}${hatDaten(l.code) ? '' : ' (no data)'}</option>`).join('')}</select>`;
    let profil;
    if (!d) {
      profil = `<div class="leer">No data available for ${code} yet.</div>`;
    } else {
      const themen = new Map();
      d.angaben.forEach(a => { if (!themen.has(a.thema)) themen.set(a.thema, []); themen.get(a.thema).push(a); });
      profil = `
        <div class="karte">
          <h2>${code}</h2>
          <div class="profil-basis">
            <div><span>Authority</span>${esc(info.behoerde || '–')}</div>
            <div><span>Languages</span>${esc((info.sprachen || []).join(', ') || '–')}</div>
            <div><span>Region / groups</span>${esc(REGION_TXT[info.region] || info.region)}${info.gruppen?.length ? ' · ' + esc(info.gruppen.join(', ')) : ''}</div>
            <div><span>Data version</span>${esc(d.datenstand.kennung)} of ${datum(d.datenstand.zuletzt_aktualisiert)}</div>
          </div>
          ${d.datenstand.basis ? `<p class="klein grau" style="margin:0">Basis: ${esc(d.datenstand.basis)}</p>` : ''}
        </div>
        ${[...themen.entries()].map(([t, ang]) => `<h3 class="bereich-titel">${esc(t)} <span class="grau">${ang.length}</span></h3>${ang.map(a => angabeHtml(a)).join('')}`).join('')}`;
    }
    inhalt = `<div class="zeile" style="margin-bottom:12px">${auswahl}</div>${profil}`;
  }

  return `
  <div class="zeile-zwischen"><h1>Country reference</h1>${umschalter}</div>
  <p class="lead">All items per country – regardless of procedure and selection.</p>
  ${legende}
  <div style="margin-top:14px">${inhalt}</div>`;
}

/* ---------- View: News ---------- */

function viewNews() {
  const alle = [...daten.news].sort((a, b) => String(b.datum).localeCompare(String(a.datum)));
  const laender = [...new Set(alle.map(n => n.land))].sort();
  const themen = [...new Set(alle.map(n => n.thema))].sort((a, b) => a.localeCompare(b, 'en'));
  const liste = alle.filter(n =>
    (!ui.newsLand || n.land === ui.newsLand) &&
    (!ui.newsThema || n.thema === ui.newsThema) &&
    (!ui.newsNurNeu || monateSeit(n.datum) <= 2));
  return `
  <h1>News</h1>
  <p class="lead">Authority news on labelling and package leaflets.</p>
  <div class="zeile" style="margin-bottom:12px">
    <select class="feld" data-aktion="news-land"><option value="">All countries</option>${laender.map(c => `<option value="${c}" ${ui.newsLand === c ? 'selected' : ''}>${c}</option>`).join('')}</select>
    <select class="feld" data-aktion="news-thema"><option value="">All topics</option>${themen.map(t => `<option ${ui.newsThema === t ? 'selected' : ''}>${esc(t)}</option>`).join('')}</select>
    <label class="chip${ui.newsNurNeu ? ' an' : ''}"><input type="checkbox" data-aktion="news-neu" ${ui.newsNurNeu ? 'checked' : ''}>New only (last 2 months)</label>
  </div>
  ${liste.length ? liste.map(n => `
    <article class="news-eintrag">
      <div class="meta"><span>${datum(n.datum)}</span><span><strong>${esc(n.land)}</strong></span><span>${esc(n.behoerde)}</span><span>${esc(n.thema)}</span>${herkunftBadge(n.herkunft)}</div>
      <h3>${esc(n.titel)}</h3>
      <p>${esc(n.kurz)}</p>
      <div class="meta">
        ${n.inkrafttreten ? `<span>In force: <strong>${datum(n.inkrafttreten)}</strong></span>` : ''}
        ${n.uebergangsfrist ? `<span>Transition period: ${esc(n.uebergangsfrist)}</span>` : ''}
        ${(n.lexikon_ids || []).length ? `<span>In country reference: ${n.lexikon_ids.map(id => `<a href="#/lexikon/${esc(landAusId(id))}">${esc(id)}</a>`).join(', ')}</span>` : ''}
      </div>
      ${quelleHtml(n.quelle)}
    </article>`).join('') : '<div class="leer">No entries for this selection.</div>'}`;
}

/* ---------- View: General information ---------- */

function viewAllgemein() {
  const a = daten.allgemein;
  if (!a) return '<h1>General information</h1><div class="leer">The general information could not be loaded.</div>';
  return `
  <h1>General information</h1>
  <p class="lead">Legislation and guidelines that apply to all countries. As of ${datum(a.datenstand.zuletzt_aktualisiert)}.</p>
  <div class="info"><p>The detailed and sourced version is in <a href="#/guides/eu-framework">Guides → EU framework</a>. The cards below are the earlier short overview.</p></div>
  ${a.abschnitte.map(s => `
    <div class="karte">
      <div class="angabe-kopf" style="margin-bottom:6px"><h3 style="margin:0">${esc(s.titel)}</h3>${herkunftBadge(s.herkunft)}${statusBadge(s.status)}</div>
      <p>${esc(s.kurz)}</p>
      ${s.punkte.length ? `<ul>${s.punkte.map(p => `<li>${esc(p)}</li>`).join('')}</ul>` : ''}
      ${quelleHtml(s.quelle, s.stand)}
    </div>`).join('')}`;
}

/* ---------- View: Guides (Markdown documents of the knowledge base) ---------- */

function mdInline(t) {
  let s = esc(t);
  s = s.replace(/`([^`]+)`/g, '<code>$1</code>');
  s = s.replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>');
  s = s.replace(/(^|[\s(])(https?:\/\/[^\s<|]+[^\s<|.,;:)])/g, '$1<a href="$2" target="_blank" rel="noopener noreferrer">$2</a>');
  s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  return s;
}

function mdHtml(md) {
  const z = md.replace(/\r/g, '').split('\n');
  const out = [];
  let i = 0, liste = false;
  const listeZu = () => { if (liste) { out.push('</ul>'); liste = false; } };
  while (i < z.length) {
    const l = z[i];
    if (/^```/.test(l)) {
      listeZu(); const code = []; i++;
      while (i < z.length && !/^```/.test(z[i])) code.push(z[i++]);
      out.push(`<pre>${esc(code.join('\n'))}</pre>`); i++; continue;
    }
    if (/^\|/.test(l) && i + 1 < z.length && /^\|[\s:|-]+\|?\s*$/.test(z[i + 1])) {
      listeZu();
      const zellen = r => r.replace(/^\||\|\s*$/g, '').split('|').map(c => c.trim());
      const kopf = zellen(l); i += 2; const zeilen = [];
      while (i < z.length && /^\|/.test(z[i])) zeilen.push(zellen(z[i++]));
      out.push(`<div class="tabelle-wrap"><table><thead><tr>${kopf.map(c => `<th>${mdInline(c)}</th>`).join('')}</tr></thead><tbody>${zeilen.map(r => `<tr>${r.map(c => `<td>${mdInline(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`);
      continue;
    }
    const h = l.match(/^(#{1,4})\s+(.*)$/);
    if (h) { listeZu(); const n = Math.min(h[1].length + 1, 5); out.push(`<h${n} class="md-h">${mdInline(h[2])}</h${n}>`); i++; continue; }
    const li = l.match(/^\s*(?:[-*]|\d+\.)\s+(.*)$/);
    if (li) {
      if (!liste) { out.push('<ul>'); liste = true; }
      let t = li[1]; i++;
      while (i < z.length && /^\s{2,}\S/.test(z[i]) && !/^\s*(?:[-*]|\d+\.)\s+/.test(z[i])) t += ' ' + z[i++].trim();
      out.push(`<li>${mdInline(t)}</li>`); continue;
    }
    if (!l.trim()) { listeZu(); i++; continue; }
    listeZu();
    let p = l; i++;
    while (i < z.length && z[i].trim() && !/^(#{1,4}\s|\||```|\s*(?:[-*]|\d+\.)\s)/.test(z[i])) p += ' ' + z[i++].trim();
    out.push(`<p>${mdInline(p)}</p>`);
  }
  listeZu();
  return out.join('\n');
}

function ladeGuide(id) {
  if (daten.guides.has(id)) return;
  daten.guides.set(id, undefined);
  fetch('wissen/' + id + '.md', { cache: 'no-cache' })
    .then(r => r.ok ? r.text() : Promise.reject(new Error('HTTP ' + r.status)))
    .then(t => daten.guides.set(id, t), () => daten.guides.set(id, null))
    .then(() => { if (aktuelleView().view === 'guides') render(); });
}

function viewGuides() {
  const teile = location.hash.replace(/^#\/?/, '').split('/').slice(1).map(decodeURIComponent);
  const id = teile.join('/');
  if (!id || !/^[A-Za-z0-9_\-]+(\/[A-Za-z0-9_\-]+)?$/.test(id)) {
    const codes = LAENDER_ALLE.map(l => l.code);
    return `
  <h1>Guides</h1>
  <p class="lead">The knowledge base behind the data: procedures, rules and overviews, each statement with its source.</p>
  ${GUIDES.map(g => `<div class="karte"><h3 style="margin:0 0 4px"><a href="#/guides/${g.id}">${esc(g.titel)}</a></h3><p style="margin:0">${esc(g.kurz)}</p></div>`).join('')}
  <div class="karte"><h3 style="margin:0 0 4px">Country files (full text with sources and open points)</h3>
    <p class="chips">${codes.map(c => `<a class="chip" href="#/guides/laender/${c}">${c}</a>`).join(' ')}</p>
    <h3 style="margin:10px 0 4px">Blue box per country (CMDh Rev. 28 next to national sources)</h3>
    <p class="chips">${codes.map(c => `<a class="chip" href="#/guides/bluebox/${c}">${c}</a>`).join(' ')}</p></div>`;
  }
  ladeGuide(id);
  const md = daten.guides.get(id);
  const zurueck = '<p class="nicht-drucken"><a href="#/guides">← All guides</a></p>';
  if (md === undefined) return zurueck + '<p class="grau">Loading …</p>';
  if (md === null) return zurueck + '<div class="leer">This document could not be loaded.</div>';
  return `${zurueck}<article class="md">${mdHtml(md)}</article>`;
}

/* ---------- View: Maintenance ---------- */

function viewPflege() {
  const sortiert = [...LAENDER_ALLE].sort((a, b) => hatDaten(b.code) - hatDaten(a.code));
  const zeilen = sortiert.map(l => {
    const d = daten.laender.get(l.code);
    if (!d) return `<tr><td><strong>${l.code}</strong></td><td colspan="7" class="grau">No data</td></tr>`;
    const ang = d.angaben;
    const z = s => ang.filter(a => a.status === s).length;
    const ohneLink = ang.filter(a => !a.quelle?.link).length;
    const alt = ang.filter(a => monateSeit(a.zuletzt_geprueft || a.stand) > 12).length;
    const aeltest = ang.map(a => a.zuletzt_geprueft || '').filter(Boolean).sort()[0];
    return `<tr>
      <td><a href="#/lexikon/${l.code}"><strong>${l.code}</strong></a></td>
      <td class="klein">${esc(d.datenstand.kennung)}<br><span class="grau">${datum(d.datenstand.zuletzt_aktualisiert)}</span></td>
      <td>${ang.length}</td>
      <td>${z('belegt')}</td>
      <td>${z('zu_pruefen') ? badge('s-zu_pruefen', z('zu_pruefen')) : 0}</td>
      <td>${z('platzhalter') ? badge('s-platzhalter', z('platzhalter')) : 0}</td>
      <td>${ohneLink ? badge('s-zu_pruefen', ohneLink) : 0}</td>
      <td>${alt ? badge('s-zu_pruefen', alt) : 0}<span class="grau klein"> ${aeltest ? '· oldest ' + datum(aeltest) : ''}</span></td>
    </tr>`;
  }).join('');

  const offen = [...daten.laender.values()].flatMap(d => d.angaben).filter(a => a.status !== 'belegt' || !a.quelle?.link);
  const allgOffen = (daten.allgemein?.abschnitte || []).filter(s => s.status !== 'belegt' || !s.quelle?.link);
  const newsOffen = daten.news.filter(n => !n.quelle?.link);
  const summe = offen.length + allgOffen.length + newsOffen.length;
  const linkFehlt = q => q?.link ? '' : ' ' + badge('s-zu_pruefen', 'Link missing');

  return `
  <h1>Maintenance overview</h1>
  <p class="lead">Data status per country: what is verified, what still needs checking and which items have not been checked for more than 12 months.
    Changes go through a change list for approval and are then added to the repository.</p>
  ${daten.fehler.length ? `<div class="hinweis"><p><strong>Loading errors:</strong> ${daten.fehler.map(esc).join(' · ')}</p></div>` : ''}
  <div class="tabelle-wrap"><table>
    <thead><tr><th>Country</th><th>Data version</th><th>Items</th><th>Verified</th><th>To be checked</th><th>Placeholder</th><th>No link</th><th>Checked &gt; 12 months ago</th></tr></thead>
    <tbody>${zeilen}</tbody>
  </table></div>

  <div class="karte" style="margin-top:16px">
    <h2>Open points (${summe})</h2>
    ${summe ? `<div class="tabelle-wrap"><table>
      <thead><tr><th>ID</th><th>Item</th><th>Status</th><th>Source</th></tr></thead>
      <tbody>
        ${offen.map(a => `<tr><td class="klein"><a href="#/lexikon/${landAusId(a.id)}">${esc(a.id)}</a></td><td>${esc(a.angabe)}</td><td>${badge('s-' + a.status, TXT.status[a.status])}${linkFehlt(a.quelle)}</td><td class="klein">${esc(a.quelle?.dokument || '')}</td></tr>`).join('')}
        ${allgOffen.map(s => `<tr><td class="klein"><a href="#/allgemein">${esc(s.id)}</a></td><td>${esc(s.titel)}</td><td>${badge('s-' + s.status, TXT.status[s.status])}${linkFehlt(s.quelle)}</td><td class="klein">${esc(s.quelle?.dokument || '')}</td></tr>`).join('')}
        ${newsOffen.map(n => `<tr><td class="klein"><a href="#/news">${esc(n.id)}</a></td><td>${esc(n.titel)}</td><td>${badge('s-zu_pruefen', 'Link missing')}</td><td class="klein">${esc(n.quelle?.dokument || '')}</td></tr>`).join('')}
      </tbody></table></div>` : '<p class="ok">No open points.</p>'}
  </div>`;
}

/* ---------- Routing and rendering ---------- */

const VIEWS = {
  einstellungen: viewEinstellungen, ergebnis: viewErgebnis, vergleich: viewVergleich, multipack: viewMultipack,
  lexikon: viewLexikon, news: viewNews, guides: viewGuides, allgemein: viewAllgemein, pflege: viewPflege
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

/* ---------- Input ---------- */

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
    case 'aktiv-land': ui.aktivLand = code; render({ scroll: true }); return;
    case 'csv': exportCsv(); return;
    case 'drucken': window.print(); return;
    case 'gruppe-neu': {
      const name = wert || 'Custom group';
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
    case 'gruppe-name': stand.packungsgruppen[ui.multipackGruppe].name = el.value.trim() || 'Group'; break;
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

/* Warn before closing with unsaved changes */
window.addEventListener('beforeunload', e => {
  if (!ungespeichert) return;
  e.preventDefault();
  e.returnValue = '';
});

/* ---------- CSV export ---------- */

function exportCsv() {
  const zeilen = [['Country', 'Document', 'Topic', 'Item', 'Requirement', 'Required text', 'Summary', 'Origin', 'Review status', 'Source', 'Section', 'Link', 'As of', 'Done']];
  for (const l of stand.laender) {
    for (const a of geltendeAngaben(l.code)) {
      zeilen.push([l.code,
        a.bereich.map(bereichName).join(', '),
        a.thema, a.angabe, TXT.anforderung[a.anforderung], a.textvorgabe || '', a.kurz,
        TXT.herkunft[a.herkunft], TXT.status[a.status], a.quelle?.dokument || '', a.quelle?.abschnitt || '', a.quelle?.link || '',
        a.stand, stand.haekchen.has(a.id) ? 'yes' : 'no']);
    }
  }
  const csv = '﻿' + zeilen.map(z => z.map(v => `"${String(v).replace(/"/g, '""')}"`).join(';')).join('\r\n');
  herunterladen(new Blob([csv], { type: 'text/csv;charset=utf-8' }), `labeling-checklist-${heute()}.csv`);
}

function herunterladen(blob, name) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = name;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/* ---------- Save / open working state ---------- */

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
  const name = ui.dateiName || `labeling-working-state-${heute()}.json`;
  if (window.showSaveFilePicker) {
    try {
      const handle = await window.showSaveFilePicker({ suggestedName: name, types: [{ description: 'Working state (JSON)', accept: { 'application/json': ['.json'] } }] });
      const w = await handle.createWritable();
      await w.write(inhalt); await w.close();
      ui.dateiName = handle.name;
      nachSpeichern();
      return;
    } catch (err) {
      if (err && err.name === 'AbortError') return;
      // otherwise fall back to a normal download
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
  if (ungespeichert && !confirm('You have unsaved changes. Open another working state anyway?')) return;
  const input = $('#datei-input');
  input.value = '';
  input.click();
}

$('#datei-input').addEventListener('change', async e => {
  const datei = e.target.files[0];
  if (!datei) return;
  let j;
  try { j = JSON.parse(await datei.text()); } catch { return zeigeDialog('<h2>File cannot be read</h2><p>The file is not a valid JSON file.</p>'); }
  if (j.format !== 'labeling-info-arbeitsstand') return zeigeDialog('<h2>Wrong file format</h2><p>The file is not a working state of this tool.</p>');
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
    packungsgruppen: (j.packungsgruppen || []).map(g => ({ name: g.name || 'Group', laender: g.laender || [], nur_englisch: !!g.nur_englisch })),
    haekchen: new Set([...haekchen].filter(id => alleIds.has(id)))
  };
  const reihenfolge = LAENDER_ALLE.map(l => l.code);
  stand.laender.sort((x, y) => reihenfolge.indexOf(x.code) - reihenfolge.indexOf(y.code));
  ui.dateiName = dateiName;
  ui.markiert = geaendert;
  ui.markiertLaender = new Set(abgleich.filter(x => !x.gleich && x.ids.length).map(x => x.code));
  ui.aktivLand = null;
  markiereUngespeichert(entfernt.length > 0);

  const geaenderteHaken = [...geaendert].filter(id => stand.haekchen.has(id));
  const zeilen = abgleich.map(x => `<tr><td><strong>${esc(x.code)}</strong></td><td class="klein">${esc(x.alt || '–')}</td><td class="klein">${esc(x.neu || '–')}</td>
    <td>${x.gleich ? '<span class="ok">unchanged</span>' : `<span class="warn">${x.ids.length} item(s) changed</span>`}</td></tr>`).join('');
  const html = `
    <h2>Working state opened</h2>
    <p class="klein grau">${esc(dateiName)} · saved on ${datum(j.gespeichert_am)}</p>
    <h3>Comparison with the current data</h3>
    <div class="tabelle-wrap"><table><thead><tr><th>Country</th><th>Saved</th><th>Current</th><th>Result</th></tr></thead><tbody>${zeilen || '<tr><td colspan="4">No countries</td></tr>'}</tbody></table></div>
    ${entfernt.length ? `<div class="hinweis" style="margin-top:12px"><p>${entfernt.length} ticked item(s) no longer exist and were removed: ${entfernt.map(esc).join(', ')}</p></div>` : ''}
    ${geaendert.size ? `<p style="margin-top:12px">Changed items are outlined in orange in the results.</p>` : '<p style="margin-top:12px" class="ok">No changes since saving.</p>'}
    ${geaenderteHaken.length ? `<label class="chip an"><input type="checkbox" id="haken-zuruecksetzen" checked> Clear the ticks of the ${geaenderteHaken.length} changed item(s)</label>` : ''}`;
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

/* ---------- Load data ---------- */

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
    ergebnisse.forEach(r => {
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
    $('#inhalt').innerHTML = `<div class="hinweis"><p>Please open this page via GitHub Pages (or a web server). When opened directly as a file, the browser cannot load the data.</p></div>`;
    return;
  }
  const { view, param } = aktuelleView();
  if (view === 'lexikon' && param) ui.lexikonLand = param.toUpperCase();
  render();
}

start();
