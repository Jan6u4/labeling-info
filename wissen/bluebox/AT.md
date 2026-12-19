# Austria – blue box / national particulars on the pack

Built 2026-12-19. Section 1 and 2 are the two official EU documents, section 3 the national sources. Where they differ, see the note in section 3; a newer or stricter national rule goes first.

## 1. National, MRP and DCP products (CMDh, original text)
Source: CMDh/258/2012 Rev. 28, October 2026 – https://www.hma.eu/fileadmin/dateien/Human_Medicines/CMD_h_/procedural_guidance/Application_for_MA/CMDh_258_2012_Rev28_2026_10_clean_-_BlueBox_requirements.pdf (saved in `quellen/www.hma.eu/`). Extracted from the PDF: columns may run together and pictures are missing, so check tables and symbols in the PDF.
Status: verified

```text
[CMDh/258/2012 Rev. 28, October 2026, pages 2-4]
Austria (AT)

Additional Requirements for the Labelling

Price
The price is not required and not wanted on the labelling.
Reimbursement
The reimbursement conditions are not required and not wanted on the labelling.
Legal Status
The following are the specific requirements for the expression of the legal status in the boxed area:

Section / Explanation                Austrian text required on the English translation
                                     labelling

For medicinal products subject to    „rezept- und apothekenpflichtig”   available only on
medical prescription.                                                   prescription and only in
                                                                        pharmacies
If the supply is not restricted to
pharmacies, this has to be
declared appropriately.

For medicinal products not subject „apothekenpflichtig”                 available only in pharmacies
to medical prescription.

If the supply is not restricted to
pharmacies, this has to be
declared appropriately.

Radiopharmaceuticals                 „Rezeptpflichtig. Abgabe nur an    available only on
                                     Inhaber einer Bewilligung für den  prescription for authorised
                                     Umgang mit radioaktiven Stoffen    personnel
                                     gemäß Strahlenschutzgesetz”

For vaccines and blood               „Charge staatlich freigegeben”     Batch released by OMCL
derivates official batch release is
required.

For vaccines and blood derivatives   „Charge verkehrsfähig”             Batch marketable.
that usually require official batch
release, but have been granted an
exemption from this requirement.

Identification and Authenticity
The EAN code (bar code) is accepted, but not required on the labelling.
The marketing authorisation number is required on the labelling (Z.Nr.: …).



Symbols and Pictograms

Section / Explanation              Austrian text required on the English translation
                                   labelling

Required warning statement and     „Achtung: Dieses Arzneimittel     ”Caution:This medicine
symbol* for medicines, which may   kann die Reaktionsfähigkeit und   might compromise reactivity
reduce the ability to drive and    Verkehrstüchtigkeit               and ability to drive.”
operate machines by causing for    beeinträchtigen.”
example tiredness or dizziness

Recycling symbols are accepted on
the labelling, but not required.

                                   „Der Grüne Punkt”                 “Der Grüne Punkt” or other.

Radiopharmaceuticals

For Blood derivates or vaccines:   [Selbstklebeetikette]             [self-adhesive label]
self-adhesive label                < Product name >                  < Product name >
                                   Verw. bis:                        EXP:
                                   Ch.B.:                            LOT:

Additional Requirements for the Package Leaflet

Identification and authenticity

Section / Explanation              Austrian text required in the     English translation
                                   package leaflet

The marketing authorisation        Z.Nr.: ………                        MA-No. ………
number is required on the package
leaflet.

Anti doping Note                   „Die Anwendung des                The administration of the
(if applicable)                    Arzneimittels kann bei            medicinal product may
                                   Dopingkontrollen zu positiven     result in positive doping
                                   Ergebnissen führen."              controls.

                                   In case of misuse of the
                                   medicinal product for doping
                                   purposes the corresponding risks
                                   should be stated.

Symbols and Pictograms:



Section / Explanation             Austrian text required in the    English translation
                                  package leaflet
Required warning statement and
optional symbol* for medicines,   „Achtung: Dieses Arzneimittel                      ”Caution:
which may reduce the ability to   kann die Reaktionsfähigkeit und
drive and operate machines by     Verkehrstüchtigkeit              This medicine might
causing for example tiredness or  beeinträchtigen.”                compromise reactivity and
dizziness                                                          ability to drive.”

*Symbol based on the “danger sign” according to the Austrian Road Traffic Act without having to comply
with the colour requirements
```

## 2. Centrally authorised products (Commission annex, "blue box")
Source: Guideline on the packaging information of medicinal products for human use authorised by the Union, Revision 14.9, August 2026, Annex – https://health.ec.europa.eu/document/download/1a633be0-01a7-41e4-850f-fdd3f191495b_en?filename=2018_packaging_guidelines_en_0.pdf
Status: verified (read in this source)

- **AT-bluebox-CP-1 Price:** not required and not wanted.
- **AT-bluebox-CP-2 Reimbursement:** not required and not wanted.
- **AT-bluebox-CP-3 Legal status (boxed area):** "rezept- und apothekenpflichtig" | "apothekenpflichtig" | if supply is not restricted to pharmacies, declare this appropriately. Radiopharmaceuticals: "Rezeptpflichtig. Abgabe nur an Inhaber einer Bewilligung für den Umgang mit radioaktiven Stoffen gemäß Strahlenschutzgesetz". Vaccines and blood derivatives: "Charge staatlich freigegeben" or, if exempt from batch release, "Charge verkehrsfähig".
- **AT-bluebox-CP-4 Identification:** EAN accepted, not required. Vaccines and blood derivatives: self-adhesive label with name, expiry date and batch number on each primary package.
- **AT-bluebox-CP-5 Symbols:** driving pictogram with "Achtung: dieses Arzneimittel kann die Reaktionsfähigkeit und Verkehrstüchtigkeit beeinträchtigen." "Der Grüne Punkt" or other recycling symbols accepted, not required.
- **AT-bluebox-CP-6 Leaflet:** anti-doping warning if applicable: "Die Anwendung des Arzneimittels kann bei Dopingkontrollen zu positiven Ergebnissen führen."

## 3. National rules from the authority and the law
Copied from `../laender/AT.md`; change the statement there, then run `node werkzeug/bluebox.mjs`.

### AT-bluebox-cmdh – Austrian entry in the CMDh Blue-box document (NP/MRP/DCP)
- Requirement: Label: price and reimbursement "not required and not wanted"; legal status; batch-release statement for vaccines
  and blood derivatives; EAN accepted, not required; "The marketing authorisation number is required on the labelling
  (Z.Nr.: …)"; driving warning with symbol; self-adhesive label for blood derivatives and vaccines; recycling symbols
  accepted, not required. PL: Z.Nr.; anti-doping note if applicable; driving warning, symbol optional.
- Applies to: outer | labelling | PL ; NP/MRP/DCP ; Rx/OTC
- Mandatory wording: "rezept- und apothekenpflichtig" ; "apothekenpflichtig" ; "Z.Nr.: …" ; "Achtung: Dieses Arzneimittel kann
  die Reaktionsfähigkeit und Verkehrstüchtigkeit beeinträchtigen." ; "Charge staatlich freigegeben" ; "Charge verkehrsfähig"
- Symbol/icon: driving symbol based on the danger sign of the Austrian Road Traffic Act, colour free (see AT-symbols-driving)
- Details: The entry agrees with the KennV and GebrauchsinfoV on these points. Small differences: the CMDh label template for
  the adhesive label uses "Ch.B.:", the KennV allows several batch prefixes; the anti-doping sentence differs slightly from the
  BASG FAQ (see AT-symbols-other).
- Source: CMDh/258/2012 Rev. 28, October 2026, pp. 2–4 – https://www.hma.eu/fileadmin/dateien/Human_Medicines/CMD_h_/procedural_guidance/Application_for_MA/CMDh_258_2012_Rev28_2026_10_clean_-_BlueBox_requirements.pdf#page=2
- Status: verified

### AT-bluebox-cp – Blue box for centrally authorised products (European Commission guideline)
- Requirement: Same main items as for NP/MRP/DCP: no price, no reimbursement; legal status; batch-release statement; EAN
  accepted, not required; adhesive label (name, expiry, batch) on each primary pack of blood derivatives and vaccines;
  driving pictogram with text; Grüner Punkt accepted; anti-doping warning in the PL.
- Applies to: outer (blue box) | PL ; CP ; Rx/OTC
- Mandatory wording: "rezept- und apothekenpflichtig" ; "apothekenpflichtig" ; "Charge staatlich freigegeben" ; "Charge
  verkehrsfähig" ; "Achtung: dieses Arzneimittel kann die Reaktionsfähigkeit und Verkehrstüchtigkeit beeinträchtigen."
- Symbol/icon: driving pictogram
- Details: The Austrian entry was updated in August 2026. "If the supply is not restricted to pharmacies, this has to be
  declared appropriately."
- Source: European Commission, Guideline on the packaging information of medicinal products for human use authorised by the Union, Rev. 14.9 (update August 2026 for AT), Annex, pp. 14–15 – https://health.ec.europa.eu/document/download/1a633be0-01a7-41e4-850f-fdd3f191495b_en?filename=2018_packaging_guidelines_en_0.pdf#page=14
- Status: verified

### AT-bluebox-price – Price
- Requirement: "The price is not required and not wanted on the labelling."
- Applies to: outer ; all ; Rx/OTC
- Mandatory wording: –
- Symbol/icon: –
- Details: Same statement in the Commission guideline for CPs.
- Source: CMDh/258/2012 Rev. 28, October 2026, p. 2 – https://www.hma.eu/fileadmin/dateien/Human_Medicines/CMD_h_/procedural_guidance/Application_for_MA/CMDh_258_2012_Rev28_2026_10_clean_-_BlueBox_requirements.pdf#page=2 ; Commission guideline Rev. 14.9, p. 14 – https://health.ec.europa.eu/document/download/1a633be0-01a7-41e4-850f-fdd3f191495b_en?filename=2018_packaging_guidelines_en_0.pdf#page=14
- Status: verified

### AT-bluebox-reimbursement – Reimbursement
- Requirement: "The reimbursement conditions are not required and not wanted on the labelling."
- Applies to: outer ; all ; Rx/OTC
- Mandatory wording: –
- Symbol/icon: –
- Details: Same statement in the Commission guideline for CPs.
- Source: CMDh/258/2012 Rev. 28, October 2026, p. 2 – https://www.hma.eu/fileadmin/dateien/Human_Medicines/CMD_h_/procedural_guidance/Application_for_MA/CMDh_258_2012_Rev28_2026_10_clean_-_BlueBox_requirements.pdf#page=2 ; Commission guideline Rev. 14.9, p. 14 – https://health.ec.europa.eu/document/download/1a633be0-01a7-41e4-850f-fdd3f191495b_en?filename=2018_packaging_guidelines_en_0.pdf#page=14
- Status: verified

### AT-bluebox-legalstatus – Prescription / pharmacy status
- Requirement: Prescription-only products and pharmacy-only products must say so. Blue box: "rezept- und apothekenpflichtig" for
  prescription products, "apothekenpflichtig" for non-prescription products.
- Applies to: outer | inner ; all ; Rx/OTC
- Mandatory wording: "rezeptpflichtig" or "verschreibungspflichtig" ; "apothekenpflichtig" ; combined "rezept- und
  apothekenpflichtig" or "verschreibungs- und apothekenpflichtig". Radiopharmaceuticals: "Rezeptpflichtig. Abgabe nur an
  Inhaber einer Bewilligung für den Umgang mit radioaktiven Stoffen gemäß Strahlenschutzgesetz"
- Symbol/icon: –
- Details: Products not reserved to pharmacies carry a notice on retail sale; § 22 (2) KennV gives no fixed sentence and the
  blue box says it must be "declared appropriately". The KennV accepts "verschreibungspflichtig" as an equal alternative; the
  Blue-box document lists only the "rezept-" form, so use that one for new MRP/DCP packs.
- Source: CMDh/258/2012 Rev. 28, October 2026, p. 2 – https://www.hma.eu/fileadmin/dateien/Human_Medicines/CMD_h_/procedural_guidance/Application_for_MA/CMDh_258_2012_Rev28_2026_10_clean_-_BlueBox_requirements.pdf#page=2 ; KennV §§ 21, 22 – https://www.ris.bka.gv.at/GeltendeFassung.wxe?Abfrage=Bundesnormen&Gesetzesnummer=20005827
- Status: verified

### AT-bluebox-id-number – Z.Nr., batch, expiry, EAN
- Requirement: The marketing authorisation number is required on the label and in the PL. Expiry date as month and year. Batch
  number with prefix. EAN code accepted, not required.
- Applies to: outer | inner | PL ; NP/MRP/DCP (CP: EU number) ; Rx/OTC
- Mandatory wording: number: "Z. Nr." or "Zul. Nr." (registration: "R. Nr." or "Reg. Nr."), also "Z.-Nr." / "R.-Nr." ; expiry:
  "Verwendbar bis", "Verw. bis", "EXP" or "Exp." ; batch: "Charg. B", "Ch. B.", "Ch.-B", "Charg. Nr.", "Ch. Nr.", "Ch." or "Lot."
- Symbol/icon: –
- Details: Correction: "EXP"/"Exp." and "Lot." are allowed on all packs, not only on blisters and small containers. For EAN on
  serialised packs see AT-safety-features: AMVO asks to remove it.
- Source: CMDh/258/2012 Rev. 28, October 2026, pp. 2–3 – https://www.hma.eu/fileadmin/dateien/Human_Medicines/CMD_h_/procedural_guidance/Application_for_MA/CMDh_258_2012_Rev28_2026_10_clean_-_BlueBox_requirements.pdf#page=2 ; KennV §§ 15, 19, 20, 38 – https://www.ris.bka.gv.at/GeltendeFassung.wxe?Abfrage=Bundesnormen&Gesetzesnummer=20005827 ; GebrauchsinfoV § 30 – https://www.ris.bka.gv.at/GeltendeFassung.wxe?Abfrage=Bundesnormen&Gesetzesnummer=20005829
- Status: verified

### AT-bluebox-pzn – Austrian Pharmazentralnummer (PZN)
- Requirement: No rule in the KennV or the blue box asks for the PZN in print. For products with safety features the PZN is part
  of the product code (NTIN) and must be uploaded through the EU Hub as "National Code", for single- and multi-market packs.
- Applies to: outer ; all ; products requiring verification, including free samples
- Mandatory wording: –
- Symbol/icon: –
- Details: Seven digits: six identify the item, the seventh is the check digit. Issued by ARGE Pharma in the Fachverband der
  Chemischen Industrie Österreichs. Published in the "Warenverzeichnis" of the Österreichischer Apothekerverlag.
- Source: AMVO, Coding Rules for Austria, Version 5, 09/2026, pp. 5–7, 11 – https://www.amvs-medicines.at/media/ipdmnf0b/amvo_coding-rules_v5_en.pdf#page=5
- Status: verified

### AT-bluebox-localrep – MAH, distributor
- Requirement: Name and address of the MAH (with country if abroad). No Austrian rule asks for a local representative on the pack.
- Applies to: outer | inner (name) | PL ; NP/MRP/DCP ; Rx/OTC
- Mandatory wording: prefix "Zulassungsinhaber", "Registrierungsinhaber" or "Pharmazeutischer Unternehmer"
- Symbol/icon: –
- Details: Telephone, fax or e-mail address may be added on label and PL. MAH websites are not accepted, and a PO box alone is
  not sufficient (BASG style guide). A distributor in Austria is notified to BASG, alone or with a text-relevant variation;
  the annual flat fee covers it. The PL names MAH and
  manufacturer with address.
- Source: KennV § 18 – https://www.ris.bka.gv.at/GeltendeFassung.wxe?Abfrage=Bundesnormen&Gesetzesnummer=20005827 ; GebrauchsinfoV § 27 – https://www.ris.bka.gv.at/GeltendeFassung.wxe?Abfrage=Bundesnormen&Gesetzesnummer=20005829 ; BASG L_Z44 version 09, p. 3 – https://basg.gv.at/fileadmin/redakteure/01_Formulare_Listen/Z/L_Z44_Stilistische_Belange.pdf#page=3 ; BASG FAQ distributor – https://basg.gv.at/en/companies/marketing-authorisation-life-cycle/faq-marketing-authorisation-life-cycle/distributor-in-austria
- Status: verified

### AT-bluebox-traceability – Self-adhesive labels for blood products and vaccines
- Requirement: Products made from human blood or plasma (not if albumin is only a stabiliser) and vaccines may be supplied only
  with self-adhesive labels in the pack, one per unit or possible single dose, attached to the inner packaging.
- Applies to: inner ; all ; blood products and vaccines
- Mandatory wording: per label: product name, expiry with prefix, batch with prefix. Blue-box layout: "< Product name > /
  Verw. bis: / Ch.B.:"
- Symbol/icon: –
- Details: Capital letters at least 1.6 mm; material must stay legible and adhere to the documentation.
- Source: KennV §§ 50a–50c – https://www.ris.bka.gv.at/GeltendeFassung.wxe?Abfrage=Bundesnormen&Gesetzesnummer=20005827 ; CMDh/258/2012 Rev. 28, October 2026, p. 3 – https://www.hma.eu/fileadmin/dateien/Human_Medicines/CMD_h_/procedural_guidance/Application_for_MA/CMDh_258_2012_Rev28_2026_10_clean_-_BlueBox_requirements.pdf#page=3
- Status: verified

### AT-bluebox-other – Further label particulars of the KennV
- Requirement: § 4 INN up to three active substances; § 7 avoid decimals, write out "Mikrogramm", "Nanogramm" and "Million(en)";
  § 8 excipients with known effect, all excipients for injectables, topicals and eye products; § 11 (3) space for the prescribed
  dosage; § 12 child-safety notice; § 14 preparation notices; § 23 reference to the PL; § 44 bundles; § 47 dental; § 48 samples.
- Applies to: outer | inner ; NP/MRP/DCP ; Rx/OTC
- Mandatory wording: § 23: "Gebrauchsinformation beachten" or "Packungsbeilage beachten" ; § 14: "Die Zubereitung hat durch den
  Apotheker oder Arzt zu erfolgen" + "Gebrauchsfertig gemacht am/um:" + "Nach Zubereitung innerhalb von ...
  Stunden/Tagen/Monaten zu verwenden" ; § 44 inner pack: "Teil einer Bündelpackung, Einzelverkauf unzulässig", outer wrap:
  "Bündelpackung, Verkauf in Teilmengen unzulässig" ; § 47: "Dentalarzneimittel" ; § 48: "Unverkäufliches Ärztemuster"
- Symbol/icon: –
- Details: § 12 demands a notice to store "außerhalb der Reich- und Sichtweite von Kindern" but no fixed sentence; the German
  QRD template uses "Arzneimittel für Kinder unzugänglich aufbewahren." The sample text must not be removable. Additional
  useful information is allowed if it agrees with the PL (§ 40).
- Source: KennV §§ 4, 7, 8, 11, 12, 14, 23, 40, 44, 47, 48 – https://www.ris.bka.gv.at/GeltendeFassung.wxe?Abfrage=Bundesnormen&Gesetzesnummer=20005827 ; German MRP/DCP template v4.2 – https://www.ema.europa.eu/de/documents/template-form/mutual-recognition-decentralised-referral-product-information-template-version-42_de.docx
- Status: verified

### AT-bluebox-smallpacks – Blisters and small containers
- Requirement: Blister: name (§ 3), § 4 particulars, expiry, MAH name (short form possible), batch. Small containers up to 10 ml:
  name, INN, content, route/method of use, expiry, batch, short name of MAH.
- Applies to: blister | inner ; NP/MRP/DCP ; Rx/OTC
- Mandatory wording: prefixes may be left out on blisters if space is short
- Symbol/icon: –
- Details: The name must stay readable until the last unit is taken out. The pharmaceutical form may be left out on small
  containers if safe. Up to 20 ml can count as small by agreement with BASG in justified cases (§ 37 (2)).
- Source: KennV §§ 29, 30, 37, 38 – https://www.ris.bka.gv.at/GeltendeFassung.wxe?Abfrage=Bundesnormen&Gesetzesnummer=20005827 ; AMG § 17 (7), (8) – https://www.ris.bka.gv.at/GeltendeFassung.wxe?Abfrage=Bundesnormen&Gesetzesnummer=10010441
- Status: verified
