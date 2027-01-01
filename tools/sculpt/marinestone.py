"""Carved stone and bronze of the Royal Marines pedestal: the corner console with its dolphin, the badge, and the two battle reliefs.
python3 tools/sculpt/marinestone.py console|badge|gun|legation [cell] [save]"""
import sys,time
from dress import *
from see import turn,HERE
OUT=HERE+'/out/w/'
V=lambda *a:np.array(a,float)
nrm=lambda a:np.asarray(a,float)/np.linalg.norm(a)
# ---- console: x across, y up from the eye of the lower scroll, z outward along the diagonal from the corner of the upper die. Marks are read off the side view (363)
Q=lambda X,Y,x=0.:V(x,(600-Y)/760,.20-(X-945)/760)
def console(cell):
    c=Clay((-.19,-.245,-.30),(.19,.72,.56),cell,.02);a=np.linspace(0,2*math.pi,49)
    fr=spline(np.array([Q(860,505),Q(905,462),Q(960,432),Q(1012,452),Q(1060,425),Q(1100,370),Q(1126,290),Q(1130,210),Q(1105,160)]),6);bk=spline(np.array([Q(1000,640),Q(1018,600),Q(1030,555),Q(1095,500),Q(1150,425),Q(1183,330),Q(1194,240),Q(1180,165),Q(1130,118)]),6)
    for x,t,ins in((.104,.022,0),(.060,.045,.014)):          # the two cheeks, and the thinner web between them
        for g in(-1,1):
            d=nrm(np.cross(np.gradient(fr,axis=0).mean(0),V(1,0,0)))*0;P=np.array([[f*(1-u)+b*u+V(g*x,0,0) for u in np.linspace(.0+ins*4,1,7)] for f,b in zip(fr,bk)]);c.sheet(P,t,.003)
            c.sheet(np.array([[V(g*x,r*math.sin(b),.20+r*math.cos(b)) for r in np.linspace(0,.122-t-ins,8)] for b in a]),t,.003)
    for g in(-1,1):
        t=np.linspace(0,1,60);R=.104*(1-t)+.030*t;w=1.15+t*2*math.pi*1.75;c.cut('tube',[V(g*.1275,r*math.sin(b),.20+r*math.cos(b)) for r,b in zip(R,w)],np.interp(t,[0,1],[.011,.007]),.004,1);c.ell(V(g*.122,0,.20),(.012,.026,.026),.003)
        e=.5;c.score([f*.84+b*.16+V(g*.1265,0,0) for f,b in list(zip(fr,bk))[10:-2:5]],.012,.006,.003);c.score([f*.18+b*.82+V(g*.1265,0,0) for f,b in list(zip(fr,bk))[10:-2:5]],.012,.006,.003)
        # upper scroll
        o=Q(1092,170);c.sheet(np.array([[o+V(g*.066,r*math.sin(b),r*math.cos(b)) for r in(0,.02,.040)] for b in a]),.014,.002);t=np.linspace(0,1,34);c.cut('tube',[o+V(g*.082,r*math.sin(b),r*math.cos(b)) for r,b in zip(.038*(1-t)+.012*t,2.6+t*7.5)],.0055,.002,1);c.ell(o+V(g*.078,0,0),(.008,.011,.011),.002)
        # slab of the scroll against the die
        c.sheet(np.array([[Q(X,Y,g*.088) for Y in(440,540,640,690)] for X in(1030,1090,1150,1230)]),.020,.004)
    # front of the lower scroll: two swelling halves with a rod between
    for g in(-1,1):c.sheet(np.array([[V(g*(.018+.075*u),(.108+.012*math.sin(u*math.pi))*math.sin(b),.20+(.108+.012*math.sin(u*math.pi))*math.cos(b)) for u in np.linspace(0,1,7)] for b in np.linspace(-1.5,1.9,33)]),.014,.003)
    c.tube([V(0,.108*math.sin(b),.20+.108*math.cos(b)) for b in np.linspace(-1.2,1.0,14)],.0125,.004,2)
    # foot block
    c.ell((0,-.172,.125),(.134,.054,.285),.004,box=.010);c.cut('ell',V(0,-.090,.425),(.20,.045,.075),.006,(0,40,0),box=.004)
    # ---- dolphin, head down
    c.tube([Q(790,420),Q(850,395),Q(930,372),Q(990,320),Q(1028,265),Q(1040,218)],[.078,.078,.066,.054,.045,.040],.03,6,flat=1.0);c.ell(Q(1010,405),(.072,.060,.060),.03);c.ell(Q(1065,350),(.060,.075,.045),.03);c.tube([Q(1090,420),Q(1080,300),Q(1085,190)],[.060,.050,.030],.03,4)
    n=61;P=np.zeros((n,9,3))          # tail spread like a shell under the cornice
    for i in range(n):
        u=i/(n-1)*2-1
        for j in range(9):
            q=j/8;w=.030+.052*q**.8;f=.0060*abs(math.sin(u*math.pi*3.5))*(.3+q);o=Q(1036,225)*(1-q)+Q(1004,104)*q;P[i,j]=o+V(math.sin(u*1.45)/math.sin(1.45)*w,-.016*u*u*q,.030-.045*u*u*q+f+.018*q*q)
    c.sheet(P,.011,.004);c.tube([Q(1052,240),Q(1060,170),Q(1050,120)],[.036,.036,.048],.012,3)
    c.ell(Q(776,412),(.083,.066,.074),.02);c.ell(Q(752,408),(.066,.052,.050),.02);c.ell(Q(800,455),(.076,.056,.060),.02)                               # skull, brow
    c.tube([Q(742,345)+V(0,-.030,-.02),Q(790,352),Q(835,352)],[.016,.020,.012],.012,3)                                                                # crest
    c.ell(Q(790,490),(.080,.044,.064),.018);c.ell(Q(812,542),(.078,.036,.064),.014);c.ell(Q(800,566),(.070,.026,.056),.014);c.ell(Q(719,488),(.021,.017,.021),.014)
    for g in(-1,1):
        e=Q(764,472,g*.047);f=nrm(V(g*.62,-.10,.78));c.cut('ell',e+f*.016,(.026,.022,.022),.008);c.ell(e-f*.002,(.0235,.0235,.0235),.003);q=nrm(np.cross(f,V(0,1,0)));up=np.cross(q,f)
        c.tube([e+f*.0205+(q*math.cos(b)+up*math.sin(b))*.0125 for b in np.linspace(0,6.283,13)],.0040,.001,2);c.ell(e+f*.0215,(.0055,)*3,.001)
        c.tube([e+V(-g*.030,.008,.016),e+V(-g*.006,.027,.016),e+V(g*.018,.022,.000)],[.008,.011,.008],.006,4)                                                # brow over the eye
        c.tube([Q(733,519,g*.010),Q(742,519,g*.036),Q(775,513,g*.066),Q(822,494,g*.080),Q(856,470,g*.084)],[.021,.020,.018,.015,.008],.014,5)                      # upper lip, running back
        c.tube([Q(752,548,g*.008),Q(765,550,g*.034),Q(792,538,g*.062),Q(832,506,g*.078)],[.017,.017,.015,.008],.012,5);c.cut('ell',Q(722,498,g*.022),(.0055,.0045,.007),.002)
        for i in range(5):          # fin laid back along the neck
            b=i/4;s0=Q(868,408,g*.070);s1=Q(925+18*b,345+30*b,g*.092);s2=Q(1000-10*abs(b-.5),352+92*b,g*.086);c.tube([s0,s1,s2],[.012,.015,.005],.003,5,flat=.55,axis=V(1,0,0))
        for i in range(4):b=i/3;s0=Q(800,395,g*.078);c.tube([s0,Q(806+12*b,352+30*b,g*.100),Q(812+18*b,330+46*b,g*.114)],[.008,.009,.0035],.003,4,flat=.6,axis=V(1,0,.5))      # ear
        for i in range(4):b=i/3;s0=Q(1060,330,g*.062);c.tube([s0,Q(1080+10*b,300+22*b,g*.100),Q(1112,272+52*b,g*.106)],[.010,.012,.004],.003,4,flat=.6,axis=V(1,0,0))      # small fin on the strap
    M_=[Q(X,Y,x) for X,Y,x in((846,484,-.092),(800,512,-.086),(758,531,-.060),(732,538,-.026),(727,539,0),(732,538,.026),(758,531,.060),(800,512,.086),(846,484,.092))];c.cut('tube',M_,[.004,.006,.008,.009,.009,.009,.008,.006,.004],.003,6)      # the grin, corner to corner
    c.cut('tube',[Q(820,562,-.084),Q(765,572,-.040),Q(752,574,0),Q(765,572,.040),Q(820,562,.084)],.005,.006,6)
    c.bump(lambda x,y,z:.0008*np.sin(31*x+47*y+3*np.sin(19*z))*np.sin(43*z-27*y+2*np.sin(23*x)));return c
# ---- badge: metres from the middle of the ring; marks read off 364
K=lambda X,Y,z=0.:V((X-1550)/444,(210-Y)/444,z)
LET=dict(P=[[(0,0),(0,1),(.5,1),(.62,.86),(.62,.66),(.5,.52),(0,.52)]],E=[[(.55,1),(0,1),(0,0),(.55,0)],[(0,.52),(.45,.52)]],R=[[(0,0),(0,1),(.5,1),(.62,.86),(.62,.66),(.5,.52),(0,.52)],[(.3,.52),(.64,0)]],M=[[(0,0),(0,1),(.36,.3),(.72,1),(.72,0)]],A=[[(0,0),(.32,1),(.64,0)],[(.13,.36),(.51,.36)]],T=[[(0,1),(.64,1)],[(.32,1),(.32,0)]],G=[[(.62,.82),(.45,1),(.17,1),(0,.8),(0,.2),(.17,0),(.45,0),(.62,.18),(.62,.45),(.36,.45)]],I=[[(.1,0),(.1,1)]],B=[[(0,0),(0,1),(.45,1),(.57,.86),(.57,.66),(.45,.53),(0,.53)],[(.45,.53),(.62,.38),(.62,.14),(.48,0),(0,0)]],L=[[(0,1),(0,0),(.55,0)]])
LET['N']=[[(0,0),(0,1),(.60,0),(.60,1)]];WID=dict(I=.2,M=.72,L=.55,E=.55)
def letters(c,text,at,h,r,gap=.24):
    """raised letters, at(s,v)->point"""
    s=0;tot=sum((WID.get(k,.64) if k!=' ' else .30)+gap for k in text)-gap
    for k in text:
        if k!=' ':
            for st in LET[k]:
                P=[at((s+x-tot/2)*h,(y-.5)*h) for x,y in st];
                for a,b in zip(P[:-1],P[1:]):c.tube([a,b],r,.0004,2)
        s+=(WID.get(k,.64) if k!=' ' else .30)+gap
def leaf(c,a,d,L,w,lift=.02,sd=0.,z0=.016):
    """one laurel leaf from a, pointing along d in the plane of the badge"""
    d=nrm(V(d[0],d[1],0));x=V(-d[1],d[0],0);P=np.array([[a+d*L*t+x*w*e*math.sin(math.pi*min(1,t**.75*.97+.03))**.8+V(0,0,z0+lift*math.sin(t*2.6)-.012*abs(e)**1.5+.006*sd*e) for e in np.linspace(-1,1,7)] for t in np.linspace(0,1,11)]);c.sheet(P,.0042,.001);c.score([P[i,3]+V(0,0,.004) for i in(1,4,7,9)],.0045,.0022,.001)
def badge(cell):
    c=Clay((-.43,-.50,-.03),(.43,.43,.14),cell,.01);a=np.linspace(0,2*math.pi,65);g_=np.random.default_rng(4)
    c.sheet(np.array([[V(r*math.sin(b),r*math.cos(b),.030) for r in(.100,.128,.153)] for b in a]),.012,.001)
    for r,t in((.155,.0070),(.102,.0060)):c.tube([V(r*math.sin(b),r*math.cos(b),.043) for b in a],t,.001,1)
    c.ell((0,0,.030),(.099,.099,.056),.001);letters(c,'PER MARE PER TERRAM',lambda s,v:V((.1285+v)*math.sin(s/.1285),(.1285+v)*math.cos(s/.1285),.043),.030,.0026,.42)
    for P in([(-.05,.045),(-.02,.060),(.012,.040),(.0,.005),(-.018,-.03),(-.030,0),(-.055,.02),(-.05,.045)],[(.020,.050),(.055,.035),(.062,-.01),(.040,-.045),(.020,-.02),(.028,.015),(.020,.050)]):c.score([V(x,y,.1) for x,y in P],.006,.003,.001)          # lands on the globe
    for y in(-.045,0,.045):c.score([V(x,y-.012*(1-(x/.09)**2),.1) for x in np.linspace(-.085,.085,7)],.0035,.0018,.001)
    for i in range(5):b=i*1.257+.3;c.ell((.0+.011*math.cos(b),-.1285+.011*math.sin(b),.045),(.008,.008,.005),.001)
    c.ell((0,-.1285,.048),(.006,)*3,.001)
    # crown
    c.sheet(np.array([[K(1518+64*u,Y,.050-.025*(2*u-1)**2) for u in np.linspace(0,1,9)] for Y in(117,126,134)]),.012,.001)
    for u in np.linspace(0,1,7):c.ell(K(1518+64*u,125,.066-.025*(2*u-1)**2),(.0065,.0065,.004),.001)
    for X0,X1 in((1516,1530),(1534,1542),(1550,1550),(1566,1558),(1584,1570)):c.tube([K(X0,112,.045),K(X0+(X0-1550)*.18,98,.052),K(X1,86,.050),K(1550,92,.055)],.0075,.002,5)
    c.ell(K(1550,103,.030),(.066,.045,.025),.01);[c.ell(K(X,109,.060),(.012,.014,.006),.003) for X in(1524,1550,1576)];c.ell(K(1550,86,.056),(.012,)*3,.002)
    # lion passant, head turned out
    c.tube([K(1527,70,.045),K(1545,72,.045),K(1566,70,.045),K(1574,74,.045)],[.026,.022,.023,.016],.010,4);c.ell(K(1522,60,.052),(.026,.030,.024),.008)
    for i in range(16):b=i/16*6.283;c.tube([K(1521,60,.066)+V(math.cos(b)*.014,math.sin(b)*.016,0),K(1521,61,.056)+V(math.cos(b)*.031,math.sin(b)*.034,0)],[.006,.0028],.001,2)
    c.ell(K(1519,62,.072),(.011,.014,.010),.003);c.ell(K(1518,67,.080),(.006,.005,.005),.002)
    for P in([(1522,76),(1518,84),(1514,88)],[(1534,78),(1535,85),(1530,90)],[(1562,78),(1560,85),(1556,90)],[(1574,76),(1577,84),(1573,90)]):c.tube([K(x,y,.048) for x,y in P],[.011,.007,.008],.004,4)
    c.tube([K(1580,72,.045),K(1592,66,.045),K(1578,60,.045),K(1574,55,.045),K(1581,52,.045)],[.006,.005,.005,.005,.010],.002,5)
    # laurel: two stems with leaves in threes
    for g in(-1,1):
        m=(lambda X,Y:K(X,Y,.016)) if g<0 else (lambda X,Y:K(3103-X,Y,.016));st=spline(np.array([m(1500,300),m(1462,285),m(1432,240),m(1424,190),m(1438,140),m(1462,105)]),8);c.tube(st,.0062,.002,1)
        for X,Y,dx,dy in((1456,112,.6,.9),(1440,130,-.5,1),(1444,128,1,.35),(1430,165,-1,.55),(1432,168,1,.5),(1425,195,-.9,.35),(1430,212,1,.15),(1428,236,-1,-.1),(1440,254,.9,.3),(1446,266,-1,-.5),(1465,284,.2,1),(1478,292,-.6,-1),(1492,298,.7,.7)):
            for k,b in enumerate((-.52,0,.52)):d=rot(0,0,math.degrees(b)+g_.normal()*5)@V(dx*(1 if g<0 else -1),dy,0);leaf(c,m(X,Y)*[1,1,0]+V(0,0,.004*k),d,.082*(1.05-.22*abs(b)+.10*g_.random()),.0185,.016,g_.normal())
    # grenade and horn
    c.ell(K(1460,272,.050),(.048,.048,.034),.003);[c.tube([K(1466,250,.050),K(1470+6*i,232-3*abs(i),.056+.004*i),K(1462+14*i,214+4*abs(i-.5),.050)],[.012,.012,.004],.003,4) for i in(-1,0,1)];c.score([K(1445,262,.1),K(1460,268,.1),K(1476,262,.1)],.006,.003,.001)
    c.tube([K(1628,262,.045),K(1650,290,.050),K(1672,280,.050),K(1690,250,.050),K(1695,234,.050)],[.012,.018,.024,.031,.040],.002,6);c.cut('ell',K(1697,228,.050),(.028,.020,.026),.002);[ring(c,K(X,Y,.050),nrm(V(dx,dy,0)),r,.004,.001) for X,Y,dx,dy,r in((1660,287,1,0,.022),(1681,266,.6,.8,.029))]
    # anchor and two crossed barrels
    for g in(-1,1):c.tube([V(g*.125,-.335,.022),V(0,-.395+.06,.024),V(-g*.160,-.430,.024)][::1],[.016,.016,.017],.002,2)
    c.tube([K(1551,278,.050),K(1551,330,.050),K(1551,388,.050)],[.012,.013,.016],.002,3);c.tube([K(1510,300,.05),K(1592,300,.05)],.013,.002,2);ring(c,K(1551,284,.055),V(1,0,0),.016,.005,.001)
    c.tube([K(1496,352,.050),K(1506,374,.050),K(1530,392,.050),K(1551,402,.050),K(1572,392,.050),K(1596,374,.050),K(1606,352,.050)],[.006,.011,.014,.016,.014,.011,.006],.002,5)
    for g in(-1,1):c.sheet(np.array([[K(1551+g*X,Y,.052) for X,Y in((40,372),(52,350),(66,366))],[K(1551+g*X,Y,.052) for X,Y in((52,378),(58,366),(64,372))]]),.008,.001)
    # ribbon
    R=spline(np.array([K(1400,330,.030),K(1394,352,.032),K(1418,368,.040),K(1448,352,.055),K(1462,335,.066),K(1500,322,.078),K(1551,317,.082),K(1602,322,.078),K(1640,335,.066),K(1654,352,.055),K(1684,368,.040),K(1712,352,.032),K(1720,326,.030)]),8);n=len(R);t=np.linspace(-1,1,n);w=np.interp(np.abs(t),[0,.55,.8,1],[.032,.032,.026,.012])
    c.sheet(np.array([[R[i]+V(0,h*w[i],0) for h in np.linspace(-1,1,5)] for i in range(n)]),.0055,.001)
    def on(s,v):x=s;i=np.argmin(np.abs(R[:,0]-x)+10*(np.abs(t)>.5));return V(x,R[i,1]+v,R[i,2]+.0062)
    letters(c,'GIBRALTAR',on,.040,.0034,.34);return c
# ---- reliefs: x along the panel, y up from its foot, figures half sunk in the ground
def soldier(c,x,y,h,P,turn_,hat=True,gun=None,z=.006,seed=0):
    m=Man(c,P,scale=h/1.75,at=(x,y,z),turn=turn_,sex='male',age='young',muscle='averagemuscle');s=m.s;c.F=np.minimum(c.F,m.pad({1:0,2:0,3:.030,4:.034,5:.024,6:.020,7:.004,8:.030,9:.022,10:.020},.02).astype(np.float32));H=lambda *p:m.at('head',p)
    if hat:
        c.ell(H(0,1.700,.030),(.105*s,.095*s,.130*s),.004);k=(c.off.copy(),c.R.copy());c.frame(H(0,1.672,.025),m.G['head']@rot(0,0,0));c.ell((0,0,0),(.155*s,.016*s,.195*s),.004);c.frame(*k)
    T=m.trunk([[math.sin(b)*.20,1.05,math.cos(b)*.17] for b in np.linspace(0,6.283,17)]);c.tube(T,.022*s,.004,1);c.tube(m.trunk([(-.12,1.42,.14),(.0,1.28,.19),(.14,1.08,.17)]),.018*s,.004,3)
    if gun:a=(m.j['finger3-1.R']+m.j['finger3-2.R'])/2;d=nrm(V(*gun));c.tube([a-d*.34*s,a-d*.10*s],[.045*s,.026*s],.004,2);c.tube([a-d*.1*s,a+d*.9*s],[.022*s,.014*s],.003,2);c.tube([a+d*.9*s,a+d*1.2*s],[.012*s,.005*s],.001,2)
    return m
CH={'root':(0,-16,0),'spine':(0,-12,0),'head':(0,10,0),'arm.R':(-.35,-.62,.65),'fore.R':(.35,.05,.95),'arm.L':(.35,-.45,.85),'fore.L':(-.25,.15,.95),'thigh.L':(.08,-.62,.78),'shin.L':(.02,-.96,-.22),'thigh.R':(-.08,-.88,-.46),'shin.R':(-.02,-.62,-.78),'curl.R':60,'curl.L':60}
KN={'root':(0,-6,0),'spine':(0,-10,0),'head':(0,4,0),'arm.R':(-.5,-.35,.70),'fore.R':(.45,.45,.80),'arm.L':(.25,-.25,.95),'fore.L':(-.25,.25,.95),'thigh.L':(.10,-.10,1),'shin.L':(0,-1,-.05),'thigh.R':(-.1,-.95,-.05),'shin.R':(0,-.10,-1),'curl.R':60,'curl.L':60}
RM={'root':(0,-10,0),'spine':(4,-14,0),'arm.R':(-.5,-.25,.80),'fore.R':(.2,.35,.9),'arm.L':(.45,-.35,.80),'fore.L':(-.2,.25,.9),'thigh.L':(.10,-.85,.50),'shin.L':(0,-.96,-.20),'thigh.R':(-.12,-.95,-.25),'shin.R':(0,-.90,-.40),'curl.R':50,'curl.L':50}
def dead(c,x,y,h,turn_=90):
    P={'root':(0,82,0),'arm.R':(-.9,.1,.3),'arm.L':(.4,.8,.2),'thigh.L':(.1,.35,.9),'shin.L':(0,-.3,.95),'thigh.R':(-.15,.05,.99),'shin.R':(0,0,1)};return soldier(c,x,y,h,P,turn_,False)
def ground(c,f,seed,amp=.006):
    g=np.random.default_rng(seed);nx,ny=c.n[0],c.n[1];X=np.arange(nx)*c.c+c.lo[0];Y=np.arange(ny)*c.c+c.lo[1];Zs=np.arange(c.n[2])*c.c+c.lo[2];N=gaussian_filter(g.standard_normal((nx,ny)),(.030/c.c,.008/c.c));N/=N.std();M=gaussian_filter(g.standard_normal((nx,ny)),(.05/c.c,.03/c.c));M/=M.std();D=f(X[:,None],Y[None,:])+amp*.16*N+amp*.35*M;c.F=np.minimum(c.F,(Zs[None,None,:]-D[:,:,None])*.9).astype(np.float32)
def frame_(c,W,H):
    for P in([(-W,0,0),(W,0,0)],[(-W,H,0),(W,H,0)],[(-W,0,0),(-W,H,0)],[(W,0,0),(W,H,0)]):c.ell((V(*P[0])+V(*P[1]))/2+V(0,0,.004),np.abs(V(*P[1])-V(*P[0]))/2+V(.011,.011,.016),.002,box=.004)
def gun(cell):
    """the side toward the Palace: a naval gun served among boulders, men working uphill to the right"""
    c=Clay((-.64,-.03,-.10),(.64,.63,.15),cell,.006);hill=lambda x,y:-.012+.030*np.exp(-np.maximum(0,y-(.17+.10*np.maximum(0,(x-.05)/.5)**1.2-.03*np.sin(6*x)))/.018)*0+.022*(1/(1+np.exp((y-(.12+.16*np.clip((x+.02)/.5,0,1)**1.3+.02*np.sin(9*x)))/.010)))+.010*(1/(1+np.exp((y-(.33+.10*np.sin(3.1*x+1.0)+.02*np.sin(17*x)))/.006)));ground(c,hill,3)
    w=V(-.235,.215,.030);R=.078
    for zz in(0,.030):ring(c,w+V(.012*(zz>0),0,zz),V(0,0,1),R,.0075,.001);[c.tube([w+V(.012*(zz>0),0,zz),w+V(.012*(zz>0),0,zz)+V(math.cos(b),math.sin(b),0)*R],.0036,.001,1) for b in np.arange(12)*math.pi/6];c.ell(w+V(0,0,zz),(.014,.014,.012),.002)
    c.tube([w+V(-.10,.030,.012),w+V(-.02,.050,.016),w+V(.075,.085,.018),w+V(.165,.118,.018)],[.018,.017,.012,.0095],.002,3);ring(c,w+V(.165,.118,.018),nrm(V(.9,.36,0)),.009,.004,.001);c.tube([w,w+V(-.11,-.045,.01),w+V(-.20,-.115,.01)],[.012,.012,.014],.003,3)
    for x,y,h,P,t,gn in((-.50,.045,.27,KN,80,(.9,.25,0)),(-.395,.085,.26,RM,75,None),(-.555,.020,.25,KN,95,None),(-.335,.03,.24,KN,60,(.85,.3,0)),(-.06,.075,.25,CH,75,(.8,.5,.1)),(.045,.115,.24,RM,80,(.7,.7,0)),(.14,.170,.245,CH,70,(.8,.5,.1)),(.235,.235,.225,CH,85,(.8,.55,.1)),(.33,.285,.21,RM,80,(.5,.85,0)),(.42,.33,.19,CH,80,(.8,.5,0))):soldier(c,x,y,h,P,t,True,gn)
    dead(c,.05,.055,.25);dead(c,-.16,.035,.24,-85)
    g=np.random.default_rng(5)
    for i in range(16):x=g.uniform(-.6,.6);c.ell((x,g.uniform(.0,.05)+.10*max(0,x)*g.random(),.02),(g.uniform(.04,.08),g.uniform(.018,.035),g.uniform(.012,.022)),.014,(g.uniform(-30,30),g.uniform(-25,25),g.uniform(-25,25)),box=.014)
    return c
def legation(cell):
    """the side toward the Admiralty: a street fight, men closing with the bayonet, standards and a mast behind"""
    c=Clay((-.64,-.03,-.10),(.64,.63,.15),cell,.006);ground(c,lambda x,y:-.012+.020*(1/(1+np.exp((y-.085-.015*np.sin(8*x))/.010)))+.008*(1/(1+np.exp((y-(.37+.03*np.sin(5*x)+.05*(np.sin(23*x)>.2)))/.004)))*(np.abs(x)>.0),7)
    for x0,y0,x1,y1,r in((-.12,.25,-.085,.55,.006),(-.10,.25,-.13,.50,.005),(.36,.25,.345,.56,.007),(.44,.25,.46,.52,.005),(-.36,.25,-.40,.46,.005)):c.tube([(x0,y0,.012),((x0+x1)/2,(y0+y1)/2,.014),(x1,y1,.012)],[r,r,r*.5],.002,2)
    for x,y in((-.085,.55),(.345,.56)):P=np.array([[V(x+.10*u,y-.012-.075*v+.010*math.sin(7*u+2*v),.014+.006*math.sin(9*u+v)) for v in np.linspace(0,1,5)] for u in np.linspace(0,1,12)]);c.sheet(P,.0035,.001)
    back=[(-.52,.16,.24,RM,70,None),(-.42,.17,.24,CH,75,(.8,.5,0)),(-.28,.175,.24,RM,80,None),(-.17,.17,.24,CH,70,(.9,.3,0)),(-.05,.17,.24,RM,75,None),(.07,.18,.235,CH,-75,(-.8,.5,0)),(.18,.18,.24,RM,-80,None),(.30,.17,.24,CH,-70,(-.8,.4,0)),(.41,.17,.24,RM,-75,None),(.52,.165,.24,CH,-80,(-.8,.5,0))]
    for x,y,h,P,t,gn in back:soldier(c,x,y,h,P,t,x<.02,gn,z=-.014)
    for x,y,h,P,t,gn in((-.47,.045,.29,CH,75,(.9,.3,.1)),(-.30,.06,.30,CH,70,(.9,.25,.1)),(-.13,.05,.30,RM,80,(.6,.75,0)),(.03,.07,.29,CH,78,(.9,.2,.1)),(.19,.06,.29,RM,-70,None),(.34,.05,.30,CH,-75,(-.85,.45,.1)),(.49,.05,.28,KN,-80,(-.9,.2,0))):soldier(c,x,y,h,P,t,x<.1,gn,z=.022)
    dead(c,-.05,.025,.27);dead(c,.24,.022,.26,-85);return c
if __name__=='__main__':
    n=sys.argv[1];cell=float(sys.argv[2]) if len(sys.argv)>2 else dict(console=.006,badge=.0042,gun=.004,legation=.004)[n];t=time.time();c=globals()[n](cell);print(n,c.n,'built',round(time.time()-t,1))
    if n in('gun','legation'):
        from scipy.ndimage import distance_transform_edt as E;c.F=np.minimum.accumulate(c.F[:,:,::-1],axis=2)[:,:,::-1].copy();X,Y=[np.arange(c.n[i])*c.c+c.lo[i] for i in(0,1)]      # solid behind its front, so that it thins like a landscape; trimmed to the plate
        c.F=np.maximum(c.F,np.maximum(np.abs(X)[:,None]-.595,np.abs(Y[None,:]-.30)-.30)[:,:,None]);o=c.F>0;D=(E(o)-E(~o))*c.c;c.F=np.where(np.abs(c.F)<.006,c.F,D).astype(np.float32)
    if len(sys.argv)>3:
        T=dict(console=(2800,.5),badge=(4200,.35),gun=(4200,.35),legation=(4600,.35))[n];k=dict(console='marinescon',badge='marinesbadge',gun='marinesgun',legation='marinesleg')[n];save(k,c.mesh(T[0],T[1],keep=(lambda p:p[:,2]>-.035) if n in('gun','legation') else None),HERE+'/mesh',.012)
    V_={'console':[(0,0),(90,0),(50,15),(20,-12)],'badge':[(0,0),(40,10)],'gun':[(0,0)],'legation':[(0,0)]}[n];C_={'console':((0,.24,.10),.52),'badge':((0,-.03,0),.48),'gun':((0,.3,0),.64),'legation':((0,.3,0),.64)}[n];turn(c,OUT+f's_{n}.jpg',V_,720 if len(V_)<4 else 560,C_[0],C_[1])
