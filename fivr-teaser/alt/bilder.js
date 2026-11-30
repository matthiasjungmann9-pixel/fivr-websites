/* =========================================================================
   FIVR. Teaser (Coming soon) — BILDER für das ALTE Design (Ordner alt/)
   Die Bilder liegen im Ordner darüber, deshalb beginnen die Pfade mit ../img/
   =========================================================================
   Hier legst du fest, welches Foto wo auf der Teaser-Seite erscheint.
   Du musst nur diese Datei ändern, nicht die index.html.

   ZWEI MÖGLICHKEITEN:

   1) Optimiertes Bild (empfohlen, lädt schneller am Handy)
      Name OHNE Endung, z. B. 'img/street-black-solo'
      Dazu müssen im Ordner img/ zwei Dateien liegen:
        street-black-solo-800.webp  und  street-black-solo-1600.webp

   2) Beliebiges eigenes Bild
      Name MIT Endung, z. B. 'img/eigene/mein-foto.jpg'
      Einfach die Datei hochladen und hier eintragen. Fertig.

   Wichtig: Anführungszeichen und Kommas stehen lassen.
   ========================================================================= */

window.FIVR_BILDER = {

  // Hintergrund ganz oben: diese Fotos wechseln sich langsam ab (stark abgedunkelt)
  hintergrund: [
    '../img/street-black-solo',
    '../img/street-navy-duo',
  ],

  // "Pick your fit": Foto je Farbe (wechselt mit der gewählten Farbe). Am besten helle Produktfotos.
  farben: {
    black:    '../img/black-plain',
    navy:     '../img/navy-plain',
    burgundy: '../img/burgundy-plain',
    grey:     '../img/grey-plain',
  },

  // "Sneak peek": die kleinen Vorschau-Bilder (text = Beschriftung darunter)
  vorschau: [
    { bild: '../img/street-black-women', text: 'Black' },
    { bild: '../img/street-navy-solo',   text: 'Navy' },
    { bild: '../img/street-kiosk-trio',  text: 'Grey' },
  ],

  // Das letzte Vorschau-Bild ist "geheim": stark verschwommen, erst am Drop-Tag zu sehen
  geheim: '../img/black-studio-back',

  // Hintergrund im Footer (wird stark abgedunkelt)
  footer: '../img/bg-asphalt',
};
