"""Heads: the anatomical head turned until it lies under the photographs' landmarks, then pulled onto them; brow, lids, folds and hair carved after."""
from pres_kit import *
from body import _joint,_near
# landmarks on the resting head, millimetres: x, height, and depth (None: the front of the skin there)
LM=dict(crown=(0,1716,45),hair=(0,1684,None),glab=(0,1624,None),nasion=(0,1603,None),tip=(0,1566,None),subn=(0,1551,None),lipu=(0,1538,None),mouth=(0,1532,139),lipl=(0,1526,None),crease=(0,1519,None),chin=(0,1507,None),chinb=(0,1497,126),
 eyei=(18,1601,None),eyeo=(45,1602,None),eyet=(31,1608.5,None),eyeb=(31,1597,None),browi=(13,1619,None),browm=(31,1623,None),browo=(53,1612,None),cheek=(57,1584,None),ala=(16,1561,None),corner=(25,1531,None),jowl=(40,1514,None),jaw=(57,1533,62),temple=(71,1635,75),eart=(79,1613,38),earo=(82.5,1600,34),earl=(72,1563,47),side=(66,1680,45),top=(45,1704,45),neck=(55,1510,20))
def front(v,f,x,y):
    T=tris(f);P=v[T];o=V(x,y);a=P[:,0,:2]-o;b=P[:,1,:2]-o;c=P[:,2,:2]-o;cr=lambda p,q:p[:,0]*q[:,1]-p[:,1]*q[:,0];A=cr(b-a,c-a);u=cr(b,c)/(A+1e-12);w=cr(c,a)/(A+1e-12);t=1-u-w;k=(u>=-1e-6)&(w>=-1e-6)&(t>=-1e-6)&(np.abs(A)>1e-12);z=(u*P[:,0,2]+w*P[:,1,2]+t*P[:,2,2])[k];return z.max()
def base_head(mix=1.,more={}):
    """old and young man mixed, with shape targets; only the head and neck"""
    a=shaped(sex='male',age='old',muscle='averagemuscle',more=more);b=shaped(sex='male',age='young',muscle='averagemuscle',more=more);ft=lambda v:v[base()[1]].reshape(-1,3)[:,1].min();eye=lambda v:(v[_joint('joint-l-eye')].mean(0)+v[_joint('joint-r-eye')].mean(0))/2
    a=a-[0,ft(a),0];b=b-[0,ft(b),0];b=b+(eye(a)-eye(b));v=a*mix+b*(1-mix);return v
class Head:
    def __init__(s,mix=1.,more={},lm={}):
        s.v=base_head(mix,more);s.f=base()[1];s.old=base_head(1.,{});s.P={}
        for k,(x,y,z) in {**LM}.items():
            x,y=x/1e3,y/1e3;z=front(s.old,s.f,x,y)+.0003 if z is None else z/1e3;i=np.argsort(((s.old-V(x,y,z))**2).sum(1)+1e3*(~np.isin(np.arange(len(s.v)),s.f.ravel())))[:4];w=1/(np.linalg.norm(s.old[i]-V(x,y,z),axis=1)+1e-4);w/=w.sum();d=V(x,y,z)-(s.old[i]*w[:,None]).sum(0);s.P[k]=(i,w,d*(1 if np.linalg.norm(d)<.01 else 1))
        s.eye={g:s.v[_joint('joint-%s-eye'%g.lower())].mean(0) for g in'LR'};s.ej={g:_joint('joint-%s-eye'%g.lower()) for g in 'LR'}
    def lm(s,n,v=None):
        """'eyei.L' his left"""
        v=s.v if v is None else v;k,_,g=n.partition('.');i,w,d=s.P[k];q=(v[i]*w[:,None]).sum(0)+d
        if g=='R':     # the mirror image: nearest points on the other side
            j=s.mir(i);q=(v[j]*w[:,None]).sum(0)+d*[-1,1,1]
        return q
    def mir(s,i):
        if not hasattr(s,'_m'):from scipy.spatial import cKDTree;s._t=cKDTree(s.old*[-1,1,1]);s._m=1
        return s._t.query(s.old[i])[1]
    def solve(s,shots,pose0=(0,0,0),at=(0,1.6,0),scale=1.,free=True,sig=(25,25,8),sdev=.05):
        """shots: [(cam,{landmark:(u,v)})]; finds yaw,pitch,roll, scale and place"""
        s.pv=V(0,1.535,.03);Q=[(c,np.array([s.lm(n) for n in d]),np.array(list(d.values()),float)) for c,d in shots]
        def put(x,p):return (p-s.pv)@rot(*x[:3]).T*x[3]+s.pv+x[4:7]
        x0=np.r_[pose0,scale,V(*at)-V(0,1.6,0)];sc=np.array([10,10,5,.05,.05,.05,.05]);s0=x0.copy()
        def r(y):
            x=s0+y*sc;e=[((c.px(put(x,P))-uv)*unit(c,put(x,P))*1000/3).ravel() for c,P,uv in Q];return np.concatenate(e+[[(x[0]-s0[0])/sig[0],(x[1]-s0[1])/sig[1],(x[2]-s0[2])/sig[2],(x[3]-scale)/sdev,(x[6]-s0[6])/.03]])
        o=least_squares(r,np.zeros(7),loss='soft_l1',f_scale=1.5);s.x=s0+o.x*sc;s.put=lambda p:put(s.x,p);return s.x.round(3)
    def pull(s,shots,dz={},sym=.75,amount=1.,smooth=1e-4,cap=.014,hold=()):
        """move the landmarks under their pixels, and the flesh with them. dz: depth moves in mm by landmark"""
        R=rot(*s.x[:3]);acc={}
        for c,d in shots:
            C=c.mat()[0]
            for n,uv in d.items():
                q=s.put(s.lm(n));_,r=c.ray(np.array(uv,float));r=nz(r);t=C+r*((q-C)@r);e=((t-q)@R)/s.x[3];acc.setdefault(n,[]).append(e)
        M={n:np.mean(e,0) for n,e in acc.items()};K=sorted({n.partition('.')[0] for n in list(M)+list(dz)});src=[];dst=[]
        for k in K:
            p=s.lm(k)
            if abs(p[0])<.004:
                e=M.get(k,np.zeros(3)).copy();e[0]*=.5;src.append(p);dst.append(e+V(0,0,dz.get(k,0)/1e3))
            else:
                l=M.get(k+'.L');r=M.get(k+'.R');l=None if l is None else l;r=None if r is None else r*[-1,1,1];m=np.mean([q for q in(l,r) if q is not None],0) if (l is not None or r is not None) else np.zeros(3);l=m if l is None else l;r=m if r is None else r
                src.append(p);dst.append(m*sym+l*(1-sym)+V(0,0,dz.get(k,0)/1e3));src.append(s.lm(k+'.R'));dst.append((m*sym+r*(1-sym)+V(0,0,dz.get(k,0)/1e3))*[-1,1,1])
        src=np.array(src);dst=np.array(dst)*amount;l=np.linalg.norm(dst,axis=1,keepdims=True);dst*=np.minimum(1,cap/np.maximum(l,1e-9));s.miss=(l.ravel()*1e3).round(1)
        an=[(0,1.60,-.052),(0,1.69,-.03),(.05,1.60,-.03),(-.05,1.60,-.03),(0,1.47,.07),(.06,1.45,.0),(-.06,1.45,0),(0,1.45,-.05),(0,1.64,-.05)];an=[V(*a) for a in an];A=np.vstack([src]+[np.array(an)]);D=np.vstack([dst,np.zeros((len(an),3))]);f=RBFInterpolator(A,D,kernel='thin_plate_spline',smoothing=smooth,degree=1);near_=s.v[:,1]>1.40;s.v=s.v.copy();s.v[near_]+=f(s.v[near_])*np.clip((s.v[near_,1:2]-1.42)/.06,0,1);return s.miss
    def move(s,f):s.v=s.v+f(s.v);return s
    def bump(s,lst):
        """(x,y,z mm, reach mm, dx,dy,dz mm) pushes, mirrored when x is not 0"""
        d=np.zeros_like(s.v)
        for x,y,z,r,dx,dy,dz in lst:
            for g in((1,-1) if x else (1,)):d+=np.exp(-(((s.v-V(g*x,y,z)/1e3)/(np.broadcast_to(r,3)/1e3))**2).sum(1))[:,None]*V(g*dx,dy,dz)/1e3
        s.v=s.v+d;return s
    def clay(s,c,neck=None,sub=3,low=1.22):
        """the head into grid c. neck: (x,z) lean of the neck's foot. s.H places points of the resting head"""
        f=s.f;k=(s.v[f][:,:,1]>low).all(1);f=f[k];u,i=np.unique(f,return_inverse=True);P=s.v[u];g=i.reshape(-1,4);lab=np.zeros(len(P),int)
        for _ in range(sub):P,g,lab=refine(P,g,lab)
        # the neck turns only part of the way with the head
        def put(p):
            p=np.asarray(p,float);w=np.clip((p[...,1:2]-1.43)/.085,0,1);w=w*w*(3-2*w);a=s.put(p);x=s.x.copy();x[:3]=x[:3]*.15;b=(p-s.pv)@rot(*x[:3]).T*x[3]+s.pv+x[4:7];return a*w+b*(1-w)
        s.H=put;v=put(P);solid(c,v,g);R=rot(*s.x[:3])
        for e in'LR':
            q=s.put(s.v[s.ej[e]].mean(0));s.eye[e]=q;c.ell(q,(.0123*s.x[3],)*3,.0003)
        r=.0042*s.x[3];d=distance_transform_edt(c.F<r)*c.c;k=(d>r+.0022)&(d<.05);c.F[k]=np.minimum(c.F[k],r-d[k]+.0022)   # nothing hollow behind the lips
        s.R=R;return c
def rest(H,p):
    """where a point of the turned head lies on the resting one (the neck's twist left out), millimetres"""
    x=H.x;return (((np.asarray(p,float)-x[4:7]-H.pv)/x[3])@rot(*x[:3])+H.pv)*1e3
def eyes(c,H,up=(6,17,8),lo=(-6,-12,-9),inn=-46,out=52,r=1.,fold_=.0026,bag=.0022,lid=.0021,pupil=True,look=(0,0),crease=9.,push=0.):
    """ball, both lids as rolled edges, the crease over the upper lid and the pouch below. up/lo: how far each lid stands above and below the pupil at inner corner, middle, outer third (degrees); inn,out: the corners, round the ball from the nose outward"""
    s=H.x[3];R=H.R;ra=.0125*s*r
    for g,e in((1,'L'),(-1,'R')):
        o=H.eye[e]+R@V(0,0,push);D=lambda a,b:R@V(g*math.sin(math.radians(a))*math.cos(math.radians(b)),math.sin(math.radians(b)),math.cos(math.radians(a))*math.cos(math.radians(b)))
        U=lambda q,dy=0,dr=0.:np.array([o+D(inn+(out-inn)*t,y+dy)*(ra+dr) for t,y in zip(np.linspace(0,1,9),q)])
        arc=lambda a,b,m,d,e_:PchipInterpolator([0,.28,.55,.8,1],[a,b,m,d,e_])(np.linspace(0,1,9));top=arc(-4,up[0]+5,up[1],up[2],-5);bot=arc(-4,lo[0]-3,lo[1],lo[2],-5)
        c.ell(o,(ra,)*3,.0002)
        c.tube(U(top,1,.0009*s),np.array([.6,.9,1,1,1,1,1,.9,.7])*lid*s,.0022*s,3);c.tube(U(bot,-1,.0006*s),np.array([.6,.8,.9,.9,.9,.9,.9,.8,.6])*lid*s,.0026*s,3)
        brush(c,U(top,crease,.002),.0034*s,-fold_*s,1.1,0,.3,1,(.5,.9));brush(c,U(bot,-13,.002),.0042*s,-bag*s,1.1,0,.5,1,(.4,.7))
        if pupil:
            d=D(look[0]*g,look[1]);q=o+d*ra;c.cut('ell',q+d*.0008*s,(.0026*s,)*3,.0008);th=np.linspace(0,2*math.pi,19);a=nz(np.cross(V(0,1,0),d));b=np.cross(d,a);rr=.0054*s
            ring_=np.array([o+nz(d*math.sqrt(max(0,ra*ra-rr*rr))+a*rr*math.cos(t)+b*rr*math.sin(t))*ra for t in th]);brush(c,ring_,.0011*s,-.0011*s,1.,0,0,1,(1,1),.006,0)
def comb(c,H,way,mask,amp,fine,seed=3,step=.0016,n=12,sharp=.45):
    """parted strands: sharp-bottomed grooves that run along way(p); p and way on the resting head (mm)"""
    from clay import _lic
    g=np.random.default_rng(seed);N=gaussian_filter(g.standard_normal(c.F.shape).astype(np.float32),fine/c.c);N/=N.std();I=np.argwhere(np.abs(c.F)<4*c.c);p=I*c.c+c.lo;q=rest(H,p);m=mask(q);k=m>.02;I,p,q,m=I[k],p[k],q[k],m[k];T=np.zeros(len(p));_lic(N,c.F.astype(np.float32),c.lo.astype(float),c.c,p,np.asarray(way(q),float)@H.R.T,step,n,T);T/=T.std()+1e-9;c.F[I[:,0],I[:,1],I[:,2]]+=(amp*m*(np.exp(-np.abs(T)/sharp)-.25-.12*np.clip(T,-2,2))).astype(np.float32);return c
def hair(c,H,mask,thick,sigma=.0012):
    """a cap of hair: the head swollen by thick(q) where mask(q); q on the resting head, mm"""
    I=np.argwhere(np.abs(c.F)<.05);q=rest(H,I*c.c+c.lo);a=np.zeros(c.F.shape,np.float32);a[I[:,0],I[:,1],I[:,2]]=mask(q)*thick(q)/1e3;c.F=c.F-gaussian_filter(a,sigma/c.c)
    return c
sm=lambda a,b,x:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
def hairline(face,side,w=3.,ramp=20.):
    """mask: hair everywhere but inside the face outline seen from in front (half outline, x,y mm) and below the line side (z,y) round ears and nape"""
    face=np.array(face,float);P=np.vstack([face,(face*[-1,1])[::-1]]);side=np.array(side,float)
    def f(q):
        C_=Flat(0);d=_in(P,np.stack([q[:,0],q[:,1]],1));a=sm(-w/2,w/2,-d)*(.22+.78*sm(0,ramp,-d));a=np.where(q[:,2]<face_z(q),1,a);b=sm(-w/2,w/2,q[:,1]-np.interp(q[:,2],side[:,0],side[:,1]));return np.minimum(a,b)
    face_z=lambda q:np.full(len(q),30.)
    return f
def _in(P,uv):
    from pres_kit import _inside
    return np.where(np.abs(uv).max(1)>1e5,-1e3,_inside(None,P,uv,1.))
def strands(c,H,way,mask,gap=.0065,L=(.035,.07),w=.0036,h=-.0028,seed=3,wave=.10,sharp=.8,hol=.25,steps=9,near_=.02):
    """combed hair: long sharp partings that run with way(p), evenly spread; way and mask on the resting head (mm)"""
    g=np.random.default_rng(seed);R=H.R;F=c.copy();P=c.surface(F,90000,lambda p:mask(rest(H,p))>.5,seed);done=[];S=[];cell={};n=0
    for p0 in P:
        k=tuple((p0//gap).astype(int))
        if any(((o-p0)**2).sum()<gap*gap for a in(-1,0,1) for b in(-1,0,1) for d in(-1,0,1) for o in cell.get((k[0]+a,k[1]+b,k[2]+d),())):continue
        ln=g.uniform(*L);ph=g.random()*6.28;half=[]
        for sg in(1,-1):
            p=p0.copy();Q=[p]
            for i in range(steps):
                n_=c.grad(F,p[None],c.c*2)[0];d=R@np.asarray(way(rest(H,p[None])),float)[0];d=nz(d-n_*(d@n_));d=nz(d+np.cross(n_,d)*wave*math.sin(ph+sg*i*.5));p=p+d*sg*ln/2/steps;p=p-c.grad(F,p[None],c.c*1.5)[0]*float(np.clip(c.at(F,p[None])[0],-.01,.01))
                if mask(rest(H,p[None]))[0]<.35:break
                j=tuple((p//gap).astype(int))
                if i>1 and any(((o-p)**2).sum()<(gap*.55)**2 for a in(-1,0,1) for b in(-1,0,1) for d_ in(-1,0,1) for o in cell.get((j[0]+a,j[1]+b,j[2]+d_),())):break
                Q.append(p)
            half.append(Q)
        Q=np.array(half[1][::-1]+half[0][1:])
        if len(Q)<5:continue
        for q in Q:cell.setdefault(tuple((q//gap).astype(int)),[]).append(q)
        S.append(Q)
    for Q in S:brush(c,Q,np.array([.5,1,1,.6])*w*g.uniform(.8,1.3),h*g.uniform(.7,1.25),sharp,0,hol,1,(.1,.1),near_,1)
    return len(S)
def gaze(c,H,look=(0,0),r=1.04,iris=.0060,drill=.0028,push=0.,hood=None):
    """the balls behind the lids the head already has: a drilled pupil with a light left standing at its upper edge, and the rim of the iris. look: degrees outward (one number: both the same way, to his left), up"""
    s=H.x[3];R=H.R;ra=.0125*s*r
    for g,e in((1,'L'),(-1,'R')):
        o=H.eye[e]+R@V(0,0,push);a_,b_=math.radians(look[0]),math.radians(look[1]);d=R@V(math.sin(a_)*math.cos(b_),math.sin(b_),math.cos(a_)*math.cos(b_));K=c.F.copy();c.ell(o,(ra,)*3,.0002);q=o+d*ra;M=np.stack(np.meshgrid(*[np.arange(n)*c.c+l for n,l in zip(c.n,c.lo)],indexing='ij'),-1) if 0 else None
        a=nz(np.cross(V(0,1,0),d));b=np.cross(d,a);rr=iris*s;th=np.linspace(0,2*math.pi,25);ring=np.array([o+(d*math.sqrt(ra*ra-rr*rr)+a*rr*math.cos(t)+b*rr*math.sin(t)) for t in th]);i0,i1=c._box(q,q,rr*1.3);sl=tuple(slice(x,y) for x,y in zip(i0,i1));g_=np.stack(np.meshgrid(*[np.arange(x,y)*c.c+l for x,y,l in zip(i0,i1,c.lo)],indexing='ij'),-1);w=g_-o;dd=np.linalg.norm(w,axis=-1);ball=np.abs(c.F[sl]-(dd-ra))<.0006;u=np.linalg.norm(np.cross(w,d),axis=-1);hl=np.linalg.norm(g_-(o+d*ra+b*.0024*s+a*.0016*s),axis=-1)
        cut=np.where(u<rr,.0011*np.exp(-((u-rr)/(.0011*s))**2)+np.clip((drill*s*1.15-u)/(.0012),0,1)*.0042*s*(hl>.0016*s),0)*ball;c.F[sl]+=cut.astype(np.float32)
    return c
