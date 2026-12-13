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
  hero: 'img/m-b05',

  // Produktbilder auf Beton (Photoroom, 1600 × 2400, alle gleich zugeschnitten), je Farbe
  set:        { black: 'img/p-set-black', navy: 'img/p-set-navy', burgundy: 'img/p-set-burgundy', grey: 'img/p-set-grey' },
  setBeanie:  { black: 'img/p-setbeanie-black', navy: 'img/p-setbeanie-navy', burgundy: 'img/p-setbeanie-burgundy', grey: 'img/p-setbeanie-grey' },
  hoodie:     { black: 'img/p-hoodie-black', navy: 'img/p-hoodie-navy', burgundy: 'img/p-hoodie-burgundy', grey: 'img/p-hoodie-grey' },
  hoodieHinten: { black: 'img/p-hoodie-hinten-black', navy: 'img/p-hoodie-hinten-navy', burgundy: 'img/p-hoodie-hinten-burgundy', grey: 'img/p-hoodie-hinten-grey' },
  pants:      { black: 'img/p-pants-black', navy: 'img/p-pants-navy', burgundy: 'img/p-pants-burgundy', grey: 'img/p-pants-grey' },
  pantsHinten: { black: 'img/p-pants-hinten-black', navy: 'img/p-pants-hinten-navy', burgundy: 'img/p-pants-hinten-burgundy', grey: 'img/p-pants-hinten-grey' },
  // beanieFrei = freigestellte Mütze (mit Endung, durchsichtig) beim Hinweis „Free beanie included“
  beanieFrei: { black: 'img/beanie-cut-black.webp', navy: 'img/beanie-cut-navy.webp', burgundy: 'img/beanie-cut-burgundy.webp', grey: 'img/beanie-cut-grey.webp' },
  beanie:     { black: 'img/p-beanie-black', navy: 'img/p-beanie-navy', burgundy: 'img/p-beanie-burgundy', grey: 'img/p-beanie-grey' },

  // Modelbilder je Farbe (Nummern aus bildarchiv/photoroom-2026-12). Reihenfolge in der Galerie steht in app.js (VIEWS).
  model:    { black: 'img/m-b09', navy: 'img/m-b01', burgundy: 'img/m-b13', grey: 'img/m-b05' },
  ruecken:  { black: 'img/m-b10', navy: 'img/m-b02', burgundy: 'img/m-b14', grey: 'img/m-b06' },
  model2:   { black: 'img/m-a11', navy: 'img/m-b03', burgundy: 'img/m-a15', grey: 'img/m-b07' },
  ruecken2: { black: 'img/m-a12', navy: 'img/m-b04', burgundy: 'img/m-b16', grey: 'img/m-b08' },
  model3:   { black: 'img/m-a09', navy: 'img/m-a01', burgundy: 'img/m-a13', grey: 'img/m-a05' },
  ruecken3: { black: 'img/m-a10', navy: 'img/m-a02', burgundy: 'img/m-a14', grey: 'img/m-a06' },

  // Lookbook (eigene Seite + Vorschau auf der Startseite).
  // Text = kleine Beschriftung. Beginnt sie mit der Farbe (Black, Navy, Burgundy, Grey),
  // erscheint das Bild auch auf der Produktseite dieser Farbe.
  lookbook: [
    { bild: 'img/m-b01', text: 'Navy · Shutter' },
    { bild: 'img/m-b05', text: 'Grey · Street' },
    { bild: 'img/m-b09', text: 'Black · Rooftop' },
    { bild: 'img/m-b13', text: 'Burgundy · Garage' },
    { bild: 'img/m-c03', text: 'Burgundy · Underpass' },
    { bild: 'img/m-b03', text: 'Navy · Rooftop' },
    { bild: 'img/m-b07', text: 'Grey · Garage' },
    { bild: 'img/m-b10', text: 'Black · Street' },
    { bild: 'img/m-b14', text: 'Burgundy · Rooftop' },
    { bild: 'img/m-b02', text: 'Navy · Street' },
    { bild: 'img/m-b08', text: 'Grey · Rooftop' },
    { bild: 'img/m-b16', text: 'Burgundy · Shutter' },
    { bild: 'img/m-b04', text: 'Navy · Garage' },
    { bild: 'img/m-b06', text: 'Grey · Shutter' },
    { bild: 'img/m-a03', text: 'Navy · Studio' },
    { bild: 'img/m-a07', text: 'Grey · Studio' },
    { bild: 'img/m-a11', text: 'Black · Studio' },
    { bild: 'img/m-a15', text: 'Burgundy · Studio' },
    { bild: 'img/m-a04', text: 'Navy · Back' },
    { bild: 'img/m-a08', text: 'Grey · Back' },
    { bild: 'img/m-a12', text: 'Black · Back' },
    { bild: 'img/m-a16', text: 'Burgundy · Back' },
  ],

  // „Made different“ (Story-Seite): drei Detailfotos
  details: {
    kleeblatt: 'img/detail-clover',
    zipper:    'img/detail-zip',
    ruecken:   'img/detail-back',
  },
};
