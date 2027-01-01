"""The heads of the three admirals, carved on the skulls solved in fit/headmarks.py. Every cut is drawn in the pixels of a photograph and laid on the clay through that photograph's camera.
A path always runs from the viewer's left to right (its upper side comes first) or from above downwards (its viewer's-right side comes first)."""
from headkit import *
ROOT=os.path.normpath(os.path.dirname(os.path.abspath(__file__))+'/../..');SV=json.load(open(ROOT+'/tools/fit/pier.json'))
PH=dict(jellicoe=('218','219','221','222'),beatty=('224','227','226','228'),cunningham=('231','233','234','230'))
class Carver:
    px=.0005;X0,X1,Y0,Y1=-.088,.088,1.46,1.80
    def __init__(s,h,n):
        s.h=h;s.c=h.c;s.g=.5;Z=np.load(f'{ROOT}/tools/fit/face2_{n}.npz');s.ear={str(k):p for k,p in zip(Z['ks'],Z['T'])};s.S=h.sights(SV['C'],SV['sz'],PH[n],ROOT+'/refs');s.gx=np.arange(s.X0,s.X1,s.px);s.gy=np.arange(s.Y0,s.Y1,s.px);s.U,s.V=np.meshgrid(s.gx,s.gy);s.D=np.zeros(s.U.shape);s.refresh();s.F0=s.c.F.copy();s.solid()
    def refresh(s):
        c=s.c;F=c.F;nz=c.n[2];neg=F[:,:,::-1]<0;k=nz-1-neg.argmax(2);ok=neg.any(2)&(k<nz-1);I,J=np.indices(k.shape);k1=np.minimum(k+1,nz-1);a=F[I,J,k];b=F[I,J,k1];z=(k+np.clip(-a/np.where(b-a==0,1,b-a),0,1))*c.c+c.lo[2];z=np.where(ok,z,-.1)
        s.Z=map_coordinates(z,[(s.U-c.lo[0])/c.c,(s.V-c.lo[1])/c.c],order=1,mode='nearest');gy,gx=np.gradient(gf(s.Z,2.5),s.px);s.nz=1/np.sqrt(1+gx**2+gy**2)
    def solid(s):
        """fill the pockets the resting mesh keeps behind its lips and nostrils"""
        c=s.c;X=[np.arange(c.n[a])*c.c+c.lo[a] for a in range(3)];i0,i1=np.searchsorted(X[0],[-.042,.042]);j0,j1=np.searchsorted(X[1],[1.552,1.70]);U,W=np.meshgrid(X[0][i0:i1],X[1][j0:j1],indexing='ij');g=[(W-s.Y0)/s.px,(U-s.X0)/s.px];Z=map_coordinates(s.Z,g,order=1);n=map_coordinates(gf(s.nz,1.),g,order=1);d=(X[2][None,None]-Z[...,None])*n[...,None];F=c.F[i0:i1,j0:j1];c.F[i0:i1,j0:j1]=np.where((d<0)&(d>-.035)&(Z[...,None]>.03),np.minimum(F,np.maximum(d,-.03)),F).astype(np.float32);s.refresh();return s
    def tidy(s):
        """nothing of the hair may hang on the neck"""
        c=s.c;y=np.arange(c.n[1])*c.c+c.lo[1];z=np.arange(c.n[2])*c.c+c.lo[2];w=np.clip((1.612-y)/.008,0,1)[None,:,None]*np.clip((.012-z)/.008,0,1)[None,None,:];c.F=(c.F*(1-w)+np.clip(s.F0,-.05,.05)*w).astype(np.float32);return s
    def close(s,r=.009):
        """behind, where no photograph looks, every gap between the locks is filled and the skull kept whole"""
        from scipy.ndimage import distance_transform_edt as edt
        c=s.c;b=np.pad(c.F<0,12,mode='edge');b=edt(~b)*c.c<r;f=(edt(~b)-edt(b))*c.c+r;f=gf(f[12:-12,12:-12,12:-12].astype(np.float32),.0022/c.c)+.0012;y=np.arange(c.n[1])*c.c+c.lo[1];z=np.arange(c.n[2])*c.c+c.lo[2];w=np.clip((.012-z)/.012,0,1)[None,None,:]*np.clip((y-1.60)/.02,0,1)[None,:,None];c.F=np.minimum(c.F,f+.02*(1-w)).astype(np.float32);return s
    def melt(s,k,p,r,sig):s.h.soften(s.at(k,p),np.array(r),sig);s.refresh();return s
    def xy(s,k,P):q,ok=s.S[k].hit(spline(np.array(P,float),1) if len(P)>2 else np.array(P,float));return q[ok][:,:2],ok
    def path(s,k,P):q,ok=s.S[k].hit(spline(np.array(P,float),14));q=q[ok][:,:2];return q
    def near(s,q):
        from scipy.spatial import cKDTree
        l=np.r_[0,np.cumsum(np.linalg.norm(np.diff(q,axis=0),axis=1))];u=np.arange(0,l[-1],.0006);Q=np.column_stack([np.interp(u,l,q[:,i]) for i in(0,1)]);Q=np.column_stack([gf(Q[:,i],2.,mode='nearest') for i in(0,1)]);T=np.gradient(Q,axis=0);T/=np.linalg.norm(T,axis=1,keepdims=True)+1e-9;d,i=cKDTree(Q).query(np.column_stack([s.U.ravel(),s.V.ravel()]),workers=2);r=np.column_stack([s.U.ravel(),s.V.ravel()])-Q[i];sg=T[i,0]*r[:,1]-T[i,1]*r[:,0];return (d*np.where(sg>=0,1,-1)).reshape(s.U.shape),(u[i]/max(l[-1],1e-6)).reshape(s.U.shape)
    def fold(s,k,P,a,wa,b,wb,ends=(.15,.2),soft=.0013):
        """a hard edge: metres a (over width wa) on the first side, b (over wb) on the other, meeting in a sharp line"""
        soft=max(soft,.24*min(wa,wb));d,t=s.near(s.path(k,P));e=np.clip(t/max(ends[0],1e-3),0,1)*np.clip((1-t)/max(ends[1],1e-3),0,1);e=e*e*(3-2*e);g=.5+.5*np.tanh(d/soft);s.D+=s.g*e*(g*a*np.exp(-(np.abs(d)/wa)**1.25)+(1-g)*b*np.exp(-(np.abs(d)/wb)**1.25));return s
    def crease(s,k,P,h,w,ends=(.2,.2)):
        """a cut that comes to a line at the bottom"""
        d,t=s.near(s.path(k,P));e=np.clip(t/ends[0],0,1)*np.clip((1-t)/ends[1],0,1);s.D-=s.g*h*e**.7*np.exp(-np.sqrt(d*d+.0004**2)/w*.8);return s
    def roll(s,k,P,h,w,ends=(.2,.2)):
        d,t=s.near(s.path(k,P));e=np.clip(t/ends[0],0,1)*np.clip((1-t)/ends[1],0,1);s.D+=s.g*h*e**.7*np.exp(-(d/w)**2);return s
    def bump(s,k,p,h,r,r2=None,a=0.):
        q,ok=s.S[k].hit([p])
        if not ok[0]:print('missed',k,p);return s
        q=q[0];u,v=s.U-q[0],s.V-q[1];a=math.radians(a);x=u*math.cos(a)+v*math.sin(a);y=-u*math.sin(a)+v*math.cos(a);s.D+=h*np.exp(-(x/r)**2-(y/(r2 or r))**2);return s
    def plane(s,k,P,off=0.,ramp=.006,amount=.55):
        """a facet: the skin inside the outline is brought towards the one flat plane that fits it best, with a firm edge"""
        q,ok=s.S[k].hit(np.array(P,float));q=q[ok];M=np.zeros(s.U.shape,np.uint8);cv2.fillPoly(M,[np.round(np.column_stack([(q[:,0]-s.X0)/s.px,(q[:,1]-s.Y0)/s.px])).astype(np.int32)],1);i=M>0;A=np.column_stack([s.U[i],s.V[i],np.ones(i.sum())]);w=np.linalg.lstsq(A,s.Z[i],rcond=None)[0];z=s.U*w[0]+s.V*w[1]+w[2];d=cv2.distanceTransform(1-M,cv2.DIST_L2,5)*s.px;e=np.clip(1-d/ramp,0,1);s.D+=gf(np.clip((z-s.Z)*s.nz*amount,-.003,.003)+off*.8,3.)*gf(e*e*(3-2*e),4.);return s
    def cut(s):
        """put all that was drawn since the last time on the clay"""
        c=s.c;X=[np.arange(c.n[a])*c.c+c.lo[a] for a in range(3)];i0,i1=[np.searchsorted(X[0],v) for v in(s.X0+.002,s.X1-.002)];j0,j1=[np.searchsorted(X[1],v) for v in(s.Y0+.002,s.Y1-.002)];U,V_=np.meshgrid(X[0][i0:i1],X[1][j0:j1],indexing='ij');g=[(V_-s.Y0)/s.px,(U-s.X0)/s.px];D=map_coordinates(s.D,g,order=1);Z=map_coordinates(gf(s.Z,2.),g,order=1);w=np.clip((X[2][None,None]-Z[...,None]+.030)/.010,0,1);c.F[i0:i1,j0:j1]=(c.F[i0:i1,j0:j1]-D[...,None]*w).astype(np.float32);s.D[:]=0;s.refresh();return s
    def at(s,k,p):return s.S[k].hit([p])[0][0]
    # ---- hair
    def hairmass(s,k,skin,thick,low,edge=.006,back=None):
        """hair stands over the skull outside the outline of bare skin (pixels of photograph k) and above low(z); its front edge falls in a step of width edge"""
        c=s.c;I=np.argwhere(np.abs(s.h.body)<thick+.02);P=I*c.c+c.lo;e=s.S[k].inside(skin,P,4);e=np.where(P[:,2]<.022,.03,e);e=np.minimum(e,P[:,1]-low(P[:,2]))
        for g in 'RL':      # the ears stay free of it
            a,b,o=s.ear['earT'+g],s.ear['earB'+g],s.ear['earO'+g];d=np.linalg.norm((P-(a+b)/2)[:,1:]/[abs(a[1]-b[1])*.60,.026],axis=1);e=np.where((P[:,0]*o[0]>0)&(np.abs(P[:,0])>.06),np.minimum(e,(d-1)*.02),e)
        G=np.full(tuple(c.n),-.01,np.float32);i=tuple(I.T);G[i]=np.clip(e,-.01,.03);G=gf(G,.0016/c.c);e=G[i];t=np.clip(e/edge,0,1);t=np.sin(t*np.pi/2);hi=np.clip((P[:,1]-1.655)/.07,0,1);g=c.F[i]-thick*t*(.35+.65*hi);c.F[i]=np.where(e>0,np.minimum(c.F[i],g),c.F[i]).astype(np.float32);return s
    def locks(s,k,G,n,r,lift=.0,wob=.3,seed=4,flat=.6,gn=3,gd=.30,taper=.25,jit=.25):
        """locks between guide paths G (pixels, each from root to tip): n of them, laid on the clay as the camera sees it"""
        g=np.random.default_rng(seed);R=[]
        for P in G:Q=spline(np.array(P,float),8);l=np.r_[0,np.cumsum(np.linalg.norm(np.diff(Q,axis=0),axis=1))];R.append(np.column_stack([np.interp(np.linspace(0,l[-1],12),l,Q[:,i]) for i in(0,1)]))
        R=np.array(R);B=s.c.F.copy()
        for i in range(n):
            u=(i+g.uniform(-jit,jit))/(n-1)*(len(R)-1);u=min(max(u,0),len(R)-1-1e-6);a=int(u);P=R[a]*(1-u+a)+R[a+1]*(u-a);m=g.uniform(.0,.12);P=P[int(m*12):];q,ok=s.S[k].hit(P,B)
            if ok.sum()<4:continue
            q=q[ok];j=np.flatnonzero(np.linalg.norm(np.diff(q,axis=0),axis=1)>.03);q=q[:j[0]+1] if len(j) else q
            if len(q)<4:continue
            N=s.c.grad(B,q,s.c.c*2);q=q+N*(lift+r*.25*g.uniform(-.4,1.1));strand(s.c,q,r*g.uniform(.75,1.3),.0005,flat,gn,gd,g.uniform(0,6),axis=N[len(N)//2],taper=taper)
        return s
    def backhair(s,n,r,y=(1.640,1.80),z=(-.075,.0),fall=(-.25,-1.),seed=6,lift=-.0002):
        """locks where no camera looks: the sides behind the ears and the back, combed back and down"""
        g=np.random.default_rng(seed);B=s.c.F.copy()
        for i in range(n):
            a=g.uniform(math.radians(70),math.radians(290));y0=g.uniform(*y);p=np.array([math.sin(a)*.11,y0,-.02+math.cos(a)*.13]);Q=[]
            for k in range(6):t=a+(math.pi-a)*.045*k;Q.append(s.h.lay(B,(math.sin(t)*.12,y0-.0085*k,-.02+math.cos(t)*.14),lift,ax=(0,min(y0,1.69),-.015)))
            if np.abs(s.c.at(B,np.array(Q))).max()<.006:strand(s.c,np.array(Q),r*g.uniform(.8,1.25),.0005,.55,3,.3,g.uniform(0,6))
        return s
    def sidehair(s,n,r=.0030,seed=5,front=((.028,1.778,.046),(.050,1.748,.050),(.063,1.708,.046),(.071,1.668,.036)),lift=.0002,deep=.085):
        """short hair combed back from the temples over the ears, every lock low on the skull"""
        g=np.random.default_rng(seed);B=s.c.F.copy();L=spline(np.array(front,float),8)
        for i in range(n):
            for m in(1,-1):
                p=L[int(g.uniform(0,len(L)-1))]*[m,1,1]-V(0,0,g.uniform(0,deep)*g.uniform(.1,1)**.5);Q=[]
                for k in range(6):Q.append(s.h.lay(B,(p[0]*1.4,p[1]-.0022*k-.0006*k*k,p[2]-.0085*k),lift,ax=(0,min(p[1]-.002*k,1.70),p[2]*.5-.006*k-.01)))
                Q=np.array(Q)
                if np.linalg.norm(np.diff(Q,axis=0),axis=1).max()<.02 and np.abs(s.c.at(B,Q)).max()<.004:strand(s.c,Q,r*g.uniform(.75,1.3),.0008,.5,2,.25,g.uniform(0,6),taper=.3)
        return s
    def tophair(s,n,r=.0034,seed=9,z=(.060,-.045),x=(.046,-.004),side=-1,step=.0105,lift=.0008,tuft=.0016):
        """hair combed across the crown from the parting to the other side (side -1: to his right), the front locks standing a little"""
        g=np.random.default_rng(seed);B=s.c.F.copy()
        for i in range(n):
            u=(i+g.uniform(-.5,.5))/n;zz=z[0]+(z[1]-z[0])*u;xx=g.uniform(min(x),max(x))*-side;w=g.uniform(.6,1.5);m=int(g.integers(6,10));Q=[]
            for k in range(m):Z=zz-.0012*k*w-.0006*k*k*w;X=xx+side*step*k;Q.append(s.h.lay(B,(X*1.15,1.85,Z),lift+tuft*np.exp(-((k-2)/1.6)**2)*(1-min(max(u,0),1))**2,ax=(0,1.69,Z-.012)))
            Q=np.array(Q)
            if np.linalg.norm(np.diff(Q,axis=0),axis=1).max()<.022 and np.abs(s.c.at(B,Q)).max()<.006:strand(s.c,Q,r*g.uniform(.75,1.3),.0008,.55,2,.28,g.uniform(0,6),taper=.25)
        return s
    def nostrils(s,r=.0030,deep=.0042):
        N=s.h.N
        for w in(98,327):q=N[2]*.52+N[w]*.48+V(0,.0018,.0040);s.c.cut('ell',q,(r,deep,r*1.25),.0008)
        return s
    def rake(s,k,G,n,w=.0036,d=.0016,seed=3,start=.12):
        """the modelling tool drawn through the hair along the guide paths"""
        g=np.random.default_rng(seed);R=[]
        for P in G:Q=spline(np.array(P,float),8);l=np.r_[0,np.cumsum(np.linalg.norm(np.diff(Q,axis=0),axis=1))];R.append(np.column_stack([np.interp(np.linspace(0,l[-1],22),l,Q[:,i]) for i in(0,1)]))
        R=np.array(R);B=s.c.F.copy()
        for i in range(n):
            u=min(max((i+g.uniform(-.3,.3))/(n-1),0),1-1e-6)*(len(R)-1);a=int(u);P=R[a]*(1-u+a)+R[a+1]*(u-a);P=P[int(g.uniform(0,start)*22):22-int(g.uniform(0,.3)*22)];q,ok=s.S[k].hit(P,B);q=q[ok];q=q[(q[:,1]>1.61)&(q[:,2]>-.12)]
            if len(q)<5:continue
            j=np.flatnonzero(np.linalg.norm(np.diff(q,axis=0),axis=1)>.02);q=q[:j[0]+1] if len(j) else q
            if len(q)>4:s.c.score(q,w*g.uniform(.8,1.3),d*g.uniform(.6,1.4)*(.5+.5*float(np.clip((q[:,1].mean()-1.68)/.04,0,1))),.0012,4)
        return s
    def neck(s,L,R_,r=.0075,out=.0035):
        """two cords from behind the ears to the pit of the throat, and the larynx between"""
        for P in(L,R_):
            Q=[s.h.lay(s.c.F,p,out-r,ax=(0,p[1],-.01)) for p in P];s.c.tube(Q,[r*.8,r,r*.9],.010,5)
        return s
# ---- Beatty: a broad square head, brows in one straight hard line, hooded slits of eyes, short nose, thin curled mouth, thick hair swept over from a parting on his left
def beatty(cell):
    h=Head(ROOT+'/tools/fit/face2_beatty.npz',cell,low=1.44,more={'head-age-incr':.35},eyeset=dict(wide=(-.0027,-.0014),fold=.0010,hood=.0020,bag=.0006,edge=.0018),lipset=dict(full=(-.0004,.0004),gap=.0014));h.c.tube([(0,1.40,-.022),(0,1.50,-.012),(0,1.56,-.006)],[.064,.0635,.060],.012,4,flat=.80,axis=(0,0,1))
    for g in(1,-1):h.c.ell((g*.0485,1.540,.018),(.0165,.030,.030),.016);s=Carver(h,'beatty');k='224'
    # large planes first
    s.bump(k,(562,196),-.0035,.011,.014).bump(k,(683,196),-.0035,.011,.014)
    s.plane(k,[(566,262),(592,262),(583,284),(588,304),(570,304)],-.0016).plane(k,[(655,262),(680,262),(678,304),(658,304),(662,284)],-.0016).bump(k,(576,243),.0022,.009,.006,-20).bump(k,(672,243),.0022,.009,.006,20).cut()
    # brow ridge over the sockets
    s.fold(k,[(570,211),(580,202),(594,201),(606,205),(615,211)],.0034,.0050,-.0042,.0065,(.1,.1)).fold(k,[(630,211),(638,205),(650,200),(662,199),(676,211)],.0034,.0050,-.0042,.0065,(.1,.1))
    s.bump(k,(611,214),-.0045,.0050,.0065).bump(k,(634,214),-.0045,.0050,.0065).crease(k,[(616,190),(617,204)],.0014,.0016).crease(k,[(629,190),(628,204)],.0014,.0016).cut()
    # the lids: a heavy hood, a cut slit, the pouch below
    s.fold(k,[(572,231),(580,220),(592,215),(607,217)],.0016,.0035,-.0030,.0020,(.05,.15)).fold(k,[(637,217),(650,215),(662,218),(674,231)],.0016,.0035,-.0030,.0020,(.15,.05))
    s.fold(k,[(575,234),(587,239),(600,232),(606,226)],.0016,.0028,-.0018,.0030).fold(k,[(640,227),(648,235),(660,240),(672,235)],.0016,.0028,-.0018,.0030)
    s.crease(k,[(584,246),(598,240),(608,230)],.0012,.0022).crease(k,[(638,230),(648,242),(660,247)],.0012,.0022)
    # nose: a flat ridge with square sides, cut off short below
    s.fold(k,[(617,212),(616,228),(615,243)],.0016,.0035,-.0020,.0050,(.1,.05)).fold(k,[(629,212),(630,228),(631,243)],-.0020,.0050,.0016,.0035,(.1,.05)).cut()
    s.fold(k,[(606,249),(614,246),(623,244),(632,246),(640,249)],.0012,.0030,-.0024,.0030,(.05,.05)).crease(k,[(603,240),(602,248),(606,256)],.0020,.0016).crease(k,[(643,240),(644,248),(640,256)],.0020,.0016).cut();s.nostrils()
    # cheek against lip, mouth, chin
    s.cut().melt(k,(622,284),(.030,.013,.016),.0040).melt(k,(622,303),(.024,.011,.016),.0032);s.fold(k,[(602,254),(595,263),(588,274),(584,288)],-.0024,.0085,.0024,.0110,(.25,.35),.0026).fold(k,[(644,254),(652,263),(659,274),(663,287)],.0024,.0110,-.0024,.0085,(.25,.35),.0026)
    s
    s.fold(k,[(591,287),(604,281.5),(622,278.5),(640,280.5),(653,286)],.0012,.0028,-.0038,.0024,(.08,.08)).roll(k,[(604,286),(622,284),(640,285)],.0012,.0020).crease(k,[(605,291),(622,292),(640,290)],.0018,.0034).bump(k,(589,289),-.0012,.0045).bump(k,(655,288),-.0012,.0045).roll(k,[(622,263),(622,273)],-.0010,.0026)
    s.bump(k,(622,307),.0026,.013,.0060).cut();h.c.crisp(.45,.005,.0016);s.refresh()
    skin=[(561,232),(556,205),(557,183),(562,165),(578,157),(600,155),(620,157),(640,152),(660,152),(675,163),(682,185),(682,205),(689,232),(700,420),(540,420)]
    s.hairmass(k,skin,.0085,lambda z:1.622+.25*np.clip(-z,0,.1),.011)
    G=[[(664,150),(657,136),(642,124)],[(646,153),(636,136),(618,121)],[(622,158),(615,140),(600,126),(585,125)],[(606,157),(598,145),(582,135),(566,137)],[(592,157),(580,148),(565,144),(551,151)],[(575,159),(562,156),(550,162),(541,176)],[(561,166),(552,173),(544,185),(537,200)],[(556,184),(548,193),(540,206),(536,217)],[(558,202),(551,213),(543,224),(540,232)]]
    s.rake(k,G,13,.0060,.0022,start=.05,seed=5).rake(k,G,22,.0040,.0013,start=.1)
    G=[[(668,152),(673,148),(680,147)],[(676,160),(685,159),(695,166)],[(681,172),(690,173),(700,182)],[(683,186),(693,189),(704,199)],[(683,200),(692,207),(704,216)],[(686,214),(693,222),(700,231)]]
    s.locks(k,G,20,.0038,.0,seed=7,flat=.42)
    s.rake(k,[[(672,160),(664,142),(648,124)],[(673,160),(665,142),(649,124)]],2,.0045,.0040,start=0);s.backhair(110,.0050)
    h.c.crisp(.35,.004,.0012);s.tidy().close();return h
# ---- Jellicoe: long skull nearly bald, high arched brows over wide open eyes, straight nose, the long upper lip and tight mouth of a small man, narrow jaw
def jellicoe(cell):
    h=Head(ROOT+'/tools/fit/face2_jellicoe.npz',cell,low=1.44,more={'head-age-incr':.55},eyeset=dict(wide=(.0006,.0004),fold=.0024,bag=.0012,hood=.0006,edge=.0017),lipset=dict(full=(-.0004,.0006),gap=.0014));h.c.tube([(0,1.40,-.022),(0,1.50,-.012),(0,1.56,-.006)],[.060,.0585,.055],.012,4,flat=.80,axis=(0,0,1));s=Carver(h,'jellicoe');k='218'
    s.bump(k,(576,207),-.0040,.012,.017).bump(k,(708,206),-.0025,.009,.014).bump(k,(594,292),-.0036,.011,.016).bump(k,(698,292),-.0024,.007,.016).bump(k,(592,259),.0026,.011,.007,-15).bump(k,(697,262),.0020,.008,.007)
    s.bump(k,(628,190),.0018,.009,.006).bump(k,(675,191),.0018,.009,.006).cut()
    s.fold(k,[(587,226),(598,209),(616,201),(633,203),(647,214)],.0024,.0045,-.0044,.0075,(.15,.15),.0022).fold(k,[(663,213),(673,204),(687,201),(699,209),(706,224)],.0024,.0045,-.0044,.0075,(.15,.15),.0022)
    s.bump(k,(641,224),-.0034,.0050,.0080).bump(k,(668,224),-.0032,.0045,.0080).crease(k,[(649,193),(648,205),(645,214)],.0028,.0016,(.45,.2)).crease(k,[(662,197),(664,207),(666,216)],.0020,.0016,(.45,.2)).cut()
    s.crease(k,[(599,229),(609,217),(622,212),(635,221)],.0020,.0013).crease(k,[(668,227),(679,217),(693,217),(703,229)],.0020,.0013).crease(k,[(580,231),(590,239),(602,236)],.0024,.0016)
    s.fold(k,[(600,246),(614,252),(628,249),(637,240)],.0016,.0026,-.0020,.0028).fold(k,[(671,246),(684,253),(695,253),(704,246)],.0016,.0026,-.0020,.0028).crease(k,[(606,252),(620,258),(634,252)],.0010,.0018)
    s.fold(k,[(650,222),(649,240),(647,256)],.0018,.0035,-.0022,.0060,(.1,.1)).fold(k,[(662,222),(663,240),(667,258)],-.0022,.0060,.0018,.0035,(.1,.1)).cut()
    s.fold(k,[(630,279),(638,271),(650,266),(660,266),(672,276)],.0012,.0030,-.0024,.0032,(.05,.05)).crease(k,[(628,264),(626,272),(630,282)],.0024,.0016).crease(k,[(673,262),(676,270),(673,281)],.0024,.0016).cut();s.nostrils()
    s.cut().melt(k,(650,308),(.030,.013,.016),.0040).melt(k,(651,331),(.024,.011,.016),.0032);s.fold(k,[(625,276),(617,285),(611,294),(606,303)],-.0024,.0090,.0028,.0110,(.25,.3),.0028).fold(k,[(679,276),(687,290),(693,308),(694,330)],.0028,.0110,-.0024,.0090,(.25,.35),.0028)
    s.fold(k,[(610,302),(622,304),(639,305),(655,306),(671,308),(684,310)],.0012,.0030,-.0036,.0024,(.08,.08)).roll(k,[(628,311),(652,312),(672,314)],.0010,.0018).crease(k,[(632,320),(653,323),(672,321)],.0010,.0034).bump(k,(609,302),-.0012,.0045).bump(k,(685,310),-.0012,.0045).roll(k,[(656,288),(654,301)],-.0010,.0028)
    s.crease(k,[(640,334),(653,331),(667,336)],.0016,.0020).bump(k,(638,341),.0020,.007).bump(k,(662,343),.0022,.007)
    s.cut()
    for P,d in(([(614,162),(638,167),(660,166),(684,162)],.0016),([(630,170),(654,176),(678,170)],.0026),([(638,182),(660,186),(684,181)],.0015)):s.fold(k,P,-d,.0016,.0008,.0040)
    s.cut();h.c.crisp(.45,.005,.0016);s.refresh()
    skin=[(566,240),(563,222),(570,203),(566,185),(585,158),(600,90),(680,90),(686,158),(697,180),(706,205),(709,235),(720,420),(550,420)]
    s.hairmass(k,skin,.0026,lambda z:1.628+.3*np.clip(-z,0,.1),.022)
    s.tophair(70,r=.0032,z=(.082,-.040),x=(.050,-.040),lift=.0004,tuft=.0012).sidehair(80,.0032,lift=.0002,front=((.046,1.728,.066),(.058,1.708,.076),(.068,1.682,.066),(.074,1.652,.044)),deep=.10);s.backhair(150,.0036)
    h.c.crisp(.35,.004,.0012);s.tidy().close();c=h.c
    # a pinhole left in the right cheek by the resting mesh, and the hollow behind it
    for q in((-.0442,1.5765,.1236),(-.0430,1.5768,.1232),(-.0442,1.5765,.1170)):c.ell(V(*q),(.0042,.0042,.0042),.0015)
    from scipy.ndimage import binary_fill_holes
    w=binary_fill_holes(c.F<0)&(c.F>=0);c.F[w]=-.002;return h
# ---- Cunningham: round skull cropped close, bushy brows, pouched eyes, strong nose, the deep folds and the mouth drawn down, thick chin, big ears; the clay marks left in the bronze
def cunningham(cell):
    h=Head(ROOT+'/tools/fit/face2_cunningham.npz',cell,low=1.44,more={'head-age-incr':.7},eyeset=dict(wide=(-.0018,-.0010),fold=.0007,hood=.0022,bag=.0010,edge=.0017),lipset=dict(full=(-.0006,.0006),gap=.0014));h.c.tube([(0,1.40,-.022),(0,1.50,-.012),(0,1.56,-.006)],[.067,.066,.062],.012,4,flat=.80,axis=(0,0,1));s=Carver(h,'cunningham');k='233';f='231'
    s.bump(k,(563,258),-.0045,.013,.018).bump(k,(768,252),-.0030,.009,.016).plane(k,[(590,352),(614,356),(610,400),(606,425),(578,410)],-.0018).plane(f,[(700,262),(726,256),(724,318),(706,318)],-.0018).bump(k,(604,338),.0030,.012,.009,-15).bump(k,(757,338),.0026,.009,.010).cut()
    s.fold(f,[(560,185),(574,177),(594,174),(614,177),(630,185)],.0048,.0062,-.0026,.0055,(.1,.2)).fold(f,[(664,185),(680,176),(699,173),(716,177),(727,185)],.0048,.0062,-.0026,.0055,(.2,.1)).roll(f,[(562,168),(584,161),(608,163),(630,175)],.0032,.0064,(.1,.1)).roll(f,[(664,175),(686,162),(708,160),(726,168)],.0032,.0064,(.1,.1)).cut()
    s.bump(k,(606,272),.0026,.011,.006,-40).bump(k,(753,266),.0026,.009,.006,50).bump(k,(657,276),-.0024,.0045,.0060).bump(k,(702,282),-.0026,.0045,.0065).crease(k,[(665,218),(668,240),(667,262)],.0020,.0022,(.5,.2)).crease(k,[(694,222),(691,242),(692,262)],.0020,.0022,(.5,.2)).roll(k,[(680,224),(680,262)],.0012,.0035).crease(k,[(585,258),(584,278),(590,300),(604,298)],.0022,.0020).cut()
    s.cut()
    s.fold(k,[(606,303),(622,311),(640,309),(655,297)],.0020,.0028,-.0020,.0028).fold(k,[(610,314),(628,324),(648,314)],.0014,.0030,-.0018,.0035).fold(k,[(710,306),(724,316),(740,320),(756,312)],.0020,.0028,-.0020,.0030).fold(k,[(718,322),(736,334),(754,328)],.0014,.0030,-.0018,.0035)
    s.fold(k,[(671,268),(668,290),(664,318)],.0018,.0040,-.0026,.0070,(.1,.1)).fold(k,[(692,268),(697,290),(704,320)],-.0026,.0070,.0018,.0040,(.1,.1)).bump(k,(688,318),.0032,.0078).bump(k,(660,331),.0022,.0052).bump(k,(704,330),.0022,.0052).cut()
    s.fold(k,[(655,340),(668,331),(688,332),(708,338)],.0012,.0030,-.0022,.0032,(.05,.05)).crease(k,[(655,318),(649,328),(654,345)],.0032,.0018).crease(k,[(709,312),(714,324),(710,340)],.0032,.0018).cut();s.nostrils(.0034)
    s.cut().melt(k,(672,390),(.034,.015,.018),.0042).melt(k,(672,428),(.027,.013,.018),.0034);s.fold(k,[(646,328),(636,344),(623,359),(615,381),(617,412)],-.0022,.0085,.0030,.0125,(.3,.35),.0032).fold(k,[(717,330),(732,347),(744,366),(748,395)],.0030,.0125,-.0022,.0085,(.3,.35),.0032).fold(k,[(736,402),(745,418),(741,440)],.0010,.0050,-.0008,.0040,(.35,.5)).fold(k,[(618,408),(612,424),(618,444)],-.0008,.0040,.0010,.0050,(.35,.5))
    s.fold(f,[(583,308),(600,301),(626,298),(647,301),(668,298),(688,302),(702,310)],.0016,.0030,-.0040,.0026,(.06,.06)).roll(f,[(596,290),(624,284),(645,287),(668,284),(692,290)],.0012,.0060).crease(f,[(604,327),(628,321),(648,319),(672,321),(694,327)],.0026,.0040).roll(f,[(606,343),(645,338),(690,343)],.0030,.0062).bump(k,(622,402),-.0014,.0050).bump(k,(729,406),-.0014,.0050).fold(k,[(676,355),(674,376)],.0010,.0025,-.0014,.0020)
    s.bump(k,(656,436),.0050,.012,.010).bump(k,(700,436),.0036,.011).bump(k,(608,440),.0024,.010).cut()
    for P,d in(([(572,128),(600,124),(640,113),(680,116),(708,126)],.0024),([(578,112),(618,103),(652,103),(694,109)],.0020),([(584,140),(606,134),(626,136)],.0014),([(662,134),(686,132),(708,140)],.0014)):s.fold(f,P,-d,.0016,.0012,.0045)
    # old skin: the cheek bag, lines fanning from the eye, the long crease before the ear, slack jaw
    s.fold(f,[(560,222),(578,231),(598,228),(612,218)],.0014,.0040,-.0016,.0045,(.3,.3)).fold(f,[(676,218),(690,229),(708,231),(724,222)],.0014,.0040,-.0016,.0045,(.3,.3))
    for P,d in(([(552,196),(543,192),(536,184)],.0012),([(553,202),(543,203),(534,201)],.0012),([(555,209),(546,214),(538,217)],.0010),([(727,196),(735,192),(741,185)],.0012),([(727,203),(736,204),(742,202)],.0010)):s.crease(f,P,d,.0016)
    s.crease(f,[(528,205),(527,235),(533,265)],.0014,.0030).crease(f,[(572,262),(560,285),(556,310),(562,332)],.0016,.0040).crease(f,[(716,262),(726,285),(728,310),(722,330)],.0016,.0040).bump(f,(553,338),.0022,.009,.011).bump(f,(725,336),.0020,.008,.011)
    s.cut();h.c.crisp(.45,.005,.0018);s.refresh()
    skin=[(548,300),(552,280),(545,250),(556,222),(585,196),(620,178),(640,120),(700,120),(724,186),(752,210),(767,240),(772,290),(800,560),(520,560)]
    s.hairmass(k,skin,.0014,lambda z:1.620+.3*np.clip(-z,0,.1),.030)
    s.sidehair(110,.0036,lift=-.0004,front=((.034,1.735,.098),(.054,1.712,.092),(.067,1.690,.074),(.074,1.655,.048)),deep=.11)
    s.tophair(95,r=.0036,z=(.113,-.035),x=(.050,.000),lift=.0012,tuft=.0024)
    s.rake(f,[[(500,84),(490,104),(486,130)],[(518,82),(506,106),(500,138)],[(536,74),(520,100),(510,132)]],7,.0036,.0012).rake(f,[[(706,70),(724,92),(732,120),(736,150)],[(722,70),(736,92),(742,118),(744,146)]],6,.0036,.0012);s.backhair(150,.0038)
    c=h.c;g=np.random.default_rng(11);n=gf(g.standard_normal(tuple(c.n)).astype(np.float32),[.0036/c.c,.0019/c.c,.0036/c.c]);n=n/n.std()*.00036;c.F=(c.F+n*np.clip(1-np.abs(c.F)/.01,0,1)).astype(np.float32);c.crisp(.35,.004,.0012);s.tidy().close();return h
