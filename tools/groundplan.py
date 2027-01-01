# which way the paving is laid in every spot of a piece, and what it is laid with -> dist/<piece>-gp.webp (half a metre a pixel, north up)
#   red: direction across the street there, 0-255 for 0-180 degrees   green: what the ground is made of (0 = as the map says)
import json,sys,os,numpy as np
from scipy.spatial import cKDTree
from scipy.ndimage import gaussian_filter
from PIL import Image
S=.5;R='/home/user/strand/'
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
    across=(a+np.pi/2)%np.pi;return D,box,across,dk,X,Y
def save(name,across,mat):
    im=np.zeros((*across.shape,3),np.uint8);im[...,0]=np.round(across/np.pi*256).astype(int)%256;im[...,1]=mat;Image.fromarray(im).save(R+'dist/%sgp.webp'%('' if name=='core' else 'area-%s-'%name),lossless=True,quality=100,method=6)
if __name__=='__main__':
    for n in sys.argv[1:]:
        D,box,ac,dk,X,Y=piece(n);save(n,ac,np.zeros(ac.shape,np.uint8));f=R+'dist/%sgp.webp'%('' if n=='core' else 'area-%s-'%n);print(n,ac.shape,os.path.getsize(f)//1024,'KB',len(np.unique(np.round(ac/np.pi*256))),'directions')
