import sys;sys.path.insert(0,'tools')
from geo import *
import numpy as np, json, struct, mapbox_earcut as earcut
from shapely.ops import unary_union, polygonize
from shapely.strtree import STRtree
from shapely.geometry import *
from shapely.geometry.polygon import orient
from scipy.ndimage import gaussian_filter
from PIL import Image,ImageDraw
import warnings;warnings.filterwarnings('ignore')
X0,Y0,X1,Y1=-560,-400,500,340
REG=box(X0,Y0,X1,Y1)
city=load('city');parts=load('parts');roads=load('roads');infra=load('infra');lu=load('landuse');land=load('land');places=load('places');water=load('water')
def polys(g):
    if g.is_empty:return []
    if g.geom_type=='Polygon':return [g]
    return [p for q in getattr(g,'geoms',[]) for p in polys(q)]
# --- stable index identical to survey map
sb=box(-520,-260,480,330)
idx={id_:i for i,id_ in enumerate(city[[g.intersects(sb) for g in city.g]].id)}
core=city[[g.intersects(REG) for g in city.g]].reset_index(drop=True)
core['i']=[idx.get(i,1000+k) for k,i in enumerate(core.id)]
#        style floors height
M={1660:'S 5 25',1661:'S 6 25',1647:'S 8 32',639:'S 8 30',657:'S 8 32',655:'S 8 30',659:'S 8 30',638:'S 8 30',628:'M 10 37',623:'S 7 26',624:'V 4 17',625:'V 4 17',626:'N 4 16',572:'V 5 21',573:'T 4 19',
566:'D 8 31',202:'V 5 21',203:'V 7 28',206:'D 6 24',211:'S 5 22',212:'V 5 22',213:'N 5 20',214:'S 5 21',217:'V 5 20',221:'V 5 22',222:'N 5 20',283:'D 5 21',280:'V 5 20',282:'V 4 18',276:'G 4 15',278:'G 4 16',277:'N 4 15',
293:'S 6 25',294:'S 6 27',272:'D 6 25',292:'V 4 17',418:'N 4 18.5',419:'N 4 17',402:'N 4 17',411:'N 4 17',393:'S 7 28',394:'S 7 28',627:'S 5 22',631:'S 6 24',629:'V 5 19',632:'G 5 18',633:'V 5 20',634:'N 5 19',635:'G 5 18',636:'V 5 20',637:'G 5 18',630:'V 5 19',
642:'P 3 20',641:'V 5 22',640:'S 5 23',653:'B 8 31',652:'S 7 28',650:'S 7 28',558:'D 8 30',557:'D 9 34',561:'S 7 28',560:'S 7 28',563:'S 8 31',565:'D 7 25',564:'V 5 21',207:'S 6 25',209:'S 7 32',208:'S 7 32',220:'V 6 23',218:'V 5 20',
325:'V 5 20',324:'S 5 19',323:'G 4 17',289:'V 5 19',288:'N 4 17',287:'M 5 18',291:'V 5 20',295:'S 6 24',297:'V 5 20',298:'S 5 21',296:'D 7 27',299:'S 6 23',417:'V 5 20',415:'N 5 19',416:'M 7 26',412:'S 5 21',413:'V 5 20',301:'V 6 24',368:'V 6 24',370:'M 8 32',392:'S 7 28',
539:'P 3 21',536:'S 6 26',503:'P 3 18',512:'P 3 17',401:'V 4 17',201:'V 5 20',400:'V 4 17',546:'P 3 17',547:'P 4 20',643:'V 7 28',551:'D 11 48',197:'V 4 20',198:'V 2 14',601:'V 2 16',190:'N 5 22',175:'V 5 23',176:'V 5 22',194:'S 5 22',196:'V 5 20',167:'V 4 18',166:'V 4 17',163:'V 4 16',164:'V 4 18'}
HERO={654:'stmary',397:'stmartin',502:'ngallery',542:'nelson',195:'market',165:'stpaulcg',336:'station',398:'crypt',540:'kiosk',541:'kiosk',395:'skip',396:'skip',518:'kiosk',491:'skip',369:'skip',219:'skip',649:'skip',648:'skip'}
SM={'brick':'VG','plaster':'N','stone':'S','concrete':'M','glass':'M'}
def rnd(i,k=0):return ((i*7919+k*104729+13)*2654435761%2**32)/2**32
def style(r):
    i=r.i;f=None if pd.isna(r.num_floors) else int(r.num_floors);h=None if pd.isna(r.height) else r.height
    if i in M:
        s,ff,hh=M[i].split();return s,int(ff),float(hh)
    mt=r.facade_material if isinstance(r.facade_material,str) else ''
    c=SM.get(mt)
    s=c[int(rnd(i)*len(c))] if c else ('V' if rnd(i)<.4 else 'G' if rnd(i)<.62 else 'S' if rnd(i)<.82 else 'N')
    a=r.g.area
    if a>1800 and s in'GV' and not c:s='D' if rnd(i,2)<.5 else 'S'
    if not f: f=max(1,round((h-1.5)/3.6)) if h else (2 if a<60 else 4 if a<250 else 5 if a<900 else 6)
    H=max(h or 0,f*3.45+2.2)
    if h and h>f*3.45+12:H=h
    return s,f,round(H,1)
def ring(p,t):
    p=orient(p.simplify(t),1.0);return p
B=[]
for r in core.itertuples():
    for k,p in enumerate(sorted(polys(r.g),key=lambda q:-q.area)):
        if p.area<8:continue
        s,f,h=style(r)
        B.append(dict(i=r.i,g=ring(p,.35),s=s,f=f,h=h,n=r.nm,hero=HERO.get(r.i) if k==0 or HERO.get(r.i)=='skip' else 'skip'))
# drop duplicates (209/208)
seen=[];
for b in B:
    if not any(b['g'].intersection(c['g']).area>.7*b['g'].area for c in seen):seen.append(b)
B=seen
# Bull Inn Court: a passage under the Strand front, then an alley a little over two metres wide past the Nell Gwynne
from shapely import affinity
ID={b['i']:b for b in B}
def cut(i,g):ID[i]['g']=ring(max(polys(ID[i]['g'].difference(g)),key=lambda p:p.area),.05)
cut(221,Polygon([(-9.3,44.9),(.3,32.3),(2.13,33.7),(-7.47,46.3)]))
cut(249,Polygon([(-39.2,82.7),(-45.7,90.9),(-48.0,89.8),(-41.0,81.2)]))
for i in(223,285):cut(i,Polygon([(-7.9,43.1),(-20.9,58.3),(-32,71.5),(-30.1,73.1),(-19,59.9),(-6,44.7)]))
# vessels and pontoons moored in the river are not buildings
RV=unary_union([g for g,c in zip(water.g,water['class']) if c=='river' and g.geom_type in('Polygon','MultiPolygon')]).buffer(0);BOATS=[]
for b in B:
    if not b['hero'] and b['g'].intersection(RV).area>.45*b['g'].area:
        b['hero']='boat';q=list(b['g'].minimum_rotated_rectangle.exterior.coords[:4]);BOATS.append([b['n'] or '',[[round(x,1),round(y,1)] for x,y in q]])
print('boats',BOATS)
T=STRtree([b['g'] for b in B])
allb=unary_union([b['g'].buffer(.05) for b in B if b['hero'] not in('skip','crypt','kiosk')])
# ---- walkable corridor
L=lambda *a:LineString(a)
strand=L((470,297),(380,262),(262,196),(232,166),(110,92),(0,24),(-115,-50),(-190,-112),(-262,-172),(-318,-226))
cor=unary_union([strand.buffer(30),L((262,196),(252,240),(258,262)).buffer(16),L((410,290),(330,262)).buffer(16),
 L((72,82),(26,155),(2,195)).buffer(13),Polygon([(-85,210),(-10,335),(50,290),(75,235),(15,185),(-45,165)]).buffer(4),L((-15,300),(-30,330)).buffer(9),L((3,31),(-7.7,44.6),(-20,59),(-41,83),(-47,92)).buffer(6),L((-104,60),(-50,92),(27,141)).buffer(9),L((240,170),(256,137),(272,106),(297,60)).buffer(15).intersection(Polygon([(200,180),(262,185),(330,75),(280,35),(200,60)])),
 L((-110,-34),(-315,-36)).buffer(12),L((-318,-20),(-318,-150)).buffer(28),L((-232,-40),(-228,-135)).buffer(10),L((-318,-134),(-190,-134)).buffer(14),
 Polygon([(-470,-140),(-330,-105),(-300,-225),(-300,-300),(-345,-325),(-450,-310),(-450,-235)]),L((-250,-215),(-185,-160)).buffer(28)]).intersection(REG)
openA=cor.difference(allb.buffer(.35)).buffer(-.4).buffer(.4)
openA=max(polys(openA),key=lambda p:p.area)
# ---- edge classification
def outward(a,b): # CCW ring -> outward normal is right-hand side
    d=np.array(b)-a;l=np.hypot(*d);return np.array([d[1],-d[0]])/max(l,1e-9),l
cs=[Point(p) for p in shapely.get_coordinates(openA.segmentize(14))]
ct=STRtree(cs);solid=STRtree([b['g'].buffer(-.4) for b in B if b['hero']!='skip'])
sol=[b['g'].buffer(-.4) for b in B if b['hero']!='skip']
def los(p,q):
    s=LineString([p,q]);return not any(sol[k].intersects(s) for k in solid.query(s))
near=openA.buffer(3)
for b in B:
    e=[];nh=[]
    c=list(b['g'].exterior.coords)
    for a,q in zip(c,c[1:]):
        n,l=outward(a,q);m=(np.array(a)+q)/2;t=Point(m+n*.45)
        cov=[k for k in T.query(t) if B[k] is not b and B[k]['g'].contains(t) and B[k]['hero']!='skip']
        if cov: e.append(0);nh.append(max(B[k]['h'] for k in cov));continue
        o=m+n*1.6;P0=Point(o)
        if near.contains(P0): e.append(2)
        else:
            v=1
            for k in ct.query(P0.buffer(38)):
                if (np.array(cs[k].coords[0])-m)@n>1 and los(o,cs[k]): v=2;break
            e.append(v)
        nh.append(0)
    b['e']=e;b['nh']=nh
# the two walls of the passage are lined by hand
for i,l in((221,[(-8.4,43.7),(-.6,33.5)]),(222,[(-8.4,43.7),(-.6,33.5)]),(249,[(-39.84,83.48),(-45.07,90.11)]),(248,[(-39.84,83.48),(-45.07,90.11)])):
    b=ID[i];c=list(b['g'].exterior.coords)
    for k,(a,q) in enumerate(zip(c,c[1:])):
        m=((a[0]+q[0])/2,(a[1]+q[1])/2);u=(q[0]-a[0],q[1]-a[1]);v=(l[1][0]-l[0][0],l[1][1]-l[0][1])
        if math.dist(a,q)>7 and abs(u[0]*v[1]-u[1]*v[0])<.12*math.hypot(*u)*math.hypot(*v) and LineString(l).distance(Point(m))<2.6: b['e'][k]=0;b['nh'][k]=99;print('lined',i,k)
# ---- signs
from shops import shops,formal,plates
shops(places,B,REG);formal(B);PL=plates(roads,B,REG);print('plates',len(PL))
# ---- roads
W={'trunk':5.2,'primary':5.0,'secondary':4.4,'tertiary':3.7,'residential':3.0,'unclassified':3.1,'service':1.9}
R=roads[(roads.subtype=='road')&np.array([g.intersects(REG) for g in roads.g])]
ped=unary_union([r.g for r in lu.itertuples() if r.subtype in('pedestrian',) and r.g.intersects(REG) and r.g.geom_type in('Polygon','MultiPolygon')])
islands=[]
kl=[r.g for r in infra.itertuples() if r._12=='kerb' and r.g.intersects(REG)] if False else [g for g,c in zip(infra.g,infra['class']) if c=='kerb' and g.intersects(REG)]
for g in kl:
    if g.geom_type=='LineString' and g.is_ring and Polygon(g).area<900: islands.append(Polygon(g))
    if g.geom_type=='Polygon' and g.area<900: islands.append(g)
# pair of parallel kerbs of the median along the Strand -> hull
rd=unary_union([r.g.buffer(W[r._4] if False else W[c]) for r,c in zip(R.itertuples(),R['class']) if c in W])
ped2=ped.intersection(box(-560,-400,-300,-90)).union(ped.intersection(box(-100,150,90,340))).union(ped.intersection(box(195,170,245,215)))
rd=rd.buffer(2.5).buffer(-2.5).difference(allb.buffer(1.5)).difference(ped2)
rd=rd.buffer(-1).buffer(1).buffer(.8).buffer(-.8)
rd=rd.difference(unary_union(islands).buffer(0)).intersection(REG).simplify(.08)
rd=MultiPolygon([p for p in polys(rd) if p.area>30])
def cls(c):return [g for g,k in zip(R.g,R['class']) if k==c]
sett=unary_union([g.buffer(4.5) for g in cls('pedestrian')]+[ped.intersection(box(-100,150,90,340))]).difference(box(300,170,500,340)).difference(box(-300,-140,-100,-90))
plaza=ped.intersection(box(-560,-400,-318,-90))
grass=unary_union([g for g,c in zip(lu.g,lu['class']) if c in('grass','park','garden','flowerbed') and g.intersects(REG) and g.geom_type in('Polygon','MultiPolygon')]).difference(plaza if False else Polygon())
basin=Polygon([(-435,-182),(-431,-179.5),(-422,-178),(-397.5,-171.5),(-400,-162),(-375,-155),(-372.5,-164.5),(-347,-157.6),(-338,-156.5),(-333.5,-159),(-322.7,-203.5),(-326,-216),(-337,-226),(-352,-236),(-383,-243.5),(-398,-244),(-414,-243),(-421.5,-231)])
steps=Polygon([(-397.5,-171.5),(-400,-162),(-375,-155),(-372.5,-164.5)])
# --- ground partition
river=unary_union([g for g,c in zip(water.g,water['class']) if c=='river' and g.geom_type in('Polygon','MultiPolygon')]).buffer(0)
free=REG.difference(river).difference(unary_union([b['g'].buffer(-.25) for b in B if b['hero'] not in('skip','crypt','market','nelson','kiosk')]))
# stairwells cut through the pavement: x, y, heading of the descent (deg), width, length
HOLES=json.load(open('src/stairs.json'))
from shapely import affinity
free=free.difference(unary_union([affinity.translate(affinity.rotate(box(-w/2,0,w/2,l),-h,origin=(0,0)),x,y) for x,y,h,w,l in HOLES]))
G={}
rest=free.difference(basin)
G['road']=rest.intersection(rd);rest=rest.difference(rd)
G['grass']=rest.intersection(grass);rest=rest.difference(grass)
G['plaza']=rest.intersection(plaza);rest=rest.difference(plaza)
G['sett']=rest.intersection(sett);rest=rest.difference(sett)
G['pave']=rest
G['basin']=free.intersection(basin).difference(steps)
MAT=dict(pave=0,road=1,sett=2,plaza=3,grass=4,basin=5)
gv=[];gi=[];vm={}
def vid(x,y,m):
    k=(round(x*50),round(y*50),m)
    if k not in vm: vm[k]=len(gv);gv.append(k)
    return vm[k]
S=10
for nm,g in G.items():
    m=MAT[nm]
    ps=polys(g);tr=STRtree(ps)
    for cx in np.arange(X0,X1,S):
        for cy in np.arange(Y0,Y1,S):
            q=box(cx,cy,cx+S,cy+S)
            for k in tr.query(q):
                for p in polys(ps[k].intersection(q)):
                    if p.area<.02:continue
                    v=np.array(p.exterior.coords[:-1]);ends=[len(v)]
                    for h in p.interiors:
                        w=np.array(h.coords[:-1]);v=np.vstack([v,w]);ends.append(len(v))
                    t=earcut.triangulate_float64(v,np.array(ends,dtype=np.uint32))
                    for a in range(0,len(t),3):
                        A=[v[j] for j in t[a:a+3]];ar=(A[1][0]-A[0][0])*(A[2][1]-A[0][1])-(A[1][1]-A[0][1])*(A[2][0]-A[0][0])
                        if abs(ar)<1e-4:continue
                        I=[vid(*q,m) for q in A];gi+= I if ar>0 else I[::-1]
print('ground',len(gv),len(gi)//3)
# --- markings
rl=[]
def lines(g):
    if g.is_empty:return []
    if g.geom_type in('LineString','LinearRing'):return [g]
    return [l for q in getattr(g,'geoms',[]) for l in lines(q)]
mainrd=unary_union([g.buffer(6) for c in('primary','secondary','tertiary') for g in cls(c)])
cross=[g for g,c in zip(infra.g,infra['class']) if c=='crossing' and g.geom_type=='Point' and REG.contains(g)]
cz=unary_union([g.buffer(4.5) for g in cross])
for off in(.45,.7):
    for l in lines(rd.buffer(-off).boundary.intersection(mainrd).difference(cz).intersection(REG.buffer(-2))):
        if l.length>3:rl.append((0,l.simplify(.05)))
for c in('primary','secondary','tertiary'):
    for g in cls(c):
        for l in lines(g.intersection(rd.buffer(-1.5)).difference(cz)):
            if l.length>8:rl.append((1,l))
main=[g for c in('primary','secondary','tertiary') for g in cls(c)]
for p in cross:
    n=min(main,key=lambda g:g.distance(p))
    if n.distance(p)>1.5:continue
    s=n.project(p);a=np.array(n.interpolate(max(0,s-1)).coords[0]);b_=np.array(n.interpolate(min(n.length,s+1)).coords[0]);d=(b_-a)/max(1e-6,np.hypot(*(b_-a)));q=np.array([-d[1],d[0]])
    for o in(-1.6,1.6):
        c0=np.array(p.coords[0])+d*o
        for l in lines(LineString([c0-q*9,c0+q*9]).intersection(rd.buffer(-.3))):
            if l.distance(Point(c0))<.5:rl.append((2,l))
    for o in(-3.6,3.6): # stop line
        c0=np.array(p.coords[0])+d*o
        for l in lines(LineString([c0-q*9,c0+q*9]).intersection(rd.buffer(-.9))):
            if l.distance(Point(c0))<.5:rl.append((3,l))
# --- points
def pts(d,c,z=REG):return [[round(g.x,2),round(g.y,2)] for g,k in zip(d.g,d['class']) if k==c and g.geom_type=='Point' and z.contains(g)]
P={k:pts(infra,k) for k in('street_lamp','bollard','traffic_signals','bench','bus_stop','post_box','waste_basket','bicycle_rental')}
P['tree']=pts(land,'tree')
P['bollard']+= [[round(x,2),round(y,2)] for g,k in zip(infra.g,infra['class']) if k=='bollard' and g.geom_type=='LineString' and REG.contains(g) for x,y in [g.interpolate(t).coords[0] for t in np.arange(0,g.length,1.6)]]
fen=[[int(k in('wall','retaining_wall')),[[round(x,2),round(y,2)] for x,y in g.simplify(.1).coords]] for g,k in zip(infra.g,infra['class']) if k in('wall','fence','retaining_wall') and g.geom_type=='LineString' and g.intersects(REG) and g.length>2]
ftn=[g for g,k in zip(water.g,water['class']) if g.intersects(box(-440,-250,-320,-150))]
# fountains outline
fo=[[ [round(x,2),round(y,2)] for x,y in g.exterior.simplify(.12).coords] for g,k in zip(infra.g,infra['class']) if k=='fountain' and g.geom_type=='Polygon' and g.intersects(box(-440,-250,-320,-150))]
fo+=[[ [round(x,2),round(y,2)] for x,y in p.exterior.simplify(.12).coords] for g in ftn for p in polys(g)]
# --- heights
hc=np.load('data/hcore.npy') # placeholder smoothing replaced below
from terrain import grid
g15,xs,ys=grid(15,-600,-440,560,400,5,1.5)
XX,YY=np.meshgrid(xs,ys);bb=basin.buffer(5);mask=np.array([[bb.contains(Point(x,y)) for x in xs] for y in ys])
w=gaussian_filter((~mask).astype(float),1.6)+1e-6;v=gaussian_filter(np.where(mask,0,g15),1.6)/w
fill=gaussian_filter(np.where(mask,0,g15),6)/(gaussian_filter((~mask).astype(float),6)+1e-9)
Hc=np.where(w>.15,v,fill)[::2,::2]
Hf=np.load('data/hfar.npy')
rnd2=lambda r:[int(round(v*100)) for xy in r for v in xy]
out=dict(b=[],boats=BOATS,pl=PL,holes=HOLES,g=dict(v=[int(v) for k in gv for v in (k[0]*2,k[1]*2,k[2])],i=gi),road=[[rnd2(r.coords) for r in [p.exterior,*p.interiors]] for p in rd.geoms],
 mk=[[t,rnd2(l.coords)] for t,l in rl],pt=P,fence=fen,fo=fo,basin=[list(p) for p in basin.exterior.coords[:-1]],steps=[list(p) for p in steps.exterior.coords[:-1]],
 walk=[rnd2(r.coords) for r in [openA.simplify(.1).exterior,*openA.simplify(.1).interiors]],
 hc=dict(x0=-600,y0=-440,d=10,nx=Hc.shape[1],ny=Hc.shape[0],v=[int(round(x*100)) for x in Hc.ravel()]),
 hf=dict(x0=-5000,y0=-4000,d=100,nx=Hf.shape[1],ny=Hf.shape[0],v=[int(round(x*10)) for x in Hf.ravel()]))
for b in B:
    if b['hero']=='skip':continue
    o=dict(i=b['i'],p=rnd2(b['g'].exterior.coords[:-1]),s=b['s'],f=b['f'],h=b['h'],e=b['e'],nh=[round(x,1) for x in b['nh']])
    if b['hero']:o['hero']=b['hero']
    if b['hero']=='boat':o['h']=4;o['f']=1
    if b['g'].interiors:o['q']=[rnd2(orient(Polygon(r)).exterior.coords[:-1]) for r in b['g'].interiors if Polygon(r).area>6]
    if b.get('sg'):o['sg']=b['sg']
    if b.get('fm'):o['fm']=1
    out['b'].append(o)
# parts for heroes that need survey data (gallery columns, market)
hp={}
for nm,i in(('ng',502),('mk',195),('sp',165),('nc',542),('ns',336)):
    bid=core[core.i==i].id.iloc[0]
    hp[nm]=[dict(p=rnd2(orient(q).exterior.simplify(.05).coords[:-1]),h=None if pd.isna(r.height) else r.height,m=None if pd.isna(r.min_height) else r.min_height,rs=r.roof_shape if isinstance(r.roof_shape,str) else None,rh=None if pd.isna(r.roof_height) else r.roof_height) for r in parts[parts.building_id==bid].itertuples() for q in polys(r.g)]
json.dump(hp,open('data/hero_parts.json','w'));out['hp']={k:[q for q in v] for k,v in hp.items()}
json.dump(out,open('dist/core.json','w'),separators=(',',':'))
import os,gzip
print('core.json',os.path.getsize('dist/core.json')//1024,'KB gz',len(gzip.compress(open('dist/core.json','rb').read()))//1024,'bld',len(out['b']),'route edges',sum(sum(x==2 for x in b['e']) for b in B),'marks',len(rl),{k:len(v) for k,v in P.items()},'heroparts',{k:len(v) for k,v in hp.items()},'fountains',[len(f) for f in fo])
tot=sum(outward(a,q)[1] for b in B if not b['hero'] for a,q,e in zip(list(b['g'].exterior.coords),list(b['g'].exterior.coords)[1:],b['e']) if e==2);print('tierB frontage m',tot)
import matplotlib;matplotlib.use('Agg');import matplotlib.pyplot as plt
fig,ax=plt.subplots(figsize=(22,15.4))
col=dict(pave='#cfc8b8',road='#555',sett='#a89',plaza='#dde',grass='#8b6',basin='#bbd')
for k,g in G.items():
    for p in polys(g):
        ax.fill(*p.exterior.xy,fc=col[k])
        for h in p.interiors: ax.fill(*h.xy,fc='w')
for p in polys(G['road']):ax.fill(*p.exterior.xy,fc=col['road']);[ax.fill(*h.xy,fc=col['pave']) for h in p.interiors]
for b in B:
    c=list(b['g'].exterior.coords);ax.fill(*b['g'].exterior.xy,fc='#fff')
    for a,q,e in zip(c,c[1:],b['e']):ax.plot([a[0],q[0]],[a[1],q[1]],c=['#ccc','b','r'][e],lw=1)
ax.plot(*openA.exterior.xy,c='lime',lw=1)
for t,l in rl:ax.plot(*l.xy,c=['y','w','c','m'][t],lw=.6)
ax.set_xlim(X0,X1);ax.set_ylim(Y0,Y1);ax.set_aspect('equal');plt.tight_layout();plt.savefig('/tmp/prep.png',dpi=75)
