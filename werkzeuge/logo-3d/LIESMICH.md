# 3D-Logo (Blender)

`logo.py` baut das FIVR.-Logo (Original-Kleeblatt aus `#leaf` + Schrift Anton) in Blender als 3D-Modell
und rendert eine Drehung von −90° bis +90° (immer lesbar, nahtlose Schleife).

Rendern (Blender 5.2, ohne Oberfläche):

    blender -b --factory-startup -P logo.py -- clover.svg anton.ttf <ausgabeordner> 120 420 120

`anton.ttf` = `fivr-classic/fonts/anton-400.woff2` nach TTF umgewandelt (fontTools).
Aus den 120 PNG-Bildern wird `fivr-classic/img/logo-3d.webp` (animiert, transparent, 312 px breit, 20 Bilder/s)
und `logo-3d-still.webp` (Standbild für „Bewegung reduzieren“).
