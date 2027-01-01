# The first piece's kerbs, paint and street things moved to where the photographs show them. Run after cycle_core.py, before levels_core.py.
import sys,os,json,math,numpy as np,mapbox_earcut as earcut;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from streets import *
import paint,survey,shapely.ops
os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
D=json.load(open('dist/core.json'));REG=box(-560,-400,500,340);C=City(REG);rd,trk,isl=layout(C,verbose=False);S=survey.Survey(REG);V=D['g']['v'];I=D['g']['i'];u=lambda p:[(p[i]/100,p[i+1]/100) for i in range(0,len(p),2)];r_=lambda c:[int(round(float(v)*100)) for p in c for v in p]
A=np.array([306.7,26.1]);T=np.array([.4862,-.8739]);N=np.array([-.8739,-.4862]);bridge=Polygon([A+T*s+N*d for s,d in((-3,-13),(500,-13),(500,13),(-3,13))])
solid=unary_union([Polygon(u(b['p'])).buffer(0) for b in D['b']])
TR=[];K={}
for k in range(0,len(I),3):
    t=I[k:k+3];p=Polygon([(V[i*3]/100,V[i*3+1]/100) for i in t]);m=V[t[0]*3+2];TR.append((m,t,p));K.setdefault(m,[]).append(p.buffer(.004,join_style=2))
K={m:unary_union(p).buffer(-.003,join_style=2) for m,p in K.items()};print({m:round(g.area) for m,g in K.items()})
low=unary_union([Polygon(u(q[0]),[u(h) for h in q[1:]]).buffer(0) for q in D['road']]);trk=K.get(7,Polygon());new=S.road.intersection(REG).union(trk).buffer(0)
ch=new.symmetric_difference(low).intersection(S.seen.buffer(4)).difference(bridge.buffer(2)).difference(solid.buffer(.05));ch=ch.buffer(-.08).buffer(.08);Z=unary_union([p for p in polys(ch) if p.area>.3]+[LineString(m['p']).buffer(m['w']/2) for m in json.load(open('data/medians.json'))['medians']]).buffer(.4).intersection(REG).difference(bridge)
pool=[q for q in TR if q[0] in(0,1,14) and q[2].intersects(Z)];keep=[q for q in TR if not(q[0] in(0,1,14) and q[2].intersects(Z))]
zone=unary_union([p for _,_,p in pool]).buffer(.004);was=unary_union([p for m,_,p in pool if m==1]).buffer(.004)
road=was.difference(Z).union(new.intersection(Z).intersection(zone)).difference(trk);road=unary_union([p for p in polys(road.buffer(-.06).buffer(.06)) if p.area>.8]);zone=zone.simplify(.004);road=road.simplify(.035).intersection(zone);pave=zone.difference(road);MD=json.load(open('data/medians.json'));md=unary_union([LineString(m['p']).buffer(m['w']/2-.3) for m in MD['medians']]).intersection(pave);pave=pave.difference(md);nn=lambda g:sum(len(r.coords) for p in polys(g) for r in [p.exterior,*p.interiors]);print('corners',nn(zone),nn(road),nn(pave));print('changed',round(ch.area),'m2 zone',round(zone.area),'road',round(was.area),'->',round(road.area))
nv=[];ni=[];mp={};old={}
def vid(x,y,m):
    k=(int(round(x*50))*2,int(round(y*50))*2,m)
    if k not in mp:mp[k]=len(nv)//3;nv.extend(k)
    return mp[k]
for m,t,p in keep:
    for i in t:
        if i not in old:old[i]=len(nv)//3;nv.extend(V[i*3:i*3+3])
        ni.append(old[i])
for m,g in((1,road),(0,pave),(2,md)):
    ps=polys(g);tr=STRtree(ps);x0,y0,x1,y1=g.bounds
    for cx in np.arange(math.floor(x0/10)*10,x1,10):
        for cy in np.arange(math.floor(y0/10)*10,y1,10):
            q=box(cx,cy,cx+10,cy+10)
            for k in tr.query(q):
                for p in polys(ps[k].intersection(q)):
                    if p.area<.02:continue
                    v=np.array(p.exterior.coords[:-1]);ends=[len(v)]
                    for h in p.interiors:w=np.array(h.coords[:-1]);v=np.vstack([v,w]);ends.append(len(v))
                    t=earcut.triangulate_float64(v,np.array(ends,dtype=np.uint32))
                    for a in range(0,len(t),3):
                        P=[v[j] for j in t[a:a+3]];ar=(P[1][0]-P[0][0])*(P[2][1]-P[0][1])-(P[1][1]-P[0][1])*(P[2][0]-P[0][0])
                        if abs(ar)>1e-4:J=[vid(*z,m) for z in P];ni+=J if ar>0 else J[::-1]
# flat slivers left by rounding go
VV=np.array(nv).reshape(-1,3)[:,:2]/100;TT=np.array(ni).reshape(-1,3);q=VV[TT];ar=np.abs((q[:,1,0]-q[:,0,0])*(q[:,2,1]-q[:,0,1])-(q[:,1,1]-q[:,0,1])*(q[:,2,0]-q[:,0,0]))/2;e=np.max([np.hypot(*(q[:,i]-q[:,(i+1)%3]).T) for i in range(3)],0);ok=(2*ar/np.maximum(e,1e-6)>.004);print('slivers',(~ok).sum(),'of',len(ok));ni=TT[ok].ravel().tolist();us,inv=np.unique(ni,return_inverse=True);nv=np.array(nv).reshape(-1,3)[us].ravel().tolist();ni=inv.tolist()
D['g']=dict(v=[int(v) for v in nv],i=ni)
L=low.difference(zone).union(road).union(trk).buffer(.03,join_style=2).buffer(-.03,join_style=2).intersection(REG);L=[p for p in polys(L) if p.area>1];D['road']=[[r_(r.coords) for r in [p.exterior,*[h for h in p.interiors if Polygon(h).area>.3]]] for p in L];L=unary_union(L)
# ---- paint
S.roads(rd,trk,C);S.C=C;rr=L.difference(trk);cz=unary_union([Point(f['at']).buffer(4.5) for f in C.F.get('crossing',[])]+[Polygon()]);mk=[(t,LineString(u(c))) for t,c in D['mk']];red=unary_union([l.buffer(1.5) for t,l in mk if t==4]+[Polygon()])
S.seen=S.seen.difference(bridge.buffer(1))
mk,bike,F=S.marks(mk,D.get('bike',[]),rr,trk,red,cz);n_=len(mk);mk=paint.uncross(mk,C);print('uncrossed',n_-len(mk));D['mk']=[[t,r_(l.coords)] for t,l in mk if len(l.coords)>1 and not (t==0 and l.intersects(bridge) and l.length<1)];D['bike']=bike
orr=lambda c:c if sum((b[0]-a[0])*(b[1]+a[1]) for a,b in zip(c,c[1:]+c[:1]))<0 else c[::-1];PP=[[0,0,r_(orr([tuple(p) for p in c]))] for _,c in F]
walk=unary_union([p for m,g in K.items() if m in(0,) for p in polys(g)]).union(pave).union(md)
for x,y,h,l_,w_,k in S.pt['cover']:
    p=Point(x,y)
    if not REG.contains(p) or solid.buffer(.3).contains(p) or bridge.contains(p) or not(L.contains(p) or walk.contains(p)):continue
    a=survey.U(h);b=np.array([a[1],-a[0]]);c=np.array((x,y));PP.append([1+(k==1),0 if L.contains(p) else 1,r_(orr([tuple(c+a*i*l_/2+b*j*w_/2) for i,j in((-1,-1),(-1,1),(1,1),(1,-1))]))])
D['pp']=PP;D['tn']=survey.tint([-560,-400,500,340])
# ---- things
kb=L.boundary
def kerb(x,y,R=12):
    q=Point(x,y)
    if kb.distance(q)>R:return None
    n=shapely.ops.nearest_points(kb,q)[0];d=np.array([x-n.x,y-n.y]);l=np.hypot(*d);d=d/l if l>.05 else np.array([1.,0.])
    if L.contains(Point(n.x+d[0]*.3,n.y+d[1]*.3)):d=-d
    return n.x,n.y,d[0],d[1]
W=walk.union(L).buffer(.1);shapely.prepare(W);pt=D['pt'];O=dict(lamp=[[*q[:2],0,1] for q in pt['street_lamp']],bollard=[[*q[:2],0,1] for q in pt['bollard']],signal=[[*q[:2],0,1] for q in pt['traffic_signals']],bin=[[*q[:2],0,1] for q in pt['waste_basket']],bench=[[*q[:2],0,1] for q in pt['bench']],phone=[[-150,-124],[-147.5,-122.4],[-298,-36.8],[-295.6,-36.7],[128,113],[-45,-3],[12,208]]);n0={k:len(v) for k,v in O.items()}
P=dict(bicycle_parking=[[round(v,2) for v in f['at']] for f in C.F.get('bicycle_parking',[])],bicycle_rental=[[round(v,2) for v in f['at']] for f in C.F.get('bicycle_rental',[])])
pav=REG.difference(L).difference(solid);S.things(O,P,kerb,pav,L,isl,solid,np.random.default_rng(5))
ML=[LineString(m['p']) for m in MD['medians']];onm=lambda q:min(l.distance(Point(q[:2])) for l in ML)<1.9
for k in('lamp','bollard','bin','signP','signN','phone'):O[k]=[q for q in O.get(k,[]) if not onm(q)]
O['lamp']=[q for q in O['lamp']]+[[*q,MD['lamp_turn'],3] for q in MD['lamps']];O['bollard']+=[[*q,0,1] for q in MD['bollards']]
OKAY=lambda q:W.contains(Point(q[:2])) and not bridge.contains(Point(q[:2]))
pt['street_lamp']=[q[:2] for q in O['lamp'] if q[3]==1];pt['bollard']=[q[:2] for q in O['bollard']];pt['traffic_signals']=[q[:2] for q in O['signal']];pt['waste_basket']=[q[:2] for q in O['bin'] if OKAY(q)];pt['bench']=[q[:2] for q in O['bench']]
D['xt']={k:[q for q in O[k] if OKAY(q)] for k in('hoop','bike','hire','dock','terminal','signP','signN','signK','cabinet')};D['xt']['lamp']=[q for q in O['lamp'] if q[3] in(0,3) and OKAY(q)]
print({k:(n0.get(k,0),len(v)) for k,v in O.items()},'marks',len(D['mk']),'covers etc',len(PP),'triangles',len(I)//3,'->',len(ni)//3);json.dump(D,open('dist/core.json','w'),separators=(',',':'))
