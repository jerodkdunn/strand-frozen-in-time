"""The four horses of the Horses of Helios, each bent to the joints read from two solved photographs (helios_pose.json), then carved.
Trunk, neck, head and legs are drawn through the sections of a measured standing horse (horse.py) and carried along by the joints."""
import sys,json;from horse import *;from helioskel import *;from body import field
W='/tmp/s/ag/helios'
def rv(R):
    a=math.acos(max(-1,min(1,(np.trace(R)-1)/2)))
    if a<1e-6:return np.zeros(3),0.
    k=np.array([R[2,1]-R[1,2],R[0,2]-R[2,0],R[1,0]-R[0,1]])/(2*math.sin(a));return k,a
def part(R,t):
    k,a=rv(R);a*=t;K=np.array([[0,-k[2],k[1]],[k[2],0,-k[0]],[-k[1],k[0],0]]);return np.eye(3)+math.sin(a)*K+(1-math.cos(a))*K@K
def carry(B,a,b,t,piv,q):
    """points q moved by bone a (t=0) .. bone b (t=1), turning round the joint piv they share"""
    R,o=B[a];Rb,ob=B[b];M=part(R.T@Rb,t);return (np.asarray(q,float)-piv)@(R@M).T+R@piv+o
def hull(c,R,k=.05,nv=8):
    R=np.array(R);n,m=R.shape[:2];S=np.stack([spline(R[:,i],nv) for i in range(m)],1);n=len(S);v=S.reshape(-1,3);i=np.arange(n*m).reshape(n,m);a,b,d,e=i[:-1],i[1:],np.roll(i,-1,1)[1:],np.roll(i,-1,1)[:-1];T=[np.stack([a,b,d],-1).reshape(-1,3),np.stack([a,d,e],-1).reshape(-1,3)]
    for r,s in((0,1),(n-1,-1)):q=len(v);v=np.vstack([v,S[r].mean(0)]);T.append(np.stack([i[r],np.roll(i[r],-1),np.full(m,q)],-1)[:,::s])
    T=np.vstack(T);vol=np.einsum('ij,ij->i',v[T[:,0]],np.cross(v[T[:,1]],v[T[:,2]])).sum();F,_=field(c,v,T if vol>0 else T[:,::-1],np.zeros(len(v),int));h=np.maximum(k-np.abs(c.F-F),0)/k if k else 0;c.F=(np.minimum(c.F,F)-h*h*k*.25).astype(np.float32)
def full(a,b,w,s,t,n=5):
    h=spline(np.array(half(a,b,w,s,t),float),n);return np.vstack([h,h[1:-1][::-1]*[-1,1,1]])
TR=[(1.005,1.52,1.24,.12),(.95,1.70,1.12,.235),(.82,1.82,1.04,.295),(.62,1.86,.975,.325),(.40,1.84,.935,.345),(.15,1.79,.91,.368),(-.10,1.77,.915,.378),(-.34,1.795,.975,.360),(-.54,1.80,1.09,.345),(-.71,1.765,1.18,.315),(-.85,1.685,1.22,.235),(-.945,1.50,1.28,.10)]
NK=[((.985,2.43),(1.00,2.22),.080),((.875,2.452),(.935,2.135),.094),((.70,2.385),(.895,1.975),.112),((.555,2.215),(.925,1.79),.146),((.45,1.99),(.925,1.67),.190),((.30,1.83),(.965,1.50),.250),((.14,1.60),(.86,1.33),.175)]
HD=[((1.05,2.475),(.965,2.36),.055),((1.135,2.405),(.980,2.235),.092),((1.182,2.310),(.978,2.105),.106),((1.212,2.200),(.995,2.005),.104),((1.232,2.075),(1.045,1.935),.080),((1.250,1.965),(1.080,1.868),.066),((1.262,1.875),(1.093,1.803),.063),((1.258,1.805),(1.120,1.762),.056),((1.228,1.763),(1.160,1.748),.030)]
FL=[((.80,1.42),(.48,1.34),.165,.10),((.855,1.21),(.52,1.15),.20,.112)]+CHARLES['FL'][2:9]+[((.745,.135),(.628,.115),.227,.045),((.778,.085),(.606,.060),.231,.064),((.838,-.045),(.604,-.030),.237,.084)]
HL=CHARLES['HL'][:9]+[((-.222,.18),(-.327,.125),.175,.045),((-.192,.095),(-.362,.060),.175,.064),((-.137,-.045),(-.377,-.03),.175,.084)]
def legring(P,m):
    o=[]
    for (zf,yf),(zb,yb),x,w in P:o.append([(m*x+w*math.sin(a)*(1.-.10*math.cos(a)),(yf+yb)/2+(yf-yb)/2*math.cos(a),(zf+zb)/2+(zf-zb)/2*math.cos(a)) for a in np.linspace(0,2*math.pi,17)[:-1]])
    return o
def score(c,P,w,depth,k=None,n=7,mir=False,ridge=False):
    """a groove or ridge along P, only where the line can find the skin: a stretch that lies buried in a bent joint or off in the air is left alone"""
    P=np.asarray(P,float);Q=c._w(spline(P,n));F=c.F;R,o=c.R,c.off
    for _ in range(4):g=c.grad(F,Q,c.c*1.5);Q=Q-g*np.clip(c.at(F,Q),-.06,.06)[:,None]
    off=np.abs(c.at(F,Q))>.012;off|=np.convolve(off,np.ones(5),'same')>0;on=np.flatnonzero(~off)
    for run in np.split(on,np.flatnonzero(np.diff(on)>1)+1):
        if len(run)<5:continue
        q0=Q[run];t=np.linspace(0,1,len(q0));e=np.clip(np.minimum(t,1-t)*4,0,1)**.7;g=c.grad(F,q0,c.c*1.5);r=w*.5
        q=q0+g*((r-depth*e) if not ridge else (depth*e-r))[:,None]-(g*(0 if ridge else -1)*(1-e)[:,None]*.006);c.frame();c.tube(q,np.full(len(q),r),w*.5 if k is None else k,1,sub=not ridge);c.R,c.off=R,o
    c.R,c.off=R,o
    if mir:score(c,P*[-1,1,1],w,depth,k,n,False,ridge)
    return c
def make(p,o,cell=.014,tris=22000):
    """p: joint angles; o: options of this horse"""
    q=dict(p);q['s']=1.;B=bones(q)
    pts=np.array([mark(B,n) for n in list(M)+[l+'.'+j for l in('fl','fr') for j in('el','ca','ff','fh')]+[l+'.'+j for l in('hl','hr') for j in('st','ho','hf','hh')]]);tail=[carry(B,'fore','pelv',1,J['pel'],V(0,1.60,-1.25))]
    lo=np.minimum(pts.min(0),np.array(tail).min(0))-[.42,.16,.40];hi=pts.max(0)+[.42,.42,.28];lo[1]=max(lo[1],-o['depth']/p['s']-.12);c=Clay(tuple(lo),tuple(hi),cell,.05);k=.06
    F=lambda b,piv=V(0,0,0):c.frame(B[b][1],B[b][0])
    # trunk, neck, head
    cz=lambda z:np.clip((-.02-z)/.50,0,1)
    hull(c,[carry(B,'fore','pelv',cz(z),J['pel'],full((z,t),(z,b),w,(0,.42,.86,1.,.93,.62,0),(0,.035,.19,.45,.74,.94,1.))) for z,t,b,w in TR],0)
    bl=[('nk2','head',.75,'poll'),('nk2','head',.30,'poll'),('nk1','nk2',1,'nm'),('nk1','nk2',.5,'nm'),('fore','nk1',1,'nb'),('fore','nk1',.5,'nb'),('fore','nk1',.0,'nb')]
    hull(c,[carry(B,a,b,t,J[j],full(A_,B_,w,(0,.30,.66,.93,1.,.70,0),(0,.02,.18,.42,.70,.93,1.))) for (A_,B_,w),(a,b,t,j) in zip(NK,bl)],.09)
    h=c.copy();c.F=np.full_like(c.F,1e3);hull(c,[carry(B,'head','head',0,V(0,0,0),full(a,b,w,(0,.62,.92,1.,.86,.56,0),(0,.02,.16,.38,.66,.93,1.))) for a,b,w in HD],0);F('head');face(c,o.get('mouth',0),o.get('ears',0));hd=c.copy();c.F=h;c.grow(hd,0,.02)
    # legs
    fb=[('fore','1',0,'el'),('fore','1',.45,'el'),('fore','1',.95,'el'),('1','1',0,'el'),('1','2',.33,'ca'),('1','2',.67,'ca'),('2','2',0,'ca'),('2','2',0,'ca'),('2','3',.5,'ff'),('3','3',0,'ff'),('3','3',0,'ff'),('3','3',0,'ff')]
    hb=[('pelv','1',.15,'hip'),('pelv','1',.7,'hip'),('1','2',.45,'st'),('1','2',1,'st'),('2','3',.33,'ho'),('2','3',.67,'ho'),('3','3',0,'ho'),('3','3',0,'ho'),('3','4',.5,'hf'),('4','4',0,'hf'),('4','4',0,'hf'),('4','4',0,'hf')]
    LG={}
    for l in('fl','fr','hl','hr'):
        m=1 if l[1]=='l' else -1;n=lambda b:l+b if b.isdigit() else b;S=FL if l[0]=='f' else HL;R=[carry(B,n(a),n(b),t,J[j]*[m,1,1],r) for r,(a,b,t,j) in zip(legring(S,m),fb if l[0]=='f' else hb)];ce=np.mean(R[11],0);n_=ce-np.mean(R[10],0);n_/=np.linalg.norm(n_);R[11]=ce+(np.array(R[11])-ce)*.985;R.append(ce+(R[11]-ce)*.90+n_*.014);hull(c,R,k);LG[l]=np.array(R)
    # muscle
    for m,s in((1,'l'),(-1,'r')):
        F('fore');c.ell((m*.235,1.50,.62),(.085,.30,.16),.09,(0,24,-6*m)).ell((m*.130,1.40,.865),(.125,.19,.145),.11).ell((m*.10,1.17,.78),(.095,.16,.16),.10)
        a=carry(B,'fore','f'+s+'1',.5,J['el']*[m,1,1],V(m*.225,1.30,.50));c.frame(a,B['fore'][0]@part(B['fore'][0].T@B['f'+s+'1'][0],.5));c.ell((0,0,0),(.072,.14,.15),.12)         # triceps
        F('f'+s+'1');c.ell((m*.245,1.04,.72),(.05,.19,.085),.05).ell((m*.15,1.02,.60),(.045,.17,.08),.05)                       # forearm: extensors outside and in front, flexors behind
        F('f'+s+'1');c.ell((m*.205,.655,.765),(.055,.055,.03),.03);F('f'+s+'2');c.ell((m*.205,.60,.625),(.045,.06,.035),.03)        # knee and the bone behind it
        F('pelv');c.ell((m*.235,1.52,-.60),(.10,.22,.24),.10)
        F('h'+s+'1');c.tube([(m*.17,1.42,-.50),(m*.19,1.24,-.48),(m*.195,1.10,-.46)],[.19,.175,.13],.12,flat=.75,axis=(1,0,0));c.ell((m*.245,1.25,-.44),(.085,.20,.16),.09).ell((m*.20,1.22,-.76),(.09,.24,.11),.08).ell((m*.195,1.08,-.30),(.06,.10,.08),.14)
        F('h'+s+'2');c.ell((m*.235,.92,-.50),(.055,.17,.11),.06);c.tube([(m*.19,.98,-.68),(m*.187,.80,-.705),(m*.185,.70,-.725)],[.04,.022,.030],.04)        # second thigh and the cord down to the hock
        for q_ in('f','h'):
            l=q_+s;F(l+('3' if q_=='f' else '4'));f=J['ff' if q_=='f' else 'hf'];c.ell((m*f[0],f[1]-.03,f[2]-.075),(.040,.040,.035),.025)
    F0=c.F.copy()
    S=lambda b,P,w,d,**kw:(F(b),score(c,P,w*1.25,d*.62,w*.85,mir=True,**kw))
    for b,P,w,d in(('fore',[(.18,1.76,.56),(.30,1.58,.50),(.33,1.38,.46),(.30,1.20,.42)],.09,.010),('fore',[(.22,1.72,.76),(.28,1.56,.80),(.26,1.40,.88)],.08,.008),('fore',[(.0,1.50,1.03),(.0,1.30,1.02),(.0,1.10,.92),(.0,1.0,.75)],.07,.014),('fore',[(.0,.93,.60),(.0,.90,.3),(.0,.91,-.05)],.05,.006),
        ('pelv',[(.20,1.74,-.36),(.33,1.50,-.30),(.33,1.24,-.30),(.20,1.06,-.30)],.10,.014),('pelv',[(.12,1.74,-.74),(.25,1.52,-.80),(.27,1.28,-.86),(.22,1.10,-.84)],.07,.014),('pelv',[(.31,1.40,-.58),(.31,1.20,-.62),(.26,1.00,-.66)],.07,.011),('pelv',[(0,1.80,-.50),(0,1.78,-.66),(0,1.70,-.84)],.05,.010),
        ('nk1',[(.10,2.10,.90),(.15,1.90,.87),(.19,1.72,.88)],.07,.012),('nk1',[(.15,2.0,.62),(.21,1.82,.66),(.25,1.66,.70)],.10,.008)):S(b,P,w,d)
    for m in(1,-1):
        for b,x in(('f','1'),('h','2')):
            l=b+('l' if m>0 else 'r');F(l+'1')
        F('f'+('l' if m>0 else 'r')+'1')
        for u in(-.045,.045):
            for z_ in(.0,.05,-.06):score(c,[(m*.205+u*1.38,.98,.695+z_*1.1),(m*.205+u*1.30,.86,.70+z_),(m*.208+u,.72,.70+z_*.6)],.030,.010,.014)
        F('h'+('l' if m>0 else 'r')+'2')
        for u in(-.05,.05):
            for z_ in(.0,-.07):score(c,[(m*.19+u*1.5,1.0,-.48+z_),(m*.19+u*1.2,.84,-.57+z_*.8),(m*.185+u,.70,-.63+z_*.5)],.030,.010,.014)
    for l,R in LG.items():
        a,b=5,8
        for u in(4,12):
            Q=[R[j][u]*.6+R[j][8]*.4 for j in(a+1,a+2,b)];c.frame();score(c,Q,.026,.012,.010)
    for b,P in(('fore',[(.10,1.30,.99),(.16,1.15,.86),(.20,1.02,.60),(.19,.95,.28),(.13,.915,-.02)]),('f',0),):
        if P:F(b);score(c,P,.014,.0045,.006,mir=True,ridge=True)
    from scipy.ndimage import gaussian_filter as gf      # no line of the tool goes deeper than this, whatever the joint does, and its lips are rubbed soft
    c.F=F0+gf(.013*np.tanh((c.F-F0)/.013),.016/c.c,truncate=2.5)*1.25
    for l,R in LG.items():
        c.frame();r=R[10];ce=r.mean(0);c.tube(np.vstack([ce+(r-ce)*1.04,r[:1]*1.04-ce*.04]),.006,.008,2)      # the band over the hoof
        r=R[11];ce=r.mean(0);n=ce-R[10].mean(0);n/=np.linalg.norm(n);c.tube([ce+n*.035,ce+n*.045],[.046,.046],.01,1,sub=True)
    c.frame();sp=[]       # skin that wrinkles and stretches where the body turns
    for b,q,r,d,a in(('fore',(.20,1.46,.90),.16,(.2,-.5,-.8),.0062),('fore',(.16,1.12,.66),.17,(.3,.3,-.9),.0095),('fore',(.20,1.0,.15),.26,(.5,.3,-.8),.0055),('fore',(.10,.95,-.15),.22,(.9,.1,.4),.0045),('pelv',(.20,1.20,-.28),.17,(.2,.9,.4),.0080),('pelv',(.30,1.45,-.62),.20,(.1,-.9,.2),.0050),('nk1',(.13,2.0,.88),.13,(.2,-.5,.8),.0060),('fore',(.24,1.66,.72),.16,(.1,-.6,-.7),.0028)):
        for m in(1,-1):sp.append((B[b][0]@V(q[0]*m,*q[1:])+B[b][1],r,B[b][0]@V(d[0]*m,*d[1:]),a*.28))
    c.folds(sp,.022,seed=o.get('seed',3)+20)
    c.frame();from scipy.ndimage import gaussian_filter as gf
    c.F=gf(c.F,1.0,truncate=2.5);c.crisp(.8,.035,.010).crisp(.8,.018,.005);body=c.copy()
    hair(c,B,o,body)
    c.frame();hf=-o['depth']/p['s']
    Y=(np.arange(c.n[1])*c.c+c.lo[1])[None,:,None];c.F=np.maximum(c.F,(hf-Y).astype(np.float32))
    hp,hr_=B['head'];m=c.mesh(tris,ao=.35,focus=[(hp@V(0,2.10,1.12)+hr_,.42,1.5)],keep=lambda q:q[:,1]>hf+.02)
    s=p['s'];m['v']=m['v']*s+[0,o['depth'],0];m['F']=m['F']*s;m['lo']=m['lo']*s+[0,o['depth'],0];m['c']=m['c']*s;return m
def face(c,mouth,ears):
    c.ell((.076,2.15,1.025),(.038,.120,.092),.025,mir=True)                                                                        # jaw plate
    c.tube([(.094,2.285,1.115),(.084,2.16,1.165),(.062,2.03,1.19),(.050,1.96,1.20)],[.016,.015,.012,.006],.020,mir=True)
    c.cut('tube',[(.075,2.20,1.20),(.055,2.05,1.222),(.045,1.95,1.228)],[.006,.012,.006],.03,mir=True);c.cut('tube',[(.10,2.13,1.10),(.075,2.0,1.135),(.066,1.92,1.15)],[.006,.012,.006],.03,mir=True)
    c.cut('ell',(.108,2.262,1.117),(.024,.024,.034),.02,mir=True).ell((.086,2.262,1.118),(.022,.022,.027),.003,mir=True)
    c.tube([(.078,2.245,1.165),(.109,2.284,1.145),(.111,2.296,1.105),(.095,2.285,1.070)],[.008,.015,.015,.007],.010,mir=True);c.tube([(.086,2.240,1.155),(.106,2.235,1.125),(.100,2.255,1.085)],[.006,.009,.006],.008,mir=True)
    c.ell((.046,1.850,1.240),(.032,.046,.034),.018,mir=True).cut('ell',(.066,1.846,1.262),(.014,.025,.019),.008,mir=True)
    if mouth:
        g=.026+.022*mouth;c.cut('ell',(0,1.755,1.245),(.12,g,.060),.012,(0,-50,0));c.cut('tube',[(-.10,1.82,1.165),(.10,1.82,1.165)],[g*.62,g*.62],.012,1);c.cut('tube',[(-.10,1.855,1.125),(.10,1.855,1.125)],[g*.30,g*.30],.010,1)
        c.tube([(0,1.90,1.04),(0,1.80,1.055-.02*mouth),(0,1.715,1.11-.03*mouth),(0,1.69,1.145-.03*mouth)],[.050,.042,.038,.026],.03,flat=1.15,axis=(1,0,0));c.tube([(-.034,1.706,1.15-.03*mouth),(0,1.698,1.172-.03*mouth),(.034,1.706,1.15-.03*mouth)],[.008,.012,.008],.005);c.ell((0,1.79,1.125),(.026,.060,.014),.01,(0,-35,0))
    else:c.cut('tube',[(0,1.782,1.262),(.040,1.795,1.215),(.058,1.825,1.155)],[.007,.009,.006],.010,mir=True)
    if ears:P=[(.050,2.440,1.035),(.080,2.545,1.010),(.080,2.625,.955)]
    else:P=[(.046,2.440,1.040),(.064,2.520,1.055),(.054,2.610,1.090)]
    c.tube(P,[.028,.036,.006],.016,flat=.6,axis=(.4,.1,.9) if not ears else (.5,.7,.3),mir=True);d=V(.010,.012,.020) if not ears else V(.018,.018,.004);c.cut('tube',[V(*P[1])+d-V(0,.025,0),V(*P[1])+d+V(0,.02,0)*(1-ears)+V(-.002,.012,-.03)*ears],[.015,.011],.01,mir=True)
def hair(c,B,o,body):
    """mane, forelock and tail in cut locks that fly the way each horse's do"""
    g=np.random.default_rng(o.get('seed',3));cr=[('nk2',V(0,2.46,.97),'head'),('nk2',V(0,2.46,.86),0),('nk2',V(0,2.385,.70),0),('nk2',V(0,2.27,.595),0),('nk1',V(0,2.13,.52),0),('nk1',V(0,1.98,.44),0),('nk1',V(0,1.86,.34),0)]
    P=spline(np.array([B['head'][0]@V(0,2.47,1.03)+B['head'][1]]+[B[b][0]@q+B[b][1] for b,q,_ in cr]),8);T=np.gradient(P,axis=0);T/=np.linalg.norm(T,axis=1,keepdims=True);side=[];Z=[]
    for i in range(len(P)):
        u=i/(len(P)-1);R=B['head'][0] if u<.1 else part(B['head'][0]@B['nk1'][0].T,1-u)@B['nk1'][0];x=R@V(1,0,0);x-=T[i]*(x@T[i]);x/=np.linalg.norm(x);side.append(x);Z.append(np.cross(x,T[i]))     # out of the crest
    sg=np.sign(np.mean([z@(p-B['nk2'][0]@V(0,2.1,.85)-B['nk2'][1]) for z,p in zip(Z,P)]));Z=[z*sg for z in Z]
    fly=V(*o['fly']);ln=o['len'];n=o.get('n',46);c.frame();H=np.full_like(c.F,1e3);keep=c.F;c.F=H
    for i in range(n):
        u=(i+.5)/n*.90;j=int(u*(len(P)-1));s=(-1)**i*(.3+.7*g.random());L=ln*(.65+.6*g.random())*(1-.25*abs(u-.45));x=side[j];z=Z[j];lean=o.get('lean',0);d0=z*.9+x*(.45*s+lean)+T[j]*(.2*(g.random()-.5));d1=fly+x*(s*.35+lean*.6)+V(*(g.normal(size=3)*.16));r=.034+.020*g.random()
        Q=[P[j]-z*.03+x*s*.02];d=d0/np.linalg.norm(d0);wv=g.random()*6.28
        for q in range(5):
            t=(q+1)/5;e=d0*(1-t)**1.4+d1*(1-(1-t)**1.4);e/=np.linalg.norm(e);w=np.cross(e,z);w/=np.linalg.norm(w)+1e-6;Q.append(Q[-1]+(e+w*.60*math.sin(wv+t*5.6))*L/5)
        c.tube(Q,[r*.9,r*1.15,r,r*.8,r*.5,.006],.010,4,flat=.62,axis=np.cross(d1,V(.3,.8,.5)),gn=6,gd=.42,gp=g.random()*6)
    if o.get('forelock'):
        R,t0=B['head']
        for i in range(7):
            a=(i-3)/3;f=V(*o['forelock']);Q=[R@V(.02*a,2.47,1.06)+t0]
            for q in range(4):Q.append(Q[-1]+(R@V(.09*a,.03-.05*q,.05)*.9+f*.07+V(*g.normal(size=3))*.008))
            c.tube(Q,[.024,.030,.024,.014,.005],.010,4,flat=.65,axis=R@V(0,0,1),gn=6,gd=.4,gp=i)
    R,t0=B['pelv'];D=[V(*q) for q in o['tail']];base=R@V(0,1.70,-.90)+t0
    for i in range(26):
        a=i*2.4;rr=.085*(i/26)**.5;Q=[base];jit=V(*g.normal(size=3))*.085
        for q,d in enumerate(D):Q.append(Q[-1]+(d+jit*(q+1)/len(D))*(.8+.35*g.random() if q else 1)+V(math.cos(a),math.sin(a)*.5,0)*rr*(1 if q<2 else .3))
        c.tube(Q,np.interp(np.linspace(0,1,len(Q)),[0,.3,.7,1],[.034,.056,.046,.010]),.014,4,flat=.7,axis=(1,0,.3),gn=6,gd=.4,gp=i)
    hr=c.copy();c.F=keep;c.grow(hr,0,.014)
OPT=[dict(name='helios1',mouth=.5,ears=1,fly=(-.25,-.25,-1),len=.50,n=64,tail=[(0,-.03,-.12),(0,-.20,-.10),(.02,-.27,-.04),(.03,-.28,0),(0,-.26,.05)],seed=3),
 dict(name='helios2',mouth=1,ears=1,fly=(.25,-.60,-1),len=.66,n=72,tail=[(0,-.03,-.12),(0,-.20,-.10),(-.02,-.27,-.04),(-.03,-.28,0),(0,-.26,.05)],seed=5),
 dict(name='helios3',mouth=0,ears=0,fly=(0,.55,-.8),len=.28,n=74,lean=0,forelock=(-.3,.2,.5),tail=[(0,.04,-.12),(0,-.12,-.12),(.02,-.26,-.04),(0,-.28,.03),(0,-.24,.05)],seed=7),
 dict(name='helios4',mouth=0,ears=0,fly=(.1,.75,-.55),len=.34,n=66,lean=.2,forelock=(.5,.5,0),tail=[(0,.04,-.12),(0,-.12,-.12),(.02,-.26,-.04),(0,-.28,.03),(0,-.24,.05)],seed=9)]
WATER=19.62
def posed(i):
    p=dict(json.load(open(W+'/tools/sculpt/helios_pose.json'))['P'][i]);return p
if __name__=='__main__':
    for a in sys.argv[1:]:
        i=int(a[0])-1;q='q' in a;p=posed(i);o=dict(OPT[i],depth=p['h']-WATER);m=make(p,o,.020 if q else .0125,9000 if q else 22000);save(o['name'],m,W+'/mesh')
