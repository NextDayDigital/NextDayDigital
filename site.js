/* Next Day Digital. No libraries. Pages read fully without this file. */
(function () {
  'use strict';
  var d = document, root = d.documentElement, calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s, c) { return (c || d).querySelector(s); }, $$ = function (s, c) { return [].slice.call((c || d).querySelectorAll(s)); };
  var clamp = function (v, a, b) { return v < a ? a : v > b ? b : v; }, mix = function (a, b, t) { return a + (b - a) * t; };
  var ease = function (t) { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); };
  var PHONE = '+17328561662', EMAIL = 'lalfanodesign@gmail.com';
  var keep = { get: function (k) { try { return sessionStorage.getItem(k) || ''; } catch (e) { return ''; } }, set: function (k, v) { try { v ? sessionStorage.setItem(k, v) : sessionStorage.removeItem(k); } catch (e) {} } };

  $$('[data-year]').forEach(function (x) { x.textContent = Math.max(2026, new Date().getFullYear()); });

  /* ---------- the take-apart ----------
     Seven finished screens are stacked in a phone. Each one's place is worked out here and written as a
     single transform with its own perspective, so the browser only slides flat pictures around: no page
     layout while you scroll, and no 3D sorting that could make the layers flicker. */
  var TRADES = {
    landscaping: { h: 'Yards done right, every season.', c: 'Get a quote', s: 'landscaper', k: 'Landscaping', p: 'Mowing, planting, patios and cleanups.', w: 'What we do', i: 'One crew for the whole yard, from the first cut to the last stone.', l: [['Weekly mowing', 'Cut, edged and blown clean'], ['Beds and planting', 'Plants that like it here'], ['Patios and paths', 'Stone, pavers and edging']], n: 'Patio and new beds' },
    contractor: { h: 'The crew that calls you back.', c: 'Ask for an estimate', s: 'contractor', k: 'General contractor', p: 'Repairs, additions and new builds.', w: 'Our work', i: 'We show up when we said we would, and you know the plan before we start.', l: [['Additions', 'More room, same house'], ['Remodels', 'Kitchens, baths and floors'], ['Repairs', 'Small jobs are welcome']], n: 'Kitchen remodel' },
    restaurant: { h: 'Tonight’s menu is up.', c: 'See the menu', s: 'restaurant', k: 'Restaurant', p: 'Dinner, wine and a table for you.', w: 'The menu', i: 'It changes with what came in this morning.', l: [['Truffle fettuccine', 'Parmesan, black pepper'], ['Seared scallops', 'Herb butter, greens'], ['Strip steak', 'Warm farro, squash']], n: 'Table for four, Friday' },
    bakery: { h: 'Baked this morning.', c: 'Order for pickup', s: 'bakery', k: 'Bakery', p: 'Bread, pastry and cakes to order.', w: 'On the shelf', i: 'We bake early, and when it’s gone, it’s gone.', l: [['Butter croissants', 'Out of the oven at seven'], ['Cinnamon rolls', 'With the good icing'], ['Country sourdough', 'Sliced if you ask']], n: 'Birthday cake, Saturday' },
    salon: { h: 'Your chair is open.', c: 'Book a visit', s: 'hair salon', k: 'Hair salon', p: 'Cuts, color and care.', w: 'Services', i: 'Take your time. We’ll talk it through before we pick up the scissors.', l: [['Cut and style', 'Wash and blowout included'], ['Color', 'Roots, gloss and balayage'], ['Nails', 'Manicure and pedicure']], n: 'Cut and color, Thursday' },
    auto: { h: 'Clean enough to eat in.', c: 'Book a detail', s: 'auto detailing', k: 'Auto detailing', p: 'Interior, exterior and paint.', w: 'Packages', i: 'Drop it off dirty. Pick it up looking like the day you bought it.', l: [['Inside', 'Seats, vents, carpet, glass'], ['Outside', 'Hand wash, wheels and wax'], ['Paint', 'Polish and coating']], n: 'Full detail, Tuesday' },
    gym: { h: 'Start where you are.', c: 'See class times', s: 'gym', k: 'Gym', p: 'Classes, coaching and open floor.', w: 'Classes', i: 'Nobody here started strong. Come as you are and we’ll show you the lifts.', l: [['Strength', 'Barbell basics, small groups'], ['Conditioning', 'Hard, fast and done by seven'], ['Open floor', 'Your own plan, your own pace']], n: 'First class, Monday' },
    office: { h: 'Clear answers, no jargon.', c: 'Ask a question', s: 'accountant', k: 'Accounting', p: 'Taxes, books and planning.', w: 'How we help', i: 'You’ll talk to the same person every time, in words that make sense.', l: [['Taxes', 'Personal and business'], ['Bookkeeping', 'Clean books every month'], ['Planning', 'Know what’s coming']], n: 'Question about taxes' },
    portfolio: { b: 'Your Name', h: 'Good work, easy to find.', c: 'See my work', s: 'designer', k: 'Designer', p: 'Posters, packaging and books.', w: 'Selected work', i: 'Three projects: the problem, what I did and how it turned out.', l: [['River run', 'Poster, shirts and signs'], ['Corner market', 'New name and paper bags'], ['Pocket bird guide', 'Written, drawn and printed']], n: 'A project for spring', t: ['Work', 'About', 'Email'], o: 'Resume and LinkedIn inside' }
  };
  var TOP = '<header><b data-biz data-fit></b><i class="bar"></i></header>', FOOT = '<footer><b data-biz data-fit></b><i data-url data-fit></i></footer>';
  var FACES = [
    TOP + '<div class="ph" data-ph="1"><strong data-t="h"></strong><p data-t="p"></p></div><div class="pad"><span class="cta" data-t="c"></span><div class="tap spot"><i>Call</i><i>Text</i><i>Map</i></div></div><p class="hrs">Open today until 6</p>',
    TOP + '<div class="ph low" data-ph="3"></div><div class="pad grow"><div class="spot"><h4 data-t="w"></h4><p data-t="i"></p></div><ul class="list"></ul></div>' + FOOT,
    TOP + '<div class="ph tall" data-ph="2"><strong data-t="h"></strong></div><div class="duo"><div class="ph" data-ph="1"></div><div class="ph" data-ph="3"></div></div><div class="kit spot"><b>Aa</b><i></i><i></i><i></i><i></i></div>',
    '<div class="find"><div class="q"><span data-t="s"></span>&nbsp;near me</div><div class="tabs"><i>All</i><i>Maps</i><i>Images</i></div><div class="map"><i></i></div><div class="res spot"><div class="ph" data-ph="1"></div><div><b data-biz data-fit></b><span data-t="k"></span><em>Open now</em></div></div><div class="tap"><i>Call</i><i>Directions</i><i>Website</i></div><div class="hit"><small data-url data-fit></small><b data-biz data-fit></b><span data-t="p"></span></div></div>',
    TOP + '<div class="ph low" data-ph="1"></div><div class="pad grow done"><i class="ok"></i><h4>Thanks, we got it.</h4><div class="card"><small>Your request</small><b data-t="n"></b></div><ol class="spot"><li>Reply sent to the customer</li><li>New line in your list</li><li>Reminder set for you</li></ol></div>' + FOOT,
    TOP + '<div class="ph low" data-ph="2"><em class="tag">New photo</em></div><div class="pad grow hours"><h4>Hours</h4><dl><dt>Mon to Fri</dt><dd>8 to 6</dd></dl><dl class="spot"><dt>Saturday <em class="tag">Updated</em></dt><dd>9 to 2</dd></dl><dl><dt>Sunday</dt><dd>Closed</dd></dl><p class="saved">Saved and backed up</p></div>' + FOOT,
    '<div class="url spot"><i></i><b data-url data-fit></b></div><div class="ph tall name" data-ph="2"><b data-biz data-fit></b><p data-t="p"></p></div><div class="pad grow"><ol><li>Online, day and night</li><li>Secure connection</li><li>The name belongs to you</li></ol></div>' + FOOT
  ];

  /* ---------- personalize ----------
     Each choice only sets the style values the seven screens already share. Any color a visitor picks is turned into a
     full set here, and the text colors are worked out from it, so the sample can always be read. */
  var FONTS = { classic: ['Classic', '"T Landscaping",Georgia,serif', 700, 1, '-.01em'], clean: ['Clean', '"Mona",Arial,sans-serif', 750, .96, '-.02em'], bold: ['Bold', '"T Contractor",Arial,sans-serif', 800, .94, '-.03em'], elegant: ['Elegant', '"T Restaurant",Georgia,serif', 600, 1.24, '0'], warm: ['Warm', '"T Bakery",Georgia,serif', 600, 1.12, '-.02em'], formal: ['Formal', '"T Salon",Georgia,serif', 600, .92, '.03em'], tall: ['Tall', '"T Auto",Impact,sans-serif', 400, 1.3, '.03em', 'uppercase'] };
  var HUES = { '#2f6b3f': 'Forest', '#0f766e': 'Teal', '#1b6ca8': 'Ocean', '#27408b': 'Navy', '#7a3e78': 'Plum', '#b4354a': 'Cherry', '#c4532d': 'Clay', '#f08a24': 'Orange', '#e0b030': 'Gold', '#3a3f45': 'Charcoal' };
  var PICKS = { t: { light: 'Light', dark: 'Dark' }, s: { small: 'Small', large: 'Large', xl: 'Extra large' }, r: { square: 'Square', soft: 'Soft', round: 'Round' }, p: { 2: '2', 3: '3' } }, SIZE = { small: .92, large: 1.1, xl: 1.2 }, EDGE = { square: '0px', soft: '10px', round: '99px' };
  var look = { c: '', t: '', f: '', s: '', r: '', p: '' };
  try { var old = JSON.parse(keep.get('ndd-look') || '{}'); if (/^#[0-9a-f]{6}$/.test(old.c)) look.c = old.c; if (FONTS.hasOwnProperty(old.f)) look.f = old.f; for (var pk in PICKS) if (PICKS[pk].hasOwnProperty(old[pk])) look[pk] = old[pk]; } catch (e) {}
  function rgb(x) { x = x.trim().replace('#', ''); if (x.length < 6) x = x.replace(/./g, '$&$&'); return [0, 2, 4].map(function (i) { return parseInt(x.substr(i, 2), 16) / 255; }); }
  function lum(x) { var c = rgb(x).map(function (v) { return v <= .04045 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); }); return .2126 * c[0] + .7152 * c[1] + .0722 * c[2]; }
  function against(a, b) { a = lum(a); b = lum(b); return (Math.max(a, b) + .05) / (Math.min(a, b) + .05); }
  function hsl(x) { var c = rgb(x), a = Math.max.apply(0, c), b = Math.min.apply(0, c), m = a - b, l = (a + b) / 2, h = !m ? 0 : a === c[0] ? (c[1] - c[2]) / m % 6 : a === c[1] ? (c[2] - c[0]) / m + 2 : (c[0] - c[1]) / m + 4; return [(h * 60 + 360) % 360, m ? m / (1 - Math.abs(2 * l - 1)) : 0, l]; }
  function hex(h, s, l) { l = clamp(l, 0, 1); var a = s * Math.min(l, 1 - l); return '#' + [0, 8, 4].map(function (n) { var k = (n + h / 30) % 12; return ('0' + Math.round(255 * (l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1)))).toString(16)).slice(-2); }).join(''); }
  /* move a color lighter or darker until it stands out enough */
  function until(x, bg, need, up) { var q = hsl(x), n = 0, y = x; while (against(y, bg) < need && n++ < 40) { q[2] += up ? .025 : -.025; y = hex(q[0], q[1], q[2]); } return y; }
  function palette(x, dark) {
    var q = hsl(x), h = q[0], s = function (m) { return Math.min(q[1], m); }, v = dark
      ? { bg: hex(h, s(.25), .085), fg: hex(h, s(.2), .95), mu: hex(h, s(.14), .71), ru: hex(h, s(.18), .23), sf: hex(h, s(.2), .135), ik: hex(h, s(.3), .045), 'if': hex(h, s(.2), .95) }
      : { bg: hex(h, s(.38), .967), fg: hex(h, s(.38), .125), mu: hex(h, s(.2), .36), ru: hex(h, s(.28), .86), sf: '#ffffff', ik: hex(h, s(.45), .14), 'if': hex(h, s(.35), .955) };
    v.ac = until(x, v.bg, dark ? 2.6 : 1.4, dark); v.oa = against(v.ac, '#ffffff') >= 4.5 ? '#ffffff' : '#000000'; v.tk = until(v.ac, v.bg, 3, dark); return v;
  }
  var SETS = ['bg', 'fg', 'mu', 'ru', 'sf', 'ac', 'oa', 'ik', 'if', 'tk', 'fd', 'fw', 'fz', 'ls', 'tt', 'r', 'ts'];
  function dress(sp, k) {
    var z = sp.style, v = {}, F = FONTS[k.f]; SETS.forEach(function (n) { z.removeProperty('--' + n); });
    if (k.c || k.t) { var cs = getComputedStyle(sp), was = lum(cs.getPropertyValue('--bg')) < .2, dark = k.t ? k.t === 'dark' : was; if (k.c || dark !== was) v = palette(k.c || cs.getPropertyValue('--ac').trim(), dark); }
    if (F) { v.fd = F[1]; v.fw = F[2]; v.fz = F[3]; v.ls = F[4]; v.tt = F[5] || 'none'; }
    if (k.r) v.r = EDGE[k.r]; if (k.s) v.ts = SIZE[k.s];
    for (var n in v) z.setProperty('--' + n, v[n]);
  }
  function lookText() { var a = []; if (look.c) a.push(HUES[look.c] ? HUES[look.c] + ' colors' : 'my own color (' + look.c + ')'); if (look.t) a.push(look.t + ' background'); if (look.f) a.push(FONTS[look.f][0] + ' font'); if (look.s) a.push(PICKS.s[look.s].toLowerCase() + ' text'); if (look.r) a.push(look.r + ' corners'); if (look.p) a.push('photo ' + look.p); return a.join(', '); }

  function Stack(stage) {
    var space = d.createElement('div'), pls = [], bodies = [], i, el;
    space.className = 'space'; stage.setAttribute('aria-hidden', 'true'); stage.appendChild(space);
    for (i = 0; i < 2; i++) { el = d.createElement('div'); el.className = 'pl body' + (i < 1 ? ' edge' : ''); el.style.zIndex = i + 1; space.appendChild(el); bodies.push(el); }
    for (i = 6; i >= 0; i--) { el = d.createElement('div'); el.className = 'pl'; el.innerHTML = '<div class="pg g' + i + '">' + FACES[i] + '</div>'; el.dataset.i = i; space.appendChild(el); pls[i] = el; }
    this.stage = stage; this.space = space; this.pls = pls; this.bodies = bodies; this.zi = []; this.trade = stage.dataset.trade;
    this.a = [0, 0, 0, 0, 0, 0, 0]; this.va = [0, 0, 0, 0, 0, 0, 0];
    this.s = { e: 1, x: 0, y: 0, k: 1, h: 0, tx: 0, ty: 0, m: 0 }; this.v = {}; this.t = { e: 1, x: 0, y: 0, k: 1, h: 0, tx: 0, ty: 0, m: 0 };
    this.on = -1; this.front = { x: 0, y: 0, k: 1 }; this.gap = 64; this.last = 0; this.busy = false; this.seen = true; this.drag = 0; this.pull = 0;
    this.name();
    var me = this; this.loop = function (n) { me.step(n); };
  }
  Stack.prototype.name = function () {
    var biz = keep.get('ndd-biz') || 'Your Business', tr = keep.get('ndd-trade'), sp = this.space, me = this, k = look; if (this.stage.hasAttribute('data-only')) { if (tr !== this.trade) { biz = TRADES[this.trade].b || 'Your Business'; k = {}; } tr = this.trade; } if (!TRADES[tr]) tr = TRADES[this.trade] ? this.trade : 'landscaping';
    var T = TRADES[tr], url = (biz.toLowerCase().normalize('NFD').replace(/[^a-z0-9]/g, '') || 'yourbusiness') + '.com';
    $$('[data-biz]', sp).forEach(function (x) { x.textContent = biz; }); $$('[data-url]', sp).forEach(function (x) { x.textContent = url; });
    var shot = +k.p || 1, other = this.now !== tr; this.now = tr;
    if (shot !== this.shot || other) { this.shot = shot; this.pics = false; $('.g0 .ph', sp).style.backgroundImage = pic(tr, shot); if (this.deep) this.photos(); }
    if (other) {
      sp.dataset.trade = tr;
      $$('[data-t]', sp).forEach(function (x) { x.textContent = T[x.dataset.t]; });
      $$('.g0 .tap i', sp).forEach(function (x, i) { x.textContent = (T.t || ['Call', 'Text', 'Map'])[i]; }); $('.g0 .hrs', sp).textContent = T.o || 'Open today until 6';
      $('.list', sp).innerHTML = T.l.map(function (r) { return '<li><b>' + r[0] + '</b><span>' + r[1] + '</span></li>'; }).join('');
    }
    dress(sp, k);
    /* long names shrink to fit instead of being cut off */
    function fit() {
      /* bigger text that would spill out of a screen comes down a little on that screen */
      $$('.pg', sp).forEach(function (g, n) {
        g.style.removeProperty('--ts'); if (n === 3 || !(k.s || k.f)) return;
        var ts = SIZE[k.s] || 1, low = Math.min(ts, 1) - .1, parts = $$('.pad,.ph,.cta,.tap i,header', g).concat(g);
        while (ts > low && parts.some(function (x) { return x.scrollHeight > x.clientHeight + 1 || x.scrollWidth > x.clientWidth + 1; })) { ts -= .03; g.style.setProperty('--ts', ts.toFixed(2)); }
      });
      $$('[data-fit]', sp).forEach(function (x) {
        var z = x.style; z.fontSize = z.whiteSpace = z.lineHeight = '';
        var cs = getComputedStyle(x), base = parseFloat(cs.fontSize), pad = parseFloat(cs.paddingLeft) + parseFloat(cs.paddingRight), w = x.clientWidth - pad, n = x.scrollWidth - pad, r = w / n, size, i;
        if (n <= w || w <= 0) return;
        if (r > .7 || !x.hasAttribute('data-biz') || !/\s/.test(biz)) { z.fontSize = (base * r * .97).toFixed(2) + 'px'; return; }
        /* very long: two lines at a size you can still read */
        z.whiteSpace = 'normal'; z.lineHeight = 1.18; size = base * Math.min(.8, r * 1.9);
        for (i = 0; i < 12; i++) { z.fontSize = size.toFixed(2) + 'px'; if (x.scrollWidth <= x.clientWidth && x.scrollHeight < size * 1.18 * 2.4) break; size *= .94; }
      });
    }
    fit(); if (d.fonts && d.fonts.load) { var c = getComputedStyle($('.g0 header b', sp)); d.fonts.load(c.fontWeight + ' 20px ' + c.fontFamily.split(',')[0], biz).then(fit, fit); }
  };
  Stack.prototype.photos = function () { this.deep = true; if (this.pics) return; this.pics = true; var tr = this.now, me = this; $$('[data-ph]', this.space).forEach(function (x) { x.style.backgroundImage = pic(tr, (+x.dataset.ph + me.shot - 2) % 3 + 1); }); };
  function pic(tr, n) { return 'url(/img/stack/' + tr + (n > 1 ? '-' + n : '') + '.webp)'; }
  Stack.prototype.pick = function (n) { if (n === this.on) return; this.on = n; this.pls.forEach(function (p, i) { p.classList.toggle('on', i === n); }); this.wake(); };
  Stack.prototype.wake = function () { if (!this.busy && this.seen) { this.busy = true; this.last = 0; requestAnimationFrame(this.loop); } };
  Stack.prototype.jump = function () { for (var k in this.t) { this.s[k] = this.t[k]; this.v[k] = 0; } for (var i = 0; i < 7; i++) { this.a[i] = i === this.on ? 1 : 0; this.va[i] = 0; } this.draw(); };
  var KEYS = ['e', 'x', 'y', 'k', 'h', 'tx', 'ty', 'm'];
  Stack.prototype.step = function (now) {
    var dt = this.last ? Math.min(.034, (now - this.last) / 1000) : .016, moving = 0, me = this; this.last = now;
    function spring(o, v, key, to, k, c) { var x = o[key], w = v[key] || 0, n; for (n = 0; n < 3; n++) { w += (k * (to - x) - c * w) * dt / 3; x += w * dt / 3; } o[key] = x; v[key] = w; var big = key === 'x' || key === 'y' ? .01 : 1; moving = Math.max(moving, Math.abs(to - x) * big, Math.abs(w) * big * .2); }
    KEYS.forEach(function (k) { spring(me.s, me.v, k, me.t[k], 190, 27); });
    for (var i = 0; i < 7; i++) spring(this.a, this.va, i, i === this.on ? 1 : 0, 150, 23);
    this.draw();
    if (moving > .0015 && this.seen) requestAnimationFrame(this.loop); else this.busy = false;
  };
  Stack.prototype.draw = function () {
    var s = this.s, R = Math.PI / 180, me = this, e = clamp(s.e, 0, 1.05);
    /* from a phone standing up (h=0) to a phone lying flat with its screens in the air (h=1) */
    var rx = mix(6, 58, s.h) + s.ty * 3, ry = mix(-20, 0, s.h) + s.tx * mix(9, 2, s.h), rz = mix(2.5, -38, s.h) + s.tx * mix(0, 5, s.h), face = 1 - .8 * s.m; rx *= face; ry *= face; rz *= face;
    var nx = Math.sin(ry * R), ny = -Math.sin(rx * R) * Math.cos(ry * R), nz = Math.cos(rx * R) * Math.cos(ry * R);
    function put(el, x, y, z, k, ax, ay, az) { el.style.transform = 'perspective(1700px) translate3d(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px,' + z.toFixed(1) + 'px) rotateX(' + ax.toFixed(2) + 'deg) rotateY(' + ay.toFixed(2) + 'deg) rotateZ(' + az.toFixed(2) + 'deg) scale(' + k.toFixed(4) + ')'; }
    var lift = this.gap * 3.4 * s.h;
    this.bodies.forEach(function (b, i) { var z = (-12 + i * 11 - lift * e) * s.k; put(b, s.x + nx * z, s.y + ny * z, nz * z, s.k, rx, ry, rz); });
    this.pls.forEach(function (p, i) {
      var up = 6 - i, ei = clamp(e * 1.5 - i * .083, 0, 1.03), z = (1 + (up + .9) * me.gap * ei - lift * e) * s.k, a = clamp(me.a[i], 0, 1.03), q = ease(a), show = i === 0 || ei > .015 || a > .01;
      if (show !== p.show) { p.show = show; p.style.visibility = show ? '' : 'hidden'; }
      if (!show) return;
      var f = me.front, hop = Math.sin(Math.PI * Math.min(a, 1)) * 34 * s.k;
      put(p, mix(s.x + nx * z, f.x + me.drag * .5, q), mix(s.y + ny * z, f.y + me.pull, q) - hop, mix(nz * z, 0, q), mix(s.k, f.k, q), mix(rx, s.ty * 5, q), mix(ry, s.tx * 8 + me.drag * .05, q), mix(rz, 0, q));
      var zi = a > .42 ? (i === me.on ? 30 : 25) : 10 - i; if (zi !== me.zi[i]) { me.zi[i] = zi; p.style.zIndex = zi; }
    });
    if (this.tick) this.tick();
  };
  Stack.prototype.watch = function () {
    var me = this;
    if (window.IntersectionObserver) new IntersectionObserver(function (x) { me.seen = x[0].isIntersecting; me.wake(); }).observe(this.stage);
    if (matchMedia('(hover:hover)').matches && !calm) addEventListener('pointermove', function (ev) { if (!me.seen || ev.pointerType === 'touch') return; me.t.tx = ev.clientX / innerWidth * 2 - 1; me.t.ty = -(ev.clientY / innerHeight * 2 - 1); me.wake(); }, { passive: true });
  };

  /* home: scroll takes it apart, then moves through the seven layers.
     On a touch screen each layer is a stop, so one swipe is always one layer. With a wheel or trackpad
     the layers still change one at a time, even when the page is moving fast. */
  var show = $('#show'), snapping = matchMedia('(hover:none) and (pointer:coarse)').matches || /[?&]swipe=1/.test(location.search);
  function home() {
    var stage = $('.stage', show), stick = $('.stick', show), copy = $('.show-copy', show), menu = $('.menu', show), items = $$('.layers li', show);
    var st = new Stack(stage), vw, vh, wide, live, top0, E, S, copyH = 0, sheet = 218, idx = -2, want = -1, timer = 0, dots = [], stops = [], rest = d.createElement('div');
    rest.className = 'stop'; rest.style.bottom = 0; for (var q = 0; q < 8; q++) { stops.push(d.createElement('div')); stops[q].className = 'stop'; show.appendChild(stops[q]); } d.body.appendChild(rest);
    /* an open keyboard makes the phone nudge the page; that is not a swipe, so the top stays put until the box is closed */
    var hold = false, letgo = 0;
    /* Safari moves the page to a stop as soon as stops exist, even while it is still loading. So there are no stops
       until the visitor touches the page, and until then a page opened without a #section stays at the top. */
    var touched = false, nav = performance.getEntriesByType && performance.getEntriesByType('navigation')[0], fresh = !location.hash && !(nav && nav.type === 'back_forward');
    if (fresh && 'scrollRestoration' in history) { history.scrollRestoration = 'manual'; addEventListener('pagehide', function () { history.scrollRestoration = 'auto'; }); }
    function snaps() { root.classList.toggle('snap', !!live && snapping && touched && !hold); }
    function toTop() { if (fresh && !touched && scrollY > 0) scrollTo({ top: 0, behavior: 'instant' }); }
    ['touchstart', 'pointerdown', 'wheel', 'keydown'].forEach(function (n) { addEventListener(n, function () { if (!touched) { touched = true; snaps(); } }, { passive: true, capture: true }); });
    function free(home) { clearTimeout(letgo); if (!hold) return; hold = false; if (home && scrollY - top0 < E * .7) scrollTo({ top: 0, behavior: 'instant' }); snaps(); scroll(); }
    function place() {
      vw = root.clientWidth; vh = innerHeight; wide = vw >= 900; live = !calm && vh >= 480;
      show.classList.toggle('live', live); show.classList.toggle('calm', !live); if (!live) snaps();
      if (!live) { show.style.height = ''; st.photos(); st.gap = 62; st.t.e = st.t.h = 1; st.t.x = 0; st.t.k = Math.min(.92, vw / 640); st.t.y = 0; st.pick(-1); st.jump(); return; }
      vh = stick.clientHeight; E = Math.round(vh * (snapping ? .8 : .9)); S = Math.round(vh * (snapping ? .62 : .58));
      show.style.height = E + S * 6 + (snapping ? 0 : Math.round(S * .5)) + vh + 'px'; top0 = show.offsetTop;
      stops.forEach(function (x, i) { x.style.top = (i ? E + S * (i - 1) : 0) + 'px'; x.style.height = '1px'; }); rest.style.top = top0 + show.offsetHeight + 'px'; snaps(); toTop();
      copyH = copy.lastElementChild.offsetTop + copy.lastElementChild.offsetHeight + 68; sheet = wide ? 0 : Math.max.apply(0, items.map(function (x) { return x.offsetHeight; })) + 74; scroll(true);
    }
    function set(n) {
      idx = n; st.pick(n); var sh = Math.max(0, n);
      items.forEach(function (li, i) { li.classList.toggle('on', i === sh); }); dots.forEach(function (b, i) { b.classList.toggle('on', i === sh); if (i === sh) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); });
    }
    function next() { timer = 0; if (idx === want) return; set(idx < -1 ? want : idx + (want > idx ? 1 : -1)); if (idx !== want) timer = setTimeout(next, 230); }
    /* on a phone the words wait until the screens are out of their way */
    var shown = 0, was = -1; function cap() { var o = wide ? shown : Math.min(shown, clamp((st.s.e - .88) / .1, 0, 1)); o = Math.round(o * 100) / 100; if (o === was) return; was = o; menu.style.opacity = o; menu.classList.toggle('up', o > .5); }
    var lit = 1, lit0 = -1; function head() { var c = wide || !st.started ? lit : Math.min(lit, clamp((.5 - st.s.e) / .35, 0, 1)); c = Math.round(c * 100) / 100; if (c === lit0) return; lit0 = c; copy.style.opacity = c; copy.style.transform = 'translate3d(0,' + (-(1 - c) * 60).toFixed(1) + 'px,0)'; copy.style.visibility = c > .01 ? '' : 'hidden'; }
    st.tick = function () { if (live) { cap(); head(); } };
    /* personalize: the phone turns to face you while the panel is open, and scrolling on puts the panel away */
    var making = false, panel = $('#look'), opener = $('.mk', show), groups = [], own, auto;
    function pose(now) {
      var t = st.t, k; lit = shown = 0; want = -1; head(); cap(); if (idx !== -1) set(-1);
      if (wide) { k = Math.min(1.12, (vh - 100) / 590, vw / 1180); t.x = Math.max(vw * .24, (vw / 2 + (panel.getBoundingClientRect().right || 0)) / 2 - vw / 4); t.y = 34; }
      else { var room = vh - 78 - panel.offsetHeight - 14; k = Math.min(.94, room / 596); t.x = 0; t.y = 78 + room / 2 - vh / 2; }
      t.k = k; t.e = t.h = 0; t.m = 1; st.pull = 0; if (now === true && !st.started) return; st.wake();
    }
    function sync() {
      groups.forEach(function (g) { var k = g.key, r = $('input[type=radio][value="' + look[k] + '"]', g.el); $$('input[type=radio]', g.el).forEach(function (x) { x.checked = x === r; }); });
      var mine = look.c && !HUES[look.c]; own.classList.toggle('on', !!mine); if (look.c) $('input', own).value = look.c; $('small', panel).textContent = mine ? 'Your own' : HUES[look.c] || 'Match my business';
      auto.style.setProperty('--a', TINT[st.now]); $$('.pic i', panel).forEach(function (x, i) { x.style.backgroundImage = pic(st.now, i + 1); });
    }
    function wear() { keep.set('ndd-look', lookText() ? JSON.stringify(look) : ''); st.name(); sync(); d.dispatchEvent(new Event('ndd-look')); }
    var TINT = { landscaping: '#4a6f3a', contractor: '#f0811f', restaurant: '#d9b86a', bakery: '#b0562a', salon: '#9a5d6d', auto: '#c6f24e', gym: '#e5382b', office: '#1e3a63' };
    function make() {
      function opt(k, v, inner, cls, name) { return '<label class="opt ' + (cls || '') + '"' + (name ? ' title="' + name + '"' : '') + '><input type="radio" name="look-' + k + '" value="' + v + '"' + (name ? ' aria-label="' + name + '"' : '') + '>' + inner + '</label>'; }
      function words(k, first) { var o = opt(k, '', '<span>' + first + '</span>'); for (var v in PICKS[k]) o += opt(k, v, '<span>' + PICKS[k][v] + '</span>'); return o; }
      var tone = opt('c', '', '<i></i><em>Match</em>', 'sw auto', 'Match my business'), face = opt('f', '', '<span>Match</span>'), x;
      for (x in HUES) tone += opt('c', x, '<i style="--a:' + x + ';--b:' + palette(x).ik + '"></i><em>' + HUES[x] + '</em>', 'sw', HUES[x]);
      tone += '<label class="opt sw own" title="Your own color"><input type="color" value="#4f7f27" aria-label="Your own color"><i></i><em>Your own</em></label>';
      for (x in FONTS) face += opt('f', x, '<span style="font-family:' + FONTS[x][1].replace(/"/g, '&quot;') + ';font-weight:' + FONTS[x][2] + ';text-transform:' + (FONTS[x][5] || 'none') + ';font-size:' + (FONTS[x][3] * 1.02).toFixed(2) + 'rem">' + FONTS[x][0] + '</span>');
      var G = [['c', 'Colors', tone], ['f', 'Font', face], ['s', 'Text size', opt('s', 'small', '<span>Small</span>') + opt('s', '', '<span>Regular</span>') + opt('s', 'large', '<span>Large</span>') + opt('s', 'xl', '<span>Extra large</span>')], ['t', 'Background', words('t', 'Match')], ['r', 'Corners', words('r', 'Match')], ['p', 'Main photo', [1, 2, 3].map(function (n) { return opt('p', n > 1 ? n : '', '<i></i>', 'pic', 'Photo ' + n); }).join('')]];
      panel.innerHTML = '<div class="look-top"><b>Personalize</b><button type="button" class="redo">Start over</button><button type="button" class="ok">Done</button></div><div class="look-tabs">' + G.map(function (g, i) { return '<button type="button" aria-pressed="' + !i + '">' + g[1] + '</button>'; }).join('') + '</div>' + G.map(function (g, i) { return '<div class="look-g' + (i ? '' : ' on') + '"><span id="lk-' + g[0] + '">' + g[1] + (i ? '' : '<small></small>') + '</span><div class="opts" data-k="' + g[0] + '" role="radiogroup" aria-labelledby="lk-' + g[0] + '">' + g[2] + '</div></div>'; }).join('') + '<div class="look-end"><a class="btn" href="#ask" data-sample>Get a free sample</a><p>Your choices go into the message to me.</p></div>';
      var tabs = $$('.look-tabs button', panel), sets = $$('.look-g', panel); groups = $$('.opts', panel).map(function (e) { return { key: e.dataset.k, el: e }; }); own = $('.own', panel); auto = $('.auto', panel);
      tabs.forEach(function (b, i) { b.addEventListener('click', function () { tabs.forEach(function (x, n) { x.setAttribute('aria-pressed', String(n === i)); sets[n].classList.toggle('on', n === i); }); b.parentNode.scrollTo({ left: b.offsetLeft - b.parentNode.clientWidth / 2 + b.offsetWidth / 2, behavior: calm ? 'auto' : 'smooth' }); }); });
      panel.addEventListener('input', function (ev) { var x = ev.target; look[x.type === 'color' ? 'c' : x.name.slice(5)] = x.value; wear(); });
      $('.own input', panel).addEventListener('click', function () { if (look.c !== this.value) { look.c = this.value; wear(); } });
      $('.redo', panel).addEventListener('click', function () { for (var k in look) look[k] = ''; wear(); });
      $('.ok', panel).addEventListener('click', function () { shape(false, true); });
      panel.addEventListener('keydown', function (ev) { if (ev.key === 'Escape') shape(false, true); });
    }
    function shape(on, back) {
      if (on === making) return; if (on && !groups.length) make();
      making = on; panel.classList.toggle('open', on); opener.setAttribute('aria-expanded', String(on));
      if (on) { sync(); if (live && scrollY > top0) scrollTo({ top: top0, behavior: 'instant' }); }
      scroll();
      if (on) $('.ok', panel).focus({ preventScroll: true }); else if (back) opener.focus({ preventScroll: true });
    }
    if (opener) opener.addEventListener('click', function () { shape(!making); });
    function scroll(now) {
      if (!live) return;
      if (making) { if (scrollY - top0 > 90 && now !== true) { shape(false); return; } pose(now); return; }
      st.t.m = 0;
      var y = hold ? 0 : Math.max(0, scrollY - top0), e = ease((y - vh * .04) / (E * .84)), p = (y - E) / S, c = clamp(1 - y / (vh * .32), 0, 1), m = clamp((y - E * .7) / (E * .22), 0, 1);
      if (y > 4 && !st.deep) st.photos();
      want = y < E * .78 ? -1 : idx >= 0 && Math.abs(p - idx) < .6 ? idx : clamp(Math.round(p), 0, 6);
      lit = c; head();
      shown = m; cap();
      var t = st.t, f = st.front, k;
      if (wide) {
        k = Math.min(1.04, (vh - 110) / 590, vw / 1240); st.gap = 70;
        var kk = Math.min(.78, (vh - 110) / 820, vw / 1800);
        t.x = mix(vw * .24, vw * .292, e); t.y = mix(30, 40, e); t.k = mix(k, kk, e);
        f.x = vw * .045; f.y = 32; f.k = Math.min(1.1, (vh - 130) / 568, vw / 1220);
      } else {
        st.gap = 62; var room = vh - 78 - sheet, mid = 78 + room / 2 - vh / 2;
        k = Math.min(.94, vw / 380); t.x = mix(0, vw * .2, e); t.y = mix(Math.max(copyH + 26, vh * .66) + 292 * k - vh / 2, mid, e); t.k = mix(k, Math.min(.6, vw / 680, room / 780), e);
        f.k = Math.min(1, room / 572, vw / 440); f.x = Math.max(-vw * .17, -vw / 2 + 20 + 150 * f.k); f.y = mid;
      }
      t.e = e; t.h = e; st.pull = idx >= 0 && want === idx ? clamp((idx - p) * 46, -30, 30) : 0;
      if (now === true) { clearTimeout(timer); timer = 0; if (want !== idx) set(want); } else if (want !== idx && !timer) next();
      if (now === true && !st.started) return; st.wake();
    }
    function go(i) { if (!live) return; if (making) shape(false); free(); i = clamp(i, 0, 6); var far = Math.abs(i - Math.max(idx, -1)) > 1; scrollTo({ top: top0 + E + S * i, behavior: far ? 'instant' : 'smooth' }); }
    /* small-screen controls */
    var box = $('.dots', show), span = d.createElement('span'), b;
    function btn(label, fn) { var x = d.createElement('button'); x.type = 'button'; x.setAttribute('aria-label', label); x.addEventListener('click', fn); return x; }
    items.forEach(function (li, i) { b = btn($('h3', li).textContent.trim(), function () { go(i); }); dots.push(b); span.appendChild(b); $('h3 button', li).addEventListener('click', function () { go(i); }); li.addEventListener('focusin', function () { if (live && want !== i) go(i); }); });
    box.insertBefore(span, box.firstChild);
    menu.addEventListener('keydown', function (ev) { var k = ev.key, n = k === 'ArrowDown' || k === 'ArrowRight' ? 1 : k === 'ArrowUp' || k === 'ArrowLeft' ? -1 : 0; if (!n || !live) return; ev.preventDefault(); var to = clamp(Math.max(0, idx) + n, 0, 6); go(to); if (wide) $('h3 button', items[to]).focus({ preventScroll: true }); });
    /* flick or tap the layers themselves */
    var x0 = null, y0, moved, t0, hit;
    stage.addEventListener('pointerdown', function (ev) { x0 = ev.clientX; y0 = ev.clientY; t0 = ev.timeStamp; moved = false; hit = ev.target.closest('.pl'); });
    addEventListener('pointermove', function (ev) { if (x0 === null) return; var dx = ev.clientX - x0; if (Math.abs(dx) > 8) moved = true; if (moved && idx >= 0) { st.drag = clamp(dx, -260, 260); st.wake(); } }, { passive: true });
    function end(ev) {
      if (x0 === null) return; if (making) { x0 = null; st.drag = 0; return; } var dx = ev.clientX - x0, fast = Math.abs(dx) / Math.max(1, ev.timeStamp - t0) > .35; x0 = null; st.drag = 0; st.wake();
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
      biz.addEventListener('input', put); tr.addEventListener('change', put); $('.tryit').addEventListener('submit', function (ev) { ev.preventDefault(); biz.blur(); go(0); });
      [biz, tr].forEach(function (x) { x.addEventListener('focus', function () { stage.classList.add('typing'); }); x.addEventListener('blur', function () { stage.classList.remove('typing'); }); }); }
    if (biz && snapping) {
      biz.addEventListener('focus', function () {
        if (!live) return; clearTimeout(letgo); hold = true; snaps(); scroll();
        /* already clear of the keyboard: Safari leaves the page alone if the box is unseen for the moment it checks */
        if (biz.getBoundingClientRect().bottom < screen.height - 460) { biz.style.opacity = 0; setTimeout(function () { biz.style.opacity = ''; }, 0); }
      });
      biz.addEventListener('blur', function () { clearTimeout(letgo); letgo = setTimeout(function () { free(true); }, 140); });
      var ty = null; addEventListener('touchstart', function (ev) { ty = ev.touches[0].clientY; }, { passive: true });
      addEventListener('touchmove', function (ev) { if (hold && ty !== null && Math.abs(ev.touches[0].clientY - ty) > 12) { biz.blur(); free(); } }, { passive: true });
    }
    var w = 0; addEventListener('resize', function () { if (root.clientWidth === w && live && !wide) return; w = root.clientWidth; place(); }); addEventListener('scroll', scroll, { passive: true });
    if (d.fonts && d.fonts.ready) d.fonts.ready.then(place);
    w = root.clientWidth; place();
    if (live) { st.jump(); if (scrollY < 40) { st.s.y += 46; st.s.tx = .5; } st.draw(); st.started = true; }
    st.watch(); requestAnimationFrame(function () { st.space.classList.add('in'); st.wake(); }); setTimeout(function () { st.photos(); }, 3500);
    addEventListener('load', function () { toTop(); setTimeout(toTop, 300); });
    if (location.hash === '#services') setTimeout(function () { go(0); }, 60);
  }

  /* other pages: the same object, holding up the layer that page is about */
  function still(stage) {
    var st = new Stack(stage), n = +stage.dataset.layer; st.photos();
    function place() {
      var w = stage.clientWidth, h = stage.clientHeight, k = Math.min(.74, w / 720, h / 780);
      st.gap = 66; st.t.h = st.t.e = 1; st.t.k = k; st.t.x = w * .17; st.t.y = 22; st.front = { x: -w * .17, y: 0, k: Math.min(.95, w / 520, (h - 30) / 572) };
    }
    place(); st.pick(n); st.jump(); if (!calm) { st.a = [0, 0, 0, 0, 0, 0, 0]; st.s.e = 0; st.s.h = .25; st.draw(); }
    st.watch(); requestAnimationFrame(function () { st.space.classList.add('in'); if (!calm) setTimeout(function () { st.wake(); }, 180); });
    addEventListener('resize', function () { place(); calm ? st.jump() : st.wake(); });
  }

  /* ---------- header, menu, sunrise ---------- */
  var top = $('.top'), track = $('.track i'), links = $('.links'), burger = $('.burger'), dawn = $('.dawn');
  function shut() { if (burger) { burger.setAttribute('aria-expanded', 'false'); links.classList.remove('open'); } }
  if (burger) {
    burger.addEventListener('click', function () { var o = burger.getAttribute('aria-expanded') !== 'true'; burger.setAttribute('aria-expanded', String(o)); links.classList.toggle('open', o); });
    links.addEventListener('click', function (e) { if (e.target.closest('a')) shut(); });
    d.addEventListener('keydown', function (e) { if (e.key === 'Escape' && links.classList.contains('open')) { shut(); burger.focus(); } });
  }
  var far = $('.r.far'), lft = $('.r.left'), rgt = $('.r.right'), sun = $('.dawn .sun');
  var due = false;
  function paint() {
    due = false; var h = root.scrollHeight - innerHeight;
    top.classList.toggle('on', scrollY > 8); track.style.transform = 'scaleX(' + (h > 0 ? clamp(scrollY / h, 0, 1).toFixed(4) : 0) + ')';
    if (dawn && !calm) { var r = dawn.getBoundingClientRect(); if (r.top < innerHeight && r.bottom > 0) { var u = 1 - ease((innerHeight * .8 - r.top) / (innerHeight * .8)); sun.style.transform = 'translate3d(0,' + (u * 95).toFixed(1) + '%,0)'; far.style.transform = 'translate3d(0,' + (u * 30).toFixed(1) + 'px,0)'; lft.style.transform = 'translate3d(' + (u * -70).toFixed(1) + 'px,' + (u * 50).toFixed(1) + 'px,0)'; rgt.style.transform = 'translate3d(' + (u * 70).toFixed(1) + 'px,' + (u * 50).toFixed(1) + 'px,0)'; } }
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
  var SAMPLE = 'I’d like a free sample of a website for my business.', asks = $$('[data-ask]'), ready = asks.map(function (a) { return a.dataset.ask; }).concat(SAMPLE, '');
  function fill(t) { if (ready.indexOf(need.value.trim()) > -1) { need.value = t; save(); } }
  function sample() { fill(SAMPLE); }
  asks.forEach(function (a) { a.addEventListener('click', function () { fill(a.dataset.ask); }); });
  function asked() { if (location.hash === '#sample' || new URLSearchParams(location.search).get('ask') === 'sample') sample(); } asked(); addEventListener('hashchange', asked);
  d.addEventListener('click', function (e) { if (e.target.closest('[data-sample]')) sample(); });
  /* what they picked under Personalize goes along, unless they wrote something else there */
  var plan = $('#f-design'); function bring() { if (plan.value && plan.value !== keep.get('ndd-auto')) return; plan.value = lookText(); keep.set('ndd-auto', plan.value); save(); }
  if (!want) bring(); d.addEventListener('ndd-look', bring);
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
    location.href = sms ? 'sms:' + PHONE + '?&body=' + body : 'mailto:' + EMAIL + '?subject=' + encodeURIComponent((/free sample/i.test(need.value) ? 'Free sample for ' : 'Website for ') + biz.value.trim()) + '&body=' + body;
    status.textContent = (sms ? 'Your text app' : 'Your email app') + ' should open with the message ready. Press send there. If nothing opens, use Copy message.';
  });
})();
