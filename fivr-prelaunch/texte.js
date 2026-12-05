/* =========================================================================
   FIVR. Vorbestellung — TEXTE & PREISE
   =========================================================================
   Hier stehen die Texte (und Preise) der Seite. Am einfachsten im
   Bearbeitungsmodus ändern: /bearbeiten/ → „Texte & Preise“.
   Leer ('') = der ursprüngliche Text bleibt stehen.
   {datum} wird automatisch durch das Drop-Datum ersetzt.
   Rechtstexte und Einwilligungs-Häkchen stehen NICHT hier (rechtlich geprüft halten).
   Wichtig: Anführungszeichen und Kommas stehen lassen.
   ========================================================================= */

window.FIVR_TEXTE = {

  // Preise in Euro (Komma oder Punkt), z. B. '89' oder '19,99'. set erscheint als „Drop 01 price“.
  // setRegulaer = regulärer Preis NACH Drop 01 (wird nicht durchgestrichen). Leer = kein Hinweis.
  preise: {
    set: '89,99',
    setRegulaer: '104,99',
  },

  oben: {
    zeile:        'Five Leaf Clover — Drop 01 is here',
    titel1:       'Seductive',
    titel2:       'Success',
    hinweis:      'Pre-order open',
    hinweisGold:  'No payment now',
    knopf:        'Pre-order',
  },

  countdown: {
    titel: 'The shop opens in',
  },

  vorbestellung: {
    zeile:  'Pre-order · No payment',
    titel1: 'Reserve',
    titel2: 'yours',
    text:   'Pick your piece, colorway and size. You pay nothing now. When the shop opens, we email you first so you can complete your order.',
    knopf:  'Reserve mine',
    bald:   'Pre-orders open soon.',
    spamHinweis: 'Tip: our welcome email may land in your spam folder.',
    bestaetigen: 'A welcome email is on its way. Not there? Check your spam folder.',
    fertigText: "No payment now. We'll email you before anyone else when the shop opens, so you can complete your order.",
  },

  produkt: {
    titel1:   'Heavyweight',
    titel2:   'Tracksuit',
    gewicht:  '420 gsm',
    stoff:    'French terry cotton',
    limitiert: 'Drop 01 is a limited edition. Quantities are limited.',
    farben:   'Black · Navy · Burgundy · Grey',
    beanie:   'Beanie free with every set',
  },

  story: {
    zeile1: 'Three leaves is nature.',
    zeile2: 'Four is luck.',
  },

  footer: {
    spruch: 'Live for the SUCCESS. Life is short.',
  },
};
