# Datenformat

Alle Daten sind JSON-Dateien. Die genauen Regeln stehen in `schema/`.

## Länderdaten – eine Datei je Land

- `daten/laender.json`: Übersicht aller Länder (Code, Name, Region, Gruppe, Datei, zuletzt aktualisiert).
- `daten/laender/XX.json`: Daten eines Landes mit eigenem Datenstand (`kennung`, `zuletzt_aktualisiert`).
  Eine Änderung an einem Land betrifft nur dessen Datei.

Jede **Angabe** hat eine feste `id` (z. B. `NO-vnr`), die nie geändert wird. Wichtige Felder:

| Feld | Bedeutung |
|---|---|
| `thema`, `angabe`, `bereich` | Worum geht es und wo steht es: `smpc` (SmPC), `packungsbeilage` (PL), `primaerpackmittel` (inner packaging), `aeussere_umhuellung` (outer packaging), `prozess` (Verfahren, Mock-ups, Einreichung) |
| `anforderung` | `pflicht` · `nicht_gefordert` · `nicht_erwuenscht` · `siehe_text` (aus der Wissensbasis übernommen, Einstufung steht im Text) |
| `kategorie` | `eu_standard` · `nationale_vorgabe` · `besonderheit` · `offen` |
| `verfahren`, `abgabestatus` | Wofür die Angabe gilt (`NP`, `MRP`, `DCP`, `CP` bzw. `rx`, `otc`); `null` = gilt immer |
| `multipack` | `einmal_fuer_alle` oder `je_land` (für Mehrländerpackungen) |
| `kurz`, `details`, `textvorgabe`, `symbol` | Inhalt; `symbol` = gefordertes Symbol/Piktogramm mit Gestaltungsregeln |
| `weitere_links`, `link_abgeleitet` | Weitere Quellenlinks; `link_abgeleitet: true` = Link stammt aus der Quellenliste der Länderdatei (Kurzname), nicht direkt von der Angabe |
| `herkunft` | `legislation` · `authority_guidance` · `authority_notice` · `experience` |
| `quelle`, `stand`, `zuletzt_geprueft` | Beleg |
| `geaendert_am` | Datum der letzten inhaltlichen Änderung (für den Abgleich beim Öffnen eines Arbeitsstands) |
| `status` | `belegt` · `zu_pruefen` · `platzhalter` |

## News

`daten/news.json`: Einträge mit Datum, Land, Behörde, Thema, Titel, Kurzfassung, Herkunft,
Inkrafttreten, Übergangsfrist, Quelle und Verweis auf Angaben im Lexikon (`lexikon_ids`).

## Arbeitsstand-Datei

Wird nur lokal gespeichert (z. B. SharePoint/OneDrive), nie im Repo. Enthält bewusst **keine
fallbezogenen Angaben** (keine Bezeichnung, keine Notizen), nur: Verfahren, Bereiche (SmPC, PL, inner/outer packaging),
Länder mit Abgabestatus und Datenstand-Kennung, Packungsgruppen und die IDs der abgehakten Angaben.
Beispiel: `beispiele/arbeitsstand.beispiel.json`.

Beim Öffnen vergleicht das Tool je Land die gespeicherte Kennung mit dem aktuellen Datenstand
und markiert abgehakte Angaben, die sich seitdem geändert haben.

## Wissensbasis und Erzeugung der Daten

Die Inhalte stehen als Markdown in `wissen/` (Englisch, Pflichttexte im Originalwortlaut):

- `wissen/laender/XX.md`: alle Angaben eines Landes, je Angabe ein Block `### ID – Titel` mit Requirement, Applies to,
  Mandatory wording, Symbol/icon, Details, Source, Status; dazu „Authority updates“, „Sources“, „Open points“.
- `wissen/bluebox/XX.md`: Blue Box je Land (CMDh Rev. 28 neben nationalen Quellen).
- `wissen/*.md`: Übersichten (was kommt in welchen Text, Textänderungen einreichen, EU-Rahmen, Updates, Symbole, Pflege, Status).

`python3 werkzeug/build_daten.py` erzeugt daraus `daten/laender/XX.json`, `daten/laender.json` und `daten/news.json`
(News = „Authority updates“ der Länderdateien). Die JSON-Dateien nicht von Hand ändern, sondern die Markdown-Datei
ändern und das Skript neu laufen lassen. Status `verified` wird zu `belegt`, alles andere zu `zu_pruefen`.
Die Ansicht „Guides“ der Website zeigt die Markdown-Dateien direkt an.

## Allgemeine Informationen

`daten/allgemein.json`: Abschnitte für die Ansicht „Allgemeines“ (Rechtsgrundlagen, Leitlinien) mit
Titel, Kurzfassung, Stichpunkten, Herkunft, Quelle (mit Link), Stand und Prüfstatus.
