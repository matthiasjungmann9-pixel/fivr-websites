# FIVR. – Websites

Drei Stufen, jede ist eine eigene statische Seite (reines HTML/CSS/JS, keine Build-Tools):

1. `fivr-teaser/` – **Coming soon** (ab 01.12.2026): schlicht auf dunklem Hintergrund, animiertes Logo, Countdown bis 12.12.2026 18:00 Uhr und direkt darunter die E-Mail-Anmeldung (Erinnerung, optional Angebote). Beim Runterscrollen fliegen die Sneak-Peek-Bilder ein, dann Instagram/TikTok. Passwort über das Schloss oben rechts oder unten im Footer.
2. `fivr-prelaunch/` – **Vorbestellung** (ab 12.12.2026): Teil (Set/Hoodie/Hose), Farbe und Größe wählen, unverbindlich und ohne Bezahlen. Optional: E-Mails zu Drops/Angeboten und Kundenkonto (Einladung zum Shop-Start). Countdown bis zur Shop-Eröffnung.
3. `fivr-shop/` – **Shop** (später, auf Shopify): mit Preisen und Bezahlung.

Die Seiten schalten sich nach Datum selbst um:
- Teaser: nach Ablauf des Countdowns erscheint „Drop 01 is open – Enter“ und Besucher werden zur Vorbestellung geschickt.
- Vorbestellung: vor dem 12.12. landet man automatisch auf dem Teaser. **Vorher reinkommen:** auf der Coming-soon-Seite unten „Enter with password“ antippen und das Passwort eingeben (`PASSWORT` in `fivr-teaser/app.js`). Das Gerät merkt sich den Zugang.

## Links (für Handy, iPad, zum Teilen)

- Coming soon: https://matthiasjungmann9-pixel.github.io/fivr-websites/fivr-teaser/
- Coming soon, altes Design: https://matthiasjungmann9-pixel.github.io/fivr-websites/fivr-teaser/alt/ (nur zum Vergleich über die Übersicht erreichbar; ein Umschalter auf der Seite lässt sich mit `DESIGN_UMSCHALTER = true` in `fivr-teaser/app.js` und `fivr-teaser/alt/app.js` einblenden)
- Vorbestellung: https://matthiasjungmann9-pixel.github.io/fivr-websites/fivr-prelaunch/ (vor dem 12.12. nur mit Passwort)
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

## Bearbeitungsmodus (Bilder, Texte und Preise im Browser ändern)

Oben zwischen **„Bilder“** und **„Texte & Preise“** umschalten. Texte und Preise stehen in `texte.js` jeder Seite. Leeres Feld = ursprünglicher Text. Rechtstexte sind dort bewusst nicht änderbar.


Adresse: https://matthiasjungmann9-pixel.github.io/fivr-websites/bearbeiten/ – Passwort steht oben in `bearbeiten/editor.js` (`PASSWORT`).

1. Passwort eingeben.
2. Nur beim ersten Mal pro Gerät: einen GitHub-Schlüssel eintragen. Die Seite erklärt Schritt für Schritt, wie das geht.
3. Oben die Seite wählen (Coming soon, Vorbestellung, Shop). Alle Bilder werden angezeigt.
4. Auf ein Bild klicken: neues Foto hochladen, ein vorhandenes wählen oder eines aus einer anderen Seite übernehmen. Am PC kannst du ein Foto auch direkt auf ein Bild ziehen. In Listen (z. B. Lookbook) kannst du Bilder hinzufügen, entfernen und mit ← → umsortieren.
5. **„Veröffentlichen“** speichert alles auf einmal. Nach 1–2 Minuten ist es live.

Neue Fotos werden automatisch verkleinert und als schnelle WebP-Dateien (800 + 1600 px) in `img/eigene/` gespeichert. Der Schlüssel bleibt nur auf dem Gerät. „Abmelden“ löscht ihn dort wieder.

Am PC danach `git pull`, damit dein Ordner die neuen Fotos hat. Für Strato die geänderte `bilder.js` und den Ordner `img/eigene/` mit hochladen.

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

### Coming soon – ganz oben in `fivr-teaser/app.js`
| Konstante | Wofür |
|---|---|
| `DROP_DATE` | Countdown-Ziel. Steht auf `2026-12-12T00:00:00+01:00` (0:00 Uhr Berlin). |
| `PREORDER_URL` | Wohin es nach Ablauf geht. GitHub Pages: `'../fivr-prelaunch/'`, auf Strato die Domain. |
| `PASSWORT` | Passwort für „Enter with password“ (führt vorab zur Vorbestellung). Einfacher Schutz, steht lesbar im Code. |
| `AUTO_WEITERLEITEN` | `true` = nach Ablauf automatisch zur Vorbestellung. |
| `FORM_ENDPOINT` | Adresse des Brevo-Formulars (`https://….sibforms.com/serve/…`) für die Anmeldungen. Leer = Formular öffentlich ausgeblendet, intern Demo-Modus. |
| `FORM_MODE` | `'brevo'` für Brevo, `'json'` für Formspree, `'form'` für klassische Formular-URLs. |
| `BREVO_FELDER` | Welche Angabe in welches Brevo-Feld geht (`EMAIL`, `OPT_IN`, `MARKETING`). |
| `SOCIAL` | Instagram- und TikTok-Links. |

Bilder: `fivr-teaser/bilder.js` (Sneak-Peek-Bilder und das verschwommene „geheime“ Bild).

### Vorbestellung – ganz oben in `fivr-prelaunch/app.js`
| Konstante | Wofür |
|---|---|
| `OPEN_DATE` | Ab wann die Seite offen ist (12.12.2026 18:00 Uhr). Vorher geht es zum Teaser. |
| `TEASER_URL` | Adresse der Coming-soon-Seite. |
| `DROP_DATE` | Countdown bis zur Shop-Eröffnung. Steht auf `2027-01-05T18:00:00+01:00`. |
| `SHOP_URL` | Wohin „Enter the shop“ nach Ablauf führt. Danach ist das Vorbestell-Formular zu. |
| `PREISE_ZEIGEN` | `true` = „Launch Price 89 €“ wird gezeigt (Standard), `false` = keine Preise. |
| `FORM_ENDPOINT` | Adresse des Brevo-Formulars für die Vorbestellungen (Name, E-Mail, Teil, Farbe, Größe). Leer = ausgeblendet bzw. Demo-Modus. |
| `FORM_MODE` | `'brevo'` für Brevo, `'json'` für Formspree, `'form'` für klassische Formular-URLs. |
| `BREVO_FELDER` | Brevo-Feldnamen: `EMAIL`, `FIRSTNAME`, `TEIL`, `FARBE`, `GROESSE`, `MARKETING`, `KONTO`, `OPT_IN`. |
| `SOCIAL` | Instagram- und TikTok-Links. |
| `WAITLIST_COUNT` | Echte Anzahl Vorbestellungen, z. B. `412`. `null` = wird nicht angezeigt. |

### Shop – ganz oben in `fivr-shop/app.js`
| Konstante | Wofür |
|---|---|
| `DROP_DATE`, `NEW_NAV_FROM` | Verkaufsstart 05.01.2027 18:00 (vorher ist der Checkout gesperrt). Ab dann Hamburger-Menü links (in der internen Vorschau immer an). |
| `PRICES`, `SET_REGULAR`, `DROP_SAVING` | Preise aus `texte.js`. `preise.setRegulaer` (104,99) = regulärer Set-Preis nach Drop 01, wird **nicht** durchgestrichen, sondern als „Regular price after Drop 01 · You save …“ gezeigt. |
| `SIZES`, `SIZE_CHART`, `PRODUCT_SIZE_GUIDES` | Größen XS–3XL und die Größentabelle (Maße von Hoodie und Pants). Der Rechner schätzt aus Körpergröße und Gewicht Brust, Taille und Hüfte (`estimateBody`) und wählt die kleinste Größe mit genug Luft (`FIT`: Brust +22 cm, Hüfte +4 cm). Der Größenrechner empfiehlt direkt aus `SIZE_CHART`. `PRODUCT_SIZE_GUIDES`: welche Tabellen ein Produkt zeigt (Set: Hoodie + Pants). Gleiche Tabelle steht in `fivr-prelaunch/app.js`, bei Änderungen beide anpassen. |
| `SHIPPING_COST`, `FREE_SHIPPING_FROM`, `RETURN_DAYS` | Aus `texte.js` (4,99 €, gratis ab 120 €), 14 Tage. |
| `DELIVERY_TIME`, `CARRIERS`, `DELAY_DAYS`, `SHIP_INFO` | Lieferzeit 20–30 Tage, DHL/Hermes/DPD, Rabattcode bei mehr als 10 Tagen Verspätung. Erscheint auf Produktseite, Warenkorb, Checkout-Hinweis, /shipping, FAQ und in AGB/Versand. |
| `SUPPORT_EMAIL`, `SUPPORT_PHONE` | Für Support- und Kontaktseite (`#/support`, `#/contact`, `#/shipping`, `#/faq`). |
| `SOCIAL` | Instagram- und TikTok-Links. |
| `NEWSLETTER_ENDPOINT` | Formspree-URL für den Newsletter. Leer = Demo. |
| `WITHDRAWAL_ENDPOINT` | Formspree-URL für die Online-Widerrufsfunktion. Leer = Demo. |
| `VOTE_ENDPOINT`, `VOTE_COUNTS`, `VOTE_MIN_RESULTS` | Abstimmung „Next drop“ (Shop-Seite und Drop 01). Optionen in `bilder.js` → `abstimmung` (Bild + Name, im Bearbeitungsmodus änderbar). Ohne `VOTE_ENDPOINT` bleibt jede Stimme nur auf dem Gerät. Prozentbalken erst ab 25 echten Stimmen. |
| `CHECKOUT_MODE`, `SHOPIFY_STORE_DOMAIN`, `SHOPIFY_VARIANT_IDS` | Später Shopify: auf `'shopify'` stellen, Domain und Varianten-IDs eintragen. |

### In beiden Seiten
- `index.html`: `og:image` und `twitter:image` auf die volle Adresse setzen (z. B. `https://fivr-clothing.de/img/og.jpg`).
- Rechtstexte: alle `[Platzhalter]` ausfüllen. Teaser und Vorbestellung: jeweils in `index.html` (Impressum, Datenschutz). Shop: im `LEGAL`-Objekt in `app.js`.
- Rechtstexte sind Muster. Vor dem Livegang rechtlich prüfen lassen.

## Veröffentlichung über GitHub Pages + Domain fivr-clothing.com

Die Website liegt auf GitHub Pages, die Domain bei Strato zeigt per DNS dorthin. Jede Änderung auf `main` (auch aus dem Bearbeitungsmodus) ist nach 1–2 Minuten auf fivr-clothing.com live:
- https://fivr-clothing.com/ = Coming soon
- https://fivr-clothing.com/vorbestellung/ = Vorbestellung
- https://fivr-clothing.com/intern/ = interne Übersicht mit Passwort (Shop-Vorschau, altes Design, Vorbestellung, Editor)
- https://fivr-clothing.com/bearbeiten/ = Bearbeitungsmodus

Einmalige Einrichtung:
1. GitHub → Repository → **Settings → Pages**: Source **„GitHub Actions“**, Custom domain **fivr-clothing.com**, später „Enforce HTTPS“ anhaken.
2. Strato → **Domains → Domainverwaltung → ⚙️ bei fivr-clothing.com → DNS**: A-Record „Eigene IP-Adresse“ **185.199.108.153**. Für www (Subdomain) CNAME **matthiasjungmann9-pixel.github.io**. MX-Record (E-Mail) **nicht** ändern.

## Strato: Upload-Paket (nur für klassisches Hosting mit SFTP)

Im Ordner `FIVR-Websites` ausführen: `python strato-paket-bauen.py`. Das erzeugt `strato-upload/` und `FIVR-Strato-Upload.zip`:
- Hauptverzeichnis = Coming soon (neues Design)
- `/vorbestellung/` = Vorbestellung (vor dem 12.12. 0:00 Uhr nur mit Passwort, danach leitet Coming soon automatisch dorthin)

Den **Inhalt** von `strato-upload/` per FileZilla ins Hauptverzeichnis der Domain fivr-clothing.com laden. Nach Änderungen (z. B. neue Bilder, Formular-Link) das Skript neu ausführen und wieder hochladen.

## Formspree-Endpoint holen und auf Strato hochladen

1. Auf formspree.io kostenlos registrieren, „New Form“ anlegen, die URL `https://formspree.io/f/xxxxxxx` kopieren.
2. Die URL in `fivr-prelaunch/app.js` bei `FORM_ENDPOINT` eintragen (für den Shop zusätzlich bei `NEWSLETTER_ENDPOINT`). In Formspree die eigene Domain als erlaubte Domain eintragen.
3. Im Strato-Kundenbereich unter „Hosting“ die SFTP-Zugangsdaten nachsehen und mit FileZilla verbinden.
4. Am 01.12. den **Inhalt** von `fivr-teaser/` (index.html, styles.css, app.js, bilder.js, favicon.svg, img/, fonts/) ins Hauptverzeichnis der Domain hochladen. Vorher in `fivr-teaser/app.js` `PREORDER_URL` auf die Domain setzen.
5. Am 12.12. **ab 0:00 Uhr** den Inhalt von `fivr-prelaunch/` hochladen (ersetzt den Teaser). Nicht früher, sonst schickt die Seite Besucher zum Teaser zurück, der dann nicht mehr da ist.
6. Später kommt der Shop auf Shopify.

## E-Mail-Anmeldung mit Brevo (geplant, ohne Bestätigungslink)

1. Bei brevo.com ein kostenloses Konto anlegen, Absender `support@fivr-clothing.com` bestätigen, Domain `fivr-clothing.com` authentifizieren (DNS-Einträge bei STRATO).
2. Kontakt-Attribute anlegen: `MARKETING` (Ja/Nein), für die Vorbestellung zusätzlich `TEIL`, `FARBE`, `GROESSE` (Text) und `KONTO` (Ja/Nein).
3. Listen „Coming soon“ und „Vorbestellung“, je ein Anmeldeformular mit **einfacher Bestätigung** (kein Double-Opt-in) und Begrüßungs-E-Mail bauen.
   Hinweis: Ohne Double-Opt-in lässt sich schwer beweisen, dass sich der Inhaber der Adresse selbst angemeldet hat (Abmahnrisiko). So entschieden am 30.11.2026.
4. Beim Formular „Teilen → HTML-Code“ die Adresse aus `action="https://….sibforms.com/serve/…"` in `FORM_ENDPOINT` eintragen, `FORM_MODE = 'brevo'` setzen.
   Coming soon: `fivr-teaser/app.js` (und `fivr-teaser/alt/app.js`), Vorbestellung: `fivr-prelaunch/app.js`.
5. Mit einer eigenen Adresse testen: Kontakt steht sofort in der Liste, die Begrüßungs-E-Mail kommt an.

Die Seiten senden dabei nur an Brevo (kein eigener Server). Newsletter und Countdown-Mails werden in Brevo unter „Kampagnen“ verschickt.

## Tägliche Liste der Anmeldungen

Jeden Morgen um 7:42 Uhr (mit Push-Nachricht) und tagsüber alle 2 Stunden (9–23 Uhr) holt Claude automatisch die Anmeldungen aus Brevo und aktualisiert die private Seite
**„FIVR. Anmeldungen“**: https://claude.ai/artifact/HNpAr68NY4sqtw7NygEeSA
(Zahlen, Anmeldungen pro Tag, Vorbestellungen nach Farbe und Größe, durchsuchbare Liste).

Dafür muss einmal der Brevo-API-Schlüssel in der Cloud-Umgebung „fivr-websites“ hinterlegt sein
(claude.ai/code → Umgebung bearbeiten → Network secrets: Host `api.brevo.com`, Header `api-key`, Wert = Schlüssel).
Technik: `werkzeuge/brevo_liste.py` (holt die Daten), `werkzeuge/anmeldungen/index.html` (die Seite).
Echte Kontaktdaten kommen nie ins Repository.

## QR-Code

`werkzeuge/qr/fivr-qr.png` (zum Drucken, 2048 px) und `fivr-qr.svg` (beliebig groß) führen zu `fivr-clothing.com/?von=qr`.
Wer sich darüber anmeldet, steht in der Anmeldeliste mit Quelle „QR-Code“. Neuer QR für eine andere Quelle (z. B. Flyer):
`python3 werkzeuge/qr/qr_bauen.py "https://fivr-clothing.com/?von=flyer" werkzeuge/qr/flyer.svg` (braucht `pip install segno`).
Gezählt werden nur Anmeldungen, nicht jeder Besuch (kein Tracking, kein Cookie-Banner nötig).


## FIVR Community Vote (Shop-Seite, unter den Produkten)

**Neue Umfrage anlegen** (alles im Bearbeitungsmodus):
1. **Shop → „Community Vote: Optionen“**: Optionen anlegen. Bild optional (z. B. Mockup), Text = `Name | #Farbe | Beschreibung`, z. B. `Forest Green | #1d3a2b | Tonal clover`.
2. **Texte & Preise → Community Vote**: neue `id` (z. B. `drop03-produkt`), Frage, Text, Start und Ende (Datum und Uhrzeit per Kalender auswählen, Uhrzeit Berlin; „Leeren“ = kein Datum), Ergebnisse `sofort` / `nach-ende` / `versteckt`. `stimmen` und `gewinner` leeren.
3. Veröffentlichen. Vor dem Start steht „Voting opens …“, danach kann man abstimmen, nach dem Ende ist Abstimmen gesperrt.

**Auswerten:** In „FIVR. Anmeldungen“ steht der Bereich *Community Vote* (Stimmen je Option, Anteil, pro Tag, frühere Umfragen, CSV-Export). E-Mail-Adressen werden dort nicht gezeigt. Stimmen nach dem Ende zählen nicht.

**Gewinner zeigen:** Nach dem Ende in *Texte & Preise → Community Vote* eintragen: `gewinner` (Name der Option), `stimmen` (Zeile aus der Auswertung kopieren, nur wenn Ergebnisse öffentlich sein sollen), `freigegeben` = `ja` erst, wenn der Gewinner wirklich kommt (dann „Coming in Drop 02“, sonst „Community winner. Under consideration.“). Danach die Umfrage unter „Community Vote: frühere Umfragen“ ins Archiv legen.

**In Brevo eingerichtet (05.12.2026):** Attribute `UMFRAGE`, `STIMME`, Liste „Community Vote“ #5, Formular „Community Vote“ (ohne Bestätigungs-Mail), Adresse in `VOTE_FORM_ENDPOINT`. Zur Erklärung, falls es neu gemacht werden muss: Kontakt-Attribute `UMFRAGE` und `STIMME` (Text) anlegen, Liste „Community Vote“ anlegen, Formular „Community Vote“ mit den Feldern E-Mail, UMFRAGE, STIMME, MARKETING (Liste „Community Vote“, ohne Bestätigungs-Mail). Formular-Adresse (`…sibforms.com/serve/…`) in `VOTE_FORM_ENDPOINT` (fivr-shop/app.js), Listen-Nummer in `ABSTIMMUNG_LISTE` (werkzeuge/brevo_liste.py).

## Vorbestell-Seite (fivr-classic/)

Seit 12.12.2026 die Seite unter https://fivr-clothing.com/vorbestellung/ (Neubau mit Masterprompt, dunkles Premium-Design).
Mehrere Seiten: Start (Hero, direkt darunter der Tracksuit mit Ansichten, Farbe, Größe und Größenrechner, dann Hoodie, Pants und Beanie
einzeln, Lookbook-Streifen), Produktseiten `#/p/hoodie-black`, `#/p/pants-grey`, `#/p/beanie-navy`, `#/lookbook`, `#/story`, `#/reserve` (Tasche + Formular).
Vorschau ohne Senden: https://fivr-clothing.com/intern/neu/ (Passwort wie intern).

- Einstellungen oben in `fivr-classic/app.js` (Termine, Brevo-Formular, `MAX_ITEMS = 3`).
- Texte und Preise in `fivr-classic/texte.js`, Bilder in `fivr-classic/bilder.js` (im Editor unter „Vorbestellung“). Größentabelle in `texte.js` → `size`.
- **Zurückschalten auf die alte Vorbestell-Seite:** in `strato-paket-bauen.py` oben `VORBESTELLUNG = 'fivr-prelaunch'` eintragen und pushen.

## Storm-Design (fivr-drop/)

Besonderes Design für später (Gewitterhimmel). Vorschau: https://fivr-clothing.com/intern/storm/ (sendet nichts an Brevo).
