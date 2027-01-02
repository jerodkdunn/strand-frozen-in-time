# which way the paving is laid in every spot of a piece, and what it is laid with -> dist/<piece>-gp.webp (half a metre a pixel, north up)
#   red: direction across the street there, 0-255 for 0-180 degrees   green: what the ground is made of (0 = as the map says)
import json,sys,os,numpy as np
from scipy.spatial import cKDTree
from scipy.ndimage import gaussian_filter,uniform_filter
from PIL import Image
S=.5;R=os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))),'')
def un(r,pre=100.):
    a=np.asarray(r,float).reshape(-1,2)/pre;return a
def dp(p,tol):
    """fewest corners that keep a line within tol"""
    keep=[0,len(p)-1];st=[(0,len(p)-1)]
    while st:
        a,b=st.pop()
        if b<a+2:continue
        d=p[b]-p[a];L=np.hypot(*d);q=p[a+1:b]-p[a];e=np.abs(q[:,0]*d[1]-q[:,1]*d[0])/L if L>1e-6 else np.hypot(*q.T);k=int(e.argmax())
        if e[k]>tol:k+=a+1;keep.append(k);st+=[(a,k),(k,b)]
    return p[sorted(keep)]
def rings(D):
    return [un(w) for P in D['road'] for w in P]
def lines(D,box):
    """points every 20 cm along straightened kerbs (kind 0) and house fronts (kind 1), each with the direction of its line"""
    P,A,K=[],[],[];G=[]
    def add(p,tol,least,kind):
        if len(p)<2:return
        if np.hypot(*(p[0]-p[-1]))>.01:p=np.vstack([p,p[:1]])
        k=int(np.hypot(*(p-p.mean(0)).T).argmax());p=np.vstack([p[k:-1],p[:k+1]])
        q=dp(p,tol)
        for a,b in zip(q[:-1],q[1:]):
            d=b-a;L=np.hypot(*d)
            if L<least:continue
            if any(abs(a[i]-v)<.05 and abs(b[i]-v)<.05 for i in(0,1) for v in(box[i],box[i+2])):continue
            n=max(2,int(L/.2));t=(np.arange(n)+.5)/n;P.append(a+t[:,None]*d);A.append(np.full(n,len(G)));G.append((np.arctan2(d[1],d[0])%np.pi,L));K.append(np.full(n,kind))
    for r in rings(D):add(r,.35,1.6,0)
    for b in D['b']:add(un(b['p']),.25,4.,1)
    if not P:return None
    P,A,K,G=np.vstack(P),np.concatenate(A),np.concatenate(K),np.array(G)
    # a street has one direction: each stretch takes that of the longest one near it that runs within six degrees of its own
    t=cKDTree(P[::4]);an,le=G[:,0].copy(),G[:,1];st=np.r_[0,np.flatnonzero(np.diff(A))+1];N=[set() for _ in G]
    for g,i in zip(A[st],st):
        m=i+int(le[g]/.4)
        for j in (i,m):N[g]|=set(A[::4][t.query_ball_point(P[min(j,len(P)-1)],16)])
    for _ in range(3):
        b=an.copy();bl=le.copy()
        for g in range(len(G)):
            c=[k for k in N[g] if abs((an[k]-G[g,0]+np.pi/2)%np.pi-np.pi/2)<np.radians(6)]
            if c:k=max(c,key=lambda k:le[k]);b[g]=an[k];bl[g]=max(le[g],le[k]*.98)
        an,le=b,bl
    return P,an[A],K
def field(D,box):
    nx,ny=int(round((box[2]-box[0])/S)),int(round((box[3]-box[1])/S));X,Y=np.meshgrid(box[0]+(np.arange(nx)+.5)*S,box[3]-(np.arange(ny)+.5)*S);Q=np.stack([X.ravel(),Y.ravel()],1)
    g=lines(D,box)
    if g is None:return np.zeros((ny,nx)),np.full((ny,nx),99.),X,Y
    P,A,K=g;tk=cKDTree(P[K==0]) if (K==0).any() else None;tb=cKDTree(P[K==1]) if (K==1).any() else None
    a=np.zeros(len(Q));dk=np.full(len(Q),99.)
    if tb:_,j=tb.query(Q,workers=2);a=A[K==1][j]
    if tk:dk,j=tk.query(Q,workers=2);m=dk<11;a[m]=A[K==0][j[m]]
    return a.reshape(ny,nx),dk.reshape(ny,nx),X,Y
def snap(a):
    """round to the commonest directions, so that one straight street is laid one way"""
    n=720;h=np.bincount((a.ravel()/np.pi*n).astype(int)%n,minlength=n).astype(float);h=gaussian_filter(h,1.2,mode='wrap');o=np.arange(n);left=h.copy();to=np.full(n,-1)
    while (to<0).any():
        k=int(np.where(to<0,left,-1).argmax());r=[(k+i)%n for i in range(-4,5)];[to.__setitem__(j,k) for j in r if to[j]<0]
    return (to[(a/np.pi*n).astype(int)%n]+.5)/n*np.pi
def piece(name):
    f=R+('dist/core.json' if name=='core' else 'data/area_%s.json'%name);D=json.load(open(f));box=D.get('box') or [-560,-400,500,340];a,dk,X,Y=field(D,box);a=snap(a)
    # out in the open, away from any kerb, one direction holds for a whole square
    if (dk>5).any():
        k=np.round(a/np.pi*720).astype(int)%720;best=np.full(a.shape,-1.);b=a.copy();v,n=np.unique(k[dk>5],return_counts=True)
        for i in v[np.argsort(-n)][:60]:
            f=uniform_filter((k==i).astype(np.float32),61);m=f>best;best[m]=f[m];b[m]=(i+.0)/720*np.pi
        a=np.where(dk>5,b,a)
    across=(a+np.pi/2)%np.pi;return D,box,across,dk,X,Y
CODE=dict(Y=0,F=1,T=2,B=3,G=4,S=5,L=7);REACH=dict(Y=95,F=95,T=34,B=13,G=55,S=14,L=60)
def mats(D,across,X,Y):
    """what each pavement is laid with, from overhead samples out of street photographs (data/pavement_samples.json: x, y, letter, sure 1 or 0). A sample speaks for its own
    street first, and less the further along; a few bricks or setts speak only for the spot. Where no photograph shows, the nearest streets decide between stone and concrete flags."""
    P=json.load(open(R+'data/pavement_samples.json'));xy=np.array([p[:2] for p in P]);l=np.array([p[2] for p in P]);w=np.array([1. if p[3] else .45 for p in P]);ang=np.array([p[4] for p in P]);r=np.array([REACH[k] for k in l],float)
    c,s=np.cos(across),np.sin(across);al=np.round((-X*s+Y*c)/6).astype(int);cr=np.round((X*c+Y*s)/4).astype(int);an=np.round(across/np.pi*180).astype(int)
    key=np.stack([al.ravel(),cr.ravel(),an.ravel()],1);u,inv=np.unique(key,axis=0,return_inverse=True);o=np.zeros(len(u),np.uint8);near=cKDTree(xy);K=list(CODE);pr=np.array([k=='F' for k in l]);py=np.array([k=='Y' for k in l])
    for a in range(0,len(u),20000):
        q=u[a:a+20000];t=q[:,2]/180*np.pi;c,s=np.cos(t),np.sin(t);p=np.stack([-q[:,0]*6*s+q[:,1]*4*c,q[:,0]*6*c+q[:,1]*4*s],1);d=p[:,None]-xy[None];lo=np.abs(-d[...,0]*s[:,None]+d[...,1]*c[:,None]);cx=np.abs(d[...,0]*c[:,None]+d[...,1]*s[:,None])
        turn=np.abs((t[:,None]-ang[None]+np.pi/2)%np.pi-np.pi/2);own=(turn<np.radians(14));e=np.where(own,np.hypot(lo,np.maximum(cx-3,0)*np.where(cx<16,1.1,4)),np.hypot(lo,cx)*2.6);v=w*np.exp(-(e/r)**2)
        far=w*np.exp(-(np.hypot(lo,cx)/320)**2);f=(far*pr).sum(1)+.02;y=(far*py).sum(1)*.8+.05;f,y=f/(f+y),y/(f+y)
        T=np.stack([(v*(l==k)).sum(1)+(.16*f if k=='F' else .16*y if k=='Y' else .0) for k in K],1);T[:,[i for i,k in enumerate(K) if k not in'YF']]-=.12;o[a:a+20000]=np.array([CODE[k] for k in K])[T.argmax(1)]
    o=o[inv.ravel()].reshape(X.shape);k=[i for i in np.unique(o)] # crumbs go to whatever lies round them
    for n in(17,11):o=np.array(k,np.uint8)[np.argmax([uniform_filter((o==i).astype(np.float32),n) for i in k],0)]
    # runs seen whole in the photographs, each along its own line: a pedestrian street's setts between flagstones, a raised crossing
    for L,wd,c,_ in json.load(open(R+'data/paving_strips.json')):
        L=np.array(L,float)
        if L[:,0].max()<X.min()-9 or L[:,0].min()>X.max()+9 or L[:,1].max()<Y.min()-9 or L[:,1].min()>Y.max()+9:continue
        for a,b in zip(L[:-1],L[1:]):
            d=b-a;l=np.hypot(*d);d/=l;u=(X-a[0])*d[0]+(Y-a[1])*d[1];v=np.abs((X-a[0])*-d[1]+(Y-a[1])*d[0]);o[(u>0)&(u<l)&(v<wd/2)]=c
    return o
RCODE=dict(A=0,M=8,G=9,S=10,L=9,R=11,H=12);RREACH=dict(A=38,M=34,G=34,S=34,L=16,R=42,H=9)
def roads(D,o,across,X,Y):
    """what the carriageway is laid with, from overhead samples of the road itself (data/road_samples.json). The shader only reads these codes on asphalt; a street the map already
    calls setts or blocks keeps its own. Asphalt samples stop a paved one from spreading past them. A red lane stays as narrow as a lane."""
    try:import shapely
    except ImportError:return o
    from shapely.geometry import Polygon
    P=[p for p in json.load(open(R+'data/road_samples.json')) if X.min()-50<p[0]<X.max()+50 and Y.min()-50<p[1]<Y.max()+50];E=[p for p in P if p[2]!='A']
    if not E:return o
    V=np.array(D['g']['v'],float).reshape(-1,3);I=np.array(D['g']['i']).reshape(-1,3);T=V[I];c=T.mean(1)/100;k=np.median(T[:,:,2],1);ok=k==1;
    polys=shapely.polygons(T[ok][:,:,:2]/100);tree=shapely.STRtree(polys)
    xy=np.array([p[:2] for p in P]);l=np.array([p[2] for p in P]);ang=np.array([p[3] for p in P]);r=np.array([RREACH[q] for q in l],float)
    near=np.zeros(X.shape,bool)
    for p in E:near|=(np.abs(X-p[0])<45)&(np.abs(Y-p[1])<45)
    j=np.flatnonzero(near.ravel());q=np.stack([X.ravel()[j],Y.ravel()[j]],1);hit=np.unique(tree.query(shapely.points(q),predicate='intersects')[0]);j,q=j[hit],q[hit]
    if not len(j):return o
    t=across.ravel()[j];cs,sn=np.cos(t),np.sin(t);new=np.zeros(len(j),np.uint8)
    for a in range(0,len(j),20000):
        b=slice(a,a+20000);d=q[b][:,None]-xy[None];C,N=cs[b][:,None],sn[b][:,None];lo=np.abs(-d[...,0]*N+d[...,1]*C);cx=np.abs(d[...,0]*C+d[...,1]*N);turn=np.abs((t[b][:,None]-ang[None]+np.pi/2)%np.pi-np.pi/2)
        lane=(l=='R')[None]&(cx>2.1);e=np.where(turn<np.radians(16),np.hypot(lo,np.maximum(cx-5,0)*3),np.hypot(lo,cx)*2.4)+lane*999;v=np.exp(-(e/r)**2);v[:,l=='A']*=.9
        m=v.argmax(1);new[b]=np.where(v.max(1)>.30,np.array([RCODE[z] for z in l])[m],0)
    f=np.zeros(X.size,np.uint8);f[j]=new;f=f.reshape(X.shape)
    from scipy.ndimage import maximum_filter
    g=maximum_filter(f,3);return np.where((f>0),f,np.where((g>0)&(o==0)&False,g,o)).astype(np.uint8)
def save(name,across,mat):
    im=np.zeros((*across.shape,3),np.uint8);im[...,0]=np.round(across/np.pi*256).astype(int)%256;im[...,1]=mat;Image.fromarray(im).save(R+'dist/%sgp.webp'%('' if name=='core' else 'area-%s-'%name),lossless=True,quality=100,method=6)
if __name__=='__main__':
    for n in sys.argv[1:]:
        D,box,ac,dk,X,Y=piece(n);m=roads(D,mats(D,ac,X,Y),ac,X,Y);save(n,ac,m);f=R+'dist/%sgp.webp'%('' if n=='core' else 'area-%s-'%n);print(n,ac.shape,os.path.getsize(f)//1024,'KB',len(np.unique(np.round(ac/np.pi*256))),'directions',dict(zip(*[a.tolist() for a in np.unique(m,return_counts=True)])))
