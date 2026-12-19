# Hungary – blue box / national particulars on the pack

Built 2026-12-19. Section 1 and 2 are the two official EU documents, section 3 the national sources. Where they differ, see the note in section 3; a newer or stricter national rule goes first.

## 1. National, MRP and DCP products (CMDh, original text)
Source: CMDh/258/2012 Rev. 28, October 2026 – https://www.hma.eu/fileadmin/dateien/Human_Medicines/CMD_h_/procedural_guidance/Application_for_MA/CMDh_258_2012_Rev28_2026_10_clean_-_BlueBox_requirements.pdf (saved in `quellen/www.hma.eu/`). Extracted from the PDF: columns may run together and pictures are missing, so check tables and symbols in the PDF.
Status: verified

```text
[CMDh/258/2012 Rev. 28, October 2026, pages 30-31]
Hungary (HU)

Additional Requirements for the Labelling

Price

The price is not required and not wanted on the labeling.

Reimbursement

The reimbursement conditions are not required and not wanted on the labelling.

Legal Status

Section / Explanation                               Hungarian text required on the labelling

Medicinal product not subject to medical            Orvosi rendelvény nélkül is kiadható gyógyszer
prescription.                                       (VN).

Medicinal product subject to medical                Orvosi rendelvényhez kötött gyógyszer (V).
prescription.

Medicinal product subject to restricted medical     Orvosi rendelvényhez kötött gyógyszer (J).
prescription, intended for outpatients after a
diagnosis made by a specialist or in a hospital.

Medicinal product subject to restricted medical     Orvosi rendelvényhez kötött gyógyszer (Sz).
prescription, requiring special supervision by a
specialist throughout the treatment after a
diagnosis made by a specialist or in a hospital.

Medicinal product subject to restricted medical     Orvosi rendelvényhez kötött gyógyszer (I).
prescription, reserved for treatments which can
only be followed in a hospital environment.

Medicinal product containing a substance            Orvosi rendelvényhez kötött gyógyszer
classified as a narcotic or a psychotropic          (V/J/Sz,KP)
substance subject to special medical
prescription written in two copies.

Medicinal product subject to special medical        Orvosi rendelvényhez kötött gyógyszer (V/J/Sz,
prescription written in two copies, likely, if      H).
incorrectly used, to present a substantial risk of
medicinal abuse, to lead to addiction or be
misused for illegal purposes.

Medicinal product subject to special medical        Orvosi rendelvényhez kötött gyógyszer (V/J/Sz, Ú).
prescription written in two copies, containing a
substance the activity and/or adverse reactions
of which, by reason of its novelty, require
further investigation.

Identification and Authenticity
The EAN code (bar code) is accepted but not required on the labelling.



Local Representative
The local representative is accepted but not required on the labelling.

Additional Requirements for the Package Leaflet

Marketing Authorisation Number(s)
The marketing authorisation number(s) should be stated in the form of
OGYI-T-XXXXX/XX
Local Representative
The local representative is accepted but not required in the package leaflet.
```

## 2. Centrally authorised products (Commission annex, "blue box")
Source: Guideline on the packaging information of medicinal products for human use authorised by the Union, Revision 14.9, August 2026, Annex – https://health.ec.europa.eu/document/download/1a633be0-01a7-41e4-850f-fdd3f191495b_en?filename=2018_packaging_guidelines_en_0.pdf
Status: verified (read in this source)

- **HU-bluebox-CP-1 Price:** not required and not wanted.
- **HU-bluebox-CP-2 Reimbursement:** not required and not wanted.
- **HU-bluebox-CP-3 Legal status:** "Orvosi rendelvény nélkül is kiadható gyógyszer (VN)." | "Orvosi rendelvényhez kötött gyógyszer (V)." | (J) specialist or hospital diagnosis | (Sz) specialist supervision | (I) hospital only | (V/J/Sz,KP) narcotic or psychotropic | (V/J/Sz, H) risk of abuse | (V/J/Sz, Ú) new substance.
- **HU-bluebox-CP-4 Identification:** EAN accepted, not required.

## 3. National rules from the authority and the law
Copied from `../laender/HU.md`; change the statement there, then run `node werkzeug/bluebox.mjs`.

### HU-bluebox-price – Price
- Requirement: "The price is not required and not wanted on the labeling." Do not print a price.
- Applies to: outer ; NP/MRP/DCP ; Rx/OTC
- Mandatory wording: –
- Symbol/icon: –
- Details: Fits the national law: the list of pack particulars in Label Decree § 2(2) contains no price.
- Source: CMDh/258/2012 Rev. 28, October 2026, p. 30 ; Label Decree § 2(2)
- Status: verified

### HU-bluebox-reimbursement – Reimbursement
- Requirement: "The reimbursement conditions are not required and not wanted on the labelling." Do not print them.
- Applies to: outer ; NP/MRP/DCP ; Rx/OTC
- Mandatory wording: –
- Symbol/icon: –
- Details: Label Decree § 2(2) contains no reimbursement data either.
- Source: CMDh/258/2012 Rev. 28, October 2026, p. 30 ; Label Decree § 2(2)
- Status: verified

### HU-bluebox-legalstatus-01 – Classification codes
- Requirement: OGYI classifies every medicine: group I non-prescription (VN), group II prescription only with sub-categories. For centrally authorised products the authority assigns the sub-category on application and the letters go into the blue box.
- Applies to: outer (blue box) ; all ; Rx/OTC
- Mandatory wording (code letters):
  - VN – "orvosi rendelvény nélkül is kiadható gyógyszerek" (EN: may be supplied without prescription)
  - V – "orvosi rendelvényhez kötött gyógyszerek" (EN: prescription only)
  - KP – "kábítószerként és pszichotróp anyagként minősített gyógyszerek" (EN: narcotics and psychotropics)
  - H – risk of misuse and dependence ; Ú – novel, effect and side effects need further study
  - J – "a szakorvosi/kórházi diagnózist követő járóbeteg-ellátásban alkalmazható gyógyszerek" (EN: outpatient use after specialist/hospital diagnosis)
  - Sz – "a szakorvosi/kórházi diagnózist követően folyamatos szakorvosi ellenőrzés mellett alkalmazható gyógyszerek" (EN: under continuous specialist control)
  - I – for use only in specialist outpatient or inpatient institutions
- Symbol/icon: letters only; no frame, colour or size rule found
- Details: KP, H and Ú are given in addition to a category of § 18(2) a) or c). K1/K2 narcotics and P2 psychotropics fall under KP. Systemic products of ATC group G03 are always prescription only (§ 18/B).
- Source: MA Decree §§ 18, 18/B ; "Information on the classification into sub-categories of the medicinal products authorised under centralised procedure", 19.08.2008 – https://ogyi.gov.hu/information_on_the_classification_into_sub_categories_of_the_medicinal_products_authorised_under_centralised_procedure_
- Status: verified

### HU-bluebox-legalstatus-02 – Phrases to print on the pack
- Requirement: The legal status is printed as a Hungarian phrase with the code letters in brackets.
- Applies to: outer (blue box) ; MRP/DCP ; Rx/OTC
- Mandatory wording:
  - "Orvosi rendelvény nélkül is kiadható gyógyszer (VN)." (EN: not subject to medical prescription)
  - "Orvosi rendelvényhez kötött gyógyszer (V)." (EN: subject to medical prescription)
  - "Orvosi rendelvényhez kötött gyógyszer (J)." (EN: restricted prescription, outpatients after diagnosis by a specialist or hospital)
  - "Orvosi rendelvényhez kötött gyógyszer (Sz)." (EN: restricted prescription, special supervision by a specialist during treatment)
  - "Orvosi rendelvényhez kötött gyógyszer (I)." (EN: restricted prescription, hospital environment only)
  - "Orvosi rendelvényhez kötött gyógyszer (V/J/Sz,KP)" (EN: narcotic or psychotropic, special prescription in two copies)
  - "Orvosi rendelvényhez kötött gyógyszer (V/J/Sz, H)." (EN: special prescription in two copies, risk of abuse or addiction)
  - "Orvosi rendelvényhez kötött gyógyszer (V/J/Sz, Ú)." (EN: special prescription in two copies, new substance that needs further investigation)
- Symbol/icon: –
- Details: "V/J/Sz" reads as a choice: print the letter of the category that applies. The codes match the national classes in MA Decree § 18; no conflict found.
- Source: CMDh/258/2012 Rev. 28, October 2026, p. 30 ; MA Decree § 18
- Status: verified

### HU-bluebox-id-number – MA number, bar code
- Requirement: The MA number must be on the pack (Label Decree § 2(2) l). In the leaflet it is given in the form OGYI-T-XXXXX/XX. An EAN bar code is accepted but not required.
- Applies to: outer, inner, PL ; NP/MRP/DCP ; Rx/OTC
- Mandatory wording: "OGYI-T-XXXXX/XX" (format of the MA number)
- Symbol/icon: –
- Details: Rev. 28 gives the format in its leaflet section; it does not repeat it for the pack. MA numbers differ by pack size and by type of packaging; combining them under one number ("globálszámozás") is a separate national-scope request. No national product code was found in the Label Decree.
- Source: CMDh/258/2012 Rev. 28, October 2026, pp. 30–31 ; Label Decree § 2(2) l) ; "Declaration on pack sizes", modified 07.03.2012 – https://ogyi.gov.hu/declaration_on_pack_sizes ; "National Scope Variations", modified 19.11.2018 – https://ogyi.gov.hu/national_scope_variations
- Status: verified

### HU-bluebox-localrep – MAH and representative
- Requirement: Name and address of the MAH are mandatory. The local representative is "accepted but not required", on the pack and in the leaflet.
- Applies to: outer, inner, PL ; NP/MRP/DCP ; Rx/OTC
- Mandatory wording: –
- Symbol/icon: –
- Details: **Different wording in the national law:** Label Decree § 2(2) k) lists, without "if applicable", "a forgalomba hozatali engedély jogosultjának nevét és címét, illetve a képviselője nevét, címét" (EN: name and address of the MAH and name and address of its representative). Rev. 28 is the newer and more explicit text; if a representative has been appointed, show name and address to satisfy both.
- Source: CMDh/258/2012 Rev. 28, October 2026, pp. 30–31 ; Label Decree § 2(2) k)
- Status: verified

### HU-bluebox-other – Child warning, expiry, space for dose, homeopathics
- Requirement: Child warning; expiry as year/month; instructions for use with free space for the prescribed dose; number of doses; disposal precautions and collection system.
- Applies to: outer, inner ; all ; Rx/OTC
- Mandatory wording:
  - "A gyógyszer gyermekektől elzárva tartandó" (EN: The medicine must be kept locked away from children)
  - Homeopathics: "Homeopátiás gyógyszer" (EN: homeopathic medicine) ; "Homeopátiás gyógyszer jóváhagyott terápiás javallat nélkül" (EN: … without approved therapeutic indication) ; "Keresse fel orvosát, ha a tünetei továbbra is fennállnak" (EN: see your doctor if symptoms persist)
- Symbol/icon: radiopharmaceutical vials: international radioactivity symbol (§ 2(10))
- Details: The decree gives expiry as "év/hónap" (year/month).
- Source: Label Decree § 2(2) c), e), f), h), j), § 2(9), § 2(10)
- Status: verified
