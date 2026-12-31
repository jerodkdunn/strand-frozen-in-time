import sys;sys.path.insert(0,'tools')
from geo import *
import numpy as np,struct,json,gzip
from shapely.geometry import *
from shapely.geometry.polygon import orient
from shapely.strtree import STRtree
from PIL import Image,ImageDraw
import warnings;warnings.filterwarnings('ignore')
REG=box(-560,-400,500,340)
city=load('city');parts=load('parts');lu=load('landuse');water=load('water')
def polys(g):
    if g.is_empty:return []
    if g.geom_type=='Polygon':return [g]
    return [p for q in getattr(g,'geoms',[]) for p in polys(q)]
pb={k:v for k,v in parts.groupby('building_id')}
def h_of(h,f,a,sd):
    if h==h and h: return h
    if f==f and f: return f*3.3+2.5
    return (6 if a<60 else 11 if a<160 else 14 if a<500 else 18)+((sd*2654435761)%2**32/2**32-.5)*5
from shapely.ops import unary_union
from shapely.prepared import prep as _pp
WU=unary_union([g.buffer(0) for g in water.g if g.area>3000]);WP=_pp(WU)
rec=[];n=0
drop={'London Eye','Hungerford Bridge'}
for r in city.itertuples():
    g=r.g;c=g.centroid;d=math.hypot(c.x,c.y)
    if g.intersects(REG) or d>4400 or r.nm in drop: continue
    if WP.intersects(g) and g.intersection(WU).area>.45*g.area: continue
    n+=1;a=g.area;H=h_of(r.height,r.num_floors,a,n)
    if d>1200 and a<70 and H<20:continue
    if d>2400 and a<150 and H<25:continue
    if d>3400 and a<260 and H<30:continue
    items=[(g,H,0)]
    if r.has_parts and r.id in pb and (H>28 or d<900):
        q=pb[r.id];its=[(p.g,h_of(p.height,p.num_floors,a,n),(0 if p.min_height!=p.min_height or p.min_height is None else p.min_height)) for p in q.itertuples() if not (p.is_underground is True)]
        its=[(p,h,m) for p,h,m in its if h>m and p.area>4]
        if its and sum(p.area for p,_,_ in its)>.6*a:items=its
    m=r.facade_material if isinstance(r.facade_material,str) else ''
    st={'brick':1,'stone':0,'plaster':2,'glass':3,'concrete':4,'metal':3}.get(m)
    if st is None:
        u=(n*7919*2654435761%2**32)/2**32
        st=3 if H>60 else ((0 if u<.35 else 1 if u<.75 else 2 if u<.85 else 4) if H<35 else (3 if u<.5 else 4 if u<.8 else 0))
    for g2,h2,m2 in items:
        for p in polys(g2):
            tol=.5 if d<900 else .9 if d<2000 else 1.6
            p=orient(p.simplify(tol),1.0)
            if p.area<4 or not p.is_valid:continue
            v=np.array(p.exterior.coords[:-1])
            if len(v)>250 or len(v)<3:continue
            rec.append((int((c.x+5000)//500),int((c.y+4000)//500),v,h2,m2,st))
rec.sort(key=lambda r:(r[1],r[0]))
o=bytearray();o+=struct.pack('<I',len(rec))
for tx,ty,v,h,m,st in rec:
    o+=struct.pack('<BBHH',len(v),st,min(65535,int(round(h*10))),int(round(m*10)))
V=np.concatenate([r[2] for r in rec]);q=np.round(V*4).astype('<i2');
o+=q[:,0].tobytes()+q[:,1].tobytes()
rg=np.random.default_rng(4);TR=[]
bt=STRtree([g for g in city.g])
def tr(x,y,m=5):
    if REG.contains(Point(x,y)) or len(bt.query(Point(x,y).buffer(m),predicate='intersects')): return
    if WP.contains(Point(x,y)): return
    TR.append((x,y))
for g,c in zip(lu.g,lu['class']):
    if c not in('park','garden','grass','cemetery','village_green'):continue
    for p in polys(g):
        d=math.hypot(p.centroid.x,p.centroid.y)
        if d>2600 or p.area<250:continue
        k=int(min(260,p.area/(170 if d<1200 else 420)));a,b,c2,e=p.bounds
        for _ in range(k):
            x,y=rg.uniform(a,c2),rg.uniform(b,e)
            if p.contains(Point(x,y)):tr(x,y)
for p in polys(WU):
    for ring in [p.buffer(9).exterior]:
        for s_ in np.arange(0,ring.length,13):
            q=ring.interpolate(s_)
            if math.hypot(q.x,q.y)<2300: tr(q.x,q.y,3)
TQ=np.round(np.array(TR)).astype('<i2');o+=struct.pack('<I',len(TQ))+TQ.tobytes();print('trees',len(TQ))
open('dist/city.bin','wb').write(o);print(len(rec),len(V),len(o)//1024,'KB gz',len(gzip.compress(bytes(o)))//1024)
# ground class raster 10x8km -> 2500x2000 @4m
W,Hh=2500,2000;im=Image.new('L',(W,Hh),0);dr=ImageDraw.Draw(im)
def dp(g,c):
    for p in polys(g):
        dr.polygon([((x+5000)/4,(4000-y)/4) for x,y in p.exterior.coords],fill=c)
        for h in p.interiors:dr.polygon([((x+5000)/4,(4000-y)/4) for x,y in h.coords],fill=0)
for r in lu.itertuples():
    k=getattr(r,'_9',None)
cls=lu['class']
for g,c,s in zip(lu.g,lu['class'],lu.subtype):
    if c in('park','garden','grass','cemetery','golf_course','recreation_ground','meadow','village_green','playground','pitch'):dp(g,1)
for g,c in zip(lu.g,cls):
    if c=='railway':dp(g,3)
for g,s in zip(water.g,water.subtype): dp(g,2)
cl=np.array(im);print(np.bincount(cl.ravel()))
im.putpalette([90,90,90,60,90,40,50,60,60,80,70,60]+[0]*756) if False else None
Image.fromarray(cl*80).save('dist/ground.png',optimize=True)
import os;print(os.path.getsize('dist/ground.png')//1024,'KB')
