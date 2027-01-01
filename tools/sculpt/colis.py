"""The sculpture of the London Coliseum's tower: the seated man and the seated muse of the corners, the garland youths on the cornice, the boys who carry the globe,
the shields under the garlands and the crowns of the north pavilion. Life size, x to the figure's left, y up, z the way it faces; poses read from long-lens photographs."""
from vicmem import *
TAU=2*math.pi;YM=dict(sex='male',age='young',muscle='maxmuscle')
def fruit(c,P,r,n,seed=1,leaf=True):
    """a garland along P: round fruit, grapes and pointed leaves packed together"""
    Q=spline(np.asarray(P,float),12);g=np.random.default_rng(seed);R=np.interp(np.linspace(0,1,n),np.linspace(0,1,len(np.atleast_1d(r))),np.atleast_1d(r));D=np.gradient(Q,axis=0);D/=np.linalg.norm(D,axis=1,keepdims=True)+1e-9
    for i in range(n):
        k=int(i/(n-1)*(len(Q)-1));d=D[k];u=np.cross(d,g.normal(size=3));u/=np.linalg.norm(u);p=Q[k]+u*R[i]*.55*g.random();q=R[i]*(.38+.30*g.random());t=i%4
        if t==3:
            for j in range(7):v=g.normal(size=3);v/=np.linalg.norm(v);c.ell(p+u*R[i]*.3+v*q*.6,(q*.40,)*3,.002)
        else:c.ell(p+u*R[i]*.25,(q,q*(1.1 if t else .9),q),.003)
        if leaf and i%2:
            for e in(-1,1):w=np.cross(d,u)*e;b=Q[k]+w*R[i]*.5+u*R[i]*.3;c.tube([b,b+(w+d*.5+u*.3)*R[i]*.7,b+(w*1.2+d*1.1)*R[i]*1.1],[R[i]*.18,R[i]*.34,R[i]*.05],.002,4,flat=.35,axis=u)
def folds(c,m,lo,hi,seed=3,knees=True):
    kl,kr=m.j['lowerleg01.L'],m.j['lowerleg01.R'];hip=m.trunk([[0,.98,0]])[0]
    pleat(c,lambda p:np.stack([(p[:,0])*.9+.3*np.sin(p[:,1]*7),np.where(p[:,1]>.60,-.4,-1.),np.where(p[:,1]>.55,.8,.12)],1),lambda p:np.clip((hi-p[:,1])*9,0,1)*np.clip((p[:,1]-lo)*14,0,1)*np.clip((np.minimum(np.linalg.norm(p-kl,axis=1),np.linalg.norm(p-kr,axis=1))-.05)*9,.12,1),.024,.060,.46,seed,.28,1.1,.55)
def HW(c,m):
    """waves of hair parted over the brow and carried down past the temples to the knot"""
    R=m.G['head'];e=(V(*m.j['eye.L'])+V(*m.j['eye.R']))/2;E=lambda x,y,z:e+R@V(x,y,z)
    for g in(-1,1):
        for i in range(7):u=i/6;c.tube([E(g*.003,.058+.040*u,.016-.022*u),E(g*.032,.057+.041*u,.010-.022*u),E(g*.060,.038+.040*u,-.016-.024*u),E(g*.076,.006+.034*u,-.056-.018*u),E(g*.071,-.014+.030*u,-.104),E(g*.026,.006+.010*u,-.165)],[.007,.0115,.0135,.0135,.012,.006],.002,5,gn=3,gd=.4,gp=i)
def flip(c,f):c.F=c.F[::-1].copy();c.lo=np.array([-(c.lo[0]+(c.n[0]-1)*c.c),c.lo[1],c.lo[2]]);return (-f[0],f[1],f[2])
def man(cell=.0068,tris=11000):
    c=Clay((-.62,-.04,-.48),(.62,1.60,.62),cell,.03)
    P={'spine':(0,-5,0),'neck':(0,-12,0),'hand.R':(.15,-.25,1,0),'hand.L':(-.05,-.5,.8,0),'curl.L':(18,40,48,50,54),'curl.R':(14,30,36,40,44),'foot.L':(.15,-.35,.9),'foot.R':(-.15,-.35,.9)}
    m=place(c,P,(0,1,-.02),(.06,0,1),(0,1,.20),(-.05,-.16,1),(0,.62,-.12),1.,{'R':(V(-.19,.67,.25),(-1,-.25,-.25)),'L':(V(.27,.72,.24),(1,-.3,-.3)),'fL':(V(.19,.09,.27),(.35,.4,1)),'fR':(V(-.15,.09,.17),(-.25,.4,1))},**YM);J=m.j;body=m.body;T=lambda *p:m.trunk([p])[0]
    c.F=np.minimum(m.pad({8:.012,4:.014},.012),body).astype(np.float32);c.ell((0,.24,-.16),(.27,.27,.22),.04,box=.03)
    G=lap(c,m,.02,.016,.10);c.F=join(c.F,G,.03);kl,kr=J['lowerleg01.L'],J['lowerleg01.R'];hip=T(0,.98,0)
    ribbon(c,[T(.19,1.00,-.05),T(.10,.97,.13),T(-.06,.95,.15),T(-.20,.96,.06)],.19,.016,2.4,.026,.014,((1,.5,.2),(.2,.8,1),(-.2,.8,1),(-1,.6,.2)),(1,1,1,.9),3)
    ribbon(c,[kl+V(.03,.08,-.10),(kl+kr)/2+V(0,-.02,.03),(kl+kr)/2+V(-.02,-.24,.05),(kl+kr)/2+V(-.04,-.50,.06)],.26,.013,3.2,.032,.014,((0,1,.3),(0,.5,1),(0,0,1),(0,0,1)),(1,.8,.9,1.2),4)
    folds(c,m,.0,.82,3);c.crisp(1.1,.022,.012);bare(c,m,(1,2,5,6,7));bare(c,m,(3,),T(0,1.30,.1),.24);hands(c,m,(1,2,5,6,7));shell_head(m,1.1,7,170,L=.048);face(c,m,1.4);H=lambda *p:m.at('head',p)
    # the cloak: across the back, over both shoulders, hanging outside the arms to the seat
    K=c.copy();c.F=np.full_like(K,1e3);B=lambda x,y,z:T(x,y,z)
    ribbon(c,[B(0,1.47,-.075),B(0,1.33,-.135),B(0,1.10,-.125),B(0,.96,-.13)],.42,.013,4,.020,.012,(0,0,-1),(.8,1.05,1,1),2)
    er,el=J['lowerarm01.R'],J['lowerarm01.L'];sr,sl=J['upperarm01.R'],J['upperarm01.L']
    ribbon(c,[T(-.02,1.17,.150),T(-.09,1.36,.130),T(-.135,1.475,.030),sr+V(-.055,.0,-.05),er+V(-.065,.03,-.05),er+V(-.05,-.20,.0),er+V(-.03,-.46,.06),er+V(-.03,-.70,.08)],.20,.013,2.8,.026,.010,((0,0,1),(-.2,.4,1),(-.3,1,.2),(-1,.5,-.3),(-1,.1,-.2),(-1,0,.1),(-1,0,.3),(-1,0,.3)),(.35,.6,.8,1.,1.3,1.5,1.5,1.5),5)
    ribbon(c,[T(.07,1.20,.140),T(.12,1.38,.120),T(.145,1.475,.020),sl+V(.05,.0,-.05),el+V(.06,.03,-.05),el+V(.05,-.20,-.01),el+V(.03,-.46,.03),el+V(.03,-.70,.05)],.18,.013,2.6,.026,.010,((0,0,1),(.3,.5,1),(.3,1,.1),(1,.4,-.3),(1,0,-.2),(1,0,.1),(1,0,.3),(1,0,.3)),(.30,.5,.8,1,1.3,1.5,1.6,1.6),8)
    c.tube([T(-.13,1.44,.085),T(.02,1.24,.150),T(.13,1.06,.140)],[.012,.010,.012],.003,5,flat=.5,axis=(0,0,1));calm(c,.6);c.F=join(c.F,K,.008)
    # a tablet stands on his left knee with a tragic mask on it
    q=J['wrist.L']+V(.045,-.10,.11);R=(-18,-12,4);c.ell(q,(.085,.155,.018),.003,R,box=.006);e=q+V(-.03,.01,.03);c.ell(e,(.058,.080,.035),.006,R);c.cut('ell',e+V(-.005,-.035,.032),(.022,.026,.03),.004)
    for g in(-1,1):c.cut('ell',e+V(g*.024-.008,.018,.032),(.014,.010,.02),.003)
    c.floor(0);return c.mesh(tris,.30,focus=(tuple(map(float,H(0,1.66,.08))),.14,2.0))
def muse(cell=.0068,tris=11000):
    c=Clay((-.62,-.04,-.48),(.66,1.60,.62),cell,.03)
    P={'spine':(-8,-7,0),'neck':(-10,-14,0),'hand.R':(.2,-.3,1,0),'hand.L':(-.3,-.2,.9,0),'curl.L':(18,40,46,48,50),'curl.R':(14,28,34,38,42),'foot.L':(.1,-.35,.9),'foot.R':(-.1,-.35,.9)}
    m=place(c,P,(0,1,.02),(-.12,0,1),(.02,1,.34),(-.32,-.34,.88),(0,.60,-.11),1.,{'R':(V(-.16,.70,.27),(-.9,-.4,-.2)),'L':(V(.25,.76,.26),(.95,-.4,-.3)),'fL':(V(.13,.09,.30),(.3,.4,1)),'fR':(V(-.16,.09,.18),(-.3,.4,1))},sex='female',age='young',muscle='averagemuscle');J=m.j;body=m.body;T=lambda *p:m.trunk([p])[0]
    c.F=np.minimum(m.pad({3:.010,4:.014},.012),body).astype(np.float32);c.ell((0,.24,-.16),(.27,.27,.22),.04,box=.03);G=lap(c,m,.0,.014,.06);c.F=join(c.F,G,.03);kl,kr=J['lowerleg01.L'],J['lowerleg01.R'];hip=T(0,.98,0)
    ribbon(c,[T(.17,1.08,-.06),T(.10,1.0,.13),(kl+kr)/2+V(0,.09,-.06),kr+V(-.06,.03,.02),kr+V(-.13,-.20,.02),kr+V(-.13,-.46,.05)],.40,.013,3.2,.032,.014,((1,.5,.3),(0,.9,.6),(0,1,.4),(-.5,.8,.4),(-1,.2,.4),(-1,0,.5)),(.5,.8,1,1,1,1.1),5)
    er,el=J['lowerarm01.R'],J['lowerarm01.L']
    ribbon(c,[T(0,1.40,-.105),T(0,1.25,-.135),T(0,1.05,-.120),T(0,.93,-.13)],.38,.013,4,.020,.012,(0,0,-1),(.7,1,1.05,1.1),2)
    ribbon(c,[T(-.10,1.43,-.06),T(-.16,1.33,-.10),er+V(-.05,.06,-.07),er+V(-.055,-.16,-.02),er+V(-.04,-.45,.05)],.24,.013,2.6,.026,.014,((-.5,.6,-.6),(-1,.3,-.5),(-1,0,-.3),(-1,0,.1),(-1,0,.3)),(.5,.8,1,1.2,1.3),3)
    ribbon(c,[T(.10,1.43,-.06),T(.16,1.33,-.10),el+V(.05,.06,-.07),el+V(.05,-.16,-.02),el+V(.04,-.46,.05)],.24,.013,2.8,.028,.014,((.5,.6,-.6),(1,.3,-.5),(1,0,-.3),(1,0,.1),(1,0,.3)),(.5,.8,1,1.2,1.4),8)
    folds(c,m,.0,.82,6);pleat(c,lambda p:np.stack([-.4*np.sign(p[:,0])+0*p[:,0],-np.ones(len(p)),0*p[:,0]],1),lambda p:np.clip((p[:,1]-.84)*9,0,1)*np.clip((T(0,1.42,0)[1]-p[:,1])*9,0,1)*(np.abs(p[:,0]-hip[0])<.22),.013,.036,.30,9,.28)
    c.crisp(1.,.022,.011);hands(c,m,(1,2,5,6,7,10));coif(c,m,(0,1.69,-.105),.040,13,True,.006);HW(c,m);face(c,m,1.4);H=lambda *p:m.at('head',p)
    c.tube([H(.088*math.sin(a),1.748+.030*math.cos(a),-.012+.098*math.cos(a)) for a in np.linspace(0,TAU,40)],.0085,.002,2)
    for d in(-.012,.012):c.tube([T(math.sin(a)*.152,1.10+d,.020+math.cos(a)*.124) for a in np.linspace(0,TAU,40)],.0115,.003,2)
    # the palette she steadies on her left knee
    q=J['wrist.L']+V(.06,.05,.05);M=(28,-14,-12);c.ell(q,(.150,.205,.021),.003,M);c.cut('ell',q+V(-.045,-.095,.01),(.030,.036,.05),.003,M)
    for i in range(5):a=.2+i*.5;c.ell(q+V(.09*math.sin(a),.13*math.cos(a)+.01,.012-.03*math.sin(a)*.5),(.020,.020,.014),.003)
    for i in(-1,0,1):c.tube([q+V(-.05+.02*i,-.20,.05),q+V(-.02+.03*i,.28,.0)],.006,.001,2)
    c.floor(0);return c.mesh(tris,.30,focus=(tuple(map(float,H(0,1.66,.08))),.14,2.0))
def youth(kind,cell=.0068,tris=7500):
    """he sits on the cornice with one leg hanging, lifting the end of the garland; the cornice top is at y=.22, its edge at z=.17"""
    c=Clay((-.74,-.04,-.40),(.86,1.42,.56),cell,.03)
    P={'spine':(6,-6,-4),'neck':(8,-8,0),'hand.L':(.5,.7,.3,20),'hand.R':(-.3,-.9,.2,0),'curl.L':(30,60,70,74,78),'curl.R':(8,14,18,20,24),'foot.L':(.05,-.75,.6),'foot.R':(-.45,-.3,.8)}
    m=place(c,P,(.03,1,-.04),(.16,0,1),(.05,1,.16),(.42,-.16,.9),(0,.565,-.14),1.,{'L':(V(.50,.80,.10),(.3,-1,-.2)),'R':(V(-.36,.36,-.02),(-1,.2,-.4)),'fL':(V(.13,.10,.30),(.2,.7,1)),'fR':(V(-.12,.27,.20),(-1,.5,.6))},**YM);J=m.j;T=lambda *p:m.trunk([p])[0]
    c.F=np.minimum(c.F,m.body).astype(np.float32);c.crisp(1.5,.014,.009);shell_head(m,1.3,9,170,L=.060);face(c,m,1.4);H=lambda *p:m.at('head',p);hL=J['finger3-1.L']
    c.ell((0,.28,-.16),(.24,.12,.18),.03,box=.02)
    # cloth and fruit over his lap, along the cornice, and up to the lifted end
    hip=T(0,.96,0);ribbon(c,[hip+V(-.20,.02,-.02),hip+V(-.06,.02,.15),hip+V(.12,.00,.13),hip+V(.22,-.02,-.04)],.15,.012,2.4,.018,.010,((-1,.5,.2),(0,.7,1),(.2,.7,1),(1,.5,0)),(1,1,1,1),4)
    fruit(c,[(-.70,.25,.02),(-.45,.29,.06),(-.22,.36,.12),(.02,.42,.16)],(.08,.115,.125,.10),34,2);fruit(c,[(.10,.44,.10),(.26,.40,.08),(.42,.46,.10),(.50,.66,.12),tuple(hL+V(.0,-.02,.03))],(.10,.12,.125,.10,.05),44,5)
    c.tube([hL+V(0,-.03,.02),hL+V(.01,.07,.02),hL+V(.0,.19,.02)],[.035,.045,.008],.006,5,gn=5,gd=.5);fruit(c,[tuple(hL+V(.03,-.02,.03)),(.62,.62,.16),(.74,.50,.18),(.86,.46,.18)],(.06,.10,.12,.125),26,7)
    f=tuple(map(float,H(0,1.66,.08)))
    if kind=='colputtol':f=flip(c,f)
    return c.mesh(tris,.30,focus=(f,.14,2.0),given=None)
def boy(cell=.0070,tris=5000):
    """one of the eight who bend under the globe, hands on hips, a cloth about the loins"""
    c=Clay((-.50,-.03,-.42),(.50,1.86,.56),cell,.03)
    P={'root':(0,-4,0),'spine':(0,-26,0),'neck':(0,-26,0),'head':(0,-14,0),'arm.R':(-.80,-.55,-.22),'fore.R':(.72,-.52,.28),'hand.R':(.55,-.45,.6,-60),'arm.L':(.80,-.55,-.22),'fore.L':(-.72,-.52,.28),'hand.L':(-.55,-.45,.6,-60),'thigh.L':(.08,-.99,.10),'shin.L':(.02,-.99,-.08),'thigh.R':(-.06,-.96,.26),'shin.R':(-.02,-.98,-.18),'foot.L':(.2,-.5,.83),'foot.R':(-.2,-.5,.83),'curl.L':(10,30,36,40,44),'curl.R':(10,30,36,40,44)}
    m=Man(c,P,at=(0,.03,-.06),**YM);T=lambda *p:m.trunk([p])[0];J=m.j;c.F=np.minimum(c.F,m.body).astype(np.float32);c.crisp(1.5,.014,.009)
    hp=(J['upperleg01.L']+J['upperleg01.R'])/2
    W=[hp+V(.168*math.sin(a),.055+.012*math.cos(a),.005+.128*math.cos(a)) for a in np.linspace(0,TAU,41)];c.tube(W,.040,.010,1,gn=5,gd=.35);c.tube([p+V(0,-.045,0) for p in W],.036,.012,1,gn=4,gd=.35)
    ribbon(c,[hp+V(0,.05,.14),hp+V(.01,-.10,.16),hp+V(.0,-.26,.13)],.20,.013,2.4,.022,.012,((0,.2,1),(0,0,1),(0,0,1)),(1,.9,.7),5);ribbon(c,[hp+V(-.05,.05,-.13),hp+V(-.04,-.12,-.15),hp+V(-.04,-.28,-.12)],.24,.013,2.4,.022,.012,((0,0,-1),(0,0,-1),(0,0,-1)),(1,1,.8),7)
    c.crisp(.6,.016,.006);hands(c,m,(5,6,7));shell_head(m,.9,4,150,L=.045);face(c,m,1.3);H=lambda *p:m.at('head',p);c.ell((0,.0,-.03),(.24,.035,.24),.012);c.floor(0);return c.mesh(tris,.32,focus=(tuple(map(float,H(0,1.66,.08))),.14,1.6))
# ---------------------------------------------------------------- shields and crowns
def spiral(c,o,r,turns,w,g=1,a0=0.,z=0.,rise=.05,tail=None,k=.006):
    """a volute in the plane of the wall: eye at o; the band comes in from tail"""
    A=np.linspace(0,turns*TAU,int(turns*16)+2);R=r*(1-.82*A/A[-1]);P=[V(o[0]+g*math.cos(a0+a)*q,o[1]+math.sin(a0+a)*q,o[2]+rise*(1-q/r)) for a,q in zip(A,R)];T=[V(*t) for t in tail] if tail else [];n=len(T);W=np.r_[np.linspace(w*.55,w,max(n,1))[:n],np.linspace(w,w*.42,len(P))];c.tube(T+P,W,k,2,flat=.9,axis=(0,0,1),gn=2,gd=.35)
    c.ell((o[0],o[1],o[2]+rise*.8),(r*.15,r*.15,r*.15),.003)
def acanth(c,P,L,w,n=6,up=(0,0,1),seed=0):
    """a leaf with cut lobes on a rolled midrib"""
    Q=spline(np.asarray(P,float),10);D=np.gradient(Q,axis=0);D/=np.linalg.norm(D,axis=1,keepdims=True)+1e-9;u=V(*up);N=len(Q);c.tube(P,[w*.42,w*.5,w*.34,w*.10],.006,4,flat=.6,axis=up)
    for i in range(n):
        t=.10+.78*i/(n-1);k=int(t*(N-1));l=L*(.55+.75*math.sin(math.pi*min(1,t*.85+.15)))*(1-.45*t);s=np.cross(D[k],u);s/=np.linalg.norm(s)+1e-9
        for g in(-1,1):c.tube([Q[k]-D[k]*l*.15,Q[k]+(s*g*.75+D[k]*.45)*l*.55+u*w*.12,Q[k]+(s*g*.95+D[k]*1.0)*l+u*w*.30],[w*.26,w*.36,w*.06],.003,4,flat=.40,axis=up)
def shield(front,cell=None,tris=None):
    """the great oval boss in its scrolls, set over the broken cornice; the wall is z=0 and y=0 is the lowest point"""
    b=15.3 if front else 17.45;cell=cell or(.0165 if front else .0145);c=Clay((-1.24,-.02,-.06),(1.24,20.72-b,.98),cell,.02);Y=lambda h:h-b
    o=V(0,Y(19.18),.10);c.ell(o,(.60,.76,.20),.01);c.ell(o+V(0,.03,.02),(.50,.66,.42),.004);c.tube([o+V(.57*math.sin(a),.72*math.cos(a),.14) for a in np.linspace(0,TAU,49)],.055,.006,1);c.tube([o+V(.66*math.sin(a),.82*math.cos(a),.06) for a in np.linspace(0,TAU,49)],.035,.006,1)
    c.score([o+V(-.5,-.06,.2),o+V(0,-.14,.44),o+V(.5,-.06,.2)],.014,.012)
    for g in(-1,1):
        # the great scrolls that meet over the shield and the brackets behind them
        spiral(c,(g*.30,Y(20.24),.52),.235,1.6,.085,g,-.5,rise=.10,tail=[(g*.62,Y(19.60),.20),(g*.70,Y(19.95),.34)]);c.tube([(g*.30,Y(20.24),.0),(g*.30,Y(20.24),.47)],.15,.01,2)
        acanth(c,[(g*.22,Y(19.96),.48),(g*.42,Y(19.88),.46),(g*.58,Y(19.66),.34),(g*.62,Y(19.44),.24)],.15,.10,5,(0,.2,1))
        # palms and leaves up either side
        acanth(c,[(g*.50,Y(18.40),.10),(g*.80,Y(18.70),.18),(g*.92,Y(19.10),.16),(g*.86,Y(19.48),.10)],.24,.13,8);acanth(c,[(g*.62,Y(18.52),.16),(g*.74,Y(18.84),.24),(g*.74,Y(19.16),.22),(g*.66,Y(19.38),.16)],.14,.09,6)
        # lower scrolls and the leaves thrown out from them
        spiral(c,(g*.62,Y(18.26),.22),.165,1.5,.066,g,1.4,rise=.08,tail=[(g*.06,Y(18.34),.24),(g*.26,Y(18.16),.24),(g*.44,Y(18.20),.22)]);spiral(c,(g*.34,Y(17.98),.20),.125,1.4,.052,-g,1.2,rise=.06,tail=[(g*.78,Y(18.04),.12),(g*.62,Y(17.90),.16)])
        acanth(c,[(g*.66,Y(18.12),.16),(g*.86,Y(18.08),.20),(g*1.02,Y(17.96),.18),(g*1.10,Y(17.78),.12)],.20,.11,6);acanth(c,[(g*.14,Y(18.06),.20),(g*.30,Y(17.86),.20),(g*.46,Y(17.74),.16),(g*.58,Y(17.60),.10)],.15,.09,5)
        fruit(c,[(g*1.03,Y(19.34),.12),(g*1.06,Y(18.95),.15),(g*1.06,Y(18.55),.15),(g*1.03,Y(18.18),.11)],(.06,.105,.095,.05),15,3+g)
    # the crest: a shell with its husk drop, and the knot below
    for i in range(7):a=(i-3)*.33;c.tube([(0,Y(20.14),.60),(math.sin(a)*.14,Y(20.14)+math.cos(a)*.16,.68),(math.sin(a)*.25,Y(20.14)+math.cos(a)*.32,.62)],[.03,.055,.050],.003,4)
    c.tube([(0,Y(20.18),.0),(0,Y(20.18),.58)],[.22,.16],.02,2);acanth(c,[(0,Y(20.18),.66),(0,Y(20.02),.68),(0,Y(19.84),.62),(0,Y(19.66),.54)],.12,.09,4);fruit(c,[(0,Y(19.98),.62),(0,Y(19.72),.58)],(.07,.05),6,9)
    c.ell((0,Y(18.20),.24),(.14,.12,.13),.02)
    for g in(-1,1):
        c.tube([(0,Y(18.18),.28),(g*.20,Y(18.32),.34),(g*.30,Y(18.18),.30),(g*.10,Y(18.12),.28)],[.04,.06,.055,.03],.006,5,flat=.6,axis=(0,0,1),gn=3)
    acanth(c,[(0,Y(18.10),.20),(0,Y(17.90),.25),(0,Y(17.70),.22),(0,Y(17.48),.10)],.24,.13,6)
    if front:   # the long pendants of fruit and ribbon down the street face
        fruit(c,[(0,Y(17.80),.12),(0,Y(17.2),.16),(.01,Y(16.5),.14),(0,Y(15.55),.07)],(.10,.16,.13,.11,.05),38,4)
        for g in(-1,1):fruit(c,[(g*.40,Y(17.78),.10),(g*.44,Y(17.3),.13),(g*.42,Y(16.7),.08)],(.07,.10,.04),14,6+g);ribbon(c,[(g*.06,Y(17.75),.10),(g*.26,Y(17.35),.14),(g*.16,Y(16.95),.10),(g*.28,Y(16.45),.07)],.11,.014,1.6,.02,.01,(0,0,1),(1,1,.9,.6),3+g)
        ribbon(c,[(-.02,Y(16.4),.08),(.14,Y(16.1),.10),(-.10,Y(15.8),.08)],.09,.014,1.4,.02,.01,(0,0,1),(1,1,.6),9)
    c.crisp(1.0,.03,.014);Z=(np.arange(c.n[2])*c.c+c.lo[2])[None,None,:];c.F=np.maximum(c.F,(-Z).astype(np.float32))
    from selforn import solid as plug
    plug(c);return c.mesh(tris or(11000 if front else 6500),.24,keep=lambda p:p[:,2]>.004)
def crest(cell=.0115,tris=9000):
    """a crown on its cushion of shields, scrolls and fruit, over a pier of the north pavilion; y=0 is the pier's cornice"""
    c=Clay((-.80,-.30,-.72),(.80,1.74,.80),cell,.02);c.tube([(0,0,0),(0,.35,0),(0,.85,0),(0,1.05,0)],[.50,.47,.42,.44],.02,3)
    for q in range(4):
        R=rot(q*90);c.frame((0,0,0),R);c.ell((0,.44,.40),(.30,.36,.10),.008);c.ell((0,.46,.42),(.24,.30,.20),.004);c.tube([(.285*math.sin(a),.44+.345*math.cos(a),.50) for a in np.linspace(0,TAU,37)],.030,.004,1)
        for g in(-1,1):spiral(c,(g*.20,.82,.48),.095,1.4,.040,g,-.4,rise=.05,tail=[(g*.34,.50,.46),(g*.34,.68,.48)]);spiral(c,(g*.27,.10,.50),.10,1.4,.042,g,1.2,rise=.05,tail=[(g*.04,.10,.52),(g*.14,.05,.52)])
        fruit(c,[(-.34,.70,.50),(-.16,.66,.60),(0,.63,.63),(.16,.66,.60),(.34,.70,.50)],(.045,.06,.065,.06,.045),13,q+2)
        c.frame((0,0,0),rot(q*90+45));acanth(c,[(0,.02,.66),(0,.30,.68),(0,.60,.60),(0,.86,.52)],.16,.11,6);c.tube([(0,.0,.60),(0,.10,.68),(0,.16,.62)],[.07,.09,.05],.01,4);spiral(c,(0,.90,.50),.0001+.07,1.2,.03,1,0,rise=.02)
    c.frame();ring=lambda y,R,r:c.tube([(math.sin(a)*R,y,math.cos(a)*R) for a in np.linspace(0,TAU,61)],r,.004,1)
    ring(.97,.475,.040);c.tube([(0,.97,0),(0,1.12,0)],.47,.006,2);ring(1.12,.485,.034)
    for i in range(24):a=i*TAU/24;c.ell((math.sin(a)*.485,1.045,math.cos(a)*.485),(.034,.030,.034) if i%3 else (.050,.040,.050),.003)
    c.ell((0,1.14,0),(.45,.36,.45),.004)
    for i in range(8):
        a=i*TAU/8;c.frame((0,0,0),rot(math.degrees(a)))
        if i%2:c.ell((0,1.21,.49),(.05,.05,.045),.003);[c.ell((g*.055,1.17,.49),(.030,.032,.03),.003) for g in(-1,1)]
        else:
            for t in(-.6,0,.6):c.tube([(0,1.13,.49),(math.sin(t)*.07,1.13+math.cos(t)*.09,.52),(math.sin(t)*.13,1.13+math.cos(t)*.17,.51)],[.022,.040,.014],.003,4,flat=.6,axis=(0,0,1))
            for j in range(6):b=.35+j*.20;c.ell((0,1.14+.37*math.sin(b),.46*math.cos(b)),(.022,.022,.022),.002)
    c.frame();c.tube([(0,1.44,0),(0,1.54,0)],[.10,.06],.01,2);c.ell((0,1.56,0),(.075,.07,.075),.004);c.ell((0,1.67,0),(.075,.055,.075),.003,box=.006)
    # the winged child's head at the foot of the front, and fruit hanging over the edge
    o=V(0,.02,.70);c.ell(o,(.105,.125,.105),.01);c.ell(o+V(0,-.045,.05),(.070,.060,.06),.02);c.ell(o+V(0,-.015,.105),(.017,.022,.018),.006)
    for g in(-1,1):
        c.cut('ell',o+V(g*.038,.012,.098),(.022,.013,.02),.004);c.ell(o+V(g*.038,.008,.088),(.014,.011,.012),.002);c.ell(o+V(g*.048,-.040,.075),(.034,.032,.03),.01)
        for i in range(6):a=.05+i*.34;c.ell(o+V(g*.105*math.sin(a),.10*math.cos(a)+.03,.045-.02*i*.5),(.040,.036,.045),.004)
        for r in range(2):
            for j in range(5):t=j/4;c.tube([o+V(g*(.09+.03*j),-.03-.03*r,.0),o+V(g*(.17+.06*j),.06-.07*j*.9-.05*r,.03-.02*r),o+V(g*(.22+.085*j),.10-.10*j-.06*r,.0)],[.022,.034,.012],.003,4,flat=.4,axis=(0,0,1))
    fruit(c,[(0,-.10,.72),(0,-.28,.70)],(.06,.035),6,3);c.crisp(1.0,.024,.011);Y=(np.arange(c.n[1])*cell+c.lo[1])[None,:,None];Z=(np.arange(c.n[2])*cell+c.lo[2])[None,None,:];c.F=np.maximum(c.F,np.minimum((-.01-Y),(.60-Z)).astype(np.float32))
    from selforn import solid as plug
    plug(c);return c.mesh(tris,.24,keep=lambda p:p[:,1]>-.34)
if __name__=='__main__':
    n=sys.argv[1];f={'colman':man,'colmuse':muse,'colputto':lambda *a:youth('colputto',*a),'colputtol':lambda *a:youth('colputtol',*a),'colboy':boy,'colcart':lambda *a:shield(True,*a),'colcarts':lambda *a:shield(False,*a),'colcrest':crest}[n]
    a=[float(sys.argv[3]),int(sys.argv[4])] if len(sys.argv)>4 else [];save(n,f(*a),sys.argv[2],.02)
