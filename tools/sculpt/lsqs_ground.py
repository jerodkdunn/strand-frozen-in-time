# Cuts the garden of Leicester Square into its real parts (paths, ring, lawns, beds, seats, fence, gates) and writes src/lm_lsqs_g.js.
# python3 -I tools/sculpt/lsqs_ground.py   (needs shapely and dist/core.json)
import json,math,re
from shapely.geometry import Polygon,Point,LineString
from shapely.ops import unary_union
R='/tmp/s/ag/lsqs/'
C=(-519.3,64.1)
FENCE=[(-514.6,34.2),(-520.3,32.2),(-527.1,32.5),(-532.1,33.0),(-534.6,34.4),(-537.9,36.8),(-541.9,45.8),(-545.2,54.5),(-554.0,66.8),(-557.0,74.9),(-553.8,80.7),(-549.6,86.0),(-543.0,91.0),(-531.4,96.9),(-518.2,104.9),(-513.7,108.1),(-507.3,109.5),(-503.5,108.9),(-501.1,108.4),(-496.0,103.5),(-493.4,97.2),(-493.1,74.2),(-487.5,52.3),(-489.5,44.1),(-491.4,42.6),(-495.1,39.7)]
GATES=[((-530.3,32.7),3.4),((-553.6,81.2),3.0),((-501.5,107.9),3.6),((-490.6,42.9),2.6)]
def chaikin(p,n=2):
    for _ in range(n):
        q=[]
        for i in range(len(p)):
            a,b=p[i],p[(i+1)%len(p)];q+=[(a[0]*.75+b[0]*.25,a[1]*.75+b[1]*.25),(a[0]*.25+b[0]*.75,a[1]*.25+b[1]*.75)]
        p=q
    return p
fs=chaikin(FENCE+[(-500.1,37.7),(-502.3,39.9),(-513.7,37.0)],2)
G=Polygon(fs).buffer(0);ring=LineString(list(G.exterior.coords))
KIOSK=Polygon([(-514.47,34.23),(-513.37,29.46),(-510.56,27.95),(-500.51,30.69),(-499,33.66),(-499.94,37.67),(-502.17,39.91),(-513.5,36.97)])
D=json.load(open(R+'dist/core.json'));V,I=D['g']['v'],D['g']['i'];T=[]
for i in range(0,len(I),3):
    k=I[i:i+3];p=[(V[a*3]/100,V[a*3+1]/100) for a in k];x=sum(a[0] for a in p)/3;y=sum(a[1] for a in p)/3
    if V[k[0]*3+2]==4 and -560<x<-484 and 30<y<112: T.append(Polygon(p).buffer(0))
S=unary_union(T).buffer(.006,join_style=2).buffer(-.006,join_style=2)
ux,uy=math.cos(math.radians(15.26)),math.sin(math.radians(15.26))
def K(u,v): return (-506.7+u*ux-v*uy,33.9+u*uy+v*ux)
TER=Polygon([K(-9.4,-6.7),K(8.4,-6.7),K(8.4,3.4),K(6,4.9),K(-6,4.9),K(-9.4,1.5)])
P=[([(-532.0,28),(-530.3,33),(-528.2,40),(-526.0,48),(-523.5,55)],6.3),([(-512.0,78),(-509.2,86),(-505.2,97),(-501.0,108.6),(-499.6,113)],6.0),
   ([(-532,68),(-541,72.8),(-548,77.5),(-554,81.3),(-558,84)],5.2),([(-509,52),(-502,48.6),(-496,45.6),(-490.5,42.8),(-487,40.6)],4.8)]
paths=unary_union([LineString(c).buffer(w/2,cap_style=2,join_style=1) for c,w in P])
pave=unary_union([Point(C).buffer(17.4,48),paths]).buffer(1.6,join_style=1).buffer(-1.6,join_style=1)
inner=Point(C).buffer(12.55,12);chan=Point(C).buffer(12.95,12)
lawn=[g for g in S.difference(pave).geoms if g.area>.3]
# the ribbon seat outside the fence: its outer edge swings in and out
L=ring.length;e=1 if G.exterior.is_ccw else -1
def wob(s): return 2.55+.75*math.sin(s/L*2*math.pi*7+.6)+.35*math.sin(s/L*2*math.pi*13+2)
def off(s,d):
    a=ring.interpolate((s-.7)%L);b=ring.interpolate((s+.7)%L);q=ring.interpolate(s%L);dx,dy=b.x-a.x,b.y-a.y;l=math.hypot(dx,dy)
    return(q.x+dy/l*d*e,q.y-dx/l*d*e)
gs=sorted([(ring.project(Point(p)),w) for p,w in GATES]+[(ring.project(Point(-507,37.5)),9.4)])
seats=[];fen=[]
def rs(q): return[[round(v,2) for v in p] for p in q]
for i,(s,w) in enumerate(gs):
    t,x=gs[(i+1)%len(gs)];t=t if i<len(gs)-1 else t+L;a,b=s+w,t-x
    if b-a<4: continue
    n=max(4,round((b-a)/1.2));k=lambda j:a+(b-a)*j/n
    seats.append([rs([off(k(j),wob(k(j))) for j in range(n+1)]),rs([off(k(j),.12) for j in range(n+1)])])
    a,b=s+w*(.94 if w<5 else 1),t-x*(.94 if x<5 else 1);n=max(2,round((b-a)/1.2));fen.append(rs([off(k(j),-.1) for j in range(n+1)]))
def parts(g): return [x for x in (g.geoms if hasattr(g,'geoms') else [g]) if x.geom_type=='Polygon' and x.area>.02]
def enc(g): return[[[int(round(v*100)) for p in list(r.coords)[:-1] for v in p] for r in [x.exterior]+list(x.interiors)] for x in parts(g.simplify(.004))]
out=dict(lawn=enc(unary_union(lawn)),path=enc(S.intersection(pave).difference(chan)),inner=enc(inner.difference(Point(C).buffer(3.0,20))),chan=enc(chan.difference(inner)),
  seat=seats,fence=fen,gate=[[round(v,2) for v in [*off(s-w*.94,-.1),*off(s+w*.94,-.1)]] for s,w in gs if w<5],ccw=e,
  lawnEdge=[rs(p) for g in lawn for p in [list(g.exterior.coords)]],ter=rs(list(TER.exterior.coords)[:-1]),area=rs(list(G.exterior.coords)[:-1]))
# lawn kerbs only where a lawn meets the paving
E=[];pb=pave.boundary.buffer(.05)
for g in lawn:
    l=g.exterior.intersection(pb)
    from shapely.ops import linemerge
    l=linemerge(l) if l.geom_type=='MultiLineString' else l
    for q in (l.geoms if hasattr(l,'geoms') else [l]):
        if q.length>1: E.append(rs(q.simplify(.01).coords))
out['lawnEdge']=E
js='// Leicester Square garden: the parts of its ground, cut by tools/sculpt/lsqs_ground.py. lawn, path, inner, chan: rings in centimetres (x,y,x,y...); the rest in metres.\nexport const GR='+json.dumps(out,separators=(',',':')).replace('"','')+';\n'
js=re.sub(r'(?<![\d.])(-?\d+)\.0(?=[,\]])',r'\1',js)
open(R+'src/lm_lsqs_g.js','w').write(js);print(len(js),{a:len(b) for a,b in out.items() if a!='ccw'},'ccw',e)
if __name__=='__main__':
    from PIL import Image,ImageDraw
    s=13;X0,Y1=-565,125;im=Image.new('RGB',(1170,1300),(150,150,150));d=ImageDraw.Draw(im);q=lambda p:((p[0]-X0)*s,(Y1-p[1])*s)
    for k,c in dict(lawn=(80,130,60),path=(95,97,102),inner=(120,124,128),chan=(210,210,205)).items():
        for g in out[k]:
            for j,r in enumerate(g): d.polygon([q((r[i]/100,r[i+1]/100)) for i in range(0,len(r),2)],fill=c if j==0 else (20,20,20))
    d.polygon([q(p) for p in out['ter']],fill=(180,150,120))
    for o,i in seats: d.polygon([q(p) for p in o+i[::-1]],fill=(110,80,50));d.line([q(p) for p in o],fill=(255,255,255),width=7)
    for o in fen:d.line([q(p) for p in o],fill=(255,0,255),width=2)
    for o in out['gate']:d.line([q(o[:2]),q(o[2:])],fill=(255,0,0),width=3)
    for o in E:d.line([q(p) for p in o],fill=(0,0,0),width=2)
    for i,t in enumerate(D['pt']['tree']):
        p=q(t)
        if 0<p[0]<1170 and 0<p[1]<1300: d.ellipse((p[0]-4,p[1]-4,p[0]+4,p[1]+4),outline=(0,255,0),width=2);d.text((p[0]+5,p[1]),str(i),fill=(255,255,0))
    im.save(R+'out/gplan.png')
