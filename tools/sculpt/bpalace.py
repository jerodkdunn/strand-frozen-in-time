"""Buckingham Palace forecourt: gilt royal arms for the gates, lion and unicorn for the piers, the arms group over the side
screens, the arms in the centre pediment, and a guardsman cut into four pieces by colour (tunic, bearskin with trousers and rifle, skin, belt).
python3 palace.py outdir [names]"""
from carve import *
from dress import *
from generals import tunic
TAU=2*math.pi
def loop(rx,ry,z,n=33,a0=0,a1=TAU):return [(rx*math.sin(a),ry*math.cos(a),z) for a in np.linspace(a0,a1,n)]
def crown(c,x,y,z,r,h):
    """imperial crown in high relief: ermine band, crosses and lilies, two arches dipping under the orb"""
    B=lambda t,k=1,dz=0:(x+r*k*math.sin(t),0,z+dz+r*.8*k*math.cos(t));P=np.linspace(-1.5,1.5,15)
    c.tube([(B(t)[0],y,B(t)[2]) for t in P],.17*r,.02*r,2);c.tube([(B(t)[0],y+.15*h,B(t)[2]) for t in P],.16*r,.03*r,2);c.tube([(B(t)[0],y+.30*h,B(t)[2]) for t in P],.10*r,.01*r,2)
    for i,t in enumerate(np.linspace(-1.3,1.3,7)):
        a=B(t);c.tube([(a[0],y+.28*h,a[2]),(a[0]*1.0+.10*(a[0]-x),y+(.55 if i%2 else .46)*h,a[2]*1.0)],[.08*r,.15*r],.03*r,2);c.ell((a[0],y+.14*h,a[2]+.15*r),(.08*r,)*3,.01*r)
    for t in(-1.35,-.55,.55,1.35):a=B(t,1.02);b=B(t,1.08);c.tube([(a[0],y+.30*h,a[2]),(b[0],y+.62*h,b[2]),(x+(b[0]-x)*.6,y+.84*h,z+(b[2]-z)*.6),(x,y+.80*h,z+.12*r)],[.09*r,.10*r,.09*r,.07*r],.03*r,5)
    c.ell((x,y+.48*h,z+.1*r),(.86*r,.36*h,.62*r),.03*r);c.ell((x,y+.92*h,z+.14*r),(.15*r,)*3,.02*r);c.tube([(x,y+1.0*h,z+.14*r),(x,y+1.18*h,z+.14*r)],.055*r,.01*r,2);c.tube([(x-.13*r,y+1.1*h,z+.14*r),(x+.13*r,y+1.1*h,z+.14*r)],.055*r,.01*r,2)
def quarters(c,x,y,z,w,h):
    """charges of the four quarters: three leopards twice, a rampant lion, a harp"""
    c.tube([(x,y-h,z),(x,y+h,z)],.022*w/.3,.004,2);c.tube([(x-w,y,z),(x+w,y,z)],.022*w/.3,.004,2);k=w/.3
    for sx,sy in((-1,1),(1,-1)):
        for i in range(3):a=x+sx*w*.5;b=y+sy*h*.48+(i-1)*h*.27;c.tube([(a-.10*k,b,z),(a,b+.014*k,z+.012*k),(a+.09*k,b+.012*k,z)],[.012*k,.022*k,.022*k],.008*k,3);c.tube([(a-.09*k,b,z),(a-.12*k,b+.05*k,z)],.008*k,.003,2);[c.tube([(a+u*k,b,z),(a+u*k+.01*k,b-.04*k,z)],.009*k,.003,1) for u in(-.07,-.03,.03,.08)]
    a=x+w*.5;b=y+h*.46;c.tube([(a-.03*k,b-.10*k,z),(a,b,z+.02*k),(a+.03*k,b+.09*k,z+.01*k)],[.02*k,.03*k,.028*k],.01*k,3)
    for p in(((0,.04),(.09,.08)),((0,0),(.09,-.01)),((-.02,-.08),(.07,-.10)),((-.03,-.08),(-.08,-.14)),((-.03,-.06),(-.10,.05))):c.tube([(a+p[0][0]*k,b+p[0][1]*k,z),(a+p[1][0]*k,b+p[1][1]*k,z)],[.014*k,.010*k],.005*k,2)
    a=x-w*.5;b=y-h*.46;c.tube([(a-.05*k,b-.12*k,z),(a-.07*k,b+.02*k,z),(a-.02*k,b+.11*k,z),(a+.07*k,b+.10*k,z)],.014*k,.004,4);c.tube([(a-.05*k,b-.12*k,z),(a+.07*k,b+.10*k,z)],.013*k,.004,2);[c.tube([(a-.05*k+.022*i*k,b+.09*k,z),(a-.045*k+.022*i*k,b-.10*k+.035*i*k,z)],.004*k,.001,1) for i in range(5)]
def supporter(c,kind,g,z0=0.):
    """rampant beside the shield; g=+1 stands on the right looking left. Unit: shield half width .30"""
    T=lambda P,r,k=.02,n=4,**o:c.tube([(g*a,b,d*.62+z0) for a,b,d in P],r,k,n,**{'flat':.62,'axis':(0,0,1),**o});E=lambda p,r,k=.015,t=0:c.ell((g*p[0],p[1],p[2]*.62+z0),(r[0],r[1],r[2]*.7),k,(0,0,g*t))
    T([(.52,-.34,.05),(.47,-.10,.08),(.43,.16,.10)],[.105,.082,.105],.04,5);T([(.43,.16,.10),(.42,.30,.12),(.40,.40,.14)],[.095,.075,.065],.03,3)
    T([(.42,.12,.12),(.32,.18,.18),(.22,.25,.17)],[.052,.036,.024],.02,3);T([(.42,.05,.13),(.31,.0,.19),(.24,-.03,.18)],[.050,.034,.024],.02,3)
    T([(.51,-.36,.08),(.40,-.42,.16),(.38,-.56,.10),(.34,-.60,.12)],[.085,.056,.030,.034],.03,4);T([(.55,-.36,.04),(.60,-.52,.06),(.58,-.68,.04),(.54,-.73,.08)],[.085,.050,.030,.036],.03,4)
    T([(.60,-.40,.03),(.74,-.38,.03),(.72,-.18,.03),(.66,-.06,.03),(.74,.06,.03)],[.026,.024,.022,.022,.036],.015,6)
    for i in range(3):c.cut('tube',[(g*(.45+.03*i),.02-.05*i,.12+z0),(g*(.50+.02*i),-.10-.04*i,.11+z0)],.007,.012)
    if kind=='lion':
        E((.40,.44,.15),(.088,.095,.085),.02);E((.34,.41,.17),(.045,.036,.045),.02);E((.355,.375,.15),(.036,.02,.035),.01);E((.315,.425,.175),(.014,.012,.014),.004)
        for i in range(17):a=-2.0+i*.27;x=.43+.115*math.sin(a+1.2);y=.42+.13*math.cos(a+1.2);T([(x*.75+.43*.25,y*.75+.42*.25,.17),(x,y,.17),(x+.05*math.sin(a+1.6),y+.05*math.cos(a+1.6)-.03,.10)],[.025,.032,.006],.008,3)
        for i in range(8):T([(.39+.022*i,.34-.012*i,.17),(.38+.024*i,.22-.01*i,.17),(.40+.02*i,.14,.12)],[.024,.026,.006],.008,3)
    else:
        T([(.42,.30,.13),(.45,.42,.14),(.42,.50,.15)],[.07,.055,.046],.02,4);T([(.42,.50,.15),(.35,.46,.18),(.29,.42,.17)],[.046,.036,.024],.012,3);T([(.37,.52,.17),(.26,.72,.16)],[.014,.003],.003,1);T([(.43,.54,.15),(.45,.60,.14)],[.016,.006],.004,1)
        for i in range(12):u=i/11;T([(.46+.03*u,.54-.30*u,.15),(.52+.03*u,.52-.30*u,.17),(.55+.03*u,.44-.30*u,.10)],[.016,.022,.005],.006,3)
        T([(.35,.30,.19),(.42,.26,.21),(.50,.30,.17)],.014,.004,3);[E((.50+.012*i+.03*math.sin(i),.24-.075*i,.17-.008*i),(.015,.022,.015),.003) for i in range(8)]
def gatearms(cell=.0085,tris=5200):
    """gilt arms on the gates, seen from both sides: a wreath of oak and laurel, the shield with its garter, supporters and crown"""
    c=Clay((-.86,-.03,-.30),(.86,1.72,.30),cell,.02);c.frame((0,.78,0));g=np.random.default_rng(4)
    c.tube(loop(.60,.62,.0),.030,.01,1)
    for i in range(46):
        a=TAU*(i+.5)/46;s=1 if a<math.pi else -1;r=.66 if i%2 else .57;d=a-s*.25;p=V(r*math.sin(a),r*1.03*math.cos(a),.02);t=V(math.cos(a),-math.sin(a),0)*(-s);o=V(math.sin(a),math.cos(a),0)*(1 if i%2 else -.7)
        c.tube([p-t*.05,p+o*.03+t*.02+V(0,0,.05),p+o*.09+t*.085+V(0,0,.02)],[.016,.042,.004],.006,4,flat=.55,axis=(0,0,1))
    c.ell((0,-.03,.0),(.30,.37,.07),.01);c.ell((0,-.03,.02),(.235,.30,.08),.006);c.tube(loop(.27,.335,.055),.032,.006,1);c.frame((0,.75,0));quarters(c,0,0,.102,.17,.21);c.frame((0,.78,0))
    keep=c.F;c.F=np.full_like(keep,1e3);
    for k,s in(('lion',-1),('unicorn',1)):supporter(c,k,s)
    c.F=np.minimum(c.F,keep);crown(c,0,.42,.02,.19,.30)
    for s in(-1,1):c.tube([(0,-.60,.10),(s*.16,-.57,.12),(s*.30,-.66,.10),(s*.44,-.56,.10),(s*.54,-.64,.05)],[.05,.055,.055,.05,.03],.01,5,flat=.4,axis=(0,.3,1))
    c.frame();c.F=np.minimum(c.F,c.F[:,:,::-1]);c.crisp(1.2,.020,.010);return c.mesh(tris,.22)
def beast(kind,cell=.0135,tris=6500):
    """seated upright on a gate pier, a shield before the breast; 2.05 m"""
    c=Clay((-.62,-.04,-.86),(.62,2.32,.66),cell,.05);L=kind=='lion'
    c.ell((0,.05,-.10),(.44,.06,.62),.01,box=.02)
    c.tube([(0,.34,-.42),(0,.70,-.30),(0,1.08,-.10),(0,1.32,.02)],[.30,.31,.29,.25],.10,6);c.ell((0,1.10,.10),(.25,.30,.20),.08)
    for g in(-1,1):
        c.tube([(g*.20,.42,-.42),(g*.33,.46,-.12),(g*.36,.40,.12)],[.20,.20,.13],.05,4);c.tube([(g*.36,.40,.12),(g*.37,.20,-.02),(g*.35,.13,.20),(g*.34,.12,.38)],[.12,.075,.075,.085],.04,4)
        for i in range(3):c.ell((g*.34+(i-1)*.052,.115,.44),(.034,.052,.07),.012)
        c.tube([(g*.20,1.20,.08),(g*.34,.98,.22),(g*.29,.92,.42)],[.125,.085,.062],.04,4);c.ell((g*.27,.92,.46),(.085,.075,.06),.02);[c.tube([(g*.22+(i-1.)*.05*g,.94,.50),(g*.20+(i-1.)*.05*g,.88,.53)],.022,.008,1) for i in range(3)]
        c.cut('tube',[(g*.30,.72,-.30),(g*.42,.60,-.10),(g*.45,.42,.02)],.020,.05)
    c.tube([(0,.22,-.62),(.24,.16,-.70),(.44,.22,-.50),(.46,.48,-.40),(.40,.66,-.44)],[.06,.052,.048,.045,.085],.02,6)
    # shield
    s=[(-.25,1.02),(.25,1.02),(.25,.62),(.14,.38),(0,.24),(-.14,.38),(-.25,.62)]
    for z,k in((.50,1.),):
        P_=[[V(w*u,y,z+.02-.05*u*u) for u in np.linspace(-1,1,13)] for y,w in [(.27+t*.75,.25*min(1,(t*1.9+.02)**.6)) for t in np.linspace(0,1,26)]];c.sheet(P_,.045,.01)
    c.tube([(a,b,.515) for a,b in s]+[(-.25,1.02,.515)],.028,.006,1);quarters(c,0,.70,.575,.19,.26)
    if L:
        c.ell((0,1.68,.12),(.215,.20,.20),.04);c.tube([(0,1.80,.24),(0,1.70,.36),(0,1.665,.44)],[.085,.062,.058],.05,4);c.ell((0,1.60,.33),(.145,.095,.12),.05);c.ell((0,1.668,.462),(.070,.040,.034),.010);c.ell((0,1.485,.30),(.100,.052,.11),.02);c.cut('tube',[(-.14,1.520,.30),(-.07,1.555,.42),(0,1.565,.45),(.07,1.555,.42),(.14,1.520,.30)],.014,.006)
        for g in(-1,1):c.ell((g*.062,1.598,.415),(.066,.052,.05),.012);c.tube([(g*.035,1.745,.325),(g*.09,1.785,.300),(g*.155,1.765,.245)],[.020,.030,.018],.02,3);c.cut('ell',(g*.098,1.728,.305),(.040,.020,.034),.008,(0,0,g*12));c.ell((g*.096,1.727,.276),(.024,.018,.020),.002);c.ell((g*.18,1.60,.20),(.06,.10,.09),.03);c.ell((g*.17,1.83,.12),(.045,.05,.03),.012)
        r=np.random.default_rng(2)
        for ring,(rad,n,y0,z0,Ln) in enumerate(((.20,17,1.66,.13,.20),(.235,20,1.64,.03,.26),(.25,20,1.52,-.06,.34),(.25,19,1.34,-.04,.34),(.22,15,1.18,.02,.30))):
            for i in range(n):
                a=TAU*(i+.5*(ring%2))/n;d=V(math.sin(a),.95*math.cos(a),0) if ring<3 else V(math.sin(a),0,math.cos(a));p=V(0,y0,z0)+d*rad*(1. if ring<3 else 1.05);w=r.uniform(-.06,.06)
                if ring<3 and math.cos(a)<-.75 and ring<1:continue
                c.tube([p*1.,p+d*Ln*.35+V(w,-.03,-.03),p+d*Ln*.45+V(w*.4,-.6*Ln,-.02),p+d*Ln*.25+V(-w,-Ln,.0)],[.050,.062,.048,.008],.012,4,gn=4,gd=.25,gp=i)
        crown(c,0,1.86,.06,.155,.26)
    else:
        c.tube([(0,1.28,-.02),(0,1.52,-.03),(0,1.74,.03)],[.21,.155,.125],.05,5);c.tube([(0,1.76,.05),(0,1.70,.24),(0,1.60,.40)],[.120,.092,.062],.03,4);c.ell((0,1.585,.42),(.062,.055,.05),.015)
        for g in(-1,1):c.ell((g*.075,1.725,.17),(.030,.026,.04),.01);c.ell((g*.082,1.728,.175),(.014,.018,.022),.002);c.cut('ell',(g*.035,1.60,.46),(.014,.012,.02),.006);c.tube([(g*.06,1.84,.04),(g*.085,1.96,.03)],[.036,.008],.01,2);c.tube([(g*.075,1.62,.12),(g*.03,1.52,.18)],[.05,.03],.03,2)
        c.tube([(0,1.80,.14),(0,2.02,.29),(0,2.26,.44)],[.036,.024,.005],.006,3,gn=5,gd=.35);r=np.random.default_rng(6);[c.tube([(g*.015,1.62-.02*i,.24-.03*i),(g*.03,1.46-.02*i,.27-.03*i),(0,1.36-.02*i,.24-.03*i)],[.025,.03,.005],.008,3) for i in range(3) for g in(-1,1)]
        for i in range(34):
            u=(i%17)/16;g=1 if i<17 else -1;y=1.86-.66*u;z=-.06-.12*math.sin(u*2.6);w=r.uniform(-.03,.03);c.tube([(0,y,z-.02),(g*.09,y-.01,z-.05+w),(g*.16,y-.11,z+.0),(g*.17,y-.24,z+.05+w)],[.032,.045,.038,.006],.010,4,gn=4,gd=.25,gp=i)
        c.tube([(.17*math.sin(a),1.40+.03*math.cos(a),-.02+.19*math.cos(a)) for a in np.linspace(0,TAU,25)],.034,.006,1);[c.ell((.17*math.sin(a),1.47+.03*math.cos(a),-.02+.18*math.cos(a)),(.03,.045,.02),.006) for a in np.linspace(0,TAU,9)[:-1]]
        for i in range(9):c.ell((.16+.10*math.sin(i*.4),1.34-.09*i,.16+.02*i-.03*i*(i>5)),(.022,.036,.022),.004)
    c.F=np.maximum(c.F,-(np.arange(c.n[1])*c.c+c.lo[1])[None,:,None]).astype(np.float32);c.crisp(1.3,.030,.014);return c.mesh(tris,.30,focus=((0,1.66,.2),.26,1.7))
def couch(c,kind,x,g):
    """lying with the head raised, looking along +g; 1.72 long"""
    T=lambda P,r,k=.03,n=4,**o:[c.tube([(x+g*a,b,d*s) for a,b,d in P],r,k,n,**o) for s in((-1,1) if o.pop('two',0) else (1,))];q=dict(two=1)
    def T2(P,r,k=.02,n=3):[c.tube([(x+g*a,b,d*s) for a,b,d in P],r,k,n) for s in(-1,1)]
    def E(p,r,k=.015,t=0,two=0):[c.ell((x+g*p[0],p[1],p[2]*s),r,k,(0,0,g*t)) for s in((-1,1) if two else(1,))]
    c.ell((x,.03,0),(.86,.035,.30),.008,box=.012);c.tube([(x+g*a,b,0) for a,b in((-.62,.26),(-.35,.28),(.0,.30),(.28,.38))],[.18,.20,.19,.19],.06,5)
    T2([(-.55,.24,.14),(-.36,.30,.21),(-.22,.18,.23)],[.15,.13,.08],.04);T2([(-.56,.10,.24),(-.30,.09,.27),(-.08,.09,.27)],[.055,.05,.055],.02);T2([(.26,.26,.17),(.30,.12,.20),(.58,.085,.17),(.74,.08,.16)],[.095,.065,.052,.056],.03,4)
    for i in range(4):c.cut('tube',[(x+g*(-.18+.09*i),.44,.12),(x+g*(-.15+.09*i),.24,.22)],.010,.03)
    c.tube([(x-g*.72,.20,.05),(x-g*.80,.08,.18),(x-g*.62,.07,.31),(x-g*.42,.08,.33)],[.04,.032,.03,.045],.015,4)
    if kind=='lion':
        E((.50,.74,0),(.13,.135,.12),.03);E((.62,.70,0),(.075,.062,.07),.03);E((.675,.725,0),(.022,.02,.034),.01);E((.61,.635,0),(.062,.032,.05),.012);E((.56,.785,.055),(.035,.018,.03),.012,10,1);E((.575,.758,.062),(.018,.014,.014),.003,0,1);[c.cut('tube',[(x+g*.68,.668,0),(x+g*.60,.660,.075*s)],.006,.004) for s in(-1,1)]
        c.tube([(x+g*.30,.40,0),(x+g*.40,.60,0),(x+g*.45,.74,0)],[.22,.20,.15],.05,3);r=np.random.default_rng(1)
        for ring,(ex,ey,rad,n,Ln) in enumerate(((.47,.76,.13,14,.14),(.42,.72,.16,16,.18),(.36,.62,.185,16,.20),(.33,.50,.20,15,.20))):
            for i in range(n):
                a=TAU*(i+.5*(ring%2))/n;d=V(-g*.25,math.cos(a),math.sin(a));p=V(x+g*ex,ey,0)+V(0,math.cos(a),math.sin(a))*rad;w=r.uniform(-.03,.03)
                c.tube([p,p+d*Ln*.35+V(w,0,0),p+d*Ln*.35+V(-g*.05,-Ln*.6,0),p+d*Ln*.15+V(-g*.03+w,-Ln,0)],[.030,.038,.030,.005],.008,3,gn=4,gd=.25,gp=i)
    else:
        c.tube([(x+g*.26,.42,0),(x+g*.40,.64,0),(x+g*.45,.80,0)],[.17,.115,.085],.04,4);c.tube([(x+g*.45,.82,0),(x+g*.56,.75,0),(x+g*.66,.66,0)],[.082,.060,.042],.02,3);c.tube([(x+g*.51,.86,0),(x+g*.66,.915,0),(x+g*.80,.955,0)],[.022,.014,.003],.004,3);E((.46,.93,.04),(.016,.05,.018),.006,10,1);E((.52,.80,.05),(.018,.015,.014),.004,0,1)
        for i in range(24):u=(i%12)/11;s=1 if i<12 else -1;a=.42-.20*u;b=.90-.38*u;c.tube([(x+g*a,b,0),(x+g*(a-.06),b-.01,s*.06),(x+g*(a-.05),b-.10,s*.10)],[.024,.032,.005],.008,3,gn=3,gd=.25,gp=i)
        c.tube([(x+g*.36+g*.06*math.cos(a)*1.,.56+.035*math.cos(a)*-1,.13*math.sin(a)) for a in np.linspace(0,TAU,19)],.024,.005,1);T([(.58,.10,.26),(.70,.22,.28),(.82,.16,.26)],[.05,.038,.036],.02,3)
def screen(cell=.0150,tris=11000):
    """crowned arms among colours and trophies, a lion and a unicorn lying either side; 7.4 m by 2.4 m"""
    c=Clay((-3.75,-.03,-.52),(3.75,2.50,.52),cell,.03)
    c.ell((0,1.02,0),(.50,.62,.16),.02);c.ell((0,1.02,.06),(.38,.48,.17),.01);c.tube([(.46*math.sin(a),1.02+.57*math.cos(a),.12) for a in np.linspace(0,TAU,33)],.055,.01,1);quarters(c,0,1.03,.235,.31,.38)
    for g in(-1,1):c.tube([(g*.40,1.42,.12),(g*.55,1.52,.16),(g*.58,1.36,.18),(g*.47,1.34,.18)],[.05,.05,.045,.035],.01,4);c.tube([(g*.44,.66,.12),(g*.60,.58,.16),(g*.56,.44,.18),(g*.44,.50,.18)],[.05,.055,.045,.035],.01,4)
    c.ell((0,.42,.12),(.18,.20,.10),.02)
    crown(c,0,1.60,.03,.30,.56)
    for g in(-1,1):     # colours furled on their staves, drums, cannon and the ribbon
        for i,(tx,ty) in enumerate(((.62,1.86),(1.05,1.64),(1.14,1.50))):
            a=V(g*(.38+.06*i),.36,-.05-.05*i);b=V(g*tx,ty,-.04-.05*i);d=(b-a)/np.linalg.norm(b-a);c.tube([a,b],.022,.004,2);c.tube([b-d*.02,b+d*.05,b+d*.17],[.02,.045,.004],.004,2)
            if i<2:
                for j in range(5):o=V(g*.045*(j-1.4),-.02*j,.05+.02*(j%2));c.tube([b-d*.16+o*.5,b-d*.55+o*1.6,b-d*.95+o*2.4,b-d*1.22+o*2.2],[.035,.055,.06,.03],.012,4)
        for i in range(5):y=.20+.02*i;c.tube([(g*(.45+.24*i),.24-.03*i,.05),(g*(.60+.24*i),.36-.045*i,.12),(g*(.78+.20*i),.30-.05*i,.04)],[.05,.065,.012],.012,3,flat=.6,axis=(0,.4,1))
        c.tube([(g*.70,.26,.10),(g*.70,.26,.30)],.16,.006,1);c.tube([(g*.70+.16*math.sin(a),.26+.16*math.cos(a),.30) for a in np.linspace(0,TAU,25)],.018,.003,1);c.tube([(g*.80,.14,.18),(g*1.18,.18,.22),(g*1.46,.10,.18)],[.10,.085,.07],.02,3)
        c.tube([(0,.24,.34),(g*.26,.22,.36),(g*.50,.32,.35),(g*.86,.28,.30),(g*1.18,.14,.26),(g*1.42,.17,.20)],[.085,.09,.09,.09,.08,.05],.01,6,flat=.35,axis=(0,.25,1))
    c.ell((0,.05,0),(1.55,.05,.34),.01,box=.015)
    c.frame((0,.07,0));couch(c,'lion',-2.72,1);couch(c,'unicorn',2.72,-1);c.frame()
    c.F=np.maximum(c.F,-(np.arange(c.n[1])*c.c+c.lo[1])[None,:,None]).astype(np.float32);c.crisp(1.3,.032,.015);return c.mesh(tris,.34)
def guard(part,cell=.0050,tris=5000):
    """a Foot Guard at attention, rifle at the shoulder. The whole man is built once; each piece keeps its own colour"""
    c=Clay((-.42,-.03,-.34),(.42,2.10,.40),cell,.02)
    P={'thigh.L':(.045,-1,.0),'shin.L':(.0,-1,-.02),'foot.L':(.22,-.3,1),'thigh.R':(-.045,-1,.0),'shin.R':(.0,-1,-.02),'foot.R':(-.22,-.3,1),'arm.L':(.20,-.98,-.03),'fore.L':(.02,-.99,.12),'hand.L':(0,-1,.1,0),'curl.L':(50,75,75,75,75),'arm.R':(-.24,-.96,-.10),'fore.R':(.02,-.96,.30),'hand.R':(.05,-.9,.4,0),'curl.R':(45,60,65,65,65),'head':(-2,0,0)}
    m=Man(c,P,sex='male',age='young',muscle='averagemuscle',more={'head-age-incr':.1});J=m.j;H=lambda *p:m.at('head',p);far=np.full_like(c.F,1e3)
    if part=='red':
        w=gaussian_filter(np.isin(m.L,[3,4,5,6]).astype(np.float32),.8);C=smooth_cloth(m,m.pad({3:.014,4:.014,5:.015,6:.014}),.007);c.F=np.where(w>.5,C,1e3).astype(np.float32);m.T=np.clip(C,-.05,.05).astype(np.float32);tunic(c,m,belt=1.03,hem=.80);c.folds(sleeve_folds(m,'L',.0055)+sleeve_folds(m,'R',.0055),.014)
        for s in'LR':cuff(m,s,1);epaulette(m,s,.046,10)
        c.tube([m.at('neck01',(.062*math.sin(a),1.475,.012+.066*math.cos(a))) for a in np.linspace(0,TAU,25)],.019,.006,1);c.crisp(1.1,.013,.005)
        return c.mesh(tris,.11)
    if part=='white':     # belt with its plate, buttons, piping, rifle sling
        F=c.F;ok=(m.body<0)&np.isin(m.L,[3,4,8])&(np.abs(m.I[...,0])<.185);p=m.I[ok&(np.abs(m.I[...,1]-1.03)<cell)][:,[0,2]];A=np.linspace(0,TAU,61);D=np.stack([np.sin(A),np.cos(A)],1);h=((p-[0,.015])@D.T).max(0);R=np.min(h[None]/np.maximum(D@D.T,.05)+(D@D.T<.05)*9,axis=1)+.026
        for d in(-.018,-.006,.006,.018):c.tube([V(r*a,1.03+d,.015+r*b) for r,(a,b) in zip(R,D)],.0085,.004,1)
        z=.015+R[0];c.ell((0,1.03,z+.008),(.032,.028,.010),.002,box=.006)
        B=m.trunk([[0,1.42-.044*i,.15] for i in range(8)]);T=smooth_cloth(m,m.pad({3:.016,4:.016,5:.0,6:.0}),.007)
        for q in B:
            for _ in range(8):q=q-c.grad(T,q[None],cell*2)[0]*np.clip(c.at(T,q[None]),-.04,.04)[0]
            c.ell(q+V(0,0,.012),(.0145,.0145,.010),.001)
        for s in'LR':
            e=J['lowerarm01.'+s];w=J['wrist.'+s];d=w-e;f=V(0,0,1);[c.ell(e+d*u+f*.052+V((-.02 if s=='L' else .02),0,0),(.0125,.0125,.009),.001) for u in(.80,.86,.92,.98)]
        return c.mesh(tris,.10)
    if part=='skin':
        w=gaussian_filter(np.isin(m.L,[7,1,2]).astype(np.float32),.8);c.F=np.where(w>.5,m.body,1e3).astype(np.float32);Y=m.I[...,1];y1=H(0,1.70,0)[1];c.F=np.maximum(c.F,np.where(Y>1.2,Y-y1,-1)).astype(np.float32);c.F=np.maximum(c.F,np.where(Y>1.2,J['neck01'][1]-.01-Y,-1)).astype(np.float32)
        return c.mesh(tris,.11,focus=(tuple(map(float,H(0,1.64,.08))),.13,1.6))
    # black: trousers and boots, bearskin with its chain, rifle
    U=m.pad({8:.020,9:.026,10:.010});U=smooth_cloth(m,U,.010);w=gaussian_filter(np.isin(m.L,[8,9,10,4]).astype(np.float32),.8);c.F=np.where((w>.5)&(m.I[...,1]<1.0),U,1e3).astype(np.float32);shoes(c,m)
    c.folds([(J['foot.'+s]+V(0,.10,.03),.09,(1,.2,.2),.006) for s in'LR']+[(J['lowerleg01.'+s],.10,(1,.4,.2),.004) for s in'LR'],.014)
    k=c.copy();c.F=np.full_like(k,1e3);o=H(0,1.70,.02);c.tube([o+V(0,.0,.0),o+V(0,.12,-.004),o+V(0,.23,-.008),o+V(0,.27,-.010)],[.108,.128,.120,.095],.02,5);c.ell(o+V(0,-.03,-.055),(.10,.10,.075),.03);sk=c.copy();g=np.random.default_rng(5)
    for i in range(330):   # the fur falls from the crown
        a=g.uniform(0,TAU);y=g.uniform(-.08,.36)
        if y<-.0 and math.cos(a)>.25:continue
        rr=np.interp(y,[-.1,.0,.12,.23,.32,.36],[.09,.108,.128,.120,.075,.03]);p=o+V(rr*math.sin(a),y,rr*math.cos(a)-.005);d=V(math.sin(a)*.25,-1,math.cos(a)*.25) if y<.25 else V(math.sin(a),-.5,math.cos(a));L=.075;c.tube([p,p+d*L*.5+V(math.sin(a),0,math.cos(a))*.008,p+d*L+V(math.cos(a),0,-math.sin(a))*g.uniform(-.012,.012)],[.009,.011,.002],.003,3)
    c.F=np.minimum(c.F,k)
    ch=[H(x*g_,y,z) for g_,x,y,z in((-1,.082,1.70,.055),(-1,.072,1.62,.085),(-1,.045,1.572,.125),(1,0,1.560,.142),(1,.045,1.572,.125),(1,.072,1.62,.085),(1,.082,1.70,.055))];c.tube(ch,.0065,.001,3)
    a=J['wrist.R']+V(-.035,-.07,.045);b=V(a[0]+.02,1.50,a[2]-.10);d=(b-a)/np.linalg.norm(b-a);q=lambda t,z=0.,x=0.:a+d*t+V(x,0,z)
    c.tube([q(-.05,.0),q(.10,.0),q(.20,.0)],[.030,.027,.026],.004,2,flat=.6,axis=(1,0,0));c.tube([q(.18),q(.50),q(.56)],[.027,.026,.020],.004,2,flat=.6,axis=(1,0,0));c.tube([q(.55),q(.80)],.010,.002,1);c.tube([q(.80),q(1.02)],[.012,.003],.002,1,flat=.35,axis=(1,0,0));c.tube([q(.20,.03),q(.16,.12),q(.12,.15)],[.018,.017,.016],.004,3,flat=.6,axis=(1,0,0));c.tube([q(.34,.02),q(.32,.09)],.016,.004,1);c.tube([q(.22,-.045),q(.40,-.045)],.013,.003,1);c.tube([q(.30,-.02),q(.30,-.045)],.010,.003,1)
    c.F=np.maximum(c.F,-(np.arange(c.n[1])*c.c+c.lo[1])[None,:,None]).astype(np.float32);return c.mesh(tris,.11)
def drop(cell=.0085,tris=2200):
    """carving on the gate piers: crowned shield in scrolls, a trophy bound with ribbon, a tail of fruit and husks; .9 by 2.3, against a wall at z=0"""
    c=Clay((-.50,-.03,-.06),(.50,2.36,.26),cell,.01);g=np.random.default_rng(9)
    def T(P,r,k=.008,n=5,**o):[c.tube([(e*a,b,d) for a,b,d in P],r,k,n,**o) for e in(-1,1)]
    def curl(x,y,z,r,a0,turn,w):T([(x+math.cos(a0+t)*r*(1-.72*t/turn),y+math.sin(a0+t)*r*(1-.72*t/turn),z+.03*t/turn) for t in np.linspace(0,turn,16)],np.linspace(w,w*.6,16),.004,1);[c.ell((e*x,y,z+.03),(r*.26,r*.26,.03),.004) for e in(-1,1)]
    c.ell((0,1.72,.02),(.20,.25,.09),.01);c.ell((0,1.72,.05),(.155,.20,.085),.006);c.tube([(0,1.54,.14),(0,1.90,.14)],.012,.004,2);c.tube([(-.14,1.72,.13),(0,1.72,.142),(.14,1.72,.13)],.012,.004,2)
    for sx,sy in((-1,1),(1,1),(-1,-1),(1,-1)):c.ell((sx*.065,1.72+sy*.085,.125),(.034,.045,.018),.004)
    crown(c,0,2.0,.02,.13,.22)
    T([(.14,1.98,.05),(.26,2.02,.08),(.33,1.92,.07),(.27,1.80,.06)],[.03,.04,.034,.02]);curl(.27,1.88,.05,.075,.2,8.2,.022)
    T([(.18,1.86,.05),(.25,1.70,.09),(.20,1.52,.08),(.08,1.44,.09)],[.02,.036,.036,.026]);T([(.27,1.72,.05),(.36,1.60,.09),(.33,1.44,.08),(.24,1.40,.06)],[.012,.034,.028,.01]);curl(.24,1.50,.06,.06,2.6,-7.4,.018)
    # oak and laurel falling either side of the tail, bound by a ribbon
    for i in range(9):
        u=i/8;y=1.36-.78*u;w=.21*math.sin(math.pi*(.18+.75*u))+.03;T([(w*.5,y+.03,.05),(w*1.0,y-.01,.10),(w*1.32,y-.11,.04)],[.014,.038,.004],.004,4,flat=.6,axis=(0,0,1));T([(w*.35,y+.05,.06),(w*.62,y-.03,.12),(w*.66,y-.12,.05)],[.014,.032,.004],.004,4,flat=.6,axis=(0,0,1));c.ell((g.uniform(-.03,.03),y,.09),(.040,.044,.045),.006);[c.ell((e*(.045+.02*(i%2)),y-.045,.085),(.026,.028,.03),.004) for e in(-1,1)]
    T([(.02,1.10,.13),(.14,1.16,.15),(.22,1.08,.12),(.12,1.04,.13),(.02,1.08,.14)],[.02,.028,.022,.022,.018],.004,6,flat=.5,axis=(0,.2,1));T([(.03,1.06,.12),(.15,.92,.12),(.12,.78,.10),(.22,.66,.06)],[.018,.026,.022,.008],.004,6,flat=.5,axis=(0,.2,1))
    for i in range(6):y=.52-.075*i;k=1-.10*i;c.ell((0,y,.05),(.034*k,.046*k,.040*k),.004);T([(.0,y+.02,.04),(.055*k,y-.01,.06),(.050*k,y-.065,.02)],[.010,.022*k,.003],.003,3)
    z=np.arange(c.n[2])*c.c+c.lo[2];c.F=np.maximum(c.F,(-.02-z)[None,None,:]).astype(np.float32);c.crisp(1.3,.020,.010);return c.mesh(tris,.18,keep=lambda p:p[:,2]>-.010)
def tymp(tris=6500):
    from armsm import arms
    m=arms(.0185,tris);m['v']=m['v']-[0,-1.75,0];return m
JOBS=dict(bpdrop=lambda:save('bpdrop',drop(),O,.02),bptymp=lambda:save('bptymp',tymp(),O,.03),bparms=lambda:save('bparms',gatearms(),O,.02),bplion=lambda:save('bplion',beast('lion'),O,.025),bpuni=lambda:save('bpuni',beast('unicorn'),O,.025),bpscreen=lambda:save('bpscreen',screen(),O,.03),bpguard=lambda:save('bpguard',guard('red',tris=5500),O,.014),bpguardb=lambda:save('bpguardb',guard('black',tris=5500),O,.014),bpguards=lambda:save('bpguards',guard('skin',tris=2600),O,.014),bpguardw=lambda:save('bpguardw',guard('white',cell=.0038,tris=1600),O,.012))
if __name__=='__main__':
    O=sys.argv[1]
    for k in sys.argv[2:] or JOBS:JOBS[k]()
