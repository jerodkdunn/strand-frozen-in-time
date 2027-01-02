# The first piece's buildings moved to where the laser survey puts them (data/outline.json), with the pavement filled in where a wall draws back.
# Once only, on a dist/core.json laid with the old outlines: it marks itself with "ol":1.   /tmp/s/venv/bin/python tools/outline_core.py
import json,os,sys,math,numpy as np,shapely;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from streets import *
from scipy.spatial import cKDTree
import mapbox_earcut as earcut
os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
D=json.load(open('dist/core.json'));assert not D.get('ol'),'already moved'
u=lambda p:[(p[i]/100,p[i+1]/100) for i in range(0,len(p),2)];H={i for i,_ in json.load(open('/tmp/s/shf/heroes.json'))['core']};O=OUTL()
import re;RIG={i:m['d'] for m in json.loads(re.search(r'MOVED=(.*);',open('src/moved.js').read())[1]).values() for i in m.get('c',[])};H-=set(RIG) # landmarks that move in one piece
RAW=[(i,Polygon(xy(q['p'][0])).buffer(0)) for i,q in enumerate(L('buildings')) if not q.get('part_of')];T=STRtree([g for _,g in RAW]);G=[Polygon(u(b['p'])).buffer(0) for b in D['b']];old=unary_union(G)
row=[];none=0
for b,g in zip(D['b'],G):
    r=None
    if b['i'] not in H:
        c=sorted(((RAW[k][1].intersection(g).area,RAW[k][0]) for k in T.query(g)),reverse=True)
        if c and c[0][0]>.4*g.area and str(c[0][1]) in O:r=c[0][1]
        else:none+=1
    row.append(r)
PIN=unary_union([g for b,g,r in zip(D['b'],G,row) if r is None]);shapely.prepare(PIN)
# every corner's move, then corners that belong together get the same one
A=np.array([v for g in D['b'] for v in u(g['p'])]);M=np.zeros_like(A);n=0;own=[]
for b,r in zip(D['b'],row):
    for x,y in u(b['p']):
        if r is not None and PIN.distance(Point(x,y))>.35:q=mvpt(r,x,y);M[n]=(q[0]-x,q[1]-y)
        n+=1
K=cKDTree(A);M=np.array([M[k].mean(0) if not (abs(M[k]).sum(1)==0).any() or PIN.distance(Point(A[i]))>.35 else (0,0) for i,k in enumerate(K.query_ball_point(A,.35))])
n=0
for b in D['b']:
    c=len(b['p'])//2
    if b['i'] in RIG:M[n:n+c]=np.array(RIG[b['i']])/100
    n+=c
def at(p,m,x,y):
    b=(9e9,0,0);N=len(p)
    for k in range(N):
        a,c=p[k],p[(k+1)%N];l=(c[0]-a[0])**2+(c[1]-a[1])**2 or 1;t=max(0,min(1,((x-a[0])*(c[0]-a[0])+(y-a[1])*(c[1]-a[1]))/l));e=(a[0]+t*(c[0]-a[0])-x)**2+(a[1]+t*(c[1]-a[1])-y)**2
        if e<b[0]:q=m[k]+t*(m[(k+1)%N]-m[k]);b=(e,q[0],q[1])
    return x+b[1],y+b[2]
n=0
for b in D['b']:
    p=u(b['p']);m=M[n:n+len(p)];n+=len(p)
    for f in b.get('fs') or []:
        if f.get('w'):f['w']=[round(c*10) for k in(0,2) for c in at(p,m,f['w'][k]/10,f['w'][k+1]/10)]
    b['p']=[int(round(c*100)) for v,d in zip(p,m) for c in(v[0]+d[0],v[1]+d[1])]
new=unary_union([Polygon(u(b['p'])).buffer(0) for b in D['b']])
# pavement where the walls drew back: the kind of the ground beside it
V,I=D['g']['v'],D['g']['i'];W=np.array(V).reshape(-1,3);tr=np.array(I).reshape(-1,3);TR=shapely.polygons(W[tr][:,:,:2]/100.);km=W[tr[:,0],2];TT=STRtree(list(TR));F=old.buffer(.03).difference(new);mp={};ar=0;added=[]
def vid(x,y,m):
    k=(int(round(x*100)),int(round(y*100)),m)
    if k not in mp:mp[k]=len(V)//3;V.extend(k)
    return mp[k]
for p in polys(F):
    if p.area<.05:continue
    near=[k for k in TT.query(p.buffer(.3)) if TR[k].intersects(p.buffer(.3))];g=unary_union([TR[k].buffer(.005) for k in near])
    kinds=[int(km[k]) for k in near if km[k] not in(1,7,11)];kind=max(set(kinds),key=kinds.count) if kinds else 0
    for q in polys(p.difference(g)):
        if q.area<.02:continue
        ar+=q.area;v=np.array(q.exterior.coords[:-1]);e=[len(v)]
        for h in q.interiors:w=np.array(h.coords[:-1]);v=np.vstack([v,w]);e.append(len(v))
        t3=earcut.triangulate_float64(v,np.array(e,dtype=np.uint32))
        for a in range(0,len(t3),3):
            s=[v[j] for j in t3[a:a+3]];c=(s[1][0]-s[0][0])*(s[2][1]-s[0][1])-(s[1][1]-s[0][1])*(s[2][0]-s[0][0])
            if abs(c)>1e-4:z=[vid(*o,kind) for o in s];I+=z if c>0 else z[::-1]
# street things now inside a wall step out of it
shapely.prepare(new);mv=0
def out(x,y,c=.3):
    p=Point(x,y)
    if new.distance(p)>=c:return None
    e=new.boundary.interpolate(new.boundary.project(p));d=math.hypot(e.x-x,e.y-y) or 1e-6;s=1 if new.contains(p) else -1;return e.x+(e.x-x)/d*c*s,e.y+(e.y-y)/d*c*s
for g in(D['pt'],D['xt']):
    for k,l in g.items():
        for q in l:
            if isinstance(q,list) and len(q)>1 and all(isinstance(v,(int,float)) for v in q[:2]) and not old.buffer(-.1).contains(Point(q[0],q[1])) and new.contains(Point(q[0],q[1])):
                o=out(q[0],q[1])
                if o:q[0],q[1]=round(o[0],2),round(o[1],2);mv+=1
D['ol']=1;json.dump(D,open('dist/core.json','w'),separators=(',',':'),ensure_ascii=False)
m=np.hypot(*M.T);print('moved',sum(r is not None for r in row),'held',len(H),'unmatched',none,'corner move',np.percentile(m[m>0],[10,50,90,99]).round(2),'pavement',round(ar,1),'m2; things stepped out',mv)
# what the walls now leave to the kerb
R=unary_union([Polygon(u(q[0]),[u(h) for h in q[1:]]).buffer(0) for q in D['road']]);print('road under walls m2',round(R.intersection(old).area,1),'->',round(R.intersection(new).area,1))
