"""Jagger's four bronzes on the Royal Artillery Memorial, modelled to the photographs: shell carrier, officer, driver, and the dead man under his greatcoat.
Man-sized here (feet at y 0, facing +z, slab from -.115); the memorial shows them at 1.45. python gunners.py <outdir> name..."""
from dress import *
BIG=dict(sex='male',age='young',muscle='maxmuscle')
def helmet(c,m,tilt=8,y=1.704,z=.050,s=.96):
    """steel helmet of 1916: shallow bowl, wide brim that dips fore and aft"""
    k=m.s if m else 1.;G=m.G['head']@rot(0,-tilt,0) if m else np.eye(3);o=m.at('head',(0,y,z)) if m else np.zeros(3);pr=[(0,.088),(.035,.086),(.065,.075),(.09,.054),(.104,.028),(.108,.008),(.125,.001),(.150,-.006),(.160,-.010)];n=73;P=np.zeros((n,len(pr),3))
    for i in range(n):
        a=i/(n-1)*2*math.pi
        for j,(r,h) in enumerate(pr):d=-.012*(r/.16)**3*math.cos(a)**2+.008*(r/.16)**3*math.sin(a)**2;P[i,j]=o+G@(V(math.sin(a)*r*.96,h+d,math.cos(a)*r*1.12)*k*s*1.05)
    c.sheet(P,.0075*k,.002);ring(c,o,G@V(0,1,0),0*.1+.001,.001,.001) if 0 else None;c.tube(P[:,-1],.0045*k,.001,1);return P
def strap(c,m):
    H=lambda *p:m.at('head',p);c.tube([m.at('neck01',(0,1.43,.012)),m.at('neck01',(0,1.50,.020)),H(0,1.545,.045)],[.074,.068,.062],.02,4)
    [c.tube([m.at('neck01',(math.sin(a)*(.080+.006*j),1.462+.018*j-.016*math.cos(a),.016+math.cos(a)*(.082+.004*j))) for a in np.linspace(0,6.283,21)],.015,.008,2) for j in(0,1)];c.wire([H(-.078,1.72,.055),H(-.074,1.64,.075),H(-.052,1.565,.095),H(0,1.535,.115),H(.052,1.565,.095),H(.074,1.64,.075),H(.078,1.72,.055)],.0045*m.s,4,5,flat=2.)
def gaunt(c,m,moust=False):
    """a worn, square face"""
    H=lambda *p:m.at('head',p);s=m.s
    for g in(-1,1):c.cut('ell',H(g*.060,1.592,.133),(.012*s,.026*s,.012*s),.024*s);c.tube([H(g*.010,1.668,.150),H(g*.030,1.674,.146),H(g*.052,1.664,.128)],[.006*s,.008*s,.005*s],.008*s,3);c.ell(H(g*.045,1.556,.100),(.018*s,.016*s,.026*s),.012*s)
    c.ell(H(0,1.548,.140),(.022*s,.014*s,.014*s),.012*s)
    if moust:
        for g in(-1,1):c.tube([H(g*.002,1.597,.158),H(g*.018,1.595,.153),H(g*.034,1.588,.140)],[.007*s,.0075*s,.003*s],.004*s,3)
def toeless(c,m,g,y,s):
    # take the bare toes of the body away before the boot is modelled over them
    for k in range(1,6):
        j=m.j['toe%d-1.'%k+g];a=m.j['foot.'+g];d=j-a;d=V(d[0],0,d[2]);d/=np.linalg.norm(d);q=V(j[0],y+.036*s,j[2]);c.cut('tube',[q+d*.004*s,q+d*.085*s],.036*s,.004*s,2)
def boots(c,m,r=.044,puttee=True):
    s=m.s;fl=min(m.j['foot.L'][1],m.j['foot.R'][1])
    for g in'LR':
        a=m.j['foot.'+g];t=(m.j['toe1-1.'+g]*.6+m.j['toe5-1.'+g]*.4)-a;y=a[1]-.072*s;t=V(t[0],0,t[2]);t/=np.linalg.norm(t);x=np.cross(V(0,1,0),t);p=lambda u,h,w=0:V(a[0],y+h*s,a[2])+(t*u+x*w)*s
        toeless(c,m,g,y,s)
        c.tube([p(-.045,.052),p(.02,.060),p(.09,.050),p(.160,.040),p(.208,.034)],np.array([.044,.052,.058,.055,.036])*s,.014*s,5);c.tube([p(-.012,.03),p(-.004,.10),p(-.006,.16)],np.array([.054,.050,.052])*s,.012*s,4)
        c.tube([p(-.06,.008),p(.02,.008),p(.10,.008),p(.17,.010),p(.212,.012)],np.array([.041,.043,.056,.054,.034])*s,.002,5,flat=.26,axis=(0,1,0));c.tube([p(-.05,-.004),p(-.005,-.004)],.043*s,.002,3,flat=.5,axis=(0,1,0))
        for i in range(5):c.wire([p(.045+.014*i,.110-.011*i,-.022),p(.045+.014*i,.117-.011*i,0),p(.045+.014*i,.110-.011*i,.022)],.0035*s,3,4)
        if puttee:
            k=m.j['lowerleg01.'+g];d=k-a;L=np.linalg.norm(d);d/=L
            for i in range(10):q=a+d*(.085*s+i*.030*s);w=np.interp(i,[0,3,7,9],[.045,.054,.064,.060])*s;c.tube([q+(x*math.cos(b)+t*math.sin(b))*w*(1 if math.sin(b)>0 else 1.10)-t*.012*s+V(0,.012*math.cos(b),0)*s for b in np.linspace(0,6.283,17)],.0190*s,.003*s,2,flat=.8,axis=(0,1,0)) if 0 else None
            c.tube([a+d*.075*s,a+d*.17*s,a+d*.27*s,a+d*.36*s],np.array([.060,.069,.080,.076])*s,.010*s,4)
            for i in range(9):q=a+d*(.085*s+i*.032*s);w=np.interp(i,[0,3,6,8],[.0625,.072,.0835,.080])*s;c.cut('tube',[q+(x*math.cos(b)+t*math.sin(b))*w+V(0,.018*math.cos(b),0)*s for b in np.linspace(0,6.283,17)],.0055*s,.003*s,2)
def slab(c,x,z,seed=3):
    g=np.random.default_rng(seed);c.ell((0,-.058,.01),(x,.058,z),.004,box=.008)
    for i in range(int(420*x*z/.1)):   # rough modelled earth
        a=g.uniform(-x,x)*.96;b=g.uniform(-z,z)*.94;c.ell((a,.0+g.uniform(-.014,.002),.01+b),(g.uniform(.012,.045),g.uniform(.008,.018),g.uniform(.012,.04)),.008,(g.uniform(0,180),0,0))
    for i in range(int(260*x/.4)):a=g.uniform(-x,x)*.98;q=1 if g.random()<.7 else 0;f=1 if g.random()<.7 else -1;p=(a,g.uniform(-.105,-.01),.01+f*z) if q else (f*x,g.uniform(-.105,-.01),.01+g.uniform(-z,z)*.95);c.ell(p,(g.uniform(.012,.03),g.uniform(.008,.02),g.uniform(.006,.010) if q else .02),.008)
def pleats(top,bot,n=5,amp=.02,nv=26,nu=90,phase=0.,sag=0.,out=None,pinch=1.,start=.0,sharp=.7):
    """cloth hung between two lines, with folds that sharpen toward the hem; returns the grid"""
    T=spline(np.asarray(top,float),8);B=spline(np.asarray(bot,float),8);rs=lambda Q:np.stack([np.interp(np.linspace(0,1,nu),np.r_[0,np.cumsum(np.linalg.norm(np.diff(Q,axis=0),axis=1))]/np.linalg.norm(np.diff(Q,axis=0),axis=1).sum(),Q[:,i]) for i in range(3)],1);T=rs(T);B=rs(B);P=np.zeros((nu,nv,3))
    for i in range(nu):
        u=i/(nu-1);o=np.asarray(out(u) if callable(out) else out if out is not None else (0,0,1),float)
        for j in range(nv):
            q=j/(nv-1);w=math.sin(math.pi*n*u**pinch+phase+.35*q);w=math.copysign(abs(w)**sharp,w);P[i,j]=T[i]*(1-q)+B[i]*q+o*(amp*(start+(1-start)*q**.7)*w+sag*math.sin(q*math.pi))
    return P
def lay(c,P,t,gap=.012,k=.004,reach=.12,it=2):
    """push a sheet clear of what is under it, then join it"""
    Q=P.reshape(-1,3);T=c.F
    for _ in range(it):d=c.at(T,Q);n=c.grad(T,Q,c.c*2);Q=Q+n*np.clip(gap-d,0,reach)[:,None]
    P=Q.reshape(P.shape);P[:,1:-1]=.2*P[:,:-2]+.6*P[:,1:-1]+.2*P[:,2:];t=np.full(P.shape[:2],t);t[[0,-1]]*=1.5;t[:,-1]*=1.5;c.sheet(P,t,k);return P
def box(c,o,h,yaw=0,pitch=0,roll=0,r=.012,k=.006):c.ell(o,h,k,(yaw,pitch,roll),box=r)
def satchel(c,o,w=.105,h=.085,d=.036,pitch=8):
    box(c,o,(w,h,d),0,-pitch,0,.018);c.ell(V(*o)+V(0,h*.42,d*.55),(w*1.03,h*.62,d*.62),.004,(0,-pitch,0),box=.012);c.wire([V(*o)+V(w*u,h*.02-.03*(1-u*u)*.3,d*1.18) for u in np.linspace(-1,1,9)],.005,3,4)
    c.ell(V(*o)+V(0,-h*.12,d*1.15),(.012,.02,.006),.002,box=.003)
def hull(c,m,hem=.6,top=1.42,belt=1.05,ease=.030,flare=.07,nf=7,amp=.012,op=(.03,.03,.5),t=.011,seed=1,pinch=.012,parts=(3,4,8)):
    """a stout garment hung from chest and hips, bridging the hollows of the body; op = how far the front stands open at the neck, belt and hem (radians)"""
    I=m.I;ok=(m.body<0)&np.isin(m.L,parts)&(np.abs(I[...,0])<.20);na=181;A=np.linspace(0,2*math.pi,na);D=np.stack([np.sin(A),np.cos(A)],1);zc=.015;n=int((top-hem)/.0105);Y=np.linspace(hem,top,n);S=np.zeros((n,na));ph=np.random.default_rng(seed).random(4)*6.28
    for i,y in enumerate(Y):
        p=I[ok&(np.abs(I[...,1]-max(y,.88))<c.c/min(1,m.s))][:,[0,2]]-[0,zc]
        if len(p)<6:S[i]=S[i-1] if i else .16;continue
        h=(p@D.T).max(0);S[i]=np.min(h[None]/np.maximum(D@D.T,.05)+(D@D.T<.05)*9,axis=1)
    k=int(np.argmin(abs(Y-belt)));S[:k-6]=np.maximum.accumulate(S[:k-6][::-1],0)[::-1];S=gaussian_filter(np.minimum(S,.235),(3.2,3.),mode=('nearest','wrap'));q=np.clip((belt-Y)/(belt-hem),0,1)[:,None];b=np.clip((Y-belt)/.3,0,1)[:,None]
    f=lambda x:np.sign(np.sin(x))*np.abs(np.sin(x))**.7
    R=S+ease+flare*q**.8+(q>0)*amp*q**.6*(f(nf*A+ph[0]+.6*q)+.5*f(nf*1.9*A+ph[1]))+(q<=0)*.006*np.exp(-b*4)*f(17*A+np.sin(3*A)+ph[2])+.006*np.sin(np.pi*np.minimum(1,b))*f(5*A+6*b+ph[3])-pinch*np.exp(-((Y-belt)/.022)**2)[:,None];R[-5:]-=np.array([.003,.010,.022,.038,.058])[:,None]
    o=np.where(Y>belt,np.interp(Y,[belt,top],[op[1],op[0]]),np.interp(Y,[hem,belt],[op[2],op[1]]));P=np.zeros((na,n,3))
    for i in range(n):
        a=o[i]+(2*math.pi-2*o[i])*np.linspace(0,1,na);r=np.interp(a,A,R[i]);P[:,i]=np.stack([r*np.sin(a),np.full(na,Y[i]),zc+r*np.cos(a)],1)
    T=np.full((na,n),t);T[[0,1,-2,-1]]*=1.5;T[:,0]*=1.6;c.sheet(P,T,.008);return P,R,Y,A
def heavy(c,m,t=.036,sig=.020,parts=(3,5)):
    """thick stuff over chest and shoulders: the muscles no longer tell"""
    W=m.pad({k:t for k in parts},.03);k=np.isin(m.L,parts);W=gaussian_filter(np.where(k,W,np.maximum(W,.012)).astype(np.float32).clip(-.07,.07),sig/c.c);c.F=np.minimum(c.F,np.where((m.I[...,1]>1.10)&(m.I[...,1]<1.47),W,1e3)).astype(np.float32)
def trousers(c,m,ease=.040,bag=.30,amp=.007):
    B=m.pad({8:ease,4:.012,9:.010},.03);k=np.isin(m.L,[8,4]);W=gaussian_filter(np.where(k,B,np.maximum(B,.004)).astype(np.float32).clip(-.06,.06),.016/c.c);c.F=np.minimum(c.F,np.where(m.I[...,1]<1.08,W,1e3)).astype(np.float32)
    for q in'LR':
        h=J=m.j['upperleg01.'+q];k=m.j['lowerleg01.'+q];a=m.j['foot.'+q];g=1 if q=='L' else -1;e=k+(a-k)*bag;c.tube([h*.45+k*.55+V(0,0,.01),k+V(0,.03,.015),k+(a-k)*bag*.6+V(0,0,.008),e+V(0,.012,.0)],[.088,.098,.096,.080],.03,4)
    c.folds([(m.j['lowerleg01.'+q]+V(0,dy,.05),.11,(1,.45*g,.2),amp) for q,g in(('L',1),('R',-1)) for dy in(-.09,.02,.13)]+[(m.j['upperleg01.'+q]+V(-.03*g,-.10,.08),.11,(.5*g,-1,.1),.007) for q,g in(('L',1),('R',-1))],.020)
def gunner():
    c=Clay((-.56,-.125,-.30),(.56,1.90,.40),.0055,.03);P={'thigh.R':(-.19,-1,.10),'shin.R':(-.13,-1,-.05),'foot.R':(-.55,-.28,1),'thigh.L':(.19,-1,.10),'shin.L':(.13,-1,-.05),'foot.L':(.55,-.28,1),'spine':(0,2,0),'neck':(0,0,0),'head':(0,-3,0),
       'arm.R':(-.42,-.88,.20),'fore.R':(.56,.80,.44),'hand.R':(.75,.35,.40,40),'arm.L':(.42,-.88,.20),'fore.L':(-.55,.82,.44),'hand.L':(-.75,.45,.35,-40),'curl.L':(35,60,65,68,70),'curl.R':(35,60,65,68,70)}
    m=Man(c,P,**BIG);J=m.j;print({k:J[k].round(2) for k in('wrist.L','lowerarm01.L','foot.L','upperarm01.L')},m.at('head',(0,1.75,.05)).round(2))
    dressed(m,coat=.026,sleeve=.022,breech=.034,boot=.012,shoe=.012,gap=None);c.F=np.where(np.isin(m.L,[6]),np.maximum(c.F,.0),c.F);c.F=np.minimum(c.F,m.pad({6:.004,7:.002,3:.02,4:.02,8:.03})).astype(np.float32)
    # rolled sleeves stand off the elbow like cups
    for q,g in(('L',1),('R',-1)):
        a=J['upperarm01.'+q];e=J['lowerarm01.'+q];d=(e-a)/np.linalg.norm(e-a);x=np.cross(d,V(0,0,1));x/=np.linalg.norm(x);y=np.cross(x,d);S=[]
        for b in np.linspace(0,6.283,37):S.append([a+d*(L*np.linalg.norm(e-a))+(x*math.cos(b)+y*math.sin(b))*r*(1+.05*math.sin(3*b+L*9)) for L,r in((.02,.080),(.25,.083),(.45,.088),(.62,.096),(.76,.106),(.84,.108),(.81,.097),(.70,.086))])
        c.sheet(np.array(S),.009,.006);c.folds([(a+d*.14,.10,tuple(x*.5+y*.5+d*.4),.009),(a+d*.03,.08,tuple(d*.5+x),.007)],.016)
    heavy(c,m);trousers(c,m,.050,.24,.004);[c.tube([J['upperleg01.'+q]*(1-f)+J['lowerleg01.'+q]*f+V(-g*.03,0,.02) for f in(.15,.5,.95)],[.105,.110,.100],.03,4) for q,g in(('L',1),('R',-1))];hull(c,m,hem=.64,ease=.034,flare=.05,nf=4,amp=.010,op=(.10,.30,.52),t=.012,seed=2)
    boots(c,m);c.folds([(m.trunk([[g*.12,1.33,.10]])[0],.10,(g*.6,-1,.1),.007) for g in(-1,1)],.018)
    # belt and buckle under the open jerkin
    c.tube(m.trunk([[u*.12,1.055,.150-.35*abs(u*.12)] for u in np.linspace(-1,1,7)]),.019,.003,3,flat=.4,axis=(0,0,1));box(c,m.trunk([[0,1.055,.166]])[0],(.030,.023,.007),r=.004)
    # shell cases in canvas panniers on each thigh, lashed with rope
    for g in(-1,1):
        o=V(g*.258,.60,.112);A_=(g*3,2,g*4);T=lambda x,y,z:o+rot(*A_)@V(x,y,z);R=rot(*A_);c.ell(o+R@V(0,-.025,-.01),(.134,.255,.092),.012,A_,box=.045);c.ell(o+R@V(0,-.19,.0),(.138,.085,.098),.012,A_,box=.06)
        for u in(-.054,.054):
            K_=c.F;c.F=np.full_like(K_,1e3);c.tube([T(u,-.12,.022),T(u,.47,.012)],.049,0,2);c.tube([T(u,.415,.012),T(u,.47,.012)],.052,.001,2);c.cut('ell',T(u,.532,.012),(.09,.1,.09),0,A_,box=.001);c.cut('tube',[T(u,.438,.012),T(u,.49,.012)],.040,0,2);c.cut('tube',[T(u+.050*math.cos(b),.406,.012+.050*math.sin(b)) for b in np.linspace(0,6.283,17)],.003,.001,1);c.F=np.minimum(K_,c.F)
            for b in range(5):t=b*1.257+u*20;c.ell(T(u+.022*math.cos(t),.428,.012+.026*math.sin(t)),(.012,.012,.006),.002,(b*50,0,20))
        c.tube([T(u,.222+.010*math.sin(u*40),.070-abs(u)*.16) for u in np.linspace(-.10,.10,13)],.010,.004,2)
        for dy in(.205,.085):   # rope: two strands
            K=[T(-.075,dy-.03,.070),T(-.045,dy+.03,.092),T(.015,dy+.035,.100),T(.075,dy+.0,.088),T(.108,dy-.045,.045),T(.110,dy-.06,.0)] if g>0 else [T(.075,dy-.03,.070),T(.045,dy+.03,.092),T(-.015,dy+.035,.100),T(-.075,dy,.088),T(-.108,dy-.045,.045),T(-.110,dy-.06,0)];Q=spline(K,10);t=np.linspace(0,1,len(Q));f=np.gradient(Q,axis=0);f/=np.linalg.norm(f,axis=1,keepdims=True);e1=np.cross(f,V(0,1,.2));e1/=np.linalg.norm(e1,axis=1,keepdims=True);e2=np.cross(f,e1)
            for ph in(0,2.09,4.19):c.tube(Q+(e1*np.cos(t*34+ph)[:,None]+e2*np.sin(t*34+ph)[:,None])*.006,.0068,.001,1)
        c.folds([(T(-.05*g,.02,.07),.12,(.15*g,-1,0),.006),(T(.05*g,-.08,.07),.12,(-.1*g,-1,0),.006),(T(0,-.20,.07),.08,(1,.5*g,0),.005)],.014)
    # gas-mask satchel slung high, its strap gathered up into both hands
    s0=m.trunk([[0.005,1.275,.225]])[0];satchel(c,s0+V(0,0,.015),.122,.108,.048,10);hl=(J['finger3-1.L']+J['wrist.L'])/2;hr=(J['finger3-1.R']+J['wrist.R'])/2;print('hands',hl.round(2),hr.round(2))
    lay(c,pleats([hr+V(.0,.045,.02),(hr+hl)/2+V(0,.045,.02),hl+V(0,.045,.02)],[s0+V(-.11,.075,.045),s0+V(0,.07,.06),s0+V(.11,.075,.045)],5,.014,14,40,start=.8),.010,.004,.004,.05)
    c.tube([hr+V(.02,.03,.03),hr+V(.06,.075,.02),hr*.5+hl*.5+V(0,.055,.035),hl+V(-.04,.07,.02),hl+V(-.01,.02,.03)],[.016,.022,.026,.022,.014],.008,4,flat=.7)
    c.tube([m.at('neck01',(math.sin(a)*.074,1.475+.012*math.cos(a)*-1,.012+math.cos(a)*.074)) for a in np.linspace(-2.6,2.6,17)],.016,.006,2);[c.wire([m.trunk([[g*.085,1.44,.07]])[0],(m.trunk([[g*.06,1.40,.15]])[0]),s0+V(g*.09,.09,.0)],.010,4,5,flat=1.8) for g in(-1,1)]
    c.crisp(1.1,.013,.005);hands(c,m,(7,1,2));gaunt(c,m);strap(c,m);helmet(c,m,4);slab(c,.40,.205);hc=m.at('head',(0,1.62,.09));return c.mesh(17000,.14,focus=[(tuple(hc),.16,1.7)])
def officer():
    c=Clay((-.52,-.125,-.30),(.56,1.90,.48),.0055,.03);P={'thigh.R':(-.20,-1,.06),'shin.R':(-.13,-1,-.06),'foot.R':(-.75,-.28,1),'thigh.L':(.22,-1,.04),'shin.L':(.15,-1,-.06),'foot.L':(.75,-.28,1),'spine':(0,0,0),'neck':(0,0,0),'head':(4,-2,0),
       'arm.R':(-.30,-.95,.06),'fore.R':(.55,-.62,.56),'hand.R':(.75,-.25,.45,0),'arm.L':(.30,-.95,.06),'fore.L':(-.55,-.55,.60),'hand.L':(-.8,-.2,.4,0),'curl.L':(25,40,45,50,55),'curl.R':(25,40,45,50,55)}
    m=Man(c,P,sex='male',age='young',muscle='averagemuscle');J=m.j;dressed(m,coat=.022,sleeve=.034,breech=.026,boot=.014,shoe=.010,gap=None);boots(c,m,puttee=False)
    heavy(c,m,.032,.034);trousers(c,m,.034,.05);hull(c,m,hem=.80,ease=.026,flare=.06,nf=5,amp=.010,op=(.02,.01,.10),seed=4)
    for q in'LR':      # tall field boots: stiff leg, top edge, knee strap
        k=J['lowerleg01.'+q];a=J['foot.'+q];d=k-a;c.tube([a+d*.12,a+d*.45,a+d*.80,a+d*.93],[.052,.066,.072,.070],.010,4);ring(c,a+d*.93,d/np.linalg.norm(d),.071,.007,.002);c.folds([(a+d*.18,.07,(1,.3,.2),.010),(a+d*.30,.06,(1,-.3,.2),.006),(k+V(0,.12,.03),.10,(.7,1,.2),.010)],.015)
    c.folds(sleeve_folds(m,'L',.008)+sleeve_folds(m,'R',.008)+[(m.trunk([[g*.13,1.10,.09]])[0],.09,(g,-.6,.2),.008) for g in(-1,1)],.017);W=m.trunk([[.186*math.sin(a),1.05,.018+.150*math.cos(a)] for a in np.linspace(0,6.283,29)]);c.tube(W,.022,.004,2,flat=.4,axis=(0,0,1))
    for g in(-1,1):f=c.skin(m.trunk([[g*.095,1.315,.19]]))[0];box(c,f+V(0,-.02,0),(.045,.048,.009),g*18,-8,0,.008);c.ell(f+V(0,.024,.003),(.047,.016,.010),.002,(g*18,-8,0),box=.004)
    # greatcoat over both forearms: a roll across the wrists, the skirts falling to the ankles, a sleeve and lapel tumbled over the top
    l=J['wrist.L'];r=J['wrist.R'];el=J['lowerarm01.L'];er=J['lowerarm01.R'];mid=(l+r)/2;print('wrists',l.round(2),r.round(2),el.round(2))
    A=lay(c,pleats([mid+V(-.17,.02,-.02),mid+V(-.03,.03,.06),mid+V(.11,.01,.05),mid+V(.24,.0,-.04)],[V(-.20,.17,.20),V(-.09,.13,.30),V(.08,.12,.31),V(.22,.15,.24),V(.31,.17,.13)],11,.034,34,150,phase=.6,sharp=.6,start=.35),.0085,.010)
    lay(c,pleats([mid+V(.16,.05,-.03),el+V(.02,-.12,.06),el+V(.05,-.10,-.06)],[V(.22,.19,.22),V(.33,.20,.16),V(.37,.30,.05),V(.44,.27,.0)],6,.040,30,80,phase=1.,sharp=.6,start=.15,sag=.03,pinch=1.4),.0085,.010)
    lay(c,pleats([er+V(-.03,-.12,.05),mid+V(-.19,.06,.05),mid+V(0,.085,.10),mid+V(.17,.05,.04)],[mid+V(-.24,-.22,.02),mid+V(-.12,-.34,.13),mid+V(.05,-.33,.16),mid+V(.17,-.30,.09)],5,.036,24,110,phase=2.2,sharp=.55,start=.6,sag=.03),.0095,.012)
    lay(c,pleats([mid+V(-.12,.10,.09),mid+V(.02,.10,.13),mid+V(.14,.06,.09)],[mid+V(-.16,-.10,.15),mid+V(-.01,-.20,.20),mid+V(.13,-.15,.15)],4,.034,18,70,phase=.4,sharp=.55,start=.7,sag=.03),.0095,.012)
    c.tube([mid+V(.06,-.02,.17),mid+V(.02,-.12,.20),mid+V(.05,-.24,.19),mid+V(.13,-.30,.16)],[.036,.048,.052,.046],.008,5,flat=.62,axis=(0,0,1));c.tube([mid+V(.135,-.315,.155),mid+V(.10,-.245,.185)],[.056,.054],.003,2,flat=.62,axis=(0,0,1))
    c.folds([(mid+V(0,-.08,.18),.13,(.7,-1,0),.013),(mid+V(-.12,-.18,.12),.12,(1,-.7,0),.012),(mid+V(.10,-.2,.16),.09,(1,.4,0),.010)],.018)
    c.tube([mid+V(-.2,.03,0),mid+V(-.08,.07,.05),mid+V(.08,.07,.05),mid+V(.22,.02,0)],[.045,.055,.055,.045],.02,4,flat=.8)
    # map case at the right hip, revolver case at the left
    box(c,J['upperleg01.R']+V(-.115,.02,.02),(.018,.10,.075),-12,0,-14,.010);c.ell(J['upperleg01.R']+V(-.135,.075,.02),(.014,.035,.080),.003,(-12,0,-14),box=.008);c.tube([J['upperleg01.L']+V(.13,.14,.0),J['upperleg01.L']+V(.165,-.06,-.01)],[.045,.028],.006,3,flat=.7)
    s0=m.trunk([[0,1.265,.205]])[0];satchel(c,s0+V(0,0,.02),.108,.094,.040,6);[c.wire([m.trunk([[g*.10,1.465,.02]])[0],m.trunk([[g*.095,1.42,.115]])[0],s0+V(g*.095,.085,.0)],.012,5,5,flat=1.8) for g in(-1,1)]
    P_=[m.trunk([[.15,1.455,.02]])[0],m.trunk([[.02,1.30,.175]])[0],m.trunk([[-.15,1.08,.10]])[0]];c.tube(P_,.014,.003,5,flat=.5,axis=(0,0,1))
    # coat collar, scarf crossed at the throat
    c.tube([m.at('neck01',(math.sin(a)*.078,1.475-.010*math.cos(a),.012+math.cos(a)*.078)) for a in np.linspace(-3,3,21)],.018,.006,2);[c.tube([m.at('neck01',(g*.055,1.475,.075)),m.trunk([[g*-.01,1.43,.135]])[0],m.trunk([[g*-.045,1.37,.165]])[0]],[.022,.026,.018],.006,4,flat=.55,axis=(0,0,1)) for g in(-1,1)]
    c.crisp(1.1,.013,.005);hands(c,m,(1,2));gaunt(c,m,True);strap(c,m);helmet(c,m,4)
    for q in'LR':a=J['foot.'+q];t=J['toe1-1.'+q]-a;t=V(t[0],0,t[2]);t/=np.linalg.norm(t);ring(c,a+V(0,.03,0),V(0,1,.15),.058,.004,.001);c.wire([a-t*.055+V(0,.03,0),a-t*.10+V(0,.025,0)],.006,3,5);c.ell(a-t*.108+V(0,.024,0),(.012,.012,.004),.001)
    slab(c,.42,.215,5);hc=m.at('head',(0,1.62,.09));return c.mesh(17500,.14,focus=[(tuple(hc),.16,1.7)])
def driver():
    c=Clay((-.96,-.125,-.30),(.96,1.90,.36),.0065,.03);P={'thigh.R':(-.02,-1,.10),'shin.R':(.02,-1,-.08),'foot.R':(-.30,-.28,1),'thigh.L':(.06,-1,-.02),'shin.L':(.02,-1,-.03),'foot.L':(.50,-.28,1),'spine':(0,-1,0),'neck':(0,-6,0),'head':(-4,-10,0),
       'arm.R':(-1,-.20,.05),'fore.R':(-1,-.08,.02),'hand.R':(-1,-.18,.15,0),'arm.L':(1,-.18,.05),'fore.L':(1,-.12,.02),'hand.L':(1,-.30,.12,0),'curl.L':(25,45,50,55,55),'curl.R':(25,45,50,55,55)}
    m=Man(c,P,**BIG);J=m.j;dressed(m,coat=.018,sleeve=.018,breech=.034,boot=.014,shoe=.010,gap=None);boots(c,m,puttee=False);heavy(c,m,.030);trousers(c,m,.040,.05);hull(c,m,hem=.80,ease=.022,flare=.06,nf=5,amp=.010,op=(.02,.01,.10),seed=4)
    for q in'LR':
        k=J['lowerleg01.'+q];a=J['foot.'+q];d=k-a;c.tube([a+d*.16,a+d*.45,a+d*.80,a+d*.96],[.052,.064,.070,.066],.008,4);ring(c,a+d*.95,d/np.linalg.norm(d),.067,.006,.002);ring(c,a+d*.18,d/np.linalg.norm(d),.054,.006,.002)
        for f in(.30,.5,.7):ring(c,a+d*f,d/np.linalg.norm(d),np.interp(f,[.16,.45,.8],[.053,.065,.071]),.0045,.001);c.ell(a+d*f+V((.062 if q=='L' else -.062),0,.02),(.010,.012,.016),.001,box=.003)
    if 1:   # the driver's steel leg-guard on the right shin
        k=J['lowerleg01.R'];a=J['foot.R'];d=k-a;c.tube([a+d*.22+V(-.02,0,.03),a+d*.9+V(-.02,0,.035)],[.055,.068],.006,3,flat=.8)
    c.folds([(J['lowerleg01.'+q]+V(0,.12,.03),.11,(.6,1,.2),.005) for q in'LR'],.018)
    s0=m.trunk([[-.05,1.13,.17]])[0]
    # the cape: a stiff oiled sheet over both arms, front and back, its lower corners hanging free
    wl,wr=J['wrist.L'],J['wrist.R'];sl,sr=J['upperarm01.L'],J['upperarm01.R'];el,er=J['lowerarm01.L'],J['lowerarm01.R'];print('wrists',wl.round(2),wr.round(2));nk=m.at('neck01',(0,1.47,.02));up=V(0,.040,0)
    def cape(f):
        z=(lambda q:V(0,0,q)) if f>0 else (lambda q:V(0,0,-q));top=[wr+V(-.02,.015,0),(wr+er)/2+V(0,.052,0),er+V(0,.066,0),(er+sr)/2+V(0,.074,0),sr+V(0,.078,0),nk+V(-.075,.0,0)+z(.055),nk+V(0,-.02,0)+z(.085),nk+V(.075,0,0)+z(.055),sl+V(0,.078,0),(el+sl)/2+V(0,.074,0),el+V(0,.066,0),(wl+el)/2+V(0,.052,0),wl+V(.02,.015,0)]
        bot=[V(-.80,1.17,.02)+z(.015),V(-.70,.98,.01)+z(.02),V(-.53,.67,.0)+z(.03),V(-.43,.76,.02)+z(.05),V(-.31,.86,.04)+z(.10),V(-.16,.86,.04)+z(.185),V(.01,.84,.04)+z(.20),V(.17,.87,.04)+z(.17),V(.33,.84,.03)+z(.10),V(.46,.80,.0)+z(.05),V(.62,.84,.0)+z(.03),V(.76,.88,.01)+z(.02),V(.80,1.15,.02)+z(.015)]
        if f<0:bot=[b*V(1,1,1)+V(0,-.06,0) for b in bot]
        nu,nv=230,44;P=pleats(top,bot,1,0,nv,nu)
        for i in range(nu):
            u=i/(nu-1)*2-1;a=abs(u)
            for j in range(nv):
                q=j/(nv-1);w=0
                # folds strike from each shoulder down to the loose corner, and from the wrist in swags
                w+=.034*q**.6*math.copysign(abs(math.sin(13*a+2.2*q+(.8 if u>0 else 0)))**.6,math.sin(13*a+2.2*q+(.8 if u>0 else 0)))*(1-.6*math.exp(-(u/.22)**2))
                w+=.018*math.sin(6*q+9*a+f)*np.clip((a-.3)*3,0,1)*math.sin(math.pi*q);w=max(w,-.006);P[i,j,2]+=(w+.030*min(1,a*4)*math.sin(math.pi*min(1,q*1.15))+.022*math.sin(math.pi*q)*(a>.25))*(1 if f>0 else -1);P[i,j,1]-=.02*math.sin(math.pi*q)*a
        Q=P.reshape(-1,3);T=c.F
        for _ in range(9):d=c.at(T,Q);Q[:,2]+=f*np.clip(.014-d,0,.03)
        P=Q.reshape(P.shape);zz=P[:,:,2]*f;run=np.maximum.accumulate(zz-.0*zz,1);g_=np.clip((.36-np.abs(np.linspace(-1,1,nu)))/.12,0,1)[:,None];P[:,:,2]=f*(zz*(1-g_)+np.maximum(zz,run-.010)*g_)
        for _ in range(4):P[:,1:-1]=.25*P[:,:-2]+.5*P[:,1:-1]+.25*P[:,2:];P[1:-1]=.25*P[:-2]+.5*P[1:-1]+.25*P[2:]
        t=np.full(P.shape[:2],.0115);t[:,-1]*=1.6;t[[0,-1]]*=1.5;c.sheet(P,t,.006);return P
    cape(-1);A=cape(1)
    c.F=np.minimum(c.F,m.pad({7:.002},.004)+np.where(np.isin(m.L,[7]),0,1)).astype(np.float32)
    # placket down the breast, turned collar, haversack lump
    mid=A[len(A)//2];c.tube(mid[2:-1:4]+V(-.02,0,.006),.024,.004,2,flat=.35,axis=(0,0,1));[c.ell(p+V(-.02,0,.013),(.008,.008,.004),.001) for p in mid[6:-3:8]]
    col=np.array([[m.at('neck01',(math.sin(a)*(.082+.045*q+.02*q*max(0,math.cos(a))),1.505-.055*q-.012*math.cos(a)+.020*math.sin(q*3.1),.018+math.cos(a)*(.082+.045*q+.015*q))) for q in np.linspace(0,1,8)] for a in np.linspace(.12,6.163,61)]);c.sheet(col,.010,.004)
    c.tube([m.at('neck01',(math.sin(a)*.066,1.50,.014+math.cos(a)*.066)) for a in np.linspace(0,6.283,17)],.020,.008,2)
    # whip and sword-bayonet at his left side
    h=J['upperleg01.L'];c.tube([h+V(.12,.08,.05),h+V(.155,-.62,.04)],[.017,.011],.002,2,flat=.8);c.tube([h+V(.118,.10,.05),h+V(.112,.20,.05)],[.012,.015],.002,2);c.tube([h+V(.075,.095,.05),h+V(.165,.10,.05)],.008,.002,2);c.tube([h+V(.09,-.30,.05),h+V(.20,-.29,.05)],.009,.002,2)
    c.folds([(A[int(i*230),int(j*44)],.12,d,.0035) for i,j,d in((.22,.45,(1,-.8,0)),(.34,.5,(.6,-1,0)),(.66,.5,(-.6,-1,0)),(.78,.4,(-1,-.5,0)),(.12,.4,(1,-.3,0)),(.9,.5,(-1,-.2,0)))],.02)
    c.crisp(1.1,.014,.006);hands(c,m,(1,2,7));gaunt(c,m);strap(c,m);helmet(c,m,10);slab(c,.40,.20,7);hc=m.at('head',(0,1.62,.09));return c.mesh(17500,.16,focus=[(tuple(hc),.16,1.6)])
def fallen():
    """on his back, feet to the figure's left (+x), greatcoat over face and body, helmet laid on the breast"""
    c=Clay((-1.04,-.13,-.46),(1.10,.60,.52),.0065,.03);P={'root':(90,0,0),'thigh.R':(1,.05,-.13),'shin.R':(1,-.30,-.04),'foot.R':(.45,.85,-.30),'thigh.L':(1,.0,.12),'shin.L':(1,-.22,.02),'foot.L':(.55,.80,.32),'spine':(0,4,0),'neck':(0,-12,0),'head':(14,-6,0),'arm.R':(.90,-.10,-.26),'fore.R':(.9,-.02,.16),'arm.L':(.90,-.12,.28),'fore.L':(.92,.0,-.10),'curl.L':(20,35,40,45,45),'curl.R':(20,35,40,45,45)}
    P['root']=(90,90,0);m=Man(c,P,at=(-.04,-.775,.05),**BIG);J=m.j;print({k:J[k].round(2) for k in('root','head','foot.L','foot.R','wrist.L','lowerleg01.L')})
    c.F=np.minimum(c.F,gaussian_filter(m.pad({3:.03,4:.03,5:.03,6:.03,7:.004,8:.040,9:.018,10:.014,1:.004,2:.004},.02),.8)).astype(np.float32)
    def boot(q):     # soles toward the visitor, hobnailed
        a=J['foot.'+q];t=J['toe1-1.'+q]-a;t/=np.linalg.norm(t);k=J['lowerleg01.'+q];d=a-k;d/=np.linalg.norm(d);n=d-t*(d@t);n/=np.linalg.norm(n);p=lambda u,h:a+t*u+n*h
        c.tube([p(-.045,.020),p(.02,.015),p(.09,.022),p(.16,.034),p(.20,.040)],[.048,.052,.052,.050,.034],.014,5);c.tube([a-d*.02,a-d*.10,a-d*.19],[.052,.055,.062],.014,3);x=np.cross(n,t)
        c.tube([p(-.055,.066),p(.02,.066),p(.10,.068),p(.17,.072),p(.215,.076)],[.040,.038,.050,.048,.028],.002,5,flat=.24,axis=tuple(n));c.tube([p(-.05,.078),p(.0,.078)],.041,.002,3,flat=.45,axis=tuple(n))
        for i in range(5):
            for j in(-1,0,1):c.ell(p(.06+.028*i,.081)+x*j*.022,(.006,.006,.006),.001)
        for i in range(8):q_=a-d*(.10+.032*i);c.tube([q_+(x*math.cos(b)+n*.0+np.cross(d,x)*math.sin(b))*(.060+.002*i) for b in np.linspace(0,6.283,15)],.012,.006,2)
    boot('L');boot('R')
    # the greatcoat: a height field thrown over him from crown to knee, bridging and breaking over what is beneath
    X=c.lo[0]+np.arange(c.n[0])*c.c;Yy=c.lo[1]+np.arange(c.n[1])*c.c;Z=c.lo[2]+np.arange(c.n[2])*c.c;occ=c.F<0;it=c.n[1]-1-np.argmax(occ[:,::-1],1);it=np.minimum(it,c.n[1]-2);f0=np.take_along_axis(c.F,it[:,None,:],1)[:,0];f1=np.take_along_axis(c.F,it[:,None,:]+1,1)[:,0];top=np.where(occ.any(1),Yy[it]+c.c*np.clip(-f0/np.maximum(f1-f0,1e-5),0,1),0.).astype(np.float32);XX,ZZ=np.meshgrid(X,Z,indexing='ij');from scipy.ndimage import grey_closing,grey_dilation
    H=grey_dilation(top,size=(5,5));H=grey_closing(H,size=(31,17));H=gaussian_filter(H,4.)+.018
    sl=np.zeros_like(H)     # let it fall steeply, not vertically, to the ground at the sides
    zc=.05;w=.30+.05*np.sin(XX*7+1.);side=np.clip(1-(np.abs(ZZ-zc)/w)**3.2,0,1);H=np.maximum(H,(.30-.10*np.clip((XX-.1)*2,0,1))*side*(XX<.42)*(XX>-.90))
    rg=lambda v,k=.65:np.sign(np.sin(v))*np.abs(np.sin(v))**k;A=np.abs(ZZ-zc)
    F=.017*rg(23*XX+9*(ZZ-zc)+2.2*np.sin(3*XX+1))*np.clip(A*5-.25,0,1)+.012*rg(15*XX-21*(ZZ-zc)+1.7*np.sin(5*XX))*np.clip(1.2-A*4,0,1)+.010*rg(31*XX-26*np.sign(ZZ-zc)*A+.7)*np.clip(A*6-.5,0,1)+.016*np.exp(-((ZZ-zc-.05-.10*np.sin(2.2*XX))/.022)**2)-.012*np.exp(-((ZZ-zc-.085-.10*np.sin(2.2*XX))/.014)**2)
    H=gaussian_filter(H+1.25*F*np.clip(H*6,0,1),1.2);edge=np.minimum.reduce([.44+.045*np.sin(17*ZZ+.8)-XX,XX+.925-.06*(A/.3)**2,w+.035+.02*np.sin(19*XX)-A]);on=edge>0
    D=((Yy[None,:,None]-H[:,None,:])*.62).astype(np.float32);D=np.maximum(D,(-edge[:,None,:]).astype(np.float32));hem=np.maximum(np.abs(Yy[None,:,None]-H[:,None,:]+.004)*.7-.010,np.abs(edge[:,None,:]-.010)-.012).astype(np.float32)
    D=np.minimum(D,hem);D=np.where(on.any(),D,1e3);c.F=np.minimum(c.F,D).astype(np.float32)
    # one hand has slipped from under the edge
    hh=J['wrist.L'];print('hand',hh.round(2))
    # helmet on the breast, brim tilted
    o=V(-.30,.0,.03);i0=int((o[0]-c.lo[0])/c.c),int((o[2]-c.lo[2])/c.c);o[1]=H[i0]-.01;G=rot(20,0,0)@rot(0,6,10);pr=[(0,.090),(.035,.088),(.065,.077),(.09,.055),(.104,.028),(.108,.008),(.125,.001),(.150,-.006),(.160,-.010)];Pp=np.array([[o+G@(V(math.sin(a)*r*1.02,h-.012*(r/.16)**3*math.cos(a)**2,math.cos(a)*r*1.18)*1.04) for r,h in pr] for a in np.linspace(0,6.283,73)]);c.sheet(Pp,.008,.004);c.tube(Pp[:,-1],.005,.001,1);c.ell(o+V(0,-.02,0),(.12,.05,.13),.02)
    c.crisp(1.1,.013,.005);slab(c,1.0,.385,9);return c.mesh(17500,.16)
FIG=dict(gunner=gunner,officer=officer,driver=driver,fallen=fallen)
if __name__=='__main__':
    for k in sys.argv[2:]:
        save(k,FIG[k](),sys.argv[1],.016)
