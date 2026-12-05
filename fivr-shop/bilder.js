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
    hintergrund: 'img/eigene/img-0499-rn014.jpg',            // leichtes Akzentbild, wird stark abgedunkelt
    // Vorschaubild, das am Desktop beim Drüberfahren über einen Menüpunkt erscheint ('' = keins)
    vorschau: {
      shop:     '',
      lookbook: '',
      story:    '',
      drop:     '',
    },
  },

  // Shop: kleines Intro ganz oben (großes Foto hinter "Heavyweight Tracksuit"), darunter kommen die Produkte
  shopIntro: 'img/eigene/img-0499-sngwq.jpg',

  // Shop oben: Model im Tracksuit, Bild wechselt mit der gewählten Farbe
  // (am besten 4 Fotos mit gleichem Hintergrund und gleicher Pose)
  shopKonfigurator: {
    black:    'img/eigene/08d5a59a-b37f-4158-baef-4539a11659b7-p03dd.jpg',
    navy:     'img/eigene/a027187e-702f-4471-9851-7c4dd5a1cd03-p0n2k.jpg',
    burgundy: 'img/eigene/e36b9e4f-47ef-40f8-a6d6-6c63034d12f6-qalft.jpg',
    grey:     'img/eigene/97e0aa14-5186-4315-a8d1-8e88d0108fa8-p13ar.jpg',
  },

  // Seite "Drop 01": wechselnde Bilder ganz oben (bild = Foto, text = Beschriftung darunter)
  // FIVR COMMUNITY VOTE: die Optionen der aktuellen Umfrage. Je Option ein Bild (optional, z. B. Mockup) und
  // als Text: 'Name | #Farbe | kurze Beschreibung' (Farbe und Beschreibung optional), z. B. 'Forest Green | #1d3a2b'.
  // Die Frage, der Zeitraum und der Gewinner stehen in texte.js unter abstimmung.
  abstimmung: [
    { bild: '', text: 'Chocolate | #3f2a20' },
    { bild: '', text: 'Olive | #4a4d2c' },
    { bild: '', text: 'Stone | #b6ac9a' },
    { bild: '', text: 'Forest | #1d3a2b' },
  ],

  // Frühere Abstimmungen („Past community votes“). Text: 'Titel | Gewinner | Drop | Info', Bild = Gewinner.
  abstimmungArchiv: [],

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
      street: 'img/eigene/08d5a59a-b37f-4158-baef-4539a11659b7-p03dd.jpg',      street2: 'img/eigene/3b787f99-4440-41ed-ab2b-3d3fb88b584b-p0wxz.jpg',
      plain: 'img/eigene/99dfe0da-9bab-4060-b7ef-49272e5c46b1-qdh69.jpg',
      hoodieVorne: 'img/eigene/4ca05397-3d4a-4fb4-89b7-802c46d981c2-qdnr2.jpg', hoodieHinten: 'img/eigene/a74f4d06-5c15-45aa-b31f-2f8916637993-qdt31.jpg',
      hoseVorne: 'img/eigene/0a55d816-7790-4b89-b00c-c4d279b01d2e-qe0pk.jpg',    flatlay: 'img/eigene/f899842f-d555-4378-b645-fed7925026b4-qe69j.jpg',
      studioVorne: '', studioHinten: 'img/eigene/af593a18-bd74-455c-96d4-291ee9934535-qelgr.jpg', studioFrau: 'img/eigene/c23f59bd-da72-4558-892a-aa62a1445705-qep16.jpg',
      beanieKarte: 'img/eigene/a0737f9c-2c5c-4b5d-9291-7e58e5be4658-qext1.jpg', beanieGalerie: ['img/eigene/a0737f9c-2c5c-4b5d-9291-7e58e5be4658-qext1.jpg'],
    },
    navy: {
      street: 'img/eigene/a027187e-702f-4471-9851-7c4dd5a1cd03-p0n2k.jpg',       street2: 'img/eigene/b9bd6440-7d06-4d07-9ce7-0929acb260fe-p19qd.jpg',
      plain: 'img/eigene/img-0620-qgn0n.jpg',
      hoodieVorne: 'img/eigene/6f5342ce-7029-4a99-aa54-41891fe265d7-qgr0w.jpg', hoodieHinten: 'img/eigene/dc87caee-6d92-42e2-9e43-52a72be39657-qgua4.jpg',
      hoseVorne: 'img/eigene/f36e6b54-951c-4b72-aace-6ae179b218b3-qgxq6.jpg',    flatlay: 'img/eigene/d5bfeaf8-cb08-405d-80ca-c47c6d245bd0-qh1o6.jpg',
      studioVorne: '', studioHinten: 'img/navy-studio-back', studioFrau: '',
      beanieKarte: 'img/eigene/img-0567-sc6jg.jpg', beanieGalerie: ['img/eigene/img-0567-sc6jg.jpg'],
    },
    burgundy: {
      street: 'img/eigene/e36b9e4f-47ef-40f8-a6d6-6c63034d12f6-qalft.jpg', street2: 'img/eigene/664ca41a-51e3-4a81-acb6-0a85ae81211d-qipva.jpg',
      plain: 'img/eigene/8af4bb4a-958b-4fab-a8cb-30bdfc8b7506-r5hn3.jpg',
      hoodieVorne: 'img/eigene/227cff4b-0017-4685-8309-c6e94f123546-qvhc8.jpg', hoodieHinten: 'img/eigene/c2773e7a-8a40-4379-8732-3c2aa8578d49-qxkbm.jpg',
      hoseVorne: 'img/eigene/f152aef3-6464-4f18-b7aa-59fea95f03e8-r0ruc.jpg',    flatlay: 'img/eigene/1fd6cbd6-8640-4a59-8d7a-0dc152a76645-r33nd.jpg',
      studioVorne: '', studioHinten: '', studioFrau: '',
      beanieKarte: 'img/eigene/6fa7878e-2f65-4606-bff1-36c7e29e175f-sceor.jpg', beanieGalerie: ['img/eigene/6fa7878e-2f65-4606-bff1-36c7e29e175f-qx3gk.jpg'],
    },
    grey: {
      street: 'img/eigene/97e0aa14-5186-4315-a8d1-8e88d0108fa8-p13ar.jpg',      street2: 'img/eigene/0206ac00-d5dc-4808-a52d-9d1b0453e563-r4gjs.jpg',
      plain: 'img/eigene/dece086e-64a6-45c5-b4bb-daabc3d0f60e-rahgr.jpg',
      hoodieVorne: 'img/eigene/9e9c7a14-0072-4571-a504-16422bfe3804-rd11e.jpg', hoodieHinten: 'img/eigene/57852c6b-e5c9-4513-b1ef-330600ce2b6d-rd5fu.jpg',
      hoseVorne: 'img/eigene/0892912b-94c0-4862-8870-5e9f19b37512-rd92p.jpg',    flatlay: 'img/eigene/bcb8e012-b65b-446f-85a2-91cff10d291d-rjk0t.jpg',
      studioVorne: '', studioHinten: '', studioFrau: '',
      beanieKarte: 'img/eigene/c46edaf5-29ce-478f-8ab5-dce8433cc43f-rk6ec.jpg', beanieGalerie: ['img/eigene/c46edaf5-29ce-478f-8ab5-dce8433cc43f-rk6ec.jpg'],
    },
  },

  // Startseite "The Set": Bild mit den Detail-Punkten.
  // Achtung: Die Punkte sind genau auf dieses Foto ausgerichtet.
  theSet: 'img/eigene/img-0620-rl0um.jpg',

  // Startseite: Lookbook-Vorschau (5 Bilder, das erste ist groß)
  lookbookVorschau: [
    '',
    '',
    '',
    '',
    '',
  ],

  // Lookbook-Seite (beliebig viele; text = kleine Beschriftung beim Drüberfahren)
  lookbook: [
    { bild: 'img/eigene/img-0499-rn014.jpg', text: 'Black' },
    { bild: 'img/eigene/img-0500-rna4p.jpg', text: 'Burgundy' },
    { bild: 'img/eigene/img-7458-rnwx8.jpg', text: 'Navy' },
    { bild: '', text: 'Black · Grey' },
    { bild: '', text: 'Black' },
    { bild: 'img/street-navy-duo', text: 'Navy' },
    { bild: '', text: 'Grey' },
    { bild: '', text: 'Burgundy' },
    { bild: '', text: 'Navy' },
    { bild: '', text: 'Black' },
  ],

  // Story-Seite: Foto neben dem Text
  story: 'img/eigene/img-7458-rnwx8.jpg',

  // Dunkle Stimmungs-Hintergründe (werden automatisch stark abgedunkelt)
  hintergrund: {
    theSet:     'img/bg-garage',
    story:      'img/bg-sky',
    storyText:  'img/bg-wall',
    newsletter: 'img/bg-wall',
    footer:     'img/bg-asphalt',
  },
};
