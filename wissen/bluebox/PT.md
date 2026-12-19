# Portugal – blue box / national particulars on the pack

Built 2026-12-19. Section 1 and 2 are the two official EU documents, section 3 the national sources. Where they differ, see the note in section 3; a newer or stricter national rule goes first.

## 1. National, MRP and DCP products (CMDh, original text)
Source: CMDh/258/2012 Rev. 28, October 2026 – https://www.hma.eu/fileadmin/dateien/Human_Medicines/CMD_h_/procedural_guidance/Application_for_MA/CMDh_258_2012_Rev28_2026_10_clean_-_BlueBox_requirements.pdf (saved in `quellen/www.hma.eu/`). Extracted from the PDF: columns may run together and pictures are missing, so check tables and symbols in the PDF.
Status: verified

```text
[CMDh/258/2012 Rev. 28, October 2026, pages 50-51]
Portugal (PT)

Additional Requirements for the Labelling

Price and Reimbursement
The need of reference to the price and reimbursement in the labelling should be done accordingly with
the latest update of the specific national legislation.
For regulatory actions regarding Price the sentence “PVP, se aplicável e de acordo com os critérios e
legislação em vigor” should be included.
Legal Status
The legal status is required on the labelling for prescription and non-precription medicinal products.

Section / Explanation         Portuguese text required on the      English translation
                              labelling

For medicinal products not    Medicamento não sujeito a receita    Not subject to medical
subject to medical            médica                               prescription
prescription

For medicinal products        Medicamento sujeito a receita médica Subject to medical
subject to medical                                                                          prescription
prescription

For medicinal products on     Medicamento de receita médica        Restricted use
restricted medical            restrita, de utilização reservada a
prescription                  certos meios especializados

For renewed prescription      Medicamento de receita médica        Medicinal product on
medicinal products            renovável                            prescription which may be
                                                                   renewed

For medicinal products on     Medicamento de receita médica        Subject to special medical
special medical prescription  especial                             prescription
containing narcotic
substances or psychotropic
substances

Identification and Authenticity

A digital code, a bar code and the marketing authorisation number must appear on the label, to identify
the medicinal product.

Specific types of medicinal products:

Section / Explanation         Portuguese text required on the      English translation
                              labelling

Products for external use     "Uso externo“                        “External use”
should state in a red boxed
area on the labelling:



For medicinal products on     A double red line should be included  Only applicable to the
special medical prescription  in the immediate packaging            immediate packaging
containing narcotic
substances or psychotropic                                          Generic medicinal product
substances – tables I and II
of Decreto-Lei n.º 15/93, de                                        Applicable to the outer,
22 de Janeiro                                                       immediate packaging and
                                                                    Leaflet
Generic medicinal products    "MG“
should state on the
labelling:

For Homeopathic medicinal     The expression “Medicamento
products                      Homeopático” must appear on blue
                              background

For Traditional Herbal        The expression “Medicamento           Applicable to the outer,
Medicinal Products            tradicional à base de plantas”        immediate packaging and
                                                                    Leaflet

• Radiopharmaceuticals – immediate packaging label
    - MA number, designation or chemical symbol of the radionuclide
    - Batch identification and expiry date
    - International radioactivity symbol
    - Name and address of the manufacturer
    - Radioactive activity per dose

Other relevant information to appear on the labelling:
• The name of the local representative may be added if it is mentioned on the leaflet.
• Adequate space should be left blank for the pharmacist to insert information on the dosage schedule
• For OTC products, therapeutic indications may be added.
• The expressions “Amostra gratuita” and “Proíbida a venda ao publico” can be added for samples that

    may be provided to healthcare professionals (in the conditions expressed in the national legislation)
• Different print colours and/or types should be used for the different pharmaceutical forms/strengths of

    the same medicinal product
```

## 2. Centrally authorised products (Commission annex, "blue box")
Source: Guideline on the packaging information of medicinal products for human use authorised by the Union, Revision 14.9, August 2026, Annex – https://health.ec.europa.eu/document/download/1a633be0-01a7-41e4-850f-fdd3f191495b_en?filename=2018_packaging_guidelines_en_0.pdf
Status: verified (read in this source)

- **PT-bluebox-CP-1 Price and reimbursement:** according to current national law. Proposed text: "PVP, se aplicável e de acordo com os critérios e legislação em vigor", replaced by the real data on the printed pack.
- **PT-bluebox-CP-2 Legal status:** "Medicamento sujeito a receita médica" | "Medicamento não sujeito a receita médica" | "Medicamento de receita médica especial" | "Medicamento de receita médica restrita, de utilização reservada a certos meios especializados" | "Medicamento de receita médica renovável". The first two only if not already elsewhere on the label.
- **PT-bluebox-CP-3 Identification:** digital code, bar code and national registration number.
- **PT-bluebox-CP-4 Symbols:** external use: "Uso externo" on a red background.
- **PT-bluebox-CP-5 Other:** "MG" for generics; "Amostra gratuita" and "Proibida a venda ao público" if applicable; narcotics and psychotropics (tables I and II): double red line on the immediate packaging only.

## 3. National rules from the authority and the law
Copied from `../laender/PT.md`; change the statement there, then run `node werkzeug/bluebox.mjs`.

### PT-bluebox-legalstatus – Classification for supply
- Requirement: Legal status is required on the labelling of prescription **and** non-prescription products.
- Applies to: outer ; NP/MRP/DCP ; Rx/OTC (Art. 105 also covers CP)
- Mandatory wording:
  - "Medicamento não sujeito a receita médica" (not subject to medical prescription)
  - "Medicamento sujeito a receita médica" (subject to medical prescription)
  - "Medicamento de receita médica restrita, de utilização reservada a certos meios especializados" (restricted prescription, reserved for certain specialised settings)
  - "Medicamento de receita médica renovável" (renewable prescription)
  - "Medicamento de receita médica especial" (special prescription; narcotics and psychotropics)
  - Pharmacy-only OTC: "Medicamento não sujeito a receita médica de dispensa exclusiva em farmácia" (supply in pharmacies only) – in the Statute, not in the CMDh blue box
- Symbol/icon: see PT-symbols-narcotics
- Details: Classes are defined in Art. 113.
- Source: CMDh/258/2012 Rev. 28, October 2026, p. 50 – https://www.hma.eu/fileadmin/dateien/Human_Medicines/CMD_h_/procedural_guidance/Application_for_MA/CMDh_258_2012_Rev28_2026_10_clean_-_BlueBox_requirements.pdf#page=50 ; INFARMED copy, Art. 105(1)(g), (v), pp. 64–65, Art. 113, p. 71 – https://www.infarmed.pt/documents/15786/1068535/035-E_DL_176_2006_12ALT/d2ae048e-547e-4c5c-873e-b41004b9027f#page=71
- Status: verified

### PT-bluebox-price – Price no longer on the pack
- Requirement: Since **02.01.2024** the retail price (PVP) is **not required** on any pack. Art. 105(1)(o) was repealed by DL 128/2023.
- Applies to: outer ; all ; Rx/OTC
- Mandatory wording: "PVP, se aplicável e de acordo com os critérios e legislação em vigor" (retail price, if applicable and under the criteria and law in force) – only in the **submitted labelling texts**, according to the CMDh blue box
- Symbol/icon: –
- Details: **Conflict:** the CMDh blue box (October 2026) still asks for this sentence "for regulatory actions regarding price"; INFARMED's circular of 2024 says new MAs contain no price statement in the labelling. Follow the circular, or ask INFARMED. Existing products: no separate Art. 31(4) application; remove the price with the next change that affects the labelling. Packs with and without price may be on the market side by side for a transition period.
- Source: Circular Informativa 003/CD/100.20.200, 05.01.2024 – https://www.infarmed.pt/documents/15786/9677612/Retirada+do+PVP+nas+embalagens+dos+Medicamentos%C2%A0/2630fbb7-eea1-d657-c12f-9880a1a258e8 ; INFARMED copy, Art. 105(1)(o), p. 65 ; CMDh/258/2012 Rev. 28, October 2026, p. 50 – https://www.hma.eu/fileadmin/dateien/Human_Medicines/CMD_h_/procedural_guidance/Application_for_MA/CMDh_258_2012_Rev28_2026_10_clean_-_BlueBox_requirements.pdf#page=50
- Status: verified

### PT-bluebox-reimbursement – Reimbursement
- Requirement: No mandatory reimbursement statement in Art. 105; the CMDh blue box refers to the latest national law. Reimbursed products may carry further elements if justified or laid down in special rules (Art. 105(9)).
- Applies to: outer ; all ; Rx/OTC (reimbursed)
- Mandatory wording: –
- Symbol/icon: –
- Details: Pack sizes of reimbursed products are subject to limits set by ministerial order (Art. 105(8)). The phrase "PVP consultável em: tel. 800222444 ou em www.infarmed.pt" (Circular 225/CD of 23.12.2010) belongs to the price rules of 2010 and is not in the current Art. 105.
- Source: INFARMED copy, Art. 105(8)–(9), pp. 65–66 – https://www.infarmed.pt/documents/15786/1068535/035-E_DL_176_2006_12ALT/d2ae048e-547e-4c5c-873e-b41004b9027f#page=65 ; CMDh/258/2012 Rev. 28, October 2026, p. 50 – https://www.hma.eu/fileadmin/dateien/Human_Medicines/CMD_h_/procedural_guidance/Application_for_MA/CMDh_258_2012_Rev28_2026_10_clean_-_BlueBox_requirements.pdf#page=50
- Status: verified

### PT-bluebox-id-number – Registration number, digital code and bar code
- Requirement: **A digital code, a bar code and the MA number must appear** on the label.
- Applies to: outer ; NP/MRP/DCP (MA number: all) ; Rx/OTC
- Mandatory wording: –
- Symbol/icon: –
- Details: INFARMED assigns registration numbers per presentation; they can be requested together with the launch notification. In INFARMED circulars of 2026 the number has seven digits (example: 5488242).
- Source: CMDh/258/2012 Rev. 28, October 2026, p. 50 – https://www.hma.eu/fileadmin/dateien/Human_Medicines/CMD_h_/procedural_guidance/Application_for_MA/CMDh_258_2012_Rev28_2026_10_clean_-_BlueBox_requirements.pdf#page=50 ; INFARMED copy, Art. 105(1)(q), p. 65 – https://www.infarmed.pt/documents/15786/1068535/035-E_DL_176_2006_12ALT/d2ae048e-547e-4c5c-873e-b41004b9027f#page=65 ; Variation FAQ, July 2024 – https://www.infarmed.pt/documents/15786/2013278/FAQs+Alteracoes+Nacionais+PT+EME+022024_EN+July/a289454a-1ffb-c914-6ade-96d1f5ec6da4 ; Circular 077/CD/100.20.200 – https://www.infarmed.pt/documents/15786/12277909/Flutiform+-+Circular+Informativa/241f98ac-4f9b-5380-0732-1764e2b8ffde
- Status: verified

### PT-bluebox-localrep – Local representative
- Requirement: Name and address of the MAH and, where applicable, of the local representative – on the outer pack and in the leaflet (Statute).
- Applies to: outer / PL ; all ; Rx/OTC
- Mandatory wording: –
- Symbol/icon: –
- Details: The CMDh blue box is softer: the name of the local representative **may** be added to the pack if it is in the leaflet.
- Source: INFARMED copy, Art. 105(1)(p), p. 65, Art. 106(3)(h)(vi), p. 68 – https://www.infarmed.pt/documents/15786/1068535/035-E_DL_176_2006_12ALT/d2ae048e-547e-4c5c-873e-b41004b9027f#page=65 ; CMDh/258/2012 Rev. 28, October 2026, p. 51 – https://www.hma.eu/fileadmin/dateien/Human_Medicines/CMD_h_/procedural_guidance/Application_for_MA/CMDh_258_2012_Rev28_2026_10_clean_-_BlueBox_requirements.pdf#page=51
- Status: verified

### PT-bluebox-other-generics – Letters "MG" for generics
- Requirement: Generics carry the letters **"MG"** after name, strength and form.
- Applies to: outer / inner / PL ; NP/MRP/DCP generics ; Rx/OTC
- Mandatory wording: "MG" (medicamento genérico, generic medicine)
- Symbol/icon: –
- Details: The Statute names the outer pack only; the CMDh blue box extends it to immediate pack and leaflet. In Braille "MG" is **not** used (risk of confusion with milligram); the word "genérico" follows the name. Size and position are not laid down.
- Source: INFARMED copy, Art. 105(10), p. 66 – https://www.infarmed.pt/documents/15786/1068535/035-E_DL_176_2006_12ALT/d2ae048e-547e-4c5c-873e-b41004b9027f#page=66 ; CMDh/258/2012 Rev. 28, October 2026, p. 51 – https://www.hma.eu/fileadmin/dateien/Human_Medicines/CMD_h_/procedural_guidance/Application_for_MA/CMDh_258_2012_Rev28_2026_10_clean_-_BlueBox_requirements.pdf#page=51 ; Deliberação 169/CD/2009, criterion l), p. 9 – https://www.infarmed.pt/documents/15786/17838/0169_DMD_Braille.PDF/0ab72914-1aff-457e-a233-ce6ccc7bde7f#page=9
- Status: verified

### PT-bluebox-other-particulars – National wording and dosage space
- Requirement: Child warning in fixed wording; **blank space for the pharmacist to write the dosage**; "Uso externo" in a red area; all excipients for injectables, topical products and eye drops.
- Applies to: outer (inner if no outer pack) ; all ; Rx/OTC
- Mandatory wording:
  - "Manter fora do alcance e da vista das crianças" (keep out of the reach and sight of children)
  - "Uso externo" (external use), where applicable
  - Samples: "Amostra gratuita" (free sample), "Proibida a venda ao público" (sale to the public forbidden)
- Symbol/icon: red background behind "Uso externo"
- Details: Compare the child warning with the current Portuguese QRD template. Blisters: name, MAH name, expiry date, batch. Ampoules and small units: name and route, batch, expiry, content.
- Source: INFARMED copy, Art. 105(1)(e), (f), (j), (s), (3), (4), pp. 64–65 – https://www.infarmed.pt/documents/15786/1068535/035-E_DL_176_2006_12ALT/d2ae048e-547e-4c5c-873e-b41004b9027f#page=64 ; CMDh/258/2012 Rev. 28, October 2026, p. 50–51 – https://www.hma.eu/fileadmin/dateien/Human_Medicines/CMD_h_/procedural_guidance/Application_for_MA/CMDh_258_2012_Rev28_2026_10_clean_-_BlueBox_requirements.pdf#page=50
- Status: verified

### PT-bluebox-other-types – Homeopathics, herbals, radiopharmaceuticals
- Requirement: Special wording by product type.
- Applies to: homeopathics: label ; traditional herbals: outer, inner, PL ; radiopharmaceuticals: inner ; NP/MRP/DCP
- Mandatory wording: "Medicamento Homeopático" (homeopathic medicine) **on blue background** ; "Medicamento tradicional à base de plantas" (traditional herbal medicine)
- Symbol/icon: radiopharmaceuticals: international radioactivity symbol
- Details: Radiopharmaceuticals, immediate pack: MA number, designation or chemical symbol of the radionuclide, batch and expiry, name and address of the manufacturer, activity per dose.
- Source: CMDh/258/2012 Rev. 28, October 2026, p. 51 – https://www.hma.eu/fileadmin/dateien/Human_Medicines/CMD_h_/procedural_guidance/Application_for_MA/CMDh_258_2012_Rev28_2026_10_clean_-_BlueBox_requirements.pdf#page=51
- Status: verified

### PT-bluebox-other-cp – Blue box for centrally authorised products
- Requirement: A current Portuguese blue box list for CP products was not found on infarmed.pt. The CMDh blue box document covers NP/MRP/DCP only.
- Applies to: outer ; CP
- Mandatory wording: –
- Symbol/icon: –
- Details: A circular of 2010 shows that INFARMED checked blue box drafts for CP products at that time (https://www.infarmed.pt/documents/15786/1151579/8670818.PDF/34d79215-2f79-4a71-9194-33c0a8d972a4?version=1.0, pp. 2–3).
- Source: –
- Status: unverified
