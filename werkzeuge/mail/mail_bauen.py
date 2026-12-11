#!/usr/bin/env python3
"""FIVR. — Drop-Mails im FIVR-Design bauen (HTML für Brevo-Kampagnen).
Aufruf: python3 werkzeuge/mail/mail_bauen.py  → schreibt werkzeuge/mail/mail-1.html und mail-2.html
Bilder liegen auf der Website unter https://fivr-clothing.com/mail/ (Ordner mail-assets/ im Repo).
Enthält keine Kundendaten. Abmeldelink: Brevo ersetzt {{ unsubscribe }} automatisch."""
import os

HIER = os.path.dirname(os.path.abspath(__file__))
BASIS = 'https://fivr-clothing.com'

MAILS = {
    'mail-1': dict(
        betreff='Today, 18:00. FIVR. Drop 01.',
        vorschau='Pre-order opens today at 18:00. Pick your piece, color and size.',
        label='DROP 01 · TODAY',
        titel='18:00.<br>TODAY.',
        text='The Heavyweight Tracksuit pre-order opens at 18:00 (Berlin). 380 gsm. Four colorways: Black, Navy, Burgundy, Grey.',
        punkte=[('Set', '89 €', 'Zip hoodie + wide-leg pants. Beanie free in your set color.'),
                ('Zip Hoodie', '59 €', ''), ('Wide-Leg Pants', '39 €', '')],
        hinweis='Pick piece, color and size. You pay nothing now.',
        knopf='SEE DROP 01', link=BASIS + '/?von=mail1', bild='hero-1.jpg',
    ),
    'mail-2': dict(
        betreff='1 hour. FIVR. Drop 01 opens at 18:00.',
        vorschau='Pre-order opens in 1 hour. It takes less than a minute.',
        label='DROP 01 · 1 HOUR',
        titel='ONE HOUR.<br>THEN IT OPENS.',
        text='At 18:00 (Berlin) the pre-order opens. It takes less than a minute, and you pay nothing now.',
        punkte=[('1', 'Piece', 'Set, Hoodie or Pants'), ('2', 'Color', 'Black, Navy, Burgundy or Grey'), ('3', 'Size', 'XS to XL')],
        hinweis='Open the page at 18:00 and reserve yours.',
        knopf='GO TO FIVR.', link=BASIS + '/?von=mail2', bild='hero-2.jpg',
    ),
}


def zeilen(m):
    out = []
    for a, b, c in m['punkte']:
        rechts = f'<td align="right" style="font:500 15px/1.4 Menlo,Consolas,monospace;color:#c2a46b;white-space:nowrap;padding:12px 0">{b}</td>' if m['label'].endswith('TODAY') else ''
        mitte = f'<div style="font:600 16px/1.3 Arial,Helvetica,sans-serif;color:#ecebe6">{a if m["label"].endswith("TODAY") else b}</div>'
        sub = c
        links = (f'<td style="padding:12px 0">{mitte}' + (f'<div style="font:400 14px/1.45 Arial,Helvetica,sans-serif;color:#9a99a0;margin-top:2px">{sub}</div>' if sub else '') + '</td>')
        if not m['label'].endswith('TODAY'):
            links = (f'<td width="36" valign="top" style="padding:12px 0"><div style="width:26px;height:26px;border:1px solid #c2a46b;border-radius:13px;text-align:center;font:600 13px/26px Arial,sans-serif;color:#c2a46b">{a}</div></td>'
                     f'<td style="padding:12px 0">{mitte}<div style="font:400 14px/1.45 Arial,Helvetica,sans-serif;color:#9a99a0;margin-top:2px">{sub}</div></td>')
        out.append(f'<tr>{links}{rechts}</tr><tr><td colspan="3" style="border-top:1px solid #2a2a2e;font-size:0;line-height:0;height:1px">&nbsp;</td></tr>')
    return ''.join(out)


def html(m):
    return f'''<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="color-scheme" content="dark"><meta name="supported-color-schemes" content="dark">
<title>{m['betreff']}</title></head>
<body style="margin:0;padding:0;background:#0e0e10">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;color:#0e0e10">{m['vorschau']}&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" bgcolor="#0e0e10" style="background:#0e0e10"><tr><td align="center" style="padding:24px 12px">
<table role="presentation" width="600" cellpadding="0" cellspacing="0" style="width:100%;max-width:600px">
<tr><td align="center" style="padding:8px 0 20px"><img src="{BASIS}/mail/logo.png" width="64" height="64" alt="FIVR." style="display:block;border:0"></td></tr>
<tr><td align="center" style="font:500 12px/1 Menlo,Consolas,monospace;letter-spacing:3px;color:#c2a46b;padding-bottom:14px">{m['label']}</td></tr>
<tr><td align="center" style="font:400 54px/1.02 Anton,Impact,'Arial Narrow',sans-serif;text-transform:uppercase;color:#ecebe6;padding:0 8px 18px">{m['titel']}</td></tr>
<tr><td align="center" style="font:400 16px/1.6 Arial,Helvetica,sans-serif;color:#c9c8c2;padding:0 16px 24px">{m['text']}</td></tr>
<tr><td style="padding-bottom:24px"><a href="{m['link']}" style="text-decoration:none"><img src="{BASIS}/mail/{m['bild']}" width="600" alt="FIVR. Heavyweight Tracksuit" style="display:block;width:100%;height:auto;border:0;border-radius:14px"></a></td></tr>
<tr><td style="padding:0 8px 8px"><table role="presentation" width="100%" cellpadding="0" cellspacing="0">{zeilen(m)}</table></td></tr>
<tr><td align="center" style="font:400 15px/1.5 Arial,Helvetica,sans-serif;color:#ecebe6;padding:22px 8px 20px">{m['hinweis']}</td></tr>
<tr><td align="center" style="padding-bottom:30px"><a href="{m['link']}" style="display:inline-block;background:#c2a46b;color:#141210;font:700 14px/1 Arial,Helvetica,sans-serif;letter-spacing:2px;text-decoration:none;padding:18px 40px;border-radius:999px">{m['knopf']}</a></td></tr>
<tr><td align="center" style="font:500 11px/1 Menlo,Consolas,monospace;letter-spacing:3px;color:#9a99a0;padding-bottom:26px">SEDUCTIVE SUCCESS</td></tr>
<tr><td lang="de" align="center" style="border-top:1px solid #2a2a2e;padding:20px 12px 8px;font:400 12px/1.6 Arial,Helvetica,sans-serif;color:#7d7c83">
Du erhältst diese E-Mail, weil du dich auf fivr-clothing.com für die Erinnerung an den Start von Drop 01 angemeldet hast.<br>
FIVR. Clothing · Amir Sultani · Professor-Rippel-Straße 59 · 55765 Birkenfeld · <a href="mailto:support@fivr-clothing.com" style="color:#9a99a0">support@fivr-clothing.com</a><br>
<a href="{{{{ unsubscribe }}}}" style="color:#9a99a0">Abmelden</a> · <a href="{BASIS}/" style="color:#9a99a0">fivr-clothing.com</a>
</td></tr>
</table></td></tr></table></body></html>
'''


if __name__ == '__main__':
    for name, m in MAILS.items():
        with open(os.path.join(HIER, name + '.html'), 'w', encoding='utf-8') as f:
            f.write(html(m))
        print(name, '|', m['betreff'])
