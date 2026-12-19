# Poland – blue box / national particulars on the pack

Built 2026-12-19. Section 1 and 2 are the two official EU documents, section 3 the national sources. Where they differ, see the note in section 3; a newer or stricter national rule goes first.

## 1. National, MRP and DCP products (CMDh, original text)
Source: CMDh/258/2012 Rev. 28, October 2026 – https://www.hma.eu/fileadmin/dateien/Human_Medicines/CMD_h_/procedural_guidance/Application_for_MA/CMDh_258_2012_Rev28_2026_10_clean_-_BlueBox_requirements.pdf (saved in `quellen/www.hma.eu/`). Extracted from the PDF: columns may run together and pictures are missing, so check tables and symbols in the PDF.
Status: verified

```text
[CMDh/258/2012 Rev. 28, October 2026, pages 49-49]
Poland (PL)

Additional Requirements for the Labelling

Price

The price is not required and not wanted on the labelling.

Reimbursement

The reimbursement conditions are not required and not wanted on the labelling.

Legal Status

The legal status is required on the labelling.

The following are the specific requirements for the expression of the legal status in the boxed area:

Section / Explanation               Polish text required on the  English translation
                                    labelling

Medicinal product not subject to    OTC – Lek wydawany bez       OTC - Medicinal product not
medical prescription                recepty                      subject to medical
                                                                 prescription.

Medicinal product subject to        Rp – Lek wydawany na receptę Rp - Medicinal product subject
medical prescription                                                                    to medical prescription.

Medicinal product subject to        Rpz – Lek wydawany na        Rpz - Medicinal product
restricted medical prescription     receptę                      subject to medical
                                                                 prescription.

Medicinal product subject to        Rpw – Lek wydawany na        Rpw - Medicinal product
special medical prescription (e.g.  receptę                      subject to medical
narcotic)                                                        prescription.

Medicinal product only for          Lz – Lek stosowany w         Lz - Medicinal product only for
hospital use                        lecznictwie zamkniętym       hospital use

Identification and Authenticity

The GTIN number is required on the labelling.

Symbols and Pictograms

The symbols and pictograms, which are recommended but are not required on the labelling:

 • the road sign, symbol of prohibition to entry (Ө) – the pharmaceutical product which strongly
       influence the psychophysical coordination and have the information that prohibits to drive and
       operate the mechanical equipment for 24 hours after taking;

 • the road sign, symbol of warning(Δ) – the pharmaceutical product when prescribed dosage or road
       of administration indicates that the product may impair the psychophysical coordination and
       necessity of special caution while driving or operating the mechanical equipment should be indicated
       to the patient;

 • radioactivity pictogram – the pharmaceutical product which contains radionuclids.
```

## 2. Centrally authorised products (Commission annex, "blue box")
Source: Guideline on the packaging information of medicinal products for human use authorised by the Union, Revision 14.9, August 2026, Annex – https://health.ec.europa.eu/document/download/1a633be0-01a7-41e4-850f-fdd3f191495b_en?filename=2018_packaging_guidelines_en_0.pdf
Status: verified (read in this source)

- **PL-bluebox-CP-1 Price:** not required and not wanted.
- **PL-bluebox-CP-2 Reimbursement:** not required and not wanted.
- **PL-bluebox-CP-3 Legal status:** "OTC – Lek wydawany bez recepty" | "Rp – Lek wydawany na receptę" | "Rpz – Lek wydawany na receptę" (restricted) | "Rpw – Lek wydawany na receptę" (special, e.g. narcotic) | "Lz – Lek stosowany w lecznictwie zamkniętym" (hospital). Abbreviation alone only if justified.
- **PL-bluebox-CP-4 Identification:** EAN bar code required.
- **PL-bluebox-CP-5 Symbols (recommended):** no-entry sign (no driving for 24 hours), warning triangle, radioactivity pictogram.

## 3. National rules from the authority and the law
Copied from `../laender/PL.md`; change the statement there, then run `node werkzeug/bluebox.mjs`.

### PL-bluebox-price – Price
- Requirement: The price is **not required and not wanted** on the pack (blue box document). The national list of pack particulars (RozpOzn § 3) contains no price element.
- Applies to: outer ; NP/MRP/DCP ; Rx/OTC
- Mandatory wording: –
- Symbol/icon: –
- Details: National list and blue box document agree.
- Source: RozpOzn § 3 – https://api.sejm.gov.pl/eli/acts/DU/2020/1847/text/O/D20201847.pdf#page=2 ; CMDh/258/2012 Rev. 28, October 2026, p. 49 – https://www.hma.eu/fileadmin/dateien/Human_Medicines/CMD_h_/procedural_guidance/Application_for_MA/CMDh_258_2012_Rev28_2026_10_clean_-_BlueBox_requirements.pdf#page=49
- Status: verified

### PL-bluebox-reimbursement – Reimbursement
- Requirement: Reimbursement conditions are **not required and not wanted** on the pack (blue box document). No reimbursement statement is in the list of pack particulars. GIF states that the "national reimbursement number" element of the unique identifier does not apply in Poland ("Nie obowiązuje w Polsce").
- Applies to: outer ; NP/MRP/DCP/CP ; Rx/OTC
- Mandatory wording: –
- Symbol/icon: –
- Details: –
- Source: RozpOzn § 3 ; GIF, "Weryfikacja autentyczność produktów leczniczych – wymagania i wyjaśnienia", 08.10.2025, footnotes – https://www.gov.pl/attachment/635014e1-cf70-4312-b206-91d4b3c3e6d5#page=6 ; CMDh/258/2012 Rev. 28, October 2026, p. 49 – https://www.hma.eu/fileadmin/dateien/Human_Medicines/CMD_h_/procedural_guidance/Application_for_MA/CMDh_258_2012_Rev28_2026_10_clean_-_BlueBox_requirements.pdf#page=49
- Status: verified

### PL-bluebox-legalstatus – Availability category on the outer pack
- Requirement: The availability category under PF Art. 23a(1) must be on the outer pack (RozpOzn § 3(1)(8)).
- Applies to: outer ; NP/MRP/DCP ; Rx/OTC
- Mandatory wording: **Boxed area (blue box document):** "OTC – Lek wydawany bez recepty" ; "Rp – Lek wydawany na receptę" ; "Rpz – Lek wydawany na receptę" (restricted prescription) ; "Rpw – Lek wydawany na receptę" (special prescription, e.g. narcotic) ; "Lz – Lek stosowany w lecznictwie zamkniętym" (hospital use only). Statutory category names: "wydawane bez przepisu lekarza – OTC" (without prescription) ; "wydawane z przepisu lekarza – Rp" (on prescription) ; "wydawane z przepisu lekarza do zastrzeżonego stosowania – Rpz" (prescription, restricted use) ; "wydawane z przepisu lekarza, zawierające środki odurzające lub substancje psychotropowe, określone w odrębnych przepisach – Rpw" (narcotic/psychotropic) ; "stosowane wyłącznie w lecznictwie zamkniętym – Lz" (inpatient use only)
- Symbol/icon: no graphic symbol prescribed
- Details: **Difference:** the blue box document gives abbreviation plus a short sentence; the statute names the categories in longer wording and the regulation requires only "the category". Use abbreviation plus sentence from the blue box document. No rule on position or size was found beyond the general 7-point minimum. Contraceptives are Rp (Art. 23a(1a)).
- Source: PF Art. 23a – https://api.sejm.gov.pl/eli/acts/DU/2001/1381/text/U/D20011381Lj.pdf#page=81 ; RozpOzn § 3(1)(8) – https://api.sejm.gov.pl/eli/acts/DU/2020/1847/text/O/D20201847.pdf#page=3 ; CMDh/258/2012 Rev. 28, October 2026, p. 49 – https://www.hma.eu/fileadmin/dateien/Human_Medicines/CMD_h_/procedural_guidance/Application_for_MA/CMDh_258_2012_Rev28_2026_10_clean_-_BlueBox_requirements.pdf#page=49
- Status: verified

### PL-bluebox-id-number – EAN barcode, GTIN and MA number
- Requirement: The outer pack carries the MA number (§ 3(1)(12)) and an EAN barcode ("kod kreskowy EAN UCC", § 3(1)(15)). The GTIN is part of the MA itself ("numer GTIN zgodny z systemem GS1", PF Art. 23(1)(10)). The blue box document lists the GTIN as required. No separate national article number was found.
- Applies to: outer ; NP/MRP/DCP ; Rx/OTC
- Mandatory wording: –
- Symbol/icon: EAN barcode
- Details: On MAH transfer the GTIN stays unchanged; a new GTIN needs a separate request under Art. 155 of the Code of Administrative Procedure. The phrase "Pozwolenie nr" was not found in the law.
- Source: RozpOzn § 3 – https://api.sejm.gov.pl/eli/acts/DU/2020/1847/text/O/D20201847.pdf#page=3 ; PF Art. 23(1)(10) – https://api.sejm.gov.pl/eli/acts/DU/2001/1381/text/U/D20011381Lj.pdf#page=80 ; URPL MAH transfer page – https://www.gov.pl/web/urpl/zmiana-podmiotu-odpowiedzialnego3 ; CMDh/258/2012 Rev. 28, October 2026, p. 49 – https://www.hma.eu/fileadmin/dateien/Human_Medicines/CMD_h_/procedural_guidance/Application_for_MA/CMDh_258_2012_Rev28_2026_10_clean_-_BlueBox_requirements.pdf#page=49
- Status: verified

### PL-bluebox-localrep – Representative of the MAH
- Requirement: Where the MAH has a representative, its name and address go on the outer pack (§ 3(1)(11)); the leaflet names the representative in Poland (§ 6).
- Applies to: outer / PL ; NP/MRP/DCP ; Rx/OTC
- Mandatory wording: –
- Symbol/icon: –
- Details: Adding or changing the representative is a notification under PF Art. 31(1c).
- Source: RozpOzn §§ 3, 6 – https://api.sejm.gov.pl/eli/acts/DU/2020/1847/text/O/D20201847.pdf#page=3 ; URPL MAH transfer page – https://www.gov.pl/web/urpl/zmiana-podmiotu-odpowiedzialnego3
- Status: verified

### PL-bluebox-other – Homeopathics, dietetic products, free samples
- Requirement: Fixed statements for special product groups.
- Applies to: outer ; NP ; Rx/OTC
- Mandatory wording: homeopathic with indications: "Homeopatyczny produkt leczniczy" ; without indications: "Homeopatyczny produkt leczniczy bez wskazań leczniczych" ; special nutritional purposes: "Ważne informacje" and "do leczenia dietetycznego..." (for the dietary treatment of…) ; samples: "próbka bezpłatna – nie do sprzedaży" (free sample – not for sale)
- Symbol/icon: –
- Details: –
- Source: RozpOzn §§ 10, 11, 14 – https://api.sejm.gov.pl/eli/acts/DU/2020/1847/text/O/D20201847.pdf ; PF Art. 54 – https://api.sejm.gov.pl/eli/acts/DU/2001/1381/text/U/D20011381Lj.pdf#page=184
- Status: verified
