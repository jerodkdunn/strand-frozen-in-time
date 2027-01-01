"""Middlesex Guildhall: ghfrieze, a length of the figured frieze beside and above the entrance (robed men before a throne, 3.0 x 1.35 m, in relief);
ghlords, a second length with lords walking;
ghking, a crowned figure standing with sceptre and charter, 1.75 m. Both stand forward in +z from a wall at z=0.
python3 guildhall.py outdir [names]"""
from mch import *
def robed(c,x,y,h,z=.10,turn=0.,arm=0,hat=0,kneel=0,seed=0,k=.62):
    """a standing (or kneeling) man in a long gown; h is his full height, k flattens him towards the wall"""
    g=np.random.default_rng(seed);H=h*(.72 if kneel else 1.);s=h/1.75;w=.215*s;sh=y+H*.82;cz=z
    c.ell((x,y+H*.60,cz),(w*.92,H*.25,w*k),.03*s);c.ell((x,y+H*.24,cz),(w*1.05,H*.27,w*k*1.05),.03*s)
    c.tube([(x-w*.1,y+H*.5,cz),(x,y+.02,cz+.01)],[w*.8,w*1.18],.02*s,2)
    for i in range(7):   # folds of the gown
        a=(i-3)/3;b=g.uniform(-.25,.25);c.tube([(x+a*w*.62,y+H*.62,cz+w*k*.86*(1-.4*a*a)),(x+(a+b*.3)*w*.85,y+H*.32,cz+w*k*1.02*(1-.45*a*a)),(x+(a*1.1+b*.4)*w*1.05,y+.015,cz+w*k*1.12*(1-.5*a*a))],[.018*s,.034*s,.046*s],.012*s,5)
    c.ell((x,sh,cz),(w*1.02,.085*s,w*k*.86),.04*s);hx=x+turn*.05*s;hy=sh+.205*s
    c.tube([(x,sh,cz),(hx,hy-.06*s,cz+.02)],[.07*s,.055*s],.02*s,2);c.ell((hx,hy,cz+.03*s),(.082*s,.112*s,.085*s),.015*s);c.ell((hx+turn*.05*s,hy-.01*s,cz+.115*s*(1-.5*abs(turn))),(.018*s,.026*s,.02*s),.008*s);c.ell((hx+turn*.03*s,hy-.085*s,cz+.085*s),(.045*s,.06*s,.04*s),.015*s)
    if hat==1:
        for i in range(7):a=(i-3)*.42;c.tube([(hx+.085*s*math.sin(a),hy+.055*s,cz+.03*s+.08*s*math.cos(a)),(hx+.10*s*math.sin(a),hy+.165*s,cz+.03*s+.09*s*math.cos(a))],[.022*s,.012*s],.006*s,2)
        c.ell((hx,hy+.07*s,cz+.03*s),(.098*s,.022*s,.098*s),.004)
    elif hat==2:c.ell((hx,hy+.10*s,cz+.03*s),(.07*s,.13*s,.06*s),.01*s);c.cut('ell',(hx,hy+.24*s,cz+.03*s),(.018*s,.08*s,.2*s),.004)
    elif hat==3:c.ell((hx,hy+.03*s,cz+.01*s),(.105*s,.13*s,.085*s),.01*s);c.cut('ell',(hx+turn*.03*s,hy-.02*s,cz+.12*s),(.062*s,.082*s,.05*s),.01*s);c.ell((hx+turn*.03*s,hy-.015*s,cz+.06*s),(.055*s,.08*s,.055*s),.008*s)
    else:c.ell((hx,hy+.045*s,cz+.005*s),(.095*s,.09*s,.09*s),.012*s)
    for e in(-1,1):
        q=(arm==e or arm==2);S=(x+e*w*.92,sh-.01,cz);E_=(x+e*w*1.22,sh-.27*s,cz+.05*s);Hn=(x+e*w*(1.75 if q else .35),sh-(.12 if q else .30)*s,cz+w*k*(.9 if q else 1.15))
        c.tube([S,E_,Hn],[.070*s,.068*s,.045*s],.015*s,4,gn=3,gd=.2);c.ell(Hn,(.036*s,.044*s,.036*s),.01);c.tube([E_,(E_[0]-.01,E_[1]-.17*s,E_[2])],[.062*s,.03*s],.02*s,2)
    return hx,hy,sh
def frieze(tris=7000,cell=.011):
    c=Clay((-1.52,-.05,-.05),(1.52,1.42,.36),cell,.012);c.ell((0,.02,.0),(1.48,.045,.20),.0,box=.006);c.ell((0,1.34,.0),(1.48,.035,.17),.0,box=.006);c.ell((0,.70,-.01),(1.47,.62,.03),.0,box=.004)
    # throne in the middle with the king seated, then bishops, barons and clerks turning to him
    c.ell((0,.66,.03),(.23,.50,.06),.01,box=.02);c.ell((0,.30,.12),(.22,.20,.13),.01,box=.02)
    for e in(-1,1):c.tube([(e*.22,.08,.17),(e*.22,1.20,.07)],[.03,.026],.006,2);c.ell((e*.22,1.24,.07),(.04,.05,.04),.006)
    robed(c,0,.12,1.16,.12,0,2,1,0,1,.7);c.ell((0,.42,.25),(.17,.10,.09),.04)
    for i,(x,h,t,a,ht,kn) in enumerate(((-.50,1.10,1,1,2,0),(-.80,1.14,1,0,0,0),(-1.06,1.10,.4,1,3,0),(-1.31,1.15,1,0,3,0),(.47,1.12,-1,-1,0,1),(.76,1.12,-1,0,2,0),(1.03,1.15,-.5,-1,0,0),(1.30,1.10,-1,0,3,0))):robed(c,x,.06,h,.10+.02*(i%2),t,a,ht,kn,i+2)
    for x,h in((-.93,1.24),(-1.19,1.27),(.90,1.26),(1.17,1.25)):c.tube([(x,.55,.06),(x+.02,h,.06)],[.012,.012],.003,2);c.ell((x+.02,h,.06),(.03,.06,.014),.004)
    c.sheet(np.array([[(.10+.05*i,.60+.10*j,.27) for j in range(3)] for i in range(4)],float),.012,.004);return done(c,tris,1.3,.022,.012,-.015,.16)
def lords(tris=7000,cell=.011):
    """the other length of the frieze: barons, clerks and ladies walking, with a crown carried on a cushion"""
    c=Clay((-1.52,-.05,-.05),(1.52,1.42,.36),cell,.012);c.ell((0,.02,.0),(1.48,.045,.20),.0,box=.006);c.ell((0,1.34,.0),(1.48,.035,.17),.0,box=.006);c.ell((0,.70,-.01),(1.47,.62,.03),.0,box=.004)
    for i,(x,h,t,a,ht,kn) in enumerate(((-1.30,1.13,1,1,3,0),(-1.02,1.08,1,0,0,0),(-.72,1.16,.3,0,3,0),(-.42,1.10,1,1,0,0),(.02,1.02,-1,0,1,0),(.36,1.10,-1,-1,0,1),(.68,1.15,-1,0,2,0),(.99,1.08,.4,0,0,0),(1.29,1.14,-1,-1,3,0))):robed(c,x,.06,h,.10+.025*(i%2),t,a,ht,kn,i+31)
    c.ell((-.20,.86,.24),(.11,.03,.08),.01);c.tube([(-.20+.07*math.sin(a),.93,.24+.05*math.cos(a)) for a in np.linspace(0,TAU,13)],.022,.006,1)
    for x in(-.87,-.57,.52,.84,1.14):c.tube([(x,.50,.06),(x+.01,1.27,.06)],[.011,.011],.003,2);c.ell((x+.01,1.24,.06),(.055 if x<0 else .025,.045,.014),.004)
    return done(c,tris,1.3,.022,.012,-.015,.16)
def king(tris=3600,cell=.014):
    c=Clay((-.55,-.05,-.28),(.55,2.05,.45),cell,.015);c.ell((0,.03,.0),(.32,.05,.22),.0,box=.008);robed(c,0,.07,1.74,0,.15,1,1,0,5,.8);c.tube([(.40,.55,.17),(.38,1.62,.16)],.018,.004,2);c.ell((.38,1.66,.16),(.045,.06,.045),.006);c.sheet(np.array([[(-.20+.06*i,1.02+.14*j,.22-.02*i) for j in range(3)] for i in range(4)],float),.014,.004);return c.mesh(tris,.2)
def bar(c,P,r,k=.006):c.tube(P,[r]*len(P),k,2)
def gablet(c,x,y,z,w,h):
    """little pier with a base, a gabled cap and a leaf on top"""
    c.ell((x,y+h*.36,z),(w,h*.36,w),.01,box=.012);c.ell((x,y+.03,z),(w*1.35,.04,w*1.35),.01,box=.008);c.ell((x,y+h*.70,z),(w*1.4,.045,w*1.4),.01,box=.01)
    c.tube([(x,y+h*.70,z),(x,y+h*.95,z)],[w*1.15,w*.35],.01,2)
    for a in range(4):c.ell((x+w*1.15*math.cos(a*TAU/4),y+h*.80,z+w*1.15*math.sin(a*TAU/4)),(w*.38,w*.5,w*.38),.015)
    c.ell((x,y+h*.97,z),(w*.55,h*.045,w*.55),.01)
def crest(tris=2600,cell=.021):
    """open gable over an attic window: side piers, two swept ribs with tracery, a niche pier in the middle; 2.9 x 3.1 m, sits round an arch whose crown is at y=1.15"""
    c=Clay((-1.6,-.1,-.05),(1.6,3.25,.62),cell,.02);z=.26
    # solid spandrels above the arch
    n=14
    for i in range(n):
        t=-1+2*(i+.5)/n;x=t*1.06;y=1.18*math.sqrt(max(0,1-(t*.93)**2));c.ell((x,(y+1.30)/2+.02,z),(.09,max(.05,(1.38-y)/2),.15),.0,box=.01)
    for e in(-1,1):
        gablet(c,e*1.24,.0,z,.155,2.25);c.ell((e*1.24,.42,z+.19),(.10,.20,.07),.03);c.ell((e*1.24,.68,z+.20),(.13,.06,.09),.03)
        P=[(e*1.10,1.36,z),(e*.92,1.44,z),(e*.66,1.62,z),(e*.44,1.90,z),(e*.33,2.25,z)];c.tube(P,[.085,.085,.08,.075,.07],.01,4)
        for t,(x,y) in enumerate(((.98,1.50),(.72,1.67),(.50,1.93))):c.ell((e*x,y+.05,z),(.075,.075,.10),.02)
        bar(c,[(e*.24,1.42,z),(e*.38,1.52,z),(e*.52,1.48,z),(e*.66,1.58,z)],.035);bar(c,[(e*.24,1.95,z),(e*.33,1.80,z),(e*.46,1.72,z)],.032);bar(c,[(e*.52,1.48,z),(e*.44,1.72,z)],.032)
    c.ell((0,1.34,z),(1.12,.055,.20),.01,box=.01);c.ell((0,1.92,z),(.235,.62,.16),.01,box=.014);c.ell((0,2.53,z),(.30,.055,.22),.01,box=.01)
    c.cut('ell',(0,1.96,z+.19),(.13,.30,.13),.02);c.tube([(0,1.70,z+.10),(0,2.06,z+.10)],[.09,.07],.02,2);c.ell((0,2.17,z+.11),(.055,.07,.06),.02)
    for e in(-1,0,1):c.tube([(e*.20,2.50,z),(e*.20,2.86 if e else 3.0,z)],[.085,.03],.01,2)
    c.ell((0,2.98,z),(.06,.10,.06),.02);return done(c,tris,1.2,.02,.01,-.012,.1)
def corbel(tris=700,cell=.0085):
    """carved block under the cornice: beast mask in leaves, .78 x .80 m"""
    c=Clay((-.46,-.06,-.04),(.46,.84,.52),cell,.01);c.ell((0,.74,.18),(.40,.07,.24),.0,box=.01);c.ell((0,.64,.16),(.34,.05,.20),.0,box=.01);c.ell((0,.36,.10),(.27,.30,.17),.03,box=.04)
    for e in(-1,1):
        c.ell((e*.11,.46,.30),(.055,.04,.05),.02);c.ell((e*.25,.58,.20),(.13,.07,.12),.03);c.ell((e*.27,.30,.16),(.09,.12,.11),.03);c.ell((e*.13,.24,.26),(.10,.09,.08),.03);c.tube([(e*.05,.52,.31),(e*.17,.55,.28)],[.035,.03],.01,2);c.tube([(e*.20,.14,.2),(e*.06,.02,.16)],[.06,.05],.02,2)
    c.ell((0,.36,.33),(.075,.085,.08),.03);c.ell((0,.24,.30),(.10,.03,.06),.01);c.ell((0,.10,.20),(.14,.10,.10),.03);return done(c,tris,1.2,.02,.01,-.012,.1)
def panel(tris=900,cell=.0135):
    """parapet panel: a crowned shield under a cusped arch between two lights of flowing tracery, 1.9 x 1.45 m"""
    c=Clay((-1.0,-.05,-.04),(1.0,1.52,.26),cell,.012);c.ell((0,.72,-.01),(.95,.72,.045),.0,box=.006)
    for x in(-.90,-.36,.36,.90):c.ell((x,.74,.05),(.035,.70,.06),.0,box=.006)
    for y in(.03,1.42):c.ell((0,y,.05),(.95,.04,.07),.0,box=.006)
    S=[(-.24,.95),(.24,.95),(.24,.62),(.15,.36),(0,.22)];c.ell((0,.68,.05),(.24,.28,.07),.01,box=.02);c.ell((0,.38,.05),(.15,.16,.06),.02)
    for i in range(3):c.ell((.0,.84-.17*i,.13),(.17-.02*i,.028,.02),.01)
    for a in np.linspace(-1,1,5):c.ell((.17*a,1.14+.03*(1-a*a),.08),(.035,.09,.035),.01)
    c.ell((0,1.05,.07),(.22,.035,.06),.01);bar(c,[(-.33,1.0,.06),(-.24,1.26,.06),(0,1.38,.06),(.24,1.26,.06),(.33,1.0,.06)],.03)
    for e in(-1,1):
        bar(c,[(e*.40,1.02,.05),(e*.50,.84,.05),(e*.63,1.00,.05),(e*.76,.84,.05),(e*.86,1.02,.05)],.028);bar(c,[(e*.40,1.34,.05),(e*.52,1.10,.05),(e*.63,1.00,.05),(e*.74,1.16,.05),(e*.86,1.34,.05)],.028);c.ell((e*.63,.98,.08),(.06,.06,.05),.01);bar(c,[(e*.44,1.18,.05),(e*.63,1.30,.05),(e*.82,1.18,.05)],.024)
    return done(c,tris,1.2,.016,.01,-.012,.1)
def lantern(tris=4200,cell=.042):
    """open stone lantern on the middle of the tower front: pier, niche stage, crown of pinnacles and a leafed tip, 8.0 m"""
    c=Clay((-.95,-.1,-.95),(.95,8.15,.95),cell,.03)
    c.ell((0,1.15,0),(.42,1.15,.42),.0,box=.03)
    for e in(-1,1):
        for f in(-1,1):c.tube([(e*.40,0,f*.40),(e*.40,4.5,f*.40),(e*.42,5.1,f*.42)],[.12,.10,.03],.01,2);c.ell((e*.62,4.0,f*.62),(.07,.55,.07),.01,box=.01);c.tube([(e*.62,4.5,f*.62),(e*.62,5.2,f*.62)],[.10,.02],.01,2);c.ell((e*.5,3.55,f*.5),(.16,.09,.16),.03)
    c.ell((0,2.36,0),(.58,.09,.58),.0,box=.02);c.ell((0,3.95,0),(.60,.10,.60),.02,box=.02);c.ell((0,3.62,0),(.46,.26,.46),.0,box=.03)
    for a,b in((.9,.24),(.24,.9)):c.cut('ell',(0,3.10,0),(a,.52,b),.02)
    for k,(y,w) in enumerate(((4.3,.36),(5.0,.29),(5.7,.21),(6.3,.15))):c.ell((0,y+.28,0),(w,.36,w),.0,box=.02);c.ell((0,y+.62,0),(w*1.3,.06,w*1.3),.02,box=.02)
    for a,b in((.6,.10),(.10,.6)):c.cut('ell',(0,5.28,0),(a,.20,b),.01)
    for a in range(4):
        q=a*TAU/4+TAU/8
        for y,r in((4.95,.50),(5.65,.40),(6.3,.30)):c.ell((r*math.cos(q),y,r*math.sin(q)),(.075,.17,.075),.02)
    c.tube([(0,6.6,0),(0,7.6,0)],[.15,.07],.02,2)
    for y,r in((7.05,.17),(7.55,.20),(7.85,.14)):
        for a in range(4):c.ell((r*.7*math.cos(a*TAU/4),y,r*.7*math.sin(a*TAU/4)),(r*.5,.10,r*.5),.03)
    c.ell((0,7.95,0),(.08,.12,.08),.02);return done(c,tris,1.2,.03,.015,-.02,.1)
JOB2=dict(ghcrest=(crest,.02),ghcorbel=(corbel,.02),ghpanel=(panel,.02),ghlant=(lantern,.02),ghlords=(lords,.03),ghfrieze=(frieze,.03),ghking=(king,.02))
if __name__=='__main__':
    O=sys.argv[1]
    for n in sys.argv[2:] or JOB2:f,r=JOB2[n];save(n,f(),O,r)
