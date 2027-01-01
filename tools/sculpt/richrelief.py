"""The two bronze reliefs on Richard's plinth. West: the dying king pardons the archer who shot him, laid out from the photograph. East: Ashkelon, a free composition, because no photograph shows that side."""
from relief import *
from relief import figure as man,act,poses
import relief
from scipy.ndimage import gaussian_filter
H,Wd=2.54,14.4;K=.24    # carved at the size of life, cast at a quarter
def robe(c,m,g,wide=.30,y1=.02,top=1.02,belt=True):
    J=m.j;a=m.trunk([[0,top,.0]])[0];b=(J['foot.L']+J['foot.R'])/2;b[1]=min(J['foot.L'][1],J['foot.R'][1])-.04+y1;n=7+g.integers(3);ph=g.random()*6;P=[]
    for i in range(73):
        t=i/72*2*math.pi;f=math.sin(t*n+ph)+.4*math.sin(t*n*1.7+1);P.append([a*(1-v)+b*v+V(math.sin(t)*(.17+(wide-.17)*v**.8+.030*f*v**.7),0,math.cos(t)*(.13+(wide*.8-.13)*v**.8+.030*f*v**.7)) for v in np.linspace(0,1,8)])
    c.sheet(np.array(P),.022,.01)
    if belt:c.tube([a+V(math.sin(t)*.185,.02,math.cos(t)*.15) for t in np.linspace(0,6.283,17)],.022,.004,1)
def hair(c,m,g,kind):
    h=lambda *p:m.at('head',p)
    if kind=='veil':c.sheet(np.array([[h(math.sin(t)*(.10+.05*v),1.76-.40*v,.02+math.cos(t)*(.115+.02*v)-.03*v) for v in np.linspace(0,1,7)] for t in np.linspace(1.0,5.28,21)]),.016,.004);c.ell(h(0,1.74,.02),(.10,.07,.11),.02)
    elif kind=='coif':c.ell(h(0,1.70,.015),(.105,.115,.12),.004);c.tube([h(.10*math.sin(t),1.56,.02+.11*math.cos(t)) for t in np.linspace(0,6.283,13)],.03,.004,1)
    elif kind=='helm':c.ell(h(0,1.74,.02),(.105,.10,.125),.004);c.tube([h(.112*math.sin(t),1.70,.02+.13*math.cos(t)) for t in np.linspace(0,6.283,17)],.014,.002,1)
    elif kind=='crown':
        c.tube([h(.100*math.sin(t),1.74,.02+.115*math.cos(t)) for t in np.linspace(0,6.283,17)],.018,.002,1)
        for i in range(8):t=i/8*6.283;c.ell(h(.105*math.sin(t),1.785,.02+.12*math.cos(t)),(.016,.034,.016),.003)
    elif kind=='beard':c.ell(h(0,1.55,.10),(.055,.085,.045),.02);c.ell(h(0,1.72,-.01),(.10,.095,.115),.01)
def setup(g):
    c=Clay((-Wd/2-.05,-.12,-.30),(Wd/2+.05,H+.12,1.25),.026,.03);c.ell((0,H/2,-.20),(Wd/2,H/2,.17),0,box=.01);c.ell((0,.03,.12),(Wd/2-.14,.05,.50),0,box=.01);return c
def finish(c,tris,sq=.40):
    X,Y=[(np.arange(c.n[i])*c.c+c.lo[i]) for i in(0,1)];c.F=np.maximum(c.F,np.maximum(np.abs(X)[:,None,None]-Wd/2,np.abs(Y-H/2)[None,:,None]-H/2)).astype(np.float32)
    cz=.020;d=Clay((c.lo[0],c.lo[1],-.12),(c.lo[0]+(c.n[0]-1)*c.c-.02,c.lo[1]+(c.n[1]-1)*c.c-.02,.55),c.c,.03);z=np.arange(d.n[2])*d.c+d.lo[2];zs=np.clip(z/sq,-.29,1.22);k=(zs-c.lo[2])/c.c;i0=np.clip(k.astype(int),0,c.n[2]-2);f=(k-i0).astype(np.float32);n0,n1=min(d.n[0],c.n[0]),min(d.n[1],c.n[1]);d.F=np.full(d.F.shape,1.,np.float32)
    G=c.F[:n0,:n1][:,:,i0]*(1-f)+c.F[:n0,:n1][:,:,i0+1]*f;gx,gy,gz=np.gradient(G,d.c);d.F[:n0,:n1]=(G/np.clip(np.sqrt(gx**2+gy**2+gz**2),.8,2.6)).astype(np.float32);d.crisp(1.3,.040,.014)
    d.F*=K;d.lo=d.lo*K;d.c*=K;m=d.mesh(tris,.10,keep=lambda p:p[:,2]>-.010);return m
D3=lambda *a:a
def west(tris):
    g=np.random.default_rng(7);A=poses(g);c=setup(g);st=lambda i,f,**o:{**act(A[i],f,g),**o};still=dict([('thigh.R',(-.08,-1,.05)),('thigh.L',(.10,-1,.12)),('shin.R',(-.03,-1,-.05)),('shin.L',(.05,-1,-.1))])
    # round-headed doorway, wall hangings behind
    X=lambda u:-Wd/2+Wd*u
    c.tube([(X(.045),0,.0),(X(.045),1.65,.0),(X(.06),2.05,.0),(X(.095),2.28,.0),(X(.13),2.05,.0),(X(.145),1.65,.0),(X(.145),0,.0)],.07,.01,5)
    for i in range(30):x=X(.20+.75*i/29);c.tube([(x,2.42,-.02),(x+.05*math.sin(i*2.3),1.2,-.01),(x,.1,-.02)],.045,.03,4)
    # women with a dish, attendants
    for u,z,t,k in((.105,.45,22,'veil'),(.170,.55,30,'veil'),(.225,.12,15,'beard')):
        m=man(c,X(u),.05,z,1.16,t,{**st(5,False),**still,'arm.R':(-.15,-.85,.45),'arm.L':(.15,-.85,.45),'fore.R':(.45,.0,.85),'fore.L':(.1,.05,.95)},0,g);robe(c,m,g,.33);hair(c,m,g,k)
    c.ell((X(.128),1.42,.95),(.26,.045,.16),.01);c.ell((X(.128),1.50,.95),(.15,.08,.11),.02)
    m=man(c,X(.290),.05,.35,1.26,25,{**st(5,False),**still,'arm.L':(.4,-.8,.4),'fore.L':(.8,-.1,.5)},0,g);robe(c,m,g,.34);hair(c,m,g,'beard')
    # couch: carved posts, mattress, hangings
    c.ell((X(.415),.42,.52),(1.15,.30,.40),.02,box=.03);c.ell((X(.415),.84,.52),(1.10,.14,.42),.03,box=.08)
    for u in(.335,.495):c.tube([(X(u),0,.92),(X(u),1.05,.92)],.075,.01,2);c.ell((X(u),1.14,.92),(.10,.10,.10),.01)
    for i in range(9):x=X(.345+.0165*i);c.tube([(x,.80,.94),(x+.03,.45,.97),(x-.02,.12,.96)],[.035,.045,.035],.02,4)
    # the king half risen, arm lifted in pardon
    m=man(c,X(.372),.88,.60,1.24,0,{**st(4,False),'root':(35,-28,0),'spine':(6,-8,0),'head':(20,4,0),'arm.L':(.62,.66,.35),'fore.L':(.42,.88,.2),'arm.R':(-.5,-.8,.3),'fore.R':(.2,-.7,.7),'thigh.L':(.95,-.02,.25),'thigh.R':(.92,-.05,.45),'shin.L':(.96,-.18,.15),'shin.R':(.75,-.62,.2)},2,g);hair(c,m,g,'crown');hair(c,m,g,'beard')
    c.sheet(np.array([[(X(.372)+.15+1.35*u,1.16-.16*u+.06*math.sin(v*11+u*3)-.55*max(0,v-.45),.42+.62*v) for v in np.linspace(0,1,17)] for u in np.linspace(0,1,19)]),.03,.02)
    J=m.j
    for w_,q0,q1,q2 in((.20,'hip.L','knee.L','ankle.L'),(.20,'hip.R','knee.R','ankle.R')) if 'hip.L' in J else ():c.tube([J[q0],J[q1],J[q2]],[w_,w_*.85,w_*.7],.05,3)
    c.sheet(np.array([[(X(.372)+.10+.95*u+.10*v,1.30-.30*u-1.10*v**1.2+.05*math.sin(v*9+u*2),.98+.05*math.sin(u*15+v*2)+.10*v) for v in np.linspace(0,1,13)] for u in np.linspace(0,1,25)]),.030,.012)
    # high carved bed head behind his shoulders
    c.ell((X(.336),.95,.40),(.10,.95,.34),.015,box=.02);c.ell((X(.336),1.92,.40),(.13,.06,.38),.01,box=.01)
    # tall candle and the crossbow
    c.tube([(X(.503),1.05,.3),(X(.503),2.02,.3)],.030,.005,2);c.ell((X(.503),2.10,.3),(.03,.08,.03),.005)
    c.tube([(X(.545),.95,.30),(X(.575),1.75,.30)],.030,.005,2);c.tube([(X(.530),1.52,.30),(X(.563),1.62,.32),(X(.600),1.42,.30)],.024,.004,5)
    # the archer on his knees, chained
    m=man(c,X(.578),.05,.82,1.12,0,{**st(2,True),'root':(-62,0,0),'spine':(0,-18,0),'head':(0,-6,0),'arm.R':(-.7,-.5,.5),'arm.L':(-.6,-.5,.6),'fore.R':(-.85,.25,.4),'fore.L':(-.85,.3,.45),'thigh.R':(-.75,-.45,.35),'thigh.L':(-.35,-.9,.3),'shin.R':(.15,-1,-.1),'shin.L':(.9,-.35,-.1)},2,g)
    # knights, clerks and guards, with shield and banner
    for i,(u,z,t,k,s,rb) in enumerate(((.632,.55,-35,'coif',1.20,1),(.672,.20,-28,'beard',1.20,1),(.712,.60,-25,'beard',1.17,1),(.752,.18,-20,'helm',1.22,0),(.792,.62,-22,'coif',1.20,1),(.842,.25,-10,'helm',1.20,0),(.880,.66,-8,'helm',1.18,1),(.945,.45,-18,'coif',1.18,1))):
        m=man(c,X(u),.05,z,s,t,{**st(5,i%2==0),**still},[0,1,0,0,1,0,0,0][i],g);hair(c,m,g,k)
        if rb:robe(c,m,g,.30,.02 if i%2 else .30)
    c.sheet(np.array([[(X(.858)+.33*u*math.sqrt(max(.02,1-max(0,v-.35)**2*2.2)),1.42-1.05*v,1.02-.08*u*u) for v in np.linspace(0,1,13)] for u in np.linspace(-1,1,11)]),.03,.005)
    for j in range(3):y=1.24-.28*j;c.tube([(X(.858)-.17,y,1.05),(X(.858)-.02,y+.05,1.07),(X(.858)+.12,y,1.06),(X(.858)+.20,y+.08,1.04)],[.02,.036,.034,.014],.008,4)
    c.tube([(X(.905),.05,.75),(X(.925),2.40,.65)],.030,.004,2);c.sheet(np.array([[(X(.925)+.62*u,2.36-.85*v-.25*u*v+.05*math.sin(u*6),.60+.09*math.sin(u*8+v*3)) for v in np.linspace(0,1,9)] for u in np.linspace(0,1,17)]),.022,.004)
    return finish(c,tris)
def east(tris):
    from body import field
    g=np.random.default_rng(12);A=poses(g);c=setup(g);X=lambda u:-Wd/2+Wd*u;v0=0
    # walls and towers of the town
    for u,w_,h in((.08,.42,2.15),(.30,.34,2.35),(.93,.45,2.2)):
        c.ell((X(u),h/2,-.05),(w_,h/2,.10),.01,box=.02)
        for k in range(4):c.ell((X(u)-w_*.8+k*w_*.53,h+.07,-.03),(w_*.16,.09,.10),.004,box=.01)
    c.ell((X(.19),.85,-.08),(1.0,.85,.08),.01,box=.02)
    # the king riding down the foe: the bronze group itself, drawn small and in profile
    V_,F_,o=[],[],0
    for n in('lionhorse','richard','richhead'):z=np.load(f'/tmp/s/mesh/{n}.npz');V_.append(z['v']);F_.append(z['f'].astype(np.int64)+o);o+=len(z['v'])
    v=np.vstack(V_).astype(float);f=np.vstack(F_);k=.335
    for x,s,z0 in((X(.45),1.41,.40),(X(.665),1.27,.12)):
        q=v*k*s;q=np.column_stack([-q[:,2]+x,np.minimum(q[:,1]+.06,2.62),q[:,0]*.9+z0]) if 0 else np.column_stack([q[:,2]+x,q[:,1]+.06,-q[:,0]*.9+z0]);D,_=field(c,q,f,np.zeros(len(q),int));c.F=np.minimum(c.F,D)
    for i,(u,z,t,p,fl,kd,h) in enumerate(((.06,.35,20,1,False,1,'helm'),(.115,.70,25,3,True,0,'coif'),(.170,.25,15,1,False,0,'helm'),(.235,.60,10,4,False,1,'coif'),(.300,.25,10,3,True,0,'helm'),(.615,.80,-10,4,True,2,'beard'),(.735,.30,-15,1,True,0,'helm'),(.785,.72,-20,3,False,2,'beard'),(.840,.25,-15,1,True,2,'helm'),(.895,.70,-20,4,True,0,'beard'),(.950,.30,-25,3,False,2,'helm'))):
        m=man(c,X(u),.05,z,1.16,t,act(A[p],fl,g),kd,g);hair(c,m,g,h)
        J=m.j;lo,hi=sorted((J['wrist.L'],J['wrist.R']),key=lambda q:q[1])
        c.ell(lo+V(0,.10,.12),(.24,.34,.05),.01);c.ell(lo+V(0,.10,.17),(.06,.06,.05),.01);c.tube([lo+V(.235*math.sin(t),.10+.335*math.cos(t),.15) for t in np.linspace(0,6.283,21)],.016,.003,1)
        d=V(g.uniform(-.45,.45),1,.05);d/=np.linalg.norm(d);L_=.75 if i%2 else 1.15;c.tube([hi-d*(.12 if i%2 else .9),hi+d*L_],[.034,.016],.003,2);c.tube([hi+d*.10+V(-.13,0,.02),hi+d*.10+V(.13,0,.02)],.02,.003,1) if i%2 else c.ell(hi+d*1.18,(.045,.13,.025),.004)
        if kd!=2:robe(c,m,g,.25,.95)
    # a hedge of spears and two standards in the air behind the riders
    for j in range(13):x=X(.345+.031*j)+g.normal()*.05;t=g.normal()*.13;c.tube([(x,.9,.0),(x+t*1.5,2.40,.02)],.024,.003,2);c.ell((x+t*1.55,2.44,.03),(.04,.09,.03),.004)
    for x,w_ in((X(.545),.75),(X(.40),-.65)):c.tube([(x,.6,.05),(x,2.46,.06)],.03,.003,2);c.sheet(np.array([[(x+w_*u,2.40-.55*v-.10*u+.05*math.sin(u*7),.08+.07*math.sin(u*9+v*2)) for v in np.linspace(0,1,7)] for u in np.linspace(0,1,17)]),.022,.004)
    fl=dict(arm=((-.6,.45,.6),(.7,-.2,.6)),fore=((-.9,-.3,.3),(.8,-.5,.3)),thigh=((.95,.15,.3),(.9,-.1,.4)),shin=((.8,-.55,.2),(1,-.1,.1)),root=(20,0,80),spine=(0,-8,6),head=(20,-10,0))
    for u,fz in((.42,False),(.56,True)):man(c,X(u),.10,.88,1.1,0,act(fl,fz,g),2,g)
    return finish(c,tris)
def low(n,d,tris=2600):
    """the same scene without undercuts, for the light version: only the height of the front face is kept"""
    m=np.load(f'{d}/rich{n}.npz');F=m['F'].astype(np.float32);h=float(m['c']);lo=m['lo'];zz=np.arange(F.shape[2])*h+lo[2];I=F<0;t=F.shape[2]-1-np.argmax(I[:,:,::-1],2);t=np.where(I.any(2),t,0)
    a=np.take_along_axis(F,t[...,None],2)[...,0];b=np.take_along_axis(F,np.minimum(t+1,F.shape[2]-1)[...,None],2)[...,0];H=zz[t]+h*np.clip(a/(a-b-1e-9),0,1);H=np.where(I.any(2),np.maximum(H,-.004),-.004);H=gaussian_filter(H,.9);gx,gy=np.gradient(H,h)
    c=Clay((lo[0],lo[1],-.03),(lo[0]+(F.shape[0]-1)*h,lo[1]+(F.shape[1]-1)*h,.14),h,.01);Z=np.arange(c.n[2])*h+c.lo[2];k=[min(c.n[i],F.shape[i]) for i in(0,1)];G=np.full((c.n[0],c.n[1]),-.004,np.float32);S=np.ones_like(G);G[:k[0],:k[1]]=H[:k[0],:k[1]];S[:k[0],:k[1]]=1/np.sqrt(1+gx**2+gy**2)[:k[0],:k[1]]
    c.F=((Z[None,None,:]-G[...,None])*S[...,None]).astype(np.float32);return c.mesh(tris,.10,keep=lambda p:p[:,2]>-.012)
if __name__=='__main__':
    import time;t=time.time();n=sys.argv[2];low_='low' in sys.argv;save('rich'+n+'low'*low_,low(n,sys.argv[1],3400 if n=='east' else 2600) if low_ else dict(west=west,east=east)[n](9000),sys.argv[1],.012);print(round(time.time()-t),'s')
