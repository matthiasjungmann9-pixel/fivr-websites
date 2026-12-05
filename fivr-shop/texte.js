/* =========================================================================
   FIVR. Shop — TEXTE & PREISE
   =========================================================================
   Hier stehen die Texte (und Preise) der Seite. Am einfachsten im
   Bearbeitungsmodus ändern: /bearbeiten/ → „Texte & Preise“.
   Leer ('') = der ursprüngliche Text bleibt stehen.
   {datum} wird automatisch durch das Drop-Datum ersetzt.
   Rechtstexte und Einwilligungs-Häkchen stehen NICHT hier (rechtlich geprüft halten).
   Wichtig: Anführungszeichen und Kommas stehen lassen.
   ========================================================================= */

window.FIVR_TEXTE = {

  // Preise in Euro (Komma oder Punkt), z. B. '89' oder '19,99'.
  // setRegulaer = regulärer Set-Preis NACH Drop 01. Wird nicht durchgestrichen, sondern als
  // „Regular price after Drop 01: … · You save …“ gezeigt (Ersparnis = setRegulaer − set). Leer = kein Hinweis.
  preise: {
    set:    '89,99',
    setRegulaer: '104,99',
    hoodie: '44,99',
    pants:  '34,99',
    beanie: '19,99',
  },

  // Versand in Euro
  versand: {
    kosten:      '4,99',
    gratisAb:    '120',
    lieferzeit:  '20–30 days',
  },

  // Shop-Seite oben (Intro)
  shopIntro: {
    zeile:  'Drop 01 · Five Leaf Clover',
    titel1: 'Heavyweight',
    titel2: 'Tracksuit',
    text:   '420 gsm French terry cotton, four colorways. Limited edition. {preis} per set, beanie in your color included.',
    knopf:  'Scroll to shop',
  },

  // FIVR COMMUNITY VOTE (Shop-Seite, unter den Produkten). Die Optionen stehen in bilder.js unter abstimmung.
  // Neue Umfrage: neue id (z. B. 'drop03-produkt'), Optionen tauschen, Zeitraum setzen, gewinner/stimmen leeren.
  // Daten so: '2027-01-31 20:00' (Uhrzeit Berlin). Leer = ohne Start bzw. ohne Ende.
  // ergebnisse: 'sofort' | 'nach-ende' | 'versteckt'.  stimmen: echte Zahlen aus „FIVR. Anmeldungen“, z. B. 'Olive: 12, Stone: 9'.
  // gewinner: Name der Gewinner-Option (erst nach dem Ende eintragen). freigegeben: 'ja' = „Coming in Drop 02“, sonst „Under consideration“.
  abstimmung: {
    aktiv:        'ja',
    id:           'drop02-colorway',
    zeile:        'FIVR Community Vote',
    titel1:       'Your voice.',
    titel2:       'Your next drop.',
    frage:        'Which colorway should we release next?',
    text:         'Pick the colorway you want to see in the next drop. The community decides, we make it real.',
    start:        '',
    ende:         '',
    ergebnisse:   'nach-ende',
    stimmen:      '',
    gewinner:     '',
    freigegeben:  'nein',
    drop:         'Drop 02',
    siegerZeile1: 'The community has spoken.',
    siegerZeile2: 'The winner is',
    siegerZeile3: '',
  },

  // Pflegehinweise je Produkt (Produktseite, Abschnitt „Care“). Leer = Abschnitt wird nicht gezeigt.
  // Bitte nur echte Angaben vom Etikett/Hersteller eintragen.
  pflege: {
    set:    '',
    hoodie: '',
    pants:  '',
    beanie: '',
  },

  // Startmenü: kleine Zeilen unter Shop / Lookbook / Story ({preis} = Set-Preis)
  menue: {
    shop:     'Tracksuit Set · {preis}',
    lookbook: 'Drop 01 in pictures',
    story:    'Five leaves',
  },
};
