"""Paints the river at sunrise on the home page: loblolly pines, bald cypress with Spanish moss, marsh grass, mist and water.
Usage: python3 river.py OUTDIR [far|river|left|right ...]   -> far.webp river.webp left.webp right.webp   (needs Pillow and numpy)"""
import math, random, sys
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
S = 2
hx = lambda c: tuple(int(c[i:i + 2], 16) for i in (1, 3, 5))
mix = lambda a, b, t: tuple(x + (y - x) * t for x, y in zip(a, b))
cl = lambda v, a=0., b=1.: max(a, min(b, v))


class Paint:
    """A sheet of trees. `tone` runs from 0 (deep shade) to 1 (caught by the sun)."""
    def __init__(s, W, H, dark, lit, haze, seed, sun=None, fog=0.):
        s.W, s.H, s.r = W * S, H * S, random.Random(seed)
        s.im = Image.new('RGBA', (s.W, s.H), hx(dark) + (0,)); s.d = ImageDraw.Draw(s.im)
        s.dark, s.lit, s.haze, s.sun, s.fog = hx(dark), hx(lit), hx(haze), sun * S if sun is not None else None, fog

    def c(s, x, tone, moss=0.):
        k = mix(s.dark, s.lit, cl(tone))
        if moss: k = mix(k, (176, 192, 160), moss)
        f = s.fog
        if s.sun is not None: f += .5 * math.exp(-((x - s.sun) / (s.W * .13)) ** 2)   # the air glows around the sun
        return tuple(int(v) for v in mix(k, s.haze, cl(f))) + (255,)

    def side(s, x):   # which way the light comes from
        return 0 if s.sun is None else (1 if s.sun > x else -1)

    def limb(s, pts, w0, w1, tone):
        n = len(pts) - 1
        for i in range(n):
            w = w0 + (w1 - w0) * i / n; (a, b), (c, e) = pts[i], pts[i + 1]
            s.d.line([a, b, c, e], fill=s.c(a, tone), width=max(1, round(w)))
            if w > 3: s.d.ellipse([c - w / 2, e - w / 2, c + w / 2, e + w / 2], fill=s.c(a, tone))

    def trunk(s, x, base, h, w, flare, lean, tone=.1):
        r, d = s.r, s.side(x); n = 26; L, R = [], []
        bend = r.uniform(-.012, .012) * h
        def at(f): return x + lean * f + bend * math.sin(f * math.pi * 1.6)
        for i in range(n + 1):
            f = i / n; k = w * (1 - .72 * f) * (1 + (flare - 1) * math.exp(-f * 17))
            L.append((at(f) - k / 2, base - h * f)); R.append((at(f) + k / 2, base - h * f))
        s.d.polygon(L + R[::-1], fill=s.c(x, tone))
        # bark: a lit edge and broken streaks
        for i in range(n):
            k = R[i][0] - L[i][0]; e = R if d >= 0 else L
            s.d.line([e[i][0] - d * k * .14, e[i][1], e[i + 1][0] - d * k * .14, e[i + 1][1]], fill=s.c(x, tone + .34), width=max(1, round(k * .2)))
        for _ in range(int(h / 9)):
            f = r.random() ** 1.4; i = min(n - 1, int(f * n)); k = R[i][0] - L[i][0]; q = L[i][0] + k * r.uniform(.1, .9); ln = r.uniform(.006, .022) * h
            s.d.line([q, L[i][1], q + r.uniform(-1, 1), L[i][1] - ln], fill=s.c(x, tone + r.uniform(-.1, .22)), width=max(1, round(k * .05)))
        return at

    def needles(s, x, y, z, tone, n):
        r = s.r
        for _ in range(int(n * 1.7)):
            a = r.uniform(0, 2 * math.pi); up = -math.sin(a); l = z * r.uniform(.55, 1) * (1 if up > -.2 else .62)
            s.d.line([x, y, x + math.cos(a) * l, y + math.sin(a) * l * .8], fill=s.c(x, tone + .2 * up + r.uniform(-.09, .09)), width=max(1, round(z * .05)))

    def pine(s, x, base, h, dens=1.):
        r = s.r; lean = r.uniform(-.045, .045) * h; at = s.trunk(x, base, h, h * .024, 1.5, lean)
        d = s.side(x); lo = r.uniform(.46, .6); n = int(r.uniform(19, 25) * dens); z = h * .034; limbs = []
        for i in range(n):
            f = cl(lo + (1 - lo) * (i + r.uniform(-.4, .4)) / (n - 1), lo * .93, .995); g = cl((f - lo) / (1 - lo))
            limbs.append((f, r.choice((-1, 1)) if i % 3 else (1 if i % 2 else -1), h * (.055 + .15 * math.sin(math.pi * cl(.16 + g * .8)) ** .9) * r.uniform(.5, 1.2)))
        r.shuffle(limbs)
        for back in (1, 0):
            for j, (f, sd, L) in enumerate(limbs):
                if (j % 2) != back: continue
                x0, y0 = at(f), base - h * f; rise = r.uniform(-.02, .34); m = 7; pts = []
                for k in range(m + 1):
                    t = k / m; pts.append((x0 + sd * L * t, y0 - L * (rise * t + .2 * t * t) + L * .1 * math.sin(t * 3)))
                s.limb(pts, h * .0055, h * .002, .05 + .1 * (1 - back))
                for k in range(2, m + 1):
                    for _ in range(2 if k > 3 else 1):
                        px, py = pts[k]; px += r.uniform(-1, 1) * z * .7; py += r.uniform(-.9, .35) * z
                        s.needles(px, py, z * r.uniform(.75, 1.15), (.1 if back else .3) + .2 * (sd == d) + .2 * (f - lo) / (1 - lo), int(20 * dens))
        for k in range(6): s.needles(at(1) + r.uniform(-1, 1) * z * .6, base - h - r.uniform(-1, 1) * z, z * .9, .5, int(18 * dens))

    def moss(s, x, y, L, tone=.5):
        r = s.r; n = r.randint(5, 10); wd = L * .1
        for i in range(n):
            q = x + r.uniform(-wd, wd); l = L * r.uniform(.45, 1) * (1 - abs(q - x) / (wd * 2.4)); ph = r.uniform(0, 6); am = L * .022; p = []
            for k in range(7): t = k / 6; p.append((x + (q - x) * min(1, t * 2.4) * (1 - .55 * t) + am * math.sin(ph + t * 5), y + l * t))
            s.d.line(p, fill=s.c(x, tone + r.uniform(-.3, .1), .3), width=max(1, round(L * .015)), joint='curve')

    def spray(s, x, y, z, tone, n):
        r = s.r
        for _ in range(int(n * 1.7)):
            a = r.uniform(.05, .95) * math.pi; l = z * r.uniform(.5, 1.1); q = x + r.uniform(-.8, .8) * z; v = y + r.uniform(-.35, .35) * z
            s.d.line([q, v, q + math.cos(a) * l, v + math.sin(a) * l * .5], fill=s.c(q, tone + r.uniform(-.14, .14) - .14 * (v - y) / z), width=max(1, round(z * .065)))

    def cypress(s, x, base, h, dens=1., moss=1., only=0, reach=1.):
        r = s.r; lean = r.uniform(-.03, .03) * h; w = h * .036; at = s.trunk(x, base, h * .97, w, 3.3, lean); d = s.side(x)
        for k in (-2, -1, 0, 1, 2):   # the fluted foot
            s.d.line([x + k * w * .6, base, x + k * w * .17, base - h * r.uniform(.07, .13)], fill=s.c(x, .34 if k * d > 0 else .02), width=max(1, round(w * .07)))
        for _ in range(4):   # knees
            q = x + r.choice((-1, 1)) * w * r.uniform(1.6, 4.2); k = w * r.uniform(.5, 1.1)
            s.d.polygon([(q - k * .3, base + 2), (q - k * .08, base - k), (q + k * .08, base - k), (q + k * .3, base + 2)], fill=s.c(q, .12))
        n = int(r.uniform(19, 24)); z = h * .021; hang = []; order = list(range(n)); r.shuffle(order)
        for o, i in enumerate(order):
            f = .34 + .64 * i / (n - 1); g = (f - .34) / .66
            for sd in (-1, 1):
                if r.random() < (.5 if only and sd != only else .1): continue
                L = h * (.09 + .15 * math.sin(math.pi * cl(.3 + .62 * g))) * r.uniform(.45, 1.25) * (reach if sd == only else 1); x0, y0 = at(f), base - h * .97 * f; m = 9; pts = []; rise = r.uniform(-.06, .42)
                for k in range(m + 1): t = k / m; pts.append((x0 + sd * L * t, y0 - L * (rise * t - .2 * t * t) + L * .025 * math.sin(t * 7 + i)))
                back = o < n * .45; s.limb(pts, h * .0075, h * .0018, .06)
                for k in range(1, m + 1):
                    px, py = pts[k]
                    for _ in range(3): s.spray(px + r.uniform(-.8, .8) * z, py + r.uniform(-.7, .3) * z, z * r.uniform(.8, 1.3), (.12 if back else .36) + .2 * (sd == d) + .14 * g, int(15 * dens))
                    if moss and r.random() < .3 * moss: hang.append((px, py, h * r.uniform(.045, .13)))
        for a, b, L in hang: s.moss(a, b, L)
        for k in range(8): s.spray(at(1) + r.uniform(-1, 1) * z * 1.6, base - h * .97 + r.uniform(-.6, .8) * z, z, .55, int(14 * dens))

    def bush(s, x, base, w, h, tone=.25):
        r = s.r; n = min(2600, int(w * h / 26) + 30); d = s.side(x)
        for i in range(n):
            a = r.uniform(0, math.pi); k = math.sqrt(r.random()); px = x + math.cos(a) * w * k; py = base - math.sin(a) * h * k * r.uniform(.85, 1.1); z = h * .1 + 3
            l = tone + .34 * (base - py) / h + .12 * d * (px - x) / w + r.uniform(-.15, .15) - .1
            s.d.ellipse([px - z * r.uniform(.3, .6), py - z * .3, px + z * r.uniform(.3, .6), py + z * .3], fill=s.c(px, l))

    def reeds(s, x0, x1, base, h, n, tone=.3, side=0):
        r = s.r
        for i in range(n):
            x = r.uniform(x0, x1); e = 1 if not side else cl(1 - (x - x0) / (x1 - x0) if side > 0 else (x - x0) / (x1 - x0)) ** .7
            l = h * r.uniform(.45, 1) * (.3 + .7 * e); b = r.gauss(0, .22) * l; w = max(2., l * .016); p, q = [], []; y = base + r.uniform(0, .12) * h
            for k in range(9):
                t = k / 8; cx = x + b * t * t; cy = y - l * (t - .1 * abs(b) / l * t * t); v = w * (1 - t) ** .8; p.append((cx - v, cy)); q.append((cx + v, cy))
            s.d.polygon(p + q[::-1], fill=s.c(x, tone + r.uniform(-.22, .4)))

    def out(s): return s.im.convert('RGBa').resize((s.W // S, s.H // S), Image.LANCZOS).convert('RGBA')


W, H, WL = 2400, 1000, 640   # the wide scene, and where the water starts
def opening(x, lo, p=.9): return lo + (1 - lo) * min(1, abs(x - W / 2) / (W / 2)) ** p   # the trees open up around the sun

def noise(w, h, cells, seed):
    g = np.random.default_rng(seed).random((cells[1], cells[0])).astype('f4')
    return np.asarray(Image.fromarray(g).resize((w, h), Image.BICUBIC))

def mist(im, y, spread, seed, amount, color):
    a = np.asarray(im).astype('f4'); h, w = a.shape[:2]; yy = np.arange(h)[:, None]
    m = np.clip(np.exp(-((yy - y) / spread) ** 2) * (.5 + .75 * noise(w, h, (9, 7), seed)) * amount, 0, 1)[..., None]
    a[..., :3] = a[..., :3] * (1 - m) + np.array(hx(color), 'f4') * m
    return Image.fromarray(a.clip(0, 255).astype('u1'), 'RGBA')

def far():
    back = Paint(W, H, '#8fbf9b', '#b5d8ae', '#ecd98a', 3, W / 2, .2); front = Paint(W, H, '#5c9a74', '#9cc98e', '#d9bd62', 4, W / 2, .08)
    for p, lo, hi, gap, dn in ((back, 120, 200, 34, .5), (front, 110, 210, 46, .6)):
        x = -40
        while x < W + 40:
            h = p.r.uniform(lo, hi) * opening(x, .5); (p.cypress if p.r.random() < .22 else p.pine)(x * S, (WL + 6) * S, h * S, dn)
            x += gap * p.r.uniform(.5, 1.5)
        for x in range(-20, W + 30, 26): p.bush(x * S, (WL + 8) * S, 30 * S, p.r.uniform(18, 44) * S * opening(x, .6), .2)
    return Image.alpha_composite(mist(back.out(), WL, 110, 11, .6, '#f6f3cf'), mist(front.out(), WL, 74, 12, .6, '#f6f3cf'))

def river():
    p = Paint(W, H, '#1c5138', '#7fb063', '#f0edb4', 9, W / 2, .03); r = p.r; ts = []; x = -50
    while x < W + 60:
        if not W * .37 < x < W * .63: ts.append((x, r.uniform(210, 430) * opening(x, .38, 1.15), r.random() < .38))
        x += r.uniform(22, 60) if r.random() < .6 else r.uniform(70, 150)
    r.shuffle(ts)
    for x, h, c in ts: (p.cypress if c else p.pine)(x * S, (WL + 2) * S, h * S, .85)
    for x in range(-20, W + 30, 22):
        k = opening(x, .0, 1.2)
        if k > .22: p.bush(x * S, (WL + 4) * S, 34 * S, r.uniform(26, 66) * S * k, .24)
    for a, b in ((-10, W * .385), (W * .615, W + 10)): p.reeds(a * S, b * S, (WL + 6) * S, 34 * S, 1500, .42)
    trees = mist(p.out(), WL + 4, 46, 21, .62, '#f3f6d2')
    # water: the sky lying down, warm under the sun
    hh = H - WL; yy = np.linspace(0, 1, hh, dtype='f4')[:, None]; xx = np.arange(W, dtype='f4')[None]; glow = np.exp(-((xx - W / 2) / (W * .16)) ** 2)
    st = [(0, '#f4edb6'), (.28, '#dcebc0'), (.62, '#bfe0bd'), (1, '#d9eed2')]; base = np.stack([np.interp(yy[:, 0], [q for q, _ in st], [hx(c)[i] for _, c in st]) for i in range(3)], 1)[:, None]
    water = np.repeat(base, W, 1).astype('f4'); water += (np.array(hx('#ffeb9a'), 'f4') - water) * (glow * (1 - yy * .6) * .75)[..., None]
    n1 = noise(W, hh, (40, 90), 5) - .5; ix = np.arange(W)
    for src, sq, amt in ((far(), .62, .5), (trees, .8, .86)):   # reflections, broken up by the current
        up = src.crop((0, 0, W, WL)).transpose(Image.FLIP_TOP_BOTTOM).resize((W, int(WL * sq)), Image.LANCZOS).crop((0, 0, W, hh)).convert('RGBa')
        a = np.asarray(up.resize((W, hh // 5), Image.BOX).resize((W, hh), Image.BICUBIC).filter(ImageFilter.GaussianBlur(1.6))).astype('f4'); m = np.zeros_like(a)
        for y in range(hh): m[y] = a[y, np.clip((ix + n1[y] * (3 + 22 * y / hh) + 2.2 * math.sin(y * .9)).astype(int), 0, W - 1)]
        k = amt * (1 - .55 * yy)[..., None]; water = water * (1 - m[..., 3:] / 255 * k) + m[..., :3] * k
    # ripples, wider toward us, and the sun's broken path
    im = Image.fromarray(water.clip(0, 255).astype('u1'), 'RGB').convert('RGBA'); big = Image.new('RGBA', (W * S, hh * S), (255, 255, 235, 0)); d = ImageDraw.Draw(big); q = random.Random(2)
    for _ in range(1500):
        t = q.random() ** 1.35; y = t * hh * S; l = (14 + 130 * t) * q.uniform(.4, 1.3) * S; x = q.uniform(0, W * S); al = int(q.uniform(16, 74) * (1 - .4 * t)); th = (.5 + 1.5 * t) * S
        d.ellipse([x - l / 2, y - th / 2, x + l / 2, y + th / 2], fill=(252, 255, 232, al) if q.random() < .72 else (52, 110, 78, int(al * .6)))
    for _ in range(620):
        t = q.random() ** 1.1; y = (t * .92 + .01) * hh * S; x = W * S / 2 + q.gauss(0, .5) * (62 + 130 * t) * S; l = (16 + 74 * t) * q.uniform(.5, 1.25) * S; th = (1 + 3.2 * t) * S * q.uniform(.6, 1.1)
        d.ellipse([x - l / 2, y - th / 2, x + l / 2, y + th / 2], fill=(255, 226, 112, int(q.uniform(110, 225) * (1 - .55 * t))) if q.random() < .62 else (255, 251, 214, int(220 * (1 - .5 * t))))
    im = Image.alpha_composite(im, big.resize((W, hh), Image.LANCZOS)); out = Image.new('RGBA', (W, H), (243, 246, 210, 0)); out.paste(im, (0, WL))
    bank = Image.new('RGBA', (W, H), (243, 246, 210, 0)); bank.paste(trees.crop((0, 0, W, WL + 8)), (0, 0)); out = Image.alpha_composite(out, bank)
    # morning mist lying on the water
    a = np.zeros((H, W, 4), 'f4'); a[..., :3] = hx('#fbfbe6'); Y = np.arange(H)[:, None]; a[..., 3] = 255 * np.clip(np.exp(-((Y - WL - 6) / np.where(Y < WL, 30, 16)) ** 2) * (.18 + .8 * noise(W, H, (11, 9), 31)), 0, .8)
    return Image.alpha_composite(out, Image.fromarray(a.astype('u1'), 'RGBA'))

def left():
    p = Paint(900, 1300, '#082a1d', '#4f8c46', '#f3edb0', 14, 1500, 0); r = p.r
    p.cypress(330 * S, 1210 * S, 760 * S, .9, 1.2); p.cypress(120 * S, 1240 * S, 1190 * S, 1., 1.5, 1, 1.5)
    for x in range(-20, 470, 24): p.bush(x * S, 1262 * S, 50 * S, r.uniform(40, 92) * S * (1 - x / 620), .2)
    p.reeds(-10 * S, 640 * S, 1290 * S, 250 * S, 620, .3, 1); return p.out()

def right():
    p = Paint(820, 1200, '#0a2f20', '#558f48', '#f3edb0', 23, -500, 0); r = p.r
    for x, k in ((395, 600), (560, 830), (735, 1010)): p.pine(x * S, 1130 * S, k * S, 1.1)
    for x in range(330, 850, 24): p.bush(x * S, 1160 * S, 50 * S, r.uniform(36, 90) * S * ((x - 200) / 620), .2)
    p.reeds(150 * S, 830 * S, 1190 * S, 230 * S, 640, .3, -1); return p.out()

if __name__ == '__main__':
    for k in sys.argv[2:] or ['far', 'river', 'left', 'right']:
        im = globals()[k](); o = dict(alpha_quality=70, method=6)
        small = im.crop((W // 2 - 560, 0, W // 2 + 560, H)) if im.width == W else im   # phones only see the middle
        im.save(f'{sys.argv[1]}/{k}.webp', quality=60, **o)
        small.convert('RGBa').resize((small.width * 840 // small.height, 840), Image.LANCZOS).convert('RGBA').save(f'{sys.argv[1]}/{k}-m.webp', quality=52, **o)
