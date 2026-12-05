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
    black:    'img/eigene/99dfe0da-9bab-4060-b7ef-49272e5c46b1-p6fck.jpg',
    navy:     'img/eigene/img-0620-p92ig.jpg',
    burgundy: 'img/eigene/img-0621-pc0pa.jpg',
    grey:     'img/eigene/img-0622-pfqzc.jpg',
  },

  // Bilder im Bereich "Drop 01" (4 Stück, in dieser Reihenfolge)
  //   1 = groß links, 2 = oben Mitte, 3 = unten Mitte, 4 = unten rechts
  teaser: [
    'img/eigene/3b787f99-4440-41ed-ab2b-3d3fb88b584b-p0wxz.jpg',
    'img/eigene/img-0578-pgwue.jpg',
    'img/eigene/a8201d55-212e-431d-bdb5-18872f578394-phgrb.jpg',
    'img/street-navy-duo',
  ],

  // Dunkle Stimmungs-Hintergründe (werden automatisch stark abgedunkelt)
  hintergrund: {
    countdown: 'img/bg-wall',
    story:     'img/bg-sky',
    footer:    'img/bg-asphalt',
  },
};
