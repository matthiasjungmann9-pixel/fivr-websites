# FIVR. – Regeln für Claude

Diese Datei liest Claude bei jeder neuen Sitzung automatisch. Sie hält fest, wie an diesem Projekt gearbeitet wird.
Ausführliche Bedienung für Menschen steht in `ANLEITUNG.md`, die Gesamtzusammenfassung in `UEBERGABE.md`.
**Neuer Account / Einrichtung:** Sagt der Nutzer, er ist in einem neuen Claude-Account, gib zuerst die Checkliste aus
`UEBERGABE.md` Abschnitt 0 aus und geh sie Schritt für Schritt mit ihm durch.

## Wer und was

- **Marke:** FIVR. – Streetwear, Five Leaf Clover, Claim „SEDUCTIVE SUCCESS“.
- **Produkt Drop 01:** Heavyweight Tracksuit (420 gsm French terry cotton) in Black, Navy, Burgundy, Grey. Limitierte Edition (keine erfundenen Stückzahlen).
  Set 89,99 € (Drop-01-Preis, danach regulär 104,99 €, **nicht durchgestrichen**, weil nie verlangt), Zip Hoodie 44,99 €, Wide-Leg Pants 34,99 €,
  Beanie 19,99 € (gratis zu jedem Set, in der Farbe des Sets). Preise stehen in den `texte.js`. Größen XS–3XL (XS abgeleitet). Size Chart zeigt nur Kleidungsmaße. Größenrechner schätzt aus Körpergröße + Gewicht Brust/Taille/Hüfte
  (`estimateBody`, `FIT` in den app.js, abgestimmt: 175 cm / 60 kg = S). **FIVR Community Vote** unter dem Produktraster der Shop-Seite: Umfrage in `fivr-shop/texte.js` → `abstimmung` (id, Start/Ende Berlin,
  ergebnisse, stimmen, gewinner, freigegeben), Optionen in `bilder.js` → `abstimmung` („Name | #Farbe | Beschreibung“), Archiv → `abstimmungArchiv`.
  Stimmen per Brevo-Formular (`VOTE_FORM_ENDPOINT`, Felder EMAIL/UMFRAGE/STIMME/MARKETING, eine Stimme pro E-Mail), Auswertung ohne E-Mails in
  „FIVR. Anmeldungen“ (`ABSTIMMUNG_LISTE` in `werkzeuge/brevo_liste.py`). Gewinner und öffentliche Zahlen trägt der Betreiber ein (kein Server).
  Shop: Quick Add (+ auf der Karte), Galerie mit Vorschaubildern und Vollbild, Pflegehinweise nur wenn in `texte.js` → `pflege` eingetragen,
  Zahlarten im Footer erst mit echtem Shopify-Checkout.
  Versand: 20–30 Tage, DHL/Hermes/DPD, Rabattcode bei mehr als 10 Tagen Verspätung. Preise mit „Endpreis zzgl. Versand. Gemäß § 19 UStG …“.
- **Domain:** fivr-clothing.com (Domain + E-Mail bei STRATO, Paket „SmartWebsite Basic“ = Baukasten, **kein SFTP**).
  Die Website selbst liegt auf **GitHub Pages** (Domain zeigt per DNS auf GitHub). E-Mail support@fivr-clothing.com.
- **Der Nutzer** schreibt Deutsch, arbeitet oft vom iPad und möchte **einfache, klare Erklärungen ohne Fachchinesisch**.
  Antworten auf Deutsch, kurz, mit konkreten Schritten.

## Die drei Stufen (nicht vermischen)

1. `fivr-teaser/` – **Coming soon**, online ab 01.12.2026. Logo, Countdown bis **12.12.2026 18:00 Uhr** (Berlin),
   direkt darunter **nur E-Mail-Anmeldung**. Unten Sneak-Peek-Bilder (wischbar) und Instagram/TikTok.
   **Keine** Farb-/Größenwahl, **kein** Design-Umschalter. Altes Design liegt nur zum Vergleich in `fivr-teaser/alt/`.
2. `fivr-prelaunch/` – **Vorbestellung** ab 12.12.2026 18:00 Uhr: Teil, Farbe, Größe wählen, **ohne Bezahlen**, mit Preis.
   Vorher nur mit Passwort (Schloss-Symbol auf Coming soon, `PASSWORT` in `fivr-teaser/app.js`).
3. `fivr-shop/` – **Shop**, ab **05.01.2027 18:00 Uhr**, später auf Shopify. Checkout vorher gesperrt. Ab dann Hamburger-Menü links
   (Navigation / Service / Rechtliches), Service-Seiten `#/support`, `#/contact`, `#/shipping`, `#/faq`.
   Shop-Übersicht zeigt nur Produktfotos (kein Model, kein Hover-Wechsel), Produktseite mit Galerie (wischen, Pfeile, Punkte).

**Live ab 12.12.2026 18 Uhr: `fivr-classic/`** = Vorbestellung (Neubau 12.12.2026, aufgeräumt, mehrere Seiten), unter `/vorbestellung/`
   (Schalter `VORBESTELLUNG` oben in `strato-paket-bauen.py`, zurück auf `'fivr-prelaunch'` = alte Seite). Farben #090909 / #151515 /
   #F5F4F0 / Gold #C2A46B. Countdown-Leiste, Hamburger, Bag. Startbildschirm (helles Beton-Bild `img/beton`, schwarzes Kleeblatt + FIVR., Knopf „View Drop 01“,
   bei `#/` oder ohne Hash, nichts gespeichert) öffnet sich in der Mitte (obere Hälfte nach oben, untere nach unten).
   Kleeblatt auf dem Hoodie = Siebdruck mit gestickter Umrandung (nicht „Appliqué“ schreiben).
   Seiten per Hash: `#/` Start (Hero → Tracksuit: großes Modelbild mit Ansichten Model/Back/Street/Product, darunter minimal Farbe,
   Größe und Lineal-Symbol für den Größenrechner (Schieberegler, animierte Größe), dann Titel, Preis, Add to bag →
   Einzelteile Hoodie/Pants → Lookbook-Streifen → Zitat), `#/p/hoodie-…`, `#/p/pants-…` (Beanie nur gratis zum Set, nicht einzeln reservierbar),
   `#/lookbook`, `#/story` (Kleeblatt + Made different), `#/reserve` (Tasche + Formular, max. 3, Brevo wie unten).
   Modelbilder je Farbe angeglichen (gleiche Größe, Füße auf gleicher Höhe, gleiche Helligkeit); helle Studiofotos in den Lichtern gedämpft (Shop soll dunkel wirken).
   Menü links: 01–05 groß (Tracksuit, Hoodie, Pants, Lookbook, Story), Kasten „Your reservation“, unten Service/Rechtliches klein, Timer.
   Reservierung klar gekennzeichnet: Knopf „Reserve yours“, Hinweis „Pre-order · No payment today“ auf dem Bild, Kasten „Reservation only“ mit Timer;
   Countdown-Leiste und Startbildschirm zählen immer bis zum Shop-Start 05.01.2027 18:00.
   Produktbilder alle auf dunklem Studioboden (Beanies dafür freigestellt). Bilder über `bilder.js`, Texte/Preise/Maßtabelle über `texte.js`.
   Vorschau ohne Senden: `/intern/neu/`. `fivr-prelaunch/` bleibt als Reserve im Repository.

**`fivr-drop/`** = Vorbestell-Seite im „Storm“-Look, Vorschau unter `/intern/storm/` (für später) (Vorbild: Video vom Shopify-Theme „FKX Premium“, eigene Umsetzung):
   Start = animierter Gewitterhimmel (WebGL in app.js, Blitze) mit kleinem Menü; Shop/Produkt/Reservierung/Story schwarz mit Sternen,
   freigestellte Produkte (`img/outfit-*.webp`, `hoodie-*`, `pants-*`), Hash-Routing `#/shop`, `#/p/set-black`, `#/reserve`, `#/story`.
   Reservierung bis zu 3 Teile. Nur S–XL. Vorschau unter `/intern/storm/`
   (sendet dort nichts an Brevo). Mehrere Teile gehen ins Brevo-Formular „Vorbestellung“ als `TEIL`/`FARBE`/`GROESSE` mit " | " getrennt.
   Produktbilder: Navy und Burgundy sind aus dem Grey-Bild umgefärbt (gleicher Schnitt, ohne Ziernähte), Hintergrund freigestellt.
   Intro nur beim Betreten von außen (Referrer), nichts im Browser gespeichert.

**`fivr-space/`** = Weltraum-Konzept (12.12.2026), nur intern unter `/intern/space/`, sendet nichts: fester Sternenhimmel (Milchstraße, Nebel) einmal gezeichnet + funkelnde Sterne,
   Sternschnuppen, Sprung mit Lichtstreifen, echte 3D-Erde als Hintergrund (`globe.js`, WebGL2, NASA Blue/Black Marble aus dem npm-Paket three-globe,
   dreht sich, überall Nachtseite (Sonne hinter der Erde): Stadtlichter, Mondlicht, Wolken, Atmosphärenrand, leichter Sonnenaufgang am Rand; Kamera folgt dem Scrollen; ohne WebGL2 die gezeichnete Erde), Chrom-Kleeblatt, Glas-Karten, freigestellte Outfits (`img/outfit-*`, Hose 30 % größer gesetzt).

Daneben: `bearbeiten/` (Bild-Editor im Browser, schreibt per GitHub-API auf `main`) und `index.html` (Übersicht aller Links).

## Technik

- Reines HTML/CSS/JS, **keine Build-Tools, keine Frameworks, keine externen CDNs**. Schriften lokal in `fonts/`.
- Einstellungen stehen als Konstanten **ganz oben in der jeweiligen `app.js`** (Datum, Links, Formular-Endpoints, Preise).
- **Texte und Preise über `texte.js`** der jeweiligen Seite (`window.FIVR_TEXTE`, im Editor unter „Texte & Preise“). Im HTML mit
  `data-t="gruppe.feld"` verknüpft, Preise in Euro als Text ('89', '19,99'). Ersparnis Drop 01 = `setRegulaer` − `set`, exakt berechnet.
  Rechtstexte und Einwilligungs-Häkchen bewusst **nicht** in texte.js.
- **Alle Bilder nur über `bilder.js`** der jeweiligen Seite. Pfad ohne Endung = WebP-Paar `name-800.webp` + `name-1600.webp`,
  mit Endung = Datei so verwenden. Neue Bildstellen auch in `bearbeiten/editor.js` (SITES) eintragen.
- Jede Seite ist eigenständig (eigene `img/`, `fonts/`), weil sie einzeln auf Strato hochgeladen wird.
- Hash-Routing im Shop (`#/shop`, `#/product/...`).

## Design-Regeln

- Dunkel: Hintergrund `#0e0e10`, Off-White-Text `#ecebe6`, **Gold `#c2a46b` nur als Akzent**. Kein Neon.
- Schriften: Anton (Überschriften), Inter Tight (Text), JetBrains Mono (Labels, Zahlen).
- Texte auf der Website **Englisch**, Rechtstexte und Einwilligungs-Häkchen **Deutsch**.
- **Logo:** nur das Original-Kleeblatt (5 Herz-Blätter mit schmalen Stielen, nachgezeichnet vom Stick auf dem Hoodie).
  Der Pfad steht als `LEAF` in den `app.js` und als `<path id="leaf">` in den `index.html`. **Nie ein eigenes Kleeblatt erfinden.**
  Logo einfarbig (Ausnahme: Story-Animation, dort ist das 5. Blatt gold).
- Ruhig und minimalistisch. Animationen dezent, immer mit `prefers-reduced-motion`-Fallback.
- **Handy zuerst:** jede Änderung bei 320 px, 390 px und Desktop prüfen. Kein seitliches Scrollen, Tipp-Flächen mind. 44 px,
  Eingabefelder mind. 16 px Schrift (sonst zoomt das iPhone).

## Inhalt: was nicht erlaubt ist

- **Keine Fake-Zahlen** (keine erfundenen Anmelde-, Verkaufs- oder Stimmenzahlen), **keine erfundenen Streichpreise**.
- Keine Bilder mit falschem Kleeblatt oder falscher Schrift (das Burgundy-Duo-Streetfoto ist deshalb entfernt).
- Keine Passwörter von Kunden über Formulare sammeln (Konto nur als Häkchen, Einladung kommt später über Shopify).
- Einwilligung zur Drop-Erinnerung ist Pflicht-Häkchen, Werbung/Angebote immer **separat und freiwillig**.

## Rechtliches

- Impressum/Datenschutz sind ausgefüllt (Amir Sultani, Professor-Rippel-Straße 59, 55765 Birkenfeld,
  support@fivr-clothing.com, +49 1556 2121502, Hoster GitHub Pages, Domain/E-Mail STRATO AG). Bei Änderungen **alle Seiten** anpassen:
  `fivr-teaser/index.html`, `fivr-teaser/alt/index.html`, `fivr-prelaunch/index.html`, `fivr-classic/index.html`, `fivr-drop/index.html`, `LEGAL` in `fivr-shop/app.js`.
- Betreiber bis 05.01.2027: Amir Sultani allein. Kleinunternehmer (§ 19 UStG), Preise mit Hinweis „Kein Ausweis der USt“.
- E-Mail-Dienst ist **Brevo**, seit 30.11.2026 verbunden (`FORM_MODE = 'brevo'`, `FORM_ENDPOINT` = sibforms-Adresse, `BREVO_FELDER` in den app.js;
  Liste „Coming soon“ #3, Liste „Vorbestellung“ #4, Brevo-Konto auf Deutsch: Vorname heißt `VORNAME`). Ist `FORM_ENDPOINT` leer, werden die Formulare
  **ausgeblendet** (kein vorgetäuschter Erfolg). Das Coming-soon-Formular in Brevo hat noch kein MARKETING-Feld (dann in `BREVO_FELDER` ergänzen). **Single-Opt-in** (Entscheidung des Betreibers am 30.11.2026 trotz Hinweis auf das Abmahnrisiko ohne Double-Opt-in): Häkchen + E-Mail = angemeldet, danach eine Begrüßungs-E-Mail mit Abmeldelink. Datenschutzerklärung beschreibt Brevo so,
  Speicherdauer 3 Monate nach Shop-Start (05.04.2027) ohne Werbe-Einwilligung, Übergabe der Vorbestellungen an Shopify.
  Die Datenschutzerklärung ist in Coming soon, altem Design, `fivr-prelaunch/`, `fivr-classic/` und `fivr-drop/` **identisch** (bei Änderungen alle fünf anpassen).
- Shop-Vorschau und altes Design sind bis 05.01.2027 nur im **internen Bereich** erreichbar:
  https://fivr-clothing.com/intern/ (Passwort wie Editor, `intern-schutz.js`, noindex, Band „kein Verkauf“),
  Shop unter `/intern/shop/`, altes Design unter `/intern/coming-soon/alt/`. Gebaut von `build_intern()` in `strato-paket-bauen.py`.
- **Anmeldeliste:** Geplante Aufgaben („FIVR Anmeldeliste“ 7:42 Uhr mit Push, „FIVR Anmeldeliste tagsüber“ 9–23 Uhr alle 2 Std. ohne Push) holen mit `werkzeuge/brevo_liste.py` die Brevo-Listen und veröffentlicht sie
  im Artifact „FIVR. Anmeldungen“ (https://claude.ai/artifact/HNpAr68NY4sqtw7NygEeSA, Seite `werkzeuge/anmeldungen/index.html`, Daten als `data.json`).
  Freigabe „Jeder mit dem Link“ ist gewollt (Entscheidung des Betreibers am 01.12.2026: zwei Personen prüfen die Anmeldungen).
  Brevo-API-Schlüssel nur als Network secret der Cloud-Umgebung „fivr-websites“ (Host api.brevo.com, Header `api-key`), nie im Repo.
  **Echte Kontaktdaten nie ins Repository schreiben** (öffentlich!), `werkzeuge/anmeldungen/beispiel.json` enthält nur example.com-Beispiele.
- **QR-Code:** `werkzeuge/qr/fivr-qr.svg/.png` zeigt auf `https://fivr-clothing.com/?von=qr` (gebaut mit `werkzeuge/qr/qr_bauen.py`).
  Die Seiten lesen `?von=` (Konstante `QUELLE` in den app.js) und schicken es nur bei der Anmeldung mit (Brevo-Attribut `QUELLE`,
  angelegt). Kein Besucherzähler, kein Tracking. In `BREVO_FELDER` `quelle: 'QUELLE'` erst ergänzen, wenn die Brevo-Formulare das Feld haben.
- Noch offen: AVV mit STRATO und Brevo im Kundenkonto abschließen, eigene Begrüßungs-E-Mail gestalten,
  Shop-Rechtstexte vor dem Shop-Start professionell erstellen lassen.
  Shop-Rechtstexte (AGB, Widerruf, Versand) vor dem Shop-Start professionell erstellen lassen.
- Keine Cookies, kein Tracking einbauen (sonst wird ein Cookie-Banner nötig).
- Rechtstexte sind Muster – bei rechtlichen Fragen auf Prüfung durch Fachleute hinweisen.

## Arbeitsablauf

- Änderungen **committen und auf `main` pushen**. GitHub Pages veröffentlicht `main` automatisch (1–2 Minuten):
  https://fivr-clothing.com/ (Übersicht: /uebersicht/)
- Vor dem Arbeiten `git pull` (der Bild-Editor schreibt direkt auf `main`).
- **Codex arbeitet parallel:** Der Betreiber bearbeitet das Repository abwechselnd mit Claude und mit Codex
  (ChatGPT, Cloud-Umgebung `fivr-websites`, Regeln in `AGENTS.md`). Beide schreiben auf `main`, daher immer erst
  `git pull`. Die geplanten Claude-Aufgaben bleiben bei Claude.
- **Veröffentlichung ist automatisch:** Bei jedem Push auf `main` baut `.github/workflows/pages.yml` mit
  `python strato-paket-bauen.py --pages` die Website und stellt sie auf GitHub Pages / fivr-clothing.com:
  `/` = Vorbestellung (seit dem Drop direkt, kein Coming soon mehr davor), `/vorbestellung/` = dieselbe Seite, `/uebersicht/` = Linkübersicht, dazu `/bearbeiten/`, `/fivr-shop/` usw.
  Kein Hochladen nötig. (`python strato-paket-bauen.py` ohne `--pages` baut weiterhin ein ZIP für klassisches Hosting.)
- Exporte (`_site/`, `strato-upload/`, `*.zip`, `produktbilder-fuer-gemini/`) gehören nicht ins Repository (stehen in `.gitignore`).
- Vor dem Abschluss im Browser testen (Playwright ist vorhanden) und Screenshots ansehen, nicht nur den Code prüfen.
- Wenn Dateinamen, Konstanten oder Abläufe sich ändern: `ANLEITUNG.md` und diese Datei mit anpassen.
