"""The Triton of the Beatty fountain (William McMillan, 1948), east basin, east side. The form is Scan the World's scan (CC BY-NC-SA 4.0, zenodo.org/records/21679621, sealed and
cleaned in stwscan.py), set to its true size, place and heading by points measured in the photographs (out/reg.py: typical miss 1.2 cm). What the scan lost - scales, the rope
along the tails, the ribs of the fins - is cut again, placed through the cameras of photographs 235 and 247 (APK, CC BY 4.0). Same space as his twin's: y up, z the way he faces."""
from mermaid2 import *
import mermaid2 as m2
from numba import njit,prange
Q=np.load(O_+'out/reg.npy');SC=O_+'out/t2_src.npz'   # the cleaned scan as clay, filled solid (out/solid.py)
LO,HI=np.array((-1.30,-.05,-1.06)),np.array((1.50,1.86,1.42))
def cam_t(c,n):return Near(c,cams()[str(n)],photo(n),own_t)
@njit(parallel=True,fastmath=True,cache=True)
def _pull(G,F,lo,c,L,C,s,co,si,tx,ty,tz,y0):
    a,b,d=G.shape
    for i in prange(a):
        for j in range(b):
            for k in range(d):
                x=(lo[0]+i*c-tx)/s;y=(lo[1]+j*c-ty)/s;z=(lo[2]+k*c-tz)/s;u=((x*co-z*si)-L[0])/C;w=((x*si+z*co)-L[2])/C;v=(y-L[1])/C;e=0.
                if u<0:e-=u;u=0.
                if v<0:e-=v;v=0.
                if w<0:e-=w;w=0.
                if u>F.shape[0]-1.001:e+=u-F.shape[0]+1.001;u=F.shape[0]-1.001
                if v>F.shape[1]-1.001:e+=v-F.shape[1]+1.001;v=F.shape[1]-1.001
                if w>F.shape[2]-1.001:e+=w-F.shape[2]+1.001;w=F.shape[2]-1.001
                i0=int(u);j0=int(v);k0=int(w);u-=i0;v-=j0;w-=k0;t=0.
                for p in(0,1):
                    for q in(0,1):
                        for r in(0,1):t+=F[i0+p,j0+q,k0+r]*(u if p else 1-u)*(v if q else 1-v)*(w if r else 1-w)
                G[i,j,k]=(t+e*C)*s
class Tri:
    def __init__(g,cell,lo=LO,hi=HI):
        g.c=c=Clay(lo,hi,cell,.03);z=np.load(SC);F=z['F'].astype(np.float32);s,a,x,y,w=Q;_pull(c.F,F,np.asarray(c.lo,float),float(cell),z['lo'].astype(float),float(z['c']),s,math.cos(a),math.sin(a),x,y,w,0.);del F
        g.A=cam_t(c,235);g.B=cam_t(c,247);g.M=g.A
def synth(c,a,e=8,px=900,T=(0,.85,0),d=7.5,hw=1.55):
    """a made-up camera looking at the clay from bearing a (degrees), e above level"""
    t=Near.__new__(Near);t.c=c;t.W=t.H=px;t.im=np.zeros((px,px,3),np.uint8);e=math.radians(e);b=math.radians(a);t.D=V(math.sin(b)*math.cos(e),math.sin(e),math.cos(b)*math.cos(e));t.X=V(math.cos(b),0,-math.sin(b));t.U=np.cross(t.D,t.X);t.P=V(*T)+t.D*d;t.f=px/2/hw*d;t.m=t.f/d;return t
HV=[(95,5),(50,5),(10,5),(185,10),(275,5),(95,60)]
def sight(c,v):
    """the made-up cameras the strokes were drawn through: letters see the whole group, numbers his head"""
    return synth(c,*HV[v],T=(.03,1.65,1.05),hw=.23) if isinstance(v,int) else synth(c,*dict(a=(95,8),b=(140,8),c=(180,8),d=(235,8),e=(300,8))[v])
TAIL=dict(   # centre line, and half thickness across and along the sheet, of his two tails, read off the clay
 A=([(.10,.74,.16),(.36,.50,.33),(.56,.46,.16),(.713,.435,-.02),(.80,.49,-.02),(.876,.525,.03),(1.026,.508,.121),(1.122,.383,.188),(1.19,.27,.25)],[.22,.33,.28,.20,.18,.16,.123,.115,.09]),
 B=([(-.20,.86,.20),(-.30,.80,.10),(-.408,.66,.04),(-.483,.53,-.06),(-.56,.416,-.21),(-.66,.35,-.41),(-.77,.47,-.535),(-.83,.66,-.48),(-.88,.79,-.37),(-.945,.81,-.215),(-.93,.70,-.08)],[.20,.22,.22,.22,.22,.22,.21,.19,.16,.12,.10]))
FLUKE=dict(A=((1.20,.40,.20),(1.334,.055,.16),(1.004,.117,.004)),B=((-.945,.79,-.06),(-.949,.40,-.158),(-.796,.577,.18)))
KEEP=[('a',[(225,430),(300,480),(358,522)],.085),('a',[(470,552),(520,553),(570,538),(620,530),(675,545)],.058),('a',[(405,545),(440,542),(475,553),(470,580)],.040),('a',[(365,515),(395,545),(425,512),(455,508)],.055),
 ('e',[(165,455),(210,440),(255,438),(282,462)],.060),('d',[(225,470),(262,515),(310,570),(355,630),(382,665)],.060),('c',[(690,405),(740,420),(795,432)],.050),('g_',0,0)][:-1]
def free(g,p):
    """1 on his own skin, 0 where a fish, a hand or a fluke lies on it"""
    if not hasattr(g,'kp'):g.kp=pickle.load(open(O_+'out/t2_keep.pkl','rb'))
    w=np.ones(len(p))
    for Q,r in g.kp:
        for a,b in zip(Q[:-1],Q[1:]):
            t=np.clip(((p-a)@(b-a))/((b-a)@(b-a)),0,1);d=np.linalg.norm(p-a-t[:,None]*(b-a),axis=1);w=np.minimum(w,np.clip((d-r)/.012,0,1))
    return w
def keep(g):
    K=[]
    for v,P,r in KEEP:
        q,ok=sight(g.c,v).hit(np.array(P,float),True);K.append((q[ok],r))
    pickle.dump(K,open(O_+'out/t2_keep.pkl','wb'))
def scales(g,n,size=.054,row=.70,dep=.0078):
    """flat overlapping tongues lapping toward the fin, each with its edge cut round"""
    from scipy.spatial import cKDTree
    c=g.c;C,R=TAIL[n[0]];C,R=(C[:5],R[:5]) if n=='A1' else (C[3:],R[3:]) if n=='A2' else (C,R);Q=spline(np.array(C,float),24);m=len(Q);t=np.linspace(0,1,m);r=np.interp(t,np.linspace(0,1,len(R)),R);D=np.gradient(Q,axis=0);D/=np.linalg.norm(D,axis=1)[:,None];U=np.zeros_like(Q);u=np.cross(D[0],[.3,1,.2])
    for i in range(m):u=u-D[i]*(u@D[i]);u/=np.linalg.norm(u);U[i]=u
    W=np.cross(D,U);L=np.r_[0,np.cumsum(np.linalg.norm(np.diff(Q,axis=0),axis=1))];I=np.argwhere(np.abs(c.F)<3*c.c)
    if not len(I):return
    p=(I*c.c+c.lo).astype(np.float32);d,k=cKDTree(Q).query(p,distance_upper_bound=.6);ok=k<m;I,p,d,k=I[ok],p[ok],d[ok],k[ok];q=d/r[k];lim=1.22 if n=='A1' else 1.75;ok=q<lim;I,p,k,q=I[ok],p[ok],k[ok],q[ok]
    if not len(I):return
    o=p-Q[k];l=L[k]+(o*D[k]).sum(1);a=np.arctan2((o*W[k]).sum(1),(o*U[k]).sum(1))/6.28318+.5;N=max(6,round(6.28*float(np.mean(r))/size));h=l/(size*row);z=np.zeros(len(p));cov=np.zeros(len(p),bool)
    for dr in(1,0):
        w=np.floor(h)-dr;x=((a*N+.5*(w%2))%1-.5)*2;y=h-w;e=1.62-.66*x*x-y;f=(e>0)&~cov;z=np.where(f,.35*y+.25-1.0*np.exp(-(e/.17)**2),z);cov|=f
    gn=c.grad(c.F,p,c.c*2);side=(gn*o).sum(1)/np.maximum(np.linalg.norm(o,axis=1),1e-6);e0=dict(A1=.35,A2=.02,B=.24)[n];e1=dict(A1=.95,A2=.70,B=.93)[n]
    w=np.clip((l/L[-1]-e0*.55)/(e0*.45),0,1)*np.clip((e1-l/L[-1])/.06,0,1)*np.clip((side+.05)/.3,0,1)*np.clip((lim-q)/.2,0,1)*free(g,p)*np.clip((np.linalg.norm((p-[.04,.28,.72])*[1,1,.7],axis=1)-.385)/.02,0,1);c.F[I[:,0],I[:,1],I[:,2]]-=(dep*w*(z-.25)).astype(np.float32)
def ribs(g,n,N=12,dep=.0095,back=.75):
    """the ribbed fin at the end of a tail: ridges spreading from the root, cut on both faces"""
    c=g.c;A,B,C=[np.array(x,float) for x in FLUKE[n]];m=(B+C)/2;D=m-A;H=np.linalg.norm(D);D/=H;W=C-B;W-=D*(W@D);w_=np.linalg.norm(W);W/=w_;n_=np.cross(D,W);O=A-D*back;I=np.argwhere(np.abs(c.F)<3*c.c)
    if not len(I):return
    p=I*c.c+c.lo-O;x=p@D;y=p@W;z=p@n_;f=np.arctan2(y,np.maximum(x,.02));hw=math.atan2(w_/2,H+back);k=(x>back-.06)&(x<H+back+.16)&(np.abs(z)<.20)&(np.abs(f)<hw*1.45);I,x,f,p,z=I[k],x[k],f[k],p[k]+O,z[k]
    if not len(I):return
    s=np.cos(f/hw*N*math.pi);s=np.sign(s)*np.abs(s)**.7;w=np.clip((x-back+.05)/.08,0,1)*free(g,p)*np.clip((.20-np.abs(z))/.05,0,1)*np.clip((1.45-np.abs(f)/hw)/.1,0,1);c.F[I[:,0],I[:,1],I[:,2]]-=(dep*w*(s*.5-.1)).astype(np.float32)
def marks(g,w):
    if w=='skin':
        for n in('A1','A2','B'):scales(g,n)
        for n in 'AB':ribs(g,n)
def on(c,v,P,lift=0.,n=6):
    M=sight(c,v);P=spline(np.array(P,float),n);q,ok=M.hit(P,True);q=q[ok];return q+c.grad(c.F,q,c.c*2)*lift
def rope(c,Q,r=.0105,step=.019):
    Q=snap(c,Q);L=np.r_[0,np.cumsum(np.linalg.norm(np.diff(Q,axis=0),axis=1))];m=max(8,int(L[-1]/(step/4)));Q=np.stack([np.interp(np.linspace(0,L[-1],m),L,Q[:,i]) for i in range(3)],1);a=np.arange(m);e=np.clip(np.minimum(a,m-1-a)/12,0,1);c.tube(Q,(r*(1+.17*np.cos(a*math.pi/2))*e+.002),.003,1)
LOCK={0:[[(500,200),(380,262),(240,330),(115,445)],[(470,232),(360,292),(250,362),(130,468)],[(430,188),(300,240),(180,332),(92,425)],[(480,262),(580,272),(680,312),(752,392)],[(470,300),(560,312),(655,352),(742,432)],[(150,500),(120,580),(62,670)],[(200,482),(170,560),(130,650),(110,705)],[(352,215),(262,232),(200,300),(150,380)]],
 2:[[(520,240),(560,330),(610,400),(640,478)],[(580,222),(640,300),(672,400),(672,468)],[(620,212),(690,290),(700,370)],[(470,240),(440,350),(470,480),(440,640),(425,738)],[(440,240),(400,340),(425,500),(470,640),(450,742)],[(510,235),(500,330),(480,420),(500,560),(480,700)],[(400,262),(280,282),(160,332),(75,425)],[(392,330),(280,342),(160,392),(65,500)],[(400,402),(300,422),(180,472),(75,580)],[(400,480),(320,522),(200,572),(115,650)],[(370,560),(300,590),(210,640),(160,720)]],
 3:[[(140,215),(250,225),(400,238),(550,252),(680,292),(765,360)],[(150,272),(280,286),(420,300),(560,312),(690,347),(788,430)],[(200,322),(300,345),(430,360),(570,372),(690,402),(800,490)],[(290,382),(400,400),(520,411),(650,432),(740,472),(808,550)],[(330,450),(440,456),(560,462),(670,482),(750,522),(806,610)],[(480,502),(580,502),(680,522),(750,572),(788,660)],[(500,562),(600,562),(690,592),(748,642),(768,720)],[(480,622),(580,612),(670,642),(730,702),(748,770)],[(372,715),(450,692),(550,682),(640,712),(710,780)],[(420,758),(520,742),(610,752),(690,810)]],
 4:[[(85,560),(200,502),(330,422),(440,362),(560,332)],[(92,680),(190,622),(300,532),(420,432),(540,382)],[(150,760),(300,662),(400,562),(480,472),(560,422)],[(330,800),(420,702),(490,592),(550,492),(612,442)],[(700,420),(672,540),(610,680),(540,800)],[(640,440),(600,560),(530,690),(450,810)],[(120,420),(230,380),(340,312),(460,282)],[(740,420),(760,560),(720,680)]],
 5:[[(500,200),(420,210),(330,260),(260,350),(170,470)],[(560,230),(480,300),(400,430),(300,560),(180,640)],[(600,300),(530,400),(450,520),(330,620)],[(450,170),(340,190),(250,270),(200,380)],[(660,300),(620,420),(530,530),(420,610)]]}
def head(g):
    """hair in long combed locks, as in photographs 235 and 247; eyes, brows and mouth cut in again"""
    c=g.c;rg=np.random.default_rng(6);A=[]
    even=lambda P,n=40:np.stack([np.interp(np.linspace(0,1,n),np.linspace(0,1,len(P)),np.array(P,float)[:,i]) for i in(0,1)],1)
    for v,L in LOCK.items():
        for i,P in enumerate(L):
            A.append((on(c,v,P,0,8),i))
            if (v,i) in((2,6),(2,7),(2,8),(2,9),(2,3))+tuple((3,k) for k in range(9))+tuple((4,k) for k in range(3))+tuple((5,k) for k in range(4)):A.append((on(c,v,(even(P)+even(L[i+1]))[::5]/2,0,4),i+.5))
    for Q,i in A:
        if len(Q)<6:continue
        Q=snap(c,Q);N_=c.grad(c.F,Q,c.c*2);u=np.linspace(0,1,len(Q));r=np.interp(u,[0,.12,.6,1],[.003,.0115,.0125,.003]);c.tube(Q+N_*(-r*.30)[:,None],r,.0015,1,flat=.85,axis=N_[len(N_)//2],gn=4,gd=.36,gp=rg.random()*6.28)
    M=sight(c,0)
    def skin(P):      # a smooth line on the face under these pixels
        q=M.hit(spline(np.array(P,float),6),True)[0];t=np.linspace(-1,1,len(q));return np.stack([np.polyval(np.polyfit(t,q[:,i],3),t) for i in range(3)],1)
    def line(P,w,d,ridge=False,X=None):
        q=skin(P) if X is None else X;t=np.linspace(0,1,len(q));e=np.clip(np.minimum(t,1-t)*4,.12,1);r=w/2;c.tube(q+M.D*((d*e-r) if ridge else (r-d*e))[:,None],r*e**.5,.003,1,sub=not ridge)
    for P in([(205,480),(262,460),(330,468),(395,505)],[(418,440),(480,404),(550,398),(625,430)]):line(P,.022,.005,True)
    for (x,y),U_,L_,E in(((336,556),[(274,566),(302,535),(345,527),(392,560)],[(274,568),(312,590),(354,588),(392,562)],[(276,546),(310,515),(354,508),(400,536)]),((530,495),[(452,510),(488,472),(545,464),(600,492)],[(452,512),(500,534),(552,527),(600,494)],[(448,490),(486,449),(546,441),(610,464)])):
        q=M.hit(np.array([(x,y)],float),True)[0][0];a=(np.array(U_,float)+np.array(L_))/2;c.tube(skin(a)+M.D*.004,np.interp(np.linspace(0,1,13),[0,.3,.7,1],[.003,.0125,.0125,.003])[np.linspace(0,12,len(skin(a))).round().astype(int)],.002,1,sub=True);R_=.040;o=q-M.D*(R_+.0035);c.ell(o,(R_,)*3,.0015)
        def ball(P,h):
            d=M.dirs(spline(np.array(P,float),6));d=d/np.linalg.norm(d,axis=1)[:,None];b=(o-M.P)@d.T;g2=((M.P-o)**2).sum()-b*b;t=b-np.sqrt(np.maximum((R_+h)**2-g2,0));return M.P+d*t[:,None]
        line(E,.009,.005);n_=len(ball(U_,0))
        for P,r,h in((U_,.0052,.0015),(L_,.0042,.0005)):b=ball(P,h);k=skin(P);u=((b-k)@M.D>0)[:,None];c.tube(np.where(u,b,k),np.full(len(b),r)*np.interp(np.linspace(0,1,len(b)),[0,.15,.85,1],[.5,1,1,.5]),.002,1)
        a=np.linspace(0,6.5,10);X=ball(np.c_[x+4+16*np.cos(a),y-2+16*np.sin(a)],0);c.tube(X,np.full(len(X),.0034),.001,1,sub=True);X=ball([(x+2,y-3),(x+4,y-2),(x+6,y-1)],0);c.tube(X,np.full(len(X),.0050),.001,1,sub=True)
    line([(398,772),(445,745),(495,735),(562,712)],.014,.011);line([(412,792),(460,778),(520,760),(552,735)],.017,.003,True);line([(425,750),(470,724),(520,713),(562,706)],.013,.003,True)
    for P in([(425,650),(436,658),(450,660)],[(498,645),(512,636),(524,622)]):line(P,.014,.010)
def fishes(g):
    c=g.c;f=lambda v,P,w,d,r=False:c.score(on(c,v,P,0,1),w,d,.0015,6,ridge=r)
    for e in((408,545),(417,550),(427,555),(437,559),(447,563),(456,568),(462,577),(463,585),(465,593)):f('a',[(484,553),((484+e[0])/2+3,(553+e[1])/2-4),e],.008,.005)     # near shark: tail, gills, fins
    for x in(655,661,667):f('a',[(x,524),(x+3,532),(x+1,543)],.005,.004)
    f('a',[(500,549),(560,536),(620,531),(660,532)],.007,.003)
    for a,b in(((618,560),(624,570)),((622,558),(632,566)),((628,556),(640,562))):f('a',[a,b],.006,.004)
    for a,b in(((633,516),(634,502)),((638,516),(638,501)),((643,518),(641,503))):f('a',[a,b],.006,.004)
    for e in((222,452),(226,470),(222,490),(230,508),(238,520)):f('d',[(262,512),((262+e[0])/2+2,(512+e[1])/2+3),e],.008,.005)            # far fish
    f('d',[(268,520),(300,572),(345,630),(375,662)],.007,.003)
    for a,b in(((318,545),(326,531)),((322,550),(331,536)),((300,605),(272,606)),((302,611),(276,614))):f('d',[a,b],.006,.004)
def calm_(g,sig=.011):
    """the scan's own ripples taken out of the broad skins; head, hands, fish and the sea at the foot stay as they are"""
    from scipy.ndimage import gaussian_filter
    c=g.c;G=gaussian_filter(c.F,sig/c.c);I=np.argwhere(np.abs(c.F)<2.6*c.c)
    if not len(I):return
    p=I*c.c+c.lo;w=np.ones(len(p))
    for q,r in(((.03,1.65,1.07),.24),((-1.05,1.25,.98),.20),((1.22,1.30,1.12),.24)):w=np.minimum(w,np.clip((np.linalg.norm(p-np.array(q),axis=1)-r)/.06,0,1))
    w*=free(g,p)*np.clip((p[:,1]-.30)/.08,0,1) if 1 else 1;i=tuple(I.T);c.F[i]=(c.F[i]*(1-w)+G[i]*w).astype(np.float32)
def details(g):
    c=g.c;keep(g);g.rec.mark('calm');calm_(g);g.rec.mark('skin');marks(g,'skin')
    for v,P in(('a',[(330,655),(347,621),(378,602),(415,595),(450,603),(474,626),(482,655)]),('d',[(500,640),(487,590),(498,545),(528,516),(562,518)])):rope(c,on(c,v,P,0,8))
    for v,P in(('a',[(468,562),(486,588),(494,625),(484,655)]),):
        for dx in(0,7):c.score(on(c,v,[(x+dx,y) for x,y in P],0,2),.007,.004,.002,5)
    fishes(g);head(g)
def again_(g,ops):
    c=g.c
    for o in ops:
        if o[0]=='skin':marks(g,'skin')
        elif o[0]=='calm':calm_(g)
        else:
            n,a,k,R,off=o;c.frame(off,R);getattr(c,n)(*a,**k)
    c.frame()
PAD=.08
TL=[(f'{i}{j}{k}',LO+np.array([i,j,k])*(HI-LO)/2,LO+np.array([i+1,j+1,k+1])*(HI-LO)/2,.0062) for i in(0,1) for j in(0,1) for k in(0,1)]+[('heads',np.array((-.24,1.40,.78)),np.array((.30,1.86,1.32)),.0046),('tailfinA',np.array((.90,-.05,-.06)),np.array((1.42,.56,.40)),.0050),('tailfinB',np.array((-1.12,.34,-.28)),np.array((-.70,.88,.26)),.0050)]
if __name__=='__main__':
    t=time.time();cell=float(sys.argv[1]);st=sys.argv[2] if len(sys.argv)>2 else 'all';T=lambda w:print(w,round(time.time()-t),flush=True);B={b[0]:b for b in TL}
    if st in B:
        _,a,b,cl=B[st];g=Tri(cell or cl,a-PAD,b+PAD);print(g.c.n);again_(g,pickle.load(open(O_+'out/t2_ops.pkl','rb')));pickle.dump((g.c.F.astype(np.float16),g.c.lo,g.c.c,a,b),open(O_+f'mesh/triton2.{st}.tile','wb'),protocol=4)
        if st=='heads':cv2.imwrite(O_+'out/t2d.jpg',np.hstack([sight(g.c,i).look(0,0,900,900,.8)[:,720:1440] for i in(0,2,3)]))
        T('done');sys.exit()
    g=Tri(cell);g.rec=Rec(g.c);print(g.c.n,flush=True);details(g);g.c.ell((0,-.005,0),(.445,.030,.445),.004);g.c.floor(-.03);T('cut');pickle.dump(g.rec.ops,open(O_+'out/t2_ops.pkl','wb'))
    cv2.imwrite(O_+'out/t2a.jpg',g.A.look(330,620,1130,1460,1.2)[:,:1920]);cv2.imwrite(O_+'out/t2b.jpg',g.B.look(780,500,1240,880,2.)[:,:1840]);cv2.imwrite(O_+'out/t2c.jpg',np.hstack([synth(g.c,a,8).look(0,0,900,900,1.)[200:840,940:1760] for a in(180,275)]))
    if st=='mesh':g.c.__dict__.pop('tube',0);me=g.c.mesh(18000,.18,focus=((.03,1.65,1.07),.22,2.0));save('triton2',me,O_+'mesh',.014);T('mesh')
