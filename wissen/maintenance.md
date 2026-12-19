# Maintenance: how to keep each kind of data up to date

Research date 2026-12-19. Local copy = `quellen/`; every file with URL, hash and date is in `quellen/INDEX.md` and `download/log.csv`.

## 1. Data, source, rhythm

| Data in the knowledge base | Source to watch | Check | How to see a change | What to update |
|---|---|---|---|---|
| Safety wording (signals) | EMA: PRAC recommendations on safety signals | monthly, after each PRAC meeting | new "New product information wording" document; EPITT number | `eu-updates.md` 4; product check → variation C.3 |
| PSUSA and referral outcomes | EMA PSUSA and referral pages; CMDh press release | monthly | new outcome, date of Commission Decision or CMDh position (starts the deadline) | products concerned; `how-to-submit-text-changes.md` example 2 if rules change |
| Additional-monitoring list | EMA: medicines under additional monitoring | monthly | product or substance added or removed | triangle and statement → variation C.10 |
| Reference product texts (generics) | EPAR with tracked changes; national databases | monthly | revision number and date of the PI | variation C.2 |
| QRD templates and appendices | EMA: product-information (QRD) templates | quarterly | version number (now 10.4; v11 is a draft), "last updated" | `what-goes-where.md`, `eu-framework.md` 3 and 11 |
| ADR reporting contacts | QRD Appendix V | quarterly | version and date (now Version 36, 27 October 2026) | country file, topic `adr-reporting`; printed leaflets |
| Excipient warnings | EMA: annex to the excipients guideline | quarterly | revision (now 5, 5 Dec 2025), column "updated on" per excipient | products with that excipient; 3-year limit |
| Blue box, CP | EudraLex Volume 2C, packaging-information guideline | quarterly | revision (now 14.9, August 2026), list of changed countries on page 2 | `werkzeug/bluebox-cp.txt`, then `node werkzeug/bluebox.mjs` |
| Blue box, MRP/DCP/NP | CMDh/258/2012 (now Rev. 28, October 2026); national pages | monthly on the CMDh "recently published" page | revision number; tracked version | `bluebox/XX.md`, `laender/XX.md` |
| Variation categories | Commission C/2025/5045; CMDh Art. 5 recommendations; CMDh and EMA Q&As | quarterly | new OJ reference, new Q&A revision | `how-to-submit-text-changes.md` 2 |
| Procedures, forms, fees | EMA Q&A pages, CMDh guidance, national portals | quarterly; fees in January | "Rev." month in the question, document revision | `how-to-submit-text-changes.md` 3–8 |
| National law | official gazettes named in the country files | twice a year | consolidated date, amending act | `laender/XX.md`, `authority` and the topic concerned |
| National guidance, news | NCA pages in `quellen/nca-liste.md` | monthly for your main markets, otherwise quarterly | news list, document version | `## Authority updates` in the country file |
| Symbols | country files and `symbols.md` | with each change of national law | new order or decree, new image file | `symbols.md`, `quellen/symbole/` |
| Safety features | Commission safety-features page; national verification organisation | quarterly | Q&A version (now 22, 10 July 2026) | topic `safety-features` |
| ePI | EMA ePI page and roadmap | quarterly | roadmap date (now 14 Dec 2026) | `eu-updates.md` 1; country files |
| EU reform | Commission reform page, EMA FAQ, CMDh reform page, OJ | quarterly | implementing and delegated acts; national transposition | `eu-updates.md` 2; `what-goes-where.md` 5 |
| Packaging waste | Commission packaging page, OJ | twice a year | label implementing act | `eu-updates.md` 5 |
| Switzerland | Swissmedic guidance and journal | quarterly | document version (ZL300_00_001, ZL000_00_021) | `laender/CH.md` |
| United Kingdom | MHRA guidance on GOV.UK | quarterly | "last updated" line on the page | `laender/UK.md` |

## 2. Routine

1. **Fetch again:** `node werkzeug/fetch.mjs download/<list>.txt` skips URLs already in the log. To refresh a page, remove its line from `download/log.csv` first, keep the old file with the date in its name and compare.
2. **Make text:** `node werkzeug/totext.mjs`.
3. **Compare** old and new text; look first at the revision table or the document history.
4. **Edit the statement in place:** change content, source version, page and the date; keep the ID. Old rule still running in a transition? Keep it with an end date.
5. **Set the status again:** `verified` only after reading the primary source.
6. **Log it** under `## Authority updates` (country) or in `eu-updates.md`: date, document, one-line consequence.
7. **Check the knock-on files:** `what-goes-where.md`, `symbols.md`, `bluebox/XX.md`, `how-to-submit-text-changes.md`.
8. **Rebuild the generated files:** `node werkzeug/index.mjs`, `status.mjs`, `symbols.mjs` and `bluebox.mjs`. `status.mjs` writes `_status-table.md`; copy the table into `STATUS.md`, section 2.

## 3. Product data you have to maintain yourself

Public sources cannot supply these. Suggested minimum record per product and country:

| Field | Why | Changes with |
|---|---|---|
| Approved text version and date, per language | basis of every mock-up | each PI variation |
| Procedure number, MA number, EU sub-number or national pack code | blue box, Art. 57/PMS data | new pack, transfer |
| Reference product and its current PI date | C.2 alignment | EPAR update |
| Excipients with known effect and quantity | warnings | formulation, annex revision |
| QRD version used; user test or bridging report | gap check | template update |
| Legal status and reimbursement per country | blue box | national decision |
| Artwork code, print version, first batch with the new text | proof of implementation | each print run |
| Deadline of the authority, sell-off end | compliance | safety changes |
| Entries in Art. 57/PMS, national databases, SmPC portals, safety-feature master data | must match the approved text | each change |

## 4. Access limits met on 2026-12-19

- **hma.eu** excludes PDFs from automated retrieval. Open new revisions by hand in a browser and save them in `quellen/www.hma.eu/`; `totext.mjs` then makes the text. The state of December 2026 (blue box Rev. 28 and 161 further documents) is on disk, supplied by the owner.
- **EUR-Lex** answers scripts with a bot check. Use the Publications Office: `node werkzeug/celex.mjs <CELEX>`.
- **vvkt.lrv.lt** shows a bot check. Not bypassed. Open it by hand; three documents were saved by the owner on 2026-12-19.
- **EMA** limits the request rate; run large lists at night.
- Complete list with reasons: `download/failed.csv`.

## 5. Calendar of known dates
Details and sources: `eu-updates.md` (EU) and the statement `XX-upcoming…` of each country file.

| Date | Who | What to do |
|---|---|---|
| 23 Dec 2026 | EU | New Directive (EU) 2026/2649 and Regulation (EU) 2026/2648 enter into force; no text change yet |
| 31 Dec 2026 | LV | ePIL pilot ends according to the current regulation: no packs without paper leaflet afterwards unless ZVA confirms |
| 31 Dec 2026 | SK | Last day of the old fee list (61(3) notification EUR 50, then EUR 100) |
| 1 Jan 2027 | BE | New application form version 1.28.0.0 mandatory for new applications; new fees |
| 1 Jan 2027 | EE | The Medicines Act text read ends on 31 Dec 2026: read the new version |
| 1 Jan 2027 | LT | ePIL phase 3 planned, still under discussion, needs European Commission approval |
| 8 Feb 2027 | IT | End of the stabilisation period: Data Matrix, carta-valori device and tamper-evident element on every batch released afterwards (Rx scope, see `IT.md`) |
| 10 Feb 2027 | IT | No "/E" suffix on AIC numbers of centrally authorised products |
| 1 Apr 2027 | UK | New fees possible (result of the consultation not found) |
| H1 / H2 2027 | EU | Voluntary ePI: oncology CAPs / all CAPs; first national wave in H2 (AT, BE, DE, IS, NO, PT, ES, SE) |
| 31 Dec 2027 | IE, MT | Last date for packs with UK administrative details |
| 1 Jan 2028 | FI | New regulation on automated dose dispensing planned |
| 24 Dec 2028 | EU | New pharmaceutical law applies (transition for Title V labelling until 24 Dec 2033) |
| 31 Dec 2028 | RO | Latest date for the capital-letter warning in all leaflets |
| 1 Jan 2035 | Nordic | End of the pilot for English-only hospital packs |
| every year | IT, DE | IT doping list; DE check the fee regulation and the doping annex |
| no date | SI, ES, CH, HU | SI new labelling rules due; ES order on the cupón precinto; CH decision of Parliament on safety features; HU authority name and contacts for side-effect reporting |
