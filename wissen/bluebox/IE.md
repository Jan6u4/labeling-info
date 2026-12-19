# Ireland – blue box / national particulars on the pack

Built 2026-12-19. Section 1 and 2 are the two official EU documents, section 3 the national sources. Where they differ, see the note in section 3; a newer or stricter national rule goes first.

## 1. National, MRP and DCP products (CMDh, original text)
Source: CMDh/258/2012 Rev. 28, October 2026 – https://www.hma.eu/fileadmin/dateien/Human_Medicines/CMD_h_/procedural_guidance/Application_for_MA/CMDh_258_2012_Rev28_2026_10_clean_-_BlueBox_requirements.pdf (saved in `quellen/www.hma.eu/`). Extracted from the PDF: columns may run together and pictures are missing, so check tables and symbols in the PDF.
Status: verified

```text
[CMDh/258/2012 Rev. 28, October 2026, pages 34-34]
Ireland (IE)

Additional Requirements for the Labelling

Price
The price is accepted but not required on the labelling.
Reimbursement
The reimbursement conditions are accepted but not required on the labelling.
Legal Status
The non-prescription status of certain medicinal products, containing certain active substances, must be
stated.
These active substances include: aciclovir, diclofenac diethylammonium, diclofenac sodium, famotidine,
flurbiprofen, hydrocortisone, hydrocortisone acetate, ibuprofen, ketoprofen, naproxen, nicotine, nicotine
resinate, oxethazine and piroxicam, when contained in medicinal products specifically authorised for sale
without a prescription. (Other medicinal products containing any of these active substances remain
subject to prescription control).
The designation “POM” (for prescription-only medicines) is in common use and would be in the boxed
area.
Identification and Authenticity
The EAN code (bar code) is accepted but not required on the labelling.
Other
In addition to the above mentioned Blue Box requirements there may be additional requirements that are
required under Irish national legislation or as specified by the HPRA.

Additional requirements for Package Leaflet

There may be additional requirements that are required under Irish national legislation or as specified by
the HPRA.
```

## 2. Centrally authorised products (Commission annex, "blue box")
Source: Guideline on the packaging information of medicinal products for human use authorised by the Union, Revision 14.9, August 2026, Annex – https://health.ec.europa.eu/document/download/1a633be0-01a7-41e4-850f-fdd3f191495b_en?filename=2018_packaging_guidelines_en_0.pdf
Status: verified (read in this source)

- **IE-bluebox-CP-1 Price:** not required.
- **IE-bluebox-CP-2 Reimbursement:** not required.
- **IE-bluebox-CP-3 Legal status:** "POM" is in common use. Non-prescription status must be stated for certain substances (e.g. aciclovir, diclofenac diethylammonium, famotidine, hydrocortisone, ibuprofen, ketoprofen, naproxen, nicotine, piroxicam).
- **IE-bluebox-CP-4 Identification:** not required; bar code accepted.

## 3. National rules from the authority and the law
Copied from `../laender/IE.md`; change the statement there, then run `node werkzeug/bluebox.mjs`.

### IE-bluebox-price – Price
- Requirement: The price is accepted but not required on the labelling.
- Applies to: outer ; all ; Rx/OTC
- Mandatory wording: –
- Symbol/icon: –
- Details: –
- Source: CMDh/258/2012 Rev. 28, October 2026, p. 34 – https://www.hma.eu/fileadmin/dateien/Human_Medicines/CMD_h_/procedural_guidance/Application_for_MA/CMDh_258_2012_Rev28_2026_10_clean_-_BlueBox_requirements.pdf#page=34
- Status: verified

### IE-bluebox-reimbursement – Reimbursement
- Requirement: Reimbursement conditions are accepted but not required on the labelling.
- Applies to: outer ; all ; Rx
- Mandatory wording: –
- Symbol/icon: –
- Details: –
- Source: CMDh/258/2012 Rev. 28, October 2026, p. 34 – https://www.hma.eu/fileadmin/dateien/Human_Medicines/CMD_h_/procedural_guidance/Application_for_MA/CMDh_258_2012_Rev28_2026_10_clean_-_BlueBox_requirements.pdf#page=34
- Status: verified

### IE-bluebox-legalstatus – Legal status / supply status
- Requirement: For medicines authorised for sale **without prescription** that contain certain active substances, the non-prescription status **must be stated** on the label. For prescription medicines "POM" in the boxed area is in common use, but not described as mandatory. In a multilingual pack the status must be the same in all countries.
- Applies to: outer ; NP/MRP/DCP/CP ; Rx/OTC
- Mandatory wording: no fixed wording given for the non-prescription status ; "POM" (common use)
- Symbol/icon: "POM" in the boxed area (blue box)
- Details: Exception in S.I. 540/2003, Regulation 5: a product with a substance listed in Part 1 of the Second Schedule may be sold without prescription only in a presentation that the manufacturer has labelled as a classification that may be supplied without a prescription. A change of supply status requires a new user test and normally a Product Information Update to health professionals. Substances named (list is open: "include"): aciclovir, diclofenac diethylammonium, diclofenac sodium, famotidine, flurbiprofen, hydrocortisone, hydrocortisone acetate, ibuprofen, ketoprofen, naproxen, nicotine, nicotine resinate, oxethazine, piroxicam. The HPRA guide v26 does not mention this duty; no contradiction, it fits S.I. 540/2003.
- Source: CMDh/258/2012 Rev. 28, October 2026, p. 34 – https://www.hma.eu/fileadmin/dateien/Human_Medicines/CMD_h_/procedural_guidance/Application_for_MA/CMDh_258_2012_Rev28_2026_10_clean_-_BlueBox_requirements.pdf#page=34 ; HPRA, "Legal supply status and reclassification" – https://www.hpra.ie/regulation/human-medicine/marketing-authorisation-holders/new-applications/legal-supply-status-and-reclassification ; HPRA AUT-G0034 v26, sections 6.3 and 9.2 (link above) ; S.I. 540/2003 Reg. 5 as replaced by S.I. 512/2008 – https://www.irishstatutebook.ie/2008/en/si/0512.html
- Status: verified

### IE-bluebox-id-number – PA, PPA and DPR numbers
- Requirement: NP/MRP/DCP packs carry the Irish authorisation number "PA" + number (guide example "PA5555/222/1"); CP packs the EU number. Parallel imports carry the "PPA" number. Dual-pack imports (identical packs) get an over-label "Parallel imported by" + name of the DPR holder + DPR number.
- Applies to: outer, inner ; NP/MRP/DCP, CP, parallel import ; Rx/OTC
- Mandatory wording: "PA" + number; "Parallel imported by" (dual packs)
- Symbol/icon: –
- Details: No national article number was found. Foreign MA numbers and holder details may be added, changed or deleted without prior notification if layout and font size stay the same (section 4.3.1). The EAN bar code is accepted but not required (CMDh).
- Source: CMDh/258/2012 Rev. 28, October 2026, p. 34 – https://www.hma.eu/fileadmin/dateien/Human_Medicines/CMD_h_/procedural_guidance/Application_for_MA/CMDh_258_2012_Rev28_2026_10_clean_-_BlueBox_requirements.pdf#page=34 ; HPRA AUT-G0034 v26, sections 4.1, 4.3.1, 8.2 (link above) ; HPRA, Guide to Parallel Imports of Human Medicines, AUT-G0006 v17, 25 June 2025, sections 2.4.2 and 3.3 – https://assets.hpra.ie/data/docs/default-source/external-guidance-document/aut-g0006-guide-to-parallel-imports-of-human-medicines-v17.pdf?sfvrsn=7d1e08c4_11#page=22
- Status: verified

### IE-bluebox-localrep – Local representative, distributor
- Requirement: No Irish duty to name a local representative on the pack was found. If one is named, a change of distributor, wholesaler or local representative needs no prior notification; it is included in the next submission that changes the product information.
- Applies to: PL, outer ; NP/MRP/DCP ; Rx/OTC
- Mandatory wording: –
- Symbol/icon: –
- Details: For CP products, removal of a UK/NI representative needs an Article 61(3) notification to the EMA. Telephone, fax or e-mail of the PA holder are allowed on label and leaflet if reachable from Ireland; websites are not (section 11.3–11.4). CMDh/258/2012 Rev. 28, p. 34, has no Irish entry on a local representative.
- Source: HPRA AUT-G0034 v26, sections 4.3.1, 11.3, 11.4 (link above) ; HPRA Windsor Framework Q&A – https://www.hpra.ie/regulation/human-medicine/marketing-authorisation-holders/post-licensing/windsor-framework
- Status: verified

### IE-bluebox-other – Other national elements
- Requirement: National elements added to the harmonised text include the PA number and (for safety features) the standard QRD statements in sections 17 ("Unique identifier – 2D barcode") and 18 ("Unique identifier – human readable data"). Country-specific blue-box text on multi-country packs must name the country, e.g. "IE" or "Ireland". Changes to administrative blue-box information for another EU member state or the UK need no prior notification.
- Applies to: outer ; all ; Rx/OTC
- Mandatory wording: country identifier "IE" / "Ireland" for the Irish blue box in multi-country packs
- Symbol/icon: –
- Details: CMDh Rev. 28 only says that further requirements may follow from Irish law or the HPRA, for label and leaflet (see IE-otc, IE-other-paracetamol).
- Source: CMDh/258/2012 Rev. 28, October 2026, p. 34 – https://www.hma.eu/fileadmin/dateien/Human_Medicines/CMD_h_/procedural_guidance/Application_for_MA/CMDh_258_2012_Rev28_2026_10_clean_-_BlueBox_requirements.pdf#page=34 ; HPRA AUT-G0034 v26, sections 4.1, 4.3.1, 6.3, 10 – URL as above
- Status: verified

---
