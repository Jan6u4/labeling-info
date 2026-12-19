# Norway – blue box / national particulars on the pack

Built 2026-12-19. Section 1 and 2 are the two official EU documents, section 3 the national sources. Where they differ, see the note in section 3; a newer or stricter national rule goes first.

## 1. National, MRP and DCP products (CMDh, original text)
Source: CMDh/258/2012 Rev. 28, October 2026 – https://www.hma.eu/fileadmin/dateien/Human_Medicines/CMD_h_/procedural_guidance/Application_for_MA/CMDh_258_2012_Rev28_2026_10_clean_-_BlueBox_requirements.pdf (saved in `quellen/www.hma.eu/`). Extracted from the PDF: columns may run together and pictures are missing, so check tables and symbols in the PDF.
Status: verified

```text
[CMDh/258/2012 Rev. 28, October 2026, pages 47-48]
Norway (NO)

Additional Requirements for the Labelling

Price
There is no requirement for the price to appear on the label.
Reimbursement
No reimbursement conditions should appear on the label.
Identification and Authenticity
The Nordic number is required on the outer labelling of all medicinal products (written as “Vnr XX XX
XX”).
The 2 D matrix code is accepted but not required on the labelling for medicinal products which do not
need to bear the safety features according to regulation (EU) 2016/161.
Symbols and Pictograms

Section / Explanation           Norwegian text required on  English
                                the labelling               translation

Products containing             Brannfarlig + symbol        Inflammable +
inflammable material must                                   symbol

bear the international warning
symbol

Medicinal products which reduce the ability to drive or operate machines must have a warning triangle on
the outer and inner packaging. The medicinal products concerned are defined by the Norwegian
Medicines Agency. The tip of the triangle points upwards. It is a red triangle on a white background. Its
size is adapted to fit the labelling; its sides are usually 10 mm long and the width of the frame is usually
2 mm.

Additional Requirements for the Package Leaflet

No specific requirements.



Additional Requirements Regarding OTC for the Package Leaflet and
Labelling

As the legal status may differ between MS there is a need for the possibility to make additional
amendments and/or delete information about indications, dosage and also important warnings approved
for OTC.
```

## 2. Centrally authorised products (Commission annex, "blue box")
Source: Guideline on the packaging information of medicinal products for human use authorised by the Union, Revision 14.9, August 2026, Annex – https://health.ec.europa.eu/document/download/1a633be0-01a7-41e4-850f-fdd3f191495b_en?filename=2018_packaging_guidelines_en_0.pdf
Status: verified (read in this source)

- **NO-bluebox-CP-1 Price:** not required.
- **NO-bluebox-CP-2 Reimbursement:** not required.
- **NO-bluebox-CP-3 Legal status:** not required.
- **NO-bluebox-CP-4 Identification:** Nordic number "Vnr XX XX XX" required, except radiopharmaceuticals and herbal medicines. Bar code accepted.
- **NO-bluebox-CP-5 Symbols:** red driving triangle on white, tip upwards (sides usually 10 mm, frame usually 2 mm).

## 3. National rules from the authority and the law
Copied from `../laender/NO.md`; change the statement there, then run `node werkzeug/bluebox.mjs`.

### NO-bluebox-legalstatus-01 – Supply status, price and refund must NOT appear
- Requirement: "Conditions or restrictions regarding supply and use, ATC-code, price and refund status **must not appear**" on packs of human products.
- Applies to: outer, inner ; NP/MRP/DCP ; Rx/OTC
- Mandatory wording: –
- Symbol/icon: –
- Details: Exception in the same Guideline: traditional herbal products carry "Reseptfritt legemiddel" (see NO-otc-02). On Nordic packs check how the other countries' supply-status texts are handled (Nordic guideline).
- Source: Guideline Sec. 12, #page=33
- Status: verified

### NO-bluebox-price-01 – Price and reimbursement
- Requirement: Must not appear, see NO-bluebox-legalstatus-01.
- Applies to: outer, inner ; NP/MRP/DCP ; Rx/OTC
- Mandatory wording: –
- Symbol/icon: –
- Details: CMDh Rev. 28 (p. 47) is softer on price ("no requirement"); reimbursement conditions should not appear. The DMP guideline is stricter: follow it.
- Source: Guideline Sec. 12, #page=33
- Status: verified

### NO-bluebox-id-number-01 – Nordic article number (Vnr)
- Requirement: Mandatory on the outer pack at least once, near the name. Exempt: radiopharmaceuticals and herbal medicines. A linear EAN code is accepted, not required.
- Applies to: outer ; all ; Rx/OTC
- Mandatory wording: "Vnr XX XX XX" (Packaging page) or "Vnr. XX XX XX" (Guideline)
- Symbol/icon: –
- Details: CMDh Rev. 28 (p. 47) says "all medicinal products" and names no exemptions. Multipacks: number on the outer pack is enough; an inner carton must not show the multipack's number.
- Source: Packaging page; Guideline Sec. 2 and 13, #page=13, #page=34
- Status: verified

### NO-bluebox-id-number-02 – When a new Vnr is needed
- Requirement: New Vnr for: change of trade name; change of package type (e.g. blister to container); change of package levels, even with the same content; switch between prescription and non-prescription.
- Applies to: outer, artwork, process ; all ; Rx/OTC
- Mandatory wording: –
- Symbol/icon: –
- Details: Order from the Nordic Number Centre (since June 2026 only in Vnr Hub, hub.vnr.fi), **and** register as a new product at Farmalogg; the two systems are not linked. Only two numbers per product can be on sale; with a third, the oldest loses reimbursement.
- Source: Packaging page; VnrWiki "Country specific information – Norway", October 2026 – https://wiki.vnr.fi/?lang=no
- Status: verified

### NO-bluebox-id-number-03 – MA number format
- Requirement: "(NO)" must be used on multilingual packs and must not be used on packs for Norway only.
- Applies to: outer ; NP/MRP/DCP/PI ; Rx/OTC
- Mandatory wording: "MTnr. xx-xxxxx (NO)" (MA number) ; parallel import "MT(PI)nr. xx-xxxxx" ; traditional herbal "Reg. nr. xx-xxxxx (NO)"
- Symbol/icon: –
- Details: Recommended position: beside the MAH's name and address.
- Source: Guideline Sec. 11.1, #page=32
- Status: verified

### NO-bluebox-localrep-01 – MAH and local representative
- Requirement: Outer pack: MAH name, city and country. Local representative is accepted but **not recommended** on the pack. Not allowed: websites, distributors, manufacturers, or representatives acting only as information or sales office.
- Applies to: outer, inner ; NP/MRP/DCP ; Rx/OTC
- Mandatory wording: –
- Symbol/icon: only logos of the MAH and the local representative named in the application form
- Details: Phone number and e-mail are allowed. If both are shown, their roles must be clear.
- Source: Guideline Sec. 10, #page=31
- Status: verified

### NO-bluebox-other-01 – Standard warnings
- Requirement: Two sentences are mandatory on every pack; cytotoxic products need an additional word.
- Applies to: outer, inner ; NP/MRP/DCP ; Rx/OTC
- Mandatory wording: "Oppbevares utilgjengelig for barn" (keep out of the sight and reach of children) ; "Les pakningsvedlegget før bruk" (read the leaflet before use) ; "Cytostatikum" (cytostatic)
- Symbol/icon: –
- Details: A statement that no special storage is needed is not mandatory on the pack. Product-specific warnings are listed as examples, e.g. "Kan farge hud, hår og klær" (may colour skin, hair and clothing).
- Source: Guideline Sec. 2.2 and 9.2, #page=15, #page=29
- Status: verified

### NO-bluebox-other-02 – Packs for automated dose dispensing
- Requirement: Norwegian statement required.
- Applies to: outer ; NP/MRP/DCP ; Rx
- Mandatory wording: "Kun til dosedispensering" (for dose dispensing only)
- Symbol/icon: –
- Details: –
- Source: Packaging page, "Blue box / national information"
- Status: verified

### NO-bluebox-other-03 – Excipients
- Requirement: All excipients on the outer pack for parenteral, eye, skin (including patches), inhaled, ear, nasal, rectal, vaginal and locally or transmucosally acting oral products. Other products: only excipients with known effect above the threshold.
- Applies to: outer ; NP/MRP/DCP ; Rx/OTC
- Mandatory wording: –
- Symbol/icon: no pictures of fruits or berries for flavours
- Details: The Guideline words the oral group as "oral preparations (local or transdermal delivery)".
- Source: Guideline Sec. 7, #page=25, #page=26
- Status: verified
