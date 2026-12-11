#!/usr/bin/env python3
"""FIVR. — Akzentgrafiken für die Drop-Mails (keine Fotos, nur Kleeblatt, Muster, Typo).
Aufruf: python3 werkzeuge/mail/grafiken_bauen.py  → schreibt PNGs (2x) nach mail-assets/
Braucht Playwright (Chromium). Schriften kommen aus fivr-teaser/fonts."""
import os, re, subprocess, tempfile, json

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
OUT = os.path.join(ROOT, 'mail-assets')
FONTS = 'file://' + os.path.join(ROOT, 'fivr-teaser', 'fonts')
LEAF = re.search(r"const LEAF = '([^']+)'", open(os.path.join(ROOT, 'fivr-teaser', 'app.js')).read()).group(1)
CLOVER = ''.join(f'<path d="{LEAF}" transform="rotate({i * 72})"/>' for i in range(5))

BASIS = f'''<style>
@font-face{{font-family:Anton;src:url("{FONTS}/anton-400.woff2")}}
@font-face{{font-family:"Inter Tight";font-weight:100 900;src:url("{FONTS}/inter-tight-var.woff2")}}
@font-face{{font-family:"JetBrains Mono";font-weight:100 800;src:url("{FONTS}/jetbrains-mono-var.woff2")}}
*{{box-sizing:border-box;margin:0}}
body{{background:#0e0e10;color:#ecebe6;width:600px;overflow:hidden}}
.mono{{font-family:"JetBrains Mono",monospace;letter-spacing:.22em;text-transform:uppercase}}
.anton{{font-family:Anton,Impact,sans-serif;text-transform:uppercase}}
</style>
<svg width="0" height="0" style="position:absolute"><defs>
<symbol id="c" viewBox="-60 -60 120 120">{CLOVER}</symbol>
<pattern id="p" width="66" height="66" patternUnits="userSpaceOnUse">
 <use href="#c" x="5" y="5" width="18" height="18" fill="#ecebe6" opacity=".07"/>
 <use href="#c" x="38" y="38" width="18" height="18" fill="#ecebe6" opacity=".07" transform="rotate(36 47 47)"/>
</pattern></defs></svg>'''

GRAFIKEN = {
    # Mail 1, oben: Muster, Kleeblatt, große Uhrzeit
    'm1-kopf.png': (600, 400, '''
<div style="position:relative;height:400px;border-radius:20px;overflow:hidden;background:#121215">
 <svg style="position:absolute;inset:0" width="600" height="400"><rect width="600" height="400" fill="url(#p)"/></svg>
 <div style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center">
  <svg width="92" height="92" fill="#ecebe6"><use href="#c"/></svg>
  <div class="anton" style="font-size:118px;line-height:1;margin-top:22px;letter-spacing:.01em">18:00</div>
  <div style="width:56px;height:2px;background:#c2a46b;margin:18px 0 16px"></div>
  <div class="mono" style="font-size:20px;color:#9a99a0">12.12.2026 · Berlin</div>
 </div>
</div>'''),
    # Mail 1, Mitte: die vier Farben
    'm1-farben.png': (600, 170, '''
<div style="height:170px;display:flex;justify-content:space-between;align-items:center;padding:0 30px">
 ''' + ''.join(f'''<div style="text-align:center;width:130px">
   <div style="width:74px;height:74px;margin:0 auto;border-radius:50%;background:{c};box-shadow:0 0 0 1px #3a3a40, inset 0 -10px 18px rgba(0,0,0,.35), inset 0 8px 14px rgba(255,255,255,.06)"></div>
   <div class="mono" style="font-size:17px;margin-top:16px;color:#ecebe6">{n}</div></div>''' for c, n in
                   [('#141416', 'Black'), ('#1d2740', 'Navy'), ('#561722', 'Burgundy'), ('#9e9e9e', 'Grey')]) + '''
</div>'''),
    # Mail 2, oben: Countdown im Stil der Website
    'm2-countdown.png': (600, 300, '''
<div style="position:relative;height:300px;border-radius:20px;overflow:hidden;background:#121215;border:1px solid #26262b">
 <svg style="position:absolute;inset:0" width="600" height="300"><rect width="600" height="300" fill="url(#p)"/></svg>
 <div style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center">
  <div class="mono" style="font-size:19px;color:#c2a46b;margin-bottom:22px">Opens in</div>
  <div style="display:flex;gap:30px;align-items:baseline;font-family:\'JetBrains Mono\',monospace;font-weight:300">
   <div><span style="font-size:92px">01</span><span style="font-size:26px;color:#c2a46b;margin-left:6px">h</span></div>
   <div><span style="font-size:92px">00</span><span style="font-size:26px;color:#c2a46b;margin-left:6px">m</span></div>
   <div><span style="font-size:92px">00</span><span style="font-size:26px;color:#c2a46b;margin-left:6px">s</span></div>
  </div>
  <div class="mono" style="font-size:18px;color:#9a99a0;margin-top:22px">Today · 18:00 · Berlin</div>
 </div>
</div>'''),
    # Mail 2, unten: Musterband mit Kleeblatt in der Mitte
    'm2-band.png': (600, 120, '''
<div style="position:relative;height:120px">
 <svg style="position:absolute;inset:0" width="600" height="120"><rect width="600" height="120" fill="url(#p)"/></svg>
 <div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center">
  <div style="background:#0e0e10;padding:0 22px"><svg width="54" height="54" fill="#ecebe6"><use href="#c"/></svg></div>
 </div>
</div>'''),
}


def main():
    os.makedirs(OUT, exist_ok=True)
    tmp = tempfile.mkdtemp()
    jobs = []
    for name, (w, h, body) in GRAFIKEN.items():
        p = os.path.join(tmp, name + '.html')
        open(p, 'w', encoding='utf-8').write(f'<!doctype html><meta charset="utf-8">{BASIS}<body>{body}</body>')
        jobs.append({'src': 'file://' + p, 'out': os.path.join(OUT, name), 'w': w, 'h': h})
    js = '''const { chromium } = require('playwright'); const jobs = %s;
(async () => { const b = await chromium.launch();
 for (const j of jobs) { const p = await b.newPage({ viewport: { width: j.w, height: j.h }, deviceScaleFactor: 2 });
  await p.goto(j.src); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(150);
  await p.screenshot({ path: j.out, clip: { x: 0, y: 0, width: j.w, height: j.h } }); console.log(j.out); }
 await b.close(); })();''' % json.dumps(jobs)
    subprocess.run(['node', '-e', js], check=True)


if __name__ == '__main__':
    main()
