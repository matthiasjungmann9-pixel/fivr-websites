#!/usr/bin/env python3
"""FIVR. — QR-Code im FIVR-Stil (runde Punkte, abgerundete Ecken, Original-Kleeblatt in der Mitte).
Aufruf: python3 werkzeuge/qr/qr_bauen.py URL ZIEL.svg   (braucht: pip install segno)"""
import re, sys, os
import segno

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
LEAF = re.search(r"const LEAF = '([^']+)'", open(os.path.join(ROOT, 'fivr-teaser', 'app.js')).read()).group(1)


def bauen(url, ziel, farbe='#111111', grund='#ffffff'):
    qr = segno.make(url, error='h', boost_error=False)
    m = [list(r) for r in qr.matrix]
    n = len(m)
    q = 4                       # Ruhezone (Module), Standard für sicheres Scannen
    W = n + 2 * q
    c0 = n / 2                  # Mitte
    frei = round(n * 0.27) | 1  # freie Fläche fürs Kleeblatt (ungerade Breite)
    lo, hi = (n - frei) // 2, (n + frei) // 2

    def finder(r, c):
        return (r < 7 and c < 7) or (r < 7 and c >= n - 7) or (r >= n - 7 and c < 7)

    def dunkel(r, c):
        return 0 <= r < n and 0 <= c < n and m[r][c] and not finder(r, c) and not (lo <= r <= hi and lo <= c <= hi)

    teile = []
    for r in range(n):
        for c in range(n):
            if not dunkel(r, c):
                continue
            x, y = c + q + .5, r + q + .5
            teile.append(f'<circle cx="{x}" cy="{y}" r=".42"/>')
            if dunkel(r, c + 1):
                teile.append(f'<rect x="{x}" y="{y - .3}" width="1" height=".6"/>')
            if dunkel(r + 1, c):
                teile.append(f'<rect x="{x - .3}" y="{y}" width=".6" height="1"/>')
    for (r, c) in [(0, 0), (0, n - 7), (n - 7, 0)]:
        x, y = c + q, r + q
        teile.append(f'<path fill-rule="evenodd" d="M{x+2} {y}h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2h-3a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2z'
                     f'M{x+2.2} {y+1}h2.6a1.2 1.2 0 0 1 1.2 1.2v2.6a1.2 1.2 0 0 1-1.2 1.2h-2.6a1.2 1.2 0 0 1-1.2-1.2v-2.6a1.2 1.2 0 0 1 1.2-1.2z"/>')
        teile.append(f'<rect x="{x+2}" y="{y+2}" width="3" height="3" rx="1"/>')
    s = (frei - 1.2) / 2 / 54   # Kleeblatt-Radius ~54 Einheiten
    blatt = ''.join(f'<path d="{LEAF}" transform="rotate({i * 72})"/>' for i in range(5))
    teile.append(f'<g transform="translate({c0 + q} {c0 + q}) scale({s:.4f})">{blatt}</g>')
    svg = (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {W}" width="1024" height="1024">'
           f'<rect width="{W}" height="{W}" fill="{grund}"/><g fill="{farbe}">{"".join(teile)}</g></svg>')
    open(ziel, 'w').write(svg)
    print(f'{ziel}: Version {qr.version}, {n}x{n} Module, Fehlerkorrektur H')


if __name__ == '__main__':
    bauen(sys.argv[1], sys.argv[2])
