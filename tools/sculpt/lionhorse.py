"""Marochetti's horse for Richard I, drawn through sections. Every outline point is read, in metres, from photographs laid flat on the horse's own centre plane.
x to its left, y up from the bronze plate, z forward from the middle of the plinth."""
from horse import *
from solid import *
from scipy.ndimage import gaussian_filter as gf
ST=dict(
 FR=[((1.36,2.40),(1.06,2.34),-.20,.13),((1.52,2.02),(1.02,1.94),-.26,.19),((1.50,1.72),(1.06,1.66),-.27,.182),((1.47,1.48),(1.12,1.44),-.255,.155),((1.47,1.25),(1.18,1.22),-.238,.120),((1.485,1.05),(1.225,1.03),-.224,.096),((1.525,.91),(1.260,.88),-.217,.106),((1.52,.77),(1.290,.74),-.208,.096),((1.505,.66),(1.355,.64),-.193,.062),((1.540,.50),(1.405,.47),-.174,.054),((1.60,.38),(1.45,.34),-.160,.062),((1.665,.30),(1.460,.22),-.150,.078),((1.745,.215),(1.55,.15),-.142,.064),((1.815,.175),(1.570,.135),-.136,.098),((1.935,0),(1.61,0),-.126,.124)],
 FL=[((1.36,2.40),(1.06,2.30),.20,.13),((1.60,2.10),(1.20,1.70),.25,.195),((1.76,1.94),(1.46,1.53),.265,.178),((1.94,1.835),(1.76,1.50),.28,.145),((2.10,1.795),(2.03,1.54),.285,.115),((2.24,1.80),(2.18,1.59),.287,.098),((2.365,1.83),(2.255,1.625),.287,.105),((2.455,1.735),(2.285,1.58),.285,.112),((2.475,1.60),(2.315,1.51),.281,.098),((2.475,1.45),(2.345,1.42),.276,.066),((2.500,1.23),(2.385,1.215),.270,.056),((2.555,1.085),(2.365,1.075),.265,.080),((2.555,1.005),(2.395,.97),.262,.066),((2.585,.985),(2.355,.93),.260,.100),((2.590,.700),(2.330,.835),.258,.122)],
 HR=[((-.72,2.68),(-1.38,2.70),-.22,.20),((-.58,2.30),(-1.59,2.34),-.27,.255),((-.60,2.08),(-1.60,2.10),-.29,.25),((-.68,1.84),(-1.56,1.86),-.31,.232),((-.88,1.60),(-1.51,1.62),-.31,.178),((-1.07,1.40),(-1.455,1.44),-.29,.126),((-1.16,1.26),(-1.44,1.28),-.276,.094),((-1.165,1.13),(-1.455,1.20),-.266,.092),((-1.095,1.00),(-1.35,1.02),-.266,.085),((-1.00,.87),(-1.20,.83),-.270,.062),((-.86,.69),(-1.02,.61),-.275,.055),((-.70,.53),(-.915,.445),-.280,.080),((-.665,.42),(-.850,.345),-.285,.065),((-.600,.37),(-.885,.28),-.290,.100),((-.580,-.01),(-.850,.19),-.295,.122)],
 HL=[((-.72,2.68),(-1.38,2.70),.22,.20),((-.58,2.30),(-1.60,2.34),.27,.255),((-.60,2.08),(-1.63,2.10),.29,.25),((-.68,1.84),(-1.65,1.86),.31,.232),((-.93,1.60),(-1.70,1.62),.31,.178),((-1.24,1.39),(-1.72,1.46),.295,.126),((-1.43,1.235),(-1.77,1.30),.280,.094),((-1.495,1.10),(-1.835,1.195),.270,.092),((-1.55,.96),(-1.80,.99),.265,.085),((-1.665,.80),(-1.835,.78),.260,.062),((-1.78,.55),(-1.93,.53),.255,.055),((-1.86,.37),(-2.085,.31),.250,.080),((-1.80,.27),(-2.02,.20),.250,.065),((-1.755,.195),(-2.05,.15),.250,.100),((-1.655,0),(-2.01,0),.250,.124)])
BAR=[(1.86,2.30,1.76,.15),(1.78,2.55,1.64,.32),(1.58,2.80,1.57,.42),(1.25,2.93,1.55,.465),(.90,2.99,1.56,.49),(.50,2.92,1.60,.52),(.10,2.88,1.65,.545),(-.30,2.94,1.72,.555),(-.65,3.05,1.84,.55),(-1.0,3.09,1.92,.53),(-1.25,3.04,1.96,.49),(-1.43,2.92,2.0,.41),(-1.58,2.72,2.06,.30),(-1.665,2.48,2.14,.14)]
NECK=[((2.55,3.20),(2.20,2.92),.125),((2.35,3.35),(2.00,2.86),.145),((2.05,3.44),(1.87,2.72),.172),((1.72,3.40),(1.84,2.52),.212),((1.42,3.25),(1.86,2.25),.268),((1.15,3.12),(1.86,2.02),.33),((.95,2.90),(1.72,1.85),.36),((.95,2.70),(1.45,2.0),.22)]
HEAD=[((2.66,3.25),(2.44,3.10),.10),((2.785,3.13),(2.28,2.97),.160),((2.825,2.99),(2.07,2.82),.190),((2.765,2.83),(2.03,2.62),.186),((2.62,2.64),(2.09,2.455),.150),((2.475,2.47),(2.155,2.36),.120),((2.39,2.34),(2.17,2.275),.112),((2.335,2.215),(2.165,2.175),.108),((2.285,2.105),(2.18,2.11),.075),((2.255,2.065),(2.20,2.07),.040)]
TAIL=[(0,2.80,-1.33),(.0,2.94,-1.50),(.02,2.98,-1.76),(.06,2.85,-2.05),(.11,2.60,-2.33),(.18,2.29,-2.59),(.25,1.98,-2.85),(.31,1.72,-3.08)];TR=[.10,.15,.19,.225,.225,.18,.115,.04]
FAST=0
HW=1.12   # breadth of the skull against its sections
def body(cell):
    c=Clay((-.80,-.03,-3.36),(.80,3.78,2.95),cell,.05);k=.10
    lens(c,[half((z,t),(z,b),w,(0,.44,.86,1.,.92,.62,0),(0,.035,.19,.45,.74,.94,1.)) for z,t,b,w in BAR],0,10,9)
    lens(c,[half(a,b,w,(0,.30,.68,.95,1.,.72,0),(0,.02,.18,.42,.70,.93,1.)) for a,b,w in NECK],.14,10,9)
    for q in('FL','FR','HL','HR'):limb(c,ST[q],k)
    if FAST:print('mass',flush=True)
    # the great muscles: shoulder blade, point of the shoulder, triceps, breast, thigh, stifle, haunch
    for g in(1,-1):
        E=lambda p,r,k,y=(0,0,0),**o:c.ell((g*p[0],p[1],p[2]),r,k,(g*y[0],y[1],g*y[2]),**o)
        E((.36,2.50,1.22),(.12,.44,.20),.12,(0,24,6));E((.40,2.02,.98),(.12,.22,.26),.12,(0,-20,0));E((.27,2.12,1.62),(.17,.22,.17),.09);E((.145,1.88,1.66),(.15,.19,.19),.05);E((.37,2.02,1.42),(.10,.17,.13),.07)
        E((.40,2.42,-1.10),(.13,.36,.34),.14);E((.42,2.12,-.72),(.12,.26,.20),.10,(0,-12,0));E((.30,2.82,-1.06),(.17,.13,.34),.12)
    # hollows between them
    for P,w,d in(([(.30,2.86,.94),(.46,2.55,.90),(.49,2.24,.80),(.45,1.96,.72)],.13,.020),([(.40,2.66,1.52),(.42,2.36,1.46),(.38,2.12,1.50)],.10,.018),([(.44,2.22,1.18),(.45,2.04,1.24),(.42,1.86,1.32)],.09,.016),([(0,2.30,1.86),(0,2.02,1.88),(0,1.78,1.84),(0,1.62,1.70)],.07,.040),
        ([(.28,2.95,-.62),(.50,2.55,-.52),(.53,2.15,-.46),(.44,1.84,-.52)],.16,.022),([(.20,2.96,-1.20),(.42,2.60,-1.34),(.50,2.20,-1.38),(.44,1.86,-1.38)],.11,.022),([(.52,2.10,-.98),(.52,1.86,-1.10),(.42,1.62,-1.22)],.10,.018),([(0,3.10,-.60),(0,3.12,-1.0),(0,2.98,-1.36)],.08,.014),([(0,2.7,-1.66),(0,2.4,-1.68),(0,2.1,-1.62)],.10,.030)):c.score(P,w*1.7,d*.62,w*.9,mir=True)
    # neck: jugular groove, long muscle, folds where the head is drawn in
    for P,w,d in(([(.13,2.74,2.02),(.20,2.52,1.86),(.27,2.24,1.74)],.07,.022),([(.15,3.18,2.10),(.23,2.86,1.72),(.33,2.58,1.42)],.11,.016)):c.score(P,w,d,w*.45,mir=True)
    for i,z in enumerate((1.98,1.90,1.82)):c.score([(.05,2.72-.11*i,z-.06),(.15,2.80-.09*i,z-.02),(.17,2.96-.08*i,z-.02)],.05,.014,.02,mir=True)
    for q in ST:legs(c,q)
    c.crisp(1.1,.06,.014);return c
def legs(c,q):
    """bones, sinews and veins of one leg; hoof cut sharp at the coronet"""
    L=ST[q];g=1 if q[1]=='L' else -1;F=q[0]=='F';P=lambda j,a,s,out=1.:(L[j][2]+s*math.sin(a)*L[j][3]*out,(L[j][0][1]+L[j][1][1])/2+(L[j][0][1]-L[j][1][1])/2*math.cos(a)*out,(L[j][0][0]+L[j][1][0])/2+(L[j][0][0]-L[j][1][0])/2*math.cos(a)*out)
    kn=6;ca=8                                         # row of the knee or hock, first row of the cannon
    for s in(1,-1):
        c.score([P(ca,1.95,s,1.02),P(ca+1,1.95,s,1.04),P(ca+2 if F else ca+2,1.9,s,1.02)],.030,.013,.012)      # between bone and sinew
        c.score([P(ca,2.45,s,1.02),P(ca+1,2.45,s,1.04)],.018,.006,.008)
        if F:
            for a,w,d in((1.15,.05,.014),(2.0,.055,.016)):c.score([P(3,a,s,1.02),P(4,a,s,1.03),P(5,a+.08,s,1.03)],w,d,.022)
            c.score([P(5,.7,s,1.02),P(6,.9,s,1.03),P(7,.75,s,1.02)],.035,.010,.014);c.ell(P(6,1.5,s,.80),(.036,.055,.050),.03)
        else:
            c.score([P(4,1.9,s,1.02),P(5,2.0,s,1.03),P(6,2.2,s,1.03)],.055,.018,.022);c.score([P(4,.9,s,1.02),P(5,1.0,s,1.03)],.05,.012,.022)
            c.ell(P(7,1.35,s,.78),(.036,.055,.055),.03);c.score([P(7,1.0,s,1.02),P(8,1.2,s,1.02)],.03,.008,.012)
    n=len(L)
    # coronet: a sharp step down to the hoof
    co=[P(n-2,a,1,1.0) for a in np.linspace(0,6.283,33)];c.tube(co,.012,.014,2);c.score([p_ for p_ in [P(n-2,a,1,1.05) for a in np.linspace(0,6.283,33)]],.014,.006,.002,1);c.tube([P(n-3,a,1,1.0) for a in np.linspace(2.0,4.28,9)],.028,.03,2)
    c.score([P(n-4,2.4,1,1.0),P(n-4,3.14,1,1.0),P(n-4,3.88,1,1.0)],.03,.010,.012)
UF=V(0,-.845,-.534);VF=V(0,-.534,.845);OF=V(0,3.07,2.875)
def p(x,a,b):
    """a point of the head: x to its left, a down the face from the poll, b out of the brow"""
    return OF+V(x,0,0)+UF*a+VF*b
def on(c,F,P,lift=0.,n=1):
    P=np.array(P,float);P=spline(P,n) if n>1 else P
    for _ in range(3):P=P-c.grad(F,P,c.c*2)*np.clip(c.at(F,P)-lift,-.08,.08)[:,None]
    return P
def skull(c):
    B=c.copy();c.F=np.full_like(B,1e3);lens(c,[half(a,b,w*HW,(0,.58,.86,1.,.86,.52,0),(0,.02,.13,.34,.66,.93,1.)) for a,b,w in HEAD],0,10,9);m=dict(mir=True)
    c.ell(p(.115,.50,-.40),(.105,.215,.19),.05,(0,32,0),**m)                                      # round cheek
    c.score([p(.23,.27,-.30),p(.235,.44,-.21),p(.20,.62,-.20),p(.16,.76,-.28)],.07,.026,.03,**m)
    F=c.copy();Q=on(c,F,[p(.20,.36,-.15),p(.185,.50,-.14),p(.15,.66,-.12),p(.12,.80,-.10)],-.004);c.tube(Q,[.022,.030,.022,.010],.03,**m)      # facial crest
    # eye under its bony brow
    e=on(c,F,[p(.21,.30,-.085)],0)[0];c.cut('ell',e+V(.012,0,0),(.050,.060,.062),.03,**m);c.ell(e-V(.030,0,0),(.040,.042,.046),.003,**m)
    R=lambda x,a,b:e+V(x-.020,0,0)+UF*a+VF*b
    c.tube([R(-.022,-.03,.075),R(.012,-.058,.040),R(.022,-.060,-.005),R(.010,-.040,-.055),R(-.010,-.010,-.085)],[.012,.024,.026,.020,.008],.022,**m);c.tube([R(-.016,.005,.062),R(.014,-.030,.030),R(.022,-.032,-.010),R(.010,-.012,-.050)],[.006,.011,.011,.006],.004,**m);c.tube([R(-.012,.018,.055),R(.010,.036,.015),R(.010,.032,-.025),R(.0,.010,-.055)],[.006,.012,.012,.006],.008,**m)
    c.score([R(.0,.060,.06),R(.012,.078,.01),R(.004,.070,-.05)],.022,.008,.01,**m)
    # hollow temples, flat brow, nose bone, veins
    c.cut('ell',p(.185,.13,-.10),(.040,.055,.060),.05,**m);c.score([p(.120,.46,-.02),p(.112,.66,-.03),p(.105,.86,-.03)],.08,.018,.035,**m);F=c.copy()
    for P_,r in(([p(.16,.50,-.10),p(.135,.64,-.075),p(.125,.76,-.055),p(.11,.86,-.035)],.008),([p(.135,.64,-.075),p(.13,.76,-.10),p(.12,.86,-.12)],.006),([p(.20,.40,-.11),p(.17,.46,-.075),p(.13,.52,-.03)],.007)):c.tube(on(c,F,P_,.001,4),np.linspace(r,r*.5,len(spline(np.array(P_),4))),.008,1,**m)
    # nostril, lips, chin
    c.ell(p(.070,1.02,-.060),(.060,.080,.070),.03,**m);n=on(c,c.F,[p(.13,1.03,-.045)],0)[0]-V(.012,0,0);c.cut('ell',n+V(.004,0,0),(.034,.050,.030),.014,(0,-28,0),**m);N=lambda x,a,b:n+V(x,0,0)+UF*a+VF*b
    c.tube([N(-.02,.05,.03),N(-.004,.012,.042),N(.004,-.035,.030),N(.008,-.055,-.004),N(.006,-.035,-.036),N(.004,.010,-.036)],[.007,.012,.014,.014,.011,.005],.010,**m)
    c.ell(p(0,1.08,-.20),(.085,.055,.075),.03);c.cut('tube',on(c,c.F,[p(.03,1.13,-.10),p(.085,1.09,-.12),p(.115,1.02,-.17),p(.125,.95,-.215)],-.004),[.012,.013,.012,.006],.010,**m)
    c.score([p(.13,.90,-.21),p(.125,.96,-.24)],.016,.007,.006,**m)
    # ears pricked, wide leaves with curled edges
    for g in(1,-1):
        a=V(g*.105,3.03,2.525);b=V(g*.150,3.13,2.575);d=V(g*.195,3.25,2.640);e_=V(g*.222,3.36,2.715);ax=V(g*.42,-.22,.88);c.tube([a,b,d,V(g*.212,3.31,2.68),e_],[.050,.074,.062,.036,.006],.02,6,flat=.55,axis=ax);f=ax/np.linalg.norm(ax)*.052;c.cut('tube',[a*.3+b*.7+f,b*.5+d*.5+f*.98,d+f*.80,V(g*.212,3.31,2.68)+f*.45],[.028,.044,.032,.008],.010,6)
    H=c.copy();k=.07;h=np.maximum(k-np.abs(B-H),0)/k;c.F=(np.minimum(B,H)-h*h*k*.25).astype(np.float32)
def march(c,F,p,way,L,lift=0,n=8,wob=0,ph=0,hug=1.):
    """a line that starts on the skin F at p and follows way(p,t) over it"""
    P=[];q=np.array(p,float)
    for j in range(n):
        t=j/(n-1);N=c.grad(F,q[None],c.c*2)[0];d0=float(np.ravel(c.at(F,q[None]))[0])
        if abs(d0)<.3:q=q-N*(d0-lift*math.sin(math.pi*min(1,t*.9+.1)))*hug
        P.append(q.copy());d=np.array(way(q,t),float);d/=np.linalg.norm(d)+1e-9;d=d-N*(d@N)*hug;s=np.cross(N,d);d=d+s*wob*math.sin(ph+t*5.5);d/=np.linalg.norm(d)+1e-9;q=q+d*L/(n-1)
    return P
def strand(c,P,r,k=.004,flat=.6,gn=5,gd=.32,gp=0.,axis=None):
    n=len(P);w=np.interp(np.linspace(0,1,n),[0,.15,.5,.85,1],[.55,.95,1.,.72,.12])*r;axis=(1,0,0) if axis is None or not np.isfinite(axis).all() or np.linalg.norm(axis)<.3 else axis;P=np.nan_to_num(np.array(P,float));c.tube(P,w,k,4,gn=gn,gd=gd,gp=gp,flat=flat,axis=(1,0,0) if axis is None else axis)
def mane(c,seed=3):
    """combed back from the crest in long parallel locks that part from the neck low down"""
    g=np.random.default_rng(seed);B=c.copy();cr=spline(np.array([(0,3.22,2.56),(0,3.37,2.36),(0,3.475,2.06),(0,3.45,1.74),(0,3.32,1.45),(0,3.13,1.18),(0,2.99,.96)]),14);n=len(cr);TG=np.gradient(cr,axis=0);TG/=np.linalg.norm(TG,axis=1,keepdims=True);U=np.linspace(0,1,n)
    c.F=np.full_like(B,1e3)
    for s in(1,-1):
        rows=[]
        for i in range(0,n,5):
            t=U[i];D=np.interp(t,[0,.2,.5,.75,1],[.16,.25,.34,.38,.26]);O=[]
            for q in np.linspace(0,1,10):
                P_=cr[i]+V(s*.10*min(1,q*3),-D*q,-.16*q);d0=float(np.ravel(c.at(B,P_[None]))[0]);N=c.grad(B,P_[None],c.c*2)[0]
                if q>.12:P_=P_-N*np.clip(d0-.034,-.2,.2)
                O.append(P_)
            rows.append(O)
        c.sheet(np.array(rows),np.array([[(.066-.030*q)*(1-.5*(q>.95)) for q in np.linspace(0,1,10)]]*len(rows)),.03)
    M=c.copy();h=np.maximum(.03-np.abs(B-M),0)/.03;c.F=(np.minimum(B,M)-h*h*.03*.25).astype(np.float32);S=c.copy();cs=cr[::4];ts=TG[::4]
    def way(P):
        i=np.concatenate([np.argmin(((a[:,None]-cs[None])**2).sum(2),1) for a in np.array_split(P,len(P)//200000+1)]);d=np.linalg.norm(P-cs[i],axis=1);w=ts[i]+np.stack([np.sign(P[:,0])*.18*np.clip(1-d*6,0,1),-.62*np.clip(1-d*1.6,.25,1),0*d],1);return w
    W=flow(c,way,.20,.40,C=.03,seed=4);on_=lambda P:np.clip((.02-c.at(M,P))/.014,0,1);locks(c,W,on_,.040,.050,.55,.85,2,edge=.22);locks(c,W,on_,.011,.016,.40,1.1,5,edge=.25)
    for s in(1,-1):
        # long locks riding on the mass
        for i in range(46):
            t=(i+g.random())/46*.93;a=cr[int(t*(n-1))]+V(s*(.03+.05*g.random()),-.03-.20*g.random(),0);ph=g.random()*6.28;L=(.55+.45*g.random())*np.interp(t,[0,.3,.7,1],[.8,1.,1.,.6]);a=on(c,S,[a],.010)[0];P=march(c,S,a,lambda q,u:way(q[None])[0]+V(0,-.10*u+.30*max(0,u-.75)*math.sin(ph),0),L,.016+.022*g.random(),11,.24,ph);strand(c,P,.034+.030*g.random(),.004,.52,6,.34,ph,axis=c.grad(S,np.array(P[4])[None],.02)[0])
        # ends that leave the neck: over the shoulder, back to the saddle, and the curl beside the strap
        for a,r,m_ in(([(.18,3.06,1.60),(.29,2.90,1.42),(.335,2.79,1.30),(.365,2.70,1.31),(.38,2.645,1.42),(.385,2.64,1.54),(.38,2.68,1.60)],.036,3),([(.20,3.05,1.50),(.31,2.87,1.27),(.36,2.73,1.17),(.385,2.63,1.21),(.40,2.59,1.34),(.40,2.585,1.44)],.032,3),([(.17,3.08,1.34),(.29,2.92,1.12),(.35,2.77,1.00),(.39,2.65,.95)],.032,3),([(.13,3.08,1.24),(.23,2.97,1.04),(.29,2.90,.86),(.33,2.83,.73)],.034,3),([(.09,3.10,1.16),(.16,3.02,.96),(.21,2.97,.79)],.032,2),([(.16,3.30,1.62),(.22,3.24,1.40),(.225,3.23,1.25),(.21,3.27,1.14)],.034,3),([(.19,3.20,1.56),(.255,3.09,1.32),(.27,3.05,1.17),(.27,3.06,1.06)],.032,3),([(.21,3.16,1.86),(.27,3.02,1.66),(.29,2.94,1.52),(.29,2.91,1.42)],.030,3)):
            P=on(c,S,[(s*x,y,z) for x,y,z in a],.018)
            for j in range(m_):e=V(0,.024*(j-1),.020*(j-1));strand(c,[q_+e*(1+.9*(k_==len(P)-1)) for k_,q_ in enumerate(P)],r*(1-.2*abs(j-1)),.004,.62,5,.36,j*2.)
    # forelock: parted on the poll, laid over the brow and back under the ears
    for s in(1,-1):
        for i in range(15):
            e=i/14;j=g.normal()*.012;P=on(c,S,[(s*(.006+.030*e),3.26-.035*e,2.60-.03*e),(s*(.035+.035*e),3.17-.03*e,2.76-.05*e),(s*(.10+.03*e),3.055+.02*e+j,2.80-.05*e),(s*(.175+.015*e),2.965+.055*e+j,2.72-.05*e),(s*.21,2.93+.075*e+j,2.60-.06*e),(s*.215,2.95+.085*e+j,2.48-.06*e)],.014+.010*g.random());strand(c,P,.020+.008*g.random(),.004,.62,5,.36,i*1.3)
def tail(c,seed=8):
    g=np.random.default_rng(seed);B=c.copy();c.F=np.full_like(B,1e3);T=np.array(TAIL,float);c.tube(T,np.array(TR)*.80,.02,8);Q=spline(T,14);n=len(Q);D=np.gradient(Q,axis=0);D/=np.linalg.norm(D,axis=1,keepdims=True);R=np.interp(np.linspace(0,1,n),np.linspace(0,1,len(T)),TR)
    for lay,(cnt,r0,out) in enumerate(((26,.060,.72),(44,.044,.86),(54,.028,.98))):
        for i in range(cnt):
            a=g.random()*6.283;t0=g.random()**1.2*.62;L=.34+.22*g.random();ph=g.random()*6.28;P=[]
            for j in range(9):
                t=min(1.04,t0+L*j/8);k=min(n-1,int(t*(n-1)));d=D[k];e1=V(1,0,0)-d*d[0];e1/=np.linalg.norm(e1);e2=np.cross(d,e1);b=a+.35*math.sin(ph+j*.7);w=out*(1+.10*math.sin(j*.9+ph))*(1-.10*(j==8));P.append(Q[k]+(e1*math.cos(b)*.80+e2*math.sin(b))*R[k]*w+d*max(0,t-1)*.8)
            strand(c,P,r0*(.8+.45*g.random())*(.75+.5*min(1,R[min(n-1,int(t0*n))]/.2)),.006,.62,5,.36,ph,axis=e1*math.cos(a)+e2*math.sin(a))
    # ragged end
    for i in range(12):
        a=g.random()*6.283;p=Q[-14]+V(.05*math.cos(a),.05*math.sin(a),.03*math.sin(a));strand(c,[p,p+V(.03,-.12,-.06)+g.normal(size=3)*.02,p+V(.05,-.28,-.10)+g.normal(size=3)*.04,p+V(.06,-.42-.10*g.random(),-.10)+g.normal(size=3)*.05],.026,.004,.7,4,.3,a)
    T_=c.F;k=.03;h=np.maximum(k-np.abs(B-T_),0)/k;c.F=(np.minimum(B,T_)-h*h*k*.25).astype(np.float32)

def band(c,F,P,w,t=.012,n=6,k=.002,up=None):
    """a strap laid on the skin F along P: w wide, t thick"""
    Q=spline(np.array(P,float),n);Q=Q-c.grad(F,Q,c.c*2)*np.clip(c.at(F,Q),-.12,.12)[:,None];N=c.grad(F,Q,c.c*2);D=np.gradient(Q,axis=0);S=np.cross(N,D);S/=np.linalg.norm(S,axis=1,keepdims=True)+1e-9;w=np.broadcast_to(np.interp(np.linspace(0,1,len(Q)),np.linspace(0,1,len(np.atleast_1d(w))),np.atleast_1d(w)),len(Q));G=[]
    for q in np.linspace(-.5,.5,7):
        X=Q+S*(w*q)[:,None]
        for _ in range(2):X=X-c.grad(F,X,c.c*2)*np.clip(c.at(F,X)-t*.5,-.05,.05)[:,None]
        G.append(X)
    G=np.array(G).transpose(1,0,2);c.sheet(G,t,k);return Q,G,N
def rivets(c,F,P,step,r):
    Q=spline(np.array(P,float),10);d=np.r_[0,np.cumsum(np.linalg.norm(np.diff(Q,axis=0),axis=1))]
    for u in np.arange(step/2,d[-1],step):q=np.array([np.interp(u,d,Q[:,i]) for i in range(3)]);q=q-c.grad(F,q[None],c.c*2)[0]*float(np.ravel(c.at(F,q[None]))[0]);c.ell(q,(r,)*3,.002)
def chain(c,P,r=.022,w=.008,n=None):
    Q=spline(np.array(P,float),12);d=np.r_[0,np.cumsum(np.linalg.norm(np.diff(Q,axis=0),axis=1))];n=n or int(d[-1]/(r*1.75))
    for i in range(n):
        u=(i+.5)/n*d[-1];q=np.array([np.interp(u,d,Q[:,j]) for j in range(3)]);t=np.array([np.interp(min(d[-1],u+.01),d,Q[:,j]) for j in range(3)])-np.array([np.interp(max(0,u-.01),d,Q[:,j]) for j in range(3)]);t/=np.linalg.norm(t);a=np.cross(t,V(1,.2,.1));a/=np.linalg.norm(a);b=np.cross(t,a);e=a if i%2 else b
        c.tube([q+t*r*1.15*math.cos(x)+e*r*.62*math.sin(x) for x in np.linspace(0,6.283,11)],w,.002,2)
def castx(c,F,y,z,g,x1=.79):
    xs=np.linspace(x1,.02,120);q=np.stack([g*xs,np.full(120,y),np.full(120,z)],1);h=np.flatnonzero(np.ravel(c.at(F,q))<0);return V(g*xs[h[0]] if len(h) else g*.02,y,z)
def edge(P,z,y):
    """distance to the inside of a closed outline in the plane of the horse's side"""
    d=np.full(len(z),1e3);ins=np.zeros(len(z),bool);n=len(P)
    for i in range(n):
        a=np.array(P[i]);b=np.array(P[(i+1)%n]);e=b-a;L=e@e+1e-12;u=np.clip(((z-a[0])*e[0]+(y-a[1])*e[1])/L,0,1);d=np.minimum(d,np.hypot(z-a[0]-u*e[0],y-a[1]-u*e[1]));k=(a[1]>y)!=(b[1]>y);ins^=k&(z<(b[0]-a[0])*(y-a[1])/(b[1]-a[1]+1e-12)+a[0])
    return np.where(ins,d,-d)
CLOTH=[(-.34,3.35),(-.40,3.02),(-.50,2.78),(-.575,2.50),(-.60,2.17),(-.20,2.16),(.30,2.17),(.70,2.16),(1.01,2.17),(1.00,2.50),(.97,2.80),(.90,3.00),(.72,3.35)]
def saddle(c):
    """cloth, tree and seat, all following the back"""
    F=c.copy();I=np.argwhere(np.abs(F)<.10);p=I*c.c+c.lo;d=edge(CLOTH,p[:,2],p[:,1]);th=.022+.008*np.exp(-((d-.012)/.008)**2)+.006*np.exp(-((d-.085)/.006)**2)
    # soft drag of the cloth between seat and hem
    th=th+.008*np.sin(p[:,2]*9+p[:,1]*4)*np.clip((d-.10)*8,0,1)*np.clip((3.0-p[:,1])*2,0,1);G=np.full_like(F,1e3);G[I[:,0],I[:,1],I[:,2]]=np.maximum(F[I[:,0],I[:,1],I[:,2]]-th,-d);c.F=np.minimum(F,G).astype(np.float32);T=c.copy()
    P=np.array(CLOTH)[1:12];L=np.r_[0,np.cumsum(np.linalg.norm(np.diff(P,axis=0),axis=1))];ce=np.array([.2,2.7])
    for u in np.arange(.05,L[-1],.115):
        q=np.array([np.interp(u,L,P[:,0]),np.interp(u,L,P[:,1])]);k=min(len(P)-2,int(np.searchsorted(L,u)-1));e=P[k+1]-P[k];e/=np.linalg.norm(e);n=np.array([-e[1],e[0]]);n=n if n@(ce-q)>0 else -n;q=q+n*.049
        for g in(1,-1):c.ell(castx(c,T,q[1],q[0],g),(.0145,)*3,.002)
    n0=c.F.copy();c.F=np.full_like(n0,1e3);c.ell((0,2.90,.16),(.37,.17,.58),.02);c.tube([(-.30,2.88,.66),(-.16,3.03,.63),(0,3.07,.62),(.16,3.03,.63),(.30,2.88,.66)],[.05,.065,.07,.065,.05],.04,4);c.tube([(-.36,2.88,-.36),(-.20,3.06,-.36),(0,3.12,-.36),(.20,3.06,-.36),(.36,2.88,-.36)],[.04,.055,.06,.055,.04],.04,4);c.F=smin_(c.F,n0,.015)
    # saddle bow: a broad curved flap before the thigh, studded along both edges
    for g in(1,-1):
        Q=spline(np.array([(.12,3.12,.62),(.33,3.06,.72),(.485,2.84,.84),(.545,2.60,.905),(.56,2.42,.93),(.56,2.30,.935)]),6)*[g,1,1];D=np.gradient(Q,axis=0);O=np.stack([Q[:,0]-0,(Q[:,1]-2.55)*.55,(Q[:,2]-.2)*.15],1);W=np.cross(D,O);W/=np.linalg.norm(W,axis=1,keepdims=True);N=np.cross(W,D);N/=np.linalg.norm(N,axis=1,keepdims=True);N*=np.sign((N*O).sum(1))[:,None];w=np.interp(np.linspace(0,1,len(Q)),[0,.3,.7,1],[.10,.15,.15,.085])[:,None];S=np.stack([Q+W*w*v-N*.05*(2*v)**2*.5 for v in np.linspace(-.5,.5,7)],1);c.sheet(S,.020,.004)
        for k in(0,-1):
            c.tube(S[:,k],.014,.004,1);l=S[:,k]*.8+S[:,3]*.2+N*.022
            for j in range(2,len(l)-1,4):c.ell(l[j],(.0135,)*3,.002)
def smin_(A,B,k):h=np.maximum(k-np.abs(A-B),0)/k;return (np.minimum(A,B)-h*h*k*.25).astype(np.float32)
def tack(c):
    saddle(c);F=c.copy()
    for g in(1,-1):
        M=lambda P:[(g*x,y,z) for x,y,z in P]
        # breast strap: broad, studded, down from the saddle and round the breast
        Q,G,N=band(c,F,M([(.36,2.80,.78),(.47,2.64,1.02),(.47,2.50,1.28),(.42,2.40,1.52),(.30,2.32,1.74),(.12,2.27,1.86),(-.01,2.26,1.885)]),(.34,.30,.24,.18,.15,.14,.14),.018)
        T=c.copy();rivets(c,T,G[2:-1:1,6],.135,.013);rivets(c,T,G[2:-1:1,0],.135,.013)
        for e in(0,6):c.tube(G[1:-1,e],.009,.003,1)
        # strap and chain over the shoulder
        Q,G,N=band(c,T,M([(.30,2.86,1.44),(.36,2.68,1.50),(.38,2.54,1.545)]),.060,.016);chain(c,M([(.40,2.52,1.555),(.40,2.36,1.60),(.35,2.16,1.70),(.29,2.03,1.80),(.23,2.00,1.92),(.19,2.06,2.05),(.17,2.20,2.14)]),.026,.0095)
        # bridle: cheek strap with its buckle, rosette, brow band and throat strap
        h=lambda x,a_,b_:p(g*x,a_,b_)
        Q,G,N=band(c,F,[h(.21,.08,-.18),h(.225,.28,-.20),h(.225,.48,-.175),h(.19,.70,-.19),h(.15,.94,-.215)],.050,.018);T=c.copy();rivets(c,T,G[1:-1,3],.085,.010)
        for j in(len(G)*2//5,):q=G[j];c.tube([q[0]+N[j]*.012,q[6]+N[j]*.012,G[j+5][6]+N[j]*.012,G[j+5][0]+N[j]*.012,q[0]+N[j]*.012],.009,.002,1)
        band(c,F,[h(.21,.08,-.18),h(.20,.09,-.09),h(.13,.08,-.01),h(.03,.06,.02),h(-.02,.06,.02)],.046,.016);band(c,F,[h(.21,.10,-.20),h(.235,.30,-.34),h(.20,.48,-.47),h(.12,.60,-.56),h(.0,.62,-.58)],.036,.016)
        q=on(c,F,[h(.21,.075,-.18)],.014)[0];c.ell(q,(.022,.046,.046),.004).ell(q+V(g*.016,0,0),(.014,.022,.022),.003)
        for x in np.linspace(0,6.283,7)[:-1]:c.ell(q+V(g*.010,.034*math.sin(x),.034*math.cos(x)),(.012,)*3,.002)
        # curb bit: long curved cheek, boss and lip chain
        b=on(c,F,[h(.13,1.0,-.225)],.010)[0];c.wire([b+V(0,.09,.02),b,b+V(g*.02,-.12,-.11),b+V(g*.02,-.23,-.15),b+V(g*.02,-.31,-.08),b+V(g*.02,-.335,-.02)],.017,4,6);c.ell(b+V(g*.008,0,0),(.020,.040,.040),.003)
    chain(c,[(.15,2.0,2.08),(.10,1.94,2.09),(0,1.91,2.10),(-.10,1.94,2.09),(-.15,2.0,2.08)],.024,.009)

def fig(tris=18000,cell=.0095):
    c=body(cell)
    for f in(skull,mane,tack,tail):f(c);print(f.__name__,flush=True)
    np.save('/tmp/s/out/w/horseF.npy',c.F);c.floor(0);return c.mesh(tris,.45,focus=[((0,2.75,2.45),.55,1.35)])
if __name__=='__main__':
    import time;t=time.time();save('lionhorse',fig(cell=float(sys.argv[2]) if len(sys.argv)>2 else .0095),sys.argv[1],.022);print(round(time.time()-t),'s')
