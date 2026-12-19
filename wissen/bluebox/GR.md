# Greece – blue box / national particulars on the pack

Built 2026-12-19. Section 1 and 2 are the two official EU documents, section 3 the national sources. Where they differ, see the note in section 3; a newer or stricter national rule goes first.

## 1. National, MRP and DCP products (CMDh, original text)
Source: CMDh/258/2012 Rev. 28, October 2026 – https://www.hma.eu/fileadmin/dateien/Human_Medicines/CMD_h_/procedural_guidance/Application_for_MA/CMDh_258_2012_Rev28_2026_10_clean_-_BlueBox_requirements.pdf (saved in `quellen/www.hma.eu/`). Extracted from the PDF: columns may run together and pictures are missing, so check tables and symbols in the PDF.
Status: verified

```text
[CMDh/258/2012 Rev. 28, October 2026, pages 28-29]
Greece (EL)

Additional Requirements for the Labelling

Price

The price is not required on the labelling.

Reimbursement

The reimbursement conditions are not required on the labelling.

Legal Status

If any of the sub-categories appear in the decision they are to be stated on the labelling.

Specific national provisions [defined by the National Organization for Medicines (EOF ) or by the Ministry
of Health and Welfare in compliance with SmPC requirements and concerning either medicinal products
subject to special medical prescription or medicinal products subject to restricted prescription] must
appear on the labelling.

For instance, medicinal products subject to special medical prescription (narcotics) must have a
letter/code assigned by the Ministry of Health and Welfare with special colour (red or green) according to
the assigned classification.

For medicinal products classified as narcotics according to Greek Law 3459/2006 as amended:

Section / Explanation         Greek text required on the English translation
                              labelling

Products belonging to List B  Β, χορηγείται µε ειδική            B, to be dispensed with special
must be mentioned in red      συνταγή Ναρκωτικών                 prescription for narcotics
letters

Products belonging to the     ΒΣ, χορηγείται µε συνταγή του ΒΣ, to be dispensed with
exceptions of list B must be
mentioned in green letters    Ν. 3459/2006                       prescription of Law 3459/2006

Products belonging to list Γ  Γ, χορηγείται µε ειδική συνταγή Γ, to be dispensed with special
must be mentioned in red
letters                       Ναρκωτικών                         prescription for narcotics

Products belonging to the     ΓΣ, χορηγείται µε συνταγή του ΓΣ, to be dispensed with
exceptions of list Γ must be
mentioned in green letters    Ν. 3459/2006                       prescription of Law 3459/2006

Products belonging to list Δ  Δ, χορηγείται µε συνταγή του       Δ, to be dispensed with prescription
must be mentioned in green    Ν. 3459/2006                       of Law 3459/2006
letters

For medicinal products restricted to hospital use:

Section / Explanation         Greek text required on the English translation
                              labelling



For medicinal products          Με περιορισμένη ιατρική  Medicinal product subject to
restricted to hospital use the  συνταγή : Μόνο για       restricted medical prescription:
following text must appear      νοσοκομειακή χρήση.      only for hospital use

In addition to the above-mentioned Blue Box requirements there may be other restrictions/provisions to
medicinal products according to current National Decisions.

Referring to medicinal products subject to restricted prescription, the relevant sub-categories should be
defined and adopted by EOF.

Identification and Authenticity

The authenticity sticker has been abolished and replaced by safety features which are also used for
reimbursement purposes. Non-prescription medicines bear the EOF code in barcode format on their outer
packaging.
```

## 2. Centrally authorised products (Commission annex, "blue box")
Source: Guideline on the packaging information of medicinal products for human use authorised by the Union, Revision 14.9, August 2026, Annex – https://health.ec.europa.eu/document/download/1a633be0-01a7-41e4-850f-fdd3f191495b_en?filename=2018_packaging_guidelines_en_0.pdf
Status: verified (read in this source)

- **GR-bluebox-CP-1 Price:** required on the label.
- **GR-bluebox-CP-2 Reimbursement:** not required.
- **GR-bluebox-CP-3 Legal status:** sub-categories in the decision must be stated. Narcotics: "Β, χορηγείται με ειδική συνταγή Ναρκωτικών" (red), "ΒΣ, χορηγείται με συνταγή του Ν.1729/87" (green), "Γ, χορηγείται με ειδική συνταγή Ναρκωτικών" (red), "ΓΣ, χορηγείται με συνταγή του Ν.1729/87" (green), "Δ, χορηγείται με συνταγή του Ν. 1729/87" (green). Hospital only: "μόνο για νοσοκομειακή χρήση".
- **GR-bluebox-CP-4 Identification:** EOF safety sticker 27 x 24 mm (company, year, sticker number; the company adds name, form, strength, code and retail price). Not for radiopharmaceuticals. Check against the safety-feature rules in the country file.

## 3. National rules from the authority and the law
Copied from `../laender/GR.md`; change the statement there, then run `node werkzeug/bluebox.mjs`.

### GR-bluebox-id-number – EOF unique code (National Medicine Identification Number)
- Requirement: EOF assigns every authorised medicine a unique code, the "Εθνικός Αριθμός Ταυτοποίησης Φαρμάκου" (National Medicine Identification Number in the sense of Art. 7(1)(c) Reg. (EU) 2016/161). Medicines **without** safety features carry it printed on the outer packaging in human-readable form (Law 1316/1983 Art. 2(7)(c)); non-prescription medicines (ΜΗ.ΣΥ.ΦΑ.) carry it human-readable **and** as a barcode (KYA 2013 Art. 77 ιστ). For medicines **with** safety features the MAH must link the EOF code to the unique identifier in the European and Greek repositories.
- Applies to: outer ; all ; Rx + OTC
- Mandatory wording: – (Greek terms: "Μοναδικός Κωδικός ΕΟΦ", "Εθνικός Αριθμός Ταυτοποίησης Φαρμάκου")
- Symbol/icon: Barcode type EAN-13, the variant shown as "EAN 13 short" in the annex. Structure: `280` + 9-digit EOF code + check digit (modulo 10). Size: not fixed; must be large enough to be scanned easily at the points of distribution and sale. No fixed position other than the outer packaging.
- Details: For products with safety features that are reimbursed, the code also serves as National Reimbursement Number ("Εθνικός Αριθμός Αποζημίωσης"). The barcode specification was written for the former authenticity tape; the circular recommends ("προτείνεται") following it for ΜΗ.ΣΥ.ΦΑ. For centrally authorised products the MAH requests the codes from EOF (see GR-text-changes-03).
- Source: CMDh/258/2012 Rev. 28, October 2026, p. 29 – https://www.hma.eu/fileadmin/dateien/Human_Medicines/CMD_h_/procedural_guidance/Application_for_MA/CMDh_258_2012_Rev28_2026_10_clean_-_BlueBox_requirements.pdf#page=29 ; Law 5173/2025 Art. 18(1) – https://ia37rg02wpsa01.blob.core.windows.net/fek/01/2025/20250100011.pdf#page=6 ; KYA 2025 Art. 3 – https://ia37rg02wpsa01.blob.core.windows.net/fek/02/2025/20250200407.pdf#page=3 ; EOF circular 30784, p. 3, 5 and annex "Παράρτημα για ΜΗΣΥΦΑ" (scanned image, read visually); GS1 Greece (same structure) – https://www.gs1greece.org/tomeis-efarmogis/ygeia/eof-simansi-eofosimou-gs1
- Status: verified

### GR-bluebox-price – Price no longer a mandatory particular
- Requirement: Since 09.02.2025 the price is no longer listed among the mandatory national particulars. The former Art. 82 of KYA 2013 required the price, the legal status, the recycling mark and the particulars of the authenticity tape; the version of Art. 82 in force since 09.02.2025 lists only the legal status and the recycling mark.
- Applies to: outer ; all ; Rx + OTC
- Mandatory wording: –
- Symbol/icon: –
- Details: The CMDh Blue-box document agrees: "The price is not required on the labelling." No EOF statement was found that comments on the deletion, and pricing decisions were not checked for a separate printing duty (see Open points).
- Source: CMDh/258/2012 Rev. 28, October 2026, p. 28 – https://www.hma.eu/fileadmin/dateien/Human_Medicines/CMD_h_/procedural_guidance/Application_for_MA/CMDh_258_2012_Rev28_2026_10_clean_-_BlueBox_requirements.pdf#page=28 ; KYA 2025, Art. 6 (new Art. 82) – https://ia37rg02wpsa01.blob.core.windows.net/fek/02/2025/20250200407.pdf#page=4 ; former text: KYA 2013, Art. 82 – https://www.eof.gr/wp-content/uploads/2025/07/ΦΕΚ-1049Β-2013.pdf#page=22
- Status: verified

### GR-bluebox-legalstatus – Legal status must be printed
- Requirement: The legal status for supply to the patient must appear on the labelling ("το νομικό καθεστώς χορήγησης στον ασθενή, σύμφωνα με το Μέρος VI").
- Applies to: labelling (outer) ; all ; Rx + OTC
- Mandatory wording: Hospital-only products: "Με περιορισμένη ιατρική συνταγή : Μόνο για νοσοκομειακή χρήση" (restricted prescription: only for hospital use). Narcotics: see GR-bluebox-legalstatus-02. For the other categories no phrase is prescribed. The categories in Art. 95 are: "φάρμακα που χορηγούνται με ιατρική συνταγή" (medicines on prescription); "φάρμακα για τα οποία δεν απαιτείται ιατρική συνταγή" (no prescription required); subcategories "με ιατρική συνταγή, ανανεώσιμη ή όχι" (renewable or not), "με ειδική ιατρική συνταγή" (special prescription), "με ιατρική συνταγή περιορισμένης χρήσης … (περιορισμένη ιατρική συνταγή)" (restricted prescription, specialised settings).
- Symbol/icon: –
- Details: CMDh: if a sub-category appears in the authorisation decision, it must be on the pack. EOF also approves the supply category "ΜΟΝΟ ΓΙΑ ΝΟΣΟΚΟΜΕΙΑΚΗ ΧΡΗΣΗ" (hospital use only), quoted in its e-leaflet call of June 2026. For centrally authorised products EOF grants the supply category (τρόπος διάθεσης) on request where needed.
- Source: CMDh/258/2012 Rev. 28, October 2026, p. 28–29 – https://www.hma.eu/fileadmin/dateien/Human_Medicines/CMD_h_/procedural_guidance/Application_for_MA/CMDh_258_2012_Rev28_2026_10_clean_-_BlueBox_requirements.pdf#page=28 ; KYA 2025 Art. 6 – https://ia37rg02wpsa01.blob.core.windows.net/fek/02/2025/20250200407.pdf#page=4 ; KYA 2013 Art. 95 – https://www.eof.gr/wp-content/uploads/2025/07/ΦΕΚ-1049Β-2013.pdf#page=25 ; EOF e-PIL call – https://www.eof.gr/wp-content/uploads/2026/06/Σχέδιο-Ανακοίνωσης-Πρόσκλησης-E-PIL.pdf#page=1
- Status: verified

### GR-bluebox-legalstatus-02 – Narcotics: class letter and phrase in red or green
- Requirement: Products classified as narcotics under Law 3459/2006 carry the class letter and phrase in the prescribed colour.
- Applies to: labelling ; narcotics ; all procedures
- Mandatory wording: 
  - List B, red: "Β, χορηγείται με ειδική συνταγή Ναρκωτικών" (dispensed with special narcotics prescription)
  - Exceptions of list B, green: "ΒΣ, χορηγείται με συνταγή του Ν. 3459/2006" (dispensed with prescription of Law 3459/2006)
  - List Γ, red: "Γ, χορηγείται με ειδική συνταγή Ναρκωτικών"
  - Exceptions of list Γ, green: "ΓΣ, χορηγείται με συνταγή του Ν. 3459/2006"
  - List Δ, green: "Δ, χορηγείται με συνταγή του Ν. 3459/2006"
- Symbol/icon: Coloured letters, red or green as listed. No size or position given.
- Details: CMDh adds that further national decisions may contain other restrictions. Whether a later law replaced Law 3459/2006 was not checked.
- Source: CMDh/258/2012 Rev. 28, October 2026, p. 28 – https://www.hma.eu/fileadmin/dateien/Human_Medicines/CMD_h_/procedural_guidance/Application_for_MA/CMDh_258_2012_Rev28_2026_10_clean_-_BlueBox_requirements.pdf#page=28
- Status: verified

### GR-bluebox-reimbursement – GR-bluebox-reimbursement
- Requirement: Reimbursement conditions are not required on the pack (CMDh). No separate reimbursement statement on the pack is listed in Art. 77 or 82 KYA 2013. Reimbursement matters for the pack because every medicine with at least one reimbursed indication must carry the safety features (see GR-safety-features-01).
- Applies to: outer ; all
- Mandatory wording: –
- Symbol/icon: –
- Details: –
- Source: CMDh/258/2012 Rev. 28, October 2026, p. 28 – https://www.hma.eu/fileadmin/dateien/Human_Medicines/CMD_h_/procedural_guidance/Application_for_MA/CMDh_258_2012_Rev28_2026_10_clean_-_BlueBox_requirements.pdf#page=28 ; KYA 2025, Art. 4 and 6 – https://ia37rg02wpsa01.blob.core.windows.net/fek/02/2025/20250200407.pdf#page=4
- Status: verified

### GR-bluebox-localrep – Local representative
- Requirement: Name and address of the MAH and, where applicable, of the representative appointed by the MAH must be on the outer packaging (Art. 77 ια); the leaflet names the representatives appointed for Greece (Art. 84(1) στ vi).
- Applies to: outer / PL ; all
- Mandatory wording: –
- Symbol/icon: –
- Details: A change of the local representative of a centrally authorised product is notified to EOF (fee EUR 50, see GR-text-changes-03).
- Source: KYA 2013, Art. 77, 84 – https://www.eof.gr/wp-content/uploads/2025/07/ΦΕΚ-1049Β-2013.pdf#page=22
- Status: verified

### GR-bluebox-other – Supply to hospitals and private clinics
- Requirement: Medicines supplied to hospitals, the State and other public-law entities carry the marking "ΚΡΑΤΙΚΟ ΕΙΔΟΣ" on the outer packaging; medicines supplied to private clinics with a licensed pharmacy carry "ΦΑΡΜΑΚΕΙΟ ΙΔ. ΚΛΙΝΙΚΗΣ", both in capital letters, applied by the supplier (MAH, local representative or wholesaler) – for clinics before the product enters the clinic.
- Applies to: outer ; all ; products supplied through these channels
- Mandatory wording: "ΚΡΑΤΙΚΟ ΕΙΔΟΣ" (state item) / "ΦΑΡΜΑΚΕΙΟ ΙΔ. ΚΛΙΝΙΚΗΣ" (private-clinic pharmacy)
- Symbol/icon: – (capital letters; no size, colour or position rule)
- Details: –
- Source: KYA 2025, Art. 3(2) (new Art. 77 ιζ) – https://ia37rg02wpsa01.blob.core.windows.net/fek/02/2025/20250200407.pdf#page=3 ; EOF circular 30784, p. 6
- Status: verified
