# Germany – blue box / national particulars on the pack

Built 2026-12-19. Section 1 and 2 are the two official EU documents, section 3 the national sources. Where they differ, see the note in section 3; a newer or stricter national rule goes first.

## 1. National, MRP and DCP products (CMDh, original text)
Source: CMDh/258/2012 Rev. 28, October 2026 – https://www.hma.eu/fileadmin/dateien/Human_Medicines/CMD_h_/procedural_guidance/Application_for_MA/CMDh_258_2012_Rev28_2026_10_clean_-_BlueBox_requirements.pdf (saved in `quellen/www.hma.eu/`). Extracted from the PDF: columns may run together and pictures are missing, so check tables and symbols in the PDF.
Status: verified

```text
[CMDh/258/2012 Rev. 28, October 2026, pages 26-27]
Germany (DE)

Additional Requirements for the Labelling

Price

The marketing authorisation holder is not required to put the price on the label.

Reimbursement

The “Pharmazentralnummer” (PZN), has to be indicated on the labelling.

The PZN can be requested at:

         Informationsstelle für Arzneispezialitäten – IFA GmbH
         Hamburger Allee 26-28
         60486 Frankfurt am Main
         GERMANY

Phone: +4969/97 99 19-0
Fax: +4969/97 99 19-39
E-mail: ifa@ifaffm.de
Internet: http://www.ifaffm.de

The reimbursement conditions are required on the labelling:

• concerning the N”-classification please see the attachements of the “Packungsgrößenverordnung-
      PackungsV vom 22.06.2004 (BGBl. I S. 1318)” in the current version

• “Klinikpackung” for the hospital pack size

• “Unverkäufliches Muster” in the case of a sample pack size

The reimbursement conditions are not relevant for products sold directly to hospital units.

Legal Status

The legal status is required on the labelling:

Section / Explanation          German text required on the English translation
                               labelling

In the case of medicinal       “Apothekenpflichtig”           available only in
products that are not subject                                 pharmacies
to medical prescription but
are only available in
pharmacies

In the case of medicinal       “Verschreibungspflichtig”      available only on
products that are subject to                                  prescription
medical prescription only



Identification and Authenticity

 • In the case of active substances manufactured by gene technological means, the active substance
       and the designation of the gene technologically modified microorganism or cell line.

 • In respect of sera, particulars on the type of living organism from which the sera were obtained shall
       be indicated.

 • In respect of virus vaccines, particulars of the host system which was used for the multiplication of
       the virus shall be indicated.

Symbols and Pictograms

 • The official pictogram in case of radiopharmaceuticals.
```

## 2. Centrally authorised products (Commission annex, "blue box")
Source: Guideline on the packaging information of medicinal products for human use authorised by the Union, Revision 14.9, August 2026, Annex – https://health.ec.europa.eu/document/download/1a633be0-01a7-41e4-850f-fdd3f191495b_en?filename=2018_packaging_guidelines_en_0.pdf
Status: verified (read in this source)

- **DE-bluebox-CP-1 Price:** not required.
- **DE-bluebox-CP-2 Reimbursement:** Pharmazentralnummer (PZN) required; N-size per Packungsgrößenverordnung; "Klinikpackung" for hospital packs; "Unverkäufliches Muster" for samples. Not relevant for products sold directly to hospitals.
- **DE-bluebox-CP-3 Legal status:** "Verschreibungspflichtig" | "Apothekenpflichtig" | no statement if neither applies.
- **DE-bluebox-CP-4 Identification:** gene-technology products: active substance and designation of the modified micro-organism or cell line; sera: type of organism of origin; virus vaccines: host system.
- **DE-bluebox-CP-5 Symbols:** official pictogram for radiopharmaceuticals.
- **DE-bluebox-CP-6 Other:** name and address of the co-promoter, if any.

## 3. National rules from the authority and the law
Copied from `../laender/DE.md`; change the statement there, then run `node werkzeug/bluebox.mjs`.

### DE-bluebox-list – Full list of particulars under § 10 (1) AMG
- Requirement: Nr. 1 name/company and address of the pharmaceutical entrepreneur and, if any, the local
  representative; Nr. 2 product name, then strength and pharmaceutical form and, where applicable, the statement that
  it is for infants, children or adults, plus INN if up to three active substances; Nr. 3 MA number with "Zul.-Nr.";
  Nr. 4 batch with "Ch.-B."; Nr. 5 pharmaceutical form; Nr. 6 content by weight, volume or number; Nr. 7 route of
  administration; Nr. 8 active substances (parenteral, topical and eye products: all excipients); Nr. 8a genetic
  engineering; Nr. 9 expiry with "verwendbar bis" or "verw. bis"; Nr. 10 legal status; Nr. 11 sample; Nr. 12 child
  statement; Nr. 13 disposal precautions where needed; Nr. 14 intended use for non-prescription products.
- Applies to: outer | inner ; NP/MRP/DCP (CP: EU texts plus blue box) ; Rx/OTC
- Mandatory wording: "Zul.-Nr." ; "Ch.-B." ; "verwendbar bis" or "verw. bis"
- Symbol/icon: –
- Details: Expiry date as month and year (§ 10 (7)). **Space for the prescribed dosage must be provided** on the pack;
  exceptions: the small containers and ampoules of § 10 (8) and products used only by healthcare professionals.
  Further particulars are allowed only if they relate to the use of the product, are important for the health
  education of patients, and do not contradict § 11a. Usual abbreviations are allowed (§ 10 (9)).
- Source: AMG § 10 (1), (7), (8), (9) – https://www.gesetze-im-internet.de/amg_1976/__10.html
- Status: verified

### DE-bluebox-cmdh – German entry in the CMDh Blue-box document (NP/MRP/DCP)
- Requirement: Price: MAH "is not required to put the price on the label". The PZN "has to be indicated on the labelling".
  The document lists as required: N-classification under the PackungsV, "Klinikpackung" for the hospital pack size and
  "Unverkäufliches Muster" for a sample pack; not relevant for products sold directly to hospital units. Legal status;
  origin particulars for genetically engineered substances (active substance and designation of the modified
  microorganism or cell line), sera (type of living organism) and virus vaccines (host system); official pictogram for
  radiopharmaceuticals.
- Applies to: outer | labelling ; NP/MRP/DCP ; Rx/OTC
- Mandatory wording: "Verschreibungspflichtig" ; "Apothekenpflichtig" ; "Klinikpackung" ; "Unverkäufliches Muster"
- Symbol/icon: radiopharmaceutical pictogram (no design given in the document)
- Details: The entry has no section on the package leaflet. Conflict with national law: the document calls the N-code
  required on the labelling; § 2 (5) PackungsV makes printing optional (see DE-bluebox-reimbursement). It does not list
  other particulars of § 10 AMG (e.g. "Zul.-Nr."); these still apply.
- Source: CMDh/258/2012 Rev. 28, October 2026, pp. 26–27 – https://www.hma.eu/fileadmin/dateien/Human_Medicines/CMD_h_/procedural_guidance/Application_for_MA/CMDh_258_2012_Rev28_2026_10_clean_-_BlueBox_requirements.pdf#page=26
- Status: verified

### DE-bluebox-cp – Blue box for centrally authorised products (European Commission guideline)
- Requirement: German entry: price not required; PZN "has to be indicated on the labelling"; N-classification,
  "Klinikpackung" for hospital packs, "Unverkäufliches Muster" for samples (reimbursement items not relevant for
  products sold directly to hospitals); name and address of a co-promotor; legal status in the boxed area; origin
  particulars for genetically engineered substances, sera and virus vaccines; official pictogram for radiopharmaceuticals.
- Applies to: outer (blue box) ; CP ; Rx/OTC
- Mandatory wording: "Verschreibungspflichtig" ; "Apothekenpflichtig" ; "Klinikpackung" ; "Unverkäufliches Muster"
- Symbol/icon: radiopharmaceutical pictogram
- Details: The guideline still cites the PackungsV of 2004; for N-codes see DE-bluebox-reimbursement.
- Source: European Commission, Guideline on the packaging information of medicinal products for human use authorised by the Union, Rev. 14.9 (cover date September 2023; revision note: update August 2026 for AT), Annex, PDF pp. 26–27 – https://health.ec.europa.eu/document/download/1a633be0-01a7-41e4-850f-fdd3f191495b_en?filename=2018_packaging_guidelines_en_0.pdf#page=26
- Status: verified

### DE-bluebox-price – Price
- Requirement: No price on the pack: § 10 AMG contains no price particular; the CMDh Blue-box document and the Commission
  guideline both say the MAH "is not required to put the price on the label".
- Applies to: outer ; all ; Rx/OTC
- Mandatory wording: –
- Symbol/icon: –
- Source: CMDh/258/2012 Rev. 28, October 2026, p. 26; AMG § 10; Commission guideline Rev. 14.9, p. 26 (URL see DE-bluebox-cp)
- Status: verified

### DE-bluebox-reimbursement – Package-size code N1/N2/N3
- Requirement: Package sizes are classed by treatment duration: N1 = 10 days (±20 %), N2 = 30 days (±10 %), N3 = 100
  days (up to 5 % below). Reporting the code to the IFA database is mandatory (§ 2 (1)); **printing it on the pack is
  optional** (§ 2 (5)). A pack without an assigned code must not show one.
- Applies to: outer ; all ; products reimbursable by statutory health insurance
- Mandatory wording: –
- Symbol/icon: "N1" / "N2" / "N3" as text
- Details: A code that has become invalid may be used for at most 18 months. Non-reimbursable packs must not carry a
  code (§ 2 (6)). BfArM does not check the N-code; the company assigns it on its own responsibility.
  Conflict: the CMDh Blue-box document Rev. 28 says the reimbursement conditions, including the N-classification, "are
  required on the labelling" but refers to the PackungsV for this; the PackungsV itself makes printing optional.
- Source: CMDh/258/2012 Rev. 28, October 2026, p. 26; Packungsgrößenverordnung (PackungsV), last amended 6.7.2022 – https://www.gesetze-im-internet.de/packungsv/BJNR131800004.html ; BfArM FAQ national texts in MR/DC – https://www.bfarm.de/DE/Arzneimittel/_FAQ/Zulassung/Einreichung-nationale-Texte-im-MR-DC-Verfahren/faq-liste.html
- Status: verified

### DE-bluebox-legalstatus – "Verschreibungspflichtig" / "Apothekenpflichtig"
- Requirement: Prescription-only products carry "Verschreibungspflichtig"; other pharmacy-only products
  "Apothekenpflichtig". Products that may be sold outside pharmacies carry no legal-status statement.
- Applies to: outer | inner (reduced small-container labels: not needed) ; all ; Rx/OTC
- Mandatory wording: "Verschreibungspflichtig" ; "Apothekenpflichtig"
- Symbol/icon: –
- Details: For CPs the statement goes in the blue box. The CMDh Blue-box document gives the same two expressions.
- Source: CMDh/258/2012 Rev. 28, October 2026, p. 26; AMG § 10 (1) Nr. 10 – https://www.gesetze-im-internet.de/amg_1976/__10.html ; Commission guideline Rev. 14.9, p. 27
- Status: verified

### DE-bluebox-pzn – Pharmazentralnummer (PZN)
- Requirement: Companies must put the uniform pharmacy identifier on the outer pack in machine-readable form (§ 131 SGB V,
  identifier per § 300 (3) Nr. 1 SGB V). The PZN must always be printed in plain text. The Code 39 barcode has been
  optional since 9 Feb 2019 when the Data Matrix carries the PZN.
- Applies to: outer ; all ; Rx/OTC
- Mandatory wording: "PZN" + 8-digit number; format with Code 39 "PZN - 12345678", without Code 39 "PZN: 12345678"
- Symbol/icon: Code 39: nominal 10 x 40 mm, minimum 7 x 30 mm; module width 0.25 mm (0.187–0.45); quiet zone 10 modules;
  text below, centred, minimum 6 pt; bars black, blue or green on white, red, yellow or orange; print quality grade at
  least 1.5; side panel recommended.
- Details: For CPs the PZN goes in the blue box, otherwise anywhere on the pack. The CMDh Blue-box document also requires
  the PZN and names IFA GmbH as the body that issues it.
- Source: CMDh/258/2012 Rev. 28, October 2026, p. 26; SGB V § 131, § 300 – https://www.gesetze-im-internet.de/sgb_5/__131.html ; IFA, Technische Hinweise zur PZN-Codierung – PZN im Code 39, V2.3, 01.04.2025 – https://www.ifaffm.de/mandanten/1/documents/04_ifa_coding_system/IFA_Info_Code_39_DE.pdf ; securPharm coding rules 10.09.2025, pp. 12, 24–25 – https://www.securpharm.de/wp-content/uploads/2025/10/securPharm-Codierregeln-en-GB.pdf#page=24
- Status: verified

### DE-bluebox-localrep – Local representative and co-distributor
- Requirement: Where a local representative exists, its name must be given with the MAH (§ 10 (1) Nr. 1). Adding or
  changing a co-distributor or local representative is notified under § 29 AMG, for national and MR/DC products.
- Applies to: outer | inner | PL ; all ; Rx/OTC
- Mandatory wording: –
- Symbol/icon: –
- Source: AMG § 10 (1) Nr. 1 – https://www.gesetze-im-internet.de/amg_1976/__10.html ; BfArM/PEI announcement 15.01.2026, p. 8 (URL see DE-text-changes-national) ; PEI – https://www.pei.de/DE/regulation/zulassung-human/folgeverfahren/folgeverfahren-node.html
- Status: verified

### DE-bluebox-child-warning – Keep out of reach of children
- Requirement: All products except medicinal waters must carry the statement that medicines should be kept out of the
  reach of children. The law sets the content, the German QRD template the wording.
- Applies to: outer | inner | PL ; all ; Rx/OTC
- Mandatory wording: pack: "Arzneimittel für Kinder unzugänglich aufbewahren." ; PL section 5: "Bewahren Sie dieses
  Arzneimittel für Kinder unzugänglich auf."
- Symbol/icon: –
- Source: AMG § 10 (1) Nr. 12 – https://www.gesetze-im-internet.de/amg_1976/__10.html ; German MRP/DCP/referral product information template v4.2 – https://www.ema.europa.eu/de/documents/template-form/mutual-recognition-decentralised-referral-product-information-template-version-42_de.docx
- Status: verified
