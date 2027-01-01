"""Methodist Central Hall: the carving that repeats round the building. Every piece hangs on a wall at z=0 and stands forward in +z.
mchlion bracket head over each column; mchcloth hung tablet between the capitals; mchshield oval shield with helmet and trophy of arms;
mchconsole lion with tablet at the attic corners; mchurn bronze urn with flags and dolphins; mchbow two flying figures with a garland over the entrance;
mchsill draped cloth with laurel wreath and sea-horses; mchtable looped cloth round the tablets of the drum; mchshell shell and festoons of the dome.
python3 mch.py outdir [names]"""
from clay import *
V=lambda *a:np.array(a,float);TAU=2*math.pi
def front(c,z=-.02):g=np.arange(c.n[2])*c.c+c.lo[2];c.F=np.maximum(c.F,(z-g)[None,None,:]).astype(np.float32)
def done(c,tris,a=1.3,s=.022,l=.012,z=-.02,ao=.2):front(c,z);c.crisp(a,s,l);return c.mesh(tris,ao,keep=lambda p:p[:,2]>z+.012)
def leaf(c,a,b,w,z=.06,lift=.05,k=.006,droop=.5):
    """a pointed leaf from a to b (x,y), hollow along its rib"""
    a=V(*a);b=V(*b);d=b-a;L=np.linalg.norm(d);d/=L;n=V(-d[1],d[0]);P=np.zeros((9,12,3));
    for i,u in enumerate(np.linspace(-1,1,9)):
        for j,v in enumerate(np.linspace(0,1,12)):
            W=w*(math.sin(math.pi*min(1,v*.92+.08))**.7)*(1-.16*abs(math.sin(v*9)));q=a+d*L*v+n*u*W;P[i,j]=(q[0],q[1],z+lift*math.sin(v*math.pi*.8)*(1+.0*u)+.28*w*abs(u)-droop*lift*v*v)
    c.sheet(P,.35*w*.35+.008,k)
def lionhead(c,o,k=1.,jaw=.3,mane=1):
    """lion mask looking out of the wall; o is the middle of the brow, k the half width of the skull in units of .2"""
    o=V(*o);E=lambda p,r,q=.01,**s:c.ell(o+V(*p)*k,V(*r)*k,q*k,**s);T=lambda P,r,q=.01,n=4,**s:c.tube([o+V(*p)*k for p in P],np.array(r,float)*k if np.ndim(r) else r*k,q*k,n,**s);X=lambda p,r,q=.008,**s:c.cut('ell',o+V(*p)*k,V(*r)*k,q*k,**s)
    E((0,-.02,.08),(.17,.19,.17),.02);T([(0,.06,.20),(0,-.06,.30),(0,-.12,.335)],[.065,.055,.055],.03);E((0,-.10,.34),(.055,.032,.026),.006)
    for g in(-1,1):
        E((g*.055,-.15,.29),(.062,.046,.06),.01);T([(g*.03,.055,.24),(g*.085,.085,.225),(g*.14,.05,.17)],[.020,.030,.016],.012);X((g*.08,.018,.255),(.036,.022,.03));E((g*.078,.014,.225),(.024,.020,.022),.002);E((g*.13,-.07,.16),(.055,.07,.07),.02);E((g*.17,.12,.09),(.045,.05,.035),.012);X((g*.17,.115,.125),(.022,.028,.02))
        E((g*.035,-.205,.27),(.012,.030,.014),.002)
    E((0,-.20-jaw*.12,.20),(.085,.035,.10),.015);X((0,-.205,.26),(.075,.022+jaw*.05,.09))
    if mane:
        r=np.random.default_rng(3)
        for ring,(rad,n,z,L) in enumerate(((.185,15,.12,.13),(.235,18,.07,.16),(.27,19,.02,.17))):
            for i in range(n):
                a=TAU*(i+.5*(ring%2))/n;d=V(math.sin(a),math.cos(a),0)
                if math.cos(a)<-.93:continue
                t=V(d[1],-d[0],0)*(1 if a<math.pi else -1);T([d*rad*.8+V(0,-.02,z+.05),d*(rad+L*.35)+t*.03+V(0,-.02,z+.07),d*(rad+L*.7)+t*.08+V(0,-.05,z+.0)],[.030,.040,.006],.006,4,gn=3,gd=.3,gp=i)
def spiral(x,y,R,z,g=1,t=1.5,n=24,a0=math.pi/2):return [(x+g*R*(1-.85*i/n)*math.cos(a0-TAU*t*i/n),y+R*(1-.85*i/n)*math.sin(a0-TAU*t*i/n),z+.05*i/n) for i in range(n+1)]
def lion(tris=3000,cell=.0085):
    """bracket: scrolled block .66 wide, 1.16 high, the mask on its face"""
    c=Clay((-.42,-.03,-.05),(.42,1.22,.52),cell,.01);c.ell((0,.60,0),(.27,.56,.10),.01,box=.01);c.ell((0,1.09,.05),(.36,.05,.20),.01,box=.01);c.ell((0,.05,.0),(.20,.05,.14),.01,box=.01)
    for g in(-1,1):
        P=[(g*.25,.95,.08),(g*.27,.60,.10),(g*.19,.30,.13)]+[tuple(V(*p)) for p in spiral(g*.10,.14,.095,.13,g,1.3,18,.3)];c.tube(P,np.linspace(.050,.026,len(P)),.006,3);c.tube([(g*.34,1.0,.06),(g*.31,.86,.14),(g*.22,.90,.16)],[.05,.045,.03],.01,4)
    for i in range(5):a=(i-2)*.36;c.tube([(0,.42,.12),(.12*math.sin(a),.28,.20),(.20*math.sin(a),.10-.04*abs(i-2)*-1,.15)],[.03,.05,.012],.006,4,gn=3,gd=.3)
    lionhead(c,(0,.72,.06),1.,.5);return done(c,tris)
def fruit(c,x,y,z,w,h,n=26,seed=1,r=(.045,.07)):
    g=np.random.default_rng(seed)
    for i in range(n):
        a,b=g.uniform(-1,1),g.uniform(-1,1)
        if a*a+b*b>1:continue
        q=g.uniform(*r);c.ell((x+a*w,y+b*h,z+.10*(1-a*a-b*b)),(q,q*g.uniform(.9,1.2),q),.004)
def swagline(c,a,b,drop,z,r=.05,n=13,sq=.9,seed=0,cloth=False):
    """festoon between two points: fruit and leaves, or looped cloth"""
    a=V(*a);b=V(*b);g=np.random.default_rng(seed)
    f=lambda t:V(*(a+(b-a)*t-V(0,drop*4*t*(1-t))),z+.05*math.sin(math.pi*t))
    if cloth:
        for k,(o,q) in enumerate(((0,1),(.07,.8),(.13,.65),(-.05,.6))):c.tube([f(t)-V(0,o*(.4+1.2*4*t*(1-t)),.01*k) for t in np.linspace(0,1,13)],[r*.5*q,r*q,r*1.1*q,r*q,r*.5*q],r*.12,4,gn=3,gd=.35,gp=k)
    else:
        for i in range(n):
            t=(i+.5)/n;q=r*(.6+.8*math.sin(math.pi*t));p=f(t);c.ell(p,(q*1.1,q,q),.004);d=V(g.uniform(-1,1),g.uniform(-1,1),0);d/=np.linalg.norm(d);c.tube([p,p+d*q*1.2+V(0,0,.02),p+d*q*2.3],[q*.5,q*.6,.005],.004,3,flat=.5,axis=(0,0,1))
def cloth(tris=3200,cell=.0095):
    """tablet 1.3 wide with stepped foot, 2.25 high from the spray to the top"""
    c=Clay((-.84,-.03,-.05),(.84,2.38,.42),cell,.01);H=2.15
    for x,y,w,h in((0,1.34,.60,.72),(0,.60,.44,.10)):c.ell((x,y,.0),(w,h,.075),.0,box=.006)
    o=[(-.60,2.06),(-.60,.63),(-.44,.63),(-.44,.50),(.44,.50),(.44,.63),(.60,.63),(.60,2.06)]
    for i in range(7):
        a,b=o[i],o[i+1];s=V((a[0]+b[0])/2,(a[1]+b[1])/2);w=V(abs(a[0]-b[0])/2+.035,abs(a[1]-b[1])/2+.035);c.ell((*s,.075),(w[0],w[1],.035),.004,box=.008)
    for g in(-1,1):swagline(c,(g*.02,2.10),(g*.66,2.10),.26,.12,.085,cloth=True);c.tube([(g*.66,2.14,.12),(g*.70,1.92,.16),(g*.67,1.70,.15),(g*.72,1.48,.10)],[.06,.085,.075,.03],.01,5,gn=5,gd=.4);c.ell((g*.66,2.12,.14),(.10,.085,.09),.01)
    # shell at the head, oak and fruit at the foot
    for i in range(7):a=(i-3)*.42;c.tube([(0,2.06,.13),(.11*math.sin(a),2.06+.11*math.cos(a),.21),(.19*math.sin(a),2.06+.19*math.cos(a),.17)],[.02,.036,.034],.003,3)
    c.ell((0,2.03,.18),(.06,.045,.06),.005)
    for a,L,w in((-1.25,.42,.10),(1.25,.42,.10),(-.75,.42,.11),(.75,.42,.11),(-.25,.44,.10),(.25,.44,.10)):leaf(c,(0,.50),(math.sin(a)*L,.50-math.cos(a)*L),w,.08,.10)
    fruit(c,0,.42,.10,.22,.14,22,2,(.045,.07));c.tube([(0,.34,.12),(0,.18,.14),(0,.02,.06)],[.07,.06,.015],.01,4,gn=5,gd=.4);return done(c,tris)
def shield(tris=1100,cell=.0155):
    """oval shield 1.5 by 1.9 with its helmet and ribbons, and above it the trophy of arms; 4.0 high"""
    c=Clay((-1.12,-.03,-.06),(1.12,4.12,.62),cell,.015);y=1.28
    for k,z,r in((1.,.0,.10),(.86,.05,.09)):c.ell((0,y,z),(.74*k,.92*k,r+.04),.004)
    c.tube([(.72*math.sin(a),y+.90*math.cos(a),.09) for a in np.linspace(0,TAU,49)],.050,.006,1);c.tube([(.60*math.sin(a),y+.77*math.cos(a),.135) for a in np.linspace(0,TAU,45)],.018,.004,1)
    for a,L,w in((-1.35,.72,.13),(1.35,.72,.13),(-.9,.55,.13),(.9,.55,.13),(-.35,.40,.12),(.35,.40,.12)):leaf(c,(0,.36),(math.sin(a)*L,.36-math.cos(a)*L*.7),w,.06,.14)
    fruit(c,0,.30,.12,.26,.12,20,4,(.05,.08))
    # helmet with a winged crest
    c.ell((0,2.34,.18),(.21,.24,.24),.02);c.cut('ell',(0,2.22,.42),(.13,.10,.10),.01);c.tube([(-.22,2.27,.24),(0,2.33,.42),(.22,2.27,.24)],[.03,.035,.03],.006,5);c.tube([(-.10,2.10,.22),(0,2.06,.30),(.10,2.10,.22)],.05,.01,4)
    c.tube([(-.10,2.56,.20),(.06,2.72,.24),(.30,2.68,.20),(.44,2.50,.14)],[.05,.085,.08,.02],.01,6,gn=6,gd=.4)
    for g in(-1,1):
        swagline(c,(g*.16,2.22),(g*.84,2.38),.22,.12,.10,cloth=True);P=[(g*.84,2.40,.12),(g*.93,2.16,.18),(g*.84,1.86,.16),(g*.93,1.52,.16),(g*.84,1.20,.13),(g*.92,.90,.06)];c.tube(P,[.07,.10,.085,.085,.07,.02],.012,6,flat=.6,axis=(0,0,1),gn=5,gd=.4);c.ell((g*.84,2.40,.14),(.12,.10,.10),.01)
    # trophy: cuirass, flags, drums, lances
    q=3.42;c.tube([(0,q-.42,.10),(0,q-.10,.14),(0,q+.18,.14),(0,q+.32,.10)],[.20,.27,.29,.20],.03,5);c.cut('ell',(0,q+.42,.18),(.12,.12,.16),.01)
    for g in(-1,1):
        c.tube([(g*.10,q+.18,.36),(g*.14,q,.40),(g*.08,q-.2,.36)],[.10,.09,.06],.04,4);c.ell((g*.31,q+.17,.16),(.12,.10,.14),.02);[c.tube([(g*(.03+.055*i),q-.40,.33-.02*i),(g*(.035+.065*i),q-.62,.28-.02*i)],[.034,.030],.005,2) for i in range(4)]
        for j,(a,L) in enumerate(((.45,.78),(.80,.98),(1.12,1.02),(1.45,.98))):
            d=V(g*math.sin(a),math.cos(a)*.66,0);p=V(g*.12,q-.25,.05);c.tube([p,p+d*L],[.030,.024],.005,2);c.tube([p+d*(L-.02),p+d*(L+.10)],[.05,.006],.005,2)
            if j<3:e=V(g*.25,-.34,0);c.tube([p+d*L*.45+V(0,0,.06),p+d*L*.72+V(0,0,.12)+e*.25,p+d*L*.9+V(0,-.10,.08)+e*.35],[.05,.15,.07],.01,5,flat=.45,axis=(0,0,1),gn=7,gd=.45,gp=j)
        c.ell((g*.66,q-.42,.10),(.16,.16,.15),.01);c.tube([(g*.66+.155*math.cos(a),q-.42+.155*math.sin(a),.16) for a in np.linspace(0,TAU,17)],.022,.004,1);c.tube([(g*.15,q-.55,.12),(g*.55,q-.60,.14),(g*1.02,q-.50,.06)],[.06,.065,.03],.01,4,gn=4,gd=.3)
    return done(c,tris,1.3,.03,.016)
def console(tris=900,cell=.0115):
    """tablet on a block with a lion over it, .86 wide, 2.9 high"""
    c=Clay((-.50,-.03,-.05),(.50,2.98,.62),cell,.01);c.ell((0,.16,.0),(.42,.16,.34),.005,box=.01);c.ell((0,.80,.0),(.34,.46,.42),.005,box=.01);c.ell((0,.80,.05),(.26,.36,.42),.004,box=.01);c.ell((0,1.30,.1),(.38,.045,.36),.005,box=.01);c.ell((0,2.10,.0),(.37,.80,.11),.005,box=.01)
    for g in(-1,1):
        P=[(g*.30,2.80,.12),(g*.33,2.3,.13),(g*.30,1.8,.17)]+[tuple(p) for p in spiral(g*.26,1.52,.11,.18,g,1.3,18,.6)];c.tube(P,np.linspace(.055,.03,len(P)),.006,3);P=spiral(g*.27,2.80,.10,.10,g,1.2,16,-1.);c.tube(P,np.linspace(.04,.025,len(P)),.005,2)
        c.tube([(g*.12,2.02,.20),(g*.20,1.75,.28),(g*.16,1.48,.34)],[.10,.085,.07],.02,4);[c.ell((g*.16+(i-1)*.045,1.40,.40),(.030,.042,.06),.005) for i in range(3)]
    for i in range(5):a=(i-2)*.3;c.tube([(0,2.0,.16),(.14*math.sin(a),1.75,.26),(.20*math.sin(a),1.45,.18)],[.05,.06,.015],.006,4,gn=3,gd=.35)
    for i in range(7):a=(i-3)*.36;c.tube([(0,2.62,.10),(.13*math.sin(a),2.62+.12*math.cos(a),.18),(.23*math.sin(a),2.62+.23*math.cos(a),.13)],[.02,.042,.04],.003,3)
    lionhead(c,(0,2.28,.12),1.08,.35);return done(c,tris)
def urn(tris=9000,cell=.030):
    """the dark urn on each cut corner of the drum: two handles, a gadrooned bowl, and either side a dolphin under furled flags; 5 wide, 3.7 high"""
    c=Clay((-2.7,-.05,-.95),(2.7,3.75,1.35),cell,.02);X,Y,Z=[np.arange(c.n[i])*c.c+c.lo[i] for i in(0,1,2)];x,y,z=np.meshgrid(X,Y,Z,indexing='ij',sparse=True);z=z-.25;R=np.sqrt(x*x+z*z);th=np.arctan2(x,z)
    pr=V(.60,.60,.42,.40,.62,.95,1.05,1.02,.96,1.16,1.16,.72,.42,.52,.36,.40,.62,.66,.36,.30,.42,.50,.30);hh=V(0,.15,.28,.42,.62,.85,1.15,1.35,1.42,1.52,1.64,1.70,1.85,2.0,2.15,2.35,2.50,2.62,2.75,3.05,3.35,3.60,3.66)
    r=np.interp(Y,hh,pr)[None,:,None];g=((np.abs(np.sin(th*8))-.6)*.05*((y>.45)&(y<1.3))+(np.abs(np.sin(th*6))-.6)*.05*((y>2.85)&(y<3.6)));c.F=(np.maximum(R-r-g,np.maximum(y-3.66,-y))*.75).astype(np.float32)
    for s in(-1,1):
        c.tube([(s*1.0,1.55,.25),(s*1.25,1.9,.25),(s*.95,2.25,.25),(s*.55,2.1,.25)],[.09,.085,.08,.06],.02,6);c.ell((s*.62,2.05,.45),(.16,.2,.16),.02)
        # dolphin, head down, tail thrown up
        c.tube([(s*1.28,.30,.45),(s*1.55,.50,.42),(s*1.95,.45,.30),(s*2.25,.85,.20),(s*2.20,1.45,.15),(s*2.38,1.85,.15)],[.20,.30,.28,.21,.13,.07],.03,7);c.tube([(s*1.22,.20,.55),(s*1.05,.10,.66)],[.14,.08],.03,3);c.ell((s*1.36,.52,.68),(.07,.07,.05),.01);c.tube([(s*1.45,.80,.45),(s*1.75,.95,.42),(s*2.05,.95,.3)],[.05,.14,.03],.01,5,flat=.4,axis=(0,0,1),gn=5,gd=.4)
        for a in(-.5,.5):c.tube([(s*2.38,1.82,.15),(s*2.38+.26*math.sin(a+s*.2),2.15,.18),(s*2.38+.42*math.sin(a+s*.2),2.25,.12)],[.06,.15,.02],.01,4,flat=.4,axis=(0,0,1),gn=4,gd=.35)
        # flags falling in folds behind and before it
        for i,(a,b,w) in enumerate((((1.05,1.55,.1),(2.55,.25,-.1),.30),((1.0,1.15,.05),(2.35,.10,.35),.27),((1.2,1.95,-.15),(2.62,.95,-.25),.24))):
            p=V(s*a[0],a[1],a[2]);q=V(s*b[0],b[1],b[2]);m=(p+q)/2+V(0,.12,.12);c.tube([p,p*.6+q*.4+V(0,.14,.14),m*.4+q*.6,q],[.12,w,w*1.1,w*.55],.02,7,flat=.5,axis=(.0,.5,1),gn=9,gd=.45,gp=i)
        c.tube([(s*.95,.9,-.2),(s*2.5,2.35,-.35)],[.05,.045],.01,2);c.tube([(s*2.5,2.35,-.35),(s*2.62,2.50,-.36)],[.10,.01],.01,2);c.ell((s*2.0,.12,.35),(.55,.12,.45),.03)
    c.F=np.maximum(c.F,-(np.arange(c.n[1])*c.c+c.lo[1])[None,:,None]).astype(np.float32);c.crisp(1.3,.06,.035);return c.mesh(tris,.45)
def person(c,s):
    """a winged girl flying in along the arch, head to the crown, drapery streaming behind; s=+1 stands on the right"""
    T=lambda P,r,k=.03,n=5,**o:c.tube([(s*a,b,d) for a,b,d in P],r,k,n,**{**o,**({'axis':(s*o['axis'][0],*o['axis'][1:])} if 'axis' in o else {})});E=lambda p,r,k=.01,t=0,**o:c.ell((s*p[0],p[1],p[2]),r,k,(0,0,s*t),**o)
    # head turned out and down
    E((.92,2.42,.46),(.125,.16,.145),.01);E((.90,2.36,.56),(.085,.10,.07),.02);E((.885,2.385,.625),(.022,.036,.030),.008);E((.885,2.325,.605),(.036,.014,.02),.006);E((.885,2.275,.585),(.036,.028,.030),.012)
    for g in(-1,1):E((.89+g*.045,2.415,.60),(.026,.014,.02),.006,sub=True);E((.89+g*.045,2.412,.583),(.018,.013,.014),.002)
    for i in range(13):a=-1.7+i*.28;T([(.92+.10*math.sin(a),2.46+.12*math.cos(a),.54),(.93+.17*math.sin(a),2.46+.17*math.cos(a),.46),(1.0+.15*math.sin(a),2.42+.14*math.cos(a),.34)],[.022,.045,.03],.006,4,gn=4,gd=.35,gp=i)
    E((1.10,2.50,.34),(.09,.08,.09),.02);T([(.97,2.30,.44),(1.06,2.16,.42)],[.065,.07],.03,3)
    # trunk, bare shoulder, arms reaching to the garland and along the arch
    T([(1.10,2.10,.40),(1.24,1.90,.40),(1.40,1.68,.38),(1.55,1.48,.36)],[.175,.185,.155,.19],.05,5);E((1.05,1.98,.56),(.085,.085,.07),.03);E((1.20,2.03,.56),(.085,.085,.07),.03)
    T([(1.00,2.13,.44),(.80,1.96,.56),(.62,2.04,.66)],[.078,.060,.042],.02,5);E((.57,2.06,.67),(.055,.04,.035),.015);T([(1.22,2.12,.42),(1.12,1.78,.62),(.98,1.60,.70)],[.078,.060,.042],.02,5);E((.95,1.57,.71),(.05,.045,.035),.015)
    # legs under thin drapery, feet trailing down the jamb
    T([(1.50,1.52,.36),(1.66,1.10,.44),(1.74,.68,.34),(1.86,.26,.24)],[.20,.165,.115,.060],.05,6,gn=6,gd=.22);T([(1.62,1.50,.32),(1.84,1.14,.36),(1.94,.76,.28),(2.08,.42,.22)],[.19,.155,.11,.058],.05,6,gn=6,gd=.22);T([(1.86,.26,.24),(1.84,.10,.30)],[.055,.03],.02,3);T([(2.08,.42,.22),(2.10,.28,.30)],[.055,.03],.02,3)
    for i in range(9):u=i/8;T([(1.40+.25*u,1.66-.05*u,.50-.16*u),(1.62+.34*u,1.05+.10*u,.52-.20*u),(1.74+.44*u,.50+.16*u,.36-.14*u),(1.80+.56*u,.12+.24*u,.20-.06*u)],[.035,.06,.062,.018],.012,6,gn=3,gd=.45,gp=i*1.3)
    for i in range(7):u=i/6;T([(1.02+.10*u,2.14-.03*u,.50-.04*u),(1.20+.16*u,1.84+.06*u,.58-.10*u),(1.38+.22*u,1.56+.10*u,.52-.14*u)],[.018,.034,.030],.008,5,gn=2,gd=.4)
    # streaming mantle and wing
    for i in range(6):u=i/5;T([(1.16+.12*u,2.20-.02*i,.34-.03*i),(1.60+.10*u,2.36-.13*i,.34-.03*i),(2.02+.04*u,2.14-.16*i,.24),(2.36-.05*u,2.10-.20*i,.08)],[.05,.10,.095,.02],.012,6,flat=.6,axis=(0,.2,1),gn=4,gd=.5,gp=i)
def bow(tris=15000,cell=.021):
    """over the entrance window: 5.4 wide, 3.3 high; the foot is the springing of the arch"""
    c=Clay((-2.62,-.25,-.08),(2.62,3.15,1.05),cell,.02)
    for s in(-1,1):person(c,s)
    # cartouche with its curled ears at the crown, and the garland hanging from it
    for i in range(7):a=(i-3)*.30;c.tube([(.10*math.sin(a),2.30,.30),(.34*math.sin(a),2.62,.52),(.52*math.sin(a),2.96,.34)],[.06,.10,.07],.012,5,gn=3,gd=.35)
    for s in(-1,1):
        P=[(s*.10,2.60,.40),(s*.42,2.66,.48),(s*.70,2.78,.42)]+[tuple(p) for p in spiral(s*.72,2.66,.13,.42,s,1.2,16,1.2)];c.tube(P,np.linspace(.10,.05,len(P)),.012,3)
        for i in range(22):
            t=(i+.5)/22;x=s*(.08+.56*t);y=2.24-.30*math.sin(math.pi*t*.9)+.0*t;g=np.random.default_rng(i+int(50*(s+1)));q=.075+.05*math.sin(math.pi*t);c.ell((x+g.uniform(-.03,.03),y+g.uniform(-.06,.06),.62+g.uniform(-.04,.05)),(q,q*.95,q),.006);a=g.uniform(0,TAU);d=V(math.cos(a),math.sin(a),.2);p=V(x,y,.62);c.tube([p,p+d*q*1.3,p+d*q*2.3],[q*.4,q*.6,.01],.006,3,flat=.45,axis=(0,0,1))
        for i in range(16):
            t=(i+.5)/16;g=np.random.default_rng(i+300+int(50*(s+1)));q=.12*(1-.45*t);c.ell((s*(.98+.10*t)+g.uniform(-.07,.07)*(1-t*.5),1.56-.85*t,.66-.20*t),(q,q,q),.006);a=g.uniform(0,TAU);p=V(s*(.98+.10*t),1.56-.85*t,.66-.2*t);d=V(math.cos(a),math.sin(a)*.8,.2);c.tube([p,p+d*q*1.2,p+d*q*2.1],[q*.4,q*.55,.01],.006,3,flat=.45,axis=(0,0,1))
    c.ell((0,2.28,.52),(.17,.15,.17),.02);return done(c,tris,1.3,.045,.024,-.06,.3)
def sill(tris=8500,cell=.0165):
    """on the long roll beneath the window: cloth thrown over it, laurel wreath, tassels, sea-horses at the ends; 5.2 wide, 1.75 high"""
    c=Clay((-2.66,-.10,-.06),(2.66,1.72,.95),cell,.015);c.tube([(-1.92,.62,.30),(1.92,.62,.30)],.24,.005,1);c.ell((0,.22,.2),(2.0,.16,.34),.005,box=.01);c.ell((0,1.1,.0),(1.72,.34,.24),.005,box=.01)
    for j in range(9):
        o=j/8;c.tube([(-1.26+.03*j,1.30-.06*j,.42+.02*j),(-.80,.94-.07*j,.66-.01*j),(0,.66-.085*j,.70-.02*j),(.80,.94-.07*j,.66-.01*j),(1.26-.03*j,1.30-.06*j,.42+.02*j)],[.05,.075,.085,.075,.05],.010,7,flat=.7,axis=(0,0,1),gn=3,gd=.45,gp=j)
    for s in(-1,1):
        for i in range(6):c.tube([(s*(1.10+.07*i),1.36,.34),(s*(1.16+.08*i),1.02,.56-.02*i),(s*(1.12+.085*i),.52,.52-.02*i)],[.045,.07,.05],.008,5,gn=3,gd=.45,gp=i)
        c.ell((s*1.28,1.36,.32),(.24,.11,.16),.02)
        for x,y in((1.20,.42),(1.46,.50)):c.ell((s*x,y,.58),(.065,.06,.065),.01);c.tube([(s*x,y-.02,.58),(s*x,y-.30,.58)],[.06,.115],.01,3,gn=9,gd=.35)
        c.tube([(s*1.45,1.12,.28),(s*1.72,1.14,.26),(s*1.98,1.20,.16)],[.05,.06,.02],.01,4)
        # sea-horse: neck and head over a scrolled body
        c.tube([(s*2.0,.18,.30),(s*2.22,.34,.34),(s*2.14,.66,.36),(s*2.20,.92,.36)],[.11,.17,.13,.095],.02,6);c.tube([(s*2.18,.96,.36),(s*2.36,.90,.38),(s*2.50,.78,.38)],[.10,.085,.055],.02,4);c.ell((s*2.50,.76,.38),(.05,.045,.05),.01);c.ell((s*2.27,.97,.46),(.028,.024,.02),.004);c.tube([(s*2.14,1.02,.34),(s*2.12,1.12,.33)],[.03,.01],.006,2)
        for i in range(7):y=1.02-.10*i;c.tube([(s*(2.12-.01*i),y,.38),(s*(2.0-.012*i),y+.01,.40),(s*(1.96-.01*i),y-.10,.36)],[.03,.045,.008],.006,3)
        c.tube([(s*2.2,.34,.40),(s*2.42,.36,.48),(s*2.50,.18,.46)],[.07,.05,.045],.015,4);P=[(s*2.3,.12,.24)]+[tuple(p) for p in spiral(s*1.98,.16,.14,.30,-s,1.2,16,0)];c.tube(P,np.linspace(.07,.04,len(P)),.01,2)
    c.tube([(-1.1,.90,.72),(-.5,.58,.80),(0,.50,.80),(.5,.58,.80),(1.1,.90,.72)],.020,.004,7,gn=3,gd=.3)
    for i in range(38):
        a=TAU*(i+.5)/38;p=V(.43*math.sin(a),1.10+.38*math.cos(a),.66);t=V(math.cos(a),-math.sin(a)*.9,0)*(-1 if a<math.pi else 1);n=V(math.sin(a),math.cos(a),0);o=1 if i%2 else -.75;c.tube([p-t*.05,p+t*.07+n*.07*o+V(0,0,.05),p+t*.18+n*.10*o],[.02,.058,.006],.006,4,flat=.45,axis=(0,0,1))
    c.tube([(.43*math.sin(a),1.10+.38*math.cos(a),.65) for a in np.linspace(0,TAU,33)],.035,.006,1);fruit(c,0,1.52,.58,.28,.10,16,8,(.05,.08));return done(c,tris,1.3,.035,.018)
def table(tris=4200,cell=.0155):
    """looped cloth and husk drops round the tablets of the drum; 3.3 wide, 2.7 high (the tablet itself is drawn in the wall)"""
    c=Clay((-1.72,-.03,-.06),(1.72,2.80,.52),cell,.01)
    for s in(-1,1):
        swagline(c,(s*.05,2.44),(s*1.30,2.44),.42,.16,.13,cloth=True);c.ell((s*1.38,2.46,.18),(.17,.15,.13),.01);P=[(s*1.44,2.46,.14),(s*1.54,2.1,.20),(s*1.42,1.7,.18),(s*1.54,1.3,.16),(s*1.44,.9,.13),(s*1.50,.45,.05)];c.tube(P,[.10,.14,.12,.12,.09,.02],.012,6,flat=.6,axis=(0,0,1),gn=5,gd=.45)
        for i in range(7):y=2.2-.24*i;leaf(c,(s*1.48,y),(s*1.30,y-.26),.06,.18,.08);leaf(c,(s*1.48,y),(s*1.66,y-.26),.06,.16,.06)
    for i in range(5):a=(i-2)*.30;c.tube([(0,2.48,.18),(.16*math.sin(a),2.20,.30),(.26*math.sin(a),1.92+.03*abs(i-2),.20)],[.07,.085,.02],.01,5,gn=3,gd=.4)
    c.ell((0,2.50,.20),(.20,.14,.14),.01);return done(c,tris,1.3,.035,.018)
def shell(tris=3800,cell=.021):
    """shell between two scrolled drops, strung with fruit; 3.4 wide, 3.3 high, laid on the slope of the dome"""
    c=Clay((-1.9,-.05,-.08),(1.9,3.45,.72),cell,.01)
    for i in range(11):a=(i-5)*.255;L=.95-.05*abs(i-5);p=V(0,1.15,.20);d=V(math.sin(a),math.cos(a),0);c.tube([p+d*.12,p+d*L*.6+V(0,0,.26),p+d*L+V(0,0,.12)],[.05,.095,.13],.008,5)
    c.ell((0,1.12,.28),(.26,.15,.20),.02)
    for s in(-1,1):
        swagline(c,(s*.15,1.05),(s*1.28,1.28),.34,.18,.13,15,seed=3+s);P=[tuple(p) for p in spiral(s*.28,.72,.12,.2,s,1.1,14,0)];c.tube(P,np.linspace(.07,.04,len(P)),.01,2);c.ell((s*.42,.46,.16),(.11,.2,.12),.01)
        # palm head and falling fruit
        for i in range(5):a=(i-2)*.62;d=V(math.sin(a),math.cos(a),0);p=V(s*1.36,2.72,.16);c.tube([p,p+d*.34+V(0,0,.12),p+d*.55-V(0,.10*abs(i-2),.02)],[.06,.11,.03],.01,5,flat=.6,axis=(0,0,1),gn=3,gd=.4)
        for i in range(7):y=2.45-.33*i;k=1-.09*i;c.ell((s*1.36,y,.18),(.17*k,.15*k,.17*k),.01);[c.tube([(s*1.36,y+.1,.16),(s*1.36+g*.24*k,y+.04,.22),(s*1.36+g*.30*k,y-.16,.10)],[.04,.08*k,.01],.008,4,flat=.55,axis=(0,0,1)) for g in(-1,1)]
    return done(c,tris,1.3,.045,.024,-.05)
JOBS=dict(mchlion=(lion,.01),mchcloth=(cloth,.012),mchshield=(shield,.018),mchconsole=(console,.014),mchurn=(urn,.03),mchbow=(bow,.022),mchsill=(sill,.018),mchtable=(table,.018),mchshell=(shell,.022))
def bend(O,t0=.235):
    """lay the baked shell on the curve of the dome's cut corner (same arc as in lm_mch.js); run once, after bake.py and before pack.py"""
    z=dict(np.load(O+'/mchshell.npz'));A=V(13.55,3.05,39.55);B=V(5.3,1.75,50.3);t=np.linspace(0,1,400);d=B-A;l=math.hypot(d[0],d[2]);b=4*t*(1-t);r=A[0]+d[0]*t+d[2]/l*b;c=A[1]+d[1]*t;h=A[2]+d[2]*t-d[0]/l*b;D=(2*r-c)/math.sqrt(2)
    s_=np.concatenate([[0],np.cumsum(np.hypot(np.diff(D),np.diff(h)))]);s0=np.interp(t0,t,s_);f=lambda a,q:np.interp(q,s_,a);tD,th=np.gradient(D,s_),np.gradient(h,s_)
    for v,n in(('v','n'),('vf','nf')):
        p=z[v].copy();m=z[n].copy();q=s0+p[:,1];a=f(tD,q);e=f(th,q);k=np.hypot(a,e);a/=k;e/=k
        z[v][:,1]=f(h,q)-f(h,s0)+p[:,2]*-a;z[v][:,2]=f(D,q)-f(D,s0)+p[:,2]*e;z[n][:,1]=m[:,1]*e-m[:,2]*a;z[n][:,2]=m[:,1]*a+m[:,2]*e
    np.savez(O+'/mchshell.npz',**z);print('D0 %.3f h0 %.3f'%(f(D,s0),f(h,s0)))
if __name__=='__main__':
    O=sys.argv[1]
    if sys.argv[2:]==['bend']:bend(O);sys.exit()
    for k in sys.argv[2:] or JOBS:f,d=JOBS[k];save(k,f(),O,d);print(k,flush=True)
