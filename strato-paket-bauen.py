"""
FIVR. — Website bauen (für GitHub Pages und für Strato)
=======================================================
Baut die fertige Website so, wie sie unter fivr-clothing.com erscheinen soll:

  /                 -> Coming soon (fivr-teaser, neues Design)
  /vorbestellung/   -> Vorbestellung (fivr-prelaunch), vor dem 12.12. nur mit Passwort

Aufrufe (im Ordner FIVR-Websites):
  python strato-paket-bauen.py            -> strato-upload/ + FIVR-Strato-Upload.zip (zum Hochladen per SFTP)
  python strato-paket-bauen.py --pages    -> _site/ für GitHub Pages (macht GitHub automatisch bei jedem Push,
                                             siehe .github/workflows/pages.yml). Enthält zusätzlich die
                                             Arbeitsseiten: /uebersicht/, /bearbeiten/, /fivr-shop/ usw.
"""
import os, re, shutil, sys, zipfile

DOMAIN = 'fivr-clothing.com'
ROOT = os.path.dirname(os.path.abspath(__file__))
GH = 'https://matthiasjungmann9-pixel.github.io/fivr-websites'


def bilder_refs(bilder_js):
    """Alle Bilder, die in einer bilder.js wirklich benutzt werden."""
    src = open(bilder_js, encoding='utf-8').read()
    body = src[src.index('window.FIVR_BILDER'):]
    return set(re.findall(r"'(img/[^']+)'", body))


def copy_site(src_dir, dst_dir, replace):
    os.makedirs(dst_dir, exist_ok=True)
    for name in ['index.html', 'styles.css', 'app.js', 'bilder.js', 'texte.js', 'favicon.svg']:
        text = open(os.path.join(src_dir, name), encoding='utf-8').read()
        for a, b in replace.get(name, []):
            if a not in text:
                raise SystemExit(f'Nicht gefunden in {src_dir}/{name}: {a}')
            text = text.replace(a, b)
        open(os.path.join(dst_dir, name), 'w', encoding='utf-8').write(text)
    shutil.copytree(os.path.join(src_dir, 'fonts'), os.path.join(dst_dir, 'fonts'), dirs_exist_ok=True)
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


def build_main(out):
    """Coming soon ins Hauptverzeichnis, Vorbestellung nach /vorbestellung/ (relative Links: klappt überall)."""
    copy_site(os.path.join(ROOT, 'fivr-teaser'), out, {
        'app.js': [("const PREORDER_URL = '../fivr-prelaunch/';", "const PREORDER_URL = 'vorbestellung/';")],
    })
    copy_site(os.path.join(ROOT, 'fivr-prelaunch'), os.path.join(out, 'vorbestellung'), {
        'app.js': [("const TEASER_URL = '../fivr-teaser/';", "const TEASER_URL = '../';")],
    })
    for f, og in [(os.path.join(out, 'index.html'), f'https://{DOMAIN}/img/og.jpg'),
                  (os.path.join(out, 'vorbestellung', 'index.html'), f'https://{DOMAIN}/vorbestellung/img/og.jpg')]:
        t = open(f, encoding='utf-8').read()
        t = re.sub(re.escape(GH) + r'/fivr-(teaser|prelaunch)/img/og\.jpg', og, t)
        open(f, 'w', encoding='utf-8').write(t)


def seo_files(out):
    """robots.txt und sitemap.xml für Google."""
    open(os.path.join(out, 'robots.txt'), 'w').write(f'User-agent: *\nAllow: /\n\nSitemap: https://{DOMAIN}/sitemap.xml\n')
    open(os.path.join(out, 'sitemap.xml'), 'w').write(
        '<?xml version="1.0" encoding="UTF-8"?>\n'
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
        f'  <url><loc>https://{DOMAIN}/</loc></url>\n'
        f'  <url><loc>https://{DOMAIN}/vorbestellung/</loc></url>\n'
        '</urlset>\n')


def build_pages():
    out = os.path.join(ROOT, '_site')
    if os.path.exists(out):
        shutil.rmtree(out)
    build_main(out)
    # Arbeitsseiten unverändert dazu (Editor, Shop-Vorschau, einzelne Stufen)
    # Shop-Vorschau und altes Design sind bis zum Shop-Start (05.01.2027) NICHT öffentlich.
    # Zum Wieder-Einblenden: Namen in OEFFENTLICH ergänzen bzw. 'alt' aus dem ignore entfernen.
    OEFFENTLICH = ['bearbeiten', 'fivr-teaser', 'fivr-prelaunch']
    for d in OEFFENTLICH:
        shutil.copytree(os.path.join(ROOT, d), os.path.join(out, d), ignore=shutil.ignore_patterns('alt') if d == 'fivr-teaser' else None)
    # Übersicht aller Links nach /uebersicht/
    t = open(os.path.join(ROOT, 'index.html'), encoding='utf-8').read()
    t = re.sub(r'(href|src|url\()="?(fivr-|bearbeiten)', lambda m: m.group(0).replace(m.group(2), '../' + m.group(2), 1), t)
    t = t.replace('url("fivr-shop/', 'url("../fivr-shop/')
    t = t.replace('<head>', '<head>\n  <meta name="robots" content="noindex">', 1)
    # Links auf nicht öffentliche Seiten aus der Übersicht entfernen
    t = re.sub(r'\s*<a href="\.\./fivr-(teaser/alt|shop)/"[^>]*>.*?</a>', '', t)
    t = t.replace('url("../fivr-shop/', 'url("../fivr-teaser/').replace('href="../fivr-shop/favicon.svg"', 'href="../fivr-teaser/favicon.svg"')
    os.makedirs(os.path.join(out, 'uebersicht'), exist_ok=True)
    open(os.path.join(out, 'uebersicht', 'index.html'), 'w', encoding='utf-8').write(t)
    # Arbeits- und Doppelseiten nicht bei Google anzeigen (nur / und /vorbestellung/ sollen gefunden werden)
    for d in OEFFENTLICH:
        for base, _, names in os.walk(os.path.join(out, d)):
            for n in names:
                if n == 'index.html':
                    f = os.path.join(base, n)
                    t = open(f, encoding='utf-8').read()
                    if 'name="robots"' not in t:
                        t = t.replace('<head>', '<head>\n  <meta name="robots" content="noindex">', 1)
                    t = re.sub(r'\s*<link rel="canonical"[^>]*>', '', t)
                    open(f, 'w', encoding='utf-8').write(t)
    seo_files(out)
    open(os.path.join(out, 'CNAME'), 'w').write(DOMAIN + '\n')
    open(os.path.join(out, '.nojekyll'), 'w').write('')
    print('Fertig:', out)


def build_strato():
    out = os.path.join(ROOT, 'strato-upload')
    zp = os.path.join(ROOT, 'FIVR-Strato-Upload.zip')
    if os.path.exists(out):
        shutil.rmtree(out)
    build_main(out)
    seo_files(out)
    if os.path.exists(zp):
        os.remove(zp)
    with zipfile.ZipFile(zp, 'w', zipfile.ZIP_DEFLATED) as z:
        for base, _, names in os.walk(out):
            for n in names:
                p = os.path.join(base, n)
                z.write(p, os.path.relpath(p, out))
    print('Fertig:', out, 'und', zp)


if __name__ == '__main__':
    build_pages() if '--pages' in sys.argv else build_strato()
