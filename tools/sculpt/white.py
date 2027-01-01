"""Field Marshal Sir George White (John Tweed, 1922), Portland Place: an old soldier sitting easily on a standing charger, feathered helmet, baton in the right hand.
The whole outline is read off a square-on photograph of the near side (X,Y dots of the enlarged crop); the widths off the photographs from in front."""
import sys,os
from dress import *
from horse import half,limb,loft,locks,flow,rot
K=680.;Z=lambda x:(900-x)/K;Y=lambda y:(1700-y)/K;P=lambda X,Yy,x=0.:V(x,Y(Yy),Z(X))
H=dict(
 FL=[((490,1000),(655,1000),.15,.115),((498,1120),(638,1120),.15,.100),((515,1220),(622,1220),.15,.076),((540,1290),(615,1290),.15,.056),((547,1322),(625,1322),.15,.060),((560,1370),(628,1370),.15,.055),((570,1410),(628,1410),.15,.041),((580,1500),(632,1500),.15,.035),((576,1590),(641,1590),.15,.046),((546,1626),(602,1648),.15,.041),((518,1640),(594,1668),.15,.056),((472,1704),(592,1704),.15,.070)],
 FR=[((505,1000),(675,1000),-.15,.115),((520,1120),(655,1120),-.15,.100),((563,1220),(655,1220),-.15,.076),((598,1290),(662,1290),-.15,.056),((604,1330),(672,1330),-.15,.060),((622,1380),(675,1380),-.15,.055),((634,1420),(682,1420),-.15,.041),((648,1510),(700,1510),-.15,.035),((646,1600),(724,1600),-.15,.046),((640,1628),(694,1656),-.15,.041),((614,1652),(690,1676),-.15,.056),((594,1704),(690,1704),-.15,.070)],
 HL=[((1200,930),(1512,930),.15,.150),((1255,1060),(1482,1060),.155,.130),((1300,1130),(1472,1130),.155,.100),((1370,1200),(1496,1200),.155,.072),((1438,1280),(1540,1280),.155,.053),((1470,1330),(1563,1325),.155,.052),((1498,1400),(1572,1400),.155,.042),((1514,1500),(1580,1500),.155,.037),((1524,1590),(1598,1590),.155,.047),((1528,1636),(1594,1644),.155,.042),((1513,1658),(1597,1670),.155,.057),((1500,1712),(1600,1712),.155,.070)],
 HR=[((1170,930),(1500,930),-.15,.150),((1190,1060),(1450,1060),-.155,.130),((1200,1130),(1405,1130),-.155,.100),((1216,1200),(1382,1200),-.155,.072),((1268,1300),(1396,1300),-.155,.053),((1298,1362),(1416,1355),-.155,.052),((1308,1420),(1402,1420),-.155,.042),((1306,1510),(1372,1510),-.155,.037),((1292,1600),(1368,1600),-.155,.047),((1280,1640),(1356,1654),-.155,.042),((1260,1664),(1352,1680),-.155,.057),((1234,1712),(1354,1712),-.155,.070)])
def _sim(a,b,A,B):a,b,A,B=(complex(*q) for q in(a,b,A,B));m=(B-A)/(b-a);return m,A-m*a
_m,_t=_sim((1.115,2.265),(1.245,1.845),(1.062,1.895),(1.238,1.632))
def T(p):
    """points written for another horse's head, brought to this one by eye and nostril"""
    p=np.array(p,float);w=(p[...,-1]+1j*p[...,-2])*_m+_t;q=p.copy();q[...,-1]=w.real;q[...,-2]=w.imag;q[...,0]*=.84;return q
SC=abs(_m)
def horse(c):
    k=.05;yz=lambda q:(Z(q[0]),Y(q[1]))
    B=[(405,850,1030,.10),(440,775,1085,.19),(500,700,1118,.235),(580,658,1136,.260),(680,668,1148,.278),(800,708,1156,.298),(920,728,1156,.305),(1040,728,1142,.305),(1150,705,1128,.300),(1250,702,1095,.290),(1350,725,1050,.258),(1440,770,1020,.205),(1508,880,1000,.10)]
    loft(c,[half((Z(x),Y(a)),(Z(x),Y(b)),w,(0,.42,.86,1.,.93,.62,0),(0,.035,.19,.45,.74,.94,1.)) for x,a,b,w in B],0,16,14)
    N=[((250,328),(252,578),.072),((330,384),(266,642),.084),((400,448),(300,712),.100),((470,520),(338,795),.125),((545,596),(385,905),.165),((615,648),(402,985),.210),((720,680),(450,1060),.235)]
    loft(c,[half(yz(a),yz(b),w,(0,.28,.64,.92,1.,.70,0),(0,.02,.17,.42,.70,.93,1.)) for a,b,w in N],.07,16,14)
    HD=[((1.05,2.475),(.965,2.36),.055),((1.135,2.405),(.980,2.235),.092),((1.182,2.310),(.978,2.105),.106),((1.212,2.200),(.995,2.005),.104),((1.232,2.075),(1.045,1.935),.080),((1.250,1.965),(1.080,1.868),.066),((1.262,1.875),(1.093,1.803),.063),((1.258,1.805),(1.125,1.765),.050),((1.235,1.765),(1.16,1.745),.03)]
    f=lambda a:(lambda q:(q[2],q[1]))(T((0,a[1],a[0])));loft(c,[half(f(a),f(b),w*.82,(0,.62,.92,1.,.86,.56,0),(0,.02,.16,.38,.66,.93,1.)) for a,b,w in HD],.02,16,14)
    for q in H:limb(c,[(yz(a),yz(b),x*(.82+.18*min(1,i/3)) if q[0]=='F' else x,w) for i,(a,b,x,w) in enumerate(H[q])],k)
    c.ell(P(520,880,.20),(.07,.25,.13),.08,(0,24,-6),mir=True).ell(P(455,980,.115),(.11,.16,.11),.08,mir=True).ell(P(590,1040,.20),(.07,.11,.13),.06,mir=True).ell(P(1330,890,.20),(.09,.19,.21),.09,mir=True)
    c.tube(T([(.094,2.285,1.115),(.082,2.16,1.165),(.060,2.03,1.19),(.050,1.96,1.20)]),[.010,.010,.008,.004],.020,mir=True)
    c.cut('ell',T((.110,2.265,1.115)),(.018,.020,.026),.014,mir=True).ell(T((.094,2.262,1.118)),(.017,.018,.021),.003,mir=True);c.tube(T([(.084,2.250,1.158),(.110,2.288,1.140),(.108,2.302,1.105),(.096,2.285,1.072)]),[.005,.009,.009,.005],.008,mir=True);c.tube(T([(.090,2.242,1.152),(.106,2.238,1.125),(.102,2.255,1.090)]),[.004,.006,.004],.008,mir=True)
    c.ell(T((.044,1.845,1.232)),(.022,.030,.026),.016,mir=True).cut('ell',T((.066,1.842,1.246)),(.014,.022,.016),.006,mir=True).cut('tube',T([(0,1.775,1.262),(.045,1.792,1.215),(.066,1.828,1.150)]),[.007,.008,.005],.006,mir=True)
    for s,a in((1,((222,345),(226,310),(228,275),(222,240))),(-1,((176,372),(158,345),(135,312),(100,278)))):c.tube([P(*q,s*(.040+.010*i)) for i,q in enumerate(a)],[.022,.030,.024,.004],.012,flat=.6,axis=(.4,.1,.9))
    S=lambda Q,w,d:c.score(Q,w,d,w*.5,mir=True);p=lambda *q:P(q[0],q[1],q[2] if len(q)>2 else .27)
    for Q,w,d in(([p(600,700),p(540,830),p(530,960),p(560,1060)],.08,.006),([p(480,860),p(470,960),p(500,1050)],.06,.009),([p(640,1000),p(610,1060),p(560,1110)],.05,.010),([p(1230,760),p(1200,900),p(1225,1010),p(1300,1090)],.07,.008),([p(1440,800),p(1490,930),p(1470,1050)],.06,.007),([p(1330,1000),p(1360,1080),p(1400,1150)],.06,.008),([p(290,420,.08),p(360,540,.1),p(440,680,.14),p(500,790,.2)],.07,.006),([P(430,920,0),P(430,1000,0),P(450,1060,0)],.07,.010),([P(1230,690,0),P(1330,715,0),P(1430,765,0)],.05,.007),([p(1260,1000),p(1330,950),p(1420,980)],.06,.005)):S(Q,w,d)
    for q in H:
        L=H[q]
        for u in(1,-1):
            Q=[]
            for j in(6,7,8):a,b,x,w=L[j];Q.append(P(a[0]*.35+b[0]*.65,a[1]*.35+b[1]*.65,x+u*w))
            c.score(Q,.020,.006,.008)
            for j,r in((4,.015),(5,.013)):a,b,x,w=L[j];c.ell(P(a[0]*.5+b[0]*.5,a[1]*.5+b[1]*.5,x+u*w*.72),(r,r*1.5,r*1.6),.025)
        a,b,x,w=L[10];c.tube([P((a[0]+b[0])/2+(a[0]-b[0])/2*math.cos(t)*1.03,(a[1]+b[1])/2+(a[1]-b[1])/2*math.cos(t),x+w*1.02*math.sin(t)) for t in np.linspace(0,6.283,16)],.0065,.005,2)
    c.F=gaussian_filter(c.F,1.2,truncate=2.5);c.crisp(.9,.028,.007)
    # cropped mane lying to the far side, forelock, and a full tail
    b=c.copy();cr=spline(np.array([P(*q,-.012) for q in((262,322),(330,378),(400,442),(470,514),(540,588),(600,640))]),8);g=np.random.default_rng(3)
    for i in range(70):q=cr[int((i+.5)/70*(len(cr)-1))]+V(0,.004,0);L=.10+.07*g.random();c.tube([q,q+V(-.045,-.015,.01),q+V(-.085,-L*.6,.02),q+V(-.10,-L,.03+.02*g.random())],[.009,.011,.010,.002],.003,4)
    for i in range(14):a=(i-6.5)/6.5;c.tube([P(232,318,a*.030),P(196,322,a*.042),P(170,345+8*math.sin(i*2),a*.050),P(150,366+10*math.cos(i*3),a*.046)],[.008,.012,.010,.002],.002,4)
    TL=[P(*q) for q in((1430,766),(1492,790),(1532,862),(1552,960),(1550,1060),(1530,1130),(1498,1180))];o=c.copy();c.F=np.full_like(c.F,1e3);c.tube(TL,[.034,.056,.078,.088,.088,.072,.036],.02,8);tl=c.copy();c.F=np.minimum(o,tl);Q=spline(np.array(TL),12);D=np.gradient(Q,axis=0);D/=np.linalg.norm(D,axis=1)[:,None];U=np.cross(D,(1,0,0))
    Rf=lambda t:np.interp(t,[0,.15,.4,.7,.9,1],[.030,.054,.082,.090,.072,.036])
    for i in range(54):
        a0=i*2.39996;t0=.0 if i%3 else .15*g.random();t1=1.-.2*g.random()*(i%4>0);tw=.5*g.normal();R_=[]
        for t in np.linspace(t0,t1,12):j=int(t*(len(Q)-1));a=a0+tw*t+.15*math.sin(t*9+i);r=Rf(t)*(1+.06*math.sin(t*7+i));R_.append(Q[j]+V(1,0,0)*r*math.cos(a)+U[j]*r*math.sin(a))
        c.tube(R_,np.interp(np.linspace(0,1,12),[0,.15,.5,.85,1],[.005,.010,.013,.010,.002]),.003,3,gn=2,gd=.22,gp=i)
    return b
def on(c,F,Q,r,lift=.004,flat=.6,n=6,mir=False):
    for s in((1,-1) if mir else(1,)):
        q=spline(np.array(Q,float),n)*[s,1,1]
        for _ in range(4):q=q-c.grad(F,q,.008)*(np.clip(c.at(F,q),-.08,.08)-lift)[:,None]
        c.tube(q,r,.0008,1,flat=flat,axis=tuple(c.grad(F,q,.008).mean(0)))
    return q
def tack(c,b):
    for y,z,ry,rx,t in((1.985,1.155,.105,.082,-28),(2.345,1.085,.150,.112,-52)):
        R=rot(0,t,0);on(c,b,T([V(0,y,z)+R@V(rx*math.sin(a),0,ry*math.cos(a)) for a in np.linspace(0,6.283,17)]),.0085)
    on(c,b,T([(.098,2.36,1.05),(.103,2.20,1.085),(.085,2.02,1.115),(.070,1.88,1.14)]),.0085,mir=True);on(c,b,T([(.090,2.39,1.02),(.108,2.22,.99),(.07,2.07,.985),(.02,1.99,.995)]),.007,mir=True)
    for s in(1,-1):q=T((s*.085,1.832,1.135));c.ell(q,(.009,.020,.020),.002);c.tube(T([(s*.086,1.90,1.125),(s*.088,1.83,1.135),(s*.088,1.74,1.11)]),[.006,.007,.005],.001,4)
    on(c,b,[P(600,650,.10),P(560,690,.20),P(470,700,.15),P(360,690,.05),P(320,690,0)],.008,mir=True)          # neck strap
    on(c,b,[P(690,860,.28),P(560,930,.24),P(440,960,.16),P(395,965,0)],.011,mir=True);c.ell(P(388,968),(.03,.035,.014),.004);on(c,b,[P(395,965,0),P(420,1050,0),P(520,1130,0),P(640,1145,0)],.010)
def warp(c,F,deg=30):
    """turn the head, and the neck after it, to his left"""
    i=np.stack(np.meshgrid(*[np.arange(n,dtype=np.float32) for n in c.n],indexing='ij'));x,y,z=[i[a]*c.c+c.lo[a] for a in range(3)];t=(z*.62+y*.78);t0,t1=Z(500)*.62+Y(560)*.78,Z(250)*.62+Y(360)*.78;w=np.clip((t-t0)/(t1-t0),0,1);w=w*w*(3-2*w);w=np.where(z>.45,w,0);a=-np.radians(deg)*w;px,pz=0,Z(300)
    X=x*np.cos(a)+(z-pz)*np.sin(a)*1.;ZZ=-x*np.sin(a)+(z-pz)*np.cos(a)+pz;from scipy.ndimage import map_coordinates
    return map_coordinates(F,[(X-c.lo[0])/c.c,i[1],(ZZ-c.lo[2])/c.c],order=1,mode='nearest').astype(np.float32)
def rider(c):
    o=c.copy();PS={'root':(0,-4,0),'spine':(0,2,0),'head':(0,4,0),'thigh.L':(.60,-.56,.62),'thigh.R':(-.60,-.56,.62),'shin.L':(-.10,-1,-.13),'shin.R':(.10,-1,-.13),'foot.L':(.18,-.16,.95),'foot.R':(-.18,-.16,.95),'arm.L':(.34,-.93,-.02),'arm.R':(-.34,-.90,.10),'fore.L':(-.42,-.30,.86),'fore.R':(.34,-.22,.90),'hand.L':(-.5,-.15,.85),'hand.R':(.25,-.05,.96),'curl.L':55,'curl.R':60}
    c.F=np.full_like(c.F,1e3);S=1.03;m=Man(c,PS,scale=S,at=(0,Y(640)-.955*S,Z(925)),sub=1,age='old',muscle='averagemuscle');J=m.j
    F=smooth_cloth(m,m.pad({3:.030,4:.032,5:.013,6:.016,8:.012,9:.014,10:.012,2:.004}),.006);c.F=F.astype(np.float32);hands(c,m,(7,1));c.folds([(J['lowerarm01.'+q],.10,(0,.4,.9),.006) for q in'LR']+[(J['upperarm01.'+q],.09,(0,-1,.2),.004) for q in'LR']+[(J['upperleg01.'+q]*.5+J['lowerleg01.'+q]*.5,.15,(0,-.6,.7),.005) for q in'LR'],.02)
    # skirts of the tunic over saddle and thigh
    for s in(1,-1):
        G=[];g=np.linspace(0,1,9)
        for u in np.linspace(0,1,15):
            a=u*math.pi;tp=V(s*math.sin(a)*.165,Y(600),Z(925)+math.cos(a)*.125);lo=V(s*(.06+math.sin(a)*.235),Y(np.interp(u,[0,.3,.6,1],[655,690,745,760])),Z(np.interp(u,[0,.3,.6,1],[835,880,985,1050])));G.append([tp*(1-q)+lo*q+V(s*math.sin(a),0,math.cos(a))*(.03*math.sin(q*1.6)+.008*math.sin(u*26)*q) for q in g])
        c.sheet(G,.014,.006)
    W=[V(.172*math.sin(a),Y(600)+.012*math.cos(a),Z(925)+.130*math.cos(a)) for a in np.linspace(0,6.283,25)];c.tube(W,.021,.003,2,flat=.4,axis=(0,1,0))
    # boots: tops flared at the knee, creases at the ankle
    for q in'LR':
        k_=J['lowerleg01.'+q];f_=J['foot.'+q];d=(f_-k_)/np.linalg.norm(f_-k_);s=1 if q=='L' else -1;c.tube([k_+d*.03+V(s*.004,0,.008),k_+d*.09,k_+d*.17],[.070,.068,.060],.006,4);e1=np.cross(d,(1,0,0));e1/=np.linalg.norm(e1);e2=np.cross(d,e1);c.tube([k_-d*.045+V(s*.004,0,.010)+(e1*math.cos(a)+e2*math.sin(a))*.068 for a in np.linspace(0,6.283,19)],.009,.004,2)
        for i in range(3):c.score([f_-d*(.05+.03*i)+V(s*.05,.01,-.02),f_-d*(.045+.03*i)+V(s*.01,0,.07)],.016,.006)
        t=f_+V(s*.02,-.065,.10);c.tube([t+V(-.062,0,0),t+V(.062,0,0)],.010,.001,2,flat=.5,axis=(0,1,0));c.tube([t+V(-.060,0,0),t+V(-.056,.09,0),t+V(0,.135,0),t+V(.056,.09,0),t+V(.060,0,0)],.007,.001,5);c.tube([t+V(0,.135,0),P(745,930,s*.33),P(742,820,s*.33)],.006,.001,3);c.tube([f_+V(0,-.01,-.04),f_+V(0,.0,-.105)],.007,.002,2)
    hd_=np.isin(m.L,[1]);q=c.copy();c.crisp(1.6,.014,.010);c.F=np.where(gaussian_filter(hd_.astype(np.float32),1.5)>.3,c.F,q).astype(np.float32)
    e=[(m.j['eye.'+q_]) for q_ in'LR']
    for p_ in e:c.cut('ell',p_+V(0,.002,.012),(.014,.008,.010),.003);c.ell(p_+V(0,0,.002),(.011,.010,.010),.001);c.tube([p_+V(-.018,.012,.008),p_+V(0,.018,.016),p_+V(.018,.012,.008)],.005,.004,3)
    # collar, shoulder cords, orders, aiguillette
    c.tube([m.at('neck01',p) for p in[V(.060*math.sin(a),1.487,.014+.064*math.cos(a)) for a in np.linspace(0,6.283,17)]],.026,.003,2,flat=.42,axis=(0,1,0))
    for q in'LR':e=J['upperarm01.'+q];s=1 if q=='L' else -1;q_=c.skin([e+V(-s*.10,.16,-.005),e+V(-s*.05,.15,-.005),e+V(s*.0,.13,-.005),e+V(s*.04,.06,-.005)])+V(0,.006,0);c.tube(q_,[.020,.024,.028,.022],.002,4,flat=.5,axis=(0,1,0),gn=3,gd=.3)
    T0=c.copy();R_=lambda x,y,r:(lambda p:c.ell(p,(r,r,r*.5),.002))(c.skin(m.trunk([[x,y,.16]]))[0])
    for j,(y,n) in enumerate(((1.335,5),)):
        for i in range(n):q=c.skin(m.trunk([[.035+i*.018,y,.16]]))[0];c.ell(q,(.0085,.018,.011),.001);c.ell(q-V(0,.030,0),(.0105,.0115,.012),.001)
    for x,y,r in((.100,1.275,.032),(.045,1.215,.032),(.112,1.190,.032),(.072,1.125,.030)):
        q=c.skin(m.trunk([[x,y,.16]]))[0];c.ell(q,(r*.5,r*.5,.019),.001)
        for i in range(8):a=i*.785;c.tube([q+V(0,0,.002),q+V(math.cos(a)*r,math.sin(a)*r,-.004)],[.010,.005],.0005,2)
    for k_,(x0,x1,dy) in enumerate(((-.12,-.02,.14),(-.13,-.01,.19))):
        L=[m.trunk([[x0+(x1-x0)*t,1.38-dy*math.sin(t*3.14)-.02*t,.16]])[0] for t in np.linspace(0,1,13)];q=c.skin(L);c.tube(q,.0105,.001,3,gn=2,gd=.45)
    for y in np.linspace(1.10,1.40,7):c.ell(c.skin(m.trunk([[0,y,.17]]))[0],(.0065,)*3,.001)
    for q in'LR':w=J['wrist.'+q];e=J['lowerarm01.'+q];d=(w-e)/np.linalg.norm(w-e);c.tube([w-d*.12,w-d*.015],[.047,.050],.003,2);[c.tube([w-d*(.02+.025*i)+V(-.05,.01,0),w-d*(.05+.025*i)+V(0,.053,0),w-d*(.02+.025*i)+V(.05,.01,0)],.0045,.001,4) for i in range(3)]
    # head: heavy moustache, side whiskers, helmet with its fall of swan's feathers
    h=lambda *p:m.at('head',p);G=m.G['head']
    for s in(1,-1):
        mo=c.skin([h(s*.003,1.600,.13),h(s*.020,1.596,.125),h(s*.040,1.584,.115),h(s*.054,1.566,.10)]);nr=np.array([V(0,0,1)@rot(0,0,0).T]*4)
        for i in range(4):c.tube(mo+V(0,.006-.004*i,.004+.003*(i%2)),[.006,.0085,.0080,.003],.0015,4)
        for i in range(7):c.tube([h(s*.072,1.66-.012*i,.030),h(s*.070,1.64-.012*i,.040)],[.005,.002],.001,2)
    c.frame(h(0,1.690,.002),G);t=rot(0,13,0)
    c.ell((0,.030,-.004),(.092,.100,.110),.004);B_=np.array([[t@V((1+(r-1)*.62)*math.sin(a)*.106,(.004 if r<1.2 else -.004-.030*(r-1.2)),-.006+math.cos(a)*(.132+(r-1)*(.060 if math.cos(a)>0 else .105))) for r in(.9,1.1,1.35,1.55 if abs(math.cos(a))>.4 else 1.3)] for a in np.linspace(0,2*math.pi,41)]);c.sheet(B_,.010);g=np.random.default_rng(5)
    for i in range(40):
        a=i*2.39996;u=(i%5)/5;L=[]
        for q in np.linspace(0,1,7):e=u*.35+q*(1.55-u*.35);r=math.sin(min(e,1.571));L.append(V(.101*r*math.sin(a+.1*math.sin(q*4+i)),.030+.122*math.cos(e)-.02*q,-.002+.120*r*math.cos(a+.1*math.sin(q*4+i))))
        c.tube(L,[.008,.014,.018,.019,.018,.013,.004],.0015,4,gn=3,gd=.35,gp=i)
    c.tube([(0,.14,-.004),(0,.168,-.006)],[.018,.010],.006,2);c.frame()
    c.tube([h(.080,1.67,.02),h(.060,1.60,.07),h(0,1.525,.085),h(-.060,1.60,.07),h(-.080,1.67,.02)],.0045,.001,5)
    # baton, sword in its scabbard, wallets before the saddle
    a,b_=J['wrist.R']+V(.012,-.01,.06),None;d=V(.10,.16,.24);d/=np.linalg.norm(d);c.tube([a-d*.09,a+d*.32],.013,.001,2);c.ell(a+d*.335,(.019,)*3,.002);c.ell(a+d*.30,(.018,.008,.018),.002)
    sw=[P(925,640,.34),P(955,760,.375),P(985,900,.39),P(1020,1040,.385),P(1120,1196,.36)];c.tube(sw,[.015,.018,.017,.016,.012],.001,6,flat=.6);c.tube([P(925,645,.34),P(918,612,.335),P(895,612,.33)],[.012,.013,.012],.002,4);c.tube([P(905,700,.345),P(950,690,.345),P(985,700,.345)],.008,.001,3);c.tube([P(900,618,.33),P(890,660,.345),P(908,700,.345)],.007,.001,4)
    for s in(1,-1):
        c.ell(P(700,690,s*.25),(.050,.128,.112),.01,(0,16,-s*14),box=.05);c.ell(P(705,632,s*.245),(.060,.055,.124),.003,(0,12,-s*14),box=.045);c.tube([P(620,735,s*.30),P(700,770,s*.315),P(780,745,s*.30)],.008,.001,4)
    c.F=np.minimum(o,c.F);return m
def saddle(c,b):
    for s in(1,-1):
        nu,nv=40,14;G=np.zeros((nu,nv,3))
        for i in range(nu):
            u=i/(nu-1);X=590+u*600;lo=np.interp(u,[0,.06,.25,.5,.92,1],[925,932,905,965,990,960])
            for j in range(nv):v=j/(nv-1);y=690+(lo-690)*v;G[i,j]=P(X-18*(1-v)*(u<.1)-40*(1-v)*(u>.9),y,s*(.07+.33*math.sin(v*1.5)))
        q=G.reshape(-1,3)
        for _ in range(6):q=q-c.grad(b,q,.012)*(np.clip(c.at(b,q),-.1,.1)-.010)[:,None]
        c.sheet(q.reshape(G.shape),.014);R_=q.reshape(G.shape)[:,-2];on(c,c.copy(),R_[::3],.005,.002)
    c.tube([P(850,668),P(900,690),P(1000,690),P(1060,668)],[.06,.09,.10,.07],.03,4,flat=.5,axis=(0,1,0));c.ell(P(640,650),(.08,.05,.05),.02)
def look(c,out):
    """three plain views of the clay, the near side beside the photograph"""
    from riba_men import near_z
    from PIL import Image
    class O:pass
    L=[]
    for ax in((2,1,0,1),(0,1,2,1),(2,1,0,-1)):
        F=c.F.transpose(ax[:3]);o=O();o.lo=c.lo[list(ax[:3])].copy();o.n=F.shape;o.c=c.c
        if ax[3]<0:F=F[:,:,::-1]
        z,ok=near_z(o,F);z=np.where(ok,z,o.lo[2]);gx,gy=np.gradient(z,c.c);N=1/np.sqrt(1+gx**2+gy**2);l=V(-.5,.7,.6);l/=np.linalg.norm(l);d=(-gx*l[0]-gy*l[1]+l[2])*N;im=np.where(ok,45+190*np.clip(.25+.8*d,0,1),120).astype(np.uint8);im=im[:,::-1].T
        if ax[3]>0 and ax[0]==2:im=im[:,::-1]
        L.append(Image.fromarray(im).convert('RGB').resize((int(im.shape[1]*c.c*400),int(im.shape[0]*c.c*400)),3))
    ph=Image.open(HERE_+'/../../out/v_white_ref.jpg').convert('RGB');k=400/680;ph=ph.resize((int(1700*k),int(1800*k)));W=Image.new('RGB',(sum(i.width for i in L)+ph.width+20,max(i.height for i in L)+30));W.paste(ph,(0,int((2.46-2.5)*400)+18));x=ph.width+6
    for i in L:W.paste(i,(x,0));x+=i.width+6
    W.save(out,quality=88)
HERE_=os.path.dirname(os.path.abspath(__file__))
def main(out,tris=15500,cell=.0056):
    c=Clay((-.60,Y(1775),-1.13),(.62,2.46,1.40),cell,.03);b=horse(c);b0=b.copy();tack(c,b);c.F=warp(c,c.F);b=warp(c,b);saddle(c,b);m=rider(c)
    # reins to the left hand, and the slack of them under the jaw
    R=rot(30,0,0);pv=V(0,0,Z(300));bt=lambda s:(R@(T((s*.088,1.79,1.12))-pv))+pv;lh=m.j['wrist.L']+V(-.02,-.01,.07)
    for s in(1,-1):
        for dz,sag in((0,.10),(.012,.20)):
            a=bt(s)+V(0,-.02*(sag>.15),0);Q=[a]
            for t in(.2,.45,.7,.9):Q.append(a*(1-t)+lh*t+V(s*.17*math.sin(t*3.14),-sag*math.sin(t*3.14)**.8-.04*t,0))
            c.tube(Q+[lh],.0080,.0005,6,flat=.7)
    # the rough ground under the hoofs
    g=np.random.default_rng(8);X=np.linspace(400,1660,22);c.ell(P(1030,1745),(.335,.060,.925),.0,box=.03)
    for i in range(130):c.ell(P(g.uniform(430,1640),1708,g.uniform(-.31,.31)),(g.uniform(.02,.07),.012,g.uniform(.03,.09)),.012,(g.uniform(0,180),0,0))
    c.F=np.maximum(c.F,(Y(1772)-(np.arange(c.n[1])*c.c+c.lo[1]))[None,:,None]).astype(np.float32)
    look(c,HERE_+'/../../out/v_white.jpg')
    if len(sys.argv)>1:return
    M=c.mesh(tris,.30,focus=[(m.at('head',V(0,1.66,.05)),.20,2.0),(m.at('spine01',V(0,1.25,.10)),.24,1.35)]);print(m.at('head',V(0,1.66,.05)));M['v']=M['v'];save('riba_white',M,out,.03)
if __name__=='__main__':main(os.path.dirname(os.path.abspath(__file__))+'/../../mesh')
