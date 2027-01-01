"""Royal Marines memorial, the Mall (Adrian Jones, 1903): a marine on guard, bayonet forward, over a wounded comrade who sits against the rock.
Every place is in the memorial's own axes, measured through the solved cameras of six photographs: x to the right of the badge side, y up from the block, z toward the viewer of that side.
python3 tools/sculpt/marines.py <cell> guard|rest view|save"""
import sys,time
from dress import *
from body import _joint,base,shaped,pose
from see import *
B0=3.24
C={n:Cam('out/w/bm.json',n,at=(0,0,B0)) for n in(357,358,359,360,361,365)}
G=lambda x,z,h:V(x,h-B0,z)              # a measured place: right, forward, height above the pavement
nrm=lambda a:np.asarray(a,float)/np.linalg.norm(a)
OUT=HERE+'/out/w/'
SG=1.335
MG=dict(more={'chin-height-incr':.1,'head-age-incr':.15,'cheek-bones-incr':.6,'nose-hump-incr':.3,'measure-shoulder-dist-incr':.2})
GG={'hip':G(0.032,-0.059,4.991),'lowerleg01.L':G(-.075,.25,4.49),'foot.L':G(-.165,.335,3.925),'lowerleg01.R':G(.03,-.25,4.45),'foot.R':G(-.12,-.30,3.86),
 'lowerarm01.R':G(-.19,-.56,5.13),'wrist.R':G(-.285,-.475,4.83),'lowerarm01.L':G(.11,.31,5.33),'wrist.L':G(-.212,.322,5.066)}
PG={'root':(-56.2,-3.9,4.3),'spine':(4.2,1.8,7.7),'neck':(30.5,-1.1,0.6),'head':(43.0,-1.8,0.6),'clavicle.R':(-0.528,-0.342,-0.777),'clavicle.L':(0.539,0.136,0.831),'foot.L':(-.30,-.16,.92),'foot.R':(-.85,-.12,.35),'hand.R':(-.05,-.92,.35,0),'hand.L':(-1,-.03,.03,0),'curl.R':[35,60,64,66,68],'curl.L':[24,55,58,60,62]}
GR={'hip':G(0.322,0.124,4.112),'lowerleg01.R':G(-.02,.575,4.10),'foot.R':G(-.285,.835,3.53),'lowerleg01.L':G(.405,.67,4.21),'foot.L':G(.16,.60,3.83),
 'lowerarm01.R':G(.18,.05,4.71),'wrist.R':G(.485,.325,4.465),'lowerarm01.L':G(.61,-.40,4.27),'wrist.L':G(.66,-.29,3.98)}
PR={'root':(-19.8,37.8,-2.6),'spine':(-0.1,-1.4,1.9),'neck':(16.0,-12.8,-1.8),'head':(6.4,-23.2,-0.3),'clavicle.R':(-0.223,0.918,0.328),'clavicle.L':(0.625,-0.302,-0.72),'foot.R':(-.1,-.35,1),'foot.L':(-.75,-.15,-.1),'hand.R':(.22,-.95,-.05,0),'hand.L':(.1,-.6,-.5,0),'curl.R':[35,60,64,66,68],'curl.L':[20,25,25,25,25]}
MR=dict(more={'measure-lowerleg-height-decr':.7,'cheek-bones-incr':.5,'measure-shoulder-dist-incr':.2})
NM={'arm':('upperarm01.','lowerarm01.'),'fore':('lowerarm01.','wrist.'),'thigh':('upperleg01.','lowerleg01.'),'shin':('lowerleg01.','foot.')}
def solve(P,J,sc,sh,grip,it=4):
    """turn the limbs until knees, ankles, elbows and wrists lie where the photographs have them; then roll the hands so that the knuckles line up with what they hold"""
    P=dict(P);v=shaped(**sh);v=(v-[0,v[base()[1]].reshape(-1,3)[:,1].min(),0])*sc;off=V(0,0,0)
    for k in range(it):
        for sd in'LR':
            for a,b in(('arm','fore'),('thigh','shin')):      # the end of the limb exactly where it was measured, its elbow or knee as near as the lengths let it
                _,j,_,_=pose(v,P);off=J['hip']-(j['upperleg01.L']+j['upperleg01.R'])/2;S,E,W=[j[q+sd]+off for q in(NM[a][0],NM[b][0],NM[b][1])];la=np.linalg.norm(E-S);lb=np.linalg.norm(W-E);W=J[NM[b][1]+sd];g=J[NM[a][1]+sd];d=np.linalg.norm(W-S);n=(W-S)/d;d=min(d,(la+lb)*.998);x=(la*la-lb*lb+d*d)/2/d;q=g-S-n*((g-S)@n);E=S+n*x+nrm(q)*max(la*la-x*x,0)**.5;P[a+'.'+sd]=tuple(nrm(E-S));P[b+'.'+sd]=tuple(nrm(W-E))
    for sd,want in grip.items():
        k='hand.'+sd;best=None
        for t in range(-180,180,12):
            P[k]=tuple(P[k][:3])+(t,);_,q,_,_=pose(v,P);d=nrm(q['finger2-1.'+sd]-q['finger5-1.'+sd])@nrm(V(*want));best=max(best or(-9,0),(d,t))
        P[k]=tuple(P[k][:3])+(best[1],)
    _,j,_,_=pose(v,P);off=J['hip']-(j['upperleg01.L']+j['upperleg01.R'])/2
    for b,g in J.items():
        if b!='hip':print(b,((j[b]+off-g)*1000).round().astype(int),end=' ')
    print();return P,off,j
class Fig(Man):
    """points are written for the pattern figure; longer or shorter shins lift or lower everything above them"""
    def __init__(m,*a,**k):
        Man.__init__(m,*a,**k);m.dy=m.v[_joint('joint-mouth')].mean(0)[1]-1.6074
    def at(m,bone,p):return Man.at(m,bone,np.asarray(p,float)+V(0,m.dy,0))
def man(c,P,J,sc,sh,grip):
    P,off,_=solve(P,J,sc,sh,grip);m=Fig(c,P,scale=sc,at=tuple(off),**sh);j=m.j
    for k in('upperarm01.L','upperarm01.R','upperleg01.L','upperleg01.R','finger3-1.R','finger3-1.L','toe1-1.L','toe1-1.R','mouth'):print(k,(j[k]+V(0,B0,0)).round(3)[[0,2,1]],end=' ')
    print();return m
BX={'guard':((-.70,.30,-1.06),(.62,3.10,1.24)),'rest':((-.66,-.12,-.98),(1.02,2.00,1.24))}
VW={357:(380,180,900,720),358:(330,60,1000,900),359:(380,60,1230,1100),365:(350,40,1100,900),361:(200,100,1000,840)}
def view(c,tag,n,box=None,st=1.,L=(-.5,.6,.65)):side(c,C[n],box or VW[n],OUT+f'm_{tag}{n}.jpg',st,L)
F9=lambda x,y:(380+x/1.7,60+y/1.7);F8=lambda x,y:(330+x/1.9,60+y/1.9);F7=lambda x,y:(380+x/2.4,180+y/2.4);F5=lambda x,y:(350+x/1.9,40+y/1.9);FH=lambda x,y:(440+.5535*x,70+.5535*y)    # marks on the enlarged crops
def marks(c,n,f,L,ridge=True,k=.006):
    """folds read off one photograph: (points, width, height)"""
    for P,w,d in L:draw(c,C[n],[f(*q) for q in P],w,d,ridge,k)
# ---- rifle
def rifle(c,A,T,D,bay=True,L=1.69):
    """magazine rifle with its wooden fore-end; A heel end of the axis, T a far point on it, D toward the trigger side"""
    A=np.asarray(A,float);a=nrm(np.asarray(T,float)-A);D=np.asarray(D,float);D=nrm(D-a*(D@a));W=np.cross(a,D);p=lambda t,d=0,w=0:A+a*t+D*d+W*w
    t=np.array([0,.06,.16,.26,.34,.42,.50]);top=np.array([-.030,-.034,-.034,-.030,-.022,-.016,-.022]);bot=np.array([.145,.138,.112,.086,.060,.032,.030]);hw=np.array([.026,.029,.028,.026,.025,.023,.027])
    P=np.array([[p(x,u*(b-.018)+(1-u)*(q+.018)) for u in np.linspace(0,1,9)] for x,q,b in zip(t,top,bot)]);c.sheet(np.array([[P[i,j] for j in range(9)] for i in range(7)]),np.repeat(hw[:,None],9,1)*.80,.004);c.sheet(np.array([[p(x,d,w) for w in(-.018,0,.018)] for x,d in((-.006,-.026),(-.007,.05),(-.006,.138))]),.008,.001)
    c.tube([p(.44,.006),p(.52,.010),p(.60,.014),p(.78,.014),p(1.0,.012),p(1.30,.008),p(1.56,.006)],[.026,.030,.034,.034,.031,.027,.024],.004,4,flat=.86,axis=W)
    c.tube([p(.50,-.018),p(.60,-.022),p(.76,-.020)],[.018,.024,.022],.003,4);c.tube([p(.74,-.016),p(1.0,-.012),p(1.69,-.004)],[.018,.017,.0135],.002,4)                                   # bolt way and barrel
    c.ell(p(.655,.072),(.048,.036,.016),.002,(0,0,0),box=.006) if 0 else c.sheet(np.array([[p(x,d+.12*(x-.60)*0) for d in(.030,.062,.094)] for x in(.605,.655,.705)]),.015,.001)                                                     # magazine
    c.tube([p(.50,-.012,.020),p(.50,.010,.055),p(.495,.030,.070)],[.008,.008,.013],.001,3)                                                                                    # bolt knob
    c.wire([p(.455,.028),p(.475,.068),p(.53,.076),p(.585,.060),p(.60,.036)],.0060,4,4);c.tube([p(.525,.03),p(.518,.060)],.005,.001,2)
    c.sheet(np.array([[p(x,d) for d in(-.060,-.030)] for x in(.80,.83,.86)]),np.array([[.005,.006]]*3),.001)                                                                      # back sight
    for x,r in((1.06,.036),(1.44,.032),(1.57,.029)):ring(c,p(x,-.002),a,r,.0065,.0012,.9)
    c.tube([p(1.06,.034),p(1.06,.052)],.005,.001,2);c.tube([p(1.655,-.016),p(1.66,-.034)],.005,.001,2)
    if bay:
        c.tube([p(1.50,-.046),p(1.58,-.050),p(1.685,-.046)],[.017,.014,.018],.002,4,flat=.7,axis=W);c.ell(p(1.50,-.050),(.020,)*3,.002)                                 # hilt under the barrel
        c.tube([p(1.70,-.085),p(1.70,-.03),p(1.70,.040)],[.009,.010,.007],.001,3);ring(c,p(1.70,-.004),a,.018,.006,.001)
        B=np.array([[p(x,d-.030+.0*x) for d in np.linspace(-h,h,7)] for x,h in((1.70,.024),(1.80,.026),(1.93,.026),(2.00,.024),(2.05,.013),(2.085,.002))]);e=np.linspace(-1,1,7);c.sheet(B,np.tile(.0110*(1-.50*np.abs(e)**1.5),(6,1)),.001)
    return p
RA,RT,RD=G(-.242,-.80,4.641),G(-.347,1.113,5.413),V(.05,-1,.3)
FA,FT,FD=G(.393,.532,4.567),G(.888,-.664,3.478),V(-.55,-.15,-.3)
# ---- clothes
def leg(c,m,sd,cut,r,k=.02,n=5):
    """a trouser leg as a loose tube from hip to cut (0 knee, 1 ankle)"""
    h,kn,a=[m.j[b+sd] for b in('upperleg01.','lowerleg01.','foot.')];e=kn*(1-cut)+a*cut;c.tube([h*.75+kn*.25,(h+kn)/2,kn+(h-kn)*.08,kn*(1-cut*.5)+a*cut*.5,e],np.array(r)*m.s,k,n)
def dist(c,F=None):
    """the true distance to the skin, far from it as well as near"""
    from scipy.ndimage import distance_transform_edt as E
    F=c.F if F is None else F;o=F>0;D=(E(o)-E(~o))*c.c;return np.where(np.abs(F)<.02,F,D).astype(np.float32)
def puttee(c,m,sd,up=.30,lo=1.,turns=8):
    """woollen strip wound round the calf: each turn laps the one below"""
    kn=m.j['lowerleg01.'+sd];a=m.j['foot.'+sd];s=m.s;d=a-kn;t=m.j['toe1-1.'+sd]-a;t=nrm(t-d*(t@d)/(d@d));x=np.cross(nrm(d),t);P=[];n=64
    def r(u,b):q=np.interp(u,[.20,.38,.60,.82,1.],[.066,.071,.060,.050,.047])*s;return q*(1+.12*max(0,-math.sin(b))*(1-u)*1.6)
    nv=turns*9+1;M=np.zeros((n,nv,3));
    for i in range(n):
        b=2*math.pi*i/(n-1)
        for j in range(nv):
            u=up+(lo-up)*j/(nv-1);ph=(j/9+.9*math.sin(b-.8)*.35+i/(n-1)*0)%1;q=r(u,b)+.0042*s*(ph**1.5)-.001*s;M[i,j]=kn+d*u-t*.012*s+(x*math.cos(b)+t*math.sin(b))*q
    c.sheet(M,.008*s,.001);c.tube([kn+d*up,kn+d*(up*.5+lo*.5),kn+d*lo],np.array([.058,.056,.044])*s,.006,4)
def boot(c,m,sd,t,heel,lace=True,roll=.35):
    """ankle boot with sole, heel and laces; t the way the toe points"""
    s=m.s;a=m.j['foot.'+sd];kn=m.j['lowerleg01.'+sd];t=nrm(t);up=nrm(nrm(kn-a)*roll+V(0,1,0)*(1-roll));up=nrm(up-t*(up@t));x=np.cross(up,t);o=heel+t*.055*s+up*.018*s;p=lambda u,h,w=0:o+(t*u+up*h+x*w)*s
    c.tube([p(-.045,.052),p(.02,.056),p(.085,.050),p(.150,.043),p(.198,.036),p(.222,.032)],np.array([.042,.048,.053,.053,.042,.024])*s,.014*s,5,flat=.86,axis=up)
    c.tube([p(-.014,.04),p(-.006,.095),a*.5+p(-.006,.12)*.5+(kn-a)*.06,a+(kn-a)*.16],np.array([.050,.047,.048,.050])*s,.016*s,4);c.tube([p(.02,.085),p(.075,.072),p(.12,.058)],np.array([.040,.040,.036])*s,.012*s,4)
    c.tube([p(-.062,.006),p(.02,.006),p(.10,.006),p(.17,.008),p(.212,.011),p(.236,.014)],np.array([.038,.041,.053,.053,.040,.018])*s,.0015,5,flat=.20,axis=up);c.tube([p(-.052,-.008),p(-.004,-.008)],.039*s,.0015,3,flat=.36,axis=up)
    if lace:
        for i in range(5):u=.040+.018*i;h=.110-.0125*i;c.score([p(u-.006,h-.014,-.024),p(u,h,-.010),p(u,h,.010),p(u-.006,h-.014,.024)],.0075*s,.0030*s,.001,4,ridge=True)
def helmet(c,m,o=(0,1.650,.030),tilt=5):
    """the foreign service helmet: cork dome, cloth band, short peak in front and a deep brim running down to the nape"""
    s=m.s;H=lambda p:m.at('head',V(*o)+rot(0,tilt,0)@V(*p));n=97;M=[];
    for i in range(n):
        a=2*math.pi*i/(n-1);f=math.cos(a);x=math.sin(a);b=max(0,-f);g=max(0,f);R=[]
        rx,rz=.099,(.122 if f>0 else .136);r0=1/math.hypot(x/rx,f/rz)
        for h in np.linspace(0,1,11)[:-1]:ph=h*math.pi/2*.97;R.append((r0*math.sin(ph)**.90,.018+.118*math.cos(ph)**.90))
        r1=r0+.006;sm=b**1.3;rb=r0+.008+.042*g**1.6+.004*sm+.014*abs(x)*(1-b);yb=.008-.006*g-.022*abs(x)**2*(1-b)*.8-.165*b**1.22
        for q in np.linspace(0,1,8):R.append((r1+(rb-r1)*(q**(1.5 if f>0 else 1.))+.012*b*math.sin(q*3.14)*.6,.016+(yb-.016)*(q**(1.1 if f>0 else 1.))))
        M.append([H((x*r,y,f*r)) for r,y in R])
    M=np.array(M);c.sheet(M,.0062*s,.001);c.tube(M[:,-1],.0052*s,.001,1);e=M[:,9];c.tube([q+(q-e[:-1].mean(0))*.012 for q in e],.0100*s,.004,1,flat=.5,axis=m.G['head']@V(0,1,0))
    c.tube([q+(q-M[:-1,8].mean(0))*.006 for q in M[:,8]],.0030*s,.003,1)
    for a in(0,1):c.score([M[int(i),6] if 0 else M[int(a*48),j]+(M[int(a*48),j]-H((0,0,0)))*.01 for j in(1,3,5)],.006*s,.0025*s,.002)
    c.ell(H((0,.136,-.002)),(.010*s,.006*s,.010*s),.006);return M
def face(c,m,moust=True,gaunt=1.):
    """planes of the face set harder than the pattern has them: brow over a deep socket, lids, cheekbone, hollow cheek, jaw, lips"""
    H=lambda *p:m.at('head',p);S=m.G['head'];s=m.s;c.ell(H(0,1.575,.120),(.034*s,.022*s,.030*s),.001);c.ell(H(0,1.590,.095),(.046*s,.034*s,.030*s),.001)      # the pattern's mouth is hollow
    for sd in'LR':
        g=1 if sd=='L' else -1;e=m.j['eye.'+sd];E=lambda x,y,z:e+S@V(g*x,y,z)*s
        c.ell(E(0,0,0),(.0148*s,)*3,.0006)
        c.cut('ell',E(-.017,.006,.020),(.007*s,.008*s,.007*s),.010*s)                                                 # inner corner of the socket
        c.tube([E(-.020,.0185,.018),E(-.006,.0235,.0205),E(.012,.0225,.016),E(.026,.011,.002)],np.array([.0048,.0062,.0060,.0036])*s,.007*s,5)                       # brow
        c.tube([E(-.0160,-.001,.0118),E(-.009,.0085,.0142),E(.002,.0110,.0142),E(.011,.0074,.0114),E(.0180,-.002,.0040)],np.array([.0014,.0028,.0030,.0028,.0016])*s,.0006,6)
        c.tube([E(-.0160,-.002,.0118),E(-.006,-.0076,.0132),E(.004,-.0084,.0126),E(.0180,-.003,.0040)],np.array([.0012,.0022,.0023,.0014])*s,.0006,6)
        c.cut('ell',E(.001,.0015,.0172),(.0054*s,.0054*s,.0044*s),.0006)
        c.score([H(g*.016,1.600,.150),H(g*.026,1.586,.143),H(g*.031,1.570,.132)],.010*s,.0024*s*gaunt,.006*s)             # fold from the nostril
        c.score([H(g*.058,1.605,.095),H(g*.049,1.578,.112),H(g*.040,1.556,.118)],.036*s,.0040*s*gaunt,.02*s);c.ell(H(g*.047,1.616,.108),(.016*s,.009*s,.014*s),.012*s)        # hollow, cheekbone
        c.ell(H(g*.043,1.543,.080),(.013*s,.011*s,.024*s),.018*s)
        c.cut('ell',H(g*.0065,1.5885,.165),(.0032*s,.0022*s,.0042*s),.0015*s)                                            # nostril
    c.score([H(-.022,1.5715,.140),H(-.010,1.5745,.158),H(0,1.5735,.160),H(.010,1.5745,.158),H(.022,1.5715,.140)],.0045*s,.0032*s,.0012)
    c.score([H(-.012,1.5585,.152),H(0,1.5570,.155),H(.012,1.5585,.152)],.012*s,.0025*s,.005*s);c.ell(H(0,1.5385,.147),(.016*s,.011*s,.010*s),.010*s)
    if moust:
        for g in(-1,1):
            c.tube([H(g*.0015,1.5835,.1625),H(g*.012,1.5830,.160),H(g*.024,1.5775,.149),H(g*.034,1.5695,.136)],np.array([.0052,.0066,.0056,.0014])*s,.002*s,4)
            for i in range(4):c.score([H(g*(.004+.006*i),1.588,.170),H(g*(.011+.007*i),1.577-.0012*i,.160)],.0032*s,.0015*s,.001)
def strapline(m,P,w,t=.010,n=7,k=.0015,c=None,off=.007,buck=None):
    """a leather strap pulled tight over the coat: bridges the hollows"""
    c=m.c;Q=spline(np.array(P,float),n);T=m.D
    for _ in range(6):
        d=c.at(T,Q);g=c.grad(T,Q,c.c*2);Q=Q+g*np.clip(off-d,-.05,.05)[:,None]*np.where(d<off,1,.55)[:,None];Q[1:-1]=.25*Q[:-2]+.5*Q[1:-1]+.25*Q[2:]
    for _ in range(3):d=c.at(T,Q);g=c.grad(T,Q,c.c*3);Q=Q+g*np.clip(off-d,0,.05)[:,None];Q[1:-1]=.1*Q[:-2]+.8*Q[1:-1]+.1*Q[2:]
    g=gaussian_filter(c.grad(T,Q,c.c*4),(4,0),mode='nearest');g/=np.linalg.norm(g,axis=1,keepdims=True);d=gaussian_filter(np.gradient(Q,axis=0),(2,0),mode='nearest');d/=np.linalg.norm(d,axis=1,keepdims=True);b=np.cross(g,d);b/=np.linalg.norm(b,axis=1,keepdims=True);c.sheet(np.stack([Q+b*w*e for e in np.linspace(-.5,.5,5)],1),t*.55,k)
    for e in(-.44,.44):c.tube(Q+b*w*e+g*t*.5,.0022,.001,1)
    if buck is not None:i=int(buck*(len(Q)-1));q=Q[i]+g[i]*t*.8;u,v_=b[i]*w*.68,d[i]*w*.52;c.wire([q+u+v_,q+u-v_,q-u-v_,q-u+v_,q+u+v_],.0045,1,4);c.tube([q-v_,q+v_],.004,.001,2)
    return Q,g,b
def pouch(c,o,R,h,flap=.5):
    """a leather pouch: R columns right, up, out"""
    k=(c.off.copy(),c.R.copy());c.frame(o,R);b=min(h)*.55;c.ell((0,0,0),h,.004,box=b);c.ell((0,h[1]*(1-flap),h[2]*.22),(h[0]*1.06,h[1]*flap*1.06,h[2]*.98),.0015,box=b);c.tube([(0,h[1]*.05,h[2]*1.25),(0,-h[1]*.45,h[2]*1.20)],[.010,.008],.001,2,flat=.4,axis=(0,0,1));c.ell((0,-h[1]*.35,h[2]*1.35),(.006,)*3,.001);c.frame(*k)
def guard(cell,box=None):
    c=Clay(*(box or BX['guard']),cell,.04);m=man(c,PG,GG,SG,MG,{'R':(-.05,.45,.9),'L':(-.05,.37,.93)});J=m.j;s=m.s;T=lambda *p:m.trunk([p])[0]
    c.F=np.full_like(c.F,1e3);dressed(m,coat=.017,sleeve=.016,breech=.017,boot=.0,shoe=.0,gap=None);c.ell(T(0,1.27,.045),(.150*s,.17*s,.108*s),.06);c.ell(T(0,1.33,-.055),(.165*s,.17*s,.115*s),.06);c.ell(T(.02,1.17,-.05),(.145*s,.13*s,.105*s),.06);c.ell(J['upperarm01.R']+V(-.012,.030,-.01),(.082*s,)*3,.05);c.ell(J['upperarm01.L']+V(.02,-.01,-.02),(.085*s,)*3,.05);m.T=np.clip(c.F,-.05,.05).copy()
    for sd in'LR':      # sleeves full at the elbow
        h,e,w=[J[b+sd] for b in('upperarm01.','lowerarm01.','wrist.')];c.tube([h*.8+e*.2,(h+e)/2,e,(e+w)/2,e*.10+w*.90],np.array([.068,.066,.064,.058,.049])*s,.03,5)
        d=nrm(w-e);ring(c,e*.13+w*.87,d,.049*s,.006*s,.002);ring(c,e*.06+w*.94,d,.047*s,.0075*s,.002)
    c.ell(T(0,.915,.045),(.120*s,.115*s,.088*s),.05);c.ell(T(0,.84,.040),(.075*s,.09*s,.070*s),.06);c.ell(T(0,.95,-.03),(.155*s,.11*s,.11*s),.05)
    leg(c,m,'L',.22,(.108,.098,.084,.084,.080),.04);leg(c,m,'R',.25,(.110,.102,.090,.086,.078),.04)
    for sd,u in(('L',.25),('R',.28)):kn=J['lowerleg01.'+sd];d=J['foot.'+sd]-kn;t=J['toe1-1.'+sd]-J['foot.'+sd];x=np.cross(nrm(d),nrm(t));ce=kn+d*(u-.05);c.tube([ce+(x*math.cos(b)+np.cross(x,nrm(d))*math.sin(b)*1.05)*.072*s+d*.02*math.sin(2*b+1) for b in np.linspace(0,6.283,17)],.017*s,.012,2)
    c.folds(sleeve_folds(m,'L',.009)+sleeve_folds(m,'R',.009)+[(J['lowerleg01.'+sd]+V(0,.02,0),.11,(1,.25,.2),.006) for sd in'LR']+[(T(.06,.90,.08),.12,(.9,-.5,.2),.005),(T(-.06,.90,.08),.12,(.9,.5,.2),.005)],.016,seed=5)
    marks(c,359,F9,[([(590,780),(650,800),(720,830)],.040,.010),([(600,860),(660,850),(720,880),(750,930)],.034,.014),([(640,900),(690,895),(730,920)],.022,.010),([(620,930),(680,940),(745,975)],.030,.010),([(560,700),(600,760),(620,830)],.040,.008),
      ([(390,960),(430,985),(480,980)],.034,.008),([(370,1030),(420,1060),(470,1050)],.034,.011),([(360,1080),(410,1100),(465,1090)],.030,.010),([(365,870),(400,820),(470,790)],.045,.008),([(520,650),(500,740),(470,820)],.040,.009),([(570,640),(610,720),(640,760)],.045,.009),([(380,720),(400,800),(390,900)],.045,.007),([(690,640),(710,720),(720,790)],.040,.008),([(420,690),(440,780),(430,880)],.05,.006),
      ([(310,420),(340,440),(350,480)],.030,.008),([(260,500),(300,520),(340,500)],.030,.008),([(225,560),(262,580),(292,570)],.028,.010),([(205,610),(240,640),(270,640)],.028,.009),([(190,660),(225,690),(262,690)],.026,.007)])
    marks(c,359,F9,[([(552,590),(548,660),(535,730),(530,790)],.016,.010),([(575,640),(600,690),(690,660)],.030,.007),([(500,640),(470,700),(400,720)],.030,.007),([(600,880),(660,872),(715,900)],.016,.009),([(610,945),(660,965),(720,985)],.014,.006),([(370,1045),(420,1078),(465,1070)],.016,.008)],False,.005)
    marks(c,358,F8,[([(600,230),(620,280),(600,330)],.035,.010),([(560,260),(570,310),(545,350)],.030,.008),([(500,300),(510,340),(490,370)],.028,.007),([(660,200),(690,240),(720,240)],.040,.008),([(470,630),(520,620),(560,650)],.03,.012),([(460,660),(510,665),(550,690)],.028,.012),([(470,700),(510,705)],.022,.008),([(540,420),(520,500),(500,590)],.05,.006)])
    # breast: the jumper blouses over the belt, opened at the throat, dragged by the straps
    for g in(1,-1):
        0 and m.line([(g*.030,1.40,.14),(g*.060,1.33,.15),(g*.075,1.24,.15),(g*.060,1.15,.14)],.045,.007,k=.012);m.line([(g*.10,1.36,.11),(g*.13,1.26,.11),(g*.12,1.15,.11)],.040,.007,k=.012);m.line([(g*.045,1.36,.15),(g*.066,1.27,.15),(g*.060,1.17,.14)],.018,.006,ridge=False,k=.006)
        m.line([(g*.05,1.10,.13),(g*.09,1.085,.12),(g*.14,1.09,.06)],.040,.012,k=.012)
    marks(c,359,FH,[([(345,330),(375,400),(420,455),(500,490)],.050,.012),([(440,360),(500,420),(520,475)],.045,.008),([(560,375),(590,430),(590,470)],.045,.009),([(380,455),(430,475),(500,488),(560,480)],.040,.014),([(510,330),(500,400),(520,460)],.040,.008),([(400,335),(440,350),(500,350)],.035,.006),
      ([(225,345),(262,385),(262,430)],.035,.010),([(190,400),(230,430),(235,480)],.035,.008),([(160,470),(205,505),(215,540)],.03,.009)],True,.010)
    marks(c,359,FH,[([(385,370),(420,430),(480,470)],.016,.007),([(570,350),(605,410),(605,460)],.016,.007),([(540,390),(555,440),(545,475)],.014,.006)],False,.006)
    m.line([(.004,1.41,.14),(.002,1.28,.16),(0,1.10,.15)],.024,.006);buttons(m,[(.004,y,.16) for y in(1.36,1.28,1.20)],.008,False);m.T=np.minimum(m.T,np.clip(c.F,-.05,.05))*.5+m.T*.5
    m.T=m.T.astype(np.float32);m.D=dist(c)
    # collar turned down and open
    nu=49;P=np.zeros((nu,6,3))
    for i in range(nu):
        a=.42+(2*math.pi-.84)*i/(nu-1)
        for j in range(6):q=j/5;P[i,j]=m.at('neck01',(math.sin(a)*(.066+.040*q),1.516-.050*q-.02*max(0,math.cos(a)),.004+math.cos(a)*(.068+.044*q)))
    c.sheet(P,.0065*s,.003);c.tube(P[:,-1],.005*s,.001,1)
    # belt, pouches, straps
    a=np.linspace(0,2*math.pi,41);Q,g,b=strapline(m,[T(math.sin(q)*.165,1.045-.01*math.cos(q),math.cos(q)*.13) for q in a],.056*s,.012,3,off=.006)
    def at(x,z,dy=0,out=.02):
        q=T(x,1.045+dy,z);d=c.at(m.D,q);n=c.grad(m.D,q,.03);n=nrm(n*[1,.25,1]);up=V(0,1,0);r=np.cross(up,n);return q-n*(d-out),np.column_stack([nrm(r),np.cross(n,nrm(r)),n])
    o,R=at(0,.14,0,.012);k=(c.off.copy(),c.R.copy());c.frame(o,R);c.ell((0,0,.004),(.034*s,.027*s,.007),.001,box=.006);c.ell((0,0,.010),(.020*s,.020*s,.006),.002);c.frame(*k)
    for x,z,y,h,f in((-.105,.115,-.004,(.062*s,.040*s,.026*s),.62),(.110,.110,-.008,(.050*s,.036*s,.024*s),.5)):o,R=at(x,z,y,.024);pouch(c,o,R@rot(0,0,8 if x<0 else 0),h,f)
    o,R=at(-.165,.03,-.10,.045);pouch(c,o,R,(.050*s,.060*s,.040*s),.35)                                        # bottle at the right hip
    o,R=at(.12,-.12,-.045,.050);pouch(c,o,R@rot(0,0,-8),(.088*s,.066*s,.036*s),.5);o,R=at(-.09,-.14,-.04,.045);pouch(c,o,R,(.074*s,.060*s,.034*s),.5)
    strapline(m,[T(-.060,1.475,.045),T(-.045,1.43,.10),T(.02,1.345,.15),T(.095,1.24,.14),T(.150,1.14,.07),T(.16,1.06,-.02)],.042*s,.010,7,buck=.38);strapline(m,[T(-.085,1.490,.01),T(-.112,1.41,.09),T(-.125,1.25,.12),T(-.130,1.07,.10),T(-.150,.97,.05)],.048*s,.012,7,buck=.62)
    strapline(m,[T(-.10,1.47,0),T(-.02,1.36,-.13),T(.08,1.20,-.13),T(.13,1.07,-.11)],.036*s,.010,7);strapline(m,[T(.09,1.475,0),T(.01,1.36,-.13),T(-.08,1.20,-.13),T(-.12,1.07,-.11)],.036*s,.010,7)
    # scabbard at the left hip
    o,R=at(.165,.045,-.02,.040);f=nrm(V(-.04,-1,-.06));c.sheet(np.array([[o+R[:,0]*w+f*t for w in(-.019*s,0,.019*s)] for t in(-.03,.10,.40)]),.011,.002);c.tube([o+f*.40,o+f*.435],[.018,.010],.002,2);c.sheet(np.array([[o+R[:,0]*w+R[:,2]*.008+f*t for w in(-.026*s,.026*s)] for t in(-.045,.04,.10)]),.008,.002)
    for sd in'LR':puttee(c,m,sd,.24,.97,8)
    boot(c,m,'L',V(-.25,-.19,.95),G(-.185,.305,3.790),roll=.25);boot(c,m,'R',V(-.85,-.05,.35),G(-.07,-.27,3.745))
    hands(c,m,(1,2,7));face(c,m);helmet(c,m);rifle(c,RA,RT,RD);return c,m
def stone(c,blocks,seed=3,amp=1.):
    """rough rock: each block is an ellipsoid-cornered lump with flat faces knocked off it, then broken and grained skin over all. blocks: centre, half sizes, yaw/pitch/roll, roundness, [(plane normal, distance)..]"""
    from scipy.ndimage import gaussian_filter as gf,zoom
    g=np.random.default_rng(seed);n=c.n;X=np.stack(np.meshgrid(*[np.arange(k)*c.c+o for k,o in zip(n,c.lo)],indexing='ij'),0).astype(np.float32)
    def noise(sig,an=(1,1,1)):
        h=sig/2.5;m=[int((k*c.c+.1)/h)+4 for k in n];N=gf(g.standard_normal(m).astype(np.float32),[2.5*a for a in an]);N/=N.std();q=[(np.arange(k)*c.c/h).astype(np.float32) for k in n]      # the same rock whatever the fineness of the clay
        for ax in range(3):i=q[ax].astype(int);t=(q[ax]-i).reshape([-1 if a==ax else 1 for a in range(3)]);t=t*t*(3-2*t);N=np.take(N,i,ax)*(1-t)+np.take(N,i+1,ax)*t
        return N
    wx=[noise(.16) for _ in range(3)];Y=[X[i]+.034*wx[i] for i in range(3)];F=np.full(n,1e3,np.float32)
    for (p,r,ypr,q,cuts) in blocks:
        M=rot(*ypr);d=[Y[i]-p[i] for i in range(3)];l=[sum(M[i,k]*d[i] for i in range(3)) for k in range(3)];a=[np.abs(l[k])/r[k] for k in range(3)];e=(a[0]**q+a[1]**q+a[2]**q)**(1/q);D=(e-1)*min(r)
        for nn,k in cuts:nn=nrm(V(*nn));D=np.maximum(D,sum(l[i]*nn[i] for i in range(3))-k)
        h=np.clip(.5+.5*(F-D)/.018,0,1);F=F*(1-h)+D*h-.018*h*(1-h)
    near=np.abs(F)<.12;N=noise(.095,(1.5,.7,1.5));N=np.round(N*1.2)/1.2;N=gf(N,.010/c.c);S=.0075*N+.0022*np.abs(noise(.026,(1.6,.7,1.6)))+.0008*noise(.010)+.0020*noise(.055,(2.6,.35,2.6))+.0035*noise(.036);return np.where(near,F+amp*S,F).astype(np.float32)
ROCK=[(G(-.03,.02,3.44),(.53,.33,.80),(0,0,0),4.2,[((-.2,1,.02),.305),((.62,.78,.06),.262),((.2,.1,1),.685),((-1,.30,-.3),.50),((-.6,.2,1),.70),((.1,.2,-1),.66),((-.05,.92,-.39),.40)]),                     # ledge under the boots
 (G(.44,-.02,3.60),(.43,.47,.56),(8,0,-6),3.2,[((.55,1,.30),.455),((.2,1,-.1),.50),((1,.25,.5),.43),((.1,.3,1),.45),((1,-.55,.1),.40)]),        # the boulder he sits against
 (G(-.19,-.03,3.92),(.27,.31,.24),(6,0,6),3.0,[((.05,.95,-.30),.136),((.15,1,.10),.165),((-1,.25,.2),.235),((-.3,.35,1),.22)]),                                     # upper step
 (G(.20,-.28,4.00),(.28,.30,.22),(0,0,0),3.,[((0,1,.3),.22),((-.05,.79,-.61),.128)])]
def hairhead(c,m,n=330,seed=5):
    """short hair, parted at his left and brushed across; cut close at the sides"""
    H=lambda *p:m.at('head',p);s=m.s;S=m.G['head'];g=np.random.default_rng(seed);c.ell(H(0,1.720,.018),(.083*s,.080*s,.100*s),.012*s,(0,0,0)) if 0 else None
    for i in range(n*4):
        u=nrm(g.normal(size=3))
        if u[1]<-.75:continue
        p=V(u[0]*.078,1.655+u[1]*.093,.015+u[2]*.100)
        if p[2]>.074 or p[2]>.062 and p[1]<1.712 or p[2]>.060 and p[1]<1.690 or p[2]>.040 and p[1]<1.640 or p[1]<1.600 and p[2]>-.02:continue
        q=c.skin([H(*p)])[0];top=p[1]>1.69;L=(.046 if top else .024)*(.7+.6*g.random());w=V(-.9,0.1,.5) if top and p[0]<.035 else V(.3,-.9,-.2) if p[0]>0 else V(-.3,-.9,-.2);w=w+g.normal(size=3)*.22;P=[];ph=g.random()*6
        for k in range(5):nr=c.grad(m.F,q,.006);q=q-nr*(c.at(m.F,q)-.005*s);d=S@w;d=d-nr*(d@nr);d=nrm(d)+np.cross(nr,d)*.25*math.sin(ph+k);P.append(q+nr*.003*s*math.sin(k/4*3.1));q=q+d*L*s/4
        c.tube(P,np.array([.003,.0056,.0056,.004,.001])*s*(1 if top else .7),.0015,3,gn=3,gd=.28,gp=ph,flat=.7,axis=S@V(0,.7,.3))
def rest(cell,rock=True,box=None):
    c=Clay(*(box or BX['rest']),cell,.04);m=man(c,PR,GR,SG,MR,{'R':(.85,-.1,-.4),'L':(-.5,0,.8)});J=m.j;s=m.s;T=lambda *p:m.trunk([p])[0]
    c.F=np.full_like(c.F,1e3);dressed(m,coat=.013,sleeve=.010,breech=.008,boot=.0,shoe=.0,gap=None);c.ell(T(0,1.27,.045),(.135*s,.15*s,.098*s),.06);c.ell(T(0,1.06,.02),(.145*s,.13*s,.108*s),.06);c.ell(T(0,.915,.040),(.130*s,.105*s,.095*s),.05)
    for sd in'LR':
        h,e,w=[J[b+sd] for b in('upperarm01.','lowerarm01.','wrist.')];c.tube([h*.85+e*.15,(h+e)/2,e,(e+w)/2,e*.08+w*.92],np.array([.060,.059,.057,.053,.046])*s,.03,5);d=nrm(w-e);ring(c,e*.12+w*.88,d,.049*s,.006*s,.002);ring(c,e*.05+w*.95,d,.048*s,.0075*s,.002)
    leg(c,m,'R',.90,(.092,.084,.076,.072,.076),.03);leg(c,m,'L',.90,(.088,.078,.069,.063,.070),.03)
    for sd in'LR':      # turned-up ends of the trousers
        kn=J['lowerleg01.'+sd];a=J['foot.'+sd];d=nrm(a-kn);t=nrm(J['toe1-1.'+sd]-a);x=nrm(np.cross(d,t));f=np.cross(x,d);ce=kn*.11+a*.89
        c.sheet(np.array([[ce+d*q*s+(x*math.cos(b)+f*math.sin(b)*1.06-(f*.012))*(.080+.07*(q+.03)+.006*math.sin(3*b+1))*s-d*.012*s*math.sin(b) for q in(-.055,-.02,.015)] for b in np.linspace(0,2*math.pi,49)]),.0075*s,.003);c.tube([ce+d*.016*s+(x*math.cos(b)+f*math.sin(b)*1.06-f*.012)*(.0835+.006*math.sin(3*b+1))*s-d*.012*s*math.sin(b) for b in np.linspace(0,2*math.pi,33)],.0065*s,.003,1)
    c.folds(sleeve_folds(m,'L',.010)+sleeve_folds(m,'R',.010)+[(J['lowerleg01.'+sd],.13,(1,.3,-.3),.007) for sd in'LR']+[(T(g*.08,1.02,.10),.14,(1,.3*g,0),.008) for g in(1,-1)]+[((J['lowerleg01.'+sd]+J['foot.'+sd])/2,.13,tuple(nrm(J['foot.'+sd]-J['lowerleg01.'+sd])+V(.3,0,0)),.006) for sd in'LR'],.018,seed=9)
    marks(c,358,F8,[([(700,600),(650,700),(610,800),(580,880)],.040,.014),([(740,620),(760,700),(740,780)],.05,.010),([(470,760),(430,850),(330,960)],.045,.008),([(480,765),(560,770),(620,770)],.035,.012),([(440,830),(430,900),(380,960)],.030,.010),([(380,850),(350,900),(290,950)],.05,.008),([(500,870),(450,920),(400,960)],.028,.009),
      ([(800,620),(810,680),(800,730)],.035,.008),([(560,860),(600,900),(640,900)],.025,.008)],True,.010)
    marks(c,358,F8,[([(690,640),(650,740),(620,830)],.016,.008),([(470,790),(450,850),(400,910)],.018,.008),([(500,780),(570,785),(600,800)],.016,.010),([(770,640),(780,720),(765,780)],.018,.008)],False,.006)
    marks(c,357,F7,[([(720,690),(780,700),(850,665)],.035,.010),([(720,720),(790,740),(860,700)],.035,.012),([(850,690),(870,760),(850,830)],.035,.009),([(880,700),(890,790),(880,850)],.030,.008),([(560,545),(610,540),(660,560)],.040,.010),([(570,580),(620,580),(650,600)],.030,.010),([(480,690),(470,780),(450,860)],.030,.008),([(530,700),(520,790),(480,880)],.030,.008)],True,.010)
    marks(c,359,F9,[([(780,1060),(810,1120),(830,1200)],.030,.014),([(850,1130),(855,1180),(850,1230)],.026,.010),([(880,1080),(950,1160),(990,1270)],.045,.009),([(900,1180),(950,1260),(980,1320)],.028,.010)],True,.008);marks(c,359,F9,[([(800,1080),(828,1150),(835,1230)],.018,.012),([(930,1150),(965,1220),(985,1290)],.016,.008)],False,.006)
    for P,w,d in(([(.17,1.38,.05),(.13,1.33,.10),(.075,1.25,.14),(.06,1.16,.15)],.045,.010),([(.175,1.33,.04),(.14,1.25,.09),(.10,1.16,.13)],.040,.010),([(.17,1.24,.02),(.13,1.17,.10),(.07,1.11,.15)],.040,.010),([(-.16,1.36,.05),(-.11,1.28,.12),(-.07,1.16,.15)],.045,.009),([(.15,1.12,.05),(.10,1.085,.12),(.02,1.075,.15)],.036,.011),([(-.15,1.12,.05),(-.10,1.085,.12),(-.02,1.075,.15)],.036,.011)):m.line(P,w,d,k=.012)
    for P in([(.155,1.36,.07),(.10,1.27,.13),(.075,1.17,.15)],[(.155,1.28,.06),(.115,1.19,.12),(.08,1.12,.14)],[(-.13,1.33,.10),(-.09,1.23,.14),(-.06,1.13,.15)]):m.line(P,.016,.007,ridge=False,k=.006)
    m.T=c.F.copy();m.D=dist(c)
    # open throat with a knotted cloth, belt, crossed straps
    nu=49;P=np.zeros((nu,6,3))
    for i in range(nu):
        a=.55+(2*math.pi-1.1)*i/(nu-1)
        for j in range(6):q=j/5;P[i,j]=m.at('neck01',(math.sin(a)*(.066+.040*q),1.512-.050*q-.02*max(0,math.cos(a)),.004+math.cos(a)*(.068+.044*q)))
    c.sheet(P,.0065*s,.003);c.tube(P[:,-1],.005*s,.001,1)
    m.line([(.004,1.41,.14),(.002,1.28,.16),(0,1.10,.15)],.024,.006);buttons(m,[(.004,y,.16) for y in(1.30,1.20,1.12)],.008,False)
    a=np.linspace(0,2*math.pi,41);strapline(m,[T(math.sin(q)*.165,1.03-.01*math.cos(q),math.cos(q)*.14) for q in a],.054*s,.012,3,off=.008)
    strapline(m,[T(.075,1.485,.02),T(.085,1.40,.11),T(.088,1.25,.16),T(.080,1.05,.16)],.032*s,.010,7,buck=.7);strapline(m,[T(-.075,1.485,.02),T(-.085,1.40,.11),T(-.088,1.25,.16),T(-.080,1.05,.16)],.032*s,.010,7);strapline(m,[T(.10,1.47,.02),T(.02,1.34,.15),T(-.08,1.20,.15),T(-.15,1.06,.06)],.034*s,.010,7);strapline(m,[T(-.055,1.475,.045),T(.03,1.40,.13),T(.11,1.31,.13),T(.165,1.23,.05),T(.17,1.18,-.05)],.044*s,.011,7,buck=.45)
    q=T(.085,1.00,.14);d=c.at(m.D,q);n=c.grad(m.D,q,.03);up=nrm(T(.085,1.10,.14)-q);rt=nrm(np.cross(up,n));pouch(c,q-n*(d-.024),np.column_stack([rt,np.cross(n,rt),n]),(.050*s,.040*s,.025*s),.55)
    for g in(1,-1):m.line([(g*.055,1.345,.15),(g*.118,1.335,.12)],.012,.004,ridge=False);m.line([(g*.055,1.345,.15),(g*.055,1.255,.16),(g*.085,1.235,.15),(g*.118,1.25,.12),(g*.118,1.335,.12)],.008,.003,ridge=False)      # breast pockets
    boot(c,m,'R',V(-.02,-.03,1),G(-.285,.795,3.372),roll=.20);boot(c,m,'L',V(-.97,.02,-.14),G(.27,.62,3.765),roll=.15);hands(c,m,(1,2,7));face(c,m,True);hairhead(c,m)
    rifle(c,FA,FT,FD,False,1.69)
    if rock:c.F=np.minimum(c.F,stone(c,ROCK))
    Y=np.arange(c.n[1])*c.c+c.lo[1];c.F=np.where((Y<-.004)[None,:,None]&(c.I_IN if hasattr(c,'I_IN') else inblock(c)),np.maximum(c.F,.01),c.F).astype(np.float32);return c,m
def inblock(c):
    """over the stone block the bronze stops at its top; only past the edges may it hang lower"""
    x=np.abs(np.arange(c.n[0])*c.c+c.lo[0])[:,None,None];z=np.abs(np.arange(c.n[2])*c.c+c.lo[2])[None,None,:];return(x<.62)&(z<.77)&(x+z<1.18)
if __name__=='__main__' and len(sys.argv)>2 and sys.argv[2]=='pose':
    cell=float(sys.argv[1]);c=Clay((-.8,-.1,-1.02),(1.0,3.1,1.30),cell,.04);a=man(c,PG,GG,SG,MG,{'R':(-.05,.45,.9),'L':(-.05,.37,.93)});A=a.F.copy();b=man(c,PR,GR,SG,MR,{'R':(-.4,.75,.6),'L':(-.5,0,.8)});c.F=np.minimum(A,b.F)
    c.tube([G(-.23,-.72,4.52),G(-.30,-.43,4.75),G(-.325,.30,5.06),G(-.40,1.13,5.36)],[.07,.03,.03,.012],.004,3)
    c.tube([G(.37,.55,4.55),G(.49,.30,4.36),G(.876,-.59,3.44)],[.06,.03,.016],.004,3)
    for n in(357,358,359,365):view(c,'p',n,st=1.2)
if __name__=='__main__' and len(sys.argv)>2 and sys.argv[2]=='guard':
    t=time.time();c,m=guard(float(sys.argv[1]));print('built',round(time.time()-t,1))
    if sys.argv[3:]==['save']:f=m.at('head',(0,1.60,.10));save('marines1',c.mesh(15500,.22,focus=(tuple(f),.17,2.4)),HERE+'/mesh',.014)
    for n in(359,358,365,357):view(c,'g',n,st=1.)
    side(c,C[359],(440,70,860,420),OUT+'m_h359.jpg',.45);side(c,C[358],(500,80,760,420),OUT+'m_h358.jpg',.4)
    side(c,C[359],(690,300,830,440),OUT+'m_x1.jpg',.25);side(c,C[359],(450,460,590,600),OUT+'m_x2.jpg',.25);side(c,C[361],(580,300,760,480),OUT+'m_x3.jpg',.32)
if __name__=='__main__' and len(sys.argv)>2 and sys.argv[2]=='rest':
    t=time.time();c,m=rest(float(sys.argv[1]));print('built',round(time.time()-t,1))
    if sys.argv[3:]==['save']:Y=np.arange(c.n[1])*c.c+c.lo[1];c.F=np.maximum(c.F,-(Y-.0015)[None,:,None]).astype(np.float32);f=m.at('head',(0,1.60,.10));save('marines2',c.mesh(16500,.30,focus=(tuple(f),.17,2.4),keep=lambda p:(p[:,1]>.001)|(np.abs(p[:,0])>.62)|(np.abs(p[:,2])>.77)|(np.abs(p[:,0])+np.abs(p[:,2])>1.18)),HERE+'/mesh',.016)
    for n in(359,358,365,357,361):view(c,'r',n,st=1.)
    side(c,C[357],(560,340,840,640),OUT+'m_k357.jpg',.4);side(c,C[358],(560,300,880,620),OUT+'m_k358.jpg',.4)
    side(c,C[358],(370,520,680,720),OUT+'m_b358.jpg',.4);side(c,C[359],(940,820,1160,1000),OUT+'m_b359.jpg',.35);side(c,C[357],(590,380,710,500),OUT+'m_x4.jpg',.2);side(c,C[358],(720,370,840,490),OUT+'m_x5.jpg',.2)
if __name__=='__main__' and len(sys.argv)>2 and sys.argv[2]=='heads':      # only the two heads, fine
    k=float(sys.argv[1]);c,m=guard(k,((-.46,2.18,-.50),(.26,3.06,.30)));side(c,C[359],(560,80,740,260),OUT+'m_a359.jpg',.2);side(c,C[361],(260,110,460,310),OUT+'m_a361.jpg',.22);side(c,C[358],(590,80,720,200),OUT+'m_a358.jpg',.18);f=m.at('head',(0,1.625,.06));turn(c,OUT+'m_t1.jpg',[(a,0) for a in(-10,25,60,-60)],520,f,.26)
    c,m=rest(k,False,((.14,.90,-.52),(.86,1.94,.44)));side(c,C[357],(660,350,790,470),OUT+'m_a357.jpg',.18);side(c,C[358],(740,310,880,440),OUT+'m_c358.jpg',.2);f=m.at('head',(0,1.625,.06));turn(c,OUT+'m_t2.jpg',[(a,10) for a in(-25,10,50,-70)],520,f,.26)
