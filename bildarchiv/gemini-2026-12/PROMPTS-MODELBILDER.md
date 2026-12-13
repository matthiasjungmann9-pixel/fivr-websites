# Prompts für neue Modelbilder (Gemini)

Stand 13.12.2026. Für die vier Drop-01-Farben **Navy, Grey, Black, Burgundy**.
Die Plain-Bilder liegen in `plain/<farbe>/`, die Hintergründe in `hintergruende/`.

## So gehst du vor

1. Neuen Gemini-Chat öffnen (pro Farbe ein eigener Chat, dann bleibt das Model gleich).
2. Diese Bilder **anhängen** (aus `plain/<farbe>/`):
   - `set-vorne.jpg` (bei Black `set-vorne-1.jpg`)
   - `hoodie-hinten.jpg`
   - `hose-vorne.jpg`
   - `beanie.jpg` (nur bei Shots mit Beanie)
   - dazu **ein** Hintergrund aus `hintergruende/` (steht bei jedem Shot dabei)
3. Erst den **Grund-Prompt** einfügen, dann den **Shot-Prompt** darunter.
   In beiden `[FARBE]` und `[KLEEBLATT]` ersetzen (Tabelle unten).
4. Für die nächsten Shots im **selben Chat** bleiben und nur den neuen Shot-Prompt schicken
   plus: „Same model, same face, same hair, same lighting as before.“
5. Ergebnis gegen die **Prüfliste** unten checken. Falsches Kleeblatt oder falsche Schrift = neu machen.

| Farbe | `[FARBE]` | `[KLEEBLATT]` | Kordeln |
|---|---|---|---|
| Navy | deep navy blue | black | navy (Ton in Ton) |
| Grey | heather grey melange | black | grey (Ton in Ton) |
| Black | jet black | white | white |
| Burgundy | deep burgundy / oxblood | black | burgundy (Ton in Ton) |

---

## Grund-Prompt (immer zuerst)

```
Create a photorealistic fashion campaign photo for the streetwear brand FIVR.
The model wears EXACTLY the garments shown in the attached product photos. Copy them 1:1 –
do not redesign, simplify, recolor or add anything.

Garments ([FARBE], heavyweight 420 gsm French terry cotton, matte, slightly brushed texture):
- Oversized boxy zip hoodie, dropped shoulders, ribbed cuffs and hem, slightly cropped,
  silver metal zipper, kangaroo pocket. Small "FIVR." logo in script lettering embroidered
  tone-on-tone on the left chest (appears on the RIGHT side of the image when seen from the front).
- Back of hoodie: one large five-leaf clover in [KLEEBLATT], every leaf heart-shaped,
  screen-printed with a raised embroidered outline, centered between the shoulder blades.
  Small script text "SEDUCTIVE SUCCESS" embroidered at the lower right of the back.
- Wide-leg straight sweatpants, elastic waistband with drawstrings, full length touching the shoe.
  ONE five-leaf clover in [KLEEBLATT] on the front of the wearer's RIGHT thigh
  (appears on the LEFT side of the image). Small "FIVR." script logo at the front of the left hip.

Rules: exactly one clover on the pants, exactly five heart-shaped leaves per clover,
logo spelled "FIVR." with a dot, no other logos, no extra text, no watermarks.
Natural skin, realistic hands, realistic fabric folds and weight.
Shot on a full-frame camera, 50 mm lens, f/4, soft natural contrast, slightly muted colours,
premium editorial look. Portrait format 4:5.
Model: young man, early 20s, slim athletic build, short dark hair, neutral confident expression,
clean white low-top sneakers.
Use the attached background photo as the location – keep its perspective and light.
```

> Für ein weibliches Model die Zeile „Model: …“ ersetzen durch:
> `Model: young woman, early 20s, slim build, dark hair in a low bun, neutral confident expression, clean white low-top sneakers.`

---

## Die Shots

Alle Shots einer Farbe gleich aufbauen, damit sie auf der Website zusammenpassen:
**Ganzkörper, Kamera auf Hüfthöhe, Füße immer an derselben Stelle im unteren Bildfünftel, gleicher Abstand zum Bildrand.**

### 1 · Model vorne (Hauptbild Website)
Hintergrund: `studio-beton-dunkel.jpg`
```
Shot: full body, front view, standing straight, relaxed, arms hanging naturally,
hoodie zipped up to the chest. Model centered, feet in the lower fifth of the frame,
head in the upper fifth, same distance to both sides. Soft key light from front-left,
subtle rim light to separate the model from the dark background. No beanie.
```

### 2 · Model hinten (zeigt das große Kleeblatt)
Hintergrund: `studio-beton-dunkel.jpg`
```
Shot: full body, back view, model facing away from the camera, head turned slightly to the left
over the shoulder. The large five-leaf clover on the hoodie back and the "SEDUCTIVE SUCCESS"
embroidery must be clearly visible and sharp. Same framing, same lighting and same position
of the feet as the front shot. No beanie.
```

### 3 · Street (Kampagne)
Hintergrund: `strasse-feuertreppen.jpg` (Alternativen: `hochbahn-strasse.jpg`, `kopfsteinpflaster-gasse.jpg`)
```
Shot: full body, three-quarter view from the front, walking slowly towards the camera
on the sidewalk, one hand in the hoodie pocket. Wearing the matching beanie from the attached
photo (clover patch facing forward). Overcast daylight, soft shadows, slightly cool tones,
shallow depth of field so the street behind is softly blurred. The clover on the right thigh
of the pants must be visible.
```

### 4 · Beanie / Halbporträt (für Beanie und Detailansicht)
Hintergrund: `sichtbeton-hell.jpg`
```
Shot: waist-up portrait, front view, slight angle, wearing the matching beanie with the
five-leaf clover patch facing the camera. Hoodie half zipped. Soft diffused light,
light grey concrete wall behind. The "FIVR." chest logo and the beanie clover must be sharp.
```

### 5 · Lookbook (Atmosphäre, optional)
Hintergrund abwechselnd: `betonhalle-saeulen.jpg`, `parkhaus-beton.jpg`, `dach-skyline.jpg`,
`lagerhalle-fenster.jpg`, `halle-rolltor.jpg`
```
Shot: full body, editorial pose – leaning against the wall / sitting on a concrete ledge,
one knee bent, looking past the camera. Wearing the matching beanie. Moody, slightly darker
exposure, natural light from the side. Keep the garments exactly as in the product photos.
```

### 6 · Duo / alle vier Farben (optional, für Startseite)
Anhängen: je `set-vorne.jpg` aus allen vier Farben + `betonhalle-saeulen.jpg`
```
Shot: group of four models standing side by side in a concrete hall, full body,
each wearing one complete FIVR. tracksuit: navy, heather grey, black, burgundy
(left to right). Clover on the black set is white, on all others black.
Same framing rules as above, calm confident expressions, soft even light.
```

---

## Prüfliste (vor dem Speichern)

- [ ] Hose von vorne: Kleeblatt **links im Bild** (rechtes Bein), „FIVR.“ **rechts** an der Hüfte, **nur ein** Kleeblatt
- [ ] Kleeblatt hat **fünf** herzförmige Blätter (kein vierblättriges Kleeblatt)
- [ ] Rücken: großes Kleeblatt mittig + „SEDUCTIVE SUCCESS“ unten rechts
- [ ] Schrift „FIVR.“ mit Punkt, keine anderen Logos oder Texte
- [ ] Black: Kleeblatt weiß · Navy/Grey/Burgundy: Kleeblatt schwarz
- [ ] Farbe stimmt mit dem Plain-Bild überein (Navy nicht zu hell, Burgundy nicht zu rot)
- [ ] Hände und Füße realistisch

## Ablage

Fertige Bilder bitte so benennen und in `models/<farbe>/` ablegen (Ordner anlegen):
`model-vorne.jpg`, `model-hinten.jpg`, `street.jpg`, `beanie-portraet.jpg`, `lookbook-1.jpg` …
Dann kann Claude sie direkt in die Website einbauen.
