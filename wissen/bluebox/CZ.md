# Czechia – blue box / national particulars on the pack

Built 2026-12-19. Section 1 and 2 are the two official EU documents, section 3 the national sources. Where they differ, see the note in section 3; a newer or stricter national rule goes first.

## 1. National, MRP and DCP products (CMDh, original text)
Source: CMDh/258/2012 Rev. 28, October 2026 – https://www.hma.eu/fileadmin/dateien/Human_Medicines/CMD_h_/procedural_guidance/Application_for_MA/CMDh_258_2012_Rev28_2026_10_clean_-_BlueBox_requirements.pdf (saved in `quellen/www.hma.eu/`). Extracted from the PDF: columns may run together and pictures are missing, so check tables and symbols in the PDF.
Status: verified

```text
[CMDh/258/2012 Rev. 28, October 2026, pages 13-13]
Czech Republic (CZ)

Additional Requirements for the Labelling

Price

The price is accepted but not required on the labelling.

Reimbursement

The reimbursement conditions are accepted but not required on the labelling.

Legal Status

The legal status is accepted but not required on the outer labelling.

Identification and Authenticity

In case that identification of the medicinal product is not ensured via the unique identifier as part of the
safety features, the internationally recognized identification standard (e.g. the EAN code or 2D code) is
required on the outer labelling. The code allocated by the SÚKL (so-called “SÚKL code”) is required on
the printed version of outer packaging.

Special precautions for disposal of unused medicinal products or waste materials derived from
such medicinal products

Section / Explanation            Czech text required on the            English translation
                                 labelling

On the outer packaging the       Nepoužitelné léčivo vraťte do         „Any unused medicinal
following text has to be         lékárny.                              product should be returned
included if relevant                                                   to the pharmacy.“

In addition to the above mentioned Blue Box requirements there may be additional requirements that are
required under national legislation or as specified by the SÚKL.

Additional Requirements for the Package Leaflet

There may be additional requirements that are required under national legislation or as specified by the
SÚKL.
```

## 2. Centrally authorised products (Commission annex, "blue box")
Source: Guideline on the packaging information of medicinal products for human use authorised by the Union, Revision 14.9, August 2026, Annex – https://health.ec.europa.eu/document/download/1a633be0-01a7-41e4-850f-fdd3f191495b_en?filename=2018_packaging_guidelines_en_0.pdf
Status: verified (read in this source)

- **CZ-bluebox-CP-1 Price:** not required.
- **CZ-bluebox-CP-2 Reimbursement:** not required.
- **CZ-bluebox-CP-3 Legal status:** accepted, not required on the outer label; wording on the SÚKL website.
- **CZ-bluebox-CP-4 Identification:** SÚKL code required on the outer packaging. EAN or 2D code required if identification is not ensured by the unique identifier.
- **CZ-bluebox-CP-5 Disposal:** "Nepoužitelné léčivo vraťte do lékárny." if there are no special disposal requirements.

## 3. National rules from the authority and the law
Copied from `../laender/CZ.md`; change the statement there, then run `node werkzeug/bluebox.mjs`.

### CZ-bluebox-price – Price
- Requirement: The price is **accepted but not required** on the pack (blue box document). The list of pack particulars in Decree Annex 5 has no price item.
- Applies to: outer ; all ; Rx/OTC
- Mandatory wording: –
- Symbol/icon: –
- Details: –
- Source: Decree Annex 5 Part A – https://www.zakonyprolidi.cz/cs/2008-228 ; CMDh/258/2012 Rev. 28, October 2026, p. 13 – https://www.hma.eu/fileadmin/dateien/Human_Medicines/CMD_h_/procedural_guidance/Application_for_MA/CMDh_258_2012_Rev28_2026_10_clean_-_BlueBox_requirements.pdf#page=13
- Status: verified

### CZ-bluebox-reimbursement – Reimbursement
- Requirement: Reimbursement conditions are **accepted but not required** on the pack (blue box document); Czechia has no national reimbursement number for the pack or the Data Matrix.
- Applies to: outer ; all ; Rx/OTC
- Mandatory wording: –
- Symbol/icon: –
- Details: –
- Source: REG-96 v2, p. 13 – https://sukl.gov.cz/wp-content/uploads/2025/06/REG-96_verze2.pdf#page=13 ; Decree Annex 5 Part A – https://www.zakonyprolidi.cz/cs/2008-228 ; CMDh/258/2012 Rev. 28, October 2026, p. 13 – https://www.hma.eu/fileadmin/dateien/Human_Medicines/CMD_h_/procedural_guidance/Application_for_MA/CMDh_258_2012_Rev28_2026_10_clean_-_BlueBox_requirements.pdf#page=13
- Status: verified

### CZ-bluebox-legalstatus – Supply classification (optional on the pack)
- Requirement: The supply classification is **optional** on the outer pack ("lze uvést"). If it is printed, one of the five wordings of the Decree must be used.
- Applies to: outer ; all ; Rx/OTC
- Mandatory wording: "Výdej léčivého přípravku vázán na lékařský předpis" (prescription only) / "Výdej léčivého přípravku vázán na lékařský předpis s omezením" (restricted prescription) / "Výdej léčivého přípravku možný bez lékařského předpisu" (without prescription) / "Výdej léčivého přípravku možný bez lékařského předpisu s omezením" (without prescription, with restriction) / "Léčivý přípravek je zařazen mezi vyhrazené léčivé přípravky" (may be sold outside pharmacies)
- Symbol/icon: –
- Details: The blue box document confirms: accepted, not required. Wording only needed if the MAH chooses to print the status. The CP template (Annex II) uses slightly different sentences ("Výdej léčivého přípravku je vázán na lékařský předpis."); these are for Annex II, not for the pack.
- Source: Decree Annex 5 Part A(8) – https://www.zakonyprolidi.cz/cs/2008-228 ; CMDh/258/2012 Rev. 28, October 2026, p. 13 – https://www.hma.eu/fileadmin/dateien/Human_Medicines/CMD_h_/procedural_guidance/Application_for_MA/CMDh_258_2012_Rev28_2026_10_clean_-_BlueBox_requirements.pdf#page=13
- Status: verified

### CZ-bluebox-id-number – SÚKL code, registration number, EAN/GTIN
- Requirement: Outer pack must carry (1) the **SÚKL code**, (2) the registration number, (3) an internationally recognised identification standard (e.g. EAN), unless a unique identifier is on the pack.
- Applies to: outer ; all (SÚKL code and identification standard: blue box for CP) ; Rx/OTC
- Mandatory wording: – (recommended lead-in: "SÚKL kód")
- Symbol/icon: EAN barcode and/or 2D Data Matrix
- Details: The blue box document asks for the SÚKL code on the **printed version of the outer packaging**. SÚKL code (Act § 32(5), § 37(1); Decree Annex 5 A(7)) is allotted per pack. It is not part of the approved texts and not part of the unique identifier. A new code is assigned for a change of name, pack size, pack type, a transfer and parallel import – each of these therefore means new artwork. EAN plus 2D code together is allowed; SÚKL recommends the 2D code alone.
- Source: Act §§ 32(5), 37(1) – https://www.zakonyprolidi.cz/cs/2007-378 ; Decree Annex 5 Part A(1), (7) – https://www.zakonyprolidi.cz/cs/2008-228 ; REG-96 v2, p. 12–13 – https://sukl.gov.cz/wp-content/uploads/2025/06/REG-96_verze2.pdf#page=12 ; CMDh/258/2012 Rev. 28, October 2026, p. 13 – https://www.hma.eu/fileadmin/dateien/Human_Medicines/CMD_h_/procedural_guidance/Application_for_MA/CMDh_258_2012_Rev28_2026_10_clean_-_BlueBox_requirements.pdf#page=13
- Status: verified

### CZ-bluebox-localrep – MAH and local representative
- Requirement: MAH on the outer pack; the representative may be named. Not mandatory.
- Applies to: outer / PL ; all ; Rx/OTC
- Mandatory wording: –
- Symbol/icon: logo of the MAH and of the local representative allowed; **no distributor logo**
- Details: –
- Source: Decree Annex 5 Part A(1) – https://www.zakonyprolidi.cz/cs/2008-228 ; REG-96 v2, p. 10 – https://sukl.gov.cz/wp-content/uploads/2025/06/REG-96_verze2.pdf#page=10
- Status: verified

### CZ-bluebox-other – Expiry/batch lead-ins, dosage space, legibility
- Requirement: Outer pack must have **space for the prescribed dosage**. Expiry and batch always need a lead-in, also on blisters.
- Applies to: outer / inner / blister ; all ; Rx/OTC
- Mandatory wording: disposal, outer pack, if relevant: **"Nepoužitelné léčivo vraťte do lékárny."** (any unused medicinal product should be returned to the pharmacy); expiry "EXP" or "Použitelné do:" ; batch "Lot" ("LOT"), "č.š.:" or "Č. šarže"
- Symbol/icon: –
- Details: The disposal sentence comes from the blue box document; the Decree only asks for disposal precautions without fixing a sentence. Minimum type size 7 pt or x-height 1.4 mm. Full name (name + strength + pharmaceutical form) in one field, on at least three non-opposite sides; active substance directly after the invented name on the front. Strengths to be distinguished by colour. Headings complete. Blister minimum: name particulars, MAH, expiry, batch. Small inner packs: name, method of administration, expiry, batch, content. Unit-dose blisters: all particulars on each unit. No promotional elements (Act § 37(1)).
- Source: REG-96 v2, p. 7–8, 11, 13 – https://sukl.gov.cz/wp-content/uploads/2025/06/REG-96_verze2.pdf#page=7 ; Decree Annex 5 Part A(1)–(2) – https://www.zakonyprolidi.cz/cs/2008-228 ; CMDh/258/2012 Rev. 28, October 2026, p. 13 – https://www.hma.eu/fileadmin/dateien/Human_Medicines/CMD_h_/procedural_guidance/Application_for_MA/CMDh_258_2012_Rev28_2026_10_clean_-_BlueBox_requirements.pdf#page=13
- Status: verified
