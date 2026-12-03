/* MIKADO – Cookie-Banner. Google Maps wird erst nach Einwilligung geladen. */
(function () {
  'use strict';

  var KEY = 'mikado-consent';           // Wert: 'all' oder 'necessary'
  var banner = document.getElementById('consent');
  var map = document.getElementById('map');

  function read() {
    try { return localStorage.getItem(KEY); } catch (e) { return null; }
  }
  function save(value) {
    try { localStorage.setItem(KEY, value); } catch (e) { /* Privatmodus: nur für diese Seite */ }
  }

  function loadMap() {
    if (!map || map.querySelector('iframe')) return;
    var frame = document.createElement('iframe');
    frame.title = 'Karte: Leerer Landstraße 1, 26603 Aurich';
    frame.src = map.getAttribute('data-map-src');
    frame.loading = 'lazy';
    frame.referrerPolicy = 'no-referrer-when-downgrade';
    frame.allowFullscreen = true;
    map.innerHTML = '';
    map.appendChild(frame);
  }

  function unloadMap() {
    if (!map || !map.querySelector('iframe')) return;
    window.location.reload();           // Platzhalter wiederherstellen
  }

  function apply(value) {
    if (value === 'all') loadMap(); else unloadMap();
  }

  function choose(value) {
    save(value);
    if (banner) banner.hidden = true;
    apply(value);
  }

  document.addEventListener('click', function (e) {
    var t = e.target.closest && e.target.closest('[data-consent-accept], [data-consent-decline], [data-consent-open]');
    if (!t) return;
    if (t.hasAttribute('data-consent-accept')) choose('all');
    else if (t.hasAttribute('data-consent-decline')) choose('necessary');
    else if (banner) { banner.hidden = false; banner.querySelector('button').focus(); }
  });

  /* Jahreszahl im Seitenfuß der Rechtsseiten (Startseite: app.js) */
  var year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());

  /* Seite „Cookie-Einstellungen“ */
  var settings = document.getElementById('consent-settings');
  if (settings) {
    var maps = document.getElementById('consent-maps');
    var status = document.getElementById('consent-status');
    maps.checked = read() === 'all';
    settings.addEventListener('submit', function (e) {
      e.preventDefault();
      save(maps.checked ? 'all' : 'necessary');
      status.textContent = 'Ihre Auswahl wurde gespeichert.';
    });
  }

  var stored = read();
  if (stored) apply(stored);
  else if (banner) banner.hidden = false;
})();
