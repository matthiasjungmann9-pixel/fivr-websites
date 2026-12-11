#!/usr/bin/env python3
"""FIVR. — Drop-Mails im FIVR-Design bauen (HTML für Brevo-Kampagnen).
Aufruf: python3 werkzeuge/mail/mail_bauen.py  → schreibt werkzeuge/mail/mail-1.html und mail-2.html
Akzentgrafiken (keine Fotos) baut werkzeuge/mail/grafiken_bauen.py nach mail-assets/,
auf der Website liegen sie unter https://fivr-clothing.com/mail/.
Enthält keine Kundendaten. Abmeldelink: Brevo ersetzt {{ unsubscribe }} automatisch."""
import os

HIER = os.path.dirname(os.path.abspath(__file__))
BASIS = 'https://fivr-clothing.com'
IMG = BASIS + '/mail/'

MAILS = {
    'mail-1': dict(betreff='Today, 18:00. FIVR. Drop 01.',
                   vorschau='Pre-order opens today at 18:00. Pick your piece, color and size.',
                   link=BASIS + '/?von=mail1'),
    'mail-2': dict(betreff='1 hour. FIVR. Drop 01 opens at 18:00.',
                   vorschau='Pre-order opens in 1 hour. It takes less than a minute.',
                   link=BASIS + '/?von=mail2'),
}

F_TEXT = "Arial,Helvetica,sans-serif"
F_MONO = "Menlo,Consolas,'Courier New',monospace"
F_HEAD = "Anton,Impact,'Arial Narrow',sans-serif"


def kopf(m):
    return f'''<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="color-scheme" content="dark"><meta name="supported-color-schemes" content="dark">
<title>{m['betreff']}</title></head>
<body style="margin:0;padding:0;background:#0e0e10">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;color:#0e0e10">{m['vorschau']}&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" bgcolor="#0e0e10" style="background:#0e0e10"><tr><td align="center" style="padding:24px 12px 40px">
<table role="presentation" width="600" cellpadding="0" cellspacing="0" style="width:100%;max-width:600px">'''


def fuss():
    return f'''<tr><td align="center" style="font:500 11px/1 {F_MONO};letter-spacing:3px;color:#9a99a0;padding:6px 0 26px">SEDUCTIVE SUCCESS</td></tr>
<tr><td lang="de" align="center" style="border-top:1px solid #2a2a2e;padding:20px 12px 8px;font:400 12px/1.6 {F_TEXT};color:#7d7c83">
Du erhältst diese E-Mail, weil du dich auf fivr-clothing.com für die Erinnerung an den Start von Drop 01 angemeldet hast.<br>
FIVR. Clothing · Amir Sultani · Professor-Rippel-Straße 59 · 55765 Birkenfeld · <a href="mailto:support@fivr-clothing.com" style="color:#9a99a0">support@fivr-clothing.com</a><br>
<a href="{{{{ unsubscribe }}}}" style="color:#9a99a0">Abmelden</a> · <a href="{BASIS}/" style="color:#9a99a0">fivr-clothing.com</a>
</td></tr>
</table></td></tr></table></body></html>
'''


def bild(datei, alt, breite=600, pad='0 0 28px', link=None):
    img = f'<img src="{IMG}{datei}" width="{breite}" alt="{alt}" style="display:block;width:100%;max-width:{breite}px;height:auto;border:0">'
    if link:
        img = f'<a href="{link}" style="text-decoration:none">{img}</a>'
    return f'<tr><td align="center" style="padding:{pad}">{img}</td></tr>'


def mail_1(m):
    """Mail 1 (12 Uhr): zentriert wie ein Poster. Große Uhrzeit, die vier Farben, Preise."""
    preise = ''.join(f'''<tr>
<td style="padding:14px 0;border-bottom:1px solid #2a2a2e"><div style="font:600 16px/1.3 {F_TEXT};color:#ecebe6">{a}</div>{f'<div style="font:400 14px/1.45 {F_TEXT};color:#9a99a0;margin-top:3px">{c}</div>' if c else ''}</td>
<td align="right" valign="top" style="padding:14px 0;border-bottom:1px solid #2a2a2e;font:500 15px/1.4 {F_MONO};color:#c2a46b;white-space:nowrap">{b}</td></tr>'''
                     for a, b, c in [('Set', '89,99 €', 'Zip hoodie + wide-leg pants. Beanie free in your set color.'),
                                     ('Zip Hoodie', '44,99 €', ''), ('Wide-Leg Pants', '34,99 €', '')])
    return kopf(m) + f'''
{bild('m1-kopf.png', 'FIVR. Drop 01 · 18:00 · 12.12.2026', pad='0 0 30px', link=m['link'])}
<tr><td align="center" style="font:500 12px/1 {F_MONO};letter-spacing:3px;color:#c2a46b;padding-bottom:14px">DROP 01 · PRE-ORDER</td></tr>
<tr><td align="center" style="font:400 50px/1.04 {F_HEAD};text-transform:uppercase;color:#ecebe6;padding:0 8px 16px">It opens today.</td></tr>
<tr><td align="center" style="font:400 16px/1.6 {F_TEXT};color:#c9c8c2;padding:0 20px 26px">The Heavyweight Tracksuit. 420 gsm French terry, boxy zip hoodie and wide-leg pants. Pre-order opens at 18:00 (Berlin).</td></tr>
{bild('m1-farben.png', 'Black, Navy, Burgundy, Grey', pad='0 0 22px')}
<tr><td style="padding:0 12px 10px"><table role="presentation" width="100%" cellpadding="0" cellspacing="0">{preise}</table></td></tr>
<tr><td align="center" style="font:400 15px/1.5 {F_TEXT};color:#ecebe6;padding:22px 12px 20px">Pick piece, color and size. You pay nothing now.</td></tr>
<tr><td align="center" style="padding-bottom:30px"><a href="{m['link']}" style="display:inline-block;background:#c2a46b;color:#141210;font:700 14px/1 {F_TEXT};letter-spacing:2px;text-decoration:none;padding:18px 40px;border-radius:999px">SEE DROP 01</a></td></tr>
''' + fuss()


def mail_2(m):
    """Mail 2 (17 Uhr): linksbündig, wie ein Ticket. Countdown, drei Schritte in einer Karte, breiter Knopf."""
    schritte = ''.join(f'''<tr>
<td width="44" valign="top" style="padding:16px 0 16px 18px;{'border-top:1px solid #2a2a2e;' if i else ''}"><div style="width:28px;height:28px;border:1px solid #c2a46b;border-radius:14px;text-align:center;font:600 13px/28px {F_TEXT};color:#c2a46b">{i + 1}</div></td>
<td style="padding:16px 18px 16px 12px;{'border-top:1px solid #2a2a2e;' if i else ''}"><div style="font:600 16px/1.3 {F_TEXT};color:#ecebe6">{a}</div><div style="font:400 14px/1.45 {F_TEXT};color:#9a99a0;margin-top:3px">{b}</div></td></tr>'''
                       for i, (a, b) in enumerate([('Piece', 'Set, Zip Hoodie or Wide-Leg Pants'),
                                                   ('Color', 'Black, Navy, Burgundy or Grey'),
                                                   ('Size', 'S to XL')]))
    return kopf(m) + f'''
<tr><td style="padding:4px 4px 22px"><table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr>
<td valign="middle"><img src="{IMG}logo.png" width="40" height="40" alt="FIVR." style="display:block;border:0"></td>
<td align="right" valign="middle" style="font:500 12px/1 {F_MONO};letter-spacing:3px;color:#9a99a0">12.12. · 17:00</td></tr></table></td></tr>
{bild('m2-countdown.png', 'Opens in 1 hour · Today 18:00', pad='0 0 30px', link=m['link'])}
<tr><td style="font:500 12px/1 {F_MONO};letter-spacing:3px;color:#c2a46b;padding:0 4px 14px">LAST CALL · DROP 01</td></tr>
<tr><td style="font:400 52px/1.02 {F_HEAD};text-transform:uppercase;color:#ecebe6;padding:0 4px 16px">One hour.<br>Be ready.</td></tr>
<tr><td style="font:400 16px/1.6 {F_TEXT};color:#c9c8c2;padding:0 4px 26px">At 18:00 (Berlin) the pre-order opens. Three choices, less than a minute, no payment now.</td></tr>
<tr><td style="padding:0 0 26px"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border:1px solid #2a2a2e;border-radius:16px;background:#141417">{schritte}</table></td></tr>
<tr><td style="padding:0 0 30px"><a href="{m['link']}" style="display:block;background:#c2a46b;color:#141210;font:700 15px/1 {F_TEXT};letter-spacing:2px;text-decoration:none;text-align:center;padding:20px 12px;border-radius:14px">RESERVE YOURS AT 18:00</a></td></tr>
{bild('m2-band.png', '', pad='0 0 18px')}
''' + fuss()


if __name__ == '__main__':
    for name, bau in [('mail-1', mail_1), ('mail-2', mail_2)]:
        with open(os.path.join(HIER, name + '.html'), 'w', encoding='utf-8') as f:
            f.write(bau(MAILS[name]))
        print(name, '|', MAILS[name]['betreff'])
