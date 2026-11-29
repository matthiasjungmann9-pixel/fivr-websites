/* =========================================================================
   FIVR. Pre-Launch — BILDER
   =========================================================================
   Hier legst du fest, welches Foto wo auf der Seite erscheint.
   Du musst nur diese Datei ändern, nicht die index.html.

   ZWEI MÖGLICHKEITEN:

   1) Optimiertes Bild (empfohlen, lädt schneller am Handy)
      Name OHNE Endung, z. B. 'img/street-black-solo'
      Dazu müssen im Ordner img/ zwei Dateien liegen:
        street-black-solo-800.webp  und  street-black-solo-1600.webp
      Die erzeugst du mit dem Skript "bilder-konvertieren.ps1" (siehe ANLEITUNG.md).

   2) Beliebiges eigenes Bild
      Name MIT Endung, z. B. 'img/eigene/mein-foto.jpg'
      Einfach die Datei hochladen (auch auf Strato) und hier eintragen. Fertig.

   Wichtig: Anführungszeichen und Kommas stehen lassen.
   ========================================================================= */

window.FIVR_BILDER = {

  // Großes Bild ganz oben (Hero)
  hero: 'img/street-black-solo',

  // Vorschaubild im Wartelisten-Formular, je nach gewählter Farbe
  vorschau: {
    black:    'img/black-plain',
    navy:     'img/navy-plain',
    burgundy: 'img/burgundy-plain',
    grey:     'img/grey-plain',
  },

  // Bilder im Bereich "Drop 01" (4 Stück, in dieser Reihenfolge)
  //   1 = groß links, 2 = oben Mitte, 3 = unten Mitte, 4 = unten rechts
  teaser: [
    'img/street-black-women',
    'img/burgundy-plain',
    'img/street-kiosk-trio',
    'img/street-navy-duo',
  ],

  // Dunkle Stimmungs-Hintergründe (werden automatisch stark abgedunkelt)
  hintergrund: {
    countdown: 'img/bg-wall',
    story:     'img/bg-sky',
    footer:    'img/bg-asphalt',
  },
};
