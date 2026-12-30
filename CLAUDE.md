# Bachatalingo: Hinweise für Claude

## Arbeitsweise
- Die App ist in Entwicklung, nur der Besitzer nutzt sie.
- Größere Änderungen nach grünen Tests direkt committen und pushen, auch nach `main`, ohne vorher zu fragen. Kein Force-Push.
- Ein Push auf `main` veröffentlicht die App über GitHub Pages (`.github/workflows/pages.yml`). Danach prüfen, ob der Deploy geklappt hat.

## Projekt
- Reines HTML, CSS und JavaScript (ES-Module), kein Build-Schritt, keine Abhängigkeiten. Aufbau und Erweiterung: siehe `README.md`.
- Oberfläche, Kommentare und Commit-Nachrichten sind auf Deutsch.
- Starten: `npm start` (Port 8000). Testen: `npm test`.
- Nach neuen oder gelöschten Dateien in `assets/`, `css/`, `data/` oder `js/`: `node tools/update_sw.js`.
- Songtexte und Musik sind urheberrechtlich geschützt und kommen nie ins Repo.
