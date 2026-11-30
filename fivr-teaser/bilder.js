/* =========================================================================
   FIVR. Teaser (Coming soon) — BILDER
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

  // "Sneak peek": diese Bilder fliegen beim Runterscrollen ein (text = Beschriftung)
  vorschau: [
    { bild: 'img/eigene/08d5a59a-b37f-4158-baef-4539a11659b7-p03dd.jpg', text: 'Black' },
    { bild: 'img/street-navy-solo', text: 'Navy' },
    { bild: 'img/street-black-women', text: 'Black' },
    { bild: 'img/street-kiosk-trio', text: 'Grey' },
    { bild: 'img/street-navy-duo', text: 'Navy' },
  ],

  // Das letzte Bild ist "geheim": stark verschwommen mit "Locked – Revealed 12.12."
  geheim: 'img/black-studio-back',
};
