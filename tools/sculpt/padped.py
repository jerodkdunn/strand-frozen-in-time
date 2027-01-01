"""John Thomas's pediment on the Great Western Royal Hotel, Praed Street: Britannia between the four quarters of the world and the arts of peace.
x to the viewer's right from the middle, y up from the cornice, z out. python padped.py <outdir>"""
from marble_panels import *
CE=.0155;LO=P0(-6.5,-.05,-.18);HI=P0(6.6,2.55,.78)
class Part(Clay):
    """a small block of clay on the same grid as the whole"""
    def __init__(s,big,x0,x1,y1=2.5):
        a=np.array([round((x0-LO[0])/CE),0,0]);lo=LO+a*CE;super().__init__(lo,(x1,y1,HI[2]),CE,.015);s.a=a;s.n=np.minimum(s.n,big.n-a);s.F=np.full(s.n,1e3,np.float32);s.big=big
    def done(s):q=tuple(slice(i,i+n) for i,n in zip(s.a,s.n));s.big.F[q]=np.minimum(s.big.F[q],s.F)
STAND={'thigh.R':(-.10,-1,.04),'shin.R':(-.04,-1,-.05),'thigh.L':(.18,-1,.18),'shin.L':(.06,-1,-.14),'curl.L':(15,30,35,40,45),'curl.R':(15,30,35,40,45),'spine':(0,0,0),'neck':(0,0,0),'head':(0,0,0)}
def woman(big,x,y,S,z=.02,yaw=0,head=0,arms=(),seed=1,helm=False,mantle=True,**k):
    c=Part(big,x-.75,x+.75);P=dict(STAND);P['root']=(yaw,0,0);P['head']=(head,-4,0);P.update(dict(zip(('arm.R','fore.R','hand.R','arm.L','fore.L','hand.L'),arms)))
    man=(lambda m,T,J,s:[([T([[-.17,1.03,.05]])[0],T([[-.03,.95,.155]])[0],T([[.13,.88,.13]])[0],T([[.20,.80,.03]])[0]],[(.0,.05,.0),(.0,.065,.0),(.0,.065,.0),(.0,.03,0)],2,.5,.028),([T([[.10,1.02,.12]])[0],T([[.15,.72,.14]])[0],P0(T([[.2,.6,.1]])[0][0],y+.20,z+.12)],[(.05,.02,0),(.09,.02,0),(.11,.01,0)],3,1.,.045)]) if mantle else None
    m=dressed_woman(c,P,S,(x,y,z),seed=seed,mantle=man,nf=6,amp=.045,knot=not helm,**k)
    if helm:helmet(c,m)
    return c,m
def sitting(big,x,y,S,g,z=.10,lean=18,head=0,arms=(),seed=2,helm=False,male=False,y1=1.5):
    """on the ground, legs drawn along the ledge to side g, trunk upright and propped"""
    c=Part(big,x-1.25,x+1.25,y1);P={'root':(g*38,0,0),'spine':(0,-4,-g*lean*.3),'neck':(0,0,0),'head':(head,-4,0),'thigh.R':(g*.90,.22 if g>0 else .05,.42),'shin.R':(g*.72,-.55,.05),'thigh.L':(g*.95,.04 if g>0 else .24,.34),'shin.L':(g*.85,-.42,.10),'foot.R':(g*.8,-.3,.4),'foot.L':(g*.8,-.3,.4),'curl.L':(15,30,35,40,45),'curl.R':(15,30,35,40,45)};P.update(dict(zip(('arm.R','fore.R','hand.R','arm.L','fore.L','hand.L'),arms)))
    c.F[:]=1e3;m=body(c,P,S,(x,y+.13*S,z),sex='male' if male else 'female',muscle='maxmuscle' if male else 'averagemuscle');J=m.j;T=m.trunk;s=S;skin=m.body.copy()
    D=m.pad({3:.010 if not male else -.01,4:.022,8:.022,9:.018,2:-.02,5:-.02,6:-.03,7:-.03,1:-.03,10:-.02},.012);c.F=gaussian_filter(np.clip(D,-.12,.12),.010/c.c).astype(np.float32)
    w=T([[0,1.02,.10]])[0];k=(J['lowerleg01.L']+J['lowerleg01.R'])/2;f=(J['foot.L']+J['foot.R'])/2
    ribbon(c,[w+P0(-g*.02,.0,.03),w*.45+k*.55+P0(0,.03,.09),k+P0(g*.02,-.02,.10),f+P0(-g*.05,-.02,.08)],[(0,.10,0),(0,.15,.0),(0,.16,0),(0,.12,0)],4,.050,.013,seed,.03,grow=.3,zig=1.2)
    ribbon(c,[w+P0(g*.08,-.02,.05),(w+k)/2+P0(0,-.07,.13),P0(k[0]-g*.10,y+.06,k[2]+.12)],[(.06,.05,0),(.11,.04,0),(.16,.01,0)],3,.045,.012,seed+1,.03,grow=.4)
    if not male:
        for i in range(6):u=i/5;c.score(T([[-.12+.24*u,1.39,.08],[-.09+.18*u,1.26,.14],[-.06+.12*u,1.08,.135]]),.018*s,.010*s,.003,6,ridge=i%2==0)
        c.tube([T([[.14*math.sin(a),1.08,.02+.12*math.cos(a)]])[0] for a in np.linspace(-1.9,1.9,15)],.010*s,.002,3)
    keep=[1,2,6,7,10,5]+([3] if male else []);c.F=np.where(gaussian_filter(np.isin(m.L,keep).astype(np.float32),.9)>.5,np.minimum(c.F,skin),c.F).astype(np.float32)
    if helm:helmet(c,m)
    else:knot_hair(c,m,nl=8)
    return c,m
def soldier(big,x,y,S,z=.03):
    c=Part(big,x-.6,x+.7);P=dict(STAND);P.update({'head':(38,0,0),'root':(6,0,0),'arm.R':(-.62,-.62,.1),'fore.R':(-.25,.95,.25),'hand.R':(-.1,1,.1,0),'arm.L':(.45,-.88,.0),'fore.L':(.15,-.95,.2),'hand.L':(0,-1,.1,0),'curl.R':(20,60,65,70,75)})
    m=body(c,P,S,(x,y+.93*S-.0,z),sex='male',muscle='maxmuscle');J=m.j;T=m.trunk;s=S;dy=min(J['foot.L'][1],J['foot.R'][1])-.075*S-y;c.F=np.minimum(m.pad({3:.012,4:.012},.006),m.body).astype(np.float32)
    for y_,r in((1.02,.013),(1.10,.006)):c.tube([T([[.158*math.sin(a),y_-.03*math.cos(a)*(y_<1.05),.020+.128*math.cos(a)]])[0] for a in np.linspace(-1.9,1.9,17)],r*s,.002,2)
    for row,(y0,y1,o) in enumerate(((1.02,.66,.0),(1.03,.82,.012))):
        for i in range(13):a=-1.75+3.5*i/12+.11*row;p=lambda y,k:T([[(.155*k)*math.sin(a),y,.020+(.126*k)*math.cos(a)]])[0];e=p(.95,1.24+.1*row)+P0(0,y1-.95,0);c.tube([p(y0,1.03+o*4),p(.96,1.13+o*4),e],np.array([.020,.026,.026])*s,.0015,3,flat=.4,axis=(math.sin(a),0,math.cos(a)))
    w=J['wrist.R'];c.tube([(w[0]-.01,y+.02,w[2]+.03),(w[0]-.02,1.98,w[2]+.03)],.017,.003,1);c.ell((w[0]-.02,2.02,w[2]+.03),(.030,.085,.014),.004)
    helmet(c,m);ribbon(c,[T([[.12,1.40,-.02]])[0],T([[.24,1.15,-.05]])[0],(x+.30,y+.55,-.04),(x+.33,y+.06,-.02)],[(.10,.02,0),(.13,.02,0),(.14,0,0),(.15,0,0)],3,.040,.012,.6,.05);return c,m
def animal(big,x,y,kind):
    c=Part(big,x-.6,x+.6,1.9);T=lambda P,r,**o:c.tube([P0(*p) for p in P],r,.02,5,**o)
    if kind=='horse':
        T([(x+.16,y+.25,-.02),(x+.18,y+.60,.06),(x+.12,y+.95,.12),(x+.02,y+1.18,.20)],[.20,.23,.15,.11]);T([(x+.02,y+1.22,.18),(x-.0,y+1.05,.32),(x-.03,y+.86,.37)],[.095,.082,.060]);c.ell((x-.03,y+.84,.38),(.062,.055,.06),.02)
        for g in(-1,1):c.ell((x+.02+g*.055,y+1.33,.17),(.022,.065,.018),.005,(0,0,-g*10));c.cut('ell',(x-.0+g*.075,y+1.10,.315),(.014,.018,.012),.004);c.cut('ell',(x-.03+g*.035,y+.835,.435),(.012,.014,.02),.004);c.tube([(x+.02+g*.085,y+1.17,.24),(x-.02+g*.060,y+.90,.36)],.012,.006,3)
        for i in range(12):t=i/11;q=P0(x+.10+.10*t,y+1.30-.65*t,.22-.05*t);c.tube([q,q+P0(.06,-.05,.05),q+P0(.10,-.17,.03)],[.022,.026,.006],.004,4,gn=4,gd=.34)
        for g in(-1,1):T([(x+.14+g*.11,y+.45,.06),(x+.12+g*.12,y+.22,.10),(x+.12+g*.12,y+.02,.08)],[.085,.052,.045])
    else:
        T([(x-.05,y+.50,-.05),(x+.05,y+.56,.10),(x+.10,y+.54,.20)],[.28,.31,.25]);T([(x+.12,y+.68,.24),(x+.20,y+.55,.40),(x+.24,y+.38,.46)],[.17,.13,.085]);c.ell((x+.245,y+.33,.47),(.085,.055,.06),.02)
        for g in(-1,1):T([(x+.16+g*.10,y+.76,.28),(x+.18+g*.23,y+.82,.30),(x+.19+g*.27,y+.95,.32)],[.036,.030,.008]);c.ell((x+.17+g*.19,y+.66,.28),(.085,.030,.03),.008,(0,0,g*-16));c.cut('ell',(x+.20+g*.10,y+.58,.44),(.016,.018,.014),.004);c.cut('ell',(x+.245+g*.04,y+.33,.525),(.014,.014,.02),.004)
        for a in(-.17,.17):T([(x+.06+a,y+.38,.14),(x+.07+a,y+.20,.18),(x+.07+a,y+.03,.16)],[.11,.066,.060])
        for i in range(9):q=P0(x+.02+.03*i,y+.80-.01*(i%3),.24+.01*i);c.tube([q,q+P0(.02,-.05,.05),q+P0(.03,-.12,.05)],[.02,.024,.006],.004,3)
    return c
def pediment():
    big=Clay(LO,HI,CE,.02);y0=.03
    big.ell((0,.02,.15),(6.3,.035,.34),.004,box=.01);big.tube([(-2.7,-.06,.14),(-.9,.03,.16),(0,.07,.16),(1.1,.03,.16),(3.3,-.10,.14)],[.10,.17,.20,.17,.10],.02,6,flat=.9,axis=(0,1,0))
    A=lambda *a:a;G=[]
    w=woman(big,0,.26,1.07,.05,0,-16,A((-.72,-.68,.10),(-.80,-.42,.30),(-.9,-.2,.2,0),(.70,-.70,.10),(.82,-.38,.30),(.9,-.2,.2,0)),3,mantle=False);G.append(w)
    G.append(woman(big,.68,.18,.93,.05,-14,-24,A((-.62,-.70,.20),(-.20,-.20,.95),(-.3,.0,.9,0),(.38,-.90,.10),(-.62,.18,.72),(-.7,.3,.5,0)),5))
    G.append(woman(big,1.42,.05,.95,.04,-26,-30,A((-.40,-.90,.10),(-.70,-.50,.45),(-.8,-.2,.5,0),(.66,-.60,.25),(.72,.30,.50),(.7,.3,.5,0)),7))
    G.append(woman(big,2.42,.0,.88,.05,10,6,A((-.45,-.88,.10),(.52,-.35,.75),(.7,-.1,.6,0),(.76,-.55,.10),(.80,-.35,.35),(.8,-.3,.3,0)),9,helm=True))
    G.append(woman(big,-.66,.20,.97,.05,16,24,A((-.62,-.70,.25),(-.40,.30,.85),(-.5,.4,.7,0),(.78,-.52,.10),(.90,-.18,.28),(.9,-.1,.2,0)),11))
    G.append(woman(big,-1.52,.10,.96,.04,34,40,A((-.20,-.95,.15),(.55,-.20,.75),(.7,.1,.6,0),(.30,-.88,.35),(.30,.05,.92),(.3,.2,.9,0)),13,helm=True))
    G.append(soldier(big,-2.17,.05,.94))
    # a child, and heads that look out between the larger figures
    G.append(woman(big,-1.16,.14,.84,-.06,10,8,A((-.3,-.95,.1),(.4,-.5,.7),(.5,-.3,.7,0),(.3,-.95,.1),(.1,-.6,.8),(.1,-.4,.8,0)),15,mantle=False))
    for c,m in G:c.crisp(1.0,.022,.010);c.done()
    S=[sitting(big,-4.00,.06,.90,-1,.12,16,30,A((-.55,-.70,.35),(-.72,.30,.50),(-.7,.5,.3,0),(.55,-.80,.15),(.45,-.70,.45),(.4,-.7,.5,0)),3),
       sitting(big,-2.78,.06,.78,-1,.14,10,44,A((-.5,-.75,.35),(-.5,-.3,.8),(-.5,-.2,.8,0),(.5,-.8,.2),(.1,-.7,.6),(.1,-.7,.6,0)),6),
       sitting(big,-3.08,.06,.80,1,.02,10,-26,A((-.5,-.8,.2),(-.2,-.7,.6),(-.2,-.7,.6,0),(.5,-.7,.35),(.5,-.3,.8),(.5,-.2,.8,0)),8,helm=True),
       sitting(big,3.95,.06,.90,1,.12,14,-22,A((-.55,-.80,.15),(-.35,-.75,.45),(-.3,-.7,.5,0),(.60,-.68,.35),(.85,.05,.45),(.8,.2,.4,0)),5,helm=True)]
    for c,m in S:c.crisp(1.0,.022,.010);c.done()
    for a in(animal(big,1.98,.0,'horse'),animal(big,2.92,.0,'bull')):a.crisp(.9,.022,.010);a.done()
    # the globe, the cone and the block of the builder; a hound and an anchor stock on the other side
    c=Part(big,-6.3,-3.0,1.2);c.ell((-3.50,.33,.22),(.27,.27,.22),.006);[c.cut('tube',[(-3.50+.27*math.sin(a)*math.cos(b),.33+.27*math.sin(b),.22+.22*math.cos(a)*math.cos(b)) for a in np.linspace(-1.4,1.4,15)],.007,.002,2) for b in(-.5,0,.5)]
    for i in range(14):t=i/13;c.ell((-5.72,.07+.56*t,.14),(.27*(1-t*.80),.03,.20*(1-t*.8)),.02)
    c.ell((-5.20,.18,.14),(.24,.13,.18),.003,(12,0,0),box=.008);c.ell((-4.86,.26,.12),(.11,.20,.14),.003,(-8,0,4),box=.008);c.tube([(-4.86,.48,.18),(-4.62,.52,.2),(-4.46,.38,.2)],[.03,.045,.03],.01,4);c.tube([(-6.2,.10,.14),(-5.98,.16,.16)],[.05,.07],.01,2);c.done()
    c=Part(big,4.2,6.6,1.0);c.tube([(4.75,.22,.06),(4.98,.26,.12),(5.20,.27,.16)],[.13,.14,.11],.02,4);c.ell((5.30,.36,.20),(.11,.085,.085),.02);c.tube([(5.34,.34,.22),(5.47,.29,.24)],[.055,.038],.015,2);[c.ell((5.26,.38,.20+g*.08),(.05,.075,.02),.006,(0,0,25)) for g in(-1,1)];c.tube([(5.16,.20,.20),(5.30,.07,.26),(5.44,.06,.27)],[.05,.038,.032],.012,3)
    c.tube([(5.52,.10,.14),(6.22,.20,.14)],[.07,.055],.006,2);c.ell((6.34,.22,.14),(.085,.085,.05),.006);c.cut('ell',(6.34,.22,.14),(.045,.045,.09),.003);c.tube([(5.78,.03,.14),(5.76,.24,.14)],.030,.006,1);c.done()
    X=np.arange(big.n[0])*CE+LO[0];Y=np.arange(big.n[1])*CE+LO[1];lim=3.05*(1-np.abs(X)/8.35)-.03;big.F=np.maximum(big.F,(Y[None]-lim[:,None])[...,None]*.94).astype(np.float32)
    d=flatten(big,.82,.62,-.03,0,1.,0);shade(d,'../../out/w/ped.jpg',k=2.3);return d.mesh(13000,.2)
if __name__=='__main__':save('padped',pediment(),sys.argv[1] if len(sys.argv)>1 else '../../mesh',.03)
