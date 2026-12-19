# United Kingdom – blue box / national particulars on the pack

Built 2026-12-19. Section 1 and 2 are the two official EU documents, section 3 the national sources. Where they differ, see the note in section 3; a newer or stricter national rule goes first.

## 1. National, MRP and DCP products (CMDh, original text)
Source: CMDh/258/2012 Rev. 28, October 2026 – https://www.hma.eu/fileadmin/dateien/Human_Medicines/CMD_h_/procedural_guidance/Application_for_MA/CMDh_258_2012_Rev28_2026_10_clean_-_BlueBox_requirements.pdf (saved in `quellen/www.hma.eu/`). Extracted from the PDF: columns may run together and pictures are missing, so check tables and symbols in the PDF.
Status: verified

```text
[CMDh/258/2012 Rev. 28, October 2026, pages 66-66]
United Kingdom in respect of Northern Ireland (UK-NI)

Additional Requirements for the Labelling

Legal Status
The legal status is required on the labelling.
Labelling must include an indication of the legal status as follows:
Medicines for supply only on the prescription of a medical practitioner - the letters POM in black
surrounded by a box:

  POM
Medicines which may be supplied without prescription only under the supervision of a registered
pharmacist - the letter P in black surrounded by a box:

    P
Some additional statements are required to appear by law on the labelling and/or the package leaflet for
certain medicines. The requirements are set out in current UK legislation.
The additional requirements affect medicines which contain the following substance:
 • Paracetamol
Applicants whose products contain this substance should refer to UK regulations for detailed
requirements.

Additional Requirements for the Package Leaflet

Some additional statements are required to appear by law on the labelling and/or the package leaflet for
certain medicines placed on the UK market. The requirements are set out in current UK legislation.
The additional requirements affect medicines which contain the following substance:
 • Paracetamol
Applicants whose products contain this substance should refer to UK regulations for detailed
requirements.
Other warning statements for certain medicines are set out in national guidance documents which are
available from the following link:
https://assets.publishing.service.gov.uk/government/uploads/system/uploads/attachment_data/file/8354
89/Warning_Statements.pdf.
```

## 2. Centrally authorised products (Commission annex, "blue box")
Source: Guideline on the packaging information of medicinal products for human use authorised by the Union, Revision 14.9, August 2026, Annex – https://health.ec.europa.eu/document/download/1a633be0-01a7-41e4-850f-fdd3f191495b_en?filename=2018_packaging_guidelines_en_0.pdf
Status: verified (read in this source)

- **UK-bluebox-CP-1 Price:** not required.
- **UK-bluebox-CP-2 Reimbursement:** not required.
- **UK-bluebox-CP-3 Legal status:** "POM"; pharmacy products: symbol not readable in the text version (see country file).
- **UK-bluebox-CP-4 Identification:** not required; bar code accepted.
- **UK-bluebox-CP-5 Note:** the UK is still listed in the EU guideline. Since 1 January 2021 EU rules concern Northern Ireland only; current UK rules are in the country file.

## 3. National rules from the authority and the law
Copied from `../laender/UK.md`; change the statement there, then run `node werkzeug/bluebox.mjs`.

### UK-bluebox-price – Price on pack
- Requirement: No price on the pack. Regulation 257E gives ministers the power to require the price on the label by regulation; Part 13 and Schedules 24–25 contain no such duty.
- Applies to: outer ; all ; Rx/OTC
- Mandatory wording: –
- Symbol/icon: –
- Details: CMDh/258/2012 Rev. 28, p. 66 (Northern Ireland only), has no entry on the price.
- Source: CMDh/258/2012 Rev. 28, October 2026, p. 66 – https://www.hma.eu/fileadmin/dateien/Human_Medicines/CMD_h_/procedural_guidance/Application_for_MA/CMDh_258_2012_Rev28_2026_10_clean_-_BlueBox_requirements.pdf#page=66 ; HMR 2012, regulation 257E – https://www.legislation.gov.uk/uksi/2012/1916/regulation/257E ; Schedule 24 – https://www.legislation.gov.uk/uksi/2012/1916/schedule/24
- Status: verified

### UK-bluebox-reimbursement – Reimbursement information
- Requirement: No reimbursement statement on the pack. Regulation 257E also covers NHS reimbursement conditions, but Part 13 and Schedules 24–25 contain no such duty.
- Applies to: outer ; all ; Rx
- Mandatory wording: –
- Symbol/icon: –
- Details: CMDh/258/2012 Rev. 28, p. 66 (Northern Ireland only), has no entry on reimbursement.
- Source: CMDh/258/2012 Rev. 28, October 2026, p. 66 – https://www.hma.eu/fileadmin/dateien/Human_Medicines/CMD_h_/procedural_guidance/Application_for_MA/CMDh_258_2012_Rev28_2026_10_clean_-_BlueBox_requirements.pdf#page=66 ; HMR 2012, regulation 257E – https://www.legislation.gov.uk/uksi/2012/1916/regulation/257E ; Schedule 24 – https://www.legislation.gov.uk/uksi/2012/1916/schedule/24
- Status: verified

### UK-bluebox-legalstatus – Legal status (POM / P / GSL / CD)
- Requirement: "POM" (prescription only) or "P" (pharmacy) in capital letters inside a rectangle with nothing else in it, on **outer and immediate packaging**. General sale (GSL): no mark. Controlled drugs: "CD" in an inverted triangle next to the legal status.
- Applies to: outer, inner ; all ; POM / P / CD
- Mandatory wording: "POM" / "P" / "CD"
- Symbol/icon: "POM" or "P" in **black**, surrounded by a box (colour: CMDh text for Northern Ireland; HMR has no colour rule); inverted triangle around CD – image: `quellen/symbole/UK-cd-triangle.jpg`. No size rule found.
- Details: Not needed on ampoules or containers up to 10 ml, or on blisters, if the outer pack carries it (regulation 258(6)). Contradiction on CD: the label warnings guidance says controlled drugs "should" show it; the MHRA hub says it is not compulsory but encouraged. It is not in the HMR. CMDh Rev. 28 requires the same POM/P marks for Northern Ireland. It does not mention CD.
- Source: CMDh/258/2012 Rev. 28, October 2026, p. 66 – https://www.hma.eu/fileadmin/dateien/Human_Medicines/CMD_h_/procedural_guidance/Application_for_MA/CMDh_258_2012_Rev28_2026_10_clean_-_BlueBox_requirements.pdf#page=66 ; HMR 2012, Schedule 25, paragraphs 10–13 – https://www.legislation.gov.uk/uksi/2012/1916/schedule/25 ; MHRA Label Warnings Guidance, July 2026, sections 3.1–3.3 – https://assets.publishing.service.gov.uk/media/6a476d15e50f952c9b89e41d/Label_warnings_guidance_July_2026_Final.pdf#page=3 ; MHRA hub – https://www.gov.uk/guidance/medicines-packaging-labelling-and-patient-information-leaflets
- Status: verified

### UK-bluebox-id-number – Marketing authorisation number
- Requirement: The UK authorisation number must be on the outer pack (Schedule 24, paragraph 16). New authorisations since 1 January 2025 have the prefix **PL**. Products with a **PLGB** number keep it, although the licence is now UK-wide. PLNI means Northern Ireland only.
- Applies to: outer (inner only if full labelling applies; recommended on small containers) ; all ; Rx/OTC
- Mandatory wording: number with its prefix (PL / PLGB / PLNI; parallel import: PLPI licence number)
- Symbol/icon: –
- Details: No national article number is required. "GB" must not be added to parallel import packs any more. The digit format was not found in a source read. CMDh/258/2012 Rev. 28, p. 66 (Northern Ireland only), has no entry on the licence number.
- Source: HMR 2012, Schedule 24 – https://www.legislation.gov.uk/uksi/2012/1916/schedule/24 ; MHRA "UK-wide licensing for human medicines", 12 March 2025, sections 1 and 7 – https://www.gov.uk/government/publications/uk-wide-licensing-for-human-medicines/uk-wide-licensing-for-human-medicines ; MHRA Windsor Framework labelling guidance, sections 12 and 14 – https://www.gov.uk/government/publications/labelling-and-packaging-of-medicinal-products-for-human-use-following-agreement-of-the-windsor-framework/labelling-and-packaging-of-medicinal-products-for-human-use-following-agreement-of-the-windsor-framework
- Status: verified

### UK-bluebox-localrep – MAH, local representative, distributor
- Requirement: Outer pack and leaflet: name and address of the authorisation holder "and, where applicable, the name of the holder's representative". A representative is named only if there is one. Distributor details may be added if the distributor is registered on the licence (self-certification).
- Applies to: outer, PL ; all ; Rx/OTC
- Mandatory wording: –
- Symbol/icon: –
- Details: Blister: name of the holder only. CMDh/258/2012 Rev. 28, p. 66 (Northern Ireland only), has no entry on a local representative.
- Source: HMR 2012, Schedule 24, paragraphs 15 and 23 – https://www.legislation.gov.uk/uksi/2012/1916/schedule/24 ; Schedule 27, paragraph 11(f) – https://www.legislation.gov.uk/uksi/2012/1916/schedule/27 ; MHRA self-certification guidance, items 13 and 42 – https://assets.publishing.service.gov.uk/media/6a476e8e8effd97622f53be4/Supplementary_guidance_self-certification_Final_July_2026.pdf#page=6
- Status: verified

### UK-bluebox-other – "UK Only" statement (mandatory national pack text)
- Requirement: The words "UK only" are a statutory particular (Schedule 24, paragraph 18B) for all POM, P and GSL packs released since 1 January 2025. Anywhere on the outer pack, conspicuous, clearly legible, **at least 7 pt**, no other font or style rule. Since 1 July 2025 it must be **printed**; stickers are no longer accepted (exception: parallel imports).
- Applies to: outer, and the immediate pack where it carries the full particulars (Part 1 of Schedule 24; not on blisters or small containers) ; all ; Rx/OTC
- Mandatory wording: "UK Only" (MHRA guidance) / "UK only" (law)
- Symbol/icon: –
- Details: Packs released before 1 January 2025 without the words, and packs with stickers certified before 1 July 2025, may be sold until expiry. Traditional herbal and certified homoeopathic products: voluntary; homoeopathic "NR" products: required. If the MHRA splits a licence in exceptional cases, the words are replaced by a "Great Britain only" statement (regulation 257AA). **Gap in the CMDh text:** the Northern Ireland entry of Rev. 28 does not mention "UK Only", although it is mandatory there too. It names only the legal status and the paracetamol statements of UK law, and links to an older MHRA warnings file instead of the July 2026 guidance. UK law and MHRA guidance were followed.
- Source: CMDh/258/2012 Rev. 28, October 2026, p. 66 – https://www.hma.eu/fileadmin/dateien/Human_Medicines/CMD_h_/procedural_guidance/Application_for_MA/CMDh_258_2012_Rev28_2026_10_clean_-_BlueBox_requirements.pdf#page=66 ; HMR 2012, Schedule 24, paragraph 18B – https://www.legislation.gov.uk/uksi/2012/1916/schedule/24 ; regulations 257AA, 257AB – https://www.legislation.gov.uk/uksi/2012/1916/regulation/257AA ; MHRA Windsor Framework labelling guidance, updated 11 March 2025, sections 4, 5, 7, 11, 12 – https://www.gov.uk/government/publications/labelling-and-packaging-of-medicinal-products-for-human-use-following-agreement-of-the-windsor-framework/labelling-and-packaging-of-medicinal-products-for-human-use-following-agreement-of-the-windsor-framework ; MHRA bulletin on the end of stickering – https://content.govdelivery.com/accounts/UKMHRA/bulletins/3d92efc
- Status: verified
