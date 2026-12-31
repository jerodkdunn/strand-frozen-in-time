"""Horse and person, from measured joints."""
from clay import *
V=lambda *a:np.array(a,float)
def horse(c,J,rear=False,mane='roached',tail=None,reins=True,pw=1.):
    """J: joints (x,y,z) of the four legs, measured from a profile. Body about 2.1 m long, 1.6 at the withers"""
    k=.10
    # barrel, ribs, croup, chest
    c.tube([(0,1.50,.62),(0,1.42,.2),(0,1.42,-.25),(0,1.47,-.60)],[.33,.385,.395,.375],k)
    c.ell((0,1.55,-.66),(.315,.325,.36),k).ell((.13,1.55,-.66),(.20,.29,.33),.06,(0,0,-8),mir=True)
    c.ell((0,1.48,.72),(.28,.36,.34),k).ell((.12,1.36,.88),(.145,.20,.17),.05,mir=True)
    c.ell((.19,1.50,.60),(.13,.36,.24),.07,(0,18,-6),mir=True)                       # shoulder blade
    c.ell((0,1.80,.42),(.13,.13,.34),.12)                                              # withers
    c.cut('tube',[(0,1.905,-.45),(0,1.90,-.72),(0,1.82,-.92)],[.008,.018,.014],.08)     # crease of the croup
    c.cut('tube',[(.34,1.42,.42),(.34,1.18,.46)],[.02,.012],.10,mir=True)
    c.ell((.17,1.10,-.55),(.08,.13,.14),.10,mir=True)
    # neck: deep where it meets the chest, a proud crest
    c.tube([(0,1.66,.70),(0,1.92,.80),(0,2.16,.90),(0,2.28,1.02)],[.365,.290,.222,.158],.10,flat=.62,axis=(1,0,0))
    c.tube([(0,2.02,.52),(0,2.24,.67),(0,2.37,.86),(0,2.40,1.06)],[.085,.085,.075,.055],.07,flat=.6,axis=(1,0,0))
    c.cut('tube',[(.15,1.78,.93),(.125,2.0,.98),(.095,2.16,1.04)],[.003,.012,.004],.08,mir=True)  # jugular groove
    # head
    H=rot(0,-62,0);f=V(0,2.23,1.12);c.frame(f,H)
    c.ell((0,.0,.02),(.098,.125,.17),.05).ell((0,.012,.20),(.074,.082,.22),.05).ell((0,-.005,.40),(.062,.070,.095),.04)
    c.ell((.050,-.055,.02),(.048,.10,.125),.04,mir=True)                                # jaw plate
    c.tube([(.062,.030,.10),(.052,.010,.24),(.040,.005,.33)],[.018,.014,.008],.025,mir=True)
    c.ell((.074,.045,.045),(.030,.026,.034),.012,mir=True).tube([(.060,.070,.01),(.086,.074,.045),(.080,.058,.085)],[.012,.014,.010],.012,mir=True)
    c.cut('ell',(.080,.075,-.035),(.02,.02,.03),.03,mir=True)
    c.ell((.040,.020,.445),(.030,.034,.036),.02,mir=True).cut('ell',(.060,.022,.468),(.016,.020,.017),.012,mir=True)
    c.cut('tube',[(.0,-.040,.495),(.040,-.040,.46),(.058,-.040,.38)],[.006,.008,.006],.012,mir=True)
    c.ell((0,-.060,.42),(.045,.028,.06),.02)
    c.tube([(.052,.075,-.090),(.066,.120,-.140),(.056,.170,-.215)],[.026,.036,.006],.02,flat=.6,axis=(.3,.7,.4),mir=True).cut('tube',[(.066,.135,-.105),(.068,.170,-.165)],[.015,.013],.012,mir=True)
    if reins:
        for z,ry,rx in((.30,.090,.080),(.04,.142,.108)):
            t=np.linspace(0,2*np.pi,15);c.wire([(rx*math.sin(a),ry*math.cos(a)-.012,z+.03*math.cos(a)) for a in t],.011,2,4)
        c.wire([(.092,.060,-.03),(.086,.02,.15),(.076,-.01,.31),(.068,-.035,.42)],.010,3,4,mir=True)
        c.ell((.074,-.040,.40),(.012,.024,.024),.004,mir=True)
    c.frame()
    # legs
    for n,L in J.items():
        x=L[0][0];s=1 if x>0 else -1
        if n[0]=='f':
            (a,kn,ft,hf)=[V(*p) for p in L];up=a+V(-.02*s,.24,-.06);m=(a+kn)/2
            c.tube([up,a,(a*.45+kn*.55)+V(0,0,.012),kn+(a-kn)*.12],[.165,.140,.094,.070],.08)
            c.ell(kn,(.066,.085,.070),.03);c.ell(kn+V(0,0,-.055),(.030,.040,.034),.02)
            c.tube([kn,kn*.5+ft*.5,ft],[.060,.045,.053],.02);c.tube([kn+V(0,-.05,-.052),kn*.5+ft*.5+V(0,0,-.052),ft+V(0,0,-.030)],[.021,.019,.028],.006)
        else:
            (st,hk,ft,hf)=[V(*p) for p in L];c.ell(st+V(-.015*s,.16,-.10),(.155,.36,.25),.09,(0,-14,0));c.ell(st,(.105,.13,.12),.07)
            c.tube([st+V(0,.03,-.05),st*.45+hk*.55+V(0,.0,-.0),hk+(st-hk)*.10],[.180,.112,.070],.07)
            c.tube([st*.6+hk*.4+V(0,.05,-.10),hk+V(0,.10,-.045),hk+V(0,.025,-.060)],[.05,.022,.026],.03)
            c.ell(hk,(.062,.086,.076),.03);c.tube([hk,hk*.5+ft*.5,ft],[.060,.050,.056],.02);c.tube([hk+V(0,-.03,-.055),hk*.5+ft*.5+V(0,0,-.055),ft+V(0,0,-.032)],[.025,.020,.028],.006)
        c.ell(ft,(.058,.058,.064),.02);d=hf-ft;l=np.linalg.norm(d);d/=l
        c.tube([ft,ft+d*l*.55],[.052,.056],.02);c.tube([ft+d*l*.50,ft+d*l*1.18],[.068,.098],.005,2);c.tube([ft+d*l*.42,ft+d*l*.52],[.068,.070],.006,2,gn=16,gd=.12)
    for P,R in(([(.20,1.86,.36),(.30,1.62,.40),(.33,1.36,.50),(.26,1.16,.66)],.022),([(.17,1.80,.74),(.25,1.55,.86),(.20,1.30,.98)],.018),([(.30,1.36,.30),(.30,1.20,.44),(.22,1.08,.60)],.014),([(.26,1.80,-.42),(.34,1.55,-.36),(.33,1.28,-.38),(.24,1.12,-.44)],.018),
        ([(.22,1.72,-.86),(.27,1.48,-.90),(.25,1.22,-.92)],.014),([(.34,1.40,-.50),(.32,1.22,-.62),(.24,1.06,-.70)],.014),([(.10,2.26,.86),(.13,2.10,.80),(.15,1.90,.66),(.16,1.80,.52)],.012),([(0,1.62,1.06),(0,1.44,1.08),(0,1.26,1.00)],.018)):c.score(P,.085,R*.62,.04,mir=True)
    c.crisp(1.3,.035,.014)
    if tail is not None:
        T=spline(np.array(tail,float),5);n=len(T);t=np.linspace(0,1,n);w=np.interp(t,[0,.12,.35,.8,1],[.055,.085,.105,.095,.06]);c.tube(tail,np.interp(np.linspace(0,1,len(tail)),t,w)*.86,.02,5)
        rg=c.rng
        for i in range(30):
            a=i/30*6.283+rg.random()*.12;p=rg.random()*6.28;P=[];q1=.93+rg.random()*.07
            for u in np.linspace(.03+.10*rg.random(),q1,11):
                j=min(int(u*(n-1)),n-1);r=np.interp(u,t,w)*(.93+.07*math.sin(7*u+p));b=a+.30*math.sin(3.5*u+p*.3);P.append(T[j]+V(math.cos(b)*r,0,math.sin(b)*r*.85))
            P.append(P[-1]+V(0,-.05-.06*rg.random(),0));c.tube(P,[.014,.025,.028,.027,.005],.004,3,gn=6,gd=.40,gp=p)
    if mane=='roached':
        for i in range(11):
            y=np.interp(i,[0,5,10],[1.98,2.30,2.42]);z=np.interp(i,[0,5,10],[.50,.72,1.04]);c.score([(.10,y-.10,z+.06),(.05,y,z+.01),(0,y+.04,z-.02)],.030,.009,mir=True)
    elif mane=='long':
        cr=spline([(0,2.02,.46),(0,2.27,.62),(0,2.42,.84),(0,2.44,1.06)],7);b=c.copy();sd=np.array([p+V(s*.03,.01,0) for p in cr for s in(-1,1)]);c.hair(b,sd,lambda p:V(np.sign(p[0])*.6,-1.,.15 if p[2]<1 else -.2),.38,(.040,.006),(.0,.03),.35,.005,9,.6,.9,8,.34)
def head(c,p,yaw=0,pitch=0,s=1.,roll=0,face=True,hair=None,beard=None,R0=None,fem=False,stern=1.):
    """head whose middle is at p; s=1 is a 23 cm head. Planes of the skull first, features cut and laid on after"""
    R=rot(yaw,pitch,roll);R=R if R0 is None else R0@R;old=(c.off.copy(),c.R.copy());c.frame(old[0]+old[1]@V(*p),old[1]@R);q=lambda *a:V(*a)*s;k=.02*s
    e=lambda P,r,kk=k,**o:c.ell(q(*P),q(*r),kk,**o);t=lambda P,r,kk=k,**o:c.tube([q(*a) for a in P],np.array(r)*s,kk,**o);cr=lambda P,w,d,**o:c.score([q(*a) for a in P],w*s,d*s,**o)
    keep=c.F;c.F=np.full_like(keep,1e3)
    e((0,.040,-.020),(.075,.082,.094));e((0,.052,.030),(.060,.052,.052),.02*s)                      # cranium, flat forehead
    e((0,-.030,.018),(.056,.078,.066),.02*s);e((0,-.082,.046),(.030,.026,.034),.025*s)                 # face, chin block
    t([(.060,-.022,-.010),(.052,-.066,.004),(.026,-.096,.048)],[.014,.015,.014],.018*s,mir=True)       # jaw
    if face:
        t([(.006,.034,.078),(.026,.039,.077),(.050,.028,.058)],[.009,.0095*stern,.008],.016*s,mir=True) # brow
        c.cut('ell',q(.031,.010,.092),q(.019,.0125,.020),.010*s,mir=True)                              # orbit
        e((.043,-.018,.047),(.017,.013,.020),.022*s,mir=True)                                          # cheekbone
        c.cut('ell',q(.056,-.050,.060),q(.014,.024,.018),.026*s,mir=True)                              # hollow of the cheek
        t([(0,.030,.084),(0,.006,.094),(0,-.014,.106),(0,-.022,.109)],[.0075,.0075,.0085,.0095],.007*s)  # nose
        e((.0095,-.0225,.0985),(.0078,.0070,.0105),.005*s,mir=True);c.cut('ell',q(.0062,-.0305,.1035),q(.0032,.0030,.0045),.0015*s,mir=True)
        e((0,-.048,.074),(.026,.022,.020),.012*s)                                                      # muzzle of the lips
        e((.0300,.0095,.0700),(.0125,.0120,.0125),.001*s,mir=True)                                      # eyeball and lids
        t([(.0165,.0085,.0815),(.0240,.0158,.0850),(.0345,.0162,.0835),(.0440,.0085,.0745)],[.0020,.0032,.0032,.0020],.0018*s,mir=True);t([(.0165,.0080,.0810),(.0250,.0025,.0835),(.0350,.0025,.0818),(.0440,.0078,.0742)],[.0018,.0026,.0026,.0018],.0018*s,mir=True)
        e((.0305,.0095,.0822),(.0042,.0042,.0014),.0008*s,mir=True)
        t([(-.024,-.0475,.0815),(-.010,-.0425,.0925),(0,-.0445,.0938),(.010,-.0425,.0925),(.024,-.0475,.0815)],[.0025,.0048,.0042,.0048,.0025],.003*s)
        t([(-.021,-.0515,.0815),(-.008,-.0555,.0910),(.008,-.0555,.0910),(.021,-.0515,.0815)],[.0025,.0056,.0056,.0025],.003*s)
        cr([(-.0265,-.0485,.084),(-.012,-.0480,.0945),(0,-.0492,.0965),(.012,-.0480,.0945),(.0265,-.0485,.084)],.0045,.0032)
        cr([(0,-.0325,.098),(0,-.0395,.0955)],.008,.0016);cr([(-.015,-.0665,.082),(0,-.0690,.087),(.015,-.0665,.082)],.010,.0026)
        if not fem:cr([(.0165,-.020,.096),(.0260,-.036,.086),(.0310,-.052,.076)],.007,.0022,mir=True);cr([(.006,.030,.092),(.0065,.044,.090)],.005,.0018,mir=True)
        e((0,-.092,.0715),(.0175,.0130,.0130),.008*s)
    e((.0735,.002,-.006),(.0060,.030,.018),.004*s,ypr=(22,0,0),mir=True);c.cut('ell',q(.0800,.004,-.002),q(.0045,.019,.0095),.004*s,ypr=(22,0,0),mir=True)
    c.crisp(1.2,.006*s,.0022*s);c.F=np.minimum(c.F,keep)
    if hair=='short':
        g=np.random.default_rng(3)
        for i in range(380):
            a=g.random()*6.283;h=g.random();u=math.sqrt(1-(h*.94)**2);P0=V(math.cos(a)*.074*u,.020+h*.100,-.020+math.sin(a)*.094*u)
            if (P0[2]>.040 and P0[1]<.100-.02*abs(P0[0]/.07)) or (abs(P0[0])>.055 and P0[1]<.030 and P0[2]>.0):continue
            f=V(P0[0]*.3+.018*math.sin(i*1.7),-.030,.020 if P0[2]>.0 else -.022);n=P0-V(0,.025,-.020);n/=np.linalg.norm(n);sd=np.cross(n,f)*.8*math.sin(i*2.9);t([P0-n*.004,P0+n*.008+f*.35+sd*.5,P0+n*.009+f*.75+sd,P0+n*.003+f*1.1+sd*.6],[.0065,.0088,.0070,.0012],.0012*s,n=4,gn=5,gd=.42,flat=.8,axis=n,gp=i*.7)
        for x in(-1,1):
            for i in range(5):t([(x*.0725,.022-.010*i,.010+.002*i),(x*.0745,.010-.010*i,.013),(x*.0715,-.002-.010*i,.016)],[.004,.006,.002],.002*s)
    if hair=='long':
        g=np.random.default_rng(4)
        for i in range(85):
            a=-2.5+5.0*g.random();x=math.sin(a);z=-math.cos(a)
            if z>.66:continue
            y0=.108-.07*g.random();L=.15+.10*g.random();ph=g.random()*6.28;A=.015;P=[V(x*.030,y0+.016,-.020+z*.045)]
            for u in np.linspace(.12,1,9):P.append(V(x*(.076+.034*u)+A*u**.5*math.sin(ph+u*13)*(abs(z)+.4),y0-u*L,-.018+z*(.094+.022*u)+A*u**.5*math.cos(ph+u*13)))
            t(P,[.009,.0145,.0135,.0022],.0012*s,n=4,gn=6,gd=.44,gp=ph)
    if beard=='vandyke':
        for x in(-.012,-.006,0,.006,.012):t([(x,-.074,.086),(x*.9,-.100,.092),(x*.3,-.138,.094)],[.005,.0075,.0015],.002*s,n=4,gn=4,gd=.3)
        for g in(-1,1):
            for d in(0,.0035):t([(g*.003,-.036+d,.103),(g*.016,-.040+d,.101),(g*.032,-.042+d*2,.090),(g*.046,-.030+d*2,.080)],[.0035,.0052,.0042,.001],.002*s,n=4,gn=4,gd=.3)
    if beard=='full':
        g=np.random.default_rng(6)
        for i in range(90):
            a=-1.5+3.0*g.random();h=g.random();P0=V(math.sin(a)*.056,-.045-.05*h,.018+math.cos(a)*.062)
            if abs(P0[0])<.026 and P0[1]>-.066:continue
            o=V(math.sin(a),0,math.cos(a));t([P0,P0+o*.010+V(0,-.014,0),P0+o*.004+V(.006*math.sin(i),-.034,0)],[.008,.0095,.002],.002*s,n=4,gn=4,gd=.34)
    c.frame(*old)
def hand(c,p,axis,s=1.,grip=None,palm=(0,-1,0)):
    p=V(*p);a=V(*axis);a/=np.linalg.norm(a);n=V(*palm);n=n-a*np.dot(n,a);n/=np.linalg.norm(n);w=np.cross(a,n)
    c.ell(p+a*.045*s,V(.036,.045,.036)*s,.015*s)
    for i in range(4):
        b=p+a*.075*s+w*(i-1.5)*.021*s
        if grip:c.tube([b,b+a*.028*s+n*.012*s,b+a*.018*s+n*.045*s,b-a*.012*s+n*.048*s],np.array([.012,.012,.011,.009])*s,.005*s,3)
        else:c.tube([b,b+a*.04*s+n*.006*s,b+a*.072*s+n*.02*s],np.array([.012,.011,.007])*s,.005*s,3)
    c.tube([p+a*.02*s+w*.030*s,p+a*.055*s+w*.048*s+n*.02*s,p+a*.075*s+w*.030*s+n*.04*s],np.array([.014,.013,.009])*s,.008*s,3)
def folds(c,F,seeds,way,L,r=.012,cut=True,k=.02,wave=.12):
    """creases in cloth: shallow cuts (or ridges) that follow the pull of the fabric"""
    for p0 in np.asarray(seeds,float):
        p=p0.copy();P=[];ph=c.rng.random()*6.28;l=L*(.6+.7*c.rng.random())/7
        for i in range(8):
            g=c.grad(F,p,c.c*2);q=p-g*c.at(F,p);P.append(q+g*(.35*r if cut else -.3*r));w=V(*way(q));w=w-g*np.dot(w,g);w/=max(np.linalg.norm(w),1e-6);sd=np.cross(g,w);w=w+sd*wave*math.sin(ph+i*.9);p=q+w*l
        c.tube(P,[.003,r,r,.003],k,3,sub=cut)

def ring(c,p,ax,r,w=.008,k=.003,flat=1.,n=14):
    """a raised hem, cuff or plate edge round a limb"""
    w=max(w,c.c*1.05);p=V(*p);a=V(*ax);a/=np.linalg.norm(a);u=np.cross(a,[.13,.2,.97]);u/=np.linalg.norm(u);v=np.cross(a,u);c.tube([p+(u*math.cos(t)+v*math.sin(t)*flat)*r for t in np.linspace(0,6.2832,n)],w,k,2)
def officer(c,arms,cloak=False,tails=.80,twist=0,hipx=.02,knee=.0,stride=.0,skirt=False,buttons=True,creases=True):
    """standing figure 1.83 m tall in uniform; arms: {side:(shoulder,elbow,wrist,hand axis,grip)}"""
    # weight on the figure's right leg (-x), left leg eased forward
    L={-1:[(-.085-hipx,.93,0),(-.095-hipx,.50,.02),(-.10-hipx,.085,-.03)],1:[(.095-hipx,.93,.01),(.135-hipx,.51,.07+knee),(.150-hipx,.085,.04+stride)]}
    if not skirt:
        for s in(-1,1):
            h,k_,a=[V(*p) for p in L[s]];c.tube([h,h*.5+k_*.5+V(s*.012,0,.012),k_+V(0,.04,0)],[.122,.108,.076],.03);c.ell(k_+V(0,0,.014),(.062,.070,.064),.02)
            c.tube([k_,k_*.62+a*.38+V(s*.004,0,-.018),k_*.25+a*.75,a+V(0,.02,0)],[.068,.075,.054,.043],.02)
            f=V(s*.35,0,1.);f/=np.linalg.norm(f);c.tube([a+V(0,-.02,-.035),a+f*.07+V(0,-.035,0),a+f*.155+V(0,-.052,0)],[.040,.040,.030],.015);c.tube([a+V(0,-.07,-.05),a+f*.09+V(0,-.074,0),a+f*.18+V(0,-.074,0)],[.030,.034,.028],.006,3,flat=.45)
            ring(c,k_+V(0,-.045,0),(0,1,.05),.069,.006,.004)
    # trunk
    c.ell((-hipx,.96,.0),(.155,.13,.115),.04);c.tube([(-hipx,1.0,0),(-hipx*.5,1.16,.005),(0,1.32,.0),(0,1.43,-.01)],[.175,.172,.186,.135],.03,flat=.80,axis=(0,0,1))
    c.ell((.062,1.335,.040),(.105,.125,.082),.05,mir=True);c.ell((.10,1.30,-.075),(.09,.14,.05),.05,mir=True);c.tube([(0,1.42,-.01),(0,1.56,.012)],[.062,.056],.03)
    c.tube([(-.16,1.435,-.012),(0,1.475,-.02),(.16,1.435,-.012)],[.055,.062,.055],.04);c.tube([(-hipx*.6,1.14,.128),(-hipx,1.03,.125)],[.05,.045],.02)
    # coat skirts: cut away in front, falling behind the thighs
    if tails:
        y1=1.02-tails*.62
        for s in(-1,1):
            c.tube([(s*.150-hipx,1.05,.045),(s*.225-hipx,.88,.012),(s*.250-hipx,y1*.5+.40,-.030),(s*.240-hipx,y1,-.05)],[.055,.080,.080,.060],.012,flat=.32,axis=(1,0,.35*s));c.tube([(s*.085-hipx,1.06,.135),(s*.170-hipx,.93,.120),(s*.235-hipx,.78,.070),(s*.255-hipx,y1,.012)],[.010,.014,.014,.012],.005,5)
            c.tube([(s*.07-hipx,1.04,-.07),(s*.09-hipx,.86,-.10),(s*.095-hipx,y1+.05,-.115),(s*.09-hipx,y1-.02,-.115)],[.095,.110,.105,.095],.015,flat=.36,axis=(0,0,1))
            c.cut('tube',[(s*.02-hipx,.98,-.16),(s*.015-hipx,y1-.05,-.165)],[.006,.014],.012);c.cut('tube',[(s*.13-hipx,.92,-.13),(s*.145-hipx,y1-.05,-.13)],[.003,.014],.02)
            c.tube([(s*.030,1.44,.098),(s*.036,1.32,.146),(s*.040-hipx,1.16,.142),(s*.075-hipx,1.06,.125)],[.012,.013,.013,.012],.004,4)
    if skirt:
        for i in range(26):
            a=i/26*6.283;x,z=math.cos(a),math.sin(a);w=.02*math.sin(i*2.4);c.tube([(x*.12,1.02,z*.10),(x*.175,.75,z*.155),(x*(.205+w),.35,z*(.19+w)),(x*(.225+w),.03,z*(.215+w))],[.03,.042,.046,.040],.006,3,gn=5,gd=.28)
        c.tube([(0,1.0,0),(0,.5,0),(0,.05,0)],[.12,.17,.20],.02)
    if tails:   # the coat itself: a second skin over the trunk, open down the front below the breast
        full=c.F;c.F=np.full_like(full,1e3)
        c.tube([(-hipx,.93,-.005),(-hipx,1.0,0),(-hipx*.5,1.16,.005),(0,1.32,.0),(0,1.445,-.012)],[.205,.196,.190,.200,.148],.02,flat=.80,axis=(0,0,1));c.ell((.062,1.335,.040),(.118,.135,.096),.04,mir=True);c.tube([(-.17,1.435,-.012),(0,1.482,-.02),(.17,1.435,-.012)],[.064,.070,.064],.03)
        c.cut('tube',[(0,1.30,.19),(-hipx*.6,1.12,.19),(-hipx,.95,.20),(-hipx,.80,.22)],[.035,.062,.115,.20],.012);c.F=np.minimum(full,c.F)
    if creases:c.folds([((s*.27,1.14,.02),.10,(s*-.6,.5,.7),.0050) for s in(-1,1)]+[((s*.20,1.32,.03),.09,(s*.4,-1,.1),.0036) for s in(-1,1)]+[((-hipx,1.10,.0),.16,lambda p:np.stack([np.sign(p[:,0])*1.,np.full(len(p),-.35),p[:,2]*0],1),.0042),((-.12,.54,.03),.10,(1,.35,.3),.0042),((.11,.54,.07),.10,(1,-.35,.3),.0042),((-hipx,.86,.08),.10,lambda p:np.stack([p[:,0]*3,np.full(len(p),-.5),p[:,2]*0],1),.0045),((0,.70,-.16),.24,(0,-1,.05),.0060)],.0095)
    c.crisp(1.3,.013,.007)
    # collar, lapels, buttons
    for i in range(5):ring(c,(0,1.478+.014*i,.004+.003*i),(0,1,.15),.086-.004*i,.011,.006)
    c.score([(0,1.56,.09),(0,1.48,.10)],.02,.012);c.tube([(.012,1.50,.082),(.040,1.455,.105),(.075,1.46,.085)],[.012,.020,.012],.004,4,flat=.5,axis=(0,.3,1),mir=True)
    if buttons:   # lapels turned back, two rows of buttons, pocket flaps, cuffs
        for s in(-1,1):
            c.score([(s*.045,1.45,.16),(s*.118,1.40,.16),(s*.122,1.26,.17),(s*.085,1.10,.17),(s*.060-hipx,1.03,.16)],.014,.0055,.002,ridge=True);c.score([(s*.020,1.42,.18),(s*.022,1.28,.19),(s*.026,1.14,.18)],.012,.004,.002,ridge=True)
        c.studs([(s*(.085-.012*(i/6)**2),1.41-.050*i,.17) for s in(-1,1) for i in range(7)],.0095)
        for s in(-1,1):c.score([(s*.12-hipx,.965,.13),(s*.19-hipx,.955,.07),(s*.24-hipx,.965,-.02)],.022,.007,.002,ridge=True)
        c.score([(0,1.44,-.2),(0,1.2,-.2),(-hipx,1.02,-.2)],.010,.005);[c.score([(s*.06,1.42,-.2),(s*.11,1.25,-.18),(s*.06-hipx,1.03,-.2)],.010,.004) for s in(-1,1)];c.studs([(s*.05-hipx,1.03,-.2) for s in(-1,1)],.011)
    for s,(sh,el,wr,ax,gr) in arms.items():
        sh,el,wr=V(*sh),V(*el),V(*wr);c.ell(sh,(.082,.084,.084),.03);c.tube([sh,sh*.5+el*.5,el],[.080,.074,.065],.02);c.tube([el,el*.5+wr*.5,wr],[.065,.060,.045],.012);d=wr-el;d/=np.linalg.norm(d)
        c.tube([wr-d*.085,wr-d*.012],[.062,.067],.002,2)
        for q in(.3,.5,.72):ring(c,el*(1-q)+wr*q*1.+0,d,.058-.008*q,.007,.012)
        for q in(.62,.82):ring(c,sh*(1-q)+el*q,el-sh,.069,.007,.012)
        if gr is not None:hand(c,wr,ax,.98,grip=gr)
    if cloak:
        for i in range(17):
            u=i/16;a=math.radians(-20+220*u);x,z=math.cos(a),-math.sin(a)*.8;w=.018*math.sin(i*2.1);c.tube([(x*.17,1.47,z*.10-.01),(x*.235,1.25,z*.19-.02),(x*(.265+w),.80,z*(.23+w)-.03),(x*(.29+w),.30,z*(.27+w)-.04)],[.032,.038,.044,.040],.006,3,gn=5,gd=.30)
def epaulettes(c,sh):
    for s in(-1,1):
        p=V(*sh[s]);c.ell(p+V(s*.030,.055,0),(.062,.016,.060),.005)
        for i in range(10):a=math.radians(-115+230*i/9);q=p+V(s*(.032+.060*math.cos(a)),.046,.064*math.sin(a));c.tube([q,q+V(s*.012*math.cos(a),-.055,.010*math.sin(a))],[.0115,.0100],.002,2)

