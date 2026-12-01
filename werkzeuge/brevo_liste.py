#!/usr/bin/env python3
"""
FIVR. — Anmeldungen aus Brevo holen (für die tägliche Übersicht „FIVR. Anmeldungen“)
====================================================================================
Aufruf:  python3 werkzeuge/brevo_liste.py ZIEL.json

Liest die Brevo-Listen „Coming soon“ (#3) und „Vorbestellung“ (#4) und schreibt sie als JSON
im Format, das werkzeuge/anmeldungen/index.html anzeigt.

Der API-Schlüssel steht NICHT hier und gehört nie ins Repository: In der Cloud-Umgebung
„fivr-websites“ ist er als Network secret für api.brevo.com hinterlegt (Header „api-key“)
und wird automatisch eingesetzt. Die Liste enthält personenbezogene Daten und wird
deshalb ebenfalls NIE ins Repository geschrieben (nur in den Scratchpad / ins private Artifact).
"""
import datetime, json, sys, urllib.error, urllib.request

LISTEN = {'comingSoon': 3, 'vorbestellung': 4}
API = 'https://api.brevo.com/v3'


def hole(list_id):
    kontakte, offset = [], 0
    while True:
        url = f'{API}/contacts/lists/{list_id}/contacts?limit=500&offset={offset}&sort=desc'
        req = urllib.request.Request(url, headers={'accept': 'application/json',
                                                   'api-key': 'wird-in-der-umgebung-ersetzt'})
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
    }
    with open(ziel, 'w', encoding='utf-8') as f:
        json.dump(daten, f, ensure_ascii=False, indent=1)
    print(f"Coming soon: {len(daten['comingSoon'])}, Vorbestellung: {len(daten['vorbestellung'])} -> {ziel}")


if __name__ == '__main__':
    if len(sys.argv) != 2:
        raise SystemExit('Aufruf: python3 werkzeuge/brevo_liste.py ZIEL.json')
    try:
        main(sys.argv[1])
    except urllib.error.HTTPError as e:
        raise SystemExit(f'Brevo antwortet mit HTTP {e.code}: {e.read()[:300]!r} '
                         '(401 = Schlüssel fehlt oder falsch, 403 = Host nicht erlaubt)')
