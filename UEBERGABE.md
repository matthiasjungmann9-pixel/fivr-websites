# FIVR. – Übergabe an einen neuen Claude-Account

Stand: 01.12.2026. Diese Datei fasst alles zusammen, was bisher an der Website gemacht und entschieden wurde.
Die festen Arbeitsregeln stehen in `CLAUDE.md`, die Bedienung für Menschen in `ANLEITUNG.md`.
**Keine Passwörter von Konten und keine API-Schlüssel in diese Datei schreiben** (das Repository ist öffentlich).

---

## 0. Neuer Account: Einrichtung

### Anweisung an Claude (im neuen Account)

Wenn der Nutzer sagt, dass er in einem **neuen Account** ist oder die **Einrichtung** machen will:
gib ihm **zuerst die Checkliste unten** aus, auf Deutsch, Schritt für Schritt, in einfachen Worten.
Geh die Schritte **einzeln** mit ihm durch (nach jedem Schritt kurz bestätigen lassen), prüfe selbst, was du prüfen kannst
(z. B. ob das Repository da ist, ob `python3 werkzeuge/brevo_liste.py` funktioniert), und mach dann mit Abschnitt 7 weiter.
Lass dir **nie** Schlüssel oder Passwörter in den Chat schreiben, sondern verweise auf die Einstellungen der Umgebung.

### Checkliste für den Nutzer

1. **Claude Code öffnen:** im neuen Account claude.ai/code (oder die Claude-App) öffnen.
2. **GitHub verbinden:** in den Einstellungen bei „Connectors“/„GitHub“ dein GitHub-Konto verbinden und die
   **Claude GitHub App** für das Repository `matthiasjungmann9-pixel/fivr-websites` erlauben.
3. **Umgebung anlegen:** neue Cloud-Umgebung, Name z. B. `fivr-websites`, Netzwerk „eingeschränkt“ mit diesen erlaubten Hosts:
   `fivr-clothing.com`, `ed8cd1ec.sibforms.com`, `api.brevo.com`. Repository `fivr-websites` hinzufügen.
4. **Brevo-Schlüssel:** in Brevo → oben rechts dein Name → „SMTP & API“ → Reiter „API-Schlüssel“ → neuen Schlüssel erstellen
   (beginnt mit `xkeysib-`). In der Umgebung unter **Network secrets** eintragen: Host `api.brevo.com`, Header **`api-key`**,
   **kein Präfix**, Wert = Schlüssel. Den alten Schlüssel danach in Brevo löschen.
5. **Neue Sitzung starten** in dieser Umgebung (Schlüssel gelten erst in neuen Sitzungen) und den Starttext unten senden.
6. **Bearbeitungsmodus** (fivr-clothing.com/bearbeiten/, Passwort `fivredit`): auf jedem Gerät einmal einen GitHub-Schlüssel
   eintragen (github.com/settings/personal-access-tokens → nur Repository `fivr-websites`, **Contents: Read and write**).
7. **Anmeldeliste neu einrichten lassen** (Claude macht das, Abschnitt 7) und den neuen Link an die zwei Prüfer geben.
8. **Im alten Account** die geplanten Aufgaben „FIVR Anmeldeliste“ und „FIVR Anmeldeliste tagsüber“ abschalten.
9. Optional für Hilfe per **Bildschirmsteuerung** (Brevo, STRATO): Claude-Desktop-App am PC, dort „Computer use“ einschalten,
   und die Chrome-Erweiterung „Claude in Chrome“ installieren.

**Codex:** In der Codex-Cloud-Umgebung `fivr-websites` das HTTP-Secret `BREVO_API_KEY`
nur für `api.brevo.com` hinterlegen. Erlaubte Domains sind `fivr-clothing.com`,
`api.brevo.com` und `ed8cd1ec.sibforms.com`. API-Schlüssel gehören niemals ins Repository.

### Starttext für den ersten Chat

```
Ich bin in einem neuen Claude-Account. Lies CLAUDE.md, ANLEITUNG.md und UEBERGABE.md im Repository fivr-websites.
Das ist meine Streetwear-Marke FIVR. Antworte auf Deutsch, kurz und ohne Fachchinesisch, ich arbeite oft vom iPad.
Gib mir zuerst die Einrichtungs-Checkliste aus UEBERGABE.md Abschnitt 0 und geh sie Schritt für Schritt mit mir durch.
```

---

## 1. Marke und Produkt

- **FIVR.** – Streetwear, Logo: Five Leaf Clover (5 Herz-Blätter, Original vom Stick auf dem Hoodie, Pfad `LEAF` in den `app.js`).
  Claim „SEDUCTIVE SUCCESS“. Instagram/TikTok: **@fivr.clothing**.
- **Drop 01:** Heavyweight Tracksuit (420 gsm) in Black, Navy, Burgundy, Grey.
  Set 89,99 € (Drop-01-Preis, danach 104,99 €), Zip Hoodie 44,99 €, Wide-Leg Pants 34,99 €, Beanie 19,99 € (gratis zu jedem Set in der Set-Farbe).
- Design: dunkel (#0e0e10), Off-White (#ecebe6), Gold (#c2a46b) nur als Akzent. Schriften Anton, Inter Tight, JetBrains Mono (lokal).
  Website-Texte Englisch, Rechtstexte und Einwilligungs-Häkchen Deutsch.

## 2. Wo was liegt

| Was | Wo |
|---|---|
| Code | GitHub `matthiasjungmann9-pixel/fivr-websites`, Branch **`main`** |
| Hosting | **GitHub Pages**, baut bei jedem Push auf `main` automatisch (`.github/workflows/pages.yml` → `python3 strato-paket-bauen.py --pages`) |
| Domain + E-Mail | **STRATO** (Paket SmartWebsite Basic, kein SFTP). DNS: A-Record 185.199.108.153, `www` CNAME `matthiasjungmann9-pixel.github.io`, MX unverändert |
| Postfach | support@fivr-clothing.com (bei STRATO) |
| E-Mail-Dienst | **Brevo** (Konto auf Deutsch eingestellt) |

**Adressen:**
- https://fivr-clothing.com/ – Coming soon (öffentlich)
- https://fivr-clothing.com/vorbestellung/ – Vorbestellung (vor dem 12.12. nur mit Passwort)
- https://fivr-clothing.com/intern/ – interne Übersicht: Shop-Vorschau, altes Design, Links (Passwort-Sperre)
- https://fivr-clothing.com/bearbeiten/ – Bearbeitungsmodus (Bilder, Texte, Preise)

**Einfache Passwort-Sperren** (stehen lesbar im Code, kein echter Schutz): Schloss auf Coming soon → Vorbestellung: `fivrtest`
(`PASSWORT` in `fivr-teaser/app.js`). Intern + Bearbeiten: `fivredit` (`intern-schutz.js`, `bearbeiten/editor.js`).
Der Bearbeitungsmodus braucht zusätzlich pro Gerät einen GitHub-Schlüssel (`github_pat_…`, Contents: Read and write).

## 3. Die drei Stufen

1. **Coming soon** (`fivr-teaser/`, online seit 01.12.2026): Logo-Animation, Countdown bis **12.12.2026 18:00 Uhr Berlin**,
   E-Mail-Anmeldung direkt darunter, oben links „PRE-LAUNCH 12.12.2026“, wischbare Sneak-Peek-Bilder, Instagram/TikTok.
   Nach dem Absenden: Danke-Animation (Kleeblatt setzt sich zusammen, goldener Ring), „Thank you.“, Hinweis auf Spam-Ordner.
2. **Vorbestellung** (`fivr-prelaunch/`, ab 12.12.2026): Teil, Farbe, Größe, Name, E-Mail, **ohne Bezahlen**, „Launch Price“ bleibt sichtbar.
   Countdown bis Shop-Start **05.01.2027 18:00**. Häkchen optional für Werbung und Kundenkonto (Konto kommt später über Shopify).
3. **Shop** (`fivr-shop/`): ab **05.01.2027 auf Shopify**. Bis dahin nur interne Vorschau unter `/intern/shop/` (Band „kein Verkauf“).

Altes Coming-soon-Design nur zum Vergleich unter `/intern/coming-soon/alt/`.

## 4. Technik in Kürze

- Reines HTML/CSS/JS, keine Frameworks, keine externen CDNs. Jede Seite eigenständig (eigene `img/`, `fonts/`).
- **Einstellungen** ganz oben in der jeweiligen `app.js` (Datum, Links, `FORM_ENDPOINT`, `FORM_MODE`, `BREVO_FELDER`).
- **Texte und Preise** in `texte.js`, **Bilder** in `bilder.js` der jeweiligen Seite. Beides auch im Bearbeitungsmodus änderbar.
  Der Bearbeitungsmodus schreibt direkt auf `main` → **vor dem Arbeiten immer `git pull`**.
- Build-Skript `strato-paket-bauen.py`: setzt die Seiten zusammen, hängt Versionsnummern an JS/CSS (gegen alten Zwischenspeicher
  auf Handys), baut `/intern/` mit Passwort-Sperre und noindex, schreibt robots.txt, sitemap.xml, CNAME.
- Vor dem Abschluss immer im Browser testen (Playwright), 320 px, 390 px, Desktop.

## 5. E-Mail-Anmeldung (Brevo)

- Formulare schicken direkt an Brevo (`FORM_MODE = 'brevo'`, `FORM_ENDPOINT` = sibforms-Adresse in den `app.js`).
  Liste **„Coming soon“ (#3)**, Liste **„Vorbestellung“ (#4)**.
- Felder Vorbestellung: `EMAIL`, `VORNAME`, `TEIL`, `FARBE`, `GROESSE`, `MARKETING`, `KONTO`. Coming soon: nur `EMAIL`.
- **Single-Opt-in** (Entscheidung des Betreibers am 30.11.2026, **trotz Hinweis auf das Abmahnrisiko** ohne Bestätigungslink):
  Häkchen + E-Mail = angemeldet, danach Begrüßungs-Mail „Welcome to FIVR.“ (Brevo-Standardvorlage) mit Abmeldelink.
  Datenschutzerklärung ist entsprechend angepasst.
- Brevo antwortet auf jede Formular-Sendung mit „success“ – ob es wirklich geklappt hat, sieht man nur in Brevo bzw. in der Anmeldeliste.
- **Offen:** Mails landen im **Spam** → Domain fivr-clothing.com in Brevo authentifizieren (Brevo-Code, DKIM, DMARC bei STRATO eintragen,
  MX und bestehenden SPF nicht anfassen). Eigene Begrüßungs-Mail im FIVR-Design gestalten.
- **Offen:** Feld `MARKETING` ins Brevo-Formular „Coming soon“ und Feld `QUELLE` in beide Formulare einbauen,
  danach in `BREVO_FELDER` ergänzen (`marketing: 'MARKETING'`, `quelle: 'QUELLE'`). Attribut `QUELLE` existiert in Brevo schon.
- Newsletter/Countdown-Mails: über Brevo „Kampagnen“. Plan: Claude gestaltet die Mail, zeigt sie zur Freigabe, verschickt erst nach OK.
  Drop-Mails an alle Angemeldeten, Angebote/Newsletter nur an MARKETING = Ja. Kostenlos 300 Mails/Tag.
- Vor dem 05.01.2027: Kontakte aus Brevo exportieren und in Shopify importieren (nur MARKETING = Ja für Werbung freigeben).

## 6. QR-Code

- `werkzeuge/qr/fivr-qr.png` (2048 px, Druck) und `.svg`, Design: runde Punkte, abgerundete Ecken, Kleeblatt in der Mitte.
  Führt zu `https://fivr-clothing.com/?von=qr`. Neu bauen: `python3 werkzeuge/qr/qr_bauen.py URL ZIEL.svg` (braucht `pip install segno`).
- Die Seiten schicken `?von=` nur bei der Anmeldung mit (Konstante `QUELLE`). **Kein Besucherzähler, kein Tracking.**
  Wer nur scannt ohne sich anzumelden, wird nicht erfasst (dafür bräuchte es Tracking + Datenschutz-Erweiterung).

## 7. Anmeldeliste (muss im neuen Account neu eingerichtet werden)

- Bisher: Artifact „FIVR. Anmeldungen“ im **alten** Account, per Link geteilt, weil zwei Personen die Anmeldungen prüfen.
  Artifacts und geplante Aufgaben gehören zum Account → im neuen Account **neu anlegen**:
  1. `python3 werkzeuge/brevo_liste.py <scratchpad>/data.json` (holt beide Listen über die Brevo-API).
  2. `werkzeuge/anmeldungen/index.html` als Artifact veröffentlichen, `data.json` als Datei daneben.
  3. Geplante Aufgaben: täglich 7:42 Uhr mit Push, tagsüber 9–23 Uhr alle 2 Stunden ohne Push.
- **Echte Kontaktdaten nie ins Repository** (öffentlich). `werkzeuge/anmeldungen/beispiel.json` enthält nur Beispieldaten.
- Im alten Account die zwei geplanten Aufgaben „FIVR Anmeldeliste“ und „FIVR Anmeldeliste tagsüber“ abschalten, wenn der neue läuft.

## 8. Rechtliches (Stand und Entscheidungen)

- Impressum/Datenschutz ausgefüllt: Amir Sultani, FIVR. Clothing, Professor-Rippel-Straße 59, 55765 Birkenfeld,
  support@fivr-clothing.com, +49 1556 2121502. Hoster GitHub Pages, Domain/E-Mail STRATO, E-Mail-Dienst Brevo.
  Die Datenschutzerklärung ist auf Coming soon, altem Design und Vorbestellung **identisch** (immer alle drei ändern).
- Betreiber bis 05.01.2027 allein Amir Sultani. **Kleinunternehmer** (§ 19 UStG): „Kein Ausweis der Umsatzsteuer“.
- Speicherdauer: ohne Werbe-Einwilligung bis 3 Monate nach Shop-Start (05.04.2027). Vorbestellungen werden an Shopify übergeben.
- Keine Cookies, kein Tracking (sonst Cookie-Banner nötig). Keine Fake-Zahlen, keine erfundenen Streichpreise.
- Aufsichtsbehörde: LfDI Rheinland-Pfalz.
- **Offen:** AVV mit STRATO und Brevo im Kundenkonto abschließen. Anmeldeliste wird von Claude (Anthropic) verarbeitet und von
  zwei Personen eingesehen → in Datenschutzerklärung/Vertraulichkeit klären. „Launch Price“ (UWG) prüfen lassen.
  Shop-Rechtstexte (AGB, Widerruf, Versand) vor dem Shop-Start professionell erstellen lassen. Alle Texte sind Muster → Fachleute prüfen lassen.

## 9. Bekannte Stolpersteine

- **GitHub Pages bricht manchmal ab** („Deployment failed, try again later“) → Lauf neu starten, dann klappt es.
- Handy zeigt alte Version → neu laden / privater Tab; über Instagram/Linktree geöffnete Browser speichern hartnäckig.
- Chrome übersetzt die Seite automatisch ins Deutsche → bei sich selbst „Original anzeigen“; „FIVR.“ ist vom Übersetzen ausgenommen.
- Brevo-API: Schlüssel muss im Header **`api-key`** stehen (nicht „Authorization“).
- Bearbeitungsmodus „Der Schlüssel darf nicht schreiben“ → GitHub-Schlüssel braucht **Contents: Read and write**.

## 10. Offene Aufgaben (Reihenfolge)

1. Domain in Brevo authentifizieren (gegen Spam).
2. Felder `MARKETING` (Coming soon) und `QUELLE` (beide) in Brevo-Formulare, dann in `BREVO_FELDER` einschalten.
3. Eigene Begrüßungs-Mail und erste Countdown-Mail gestalten (Freigabe vor Versand).
4. Anmeldeliste im neuen Account neu einrichten (Abschnitt 7).
5. AVV STRATO + Brevo, Rechtstexte prüfen lassen.
6. Bis 05.01.2027: Shopify einrichten, Shop-Rechtstexte, Kontakte/Vorbestellungen übertragen, Shop-Vorschau öffentlich machen.
