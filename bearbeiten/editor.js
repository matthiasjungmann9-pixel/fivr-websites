/* =========================================================================
   FIVR. — Bearbeitungsmodus für die Bilder
   =========================================================================
   Liest die bilder.js der drei Seiten direkt aus GitHub, zeigt alle Bilder an
   und speichert Änderungen (inkl. neuer Fotos) als einen Commit auf "main".
   GitHub Pages veröffentlicht das danach automatisch (1–2 Minuten).

   EINSTELLUNGEN
   ========================================================================= */

// Passwort für den Bearbeitungsmodus. Der eigentliche Schutz ist der GitHub-Schlüssel:
// Ohne ihn kann niemand etwas speichern, auch wenn er das Passwort kennt.
const PASSWORT = 'fivredit';

// Repository
const OWNER = 'matthiasjungmann9-pixel';
const REPO = 'fivr-websites';
const BRANCH = 'main';

/* ========================================================================= */

// Die Seiten, ihre Abschnitte und Erklärungen
const SITES = {
  'fivr-teaser': {
    name: 'Coming soon', url: '../fivr-teaser/', leer: true,
    sections: {
      vorschau: ['Sneak peek', 'Diese Bilder kann man nach links und rechts wischen. Beim ersten Anzeigen fliegen sie ein. Das Textfeld ist die Beschriftung (z. B. die Farbe).'],
      geheim: ['Geheimes Bild', 'Das letzte Bild im Sneak peek: stark verschwommen, mit „Locked – Revealed 12.12.“'],
    },
  },
  'fivr-prelaunch': {
    name: 'Vorbestellung', url: '../fivr-prelaunch/', leer: false,
    sections: {
      hero: ['Großes Bild oben', 'Das erste Bild der Seite, hinter „Seductive Success“.'],
      vorschau: ['Vorschau im Formular', 'Wechselt mit der gewählten Farbe. Am besten helle Produktfotos.'],
      teaser: ['Bereich „Heavyweight Tracksuit“', '1 = groß links, 2 = oben Mitte, 3 = unten Mitte, 4 = unten rechts.'],
      hintergrund: ['Dunkle Hintergründe', 'Werden automatisch stark abgedunkelt.'],
    },
  },
  'fivr-classic': {
    name: 'Vorbestellung', url: '../vorbestellung/', leer: false,
    sections: {
      hero: ['Erster Bildschirm', 'Großes Kampagnenbild ganz oben.'],
      set: ['Komplettes Set je Farbe', 'Produktfoto auf Beton, Hochformat 2:3 (1600 × 2400). Alle vier mit gleicher Größe und Position.'],
      setBeanie: ['Set mit Beanie je Farbe', 'Wie das Set, zusätzlich mit Beanie. Hochformat 2:3.'],
      hoodie: ['Zip Hoodie vorne je Farbe', 'Gleicher Beton und Zuschnitt wie beim Set.'],
      hoodieHinten: ['Zip Hoodie hinten je Farbe', 'Gleicher Beton und Zuschnitt wie beim Set.'],
      pants: ['Pants vorne je Farbe', 'Gleicher Beton und Zuschnitt wie beim Set.'],
      pantsHinten: ['Pants hinten je Farbe', 'Gleicher Beton und Zuschnitt wie beim Set.'],
      beanie: ['Beanie je Farbe', 'Gleicher Beton wie beim Set.'],
      model: ['Model 1 vorne je Farbe', 'Galerie, Hochformat 2:3. Erstes Bild der Tracksuit-Galerie.'],
      ruecken: ['Model 1 hinten je Farbe', 'Galerie, Hochformat 2:3.'],
      model2: ['Model 2 vorne je Farbe', 'Galerie, Hochformat 2:3.'],
      ruecken2: ['Model 2 hinten je Farbe', 'Galerie, Hochformat 2:3.'],
      model3: ['Model 3 vorne je Farbe (Studio)', 'Galerie, Hochformat 2:3.'],
      ruecken3: ['Model 3 hinten je Farbe (Studio)', 'Galerie, Hochformat 2:3.'],
      lookbook: ['Lookbook', 'Eigene Seite + Vorschau auf der Startseite. Text beginnt mit der Farbe (Black, Navy, Burgundy, Grey), dann erscheint das Bild auch auf der Produktseite.'],
      details: ['Made different (Story-Seite)', 'Drei Detailfotos: Kleeblatt, Reißverschluss, Rücken.'],
    },
  },
  'fivr-shop': {
    name: 'Shop', url: '../intern/shop/', leer: true, // interner Bereich, bis 05.01.2027 nicht öffentlich
    sections: {
      menue: ['Startmenü', 'Hintergrund und die Vorschaubilder, die am Desktop beim Drüberfahren über einen Menüpunkt erscheinen. „Drop 01“ ist nicht mehr im Menü, das Bild dort wird nicht gezeigt.'],
      shopIntro: ['Shop: Intro oben', 'Großes Foto ganz oben auf der Shop-Seite, hinter „Heavyweight Tracksuit“. Darunter kommen die Produkte.'],
      shopKonfigurator: ['Shop: Model je Farbe', 'Wechselt mit der Farbwahl. Am besten 4 Fotos mit gleichem Hintergrund und gleicher Pose.'],
      abstimmung: ['Community Vote: Optionen', 'Optionen der aktuellen Umfrage (Colorways oder neue Teile, z. B. T-Shirt). Text = „Name | #Farbe | Beschreibung“ (Farbe und Beschreibung optional). Frage, Zeitraum und Gewinner unter „Texte & Preise“ → Community Vote.'],
      abstimmungArchiv: ['Community Vote: frühere Umfragen', 'Erscheint als „Past community votes“. Text = „Titel | Gewinner | Drop | Info“, Bild = Gewinner.'],
      heroSlider: ['Drop 01: Slider oben', 'Wechselnde Bilder ganz oben auf der Seite „Drop 01“. Text = Beschriftung.'],
      farben: ['Fotos je Farbe', 'Für Shop-Karten, Produktseiten und Warenkorb.'],
      theSet: ['The Set (Startseite)', 'Achtung: Die Detail-Punkte sind genau auf das Foto „black-plain“ ausgerichtet. Bei einem anderen Foto sitzen sie nicht mehr richtig.'],
      lookbookVorschau: ['Lookbook-Vorschau (Startseite)', '5 Bilder, das erste ist groß.'],
      lookbook: ['Lookbook-Seite', 'Beliebig viele Bilder. Text = kleine Beschriftung beim Drüberfahren.'],
      story: ['Story-Seite', 'Foto neben dem Text.'],
      hintergrund: ['Dunkle Hintergründe', 'Werden automatisch stark abgedunkelt.'],
    },
  },
};

// Listen, deren Einträge { bild, text } sind (auch wenn sie gerade leer sind)
// Listen mit fester Anzahl (Layout braucht genau so viele Bilder): nur austauschen und umsortieren
const FESTE_LISTEN = { 'fivr-prelaunch': ['teaser'], 'fivr-shop': ['lookbookVorschau'] };

const OBJEKT_LISTEN = { 'fivr-teaser': ['vorschau'], 'fivr-shop': ['abstimmung', 'abstimmungArchiv', 'heroSlider', 'lookbook'] };

// Texte & Preise: Beschriftungen der Felder (Datei texte.js je Seite)
const TEXT_GRUPPEN = {
  oben: 'Oben auf der Seite', sneakPeek: 'Sneak peek', socials: 'Instagram & TikTok', preise: 'Preise (in Euro)',
  versand: 'Versand', countdown: 'Countdown', vorbestellung: 'Vorbestellung', produkt: 'Produkt', story: 'Story',
  footer: 'Ganz unten', shopIntro: 'Shop: Intro oben', menue: 'Startmenü', abstimmung: 'Community Vote', pflege: 'Pflegehinweise (leer = ausgeblendet)',
};
const TEXT_LABELS = {
  comingSoon: '„Coming soon“', bald: 'Hinweis, solange die Anmeldung noch nicht aktiv ist', emailFeld: 'Text im leeren E-Mail-Feld', knopf: 'Knopf', fertigTitel: 'Nach dem Absenden: Überschrift', label: 'Ganz oben links (vor dem Datum)', spamHinweis: 'Kleiner Hinweis unter dem Formular (Spam-Ordner)', bestaetigen: 'Nach dem Absenden: Hinweis auf die Begrüßungs-E-Mail',
  fertigText: 'Nach dem Absenden: Text ({datum} = Drop-Datum)', offen: 'Wenn der Countdown abgelaufen ist', offenKnopf: 'Knopf nach Ablauf',
  titel: 'Überschrift', wischen: 'Hinweis zum Wischen (Handy)', instagramName: 'Instagram: angezeigter Name', instagramLink: 'Instagram: Link',
  tiktokName: 'TikTok: angezeigter Name', tiktokLink: 'TikTok: Link', set: 'Tracksuit Set', setRegulaer: 'Tracksuit Set: regulärer Preis nach Drop 01', hoodie: 'Zip Hoodie', pants: 'Wide-Leg Pants',
  beanie: 'Beanie', kosten: 'Versandkosten (Euro)', gratisAb: 'Gratis Versand ab (Euro)', lieferzeit: 'Lieferzeit',
  zeile: 'Kleine Zeile über der Überschrift', titel1: 'Überschrift, 1. Zeile', titel2: 'Überschrift, 2. Zeile', hinweis: 'Hinweis',
  hinweisGold: 'Hinweis (gold)', text: 'Text', gewicht: 'Gewicht', stoff: 'Stoff', farben: 'Farben', zeile1: 'Zeile 1', zeile2: 'Zeile 2',
  aktiv: 'Abstimmung an? (ja / nein)', id: 'Name der Umfrage (neu = neue Runde, z. B. drop03-produkt)', frage: 'Frage', start: 'Start der Abstimmung', ende: 'Ende der Abstimmung',
  ergebnisse: 'Ergebnisse zeigen: sofort / nach-ende / versteckt', stimmen: 'Echte Stimmen aus der Auswertung, z. B. Olive: 12, Stone: 9', gewinner: 'Gewinner (Name der Option, erst nach dem Ende)', freigegeben: 'Gewinner freigegeben für den Drop? (ja / nein)',
  drop: 'Für welchen Drop', siegerZeile1: 'Gewinner: 1. Zeile', siegerZeile2: 'Gewinner: 2. Zeile', siegerZeile3: 'Gewinner: 3. Zeile (leer = „Coming in Drop …“)',
  spruch: 'Spruch', shop: 'Unter „Shop“ ({preis} = Set-Preis)', lookbook: 'Unter „Lookbook“', story: 'Unter „Story“',
};
// Felder mit Datumsauswahl bzw. Auswahlliste (statt freiem Text)
const DATUM = ['abstimmung.start', 'abstimmung.ende'];
const AUSWAHL = {
  'abstimmung.aktiv': [['ja', 'Ja, Abstimmung zeigen'], ['nein', 'Nein, ausblenden']],
  'abstimmung.ergebnisse': [['nach-ende', 'Nach dem Ende zeigen'], ['sofort', 'Sofort zeigen'], ['versteckt', 'Nie zeigen (nur Gewinner)']],
  'abstimmung.freigegeben': [['nein', 'Nein: „Under consideration“'], ['ja', 'Ja: „Coming in Drop …“']],
};
const isPreis = (path) => path[0] === 'preise' || (path[0] === 'versand' && path[1] !== 'lieferzeit');
const preisOk = (v) => /^\s*\d{1,5}([.,]\d{1,2})?\s*$/.test(v);

const WORTE = {
  hintergrund: 'Hintergrund', vorschau: 'Vorschau', shop: 'Shop', lookbook: 'Lookbook', story: 'Story', drop: 'Drop 01',
  black: 'Black', navy: 'Navy', burgundy: 'Burgundy', grey: 'Grey',
  street: 'Street-Foto (Hauptfoto)', street2: 'Street-Foto 2', plain: 'Produktfoto hell (vorne + hinten)',
  hoodieVorne: 'Hoodie vorne', hoodieHinten: 'Hoodie hinten', hoseVorne: 'Hose vorne', flatlay: 'Flatlay',
  studioVorne: 'Studio vorne', studioHinten: 'Studio hinten', studioFrau: 'Studio Frau',
  beanieKarte: 'Beanie-Karte', beanieGalerie: 'Beanie-Galerie',
  theSet: 'The Set', storyText: 'Story Text', newsletter: 'Newsletter', footer: 'Footer', countdown: 'Countdown',
  hero: 'Bild oben', geheim: 'Geheimes Bild',
};

/* ---------- Hilfen ---------- */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = (s) => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const isFile = (ref) => /\.(jpe?g|png|webp|avif|gif)$/i.test(ref);
const clone = (v) => JSON.parse(JSON.stringify(v));
const store = {
  get(k, session) { try { return (session ? sessionStorage : localStorage).getItem(k); } catch (e) { return null; } },
  set(k, v, session) { try { (session ? sessionStorage : localStorage).setItem(k, v); } catch (e) { /* privat */ } },
  del(k) { try { localStorage.removeItem(k); sessionStorage.removeItem(k); } catch (e) { /* privat */ } },
};

/* ---------- bilder.js lesen und schreiben (Kommentare bleiben erhalten) ---------- */
function parseBilder(src, name = 'FIVR_BILDER') {
  let i = src.indexOf('window.' + name);
  if (i < 0) throw new Error('window.' + name + ' nicht gefunden');
  i = src.indexOf('{', i);
  const ws = () => {
    for (;;) {
      while (i < src.length && /\s/.test(src[i])) i++;
      if (src.startsWith('//', i)) { const n = src.indexOf('\n', i); i = n < 0 ? src.length : n; }
      else if (src.startsWith('/*', i)) { i = src.indexOf('*/', i) + 2; }
      else break;
    }
  };
  const str = () => {
    const q = src[i], start = i; let v = ''; i++;
    while (i < src.length) {
      const c = src[i];
      if (c === '\\') { const n = src[i + 1]; v += n === 'n' ? '\n' : n === 't' ? '\t' : n; i += 2; }
      else if (c === q) { i++; break; }
      else { v += c; i++; }
    }
    return { type: 'str', start, end: i, value: v };
  };
  const val = () => {
    ws();
    const c = src[i];
    if (c === '{') {
      const node = { type: 'obj', start: i, entries: [] }; i++;
      for (;;) {
        ws();
        if (src[i] === '}') { i++; break; }
        let key;
        if (src[i] === "'" || src[i] === '"') key = str().value;
        else { const m = /^[A-Za-z_$][\w$]*/.exec(src.slice(i)); if (!m) throw new Error('Unerwartetes Zeichen bei ' + i); key = m[0]; i += key.length; }
        ws();
        if (src[i] !== ':') throw new Error('":" erwartet bei ' + i);
        i++;
        node.entries.push({ key, value: val() });
        ws();
        if (src[i] === ',') i++;
      }
      node.end = i; return node;
    }
    if (c === '[') {
      const node = { type: 'arr', start: i, items: [] }; i++;
      for (;;) {
        ws();
        if (src[i] === ']') { i++; break; }
        node.items.push(val());
        ws();
        if (src[i] === ',') i++;
      }
      node.end = i; return node;
    }
    if (c === "'" || c === '"') return str();
    const m = /^[^,}\]\s]+/.exec(src.slice(i));
    if (!m) throw new Error('Unerwarteter Wert bei ' + i);
    const start = i; i += m[0].length;
    return { type: 'raw', start, end: i, value: JSON.parse(m[0]) };
  };
  return val();
}
function plain(node) {
  if (node.type === 'obj') { const o = {}; node.entries.forEach(e => { o[e.key] = plain(e.value); }); return o; }
  if (node.type === 'arr') return node.items.map(plain);
  return node.value;
}
const q = (s) => "'" + String(s).replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/\n/g, '\\n') + "'";
function ser(v) {
  if (typeof v === 'string') return q(v);
  if (Array.isArray(v)) return '[' + v.map(ser).join(', ') + ']';
  if (v && typeof v === 'object') return '{ ' + Object.entries(v).map(([k, x]) => `${/^[A-Za-z_$][\w$]*$/.test(k) ? k : q(k)}: ${ser(x)}`).join(', ') + ' }';
  return JSON.stringify(v);
}
function buildSrc(site) {
  const src = site.src, reps = [];
  const indentAt = (pos) => { const ls = src.lastIndexOf('\n', pos) + 1; return /^[ \t]*/.exec(src.slice(ls))[0]; };
  const walk = (node, v) => {
    if (node.type === 'str') { if (v !== node.value) reps.push([node.start, node.end, q(v)]); }
    else if (node.type === 'arr') {
      if (JSON.stringify(plain(node)) === JSON.stringify(v)) return;
      const multi = src.slice(node.start, node.end).includes('\n');
      const ind = indentAt(node.start);
      const text = !v.length ? '[]' : multi
        ? '[\n' + v.map(x => `${ind}  ${ser(x)},`).join('\n') + '\n' + ind + ']'
        : '[' + v.map(ser).join(', ') + ']';
      reps.push([node.start, node.end, text]);
    }
    else if (node.type === 'obj') node.entries.forEach(e => walk(e.value, v[e.key]));
  };
  walk(site.ast, site.data);
  reps.sort((a, b) => b[0] - a[0]);
  let out = src;
  reps.forEach(([s, e, t]) => { out = out.slice(0, s) + t + out.slice(e); });
  // Sicherheitsprüfung: neue Datei muss genau die gewünschten Daten ergeben
  if (JSON.stringify(plain(parseBilder(out, site.global))) !== JSON.stringify(site.data)) throw new Error('Prüfung der neuen ' + site.file + ' fehlgeschlagen');
  return out;
}

/* ---------- GitHub ---------- */
let TOKEN = store.get('fivr_gh_token');
async function gh(path, opts = {}) {
  const res = await fetch('https://api.github.com' + path, {
    method: opts.method || 'GET',
    headers: {
      Authorization: 'Bearer ' + TOKEN,
      Accept: 'application/vnd.github+json',
      'X-GitHub-Api-Version': '2022-11-28',
      ...(opts.body ? { 'Content-Type': 'application/json' } : {}),
    },
    body: opts.body ? JSON.stringify(opts.body) : undefined,
    cache: 'no-store',
  });
  if (!res.ok) {
    let msg = '';
    try { msg = (await res.json()).message || ''; } catch (e) { /* egal */ }
    const err = new Error(`GitHub ${res.status}${msg ? ': ' + msg : ''}`);
    err.status = res.status;
    throw err;
  }
  return res.status === 204 ? null : res.json();
}
const b64ToText = (b64) => new TextDecoder().decode(Uint8Array.from(atob(b64.replace(/\s/g, '')), c => c.charCodeAt(0)));
const blobToB64 = (blob) => new Promise((ok, fail) => {
  const r = new FileReader();
  r.onload = () => ok(String(r.result).split(',')[1]);
  r.onerror = fail;
  r.readAsDataURL(blob);
});
const repo = `/repos/${OWNER}/${REPO}`;
async function getBilderJs(site, file = 'bilder.js') {
  const f = await gh(`${repo}/contents/${site}/${file}?ref=${BRANCH}&t=${Date.now()}`);
  return { src: b64ToText(f.content), sha: f.sha };
}

/* ---------- Zustand ---------- */
const S = {
  current: 'fivr-teaser',
  mode: 'bilder',        // 'bilder' oder 'texte'
  sites: {},
  texte: {},
  previews: new Map(),   // "site|ref" -> Vorschau-URL (neue Fotos oder Bilder aus anderen Seiten)
};
Object.keys(SITES).forEach(id => {
  S.sites[id] = { file: 'bilder.js', global: 'FIVR_BILDER', loaded: false, src: '', sha: '', ast: null, orig: null, data: null, pending: new Map(), copies: new Map(), images: null };
  S.texte[id] = { file: 'texte.js', global: 'FIVR_TEXTE', loaded: false, src: '', sha: '', ast: null, orig: null, data: null };
});
const docChanged = (d) => d.loaded && JSON.stringify(d.data) !== JSON.stringify(d.orig);
const changed = (id) => docChanged(S.sites[id]) || docChanged(S.texte[id]);
const texteFehler = () => Object.keys(SITES).some(id => {
  const d = S.texte[id];
  if (!d.loaded) return false;
  let bad = false;
  const walk = (v, path) => { if (typeof v === 'string') { if (isPreis(path) && v.trim() && !preisOk(v)) bad = true; } else if (v && typeof v === 'object') Object.entries(v).forEach(([k, x]) => walk(x, [...path, k])); };
  walk(d.data, []);
  return bad;
});
const anyChanged = () => Object.keys(SITES).some(changed);

function getAt(obj, path) { return path.reduce((o, k) => (o == null ? o : o[k]), obj); }
function setAt(obj, path, v) { const last = path[path.length - 1]; getAt(obj, path.slice(0, -1))[last] = v; }

function previewUrl(site, ref) {
  if (!ref) return '';
  const p = S.previews.get(site + '|' + ref);
  if (p) return p;
  const basis = site === 'fivr-shop' ? '../intern/shop' : `../${site}`;   // Shop liegt im internen Bereich
  return `${basis}/${isFile(ref) ? ref : ref + '-800.webp'}`;
}
function rawUrl(site, ref) {
  return `https://raw.githubusercontent.com/${OWNER}/${REPO}/${BRANCH}/${site}/${isFile(ref) ? ref : ref + '-800.webp'}`;
}
function imgTag(site, ref, alt = '') {
  // Fällt auf GitHub zurück, falls das Bild auf der Seite noch nicht veröffentlicht ist
  return `<img src="${esc(previewUrl(site, ref))}" alt="${esc(alt)}" loading="lazy" data-raw="${esc(rawUrl(site, ref))}" onerror="if(this.dataset.raw&&this.src!==this.dataset.raw){this.src=this.dataset.raw}else{this.replaceWith(Object.assign(document.createElement('span'),{className:'empty',textContent:'Bild nicht gefunden'}))}">`;
}

/* ---------- Fotos umwandeln (WebP 800 + 1600, sonst JPG) ---------- */
async function processFile(file) {
  if (!file || !/^image\//.test(file.type || 'image/')) throw new Error('Das ist kein Bild.');
  const url = URL.createObjectURL(file);
  const img = new Image();
  img.src = url;
  try { await img.decode(); } catch (e) { throw new Error('Dieses Bildformat kann der Browser nicht lesen. Bitte als JPG oder PNG speichern.'); }
  const w0 = img.naturalWidth, h0 = img.naturalHeight;
  const make = (maxW, type, quality) => new Promise(ok => {
    const w = Math.min(maxW, w0), h = Math.round(h0 * w / w0);
    const c = document.createElement('canvas');
    c.width = w; c.height = h;
    c.getContext('2d').drawImage(img, 0, 0, w, h);
    c.toBlob(ok, type, quality);
  });
  const base = (file.name || 'foto').replace(/\.[^.]+$/, '').toLowerCase()
    .replace(/[äöüß]/g, c => ({ ä: 'ae', ö: 'oe', ü: 'ue', ß: 'ss' }[c])).replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 40) || 'foto';
  const name = `${base}-${Date.now().toString(36).slice(-5)}`;
  const small = await make(800, 'image/webp', 0.82);
  if (small && small.type === 'image/webp') {
    const big = await make(1600, 'image/webp', 0.82);
    return { ref: `img/eigene/${name}`, files: [[`img/eigene/${name}-800.webp`, small], [`img/eigene/${name}-1600.webp`, big]], preview: url };
  }
  const jpg = await make(1600, 'image/jpeg', 0.85); // z. B. Safari: kein WebP-Export
  return { ref: `img/eigene/${name}.jpg`, files: [[`img/eigene/${name}.jpg`, jpg]], preview: url };
}
async function addUpload(site, file) {
  const r = await processFile(file);
  S.sites[site].pending.set(r.ref, r.files);
  S.previews.set(site + '|' + r.ref, r.preview);
  S.sites[site].images = null;
  return r.ref;
}

/* ---------- Vorhandene Bilder auflisten ---------- */
async function listImages(site) {
  const s = S.sites[site];
  if (s.images) return s.images;
  const byRef = new Map();
  const dirs = ['img'];
  for (let d = 0; d < dirs.length; d++) {
    const dir = dirs[d];
    let list = [];
    try { list = await gh(`${repo}/contents/${site}/${dir}?ref=${BRANCH}&t=${Date.now()}`); } catch (e) { if (e.status !== 404) throw e; }
    if (dir === 'img' && list.some(f => f.type === 'dir' && f.name === 'eigene')) dirs.push('img/eigene');
    list.filter(f => f.type === 'file' && /\.(jpe?g|png|webp|avif|gif)$/i.test(f.name) && f.name !== 'og.jpg').forEach(f => {
      const rel = `${dir}/${f.name}`;
      const m = /^(.*)-(800|1600)\.webp$/.exec(f.name);
      const ref = m ? `${dir}/${m[1]}` : rel;
      if (!byRef.has(ref)) byRef.set(ref, []);
      byRef.get(ref).push({ rel, sha: f.sha });
    });
  }
  // nur vollständige Paare (800 + 1600) als optimiertes Bild anbieten
  s.images = [...byRef.entries()]
    .filter(([ref, files]) => isFile(ref) || files.length >= 2)
    .map(([ref, files]) => ({ ref, files }))
    .sort((a, b) => (b.ref.startsWith('img/eigene/') - a.ref.startsWith('img/eigene/')) || a.ref.localeCompare(b.ref));
  return s.images;
}

/* ---------- Bildschirme ---------- */
function show(name) { $$('[data-screen]').forEach(el => { el.hidden = el.dataset.screen !== name; }); }

function status(msg, kind = '') {
  const el = $('[data-status]');
  if (!msg) { el.hidden = true; return; }
  el.hidden = false;
  el.className = 'status' + (kind ? ' is-' + kind : '');
  el.innerHTML = msg;
}

// 1. Passwort
$('[data-lock-form]').addEventListener('submit', (e) => {
  e.preventDefault();
  const v = $('#lock-pw').value.trim();
  if (v.toLowerCase() !== PASSWORT.toLowerCase()) { $('[data-lock-err]').textContent = 'Falsches Passwort.'; $('#lock-pw').select(); return; }
  store.set('fivr_edit', '1', true);
  store.set('fivr_zugang', '1'); // darf auch die Vorbestell-Seite vorab sehen
  start();
});

// 2. Schlüssel
$('[data-token-form]').addEventListener('submit', async (e) => {
  e.preventDefault();
  const err = $('[data-token-err]');
  const t = $('#token').value.trim();
  if (!t) { err.textContent = 'Bitte den Schlüssel einfügen.'; return; }
  TOKEN = t;
  err.textContent = 'Prüfe …';
  try {
    await gh(repo);
    store.set('fivr_gh_token', t);
    err.textContent = '';
    start();
  } catch (er) {
    TOKEN = null;
    err.textContent = er.status === 401 ? 'Der Schlüssel ist ungültig oder abgelaufen.' : er.status === 404 ? 'Der Schlüssel hat keinen Zugriff auf fivr-websites. Bei „Repository access“ das Repository auswählen.' : 'Fehler: ' + er.message;
  }
});

$('[data-logout]').addEventListener('click', () => {
  if (anyChanged() && !confirm('Es gibt noch nicht veröffentlichte Änderungen. Trotzdem abmelden?')) return;
  store.del('fivr_gh_token'); store.del('fivr_edit');
  TOKEN = null;
  location.reload();
});

window.addEventListener('beforeunload', (e) => { if (anyChanged()) { e.preventDefault(); e.returnValue = ''; } });

function start() {
  if (store.get('fivr_edit', true) !== '1') { show('lock'); return; }
  if (!TOKEN) { show('setup'); setTimeout(() => $('#token').focus(), 50); return; }
  show('app');
  renderTabs();
  openSite(S.current);
}

/* ---------- Editor ---------- */
function renderTabs() {
  $('[data-tabs]').innerHTML = Object.entries(SITES).map(([id, s]) =>
    `<button type="button" role="tab" data-tab="${id}" aria-selected="${id === S.current}">${esc(s.name)}${changed(id) ? '<span class="dot" title="Geändert"></span>' : ''}</button>`).join('');
  const n = Object.keys(SITES).filter(changed).length;
  const btn = $('[data-publish]');
  btn.disabled = !n || texteFehler();
  btn.textContent = n ? `Veröffentlichen (${n} ${n === 1 ? 'Seite' : 'Seiten'})` : 'Veröffentlichen';
  $$('[data-mode]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.mode === S.mode)));
}
$('[data-modes]').addEventListener('click', (e) => {
  const b = e.target.closest('[data-mode]');
  if (b && b.dataset.mode !== S.mode) { S.mode = b.dataset.mode; renderTabs(); openSite(S.current); }
});
$('[data-tabs]').addEventListener('click', (e) => {
  const b = e.target.closest('[data-tab]');
  if (b) { S.current = b.dataset.tab; renderTabs(); openSite(S.current); }
});

async function openSite(id) {
  const s = S.mode === 'texte' ? S.texte[id] : S.sites[id];
  const main = $('[data-main]');
  if (!s.loaded) {
    main.innerHTML = '<p class="loading">Lädt …</p>';
    try {
      const f = await getBilderJs(id, s.file);
      s.src = f.src; s.sha = f.sha; s.ast = parseBilder(f.src, s.global); s.orig = plain(s.ast); s.data = clone(s.orig); s.loaded = true;
    } catch (er) {
      if (er.status === 401) { store.del('fivr_gh_token'); TOKEN = null; show('setup'); $('[data-token-err]').textContent = 'Der Schlüssel ist abgelaufen. Bitte einen neuen eintragen.'; return; }
      main.innerHTML = `<p class="loading">Konnte ${esc(id)}/${esc(s.file)} nicht laden (${esc(er.message)}).</p>`;
      return;
    }
  }
  if (S.current === id) render();
}

function slotHtml(site, path, label, opts = {}) {
  const ref = getAt(S.sites[site].data, path);
  const origRef = getAt(S.sites[site].orig, path);
  const isNew = ref !== origRef;
  const p = JSON.stringify(path);
  return `<div class="slot${isNew ? ' is-changed' : ''}" data-path='${esc(p)}'>
    <button type="button" class="slot__img" data-pick title="Bild austauschen">
      ${ref ? imgTag(site, ref, label) : '<span class="empty">Kein Bild</span>'}
      ${isNew ? '<span class="badge">Neu</span>' : ''}
      <span class="swap">Austauschen</span>
    </button>
    <div class="slot__label">${esc(label)}</div>
    <div class="slot__ref">${esc(ref || '–')}</div>
    ${opts.text !== undefined ? `<input class="input slot__text" data-text='${esc(JSON.stringify(opts.textPath))}' value="${esc(opts.text)}" placeholder="Beschriftung">` : ''}
    ${opts.tools || ''}
  </div>`;
}

function renderTexte() {
  const id = S.current, site = SITES[id], d = S.texte[id];
  const parts = [`<div class="intro"><span>${esc(site.name)}: Texte und Preise ändern. Leeres Feld = ursprünglicher Text. Rechtstexte und Einwilligungs-Häkchen sind hier bewusst nicht änderbar. Erst „Veröffentlichen“ macht es live.</span><a href="${esc(site.url)}" target="_blank" rel="noopener">Seite ansehen ↗</a></div>`];
  Object.entries(d.data).forEach(([grp, obj]) => {
    if (!obj || typeof obj !== 'object') return;
    let html = `<section class="section"><h2>${esc(TEXT_GRUPPEN[grp] || grp)}</h2>`;
    if (grp === 'preise') html += '<p class="hint">Nur Zahlen, z. B. 89 oder 19,99. Keine erfundenen Streichpreise. „Regulärer Preis nach Drop 01“ wird nicht durchgestrichen, die Ersparnis wird automatisch berechnet.</p>';
    html += '<div class="tfields">';
    Object.entries(obj).forEach(([k, v]) => {
      if (typeof v !== 'string') return;
      const path = [grp, k], key = esc(JSON.stringify(path));
      const orig = getAt(d.orig, path);
      const cls = 'tfield' + (v !== orig ? ' is-changed' : '') + (isPreis(path) && v.trim() && !preisOk(v) ? ' is-bad' : '');
      const label = `${esc(TEXT_LABELS[k] || k)}${v !== orig ? '<small>geändert</small>' : ''}`;
      const wahl = AUSWAHL[`${grp}.${k}`];
      const field = DATUM.includes(`${grp}.${k}`)
        ? `<div class="tfield__date"><input class="input" type="datetime-local" data-tpath='${key}' data-kind="datum" value="${esc(v.trim().replace(' ', 'T'))}"><button type="button" class="mini" data-clear='${key}'>Leeren</button></div><p class="hint" style="margin:0">Uhrzeit Berlin. Leer = ${k === 'start' ? 'sofort offen' : 'kein Ende'}.</p>`
        : wahl
        ? `<select class="input" data-tpath='${key}'>${wahl.map(([w, t]) => `<option value="${esc(w)}"${w === v.trim() ? ' selected' : ''}>${esc(t)}</option>`).join('')}${wahl.some(([w]) => w === v.trim()) ? '' : `<option value="${esc(v)}" selected>${esc(v)}</option>`}</select>`
        : isPreis(path)
        ? `<div class="tfield__euro"><input class="input" inputmode="decimal" data-tpath='${key}' value="${esc(v)}"><span>€</span></div>`
        : (v.length > 60 || grp === 'vorbestellung' && k.includes('ext'))
          ? `<textarea data-tpath='${key}' rows="3">${esc(v)}</textarea>`
          : `<input class="input" data-tpath='${key}' value="${esc(v)}">`;
      html += `<div class="${cls}"><label>${label}</label>${field}<p class="tfield__err">${isPreis(path) && v.trim() && !preisOk(v) ? 'Bitte nur eine Zahl eingeben, z. B. 89 oder 19,99.' : ''}</p></div>`;
    });
    parts.push(html + '</div></section>');
  });
  $('[data-main]').innerHTML = parts.join('');
  renderTabs();
}

function render() {
  if (S.mode === 'texte') { renderTexte(); return; }
  const id = S.current, site = SITES[id], s = S.sites[id];
  const parts = [`<div class="intro"><span>${esc(site.name)}: Auf ein Bild klicken (oder ein Foto darauf ziehen), um es auszutauschen. Erst „Veröffentlichen“ macht es live.</span><a href="${esc(site.url)}" target="_blank" rel="noopener">Seite ansehen ↗</a></div>`];

  Object.keys(s.data).forEach(top => {
    const [title, hint] = site.sections[top] || [WORTE[top] || top, ''];
    let html = `<section class="section"><h2>${esc(title)}</h2>${hint ? `<p class="hint">${esc(hint)}</p>` : ''}`;
    const node = (val, path) => {
      if (typeof val === 'string') return `<div class="grid">${slotHtml(id, path, WORTE[path[path.length - 1]] || path[path.length - 1])}</div>`;
      if (Array.isArray(val)) {
        const objects = val.some(x => x && typeof x === 'object') || (path.length === 1 && (OBJEKT_LISTEN[id] || []).includes(path[0]));
        const fest = path.length === 1 && (FESTE_LISTEN[id] || []).includes(path[0]);
        let g = '<div class="grid">';
        val.forEach((item, i) => {
          const tools = `<div class="slot__tools">
            <button type="button" class="mini" data-move="-1" data-list='${esc(JSON.stringify(path))}' data-i="${i}" ${i === 0 ? 'disabled' : ''} title="Nach vorne">←</button>
            <button type="button" class="mini" data-move="1" data-list='${esc(JSON.stringify(path))}' data-i="${i}" ${i === val.length - 1 ? 'disabled' : ''} title="Nach hinten">→</button>
            ${fest ? '' : `<button type="button" class="mini" data-del data-list='${esc(JSON.stringify(path))}' data-i="${i}" title="Aus der Liste entfernen">Entfernen</button>`}
          </div>`;
          if (item && typeof item === 'object') {
            g += slotHtml(id, [...path, i, 'bild'], `Bild ${i + 1}`, { text: item.text || '', textPath: [...path, i, 'text'], tools });
          } else {
            g += slotHtml(id, [...path, i], `Bild ${i + 1}`, { tools });
          }
        });
        if (!fest) g += `<button type="button" class="add" data-add='${esc(JSON.stringify(path))}' data-objects="${objects ? 1 : 0}"><b>+</b>Bild hinzufügen</button>`;
        g += '</div>';
        return g;
      }
      // Objekt: einfache Felder sammeln, Unterobjekte als Gruppe
      let out = '', buf = '';
      const flush = () => { if (buf) { out += `<div class="grid">${buf}</div>`; buf = ''; } };
      Object.entries(val).forEach(([k, v]) => {
        if (typeof v === 'string') buf += slotHtml(id, [...path, k], WORTE[k] || k);
        else {
          flush();
          out += `<p class="group">${esc([...path.slice(1), k].map(x => WORTE[x] || x).join(' · '))}</p>` + node(v, [...path, k]);
        }
      });
      flush();
      return out;
    };
    html += node(s.data[top], [top]) + '</section>';
    parts.push(html);
  });
  $('[data-main]').innerHTML = parts.join('');
  renderTabs();
}

/* Klicks im Editor */
$('[data-main]').addEventListener('click', (e) => {
  const id = S.current, s = S.sites[id];
  const pick = e.target.closest('[data-pick]');
  if (pick) { openPicker({ site: id, path: JSON.parse(pick.closest('[data-path]').dataset.path), mode: 'set' }); return; }
  const add = e.target.closest('[data-add]');
  if (add) { openPicker({ site: id, path: JSON.parse(add.dataset.add), mode: 'add', objects: add.dataset.objects === '1' }); return; }
  const mv = e.target.closest('[data-move]');
  if (mv) {
    const list = getAt(s.data, JSON.parse(mv.dataset.list)), i = +mv.dataset.i, j = i + +mv.dataset.move;
    [list[i], list[j]] = [list[j], list[i]];
    render(); return;
  }
  const del = e.target.closest('[data-del]');
  if (del) { getAt(s.data, JSON.parse(del.dataset.list)).splice(+del.dataset.i, 1); render(); }
});
$('[data-main]').addEventListener('click', (e) => {
  const c = e.target.closest('[data-clear]');
  if (!c) return;
  const inp = c.parentElement.querySelector('input');
  inp.value = '';
  inp.dispatchEvent(new Event('input', { bubbles: true }));
});
$('[data-main]').addEventListener('input', (e) => {
  const tf = e.target.closest('[data-tpath]');
  if (tf) {
    const path = JSON.parse(tf.dataset.tpath), d = S.texte[S.current];
    setAt(d.data, path, tf.dataset.kind === 'datum' ? tf.value.replace('T', ' ') : tf.value);
    const box = tf.closest('.tfield'), bad = isPreis(path) && tf.value.trim() && !preisOk(tf.value);
    box.classList.toggle('is-changed', getAt(d.data, path) !== getAt(d.orig, path));
    box.classList.toggle('is-bad', !!bad);
    $('.tfield__err', box).textContent = bad ? 'Bitte nur eine Zahl eingeben, z. B. 89 oder 19,99.' : '';
    renderTabs();
    return;
  }
  const t = e.target.closest('[data-text]');
  if (t) { setAt(S.sites[S.current].data, JSON.parse(t.dataset.text), t.value); renderTabs(); }
});

/* Foto direkt auf ein Bild ziehen (PC) */
$('[data-main]').addEventListener('dragover', (e) => {
  const slot = e.target.closest('.slot, .add');
  if (!slot || !e.dataTransfer.types.includes('Files')) return;
  e.preventDefault();
  $$('.is-drag').forEach(x => x.classList.remove('is-drag'));
  slot.classList.add('is-drag');
});
$('[data-main]').addEventListener('dragleave', (e) => { const slot = e.target.closest('.slot, .add'); if (slot && !slot.contains(e.relatedTarget)) slot.classList.remove('is-drag'); });
$('[data-main]').addEventListener('drop', async (e) => {
  const slot = e.target.closest('.slot, .add');
  if (!slot) return;
  e.preventDefault();
  slot.classList.remove('is-drag');
  const file = e.dataTransfer.files[0];
  if (!file) return;
  const id = S.current;
  try {
    status('Foto wird vorbereitet …');
    const ref = await addUpload(id, file);
    if (slot.dataset.path) setAt(S.sites[id].data, JSON.parse(slot.dataset.path), ref);
    else { const list = getAt(S.sites[id].data, JSON.parse(slot.dataset.add)); list.push(slot.dataset.objects === '1' ? { bild: ref, text: '' } : ref); }
    status('');
    render();
  } catch (er) { status(esc(er.message), 'err'); }
});

/* ---------- Bild-Auswahl ---------- */
let PICK = null;
const picker = $('[data-picker]');
$('[data-picker-close]').addEventListener('click', () => picker.close());
picker.addEventListener('click', (e) => { if (e.target === picker) picker.close(); });

async function openPicker(ctx) {
  PICK = ctx;
  const label = ctx.mode === 'add' ? 'Bild hinzufügen' : 'Bild austauschen';
  $('[data-picker-kicker]').textContent = `${SITES[ctx.site].name} · ${ctx.path.map(x => WORTE[x] || (typeof x === 'number' ? `Bild ${x + 1}` : x)).filter(x => x !== 'bild').join(' · ')}`;
  $('[data-picker-title]').textContent = label;
  const box = $('[data-existing]');
  box.innerHTML = '<p class="pick-group">Vorhandene Bilder werden geladen …</p>';
  picker.showModal();
  try {
    const current = ctx.mode === 'set' ? getAt(S.sites[ctx.site].data, ctx.path) : null;
    const own = await listImages(ctx.site);
    const ownRefs = new Set(own.map(x => x.ref));
    const pend = [...S.sites[ctx.site].pending.keys()].filter(r => !ownRefs.has(r));
    const tile = (site, ref, from) => `<button type="button" class="pick${ref === current && !from ? ' is-current' : ''}" data-ref="${esc(ref)}" ${from ? `data-from="${esc(from)}"` : ''}><span>${imgTag(site, ref)}</span><small>${esc(ref.replace(/^img\//, ''))}</small></button>`;
    let html = '';
    if (ctx.mode === 'set' && SITES[ctx.site].leer && current) html += '<button type="button" class="btn btn--ghost btn--sm remove" data-none>Kein Bild an dieser Stelle</button>';
    html += `<p class="pick-group">Bilder dieser Seite</p><div class="pick-grid">${pend.map(r => tile(ctx.site, r)).join('')}${own.map(x => tile(ctx.site, x.ref)).join('')}</div>`;
    for (const other of Object.keys(SITES)) {
      if (other === ctx.site) continue;
      const imgs = (await listImages(other)).filter(x => !ownRefs.has(x.ref));
      if (imgs.length) html += `<p class="pick-group">Aus „${esc(SITES[other].name)}“ übernehmen</p><div class="pick-grid">${imgs.map(x => tile(other, x.ref, other)).join('')}</div>`;
    }
    if (PICK === ctx) box.innerHTML = html;
  } catch (er) {
    box.innerHTML = `<p class="err">Konnte die Bilder nicht laden: ${esc(er.message)}</p>`;
  }
}

function applyPick(ref) {
  const { site, path, mode, objects } = PICK;
  const data = S.sites[site].data;
  if (mode === 'add') getAt(data, path).push(objects ? { bild: ref, text: '' } : ref);
  else setAt(data, path, ref);
  picker.close();
  render();
}

$('[data-existing]').addEventListener('click', async (e) => {
  if (e.target.closest('[data-none]')) { applyPick(''); return; }
  const b = e.target.closest('[data-ref]');
  if (!b || !PICK) return;
  const ref = b.dataset.ref, from = b.dataset.from;
  if (from) {
    // Bild aus einer anderen Seite: Dateien werden beim Veröffentlichen in diese Seite kopiert
    const src = (await listImages(from)).find(x => x.ref === ref);
    S.sites[PICK.site].copies.set(ref, src.files);
    S.previews.set(PICK.site + '|' + ref, previewUrl(from, ref));
  }
  applyPick(ref);
});

const fileInput = $('[data-file]');
const drop = $('[data-drop]');
async function useFile(file) {
  if (!file || !PICK) return;
  drop.classList.add('is-busy');
  $('b', drop).textContent = 'Foto wird vorbereitet …';
  try {
    const ref = await addUpload(PICK.site, file);
    applyPick(ref);
  } catch (er) {
    alert(er.message);
  } finally {
    drop.classList.remove('is-busy');
    $('b', drop).textContent = 'Neues Foto hochladen';
    fileInput.value = '';
  }
}
fileInput.addEventListener('change', () => useFile(fileInput.files[0]));
drop.addEventListener('dragover', (e) => { e.preventDefault(); drop.classList.add('is-over'); });
drop.addEventListener('dragleave', () => drop.classList.remove('is-over'));
drop.addEventListener('drop', (e) => { e.preventDefault(); drop.classList.remove('is-over'); useFile(e.dataTransfer.files[0]); });

/* ---------- Veröffentlichen: ein Commit für alles ---------- */
function usedRefs(v, set = new Set()) {
  if (typeof v === 'string') { if (v) set.add(v); }
  else if (Array.isArray(v)) v.forEach(x => usedRefs(x, set));
  else if (v && typeof v === 'object') Object.values(v).forEach(x => usedRefs(x, set));
  return set;
}

$('[data-publish]').addEventListener('click', async () => {
  const ids = Object.keys(SITES).filter(changed);
  if (!ids.length) return;
  const btn = $('[data-publish]');
  btn.disabled = true;
  try {
    status('Prüfe, ob sich inzwischen etwas geändert hat …');
    if (texteFehler()) throw new Error('Bei einem Preis steht keine gültige Zahl.');
    const docs = [];   // alle geänderten Dateien (bilder.js / texte.js)
    ids.forEach(id => { if (docChanged(S.sites[id])) docs.push([id, S.sites[id]]); if (docChanged(S.texte[id])) docs.push([id, S.texte[id]]); });
    for (const [id, d] of docs) {
      const cur = await getBilderJs(id, d.file);
      if (cur.sha !== d.sha) {
        throw new Error(`„${SITES[id].name}“ (${d.file}) wurde inzwischen woanders geändert. Bitte die Seite neu laden (deine Änderungen hier gehen dabei verloren) und noch einmal machen.`);
      }
    }
    const ref = await gh(`${repo}/git/ref/heads/${BRANCH}`);
    const baseCommit = await gh(`${repo}/git/commits/${ref.object.sha}`);
    const tree = [], built = {};
    const uploads = [];
    ids.forEach(id => {
      const s = S.sites[id], used = usedRefs(s.data || {});
      s.pending.forEach((files, r) => { if (used.has(r)) files.forEach(([rel, blob]) => uploads.push([`${id}/${rel}`, blob])); });
      s.copies.forEach((files, r) => { if (used.has(r)) files.forEach(f => tree.push({ path: `${id}/${f.rel}`, mode: '100644', type: 'blob', sha: f.sha })); });
    });
    for (let k = 0; k < uploads.length; k++) {
      status(`Lade Foto ${k + 1} von ${uploads.length} hoch …`);
      const blob = await gh(`${repo}/git/blobs`, { method: 'POST', body: { content: await blobToB64(uploads[k][1]), encoding: 'base64' } });
      tree.push({ path: uploads[k][0], mode: '100644', type: 'blob', sha: blob.sha });
    }
    status('Speichere …');
    for (const [id, d] of docs) {
      const k = id + '|' + d.file;
      built[k] = buildSrc(d);
      const blob = await gh(`${repo}/git/blobs`, { method: 'POST', body: { content: built[k], encoding: 'utf-8' } });
      tree.push({ path: `${id}/${d.file}`, mode: '100644', type: 'blob', sha: blob.sha });
      built[k + '|sha'] = blob.sha;
    }
    const newTree = await gh(`${repo}/git/trees`, { method: 'POST', body: { base_tree: baseCommit.tree.sha, tree } });
    const was = [docs.some(([, d]) => d.file === 'bilder.js') && 'Bilder', docs.some(([, d]) => d.file === 'texte.js') && 'Texte/Preise'].filter(Boolean).join(' und ');
    const message = `${was} geändert im Bearbeitungsmodus (${ids.map(id => SITES[id].name).join(', ')})`;
    const commit = await gh(`${repo}/git/commits`, { method: 'POST', body: { message, tree: newTree.sha, parents: [ref.object.sha] } });
    await gh(`${repo}/git/refs/heads/${BRANCH}`, { method: 'PATCH', body: { sha: commit.sha } });

    docs.forEach(([id, d]) => {
      const k = id + '|' + d.file;
      d.src = built[k]; d.sha = built[k + '|sha']; d.ast = parseBilder(d.src, d.global); d.orig = clone(d.data);
    });
    ids.forEach(id => { const s = S.sites[id]; s.pending.clear(); s.copies.clear(); s.images = null; });
    // Die Vorschau-URLs bleiben, bis GitHub Pages die neuen Fotos ausliefert
    status(`Gespeichert. In 1–2 Minuten ist es live: ${ids.map(id => `<a href="${esc(SITES[id].url)}" target="_blank" rel="noopener">${esc(SITES[id].name)} ↗</a>`).join(' · ')} (dort einmal neu laden).`, 'ok');
    render();
  } catch (er) {
    status('Nicht gespeichert: ' + esc(er.status === 401 ? 'Der Schlüssel ist ungültig oder abgelaufen. Bitte abmelden und einen neuen eintragen.' : er.status === 403 || er.status === 404 ? 'Der Schlüssel darf nicht schreiben. Bei „Contents“ muss „Read and write“ stehen.' : er.message), 'err');
  } finally {
    renderTabs();
  }
});

start();
