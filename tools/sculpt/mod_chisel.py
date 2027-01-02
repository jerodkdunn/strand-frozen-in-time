"""Tools for the two door figures: folds cut as planes that meet in a hard edge, and a quick look at the clay from any side."""
import numpy as np,math
from numba import njit,prange
from scipy.ndimage import distance_transform_edt,gaussian_filter
from clay import spline
def occ_field(O,c):
    """distance to a yes/no shape"""
    return ((distance_transform_edt(~O)-distance_transform_edt(O))*c).astype(np.float32)
def close_field(F,r,c):
    """the shape with every hollow narrower than r bridged over, as taut cloth does"""
    D=(distance_transform_edt(F>0)*c).astype(np.float32);return (r-distance_transform_edt(D<r)*c).astype(np.float32)
@njit(cache=True)
def _stamp(I,N,D,Q,T,H,W1,W2):
    # I voxels (positions), N their surface normals, D best height so far; Q,T curve points and directions
    for i in range(len(I)):
        b=1e9;k=0
        for j in range(len(Q)):
            d=(I[i,0]-Q[j,0])**2+(I[i,1]-Q[j,1])**2+(I[i,2]-Q[j,2])**2
            if d<b:b=d;k=j
        x=I[i]-Q[k];a=x[0]*T[k,0]+x[1]*T[k,1]+x[2]*T[k,2]
        if (k==0 and a<0) or (k==len(Q)-1 and a>0):continue
        n=N[i];s=np.array([T[k,1]*n[2]-T[k,2]*n[1],T[k,2]*n[0]-T[k,0]*n[2],T[k,0]*n[1]-T[k,1]*n[0]]);l=math.sqrt(s[0]**2+s[1]**2+s[2]**2)+1e-9
        u=(x[0]*s[0]+x[1]*s[1]+x[2]*s[2])/l;w=W1[k] if u<0 else W2[k];h=H[k]*(1-abs(u)/w)
        if h>D[i]:D[i]=h
def folds(c,L,mask=None,base=.35):
    """L: (points, height, broad width, steep width[, side]). Each fold is a broad plane rising to an edge and a narrow one falling away; where folds meet, the higher stone stands."""
    G=gaussian_filter(np.clip(c.F,-.08,.08),1.6);I=np.argwhere(np.abs(c.F)<.05);p=I*c.c+c.lo;g=np.stack(np.gradient(G),-1)[I[:,0],I[:,1],I[:,2]];g/=np.linalg.norm(g,axis=1,keepdims=True)+1e-9;D=np.zeros(len(p));hm=0
    for q in L:
        P,h,w1,w2=q[:4];sd=q[4] if len(q)>4 else 1;Q=spline(np.array(P,float),10)
        for _ in range(10):Q=Q-c.grad(G,Q,c.c*2)*np.clip(c.at(G,Q),-.03,.03)[:,None]
        d=np.r_[0,np.cumsum(np.linalg.norm(np.diff(Q,axis=0),axis=1))];n=max(8,int(d[-1]/c.c));t=np.linspace(0,1,n);Q=np.stack([np.interp(t*d[-1],d,Q[:,i]) for i in range(3)],1);Q=gaussian_filter(Q,(1.5,0),mode='nearest');T=np.gradient(Q,axis=0);T/=np.linalg.norm(T,axis=1,keepdims=True)+1e-9;T*=sd
        tl=q[5] if len(q)>5 else .16;e=np.clip(np.minimum(t/.22,(1-t)/tl),0,1)**.8;H=h*e;k=(.55+.45*np.sin(np.pi*np.clip(t*1.1,0,1)));w=max(w1,w2)+.01;j=np.where((p>Q.min(0)-w).all(1)&(p<Q.max(0)+w).all(1))[0]
        if len(j):d=D[j];_stamp(p[j].astype(np.float64),g[j].astype(np.float64),d,Q,T,H,np.maximum(w1*k,2.6*c.c),np.maximum(w2*k,2.1*c.c));D[j]=d;hm=max(hm,h)
    M=1 if mask is None else mask(p);A=np.zeros_like(c.F);A[I[:,0],I[:,1],I[:,2]]=(D-base*min(hm,.012)*np.clip(1-D/.004,0,1))*M;c.F=c.F-gaussian_filter(A,.5).astype(np.float32)
@njit(parallel=True,cache=True)
def _march(F,o,R,U,Vv,w,h,pp,l,out):
    n=F.shape
    def s(x,y,z):
        if x<0 or y<0 or z<0 or x>=n[0]-1 or y>=n[1]-1 or z>=n[2]-1:return 9.
        i=int(x);j=int(y);k=int(z);a=x-i;b=y-j;e=z-k;return ((F[i,j,k]*(1-e)+F[i,j,k+1]*e)*(1-b)+(F[i,j+1,k]*(1-e)+F[i,j+1,k+1]*e)*b)*(1-a)+((F[i+1,j,k]*(1-e)+F[i+1,j,k+1]*e)*(1-b)+(F[i+1,j+1,k]*(1-e)+F[i+1,j+1,k+1]*e)*b)*a
    for v in prange(h):
        for u in range(w):
            p=o+U*((u-w/2)*pp)-Vv*((v-h/2)*pp);t=-260.;hit=False
            while t<260:
                q=p+R*t;f=s(q[0],q[1],q[2])
                if f<0:hit=True;break
                t+=max(.5,min(f*.7,4.))
            if not hit:continue
            for _ in range(5):t-=.15;q=p+R*t;
            q=p+R*t
            for _ in range(8):
                f=s(q[0],q[1],q[2]);q=q+R*f*.7
            g=np.array([s(q[0]+1,q[1],q[2])-s(q[0]-1,q[1],q[2]),s(q[0],q[1]+1,q[2])-s(q[0],q[1]-1,q[2]),s(q[0],q[1],q[2]+1)-s(q[0],q[1],q[2]-1)]);g=g/(math.sqrt((g*g).sum())+1e-9);d=max(0.,(g*l).sum());sh=1.;k=2.
            while k<90:
                e=q+g*1.2+l*k;f=s(e[0],e[1],e[2])
                if f<0:sh=0.;break
                k+=max(.8,min(f*.8,5.))
            ao=0.
            for a in(3.,7.,14.):
                e=q+g*a;ao+=min(1.,max(0.,s(e[0],e[1],e[2])/a))/3
            out[v,u]=.10+.28*ao+.22*ao*max(0.,g[1])+.62*d*sh
def look(c,views,path,w=420,h=420,height=1.06,at=(0,.44,.0),light=(-.5,.75,.45)):
    """views: (yaw, pitch); yaw 0 = looking at her from the feet"""
    from PIL import Image
    F=np.clip(c.F/c.c,-6,6).astype(np.float64);S=[]
    for y,p in views:
        a,b=math.radians(y),math.radians(p);R=-np.array([math.sin(a)*math.cos(b),math.sin(b),math.cos(a)*math.cos(b)]);U=np.array([math.cos(a),0,-math.sin(a)]);Vv=np.cross(R,U)*-1;Vv=np.cross(U,R);o=(np.array(at)-c.lo)/c.c;l=np.array(light,float);l=U*l[0]+np.array([0,1,0])*l[1]-R*l[2];l/=np.linalg.norm(l);I=np.full((h,w),.55);_march(F,o,R,U,Vv,w,h,height/c.c/h,l,I);S.append((np.clip(I,0,1)**.8*255).astype(np.uint8))
    n=(len(S)+1)//2 if len(S)>3 else len(S);S+= [np.zeros_like(S[0])]*((-len(S))%n);Image.fromarray(np.vstack([np.hstack(S[i:i+n]) for i in range(0,len(S),n)])).save(path,quality=92)
