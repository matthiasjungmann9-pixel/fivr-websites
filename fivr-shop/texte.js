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
  // Die Ersparnis beim Set („Save …“) wird automatisch ausgerechnet: Hoodie + Hose + Beanie − Set.
  preise: {
    set:    '89,99',
    hoodie: '44,99',
    pants:  '34,99',
    beanie: '19,99',
  },

  // Versand in Euro
  versand: {
    kosten:      '4,99',
    gratisAb:    '120',
    lieferzeit:  '7-14 working days',
  },

  // Shop-Seite oben (Intro)
  shopIntro: {
    zeile:  'Drop 01 · Five Leaf Clover',
    titel1: 'Heavyweight',
    titel2: 'Tracksuit',
    text:   '380 gsm French terry, four colorways. {preis} per set, beanie in your color included.',
    knopf:  'Scroll to shop',
  },

  // Startmenü: kleine Zeilen unter Shop / Lookbook / Story ({preis} = Set-Preis)
  menue: {
    shop:     'Tracksuit Set · {preis}',
    lookbook: 'Drop 01 in pictures',
    story:    'Five leaves',
  },
};
