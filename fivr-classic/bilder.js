/* =========================================================================
   FIVR. Drop 01 (Vorbestellung) — BILDER
   =========================================================================
   Name OHNE Endung (z. B. 'img/hero') = zwei Dateien im Ordner img/:
     hero-800.webp und hero-1600.webp  (lädt schnell am Handy)
   Anführungszeichen und Kommas stehen lassen.
   Wichtig: alle vier Farben mit gleicher Perspektive, gleicher Größe und gleichem Boden.
   ========================================================================= */

window.FIVR_BILDER = {

  // Erster Bildschirm (großes Kampagnenbild)
  hero: 'img/hero',

  // Komplettes Set je Farbe (Tracksuit-Galerie, „Four colorways“, Tasche)
  set:    { black: 'img/set-black',    navy: 'img/set-navy',    burgundy: 'img/set-burgundy',    grey: 'img/set-grey' },
  // Einzelteile je Farbe (Galerie, Karten, Produktseiten)
  hoodie: { black: 'img/hoodie-black', navy: 'img/hoodie-navy', burgundy: 'img/hoodie-burgundy', grey: 'img/hoodie-grey' },
  pants:  { black: 'img/pants-black',  navy: 'img/pants-navy',  burgundy: 'img/pants-burgundy',  grey: 'img/pants-grey' },
  // Model im Studio je Farbe (zweites Galeriebild)
  model:  { black: 'img/model-black',  navy: 'img/model-navy',  burgundy: 'img/model-burgundy',  grey: 'img/model-grey' },
  // Gratis-Beanie je Farbe
  beanie: { black: 'img/beanie-black', navy: 'img/beanie-navy', burgundy: 'img/beanie-burgundy', grey: 'img/beanie-grey' },

  // „Made different“: drei Detailfotos
  details: {
    kleeblatt: 'img/detail-clover',
    zipper:    'img/detail-zip',
    ruecken:   'img/detail-back',
  },
};
