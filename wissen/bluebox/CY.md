# Cyprus – blue box / national particulars on the pack

Built 2026-12-19. Section 1 and 2 are the two official EU documents, section 3 the national sources. Where they differ, see the note in section 3; a newer or stricter national rule goes first.

## 1. National, MRP and DCP products (CMDh, original text)
Source: CMDh/258/2012 Rev. 28, October 2026 – https://www.hma.eu/fileadmin/dateien/Human_Medicines/CMD_h_/procedural_guidance/Application_for_MA/CMDh_258_2012_Rev28_2026_10_clean_-_BlueBox_requirements.pdf (saved in `quellen/www.hma.eu/`). Extracted from the PDF: columns may run together and pictures are missing, so check tables and symbols in the PDF.
Status: verified

```text
[CMDh/258/2012 Rev. 28, October 2026, pages 12-12]
Cyprus (CY)

Additional Requirements for the Labelling

Price
The price is accepted but not required on the labelling.
Reimbursement
The reimbursement conditions are accepted but not required on the labelling.
Legal Status
The legal status is accepted but not required on the labelling.
Identification and Authenticity
The EAN code (bar code) is accepted but not required on the labelling.

Additional Requirements for the Package Leaflet

No specific requirements.
```

## 2. Centrally authorised products (Commission annex, "blue box")
Source: Guideline on the packaging information of medicinal products for human use authorised by the Union, Revision 14.9, August 2026, Annex – https://health.ec.europa.eu/document/download/1a633be0-01a7-41e4-850f-fdd3f191495b_en?filename=2018_packaging_guidelines_en_0.pdf
Status: verified (read in this source)

- **CY-bluebox-CP-1 Price:** not required; the pharmacist places the price locally in the blue box.
- **CY-bluebox-CP-2 Reimbursement:** not required.
- **CY-bluebox-CP-3 Legal status:** not required.
- **CY-bluebox-CP-4 Identification:** bar code accepted, not required.

## 3. National rules from the authority and the law
Copied from `../laender/CY.md`; change the statement there, then run `node werkzeug/bluebox.mjs`.

### CY-bluebox-price – Price
- Requirement: The price is accepted but not required.
- Applies to: outer ; all
- Mandatory wording: –
- Symbol/icon: –
- Details: The 2004 version of the law lets the Council require it (s. 35(9)(α)). A price decision still matters for the procedure: pack sizes with a Cyprus price count as "marketed" (see CY-mockups-01).
- Source: CMDh/258/2012 Rev. 28, October 2026, p. 12 – https://www.hma.eu/fileadmin/dateien/Human_Medicines/CMD_h_/procedural_guidance/Application_for_MA/CMDh_258_2012_Rev28_2026_10_clean_-_BlueBox_requirements.pdf#page=12 ; Law 70(I)/2001, 2004 version, s. 35(9) – https://www.kysoa.org.cy/uploads/Nomothesia/8a40815hXi.pdf#page=34
- Status: verified

### CY-bluebox-reimbursement – Reimbursement
- Requirement: Reimbursement conditions are accepted but not required. No national reimbursement number is required in the unique identifier (position of 01.08.2018).
- Applies to: outer ; all
- Mandatory wording: –
- Symbol/icon: –
- Details: No later circular on the reimbursement number was found.
- Source: CMDh/258/2012 Rev. 28, October 2026, p. 12 – https://www.hma.eu/fileadmin/dateien/Human_Medicines/CMD_h_/procedural_guidance/Application_for_MA/CMDh_258_2012_Rev28_2026_10_clean_-_BlueBox_requirements.pdf#page=12 ; Pharmaceutical Services circular 01.08.2018, PDF p. 3 (Greek), 16 (English) – https://koef.org.cy/wp-content/uploads/2018/08/Circular-Implementation-of-Commission-Delegated-Regulation-EU-2016161-Safety-Features.pdf#page=16
- Status: verified

### CY-bluebox-legalstatus – Legal status
- Requirement: The legal status is accepted but not required.
- Applies to: outer ; all
- Mandatory wording: –
- Symbol/icon: –
- Details: The 2004 version of the law lets the Council require it (s. 35(9)(β)). The CMDh document gives no wording.
- Source: CMDh/258/2012 Rev. 28, October 2026, p. 12 – https://www.hma.eu/fileadmin/dateien/Human_Medicines/CMD_h_/procedural_guidance/Application_for_MA/CMDh_258_2012_Rev28_2026_10_clean_-_BlueBox_requirements.pdf#page=12 ; Law 70(I)/2001, 2004 version, s. 35(9) – https://www.kysoa.org.cy/uploads/Nomothesia/8a40815hXi.pdf#page=34
- Status: verified

### CY-bluebox-id-number – Marketing authorisation number and product code
- Requirement: The marketing authorisation number is a mandatory particular (s. 35(1)(ιβ), 2004 version). The product code is the GTIN (Drugs Council decision of 22.11.2017). There is no separate national product number in the code.
- Applies to: outer ; all
- Mandatory wording: –
- Symbol/icon: –
- Details: An EAN barcode is accepted but not required (CMDh/258/2012 Rev. 28, October 2026, p. 12). This conflicts with the 2018 circular for packs with a data matrix, see CY-safety-features-02. A GTIN with a Greek prefix (520, 521) does not conflict with the Cyprus prefix 529, according to the verification organisation KOEF.
- Source: Pharmaceutical Services circular 01.08.2018, PDF p. 15–16 – https://koef.org.cy/wp-content/uploads/2018/08/Circular-Implementation-of-Commission-Delegated-Regulation-EU-2016161-Safety-Features.pdf#page=15 ; KOEF Q&A 1.5–1.9 – https://koef.org.cy/qa/ ; Law 70(I)/2001, 2004 version, s. 35(1) – https://www.kysoa.org.cy/uploads/Nomothesia/8a40815hXi.pdf#page=32
- Status: verified

### CY-bluebox-localrep – Local representative
- Requirement: The 2004 version requires name and address of the marketing authorisation holder; it does not list a local representative.
- Applies to: outer / PL ; all
- Mandatory wording: –
- Symbol/icon: –
- Details: Whether a Cyprus representative may or must appear was not found.
- Source: Law 70(I)/2001, 2004 version, s. 35(1)(ια), 36(2)(α)(v) – https://www.kysoa.org.cy/uploads/Nomothesia/8a40815hXi.pdf#page=32
- Status: secondary
