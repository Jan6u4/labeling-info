# Romania – blue box / national particulars on the pack

Built 2026-12-19. Section 1 and 2 are the two official EU documents, section 3 the national sources. Where they differ, see the note in section 3; a newer or stricter national rule goes first.

## 1. National, MRP and DCP products (CMDh, original text)
Source: CMDh/258/2012 Rev. 28, October 2026 – https://www.hma.eu/fileadmin/dateien/Human_Medicines/CMD_h_/procedural_guidance/Application_for_MA/CMDh_258_2012_Rev28_2026_10_clean_-_BlueBox_requirements.pdf (saved in `quellen/www.hma.eu/`). Extracted from the PDF: columns may run together and pictures are missing, so check tables and symbols in the PDF.
Status: verified

```text
[CMDh/258/2012 Rev. 28, October 2026, pages 52-53]
Romania (RO)

Additional Requirements for the Labelling

Price
There is no requirement for the price to appear on the label. Nevertheless, according to national
legislation, the price will be placed locally in the boxed area by the pharmacist.
Reimbursement
There is no requirement for reimbursement conditions to appear on the label.
Legal status
The legal status is required to be expressed on the label for prescription-only products.
The following mentions must appear in the boxed area:
For medicinal products supplied in pharmacy based on medical prescription which is retained by the
pharmacy:
 • Medicament eliberat pe bază de prescripţie medicală – PRF
For medicinal products supplied in pharmacy based on medical prescription valid for 6 months (the supply
prescribed may be repeated)
 • Medicament eliberat pe bază de prescripţie medicală – P6L
For medicinal products supplied in pharmacy based on special medical prescription (narcotics and
psychotropics):
 • Medicament eliberat pe bază de prescripţie medicală specială – PS
For medicinal products subject to restricted prescription (use in hospital only, use in certain specialised
areas, ambulatory use but the prescription must be done only by a specialist and special follow up
measures are necessary due to safety concerns).
 • Medicament eliberat pe bază de prescripţie medicală restrictivă – PR
Identification and authenticity
The bar code is accepted on the label, but not required.
Information under Article 62 of Directive 2001/83/EEC: symbols and pictograms
Medicinal products contraindicated to vehicle drivers must have a distinctive sign – an equilateral triangle
with the top up, of white color, with red sides and with the length of 10 mm and the thickness of 1,5 mm,
having in the center an exclamation mark of black color, triangle framed in a square of white color with
the side of 15 mm:

Medicinal products containing inflammable material must bear the international warning symbol:



Radiopharmaceutical products must bear the international warning symbol:

The 'local representative' may be indicated in the package leaflet by name and telephone number and/or
electronic e-mail address. Post address may be added space permitting.
```

## 2. Centrally authorised products (Commission annex, "blue box")
Source: Guideline on the packaging information of medicinal products for human use authorised by the Union, Revision 14.9, August 2026, Annex – https://health.ec.europa.eu/document/download/1a633be0-01a7-41e4-850f-fdd3f191495b_en?filename=2018_packaging_guidelines_en_0.pdf
Status: verified (read in this source)

- **RO-bluebox-CP-1 Price:** not required; the pharmacist places it locally in the boxed area.
- **RO-bluebox-CP-2 Reimbursement:** not required.
- **RO-bluebox-CP-3 Legal status:** "Medicament eliberat pe bază de prescripţie medicală – PRF" | "… – P6L" (valid 6 months) | "Medicament eliberat pe bază de prescripţie medicală specială – PS" | "Medicament eliberat pe bază de prescripţie medicală restrictivă – PR".
- **RO-bluebox-CP-4 Identification:** bar code accepted, not required.
- **RO-bluebox-CP-5 Symbols:** products contraindicated for drivers: white triangle with red sides (10 mm, thickness 1.5 mm), black exclamation mark, in a white 15 mm square; inflammable symbol; radioactivity symbol.

## 3. National rules from the authority and the law
Copied from `../laender/RO.md`; change the statement there, then run `node werkzeug/bluebox.mjs`.

### RO-bluebox-legalstatus – PRF, P6L, PS, PR
- Requirement: The sub-category of prescription status is mandatory on the outer pack. CP: in the blue box. National/MRP/DCP: in the normal labelling text (section "general classification for supply" of the national template).
- Applies to: outer ; NP/MRP/DCP/CP ; Rx (OTC: see RO-otc)
- Mandatory wording: 
  - "PRF" – prescription kept by the pharmacy, not renewable
  - "P6L" – prescription valid for 6 months, may stay with the patient, renewable
  - "PS" – special (secured) prescription, narcotics and psychotropics
  - "PR" – restrictive prescription (hospital-only, hospital diagnosis, or specialist supervision)
  - Full sentences of the CMDh blue box: "Medicament eliberat pe bază de prescripţie medicală – PRF" ; "Medicament eliberat pe bază de prescripţie medicală – P6L" ; "Medicament eliberat pe bază de prescripţie medicală specială – PS" ; "Medicament eliberat pe bază de prescripţie medicală restrictivă – PR" (medicinal product subject to medical / special medical / restrictive medical prescription)
  - Short form in an ANMDMR notice: "Medicament eliberat pe bază de prescripție medicală PS"
- Symbol/icon: –
- Details: **Spelling:** the Romanian original of HCS 13/2010, the national template (HCS 12/2013) and ANMDMR notices of 2023 write the codes without hyphens. Only ANMDMR's English translation of HCS 13/2010 writes "P-RF", "P-6L", "P-TS", and "PR" in one place and "P-RF/R" in another. CMDh/258/2012 Rev. 28 (October 2026) also writes PRF, P6L, PS, PR; use these forms. A product reclassified to PS must carry PS on all batches released after the change of Annex 3 (see RO-text-changes-selloff).
- Source: CMDh/258/2012 Rev. 28, October 2026, p. 52 – https://www.hma.eu/fileadmin/dateien/Human_Medicines/CMD_h_/procedural_guidance/Application_for_MA/CMDh_258_2012_Rev28_2026_10_clean_-_BlueBox_requirements.pdf#page=52 ; HCS 13/07.06.2010, Annex Art. 8 and Annex 1 (Romanian) – https://www.anm.ro/_/HCS/HCS_13_2010.rar ; English translation – https://www.anm.ro/en/_/HCS/Decision%2013%2007.06.2010%20and%20Annex.pdf ; HCS 12/22.04.2013, templates – https://www.anm.ro/en/_/HCS/SCD%20no.%2012_22.04.2013%20and%20Annexes.pdf ; Law 95 Art. 792 – https://legislatie.just.ro/Public/DetaliiDocument/71139 ; notice 18.10.2023 – https://www.anm.ro/anunt-important-18-10-2023/
- Status: verified

### RO-bluebox-price – Space for the price
- Requirement: The price does not have to be printed. Under national law the pharmacist places it in the blue box, so leave space.
- Applies to: outer ; NP/MRP/DCP/CP ; Rx/OTC (CMDh blue box: also NP/MRP/DCP)
- Mandatory wording: –
- Symbol/icon: –
- Details: –
- Source: CMDh/258/2012 Rev. 28, October 2026, p. 52 – https://www.hma.eu/fileadmin/dateien/Human_Medicines/CMD_h_/procedural_guidance/Application_for_MA/CMDh_258_2012_Rev28_2026_10_clean_-_BlueBox_requirements.pdf#page=52 ; HCS 13/07.06.2010, Annex 1 "Preţul" – https://www.anm.ro/_/HCS/HCS_13_2010.rar
- Status: verified

### RO-bluebox-reimbursement – Reimbursement
- Requirement: Reimbursement conditions are not required on the pack.
- Applies to: outer ; NP/MRP/DCP/CP ; Rx/OTC
- Mandatory wording: –
- Symbol/icon: –
- Details: –
- Source: CMDh/258/2012 Rev. 28, October 2026, p. 52 – https://www.hma.eu/fileadmin/dateien/Human_Medicines/CMD_h_/procedural_guidance/Application_for_MA/CMDh_258_2012_Rev28_2026_10_clean_-_BlueBox_requirements.pdf#page=52 ; HCS 13/07.06.2010, Annex 1 "Condiţiile de rambursare" – https://www.anm.ro/_/HCS/HCS_13_2010.rar
- Status: verified

### RO-bluebox-id-number – MA number; bar code optional
- Requirement: The MA number is mandatory on the outer pack. National numbers have three groups of digits: MA number / year of authorisation / number of the pack size (example in an ANMDMR notice: "11562/2019/01-08" for eight pack sizes). A linear bar code is allowed, not required.
- Applies to: outer ; all ; Rx/OTC
- Mandatory wording: –
- Symbol/icon: –
- Details: No rule was found that the national product code CIM must be printed; the complete list in Law 95 Art. 774 does not contain it.
- Source: CMDh/258/2012 Rev. 28, October 2026, p. 52 – https://www.hma.eu/fileadmin/dateien/Human_Medicines/CMD_h_/procedural_guidance/Application_for_MA/CMDh_258_2012_Rev28_2026_10_clean_-_BlueBox_requirements.pdf#page=52 (bar code) ; OMS 895/2006 (consolidated with OMS 551/2021), Art. 24(2), p. 8 – https://www.anm.ro/_/ORDINE/Ordin%20895-2006.pdf#page=8 ; Law 95 Art. 774(l) – https://legislatie.just.ro/Public/DetaliiDocument/71139 ; HCS 13/2010, Annex 1 – https://www.anm.ro/_/HCS/HCS_13_2010.rar ; notice 23.12.2025 – https://www.anm.ro/anunt-important-23-12-2025/
- Status: verified

### RO-bluebox-localrep – Local representative
- Requirement: Outer pack: name of the representative designated by the MAH, where applicable (Law 95 Art. 774(k)). CP blue box: local representative allowed, not mandatory; give name, telephone and/or e-mail; the address only if there is space and it is in the leaflet. Leaflet: names of the representatives designated in Romania, where applicable.
- Applies to: outer / PL ; all ; Rx/OTC
- Mandatory wording: –
- Symbol/icon: –
- Details: NP/MRP/DCP, CMDh blue box: the local representative **may** be given in the leaflet by name and telephone and/or e-mail; postal address if there is space. The Act names the representative for the outer pack "where applicable".
- Source: CMDh/258/2012 Rev. 28, October 2026, p. 53 – https://www.hma.eu/fileadmin/dateien/Human_Medicines/CMD_h_/procedural_guidance/Application_for_MA/CMDh_258_2012_Rev28_2026_10_clean_-_BlueBox_requirements.pdf#page=53 ; Law 95 Art. 774(k), 781(1)(f)(vi) – https://legislatie.just.ro/Public/DetaliiDocument/71139 ; HCS 13/2010, Annex 1 – https://www.anm.ro/_/HCS/HCS_13_2010.rar
- Status: verified

### RO-bluebox-other – Outer-pack particulars with national points
- Requirement: Law 95 Art. 774 (a)–(o). Points to check in artwork: INN included if the product has up to **3** active substances; **all excipients** for injectable, topical and eye products; **space for the prescribed dose**; expiry as month/year; reference to existing collection systems for disposal, where applicable.
- Applies to: outer (inner if there is no outer pack) ; all ; Rx/OTC
- Mandatory wording: – (legal text: "se lasă spațiu pentru indicarea dozei prescrise" = space is left to indicate the prescribed dose)
- Symbol/icon: –
- Details: Blisters in a compliant outer pack: name per Art. 774(a), MAH name, expiry, batch. Small immediate packs: name and, if necessary, route; method of administration; expiry; batch; contents (Art. 776). Radiopharmaceuticals Art. 788–789. Homeopathics: "medicament homeopat" and the Art. 791 list only.
- Source: Law 95 Art. 774, 776, 788–791 – https://legislatie.just.ro/Public/DetaliiDocument/71139
- Status: verified
