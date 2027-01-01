/* Next Day Digital. No libraries. Pages read fully without this file. */
(function () {
  'use strict';
  var d = document, root = d.documentElement, calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s, c) { return (c || d).querySelector(s); }, $$ = function (s, c) { return [].slice.call((c || d).querySelectorAll(s)); };
  var clamp = function (v, a, b) { return v < a ? a : v > b ? b : v; }, mix = function (a, b, t) { return a + (b - a) * t; };
  var ease = function (t) { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); };
  var PHONE = '+17328561662', EMAIL = 'lalfanodesign@gmail.com';
  var keep = { get: function (k) { try { return sessionStorage.getItem(k) || ''; } catch (e) { return ''; } }, set: function (k, v) { try { v ? sessionStorage.setItem(k, v) : sessionStorage.removeItem(k); } catch (e) {} } };

  /* ---------- the take-apart ----------
     Seven plates are lifted off a phone. Every plate's place is worked out here and written as one
     transform, so the browser only moves layers and never lays the page out again. */
  var TRADES = {
    landscaping: ['Yards done right, every season.', 'Get a quote', 'landscaper', 'Mowing, planting, patios and cleanups.'],
    contractor: ['The crew that calls you back.', 'Ask for an estimate', 'contractor', 'Repairs, additions and new builds.'],
    restaurant: ['Tonight’s menu is up.', 'See the menu', 'restaurant', 'Menu, hours and directions.'],
    bakery: ['Baked this morning.', 'Order for pickup', 'bakery', 'Bread, pastry and cakes to order.'],
    salon: ['Your chair is open.', 'Book a visit', 'hair salon', 'Cuts, color and care.'],
    auto: ['Clean enough to eat in.', 'Book a detail', 'auto detailing', 'Interior, exterior and paint.'],
    gym: ['Start where you are.', 'See class times', 'gym', 'Classes, coaching and open floor.'],
    office: ['Clear answers, no jargon.', 'Ask a question', 'accountant', 'Taxes, books and planning.']
  };
  var FACES = [
    '<div class="f0"><i class="bar"></i><i class="fm"><span>Your name</span><span>Phone number</span><span>What do you need?</span></i><i class="b" data-t="1"></i><i class="c">Call</i><i class="m">Map</i></div>',
    '<div class="f1"><b data-biz></b><strong data-t="0"></strong><p data-t="3"></p></div>',
    '<div class="f2"><span></span></div>',
    '<div class="f3"><div class="q"><span data-t="2"></span>near me</div><div class="res"><small data-url></small><b data-biz></b><span data-t="3"></span></div><div class="pin"><i></i><b data-biz></b></div><div class="tags"><i>Call</i><i>Directions</i><i>Website</i></div></div>',
    '<div class="f4 flow"><span>New message<small>From the form on your site</small></span><span>Your inbox<small>And your spreadsheet</small></span><span>Reply sent<small>“Thanks, we got it.”</small></span><i></i></div>',
    '<div class="f5 care"><span>Hours updated</span><span>Photo swapped</span><span>Backup saved</span><em>' + Array(19).join('<i></i>') + '</em></div>',
    '<div class="f6 host"><b data-url></b><span></span><span></span><span></span><p>Hosted, and the name is yours</p></div>'
  ];
  var LIT = { 0: 1, 1: 1 }, GLASS = { 3: 1, 4: 1, 5: 1, 6: 1 };

  function Stack(stage) {
    var space = d.createElement('div'), pls = [], bodies = [], i, el;
    space.className = 'space'; stage.setAttribute('aria-hidden', 'true');
    stage.innerHTML = '<div class="glow"></div>'; stage.appendChild(space);
    for (i = 0; i < 4; i++) { el = d.createElement('div'); el.className = 'pl body' + (i < 3 ? ' edge' : ''); space.appendChild(el); bodies.push(el); }
    for (i = 6; i >= 0; i--) { el = d.createElement('div'); el.className = 'pl' + (GLASS[i] ? ' glass' : ''); el.innerHTML = FACES[i]; el.dataset.i = i; space.appendChild(el); pls[i] = el; }
    this.stage = stage; this.space = space; this.pls = pls; this.bodies = bodies;
    this.a = [0, 0, 0, 0, 0, 0, 0]; this.va = [0, 0, 0, 0, 0, 0, 0];
    this.s = { e: 1, x: 0, y: 0, k: 1, h: 0, tx: 0, ty: 0, dim: 0 }; this.v = {}; this.t = { e: 1, x: 0, y: 0, k: 1, h: 0, tx: 0, ty: 0, dim: 0 };
    this.on = -1; this.front = { x: 0, y: 0, k: 1 }; this.gap = 64; this.low = .8; this.last = 0; this.busy = false; this.seen = true; this.drag = 0;
    this.name();
    var me = this; this.loop = function (n) { me.step(n); };
  }
  Stack.prototype.name = function () {
    var biz = keep.get('ndd-biz') || 'Your Business', tr = keep.get('ndd-trade'); if (!TRADES[tr]) tr = 'landscaping';
    var url = (biz.toLowerCase().normalize('NFD').replace(/[^a-z0-9]/g, '') || 'yourbusiness') + '.com';
    $$('[data-biz]', this.space).forEach(function (x) { x.textContent = biz; });
    $$('[data-url]', this.space).forEach(function (x) { x.textContent = url; });
    $$('[data-t]', this.space).forEach(function (x) { x.textContent = TRADES[tr][+x.dataset.t]; });
    $('.f2 span', this.space).style.backgroundImage = 'url(/img/stack/' + tr + '.webp)';
  };
  Stack.prototype.pick = function (n) {
    if (n === this.on) return; this.on = n;
    this.pls.forEach(function (p, i) { p.classList.toggle('on', i === n); p.classList.toggle('lit', !!LIT[i] && i === n); });
    this.wake();
  };
  Stack.prototype.wake = function () { if (!this.busy && this.seen) { this.busy = true; this.last = 0; requestAnimationFrame(this.loop); } };
  Stack.prototype.jump = function () { for (var k in this.t) { this.s[k] = this.t[k]; this.v[k] = 0; } for (var i = 0; i < 7; i++) { this.a[i] = i === this.on ? 1 : 0; this.va[i] = 0; } this.draw(); };
  Stack.prototype.step = function (now) {
    var dt = this.last ? Math.min(.034, (now - this.last) / 1000) : .016, moving = 0, me = this; this.last = now;
    function spring(o, v, key, to, k, c) { var x = o[key], w = v[key] || 0, n; for (n = 0; n < 2; n++) { w += (k * (to - x) - c * w) * dt / 2; x += w * dt / 2; } o[key] = x; v[key] = w; moving = Math.max(moving, Math.abs(to - x) * (Math.abs(to) > 2 ? .01 : 1), Math.abs(w) * (Math.abs(to) > 2 ? .01 : .3)); }
    ['e', 'x', 'y', 'k', 'h', 'tx', 'ty', 'dim'].forEach(function (k) { spring(me.s, me.v, k, me.t[k], k === 'e' ? 46 : 70, k === 'e' ? 12.5 : 16); });
    for (var i = 0; i < 7; i++) spring(this.a, this.va, i, i === this.on ? 1 : 0, 95, 15.5);
    this.draw();
    if (moving > .0012 && this.seen) requestAnimationFrame(this.loop); else this.busy = false;
  };
  Stack.prototype.draw = function () {
    var s = this.s, R = Math.PI / 180, me = this, e = clamp(s.e, 0, 1.08);
    /* from a phone standing up (h=0) to a phone lying flat with its layers in the air (h=1) */
    var rx = mix(7, 61, s.h) + s.ty * 4, ry = mix(-23, 0, s.h) + s.tx * mix(12, 3, s.h), rz = mix(3, -37, s.h) + s.tx * mix(0, 7, s.h);
    var nx = Math.sin(ry * R), ny = -Math.sin(rx * R) * Math.cos(ry * R), nz = Math.cos(rx * R) * Math.cos(ry * R);
    function put(el, x, y, z, k, ax, ay, az) { el.style.transform = 'translate3d(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px,' + z.toFixed(1) + 'px) rotateX(' + ax.toFixed(2) + 'deg) rotateY(' + ay.toFixed(2) + 'deg) rotateZ(' + az.toFixed(2) + 'deg) scale(' + k.toFixed(4) + ')'; }
    var lift = this.gap * 3.4 * s.h;
    this.bodies.forEach(function (b, i) { var z = (-14 + i * 4.4 - lift * e) * s.k; put(b, s.x + nx * z, s.y + ny * z, nz * z, s.k, rx, ry, rz); });
    this.pls.forEach(function (p, i) {
      var up = 6 - i, ei = clamp(e * 1.5 - i * .083, 0, 1.06), z = (3 + up * 1.2 + (up + .9) * me.gap * ei - lift * e) * s.k, a = clamp(me.a[i], -.05, 1.05), q = ease(a);
      var hop = Math.sin(Math.PI * clamp(a, 0, 1)) * 60 * s.k, f = me.front;
      put(p, mix(s.x + nx * z, f.x + me.drag * .5, q), mix(s.y + ny * z, f.y, q) - hop, mix(nz * z, 380, q) + hop, mix(s.k, f.k * .875, q), mix(rx, s.ty * 7, q), mix(ry, s.tx * 11 + me.drag * .06, q), mix(rz, 0, q));
      p.style.setProperty('--e', clamp(ei, 0, 1).toFixed(3));
      var vis = GLASS[i] ? clamp(ei * 2.2, 0, 1) : 1; p.style.opacity = (vis * mix(1, mix(me.low, 1, q), clamp(s.dim, 0, 1))).toFixed(3);
    });
    this.stage.style.setProperty('--e', (clamp(e, 0, 1) * s.h).toFixed(3));
    var ap = e * s.h > .35; if (ap !== this.ap) { this.ap = ap; this.space.classList.toggle('apart', ap); }
  };
  Stack.prototype.watch = function () {
    var me = this;
    if (window.IntersectionObserver) new IntersectionObserver(function (x) { me.seen = x[0].isIntersecting; me.wake(); }).observe(this.stage);
    if (matchMedia('(hover:hover)').matches && !calm) addEventListener('pointermove', function (ev) { if (!me.seen || ev.pointerType === 'touch') return; me.t.tx = ev.clientX / innerWidth * 2 - 1; me.t.ty = -(ev.clientY / innerHeight * 2 - 1); me.wake(); }, { passive: true });
  };

  /* home: scroll takes it apart, then moves through the seven layers */
  var show = $('#show');
  function home() {
    var stage = $('.stage', show), stick = $('.stick', show), copy = $('.show-copy', show), menu = $('.menu', show), items = $$('.layers li', show);
    var st = new Stack(stage), vw, vh, wide, live, top0, len, E, L, idx = -2, dots = [];
    function place() {
      vw = root.clientWidth; vh = innerHeight; wide = vw >= 900; live = !calm && vh >= 540;
      show.classList.toggle('live', live); show.classList.toggle('calm', !live);
      if (!live) { st.gap = 62; st.t.e = st.t.h = 1; st.t.x = 0; st.t.k = Math.min(.92, vw / 640); st.t.y = 0; st.t.dim = 0; st.pick(-1); st.jump(); return; }
      vh = stick.clientHeight; top0 = show.offsetTop; len = show.offsetHeight - vh; E = vh * .95; L = (len - E - vh * .15) / 7; scroll(true);
    }
    function scroll(now) {
      if (!live) return;
      var y = clamp(scrollY - top0, 0, len + vh), e = ease((y - vh * .06) / (E * .86)), n = y < E ? -1 : Math.min(6, Math.floor((y - E) / L)), c = clamp(1 - y / (vh * .34), 0, 1), m = clamp((y - E * .52) / (E * .3), 0, 1);
      copy.style.opacity = c; copy.style.transform = 'translateY(' + (-(1 - c) * 70).toFixed(1) + 'px)'; copy.style.visibility = c > .01 ? '' : 'hidden';
      menu.style.opacity = m; menu.classList.toggle('up', m > .5);
      var t = st.t, f = st.front, k, copyH;
      if (wide) {
        k = Math.min(1, (vh - 120) / 590, vw / 1240); st.gap = 66; st.low = .8;
        var kk = Math.min(.84, (vh - 110) / 760, vw / 1680);
        t.x = mix(vw * .235, vw * .27, e); t.y = mix(24, 30, e); t.k = mix(k, kk, e);
        f.x = vw * .015; f.y = 24; f.k = Math.min(.96, (vh - 150) / 570, vw / 1330);
      } else {
        st.gap = 58; st.low = .5; copyH = copy.lastElementChild.offsetTop + copy.lastElementChild.offsetHeight + 68;
        var sheet = 268, room = vh - 104 - sheet, mid = 104 + room / 2 - vh / 2;
        k = Math.min(.86, vw / 400); t.x = mix(0, vw * .13, e); t.y = mix(Math.max(copyH + 26, vh * .7) + 280 * k - vh / 2, mid + 6, e); t.k = mix(k, Math.min(.72, vw / 610, room / 610), e);
        f.x = -vw * .1; f.y = mid + 18; f.k = Math.min(.92, room / 668, vw / 420);
      }
      t.e = e; t.h = e; t.dim = n < 0 ? 0 : 1;
      if (n !== idx) { idx = n; st.pick(n); var sh = Math.max(0, n); items.forEach(function (li, i) { li.classList.toggle('on', i === sh); }); dots.forEach(function (b, i) { b.classList.toggle('on', i === sh); if (i === sh) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); }); }
      if (now === true && !st.started) return; st.wake();
    }
    function go(i) { if (!live) return; i = clamp(i, 0, 6); scrollTo({ top: top0 + E + L * (i + .4), behavior: 'instant' }); }
    /* small-screen controls */
    var box = $('.dots', show), span = d.createElement('span'), b;
    function btn(label, fn, text) { var x = d.createElement('button'); x.type = 'button'; x.setAttribute('aria-label', label); if (text) x.textContent = text; x.addEventListener('click', fn); return x; }
    items.forEach(function (li, i) { b = btn($('h3', li).textContent.trim(), function () { go(i); }); dots.push(b); span.appendChild(b); $('h3 button', li).addEventListener('click', function () { go(i); }); li.addEventListener('focusin', function () { if (live && idx !== i) go(i); }); });
    box.appendChild(btn('Previous layer', function () { go(Math.max(0, idx) - 1); }, 'Back')); box.appendChild(span); box.appendChild(btn('Next layer', function () { go(Math.max(0, idx) + 1); }, 'Next'));
    menu.addEventListener('keydown', function (ev) { var k = ev.key, n = k === 'ArrowDown' || k === 'ArrowRight' ? 1 : k === 'ArrowUp' || k === 'ArrowLeft' ? -1 : 0; if (!n || !live) return; ev.preventDefault(); var to = clamp(Math.max(0, idx) + n, 0, 6); go(to); if (wide) $('h3 button', items[to]).focus({ preventScroll: true }); });
    /* flick or tap the layers themselves */
    var x0 = null, y0, moved, t0, hit;
    stage.addEventListener('pointerdown', function (ev) { x0 = ev.clientX; y0 = ev.clientY; t0 = ev.timeStamp; moved = false; hit = ev.target.closest('.pl'); });
    addEventListener('pointermove', function (ev) { if (x0 === null) return; var dx = ev.clientX - x0; if (Math.abs(dx) > 8) moved = true; if (moved && idx >= 0) { st.drag = clamp(dx, -260, 260); st.wake(); } }, { passive: true });
    function end(ev) {
      if (x0 === null) return; var dx = ev.clientX - x0, fast = Math.abs(dx) / Math.max(1, ev.timeStamp - t0) > .35; x0 = null; st.drag = 0; st.wake();
      if (ev.type === 'pointercancel') return;
      if (moved && (Math.abs(dx) > 70 || (fast && Math.abs(dx) > 24))) go((idx < 0 ? -1 : idx) + (dx < 0 ? 1 : -1));
      else if (!moved && hit && Math.abs(ev.clientY - y0) < 10) go(hit.dataset.i === undefined ? 0 : +hit.dataset.i === idx ? (idx + 1) % 7 : +hit.dataset.i);
    }
    addEventListener('pointerup', end); addEventListener('pointercancel', end);
    d.addEventListener('click', function (ev) { var a = ev.target.closest('a[href$="#services"]'); if (a && live && a.pathname === location.pathname) { ev.preventDefault(); shut(); go(0); } });
    /* your name on it */
    var biz = $('#try-name'), tr = $('#try-trade');
    if (biz) { biz.value = keep.get('ndd-biz'); if (keep.get('ndd-trade')) tr.value = keep.get('ndd-trade');
      var put = function () { keep.set('ndd-biz', biz.value.trim()); keep.set('ndd-trade', tr.value); st.name(); var f = $('#f-business'); if (f && !f.dataset.own) f.value = biz.value.trim(); };
      biz.addEventListener('input', put); tr.addEventListener('change', put); $('.tryit').addEventListener('submit', function (ev) { ev.preventDefault(); biz.blur(); go(0); }); }
    var w = 0; addEventListener('resize', function () { if (root.clientWidth === w && live && !wide) return; w = root.clientWidth; place(); }); addEventListener('scroll', scroll, { passive: true });
    if (d.fonts && d.fonts.ready) d.fonts.ready.then(function () { scroll(true); st.wake(); });
    w = root.clientWidth; place();
    if (live) { st.jump(); st.s.e = 1.05; st.s.h = Math.max(st.t.h, .55); st.s.y = st.t.y - 40; st.draw(); st.started = true; }
    st.watch(); requestAnimationFrame(function () { st.space.classList.add('in'); setTimeout(function () { st.wake(); }, 260); });
    if (location.hash === '#services') setTimeout(function () { go(0); }, 60);
  }

  /* other pages: the same object, holding up the layer that page is about */
  function still(stage) {
    var st = new Stack(stage), n = +stage.dataset.layer;
    function place() {
      var w = stage.clientWidth, h = stage.clientHeight, k = Math.min(.8, w / 660, h / 700);
      st.gap = 58; st.t.h = st.t.e = 1; st.t.dim = 1; st.t.k = k; st.t.x = w * .13; st.t.y = 10; st.front = { x: -w * .17, y: 0, k: Math.min(.86, w / 480, (h - 40) / 590) };
    }
    place(); st.pick(n);
    if (calm) st.jump(); else { st.jump(); st.a = [0, 0, 0, 0, 0, 0, 0]; st.s.e = 0; st.s.h = .3; st.draw(); }
    st.watch(); requestAnimationFrame(function () { st.space.classList.add('in'); if (!calm) st.wake(); });
    addEventListener('resize', function () { place(); calm ? st.jump() : st.wake(); });
  }

  /* ---------- header, menu, sunrise ---------- */
  var top = $('.top'), track = $('.track'), links = $('.links'), burger = $('.burger'), dawn = $('.dawn'), day = $('[data-day]'), close = $('.close');
  function shut() { if (burger) { burger.setAttribute('aria-expanded', 'false'); links.classList.remove('open'); } }
  if (burger) {
    burger.addEventListener('click', function () { var o = burger.getAttribute('aria-expanded') !== 'true'; burger.setAttribute('aria-expanded', String(o)); links.classList.toggle('open', o); });
    links.addEventListener('click', function (e) { if (e.target.closest('a')) shut(); });
    d.addEventListener('keydown', function (e) { if (e.key === 'Escape' && links.classList.contains('open')) { shut(); burger.focus(); } });
  }
  /* the sunrise headline comes up a letter at a time, with the sun */
  if (dawn && !calm) { var h2 = $('h2', dawn), txt = h2.textContent, len = txt.length, c = 0; h2.setAttribute('aria-label', txt); h2.innerHTML = '<span aria-hidden="true">' + txt.split(' ').map(function (w) { var o = w.split('').map(function (ch) { return '<i style="--n:' + (.02 + .6 * c++ / len).toFixed(3) + '">' + ch + '</i>'; }).join(''); c++; return '<span class="w">' + o + '</span>'; }).join(' ') + '</span>'; }
  var due = false;
  function paint() {
    due = false; var h = root.scrollHeight - innerHeight, a = day ? day.getBoundingClientRect().top : 1e6, z = close ? close.getBoundingClientRect().top : 1e6;
    top.classList.toggle('is-day', a < 60 && z > 60); track.style.setProperty('--p', h > 0 ? clamp(scrollY / h, 0, 1).toFixed(4) : 0);
    if (dawn && !calm) { var r = dawn.getBoundingClientRect(); if (r.top < innerHeight && r.bottom > 0) dawn.style.setProperty('--s', ease((innerHeight * .75 - r.top) / (innerHeight * .85)).toFixed(3)); }
  }
  addEventListener('scroll', function () { if (!due) { due = true; requestAnimationFrame(paint); } }, { passive: true }); addEventListener('resize', paint);
  if (window.IntersectionObserver) { var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { $$('.wipe,.relay', e.target).concat(e.target).forEach(function (x) { x.classList.add('seen'); }); io.unobserve(e.target); } }); }, { rootMargin: '0px 0px -12% 0px' }); $$('.wipe,.relay').forEach(function (x) { io.observe(x.parentNode); }); } else $$('.wipe,.relay').forEach(function (x) { x.classList.add('seen'); });
  paint();
  if (show) home(); $$('.stage[data-layer]').forEach(still);

  /* ---------- design demos filter ---------- */
  var chips = $$('.chips button'); chips.forEach(function (c) { c.addEventListener('click', function () { var n = 0; chips.forEach(function (x) { x.setAttribute('aria-pressed', String(x === c)); }); $$('.grid8>li').forEach(function (l) { l.hidden = c.dataset.f !== 'all' && l.dataset.cat !== c.dataset.f; if (!l.hidden) n++; }); $('#count').textContent = 'Showing ' + n + ' of 8'; }); });

  /* ---------- message form: writes the email or text, the visitor sends it ---------- */
  var form = $('#ask'); if (!form) return;
  var status = $('#status'), biz = $('#f-business'), need = $('#f-needs'), box = $('#preview'), fields = $$('input[name],textarea[name]', form).filter(function (f) { return f.name !== 'company_url'; });
  var want = new URLSearchParams(location.search).get('theme'), draft = {}; try { draft = JSON.parse(keep.get('ndd-draft') || '{}'); } catch (e) {}
  fields.forEach(function (f) { if (typeof draft[f.name] === 'string') f.value = draft[f.name]; f.addEventListener('input', function () { f.dataset.own = 1; f.removeAttribute('aria-invalid'); save(); }); });
  if (!biz.value) biz.value = keep.get('ndd-biz'); if (want) $('#f-design').value = want.slice(0, 80);
  function save() { var v = {}; fields.forEach(function (f) { if (f.value) v[f.name] = f.value; }); keep.set('ndd-draft', JSON.stringify(v)); }
  function text() { var g = function (n, z) { return form.elements[n].value.trim() || z; }; return ['Name: ' + g('name', 'Not provided'), 'Business: ' + g('business', ''), 'Website: ' + g('website', 'None yet'), 'Phone: ' + g('phone', 'Not provided'), 'Design: ' + g('design', 'Help me choose'), '', 'What I need:', g('needs', '')].join('\n'); }
  function preview() { box.value = text(); box.parentNode.hidden = false; }
  $('#copy').addEventListener('click', function () { preview(); (navigator.clipboard ? navigator.clipboard.writeText(text()) : Promise.reject()).then(function () { status.textContent = 'Copied. Paste it into a text to (732) 856-1662 or an email to ' + EMAIL + '.'; }, function () { box.focus(); box.select(); status.textContent = 'Select the message below and copy it.'; }); });
  $('#clear').addEventListener('click', function () { form.reset(); keep.set('ndd-draft', ''); box.parentNode.hidden = true; status.textContent = 'Cleared.'; });
  form.addEventListener('submit', function (e) {
    e.preventDefault(); if (form.elements.company_url.value) return;
    var miss = [biz, need].filter(function (f) { return !f.value.trim(); });
    if (miss.length) { miss.forEach(function (f) { f.setAttribute('aria-invalid', 'true'); }); miss[0].focus(); status.textContent = 'Add your business name and a short note, then try again.'; return; }
    preview(); save(); var sms = e.submitter && e.submitter.value === 'text', body = encodeURIComponent(text());
    location.href = sms ? 'sms:' + PHONE + '?&body=' + body : 'mailto:' + EMAIL + '?subject=' + encodeURIComponent('Website for ' + biz.value.trim()) + '&body=' + body;
    status.textContent = (sms ? 'Your text app' : 'Your email app') + ' should open with the message ready. Press send there. If nothing opens, use Copy message.';
  });
})();
