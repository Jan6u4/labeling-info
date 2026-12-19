# Bulgaria – blue box / national particulars on the pack

Built 2026-12-19. Section 1 and 2 are the two official EU documents, section 3 the national sources. Where they differ, see the note in section 3; a newer or stricter national rule goes first.

## 1. National, MRP and DCP products (CMDh, original text)
Source: CMDh/258/2012 Rev. 28, October 2026 – https://www.hma.eu/fileadmin/dateien/Human_Medicines/CMD_h_/procedural_guidance/Application_for_MA/CMDh_258_2012_Rev28_2026_10_clean_-_BlueBox_requirements.pdf (saved in `quellen/www.hma.eu/`). Extracted from the PDF: columns may run together and pictures are missing, so check tables and symbols in the PDF.
Status: verified

```text
[CMDh/258/2012 Rev. 28, October 2026, pages 8-9]
Bulgaria (BG)

Additional Requirements for the Labelling

Price
The price is accepted but not required on the labelling.
Reimbursement
The reimbursement conditions are accepted but not required on the labelling.
Legal Status

Section / Explanation          Bulgarian text required on the  English translation
                               labelling

For medicinal products not     Без лекарско предписание        Not subject to medical
subject to medical                                             prescription
prescription

For medicinal products         По лекарско предписание         Subject to medical prescription
subject to medical
prescription

For medicinal products on      За болнична употреба            For hospital use
restricted medical
prescription for hospital use
only

For medicinal products on      По специално лекарско предписание Subject to special medical
special medical prescription                                                                 prescription
containing psychotropic
substances                     The outer packaging has to be
                               marked with a double blue line
                               positioned diagonally

For medicinal products on      По специално лекарско предписание Subject to special medical
special medical prescription                                                                 prescription
containing narcotic
substances                     The outer packaging has to be
                               marked with a double red line
                               positioned diagonally

For pack sizes not intended    Болнична опаковка               Hospital pack
to be delivered to a single
patient but to be used in a
hospital environment for
several patients /treatment
courses



Identification and Authenticity
The EAN code (bar code) is accepted but not required on the labelling.
Symbols and Pictograms
Symbols for separate disposal and recycling in compliance with the Law on Waste Management are
required on the outer packaging.
The labelling may include symbols or pictograms as well as other information consistent with the
Summary of Product Characteristics and useful for the patient, excluding any element of advertising.
Specific types of medicinal products:
 • Sera: the species from which the serum is obtained has to be specified on the outer packaging and

       the package leaflet.
 • Viral vaccines: the host system used for viral reproduction has to be specified on the outer

       packaging and the package leaflet.
 • Radiopharmaceuticals: immediate packaging labelling (additional requirements to the Ph Eur

       monograph 0125):
       - MA number, designation or chemical symbol of the radionuclide;
       - International radioactivity symbol;

Section / Explanation    Bulgarian text required on the    English translation
                         labelling
                                                           Homeopathic medicinal
For homeopathic medicinal Хомеопатичен лекарствен продукт  products
products

For traditional herbal   Традиционен растителен лекарствен Traditional herbal medicinal
medicinal products
                         продукт                           product
```

## 2. Centrally authorised products (Commission annex, "blue box")
Source: Guideline on the packaging information of medicinal products for human use authorised by the Union, Revision 14.9, August 2026, Annex – https://health.ec.europa.eu/document/download/1a633be0-01a7-41e4-850f-fdd3f191495b_en?filename=2018_packaging_guidelines_en_0.pdf
Status: verified (read in this source)

- **BG-bluebox-CP-1 Price:** not required.
- **BG-bluebox-CP-2 Reimbursement:** not required.
- **BG-bluebox-CP-3 Legal status:** "Без лекарско предписание" | "По лекарско предписание" | "По ограничено лекарско предписание" | hospital only: "За болнична употреба" | hospital pack: "Болнична опаковка" | special prescription: "По специално лекарско предписание" plus a diagonal double red line (narcotics) or double blue line (psychotropics).
- **BG-bluebox-CP-4 Identification:** EAN accepted, not required.
- **BG-bluebox-CP-5 Symbols:** symbols for separate disposal and recycling required on the outer packaging.
- **BG-bluebox-CP-6 Other:** invented name in Bulgarian and INN or common name in English on the outer packaging.

## 3. National rules from the authority and the law
Copied from `../laender/BG.md`; change the statement there, then run `node werkzeug/bluebox.mjs`.

### BG-bluebox-legalstatus – Supply status wording
- Requirement: One of four expressions must be on the outer pack (NP/MRP/DCP: normal text; CP: blue box).
- Applies to: outer ; NP/MRP/DCP/CP ; Rx/OTC
- Mandatory wording: 
  - "Без лекарско предписание" (without medical prescription)
  - "По лекарско предписание" (on medical prescription; also for restricted prescription)
  - "По специално лекарско предписание" (on special medical prescription; narcotics and psychotropics)
  - "За болнична употреба" (for hospital use; products restricted to hospital use)
- Symbol/icon: red or blue bands for "special prescription" products, see BG-symbols-bands
- Details: The CMDh blue box has the same expressions; "За болнична употреба" is for restricted prescription in hospitals only. Separate item: "болнична опаковка" (hospital pack) on packs not meant to be supplied to a single patient but used in a healthcare establishment (Reg. 38 Art. 3(17)).
- Source: CMDh/258/2012 Rev. 28, October 2026, p. 8 – https://www.hma.eu/fileadmin/dateien/Human_Medicines/CMD_h_/procedural_guidance/Application_for_MA/CMDh_258_2012_Rev28_2026_10_clean_-_BlueBox_requirements.pdf#page=8 ; Reg. 38 Art. 3(14), (17), p. 2 – https://www.bda.bg/images/stories/documents/regulations/naredbi/naredba38.pdf#page=2 ; BDA blue box – https://www.bda.bg/images/stories/documents/lek_inf/20230502/Blue%20box_BG_version.docx
- Status: verified

### BG-bluebox-price – Price
- Requirement: The price is accepted but not required on the pack.
- Applies to: outer ; NP/MRP/DCP (CMDh blue box) and CP (BDA blue box) ; Rx/OTC
- Mandatory wording: –
- Symbol/icon: –
- Details: –
- Source: CMDh/258/2012 Rev. 28, October 2026, p. 8 – https://www.hma.eu/fileadmin/dateien/Human_Medicines/CMD_h_/procedural_guidance/Application_for_MA/CMDh_258_2012_Rev28_2026_10_clean_-_BlueBox_requirements.pdf#page=8 ; BDA blue box – https://www.bda.bg/images/stories/documents/lek_inf/20230502/Blue%20box_BG_version.docx ; Reg. 38 Art. 3 – https://www.bda.bg/images/stories/documents/regulations/naredbi/naredba38.pdf
- Status: verified

### BG-bluebox-reimbursement – Reimbursement
- Requirement: Reimbursement conditions are accepted but not required. Reg. 38 allows, where applicable, marks to identify reimbursement by the National Health Insurance Fund.
- Applies to: outer ; all ; Rx/OTC
- Mandatory wording: –
- Symbol/icon: –
- Details: –
- Source: CMDh/258/2012 Rev. 28, October 2026, p. 8 – https://www.hma.eu/fileadmin/dateien/Human_Medicines/CMD_h_/procedural_guidance/Application_for_MA/CMDh_258_2012_Rev28_2026_10_clean_-_BlueBox_requirements.pdf#page=8 ; Reg. 38 Art. 5(5)(1), p. 3 – https://www.bda.bg/images/stories/documents/regulations/naredbi/naredba38.pdf#page=3 ; BDA blue box – https://www.bda.bg/images/stories/documents/lek_inf/20230502/Blue%20box_BG_version.docx
- Status: verified

### BG-bluebox-id-number – Registration number; bar code optional
- Requirement: The registration number of the product is mandatory on the outer pack. A standard bar code is accepted, not required.
- Applies to: outer ; all ; Rx/OTC
- Mandatory wording: –
- Symbol/icon: –
- Details: The number format is not described in the documents read. No national pack code is listed among the particulars.
- Source: CMDh/258/2012 Rev. 28, October 2026, p. 8 – https://www.hma.eu/fileadmin/dateien/Human_Medicines/CMD_h_/procedural_guidance/Application_for_MA/CMDh_258_2012_Rev28_2026_10_clean_-_BlueBox_requirements.pdf#page=8 (EAN bar code) ; Reg. 38 Art. 3(12), 5(5)(2) – https://www.bda.bg/images/stories/documents/regulations/naredbi/naredba38.pdf ; BDA blue box – https://www.bda.bg/images/stories/documents/lek_inf/20230502/Blue%20box_BG_version.docx
- Status: verified

### BG-bluebox-localrep – Local representative
- Requirement: Leaflet: name and address of the MAH and, where applicable, of the representative under ZLPHM Art. 26(2). Outer pack: not listed in Reg. 38 Art. 3, not mentioned in the BDA or CMDh blue box.
- Applies to: PL ; NP/MRP/DCP ; Rx/OTC
- Mandatory wording: –
- Symbol/icon: –
- Details: An applicant not established in Bulgaria appoints a representative (ZLPHM Art. 26(2)).
- Source: Reg. 38 Art. 7(1)(6)(ж) – https://www.bda.bg/images/stories/documents/regulations/naredbi/naredba38.pdf ; ZLPHM Art. 26(2) – https://kik-info.com/normativna-baza/zakoni/0X2135549536/
- Status: verified

### BG-bluebox-other – Content of the Bulgarian blue box (CP)
- Requirement: Box headed with the country name in capitals; **invented name in Bulgarian; INN or common name in English**; supply status; bands for narcotics/psychotropics; marking for separate collection and recycling.
- Applies to: outer ; CP ; Rx/OTC
- Mandatory wording: "БЪЛГАРИЯ" (Bulgaria) ; free samples: "Безплатна мостра" (free sample)
- Symbol/icon: see BG-symbols-bands, BG-symbols-recycling
- Details: Reg. 38 Art. 5(6) adds for CP, where applicable, the marks of Art. 12 (sera, viral vaccines) and Art. 17.
- Source: BDA blue box – https://www.bda.bg/images/stories/documents/lek_inf/20230502/Blue%20box_BG_version.docx ; Reg. 38 Art. 5(6), p. 3 – https://www.bda.bg/images/stories/documents/regulations/naredbi/naredba38.pdf#page=3
- Status: verified

### BG-bluebox-other-particulars – Outer-pack particulars with national points
- Requirement: Reg. 38 Art. 3 lists 17 items. Points to check in artwork: INN for up to three active substances; **all excipients** for parenteral, topical, transdermal, inhaled and eye products; **free space for the prescribed dosage**; expiry expressed as "годен до: (месец/година)"; shelf life after reconstitution/opening where necessary.
- Applies to: outer (inner if there is no outer pack) ; NP/MRP/DCP ; Rx/OTC
- Mandatory wording: "годен до:" (use by, month/year) ; batch: "Партиден №", "Партида:", "Парт. №" or "Lot"
- Symbol/icon: –
- Details: No dosage space needed in justified cases for small packs given by healthcare professionals. Blisters: name in Bulgarian, MAH name, expiry ("ЕХР: месец/година" by exception if space is short), batch. Small immediate packs: name and route, method if necessary, expiry, batch, content. Sera: species of origin; viral vaccines: cell system (outer pack and leaflet). Traditional herbals: statement on long-standing use and to consult a doctor. Homeopathics: "Хомеопатичен лекарствен продукт". Traditional herbals: "Традиционен растителен лекарствен продукт" (traditional herbal medicinal product). Radiopharmaceuticals, immediate pack: MA number, name or chemical symbol of the radionuclide, international radioactivity symbol.
- Source: CMDh/258/2012 Rev. 28, October 2026, p. 8–9 – https://www.hma.eu/fileadmin/dateien/Human_Medicines/CMD_h_/procedural_guidance/Application_for_MA/CMDh_258_2012_Rev28_2026_10_clean_-_BlueBox_requirements.pdf#page=8 ; Reg. 38 Art. 3, 4, 11–13, pp. 1–3 and 7 – https://www.bda.bg/images/stories/documents/regulations/naredbi/naredba38.pdf
- Status: verified
