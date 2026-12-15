/* FIVR. — Drop 01 · Vorbestellung · app.js
   Seiten (Hash): #/ Start · #/tracksuit · #/p/hoodie-black · #/p/pants-navy
                  #/lookbook · #/story · #/reserve */
/* ===== Einstellungen ===== */
const OPEN_DATE = '2026-12-12T18:00:00+01:00';   // Vorbestellung offen ab (Berlin)
const SHOP_DATE = '2027-01-05T18:00:00+01:00';   // Shop-Start
const TEASER_URL = '../';                         // vor OPEN_DATE ohne Zugang dorthin
const MAX_ITEMS = 3;                              // höchstens 3 verschiedene Teile
// Brevo-Formular „Vorbestellung“ (Liste #4). Mehrere Teile mit " | " zusammengefasst.
const FORM_ENDPOINT = 'https://ed8cd1ec.sibforms.com/serve/MUIFAC_nMt3DPrkuySYKO8yNerrSBkRn0d1TG7Ab6rR3kA6hlOfQIpCSHUxA9RWzAE9MyXbP2vhAjVfv0cOHzZmBJHdCwgLQiviJEHHvW1M6hZqTMRYCcPCSsU3OhbNAEqceHRixc0UXK6DZI_jvDxEGsUxHxkgPQtAhWUUfT4ZYmV1EnrK1ssW5BQ3MVYvF5CBtZtekkgxQOSAUvA==';
const BREVO_FELDER = { email: 'EMAIL', name: 'VORNAME', teil: 'TEIL', farbe: 'FARBE', size: 'GROESSE', marketing: 'MARKETING', account: 'KONTO' };
// Geschätzter Preis für die Bestätigungs-Mail. Erst auf true setzen, wenn das Brevo-Formular „Vorbestellung“ das Feld SUMME hat.
const SUMME_SENDEN = false;
if (SUMME_SENDEN) BREVO_FELDER.summe = 'SUMME';
const VORSCHAU = /\/intern\//.test(location.pathname);   // interne Vorschau: nichts senden
// Größenrechner (abgestimmt: 175 cm / 60 kg = S)
const FIT = { chestEase: 22, hipEase: 4, waistStretch: 1.3 };
function estimateBody(h, w) { const bmi = w / ((h / 100) ** 2), d = h - 175; return { chest: 52 + 1.9 * bmi + 0.15 * d, waist: 18 + 2.9 * bmi + 0.25 * d, hip: 60 + 1.6 * bmi + 0.1 * d }; }

// ---- Zugang vor dem Start (Passwort auf Coming soon setzt fivr_zugang) ----
(function gate() {
  if (VORSCHAU || Date.now() >= new Date(OPEN_DATE).getTime()) return;
  let ok = false;
  try { ok = localStorage.getItem('fivr_zugang') === '1'; } catch (e) { /* privat */ }
  if (!ok) location.replace(TEASER_URL);
})();

(function () {
  'use strict';
  const T = window.FIVR_TEXTE, B = window.FIVR_BILDER;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const COLORS = ['black', 'navy', 'burgundy', 'grey'];
  const SIZES = ['S', 'M', 'L', 'XL'];
  const ONE = 'One size';
  const get = (path) => path.split('.').reduce((o, k) => (o == null ? o : o[k]), T);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const eur = (s) => s + ' €';
  const num = (s) => parseFloat(String(s).replace(',', '.'));
  const fmt = (n) => n.toFixed(2).replace('.', ',') + ' €';
  const priceOf = (type) => T.preise[type];
  const cname = (c) => T.farben[c].name;
  const short = (c) => cname(c).split(' ').pop();               // „Midnight Navy“ -> „Navy“
  const TITLE = 'FIVR. — Seductive Success · Drop 01';
  const SHOP_TXT = new Date(SHOP_DATE).toLocaleString('de-DE', { timeZone: 'Europe/Berlin', day: '2-digit', month: '2-digit', year: 'numeric' }) + ', 18:00';

  /* ===== Bilder ===== */
  const srcset = (base) => `${base}-800.webp 800w, ${base}-1600.webp 1600w`;
  const imgAttrs = (base, sizes) => `src="${base}-800.webp" srcset="${srcset(base)}" sizes="${sizes || '100vw'}"`;
  function setImg(img, base, sizes) { img.srcset = srcset(base); img.sizes = sizes || '100vw'; img.src = `${base}-800.webp`; }

  /* ===== Texte ===== */
  function applyTexts(root = document) {
    $$('[data-t]', root).forEach((el) => { const v = get(el.dataset.t); if (typeof v === 'string') el.textContent = v.replace('{set}', eur(T.preise.set)); });
    $$('[data-t-aria]', root).forEach((el) => { const v = get(el.dataset.tAria); if (v) el.setAttribute('aria-label', v); });
  }
  applyTexts();

  setImg($('#hero-img'), B.hero, '(min-width: 900px) 54vw, 100vw');
  $('#hero-img').alt = 'Five people in FIVR. Heavyweight Tracksuits in Grey, Navy and Burgundy in front of a roller shutter';

  /* ===== Startbildschirm (Logo, Shop / View Drop 01) mit Slide-Übergang ===== */
  (function splash() {
    const el = $('#splash'), root = document.documentElement;
    const startHero = () => requestAnimationFrame(() => $('.hero').classList.add('go'));
    if (location.hash && location.hash !== '#/') { startHero(); return; }
    $$('.splash-bg', el).forEach((img) => setImg(img, B.splash || B.hero, '100vw'));
    el.hidden = false; root.classList.add('splash-on');
    let done = false;
    function enter(shop) {
      if (done) return; done = true;
      if (RM) { el.hidden = true; root.classList.remove('splash-on'); startHero(); if (shop) location.hash = '#/tracksuit'; return; }
      root.classList.add('splash-out');
      setTimeout(startHero, 450);
      setTimeout(() => {
        el.hidden = true; root.classList.remove('splash-on', 'splash-out');
        if (shop) location.hash = '#/tracksuit';
      }, 1250);
    }
    $$('[data-enter]', el).forEach((b) => b.addEventListener('click', (e) => { e.preventDefault(); enter(b.getAttribute('href') === '#/tracksuit'); }));
    addEventListener('keydown', (e) => { if (e.key === 'Enter' && !done && !el.contains(document.activeElement)) enter(false); });
  })();

  /* ===== Countdown ===== */
  (function countdown() {
    const open = new Date(OPEN_DATE).getTime(), shop = new Date(SHOP_DATE).getTime();
    const lab = $('#cd-label'), tim = $('#cd-time');
    const p = (n) => String(n).padStart(2, '0');
    function tick() {
      const now = Date.now();
      let target, label;
      if (now < shop) { target = shop; label = T.bar.live; }   // Timer immer bis zum Shop-Start (Drop 01)
      else { lab.textContent = T.bar.offen; tim.textContent = ''; $('#splash-cd-label').textContent = T.bar.offen; $('#splash-cd').textContent = ''; return; }
      let s = Math.max(0, Math.floor((target - now) / 1000));
      const d = Math.floor(s / 86400); s -= d * 86400;
      const h = Math.floor(s / 3600); s -= h * 3600;
      const m = Math.floor(s / 60); s -= m * 60;
      if (lab.textContent !== label) lab.textContent = label;
      tim.textContent = `${d}d ${p(h)}h ${p(m)}m ${p(s)}s`;
      $('#splash-cd-label').textContent = label; $('#splash-cd').textContent = tim.textContent;
      $$('[data-cd-shop]').forEach((el) => { el.textContent = tim.textContent; });
    }
    tick(); setInterval(tick, 1000);
  })();

  let lastView = null;
  /* ===== Logo im Kopf: dreht mit dem Scrollen, ein Blatt weiter bei jedem Seitenwechsel ===== */
  const brandClovers = $$('.brand-clover');   // Vorderseite, Rückseite und Tiefe des 3D-Logos
  let turns = 0, tilt = 0, rotQueued = false;
  function setRot() {
    rotQueued = false;
    if (RM) return;
    brandClovers.forEach((b) => { b.style.transform = `rotate(${turns}deg)`; });
    const sr = $('.story-rot');
    if (sr && lastView === 'story') sr.style.setProperty('--tilt', tilt + 'deg');
  }
  const queueRot = () => { if (!rotQueued) { rotQueued = true; requestAnimationFrame(setRot); } };
  function logoTurn(deg, pop) {
    turns += deg; queueRot();
    if (pop && !RM) brandClovers.forEach((b) => { b.classList.remove('pop'); void b.getBoundingClientRect(); b.classList.add('pop'); });
  }

  /* ===== Endlos-Animationen anhalten, wenn nicht im Bild (spart Akku, kein Ruckeln) ===== */
  const loopIO = new IntersectionObserver((es) => es.forEach((e) => e.target.classList.toggle('is-off', !e.isIntersecting)));
  $$('.hero-mark, .story-ring, .g-badge').forEach((el) => loopIO.observe(el));

  /* ===== Navigation dunkel beim Scrollen ===== */
  new IntersectionObserver(([e]) => $('#head').classList.toggle('scrolled', !e.isIntersecting)).observe($('#top-sentinel'));

  /* ===== Einblenden / Hochzählen ===== */
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      const t = e.target;
      t.classList.add('in');
      (proxyOf.get(t) || []).forEach((m) => m.classList.add('in'));
      if (t.dataset.count) countUp(t);
      io.unobserve(t);
    });
  }, { rootMargin: '0px 0px -6% 0px', threshold: 0.1 });
  const proxyOf = new WeakMap();   // clip-path-Elemente: Eltern beobachten
  function observe(root = document) {
    $$('.rv, .mask, [data-count]', root).forEach((el) => {
      if (RM) { el.classList.add('in'); return; }
      if (el.classList.contains('in')) return;
      if (el.classList.contains('mask')) { const p = el.parentElement; proxyOf.set(p, (proxyOf.get(p) || []).concat(el)); io.observe(p); }
      else io.observe(el);
    });
  }
  function countUp(el) {
    if (RM) return;
    const to = +el.dataset.count, dur = 1600, t0 = performance.now();
    const step = (t) => { const k = Math.min(1, (t - t0) / dur); el.textContent = Math.round(to * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  }
  $$('.facts li').forEach((li, i) => li.style.setProperty('--d', i * 0.08 + 's'));

  /* ===== Hinweis unten ===== */
  let toastT;
  function toast(msg) { const t = $('#toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('show'), 2600); }

  /* ===== Tasche (nur im Speicher der Seite) ===== */
  let bag = [];
  const keyOf = (i) => `${i.type}|${i.color}|${i.size}`;
  function addToBag(item) {
    if (bag.some((b) => keyOf(b) === keyOf(item))) { toast(T.tracksuit.doppelt); return false; }
    if (bag.length >= MAX_ITEMS) { toast(T.tracksuit.voll); return false; }
    bag.push(item); renderBag(); logoTurn(360, true);
    const c = $('#bag-count'); c.classList.remove('bump'); void c.offsetWidth; c.classList.add('bump');
    return true;
  }
  function itemHTML(i) {
    const p = T.produkte[i.type];
    return `<li class="sel-item"><img src="${B[i.type][i.color]}-800.webp" alt="" loading="lazy" width="56" height="70">
      <div><b>${esc(p.kurz)}</b><small>${esc(cname(i.color))} · ${esc(i.size)}</small>${i.type === 'set' ? `<span class="bn">${esc(T.reserve.beanie)} · ${esc(cname(i.color))}</span>` : ''}</div>
      <div class="sel-right"><span class="price">${eur(priceOf(i.type))}</span><button type="button" class="rm" data-rm="${esc(keyOf(i))}" aria-label="${esc(T.reserve.entfernen + ': ' + p.kurz + ', ' + cname(i.color) + ', ' + i.size)}">${esc(T.reserve.entfernen)}</button></div></li>`;
  }
  function totalHTML() {
    if (!bag.length) return '';
    return `<span>${esc(T.reserve.summe)}</span><b>${fmt(bag.reduce((a, i) => a + num(priceOf(i.type)), 0))}</b>`;
  }
  function renderBag() {
    $('#bag-count').textContent = bag.length; $('#menu-count').textContent = bag.length;
    const html = bag.map(itemHTML).join('');
    $('#bag-list').innerHTML = html || `<li class="sel-empty">${esc(T.bag.leer)}</li>`;
    $('#rs-list').innerHTML = html || `<li class="sel-empty">${esc(T.reserve.leer)}</li>`;
    $('#bag-total').innerHTML = totalHTML();
    $('#rs-total').innerHTML = totalHTML();
    $$('#bag-list .sel-item').forEach((li, k) => li.style.setProperty('--k', k));
    $('#bag-go').hidden = !bag.length;
    $('#rs-empty-cta').hidden = !!bag.length;
  }
  document.addEventListener('click', (e) => { const b = e.target.closest('[data-rm]'); if (b) { bag = bag.filter((x) => keyOf(x) !== b.dataset.rm); renderBag(); } });

  /* ===== Galerie-Ansichten je Produkt ===== */
  // Reihenfolge der Bilder in der Galerie (Schlüssel aus bilder.js). Jede Farbe hat dieselben Schlüssel,
  // dadurch bleibt beim Farbwechsel jedes Bild an seiner Stelle.
  // Ansicht „Product“: Set vorne/hinten, dann die Einzelteile vorne/hinten, am Ende die Beanie.
  const VIEWS = {
    set: ['set', 'setHinten', 'hoodie', 'hoodieHinten', 'pants', 'pantsHinten', 'beanie'],
    hoodie: ['hoodie', 'hoodieHinten', 'set', 'setHinten'],
    pants: ['pants', 'pantsHinten', 'set', 'setHinten'],
  };
  // Ansicht „Model“: Frau vorne/hinten, dann Mann vorne/hinten – einfach durchwischen.
  const MODEL_VIEWS = ['modelFrau', 'modelFrauHinten', 'modelMann', 'modelMannHinten'];
  // Produktfotos gibt es in zwei Studios: dunkel (Beton) und hell (weiß). Umschalter Dark / Light oben auf dem Bild.
  let studio = 'dunkel';
  const srcOf = (v, c) => (studio === 'hell' && B.hell && B.hell[v] ? B.hell[v][c] : B[v][c]);
  const configs = [];
  function setStudio(s) {
    if (s === studio) return;
    studio = s;
    $$('.g-studio button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.studio === s));
    $$('.gallery').forEach((g) => g.classList.toggle('is-hell', s === 'hell'));
    configs.forEach((r) => r._refresh && r._refresh());
  }
  document.addEventListener('click', (e) => { const b = e.target.closest('.g-studio button'); if (b) { e.stopPropagation(); setStudio(b.dataset.studio); } });
  const altFor = (type, color, v) => {
    const c = cname(color);
    const model = `Model wearing the tracksuit in ${c}`, back = `Back of the ${c} hoodie with the five leaf clover`;
    return ({ set: `${T.produkte.set.name} in ${c}: zip hoodie and wide-leg pants`, setBeanie: `${T.produkte.set.name} in ${c} with the clover beanie`,
      hoodie: `Zip Hoodie in ${c}, front`, hoodieHinten: `Zip Hoodie in ${c}, back with the five leaf clover`,
      pants: `Wide-Leg Pants in ${c}, front`, pantsHinten: `Wide-Leg Pants in ${c}, back`, beanie: `Clover Beanie in ${c}`,
      setHinten: `${T.produkte.set.name} in ${c}, back`,
      modelFrau: `Female model wearing the tracksuit in ${c}, front`, modelFrauHinten: `Female model wearing the tracksuit in ${c}, back`,
      modelMann: `Male model wearing the tracksuit in ${c}, front`, modelMannHinten: `Male model wearing the tracksuit in ${c}, back`, model, ruecken: back })[v];
  };

  /* ===== Konfigurator (Tracksuit + Produktseiten) ===== */
  function buildConfigurator(root, type, opts) {
    const st = opts.state;
    const p = T.produkte[type];
    const isSet = type === 'set', isBeanie = type === 'beanie';
    if (isBeanie) st.size = ONE;
    let mode = 'produkt';
    let views = VIEWS[type];
    const slideHtml = (v, i) => `<button type="button" class="g-slide" data-i="${i}" aria-label="${esc(T.tracksuit.zoom)}: ${esc(altFor(type, st.color, v))}"><img ${imgAttrs(srcOf(v, st.color), SZ)} alt="${esc(altFor(type, st.color, v))}" ${i === 0 ? (opts.eager ? 'fetchpriority="high"' : '') : 'fetchpriority="low"'} decoding="async" width="1600" height="2400"></button>`;
    const SZ = '(min-width: 960px) 52vw, 100vw';
    const Tag = opts.h1 ? 'h1' : 'h2';
    root.innerHTML = `
      <div class="gallery${studio === 'hell' ? ' is-hell' : ''}">
        <span class="g-badge mono" aria-hidden="true"><i></i>${esc(T.tracksuit.badge)}</span>
        <div class="g-switch g-studio mono" role="group" aria-label="Studio"><button type="button" data-studio="dunkel" aria-pressed="${studio === 'dunkel'}">Dark</button><button type="button" data-studio="hell" aria-pressed="${studio === 'hell'}">Light</button></div>
        <div class="g-track" tabindex="0" aria-roledescription="carousel" aria-label="${esc(p.name)}">${views.map(slideHtml).join('')}</div>
        <div class="g-arrows"><button type="button" class="g-arrow" data-dir="-1" aria-label="${esc(T.tracksuit.prev)}">←</button><button type="button" class="g-arrow" data-dir="1" aria-label="${esc(T.tracksuit.next)}">→</button></div>
        <div class="g-dots" aria-hidden="true">${views.map((v, i) => `<i class="${i === 0 ? 'on' : ''}"></i>`).join('')}</div>
        <div class="g-switch g-mode mono" role="group" aria-label="View"><button type="button" data-mode="produkt" aria-pressed="true">Product</button><button type="button" data-mode="model" aria-pressed="false">Model</button></div>
      </div>
      <div class="c-info">
        <div class="c-pick">
          <div class="pick-row">
            <div class="swatches" role="radiogroup" aria-label="${esc(T.tracksuit.farbe)}">
              ${COLORS.map((c) => `<button type="button" class="swatch" role="radio" aria-checked="${c === st.color}" data-c="${c}" style="--c:${T.farben[c].hex}" aria-label="${esc(cname(c))}"><i></i></button>`).join('')}
            </div>
            <span class="opt-val mono" aria-hidden="true"><span>${esc(cname(st.color))}</span></span>
          </div>
          ${isBeanie ? `<div class="pick-row"><span class="mono muted">${esc(T.tracksuit.groesse)}</span><span class="mono">${esc(T.tracksuit.onesize)}</span></div>` : `
          <div class="pick-row">
            <div class="sizes" role="radiogroup" aria-label="${esc(T.tracksuit.groesse)}">
              ${SIZES.map((s) => `<button type="button" class="size" role="radio" aria-checked="${s === st.size}" data-s="${s}">${s}</button>`).join('')}
            </div>
            <button type="button" class="fit-btn" data-open="dlg-size" aria-label="${esc(T.tracksuit.fit)}" title="${esc(T.tracksuit.fit)}"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2.5" y="8" width="19" height="8" rx="1"/><path class="ticks" d="M6 8v3.2M9 8v2M12 8v3.2M15 8v2M18 8v3.2"/></svg></button>
          </div>
          <p class="pick-msg" aria-live="polite"></p>
          ${T.tracksuit.modelInfo ? `<p class="model-info mono">${esc(T.tracksuit.modelInfo)}</p>` : ''}`}
        </div>
        <div class="rv c-head">
          <p class="mono kicker">${esc(isSet ? T.tracksuit.kicker : T.hero.kicker)}</p>
          <${Tag} class="display c-title">${esc(p.name).replace(/(\S+-\S+)/g, '<span class="nw">$1</span>')}</${Tag}>
          <p class="c-sub">${esc(p.sub)}</p>
        </div>
        <div class="price-row rv c-price"><span class="price">${eur(priceOf(type))}${isSet ? '<sup class="star">*</sup>' : ''}</span>${isSet ? `<span class="price-reg"><span class="mono">from launch</span> ${eur(T.preise.setRegulaer)}</span>` : ''}</div>
        <p class="tax rv c-tax" lang="de">${esc(T.allgemein.steuer)}</p>
        <ul class="c-notes rv">
          ${isSet ? `<li class="c-beanie-line"><img class="bn-img" src="${B.beanieFrei[st.color]}" alt="" width="56" height="44"><span class="bn-txt">${esc(T.tracksuit.beanie)} · ${esc(cname(st.color))}</span></li>` : ''}
          <li><i aria-hidden="true"></i><span>${esc(T.tracksuit.nurReservierung)} · ${esc(T.tracksuit.badge.split('·').pop().trim())}</span></li>
        </ul>
        ${isSet ? `<p class="c-fine mono rv">* Drop 01 price · save ${fmt(num(T.preise.setRegulaer) - num(T.preise.set))} · regular from shop launch</p>` : ''}
        <div class="rv cta-wrap c-cta">
          <button type="button" class="btn btn-light btn-block reserve-btn"><span>${esc(T.tracksuit.cta)}</span><span class="arrow" aria-hidden="true">→</span></button>
          <p class="cta-note">${esc(T.tracksuit.note)}</p>
        </div>
        ${opts.facts ? `<details class="facts-acc rv" open><summary class="mono">${esc(T.pdp.details)}</summary><ul>${p.fakten.map((f) => `<li>${esc(f)}</li>`).join('')}</ul></details>` : ''}
      </div>`;

    const track = $('.g-track', root);
    let dots = $$('.g-dots i', root);
    let idx = 0;
    const go = (i) => { i = Math.max(0, Math.min(views.length - 1, i)); track.scrollTo({ left: i * track.clientWidth, behavior: RM ? 'auto' : 'smooth' }); };
    track.addEventListener('scroll', () => {
      const i = Math.round(track.scrollLeft / track.clientWidth);
      if (i !== idx) { idx = i; dots.forEach((d, k) => d.classList.toggle('on', k === i)); }
    }, { passive: true });
    track.addEventListener('keydown', (e) => { if (e.key === 'ArrowRight') go(idx + 1); if (e.key === 'ArrowLeft') go(idx - 1); });
    $$('.g-arrow', root).forEach((b) => b.addEventListener('click', () => go(idx + +b.dataset.dir)));
    track.addEventListener('click', (e) => {
      const s = e.target.closest('.g-slide'); if (!s) return;
      const img = $('img', s);
      $('#lb-img').src = (img.currentSrc || img.src).replace('-800.webp', '-1600.webp'); $('#lb-img').alt = img.alt;
      openDlg('dlg-lightbox');
    });
    // Ansicht wechseln: Product <-> Model, bei Model Frau <-> Mann. Baut die Bilder neu und springt zum ersten.
    function rebuild() {
      views = mode === 'model' ? MODEL_VIEWS : VIEWS[type];
      track.innerHTML = views.map(slideHtml).join('');
      $('.g-dots', root).innerHTML = views.map((v, i) => `<i class="${i === 0 ? 'on' : ''}"></i>`).join('');
      dots = $$('.g-dots i', root); idx = 0; track.scrollLeft = 0;
      $('.g-studio', root).hidden = mode === 'model';
    }
    $('.g-mode', root).addEventListener('click', (e) => {
      const b = e.target.closest('button'); if (!b || b.dataset.mode === mode) return;
      mode = b.dataset.mode; $$('.g-mode button', root).forEach((x) => x.setAttribute('aria-pressed', x === b)); rebuild();
    });

    // Bilder der Galerie neu setzen (Farbwechsel oder Studio hell/dunkel).
    // Jede Ansicht behält genau EIN <img>. Das neue Bild wird erst vorgeladen und dann eingeblendet;
    // schnelle Klicks hintereinander können sich so nicht mehr gegenseitig die Bilder löschen.
    function refreshSlides() {
      const c = st.color;
      $$('.g-slide', root).forEach((s, i) => {
        const img = $('img', s), base = srcOf(views[i], c), alt = altFor(type, c, views[i]);
        s.setAttribute('aria-label', T.tracksuit.zoom + ': ' + alt);
        const tok = (s._tok || 0) + 1; s._tok = tok;
        if (img.getAttribute('src') === `${base}-800.webp`) { img.classList.remove('fade'); return; }
        const pre = new Image(); pre.sizes = SZ; pre.srcset = srcset(base); pre.src = `${base}-800.webp`;
        // Sofort tauschen, sobald das Bild da ist (kein Aus- und Einblenden mehr, das machte Dark/Light träge).
        const apply = () => {
          if (s._tok !== tok) return;
          setImg(img, base, SZ); img.alt = alt; img.classList.remove('fade');
        };
        if (pre.complete && pre.naturalWidth) { apply(); return; }
        (pre.decode ? pre.decode() : Promise.reject()).then(apply, () => { if (pre.complete) apply(); else { pre.onload = apply; pre.onerror = apply; } });
        setTimeout(() => { if (s._tok === tok) img.classList.remove('fade'); }, 2500);   // Sicherheitsnetz: nie unsichtbar hängen bleiben
      });
    }
    root._refresh = refreshSlides; configs.push(root);

    function setColor(c) {
      if (c === st.color) return;
      st.color = c;
      $$('.swatch', root).forEach((b) => b.setAttribute('aria-checked', b.dataset.c === c));
      refreshSlides();
      const val = $('.opt-val', root), nx = document.createElement('span');
      nx.textContent = cname(c); val.replaceChildren(nx);
      if (isSet) { $('.bn-txt', root).textContent = T.tracksuit.beanie + ' · ' + cname(c); $('.bn-img', root).src = B.beanieFrei[c]; }
      if (opts.onColor) opts.onColor(c);
    }
    function setSize(s) {
      st.size = s;
      $$('.size', root).forEach((b) => b.setAttribute('aria-checked', b.dataset.s === s));
      const pm = $('.pick-msg', root); if (pm) pm.textContent = '';
    }
    $$('.swatch', root).forEach((b) => b.addEventListener('click', () => setColor(b.dataset.c)));
    $$('.size', root).forEach((b) => b.addEventListener('click', () => setSize(b.dataset.s)));
    $$('[role=radiogroup]', root).forEach(radioKeys);
    $('.reserve-btn', root).addEventListener('click', () => {
      if (!st.size) {
        $('.pick-msg', root).textContent = T.tracksuit.pick;
        const sz = $('.sizes', root); sz.classList.remove('shake'); void sz.offsetWidth; sz.classList.add('shake');
        $('.size', root).focus({ preventScroll: true });
        return;
      }
      if (addToBag({ type, color: st.color, size: st.size })) { toast(T.tracksuit.added); openDlg('dlg-bag'); }
    });
    observe(root);
    return { setColor, setSize, root, type };
  }
  function radioKeys(group) {
    group.addEventListener('keydown', (e) => {
      const btns = $$('[role=radio]', group), i = btns.indexOf(document.activeElement);
      if (i < 0) return;
      let n = null;
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') n = (i + 1) % btns.length;
      if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') n = (i - 1 + btns.length) % btns.length;
      if (n !== null) { e.preventDefault(); btns[n].focus(); btns[n].click(); }
    });
  }

  const tsState = { color: 'black', size: null };
  const ts = buildConfigurator($('#ts-config'), 'set', { state: tsState });

  /* Bilder der anderen Farben und Ansichten im Hintergrund vorladen, damit Farbwechsel und Wischen sofort klappen */
  (function preload() {
    // Zuerst die helle Studio-Version der aktuellen Farbe (damit Dark/Light sofort wechselt), dann alles andere.
    const done = new Set(), q = [];
    const add = (s) => { if (s && !done.has(s)) { done.add(s); q.push(s); } };
    const hell = (v, c) => B.hell && B.hell[v] && B.hell[v][c];
    VIEWS.set.forEach((v) => add(hell(v, tsState.color)));
    COLORS.forEach((c) => Object.values(VIEWS).forEach((vs) => vs.forEach((v) => { add(B[v][c]); add(hell(v, c)); })));
    const next = () => {
      const s = q.shift(); if (!s) return;
      const im = new Image(); im.decoding = 'async'; im.sizes = '(min-width: 960px) 52vw, 100vw';
      im.srcset = `${s}-800.webp 800w, ${s}-1600.webp 1600w`;
      const go = () => (window.requestIdleCallback ? requestIdleCallback(next, { timeout: 1500 }) : setTimeout(next, 120));
      im.onload = go; im.onerror = go;
    };
    addEventListener('load', () => setTimeout(() => { for (let i = 0; i < 3; i++) next(); }, 800));
  })();

  /* ===== Startseite: Einzelteile ===== */
  const PIECES = [['hoodie', B.schwebendFarbe || 'burgundy'], ['pants', B.schwebendFarbe || 'burgundy']];   // beide in derselben Farbe; Beanie nur gratis zum Set
  $('#piece-row').innerHTML = PIECES.map(([t, c], i) => `
    <li><a class="piece" href="#/p/${t}-${c}">
      <div class="piece-media${B.schwebend && B.schwebend[t] ? ' is-cut' : ''}" style="--d:${i * 0.6}s"><img ${imgAttrs(B.schwebend && B.schwebend[t] ? B.schwebend[t][c] : B[t][c], '(min-width: 900px) 30vw, 76vw')} alt="${esc(T.produkte[t].name)} in ${esc(cname(c))}" loading="lazy" decoding="async" width="1200" height="1500"></div>
      <div class="piece-meta"><h3 class="display">${esc(T.produkte[t].kurz)}</h3><span class="price">${eur(priceOf(t))}</span></div>
      <div class="piece-sub"><span class="dots">${COLORS.map((x) => `<i style="--c:${T.farben[x].hex}"></i>`).join('')}</span><span class="mono go">${esc(T.pieces.ansehen)} →</span></div>
    </a></li>`).join('');

  /* ===== Lookbook ===== */
  const LOOK = B.lookbook || [];
  const lookAlt = (it) => `FIVR. Drop 01 lookbook: ${it.text}`;
  $('#look-strip').innerHTML = LOOK.slice(0, 6).map((it, i) => `
    <li><a class="strip-item" href="#/lookbook"><div class="mask" style="--d:${i * 0.08}s"><img ${imgAttrs(it.bild, '(min-width: 900px) 22vw, 64vw')} alt="${esc(lookAlt(it))}" loading="lazy" decoding="async"></div><span class="mono">${esc(it.text)}</span></a></li>`).join('');
  $('#look-grid').innerHTML = LOOK.map((it, i) => `
    <li class="lg-item lg-${i % 6}"><button type="button" class="lg-btn" data-zoom="${esc(it.bild)}" aria-label="${esc(T.tracksuit.zoom)}: ${esc(it.text)}"><div class="mask"><img ${imgAttrs(it.bild, '(min-width: 900px) 40vw, 100vw')} alt="${esc(lookAlt(it))}" loading="lazy" decoding="async"></div></button><span class="mono">${esc(it.text)}</span></li>`).join('');
  document.addEventListener('click', (e) => {
    const z = e.target.closest('[data-zoom]'); if (!z) return;
    $('#lb-img').src = z.dataset.zoom + '-1600.webp'; $('#lb-img').alt = $('img', z).alt; openDlg('dlg-lightbox');
  });

  /* ===== Story + Made different ===== */
  const DETAIL_ALT = {
    kleeblatt: 'Close-up of the black five leaf clover with embroidered outline on the burgundy hoodie',
    saum: 'Seductive Success embroidered in black above the ribbed hem of the burgundy hoodie',
    logo: 'FIVR. embroidered in black on the chest of the burgundy zip hoodie',
    hose: 'Burgundy wide-leg pants with drawstring, FIVR. embroidery and black clover on the leg',
  };
  const capKeys = ['d1', 'd2', 'd3', 'd4'];
  $('#details').innerHTML = Object.entries(B.details).map(([k, src], i) => `
    <figure><div class="d-media mask" style="--d:${i * 0.1}s"><img ${imgAttrs(src, '(min-width: 900px) 33vw, 100vw')} alt="${esc(DETAIL_ALT[k] || '')}" loading="lazy" decoding="async"></div>
    <figcaption class="mono">${esc(T.made[capKeys[i]] || '')}</figcaption></figure>`).join('');
  const story = (function () {
    const svg = $('.story-clover'), leaves = $$('.sleaf', svg), word = $('#story-word'), wrap = $('#leaf-btns');
    const names = T.story.blaetter;
    wrap.innerHTML = names.map((n, i) => `<button type="button" class="leaf-btn${i === 4 ? ' g' : ''}" aria-pressed="false" data-i="${i}">${esc(n)}</button>`).join('');
    const btns = $$('.leaf-btn', wrap);
    const ring = $('#ring-text');
    ring.innerHTML = names.map((n, i) => `<tspan data-w="${i}"${i === 4 ? ' class="g"' : ''}>${esc(n)}</tspan> · `).join('');
    ring.setAttribute('textLength', '548'); ring.setAttribute('lengthAdjust', 'spacing');
    const words = $$('tspan', ring);
    const stage = $('#story-stage');
    stage.addEventListener('pointermove', (e) => { if (e.pointerType !== 'mouse') return; const r = stage.getBoundingClientRect(); tilt = ((e.clientX - r.left) / r.width - 0.5) * 26; queueRot(); });
    stage.addEventListener('pointerleave', () => { tilt = 0; queueRot(); });
    function pick(i) {
      words.forEach((w, k) => w.classList.toggle('on', k === i));
      leaves.forEach((l, k) => { l.classList.add('on'); l.classList.toggle('active', k === i); });
      svg.classList.add('focus');
      btns.forEach((b, k) => b.setAttribute('aria-pressed', k === i));
      word.textContent = names[i]; word.classList.toggle('gold', i === 4); word.classList.remove('mono');
    }
    leaves.forEach((l, i) => {
      l.setAttribute('tabindex', '0'); l.setAttribute('role', 'button'); l.setAttribute('aria-label', names[i]);
      l.addEventListener('click', () => pick(i));
      l.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(i); } });
    });
    btns.forEach((b, i) => b.addEventListener('click', () => pick(i)));
    let timers = [];
    return {
      play() {   // beim Öffnen der Seite: Blätter füllen sich nacheinander
        timers.forEach(clearTimeout); timers = [];
        svg.classList.remove('focus'); btns.forEach((b) => b.setAttribute('aria-pressed', 'false'));
        leaves.forEach((l) => l.classList.remove('on', 'active')); words.forEach((w) => w.classList.remove('on'));
        word.textContent = T.story.hint; word.classList.add('mono'); word.classList.remove('gold');
        if (!RM) {   // Blätter fliegen von außen herein und setzen sich zusammen
          svg.classList.add('assemble'); void svg.getBoundingClientRect();
          requestAnimationFrame(() => requestAnimationFrame(() => svg.classList.remove('assemble')));
        }
        leaves.forEach((l, i) => timers.push(setTimeout(() => { l.classList.add('on'); words[i].classList.add('on'); setTimeout(() => words[i].classList.remove('on'), 700); }, RM ? 0 : 1100 + i * 320)));
      },
    };
  })();

  /* ===== Dialoge ===== */
  function openDlg(id) {
    const d = document.getElementById(id); if (!d) return;
    $$('dialog[open]').forEach((o) => { if (o !== d && o.id !== 'dlg-lightbox') o.close(); });
    if (!d.open) d.showModal();
  }
  function closeDlg(d) {
    if (!d || !d.open) return;
    if (RM || !d.classList.contains('drawer')) { d.close(); return; }
    d.classList.add('closing');
    setTimeout(() => { d.classList.remove('closing'); d.close(); }, 360);
  }
  document.addEventListener('click', (e) => {
    const o = e.target.closest('[data-open]');
    if (o) { e.preventDefault(); openDlg(o.dataset.open); return; }
    const c = e.target.closest('[data-close]');
    if (c) { closeDlg(c.closest('dialog')); }
  });
  $$('dialog').forEach((d) => {
    d.addEventListener('click', (e) => { if (e.target === d) closeDlg(d); });
    d.addEventListener('cancel', (e) => { if (d.classList.contains('drawer') && !RM) { e.preventDefault(); closeDlg(d); } });
    d.addEventListener('close', () => { if (d.id === 'dlg-lightbox') $('#lb-img').removeAttribute('src'); });
  });
  // Links in Menü und Tasche schließen den Dialog
  document.addEventListener('click', (e) => { const a = e.target.closest('dialog a[href^="#"]'); if (a) closeDlg(a.closest('dialog')); });

  // Größentabelle + Rechner
  const tbl = (kopf, werte) => `<thead><tr>${kopf.map((k) => `<th scope="col">${esc(k)}</th>`).join('')}</tr></thead><tbody>${werte.map((r) => `<tr>${r.map((v, i) => i ? `<td>${esc(v)}</td>` : `<th scope="row">${esc(v)}</th>`).join('')}</tr>`).join('')}</tbody>`;
  $('#tbl-hoodie').innerHTML = tbl(T.size.hoodieKopf, T.size.hoodieWerte);
  $('#tbl-pants').innerHTML = tbl(T.size.pantsKopf, T.size.pantsWerte);
  const CHART = T.size.hoodieWerte.map((r, i) => ({ chest: +r[1], waist: +T.size.pantsWerte[i][2], hip: +T.size.pantsWerte[i][3] }));
  function recommend(h, w) {
    if (!(h >= 140 && h <= 215 && w >= 40 && w <= 160)) return null;
    const b = estimateBody(h, w), last = CHART.length - 1;
    const first = (ok) => { const i = CHART.findIndex(ok); return i === -1 ? last : i; };
    const top = first((r) => r.chest * 2 >= b.chest + FIT.chestEase);
    const bottom = first((r) => r.hip * 2 >= b.hip + FIT.hipEase && r.waist * 2 * FIT.waistStretch >= b.waist);
    return SIZES[Math.max(top, bottom)];
  }
  const hEl = $('#s-h'), wEl = $('#s-w'), letter = $('#fit-letter'), scale = $('#fit-scale');
  let curLetter = $('span', letter).textContent;
  $$('#dlg-size .fit > *').forEach((el, k) => el.style.setProperty('--k', k));
  function updFit() {
    const h = +hEl.value, w = +wEl.value;
    $('#h-val').textContent = h; $('#w-val').textContent = w;
    [hEl, wEl].forEach((el) => el.style.setProperty('--p', ((el.value - el.min) / (el.max - el.min) * 100) + '%'));
    const r = recommend(h, w) || 'XL';
    if (r !== curLetter) {   // Größe gleitet nach oben raus, neue kommt von unten
      const cur = $('span:not(.leave)', letter), nx = document.createElement('span');
      nx.textContent = r;
      if (RM || !cur) letter.replaceChildren(nx);
      else { nx.className = 'enter'; letter.appendChild(nx); requestAnimationFrame(() => { cur.classList.add('leave'); nx.classList.remove('enter'); }); setTimeout(() => cur.remove(), 520); }
      curLetter = r;
    }
    scale.style.setProperty('--pos', SIZES.indexOf(r));
    $$('span', scale).forEach((s) => s.classList.toggle('on', s.textContent === r));
    $('#calc-size').textContent = r;
  }
  [hEl, wEl].forEach((el) => el.addEventListener('input', updFit));
  updFit();
  let sizeTarget = null;
  document.addEventListener('click', (e) => { const f = e.target.closest('.fit-btn, .fit-link'); if (f) sizeTarget = f.closest('#pdp-config') && pdpCtl ? pdpCtl : ts; }, true);
  $('#calc-use').addEventListener('click', () => {
    const s = curLetter;
    (sizeTarget || (lastView === 'product' && pdpCtl && pdpCtl.type !== 'beanie' ? pdpCtl : ts)).setSize(s);
    $('#dlg-size').close();
    toast(T.size.ergebnis + ' ' + s);
  });
  $('#ship-list').innerHTML = T.shipping.punkte.map(([a, b]) => `<div><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join('');
  $('#faq-list').innerHTML = T.faq.liste.map(([q, a]) => `<details class="faq-item"><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('');

  /* ===== Formular → Brevo ===== */
  (function form() {
    const f = $('#rs-form'), msg = $('#rs-msg'), btn = $('#rs-submit');
    const name = $('#f-name'), mail = $('#f-mail'), c1 = $('#c1'), c2 = $('#c2'), c3 = $('#c3');
    [name, mail, c1].forEach((el) => el.addEventListener('input', () => el.removeAttribute('aria-invalid')));
    f.addEventListener('submit', async (e) => {
      e.preventDefault();
      msg.textContent = '';
      let err = null, bad = null;
      if (!bag.length) err = T.reserve.fehlerTeil;
      else if (!name.value.trim()) { err = T.reserve.fehlerName; bad = name; }
      else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(mail.value.trim())) { err = T.reserve.fehlerMail; bad = mail; }
      else if (!c1.checked) { err = T.reserve.fehlerConsent; bad = c1; }
      if (err) { msg.textContent = err; if (bad) { bad.setAttribute('aria-invalid', 'true'); bad.focus(); } return; }
      if (f.WEBSITE.value) { showSuccess(); return; }   // Honeypot: nichts senden
      const data = {
        email: mail.value.trim(), name: name.value.trim(),
        teil: bag.map((i) => T.produkte[i.type].kurz).join(' | '),
        farbe: bag.map((i) => cname(i.color)).join(' | '),
        size: bag.map((i) => i.size).join(' | '),
        marketing: c2.checked, account: c3.checked,
        summe: fmt(bag.reduce((s, i) => s + num(priceOf(i.type)), 0)),
      };
      const label = $('span', btn), old = label.textContent;
      btn.disabled = true; label.textContent = T.reserve.senden;
      try {
        if (VORSCHAU || !FORM_ENDPOINT) {
          console.info('[FIVR.] Vorschau: nichts gesendet.', data);
          await new Promise((r) => setTimeout(r, 600));
        } else {
          const body = new FormData();
          Object.entries(BREVO_FELDER).forEach(([k, feld]) => { const v = data[k]; if (v === true) body.append(feld, '1'); else if (v !== false && v != null && v !== '') body.append(feld, String(v)); });
          body.append('email_address_check', ''); body.append('locale', 'de');
          const res = await fetch(FORM_ENDPOINT + (FORM_ENDPOINT.includes('?') ? '&' : '?') + 'isAjax=1', { method: 'POST', body });
          const out = await res.json().catch(() => ({}));
          if (!res.ok || out.success === false) throw new Error('Brevo ' + res.status);
        }
        showSuccess();
      } catch (x) {
        console.warn('[FIVR.]', x);
        msg.textContent = T.reserve.fehlerSenden;
      } finally { btn.disabled = false; label.textContent = old; }
    });
    function showSuccess() {
      bag = []; renderBag(); f.reset();
      $('#rs-form-wrap').hidden = true;
      const s = $('#rs-success'); s.hidden = false; s.focus({ preventScroll: true });
      scrollTo({ top: 0, behavior: RM ? 'auto' : 'smooth' });
    }
  })();

  /* ===== Seiten ===== */
  let pdpCtl = null;
  const pdpState = { color: 'black', size: null };
  function pdpMore(type, color) {
    const box = `<div class="set-box rv"><div><h2 class="display">${esc(T.pdp.set)}</h2><p>${esc(T.pdp.setText.replace('{set}', eur(T.preise.set)))}</p></div><a class="btn btn-ghost" href="#/tracksuit"><span>${esc(T.pdp.setCta)}</span><span class="arrow" aria-hidden="true">→</span></a></div>`;
    const looks = LOOK.filter((it) => it.text.toLowerCase().startsWith(short(color).toLowerCase())).slice(0, 3);
    const others = ['hoodie', 'pants'].filter((t) => t !== type);
    return box
      + (looks.length ? `<div class="pdp-looks"><p class="mono kicker rv">${esc(T.lookbook.farbe)} ${esc(cname(color))}</p><ul class="pl-row">${looks.map((it, i) => `<li><button type="button" class="lg-btn" data-zoom="${esc(it.bild)}" aria-label="${esc(T.tracksuit.zoom)}: ${esc(it.text)}"><div class="mask" style="--d:${i * 0.1}s"><img ${imgAttrs(it.bild, '(min-width: 900px) 30vw, 70vw')} alt="${esc(lookAlt(it))}" loading="lazy" decoding="async"></div></button></li>`).join('')}</ul></div>` : '')
      + `<ul class="pdp-others">${others.map((t) => `<li><a class="other rv" href="#/p/${t}-${color}"><img src="${B[t][color]}-800.webp" alt="" loading="lazy" width="96" height="120"><span><b class="display">${esc(T.produkte[t].kurz)}</b><span class="price">${eur(priceOf(t))}</span></span><span aria-hidden="true">→</span></a></li>`).join('')}</ul>`;
  }
  function show(name) {
    $$('.view').forEach((v) => {
      const on = v.dataset.view === name;
      if (on && v.hidden) { v.hidden = false; if (!RM) { v.classList.remove('enter'); void v.offsetWidth; v.classList.add('enter'); } }
      else if (!on) v.hidden = true;
    });
  }
  function route() {
    const h = location.hash || '#/';
    if (!h.startsWith('#/')) return;   // z. B. #main
    if (lastView) logoTurn(72);
    let m;
    if (/^#\/p\/beanie-/.test(h)) { location.replace('#/tracksuit'); return; }   // Beanie gibt es nur gratis zum Set
    if ((m = h.match(/^#\/p\/(hoodie|pants)-(black|navy|burgundy|grey)$/))) {
      const [, type, color] = m;
      show('product');
      if (!pdpCtl || pdpCtl.type !== type) {
        pdpState.color = color; pdpState.size = null;
        pdpCtl = buildConfigurator($('#pdp-config'), type, { state: pdpState, eager: true, h1: true, facts: true,
          onColor: (c) => { history.replaceState(null, '', `#/p/${type}-${c}`); $('#pdp-more').innerHTML = pdpMore(type, c); observe($('#pdp-more')); } });
        $('#pdp-more').innerHTML = pdpMore(type, color);
      } else if (pdpState.color !== color) pdpCtl.setColor(color);
      document.title = `${T.produkte[type].name} — ${cname(color)} · FIVR.`;
      observe($('[data-view="product"]'));
      scrollTo(0, 0); lastView = 'product'; sizeTarget = null;
      return;
    }
    if ((m = h.match(/^#\/p\/set-(black|navy|burgundy|grey)$/))) { history.replaceState(null, '', '#/tracksuit'); ts.setColor(m[1]); return route(); }
    const page = { '#/lookbook': 'lookbook', '#/story': 'story', '#/reserve': 'reserve' }[h];
    if (page) {
      show(page);
      document.title = `${({ lookbook: T.lookbook.titel, story: T.story.kicker, reserve: T.reserve.titel })[page]} · FIVR.`;
      if (page === 'reserve' && bag.length) { $('#rs-form-wrap').hidden = false; $('#rs-success').hidden = true; }
      observe($(`[data-view="${page}"]`));
      if (page === 'story') story.play();
      scrollTo(0, 0); lastView = page;
      return;
    }
    // Startseite
    const wasOther = lastView && lastView !== 'home';
    show('home'); lastView = 'home'; sizeTarget = null;
    document.title = TITLE;
    if (h === '#/tracksuit') {
      const pad = () => parseInt(getComputedStyle(document.documentElement).scrollPaddingTop || 0, 10);
      const go = (b) => { const y = $('#tracksuit').getBoundingClientRect().top + scrollY - pad(); scrollTo({ top: y, behavior: b || (RM || wasOther ? 'auto' : 'smooth') }); };
      requestAnimationFrame(() => go());
      // Falls sich das Layout darüber noch verschiebt (Bilder/Schriften laden), einmal nachkorrigieren
      setTimeout(() => { if (location.hash === '#/tracksuit' && Math.abs($('#tracksuit').getBoundingClientRect().top - pad()) > 12) go('auto'); }, 1200);
    } else if (wasOther) scrollTo(0, 0);
  }
  function markMenu() {
    const h = location.hash || '#/';
    $$('#dlg-menu [data-route]').forEach((l) => {
      const r = l.dataset.route, on = h === r || (r.startsWith('#/p/') && h.startsWith(r.slice(0, r.lastIndexOf('-') + 1)));
      if (on) l.setAttribute('aria-current', 'page'); else l.removeAttribute('aria-current');
    });
  }
  addEventListener('hashchange', markMenu);
  addEventListener('hashchange', route);
  // Gleicher Link nochmal angetippt (z. B. „Shop the drop“): trotzdem hinscrollen
  document.addEventListener('click', (e) => { const a = e.target.closest('a[href^="#/"]'); if (a && a.getAttribute('href') === location.hash) { e.preventDefault(); route(); } });

  renderBag();
  route();
  markMenu();
  observe();
})();
