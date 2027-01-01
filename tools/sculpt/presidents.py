"""Three presidents in Grosvenor Square: Roosevelt in his boat cloak with a stick (Reid Dick, 1948), Eisenhower in battledress jacket and cap, hands on hips (Dean, 1989), Reagan in a lounge suit (Fagan, 2011).
Man-sized, feet at y 0, facing +z; poses and clothes from photographs 35, 25 and 28. python presidents.py <outdir> fdr|ike|reagan"""
from gunners import *
import inspect
# the same hung garment, but tailored: no gathers at the waist and a thin plain hem
exec(inspect.getsource(hull).replace('def hull(','def coat(').replace('.006*np.exp(-b*4)','gath*np.exp(-b*4)').replace('.006*np.sin(np.pi','gath*np.sin(np.pi').replace('T[:,0]*=1.6','T[:,0]*=1.05').replace('pinch=.012,','pinch=.012,gath=.001,'))
def legs(c,m,brk=.012):
    """lounge trousers: a straight pipe from knee to shoe with a pressed edge, breaking over the instep"""
    trousers(c,m,.026,.05,.002)
    for q,g in(('L',1),('R',-1)):
        h=m.j['upperleg01.'+q];k=m.j['lowerleg01.'+q];a=m.j['foot.'+q];t=m.j['toe1-1.'+q]-a;t=V(t[0],0,t[2]);t/=np.linalg.norm(t);e=a+V(0,-.035,.0)+t*.012
        c.tube([h*.55+k*.45+V(0,0,.008),k+V(0,.05,.014),k+(a-k)*.40+V(0,0,-.004),k+(a-k)*.78+V(0,0,.002),e+V(0,.03,0)],[.098,.090,.082,.078,.080],.03,5)
        c.cut('tube',[e+V(0,-.02,0)-t*.01,e+V(0,-.06,0)-t*.01],[.060,.062],.004,2);c.tube([e+V(0,.035,0)+t*.03,e+V(0,-.03,0)+t*.065],[.050,.046],.020,3)
        c.folds([(a+V(0,.07,0)+t*.04,.075,(1,.35*g,.2),.010),(a+V(0,.16,0)+t*.03,.07,(1,-.3*g,.2),.006),(k+V(0,.0,.06),.11,(1,.5*g,.1),.005),(h*.7+k*.3+V(-.03*g,0,.08),.12,(.5*g,-1,.1),.004)],.024)
        c.score([h*.7+k*.3+V(0,0,.16),k+V(0,0,.13),k+(a-k)*.5+V(0,0,.12),e+V(0,.07,0)+t*.10],.010,.005,.003,ridge=True)
def front(c,m,hem,low,lap=.075,tie=True,dbl=False,pocket=True,collar_=True):
    """shirt, tie and turned lapels; low = height of the top button"""
    T=lambda x,y,z=.22:m.trunk([[x,y,z]])[0];sk=lambda P:c.skin(np.array(P));H=lambda *p:m.at('neck01',p)
    if tie:
        K=sk([T(0,1.445,.13)])[0];P=sk([T(0,1.44,.13),T(0,1.37,.16),T(0,1.28,.19),T(0,low+.01,.2)]);c.tube(P+V(0,0,.006),[.016,.022,.030,.034],.003,4,flat=.35,axis=(0,0,1));c.ell(K+V(0,.004,.010),(.019,.017,.013),.004)
    for g in(-1,1):   # shirt collar
        c.sheet(np.array([[H(g*(.012+.050*u),1.492+.012*u-.036*v*(1-.35*u),.066-.060*u*u+.020*v) for v in np.linspace(0,1,5)] for u in np.linspace(0,1,10)]),.007,.003)
        # lapel: collar fall, notch, and the blade down to the button
        A=[(.066,1.480,-.01),(.073,1.455,.06),(.066,1.410,.11),(.050,1.335,.16),(.026,1.24,.19),(.006,low,.2)];w=[.030,.045,.058,lap,.062,.006];G=[]
        for (x,y,z),b in zip(A,w):a=sk([T(g*x,y,z)])[0];o=sk([T(g*(x+b),y+.012,z-.02)])[0];G.append([a+(o-a)*v+V(0,0,.007*math.sin(v*3.1)+.006) for v in np.linspace(0,1,6)])
        G=np.array(G);G=np.stack([spline(G[:,j],6) for j in range(6)],1);c.sheet(G,.0105,.002);n=G[int(len(G)*.42)];c.cut('tube',[n[-1]+V(g*.012,.006,.01),n[3]+V(0,.0,.014)],[.0055,.002],.001,2)
    # front edge and buttons
    E=sk([T(.014,low,.2),T(.016,(low+hem)/2+.05,.2),T(.030,hem+.05,.2)]);c.tube(E+V(0,0,.001),.006,.002,5)
    for i in range(2):
        for x in((-.055,.075) if dbl else (.0,)):q=sk([T(x,low-.005-.11*i,.22)])[0];c.ell(q+V(0,0,.004),(.011,.011,.006),.001)
    if pocket:
        q=sk([T(.118,1.285,.19),T(.172,1.295,.16)]);c.tube(q,.0075,.002,2,flat=.6,axis=(0,0,1));[c.ell(q[0]*(1-u)+q[1]*u+V(0,.012,.0),(.012,.014,.006),.004,(0,0,20*(i-1))) for i,u in enumerate((.25,.5,.75))]
        for g in(-1,1):c.tube(sk([T(g*.085,.965,.2),T(g*.165,.950,.15)]),.0065,.002,3,flat=.6,axis=(0,0,1))
def cuffs(c,m,turn=True):
    for q in'LR':
        e=m.j['lowerarm01.'+q];w=m.j['wrist.'+q];d=w-e;ax=m.G['wrist.'+q]@V(0,0,1);c.tube([e+d*.62,e+d*.80,e+d*.955],[.050,.047,.046],.01,3,flat=.88,axis=ax);ring(c,e+d*.955,d/np.linalg.norm(d),.0455,.004,.002,.9) if 0 else None
        c.tube([e+d*.95,e+d*.995],[.037,.037],.001,2,flat=.88,axis=ax)
def groom(c,m,seed,part=1,quiff=0.,L=.05,n=230):
    """hair combed back from a side parting"""
    g=np.random.default_rng(seed);S=m.G['head'];H=lambda p:m.at('head',p);F=m.F
    I=m.I;K=S.T@np.stack([(I[...,i]-m.j['head'][i]) for i in range(3)]).reshape(3,-1);K=(K+m.J[m.b['head']['head']][:,None]).reshape(3,*I.shape[:3]);x,y,z=K
    hairy=np.minimum(np.where(z>.055,(y-1.700)/.02,np.where(z>.02,(y-1.655)/.02,(y-1.575)/.02)),1.).clip(0,1)*(y>1.55);thick=.012+quiff*np.exp(-((z-.095)/.045)**2)*np.clip((y-1.71)/.03,0,1)*(1.15-.5*np.abs(x)/.06)
    w=gaussian_filter((hairy*thick).astype(np.float32),1.6);c.F=np.where(np.isin(m.L,[1,2])&(w>.002)|(w>.004)&(y>1.6),np.minimum(c.F,m.body-w),c.F).astype(np.float32)
    F=c.F.copy();i=0
    while i<n:
        u=g.normal(size=3);u/=np.linalg.norm(u);p=V(u[0]*.080,1.672+u[1]*.100,.050+u[2]*.105)
        if u[1]<-.72 or(p[2]>.092 and p[1]<1.706)or(p[2]>.052 and p[1]<1.668)or(p[1]<1.585 and p[2]>-.01):continue
        i+=1;w=V(-.5*part*(1 if p[0]*part<.03 else -1.4),.10,-1.) if p[1]>1.70 else V(0,-.55,-1.);w=w+g.normal(size=3)*.13;q=H(p);P=[]
        for j in range(6):n_=c.grad(F,q,.004);q=q-n_*(c.at(F,q)-.003);P.append(q+n_*.003*math.sin(j/5*3.14));d=S@w;d=d-n_*(d@n_);d/=np.linalg.norm(d)+1e-9;q=q+d*L/5
        c.tube(P,np.array([.004,.0085,.0095,.008,.005,.001]),.0015,3,gn=4,gd=.36,gp=g.random()*6,flat=.7,axis=S@V(0,.7,.3))
def lines(c,m,d=.0030,smile=0.):
    """the furrows of a man past sixty"""
    H=lambda *p:m.at('head',p)
    for g in(-1,1):c.score([H(g*.020,1.600,.15),H(g*.034,1.583,.145),H(g*.040,1.562+smile,.135)],.006,d,.003);c.score([H(g*.018,1.640,.15),H(g*.032,1.632,.14),H(g*.046,1.640,.125)],.005,d*.7,.002)
    for y in(1.690,1.702,1.714):c.score([H(-.038,y,.15),H(0,y+.003,.16),H(.038,y,.15)],.004,d*.5,.002)
def boatcloak(c,m,hem=.40):
    """a heavy cloak closed over the right arm and thrown open on the left"""
    nu,nv=201,60;P=np.zeros((nu,nv,3));aL,aR=.72,2*math.pi-.30
    for i in range(nu):
        u=i/(nu-1);a=aL+(aR-aL)*u;sa,ca=math.sin(a),math.cos(a);n0=m.trunk([[sa*.080,1.468+.010*max(0,-ca),.004+ca*.078]])[0];sh=m.trunk([[sa*.252,1.390+.025*max(0,-ca),-.008+ca*(.155 if ca<0 else .150)]])[0];lo=hem-.05*math.exp(-((u-.5)/.3)**2)+.05*math.exp(-(u/.12)**2)
        for j in range(nv):
            q=j/(nv-1)
            if q<.16:w=q/.16;w=w*w*(3-2*w)*.6+w*.4;p=n0*(1-w)+sh*w+V(0,.024*math.sin(w*3.14),0)
            else:
                w=(q-.16)/.84;f=1+.40*w**.45;g=(.25+.9*w**.7)*.024;k=g*(math.sin(6.3*a+.9*w)+.55*math.sin(11.7*a+2-1.1*w));z0=-.004+.015*w;p=V((sh[0])*f+sa*k,sh[1]*(1-w)+lo*w,z0+(sh[2]-z0)*(f+.18*w)+ca*k)
            P[i,j]=p
    Q=P.reshape(-1,3);T=c.F
    for _ in range(4):d=c.at(T,Q);n=c.grad(T,Q,c.c*2);n[:,1]*=.2;Q=Q+n*np.clip(.024-d,0,.08)[:,None]
    P=Q.reshape(P.shape)
    for _ in range(3):P[:,1:-1]=.25*P[:,:-2]+.5*P[:,1:-1]+.25*P[:,2:];P[1:-1]=.25*P[:-2]+.5*P[1:-1]+.25*P[2:]
    t=np.full((nu,nv),.013);t[[0,1,-2,-1]]*=1.5;t[:,-1]*=1.4;c.sheet(P,t,.006);return P
def fdr():
    c=Clay((-.54,-.10,-.46),(.54,1.90,.44),.0052,.03);P={'thigh.R':(-.02,-1,.02),'shin.R':(-.02,-1,-.04),'foot.R':(-.40,-.28,1),'thigh.L':(.03,-1,.06),'shin.L':(.02,-1,-.05),'foot.L':(.42,-.28,1),'spine':(0,0,0),'neck':(0,2,0),'head':(0,4,0),
      'arm.R':(-.16,-.98,.02),'fore.R':(.16,-.95,.22),'hand.R':(0,-.8,.5,0),'arm.L':(.24,-.95,.14),'fore.L':(-.46,.74,.48),'hand.L':(-.70,.60,.25,-60),'curl.L':(35,60,70,72,74),'curl.R':(40,60,70,70,70)}
    m=Man(c,P,sex='male',age='old',muscle='averagemuscle',more={'head-age-incr':.25});J=m.j;T=lambda x,y,z:m.trunk([[x,y,z]])[0]
    dressed(m,coat=.020,sleeve=.026,breech=.018,boot=.012,shoe=.010,gap=None);shoes(c,m);heavy(c,m,.030,.026);legs(c,m);c.F=np.minimum(c.F,np.where((m.I[...,1]>1.2)&(m.I[...,1]<1.5),m.body-.010,1e3)).astype(np.float32)
    coat(c,m,hem=.800,top=1.43,belt=1.06,ease=.018,flare=.030,nf=4,amp=.006,op=(.34,.02,.06),t=.012,seed=3,pinch=.004);front(c,m,.80,1.17,dbl=True);cuffs(c,m)
    c.folds(sleeve_folds(m,'L',.009)+[(T(g*.12,1.12,.12),.10,(g,-.5,.2),.006) for g in(-1,1)],.018);hands(c,m,(7,))
    boatcloak(c,m)
    # deep collar of the cloak, turned down over the shoulders; the edge she left hand gathers
    c.sheet(np.array([[T(math.sin(a)*(.082+.075*v),1.500-.030*v-.050*v*v-.05*max(0,math.cos(a))*(1+v),.0+math.cos(a)*(.080+.060*v)) for v in np.linspace(0,1,8)] for a in np.linspace(.60,5.90,60)]),.014,.008)
    w=J['wrist.L'];f=J['finger3-1.L'];c.tube([f+V(-.005,.09,-.02),f+V(.0,.02,.0),f+V(.02,-.10,-.01),f+V(.07,-.24,-.03)],[.020,.022,.026,.030],.015,4,flat=.7);hands(c,m,(7,))
    c.folds([(V(-.26,.95,.12),.20,(.05,-1,.05),.014),(V(.27,.90,.10),.20,(-.05,-1,.05),.014),(V(0,.9,-.2),.25,(.05,-1,0),.012)],.026)
    c.crisp(1.1,.013,.005);hands(c,m,(1,2));groom(c,m,5,-1,-.004,.05,200);lines(c,m,.0036)
    s=V(-.235,-.015,.285);h=V(-.20,.60,.22);c.wire([h,s],[.013,.0105],3,7)
    c.ell((0,-.045,0),(.44,.045,.36),.006,box=.010);c.ell((0,-.012,0),(.40,.012,.32),.004,box=.006);hc=m.at('head',(0,1.62,.09));return c.mesh(17500,.14,focus=[(tuple(hc),.16,1.7)])
def ike():
    c=Clay((-.60,-.10,-.30),(.60,1.93,.40),.0054,.03);P={'thigh.R':(-.02,-1,.03),'shin.R':(-.04,-1,-.05),'foot.R':(-.35,-.28,1),'thigh.L':(.02,-1,.03),'shin.L':(.04,-1,-.05),'foot.L':(.35,-.28,1),'spine':(-2,0,0),'neck':(0,0,0),'head':(2,2,0),
      'arm.R':(-.72,-.68,-.10),'fore.R':(.64,-.70,.34),'hand.R':(.70,-.62,.30,40),'arm.L':(.72,-.68,-.10),'fore.L':(-.64,-.70,.34),'hand.L':(-.70,-.62,.30,40),'curl.L':(20,35,45,50,55),'curl.R':(20,35,45,50,55)}
    m=Man(c,P,sex='male',age='old',muscle='averagemuscle',more={'head-age-incr':.1});J=m.j;T=lambda x,y,z:m.trunk([[x,y,z]])[0];sk=lambda P:c.skin(np.array(P))
    dressed(m,coat=.020,sleeve=.030,breech=.020,boot=.012,shoe=.010,gap=None);shoes(c,m);heavy(c,m,.032,.026);legs(c,m);c.F=np.minimum(c.F,np.where((m.I[...,1]>1.2)&(m.I[...,1]<1.5),m.body-.010,1e3)).astype(np.float32)
    coat(c,m,gath=.006,hem=1.005,top=1.43,belt=1.045,ease=.024,flare=.0,nf=9,amp=.004,op=(.24,.01,.01),t=.014,seed=3,pinch=.012);front(c,m,1.03,1.235,.060,pocket=False)
    c.ell((0,.90,-.015),(.165,.14,.118),.05);W=[T(.19*math.sin(a),1.020,.018+.150*math.cos(a)) for a in np.linspace(0,6.283,29)];c.tube(sk(W),.026,.004,2,flat=.35,axis=(0,0,1))
    for g in(-1,1):
        q=sk([T(g*.110,1.275,.20)])[0];n=c.grad(c.F,q,.02);yw=math.degrees(math.atan2(n[0],n[2]));box(c,q+V(0,-.035,0)-n*.009,(.056,.062,.011),yw,-6,0,.008,.003);box(c,q+V(0,.012,0)-n*.003,(.059,.018,.010),yw,-6,0,.005,.002);[c.ell(q+V(g*x,-.014,0)-n*.002,(.022,.016,.008),.003,(yw,0,0)) for x in(-.034,0,.034)]
        c.tube(sk([T(g*.075,1.487,.0),T(g*.185,1.455,.0)]),.020,.003,3,flat=.4,axis=(0,1,0));[c.ell(sk([T(g*x,1.48,.0)])[0]+V(0,.006,0),(.007,.004,.007),.001) for x in(.11,.13,.15,.17)]
    for i in range(3):box(c,sk([T(.082+.030*i,1.318,.2)])[0],(.014,.007,.006),20,0,0,.002,.001)
    c.folds(sleeve_folds(m,'L',.012)+sleeve_folds(m,'R',.012)+[(T(g*.12,1.10,.12),.10,(g*.5,-1,.1),.010) for g in(-1,1)]+[(T(g*.04,1.09,.16),.08,(.2*g,-1,.1),.008) for g in(-1,1)],.019);cuffs(c,m);c.crisp(1.1,.013,.005);hands(c,m,(1,2,7));groom(c,m,5,1,-.012,.04,120);lines(c,m,.0028)
    # peaked service cap: band, wide crown stretched up at the front, badge, peak
    H=lambda *p:m.at('head',p);G=m.G['head'];n=61;A=np.linspace(0,6.283,n);prof=[(.082,1.690,.106),(.084,1.700,.108),(.084,1.726,.108),(.098,1.738,.122),(.120,1.752,.146),(.117,1.762,.142),(.075,1.770,.094),(0,1.773,0)]
    c.sheet(np.array([[H(x*math.sin(a),y+.026*math.cos(a)*(x/.1)+.006,.040+z*math.cos(a)) for x,y,z in prof] for a in A]),.011,.004);c.ell(H(0,1.745,.040),(.086,.048,.108),.012)
    c.sheet(np.array([[H((.084+.012*v)*math.sin(a),1.716-.036*v-.016*v*abs(math.sin(a)),.040+(.110+.058*v)*math.cos(a)) for v in np.linspace(0,1,7)] for a in np.linspace(-1.12,1.12,23)]),.007,.003);c.tube([H(.090*math.sin(a),1.724+.004*math.cos(a),.042+.117*math.cos(a)) for a in np.linspace(-1.3,1.3,15)],.006,.002,2)
    q=H(0,1.752,.158);c.ell(q,(.020,.022,.008),.003);[c.tube([q,q+G@V(g*.030,.012,-.006)],[.009,.003],.002,2,flat=.6) for g in(-1,1)]
    c.ell((0,-.045,0),(.50,.045,.28),.006,box=.008);hc=m.at('head',(0,1.62,.09));return c.mesh(17500,.14,focus=[(tuple(hc),.16,1.7)])
def reagan():
    c=Clay((-.50,-.10,-.30),(.50,1.90,.40),.0052,.03);P={'thigh.R':(.035,-1,.02),'shin.R':(.01,-1,-.04),'foot.R':(-.30,-.28,1),'thigh.L':(-.03,-1,.02),'shin.L':(.0,-1,-.04),'foot.L':(.34,-.28,1),'spine':(-1,0,0),'neck':(0,0,0),'head':(0,5,0),
      'arm.R':(-.27,-.97,-.02),'fore.R':(-.04,-.97,.20),'hand.R':(.02,-.97,.20,0),'arm.L':(.27,-.97,-.02),'fore.L':(.04,-.97,.20),'hand.L':(-.02,-.97,.20,0),'curl.L':(25,45,55,58,60),'curl.R':(25,45,55,58,60)}
    m=Man(c,P,sex='male',age='old',muscle='averagemuscle',more={'head-age-incr':.15,'measure-shoulder-dist-incr':.1});J=m.j;T=lambda x,y,z:m.trunk([[x,y,z]])[0]
    dressed(m,coat=.018,sleeve=.024,breech=.016,boot=.012,shoe=.010,gap=None);shoes(c,m);heavy(c,m,.020,.020);legs(c,m);c.F=np.minimum(c.F,np.where((m.I[...,1]>1.1)&(m.I[...,1]<1.5),m.body-.010,1e3)).astype(np.float32)
    coat(c,m,hem=.800,top=1.43,belt=1.06,ease=.020,flare=.022,nf=3,amp=.003,op=(.40,.02,.30),t=.012,seed=3,pinch=.005);front(c,m,.86,1.095,.082)
    c.folds(sleeve_folds(m,'L',.0042)+sleeve_folds(m,'R',.0042)+[(T(g*.10,1.10,.13),.09,(g,-.35,.2),.006) for g in(-1,1)],.018);cuffs(c,m);c.crisp(1.1,.013,.005);hands(c,m,(1,2,7));groom(c,m,9,1,.016,.055,260);lines(c,m,.0036,.012)
    c.ell((0,-.045,.01),(.36,.045,.26),.006,box=.008);hc=m.at('head',(0,1.62,.09));return c.mesh(17500,.14,focus=[(tuple(hc),.16,1.7)])
if __name__=='__main__':
    for k in sys.argv[2:]:save('pres_'+k,dict(fdr=fdr,ike=ike,reagan=reagan)[k](),sys.argv[1],.016)
