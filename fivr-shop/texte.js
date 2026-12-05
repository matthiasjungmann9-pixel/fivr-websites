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

  // Abstimmung „Vote for the next drop“ (die Optionen stehen in bilder.js unter abstimmung)
  abstimmung: {
    zeile:  'Vote for the next drop',
    titel1: 'Next',
    titel2: 'drop',
    text:   'Colorways or new pieces: you decide what comes next. One vote per device, you can change it any time.',
  },

  // Startmenü: kleine Zeilen unter Shop / Lookbook / Story ({preis} = Set-Preis)
  menue: {
    shop:     'Tracksuit Set · {preis}',
    lookbook: 'Drop 01 in pictures',
    story:    'Five leaves',
  },
};
