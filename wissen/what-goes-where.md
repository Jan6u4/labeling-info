# What goes into which text

SmPC, package leaflet (PL), outer carton, immediate label, blister, blue box – EU baseline first, national additions after that.
Research date 2026-12-19. All statements in sections 1–4 are `verified` in the sources named, unless marked.

**Source IDs**
- **Q** = QRD annotated template v10.4 (EMA, 29 Feb 2024), number = its section. Written for CP; the MRP/DCP template v4.2 has the same section order.
- **S** = Commission guideline on SmPC, Rev. 2, September 2009. **R** = readability guideline, 12 January 2009. **X** = excipients guideline, March 2018.
- **D** = Directive 2001/83/EC (consolidated 1 January 2025). **N** = Directive (EU) 2026/2649 (applies 24 December 2028). **P** = packaging-information guideline Rev. 14.9.
- Country IDs (`DE-…`) = `laender/XX.md`; blue box per country = `bluebox/XX.md`.

## 1. Matrix: information item → text

"–" = not foreseen there. Label numbers are the QRD Annex IIIA sections.

| Item | SmPC | PL | Outer carton | Immediate label (full) | Small unit ≤ 10 ml | Blister | Source |
|---|---|---|---|---|---|---|---|
| Name, strength, form | 1 | title, 1 | 1 | 1 | 1 | 1 | Q, S 1 |
| Active substance (INN) | 2 | title, 1, 6 | 1 | 1 | 1 | 1 | Q |
| Quantity of active substance | 2 | 6 | 2 | 2 | – | – | Q, S 2 |
| All excipients | 6.1 | 6 | 3 for injectable, topical, eye and inhaled products | 3, same rule | – | – | Q, X |
| Excipients with known effect | 2 (with quantity), 4.3/4.4 | 2 ("X contains …") | 3, with e.g. "see leaflet for further information" | 3 | – | – | Q, X, S 2 |
| Form, pack size, contents | 3, 6.5 | 6 | 4 | 4 | 5 (weight, volume, unit) | – | Q |
| Appearance, score line | 3 | 6 (look), 3 (score line) | – | – | – | – | Q, S 3 |
| Indication | 4.1 | 1 | 15, non-prescription only | 15 | – | – | Q |
| Dose | 4.2 | 3 | 15, non-prescription only | 15 | – | – | Q |
| Method and route | 4.2 | 3 | 5, plus "Read the package leaflet before use." | 5 | 1 (route), 2 (method) | – | Q |
| Preparation, handling | 6.6 (12 for radiopharmaceuticals) | 3 or instructions | 5, short | 5 | – | – | Q, S 4.2 |
| Contraindications | 4.3 | 2 "Do not take/use", all of them, same order | 15, non-prescription only | – | – | – | Q |
| Warnings, monitoring | 4.4 | 2 | 7, only if very important for risk minimisation | 7 | 6, if space | 5, if space | Q |
| Interactions | 4.5 | 2 | – | – | – | – | Q |
| Pregnancy, breast-feeding, fertility | 4.6 | 2 | 7 in exceptional cases; national pictogram | – | – | – | Q; `symbols.md` |
| Driving and machines | 4.7 | 2 | national pictogram or text | – | – | – | Q; `symbols.md` |
| Side effects | 4.8 | 4 | – | – | – | – | Q |
| ADR reporting text | end of 4.8 | end of 4 | – | – | – | – | Q; contacts in Appendix V |
| Overdose | 4.9 | 3 | – | – | – | – | Q |
| Missed dose, stopping | 4.2, 4.4 | 3 | – | – | – | – | Q |
| ATC, mechanism, studies | 5.1 | 1, in lay words: group and, if useful, benefit | – | – | – | – | Q |
| Pharmacokinetics, preclinical data | 5.2, 5.3 | – | – | – | – | – | Q |
| Black triangle and statement | before 1 | before the introduction | – | – | – | – | Q |
| Biological: traceability | 4.4 | – | batch number in 13 | 13 | 4 | 4 | Q |
| Incompatibilities | 6.2 | if relevant for the user | – | – | – | – | Q |
| Shelf life, in-use shelf life | 6.3 | 5 | 8 (expiry, in-use period) | 8 | 3 | 3 | Q |
| Storage conditions | 6.4 | 5 | 9 | 9 | 6, if space | – | Q, Appendix III |
| "Out of the sight and reach of children" | – | 5 | 6 | 6 | – | – | Q |
| Disposal | 6.6 | 5 | 10; collection system in the blue box | 10 | – | – | Q |
| Batch number | – | – | 13 | 13 | 4 | 4 | Q, Appendix IV |
| MAH | 7 | 6 | 11, with address | 11 | – | 2, name only | Q |
| Local representative | – | 6, optional | blue box, optional | – | – | – | Q, P |
| Batch-release manufacturer | – (CP: Annex II) | 6 | – | – | – | – | Q |
| MA number | 8 | – | 12 | 12 | – | – | Q |
| Legal status | – (CP: Annex II) | – | 14 and national text in the blue box | – | – | – | Q, P |
| Braille | – | accessible format on request | 16 | – | – | – | Q, D 56a |
| Unique identifier (2D code, PC, SN, NN) | – | – | 17, 18 | headings stay, left blank | – | – | Q |
| Price, reimbursement, national number | – | – | blue box | – | – | – | D 57, P |
| Date of the text | 9 (authorisation), 10 (revision) | end: last revision | – | – | – | – | Q, D 59 |
| QR code | 1 address line at the end, if approved | if approved | if approved | – | – | – | EU-SYM-QR |

## 2. SmPC: what belongs in each section, and common mistakes

| Section | Put here | Not here | Source |
|---|---|---|---|
| 1 | name, strength, full Standard Term, plural for tablets/capsules; no ®, ™ | route or container, unless needed for safety or part of the term | Q, S 1 |
| 2 | active moiety per unit ("60 mg toremifene (as citrate)"); parenterals: per container and per ml; listed excipients with quantity; "For the full list of excipients, see section 6.1." | overages, overfill, pharmacopoeia grade | S 2 |
| 3 | Standard Term, singular; appearance, size, score-line statement; before reconstitution | appearance after reconstitution → 4.2 and 6.6 | S 3 |
| 4.1 | disease, treatment/prevention/diagnosis, age groups with limits | study endpoints; further study results → 5.1 | S 4.1 |
| 4.2 | dose per indication, route and group; "once daily" in words; missed dose; children always covered, if necessary by a standard sentence | abbreviations such as BID; preparation details → 6.6 | S 4.2 |
| 4.3 | situations in which the product must not be given | groups only not studied → 4.4; lack of data alone is no contraindication | S 4.3 |
| 4.4 | risks that need a precaution or a warning, ordered by importance; monitoring: why, when, how; risk-minimisation measures | contraindications again; every reaction named here must also be in 4.8 | S 4.4 |
| 4.5 | clinically relevant interactions, studies only in adults if so | – | Q |
| 4.6 | pregnancy, breast-feeding, fertility, contraception; wording from Appendix I; say so if no fertility data exist | – | Q, S 4.6 |
| 4.7 | one of four levels: no or negligible, minor, moderate, major; precautions for moderate and major | major influence also needs 4.4 | S 4.7 |
| 4.8 | summary, one table by MedDRA system organ class and frequency, selected reactions, children, reporting text | "well tolerated", number of spontaneous reports, events without suspected causal link | S 4.8 |
| 4.9 | symptoms, management, children | doses of other products (antidotes) | S 4.9 |
| 5.1 | group and ATC code, mechanism, main results in absolute figures, paediatric results, waiver/deferral, conditional approval | relative risk without absolute figures | S 5.1 |
| 5.2, 5.3 | data relevant for the approved dose; only non-clinical findings useful to the prescriber | – | S 5.2, 5.3 |
| 6.3 / 6.4 | shelf life unopened, after opening, after reconstitution / storage statement from Appendix III | – | Q |
| 6.5 / 6.6 | container, all pack sizes, multipacks, "Not all pack sizes may be marketed." / disposal and handling | – | Q |
| 10 | date of revision. CP: IA = date of implementation; Type II listed in Art. 23(1a)(a) = date of the Commission Decision; other Type II = date of the CHMP opinion | – | Q 10 |

**Frequencies (4.8):** very common ≥1/10; common ≥1/100 to <1/10; uncommon ≥1/1,000 to <1/100; rare ≥1/10,000 to <1/1,000; very rare <1/10,000; not known (cannot be estimated). Do not derive them from reporting rates. Reaction seen only in spontaneous reports and never in studies: upper limit 3/X, X = exposed study population (S 4.8).

## 3. Package leaflet: how the SmPC is turned into patient text

| PL section | From SmPC | Rules | Source |
|---|---|---|---|
| 1 What X is and what it is used for | 5.1, 4.1 | Group in lay words; age groups; benefit only if compatible with the SmPC and not promotional | Q |
| 2 What you need to know | 4.3, 4.4, 4.5, 4.6, 4.7, excipients | **All** contraindications. For each warning: what the patient should do. Lay term first, INN in brackets. Order: do not take – warnings – children – other medicines – food/drink – pregnancy – driving – excipients | Q |
| 3 How to take | 4.2, 4.9 | Dose, children, route, duration, overdose, missed dose, stopping; reason for "do not crush" | Q |
| 4 Possible side effects | 4.8, 4.4 | Serious ones first with action; then by frequency: "may affect up to 1 in 10 people". No system organ classes; no explanation table in front of the list | Q |
| 5 How to store | 6.3, 6.4, 6.6 | Children statement, expiry abbreviation explained, storage, deterioration, disposal sentence | Q |
| 6 Contents and other information | 2, 3, 6.1, 6.5, 7 | Full composition, appearance, pack sizes, MAH, manufacturer responsible for this batch, local representative, date of last revision | Q, D 59 |

**Layout (R):** at least 9 pt Times New Roman (not narrowed), line spacing at least 3 mm, left-aligned; headings stand out; capitals and italics sparingly. User consultation or a justified bridging report is required (D 59(3), 61(1)).
**Excipient warnings (X):** text of the annex by default; it must be clear that the warning belongs to the excipient; once only, with cross-references.

## 4. Pack: rules for label texts

- **Same field of view:** name, strength and, where relevant, route (R). Label font at least 7 pt or x-height 1.4 mm, line spacing at least 3 mm (R).
- **Small units:** minimum particulars up to 10 ml; larger containers only case by case with justification (Q).
- **Blister:** name, strength, form, active substance, MAH, expiry, batch. Calendar days if packed in multiples of seven (Q). Batch and expiry at the end of the strip (R).
- **Expiry:** month as two digits or at least three letters, year with four digits; means the last day of the month (Q 8). National abbreviations: Appendix IV.
- **Multipack:** outer carton "Multipack: 180 (2 packs of 90) film-coated tablets", with blue box; inner carton "Component of a multipack, can't be sold separately", without blue box (Q 4).
- **Non-prescription products:** section 15 with indication, dose, contraindications and warnings, or reference to the leaflet (Q 15).
- **Grey-shaded text** in the annex is not printed, or only once (e.g. form, pack sizes, 2D-code statement) (Q).
- **Appendix V** is never named on printed material: print the national contact details (Q 4.8).
- **Symbols** only if they clarify approved information and do not promote (D 62).
- **National text** of the CP pack goes into one boxed area, once per country, in that country's language, with the country name (P).

## 5. What changes under Directive (EU) 2026/2649 (from 24 December 2028)

| Item | New place | Source |
|---|---|---|
| Antimicrobials: symbol and resistance information | at the start of the PL; paper card if the leaflet is electronic only | N 72, Annex VI(8) |
| Antimicrobials: disposal warning | SmPC 6.6 | N Annex V |
| E-mail address of the MAH | PL 6 | N Annex VI(6)(g) |
| Where to find accessible formats | PL 6 | N Annex VI(6)(f) |
| People trying to conceive | SmPC 4.6 | N Annex V |
| INN on the carton for up to three active substances | outer | N Annex IV(b) |
| Electronic PL, also in English | ePI | N 66, 77 |
| Reduced particulars on multi-country packs | outer, immediate | N 68, 78 (delegated act or national exemption) |

## 6. National additions per country

What a country wants on the **outer pack** beyond the common EU text. Exact wording in the original language, exemptions and sources: `laender/XX.md` (IDs `XX-bluebox-…`, `XX-symbols-…`) and, side by side for NP/MRP/DCP and CP, `bluebox/XX.md`. All symbols: `symbols.md`. "Optional" = accepted, not required.

| Country | Legal status on the pack | National number or code | Price / reimbursement | National warning or symbol | Also check |
|---|---|---|---|---|---|
| AT | Required: "rezept- und apothekenpflichtig" / "apothekenpflichtig" | MA number; PZN only in the product code | Not wanted | Danger sign with driving text, if relevant | Self-adhesive labels for blood products and vaccines; anti-doping note in the PL |
| BE | Required | BE number; CNK possible, not mandatory | Not listed | Orange rectangle and tactile mark for external use: strongly recommended | Three languages; code number for narcotics; no "sugar-free" claims |
| BG | Required, four fixed expressions | Registration number | Optional | Two diagonal bands: red for narcotics, blue for psychotropics; recycling mark | Invented name in Bulgarian; space for the dose |
| CH | Required as Swissmedic pictogram (A, B, D …) | Swissmedic number with pack code, in GTIN or text | Not listed | Narcotics vignette for lists a and d | Two official languages on the pack; no phone, website or e-mail of the holder |
| CY | Optional | MA number | Optional | None found | Language rule differs between versions of the law |
| CZ | Optional; if printed, fixed wording | SÚKL code, registration number, EAN/GTIN | Optional | None, except radioactivity | Space for the dose; disposal sentence; "Tidyman" not allowed |
| DE | Required: "Verschreibungspflichtig" / "Apothekenpflichtig" | PZN in plain text; N-code optional by law (the CMDh text says otherwise) | Price not required | None for driving; doping warning in PL and SmPC | "Klinikpackung", "Unverkäufliches Muster"; space for the dose |
| DK | None | Nordic article number (Vnr) | Not required | Red triangle, if DKMA requires it | Child warning; analgesic warnings; 14 × 34 mm free area |
| EE | Required | MA number; the pack code is not printed | No requirement found | None found | Active substance in Estonian or Latin |
| ES | Required; prescription legend in capitals, bold, at least 2 mm high | Código Nacional (7 digits), upper right corner, then acronyms and symbols | Price optional; detachable coupon (cupón precinto) on packs reimbursed by the public system | Dispensing symbols; driving pictogram; SIGRE (take-back) | "EFG" for generics; blank dosage box; ECM and the photosensitivity symbol were abolished |
| FI | Only non-prescription: "Itsehoitolääke / Receptfritt läkemedel" | Vnr | Optional | Red triangle; flammable symbol with text | Finnish and Swedish; pharmacy label space |
| FR | Required, wording of the MA; white framed space: red = list I, green = list II | CIP code (13 digits) | Not required | Pictograms for driving (3 levels) and pregnancy; phototoxicity case by case | Exploitant; disposal marks (`FR-other-disposal`) |
| GR | Required; narcotics: class letter and phrase in red or green | EOF code | Price no longer required since 09.02.2025; reimbursement not required | Recycling mark mandatory | "ΚΡΑΤΙΚΟ ΕΙΔΟΣ" for supplies to hospitals and the State |
| HR | Required | HR-H number with pack suffix | Optional | None found | Empty space for the dose on one side |
| HU | Required: phrase with code letters | OGYI-T number | Not wanted | None mandatory | Expiry as year/month |
| IE | Non-prescription status for certain substances; "POM" in common use | PA number | Optional | None mandatory | Holder's duty to check Irish law |
| IS | Only dose-dispensing packs | Vnr | Optional | Red triangle | Three national PL texts; space for the dose |
| IT | Required, wording by AIFA class | AIC number | Price required, except SOP/OTC; "Confezione dispensata dal SSN" under the bollino | Doping pictogram; SOP/OTC pictogram; opioid warning box; driving as text | Security element; environmental labelling |
| LI | As the route: Austria or Switzerland | As the route | As the route | As the route | Joint AT/LI form |
| LT | Required | Registration number | Not in the national list | None, except radioactivity | Fixed warnings; "EXP"/"Lot" only in certain cases |
| LU | None (same status in all countries of a shared pack) | LU MA number, 10 digits (DPM); national number per pack optional | None | None | French, German or Luxembourgish; LU reporting details in SmPC and PL |
| LV | Required by the CMDh text; national list does not name it; no fixed phrase found | Registration number | Price optional; reimbursement not required | Optional | Space for dose; Baltic pregnancy warning |
| MT | None | Maltese authorisation number | None | None | Over-labelling allowed under GMP |
| NL | Required, outer and primary pack: UR, UA, UAD or AV | RVG or RVH number | Optional | None mandatory; voluntary pictograms only from the MEB Positive List | Terms "local representative" and "distributor" not accepted; in-use shelf life on OTC packs; recycling signs not on the outside |
| NO | Must **not** appear (exception: traditional herbal) | Vnr; "(NO)" after the MA number on multilingual packs | Must not appear (DMP) | Red triangle for listed substances only; flammable symbol | Two standard warnings; extended excipient list |
| PL | Required | MA number, EAN barcode | Not wanted | Three pictograms recommended, not required | Representative, if there is one |
| PT | Required, Rx and OTC | Digital code, bar code, MA number | Price not required since 02.01.2024 (the CMDh text still has a price sentence) | Driving pictogram, if applicable; double red line on the **immediate** pack | "MG" for generics; "Uso externo" in a red area; blank space for dose |
| RO | Required: PRF, P6L, PS, PR | MA number | Leave space for the price | Driver sign for products contraindicated for drivers; flammable | All excipients for injectables, topicals, eye products |
| SE | Only OTC: "Receptfritt läkemedel" | Vnr, front, top right | Not required | Red triangle must **not** appear | Empty space for the pharmacy label |
| SI | Required as a full sentence | MA number; GTIN code also without safety features | Should not be present | Driving triangles, "§" and "!" where assigned | "CITOSTATIK"; 5 × 3 cm free area recommended; CP: apply for blue-box data |
| SK | Required, outer and inner | Registration number, GTIN/EAN | Optional | None, except radioactivity | Space for the dose; disposal note |
| UK | "POM" or "P" in a rectangle; GSL no mark; "CD" in a triangle | PL / PLGB number | None | Black triangle in the PL; valproate pictogram | "UK Only", at least 7 pt |

**Conflicts between sources that need a decision before artwork release:** DE (N-code), LU (MA number and reporting details: required by the DPM, "No specific requirements" in the CMDh text), LV (legal status), PT (price sentence), ES ("ECM" abolished by decree, still in the CMDh text), IT (doping decree of 2005 replaced in 2025), NO and SE (national text stricter than the CMDh text), AT/CZ/EE (different day limits). The national law or the authority's own page was given priority in the table; the CMDh wording is in `bluebox/XX.md`.

