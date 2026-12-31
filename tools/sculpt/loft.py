"""Forms drawn through measured cross-sections, and locks of hair cut as overlapping sheets that follow a flow."""
from clay import *
from clay import _lic
from body import field
from clay import _tri,njit,prange,math
@njit(fastmath=True,cache=True,parallel=True)
def _stream(N,F,lo,c,P,wx,wy,wz,C,step,n,T):
    """average the noise N along the line that leaves each point both ways, always following the flow and staying on the skin"""
    h=step/c
    for i in prange(len(P)):
        s=_tri(N,(P[i,0]-lo[0])/c,(P[i,1]-lo[1])/c,(P[i,2]-lo[2])/c);W=1.
        for g in(-1.,1.):
            x=(P[i,0]-lo[0])/c;y=(P[i,1]-lo[1])/c;z=(P[i,2]-lo[2])/c
            for q in range(n):
                a=x*c/C;b=y*c/C;d=z*c/C;ux=_tri(wx,a,b,d);uy=_tri(wy,a,b,d);uz=_tri(wz,a,b,d)
                gx=_tri(F,x+1,y,z)-_tri(F,x-1,y,z);gy=_tri(F,x,y+1,z)-_tri(F,x,y-1,z);gz=_tri(F,x,y,z+1)-_tri(F,x,y,z-1);l=math.sqrt(gx*gx+gy*gy+gz*gz)+1e-9;gx/=l;gy/=l;gz/=l
                d=ux*gx+uy*gy+uz*gz;ux-=d*gx;uy-=d*gy;uz-=d*gz;l=math.sqrt(ux*ux+uy*uy+uz*uz)+1e-9;f=_tri(F,x,y,z)/c;f=min(max(f,-3.),3.)
                x+=g*h*ux/l-gx*f;y+=g*h*uy/l-gy*f;z+=g*h*uz/l-gz*f;w=1.-(q+1.)/(n+1.);s+=w*_tri(N,x,y,z);W+=w*w
        T[i]=s/math.sqrt(W)
def flow(c,way,wave=.4,wl=.6,C=.05,seed=1):
    """way(p) laid out on a coarse grid, with a slow swing to left and right"""
    from scipy.ndimage import gaussian_filter
    n=[int(q*c.c/C)+3 for q in c.F.shape];X=np.stack(np.meshgrid(*[np.arange(q)*C for q in n],indexing='ij'),-1).reshape(-1,3)+c.lo;W=np.asarray(way(X),float);W/=np.linalg.norm(W,axis=1,keepdims=True)+1e-9;g=np.random.default_rng(seed);a=gaussian_filter(g.standard_normal(n),wl/C*.33);a=(a/a.std()).ravel();N=c.grad(c.F,X,.06);W=W+np.cross(N,W)*(a*wave)[:,None];return [W[:,i].reshape(n).astype(np.float32) for i in range(3)]+[C]
def surf(rings,nu=8,nv=6):
    R=[spline(np.array(r,float),nu) for r in rings];R=np.array(R);return np.stack([spline(R[:,i],nv) for i in range(R.shape[1])],1)
def closed(R):
    """half rings [n][m][3] from the top to the bottom centre line -> whole closed triangle mesh, x mirrored"""
    n,m=R.shape[:2];L=np.concatenate([R,R[:,1:-1][:,::-1]*[-1,1,1]],1);w=L.shape[1];v=L.reshape(-1,3);i=np.arange(n*w).reshape(n,w);a,b,c,d=i[:-1],i[1:],np.roll(i,-1,1)[1:],np.roll(i,-1,1)[:-1];T=[np.stack([a,b,c],-1).reshape(-1,3),np.stack([a,c,d],-1).reshape(-1,3)]
    for r,s in((0,1),(n-1,-1)):k=len(v);v=np.vstack([v,L[r].mean(0)]);q=np.stack([i[r],np.roll(i[r],-1),np.full(w,k)],-1);T.append(q[:,::s])
    T=np.vstack(T);vol=np.einsum('ij,ij->i',v[T[:,0]],np.cross(v[T[:,1]],v[T[:,2]])).sum();return v,T if vol>0 else T[:,::-1]
def loft(c,rings,k=0,nu=8,nv=6,sub=False):
    v,T=closed(surf(rings,nu,nv));F,_=field(c,v,T,np.zeros(len(v),int));o=c.F
    if sub:c.F=np.maximum(o,-F)
    elif k:h=np.maximum(k-np.abs(o-F),0)/k;c.F=(np.minimum(o,F)-h*h*k*.25).astype(np.float32)
    else:c.F=np.minimum(o,F)
    return c
def locks(c,way,mask,amp,width,length,freq=1.25,seed=1,wave=.5,wl=.35,edge=.22,base=None):
    """raise the skin into overlapping locks: a smooth random field, drawn out along the flow, is cut into steps whose sharp edges run along it"""
    from scipy.ndimage import gaussian_filter,zoom
    g=np.random.default_rng(seed);s=width/c.c;q=max(1,int(s/2.2));N=gaussian_filter(g.standard_normal(tuple(n//q+4 for n in c.F.shape)).astype(np.float32),s/q*.55);N=zoom(N,q,order=1)[tuple(slice(0,n) for n in c.F.shape)];N/=N.std()
    F=np.asarray(c.F if base is None else base,np.float32);I=np.argwhere(np.abs(c.F)<amp*1.2+4*c.c);p=I*c.c+c.lo;m=mask(p);ok=m>0;I,p,m=I[ok],p[ok],m[ok]
    for _ in range(2):p=p-c.grad(F,p,c.c*2)*np.clip(c.at(F,p),-.1,.1)[:,None]
    W=way if isinstance(way,list) else flow(c,way,wave,wl,seed=seed);T=np.zeros(len(p));st=max(c.c*1.5,length/40);_stream(N,F,c.lo.astype(np.float64),float(c.c),p,*W,st,max(4,int(length/st)),T);T/=T.std()+1e-9;u=T*freq;f=u-np.floor(u);h=np.where(f<1-edge,f/(1-edge),(1-f)/edge)**.8       # rises slowly, falls off sharply: one lock lying over the next
    h=.62*h+.38*np.clip(np.abs(((u*.5)%1)*2-1),0,1);c.F[I[:,0],I[:,1],I[:,2]]-=(amp*m*(h-.55)).astype(np.float32);return c
