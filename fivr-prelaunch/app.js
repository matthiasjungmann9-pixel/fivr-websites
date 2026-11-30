/* =========================================================================
   FIVR. — Vorbestellung (Stufe 2, ab 12.12.)
   =========================================================================
   EINSTELLUNGEN — hier anpassen
   ========================================================================= */

// Ab wann diese Seite offen ist (Drop 01). Vorher werden Besucher zur Teaser-Seite geschickt.
// Vorher reinkommen: auf der Teaser-Seite "Enter with password" (Passwort steht in fivr-teaser/app.js).
const OPEN_DATE = '2026-12-12T18:00:00+01:00';

// Adresse der Teaser-Seite (Stufe 1, "Coming soon").
const TEASER_URL = '../fivr-teaser/';

// Countdown auf dieser Seite: wann der richtige Shop (später Shopify) öffnet. Januar = +01:00.
const DROP_DATE = '2027-01-05T18:00:00+01:00';

// Wohin der Button nach Ablauf des Countdowns führt (Adresse des Shops).
const SHOP_URL = 'https://fivr-clothing.de';

// Preise anzeigen? false = keine Preise (Vorbestellung ohne Preis), true = "Launch Price 89 €" sichtbar.
const PREISE_ZEIGEN = false;

// Formular-Endpoint für die Vorbestellungen (z. B. Formspree).
// Leer lassen = Demo-Modus (zeigt Erfolg, sendet nichts, Hinweis in der Konsole).
// Formspree:  'https://formspree.io/f/DEINE_ID'
const FORM_ENDPOINT = '';

// 'json' = Formspree & die meisten APIs | 'form' = klassischer Formular-POST (z. B. Brevo-/Mailchimp-Formular-URL)
const FORM_MODE = 'json';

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

// Preise ein- oder ausblenden
document.querySelectorAll(PREISE_ZEIGEN ? '[data-ohne-preis]' : '[data-preis]').forEach(el => el.remove());

const LEAF = 'M0 0C-4-6-21-20-21-36C-21-47-14-54-6.5-54C-3-54-.5-51.5 0-48C.5-51.5 3-54 6.5-54C14-54 21-47 21-36C21-20 4-6 0 0Z';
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
  let seen = false;
  try { seen = sessionStorage.getItem('fivr_intro') === '1'; } catch (e) { /* privater Modus */ }
  const done = () => {
    document.body.classList.remove('is-intro');
    setTimeout(() => document.body.classList.add('is-ready'), 30);
    try { sessionStorage.setItem('fivr_intro', '1'); } catch (e) { /* egal */ }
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
const SIZES = ['XS', 'S', 'M', 'L', 'XL'];
const SIZE_CHART = {
  hoodie: [
    ['Chest width', 51, 55, 58, 61, 64],
    ['Length', 61, 65, 67, 69, 71],
    ['Sleeve', 53, 56, 58, 60, 62],
    ['Shoulder', 57, 61, 63, 65, 67],
    ['Hem', 40, 44, 46, 48, 50],
  ],
  pants: [
    ['Waist (half)', 33, 37, 39.5, 42, 44.5],
    ['Outseam', 99, 104, 106, 108, 110],
    ['Inseam', 70, 74, 75.5, 77, 78.5],
    ['Thigh', 32, 35, 36.5, 38, 39.5],
    ['Leg opening', 22, 24, 25, 26, 27],
  ],
};

/**
 * Größenempfehlung. Kalibriert an den Models:
 * 183 cm / 74 kg -> M, 168 cm / 56 kg -> S. Oversized = eine Größe größer.
 */
function recommendSize(heightCm, weightKg, fit) {
  const score = (heightCm - 150) * 0.6 + (weightKg - 45) * 0.9;
  let i = score < 14 ? 0 : score < 33 ? 1 : score < 52 ? 2 : score < 68 ? 3 : 4;
  let capped = false;
  if (fit === 'oversized') { if (i < 4) i += 1; else capped = true; }
  return { size: SIZES[i], index: i, capped };
}

function renderSizeGuide(root, onUse) {
  const fmt = v => String(v).replace('.', ',');
  const table = (rows) => `
    <div class="sg-table-wrap"><table class="sg-table">
      <thead><tr><th scope="col">cm</th>${SIZES.map(s => `<th scope="col">${s}</th>`).join('')}</tr></thead>
      <tbody>${rows.map(r => `<tr><td>${r[0]}</td>${r.slice(1).map((v, i) => `<td data-i="${i}">${fmt(v)}</td>`).join('')}</tr>`).join('')}</tbody>
    </table></div>`;
  root.innerHTML = `
    <div class="sg-tabs" role="tablist" aria-label="Garment">
      <button type="button" role="tab" aria-selected="true" aria-controls="sg-hoodie" id="tab-hoodie">Zip hoodie</button>
      <button type="button" role="tab" aria-selected="false" aria-controls="sg-pants" id="tab-pants">Pants</button>
    </div>
    <div id="sg-hoodie" role="tabpanel" aria-labelledby="tab-hoodie">${table(SIZE_CHART.hoodie)}</div>
    <div id="sg-pants" role="tabpanel" aria-labelledby="tab-pants" hidden>${table(SIZE_CHART.pants)}</div>
    <p class="sg-note">Measured flat, in cm. Boxy, cropped hoodie and wide-leg pants: true to size gives the intended fit.</p>
    <div class="sg-models">
      <span>Model (m) is <b>183 cm / 74 kg</b> and wears <b>M</b>.</span>
      <span>Model (f) is <b>168 cm / 56 kg</b> and wears <b>S</b>.</span>
    </div>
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

  // Tabs
  const tabs = $$('[role="tab"]', root);
  tabs.forEach(t => t.addEventListener('click', () => {
    tabs.forEach(x => { x.setAttribute('aria-selected', String(x === t)); $('#' + x.getAttribute('aria-controls'), root).hidden = x !== t; });
  }));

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
    const r = recommendSize(h, w, fit);
    current = r.size;
    $('[data-calc-size]', root).textContent = r.size;
    $('[data-calc-text]', root).innerHTML = r.capped
      ? `<b>XL</b> is our largest size. With the boxy cut it already sits roomy, so you get the oversized look.`
      : `For <b>${h} cm / ${w} kg</b> we recommend <b>${r.size}</b> for a ${fit} fit.${fit === 'oversized' ? ' One size up from your regular.' : ''}`;
    $('[data-calc-result]', root).hidden = false;
    $$('td[data-i]', root).forEach(td => td.classList.toggle('is-hit', Number(td.dataset.i) === r.index));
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
  const preview = $('[data-preview]');
  const names = { black: 'Black', navy: 'Navy', burgundy: 'Burgundy', grey: 'Grey' };
  const pieces = {
    set: ['Set', 'Zip hoodie + pants. Beanie free with every set.'],
    hoodie: ['Hoodie', 'Boxy, cropped zip hoodie. 380 gsm.'],
    pants: ['Pants', 'Wide-leg pants. 380 gsm.'],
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
    buildClover($('[data-clover-pop]', s));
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
      name,
      email,
      piece: form.piece.value,
      colorway: form.colorway.value,
      size,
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
