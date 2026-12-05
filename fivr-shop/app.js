/* =========================================================================
   FIVR. — Shop (statisch, Hash-Routing, Warenkorb in localStorage)
   =========================================================================
   EINSTELLUNGEN — hier anpassen
   ========================================================================= */

// Offizieller Verkaufsstart Drop 01. Europe/Berlin, Januar = +01:00.
// Vorher: Checkout gesperrt (Hinweis-Dialog), egal welcher CHECKOUT_MODE eingestellt ist.
const DROP_DATE = '2027-01-05T18:00:00+01:00';
const isLive = () => Date.now() >= new Date(DROP_DATE).getTime();

// Neue Navigation (Hamburger-Menü links mit Navigation / Service / Rechtliches) ab dem Verkaufsstart.
// In der internen Vorschau (/intern/shop/) und beim Testen ist sie immer an, damit man sie vorher sieht.
const NEW_NAV_FROM = DROP_DATE;

// Support-Kontakt (steht auch im Impressum)
const SUPPORT_EMAIL = 'support@fivr-clothing.com';
const SUPPORT_PHONE = '+49 1556 2121502';

// Preise in CENT (8900 = 89,00 €). Keine Streichpreise, kein Fake-Sale.
// Preise stehen in texte.js (im Bearbeitungsmodus änderbar). Hier nur Ersatzwerte in CENT, falls texte.js fehlt.
const T_ = window.FIVR_TEXTE || {};
const euroToCent = (v, fb) => { const n = parseFloat(String(v ?? '').replace(',', '.')); return isFinite(n) && n >= 0 ? Math.round(n * 100) : fb; };
const tP = T_.preise || {};
const PRICES = { set: euroToCent(tP.set, 8900), hoodie: euroToCent(tP.hoodie, 5900), pants: euroToCent(tP.pants, 3900), beanie: euroToCent(tP.beanie, 1999) };
// Regulärer Set-Preis NACH Drop 01 (texte.js: preise.setRegulaer). 0 / leer = kein Hinweis.
// Bewusst NICHT durchgestrichen: Der Preis wurde vorher nie verlangt, ist also kein „vorheriger Preis“ (§ 11 PAngV).
// Angezeigt als Einführungspreis: „Regular price after Drop 01: 104,99 € · You save 15,00 €“.
const SET_REGULAR = euroToCent(tP.setRegulaer, 0);
const DROP_SAVING = SET_REGULAR > PRICES.set ? SET_REGULAR - PRICES.set : 0;

// Versand & Retoure
const SHIPPING_COST = euroToCent((T_.versand || {}).kosten, 499);          // 4,99 € innerhalb Deutschlands
const FREE_SHIPPING_FROM = euroToCent((T_.versand || {}).gratisAb, 15000); // gratis ab 150 €
const RETURN_DAYS = 14;
const DELIVERY_TIME = ((T_.versand || {}).lieferzeit || '').trim() || '20–30 days';   // auch in AGB/Versand (unten, LEGAL)
const CARRIERS = 'DHL, Hermes or DPD';
const DELAY_DAYS = 10;   // mehr als X Tage über der Lieferzeit = Rabattcode als Entschuldigung
const SHIP_INFO = [
  `Estimated delivery time: ${DELIVERY_TIME}.`,
  `We ship with ${CARRIERS}, depending on your area and availability.`,
  `If your order arrives more than ${DELAY_DAYS} days later than the stated delivery time, you get a free discount code for your next order as an apology.`,
];
// Pflichtangabe Preis (Kleinunternehmer): Endpreis, keine Umsatzsteuer, plus Versand
const TAX_NOTE = '<span lang="de">Endpreis zzgl. <a href="#/shipping">Versand</a>. Gemäß § 19 UStG wird keine Umsatzsteuer berechnet.</span>';
const LIMITED_NOTE = 'Drop 01 is a limited edition. Quantities are limited.';

// Social-Links
const SOCIAL = {
  instagram: 'https://instagram.com/fivr.clothing',
  tiktok: 'https://www.tiktok.com/@fivr.clothing',
};

// Newsletter-Formular (Formspree o. ä.). Leer = Demo-Modus.
const NEWSLETTER_ENDPOINT = '';
// Endpoint für die Online-Widerrufsfunktion ("Vertrag widerrufen"). Leer = Demo-Modus.
const WITHDRAWAL_ENDPOINT = '';
// 'json' (Formspree) oder 'form' (klassischer Formular-POST)
const FORM_MODE = 'json';

// FIVR COMMUNITY VOTE (Shop-Seite, direkt unter den Produkten)
// Die Umfrage selbst (Frage, Zeitraum, Ergebnisse, Gewinner) steht in texte.js unter `abstimmung`,
// die Optionen (Bild + „Name | #Farbe | Beschreibung“) in bilder.js unter `abstimmung`, frühere Umfragen unter `abstimmungArchiv`.
// Alles im Bearbeitungsmodus änderbar. Stimmen gehen an das Brevo-Formular „Community Vote“ (Liste „Community Vote“):
// eine Stimme pro E-Mail-Adresse (erneut abstimmen ersetzt die alte Stimme). Ausgezählt wird in „FIVR. Anmeldungen“.
// Leer = Abstimmen ist ausgeschaltet (es wird nichts vorgetäuscht, der Knopf zeigt „Voting opens soon“).
const VOTE_FORM_ENDPOINT = 'https://ed8cd1ec.sibforms.com/serve/MUIFAAMQ4wqQzS6VUGyaBQjowEkyC2_6RH_6sWUoSD8erN-A2DdOG9wUhPDTEDAWHVdwIYNwoNYF4dmSL6PnZ0YxWGlZZrR5DbWoVs57BEaCEwKXQbyoNKMhRpy8Lz902daj7ZZ70AvJROqDYw6aQwLtZwHVkV1DJYaFZUr0ph-Fw6-F4STyepx-L2j_d8wN4PuG-a3Zq45s0tsynA==';   // Brevo-Formular „Community Vote“ (Liste #5)
const VOTE_BREVO_FELDER = { email: 'EMAIL', umfrage: 'UMFRAGE', stimme: 'STIMME', marketing: 'MARKETING' };
// Farbflächen für Optionen ohne Bild und ohne #Farbe (Name klein geschrieben, erstes Wort reicht)
const VOTE_COLORS = {
  chocolate: '#3f2a20', olive: '#4a4d2c', stone: '#b6ac9a', forest: '#1d3a2b', sand: '#cbbb9c', cream: '#e8e0cf',
  white: '#e9e8e3', charcoal: '#2b2b2e', brown: '#4a3426', green: '#2a3b2c', blue: '#22304f', baby: '#a9c3dc',
  red: '#5e1b22', burgundy: '#6b1d2a', navy: '#1d2740', grey: '#8d8d90', gray: '#8d8d90', black: '#111111',
};

// Checkout
// 'demo'    = Hinweis-Dialog (bis Shopify steht)
// 'shopify' = Weiterleitung per Shopify-Cart-Permalink (https://shop.myshopify.com/cart/VARIANT:MENGE,...)
const CHECKOUT_MODE = 'demo';
const SHOPIFY_STORE_DOMAIN = '';      // z. B. 'fivr-clothing.myshopify.com'
// Shopify-Varianten-IDs je Produkt + Größe, z. B. 'set-black-M': '44123456789012'.
// Gratis-Beanie: in Shopify als automatischen Rabatt "Kaufe X, erhalte Y" anlegen.
const SHOPIFY_VARIANT_IDS = {};

/* ========================================================================= */

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = (s) => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const wait = (ms) => new Promise(r => setTimeout(r, ms));
/** Text aus texte.js mit Ersatztext; {preis} = Set-Preis. */
const tx = (path, fb) => { const v = path.split('.').reduce((o, k) => (o == null ? o : o[k]), T_); const t = typeof v === 'string' && v.trim() ? v.trim() : fb; return t.replace(/\{preis\}/g, money(PRICES.set)); };
const LEAF = 'M0.8 -1.9C1.3 -2.2 1.8 -3.3 2.4 -4C2.9 -4.8 3.4 -5.5 3.9 -6.2C4.3 -6.9 4.8 -7.6 5.1 -8.4C5.3 -9.2 5.1 -10.2 5.3 -11.1C5.5 -11.9 6 -12.7 6.3 -13.4C6.7 -14.2 7 -15 7.4 -15.8C7.8 -16.6 8.1 -17.4 8.5 -18.1C8.9 -18.9 9.4 -19.6 9.9 -20.3C10.4 -21 10.9 -21.8 11.5 -22.4C12.1 -23.1 12.8 -23.8 13.4 -24.5C14 -25.1 14.6 -25.8 15.2 -26.5C15.8 -27.2 16.4 -27.9 17 -28.5C17.6 -29.2 18.1 -29.9 18.6 -30.6C19.2 -31.4 19.6 -32.1 20.1 -32.9C20.5 -33.6 20.9 -34.4 21.3 -35.1C21.6 -35.9 21.9 -36.7 22.2 -37.5C22.5 -38.4 22.7 -39.2 22.9 -40.1C23 -40.9 23.1 -41.9 23.1 -42.7C23.1 -43.6 23 -44.6 22.8 -45.4C22.6 -46.3 22.3 -47.1 21.9 -47.8C21.5 -48.6 21 -49.3 20.4 -50C19.8 -50.7 19.2 -51.4 18.5 -52C17.8 -52.6 17.1 -53 16.3 -53.4C15.5 -53.7 14.6 -53.8 13.7 -53.9C12.8 -54 11.9 -54 11 -53.9C10.1 -53.9 9.2 -53.8 8.4 -53.5C7.5 -53.3 6.8 -52.9 6 -52.5C5.2 -52.2 4.4 -51.8 3.6 -51.5C2.9 -51.1 2.2 -50.4 1.4 -50.2C0.6 -50 -0.4 -49.9 -1.2 -50.1C-2 -50.3 -2.7 -50.9 -3.5 -51.3C-4.3 -51.7 -5 -52.1 -5.8 -52.5C-6.6 -52.8 -7.4 -53.2 -8.2 -53.5C-9 -53.7 -9.9 -53.8 -10.8 -53.9C-11.7 -54 -12.7 -54.1 -13.6 -54C-14.4 -53.9 -15.3 -53.7 -16.1 -53.4C-16.9 -53.1 -17.7 -52.7 -18.4 -52.2C-19.1 -51.6 -19.7 -50.9 -20.3 -50.2C-20.9 -49.5 -21.5 -48.8 -21.9 -48.1C-22.3 -47.3 -22.7 -46.5 -22.9 -45.7C-23.1 -44.8 -23.2 -43.9 -23.2 -43C-23.2 -42.1 -23.1 -41.2 -23 -40.3C-22.8 -39.4 -22.7 -38.6 -22.4 -37.8C-22.2 -36.9 -21.8 -36.2 -21.4 -35.4C-21.1 -34.6 -20.7 -33.8 -20.3 -33.1C-19.8 -32.3 -19.4 -31.6 -18.9 -30.8C-18.4 -30.1 -17.8 -29.4 -17.3 -28.7C-16.7 -28 -16 -27.4 -15.4 -26.7C-14.8 -26 -14.3 -25.3 -13.6 -24.7C-13 -24 -12.3 -23.3 -11.7 -22.7C-11.1 -22 -10.6 -21.3 -10.1 -20.5C-9.6 -19.8 -9.1 -19.1 -8.7 -18.3C-8.3 -17.6 -8 -16.8 -7.6 -16C-7.2 -15.2 -6.8 -14.5 -6.5 -13.7C-6.1 -12.9 -5.7 -12.1 -5.5 -11.3C-5.2 -10.5 -5.3 -9.5 -5.1 -8.7C-4.9 -7.9 -4.5 -7.2 -4 -6.4C-3.6 -5.7 -3 -5 -2.5 -4.3C-2 -3.6 -1.5 -2.5 -0.9 -2.1C-0.4 -1.8 0.2 -1.6 0.8 -1.9Z';

/** Geldbetrag in Cent -> "89 €" / "19,99 €" */
function money(cents, { forceDecimals = false } = {}) {
  if (!forceDecimals && cents % 100 === 0) return `${cents / 100} €`;
  return `${(cents / 100).toFixed(2).replace('.', ',')} €`;
}

/** 5 Herzblätter (je 72°) als SVG-Markup; jedes Blatt in einer <g>, damit CSS-Transforms die Drehung nicht überschreiben. */
function cloverMarkup() {
  let s = '';
  for (let i = 0; i < 5; i++) s += `<g transform="rotate(${i * 72})"><path d="${LEAF}" pathLength="100"/></g>`;
  return s;
}

/* ---------- Bilder ---------- */
// Welche Fotos wo erscheinen, steht in bilder.js (window.FIVR_BILDER).
const B = window.FIVR_BILDER || {};
B.farben = B.farben || {};
B.hintergrund = B.hintergrund || {};

// Bekannte Maße der mitgelieferten WebP-Dateien [Breite klein, Breite groß, Höhe groß]
// (nur für exakte srcset-Angaben; neue Bilder funktionieren auch ohne Eintrag hier)
const IMG = {};
(function buildImgTable() {
  const set = (n, d) => { IMG[n] = d; };
  ['wall', 'sky', 'asphalt', 'garage'].forEach(n => set(`bg-${n}`, [800, 1600, 900]));
  ['black', 'navy', 'burgundy', 'grey'].forEach(c => {
    set(`${c}-plain`, [714, 1428, 1600]);
    set(`${c}-flatlay`, [640, 1122, 1402]);
    set(`${c}-hoodie-back`, [800, 1254, 1254]);
    set(`${c}-hoodie-front`, c === 'black' ? [800, 1254, 1254] : [800, 1600, 1600]);
    set(`${c}-pants-front`, [640, 1122, 1402]);
    set(`${c}-studio-front`, [640, 1122, 1402]);
    set(`${c}-studio-women`, c === 'navy' ? [640, 1280, 1600] : [640, 1122, 1402]);
    if (c !== 'burgundy') set(`${c}-studio-back`, [640, 1122, 1402]);
  });
  set('burgundy-studio-beanie', [640, 1280, 1600]);
  set('street-black-solo', [640, 1122, 1402]);
  set('street-black-women', [640, 1122, 1402]);
  set('street-navy-solo', [640, 1280, 1600]);
  set('street-navy-duo', [600, 1088, 1447]);
  set('street-kiosk-trio', [600, 1086, 1448]);
})();

const ALT = {
  'street-black-solo': 'Model in the black FIVR. tracksuit on a wet street at night under street lights',
  'street-black-women': 'Model in the black FIVR. tracksuit leaning on a car at night',
  'street-navy-solo': 'Model in the navy FIVR. tracksuit on a train platform at dusk',
  'street-navy-duo': 'Two models in navy FIVR. tracksuits seen from behind, five leaf clover on the back',
  'street-kiosk-trio': 'Three people in black and grey FIVR. tracksuits inside a late night kiosk',
  'burgundy-studio-beanie': 'Model in the burgundy tracksuit wearing the matching clover beanie',
  'burgundy-studio-front': 'Model in the burgundy FIVR. tracksuit',
  'grey-studio-back': 'Model in the grey FIVR. tracksuit from behind, clover on the back',
  'navy-studio-women': 'Model in the navy FIVR. tracksuit',
  'black-studio-back': 'Model in the black FIVR. tracksuit from behind, white clover on the back',
};

const isFile = (ref) => /\.(jpe?g|png|webp|avif|gif)$/i.test(ref);
const baseName = (ref) => String(ref).replace(/^img\//, '').replace(/\.[a-z0-9]+$/i, '');

/** Bild-Tag aus einem Eintrag in bilder.js: 'img/name' (optimiert) oder 'img/datei.jpg' (wie sie ist). */
function pic(ref, { alt, sizes = '100vw', lazy = true, cls = '', high = false } = {}) {
  if (!ref) return '';
  ref = String(ref).trim();
  const a = ` alt="${esc(alt ?? ALT[baseName(ref)] ?? '')}"${cls ? ` class="${cls}"` : ''}${lazy ? ' loading="lazy"' : ''}${high ? ' fetchpriority="high"' : ''} decoding="async"`;
  if (isFile(ref)) return `<img src="${esc(ref)}"${a}>`;
  const d = IMG[baseName(ref)];
  const src = `${ref}-800.webp`, big = `${ref}-1600.webp`;
  if (d) return `<img src="${src}" srcset="${src} ${d[0]}w, ${big} ${d[1]}w" sizes="${sizes}" width="${d[1]}" height="${d[2]}"${a}>`;
  return `<img src="${src}" srcset="${src} 800w, ${big} 1600w" sizes="${sizes}"${a}>`;
}
/** Größte Version eines Bildes (für die Lightbox). */
const bigSrc = (ref) => (isFile(ref) ? ref : `${ref}-1600.webp`);

/** Bilder mit data-bild="pfad.im.config" in der index.html (z. B. Footer) austauschen. */
function applyStaticBilder() {
  $$('[data-bild]').forEach(img => {
    const ref = img.dataset.bild.split('.').reduce((o, k) => (o == null ? o : o[k]), B);
    if (!ref || typeof ref !== 'string') return;
    const src = isFile(ref) ? ref : `${ref}-800.webp`;
    if (img.getAttribute('src') === src) return;
    if (isFile(ref)) img.removeAttribute('srcset'); else img.srcset = `${ref}-800.webp 800w, ${ref}-1600.webp 1600w`;
    img.src = src;
  });
}

/* ---------- Produktdaten ---------- */
const SIZES = ['XS', 'S', 'M', 'L', 'XL', '2XL', '3XL']; // muss zu SIZE_CHART (unten) passen
const COLOR_KEYS = ['black', 'navy', 'burgundy', 'grey'];
const COLORS = {
  black:    { name: 'Black',    hex: '#111111', zip: 'White zipper',       tint: '#0f0f11', clover: '#ecebe6' },
  navy:     { name: 'Navy',     hex: '#1d2740', zip: 'Matte black zipper', tint: '#0d0f16', clover: '#121212' },
  burgundy: { name: 'Burgundy', hex: '#6b1d2a', zip: 'Matte black zipper', tint: '#140d10', clover: '#121212' },
  grey:     { name: 'Grey',     hex: '#bdbdbd', zip: 'Matte black zipper', tint: '#121214', clover: '#121212' },
};

const TYPES = {
  set: {
    name: 'Tracksuit Set', cat: 'sets', sizes: SIZES,
    copy: 'Heavyweight 420 gsm French terry cotton. Boxy zip hoodie, wide-leg pants. Five leaves on the back. Zero luck involved.',
    details: ['420 gsm French terry cotton', 'Rib cuffs and hem, min. 500 gsm', 'Clover with embroidered edge, printed fill', 'Zip hoodie: boxy, cropped, kangaroo pocket, panel seams', 'Pants: baggy wide leg, knee panels, back pocket', '"FIVR." on chest and left thigh, clover on back and right leg', '"Seductive Success" embroidery, lower back'],
  },
  hoodie: {
    name: 'Zip Hoodie', cat: 'hoodies', sizes: SIZES,
    copy: 'Heavyweight 420 gsm French terry. Boxy, cropped fit. FIVR. on the chest, five leaves on the back.',
    details: ['420 gsm French terry cotton', 'Rib cuffs and hem, min. 500 gsm', 'Boxy, cropped fit with panel seams', 'Kangaroo pocket', '"FIVR." on the chest', 'Large clover on the back: embroidered edge, printed fill', '"Seductive Success" embroidery, lower back'],
  },
  pants: {
    name: 'Wide-Leg Pants', cat: 'pants', sizes: SIZES,
    copy: 'Heavyweight 420 gsm French terry. Baggy wide leg with knee panels. FIVR. on the left thigh, clover on the right leg.',
    details: ['420 gsm French terry cotton', 'Rib waistband, min. 500 gsm, drawcord', 'Baggy wide leg with knee panels', 'Back pocket', '"FIVR." on the left thigh', 'Clover on the right leg: embroidered edge, printed fill'],
  },
  beanie: {
    name: 'Clover Beanie', cat: 'beanies', sizes: ['OS'],
    copy: 'The five leaf clover on your head. Free with every tracksuit set, in the matching colorway.',
    details: ['Five leaf clover on the front', 'One size', 'Free with every tracksuit set in the same colorway'],
  },
};

const PRODUCTS = [];
['set', 'hoodie', 'pants', 'beanie'].forEach(type => COLOR_KEYS.forEach(color => {
  PRODUCTS.push({ id: `${type}-${color}`, type, color, name: TYPES[type].name, price: PRICES[type], cat: TYPES[type].cat });
}));
const byId = (id) => PRODUCTS.find(p => p.id === id);

/** Bilder je Produkt (aus bilder.js): model (mit Model) und plain (helles Produktfoto). */
function productImages(p) {
  const c = p.color, cn = COLORS[c].name, F = B.farben[c] || {};
  const g = (ref, paper = false, alt) => (ref ? { img: ref, paper, alt } : null);
  const uniq = (arr) => arr.filter((x, i) => x && arr.findIndex(y => y && y.img === x.img) === i);
  switch (p.type) {
    case 'set': return {
      model: F.street || F.studioVorne, plain: F.plain,
      gallery: uniq([
        g(F.street), g(F.plain, true, `${cn} tracksuit, hoodie and pants, front and back`),
        g(F.studioVorne, false, `Model wearing the ${cn} tracksuit, front`),
        g(F.studioHinten, false, `Model wearing the ${cn} tracksuit, back with five leaf clover`),
        g(F.studioFrau, false, `Model wearing the ${cn} tracksuit`),
        g(F.street2),
        g(F.flatlay, false, `${cn} tracksuit laid flat`),
        g(F.hoodieHinten, true, `${cn} zip hoodie, back`),
      ]),
    };
    case 'hoodie': return {
      model: F.studioVorne || F.street, plain: F.hoodieVorne,
      gallery: uniq([
        g(F.hoodieVorne, true, `${cn} zip hoodie, front`), g(F.hoodieHinten, true, `${cn} zip hoodie, back with five leaf clover`),
        g(F.studioVorne, false, `Model wearing the ${cn} zip hoodie, front`), g(F.studioHinten, false, `Model wearing the ${cn} zip hoodie, back`),
        g(F.street),
      ]),
    };
    case 'pants': return {
      model: F.studioFrau || F.street, plain: F.hoseVorne,
      gallery: uniq([
        g(F.hoseVorne, true, `${cn} wide-leg pants, front`), g(F.studioFrau, false, `Model wearing the ${cn} wide-leg pants`),
        g(F.flatlay, false, `${cn} tracksuit laid flat`), g(F.street),
      ]),
    };
    default: return {
      model: F.beanieKarte || null, plain: F.beanieKarte || null,
      gallery: uniq([F.beanieKarte ? g(F.beanieKarte, false, `Clover beanie in ${cn}`) : { beanie: true, img: '#art' }, ...(F.beanieGalerie || []).map(r => g(r))]),
    };
  }
}

function beanieArt(color, cls = '') {
  const col = COLORS[color];
  return `<div class="beanie-art ${cls}" style="--bc:${col.hex};--cc:${col.clover}" role="img" aria-label="Clover beanie in ${col.name}"><svg aria-hidden="true"><use href="#clover"/></svg><span>Clover Beanie</span></div>`;
}

/* ---------- Größen ---------- */
/*
 * Größentabellen (Size Charts des Herstellers): Maße von Zip Hoodie und Pants, flach gemessen in cm (Toleranz 1–3 cm).
 * Die Körpergröße-/Gewichts-Spannen des Herstellers sind bewusst NICHT übernommen (passten nicht zur Realität).
 * Ändern: nur hier die Zahlen anpassen, Tabellen und Größenrechner richten sich automatisch danach.
 * XS ist abgeleitet (nicht vom Hersteller): je Maß ein Größenschritt unter S.
 */
const SIZE_CHART = [
  //  Größe   Hoodie: Brust Schulter Ärmel Länge (flach, cm)        Pants: Länge Bund Hüfte Beinöffnung (flach, cm)
  { size: 'XS',  chest: 55, shoulder: 53, sleeve: 55, length: 65, plength: 99,  waist: 31, hip: 47, opening: 23 },
  { size: 'S',   chest: 57, shoulder: 55, sleeve: 56, length: 67, plength: 100, waist: 33, hip: 49, opening: 24 },
  { size: 'M',   chest: 59, shoulder: 57, sleeve: 57, length: 69, plength: 101, waist: 35, hip: 51, opening: 25 },
  { size: 'L',   chest: 61, shoulder: 59, sleeve: 58, length: 71, plength: 102, waist: 37, hip: 53, opening: 26 },
  { size: 'XL',  chest: 63, shoulder: 61, sleeve: 59, length: 73, plength: 103, waist: 39, hip: 55, opening: 27 },
  { size: '2XL', chest: 65, shoulder: 63, sleeve: 60, length: 75, plength: 104, waist: 41, hip: 57, opening: 28 },
  { size: '3XL', chest: 67, shoulder: 65, sleeve: 61, length: 77, plength: 105, waist: 43, hip: 59, opening: 29 },
];
// Spalten je Kleidungsstück
const SIZE_GARMENTS = {
  hoodie: { name: 'Zip Hoodie', cols: [
    { key: 'chest', label: 'Chest', unit: 'cm' }, { key: 'shoulder', label: 'Shoulder', unit: 'cm' },
    { key: 'sleeve', label: 'Sleeve', unit: 'cm' }, { key: 'length', label: 'Length', unit: 'cm' }] },
  pants: { name: 'Pants', cols: [
    { key: 'plength', label: 'Length', unit: 'cm' }, { key: 'waist', label: 'Waist', unit: 'cm' },
    { key: 'hip', label: 'Hip', unit: 'cm' }, { key: 'opening', label: 'Leg open.', unit: 'cm' }] },
};
// Welche Tabellen auf welchem Produkt gezeigt werden. Fehlt der Eintrag = kein Size Guide (Beanie = One size).
const PRODUCT_SIZE_GUIDES = { set: ['hoodie', 'pants'], hoodie: ['hoodie'], pants: ['pants'] };

/**
 * Größenempfehlung nach Körperbau (nicht nach den Größen-Spannen des Herstellers):
 * 1. Aus Körpergröße und Gewicht werden Brust-, Taillen- und Hüftumfang geschätzt (Durchschnittswerte, BMI-basiert).
 * 2. Hoodie: kleinste Größe, deren Brustumfang (Brustbreite flach × 2) mindestens FIT.chestEase cm Luft lässt (boxy Schnitt).
 *    Pants: kleinste Größe mit FIT.hipEase cm Luft an der Hüfte, deren Gummibund (flach × 2, dehnbar) die Taille schafft.
 * 3. Set = die größere der beiden. Oversized = eine Größe größer.
 * Abgestimmt am Betreiber: 175 cm / 60 kg trägt S.
 */
const FIT = { chestEase: 22, hipEase: 4, waistStretch: 1.3 };
function estimateBody(h, w) {
  const bmi = w / ((h / 100) ** 2), d = h - 175;
  return { bmi, chest: 52 + 1.9 * bmi + 0.15 * d, waist: 18 + 2.9 * bmi + 0.25 * d, hip: 60 + 1.6 * bmi + 0.1 * d };
}
function recommendSize(h, w, fit, type = 'set') {
  const b = estimateBody(h, w), last = SIZE_CHART.length - 1;
  const topOk = (r) => r.chest * 2 >= b.chest + FIT.chestEase;
  const bottomOk = (r) => r.hip * 2 >= b.hip + FIT.hipEase && r.waist * 2 * FIT.waistStretch >= b.waist;
  const first = (ok) => { const i = SIZE_CHART.findIndex(ok); return i === -1 ? last : i; };
  const top = first(topOk), bottom = first(bottomOk);
  let i = type === 'hoodie' ? top : type === 'pants' ? bottom : Math.max(top, bottom);
  const over = (type !== 'pants' && !topOk(SIZE_CHART[last])) || (type !== 'hoodie' && !bottomOk(SIZE_CHART[last]));
  let capped = false;
  if (fit === 'oversized') { if (i < last) i += 1; else capped = true; }
  return { size: SIZES[i], index: i, capped, over, body: b, top: SIZES[top], bottom: SIZES[bottom], type, h };
}
/** Erklärtext zur Empfehlung (Englisch, wie die Website). */
function recommendText(h, w, fit, r) {
  const b = r.body, row = SIZE_CHART[r.index], big = SIZES[SIZES.length - 1];
  if (r.over) return `For <b>${h} cm / ${w} kg</b> even <b>${big}</b>, our largest size, may sit close. Check the chest and hip measurements in the chart, or write to us.`;
  const est = r.type === 'pants'
    ? `From <b>${h} cm / ${w} kg</b> we estimate your hips at about <b>${Math.round(b.hip)} cm</b>.`
    : `From <b>${h} cm / ${w} kg</b> we estimate your chest at about <b>${Math.round(b.chest)} cm</b>${r.type === 'set' ? ` and your hips at about <b>${Math.round(b.hip)} cm</b>` : ''}.`;
  const room = r.type === 'pants'
    ? `<b>${r.size}</b> leaves about ${Math.round(row.hip * 2 - b.hip)} cm room at the hips for the wide leg.`
    : `<b>${r.size}</b> leaves about ${Math.round(row.chest * 2 - b.chest)} cm room in the chest for the boxy fit.`;
  const split = r.type === 'set' && r.top !== r.bottom ? ` The hoodie alone would be ${r.top}, the pants ${r.bottom}: we go with the larger one.` : '';
  const tall = r.type !== 'hoodie' && row.plength < 0.55 * h && r.index < SIZES.length - 1 ? ' Tall? Go one size up for more leg length.' : '';
  const over = fit === 'oversized' ? (r.capped ? ` ${big} is our largest size.` : ' One size up for the oversized look.') : '';
  return `${est} ${room}${split}${over}${tall}`;
}
/** Größentabelle eines Kleidungsstücks als HTML (nur die Maße des Kleidungsstücks). */
function sizeTableHtml(garment) {
  const cols = SIZE_GARMENTS[garment].cols;
  const cell = (r, c) => r[c.key];
  return `<div class="sg-table-wrap"><table class="sg-table">
      <thead><tr><th scope="col">Size</th>${cols.map(c => `<th scope="col">${c.label}<small>${c.unit}</small></th>`).join('')}</tr></thead>
      <tbody>${SIZE_CHART.map((r, i) => `<tr data-i="${i}"><th scope="row">${r.size}</th>${cols.map(c => `<td>${cell(r, c)}</td>`).join('')}</tr>`).join('')}</tbody>
    </table></div>`;
}
/** Tabellen für ein Produkt (bei mehreren mit Reitern). */
function sizeTablesHtml(garments) {
  if (garments.length === 1) return `<p class="sg-name">${SIZE_GARMENTS[garments[0]].name}</p>${sizeTableHtml(garments[0])}`;
  return `<div class="sg-tabs" role="tablist" aria-label="Garment">${garments.map((g, i) => `<button type="button" role="tab" aria-selected="${i === 0}" aria-controls="sg-${g}" id="tab-${g}">${SIZE_GARMENTS[g].name}</button>`).join('')}</div>
    ${garments.map((g, i) => `<div id="sg-${g}" role="tabpanel" aria-labelledby="tab-${g}"${i ? ' hidden' : ''}>${sizeTableHtml(g)}</div>`).join('')}`;
}
function mountSizeTabs(root) {
  const tabs = $$('[role="tab"]', root);
  tabs.forEach(t => t.addEventListener('click', () => {
    tabs.forEach(x => { x.setAttribute('aria-selected', String(x === t)); $('#' + x.getAttribute('aria-controls'), root).hidden = x !== t; });
  }));
}

/* ---------- Speicher (localStorage, mit Fallback) ---------- */
const store = {
  get(k, fallback) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : fallback; } catch (e) { return fallback; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* privater Modus: nur im Speicher */ } },
};

/* =========================================================================
   WARENKORB
   ========================================================================= */
let cart = store.get('fivr_cart_v1', []).filter(l => byId(l.id));

function saveCart() { store.set('fivr_cart_v1', cart); renderCart(); }

/** Jedes Set bekommt ein Gratis-Beanie in derselben Farbe (gleiche Menge); verwaiste Beanies fliegen raus. */
function syncGifts() {
  const sets = cart.filter(l => !l.gift && byId(l.id).type === 'set');
  cart = cart.filter(l => !l.gift || sets.some(s => s.key === l.parent));
  sets.forEach(s => {
    const gift = cart.find(l => l.gift && l.parent === s.key);
    if (gift) { gift.qty = s.qty; return; }
    const idx = cart.indexOf(s);
    cart.splice(idx + 1, 0, { key: `gift|${s.key}`, id: `beanie-${byId(s.id).color}`, size: 'OS', qty: s.qty, gift: true, parent: s.key });
  });
}

function addToCart(id, size, qty = 1) {
  const key = `${id}|${size}`;
  const line = cart.find(l => l.key === key);
  if (line) line.qty = Math.min(10, line.qty + qty);
  else cart.push({ key, id, size, qty });
  syncGifts();
  saveCart();
  const btn = $('[data-open-cart]');
  btn.classList.remove('bump'); void btn.offsetWidth; btn.classList.add('bump');
}
function setQty(key, qty) {
  const line = cart.find(l => l.key === key);
  if (!line || line.gift) return;
  if (qty <= 0) cart = cart.filter(l => l !== line);
  else line.qty = Math.min(10, qty);
  syncGifts();
  saveCart();
}
function removeLine(key) { cart = cart.filter(l => l.key !== key); syncGifts(); saveCart(); }

function totals() {
  const subtotal = cart.reduce((s, l) => s + (l.gift ? 0 : byId(l.id).price * l.qty), 0);
  const count = cart.reduce((s, l) => s + (l.gift ? 0 : l.qty), 0);
  const shipping = subtotal === 0 || subtotal >= FREE_SHIPPING_FROM ? 0 : SHIPPING_COST;
  return { subtotal, shipping, total: subtotal + shipping, count, toFree: Math.max(0, FREE_SHIPPING_FROM - subtotal) };
}

function cartHTML() {
  if (!cart.length) {
    return `<div class="cart-empty">
      <svg aria-hidden="true"><use href="#clover"/></svg>
      <p>Your cart is empty.</p>
      <a class="btn btn--gold" href="#/shop" data-close-cart>Shop Drop 01 <svg aria-hidden="true"><use href="#i-arrow"/></svg></a>
    </div>`;
  }
  const t = totals();
  const pct = Math.min(100, (t.subtotal / FREE_SHIPPING_FROM) * 100);
  const lines = cart.map(l => {
    const p = byId(l.id), col = COLORS[p.color], im = productImages(p);
    const thumb = !im.plain ? beanieArt(p.color) : pic(im.plain, { sizes: '84px', alt: `${p.name} in ${col.name}` });
    return `<li class="cline${l.gift ? ' is-gift' : ''}">
      <a class="cline__img" href="#/product/${p.id}" data-close-cart tabindex="-1" aria-hidden="true">${thumb}</a>
      <div class="cline__main">
        <div class="cline__top">
          <a class="cline__name" href="#/product/${p.id}" data-close-cart>${esc(p.name)}</a>
          <span class="cline__price">${l.gift ? money(0, { forceDecimals: true }) : money(p.price * l.qty)}</span>
        </div>
        <p class="cline__meta">${col.name}${l.size !== 'OS' ? ` · ${l.size}` : ' · One size'}${l.qty > 1 && !l.gift ? ` · ${money(p.price)} each` : ''}${p.type === 'set' && DROP_SAVING ? ' · Drop 01 price' : ''}</p>
        <div class="cline__row">
          ${l.gift
            ? `<span class="cline__free"><svg aria-hidden="true"><use href="#clover"/></svg>Free with set${l.qty > 1 ? ` · ${l.qty}×` : ''}</span>`
            : `<div class="qty" role="group" aria-label="Quantity for ${esc(p.name)} ${col.name} ${l.size}">
                 <button type="button" data-dec="${esc(l.key)}" aria-label="Decrease quantity"><svg><use href="#i-minus"/></svg></button>
                 <output aria-live="polite">${l.qty}</output>
                 <button type="button" data-inc="${esc(l.key)}" aria-label="Increase quantity"${l.qty >= 10 ? ' disabled' : ''}><svg><use href="#i-plus"/></svg></button>
               </div>
               <button type="button" class="cline__rm" data-remove="${esc(l.key)}">Remove</button>`}
        </div>
      </div>
    </li>`;
  }).join('');
  return `<div class="cart">
    <div class="cart__ship${t.toFree === 0 ? ' is-free' : ''}">
      <p>${t.toFree === 0 ? '<b>Free shipping</b> unlocked.' : `You're only <b>${money(t.toFree, { forceDecimals: true })}</b> away from free shipping`}</p>
      <div class="bar" role="progressbar" aria-label="Progress to free shipping" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.round(pct)}"><span style="--w:${pct}%"></span></div>
    </div>
    <ul class="cart__lines">${lines}</ul>
    <div class="cart__sum">
      <dl>
        <dt>Subtotal</dt><dd>${money(t.subtotal, { forceDecimals: true })}</dd>
        <dt>Shipping (DE)</dt><dd>${t.shipping === 0 ? 'Free' : money(t.shipping, { forceDecimals: true })}</dd>
        <dt class="total">Total</dt><dd>${money(t.total, { forceDecimals: true })}</dd>
      </dl>
      <button class="btn btn--gold btn--block" type="button" data-checkout>Checkout <svg aria-hidden="true"><use href="#i-arrow"/></svg></button>
      <p class="cart__note">Delivery in approx. ${esc(DELIVERY_TIME)} · ${RETURN_DAYS} days to return.<br>${TAX_NOTE}</p>
    </div>
  </div>`;
}

function renderCart() {
  const t = totals();
  const btn = $('[data-open-cart]');
  $('[data-cart-count]').textContent = t.count;
  btn.classList.toggle('has-items', t.count > 0);
  btn.setAttribute('aria-label', `Open cart, ${t.count} item${t.count === 1 ? '' : 's'}`);
  $('[data-cart-count-title]').textContent = t.count ? `(${t.count})` : '';
  $('[data-cart-root]').innerHTML = cartHTML();
  const page = $('[data-cartpage-root]');
  if (page) page.innerHTML = cartHTML();
}

/* ---------- Quick Add (aus der Übersicht in den Warenkorb) ---------- */
let qaId = null, qaSize = null;
function openQuickAdd(id) {
  const p = byId(id), T = TYPES[p.type], col = COLORS[p.color];
  if (T.sizes.length === 1) { addToCart(id, T.sizes[0]); toast(`Added: ${p.name} · ${col.name}`); return; }
  qaId = id; qaSize = null;
  const im = productImages(p);
  $('[data-qa-root]').innerHTML = `
    <div class="qa__prod">
      <div class="qa__img">${im.plain ? withMatte(pic(im.plain, { sizes: '96px', alt: '' })) : ''}</div>
      <div><p class="qa__name">${esc(p.name)}</p><p class="qa__meta">${col.name} · <b>${money(p.price)}</b></p></div>
    </div>
    <div>
      <p class="opt__lbl"><span>Size</span><button type="button" class="link" data-qa-sg>Size guide</button></p>
      ${sizeChips('qa-size', T.sizes)}
      <p class="size-err" aria-live="polite" style="margin-top:8px"></p>
    </div>
    <button class="btn btn--gold btn--block" type="button" data-qa-add>Add to cart · ${money(p.price)}</button>
    ${p.type === 'set' ? `<p class="qa__note"><svg aria-hidden="true"><use href="#clover"/></svg>Beanie in ${col.name} included for free.</p>` : ''}
    <a class="link qa__more" href="#/product/${p.id}">All details <svg aria-hidden="true"><use href="#i-arrow"/></svg></a>`;
  matte($('[data-qa-root]'));
  $('#qa-title').textContent = 'Quick add';
  openModal('quick-add');
}
document.addEventListener('click', (e) => {
  const q = e.target.closest('[data-quick]');
  if (q) { e.preventDefault(); openQuickAdd(q.dataset.quick); return; }
  const root = e.target.closest('[data-qa-root]');
  if (!root) return;
  if (e.target.closest('[data-qa-sg]')) {
    const p = byId(qaId);
    openSizeGuide((s) => { openQuickAdd(qaId); const r = $(`input[name="qa-size"][value="${s}"]`); if (r) { r.checked = true; qaSize = s; } }, p.type, p.name);
    return;
  }
  if (e.target.closest('.qa__more')) { $('#quick-add').close(); return; }
  if (e.target.closest('[data-qa-add]')) {
    const chips = $('.chips', root);
    if (!qaSize) { $('.size-err', root).textContent = 'Select a size.'; chips.classList.remove('is-shake'); void chips.offsetWidth; chips.classList.add('is-shake'); return; }
    const p = byId(qaId);
    addToCart(qaId, qaSize);
    $('#quick-add').close();
    toast(`Added: ${p.name} · ${COLORS[p.color].name} · ${qaSize}`);
  }
});
document.addEventListener('change', (e) => {
  if (e.target.name === 'qa-size') { qaSize = e.target.value; const err = $('[data-qa-root] .size-err'); if (err) err.textContent = ''; }
});

// Ereignisse im Warenkorb (Drawer + Warenkorb-Seite)
document.addEventListener('click', (e) => {
  const inc = e.target.closest('[data-inc]'); if (inc) { const l = cart.find(x => x.key === inc.dataset.inc); if (l) setQty(l.key, l.qty + 1); return; }
  const dec = e.target.closest('[data-dec]'); if (dec) { const l = cart.find(x => x.key === dec.dataset.dec); if (l) setQty(l.key, l.qty - 1); return; }
  const rm = e.target.closest('[data-remove]'); if (rm) { removeLine(rm.dataset.remove); return; }
  if (e.target.closest('[data-checkout]')) { checkout(); return; }
  if (e.target.closest('[data-close-cart]')) { const d = $('#cart'); if (d.open) d.close(); }
});

function checkout() {
  if (!isLive()) { openModal('checkout'); return; }   // vor dem Verkaufsstart nie zur Kasse
  if (CHECKOUT_MODE === 'shopify' && SHOPIFY_STORE_DOMAIN) {
    const items = [];
    let missing = false;
    cart.forEach(l => {
      const vid = SHOPIFY_VARIANT_IDS[`${l.id}-${l.size}`];
      if (!vid) { missing = true; return; }
      items.push(`${vid}:${l.qty}`);
    });
    if (!missing && items.length) { window.location.href = `https://${SHOPIFY_STORE_DOMAIN}/cart/${items.join(',')}`; return; }
    console.warn('[FIVR.] Shopify-Varianten-IDs fehlen, zeige Demo-Checkout.');
  }
  openModal('checkout');
}

/* =========================================================================
   DIALOGE, MENÜ, TOAST
   ========================================================================= */
function openModal(id) {
  const d = document.getElementById(id);
  if (!d) return;
  $$('dialog[open]').forEach(o => { if (o !== d) o.close(); });
  if (!d.open) d.showModal();
  document.body.classList.add('has-modal');
}
$$('dialog').forEach(d => {
  d.addEventListener('close', () => { if (!$('dialog[open]')) document.body.classList.remove('has-modal'); });
  d.addEventListener('click', (e) => { if (e.target === d && !d.classList.contains('lightbox')) d.close(); });
  $$('[data-close]', d).forEach(b => b.addEventListener('click', () => d.close()));
});
$('[data-open-cart]').addEventListener('click', () => openModal('cart'));
// Navigation: vor dem Verkaufsstart wie bisher (Shop / Lookbook / Story), ab NEW_NAV_FROM Hamburger-Menü von links
const NEW_NAV = Date.now() >= new Date(NEW_NAV_FROM).getTime() || /\/intern\//.test(location.pathname) || location.protocol === 'file:' || /[?&]nav=neu/.test(location.search);
document.body.classList.toggle('nav-v2', NEW_NAV);
$('[data-open-menu]').addEventListener('click', () => openModal(NEW_NAV ? 'sidenav' : 'menu'));
$$('#menu a, #sidenav a').forEach(a => a.addEventListener('click', () => a.closest('dialog').close()));
(function sidenavSwipe() {
  // Wischen nach links schließt das Menü
  const d = $('#sidenav');
  let x0 = null, y0 = null;
  d.addEventListener('touchstart', (e) => { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
  d.addEventListener('touchend', (e) => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0;
    if (dx < -60 && Math.abs(dx) > Math.abs(dy)) d.close();
    x0 = y0 = null;
  });
})();

let toastTimer;
function toast(msg) {
  const t = $('[data-toast]');
  t.textContent = msg;
  t.classList.add('is-on');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('is-on'), 2600);
}

/* ---------- Size Guide ---------- */
let sizeGuideUse = null;
/** Öffnet den Size Guide genau für dieses Produkt (type = 'set', 'hoodie', 'pants', ...). */
function openSizeGuide(onUse = null, type = 'set', productName = '') {
  sizeGuideUse = onUse;
  renderSizeGuide($('[data-size-guide-root]'), type);
  $('#sg-title').textContent = productName ? `Size guide · ${productName}` : 'Size guide';
  openModal('size-guide');
}

function renderSizeGuide(root, type) {
  const garments = PRODUCT_SIZE_GUIDES[type] || ['hoodie', 'pants'];
  root.innerHTML = `
    ${sizeTablesHtml(garments)}
    <p class="sg-note">Measured flat, in cm. Tolerance 1–3 cm.${type === 'set' ? ' Hoodie and pants come in the same size.' : ''}</p>
    <form class="calc" novalidate>
      <h3 class="calc__title">Find your size</h3>
      <div class="calc__row">
        <label class="calc__unit"><span class="sr">Height in cm</span><input class="input" name="h" type="number" inputmode="numeric" min="140" max="210" placeholder="Height"><span aria-hidden="true">cm</span></label>
        <label class="calc__unit"><span class="sr">Weight in kg</span><input class="input" name="w" type="number" inputmode="numeric" min="40" max="160" placeholder="Weight"><span aria-hidden="true">kg</span></label>
      </div>
      <div class="chips" role="radiogroup" aria-label="Preferred fit" style="grid-template-columns:1fr 1fr">
        <label class="chip"><input type="radio" name="fit" value="regular" checked><span>Regular</span></label>
        <label class="chip"><input type="radio" name="fit" value="oversized"><span>Oversized</span></label>
      </div>
      <button class="btn btn--ghost btn--block" type="submit">Get my size</button>
      <p class="calc__err" data-calc-err aria-live="polite"></p>
      <div class="calc__result" data-calc-result hidden aria-live="polite">
        <span class="calc__size" data-calc-size></span>
        <p class="calc__text" data-calc-text></p>
        ${sizeGuideUse ? '<button type="button" class="link calc__use" data-calc-use>Select this size</button>' : ''}
      </div>
    </form>`;
  mountSizeTabs(root);
  const form = $('.calc', root);
  let current = null;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const h = parseFloat(form.h.value), w = parseFloat(form.w.value);
    if (!(h >= 140 && h <= 210) || !(w >= 40 && w <= 160)) {
      $('[data-calc-err]', root).textContent = 'Enter a height between 140 and 210 cm and a weight between 40 and 160 kg.';
      $('[data-calc-result]', root).hidden = true;
      return;
    }
    $('[data-calc-err]', root).textContent = '';
    const fit = form.fit.value;
    const r = recommendSize(h, w, fit, PRODUCT_SIZE_GUIDES[type] ? type : 'set');
    current = r.size;
    $('[data-calc-size]', root).textContent = r.size;
    $('[data-calc-text]', root).innerHTML = recommendText(h, w, fit, r);
    $('[data-calc-result]', root).hidden = false;
    $$('tr[data-i]', root).forEach(tr => tr.classList.toggle('is-hit', Number(tr.dataset.i) === r.index));
  });
  const use = $('[data-calc-use]', root);
  if (use) use.addEventListener('click', () => { if (current && sizeGuideUse) { sizeGuideUse(current); $('#size-guide').close(); } });
}

/* =========================================================================
   FORMULARE (Newsletter, Widerruf)
   ========================================================================= */
async function postForm(endpoint, data) {
  if (!endpoint) {
    console.info('[FIVR.] Demo-Modus: kein Endpoint gesetzt. Diese Daten würden gesendet:', data);
    await wait(650);
    return;
  }
  let body, headers = { Accept: 'application/json' };
  if (FORM_MODE === 'form') { body = new FormData(); Object.entries(data).forEach(([k, v]) => body.append(k, String(v))); }
  else { body = JSON.stringify(data); headers['Content-Type'] = 'application/json'; }
  const res = await fetch(endpoint, { method: 'POST', headers, body });
  if (!res.ok) throw new Error('HTTP ' + res.status);
}

/* =========================================================================
   VIEWS
   ========================================================================= */
/** Einführungspreis Drop 01 (nur Set): kein Streichpreis, sondern Hinweis auf den späteren regulären Preis. */
function dropNote(p, short = false) {
  if (p.type !== 'set' || !DROP_SAVING) return '';
  const reg = money(SET_REGULAR, { forceDecimals: true }), save = money(DROP_SAVING, { forceDecimals: true });
  return short
    ? `<span class="card__drop">Regular ${reg} after Drop 01</span>`
    : `<p class="dropnote"><span class="tag">Drop 01 price</span><span>Regular price after Drop 01: <b>${reg}</b>. You save <b>${save}</b> with Drop 01.</span></p>`;
}

/**
 * Produktfotos auf hellem oder dunklem Studiohintergrund: Die Fläche hinter dem Bild bekommt genau die Farbe
 * des Bildrands, damit Bild und Karte eine Fläche bilden (keine sichtbaren Ränder).
 */
function matte(root = document) {
  $$('img[data-matte]', root).forEach(img => {
    const apply = () => {
      // Bildbox = sichtbares Foto (damit die weichen Ränder genau am Fotorand liegen)
      const box = img.parentElement.getBoundingClientRect();
      if (box.width && box.height) img.classList.add(img.naturalWidth / img.naturalHeight < box.width / box.height ? 'is-tall' : 'is-wide');
      try {
        const c = document.createElement('canvas'), w = 120, h = 150;
        c.width = w; c.height = h;
        const x = c.getContext('2d', { willReadFrequently: true });
        x.drawImage(img, 0, 0, w, h);
        let r = 0, g = 0, b = 0, n = 0;
        [[1, 1], [w - 2, 1], [1, h - 2], [w - 2, h - 2], [1, h >> 1], [w - 2, h >> 1]].forEach(([px, py]) => {
          const d = x.getImageData(px, py, 1, 1).data; r += d[0]; g += d[1]; b += d[2]; n++;
        });
        img.parentElement.style.backgroundColor = `rgb(${Math.round(r / n)},${Math.round(g / n)},${Math.round(b / n)})`;
      } catch (e) { /* Bild von anderer Adresse: Standardfarbe bleibt */ }
    };
    if (img.complete && img.naturalWidth) apply(); else img.addEventListener('load', apply, { once: true });
  });
}
const withMatte = (html) => html.replace('<img ', '<img data-matte ');

const lines = (arr, cls = '') => arr.map(t => `<span class="line"><span${cls ? ` class="${cls}"` : ''}>${t}</span></span>`).join('');
const sizeChips = (name, sizes = SIZES) => `<div class="chips" role="radiogroup" aria-label="Size">${sizes.map(s => `<label class="chip"><input type="radio" name="${name}" value="${s}"><span>${s}</span></label>`).join('')}</div>`;

function productCard(p) {
  const col = COLORS[p.color];
  const im = productImages(p);
  const dark = p.type === 'beanie';
  const media = im.plain
    ? withMatte(pic(im.plain, { sizes: '(min-width: 960px) 25vw, (min-width: 640px) 33vw, 50vw', alt: `${p.name} in ${col.name}` }))
    : beanieArt(p.color);
  return `<div class="card reveal">
    <a class="card__link" href="#/product/${p.id}">
      <div class="card__media${dark ? ' is-dark' : ''}">
        ${p.type === 'set' ? '<span class="card__badge"><svg aria-hidden="true"><use href="#clover"/></svg>Free Beanie</span>' : ''}
        ${media}
      </div>
      <div class="card__info">
        <span class="card__name">${esc(p.name)}</span>
        <span class="card__price">${money(p.price)}</span>
        <span class="card__color">${col.name}</span>
        <span class="card__dots" aria-hidden="true"><i style="--sw:${col.hex}"></i></span>
        ${dropNote(p, true)}
      </div>
    </a>
    <button type="button" class="card__qa" data-quick="${p.id}" aria-label="Quick add: ${esc(p.name)} in ${col.name}"><svg aria-hidden="true"><use href="#i-plus"/></svg></button>
  </div>`;
}

/* ---------- HOME ---------- */
const HOTSPOTS = [
  { x: 36.4, y: 13.4, t: 'Chest logo', d: '"FIVR." on the chest. Clean, small, confident.' },
  { x: 28.6, y: 17.5, t: 'Zipper', d: 'White zipper on Black. Matte black on Navy, Burgundy and Grey.' },
  { x: 72.3, y: 15.2, t: 'Back clover', d: 'The big five leaf clover. Embroidered edge, printed fill.' },
  { x: 83.5, y: 26.8, t: 'Seductive Success', d: 'Embroidered on the lower back. The fifth leaf, in words.' },
  { x: 15.5, y: 40.5, t: 'Leg clover', d: 'Clover on the right leg, "FIVR." on the left thigh.' },
  { x: 39.5, y: 50.5, t: 'Knee panels', d: 'Paneled knees on a baggy wide leg. 420 gsm French terry.' },
];
/* ---------- FIVR COMMUNITY VOTE ---------- */
// Datum aus texte.js lesen: '2027-01-31 20:00' (Uhrzeit Berlin). Leer = kein Datum.
function berlinDate(str) {
  const m = String(str || '').trim().match(/^(\d{4})-(\d{2})-(\d{2})(?:[ T](\d{1,2}):(\d{2}))?$/);
  if (!m) return null;
  const [, y, mo, d, h = '0', mi = '0'] = m;
  // Berlin = UTC+1 (Winter) bzw. UTC+2 (Sommer): passenden Versatz für genau diesen Tag ermitteln
  const guess = Date.UTC(+y, +mo - 1, +d, +h, +mi);
  const off = (ts) => { const p = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Berlin', hour12: false, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' }).formatToParts(new Date(ts)); const g = (t) => +p.find(x => x.type === t).value; return Date.UTC(g('year'), g('month') - 1, g('day'), g('hour') % 24, g('minute')) - ts; };
  return new Date(guess - off(guess));
}
const fmtBerlin = (d) => new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Berlin', day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' }).format(d);

const VA = T_.abstimmung || {};
const voteKey = (name) => String(name).toLowerCase().trim().replace(/[^a-z0-9äöüß]+/g, '-').replace(/^-|-$/g, '');
/** „Forest Green | #1d3a2b | Heavy fleece, tonal clover“ -> { name, color, desc } */
function parseOption(text) {
  const parts = String(text || '').split('|').map(s => s.trim()).filter(Boolean);
  const name = parts.shift() || '';
  const color = parts.find(p => /^#[0-9a-f]{3,8}$/i.test(p)) || VOTE_COLORS[voteKey(name)] || VOTE_COLORS[voteKey(name).split('-')[0]] || VOTE_COLORS[voteKey(name).split('-').pop()] || '';
  const desc = parts.filter(p => !/^#[0-9a-f]{3,8}$/i.test(p)).join(' · ');
  return { name, color, desc };
}
const VOTE_OPTIONS = (Array.isArray(B.abstimmung) ? B.abstimmung : [])
  .map(x => (typeof x === 'string' ? { bild: '', text: x } : x))
  .map(x => ({ ...parseOption(x && x.text), bild: ((x && x.bild) || '').trim() }))
  .filter(o => o.name)
  .map(o => ({ ...o, key: voteKey(o.name) }));
const VOTE_ARCHIVE = (Array.isArray(B.abstimmungArchiv) ? B.abstimmungArchiv : [])
  .filter(x => x && (x.text || '').trim())
  .map(x => { const [titel = '', sieger = '', drop = '', info = ''] = x.text.split('|').map(s => s.trim()); return { bild: (x.bild || '').trim(), titel, sieger, drop, info }; });

const POLL = {
  id: (VA.id || 'vote').trim(),
  on: !/^(nein|no|aus|0|false)$/i.test(String(VA.aktiv || 'ja').trim()),
  start: berlinDate(VA.start), end: berlinDate(VA.ende),
  results: String(VA.ergebnisse || 'nach-ende').trim().toLowerCase(),        // sofort | nach-ende | versteckt
  winner: String(VA.gewinner || '').trim(),
  approved: /^(ja|yes|freigegeben|approved)$/i.test(String(VA.freigegeben || '').trim()),
  counts: Object.fromEntries(String(VA.stimmen || '').split(/[,;\n]/).map(s => s.split(':')).filter(p => p.length === 2 && p[0].trim())
    .map(([k, v]) => [voteKey(k), Math.max(0, parseInt(v, 10) || 0)])),
};
const VOTE_STORE = `fivr_vote_${POLL.id}`;
function pollState(now = Date.now()) {
  if (!POLL.on || !VOTE_OPTIONS.length) return 'off';
  if (POLL.start && now < POLL.start.getTime()) return 'soon';
  if (POLL.end && now >= POLL.end.getTime()) return 'closed';
  return 'open';
}
const totalVotes = () => VOTE_OPTIONS.reduce((s, o) => s + (POLL.counts[o.key] || 0), 0);
const showResults = (state) => totalVotes() > 0 && (POLL.results === 'sofort' || (POLL.results === 'nach-ende' && state === 'closed'));

function voteCardHTML(o, i, state, res) {
  const pct = res ? Math.round(((POLL.counts[o.key] || 0) / totalVotes()) * 100) : 0;
  const swatch = o.bild ? pic(o.bild, { sizes: '(min-width: 960px) 25vw, 50vw', alt: o.name, cls: 'vopt__img' }) : `<span class="vopt__swatch" style="--c:${o.color || '#1d1d21'}"></span>`;
  const won = state === 'closed' && POLL.winner && voteKey(POLL.winner) === o.key;
  return `<label class="vopt${o.bild ? ' has-img' : ''}${won ? ' is-win' : ''}">
    <input type="radio" name="vote" value="${esc(o.key)}"${state === 'open' ? '' : ' disabled'}>
    <span class="vopt__media">${swatch}<span class="vopt__n">0${i + 1}</span><span class="vopt__check" aria-hidden="true"></span></span>
    <span class="vopt__body">
      <span class="vopt__name">${esc(o.name)}</span>
      ${o.desc ? `<span class="vopt__desc">${esc(o.desc)}</span>` : ''}
      ${res ? `<span class="vopt__res"><span class="vopt__bar"><span style="--w:${pct}%"></span></span><b>${pct}%</b></span>` : ''}
    </span>
  </label>`;
}

function winnerHTML() {
  const o = VOTE_OPTIONS.find(x => x.key === voteKey(POLL.winner)) || { name: POLL.winner, bild: '', color: '' };
  const drop = (VA.drop || '').trim();
  const l1 = (VA.siegerZeile1 || 'The community has spoken.').trim();
  const l3 = POLL.approved ? ((VA.siegerZeile3 || '').trim() || `Coming${drop ? ` in ${drop}` : ' in the next drop'}.`) : 'Community winner. Under consideration.';
  return `<div class="vwin" data-vwin>
    <div class="vwin__media">${o.bild ? pic(o.bild, { sizes: '(min-width: 960px) 45vw, 100vw', alt: o.name }) : `<span class="vopt__swatch" style="--c:${o.color || '#1d1d21'}"></span>`}</div>
    <div class="vwin__text">
      <p class="label">${esc(l1)}</p>
      <p class="vwin__kicker">${esc((VA.siegerZeile2 || 'The winner is').trim())}</p>
      <h3 class="vwin__name">${esc(o.name)}.</h3>
      <p class="vwin__status${POLL.approved ? ' is-approved' : ''}">${esc(l3)}</p>
    </div>
  </div>`;
}

function archiveHTML() {
  if (!VOTE_ARCHIVE.length) return '';
  return `<div class="varch">
    <p class="label">Past community votes</p>
    <div class="varch__list">${VOTE_ARCHIVE.map(a => `<div class="varch__item">
      ${a.bild ? `<div class="varch__img">${pic(a.bild, { sizes: '120px', alt: a.sieger })}</div>` : ''}
      <div><p class="varch__t">${esc(a.titel)}</p><p class="varch__w">Winner: <b>${esc(a.sieger)}</b>${a.drop ? ` · ${esc(a.drop)}` : ''}</p>${a.info ? `<p class="varch__i">${esc(a.info)}</p>` : ''}</div>
    </div>`).join('')}</div>
  </div>`;
}

/** Abschnitt „FIVR Community Vote“. */
function voteSection() {
  const state = pollState();
  if (state === 'off' && !VOTE_ARCHIVE.length) return '';
  const res = showResults(state);
  const deadline = state === 'soon' ? `Voting opens ${fmtBerlin(POLL.start)} (Berlin time)`
    : state === 'open' ? (POLL.end ? `Voting closes ${fmtBerlin(POLL.end)} (Berlin time)` : 'Voting is open')
    : state === 'closed' ? `Voting closed ${fmtBerlin(POLL.end)}` : '';
  let body = '';
  if (state === 'closed' && POLL.winner) body = winnerHTML() + (res ? `<div class="vote__grid is-results">${VOTE_OPTIONS.map((o, i) => voteCardHTML(o, i, state, true)).join('')}</div>` : '');
  else if (state !== 'off') body = `
    <form class="vote__form" data-vote-form novalidate>
      <fieldset class="vote__grid${VOTE_OPTIONS.length === 3 ? ' is-3' : ''}"><legend class="sr">${esc(VA.frage || 'Your vote')}</legend>
        ${VOTE_OPTIONS.map((o, i) => voteCardHTML(o, i, state, res)).join('')}
      </fieldset>
      ${state === 'open' ? `<div class="vote__submit" data-vote-submit>
        <div class="vote__row">
          <label class="sr" for="vote-email">Email</label>
          <input class="input" id="vote-email" name="email" type="email" inputmode="email" autocomplete="email" placeholder="Your email">
          <button class="btn btn--gold" type="submit">Cast my vote</button>
        </div>
        <label class="check"><input type="checkbox" name="consent"><span class="check__box" aria-hidden="true"></span>
          <span class="check__txt" lang="de">Ich stimme ab. Meine E-Mail-Adresse wird nur dafür gespeichert, damit jede Person einmal abstimmt (Brevo), und nach dem Ende der Abstimmung nicht weiter genutzt. <a href="#/legal/datenschutz">Datenschutz</a></span></label>
        <label class="check"><input type="checkbox" name="marketing"><span class="check__box" aria-hidden="true"></span>
          <span class="check__txt" lang="de">Optional: Schickt mir auch E-Mails zu neuen Drops und Angeboten von FIVR. Widerruf jederzeit.</span></label>
        <p class="form-msg" data-msg aria-live="polite"></p>
      </div>` : ''}
    </form>`;
  else body = '';
  return `<section class="vote" aria-labelledby="vote-title" data-vote>
    <div class="wrap">
      ${state !== 'off' ? `<div class="vote__head">
        <div>
          <p class="label reveal">${esc(VA.zeile || 'FIVR Community Vote')}</p>
          <h2 id="vote-title" class="display-m lines" style="margin-top:16px">${lines([esc(VA.titel1 || 'Your voice.'), esc(VA.titel2 || 'Your next drop.')])}</h2>
        </div>
        <div class="vote__intro reveal">
          ${VA.frage ? `<p class="vote__q">${esc(VA.frage)}</p>` : ''}
          ${VA.text ? `<p class="lede">${esc(VA.text)}</p>` : ''}
          ${deadline ? `<p class="vote__deadline"><span class="dot"></span>${esc(deadline)}</p>` : ''}
        </div>
      </div>
      ${body}
      ${state === 'open' ? `<p class="vote__rules">One vote per email. Voting again with the same email replaces your vote. Votes after the deadline do not count.${POLL.results === 'versteckt' ? ' Results stay hidden until the winner is announced.' : POLL.results === 'sofort' ? '' : ' Results are shown after voting closes.'}</p>` : ''}
      ${state === 'closed' && !POLL.winner ? '<p class="vote__rules">Thanks to everyone who voted. The winner will be announced here soon.</p>' : ''}` : '<h2 id="vote-title" class="sr">FIVR Community Vote</h2>'}
      ${archiveHTML()}
    </div>
  </section>`;
}

function mountVote() {
  const sec = $('[data-vote]');
  if (!sec) return;
  const win = $('[data-vwin]', sec);
  if (win && 'IntersectionObserver' in window && !reduceMotion) {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { win.classList.add('is-in'); io.disconnect(); } }, { threshold: .3 });
    io.observe(win);
  } else if (win) win.classList.add('is-in');
  requestAnimationFrame(() => $$('.vopt__bar span', sec).forEach(s => s.classList.add('is-in')));
  const form = $('[data-vote-form]', sec);
  if (!form || pollState() !== 'open') return;
  const msg = $('[data-msg]', form);
  const mine = store.get(VOTE_STORE, null);
  if (mine) { const r = $(`input[name="vote"][value="${mine}"]`, form); if (r) r.checked = true; msg.textContent = 'Your vote is in. You can change it any time before the deadline.'; msg.className = 'form-msg is-ok'; }
  form.addEventListener('change', (e) => { if (e.target.name === 'vote') { msg.textContent = ''; msg.className = 'form-msg'; } });
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    msg.className = 'form-msg';
    const sel = $('input[name="vote"]:checked', form);
    const email = form.email.value.trim();
    if (!sel) { msg.textContent = 'Pick an option first.'; msg.classList.add('is-err'); return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) { msg.textContent = 'Enter a valid email address.'; msg.classList.add('is-err'); form.email.focus(); return; }
    if (!form.consent.checked) { msg.textContent = 'Bitte bestätige die Einwilligung.'; msg.classList.add('is-err'); return; }
    if (pollState() !== 'open') { msg.textContent = 'Voting has closed.'; msg.classList.add('is-err'); return; }
    if (!VOTE_FORM_ENDPOINT) { msg.textContent = 'Voting opens soon. Your vote was not sent.'; msg.classList.add('is-err'); return; }
    const opt = VOTE_OPTIONS.find(o => o.key === sel.value);
    const data = { email, umfrage: POLL.id, stimme: opt.name, marketing: form.marketing.checked };
    const btn = $('button[type="submit"]', form);
    btn.disabled = true;
    try {
      const body = new FormData();
      Object.entries(VOTE_BREVO_FELDER).forEach(([k, feld]) => { const v = data[k]; if (v === true) body.append(feld, '1'); else if (v !== false && v != null && v !== '') body.append(feld, String(v)); });
      body.append('email_address_check', '');
      body.append('locale', 'de');
      const r = await fetch(VOTE_FORM_ENDPOINT + (VOTE_FORM_ENDPOINT.includes('?') ? '&' : '?') + 'isAjax=1', { method: 'POST', body });
      const out = await r.json().catch(() => ({}));
      if (!r.ok || out.success === false) throw new Error(out.message || 'HTTP ' + r.status);
      store.set(VOTE_STORE, sel.value);
      msg.textContent = `Your vote for ${opt.name} is in. Thank you for shaping the next drop.`;
      msg.classList.add('is-ok');
      toast(`Voted: ${opt.name}`);
    } catch (err) {
      console.warn('[FIVR.] Stimme nicht gesendet', err);
      msg.textContent = 'Something went wrong. Try again in a moment.';
      msg.classList.add('is-err');
    } finally { btn.disabled = false; }
  });
}

function viewHome() {
  const slides = (B.heroSlider || []).filter(s => s && s.bild).map(s => [s.bild, s.text || '']);
  const marquee = `<div class="marquee" aria-hidden="true"><div class="marquee__track">${
    Array(2).fill('<span>Seductive Success</span><i></i><span class="outline">Five leaves on the back</span><i></i><span>Zero luck involved</span><i></i><span class="outline">Drop 01</span><i></i>').join('')
  }</div></div>`;

  const scenes = COLOR_KEYS.map((c, i) => {
    const col = COLORS[c], p = byId(`set-${c}`);
    return `<section class="scene${i % 2 ? ' is-flip' : ''}" data-tint="${col.tint}" aria-labelledby="scene-${c}">
      <a class="scene__photo media" href="#/product/${p.id}" aria-label="View the ${col.name} tracksuit set">
        ${pic(productImages(p).model, { sizes: '(min-width: 960px) 58vw, 100vw', alt: `${col.name} FIVR. tracksuit, worn` })}
        <span class="scene__tag">${col.name} · Drop 01</span>
      </a>
      <div class="scene__panel">
        <div class="scene__idx"><span class="label">0${i + 1} / 04</span><span class="label">${col.zip}</span></div>
        <h3 class="scene__name lines" id="scene-${c}">${lines([col.name])}</h3>
        <div class="scene__detail reveal">
          <div class="scene__plain">${pic((B.farben[c] || {}).plain, { sizes: '140px', alt: `${col.name} tracksuit, front and back` })}</div>
          <div class="scene__meta">
            <span class="price">${money(p.price)}</span>
            ${DROP_SAVING ? `<span class="scene__save">Drop 01 price · <b>Regular ${money(SET_REGULAR, { forceDecimals: true })} after Drop 01</b></span>` : ''}
            <p>Hoodie + pants. Beanie in ${col.name} free.</p>
          </div>
        </div>
        <form class="scene__form reveal" data-quick-add="${p.id}" novalidate>
          ${sizeChips(`size-${c}`)}
          <p class="size-err" aria-live="polite"></p>
          <div class="scene__actions" style="margin-top:12px">
            <button class="btn btn--gold" type="submit">Add to cart</button>
            <a class="link" href="#/product/${p.id}">Details <svg aria-hidden="true"><use href="#i-arrow"/></svg></a>
          </div>
        </form>
      </div>
    </section>`;
  }).join('');

  const mosaic = (B.lookbookVorschau || []).filter(Boolean).slice(0, 5)
    .map((n, i) => `<a href="#/lookbook" class="media${i ? ' reveal' : ''}" aria-label="Open lookbook">${pic(n, { sizes: i === 0 ? '(min-width: 640px) 50vw, 100vw' : '(min-width: 640px) 25vw, 50vw', alt: ALT[baseName(n)] || 'FIVR. lookbook' })}</a>`).join('');

  const html = `
  <section class="hero" aria-labelledby="hero-title">
    <div class="hero__slides">
      ${slides.map(([n], i) => `<div class="hero__slide${i === 0 ? ' is-active' : ''}">${pic(n, { sizes: '(min-width: 960px) 68vw, 100vw', lazy: i !== 0, high: i === 0 })}</div>`).join('')}
    </div>
    <div class="hero__shade" aria-hidden="true"></div>
    <div class="hero__content">
      <p class="kicker reveal"><span class="dot"></span>Five Leaf Clover — Drop 01</p>
      <h1 id="hero-title" class="hero__title display-xl">${lines(['Seductive'])}<span class="line"><span class="outline">Success</span></span></h1>
      <div class="hero__foot reveal">
        <a class="btn btn--gold" href="#/shop">Shop Drop 01 <svg aria-hidden="true"><use href="#i-arrow"/></svg></a>
        <div class="hero__dots" role="tablist" aria-label="Colorway slides">
          ${slides.map(([, name], i) => `<button type="button" class="hero__dot${i === 0 ? ' is-active' : ''}" data-slide="${i}" role="tab" aria-selected="${i === 0}"><i><b></b></i>${name}</button>`).join('')}
        </div>
      </div>
    </div>
  </section>

  ${marquee}

  <div class="scenes">
    <div class="wrap">
      <div class="scenes__head">
        <h2 class="display-l lines">${lines(['Four', 'colorways'])}</h2>
        <p class="lede reveal">One set, four moods. Heavyweight 420 gsm, boxy zip hoodie and wide-leg pants. Every set comes with the matching beanie.</p>
      </div>
      ${scenes}
    </div>
  </div>

  <section class="theset" aria-labelledby="theset-title">
    <div class="bg-accent" aria-hidden="true">${pic(B.hintergrund.theSet, { alt: '' })}</div>
    <div class="wrap theset__grid">
      <div class="theset__media">
        <div class="hotspots" data-hotspots>
          ${pic(B.theSet, { sizes: '(min-width: 960px) 54vw, 100vw', alt: 'Black tracksuit, hoodie and pants, front and back, with detail markers' })}
          ${HOTSPOTS.map((h, i) => `<button type="button" class="hs${i === 0 ? ' is-active' : ''}" style="left:${h.x}%;top:${h.y}%" data-hs="${i}" aria-label="${esc(h.t)}" aria-pressed="${i === 0}"></button>`).join('')}
        </div>
        <div class="hs-info" aria-live="polite" data-hs-info></div>
      </div>
      <div class="theset__text">
        <p class="label reveal">The Set</p>
        <h2 id="theset-title" class="display-m lines">${lines(['Built', 'heavy'])}</h2>
        <p class="lede reveal">Tap the points to see the details. Every piece is cut from 420 gsm French terry with dense rib cuffs.</p>
        <ul class="facts reveal">
          <li><span>Fabric</span><b>420 gsm French terry cotton</b></li>
          <li><span>Rib</span><b>Min. 500 gsm</b></li>
          <li><span>Hoodie</span><b>Boxy, cropped, full zip</b></li>
          <li><span>Pants</span><b>Baggy wide leg, knee panels</b></li>
          <li><span>Clover</span><b>Embroidered edge, printed fill</b></li>
          <li><span>Zipper</span><b>White on Black · matte black</b></li>
        </ul>
        <a class="btn btn--ghost reveal" href="#/product/set-black">View the set <svg aria-hidden="true"><use href="#i-arrow"/></svg></a>
      </div>
    </div>
  </section>

  <section class="lbt" aria-labelledby="lbt-title">
    <div class="wrap">
      <div class="lbt__head">
        <h2 id="lbt-title" class="display-l lines">${lines(['Lookbook'])}</h2>
        <a class="link reveal" href="#/lookbook">See all <svg aria-hidden="true"><use href="#i-arrow"/></svg></a>
      </div>
      <div class="mosaic">${mosaic}</div>
    </div>
  </section>

  <section class="stt" aria-labelledby="stt-title">
    <div class="bg-accent" aria-hidden="true">${pic(B.hintergrund.story, { alt: '' })}</div>
    <div class="wrap">
      <svg class="stt__clover" viewBox="-60 -60 120 120" aria-hidden="true">${cloverMarkup()}</svg>
      <p class="label reveal" id="stt-title">The story</p>
      <p class="display-m lines" style="margin-top:18px">${lines(['Three leaves', 'is nature.'])}</p>
      <p class="lede reveal">Four is luck. The fifth is forbidden: the seductive part of success.</p>
      <a class="btn btn--ghost reveal" href="#/story">Read the story <svg aria-hidden="true"><use href="#i-arrow"/></svg></a>
    </div>
  </section>

  <section class="news" aria-labelledby="news-title">
    <div class="bg-accent" aria-hidden="true">${pic(B.hintergrund.newsletter, { alt: '' })}</div>
    <div class="wrap news__grid">
      <div>
        <p class="label reveal">Newsletter</p>
        <h2 id="news-title" class="display-m lines" style="margin-top:16px">${lines(['Stay', 'in the loop'])}</h2>
      </div>
      ${newsletterForm()}
    </div>
  </section>`;

  return {
    title: 'FIVR. — Seductive Success · Drop 01',
    html,
    mount() {
      const offs = [];
      offs.push(mountSlider());
      offs.push(mountSceneTint());
      mountQuickAdd($('#view'));
      mountHotspots();
      mountNewsletter();
      offs.push(mountParallax($$('.scene__photo img')));
      return () => offs.forEach(f => f && f());
    },
  };
}

function newsletterForm() {
  return `<form class="news__form reveal" data-newsletter novalidate>
    <div class="hp" aria-hidden="true"><label>Leave this empty <input type="text" name="_gotcha" tabindex="-1" autocomplete="off"></label></div>
    <div class="news__row">
      <label class="sr" for="nl-email">Email</label>
      <input class="input" id="nl-email" name="email" type="email" inputmode="email" autocomplete="email" placeholder="you@example.com">
      <button class="btn btn--gold" type="submit">Subscribe</button>
    </div>
    <label class="check">
      <input type="checkbox" name="consent">
      <span class="check__box" aria-hidden="true"></span>
      <span class="check__txt" lang="de">Ich möchte den FIVR. Newsletter per E-Mail erhalten. Abmeldung jederzeit möglich. <a href="#/legal/datenschutz">Datenschutz</a></span>
    </label>
    <p class="form-msg" data-msg aria-live="polite"></p>
  </form>`;
}

function mountSlider() {
  const slides = $$('.hero__slide'), dots = $$('.hero__dot');
  if (!slides.length) return null;
  const DUR = 6500;
  let i = 0, timer = null;
  dots.forEach(d => d.style.setProperty('--dur', DUR + 'ms'));
  const go = (n) => {
    i = (n + slides.length) % slides.length;
    slides.forEach((s, k) => {
      s.classList.toggle('is-active', k === i);
      if (k === i) { const img = $('img', s); if (img) img.loading = 'eager'; }
    });
    dots.forEach((d, k) => {
      d.classList.toggle('is-active', k === i); d.setAttribute('aria-selected', String(k === i));
      const b = $('b', d); b.style.animation = 'none'; void b.offsetWidth; b.style.animation = '';
    });
  };
  const start = () => { if (reduceMotion) return; clearInterval(timer); timer = setInterval(() => go(i + 1), DUR); };
  dots.forEach((d, k) => d.addEventListener('click', () => { go(k); start(); }));
  // Nächstes Bild vorladen
  setTimeout(() => slides.forEach(s => { const img = $('img', s); if (img) img.loading = 'eager'; }), 2500);
  if (reduceMotion) dots.forEach(d => d.classList.add('is-static'));
  start();
  return () => clearInterval(timer);
}

function mountSceneTint() {
  const scenes = $$('.scene');
  if (!scenes.length || !('IntersectionObserver' in window)) return null;
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) document.body.style.setProperty('--tint', e.target.dataset.tint); });
  }, { rootMargin: '-45% 0px -45% 0px' });
  scenes.forEach(s => io.observe(s));
  const wrap = $('.scenes');
  const out = new IntersectionObserver(([e]) => { if (!e.isIntersecting) document.body.style.removeProperty('--tint'); });
  out.observe(wrap);
  return () => { io.disconnect(); out.disconnect(); document.body.style.removeProperty('--tint'); };
}

function mountQuickAdd(root) {
  $$('[data-quick-add]', root).forEach(form => {
    const err = $('.size-err', form), chips = $('.chips', form);
    form.addEventListener('change', () => { err.textContent = ''; });
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const sel = $('input[type="radio"]:checked', form);
      if (!sel) {
        err.textContent = 'Select a size.';
        chips.classList.remove('is-shake'); void chips.offsetWidth; chips.classList.add('is-shake');
        return;
      }
      addToCart(form.dataset.quickAdd, sel.value);
      openModal('cart');
    });
  });
}

function mountHotspots() {
  const box = $('[data-hotspots]'), info = $('[data-hs-info]');
  if (!box) return;
  const show = (i) => {
    const h = HOTSPOTS[i];
    info.innerHTML = `<p class="hs-info__n">0${i + 1} / 0${HOTSPOTS.length}</p><p class="hs-info__t">${esc(h.t)}</p><p class="hs-info__d">${esc(h.d)}</p>`;
    $$('.hs', box).forEach((b, k) => { b.classList.toggle('is-active', k === i); b.setAttribute('aria-pressed', String(k === i)); });
  };
  box.addEventListener('click', (e) => { const b = e.target.closest('[data-hs]'); if (b) show(Number(b.dataset.hs)); });
  show(0);
}

function mountNewsletter() {
  $$('[data-newsletter]').forEach(form => {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const msg = $('[data-msg]', form);
      msg.className = 'form-msg';
      const email = form.email.value.trim();
      form.classList.remove('has-error');
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) { msg.textContent = 'Enter a valid email address.'; msg.classList.add('is-err'); form.email.focus(); return; }
      if (!form.consent.checked) { msg.textContent = 'Bitte bestätige die Einwilligung.'; msg.classList.add('is-err'); return; }
      if (form._gotcha.value) { msg.textContent = "You're in. Five leaves. Zero luck."; msg.classList.add('is-ok'); return; }
      const btn = $('button[type="submit"]', form);
      btn.disabled = true;
      try {
        await postForm(NEWSLETTER_ENDPOINT, { email, consent: true, source: 'shop-newsletter', timestamp: new Date().toISOString() });
        form.reset();
        msg.textContent = "You're in. Five leaves. Zero luck.";
        msg.classList.add('is-ok');
      } catch (err) {
        msg.textContent = 'Something went wrong. Try again in a moment.';
        msg.classList.add('is-err');
      } finally { btn.disabled = false; }
    });
  });
}

function mountParallax(imgs) {
  if (reduceMotion || !imgs.length || !window.matchMedia('(min-width: 960px) and (pointer: fine)').matches) return null;
  let ticking = false;
  const update = () => {
    const vh = window.innerHeight;
    imgs.forEach(img => {
      const r = img.parentElement.getBoundingClientRect();
      if (r.bottom < -100 || r.top > vh + 100) return;
      const off = ((r.top + r.height / 2) - vh / 2) * -0.06;
      const max = r.height * 0.05;
      img.style.translate = `0 ${Math.max(-max, Math.min(max, off)).toFixed(1)}px`;
      img.style.scale = '1.12';
    });
    ticking = false;
  };
  const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
  window.addEventListener('scroll', onScroll, { passive: true });
  update();
  return () => window.removeEventListener('scroll', onScroll);
}

/* ---------- STARTMENÜ (erste Seite nach dem Intro) ---------- */
const MENU_ITEMS = [
  { key: 'shop', href: '#/shop', title: 'Shop', sub: tx('menue.shop', 'Tracksuit Set · {preis}') },
  { key: 'lookbook', href: '#/lookbook', title: 'Lookbook', sub: tx('menue.lookbook', 'Drop 01 in pictures') },
  { key: 'story', href: '#/story', title: 'Story', sub: tx('menue.story', 'Five leaves') },
];
// Kleine Rechtstext-Links unten im Startmenü
const LANDING_LEGAL = [['impressum', 'Impressum'], ['datenschutz', 'Datenschutz'], ['agb', 'AGB'], ['widerruf', 'Widerruf'], ['versand', 'Versand']];
// (Support, Versand-Infos und FAQ: im seitlichen Menü und im Footer)

function viewLanding() {
  const M = B.menue || {}, V = M.vorschau || {};
  const html = `<section class="landing" aria-labelledby="landing-title">
    <div class="landing__bg" aria-hidden="true">${pic(M.hintergrund, { alt: '', lazy: false })}</div>
    <div class="landing__previews" aria-hidden="true">
      ${MENU_ITEMS.map(it => V[it.key] ? `<div class="landing__prev" data-prev="${it.key}">${pic(V[it.key], { sizes: '36vw', alt: '', lazy: false })}</div>` : '').join('')}
    </div>
    <div class="landing__inner">
      <div class="landing__top">
        <span class="landing__brand"><svg aria-hidden="true"><use href="#clover"/></svg>FIVR.</span>
        <p class="label landing__meta" id="landing-title">Five Leaf Clover · Drop 01</p>
      </div>
      <nav class="landing__nav" aria-label="Main menu">
        ${MENU_ITEMS.map((it, i) => `<a href="${it.href}" data-item="${it.key}" style="--k:${i}">
          <span class="landing__n">0${i + 1}</span>
          <span class="landing__t">${it.title}</span>
          <span class="landing__s">${it.sub}</span>
        </a>`).join('')}
      </nav>
      <div class="landing__foot">
        <div class="landing__row">
          <p class="landing__claim">Seductive Success</p>
          <nav class="landing__social" aria-label="Social media">
            <a href="${SOCIAL.instagram}" target="_blank" rel="noopener"><svg aria-hidden="true"><use href="#i-ig"/></svg>Instagram</a>
            <a href="${SOCIAL.tiktok}" target="_blank" rel="noopener"><svg aria-hidden="true"><use href="#i-tt"/></svg>TikTok</a>
          </nav>
        </div>
        <nav class="landing__legal" aria-label="Rechtliches" lang="de">
          ${LANDING_LEGAL.map(([k, n]) => `<a href="#/legal/${k}">${n}</a>`).join('')}
        </nav>
      </div>
    </div>
  </section>`;
  return {
    title: 'FIVR. — Seductive Success',
    html,
    mount() {
      const sec = $('.landing');
      const show = (key) => {
        $$('.landing__prev', sec).forEach(p => p.classList.toggle('is-on', p.dataset.prev === key));
        $$('[data-item]', sec).forEach(a => a.classList.toggle('is-dim', !!key && a.dataset.item !== key));
      };
      $$('[data-item]', sec).forEach(a => {
        a.addEventListener('mouseenter', () => show(a.dataset.item));
        a.addEventListener('focus', () => show(a.dataset.item));
      });
      $('.landing__nav', sec).addEventListener('mouseleave', () => show(null));
      return null;
    },
  };
}

/* ---------- SHOP: oben Model mit Farbwahl, darunter alle Produkte einzeln ---------- */
const shopState = { cat: 'all', color: 'all' };
const cfgState = { color: 'black', size: null };
const CATS = [['all', 'All'], ['sets', 'Sets'], ['hoodies', 'Hoodies'], ['pants', 'Pants'], ['beanies', 'Beanies']];

function viewShop(_, params) {
  if (params.get('cat') && CATS.some(c => c[0] === params.get('cat'))) shopState.cat = params.get('cat');
  if (params.get('color') && (params.get('color') === 'all' || COLORS[params.get('color')])) shopState.color = params.get('color');
  const c0 = cfgState.color, set0 = byId(`set-${c0}`);

  const html = `<div class="shop-page">
    <section class="shop-intro" aria-labelledby="shop-intro-t">
      <div class="shop-intro__bg" aria-hidden="true">${pic(B.shopIntro || (B.farben.black || {}).street, { sizes: '100vw', lazy: false, high: true, alt: '' })}</div>
      <div class="shop-intro__inner">
        <p class="kicker reveal"><span class="dot"></span>${esc(tx('shopIntro.zeile', 'Drop 01 · Five Leaf Clover'))}</p>
        <h1 id="shop-intro-t" class="shop-intro__t lines">${lines([esc(tx('shopIntro.titel1', 'Heavyweight')), esc(tx('shopIntro.titel2', 'Tracksuit'))])}</h1>
        <p class="shop-intro__s reveal">${esc(tx('shopIntro.text', '420 gsm French terry, four colorways. {preis} per set, beanie in your color included.'))}</p>
        <button type="button" class="shop-intro__go reveal" data-scroll-to="#shop-products">${esc(tx('shopIntro.knopf', 'Scroll to shop'))} <i aria-hidden="true"></i></button>
      </div>
    </section>
    <section class="cfg wrap" id="shop-products" aria-labelledby="cfg-title" data-cfg>
      <div class="cfg__media" data-cfg-media>${galleryHTML(set0, 'cfg')}</div>
      <div class="cfg__panel">
        <p class="label">Tracksuit Set · 420 gsm</p>
        <h2 id="cfg-title" class="cfg__name"><span data-cfg-name>${COLORS[c0].name}</span></h2>
        <div class="info__price">
          <span class="price">${money(set0.price)}</span>
          ${dropNote(set0)}
          <span class="vat">${TAX_NOTE}</span>
        </div>
        <div>
          <p class="opt__lbl">Colorway <b data-cfg-colorname>${COLORS[c0].name}</b></p>
          <div class="cfg__swatches" role="radiogroup" aria-label="Colorway">
            ${COLOR_KEYS.map(c => `<button type="button" class="cfg__sw" role="radio" aria-checked="${c === c0}" data-cfg-color="${c}" style="--sw:${COLORS[c].hex}"><span class="cfg__dot"></span><span class="cfg__swname">${COLORS[c].name}</span></button>`).join('')}
          </div>
        </div>
        <div data-size-wrap>
          <p class="opt__lbl"><span>Size</span><button type="button" class="link" data-cfg-sg>Size guide</button></p>
          ${sizeChips('cfg-size')}
          <p class="size-err" aria-live="polite" style="margin-top:8px"></p>
        </div>
        <div class="gift"><svg aria-hidden="true"><use href="#clover"/></svg><p><b>Beanie in <span data-cfg-gift>${COLORS[c0].name}</span> included for free</b>Added to your cart automatically.</p></div>
        <button class="btn btn--gold btn--block" type="button" data-cfg-add>Add to cart · ${money(set0.price)}</button>
        <p class="ship-line">${esc(LIMITED_NOTE)}<br>Delivery in approx. ${esc(DELIVERY_TIME)} with ${CARRIERS}. <a href="#/shipping">Shipping info</a></p>
        <div class="cfg__more">
          <a class="link" href="#/product/set-${c0}" data-cfg-details>All details <svg aria-hidden="true"><use href="#i-arrow"/></svg></a>
        </div>
      </div>
    </section>

    <section class="wrap singles" aria-labelledby="singles-title">
      <div class="page__head">
        <p class="label reveal">Every piece</p>
        <h2 id="singles-title" class="display-l lines" style="margin-top:16px">${lines(['Single', 'pieces'])}</h2>
      </div>
      <div class="filters">
        <div class="pills" role="group" aria-label="Category">
          ${CATS.map(([k, n]) => `<button type="button" class="pill" data-cat="${k}" aria-pressed="${shopState.cat === k}">${n}</button>`).join('')}
        </div>
        <div class="filters__row">
          <div class="swatches" role="group" aria-label="Color">
            <button type="button" class="swatch swatch--all" data-color="all" aria-pressed="${shopState.color === 'all'}" aria-label="All colors"><span class="swatch__dot"></span></button>
            ${COLOR_KEYS.map(c => `<button type="button" class="swatch" style="--sw:${COLORS[c].hex}" data-color="${c}" aria-pressed="${shopState.color === c}" aria-label="${COLORS[c].name}"><span class="swatch__dot"></span></button>`).join('')}
          </div>
        </div>
      </div>
      <p class="grid-count" data-count style="margin-bottom:18px"></p>
      <div class="pgrid" data-grid></div>
    </section>

    ${voteSection()}
  </div>`;

  return {
    title: 'Shop — FIVR.',
    html,
    mount() {
      /* --- Intro: runter zu den Produkten --- */
      $$('[data-scroll-to]').forEach(b => b.addEventListener('click', () => $(b.dataset.scrollTo).scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' })));
      /* --- Konfigurator --- */
      const cfg = $('[data-cfg]');
      const setColor = (c) => {
        cfgState.color = c;
        const col = COLORS[c];
        const media = $('[data-cfg-media]', cfg);
        media.innerHTML = galleryHTML(byId(`set-${c}`), 'cfg');
        mountGallery(media);
        $$('[data-cfg-color]', cfg).forEach(b => b.setAttribute('aria-checked', String(b.dataset.cfgColor === c)));
        const name = $('[data-cfg-name]', cfg);
        name.classList.remove('is-swap'); void name.offsetWidth; name.classList.add('is-swap');
        setTimeout(() => { name.textContent = col.name; }, reduceMotion ? 0 : 160);
        $('[data-cfg-colorname]', cfg).textContent = col.name;
        $('[data-cfg-gift]', cfg).textContent = col.name;
        $('[data-cfg-details]', cfg).href = `#/product/set-${c}`;
        document.body.style.setProperty('--tint', col.tint);
      };
      mountGallery($('[data-cfg-media]', cfg));
      cfg.addEventListener('click', (e) => {
        const b = e.target.closest('[data-cfg-color]');
        if (b) setColor(b.dataset.cfgColor);
      });
      // Pfeiltasten in der Farbauswahl
      $('.cfg__swatches', cfg).addEventListener('keydown', (e) => {
        if (!['ArrowRight', 'ArrowLeft'].includes(e.key)) return;
        const i = COLOR_KEYS.indexOf(cfgState.color) + (e.key === 'ArrowRight' ? 1 : -1);
        const c = COLOR_KEYS[(i + 4) % 4];
        setColor(c);
        $(`[data-cfg-color="${c}"]`, cfg).focus();
      });
      if (cfgState.size) { const r = $(`input[name="cfg-size"][value="${cfgState.size}"]`, cfg); if (r) r.checked = true; }
      cfg.addEventListener('change', (e) => {
        if (e.target.name === 'cfg-size') { cfgState.size = e.target.value; $('.size-err', cfg).textContent = ''; }
      });
      $('[data-cfg-sg]', cfg).addEventListener('click', () => openSizeGuide((s) => {
        const r = $(`input[name="cfg-size"][value="${s}"]`, cfg);
        if (r) { r.checked = true; cfgState.size = s; $('.size-err', cfg).textContent = ''; }
      }, 'set', 'Tracksuit Set'));
      $('[data-cfg-add]', cfg).addEventListener('click', () => {
        if (!cfgState.size) {
          const chips = $('.chips', cfg);
          $('.size-err', cfg).textContent = 'Select a size.';
          chips.classList.remove('is-shake'); void chips.offsetWidth; chips.classList.add('is-shake');
          return;
        }
        addToCart(`set-${cfgState.color}`, cfgState.size);
        openModal('cart');
      });
      document.body.style.setProperty('--tint', COLORS[cfgState.color].tint);

      mountVote();
      /* --- Produkte einzeln --- */
      const grid = $('[data-grid]');
      const renderGrid = () => {
        const list = PRODUCTS.filter(p => (shopState.cat === 'all' || p.cat === shopState.cat) && (shopState.color === 'all' || p.color === shopState.color));
        grid.innerHTML = list.length ? list.map(p => productCard(p)).join('') : '<p class="empty">Nothing here yet.</p>';
        matte(grid);
        $('[data-count]').textContent = `${list.length} product${list.length === 1 ? '' : 's'}`;
        observeReveals(grid);
        const qs = new URLSearchParams();
        if (shopState.cat !== 'all') qs.set('cat', shopState.cat);
        if (shopState.color !== 'all') qs.set('color', shopState.color);
        history.replaceState(null, '', '#/shop' + (qs.toString() ? '?' + qs : ''));
      };
      $('.filters').addEventListener('click', (e) => {
        const cat = e.target.closest('[data-cat]'), color = e.target.closest('[data-color]');
        if (cat) { shopState.cat = cat.dataset.cat; $$('[data-cat]').forEach(b => b.setAttribute('aria-pressed', String(b === cat))); }
        else if (color) { shopState.color = color.dataset.color; $$('[data-color]').forEach(b => b.setAttribute('aria-pressed', String(b === color))); }
        else return;
        renderGrid();
      });
      renderGrid();
      // Kommt man über einen Filter-Link (z. B. Footer "Pants"), direkt zu den Produkten scrollen
      if (params.get('cat') || params.get('color')) setTimeout(() => $('.singles').scrollIntoView({ behavior: 'auto' }), 30);
      return () => document.body.style.removeProperty('--tint');
    },
  };
}

/* ---------- PRODUKTSEITE ---------- */
/**
 * Bildergalerie: erstes Bild sofort sichtbar. Handy: wischen. Computer: Pfeile links/rechts (und Pfeiltasten).
 * Darunter Punkte. variant 'cfg' = Galerie im Konfigurator der Shop-Seite (füllt die Fläche).
 */
function galleryHTML(p, variant = '') {
  const im = productImages(p), col = COLORS[p.color], n = im.gallery.length;
  const items = im.gallery.map((g, i) => `<figure class="gallery__item${g.paper || g.beanie ? ' is-paper' : ''}" role="group" aria-roledescription="slide" aria-label="${i + 1} of ${n}">${
    g.beanie ? beanieArt(p.color) : (g.paper ? withMatte : (x) => x)(pic(g.img, { sizes: variant === 'cfg' ? '(min-width: 960px) 52vw, 100vw' : '(min-width: 960px) 56vw, 100vw', lazy: i > 0, high: i === 0, alt: g.alt || ALT[baseName(g.img)] || `${p.name} in ${col.name}` }))
  }</figure>`).join('');
  const thumbs = variant !== 'cfg';
  const nav = n > 1 ? `
    <button type="button" class="gallery__arrow gallery__arrow--prev" data-gal-prev aria-label="Previous image" disabled><svg aria-hidden="true" style="transform:scaleX(-1)"><use href="#i-chev"/></svg></button>
    <button type="button" class="gallery__arrow gallery__arrow--next" data-gal-next aria-label="Next image"><svg aria-hidden="true"><use href="#i-chev"/></svg></button>
    <span class="gallery__count" aria-hidden="true" data-gal-count>1 / ${n}</span>
    ${thumbs
      ? `<div class="gallery__thumbs">${im.gallery.map((g, i) => `<button type="button" class="gallery__thumb${g.paper || g.beanie ? ' is-paper' : ''}" data-goto="${i}" aria-label="Image ${i + 1} of ${n}"${i === 0 ? ' aria-current="true"' : ''}>${g.beanie ? '' : pic(g.img, { sizes: '84px', alt: '' })}</button>`).join('')}</div>`
      : `<div class="gallery__dots">${im.gallery.map((_, i) => `<button type="button" data-goto="${i}" aria-label="Image ${i + 1} of ${n}"${i === 0 ? ' aria-current="true"' : ''}></button>`).join('')}</div>`}` : '';
  return `<div class="gallery${variant ? ` gallery--${variant}` : ''}" data-gallery aria-roledescription="carousel" aria-label="${esc(p.name)} ${col.name}, photos">
    <div class="gallery__track" data-track tabindex="0">${items}</div>${nav}
  </div>`;
}

/** Galerie bedienbar machen (Punkte, Pfeile, Tastatur). */
function mountGallery(root) {
  const gal = $('[data-gallery]', root) || root;
  const track = $('[data-track]', gal);
  if (!track) return;
  matte(gal);
  const items = $$('.gallery__item', track), dots = $$('[data-goto]', gal);
  const prev = $('[data-gal-prev]', gal), next = $('[data-gal-next]', gal);
  const idx = () => Math.round(track.scrollLeft / Math.max(1, track.clientWidth));
  const go = (i) => {
    i = Math.max(0, Math.min(items.length - 1, i));
    track.scrollTo({ left: i * track.clientWidth, behavior: reduceMotion ? 'auto' : 'smooth' });
  };
  const count = $('[data-gal-count]', gal);
  const sync = () => {
    const i = idx();
    dots.forEach((d, k) => { if (k === i) d.setAttribute('aria-current', 'true'); else d.removeAttribute('aria-current'); });
    if (count) count.textContent = `${i + 1} / ${items.length}`;
    const cur = dots[i];
    if (cur && cur.classList.contains('gallery__thumb')) { const bar = cur.parentElement; const l = cur.offsetLeft - (bar.clientWidth - cur.offsetWidth) / 2; bar.scrollTo({ left: l, behavior: reduceMotion ? 'auto' : 'smooth' }); }
    if (prev) prev.disabled = i <= 0;
    if (next) next.disabled = i >= items.length - 1;
  };
  let t = null;
  track.addEventListener('scroll', () => { cancelAnimationFrame(t); t = requestAnimationFrame(sync); }, { passive: true });
  dots.forEach(d => d.addEventListener('click', () => go(Number(d.dataset.goto))));
  if (prev) prev.addEventListener('click', () => go(idx() - 1));
  if (next) next.addEventListener('click', () => go(idx() + 1));
  track.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(idx() - 1); }
    if (e.key === 'ArrowRight') { e.preventDefault(); go(idx() + 1); }
  });
  // Antippen/Klicken auf das Bild = Vollbild (nicht beim Wischen)
  let px = null;
  track.addEventListener('pointerdown', (e) => { px = [e.clientX, e.clientY]; });
  track.addEventListener('click', (e) => {
    if (px && Math.hypot(e.clientX - px[0], e.clientY - px[1]) > 8) return;
    const list = items.map(it => { const img = $('img', it); return img ? { bild: img.currentSrc || img.src, alt: img.alt, direct: true } : null; }).filter(Boolean);
    if (!list.length) return;
    const i = Math.max(0, Math.min(list.length - 1, idx()));
    openLightbox(i, list);
  });
  // Vorausladen: das nächste Bild, sobald das erste da ist
  setTimeout(() => $$('img[loading="lazy"]', track).slice(0, 2).forEach(img => { img.loading = 'eager'; }), 1200);
  sync();
}

function infoHTML(p, size) {
  const col = COLORS[p.color], T = TYPES[p.type];
  const isSet = p.type === 'set', oneSize = T.sizes.length === 1;
  const ctl = isSet ? [`hoodie-${p.color}`, `pants-${p.color}`] : p.type === 'beanie' ? [`set-${p.color}`] : [p.type === 'hoodie' ? `pants-${p.color}` : `hoodie-${p.color}`, `set-${p.color}`];
  return `<div class="info" data-info>
    <div>
      <nav class="crumbs" aria-label="Breadcrumb"><a href="#/shop">Shop</a><span aria-hidden="true">/</span><a href="#/shop?cat=${p.cat}">${p.cat}</a></nav>
      <h1 class="info__title">${esc(p.name)}</h1>
      <p class="info__color">${col.name}${p.type !== 'beanie' ? ` · ${col.zip}` : ''}</p>
    </div>
    <div class="info__price">
      <span class="price">${money(p.price)}</span>
      ${dropNote(p)}
      <span class="vat">${TAX_NOTE}</span>
    </div>
    <p class="info__copy">${esc(T.copy)}</p>
    <p class="limited"><svg aria-hidden="true"><use href="#clover"/></svg>${esc(LIMITED_NOTE)}</p>
    <div>
      <p class="opt__lbl">Colorway <b>${col.name}</b></p>
      <div class="swatches" role="group" aria-label="Colorway">
        ${COLOR_KEYS.map(c => `<a class="swatch" href="#/product/${p.type}-${c}" style="--sw:${COLORS[c].hex}" data-swatch="${c}" aria-label="${COLORS[c].name}"${c === p.color ? ' aria-current="true"' : ''}><span class="swatch__dot"></span></a>`).join('')}
      </div>
    </div>
    ${oneSize ? '<p class="opt__lbl" style="margin:0">Size <b>One size</b></p>' : `<div data-size-wrap>
      <p class="opt__lbl"><span>Size ${size ? `<b>${size}</b>` : ''}</span><button type="button" class="link" data-pdp-sg>Size guide</button></p>
      ${sizeChips('pdp-size', T.sizes).replace(`value="${size}"`, `value="${size}" checked`)}
      <p class="size-err" aria-live="polite" style="margin-top:8px"></p>
    </div>`}
    ${isSet ? `<div class="gift"><svg aria-hidden="true"><use href="#clover"/></svg><p><b>Beanie in ${col.name} included for free</b>Added to your cart automatically.</p></div>` : ''}
    <button class="btn btn--gold btn--block" type="button" data-pdp-add>Add to cart · ${money(p.price)}</button>
    <ul class="ship-facts">
      <li><b>Delivery</b><span>approx. ${esc(DELIVERY_TIME)}</span></li>
      <li><b>Carrier</b><span>${CARRIERS}</span></li>
      <li><b>Returns</b><span>${RETURN_DAYS} days</span></li>
    </ul>
    <div class="acc">
      <details><summary>Details &amp; Material<svg aria-hidden="true"><use href="#i-plus"/></svg></summary><div class="acc__body"><ul>${T.details.map(d => `<li>${esc(d)}</li>`).join('')}</ul></div></details>
      ${p.type !== 'beanie' ? `<details><summary>Size &amp; Fit<svg aria-hidden="true"><use href="#i-plus"/></svg></summary><div class="acc__body">
        <p>Boxy, cropped hoodie. Baggy wide-leg pants. Take your usual size for the intended fit, one size up for a more oversized look.</p>
        <p>Not sure? The size guide recommends a size from your height and weight.</p>
        <p><button type="button" class="link" data-pdp-sg>Open size guide</button></p>
      </div></details>` : ''}
      ${tx(`pflege.${p.type}`, '') ? `<details><summary>Care<svg aria-hidden="true"><use href="#i-plus"/></svg></summary><div class="acc__body"><p>${esc(tx(`pflege.${p.type}`, ''))}</p></div></details>` : ''}
      <details><summary>Shipping &amp; Returns<svg aria-hidden="true"><use href="#i-plus"/></svg></summary><div class="acc__body">
        <p>Shipping within Germany ${money(SHIPPING_COST, { forceDecimals: true })}. Free from ${money(FREE_SHIPPING_FROM)}.</p>
        ${SHIP_INFO.map(t => `<p>${esc(t)}</p>`).join('')}
        <p>${RETURN_DAYS} days to return. Return shipping is paid by the customer.</p>
        <p><a class="link" href="#/shipping">Shipping info</a></p>
      </div></details>
    </div>
  </div>
  <div class="ctl-slot" hidden data-ctl='${JSON.stringify(ctl)}'></div>`;
}

function viewProduct(m) {
  let p = byId(m[1]);
  if (!p) return viewNotFound();
  let size = null;
  const html = `<div class="pdp wrap">
      <div class="pdp__grid" data-pdp>${galleryHTML(p)}${infoHTML(p, size)}</div>
      <section class="ctl" aria-labelledby="ctl-title">
        <div class="ctl__head"><p class="label">Complete the look</p><h2 id="ctl-title" class="display-s" style="margin-top:12px">Wear it your way</h2></div>
        <div class="pgrid" data-ctl-grid></div>
      </section>
    </div>
    <div class="stickybar" data-sticky aria-hidden="true">
      <div class="stickybar__meta"><span data-sticky-name></span><b data-sticky-price></b></div>
      <button class="btn btn--gold" type="button" data-sticky-add tabindex="-1">Add to cart</button>
    </div>`;

  return {
    title: `${p.name} ${COLORS[p.color].name} — FIVR.`,
    html,
    mount() {
      const pdp = $('[data-pdp]');
      const sticky = $('[data-sticky]');
      let io = null;

      const bind = () => {
        // Galerie (wischen, Pfeile, Punkte)
        mountGallery(pdp);
        // Größe
        $$('input[name="pdp-size"]', pdp).forEach(r => r.addEventListener('change', () => {
          size = r.value;
          const lbl = $('[data-size-wrap] .opt__lbl span', pdp);
          if (lbl) lbl.innerHTML = `Size <b>${size}</b>`;
          $('[data-sticky-name]').textContent = `${p.name} · ${COLORS[p.color].name} · ${size}`;
          $('[data-size-wrap] .size-err', pdp).textContent = '';
        }));
        $$('[data-pdp-sg]', pdp).forEach(b => b.addEventListener('click', () => openSizeGuide((s) => {
          const r = $(`input[name="pdp-size"][value="${s}"]`, pdp);
          if (r) { r.checked = true; r.dispatchEvent(new Event('change', { bubbles: true })); }
        }, p.type, p.name)));
        // Farbe wechseln ohne Neuladen
        $$('[data-swatch]', pdp).forEach(a => a.addEventListener('click', (e) => {
          e.preventDefault();
          const next = byId(`${p.type}-${a.dataset.swatch}`);
          if (!next || next.id === p.id) return;
          const gal = $('[data-gallery]', pdp);
          gal.classList.add('is-swapping');
          setTimeout(() => {
            p = next;
            pdp.innerHTML = galleryHTML(p) + infoHTML(p, size);
            history.replaceState(null, '', `#/product/${p.id}`);
            document.title = `${p.name} ${COLORS[p.color].name} — FIVR.`;
            bind();
          }, reduceMotion ? 0 : 220);
        }));
        // In den Warenkorb
        $('[data-pdp-add]', pdp).addEventListener('click', add);
        // Sticky-Leiste
        $('[data-sticky-name]').textContent = `${p.name} · ${COLORS[p.color].name}${size ? ` · ${size}` : ''}`;
        $('[data-sticky-price]').textContent = money(p.price);
        if (io) io.disconnect();
        io = new IntersectionObserver(([e]) => {
          const show = !e.isIntersecting;
          sticky.classList.toggle('is-visible', show);
          sticky.setAttribute('aria-hidden', String(!show));
          $('[data-sticky-add]').tabIndex = show ? 0 : -1;
        });
        io.observe($('[data-pdp-add]', pdp));
        // Complete the look
        const ctl = JSON.parse($('[data-ctl]', pdp).dataset.ctl);
        $('[data-ctl-grid]').innerHTML = ctl.map(id => productCard(byId(id))).join('');
        matte($('[data-ctl-grid]'));
        observeReveals($('[data-ctl-grid]'));
      };

      function add() {
        const oneSize = TYPES[p.type].sizes.length === 1;
        if (!oneSize && !size) {
          const wrap = $('[data-size-wrap]', pdp), chips = $('.chips', wrap);
          $('.size-err', wrap).textContent = 'Select a size.';
          chips.classList.remove('is-shake'); void chips.offsetWidth; chips.classList.add('is-shake');
          wrap.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' });
          return;
        }
        addToCart(p.id, oneSize ? 'OS' : size);
        openModal('cart');
      }
      $('[data-sticky-add]').addEventListener('click', add);
      bind();
      return () => { if (io) io.disconnect(); };
    },
  };
}

/* ---------- STORY: Kleeblatt blüht auf (alle 5 Blätter mit Wort, das 5. golden) ---------- */
const BLOOM_WORDS = [['01', 'Faith'], ['02', 'Hope'], ['03', 'Love'], ['04', 'Luck'], ['05', 'Seductive', 'Success']];

function bloomSVG() {
  const R = [78, 80, 84, 84, 80]; // Abstand der Beschriftung zur Mitte
  let leaves = '', labels = '';
  BLOOM_WORDS.forEach(([num, ...words], i) => {
    const a = (i * 72) * Math.PI / 180, sx = Math.sin(a), sy = -Math.cos(a);
    const anchor = i === 0 ? 'middle' : i < 3 ? 'start' : 'end';
    const x = (sx * R[i]).toFixed(1), y = (sy * R[i]).toFixed(1);
    const top = -6 - (words.length - 1) * 5;
    const d = `--d:${i < 4 ? (i * 0.36 + 0.1).toFixed(2) : '2.10'}s`; // Blatt 5 kommt nach einer kurzen Pause
    leaves += `<g transform="rotate(${i * 72})"><g class="bl-leaf" data-leaf="${i}" style="${d}"><path d="${LEAF}"/></g></g>`;
    labels += `<line class="bl-line" style="${d}" pathLength="1" x1="${(sx * 59).toFixed(1)}" y1="${(sy * 59).toFixed(1)}" x2="${(sx * (R[i] - 9)).toFixed(1)}" y2="${(sy * (R[i] - 9)).toFixed(1)}"/>
      <g transform="translate(${x} ${y})"><g class="bl-lbl" data-leaf="${i}" style="${d}" text-anchor="${anchor}">
        <text class="bl-num" y="${top}">${num}</text>
        <text class="bl-word" y="${top + 11}">${words.map((w, k) => `<tspan x="0" dy="${k ? 10 : 0}">${w}</tspan>`).join('')}</text>
      </g></g>`;
  });
  return `<svg class="bloom__svg" viewBox="-126 -98 252 180" aria-hidden="true">
    <circle class="bl-ripple" r="10" vector-effect="non-scaling-stroke"/>
    ${leaves}${labels}
  </svg>`;
}

function mountBloom(sec) {
  if (!sec) return () => {};
  const stage = $('[data-bloom-stage]', sec);
  stage.innerHTML = bloomSVG();
  let doneTimer = null, io = null;
  const play = () => {
    sec.classList.remove('is-play', 'is-done');
    void sec.offsetWidth; // Neustart der CSS-Animationen
    sec.classList.add('is-play');
    clearTimeout(doneTimer);
    doneTimer = setTimeout(() => sec.classList.add('is-done'), 3900);
  };
  const focus = (i) => {
    sec.classList.toggle('has-focus', i !== null);
    $$('[data-leaf]', sec).forEach(el => el.classList.toggle('is-focus', el.dataset.leaf === String(i)));
  };
  sec.addEventListener('pointerover', (e) => { const t = e.target.closest('[data-leaf]'); if (t && sec.classList.contains('is-done')) focus(t.dataset.leaf); });
  sec.addEventListener('pointerout', (e) => { if (e.target.closest('[data-leaf]')) focus(null); });
  const replay = $('[data-bloom-replay]', sec);
  if (replay) replay.addEventListener('click', () => { focus(null); play(); });
  if (reduceMotion || !('IntersectionObserver' in window)) { sec.classList.add('is-play', 'is-done'); return () => {}; }
  io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { play(); io.disconnect(); } }, { threshold: 0.45 });
  io.observe(stage);
  return () => { io.disconnect(); clearTimeout(doneTimer); };
}

function viewStory() {
  const html = `
  <section class="story-hero wrap">
    <p class="label reveal">The story</p>
    <h1 class="display-xl lines" style="margin-top:18px">${lines(['Five leaf', 'clover'])}</h1>
    <p class="lede reveal">A normal clover has three leaves. A lucky one has four. FIVR. has five.</p>
  </section>
  <section class="bloom" data-bloom aria-label="The five leaves">
    <div class="wrap">
      <div class="bloom__stage" data-bloom-stage></div>
      <ul class="sr">
        <li>Leaf 1: Faith</li><li>Leaf 2: Hope</li><li>Leaf 3: Love</li><li>Leaf 4: Luck</li><li>Leaf 5, the forbidden one: Seductive Success</li>
      </ul>
      <div class="bloom__lines">
        <p class="bloom__line" style="--t:1.05s">Three leaves is nature.</p>
        <p class="bloom__line" style="--t:1.45s">Four is luck.</p>
        <p class="bloom__line" style="--t:2.35s">The fifth is <span class="gold">forbidden.</span></p>
      </div>
      <button type="button" class="link bloom__replay" data-bloom-replay>Play again</button>
    </div>
  </section>
  <section class="story-text" aria-labelledby="story-t">
    <div class="bg-accent" aria-hidden="true">${pic(B.hintergrund.storyText, { alt: '' })}</div>
    <div class="wrap story-text__grid">
      <div>
        <p class="label reveal">Faith · Hope · Love · Luck · <span class="gold">Seductive Success</span></p>
        <p id="story-t" class="display-m lines">${lines(['The seductive', 'part of', 'success.'])}</p>
        <p class="lede reveal">The fifth leaf is rare, powerful, almost not allowed. It is the leaf you do not find. You grow it.</p>
      </div>
      ${B.story ? `<figure class="media">${pic(B.story, { sizes: '(min-width: 960px) 50vw, 100vw' })}</figure>` : ''}
    </div>
  </section>
  <section class="story-end wrap">
    <h2 class="display-l lines">${lines(['Five leaves', 'on the back.'])}<span class="line"><span class="gold">Zero luck involved.</span></span></h2>
    <a class="btn btn--gold reveal" href="#/shop">Shop Drop 01 <svg aria-hidden="true"><use href="#i-arrow"/></svg></a>
  </section>`;
  return {
    title: 'Story — FIVR.',
    html,
    mount() { return mountBloom($('[data-bloom]')); },
  };
}

/* ---------- LOOKBOOK (Bilder aus bilder.js) ---------- */
const LOOKBOOK = (B.lookbook || []).map(x => (typeof x === 'string' ? { bild: x, text: '' } : x)).filter(x => x && x.bild);
const lookAlt = (x) => ALT[baseName(x.bild)] || `FIVR. lookbook${x.text ? ': ' + x.text : ''}`;

function viewLookbook() {
  const html = `<div class="page wrap">
    <div class="page__head">
      <p class="label reveal">Drop 01</p>
      <h1 class="display-l lines" style="margin-top:16px">${lines(['Lookbook'])}</h1>
    </div>
    <div class="masonry">
      ${LOOKBOOK.map((x, i) => `<button type="button" class="reveal" data-lb="${i}" aria-label="Open image ${i + 1}: ${esc(lookAlt(x))}">
        ${pic(x.bild, { sizes: '(min-width: 1280px) 25vw, (min-width: 640px) 33vw, 50vw', alt: lookAlt(x) })}
        ${x.text ? `<figcaption>${esc(x.text)}</figcaption>` : ''}
      </button>`).join('')}
    </div>
  </div>`;
  return {
    title: 'Lookbook — FIVR.',
    html,
    mount() { $$('[data-lb]').forEach(b => b.addEventListener('click', () => openLightbox(Number(b.dataset.lb)))); },
  };
}

let lbIndex = 0, lbList = LOOKBOOK;
function openLightbox(i, list = LOOKBOOK) {
  lbList = list;
  lbIndex = i;
  showLb(false);
  openModal('lightbox');
}
function showLb(animate = true) {
  const img = $('[data-lb-img]'), x = lbList[lbIndex];
  const apply = () => {
    img.src = x.direct ? x.bild : bigSrc(x.bild);
    img.alt = x.direct ? (x.alt || '') : lookAlt(x);
    img.classList.remove('is-swap');
    $('[data-lb-count]').textContent = `${String(lbIndex + 1).padStart(2, '0')} / ${String(lbList.length).padStart(2, '0')}`;
  };
  if (!animate || reduceMotion) { apply(); return; }
  img.classList.add('is-swap');
  setTimeout(apply, 180);
}
const lbStep = (d) => { lbIndex = (lbIndex + d + lbList.length) % lbList.length; showLb(); };
$('[data-lb-prev]').addEventListener('click', () => lbStep(-1));
$('[data-lb-next]').addEventListener('click', () => lbStep(1));
$('#lightbox').addEventListener('keydown', (e) => { if (e.key === 'ArrowLeft') lbStep(-1); if (e.key === 'ArrowRight') lbStep(1); });
$('#lightbox').addEventListener('click', (e) => { if (e.target.matches('[data-lb-stage]')) $('#lightbox').close(); });
(function swipe() {
  const stage = $('[data-lb-stage]');
  let x0 = null, y0 = null;
  stage.addEventListener('touchstart', (e) => { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
  stage.addEventListener('touchend', (e) => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) lbStep(dx < 0 ? 1 : -1);
    x0 = y0 = null;
  });
})();

/* ---------- WARENKORB-SEITE ---------- */
function viewCart() {
  return {
    title: 'Cart — FIVR.',
    html: `<div class="page wrap cartpage">
      <div class="page__head"><p class="label">Drop 01</p><h1 class="display-l" style="margin-top:16px">Cart</h1></div>
      <div data-cartpage-root>${cartHTML()}</div>
    </div>`,
  };
}

/* ---------- RECHTLICHES ---------- */
const LEGAL_NAV = [['impressum', 'Impressum'], ['datenschutz', 'Datenschutz'], ['agb', 'AGB'], ['widerruf', 'Widerruf'], ['versand', 'Versand & Zahlung']];
const LEGAL = {
  impressum: { title: 'Impressum', html: `
    <h2>Angaben gemäß § 5 DDG</h2>
    <p>Amir Sultani<br>FIVR. Clothing<br>Professor-Rippel-Straße 59<br>55765 Birkenfeld<br>Deutschland</p>
    <h2>Kontakt</h2>
    <p>E-Mail: <a href="mailto:support@fivr-clothing.com">support@fivr-clothing.com</a><br>Telefon: +49 1556 2121502</p>
    <h2>Umsatzsteuer</h2>
    <p>Kleinunternehmer gemäß § 19 UStG. Es wird keine Umsatzsteuer berechnet und ausgewiesen.</p>
    <h2>Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV</h2>
    <p>Amir Sultani, Professor-Rippel-Straße 59, 55765 Birkenfeld</p>
    <h2>Verbraucherstreitbeilegung</h2>
    <p>Wir sind nicht bereit und nicht verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.</p>
    <h2>Haftung für Links</h2>
    <p>Diese Website enthält Links zu externen Websites Dritter (z. B. Instagram, TikTok), auf deren Inhalte wir keinen Einfluss haben. Für diese Inhalte ist stets der jeweilige Anbieter verantwortlich.</p>` },

  datenschutz: { title: 'Datenschutzerklärung', html: `
    <h2>1. Verantwortlicher</h2>
    <p>Amir Sultani, FIVR. Clothing, Professor-Rippel-Straße 59, 55765 Birkenfeld, E-Mail: <a href="mailto:support@fivr-clothing.com">support@fivr-clothing.com</a></p>
    <h2>2. Hosting und Server-Logfiles</h2>
    <p>Diese Website wird über GitHub Pages bereitgestellt, einen Dienst der GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, USA. Beim Aufruf werden technisch notwendige Daten verarbeitet (IP-Adresse, Datum und Uhrzeit, aufgerufene Seite, Browser, Betriebssystem, Referrer), um die Seite auszuliefern und vor Missbrauch zu schützen. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO (sicherer und stabiler Betrieb). Dabei können Daten in die USA übermittelt werden; dies erfolgt auf Grundlage des EU-US Data Privacy Framework bzw. der EU-Standardvertragsklauseln. Näheres in der Datenschutzerklärung von GitHub. Domain und E-Mail-Postfach werden von der STRATO AG, Otto-Ostrowski-Straße 7, 10249 Berlin bereitgestellt; mit STRATO besteht ein Vertrag zur Auftragsverarbeitung.</p>
    <h2>3. Warenkorb und Abstimmung (lokaler Speicher)</h2>
    <p>Dein Warenkorb und die Anzeige, welche Option du bei der Community Vote gewählt hast, werden im lokalen Speicher deines Browsers (localStorage) abgelegt. Der Warenkorb wird nicht an uns übertragen; zur Abstimmung selbst siehe Abschnitt 6. Die Speicherung ist für die von dir gewünschte Funktion technisch erforderlich (§ 25 Abs. 2 Nr. 2 TDDDG). Du kannst die Daten jederzeit über die Browsereinstellungen löschen. Es werden keine Cookies gesetzt.</p>
    <h2>4. Bestellungen</h2>
    <p>Für die Abwicklung von Bestellungen verarbeiten wir Name, Anschrift, E-Mail-Adresse, Bestell- und Zahlungsdaten. Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO (Vertragserfüllung). Handels- und steuerrechtliche Aufbewahrungspflichten (§ 257 HGB, § 147 AO) gelten bis zu 10 Jahre (Art. 6 Abs. 1 lit. c DSGVO).</p>
    <p>Shop-System und Checkout: [z. B. Shopify International Limited, Dublin, Irland]. Zahlungsdienstleister: [z. B. PayPal (Europe) S.à r.l. et Cie, S.C.A., Luxemburg; Klarna Bank AB, Stockholm]. Versand: [z. B. DHL Paket GmbH, Bonn]. Deine E-Mail-Adresse geben wir an den Versanddienstleister nur mit deiner Einwilligung zur Sendungsbenachrichtigung weiter.</p>
    <h2>5. Newsletter</h2>
    <p>Wenn du den Newsletter abonnierst, verarbeiten wir deine E-Mail-Adresse und den Zeitpunkt deiner Einwilligung (Art. 6 Abs. 1 lit. a DSGVO). Du kannst die Einwilligung jederzeit widerrufen, z. B. über den Abmeldelink in jeder E-Mail. Dienstleister: [z. B. Formspree Inc., USA / Brevo (Sendinblue SAS), Paris]. Mit dem Dienstleister besteht ein Vertrag zur Auftragsverarbeitung. [Bei US-Anbietern: Übermittlung auf Grundlage des EU-US Data Privacy Framework bzw. von Standardvertragsklauseln.] Wir empfehlen ein Double-Opt-in-Verfahren.</p>
    <h2>6. Community Vote (Abstimmung)</h2>
    <p>Wenn du bei der FIVR Community Vote abstimmst, verarbeiten wir deine E-Mail-Adresse, die gewählte Option, den Namen der Abstimmung und den Zeitpunkt. Die E-Mail-Adresse dient nur dazu, dass jede Person einmal abstimmt (erneutes Abstimmen ersetzt die alte Stimme). Rechtsgrundlage ist deine Einwilligung (Art. 6 Abs. 1 lit. a DSGVO), die du jederzeit widerrufen kannst. Dienstleister ist Brevo (Sendinblue SAS, 106 boulevard Haussmann, 75008 Paris, Frankreich), mit dem ein Vertrag zur Auftragsverarbeitung besteht. Veröffentlicht werden nur zusammengefasste Ergebnisse, nie einzelne Stimmen. Ohne Werbe-Einwilligung löschen wir deine Angaben spätestens drei Monate nach dem Ende der Abstimmung. Hast du zusätzlich E-Mails zu neuen Drops und Angeboten gewählt, gilt Abschnitt 5.</p>
    <h2>7. Online-Widerruf</h2>
    <p>Wenn du die Widerrufsfunktion nutzt, verarbeiten wir die angegebenen Daten (Name, E-Mail, Bestellnummer) zur Bearbeitung deines Widerrufs (Art. 6 Abs. 1 lit. b und c DSGVO).</p>
    <h2>8. Schriftarten</h2>
    <p>Die verwendeten Schriftarten sind lokal auf unserem Server gespeichert. Beim Laden der Seite wird keine Verbindung zu Servern Dritter (z. B. Google) aufgebaut.</p>
    <h2>9. Links zu sozialen Netzwerken</h2>
    <p>Wir verlinken auf Instagram und TikTok. Es handelt sich um einfache Links; Daten werden erst übertragen, wenn du den Link anklickst.</p>
    <h2>10. Deine Rechte</h2>
    <p>Du hast das Recht auf Auskunft (Art. 15), Berichtigung (Art. 16), Löschung (Art. 17), Einschränkung der Verarbeitung (Art. 18), Datenübertragbarkeit (Art. 20) und Widerspruch (Art. 21 DSGVO) sowie das Recht, eine erteilte Einwilligung jederzeit zu widerrufen. Du kannst dich außerdem bei einer Datenschutz-Aufsichtsbehörde beschweren.</p>
    <p>Stand: 30.11.2026</p>` },

  agb: { title: 'Allgemeine Geschäftsbedingungen', html: `
    <h2>§ 1 Geltungsbereich</h2>
    <p>Diese AGB gelten für alle Bestellungen über den Online-Shop FIVR. (fivr-clothing.com) zwischen Amir Sultani, FIVR. Clothing, Professor-Rippel-Straße 59, 55765 Birkenfeld (nachfolgend "wir") und Verbrauchern (§ 13 BGB).</p>
    <h2>§ 2 Vertragsschluss</h2>
    <p>Die Darstellung der Produkte im Shop ist kein rechtlich bindendes Angebot, sondern eine Aufforderung zur Bestellung. Mit Klick auf den Button "[zahlungspflichtig bestellen]" gibst du eine verbindliche Bestellung ab. Wir bestätigen den Eingang per E-Mail; der Vertrag kommt mit unserer Auftragsbestätigung oder dem Versand der Ware zustande.</p>
    <p>[Hinweis Minderjährige: Bestellungen von Minderjährigen nur mit Zustimmung der Erziehungsberechtigten. Regelung rechtlich prüfen lassen.]</p>
    <h2>§ 3 Preise und Versandkosten</h2>
    <p>Alle Preise sind Endpreise in Euro. Gemäß § 19 UStG wird keine Umsatzsteuer berechnet. Versand innerhalb Deutschlands kostet ${money(SHIPPING_COST, { forceDecimals: true })}, ab einem Bestellwert von ${money(FREE_SHIPPING_FROM)} ist der Versand kostenlos. [Versand ins Ausland: Konditionen eintragen oder ausschließen.]</p>
    <p>Drop 01 ist eine limitierte Edition mit begrenzter Stückzahl. Der Preis von ${money(PRICES.set, { forceDecimals: true })} für das Tracksuit Set ist ein Einführungspreis für Drop 01${SET_REGULAR ? `; danach gilt der reguläre Preis von ${money(SET_REGULAR, { forceDecimals: true })}` : ''}.</p>
    <h2>§ 4 Gratis-Beanie</h2>
    <p>Beim Kauf eines Tracksuit Sets erhältst du ein Beanie in derselben Farbe kostenlos dazu. Wird das Set widerrufen, ist das Beanie mit zurückzusenden. Das Beanie ist nicht in bar auszahlbar.</p>
    <h2>§ 5 Lieferung</h2>
    <p>Die voraussichtliche Lieferzeit beträgt 20–30 Tage. Der Versand erfolgt je nach Versandgebiet und Verfügbarkeit mit DHL, Hermes oder DPD. Bei limitierten Drops gilt: solange der Vorrat reicht.</p>
    <p>Sollte sich deine Bestellung um mehr als 10 Tage über die angegebene Lieferzeit hinaus verzögern, erhältst du als Entschuldigung einen kostenlosen Rabattcode für deine nächste Bestellung. [Wert und Bedingungen des Rabattcodes festlegen.]</p>
    <h2>§ 6 Zahlung</h2>
    <p>Zahlungsarten: [PayPal, Kreditkarte, Apple Pay, Klarna]. Die Zahlung wird über den jeweiligen Zahlungsdienstleister abgewickelt.</p>
    <h2>§ 7 Eigentumsvorbehalt</h2>
    <p>Die Ware bleibt bis zur vollständigen Bezahlung unser Eigentum.</p>
    <h2>§ 8 Widerrufsrecht</h2>
    <p>Verbrauchern steht ein gesetzliches Widerrufsrecht von 14 Tagen zu. Einzelheiten in der <a href="#/legal/widerruf">Widerrufsbelehrung</a>. Die unmittelbaren Kosten der Rücksendung trägst du.</p>
    <h2>§ 9 Gewährleistung</h2>
    <p>Es gilt das gesetzliche Mängelhaftungsrecht.</p>
    <h2>§ 10 Streitbeilegung</h2>
    <p>Wir sind nicht bereit und nicht verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.</p>
    <h2>§ 11 Schlussbestimmungen</h2>
    <p>Es gilt deutsches Recht unter Ausschluss des UN-Kaufrechts. Bei Verbrauchern gilt diese Rechtswahl nur, soweit dadurch nicht zwingende Verbraucherschutzvorschriften des Staates ihres gewöhnlichen Aufenthalts entzogen werden.</p>
    <p>Stand: 30.11.2026</p>` },

  widerruf: { title: 'Widerrufsbelehrung', html: `
    <div class="legal__box">
      <h2 style="margin-top:0">Vertrag online widerrufen</h2>
      <p>Du kannst deinen Vertrag hier direkt widerrufen.</p>
      <button type="button" class="btn btn--ghost" data-withdraw-open>Vertrag widerrufen</button>
      <form class="news__form" data-withdraw hidden novalidate style="margin-top:18px">
        <div class="hp" aria-hidden="true"><label>Leer lassen <input type="text" name="_gotcha" tabindex="-1" autocomplete="off"></label></div>
        <label class="sr" for="wd-name">Name</label><input class="input" id="wd-name" name="name" autocomplete="name" placeholder="Name">
        <label class="sr" for="wd-email">E-Mail</label><input class="input" id="wd-email" name="email" type="email" autocomplete="email" placeholder="E-Mail (für die Eingangsbestätigung)">
        <label class="sr" for="wd-order">Bestellnummer</label><input class="input" id="wd-order" name="order" placeholder="Bestellnummer">
        <label class="sr" for="wd-items">Artikel</label><input class="input" id="wd-items" name="items" placeholder="Welche Artikel? (leer = gesamte Bestellung)">
        <button class="btn btn--gold" type="submit">Widerruf bestätigen</button>
        <p class="form-msg" data-msg aria-live="polite"></p>
      </form>
    </div>
    <h2>Widerrufsrecht</h2>
    <p>Du hast das Recht, binnen vierzehn Tagen ohne Angabe von Gründen diesen Vertrag zu widerrufen. Die Widerrufsfrist beträgt vierzehn Tage ab dem Tag, an dem du oder ein von dir benannter Dritter, der nicht der Beförderer ist, die letzte Ware in Besitz genommen hast bzw. hat.</p>
    <p>Um dein Widerrufsrecht auszuüben, musst du uns (Amir Sultani, FIVR. Clothing, Professor-Rippel-Straße 59, 55765 Birkenfeld, E-Mail: <a href="mailto:support@fivr-clothing.com">support@fivr-clothing.com</a>, Telefon: +49 1556 2121502) mittels einer eindeutigen Erklärung (z. B. ein mit der Post versandter Brief oder eine E-Mail) über deinen Entschluss, diesen Vertrag zu widerrufen, informieren. Du kannst dafür das beigefügte Muster-Widerrufsformular oder die Widerrufsfunktion oben verwenden, was jedoch nicht vorgeschrieben ist.</p>
    <p>Zur Wahrung der Widerrufsfrist reicht es aus, dass du die Mitteilung über die Ausübung des Widerrufsrechts vor Ablauf der Widerrufsfrist absendest.</p>
    <h2>Folgen des Widerrufs</h2>
    <p>Wenn du diesen Vertrag widerrufst, haben wir dir alle Zahlungen, die wir von dir erhalten haben, einschließlich der Lieferkosten (mit Ausnahme der zusätzlichen Kosten, die sich daraus ergeben, dass du eine andere Art der Lieferung als die von uns angebotene, günstigste Standardlieferung gewählt hast), unverzüglich und spätestens binnen vierzehn Tagen ab dem Tag zurückzuzahlen, an dem die Mitteilung über deinen Widerruf dieses Vertrags bei uns eingegangen ist. Für diese Rückzahlung verwenden wir dasselbe Zahlungsmittel, das du bei der ursprünglichen Transaktion eingesetzt hast, es sei denn, mit dir wurde ausdrücklich etwas anderes vereinbart; in keinem Fall werden dir wegen dieser Rückzahlung Entgelte berechnet.</p>
    <p>Wir können die Rückzahlung verweigern, bis wir die Waren wieder zurückerhalten haben oder bis du den Nachweis erbracht hast, dass du die Waren zurückgesandt hast, je nachdem, welches der frühere Zeitpunkt ist.</p>
    <p>Du hast die Waren unverzüglich und in jedem Fall spätestens binnen vierzehn Tagen ab dem Tag, an dem du uns über den Widerruf dieses Vertrags unterrichtest, an uns zurückzusenden oder zu übergeben. Die Frist ist gewahrt, wenn du die Waren vor Ablauf der Frist von vierzehn Tagen absendest.</p>
    <p><strong>Du trägst die unmittelbaren Kosten der Rücksendung der Waren.</strong></p>
    <p>Du musst für einen etwaigen Wertverlust der Waren nur aufkommen, wenn dieser Wertverlust auf einen zur Prüfung der Beschaffenheit, Eigenschaften und Funktionsweise der Waren nicht notwendigen Umgang mit ihnen zurückzuführen ist.</p>
    <h2>Muster-Widerrufsformular</h2>
    <p>(Wenn du den Vertrag widerrufen willst, dann fülle bitte dieses Formular aus und sende es zurück.)</p>
    <p>An Amir Sultani, FIVR. Clothing, Professor-Rippel-Straße 59, 55765 Birkenfeld, E-Mail: <a href="mailto:support@fivr-clothing.com">support@fivr-clothing.com</a>:</p>
    <p>Hiermit widerrufe(n) ich/wir (*) den von mir/uns (*) abgeschlossenen Vertrag über den Kauf der folgenden Waren (*)<br>Bestellt am (*)/erhalten am (*)<br>Name des/der Verbraucher(s)<br>Anschrift des/der Verbraucher(s)<br>Unterschrift des/der Verbraucher(s) (nur bei Mitteilung auf Papier)<br>Datum</p>
    <p>(*) Unzutreffendes streichen.</p>` },

  versand: { title: 'Versand & Zahlung', html: `
    <h2>Versandkosten</h2>
    <p>Deutschland: ${money(SHIPPING_COST, { forceDecimals: true })}. Ab einem Bestellwert von ${money(FREE_SHIPPING_FROM)} versenden wir kostenlos.</p>
    <p>[Ausland: Länder und Kosten eintragen oder "Derzeit nur Versand innerhalb Deutschlands".]</p>
    <h2>Lieferzeit</h2>
    <p>Die voraussichtliche Lieferzeit beträgt 20–30 Tage.</p>
    <h2>Versanddienstleister</h2>
    <p>Der Versand erfolgt je nach Versandgebiet und Verfügbarkeit mit DHL, Hermes oder DPD.</p>
    <h2>Verspätungen</h2>
    <p>Sollte sich deine Bestellung um mehr als 10 Tage über die angegebene Lieferzeit hinaus verzögern, erhältst du als Entschuldigung einen kostenlosen Rabattcode für deine nächste Bestellung.</p>
    <h2>Gratis-Beanie</h2>
    <p>Zu jedem Tracksuit Set legen wir ein Beanie in derselben Farbe kostenlos dazu. Es wird im Warenkorb automatisch hinzugefügt.</p>
    <h2>Rückgabe</h2>
    <p>Du kannst Ware innerhalb von 14 Tagen zurückgeben. Die Kosten der Rücksendung trägst du. Details in der <a href="#/legal/widerruf">Widerrufsbelehrung</a>.</p>
    <h2>Zahlungsarten</h2>
    <p>[PayPal, Kreditkarte (Visa, Mastercard), Apple Pay, Klarna]. Die Zahlungsarten werden im Checkout angezeigt.</p>` },
};

function viewLegal(m) {
  const key = m[1], doc = LEGAL[key];
  if (!doc) return viewNotFound();
  return {
    title: `${doc.title} — FIVR.`,
    html: `<div class="page wrap" lang="de">
      <nav class="legal__nav pills" aria-label="Rechtliches">${LEGAL_NAV.map(([k, n]) => `<a class="pill" href="#/legal/${k}" style="display:inline-flex;align-items:center"${k === key ? ' aria-pressed="true" aria-current="page"' : ''}>${n}</a>`).join('')}</nav>
      <article class="legal">
        <h1 class="display-m">${doc.title}</h1>
        <p class="legal__note">Muster. Platzhalter in eckigen Klammern ausfüllen und vor Livegang rechtlich prüfen lassen.</p>
        ${doc.html}
      </article>
    </div>`,
    mount() {
      const open = $('[data-withdraw-open]'), form = $('[data-withdraw]');
      if (!open || !form) return;
      open.addEventListener('click', () => { form.hidden = false; open.hidden = true; form.name.focus(); });
      form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const msg = $('[data-msg]', form);
        msg.className = 'form-msg';
        const data = { name: form.name.value.trim(), email: form.email.value.trim(), order: form.order.value.trim(), items: form.items.value.trim(), type: 'widerruf', timestamp: new Date().toISOString() };
        if (!data.name || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(data.email) || !data.order) {
          msg.textContent = 'Bitte Name, gültige E-Mail und Bestellnummer angeben.'; msg.classList.add('is-err'); return;
        }
        if (form._gotcha.value) return;
        try {
          await postForm(WITHDRAWAL_ENDPOINT, data);
          msg.textContent = `Dein Widerruf ist eingegangen (${new Date().toLocaleString('de-DE')}). Du erhältst eine Bestätigung per E-Mail.`;
          msg.classList.add('is-ok');
          $$('input, button[type="submit"]', form).forEach(el => { el.disabled = true; });
        } catch (err) { msg.textContent = 'Senden fehlgeschlagen. Bitte per E-Mail widerrufen.'; msg.classList.add('is-err'); }
      });
    },
  };
}

/* ---------- SERVICE: Support, Kontakt, Versand, FAQ ---------- */
const mail = (subject) => `mailto:${SUPPORT_EMAIL}${subject ? `?subject=${encodeURIComponent(subject)}` : ''}`;
const SERVICE_NAV = [['support', 'Support'], ['contact', 'Contact'], ['shipping', 'Shipping'], ['faq', 'FAQ']];
function servicePage(key, title, body) {
  return `<div class="page wrap service">
    <nav class="legal__nav pills" aria-label="Service">${SERVICE_NAV.map(([k, n]) => `<a class="pill" href="#/${k}"${k === key ? ' aria-pressed="true" aria-current="page"' : ''}>${n}</a>`).join('')}</nav>
    <h1 class="display-m service__title">${title}</h1>
    ${body}
  </div>`;
}

const FAQ = [
  ['Orders', [
    ['When does Drop 01 go on sale?', `On ${new Intl.DateTimeFormat('de-DE', { timeZone: 'Europe/Berlin', day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' }).format(new Date(DROP_DATE))} (Berlin time). Pre-orders without payment open on 12.12.2026 at 18:00.`],
    ['Is Drop 01 limited?', LIMITED_NOTE + ' Once a size or colorway is gone, it is gone.'],
    ['Do I get the beanie for free?', 'Yes. Every tracksuit set comes with the clover beanie in the same colorway. It is added to your cart automatically.'],
    ['Can I change or cancel my order?', `Write to ${SUPPORT_EMAIL} as soon as possible with your order number. As long as the order has not shipped, we will do our best.`],
  ]],
  ['Shipping', [
    ['How long does delivery take?', SHIP_INFO[0]],
    ['Which carrier do you use?', SHIP_INFO[1]],
    ['What if my order is late?', SHIP_INFO[2]],
    ['What does shipping cost?', `Within Germany ${money(SHIPPING_COST, { forceDecimals: true })}, free from ${money(FREE_SHIPPING_FROM)}.`],
  ]],
  ['Sizes & products', [
    ['Which size should I take?', 'Open the size guide on any product. Enter your height and weight and it recommends a size from our size chart. Between two sizes, take the larger one.'],
    ['How does the tracksuit fit?', 'Boxy, cropped zip hoodie and baggy wide-leg pants. True to size gives the intended fit, one size up gives an oversized look.'],
    ['What is it made of?', '420 gsm French terry cotton with dense rib cuffs and hem (min. 500 gsm).'],
  ]],
  ['Returns', [
    ['Can I return my order?', `Yes, within ${RETURN_DAYS} days. Return shipping is paid by the customer. Details in the cancellation policy (Widerrufsbelehrung).`],
  ]],
];

function viewSupport() {
  const topics = [
    ['Orders', 'Questions about an order, a change or a cancellation. Please include your order number.', 'Order'],
    ['Shipping', `Delivery time, carrier or a late parcel. ${SHIP_INFO[0]}`, 'Shipping'],
    ['Sizes & products', 'Not sure about your size, the fit or the fabric? Tell us your height and weight.', 'Sizes & products'],
    ['General', 'Anything else: collaborations, press or feedback.', 'General question'],
  ];
  return {
    title: 'Support — FIVR.',
    html: servicePage('support', 'Support', `
      <p class="lede">We answer every message personally, usually within 1–2 working days.</p>
      <a class="service__mail" href="${mail()}"><span class="label">Email</span><b>${SUPPORT_EMAIL}</b></a>
      <div class="service__grid">${topics.map(([t, d, subj]) => `<a class="service__card" href="${mail(subj)}">
        <span class="service__t">${t}</span><span class="service__d">${esc(d)}</span><span class="service__go">Write to us <svg aria-hidden="true"><use href="#i-arrow"/></svg></span>
      </a>`).join('')}</div>
      <p class="service__more">Quick answers in the <a class="link" href="#/faq">FAQ</a>.</p>`),
  };
}
function viewContact() {
  return {
    title: 'Contact — FIVR.',
    html: servicePage('contact', 'Contact', `
      <dl class="service__dl">
        <dt>Email</dt><dd><a href="${mail()}">${SUPPORT_EMAIL}</a></dd>
        <dt>Phone</dt><dd><a href="tel:${SUPPORT_PHONE.replace(/\s/g, '')}">${SUPPORT_PHONE}</a></dd>
        <dt>Instagram</dt><dd><a href="${SOCIAL.instagram}" target="_blank" rel="noopener">@fivr.clothing</a></dd>
        <dt>TikTok</dt><dd><a href="${SOCIAL.tiktok}" target="_blank" rel="noopener">@fivr.clothing</a></dd>
        <dt>Address</dt><dd>FIVR. Clothing · Amir Sultani<br>Professor-Rippel-Straße 59<br>55765 Birkenfeld, Germany</dd>
      </dl>
      <p class="service__more">Please send returns only after contacting us. Legal details in the <a class="link" href="#/legal/impressum">Impressum</a>.</p>`),
  };
}
function viewShipping() {
  return {
    title: 'Shipping — FIVR.',
    html: servicePage('shipping', 'Shipping', `
      <ul class="service__list">
        <li><span class="label">Delivery time</span><p>${esc(SHIP_INFO[0])}</p></li>
        <li><span class="label">Carrier</span><p>${esc(SHIP_INFO[1])}</p></li>
        <li><span class="label">Delays</span><p>${esc(SHIP_INFO[2])}</p></li>
        <li><span class="label">Costs</span><p>Within Germany ${money(SHIPPING_COST, { forceDecimals: true })}. Free from ${money(FREE_SHIPPING_FROM)}.</p></li>
        <li><span class="label">Returns</span><p>${RETURN_DAYS} days to return. Return shipping is paid by the customer.</p></li>
      </ul>
      <p class="service__more">Legal version (German): <a class="link" href="#/legal/versand">Versand &amp; Zahlung</a></p>`),
  };
}
function viewFaq() {
  return {
    title: 'FAQ — FIVR.',
    html: servicePage('faq', 'FAQ', FAQ.map(([group, qs]) => `
      <section class="faq"><h2 class="label">${group}</h2>
        <div class="acc">${qs.map(([q, a]) => `<details><summary>${esc(q)}<svg aria-hidden="true"><use href="#i-plus"/></svg></summary><div class="acc__body"><p>${esc(a)}</p></div></details>`).join('')}</div>
      </section>`).join('') + `<p class="service__more">Still a question? <a class="link" href="#/support">Support</a></p>`),
  };
}

function viewNotFound() {
  return {
    title: 'Not found — FIVR.',
    html: `<div class="page wrap" style="text-align:center">
      <p class="label">404</p>
      <h1 class="display-l" style="margin:16px 0 28px">No luck here</h1>
      <a class="btn btn--gold" href="#/">Back home</a>
    </div>`,
  };
}

/* =========================================================================
   REVEAL, HEADER, ROUTER
   ========================================================================= */
let revealIO = null;
function observeReveals(root = document) {
  const els = $$('.reveal:not(.is-in), .media:not(.is-in), .lines:not(.is-in)', root);
  if (reduceMotion || !('IntersectionObserver' in window)) { els.forEach(el => el.classList.add('is-in')); return; }
  if (!revealIO) {
    revealIO = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('is-in'); revealIO.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
  }
  els.forEach(el => revealIO.observe(el));
}

(function header() {
  const hdr = $('[data-hdr]');
  let lastY = window.scrollY, ticking = false;
  const update = () => {
    const y = window.scrollY;
    hdr.classList.toggle('is-solid', y > 30);
    hdr.classList.toggle('is-compact', y > 30);
    if (y > 320 && y > lastY + 4 && !document.body.classList.contains('has-modal')) hdr.classList.add('is-hidden');
    else if (y < lastY - 4 || y < 320) hdr.classList.remove('is-hidden');
    lastY = y;
    ticking = false;
  };
  window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  update();
})();

const ROUTES = [
  [/^\/$/, viewLanding, 'landing'],
  [/^\/drop$/, viewHome, 'home'],
  [/^\/shop$/, viewShop, 'shop'],
  [/^\/product\/([\w-]+)$/, viewProduct, 'product'],
  [/^\/story$/, viewStory, 'story'],
  [/^\/lookbook$/, viewLookbook, 'lookbook'],
  [/^\/cart$/, viewCart, 'cart'],
  [/^\/legal\/([\w-]+)$/, viewLegal, 'legal'],
  [/^\/support$/, viewSupport, 'support'],
  [/^\/contact$/, viewContact, 'contact'],
  [/^\/shipping$/, viewShipping, 'shipping'],
  [/^\/faq$/, viewFaq, 'faq'],
];
const view = $('#view');
let unmount = null, firstRender = true;

async function render() {
  const raw = location.hash.slice(1) || '/';
  if (!raw.startsWith('/')) return; // z. B. "#view" vom Skip-Link
  const [path, qs] = raw.split('?');
  const params = new URLSearchParams(qs || '');

  let match = null, fn = viewNotFound, name = 'notfound';
  for (const [re, f, n] of ROUTES) { const m = path.match(re); if (m) { match = m; fn = f; name = n; break; } }

  if (!firstRender && !reduceMotion) { view.classList.add('is-leaving'); await wait(220); }
  if (unmount) { unmount(); unmount = null; }
  $$('dialog[open]').forEach(d => { if (d.id !== 'cart' || name !== 'cart') d.close(); });

  const out = fn(match, params);
  view.innerHTML = out.html;
  document.title = out.title;
  document.body.className = document.body.className.replace(/\broute-\S+/g, '').trim() + ` route-${name}`;
  $$('[data-nav]').forEach(a => a.classList.toggle('is-active', a.dataset.nav === name || (name === 'product' && a.dataset.nav === 'shop') || (name === 'home' && a.dataset.nav === 'drop')));
  window.scrollTo(0, 0);
  if (out.mount) unmount = out.mount() || null;
  observeReveals(view);
  view.classList.remove('is-leaving');
  if (!firstRender) view.focus({ preventScroll: true });
  firstRender = false;
}
window.addEventListener('hashchange', render);

/* ---------- Start ---------- */
$$('[data-social]').forEach(a => { a.href = SOCIAL[a.dataset.social] || '#'; });
$$('[data-drop-date]').forEach(el => { el.textContent = new Intl.DateTimeFormat('de-DE', { timeZone: 'Europe/Berlin', day: '2-digit', month: '2-digit', year: 'numeric' }).format(new Date(DROP_DATE)); });
$$('[data-free-ship-text]').forEach(el => { el.textContent = `Free shipping from ${money(FREE_SHIPPING_FROM)}`; });
// Zahlarten nur anzeigen, wenn der echte Checkout läuft (nie Zahlarten zeigen, die noch nicht funktionieren)
$$('.pay').forEach(el => { el.hidden = !(CHECKOUT_MODE === 'shopify' && SHOPIFY_STORE_DOMAIN); });
$$('[data-co-ship]').forEach(el => { el.textContent = `${SHIP_INFO[0]} ${SHIP_INFO[1]}`; });
applyStaticBilder();
syncGifts();
renderCart();
render();

(function intro() {
  $$('[data-clover-draw]').forEach(svg => { svg.innerHTML = cloverMarkup(); });
  let seen = false;
  try { seen = sessionStorage.getItem('fivr_intro') === '1'; } catch (e) { /* egal */ }
  const done = () => {
    document.body.classList.remove('is-intro');
    setTimeout(() => document.body.classList.add('is-ready'), 30);
    try { sessionStorage.setItem('fivr_intro', '1'); } catch (e) { /* egal */ }
  };
  if (reduceMotion || seen) { done(); return; }
  setTimeout(done, 1100);
})();
