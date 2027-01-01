"""Digital clay: smooth unions, cuts and hair that flows over a surface, on a fine distance grid; then a light mesh with
exact normals and baked cavity shading. Space: x to the figure's left/right, y up, z forward, in metres."""
import numpy as np,json,sys,os,math
from numba import njit,prange
@njit(fastmath=True,cache=True)
def _smin(a,b,k):
    if k<=0:return a if a<b else b
    h=k-abs(a-b)
    if h<=0:return a if a<b else b
    h/=k;return (a if a<b else b)-h*h*k*.25
@njit(fastmath=True,cache=True,parallel=True)
def _tube(F,lo,c,i0,i1,S,k,sub,flat,fx,fy,fz,gn,gd,gp):
    # S: n x 8 segments ax ay az bx by bz ra rb ; flat<1 squashes along f
    for i in prange(i0[0],i1[0]):
        for j in range(i0[1],i1[1]):
            for q in range(i0[2],i1[2]):
                x=lo[0]+i*c;y=lo[1]+j*c;z=lo[2]+q*c;d=1e9
                for s in range(S.shape[0]):
                    ax,ay,az,bx,by,bz,ra,rb=S[s];ux=bx-ax;uy=by-ay;uz=bz-az;L=ux*ux+uy*uy+uz*uz
                    px=x-ax;py=y-ay;pz=z-az;h=(px*ux+py*uy+pz*uz)/L if L>1e-12 else 0.
                    h=min(1.,max(0.,h));wx=px-ux*h;wy=py-uy*h;wz=pz-uz*h
                    if flat!=1.:
                        t=wx*fx+wy*fy+wz*fz;m=t/flat-t;wx+=m*fx;wy+=m*fy;wz+=m*fz
                    # nearest ball of the tapered run, so that joints between segments leave no step
                    if L>1e-10:
                        l=math.sqrt(L);sl=(rb-ra)/l;sl=min(.9,max(-.9,sl));h0=(px*ux+py*uy+pz*uz)/L;vx=px-ux*h0;vy=py-uy*h0;vz=pz-uz*h0;h2=min(1.,max(0.,h0+math.sqrt(vx*vx+vy*vy+vz*vz)*sl/math.sqrt(1-sl*sl)/l));wx+=ux*(h-h2);wy+=uy*(h-h2);wz+=uz*(h-h2);h=h2
                    R=ra+(rb-ra)*h;e=math.sqrt(wx*wx+wy*wy+wz*wz)
                    if gn>0. and e<R*2.2 and e<d+R*(1.+gd):
                        iL=1./math.sqrt(L+1e-12);tx=(uy*fz-uz*fy)*iL;ty=(uz*fx-ux*fz)*iL;tz=(ux*fy-uy*fx)*iL
                        q1=abs(math.sin(.5*gn*math.atan2(wx*tx+wy*ty+wz*tz,wx*fx+wy*fy+wz*fz)+gp+1.3*(s+h)*.12));R*=1.+gd*(.45-(1.-q1)**1.6)
                    e-=R
                    if flat!=1.:e*=.5+.5*flat
                    if e<d:d=e
                if sub:F[i,j,q]=-_smin(-F[i,j,q],d,k)
                else:F[i,j,q]=_smin(F[i,j,q],d,k)
@njit(fastmath=True,cache=True,parallel=True)
def _ell(F,lo,c,i0,i1,p,r,M,k,sub,box):
    for i in prange(i0[0],i1[0]):
        for j in range(i0[1],i1[1]):
            for q in range(i0[2],i1[2]):
                X=lo[0]+i*c-p[0];Y=lo[1]+j*c-p[1];Z=lo[2]+q*c-p[2]
                x=M[0,0]*X+M[1,0]*Y+M[2,0]*Z;y=M[0,1]*X+M[1,1]*Y+M[2,1]*Z;z=M[0,2]*X+M[1,2]*Y+M[2,2]*Z
                if box>0:
                    a=abs(x)-r[0]+box;b=abs(y)-r[1]+box;e=abs(z)-r[2]+box
                    d=math.sqrt(max(a,0.)**2+max(b,0.)**2+max(e,0.)**2)+min(max(a,b,e),0.)-box
                else:
                    x/=r[0];y/=r[1];z/=r[2];k0=math.sqrt(x*x+y*y+z*z);g=math.sqrt((x/r[0])**2+(y/r[1])**2+(z/r[2])**2)
                    d=k0*(k0-1)/g if g>1e-6 else -min(r[0],r[1],r[2])
                if sub:F[i,j,q]=-_smin(-F[i,j,q],d,k)
                else:F[i,j,q]=_smin(F[i,j,q],d,k)
@njit(fastmath=True,cache=True)
def _tri(F,x,y,z):
    n=F.shape;x=min(max(x,0.),n[0]-1.001);y=min(max(y,0.),n[1]-1.001);z=min(max(z,0.),n[2]-1.001);i=int(x);j=int(y);k=int(z);a=x-i;b=y-j;c=z-k
    return ((F[i,j,k]*(1-a)+F[i+1,j,k]*a)*(1-b)+(F[i,j+1,k]*(1-a)+F[i+1,j+1,k]*a)*b)*(1-c)+((F[i,j,k+1]*(1-a)+F[i+1,j,k+1]*a)*(1-b)+(F[i,j+1,k+1]*(1-a)+F[i+1,j+1,k+1]*a)*b)*c
@njit(fastmath=True,cache=True,parallel=True)
def _lic(N,F,lo,c,P,W,step,n,T):
    for i in prange(len(P)):
        x=(P[i,0]-lo[0])/c;y=(P[i,1]-lo[1])/c;z=(P[i,2]-lo[2])/c
        gx=_tri(F,x+1,y,z)-_tri(F,x-1,y,z);gy=_tri(F,x,y+1,z)-_tri(F,x,y-1,z);gz=_tri(F,x,y,z+1)-_tri(F,x,y,z-1);l=math.sqrt(gx*gx+gy*gy+gz*gz)+1e-9;gx/=l;gy/=l;gz/=l
        wx,wy,wz=W[i];d=wx*gx+wy*gy+wz*gz;wx-=d*gx;wy-=d*gy;wz-=d*gz;l=(math.sqrt(wx*wx+wy*wy+wz*wz)+1e-9)/(step/c);wx/=l;wy/=l;wz/=l
        f=_tri(F,x,y,z)/c;x-=gx*f;y-=gy*f;z-=gz*f;s=0.
        for q in range(-n,n+1):s+=_tri(N,x+wx*q,y+wy*q,z+wz*q)
        T[i]=s
def rot(yaw=0,pitch=0,roll=0):
    a,b,c=[math.radians(v) for v in(yaw,pitch,roll)]
    Y=np.array([[math.cos(a),0,math.sin(a)],[0,1,0],[-math.sin(a),0,math.cos(a)]]);X=np.array([[1,0,0],[0,math.cos(b),math.sin(b)],[0,-math.sin(b),math.cos(b)]]);Z=np.array([[math.cos(c),-math.sin(c),0],[math.sin(c),math.cos(c),0],[0,0,1]])
    return Y@X@Z   # pitch>0 lifts the +z end
def spline(P,n=6):
    P=np.asarray(P,float)
    if len(P)<3:return P
    Q=np.vstack([2*P[0]-P[1],P,2*P[-1]-P[-2]]);o=[]
    for i in range(1,len(Q)-2):
        a,b,c,d=Q[i-1:i+3]
        for t in np.linspace(0,1,n,endpoint=False):o.append(.5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t**3))
    return np.vstack(o+[P[-1]])
class Clay:
    def __init__(s,lo,hi,cell,k=.05):
        s.lo=np.array(lo,float);s.c=cell;s.n=np.ceil((np.array(hi)-s.lo)/cell).astype(int)+1;s.F=np.full(s.n,1e3,np.float32);s.k=k;s.rng=np.random.default_rng(7);s.off=np.zeros(3);s.R=np.eye(3);s.W=[]
    def frame(s,off=(0,0,0),R=None):s.off=np.array(off,float);s.R=np.eye(3) if R is None else R;return s
    def _w(s,p):return np.asarray(p,float)@s.R.T+s.off
    def _box(s,a,b,m):
        i0=np.clip(np.floor((a-m-s.lo)/s.c).astype(int),0,s.n);i1=np.clip(np.ceil((b+m-s.lo)/s.c).astype(int)+1,0,s.n);return i0,i1
    def tube(s,P,r,k=None,n=6,sub=False,flat=1.,axis=(0,1,0),mir=False,gn=0,gd=.3,gp=0.):
        k=s.k if k is None else k;P=np.asarray(P,float);r=np.broadcast_to(np.asarray(r,float),(len(P),)) if np.ndim(r)==0 or len(np.atleast_1d(r))==len(P) else np.interp(np.linspace(0,1,len(P)),np.linspace(0,1,len(r)),r)
        Q=spline(np.column_stack([P,r]),n);A=s._w(Q[:,:3]);R=np.maximum(Q[:,3],.001);S=np.column_stack([A[:-1],A[1:],R[:-1],R[1:]]) if len(A)>1 else np.array([[*A[0],*A[0],R[0],R[0]]])
        i0,i1=s._box(A.min(0)-R.max()*(1+gd*(gn>0)),A.max(0)+R.max()*(1+gd*(gn>0)),k*1.05+3*s.c);f=np.asarray(axis,float)@s.R.T;f=f/np.linalg.norm(f)
        if (i1>i0).all():_tube(s.F,s.lo,s.c,i0,i1,S,k,sub,flat,*f,float(gn),gd,gp)
        if mir:s.tube(P*[-1,1,1],r,k,n,sub,flat,np.asarray(axis)*[-1,1,1],False,gn,gd,gp)
        return s
    def ell(s,p,r,k=None,ypr=(0,0,0),sub=False,box=0.,mir=False):
        k=s.k if k is None else k;p=np.asarray(p,float);r=np.asarray(r,float);M=s.R@rot(*ypr);q=s._w(p);e=np.sqrt(((M*r)**2).sum(1)) if box<=0 else np.abs(M)@r
        i0,i1=s._box(q-e,q+e,k*1.05+3*s.c)
        if (i1>i0).all():_ell(s.F,s.lo,s.c,i0,i1,q,r,M,k,sub,box)
        if mir:s.ell(p*[-1,1,1],r,k,(-ypr[0],ypr[1],-ypr[2]),sub,box)
        return s
    def wire(s,P,r,n=5,sides=5,flat=1.,up=(0,1,0),mir=False):
        P=np.asarray(P,float);r=np.interp(np.linspace(0,1,len(P)),np.linspace(0,1,len(np.atleast_1d(r))),np.atleast_1d(r));Q=spline(np.column_stack([P,r]),n);A=s._w(Q[:,:3]);R=np.maximum(Q[:,3],.002);T=np.gradient(A,axis=0);T/=np.linalg.norm(T,axis=1,keepdims=True)+1e-9;u=np.asarray(up,float)@s.R.T;V=[];N=[]
        for p,t,q in zip(A,T,R):
            a=np.cross(t,u);a=a/np.linalg.norm(a) if np.linalg.norm(a)>.05 else np.cross(t,[.3,.1,.9]);a/=np.linalg.norm(a);b=np.cross(a,t)
            for i in range(sides):w=6.28318*i/sides;d=a*math.cos(w)*flat+b*math.sin(w);V.append(p+d*q);d=a*math.cos(w)/flat+b*math.sin(w);N.append(d/np.linalg.norm(d))
        F=[]
        for i in range(len(A)-1):
            for j in range(sides):a=i*sides+j;b=i*sides+(j+1)%sides;F+=[(a,a+sides,b),(b,a+sides,b+sides)]
        for e in(0,len(A)-1):
            for j in range(1,sides-1):F.append((e*sides,e*sides+j,e*sides+j+1) if e==0 else (e*sides,e*sides+j+1,e*sides+j))
        V=np.array(V);N=np.array(N);F=np.array(F);tn=np.cross(V[F[:,1]]-V[F[:,0]],V[F[:,2]]-V[F[:,0]]);bad=(tn*N[F].sum(1)).sum(1)<0;F[bad]=F[bad][:,::-1];s.W.append((V,N,F))
        if mir:s.wire(np.asarray(P)*[-1,1,1],r,n,sides,flat,up)
        return s
    def cut(s,kind,*a,**o):return getattr(s,kind)(*a,sub=True,**o)
    # ---- sampling a grid
    def at(s,F,p):
        g=np.clip((np.asarray(p)-s.lo)/s.c,0,np.array(s.n)-1.001);i=g.astype(int);t=g-i;o=0
        for a in(0,1):
            for b in(0,1):
                for c in(0,1):o=o+F[i[...,0]+a,i[...,1]+b,i[...,2]+c]*np.abs(1-a-t[...,0])*np.abs(1-b-t[...,1])*np.abs(1-c-t[...,2])
        return o
    def grad(s,F,p,e=None):
        e=e or s.c;p=np.asarray(p,float);g=np.stack([s.at(F,p+np.eye(3)[i]*e)-s.at(F,p-np.eye(3)[i]*e) for i in range(3)],-1);return g/np.maximum(np.linalg.norm(g,axis=-1,keepdims=True),1e-9)
    def surface(s,F,n,where,seed=1):
        """points spread evenly over the surface of F where where(p) holds"""
        r=np.random.default_rng(seed);sg=F<0;b=np.argwhere(sg[:-1]&~sg[1:]|sg[1:]&~sg[:-1]);v=np.argwhere(sg[:,:-1]!=sg[:,1:]);w=np.argwhere(sg[:,:,:-1]!=sg[:,:,1:]);P=np.vstack([b,v,w])*s.c+s.lo;P=P[where(P)];r.shuffle(P)
        P=P[:60000];d=max(.01,(len(P)*s.c**2/max(n,1))**.5*.9);keep=[];cell={}
        for p in P:
            q=tuple((p//d).astype(int))
            if any(np.sum((o-p)**2)<d*d for a in(-1,0,1) for b_ in(-1,0,1) for c in(-1,0,1) for o in cell.get((q[0]+a,q[1]+b_,q[2]+c),())):continue
            cell.setdefault(q,[]).append(p);keep.append(p)
            if len(keep)>=n:break
        return np.array(keep)
    def hair(s,F,seeds,way,length,r=(.05,.012),lift=(.0,.03),wave=.25,k=.012,steps=9,flat=.75,curl=1.,gn=7,gd=.34):
        """locks that start at seeds and follow way(p) over the surface of F"""
        rg=s.rng
        for p0 in seeds:
            L=length*(.7+.6*rg.random());h=L/steps;p=np.array(p0,float);ph=rg.random()*6.28;f=1.6+rg.random()*1.5;A=wave*(.5+rg.random());P=[];sc=.75+.5*rg.random();up=lift[1]*(.3+1.4*rg.random())
            for i in range(steps+1):
                g=s.grad(F,p,s.c*2);d=s.at(F,p);t=i/steps;q=p-g*d;P.append(q+g*(lift[0]+up*t*t))
                w=np.asarray(way(q),float);w=w-g*np.dot(w,g);w/=max(np.linalg.norm(w),1e-6);sd=np.cross(g,w);w=w+sd*A*math.sin(ph+f*t*6.28*curl*.6);p=q+w/np.linalg.norm(w)*h
            t=np.linspace(0,1,steps+1);R=(r[0]+(r[1]-r[0])*t**1.3)*sc*np.minimum(1,.55+t*4);g=s.grad(F,np.array(P[steps//2]))
            s.tube(P,R,k,2,flat=flat,axis=g,gn=gn,gd=gd,gp=ph)
        return s
    def copy(s):return s.F.copy()
    def warpy(s,f):
        """slide the clay up and down: the skin now at y comes from f(y)"""
        y=np.arange(s.n[1])*s.c+s.lo[1];g=np.clip((f(y)-s.lo[1])/s.c,0,s.n[1]-1.001);i=g.astype(int);t=(g-i).astype(np.float32)[None,:,None];s.F=s.F[:,i]*(1-t)+s.F[:,i+1]*t;return s
    def grow(s,F,a,k=0,mask=None):
        """add an earlier grid back, swollen by a"""
        G=F-a
        if k>0:
            h=np.maximum(k-np.abs(s.F-G),0)/k;s.F=np.minimum(s.F,G)-h*h*k*.25
        else:s.F=np.minimum(s.F,G)
        s.F=s.F.astype(np.float32);return s
    def crisp(s,a=.8,sig=.03,lim=.02):
        """cut the hollows deeper and bring the ridges up: what a chisel does and a thumb does not"""
        from scipy.ndimage import gaussian_filter
        B=np.clip(s.F,-4*sig,4*sig);D=B-gaussian_filter(B,sig/s.c,truncate=2.5);s.F=s.F+(np.clip(a*D,-lim,lim)*(np.abs(s.F)<3*sig)).astype(np.float32);return s
    def fur(s,way,mask,amp,step,n=9,seed=2,fine=1.3):
        """fine grooves that follow way(p), everywhere on the skin where mask(p)>0"""
        from scipy.ndimage import gaussian_filter
        g=np.random.default_rng(seed);N=gaussian_filter(g.standard_normal(s.F.shape).astype(np.float32),fine);N/=N.std();I=np.argwhere(np.abs(s.F)<4*s.c);p=I*s.c+s.lo;m=mask(p);k=m>0;I,p,m=I[k],p[k],m[k];T=np.zeros(len(p));_lic(N,s.F.astype(np.float32),s.lo,s.c,p,np.asarray(way(p),float),step,n,T);T/=T.std()+1e-9;s.F[I[:,0],I[:,1],I[:,2]]+=(amp*m*np.clip(T,-1.6,2.2)).astype(np.float32);return s
    def score(s,P,w,depth,k=None,n=7,mir=False,ridge=False):
        """a groove (or a ridge) of width w and given depth drawn on the skin along P, wherever the skin is"""
        P=np.asarray(P,float);Q=spline(np.asarray(P),n);F=s.F;Q=s._w(Q);R,o=s.R,s.off
        for _ in range(4):g=s.grad(F,Q,s.c*1.5);Q=Q-g*np.clip(s.at(F,Q),-.06,.06)[:,None]
        t=np.linspace(0,1,len(Q));e=np.clip(np.minimum(t,1-t)*5,0,1)**.7;g=s.grad(F,Q,s.c*1.5);r=w*.5;q=Q+g*((r-depth*e) if not ridge else (depth*e-r))[:,None];s.frame();s.tube(q,np.full(len(q),r),w*.5 if k is None else k,1,sub=not ridge);s.frame(o,R)
        if mir:s.score(P*[-1,1,1],w,depth,k,n,False,ridge)
        return s
    def sheet(s,P,t,k=0,sub=False,over=None):
        """cloth: a grid of points P[u,v,3] given a thickness t (number or P[u,v] array), joined to the clay (or cut from it)"""
        from body import _near
        P=np.asarray(P,float);a,b=P.shape[:2];P=s._w(P.reshape(-1,3));t=np.broadcast_to(np.asarray(t,float),(a,b)).ravel();i=np.arange(a*b).reshape(a,b);T=np.concatenate([np.stack([i[:-1,:-1],i[1:,:-1],i[1:,1:]],-1).reshape(-1,3),np.stack([i[:-1,:-1],i[1:,1:],i[:-1,1:]],-1).reshape(-1,3)])
        D=np.full(s.F.shape,1e3,np.float32);S=np.ones(s.F.shape,np.int8);L=np.zeros(s.F.shape,np.int8);n=np.zeros_like(P);n[:,1]=1;q=np.round(t/t.max()*120).astype(int);band=(t.max()+max(k,s.c)*2)/s.c+1;_near(D,S,np.column_stack([T,q[T[:,0]]]).astype(np.int64),P,n,L,s.lo.astype(np.float64),float(s.c),float(band))
        G=np.where(D<1e2,D-L*(t.max()/120),1e3).astype(np.float32)
        if sub:s.F=np.maximum(s.F,-G)
        elif k:h=np.clip(.5+.5*(s.F-G)/k,0,1);s.F=np.where(G<1e2,s.F*(1-h)+G*h-k*h*(1-h),s.F).astype(np.float32)
        else:s.F=np.minimum(s.F,G)
        return s
    def skin(s,P):
        """nearest points of the surface"""
        Q=np.atleast_2d(np.asarray(P,float))
        for _ in range(6):Q=Q-s.grad(s.F,Q,s.c*1.5)*np.clip(s.at(s.F,Q),-.05,.05)[:,None]
        return Q
    def studs(s,P,r):
        for q in s.skin(P):s.ell(q,(r,)*3,r*.2)
        return s
    def folds(s,spots,sig=.011,sharp=.55,seed=4):
        """cloth: long soft ridges with tighter hollows. spots: (centre, radius, pull direction or function, depth)"""
        def mask(p):return sum(np.exp(-((p-np.array(q[0]))**2).sum(1)/q[1]**2) for q in spots).clip(0,1.2)
        def way(p):
            W=0
            for q in spots:w=np.exp(-((p-np.array(q[0]))**2).sum(1)/q[1]**2)[:,None]*q[3]*200;d=q[2](p) if callable(q[2]) else np.broadcast_to(np.array(q[2],float),p.shape);W=W+w*d
            return W+1e-6
        def amp(p):return sum(q[3]*np.exp(-((p-np.array(q[0]))**2).sum(1)/q[1]**2) for q in spots)
        return s.fur(way,lambda p:np.where(amp(p)>.0004,amp(p),0),1.,sig*.8,9,seed,sig/s.c)
    def bump(s,f,near=.12):
        """push the skin in or out by f(x,y,z) metres"""
        I=np.argwhere(np.abs(s.F)<near);p=I*s.c+s.lo;s.F[I[:,0],I[:,1],I[:,2]]+=f(p[:,0],p[:,1],p[:,2]).astype(np.float32);return s
    def floor(s,y=0.):
        Y=(np.arange(s.n[1])*s.c+s.lo[1])[None,:,None];s.F=np.maximum(s.F,(y-Y).astype(np.float32));return s
    def mesh(s,tris,ao=.35,smooth=0,focus=None,keep=None,NS=None,given=None):
        from skimage.measure import marching_cubes,label
        from scipy.ndimage import distance_transform_edt,gaussian_filter
        import fast_simplification as fs
        F=np.clip(s.F,-4*s.c,4*s.c);F=np.pad(F,1,constant_values=4*s.c)
        lab=label(F<0,connectivity=1);n=np.bincount(lab.ravel());big=[i for i in range(1,len(n)) if n[i]>150];F=np.where((lab>0)&~np.isin(lab,big),s.c,F)
        if smooth:F=gaussian_filter(F,smooth)
        if given is None:v,f,_,_=marching_cubes(F,0.);v=(v-1)*s.c+s.lo
        else:v,f=given;tris=len(f)   # a mesh laid out by hand
        full=len(f)
        if keep is not None:   # throw away hidden faces before spending triangles on them
            f=f[keep(v[f].mean(1))];u,i=np.unique(f,return_inverse=True);v=v[u];f=i.reshape(-1,3)
        # spend more triangles on a face: swell it, simplify, and shrink it back
        FO=[] if focus is None else focus if isinstance(focus,list) else [focus]
        for ce,r0,m in FO:d=v-np.array(ce);r=np.linalg.norm(d,axis=1,keepdims=True);v=np.array(ce)+d*np.where(r<r0,m,1+r0*(m-1)/np.maximum(r,1e-9))
        for g in(2,3,4,5,7,9,1,2):
            if len(f)<=tris*1.03:break
            for q in(1.,1.25,1.6,2.,2.6):   # greedy passes can overshoot: step down more gently when they do
                V2,F2=fs.simplify(v.astype(np.float32),f.astype(np.uint32),1-min(tris*q/len(f),.98),agg=g)
                if len(F2)>tris*.93:break
            if len(F2)>tris*.8:v,f=V2,F2
        for ce,r0,m in FO[::-1]:d=v-np.array(ce);r=np.linalg.norm(d,axis=1,keepdims=True);v=np.array(ce)+d*np.where(r<r0*m,1/m,1-r0*(m-1)/np.maximum(r,1e-9))
        G=F[1:-1,1:-1,1:-1];G=gaussian_filter(G,max(.6,(NS or 0)/s.c));nr=s.grad(G,v,s.c*1.2)
        # cavity: how much open air stands over each point
        D=distance_transform_edt(s.F>0)*s.c;a=np.zeros(len(v));W=0
        for i,h in enumerate((.03,.07,.14,.26,.45)):
            h*=ao/.35;w=.75**i;a+=w*np.clip(s.at(D,v+nr*h)/h,0,1);W+=w
        a=np.clip(a/W,0,1);tn=np.cross(v[f[:,1]]-v[f[:,0]],v[f[:,2]]-v[f[:,0]]);fl=(tn*nr[f].sum(1)).sum(1)
        if (fl<0).mean()>.5:f=f[:,::-1]
        body=len(f)
        for V,N,F in s.W:f=np.vstack([f,F+len(v)]);v=np.vstack([v,V]);nr=np.vstack([nr,N]);a=np.concatenate([a,np.full(len(V),.8)])
        return dict(v=v,f=f,n=nr,a=a,full=full,F=s.F,lo=s.lo,c=s.c,body=body)
def save(name,m,out,rng=.02):
    nb=m['body'];w=np.unique(m['f'][nb:])
    def smooth(v):   # normals of the light mesh itself: the height map puts the carving back
        n=np.zeros((len(v),3));fn=np.cross(v[m['f'][:,1]]-v[m['f'][:,0]],v[m['f'][:,2]]-v[m['f'][:,0]])
        for i in range(3):np.add.at(n,m['f'][:,i],fn)
        n/=np.linalg.norm(n,axis=1,keepdims=True)+1e-12;n[w]=m['n'][w];return n.astype(np.float32)
    n=smooth(m['v']);vf=m.get('vf',m['v'])
    np.savez(f'{out}/{name}.npz',v=m['v'].astype(np.float32),f=m['f'].astype(np.uint32),n=n,vf=vf.astype(np.float32),nf=smooth(vf),a=m['a'].astype(np.float32),F=np.clip(m['F'],-.12,.12).astype(np.float16),lo=m['lo'],c=m['c'],body=nb,rng=rng);print(name,'verts',len(m['v']),'tris',len(m['f']),'from',m['full'],'size',np.ptp(m['v'],axis=0).round(2),flush=True)
