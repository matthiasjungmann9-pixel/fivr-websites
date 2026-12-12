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
  hero: 'img/hero',

  // Produktbilder auf dunklem Studioboden, je Farbe
  set:    { black: 'img/set-black',           navy: 'img/set-navy',           burgundy: 'img/set-burgundy',           grey: 'img/set-grey' },
  hoodie: { black: 'img/hoodie-black',        navy: 'img/hoodie-navy',        burgundy: 'img/hoodie-burgundy',        grey: 'img/hoodie-grey' },
  pants:  { black: 'img/pants-black',         navy: 'img/pants-navy',         burgundy: 'img/pants-burgundy',         grey: 'img/pants-grey' },
  // beanieFrei = freigestellte Mütze (mit Endung, durchsichtig) beim Hinweis „Free beanie included“
  beanieFrei: { black: 'img/beanie-cut-black.webp', navy: 'img/beanie-cut-navy.webp', burgundy: 'img/beanie-cut-burgundy.webp', grey: 'img/beanie-cut-grey.webp' },
  beanie: { black: 'img/beanie-studio-black', navy: 'img/beanie-studio-navy', burgundy: 'img/beanie-studio-burgundy', grey: 'img/beanie-studio-grey' },

  // Weitere Ansichten je Farbe (Galerie: „Model“, „Back“, „Street“).
  // model = erstes Bild der Tracksuit-Auswahl. Alle vier gleich: Studio, Person gleich groß, Füße auf gleicher Höhe.
  model:   { black: 'img/model-black', navy: 'img/model-navy',  burgundy: 'img/model-burgundy', grey: 'img/model-grey' },
  ruecken: { black: 'img/black-back',  navy: 'img/navy-back',   burgundy: 'img/burgundy-back',  grey: 'img/grey-back' },
  strasse: { black: 'img/kampagne',    navy: 'img/navy-subway', burgundy: 'img/burgundy-wall',  grey: 'img/hero' },

  // Lookbook (eigene Seite + Vorschau auf der Startseite).
  // Text = kleine Beschriftung. Beginnt sie mit der Farbe (Black, Navy, Burgundy, Grey),
  // erscheint das Bild auch auf der Produktseite dieser Farbe.
  lookbook: [
    { bild: 'img/kampagne',       text: 'Black · Parking level' },
    { bild: 'img/navy-subway',    text: 'Navy · Subway' },
    { bild: 'img/burgundy-walk',  text: 'Burgundy · Studio' },
    { bild: 'img/navy-wall',      text: 'Navy · Concrete' },
    { bild: 'img/burgundy-man',   text: 'Burgundy · Front' },
    { bild: 'img/navy-woman',     text: 'Navy · Studio' },
    { bild: 'img/hero',           text: 'Grey · Underpass' },
    { bild: 'img/burgundy-back',  text: 'Burgundy · Back' },
    { bild: 'img/navy-man',       text: 'Navy · Front' },
    { bild: 'img/burgundy-woman', text: 'Burgundy · Walk' },
    { bild: 'img/navy-back',      text: 'Navy · Back' },
    { bild: 'img/burgundy-wall',  text: 'Burgundy · Wall' },
  ],

  // „Made different“ (Story-Seite): drei Detailfotos
  details: {
    kleeblatt: 'img/detail-clover',
    zipper:    'img/detail-zip',
    ruecken:   'img/detail-back',
  },
};
