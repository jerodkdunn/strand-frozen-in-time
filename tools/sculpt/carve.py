"""Column pedestal reliefs, Charles I's carved trophies, and the acanthus capital (one quarter, used four times)."""
from fig import *
def man(c,x,y,h,lean=0,arm=(0,0),z=0,hat=False,face=1,crouch=0,rs=1.,coat=False):
    """relief figure standing at x,y, h tall, bodies leaning lean deg; arms: angles up from hanging"""
    a=math.radians(lean);R=np.array([[math.cos(a),math.sin(a),0],[-math.sin(a),math.cos(a),0],[0,0,1]]);o=(c.off.copy(),c.R.copy());c.frame(V(x,y,z),R);s=h/1.8*rs;W=1.28;q=lambda *P:[V(*p)*s for p in P];k=.02*s;H=1.8-.45*crouch
    hip=V(0,.95-.42*crouch,.05);c.tube(q(hip,(0,H-.42,.10)),V(.155,.175)*s*1.12,k*2,flat=.8,axis=(0,0,1));c.ell(V(0,H-.13,.17)*s,V(.092,.118,.105)*s,k);c.tube(q((0,H-.36,.10),(0,H-.2,.13)),.055*s,k);c.ell(V(.02*face,H-.15,.265)*s,V(.02,.03,.03)*s,k*.5)
    st=.17+.12*crouch
    for g in(-1,1):
        kn=V(g*st*.9+.10*face*crouch,.50-.10*crouch,.13+.10*crouch);ft=V(g*st*1.25,.05,.06);c.tube(q(hip+V(g*.08,0,0),kn),V(.10,.075)*s*W,k);c.tube(q(kn,ft,ft+V(.13*face,-.01,.03)),V(.068,.045,.045)*s*W,k)
        u=math.radians(arm[0 if g<0 else 1]);S=V(g*.20,H-.40,.12);e=S+V(g*math.sin(u)*.29,-math.cos(u)*.29,.07);w=e+V(g*math.sin(u*1.35)*.26-.05*g,-math.cos(u*1.35)*.26,.05);c.tube(q(S,e,w),V(.062,.050,.040)*s*W,k);c.ell(w*s,V(.045,.05,.04)*s,k*.6)
    if coat:
        for g in(-1,1):c.tube(q(hip+V(g*.09,.10,.02),hip+V(g*.17,-.18,.03),hip+V(g*.22,-.42,.0)),V(.12,.13,.09)*s,k,flat=.7,axis=(0,0,1));c.tube(q((g*.05,H-.34,.24),(g*.09,H-.62,.25),(g*.15,H-.95,.20)),V(.014,.016,.012)*s,.006,3)
    for i in range(4):c.tube(q((-.11+.075*i,.92-.38*crouch,.19),(-.10+.07*i,1.15-.38*crouch,.215),(-.06+.05*i,H-.50,.23)),V(.006,.016,.006)*s,.008,3)
    if hat:c.tube(q((-.17,H-.06,.17),(0,H-.0,.24),(.17,H-.06,.17)),V(.03,.055,.03)*s,k*.6)
    c.frame(*o)
def relief(n,cell=.0150,tris=7000):
    """4.3 m square bronze; n picks one of the four battles"""
    c=Clay((-2.2,-2.25,-.14),(2.2,2.25,.56),cell,.04);g=np.random.default_rng(20+n)
    c.ell((0,0,-.06),(2.12,2.17,.05),0,box=.01)
    # rigging, spars, sails and smoke behind
    for i in range(5):
        x=-1.7+.85*i+g.random()*.3;c.tube([(x,-.2,.0),(x+.1*g.normal(),2.05,.02)],[.05,.035],.01,3)
        c.tube([(x-.6,1.35+.4*g.random(),.03),(x+.6,1.45+.4*g.random(),.03)],.035,.01,2)
        for j in range(4):c.tube([(x+.02*j,1.9,.02),(x+(.3+.22*j)*(1 if i%2 else -1),-.1,.0)],.016,.004,2)
    for x,w in((-1.2,.55),(.35,.7),(1.55,.4)):c.ell((x,1.45,-.02),(w,.42,.10),.05,(0,0,8));[c.cut('tube',[(x+w*u,1.85,.12),(x+w*u*1.1+.08,1.05,.12)],.012,.05) for u in(-.6,-.2,.2,.6)]
    for i in range(16):x=g.uniform(-2,2);y=g.uniform(.5,2);c.ell((x,y,-.02),(.22+.15*g.random(),.16,.06),.06,(0,0,g.uniform(-40,40)))
    # a crowded deck: big overlapping figures in low relief, the farther ones shallower
    for i,x in enumerate(np.linspace(-1.7,1.7,7)):man(c,x+g.normal()*.06,-.95+.2*g.random(),2.15,g.uniform(-9,9),(g.uniform(5,70),g.uniform(5,150)),-.10,g.random()<.5,1 if x<0 else -1,coat=True)
    for i,x in enumerate(np.linspace(-1.35,1.35,4)):man(c,x+g.normal()*.10,-1.62+.1*g.random(),2.45,(-14 if x>0 else 14)+g.uniform(-9,9),(g.uniform(20,60),g.uniform(30,140)),.0,g.random()<.3,1 if x<0 else -1,crouch=.45*g.random(),coat=True)
    for x,y,l,f in((-1.25,-1.95,-58,1),(.95,-1.98,58,-1)):man(c,x,y,2.1,l,(50,25),.06,False,f,crouch=.6,coat=True)
    c.tube([(-.55,-1.80,.17),(.45,-1.66,.20)],[.17,.12],.02,2);c.ell((-.62,-1.82,.17),(.09,.09,.09),.02);c.ell((-.2,-1.92,.16),(.30,.09,.12),.02,box=.02)
    X=(np.arange(c.n[0])*c.c+c.lo[0])[:,None,None];Y=(np.arange(c.n[1])*c.c+c.lo[1])[None,:,None];c.F=np.maximum(c.F,np.maximum(np.abs(X)-2.06,np.abs(Y)-2.11)).astype(np.float32)
    # frame
    for a,b in(((-2.1,-2.15),(2.1,-2.15)),((2.1,-2.15),(2.1,2.15)),((2.1,2.15),(-2.1,2.15)),((-2.1,2.15),(-2.1,-2.15))):c.tube([(*a,.02),(*b,.02)],.07,.01,2)
    c.F=np.maximum(c.F,(-.06-(np.arange(c.n[2])*c.c+c.lo[2]))[None,None,:]).astype(np.float32);c.crisp(1.5,.030,.016);return c.mesh(tris,.28,keep=lambda p:p[:,2]>-.035)
def front(m,z=-.03):
    """drop everything that faces the wall"""
    v,f=m['v'],m['f'];k=~((v[f][:,:,2]<z).all(1));f=f[k];u,i=np.unique(f,return_inverse=True);return dict(v=v[u],f=i.reshape(-1,3),n=m['n'][u],a=m['a'][u],full=m['full'])
def trophy(kind,cell=.0120,tris=6000):
    """end carving of Charles I's pedestal, 1.9 wide by 2.7 high: crowned arms held by putti (0), or arms with lion and unicorn (1)"""
    c=Clay((-1.05,-1.45,-.16),(1.05,1.55,.62),cell,.04);g=np.random.default_rng(5+kind)
    c.ell((0,0,-.12),(.86,1.34,.16),.02,box=.05)
    c.ell((0,.42,.16),(.40,.52,.14),.02);c.ell((0,.42,.24),(.33,.44,.10),.01)
    for t in np.linspace(0,6.28,19):x,y=.43*math.cos(t),.42+.56*math.sin(t);c.tube([(x*.92,y,.2),(x*1.08,y+.03,.26),(x*1.16,y-.02,.18)],[.05,.055,.03],.015,3)
    for i in range(3):
        for j in range(4):c.ell((-.16+.16*i+(j%2)*.04,.12+.19*j,.335),(.055,.065,.02),.01)
    c.tube([(0,.03,.34),(0,.80,.34)],.014,.005,2);c.tube([(-.27,.44,.34),(.27,.44,.34)],.014,.005,2)
    # crown
    for t in np.linspace(-1.3,1.3,7):x=.26*math.sin(t);z=.16+.17*math.cos(t);c.tube([(x,1.02,z),(x*1.25,1.17,z*1.05),(x*.9,1.30,z*.95),(0,1.36,.17)],[.035,.045,.036,.03],.012,4);c.ell((x*1.1,1.05,z+.03),(.032,.032,.03),.006)
    c.tube([(.28*math.sin(t),1.02,.15+.18*math.cos(t)) for t in np.linspace(-1.5,1.5,12)],.045,.01,2);c.ell((0,1.41,.17),(.05,.05,.05),.01)
    # palms, flags and drapery
    for s in(-1,1):
        for i in range(9):u=i/8;c.tube([(s*.40,-.25+.12*i,.05),(s*(.62+.10*math.sin(3*u)),.05+.13*i,.13),(s*(.82-.12*u),.32+.13*i,.05)],[.03,.055,.015],.012,4,flat=.6)
        for i in range(7):c.tube([(s*(.12+.10*i),-.30-.03*i,.20),(s*(.18+.11*i),-.62-.05*i,.30-.02*i),(s*(.10+.12*i),-.98-.03*i,.18),(s*(.16+.10*i),-1.28,.06)],[.055,.085,.075,.03],.006,5,gn=6,gd=.32)
        if kind==0:   # putto
            c.tube([(s*.60,-.20,.26),(s*.57,.12,.30),(s*.55,.28,.30)],[.12,.125,.10],.03);c.ell((s*.545,.50,.33),(.105,.12,.115),.015);c.ell((s*.545,.53,.30),(.125,.12,.115),.02)
            c.tube([(s*.60,-.20,.26),(s*.70,-.48,.38),(s*.60,-.78,.26),(s*.66,-.84,.34)],[.105,.085,.055,.045],.02);c.tube([(s*.54,-.22,.28),(s*.42,-.50,.40),(s*.44,-.80,.30),(s*.38,-.86,.38)],[.105,.085,.055,.045],.02)
            c.tube([(s*.50,.27,.33),(s*.38,.12,.42),(s*.30,.28,.42)],[.055,.048,.04],.015);c.tube([(s*.62,.27,.30),(s*.74,.48,.32),(s*.66,.72,.30)],[.055,.048,.04],.015);
            for i in range(5):c.ell((s*.545+.09*math.cos(i*1.26),.55+.08*math.sin(i*1.26),.38),(.035,.035,.03),.01)
        else:         # supporter
            c.tube([(s*.66,-.55,.22),(s*.60,-.10,.30),(s*.58,.28,.30),(s*.52,.52,.32)],[.15,.135,.15,.11],.04);c.ell((s*.46,.66,.36),(.12,.12,.15),.02,(-s*40,0,0));c.ell((s*.38,.60,.46),(.06,.06,.08),.02)
            c.tube([(s*.56,.22,.36),(s*.38,.18,.44),(s*.32,.32,.40)],[.065,.05,.05],.02);c.tube([(s*.66,-.55,.26),(s*.48,-.70,.42),(s*.52,-.98,.30),(s*.40,-1.02,.36)],[.13,.09,.06,.06],.02)
            for i in range(9):c.tube([(s*(.62-.02*i*.3),.70-.07*i,.36),(s*(.70+.02*math.sin(i)),.58-.07*i,.34),(s*(.70),.44-.07*i,.30)],[.03,.04,.012],.012,3)
        c.tube([(s*.10,-.72,.34),(s*.30,-1.05,.34),(s*.22,-1.28,.22)],[.12,.11,.09],.03);c.ell((s*.32,-1.22,.24),(.14,.12,.14),.02)
    if kind==0:c.ell((0,-.62,.30),(.17,.20,.15),.02);c.ell((0,-.60,.42),(.06,.10,.05),.02);[c.tube([(x*.1,-.80,.36),(x*.14,-1.0,.40),(x*.10,-1.25,.28)],[.035,.045,.02],.012,3) for x in(-2,-1,0,1,2)]
    else:[c.tube([(x*.16,-.42,.34),(x*.20,-.68,.42),(x*.12,-.95,.36),(x*.17,-1.25,.20)],[.055,.08,.07,.03],.005,4,gn=6,gd=.32) for x in(-2,-1,0,1,2)]
    c.F=np.maximum(c.F,(-.10-(np.arange(c.n[2])*c.c+c.lo[2]))[None,None,:]).astype(np.float32);c.crisp(1.4,.026,.014);return c.mesh(tris,.26,keep=lambda p:p[:,2]>-.08)
def acanthus(c,ang,r0,y0,h,w,out,k=.018):
    """one leaf standing on the bell at angle ang: midrib, five pairs of lobes, tip rolled outward"""
    R=rot(math.degrees(ang));o=(c.off.copy(),c.R.copy());c.frame(R@V(0,0,r0)+V(0,y0,0),R);S=lambda u:V(0,h*(u-.12*max(0,u-.8)/.2),out*max(0,(u-.25)/.75)**2.4);c.tube([S(0),S(.35),S(.6),S(.8),S(.93),S(1.0)+V(0,-.05*h,out*.12)],[.05,.05,.045,.04,.04,.03],k,4)
    for i in range(6):
        u=.12+.15*i;b=S(u);t=S(min(1.,u+.20));W=w*(.62+.55*math.sin(math.pi*min(1,u*1.05+.12)));W*=1 if i<5 else .7
        for g in(-1,1):
            c.tube([b,b*.45+t*.55+V(g*W*.30,.0,.015),t+V(g*W*.5,-.02*h,.035+.05*u)],[.060,.088,.030],k*1.4,4,flat=.5,axis=(0,.3,1))
            for q in(.45,.8):c.tube([b*(1-q)+t*q+V(g*W*.5*q,-.02,.02),b*(1-q)+t*q+V(g*W*(.5*q+.14),-.045,.05)],[.046,.020],k,2)
    c.frame(*o)
def capital(cell=.0190,tris=8000):
    """bronze Corinthian capital, 3.0 m high: the quarter turned towards +z, its corner volute on the diagonal"""
    c=Clay((-1.75,-.05,.0),(1.75,3.15,2.75),cell,.03);q=math.pi/2
    c.tube([(0,.0,0),(0,1.4,0),(0,2.3,0),(0,2.7,0)],[1.36,1.30,1.42,1.62],.02);c.tube([(1.44*math.sin(t),.06,1.44*math.cos(t)) for t in np.linspace(-1.2,1.2,15)],.09,.01,2)
    for a in(-q/2,0,q/2):acanthus(c,a,1.40,.12,1.05,.62,.42)
    for a in(-q/4,q/4):acanthus(c,a,1.38,.20,1.85,.66,.52)
    def scroll(P0,P1,ax,rad,turns=1.6,r=.075,g=1):
        P0,P1,ax=V(*P0),V(*P1),V(*ax);d=(P1-P0);d[1]=0;d/=np.linalg.norm(d);u=V(0,1,0);C=P1-u*rad;S=[P0,P0*.55+P1*.45+u*.10*np.linalg.norm(P1-P0)-d*.10]
        for t in np.linspace(0,turns*6.283,int(turns*14)):rr=rad*(1-t/(turns*6.283)*.86);S.append(C+(u*math.cos(t)+d*math.sin(t))*rr)
        c.tube(S,np.linspace(r,r*.55,len(S)),.008,3);c.ell(C,(rad*.26,)*3,.01)
    for g in(-1,1):   # corner volutes, seen from both sides, and helices meeting in the middle
        D=V(g*math.sin(q/2),0,math.cos(q/2));T=V(g*math.cos(q/2),0,-math.sin(q/2))
        for off in(-.13,.13):scroll(V(0,1.35,0)+D*1.45-T*.55+T*off*0,V(0,2.62,0)+D*2.18+T*off,T,.34,1.7,.085)
        acanthus(c,g*q/2,1.60,1.55,.72,.50,.62)
        scroll((g*.62,1.45,1.42),(g*.20,2.50,1.62),(0,0,1),.24,1.5,.07);acanthus(c,g*.30,1.46,1.35,.70,.42,.36)
        c.tube([(g*.62,.9,1.35),(g*.64,1.5,1.42)],[.08,.10],.01)
    # rosette on the abacus
    for i in range(11):t=i/11*6.283;c.tube([(0,2.80,1.72),(.17*math.cos(t),2.80+.17*math.sin(t),1.86),(.30*math.cos(t),2.80+.30*math.sin(t),1.84)],[.07,.085,.03],.012,3)
    c.ell((0,2.80,1.88),(.10,.10,.10),.01)
    c.crisp(1.4,.040,.022);return c.mesh(tris,.45,keep=lambda p:(p[:,2]>=np.abs(p[:,0])-.01)&(p[:,2]>.5)&(np.hypot(p[:,0],p[:,2])>1.25)&(p[:,1]>.02))
if __name__=='__main__':
    o,w=sys.argv[1],sys.argv[2:]
    if 'cap' in w:save('capital',capital(),o,.03)
    if 'ped' in w:save('arms0',trophy(0),o,.03);save('arms1',trophy(1),o,.03)
    if 'rel' in w:[save(f'relief{i}',relief(i),o,.10) for i in range(4)]
