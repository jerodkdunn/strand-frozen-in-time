# Streets run smoothly; the 4 m survey does not always: it reads a parked van, a pit, or the canal under a bridge. Along every street at ground
# level, find the stretches that break away from the street's own run and carry the level across them. Works on the whole borough at once so pieces meet.
import json,math,gzip,base64,sys,numpy as np
from scipy.spatial import cKDTree
W='/tmp/s/wm/'
G=json.load(open(W+'pack/ground_raw.json'));V=np.frombuffer(gzip.decompress(base64.b64decode(G['data'])),'<i2').reshape(G['ny'],G['nx'])/100.;V=V.copy();V0=V.copy();X0,Y0=G['x0'],G['y0']
def flat(p):
    o=[]
    def w(q):
        if isinstance(q[0],(int,float)):o.append([(q[i],q[i+1]) for i in range(0,len(q)-1,2)])
        else:
            for r in q:w(r)
    w(p);return o[0] if len(o)==1 or len(o[0])>1 else [r[0] for r in o]
S=json.load(open(W+'new/streets.json'));S=S if isinstance(S,list) else next(v for v in S.values() if isinstance(v,list))
import shapely
from shapely.geometry import LineString
from shapely.ops import linemerge
by={}
for q in S:
    if q.get('level') or q['c'] in('footway','path','steps','cycleway','bridleway','track') or 'gauge' in str(q['c']) or q.get('flags') and 'is_tunnel' in q['flags'] or q['c'] in('subway','light_rail','tram','funicular','monorail','narrow_gauge'):continue
    P=flat(q['p'])
    if len(P)>1:by.setdefault((q.get('n') or '?',) ,[]).append(LineString(P))
LN=[]
for k,v in by.items():
    if k[0]=='?':LN+=v;continue
    m=linemerge(shapely.MultiLineString(v)) if len(v)>1 else v[0];LN+=list(m.geoms) if hasattr(m,'geoms') else [m]
LN=[l for l in LN if l.length>24];LN.sort(key=lambda l:-l.length);print('streets',len(LN))
def at(x,y):
    u=np.clip((x-X0)/4,0,G['nx']-1.001);v=np.clip((y-Y0)/4,0,G['ny']-1.001);i=u.astype(int);j=v.astype(int);a=u-i;c=v-j
    return (V[j,i]*(1-a)+V[j,i+1]*a)*(1-c)+(V[j+1,i]*(1-a)+V[j+1,i+1]*a)*c
# The whole network at once: every 3 m along every street is a point tied to its neighbours and, more loosely, to what the survey read there.
# Single readings that disagree with all around them lose (absolute, not squared, error), and streets that cross share the point where they cross.
import scipy.sparse as sp
from scipy.sparse.linalg import spsolve
LAM=float(sys.argv[1]) if len(sys.argv)>1 else 60.
key={};P=[];E=[]
def node(x,y,share):
    if share:
        k=(round(x),round(y))
        for a in(0,-1,1):
            for c in(0,-1,1):
                if (k[0]+a,k[1]+c) in key:return key[(k[0]+a,k[1]+c)]
        key[k]=len(P)
    P.append((x,y));return len(P)-1
SEG=[l for v in by.values() for l in v]
for l in SEG:
    C=list(l.coords);prev=node(*C[0],1)
    for a,c in zip(C,C[1:]):
        L=math.dist(a,c);n=max(1,round(L/3))
        for k in range(1,n+1):
            q=node(a[0]+(c[0]-a[0])*k/n,a[1]+(c[1]-a[1])*k/n,k==n)
            if q!=prev:E.append((prev,q,max(L/n,.5)))
            prev=q
P=np.array(P);E=np.array(E);N=len(P);h=at(P[:,0],P[:,1]);i=E[:,0].astype(int);j=E[:,1].astype(int);w=LAM*3/E[:,2]
Lp=sp.coo_matrix((np.r_[w,w,-w,-w],(np.r_[i,j,i,j],np.r_[i,j,j,i])),shape=(N,N)).tocsc()
z=h.copy();W_=np.ones(N)
for it in range(40):
    zn=spsolve(Lp+sp.diags(W_),W_*h);e=np.abs(zn-z).max();z=zn;W_=1/np.maximum(np.abs(z-h),.05)
    if e<.02:break
d=z-h;ad=np.abs(d);f=np.clip((ad-.18)/.27,0,1);d=d*f*f*(3-2*f);d[(P[:,0]>225)&(P[:,0]<345)&(P[:,1]>20)&(P[:,1]<140)]=0 # Lancaster Place: a ramp and a bridge, set by hand in levels_core.py
print('points',N,'rounds',it,'moved >.3',int((np.abs(d)>.3).sum()),'>1',int((np.abs(d)>1).sum()))
# carry the change out over carriageway and pavement
T=cKDTree(P);YY,XX=np.mgrid[0:G['ny'],0:G['nx']];Q=np.c_[XX.ravel()*4+X0,YY.ravel()*4+Y0];r,k=T.query(Q,k=6,distance_upper_bound=17,workers=2);hit=np.isfinite(r[:,0]);r=r[hit];k=k[hit]
k=np.where(k==N,0,k);near=np.isfinite(r);goal=h+d;touch=np.zeros(N,bool);touch[d!=0]=True
for pas in range(5): # the grid is coarse: feed back what is still missing
    res=np.where(touch,goal-at(P[:,0],P[:,1]),0);wt=np.where(near,1/np.maximum(r,1. if pas==0 else .7)**(2 if pas==0 else 3),0);dl=(wt*res[k]).sum(1)/wt.sum(1);f=np.clip((16-r[:,0])/7,0,1) if pas==0 else np.clip((9-r[:,0])/5,0,1);f=f*f*(3-2*f);v=V.ravel().copy();v[hit]+=dl*f;V=v.reshape(V.shape)
G['data']=base64.b64encode(gzip.compress(np.round(V*100).astype('<i2').tobytes(),9)).decode();json.dump(G,open(W+'pack/ground.json','w'),separators=(',',':'))
ch=np.abs(V-V0);print('changed cells >.1',int((ch>.1).sum()),'>1',int((ch>1).sum()),'max',ch.max())
