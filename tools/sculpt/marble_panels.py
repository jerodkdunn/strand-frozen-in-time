"""Marble Arch: the four framed reliefs over the side arches. Each picture 1.72 wide and 1.62 high, carved .3 deep."""
from marble_relief import *
def stage(cell):return Clay((-.90,-.03,-.35),(.90,1.68,.70),cell,.015)
def dressed_woman(c,P,S,feet,turnz=0.,belt=1.10,nf=5,width=.17,hem=.0,amp=.035,over=True,mantle=None,knot=True,bare=False,seed=1,off=None,male=False,legs=True,**k):
    """a standing figure in a girdled gown that falls in deep straight folds, one leg pressing through"""
    m0=body(Clay((-.1,-.1,-.1),(.1,.1,.1),.05),P,S,(0,0,0),**k);lo=min(m0.j['foot.L'][1],m0.j['foot.R'][1])-.075*S;x0=m0.j['root'][0];old=c.F;c.F=np.full_like(old,1e3);m=body(c,P,S,(feet[0],feet[1]-lo,feet[2]),**k);J=m.j;s=S;T=m.trunk;skin=m.body.copy();Rt=J['root'];fl=feet[1]
    D=m.pad({3:.010,4:.016,8:.014,9:.014,2:-.02,5:-.02,6:-.03,7:-.03,1:-.03,10:-.02},.012);D=gaussian_filter(np.clip(D,-.12,.12),.007/c.c);c.F=D.astype(np.float32)
    f=T([[0,belt,.0]])[0];b=T([[0,.93,.0]])[0];mid=(J['foot.L']+J['foot.R'])/2;off=off or (0,0)
    if legs:
        for w,z,n,ph,a in((width,.055,nf,seed*.9,amp),(width*1.05,-.03,nf-1,seed*1.7+1,amp*1.1)):
            ribbon(c,[(f[0],f[1]-.01,f[2]+z+.02),(b[0],b[1],b[2]+z+.035),((b[0]*.55+mid[0]*.45),(b[1]+fl)*.52,mid[2]*.5+b[2]*.5+z+.03),(mid[0]+off[0],fl+.012+hem,mid[2]+z+.03)],[(w*.62*s,0,0),(w*.98*s,0,0),(w*1.12*s,0,0),(w*1.32*s,0,0)],n,a*s,.011*s,ph,.015,grow=.45,zig=1.25)
    g=np.random.default_rng(seed)
    if over:   # overfold of the tunic below the girdle, its hem in zigzags
        for sd in(-1,1):
            q=T([[sd*.075,belt+.02,.085]])[0];e=T([[sd*.105,.90,.105]])[0];ribbon(c,[q,(q+e)/2+P0(0,0,.02),e+P0(sd*.01,-.02,.012)],[(.085*s,0,-.02*sd),(.10*s,0,-.02*sd),(.12*s,0,-.02*sd)],2,.030*s,.010*s,seed+sd,.045,zig=1.4)
    B=[T([[.148*math.sin(a),belt+.012*math.cos(2*a),.020+.122*math.cos(a)]])[0] for a in np.linspace(-1.9,1.9,15)]
    for q in(-.010,.010):c.tube([p+P0(0,q*s,0) for p in B],.0085*s,.002,3)
    for i in range(0 if bare else 7):   # folds of the bodice drawn from the shoulders to the girdle
        u=i/6;P_=T([[-.13+.26*u,1.40-.05*math.sin(u*math.pi),.075+.05*math.sin(u*math.pi)],[-.105+.21*u,1.28,.13+.02*math.sin(u*math.pi)],[-.07+.14*u,1.13,.135]]);c.score(P_,.020*s,.009*s,.003,6,ridge=i%2==0)
    if mantle:
        for (P_,W_,n,ph,a) in mantle(m,T,J,s):ribbon(c,P_,W_,n,a*s,.011*s,ph,.03,grow=.35,zig=1.2)
    keep=[1,2,6,7,10]+([5] if not male else []);c.F=np.where(gaussian_filter(np.isin(m.L,keep+([3] if bare else [])).astype(np.float32),.9)>.5,np.minimum(c.F,skin),np.minimum(c.F,skin+.003)).astype(np.float32)
    if knot:knot_hair(c,m,nl=9)
    c.F=np.minimum(old,c.F);return m
def tube(c,P,r,**o):c.tube([P0(*p) for p in P],r,.004,5,**o)
def helmet(c,m,plume=True):
    H=lambda *p:m.at('head',P0(*p));S=m.s;R=m.G['head'];c.frame(H(0,1.728,.014),R);c.ell((0,0,0),P0(.092,.092,.115)*S,.004);c.frame();c.tube([H(.094*math.sin(a),1.712+.010*math.cos(a),.024+.120*math.cos(a)) for a in np.linspace(-2.6,2.6,24)],.007*S,.002,2)
    if plume:
        for i,(y,z) in enumerate(((.0,0),(.018,-.004),(.036,-.008))):c.tube([H(0,1.79+y,.145),H(0,1.865+y,.10),H(0,1.885+y,.0),H(0,1.83+y*.8,-.105-y),H(0,1.70,-.14-y),H(0,1.61,-.13-y)],np.array([.010,.018,.020,.020,.018,.008])*S,.002,5,gn=5,gd=.34,gp=i)
def wingside(c,P,edge,tips,z,w=.032):feathers(c,edge,tips,z,w,rows=((1.,0.),(.60,.016),(.36,.030)),n=(9,8,7),arm=.028)
def base_ledge(c):c.ell((0,-.02,-.05),(.86,.045,.21),0,box=.004)
def s_left(c):
    "a Roman soldier with one foot on a stone, and a woman who has taken his sword"
    P={'root':(16,0,0),'spine':(4,0,0),'head':(26,2,0),'neck':(10,0,0),'arm.R':(-.86,-.62,-.05),'fore.R':(.82,-.42,.45),'hand.R':(.9,-.3,.2,0),'arm.L':(.42,-.90,.12),'fore.L':(-.05,-.86,.52),'hand.L':(0,-.7,.7,0),'curl.L':(20,30,35,40,45),'curl.R':(20,40,50,55,60),'thigh.R':(-.06,-1,.05),'shin.R':(.02,-1,-.06),'thigh.L':(.56,-.72,.55),'shin.L':(-.10,-1,-.12)}
    m0=body(Clay((-.1,-.1,-.1),(.1,.1,.1),.05),P,.88,(0,0,0),sex='male',muscle='maxmuscle');old=c.F;c.F=np.full_like(old,1e3);m=body(c,P,.88,(-.30,.03-m0.j['foot.R'][1]+.07,.0),sex='male',muscle='maxmuscle');J=m.j;T=m.trunk;s=.88;c.F=np.minimum(m.pad({3:.010,4:.010},.006),m.body).astype(np.float32)
    # cuirass edge, kilt of leather straps, cloak behind, short sleeves of strips, boots
    for y,r in((1.02,.012),(1.215,.007),(1.10,.005)):c.tube([T([[.158*math.sin(a),y-.03*math.cos(a)*(y<1.05),.020+.128*math.cos(a)]])[0] for a in np.linspace(-1.9,1.9,17)],r*s,.002,2)
    for row,(y0,y1,o) in enumerate(((1.02,.70,.0),(1.03,.84,.012))):
        for i in range(15):
            a=-1.75+3.5*i/14+.11*row;p=lambda y,k:T([[(.155*k)*math.sin(a),y,.020+(.126*k)*math.cos(a)]])[0];e=p(.95,1.22+.1*row)+P0(.02*(a>.3),y1-.95,0);c.tube([p(y0,1.03+o*4),p(.96,1.13+o*4),e],np.array([.018,.021,.021])*s,.0015,3,flat=.4,axis=(math.sin(a),0,math.cos(a)))
    for g in'LR':
        h=J['upperarm01.'+g];e=J['lowerarm01.'+g];d=(e-h)/np.linalg.norm(e-h)
        for i in range(7):a=i/7*6.283;n=P0(-d[1],d[0],0)*math.cos(a)+P0(0,0,1)*math.sin(a);c.tube([h+n*.052*s,h+d*.10*s+n*.064*s],.017*s,.0015,2,flat=.5,axis=n)
        k=J['lowerleg01.'+g];f=J['foot.'+g];q=(f-k)
        for u in(.42,.60,.78,.95):ring(c,k+q*u,q,(.062-.022*u)*s,.007*s,.003)
    c.ell(T([[-.02,1.30,.125]])[0],(.022,.022,.012),.002)
    b=old;c2=c.F.copy();c.F=np.full_like(c2,1e3);ribbon(c,[T([[-.10,1.40,-.03]])[0],T([[-.20,1.15,-.10]])[0],(-.44,.62,-.10),(-.46,.12,-.08)],[(.10,.02,0),(.12,.02,0),(.12,0,0),(.13,0,0)],3,.035,.011,.6,.05);c.F=np.minimum(c.F,c2);tube(c,[T([[-.13,1.41,.06]])[0],T([[.0,1.37,.115]])[0],T([[.13,1.42,.05]])[0]],.020,gn=5)
    helmet(c,m);c.F=np.minimum(c.F,old)
    f=J['foot.L'];c.ell((f[0]+.02,(f[1]-.07)*.5,f[2]+.05),(.15,(f[1]-.055)*.5,.16),.01,(12,0,0),box=.012);c.tube([(-.58+.18*math.cos(a),.13+.12*math.sin(a),-.05+.05*math.sin(a)) for a in np.linspace(0,6.283,30)],.012,.003,1);c.ell((-.58,.13,-.06),(.17,.115,.05),.004)
    P={'root':(-26,0,-2),'spine':(0,0,3),'neck':(-12,0,0),'head':(-34,4,0),'arm.R':(-.34,-.93,.12),'fore.R':(-.12,-.96,.22),'hand.R':(0,-1,.2,0),'arm.L':(.55,-.80,-.05),'fore.L':(-.86,.35,.42),'hand.L':(-.8,.4,.2,0),'curl.L':(25,60,65,70,75),'curl.R':(10,20,25,30,35),'thigh.R':(-.16,-1,.10),'shin.R':(-.06,-1,-.04),'thigh.L':(.20,-1,.14),'shin.L':(.24,-1,-.14)}
    man=lambda m,T,J,s:[([T([[-.16,1.0,.06]])[0],T([[-.02,.93,.16]])[0],T([[.14,.98,.10]])[0],T([[.20,1.06,.02]])[0]],[(.01,.045,.0),(.0,.06,.0),(.0,.055,.0),(.0,.03,0)],2,.4,.022),([T([[.10,1.02,.12]])[0],T([[.14,.75,.13]])[0],P0(T([[.18,.6,.1]])[0][0],.20,.12)],[(.05,.02,0),(.08,.02,0),(.10,.01,0)],3,1.,.04)]
    m=dressed_woman(c,P,.875,(.47,.03,.02),mantle=man,seed=2,off=(.02,0),over=False);h=m.j['wrist.L']
    tube(c,[(.555,1.15,.20),(.60,.98,.19),(.72,.52,.13),(.82,.12,.08)],[.016,.030,.030,.022],flat=.55);tube(c,[(.50,1.09,.205),(.62,1.12,.20)],.013);tube(c,[(.54,1.21,.205),(.548,1.17,.205)],.021);tube(c,[(.70,.62,.17),(.74,.60,.17)],.014)
def s_right(c):
    "a winged figure reaches over a tripod to a woman who offers an olive branch and leans on the horn of plenty"
    P={'root':(48,0,0),'spine':(4,-2,0),'neck':(12,0,0),'head':(26,0,0),'arm.L':(.95,-.08,.20),'fore.L':(.90,.40,.05),'hand.L':(.7,.6,.1,0),'curl.L':(10,20,25,30,35),'arm.R':(-.30,-.94,.18),'fore.R':(.10,-.96,.24),'hand.R':(0,-1,.1,0),'curl.R':(20,60,65,70,75),'thigh.R':(-.08,-1,.02),'shin.R':(-.14,-1,-.05),'thigh.L':(.10,-1,.16),'shin.L':(.06,-1,-.04)}
    w=c.F;c.F=np.full_like(w,1e3);wingside(c,None,[(-.50,1.20),(-.60,1.36),(-.70,1.44),(-.80,1.38)],[(-.52,.60),(-.60,.68),(-.72,.80),(-.84,1.06)],-.10);c.F=np.minimum(c.F,w)
    m=dressed_woman(c,P,.885,(-.45,.03,.0),seed=3,nf=5,width=.17,belt=1.10)
    P={'root':(-34,0,2),'spine':(2,0,0),'neck':(-12,0,0),'head':(-36,2,0),'arm.R':(-.62,-.76,.20),'fore.R':(-.86,.34,.30),'hand.R':(-.8,.4,.1,0),'curl.R':(25,60,65,70,75),'arm.L':(.42,-.90,-.02),'fore.L':(.30,-.92,.20),'hand.L':(.1,-.9,.3,0),'curl.L':(15,30,35,40,45),'thigh.R':(-.12,-1,.02),'shin.R':(-.03,-1,-.03),'thigh.L':(.20,-1,.20),'shin.L':(.06,-1,-.14)}
    man=lambda m,T,J,s:[([T([[-.17,1.02,.05]])[0],T([[-.04,.96,.155]])[0],T([[.12,.90,.13]])[0],T([[.20,.84,.03]])[0]],[(.0,.05,.0),(.0,.06,.0),(.0,.06,.0),(.0,.03,0)],2,.4,.022)]
    m=dressed_woman(c,P,.87,(.44,.03,.0),mantle=man,seed=5,nf=5,over=False);h=m.j['wrist.R'];g=np.random.default_rng(4)
    b=[h+P0(-.02,-.02,.03),h+P0(-.07,.05,.03),h+P0(-.16,.13,.01),h+P0(-.22,.16,0)];tube(c,b,.006);Q=spline(np.array(b),5)
    for i,p in enumerate(Q[2:]):
        for sd in(-1,1):e=p+P0(sd*.030-.015,.030*(1 if sd>0 else .3),.01);tube(c,[p,(p+e)/2+P0(0,0,.006),e],[.004,.011,.002],flat=.5,axis=(0,0,1))
    A=[(.76,.05,.02),(.75,.25,.05),(.70,.50,.08),(.655,.72,.09)];t=np.linspace(0,1,4);tube(c,A,[.024,.050,.082,.105],flat=.8,axis=(0,0,1));Q=spline(np.array(A,float),10)
    for i in range(12):   # the twist of the horn
        u=.05+.085*i;p=Q[int(u*(len(Q)-1))];r=np.interp(u,[0,.33,.66,1],[.024,.050,.082,.105]);c.tube([p+P0(r*x,-.45*r*x+.012*(1-x*x),r*.80*math.sqrt(max(0,1-x*x))+.003) for x in np.linspace(-1,1,9)],.0085,.003,2)
    for i in range(16):a=i*2.4;r=.095*(i/16)**.5;c.ell((.645+r*math.cos(a),.755+r*.55*math.sin(a),.12+.05*(1-i/16)),(.026,.026,.024),.002)
    for x in(-.17,.0,.17):tube(c,[(x*1.0,.52,.10+.05*(x==0)),(x*.72,.34,.09+.05*(x==0)),(x*.86,.15,.09+.06*(x==0)),(x*1.35,.02,.10+.08*(x==0))],[.020,.014,.014,.022])
    c.ell((0,.545,.08),(.205,.018,.13),0,box=.006);c.ell((0,.575,.08),(.165,.018,.10),.003,box=.006);tube(c,[(-.12,.30,.10),(0,.27,.15),(.12,.30,.10)],.010)
    for i in range(5):tube(c,[(-.06+.03*i,.59,.09),(-.055+.028*i+.02*math.sin(i*3),.65,.09),(-.04+.02*i,.70+.02*(i%2),.09)],[.016,.018,.003])
def n_left(c):
    "three women: one with a harp, one helmeted between them, one who rests her hand on a round shield"
    P2={'root':(4,0,0),'head':(-6,0,0),'arm.R':(-.40,-.90,.05),'fore.R':(.55,-.62,.55),'hand.R':(.8,-.3,.3,0),'curl.R':(20,40,45,50,55),'arm.L':(.36,-.92,0),'fore.L':(.05,-.98,.15),'hand.L':(0,-1,.1,0),'thigh.R':(-.06,-1,.0),'shin.R':(-.02,-1,-.02),'thigh.L':(.08,-1,.08),'shin.L':(.03,-1,-.06)}
    m=dressed_woman(c,P2,.87,(-.01,.03,-.10),seed=7,nf=6,width=.15,amp=.045,over=True,knot=False);helmet(c,m);man=lambda m,T,J,s:[]
    P1={'root':(22,0,-2),'spine':(4,0,0),'neck':(10,0,0),'head':(24,4,0),'arm.R':(-.40,-.90,.10),'fore.R':(-.12,-.96,.26),'hand.R':(0,-1,.2,0),'curl.R':(15,40,45,50,55),'arm.L':(.42,-.86,.25),'fore.L':(.80,-.20,.50),'hand.L':(.9,.1,.2,0),'curl.L':(10,25,30,35,40),'thigh.R':(-.12,-1,.02),'shin.R':(-.10,-1,-.02),'thigh.L':(.14,-1,.26),'shin.L':(-.02,-1,-.14)}
    man=lambda m,T,J,s:[([T([[-.17,.98,.05]])[0],T([[-.02,1.04,.155]])[0],T([[.13,1.12,.13]])[0],T([[.18,1.18,.05]])[0]],[(.0,.05,.0),(.0,.06,.0),(.0,.05,.0),(.0,.03,0)],2,.4,.022)]
    m=dressed_woman(c,P1,.86,(-.32,.03,.05),seed=4,nf=5,mantle=man,over=False)
    P3={'root':(-20,0,3),'spine':(-2,0,-2),'neck':(-12,0,0),'head':(-34,4,0),'arm.R':(-.72,-.38,.48),'fore.R':(-.55,.70,.30),'hand.R':(-.3,.9,.1,0),'curl.R':(10,30,35,40,45),'arm.L':(.44,-.90,.02),'fore.L':(.12,-.98,.14),'hand.L':(.3,-.8,.3,0),'curl.L':(15,30,35,40,45),'thigh.R':(-.02,-1,.05),'shin.R':(-.10,-1,-.02),'thigh.L':(-.04,-1,.30),'shin.L':(.30,-1,-.05)}
    man=lambda m,T,J,s:[([T([[-.10,1.44,.06]])[0],T([[-.02,1.30,.155]])[0],T([[.10,1.14,.155]])[0],T([[.18,1.02,.06]])[0]],[(.05,.03,.0),(.055,.04,.0),(.05,.05,.0),(.03,.05,0)],3,.4,.022),([T([[.17,.98,.06]])[0],T([[.0,.90,.17]])[0],T([[-.14,.80,.10]])[0]],[(.0,.05,0),(.0,.07,0),(.0,.06,0)],2,1.3,.03),([T([[-.05,.96,.12]])[0],T([[.05,.62,.14]])[0],P0(T([[.12,.5,.1]])[0][0],.14,.14)],[(.09,.03,0),(.13,.03,0),(.15,0,0)],4,.3,.04)]
    m=dressed_woman(c,P3,.86,(.34,.03,.08),seed=6,nf=4,mantle=man,over=False)
    c.ell((.60,.36,.02),(.20,.345,.06),.0,(24,0,-6));o=c.off.copy(),c.R.copy();c.frame((.60,.36,.02),rot(24,0,-6));c.tube([(.195*math.cos(a),.340*math.sin(a),.02) for a in np.linspace(0,6.283,50)],.016,.002,1);c.tube([(-.12,-.22,.05),(.12,.20,.05)],.010,.004,2);c.tube([(-.13,.10,.055),(.12,-.08,.055)],.010,.004,2);c.frame(*o)
    tube(c,[(-.62,.86,.05),(-.60,.72,.07),(-.50,.62,.10),(-.52,.40,.10),(-.60,.16,.08)],[.012,.022,.028,.026,.012]);tube(c,[(-.62,.86,.05),(-.52,.88,.06),(-.45,.83,.08)],[.012,.014,.012])
    for i in range(5):tube(c,[(-.58+.022*i,.855,.06),(-.555+.014*i,.42+.05*i,.095)],.0045)
def n_right(c):
    "Peace, her mantle blown up behind her like a sail, children at her sides, arms and armour heaped at her feet"
    for k,(r,z) in enumerate(((.60,-.20),(.52,-.15),(.44,-.11))):   # the sail of cloth: hollow, with folds that follow its rim
        th=np.linspace(-.25,math.pi+.25,46);P=[[(-.0+(r-.30*q)*math.cos(a)*1.02,1.00+(r+.03-.30*q)*math.sin(a)*(1.0 if math.sin(a)>0 else .7),z+.05*math.sin(q*9+a*2)-.02*q) for q in np.linspace(0,1,16)] for a in th];c.sheet(np.array(P),.012,.004)
    for r,w in((.585,.020),(.535,.014),(.475,.012),(.42,.010)):c.tube([(r*math.cos(a),1.0+r*1.03*math.sin(a),-.13-.03*math.cos(3*a)) for a in np.linspace(.05,math.pi-.05,40)],w,.006,1)
    P={'root':(-4,0,-3),'spine':(2,0,4),'neck':(-6,0,0),'head':(-10,2,4),'arm.R':(-.34,-.93,.06),'fore.R':(-.36,-.90,.24),'hand.R':(-.2,-.9,.3,0),'curl.R':(20,60,65,70,75),'arm.L':(.88,.10,.10),'fore.L':(-.45,.86,.10),'hand.L':(-.8,.4,.2,0),'curl.L':(15,30,35,40,45),'thigh.R':(-.06,-1,.05),'shin.R':(-.04,-1,-.05),'thigh.L':(.12,-1,.18),'shin.L':(-.04,-1,-.12)}
    m=dressed_woman(c,P,.875,(-.02,.10,.05),bare=True,legs=False,over=False,knot=True,seed=2,belt=1.02,mantle=lambda m,T,J,s:[([T([[-.19,.99,.02]])[0],T([[-.05,.94,.14]])[0],T([[.10,.93,.14]])[0],T([[.21,.90,.02]])[0]],[(.0,.045,.0),(.0,.055,.0),(.0,.055,.0),(.0,.04,0)],2,.4,.022),([T([[-.17,.95,.0]])[0],P0(-.24,.50,.0),P0(-.26,.16,.02)],[(.06,0,0),(.08,0,0),(.09,0,0)],3,.7,.035),([T([[.17,.93,.0]])[0],P0(.22,.52,.0),P0(.24,.16,.02)],[(.06,0,0),(.09,0,0),(.10,0,0)],3,.2,.035)])
    h=m.j['wrist.R'];g=np.random.default_rng(3)
    tube(c,[h+P0(.0,-.10,.02),h+P0(-.02,.10,.04),h+P0(-.03,.33,.0),h+P0(-.05,.52,-.03)],.010)
    for i in range(30):p=h+P0(-.02-.05*(i/30),.06+.46*i/30,.05-.06*i/30);a=i*2.4;e=p+P0(.050*math.cos(a),.026+.02*math.sin(a),.02*math.sin(a));tube(c,[p,(p+e)/2+P0(0,0,.006),e],[.006,.017,.003],flat=.55,axis=(0,0,1))
    def putto(P,S,at,turn):
        old=c.F;c.F=np.full_like(old,1e3);m=body(c,P,S,at,sex='male',age='child');c.F=np.minimum(old,m.body).astype(np.float32);H=lambda *p:m.at('head',P0(*p))
        for i in range(34):
            a=i*2.4;v=(i+.5)/34;p=P0(.086*math.sin(a)*math.sqrt(1-(1-v)**2),1.700+.090*(1-1.5*v)*1.,.010+.100*math.cos(a)*math.sqrt(1-(1-v)**2))
            if p[2]>.075 and p[1]<1.735:continue
            c.ell(H(*p),(.020*S,)*3,.003)
        return m
    putto({'root':(-50,10,14),'head':(-20,16,0),'arm.R':(-.5,.5,.6),'fore.R':(.5,.8,.3),'arm.L':(.6,.5,.4),'fore.L':(.3,.9,.2),'thigh.R':(-.5,-.7,.5),'shin.R':(.5,-.8,-.2),'thigh.L':(.3,-.9,.4),'shin.L':(-.5,-.8,-.2)},.66,(-.50,.74,.10),0)
    putto({'root':(40,6,-10),'head':(20,10,0),'arm.R':(-.7,.4,.4),'fore.R':(-.4,.8,.3),'arm.L':(.5,-.6,.5),'fore.L':(-.3,-.8,.4),'thigh.R':(-.2,-.9,.4),'shin.R':(-.2,-.9,-.3),'thigh.L':(.6,-.5,.6),'shin.L':(-.4,-.9,-.1)},.66,(.50,.60,.12),0)
    # arms and armour
    def shield(x,y,rx,ry,yaw,roll,z=.05):
        o=c.off.copy(),c.R.copy();c.frame((x,y,z),rot(yaw,-12,roll));c.ell((0,0,0),(rx,ry,.045),.002);c.tube([(rx*.96*math.cos(a),ry*.96*math.sin(a),.008) for a in np.linspace(0,6.283,36)],.011,.002,1);c.ell((0,0,.045),(.03,.03,.02),.004);c.frame(*o)
    shield(-.70,.40,.16,.20,30,30,.02);shield(.72,.32,.15,.21,-30,-24,.02);shield(-.27,.17,.19,.15,10,20,.17);shield(.35,.20,.19,.17,-14,-14,.17);shield(-.62,.14,.13,.10,20,-20,.06);shield(.70,.10,.12,.10,-20,20,.06)
    for x,y,f in((-.46,.34,1),(.10,.12,-1),(.54,.38,1),(-.08,.10,1)):   # helmets
        c.ell((x,y,.18),(.085,.090,.09),.003,(f*30,0,f*16));c.tube([(x-.09*f,y+.02,.20),(x-.03*f,y+.095,.20),(x+.05*f,y+.085,.18),(x+.10*f,y+.0,.14)],[.008,.018,.018,.006],.002,5,gn=5);c.tube([(x-.075,y-.035,.20),(x,y-.045,.245),(x+.075,y-.030,.20)],.010,.002,4)
    for a,b in(((-.86,.50,.0),(-.30,.10,.16)),((-.78,.62,-.02),(-.36,.05,.10)),((.88,.44,.0),(.22,.06,.16)),((.84,.66,-.03),(.40,.10,.10)),((-.60,.56,.02),(-.12,.26,.12)),((.80,.16,.02),(.10,.34,.10))):
        a=P0(*a);b=P0(*b);d=(b-a)/np.linalg.norm(b-a);tube(c,[a,b],.013);tube(c,[a-d*.10,a-d*.04,a],[.003,.028,.012],flat=.5,axis=(0,0,1))
    for x in(-.52,.62):tube(c,[(x,.30,.12),(x,.10,.13),(x+.015,.045,.14),(x+.07,.030,.17)],[.040,.028,.030,.022])   # empty greaves
    for x,y,r in((-.40,.52,.5),(.40,.50,-.4),(-.12,.30,.3)):ribbon(c,[(x,y+.10,.05),(x-.06*r,y-.02,.10),(x-.20*r,y-.16,.12)],[(.07,.02,0),(.10,.03,0),(.13,.04,0)],3,.035,.011,x*7,.05,zig=1.4)
    for i in range(5):tube(c,[(-.80+.03*i,.30-.05*i,.04),(-.86+.05*i,.18-.03*i,.02),(-.80+.06*i,.08,.04)],[.004,.012,.003],flat=.5,axis=(0,0,1))
W=dict(sl=s_left,sr=s_right,nl=n_left,nr=n_right)
if __name__=='__main__':
    for n in sys.argv[3:]:
        c=stage(float(sys.argv[2]));base_ledge(c) if n!='nr' else c.ell((0,-.02,-.05),(.86,.045,.21),0,box=.004);W[n](c);d=flatten(c,.56,z0=-.10,depth=.34,back=-.03);d.F=np.maximum(d.F,(np.abs(np.arange(d.n[0])*d.c+d.lo[0])-.858)[:,None,None]).astype(np.float32);shade(d,f'/tmp/s/ag/marble/out/r_{n}.jpg',k=3.4*float(sys.argv[2])/.0075,photo=f'/tmp/s/ag/marble/out/ph_{n}.png');save('marble_'+n,d.mesh(9000,.16,keep=lambda p:p[:,2]>-.012),sys.argv[1],.03)
