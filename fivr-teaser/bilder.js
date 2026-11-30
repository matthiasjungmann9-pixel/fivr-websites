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
    { bild: 'img/eigene/3b787f99-4440-41ed-ab2b-3d3fb88b584b-p0wxz.jpg', text: 'Black' },
    { bild: 'img/eigene/a027187e-702f-4471-9851-7c4dd5a1cd03-p0n2k.jpg', text: 'Navy' },
    { bild: 'img/eigene/b9bd6440-7d06-4d07-9ce7-0929acb260fe-p19qd.jpg', text: 'Navy' },
    { bild: 'img/eigene/97e0aa14-5186-4315-a8d1-8e88d0108fa8-p13ar.jpg', text: 'Grey' },
    { bild: 'img/eigene/0206ac00-d5dc-4808-a52d-9d1b0453e563-p1f0z.jpg', text: 'Grey' },
    { bild: 'img/eigene/fivr-red-trackie-s5vgh', text: 'Burgundy' },
    { bild: 'img/eigene/fivr-red-trackie-girl-s6ahl', text: 'Burgundy' },
  ],

  // Das letzte Bild ist "geheim": stark verschwommen mit "Locked – Revealed 12.12."
  geheim: '',
};
