"""
FIVR. — Upload-Paket für Strato bauen
======================================
Erzeugt den Ordner  strato-upload/  und die Datei  FIVR-Strato-Upload.zip.
Inhalt = genau das, was ins Hauptverzeichnis der Domain auf Strato gehört:

  /                 -> Coming soon (fivr-teaser, neues Design)
  /vorbestellung/   -> Vorbestellung (fivr-prelaunch), vor dem 12.12. nur mit Passwort

Die Adressen werden dabei automatisch auf die Domain umgestellt.
Aufruf im Ordner FIVR-Websites:  python strato-paket-bauen.py
"""
import os, re, shutil, zipfile

DOMAIN = 'https://fivr-clothing.com'
ROOT = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(ROOT, 'strato-upload')
ZIP = os.path.join(ROOT, 'FIVR-Strato-Upload.zip')


def bilder_refs(bilder_js):
    """Alle Bilder, die in einer bilder.js wirklich benutzt werden."""
    src = open(bilder_js, encoding='utf-8').read()
    body = src[src.index('window.FIVR_BILDER'):]
    return set(re.findall(r"'(img/[^']+)'", body))


def copy_site(src_dir, dst_dir, replace):
    os.makedirs(dst_dir, exist_ok=True)
    for name in ['index.html', 'styles.css', 'app.js', 'bilder.js', 'favicon.svg']:
        text = open(os.path.join(src_dir, name), encoding='utf-8').read()
        for a, b in replace.get(name, []):
            if a not in text:
                raise SystemExit(f'Nicht gefunden in {src_dir}/{name}: {a}')
            text = text.replace(a, b)
        open(os.path.join(dst_dir, name), 'w', encoding='utf-8').write(text)
    shutil.copytree(os.path.join(src_dir, 'fonts'), os.path.join(dst_dir, 'fonts'))
    # nur benutzte Bilder (+ Vorschaubild für WhatsApp/Instagram)
    files = ['img/og.jpg']
    for ref in bilder_refs(os.path.join(src_dir, 'bilder.js')):
        if re.search(r'\.(jpe?g|png|webp|avif|gif)$', ref, re.I):
            files.append(ref)
        else:
            files += [f'{ref}-800.webp', f'{ref}-1600.webp']
    for rel in files:
        s = os.path.join(src_dir, rel)
        if not os.path.exists(s):
            raise SystemExit(f'Bild fehlt: {src_dir}/{rel}')
        d = os.path.join(dst_dir, rel)
        os.makedirs(os.path.dirname(d), exist_ok=True)
        shutil.copy2(s, d)


if os.path.exists(OUT):
    shutil.rmtree(OUT)

GH = 'https://matthiasjungmann9-pixel.github.io/fivr-websites'
copy_site(os.path.join(ROOT, 'fivr-teaser'), OUT, {
    'app.js': [("const PREORDER_URL = '../fivr-prelaunch/';", "const PREORDER_URL = '/vorbestellung/';")],
    'index.html': [(f'{GH}/fivr-teaser/img/og.jpg', f'{DOMAIN}/img/og.jpg')] * 1,
})
copy_site(os.path.join(ROOT, 'fivr-prelaunch'), os.path.join(OUT, 'vorbestellung'), {
    'app.js': [("const TEASER_URL = '../fivr-teaser/';", "const TEASER_URL = '/';")],
    'index.html': [(f'{GH}/fivr-prelaunch/img/og.jpg', f'{DOMAIN}/vorbestellung/img/og.jpg')],
})
# og:image kommt zweimal vor (og + twitter)
for f in [os.path.join(OUT, 'index.html'), os.path.join(OUT, 'vorbestellung', 'index.html')]:
    t = open(f, encoding='utf-8').read()
    t = t.replace(f'{GH}/fivr-teaser/img/og.jpg', f'{DOMAIN}/img/og.jpg').replace(f'{GH}/fivr-prelaunch/img/og.jpg', f'{DOMAIN}/vorbestellung/img/og.jpg')
    open(f, 'w', encoding='utf-8').write(t)

if os.path.exists(ZIP):
    os.remove(ZIP)
with zipfile.ZipFile(ZIP, 'w', zipfile.ZIP_DEFLATED) as z:
    for base, _, names in os.walk(OUT):
        for n in names:
            p = os.path.join(base, n)
            z.write(p, os.path.relpath(p, OUT))
print('Fertig:', OUT, 'und', ZIP)
