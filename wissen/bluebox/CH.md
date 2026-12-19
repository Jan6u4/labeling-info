# Switzerland – blue box / national particulars on the pack

Built 2026-12-19. Section 1 and 2 are the two official EU documents, section 3 the national sources. Where they differ, see the note in section 3; a newer or stricter national rule goes first.

## 1. National, MRP and DCP products (CMDh, original text)
Source: CMDh/258/2012 Rev. 28, October 2026 – https://www.hma.eu/fileadmin/dateien/Human_Medicines/CMD_h_/procedural_guidance/Application_for_MA/CMDh_258_2012_Rev28_2026_10_clean_-_BlueBox_requirements.pdf (saved in `quellen/www.hma.eu/`). Extracted from the PDF: columns may run together and pictures are missing, so check tables and symbols in the PDF.
Status: verified

```text
Switzerland is not covered by the CMDh document.
```

## 2. Centrally authorised products (Commission annex, "blue box")
Source: Guideline on the packaging information of medicinal products for human use authorised by the Union, Revision 14.9, August 2026, Annex – https://health.ec.europa.eu/document/download/1a633be0-01a7-41e4-850f-fdd3f191495b_en?filename=2018_packaging_guidelines_en_0.pdf
Status: verified (read in this source)

- **CH-bluebox-CP-1 All items:** not applicable. Switzerland has its own labelling law, see the country file.

## 3. National rules from the authority and the law
Copied from `../laender/CH.md`; change the statement there, then run `node werkzeug/bluebox.mjs`.

### CH-bluebox-price – Price
- Requirement: The guidance's list of mandatory particulars for the secondary pack contains no price.
- Applies to: outer ; Swiss ; Rx/OTC
- Mandatory wording: –
- Symbol/icon: –
- Details: Branding stickers of dispensing points are not allowed on the pack (AMZV Annex 1 no. 1 para. 8).
- Source: WL Packmittel v8.0, p. 10 – https://www.swissmedic.ch/dam/jcr:3b9becb3-d202-4ebc-be5b-23af05bb7e52/ZL000_00_021d_WL%20Angaben%20auf%20Packmittel.9862d0a9d74bf70c1886842198b2b2bf.pdf#page=10
- Status: verified

### CH-bluebox-reimbursement – Reimbursement
- Requirement: No reimbursement particular appears in the guidance's list of mandatory particulars.
- Applies to: outer ; Swiss ; Rx/OTC
- Mandatory wording: –
- Symbol/icon: –
- Details: One link to reimbursement: for generics without innovation that are to be listed on the Spezialitätenliste, the active substance may stand before the name.
- Source: WL Packmittel v8.0, p. 10 – https://www.swissmedic.ch/dam/jcr:3b9becb3-d202-4ebc-be5b-23af05bb7e52/ZL000_00_021d_WL%20Angaben%20auf%20Packmittel.9862d0a9d74bf70c1886842198b2b2bf.pdf#page=10
- Status: verified

### CH-bluebox-legalstatus – Dispensing category (Abgabekategorie) by Swissmedic pictogram
- Requirement: The dispensing category must be shown on the folding box by the Swissmedic pictogram (Zulassungsvermerk). In the PI it is stated in words.
- Applies to: outer | PL ; Swiss ; Rx/OTC
- Mandatory wording: PI – A: "In Apotheken gegen ärztliche Verschreibung, die nur zum einmaligen Bezug berechtigt." ; B: "In Apotheken nur gegen ärztliche Verschreibung." ; D: "In Apotheken und Drogerien, ohne ärztliche Verschreibung." ; E: "Dies ist ein freiverkäufliches Arzneimittel." ; B variant for products moved from C to B from 2019 (and certain products in Annex 2 VAM): "In Apotheken ohne ärztliche Verschreibung nach persönlicher Fachberatung durch die Apothekerin/den Apotheker erhältlich."
- Symbol/icon: Swissmedic pictogram with the category; no font size prescribed, must be legible. Shape and colour are not described in the guidance and no image file was found (Open points).
- Details: Meaning: A = single supply on prescription; B = on prescription; D = pharmacies and drugstores without prescription; E = free sale. Moving the pictogram on the pack is a free change (ch. 5.7.2 p).
- Source: WL Packmittel v8.0, pp. 19, 30 – https://www.swissmedic.ch/dam/jcr:3b9becb3-d202-4ebc-be5b-23af05bb7e52/ZL000_00_021d_WL%20Angaben%20auf%20Packmittel.9862d0a9d74bf70c1886842198b2b2bf.pdf#page=19 ; WL Arzneimittelinformation v7.0, p. 49 – https://www.swissmedic.ch/dam/jcr:ce1a430d-c563-4cc9-aef8-43ac73928798/zl000-00-027d-wlarzneimittelinformation_de.bd8b9fa37255af5b9c17e91ffcb462a2.pdf#page=49
- Status: verified

### CH-bluebox-id-number – Authorisation number, pack code, GTIN, batch, expiry
- Requirement: Swissmedic authorisation number plus pack code is mandatory on the secondary pack, either inside the GTIN (bracketed, with the word "Swissmedic", digits bold or larger) or as text.
- Applies to: outer (inner optional) ; Swiss ; Rx/OTC
- Mandatory wording: "Swissmedic" (GTIN variant) or "Zulassungsnummer: 41557 001" / "Numéro d'autorisation" / "Numero di omologazione" (short: "Zul-Nr.", "No AMM", "No. di omol.")
- Symbol/icon: GTIN barcode
- Details: GTIN can be built with prefix 7680 + 5-digit authorisation number + 3-digit pack code + check digit; prefix 7680 is licensed to Refdata and may be used only with that number. Alternatively the MAH uses its own GS1 company prefix. Batch needs a prefix ("Ch-B:", "Lot:" …). Expiry is month and year with "EXP:", "Verfall:" or "verwendbar bis:"; preferred pair "EXP: / LOT:". Data Matrix, micro-QR and RFID are allowed; their content is the MAH's responsibility and may not contain advertising, a homepage or a phone number.
- Source: WL Packmittel v8.0, pp. 17–20 – https://www.swissmedic.ch/dam/jcr:3b9becb3-d202-4ebc-be5b-23af05bb7e52/ZL000_00_021d_WL%20Angaben%20auf%20Packmittel.9862d0a9d74bf70c1886842198b2b2bf.pdf#page=19 ; Refdata, GTIN information page – https://www.refdata.ch/de/
- Status: verified

### CH-bluebox-localrep – Marketing authorisation holder
- Requirement: MAH with title, in two official languages. Phone number, internet address and e-mail are not allowed. The manufacturer is optional.
- Applies to: outer | inner ; Swiss ; Rx/OTC
- Mandatory wording: "Zulassungsinhaberin:" / "Titulaire de l'autorisation:" / "Titolare dell'omologazione:" (short: "Zul-Inh." / "Tit. de l'AMM" / "Tit. omol.")
- Symbol/icon: –
- Details: The title may be left out only if MAH and manufacturer are identical. "Vertrieb" and "under license of" are not allowed. "Auslieferung: Name, Ort" needs an application.
- Source: WL Packmittel v8.0, pp. 16–17 – https://www.swissmedic.ch/dam/jcr:3b9becb3-d202-4ebc-be5b-23af05bb7e52/ZL000_00_021d_WL%20Angaben%20auf%20Packmittel.9862d0a9d74bf70c1886842198b2b2bf.pdf#page=16
- Status: verified

### CH-bluebox-other – Other mandatory particulars on the outer pack
- Requirement: Name; active substances directly below the name (up to three, parenterals up to two); composition; strength; dosage form; route (parenterals); quantity; in-use shelf life; storage statement; child warning; boxed warning if ordered; MAH; leaflet reference; dispensing category; authorisation number; batch; expiry.
- Applies to: outer | inner ; Swiss ; Rx/OTC
- Mandatory wording: Child warning "Ausser Reichweite von Kindern lagern" (or "aufbewahren") or "Arzneimittel (sind) für Kinder unzugänglich auf(zu)bewahren" – the "sollen" form is not allowed. Leaflet: "(Bitte) Packungsbeilage beachten." GMO: "enthält gentechnisch verändertes X" / "aus gentechnisch verändertem X hergestellt" (Art. 27 VAM).
- Symbol/icon: –
- Details: Active substance at least half the font size of the name (12 pt is enough if the name is larger than 24 pt). Quantity "30 Tabletten", not "20 x". Excipients of special interest (AMZV Annex 3a) qualitatively with E number; all excipients for parenterals. Alcohol above 100 mg per dose in vol-%. Negative declarations ("glutenfrei", "laktosefrei") are not allowed. "Swiss made", the Swiss cross and advertising are not allowed. Small primary packs: name, batch and expiry are always needed; Swissmedic can waive other particulars for technical reasons if there is a complete secondary pack.
- Source: WL Packmittel v8.0, pp. 9–22 – https://www.swissmedic.ch/dam/jcr:3b9becb3-d202-4ebc-be5b-23af05bb7e52/ZL000_00_021d_WL%20Angaben%20auf%20Packmittel.9862d0a9d74bf70c1886842198b2b2bf.pdf#page=10
- Status: verified
