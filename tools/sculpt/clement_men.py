"""The bronze men round St Clement Danes: Lord Dowding and Sir Arthur Harris (after Faith Winter), Dr Johnson (after Percy Fitzgerald) and Gladstone in his robe of state (after Hamo Thornycroft).
Life size, feet at y 0, facing +z; the map sets each at its own scale. python clement_men.py <outdir> name..."""
from airmen import *
from body import _joint
from vicmem import cloth,ribbon,pleat,join,soft,calm,bare,face,add,fresh,place,lap,gown,solid
import inspect;exec(inspect.getsource(hull).replace('def hull','def coat').replace('T[:,0]*=1.6','T[:,0]*=1.'))
TAU=2*math.pi;SL={k+'-upperarm-shoulder-muscle-decr':.8 for k in'lr'}
def refit(m):
    """old and heavy heads carry their features elsewhere: match points written for the plain head by eyes and mouth"""
    e=lambda w:((w[_joint('joint-l-eye')].mean(0)+w[_joint('joint-r-eye')].mean(0))/2,w[_joint('joint-mouth')].mean(0));w=shaped();w=w-[0,w[base()[1]].reshape(-1,3)[:,1].min(),0];(a,a1),(b,b1)=e(w),e(m.v);m.fit=(a,b,np.linalg.norm(b-b1)/np.linalg.norm(a-a1));return m
def walkshoes(c,m,lace=True):
    """leather shoes with a welt and a heel"""
    s=m.s
    for q in'LR':
        a=m.j['foot.'+q];t=(m.j['toe1-1.'+q]*.6+m.j['toe5-1.'+q]*.4)-a;t=V(t[0],0,t[2]);t/=np.linalg.norm(t);x=np.cross(V(0,1,0),t);y=a[1]-.072*s;p=lambda u,h,w=0:V(a[0],y+h*s,a[2])+(t*u+x*w)*s;toeless(c,m,q,y,s)
        c.tube([p(-.048,.044),p(.02,.052),p(.085,.046),p(.145,.036),p(.198,.028)],np.array([.038,.044,.050,.047,.030])*s,.012*s,5);c.tube([p(-.01,.05),p(-.006,.12)],np.array([.046,.044])*s,.02*s,2);c.tube([p(-.058,.007),p(.02,.007),p(.09,.007),p(.155,.008),p(.206,.009)],np.array([.038,.040,.054,.051,.032])*s,.001,6,flat=.22,axis=(0,1,0));c.tube([p(-.046,-.006),p(-.010,-.006)],.038*s,.001,3,flat=.4,axis=(0,1,0))
        if lace:
            c.tube([p(.070,.056,-.046),p(.098,.072,-.028),p(.108,.082,0),p(.098,.072,.028),p(.070,.056,.046)],.0032*s,.001,5)
            for i in range(4):c.tube([p(.040+.014*i,.106-.007*i,-.018),p(.040+.014*i,.113-.008*i,0),p(.040+.014*i,.106-.007*i,.018)],.003*s,.001,3)
def sleeves(c,m,t=.016,sig=.016,parts=(5,6)):
    """cloth on the arms: the muscles no longer tell"""
    W=m.pad({k:t for k in parts},.02);k=np.isin(m.L,parts);W=gaussian_filter(np.where(k,W,np.maximum(W,.006)).astype(np.float32).clip(-.05,.05),sig/c.c);c.F=np.minimum(c.F,np.where(gaussian_filter(k.astype(np.float32),1)>.4,W,1e3)).astype(np.float32)
def onhull(R,Y,A,zc=.015):
    """a point on a coat drawn by hull(): a round the body (0 in front, + to his left), y up, o outward"""
    from scipy.ndimage import map_coordinates as mc
    def f(a,y,o=0.):
        a=np.asarray(a,float);y=np.asarray(y,float);i=(y-Y[0])/(Y[1]-Y[0]);j=(a%TAU)/TAU*(len(A)-1);i,j=np.broadcast_arrays(i,j);r=mc(R,[i.ravel(),j.ravel()],order=1,mode='nearest').reshape(i.shape)+o;y=np.broadcast_to(y,i.shape);a=np.broadcast_to(a,i.shape);return np.stack([r*np.sin(a),y,zc+r*np.cos(a)],-1)
    return f
def legs(c,m,r=(.094,.090,.084,.088),crease=.011,hem=.046,sd=1,brk=.007):
    """trousers with a pressed crease, breaking over the shoe"""
    g0=np.random.default_rng(sd);W=m.pad({8:.020,4:.014,9:.006},.02);k=m.I[...,1]<1.06;c.F=np.minimum(c.F,np.where(k&np.isin(m.L,[8,4]),W,1e3)).astype(np.float32)
    for q,g in(('L',1),('R',-1)):
        h=m.j['upperleg01.'+q];k=m.j['lowerleg01.'+q];a=m.j['foot.'+q];e=V(a[0],hem+.01,a[2]-.006);t=(m.j['toe1-1.'+q]*.6+m.j['toe5-1.'+q]*.4)-a;t=V(t[0],0,t[2]);t/=np.linalg.norm(t)
        C=spline(np.array([h*.8+k*.2,h*.35+k*.65,k+V(0,0,-.004),k*.45+a*.55+V(0,0,-.006),a*.8+e*.2+V(0,.03,0),e]),8);n=len(C);u=np.linspace(0,1,n);rr=np.interp(u,[0,.4,.75,1],r);na=72;A=np.linspace(0,TAU,na);P=np.zeros((na,n,3));p0=g0.random(4)*6.28
        for i in range(n):
            f=V(g*.10,0,1) if u[i]<.5 else V(g*.10,0,1)*(1-u[i])+t*u[i];f[1]=0;f/=np.linalg.norm(f);x=np.cross(V(0,1,0),f)
            z=rr[i]*(1+.012*np.sin(3*A+p0[0]+4*u[i]))+crease*np.exp(-(((A+math.pi)%TAU-math.pi)/.13)**2)+crease*.8*np.exp(-((A-math.pi)/.16)**2)
            z=z+brk*np.clip((u[i]-.80)/.1,0,1)*np.sin((u[i]-.8)*46+1.3*np.cos(A))*(.6+.4*np.cos(A))+.0055*np.sin(u[i]*26+2.2*np.cos(A-p0[1]))*np.exp(-((u[i]-.55)/.16)**2)
            P[:,i]=C[i]+np.outer(np.sin(A)*z*.92,x)+np.outer(np.cos(A)*z*1.04,f);P[:,i,1]+=np.where(u[i]>.9,.030*np.cos(A)*(u[i]-.9)*10,0)
        c.sheet(P,.012,.008)
        c.tube(C[:-2],rr[:-2]*.86,.01,1)
    o=(m.j['upperleg01.L']+m.j['upperleg01.R'])/2;c.ell(o+V(0,-.06,.0),(.12,.10,.095),.04)
def cap(c,m,tall=.050,wide=.118,lift=.0,peak=.050):
    """the peaked service cap with laurel on the peak and the badge above the band"""
    H=lambda *p:m.at('head',p);G=m.G['head'];A=np.linspace(0,TAU,61)
    top=lambda a:.022*math.cos(a)+lift*(math.cos(a)>0)*math.cos(a)
    prof=[(.082,1.678,.103,0),(.085,1.684,.107,0),(.085,1.684+tall*.72,.108,0),(.092,1.684+tall*.9,.112,.3),(wide-.006,1.700+tall,wide+.018,.8),(wide,1.708+tall,wide+.024,1),(wide-.010,1.718+tall,wide+.012,1),(.060,1.719+tall,.075,.7),(0,1.719+tall,0,.3)]
    c.cut('tube',[H(0,1.706+tall,.03),H(0,1.9+tall,.03)],.13,.001,2)
    c.sheet(np.array([[H(x*math.sin(a),y+top(a)*f,.045+z*math.cos(a)) for x,y,z,f in prof] for a in A]),.010,.003);c.tube([H(0,1.68,.045),H(0,1.695+tall,.045)],[.088,.085],.01,2);c.ell(H(0,1.698+tall,.048),(wide-.012,.014,wide+.008),.006)
    for y in(1.688,1.684+tall*.66):c.tube([H(.087*math.sin(a),y,.045+.110*math.cos(a)) for a in A],.0035,.001,1)
    pk=np.array([[H((.084+.012*v)*math.sin(a),1.686-peak*.62*v-.010*v*abs(math.sin(a))+.008*math.sin(v*3.14),.045+(.107+peak*v)*math.cos(a)) for v in np.linspace(0,1,7)] for a in np.linspace(-1.12,1.12,25)]);c.sheet(pk,.007,.002);c.tube(pk[:,-1],.0042,.001,1)
    for a in np.linspace(-.85,.85,15):c.ell(H((.084+.008)*math.sin(a),1.686-peak*.42+.006,.045+(.107+peak*.68)*math.cos(a)),(.0055,.0035,.010),.001,(math.degrees(a)*1.2+25*np.sign(a),0,0))
    q=H(0,1.684+tall*.62,.045+.112);c.ell(q,(.017,.015,.007),.001);c.ell(q+G@V(0,.020,.002),(.011,.008,.006),.001);[c.tube([q+G@V(g*.008,-.004,.002),q+G@V(g*.024,.000,-.002),q+G@V(g*.030,.010,-.006)],[.006,.006,.002],.001,3) for g in(-1,1)];c.ell(q+G@V(0,0,.006),(.007,.007,.005),.001)
def shirt(c,m,T,vy=1.300,w=.052):
    """the V of the tunic with collar and tie; then the lapels laid over its edges"""
    q=[c.skin([T(x*w*(y-vy)/(1.455-vy),y,.16)])[0] for y in(vy,) for x in(0,)]
    G=np.array([[c.skin([T(x*w*max(.05,(y-vy)/(1.455-vy)),y,.16-.03*(y>1.42))])[0] for x in np.linspace(-1,1,13)] for y in np.linspace(vy,1.455,16)]);c.sheet(G+V(0,0,.004),.018,.002,sub=True)
    N=lambda *p:m.at('neck01',p);c.tube([N(math.sin(a)*.060,1.478-.018*math.cos(a),.014+.062*math.cos(a)) for a in np.linspace(0,TAU,33)],.017,.004,1,flat=1.)
    for g in(-1,1):c.sheet(np.array([[N(g*(.004+.050*u),1.478-.006*u-.040*v*(1-u*.55),.088-.030*u*u+.006*v) for u in np.linspace(0,1,7)] for v in np.linspace(0,1,7)]),.007,.002)
    k=N(0,1.452,.094);c.ell(k,(.015,.016,.012),.004);b=c.skin([T(0,vy+.01,.17)])[0];c.tube([k+V(0,-.012,0),k*.5+b*.5+V(0,0,.012),b+V(0,0,.004)],[.011,.020,.022],.003,4,flat=.55,axis=(0,0,1))
    for g in(-1,1):   # lapel and the fall of the collar, with the notch between them
        L=[];
        for v in np.linspace(0,1,15):
            i=np.array([g*(.007+(w+.004)*v),vy-.012+(1.452-vy)*v]);o_=.006+.060*min(1,v/.62);e=i+np.array([g*o_*1.05,.012*v+(.010 if v>.62 else 0)]);L.append([c.skin([T(*(i*(1-s)+e*s),.17-.03*v)])[0]+V(0,0,.006) for s in np.linspace(0,1,8)])
        c.sheet(np.array(L[:12]),.008,.0015)
        K=np.array([[c.skin([T(*(np.array([g*(w*.90+.006*t-.0*s),1.418+.050*t])*(1-s)+np.array([g*(w*.90+.056-.012*t),1.412+.060*t])*s),.15-.10*t)])[0]+V(0,.004,.006) for s in np.linspace(0,1,7)] for t in np.linspace(0,1,8)]);c.sheet(K,.008,.0015)
    c.tube([m.trunk([[.082*math.sin(a),1.462+.020*(1-math.cos(a))*.6,-.008+.080*math.cos(a)]])[0] for a in np.linspace(.9,TAU-.9,25)],.017,.004,1,flat=1.)
def marshal(k,cell=.0052,tris=18500):
    dw=k=='dowding';c=Clay((-.50,-.02,-.36),(.50,1.93,.44),cell,.03)
    if dw:P={'thigh.L':(.055,-1,.03),'shin.L':(.03,-1,-.03),'thigh.R':(-.065,-1,.03),'shin.R':(-.05,-1,-.03),'foot.L':(.20,-.28,1),'foot.R':(-.42,-.28,1),'spine':(0,2,0),'neck':(0,2,0),'head':(0,4,0),
        'arm.R':(-.44,-.88,-.06),'fore.R':(.50,.62,.66),'hand.R':(.35,.82,.35,62),'arm.L':(.44,-.88,-.06),'fore.L':(-.46,.60,.66),'hand.L':(-.72,.34,.42,-70),'curl.R':(40,62,66,68,70),'curl.L':(46,70,74,76,78)}
    else:P={'thigh.L':(.17,-1,.05),'shin.L':(.13,-1,-.04),'thigh.R':(-.17,-1,.03),'shin.R':(-.13,-1,-.03),'foot.L':(.62,-.28,1),'foot.R':(-.62,-.28,1),'spine':(0,3,0),'neck':(0,5,0),'head':(4,10,-3),
        'arm.R':(-.40,-.86,-.36),'fore.R':(.58,-.60,-.56),'hand.R':(.9,-.3,-.2,40),'arm.L':(.40,-.86,-.36),'fore.L':(-.58,-.62,-.54),'hand.L':(-.9,-.3,-.2,-40),'curl.R':(20,30,35,40,45),'curl.L':(30,45,50,55,60)}
    m=Man(c,P,sex='male',age='old',muscle='averagemuscle',more={'head-age-incr':.55,'cheek-volume-decr':.7,'measure-shoulder-dist-decr':.5,**SL} if dw else {'head-age-incr':.35,'head-fat-incr':.7,'neck-circ-incr':.5} if 0 else {'head-age-incr':.35,'head-fat-incr':.6,'measure-shoulder-dist-decr':.2,**SL});refit(m);J=m.j;T=lambda x,y,z:m.trunk([[x,y,z]])[0]
    dressed(m,coat=.014,sleeve=.016,breech=.020,boot=.010,shoe=.004,gap=None);sleeves(c,m,.020);walkshoes(c,m);legs(c,m,(.096,.092,.084,.087) if dw else (.108,.102,.092,.094),sd=3 if dw else 5)
    hem=.825;bl=1.100;P_,R,Y,A=coat(c,m,hem=hem,top=1.43,belt=bl,ease=.016 if dw else .024,flare=.040,nf=5,amp=.004,op=(.004,.004,.05),t=.010,seed=3,pinch=.004);on=onhull(R,Y,A)
    c.folds(sleeve_folds(m,'L',.010)+sleeve_folds(m,'R',.010)+[(T(g*.14,1.14,.10),.08,(g,-.6,.2),.004) for g in(-1,1)]+[(T(g*.11,1.30,-.12),.13,(g*.7,-.8,0),.006) for g in(-1,1)],.018)
    for q in'LR':     # the broad ring of an air chief marshal and the three above it
        e=J['lowerarm01.'+q];w=J['wrist.'+q];d=w-e;ax=m.G['wrist.'+q]@V(0,0,1);c.tube([e+d*.50,e+d*.985],[.055,.046],.004,2,flat=.9,axis=ax);ring(c,e+d*.985,d,.045,.004,.001)
        c.tube([e+d*.72,e+d*.82],[.0555,.052],.001,2,flat=.9,axis=ax);[ring(c,e+d*f,d,.0552-.012*(f-.5),.0042,.001) for f in(.66,.61,.56)]
    c.crisp(1.2,.014,.005)
    # belt with its buckle; placket; pockets with pointed flaps; buttons; ribbons and wings
    U=lambda a0,a1,y0,y1,o,t,k=.0015,n=14,mm=12,sh=None:c.sheet(np.array([[on(a0+(a1-a0)*u,y0+(y1-y0)*v+(sh(u)*(1-v) if sh else 0),o) for v in np.linspace(0,1,mm)] for u in np.linspace(0,1,n)]),t,k)
    for a in np.linspace(0,TAU,13)[:-1]:U(a,a+TAU/12,bl-.025,bl+.025,.012,.011,.001,12,5)
    for y in(bl-.026,bl+.026):c.tube(on(np.linspace(0,TAU,80),np.full(80,y),.015),.0032,.001,1)
    U(-.15,.28,bl-.020,bl+.020,.019,.006,.001,10,5);B=[on(a,y,.027) for a,y in((-.13,bl-.029),(.11,bl-.029),(.11,bl+.029),(-.13,bl+.029),(-.13,bl-.029))];[c.tube([B[i],B[i+1]],.0055,.001,1) for i in range(4)];c.tube([on(-.01,bl-.027,.028),on(-.01,bl+.027,.028)],.004,.001,1)
    U(-.07,.02,bl+.03,1.305,.008,.008,.001,5,18);U(-.05,.03,hem+.003,bl-.03,.008,.008,.001,5,22)
    for y in(1.290,1.238,1.186,1.136,bl-.05):c.ell(on(-.02,y,.018),(.011,.011,.007),.001)
    for g in(-1,1):
        if g<0 or 1:
            U(g*.42,g*.98,1.165,1.275,.009,.010);[c.tube(on(np.full(12,g*a),np.linspace(1.165,1.262,12),.016),.0028,.001,1) for a in(.43,.66,.74,.97)];U(g*.38,g*1.02,1.262,1.298,.017,.010,.001,20,6,lambda u:.010-.018*abs(math.sin(u*TAU)))
            c.ell(on(g*.70,1.262,.026),(.009,.009,.006),.001)
        U(g*.44,g*1.20,.855,1.015,.010,.012,.001,18,18);U(g*.40,g*1.24,.995,1.038,.019,.010,.001,18,6);c.ell(on(g*.82,1.008,.028),(.010,.010,.006),.001);c.tube(np.r_[on(np.full(9,g*.45),np.linspace(1.01,.857,9),.017),on(np.linspace(g*.45,g*1.19,14),np.full(14,.857),.017),on(np.full(9,g*1.19),np.linspace(.857,1.01,9),.017)],.0035,.001,1)
    for i in range(3 if dw else 4):U(.36,.96,1.308+.0145*i,1.319+.0145*i,.017,.009,.0005,16,4);[c.tube([on(a,1.307+.0145*i,.018),on(a,1.320+.0145*i,.018)],.0018,.0005,1,sub=True) for a in np.linspace(.46,.88,5)]
    y=1.368 if dw else 1.382;c.ell(on(.64,y,.012),(.011,.009,.006),.002);[c.tube([on(.64,y,.014),on(.64+g*.13,y+.008,.013),on(.64+g*.26,y+.002,.010)],[.006,.006,.002],.001,4,flat=1.3) for g in(-1,1)]
    for g in(-1,1):   # shoulder straps
        h=J['upperarm01.'+('L' if g>0 else 'R')];
    shirt(c,m,T)
    hands(c,m,(7,1,2));gaunt(c,m);shell_head(m,.25,5,130,front=False,L=.024);face(c,m,1.1)
    H=lambda *p:m.at('head',p)
    for g in(-1,1):   # a clipped moustache in short locks
        for i in range(8):u=i/7;c.tube([H(g*(.002+.026*u),1.6005-.003*u,.158-.014*u*u),H(g*(.005+.029*u),1.594-.004*u,.160-.015*u*u),H(g*(.008+.031*u),1.5885-.005*u,.157-.016*u*u)],[.0025,.0042,.0015],.001,3)
    cap(c,m,*((.060,.120,.0,.050) if dw else (.058,.124,.016,.052)))
    if dw:            # a pair of gloves in the right hand; the left grips the strap of his gas-mask that is not there: thumb behind the pocket
        w=J['wrist.R'];f=(J['finger2-1.R']+J['finger5-1.R'])/2;n=V(0,0,1);o=f+V(.012,-.012,.028)
        for i,(dx,L) in enumerate(((-.030,.045),(-.012,.062),(.008,.058),(.026,.04))):c.tube([o+V(dx*.5,-.02,0),o+V(dx*.9,.05,.006),o+V(dx*1.3-.01,.05+L*.6,.010),o+V(dx*1.5-.02,.045+L,.006)],[.011,.012,.0115,.009],.003,4,flat=.75,axis=(0,0,1))
        c.sheet(np.array([[o+V(.010+(.018+.020*v)*math.sin(a),-.03-.075*v+.006*math.sin(3*a),-.004+(.012+.012*v)*math.cos(a)) for v in np.linspace(0,1,8)] for a in np.linspace(0,TAU,28)]),.007,.003)
    c.floor(0);hc=m.at('head',(0,1.64,.09));solid(c);return c.mesh(tris,.12,focus=[(tuple(map(float,hc)),.17,1.8)])
def knob(c,p,r):c.ell(p,(r,r,r*.7),.001)
def wig(c,m,balls,n=230,r=.0135,t=.0078,seed=4,face=(.060,1.715,.075),low=1.50):
    """a full wig: masses on the head, closely set with turned curls"""
    H=lambda p:m.at('head',p);s=m.s*(m.fit[2] if m.fit else 1);g=np.random.default_rng(seed);B=fresh(c)
    for p,q in balls:c.frame(H(p),m.G['head']);c.ell((0,0,0),tuple(np.array(q)*s),.02);c.frame()
    F=c.F.copy();S=m.G['head'];k=0;X=[]
    for _ in range(n*12):
        p,q=balls[int(g.integers(len(balls)))];u=g.normal(size=3);u/=np.linalg.norm(u);x=np.array(p)+u*np.array(q)
        if abs(x[0])<face[0]+.008 and x[1]<face[1] and x[2]>face[2]-.03 or x[1]<low or x[2]>face[2]+.03 and x[1]<face[1]-.01:continue
        w=H(x)
        if c.at(F,w)<-.008*s or any(np.linalg.norm(w-z)<r*1.25*s for z in X):continue
        X.append(w);k+=1
        if k>=n:break
    for w in X:
        nr=c.grad(F,w,.006);nr/=np.linalg.norm(nr)+1e-9;a=np.cross(nr,S@V(0,1,0));a/=np.linalg.norm(a)+1e-9;b=np.cross(nr,a);p0=g.random()*6.28;sg=1 if g.random()<.5 else -1;Q=[w+(a*math.cos(p0+sg*v)+b*math.sin(p0+sg*v))*r*s*(1.15-.13*v)+nr*(.001+.0018*v)*s for v in np.linspace(0,6.6,9)];c.tube(Q,np.linspace(t*.5,t,9)*s,.0008,2,gn=3,gd=.3)
    K=m.I[...,0]*0;c.F=np.minimum(c.F,B).astype(np.float32)
def frill(c,p,d,r,L=.035,n=22,seed=1):
    """a lawn ruffle round a wrist, falling along d"""
    d=d/np.linalg.norm(d);x=np.cross(d,V(0,0,1));x/=np.linalg.norm(x)+1e-9;y=np.cross(x,d);A=np.linspace(0,TAU,73);c.sheet(np.array([[p+d*L*v+(x*math.cos(a)+y*math.sin(a))*(r+.022*v+.010*v*math.sin(n*.5*a+seed)) for v in np.linspace(0,1,7)] for a in A]),.0065,.001)
def johnson(cell=.0054,tris=18500):
    c=Clay((-.50,-.02,-.40),(.50,1.90,.56),cell,.03)
    P={'thigh.L':(.10,-1,.16),'shin.L':(.06,-1,-.02),'thigh.R':(-.11,-1,.0),'shin.R':(-.05,-1,-.05),'foot.L':(.34,-.28,1),'foot.R':(-.55,-.28,1),'spine':(0,-2,0),'neck':(0,1,0),'head':(-4,1,2),
       'arm.R':(-.50,-.84,.10),'fore.R':(.20,.86,.46),'hand.R':(.45,.80,.30,70),'arm.L':(.44,-.88,.12),'fore.L':(-.42,-.02,.90),'hand.L':(-.50,.36,.78,-120),'curl.R':(8,72,80,82,84),'curl.L':(14,18,18,20,22)}
    m=refit(Man(c,P,sex='male',age='old',muscle='averagemuscle',more={'universal-male-old-averagemuscle-averageweight':.35,'universal-male-old-averagemuscle-maxweight':.65,'head-age-incr':.2,'head-fat-incr':.7,'mouth-scale-vert-incr':.0,'chin-jaw-drop-incr':.7,**SL}));J=m.j;T=lambda x,y,z:m.trunk([[x,y,z]])[0]
    dressed(m,coat=.012,sleeve=.018,breech=.014,boot=.002,shoe=.003,gap=None);sleeves(c,m,.022);walkshoes(c,m,False)
    for q,g in(('L',1),('R',-1)):   # breeches buttoned below the knee; buckles; clocks of the stockings
        h=J['upperleg01.'+q];k=J['lowerleg01.'+q];a=J['foot.'+q];d=(a-k)/np.linalg.norm(a-k);c.tube([h*.5+k*.5,k+V(0,.03,.004),k+d*.055],[.100,.078,.066],.03,4);ring(c,k+d*.060,d,.063,.011,.002,n=24);[knob(c,c.skin([k+d*y+V(g*.07,0,.02)])[0],.007) for y in(.02,-.01,-.04)]
        t=(J['toe1-1.'+q]*.6+J['toe5-1.'+q]*.4)-a;t=V(t[0],0,t[2]);t/=np.linalg.norm(t);x=np.cross(V(0,1,0),t);y=a[1]-.072;o=V(a[0],y+.098,a[2])+t*.080;c.sheet(np.array([[o+x*u*.030+t*(v-.5)*.05+V(0,.012*(1-u*u)-.018*v,0) for v in(0,.5,1)] for u in(-1,-.5,0,.5,1)]),.007,.001);R=[o+x*u*.022+t*v*.018+V(0,.016-.004*abs(u),0) for u,v in((-1,-1),(1,-1),(1,1),(-1,1),(-1,-1))];[c.tube([R[i],R[i+1]],.004,.001,1) for i in range(4)]
    c.folds([(J['upperleg01.'+q]+V(-.03*g,-.10,.09),.12,(.6*g,-1,.1),.010) for q,g in(('L',1),('R',-1))]+[(J['lowerleg01.'+q]+V(0,dy,.05),.08,(1,.4*g,.2),.006) for q,g in(('L',1),('R',-1)) for dy in(.03,.09)]+[(J['foot.'+q]+V(0,.10,0),.06,(1,.3*g,.2),.004) for q,g in(('L',1),('R',-1))],.018)
    # long waistcoat over the paunch
    _,R,Y,A=coat(c,m,hem=.895,top=1.43,belt=1.10,ease=.020,flare=.012,nf=4,amp=.004,op=(.004,.004,.22),t=.009,seed=3,pinch=0.);on=onhull(R,Y,A)
    c.tube([on(.0,y,.004) for y in np.linspace(.96,1.36,12)],.0045,.001,2)
    for y in np.linspace(.965,1.35,10):knob(c,on(-.045,y,.012),.0095)
    for g in(-1,1):U=np.array([[on(g*(.42+.42*u),.985+.030*v-.010*math.sin(u*3.14)*(1-v),.013) for v in np.linspace(0,1,6)] for u in np.linspace(0,1,12)]);c.sheet(U,.007,.001)
    c.folds([(T(g*.06,1.13,.16),.09,(g,-.25,0),.005) for g in(-1,1)]+[(T(0,1.24,.15),.08,(1,.1,0),.004)],.016)
    # open-skirted coat
    _,R,Y,A=coat(c,m,hem=.560,top=1.435,belt=1.10,ease=.034,flare=.030,nf=6,amp=.018,op=(.42,.72,1.20),t=.011,seed=8,pinch=.006);on=onhull(R,Y,A)
    op=lambda y:float(np.interp(y,[.56,1.10,1.435],[1.20,.72,.42]))
    for g in(-1,1):
        E=lambda y,da,o:on(g*(op(y)+da),y,o)
        c.sheet(np.array([[E(y,da,.012+.006*math.sin(da*14)) for da in np.linspace(-.01,.17,7)] for y in np.linspace(.60,1.40,40)]),.008,.002)
        for y in np.linspace(.70,1.36,11):knob(c,E(y,.075,.026),.0105)
        c.sheet(np.array([[on(g*(1.22+.56*u),.875+.060*v-.014*abs(math.sin(u*9.4))*(1-v),.020) for v in np.linspace(0,1,6)] for u in np.linspace(0,1,22)]),.009,.0015);[knob(c,on(g*(1.31+.19*i),.862,.018),.009) for i in range(3)]
        c.sheet(np.array([[T(g*(.072+.052*v)*math.sin(a)/math.sin(1.57),1.478-.030*v+.012*(1-math.cos(a)),-.012+(.078+.04*v)*math.cos(a)) for v in np.linspace(0,1,6)] for a in np.linspace(.75,3.14,18)]),.009,.003)
    c.folds(sleeve_folds(m,'L',.011)+sleeve_folds(m,'R',.011)+[(T(g*.12,1.28,-.12),.13,(g*.7,-.8,0),.007) for g in(-1,1)],.019)
    for q in'LR':    # deep turned-back cuffs, buttons and ruffles
        e=J['lowerarm01.'+q];w=J['wrist.'+q];d=w-e;c.tube([e+d*.50,e+d*.90],[.066,.070],.002,2,flat=.94,axis=m.G['wrist.'+q]@V(0,0,1));ring(c,e+d*.50,d,.065,.005,.002,n=24);[knob(c,c.skin([e+d*.60+m.G['wrist.'+q]@V(.07*math.sin(a),0,.07*math.cos(a))])[0],.008) for a in(-.5,0,.5)];frill(c,e+d*.86,d,.040,.055)
    c.crisp(1.2,.014,.005)
    N=lambda *p:m.at('neck01',p);[c.tube([N(math.sin(a)*(.058+.002*j),1.462+.016*j-.018*math.cos(a),.012+.064*math.cos(a)) for a in np.linspace(0,TAU,33)],.0125,.002,1) for j in range(3)]
    for g in(-1,1):c.sheet(np.array([[N(0,1.445,.088)*(1-v)+T(g*(.028+.012*v),1.335,.17)*v+V(g*u*(.012+.016*v),0,.012+.004*math.sin(u*9)) for v in np.linspace(0,1,9)] for u in np.linspace(-1,1,7)]),.007,.002)
    hands(c,m,(7,1,2));face(c,m,1.1);H=lambda *p:m.at('head',p);mo=V(*m.j['mouth']);c.cut('ell',mo+m.G['head']@V(0,-.006,.012),(.015,.007,.014),.002)
    wig(c,m,[((0,1.715,.022),(.096,.090,.112)),((.090,1.660,.020),(.040,.070,.058)),((-.090,1.660,.020),(.040,.070,.058)),((.078,1.590,-.010),(.036,.052,.050)),((-.078,1.590,-.010),(.036,.052,.050)),((0,1.600,-.060),(.088,.086,.052)),((0,1.765,.062),(.066,.034,.050))],240)
    hf=(m.L==1)&(np.abs((m.I-H(0,1.64,.15).astype(np.float32))@m.G['head'].astype(np.float32)[:,0])<.056);hf&=((m.I-H(0,1.60,.10).astype(np.float32))@m.G['head'].astype(np.float32)[:,1]<.085)&((m.I-H(0,1.60,.07).astype(np.float32))@m.G['head'].astype(np.float32)[:,2]>0);c.F=np.where(gaussian_filter(hf.astype(np.float32),1.)>.5,m.body,c.F).astype(np.float32);face(c,m,1.)
    # the open book on his left hand, its covers to the world
    pm=(J['finger2-1.L']+J['finger5-1.L'])/2;w=J['wrist.L'];u=V(-.10,.55,.83);u/=np.linalg.norm(u);x=V(-.97,-.14,-.05);x-=u*(x@u);x/=np.linalg.norm(x);nn=np.cross(x,u);nn*=-1 if nn[1]<0 else 1;o=pm+nn*.040+u*.02
    for g in(-1,1):
        a=.30;e=x*g*math.cos(a)+nn*math.sin(a)
        c.sheet(np.array([[o+e*s*.165+u*v*.120 for v in np.linspace(-1,1,9)] for s in np.linspace(0,1,9)]),.0065,.001);nq=np.cross(u,e)*g;nq*=np.sign(nq@nn);c.sheet(np.array([[o+e*(.004+s*.150)+nq*(.010+.018*math.sin(min(1,s*1.6)*1.57)*(1-.45*s))+u*v*.110 for v in np.linspace(-1,1,9)] for s in np.linspace(0,1,12)]),.014,.002)
        for s in(-.5,-.25,0,.25,.5) if g>0 else():c.tube([o-nn*.006+u*s*.2-x*.012,o-nn*.010+u*s*.2,o-nn*.006+u*s*.2+x*.012],.0045,.001,2)
    # books and an inkwell behind his feet
    for i,(y,yw,w_,d_) in enumerate(((.030,12,.16,.11),(.088,-9,.15,.105),(.140,20,.135,.095))):
        o=V(.10,y,-.22);Rm=rot(yw,0,0);c.frame(o,Rm);hh=.026 if i<2 else .022;c.ell((0,0,0),(w_-.008,hh-.005,d_-.006),.001,box=.002);[c.ell((0,g*hh,0),(w_,.005,d_),.001,box=.002) for g in(-1,1)];c.ell((-w_+.004,0,0),(.007,hh,d_),.001,box=.004);[c.tube([(-w_-.004,-hh,z),(-w_-.004,hh,z)],.005,.001,1) for z in(-.06,0,.06)];c.frame()
    c.tube([(-.18,0,-.24),(-.18,.050,-.24),(-.18,.060,-.24)],[.045,.040,.018],.004,3);c.wire([(-.18,.05,-.24),(-.20,.16,-.25),(-.25,.26,-.27)],[.004,.010,.003],6,4,flat=2.)
    c.floor(0);hc=m.at('head',(0,1.64,.07));solid(c);return c.mesh(tris,.12,focus=[(tuple(map(float,hc)),.19,1.7)])
def gladstone(cell=.0058,tris=18500):
    """the old statesman in the Chancellor's robe, which hangs from the shoulders to the ground and lies behind him on the plinth"""
    c=Clay((-.56,-.02,-.56),(.56,1.86,.50),cell,.03)
    P={'thigh.L':(.06,-1,.02),'shin.L':(.03,-1,-.03),'thigh.R':(-.08,-1,.12),'shin.R':(-.05,-1,-.02),'foot.L':(.30,-.28,1),'foot.R':(-.30,-.28,1),'spine':(0,1,0),'neck':(4,2,0),'head':(14,3,0),
       'arm.R':(-.25,-.95,.06),'fore.R':(.72,-.06,.66),'hand.R':(.92,-.06,.30,-60),'arm.L':(.25,-.95,.06),'fore.L':(-.68,-.16,.72),'hand.L':(-.90,-.22,.36,70),'curl.R':(24,40,44,46,48),'curl.L':(18,34,38,40,42)}
    m=refit(Man(c,P,sex='male',age='old',muscle='averagemuscle',more={'head-age-incr':.9,'cheek-volume-decr':.4,**SL}));J=m.j;T=lambda x,y,z:m.trunk([[x,y,z]])[0]
    dressed(m,coat=.014,sleeve=.020,breech=.020,boot=.016,shoe=.004,gap=None);sleeves(c,m,.022);walkshoes(c,m);legs(c,m,(.096,.090,.082,.084),.004)
    # the gown beneath, drawn across the front from the left hip
    c.F=np.minimum(c.F,1e3);gown(c,m,.16,T(0,1.10,0)[1],.020,.10,(.004,.020),7,5,(0,.05),cling=([0,60,120,240,300,360],[.7,.8,1,1,.8,.7]),top=T(0,1.36,0)[1],t=.011,blouse=.35)
    for k,(h0,h1,z0) in enumerate(((1.02,.22,.0),(.98,.40,.006),(.95,.58,.004),(.90,.10,.0))):
        q=[c.skin([V(.20-.02*k,h0,.16)])[0],c.skin([V(.10,h0*.62+h1*.38,.24)])[0],c.skin([V(-.04,h0*.3+h1*.7,.27)])[0],c.skin([V(-.18,h1,.20)])[0]];c.tube([p+V(0,0,.008+z0) for p in q],[.010,.024,.022,.010],.018,8)
    pleat(c,lambda p:np.stack([-.75+0*p[:,0],-np.ones(len(p)),.1+0*p[:,0]],1),lambda p:np.clip((1.02-p[:,1])*8,0,1)*np.clip((p[:,1]-.16)*20,0,1)*np.clip((p[:,2]-.06)*10,0,1)*np.clip((.26-np.abs(p[:,0]))*12,0,1),.020,.085,.50,5,.22,1.,.5)
    c.folds(sleeve_folds(m,'L',.009)+sleeve_folds(m,'R',.009),.018)
    # the robe: open down the front, its edges banded with gold lace
    op0,op1,op2=.44,.62,.80
    P_,R,Y,A=coat(c,m,hem=.0,top=1.445,belt=1.12,ease=.026,flare=.085,nf=7,amp=.026,op=(op0,op1,op2),t=.013,seed=5,pinch=0.);on=onhull(R,Y,A);op=lambda y:float(np.interp(y,[0,1.12,1.445],[op2,op1,op0]))
    pleat(c,lambda p:np.stack([p[:,0]*.15,-np.ones(len(p)),p[:,2]*.12],1),lambda p:np.clip((1.30-p[:,1])*4,0,1)*np.clip((.10-p[:,2])*10,0,1),.020,.095,.9,7,.22,1.,.3)
    for g in(-1,1):
        Z=lambda y,da,o:on(g*(op(y)+da),y,o)
        c.sheet(np.array([[Z(y,da,.014) for da in np.linspace(-.03,.25,8)] for y in np.linspace(.02,1.43,60)]),.009,.002)
        for da in(-.01,.05,.20):c.tube([Z(y,da,.024) for y in np.linspace(.03,1.42,50)],.0045,.001,1)
        for i,y in enumerate(np.linspace(.07,1.38,27)):c.ell(Z(y,.125,.024),(.020,.017,.006),.001);c.tube([Z(y-.022,.075,.024),Z(y,.125,.029),Z(y-.022,.175,.024)],.004,.001,2)
        # wide collar that turns back over the shoulders in a square flap
        q='L' if g>0 else'R';h=J['upperarm01.'+q]
        rows=[[T(g*.050,1.480,-.070),T(g*.066,1.480,.01),T(g*.060,1.455,.075),T(g*.046,1.38,.135)],[T(g*.110,1.475,-.095),T(g*.135,1.482,.0),T(g*.125,1.445,.085),T(g*.110,1.31,.165)],[T(g*.170,1.455,-.105),h+V(g*.010,.074,.0),h+V(g*.004,.045,.078),T(g*.170,1.235,.170)],[T(g*.205,1.385,-.110),h+V(g*.062,.026,-.005),h+V(g*.060,-.030,.072),T(g*.205,1.185,.150)],[T(g*.215,1.27,-.110),h+V(g*.080,-.095,-.01),h+V(g*.076,-.140,.066),T(g*.220,1.120,.130)]]
        cloth(c,rows,.011,2.6,.011,.006,5+g,(.35,1.));e=np.array(rows[-1]);c.tube(c.skin(spline(e,6)),.008,.002,2);c.tube(c.skin(spline(e+V(-g*.012,.035,0),6)),.004,.001,2);c.tube(c.skin(spline(np.array([q_[-1] for q_ in rows]),6)),.007,.002,2)
        # the hanging sleeve, laced, open at the elbow and falling to the knee
        e=J['lowerarm01.'+q];A0=[[e+V(-g*.10,.22,-.040),e+V(-g*.07,.24,.0),e+V(-g*.09,.20,.045)],[e+V(-g*.01,.14,-.065),e+V(g*.034,.14,.0),e+V(g*.006,.13,.066)],[e+V(g*.015,.0,-.085),e+V(g*.060,.0,.0),e+V(g*.030,-.02,.080)],[e+V(g*.010,-.12,-.095),e+V(g*.060,-.13,.0),e+V(g*.015,-.15,.060)],[e+V(g*.000,-.25,-.100),e+V(g*.050,-.27,-.01),e+V(g*.005,-.28,.045)]];cloth(c,A0,.014,1.6,.012,.010,8+g,(.2,1.))
        for y in(-.20,-.225,-.25):c.tube(c.skin([e+V(g*.02,y,-.09),e+V(g*.08,y,-.005),e+V(g*.02,y,.055)]),.006,.001,5)
        for k in range(3):c.tube(c.skin([e+V(g*.05,-.02-.075*k,-.05),e+V(g*.09,-.05-.075*k,.0),e+V(g*.05,-.02-.075*k,.05)]),.007,.002,5)
    Bk=[[T(-.10,1.478,-.085),T(0,1.482,-.090),T(.10,1.478,-.085)],[T(-.20,1.40,-.135),T(0,1.40,-.150),T(.20,1.40,-.135)],[T(-.215,1.30,-.150),T(0,1.30,-.172),T(.215,1.30,-.150)],[T(-.215,1.20,-.150),T(0,1.195,-.176),T(.215,1.20,-.150)]];cloth(c,Bk,.012,3.,.008,.008,9,(.2,1.));c.tube(c.skin(spline(np.array(Bk[-1]),8)),.008,.002,2);c.tube(c.skin(spline(np.array(Bk[-1])+V(0,.035,0),8)),.004,.001,2)
    # train over the back of the plinth
    A0=[[on(a,.40,-.036) for a in np.linspace(1.9,TAU-1.9,7)],[on(a,.12,.020) for a in np.linspace(1.85,TAU-1.85,7)],[on(a,.030,.090) for a in np.linspace(1.9,TAU-1.9,7)],[on(a,.018,.160+.03*math.cos(a*3)) for a in np.linspace(2.0,TAU-2.0,7)]];cloth(c,A0,.016,4.5,.022,.02,4,(.5,1.))
    c.crisp(1.1,.016,.006)
    N=lambda *p:m.at('neck01',p);c.tube([N(math.sin(a)*.060,1.470-.016*math.cos(a),.012+.064*math.cos(a)) for a in np.linspace(0,TAU,33)],.014,.003,1)
    for g in(-1,1):c.sheet(np.array([[N(g*(.012+.052*u),1.482+.026*v*(1-.3*u)-.01*u,.088-.035*u*u+.004*v) for u in np.linspace(0,1,7)] for v in np.linspace(0,1,5)]),.006,.002);k=N(0,1.455,.096);c.tube([k,k+V(g*.030,.010,.006),k+V(g*.052,-.006,-.004)],[.008,.014,.010],.003,3)
    hands(c,m,(7,1,2));gaunt(c,m);face(c,m,1.2);H=lambda *p:m.at('head',p)
    # paper held under the crossed hands
    w=(J['finger3-1.R']+J['finger3-1.L'])/2;c.frame(w+V(.0,.045,-.004),rot(-8,18,14));c.ell((0,0,0),(.100,.062,.011),.001,box=.003);c.ell((0,0,0),(.096,.066,.006),.001,box=.002);c.frame()
    # what hair he has: a fringe over the ears and nape, whiskers down to the jaw
    wig(c,m,[((g*.072,1.668,.004),(.024,.044,.058)) for g in(-1,1)]+[((g*.062,1.618,-.020),(.034,.040,.046)) for g in(-1,1)]+[((0,1.625,-.062),(.066,.058,.028))]+[((g*.066,1.590,.060),(.013,.050,.026)) for g in(-1,1)],120,.0125,.0066,6,(.050,1.70,.09),1.53)
    c.floor(0);hc=m.at('head',(0,1.64,.07));solid(c);return c.mesh(tris,.16,focus=[(tuple(map(float,hc)),.17,1.8)])
FIG={'johnson':johnson,'glad':gladstone,'dowding':lambda:marshal('dowding'),'harris':lambda:marshal('harris')}
if __name__=='__main__':
    for k in sys.argv[2:]:save(k,FIG[k](),sys.argv[1],.014)
