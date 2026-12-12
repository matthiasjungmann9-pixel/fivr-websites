/* =========================================================================
   FIVR. Drop 01 (klassisches Design) — BILDER
   =========================================================================
   Name OHNE Endung (z. B. 'img/kampagne') = zwei Dateien im Ordner img/:
     kampagne-800.webp und kampagne-1600.webp  (lädt schnell am Handy)
   Name MIT Endung (z. B. 'img/eigene/foto.jpg') = Datei wird so verwendet.
   Anführungszeichen und Kommas stehen lassen.
   ========================================================================= */

window.FIVR_BILDER = {

  // Erster Bildschirm. Handy: nur „bild“. Desktop: „bild“ links + „desktop“ rechts.
  kampagne: {
    bild:    'img/kampagne',
    desktop: 'img/navy-subway',
  },

  // Fotos je Farbe (Tracksuit-Bereich, Produktseiten, Warenkorb)
  //   studio = Model vorne (helles Studio), ruecken = Rückseite, szene = Streetfoto,
  //   set/hoodie/pants = Produkt auf hellgrauem Grund, beanie = Gratis-Beanie
  farben: {
    black:    { studio: 'img/black-studio',    ruecken: 'img/black-back',    szene: 'img/kampagne',       set: 'img/tracksuit-black',    hoodie: 'img/hoodie-black',    pants: 'img/pants-black',    beanie: 'img/beanie-black' },
    navy:     { studio: 'img/navy-studio',     ruecken: 'img/navy-back',     szene: 'img/navy-subway',    set: 'img/tracksuit-navy',     hoodie: 'img/hoodie-navy',     pants: 'img/pants-navy',     beanie: 'img/beanie-navy' },
    burgundy: { studio: 'img/burgundy-studio', ruecken: 'img/burgundy-back', szene: 'img/burgundy-walk',  set: 'img/tracksuit-burgundy', hoodie: 'img/hoodie-burgundy', pants: 'img/pants-burgundy', beanie: 'img/beanie-burgundy' },
    grey:     { studio: 'img/grey-studio',     ruecken: 'img/grey-back',     szene: 'img/grey-underpass', set: 'img/tracksuit-grey',     hoodie: 'img/hoodie-grey',     pants: 'img/pants-grey',     beanie: 'img/beanie-grey' },
  },

  // „Four colorways. One signature.“ (Reihenfolge: Black, Navy, Burgundy, Grey)
  colorways: ['img/black-studio', 'img/navy-woman', 'img/burgundy-woman', 'img/grey-studio'],

  // „Made different“: Detailfotos
  details: {
    zipper:    'img/detail-zip',
    stoff:     'img/detail-stack',
    hose:      'img/detail-pants',
    kleeblatt: 'img/black-back',
  },

  // Bildstreifen „Worn in the city“
  stadt: ['img/navy-wall', 'img/grey-underpass', 'img/burgundy-wall', 'img/navy-subway'],

  // Dunkle Hintergründe (werden automatisch abgedunkelt)
  hintergrund: {
    story: 'img/bg-rooftop',
  },
};
