"""The three admirals on the north wall of Trafalgar Square, bronze busts somewhat over life: Jellicoe (Wheeler), Beatty (McMillan), Cunningham (Belsky).
Cameras were solved with the granite piers (fit/pier.py), faces from marks in all the photographs (fit/adface.py); uniform, orders and cloak are laid on along pixel paths through those cameras.
x to his left, y up from the granite seat, z forward from the face of the shaft, metres.   busts.py jellicoe|beatty|cunningham cell [tris] [new]"""
from headkit import *
import adheads
from dress import *
from persight import PS
from boudwomen import hose
import pickle,time,cv2
ROOT=os.path.normpath(os.path.dirname(os.path.abspath(__file__))+'/../..');SV=json.load(open(ROOT+'/tools/fit/pier.json'))
BOX=dict(jellicoe=((-.47,-.01,-.02),(.48,1.06,.72)),beatty=((-.50,-.01,-.02),(.50,1.10,.62)),cunningham=((-.46,-.03,-.02),(.46,1.08,.66)))
PH=dict(jellicoe=('218','219','221','222'),beatty=('224','227','226','228'),cunningham=('231','233','234','230'))
# ---- small things in bronze
def out(c,P,l,F=None,n=3):
    F=c.F if F is None else F;P=np.array(P,float)
    for _ in range(n):d=c.at(F,P);P=P+c.grad(F,P,c.c*2)*np.clip(l-d,-.02,.02)[:,None]*.8
    return P
def rope(c,P,r,step=.80,turn=42,n=6):
    """a plaited cord: short lobes set slantwise, left and right by turns"""
    P=spline(np.array(P,float),12);s=np.r_[0,np.cumsum(np.linalg.norm(np.diff(P,axis=0),axis=1))];m=max(3,int(s[-1]/(r*step)));t=np.linspace(0,s[-1],m);Q=np.column_stack([np.interp(t,s,P[:,i]) for i in range(3)]);T=np.gradient(Q,axis=0);T/=np.linalg.norm(T,axis=1,keepdims=True)
    c.tube(Q,r*.55,r*.1,1)
    for i,(q,d) in enumerate(zip(Q,T)):
        g=1 if i%2 else -1;z=V(0,0,1.);a=np.cross(z,d);a/=np.linalg.norm(a)+1e-9;ang=np.radians(turn)*g;u=d*math.cos(ang)+a*math.sin(ang);p=q+a*g*r*.36;c.tube([p-u*r*.72,p,p+u*r*.72],[r*.34,r*.52,r*.34],r*.08,3)
def disc(c,A,p,r,h=.006,ring=True,boss=.35):
    q=A.at(p);n=c.grad(c.F,q[None],c.c*3)[0];n=nrm(n+V(0,0,1.5));u=nrm(np.cross(V(0,1.,0),n));v=np.cross(n,u);P=lambda R:[q+(u*math.cos(a)+v*math.sin(a))*R+n*h*.6 for a in np.linspace(0,6.283,21)]
    Rm=np.column_stack([u,v,n]);f=(c.off.copy(),c.R.copy());c.frame(q,Rm);c.frame(*f);c.sheet(np.array([[q+(u*math.cos(a)+v*math.sin(a))*R+n*h*.2 for a in np.linspace(0,6.283,25)] for R in(r*.05,r*.5,r*.9)]),h*.8,.0006)
    if ring:c.tube(P(r*.86),r*.13,.0006,1)
    if boss:c.ell(q+n*h,(r*boss,)*3,.001)
    return q,u,v,n
def star(c,A,p,r,k=8,h=.010,rot_=0.,rays=5,inner=.45,centre=.30):
    """breast star: k bundles of rays cut in wedges, ringed centre"""
    q=A.at(p);n=c.grad(c.F,q[None],r*.5)[0];n=nrm(n+V(0,0,2.5));u=nrm(np.cross(V(0,1.,0),n));v=np.cross(n,u)
    for i in range(k):
        for j in range(rays):
            b=(j-(rays-1)/2)/rays;a=rot_+(i+b*.95)/k*6.283;L=r*(1-.55*abs(b)*2*(1-inner));e=u*math.cos(a)+v*math.sin(a);c.tube([q+e*r*.18+n*h*.5,q+e*L*.6+n*h*.45,q+e*L+n*h*.1],[r*.09,r*.085,r*.03],.0006,3)
    f=(c.off.copy(),c.R.copy());c.frame(q,np.column_stack([u,v,n]));c.frame(*f);c.sheet(np.array([[q+(u*math.cos(a)+v*math.sin(a))*R+n*h*.5 for a in np.linspace(0,6.283,25)] for R in(r*.02,r*centre*.6,r*centre*1.15)]),h*.8,.0006);c.tube([q+(u*math.cos(a)+v*math.sin(a))*r*centre+n*h*1.25 for a in np.linspace(0,6.283,21)],r*.055,.0006,1);c.ell(q+n*h*1.2,(r*.14,)*3,.001)
def cross(c,A,p,r,h=.008,crown=True):
    """a cross of four splayed arms, with the small crown it hangs from"""
    q=A.at(p);n=nrm(c.grad(c.F,q[None],r*.5)[0]+V(0,0,2.));u=nrm(np.cross(V(0,1.,0),n));v=np.cross(n,u)
    for i in range(4):
        a=i*1.5708;e=u*math.cos(a)+v*math.sin(a);w=np.cross(n,e);c.sheet(np.array([[q+e*r*(.12+.88*s)+w*r*t_*(.10+.38*s)-e*r*.14*(1-abs(t_))*s*(s>.9)+n*h*(.7-.25*abs(t_)) for t_ in np.linspace(-1,1,7)] for s in np.linspace(0,1,8)]),h*.5,.0006)
        b=a+.785;e=u*math.cos(b)+v*math.sin(b);c.tube([q+e*r*.25+n*h*.3,q+e*r*.62+n*h*.3],[r*.10,r*.05],.0006,2)
    c.tube([q+(u*math.cos(a)+v*math.sin(a))*r*.30+n*h*1.1 for a in np.linspace(0,6.283,19)],r*.07,.0006,1);c.ell(q+n*h,(r*.2,r*.2,h*.5),.001)
    if crown:
        for t_ in(-.22,0,.22):c.ell(q+v*r*1.28+u*r*t_+n*h*.6,(r*.13,r*.17,h*.7),.001)
        c.tube([q+v*r*1.10-u*r*.28+n*h*.6,q+v*r*1.10+u*r*.28+n*h*.6],r*.06,.0006,1)
def medals(c,A,ribs,row,n,r,lines=12):
    """ribbon bar given by its outline, a row of overlapping discs under it"""
    A.patch(ribs,.0055,n=1,roll=.0015);a,b=np.array(ribs[0],float),np.array(ribs[1],float);d,e=np.array(ribs[-1],float),np.array(ribs[2],float)
    for i in range(1,lines):t=i/lines;A.line([a+(b-a)*t,(a+(b-a)*t+d+(e-d)*t)/2,d+(e-d)*t],.0045,.0030)
    R=spline(np.array(row,float),8);R=R[np.linspace(0,len(R)-1,n).astype(int)]
    for i,p in enumerate(R[::-1]):disc(c,A,tuple(p),r,.0065,True,.38)
def ridge(c,A,path,w,h,skew=.0,F=None,o=.004,flat=.55,back=.05,t=.0085,wob=0.,seed=1,dip=.30,over=True):
    """a fold of heavy cloth hung along a pixel path, a shell with its edges turned under: w half widths (px), h heights over the body (m), skew: where its crest lies (-1 left of the path, 1 right)"""
    nu,nv=110,31;P=spline(np.array(path,float),14);l=np.r_[0,np.cumsum(np.linalg.norm(np.diff(P,axis=0),axis=1))];s=np.linspace(0,1,nu);P=np.column_stack([np.interp(s*l[-1],l,P[:,i]) for i in(0,1)]);f=lambda x:np.interp(s,np.linspace(0,1,len(np.atleast_1d(x))),np.atleast_1d(x).astype(float));W,H=gaussian_filter(f(w),4,mode='nearest'),gaussian_filter(f(h),4,mode='nearest');T=np.gradient(P,axis=0);T/=np.linalg.norm(T,axis=1,keepdims=True);N_=np.column_stack([-T[:,1],T[:,0]])
    Z_=[]
    for g in(-.5,0,.5):
        q,ok=A.hit(P+N_*(W*g)[:,None],F);z=np.where(ok,q[:,2],np.nan);k=np.flatnonzero(ok);Z_.append(np.interp(np.arange(nu),k,z[k]) if len(k) else np.full(nu,.3))
    zb=gaussian_filter(np.median(Z_,0),7,mode='nearest');G=np.zeros((nu,nv,3));r=np.random.default_rng(seed);ph=r.uniform(0,6,4)
    for j in range(nv):
        a=(-.12+1.24*j/(nv-1))*math.pi;g=-math.cos(a);d=math.copysign(abs(math.sin(a))**flat,math.sin(a));g=g*(1-.10*(d<0));g=g+skew*(1-g*g)*.6;e=wob*np.sin(s*17+g*3+ph[0])+wob*.6*np.sin(s*31-g*4+ph[1]);z=zb+(H+e*min(1,max(0,d)))*(d if d>0 else 0)+(back*d*2.2 if d<0 else 0)-dip*H*math.exp(-((g-.12)/.42)**2)*(d>0)
        G[:,j]=A.on(P+N_*(W*g)[:,None],z)
    def close(r0,go):      # the end: laid back over the shoulder, or tapering into the body
        m=r0.mean(0);return [m+(r0-m)*(1-.10*i if go else math.cos(i*.36))+(V(0,[0,.006,-.004,-.03,-.07][i],-.040*i) if go else V(0,0,-.022*i)) for i in(1,2,3,4)]
    G=np.array(close(G[0],over)[::-1]+list(G)+close(G[-1],False));c.sheet(G,t,.001);G=G[4:-4];m=G[:,nv//2]-V(0,0,1)*(H*.55)[:,None];c.tube(m[3:-3:6],np.minimum(H*.5,W/A.f*np.linalg.norm(m-A.O,axis=1)*.6)[3:-3:6],.004,2)
from scipy.spatial import cKDTree
def epaul(c,F0,C,g,o,rx=.060,len_=.11,k=1.35,strap=None,thin=1.):
    """fringed epaulette: cushion, twisted rim, two rows of bullion; strap: its line from the collar"""
    o=nrm(V(*o));f=nrm(np.cross(o,(0,1,0))*g);C=V(*C)
    if strap is not None:
        S=np.array(strap,float);T=np.gradient(S,axis=0);R=np.array([[p+f*w*.040+V(0,.010*(1-w*w),0) for w in np.linspace(-1,1,9)] for p in spline(S,5)]);c.sheet(R,.011,.001)
        for w in(-.8,-.3,.3,.8):c.tube([p+f*w*.038+V(0,.017-.008*w*w,0) for p in S],.0060,.001,4,gn=3,gd=.35)
    c.ell(C+V(0,.004,0),(rx*.96,.018*thin,rx*1.05),.006)
    for n,r,l in((23,rx*1.02,len_),(17,rx*.80,len_*.7)):
        for i in range(n):
            a=(i/(n-1)-.5)*4.1;e=o*math.cos(a)*(1. if abs(a)<1.57 else .7)+f*math.sin(a)*1.08;p=C+e*r;Q=spline(np.array([C+e*(r-.014)+V(0,.006,0),p]+[p+e*.006+V(0,-.014-l*q,0) for q in(0,.33,.66,1)]),3)
            for _ in range(3):d=c.at(F0,Q);Q=Q+np.where(d<.006,.006-d,0)[:,None]*(e*.8+c.grad(F0,Q,c.c*2)*.2)
            c.tube(Q,.0098*rx/.060*.92,.0003,1)
            for q in spline(Q[3:],2)[::2]:c.ell(q,(.0118*rx/.060*.92,.0036,.0118*rx/.060*.92),.0005)
    c.tube([C+(o*math.cos(a)*(1. if abs(a)<1.57 else .7)+f*math.sin(a)*1.08)*rx*.92+V(0,.008,0) for a in np.linspace(-2.05,2.05,33)],.0115*rx/.060,.001,1,gn=3)
def collar(c,C,tilt,r0,r1,y0,y1,gap,vee=0.,t=.0065,lace=True):
    """standing collar round the neck, open in front by gap (radians each side) widening upwards by vee"""
    rows=[]
    for q in np.linspace(0,1,9):
        g=gap+vee*q;rows.append([V(C[0]+math.sin(a)*(r0[0]+(r1[0]-r0[0])*q),y0+(y1-y0)*q+tilt*q*(1-math.cos(a))*.5+.012*(1-math.cos(a))*.5*(1-q),C[1]+math.cos(a)*(r0[1]+(r1[1]-r0[1])*q)) for a in np.linspace(g,2*math.pi-g,81)])
    R=np.array(rows);c.sheet(R,t,.001);n=R-np.array([C[0],0,C[1]])*[1,0,1];n[...,1]=0;n/=np.linalg.norm(n,axis=2,keepdims=True);O=R+n*t
    for q in(.97,.80):i=min(8,int(q*8));c.tube(O[i],.0038,.0006,1)
    c.tube(O[0]+[0,.004,0],.0040,.0006,1)
    for e in(0,-1):c.tube(O[:,e],.0036,.0006,1)
    if lace:       # oak leaves and a wavy stem in the field
        for side in(1,-1):
            A_=lambda u,v:O[int(np.clip(v,0,1)*8)][int(np.clip(u,0,1)*80) if side>0 else 80-int(np.clip(u,0,1)*80)]
            c.tube([A_(u,.40+.16*math.sin(u*60)) for u in np.linspace(.01,.24,22)],.0032,.0006,2)
            for i in range(9):u=.015+i*.027;v=.40+.26*(1 if i%2 else -1);p=A_(u,v);q_=A_(u+.018,v+.10*(1 if i%2 else -1));c.tube([p,(p+q_)/2,q_],[.0035,.0062,.002],.0008,3,flat=.6)
    return O
# ---- trunk and head
BACK=dict(jellicoe=-.008,beatty=.190,cunningham=.072)
def setback(h,n):
    """all cameras stand in front, so depth is loose: the head is moved back along the sight line, growing by as much as distance takes"""
    O=np.array(SV['C'][PH[n][0]][:3]);d=h.t-O;k=1+BACK[n]/np.linalg.norm(d);h.t=O+d*k;h.s*=k
def trunk(n,cell,coat=.016,arm=.10,arms=True,fore=.10):
    K=[3,4,5,6]
    Z=np.load(ROOT+f'/tools/fit/face_{n}.npz');s=float(Z['s']);t=Z['t'];c=Clay(*BOX[n],cell,.03);off=t-s*V(0,1.63,.05);off[2]+=dict(jellicoe=-.03,beatty=-.02,cunningham=-.02)[n]
    P={'arm.R':(-arm,-1,.03),'arm.L':(arm,-1,.03),'fore.R':(-arm*.7,-1,fore),'fore.L':(arm*.7,-1,fore),'spine':(0,0,0)};m=Man(c,P,scale=s,at=off,sex='male',age='young',muscle='averagemuscle',more={'measure-waist-circ-incr':.35});A=m.pad({3:coat,4:coat,5:coat,6:coat});A=gaussian_filter(np.clip(A,-.05,.05),.012/cell*1.2);c.F=np.where(np.isin(m.L,K),A,1e3).astype(np.float32);c.F=np.where(gaussian_filter(np.isin(m.L,K).astype(np.float32),1.)>.5,c.F,1e3).astype(np.float32);
    if arms is not True:      # trunk alone, its jagged seams worn round
        from scipy.ndimage import distance_transform_edt as edt
        q=lambda b:(edt(~b)-edt(b))*cell
        b=c.F<0;X=np.arange(b.shape[0])*cell+BOX[n][0][0];b[np.abs(X-t[0])>arms]=False;b=q(q(b)<-.035)<.035;b[:,int((t[1]-s*.165-BOX[n][0][1])/cell):]=False;c.F=gaussian_filter(np.clip(q(b),-.06,.06),.010/cell).astype(np.float32);F=c.F;F[F>=.05]=.06
    return c,m,np.array(m.L)
def union(c,o):c.F=np.minimum(c.F,o.F[:c.n[0],:c.n[1],:c.n[2]]).astype(np.float32)
def clip(c,A,poly,n=3):
    """keep only what the camera sees inside the outline"""
    I=np.argwhere(c.F<.06);P=I*c.c+c.lo;e=A.inside(poly,P,n);i=tuple(I.T);c.F[i]=np.maximum(c.F[i],e).astype(np.float32);F=c.F;F[F>=.06]=np.maximum(F[F>=.06],.06)
def block(c,x0,x1,y0,y1,z0,z1,top=(0,0),b=.004):
    """a tapering block: top pulls its upper edge in by (x,z)"""
    X=[(np.arange(c.n[i])*c.c+c.lo[i]) for i in range(3)];x,y,z=np.meshgrid(*X,indexing='ij',sparse=True);q=np.clip((y-y0)/(y1-y0),0,1);f=np.maximum(np.maximum(np.abs(x-(x0+x1)/2)-(x1-x0)/2+top[0]*q,np.abs(z-(z0+z1)/2)-(z1-z0)/2+top[1]*q),np.maximum(y-y1,y0-y));return f
def views(c,n):return {k:PS(c,SV['C'][k],SV['sz'][k],f'{ROOT}/refs/{k}.jpg') for k in PH[n]}
def sights(h,n):return h.sights(SV['C'],SV['sz'],PH[n],ROOT+'/refs')
def hairline(h,f,dep=.0):pass
def cap(h,line,thick,F=None):
    """hair as a close mass over the skull: line(x,y,z)>0 inside the hair (metres from its edge)"""
    c=h.c;X,Y,Z=[(np.arange(c.n[i])*c.c+c.lo[i]) for i in range(3)];x,y,z=np.meshgrid(X,Y,Z,indexing='ij',sparse=True);e=line(x,y,z);return (h.body-thick*np.clip(e/.012,0,1)+np.where(e<0,.05,0)).astype(np.float32)
# ---- Jellicoe
def head_j(cell):
    h=Head(ROOT+'/tools/fit/face2_jellicoe.npz',cell,low=1.44,more={'head-age-incr':.85},eyeset=dict(wide=(.0002,.0004),fold=.0026,bag=.0018,hood=.0014),lipset=dict(full=(.0008,.0016),gap=.0026));c=h.c;h.brows(.0005,.0002,False,frown=.0005);S=sights(h,'jellicoe')['218']
    for g,w,d in(([(628,178),(648,176),(668,174)],.007,.0009),([(622,166),(648,164),(676,160)],.007,.0008),([(630,190),(645,188)],.006,.0006),([(652,204),(651,222)],.005,.0010),([(608,268),(604,290),(606,306)],.010,.0008),([(700,268),(710,288),(706,304)],.009,.0008),([(610,256),(622,262),(636,258)],.006,.0006)):S.line(g,w,d)
    F=c.F.copy();e=lambda x,y,z:np.minimum(np.maximum(.055-z+.0*y-.25*np.clip(1.75-y,0,.1),0)+np.minimum(0,.055-z),y-1.655-.55*np.maximum(z,0))
    H=cap(h,e,.0070);c.F=np.minimum(c.F,H);g=np.random.default_rng(3);B=c.F.copy()
    for s in(1,-1):
        for i in range(46):
            z0=g.uniform(-.07,.045);y0=g.uniform(1.665,1.79);p=V(s*.10,y0,z0);Q=[]
            for k in range(5):Q.append(h.lay(B,(s*(.11),y0-k*.006-.25*k*.004,z0-k*.011),.0006))
            strand(c,Q,.0036,.0006,.5,0,0)
    c.crisp(.5,.006,.002);return h
def jellicoe(c,m,L):
    v=views(c,'jellicoe');A=v['218'];B0=c.F.copy();ar=np.isin(L,[5,6])
    for g,P in((-1,[V(-.16,.500,.27),V(-.28,.475,.27),V(-.42,.430,.28)]),(1,[V(.16,.500,.27),V(.28,.480,.27),V(.42,.455,.28)])):c.tube(P,[.11,.115,.118],.05,4,flat=1.05)
    clip(c,A,[(500,330),(432,385),(405,425),(405,443),(356,450),(325,575),(335,590),(412,605),(420,640),(440,665),(470,690),(485,715),(505,735),(512,790),(750,790),(752,765),(770,752),(800,700),(815,690),(850,680),(875,650),(912,640),(920,625),(900,575),(920,565),(935,545),(930,520),(905,455),(850,445),(810,417),(775,420),(700,385),(690,330)],1)
    X=[(np.arange(c.n[i])*c.c+c.lo[i]) for i in range(3)];x,y,z=np.meshgrid(*X,indexing='ij',sparse=True);c.F=np.maximum(c.F,np.maximum(.10-z,0)+np.where(z<.10,0,-1)).astype(np.float32);c.F=np.maximum(c.F,.095+.0*y-z).astype(np.float32);c.F=np.maximum(c.F,.17-y).astype(np.float32)
    F0=c.F.copy();return v,F0
def finish_j(c,v,F0):
    A=v['218']
    # uniform under the cloak
    collar(c,(.012,.322),.030,(.098,.102),(.088,.090),.555,.652,.07,.10)
    for p in((567,447),(691,453)):disc(c,A,p,.0155,.006,True,.45)
    A.line([(633,440),(632,470),(636,560),(640,620)],.010,.003)
    cross(c,A,(637,498),.036);medals(c,A,[(664,474),(806,486),(810,512),(664,497)],[(682,520),(720,522),(760,528),(800,534)],7,.021,11)
    star(c,A,(782,588),.050,8,.011);star(c,A,(700,604),.022,6,.007);disc(c,A,(704,552),.017,.005,True,.3)
    at=lambda P,l:out(c,np.array([A.at(p) for p in P]),l,F0)
    rope(c,at([(516,506),(524,484),(552,474),(568,488),(550,500),(530,512),(540,540)],.010),.0125);rope(c,at([(524,520),(536,500),(560,500),(566,492)],.018),.0105);rope(c,at([(536,512),(545,530),(548,552)],.014),.0115)
    for P,r in(([(570,490),(574,510),(576,530)],.005),([(588,485),(597,505),(608,530)],.008)):c.tube(at(P,.010),r,.001,4)
    for q,(x0,y0,x1,y1) in enumerate(((576,515,578,553),(590,490,602,515))):
        for i in range(6):t_=i/5;p=at([(x0+(x1-x0)*t_,y0+(y1-y0)*t_)],.011)[0];c.ell(p,(.016,.0062,.012),.001)
    c.tube(at([(578,553),(580,572)],.008),.0045,.001,1);c.ell(at([(614,545)],.012)[0],(.017,.015,.014),.001);c.tube(at([(617,555),(622,580),(630,605)],.010),[.011,.014,.010],.001,3)
    # shoulder straps
    for P in([(478,445),(505,436),(535,424)],[(712,426),(750,442),(796,458)]):A.patch([(P[0][0],P[0][1]+4),P[1],P[2],(P[2][0]+2,P[2][1]-12),(P[1][0],P[1][1]-16),(P[0][0]-1,P[0][1]-12)],.008,n=2,roll=.002)
    U=np.minimum(gaussian_filter(np.clip(F0,-.08,.08),.014/c.c),1e3).astype(np.float32);U=np.where(F0>.08,F0,U).astype(np.float32)
    keep=c.F.copy();c.F=np.full_like(keep,1e3)
    # the cloak: cloth round the back of the neck, the swag over the breast, folds falling from the right shoulder
    bk=hose([V(-.245,.585,.34),V(-.205,.615,.25),V(-.120,.665,.185),V(0.01,.655,.165),V(.14,.625,.19),V(.215,.575,.25),V(.235,.555,.33)],40);c.tube(bk,[.040,.046,.042,.036,.038,.042,.040],.01,1)
    ridge(c,A,[(806,420),(832,470),(853,540),(868,600),(878,650)],[20,30,38,42,36],[.030,.046,.050,.046,.03],-.3,U)
    Z_=v['219']     # the swag: a sheet hanging in one broad calm plane, its upper edge rolled over; two long folds beside it, dark between them
    ridge(c,Z_,[(560,770),(640,838),(740,896),(840,912),(930,876),(985,812)],[30,60,76,80,70,36],[.040,.052,.058,.058,.050,.030],.15,U,wob=.0025,flat=.26,dip=.0)
    ridge(c,Z_,[(402,478),(440,580),(520,690),(620,752),(740,806),(850,836),(930,808),(990,768)],[24,30,34,27,19,17,20,16],[.040,.052,.062,.071,.076,.076,.066,.044],-.35,U,flat=.45,dip=.0)
    ridge(c,Z_,[(352,540),(400,690),(480,840),(580,950)],[40,62,76,64],[.016,.024,.030,.030],0,U,flat=.30,dip=.0,over=False)
    ridge(c,Z_,[(368,520),(408,640),(470,770),(540,870),(600,935)],[20,27,34,44,54],[.030,.046,.054,.054,.050],-.45,U,flat=.42,dip=.10)
    ridge(c,Z_,[(338,600),(372,740),(430,860),(480,930)],[20,28,36,42],[.026,.040,.044,.040],-.35,U,flat=.40,dip=.0)
    c.F=np.where(c.F<.05,gaussian_filter(np.clip(c.F,-.03,.03),.6),1e3).astype(np.float32);SW=c.F.copy();c.F=np.minimum(c.F,keep)
    for P,w,d in(([(590,768),(680,800),(780,842),(870,858)],.016,.007),):Z_.fold(P,w,d)
    for P in([(590,764),(640,782),(720,815)],[(760,868),(840,880),(905,858)],[(885,760),(950,778),(985,800)]):Z_.line(P,.009,.005,k=.003)
    for P in([(345,640),(395,770),(455,870)],[(420,560),(470,680),(545,790)]):Z_.line(P,.010,.006,True,.005)
    # cut ends of the arms
    for P in([(372,455),(368,500),(352,560)],[(905,470),(915,520),(922,552)]):A.fold(P,.020,.004)
    c.F=np.maximum(c.F,-(np.maximum(block(c,-.5,.5,-.02,.172,-.1,.7),-1)) if 0 else -1e3)
    f=np.minimum(block(c,-.168,.172,0,.083,.16,.47,(.008,.006)),block(c,-.140,.138,.07,.30,.19,.43,(-.035,-.03)));f=np.maximum(f,0) if 0 else f
    top=c.F.copy();c.F=np.minimum(c.F,f).astype(np.float32);c.crisp(.5,.010,.003)
# ---- Beatty
def head_b(cell):
    h=Head(ROOT+'/tools/fit/face2_beatty.npz',cell,low=1.44,more={'head-age-incr':.2},eyeset=dict(wide=(-.0006,0.),fold=.0018,hood=.0022,bag=.0008),lipset=dict(full=(.0008,.0014),gap=.0028));c=h.c;S=sights(h,'beatty')['224'];h.brows(.0017,.0005,True)
    for g,w,d in(([(598,262),(592,275),(590,290)],.010,.0012),([(650,262),(657,275),(660,290)],.010,.0012),([(618,196),(618,206)],.005,.0008),([(628,196),(629,206)],.005,.0008)):S.line(g,w,d)
    F=c.F.copy();e=lambda x,y,z:np.minimum(.117-.55*np.clip(np.abs(x)-.030,0,.05)-.9*np.clip(1.745-y,0,.05)-.9*np.clip(1.675-y,0,.05)-z,y-1.625-.35*np.clip(z+.02,0,.1))
    H=cap(h,e,.0140);c.F=np.minimum(c.F,H);B=c.F.copy();g=np.random.default_rng(5)
    for i in range(60):       # swept straight back from the brow, parted on his left
        f=i/59;x0=-.066+.118*f;y1=1.752-.9*x0*x0*4;z0=.117-.55*max(0,abs(x0)-.030);P=[(x0,y1,z0-.004),(x0*1.06-.004,y1+.014,z0-.035),(x0*1.10-.006,y1+.012,z0-.075),(x0*1.08-.006,y1-.008,z0-.120),(x0*.95,y1-.045,z0-.155)];Q=np.array([h.lay(B,p,(.0035+.0015*math.sin(i*2.4))*min(1,.25+k/2)) for k,p in enumerate(P)]);strand(c,Q,.0058*g.uniform(.8,1.2),.0006,.6,3,.35,g.uniform(0,6))
    for s in(1,-1):
        for i in range(26):
            f=i/25;y0=1.745-.085*f;z0=.066-.034*f;P=[(s*.09,y0,z0-.002),(s*.1,y0-.004,z0-.03),(s*.1,y0-.012,z0-.06),(s*.09,y0-.022,z0-.09),(s*.07,y0-.034,z0-.115)];Q=np.array([h.lay(B,p,.0025*min(1,.2+k/2)) for k,p in enumerate(P)]);strand(c,Q,.0050,.0006,.6,3,.35,i*1.7)
    c.crisp(.5,.006,.002);return h
def beatty(c,m,L):
    v=views(c,'beatty');A=v['224'];c.F=c.F
    clip(c,A,[(552,300),(548,372),(470,392),(400,398),(392,497),(383,545),(400,563),(447,617),(455,655),(470,655),(477,690),(484,722),(497,735),(497,770),(745,770),(742,708),(754,705),(766,672),(772,640),(778,632),(800,612),(833,578),(857,545),(850,497),(840,398),(780,392),(700,372),(690,300)],1)
    X=[(np.arange(c.n[i])*c.c+c.lo[i]) for i in range(3)];x,y,z=np.meshgrid(*X,indexing='ij',sparse=True);c.F=np.maximum(c.F,.10-z).astype(np.float32);c.F=np.maximum(c.F,.15+.25*np.clip(.36-z,0,.3)-y).astype(np.float32);return v,c.F.copy()
def finish_b(c,v,F0):
    A=v['224'];at=lambda P,l:out(c,np.array([A.at(p) for p in P]),l,F0)
    collar(c,(.004,.338),.022,(.112,.112),(.099,.100),.592,.688,.12,.34)
    # fold of the arm cut off, sash, opening and buttons
    for P in([(812,505),(808,560),(795,612)],[(428,500),(432,560),(440,606)]):A.fold(P,.030,.010)
    A.line([(776,470),(776,540),(774,600),(766,660)],.020,.010);A.line([(458,420),(464,520),(470,600),(478,660)],.020,.008)
    A.patch([(470,398),(545,402),(590,470),(640,538),(690,592),(742,650),(722,692),(662,700),(600,625),(545,545),(500,480),(462,425)],.0065,n=1,roll=.002)
    for P,w in(([(640,560),(672,580),(690,575)],.022),([(630,600),(660,606),(690,604)],.020),([(590,560),(620,590),(650,600)],.02),([(520,430),(500,455),(490,480)],.018),([(700,500),(735,520),(765,515)],.022)):A.fold(P,w,.0008)
    A.line([(562,560),(564,620),(562,690)],.006,.003)
    for p,r in(((567,397),.0165),((678,398),.0165),((571,612),.0165),((573,665),.0185),((690,568),.014)):disc(c,A,p,r,.007,True,.5)
    for P in([(706,690),(718,660),(722,635)],[(722,692),(730,665),(738,650)],[(740,690),(752,660),(770,625)]):A.patch([(P[0][0]-5,P[0][1]),(P[1][0]-5,P[1][1]),P[2],(P[1][0]+6,P[1][1]),(P[0][0]+5,P[0][1])],.006,n=1)
    A.line([(682,674),(712,682),(752,679)],.006,.004,True)
    medals(c,A,[(640,410),(760,416),(782,452),(640,440)],[(612,452),(660,462),(720,466),(770,478),(788,486)],12,.0175,10);cross(c,A,(614,413),.031,.009);star(c,A,(648,498),.056,8,.013);star(c,A,(756,568),.046,5,.011,.3)
    # aiguillette
    rope(c,at([(450,430),(446,470),(448,520),(460,556),(484,560),(508,520),(528,475),(545,438),(562,425)],.017),.0150);rope(c,at([(566,430),(556,470),(538,520),(520,570),(496,615),(474,642),(456,638)],.019),.0150)
    rope(c,at([(548,440),(530,485),(510,525)],.030),.0125);rope(c,at([(458,600),(470,625),(490,612)],.018),.012)
    for P,q,e in(([(562,424),(572,440),(569,480),(566,512)],(566,516),(564,592)),([(566,424),(580,450),(582,500),(582,530)],(582,535),(582,605))):
        c.tube(at(P,.013),.0052,.001,4);p=at([q],.013)[0];c.ell(p,(.0155,.0150,.014),.001);c.ell(p-V(0,.020,0),(.0125,.008,.012),.001);c.tube(at([(q[0],q[1]+12),((q[0]+e[0])/2,(q[1]+e[1])/2),e],.011),[.0085,.0075,.0040],.001,3)
    X=lambda u,v_,z:A.on([(u,v_)],z)[0]
    epaul(c,F0,X(828,398,.315),1,(1,0,.22),.064,.118,strap=[X(706,368,.30),X(745,384,.305),X(785,398,.312)]);epaul(c,F0,X(412,400,.315),-1,(-1,0,.22),.064,.118,strap=[X(536,368,.30),X(500,384,.305),X(456,398,.312)])
    for p in((770,384),(470,382)):q=X(*p,.31);c.ell(q,(.017,.012,.017),.001)
    f=np.minimum(block(c,-.200,.200,0,.083,.14,.50,(.010,.008)),block(c,-.170,.170,.07,.19,.17,.46,(.0,.01)));c.F=np.minimum(c.F,f).astype(np.float32);c.crisp(.45,.010,.003)
# ---- Cunningham
def head_c(cell):
    h=Head(ROOT+'/tools/fit/face2_cunningham.npz',cell,low=1.44,more={'head-age-incr':.6},eyeset=dict(wide=(-.0004,0.),fold=.0020,hood=.0034,bag=.0016),lipset=dict(full=(.0006,.0012),gap=.0030));c=h.c;S=sights(h,'cunningham')['231']
    for g,w,d in(([(560,128),(610,112),(660,114),(710,128)],.008,.0012),([(570,108),(620,94),(680,98)],.008,.0009),([(628,150),(630,170)],.006,.0014),([(645,150),(643,168)],.006,.0012),([(598,262),(588,285),(586,312)],.011,.0022),([(668,262),(690,285),(700,312)],.011,.0022),([(606,312),(640,300),(690,314)],.007,.0012),([(560,212),(590,225),(615,215)],.008,.0014),([(665,212),(690,222),(715,208)],.008,.0012),([(600,350),(640,338),(690,348)],.010,.0014)):S.line(g,w,d)
    F=c.F.copy();e=lambda x,y,z:np.minimum(.030-.35*np.clip(1.72-y,0,.1)-z,y-1.640)
    H=cap(h,e,.0070);c.F=np.minimum(c.F,H);B=c.F.copy();g=np.random.default_rng(8)
    for i in range(70):
        s=1 if i%2 else -1;z0=g.uniform(-.08,.022);y0=g.uniform(1.655,1.78);P=[h.lay(B,(s*.11,y0-k*.004,z0-k*.012),.0014) for k in range(4)];strand(c,P,.0044,.0006,.55,0,0)
    for i in range(9):x0=-.022+i*.0055;P=[h.lay(B,(x0*1.0,1.80,.085),.0002),h.lay(B,(x0-.006,1.82,.055),.0022),h.lay(B,(x0-.012,1.83,.025),.0012)];strand(c,P,.0052,.0008,.6,3,.35,i)
    n=rough(c,11,.004,.00028);c.F=(c.F+n*np.clip(1-np.abs(c.F)/.01,0,1)).astype(np.float32);c.crisp(.5,.006,.002);return h
def rough(c,seed,grain,amp,dirs=(1.,.35,1.)):
    """the scraped and hatched skin of the clay model"""
    g=np.random.default_rng(seed);n=gaussian_filter(g.standard_normal(tuple(c.n)).astype(np.float32),[grain*d/c.c for d in dirs]);return n/n.std()*amp
def cunningham(c,m,L):
    v=views(c,'cunningham');A=v['231']
    for P in([(345,650),(305,668),(292,760),(286,900),(282,1040),(282,1180)],[(895,650),(932,664),(946,760),(954,900),(958,1040),(958,1180)]):
        Q=A.on(P,[.29,.28,.265,.26,.27,.29]);c.tube(Q,[.070,.080,.080,.076,.072,.070],.03,6)
    for g in(1,-1):c.tube([V(g*.170,-.10,.335),V(g*.172,.20,.335),V(g*.168,.44,.325)],[.090,.090,.084],.05,4)
    X=[(np.arange(c.n[i])*c.c+c.lo[i]) for i in range(3)];x,y,z=np.meshgrid(*X,indexing='ij',sparse=True);c.F=np.maximum(c.F,np.maximum(.105-z,-.012-y)).astype(np.float32)
    clip(c,A,[(505,380),(500,470),(440,486),(330,548),(246,576),(230,610),(216,760),(205,1160),(1020,1160),(1012,960),(1002,760),(992,600),(975,566),(880,550),(790,492),(742,470),(735,380)],1);return v,c.F.copy()
def finish_c(c,v,F0):
    A=v['231'];at=lambda P,l:out(c,np.array([A.at(p) for p in P]),l,F0)
    g=np.random.default_rng(21)          # the hatching left by the modelling tool
    for i in range(44):
        q=V(g.uniform(385,860),g.uniform(620,1140));a=math.radians(g.choice([-28,-35,55,20])+g.uniform(-8,8));d=V(math.cos(a),math.sin(a));m=V(-d[1],d[0]);L=g.uniform(16,34)
        if A.inside([(375,600),(700,560),(870,600),(870,1150),(375,1150)],A.at(q)[None],1)[0]>0:continue
        for j in range(int(g.integers(4,8))):r=q+m*j*9+d*g.uniform(-6,6);A.line([tuple(r-d*L),tuple(r),tuple(r+d*L)],.0042,.0016)
    collar(c,(.008,.345),.020,(.116,.120),(.096,.098),.532,.662,.03,.05,lace=True)
    # arms parted from the trunk by deep shadows
    
    for P,z0 in(([(376,612),(367,680),(363,760),(361,900),(362,1040),(363,1150)],.33),([(872,612),(880,680),(880,760),(878,900),(878,1040),(878,1150)],.33)):
        P=spline(np.array(P,float),5);c.sheet(np.array([A.on(P,z) for z in np.linspace(.47,z0-.05,7)]),np.array([.012,.011,.010,.009,.008,.007,.006])[:,None]*np.interp(np.arange(len(P)),[0,8],[.3,1])[None],.006,sub=True)
    A.patch([(770,640),(858,700),(780,790),(690,880),(600,985),(520,1090),(470,1142),(442,1120),(500,1010),(600,820),(690,710)],.007,n=1,roll=.002);A.line([(740,680),(600,820),(500,1010),(455,1095)],.010,.006)
    A.line([(662,500),(650,620),(628,800),(600,960),(590,1140)],.006,.003)
    medals(c,A,[(690,572),(852,578),(868,640),(690,622)],[(652,664),(720,658),(790,660),(868,664)],11,.0165,10)
    for p,r,k in(((772,725),.052,8),((690,830),.052,8),((800,835),.050,8),((760,945),.050,8)):star(c,A,p,r,k,.012)
    star(c,A,(612,588),.026,8,.008)
    for p in((712,544),(672,1030),(555,1036),(690,945)):disc(c,A,p,.0165,.007,True,.5)
    rope(c,at([(392,552),(378,620),(384,690),(412,742),(450,735),(472,690),(498,620),(514,560)],.014),.0125);rope(c,at([(520,560),(508,630),(478,700),(446,790),(410,870),(378,930),(366,950)],.016),.0125);rope(c,at([(400,552),(388,620),(398,690)],.022),.010)
    for P,q,e in(([(524,560),(528,660),(526,760)],(526,768),(532,850)),([(518,580),(514,690),(510,780)],(510,790),(508,860))):c.tube(at(P,.010),.0045,.001,3);p=at([q],.011)[0];c.ell(p,(.0135,.0125,.012),.001);c.tube(at([(q[0],q[1]+10),e],.009),[.0075,.004],.001,2)
    X=lambda u,v_,z:A.on([(u,v_)],z)[0]
    for g,P in((1,[(778,488),(830,522),(890,552),(960,568),(985,590)]),(-1,[(452,484),(400,522),(330,552),(270,576),(242,600)])):
        S=np.array([X(*p,.298) for p in P]);S[:,1]+=.003;c.tube(np.vstack([S[0]+V(-g*.05,.012,-.01),S[:4]])-V(0,.050,0),[.046,.046,.046,.045,.040],.022,4);c.tube(np.vstack([S[0]+V(-g*.05,.0,.05),S[:4]+V(0,-.002,.048)])-V(0,.074,0),[.066,.066,.064,.058,.046],.03,4);c.sheet(np.array([[p+V(0,.008*(1-w*w),w*.050) for w in np.linspace(-1,1,9)] for p in spline(S,5)]),.008,.001)
        for w in(-.9,-.3,.3,.9):c.tube(S+V(0,.014-.008*w*w,w*.047),.0045,.001,4,gn=3,gd=.35)
        C=S[3]*.75+S[4]*.25-V(0,.006,0);o=V(g,0,0)
        for i in range(19):
            a=(i/18-.5)*3.3;e=o*math.cos(a)*.048+V(0,0,math.sin(a)*.064);p=C+e;c.tube([p+V(0,.004,0)-e*.1,p+V(0,-.012,0),p+V(0,-.038,0)],[.0075,.0085,.0075],.0005,3)
    n=rough(c,7,.007,.00035,(1.,.5,1.));y=(np.arange(c.n[1])*c.c+c.lo[1])[None,:,None];c.F=(c.F+n*np.clip(1-np.abs(c.F)/.012,0,1)*np.clip((.60-y)/.04,0,1)).astype(np.float32)
    c.crisp(.5,.010,.003)
def shade(me):
    """polished bronze over a pale ledge: what looks down (under brow, nose, lip, jaw) is kept as dark as the photographs show it"""
    y=me['n'][:,1];t=np.clip((y+.75)/1.0,0,1);t=t*t*(3-2*t);me['a']=(np.clip(me['a'],0,1)**1.35*(.50+.50*t)).astype(np.float32)
DO=dict(jellicoe=(adheads.jellicoe,jellicoe,finish_j,dict(arm=.16,coat=.012,arms=.215)),beatty=(adheads.beatty,beatty,finish_b,dict(arm=.14,coat=.016)),cunningham=(adheads.cunningham,cunningham,finish_c,dict(arm=.04,coat=.012,arms=.262)))
def make(n,cell,new=True):
    hd,tr,fi,kw=DO[n];p=ROOT+f'/out/bust_{n}_';t0=time.time()
    if new or not os.path.exists(p+'b.pkl'):c,m,L=trunk(n,cell,**kw);v,F0=tr(c,m,L);pickle.dump((c.F,F0,cell),open(p+'b.pkl','wb'),4);print('trunk',round(time.time()-t0))
    F,F0,cell=pickle.load(open(p+'b.pkl','rb'));c=Clay(*BOX[n],cell,.03);c.F=F
    if new or not os.path.exists(p+'h.pkl'):h=hd(.0020 if cell>.004 else .0017);setback(h,n);o=h.set(cell,*BOX[n]);X=[(np.arange(o.n[i])*o.c+o.lo[i]) for i in range(3)];x,y,z=np.meshgrid(*X,indexing='ij',sparse=True);b=h.R@V(0,1.50,.016)*h.s+h.t;o.F=np.maximum(o.F,np.maximum(np.hypot(x-b[0],(z-b[2])*np.where(z<b[2],1.32,1.))-.088-6*np.clip(y-b[1],0,1),b[1]-.06-y)).astype(np.float32);q=h.R@V(0,1.588,.036)*h.s+h.t;o.tube([b-V(0,.10,.004),b*.5+q*.5,q],[.058*h.s,.057*h.s,.055*h.s],.030,4,flat=.86,axis=tuple(h.R@V(0,0,1)));pickle.dump(o.F,open(p+'h.pkl','wb'),4);print('head',round(time.time()-t0))
    H=pickle.load(open(p+'h.pkl','rb'));v=views(c,n);fi(c,v,F0);H=H[:c.n[0],:c.n[1],:c.n[2]];g=np.clip(.008-np.abs(c.F-H),0,None)/.008;c.F=(np.minimum(c.F,H)).astype(np.float32);print('done',round(time.time()-t0));return c,v
VIEW=dict(jellicoe=((300,90,960,900),(360,60,1080,1000),(360,160,1060,980),(430,180,900,800)),beatty=((370,90,880,830),(300,140,980,1080),(300,30,1000,1120),(400,330,960,1110)),cunningham=((190,20,1060,1180),(320,120,1080,1080),(290,180,1110,1280),(310,140,1010,1330)))
def look(c,v,n,H=620):
    I=[]
    for i,(k,b) in enumerate(zip(PH[n],VIEW[n])):z=H/(b[3]-b[1]);j=v[k].look(*b,z,panes=3 if i<2 else 2);I.append(cv2.resize(j,(int(j.shape[1]*H/j.shape[0]),H)))
    a,b=np.hstack(I[:2]),np.hstack(I[2:]);w=max(a.shape[1],b.shape[1]);return np.vstack([np.pad(i,((0,0),(0,w-i.shape[1]),(0,0)),constant_values=255) for i in(a,b)])
def around(c,n,H=620):
    """views without a photograph: from his right, his left, above, behind"""
    I=[];im=np.zeros((1000,1000,3),np.uint8);C=V(0,.5,.30)
    for a,e in((75,0),(-75,0),(35,-30),(180,0)):
        r=np.radians(a);t=np.radians(-e);d=V(math.sin(r)*math.cos(t),math.sin(t),math.cos(r)*math.cos(t));q=np.r_[C+d*4,-r,-t,0,np.log(3.)];p=PS(c,q,(1000,1000),im);I.append(p.look(100,80,900,920,H/840,panes=2)[:,int(800*H/840):])
    return np.hstack(I)
if __name__=='__main__':
    n=sys.argv[1];cell=float(sys.argv[2]);c,v=make(n,cell,'new' in sys.argv);cv2.imwrite(ROOT+f'/out/b_{n}.jpg',look(c,v,n),[1,88]);cv2.imwrite(ROOT+f'/out/r_{n}.jpg',around(c,n),[1,88])
    tr=[int(a) for a in sys.argv[3:] if a.isdigit()]
    if tr:Z=np.load(ROOT+f'/tools/fit/face_{n}.npz');me=c.mesh(tr[0],.09,focus=(tuple(Z['t']+Z['R']@V(0,-.01,.07)*float(Z['s'])),.15,4.0));shade(me);save(n,me,ROOT+'/mesh',.012)
