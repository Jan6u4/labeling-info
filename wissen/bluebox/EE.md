# Estonia – blue box / national particulars on the pack

Built 2026-12-19. Section 1 and 2 are the two official EU documents, section 3 the national sources. Where they differ, see the note in section 3; a newer or stricter national rule goes first.

## 1. National, MRP and DCP products (CMDh, original text)
Source: CMDh/258/2012 Rev. 28, October 2026 – https://www.hma.eu/fileadmin/dateien/Human_Medicines/CMD_h_/procedural_guidance/Application_for_MA/CMDh_258_2012_Rev28_2026_10_clean_-_BlueBox_requirements.pdf (saved in `quellen/www.hma.eu/`). Extracted from the PDF: columns may run together and pictures are missing, so check tables and symbols in the PDF.
Status: verified

```text
[CMDh/258/2012 Rev. 28, October 2026, pages 16-16]
Estonia (EE)
Additional Requirements for the Labelling

No specific requirements.

Additional Requirements for the Package Leaflet

No specific requirements.
```

## 2. Centrally authorised products (Commission annex, "blue box")
Source: Guideline on the packaging information of medicinal products for human use authorised by the Union, Revision 14.9, August 2026, Annex – https://health.ec.europa.eu/document/download/1a633be0-01a7-41e4-850f-fdd3f191495b_en?filename=2018_packaging_guidelines_en_0.pdf
Status: verified (read in this source)

- **EE-bluebox-CP-1 Identification:** code of the medicinal product required.

## 3. National rules from the authority and the law
Copied from `../laender/EE.md`; change the statement there, then run `node werkzeug/bluebox.mjs`.

### EE-bluebox-other – Particulars on the outer pack
- Requirement: Reg. 28 § 4(11) lists the outer-pack particulars (inner pack if there is no outer pack). National points: active substance names **in Estonian or Latin** if the product has up to three active substances; expiry as month and year in the form **kk/aaaa** (mm/yyyy); OTC: indication and instructions for use; conditions of supply.
- Applies to: outer ; NP/MRP/DCP ; Rx/OTC
- Mandatory wording: – (legal text: "selgelt väljendatud kõlblikkusaeg (kuu ja aasta, kujul kk/aaaa)" = clearly expressed expiry date, month and year; pack sentences come from the QRD template)
- Symbol/icon: –
- Details: All excipients for injectable, topical and eye products; excipients of Annex 6 of Reg. 28 must be named.
- Source: CMDh/258/2012 Rev. 28, October 2026, p. 16 – https://www.hma.eu/fileadmin/dateien/Human_Medicines/CMD_h_/procedural_guidance/Application_for_MA/CMDh_258_2012_Rev28_2026_10_clean_-_BlueBox_requirements.pdf#page=16 (no specific national requirements for labelling or leaflet, NP/MRP/DCP) ; Reg. 28 § 4(11), (16) – https://www.riigiteataja.ee/public-api/api/v1/akt/114022024005/blob-html
- Status: verified

### EE-bluebox-legalstatus – Conditions of supply
- Requirement: The outer pack must state the conditions of supply.
- Applies to: outer ; NP/MRP/DCP ; Rx/OTC (CP: no Estonian blue box list found)
- Mandatory wording: The regulation names the categories "retseptiravim" (prescription medicine) and "käsimüügiravim" (OTC medicine): "ravimi väljastamistingimused (retseptiravim/käsimüügiravim)". It does not prescribe a full sentence.
- Symbol/icon: –
- Details: The CMDh blue box document lists **no specific requirements** for Estonia, so no extra blue-box wording is needed beyond Reg. 28.
- Source: CMDh/258/2012 Rev. 28, October 2026, p. 16 – https://www.hma.eu/fileadmin/dateien/Human_Medicines/CMD_h_/procedural_guidance/Application_for_MA/CMDh_258_2012_Rev28_2026_10_clean_-_BlueBox_requirements.pdf#page=16 (no specific national requirements for labelling or leaflet, NP/MRP/DCP) ; Reg. 28 § 4(11) point 15 – https://www.riigiteataja.ee/public-api/api/v1/akt/114022024005/blob-html
- Status: verified

### EE-bluebox-id-number – MA number yes, pack code no
- Requirement: The MA number is mandatory on the outer pack. The Estonian pack code (pakendikood, six digits plus check digit), given per pack size by the Register of Medicinal Products, is **not printed** on the pack.
- Applies to: outer ; all ; Rx/OTC
- Mandatory wording: –
- Symbol/icon: –
- Details: Use of the pack code is mandatory for MAHs in data exchange (RavS § 80). Ravimiamet: pack codes stay in databases; they are neither part of the safety features nor printed.
- Source: CMDh/258/2012 Rev. 28, October 2026, p. 16 – https://www.hma.eu/fileadmin/dateien/Human_Medicines/CMD_h_/procedural_guidance/Application_for_MA/CMDh_258_2012_Rev28_2026_10_clean_-_BlueBox_requirements.pdf#page=16 (no specific national requirements for labelling or leaflet, NP/MRP/DCP) ; Reg. 28 § 4(11) point 12 – https://www.riigiteataja.ee/public-api/api/v1/akt/114022024005/blob-html ; RavS § 80 – https://www.riigiteataja.ee/public-api/api/v1/akt/111072026037/blob-html ; Ravimiamet "Turvaelemendid" – https://www.ravimiamet.ee/ravimid-ja-ohutus/ravimi-kaitlemine/turvaelemendid ; Regulation No 38 of 20.05.2016 §§ 2–3 (version valid until 30.09.2018; later version not read) – https://www.riigiteataja.ee/public-api/api/v1/akt/125052016003/blob-html
- Status: verified

### EE-bluebox-localrep – Local representative
- Requirement: The PL must give name and address of the MAH's representative in Estonia where applicable. The representative is not in the outer-pack list.
- Applies to: PL ; NP/MRP/DCP ; Rx/OTC
- Mandatory wording: –
- Symbol/icon: –
- Details: Change of representative details needs no variation; see EE-text-changes-minor.
- Source: CMDh/258/2012 Rev. 28, October 2026, p. 16 – https://www.hma.eu/fileadmin/dateien/Human_Medicines/CMD_h_/procedural_guidance/Application_for_MA/CMDh_258_2012_Rev28_2026_10_clean_-_BlueBox_requirements.pdf#page=16 (no specific national requirements for labelling or leaflet, NP/MRP/DCP) ; Reg. 28 § 4(8) point 5 and § 4(11) – https://www.riigiteataja.ee/public-api/api/v1/akt/114022024005/blob-html
- Status: verified

### EE-bluebox-price – EE-bluebox-price / EE-bluebox-reimbursement
- Requirement: Neither price nor reimbursement status is listed among the outer-pack particulars; no requirement found. No reimbursement number is required in the Data Matrix.
- Applies to: outer ; NP/MRP/DCP ; Rx/OTC
- Mandatory wording: –
- Symbol/icon: –
- Details: Finding rests on the absence of such an item in the texts read.
- Source: CMDh/258/2012 Rev. 28, October 2026, p. 16 – https://www.hma.eu/fileadmin/dateien/Human_Medicines/CMD_h_/procedural_guidance/Application_for_MA/CMDh_258_2012_Rev28_2026_10_clean_-_BlueBox_requirements.pdf#page=16 (no specific national requirements for labelling or leaflet, NP/MRP/DCP) ; Reg. 28 § 4(11) – https://www.riigiteataja.ee/public-api/api/v1/akt/114022024005/blob-html ; Ravimiamet "Turvaelemendid" – https://www.ravimiamet.ee/ravimid-ja-ohutus/ravimi-kaitlemine/turvaelemendid
- Status: verified
