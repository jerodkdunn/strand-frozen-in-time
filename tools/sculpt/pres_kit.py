"""Sculptor's kit for the three presidents: several clay grids to one figure (fine ones for head and hands), lofted cloth whose outline is taken
from the photographs, folds, patches and cuts drawn on the photograph and laid on the clay through its camera, tailored shoes, hands with every finger set."""
import sys,os;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from clay import *
from clay import _tri
from body import *
from body import _near,_joint
from pres_cam import *
from scipy.ndimage import gaussian_filter,distance_transform_edt,map_coordinates
from scipy.interpolate import PchipInterpolator,RBFInterpolator
import cv2
def nz(a):a=np.asarray(a,float);return a/(np.linalg.norm(a,axis=-1,keepdims=True)+1e-12)
def tris(f):return np.vstack([f[:,[0,1,2]],f[:,[0,2,3]]]) if f.shape[1]==4 else f
def vnorm(v,T):
    n=np.zeros_like(v);fn=np.cross(v[T[:,1]]-v[T[:,0]],v[T[:,2]]-v[T[:,0]])
    for i in range(3):np.add.at(n,T[:,i],fn)
    return nz(n)
def solid(c,v,f,k=0.,band=4,sub=False):
    """a closed mesh as clay, joined (or cut); far cells take the side of the nearest near one"""
    T=tris(f);n=vnorm(v,T);D=np.full(c.F.shape,1e3,np.float32);S=np.ones(c.F.shape,np.int8);L=np.zeros(c.F.shape,np.int8);_near(D,S,np.column_stack([T,np.zeros(len(T),int)]).astype(np.int64),v.astype(np.float64),n,L,c.lo.astype(np.float64),float(c.c),float(band));far=D>1e2
    if far.all():return None
    from scipy.ndimage import label
    e=distance_transform_edt(far,return_indices=True);A=np.where(far,(e[0]*c.c+D[tuple(e[1])]),D);l,m=label(A>.75*c.c);nb=(A>.75*c.c)&(A<2.2*c.c);t=np.bincount(l[nb],weights=S[nb].astype(float),minlength=m+1);G=np.where(l>0,np.where(t[l]>=0,1,-1),S)*A;G=G.astype(np.float32);join(c,G,k,sub);return G
def join(c,G,k=0.,sub=False):
    if sub:c.F=-_sm(-c.F,G,k)
    else:c.F=_sm(c.F,G,k)
    c.F=c.F.astype(np.float32)
def _sm(a,b,k):
    if np.ndim(k)==0 and k<=0:return np.minimum(a,b)
    h=np.maximum(k-np.abs(a-b),0)/k;return np.minimum(a,b)-h*h*k*.25
def grid(nu,nv,wrap=True,caps=True):
    """quads of a tube of nv rings of nu points; caps by a centre point each"""
    i=np.arange(nu*nv).reshape(nv,nu);a=i[:-1];b=i[1:];r=(lambda q:np.roll(q,-1,1)) if wrap else (lambda q:q[:,1:]);s=slice(None) if wrap else slice(0,-1);T=np.concatenate([np.stack([a[:,s],r(a),r(b)],-1).reshape(-1,3),np.stack([a[:,s],r(b),b[:,s]],-1).reshape(-1,3)])
    if caps:
        o=nu*nv;j=np.arange(nu);T=np.vstack([T,np.stack([np.full(nu,o),np.roll(j,-1),j],1),np.stack([np.full(nu,o+1),j+(nv-1)*nu,np.roll(j,-1)+(nv-1)*nu],1)])
    return T
def closed(R):
    """rings R[nv,nu,3] to a closed mesh facing outward"""
    nv,nu=R.shape[:2];v=np.vstack([R.reshape(-1,3),R[0].mean(0)[None],R[-1].mean(0)[None]]);T=grid(nu,nv);t=v[T];vol=np.einsum('ij,ij->i',t[:,0],np.cross(t[:,1],t[:,2])).sum();return v,(T if vol>0 else T[:,::-1])
def levels(rows,ys):
    rows=np.array(sorted(rows,key=lambda r:r[0]),float);return PchipInterpolator(rows[:,0],rows[:,1:])(np.clip(ys,rows[0,0],rows[-1,0]))
def trunk(rows,y0,y1,dy=.008,nu=128,shape=None):
    """level sections: rows (y, x right edge, x left edge, z back, z front, squareness[, z of the widest place 0..1]); shape(th,y)->extra radius"""
    ys=np.linspace(y0,y1,max(3,int((y1-y0)/dy)));S=levels(rows,ys);th=np.arange(nu)/nu*2*math.pi;R=np.zeros((len(ys),nu,3))
    for i,(y,s) in enumerate(zip(ys,S)):
        xa,xb,zb,zf,n=s[:5];w=s[5] if len(s)>5 else .5;cx=(xa+xb)/2;cz=zb+(zf-zb)*w;sx,cz_=np.sin(th),np.cos(th);p=2/n;X=np.sign(sx)*np.abs(sx)**p*(xb-xa)/2;Z=np.sign(cz_)*np.abs(cz_)**p*np.where(cz_>0,zf-cz,cz-zb)
        if shape is not None:e=shape(th,y);r=np.hypot(X,Z)+1e-9;X=X*(1+e/r);Z=Z*(1+e/r)
        R[i]=np.stack([cx+X,np.full(nu,y),cz+Z],1)
    return R
def limb(P,A,B,n=2.2,nu=64,up=(0,0,1),m=10,shape=None):
    """a sleeve or leg along P: half widths A across, B along 'up'; frames carried without twist"""
    P=np.asarray(P,float);k=len(P);t=np.linspace(0,1,k);d=np.r_[0,np.cumsum(np.linalg.norm(np.diff(P,axis=0),axis=1))];d/=d[-1];q=np.linspace(0,1,(k-1)*m+1);C=np.stack([PchipInterpolator(d,P[:,i])(q) for i in range(3)],1)
    for _ in range(3):C[1:-1]=.25*C[:-2]+.5*C[1:-1]+.25*C[2:]
    a=PchipInterpolator(d,np.broadcast_to(A,(k,)))(q);b=PchipInterpolator(d,np.broadcast_to(B,(k,)))(q);nn=np.interp(q,d,np.broadcast_to(n,(k,)));Tn=nz(np.gradient(C,axis=0));u=np.asarray(up,float);R=[];th=np.arange(nu)/nu*2*math.pi
    for i in range(len(q)):
        u=nz(u-Tn[i]*(u@Tn[i]));w=np.cross(u,Tn[i]);p=2/nn[i];s,c_=np.sin(th),np.cos(th);X=np.sign(s)*np.abs(s)**p*a[i];Z=np.sign(c_)*np.abs(c_)**p*b[i]
        if shape is not None:e=shape(th,q[i]);r=np.hypot(X,Z)+1e-9;X=X*(1+e/r);Z=Z*(1+e/r)
        R.append(C[i]+X[:,None]*w+Z[:,None]*u)
    return np.array(R)
def box_grid(lo,hi,c):return Clay(lo,hi,c,.0)
# ---- drawing on the photograph
@njit(fastmath=True,cache=True,parallel=True)
def _hit(F,lo,c,C,D,t0,t1,out):
    n=F.shape
    for i in prange(len(D)):
        d=D[i]/math.sqrt((D[i]**2).sum());t=t0;ok=False;prev=1e3
        while t<t1:
            x=(C[i,0]+d[0]*t-lo[0])/c;y=(C[i,1]+d[1]*t-lo[1])/c;z=(C[i,2]+d[2]*t-lo[2])/c
            if x<0 or y<0 or z<0 or x>n[0]-2 or y>n[1]-2 or z>n[2]-2:t+=c*.8;prev=1e3;continue
            f=_tri(F,x,y,z)
            if f<=0:
                if prev<1e2:t-=c*.5*0+f*0;ok=True
                else:ok=True
                break
            prev=f;t+=max(min(f*.7,.05),c*.15)
        if ok:
            for _ in range(8):
                x=(C[i,0]+d[0]*t-lo[0])/c;y=(C[i,1]+d[1]*t-lo[1])/c;z=(C[i,2]+d[2]*t-lo[2])/c;t+=_tri(F,x,y,z)*.5
            out[i,0]=C[i,0]+d[0]*t;out[i,1]=C[i,1]+d[1]*t;out[i,2]=C[i,2]+d[2]*t
        else:out[i,0]=np.nan
def hit(c,cam,uv):
    """where the lines of sight through pixels uv first meet the clay"""
    uv=np.atleast_2d(np.asarray(uv,float));C,d=cam.ray(uv);o=np.zeros_like(d);_hit(np.clip(c.F,-.2,.2).astype(np.float32),c.lo.astype(float),float(c.c),np.broadcast_to(C,d.shape).astype(float).copy(),d.astype(float).copy(),.2,60.,o);bad=np.isnan(o[:,0])
    if bad.any():
        g=np.flatnonzero(~bad)
        if len(g)==0:raise ValueError('nothing there')
        for i in np.flatnonzero(bad):j=g[np.argmin(abs(g-i))];o[i]=o[j]
    return o
@njit(fastmath=True,cache=True,parallel=True)
def _brush(F,lo,c,i0,i1,S,sharp,side,hol,near,steep):
    # S: ax ay az bx by bz wa wb ha hb nx ny nz
    for i in prange(i0[0],i1[0]):
        for j in range(i0[1],i1[1]):
            for q in range(i0[2],i1[2]):
                if abs(F[i,j,q])>near:continue
                x=lo[0]+i*c;y=lo[1]+j*c;z=lo[2]+q*c;best=1e9;bw=1.;bh=0.;bs=0.
                for s in range(S.shape[0]):
                    ux=S[s,3]-S[s,0];uy=S[s,4]-S[s,1];uz=S[s,5]-S[s,2];px=x-S[s,0];py=y-S[s,1];pz=z-S[s,2];L=ux*ux+uy*uy+uz*uz+1e-12;h=min(1.,max(0.,(px*ux+py*uy+pz*uz)/L));wx=px-ux*h;wy=py-uy*h;wz=pz-uz*h
                    # distance within the surface: leave out the part along its normal
                    nn=wx*S[s,10]+wy*S[s,11]+wz*S[s,12];d2=wx*wx+wy*wy+wz*wz-.85*nn*nn;w=S[s,6]+(S[s,7]-S[s,6])*h;e=d2/(w*w)
                    if e<best:
                        best=e;bw=w;bh=S[s,8]+(S[s,9]-S[s,8])*h;bs=(uy*S[s,12]-uz*S[s,11])*wx+(uz*S[s,10]-ux*S[s,12])*wy+(ux*S[s,11]-uy*S[s,10])*wz
                if best>9.:continue
                r=math.sqrt(best+.55*(c/bw)**2)          # the crest no sharper than the clay can hold
                if side!=0. and bs*side>0:r*=steep          # one flank steep, the other long
                v=0.
                if r<1.:v=(1-r)**sharp
                if hol>0 and r>.55 and r<2.2:t=(r-1.3)/.8;v-=hol*max(0.,1-t*t)
                F[i,j,q]-=bh*v
def brush(c,P,w,h,sharp=1.35,side=0,hol=.28,n=6,ends=(0.,0.),near=.03,it=4,lay=True,steep=3.):
    """a fold: a crest along P of half width w (number or one per point) and height h (minus: a valley); hol: the hollow thrown beside it; ends: how much of the height is left at either end"""
    near=max(near,1.7*abs(float(np.max(np.abs(h)))));P=np.asarray(P,float);k=len(P);w=np.interp(np.linspace(0,1,k),np.linspace(0,1,np.size(w)),np.atleast_1d(w));Q=spline(np.column_stack([P,w]),n) if k>2 else np.linspace(np.r_[P[0],w[0]],np.r_[P[-1],w[-1]],n*2);w=Q[:,3];Q=Q[:,:3]
    if lay:
        for _ in range(it):Q=Q-c.grad(c.F,Q,c.c*1.5)*np.clip(c.at(c.F,Q),-.04,.04)[:,None]
    N=c.grad(c.F,Q,c.c*2);t=np.linspace(0,1,len(Q));b=np.sin(np.pi*t)**.6;e=b+(1-b)*np.where(t<.5,ends[0],ends[1]);H=h*e;S=np.column_stack([Q[:-1],Q[1:],w[:-1],w[1:],H[:-1],H[1:],nz(N[:-1]+N[1:])]);m=w.max()*3.
    i0,i1=c._box(Q.min(0),Q.max(0),m+.01);_brush(c.F,c.lo.astype(float),float(c.c),i0,i1,S.astype(float),float(sharp),float(side),float(hol),float(near),float(steep));return Q
def near(c,band):
    I=np.argwhere(np.abs(c.F)<band);return I,I*c.c+c.lo
class Flat:
    """a level view from one side, for drawing in metres: u across, v up"""
    def __init__(s,az=180,el=0):s.az=math.radians(az);s.size=(2,2)
    def px(s,P):P=np.asarray(P,float);return np.stack([P[...,0]*math.cos(s.az)-P[...,2]*math.sin(s.az),P[...,1]],-1)
    def toward(s):return V(math.sin(s.az),0,math.cos(s.az))
    def ray(s,uv):
        uv=np.asarray(uv,float);R=V(math.cos(s.az),0,-math.sin(s.az));o=R*uv[...,:1]+V(0,1,0)*uv[...,1:2]+s.toward()*2.;return o,np.broadcast_to(-s.toward(),o.shape)
def _pix(cam,p):return cam.px(p)
def _toward(cam,p):return nz(cam.mat()[0]-p) if isinstance(cam,Cam) else np.broadcast_to(cam.toward(),p.shape)
def _inside(cam,poly,uv,res):
    """signed distance (in metres, by res metres per drawing unit) of drawing points from a closed outline, inside positive"""
    poly=np.asarray(poly,float);lo=poly.min(0);hi=poly.max(0);m=(hi-lo).max()*.12+1e-6;lo=lo-m;hi=hi+m;K=900/(hi-lo).max();n=np.ceil((hi-lo)*K).astype(int)+1;M=np.zeros((n[1],n[0]),np.uint8);cv2.fillPoly(M,[np.round((poly-lo)*K*16).astype(np.int32)],255,cv2.LINE_8,4);d=(cv2.distanceTransform(M,cv2.DIST_L2,5)-cv2.distanceTransform(255-M,cv2.DIST_L2,5))/K*res
    q=(uv-lo)*K;ok=((q>=0)&(q<n-1)).all(1);o=np.full(len(uv),-1e3);o[ok]=map_coordinates(d,[q[ok,1],q[ok,0]],order=1);return o
def unit(cam,p):
    """metres per drawing unit at p"""
    if not isinstance(cam,Cam):return 1.
    C,R,U,F,f=cam.mat();return float((np.mean(p,0)-C)@F)/f
def patch(c,cam,poly,t,edge=.0025,groove=0.,gw=.006,lip=0.,lw=.03,face=.05,band=.03,zone=None,close=True,n=5):
    """cloth laid over cloth inside an outline drawn on the photograph: raised by t with a crisp edge, lip: the edge stands off more; groove: shadow line outside it. t<0 sinks it."""
    edge=max(edge,2.0*c.c);gw=max(gw,1.3*c.c);poly=np.asarray(poly,float);I,p=near(c,band);uv=_pix(cam,p);a,b=poly.min(0),poly.max(0);mg=(b-a).max()*.1;k=((uv>a-mg)&(uv<b+mg)).all(1);I,p,uv=I[k],p[k],uv[k]
    if zone is not None:k=zone(p);I,p,uv=I[k],p[k],uv[k]
    N=c.grad(c.F,p,c.c*1.5);k=(N*_toward(cam,p)).sum(1)>face;I,p,uv=I[k],p[k],uv[k]
    # only what the camera sees first
    if isinstance(cam,Cam):h=hit(c,cam,uv);k=np.linalg.norm(h-p,axis=1)<band*2.2;I,p,uv=I[k],p[k],uv[k]
    d=_inside(cam,poly,uv,unit(cam,p));s=np.clip(d/edge*.5+.5,0,1);s=s*s*(3-2*s);o=t*s+lip*np.exp(-np.maximum(d,0)/lw)*s-(groove*np.exp(-(np.minimum(d+gw*.35,0)/gw)**2)*(d<edge*.5)*(1-s) if groove else 0);c.F[I[:,0],I[:,1],I[:,2]]-=o.astype(np.float32);return c
def cutout(c,cam,poly,zone,fade=None):
    """take away all clay whose picture falls inside the outline, where zone(p)"""
    I,p=near(c,1e9) if False else (None,None);i=np.stack(np.meshgrid(*[np.arange(n) for n in c.n],indexing='ij'),-1).reshape(-1,3);p=i*c.c+c.lo;k=zone(p)&(c.F.reshape(-1)<.03);i=i[k];p=p[k];uv=_pix(cam,p);d=_inside(cam,poly,uv,unit(cam,p));d=d if fade is None else d-(1-fade(p))*.06;f=c.F[i[:,0],i[:,1],i[:,2]];c.F[i[:,0],i[:,1],i[:,2]]=np.maximum(f,d).astype(np.float32);return c
def line(c,cam,uv,w=.004,d=.004,n=6,sharp=1.,hol=0.):
    """a seam or edge scratched along a line on the photograph (d>0 cuts in, d<0 stands up)"""
    uv=np.asarray(uv,float);q=spline(uv,n) if len(uv)>2 else np.linspace(uv[0],uv[-1],n*3);return brush(c,hit(c,cam,q),w,-d,sharp,0,hol,1,(.8,.8),lay=False)
def fold(c,cam,uv,w,h,sharp=1.35,side=0,hol=.28,ends=(0,0),steep=3.):
    uv=np.asarray(uv,float);return brush(c,hit(c,cam,spline(uv,4) if len(uv)>2 else np.linspace(uv[0],uv[-1],7)),w,h,sharp,side,hol,1,ends,lay=False,steep=steep)
def dent(c,p,r,h):
    """press (h<0) or swell (h>0) the clay round p; r: reach (number or three)"""
    p=V(*p);r=np.broadcast_to(np.asarray(r,float),(3,));i0,i1=c._box(p,p,r.max()*2.2);s=tuple(slice(a,b) for a,b in zip(i0,i1));g=np.stack(np.meshgrid(*[np.arange(a,b)*c.c+o for a,b,o in zip(i0,i1,c.lo)],indexing='ij'),-1)-p;c.F[s]-=(h*np.exp(-((g/r)**2).sum(-1))).astype(np.float32);return c
def relax(c,sig,zone=None):
    G=gaussian_filter(np.clip(c.F,-.05,.05),sig/c.c)
    if zone is None:c.F=np.where(np.abs(c.F)<.045,G,c.F);return c
    w=zone(np.stack(np.meshgrid(*[np.arange(n)*c.c+o for n,o in zip(c.n,c.lo)],indexing='ij'),-1));c.F=np.where(np.abs(c.F)<.045,c.F*(1-w)+G*w,c.F).astype(np.float32);return c
# ---- hands
def mh(**sh):
    v=shaped(**sh);return v-[0,v[base()[1]].reshape(-1,3)[:,1].min(),0]
_h={}
def hand(c,sd,wrist,fingers,palm,curl,spread=(0,0,0,0,0),s=1.,k=.0,thumb=(0,0,0),age='old',cut=-.03,splay=0.):
    """one hand. wrist: where the wrist is; fingers: the way the middle hand bone points; palm: the way the palm faces. curl: for thumb..little, three angles each (or one); spread: degrees each finger leans toward the thumb; thumb: turn of its root about the hand axis, across, normal"""
    sh=dict(sex='male',age=age,muscle='averagemuscle')
    if age not in _h:_h[age]=mh(**sh)
    v=_h[age].copy();B,F,sk,WT=base();b=sk['bones'];J={k_:v[i].mean(0) for k_,i in sk['joints'].items()};S='.'+sd;jt=lambda n:J[b[n+S]['head']];w=jt('wrist');m=J[b['finger3-1'+S]['head']];ax=nz(m-w);ac=nz(jt('finger2-1')-jt('finger5-1'));ac=nz(ac-ax*(ac@ax));pn=np.cross(ax,ac)*(1 if sd=='L' else -1)   # palm side: checked below
    # which way is the palm? the thumb's tip and the curled fingers lie to it
    tip=J[b['finger3-3'+S]['tail']];pn=pn*np.sign((tip-m)@pn or 1);G={};H={}
    def chain(names,par,bend,sp,root=None):
        R=np.eye(3);h=None
        for i,n in enumerate(names):
            x=b[n+S];p0=J[x['head']];h=p0 if h is None else h+R@(p0-last)
            L=about(ac_f,-bend[i]*sgn)
            if i==0:L=about(pn,sp)@L if root is None else root@L
            R=R@L;G[n+S]=R;H[n+S]=(h,p0);last=p0
    sgn=1.
    t=about(ac,1.)@ax;sgn=-1. if (t-ax)@pn>0 else 1.
    sp1=about(pn,1.)@ax;sq=1. if (sp1-ax)@ac>0 else -1.
    for i in range(1,6):
        cu=curl[i-1];cu=(cu,cu,cu*.7) if np.ndim(cu)==0 else cu;ac_f=ac
        if i==1:
            d=nz(J[b['finger1-3'+S]['tail']]-J[b['finger1-1'+S]['head']]);ac_f=nz(np.cross(d,np.cross(pn,d))) ;ac_f=nz(np.cross(pn,d))
            tt=about(ac_f,1.)@d;keep=sgn;sgn=-1. if (tt-d)@pn>0 else 1.
            # the thumb bends across the palm, toward the little finger
            ac_f=nz(np.cross(d,-ac));tt=about(ac_f,1.)@d;sgn=-1. if (tt-d)@(-ac)>0 else 1.
            chain(['finger1-1','finger1-2','finger1-3'],None,cu,0,about(ax,thumb[0])@about(ac,thumb[1])@about(pn,thumb[2]));sgn=keep
        else:chain([f'finger{i}-{q}' for q in(1,2,3)],None,cu,spread[i-1]*sq)
    use=np.zeros(len(v));o=np.zeros_like(v)
    for n,l in WT.items():
        if not n.endswith(S):continue
        if n.startswith(('wrist','metacarpal','lowerarm02')):R,(h,p0)=np.eye(3),(w,w)
        elif n in G:R,(h,p0)=G[n],H[n]
        else:continue
        a=np.array(l);i=a[:,0].astype(int);q=a[:,1];o[i]+=q[:,None]*((v[i]-p0)@R.T+h);use[i]+=q
    f=F[(use[F]>.5).all(1)];o=np.where(use[:,None]>1e-6,o/np.maximum(use,1e-6)[:,None],v);u,i=np.unique(f,return_inverse=True);P=o[u];g=i.reshape(-1,4)
    L=np.column_stack([ax,ac,pn]);X=nz(fingers);Zp=V(*palm);Zp=nz(Zp-X*(Zp@X));Y=np.cross(Zp,X)*np.sign(np.linalg.det(L))*np.sign(np.linalg.det(np.column_stack([X,np.cross(Zp,X),Zp])));M=np.column_stack([X,Y,Zp]);P=((P-w)@L)*s@M.T+V(*wrist)
    lab=np.zeros(len(P),int)
    for _ in range(2):P,g,lab=refine(P,g,lab)
    far=(P-V(*wrist))@X;K=c.F;c.F=np.full_like(K,1e3);solid(c,P,g);Ix=np.stack(np.meshgrid(*[np.arange(n)*c.c+o_ for n,o_ in zip(c.n,c.lo)],indexing='ij'),-1)-V(*wrist);c.F=np.maximum(c.F,(cut*1.-(Ix@X))).astype(np.float32);G_=c.F;c.F=K;join(c,G_,k);tips={i:((H[f'finger{i}-3'+S][0]+G[f'finger{i}-3'+S]@(J[b[f'finger{i}-3'+S]['tail']]-H[f'finger{i}-3'+S][1])-w)@L*s)@M.T+V(*wrist) for i in range(1,6)};kn={i:((H[f'finger{i}-1'+S][0]-w)@L*s)@M.T+V(*wrist) for i in range(1,6)};return tips,kn
# ---- shoes
def shoe(c,sd,heel,dirn,L=.305,w=.104,hgt=.082,sole=.014,heelh=.030,laces=True,cap=True,pitch=0.):
    """a laced leather shoe: sole with a welt, stacked heel, vamp, quarters, tongue and toecap. heel: the back of the heel on the ground"""
    g=1 if sd=='L' else -1;x=nz(V(dirn[0],0,dirn[2]));y=V(0,1,0);r=np.cross(y,x)*1.;r=r if r@V(1,0,0)*1>0 else -r;o=V(*heel);r=r*g      # r: outer side
    at=lambda u,s,h:o+x*u*L+r*s+y*h
    # outline of the sole: along, half width outside, inside
    U=[(0,.020,.020),(.02,.030,.029),(.10,.037,.035),(.25,.035,.030),(.40,.038,.027),(.55,.047,.034),(.68,.0525,.043),(.78,.051,.046),(.87,.043,.043),(.94,.030,.034),(.98,.018,.022),(1.0,.006,.008)];U=np.array(U);k=w/.0985;ua=np.linspace(0,1,40);ow=PchipInterpolator(U[:,0],U[:,1])(ua)*k;iw=PchipInterpolator(U[:,0],U[:,2])(ua)*k
    rise=lambda u:heelh*.55*np.clip((.36-u)/.16,0,1)**1.2*0+np.interp(u,[0,.28,.42,.60,.80,1.],[heelh*.72,heelh*.72,.010,.0,.002,.016])
    def slab(h0,h1,e0,e1,u0=0.,u1=1.):
        k=(ua>=u0)&(ua<=u1);a=ua[k];R=[]
        for h,e in((h0,e0),(h1,e1)):
            p=[at(u,w_+e,h(u)) for u,w_ in zip(a,ow[k])]+[at(u,-(w_+e),h(u)) for u,w_ in zip(a[::-1],iw[k][::-1])];R.append(p)
        R=np.array(R);R=np.stack([R[0]*(1-t)+R[1]*t for t in np.linspace(0,1,4)]);return R
    v,f=closed(slab(lambda u:rise(u)+.0,lambda u:rise(u)+sole,.0045,.0045));solid(c,v,f,.0)
    v,f=closed(slab(lambda u:0.,lambda u:rise(u)+.002,.001,.003,0,.27));solid(c,v,f,.0)
    # upper: sections across
    S=[(.0,.052,.55),(.04,.070,.6),(.12,.082,.62),(.24,.088,.62),(.36,.086,.55),(.48,.070,.48),(.60,.054,.50),(.72,.044,.55),(.84,.038,.62),(.93,.032,.7),(.985,.022,.8)];S=np.array(S);R=[]
    for u in np.linspace(0,.985,46):
        t,q=PchipInterpolator(S[:,0],S[:,1:])(u);t=t*hgt/.082;a=np.interp(u,ua,ow)-.0015;b=np.interp(u,ua,iw)-.0015;z=rise(u)+sole-.002;th=np.linspace(0,math.pi,33);cs,sn=np.cos(th),np.sin(th);X=np.where(cs>0,a,b)*np.sign(cs)*np.abs(cs)**(.62);Y=(t)*np.abs(sn)**(.80);ank=np.clip((.34-u)/.2,0,1);X=X*(1-.28*ank*(Y/t)**2);R.append(np.array([at(u,x_,z+y_) for x_,y_ in zip(X,Y)]))
    v,f=closed(np.array(R));solid(c,v,f,.0015)
    top=lambda u,s:V(*c.skin([at(u,s,.11)])[0]) if False else at(u,s,0)
    def on(u,s):   # the leather under a point above
        p=at(u,s,.12);h=np.linspace(.12,.0,90);q=p-y*.12+y*h[:,None];F=c.at(c.F,q);i=int(np.argmax(F<0));return q[i]
    if cap:P=[on(.80-.03*(1-(s/.045)**2),s) for s in np.linspace(-.040*k,.045*k,9)];brush(c,P,.004,-.0028,1.,0,0,3,(1,1))
    P=[on(.56,s) for s in(-.006,0,.006)]
    for s in(-1,1):brush(c,[on(.30,s*.020),on(.40,s*.016),on(.50,s*.013),on(.56,s*.004)],.0045,.003,1.,0,.3,4,(1,1))
    brush(c,[on(.56,0),on(.60,.022),on(.55,.040),on(.46,.047)],.0035,-.002,1.,0,0,4,(1,1));brush(c,[on(.56,0),on(.60,-.020),on(.55,-.030),on(.46,-.033)],.0035,-.002,1.,0,0,4,(1,1))
    if laces:
        for u in(.36,.41,.46,.51):brush(c,[on(u,-.016),on(u+.008,0),on(u,.016)],.0042,.0034,1.,0,.2,3,(1,1))
        q=on(.34,0);c.ell(q+y*.003,(.008,.006,.006),.002);[c.tube([q,q+r*e*.018+y*.004+x*.006,q+r*e*.030-y*.006+x*.012],[.0032,.0036,.003],.001,4) for e in(-1,1)]
    return at
def crop(ox,oy,k,d):return {n:(ox+u/k,oy+v/k) for n,(u,v) in d.items()}

def step(c,cam,uv,h,w=.03,side=1,steep=9.,ends=(.9,.9)):
    """the edge of one cloth over another: stands up sharply at the line, dies away over w on one side (side>0: to the right of the line as it runs, seen from outside)"""
    return fold(c,cam,uv,w,h,1.15,-side,0.,ends,steep)
def blade(c,T,B,t=.012,k=0.,n=6,round_=True):
    """a leaf of thick cloth between two edges T and B (points side by side): a collar wing, a turned facing"""
    T=spline(np.asarray(T,float),n);B=spline(np.asarray(B,float),n);R=[]
    for i,(a,b) in enumerate(zip(T,B)):
        s=np.linspace(0,1,9);L=a+(b-a)*s[:,None];tt=(T[min(i+1,len(T)-1)]-T[max(i-1,0)]);nn=nz(np.cross(nz(tt),nz(b-a)+1e-9));e=np.sin(np.clip(s,.0,1)*math.pi)**.35*t*.5+.0012;R.append(np.concatenate([L+nn*e[:,None],(L-nn*e[:,None])[::-1]]))
    v,f=closed(np.array(R));solid(c,v,f,k);return c
def rough(c,amp=.0008,size=.006,seed=2):
    """the modeller's stippled surface"""
    N=gaussian_filter(np.random.default_rng(seed).standard_normal(c.F.shape).astype(np.float32),size/c.c);N/=N.std();m=np.abs(c.F)<.03;c.F[m]-=amp*np.clip(N[m],-1.6,1.9);return c
def collar(s,h,cam,front,slope=.6,z=.05,t=.0055,deep=.06):
    """a shirt band that sits close round this very neck: top edge through the front point and rising to the back; the neck goes down inside it"""
    p0=cam.on(front,z);I=np.stack(np.meshgrid(*[np.arange(n)*s.c+o for n,o in zip(s.n,s.lo)],indexing='ij'),-1);G=map_coordinates(h.F,[((I[...,k]-h.lo[k])/h.c) for k in range(3)],order=1,mode='constant',cval=1.);top=p0[1]+slope*np.minimum(p0[2]-I[...,2],.13)
    o=np.maximum(np.maximum(G-t,(I[...,1]-top)*.86),p0[1]-deep-I[...,1]);s.F=np.minimum(s.F,o).astype(np.float32)
    y=(h.lo[1]+np.arange(h.n[1])*h.c)[None,:,None];zz=(h.lo[2]+np.arange(h.n[2])*h.c)[None,None,:];h.F=np.maximum(h.F,p0[1]-.020+slope*np.minimum(p0[2]-zz,.13)-y).astype(np.float32);return p0[1]
def slab(poly,levels,n=8):
    """a base with true corners: outline (x,z), levels [(y, how far in)] from the top down; corners of its own for every face"""
    P=np.asarray(poly,float)
    if np.sum(P[:,0]*np.roll(P[:,1],-1)-np.roll(P[:,0],-1)*P[:,1])<0:P=P[::-1]
    m=P.mean(0);e=nz(np.roll(P,-1,0)-P);no=np.stack([e[:,1],-e[:,0]],1);V_=[];T=[]
    def ring(d):
        o=[]
        for i in range(len(P)):a,b=no[i-1],no[i];o.append(P[i]-d*(a+b)/(1+a@b))
        return np.array(o)
    def add(v,t):
        k=sum(map(len,V_));V_.append(np.array(v,float));T.append(np.array(t)+k)
    R=[(y,ring(d)) for y,d in levels]
    for (y0,a),(y1,b) in zip(R[:-1],R[1:]):
        for i in range(len(P)):
            j=(i+1)%len(P);k=max(1,int(np.linalg.norm(P[j]-P[i])/.12));u=np.linspace(0,1,k+1)[:,None];A_=a[i]+(a[j]-a[i])*u;B_=b[i]+(b[j]-b[i])*u;v=np.vstack([np.c_[A_[:,0],np.full(k+1,y0),A_[:,1]],np.c_[B_[:,0],np.full(k+1,y1),B_[:,1]]]);t=[q for r in range(k) for q in((r,r+1,k+1+r),(r+1,k+2+r,k+1+r))];add(v,t)
    from scipy.spatial import Delaunay
    for (y,r),up in((R[0],1),(R[-1],0)):
        g=r if not up else np.vstack([r]+[r[i]+(r[(i+1)%len(r)]-r[i])*u for i in range(len(r)) for u in np.linspace(0,1,max(2,int(np.linalg.norm(P[(i+1)%len(P)]-P[i])/.12)+1))[1:-1]]+[q[None] for q in np.stack(np.meshgrid(np.linspace(*[f(r[:,0]) for f in(np.min,np.max)],n+2)[1:-1],np.linspace(*[f(r[:,1]) for f in(np.min,np.max)],n+2)[1:-1]),-1).reshape(-1,2) if np.all(((q-r)*no).sum(1)<-.02)])
        t=Delaunay(g,qhull_options='QJ').simplices;c=g[t];d1,d2=c[:,1]-c[:,0],c[:,2]-c[:,0];ar=d1[:,0]*d2[:,1]-d1[:,1]*d2[:,0];t=t[np.abs(ar)>1e-7];add(np.c_[g[:,0],np.full(len(g),y),g[:,1]],t)
    v=np.vstack(V_);t=np.vstack(T);c=v[t].mean(1)-np.array([m[0],(levels[0][0]+levels[-1][0])/2,m[1]])
    fn=np.cross(v[t[:,1]]-v[t[:,0]],v[t[:,2]]-v[t[:,0]]);tp=np.abs(nz(fn)[:,1])>.999;lo=c[:,1]<0;w=np.where(tp,np.where(lo,-fn[:,1],fn[:,1]),(fn[:,[0,2]]*c[:,[0,2]]).sum(1));f=w<0;t[f]=t[f][:,::-1];return v,t
