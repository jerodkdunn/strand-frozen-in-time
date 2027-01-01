"""Two of the carved urns of the Italian Gardens (Portland stone, 1862), from street photographs: italurn1 with rams' heads and garlands, italurn2 with a woman's face among vine leaves and two scrolled handles.
Axes: y up from the top of the pedestal, face of the mask towards +z; 1.29 m to the rim."""
import sys,os
from clay import *
from scipy.ndimage import gaussian_filter
W=os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../mesh'));V=lambda *a:np.array(a,float);TAU=2*math.pi
def turned(c,pr,sq=None):
    """a body of revolution through (radius, height); sq: half side and height of the square plinth"""
    P=np.array(pr,float);ys=c.lo[1]+c.c*np.arange(c.n[1]);r=np.interp(ys,P[:,1],P[:,0]);r=gaussian_filter(r,1.0);g=np.meshgrid(*[c.lo[i]+c.c*np.arange(c.n[i]) for i in range(3)],indexing='ij');R=np.hypot(g[0],g[2]);sl=np.sqrt(1+np.gradient(r,c.c)**2)
    F=np.maximum((R-r[None,:,None])/sl[None,:,None],np.maximum(P[0,1]-g[1],g[1]-P[-1,1]));F=np.where(F<-.03,np.minimum(F,-.03),F)
    if sq:F=np.minimum(F,np.maximum(np.maximum(abs(g[0]),abs(g[2]))-sq[0],np.maximum(-g[1]-.02,g[1]-sq[1])))
    c.F=np.minimum(c.F,F.astype(np.float32));c.R_=lambda y:float(np.interp(y,ys,r))
def on(c,a,y,o=0.):r=c.R_(y)+o;return V(math.sin(a)*r,y,math.cos(a)*r)
def garland(c,a0,a1,y0,sag,w=.045,seed=1,n=26):
    g=np.random.default_rng(seed)
    for i in range(n):
        u=i/(n-1);a=a0+(a1-a0)*u;y=y0-sag*math.sin(math.pi*u)**.8;k=w*(.55+.75*math.sin(math.pi*u))
        for j in range(2):
            b=a+g.uniform(-1,1)*k*1.4;q=y+g.uniform(-1,1)*k*.9;c.ell(on(c,b,q,.012+g.uniform(0,k*.5)),(k*g.uniform(.38,.6),k*g.uniform(.38,.6),k*.42),.012,(math.degrees(b),0,0))
def leaf(c,a,y,s,turn=0.,o=.006):
    """a vine leaf lying on the body: five lobes and a midrib"""
    R=rot(math.degrees(a),0,0)
    for t,l in((-2.2,.55),(-1.05,.85),(0,1.),(1.05,.85),(2.2,.55)):
        t+=turn;u=np.linspace(0,1,4);P=[on(c,a+math.sin(t)*l*s*v/max(.1,c.R_(y)),y-math.cos(t)*l*s*v,o+.010*math.sin(v*3)) for v in u];c.tube(P,np.array([.30,.34,.24,.05])*s,.006,4,flat=.35,axis=R@V(0,0,1))
def ram(c,a,y,s=1.):
    b=on(c,a,y,-.02);R=rot(math.degrees(a),0,0);p=lambda x,h,z:b+R@(V(x,h,z)*s)
    c.tube([p(0,.05,0),p(0,.035,.07),p(0,-.03,.115),p(0,-.12,.13),p(0,-.165,.125)],np.array([.085,.075,.060,.040,.032])*s,.012,5)
    c.ell(p(0,.07,.06),(.060*s,.040*s,.055*s),.02)
    for g in(-1,1):
        c.ell(p(g*.030,-.158,.145),(.013*s,.010*s,.012*s),.006);c.cut('ell',p(g*.016,-.150,.160),(.006*s,.005*s,.008*s),.002);c.ell(p(g*.048,-.005,.115),(.014*s,.011*s,.012*s),.005);c.cut('tube',[p(g*.036,-.018,.128),p(g*.060,-.014,.108)],[.004*s,.003*s],.002,3)
        t=np.linspace(0,1,40);q=t*TAU*1.35-.5;rr=(.082*(1-.72*t))*s;C=p(g*.105,.005,.050);X=np.stack([C+R@V(g*.050*s*k_,math.cos(w)*r_,math.sin(w)*-r_*.9+.0) for w,r_,k_ in zip(q,rr,t)]);c.tube(X,np.interp(t,[0,.25,1],[.034,.031,.012])*s,.003,2,gn=0)
        for w in np.linspace(.03,.9,15):i=int(w*39);c.ell(X[i],(np.interp(w,[0,.25,1],[.0365,.0335,.014])*s,)*3,.002) if i%2==0 else None
    for i in range(14):q=i/14*TAU;c.ell(p(math.cos(q)*.045,.085+.018*math.sin(q*2),.055+math.sin(q)*.04),(.017*s,.014*s,.017*s),.003)
    c.cut('tube',[p(-.014,-.172,.150),p(0,-.168,.158),p(.014,-.172,.150)],[.004*s]*3,.002,3)
def mask(c,a,y,s=1.):
    b=on(c,a,y,-.03);R=rot(math.degrees(a),0,0);p=lambda x,h,z:b+R@(V(x,h,z)*s)
    c.ell(p(0,0,.040),(.062*s,.085*s,.060*s),.01);c.ell(p(0,-.055,.062),(.032*s,.030*s,.030*s),.02);c.tube([p(0,.030,.098),p(0,-.006,.112),p(0,-.014,.108)],np.array([.009,.012,.011])*s,.006,3)
    for g in(-1,1):
        c.cut('ell',p(g*.026,.020,.102),(.018*s,.010*s,.012*s),.006);c.ell(p(g*.026,.017,.090),(.012*s,.008*s,.009*s),.002);c.tube([p(g*.008,.034,.100),p(g*.028,.040,.097),p(g*.048,.030,.080)],[.0055*s]*3,.005,3);c.ell(p(g*.032,-.022,.078),(.022*s,.022*s,.018*s),.014)
        for i in range(7):
            t=i/6;P=[p(g*.006,.092-.012*t,.085-.02*t),p(g*(.045+.02*t),.088-.02*t+.01*math.sin(i*2),.085-.03*t),p(g*(.082+.02*t),.040-.01*t,.055-.02*t),p(g*(.080+.035*t),-.030-.03*t,.040-.02*t),p(g*(.100+.02*t),-.085-.02*t,.035)];c.tube(P,np.array([.010,.015,.016,.013,.006])*s,.003,4,gn=3,gd=.35,gp=i)
    c.tube([p(-.018,-.040,.098),p(0,-.037,.104),p(.018,-.040,.098)],np.array([.004,.006,.004])*s,.003,3);c.ell(p(0,-.050,.098),(.014*s,.006*s,.007*s),.003);c.cut('tube',[p(-.018,-.0445,.100),p(0,-.0435,.108),p(.018,-.0445,.100)],[.002*s]*3,.001,3)
def one():
    c=Clay((-.50,-.02,-.50),(.50,1.32,.50),.0072,.02)
    turned(c,[(.30,.10),(.30,.15),(.255,.16),(.255,.205),(.225,.22),(.17,.27),(.14,.33),(.165,.335),(.165,.36),(.135,.365),(.135,.39),(.185,.47),(.205,.50),(.205,.52),(.25,.54),(.315,.66),(.345,.80),(.355,.93),(.345,.955),(.30,1.00),(.21,1.06),(.19,1.12),(.205,1.18),(.25,1.235),(.315,1.25),(.315,1.29)],(.325,.125))
    c.cut('ell',(0,1.30,0),(.27,.07,.27),.004)
    for i in range(12):a=i/12*TAU;r=.155;c.ell((math.sin(a)*r,.335,math.cos(a)*r),(.022,.030,.022),.004,(math.degrees(a),0,0))   # a collar of leaves on the stem
    c.tube([on(c,a,.955,.004) for a in np.linspace(0,TAU,60)],.010,.003,1)
    for i in range(3):
        a=i*TAU/3;ram(c,a,.90,1.05);b=a+TAU/3
        garland(c,a+.34,b-.34,.78,.17,.055,3+i,24);garland(c,a-.30,a+.30,.70,.10,.030,9+i,14)
        for g in(-1,1):c.tube([on(c,a+g*.34,.80,.02),on(c,a+g*.37,.70,.02),on(c,a+g*.35,.60,.015)],[.018,.016,.006],.004,4,gn=3,gd=.3)
    for i in range(3):   # a shell on the neck over each head
        a=i*TAU/3
        for q in np.linspace(-1,1,7):c.tube([on(c,a,1.08,.0),on(c,a+q*.16,1.15,.02),on(c,a+q*.26,1.215,.035)],[.012,.017,.016],.003,3)
    return c
def two():
    c=Clay((-.56,-.02,-.50),(.56,1.42,.50),.0075,.02)
    turned(c,[(.30,.09),(.30,.14),(.26,.17),(.19,.23),(.14,.30),(.115,.37),(.115,.40),(.15,.41),(.15,.44),(.20,.455),(.255,.53),(.285,.58),(.300,.60),(.300,.625),(.318,.64),(.350,.78),(.362,.93),(.345,.99),(.27,1.03),(.245,1.09),(.255,1.17),(.300,1.225),(.325,1.235),(.325,1.29)],(.35,.115))
    c.cut('ell',(0,1.30,0),(.28,.08,.28),.004)
    for s in(0,math.pi):
        mask(c,s,.875,1.28)
        for g in(-1,1):
            for a,y,l,t in((.46,.93,.10,.4),(.72,.84,.095,-.5),(.98,.95,.10,.2),(.62,.72,.075,.8),(1.15,.80,.08,-.3)):leaf(c,s+g*a,y,l,g*t,.008)
            r=np.random.default_rng(5)
            for i in range(16):c.ell(on(c,s+g*(.84+r.uniform(-.09,.09)),.72-.0045*i+r.uniform(-.01,.01),.02),(.018,)*3,.003)   # grapes
            c.tube([on(c,s+g*.3,.97,.01),on(c,s+g*.7,1.0-.03,.012),on(c,s+g*1.2,.96,.012)],[.012,.012,.010],.004,5)
    for g in(-1,1):   # scrolled handles standing above the rim
        a=g*math.pi/2;q=np.linspace(0,1,12);P=[V(g*.345,.86,0),V(g*.405,.94,0),V(g*.385,1.03,0),V(g*.40,1.14,0),V(g*.455,1.24,0),V(g*.455,1.34,0),V(g*.395,1.375,0),V(g*.345,1.33,0),V(g*.365,1.275,0),V(g*.40,1.29,0)]
        c.tube(P,[.055,.048,.042,.044,.048,.050,.048,.046,.044,.040],.01,6,flat=.8,axis=(0,0,1));c.tube([p+V(0,0,0) for p in P[1:7]],[.012]*6,.002,6);leaf(c,a,.92,.10,0,.03)
    return c
def plainer(c,r=.016,tris=14000):
    """the light mesh comes from the same form with its crevices filled, so that it can be thinned without tearing; the carving returns as relief"""
    from scipy.ndimage import distance_transform_edt as edt
    from skimage.measure import marching_cubes
    import fast_simplification as fs
    F=np.pad(c.F,6,constant_values=.05);D=np.where(F>0,np.maximum(F,0),0);o=edt(F>0)*c.c;o=np.where(o<r,-1,1);e=edt(o<0)*c.c-r;G=-e;G=np.where(F<-r,np.minimum(F,G),G);G=gaussian_filter(G.astype(np.float32),1.6);v,f,_,_=marching_cubes(G,0.);v=(v-6)*c.c+c.lo
    return fs.simplify(v.astype(np.float32),f.astype(np.uint32),1-tris/len(f),agg=3)
for n,f in(('italurn1',one),('italurn2',two)):
    if len(sys.argv)<2 or n in sys.argv[1:]:c=f();c.crisp(.7,.018,.005);save(n,c.mesh(50000,.3,given=plainer(c)),W,.03)
