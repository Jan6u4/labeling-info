# Labeling-Info (EU)

Orientierungshilfe zu nationalen Angaben auf Packung und Packungsbeilage (EU/EWR, CH, UK).
Maßgeblich sind immer die Originalquellen.

Die Website (Oberfläche auf Englisch, Länder als Kürzel) ist eine statische Seite (HTML, CSS, JavaScript) ohne Server und ohne Anmeldung.
Sie läuft über GitHub Pages direkt aus diesem Repository.

## Ansichten

- **Settings** – Verfahren (NP, MRP, DCP; CP folgt), Bereiche (SmPC, PL, inner/outer packaging), Länder und Abgabestatus je Land
- **Results** – Checkliste je Land mit Häkchen, Quelle (Link) und Stand; CSV-Export, Drucken/PDF
- **Comparison** – Angaben × Länder, Filter „nur Unterschiede“
- **Multipack** – Packungsgruppen (z. B. Nordics): was einmal für alle, was je Land
- **Countries** – Profil je Land (Seite) oder Themen-Tabelle
- **News**, **General** – Neuigkeiten und Rechtsgrundlagen mit Quellen
- **Maintenance** – Datenstand je Land, offene Punkte, lange nicht geprüfte Angaben

## Arbeitsstand

Das Tool fragt keine produktbezogenen Daten ab und speichert nichts im Browser.
Der Arbeitsstand (Verfahren, Bereiche, Länder, Abgabestatus, Packungsgruppen, Häkchen, Datenstand)
wird mit **Save** als JSON-Datei gesichert und mit **Open** wieder geladen.
Beim Öffnen gleicht das Tool den Datenstand je Land ab und markiert geänderte Angaben.

## Ordner

- `index.html`, `assets/` – die Website (Schriften Inter und Space Grotesk lokal, SIL Open Font License)
- `daten/` – Länderdaten (eine Datei je Land), News und allgemeine Informationen
- `schema/` – Beschreibung der Dateiformate (JSON Schema)
- `beispiele/` – Beispiel einer Arbeitsstand-Datei
- `docs/datenformat.md` – Erklärung des Datenformats

## Lokal ansehen

Die Seite lädt die Daten per `fetch`, deshalb funktioniert sie nicht als Doppelklick auf `index.html`.
Lokal z. B. mit `python -m http.server` im Repository-Ordner starten und `http://localhost:8000` öffnen.
