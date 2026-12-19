# Lithuania – blue box / national particulars on the pack

Built 2026-12-19. Section 1 and 2 are the two official EU documents, section 3 the national sources. Where they differ, see the note in section 3; a newer or stricter national rule goes first.

## 1. National, MRP and DCP products (CMDh, original text)
Source: CMDh/258/2012 Rev. 28, October 2026 – https://www.hma.eu/fileadmin/dateien/Human_Medicines/CMD_h_/procedural_guidance/Application_for_MA/CMDh_258_2012_Rev28_2026_10_clean_-_BlueBox_requirements.pdf (saved in `quellen/www.hma.eu/`). Extracted from the PDF: columns may run together and pictures are missing, so check tables and symbols in the PDF.
Status: verified

```text
[CMDh/258/2012 Rev. 28, October 2026, pages 42-42]
Lithuania (LT)

Additional Requirements for the Labelling

Legal Status
The legal status is required on the labelling.

Additional Requirements for the Package Leaflet

No specific requirements.
```

## 2. Centrally authorised products (Commission annex, "blue box")
Source: Guideline on the packaging information of medicinal products for human use authorised by the Union, Revision 14.9, August 2026, Annex – https://health.ec.europa.eu/document/download/1a633be0-01a7-41e4-850f-fdd3f191495b_en?filename=2018_packaging_guidelines_en_0.pdf
Status: verified (read in this source)

- **LT-bluebox-CP-1 Price:** not required.
- **LT-bluebox-CP-2 Reimbursement:** not required.
- **LT-bluebox-CP-3 Legal status:** not required.
- **LT-bluebox-CP-4 Identification:** bar code accepted, not required.

## 3. National rules from the authority and the law
Copied from `../laender/LT.md`; change the statement there, then run `node werkzeug/bluebox.mjs`.

### LT-bluebox-price – Price
- Requirement: No price in the national list of pack particulars; the Lithuanian blue box entry has no price item.
- Applies to: outer ; all ; Rx/OTC
- Mandatory wording: –
- Symbol/icon: –
- Details: Conclusion from the complete lists; no text says expressly "not required".
- Source: Order V-596, Labelling Description point 6 ; Blue box Rev. 28, p. 42 (URLs above)
- Status: verified

### LT-bluebox-reimbursement – Reimbursement
- Requirement: No reimbursement particulars in the national list; none in the blue box entry.
- Applies to: outer ; all ; Rx/OTC
- Mandatory wording: –
- Symbol/icon: –
- Details: No national reimbursement number is listed as an element of the unique identifier (see LT-safety-features).
- Source: Order V-596, Labelling Description points 6, 6¹ ; Blue box Rev. 28, p. 42 (URLs above)
- Status: verified

### LT-bluebox-legalstatus – Supply status
- Requirement: The supply status is mandatory on the outer pack.
- Applies to: outer (inner if there is no outer pack) ; all ; Rx/OTC
- Mandatory wording: "receptinis" (prescription) / "nereceptinis" (without prescription); hospital products: "Skirtas tik sveikatos priežiūros įstaigoms" (only for healthcare institutions)
- Symbol/icon: –
- Details: The Order gives the two words, not a full sentence. The blue box document only says that the status is required and gives no Lithuanian wording. The sentence "Receptinis vaistinis preparatas" in the earlier version of this file was not found in a binding source.
- Source: Order V-596, Labelling Description point 6.14 ; Blue box Rev. 28, p. 42 (URLs above)
- Status: verified

### LT-bluebox-id-number – Registration number
- Requirement: Number of the registration certificate on the outer pack. No EAN/GTIN requirement outside the unique identifier was found.
- Applies to: outer ; all ; Rx/OTC
- Mandatory wording: –
- Symbol/icon: –
- Details: The format "LT/1/…" could not be confirmed in the texts read.
- Source: Order V-596, Labelling Description point 6.12 ; Blue box Rev. 28, p. 42 (URLs above)
- Status: verified

### LT-bluebox-localrep – Local representative
- Requirement: MAH name and address mandatory on the outer pack; the representative for Lithuania **if possible** ("jei yra galimybė"). Leaflet: a local representative is not mandatory, but if there is one, it must be named. Logo on the outer or inner pack: **only the MAH's logo**, not that of a distributor or local representative.
- Applies to: outer / PL ; all ; Rx/OTC
- Mandatory wording: –
- Symbol/icon: –
- Details: Phone, fax and e-mail are also "if possible". The representative may be based in another country but must be able to advise in Lithuanian. Change of representative: see LT-text-changes-letter.
- Source: Order V-596, Labelling Description points 6.11, 13.6.6 ; VVKT FAQ questions 1, 5, 6, 25 (URLs above)
- Status: verified

### LT-bluebox-other – Fixed warnings, expiry and batch
- Requirement: Fixed sentences on the outer pack, space for the prescribed dose, expiry as year + month.
- Applies to: outer / inner / blister ; all ; Rx/OTC
- Mandatory wording: "Laikyti vaikams nepastebimoje ir nepasiekiamoje vietoje" (keep out of the sight and reach of children); "Prieš vartojimą perskaitykite pakuotės lapelį" (read the leaflet before use); expiry "Tinka iki {year 4 digits} {month 2 digits}", e.g. "Tinka iki 2005 01"; batch "Serija"
- Symbol/icon: –
- Details: **"EXP" instead of "Tinka iki" and "Lot" instead of "Serija" are allowed on the outer pack only if the pack must carry a unique identifier or is multilingual.** On blisters and small inner packs EXP/Lot may be used, or the lead-in omitted. If "EXP" is used, the leaflet must explain it. Switching between "Tinka iki"/"Serija" and "EXP"/"Lot" needs a variation that touches the labelling and leaflet, or a national non-variation change; adapt the expiry warning in leaflet section 5 (FAQ 9). Month of expiry in letters: asked about English letters, VVKT answers that the pack must be in Lithuanian and that the full Lithuanian word is allowed (FAQ 26). In multilingual packs other date formats are allowed. "Mikrogramai" and "nanogramai" are not abbreviated ("µg" only on blisters without space). Form in the plural if the pack holds more than one unit. Blister minimum: name, strength, form, active substance, MAH, expiry, batch. Small packs: the same identification plus method of use, expiry, batch, quantity.
- Source: Order V-596, Labelling Description points 6.1.2.7, 6.1.3, 6.5, 6.6, 6.8.1, 6.13, 10, 11, 13.6.1 ; VVKT FAQ questions 9, 26 (URLs above)
- Status: verified
