/* =========================================================================
   FIVR. — Teaser / Coming soon
   =========================================================================
   EINSTELLUNGEN — hier anpassen
   ========================================================================= */

// Wann die Vorbestellung (Pre-Launch) aufgeht: Countdown-Ziel dieser Seite (Europe/Berlin, Dezember = +01:00).
const DROP_DATE = '2026-12-12T18:00:00+01:00';
// Offizieller Verkaufsstart Drop 01 (nur als Hinweis unter dem Countdown).
const SHOP_DATE = '2027-01-05T18:00:00+01:00';

// Adresse der Vorbestell-Seite (Stufe 2). Hierhin führt "Enter", sobald der Countdown abgelaufen ist.
// Auf GitHub Pages: '../fivr-prelaunch/'. Auf Strato später z. B. 'https://fivr-clothing.de'.
const PREORDER_URL = '../fivr-prelaunch/';

// true = Besucher werden nach Ablauf des Countdowns automatisch zur Vorbestell-Seite geschickt.
const AUTO_WEITERLEITEN = true;

// Passwort für "Enter with password": wer es kennt, kommt schon vorher auf die Vorbestell-Seite.
// Groß-/Kleinschreibung egal. Hinweis: Das ist ein einfacher Schutz, kein echter (steht im Code).
const PASSWORT = 'fivrtest';

// Formular-Endpoint für die E-Mail-Anmeldung (z. B. Formspree: 'https://formspree.io/f/DEINE_ID').
// Leer lassen = Demo-Modus (zeigt Erfolg, sendet nichts).
const FORM_ENDPOINT = 'https://ed8cd1ec.sibforms.com/serve/MUIFADAV-GkJviRQpX38rF_YU6Ih9smGrV0UipxrbwxkyS_41hCK_Uo_GrwmfAyYs16SFtM88EUnK93vgIBM-eKb1xMxI-QnDuUlggJFIFbMTve8OOj1iIegkwcKhtQZqou8GlcWy0oG-5-Qs3jahx762QLF32-W2DVvzu_ATfPD_3WauqkhrGPLZ7ihodwb9jDHfdlge_ba_h5Q2Q==';   // Brevo-Formular „Coming soon“ (Liste #3)

// 'json' = Formspree & die meisten APIs | 'form' = klassischer Formular-POST | 'brevo' = Brevo-Formular
const FORM_MODE = 'brevo';

// Nur für FORM_MODE 'brevo' (FORM_ENDPOINT = Adresse des Brevo-Formulars, ...sibforms.com/serve/...).
// Links unser Feld, rechts der Feldname im Brevo-Formular. Feld nicht im Brevo-Formular = Zeile egal, Brevo ignoriert es.
const BREVO_FELDER = { email: 'EMAIL' };   // MARKETING ergänzen, sobald das Brevo-Formular das Feld hat: marketing: 'MARKETING'
// Sobald die Brevo-Formulare ein Feld QUELLE haben, oben ergänzen: quelle: 'QUELLE'

// Woher kommt der Besuch? z. B. QR-Code: fivr-clothing.com/?von=qr  (wird nur bei der Anmeldung mitgeschickt, kein Tracking)
const QUELLE = (new URLSearchParams(location.search).get('von') || '').replace(/[^\w-]/g, '').slice(0, 30);
const PREORDER_ZIEL = PREORDER_URL + (QUELLE ? (PREORDER_URL.includes('?') ? '&' : '?') + 'von=' + QUELLE : '');

// Umschalter unten rechts zwischen neuem und altem Design. false = ausblenden (z. B. zum echten Start).
const DESIGN_UMSCHALTER = false;

// Social-Links
const SOCIAL = {
  instagram: 'https://instagram.com/fivr.clothing',
  tiktok: 'https://www.tiktok.com/@fivr.clothing',
};

/* ========================================================================= */

const LEAF = 'M0.8 -1.9C1.3 -2.2 1.8 -3.3 2.4 -4C2.9 -4.8 3.4 -5.5 3.9 -6.2C4.3 -6.9 4.8 -7.6 5.1 -8.4C5.3 -9.2 5.1 -10.2 5.3 -11.1C5.5 -11.9 6 -12.7 6.3 -13.4C6.7 -14.2 7 -15 7.4 -15.8C7.8 -16.6 8.1 -17.4 8.5 -18.1C8.9 -18.9 9.4 -19.6 9.9 -20.3C10.4 -21 10.9 -21.8 11.5 -22.4C12.1 -23.1 12.8 -23.8 13.4 -24.5C14 -25.1 14.6 -25.8 15.2 -26.5C15.8 -27.2 16.4 -27.9 17 -28.5C17.6 -29.2 18.1 -29.9 18.6 -30.6C19.2 -31.4 19.6 -32.1 20.1 -32.9C20.5 -33.6 20.9 -34.4 21.3 -35.1C21.6 -35.9 21.9 -36.7 22.2 -37.5C22.5 -38.4 22.7 -39.2 22.9 -40.1C23 -40.9 23.1 -41.9 23.1 -42.7C23.1 -43.6 23 -44.6 22.8 -45.4C22.6 -46.3 22.3 -47.1 21.9 -47.8C21.5 -48.6 21 -49.3 20.4 -50C19.8 -50.7 19.2 -51.4 18.5 -52C17.8 -52.6 17.1 -53 16.3 -53.4C15.5 -53.7 14.6 -53.8 13.7 -53.9C12.8 -54 11.9 -54 11 -53.9C10.1 -53.9 9.2 -53.8 8.4 -53.5C7.5 -53.3 6.8 -52.9 6 -52.5C5.2 -52.2 4.4 -51.8 3.6 -51.5C2.9 -51.1 2.2 -50.4 1.4 -50.2C0.6 -50 -0.4 -49.9 -1.2 -50.1C-2 -50.3 -2.7 -50.9 -3.5 -51.3C-4.3 -51.7 -5 -52.1 -5.8 -52.5C-6.6 -52.8 -7.4 -53.2 -8.2 -53.5C-9 -53.7 -9.9 -53.8 -10.8 -53.9C-11.7 -54 -12.7 -54.1 -13.6 -54C-14.4 -53.9 -15.3 -53.7 -16.1 -53.4C-16.9 -53.1 -17.7 -52.7 -18.4 -52.2C-19.1 -51.6 -19.7 -50.9 -20.3 -50.2C-20.9 -49.5 -21.5 -48.8 -21.9 -48.1C-22.3 -47.3 -22.7 -46.5 -22.9 -45.7C-23.1 -44.8 -23.2 -43.9 -23.2 -43C-23.2 -42.1 -23.1 -41.2 -23 -40.3C-22.8 -39.4 -22.7 -38.6 -22.4 -37.8C-22.2 -36.9 -21.8 -36.2 -21.4 -35.4C-21.1 -34.6 -20.7 -33.8 -20.3 -33.1C-19.8 -32.3 -19.4 -31.6 -18.9 -30.8C-18.4 -30.1 -17.8 -29.4 -17.3 -28.7C-16.7 -28 -16 -27.4 -15.4 -26.7C-14.8 -26 -14.3 -25.3 -13.6 -24.7C-13 -24 -12.3 -23.3 -11.7 -22.7C-11.1 -22 -10.6 -21.3 -10.1 -20.5C-9.6 -19.8 -9.1 -19.1 -8.7 -18.3C-8.3 -17.6 -8 -16.8 -7.6 -16C-7.2 -15.2 -6.8 -14.5 -6.5 -13.7C-6.1 -12.9 -5.7 -12.1 -5.5 -11.3C-5.2 -10.5 -5.3 -9.5 -5.1 -8.7C-4.9 -7.9 -4.5 -7.2 -4 -6.4C-3.6 -5.7 -3 -5 -2.5 -4.3C-2 -3.6 -1.5 -2.5 -0.9 -2.1C-0.4 -1.8 0.2 -1.6 0.8 -1.9Z';
const SVGNS = 'http://www.w3.org/2000/svg';
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];

const drop = new Date(DROP_DATE);
const isOpen = () => Date.now() >= drop.getTime();
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

// Schon offen beim Laden? Direkt weiter zur Vorbestell-Seite.
if (AUTO_WEITERLEITEN && isOpen() && !/[?&]vorschau/.test(location.search)) {
  location.replace(PREORDER_ZIEL);
}

/** Fünfblättriges Kleeblatt (Original-Logo) in ein <svg> bauen. */
function buildClover(svg, wrap = false) {
  if (!svg) return null;
  svg.innerHTML = '';
  const root = wrap ? svg.appendChild(document.createElementNS(SVGNS, 'g')) : svg;
  for (let i = 0; i < 5; i++) {
    const g = document.createElementNS(SVGNS, 'g');
    g.setAttribute('transform', `rotate(${i * 72})`);
    const p = document.createElementNS(SVGNS, 'path');
    p.setAttribute('d', LEAF);
    g.appendChild(p);
    root.appendChild(g);
  }
  return root;
}

/* ---------- Bilder aus bilder.js ---------- */
function bildQuelle(ref) {
  ref = String(ref || '').trim();
  if (!ref) return null;
  if (/\.(jpe?g|png|webp|avif|gif)$/i.test(ref)) return { src: ref, srcset: '' };
  return { src: `${ref}-800.webp`, srcset: `${ref}-800.webp 800w, ${ref}-1600.webp 1600w` };
}
function makeImg(ref, sizes, alt = '', eager = false) {
  const q = bildQuelle(ref);
  if (!q) return null;
  const img = new Image();
  if (q.srcset) { img.srcset = q.srcset; img.sizes = sizes; }
  img.src = q.src;
  img.alt = alt;
  img.decoding = 'async';
  if (!eager) img.loading = 'lazy';
  return img;
}
const BILDER = window.FIVR_BILDER || {};

/* ---------- Texte aus texte.js (Bearbeitungsmodus) ---------- */
const TEXTE = window.FIVR_TEXTE || {};
/** Text aus texte.js, z. B. txt('oben.knopf'). Leer/fehlt = null. */
function txt(path) {
  const v = path.split('.').reduce((o, k) => (o == null ? o : o[k]), TEXTE);
  return typeof v === 'string' && v.trim() ? v.trim() : null;
}
function applyTexte(datum) {
  $$('[data-t]').forEach(el => { const v = txt(el.dataset.t); if (v) el.textContent = datum ? v.replace(/\{datum\}/g, datum) : v; });
  $$('[data-t-placeholder]').forEach(el => { const v = txt(el.dataset.tPlaceholder); if (v) el.placeholder = v; });
}

/* ---------- Links & Datum ---------- */
if (txt('socials.instagramLink')) SOCIAL.instagram = txt('socials.instagramLink');
if (txt('socials.tiktokLink')) SOCIAL.tiktok = txt('socials.tiktokLink');
$$('[data-social]').forEach(a => { a.href = SOCIAL[a.dataset.social] || '#'; });
$$('[data-enter]').forEach(a => { a.href = PREORDER_ZIEL; });
const berlin = (opts) => new Intl.DateTimeFormat('de-DE', { timeZone: 'Europe/Berlin', ...opts }).format(drop);
const dateShort = berlin({ day: '2-digit', month: '2-digit', year: 'numeric' });
$$('[data-date-short]').forEach(el => { el.textContent = dateShort; });
$$('[data-date-long]').forEach(el => { el.textContent = `${dateShort} — ${berlin({ hour: '2-digit', minute: '2-digit' })}`; });
$$('[data-shop-date]').forEach(el => {
  const f = (o) => new Intl.DateTimeFormat('de-DE', { timeZone: 'Europe/Berlin', ...o }).format(new Date(SHOP_DATE));
  el.textContent = `${f({ day: '2-digit', month: '2-digit', year: 'numeric' })} — ${f({ hour: '2-digit', minute: '2-digit' })}`;
});
applyTexte(dateShort);

// Muster oben: bei reduzierter Bewegung stillhalten
if (reduceMotion) $$('[data-drift]').forEach(el => el.parentNode.removeChild(el));

/* ---------- 1. Logo-Animation ---------- */
const mark = $('[data-mark]');
const spin = buildClover($('[data-clover]'), true);   // innere Gruppe: dreht sich beim Antippen und Scrollen
spin.style.transition = 'transform .9s cubic-bezier(.34, 1.4, .5, 1)';
let turns = 0, scrollTurn = 0;
const applySpin = () => { spin.style.transform = `rotate(${turns * 72 + scrollTurn}deg)`; };

requestAnimationFrame(() => requestAnimationFrame(() => {
  document.body.classList.remove('is-loading');
  document.body.classList.add('is-ready');
  setTimeout(() => mark.classList.add('is-idle'), reduceMotion ? 0 : 2200);
}));
mark.addEventListener('click', () => { turns += 1; applySpin(); });

// Beim Runterscrollen: Logo dreht sich weiter, Inhalt wird leiser
(function heroScroll() {
  const inner = $('[data-hero-inner]');
  if (reduceMotion) return;
  let ticking = false;
  const update = () => {
    const y = window.scrollY, vh = window.innerHeight;
    const p = clamp(y / (vh * 0.85), 0, 1);
    inner.style.transform = `translate3d(0, ${(-p * 60).toFixed(1)}px, 0) scale(${(1 - p * 0.1).toFixed(3)})`;
    inner.style.opacity = (1 - p * 1.1).toFixed(3);
    scrollTurn = Math.round(y * 0.12);
    applySpin();
    ticking = false;
  };
  window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
})();

/* ---------- 2. Sneak peek: Bilder fliegen ein ---------- */
(function peek() {
  const track = $('[data-track]');
  if (!track) return;
  const items = (BILDER.vorschau || []).filter(x => x && x.bild);
  const pad = n => String(n).padStart(2, '0');
  const cards = [];
  items.forEach((it, i) => {
    const f = document.createElement('figure');
    f.className = 'card';
    f.innerHTML = `<div class="card__fly"><div class="card__img"></div><figcaption class="card__cap"><span>${pad(i + 1)}</span><b>${it.text || ''}</b></figcaption></div>`;
    const img = makeImg(it.bild, '(min-width: 900px) 33vw, 50vw', `FIVR. Drop 01 sneak peek${it.text ? ', ' + it.text : ''}`);
    if (img) $('.card__img', f).appendChild(img);
    track.appendChild(f); cards.push(f);
  });
  if (BILDER.geheim) {
    const f = document.createElement('figure');
    f.className = 'card card--locked';
    f.innerHTML = `<div class="card__fly"><div class="card__img"><div class="card__lock"><svg aria-hidden="true"><use href="#clover"/></svg><b>Locked</b><span>Revealed ${dateShort}</span></div></div><figcaption class="card__cap"><span>${pad(cards.length + 1)}</span><b>???</b></figcaption></div>`;
    const img = makeImg(BILDER.geheim, '(min-width: 900px) 33vw, 50vw', '');
    if (img) $('.card__img', f).prepend(img);
    track.appendChild(f); cards.push(f);
  }
  $('[data-peek-n]').textContent = pad(cards.length);

  // Zähler + Pfeile (PC)
  const counter = $('[data-peek-i]'), prev = $('[data-peek-prev]'), next = $('[data-peek-next]');
  const step = () => (cards[1] ? cards[1].offsetLeft - cards[0].offsetLeft : track.clientWidth);
  const update = () => {
    const i = Math.round(track.scrollLeft / step());
    counter.textContent = pad(Math.min(cards.length, i + 1));
    prev.disabled = track.scrollLeft < 4;
    next.disabled = track.scrollLeft > track.scrollWidth - track.clientWidth - 4;
  };
  let t = false;
  track.addEventListener('scroll', () => { if (!t) { t = true; requestAnimationFrame(() => { update(); t = false; }); } }, { passive: true });
  prev.addEventListener('click', () => track.scrollBy({ left: -step(), behavior: reduceMotion ? 'auto' : 'smooth' }));
  next.addEventListener('click', () => track.scrollBy({ left: step(), behavior: reduceMotion ? 'auto' : 'smooth' }));
  track.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); next.click(); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); prev.click(); }
  });
  window.addEventListener('resize', update);
  update();

  // Einfliegen: beim ersten Anzeigen kommen die Bilder nacheinander von rechts, leicht gedreht
  cards.forEach((c, i) => {
    c.style.setProperty('--fx', `${40 + i * 6}vw`);
    c.style.setProperty('--fy', `${i % 2 ? 50 : 20}px`);
    c.style.setProperty('--fr', `${i % 2 ? -7 : 8}deg`);
    c.style.setProperty('--fd', `${i * 0.11}s`);
  });
  if (reduceMotion || !('IntersectionObserver' in window)) { cards.forEach(c => c.classList.add('is-in')); return; }
  const io = new IntersectionObserver(([e]) => {
    if (!e.isIntersecting) return;
    cards.forEach(c => c.classList.add('is-in'));
    // danach beim Wischen keine Verzögerung mehr
    setTimeout(() => cards.forEach(c => c.style.setProperty('--fd', '0s')), 2000);
    io.disconnect();
  }, { threshold: 0.25 });
  io.observe(track);
})();

/* ---------- Einblenden beim Scrollen ---------- */
(function reveals() {
  const els = $$('.reveal');
  if (reduceMotion || !('IntersectionObserver' in window)) { els.forEach(el => el.classList.add('is-in')); return; }
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.15 });
  els.forEach((el, i) => { el.style.transitionDelay = `${(i % 5) * 0.07}s`; io.observe(el); });
})();

/* ---------- Countdown ---------- */
(function countdown() {
  const box = $('[data-countdown]');
  if (!box) return;
  const cells = { d: $('[data-unit="d"]', box), h: $('[data-unit="h"]', box), m: $('[data-unit="m"]', box), s: $('[data-unit="s"]', box) };
  const last = {};
  const pad = n => String(n).padStart(2, '0');
  const set = (unit, val) => {
    if (last[unit] === val) return;
    const el = cells[unit];
    el.textContent = val;
    if (last[unit] !== undefined && !reduceMotion) { el.classList.remove('tick'); void el.offsetWidth; el.classList.add('tick'); }
    last[unit] = val;
  };
  let timer;
  const goOpen = () => {
    clearInterval(timer);
    $('[data-soon]').hidden = true;
    $('[data-open-now]').hidden = false;
    if (AUTO_WEITERLEITEN && !/[?&]vorschau/.test(location.search)) setTimeout(() => location.assign(PREORDER_ZIEL), 2500);
  };
  const tick = () => {
    const diff = drop.getTime() - Date.now();
    if (diff <= 0) { goOpen(); return; }
    const s = Math.floor(diff / 1000);
    set('d', pad(Math.floor(s / 86400)));
    set('h', pad(Math.floor((s % 86400) / 3600)));
    set('m', pad(Math.floor((s % 3600) / 60)));
    set('s', pad(s % 60));
    box.setAttribute('aria-label', `${Math.floor(s / 86400)} days, ${Math.floor((s % 86400) / 3600)} hours until Drop 01`);
  };
  timer = setInterval(tick, 1000);
  tick();
})();

/* ---------- Dialoge ---------- */
function openSheet(id) {
  const d = document.getElementById(id);
  if (!d || d.open) return;
  $$('dialog[open]').forEach(o => o.close());
  d.showModal();
  document.body.classList.add('has-sheet');
}
$$('dialog.sheet').forEach(d => {
  d.addEventListener('close', () => { if (!$('dialog[open]')) document.body.classList.remove('has-sheet'); });
  d.addEventListener('click', (e) => { if (e.target === d) d.close(); });
  $$('[data-close]', d).forEach(b => b.addEventListener('click', () => d.close()));
});
document.addEventListener('click', (e) => {
  const t = e.target.closest('[data-open]');
  if (t) { e.preventDefault(); openSheet(t.dataset.open); }
});

/* ---------- Passwort ---------- */
(function passwort() {
  const dlg = $('#passwort');
  const form = $('[data-pw]');
  if (!dlg || !form) return;
  const input = form.pw, err = $('#pw-err');
  dlg.addEventListener('close', () => { form.classList.remove('has-error'); err.textContent = ''; input.value = ''; });
  new MutationObserver(() => { if (dlg.open) setTimeout(() => input.focus(), 60); }).observe(dlg, { attributes: true, attributeFilter: ['open'] });
  input.addEventListener('input', () => { form.classList.remove('has-error'); err.textContent = ''; });
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (input.value.trim().toLowerCase() === PASSWORT.toLowerCase()) {
      try { localStorage.setItem('fivr_zugang', '1'); } catch (er) { /* privat */ }
      try { sessionStorage.setItem('fivr_zugang', '1'); } catch (er) { /* privat */ }
      location.assign(PREORDER_ZIEL);
      return;
    }
    form.classList.remove('has-error'); void form.offsetWidth;
    form.classList.add('has-error');
    err.textContent = 'Wrong password.';
    input.select();
  });
})();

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

/* ---------- E-Mail-Anmeldung ---------- */
(function remind() {
  const form = $('[data-remind]');
  if (!form) return;
  // Interne Vorschau (nach Passwort im internen Bereich): Formulare zeigen (ohne FORM_ENDPOINT wird nichts gesendet)
  let vorschau = false;
  try { vorschau = localStorage.getItem('fivr_intern') === '1' || sessionStorage.getItem('fivr_intern') === '1'; } catch (e) { /* privat */ }
  if (!FORM_ENDPOINT && !vorschau) {
    // Noch kein E-Mail-Dienst verbunden: Formular NICHT anzeigen (sonst würde "Erfolg" vorgetäuscht,
    // obwohl nichts gespeichert wird). Erscheint automatisch, sobald FORM_ENDPOINT eingetragen ist.
    form.hidden = true;
    const note = document.createElement('p');
    note.className = 'notify-soon';
    note.textContent = txt('oben.bald') || 'Email sign-up opens soon. Follow @fivr.clothing so you don\'t miss it.';
    form.after(note);
    return;
  }
  const err = $('#remind-err');
  const clear = () => { form.classList.remove('has-error', 'has-consent-error'); err.textContent = ''; };
  form.addEventListener('change', clear);
  form.email.addEventListener('input', clear);

  const showSuccess = () => {
    thanksAnim($('[data-thanks]'));
    form.hidden = true;
    const s = $('[data-success]');
    s.hidden = false;
    s.focus({ preventScroll: true });
  };

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    clear();
    const email = form.email.value.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) { form.classList.add('has-error'); err.textContent = 'Enter a valid email address.'; form.email.focus(); return; }
    if (!form.consent.checked) { form.classList.add('has-consent-error'); err.textContent = 'Bitte bestätige die Erinnerung per E-Mail (Häkchen setzen).'; return; }
    if (form._gotcha.value) { showSuccess(); return; } // Bot

    const data = {
      email,
      marketing: form.marketing.checked,   // E-Mails zu neuen Drops und Angeboten erlaubt
      consent: true,
      source: 'teaser',
      quelle: QUELLE,                     // z. B. 'qr', wenn über den QR-Code gekommen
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
      showSuccess();
    } catch (er) {
      console.warn('[FIVR.] Senden fehlgeschlagen:', er);
      err.textContent = 'Something went wrong. Check your connection and try again.';
    } finally {
      btn.disabled = false;
      btn.classList.remove('is-sending');
    }
  });
})();

if (!DESIGN_UMSCHALTER) document.querySelectorAll('[data-design-switch]').forEach(el => el.remove());
