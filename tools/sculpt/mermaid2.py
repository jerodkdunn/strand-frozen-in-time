"""The mermaid of the Beatty fountain (William McMillan, 1948), Trafalgar Square, east basin. Cameras, layout and girths come from her own photograph and, mirrored, from
three photographs of her twin the Triton (near.py, out/ba.py); her body is a real body posed through those cameras (merpose.py).
Space: 0 = middle of the top of her round stone, y up, z the way she faces, -x her right, the side the photograph shows."""
from dress import *
from near import *
from scipy.ndimage import gaussian_filter1d
import merpose,pickle,time
m_=lambda k:TW[k]*[-1,1,1]
def disc(c,p,n,r,t,k=.001):
    n=np.array(n,float);n/=np.linalg.norm(n);u=np.cross(n,[.3,.9,.1]);u/=np.linalg.norm(u);R=c.R;o=c.off.copy();c.frame(p,np.column_stack([u,np.cross(n,u),n]));c.ell((0,0,0),(r,r,t),k);c.frame(o,R)
def spine_of(T,R,n=8):
    Q=spline(np.column_stack([np.array(T,float),np.interp(np.linspace(0,1,len(T)),np.linspace(0,1,len(R)),R)]),n);return Q[:,:3],Q[:,3]
def fan(c,p,tips,r0,n,t0=.030,t1=.007,k=.004,rib=.30,bow=(0,0,0),notch=.16):
    """a tail fin: a thin web from the stock p to an edge through the tips (an arc of points), ribbed along its rays"""
    p=V(*p);E=spline(np.array(tips,float),12);L=np.concatenate([[0],np.cumsum(np.linalg.norm(np.diff(E,axis=0),axis=1))]);m=n*8+1;E=np.stack([np.interp(np.linspace(0,L[-1],m),L,E[:,i]) for i in range(3)],1);d=E.mean(0)-p;a=E[-1]-E[0];a/=np.linalg.norm(a);S=14;P=np.zeros((m,S,3));T=np.zeros((m,S));nm=np.cross(a,d);nm/=np.linalg.norm(nm)
    for i in range(m):
        f=2*i/(m-1)-1;s0=p+a*f*r0
        for j in range(S):
            u=j/(S-1);g=(1-math.cos(math.pi*u))/2*.45+u*.55;q=s0*(1-g)+E[i]*g+V(*bow)*math.sin(math.pi*u);rb=math.cos(i/8*2*math.pi)*np.clip(u*3-.15,0,1);P[i,j]=q+nm*rb*.0;sp=(2*r0*(1-g)+L[-1]*g)/n;T[i,j]=(t0*(1-u)**1.5+t1)*(1+rib*rb*min(1,max(0,sp/.024-.5)))*(1-.25*abs(f)**6)
    c.sheet(P,np.maximum(T,.85*c.c),k)
def dolphin(c,T,R,up,k=.03,beak=.16,mouth=0.,fins=True,far=True,dorsal=.42,eye=True,fluke=None,flat=1.,tip=None,pec=True):
    """T: spine nose to tail stock, R: girths along it; up: its own up. A bottlenose: round melon, a step to the beak, slit mouth, sickle fin, paddles, level tail"""
    Q,r=spine_of(T,R,10);n=len(Q);up=V(*up);L=np.concatenate([[0],np.cumsum(np.linalg.norm(np.diff(Q,axis=0),axis=1))]);D=np.gradient(Q,axis=0);D/=np.linalg.norm(D,axis=1,keepdims=True);s=r.max()
    at=lambda f:min(n-1,int(np.searchsorted(L,f*L[-1])));fr=lambda i:(lambda w:(w/np.linalg.norm(w),np.cross(w/np.linalg.norm(w),D[i])))(np.cross(D[i],up))    # side, up at i
    c.tube(Q,r,k,1);z=s/.145;f=-D[0];sd,u=fr(2);p0=Q[0]
    tip=((.17*z,-.012*z,0),(.13*z,-(.06+.05*mouth)*z,0)) if tip is None else tip;tu,tl=[p0+f*a+u*b+sd*d for a,b,d in tip];bu=p0-f*.05*z+u*.006*z;bl=p0-f*.05*z-u*.034*z;gp=(tu+tl)/2
    c.tube([bu,bu*.5+tu*.5+u*.006*z,tu],[.062*z,.043*z,.013*z],.022*z,5,flat=.74,axis=u);c.tube([bl,bl*.5+tl*.5-u*.004*z,tl],[.050*z,.033*z,.012*z],.014*z,5,flat=.72,axis=u)
    e=(tu-tl);e/=np.linalg.norm(e);h=np.linalg.norm(tu-tl);r0=p0+f*.0*z-u*.034*z;c.cut('tube',[r0,r0*.5+gp*.5,gp+(gp-r0)*.25],[.004,max(.004,h*.5*.5-.014*z),max(.006,h*.55-.010*z)],.003,5,flat=.9,axis=u)
    for g in(-1,1):
        e=p0-f*.105*z+sd*g*.084*z-u*.010*z
        for _ in range(6):e=e-c.grad(c.F,e[None],c.c*1.5)[0]*float(np.clip(c.at(c.F,e[None])[0],-.03,.03))
        if eye:c.ell(e,(.0145*z,)*3,.004);c.cut('tube',[e+(f*math.cos(q)+u*math.sin(q))*.022*z for q in np.linspace(-.3,3.5,7)],.0032*z,.002,3)
        if not(far or g<0) or not pec:continue
        i=at(.27);S_,U_=fr(i);b=Q[i]+S_*g*r[i]*.72-U_*r[i]*.55;B_=D[i];t_=b+(S_*g*.5-U_*.75)*.11*z+B_*.09*z;c.tube([b,b*.5+t_*.5-B_*.02*z,t_+(S_*g*.35-U_*.5)*.05*z+B_*.06*z],[.046*z,.046*z,.011*z],.014,5,flat=.34,axis=np.cross(t_-b,B_))
    i=at(dorsal);S_,U_=fr(i);B_=D[i];b=Q[i]+U_*r[i]*.80;c.tube([b-B_*.03*z,b+U_*.07*z+B_*.03*z,b+U_*.125*z+B_*.13*z],[.070*z,.048*z,.009*z],.022*z,5,flat=.30,axis=S_)
    e=Q[-1];B_=D[-1];S_,U_=fr(n-2)
    for g in(-1,1):c.tube([e-B_*.05*z,e+B_*.045*z+S_*g*.065*z,e+B_*.10*z+S_*g*.185*z+U_*.01],[.042*z,.050*z,.008*z],.014*z,5,flat=.30,axis=U_)
    return dict(Q=Q,r=r,at=at,fr=fr,s=s)
def far_side(x):return x
class Group:
    def __init__(g,cell,lo=(-1.50,-.06,-1.10),hi=(1.42,2.02,1.52)):
        g.c=Clay(lo,hi,cell,.03);c=g.c;g.M=Near(c,cams()['243'],photo(243),own_m);g.A=twin(c,235);g.B=twin(c,247);g.P,g.size,g.J=merpose.cached('merpose',merpose.mermaid);g.tails(False)
    def whale(g):
        c=g.c
        T=[(0,.355,1.00),(0,.365,.83),(0,.345,.68),(.0,.345,.36),(-.02,.36,.02),(-.06,.41,-.24),(-.10,.62,-.42),(-.03,.88,-.515),(.05,1.045,-.555),(.14,1.165,-.575),(.28,1.235,-.57),(.46,1.215,-.50),(.60,1.18,-.43)]
        R=[.085,.172,.245,.335,.385,.405,.365,.292,.232,.170,.108,.066,.045];g.wT=T;g.wR=R
        Q,r=spine_of(T,R,8);c.tube(Q,r,.01,1);c.tube([(0,.02,0),(0,.20,-.02)],[.40,.38],.10)
        # jaws
        c.tube([(0,.415,.90),(0,.40,1.02),(0,.39,1.125)],[.108,.078,.036],.05,flat=.72,axis=(0,1,0));c.tube([(0,.30,.88),(0,.292,1.0),(0,.285,1.10)],[.108,.070,.032],.05,flat=.68,axis=(0,1,0))
        c.cut('tube',[(0,.345,.90),(0,.340,1.0),(0,.338,1.16)],[.010,.026,.055],.006,4,flat=.50,axis=(0,1,0))
        for s in(-1,1):   # paddles flat on the stone
            c.tube([(s*.24,.16,.50),(s*.34,.07,.40),(s*.39,.03,.22),(s*.40,.02,.06)],[.07,.10,.075,.02],.03,5,flat=.30,axis=(s*.35,1,.2))
        # the tail curls over to her left and ends in two level flukes
        for t_ in((.64,1.33,-.27),tuple(g.M.on((208,1047),(.86,1.02,-.50)))):
            p=V(.52,1.22,-.46);e=V(*t_);d=e-p;c.tube([p,p+d*.5+V(.03,0,-.01),e],[.065,.075,.014],.02,5,flat=.28,axis=np.cross(d,(.55,-.05,.1)) if 0 else (.2,.5,.8))
        for q in(-1,1):
            e=V(q*.16,.385,.80)
            for _ in range(6):e=e-c.grad(c.F,e[None],c.c*1.5)[0]*float(np.clip(c.at(c.F,e[None])[0],-.05,.05))
            c.ell(e,(.020,)*3,.004);c.score([e+V(0,.030*math.sin(a),.040*math.cos(a)) for a in np.linspace(-.4,3.5,8)],.010,.007,.002)
    def tails(g,lay=True):
        c=g.c;H=g.J['upperleg01.R'];HL=g.J['upperleg01.L']
        # right leg: across the dolphin's neck, back along its side, out and over, and down to the fin
        g.tR=([tuple(H+V(.02,-.02,.0)),(-.30,.76,.24),(-.40,.50,.40),(-.47,.27,.18),(-.60,.30,-.06),(-.82,.45,-.13),(-1.00,.522,-.03),(-1.125,.470,.11),(-1.205,.350,.20)],[.155,.205,.235,.225,.215,.178,.142,.116,.090])
        # left leg: the far coil, a ring standing on its edge
        g.tL=([tuple(HL+V(-.02,-.02,.0)),(.36,.72,.24),(.56,.46,.20),(.66,.29,-.08),(.70,.29,-.42),(.70,.53,-.655),(.69,.76,-.53),(.72,.78,-.25),(.77,.62,-.06),(.80,.47,.08)],[.155,.20,.205,.185,.175,.165,.150,.130,.105,.070])
        if not lay:return
        c.tube(*g.tR,.012,8);c.tube(*g.tL,.012,8)
        a,b=m_('tailA'),m_('tailB');b=b+(a-b)*.16;z=V(.012,0,.045);g.finR=[a+z,a*.7+b*.3+V(.02,.10,.02)+z,a*.35+b*.65+V(.01,.10,.02)+z,b+z];fan(c,(-1.21,.375,.195),g.finR,.085,11,t0=.05,t1=.010,bow=(-.05,.02,.02));g.finL=[(.84,.60,.34),(.86,.42,.27),(.84,.28,.22),(.80,.16,.22)];fan(c,(.80,.47,.08),g.finL,.05,9,bow=(.03,0,0))
    def held(g):
        c=g.c;M=g.M;bk=M.on((1201,953),m_('beakU'));g.bk=bk;dz=V(-.62,.0,.78)
        S=lambda x,y,q:M.on((x/2+560,y/2+740),q)
        g.nT=[S(1160,426,bk+V(.07,0,-.10)),S(1116,424,(-1.06,1.28,1.16)),S(1040,440,(-.95,1.25,1.10)),S(915,478,(-.80,1.20,.98)),S(750,560,(-.66,1.10,.76)),S(600,645,(-.57,.98,.50)),S(515,715,(-.53,.90,.32)),S(435,800,(-.49,.82,.14)),S(392,865,(-.46,.75,.03))];g.nR=[.052,.080,.106,.134,.140,.130,.110,.072,.046]
        Q,_=spine_of(g.nT,g.nR,10);f=Q[0]-Q[1];f/=np.linalg.norm(f);sd=np.cross(-f,(0,1,-.2));sd/=np.linalg.norm(sd);u=np.cross(sd,-f);tip=[((p-Q[0])@f,(p-Q[0])@u,(p-Q[0])@sd) for p in(M.on((1199,953),bk),M.on((1189,980),bk-V(0,0,.02)))];print('beak',np.round(tip,3).tolist())
        dolphin(c,g.nT,g.nR,(0,1,-.2),.012,mouth=1.,dorsal=.40,tip=tip);ft=[(a,b,-d) for a,b,d in tip]
        g.fT=[(1.10,1.13,1.00),(1.065,1.14,.95),(.98,1.15,.84),(.84,1.14,.66),(.62,1.12,.34),(.40,1.12,.06),(.20,1.15,-.20),(.07,1.19,-.36)];g.fR=[.052,.080,.114,.138,.134,.110,.070,.045];dolphin(c,g.fT,g.fR,(0,1,0),.012,mouth=1.,dorsal=.40,tip=ft)
    def belly(g):
        c=g.c;M=g.M;J=g.J;q=lambda x,y,r:M.on((x/2+560,y/2+740),r);P=[q(405,470,J['spine01']),q(335,555,J['spine03']),q(250,610,J['spine04']),q(160,625,J['spine05'])];c.tube(P,[.060,.112,.128,.135],.085,8)
    def body(g,sub=1):
        c=g.c;keep=c.F;c.F=np.full_like(keep,1e3);P=dict(g.P);H,HL=V(*g.tR[0][0]),V(*g.tL[0][0]);P['thigh.R']=tuple(V(*g.tR[0][1])-H);P['thigh.L']=tuple(V(*g.tL[0][1])-HL);P['shin.R']=tuple(V(*g.tR[0][2])-V(*g.tR[0][1]));P['shin.L']=tuple(V(*g.tL[0][2])-V(*g.tL[0][1]));P['move']=tuple(np.array(P['move'])*g.size);m=Man(c,P,scale=g.size,sub=sub,**merpose.SH);g.m=m;c.F=keep;m.drop([7],np.array(m.j['wrist.R'],np.float32),.55)
        drop=gaussian_filter(np.isin(m.L,[9,10]).astype(np.float32),1.);B=np.where(drop>.05,np.maximum(m.body,(drop-.3)*.15),m.body).astype(np.float32);k=np.where(np.isin(m.L,[4,8]),.05,.0015).astype(np.float32);k=gaussian_filter(k,2.);h=np.maximum(k-np.abs(c.F-B),0)/k;c.F=(np.minimum(c.F,B)-h*h*k*.25).astype(np.float32);return m
def sheet(g,name):
    M,A,B=g.M,g.A,g.B;I=[M.look(40,720,1260,1600,.62),A.look(100,640,1280,1480,.64),B.look(20,520,470,880,1.5)];w=max(i.shape[1] for i in I);cv2.imwrite(O_+f'out/{name}.jpg',np.vstack([np.pad(i,((0,0),(0,w-i.shape[1]),(0,0))) for i in I]))
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from mermaid import scales
def plates(c,T,R,size=.050,row=.72,dep=.009,ends=(.16,.06)):
    """scales as the photograph shows them: flat overlapping tongues, each with its edge cut round"""
    from scipy.spatial import cKDTree
    Q=spline(np.array(T,float),24);n=len(Q);t=np.linspace(0,1,n);r=np.interp(t,np.linspace(0,1,len(R)),R);D=np.gradient(Q,axis=0);D/=np.linalg.norm(D,axis=1,keepdims=True);U=np.zeros_like(Q);u=np.cross(D[0],[.3,1,.2])
    for i in range(n):u=u-D[i]*(u@D[i]);u/=np.linalg.norm(u);U[i]=u
    W=np.cross(D,U);L=np.concatenate([[0],np.cumsum(np.linalg.norm(np.diff(Q,axis=0),axis=1))]);I=np.argwhere(np.abs(c.F)<3*c.c)
    if not len(I):return
    p=(I*c.c+c.lo).astype(np.float32);d,k=cKDTree(Q).query(p);g=d/r[k];m=(g>.72)&(g<1.22);I,p,k,g=I[m],p[m],k[m],g[m];o=p-Q[k];l=L[k]+(o*D[k]).sum(1);a=np.arctan2((o*W[k]).sum(1),(o*U[k]).sum(1))/6.28318+.5
    N=max(6,round(6.28*float(np.mean(r))/size));h=l/(size*row);z=np.zeros(len(p));cov=np.zeros(len(p),bool)
    for dr in(1,0):      # the nearest scale that covers the spot, and how close its edge is
        w=np.floor(h)-dr;x=((a*N+.5*(w%2))%1-.5)*2;y=h-w;e=1.62-.66*x*x-y;f=(e>0)&~cov;z=np.where(f,.35*y+.25-1.0*np.exp(-(e/.17)**2),z);cov|=f
    w=np.clip(l/L[-1]/ends[0],0,1)*np.clip((1-l/L[-1])/ends[1],0,1)*np.clip((g-.72)/.12,0,1)*np.clip((1.22-g)/.12,0,1);c.F[I[:,0],I[:,1],I[:,2]]-=(dep*w*(z-.25)).astype(np.float32)
class Rec:
    """keeps every stroke, so the same figure can be cut again in finer clay, a block at a time"""
    def __init__(r,c):
        r.ops=[];r.c=c;r.d=0
        for n in('tube','ell','sheet','cut'):setattr(c,n,r.wrap(n,getattr(c,n)))
    def wrap(r,n,f):
        def h(*a,**k):
            if r.d==0:r.ops.append((n,a,k,r.c.R.copy(),r.c.off.copy()))
            r.d+=1
            try:return f(*a,**k)
            finally:r.d-=1
        return h
    def mark(r,n):r.ops.append((n,))
def replay(g,ops,head=False):
    c=g.c
    for o in ops:
        if o[0]=='plates':skins(g)
        elif o[0]=='body':g.body(1)
        elif o[0]=='face':
            if head:face(g)
        elif o[0]=='crisp':c.frame();c.crisp(1.,.014,.005)
        else:
            n,a,k,R,off=o;c.frame(off,R);getattr(c,n)(*a,**k)
    c.frame()
def skins(g):plates(g.c,g.tR[0][1:],g.tR[1][1:]);plates(g.c,g.tL[0][1:],g.tL[1][1:])
def snap(c,p,k=8):
    p=np.atleast_2d(np.asarray(p,float))
    for _ in range(k):p=p-c.grad(c.F,p,c.c*1.5)*np.clip(c.at(c.F,p),-.05,.05)[:,None]
    return p
def onit(g,P,lift=0.,ref=None):
    """points of the clay under photo pixels, raised by lift; off the clay, on the plane facing the camera through ref"""
    P=np.array(P,float);q,ok=g.M.hit(P,True);n=g.c.grad(g.c.F,q,g.c.c*2.)
    return np.array([a+b*lift if o else g.M.on(p,ref if ref is not None else q[ok].mean(0)) for a,b,o,p in zip(q,n,ok,P)])
def fish(g,spine,rp,fins=(),tail=None,ref=None,sink=.45,gills=None,k=.006,plane=None):
    """a fish lying along the clay: spine pixels nose to tail, half-widths in pixels; fins: (root, [edge pixels], rays); tail: edge pixels"""
    c=g.c;M=g.M;Q=onit(g,spine,0,ref);d=np.linalg.norm(Q-M.P,axis=1)/M.f;R=np.array(rp)*d;v=M.P-Q.mean(0);v/=np.linalg.norm(v)
    if plane is not None:Q=np.array([M.on(p,plane) for p in np.array(spine,float)])
    N=c.grad(c.F,Q,c.c*3);ok=M.hit(spine,True)[1];N[~ok]=v
    if plane is not None:N[:]=v
    C=Q+N*(R*(1-sink))[:,None];c.tube(C,R,k,7)
    for root,edge,n in fins:
        r=onit(g,[root],0,C.mean(0))[0];r=r if np.linalg.norm(r-C.mean(0))<.3 else M.on(root,C.mean(0));E=[M.on(e,r+v*.022) for e in edge];fan(c,r-v*.004,E,.010,n,t0=.014,t1=.0065,k=.003,rib=0)
        for e in E:c.score([r*.7+e*.3-v*0,r*.35+e*.65,r*.06+e*.94],.007,.004,.002,3)
    if tail:E=[M.on(e,C[-1]+v*.006) for e in tail[0]];fan(c,C[-1],E,R[-1]*.8,tail[1],t0=R[-1]*.8,t1=.0075,k=.004,rib=.2)
    S_=np.array(spine,float);h=np.array(rp,float);a=np.gradient(S_,axis=0);a/=np.linalg.norm(a,axis=1)[:,None];up=np.stack([a[:,1],-a[:,0]],1)*np.sign(-a[:,0].mean()+1e-6)*-1;up*=np.sign(-up[:,1].mean()+1e-9)
    M.line((S_+up*(h*.12)[:,None])[2:-1],.008,.005,k=.002);e=(S_[0]*.25+S_[1]*.75)+up[1]*h[1]*.30;q,o=M.hit([e],True)
    if o[0]:c.ell(q[0]-M.D*0,(max(.007,float(R[1])*.17),)*3,.002)
    if gills:
        for G in gills:M.line(G,.012,.010,k=.002)
    return C,R
def details(g):
    c=g.c;M=g.M
    g.rec.mark('plates');skins(g)
    # the crest that runs like a rope along each tail
    def rope_(P,r=.017,step=.026):
        Q=snap(c,spline(np.array(P,float),10));L=np.concatenate([[0],np.cumsum(np.linalg.norm(np.diff(Q,axis=0),axis=1))]);m=int(L[-1]/(step/4));Q=np.stack([np.interp(np.linspace(0,L[-1],m),L,Q[:,i]) for i in range(3)],1);a=np.arange(m);e=np.clip(np.minimum(a,m-1-a)/12,0,1);c.tube(Q,(r*(1+.28*np.cos(a*math.pi/2))*e+.002),.003,1)
    q,ok=M.hit(Z2([(168,1290),(200,1190),(255,1092),(330,1012),(440,976),(560,980),(660,1025),(740,1092),(790,1172),(812,1232)]),True);rope_(q[ok])
    T,R=spine_of(*g.tL);n=len(T);i=np.arange(int(n*.45),int(n*.97),3);ctr=V(.70,.53,-.38);o=T[i]-ctr;o[:,0]=0;o/=np.linalg.norm(o,axis=1)[:,None];rope_(T[i]+(o*.75+V(.66,0,0))*R[i][:,None])
    # sea: folds of water running round the foot
    W=[[(330,1300),(365,1296),(390,1291),(420,1295),(450,1302),(480,1313),(505,1328),(520,1345),(527,1357)],[(330,1312),(375,1307),(420,1310),(460,1320),(490,1332),(510,1350),(520,1367),(535,1362),(560,1355),(600,1352),(618,1353)],[(425,1318),(460,1327),(490,1340),(507,1357),(515,1375),(530,1380),(540,1370),(560,1365)],[(335,1342),(380,1338),(420,1339),(460,1350),(490,1361),(503,1375),(508,1388),(525,1388),(538,1380),(550,1372)],[(400,1341),(440,1351),(475,1365),(492,1380),(490,1393),(505,1395),(525,1392),(540,1388)],[(355,1347),(400,1347),(440,1358),(470,1372),(483,1385),(482,1398),(500,1403),(520,1402),(535,1405)],[(560,1385),(590,1381),(620,1386)],[(556,1393),(590,1390),(620,1396)]]
    def fold(q,r,sink=.42):
        q=snap(c,q,10)
        for st in np.split(np.arange(len(q)),np.flatnonzero(np.linalg.norm(np.diff(q,axis=0),axis=1)>.06)+1):
            if len(st)<4:continue
            z=gaussian_filter1d(q[st],1.5,axis=0,mode='nearest');n_=c.grad(c.F,z,c.c*3);e=np.sin(np.linspace(.12,math.pi-.12,len(z)))**.45;c.tube(z-n_*(r*sink*e)[:,None]-n_*(r*(1-e))[:,None],r*e+.001,.004,1)
    for i,P in enumerate(W):
        Q=spline(np.array(P,float),5);q,ok=M.hit(Q,True);q=q[ok];r=(.021,.017,.011,.021,.015,.018,.012,.012)[i];fold(q,r);fold(q*[-1,1,1],r)
    for a0 in np.linspace(-.9,.9,5):   # behind, where no photograph looks: the same water
        for h,r in((.10,.018),(.16,.014),(.215,.02)):a=np.linspace(a0-.28,a0+.28,24);fold(np.stack([.42*np.sin(a),h+.04*np.cos((a-a0)*8),-.42*np.cos(a)],1),r)
def small_fish(g):
    fish(g,[(381,1141),(410,1134),(450,1133),(495,1135),(540,1145),(585,1160),(630,1175),(680,1192),(725,1203),(752,1208)],[5,19,31,35,33,27,20,13,8,6],
      [((492,1100),[(540,1071),(534,1084),(526,1100)],6),((478,1160),[(519,1160),(516,1174),(495,1176)],7),((632,1148),[(660,1146),(663,1158),(652,1164)],5),((630,1178),[(651,1182),(652,1192),(645,1198)],5)],([(812,1196),(778,1203),(775,1212),(786,1219)],8),gills=[[(424,1111),(411,1122),(408,1134),(412,1146),(422,1157)]])
    fish(g,[(303,1251),(310,1238),(325,1222),(352,1207),(385,1196),(410,1188)],[7,13,17,14,8,4],[((314,1204),[(310,1193),(316,1194),(322,1199)],3)],([(436,1176),(424,1184),(427,1192)],4),sink=.4)
    fish(g,[(290,1328),(285,1312),(288,1295),(302,1279),(320,1271)],[6,13,15,12,5],[((288,1285),[(272,1280),(273,1290),(279,1296)],3),((296,1274),[(281,1264),(288,1261),(296,1263)],3)],([(352,1262),(340,1272),(335,1284)],4),plane=onit(g,[(312,1275)])[0],sink=.35)
    ref=onit(g,[(185,1160)])[0]+V(-.03,0,0)
    fish(g,[(124,1246),(116,1228),(128,1206),(150,1180),(174,1152),(200,1122),(222,1099),(237,1084)],[7,24,34,34,31,24,16,11],[((106,1192),[(82,1181),(76,1192),(88,1206)],6),((146,1222),[(188,1233),(176,1243),(150,1247)],8),((176,1124),[(183,1110),(170,1118),(163,1136)],5),((186,1146),[(199,1134),(190,1150),(178,1150)],5)],([(313,1014),(280,1040),(258,1066),(250,1078),(263,1094)],14),plane=onit(g,[(165,1165)])[0]+V(0,0,0),sink=.42)
HAIR=[[(828,790),(805,781),(775,779),(745,768),(722,764),(703,768),(690,777),(672,771)],[(815,785),(785,789),(755,785),(738,778),(722,774),(710,782),(708,795),(700,802),(685,800),(672,790),(672,784)],[(798,795),(775,800),(752,798),(735,790),(722,781),(711,790),(705,800),(690,806),(675,803),(667,793)],[(790,803),(765,812),(745,808),(728,803),(708,806),(692,810),(675,812),(662,806),(658,796)],[(782,812),(758,818),(738,815),(718,812),(700,815),(682,818),(668,815),(658,805)],[(778,821),(752,823),(732,822),(712,822),(690,830),(672,824),(655,815),(648,805),(643,793),(637,790)],[(770,825),(745,832),(725,830),(708,832),(688,838),(665,830),(648,828),(642,812),(645,797)],[(758,829),(740,840),(720,838),(702,845),(682,838),(660,826),(648,820)],[(750,838),(735,848),(715,848),(698,846),(680,836)],[(750,856),(738,864),(718,858),(700,850),(685,841)],[(748,868),(738,872),(722,863),(706,853)]]
def hand(g,keep=None):
    """her right hand round the beak: thumb over the brow, fingers under the eye and round the jaw, as in both photographs"""
    c=g.c;M=g.M;W=np.array(g.m.j['wrist.R'])
    if keep is None:
        O=lambda P,l,ref=None:onit(g,P,l,ref);b=M.on((1130,950),M.on((1201,953),g.bk)*.45+W*.55);keep=[]
        for P,r,l in(([(1096,944),(1112,934),(1123,919),(1130,909)],[.034,.024,.019,.013],.012),([(1112,950),(1134,956),(1150,972),(1160,988),(1164,999)],[.030,.0235,.021,.018,.013],.010),([(1106,958),(1126,972),(1137,988),(1144,1001)],[.030,.0235,.021,.014],.010),([(1100,964),(1116,982),(1124,996),(1126,1006)],[.029,.022,.020,.013],.010),([(1094,968),(1104,986),(1108,998),(1106,1006)],[.026,.020,.017,.012],.008)):
            q=O(P,l);d=(q-b)@M.D;q=q-M.D*(d-np.clip(d,-.07,.07))[:,None];keep.append((q,r))
        k=np.mean([q[0] for q,_ in keep[1:]],0);keep.append((np.array([W*1.,W*.4+k*.6-M.D*.006,k-M.D*.014]),[.046,.046,.032]))
    for i,(q,r) in enumerate(keep):c.tube(q,np.array(r)*(.9 if i<5 else 1.),.014 if i<5 else .03,6,flat=1. if i<5 else .70,axis=M.D)
    for q,r in keep[:5]:    # nails and knuckles
        e=q[-1]*.75+q[-2]*.25;c.score([e+M.D*.02+(q[-2]-q[-1])*t for t in(.15,.25)],.008,.003,.002,3)
    return keep
def hair(g):
    """heavy locks drawn on the photograph on the side we see; beyond, the same wind carries the hair from the far temple round the skull"""
    c=g.c;m=g.m;M=g.M;C=m.at('head',(0,1.668,.012));S=m.s;H=lambda *p:m.at('head',p);c.ell(H(0,1.690,-.012),V(.079,.090,.096)*S,.004,rotypr(m.G['head']))
    rg=np.random.default_rng(4);X=M.on((801,800),C)-M.on((800,800),C);X/=np.linalg.norm(X);U=M.on((800,799),C)-M.on((800,800),C);U/=np.linalg.norm(U)
    A=[];F_=[np.stack([np.interp(np.linspace(0,1,12),np.linspace(0,1,len(P)),np.array(P,float)[:,i]) for i in(0,1)],1) for P in HAIR];F_=[P*[1,.80]+[0,817*.20] for P in F_]
    for a,b in zip(F_[:-1],F_[1:]):A+=[a,a*.5+b*.5]
    A.append(F_[-1]);u=np.linspace(0,1,12)
    for layer,(w0,w1,jit,use) in enumerate(((.086,.035,0.,range(21)),(.035,-.005,2.,range(0,21,2)),(-.02,-.05,2.5,range(1,20,2)))):
        for i in use:
            ph=rg.random(3)*6.28;o=(w0*(1-u)**.8+w1*(1-(1-u)**.8))*S*(1-.5*max(0,1-i/3))+(.007*(i%2))*S*(u>.1);P=A[i]+np.stack([np.sin(u*5+ph[0]),np.cos(u*6+ph[1])],1)*jit*u[:,None]*1.6
            Q=np.array([M.on(p,C) for p in P])+M.D*o[:,None];r=np.interp(u,[0,.15,.45,.75,1],[.007,.0125,.0145,.0115,.003])*S*(1.15 if i%2==0 else .8);c.tube(Q,r,.0015,4,flat=.85,axis=M.D,gn=4,gd=.30,gp=ph[0])
    L=[((.006,1.778,.072),(.030,1.792,.020),(.030,1.790,-.050)),((.022,1.772,.071),(.050,1.778,.015),(.045,1.768,-.058)),((.038,1.760,.066),(.066,1.760,.012),(.056,1.745,-.066)),((.052,1.744,.057),(.078,1.740,.010),(.064,1.722,-.070)),((.062,1.726,.046),(.084,1.718,.006),(.066,1.698,-.074)),((.069,1.708,.032),(.088,1.700,-.006),(.066,1.676,-.074)),((.072,1.694,.018),(.088,1.684,-.014),(.062,1.655,-.070)),((.074,1.680,-.016),(.078,1.655,-.030),(.052,1.632,-.060))]
    L=np.array(L,float);L=np.stack([L[int(i)]*(1-i%1)+L[min(7,int(i)+1)]*(i%1) for i in np.arange(0,7.01,.5)]);L[...,0]*=1.10;L[:,0,2]+=.010+.018*np.clip((np.arange(len(L))-3)/4,0,1);skin=c.F.copy();c.ell(H(.026,1.712,.004),V(.060,.072,.084)*S,.006,rotypr(m.G['head']))
    def near_skin(p):
        q=p.copy()
        for _ in range(12):q=q-c.grad(skin,q,c.c*1.5)*np.clip(c.at(skin,q),-.05,0)[:,None]
        return q
    for j in range(2):
        for i,(a,b,d) in zip(np.arange(0,7.01,.5),L):
            ph=rg.random(4)*6.28;a,b,d=[H(*(np.array(p)+V(0,-.009,0)*j)) for p in(a,b,d)];a,b,d=[q_+n_*r_*S for q_,n_,r_ in zip(*(lambda q:(q,c.grad(c.F,q,c.c*2),(.001,.007,.009)))(near_skin(np.array([a,b,d]))))];h=.065-.013*i;e=C-X*(.17+.02*j)*S+U*(h*.9+.012*math.sin(ph[0]))*S-M.D*(.035+.02*j)*S;f=C-X*(.225+.045*math.sin(ph[1])+.02*j)*S+U*(h*.8+.03+.02*math.sin(ph[2]))*S-M.D*(.045+.03*math.sin(ph[3]))*S
            c.tube([a,b,d,e,f],[.006*S,.0125*S,.0155*S,.013*S,.003*S],.0015,7,flat=.85,axis=M.D,gn=4,gd=.30,gp=ph[0])
    F=front(c)      # her left temple: the hair starts close beside the face, as its edge shows in photograph 244
    HP=[F.hit(spline(np.array(P,float)/.9,6),True) for P in ([(384,44),(430,72),(490,94),(560,114)],[(391,57),(436,84),(494,107),(560,128)],[(398,69),(441,96),(496,119),(560,141)],[(405,81),(444,106),(497,130),(556,152)],[(410,92),(447,117),(495,142),(550,162)],[(414,103),(449,126),(493,150),(545,171)],[(417,113),(451,135),(491,158),(540,180)],[(420,124),(453,146),(490,168),(532,189)])]      # all found before any is laid, or each would climb on the last
    for i,(q,ok) in enumerate(HP):
        q=q[ok];n_=c.grad(c.F,q,c.c*2);u_=np.linspace(0,1,len(q));c.tube(q+n_*(.004+.004*(i%2))*S,np.interp(u_,[0,.2,.6,1],[.005,.0125,.0135,.004])*S*(1.1 if i%2 else .9),.0015,1,flat=.85,axis=n_[len(n_)//2],gn=4,gd=.30,gp=i*1.7)
    for p,q,r in(((.072,1.726,.022),(.094,1.738,-.004),(.096,1.752,.012)),((.076,1.706,.008),(.098,1.712,-.014),(.103,1.724,.002)),((.078,1.692,-.006),(.097,1.692,-.024),(.103,1.680,-.012))):c.tube([H(*p),H(*q),H(*r)],[.013*S,.013*S,.004*S],.002,7,gn=4,gd=.3)     # the tufts by the far ear, photograph 244
def face(g):
    """eyes, brows, nose and mouth drawn through the camera of her close-up, moved by the small turn that is left between photograph and clay"""
    c=g.c;J=g.J;F=Near(c,cams()['244'],photo(244),own_m);W=dict(eyeR=(390,155),eyeL=(590,163),nose=(510,262),chin=(487,490),earR=(243,235),earL=(712,255));K=list(W);A=np.array([[*W[k],1.] for k in K]);w=np.array([2,2,2,1,.5,.5])[:,None]
    B=F.px(np.array([J[k] for k in K]));T=np.linalg.lstsq(A*w,B*w,rcond=None)[0];z=float(np.linalg.norm(T[0]));L=lambda P:np.c_[np.array(P,float),np.ones(len(P))]@T;f=lambda P,w,d,r=False:F.line(L(P),w,d,r,.002,5)
    for P in([(340,122),(374,100),(414,98),(444,108)],[(558,108),(598,100),(640,106),(666,124)]):f(P,.020,.0025,True)
    for cx,cy,P,q,e in((388,156,[(346,163),(364,142),(390,134),(414,144),(432,166)],[(352,169),(370,183),(396,188),(428,172)],[(342,146),(364,127),(392,120),(422,131),(444,152)]),(585,163,[(545,172),(560,151),(588,142),(612,150),(634,168)],[(552,183),(580,196),(606,191),(630,174)],[(543,156),(564,138),(592,129),(620,141),(643,160)])):
        q0,ok=F.hit(L([(cx,cy)]),True)
        if ok[0]:c.ell(q0[0]-F.D*.017,(.0235,)*3,.008)
        f(e,.009,.0035);f(P,.009,.004,True);f(q,.008,.003,True);a=np.linspace(0,6.6,10);f(np.c_[cx+13*np.cos(a),cy+13*np.sin(a)],.006,.004);f([(cx-3,cy-1),(cx+1,cy),(cx+4,cy+1)],.011,.008)
    f([(448,346),(478,331),(500,337),(520,331),(546,350)],.012,.0012,True);f([(456,374),(495,383),(538,372)],.018,.0025,True);f([(438,358),(468,347),(500,351),(526,349),(554,363)],.008,.005);f([(468,405),(500,413),(532,405)],.022,.005)
    f([(470,274),(482,270)],.012,.010);f([(520,270),(532,273)],.012,.010);f([(456,286),(460,264),(474,250)],.008,.005);f([(547,284),(543,263),(533,250)],.008,.005)
def front(c,a=0,e=0,T=(0,1.25,.5),hw=.62,px=900,d=6.):
    """the clay from a made-up place in front of her, which no photograph shows"""
    t=Near.__new__(Near);t.c=c;t.W=t.H=px;t.im=np.zeros((px,px,3),np.uint8);e=math.radians(e);b=math.radians(a);t.D=V(math.sin(b)*math.cos(e),math.sin(e),math.cos(b)*math.cos(e));t.X=V(math.cos(b),0,-math.sin(b));t.U=np.cross(t.D,t.X);t.P=V(*T)+t.D*d;t.f=px/2/hw*d;t.m=t.f/d;return t
def rotypr(M):
    p=math.asin(max(-1,min(1,M[1,2])));return math.degrees(math.atan2(M[0,2],M[2,2])),math.degrees(p),math.degrees(math.atan2(M[1,0],M[1,1]))
def gap(g,sil,tag=''):
    """how far the clay's outline is from a hand-drawn outline of her in the photograph (cm)"""
    M=g.M;X,Y=np.meshgrid(np.arange(40,1260,2)+.5,np.arange(720,1600,2)+.5);_,ok=M.hit(np.stack([X.ravel(),Y.ravel()],1),True);m=ok.reshape(X.shape).astype(np.uint8);e=(m!=cv2.erode(m,np.ones((3,3))));e[:2]=e[-2:]=0;d=cv2.distanceTransform((~e).astype(np.uint8),cv2.DIST_L2,5)*2/M.m*100;Q=spline(np.array(sil,float),6);v=d[np.clip(((Q[:,1]-720)/2).astype(int),0,d.shape[0]-1),np.clip(((Q[:,0]-40)/2).astype(int),0,d.shape[1]-1)];print(tag,'outline miss cm: median %.1f, 90%% %.1f, worst %.1f at'%(np.median(v),np.percentile(v,90),v.max()),Q[v.argmax()].round().tolist(),flush=True);return v
Z1=lambda P:[(x/2+60,y/2+740) for x,y in P]
Z2=lambda P:[(x/2+560,y/2+740) for x,y in P]
OUT=Z1([(385,400),(372,500),(365,560)])+Z1([(145,830),(135,1010),(190,1110),(290,1190),(420,1235),(500,1225)])+Z1([(540,1290),(620,1370)])
OUT2=Z2([(330,1375),(420,1345),(480,1270),(530,1190),(590,1190),(605,1260),(575,1360),(540,1435)]);OUT3=Z2([(540,1440),(700,1385),(800,1410),(880,1495),(900,1470),(885,1340),(830,1180),(740,1040),(620,965),(500,930)])
OUT4=Z2([(440,860),(520,790),(640,720),(800,620),(900,560),(1060,500)]);OUT5=Z2([(560,300),(640,345),(760,375),(900,388),(1060,390)]);OUT6=Z2([(470,560),(400,640),(300,710),(190,735)]);OUT7=Z2([(360,750),(420,640),(520,540),(610,515)]);OUT8=Z1([(400,362),(480,358),(570,362),(640,390),(700,440),(760,540),(810,630)]);OUT9=Z1([(770,370),(880,345),(1000,335),(1150,325)])
def round_(g,name,n=6,px=420,T=(0,.9,0),d=7.5,pitch=8,hw=1.75):
    """the clay from all round"""
    R=[]
    for i in range(n):
        a=i*360/n;s=g.M;t=Near.__new__(Near);t.c=g.c;t.W=t.H=px;t.im=np.zeros((px,px,3),np.uint8);e=math.radians(pitch);b=math.radians(a);t.D=V(math.sin(b)*math.cos(e),math.sin(e),math.cos(b)*math.cos(e));t.X=V(math.cos(b),0,-math.sin(b));t.U=np.cross(t.D,t.X);t.P=V(*T)+t.D*d;t.f=px/2/hw*d;t.m=t.f/d;R.append(t.look(0,0,px,px,1.)[:,px:2*px])
    k=(n+1)//2;cv2.imwrite(O_+f'out/{name}.jpg',np.vstack([np.hstack(R[:k]),np.hstack(R[k:])]))
LO,HI=np.array((-1.50,-.06,-1.10)),np.array((1.42,2.02,1.52));PAD=.09
def boxes():
    """eight blocks for the whole, then her head and right hand finer still: name, core, grain"""
    m=(LO+HI)/2;B=[]
    for i in range(8):q=np.array([i&1,i>>1&1,i>>2&1]);B.append((str(i),np.where(q,m,LO),np.where(q,HI,m),.0072))
    return B+[('head',np.array((-.66,1.30,.05)),np.array((.26,1.96,1.17)),.0052),('hand',np.array((-1.45,1.05,.80)),np.array((-.86,1.46,1.45)),.0052)]
if __name__=='__main__':
    t=time.time();cell=float(sys.argv[1]);st=sys.argv[2] if len(sys.argv)>2 else 'all';T=lambda w:print(w,round(time.time()-t),flush=True);B={b[0]:b for b in boxes()}
    if st in B:
        _,a,b,cl=B[st];g=Group(cell or cl,a-PAD,b+PAD);print(g.c.n);replay(g,pickle.load(open(O_+'out/m2_ops.pkl','rb')),st=='head');pickle.dump((g.c.F.astype(np.float16),g.c.lo,g.c.c,a,b),open(O_+f'mesh/mermaid2.{st}.tile','wb'),protocol=4)
        if st=='head':cv2.imwrite(O_+'out/m2d.jpg',g.M.look(620,750,860,920,4));F=Near(g.c,cams()['244'],photo(244),own_m);cv2.imwrite(O_+'out/m2e.jpg',F.look(0,0,800,520,1.2))
        if st=='hand':cv2.imwrite(O_+'out/m2f.jpg',g.M.look(1000,880,1230,1030,4))
        if len(st)==1:cv2.imwrite(O_+'out/m2t.jpg',g.M.look(*dict([('4',(620,1120,1080,1560)),('0',(60,1000,720,1500))]).get(st,(60,750,1240,1560)),1.8)[:,int((460 if st=='4' else 660)*1.8):int((460 if st=='4' else 660)*3.6)])
        T('done');sys.exit()
    g=Group(cell);g.rec=Rec(g.c);print(g.c.n,flush=True);g.whale();g.tails();T('beast');details(g);T('scales, sea');small_fish(g);T('fish');g.held();g.rec.mark('body');g.body(1);g.belly();T('body');hand(g);hair(g);g.rec.mark('face');g.rec.mark('crisp');g.c.crisp(1.,.014,.005);g.c.ell((0,-.005,0),(.445,.030,.445),.004);g.c.floor(-.03);T('hair')
    pickle.dump(g.rec.ops,open(O_+'out/m2_ops.pkl','wb'));pickle.dump((g.c.F,g.c.lo,g.c.c,g.m.j,g.m.G),open(O_+'out/m2_all.pkl','wb'),protocol=4)
    [gap(g,o,n) for o,n in((OUT,'back coil'),(OUT8,'great dolphin'),(OUT2,'coil inner'),(OUT3,'coil outer, fin'),(OUT4,'held dolphin below'),(OUT7,'held dolphin above'),(OUT5,'arm top'),(OUT6,'belly'),(OUT9,'far arm'))]
    L=g.M.look(60,750,1240,1560,1.1);cv2.imwrite(O_+'out/m2c.jpg',L[:,1298:2596]);cv2.imwrite(O_+'out/m2o.jpg',L[:,2596:3894]);T('near')
    cv2.imwrite(O_+'out/m2g.jpg',np.hstack([front(g.c,a).look(0,0,900,900,.9)[:,810:1620] for a in(0,50)]))
    if st=='mesh':
        g.c.__dict__.pop('tube',0);me=g.c.mesh(18000,.18,focus=((-.05,1.63,.94),.24,2.0));save('mermaid2',me,O_+'mesh',.014);T('mesh');sys.exit()
    if st=='full':sheet(g,'m2a');round_(g,'m2b');T('done')
