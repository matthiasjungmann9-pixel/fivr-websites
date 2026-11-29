# FIVR. – Websites

Zwei getrennte, statische Seiten (reines HTML/CSS/JS, keine Build-Tools):

- `fivr-prelaunch/` – Warteliste mit Countdown (live ab 12.12.2026)
- `fivr-shop/` – Shop mit Hash-Routing, Warenkorb, Story, Lookbook (live ab 05.01.2027)

## Links (für Handy, iPad, zum Teilen)

- Pre-Launch: https://matthiasjungmann9-pixel.github.io/fivr-websites/fivr-prelaunch/
- Shop: https://matthiasjungmann9-pixel.github.io/fivr-websites/fivr-shop/
- Übersicht: https://matthiasjungmann9-pixel.github.io/fivr-websites/
- Repository (Code): https://github.com/matthiasjungmann9-pixel/fivr-websites

Die Links kommen von GitHub Pages. Jede Änderung im Repository ist nach ca. 1–2 Minuten automatisch live.

## Vom iPad aus bearbeiten

1. Im Browser (Safari) `github.com/matthiasjungmann9-pixel/fivr-websites` öffnen und anmelden.
2. Datei antippen, z. B. `fivr-shop/bilder.js`, dann oben rechts den **Stift** („Edit this file“).
3. Ändern, dann **„Commit changes…“** → **„Commit changes“**. Nach 1–2 Minuten ist es auf den Links oben live.
4. Neues Foto hochladen: in den Ordner `fivr-shop/img/` gehen, **„Add file“ → „Upload files“**, Foto wählen, committen. Dann in `bilder.js` mit Endung eintragen, z. B. `'img/mein-foto.jpg'`.
5. Mehrere Dateien bequem bearbeiten: im Repository auf der Tastatur **Punkt (.)** drücken bzw. `github.dev/matthiasjungmann9-pixel/fivr-websites` öffnen, das ist ein Editor im Browser.

Am PC: Änderungen im Ordner machen, dann im Terminal im Ordner `FIVR-Websites`:
`git add -A`, `git commit -m "Was geändert wurde"`, `git push`. Änderungen vom iPad holst du am PC vorher mit `git pull`.

## Lokal ansehen

Ordner `FIVR-Websites` in einem Terminal öffnen, `python -m http.server 5177` starten, dann
`http://127.0.0.1:5177/fivr-prelaunch/` bzw. `http://127.0.0.1:5177/fivr-shop/` aufrufen.

## Aufbau des Shops

Intro → **Startmenü** (Shop, Lookbook, Story, Drop 01) → je nach Auswahl:
- **Shop:** oben Model im Tracksuit mit Farbwahl, Größe und „Add to cart“, darunter alle Produkte einzeln mit Filtern
- **Lookbook**, **Story** (aufblühendes Kleeblatt), **Drop 01** (Editorial-Seite mit Farb-Szenen, Details, Voting, Newsletter)

## Bilder austauschen

Jede Seite hat eine eigene Datei **`bilder.js`**: `fivr-prelaunch/bilder.js` und `fivr-shop/bilder.js`.
Dort steht für jede Stelle der Seite, welches Foto erscheint, mit Erklärung auf Deutsch. Nur diese Datei ändern.

**Schnell, ohne Werkzeug:** Foto (jpg/png) z. B. nach `img/eigene/` hochladen und in `bilder.js` mit Endung eintragen:
`hero: 'img/eigene/mein-foto.jpg',`

**Optimiert (lädt am Handy schneller, empfohlen):**
1. Fotos in den Ordner `neue-bilder/` neben `bilder-konvertieren.ps1` legen.
2. Rechtsklick auf `bilder-konvertieren.ps1` → „Mit PowerShell ausführen“.
3. Das Skript zeigt den Namen zum Eintragen an, z. B. `'img/mein-foto'` (ohne Endung).
4. In `bilder.js` eintragen, dann die neuen Dateien aus `img/` und `bilder.js` auf Strato hochladen.

Auf Strato reicht es, die geänderte `bilder.js` (und neue Fotos) per FileZilla neu hochzuladen. Danach im Browser einmal neu laden (am Handy notfalls Cache leeren).

Ausnahme: das Vorschaubild für WhatsApp/Instagram-Links (`og:image` in `index.html`) und die Detail-Punkte bei „The Set“ (sind genau auf `black-plain` ausgerichtet).

## Was du anpassen musst

### Pre-Launch – ganz oben in `fivr-prelaunch/app.js`
| Konstante | Wofür |
|---|---|
| `DROP_DATE` | Countdown-Ziel. Steht auf `2027-01-05T18:00:00+01:00` (18:00 Berlin). |
| `SHOP_URL` | Wohin „Enter the shop“ nach Ablauf führt. |
| `FORM_ENDPOINT` | Formspree-URL für die Warteliste. Leer = Demo-Modus. |
| `FORM_MODE` | `'json'` für Formspree, `'form'` für klassische Formular-URLs. |
| `SOCIAL` | Instagram- und TikTok-Links. |
| `WAITLIST_COUNT` | Echte Anzahl auf der Liste, z. B. `412`. `null` = wird nicht angezeigt. |

### Shop – ganz oben in `fivr-shop/app.js`
| Konstante | Wofür |
|---|---|
| `PRICES`, `SET_SAVING` | Preise in Cent (8900 = 89 €). |
| `SHIPPING_COST`, `FREE_SHIPPING_FROM`, `RETURN_DAYS` | 4,99 €, gratis ab 150 €, 14 Tage. |
| `DELIVERY_TIME` | Lieferzeit, steht auf Platzhalter „2–4 working days“. |
| `SOCIAL` | Instagram- und TikTok-Links. |
| `NEWSLETTER_ENDPOINT` | Formspree-URL für den Newsletter. Leer = Demo. |
| `WITHDRAWAL_ENDPOINT` | Formspree-URL für die Online-Widerrufsfunktion. Leer = Demo. |
| `VOTE_ENDPOINT`, `VOTE_COUNTS`, `VOTE_MIN_RESULTS` | Voting. Prozentbalken erscheinen erst ab 25 echten Stimmen (keine Fake-Zahlen). |
| `CHECKOUT_MODE`, `SHOPIFY_STORE_DOMAIN`, `SHOPIFY_VARIANT_IDS` | Später Shopify: auf `'shopify'` stellen, Domain und Varianten-IDs eintragen. |

### In beiden Seiten
- `index.html`: `og:image` und `twitter:image` auf die volle Adresse setzen (z. B. `https://fivr-clothing.de/img/og.jpg`).
- Rechtstexte: alle `[Platzhalter]` ausfüllen. Pre-Launch: in `index.html` (Impressum, Datenschutz). Shop: im `LEGAL`-Objekt in `app.js`.
- Rechtstexte sind Muster. Vor dem Livegang rechtlich prüfen lassen.

## Formspree-Endpoint holen und auf Strato hochladen

1. Auf formspree.io kostenlos registrieren, „New Form“ anlegen, die URL `https://formspree.io/f/xxxxxxx` kopieren.
2. Die URL in `fivr-prelaunch/app.js` bei `FORM_ENDPOINT` eintragen (für den Shop zusätzlich bei `NEWSLETTER_ENDPOINT`). In Formspree die eigene Domain als erlaubte Domain eintragen.
3. Im Strato-Kundenbereich unter „Hosting“ die SFTP-Zugangsdaten nachsehen und mit FileZilla verbinden.
4. Bis 05.01.2027 den **Inhalt** von `fivr-prelaunch/` (index.html, styles.css, app.js, bilder.js, favicon.svg, img/, fonts/) ins Hauptverzeichnis der Domain hochladen.
5. Zum Drop den Inhalt von `fivr-shop/` hochladen (Prelaunch vorher in einen Unterordner verschieben), Seite am Handy testen.

Alternative zu Formspree: Brevo oder Mailchimp mit eigenem Formular-URL und `FORM_MODE = 'form'`. Deren Formulare erwarten aber eigene Feldnamen (z. B. `EMAIL`), die Feldnamen im `data`-Objekt in `app.js` müssen dann angepasst werden. Formspree funktioniert ohne Änderung.
