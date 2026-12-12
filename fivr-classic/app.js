/* FIVR. — Drop 01 · Vorbestellung · app.js */
/* ===== Einstellungen ===== */
const OPEN_DATE = '2026-12-12T18:00:00+01:00';   // Vorbestellung offen ab (Berlin)
const SHOP_DATE = '2027-01-05T18:00:00+01:00';   // Shop-Start
const TEASER_URL = '../';                         // vor OPEN_DATE ohne Zugang dorthin
const MAX_ITEMS = 3;                              // höchstens 3 verschiedene Teile
// Brevo-Formular „Vorbestellung“ (Liste #4). Mehrere Teile mit " | " zusammengefasst.
const FORM_ENDPOINT = 'https://ed8cd1ec.sibforms.com/serve/MUIFAC_nMt3DPrkuySYKO8yNerrSBkRn0d1TG7Ab6rR3kA6hlOfQIpCSHUxA9RWzAE9MyXbP2vhAjVfv0cOHzZmBJHdCwgLQiviJEHHvW1M6hZqTMRYCcPCSsU3OhbNAEqceHRixc0UXK6DZI_jvDxEGsUxHxkgPQtAhWUUfT4ZYmV1EnrK1ssW5BQ3MVYvF5CBtZtekkgxQOSAUvA==';
const BREVO_FELDER = { email: 'EMAIL', name: 'VORNAME', teil: 'TEIL', farbe: 'FARBE', size: 'GROESSE', marketing: 'MARKETING', account: 'KONTO' };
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
  const get = (path) => path.split('.').reduce((o, k) => (o == null ? o : o[k]), T);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const eur = (s) => s + ' €';
  const num = (s) => parseFloat(String(s).replace(',', '.'));
  const fmt = (n) => n.toFixed(2).replace('.', ',') + ' €';
  const priceOf = (type) => T.preise[type];
  const cname = (c) => T.farben[c].name;

  /* ===== Bilder ===== */
  function imgAttrs(base, sizes) {
    return `src="${base}-800.webp" srcset="${base}-800.webp 800w, ${base}-1600.webp 1600w" sizes="${sizes || '100vw'}"`;
  }
  function setImg(img, base, sizes) {
    img.srcset = `${base}-800.webp 800w, ${base}-1600.webp 1600w`;
    img.sizes = sizes || '100vw';
    img.src = `${base}-800.webp`;
  }

  /* ===== Texte einsetzen ===== */
  function applyTexts(root = document) {
    $$('[data-t]', root).forEach((el) => { const v = get(el.dataset.t); if (typeof v === 'string') el.textContent = v.replace('{set}', eur(T.preise.set)); });
    $$('[data-t-aria]', root).forEach((el) => { const v = get(el.dataset.tAria); if (v) el.setAttribute('aria-label', v); });
  }
  applyTexts();
  $$('.mq').forEach((m) => { m.textContent = T.marquee.repeat(4); });
  const HERO_ALT = 'Model in the FIVR. Heavyweight Tracksuit in Heather Grey, standing in a concrete underpass';
  setImg($('#hero-img'), B.hero, '(min-width: 900px) 54vw, 100vw');
  $('#hero-img').alt = HERO_ALT;

  /* ===== Intro ===== */
  (function intro() {
    const el = $('#intro');
    // Nur beim Betreten von außen, nichts wird im Browser gespeichert.
    let fromOutside = true;
    try { fromOutside = !document.referrer || new URL(document.referrer).origin !== location.origin; } catch (e) {}
    const startHero = () => requestAnimationFrame(() => $('.hero').classList.add('go'));
    if (RM || !fromOutside || location.hash) { startHero(); return; }
    el.hidden = false;
    document.documentElement.style.overflow = 'hidden';
    let done = false;
    const close = () => {
      if (done) return; done = true;
      el.classList.add('out');
      document.documentElement.style.overflow = '';
      setTimeout(startHero, 150);
      setTimeout(() => { el.hidden = true; }, 600);
    };
    el.addEventListener('click', close);
    addEventListener('keydown', close, { once: true });
    setTimeout(close, 1000);
  })();

  /* ===== Countdown ===== */
  (function countdown() {
    const open = new Date(OPEN_DATE).getTime(), shop = new Date(SHOP_DATE).getTime();
    const lab = $('#cd-label'), tim = $('#cd-time');
    const p = (n) => String(n).padStart(2, '0');
    function tick() {
      const now = Date.now();
      let target, label;
      if (now < open) { target = open; label = T.bar.vorOpen; }
      else if (now < shop) { target = shop; label = T.bar.live; }
      else { lab.textContent = T.bar.offen; tim.textContent = ''; return; }
      let s = Math.max(0, Math.floor((target - now) / 1000));
      const d = Math.floor(s / 86400); s -= d * 86400;
      const h = Math.floor(s / 3600); s -= h * 3600;
      const m = Math.floor(s / 60); s -= m * 60;
      if (lab.textContent !== label) lab.textContent = label;
      tim.textContent = `${d}d ${p(h)}h ${p(m)}m ${p(s)}s`;
    }
    tick(); setInterval(tick, 1000);
  })();

  /* ===== Navigation dunkel beim Scrollen ===== */
  new IntersectionObserver(([e]) => $('#head').classList.toggle('scrolled', !e.isIntersecting)).observe($('#top-sentinel'));

  /* ===== Reveal / Zeichnen / Hochzählen ===== */
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      const t = e.target;
      t.classList.add('in');
      (proxyOf.get(t) || []).forEach((m) => m.classList.add('in'));
      if (t.dataset.count) countUp(t);
      io.unobserve(t);
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
  // clip-path-Elemente sind für den Observer "unsichtbar" -> Eltern beobachten
  const proxyOf = new WeakMap();
  function observe(root = document) {
    $$('.rv, .mask, .draw-clover, [data-count]', root).forEach((el) => {
      if (RM) { el.classList.add('in'); return; }
      if (el.classList.contains('in')) return;
      if (el.classList.contains('mask')) { const p = el.parentElement; proxyOf.set(p, (proxyOf.get(p) || []).concat(el)); io.observe(p); }
      else io.observe(el);
    });
  }
  function countUp(el) {
    if (RM) return;
    const to = +el.dataset.count, dur = 1600, t0 = performance.now();
    const step = (t) => {
      const k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 3);
      el.textContent = Math.round(to * e);
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }
  // Staffelung in Gruppen
  $$('.facts li').forEach((li, i) => li.style.setProperty('--d', i * 0.08 + 's'));

  /* ===== Toast ===== */
  let toastT;
  function toast(msg) {
    const t = $('#toast'); t.textContent = msg; t.classList.add('show');
    clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('show'), 2600);
  }

  /* ===== Tasche ===== */
  let bag = [];   // nur im Speicher der Seite, nichts im Browser gespeichert
  const keyOf = (i) => `${i.type}|${i.color}|${i.size}`;
  function saveBag() {}
  function addToBag(item) {
    if (bag.some((b) => keyOf(b) === keyOf(item))) { toast(T.tracksuit.doppelt); return false; }
    if (bag.length >= MAX_ITEMS) { toast(T.tracksuit.voll); return false; }
    bag.push(item); saveBag(); renderBag();
    const c = $('#bag-count'); c.classList.remove('bump'); void c.offsetWidth; c.classList.add('bump');
    return true;
  }
  function removeFromBag(k) { bag = bag.filter((b) => keyOf(b) !== k); saveBag(); renderBag(); }
  function thumbOf(i) { return (i.type === 'set' ? B.set : i.type === 'hoodie' ? B.hoodie : B.pants)[i.color]; }
  function itemHTML(i) {
    const p = T.produkte[i.type];
    return `<li class="sel-item"><img src="${thumbOf(i)}-800.webp" alt="" loading="lazy" width="56" height="70">
      <div><b>${esc(p.kurz)}</b><small>${esc(cname(i.color))} · ${esc(i.size)}</small>${i.type === 'set' ? `<span class="bn">${esc(T.reserve.beanie)} · ${esc(cname(i.color))}</span>` : ''}</div>
      <div class="sel-right"><span class="price">${eur(priceOf(i.type))}</span><button type="button" class="rm" data-rm="${esc(keyOf(i))}" aria-label="${esc(T.reserve.entfernen + ': ' + p.kurz + ', ' + cname(i.color) + ', ' + i.size)}">${esc(T.reserve.entfernen)}</button></div></li>`;
  }
  function totalHTML() {
    if (!bag.length) return '';
    const sum = bag.reduce((a, i) => a + num(priceOf(i.type)), 0);
    return `<span>${esc(T.reserve.summe)}</span><b>${fmt(sum)}</b>`;
  }
  function renderBag() {
    $('#bag-count').textContent = bag.length;
    const html = bag.length ? bag.map(itemHTML).join('') : '';
    $('#bag-list').innerHTML = html || `<li class="sel-empty">${esc(T.bag.leer)}</li>`;
    $('#rs-list').innerHTML = html || `<li class="sel-empty">${esc(T.reserve.leer)}</li>`;
    $('#bag-total').innerHTML = totalHTML();
    $('#rs-total').innerHTML = totalHTML();
    $('#bag-go').hidden = !bag.length;
  }
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-rm]'); if (b) removeFromBag(b.dataset.rm);
  });

  /* ===== Konfigurator (Tracksuit + Produktseiten) ===== */
  const state = { set: { color: 'black', size: null } };
  function galleryFor(type, color) {
    if (type === 'set') return [B.set[color], B.model[color], B.hoodie[color], B.pants[color]];
    if (type === 'hoodie') return [B.hoodie[color], B.model[color], B.set[color]];
    return [B.pants[color], B.model[color], B.set[color]];
  }
  function altFor(type, color, i) {
    const p = T.produkte[type].name, c = cname(color);
    const list = type === 'set'
      ? [`${p} in ${c}: zip hoodie and wide-leg pants`, `Model wearing the ${p} in ${c}`, `Zip Hoodie in ${c}, front`, `Wide-Leg Pants in ${c}, front`]
      : type === 'hoodie'
        ? [`Zip Hoodie in ${c}, front`, `Model wearing the Zip Hoodie in ${c}`, `Full tracksuit in ${c}`]
        : [`Wide-Leg Pants in ${c}, front`, `Model wearing the Wide-Leg Pants in ${c}`, `Full tracksuit in ${c}`];
    return list[i];
  }

  function buildConfigurator(root, type, opts) {
    const st = opts.state;
    const p = T.produkte[type];
    const isSet = type === 'set';
    const uid = root.id;
    const SZ = '(min-width: 960px) 55vw, 100vw';
    const slides = galleryFor(type, st.color);
    root.innerHTML = `
      <div class="gallery mask">
        <div class="g-track" tabindex="0" aria-roledescription="carousel" aria-label="${esc(p.name)}">
          ${slides.map((s, i) => `<button type="button" class="g-slide" data-i="${i}" aria-label="${esc(T.tracksuit.zoom)}: ${esc(altFor(type, st.color, i))}"><img ${imgAttrs(s, SZ)} alt="${esc(altFor(type, st.color, i))}" ${opts.eager && i === 0 ? '' : 'loading="lazy"'} decoding="async" width="1280" height="1600"></button>`).join('')}
        </div>
        <span class="g-count mono"><span class="gc-i">01</span> / ${String(slides.length).padStart(2, '0')}</span>
        <div class="g-arrows"><button type="button" class="g-arrow" data-dir="-1" aria-label="${esc(T.tracksuit.prev)}">←</button><button type="button" class="g-arrow" data-dir="1" aria-label="${esc(T.tracksuit.next)}">→</button></div>
        <div class="g-dots">${slides.map((_, i) => `<button type="button" class="g-dot" data-i="${i}" aria-label="${i + 1} / ${slides.length}" aria-current="${i === 0}"></button>`).join('')}</div>
      </div>
      <div class="c-info">
        ${isSet ? `<p class="mono kicker rv">${esc(T.hero.kicker)}</p>` : ''}
        <div class="rv"><${opts.h1 ? 'h1' : 'h2'} class="display c-title" id="${isSet ? 'ts-title' : uid + '-title'}">${esc(p.name)}</${opts.h1 ? 'h1' : 'h2'}><p class="c-sub" style="margin-top:12px">${esc(isSet ? T.tracksuit.sub : p.sub)}</p></div>
        <div class="price-row rv"><span class="price">${eur(priceOf(type))}</span>${isSet ? `<span class="price-tag mono">Drop 01</span><span class="price-hint mono">${esc(T.allgemein.regulaer + ' ' + eur(T.preise.setRegulaer))}</span>` : ''}</div>
        <p class="tax rv">${esc(T.allgemein.steuer)}</p>
        <div class="rv">
          <div class="opt-label mono"><span>${esc(T.tracksuit.farbe)}</span><span class="opt-val" aria-hidden="true"><span>${esc(cname(st.color))}</span></span></div>
          <div class="swatches" role="radiogroup" aria-label="${esc(T.tracksuit.farbe)}">
            ${COLORS.map((c) => `<button type="button" class="swatch" role="radio" aria-checked="${c === st.color}" data-c="${c}" style="--c:${T.farben[c].hex}" aria-label="${esc(cname(c))}"><i></i></button>`).join('')}
          </div>
        </div>
        <div class="rv">
          <div class="opt-label mono"><span>${esc(T.tracksuit.groesse)}</span><button type="button" class="fit-link" data-open="dlg-size">${esc(T.tracksuit.fit)}</button></div>
          <div class="sizes" role="radiogroup" aria-label="${esc(T.tracksuit.groesse)}">
            ${SIZES.map((s) => `<button type="button" class="size" role="radio" aria-checked="${s === st.size}" data-s="${s}">${s}</button>`).join('')}
          </div>
        </div>
        <p class="pick-msg" aria-live="polite"></p>
        ${isSet ? `<div class="beanie rv"><div class="beanie-img"><img src="${B.beanie[st.color]}-800.webp" alt="FIVR. beanie in ${esc(cname(st.color))}" loading="lazy" width="64" height="62"></div><div><b><span class="gold-dot" aria-hidden="true"></span>${esc(T.tracksuit.beanie)}</b><span class="bn-txt">${esc(T.tracksuit.beanieIn)} ${esc(cname(st.color))}</span></div></div>` : ''}
        <button type="button" class="btn btn-light btn-block rv reserve-btn"><span>${esc(isSet ? T.tracksuit.cta : T.pdp.cta)}</span><span class="arrow" aria-hidden="true">→</span></button>
        <p class="cta-note rv">${esc(T.tracksuit.note)}</p>
      </div>`;

    const track = $('.g-track', root), dots = $$('.g-dot', root), count = $('.gc-i', root);
    let idx = 0;
    const go = (i) => { i = Math.max(0, Math.min(dots.length - 1, i)); track.scrollTo({ left: i * track.clientWidth, behavior: RM ? 'auto' : 'smooth' }); };
    track.addEventListener('scroll', () => {
      const i = Math.round(track.scrollLeft / track.clientWidth);
      if (i !== idx) { idx = i; dots.forEach((d, k) => d.setAttribute('aria-current', k === i)); count.textContent = String(i + 1).padStart(2, '0'); }
    }, { passive: true });
    track.addEventListener('keydown', (e) => { if (e.key === 'ArrowRight') go(idx + 1); if (e.key === 'ArrowLeft') go(idx - 1); });
    $$('.g-arrow', root).forEach((b) => b.addEventListener('click', () => go(idx + +b.dataset.dir)));
    dots.forEach((d) => d.addEventListener('click', () => go(+d.dataset.i)));
    $$('.g-slide', root).forEach((s) => s.addEventListener('click', () => {
      const img = $('img', s);
      const lb = $('#lb-img'); lb.src = img.currentSrc.replace('-800.webp', '-1600.webp'); lb.alt = img.alt;
      openDlg('dlg-lightbox');
    }));

    function setColor(c, silent) {
      if (c === st.color && !silent) return;
      st.color = c;
      $$('.swatch', root).forEach((b) => b.setAttribute('aria-checked', b.dataset.c === c));
      // Bilder weich überblenden
      const list = galleryFor(type, c);
      $$('.g-slide', root).forEach((s, i) => {
        const old = $('img', s);
        const n = old.cloneNode();
        n.removeAttribute('loading');
        n.classList.add('fade');
        n.alt = altFor(type, c, i);
        s.setAttribute('aria-label', T.tracksuit.zoom + ': ' + n.alt);
        setImg(n, list[i], SZ);
        s.appendChild(n);
        const show = () => requestAnimationFrame(() => { n.classList.remove('fade'); setTimeout(() => old.remove(), RM ? 0 : 850); });
        if (n.complete) show(); else { n.onload = show; n.onerror = show; }
      });
      // Farbname animiert
      const val = $('.opt-val', root), cur = $('span', val);
      const nx = document.createElement('span'); nx.textContent = cname(c);
      if (RM) { val.replaceChildren(nx); }
      else {
        nx.className = 'enter'; nx.style.position = 'absolute'; val.style.position = 'relative';
        val.appendChild(nx);
        requestAnimationFrame(() => { cur.classList.add('leave'); nx.classList.remove('enter'); });
        setTimeout(() => { cur.remove(); nx.style.position = ''; }, 560);
      }
      if (isSet) {
        const bi = $('.beanie-img', root), old = $('img', bi), n = old.cloneNode();
        n.removeAttribute('loading'); n.style.opacity = 0; n.src = B.beanie[c] + '-800.webp'; n.alt = 'FIVR. beanie in ' + cname(c);
        bi.appendChild(n); requestAnimationFrame(() => requestAnimationFrame(() => { n.style.opacity = 1; setTimeout(() => old.remove(), 700); }));
        $('.bn-txt', root).textContent = T.tracksuit.beanieIn + ' ' + cname(c);
      }
      if (opts.onColor) opts.onColor(c);
    }
    function setSize(s) {
      st.size = s;
      $$('.size', root).forEach((b) => b.setAttribute('aria-checked', b.dataset.s === s));
      $('.pick-msg', root).textContent = '';
    }
    $$('.swatch', root).forEach((b) => b.addEventListener('click', () => setColor(b.dataset.c)));
    $$('.size', root).forEach((b) => b.addEventListener('click', () => setSize(b.dataset.s)));
    radioKeys($('.swatches', root)); radioKeys($('.sizes', root));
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
    return { setColor, setSize, root };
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

  const ts = buildConfigurator($('#ts-config'), 'set', { state: state.set });

  /* ===== Colorways ===== */
  $('#cw-list').innerHTML = COLORS.map((c, i) => `
    <li><button type="button" class="cw-card" data-c="${c}">
      <div class="cw-media mask" style="--d:${i * 0.12}s"><img ${imgAttrs(B.set[c], '(min-width: 760px) 25vw, 72vw')} alt="${esc(T.produkte.set.name)} in ${esc(cname(c))}" loading="lazy" decoding="async" width="1280" height="1600"></div>
      <div class="cw-meta"><span class="mono"><span class="dot" style="--c:${T.farben[c].hex}"></span>${esc(cname(c))}</span><span class="mono go">${esc(T.colorways.waehlen)} →</span></div>
    </button></li>`).join('');
  $$('.cw-card').forEach((b) => b.addEventListener('click', () => {
    ts.setColor(b.dataset.c);
    $('#tracksuit').scrollIntoView({ behavior: RM ? 'auto' : 'smooth' });
  }));

  /* ===== Einzelteile ===== */
  $('#piece-grid').innerHTML = ['hoodie', 'pants'].map((t, i) => `
    <a class="piece rv" style="--d:${i * 0.12}s" href="#/p/${t}-${t === 'hoodie' ? 'black' : 'navy'}">
      <div class="piece-media"><img ${imgAttrs(B[t][t === 'hoodie' ? 'black' : 'navy'], '(min-width: 760px) 50vw, 100vw')} alt="${esc(T.produkte[t].name)}" loading="lazy" decoding="async" width="1280" height="1600"></div>
      <div class="piece-meta"><div><h3 class="display">${esc(T.produkte[t].kurz)}</h3><p>${esc(T.produkte[t].sub)}</p></div><span class="price">${eur(priceOf(t))}</span></div>
      <p class="tax">${esc(T.allgemein.steuer)}</p>
    </a>`).join('');

  /* ===== Details ===== */
  const capKeys = ['d1', 'd2', 'd3'];
  const DETAIL_ALT = {
    kleeblatt: 'Close-up of the five leaf clover appliqué on the back of the black hoodie',
    zipper: 'Folded black zip hoodie with metal 2-way zipper on concrete steps',
    ruecken: 'Back of the Heather Grey hoodie with black clover and the words Seductive Success',
  };
  $('#details').innerHTML = Object.entries(B.details).map(([k, src]) => ({ src, alt: DETAIL_ALT[k] || '' })).map((d, i) => `
    <figure class="rv" style="--d:${i * 0.1}s"><div class="d-media mask" style="--d:${i * 0.1}s"><img ${imgAttrs(d.src, i === 0 ? '(min-width: 900px) 45vw, 100vw' : '(min-width: 900px) 28vw, 50vw')} alt="${esc(d.alt)}" loading="lazy" decoding="async"></div>
    <figcaption class="mono">${esc(T.made[capKeys[i]])}</figcaption></figure>`).join('');

  /* ===== Story ===== */
  (function story() {
    const svg = $('.story-clover'), leaves = $$('.sleaf', svg), word = $('#story-word'), wrap = $('#leaf-btns');
    const names = T.story.blaetter;
    wrap.innerHTML = names.map((n, i) => `<button type="button" class="leaf-btn${i === 4 ? ' g' : ''}" aria-pressed="false" data-i="${i}">${esc(n)}</button>`).join('');
    const btns = $$('.leaf-btn', wrap);
    function pick(i) {
      leaves.forEach((l, k) => { l.classList.add('on'); l.classList.toggle('active', k === i); });
      svg.classList.add('focus');
      btns.forEach((b, k) => b.setAttribute('aria-pressed', k === i));
      word.textContent = names[i];
      word.classList.toggle('gold', i === 4);
    }
    leaves.forEach((l, i) => {
      l.setAttribute('tabindex', '0'); l.setAttribute('role', 'button'); l.setAttribute('aria-label', names[i]);
      l.addEventListener('click', () => pick(i));
      l.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(i); } });
    });
    btns.forEach((b, i) => b.addEventListener('click', () => pick(i)));
    word.textContent = T.story.hint; word.classList.add('mono');
    const fill = () => {
      leaves.forEach((l, i) => setTimeout(() => l.classList.add('on'), RM ? 0 : i * 420));
      setTimeout(() => { word.classList.remove('mono'); word.style.opacity = ''; }, RM ? 0 : 2200);
    };
    if (RM) { fill(); return; }
    const o = new IntersectionObserver(([e]) => { if (e.isIntersecting) { fill(); o.disconnect(); } }, { threshold: 0.45 });
    o.observe(svg);
  })();

  /* ===== Dialoge ===== */
  function openDlg(id) {
    const d = document.getElementById(id); if (!d) return;
    $$('dialog[open]').forEach((o) => { if (o !== d && o.id !== 'dlg-lightbox') o.close(); });
    if (!d.open) d.showModal();
  }
  document.addEventListener('click', (e) => {
    const o = e.target.closest('[data-open]');
    if (o) { e.preventDefault(); openDlg(o.dataset.open); return; }
    const c = e.target.closest('[data-close]');
    if (c) { c.closest('dialog').close(); return; }
  });
  $$('dialog').forEach((d) => {
    d.addEventListener('click', (e) => { if (e.target === d) d.close(); }); // Klick auf Hintergrund
    d.addEventListener('close', () => { if (d.id === 'dlg-lightbox') $('#lb-img').removeAttribute('src'); });
  });
  // Links in Menü/Tasche schließen den Dialog
  $$('#dlg-menu a[href^="#"], #bag-go').forEach((a) => a.addEventListener('click', () => a.closest('dialog').close()));

  // Size guide
  const tbl = (kopf, werte) => `<thead><tr>${kopf.map((k) => `<th scope="col">${esc(k)}</th>`).join('')}</tr></thead><tbody>${werte.map((r) => `<tr>${r.map((v, i) => i ? `<td>${esc(v)}</td>` : `<th scope="row">${esc(v)}</th>`).join('')}</tr>`).join('')}</tbody>`;
  $('#tbl-hoodie').innerHTML = tbl(T.size.hoodieKopf, T.size.hoodieWerte);
  $('#tbl-pants').innerHTML = tbl(T.size.pantsKopf, T.size.pantsWerte);
  // Empfehlung aus geschätzten Körpermaßen und den Kleidungsmaßen in texte.js
  const CHART = T.size.hoodieWerte.map((r, i) => ({ chest: +r[1], waist: +T.size.pantsWerte[i][2], hip: +T.size.pantsWerte[i][3] }));
  function recommend(h, w) {
    if (!(h >= 140 && h <= 215 && w >= 40 && w <= 160)) return null;
    const b = estimateBody(h, w), last = CHART.length - 1;
    const first = (ok) => { const i = CHART.findIndex(ok); return i === -1 ? last : i; };
    const top = first((r) => r.chest * 2 >= b.chest + FIT.chestEase);
    const bottom = first((r) => r.hip * 2 >= b.hip + FIT.hipEase && r.waist * 2 * FIT.waistStretch >= b.waist);
    return SIZES[Math.max(top, bottom)];
  }
  let lastSizeCtx = null;
  ['#s-h', '#s-w'].forEach((s) => $(s).addEventListener('input', () => {
    const r = recommend(+$('#s-h').value, +$('#s-w').value);
    $('#calc-out').hidden = !r;
    if (r) $('#calc-size').textContent = r;
  }));
  document.addEventListener('click', (e) => {
    const f = e.target.closest('.fit-link'); if (f) lastSizeCtx = f.closest('.configurator');
  }, true);
  $('#calc-use').addEventListener('click', () => {
    const s = $('#calc-size').textContent;
    const ctx = lastSizeCtx && lastSizeCtx.id === 'pdp-config' && pdpCtl ? pdpCtl : ts;
    ctx.setSize(s);
    $('#dlg-size').close();
    toast(T.size.ergebnis + ' ' + s);
  });

  // Shipping + FAQ
  $('#ship-list').innerHTML = T.shipping.punkte.map(([a, b]) => `<div><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join('');
  $('#faq-list').innerHTML = T.faq.liste.map(([q, a]) => `<details class="faq-item"><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('');

  /* ===== Formular ===== */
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
      if (err) {
        msg.textContent = err;
        if (bad) { bad.setAttribute('aria-invalid', 'true'); bad.focus(); }
        return;
      }
      if (f.WEBSITE.value) { showSuccess(); return; } // Honeypot: Bot -> still "Erfolg", nichts senden
      const data = {
        email: mail.value.trim(), name: name.value.trim(),
        teil: bag.map((i) => T.produkte[i.type].kurz).join(' | '),
        farbe: bag.map((i) => cname(i.color)).join(' | '),
        size: bag.map((i) => i.size).join(' | '),
        marketing: c2.checked, account: c3.checked,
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
      } finally {
        btn.disabled = false; label.textContent = old;
      }
    });
    function showSuccess() {
      bag = []; saveBag(); renderBag(); f.reset();
      $('#rs-form-wrap').hidden = true;
      const s = $('#rs-success'); s.hidden = false; s.focus({ preventScroll: true });
      $('#reserve').scrollIntoView({ behavior: RM ? 'auto' : 'smooth', block: 'start' });
    }
  })();

  /* ===== Routing ===== */
  let pdpCtl = null;
  const pdpState = { color: 'black', size: null };
  function route() {
    const h = location.hash;
    const m = h.match(/^#\/p\/(hoodie|pants)-(black|navy|burgundy|grey)$/);
    const home = $('#home'), pdp = $('#pdp');
    if (m) {
      const [, type, color] = m;
      home.hidden = true; pdp.hidden = false;
      const cfg = $('#pdp-config');
      if (!pdpCtl || cfg.dataset.type !== type) {
        pdpState.color = color; pdpState.size = null;
        cfg.dataset.type = type;
        pdpCtl = buildConfigurator(cfg, type, {
          state: pdpState, eager: true, h1: true,
          onColor: (c) => history.replaceState(null, '', `#/p/${type}-${c}`)
        });
      } else if (pdpState.color !== color) pdpCtl.setColor(color);
      document.title = `${T.produkte[type].name} — ${cname(color)} · FIVR.`;
      observe(pdp);
      scrollTo(0, 0);
      return;
    }
    if (!home.hidden && h !== '#/' ) return;
    const wasPdp = !pdp.hidden;
    home.hidden = false; pdp.hidden = true;
    document.title = 'FIVR. — Seductive Success · Drop 01';
    if (h === '#/' || h === '') { if (wasPdp) scrollTo(0, 0); return; }
  }
  addEventListener('hashchange', route);
  // Anker-Links: weich scrollen, auch von der Produktseite aus
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const href = a.getAttribute('href');
    if (href.startsWith('#/')) return; // Router
    const target = document.querySelector(href);
    if (!target) return;
    e.preventDefault();
    if (!$('#pdp').hidden) { history.pushState(null, '', '#/'); $('#home').hidden = false; $('#pdp').hidden = true; document.title = 'FIVR. — Seductive Success · Drop 01'; }
    requestAnimationFrame(() => target.scrollIntoView({ behavior: RM ? 'auto' : 'smooth', block: 'start' }));
  });

  renderBag();
  route();
  observe();
})();
