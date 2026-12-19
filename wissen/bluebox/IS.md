# Iceland – blue box / national particulars on the pack

Built 2026-12-19. Section 1 and 2 are the two official EU documents, section 3 the national sources. Where they differ, see the note in section 3; a newer or stricter national rule goes first.

## 1. National, MRP and DCP products (CMDh, original text)
Source: CMDh/258/2012 Rev. 28, October 2026 – https://www.hma.eu/fileadmin/dateien/Human_Medicines/CMD_h_/procedural_guidance/Application_for_MA/CMDh_258_2012_Rev28_2026_10_clean_-_BlueBox_requirements.pdf (saved in `quellen/www.hma.eu/`). Extracted from the PDF: columns may run together and pictures are missing, so check tables and symbols in the PDF.
Status: verified

```text
[CMDh/258/2012 Rev. 28, October 2026, pages 32-33]
Iceland (IS)

Additional Requirements for the Labelling

Price

The price is accepted but not required on the package.

Reimbursement

The reimbursement conditions are accepted but not required on the package.

Legal Status

Section / Explanation            Icelandic text required on  English translation
                                 the labelling

The legal status is required on  Þessi pakkning er eingöngu  For dose dispensing
the labelling for packages       ætluð til skömmtunar        only
intended for dose dispensing

Identification and Authenticity

The Nordic Article Number is required on the outer package of all medicinal products, except
radiopharmaceuticals, homeopathic products and traditional herbal medicinal products. It is written as
“Vnr xx xx xx”.

The EAN code (bar code) is accepted but not required on the package.

Symbols and Pictograms

Products which reduce the ability to drive or operate machines must have a warning triangle. The tip of
the triangle points upwards. It is a red triangle on a white background. Its size is adapted to fit the
labelling; its sides are usually 10 mm long and the width of the frame is usually 2 mm.

Additional Requirements for the Package Leaflet

Section /                Icelandic text required in      English translation
Explanation              the package leaflet

BEFORE YOU <TAKE>        Verið getur að læknirinn hafi   Please notice that your doctor
<USE> X                  ávísað lyfinu við öðrum         may have prescribed the
                         sjúkdómi eða í öðrum            medicinal product for a different
                         skömmtum en tiltekið er í       therapeutic indication and/or at
                         þessum fylgiseðli. Ávallt skal  a different dosage that is stated
                         fylgja fyrirmælum læknis og     in the package leaflet. Always
                         leiðbeiningum á merkimiða frá   follow the doctor’s prescription
                         lyfjabúð.                       and the instructions on the
                                                         pharmacy label.



Driving and using        Hver og einn verður að leggja      You alone are responsible to
machines                 mat á getu sína til aksturs og     decide if you are in a fit
                         starfa sem krefjast óskertrar      condition to drive a motor
If you <take> <use>      árvekni. Eitt af því sem getur     vehicle or perform other tasks
more X than you          haft áhrif á slíkt er lyf, vegna   that demand increased
should                   verkunar sinnar eða                concentration. Because of their
                         aukaverkana. Lýsing á verkun       effects or undesirable effects,
                         og aukaverkunum er í öðrum         one of the factors that can
                         köflum fylgiseðilsins. Lesið því   reduce your ability to do these
                         allan fylgiseðilinn. Ef þörf er á  things safely is your use of
                         skal ræða þetta við lækni eða      medicines. Descriptions of these
                         lyfjafræðing.                      effects can be found in other
                                                            sections. Read all the
                         Ef of stór skammtur af lyfinu      information in this leaflet for
                         hefur verið notaður, eða ef        guidance. Discuss with your
                         barn hefur í ógáti tekið inn       doctor or pharmacist if you are
                         lyfið skal hafa samband við        unsure about anything.
                         lækni, sjúkrahús eða
                         eitrunarmiðstöð (sími 543          Contact your doctor, the
                         2222).                             hospital or “Eitrunarmiðstöð”
                                                            (sími 543 2222) if you have
                                                            taken more X than you should
                                                            or if children have been taking
                                                            medicine by accident.
```

## 2. Centrally authorised products (Commission annex, "blue box")
Source: Guideline on the packaging information of medicinal products for human use authorised by the Union, Revision 14.9, August 2026, Annex – https://health.ec.europa.eu/document/download/1a633be0-01a7-41e4-850f-fdd3f191495b_en?filename=2018_packaging_guidelines_en_0.pdf
Status: verified (read in this source)

- **IS-bluebox-CP-1 Price:** not required.
- **IS-bluebox-CP-2 Reimbursement:** not required.
- **IS-bluebox-CP-3 Legal status:** not required.
- **IS-bluebox-CP-4 Identification:** Nordic number "Vnr XX XX XX" required, except radiopharmaceuticals and herbal medicines. Bar code accepted.
- **IS-bluebox-CP-5 Symbols:** red driving triangle on white, tip upwards (sides usually 10 mm, frame usually 2 mm).

## 3. National rules from the authority and the law
Copied from `../laender/IS.md`; change the statement there, then run `node werkzeug/bluebox.mjs`.

### IS-bluebox-price – Price
- Requirement: Not required. A price may be shown.
- Applies to: outer ; NP/MRP/DCP ; Rx/OTC
- Mandatory wording: –
- Symbol/icon: –
- Details: Art. 29 of Reg. 545/2018 lets IMA require special marking on price, reimbursement, supply conditions and product identity (verified); no such price requirement was found on the IMA pages.
- Source: CMDh/258/2012 Rev. 28, Iceland, p. 32 ; Reg. 545/2018 Art. 29 – https://files.reglugerd.is/pdf/0545-2018/current#page=13
- Status: verified

### IS-bluebox-reimbursement – Reimbursement
- Requirement: Not required. May be shown.
- Applies to: outer ; NP/MRP/DCP ; Rx/OTC
- Mandatory wording: –
- Symbol/icon: –
- Details: –
- Source: CMDh/258/2012 Rev. 28, Iceland, p. 32
- Status: verified

### IS-bluebox-legalstatus – Legal status and dose-dispensing packs
- Requirement: Packs intended for automated dose dispensing must carry a statement. No general Rx/OTC wording is listed.
- Applies to: outer ; NP/MRP/DCP ; Rx
- Mandatory wording: "Þessi pakkning er eingöngu ætluð til skömmtunar" (This pack is intended only for dose dispensing)
- Symbol/icon: –
- Details: –
- Source: CMDh/258/2012 Rev. 28, Iceland, p. 32
- Status: verified

### IS-bluebox-id-number – Nordic article number (Vnr)
- Requirement: Vnr on the outer packaging. Exceptions: radiopharmaceuticals, homeopathic and traditional herbal medicinal products. EAN barcode allowed, not required.
- Applies to: outer ; NP/MRP/DCP ; Rx/OTC
- Mandatory wording: "Vnr xx xx xx"
- Symbol/icon: –
- Details: IMA states that it is not involved in allocating Vnr (verified, IMA labelling page, "Further information on labelling"). Allocation: Nordic Number Centre, http://wiki.vnr.fi/.
- Source: CMDh/258/2012 Rev. 28, Iceland, p. 32 ; IMA labelling page
- Status: verified

### IS-bluebox-localrep – Local representative and MA number
- Requirement: Outer pack: name and address of the MAH and, where applicable, of the representative (Art. 21 k); marketing authorisation number "MTnr." (Art. 21 l). PL: MAH, manufacturer and the Icelandic representative if there is one (Art. 33 e).
- Applies to: outer, PL ; all ; Rx/OTC
- Mandatory wording: "MTnr." is the abbreviation used in the regulation for the MA number
- Symbol/icon: –
- Details: –
- Source: Reg. 545/2018, Art. 21 k–l – https://files.reglugerd.is/pdf/0545-2018/current#page=11 ; Art. 33 e
- Status: verified

### IS-bluebox-other – Other particulars of the outer pack
- Requirement: Space for the prescribed dose must be provided ("Á umbúðunum skal vera svæði til að tilgreina ávísaðan skammt", Art. 21 e). INN if the product has up to three active substances (Art. 21 a). Disposal instructions, where applicable, with a reference to the take-back system (Art. 21 j). Instructions for use for OTC products (Art. 21 n).
- Applies to: outer (inner if no outer) ; all ; Rx/OTC
- Mandatory wording: –
- Symbol/icon: –
- Details: Minimum blister particulars (Art. 26): name, strength and pharmaceutical form, MAH name, expiry, batch. Small immediate packaging (Art. 27): name, route if needed, strength if needed, expiry, batch, content by weight, volume or dose.
- Source: Reg. 545/2018, Art. 21, 26, 27 – https://files.reglugerd.is/pdf/0545-2018/current#page=11
- Status: verified

### IS-bluebox-pl – National texts in the package leaflet
- Requirement: Three national texts in the PL.
- Applies to: PL ; NP/MRP/DCP ; Rx/OTC
- Mandatory wording: (1) Section 2: "Verið getur að læknirinn hafi ávísað lyfinu við öðrum sjúkdómi eða í öðrum skömmtum en tiltekið er í þessum fylgiseðli. Ávallt skal fylgja fyrirmælum læknis og leiðbeiningum á merkimiða frá lyfjabúð." (The doctor may have prescribed the medicine for another illness or in another dose than stated here; always follow the doctor and the pharmacy label.) (2) Section 2, driving and using machines: "Hver og einn verður að leggja mat á getu sína til aksturs og starfa sem krefjast óskertrar árvekni. Eitt af því sem getur haft áhrif á slíkt er lyf, vegna verkunar sinnar eða aukaverkana. Lýsing á verkun og aukaverkunum er í öðrum köflum fylgiseðilsins. Lesið því allan fylgiseðilinn. Ef þörf er á skal ræða þetta við lækni eða lyfjafræðing." (Everyone must judge their own ability to drive; read the whole leaflet; ask a doctor or pharmacist.) (3) Section 3, overdose: "Ef of stór skammtur af lyfinu hefur verið notaður, eða ef barn hefur í ógáti tekið inn lyfið skal hafa samband við lækni, sjúkrahús eða eitrunarmiðstöð (sími 543 2222)." (In case of overdose or accidental intake by a child contact a doctor, hospital or the poison centre, tel. 543 2222.)
- Symbol/icon: –
- Details: Wording compared with the CMDh PDF: identical.
- Source: CMDh/258/2012 Rev. 28, Iceland, pp. 32–33
- Status: verified
