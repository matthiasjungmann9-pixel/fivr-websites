/* =========================================================================
   FIVR. — Vorbestellung (Stufe 2, ab 12.12.)
   =========================================================================
   EINSTELLUNGEN — hier anpassen
   ========================================================================= */

// Ab wann diese Seite offen ist (Vorbestellung / Pre-Launch, 12.12.2026 18:00 Uhr Berlin). Vorher werden Besucher zur Teaser-Seite geschickt.
// Vorher reinkommen: auf der Teaser-Seite "Enter with password" (Passwort steht in fivr-teaser/app.js).
const OPEN_DATE = '2026-12-12T18:00:00+01:00';

// Adresse der Teaser-Seite (Stufe 1, "Coming soon").
const TEASER_URL = '../fivr-teaser/';

// Countdown auf dieser Seite: wann der richtige Shop (später Shopify) öffnet. Januar = +01:00.
const DROP_DATE = '2027-01-05T18:00:00+01:00';

// Wohin der Button nach Ablauf des Countdowns führt (Adresse des Shops).
const SHOP_URL = 'https://fivr-clothing.com';

// Preise anzeigen? false = keine Preise (Vorbestellung ohne Preis), true = "Launch Price 89 €" sichtbar.
const PREISE_ZEIGEN = true;

// Formular-Endpoint für die Vorbestellungen (z. B. Formspree).
// Leer lassen = Demo-Modus (zeigt Erfolg, sendet nichts, Hinweis in der Konsole).
// Formspree:  'https://formspree.io/f/DEINE_ID'
const FORM_ENDPOINT = 'https://ed8cd1ec.sibforms.com/serve/MUIFAC_nMt3DPrkuySYKO8yNerrSBkRn0d1TG7Ab6rR3kA6hlOfQIpCSHUxA9RWzAE9MyXbP2vhAjVfv0cOHzZmBJHdCwgLQiviJEHHvW1M6hZqTMRYCcPCSsU3OhbNAEqceHRixc0UXK6DZI_jvDxEGsUxHxkgPQtAhWUUfT4ZYmV1EnrK1ssW5BQ3MVYvF5CBtZtekkgxQOSAUvA==';   // Brevo-Formular „Vorbestellung“ (Liste #4)

// 'json' = Formspree & die meisten APIs | 'form' = klassischer Formular-POST | 'brevo' = Brevo-Formular
const FORM_MODE = 'brevo';

// Nur für FORM_MODE 'brevo' (FORM_ENDPOINT = Adresse des Brevo-Formulars, ...sibforms.com/serve/...).
// Links unser Feld, rechts der Feldname im Brevo-Formular. Feld nicht im Brevo-Formular = Zeile egal, Brevo ignoriert es.
const BREVO_FELDER = { email: 'EMAIL', name: 'VORNAME', teil: 'TEIL', farbe: 'FARBE', size: 'GROESSE', marketing: 'MARKETING', account: 'KONTO' };
// Sobald die Brevo-Formulare ein Feld QUELLE haben, oben ergänzen: quelle: 'QUELLE'

// Woher kommt der Besuch? z. B. QR-Code: fivr-clothing.com/?von=qr  (wird nur bei der Anmeldung mitgeschickt, kein Tracking)
const QUELLE = (new URLSearchParams(location.search).get('von') || '').replace(/[^\w-]/g, '').slice(0, 30);

// Social-Links
const SOCIAL = {
  instagram: 'https://instagram.com/fivr.clothing',
  tiktok: 'https://www.tiktok.com/@fivr.clothing',
};

// Echte Anzahl Vorbestellungen (z. B. 412). null = wird nicht angezeigt. Keine Fake-Zahlen.
const WAITLIST_COUNT = null;

/* ========================================================================= */

// Vor dem Drop: zur Teaser-Seite. Wer dort das Passwort eingegeben hat, darf rein.
(function gate() {
  let zugang = false;
  try { zugang = localStorage.getItem('fivr_zugang') === '1'; } catch (e) { /* privater Modus */ }
  try { zugang = zugang || sessionStorage.getItem('fivr_zugang') === '1'; } catch (e) { /* privater Modus */ }
  if (!zugang && Date.now() < new Date(OPEN_DATE).getTime()) location.replace(TEASER_URL);
})();


/* ---------- Texte aus texte.js (Bearbeitungsmodus) ---------- */
const TEXTE = window.FIVR_TEXTE || {};
/** Text aus texte.js, z. B. txt('oben.knopf'). Leer/fehlt = null. */
function txt(path) {
  const v = path.split('.').reduce((o, k) => (o == null ? o : o[k]), TEXTE);
  return typeof v === 'string' && v.trim() ? v.trim() : null;
}
function applyTexte(datum) {
  document.querySelectorAll('[data-t]').forEach(el => { const v = txt(el.dataset.t); if (v) el.textContent = datum ? v.replace(/\{datum\}/g, datum) : v; });
  document.querySelectorAll('[data-t-placeholder]').forEach(el => { const v = txt(el.dataset.tPlaceholder); if (v) el.placeholder = v; });
}
applyTexte();
// Preis aus texte.js (z. B. '89' -> '89 €')
(function preis() {
  const p = txt('preise.set');
  if (!p) return;
  const n = parseFloat(p.replace(',', '.'));
  if (!isFinite(n)) return;
  const f = new Intl.NumberFormat('de-DE', { style: 'currency', currency: 'EUR', minimumFractionDigits: Number.isInteger(n) ? 0 : 2 }).format(n);
  document.querySelectorAll('[data-preis-set]').forEach(el => { el.textContent = f; });
  // Regulärer Preis nach Drop 01 (kein Streichpreis, siehe texte.js). Leer = Zeilen ausblenden.
  const r = parseFloat((txt('preise.setRegulaer') || '').replace(',', '.'));
  const eur = (v) => new Intl.NumberFormat('de-DE', { style: 'currency', currency: 'EUR', minimumFractionDigits: 2 }).format(v);
  if (isFinite(r) && r > n) {
    document.querySelectorAll('[data-preis-regulaer]').forEach(el => { el.textContent = eur(r); });
    document.querySelectorAll('[data-preis-ersparnis]').forEach(el => { el.textContent = eur(Math.round((r - n) * 100) / 100); });
  } else document.querySelectorAll('[data-regulaer]').forEach(el => el.remove());
})();

// Preise ein- oder ausblenden
document.querySelectorAll(PREISE_ZEIGEN ? '[data-ohne-preis]' : '[data-preis]').forEach(el => el.remove());

const LEAF = 'M0.8 -1.9C1.3 -2.2 1.8 -3.3 2.4 -4C2.9 -4.8 3.4 -5.5 3.9 -6.2C4.3 -6.9 4.8 -7.6 5.1 -8.4C5.3 -9.2 5.1 -10.2 5.3 -11.1C5.5 -11.9 6 -12.7 6.3 -13.4C6.7 -14.2 7 -15 7.4 -15.8C7.8 -16.6 8.1 -17.4 8.5 -18.1C8.9 -18.9 9.4 -19.6 9.9 -20.3C10.4 -21 10.9 -21.8 11.5 -22.4C12.1 -23.1 12.8 -23.8 13.4 -24.5C14 -25.1 14.6 -25.8 15.2 -26.5C15.8 -27.2 16.4 -27.9 17 -28.5C17.6 -29.2 18.1 -29.9 18.6 -30.6C19.2 -31.4 19.6 -32.1 20.1 -32.9C20.5 -33.6 20.9 -34.4 21.3 -35.1C21.6 -35.9 21.9 -36.7 22.2 -37.5C22.5 -38.4 22.7 -39.2 22.9 -40.1C23 -40.9 23.1 -41.9 23.1 -42.7C23.1 -43.6 23 -44.6 22.8 -45.4C22.6 -46.3 22.3 -47.1 21.9 -47.8C21.5 -48.6 21 -49.3 20.4 -50C19.8 -50.7 19.2 -51.4 18.5 -52C17.8 -52.6 17.1 -53 16.3 -53.4C15.5 -53.7 14.6 -53.8 13.7 -53.9C12.8 -54 11.9 -54 11 -53.9C10.1 -53.9 9.2 -53.8 8.4 -53.5C7.5 -53.3 6.8 -52.9 6 -52.5C5.2 -52.2 4.4 -51.8 3.6 -51.5C2.9 -51.1 2.2 -50.4 1.4 -50.2C0.6 -50 -0.4 -49.9 -1.2 -50.1C-2 -50.3 -2.7 -50.9 -3.5 -51.3C-4.3 -51.7 -5 -52.1 -5.8 -52.5C-6.6 -52.8 -7.4 -53.2 -8.2 -53.5C-9 -53.7 -9.9 -53.8 -10.8 -53.9C-11.7 -54 -12.7 -54.1 -13.6 -54C-14.4 -53.9 -15.3 -53.7 -16.1 -53.4C-16.9 -53.1 -17.7 -52.7 -18.4 -52.2C-19.1 -51.6 -19.7 -50.9 -20.3 -50.2C-20.9 -49.5 -21.5 -48.8 -21.9 -48.1C-22.3 -47.3 -22.7 -46.5 -22.9 -45.7C-23.1 -44.8 -23.2 -43.9 -23.2 -43C-23.2 -42.1 -23.1 -41.2 -23 -40.3C-22.8 -39.4 -22.7 -38.6 -22.4 -37.8C-22.2 -36.9 -21.8 -36.2 -21.4 -35.4C-21.1 -34.6 -20.7 -33.8 -20.3 -33.1C-19.8 -32.3 -19.4 -31.6 -18.9 -30.8C-18.4 -30.1 -17.8 -29.4 -17.3 -28.7C-16.7 -28 -16 -27.4 -15.4 -26.7C-14.8 -26 -14.3 -25.3 -13.6 -24.7C-13 -24 -12.3 -23.3 -11.7 -22.7C-11.1 -22 -10.6 -21.3 -10.1 -20.5C-9.6 -19.8 -9.1 -19.1 -8.7 -18.3C-8.3 -17.6 -8 -16.8 -7.6 -16C-7.2 -15.2 -6.8 -14.5 -6.5 -13.7C-6.1 -12.9 -5.7 -12.1 -5.5 -11.3C-5.2 -10.5 -5.3 -9.5 -5.1 -8.7C-4.9 -7.9 -4.5 -7.2 -4 -6.4C-3.6 -5.7 -3 -5 -2.5 -4.3C-2 -3.6 -1.5 -2.5 -0.9 -2.1C-0.4 -1.8 0.2 -1.6 0.8 -1.9Z';
const SVGNS = 'http://www.w3.org/2000/svg';
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];

/** Baut ein fünfblättriges Kleeblatt aus 5 Herz-Blättern (je 72° gedreht) in ein <svg>. */
function buildClover(svg) {
  svg.innerHTML = '';
  for (let i = 0; i < 5; i++) {
    const g = document.createElementNS(SVGNS, 'g');
    g.setAttribute('transform', `rotate(${i * 72})`);
    const p = document.createElementNS(SVGNS, 'path');
    p.setAttribute('d', LEAF);
    p.setAttribute('pathLength', '100');
    g.appendChild(p);
    svg.appendChild(g);
  }
}

/* ---------- Danke-Animation nach dem Absenden ----------
   Die fünf Blätter fliegen von außen zum Kleeblatt zusammen, es rastet mit einer Fünftel-Drehung ein,
   ein feiner goldener Ring und Funken gehen nach außen. */
function thanksAnim(box) {
  if (!box) return;
  const blaetter = [0, 1, 2, 3, 4].map(i =>
    `<g transform="rotate(${i * 72})"><path class="ty__leaf" style="--i:${i}" d="${LEAF}"/></g>`).join('');
  const funken = Array.from({ length: 10 }, (_, i) =>
    `<g transform="rotate(${i * 36 + 18})"><line class="ty__spark" style="--i:${i % 2}" x1="0" y1="-50" x2="0" y2="-58"/></g>`).join('');
  box.innerHTML = `<svg viewBox="-80 -80 160 160" aria-hidden="true">
    <circle class="ty__ring" r="46"/>${funken}
    <g class="ty__spin">${blaetter}</g></svg>`;
}

/* ---------- Bilder aus bilder.js einsetzen ---------- */
/**
 * 'img/name'          -> optimierte Version (img/name-800.webp + img/name-1600.webp)
 * 'img/name.jpg' etc. -> Datei genau so verwenden
 */
function bildQuelle(ref) {
  if (/\.(jpe?g|png|webp|avif|gif)$/i.test(ref)) return { src: ref, srcset: '' };
  return { src: `${ref}-800.webp`, srcset: `${ref}-800.webp 800w, ${ref}-1600.webp 1600w` };
}
(function applyBilder() {
  const cfg = window.FIVR_BILDER;
  if (!cfg) return;
  $$('[data-bild]').forEach(img => {
    const ref = img.dataset.bild.split('.').reduce((o, k) => (o == null ? o : o[k]), cfg);
    if (!ref || typeof ref !== 'string') return;
    const q = bildQuelle(ref.trim());
    if (img.getAttribute('src') === q.src) return; // unverändert
    img.removeAttribute('width');
    img.removeAttribute('height');
    if (q.srcset) img.srcset = q.srcset; else img.removeAttribute('srcset');
    img.src = q.src;
  });
})();

/* ---------- Social-Links & Datum ---------- */
$$('[data-social]').forEach(a => { a.href = SOCIAL[a.dataset.social] || '#'; });
$$('[data-shop-link]').forEach(a => { a.href = SHOP_URL; });

const drop = new Date(DROP_DATE);
const berlin = (opts) => new Intl.DateTimeFormat('de-DE', { timeZone: 'Europe/Berlin', ...opts }).format(drop);
const dateShort = berlin({ day: '2-digit', month: '2-digit', year: 'numeric' });
const timeShort = berlin({ hour: '2-digit', minute: '2-digit' });
$$('[data-drop-date-short]').forEach(el => { el.textContent = dateShort; });
$$('[data-drop-date-long]').forEach(el => { el.textContent = `${dateShort} — ${timeShort}`; });

/* ---------- Intro ---------- */
$$('[data-clover-draw]').forEach(buildClover);
(function intro() {
  // Kein Speichern im Browser (TDDDG): Das Intro läuft bei jedem Aufruf kurz ab.
  const seen = false;
  const done = () => {
    document.body.classList.remove('is-intro');
    setTimeout(() => document.body.classList.add('is-ready'), 30);
  };
  if (reduceMotion || seen) { done(); return; }
  setTimeout(done, 1100);
})();

/* ---------- Header: kompakt / verstecken ---------- */
(function header() {
  const top = $('.top');
  let lastY = window.scrollY;
  let ticking = false;
  const update = () => {
    const y = window.scrollY;
    top.classList.toggle('is-solid', y > 40);
    top.classList.toggle('is-hidden', y > window.innerHeight * 0.6 && y > lastY + 2);
    if (y < lastY - 2) top.classList.remove('is-hidden');
    lastY = y;
    ticking = false;
  };
  window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  update();
})();

/* ---------- Reveal beim Scrollen ---------- */
(function reveals() {
  const els = $$('.reveal, .media, .display-l, .display-m');
  if (reduceMotion || !('IntersectionObserver' in window)) { els.forEach(el => el.classList.add('is-in')); return; }
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } });
  }, { rootMargin: '0px 0px -10% 0px', threshold: 0.12 });
  els.forEach(el => io.observe(el));
})();

/* ---------- Parallax (nur Desktop, kein reduced motion) ---------- */
(function parallax() {
  const imgs = $$('[data-parallax]');
  if (reduceMotion || !imgs.length || !window.matchMedia('(min-width: 960px) and (pointer: fine)').matches) return;
  let ticking = false;
  const update = () => {
    const vh = window.innerHeight;
    imgs.forEach(img => {
      const r = img.parentElement.getBoundingClientRect();
      if (r.bottom < -100 || r.top > vh + 100) return;
      const f = parseFloat(img.dataset.parallax) || 0.05;
      const off = ((r.top + r.height / 2) - vh / 2) * -f;
      const max = r.height * 0.05;
      img.style.translate = `0 ${Math.max(-max, Math.min(max, off)).toFixed(1)}px`;
      img.style.scale = '1.12';
    });
    ticking = false;
  };
  window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  update();
})();

/* ---------- Countdown ---------- */
(function countdown() {
  const box = $('[data-countdown]');
  if (!box) return;
  const section = box.closest('.countdown');
  const cells = { d: $('[data-unit="d"]', box), h: $('[data-unit="h"]', box), m: $('[data-unit="m"]', box), s: $('[data-unit="s"]', box) };
  const last = {};
  const pad = n => String(n).padStart(2, '0');

  const set = (unit, val) => {
    if (last[unit] === val) return;
    const cell = cells[unit];
    const old = cell.querySelector('span:not(.out)');
    if (last[unit] === undefined || reduceMotion) {
      old.textContent = val;
    } else {
      const next = document.createElement('span');
      next.textContent = val;
      next.className = 'in';
      old.classList.remove('in');
      old.classList.add('out');
      cell.appendChild(next);
      setTimeout(() => old.remove(), 600);
    }
    last[unit] = val;
  };

  const goLive = () => {
    section.classList.add('is-live');
    $('[data-live]').hidden = false;
    $('[data-live]').classList.add('is-in');
    const heroDate = $('.hero__date');
    if (heroDate) heroDate.textContent = 'Drop 01 is live';
    const heroBtn = $('.hero__foot .btn');
    if (heroBtn) { heroBtn.href = SHOP_URL; heroBtn.firstChild.textContent = 'Shop Drop 01 '; }
    const form = $('[data-preorder]');
    if (form && !form.hidden) {
      const lede = $('.join .lede');
      if (lede) lede.textContent = 'Pre-orders are closed. The shop is open.';
      form.hidden = true;
    }
  };

  const tick = () => {
    const diff = drop.getTime() - Date.now();
    if (diff <= 0) { goLive(); clearInterval(timer); return; }
    const s = Math.floor(diff / 1000);
    set('d', pad(Math.floor(s / 86400)));
    set('h', pad(Math.floor((s % 86400) / 3600)));
    set('m', pad(Math.floor((s % 3600) / 60)));
    set('s', pad(s % 60));
    box.setAttribute('aria-label', `${Math.floor(s / 86400)} days, ${Math.floor((s % 86400) / 3600)} hours until Drop 01`);
  };
  const timer = setInterval(tick, 1000);
  tick();
})();

/* ---------- Dialoge (Size Guide, Rechtliches) ---------- */
function openSheet(id) {
  const d = document.getElementById(id);
  if (!d || d.open) return;
  // Falls ein anderer Dialog offen ist (z. B. Datenschutz aus dem Formular heraus), schließen
  $$('dialog[open]').forEach(o => o.close());
  d.showModal();
  document.body.classList.add('has-sheet');
}
$$('dialog.sheet').forEach(d => {
  d.addEventListener('close', () => { if (!$('dialog[open]')) document.body.classList.remove('has-sheet'); });
  d.addEventListener('click', (e) => { if (e.target === d) d.close(); }); // Klick auf Backdrop
  $$('[data-close]', d).forEach(b => b.addEventListener('click', () => d.close()));
});
document.addEventListener('click', (e) => {
  const t = e.target.closest('[data-open]');
  if (t) { e.preventDefault(); openSheet(t.dataset.open); }
});

/* ---------- Größentabelle + Größenrechner ---------- */
const SIZES = ['XS', 'S', 'M', 'L', 'XL', '2XL', '3XL']; // muss zu SIZE_CHART passen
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

function renderSizeGuide(root, onUse) {
  root.innerHTML = `
    ${sizeTablesHtml(['hoodie', 'pants'])}
    <p class="sg-note">Measured flat, in cm. Tolerance 1–3 cm. Hoodie and pants come in the same size.</p>
    <form class="calc" novalidate>
      <h3 class="calc__title">Find your size</h3>
      <div class="calc__row">
        <label class="calc__unit"><span class="sr">Height in cm</span><input class="input" name="h" type="number" inputmode="numeric" min="140" max="210" placeholder="Height" required><span aria-hidden="true">cm</span></label>
        <label class="calc__unit"><span class="sr">Weight in kg</span><input class="input" name="w" type="number" inputmode="numeric" min="40" max="160" placeholder="Weight" required><span aria-hidden="true">kg</span></label>
      </div>
      <div class="calc__fit chips" role="radiogroup" aria-label="Preferred fit" style="grid-template-columns:1fr 1fr">
        <label class="chip"><input type="radio" name="fit" value="regular" checked><span>Regular</span></label>
        <label class="chip"><input type="radio" name="fit" value="oversized"><span>Oversized</span></label>
      </div>
      <button class="btn btn--ghost btn--block" type="submit">Get my size</button>
      <p class="field__err" data-calc-err aria-live="polite"></p>
      <div class="calc__result" data-calc-result hidden aria-live="polite">
        <span class="calc__size" data-calc-size>M</span>
        <p class="calc__text" data-calc-text></p>
        ${onUse ? '<button type="button" class="link calc__use" data-calc-use>Use this size</button>' : ''}
      </div>
    </form>`;

  mountSizeTabs(root);
  // Rechner
  const form = $('.calc', root);
  let current = null;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const h = parseFloat(form.h.value), w = parseFloat(form.w.value);
    const err = $('[data-calc-err]', root);
    if (!(h >= 140 && h <= 210) || !(w >= 40 && w <= 160)) {
      err.textContent = 'Enter a height between 140 and 210 cm and a weight between 40 and 160 kg.';
      $('[data-calc-result]', root).hidden = true;
      return;
    }
    err.textContent = '';
    const fit = form.fit.value;
    const r = recommendSize(h, w, fit, (document.querySelector('input[name="piece"]:checked') || {}).value || 'set');
    current = r.size;
    $('[data-calc-size]', root).textContent = r.size;
    $('[data-calc-text]', root).innerHTML = recommendText(h, w, fit, r);
    $('[data-calc-result]', root).hidden = false;
    $$('tr[data-i]', root).forEach(tr => tr.classList.toggle('is-hit', Number(tr.dataset.i) === r.index));
  });
  const use = $('[data-calc-use]', root);
  if (use) use.addEventListener('click', () => { if (current) onUse(current); });
}

const sgRoot = $('[data-size-guide]');
if (sgRoot) {
  renderSizeGuide(sgRoot, (size) => {
    const radio = $(`input[name="size"][value="${size}"]`);
    if (radio) radio.checked = true;
    $('#size-guide').close();
  });
}

/* ---------- Vorbestellung ---------- */
(function preorder() {
  const form = $('[data-preorder]');
  if (!form) return;
  // Interne Vorschau (nach Passwort im internen Bereich): Formulare zeigen (ohne FORM_ENDPOINT wird nichts gesendet)
  let vorschau = false;
  try { vorschau = localStorage.getItem('fivr_intern') === '1' || sessionStorage.getItem('fivr_intern') === '1'; } catch (e) { /* privat */ }
  if (!FORM_ENDPOINT && !vorschau) {
    // Noch kein E-Mail-Dienst verbunden: Formular NICHT anzeigen (sonst würde "Erfolg" vorgetäuscht,
    // obwohl nichts gespeichert wird). Erscheint automatisch, sobald FORM_ENDPOINT eingetragen ist.
    form.hidden = true;
    const note = document.createElement('p');
    note.className = 'form-soon';
    note.textContent = txt('vorbestellung.bald') || 'Pre-orders open soon.';
    form.after(note);
    return;
  }
  const preview = $('[data-preview]');
  const names = { black: 'Black', navy: 'Navy', burgundy: 'Burgundy', grey: 'Grey' };
  const pieces = {
    set: ['Set', 'Zip hoodie + pants. Beanie free with every set.'],
    hoodie: ['Hoodie', 'Boxy, cropped zip hoodie. 420 gsm.'],
    pants: ['Pants', 'Wide-leg pants. 420 gsm.'],
  };
  form.addEventListener('change', (e) => {
    if (e.target.name === 'piece') {
      const [label, hint] = pieces[e.target.value];
      $('[data-piece-label]').textContent = label;
      $('[data-piece-hint]').textContent = hint;
    }
    if (e.target.name === 'size') setErr(sizeField, '');
  });

  // Colorway -> Vorschaubild (Crossfade)
  form.addEventListener('change', (e) => {
    if (e.target.name !== 'colorway') return;
    const c = e.target.value;
    $$('img', preview).forEach(img => {
      if (img.dataset.color === c) { img.loading = 'eager'; img.classList.add('is-active'); }
      else img.classList.remove('is-active');
    });
    $('[data-preview-name]').textContent = names[c];
    $('[data-color-label]').textContent = names[c];
  });

  if (Number.isFinite(WAITLIST_COUNT) && WAITLIST_COUNT > 0) {
    const c = $('[data-count]');
    c.textContent = `${WAITLIST_COUNT.toLocaleString('de-DE')} pre-orders so far`;
    c.hidden = false;
  }

  const nameInput = form.elements['name'];
  const nameField = nameInput.closest('.field');
  const sizeField = $('[data-size-field]', form);
  const emailField = form.email.closest('.field');
  const consentField = form.consent.closest('.field');
  const setErr = (field, msg) => {
    field.classList.toggle('has-error', !!msg);
    $('.field__err', field).textContent = msg || '';
  };
  form.email.addEventListener('input', () => setErr(emailField, ''));
  nameInput.addEventListener('input', () => setErr(nameField, ''));
  form.consent.addEventListener('change', () => setErr(consentField, ''));

  const showSuccess = (data) => {
    if (data) $('[data-summary]').textContent = [pieces[data.piece][0], names[data.colorway], data.size].join(' · ');
    form.hidden = true;
    const s = $('[data-success]');
    thanksAnim($('[data-thanks]', s));
    s.hidden = false;
    s.focus({ preventScroll: true });
    s.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' });
  };

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const note = $('[data-form-note]');
    note.textContent = '';
    const email = form.email.value.trim();
    const name = nameInput.value.trim();
    const size = (form.querySelector('input[name="size"]:checked') || {}).value || '';
    let ok = true;
    if (name.length < 2) { setErr(nameField, 'Enter your name.'); ok = false; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) { setErr(emailField, 'Enter a valid email address.'); ok = false; }
    if (!size) { setErr(sizeField, 'Pick your size.'); ok = false; }
    if (!form.consent.checked) { setErr(consentField, 'Bitte bestätige die Einwilligung.'); ok = false; }
    if (!ok) { const first = form.querySelector('.has-error'); (first.querySelector('input') || nameInput).focus(); return; }

    // Honeypot gefüllt = Bot. Erfolg vortäuschen, nichts senden.
    if (form._gotcha.value) { showSuccess(); return; }

    const data = {
      type: 'preorder',
      quelle: QUELLE,
      name,
      email,
      piece: form.piece.value,
      colorway: form.colorway.value,
      teil: pieces[form.piece.value][0],        // lesbar für die Brevo-Liste, z. B. „Set“
      farbe: names[form.colorway.value],        // z. B. „Navy“
      size,
      marketing: form.marketing.checked,   // E-Mails zu neuen Drops und Angeboten erlaubt
      account: form.account.checked,       // möchte ein Kundenkonto (Einladung zum Shop-Start)
      consent: true,
      timestamp: new Date().toISOString(),
    };

    const btn = $('[data-submit]');
    btn.disabled = true;
    btn.classList.add('is-sending');

    try {
      if (!FORM_ENDPOINT) {
        console.info('[FIVR.] Demo-Modus: FORM_ENDPOINT ist leer. Diese Daten würden gesendet:', data);
        await new Promise(r => setTimeout(r, 700));
      } else {
        if (FORM_MODE === 'brevo') {
          // Brevo-Formular: Brevo speichert den Kontakt und schickt die Begrüßungs-E-Mail
          const body = new FormData();
          Object.entries(BREVO_FELDER).forEach(([k, feld]) => {
            const v = data[k];
            if (v === true) body.append(feld, '1');
            else if (v !== false && v != null && v !== '') body.append(feld, String(v));
          });
          body.append('email_address_check', '');   // Bot-Schutz von Brevo, muss leer sein
          body.append('locale', 'de');
          const res = await fetch(FORM_ENDPOINT + (FORM_ENDPOINT.includes('?') ? '&' : '?') + 'isAjax=1', { method: 'POST', body });
          const out = await res.json().catch(() => ({}));
          if (!res.ok || out.success === false) throw new Error('Brevo: ' + (out.message || ('HTTP ' + res.status)));
        } else {
          let body, headers = { Accept: 'application/json' };
          if (FORM_MODE === 'form') {
            body = new FormData();
            Object.entries(data).forEach(([k, v]) => body.append(k, String(v)));
          } else {
            body = JSON.stringify(data);
            headers['Content-Type'] = 'application/json';
          }
          const res = await fetch(FORM_ENDPOINT, { method: 'POST', headers, body });
          if (!res.ok) throw new Error('HTTP ' + res.status);
        }
      }
      showSuccess(data);
    } catch (err) {
      console.warn('[FIVR.] Senden fehlgeschlagen:', err);
      note.textContent = 'Something went wrong. Check your connection and try again.';
    } finally {
      btn.disabled = false;
      btn.classList.remove('is-sending');
    }
  });
})();

/* ---------- Story: Kleeblatt blüht auf, alle 5 Blätter mit Wort, das 5. golden ---------- */
const BLOOM_WORDS = [['01', 'Faith'], ['02', 'Hope'], ['03', 'Love'], ['04', 'Luck'], ['05', 'Seductive', 'Success']];

/** SVG: 5 Herzblätter + Beschriftung mit Verbindungslinie an jedem Blatt. */
function bloomSVG() {
  const R = [78, 80, 84, 84, 80]; // Abstand der Beschriftung zur Mitte
  let leaves = '', labels = '';
  BLOOM_WORDS.forEach(([num, ...words], i) => {
    const a = (i * 72) * Math.PI / 180, sx = Math.sin(a), sy = -Math.cos(a);
    const anchor = i === 0 ? 'middle' : i < 3 ? 'start' : 'end';
    const x = (sx * R[i]).toFixed(1), y = (sy * R[i]).toFixed(1);
    const top = -6 - (words.length - 1) * 5; // Zeilen vertikal mittig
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
  // Blatt antippen/hovern hebt es hervor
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
mountBloom($('[data-bloom]'));
