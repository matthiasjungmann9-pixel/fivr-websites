import glob
"""
FIVR. — Website bauen (für GitHub Pages und für Strato)
=======================================================
Baut die fertige Website so, wie sie unter fivr-clothing.com erscheinen soll:

  /                 -> Coming soon (fivr-teaser, neues Design)
  /vorbestellung/   -> Vorbestellung (VORBESTELLUNG unten, ab 12.12.2026 fivr-classic), vor dem 12.12. 18 Uhr nur mit Passwort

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

# Welche Seite unter /vorbestellung/ erscheint:
#   'fivr-classic'   = neues klassisches Design (Masterplan V3), seit 12.12.2026
#   'fivr-prelaunch' = bisherige Vorbestell-Seite (zum Zurückschalten einfach hier eintragen)
VORBESTELLUNG = 'fivr-classic'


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
    # Platzhalter-Bilder direkt im HTML (werden von bilder.js ersetzt, sollen aber nicht 404 liefern)
    html = open(os.path.join(src_dir, 'index.html'), encoding='utf-8').read()
    files += [r for r in set(re.findall(r'(img/[\w./-]+\.(?:webp|jpe?g|png|svg))', html)) if os.path.exists(os.path.join(src_dir, r))]
    for rel in files:
        s = os.path.join(src_dir, rel)
        if not os.path.exists(s):
            raise SystemExit(f'Bild fehlt: {src_dir}/{rel}')
        d = os.path.join(dst_dir, rel)
        os.makedirs(os.path.dirname(d), exist_ok=True)
        shutil.copy2(s, d)


def build_main(out):
    """Coming soon ins Hauptverzeichnis, Vorbestellung nach /vorbestellung/ (relative Links: klappt überall)."""
    # Seit dem Drop (12.12.2026) liegt die Vorbestellung direkt auf der Startadresse – kein Coming soon mehr davor.
    copy_site(os.path.join(ROOT, VORBESTELLUNG), out, {})
    # Google-Search-Console-Bestätigung (Datei muss direkt unter / liegen)
    for g in glob.glob(os.path.join(ROOT, 'werkzeuge', 'google', 'google*.html')):
        shutil.copy(g, out)
    copy_site(os.path.join(ROOT, VORBESTELLUNG), os.path.join(out, 'vorbestellung'), {
        'app.js': [("const TEASER_URL = '../fivr-teaser/';", "const TEASER_URL = '../';")] if VORBESTELLUNG == 'fivr-prelaunch' else [],
    })
    # Bilder für die Drop-E-Mails (werden in Brevo-Mails per https://fivr-clothing.com/mail/... eingebunden)
    shutil.copytree(os.path.join(ROOT, 'mail-assets'), os.path.join(out, 'mail'), dirs_exist_ok=True)
    for f, og in [(os.path.join(out, 'index.html'), f'https://{DOMAIN}/img/og.jpg'),
                  (os.path.join(out, 'vorbestellung', 'index.html'), f'https://{DOMAIN}/vorbestellung/img/og.jpg')]:
        t = open(f, encoding='utf-8').read()
        t = re.sub(re.escape(GH) + r'/fivr-(teaser|prelaunch|classic)/img/og\.jpg', og, t)
        open(f, 'w', encoding='utf-8').write(t)


def seo_files(out):
    """robots.txt und sitemap.xml für Google."""
    open(os.path.join(out, 'robots.txt'), 'w').write(f'User-agent: *\nDisallow: /intern/\nDisallow: /bearbeiten/\nAllow: /\n\nSitemap: https://{DOMAIN}/sitemap.xml\n')
    open(os.path.join(out, 'sitemap.xml'), 'w').write(
        '<?xml version="1.0" encoding="UTF-8"?>\n'
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
        f'  <url><loc>https://{DOMAIN}/</loc></url>\n'
        f'  <url><loc>https://{DOMAIN}/vorbestellung/</loc></url>\n'
        '</urlset>\n')


def build_intern(out):
    """Interner Bereich /intern/: Übersicht, Shop-Vorschau, altes Design. Passwort + noindex + Band „kein Verkauf“."""
    base = os.path.join(out, 'intern')
    shutil.copytree(os.path.join(ROOT, 'fivr-shop'), os.path.join(base, 'shop'))
    shutil.copytree(os.path.join(ROOT, 'fivr-teaser'), os.path.join(base, 'coming-soon'))   # enthält alt/
    shutil.copytree(os.path.join(ROOT, 'fivr-classic'), os.path.join(base, 'neu'))          # klassisches Design (Masterplan V3)
    shutil.copytree(os.path.join(ROOT, 'fivr-drop'), os.path.join(base, 'storm'))           # „Storm“-Design (Vorschau)
    shutil.copytree(os.path.join(ROOT, 'fivr-space'), os.path.join(base, 'space'))          # „Space“-Design (Konzept, sendet nichts)
    schutz = open(os.path.join(ROOT, 'intern-schutz.js'), encoding='utf-8').read()
    open(os.path.join(base, 'intern-schutz.js'), 'w', encoding='utf-8').write(schutz)

    t = open(os.path.join(ROOT, 'index.html'), encoding='utf-8').read()
    links = {
        'href="fivr-teaser/"': 'href="../"',
        'href="fivr-teaser/alt/"': 'href="coming-soon/alt/"',
        'href="fivr-prelaunch/"': 'href="../vorbestellung/"',
        'href="fivr-shop/"': 'href="shop/"',
        'href="bearbeiten/"': 'href="../bearbeiten/"',
        'href="fivr-drop/"': 'href="storm/"',
        'href="fivr-space/"': 'href="space/"',
        'href="fivr-classic/"': 'href="neu/"',
    }
    for a, b in links.items():
        t = t.replace(a, b)
    t = t.replace('url("fivr-shop/', 'url("shop/').replace('href="fivr-shop/favicon.svg"', 'href="shop/favicon.svg"')
    t = t.replace('<title>FIVR. Websites</title>', '<title>FIVR. intern</title>')
    open(os.path.join(base, 'index.html'), 'w', encoding='utf-8').write(t)

    # Schutz + noindex in alle Seiten des internen Bereichs
    for root, _, names in os.walk(base):
        for n in names:
            if n != 'index.html':
                continue
            f = os.path.join(root, n)
            rel = os.path.relpath(os.path.join(base, 'intern-schutz.js'), root).replace(os.sep, '/')
            h = open(f, encoding='utf-8').read()
            h = re.sub(r'\s*<meta name="robots"[^>]*>', '', h)
            h = re.sub(r'\s*<link rel="canonical"[^>]*>', '', h)
            h = h.replace('<head>', f'<head>\n  <meta name="robots" content="noindex, nofollow">\n  <script src="{rel}"></script>', 1)
            open(f, 'w', encoding='utf-8').write(h)


def cache_bust(out):
    """Hängt an eigene .js/.css-Dateien ?v=<Version>, damit Handys (Safari, Instagram-/Linktree-Browser)
    nach einer Änderung sofort die neue Version laden statt einer alten aus dem Zwischenspeicher."""
    v = (os.environ.get('GITHUB_SHA') or str(int(__import__('time').time())))[:10]
    pat = re.compile(r'((?:src|href)=")((?!https?:|//|data:|#)[^"?#]+\.(?:js|css))(")')
    for base, _, names in os.walk(out):
        for n in names:
            if n.endswith('.html'):
                p = os.path.join(base, n)
                t = open(p, encoding='utf-8').read()
                t2 = pat.sub(lambda m: f'{m.group(1)}{m.group(2)}?v={v}{m.group(3)}', t)
                if t2 != t:
                    open(p, 'w', encoding='utf-8').write(t2)


def build_pages():
    out = os.path.join(ROOT, '_site')
    if os.path.exists(out):
        shutil.rmtree(out)
    build_main(out)
    # Arbeitsseiten unverändert dazu (Editor, Shop-Vorschau, einzelne Stufen)
    # Shop-Vorschau und altes Design sind bis zum Shop-Start (05.01.2027) NICHT öffentlich.
    # Zum Wieder-Einblenden: Namen in OEFFENTLICH ergänzen bzw. 'alt' aus dem ignore entfernen.
    OEFFENTLICH = ['bearbeiten', 'fivr-teaser', 'fivr-prelaunch', 'fivr-classic']
    for d in OEFFENTLICH:
        shutil.copytree(os.path.join(ROOT, d), os.path.join(out, d), ignore=shutil.ignore_patterns('alt') if d == 'fivr-teaser' else None)
    build_intern(out)
    # Übersicht aller Links nach /uebersicht/ (alte Adresse, leitet jetzt nach /intern/ weiter)
    t = open(os.path.join(ROOT, 'index.html'), encoding='utf-8').read()
    t = re.sub(r'(href|src|url\()="?(fivr-|bearbeiten)', lambda m: m.group(0).replace(m.group(2), '../' + m.group(2), 1), t)
    t = t.replace('url("fivr-shop/', 'url("../fivr-shop/')
    t = t.replace('<head>', '<head>\n  <meta name="robots" content="noindex">', 1)
    # Links auf nicht öffentliche Seiten aus der Übersicht entfernen
    t = re.sub(r'\s*<a href="\.\./fivr-(teaser/alt|shop)/"[^>]*>.*?</a>', '', t)
    t = t.replace('url("../fivr-shop/', 'url("../fivr-teaser/').replace('href="../fivr-shop/favicon.svg"', 'href="../fivr-teaser/favicon.svg"')
    os.makedirs(os.path.join(out, 'uebersicht'), exist_ok=True)
    open(os.path.join(out, 'uebersicht', 'index.html'), 'w', encoding='utf-8').write(
        '<!doctype html><meta charset="utf-8"><meta name="robots" content="noindex">'
        '<meta http-equiv="refresh" content="0; url=../intern/"><title>FIVR. intern</title>'
        '<a href="../intern/">Weiter zur internen Übersicht</a>')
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
    cache_bust(out)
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
    cache_bust(out)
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
