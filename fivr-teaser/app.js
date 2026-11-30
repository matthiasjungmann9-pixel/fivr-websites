/* =========================================================================
   FIVR. — Teaser / Coming soon
   =========================================================================
   EINSTELLUNGEN — hier anpassen
   ========================================================================= */

// Wann Drop 01 startet und die Vorbestell-Seite aufgeht (Europe/Berlin, Dezember = +01:00).
const DROP_DATE = '2026-12-12T18:00:00+01:00';

// Adresse der Vorbestell-Seite (Stufe 2). Hierhin führt "Enter", sobald der Countdown abgelaufen ist.
// Auf GitHub Pages: '../fivr-prelaunch/'. Auf Strato später z. B. 'https://fivr-clothing.de'.
const PREORDER_URL = '../fivr-prelaunch/';

// true = Besucher werden nach Ablauf des Countdowns automatisch zur Vorbestell-Seite geschickt.
const AUTO_WEITERLEITEN = true;

// Passwort für "Enter with password": wer es kennt, kommt schon vorher auf die Vorbestell-Seite.
// Groß-/Kleinschreibung egal. Hinweis: Das ist ein einfacher Schutz, kein echter (steht im Code).
const PASSWORT = 'fivrtest';

// Formular-Endpoint für die E-Mail-Erinnerung (z. B. Formspree: 'https://formspree.io/f/DEINE_ID').
// Leer lassen = Demo-Modus (zeigt Erfolg, sendet nichts).
const FORM_ENDPOINT = '';

// 'json' = Formspree & die meisten APIs | 'form' = klassischer Formular-POST
const FORM_MODE = 'json';

// Social-Links
const SOCIAL = {
  instagram: 'https://instagram.com/fivr.clothing',
  tiktok: 'https://www.tiktok.com/@fivr.clothing',
};

/* ========================================================================= */

const LEAF = 'M0 0C-4-6-21-20-21-36C-21-47-14-54-6.5-54C-3-54-.5-51.5 0-48C.5-51.5 3-54 6.5-54C14-54 21-47 21-36C21-20 4-6 0 0Z';
const SVGNS = 'http://www.w3.org/2000/svg';
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const drop = new Date(DROP_DATE);
const isOpen = () => Date.now() >= drop.getTime();

// Schon offen beim Laden? Direkt weiter zur Vorbestell-Seite.
if (AUTO_WEITERLEITEN && isOpen() && !/[?&]vorschau/.test(location.search)) {
  location.replace(PREORDER_URL);
}

/** Fünfblättriges Kleeblatt aus 5 Herz-Blättern (je 72° gedreht). */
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

/* ---------- Social-Links & Datum ---------- */
$$('[data-social]').forEach(a => { a.href = SOCIAL[a.dataset.social] || '#'; });
$$('[data-enter]').forEach(a => { a.href = PREORDER_URL; });
const berlin = (opts) => new Intl.DateTimeFormat('de-DE', { timeZone: 'Europe/Berlin', ...opts }).format(drop);
const dateShort = berlin({ day: '2-digit', month: '2-digit', year: 'numeric' });
$$('[data-date-short]').forEach(el => { el.textContent = dateShort; });
$$('[data-date-long]').forEach(el => { el.textContent = `${dateShort} — ${berlin({ hour: '2-digit', minute: '2-digit' })}`; });

/* ---------- Intro ---------- */
$$('[data-clover-draw]').forEach(buildClover);
buildClover($('[data-clover-big]'));
buildClover($('[data-clover-five]'));
(function intro() {
  let seen = false;
  try { seen = sessionStorage.getItem('fivr_teaser_intro') === '1'; } catch (e) { /* privater Modus */ }
  const done = () => {
    document.body.classList.remove('is-intro');
    setTimeout(() => document.body.classList.add('is-ready'), 40);
    try { sessionStorage.setItem('fivr_teaser_intro', '1'); } catch (e) { /* egal */ }
  };
  if (reduceMotion || seen) { done(); return; }
  setTimeout(done, 1150);
})();

/* ---------- Hintergrund: Bilder wechseln langsam ---------- */
(function slides() {
  const box = $('[data-slides]');
  const list = (BILDER.hintergrund || []).filter(Boolean);
  if (!box || !list.length) return;
  const imgs = list.map((ref, i) => makeImg(ref, '100vw', '', i === 0)).filter(Boolean);
  imgs.forEach(img => box.appendChild(img));
  let i = 0;
  const show = () => {
    imgs.forEach((img, k) => {
      if (k === i) { img.classList.remove('is-on'); void img.offsetWidth; img.classList.add('is-on'); }
      else img.classList.remove('is-on');
    });
  };
  show();
  if (imgs.length < 2 || reduceMotion) return;
  setInterval(() => { i = (i + 1) % imgs.length; show(); }, 7000);
})();

/* ---------- Sneak peek ---------- */
(function peek() {
  const row = $('[data-peek]');
  if (!row) return;
  const items = (BILDER.vorschau || []).filter(x => x && x.bild);
  const tile = (inner, cap, locked) => {
    const f = document.createElement('figure');
    f.className = 'tile' + (locked ? ' tile--locked' : '');
    f.innerHTML = `<div class="tile__img"></div><figcaption class="tile__cap">${cap}</figcaption>`;
    const box = $('.tile__img', f);
    if (inner) box.appendChild(inner);
    return f;
  };
  const pad = n => String(n).padStart(2, '0');
  items.forEach((it, i) => {
    const img = makeImg(it.bild, '(min-width: 960px) 25vw, 72vw', `FIVR. Drop 01 preview, ${it.text || ''}`);
    row.appendChild(tile(img, `<span>${pad(i + 1)}</span><b>${it.text || ''}</b>`));
  });
  if (BILDER.geheim) {
    const img = makeImg(BILDER.geheim, '(min-width: 960px) 25vw, 72vw', '');
    const t = tile(img, `<span>${pad(items.length + 1)}</span><b>???</b>`, true);
    const lock = document.createElement('div');
    lock.className = 'tile__lock';
    lock.innerHTML = `<svg viewBox="-60 -60 120 120" aria-hidden="true"><use href="#leaf"/><use href="#leaf" transform="rotate(72)"/><use href="#leaf" transform="rotate(144)"/><use href="#leaf" transform="rotate(216)"/><use href="#leaf" transform="rotate(288)"/></svg><b>Locked</b><span>Revealed ${dateShort}</span>`;
    $('.tile__img', t).appendChild(lock);
    row.appendChild(t);
  }
})();

/* ---------- Footer-Bild ---------- */
$$('[data-bild]').forEach(img => {
  const q = bildQuelle(BILDER[img.dataset.bild]);
  if (!q) { img.remove(); return; }
  if (q.srcset) { img.srcset = q.srcset; img.sizes = '100vw'; }
  img.src = q.src;
});

/* ---------- Einblenden beim Scrollen ---------- */
(function reveals() {
  const els = $$('.tile, .five');
  if (reduceMotion || !('IntersectionObserver' in window)) { els.forEach(el => el.classList.add('is-in')); return; }
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.2 });
  els.forEach(el => io.observe(el));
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
    $$('.marquee span').forEach(s => { if (s.textContent === 'Coming soon') s.textContent = 'Now open'; });
    if (AUTO_WEITERLEITEN && !/[?&]vorschau/.test(location.search)) setTimeout(() => location.assign(PREORDER_URL), 2500);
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

/* ---------- Dialoge (Rechtliches) ---------- */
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
      // Zugang merken, damit die Vorbestell-Seite nicht zurück zum Teaser schickt
      try { localStorage.setItem('fivr_zugang', '1'); } catch (er) { /* privat */ }
      try { sessionStorage.setItem('fivr_zugang', '1'); } catch (er) { /* privat */ }
      location.assign(PREORDER_URL);
      return;
    }
    form.classList.remove('has-error'); void form.offsetWidth;
    form.classList.add('has-error');
    err.textContent = 'Wrong password.';
    input.select();
  });
})();

/* ---------- E-Mail-Erinnerung ---------- */
(function remind() {
  const form = $('[data-remind]');
  if (!form) return;
  const err = $('#remind-err');
  const clear = () => { form.classList.remove('has-error', 'has-consent-error'); err.textContent = ''; };
  form.email.addEventListener('input', clear);
  form.consent.addEventListener('change', clear);

  const showSuccess = () => {
    form.hidden = true;
    const s = $('[data-success]');
    s.hidden = false;
    s.focus({ preventScroll: true });
  };

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    clear();
    const email = form.email.value.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      form.classList.add('has-error'); err.textContent = 'Enter a valid email address.'; form.email.focus(); return;
    }
    if (!form.consent.checked) {
      form.classList.add('has-consent-error'); err.textContent = 'Bitte bestätige die Einwilligung (Häkchen setzen).'; return;
    }
    if (form._gotcha.value) { showSuccess(); return; } // Bot

    const data = { email, source: 'teaser', consent: true, timestamp: new Date().toISOString() };
    const btn = $('[data-submit]');
    btn.disabled = true;
    btn.classList.add('is-sending');
    try {
      if (!FORM_ENDPOINT) {
        console.info('[FIVR.] Demo-Modus: FORM_ENDPOINT ist leer. Diese Daten würden gesendet:', data);
        await new Promise(r => setTimeout(r, 700));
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
