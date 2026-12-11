#!/usr/bin/env python3
"""
FIVR. — Anmeldungen aus Brevo holen (für die tägliche Übersicht „FIVR. Anmeldungen“)
====================================================================================
Aufruf:  python3 werkzeuge/brevo_liste.py ZIEL.json

Liest die Brevo-Listen „Coming soon“ (#3) und „Vorbestellung“ (#4) und schreibt sie als JSON
im Format, das werkzeuge/anmeldungen/index.html anzeigt.

Der API-Schlüssel gehört nie ins Repository. Codex stellt ihn als BREVO_API_KEY bereit.
Ohne diese Variable sendet das Skript den bisherigen Platzhalter, den das Network secret
der Claude-Umgebung im Header „api-key“ ersetzt. Die Liste enthält personenbezogene Daten und wird
deshalb ebenfalls NIE ins Repository geschrieben (nur in den Scratchpad / ins private Artifact).
"""
import datetime, json, os, re, sys, urllib.error, urllib.request

LISTEN = {'comingSoon': 3, 'vorbestellung': 4}
# Liste „Community Vote“ in Brevo (Nummer nach dem Anlegen eintragen). None = noch keine Abstimmungs-Liste.
ABSTIMMUNG_LISTE = 5
API = 'https://api.brevo.com/v3'
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def umfrage_config():
    """Aktuelle Umfrage aus fivr-shop/texte.js (id, start, ende) und die Optionen aus fivr-shop/bilder.js."""
    t = open(os.path.join(ROOT, 'fivr-shop', 'texte.js'), encoding='utf-8').read()
    block = t[t.find('abstimmung: {'):]
    block = block[:block.find('}')]
    feld = lambda k: (re.search(rf"\b{k}:\s*'([^']*)'", block) or [None, ''])[1]
    b = open(os.path.join(ROOT, 'fivr-shop', 'bilder.js'), encoding='utf-8').read()
    liste = b[b.find('abstimmung: ['):]
    liste = liste[:liste.find(']')]
    optionen = [x.split('|')[0].strip() for x in re.findall(r"text:\s*'([^']*)'", liste)]
    return {'id': feld('id'), 'start': feld('start'), 'ende': feld('ende'), 'frage': feld('frage'), 'optionen': optionen}


def hole(list_id):
    kontakte, offset = [], 0
    api_key = os.environ.get('BREVO_API_KEY', 'wird-in-der-umgebung-ersetzt')
    while True:
        url = f'{API}/contacts/lists/{list_id}/contacts?limit=500&offset={offset}&sort=desc'
        req = urllib.request.Request(url, headers={'accept': 'application/json',
                                                   'api-key': api_key})
        with urllib.request.urlopen(req, timeout=30) as r:
            d = json.load(r)
        teil = d.get('contacts') or []
        kontakte += teil
        offset += len(teil)
        if not teil or offset >= int(d.get('count') or 0):
            return kontakte


def ja(v):
    return v is True or str(v).strip().lower() in ('1', 'true', 'yes', 'ja')


def main(ziel):
    roh = {k: hole(i) for k, i in LISTEN.items()}
    stimmen = []
    if ABSTIMMUNG_LISTE:
        try:
            stimmen = hole(ABSTIMMUNG_LISTE)
        except urllib.error.HTTPError as e:
            print(f'Abstimmungs-Liste nicht lesbar (HTTP {e.code}), wird übersprungen.')
    daten = {
        'stand': datetime.datetime.now(datetime.timezone.utc).isoformat(timespec='seconds'),
        'beispiel': False,
        'comingSoon': [{
            'email': c.get('email', ''),
            'datum': c.get('createdAt', ''),
            'marketing': ja((c.get('attributes') or {}).get('MARKETING')),
            'quelle': (c.get('attributes') or {}).get('QUELLE', ''),
            'abgemeldet': bool(c.get('emailBlacklisted')),
        } for c in roh['comingSoon']],
        'vorbestellung': [{
            'vorname': (c.get('attributes') or {}).get('VORNAME', ''),
            'email': c.get('email', ''),
            'teil': (c.get('attributes') or {}).get('TEIL', ''),
            'farbe': (c.get('attributes') or {}).get('FARBE', ''),
            'groesse': (c.get('attributes') or {}).get('GROESSE', ''),
            'marketing': ja((c.get('attributes') or {}).get('MARKETING')),
            'konto': ja((c.get('attributes') or {}).get('KONTO')),
            'datum': c.get('createdAt', ''),
            'quelle': (c.get('attributes') or {}).get('QUELLE', ''),
            'abgemeldet': bool(c.get('emailBlacklisted')),
        } for c in roh['vorbestellung']],
        # Abstimmung: bewusst OHNE E-Mail-Adressen (nur Auswertung)
        'abstimmung': {
            'umfrage': umfrage_config(),
            'stimmen': [{
                'umfrage': (c.get('attributes') or {}).get('UMFRAGE', ''),
                'stimme': (c.get('attributes') or {}).get('STIMME', ''),
                'datum': c.get('modifiedAt') or c.get('createdAt', ''),
                'marketing': ja((c.get('attributes') or {}).get('MARKETING')),
            } for c in stimmen if (c.get('attributes') or {}).get('STIMME')],
        },
    }
    with open(ziel, 'w', encoding='utf-8') as f:
        json.dump(daten, f, ensure_ascii=False, indent=1)
    print(f"Coming soon: {len(daten['comingSoon'])}, Vorbestellung: {len(daten['vorbestellung'])}, "
          f"Stimmen: {len(daten['abstimmung']['stimmen'])} -> {ziel}")


if __name__ == '__main__':
    if len(sys.argv) != 2:
        raise SystemExit('Aufruf: python3 werkzeuge/brevo_liste.py ZIEL.json')
    try:
        main(sys.argv[1])
    except urllib.error.HTTPError as e:
        raise SystemExit(f'Brevo antwortet mit HTTP {e.code}: {e.read()[:300]!r} '
                         '(401 = Schlüssel fehlt oder falsch, 403 = Host nicht erlaubt)')
