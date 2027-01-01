"""The statues over the London Palladium: a draped figure with a staff between two seated ones on the middle pedestal, and one standing with staff and shield at each end.
Each is modelled life size (about 1.7 m); x to her left, y up, z the way she faces. Poses are read from photographs."""
from vicmem import *
from vicmem import _mesh
YF=('female','young','averagemuscle')
def tress(c,m):
    """thick waved hair drawn back from the brow over the ears, with a braid across it"""
    H=lambda *p:m.at('head',p);s=m.s*(m.fit[2] if m.fit else 1);R=m.G['head'];c.frame(H(0,1.712,-.018),R);c.ell((0,.010*s,-.004*s),(.090*s,.086*s,.098*s),.004);c.frame()
    for g in(-1,1):
        for i in range(9):u=i/8;c.tube([H(g*.006,1.786+.012*math.sin(3*u)-.010*u,.090-.155*u),H(g*.056,1.772+.012*math.sin(3*u)-.010*u,.080-.145*u),H(g*(.092-.004*u),1.722-.006*u,.046-.115*u),H(g*(.090-.034*u),1.678,.004-.086*u),H(g*.02,1.690,-.100)],[.008,.0125,.0145,.0125,.007],.003,4,gn=3,gd=.35,gp=i)
    c.ell(H(0,1.70,-.118),(.046,.042,.040),.004);c.tube([H(.032*math.cos(a)*(1-a/22),1.70+.030*math.sin(a)*(1-a/22),-.150-.001*a) for a in np.linspace(0,12.6,40)],.010,.002,3)
    c.tube([H(math.sin(a)*.096,1.772-.022*(1-math.cos(a)),-.006+math.cos(a)*.094) for a in np.linspace(-2.2,2.2,40)],.0115,.002,2,gn=3,gd=.35)
def clothfold(c,m,top,hem,legs=True):
    T=lambda *p:m.trunk([p])[0];kl,kr=m.j['lowerleg01.L'],m.j['lowerleg01.R']
    pleat(c,lambda p:np.stack([.25*np.sin(p[:,1]*5)+(p[:,0]-.0)*.3,-np.ones(len(p)),.1+0*p[:,0]],1),lambda p:np.clip((.98-p[:,1])*8,0,1)*np.clip((p[:,1]-hem)*12,0,1)*np.clip((np.minimum(np.linalg.norm(p-kl,axis=1),np.linalg.norm(p-kr,axis=1))-.06)*8,.25,1),.022,.052,.50,3,.28,1.,.4)
    pleat(c,lambda p:np.stack([-p[:,0]*1.2,-np.ones(len(p)),0*p[:,0]],1),lambda p:np.clip((p[:,1]-1.0)*9,0,1)*np.clip((top-p[:,1])*9,0,1)*(np.abs(p[:,0])<.24),.010,.036,.30,9,.28)
def stand(kind,cell=.0064,tris=14000):
    mid=kind=='palmid';c=Clay((-.50,-.03,-.42),(.62,2.0,.46),cell,.03)
    if mid:
        P={'root':(0,0,3),'spine':(4,0,-5),'neck':(12,0,0),'head':(16,4,-3),'arm.R':(-.62,-.72,.06),'fore.R':(.72,-.02,.66),'hand.R':(.9,.0,.3,-60),'arm.L':(.66,.10,.30),'fore.L':(.16,.97,.06),'hand.L':(0,.96,.25,30),'thigh.L':(.14,-.93,.34),'shin.L':(.02,-.97,-.24),'thigh.R':(-.02,-1,.03),'shin.R':(-.02,-1,-.05),'foot.L':(.25,-.5,.83),'foot.R':(-.25,-.5,.83),'curl.L':(30,66,70,74,78),'curl.R':(20,46,50,54,58)}
    else:
        P={'root':(0,0,-4),'spine':(8,-2,5),'neck':(16,2,0),'head':(22,2,-4),'arm.R':(-.30,-.93,.16),'fore.R':(-.02,-.86,.50),'hand.R':(.1,-.55,.83,0),'arm.L':(.52,-.80,.10),'fore.L':(.34,.62,.70),'hand.L':(.1,.9,.3,30),'thigh.R':(-.10,-.95,.28),'shin.R':(-.02,-.98,-.20),'thigh.L':(.02,-1,.02),'shin.L':(.02,-1,-.05),'foot.L':(.25,-.5,.83),'foot.R':(-.25,-.5,.83),'curl.L':(30,66,70,74,78),'curl.R':(15,34,38,42,46)}
    m=Man(c,P,sex='female',age='young',muscle='averagemuscle',at=(0,.04,0));J=m.j;T=lambda *p:m.trunk([p])[0]
    leg=np.minimum(m.pad({3:.008,4:.012,8:.012,9:.010},.012),m.body).astype(np.float32);c.F=np.full_like(leg,1e3);g=1 if mid else -1   # g: the side of the bent knee
    gown(c,m,.02,1.07,.006,.055,(.003,.030),11,5 if mid else 8,(0,-.03),cling=([0,g*20%360 if g>0 else 60,90,180,270,340,360],[.25,.35,.9,1,.9,.35,.25]) if g>0 else ([0,60,90,180,270,335,360],[.4,.8,.9,1,.9,.3,.4]),top=1.30,t=.011,blouse=.9)
    c.F=join(c.F,leg,.030);skirt=c.copy()
    # short overskirt that ends in a rippled edge at mid thigh, tied at the waist
    c.F=np.full_like(leg,1e3);gown(c,m,.66 if mid else .74,1.08,.024,.050,(.003,.022),15,12,(0,-.01),top=1.14,t=.008,wave=.045,blouse=.2);add(c,skirt)
    hL,hR=T(.16,1.05,.03),T(-.16,1.05,.03)
    if mid:
        # the mantle she gathers at her breast, falling down her right side and round behind
        w=J['wrist.R'];ribbon(c,[T(-.13,1.36,-.10),T(-.20,1.35,-.01),J['lowerarm01.R']+V(.02,.04,.05),w+V(.02,.0,.03),T(.10,1.16,.13),hL+V(.03,-.06,.02)],.20,.011,2.6,.020,.012,((0,.3,-1),(-1,.5,.4),(-.4,.2,1),(0,.2,1),(0,.3,1),(1,.2,.4)),(.5,.8,1,.8,.9,.7),5)
        ribbon(c,[hL+V(.02,.0,.02),hL+V(.07,-.22,.0),hL+V(.10,-.52,-.04),hL+V(.11,-.88,-.07)],.26,.013,3,.026,.012,(1,0,.25),(.5,.9,1.1,1.2),6)
        ribbon(c,[T(-.12,1.38,-.10),T(-.20,1.15,-.10),hR+V(-.06,-.25,-.10),hR+V(-.06,-.72,-.12)],.34,.013,3.4,.028,.012,(-.6,0,-1),(.6,1,1,1),8)
    else:
        ribbon(c,[T(.12,1.42,-.06),T(.02,1.28,.12),T(-.10,1.12,.13),hR+V(.0,-.06,.05)],.13,.012,2,.016,.012,((.3,.6,-1),(0,.3,1),(0,.3,1),(-1,.2,.6)),(.7,1,1,.7),5)
        ribbon(c,[T(.12,1.40,-.10),T(.19,1.14,-.10),hL+V(.08,-.25,-.07),hL+V(.10,-.90,-.07)],.34,.013,3.2,.030,.012,(.8,0,-.8),(.6,1,1.1,1.2),8)
    clothfold(c,m,T(0,1.40,0)[1],.02);calm(c,.7);B=[T(math.sin(a)*.150,1.075+.010*math.cos(a),.018+math.cos(a)*.122) for a in np.linspace(0,6.283,40)]
    for d in(-.011,.011):c.tube([p+V(0,d,0) for p in B],.0115,.003,2)
    c.crisp(.9,.022,.010);hands(c,m,(1,2,5,6,7,10));tress(c,m);face(c,m,1.3)
    H=lambda *p:m.at('head',p)
    # the staff, and a low rough ground
    h=J['finger3-1.L'];c.tube([V(h[0]+.01,.02,h[2]+.0),V(h[0],h[1],h[2]),V(h[0]-.01,1.94 if mid else 1.98,h[2]-.01)],.0115,.001,2);c.ell((h[0]-.01,1.95,h[2]-.01),(.022,.03,.022),.004)
    c.ell((0,.0,.0),(.30,.045,.27),.01);c.floor(0);f=tuple(map(float,H(0,1.66,.08)))
    if kind=='palendl':c.F=c.F[::-1].copy();c.lo=np.array([-(c.lo[0]+(c.n[0]-1)*c.c),c.lo[1],c.lo[2]]);f=(-f[0],f[1],f[2])   # her twin at the north end, the other way about
    return c.mesh(tris,.30,focus=(f,.14,2.0))
def seat(kind,cell=.0068,tris=12000):
    left=kind=='palbook';c=Clay((-.66,-.03,-.50),(.66,1.62,.66),cell,.03);g=-1 if left else 1  # g: the side she turns to
    P={'spine':(g*10,-4,0) if left else (g*12,-16,0),'neck':(g*14,-4,0) if left else (g*6,-18,0),'hand.L':(-.5,-.2,.8,0),'hand.R':(.5,-.2,.8,0),'curl.L':(14,34,38,40,44),'curl.R':(14,34,38,40,44),'foot.L':(.1,-.35,.9),'foot.R':(-.1,-.35,.9)}
    if left:R={'R':(V(-.22,.86,.30),(-.9,-.5,.0)),'L':(V(.08,.84,.34),(.9,-.5,-.1)),'fL':(V(.02,.09,.36),(.1,.4,1)),'fR':(V(-.26,.09,.22),(-.4,.3,1))};hf=(-.55,-.12,.82);up=(.04,1,.02)
    else:R={'R':(V(-.02,1.02,.36),(-.9,-.5,.2)),'L':(V(.16,1.06,.34),(.9,-.6,.1)),'fL':(V(.30,.09,.22),(.4,.3,1)),'fR':(V(.02,.09,.34),(-.1,.4,1))};hf=(.35,-.62,.72);up=(.05,1,.22)
    m=place(c,P,up,(g*.45,0,1),(0,1,.1) if left else (.1,1,.55),hf,(0,.60,-.10),1.,R,sex='female',age='young',muscle='averagemuscle');J=m.j;body=m.body;T=lambda *p:m.trunk([p])[0]
    c.F=np.minimum(m.pad({3:.010,4:.014},.012),body).astype(np.float32);c.ell((0,.25,-.14),(.27,.27,.22),.04,box=.03);G=lap(c,m,.0,.014,.02);c.F=join(c.F,G,.03)
    kl,kr=J['lowerleg01.L'],J['lowerleg01.R'];hip=T(0,.98,0)
    # mantle thrown over the lap and blown out at the far side
    ribbon(c,[T(-g*.17,1.10,-.02),T(-g*.08,1.02,.12),(kl+kr)/2+V(0,.08,-.05),(kl if g>0 else kr)+V(g*.10,.02,.0),(kl if g>0 else kr)+V(g*.20,-.20,-.02),(kl if g>0 else kr)+V(g*.16,-.46,.0)],.40,.013,3.2,.030,.014,((0,.5,1),(0,.9,.5),(0,1,.3),(g*.6,.8,.3),(g,.2,.2),(g,0,.3)),(.5,.8,1,1,1,1.1),5)
    ribbon(c,[T(-g*.10,1.44,-.04),T(-g*.18,1.30,-.06),T(-g*.20,1.08,-.08),hip+V(-g*.24,-.30,-.08)],.26,.013,2.4,.022,.014,((-g*.5,.6,-.6),(-g,.2,-.3),(-g,0,-.2),(-g,0,0)),(.5,.9,1,1.1),3)
    pleat(c,lambda p:np.stack([(p[:,0]-0)*.7+.25*np.sin(p[:,1]*7),np.where(p[:,1]>.60,-.35,-1.),np.where(p[:,1]>.55,.9,.10)],1),lambda p:np.clip((.80-p[:,1])*9,0,1)*np.clip((p[:,1]+.02)*14,0,1)*np.clip((np.minimum(np.linalg.norm(p-kl,axis=1),np.linalg.norm(p-kr,axis=1))-.05)*9,.15,1),.019,.056,.46,3 if left else 6,.30,1.1,.5)
    pleat(c,lambda p:np.stack([-.5*g+0*p[:,0],-np.ones(len(p)),0*p[:,0]],1),lambda p:np.clip((p[:,1]-.82)*9,0,1)*np.clip((T(0,1.42,0)[1]-p[:,1])*9,0,1)*(np.abs(p[:,0]-hip[0])<.22),.011,.036,.30,9,.28)
    c.crisp(.9,.022,.010);hands(c,m,(1,2,5,6,7,10));tress(c,m);face(c,m,1.3);H=lambda *p:m.at('head',p)
    B=[T(math.sin(a)*.150,1.085,.018+math.cos(a)*.122) for a in np.linspace(0,6.283,40)];c.tube(B,.012,.003,2)
    a,b=J['wrist.R'],J['wrist.L']
    if left:   # an open book on her knee
        q=(a+b)/2+V(0,.02,.09)
        for s in(-1,1):c.ell(q+V(s*.085,.0,.0),(.088,.012,.115),.003,(0,-28,s*12),box=.004)
    else:   # the pipes she bends over
        q=(a+b)/2+V(.0,.06,.07)
        for i in range(7):x=(i-3)*.026;c.tube([q+V(x,.10,-.01),q+V(x,-.06-.018*i,.06)],.0125,.001,2)
        c.tube([q+V(-.09,.02,.035),q+V(.09,.02,.035)],.012,.003,2)
    c.floor(0);return c.mesh(tris,.30,focus=(tuple(map(float,H(0,1.66,.08))),.14,2.0))
if __name__=='__main__':
    n=sys.argv[1];a=[float(sys.argv[3]),int(sys.argv[4])] if len(sys.argv)>4 else [];save(n,(stand if n in('palmid','palend','palendl') else seat)(n,*a),sys.argv[2],.02)
