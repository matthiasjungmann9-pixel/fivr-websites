/* =========================================================================
   FIVR. Shop — BILDER
   =========================================================================
   Hier legst du fest, welches Foto wo im Shop erscheint.
   Du musst nur diese Datei ändern, nicht app.js oder index.html.

   ZWEI MÖGLICHKEITEN:

   1) Optimiertes Bild (empfohlen, lädt schneller am Handy)
      Name OHNE Endung, z. B. 'img/street-black-solo'
      Dazu müssen im Ordner img/ zwei Dateien liegen:
        street-black-solo-800.webp  und  street-black-solo-1600.webp
      Die erzeugst du mit dem Skript "bilder-konvertieren.ps1" (siehe ANLEITUNG.md).

   2) Beliebiges eigenes Bild
      Name MIT Endung, z. B. 'img/eigene/mein-foto.jpg'
      Einfach die Datei hochladen (auch auf Strato) und hier eintragen. Fertig.

   ''  (leer) = an dieser Stelle kein Bild.
   Wichtig: Anführungszeichen und Kommas stehen lassen.
   ========================================================================= */

window.FIVR_BILDER = {

  // Startmenü (erste Seite nach dem Intro)
  menue: {
    hintergrund: 'img/bg-sky',            // leichtes Akzentbild, wird stark abgedunkelt
    // Vorschaubild, das am Desktop beim Drüberfahren über einen Menüpunkt erscheint ('' = keins)
    vorschau: {
      shop:     '',
      lookbook: '',
      story:    '',
      drop:     '',
    },
  },

  // Shop: kleines Intro ganz oben (großes Foto hinter "Heavyweight Tracksuit"), darunter kommen die Produkte
  shopIntro: 'img/bg-asphalt',

  // Shop oben: Model im Tracksuit, Bild wechselt mit der gewählten Farbe
  // (am besten 4 Fotos mit gleichem Hintergrund und gleicher Pose)
  shopKonfigurator: {
    black:    'img/eigene/08d5a59a-b37f-4158-baef-4539a11659b7-p03dd.jpg',
    navy:     'img/eigene/a027187e-702f-4471-9851-7c4dd5a1cd03-p0n2k.jpg',
    burgundy: 'img/eigene/e36b9e4f-47ef-40f8-a6d6-6c63034d12f6-qalft.jpg',
    grey:     'img/eigene/97e0aa14-5186-4315-a8d1-8e88d0108fa8-p13ar.jpg',
  },

  // Seite "Drop 01": wechselnde Bilder ganz oben (bild = Foto, text = Beschriftung darunter)
  heroSlider: [
    { bild: 'img/eigene/08d5a59a-b37f-4158-baef-4539a11659b7-p03dd.jpg', text: 'Black' },
    { bild: 'img/eigene/a027187e-702f-4471-9851-7c4dd5a1cd03-p0n2k.jpg', text: 'Navy' },
    { bild: 'img/eigene/97e0aa14-5186-4315-a8d1-8e88d0108fa8-p13ar.jpg', text: 'Grey' },
  ],

  // Fotos je Farbe. Werden für Startseite, Shop-Karten, Produktseiten und Warenkorb genutzt.
  //   street       = Hauptfoto mit Model (Startseite, Set-Karte "Model", erstes Bild auf der Set-Seite)
  //   street2      = zusätzliches Model-Foto auf der Set-Seite
  //   plain        = helles Produktfoto vorne + hinten (Karte "Plain", Warenkorb)
  //   hoodieVorne / hoodieHinten / hoseVorne / flatlay = Einzelteile
  //   studioVorne / studioHinten / studioFrau          = Model im Studio
  //   beanieKarte  = Foto für die Beanie-Karte ('' = elegante Kleeblatt-Grafik)
  //   beanieGalerie = weitere Fotos auf der Beanie-Seite
  farben: {
    black: {
      street: 'img/street-black-solo',      street2: 'img/street-black-women',
      plain: 'img/black-plain',
      hoodieVorne: 'img/black-hoodie-front', hoodieHinten: 'img/black-hoodie-back',
      hoseVorne: 'img/black-pants-front',    flatlay: 'img/black-flatlay',
      studioVorne: 'img/black-studio-front', studioHinten: 'img/black-studio-back', studioFrau: 'img/black-studio-women',
      beanieKarte: '', beanieGalerie: [],
    },
    navy: {
      street: 'img/street-navy-solo',       street2: 'img/street-navy-duo',
      plain: 'img/navy-plain',
      hoodieVorne: 'img/navy-hoodie-front', hoodieHinten: 'img/navy-hoodie-back',
      hoseVorne: 'img/navy-pants-front',    flatlay: 'img/navy-flatlay',
      studioVorne: 'img/navy-studio-front', studioHinten: 'img/navy-studio-back', studioFrau: 'img/navy-studio-women',
      beanieKarte: '', beanieGalerie: [],
    },
    burgundy: {
      street: 'img/burgundy-studio-beanie', street2: '',
      plain: 'img/burgundy-plain',
      hoodieVorne: 'img/burgundy-hoodie-front', hoodieHinten: 'img/burgundy-hoodie-back',
      hoseVorne: 'img/burgundy-pants-front',    flatlay: 'img/burgundy-flatlay',
      studioVorne: 'img/burgundy-studio-front', studioHinten: '', studioFrau: 'img/burgundy-studio-women',
      beanieKarte: '', beanieGalerie: ['img/burgundy-studio-beanie'],
    },
    grey: {
      street: 'img/street-kiosk-trio',      street2: '',
      plain: 'img/grey-plain',
      hoodieVorne: 'img/grey-hoodie-front', hoodieHinten: 'img/grey-hoodie-back',
      hoseVorne: 'img/grey-pants-front',    flatlay: 'img/grey-flatlay',
      studioVorne: 'img/grey-studio-front', studioHinten: 'img/grey-studio-back', studioFrau: 'img/grey-studio-women',
      beanieKarte: '', beanieGalerie: [],
    },
  },

  // Startseite "The Set": Bild mit den Detail-Punkten.
  // Achtung: Die Punkte sind genau auf dieses Foto ausgerichtet.
  theSet: 'img/black-plain',

  // Startseite: Lookbook-Vorschau (5 Bilder, das erste ist groß)
  lookbookVorschau: [
    'img/street-navy-duo',
    'img/street-black-women',
    'img/street-kiosk-trio',
    'img/grey-studio-back',
    'img/burgundy-studio-beanie',
  ],

  // Lookbook-Seite (beliebig viele; text = kleine Beschriftung beim Drüberfahren)
  lookbook: [
    { bild: 'img/street-black-solo',      text: 'Black' },
    { bild: 'img/burgundy-studio-beanie', text: 'Burgundy' },
    { bild: 'img/street-navy-solo',       text: 'Navy' },
    { bild: 'img/street-kiosk-trio',      text: 'Black · Grey' },
    { bild: 'img/street-black-women',     text: 'Black' },
    { bild: 'img/street-navy-duo',        text: 'Navy' },
    { bild: 'img/grey-studio-back',       text: 'Grey' },
    { bild: 'img/burgundy-studio-front',  text: 'Burgundy' },
    { bild: 'img/navy-studio-women',      text: 'Navy' },
    { bild: 'img/black-studio-back',      text: 'Black' },
  ],

  // Story-Seite: Foto neben dem Text
  story: 'img/street-navy-duo',

  // Dunkle Stimmungs-Hintergründe (werden automatisch stark abgedunkelt)
  hintergrund: {
    theSet:     'img/bg-garage',
    story:      'img/bg-sky',
    storyText:  'img/bg-wall',
    newsletter: 'img/bg-wall',
    footer:     'img/bg-asphalt',
  },
};
