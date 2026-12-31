"""Draws img/og/nextday.jpg, the picture shown when a link to the site is shared. Needs Pillow and fonttools."""
import os,sys,tempfile
from PIL import Image,ImageDraw,ImageFont,ImageFilter
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__))); sys.path.insert(0,R+'/_build'); import trees
def font(px,wd,wg):
    f=instancer.instantiateVariableFont(TTFont(R+'/fonts/mona-sans-ndd.woff2'),{'wdth':wd,'wght':wg}); f.flavor=None
    p=tempfile.mktemp('.ttf'); f.save(p); return ImageFont.truetype(p,px)
S=2; W,H=1200*S,630*S
stops=[(0,'#0b3324'),(.3,'#124630'),(.56,'#3f7c4d'),(.74,'#a3bf6e'),(.88,'#ecdf96'),(1,'#fbf2c4')]
hx=lambda c:tuple(int(c[i:i+2],16) for i in(1,3,5)); im=Image.new('RGB',(W,H)); d=ImageDraw.Draw(im)
for y in range(H):
    t=y/H
    for (a,c),(b,e) in zip(stops,stops[1:]):
        if a<=t<=b: k=(t-a)/(b-a); d.line([(0,y),(W,y)],fill=tuple(round(p+(q-p)*k) for p,q in zip(hx(c),hx(e)))); break
g=Image.new('L',(W,H)); ImageDraw.Draw(g).ellipse([W*.66,H*.49,W*.66+300*S,H*.49+300*S],fill=190); g=g.filter(ImageFilter.GaussianBlur(46*S)); im.paste(Image.new('RGB',(W,H),'#ffe27a'),(0,0),g)
d=ImageDraw.Draw(im); d.ellipse([W*.66+40*S,H*.49+40*S,W*.66+260*S,H*.49+260*S],fill='#fff6c4')
k=.62*S
for n,c,o in(('far','#5f9070',430),('mid','#24583b',395),('near','#0b3324',300)):
    for p in trees.L[n][0]:
        if n=='near' and max((x-330)*.62 for x,y in p)<700: continue  # no big tree behind the words
        d.polygon([((x-330)*k,y*k+o*S) for x,y in p],fill=c)
def chev(x,c):
    pts=[(80,176),(160,256),(80,336)]; q=[((x+a-80)*.15*S+64*S,(b-154)*.15*S+54*S) for a,b in pts]; w=int(44*.15*S)
    d.line(q,fill=c,width=w,joint='curve')
    for a,b in q: d.ellipse([a-w/2,b-w/2,a+w/2,b+w/2],fill=c)
for x,c in((0,'#4c9a5a'),(100,'#8dbf4b'),(200,'#a3b840')): chev(x,c)
cx,cy=358*.15*S+64*S,170*.15*S+54*S; r=4.4*S; d.ellipse([cx-r,cy-r,cx+r,cy+r],fill='#ffe27a')
d.text((140*S,50*S),'Next Day Digital',font=font(27*S,116,750),fill='#f4f8e4')
d.multiline_text((58*S,118*S),'Web design in\nConway, live\nthe next day.',font=font(82*S,122,700),fill='#f4f8e4',spacing=8*S)
im.resize((1200,630),Image.LANCZOS).save(R+'/img/og/nextday.jpg',quality=88,optimize=True)
