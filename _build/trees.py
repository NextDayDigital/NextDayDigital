"""Draws the riverbank treeline on the home page (loblolly pines and bald cypress).
Usage: python3 trees.py OUTDIR  -> river-far.svg, river-mid.svg, river-near.svg"""
import random,math,sys
N=[13,.28]
def clump(r,cx,cy,rx,ry):
    n,j=N; p=[]
    for i in range(n):
        a=2*math.pi*i/n; k=1+r.uniform(-j,j)
        p.append((cx+math.cos(a)*rx*k, cy+math.sin(a)*ry*k*(1 if math.sin(a)<0 else .55)))
    return p
def trunk(r,x,base,h,w,flare):
    lean=r.uniform(-.03,.03)*h
    return [(x-w*flare,base),(x-w*.7,base-h*.09),(x-w*.5,base-h*.3),(x+lean-w*.22,base-h),(x+lean+w*.22,base-h),(x+w*.5,base-h*.3),(x+w*.75,base-h*.09),(x+w*flare,base)],lean
def pine(r,x,base,h):
    w=h*.028; t,l=trunk(r,x,base,h*.97,w,1.1); out=[t]
    y=base-h*.99; n=r.randint(6,9); span=h*r.uniform(.4,.55)
    for i in range(n):
        f=i/(n-1); s=(.045+.13*math.sin(math.pi*min(1,f*.8+.12)))*h
        out.append(clump(r,x+l*(1-f)+r.uniform(-.5,.5)*s*1.3,y+f*span+r.uniform(-.01,.01)*h,s*r.uniform(.75,1.15),s*r.uniform(.36,.52)))
    return out
def cypress(r,x,base,h):
    w=h*.045; t,l=trunk(r,x,base,h*.96,w,2.6); out=[t]
    n=r.randint(8,11); span=h*.68; y=base-h
    for i in range(n):
        f=i/(n-1); s=(.035+.115*f**.8)*h
        for sd in(-1,1):
            if r.random()<.86:
                L=s*r.uniform(1,1.9); yy=y+f*span+r.uniform(-.015,.015)*h; xx=x+l*(1-f)
                # feathery flat spray with hanging moss
                top=[(xx,yy-s*.18)]; m=6
                for k in range(1,m): top.append((xx+sd*L*k/m,yy-s*r.uniform(.1,.34)+L*.1*k/m))
                bot=[(xx+sd*L,yy+L*.14)]
                for k in range(m,0,-1): bot.append((xx+sd*L*(k-.5)/m,yy+s*r.uniform(.02,.2)+(s*r.uniform(.2,.55) if r.random()<.35 else 0)))
                out.append(top+bot+[(xx,yy+s*.12)])
    out.append(clump(r,x+l,y+h*.02,h*.04,h*.05))
    return out
def layer(seed,W,base,hmin,hmax,gap,cyp,gaps=(),n=13,j=.28,sh=(9,26)):
    N[:]=[n,j]; r=random.Random(seed); polys=[]; x=-60
    while x<W+60:
        if not any(a<x<b for a,b in gaps):
            h=r.uniform(hmin,hmax); polys+= (cypress if r.random()<cyp else pine)(r,x,base,h)
        x+=gap*r.uniform(.45,1.6)
    # shrub line
    p=[(-60,base+400)]; x=-60
    while x<W+60:
        lo=.35 if any(a<x<b for a,b in gaps) else 1
        p.append((x,base-r.uniform(.05,.2)*hmin*lo)); x+=r.uniform(*sh)
    p.append((W+60,base+400)); polys.append(p); return polys
W=2400
L={'far':(layer(7,W,230,70,130,36,.12,(),8,.3,(20,46)),300),'mid':(layer(21,W,330,130,250,74,.4,((980,1330),),11,.26,(12,30)),400),'near':(layer(5,W,470,300,450,210,.5,((640,1720),),30,.17,(5,13)),540)}
if __name__=='__main__':
    out=sys.argv[1]
    for k,(ps,H) in L.items():
        d=''.join('M'+' '.join(f'{x:.0f} {y:.0f}' for x,y in p)+'Z' for p in ps)
        open(f'{out}/river-{k}.svg','w').write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" preserveAspectRatio="xMidYMax slice"><path fill="{dict(far="#5f9070",mid="#24583b",near="#0b3324")[k]}" d="{d}"/></svg>')
