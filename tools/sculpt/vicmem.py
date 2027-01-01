"""The sculpture of the Queen Victoria Memorial (Thomas Brock): gilded Victory, the seated virtues under her, the Queen, Motherhood, the angels of Truth and Justice, the prows and the bronzes.
Places are measured from solved photographs in the memorial's own axes (u right, v toward the Mall, h above the sea); PUT says where each figure stands, which way it looks and how much larger than life it is."""
from dress import *
from dress import _joint
from loft import locks,flow,surf,loft
from clay import _lic
from mermaid import set_body,axes,euler
PUT={'victory':[(.05,-.02,25.86,0,2.3)],'constancy':[(.95,.2,22.17,90,2.4)],'courage':[(-.95,.2,22.17,-90,2.4)],'queen':[(0,2.3,12.72,0,3.4)],'charity':[(0,-2.0,13.75,180,3.3)],'truth':[(3.4,.3,12.70,90,2.4)],'justice':[(-3.4,-.1,12.70,-90,2.4)],
     'prow':[(0,0,9.33,a,1.) for a in(45,135,225,315)],'eagle':[(0,1.97,21.50,0,1.),(0,-1.97,21.50,180,1.)],'youth':[(10.5,23.8,8.0,25,1.),(-10.5,-23.8,8.0,205,1.)],'reaper':[(-10.5,23.8,8.0,-25,1.),(10.5,-23.8,8.0,155,1.)],'rest':[(17.2,-.12,8.17,90,1.),(-17.2,-.12,8.17,-90,1.)]}
def model(name,i=0):
    u,v,h,a,s=PUT[name][i];a=math.radians(a);f=np.array([math.sin(a),math.cos(a)]);l=np.array([-f[1],f[0]])
    def M(*p):d=np.array([p[0]-u,p[1]-v])/s;return V(d@l,(p[2]-h)/s,d@f)
    return M
# ---- cloth
def fall(c,F,way=(0,-1,0),spread=0.,stop=None):
    """the room under a form: everything it covers when it hangs down along way; spread widens (or narrows) it per metre"""
    from scipy.ndimage import shift
    G=np.clip(F,-.3,.6).copy();w=np.asarray(way,float);dx,dz=w[0]/-w[1],w[2]/-w[1]
    for j in range(G.shape[1]-2,-1,-1):
        up=G[:,j+1]
        if dx or dz:up=shift(up,(dx,dz),order=1,mode='nearest')
        G[:,j]=np.minimum(G[:,j],up-spread*c.c)
    if stop is not None:Y=(np.arange(G.shape[1])*c.c+c.lo[1])[None,:,None];G=np.maximum(G,stop-Y)
    return G.astype(np.float32)
def join(A,B,k):h=np.maximum(k-np.abs(A-B),0)/k;return (np.minimum(A,B)-h*h*k*.25).astype(np.float32)
def soft(c,F,r):return gaussian_filter(np.clip(F,-.12,.12),r/c.c).astype(np.float32)
def pleat(c,way,mask,amp,w,L,seed=1,edge=.3,freq=1.,wave=.35):
    """carved folds: long ridges along way with one steep side"""
    locks(c,flow(c,way,wave,.6,.05,seed),mask,amp,w,L,freq,seed,edge=edge);c.F=np.where(np.abs(c.F)<.05,gaussian_filter(c.F.clip(-.06,.06),.7),c.F).astype(np.float32)
def gown(c,m,hem,waist,ease=.012,flare=.10,amp=(.004,.030),nf=11,seed=1,lean=(0,0),yaw=0,cling=None,parts=(3,4,8),top=1.30,t=.012,out=None,wave=0.,blouse=.3,curl=0.):
    """a dress hung on the hull of the body: na directions by ny heights"""
    s=m.s;cc=c.c;na,ny=181,96;g=np.random.default_rng(seed);ph=g.random(8)*6.28;A=np.linspace(0,2*math.pi,na);D=np.stack([np.sin(A),np.cos(A)],1);Y=np.linspace(hem,top,ny);C=m.trunk([[0,1.0,.02]])[0];S=np.zeros((ny,na));O=np.zeros((ny,2));I=m.I;ok=(m.body<0)&np.isin(m.L,parts)
    kn=min(m.j['lowerleg01.L'][1],m.j['lowerleg01.R'][1])
    for i,y in enumerate(Y):
        yy=max(y,kn+.02);p=I[ok&(np.abs(I[...,1]-yy)<cc)][:,[0,2]]
        if len(p)<9:p=I[ok&(np.abs(I[...,1]-yy)<4*cc)][:,[0,2]]
        o=(p.max(0)+p.min(0))/2;O[i]=o;h=((p-o)@D.T).max(0);dd=D@D.T;S[i]=np.min(np.where(dd>.25,h[None]/np.maximum(dd,.05),9),axis=1)
    O=gaussian_filter(O,(5,0),mode='nearest');S=gaussian_filter(S,(2.,2.),mode=('nearest','wrap'));q=np.clip((waist-Y)/(waist-hem),0,1)[:,None]
    f=np.sin(nf*A+ph[0]+.8*q)+.6*np.sin(nf*1.62*A.round(9)//1*0+round(nf*1.6)*A+ph[1]-1.3*q)+.45*np.sin(round(nf*2.3)*A+ph[2]+.6*q);f=np.sign(f)*np.abs(f)**.8
    R=S+ease+flare*q**1.6+(amp[0]+(amp[1]-amp[0])*q**1.2)*f*(np.ones(na) if cling is None else np.interp(np.degrees(A),*cling))
    if out is not None:R=R+out(np.degrees(A)[None],q)
    k=np.exp(-((Y-waist)/.022)**2)[:,None];b=np.exp(-((Y-waist-.05)/.035)**2)[:,None];up=(Y>waist)[:,None];R=R-.012*k+blouse*.03*b*up*(1+.4*np.sin(24*A))
    X=O[:,None,0]+R*D[None,:,0]+lean[0]*q**1.5;Z=O[:,None,1]+R*D[None,:,1]+lean[1]*q**1.5;H=np.broadcast_to(Y[:,None],R.shape)+(q>.96)*.012*np.sin(9*A+ph[3])+wave*q**3*np.sin(3*A+ph[4])
    P=np.stack([X,H,Z],-1);T=np.full(R.shape,t);T[:3]*=1.25;c.sheet(P.transpose(1,0,2),T.T,.010)
    for i in range(3,ny-8,7):
        r=float(R[i:i+8].min())*.88;c.tube([V(O[i,0]+lean[0]*q[i,0]**1.5,Y[i],O[i,1]+lean[1]*q[i,0]**1.5),V(O[i+7,0]+lean[0]*q[i+7,0]**1.5,Y[i+7],O[i+7,1]+lean[1]*q[i+7,0]**1.5)],r,.02,2)
    return P
def ribbon(c,P,w,t=.012,nf=3,amp=.02,k=.012,axis=None,taper=(1,1,1),seed=1,twist=0,nu=50,nv=30):
    """a flying or hanging cloth along the spine P, w wide, folded lengthwise"""
    Q=spline(np.asarray(P,float),12);u=np.linspace(0,len(Q)-1,nu);Q=np.array([np.interp(u,range(len(Q)),Q[:,j]) for j in range(3)]).T;D=np.gradient(Q,axis=0);D/=np.linalg.norm(D,axis=1,keepdims=True)+1e-9;a=np.asarray(axis if axis is not None else (0,0,1),float);A=np.broadcast_to(a,(nu,3)) if a.ndim==1 else np.array([np.interp(np.linspace(0,1,nu),np.linspace(0,1,len(a)),a[:,j]) for j in range(3)]).T
    S=np.cross(D,A);S/=np.linalg.norm(S,axis=1,keepdims=True)+1e-9;N=np.cross(S,D);tq=np.linspace(0,1,nu);W=w*np.interp(tq,np.linspace(0,1,len(taper)),taper);g=np.random.default_rng(seed);ph=g.random(4)*6.28;X=np.linspace(-.5,.5,nv);G=np.zeros((nu,nv,3))
    for i in range(nu):
        th=twist*tq[i];s_=S[i]*math.cos(th)+N[i]*math.sin(th);n_=N[i]*math.cos(th)-S[i]*math.sin(th);z=amp*(.4+.6*min(1,W[i]/w))*(np.sin(X*6.28*nf+ph[0]+tq[i]*1.2)+.5*np.sin(X*6.28*nf*1.8+ph[1]-tq[i]));G[i]=Q[i]+s_*W[i]*X[:,None]+n_*z[:,None]
    T=np.full((nu,nv),t);T[:,[0,-1]]*=1.5;c.sheet(G,T,k);return G
def limb(a,t,l1,l2,pole):
    """where the elbow (or knee) goes when a limb of two bones runs from a to t"""
    d=t-a;L=min(np.linalg.norm(d),(l1+l2)*.995);d/=np.linalg.norm(d);x=(L*L+l1*l1-l2*l2)/(2*L);p=V(*pole);p=p-d*(p@d);p/=np.linalg.norm(p)+1e-9;return a+d*x+p*math.sqrt(max(l1*l1-x*x,0)),a+d*L
def place(c,P,up,front,hup,hfront,to,scale=1.,reach={},anchor='spine05',sub=1,**sh):
    """a body whose trunk stands along up and looks to front, its waist at to; reach puts wrists ('L','R') and ankles ('fL','fR') on given points with elbows and knees toward a side"""
    P=dict(P);P['root']=euler(axes(up,front));v=shaped(**sh);v=(v-[0,v[base()[1]].reshape(-1,3)[:,1].min(),0])*scale;P['head']=(0,0,0);_,j,G,_=pose(v,P);P['head']=euler(G['neck03'].T@axes(hup,hfront));_,j,G,_=pose(v,P);o=V(*to)-j[anchor]
    for k,(t,pole) in reach.items():
        g=k[-1];a,b,w=('upperleg01.','lowerleg01.','foot.') if k[0]=='f' else ('upperarm01.','lowerarm01.','wrist.');A,B_,C_=j[a+g]+o,j[b+g]+o,j[w+g]+o;e,t=limb(A,V(*t),np.linalg.norm(B_-A),np.linalg.norm(C_-B_),pole);n1,n2=('thigh.','shin.') if k[0]=='f' else('arm.','fore.')
        P[n1+g]=(*(e-A),*P.get(n1+g,(0,0,0))[3:]);P[n2+g]=(*(t-e),*P.get(n2+g,(0,0,0))[3:])
    return Man(c,P,scale=scale,at=o,sub=sub,**sh)
def lap(c,m,hem,ease=.012,spread=0.,parts=(4,8,9),way=(0,-1,0),r=.016,back=None):
    """cloth over the knees of a seated figure, falling straight from everything it covers"""
    F=np.where(np.isin(m.L,parts),m.body,np.maximum(m.body,.06)).astype(np.float32)-ease*m.s;G=fall(c,F,way,spread,hem);return soft(c,G,r*m.s)
# ---- wings: a leading edge and the line of the feather ends; long feathers in a fan, three rows of coverts over them
def wing(c,lead,trail,n=20,face=(0,0,1),w=.05,t=.013,arm=(.05,.045,.03,.012),cov=3,bend=.10,spread=.50,tipw=.42):
    L=spline(np.asarray(lead,float),14);T=spline(np.asarray(trail,float),14);at=lambda Q,u:np.array([np.interp(u*(len(Q)-1),range(len(Q)),Q[:,j]) for j in range(3)]);nr=np.asarray(face,float);nr/=np.linalg.norm(nr)
    out=T[len(T)//2]-L[len(L)//2]
    def quill(q):
        b=at(L,.03+spread*q);e=at(T,q);d=e-b;l=np.linalg.norm(d);sd=np.cross(d/l,nr);sd*=np.sign(sd@(at(L,min(1,.03+spread*q+.25))-b)+1e-9);return b,e,sd*bend*l
    g=[[quill(q)[0]*(1-f)+quill(q)[1]*f+quill(q)[2]*4*f*(1-f)*.5 for f in np.linspace(0,.86,9)] for q in np.linspace(0,1,24)];c.sheet(np.array(g),.008,.004)
    for i in range(n):
        q=i/(n-1);b,e,k=quill(q);tw=tipw*(1-q**2)+.14;ww=w*(.95+.2*math.sin(q*3.0));o=nr*(.008*((i%2)*2-1)*.5);P=[b+o,b*.7+e*.3+k*.8+o,b*.4+e*.6+k*.9+o,b*.15+e*.85+k*.5+o,e+o]
        c.tube(P,[ww*.7,ww,ww*1.05,ww*.92,ww*tw],.0025,5,flat=t/ww,axis=nr)
        for sg in(1,-1):c.tube([p+nr*sg*t*.8 for p in P[:-1]]+[P[-1]],[.007,.006,.005,.004,.002],.002,4)
    for r in range(cov):
        f=(.60,.40,.22)[r] if cov==3 else .5*(1-r/cov);m_=int(n*(1.05-.12*r))
        for i in range(m_):
            q=(i+.5*(r%2))/m_;b=at(L,.02+(spread+.22)*q);e=at(T,min(1,q));d=(e-b)*f*(1-.4*q);l=np.linalg.norm(d);l2=min(l,.42*(1-.3*r));d=d/l*l2;ww=min(w*1.12,l2*.45)*(1-.10*r);o=nr*(.009+.008*(r+1)+.003*(i%2))
            for sg in(1,-1):c.tube([b+o*sg,b+d*.5+o*sg*1.12,b+d*.86+o*sg*1.02,b+d+o*sg*.8],[ww*.85,ww,ww*.9,ww*.5],.002,4,flat=min(1,.012/ww),axis=nr)
    A=[at(L,u) for u in np.linspace(0,1,8)];c.tube(A,np.interp(np.linspace(0,1,8),np.linspace(0,1,len(arm)),arm),.012,4)
# ---- heads
def coif(c,m,knot=(0,1.665,-.085),rk=.036,n=15,parting=True,puff=.0):
    """hair waved back from a middle parting to a knot; points as on a grown man's head"""
    H=lambda *p:m.at('head',p);S_=m.G['head'];s=m.s*m.fit[2] if m.fit else m.s;c.frame(H(0,1.690,-.012),S_);c.ell((0,.010*s,-.006*s),(.0755*s,.080*s,.088*s),.008*s);c.frame();K=V(*knot)
    for sd in(-1,1):
        for r in range(n):
            u=r/(n-1);st=np.array([sd*.004,1.776-.012*u-.03*max(0,u-.5),.080-.150*u]);md=np.array([sd*(.083+puff-.004*u),1.712-.012*u,.055-.088*u]);lo=np.array([sd*(.074-.02*u),1.668+.2*(K[1]-1.665)-.006*u,.0-.056*u]);en=np.array([sd*.014,K[1]+.02*(u-.5),K[2]+.012]);Q=[st,seg(md,st,.42)+[sd*.012,.022,.006],md,lo,en];t=np.linspace(0,4,15);C=np.array([np.interp(t,range(5),[q_[j] for q_ in Q]) for j in range(3)]).T;C[1:-1]=.25*C[:-2]+.5*C[1:-1]+.25*C[2:]
            C[:,1]+=.0045*np.sin(t*4.2+u*1.5)*np.sin(np.pi*t/4);X=np.array([H(*p) for p in C]);d=c.at(c.F,X);g=c.grad(c.F,X,.004*s);X=X+g*np.clip(.005*s-d,-.012*s,.02*s)[:,None];c.tube(X,(.0040+.0075*np.sin(np.pi*np.clip(t/4*.92+.04,0,1))**.6)*s,.0012*s,3,gn=3,gd=.36,gp=r,flat=.75)
    c.frame(H(*knot),S_);c.ell((0,0,-.004*s),(rk*s,rk*.92*s,rk*.8*s),.003*s);c.tube([(rk*.68*math.cos(a)*(1-a/22)*s,rk*.6*math.sin(a)*(1-a/22)*s,-.8*rk*s-.0008*a*s) for a in np.linspace(0,12.6,40)],.0085*s,.0015*s,3);c.frame()
def wreath(c,m,y=1.735,z=-.004,r=(.084,.098),n=13,L=.045,tilt=.10,up=.75,front=0.):
    """laurel: two ranks of pointed leaves on a band"""
    H=lambda *p:m.at('head',p);s=m.s*m.fit[2] if m.fit else m.s;at=lambda a,k=1.:V(math.sin(a)*r[0]*k,y+tilt*r[1]*math.cos(a),z+math.cos(a)*r[1]*k);c.tube([H(*at(a)) for a in np.linspace(0,6.283,30)],.0075*s,.002*s,2)
    for g in(-1,1):
        for i in range(n):
            a=g*(math.pi-.25-(math.pi-.35)*i/(n-1))
            for e in(-1,1):
                b=at(a);d=at(a-g*.35,1.02)-b;d/=np.linalg.norm(d);o=V(math.sin(a),0,math.cos(a));tip=b+d*L*.75+o*L*.22+V(0,e*L*up*.55+L*front,0);md=(b+tip)/2+o*L*.18;c.tube([H(*b),H(*md),H(*tip)],np.array([.004,.0115,.0015])*s,.001*s,4,flat=.38,axis=m.G['head']@(o+V(0,.2,0)))
def globe(c,p,r):c.ell(p,(r,r,r),.004)
# ---------------------------------------------------------------- Victory
def victory(cell=.0066,tris=18000):
    c=Clay((-.80,-1.09,-.56),(1.0,2.16,.46),cell,.03);M=model('victory')
    P={'root':(4,-2,0),'spine':(-10,-1,-4),'neck':(4,-4,-6),'head':(4,-4,-4),'arm.R':(-.60,.80,.38),'fore.R':(-.12,.97,.20),'hand.R':(.10,.95,.18,30),'arm.L':(.46,-.86,-.16),'fore.L':(-.10,.30,.93),'hand.L':(-.1,.5,.8,0),'thigh.L':(.07,-.93,.36),'shin.L':(-.03,-.96,-.30),'thigh.R':(.05,-1,.06),'shin.R':(.02,-1,-.06),'foot.L':(.05,-.72,.70),'foot.R':(.0,-.72,.70),'curl.R':(5,14,34,44,50),'curl.L':(25,60,66,70,74)}
    m=Man(c,P,sex='female',age='young',muscle='averagemuscle',at=(-.01,.045,-.02));J=m.j;c.F=m.body.copy()
    # thin dress, pressed against the front of the legs and blown back
    leg=np.minimum(m.pad({3:.006,4:.010,8:.010,9:.008},.012),m.body).astype(np.float32);c.F=leg;body=c.copy()
    c.F=np.full_like(leg,1e3)
    G=gown(c,m,.075,1.06,.003,.0,(.002,.034),9,4,(-.01,-.10),cling=([0,35,60,120,240,300,325,360],[.2,.3,.8,1,1,.8,.3,.2]),top=1.27,t=.010,wave=.02,out=lambda a,q:-.045*np.exp(-((a+180)%360-180)**2/1600.)*np.sin(np.clip(q,0,1)*3.14)-.03*np.sin(np.clip(q*1.15,0,1)*3.14)*np.abs(np.sin(np.radians(a)))+(.10+.06*np.abs(np.sin(np.radians(a)))+.03*np.clip(-np.cos(np.radians(a)),0,1))*np.clip((q-.55)/.45,0,1)**1.3)
    c.F=np.where(np.abs(c.F)<.05,gaussian_filter(c.F.clip(-.06,.06),.7),c.F).astype(np.float32);dress=c.copy()
    # legs press through the front of it
    c.F=join(dress,body,.045);c.F=np.where(m.L==10,np.minimum(c.F,m.body),c.F)
    # the mantle: rolled round the hips, sweeping back and away on her right, a loop below it, and an end over the left arm
    hipR=m.trunk([[-.15,1.02,.02]])[0];hipL=m.trunk([[.15,1.10,.03]])[0];tr=M(1.46,-.26,26.98)
    T=lambda *p:m.trunk([p])[0]
    for dy,ro in((0,.016),(-.022,.018),(-.046,.014)):c.tube([T(.17,1.40+dy,-.05),T(.12,1.425+dy*1.2,.05),T(.05,1.365+dy*1.3,.105),T(-.03,1.345+dy*1.3,.112),T(-.10,1.385+dy*1.2,.085),T(-.165,1.43+dy,.01),T(-.16,1.37+dy,-.09)],[ro*.7,ro,ro*1.1,ro,ro*1.1,ro,ro*.6],.006,6,gn=4,gd=.25,gp=dy*50)
    ribbon(c,[T(-.05,1.22,-.12),T(-.15,1.08,-.05),hipR+V(-.14,-.17,-.07),tr+V(.15,.14,.0),tr+V(.01,.01,0)],.25,.013,2.6,.024,.015,(.35,.35,1),(.55,.8,1.05,.8,.22),5,.3)
    ribbon(c,[T(-.06,1.08,-.12),hipR+V(-.07,-.20,-.13),M(.93,-.38,27.15),M(.72,-.36,26.93),M(.50,-.30,27.05)],.18,.013,2,.020,.012,(.4,.2,1),(.8,1,.8,.6,.5),6,.5)
    ribbon(c,[T(.10,1.30,-.12),T(.14,1.08,-.08),hipL+V(.06,-.30,-.12),M(-.66,-.36,26.75)],.24,.012,2.2,.022,.012,(.5,.0,-1),(.8,1,.9,.5),7)
    el=J['lowerarm01.L'];ribbon(c,[m.trunk([[.12,1.40,-.05]])[0],el+V(.0,.10,.07),el+V(.03,-.03,.03),el+V(.02,-.14,-.10)],.17,.012,2,.016,.012,(1,.2,.3),(.8,1,1,.5),8)
    cloth=c.copy()
    # bare arms, neck and head over the cloth, a band under the breasts
    B=[m.trunk([[math.sin(a)*.125,1.175+.012*math.cos(a),.018+math.cos(a)*.108]])[0] for a in np.linspace(0,6.283,40)];c.tube(B,.011,.003,2)
    pleat(c,lambda p:np.stack([-(p[:,0]-0)*.3,np.full(len(p),-1.),-.25-.2*np.abs(p[:,2])],1),lambda p:np.clip((1.32-p[:,1])*8,0,1)*np.clip((p[:,1]-.02)*12,0,1)*np.where(p[:,1]>1.06,.6,np.where((p[:,2]>.05)&(p[:,1]>.35),.45,1.)),.013,.040,.42,3,.28)
    c.crisp(.8,.020,.008);w=gaussian_filter(np.isin(m.L,(1,2,5,6,7,10)).astype(np.float32),.8);c.F=np.where(w>.5,np.minimum(c.F,m.body),c.F).astype(np.float32)
    coif(c,m,(0,1.68,-.092),.034);wreath(c,m,1.735,L=.055,up=1.)
    # palm branch in the left hand
    h=J['finger3-1.L'];c.tube([h+V(.04,-.20,-.02),h+V(0,0,.01),h+V(-.03,.18,-.01),h+V(-.18,.33,-.10)],[.008,.010,.008,.004],.002,5)
    for i in range(12):
        q=i/11;b=h+V(-.14*q*q-.02*q,.05+.24*q,-.13*q*q)
        for sg in(-1,1):c.tube([b,b+V(sg*.04-.02,.05,.01*sg),b+V(sg*.055-.04,.12-.02*q,.015*sg)],[.003,.0065,.0012],.001,3,flat=.5,axis=(0,0,1))
    # wings
    back=lambda sg:m.trunk([[sg*.045,1.36,-.10]])[0]
    r0,r1=back(-1),M(1.27,-1.0,30.72);l0,l1=back(1),M(-1.97,-.85,30.0)
    wing(c,[r0,r0+V(-.10,.12,-.09),r0+V(-.19,.33,-.14),r1+V(.09,-.22,.06),r1],[r0+V(-.03,-.52,-.06),r0+V(-.17,-.32,-.16),r0+V(-.36,.05,-.20),r1+V(-.05,-.22,.02),r1],18,(-.45,.0,-1),.046,.011,(.045,.042,.026,.010),bend=.06)
    wing(c,[l0,l0+V(.14,.05,-.07),l0+V(.36,.13,-.12),l1+V(-.22,-.12,.02),l1],[l0+V(.10,-.56,-.08),l0+V(.33,-.45,-.14),l0+V(.56,-.20,-.13),l1+V(-.10,-.14,.0),l1],18,(.35,.25,-1),.046,.011,(.045,.042,.026,.010),bend=.06)
    # the ball and the rocky mass it rests on
    c.crisp(.6,.012,.004);globe(c,M(.0,.0,25.30),.465/2.3)
    # what carries the ball: a knot of rock and oak leaves on the marble block
    c.tube([M(0,0,23.3),M(0,0,23.9),M(.0,0,24.5),M(0,0,25.0)],[.30,.20,.13,.16],.03,4)
    for i in range(26):
        a=i*2.4;h=23.55+(i%4)*.38;R_=(.62-.13*(i%4));p=lambda r_,z:M(math.sin(a)*r_,math.cos(a)*r_,z);c.tube([p(R_*.75,h-.12),p(R_*1.05,h+.12),p(R_*.95,h+.36),p(R_*1.12,h+.50)],[.030,.058,.040,.006],.006,4,flat=.35,axis=(math.cos(math.pi/2-a)*-1*0+(-math.sin(a)),0.2,math.cos(a)),gn=4,gd=.3)
    return c.mesh(tris,.30,focus=(tuple(map(float,m.at('head',(0,1.66,.08)))),.14,2.2))
# ---------------------------------------------------------------- the two gilded virtues at the foot of the ball
def virtue(kind,cell=.0068,tris=9000):
    g=1 if kind=='constancy' else -1;c=Clay((-.62,-.03,-.62),(.62,1.52,.62),cell,.03);M=model(kind);X=lambda x,y,z:V(g*x,y,z);n,f=('L','R') if g>0 else('R','L')   # n: the arm toward the Mall
    if g>0:P={'spine':(18,-4,0),'neck':(6,-14,0),'hand.L':(.6,-.2,-.6,0),'hand.R':(.9,.1,.3,0),'curl.L':(5,12,14,16,20),'curl.R':(15,34,36,38,40),'foot.L':(.1,-.35,.9),'foot.R':(-.1,-.35,.9)};R={'L':(M(.36,.62,24.33),(.7,-.4,.3)),'R':(M(1.42,.42,24.02),(-.7,-.7,.4)),'fL':(V(.15,.09,.10),(.1,.2,1)),'fR':(V(-.13,.07,.13),(-.3,.2,1))};hf=(.35,-.52,.80);to=(.02,.585,-.15);up=(-.13,1,.24)
    else:P={'spine':(-20,-3,0),'neck':(18,-6,0),'hand.R':(-.6,.3,.5,0),'hand.L':(.2,-.9,.2,0),'curl.R':(30,62,66,70,74),'curl.L':(8,18,20,22,26),'foot.L':(.1,-.35,.9),'foot.R':(-.1,-.35,.9)};R={'R':(M(-1.22,1.02,24.70),(-.3,-.9,-.3)),'L':(V(.24,.66,.12),(.8,-.2,-.5)),'fR':(V(-.15,.09,.17),(-.1,.2,1)),'fL':(V(.14,.07,.10),(.3,.2,1))};hf=(.30,-.30,.90);to=(.0,.60,-.10);up=(.10,1,.46)
    m=place(c,P,up,(g*.35,0,1),(0,1,.10),hf,to,1.,R,sex='female',age='young',muscle='averagemuscle',more={'neck-scale-vert-incr':.0} if 0 else {});J=m.j
    body=m.body;c.F=np.minimum(m.pad({3:.008,4:.012},.012),body).astype(np.float32)
    # block it leans on is left to the marble; a rock seat closes the back
    G=lap(c,m,.0,.014,.10);c.F=join(c.F,G,.03)
    T=lambda *p:m.trunk([p])[0];hip=T(0,.98,.0)
    # mantle: from the shoulder away from the Mall across the back to the ball, and over the lap
    b=M(g*.38,.05,24.95);sh=J['upperarm01.'+n]
    ribbon(c,[T(g*.12,1.44,-.03),sh+V(-g*.05,.05,-.08),seg(sh,b,.55)+V(0,.03,-.02),M(g*.40,.0,24.4)],.26,.012,2.2,.020,.014,((g*.3,.6,1),(0,.6,1),(0,.4,1),(0,.2,1)),(.5,.9,1.1,1.1,1),3)
    ribbon(c,[M(g*.42,.40,24.55),M(g*.62,.42,23.95),M(g*.85,.55,23.52),M(g*1.05,.50,23.45)],.34,.012,2.4,.022,.014,((g*1,.3,.5),(g*.6,.6,.6),(0,1,.3)),(.8,1,1,.9),4)
    ribbon(c,[T(-g*.15,1.06,.06),T(-g*.02,1.02,.13),T(g*.13,1.05,.09),T(g*.18,1.08,-.02)],.10,.014,1.5,.012,.02,(0,.6,1),(1,1,1),5)
    kl,kr=J['lowerleg01.L'],J['lowerleg01.R']
    pleat(c,lambda p:np.stack([(p[:,0]-0)*.8+.25*np.sin(p[:,1]*7),np.where(p[:,1]>.60,-.35,-1.),np.where(p[:,1]>.55,.9,.10)],1),lambda p:np.clip((.80-p[:,1])*9,0,1)*np.clip((p[:,1]+.02)*14,0,1)*np.clip((np.minimum(np.linalg.norm(p-kl,axis=1),np.linalg.norm(p-kr,axis=1))-.05)*9,.15,1),.026,.062,.40,3 if g>0 else 6,.30,1.1,.5)
    pleat(c,lambda p:np.stack([-.5*g+0*p[:,0],-np.ones(len(p)),0*p[:,0]],1),lambda p:np.clip((p[:,1]-.82)*9,0,1)*np.clip((T(0,1.44,0)[1]-p[:,1])*9,0,1)*(np.abs(p[:,0]-hip[0])<.22),.010,.036,.30,9,.28)
    c.crisp(.8,.020,.008);hands(c,m,(1,2,5,6,7,10))
    H=lambda *p:m.at('head',p)
    if g>0:
        coif(c,m,(0,1.67,-.090),.034);w0=M(1.13,.64,24.18);ax=M(1.45,1.35,24.10)-w0;ax/=np.linalg.norm(ax);u=np.cross(ax,V(0,1,0));u/=np.linalg.norm(u);v=np.cross(u,ax)
        rim=lambda R_,o=0:[w0+ax*o+(u*math.cos(a)+v*math.sin(a))*R_ for a in np.linspace(0,6.283,40)];c.tube(rim(.125),.017,.002,2,flat=.8,axis=ax);c.tube(rim(.110),.009,.002,2)
        for i in range(6):a=i*math.pi/3+.3;d=u*math.cos(a)+v*math.sin(a);c.tube([w0,w0+d*.06,w0+d*.12],[.013,.010,.012],.003,3)
        c.ell(w0,(.026,.026,.026),.003)
        # a kerchief bound over the hair
        for i in range(7):q=i/6;c.tube([H(math.sin(a)*(.086+.004*q),1.732+.035*q-.012*math.cos(a)+.01*math.sin(2*a+i),-.004+math.cos(a)*(.101-.012*q)) for a in np.linspace(0,6.283,34)],.0105,.002,2,gn=3,gd=.2)
    else:
        a0,a1=M(-.93,.66,23.95),M(-1.42,1.16,25.30);d=a1-a0;c.tube([a0,a0+d*.33,a0+d*.66,a1],[.040,.034,.027,.022],.004,4);rg=np.random.default_rng(2)
        for i in range(16):q=rg.random();a=rg.random()*6.28;k=V(math.cos(a),.0,math.sin(a));c.ell(a0+d*q+k*(.034-.012*q),(.013,.016,.013),.008)
        # helmet with a low crest
        c.frame(H(0,1.700,-.006),m.G['head']);c.ell((0,.012,-.002),(.093,.092,.112),.002);c.cut('ell',(0,-.075,.075),(.080,.075,.075),.006);c.tube([(math.sin(a)*.094,-.010+.018*abs(math.sin(a/2)),math.cos(a)*.113) for a in np.linspace(-3.14,3.14,40)],.009,.002,2);c.tube([(0,.085,.075),(0,.118,.02),(0,.105,-.06),(0,.05,-.115)],[.010,.016,.016,.008],.004,5,gn=4,gd=.3);c.frame()
        for i in range(12):a=(i-5.5)*.16;c.tube([H(math.sin(a+math.pi)*.07,1.66,.02+math.cos(a+math.pi)*.095),H(math.sin(a+math.pi)*.085,1.61,.0+math.cos(a+math.pi)*.10),H(math.sin(a+math.pi)*.075,1.555+.01*(i%3),-.0+math.cos(a+math.pi)*.085)],[.011,.014,.004],.003,4,gn=4,gd=.3)
    c.floor(0);return c.mesh(tris,.30,focus=(tuple(map(float,H(0,1.66,.08))),.14,2.0))
# ---------------------------------------------------------------- cloth drawn through measured points
def cloth(c,rows,t=.014,nf=0,amp=.02,k=.012,seed=1,ends=(.3,1.),nu=10,nv=10,ph=None,fray=0.):
    """rows of points from the top of a cloth to its hem; folds run down it"""
    G=surf(rows,nv,nu);n,w=G.shape[:2];a=np.gradient(G,axis=0);b=np.gradient(G,axis=1);N=np.cross(a,b);N/=np.linalg.norm(N,axis=2,keepdims=True)+1e-9;g=np.random.default_rng(seed);p=g.random(4)*6.28 if ph is None else ph;x=np.linspace(0,1,w)[None];y=np.linspace(0,1,n)[:,None]
    if nf:u=nf*x+p[0]/6.283+.18*np.sin(2.6*y+p[2]);t_=u%1;f=np.where(t_<.68,t_/.68,(1-t_)/.32)*2-1;f=f*(.75+.35*np.sin(3.1*np.floor(u)+p[1]))+.35*np.sin(6.283*nf*2.3*x+p[1]-1.8*y);G=G+N*(f*amp*(ends[0]+(ends[1]-ends[0])*y))[...,None]
    if fray:G[...,1]+=fray*y**6*np.sin(x*31+p[3])
    T=np.full((n,w),t);T[[0,-1]]*=1.5;T[:,[0,-1]]*=1.5;c.sheet(G,T,k);return G
def slab(c,p,r,k=.004,ypr=(0,0,0),round_=.006):c.ell(p,r,k,ypr,box=round_)
# ---------------------------------------------------------------- Queen Victoria enthroned
def queen(cell=.0072,tris=14000):
    c=Clay((-.66,-.02,-.36),(.66,1.66,.86),cell,.03);M=model('queen')
    P={'spine':(0,2,0),'neck':(0,2,0),'hand.R':(.75,-.05,.65,60),'hand.L':(-.25,.10,.8,-60),'curl.R':(20,58,60,62,64),'curl.L':(10,30,34,36,38),'foot.L':(.12,-.30,.95),'foot.R':(-.12,-.30,.95)}
    m=place(c,P,(0,1,.05),(0,-.02,1),(0,1,-.06),(-.02,.08,1),(0,.675,-.05),1.13,{'R':(M(.60,3.60,15.95),(-.9,-.5,.1)),'L':(M(-.62,3.15,15.98),(.8,-.6,.0)),'fL':(V(.13,.375,.40),(.15,.5,1)),'fR':(V(-.13,.375,.40),(-.15,.5,1))},sex='female',age='old',muscle='averagemuscle',more={'head-fat-incr':.45,'neck-double-incr':.25,'head-scale-horiz-decr':1.5,'head-scale-vert-decr':2.3,'head-scale-depth-decr':1.4,'neck-scale-vert-incr':1.6,'neck-scale-horiz-decr':.8,'torso-scale-horiz-incr':.5,'cheek-volume-incr':.0} if 0 else {'head-fat-incr':.9,'neck-double-incr':.8,'torso-scale-horiz-incr':.5});J=m.j;body=m.body;T=lambda *p:m.trunk([p])[0];H=lambda *p:m.at('head',p)
    c.F=np.minimum(m.pad({3:.014,4:.016,5:.016,8:.02,9:.02},.014),body).astype(np.float32)
    # the throne: seat, arms on lion-headed posts
    slab(c,(0,.52,-.02),(.33,.235,.25));
    for g in(-1,1):
        slab(c,(g*.372,.868,.06),(.056,.022,.31),round_=.012);slab(c,(g*.372,.835,.06),(.046,.016,.29));slab(c,(g*.372,.56,.02),(.040,.27,.26));slab(c,(g*.375,.60,.29),(.044,.24,.045))
    # dress: over the knees and straight down to the footstool
    c.F=join(c.F,lap(c,m,.375,.020,.05),.03)
    rows=[[(1.0,3.55,15.35),(.55,3.70,15.52),(.10,3.55,15.38),(-.5,3.7,15.45),(-.9,3.4,15.2)],[(1.04,3.95,14.95),(.56,4.08,15.35),(.12,3.95,15.0),(-.5,4.05,15.3),(-.9,3.9,14.9)],[(1.02,4.15,14.35),(.58,4.32,14.65),(.12,4.22,14.4),(-.45,4.3,14.6),(-.9,4.2,14.3)],[(1.04,4.34,13.98),(.6,4.50,14.02),(.13,4.46,13.95),(-.45,4.5,13.95),(-.9,4.4,13.8)],[(1.06,4.42,13.88),(.62,4.60,13.88),(.13,4.58,13.88),(-.45,4.58,13.86),(-.9,4.5,13.84)]]
    cloth(c,[[M(*p) for p in q[::-1]] for q in rows],.016,0,.0,.03,3,fray=.008)
    for x,z in((-.255,.655),(.185,.675)):c.tube([(x,.31,z),(x,.27,z+.01)],[.010,.010],.004,2);c.tube([(x,.28,z+.01),(x,.25,z+.014),(x,.205,z+.014)],[.012,.020,.024],.004,3,gn=10,gd=.25)
    # cape of the mantle round the shoulders and over the arms
    F5=np.where(np.isin(m.L,(5,)),body,np.maximum(body,.06)).astype(np.float32)-.034;cape=soft(c,fall(c,F5,(0,-1,-.12),.10,.90),.018);c.F=join(c.F,cape,.02)
    for g in(-1,1):cloth(c,[[T(g*.050,1.465,-.055),T(g*.085,1.440,.03),T(g*.130,1.33,.125)],[T(g*.12,1.435,-.07),T(g*.155,1.425,.02),T(g*.175,1.31,.115)],[T(g*.175,1.38,-.08),T(g*.205,1.37,.01),T(g*.215,1.25,.11)],[T(g*.205,1.27,-.09),T(g*.245,1.24,.0),T(g*.25,1.16,.10)]],.013,2.2,.012,.012,5+g)
    # left side: the mantle crosses the lap, runs over the left knee and falls in one great sweep past the footstool to the drum's foot
    base_=c.copy();L=[[(.15,3.75,15.48),(-.40,3.62,15.66),(-.80,3.30,15.70),(-1.12,3.05,15.86),(-1.30,2.35,15.9)],[(.16,4.12,15.25),(-.42,4.22,15.42),(-.86,4.0,15.3),(-1.18,3.55,15.35),(-1.42,2.6,15.3)],[(.10,4.46,14.72),(-.30,4.58,14.88),(-.85,4.42,14.75),(-1.24,3.9,14.6),(-1.52,2.75,14.6)],[(-.42,4.72,14.42),(-.62,4.76,14.40),(-1.0,4.55,14.2),(-1.42,3.9,14.05),(-1.62,2.85,13.9)],[(-.36,4.80,13.62),(-.70,4.88,13.62),(-1.12,4.62,13.5),(-1.54,3.95,13.4),(-1.70,2.9,13.1)],[(-.86,4.80,13.24),(-1.10,4.72,13.14),(-1.36,4.40,13.0),(-1.62,3.9,12.98),(-1.76,2.9,12.75)],[(-1.24,4.50,12.92),(-1.36,4.36,12.80),(-1.52,4.14,12.76),(-1.66,3.85,12.75),(-1.78,2.9,12.75)]]
    cloth(c,[[M(*p) for p in q] for q in L],.017,2.0,.018,.014,2,(.2,1.),ph=(3.0,2.,0.,0.))
    Rr=[[(1.0,3.80,15.0),(1.20,3.82,15.0),(1.40,3.45,15.1),(1.50,2.9,15.55),(1.48,2.2,15.9)],[(1.08,4.05,14.45),(1.30,3.98,14.5),(1.58,3.6,14.6),(1.66,3.0,14.7),(1.66,2.2,14.8)],[(1.08,4.26,13.93),(1.36,4.10,13.9),(1.66,3.68,13.9),(1.76,3.05,13.9),(1.76,2.2,13.9)],[(1.0,4.32,13.48),(1.36,4.18,13.4),(1.72,3.66,13.3),(1.84,3.0,13.1),(1.85,2.2,13.1)],[(1.14,4.24,13.06),(1.48,3.98,12.95),(1.80,3.55,12.85),(1.92,2.9,12.75),(1.92,2.2,12.75)],[(1.28,4.05,12.78),(1.58,3.80,12.76),(1.90,3.48,12.75),(1.98,2.9,12.75),(1.96,2.2,12.75)]]
    cloth(c,[[M(*p) for p in q] for q in Rr],.017,3.0,.036,.014,4,(.35,1.),ph=(1.2,.5,.6,0))
    kn=M(.1,4.0,15.2)
    c.F=np.where(np.abs(c.F)<.05,gaussian_filter(c.F.clip(-.06,.06),1.),c.F).astype(np.float32)
    # what the chisel adds: long folds that run out from the knees and gather toward the floor
    pleat(c,lambda p:np.stack([p[:,0]*.55,-np.ones(len(p)),.25+0*p[:,0]],1),lambda p:np.clip((.86-p[:,1])*7,0,1)*np.clip((p[:,2]-.18)*8,0,1)*np.clip((np.abs(p[:,0]+.02)-.04)*8,.5,1)*np.where(np.abs(p[:,0]-.34)<.12,.55,1.),.024,.135,.70,5,.20,1.,.45)
    pleat(c,lambda p:np.stack([p[:,0]*.4,-np.ones(len(p)),0*p[:,0]],1),lambda p:np.clip((p[:,1]-.84)*8,0,1)*np.clip((1.12-p[:,1])*8,0,1)*np.clip((np.abs(p[:,0])-.13)*12,0,1)*(p[:,2]<.35),.018,.045,.35,8,.26)
    c.crisp(.7,.022,.009)
    # lion heads on the posts
    for u in(1.26,-1.24):
        p=M(u,3.72,15.22);k=.052;c.ell(p,(k,k*1.1,k),.006);c.ell(p+V(0,-.012,.045),(.028,.026,.030),.008);c.ell(p+V(0,-.038,.036),(.021,.013,.024),.005);c.cut('tube',[p+V(-.022,-.026,.066),p+V(.022,-.026,.066)],.004,.003,2)
        for g in(-1,1):c.cut('ell',p+V(g*.017,.012,.044),(.008,.006,.010),.004);c.ell(p+V(g*.034,.044,.012),(.014,.016,.010),.004)
        for i in range(16):a=-2.6+5.2*i/15;d=V(math.sin(a),math.cos(a),0);c.tube([p+d*.036+V(0,0,.024),p+d*.058+V(0,0,.014),p+d*.072+V(0,-.012,-.008)],[.010,.015,.004],.003,4,gn=4,gd=.3)
    # low bodice with a bow and a lace edge; puffed sleeve on the right
    for q in range(26):
        a=-1.25+2.5*q/25;p=c.skin([T(math.sin(a)*.150,1.325-.030*math.cos(a)+.03*abs(math.sin(a)),.030+math.cos(a)*.150)])[0];c.ell(p,(.010,.014,.010),.004)
    b=c.skin([T(0,1.300,.17)])[0]+V(0,0,.004)
    for g in(-1,1):c.tube([b,b+V(g*.030,.018,.008),b+V(g*.052,.002,.004),b+V(g*.028,-.010,.010),b],[.007,.012,.013,.010,.007],.003,5,gn=3,gd=.25);c.tube([b,b+V(g*.022,-.035,.008),b+V(g*.030,-.065,.010)],[.007,.010,.007],.003,4)
    c.ell(b,(.012,.012,.010),.003)
    bare(c,m,(1,));hands(c,m,(2,7));w=(m.L==6);c.F=np.where(gaussian_filter(w.astype(np.float32),.8)*(m.I[...,0]<0)>.5,np.minimum(c.F,body),c.F).astype(np.float32);neck=(m.L==3)&(np.linalg.norm(m.I-T(0,1.41,.03).astype(np.float32),axis=-1)<.100);c.F=np.where(gaussian_filter(neck.astype(np.float32),1.)>.5,np.minimum(c.F,body),c.F).astype(np.float32)
    # hair parted in the middle under the veil and the small crown
    s=m.s*m.fit[2]
    for g in(-1,1):
        for i in range(9):u=i/8;c.tube([H(g*.004,1.778-.012*u,.072-.10*u),H(g*.045,1.762-.014*u,.074-.10*u),H(g*.078,1.715-.012*u,.050-.075*u),H(g*.083,1.660-.01*u,.018-.05*u),H(g*.070,1.622,-.02-.05*u)],np.array([.006,.0105,.011,.010,.005])*s,.0015,4,gn=3,gd=.3,gp=i)
    na=34
    V0=[[H(math.sin(a)*.070,1.790,.0+math.cos(a)*.070) for a in np.linspace(1.15,2*math.pi-1.15,9)],[H(math.sin(a)*.092,1.735,-.008+math.cos(a)*.098) for a in np.linspace(1.25,2*math.pi-1.25,9)],[H(math.sin(a)*.100,1.640,-.012+math.cos(a)*.108) for a in np.linspace(1.35,2*math.pi-1.35,9)],[H(math.sin(a)*.108,1.550,-.02+math.cos(a)*.115) for a in np.linspace(1.35,2*math.pi-1.35,9)],[T(math.sin(a)*.150,1.44+.02*abs(math.cos(a)),-.03+math.cos(a)*.125) for a in np.linspace(1.3,2*math.pi-1.3,9)],[T(math.sin(a)*.200,1.33,-.04+math.cos(a)*.150) for a in np.linspace(1.25,2*math.pi-1.25,9)]];cloth(c,V0,.0085,5,.007,.004,6,(.3,1.2));c.ell(H(0,1.775,-.010),(.068*s,.030*s,.076*s),.01)
    C0=H(0,1.808,.004);S_=m.G['head'];c.frame(C0,S_);r0=.050*s
    c.tube([(math.sin(a)*r0,-.010,math.cos(a)*r0) for a in np.linspace(0,6.283,30)],.0095,.002,2)
    for i in range(8):
        a=i*math.pi/4;d=V(math.sin(a),0,math.cos(a));c.tube([d*r0,d*r0*1.22+V(0,.022,0),d*r0*1.05+V(0,.042,0),d*r0*.35+V(0,.052,0),V(0,.050,0)],[.007,.0065,.006,.006,.006],.002,4);c.ell(d*r0*1.18+V(0,.014,0),(.010,.012,.010),.002)
    c.ell((0,.030,0),(r0*.92,.024,r0*.92),.004);c.ell((0,.066,0),(.012,.012,.012),.002);c.tube([(0,.07,0),(0,.095,0)],.005,.002,2);c.tube([(-.012,.086,0),(.012,.086,0)],.005,.002,2);c.frame()
    # sceptre and orb
    a,b=M(1.24,2.75,16.47),M(-.05,4.22,15.68);d=b-a;c.tube([a,b],[.0125,.0125],.002,2);
    for q in np.linspace(.62,.97,12):ring(c,a+d*q,d,.0125,.0055,.002)
    for q in(.0,.12,.58,1.):c.ell(a+d*q,(.019,.019,.019),.003)
    o=M(-.50,3.30,16.20);globe(c,o,.080);ring(c,o,V(0,1,.1),.079,.006,.002)
    c.tube([o+V(0,.076,0),o+V(0,.092,0)],[.018,.013],.004,2);f=o+V(0,.092,0)                      # the little Victory on the orb
    c.tube([f,f+V(0,.05,.0),f+V(0,.085,0)],[.015,.016,.013],.004,3,gn=5,gd=.2);c.ell(f+V(0,.108,.002),(.0095,.012,.010),.003)
    for g in(-1,1):c.tube([f+V(g*.012,.078,0),f+V(g*.028,.095,-.006),f+V(g*.024,.122,-.008)],[.008,.009,.002],.002,3,flat=.5,axis=(0,0,1))
    c.floor(0);return c.mesh(tris,.32,focus=[(tuple(map(float,H(0,1.66,.08))),.15,2.4),(tuple(map(float,o)),.12,1.4)])
def curls(m,n=110,L=.055,seed=4):shell_head(m,n=n,L=L,seed=seed,flick=1.5)
# ---------------------------------------------------------------- Motherhood, or Charity, toward the palace
def charity(cell=.0072,tris=11000):
    c=Clay((-.50,-.02,-.30),(.52,1.24,.70),cell,.03);M=model('charity')
    P={'spine':(-4,-12,2),'neck':(0,-10,0),'hand.R':(.9,-.2,.2,-60),'hand.L':(.2,-.6,.7,0),'curl.R':(10,22,24,26,28),'curl.L':(10,22,24,26,28),'foot.L':(.10,-.35,.93),'foot.R':(-.10,-.35,.93)}
    m=place(c,P,(-.02,1,.52),(-.05,-.1,1),(.02,.95,.30),(.03,-.36,.93),(.03,.415,-.10),.97,{'R':(V(-.08,.56,.33),(-.8,-.8,.0)),'L':(V(.21,.56,.30),(.9,-.5,.1)),'fL':(V(.15,.095,.42),(.15,.3,1)),'fR':(V(-.12,.095,.40),(-.15,.3,1))},sex='female',age='young',muscle='averagemuscle');body=m.body;T=lambda *p:m.trunk([p])[0];H=lambda *p:m.at('head',p);J=m.j
    c.F=np.minimum(m.pad({3:.010,4:.014,5:.012,8:.02,9:.02},.014),body).astype(np.float32);slab(c,(0,.24,-.08),(.26,.22,.20));c.F=join(c.F,lap(c,m,.02,.018,.16),.03)
    # lap and skirt, drawn down to the step in one broad fall
    rows=[[(-.80,-3.0,15.55),(-.60,-3.42,15.35),(.0,-3.45,15.22),(.50,-3.42,15.32),(.72,-3.1,15.3)],[(-.92,-3.3,15.0),(-.62,-3.70,15.0),(.0,-3.62,14.85),(.52,-3.70,14.98),(.80,-3.35,14.9)],[(-.98,-3.42,14.45),(-.64,-3.80,14.42),(.05,-3.82,14.40),(.62,-3.80,14.5),(.86,-3.45,14.45)],[(-1.0,-3.45,13.95),(-.62,-3.84,13.92),(.15,-3.92,13.92),(.70,-3.84,14.25),(.86,-3.5,14.3)],[(-1.02,-3.45,13.80),(-.62,-3.86,13.79),(.2,-3.95,13.80),(.76,-3.84,14.12),(.88,-3.5,14.2)]]
    cloth(c,[[M(p[0]*.94,p[1]+.13,p[2]-.04) for p in q] for q in rows],.040,0,0,.03,3);cloth(c,[[M(*p) for p in q] for q in rows],.020,0,0,.03,3)
    # mantle over the shoulders, sheltering a child on either side
    A=[[(-.52,-2.2,15.78),(-.62,-2.6,15.62),(-.62,-2.95,15.38)],[(-.86,-2.2,15.25),(-.98,-2.7,15.12),(-.88,-3.1,15.0)],[(-1.02,-2.2,14.6),(-1.14,-2.8,14.68),(-1.10,-3.25,14.75)],[(-1.12,-2.2,14.0),(-1.27,-2.8,14.0),(-1.26,-3.2,14.08)],[(-1.16,-2.2,13.76),(-1.33,-2.8,13.76),(-1.31,-3.25,13.78)]]
    cloth(c,[[M(*p) for p in q] for q in A],.017,2.2,.030,.012,7,(.4,1.))
    A=[[(.36,-2.2,15.86),(.52,-2.55,15.68),(.66,-2.75,15.5)],[(.78,-2.2,15.45),(.95,-2.55,15.4),(1.02,-2.75,15.32)],[(1.0,-2.2,14.8),(1.12,-2.7,14.7),(1.14,-2.95,14.7)],[(1.10,-2.2,14.0),(1.24,-2.75,14.0),(1.26,-3.05,14.06)],[(1.14,-2.2,13.76),(1.30,-2.75,13.76),(1.32,-3.1,13.77)]]
    cloth(c,[[M(*p) for p in q] for q in A],.017,2.2,.030,.012,9,(.4,1.))
    c.F=np.where(np.abs(c.F)<.05,gaussian_filter(c.F.clip(-.06,.06),1.),c.F).astype(np.float32)
    pleat(c,lambda p:np.stack([p[:,0]*.5+.35,-np.ones(len(p)),.2+0*p[:,0]],1),lambda p:np.clip((.50-p[:,1])*8,0,1)*np.clip((p[:,1]-.0)*20,0,1)*np.clip((p[:,2]-.15)*8,.4,1)*np.clip((.27-p[:,0])*12,0,1),.026,.110,.60,11,.24,1.,.5)
    pleat(c,lambda p:np.stack([-p[:,0]*.7,-np.ones(len(p)),.2+0*p[:,0]],1),lambda p:np.clip((p[:,1]-.52)*8,0,1)*np.clip((T(0,1.30,.1)[1]-p[:,1])*9,0,1),.007,.042,.30,8,.3)
    # the infant in the crook of her arm
    q0,q1=M(-.50,-2.95,16.10),M(.02,-3.22,15.72);d=q1-q0;c.tube([q0+d*.12,q0+d*.4+V(0,0,.01),q0+d*.8,q1],[.058,.078,.066,.040],.012,5,gn=6,gd=.12);c.crisp(.7,.022,.009)
    bare(c,m,(1,));bare(c,m,(3,),T(0,1.37,.07),.160);hands(c,m,(2,7,10));face(c,m,1.3);w=(m.L==6)&(m.I[...,0]>0);c.F=np.where(gaussian_filter(w.astype(np.float32),.8)>.5,np.minimum(c.F,body),c.F).astype(np.float32)
    b=q0+V(-.005,.035,.02);c.ell(b,(.060,.064,.064),.006);c.ell(b+V(.028,-.022,.030),(.032,.034,.030),.012);c.ell(b+V(.046,-.016,.046),(.007,.008,.007),.004)
    # her arm round it, in a wide sleeve, and the hand spread on the swaddling
    c.tube([M(-.50,-2.42,15.88),M(-.76,-2.72,15.58),M(-.80,-2.98,15.38),M(-.55,-3.28,15.34),M(-.20,-3.42,15.40)],[.050,.060,.064,.054,.036],.012,7,gn=5,gd=.16);w_=M(-.16,-3.43,15.41);c.tube([w_,M(-.02,-3.46,15.42)],[.030,.034],.008,3,flat=.6,axis=(0,.3,1))
    for i in range(4):c.tube([M(-.02,-3.47,15.48-.045*i),M(.12,-3.46,15.47-.050*i),M(.22,-3.42,15.44-.052*i)],[.0105,.0095,.007],.002,4)
    # the elder boy leaning on her knee
    B=c.copy();c.F=np.full_like(B,1e3);k=Man.__init__
    b2=place(c,{'spine':(0,-14,0),'neck':(0,-8,0),'hand.L':(-.8,.2,.5,0),'hand.R':(-.8,.2,.5,0),'curl.L':(20,44,48,50,52),'curl.R':(20,44,48,50,52)},(-.42,1,.12),(-.80,-.1,.60),(-.40,.90,.1),(-.30,-.12,.95),M(1.06,-3.05,15.10),.56,{'L':(M(.70,-3.42,15.62),(.9,-.4,.3)),'R':(M(.60,-3.38,15.66),(-.2,-.5,-.6)),'fL':(M(1.10,-3.62,13.92),(-.3,.2,.9)),'fR':(M(1.02,-3.35,13.92),(-.4,.2,.6))},sex='male',age='child',muscle='averagemuscle',more={'head-scale-horiz-incr':.6,'head-scale-vert-incr':.6,'head-scale-depth-incr':.6})
    c.F=b2.body.copy();curls(b2,90,.060);c.F=np.minimum(c.F,B);B=c.copy();c.F=np.full_like(B,1e3)
    # the little one crouched at her foot
    b3=place(c,{'spine':(0,-10,0),'neck':(0,8,0),'curl.L':(16,34,36,38,40),'curl.R':(16,34,36,38,40)},(.22,1,.25),(.5,-.1,.85),(.25,1,.05),(.12,.10,1.),M(-1.17,-3.36,13.99),.80,{'L':(M(-.70,-3.72,14.16),(.3,-.8,.3)),'R':(M(-.78,-3.76,14.13),(-.8,-.3,.6)),'fL':(M(-.76,-3.78,13.83),(.2,.6,.7)),'fR':(M(-.92,-3.86,13.83),(-.8,.7,.5))},sex='male',age='baby',muscle='averagemuscle')
    c.F=b3.body.copy();curls(b3,80,.055,6);c.F=np.minimum(c.F,B)
    # her hair is bound in a kerchief
    s=m.s*m.fit[2];c.frame(H(0,1.705,-.010),m.G['head']);c.ell((0,-.004*s,-.002*s),(.094*s,.096*s,.113*s),.004);c.frame()
    for i in range(6):q=i/5;e=math.sqrt(1-(.93*q)**2);c.tube([H(math.sin(a)*.097*e,1.704+.086*q+.014*math.cos(a)*(1-q),-.012+math.cos(a)*.116*e) for a in np.linspace(0,6.283,34)],.0075,.004,2,gn=3,gd=.22)
    c.ell(H(0,1.655,-.088),(.030,.026,.028),.012)
    for g in(-1,1):c.tube([H(g*.084,1.712,.03),H(g*.092,1.675,-.005),H(g*.080,1.632,-.035),H(g*.052,1.612,-.07)],[.012,.020,.020,.012],.008,5,gn=3,gd=.3)
    c.floor(0);return c.mesh(tris,.30,focus=[(tuple(map(float,H(0,1.66,.08))),.13,2.2),(tuple(map(float,b2.at('head',(0,1.66,.06)))),.11,2.),(tuple(map(float,b3.at('head',(0,1.66,.06)))),.10,1.7)])
def calm(c,s=.8):c.F=np.where(np.abs(c.F)<.05,gaussian_filter(c.F.clip(-.06,.06),s),c.F).astype(np.float32)
def bare(c,m,parts=(1,),near=None,r=.1):
    w=np.isin(m.L,parts)
    if near is not None:w&=np.linalg.norm(m.I-np.asarray(near,np.float32),axis=-1)<r
    c.F=np.where(gaussian_filter(w.astype(np.float32),.8)>.5,m.body,c.F).astype(np.float32)
def face(c,m,lid=1.):
    """the eyes, the brow and the mouth cut deep enough to be read from the ground"""
    R=m.G['head'];el,er,mo=(V(*m.j[k]) for k in('eye.L','eye.R','mouth'));h=float(np.linalg.norm(el-er))/.062;q=c.c
    L=lambda o,g,P,w,d:c.score([o+R@V(g*x*h,y*h,z*h) for x,y,z in P],max(w*h,1.5*q),max(d*h,.75*q),q*.6,8)
    for g,e in((1,el),(-1,er)):
        L(e,g,[(-.0155,-.001,.013),(-.006,.0085,.016),(.006,.0085,.015),(.0165,.000,.008)],.0060,.0045*lid);L(e,g,[(-.013,-.005,.012),(0,-.0085,.014),(.013,-.004,.009)],.0055,.0032)
        L(e,g,[(-.017,.006,.014),(-.0165,-.003,.012)],.010,.0055);L(mo,g,[(.0235,.002,.004),(.027,-.002,.0)],.007,.004)
    L(mo,1,[(-.023,.001,.006),(-.010,.0015,.012),(0,0,.014),(.010,.0015,.012),(.023,.001,.006)],.0055,.0050);L(mo,1,[(-.013,-.0165,.010),(0,-.018,.011),(.013,-.0165,.010)],.010,.0035)
def add(c,G):c.F=np.minimum(c.F,G).astype(np.float32)
def fresh(c):B=c.F.copy();c.F=np.full_like(B,1e3);return B
KID=dict(sex='male',age='child',muscle='averagemuscle',more={'universal-male-child-averagemuscle-averageweight':.25,'universal-male-child-averagemuscle-maxweight':.75,'head-scale-horiz-incr':1.5,'head-scale-vert-incr':1.3,'head-scale-depth-incr':1.5,'stomach-tone-decr':.6})
def frond(c,P,n=16,L=.11,w=.012,up=(0,0,1),sp=.7):
    Q=spline(np.array(P,float),10);c.tube(P,[.012,.010,.006],.003,6);D=np.gradient(Q,axis=0);D/=np.linalg.norm(D,axis=1,keepdims=True)
    for i in range(n):
        k=int((.32+.66*i/(n-1))*(len(Q)-1));sd=np.cross(D[k],V(*up));sd/=np.linalg.norm(sd)+1e-9
        for g in(-1,1):l=L*(1.1-.4*i/n);c.tube([Q[k],Q[k]+(D[k]*.7+sd*g*sp*.6)*l*.55,Q[k]+(D[k]*1.0+sd*g*sp*.75)*l],[w*.6,w,w*.15],.001,4,flat=.45,axis=up)
# ---------------------------------------------------------------- the winged angels of Truth and of Justice, with those who attend them
def angel(kind,cell=.0074,tris=12000):
    tr=kind=='truth';M=model(kind);g=1 if tr else -1;c=Clay((-1.02,-.02,-.66) if tr else(-.86,-.02,-.66),(.86,2.34,.42),cell,.03)
    # Q: a place given for Truth's side in u,v,h and used as it stands; W: wing points, spread about the figure's own middle
    v0=.3 if tr else -.05
    if tr:P={'spine':(4,-4,3),'neck':(6,4,0),'hand.R':(-.4,.5,.6,0),'hand.L':(.45,-.85,.2,0),'curl.R':(20,40,44,46,48),'curl.L':(6,16,18,22,26),'foot.L':(.10,-.45,.85),'foot.R':(-.1,-.6,.8)};up=(-.05,1,-.10);fr=(-.05,0,1);hu=(0,1,.02);hf=(-.16,-.08,1);to=M(3.42,.44,14.66);R={'R':(M(3.98,-.86,15.30),(-.5,-.8,.0)),'L':(M(3.02,.98,14.95),(.6,-.1,-.7)),'fL':(M(3.42,.62,12.92),(.2,.2,1)),'fR':(M(3.70,.36,12.98),(-.1,.2,1))}
    else:P={'spine':(-6,-4,-2),'neck':(-8,-6,0),'hand.L':(-.2,.1,.9,0),'hand.R':(-.2,-.95,.3,0),'curl.L':(30,66,70,72,74),'curl.R':(8,18,20,22,26),'foot.L':(.10,-.45,.85),'foot.R':(-.1,-.6,.8)};up=(.0,1,-.04);fr=(-.05,0,1);hu=(0,1,.05);hf=(-.25,-.22,1);to=M(-3.38,-.05,14.70);R={'L':(M(-3.92,-.72,15.20),(.6,-.7,-.2)),'R':(M(-3.42,.95,14.55),(-.6,-.2,-.6)),'fL':(M(-3.80,-.16,12.95),(.1,.2,1)),'fR':(M(-3.45,.12,12.92),(-.2,.2,1))}
    m=place(c,P,up,fr,hu,hf,to,1.02,R,sex='female',age='young',muscle='averagemuscle');J=m.j;T=lambda *p:m.trunk([p])[0];H=lambda *p:m.at('head',p);body=m.body
    c.F=np.where(np.isin(m.L,(3,)),body,np.minimum(m.pad({4:.010,8:.012,9:.012},.012),body)).astype(np.float32)
    waist=T(0,1.12,0)[1]
    gown(c,m,.03,waist,.008,.02,(.006,.046),8,4 if tr else 9,(.0,.02),cling=([0,30,60,120,240,300,330,360],[.35,.4,.8,1,1,.8,.4,.35]),top=T(0,1.17 if tr else 1.33,0)[1],t=.012,out=lambda a,q:.02*np.clip((q-.6)/.4,0,1)**1.5-.02*np.sin(np.clip(q*1.1,0,1)*3.14)*np.exp(-((a+180)%360-180)**2/1500.),blouse=.4)
    c.F=join(c.F,np.where(np.isin(m.L,(8,9)),body-.010,np.maximum(body,.05)).astype(np.float32),.05)
    if tr:                                                    # the dress has slipped to the hips and is rolled there
        for k in range(3):c.tube([T(math.sin(a)*(.165+.012*k),1.155-.030*k-.018*math.cos(a+1.),.012+math.cos(a)*(.125+.012*k)) for a in np.linspace(0,6.283,36)],.020-.002*k,.008,2,gn=4,gd=.25)
        ribbon(c,[T(.06,1.15,.14),T(.02,1.02,.18),T(-.03,.88,.17)],.16,.010,2,.012,.01,(0,0,1),(.7,1,.5),4)
    else:
        for y,rr in((1.13,.012),(1.105,.010)):c.tube([T(math.sin(a)*.140,y,.012+math.cos(a)*.115) for a in np.linspace(0,6.283,34)],rr,.004,2)
        ribbon(c,[T(-.19,1.45,-.03),T(-.08,1.43,.09),T(.06,1.40,.12),T(.17,1.45,.0)],.10,.012,1.6,.012,.010,((0,.5,.8),(0,.5,.8)),(1,1,1),6)
    # great mantle spread like a shell behind the arm that shelters the child
    if tr:A=[[(3.02,.66,15.50),(2.80,.85,15.45),(2.62,.90,15.30)],[(3.02,.98,15.12),(2.72,1.28,15.05),(2.52,1.20,14.95)],[(2.95,1.20,14.45),(2.62,1.74,14.35),(2.46,1.55,14.2)],[(2.95,1.20,13.75),(2.62,1.88,13.6),(2.46,1.6,13.5)],[(2.98,1.25,13.15),(2.66,1.98,13.05),(2.48,1.6,13.0)],[(3.0,1.3,12.75),(2.68,2.05,12.75),(2.5,1.6,12.75)]]
    else:A=[[(-3.05,-.42,15.62),(-2.85,-.62,15.60),(-2.62,-.60,15.45)],[(-3.05,-.85,15.25),(-2.72,-1.18,15.15),(-2.50,-1.0,15.0)],[(-2.98,-1.05,14.5),(-2.62,-1.52,14.4),(-2.46,-1.3,14.2)],[(-2.95,-1.05,13.8),(-2.62,-1.62,13.6),(-2.46,-1.4,13.5)],[(-2.98,-1.1,12.75),(-2.68,-1.72,12.75),(-2.5,-1.4,12.75)]]
    cloth(c,[[M(*p) for p in q] for q in A],.015,2.6,.030,.012,3,(.25,1.))
    if tr:A=[[(3.05,.02,15.6),(2.8,-.2,15.6)],[(3.1,-.1,14.9),(2.7,-.45,14.8)],[(3.1,-.15,13.8),(2.65,-.6,13.7)],[(3.1,-.2,12.75),(2.65,-.7,12.75)]]
    else:A=[[(-3.02,.38,15.72),(-2.75,.62,15.8),(-2.45,.75,15.7)],[(-3.08,.72,15.42),(-2.72,1.02,15.55),(-2.40,1.02,15.5)],[(-3.0,.92,15.0),(-2.70,1.15,14.95),(-2.40,1.08,14.9)],[(-2.95,.80,14.2),(-2.65,.95,14.1),(-2.42,.9,14.0)],[(-2.95,.75,12.75),(-2.65,.95,12.75),(-2.45,.9,12.75)]]
    if tr:A=[[q[0],tuple((np.array(q[0])+q[1])/2+[0,-.03,0]),q[1]] for q in A]
    cloth(c,[[M(*p) for p in q] for q in A],.015,2.2,.028,.012,8,(.35,1.))
    # the mantle's edge thrown over the forearm and hanging from it
    e=J['lowerarm01.L' if tr else 'lowerarm01.R'];w=J['wrist.L' if tr else 'wrist.R'];d=(w-e)/np.linalg.norm(w-e);q=e+d*.05
    ribbon(c,[q+V(0,-.16,-.07),q+V(0,-.02,-.055),q+V(0,.040,-.005),q+V(0,.0,.050),q+V(0,-.13,.062),q+V(0,-.27,.060)],.11,.010,2,.012,.010,((0,0,-1),(0,.5,-1),(0,1,0),(0,.4,1),(0,0,1),(0,0,1)),(1,.9,.8,.9,1.1,1.2),11)
    calm(c);pleat(c,lambda p:np.stack([.25*np.sin(p[:,1]*5)+p[:,0]*.15,-np.ones(len(p)),.05+0*p[:,0]],1),lambda p:np.clip((waist+(.0 if tr else .18)-p[:,1])*8,0,1)*np.clip(p[:,1]*14,0,1)*np.where((p[:,2]>.0)&(np.abs(p[:,0]-to[0])<.13)&(p[:,1]>.40),.5,1.),.026,.062,.55,4 if tr else 12,.26,1.,.35)
    c.crisp(.7,.020,.008);bare(c,m,(1,2));hands(c,m,(5,6,7,10) if tr else (6,7,10));face(c,m)
    if tr:bare(c,m,(3,),T(0,1.34,.02),.17)
    # wings, folded up against the pedestal
    for sg in(1,-1):
        a=lambda u,y,h:M(g*u,v0+sg*y,h);n=17
        wing(c,[a(2.92,.17,15.40),a(2.90,.26,16.05),a(2.72,.42,16.50),a(2.38,.88,17.02),a(2.06,1.34,17.86)],[a(2.62,.28,14.95),a(2.26,.86,14.90),a(2.08,1.32,15.40),a(2.0,1.55,16.3),a(1.99,1.53,17.1),a(2.03,1.38,17.84)],14,(sg*-.35*g,0,1),.078,.012,(.055,.064,.046,.012),2,.07,.55,.60)
        calm(c,.7)
    if tr:
        coif(c,m,(0,1.72,-.098),.038);wreath(c,m,1.742,L=.040,n=11)
        k=M(3.95,-.66,15.50);ax=V(.15,.12,1);ax/=np.linalg.norm(ax);u=np.cross(V(0,1,0),ax);u/=np.linalg.norm(u);v=np.cross(ax,u);E=lambda r_,o=0,j=0:[k+ax*o+(u*math.cos(t)*.86+v*math.sin(t)*1.05)*r_*(1+j*math.sin(9*t)) for t in np.linspace(0,6.283,50)]
        c.frame(k,np.column_stack([u,v,ax]));c.ell((0,0,0),(.150,.180,.012),.003);c.frame();c.tube(E(.170,.0,.03),.013,.004,2);c.tube(E(.140,.010),.006,.003,2);wr=J['wrist.R']
        for i in range(9):t=2.2+i*.5;p=k+(u*math.cos(t)*.86+v*math.sin(t)*1.05)*.170;c.tube([p,p+(u*math.cos(t+.5)+v*math.sin(t+.5))*.03+ax*.016],[.018,.006],.004,2)
    else:
        s=m.s*m.fit[2];c.frame(H(0,1.705,-.006),m.G['head']);c.ell((0,.010,-.002),(.092*s,.090*s,.108*s),.002);na=60
        c.sheet(np.array([[(math.sin(a)*(.088+.034*q)*s,(-.004-.030*q-.016*q*math.cos(a+3.14))*s,math.cos(a)*(.104+.036*q)*s) for q in np.linspace(0,1,8)] for a in np.linspace(0,6.283,na)]),.0065,.004);c.tube([(math.sin(a)*.093*s,.006,math.cos(a)*.109*s) for a in np.linspace(0,6.283,34)],.007,.002,2);c.ell((0,.100*s,0),(.016,.012,.016),.006)
        for i in range(18):a=i*.349;o=V(math.sin(a),0,math.cos(a));b=V(math.sin(a)*.094*s,.008+.010*(i%2),math.cos(a)*.110*s);t=V(math.cos(a),0,-math.sin(a))*(1 if i<9 else -1);c.tube([b,b+t*.018+o*.014+V(0,.014,0),b+t*.036+o*.014+V(0,.026,0)],[.004,.010,.0015],.001,4,flat=.4,axis=o)
        c.frame();h=M(-4.0,-.76,15.24);t0=M(-3.52,-.80,13.35);d=(h-t0)/np.linalg.norm(h-t0);sd=np.cross(d,V(1,0,.2));sd/=np.linalg.norm(sd)
        c.tube([t0,h-d*.05],[.018,.024],.002,3,flat=.36,axis=np.cross(d,sd));c.tube([h-d*.05,h+d*.10],.014,.002,2,gn=8,gd=.2);c.ell(h+d*.125,(.023,.023,.023),.003)
        for q in(-1,1):b=h-d*.055;c.tube([b,b+sd*q*.06,b+sd*q*.105-d*.030*q*-1],[.012,.012,.017],.002,4)
    B=fresh(c)
    # the boy
    if tr:b=place(c,{'spine':(-6,2,-4),'neck':(-20,6,0),'hand.L':(-.6,.1,.5,0),'hand.R':(.1,.6,.6,0),'curl.L':(30,62,66,70,72),'curl.R':(30,62,66,70,72),'foot.L':(.5,-.5,.7),'foot.R':(.2,-.5,.8)},(.02,1,-.04),(.62,0,.75),(-.12,1,.02),(-.30,.18,.9),M(3.20,1.42,13.86),.66,{'L':(M(3.46,1.74,13.88),(.8,-.5,-.3)),'R':(M(3.66,1.55,14.18),(-.6,-.7,.2)),'fL':(M(2.98,1.88,12.83),(.5,.2,.6)),'fR':(M(3.36,1.44,12.83),(.2,.2,1))},**KID)
    else:b=place(c,{'spine':(4,0,2),'neck':(6,8,0),'hand.L':(.0,-.4,.9,0),'hand.R':(.1,-.5,.8,0),'curl.L':(20,50,54,58,60),'curl.R':(20,50,54,58,60),'foot.L':(.1,-.5,.8),'foot.R':(-.1,-.5,.8)},(-.02,1,-.05),(-.35,0,.92),(.05,1,-.05),(-.42,.18,.9),M(-3.30,-1.08,13.82),.66,{'L':(M(-3.72,-1.10,13.75),(.7,-.5,.1)),'R':(M(-3.66,-.86,13.80),(-.6,-.6,.0)),'fL':(M(-3.12,-1.40,12.86),(.4,.2,.8)),'fR':(M(-3.62,-1.05,12.83),(-.1,.2,1))},**KID)
    c.F=b.body.copy();curls(b,100,.062,5);add(c,B)
    if tr:frond(c,[M(3.22,1.86,13.42),M(3.52,1.72,13.98),M(3.90,1.62,14.60)],11,.23,.014,(.3,.2,.9));c.tube([M(3.18,1.87,13.36),M(3.52,1.72,13.98)],[.017,.013],.003,3,gn=5,gd=.3)
    B=fresh(c);F1=tuple(map(float,b.at('head',(0,1.66,.06))))
    if tr:     # a seated woman in a cap bends over a great open book
        q=place(c,{'spine':(-14,-16,0),'neck':(-4,-14,0),'hand.L':(-.2,-.6,.6,0),'hand.R':(-.4,-.6,.5,0),'curl.L':(14,34,38,40,42),'curl.R':(14,34,38,40,42)},(-.12,1,.10),(-.75,0,.62),(-.2,.9,.3),(-.62,-.55,.55),M(3.42,-.80,13.48),.93,{'L':(M(3.86,-1.10,13.62),(.6,-.4,.3)),'R':(M(3.42,-1.62,13.70),(-.5,-.4,-.4)),'fL':(M(4.0,-.98,12.88),(.1,.8,.8)),'fR':(M(3.52,-1.72,12.88),(-.7,.8,.2))},sex='female',age='young',muscle='averagemuscle')
        c.F=np.minimum(q.pad({3:.010,5:.010,4:.014,8:.016,9:.016},.012),q.body).astype(np.float32);c.F=join(c.F,lap(c,q,.01,.016,.10),.03);X=q.trunk([[0,1.0,0]])[0]
        pleat(c,lambda p:np.stack([p[:,0]*0-.2,-np.ones(len(p)),.3+0*p[:,0]],1),lambda p:np.clip((X[1]+.25-p[:,1])*8,0,1)*np.clip(p[:,1]*14,0,1),.018,.055,.35,21,.3);c.crisp(.7,.02,.008);bare(c,q,(1,2));hands(c,q,(6,7,10));Hq=lambda *p:q.at('head',p)
        c.frame(Hq(0,1.710,-.010),q.G['head']);c.ell((0,0,0),(.084,.080,.100),.005);c.frame()
        for i in range(4):c.tube([Hq(math.sin(a)*.084,1.700+.020*i+.018*math.cos(a),-.008+math.cos(a)*(.101-.004*i)) for a in np.linspace(0,6.283,30)],.0075,.003,2)
        # the book across her knees
        k=M(3.66,-1.50,13.60)
        for sg in(-1,1):
            o=[M(3.62+.20*sg-.0,-1.42-.26*sg,13.66+.02*abs(sg)),M(3.92+.20*sg,-1.70-.26*sg,13.02)]
        G=[[M(3.40,-1.95,13.80),M(3.62,-1.66,13.76),M(3.80,-1.38,13.80)],[M(3.58,-2.0,13.46),M(3.78,-1.74,13.42),M(3.96,-1.46,13.46)],[M(3.72,-2.05,13.10),M(3.92,-1.80,13.06),M(4.10,-1.52,13.10)]];cloth(c,G,.024,0,0,.004)
    else:      # a kneeling man bowed beside her
        q=place(c,{'spine':(0,-34,0),'neck':(0,-26,0),'hand.L':(.4,-.6,.3,0),'hand.R':(.4,-.6,.3,0),'curl.L':(10,24,28,30,32),'curl.R':(10,24,28,30,32),'foot.L':(-.5,-.6,-.3),'foot.R':(-.5,-.6,-.3)},(.22,1.0,-.55),(1,-.1,.2),(.5,.7,-.3),(.8,-.6,-.1),M(-3.66,1.40,13.34),.94,{'L':(M(-3.05,.62,13.6),(.3,-.8,-.5)),'R':(M(-3.70,.70,13.4),(.2,-.6,.8)),'fL':(M(-3.35,1.50,12.86),(1,.2,-.2)),'fR':(M(-4.0,1.52,12.86),(1,.2,.3))},sex='male',age='young',muscle='maxmuscle')
        c.F=q.body.copy();curls(q,110,.055,8);X=q.trunk([[0,.98,0]])[0]
        ribbon(c,[X+V(-.10,.05,-.16),X+V(-.13,-.02,.0),X+V(-.10,-.04,.16),X+V(.02,-.12,.20)],.16,.012,2,.016,.012,((-1,.3,0),(-1,.3,0),(-.6,.3,.6)),(1,1,1,.8),5)
    add(c,B);c.floor(0);return c.mesh(tris,.30,focus=[(tuple(map(float,H(0,1.66,.08))),.14,2.2),(F1,.11,1.9),(tuple(map(float,q.at('head',(0,1.66,.07)))),.13,1.7)])
# ---------------------------------------------------------------- the prow of a ship at each corner of the base; metres, z out along the diagonal
def prow(cell=.017,tris=4200):
    c=Clay((-1.35,-.02,3.05),(1.35,2.30,5.72),cell,.05);Y=np.array([0,.12,.30,.50,.70,.95,1.20,1.45,1.70,1.95,2.16]);K=np.array([5.36,5.44,5.50,5.51,5.49,5.40,5.24,5.05,4.86,4.70,4.58]);W_=np.array([.34,.56,.76,.86,.88,.80,.58,.36,.22,.16,.11])
    R=[]
    for y,k,b in zip(Y,K,W_):
        zw=4.50-b;R.append([(b*math.sin(t)**(.80),y,zw+(k-zw)*math.cos(t)**(1.05 if y<1.3 else .8)) for t in np.linspace(1e-3,math.pi/2,7)]+[(b*.96,y,zw-.35),(0,y,zw-.36)])
    c.F[:]=1e3;loft(c,R[::-1],0,6,6)
    # opening cut in each flank, curling to a volute, with its raised rim; the hull's own mouldings
    for g in(-1,1):
        X=lambda P:[(g*a,b,d) for a,b,d in P]
        hole=[(.34,1.42,4.72),(.47,1.18,4.72),(.56,.98,4.62),(.64,.88,4.42),(.74,.98,4.18)];c.cut('tube',X(hole),[.05,.13,.15,.13,.10],.02,6)
        c.cut('tube',X([(.95,1.75,4.1),(.80,1.45,4.05),(.85,1.15,3.95),(.95,1.0,3.75)]),[.22,.24,.18,.12],.03,6)
        c.score(X([(.16,1.72,4.86),(.36,1.38,4.92),(.52,1.0,4.92),(.62,.74,4.72),(.76,.70,4.36),(.88,.80,3.95)]),.055,.022,ridge=True);c.score(X([(.20,1.50,5.02),(.44,1.10,5.04),(.60,.72,4.88),(.76,.54,4.50),(.90,.56,4.0)]),.035,.012,ridge=True)
        # shells down the back of the horn
        for i,(y,z,l) in enumerate(((2.06,4.42,.16),(1.86,4.40,.21),(1.66,4.44,.22),(1.47,4.50,.18))):c.tube(X([(.07,y+.05,z+.20),(.13,y+.03,z+.08),(.17,y-.02,z-.06),(.17,y-.06,z-.16)]),[.05,l*.50,l*.50,.04],.012,5,flat=.5,axis=(g,0,.4),gn=5,gd=.2)
        sh=lambda d:d+.38*np.clip((4.75-d)/.55,0,1);Y_=lambda P:[(g*(a+.04*min(1,max(0,4.6-d))),b_,sh(d)) for a,b_,d in P]
        # the sea-man whose arms are thrust through it: trunk against the wall, a leafy tail curling under the hull
        c.tube(Y_([(.90,1.20,3.80),(.93,.95,3.82),(.92,.70,3.86),(.90,.48,3.95)]),[.11,.165,.145,.11],.03,6,gn=6,gd=.18)
        c.ell((g*.92,1.40,4.24),(.095,.125,.105),.015);c.ell((g*.87,1.36,4.33),(.05,.075,.045),.02);c.ell((g*.855,1.375,4.37),(.018,.03,.03),.01)
        for i in range(9):t=-.6+i*.55;c.tube(Y_([(.88+.05*math.sin(t),1.48+.05*math.cos(t),3.90),(.88+.10*math.sin(t),1.45+.10*math.cos(t),3.90),(.90+.11*math.sin(t+.3),1.38+.10*math.cos(t),3.84)]),[.03,.045,.01],.01,4,gn=4,gd=.35)
        c.tube(Y_([(.90,1.16,3.92),(.74,1.06,4.30),(.56,1.16,4.64),(.44,1.32,4.82)]),[.10,.090,.075,.050],.02,6,gn=4,gd=.14);c.ell((g*.42,1.36,4.85),(.06,.055,.055),.01)
        c.tube(Y_([(.90,.98,3.98),(.80,.84,4.34),(.66,.90,4.62)]),[.085,.062,.052],.015,6);c.ell((g*.64,.92,4.65),(.058,.052,.055),.01)
        for i in range(7):
            q=i/6;c.tube(Y_([(.98-.05*q,.66-.16*q,3.86+.10*q),(1.06-.16*q,.44-.12*q,4.02+.16*q),(1.02-.26*q,.20-.08*q,4.16+.26*q),(.88-.30*q,.06+.03*q,4.28+.36*q)]),[.05,.085,.075,.05],.008,6,gn=4,gd=.3)
        c.tube(Y_([(1.02,1.0,3.68),(1.10,.75,3.66),(1.06,.5,3.72)]),[.06,.10,.05],.02,5,gn=5,gd=.4)
    c.crisp(.8,.05,.018);c.score([(0,.10,5.6),(0,.5,5.7),(0,.95,5.6),(0,1.45,5.3),(0,2.0,4.9)],.085,.045,ridge=True);c.ell((0,2.17,4.57),(.17,.035,.13),.01);slab(c,(0,.05,5.42),(.17,.075,.16),.02,round_=.05)
    # what lies inside the stone is never seen
    c.floor(0);m=c.mesh(tris,.45,keep=lambda p:p[:,2]>4.42-np.abs(p[:,0])*.75);return m
# ---------------------------------------------------------------- the bronzes at the corners of the plateau: a figure and a striding lion, metres
def beast(c):
    """a lion walking; the head and mane are the ones drawn for the lions of Trafalgar Square (lion.py), set on this body"""
    from scipy.ndimage import map_coordinates
    k=.07;S=lambda z,t,b,w:[(0,t,z),(w*.55,t-.03,z),(w*.93,t-.27*(t-b),z),(w,t-.55*(t-b),z),(w*.74,b+.05,z),(0,b,z)]
    c.F[:]=1e3;loft(c,[S(-1.05,1.36,.98,.13),S(-.92,1.47,.88,.24),S(-.65,1.53,.84,.285),S(-.30,1.45,.78,.265),S(.10,1.41,.66,.30),S(.45,1.46,.63,.32),S(.80,1.60,.68,.30),S(1.05,1.58,.80,.21)],0,14,14)
    for g,L in((1,[(.27,1.02,.62),(.27,.70,.50),(.25,.36,.42),(.24,.10,.29)]),(-1,[(-.27,1.02,.68),(-.27,.72,.78),(-.26,.40,.90),(-.26,.10,1.02)])):
        c.tube([(L[0][0]*.7,1.20,L[0][2]+.05),L[0],L[1],L[2],L[3]],[.21,.205,.165,.112,.090],.09,7);c.ell(V(*L[1])+V(g*.02,.02,-.09),(.07,.11,.08),.06);p=V(*L[3]);c.ell(p+V(0,-.02,.07),(.118,.085,.15),.04)
        for x in(-.075,-.025,.025,.075):c.ell(p+V(x,-.045,.185-abs(x)*.5),(.032,.052,.065),.010);c.tube([p+V(x,-.03,.24-abs(x)*.5),p+V(x,-.075,.262-abs(x)*.5)],[.012,.004],.004,2)
        c.tube([(g*.31,1.28,.50),(g*.335,1.0,.60),(g*.31,.80,.50)],[.05,.07,.04],.10,6)
    for g,L in((1,[(.20,1.10,-.72),(.26,.80,-.66),(.22,.40,-1.32),(.22,.10,-1.50)]),(-1,[(-.20,1.10,-.70),(-.26,.72,-.46),(-.22,.42,-.76),(-.22,.10,-.55)])):
        c.tube([(g*.15,1.22,-.76),L[0],L[1]],[.25,.265,.170],.09,8);c.tube([L[1],seg(V(*L[1]),V(*L[2]),.5),L[2],L[3]],[.160,.108,.078,.072],.05,7);c.tube([L[1]+V(0,.12,-.16),seg(V(*L[1]),V(*L[2]),.6)+V(0,.03,-.05),L[2]+V(0,.0,-.045)],[.11,.06,.05],.05,6);p=V(*L[3]);c.ell(p+V(0,-.03,.08),(.105,.075,.15),.04)
        for x in(-.068,-.023,.023,.068):c.ell(p+V(x,-.05,.19-abs(x)*.5),(.029,.046,.06),.010)
        c.score([(g*.10,1.36,-.98),(g*.26,1.05,-1.0),(g*.24,.74,-.86)],.10,.012,.05);c.score([(g*.29,1.30,-.48),(g*.30,1.0,-.40),(g*.24,.78,-.40)],.14,.022,.08)
    for z in(-.20,-.08,.04,.16):
        for g in(-1,1):c.score([(g*.24,1.30,z-.06),(g*.31,1.08,z),(g*.27,.86,z+.05)],.09,.0028,.05)
    c.tube([(0,1.38,-.96),(-.01,1.39,-1.20),(-.04,1.33,-1.50),(-.09,1.18,-1.70),(-.15,1.0,-1.69),(-.20,.90,-1.52),(-.23,.84,-1.38)],[.080,.058,.047,.042,.040,.036,.032],.05,8);c.tube([(-.21,.88,-1.45),(-.24,.81,-1.34),(-.26,.71,-1.30)],[.034,.066,.012],.02,5,gn=7,gd=.35)
    c.crisp(.7,.03,.012)
    z=np.load(HERE+'/../../out/src/lion.npz');F,lo,cc=z['F'].astype(np.float32),z['lo'],float(z['c']);s=.575;I=np.stack(np.meshgrid(*[np.arange(n)*c.c+o for n,o in zip(c.n,c.lo)],indexing='ij'),-1)
    # his place: the bridge of the nose at 1.62 m, muzzle 1.72 m before the middle
    q=(I-V(0,1.71,1.54))/s;R=rot(HEAD,PIT,0);q=q@R+V(0,1.95,2.02);g=(q-lo)/cc;H=map_coordinates(F,[g[...,i] for i in range(3)],order=1,mode='nearest').astype(np.float32)*s
    # the box of the borrowed head is closed behind the shoulders and below the breast
    H=np.maximum(H,((.50-q[...,2])*s).astype(np.float32));H=np.maximum(H,((np.interp(q[...,2],[.5,1.1,1.45,1.7],[.60,.95,1.34,1.40])-q[...,1])*s).astype(np.float32));H=np.maximum(H,(np.abs(q[...,0])-(.80+.02))*s);bad=(g<1).any(-1)|(g>np.array(F.shape)-2).any(-1);H=np.where(bad,np.maximum(H,.05),H).astype(np.float32)
    c.tube([(0,1.52,1.00),(0,1.24,1.14),(0,.92,1.00),(0,.66,.88)],[.28,.25,.18,.07],.10,8);c.F=join(c.F,H,.07)
    sd=[(.20,1.52,.58),(.28,1.38,.50),(.32,1.18,.54),(.31,.97,.64),(.24,1.60,.70),(.10,1.64,.60)]+[(.03+.10*i+.03*(j%2),1.42-.135*j,1.30-.05*i-.11*j-.16*(i==3)) for i in range(4) for j in range(5)]
    c.hair(c.copy(),np.array([(gx*x,y,zz) for gx in(-1,1) for x,y,zz in sd]),lambda p:V(np.sign(p[0])*.10+.12*math.sin(p[1]*23),-.75,-.65 if p[1]>1.0 and p[2]<.8 else -.12),.40,(.034,.004),(.0,.026),.40,.007,9,.7,1.,5,.40)
    c.hair(c.copy(),np.array([(gx*x,y,zz) for gx in(-1,1) for x,y,zz in [(x_+.045,y_-.055,z_-.02) for x_,y_,z_ in sd]]),lambda p:V(np.sign(p[0])*.10+.12*math.sin(p[1]*23),-.75,-.65 if p[1]>1.0 and p[2]<.8 else -.12),.40,(.034,.004),(.0,.026),.40,.007,9,.7,1.,5,.40)
def lion(c):
    # he is drawn at 1/1.28 of his size in a clay of his own with the same number of cells
    g=1.28;b=Clay(c.lo/g+V(0,0,.15),(c.lo+(np.array(c.n)-1)*c.c)/g+V(0,0,.15),c.c/g,0);n=[min(i,j) for i,j in zip(b.n,c.n)];b.lo=c.lo/g+V(0,0,.15)
    beast(b);c.F[:n[0],:n[1],:n[2]]=b.F[:n[0],:n[1],:n[2]]*g
import os;HERE=os.path.dirname(os.path.abspath(__file__));HEAD=0;PIT=10
def group(kind,cell=.0135,tris=9000):
    global HEAD;y=kind=='youth';HEAD=-6 if y else 6;c=Clay((-.75,-.03,-2.50) if y else(-1.40,-.03,-2.50),(1.95 if y else .75,3.62 if not y else 4.55,2.20),cell,.05);lion(c);B=fresh(c);k=1.92
    if y:   # Progress, on the lion's left: he holds a torch high
        P={'spine':(-4,2,-3),'neck':(18,0,0),'hand.L':(.1,1,.2,0),'hand.R':(-.6,-.5,.5,0),'curl.L':(30,62,66,70,74),'curl.R':(10,24,28,30,34),'foot.L':(.15,-.4,.9),'foot.R':(-.1,-.4,.9)}
        m=place(c,P,(.04,1,.02),(.12,0,1),(.03,1,.0),(.42,-.05,.9),(.62,1.90,.18),k,{'L':(V(1.48,3.30,.42),(.3,-1,-.1)),'R':(V(.16,2.30,.80),(-.3,-.2,-1)),'fL':(V(.86,.16,.02),(.3,.2,1)),'fR':(V(.52,.16,.42),(-.1,.2,1))},sex='male',age='young',muscle='maxmuscle');J=m.j;c.F=m.body.copy();T=lambda *p:m.trunk([p])[0]
        # cloth caught round the loins, falling behind the leg
        hp=T(0,.985,0)[1];gown(c,m,.03,hp,.022,.10,(.010,.065),7,3,(.03,-.04),cling=([0,30,60,120,240,300,330,360],[.7,.6,.4,.4,.5,.8,.9,.7]),top=T(0,.99,0)[1],t=.022)
        for k in range(3):c.tube([T(math.sin(a)*(.175+.014*k),1.0-.032*k-.030*math.cos(a+.8),.0+math.cos(a)*(.125+.014*k)) for a in np.linspace(0,6.283,36)],.026-.002*k,.012,2,gn=4,gd=.3)
        ribbon(c,[T(.12,1.03,.02),V(1.10,1.72,-.02),V(1.20,1.35,-.10),V(1.02,.85,-.10),V(1.0,.05,-.05)],.50,.024,2.6,.06,.02,(.8,0,-.6),(.5,1,1.1,1.1,1),7)
        ribbon(c,[T(-.12,1.02,-.12),V(.62,1.45,-.30),V(.66,.8,-.32),V(.70,.04,-.30)],.40,.022,2.4,.05,.02,(.1,0,-1),(.6,1,1.1,1.1),8)
        pleat(c,lambda p:np.stack([0*p[:,0]+.1,-np.ones(len(p)),0*p[:,0]],1),lambda p:np.clip((hp-p[:,1])*5,0,1)*np.clip(p[:,1]*8,0,1),.030,.10,.7,3,.3);bare(c,m,(1,2,3,5,6,7,10));curls(m,150,.055,5);wreath(c,m,1.728,L=.036,n=9)
        w=J['finger3-1.L'];a,b=w+V(.44,-.62,.0),w+V(-.30,.52,.0);c.tube([a,w,b],[.022,.034,.040],.006,3);c.tube([b,b+V(-.02,.10,0)],[.075,.095],.01,2,gn=8,gd=.2)
        for i in range(9):t=i*2.1;c.tube([b+V(math.cos(t)*.05,.10,math.sin(t)*.05),b+V(math.cos(t)*.09-.02,.22,math.sin(t)*.09),b+V(math.cos(t+.8)*.04-.05,.36+.05*(i%3),math.sin(t+.8)*.04)],[.045,.050,.008],.012,4)
        ribbon(c,[w+V(.03,-.05,.02),w+V(.16,-.05,.10),w+V(.27,.03,.06),w+V(.40,-.02,.10)],.085,.010,1,.01,.006,(0,1,.4),(1,1,1,.4),4)
    else:   # Agriculture, on the lion's right: a woman resting a sheaf on his back
        P={'spine':(6,-2,2),'neck':(-10,-4,0),'hand.L':(.3,.0,.8,0),'hand.R':(-.1,-.95,.2,0),'curl.L':(12,32,36,38,40),'curl.R':(10,24,28,30,32),'foot.L':(.1,-.4,.9),'foot.R':(-.15,-.4,.9)}
        m=place(c,P,(.02,1,.02),(-.05,0,1),(0,1,.03),(-.05,-.14,1),(-.68,1.74,-.07),1.98,{'L':(V(-.20,2.10,.44),(.4,-.8,-.4)),'R':(V(-1.10,1.42,.26),(-.8,-.1,-.6)),'fL':(V(-.52,.16,.04),(.1,.2,1)),'fR':(V(-.86,.16,.24),(-.2,.2,1))},sex='female',age='young',muscle='averagemuscle',more={'universal-female-young-averagemuscle-averageweight':.4,'universal-female-young-averagemuscle-maxweight':.6});J=m.j;T=lambda *p:m.trunk([p])[0]
        c.F=np.minimum(m.pad({3:.012,4:.016,5:.014,8:.016,9:.012},.012),m.body).astype(np.float32);wa=T(0,1.10,0)[1]
        gown(c,m,.03,wa,.03,.30,(.012,.10),9,6,(-.02,-.10),cling=([0,30,60,120,240,300,330,360],[.6,.6,.9,1,1,.9,.6,.6]),top=T(0,1.33,0)[1],t=.024,blouse=.5);c.F=join(c.F,np.where(np.isin(m.L,(8,)),m.body-.03,np.maximum(m.body,.05)).astype(np.float32),.08)
        c.tube([T(math.sin(a)*.150,1.10,.012+math.cos(a)*.122) for a in np.linspace(0,6.283,34)],.022,.006,2);c.folds(sleeve_folds(m,'L',.012)+sleeve_folds(m,'R',.012),.026)
        calm(c);pleat(c,lambda p:np.stack([.1*np.sin(p[:,1]*3),-np.ones(len(p)),0*p[:,0]],1),lambda p:np.clip((wa-p[:,1])*5,0,1)*np.clip(p[:,1]*8,0,1)*np.where(p[:,2]>.3,.6,1.),.032,.11,.9,4,.30);pleat(c,lambda p:np.stack([-(p[:,0]+.66)*.6,-np.ones(len(p)),0*p[:,0]],1),lambda p:np.clip((p[:,1]-wa)*6,0,1)*np.clip((T(0,1.36,0)[1]-p[:,1])*6,0,1)*(np.abs(p[:,0]+.66)<.34),.016,.07,.5,9,.3);c.crisp(.7,.035,.014);bare(c,m,(1,2));hands(c,m,(6,7,10));coif(c,m,(0,1.675,-.092),.042)
        for sd in'LR':q=seg(J['upperarm01.'+sd],J['lowerarm01.'+sd],.72);d=J['lowerarm01.'+sd]-J['upperarm01.'+sd];ring(c,q,d,.092,.020,.01)
        # the sheaf laid across the lion
        a,b=V(-.16,1.96,.42),V(.0,1.84,-.66);rg=np.random.default_rng(4)
        for i in range(46):t=rg.random()*6.28;r_=.10*math.sqrt(rg.random());o=V(math.cos(t)*r_*1.5,math.sin(t)*r_*.8,0);f=1+.9*rg.random();c.tube([a+o*1.7+V(0,.0,.12*rg.random()),seg(a,b,.42)+o,b+o*f+V(0,0,-.14*rg.random())],[.020,.017,.013],.004,3)
        q=seg(a,b,.42);
        for k_ in(-.02,.02):ring(c,q+V(0,0,k_),b-a,.135,.016,.004,.7)
    add(c,B);c.floor(0);f0=(tuple(map(float,m.at('head',(0,1.66,.08)))),.26,2.0);return c.mesh(tris,.55,focus=[f0,((0,1.62,1.45),.42,1.7)])
# ---------------------------------------------------------------- two bronze figures lying back to back on the arch over each basin; metres, z outward, x toward the Mall on the Mall side
def rest(cell=.0135,tris=6000):
    c=Clay((-3.0,-.02,-.75),(3.0,2.50,.75),cell,.05);k=1.72;top=lambda x:math.sqrt(max(.01,3.08**2-x*x))+5.92-8.17
    for i,g in enumerate((-1,1)):
        P={'spine':(g*8,0,0),'neck':(g*20,0,0),'hand.L':(.3,-.4,.6,0),'hand.R':(.3,-.4,.6,0),'curl.L':(10,30,34,36,38),'curl.R':(10,30,34,36,38),'foot.L':(g*.95,-.3,.1),'foot.R':(g*.95,-.3,.1)};B=fresh(c);n,f=('L','R') if g>0 else('R','L')
        R={n:(V(g*(1.42 if i else 1.38),1.16+(.10 if i else 0),.16),(g*.2,-.8,-.6)),f:(V(g*(.62 if i else .66),1.16,.46),(g*-.3,-.7,.7)),'f'+n:(V(g*2.36,.60,-.14),(g*.35,1,-.1)),'f'+f:(V(g*(2.22 if i else 2.38),.55,.24),(g*.3,1,.25))}
        m=place(c,P,(-g*.24,1,0),(g*.72,-.05,.70),(-g*.05,1,.05),(g*.95,-.12,.35),(g*(1.06 if i else .95),top(1.06)+.32,.0),k,R,sex='female' if i else 'male',age='young',muscle='averagemuscle' if i else 'maxmuscle');T=lambda *p:m.trunk([p])[0]
        c.F=m.body.copy();
        ribbon(c,[T(-.05,1.02,-.15),V(g*1.05,top(1.0)+.16,.40),V(g*1.45,top(1.4)+.30,.36),V(g*1.95,top(1.95)+.10,.36),V(g*2.30,.10,.30)],.62,.022,2.6,.045,.02,(0,1,.5),(.7,1,1,.8,.5),3+i);c.F=join(c.F,lap(c,m,-.02,.016,.0,(8,)),.04);calm(c)
        pleat(c,lambda p:np.stack([g*np.ones(len(p)),-.8+0*p[:,0],.3+0*p[:,0]],1),lambda p:np.clip((c.at(m.body,p)-.010)*60,0,1),.028,.09,.6,5+i,.3);c.crisp(.6,.03,.012);bare(c,m,(1,2,3,5,6,7,9,10))
        if i:
            coif(c,m,(0,1.685,-.092),.040);q=V(g*1.50,1.24,.12);ax=V(g*.55,.25,.8);ax/=np.linalg.norm(ax);u=np.cross(V(0,1,0),ax);u/=np.linalg.norm(u);v=np.cross(ax,u);c.frame(q,np.column_stack([u,v,ax]));c.ell((0,0,0),(.36,.42,.030),.004);c.ell((0,0,.02),(.10,.11,.05),.02);c.tube([(math.cos(t)*.35,math.sin(t)*.41,.012) for t in np.linspace(0,6.283,40)],.028,.006,2);c.frame()
        else:curls(m,140,.055,6)
        add(c,B)
    # the rock they lie on follows the arch
    c.tube([(x,top(x)-.06,-.02) for x in np.linspace(-2.3,2.3,12)],.17,.05,2,flat=.7,axis=(0,1,0));rg=np.random.default_rng(2)
    for i in range(16):x=rg.uniform(-.75,.75);c.ell((x,top(x)+.10+.22*rg.random()*(1-abs(x)),rg.uniform(-.22,.22)),(rg.uniform(.12,.26),rg.uniform(.10,.20),rg.uniform(.10,.2)),.05)
    ribbon(c,[V(.10,1.62,.02),V(.02,1.35,.16),V(-.10,1.10,.24),V(-.16,.84,.30)],.42,.022,2.2,.05,.02,((.2,.1,1),(.2,.2,1)),(.6,1,1.2,1.3),6)
    for i in range(9):t=-1.1+.28*i;c.tube([V(.05*math.sin(i*2),1.20,.02),V(math.sin(t)*.16,1.52,.08*math.cos(i*1.7)),V(math.sin(t)*.36,1.74+.10*math.cos(t*2),.12*math.cos(i*2.3))],[.05,.085,.012],.02,5,flat=.45,axis=(0,.3,1),gn=3,gd=.3)
    c.crisp(.5,.05,.02);y_=c.lo[1]+np.arange(c.n[1])*c.c;x_=c.lo[0]+np.arange(c.n[0])*c.c;c.F=np.maximum(c.F,(np.array([top(x) for x in x_])[:,None]-.24-y_[None])[:,:,None]).astype(np.float32)
    for g in(-1,1):slab(c,(g*2.52,.19,.04),(.30,.22,.40),.01,round_=.02)
    c.floor(0);return c.mesh(tris,.5)
# ---------------------------------------------------------------- the spread eagle in the lunette over the cornice, toward the Mall and toward the palace; metres
def eagle(cell=.011,tris=2600):
    c=Clay((-1.62,-.02,-.10),(1.62,1.02,.50),cell,.03)
    for g in(-1,1):wing(c,[(g*.20,.50,.05),(g*.40,.78,.09),(g*.78,.75,.07),(g*1.16,.52,.05),(g*1.50,.06,.03)],[(g*.10,.10,.05),(g*.34,.05,.05),(g*.72,.04,.04),(g*1.12,.03,.03),(g*1.49,.03,.03)],12,(0,0,1),.075,.022,(.045,.055,.040,.02),2,.03,.72,.7)
    c.tube([(0,.10,.06),(0,.30,.12),(0,.48,.15),(0,.60,.19)],[.13,.20,.165,.13],.03,6);c.ell((0,.635,.225),(.120,.105,.135),.02);c.tube([(0,.645,.33),(0,.62,.41),(0,.555,.435)],[.056,.040,.010],.01,5)
    for g in(-1,1):c.cut('ell',(g*.075,.655,.305),(.026,.018,.024),.01);c.tube([(g*.02,.692,.32),(g*.085,.690,.285)],[.022,.016],.01,2);c.tube([(g*.09,.16,.12),(g*.12,.07,.17),(g*.13,.03,.24)],[.06,.045,.03],.01,4)
    c.hair(c.copy(),np.array([(x*.062,.60-.075*j+.02*(x%2),.30-.02*j) for j in range(7) for x in range(-3,4)]),lambda p:V(p[0]*.6,-1,0),.10,(.034,.012),(.0,.014),.1,.004,4,.6,1.,5,.2)
    c.tube([(-.70,.05,.10),(-.3,.07,.17),(.3,.07,.17),(.70,.05,.10)],[.02,.034,.034,.02],.01,5)
    for i in range(14):x=-.66+i*.10;c.tube([(x,.06,.15),(x+.05,.09+.03*(i%2),.20),(x+.12,.07,.19)],[.012,.034,.006],.006,4,flat=.5,axis=(0,.4,1))
    c.floor(0);return c.mesh(tris,.35,keep=lambda p:p[:,2]>-.02)
# hollows shut inside the stone, and crumbs that hang in the air, are cleared before the surface is taken
def solid(c):
    from scipy.ndimage import label
    L,n=label(c.F>0);k=np.bincount(L.ravel());k[0]=0;o=int(np.argmax(k));c.F[(L>0)&(L!=o)]=-c.c;L,n=label(c.F<=0);k=np.bincount(L.ravel());c.F[(L>0)&(k[L]<400)]=c.c;return c
_mesh=Clay.mesh
def _solid_mesh(s,*a,**k):return _mesh(solid(s),*a,**k)
Clay.mesh=_solid_mesh
FIG={'eagle':eagle,'prow':prow,'youth':lambda *a:group('youth',*a),'reaper':lambda *a:group('reaper',*a),'rest':rest,'truth':lambda *a:angel('truth',*a),'justice':lambda *a:angel('justice',*a),'charity':charity,'queen':queen,'victory':victory,'constancy':lambda *a:virtue('constancy',*a),'courage':lambda *a:virtue('courage',*a)}
if __name__=='__main__':
    n=sys.argv[1];a=[float(sys.argv[3]),int(sys.argv[4])] if len(sys.argv)>4 else [];save(n,FIG[n](*a),sys.argv[2],.02 if n not in('prow','youth','reaper','rest','eagle') else .035)
