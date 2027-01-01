/* Hero videos on the eight sample sites. The clip is silent, loops, and starts by itself on phones too.
   Browsers that hold it back (Low Power Mode) start it on the first touch. To go back to the photo on a
   page, delete its <video> and the "ndd-toggle" button, and the photo behind it shows. */
(function () {
  'use strict';
  var h = document.querySelector('.hero.has-video'); if (!h) return;
  var v = h.querySelector('video'), b = h.querySelector('.ndd-toggle'), stopped = matchMedia('(prefers-reduced-motion: reduce)').matches, seen = true, evs = ['touchend', 'click', 'keydown'];
  v.muted = v.defaultMuted = true; v.setAttribute('muted', '');
  function play() { if (stopped || !seen || document.hidden || !v.paused) return; var p = v.play(); if (p && p.catch) p.catch(function () {}); }
  function label() { b.textContent = v.paused ? 'Play video' : 'Pause video'; }
  v.addEventListener('playing', function () { h.classList.add('is-playing'); label(); });
  v.addEventListener('pause', label); v.addEventListener('canplay', play);
  v.addEventListener('error', function () { b.hidden = true; }, true);
  evs.forEach(function (e) { addEventListener(e, play, { passive: true }); });
  b.addEventListener('click', function (e) { e.stopPropagation(); if (v.paused) { stopped = false; seen = true; play(); } else { stopped = true; v.pause(); } });
  document.addEventListener('visibilitychange', play); addEventListener('pageshow', play);
  /* rest while the hero is off screen, so the page stays smooth */
  if (window.IntersectionObserver) new IntersectionObserver(function (x) { seen = x[0].isIntersecting; if (seen) play(); else v.pause(); }).observe(h);
  if (stopped) v.pause(); b.hidden = false; label(); play();
})();
