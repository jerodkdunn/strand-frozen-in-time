"""Earth and Water (Charles Wheeler, Portland stone), the two colossal reclining women beside the north door of the Ministry of Defence.
Only street photographs from Whitehall show them, so what is known is the outline: the trunk rising at the street end with the head turned out over the road, one arm behind as a prop,
the other laid along the lifted knee, daylight under the arm, between thigh and breast and below the knee, and the far foot sliding to the wall end of the block. The faces, hair and dress are not known and are invented:
both are wrapped in one plain classical gown, girdled under the breast, that falls closed over lap, knees and shins to the block
(so the daylight the photographs show under the knee is closed by cloth).
Axes: x to her left, y up from the top of the block, z toward her feet (the building). The second is the mirror of the first with her hair let down."""
import sys
from vicmem import *
from mod_chisel import *
PI2=2*math.pi;W=os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../mesh'))
CELL=float(sys.argv[2]) if len(sys.argv)>2 else .0072;which=sys.argv[1] if len(sys.argv)>1 else 'earth'
FEM=dict(sex='female',age='young',muscle='averagemuscle',more={'universal-female-young-maxmuscle-averageweight':.45,'universal-female-young-averagemuscle-averageweight':-.45})
c=Clay((-.56,-.08,-.62),(.50,1.06,.94),CELL,.03)
P={'fore.R':(.2,.1,1,float(os.environ.get('TW','-80'))),'spine':(-14,2,4),'neck':(-10,0,0),'foot.L':(-.05,-.30,.95),'foot.R':(.80,-.35,.45),'curl.L':(8,24,27,30,32),'curl.R':(10,22,26,28,30),'hand.R':(.25,-.35,.85,0),'hand.L':(.30,-.35,-.85,0)}
R={'R':(V(.060,.585,.150),(-.75,-.50,-.05)),'L':(V(.16,.13,-.375),(.75,.1,-.5)),'fR':(V(-.035,.075,.325),(-.62,.75,.25)),'fL':(V(.115,.09,.345),(.12,1,.20))}
m=place(c,P,(-.02,.84,-.54),(-.42,.22,.82),(-.10,1,-.10),(-.86,-.02,.40),V(.0,.205,-.045),1.05,R,**FEM);J=m.j
print({k:np.round(J[k],2).tolist() for k in('lowerleg01.L','lowerleg01.R','wrist.L','wrist.R','eye.L','foot.L','foot.R','upperarm01.L','upperarm01.R')})
H=lambda *p:m.at('head',p);s=m.s*m.fit[2];T=lambda *p:m.trunk([p])[0];C=c.c;X,Y,Z=(m.I[...,i] for i in range(3))
kL,kR,hL,hR,aL,aR=(J[k] for k in('lowerleg01.L','lowerleg01.R','upperleg01.L','upperleg01.R','foot.L','foot.R'))
def along(a,b):d=b-a;return ((m.I-a.astype(np.float32))@(d/(d@d)).astype(np.float32))
from scipy.ndimage import label as lab_
L=m.L;IN=m.body<0
def one(M):   # large pieces only: stray cells near the elbow belong to no leg
    q,n=lab_(M);b=np.bincount(q.ravel());b[0]=0;return (b>.08*b.sum())[q]
at_=lambda a,b,t:a*(1-t)+b*t
# ---- bare parts: head, neck, arms, hands, feet
c.F=m.pad({k:(0 if k in(1,10) else .004 if k==7 else -.03 if k in(3,4,8) else .012) for k in range(16)});hands(c,m,(7,));face(c,m,.5)
# blank eyes under a cut lid, lips closed: as much as stone at this size will hold
hR_=m.G['head'];eh=float(np.linalg.norm(J['eye.L']-J['eye.R']))/.062;ef=lambda o,x,y,z:o+hR_@V(x*eh,y*eh,z*eh)
c.frame(ef(J['mouth'],0,-.002,.0),hR_);c.ell((0,0,0),(.023*eh,.011*eh,.0115*eh),.003);c.frame()
c.score([ef(J['mouth'],x,0,z) for x,z in((-.022,.006),(-.01,.011),(0,.0125),(.01,.011),(.022,.006))],.0075,.0045,.003,8)
for g,o in((1,J['eye.L']),(-1,J['eye.R'])):
    c.ell(ef(o,0,-.0005,-.0005),(.0135*eh,)*3,.001);c.ell(ef(o,g*-.0125,-.001,-.0005),(.0085*eh,.009*eh,.0095*eh),.003)
    c.tube([ef(o,g*-.0165,.000,.010),ef(o,g*-.006,.0085,.0135),ef(o,g*.007,.0085,.0125),ef(o,g*.0175,.0005,.006)],[.0030*eh,.0038*eh,.0038*eh,.0030*eh],.001,6)
SK=c.F.copy()
# ---- the gown, built up as masses: the trunk bridged from breast to breast, the lap and legs under one cloth
tr=close_field(np.where(one(IN&np.isin(L,(3,4))),-1.,1.),.12,C)
up=(m.I-T(0,1.24,0).astype(np.float32));fr=m.G['spine02']@V(0,0,1)
c.F=np.full_like(SK,1e3);c.frame(T(0,1.235,.050),m.G['spine01']);c.ell((0,-.004,.006),(.134,.092,.100),.02);c.frame();bust=c.F.copy();tr=soft(c,tr,.030);tr=np.where(np.abs(tr)<.10,tr,np.sign(tr)*.1);tr=join(tr-.018,bust,.08)
shL,shR=along(kL,aL),along(kR,aR);TH=one(IN&np.isin(L,(4,8)));leg=TH|(IN&((L==9)&np.where(X>.045,shL<.84,shR<.93)))
lg=close_field(np.where(leg,-1.,1.),.17,C)-.020
rs=X<hR[0]
cl=fall(c,occ_field(one(TH&~rs),C)-.018,(.03,-1,0),.10);cr=fall(c,occ_field(one(TH&rs),C)-.018,(.72,-1,-.03),.0);cw=fall(c,lg,(0,-1,0),.0)
lg=join(join(lg,cw,.03),join(cl,cr,.03),.05)
SL=[]
# behind, the cloth runs in one broad sheet from the neck over the far shoulder and down to the girdle: no round shoulder standing by itself
BU,BK=m.G['spine01']@V(0,1,0),m.G['spine01']@V(0,0,-1);sR=J['upperarm01.R'];nB=J['neck01']-BU*.045
c.F=np.full_like(SK,1e3)
for t,ra in((0,.055),(.35,.062),(.7,.068),(1,.073)):a=at_(nB,sR,t);c.tube([a,at_(a,T(-.125*t,1.10,-.035),.5)+BK*.012,T(-.118*t,1.10,-.035)],[ra,ra,.070],.03,4)
tr=join(tr,soft(c,c.F,.012),.05)
for q in 'LR':
    a,b=J['upperarm01.'+q],J['lowerarm01.'+q];o=J['shoulder01.'+q];c.F=np.full_like(SK,1e3);c.tube([at_(o,a,.35),a,at_(a,b,.30),at_(a,b,.56)],[.056,.066,.061,.064],.01,4);c.F=np.maximum(c.F,along(a,b)*np.linalg.norm(b-a)-.55*np.linalg.norm(b-a));SL.append((a,b,c.F.copy()))
G=join(tr,lg,.05);G=soft(c,G,.011)
c.F=np.full_like(SK,1e3);c.ell(J['neck01']+V(0,.02,0)+fr*.02,(.062,.072,.064),.006);nk=c.F.copy()
# ---- the folds: every one starts where the cloth is held (shoulder, girdle, knee) and runs to where it hangs free
rg=np.random.default_rng(3 if which=='earth' else 8);j_=lambda a:rg.uniform(-a,a);K=[]
def add_(P,h=.016,w=.036,w2=.016,sd=1,tl=.16):q=rg.choice([.62,.8,1.,1.25,1.55]);K.append((P,h*(.45+.55*q)*rg.uniform(.85,1.1),w*q,w2*(.8+.2*q),sd,tl)) if len(P)>2 else None
IG=G<0
def sf(ax,sg,a,b):
    """the outermost cloth met along one axis, given the other two places"""
    o=[i for i in(0,1,2) if i!=ax];q=[int(np.clip(round((v-c.lo[i])/C),0,c.n[i]-1)) for i,v in zip(o,(a,b))];l=np.moveaxis(IG,ax,0)[:,q[0],q[1]];w=np.flatnonzero(l);p=np.zeros(3);p[o[0]],p[o[1]]=a,b;p[ax]=np.nan if not len(w) else c.lo[ax]+C*(w[-1] if sg>0 else w[0]);return p
ok=lambda P:[p for p in P if np.isfinite(p).all()]
at=lambda a,b,t:a*(1-t)+b*t
def hang(P):
    """a fold that hangs keeps its way: where the cloth ahead is lost round a corner it goes on as it was going"""
    P=ok(P);o=P[:2]
    for p in P[2:]:
        q=o[-1];d=(p-q)[[0,2]];l=np.hypot(*d);m_=.016+.22*abs(p[1]-q[1])
        if l>m_:d=d*m_/l
        o.append(V(q[0]+d[0],p[1],q[2]+d[1]))
    return o
# bodice: a soft roll at the neck, gathers over the breast into the girdle, gathers out of it again
for k in range(4):add_([T(-.095+.008*k,1.405-.012*k,.03),T(-.05,1.345-.028*k,.11),T(.0,1.322-.034*k,.13),T(.05,1.345-.028*k,.11),T(.095-.008*k,1.405-.012*k,.03)],.012,.026,.014)
ring=lambda a,y,x,z:T(x*math.sin(a),y,z*math.cos(a))
for i in range(13):
    x=-.135+.0225*i+j_(.005);q=abs(x);sd=1 if x>0 else -1
    add_([T(x*.92,1.295+.95*q,.10-.5*max(q-.06,0)),T(x*1.02,1.245+.3*q,.145-.25*q),T(x*.97,1.19,.14-.2*q),T(x*.86,1.135,.12-.2*q)],.015,.024,.013,sd)
    add_([T(x*.80,1.452-.15*q,-.035),T(x*.95,1.405,-.085),T(x*1.02,1.31,-.12),T(x*.97,1.21,-.125),T(x*.84,1.135,-.115)],.013,.026,.013,-sd)
for i in range(9):   # the sheet over the far shoulder
    t=.12+.125*i+j_(.02);a=at_(nB,sR,min(t,1))+(sR-nB)*max(0,t-1);b=T(-.135*min(t,1.05),1.10,-.10+.05*t);add_([a+BU*.07+BK*.005,a+BU*.045+BK*.055,a+BK*.085,at_(a,b,.5)+BK*.08,b+BK*.01],.014,.030,.014,1)
for i in range(25):
    a=PI2*i/25+j_(.09);f=math.cos(a);sd=1 if math.sin(a)>0 else -1;sd*=1 if f>0 else -1
    if abs(f)<.45:add_([ring(a,1.30,.17,.14),ring(a,1.21,.16,.15),ring(a,1.135,.13,.12)],.012,.026,.013,sd)
    add_([ring(a+j_(.06),1.112,.13,.12),ring(a,1.06,.15,.14),ring(a,.99,.17,.16)],.015,.028,.013,sd)
# a fan of folds from each knee, cast outward from the line that drops from it
def fan(k,A,h=.021,w=.042,off=0.):
    for a in A:
        a=math.radians(a+j_(4));u=V(math.sin(a),0,math.cos(a));P=[k+V(0,.07,0)+u*.018];q=.05
        for y in(.93,.8,.62,.44,.26,.1,-.06):
            o=V(k[0],k[1]*y,k[2]-off);R_=np.linspace(0,.30,120);g=c.at(G,o+u*R_[:,None]);n_=np.flatnonzero(g<0);q=np.clip(R_[n_[-1]] if len(n_) else q,q-.012,q+.03) if y<.9 else (R_[n_[-1]] if len(n_) else q);P.append(o+u*q)
        add_(P,h,w,.017,1 if math.sin(a)>0 else -1,.03)
fan(kL,(18,38,58,78));fan(kR,(-95,-72,-50,-28,-6,14))
# lap: cloth strained from knee to knee
def near(P,d=.09):
    o=[P[len(P)//2]]
    for q in P[len(P)//2+1:]:
        if abs(q[1]-o[-1][1])>d:break
        o.append(q)
    for q in P[len(P)//2-1::-1]:
        if abs(q[1]-o[0][1])>d:break
        o.insert(0,q)
    return o
for t in(.40,.52,.64):
    a,b=at(hL,kL,t),at(hR,kR,t);P=[]
    for u in np.linspace(.0,1.,9):q=at(a,b,u);P.append(sf(1,1,q[0],q[2]+(.05+.05*t)*math.sin(math.pi*u)))
    add_(near([p for p in ok(P) if p[1]<max(a[1],b[1])+.11]),.019,.036,.016,1)
# from the lifted knee: down the shin, across to the other leg, and straight down outside
for i in range(6):
    d=-.03+.030*i;add_(ok([kL+V(d*.6,.05,.02)]+[sf(2,1,at(kL,aL,t)[0]+d*(1+t*.5),at(kL,aL,t)[1]*(1-.3*t)) for t in(.12,.3,.5,.7,.9,1.1)]),.020,.032,.015,1,.03)
for i in range(6):
    t=.25+.145*i+j_(.03);e=at(kR,aR,t);a=kL+V(-.05,.02-.014*i,.035);P=[a]
    for u in(.2,.4,.6,.8,1.):q=at(a,e+V(0,.05,0),u);P.append(sf(2,1,q[0],q[1]-.05*math.sin(math.pi*u)))
    add_(ok(P),.019,.036,.016,-1)
for i in range(8):t=.03+.13*i+j_(.03);e=at(kR,aR,t);add_(ok([e+V(-.01,.075,-.01)]+[sf(2,1,e[0]+.02*(1-k),e[1]*k+.02*k) for k in(.9,.65,.4,.15,-.05)]),.020,.036,.016,1,.03)
for i in range(10):
    t=-.12+.118*i+j_(.03);o_=j_(.03);p=at(hL,kL,t);P=[sf(1,1,p[0]+.01,p[2])];P[0][1]=min(P[0][1],p[1]+.10);y=P[0][1];P+=[sf(0,1,y*k,p[2]+(o_-.02)*(1-k)+j_(.005)) for k in(.88,.7,.5,.3,.1,-.05)];add_(hang(P),.022,.042,.017,-1,.03)
for i in range(10):
    t=-.05+.112*i+j_(.03);o_=j_(.035);p=at(hR,kR,t);P=[sf(1,1,p[0]+.02,p[2])];P[0][1]=min(P[0][1],p[1]+.10);y=P[0][1];P+=[sf(0,-1,y*k,p[2]+(o_-.03)*(1-k)+j_(.005)) for k in(.88,.7,.5,.3,.1,-.05)];add_(hang(P),.022,.042,.017,1,.03)
for i in range(9):
    x=-.17+.045*i+j_(.012);y=.30;add_(ok([sf(2,-1,x*.75,y)]+[sf(2,-1,x*(1-.25*k),y*k) for k in(.8,.6,.4,.2,-.05)]),.020,.036,.016,1 if x<0 else -1,.03)
for g in(-1,1):   # hips to the block
    for z in(-.20,-.165,-.13,-.095,-.06,-.02):z+=j_(.008);P=ok([sf(0,g,y,z+j_(.004)) for y in(.30,.25,.19,.12,.05,-.05)]);add_(P,.019,.036,.016,-g,.03)
c.F=G.copy();folds(c,K);# the girdle: two cords bound under the breast
for k in(0,1):
    o=T(0,1.128-.021*k,.0);Q=[]
    for a in np.linspace(0,PI2,49):u=T(math.sin(a),1.128-.021*k,math.cos(a))-o;u/=np.linalg.norm(u);R_=np.linspace(0,.26,200);g=c.at(tr,o+u*R_[:,None]);Q.append(o+u*(R_[np.argmax(g>0)] if (g>0).any() else .1)+u*.005)
    Q=np.array(Q)
    c.tube(Q,.0125,.001,3)
G=c.F;# short sleeves, each cut as its own piece of cloth and laid over the bodice: folds from the shoulder clasp down to the hem
o_s=lambda a:J['neck01']
for a,b,f in SL:
    l_=np.linalg.norm(b-a);d=(b-a)/l_;e1=np.cross(d,V(0,0,1));e1/=np.linalg.norm(e1);e2=np.cross(d,e1);c.F=f;K=[];cp=m.G['spine01']@V(0,1,0)+.25*(o_s(a)-a)/np.linalg.norm(o_s(a)-a);cp/=np.linalg.norm(cp)
    for i in range(15):   # from the clasp over the round of the shoulder, then along the arm
        t=PI2*i/15+j_(.1);e=e1*math.cos(t)+e2*math.sin(t);w=math.acos(np.clip(e@cp,-1,1))/math.pi;P=[]
        for z in(.10,.3,.5,.75,1.):u=cp*(1-z)+e*z-d*1.5*math.sin(math.pi*z)*w**3;P.append(a+u/np.linalg.norm(u)*.068)
        add_(P+[a+d*l_*.3+e*.068,a+d*l_*.62+e*.068],.012,.024,.013,1,.03)
    folds(c,K);G=join(G,c.F,.006)
G=np.maximum(G,-nk)
G=np.maximum(G,-(Y+.057));c.F=join(SK,G,.003)
# the block, and the stone left under the hand she leans on
B=fresh(c);slab(c,(-.005,-.030,.0),(.218,.030,.450),.003);add(c,B)
B=fresh(c);rr=np.random.default_rng(5)
def hewn(p,h,n=16):
    """a stone left in the rough: flat faces struck off at chance angles"""
    p=np.array(p,np.float32);h=np.array(h,np.float32);q=(m.I-p)/h;f=np.maximum(np.abs(q).max(-1)-1,0*q[...,0]-9)
    for _ in range(n):u=rr.normal(size=3);u[1]=abs(u[1])*.7;u/=np.linalg.norm(u);f=np.maximum(f,q@u.astype(np.float32)-(np.abs(u).sum()*rr.uniform(.74,.90)))
    c.F=np.minimum(c.F,f*float(h.min()))
w_=J['wrist.L'];hewn((w_[0]-.02,(w_[1]-.022)/2-.02,-.365),(.085,(w_[1]-.022)/2+.02,.083));hewn((.07,.03,-.29),(.13,.065,.13));hewn((.10,-.005,.40),(.10,.035,.05))
c.F=join(c.F,B,.006);c.crisp(.7,.011,.004)
A_=[]
for q in 'LR':
    for a,b,ra,rb in((at_(J['upperarm01.'+q],J['lowerarm01.'+q],.5),J['lowerarm01.'+q],.05,.045),(J['lowerarm01.'+q],J['wrist.'+q],.048,.030)):
        d=(b-a)/np.linalg.norm(b-a);e1=np.cross(d,V(0,0,1));e1/=np.linalg.norm(e1);e2=np.cross(d,e1)
        for i in range(5):u=e1*math.cos(PI2*i/5+.4)+e2*math.sin(PI2*i/5+.4);A_.append(([a+u*ra,at_(a,b,.5)+u*(ra+rb)/2,b+u*rb],.0085,.028,.024,1,.1))
folds(c,A_,base=0)
# ---- the hair: one close mass parted in the middle and drawn to a knot, cut in locks
hd=m.G['head'];HQ=lambda *p:H(*p)
def mass(f):
    k_=c.F;c.F=np.full_like(k_,1e3);f();g=c.F;c.F=k_;return g
RO=[(0,1.734,.140),(.030,1.722,.141),(.063,1.696,.114),(.079,1.666,.076),(.082,1.642,.036),(.060,1.626,-.020),(.015,1.630,-.060)]
def cap():
    c.frame(H(0,1.668,.040),hd);c.ell((0,0,0),(.090*s,.112*s,.110*s),.004);c.cut('ell',(0,-.050*s,.112*s),(.066*s,.098*s,.084*s),.004);c.cut('ell',(0,-.150*s,.02*s),(.14*s,.088*s,.16*s),.006);c.frame()
    for g in(-1,1):c.tube([H(g*x,y,z) for x,y,z in RO],[.005*s,.013*s,.018*s,.020*s,.020*s,.018*s,.014*s],.006,6)
    c.ell(H(0,1.645,-.082),(.050*s,.046*s,.040*s),.010)
CAP=mass(cap);k_=c.F;c.F=CAP;L_=[]
for g in(-1,1):
    for i in range(9):u=i/8;z=.130-.165*u;L_.append(([H(g*.003,1.785-3.2*(z-.04)**2,z),H(g*.050,1.765-3.2*(z-.04)**2,z-.008),H(g*.088,1.70,z*.75-.01),H(g*.088,1.662+.012*u,.030-.045*u),H(g*.045,1.645+.012*(u-.4),-.055)],.0105*s,.020*s,.011*s,g,.05))
    W_=spline(np.array(RO),6);n_=len(W_)
    for i in range(12):   # the roll at the temples is cut across in waves
        a,b,e=(W_[min(n_-1,int(z*(n_-1)))] for z in((i+.1)/13,(i+.75)/13,(i+1.6)/13));o=V(.012,.0,.012);L_.append(([H(g*(a[0]+.004),a[1]+.022,a[2]-.006),H(g*(b[0]+.016),b[1]+.002,b[2]+.014),H(g*(e[0]+.008),e[1]-.019,e[2]+.006)],.0085*s,.018*s,.010*s,g,.05))
for i in range(9):a=PI2*i/9;L_.append(([H(.050*math.cos(a),1.645+.046*math.sin(a),-.080),H(.044*math.cos(a+.5),1.645+.040*math.sin(a+.5),-.108),H(.012*math.cos(a+1.3),1.645+.012*math.sin(a+1.3),-.124)],.009*s,.018*s,.010*s,1,.05))
folds(c,L_,base=.2);CAP=c.F;c.F=join(k_,CAP,.002)
if which=='water':   # hers falls loose down the back, over the gown
    Q=lambda x,y:T(x,y,-.085);back=lambda:c.tube([H(0,1.645,-.075),H(0,1.585,-.045),T(0,1.47,-.070),T(0,1.37,-.090),T(0,1.27,-.092),T(0,1.20,-.085)],[.045,.050,.060,.064,.056,.030],.01,6,flat=.55,axis=tuple(m.G['spine01']@V(0,0,1)))
    TL=mass(back);k_=c.F;c.F=TL;L_=[([H(x*.6,1.645,-.120),H(x,1.59,-.10),T(x*1.25,1.47,-.13),T(x*1.45+j_(.012),1.37,-.14),T(x*1.3+j_(.012),1.27,-.14),T(x*.9,1.19,-.12)],.013,.020,.010,1 if x<0 else -1,.06) for x in np.linspace(-.042,.042,8)];folds(c,L_,base=.2);c.F=join(k_,c.F,.003)
if c.c<.0064 or 'mesh' in sys.argv:
    M=c.mesh(70000,.35,focus=(tuple(map(float,H(0,1.66,.06))),.14,1.5));n='mod_'+which;save(n,M,W)
    if which=='water':   # mirrored: she leans the other way, toward the door's other side
        p=W+'/%s.npz'%n;z=dict(np.load(p));F=z['F'];lo=z['lo'].copy();q=float(z['c'])
        for k in('v','n','vf','nf'):z[k]=z[k]*np.array([-1,1,1],np.float32)
        z['f']=z['f'][:,::-1];lo[0]=-(lo[0]+(F.shape[0]-1)*q);z['lo']=lo;z['F']=F[::-1];np.savez(p,**z)
if len(sys.argv)>3 and sys.argv[3]!='mesh':exec(open(sys.argv[3]).read())
look(c,[(0,8),(-50,8),(-90,5),(180,10),(60,8),(130,10),(-90,-25),(-20,45)],W+'/../out/tmp/v.png')
