/* =========================================================================
   FIVR. — Schutz für den internen Bereich (/intern/)
   =========================================================================
   Wird beim Bauen in alle Seiten unter /intern/ eingefügt (strato-paket-bauen.py).
   Fragt ein Passwort ab und zeigt oben ein Band „Interne Vorschau – kein Verkauf“.
   Hinweis: einfacher Schutz (steht lesbar im Code), kein echter Zugriffsschutz.
   Die Seiten sind zusätzlich für Google gesperrt (noindex, robots.txt).
   ========================================================================= */
(function () {
  var PASSWORT = 'fivredit';                 // gleiches Passwort wie im Bearbeitungsmodus
  var KEY = 'fivr_intern';
  var ok = false;
  try { ok = sessionStorage.getItem(KEY) === '1' || localStorage.getItem(KEY) === '1'; } catch (e) { /* privater Modus */ }

  var css = '#fivr-intern-band{position:fixed;z-index:2147483000;left:0;right:0;bottom:0;padding:8px 12px;background:#c2a46b;color:#141210;font:600 12px/1.3 system-ui,sans-serif;text-align:center;letter-spacing:.04em}'
    + '#fivr-intern-band a{display:inline;margin:0 0 0 10px;padding:0;border:0;border-radius:0;background:none;color:inherit;font:inherit;text-decoration:underline}'
    + 'body{padding-bottom:40px}'
    + '#fivr-intern-gate{position:fixed;inset:0;z-index:2147483001;display:grid;place-items:center;padding:16px;background:#0e0e10;color:#ecebe6;font:15px/1.5 system-ui,sans-serif}'
    + '#fivr-intern-gate form{width:100%;max-width:360px;display:grid;gap:12px;padding:28px 24px;border:1px solid #2a2a2e;border-radius:18px;background:#17171a}'
    + '#fivr-intern-gate b{font-size:20px;letter-spacing:.02em}'
    + '#fivr-intern-gate input{height:48px;padding:0 14px;border-radius:12px;border:1px solid #2a2a2e;background:#1d1d21;color:inherit;font-size:16px}'
    + '#fivr-intern-gate button{height:46px;border:0;border-radius:999px;background:#c2a46b;color:#141210;font-weight:600;cursor:pointer}'
    + '#fivr-intern-gate p{margin:0;color:#9a99a0;font-size:13px}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  function band() {
    var d = document.createElement('div');
    d.id = 'fivr-intern-band';
    d.innerHTML = 'Interne Vorschau · nicht öffentlich · kein Verkauf<a href="/intern/">Übersicht</a>';
    document.body.appendChild(d);
  }
  function gate() {
    var g = document.createElement('div');
    g.id = 'fivr-intern-gate';
    g.innerHTML = '<form><b>FIVR. intern</b><p>Interner Bereich mit Vorschauen. Bitte Passwort eingeben.</p>'
      + '<input type="password" autocomplete="current-password" autocapitalize="none" placeholder="Passwort" aria-label="Passwort">'
      + '<button type="submit">Öffnen</button><p data-err></p></form>';
    document.body.appendChild(g);
    var f = g.querySelector('form'), i = g.querySelector('input');
    setTimeout(function () { i.focus(); }, 50);
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      if (i.value.trim().toLowerCase() === PASSWORT) {
        try { sessionStorage.setItem(KEY, '1'); localStorage.setItem(KEY, '1'); localStorage.setItem('fivr_zugang', '1'); } catch (er) { /* egal */ }
        g.remove();
      } else { g.querySelector('[data-err]').textContent = 'Falsches Passwort.'; i.select(); }
    });
  }
  function start() { band(); if (!ok) gate(); }
  if (document.body) start(); else document.addEventListener('DOMContentLoaded', start);
})();
