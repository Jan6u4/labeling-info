# Sweden – blue box / national particulars on the pack

Built 2026-12-19. Section 1 and 2 are the two official EU documents, section 3 the national sources. Where they differ, see the note in section 3; a newer or stricter national rule goes first.

## 1. National, MRP and DCP products (CMDh, original text)
Source: CMDh/258/2012 Rev. 28, October 2026 – https://www.hma.eu/fileadmin/dateien/Human_Medicines/CMD_h_/procedural_guidance/Application_for_MA/CMDh_258_2012_Rev28_2026_10_clean_-_BlueBox_requirements.pdf (saved in `quellen/www.hma.eu/`). Extracted from the PDF: columns may run together and pictures are missing, so check tables and symbols in the PDF.
Status: verified

```text
[CMDh/258/2012 Rev. 28, October 2026, pages 64-65]
Sweden (SE)

Additional Requirements for the Labelling

Price
There is no requirement for the price to appear on the labelling.
Reimbursement
There are no reimbursement conditions to appear on the labelling.
Legal Status
The legal status is accepted but not required on the labelling.
Identification and Authenticity
The Nordic number is required on the outer labelling of all medicinal products, except
radiopharmaceuticals and homeopathic medicinal products. It is written as “Vnr XX XX XX”.
The EAN code (bar code) is accepted but not required on the labelling.

Additional Requirements for the Package Leaflet

The following text should appear in the Package Leaflet. For readability reasons we suggest that the text
below should appear in separate paragraphs under the adequate headings.

Section / Explanation        Swedish text required in the         English translation
                             package leaflet

For products which may       Du är själv ansvarig för att         You alone are responsible to
reduce the ability to drive  bedöma om du är i kondition att      decide if you are in a fit condition
or operate machines the      framföra motorfordon eller utföra    to drive a motor vehicle or
following text should be     arbeten som kräver skärpt            perform other tasks that demand
included under the           uppmärksamhet. En av faktorerna      increased concentration. Because
heading “Driving and using   som kan påverka din förmåga i        of their effects or undesirable
machines”                    dessa avseenden är användning av     effects, one of the factors that
                             läkemedel på grund av deras          can reduce your ability to do
                             effekter och/eller biverkningar.     these things safely is your use of
                             Beskrivning av dessa effekter och    medicines. Descriptions of these
                             biverkningar finns i andra avsnitt.  effects can be found in other
                             Läs därför all information i denna   sections.
                             bipacksedel för vägledning.
                             Diskutera med din läkare eller       Read all the information in this
                             apotekspersonal om du är osäker.     leaflet for guidance.

                                                                  Discuss with your doctor, nurse
                                                                  or pharmacist if you are unsure
                                                                  about anything.

Under the heading “If you    Om du fått i dig för stor mängd      If you have taken more X than
take more X than you         läkemedel eller om t.ex. ett barn    you should, or if children have
should”                      fått i sig läkemedlet av misstag     been taking medicine by
                             kontakta omedelbart läkare,          accident, please contact your



                         sjukhus eller                    doctor, the hospital or
                         Giftinformationscentralen (tel.  Giftinformationscentralen (tel.
                         112) för bedömning av risken     112) immediately to get an
                         samt rådgivning.                 opinion of the risk and advice on
                                                          action to be taken.

Additional requirements regarding OTC for the Package Leaflet and Labelling

As the legal status may differ between MS there is a need for the possibility to make additional
amendments as adequate for the legal status.
```

## 2. Centrally authorised products (Commission annex, "blue box")
Source: Guideline on the packaging information of medicinal products for human use authorised by the Union, Revision 14.9, August 2026, Annex – https://health.ec.europa.eu/document/download/1a633be0-01a7-41e4-850f-fdd3f191495b_en?filename=2018_packaging_guidelines_en_0.pdf
Status: verified (read in this source)

- **SE-bluebox-CP-1 Identification:** Nordic number "Vnr XX XX XX" required, except radiopharmaceuticals and herbal medicines. Bar code or 2D code accepted.

## 3. National rules from the authority and the law
Copied from `../laender/SE.md`; change the statement there, then run `node werkzeug/bluebox.mjs`.

### SE-bluebox-price – Price
- Requirement: Not required.
- Applies to: outer ; all ; Rx/OTC
- Mandatory wording: –
- Symbol/icon: –
- Details: The list of particulars in 3 § has no price. CMDh Blue box Rev. 28 p. 64 says the same (verified in the PDF).
- Source: Guideline – labelling, 3 §
- Status: verified

### SE-bluebox-reimbursement – Reimbursement
- Requirement: Not required.
- Applies to: outer ; all ; Rx/OTC
- Mandatory wording: –
- Symbol/icon: –
- Details: As for price.
- Source: Guideline – labelling, 3 §
- Status: verified

### SE-bluebox-legalstatus – Legal status
- Requirement: Non-prescription products must carry "Receptfritt läkemedel". No wording is required for prescription products.
- Applies to: outer (or immediate if no carton), labelling text ; NP/MRP/DCP/CP ; OTC
- Mandatory wording: "Receptfritt läkemedel" (Non-prescription medicinal product)
- Symbol/icon: –
- Details: CMDh Rev. 28 (p. 64) says "accepted but not required"; the Swedish regulation is stricter for OTC: follow it. Also: "Naturläkemedel" on the front of natural remedies (3 § 18); "Endast för medicinskt bruk" (For medicinal use only) on medical gas containers (3 § 19).
- Source: Guideline – labelling, 3 § 17–19
- Status: verified

### SE-bluebox-id-number – Nordic article number (Vnr)
- Requirement: Vnr is mandatory on the outer pack, on the front in the top right corner, next to the product name.
- Applies to: outer (inner if no carton) ; all ; Rx/OTC
- Mandatory wording: "Vnr XX XX XX" (digits in pairs)
- Symbol/icon: –
- Details: Also on the immediate pack for products prepared before use, e.g. cytostatics. Multipacks: outer pack only; a number on an inner pack must be different. If not yet assigned, the mock-up may show "Vnr xx xx xx". CMDh: radiopharmaceuticals and homeopathics exempt; EAN optional (verified in the PDF).
- Source: Guideline – labelling, 3 § 15 ; Pack page
- Status: verified

### SE-bluebox-ma-number – MA number, batch and expiry terms
- Requirement: Fixed Swedish terms come before these particulars.
- Applies to: outer, inner ; all ; Rx/OTC
- Mandatory wording: "MTnr:" (marketing authorisation number) ; "Sats", "Batch" or "Lot" (batch) ; "Utg.dat." or "EXP" (expiry)
- Symbol/icon: –
- Details: Month with two digits or letters, year with four digits. Batch and expiry stand together. The labelling text must say which term is printed and the mock-up where.
- Source: Guideline – labelling, 3 § 9, 13, 14
- Status: verified

### SE-bluebox-localrep – Local representative
- Requirement: Optional. If shown: name and address on the outer pack, but not in the labelling text file; the company must be registered as local representative with the MPA.
- Applies to: outer, PL ; all ; Rx/OTC
- Mandatory wording: "Lokal företrädare" (Local representative) ; or "Information lämnas av" (Information provided by) for a company that only gives information
- Symbol/icon: Logo allowed only together with name and address
- Details: Minimum address: name, city, country. Web addresses are not accepted; e-mail addresses are.
- Source: Guideline – labelling, 3 § 12 ; Guideline – leaflet, 17 §
- Status: verified

### SE-bluebox-other – Pharmacy label space and front layout
- Requirement: Leave an empty space for the pharmacy label. Name, strength, form, active substance, pack size and Vnr must be in one field of view on the front.
- Applies to: outer ; all ; Rx/OTC
- Mandatory wording: –
- Symbol/icon: –
- Details: Pack size top left, Vnr top right. Name and strength in the same font and size, active substance half that size. Different strengths need clearly different colours. Total content of injections as "5 ml = 50 mg", not "50 mg/5 ml".
- Source: Guideline – labelling, 3 § 1, 3, 16 and 12 §
- Status: verified
