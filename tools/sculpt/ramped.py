"""The carving in the great pediment of the Royal Academy of Music: a draped woman with a pipe on the left and a man with a lyre on the right, seated on rocks each side of an oval window; a crown over a blank tablet between them, fruit and leaves hanging below.
Metres; x from the middle of the front, y from the pediment's floor, z out from the wall. Places of heads, feet, crown, lyre and garland taken from two matched photographs."""
from vicmem import *
def leafy(c,pts,r,seed,n=3):
    g=np.random.default_rng(seed)
    for p in pts:
        for i in range(n):
            a=g.uniform(0,6.28);d=V(math.cos(a),math.sin(a),.5);q=V(*p);c.tube([q,q+d*r*.9+V(0,0,r*.3),q+d*r*1.7],[r*.25,r*.45,r*.08],.012,4,flat=.45,axis=(0,0,1),gn=2,gd=.3)
        c.ell(p,(r*.55,r*.55,r*.5),.012)
def ped(cell=.0165,tris=7000):
    c=Clay((-2.85,-.86,-.16),(2.85,2.32,.95),cell,.04);k=1.60
    P={'spine':(6,0,3),'neck':(4,0,0),'curl.L':(25,40,50,55,58),'curl.R':(10,25,30,32,34),'hand.L':(.5,.5,.5,0),'hand.R':(-.9,-.1,.3,0),'foot.L':(-.3,-.5,.8),'foot.R':(-.5,-.5,.7)}
    w=place(c,P,(.10,1,.06),(.20,0,1),(.05,1,.06),(.55,-.05,.85),(-1.66,.84,.16),k,{'R':(V(-2.18,1.22,.30),(-.5,-.6,-.1)),'L':(V(-1.02,1.16,.56),(.5,-.8,.5)),'fL':(V(-1.52,.20,.50),(.8,.5,.75)),'fR':(V(-1.90,.18,.44),(.1,.6,1))},sex='female',age='young',muscle='averagemuscle')
    body=w.body.astype(np.float32).copy();T=lambda *p:w.trunk([p])[0];H=lambda *p:w.at('head',p);J=w.j
    c.F=np.full_like(c.F,1e3);c.F=np.minimum(w.pad({3:.018,4:.022,8:.03,9:.03},.02),body+.004).astype(np.float32);LF=np.where(np.isin(w.L,(4,8,9)),w.body,.6).astype(np.float32)-.03;c.F=join(c.F,soft(c,fall(c,LF,(0,-1,0),.10,.16),.02),.05);BF=np.where(w.L==3,w.body,.6).astype(np.float32)-.026;c.F=join(c.F,soft(c,fall(c,BF,(0,-1,0),.22,.86),.016),.03);calm(c,.8)
    pleat(c,lambda p:np.stack([(p[:,0]+1.62)*-.9,-1+0*p[:,0],.05+0*p[:,0]],1),lambda p:np.clip((p[:,1]-.92)*6,0,1)*np.clip((1.46-p[:,1])*8,0,1)*np.clip((.34-np.abs(p[:,0]+1.60))*9,0,1),.034,.075,.45,9,.3)
    pleat(c,lambda p:np.stack([-.25+0*p[:,0],-.9+0*p[:,0],.2+0*p[:,0]],1),lambda p:np.clip((.95-p[:,1])*4,0,1),.030,.10,.7,4,.3)
    kn=J['lowerleg01.L'];hp=J['upperleg01.R']
    for i in range(7):
        u=i/6;a=hp+V(-.05,.10-.12*u,.22-.02*i);b=kn+V(.02-.10*u,-.03-.16*u,.06);m=(a+b)/2+V(.0,-.10-.14*u,.10);c.tube([a,m,b],[.02,.034,.018],.02,6)
    for i in range(6):x=-1.98+.15*i;c.tube([V(x+.10,.78,.56),V(x+.04,.45,.62),V(x-.02+.03*math.sin(i*2),.14,.55)],[.018,.035,.045],.018,5)
    c.tube([T(-.13,1.10,.09),T(0,1.07,.13),T(.13,1.10,.09)],.022,.01,4)
    woman=c.copy();B=np.minimum(woman,np.where(np.isin(w.L,(1,2,5,6,7,10)),body,1e3)).astype(np.float32);c.F=B;coif(c,w,(0,1.69,-.085),.040);face(c,w,1.)
    # her pipe, and the double pipe under the other hand
    c.tube([V(-1.22,.92,.66),V(-.60,1.42,.52)],[.045,.030],.006,2);c.tube([V(-1.95,1.34,.30),V(-2.66,1.44,.20)],[.030,.060],.006,2);c.tube([V(-1.98,1.20,.34),V(-2.60,1.20,.26)],[.030,.062],.006,2)
    left=c.copy()
    c.F=np.full_like(c.F,1e3)
    P={'spine':(2,0,-4),'neck':(0,0,0),'curl.L':(15,30,38,42,45),'curl.R':(25,45,55,58,60),'hand.R':(.2,-.5,.7,0),'hand.L':(.8,-.4,.3,0),'foot.L':(.5,-.5,.7),'foot.R':(-.15,-.45,1)}
    m=place(c,P,(-.06,1,.06),(-.06,0,1),(-.03,1,.06),(.42,-.06,.9),(1.38,.84,.14),k,{'R':(V(.93,1.14,.52),(-.9,-.3,.2)),'L':(V(2.02,1.30,.38),(.5,-.7,.1)),'fR':(V(1.14,.17,.52),(-.12,.5,1)),'fL':(V(1.74,.26,.42),(.85,.4,.7))},sex='male',age='young',muscle='maxmuscle')
    J=m.j;body=m.body.astype(np.float32).copy();c.F=body.copy();kn=J['lowerleg01.L'];hL=J['upperleg01.L'];hR=J['upperleg01.R'];T=lambda *p:m.trunk([p])[0]
    # cloth over his lap and the turned leg, the near shin bare
    ribbon(c,[hR+V(-.14,.16,.14),hR+V(.10,.08,.30),(hL+kn)/2+V(0,.14,.14),kn+V(.10,.06,.04),kn+V(.14,-.30,.02),kn+V(.02,-.58,-.04)],.52,.026,4,.045,.02,((0,.5,1),(.2,.8,.6),(1,.4,.4)),(.5,.8,1.1,1.2,1.1,.8),8)
    for i in range(6):a=hL+V(-.05+.05*i,-.02-.05*i,.24);b=kn+V(-.02,-.10-.09*i,.10);c.tube([a,(a+b)/2+V(-.05,-.12,.06),b],[.018,.032,.016],.02,5)
    curls(m,110,.055,6);face(c,m,1.)
    c.tube([V(.66,2.02,.34),V(.94,1.16,.58),V(1.0,.90,.60)],[.030,.030,.045],.006,4)
    # the lyre: a tortoise body, two horns and a yoke
    o=V(2.20,1.02,.14);c.ell(o,(.42,.50,.10),.01,(0,0,-18),box=.04);c.ell(o+V(0,0,.08),(.30,.38,.07),.01,(0,0,-18))
    for g in(-1,1):c.tube([o+V(g*.24,.34,.05),o+V(.10+g*.36,.58,.07),o+V(.18+g*.26,.82,.06)],[.06,.05,.035],.01,5)
    c.tube([o+V(-.14,.76,.08),o+V(.46,.80,.08)],.032,.006,2)
    for i in range(5):c.tube([o+V(-.10+.06*i,-.1,.16),o+V(.02+.07*i,.76,.09)],.008,.002,2)
    c.F=np.minimum(c.F,left).astype(np.float32)
    # rocks under them, a curled frond behind her
    g=np.random.default_rng(3)
    for x0,x1 in((-2.35,-1.15),(.95,2.35)):
        for i in range(15):x=g.uniform(x0,x1);hh=g.uniform(.12,.62);c.ell((x,hh,.06+.1*g.random()),(g.uniform(.16,.28),g.uniform(.12,.2),g.uniform(.14,.24)),.05,(g.uniform(-30,30),0,g.uniform(-30,30)),box=.03)
    c.tube([V(-2.36,.12,.16)+V(math.cos(a),math.sin(a),0)*(.05+.055*a)+V(0,.78,.06) for a in np.linspace(0,7.2,26)],[.05]*25+[.06],.012,4);leafy(c,[(-2.45,.45,.16),(-2.30,.25,.22),(-2.10,.18,.26),(-2.52,.70,.14)],.12,5)
    leafy(c,[(.62,.50,.26),(.74,.72,.24),(.84,.48,.30),(.66,.28,.28),(.86,.90,.20),(-.72,.62,.16),(-.62,.42,.2)],.115,6)
    # tablet, crown, fruit and leaves below
    slab(c,(.06,.34,.14),(.50,.25,.10),.01,(0,-12,0),.02);c.tube([V(-.46,.62,.20),V(.10,.66,.24),V(.58,.60,.20)],.04,.01,4)
    o=V(-.06,.70,.24);c.tube([o+V(math.sin(a)*.24,0,math.cos(a)*.13) for a in np.linspace(0,6.283,30)],.035,.006,2)
    for a in np.linspace(-1.5,1.5,5):c.tube([o+V(math.sin(a)*.24,.02,math.cos(a)*.13),o+V(math.sin(a)*.30,.16,math.cos(a)*.16),o+V(math.sin(a)*.14,.29,math.cos(a)*.08),o+V(0,.30,0)],.024,.006,5)
    c.ell(o+V(0,.12,0),(.20,.13,.10),.01);c.ell(o+V(0,.35,0),(.045,.05,.045),.004)
    leafy(c,[(-.50,.02,.16),(-.36,-.12,.18),(-.20,-.24,.2),(-.02,-.34,.22),(.16,-.24,.2),(.34,-.12,.18),(.50,.03,.16),(-.10,-.50,.18),(.06,-.52,.18),(-.02,-.66,.14),(-.16,-.08,.2),(.1,-.1,.22)],.105,7)
    c.crisp(.9,.035,.014);z=c.lo[2]+np.arange(c.n[2])*c.c;c.F=np.maximum(c.F,(-.10-z)[None,None,:]).astype(np.float32)
    return c.mesh(tris,.35)
if __name__=='__main__':save('ramped',ped(),os.path.dirname(os.path.abspath(__file__))+'/../../mesh')
