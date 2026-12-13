# FIVR. Bildarchiv

- `originale/` – alle Bilder, die der Betreiber im Claude-Chat geschickt hat (Nummer = Reihenfolge).
  3–9: erste Referenzen (Flatlay, Kleeblatt-Nahaufnahme, Produktbögen, Tiefgarage, Bushaltestelle).
  10–16: aktuelle Colorways (Burgundy, Grey, Black, Navy), Kleeblatt-Vorlagen, Beanie.
  17–72: KI-Bilder aus Photoroom (Models, Flatlays je Farbe, Beanies, Kampagnen).
- `vorlagen/` – daraus geschnittene Einzelansichten, umgefärbte Beanies, komplette Tracksuits (mit/ohne Beanie).

Prüfregel: Von vorne sitzt das Kleeblatt links im Bild (rechtes Bein), FIVR. rechts, nur EIN Kleeblatt auf der Hose.
Hinten muss „SEDUCTIVE SUCCESS“ stehen (bisher nur bei Grey korrekt).
Wird nicht auf der Website veröffentlicht (nicht im Pages-Build).
- `szenen/` – Photoroom-Szenen (Tiefgarage, nasse Straße, Studio mit Beanie) aus den Vorlagen, 1200×1500, 12.12.2026.
- `gemini-2026-12/` – neue Gemini-Bilder vom 13.12.2026 (aus „Fivr (1).zip“, 1752×2336, weißer Hintergrund):
  - `plain/navy|grey|black|burgundy/` – Plain-Produktbilder der vier Drop-01-Farben (Hoodie, Hose, Beanie, Sets, Details).
  - `hintergruende/` – 14 leere Locations (Studio, Beton, Straßen, Halle, Dach) für Modelbilder.
  - `neue-colorways/` – Hellblau, Grün, Sand, Braun (noch nicht verwendet).
  - `PROMPTS-MODELBILDER.md` – Prompts für neue Modelbilder; fertige Bilder kommen nach `models/<farbe>/`.
