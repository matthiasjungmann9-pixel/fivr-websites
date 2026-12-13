# 3D-Logo (Blender)

`logo.py` baut das FIVR.-Logo (Original-Kleeblatt aus `#leaf` + Schrift Anton) in Blender als 3D-Modell
und rendert eine Drehung: Modus „clover“ = nur das Kleeblatt dreht sich 360°, FIVR. bleibt stehen (so auf der Website); „full“ = ganzes Logo.

Rendern (Blender 5.2, ohne Oberfläche):

    blender -b --factory-startup -P logo.py -- clover.svg anton.ttf <ausgabeordner> 160 480 120 render clover

`anton.ttf` = `fivr-classic/fonts/anton-400.woff2` nach TTF umgewandelt (fontTools).
Aus den 120 PNG-Bildern wird `fivr-classic/img/logo-3d.webp` (animiert, transparent, 312 px breit, 20 Bilder/s)
und `logo-3d-still.webp` (Standbild für „Bewegung reduzieren“).
