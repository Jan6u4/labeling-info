# Slovakia – blue box / national particulars on the pack

Built 2026-12-19. Section 1 and 2 are the two official EU documents, section 3 the national sources. Where they differ, see the note in section 3; a newer or stricter national rule goes first.

## 1. National, MRP and DCP products (CMDh, original text)
Source: CMDh/258/2012 Rev. 28, October 2026 – https://www.hma.eu/fileadmin/dateien/Human_Medicines/CMD_h_/procedural_guidance/Application_for_MA/CMDh_258_2012_Rev28_2026_10_clean_-_BlueBox_requirements.pdf (saved in `quellen/www.hma.eu/`). Extracted from the PDF: columns may run together and pictures are missing, so check tables and symbols in the PDF.
Status: verified

```text
[CMDh/258/2012 Rev. 28, October 2026, pages 54-55]
Slovak Republic (SK)

Additional Requirements for the Labelling

Price

There is no requirement for the price to appear in the label.

Reimbursement

There is no requirement for the reimbursement conditions to appear on the label.

Legal Status

Section / Explanation          Slovak text required on English translation
                               the labelling

Section 14, medicinal product  Výdaj lieku je viazaný na       Medicinal product subject to
subject to medical             lekársky predpis.               medical prescription.
prescription

Section 14, medicinal product  Výdaj lieku nie je viazaný      Medicinal product not subject
not subject to medical         na lekársky predpis.            to medical prescription.
prescription

Section 14, medicinal product  Výdaj lieku je viazaný na       Medicinal product subject to
subject to special medical     osobitné tlačivo so             special medical prescription
prescription.                  šikmým modrým pruhom.           with skew blue stripe.

Section 14, medicinal product  Výdaj lieku je viazaný na       Medicinal product subject to
subject to restricted medical  lekársky predpis s              restricted medical
prescription                   obmedzením                      prescription.
                               predpisovania.

Identification and Authenticity

The GTIN code (bar code) is required on the labelling if the medicinal product is labelled by this code.

Symbols and Pictograms

In the case of radiopharmaceuticals an international symbol for radioactivity and the amount of
radioactivity should be stated.

For the outer packaging:

Section / Explanation          Slovak text required on English translation
                               the labelling

Section 10                     „NEPOUŽITÝ LIEK VRÁŤTE           “THE UNUSED MEDICINAL
                               DO LEKÁRNE“                     PRODUCT RETURN TO THE
                                                               PHARMACY”



Symbols and Pictograms
In the case of radiopharmaceuticals an international symbol for radioactivity and the amount of
radioactivity should be stated.

Additional Requirements for the Package Leaflet

As the legal status may differ between MS we suggest that the legal status including information about
indications and dosage approved for OTC should be put in a blue box in the package leaflet.
In the case of imuno-biologic medicinal product, package leaflet shall include an information about
presence of chemical substances classified as carcinogenic or mutagenic agents and of substances with
toxic effect on nervous system, especially mercury (present as a thiomersal), aluminum (present in its
compounds) and formaldehyde (and its compounds) and statement about their quantitative content
within a single dose of dosage form.

Information about presence and quantitative content of substances used for inactivation of agens and
their approved weight limits on human shall be also included.
Package leaflet shall include information about genetically modified substances.
```

## 2. Centrally authorised products (Commission annex, "blue box")
Source: Guideline on the packaging information of medicinal products for human use authorised by the Union, Revision 14.9, August 2026, Annex – https://health.ec.europa.eu/document/download/1a633be0-01a7-41e4-850f-fdd3f191495b_en?filename=2018_packaging_guidelines_en_0.pdf
Status: verified (read in this source)

- **SK-bluebox-CP-1 Price:** not required.
- **SK-bluebox-CP-2 Reimbursement:** not required.
- **SK-bluebox-CP-3 Legal status:** "Výdaj lieku je viazaný na lekársky predpis." | "Výdaj lieku nie je viazaný na lekársky predpis." | "Výdaj lieku je viazaný na osobitné tlačivo so šikmým modrým pruhom." | "Výdaj lieku je viazaný na lekársky predpis s obmedzením predpisovania."
- **SK-bluebox-CP-4 Identification:** the guideline says "The EAN code is required. Bar codes are accepted on the label, but are not required."
- **SK-bluebox-CP-5 Symbols:** radiopharmaceuticals: international symbol and amount of radioactivity.
- **SK-bluebox-CP-6 Disposal (outer packaging, section 10):** "Nepoužitý liek vráťte do lekárne."

## 3. National rules from the authority and the law
Copied from `../laender/SK.md`; change the statement there, then run `node werkzeug/bluebox.mjs`.

### SK-bluebox-price – Price
- Requirement: Price is **optional** on the outer pack ("may"). Not required.
- Applies to: outer ; all ; Rx/OTC
- Mandatory wording: –
- Symbol/icon: –
- Details: The blue box document confirms: no requirement.
- Source: Act § 61(9), p. 110 – https://static.slov-lex.sk/pdf/SK/ZZ/2011/362/ZZ_2011_362_20261101.pdf#page=110 ; CMDh/258/2012 Rev. 28, October 2026, p. 54 – https://www.hma.eu/fileadmin/dateien/Human_Medicines/CMD_h_/procedural_guidance/Application_for_MA/CMDh_258_2012_Rev28_2026_10_clean_-_BlueBox_requirements.pdf#page=54
- Status: verified

### SK-bluebox-reimbursement – Reimbursement
- Requirement: Reimbursement conditions are **optional** on the outer pack. Not required.
- Applies to: outer ; all ; Rx/OTC
- Mandatory wording: –
- Symbol/icon: –
- Details: The blue box document confirms: no requirement.
- Source: Act § 61(9), p. 110 – https://static.slov-lex.sk/pdf/SK/ZZ/2011/362/ZZ_2011_362_20261101.pdf#page=110 ; CMDh/258/2012 Rev. 28, October 2026, p. 54 – https://www.hma.eu/fileadmin/dateien/Human_Medicines/CMD_h_/procedural_guidance/Application_for_MA/CMDh_258_2012_Rev28_2026_10_clean_-_BlueBox_requirements.pdf#page=54
- Status: verified

### SK-bluebox-legalstatus – Supply classification
- Requirement: The supply classification is mandatory on the outer and inner pack (§ 61(1)(n)); it is part of the blue box.
- Applies to: outer / inner ; NP/MRP/DCP ; Rx/OTC
- Mandatory wording: "Výdaj lieku je viazaný na lekársky predpis." (prescription) ; "Výdaj lieku nie je viazaný na lekársky predpis." (without prescription) ; "Výdaj lieku je viazaný na osobitné tlačivo so šikmým modrým pruhom." (special form with diagonal blue stripe: narcotics/psychotropics group II) ; "Výdaj lieku je viazaný na lekársky predpis s obmedzením predpisovania." (restricted prescription)
- Symbol/icon: –
- Details: Pack sentences from the blue box document (section 14 of the labelling). The Act defines the four categories (§ 51) and requires the classification on the pack, but fixes no sentence. **Difference:** ŠÚKL's 2012 training slides show another sentence for non-prescription products ("Výdaj lieku, ktorý nie je viazaný na lekársky predpis.") and say that the status is not required for CP products; the blue box document of 2026 makes no such exception. Use the 2026 wording. The document also suggests a blue box in the **leaflet** with the legal status and the approved OTC indications and dosage if the status differs between Member States.
- Source: Act § 51(1)–(5), p. 89–90, § 61(1)(n), p. 108 – https://static.slov-lex.sk/pdf/SK/ZZ/2011/362/ZZ_2011_362_20261101.pdf#page=89 ; MP 140/2021, p. 7 – https://www.sukl.sk/buxus/docs/rozhodnutia/MP_140-2021_____Metodicky_pokyn_na_predkladanie_navrhu_obalu_lieku_-_moc....pdf#page=7 ; ŠÚKL slides "QRD", March 2012, p. 31, 33 – https://www.sukl.sk/buxus/docs/QRD.pdf#page=31 ; CMDh/258/2012 Rev. 28, October 2026, p. 54 – https://www.hma.eu/fileadmin/dateien/Human_Medicines/CMD_h_/procedural_guidance/Application_for_MA/CMDh_258_2012_Rev28_2026_10_clean_-_BlueBox_requirements.pdf#page=54
- Status: verified

### SK-bluebox-id-number – Registration number, GTIN/EAN, ŠÚKL code
- Requirement: Registration number on the pack (§ 61(1)(l)). GTIN **if the product is marked with it** (§ 61(1)(p)); the EAN is in the blue box unless the product code is already in the unique identifier.
- Applies to: outer ; all ; Rx/OTC
- Mandatory wording: –
- Symbol/icon: EAN barcode or 2D Data Matrix
- Details: The blue box document says the same: GTIN (bar code) required if the product is labelled with it. ŠÚKL assigns a ŠÚKL code to every pack (reported in databases and reports). Neither § 61 nor the blue box list of MP 140/2021 requires this code on the pack. No national number was found as a mandatory element of the Data Matrix.
- Source: Act § 61(1)(l), (p), p. 108 – https://static.slov-lex.sk/pdf/SK/ZZ/2011/362/ZZ_2011_362_20261101.pdf#page=108 ; MP 140/2021, p. 7–8 – https://www.sukl.sk/buxus/docs/rozhodnutia/MP_140-2021_____Metodicky_pokyn_na_predkladanie_navrhu_obalu_lieku_-_moc....pdf#page=7 ; form TL REG 008 – https://www.sukl.sk/dokumenty/pre-odbornikov-a-firmy/dokumenty-registracia-humannych-liekov/tlaciva-a-formulare ; CMDh/258/2012 Rev. 28, October 2026, p. 54 – https://www.hma.eu/fileadmin/dateien/Human_Medicines/CMD_h_/procedural_guidance/Application_for_MA/CMDh_258_2012_Rev28_2026_10_clean_-_BlueBox_requirements.pdf#page=54
- Status: verified

### SK-bluebox-localrep – Local representative
- Requirement: Only the MAH is in the list of mandatory pack particulars; a local representative is not.
- Applies to: outer / inner ; all ; Rx/OTC
- Mandatory wording: –
- Symbol/icon: logos other than those allowed in MP 140/2021 are not accepted
- Details: Practical point from MP 150/2026: the applicant needs an authorised person in Slovakia who helps with the translation and receives the decision through the state electronic mailbox (ÚPVS); lack of one delays the national phase.
- Source: Act § 61(1)(k), p. 108 – https://static.slov-lex.sk/pdf/SK/ZZ/2011/362/ZZ_2011_362_20261101.pdf#page=108 ; MP 140/2021, p. 7 – https://www.sukl.sk/buxus/docs/rozhodnutia/MP_140-2021_____Metodicky_pokyn_na_predkladanie_navrhu_obalu_lieku_-_moc....pdf#page=7 ; MP 150/2026, p. 14 – https://www.sukl.sk/buxus/docs/MP%20150-2026%20Metodický%20pokyn%20na%20predkladanie%20kvalitných%20prekladov%20informácie%20o%20lieku.pdf#page=14
- Status: verified

### SK-bluebox-other – Disposal, expiry/batch, dosage space, legibility
- Requirement: Outer pack must have **space for the prescribed dosage** (§ 61(9)). Disposal note with reference to the collection system (§ 61(1)(j)). Child warning. Expiry and batch with lead-in on outer and inner pack.
- Applies to: outer / inner / blister ; all ; Rx/OTC
- Mandatory wording: child warning: "mimo dosahu a dohľadu detí" (out of the reach and sight of children); expiry "EXP" or "dátum exspirácie"; batch "č.šarže" or "Lot". Disposal, outer pack, section 10: "NEPOUŽITÝ LIEK VRÁŤTE DO LEKÁRNE" (return unused medicine to the pharmacy).
- Symbol/icon: –
- Details: Minimum type size 7 pt (x-height 1.4 mm), line spacing at least 3 mm. Name + strength + form on at least three non-opposite sides; the form is never abbreviated; active substance below the name, starting with a lower-case letter. Strengths distinguished by colour. Blister: name, MAH, expiry, batch. Small packs: name, method of administration, expiry, batch, content. Armed forces products: "LEN PRE OZBROJENÉ SILY a OZBROJENÉ ZBORY".
- Source: Act § 61(1), (3), (4), (9), (10), p. 108–110 – https://static.slov-lex.sk/pdf/SK/ZZ/2011/362/ZZ_2011_362_20261101.pdf#page=108 ; MP 140/2021, p. 5–8 – https://www.sukl.sk/buxus/docs/rozhodnutia/MP_140-2021_____Metodicky_pokyn_na_predkladanie_navrhu_obalu_lieku_-_moc....pdf#page=5 ; slides "QRD", p. 31 – https://www.sukl.sk/buxus/docs/QRD.pdf#page=31 ; CMDh/258/2012 Rev. 28, October 2026, p. 54 – https://www.hma.eu/fileadmin/dateien/Human_Medicines/CMD_h_/procedural_guidance/Application_for_MA/CMDh_258_2012_Rev28_2026_10_clean_-_BlueBox_requirements.pdf#page=54
- Status: verified
