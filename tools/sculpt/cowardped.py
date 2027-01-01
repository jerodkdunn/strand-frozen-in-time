"""The carved fields of two pediments by W. G. R. Sprague. 'wynped': Wyndham's Theatre, 1899: a bust on a tapering block between two seated women, one under a flying
veil, one with a lyre, with children among garlands and leaves running out to the corners. 'cowped': the Noel Coward, 1903: an oval shield under a crest, with scrolls
and bunched leaves. Outlines follow street photographs laid flat on the wall; what the photographs do not show (faces, hands) is invented.
Metres at full size; x along the wall to the right as seen, y up from the cornice, z out from the wall."""
from clubped import *
def sit(c,g,x,y,s,lean,P0,z=.20,seed=1,age='young',child=False):
    P={'spine':(g*-8,6,g*-14),'neck':(0,-4,g*-6),'head':(-g*14,-6,g*-6),'thigh.L':(g*.95,-.04,.30),'thigh.R':(g*.95,-.04,.30),'shin.L':(g*.95,-.28,.05),'shin.R':(g*.80,-.58,.10),'foot.L':(g*.85,-.35,.35),'foot.R':(g*.85,-.35,.35)};P.update(P0)
    m=who(c,P,s,(x,y,z),(g*10,2,g*lean),age=age,cloth=() if child else (3,4,8,9));J=m.j
    if not child:
        folds_(c,m,(8,9),(g*.5,-1,.1),.026,.060,.6,seed);folds_(c,m,(3,4),(g*.5,-1,0),.016,.045,.4,seed+3);h=V(x,y,z);k=J['lowerleg01.L'];q=J['lowerleg01.R']
        ribbon(c,[h+V(-g*.14*s,.16*s,.10),h+V(g*.10*s,.10*s,.20),(k+q)/2+V(0,.02,.11),(k+q)/2+V(g*.28*s,-.16*s,.10),(k+q)/2+V(g*.52*s,-.30*s,.08)],.46*s,.013,4.2,.030,.012,((0,.8,.8),(0,.6,.9),(0,.6,.9),(g*.4,.6,.8),(g*.4,.5,.8)),(.5,.9,1,1,.7),seed)
        ribbon(c,[h+V(-g*.05*s,-.02*s,.18),h+V(g*.22*s,-.12*s,.22),h+V(g*.55*s,-.20*s,.20),h+V(g*.95*s,-.24*s,.12)],.30*s,.013,3.4,.026,.012,(0,.4,.9),(.7,1,1,.6),seed+5)
    locks(c,m);return m
def lf(c,p,a,l,w,z=.06,t=.03):
    """a lobed leaf: a rib that lifts at its tip, and pairs of fingers that turn along it"""
    d=V(math.cos(a),math.sin(a),0);n=V(-d[1],d[0],0);p=V(*p,z);m=3 if l>.22 else 2
    for i in range(m):
        u=.10+.62*i/m;q=p+d*l*u+V(0,0,.01)
        for e in(-1,1):k=w*(1.15-.32*i);c.tube([q,q+d*l*.16+n*e*k*.62+V(0,0,.022),q+d*l*.34+n*e*k*.86+V(0,0,.012)],[w*.20,w*.30,w*.07],.003,4,flat=.55,axis=V(0,0,1))
    c.tube([p,p+d*l*.5+V(0,0,t+.012),p+d*l*.86+V(0,0,t+.020),p+d*l+V(0,0,t-.005)],[w*.20,w*.24,w*.20,w*.05],.003,4,flat=.7,axis=V(0,0,1))
def scroll(c,x,y,r,a0,turn,w,z=.06,eye=True):
    a=np.linspace(0,1,30);R=r*(1-.84*a**.85);w=w*.74;c.tube([(x+math.cos(a0+turn*t)*q,y+math.sin(a0+turn*t)*q,z+.055*t) for t,q in zip(a,R)],[w,w*.95,w*.75,w*.5],.003,1,flat=.9,axis=V(0,0,1),gn=3,gd=.28)
    if eye:c.ell((x,y,z+.065),(r*.17,r*.17,.04),.004)
def finish(c,tris,a=.045):
    calm(c,.6);c.crisp(1.,a,.022);c.F=np.maximum(c.F,-(np.arange(c.n[2])*c.c+c.lo[2]+.012)[None,None,:]).astype(np.float32);c.floor(0);return c.mesh(tris,.30)
def wyn(cell=.0120,tris=13000):
    c=Clay((-4.0,-.04,-.10),(4.0,1.68,.55),cell,.02)
    # the bust on its block
    c.tube([(.05,.0,.12),(.05,.34,.14),(.05,.70,.15)],[.20,.24,.30],.006,4,flat=.62,axis=V(0,0,1));c.ell((.05,.03,.12),(.33,.07,.15),.006,box=.02)
    b=who(c,{'spine':(0,0,0),'neck':(-4,-2,0),'head':(-14,-2,4),'arm.L':(.30,-.95,-.1),'arm.R':(-.30,-.95,-.1),'fore.L':(-.3,-.9,-.4),'fore.R':(.3,-.9,-.4),'thigh.L':(.05,-1,-.5),'thigh.R':(-.05,-1,-.5)},1.36,(.05,.33,.02),(0,0,0),cloth=(3,4));locks(c,b)
    ribbon(c,[V(-.34,1.00,.14),V(-.12,.82,.27),V(.12,.72,.30),V(.34,.72,.24),V(.46,.86,.10)],.26,.014,3.2,.030,.012,(0,.25,1),(.5,1,1,1,.5),4)
    ribbon(c,[V(-.30,.86,.16),V(-.20,.62,.24),V(-.14,.36,.22),V(-.18,.08,.20)],.20,.013,2.4,.028,.012,(0,.1,1),(.6,1,1,1.1),9)
    # left: a seated woman, her veil blown to an arch behind her
    l=sit(c,-1,-.98,.27,1.10,30,{'arm.R':(-.78,.20,.42),'fore.R':(-.74,.30,.05),'hand.R':(-.7,.3,.1,0),'arm.L':(.30,-.88,.36),'fore.L':(.50,-.52,.55),'hand.L':(.6,-.4,.4,0)},z=.17,seed=11)
    ribbon(c,[V(-.46,1.27,.07),V(-.80,1.25,.08),V(-1.12,1.11,.10),V(-1.40,.92,.12),V(-1.66,.66,.12),V(-1.86,.52,.10)],.19,.014,2.6,.028,.012,(0,0,1),(.5,.9,1,1,1,.5),6)
    # right: a woman with a lyre on her knee
    r=sit(c,1,.90,.30,1.08,20,{'arm.L':(.62,-.60,.50),'fore.L':(.62,.52,.35),'hand.L':(.6,.5,.3,0),'arm.R':(-.14,-.84,.50),'fore.R':(.86,-.05,.50),'hand.R':(.9,.1,.4,0)},z=.17,seed=14)
    L=1.22
    for g in(-1,1):c.tube([(L+g*.05,.50,.36),(L+g*.17,.62,.37),(L+g*.13,.80,.37),(L+g*.19,.96,.37)],[.030,.036,.026,.034],.005,5,gn=3,gd=.3)
    c.tube([(L-.15,.92,.37),(L+.15,.92,.37)],.020,.004,1);c.ell((L,.49,.36),(.12,.055,.06),.006)
    for i in range(5):c.tube([(L-.08+.04*i,.52,.38),(L-.08+.04*i,.92,.39)],.009,.001,1)
    # children among garlands
    for g,X,Y,S,a in((-1,-2.10,.22,1.02,1),(1,2.06,.22,1.06,0)):
        k=sit(c,g,X,Y,S,38,{('arm.R' if g<0 else 'arm.L'):(g*.75,.20,.45),('fore.R' if g<0 else 'fore.L'):(g*.70,.50,.30),('arm.L' if g<0 else 'arm.R'):(-g*.5,-.5,.6),('fore.L' if g<0 else 'fore.R'):(-g*.6,.3,.5)},z=.18,seed=30+g,age='child',child=True)
    for g in(-1,1):
        P=[(g*(1.5+i*.16),.17-.11*math.sin(i/10*math.pi*2)**2+.05*(i%2),.22-.008*i) for i in range(12)]
        for i,p in enumerate(P):
            q=.056-.0024*i;[c.ell((p[0]+.06*math.cos(j*2.1+i),p[1]+.05*math.sin(j*2.1+i),p[2]-.02),(q,q,q),.004) for j in range(3)];lf(c,(p[0],p[1]+.01),1.57+g*1.1*math.sin(i*2.1),.27-.010*i,.085,.15,.03)
        for i,(x,y,ln) in enumerate(((1.52,.52,.36),(1.70,.66,.34),(2.45,.50,.36),(2.62,.34,.38),(2.86,.30,.34),(3.05,.16,.34),(3.30,.12,.30),(3.48,.05,.28))):lf(c,(g*x,y),(.35 if g>0 else math.pi-.35)-(g*.25*(i%2)),ln,.115,.09,.04)
        scroll(c,g*2.74,.24,.17,1.57,-g*7.5,.038);scroll(c,g*3.18,.17,.10,1.57,-g*7.0,.028)
        c.tube([(g*1.55,.10,.10),(g*2.2,.06,.12),(g*2.9,.05,.10),(g*3.55,.035,.06)],[.07,.065,.05,.02],.01,6)
    return finish(c,tris)
def cow(cell=.0115,tris=8000):
    c=Clay((-3.9,-.04,-.08),(3.9,2.15,.42),cell,.015)
    # shield: a swelling oval in a rolled frame
    a=np.linspace(0,2*math.pi,40);c.ell((0,.92,.07),(.33,.46,.115),.006)
    c.tube([(math.sin(t)*.40,.92+math.cos(t)*.54,.10) for t in a],.055,.005,1);c.tube([(math.sin(t)*.50,.92+math.cos(t)*.62,.05) for t in a],[.06],.008,1)
    for g in(-1,1):
        c.tube([(g*.10,1.50,.12),(g*.34,1.52,.13),(g*.56,1.36,.12),(g*.60,1.12,.10)],[.05,.07,.065,.03],.005,6,gn=3,gd=.3);scroll(c,g*.56,1.42,.13,2.6 if g<0 else .54,g*7,.045,.09)
        c.tube([(g*.58,1.10,.08),(g*.70,.80,.10),(g*.62,.48,.10),(g*.40,.26,.11),(g*.12,.22,.12)],[.03,.065,.072,.065,.04],.005,6,gn=3,gd=.3);scroll(c,g*.60,.36,.15,-1.57,g*7.5,.05,.08)
        for i,(x,y,an,l) in enumerate(((.66,1.24,.5,.30),(.72,.98,.15,.30),(.72,.62,-.25,.30),(.30,.18,-.5,.28),(.26,1.62,1.1,.26))):lf(c,(g*x,y),an if g>0 else math.pi-an,l,.10)
    # crest: a shell-haired mask
    c.ell((0,1.72,.11),(.13,.17,.11),.01);c.ell((0,1.70,.20),(.028,.055,.04),.008);c.ell((0,1.615,.17),(.05,.016,.03),.006)
    for g in(-1,1):c.ell((g*.05,1.755,.185),(.026,.014,.02),.003,sub=True);c.ell((g*.05,1.785,.19),(.04,.014,.022),.006)
    for i in range(9):t=math.radians(-20+i*27.5);c.tube([(math.cos(t)*.12,1.74+math.sin(t)*.13,.12),(math.cos(t)*.20,1.76+math.sin(t)*.20,.14),(math.cos(t)*.25,1.76+math.sin(t)*.25,.09)],[.03,.045,.02],.004,4)
    for g in(-1,1):
        A=lambda t:t if g>0 else math.pi-t
        # bunch of leaves beside the shield, then three scrolls growing smaller
        for i in range(11):t=.1+i*.56;lf(c,(g*(1.16+.05*math.cos(t)),.66+.05*math.sin(t)),A(t),.34+.07*math.sin(i*2.3),.115,.07+.006*(i%3))
        for i in range(7):t=.3+i*.9;lf(c,(g*1.16,.66),A(t),.20,.085,.13)
        c.ell((g*1.16,.66,.15),(.075,.075,.06),.01)
        scroll(c,g*1.02,1.24,.17,A(-1.2),g*7.5,.05);scroll(c,g*1.66,.98,.16,A(-1.9),g*7.2,.045);scroll(c,g*1.74,.38,.20,A(1.9),-g*7.6,.052);scroll(c,g*2.34,.46,.19,A(-2.0),g*7.4,.048);scroll(c,g*2.86,.26,.13,A(2.0),-g*7.2,.036)
        c.tube([(g*.95,.14,.06),(g*1.35,.20,.08),(g*1.72,.14,.09),(g*2.10,.24,.08),(g*2.45,.16,.07),(g*2.95,.10,.07),(g*3.50,.06,.05)],[.05,.06,.055,.05,.045,.035,.012],.01,7)
        for P in([(1.16,.72),(1.30,1.00),(1.52,1.20)],[(1.24,.74),(1.60,.78),(1.98,.90)],[(1.30,.62),(1.80,.62),(2.12,.70)],[(2.02,.20),(2.36,.28),(2.68,.46)],[(2.60,.14),(2.90,.18),(3.16,.30)]):c.tube([(g*x,y,.07) for x,y in P],[.034,.030,.018],.006,5)
        for i,(x,y,an,l) in enumerate(((1.42,1.16,.55,.34),(1.86,.84,.25,.32),(2.02,.62,.6,.24),(2.06,.10,-.1,.30),(2.58,.40,.35,.28),(2.62,.06,.1,.28),(3.02,.22,.25,.30),(3.24,.05,.05,.34),(1.50,.24,2.3,.24),(.96,.96,1.9,.26))):lf(c,(g*x,y),A(an),l,.095)
    return finish(c,tris,.04)
if __name__=='__main__':
    for k in sys.argv[2:] or('wynped','cowped'):save(k,dict(wynped=wyn,cowped=cow)[k](),sys.argv[1],.03)
