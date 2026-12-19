# Croatia – blue box / national particulars on the pack

Built 2026-12-19. Section 1 and 2 are the two official EU documents, section 3 the national sources. Where they differ, see the note in section 3; a newer or stricter national rule goes first.

## 1. National, MRP and DCP products (CMDh, original text)
Source: CMDh/258/2012 Rev. 28, October 2026 – https://www.hma.eu/fileadmin/dateien/Human_Medicines/CMD_h_/procedural_guidance/Application_for_MA/CMDh_258_2012_Rev28_2026_10_clean_-_BlueBox_requirements.pdf (saved in `quellen/www.hma.eu/`). Extracted from the PDF: columns may run together and pictures are missing, so check tables and symbols in the PDF.
Status: verified

```text
[CMDh/258/2012 Rev. 28, October 2026, pages 10-11]
Croatia (HR)

Additional Requirements for the Labelling

Price

The price is accepted but not required on the labelling.

Reimbursement

The reimbursement conditions are accepted but not required on the labelling.

Legal Status

The legal status is required on the labelling:

Section / Explanation            Croatian text required on       English translation
                                 the labelling

For medicinal products subject   Lijek se izdaje na recept.      Medicinal product
to medical prescription                                          subject to medical
                                                                 prescription.

For medicinal products not       Lijek se izdaje bez recepta.    Medicinal product not
                                                                 subject to medical
subject to medical prescription                                  prescription.

Identification and Authenticity
The EAN code (bar code) is accepted but not required on the labelling.

Additional Requirements for the Package Leaflet

Legal Status

Above the heading "This leaflet was last revised in" the following requirements describing the legal status
for supply to the patient are to be stated under the title "Način i mjesto izdavanja lijeka" (English
translation: "Classification for supply"):

Section / Explanation            Croatian text required in       English translation
                                 the package leaflet

For medicinal products subject   Lijek se izdaje na recept, u    Medicinal product subject
to medical prescription          ljekarni.                       to medical prescription
supplied in pharmacy the                                         supplied in pharmacy.
following information is
required:

For medicinal products not       Lijek se izdaje bez recepta, u  Medicinal product not
subject to medical prescription  ljekarni.                       subject to medical
supplied in pharmacy the                                         prescription supplied in
following information is                                         pharmacy.
required:



For medicinal products not       Lijek se izdaje bez recepta, u  Medicinal product not
subject to medical prescription  ljekarni i specijaliziranim     subject to medical
supplied in pharmacy and         prodavaonicama za promet na     prescription supplied in
specialised retail stores the    malo lijekovima.                pharmacy and specialised
following information is                                         retail stores.
required:

Local representative

Below the heading "Marketing authorisation holder and manufacturer” the following information on local
representative (when appointed by marketing authorisation holder) is to be stated under the heading
"Predstavnik nositelja odobrenja za Republiku Hrvatsku" (English translation: "Representative of the
marketing authorisation holder for the Republic of Croatia"):

       name
       address
       telephone number
```

## 2. Centrally authorised products (Commission annex, "blue box")
Source: Guideline on the packaging information of medicinal products for human use authorised by the Union, Revision 14.9, August 2026, Annex – https://health.ec.europa.eu/document/download/1a633be0-01a7-41e4-850f-fdd3f191495b_en?filename=2018_packaging_guidelines_en_0.pdf
Status: verified (read in this source)

- **HR-bluebox-CP-1 Price:** not required.
- **HR-bluebox-CP-2 Reimbursement:** not required.
- **HR-bluebox-CP-3 Legal status:** "Lijek se izdaje na recept." | "Lijek se izdaje bez recepta."
- **HR-bluebox-CP-4 Identification:** EAN accepted, not required.

## 3. National rules from the authority and the law
Copied from `../laender/HR.md`; change the statement there, then run `node werkzeug/bluebox.mjs`.

### HR-bluebox-legalstatus-01 – Dispensing status on the outer pack and in the PL
- Requirement: The manner of dispensing is a mandatory outer-pack particular (ZOL Art. 92(1)(o)), printed in section 14 of the template. The PL must state manner **and place** of dispensing (Ordinance Art. 79(2)(1)).
- Applies to: outer, PL ; NP/MRP/DCP ; Rx/OTC
- Mandatory wording:
  - Outer pack: "Lijek se izdaje na recept." (dispensed on prescription) / "Lijek se izdaje bez recepta." (dispensed without prescription)
  - PL, heading "Način i mjesto izdavanja lijeka" (manner and place of dispensing): "Lijek se izdaje na recept, u ljekarni." (on prescription, in a pharmacy) / "Lijek se izdaje bez recepta, u ljekarni." (without prescription, in a pharmacy) / "Lijek se izdaje bez recepta, u ljekarni i specijaliziranim prodavaonicama za promet na malo lijekovima." (without prescription, in pharmacies and specialised medicines retail outlets)
- Symbol/icon: –
- Details: The design of a non-prescription pack must be clearly distinguishable from a prescription pack (HR-otc-01). A change of dispensing manner or place is a national change under Ordinance Art. 33/34, not an EU variation category.
- Source: ZOL Art. 92(1)(o); Ordinance Art. 79; National QRD v3.2, #page=23 (PL) and #page=30 (outer pack)
- Status: verified

### HR-bluebox-id-number-01 – Marketing authorisation number HR-H-…
- Requirement: The outer pack (or immediate pack if there is no outer pack) carries the **MA number for the packaging**, e.g. HR-H-716058219-01; SmPC section 8 carries the number without the pack suffix.
- Applies to: outer, SmPC ; NP/MRP/DCP ; Rx/OTC
- Mandatory wording: –
- Symbol/icon: –
- Details: Assigned by HALMED: HR = country, H = human medicine, 8 random digits + 1 check digit (ISO 7064, MOD 11,10), pack code 01–99. The number is not changed by variation, renewal or transfer (also ZOL Art. 38(2)); a deleted pack code is not reused. Template example: "HR-H-716058219-01 [30 tableta]".
- Source: HALMED "Marketing Authorisation Number" – https://www.halmed.hr/en/Lijekovi/Upute-za-podnositelje-zahtjeva/Broj-odobrenja-za-lijekove/ ; National QRD v3.2, #page=11, #page=29
- Status: verified

### HR-bluebox-price-01 – Price, reimbursement and barcode are optional
- Requirement: The labelling **may** also contain the price, the reimbursement entitlement and a barcode. There is no obligation.
- Applies to: outer, inner ; all ; Rx/OTC
- Mandatory wording: – (provision: "prijedlog vanjskog i unutarnjeg označavanja lijeka može sadržavati i sljedeće podatke: – cijenu lijeka – ostvarivanje prava na povrat sredstava za lijek", Ordinance Art. 80(2); "može" = may)
- Symbol/icon: –
- Details: **Contradiction:** HALMED's English translation of the Ordinance says these data "must" be included. The Croatian original says "može" (may); the original prevails. Since NN 28/20 the third item reads barcode "u skladu s propisima koji uređuju sigurnosne oznake lijekova i uputom Agencije" (in line with the safety-feature rules and the Agency's instruction) instead of "EAN kod". CMDh Rev. 28 (p. 10): price, reimbursement and EAN accepted, not required.
- Source: Ordinance Art. 80(2) as amended by NN 28/20 Art. 26; English translation – https://www.halmed.hr/fdsak3jnFsk1Kfa/zakoni/Ordinance-on-Granting-Marketing-Authorisations-for-Medicinal-Products_m-4-en.pdf
- Status: verified

### HR-bluebox-localrep-01 – Local representative: PL if appointed, outer pack optional
- Requirement: PL: name, address **and telephone number** of the MAH's representative for Croatia, if one is appointed (Ordinance Art. 79(2)(2)). Outer pack: optional, only if legibility of mandatory data is not affected; then print the sub-headings "Nositelj odobrenja:" and "Predstavnik nositelja odobrenja:" so that the two are distinguishable (template section 11.a).
- Applies to: PL, outer ; NP/MRP/DCP ; Rx/OTC
- Mandatory wording: PL: "Predstavnik nositelja odobrenja za Republiku Hrvatsku" (representative of the MAH for the Republic of Croatia)
- Symbol/icon: Logo of the representative optional; declare in the text as "<logo predstavnika nositelja odobrenja>"
- Details: Under the template an MAH not established in Croatia must name the representative. Fax and e-mail are optional; no website and no e-mail address that contains a website.
- Source: Ordinance Art. 79(2); National QRD v3.2, #page=23, #page=29
- Status: verified

### HR-bluebox-other-01 – Further items of the national labelling template
- Requirement: Space for the prescribed dose (ZOL Art. 92(1)(e)); warning to keep out of reach and sight of children (Art. 92(1)(f)); sections 16–18 for Braille and the unique identifier.
- Applies to: outer ; NP (QRD-aligned) ; Rx/OTC
- Mandatory wording: "Čuvati izvan pogleda i dohvata djece." (keep out of the sight and reach of children) ; "Sadrži 2D barkod s jedinstvenim identifikatorom." (2D barcode carrying the unique identifier included) ; not printed on the pack, text file only: "Prihvaćeno obrazloženje za nenavođenje Brailleovog pisma." (justification for not including Braille accepted)
- Symbol/icon: –
- Details: The empty space for the dose must be on one side of the outer pack.
- Source: ZOL Art. 92(1); National QRD v3.2, #page=28 to #page=30; Mock-up Instruction v1.3, Sec. 2.1 item 6, #page=5
- Status: verified
