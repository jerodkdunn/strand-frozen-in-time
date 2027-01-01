"""The eagle of Grosvenor Square (Theodore Roszak, 1960): wings spread eleven metres, head turned to its right and bent over the edge, on a garland of shells and leaves.
Placed from photographs 17, 24 and 36. Space: metres on the building divided by three; x to the viewer's right (north), y up from the ledge, z toward the square."""
import sys,math,numpy as np
from clay import Clay,save,spline
from eros import lay,bez
V=lambda *p:np.array(p,float);K=3.
def eagle(tris=18000,cell=.0078):
    c=Clay((-1.93,-.06,-.42),(1.93,1.0,.24),cell,.02);g=np.random.default_rng(11);r=lambda a,b:a+(b-a)*g.random()
    def T(P,R,k=.03,**o):c.tube(np.asarray(P,float)/K,np.asarray(R,float)/K,k/K,**o)
    def E(p,q,k=.03,**o):c.ell(V(*p)/K,V(*q)/K,k/K,**o)
    for s in(-1,1):
        m=lambda P:np.asarray(P,float)*[s,1,1]
        L=bez(m([(.35,1.78,-.50),(.9,2.02,-.25),(1.5,2.28,.08),(2.05,2.36,.27),(3.0,2.44,.27),(4.0,2.50,.17),(5.5,2.72,.05)]),120)
        R=bez(m([(.45,1.15,-.62),(1.0,.88,-.68),(1.7,.80,-.72),(2.6,.98,-.72),(3.3,1.35,-.66),(3.85,1.60,-.58),(4.45,1.95,-.44),(4.86,2.25,-.30)]),120)
        at=lambda A,u:A[int(np.clip(u,0,1)*119)]
        def skin(u,v,d=0.):   # u out along the wing, v from the front edge to the back; the wing is a scoop that opens forward and down
            a=at(L,u*.74);b=at(R,u);p=a+(b-a)*v;h=np.linalg.norm(b-a)*.17*max(0,4*v*(1-v))**.8;n=V(s*-.10,.45,-.88);return p+n*(h-d)
        G=np.array([[skin(u,v) for v in np.linspace(0,1,15)] for u in np.linspace(0,1,46)]);t=np.interp(np.linspace(0,1,15),[0,.5,1],[.085,.05,.036])[None,:]*np.ones((46,1));lay(c,G/K,t/K,.01)
        # the two fingers of the wing tip
        T([at(L,.60),at(L,.78),at(L,.90),at(L,1)]+V(0,-.02,-.02),[.13,.15,.11,.02],.03,flat=.42,axis=(0,.35,1))
        T([skin(.62,.45),skin(.8,.55),(at(R,.93)+at(L,.77))*.5+V(s*.12,-.1,-.05),at(R,1)+V(s*.02,0,0)],[.10,.20,.16,.02],.03,flat=.30,axis=(0,.35,1))
        # the arm: a thick rolled edge, swollen at the wrist
        T([at(L,u) for u in np.linspace(0,1,13)]+V(0,-.05,-.04),[.25,.22,.20,.20,.215,.205,.18,.15,.125,.10,.08,.055,.02],.06,flat=.85,axis=(0,.2,1))
        # long flight feathers, underneath and on top
        for i in range(11):
            q=(i+.5)/11;u1=.40+.60*q
            for sd,w in((1,.085),(-1,.075)):
                P=[skin(.20+.34*q,.22+.16*q,sd*.045),skin(.36+.36*q,.52,sd*.05),skin(u1-.06,.82,sd*.045),skin(u1,1.0+.04*(i%2),sd*.02)]
                T(P,[w*.6,w,w*.95,.02],.012,flat=.40,axis=(s*-.1,.45,-.88))
        T([skin(.55,.62,.05),skin(.64,.9,.03),m([(3.95,1.42,-.56)])[0],m([(4.15,1.46,-.52)])[0]],[.07,.10,.07,.010],.02,flat=.35,axis=(0,.4,-.9))
        # short feathers near the body: torn, curling leaves that stand away from the wing
        for i in range(30):
            u=r(.02,.56);v=r(.22,.80);p=skin(u,v,.02);q=skin(min(1,u+r(.05,.13)),min(1.04,v+r(.14,.26)),r(.10,.24));e=q+V(s*r(.16,.42),r(-.16,.06),r(.02,.26));w=r(.075,.125);h=V(s*r(-.5,.1),.5,-.8)
            T([p,(p+q)/2+V(0,-.02,r(.05,.14)),q,(q+e)/2+V(0,-r(0,.05),0),e],[w*.6,w,w*.95,w*.6,.010],.012,flat=.26,axis=h)
            T([(p+q)/2+V(0,-.03,.10),q+V(0,-.02,.05),(q+e)/2+V(0,-.02,.04)],[.022,.022,.010],.01)
        for i in range(12):   # ragged lower edge
            u=.04+.50*i/11;p=skin(u,.80,0);q=skin(min(1,u+.05),1.,0)+V(s*r(.02,.14),-r(.06,.20),r(-.05,.08));T([p,(p+q)/2,q],[.11,.10,.008],.015,flat=.28,axis=(0,.3,-.95))
        for u,v,a in((.10,.52,.085),(.19,.80,.10),(.27,.58,.07),(.36,.86,.075)):   # the wing is pierced
            p=skin(u,v);E(p,(a,a*1.5,.35),.04,sub=True)
            T([p+V(math.cos(w)*a*1.15,math.sin(w)*a*1.65,.03) for w in np.linspace(.6,5.6,9)],[.03]*9,.02)
        for i in range(16):   # back of the wing by the shoulder
            u=r(.0,.45);v=r(.12,.6);p=skin(u,v,-.03);q=skin(min(1,u+.10),min(1,v+.28),-.05);T([p,(p+q)/2+V(0,.03,-.03),q],[.06,.085,.015],.015,flat=.4,axis=(0,.45,-.88))
    # ---- body, hunched shoulders, thighs, tail
    E((.10,1.32,-.52),(.62,.50,.42),.10,ypr=(0,0,-8));E((.05,1.05,-.55),(.50,.42,.36),.10)
    T([(-.62,1.28,-.20),(-.42,1.60,-.24),(-.02,1.71,-.16),(.38,1.60,.02),(.62,1.33,.06),(.66,1.08,-.06)],[.25,.28,.285,.27,.22,.12],.08)
    T([(-.40,1.10,-.45),(-.62,.80,-.48),(-.82,.45,-.46),(-.92,.14,-.40)],[.32,.27,.17,.17],.07);T([(.22,1.05,-.45),(.16,.68,-.38),(.16,.38,-.32),(.20,.16,-.26)],[.36,.28,.17,.18],.07)
    for A,n in(((-.58,.86,-.24),8),((.18,.74,-.12),9)):
        for i in range(n):
            a=V(*A)+V(r(-.25,.25),r(-.22,.22),r(-.04,.04));T([a,a+V(r(-.08,.04),-.14,.03),a+V(r(-.12,.08),-.30,r(-.02,.06))],[.06,.07,.012],.02,flat=.5,axis=(0,0,1))
    for j,(ex,ey,ez) in enumerate(((2.05,1.55,-.42),(2.10,1.32,-.34),(1.98,1.12,-.36),(1.78,.95,-.38),(1.52,.80,-.40),(1.22,.68,-.42),(.92,.62,-.46))):
        a=V(.42,1.18-.05*j,-.50);b=V(ex,ey,ez);T([a,a+(b-a)*.4+V(0,.06,.10),a+(b-a)*.78+V(0,.02,.08),b],[.12,.15,.13,.025],.02,flat=.42,axis=(0,.25,1));T([a+(b-a)*.45+V(0,.06,.17),b+V(-.25,.02,.14),b+V(.05,.06,.10)],[.05,.055,.015],.015,flat=.6,axis=(0,.2,1))
    T([(.3,1.0,-.75),(.35,.75,-1.0),(.35,.55,-1.15)],[.35,.30,.10],.05,flat=.4,axis=(0,.7,.7))
    # ---- head: a flat brow and a long hooked beak, looking down over the ledge
    T([(-.22,1.55,-.12),(-.50,1.43,-.03),(-.72,1.29,.02)],[.26,.235,.20],.07);E((-.70,1.28,.02),(.28,.17,.19),.05,ypr=(0,0,38))
    T([(-.80,1.23,.02),(-1.02,1.10,.02),(-1.22,.93,.01),(-1.33,.74,.0),(-1.36,.58,.0)],[.165,.150,.115,.065,.010],.025,flat=.70,axis=(.3,-.3,1))
    T([(-.74,1.10,.02),(-.95,.965,.02),(-1.12,.84,.01)],[.11,.075,.012],.012,flat=.8,axis=(0,0,1))
    for sz in(-1,1):
        z=.02+.165*sz;T([(-.48,1.47,z*.9),(-.68,1.385,z+.03*sz),(-.90,1.235,z-.01*sz)],[.05,.062,.02],.015);E((-.745,1.270,z+.03*sz),(.06,.048,.05),.010,sub=True);E((-.745,1.268,z+.012*sz),(.036,.036,.036),.004);E((-1.00,1.155,.02+.135*sz),(.035,.016,.05),.01,sub=True)
        c.score([V(-.66,1.13,z)/K,V(-.86,1.07,z-.01*sz)/K,V(-1.02,.97,z-.04*sz)/K,V(-1.16,.84,.01+.06*sz)/K],.022,.016,.004)
    for i in range(16):   # hackles, from the brow back over the shoulders
        q=r(0,1);a=bez([(-.60,1.50,-.02),(-.30,1.86,.0),(.10,1.95,.06),(.50,1.78,.22),(.78,1.40,.24)],40)[int(q*39)]+V(r(-.05,.05),r(-.34,.02),r(-.10,.12));a=c.skin(a/K)[0]*K;d=V(.16,-.03,.0) if q>.3 else V(.10,.10,0)
        T([a,a+d*.6+V(0,-.02,.015),a+d*1.25+V(0,-.05,0)],[.045,.055,.01],.02,flat=.35,axis=(0,.4,1))
    # ---- feet
    for x,y,z in((-.94,.20,-.28),(.20,.22,-.14)):
        for dx,dz in((-.26,.16),(-.02,.28),(.24,.18)):
            T([(x,y+.06,z-.05),(x+dx*.6,y+.20,z+dz*.55),(x+dx,y+.10,z+dz),(x+dx*1.15,y-.10,z+dz*1.15)],[.10,.085,.065,.012],.03)
    # ---- the garland: a bed with a scroll at either end, shells, cones and leaves heaped over it
    E((0,.05,-.22),(1.56,.12,.24),.04,box=.05)
    T([(-1.62,.02,-.30),(-1.66,.25,-.30),(-1.58,.52,-.30)],[.10,.085,.06],.03,flat=1.0);E((-1.48,.22,-.30),(.13,.26,.26),.03,box=.05);E((1.52,.14,-.28),(.14,.15,.28),.03,box=.05);T([(1.60,.0,-.02),(1.72,.16,-.02),(1.62,.30,-.02),(1.50,.22,-.02)],[.05]*4,.02)
    for i in range(70):
        x=r(-1.28,1.42);z=r(-.30,.10);y=.10+.20*r(0,1)*(1-abs(x)/2.2)+(.05 if z<-.1 else 0);a=r(0,6.28);l=r(.12,.26);d=V(math.cos(a)*l,r(.0,.20),math.sin(a)*l*.6+.04)
        T([(x,y,z),V(x,y,z)+d*.55+V(0,.05,0),V(x,y,z)+d],[.05,.065,.012],.012,flat=.45,axis=(-d[2],.8,d[0]))
    for x,y,z,a in((-.72,.16,.10,.10),(-.30,.17,.16,.12),(.06,.12,.20,.15),(.50,.12,.20,.16),(.92,.13,.16,.12),(1.22,.15,.10,.09)):   # shells with their mouths to the square
        E((x,y,z-.08),(a*1.15,a*1.1,.16),.03);E((x,y,z+.07),(a*.72,a*.68,.15),.01,sub=True);T([(x+math.cos(w)*a*.95,y+math.sin(w)*a*.92,z+.02) for w in np.linspace(0,6.1,11)],[.026]*11,.01)
    for i in range(26):
        x=r(-1.2,1.35);E((x,r(.14,.34)*(1-abs(x)/4),r(-.05,.16)),(r(.035,.07),)*3,.01)
    T([(-1.25,.50,-.10),(-.95,.42,.0),(-.55,.34,.05)],[.03,.055,.03],.02);T([(1.0,.25,.0),(1.25,.34,.05),(1.48,.50,.05)],[.03,.055,.02],.02)
    from scipy.ndimage import gaussian_filter as gf
    c.F=gf(c.F,.6,truncate=2.5);N=gf(g.standard_normal(c.F.shape).astype(np.float32),1.5);N/=N.std();c.F+=(np.clip(N-.4,0,2.4)*.0011*(np.abs(c.F)<.03)).astype(np.float32);c.crisp(1.3,.014,.008)
    return c.mesh(tris,.22,focus=[((-.32,.36,0),.16,1.7)])
if __name__=='__main__':
    import time;t=time.time();save('roseagle',eagle(int(sys.argv[2]) if len(sys.argv)>2 else 60000),sys.argv[1],.03);print(round(time.time()-t),'s')
