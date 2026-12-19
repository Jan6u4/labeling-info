# Latvia – blue box / national particulars on the pack

Built 2026-12-19. Section 1 and 2 are the two official EU documents, section 3 the national sources. Where they differ, see the note in section 3; a newer or stricter national rule goes first.

## 1. National, MRP and DCP products (CMDh, original text)
Source: CMDh/258/2012 Rev. 28, October 2026 – https://www.hma.eu/fileadmin/dateien/Human_Medicines/CMD_h_/procedural_guidance/Application_for_MA/CMDh_258_2012_Rev28_2026_10_clean_-_BlueBox_requirements.pdf (saved in `quellen/www.hma.eu/`). Extracted from the PDF: columns may run together and pictures are missing, so check tables and symbols in the PDF.
Status: verified

```text
[CMDh/258/2012 Rev. 28, October 2026, pages 40-40]
Latvia (LV)

Additional Requirements for the Labelling

Price
The price is accepted but not required on the labelling.
Reimbursement
The reimbursement conditions are not required on the label.
Legal Status
The legal status for supply is required on the labelling
Identification and Authenticity
The EAN code (bar code) is accepted but not required on the labelling.
Symbols and Pictograms
Symbols and pictograms are accepted but not required on the labelling, if there are no elements of
advertising.
For example:
Products which may reduce the ability to drive or operate machines can have a warning triangle. (A red
triangle on a white background)

Products containing inflammable material can have the international warning symbol

Product containing the active substances manufactured by genetical-technological means or the active
substance and the designation of the genetical technologically modified microorganism or cell lines can
have special phrases:

Latvian text required on the labelling    Text in English

“Šo zāļu sastāvā ir ģenētiski modificēti  This medicinal product contains genetically
organismi (ĢMO)”                          modified organisms.

“Šo zāļu sastāvā var būt ģenētiski modificēti This medicinal product may contain

organismi (ĢMO)”                          genetically modified organisms.
```

## 2. Centrally authorised products (Commission annex, "blue box")
Source: Guideline on the packaging information of medicinal products for human use authorised by the Union, Revision 14.9, August 2026, Annex – https://health.ec.europa.eu/document/download/1a633be0-01a7-41e4-850f-fdd3f191495b_en?filename=2018_packaging_guidelines_en_0.pdf
Status: verified (read in this source)

- **LV-bluebox-CP-1 Price:** not required.
- **LV-bluebox-CP-2 Reimbursement:** not required.
- **LV-bluebox-CP-3 Legal status:** required on the labelling.
- **LV-bluebox-CP-4 Identification:** bar code accepted, not required.
- **LV-bluebox-CP-5 Symbols:** optional, e.g. red driving triangle, inflammable symbol. GMO phrases possible: "Šī produkta sastāvā ir ģenētiski modificētie organismi (ĢMO)" | "Šī produkta sastāvā var būt ģenētiski modificētie organismi (ĢMO)".

## 3. National rules from the authority and the law
Copied from `../laender/LV.md`; change the statement there, then run `node werkzeug/bluebox.mjs`.

### LV-bluebox-legalstatus-01 – Legal status required on the pack (conflict with MK 57)
- Requirement: CMDh Rev. 28: "The legal status for supply is **required** on the labelling." The list of outer-pack particulars in MK 57 (p. 10.1–10.16) contains no such statement. **Keep the status on the pack** for MRP/DCP/NP products.
- Applies to: outer ; all ; Rx/OTC
- Mandatory wording: –
- Symbol/icon: –
- Details: CMDh gives no Latvian phrase. "Recepšu zāles" is common wording, but no source for it as an obligation was found: confirm the phrase with ZVA. The 2013 revision still said "accepted but not required".
- Source: CMDh/258/2012 Rev. 28, October 2026, p. 40 (`quellen/www.hma.eu/CMDh_258_2012_Rev28_2026_10_clean_-_BlueBox_requirements.pdf`) ; MK 57 p. 10
- Status: verified (both sources; the phrase itself: unverified)

### LV-bluebox-price-01 – Price and reimbursement
- Requirement: Price: accepted, not required. Reimbursement conditions: not required. EAN code: accepted, not required.
- Applies to: outer ; all ; Rx/OTC
- Mandatory wording: –
- Symbol/icon: –
- Details: –
- Source: CMDh/258/2012 Rev. 28, October 2026, p. 40 (`quellen/www.hma.eu/CMDh_258_2012_Rev28_2026_10_clean_-_BlueBox_requirements.pdf`) ; not in the MK 57 p. 10 list
- Status: verified

### LV-bluebox-id-number-01 – Registration number
- Requirement: Number in the Latvian Medicinal Product Register, or the EU number for CP products.
- Applies to: outer ; all ; Rx/OTC
- Mandatory wording: –
- Symbol/icon: –
- Details: No national article code found in MK 57.
- Source: MK 57 p. 10.12
- Status: verified

### LV-bluebox-localrep-01 – MAH and representative
- Requirement: MAH name and address, and the **name of the MAH's representative if one has been appointed**.
- Applies to: outer ; all ; Rx/OTC
- Mandatory wording: –
- Symbol/icon: –
- Details: Appointing a representative is optional (MK 416 p. 153.1).
- Source: MK 57 p. 10.11; MK 416 p. 153.1
- Status: verified

### LV-bluebox-other-01 – Outer-pack particulars with national points
- Requirement: Beyond the usual EU items:
  - INN if the product has up to three active substances (10.1)
  - excipients listed in the annex; all excipients for injectable, topical and eye products (10.4)
  - space for the prescribed dose **or** for the pharmacy label (10.5)
  - child-safety warning (10.6)
  - expiry as month and year (10.8)
  - return of unused medicines to a pharmacy, if special disposal is needed (10.10)
- Applies to: outer ; all ; Rx/OTC
- Mandatory wording: no fixed sentence; content: keep out of the sight and reach of children ("bērniem nepieejamā un neredzamā vietā")
- Symbol/icon: –
- Details: Hospitals may add their own ownership mark (9^1).
- Source: MK 57 pp. 9^1, 10
- Status: verified

### LV-bluebox-other-02 – Blisters and small inner packs
- Requirement: Blister: name, MAH name, expiry, batch. Small units: name and, if needed, route; method of use; expiry; batch; content.
- Applies to: inner, blister ; all ; Rx/OTC
- Mandatory wording: –
- Symbol/icon: –
- Details: –
- Source: MK 57 p. 11
- Status: verified
