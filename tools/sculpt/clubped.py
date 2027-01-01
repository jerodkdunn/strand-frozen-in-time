"""The two pediment groups of Pall Mall. 'racped': the genius of motoring, winged, between children in an early car and two reclining women
(Royal Automobile Club, after Ferdinand Faivre, 1911). 'iodped': Britannia with spear and shield between seated men, shields, colours and guns
(United Service Club, 1858). Only parts of either can be made out from the street, so the poses are largely invented within the outlines seen.
Metres at full size; x along the wall, y up from the cornice, z out from the field of the pediment."""
from vicmem import *
from vicmem import _mesh
def who(c,P,s,at,root,sex='female',age='young',cloth=(3,4,8,9),t=.016,face_=True,curl=(20,38,42,46,50)):
    """a figure whose hips are at 'at', turned by root (yaw, pitch, roll); limb directions are those of the wall"""
    Q={'root':root,'curl.L':curl,'curl.R':curl,**P};m=Man(c,Q,scale=s,sex=sex,age=age,muscle='averagemuscle' if sex=='female' else 'maxmuscle',at=(0,0,0)) if 0 else None
    probe=person(Clay((0,0,0),(.02,.02,.02),.02),Q,scale=s,sex=sex,age=age)[0]['root'] if 0 else None
    b=base();v=shaped(sex=sex,age=age);h=(v[b[2]['joints'][b[2]['bones']['root']['head']]].mean(0)-[0,v[b[1]].reshape(-1,3)[:,1].min(),0])*s
    m=Man(c,Q,scale=s,sex=sex,age=age,muscle='averagemuscle',at=tuple(np.array(at,float)-h));k={i:t for i in cloth}
    F=np.minimum(m.pad(k,.014),m.body) if cloth else m.body;c.F=np.minimum(c.F,F).astype(np.float32);return m
def near(c,m,parts,r=.03):
    """a mask for points on the given parts of a body"""
    lab=np.isin(m.L,parts)&(m.body<.05*m.s);w=gaussian_filter(lab.astype(np.float32),1.5);return lambda p:np.clip(c.at(w,p)*1.6,0,1)
def folds_(c,m,parts,d,amp=.022,w=.07,L=.6,seed=1):pleat(c,lambda p:np.tile(np.array(d,float),(len(p),1))+.25*np.stack([np.sin(p[:,1]*5),np.cos(p[:,0]*4),0*p[:,0]],1),near(c,m,parts),amp,w,L,seed,.25,1.,.4)
def locks(c,m,wild=0):
    H=lambda *p:m.at('head',p);s=m.s*(m.fit[2] if m.fit else 1)
    c.frame(H(0,1.712,-.018),m.G['head']);c.ell((0,.012*s,-.006*s),(.087*s,.084*s,.098*s),.006);c.frame()
    for g in(-1,1):
        for i in range(4):u=i/3;c.tube([H(g*.006,1.786-.01*u,.086-.15*u),H(g*.060,1.768-.01*u,.074-.13*u),H(g*.088,1.712,.040-.11*u),H(g*.06,1.672,-.02-.08*u)],[.010*s,.014*s,.015*s,.012*s],.004,4,gn=3,gd=.35,gp=i)
def wings(c,root,sx,span,rise,n=9,d=.03,z=.02):
    """spread wing in low relief: three ranks of feathers"""
    R=np.array(root,float)
    for rank,(l,r,k) in enumerate(((1.,.050,n),(.66,.046,n-1),(.38,.050,n-3))):
        for i in range(k):
            u=i/(k-1);a=math.radians(64-112*u);b=R+V(sx*span*.42*u*(1-.1*rank),rise*.42*(1-u*.5)-.02,z+.03*rank);e=b+V(sx*math.cos(a)*span*.62*l,math.sin(a)*span*.62*l,0);c.tube([b,(b+e)/2+V(0,.02,.03),e],[r*.7,r,r*.35],.004,4,flat=.38,axis=V(0,0,1))
    c.tube([R,R+V(sx*span*.18,rise*.48,z+.07),R+V(sx*span*.46,rise*.30,z+.07)],[.06,.075,.04],.02,5)
def wheel(c,p,r,t=.05,n=10,tilt=0):
    M=rot(tilt);f=lambda a,q:np.array(p)+M@V(math.cos(a)*q,math.sin(a)*q,0)
    c.tube([f(a,r) for a in np.linspace(0,6.2832,40)],t,.004,1);c.ell(p,(t*1.5,t*1.5,t*1.5),.01)
    for i in range(n):a=i/n*6.2832;c.tube([f(a,0),f(a,r)],max(.021,t*.5),.004,1)
def shield(c,p,r,tilt=(0,0,0)):
    M=rot(*tilt);c.frame(p,M);c.ell((0,0,0),(r,r,.07),.006);c.tube([(math.cos(a)*r*.95,math.sin(a)*r*.95,.02) for a in np.linspace(0,6.2832,44)],.028,.006,1);c.ell((0,0,.06),(r*.3,r*.3,.06),.01)
    for i in range(10):a=i*.6283;c.tube([(math.cos(a)*r*.32,math.sin(a)*r*.32,.07),(math.cos(a)*r*.74,math.sin(a)*r*.74,.055)],[.03,.008],.004,2)
    c.frame()
def recline(c,g,x,s,y=.25,z=.34,seed=1):
    """a woman lying with her head towards the middle; g=+1 on the right of the group"""
    P={'spine':(g*-14,6,g*-22),'neck':(0,-4,g*-14),'head':(-g*18,-8,g*-12)};a,b=('L','R') if g<0 else ('R','L')   # a: the arm towards the middle
    P.update({'arm.'+a:(-g*.34,-.88,.30),'fore.'+a:(-g*.72,-.30,.62),'hand.'+a:(-g*.8,-.1,.5,0),'arm.'+b:(g*.62,-.30,.66),'fore.'+b:(g*.86,-.42,.16),'hand.'+b:(g*.9,-.4,.1,0),
      'thigh.'+a:(g*.93,.05,.34),'shin.'+a:(g*.97,-.20,.02),'thigh.'+b:(g*.82,.50,.22),'shin.'+b:(g*.66,-.74,.06),'foot.L':(g*.8,-.35,.45),'foot.R':(g*.8,-.35,.45)})
    m=who(c,P,s,(x,y*s,z),(g*12,4,g*58));J=m.j;folds_(c,m,(8,9),(g*.3,-1,.1),.030,.085,.8,seed);folds_(c,m,(3,4),(g*1.,-.35,0),.018,.06,.5,seed+3)
    ka,kb=J['lowerleg01.'+a],J['lowerleg01.'+b];h=np.array([x,y*s,z])
    ribbon(c,[h+V(-g*.10,.24*s,.10),h+V(g*.16*s,.24*s,.22),kb+V(-g*.02,.07,.06),kb+V(g*.22*s,-.22*s,.10),kb+V(g*.40*s,-.46*s,.12)],.44*s,.016,4.2,.034,.014,((0,1,.6),(0,1,.6),(0,1,.6),(g*.7,.5,.5),(g*.8,.3,.6)),(.5,.9,1,1,.8),seed)
    ribbon(c,[h+V(-g*.30*s,.10*s,.12),h+V(-g*.05*s,-.02*s,.24),h+V(g*.28*s,-.06*s,.26),ka+V(0,-.10*s,.12),ka+V(g*.35*s,-.12*s,.12)],.34*s,.016,4.,.032,.014,(0,.55,.85),(.6,1,1,1,.7),seed+5)
    locks(c,m);return m
def rac(cell=.0185,tris=26000):
    c=Clay((-5.9,-.05,-.12),(5.9,2.55,.95),cell,.03);z=.30
    # the genius: arms spread over the children, mantle flying
    wings(c,(.14,1.45,.10),1,1.35,.66);wings(c,(-.14,1.45,.10),-1,1.35,.66)
    P={'spine':(6,4,-3),'neck':(-8,-4,0),'head':(-10,-6,4),'arm.R':(-.82,-.18,.42),'fore.R':(-.88,-.34,.30),'hand.R':(-.9,-.3,.3,0),'arm.L':(.70,.62,.28),'fore.L':(.28,.95,.10),'hand.L':(.2,.95,.2,0),'thigh.L':(.14,-.93,.32),'shin.L':(.02,-.97,-.22),'thigh.R':(-.03,-1,.04),'shin.R':(-.04,-1,-.06),'foot.L':(.3,-.6,.75),'foot.R':(-.3,-.6,.75)}
    m=who(c,P,1.18,(0,1.13,z),(0,0,3));J=m.j;folds_(c,m,(8,9),(.25,-1,0),.040,.11,1.2,2);folds_(c,m,(3,4),(.5,-1,0),.022,.07,.6,4)
    for g in(-1,1):ribbon(c,[V(g*.08,1.28,z+.12),V(g*.17,.93,z+.17),V(g*.22,.52,z+.13),V(g*.30,.07,z+.10)],.44,.017,4.,.038,.015,(g*.35,0,1),(.5,.9,1.1,1.2),8+g)
    ribbon(c,[V(-.17,1.60,z+.02),V(.02,1.36,z+.21),V(.20,1.20,z+.16),V(.54,1.14,.20),V(.90,1.28,.14)],.34,.018,3.,.035,.016,((0,.4,1),(0,.3,1),(0,.4,1),(0,.9,.5),(0,.9,.4)),(.6,1,1,1.1,.7),3);locks(c,m)
    h=J['finger3-1.L'];c.tube([h+V(0,-.22,0),h+V(0,.12,0)],[.03,.05],.006,2);c.ell(h+V(0,.20,0),(.07,.12,.07),.02)
    for g in(-1,1):
        # children in a little car: wheels, bonnet and a curled dash
        for q in(1.10,2.16):wheel(c,(g*q,.36,.52),.32,.042)
        c.ell((g*1.66,.46,.34),(.66,.15,.20),.03,box=.05);c.ell((g*2.12,.66,.32),(.22,.17,.18),.03,box=.05);c.tube([V(g*1.84,.60,.34),V(g*1.92,.92,.34),V(g*1.80,1.02,.34)],.03,.01,4)
        for sc,X,y,a in((1.10,1.30,.80,1),(.95,1.72,.74,-1)):
            Q={'spine':(g*14,-8,g*-6),'neck':(g*12,0,0),'head':(g*18,-4,g*-6)};i,o=('R','L') if g>0 else ('L','R')
            Q.update({'arm.'+o:(g*.82,.05 if a>0 else -.35,.35),'fore.'+o:(g*.70,.62 if a>0 else .05,.2),'hand.'+o:(g*.7,.6,.2,0),'arm.'+i:(-g*.55,-.55,.55),'fore.'+i:(g*.2,-.2,.95),'hand.'+i:(g*.2,-.1,.95,0),'thigh.L':(g*.72,-.10,.62),'thigh.R':(g*.72,-.06,.60),'shin.L':(g*.40,-.90,.1),'shin.R':(g*.40,-.90,.1),'foot.L':(g*.7,-.5,.4),'foot.R':(g*.7,-.5,.4)})
            b=who(c,Q,sc,(g*X,y,.34),(g*25,0,g*-6),age='child',cloth=());locks(c,b)
        recline(c,g,g*3.42,1.30,seed=11 if g>0 else 21)
        # cogs, a horn and leaves running into the corner
        for i in range(6):a=.2+i*.33;c.tube([V(g*(4.55+.20*i),.05,.16),V(g*(4.62+.20*i),.26-.026*i,.28),V(g*(4.80+.20*i),.10,.30)],[.035,.075,.02],.01,4,flat=.5,axis=V(0,0,1))
    calm(c,.6);c.crisp(1.,.05,.025);c.F=np.maximum(c.F,-(np.arange(c.n[2])*c.c+c.lo[2]+.02)[None,None,:]).astype(np.float32);c.floor(0);return c.mesh(tris,.35)
def iod(cell=.0150,tris=22000):
    c=Clay((-4.1,-.05,-.12),(4.1,2.35,.95),cell,.025);z=.34
    P={'spine':(4,2,2),'neck':(8,-2,0),'head':(10,-4,0),'arm.R':(-.80,-.10,.45),'fore.R':(-.12,.95,.18),'hand.R':(0,.95,.3,-60),'arm.L':(.62,-.70,.25),'fore.L':(.50,-.30,.80),'hand.L':(.5,-.2,.8,0),'thigh.L':(.16,-.93,.32),'shin.L':(.02,-.97,-.24),'thigh.R':(-.03,-1,.04),'shin.R':(-.03,-1,-.05),'foot.L':(.3,-.5,.8),'foot.R':(-.3,-.5,.8)}
    m=who(c,P,1.06,(0,1.02,z),(0,0,0));J=m.j;folds_(c,m,(8,9),(.2,-1,0),.034,.085,.9,2);folds_(c,m,(3,4),(.3,-1,0),.016,.055,.45,4)
    for g in(-1,1):ribbon(c,[V(g*.08,1.15,z+.12),V(g*.16,.80,z+.17),V(g*.20,.40,z+.12),V(g*.24,.05,z+.10)],.40,.014,4.,.034,.012,(g*.35,0,1),(.5,.9,1.1,1.1),8+g)
    H=lambda *p:m.at('head',p);c.frame(H(0,1.735,-.01),m.G['head']);c.ell((0,.02,-.01),(.11,.11,.13),.006);c.tube([(0,.05,.13),(0,.16,.08),(0,.19,-.02),(0,.13,-.14),(0,-.02,-.19)],[.014,.034,.042,.036,.014],.006,4,flat=.5,axis=V(1,0,0));c.frame()
    h=J['finger3-1.R'];c.tube([V(h[0],.03,h[2]),V(h[0],1.98,h[2])],.022,.002,1);shield(c,(.46,.52,.60),.42,(12,-8))
    for g in(-1,1):
        Q={'spine':(g*10,-14,g*-4),'neck':(g*10,-6,0),'head':(g*16,-6,0)};i,o=('R','L') if g>0 else ('L','R')
        Q.update({'arm.'+o:(g*.55,-.72,.40),'fore.'+o:(g*.45,.10,.88),'hand.'+o:(g*.4,.2,.9,0),'arm.'+i:(-g*.45,-.78,.42),'fore.'+i:(g*.1,-.25,.95),'hand.'+i:(g*.1,-.2,.95,0),'thigh.L':(.45,-.05,.88) if g>0 else (-.10,.0,1),'thigh.R':(.10,0,1) if g>0 else (-.45,-.05,.88),'shin.L':(g*.12,-.98,-.02),'shin.R':(g*.20,-.96,.05),'foot.L':(.3,-.4,.85),'foot.R':(-.3,-.4,.85)})
        c.ell((g*1.10,.32,.24),(.34,.32,.26),.02,box=.04);b=who(c,Q,.98,(g*1.10,.78,.26),(g*16,0,0),sex='male',cloth=(3,4,5,8),t=.016);folds_(c,b,(8,),(g*.4,-1,0),.024,.07,.6,5);locks(c,b)
        ribbon(c,[V(g*.92,1.24,.20),V(g*1.24,1.16,.46),V(g*1.36,.84,.50),V(g*1.44,.42,.56),V(g*1.46,.06,.52)],.34,.014,3.6,.032,.012,((0,.6,1),(0,.4,1),(g*.3,.2,1),(g*.3,0,1),(g*.3,0,1)),(.5,1,1,1.1,1),6)
        shield(c,(g*1.86,.36,.48),.34,(g*18,-10));shield(c,(g*.98,.30,.80) if g<0 else (g*1.02,.24,.82),.24,(0,-14))
        # furled colours leaning out behind the figures, a gun and its shot
        for j,(x0,x1,y1) in enumerate(((.55,1.05,1.72),(.72,1.62,1.45),(.95,2.10,1.12))):
            a,b_=V(g*x0,.25,.10),V(g*x1,y1,.12);c.tube([a,b_],.024,.003,1);d=(b_-a)/np.linalg.norm(b_-a);c.ell(b_+d*.06,(.035,.07,.035),.004);ribbon(c,[a+(b_-a)*.95,a+(b_-a)*.72+V(g*.05,-.05,.06),a+(b_-a)*.50+V(g*.06,-.12,.05)],.30,.014,3.2,.034,.012,(0,.1,1),(.35,1,.6),j+1)
        c.tube([V(g*1.90,.30,.22),V(g*2.80,.34,.34)],[.12,.085],.01,2);c.tube([V(g*2.78,.34,.34),V(g*2.84,.34,.345)],.11,.01,1);wheel(c,(g*2.30,.26,.44),.24,.030,8)
        for i,(x,y) in enumerate(((2.92,.09),(3.10,.09),(3.01,.25),(3.28,.08))):c.ell((g*x,y,.34),(.095,.095,.095),.004)
    calm(c,.6);c.crisp(1.,.045,.022);c.F=np.maximum(c.F,-(np.arange(c.n[2])*c.c+c.lo[2]+.02)[None,None,:]).astype(np.float32);c.floor(0);return c.mesh(tris,.35)
if __name__=='__main__':
    for k in sys.argv[2:] or('racped','iodped'):save(k,dict(racped=rac,iodped=iod)[k](),sys.argv[1],.03)
