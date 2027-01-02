# The rest of London, drawn as plain blocks: inside the borough from the measured outlines, beyond it from the open map. Also the distant ground, water and planting.
# -> dist/city.bin, dist/ground.png, data/far_hf.json, data/outroads.json, data/river.json      python3 tools/far2.py
import sys;sys.path.insert(0,'tools')
from geo import *
import numpy as np,struct,json,gzip,base64,os
from shapely.geometry import *
from shapely.geometry.polygon import orient
from shapely.ops import unary_union
from shapely.strtree import STRtree
from shapely.prepared import prep
from PIL import Image,ImageDraw
import warnings;warnings.filterwarnings('ignore')
import streets as ST
from streets import L,xy,polys,lines
WX0,WY0,WX1,WY1=-7800,-4000,5000,4600
REG=box(-560,-400,500,340);BD=Polygon(xy(L('boundary'))).buffer(0)
TL=[(json.load(open('tools/areas/'+f)),f[:-5]) for f in sorted((f for f in os.listdir('tools/areas') if f.endswith('.json')),key=lambda f:(json.load(open('tools/areas/'+f)).get('order',0),f))]
def tile(x,y):
    for k,(t,_) in enumerate(TL):
        b=t['box']
        if b[0]<x<b[2] and b[1]<y<b[3]:return k+1
    return 0
city=load('city2');parts=load('parts2');lu=load('landuse2');water=load('water2');pb={k:v for k,v in parts.groupby('building_id')}
WG=[g.buffer(0) for g in water.g if g.geom_type in('Polygon','MultiPolygon') and g.area>900];WU=unary_union(WG);WP=prep(WU)
big=[p for p in polys(unary_union([g for g in WG])) if p.area>400000]
rv=[p.intersection(box(-3600,-3400,1600,200)) for p in big];rv=[p for q in rv for p in polys(q) if p.area>300000 and p.bounds[2]>0]
print('river',[([round(v) for v in p.bounds],round(p.area)) for p in rv])
json.dump([[[round(v,2) for c in r.coords for v in c] for r in [p.exterior,*p.interiors]] for p in rv],open('data/river.json','w'))
def h_of(h,f,a,sd):
    if h==h and h:return h
    if f==f and f:return f*3.3+2.5
    return (6 if a<60 else 11 if a<160 else 14 if a<500 else 18)+((sd*2654435761)%2**32/2**32-.5)*5
rec=[];LOOK=json.load(open('data/look.json'));CODE=dict(S=0,T=0,P=0,Q=0,C=0,H=0,D=0,W=0,V=1,G=1,K=1,CB=1,N=2,M=3,B=4)
PK=L('buildings');PG=[Polygon(xy(q['p'][0]),[xy(h) for h in q['p'][1:] if len(h)>5]).buffer(0) for q in PK];pid={};[pid.setdefault(q['part_of'],[]).append(i) for i,q in enumerate(PK) if q.get('part_of')]
def put(g,h,m,st,col,tl,tol):
    for p in polys(g):
        p=orient(p.simplify(tol),1.0)
        if p.area<4 or not p.is_valid:continue
        v=np.array(p.exterior.coords[:-1])
        if 3<=len(v)<=250:rec.append((int((p.centroid.x-WX0)//500),int((p.centroid.y-WY0)//500),v,h,m,st,col,tl))
for i,q in enumerate(PK):
    if q.get('part_of'):continue
    g=PG[i]
    if g.intersects(REG) and REG.contains(g.centroid):continue
    c=g.centroid;t=tile(c.x,c.y);h=q.get('h') or 0
    if h<2.5:h=q.get('osm_height') or 0
    if h<2.5 or g.area<(30 if h<6 else 18):continue
    if WP.contains(c) and g.intersection(WU).area>.45*g.area:continue
    s=LOOK[i] if isinstance(LOOK,list) else LOOK[str(i)];col=0
    if s[2]:col=s[2]
    ps=[j for j in pid.get(q['id'],[]) if (PK[j].get('h') or 0)>2.5] if (q.get('parts_cover') or 0)>.6 else []
    if ps:
        for j in ps:put(PG[j],PK[j]['h'],0,CODE[s[0]],col,t,.8)
    else:put(g,h,0,CODE[s[0]],col,t,.8 if g.area<4000 else 1.1)
print('borough',len(rec))
pt=STRtree(PG);drop={'London Eye','Hungerford Bridge'};n=0
for r in city.itertuples():
    g=r.g;c=g.centroid
    if g.intersects(REG) or r.nm in drop or not(WX0<c.x<WX1 and WY0<c.y<WY1):continue
    db=BD.distance(c)
    if db<40 and any(PG[k].intersection(g).area>.3*g.area for k in pt.query(g)):continue
    if db==0:continue
    a=g.area;n+=1;H=h_of(r.height,r.num_floors,a,n);d=min(db,math.hypot(c.x,c.y))
    if WP.intersects(g) and g.intersection(WU).area>.45*a:continue
    if d>2600 or d>150 and a<45 and H<20 or d>450 and a<80 and H<20 or d>800 and a<150 and H<22 or d>1200 and a<260 and H<26 or d>1700 and a<480 and H<32 or d>2100 and a<900 and H<34:continue
    items=[(g,H,0)]
    if r.has_parts and r.id in pb and (H>28 or d<500):
        its=[(p.g,h_of(p.height,p.num_floors,a,n),(0 if p.min_height!=p.min_height or p.min_height is None else p.min_height)) for p in pb[r.id].itertuples() if not(p.is_underground is True)];its=[z for z in its if z[1]>z[2] and z[0].area>4]
        if its and sum(z[0].area for z in its)>.6*a:items=its
    m=r.facade_material if isinstance(r.facade_material,str) else '';st={'brick':1,'stone':0,'plaster':2,'glass':3,'concrete':4,'metal':3}.get(m)
    if st is None:
        u=(n*7919*2654435761%2**32)/2**32;st=3 if H>60 else ((0 if u<.2 else 1 if u<.75 else 2 if u<.9 else 4) if H<35 else (3 if u<.5 else 4 if u<.8 else 0))
    for g2,h2,m2 in items:put(g2,h2,m2,st,0,tile(c.x,c.y)*0,.8 if d<300 else 1.4 if d<1000 else 2.4)
rec.sort(key=lambda r:(r[1],r[0]))
o=bytearray();o+=struct.pack('<4sII',b'LDN2',len(rec),0)
for tx,ty,v,h,m,st,col,t in rec:
    o+=struct.pack('<BBHHBBBB',len(v),st,min(65535,int(round(h*10))),int(round(m*10)),t,*(col if col else(0,0,0)))
V=np.concatenate([r[2] for r in rec]);q=np.round(V*4).astype('<i2');q0=np.round(V*4)
assert abs(q0).max()<32767;o+=q[:,0].tobytes()+q[:,1].tobytes()
# planting: the measured trees inside the borough, a scatter in the parks beyond
rg=np.random.default_rng(4);TR=[];bt=STRtree(list(city.g))
for t in L('trees')['rows']:
    x,y=t[0],t[1];h=t[3] or 9
    if REG.contains(Point(x,y)):continue
    if not t[4] and (h<6 or h>32):continue
    TR.append((x,y,h,tile(x,y)))
def tr(x,y,m=5):
    if REG.contains(Point(x,y)) or BD.contains(Point(x,y)) or len(bt.query(Point(x,y).buffer(m),predicate='intersects')) or WP.contains(Point(x,y)):return
    TR.append((x,y,9+rg.uniform(0,7),0))
for g,c in zip(lu.g,lu['class']):
    if c not in('park','garden','grass','cemetery','village_green'):continue
    for p in polys(g):
        d=BD.distance(p.centroid)
        if d>1700 or p.area<250:continue
        a,b,c2,e=p.bounds
        for _ in range(int(min(260,p.area/(170 if d<500 else 420)))):
            x,y=rg.uniform(a,c2),rg.uniform(b,e)
            if p.contains(Point(x,y)):tr(x,y)
TQ=np.array(TR);TQ[:,2]*=4;TQ=np.round(TQ).astype('<i2');o+=struct.pack('<I',len(TQ))+TQ.tobytes()
open('dist/city.bin','wb').write(o);print(len(rec),'blocks',len(V),'corners',len(TQ),'trees',len(o)//1024,'KB gz',len(gzip.compress(bytes(o)))//1024)
# what the distant ground is: 1 green, 2 water, 3 railway
W,Hh=(WX1-WX0)//4,(WY1-WY0)//4;im=Image.new('L',(W,Hh),0);dr=ImageDraw.Draw(im)
def dp(g,c):
    for p in polys(g):
        P=lambda r:[((x-WX0)/4,(WY1-y)/4) for x,y in r.coords];dr.polygon(P(p.exterior),fill=c)
        for h in p.interiors:dr.polygon(P(h),fill=0)
for g,c in zip(lu.g,lu['class']):
    if c in('park','garden','grass','cemetery','golf_course','recreation_ground','meadow','village_green','playground','pitch'):dp(g,1)
for g,c in zip(lu.g,lu['class']):
    if c=='railway':dp(g,3)
for g in WG:dp(g,2)
cl=np.array(im);print(np.bincount(cl.ravel()));Image.fromarray(cl*80).save('dist/ground.png',optimize=True)
# distant heights on a 100 m grid: measured inside the borough, the open elevation tiles elsewhere
import terrain
from scipy.ndimage import gaussian_filter
F,xs,ys=terrain.grid(13,WX0,WY0,WX1,WY1,100,60)
G4=L('ground');GV=np.frombuffer(gzip.decompress(base64.b64decode(G4['data'])),'<i2').reshape(G4['ny'],G4['nx'])/100.;S=gaussian_filter(GV,12)
from scipy.ndimage import map_coordinates
X,Y=np.meshgrid(xs,ys);u,v=(X-G4['x0'])/4,(Y-G4['y0'])/4;m=map_coordinates(S,[v,u],order=1,mode='nearest');e=np.maximum.reduce([-u,-v,u-G4['nx']+1,v-G4['ny']+1]);w=np.clip(1-e/60,0,1);print('step where the two meet',np.abs((F-m)[(e<0)&(e>-20)]).mean().round(2))
F=F*(1-w)+m*w;hf=dict(x0=WX0,y0=WY0,d=100,nx=F.shape[1],ny=F.shape[0],v=[int(round(z*10)) for z in F.ravel()]);json.dump(hf,open('data/far_hf.json','w'))
for f in('dist/core.json','data/core.joined.json','data/core.base.json'):
    D=json.load(open(f));D['hf']=hf;json.dump(D,open(f,'w'),separators=(',',':'))
# roads beyond the borough's own survey
rd=load('roads2');mine=unary_union([LineString(xy(q['p'])).buffer(2.5) for q in L('streets') if q['t']=='road' and len(q['p'])>3 and BD.exterior.distance(LineString(xy(q['p'])))<200]);near=BD.exterior.buffer(700);out=[]
for r in rd.itertuples():
    if r.subtype!='road' or not isinstance(r[r._fields.index('_4')] if '_4' in r._fields else '',str):pass
cls=list(rd['class']);sub=list(rd.subclass);fl=list(rd.road_flags)
for k,g in enumerate(rd.g):
    if cls[k] not in ST.W and cls[k] not in('pedestrian',) or not g.intersects(near) or sub[k] in('driveway','parking_aisle'):continue
    f=[z for q in (fl[k] if fl[k] is not None else []) for z in q['values']]
    if 'is_tunnel' in f:continue
    for l in lines(g.difference(BD.buffer(6)).difference(mine).intersection(near)):
        if l.length>4:out.append(dict(t='road',c=cls[k],p=[round(v,1) for c in l.coords for v in c],n=rd.nm.iloc[k] or None))
json.dump(out,open('data/outroads.json','w'),separators=(',',':'));print('outside roads',len(out))
