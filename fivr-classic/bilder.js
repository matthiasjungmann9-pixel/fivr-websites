/* =========================================================================
   FIVR. Drop 01 (Vorbestellung) — BILDER
   =========================================================================
   Name OHNE Endung (z. B. 'img/hero') = zwei Dateien im Ordner img/:
     hero-800.webp und hero-1600.webp  (lädt schnell am Handy)
   Anführungszeichen und Kommas stehen lassen.
   Wichtig: Set, Hoodie, Hose und Beanie je Farbe mit gleicher Perspektive und gleichem Boden.
   ========================================================================= */

window.FIVR_BILDER = {

  // Startbildschirm mit Logo (Beton-Akzentbild)
  splash: 'img/beton',

  // Erstes Bild der Startseite (großes Kampagnenbild)
  hero: 'img/lb-01',

  // Produktbilder im dunklen Studio (Beton, 1600 × 2400, alle gleich platziert), je Farbe
  set:          { black: 'img/p-set-black', navy: 'img/p-set-navy', burgundy: 'img/p-set-burgundy', grey: 'img/p-set-grey' },
  setHinten:    { black: 'img/p-set-hinten-black', navy: 'img/p-set-hinten-navy', burgundy: 'img/p-set-hinten-burgundy', grey: 'img/p-set-hinten-grey' },
  hoodie:       { black: 'img/p-hoodie-black', navy: 'img/p-hoodie-navy', burgundy: 'img/p-hoodie-burgundy', grey: 'img/p-hoodie-grey' },
  hoodieHinten: { black: 'img/p-hoodie-hinten-black', navy: 'img/p-hoodie-hinten-navy', burgundy: 'img/p-hoodie-hinten-burgundy', grey: 'img/p-hoodie-hinten-grey' },
  pants:        { black: 'img/p-pants-black', navy: 'img/p-pants-navy', burgundy: 'img/p-pants-burgundy', grey: 'img/p-pants-grey' },
  pantsHinten:  { black: 'img/p-pants-hinten-black', navy: 'img/p-pants-hinten-navy', burgundy: 'img/p-pants-hinten-burgundy', grey: 'img/p-pants-hinten-grey' },
  beanie:       { black: 'img/p-beanie-black', navy: 'img/p-beanie-navy', burgundy: 'img/p-beanie-burgundy', grey: 'img/p-beanie-grey' },
  // Dieselben Produktbilder im hellen Studio (weiß, gleiche Platzierung). Umschalter „Dark / Light“ auf dem Bild.
  hell: {
    setHinten:    { black: 'img/p-hell-set-hinten-black', navy: 'img/p-hell-set-hinten-navy', burgundy: 'img/p-hell-set-hinten-burgundy', grey: 'img/p-hell-set-hinten-grey' },
    beanie:       { black: 'img/p-hell-beanie-black', navy: 'img/p-hell-beanie-navy', burgundy: 'img/p-hell-beanie-burgundy', grey: 'img/p-hell-beanie-grey' },
    set:          { black: 'img/p-hell-set-black', navy: 'img/p-hell-set-navy', burgundy: 'img/p-hell-set-burgundy', grey: 'img/p-hell-set-grey' },
    hoodie:       { black: 'img/p-hell-hoodie-black', navy: 'img/p-hell-hoodie-navy', burgundy: 'img/p-hell-hoodie-burgundy', grey: 'img/p-hell-hoodie-grey' },
    hoodieHinten: { black: 'img/p-hell-hoodie-hinten-black', navy: 'img/p-hell-hoodie-hinten-navy', burgundy: 'img/p-hell-hoodie-hinten-burgundy', grey: 'img/p-hell-hoodie-hinten-grey' },
    pants:        { black: 'img/p-hell-pants-black', navy: 'img/p-hell-pants-navy', burgundy: 'img/p-hell-pants-burgundy', grey: 'img/p-hell-pants-grey' },
    pantsHinten:  { black: 'img/p-hell-pants-hinten-black', navy: 'img/p-hell-pants-hinten-navy', burgundy: 'img/p-hell-pants-hinten-burgundy', grey: 'img/p-hell-pants-hinten-grey' },
  },
  // beanieFrei = freigestellte Mütze (mit Endung, durchsichtig) beim Hinweis „Free beanie included“
  beanieFrei: { black: 'img/beanie-cut-black.webp', navy: 'img/beanie-cut-navy.webp', burgundy: 'img/beanie-cut-burgundy.webp', grey: 'img/beanie-cut-grey.webp' },

  // Startseite „The Pieces“: freigestellte Teile ohne Hintergrund (schweben auf Schwarz). Beide Karten in derselben Farbe.
  schwebendFarbe: 'burgundy',
  schwebend: {
    hoodie: { navy: 'img/cut-hoodie-navy', burgundy: 'img/cut-hoodie-burgundy', grey: 'img/cut-hoodie-grey' },
    pants:  { navy: 'img/cut-pants-navy', burgundy: 'img/cut-pants-burgundy', grey: 'img/cut-pants-grey' },
  },

  // Modelbilder je Farbe (Nummern aus bildarchiv/photoroom-2026-12): Galerie-Ansicht „Model“, Frau / Mann, vorne + hinten.
  modelFrau:  { black: 'img/m-a11', navy: 'img/m-b03', burgundy: 'img/m-a15', grey: 'img/m-b07' },
  modelFrauHinten: { black: 'img/m-a12', navy: 'img/m-b04', burgundy: 'img/m-a16', grey: 'img/m-b08' },
  modelMann:  { black: 'img/m-b09', navy: 'img/m-b01', burgundy: 'img/m-b13', grey: 'img/m-b05' },

  modelMannHinten: { black: 'img/m-b10', navy: 'img/m-b02', burgundy: 'img/m-b14', grey: 'img/m-b06' },

  // Lookbook (eigene Seite + Vorschau auf der Startseite). Bilder behalten ihr eigenes Format.
  // Text = kleine Beschriftung. Beginnt sie mit der Farbe (Black, Navy, Burgundy, Grey),
  // erscheint das Bild auch auf der Produktseite dieser Farbe.
  lookbook: [
    { bild: 'img/lb-03', text: 'Drop 01 · Corner store' },
    { bild: 'img/lb-02', text: 'Drop 01 · Court' },
    { bild: 'img/lb-04', text: 'Drop 01 · Block' },
    { bild: 'img/lb-06', text: 'Drop 01 · Courtyard' },
    { bild: 'img/lb-05', text: 'Drop 01 · Estate' },
    { bild: 'img/lb-07', text: 'Drop 01 · Walkway' },
    { bild: 'img/lb-01', text: 'Drop 01 · No parking' },
    { bild: 'img/m-b01', text: 'Navy · Shutter' },
    { bild: 'img/m-b05', text: 'Grey · Street' },
    { bild: 'img/m-b09', text: 'Black · Rooftop' },
    { bild: 'img/m-b13', text: 'Burgundy · Garage' },
  ],

  // „Made different“ (Story-Seite): vier Detailfotos (Burgundy)
  details: {
    kleeblatt: 'img/detail-b-clover',
    saum:      'img/detail-b-hem',
    logo:      'img/detail-b-logo',
    hose:      'img/detail-b-pants',
  },
};
