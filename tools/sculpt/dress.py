"""Uniforms and hats cut to a posed body (body.py). Points are given as on the resting body and carried by the bones they belong to."""
from fig import *
from body import *
from body import _joint
from scipy.ndimage import gaussian_filter
YS=[('root',.93),('spine05',.99),('spine04',1.05),('spine03',1.13),('spine02',1.24),('spine01',1.38)]
class Man:
    def __init__(m,c,P,scale=1.,at=(0,0,0),turn=0,sub=1,**sh):
        m.c=c;m.s=scale;v=shaped(**sh);v=v-[0,v[base()[1]].reshape(-1,3)[:,1].min(),0];m.v=v;s=base()[2];m.J={k:v[i].mean(0) for k,i in s['joints'].items()};m.b=s['bones'];m.fit=None
        if sh.get('sex')=='female' or sh.get('age') in('child','baby'):
            e=lambda w:((w[_joint('joint-l-eye')].mean(0)+w[_joint('joint-r-eye')].mean(0))/2,w[_joint('joint-mouth')].mean(0));w=shaped();w=w-[0,w[base()[1]].reshape(-1,3)[:,1].min(),0];(a,a1),(b,b1)=e(w),e(v);m.fit=(a,b,np.linalg.norm(b-b1)/np.linalg.norm(a-a1))
        F0=c.F;c.F=np.full_like(F0,1e3);m.j,m.G,m.F,m.L=person(c,P,scale=scale,at=at,turn=turn,sub=sub,**sh);c.F=F0;m.body=m.F.copy();m.T=None;m.I=np.stack(np.meshgrid(*[np.arange(n)*c.c+o for n,o in zip(c.n,c.lo)],indexing='ij'),-1).astype(np.float32)
    def at(m,bone,p):
        # points on the head are written for a grown man; other heads are matched to his by eyes and mouth
        if bone=='head' and m.fit is not None:a,b,k=m.fit;p=b+(np.asarray(p,float)-a)*k
        return m.G[bone]@((np.asarray(p,float)-m.J[m.b[bone]['head']])*m.s)+m.j[bone]
    def trunk(m,P):
        """points on the resting trunk, bent with the spine"""
        O=[]
        for p in np.asarray(P,float).reshape(-1,3):h=np.interp(p[1],[y for _,y in YS],range(6));i=int(min(4,h));f=h-i;O.append(m.at(YS[i][0],p)*(1-f)+m.at(YS[i+1][0],p)*f)
        return np.array(O)
    def pad(m,T,blur=.012):
        t=np.zeros(16,np.float32)
        for k,x in T.items():t[k]=x
        return m.body-gaussian_filter(t[m.L],blur*m.s/m.c.c)*m.s
    def drop(m,parts,near=None,r=.2):
        """leave out parts of the body (a missing hand)"""
        k=np.isin(m.L,parts)
        if near is not None:k&=np.linalg.norm(m.I-near,axis=-1)<r
        w=gaussian_filter(k.astype(np.float32),.8);m.body=np.where(w>.4,np.maximum(m.body,.02),m.body)
    def _stud(m,q,r):
        c=m.c;T=m.T if m.T is not None else c.F
        for _ in range(8):q=q-c.grad(T,q,c.c*1.5)*np.clip(c.at(T,q),-.04,.04)[:,None]
        for p in q:
            if m.L[tuple(np.clip(np.round((p-c.lo)/c.c).astype(int),0,np.array(c.n)-1))] not in(5,6,7):c.ell(p,(r,)*3,r*.2)
    def line(m,P,w,d,mir=False,bone=None,ridge=True,k=.002,n=8):
        """a raised (or cut) line on the cloth, drawn on the resting trunk"""
        # lines on the trunk are laid on the coat alone, so that they pass under an arm that crosses it
        c=m.c;keep=c.F
        for g in((1,-1) if mir else (1,)):
            q=np.array(P,float)*[g,1,1]
            if bone is None:
                q=spline(m.trunk(q),n);T=m.T if m.T is not None else keep
                for _ in range(8):q=q-c.grad(T,q,c.c*1.5)*np.clip(c.at(T,q),-.04,.04)[:,None]
                N=c.grad(T,q,c.c*1.5);t=np.linspace(0,1,len(q));e=np.clip(np.minimum(t,1-t)*6,0,1)**.7;r=w*m.s*.5;D=d*m.s
                ix=np.clip(np.round((q-c.lo)/c.c).astype(int),0,np.array(c.n)-1);ok=~np.isin(m.L[tuple(ix.T)],[5,6,7])&(np.abs(c.at(T,q))<.006);Z=q+N*((D*e-r) if ridge else (r-D*e))[:,None]
                for run in np.split(np.arange(len(q)),np.flatnonzero(~ok)):
                    run=run[ok[run]]
                    if len(run)>2:c.tube(Z[run],np.full(len(run),r),k,1,sub=not ridge)
            else:c.score([m.at(bone,x) for x in q],w*m.s,d*m.s,k,n,False,ridge)
def seg(a,b,f):return a*(1-f)+b*f
def smooth_cloth(m,F,r=.006):
    """cloth bridges the small hollows of the body"""
    return gaussian_filter(np.clip(F,-.05,.05),r*m.s/m.c.c)
def dressed(m,coat=.011,sleeve=.012,breech=.006,boot=.004,shoe=.007,gap=((.020,1.20),(.075,1.06),(.125,.93),(.16,.80))):
    """breeches, stockings or boots and shoes, then the coat with its front cut away below the breast"""
    c=m.c;s=m.s;under=m.pad({3:.006,4:.008,8:breech,9:boot,10:shoe,5:.006,6:.004});ft=np.isin(m.L,[10]);w=gaussian_filter(ft.astype(np.float32),2);sm=smooth_cloth(m,under,.010);under=np.where(m.L>=8,seg(under,sm,np.where(m.L==10,.95,.55)),under)
    c.F=np.minimum(c.F,under.astype(np.float32));C=smooth_cloth(m,m.pad({3:coat,4:coat,5:sleeve,6:sleeve*.9,2:.0}),.007);lab=np.isin(m.L,[3,4,5,6]);C=np.where(gaussian_filter(lab.astype(np.float32),.7)>.5,C,1e3);full=c.F;c.F=C.astype(np.float32)
    P=[];
    if gap:     # open front: everything inside the wedge is taken out of the coat
        for y in np.linspace(gap[0][1]+.03,gap[-1][1],16):h=np.interp(-y,[-g[1] for g in gap],[g[0] for g in gap]) if y<gap[0][1] else .004;P.append([m.trunk([[x,y,z]])[0] for x in np.linspace(-h,h,9) for z in(.13,)])
        c.sheet(np.array(P),.055*s,.003,sub=True)
    C=c.F;m.T=np.clip(C,-.05,.05).astype(np.float32);c.F=np.minimum(full,C);return C
def skirts(m,edge=.06,gap=.55,hem=.50,flare=.40,waist=1.03,nf=7,amp=.012,t=.0065,seed=1,sway=(0,0,0),back=0.,split=True,out=.018,curve=.75):
    """coat skirts: one sheet hung from the waist, round the back; front edges fall away by gap (radians) towards the hem"""
    c=m.c;s=m.s;nu,nv=161,40;ph=np.random.default_rng(seed).random(4)*6.28;P=np.zeros((nu,nv,3));T=np.zeros((nu,nv));Rt=m.G['root'];yaw=Rt
    top=m.trunk([[0,waist,.0]])[0];foot=min(m.j['foot.L'][1],m.j['foot.R'][1])
    for i in range(nu):
        u=i/(nu-1)*2-1
        for j in range(nv):
            q=j/(nv-1);e=edge/.15+gap*q**curve;a=(1 if u>=0 else -1)*(e+(math.pi-e)*(1-abs(u)));y=waist-(waist-hem)*q-back*q*max(0,-math.cos(a));R=1+flare*q**.8;k=amp*q**.65*(math.sin(nf*a+ph[0]+.6*q)+.45*math.sin(nf*2.1*a+ph[1]-q));sp=.010*q*math.exp(-((math.pi-abs(a))/.10)**2) if split else 0
            o_=out*min(1,q*4)-.004;x=math.sin(a)*((.149+o_)*R+k);z=.022+math.cos(a)*((.107+o_)*R+k)-(.018*R) +sp;yy=max(y,.95);w=m.trunk([[x,yy,z]])[0]+V(0,y-yy,0)*s;P[i,j]=w+V(*sway)*q**1.5*s;T[i,j]=t*(1+.5*(q>.985)+.6*(abs(u)>.985))*s
    # keep cloth outside the legs
    Q=P.reshape(-1,3);d=c.at(m.body,Q);n=c.grad(m.body,Q,c.c*2);lim=np.tile(np.clip(np.linspace(0,1,nv)*5,.35,1)*.016,nu)*s;Q=Q+n*np.clip(lim-d,0,.08)[:,None];P=Q.reshape(P.shape);P[:,1:-1]=.25*P[:,:-2]+.5*P[:,1:-1]+.25*P[:,2:];c.sheet(P,T,.003*s);return P
def sleeve_folds(m,sd,amp=.006):
    e=m.j['lowerarm01.'+sd];h=m.j['upperarm01.'+sd];w=m.j['wrist.'+sd];a=(e-h)/np.linalg.norm(e-h);b=(w-e)/np.linalg.norm(w-e);n=np.cross(a,b);n/=np.linalg.norm(n)+1e-9;s=m.s
    return [(e,.085*s,tuple(n+.5*(a-b)),amp),(seg(h,e,.55),.09*s,tuple(a*.6+n*.8),amp*.6),(seg(e,w,.45),.07*s,tuple(n*.9+b*.5),amp*.6),(h+a*.03,.07*s,tuple(a*.8-n*.6),amp*.6)]
def cuff(m,sd,n=3,w0=.80,w1=.98,r=.044):
    e=m.j['lowerarm01.'+sd];w=m.j['wrist.'+sd];d=w-e;s=m.s
    m.c.tube([e+d*w0,e+d*w1],np.array([r,r*1.02])*s,.002,2,flat=.86,axis=m.G['wrist.'+sd]@V(0,0,1));ring(m.c,e+d*w0,d,(r+.001)*s,.004*s,.002)
    for i in range(n):ring(m.c,e+d*(w0+(w1-w0)*(i+1)/(n+.3)),d,(r+.0005)*s,.0028*s,.0015)
def collar(m,h=.055,r=.066,open_=.35,n=4):
    """stand collar with lace, stock inside"""
    c=m.c;s=m.s;nu=61;P=np.zeros((nu,10,3));Lc=[]
    for i in range(nu):
        a=open_+(2*math.pi-2*open_)*i/(nu-1)
        for j in range(10):q=j/9;P[i,j]=m.at('neck01',(math.sin(a)*(r+.008*(1-q)),1.462+h*q+.012*max(0,-math.cos(a))+.006*q*max(0,math.cos(a)),.006+math.cos(a)*(r+.010+.006*(1-q))+.012*q))
    c.sheet(P,.0055*s,.004*s)
    for f in np.linspace(.25,.85,n):c.tube(P[:,int(f*9)]+(P[:,int(f*9)]-P[:,int(f*9)].mean(0))*.075,.0024*s,.0012,1)
    for i in range(4):ring(c,m.at('neck01',(0,1.468+.013*i,.016+.003*i)),m.G['neck01']@V(0,1,.25),(.058-.001*i)*s,.0095*s,.004,.92)
def epaulette(m,sd,r=.058,n=22):
    """strap, pad and bullion fringe on the point of the shoulder"""
    c=m.c;s=m.s;g=1 if sd=='L' else -1;h=m.j['upperarm01.'+sd];up=V(0,1,0);o=h-m.j['clavicle.'+sd];o[1]*=.2;o/=np.linalg.norm(o);f=np.cross(o,up)*g;f/=np.linalg.norm(f);up=np.cross(f,o)*g;up*=np.sign(up[1]);C=h+up*.052*s+o*.012*s
    c.tube([m.at('clavicle.'+sd,(g*.075,1.487,.0)),C-o*.03*s+up*.012*s,C+up*.012*s],[.026*s,.030*s,.036*s],.004,4,flat=.36,axis=up);R=np.column_stack([o,up,f]);q0=(c.off.copy(),c.R.copy());c.frame(C,R);c.ell((0,.004*s,0),(r*s,.018*s,r*1.08*s),.003);c.frame(*q0)
    for i in range(n):a=(i/(n-1)-.5)*3.9;d=o*math.cos(a)+f*math.sin(a)*1.08;p=C+d*r*s;c.tube([p+up*.004*s,p+d*.012*s-up*.012*s,p+d*.016*s-up*.034*s,p+d*.010*s-up*.056*s],np.array([.0075,.0086,.0086,.0078])*s,.0008,3)
def buttons(m,P,r=.0095,mir=True):
    for g in((1,-1) if mir else(1,)):m._stud(m.trunk(np.array(P,float)*[g,1,1]),r*m.s)
def shell_head(m,flick=1.,seed=5,n=150,back=True,front=True,L=.05,sideburn=True,line=.70):
    """short waved hair, combed forward over the brow and temples, in sharp-edged locks"""
    c=m.c;s=m.s;g=np.random.default_rng(seed);H=lambda p:m.at('head',p);up=1.755;cz=.055;k=0;Pn=[]
    for i in range(n*3):
        u=g.normal(size=3);u/=np.linalg.norm(u)
        if u[1]<-.55:continue
        p=V(u[0]*.074,1.665+u[1]*.088,cz-.004+u[2]*.095)
        if p[2]>.085 and p[1]<1.717:continue                # face
        if p[2]>.045 and p[1]<1.665:continue
        if p[1]<1.60 and p[2]>.0:continue
        Pn.append(p)
        if len(Pn)>=n:break
    S=m.G['head'];F=m.F
    for i,p in enumerate(Pn):
        P=[];w=V(np.sign(p[0])*.25,-.25,.9) if p[2]>.01 else V(np.sign(p[0])*.1,-1,-.25+.5*(p[1]<1.65));w=w+g.normal(size=3)*.25;q=H(p);ph=g.random()*6.28;sg=1 if g.random()<.5 else -1
        for j in range(6):
            n_=c.grad(F,q,.004);q=q-n_*(c.at(F,q)-.004*s);P.append(q+n_*.004*s*math.sin(j/5*math.pi));d=S@w;d=d-n_*(d@n_);d/=np.linalg.norm(d)+1e-9;d=d+np.cross(n_,d)*sg*.55*math.sin(ph+j*1.1)*flick;q=q+d*L*s/5
        c.tube(P,np.array([.005,.0095,.0105,.009,.006,.0012])*s,.0012,3,gn=4,gd=.36,gp=ph,flat=.75,axis=S@V(0,.6,.6))
def cloak(c,m,hem=.22,front=(.55,.75),nf=9,amp=.020,seed=3,open_=.9,t=.010,throat=1.455,wide=1.0,drop=0.,y0=None):
    """cloak hung from the shoulders: one sheet from the left breast round the back to the right"""
    s=m.s;nu,nv=181,46;P=np.zeros((nu,nv,3));ph=np.random.default_rng(seed).random(5)*6.28;f0=min(m.j['foot.L'][1],m.j['foot.R'][1])-.07*s if y0 is None else y0
    for i in range(nu):
        u=i/(nu-1)*2-1;a=(1 if u>=0 else -1)*(open_+(math.pi-open_)*(1-abs(u)));n0=m.trunk([[math.sin(a)*.082,throat+.012*max(0,-math.cos(a)),.006+math.cos(a)*.080]])[0];sh=m.trunk([[math.sin(a)*.215*wide,1.415+.02*max(0,-math.cos(a)),-.005+math.cos(a)*(.105 if math.cos(a)<0 else .115)]])[0]
        lo=hem+(front[0 if u>0 else 1]-hem)*max(0,(abs(u)-.72)/.28)**1.5
        for j in range(nv):
            q=j/(nv-1)
            if q<.16:w=q/.16;w=w*w*(3-2*w)*.6+w*.4;p=n0*(1-w)+sh*w+V(0,.022*math.sin(w*3.14),0)*s
            else:
                w=(q-.16)/.84;y=sh[1]*(1-w)+(f0+lo*s)*w;fl=1+.34*w**.8;k=amp*s*(.25+.9*w**.7)*(math.sin(nf*a+ph[0]+.8*w)+.5*math.sin(nf*1.9*a+ph[1]-1.2*w));o=V(math.sin(a),0,math.cos(a));ctr=m.trunk([[0,1.2,-.01]])[0];p=V(ctr[0]+(sh[0]-ctr[0])*fl,y,ctr[2]+(sh[2]-ctr[2])*fl)+o*k
            P[i,j]=p
    Q=P.reshape(-1,3);T=c.F
    for _ in range(2):d=c.at(T,Q);n=c.grad(T,Q,c.c*2);Q=Q+n*np.clip(.014*s-d,0,.05)[:,None]
    P=Q.reshape(P.shape);P[:,1:-1]=.25*P[:,:-2]+.5*P[:,1:-1]+.25*P[:,2:];P[1:-1]=.2*P[:-2]+.6*P[1:-1]+.2*P[2:];T=np.full((nu,nv),t*s);T[[0,1,-2,-1]]*=1.5;T[:,-1]*=1.4;c.sheet(P,T,.006*s);return P
def hands(c,m,parts=(7,)):
    """bare hands and head laid back over the clothes"""
    w=gaussian_filter(np.isin(m.L,parts).astype(np.float32),.8);c.F=np.where(w>.5,np.minimum(c.F,m.body),c.F).astype(np.float32)
def beard(c,m,L=.045,n=90,seed=2,chops=False,low=1.525,high=1.632,dy=0.):
    g=np.random.default_rng(seed);H=lambda p:m.at('head',p)
    for i in range(n):
        x=g.uniform(-.066,.066);y=g.uniform(1.545,high)
        if chops and abs(x)<.044:continue
        if not chops and y>1.578 and abs(x)<.040 and not(1.592<y<1.603 and abs(x)>.004):continue
        q=c.skin([H((x*1.02,y+dy,.055+.10*(1-(abs(x)/.070)**2.2)))])[0];S=m.G['head'];P=[]
        for j in range(5):nr=c.grad(m.F,q,.004);d=S@V(x*3.,-1,.10);d=d-nr*(d@nr);d/=np.linalg.norm(d)+1e-9;P.append(q+nr*.004*m.s*math.sin(j/4*3.14));q=q+d*L*m.s/4*(1. if not chops else .7)
        c.tube(P,np.array([.004,.0075,.008,.006,.001])*m.s,.0012,3,gn=4,gd=.34)

def shoes(c,m,r=.044):
    """plain leather shoes with a sole and a heel, over the bare feet"""
    s=m.s;fl=min(m.j['foot.L'][1],m.j['foot.R'][1])
    for g in'LR':
        a=m.j['foot.'+g];t=m.j['toe1-1.'+g]-a;y=a[1]-.072*s;t=V(t[0],0,t[2]);t/=np.linalg.norm(t);p=lambda u,h:V(a[0],y+h*s,a[2])+t*u*s
        c.tube([p(-.045,.035),p(.02,.040),p(.09,.036),p(.160,.026),p(.205,.022)],np.array([.036,.042,.047,.043,.026])*s,.016*s,5);c.tube([p(-.055,.004),p(.02,.004),p(.10,.004),p(.165,.004),p(.212,.004)],np.array([.032,.034,.046,.044,.026])*s,.003,5,flat=.24,axis=(0,1,0));c.tube([p(-.040,-.004),p(-.005,-.004)],.034*s,.003,3,flat=.5,axis=(0,1,0))
