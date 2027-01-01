"""Draws the three made-up projects in the portfolio phone. Usage: python3 portfolio_art.py OUTDIR  (needs Pillow and numpy)"""
import math, random, sys
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
S = 3
def sheet(w, h, c): im = Image.new('RGB', (w * S, h * S), c); return im, ImageDraw.Draw(im)
def done(im, w, h, name, grain=5):
    a = np.asarray(im.resize((w, h), Image.LANCZOS)).astype('f4'); a += np.random.default_rng(4).normal(0, grain, a.shape[:2])[..., None]
    Image.fromarray(a.clip(0, 255).astype('u1')).save(f'{sys.argv[1]}/{name}.webp', quality=82, method=6)
def shadow(im, poly, blur, dy, k=.45):
    m = Image.new('L', im.size); ImageDraw.Draw(m).polygon([(x, y + dy * S) for x, y in poly], fill=int(255 * k)); im.paste((10, 14, 40), (0, 0), m.filter(ImageFilter.GaussianBlur(blur * S)))

def poster():   # a run along the river: sun, hills and lanes that become the road
    w, h = 480, 544; im, d = sheet(w, h, '#1d2fb8'); W, H = w * S, h * S
    d.ellipse([W * .46, H * .07, W * .46 + 300 * S, H * .07 + 300 * S], fill='#ff6a4d')
    for i, c in enumerate(('#3a55e8', '#2741d2', '#1a2ca6')):
        y = H * (.40 + .09 * i); p = [(0, H)] + [(x, y + math.sin(x / W * math.pi * (1.5 + .5 * i) + i * 1.9) * 34 * S) for x in range(0, W + S * 6, S * 6)] + [(W, H)]; d.polygon(p, fill=c)
    for i in range(7):   # lanes
        pts = []
        for k in range(61): t = k / 60; pts.append((W * (.62 - .22 * math.sin(t * 2.7)) + (i - 3) * (3 + 74 * t ** 1.5) * S, H * (.53 + .52 * t)))
        for a, b, t in zip(pts, pts[1:], range(60)): d.line([a, b], fill='#fff3df' if i % 2 else '#ffb59f', width=int((1.2 + 8 * (t / 60) ** 1.4) * S))
    done(im, w, h, 'portfolio')

def bag():   # a corner market's paper bag
    w, h = 330, 360; im, d = sheet(w, h, '#ffcfbf'); d.rectangle([0, 262 * S, w * S, h * S], fill='#ffb9a4')
    f = [(x * S, y * S) for x, y in ((84, 92), (226, 92), (232, 306), (78, 306))]; side = [(x * S, y * S) for x, y in ((226, 92), (262, 78), (270, 284), (232, 306))]
    shadow(im, f + side[1:3], 12, 12, .3); d = ImageDraw.Draw(im); d.polygon(f, fill='#fdf7ec'); d.polygon(side, fill='#e3d8c4')
    d.arc([120 * S, 44 * S, 190 * S, 140 * S], 180, 360, fill='#1d2fb8', width=6 * S)
    for r in range(4):
        for c in range(3):
            x, y = (104 + c * 40) * S, (128 + r * 40) * S; q = 13 * S; k = (r * 3 + c * 2) % 4; col = ('#1d2fb8', '#ff6a4d', '#f2b632', '#1f8a62')[(r + c) % 4]
            if k == 0: d.ellipse([x, y, x + 2 * q, y + 2 * q], fill=col)
            elif k == 1: d.pieslice([x, y, x + 2 * q, y + 2 * q], 0, 180, fill=col)
            elif k == 2: d.polygon([(x, y + 2 * q), (x + q, y), (x + 2 * q, y + 2 * q)], fill=col)
            else: d.rectangle([x, y, x + 2 * q, y + 2 * q], fill=col)
    done(im, w, h, 'portfolio-2')

def guide():   # a pocket guide to local birds
    w, h = 330, 360; im, d = sheet(w, h, '#dfe6ff'); R = lambda p: [((165 + (x - 165) * .985 - (y - 180) * .1) * S, (180 + (x - 165) * .1 + (y - 180) * .985) * S) for x, y in p]
    cov = R([(86, 62), (246, 62), (246, 302), (86, 302)]); shadow(im, cov, 11, 11, .35); d = ImageDraw.Draw(im)
    d.polygon(R([(92, 68), (253, 68), (253, 308), (92, 308)]), fill='#fffaf0'); d.polygon(cov, fill='#1f8a62'); d.polygon(R([(86, 62), (98, 62), (98, 302), (86, 302)]), fill='#176b4c')
    def ell(x, y, a, b, c, n=60): d.polygon(R([(x + math.cos(i / n * 2 * math.pi) * a, y + math.sin(i / n * 2 * math.pi) * b) for i in range(n)]), fill=c)
    ell(176, 168, 50, 50, '#f2b632')
    d.polygon(R([(150, 226), (206, 196), (190, 168), (164, 164), (146, 186)]), fill='#fffaf0'); d.polygon(R([(206, 196), (226, 222), (176, 222)]), fill='#fffaf0')   # egret
    for a, b, k in (((156, 182), (146, 152), 9), ((146, 152), (160, 130), 8), ((160, 130), (154, 116), 8)): q = R([a, b]); d.line(q, fill='#fffaf0', width=k * S); [d.ellipse([x - k * S / 2, y - k * S / 2, x + k * S / 2, y + k * S / 2], fill='#fffaf0') for x, y in q]
    d.polygon(R([(152, 111), (124, 120), (154, 121)]), fill='#ff6a4d')
    for x in (172, 184): d.line(R([(x, 216), (x + 2, 262)]), fill='#123f2e', width=3 * S)
    for i, l in enumerate((94, 62)): d.polygon(R([(118, 272 + i * 11), (118 + l, 272 + i * 11), (118 + l, 277 + i * 11), (118, 277 + i * 11)]), fill='#cfe9dc')
    done(im, w, h, 'portfolio-3')
poster(); bag(); guide()
