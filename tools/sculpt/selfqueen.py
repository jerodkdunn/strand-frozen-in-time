"""The Queen of Time over Selfridges' door, after photographs 195-197: one posed body, cast in four pieces so that each keeps its own colour (gilded flesh, blue gown, dark cloak, dark wings).
Model size: a woman 1.61 m tall with her feet at y=0; she is set up 1.86 times larger."""
from vicmem import *
TAU=2*math.pi
def front_z(c,F,x,y,z0=.5,z1=-.1):
    """where a ray from the front meets the clay"""
    Z=np.arange(z0,z1,-c.c*.7);v=c.at(F,np.stack([np.full_like(Z,x),np.full_like(Z,y),Z],1));i=np.argmax(v<0);return Z[i] if v[i]<0 else None
def cascade(c,top,across,n=4,step=.050,back=.030,gap=.022,l0=.35,l1=.80,t=.010,flare=.25,face=(0,0,1)):
    """the edge of a cloak hanging in flat stacked pleats: because the cloth grows longer toward one side its hem falls in a zigzag"""
    a=np.asarray(across,float);a/=np.linalg.norm(a);f=np.asarray(face,float);f=f-a*(f@a);f/=np.linalg.norm(f);S=[(0.,0.)]
    for i in range(n):x,z=S[-1];S+=[(x+step,z-gap*.25),(x+step-back,z-gap)]
    S=np.array(S);q=np.r_[0,np.cumsum(np.linalg.norm(np.diff(S,axis=0),axis=1))];u=np.linspace(0,q[-1],n*16+1);X=np.interp(u,q,S[:,0]);Z=np.interp(u,q,S[:,1]);X=gaussian_filter(X,.8,mode='nearest');V_=np.linspace(0,1,42);G=np.zeros((len(u),42,3))
    for i,(x,z) in enumerate(zip(X,Z)):
        L=l0+(l1-l0)*u[i]/q[-1]
        for j,v in enumerate(V_):y=L*v;G[i,j]=np.asarray(top,float)+a*x*(.45+.55*min(1,y/.18)+flare*y)+f*(z*(.35+.65*min(1,y/.22)))+V(0,-y,0)
    T=np.full(G.shape[:2],t);T[:,-2:]*=1.35;T[:2]*=1.3;T[-2:]*=1.3;c.sheet(G,T,.004);return G
def queen(part,cell=.0064,tris=6000):
    if part=='wings':return wings()
    c=Clay((-.66,-.06,-.50),(.66,2.02,.60),cell,.02)
    P={'root':(0,0,0),'spine':(3,-2,0),'neck':(3,0,0),'head':(6,2,2),'arm.L':(.84,.50,.24),'fore.L':(-.62,.70,.32),'hand.L':(-.75,.35,.45,20),'arm.R':(-.46,-.88,.12),'fore.R':(-.44,-.66,.61),'hand.R':(-.35,-.25,.90,70),'thigh.L':(.05,-1,.06),'shin.L':(.01,-1,-.05),'foot.L':(.20,-.42,1),'thigh.R':(-.05,-1,.02),'shin.R':(-.01,-1,-.04),'foot.R':(-.18,-.42,1),'curl.L':(20,35,48,58,64),'curl.R':(10,18,24,28,34)}
    m=Man(c,P,sex='female',age='young',muscle='averagemuscle',more={'head-age-incr':.25});J=m.j;T=lambda *p:m.trunk([p])[0];H=lambda *p:m.at('head',p)
    # the gown: girt high, falling to the insteps and trailing behind
    c.F=np.full_like(c.F,1e3);tr=lambda a,q:(.10*np.clip(-np.cos(np.radians(a)),0,1)+.05*np.abs(np.sin(np.radians(a))))*np.clip((q-.55)/.45,0,1)**1.5
    gown(c,m,.050 if part!='blue' else .175,1.08,.008 if part!='cloak' else .002,.085 if part!='blue' else .062,(.003,.016),9,3,(0,-.03),cling=([0,40,80,180,280,320,360],[.5,.8,1,1.2,1,.8,.5]),top=1.30,t=.011,wave=.015,out=tr);calm(c,.8)
    def skin(a,y):
        o=m.trunk([[0,.9,.02]])[0];d=V(math.sin(a),0,math.cos(a));R=np.arange(.46,.04,-c.c*.7);v=c.at(c.F,V(o[0],y,o[2])+d*R[:,None]);i=np.argmax(v<0);return V(o[0],y,o[2])+d*(R[i] if v[i]<0 else .12)
    rg=np.random.default_rng(8)
    for g in(-1,1):
        for i in range(13):
            a0=.10+.215*i+.06*rg.random();rk=(.62-.035*i)*(1 if i<9 else .3);y0=1.02-.16*(i%3==1)-.30*(i%3==2);y1=.10 if part!='blue' else .20
            Q=[skin(g*(a0+rk*((u-.0)**1.5)),y0+(y1-y0)*u) for u in np.linspace(0,1,9)];c.score(Q,.017,.019,.007,4)
            if i%2==0:c.score([skin(g*(a0+.11+rk*(u**1.5)),y0-.1+(y1-y0+.1)*u) for u in np.linspace(0,1,8)],.024,.010,.012,4)
    c.crisp(.7,.022,.008)
    # the overfold, pleated from the neck and cut off square under the girdle in a zigzag hem
    skirt=c.copy();c.F=np.full_like(c.F,1e3);gown(c,m,.955,1.17,.020,.012,(.005,.013),13,9,top=1.325,t=.010,wave=.0,blouse=0.,out=lambda a,q:.012*np.sign(np.sin(np.radians(a)*13+1.1))*np.clip(q-.3,0,1));calm(c,.6)
    for g in(-1,1):
        for i in range(12):a=g*(.06+.235*i);c.score([skin(a*(1.0+.0*u),1.285+(.965-1.285)*u) for u in np.linspace(0,1,7)],.013,.015,.005,3)
    over=c.copy();c.F=np.minimum(skirt,over);c.tube([T(math.sin(a)*.086,1.345+.014*-math.cos(a),.012+math.cos(a)*.088) for a in np.linspace(0,TAU,40)],.016,.003,2)
    gownF=c.copy();c.F=np.full_like(gownF,1e3);hs=m.s*(m.fit[2] if m.fit else 1);c.frame(H(0,1.648,.125),m.G['head']);c.ell((0,0,0),(.064*hs,.092*hs,.125*hs),.001);c.frame();mask=c.copy();c.F=gownF.copy()
    # the long panel hanging from the girdle, a ladder of enamel squares
    px=.035;ys=np.linspace(.94,.24,9);tiles=[];rails=[]
    for y in ys:
        z=front_z(c,gownF,px,y);z2=front_z(c,gownF,px+.05,y);z3=front_z(c,gownF,px-.05,y);tiles.append(max(v for v in(z,z2,z3) if v is not None)+.010)
    tiles=gaussian_filter(np.array(tiles),.8,mode='nearest');zz=lambda y:float(np.interp(-y,-ys,tiles));w=.052
    if part=='blue':
        c.sheet([[V(px+u*(1.12-.30*(y-.23)/.72),y,zz(y)) for y in np.linspace(.95,.23,40)] for u in np.linspace(-w,w,9)],.008,.002)
        k=(1.47-m.I[...,1]).astype(np.float32);return c.mesh(tris,.16)
    if part=='gold':
        bw=gaussian_filter(np.isin(m.L,(1,2,5,6,7,10)).astype(np.float32),1.2);Y=m.I[...,1];c.F=(m.body+.014*(1-np.clip(bw*2,0,1))).astype(np.float32);ft=np.maximum(m.body,Y-.17);c.F=np.maximum(c.F,np.where(np.abs(m.I[...,0])<.21,1.17-Y,-1)).astype(np.float32);c.F=np.minimum(c.F,ft).astype(np.float32);hy=H(0,1.60,0)[1];c.F=np.where((m.L<=2)&(Y>hy-.03),np.maximum(c.F,np.minimum(mask-.012,Y-hy)),c.F).astype(np.float32);face(c,m,1.)
        # the feet stand clear of the hem
        for g in(-1,1):c.tube([V(px+g*w*(1.12-.30*(y-.23)/.72),y,zz(y)+.006) for y in np.linspace(.95,.23,24)],.0080,.001,1)
        for y in(.95,.87,.79,.71,.62,.45,.435,.23,.245):c.tube([V(px-w,y,zz(y)+.006),V(px+w,y,zz(y)+.006)],.0075,.001,1)
        # an orb on the open right hand with a small winged figure on it; a sprig in the raised left
        h=(J['finger3-1.R']+J['wrist.R'])/2;o=h+V(-.01,.085,.045);c.ell(o,(.066,.066,.066),.003)
        b=o+V(0,.062,0);c.tube([b,b+V(0,.06,.0),b+V(-.005,.125,.005),b+V(0,.17,0)],[.030,.020,.022,.012],.006,4,gn=6,gd=.3);c.ell(b+V(0,.195,.002),(.015,.019,.017),.003)
        for g in(-1,1):
            c.tube([b+V(g*.012,.155,0),b+V(g*.045,.175,.02),b+V(g*.055,.215,.02)],[.009,.007,.005],.003,3)
            for i in range(4):c.tube([b+V(g*.01,.145-.012*i,-.012),b+V(g*(.045+.006*i),.19-.022*i,-.035),b+V(g*(.085-.004*i),.225-.035*i,-.045)],[.008,.012,.003],.001,4,flat=.35,axis=(0,.2,1))
        h=J['finger2-1.L'];s0=h+V(-.015,.02,.02);c.tube([s0+V(0,-.05,.0),s0,s0+V(-.01,.10,.02)],.006,.001,3)
        for i in range(7):a=i*2.1;q=s0+V(0,.03+.014*i,.01);c.tube([q,q+V(math.sin(a)*.03,.02,math.cos(a)*.03),q+V(math.sin(a)*.045,.045,math.cos(a)*.045)],[.003,.008,.001],.001,3,flat=.5)
        c.crisp(.5,.012,.004);return c.mesh(tris,.11,focus=[(tuple(map(float,H(0,1.64,.09))),.13,2.0),(tuple(map(float,J['finger3-1.L'])),.09,1.5),(tuple(map(float,J['finger3-1.R'])),.09,1.5)])
    # cloak: laid over the gown, then kept alone; the dark underskirt shows below the blue one
    under=np.maximum(skirt,m.I[...,1]-.24).astype(np.float32);c_=m.trunk;m.trunk=lambda P:c_(np.asarray(P,float).reshape(-1,3)*[1,.925,1] if np.asarray(P,float).reshape(-1,3)[0,1]>1.4 else P)
    C=cloak(c,m,hem=.16,front=(.34,.40),nf=8,amp=.030,seed=5,open_=1.20,t=.010,throat=1.455,wide=1.0);m.trunk=c_;c.F=np.full_like(c.F,1e3);th=np.full(C.shape[:2],.0125);th[[0,1,-2,-1]]*=1.4;c.sheet(C,th,.006)
    pleat(c,lambda p:np.stack([p[:,0]*.25,np.full(len(p),-1.),np.zeros(len(p))],1),lambda p:np.clip((1.27-p[:,1])*9,0,1)*np.clip((p[:,1]-.05)*9,0,1)*np.where(p[:,2]<.02,.9,.3),.018,.046,.50,11,.26);c.crisp(.9,.022,.009)
    eL=J['upperarm01.L']*.45+J['lowerarm01.L']*.55;eR=J['lowerarm01.R']
    cascade(c,T(.105,1.315,.145),(1,-.06,-.30),4,.088,.040,.036,.26,.98,flare=.34,face=(.35,0,1));cascade(c,T(-.095,1.315,.145),(-1,-.06,-.22),4,.084,.040,.036,.24,1.0,flare=.30,face=(-.3,0,1))
    c.tube([T(.09,1.325,.06),T(.17,1.315,.02),eL*.6+T(.17,1.315,.02)*.4+V(0,.035,-.02)],[.022,.034,.020],.012,5,gn=5,gd=.3)
    c.tube([T(-.10,1.325,.06),T(-.19,1.28,.05),eR+V(0,.05,.03),eR+V(-.02,-.03,.05)],[.022,.034,.034,.022],.012,5,gn=5,gd=.3)
    c.F=np.minimum(c.F,under);K=c.copy()
    # hair, waved back from the brow under a fillet; the skull beneath is set in under the gilded face
    hd=np.where(np.isin(m.L,(1,2)),m.body,1e3).astype(np.float32);c.F=hd.copy();coif(c,m,(0,1.63,-.085),.050,14,puff=.018)
    for g in(-1,1):
        for i in range(5):     # waves over the ears, falling to the nape
            u=i/4;c.tube([H(g*(.022+.040*u),1.772-.030*u,.078-.050*u),H(g*(.066+.022*u),1.750-.034*u,.072-.060*u),H(g*(.088+.008*u),1.712-.022*u,.056-.066*u),H(g*(.094+.004*u),1.676-.016*u,.046-.070*u),H(g*(.086-.006*u),1.640-.012*u,.030-.066*u),H(g*(.070-.014*u),1.622-.012*u,.006-.060*u)],np.array([.008,.014,.016,.015,.014,.005])*hs,.003,4,gn=4,gd=.32,gp=i)
    c.F=np.maximum(c.F,-np.maximum(mask,-(hd+.004))).astype(np.float32);c.F=np.maximum(c.F,-np.where(hd>.002,1e3,np.maximum(mask-.0,-1e3))) if 0 else c.F
    c.tube([H(.088*math.sin(a),1.742+.020*math.cos(a),-.006+.098*math.cos(a)) for a in np.linspace(0,TAU,36)],.0075*hs,.002,2);c.F=np.maximum(c.F,np.where(m.I[...,1]<H(0,1.60,0)[1],H(0,1.60,0)[1]-m.I[...,1],-1)).astype(np.float32);add(c,K);c.crisp(.6,.014,.005);return c.mesh(tris,.16,focus=(tuple(map(float,H(0,1.68,0))),.14,1.5))
def wings(cell=.0078,tris=6000):
    c=Clay((-1.10,.72,-1.02),(1.10,1.80,.06),cell,.02)
    for g in(-1,1):
        r=V(g*.07,1.27,-.13);w=lambda *p:V(g*p[0],p[1],p[2])
        wing(c,[r,w(.15,1.43,-.22),w(.32,1.48,-.36),w(.58,1.44,-.54),w(.88,1.33,-.70)],[w(.10,.98,-.16),w(.24,.97,-.27),w(.46,1.05,-.44),w(.70,1.17,-.60),w(.88,1.30,-.70)],11,(g*.60,0,.80),.066,.013,(.050,.050,.040,.028,.012),bend=.10,spread=.34,tipw=.40)
    c.crisp(.8,.018,.007);return c.mesh(tris,.20)
if __name__=='__main__':
    N=dict(gold=('selfqg',6000,.011),blue=('selfqb',5000,.014),cloak=('selfqc',5600,.016),wings=('selfqw',4200,.016))
    for k in(sys.argv[2:] or N):n,t,r=N[k];save(n,wings(tris=t) if k=='wings' else queen(k,tris=t),sys.argv[1],r)
