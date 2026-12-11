# FIVR. – Regeln für Codex

Diese Datei liest Codex bei jeder neuen Aufgabe automatisch.

## Zuerst lesen

Die eigentlichen Projektregeln stehen in `CLAUDE.md` und gelten für Codex genauso.
Lies vor dem Arbeiten `CLAUDE.md`, dazu bei Bedarf `ANLEITUNG.md` (Bedienung) und `UEBERGABE.md` (Gesamtstand).
Passe diese Dateien mit an, wenn sich Dateinamen, Konstanten oder Abläufe ändern.

## Zusammenarbeit mit Claude

- Der Betreiber arbeitet **parallel** mit Codex und mit Claude an diesem Repository, je nachdem, wen er gerade fragt.
  Codex ersetzt Claude nicht.
- Vor jeder Änderung den neuesten Stand von `main` holen. Claude und der Bild-Editor (`bearbeiten/`)
  schreiben ebenfalls direkt auf `main`.
- Keine geplanten oder wiederkehrenden Aufgaben anlegen und bestehende (z. B. die Claude-Aufgaben
  „FIVR Anmeldeliste“) nicht abschalten oder ersetzen.
- Nur die Dateien ändern, die für die Aufgabe nötig sind.

## Veröffentlichen

- Jede Änderung auf `main` ist nach 1–2 Minuten auf https://fivr-clothing.com/ live
  (`.github/workflows/pages.yml`). Vorher den Build `python3 strato-paket-bauen.py --pages` und die
  Browserprüfung laufen lassen.
- In der Codex-Cloud scheitert `git push` aus der Shell (HTTP 403); Änderungen über den GitHub-Connector
  auf `main` bringen.

## Schlüssel und Daten

- Schlüssel und Passwörter gehören nie ins Repository und nie in den Chat.
- Der Brevo-Schlüssel steht in der Codex-Umgebung `fivr-websites` als HTTP-Secret `BREVO_API_KEY`
  (nur für `api.brevo.com`). Internet ist nur für `fivr-clothing.com`, `api.brevo.com` und
  `ed8cd1ec.sibforms.com` freigegeben.
- Anmeldelisten enthalten personenbezogene Daten und werden nie ins Repository geschrieben.
