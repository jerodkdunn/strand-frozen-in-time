"""Devonshire House: the carving. Window frieze (mask under a strap, acanthus bursts), keystone mask of the low storey, cartouche panel between its windows,
the pediment crest of the second floor, the crowned cartouche over the Mayfair Place arches, and the winged beast on the side of the porch."""
import sys,os,math
from clay import *
V=lambda *a:np.array(a,float)
pi=math.pi
def scroll(c,p,R,r,s=1,a0=pi/2,turn=1.6,z=0,k=.006,n=24,shrink=.84,end=None):
    """a strap rolled up: starts at angle a0 on radius R and winds in"""
    P=[]
    for i in range(n+1):t=i/n;a=a0+s*t*turn*2*pi;q=R*(1-shrink*t);P.append(V(p[0]+math.cos(a)*q,p[1]+math.sin(a)*q,p[2]+z*t))
    c.tube(P,[r*(1-.35*i/n) for i in range(n+1)],k,2);c.ell(V(p[0],p[1],p[2]+z),(r*1.25,)*3,k)
def leaf(c,p,a,L,W,z=.05,lob=4,k=.006,bend=0.,rise=.5,tip=.4):
    """one acanthus leaf lying on the ground plane: p root, a direction, lobes fingered and hollowed along a beaded rib"""
    d=V(math.cos(a),math.sin(a),0);e=V(-d[1],d[0],0);f=lambda t:V(*p)+d*L*t+e*bend*t*t+V(0,0,z*math.sin(pi*(.15+.75*t)))
    for s in(-1,1):
        for j in range(lob):
            t=(j+.25)/lob*.92;w=W*math.sin(pi*min(.93,.28+.62*t))*1.0;b=f(t);q=b+e*s*w*.62+d*L*.10;o=b+e*s*w+d*L*(.20-.04*j)
            c.tube([b,q+V(0,0,z*.25),o+V(0,0,-z*.25)],[W*.16,W*.20,W*.085],k,4,flat=.6,axis=(0,0,1))
            c.tube([b+V(0,0,z*.45),q+V(0,0,z*.72)],[W*.045,W*.03],k*.5,3,sub=True)
    c.tube([f(t)+V(0,0,.25*z) for t in np.linspace(0,1,7)],[W*.11,W*.10,W*.095,W*.09,W*.085,W*.10,W*.07],k,3)
    for t in np.linspace(.12,.85,5):c.ell(f(t)+V(0,0,.25*z+W*.10),(W*.085,)*3,.002)
def face(c,H,s=1.,hair=True,grin=True):
    """a small classical mask; s = half height of the face / .1"""
    q=lambda x,y,z:H+V(x,y,z)*s
    c.ell(q(0,0,.0),(.075*s,.105*s,.08*s),.012*s);c.ell(q(0,-.055,.025),(.055*s,.05*s,.055*s),.015*s)
    c.tube([q(0,.04,.078),q(0,-.018,.100)],[.011*s,.018*s],.007*s,3);c.ell(q(0,-.022,.096),(.024*s,.012*s,.014*s),.005*s)
    for m in(-1,1):
        c.tube([q(m*.012,.046,.076),q(m*.038,.054,.070),q(m*.062,.038,.044)],[.009*s,.012*s,.008*s],.005*s,3)
        c.ell(q(m*.032,.026,.070),(.020*s,.012*s,.016*s),.003*s,sub=True);c.ell(q(m*.032,.025,.058),(.016*s,.011*s,.014*s),.001)
        c.ell(q(m*.042,-.018,.054),(.024*s,.025*s,.022*s),.012*s)
    c.ell(q(0,-.056,.080),(.030*s,.0075*s,.02*s),.002,sub=True);c.ell(q(0,-.070,.074),(.022*s,.008*s,.012*s),.004*s);c.ell(q(0,-.088,.064),(.022*s,.016*s,.018*s),.008*s)
    if hair:
        for i in range(11):
            a=pi*(-.12+1.24*i/10);b=q(math.cos(a)*.078,.02+math.sin(a)*.092,.015);o=q(math.cos(a)*.115,.02+math.sin(a)*.125,.0)
            c.tube([b,(b+o)/2+V(0,0,.018*s),o],[.017*s,.02*s,.012*s],.004*s,3);c.ell(o+V(0,0,.008*s),(.018*s,)*3,.003*s)
def relief(c,x0,x1,y0,y1,nx,ny,ao,sig=.018,open_=False):
    """a shallow panel: one even net laid over the carving, its points lifted to the surface; the fine cutting goes into the height map"""
    from scipy.ndimage import gaussian_filter
    F=c.F;n=F.shape[2];Z=np.arange(n)*c.c+c.lo[2];I=(F<0)[:,:,::-1];k=n-1-I.argmax(2);z=np.where(I.any(2),Z[k],0.);z=np.maximum(z,0.);z=gaussian_filter(z,sig/c.c,truncate=2)
    X=np.linspace(x0,x1,nx+1);Y=np.linspace(y0,y1,ny+1);V_=[];T=[]
    for j,y in enumerate(Y):
        for i,x in enumerate(X):a=min(F.shape[0]-1,max(0,int(round((x-c.lo[0])/c.c))));b=min(F.shape[1]-1,max(0,int(round((y-c.lo[1])/c.c))));V_.append((x,y,z[a,b]))
    for j in range(ny):
        for i in range(nx):
            a=j*(nx+1)+i;b=a+1;d=a+nx+1;e=d+1
            if open_ and max(V_[q][2] for q in(a,b,d,e))<.012:continue
            za,zb,zd,ze=(V_[q][2] for q in(a,b,d,e));T+=[(a,b,e),(a,e,d)] if abs(za-ze)<abs(zb-zd) else [(a,b,d),(b,e,d)]
    V_,T=np.array(V_),np.array(T);u,i=np.unique(T,return_inverse=True);return c.mesh(len(T),ao,given=(V_[u],i.reshape(-1,3)))
W,H=2.84,.80
def frieze(nx=26,ny=8):
    c=Clay((-W/2-.02,-.01,-.06),(W/2+.02,H+.01,.24),.0058,.01);c.ell((0,H/2,-.055),(W/2,H/2,.06),0,box=.004)
    c.ell((0,.03,.0),(W/2,.032,.045),0,box=.008)                         # fillet at the foot
    M=V(0,.40,.035);face(c,M,1.38)
    for s in(-1,1):
        # the strap over the mask, its ends curled down
        c.tube([V(0,.735,.02),V(s*.22,.735,.03),V(s*.36,.725,.035),V(s*.42,.68,.04),V(s*.395,.635,.04),V(s*.36,.655,.035)],[.016,.018,.02,.024,.022,.02],.004,4)
        for a,L in((-.15,.30),(-.45,.27),(.18,.24),(-.8,.2)):leaf(c,(s*.13,.28,.0),a if s>0 else pi-a,L,.055,.03,3,.005)
        # two bursts of acanthus, root inward, spreading up and down, with a beaded stalk, and a rolled end between them
        for x,k in((.72,1.0),(1.18,.86)):
            c.tube([V(s*(x-.2*k),.14,.02),V(s*(x-.16*k),.3,.045),V(s*(x-.03*k),.42,.05),V(s*(x+.05*k),.58,.045)],[.02,.03,.032,.02],.006,4)
            for a,L,w in((1.15,.38,.13),(.55,.34,.13),(-.05,.32,.12),(1.75,.34,.12),(2.4,.27,.11),(-.65,.30,.11),(3.1,.22,.09)):
                leaf(c,(s*(x-.06*k),.33,.01),a if s>0 else pi-a,L*k,w*k,.055,4,.005)
            for t in np.linspace(0,1,7):c.ell((s*(x-.05*k+.10*k*t),.27+.34*k*t,.10-.02*t),(.021*(1-.35*t),)*3,.002)
            scroll(c,(s*(x-.26*k),.62,.03),.075*k,.019,s,-pi/2,1.35)
        scroll(c,(s*1.0,.17,.03),.07,.018,-s,pi/2,1.35);scroll(c,(s*1.33,.60,.03),.07,.018,-s,-pi/2,1.35)
    c.crisp(1.1,.014,.008);return relief(c,-W/2+.01,W/2-.01,.0,H-.004,nx,ny,.12)
def mask():
    """keystone of the low storey: a console with a head on it, curls of strap to both sides"""
    c=Clay((-.62,-.06,-.05),(.62,1.06,.46),.0075,.015)
    c.tube([V(0,.06,.03),V(0,.5,.06),V(0,.98,.10)],[.11,.13,.17],.01,3,flat=.55,axis=(0,0,1));c.ell((0,1.0,.10),(.27,.045,.19),.004,box=.01)
    c.ell((0,.52,.10),(.17,.26,.16),.03);face(c,V(0,.56,.17),1.75)
    for s in(-1,1):
        c.tube([V(s*.13,.86,.12),V(s*.21,.66,.15),V(s*.20,.46,.14),V(s*.15,.33,.16)],[.05,.055,.05,.03],.01,4,gn=5,gd=.3)
        c.tube([V(s*.15,.90,.03),V(s*.33,.86,.04),V(s*.48,.74,.04),V(s*.53,.62,.035)],[.05,.05,.045,.03],.008,4,flat=.7,axis=(0,0,1));scroll(c,(s*.47,.60,.03),.085,.024,-s,0 if s>0 else pi,1.3)
        leaf(c,(s*.22,.70,.01),-pi/2+s*.55,.30,.085,.04,4,.006)
    leaf(c,(0,.34,.07),-pi/2,.32,.14,.06,4,.006);c.crisp(1.0,.018,.008);return relief(c,-.6,.6,-.02,1.05,12,12,.16,.012,True)
def panel():
    """low relief between the windows on Piccadilly: an oval shield in strapwork, a lion mask over it, swags"""
    c=Clay((-.66,-.02,-.05),(.66,1.78,.28),.0072,.012)
    c.ell((0,.78,.0),(.30,.42,.10),.01);c.tube([V(math.cos(a)*.335,.78+math.sin(a)*.455,.045) for a in np.linspace(0,2*pi,21)],[.034]*21,.006,2)
    face(c,V(0,1.40,.055),1.25)
    for s in(-1,1):
        scroll(c,(s*.37,1.24,.03),.13,.034,s,pi/2 if s>0 else pi/2,1.45);scroll(c,(s*.43,.37,.03),.13,.034,-s,pi/2,1.45)
        c.tube([V(s*.50,1.20,.03),V(s*.56,.98,.04),V(s*.49,.76,.035),V(s*.55,.5,.03)],[.03,.045,.04,.03],.008,4,flat=.7,axis=(0,0,1))
        c.tube([V(s*.10,1.60,.03),V(s*.30,1.55,.05),V(s*.46,1.46,.04),V(s*.53,1.30,.03)],[.03,.045,.045,.03],.008,4,gn=5,gd=.3)
        for a,L in((-.5,.3),(-1.1,.3)):leaf(c,(s*.10,.24,.0),a if s>0 else pi-a,L,.08,.04,3,.006)
        for i in range(6):t=i/5;c.ell((s*(.12+.34*t),.16-.05*math.sin(pi*t)+.02,.04),(.05,.045,.045),.006)
    leaf(c,(0,1.53,.02),pi/2,.20,.12,.05,3,.006);leaf(c,(0,.30,.03),-pi/2,.24,.12,.05,4,.006);c.crisp(1.1,.016,.008);return relief(c,-.65,.65,0,1.76,18,26,.14,.012,True)
def crest():
    """over the second-floor windows: a broken segmental pediment, and a shell with a head on scrolls between its halves"""
    c=Clay((-1.66,-.02,-.05),(1.66,2.3,.52),.0125,.02)
    c.ell((0,.07,.10),(1.48,.07,.20),.004,box=.012);c.ell((0,.17,.15),(1.56,.05,.29),.004,box=.012);c.ell((0,.30,.03),(1.38,.16,.10),.004,box=.01)
    for s in(-1,1):
        A=np.linspace(.0,1,14);P=lambda o,z:[V(s*(1.50-1.12*t),.26+o+.62*math.sin(t*pi*.5)**.9,z) for t in A]
        c.tube(P(0,.16),[.075]*14,.006,2);c.tube(P(.085,.25),[.07]*14,.006,2);c.tube(P(.045,.06),[.10]*14,.006,2)
        scroll(c,(s*.47,.72,.22),.19,.06,s,pi/2,1.5,z=.05,k=.008);leaf(c,(s*.50,.42,.08),0.05 if s>0 else pi-.05,.75,.17,.09,5,.01)
        c.tube([V(s*.18,.5,.12),V(s*.36,.95,.16),V(s*.34,1.3,.14),V(s*.22,1.5,.14)],[.08,.10,.08,.05],.012,4,flat=.7,axis=(0,0,1))
    c.ell((0,.86,.10),(.28,.46,.16),.03);face(c,V(0,1.16,.20),1.9)
    for i in range(9):a=pi*(.04+.92*i/8);p=V(0,1.36,.06);o=p+V(math.cos(a)*.40,math.sin(a)*.58,.05);c.tube([p,(p+o)/2+V(0,0,.07),o],[.05,.07,.085],.008,4)
    leaf(c,(0,.98,.16),-pi/2,.55,.20,.10,5,.01);c.crisp(1.0,.028,.012);return relief(c,-1.64,1.64,0,2.1,42,26,.3,.014,True)
def shield():
    """the crowned cartouche standing on the arch: a swelling oval in a beaded rim, strapwork rolled back at the sides, a mask and a crown on top; worked behind as well"""
    c=Clay((-.98,-.02,-.62),(.98,2.84,.70),.0135,.03);B=V(0,1.02,.06)
    c.ell((0,.95,-.10),(.66,.98,.30),.05);c.ell((0,.12,-.05),(.70,.14,.34),.02,box=.03)
    c.ell(B+V(0,0,.10),(.46,.66,.32),.02)
    c.tube([B+V(math.cos(a)*.51,math.sin(a)*.72,.10-.06*abs(math.cos(a))) for a in np.linspace(0,2*pi,25)],[.055]*25,.008,2)
    for a in np.linspace(0,2*pi,34)[:-1]:c.ell(B+V(math.cos(a)*.51,math.sin(a)*.72,.155-.06*abs(math.cos(a))),(.026,)*3,.003)
    for s in(-1,1):
        P=[V(s*.30,2.02,.16),V(s*.56,1.86,.20),V(s*.72,1.52,.10),V(s*.75,1.10,.02),V(s*.74,.66,.04),V(s*.66,.34,.10)]
        c.tube(P,[.10,.13,.15,.14,.13,.11],.02,5,flat=.75,axis=(1,0,.4));c.tube([p+V(s*.05,0,.09) for p in P],[.03,.045,.05,.05,.045,.03],.008,5)
        scroll(c,(s*.40,1.86,.24),.20,.055,s,pi/2,1.5,z=.06,k=.01);scroll(c,(s*.60,.26,.14),.19,.055,-s,pi/2,1.5,z=.06,k=.01)
        for y,r in((1.48,.085),(1.18,.075),(.88,.08),(.60,.075)):c.ell((s*.80,y,.06),(.06,r,.10),.02);c.tube([V(s*.68,y+.09,.14),V(s*.82,y,.16),V(s*.70,y-.09,.12)],[.03,.045,.03],.01,3)
        leaf(c,(s*.06,.30,.28),-.25 if s>0 else pi+.25,.50,.15,.10,4,.012);c.tube([V(s*.20,2.08,.10),V(s*.27,1.90,.26),V(s*.24,1.70,.34)],[.07,.075,.04],.012,4,gn=5,gd=.3)
        scroll(c,(s*.45,1.5,-.36),.26,.07,-s,pi/2,1.4,k=.012)
    c.ell((0,2.00,.05),(.30,.26,.26),.03);face(c,V(0,1.96,.25),1.85);leaf(c,(0,1.72,.36),-pi/2,.32,.14,.07,4,.01)
    # crown: band, jewels, and low leaves
    c.ell((0,2.36,.06),(.36,.11,.33),.01,box=.02);R=[V(math.cos(a)*.35,0,.06+math.sin(a)*.32) for a in np.linspace(0,2*pi,17)]
    c.ell((0,2.36,.06),(.31,.20,.28),.02)
    for h,r in((2.26,.035),(2.46,.035)):c.tube([p+V(0,h,0) for p in R],[r]*17,.006,2)
    for i,p in enumerate(R[:-1]):
        c.ell(p+V(0,2.36,0),(.045,.05,.045),.004);c.tube([p+V(0,2.46,0),p*V(1.10,1,1.05)+V(0,2.56,0),p*V(1.14,1,1.08)+V(0,2.64,0)],[.05,.055,.03] if i%2==0 else [.03,.03,.035],.006,3)
    c.ell((0,2.52,.06),(.27,.17,.24),.02);c.ell((0,2.72,.06),(.08,.09,.08),.01);c.crisp(1.0,.03,.012);c.floor(0);return c.mesh(9000,.3)
def beast():
    """winged lion striding, over a running scroll: the panel on the side of the porch"""
    c=Clay((-.82,-.02,-.05),(.82,1.62,.24),.0075,.014);c.ell((0,.80,-.045),(.80,.80,.05),0,box=.004)
    for i in range(6):x=-.66+i*.265;scroll(c,(x,.17,.02),.085,.020,1,pi,1.4);c.tube([V(x-.085,.17,.02),V(x-.10,.09,.02),V(x-.02,.05,.02),V(x+.13,.06,.02),V(x+.18,.17,.02)],[.02]*5,.004,4)
    c.ell((0,.31,.0),(.80,.018,.045),0,box=.006);c.ell((0,1.55,.0),(.80,.02,.045),0,box=.006)
    Y=.42
    c.tube([V(-.42,Y+.40,.05),V(-.1,Y+.38,.06),V(.20,Y+.46,.08)],[.13,.115,.15],.03,5,flat=.7,axis=(0,0,1))                       # trunk, chest
    c.tube([V(.22,Y+.50,.09),V(.34,Y+.72,.10)],[.14,.12],.03,4,flat=.75,axis=(0,0,1));face(c,V(.42,Y+.80,.09),1.15,False)           # neck and head
    for i in range(12):a=pi*(.35+1.15*i/11);p=V(.38,Y+.76,.07);o=p+V(math.cos(a)*.22,math.sin(a)*.26,.02);c.tube([p+(o-p)*.45,o],[.045,.03],.006,3);c.ell(o,(.035,)*3,.006)
    for P,r in(([(.24,.42,.09),(.42,.34,.1),(.56,.20,.08),(.66,.22,.08)],[.085,.07,.045,.05]),([(.14,.40,.05),(.16,.20,.05),(.10,.03,.05),(.18,.01,.06)],[.08,.06,.04,.05]),([(-.42,.42,.07),(-.50,.24,.09),(-.40,.12,.07),(-.44,.02,.06),(-.35,.01,.07)],[.115,.085,.05,.042,.05]),([(-.34,.36,.03),(-.26,.20,.04),(-.22,.03,.04),(-.13,.01,.05)],[.09,.06,.04,.045])):
        c.tube([V(x,Y+y,z) for x,y,z in P],r,.015,5)
    c.tube([V(-.50,Y+.44,.04),V(-.66,Y+.52,.04),V(-.68,Y+.74,.04),V(-.58,Y+.84,.05)],[.04,.032,.03,.05],.01,5)                       # tail
    for j,(n,L,w) in enumerate(((8,.58,.040),(7,.38,.036),(5,.22,.034))):
        for i in range(n):a=pi*(.50+.40*i/(n-1));b=V(.08-.03*i,Y+.50,.08+.02*j);d=V(math.cos(a),math.sin(a),0);c.tube([b,b+d*L*.6+V(0,.02,.02),b+d*L],[w*.8,w,w*.5],.004,4,flat=.6,axis=(0,0,1))
    c.crisp(1.1,.016,.008);return relief(c,-.79,.79,.01,1.59,26,26,.14)
def arch():
    """faces of the worm-eaten stones round an arch of the porch: outlines from devarch.json (written by the builder), pitted with a wandering pattern inside a smooth margin"""
    import json;from scipy.ndimage import gaussian_filter,zoom;from matplotlib.path import Path
    J=json.load(open(os.path.dirname(os.path.abspath(__file__))+'/devarch.json'));P=np.array([q for b in J for q in b['p']]);h=.0095;c=Clay((P[:,0].min()-.03,P[:,1].min()-.03,.02),(P[:,0].max()+.03,P[:,1].max()+.03,.25),h)
    nx,ny,nz=c.n;X=np.arange(nx)*h+c.lo[0];Y=np.arange(ny)*h+c.lo[1];Z=np.arange(nz)*h+c.lo[2];G=np.stack(np.meshgrid(X,Y,indexing='ij'),-1).reshape(-1,2)
    r=np.random.default_rng(5);N=gaussian_filter(r.standard_normal((nx,ny)),1.45)-gaussian_filter(r.standard_normal((nx,ny)),1.45)*.0;N=N-gaussian_filter(N,3.2);N/=N.std();pit=np.clip((-.05-N)/.3,0,1)
    top=np.zeros((nx,ny));V_=[];T=[]
    for b in J:
        q=np.array(b['p']);a=.5*np.sum(q[:,0]*np.roll(q[:,1],-1)-np.roll(q[:,0],-1)*q[:,1]);I=Path(q).contains_points(G).reshape(nx,ny)
        from scipy.ndimage import distance_transform_edt as edt
        e=edt(np.pad(I,1))[1:-1,1:-1]*h;edge=np.clip((e-.028)/.012,0,1);z=b['d']-.03*pit*edge;top=np.where(I,z,top);n=len(V_);V_+=[(x,y,b['d']) for x,y in q]
        for t in b['t']:
            t=list(t);A=q[t];u=A[1]-A[0];w=A[2]-A[0];area=u[0]*w[1]-u[1]*w[0];T.append([n+i for i in(t if area>0 else t[::-1])])
    top=gaussian_filter(top,.2);c.F=(Z[None,None,:]-top[:,:,None]).astype(np.float32);return c.mesh(len(T),.06,given=(np.array(V_),np.array(T)))
if __name__=='__main__':
    F=dict(frieze=frieze,friezl=lambda:frieze(12,4),mask=mask,panel=panel,crest=crest,shield=shield,beast=beast,arch=arch)
    for k in(sys.argv[1:] or F):
        m=F[k]();m['a']=.5+.5*m['a']**.8;save('dev'+k,m,os.path.dirname(os.path.abspath(__file__))+'/../../mesh',.05 if k not in('shield',) else .02)
