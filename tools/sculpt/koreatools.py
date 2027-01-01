"""Cloth and kit drawn on a clay figure from picture points: folds follow lines traced in the photographs."""
import numpy as np,math
from numba import njit,prange
from clay import *
from koreacam import U,T,ray,CAM
V=lambda *a:np.array(a,float)
def nrm(a):return a/np.maximum(np.linalg.norm(a,axis=-1,keepdims=True),1e-9)
def ss(x,a,b):t=np.clip((x-a)/(b-a),0,1);return t*t*(3-2*t)
def block(c,lo,hi):
    a=np.clip(np.floor((np.array(lo,float)-c.lo)/c.c).astype(int),0,np.array(c.n)-2);b=np.clip(np.ceil((np.array(hi,float)-c.lo)/c.c).astype(int)+1,a+2,c.n);s=tuple(slice(p,q) for p,q in zip(a,b))
    g=[np.arange(p,q)*c.c+o for p,q,o in zip(a,b,c.lo)];return s,np.meshgrid(*[x.astype(np.float32) for x in g],indexing='ij')
def smin(a,b,k):
    if k<=0:return np.minimum(a,b)
    h=np.maximum(k-np.abs(a-b),0)/k;return np.minimum(a,b)-h*h*k*.25
def loft(c,S,disp=None,k=0.,pw=2.2,cap=.0,sub=False,m=.06,only=False,lean=None):
    """a limb or garment from level sections (y, middle x, middle z, half width, half depth[, half depth behind]); disp(angle from the front, y)"""
    from scipy.interpolate import PchipInterpolator as PI
    S=np.array(sorted(S),float);y0,y1=S[0,0],S[-1,0];r=max(S[:,3].max(),S[:,4:].max())+m;s,(x,y,z)=block(c,(S[:,1].min()-r,y0-m,S[:,2].min()-r),(S[:,1].max()+r,y1+m,S[:,2].max()+r))
    yy=np.clip(y[0,:,0],y0,y1);q=[PI(S[:,0],S[:,i])(yy).astype(np.float32)[None,:,None] for i in range(1,S.shape[1])];dx=x-q[0];dz=z-q[1];rz=q[3] if len(q)<5 else np.where(dz>0,q[3],q[4]);a=np.arctan2(dx/q[2],dz/rz);rr=np.sqrt(dx*dx+dz*dz)+1e-6;R=np.minimum(((np.abs(dx)/rr/q[2])**pw+(np.abs(dz)/rr/rz)**pw+1e-6)**(-1/pw),1.)
    if disp is not None:R=R+disp(a,y)
    F=(rr-R)*.85;F=np.maximum(F,np.maximum(y-y1,y0-y)+cap).astype(np.float32)
    if only:return s,F
    if sub:c.F[s]=-smin(-c.F[s],F,k)
    else:c.F[s]=smin(c.F[s],F,k)
    return s,F
@njit(fastmath=True,cache=True,parallel=True)
def _fold(F,lo,c,i0,i1,P,Nn,amp,w1,w2,pw,deep,e0,e1):
    n=len(P);L=np.zeros(n)
    for s in range(1,n):L[s]=L[s-1]+math.sqrt(((P[s]-P[s-1])**2).sum())
    sg=0.
    for s in range(1,n):sg=max(sg,L[s]-L[s-1])
    rc=(3.3*max(w1,w2)+.5*sg+.004)**2
    for i in prange(i0[0],i1[0]):
        for j in range(i0[1],i1[1]):
            for q in range(i0[2],i1[2]):
                if abs(F[i,j,q])>deep:continue
                x=lo[0]+i*c;y=lo[1]+j*c;z=lo[2]+q*c;far=True
                for s in range(n):
                    if (x-P[s,0])**2+(y-P[s,1])**2+(z-P[s,2])**2<rc:
                        far=False;break
                if far:continue
                bd=1e9;bs=0.;bn=0.;bt=0.
                for s in range(n-1):
                    ux=P[s+1,0]-P[s,0];uy=P[s+1,1]-P[s,1];uz=P[s+1,2]-P[s,2];l2=ux*ux+uy*uy+uz*uz
                    if l2<1e-12:continue
                    px=x-P[s,0];py=y-P[s,1];pz=z-P[s,2];h=(px*ux+py*uy+pz*uz)/l2;h=min(1.,max(0.,h));dx=px-ux*h;dy=py-uy*h;dz=pz-uz*h;d=dx*dx+dy*dy+dz*dz
                    if d<bd:
                        bd=d;nx=Nn[s,0]*(1-h)+Nn[s+1,0]*h;ny=Nn[s,1]*(1-h)+Nn[s+1,1]*h;nz=Nn[s,2]*(1-h)+Nn[s+1,2]*h;l=math.sqrt(l2);tx=ux/l;ty=uy/l;tz=uz/l
                        bx=ty*nz-tz*ny;by=tz*nx-tx*nz;bz=tx*ny-ty*nx;bs=dx*bx+dy*by+dz*bz;bn=dx*nx+dy*ny+dz*nz;e=math.sqrt(max(0.,d-bn*bn));bs=e if bs>=0 else -e;bt=(L[s]+h*l)/L[n-1]
                if abs(bn)>.07:continue
                w=w1 if bs<0 else w2;g=abs(bs)/w
                if g>3.2:continue
                f=1.
                if bt<e0:f=(bt/e0)**.8
                elif bt>1-e1:f=(max(0.,1-bt)/e1)**.8
                F[i,j,q]-=amp*f*math.exp(-g**pw)
def onto(c,P,F=None,n=8):
    Q=np.array(P,float);F=c.F if F is None else F
    for _ in range(min(n,5)):Q=Q-np.nan_to_num(c.grad(F,Q,c.c*1.5)*np.clip(c.at(F,Q),-.04,.04)[:,None])
    return Q
def fold(c,P,amp,w1,w2,pw=1.5,e=(.25,.25),deep=.05,n=4,F=None,snap=True,box=None):
    """raise (or sink, amp<0) the cloth along the line P: steep on one side (w1), easy on the other (w2)"""
    P=np.array(P,float);P=P[np.isfinite(P).all(1)]
    if len(P)>1:P=P[np.r_[True,np.linalg.norm(np.diff(P,axis=0),axis=1)>1e-4]]
    if len(P)<2:return
    Q=spline(P,n);F=c.F if F is None else F
    if not np.isfinite(Q).all():return print('bad line',P.round(3).tolist())
    if snap:Q=onto(c,Q,F)
    Q[1:-1]=.25*Q[:-2]+.5*Q[1:-1]+.25*Q[2:];Q=Q[np.r_[True,np.linalg.norm(np.diff(Q,axis=0),axis=1)>2e-4]]
    if len(Q)<2:return
    N=nrm(c.grad(F,Q,c.c*2.5))
    if not(np.isfinite(Q).all() and np.isfinite(N).all()):return print('a line ran off the clay and was left out')
    m=3.3*max(w1,w2)+.03;i0,i1=c._box(Q.min(0),Q.max(0),m);_fold(F,c.lo,float(c.c),i0,i1,Q,N,float(amp),float(w1),float(w2),float(pw),float(deep),float(max(e[0],1e-3)),float(max(e[1],1e-3)))
@njit(fastmath=False,cache=True)
def _hit(F,lo,c,o,d,t):
    n=F.shape
    for _ in range(600):
        p=o+d*t;g=(p-lo)/c
        if not(g[0]>=0 and g[1]>=0 and g[2]>=0):return -1.
        if g[0]>=n[0]-1 or g[1]>=n[1]-1 or g[2]>=n[2]-1:
            t+=.01;continue
        i,j,k=int(g[0]),int(g[1]),int(g[2]);a,b,e=g[0]-i,g[1]-j,g[2]-k
        q=((F[i,j,k]*(1-e)+F[i,j,k+1]*e)*(1-b)+(F[i,j+1,k]*(1-e)+F[i,j+1,k+1]*e)*b)*(1-a)+((F[i+1,j,k]*(1-e)+F[i+1,j,k+1]*e)*(1-b)+(F[i+1,j+1,k]*(1-e)+F[i+1,j+1,k+1]*e)*b)*a
        if q!=q:return -1.
        if q<.0012:return t
        t+=min(max(q*.7,.0015),.04)
    return -1.
def hit(c,n,x,y,F=None,t0=None):
    """where the sight line of picture n through (x,y) first meets the clay"""
    F=c.F if F is None else F;o,d=ray(n,x,y);d=d if d[2]<0 else -d;hi=c.lo+(np.array(c.n)-1)*c.c;t=max(0,(hi[2]-o[2])/d[2])+1e-6;t=_hit(F,c.lo.astype(float),float(c.c),o.astype(float),d.astype(float),t);return None if t<0 else o+d*t
def drawn(c,n,L,F=None):
    """a line of picture points laid on the clay; points that miss it are left out"""
    Q=[hit(c,n,x,y,F) for x,y in L];Q=[q for q in Q if q is not None];return np.array(Q)
def folds(c,n,Ls,F=None,scale=1.):
    """Ls: (picture points, height in mm, steep side, easy side in mm[, end fades])"""
    for l in Ls:
        P=drawn(c,n,l[0],F)
        if len(P)>1:
            g=np.linalg.norm(np.diff(P,axis=0),axis=1);P=P[:1+int(np.argmax(np.r_[g>.25,True]))]   # a line that jumps behind something stops there
            if len(P)>1:fold(c,P,l[1]*.001*scale,l[2]*.001,l[3]*.001,e=l[4] if len(l)>4 else(.25,.25),F=F)
def box(c,p,R,r,rd=.006,k=.002,sub=False):
    q=(c.off.copy(),c.R.copy());c.frame(V(*p),R);c.ell((0,0,0),r,k,box=rd,sub=sub);c.frame(*q)
def basis(x,z):
    """axes with x along the first direction and z as near the second as can be"""
    x=nrm(V(*x));y=nrm(np.cross(V(*z),x));return np.column_stack([x,y,np.cross(x,y)])
def band(c,P,w,t,up=None,k=.001,n=8,out=.0,normals=None):
    """a strap: a flat ribbon w wide and t thick laid along P, its face turned the way the clay (or normals) faces"""
    Q=spline(np.array(P,float),n);Tn=nrm(np.gradient(Q,axis=0));N=c.grad(c.F,Q,c.c*3) if normals is None else np.array([np.interp(np.linspace(0,1,len(Q)),np.linspace(0,1,len(normals)),np.array(normals)[:,i]) for i in range(3)]).T;N=nrm(N-Tn*(N*Tn).sum(1,keepdims=True))
    for _ in range(3):N[1:-1]=nrm(N[:-2]+N[1:-1]*2+N[2:])
    B=np.cross(Tn,N);u=np.linspace(-.5,.5,7);return sheet(c,np.stack([Q+B*(w*a)+N*(out+.0) for a in u],1),t,k)
def sheet(c,P,t,k=0):
    P=np.asarray(P,float);W_=c._w(P.reshape(-1,3));m=float(np.max(t))+k+6*c.c;a=np.clip(np.floor((W_.min(0)-m-c.lo)/c.c).astype(int),0,np.array(c.n)-2);b=np.clip(np.ceil((W_.max(0)+m-c.lo)/c.c).astype(int)+1,a+2,c.n)
    d=Clay.__new__(Clay);d.lo=c.lo+a*c.c;d.c=c.c;d.n=b-a;d.k=c.k;d.off=c.off;d.R=c.R;d.W=[];i=tuple(slice(x,y) for x,y in zip(a,b));d.F=c.F[i].copy();d.sheet(P,t,k);c.F[i]=d.F;return P
def px(n,X):
    """picture points of places"""
    c=CAM[n];from koreacam import SZ
    W,H=SZ[n];a,b,r=np.radians(c[3:6]);f=np.array([-np.sin(a)*np.cos(b),np.sin(b),-np.cos(a)*np.cos(b)]);R=np.array([np.cos(a),0,-np.sin(a)]);U_=np.cross(R,f);R2=R*np.cos(r)-U_*np.sin(r);U2=R*np.sin(r)+U_*np.cos(r);k=np.exp(c[6]);d=np.asarray(X,float)-c[:3];z=d@f
    return np.stack([W/2+k*(d@R2)/z,H/2+c[7]-k*(d@U2)/z],-1),z
def inpoly(p,Q):
    """signed distance (inside negative) of picture points from an outline"""
    Q=np.array(Q,float);D=np.full(len(p),1e9);I=np.zeros(len(p),bool)
    for a,b in zip(Q,np.roll(Q,-1,0)):
        e=b-a;w=p-a;t=np.clip((w@e)/(e@e+1e-9),0,1);D=np.minimum(D,np.linalg.norm(w-t[:,None]*e,axis=1));s=((a[1]>p[:,1])!=(b[1]>p[:,1]));
        with np.errstate(divide='ignore',invalid='ignore'):I^=s&(p[:,0]<(b[0]-a[0])*(p[:,1]-a[1])/(b[1]-a[1])+a[0])
    return np.where(I,-D,D)
def front(c,n,Q,reach=.035,F=None,thick=.07,m=12):
    """the clay under an outline of picture n: indices, signed picture distance in metres, nearest skin only"""
    F=c.F if F is None else F;Q=np.array(Q,float);H=[hit(c,n,x,y,F) for x,y in list(Q)+[tuple(Q.mean(0))]];H=np.array([h for h in H if h is not None]);s,_=block(c,H.min(0)-.08,H.max(0)+.08)
    ix=np.array(np.nonzero(np.abs(F[s])<reach)).T+[q.start for q in s];X=ix*c.c+c.lo;p,z=px(n,X);k=np.exp(CAM[n][6]);ok=(p[:,0]>Q[:,0].min()-m)&(p[:,0]<Q[:,0].max()+m)&(p[:,1]>Q[:,1].min()-m)&(p[:,1]<Q[:,1].max()+m);ix=ix[ok];p=p[ok];z=z[ok]
    g=np.floor(p/2).astype(int);g-=g.min(0);key=g[:,0]*100000+g[:,1];o=np.argsort(key);ku,inv=np.unique(key,return_inverse=True);fv=F[tuple(ix.T)];zz=np.where(fv<.5*c.c,z,1e9);mn=np.full(len(ku),1e9);np.minimum.at(mn,inv,zz);ok=(z<mn[inv]+thick)
    return ix[ok],inpoly(p[ok],Q)*z[ok]/k
def patch(c,n,Q,h,edge=.004,F=None,reach=.035,thick=.05,soft=None):
    """raise (h>0, metres) the clay inside an outline drawn on picture n: pockets, flaps, hair"""
    F=c.F if F is None else F;ix,d=front(c,n,Q,reach,F,thick);F[tuple(ix.T)]-=(h*ss(-d,-edge,edge)).astype(np.float32)
def pxband(c,n,L,w,h,edge=.003,F=None,**k):
    """raised ribbon along a picture line, w wide"""
    L=np.array(L,float);z=px(n,np.array([q for q in[hit(c,n,*p,F=F) for p in L] if q is not None]))[1].mean();W=w/2*np.exp(CAM[n][6])/z;t=nrm(np.gradient(L,axis=0));q=np.stack([-t[:,1],t[:,0]],1)*W;patch(c,n,np.r_[L+q,(L-q)[::-1]],h,edge,F,**k)
def stud(c,n,x,y,r,t=.005,eye=True):
    p=hit(c,n,x,y)
    if p is None:return
    N=nrm(c.grad(c.F,p[None],c.c*3))[0];R=basis(np.cross(N,(0,1,0)),N);q=(c.off.copy(),c.R.copy());c.frame(p,R);c.ell((0,0,0),(r,r,t),.001)
    if eye:c.ell((0,0,t*1.0),(r*.62,r*.62,t*.55),.001,sub=True);c.ell((0,0,t*.45),(r*.3,r*.3,t*.45),.001)
    c.frame(*q)
