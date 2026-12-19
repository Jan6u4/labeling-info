# Netherlands – blue box / national particulars on the pack

Built 2026-12-19. Section 1 and 2 are the two official EU documents, section 3 the national sources. Where they differ, see the note in section 3; a newer or stricter national rule goes first.

## 1. National, MRP and DCP products (CMDh, original text)
Source: CMDh/258/2012 Rev. 28, October 2026 – https://www.hma.eu/fileadmin/dateien/Human_Medicines/CMD_h_/procedural_guidance/Application_for_MA/CMDh_258_2012_Rev28_2026_10_clean_-_BlueBox_requirements.pdf (saved in `quellen/www.hma.eu/`). Extracted from the PDF: columns may run together and pictures are missing, so check tables and symbols in the PDF.
Status: verified

```text
[CMDh/258/2012 Rev. 28, October 2026, pages 45-46]
Netherlands (The) (NL)

Additional Requirements for the Labelling

Price

The price is accepted but not required on the labelling for medicinal products supplied without
prescription.

If a medicinal product is supplied on medicinal prescription, the price could be printed on the pharmacy
labelling (but it is not mandatory).

Reimbursement

The reimbursement conditions are accepted but not required on the labelling.

Legal Status

In case the legal status is “prescription only” the following abbreviation should be included on the
labelling: “UR or “Uitsluitend Recept”.

There are three routes of supply for a medicinal product, available without medical prescription.

Section / Explanation              Dutch text required on the  English translation
                                   labelling

If supply is restricted to         "UA"                        “Only pharmacy”
pharmacy, this has to be           "U.A."
expressed in the blue box areas    "Uitsluitend apotheek"
as

If supply is restricted to         "UAD"
pharmacy and chemist's             "U.A.D."
(drugstore), this has to be        "Uitsluitend apotheek en drogist" “Only pharmacy and chemist’s
expressed in the blue box areas
as

If supply is restricted to         "AV"                        “General sale"
pharmacy, chemist's (drugstore)    "A.V."
and general sales, this has to be  "Algemene verkoop"
expressed in the blue box areas
as

Identification and Authenticity
Information regarding the identification and authenticity is accepted but not required on the labelling.
The EAN code (bar code) is accepted but not required on the labelling.
Symbols and Pictograms
See national guidance as included in the MEB’s policy document Labelling of pharmaceutical products
(MEB 6) Annex 5: Positive List of Pictograms.



Additional Requirements for the Package Leaflet

Section / Explanation           Dutch text required on the        English translation
                                labelling
If not all indications can be
mentioned in the product        Product bevat als werkza(a)m      Product contains as active
information because of patent   (e) bestandde(e)l(en)             ingredient (s) <name of
law, the following sentence     <na(a)m(en) van werkza(a)m(e)     actieve ingredient(s)>,
should be added in section 1    bestandde(e)l(en)>, dat (die)     approved for other disorders
‘What X is and what it is used  ook is (zijn) goedgekeurd voor    not mentioned in this package
for’                            andere aandoeningen die niet in   leaflet. Ask your doctor or
                                deze bijsluiter staan vermeld.    pharmacist if you have further
                                Vraag uw arts of apotheker als u  questions.
                                nog nadere vragen heeft.

In the section ‘Marketing Authorisation Holder and Manufacturer’ the national marketing authorisation
number in the Netherlands (RVG-number) should be stated.
```

## 2. Centrally authorised products (Commission annex, "blue box")
Source: Guideline on the packaging information of medicinal products for human use authorised by the Union, Revision 14.9, August 2026, Annex – https://health.ec.europa.eu/document/download/1a633be0-01a7-41e4-850f-fdd3f191495b_en?filename=2018_packaging_guidelines_en_0.pdf
Status: verified (read in this source)

- **NL-bluebox-CP-1 Price:** not required without prescription; with prescription the price goes on the pharmacy label.
- **NL-bluebox-CP-2 Reimbursement:** accepted, not required.
- **NL-bluebox-CP-3 Legal status:** "UR" / "U.R." / "uitsluitend recept" | "UA" / "Uitsluitend apotheek" | "UAD" / "Uitsluitend apotheek en drogist" | "AV" / "Algemene verkoop".
- **NL-bluebox-CP-4 Identification:** not required; EAN and QR code accepted (QR per CBG-MEB policy).

## 3. National rules from the authority and the law
Copied from `../laender/NL.md`; change the statement there, then run `node werkzeug/bluebox.mjs`.

### NL-bluebox-price – Price
- Requirement: OTC: accepted, not required. Rx: the price could be printed on the pharmacy label, not mandatory.
- Applies to: outer ; MRP/DCP ; Rx/OTC
- Mandatory wording: –
- Symbol/icon: –
- Details: MEB 6 does not mention the price.
- Source: CMDh/258/2012 Rev. 28, October 2026, p. 45
- Status: verified

### NL-bluebox-reimbursement – Reimbursement
- Requirement: "The reimbursement conditions are accepted but not required on the labelling."
- Applies to: outer ; MRP/DCP ; Rx/OTC
- Mandatory wording: –
- Symbol/icon: –
- Details: –
- Source: CMDh/258/2012 Rev. 28, October 2026, p. 45
- Status: verified

### NL-bluebox-legalstatus – Legal status
- Requirement: One of four classes must be printed on outer and primary pack (not on blisters and small packs).
- Applies to: outer, inner ; all ; Rx/OTC
- Mandatory wording:
  - Rx: "UR" or "Uitsluitend Recept" (prescription only)
  - "UA", "U.A." or "Uitsluitend apotheek" (pharmacy only)
  - "UAD", "U.A.D." or "Uitsluitend apotheek en drogist" (pharmacy and drugstore only)
  - "AV", "A.V." or "Algemene verkoop" (general sale)
- Symbol/icon: –
- Details: MEB 6 gives only the abbreviations without full stops – the safest choice. "NR" is a collective term for all OTC classes, not a pack term. The MEB fixes the class. Switch Rx→OTC: type II (C.z); to AV: type II, or type IB if the substance is already on the GS list. After a change of class the inspectorate (IGJ) gives up to 12 months to adapt, unless public health needs immediate action.
- Source: CMDh/258/2012 Rev. 28, October 2026, p. 45 ; MEB 6, Annex 1 no. 14, p. 48, Annex 2, p. 54 ; Q&A Non-variations, ch. 3, pp. 7–8 ; "Enforcement term after change in legal status of supply" – local file quellen/english.cbg-meb.nl/enforcement-term-after-change-in-legal-status-of-supply.html
- Status: verified

### NL-bluebox-id-number – RVG / RVH number
- Requirement: NP/MRP/DCP products carry the national number: "RVG" (or "RVH" for homeopathics), capitals without full stops, followed by the number. It must also be in section 6 of the leaflet. CP products use the EU number without RVG.
- Applies to: outer, inner, PL ; NP/MRP/DCP ; Rx/OTC
- Mandatory wording: "RVG" / "RVH" + number ; leaflet: "Dit medicijn is in het register ingeschreven onder <RVG><RVH><EU> nummer." (This medicine is registered under number …)
- Symbol/icon: –
- Details: Combined numbers are printed in full, e.g. "RVG 08916//104217" or "RVG 55595=03869". Parallel imports: own number // number of the reference product. Not needed on blisters and small primary packs (Annex 2). Combination packs have their own number. A bar code (EAN) is accepted, not required. The ZI number (Z-Index) is mentioned in none of the documents read.
- Source: CMDh/258/2012 Rev. 28, October 2026, pp. 45–46 ; MEB 6, Annex 1 no. 12, p. 48, Annex 2, p. 54 ; MEB 5 (NL), Annex 1, p. 26
- Status: verified

### NL-bluebox-localrep – MAH address, representative, distributor
- Requirement: The MAH name and address must be on the pack. A second address for enquiries (representative) is allowed. The term "local representative" is NOT accepted; a distributor may not be named as such.
- Applies to: outer, PL ; all ; Rx/OTC
- Mandatory wording: preferred heading "Voor correspondentie en inlichtingen:" (For correspondence and information:)
- Symbol/icon: –
- Details: No PO box; street, number and city. The country can be left out for Dutch addresses; foreign addresses need the country. Phone: general company number only, no patient-support lines. No copyright statements. Pharmacy chains and licence holders may not be listed.
- Source: MEB 6, Annex 1 no. 11, pp. 46–48 (NL version p. 48) ; MEB 5, Annex 1, pp. 25–26
- Status: verified

### NL-bluebox-other-01 – Patented indications (leaflet sentence)
- Requirement: If a patented indication is left out of the printed leaflet, section 1 must contain a fixed sentence.
- Applies to: PL ; generics ; Rx/OTC
- Mandatory wording: MEB 5 (July 2025): "<Productnaam> bevat als werkzame stof <stofnaam>, dat ook is goedgekeurd voor andere aandoeningen die niet in deze bijsluiter staan vermeld. Vraag het uw arts of apotheker als u nadere vragen heeft." (EN: <Product> contains <substance>, which is also approved for other conditions not listed in this leaflet. Ask your doctor or pharmacist if you have further questions.)
- Symbol/icon: –
- Details: **Conflict:** Rev. 28 (p. 46) has an older wording: "Product bevat als werkza(a)m(e) bestandde(e)l(en) <…>, dat (die) ook is (zijn) goedgekeurd voor andere aandoeningen die niet in deze bijsluiter staan vermeld. Vraag uw arts of apotheker als u nog nadere vragen heeft." The meaning is the same; the national MEB text is recommended. Removing an indication always needs a variation.
- Source: MEB 5 (NL), Annex 1, p. 21 ; MEB 5, 4.2, p. 7 ; CMDh/258/2012 Rev. 28, October 2026, p. 46
- Status: verified

### NL-bluebox-other-02 – Pharmacy sticker texts and child resistance
- Requirement: Texts of usual pharmacy stickers may be pre-printed if the standard sticker layout is used. For child-resistant packs only one claim is accepted. Claims for seniors are not allowed.
- Applies to: outer, inner, PL ; all ; Rx/OTC
- Mandatory wording: "Moeilijk te openen door kinderen" (Difficult for children to open) ; sticker example "niet om in te nemen" (not for oral use)
- Symbol/icon: example: blue band with white text
- Details: The claim must be substantiated in the dossier. It replaces "child resistant", "child safe" etc. from the European text. "Seniorvriendelijke verpakking" is refused.
- Source: MEB 6, 4.4.6, p. 24, 5.8, p. 29 ; MEB 5, 4.7, p. 11
- Status: verified

### NL-bluebox-other-03 – In-use shelf life of OTC products
- Requirement: National rule since September 2016, beyond the EU rules: OTC, traditional herbal and homeopathic products in resealable packs must state the shelf life after opening on outer and primary pack, in SmPC and leaflet – even if it equals the normal shelf life.
- Applies to: outer, inner, SmPC, PL ; NP/MRP/DCP ; OTC (not medicinal gases)
- Mandatory wording: "Deze datum geldt ook als de <verpakking><flacon><tube><…> is geopend." (This date also applies after opening) ; "Na opening van de <verpakking><flacon><tube><…> nog <XX dagen/weken/maanden> houdbaar." (After opening, keeps for XX days/weeks/months)
- Symbol/icon: optional pictograms F2–F13 of the Positive List
- Details: For MRP/DCP the blue box can be used. Existing products: add it by Art. 61(3) if the SmPC already has the data, otherwise type IB B.II.f.1.z.
- Source: MEB 6, Annex 1 no. 8, pp. 44–46 (NL version p. 45) ; MEB 5, Annex 1, pp. 24–25
- Status: verified
