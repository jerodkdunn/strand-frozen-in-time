"""The four bronze battle panels on the column's pedestal: anatomical people dressed as sailors and officers, massed in deep relief and then flattened."""
from dress import *
from scipy.ndimage import map_coordinates
NAMES=('trafalgar','stvincent','nile','copenhagen')
def crew(c,P,at,s,turn,g,kind):
    m=Man(c,P,scale=s,at=(at[0],0,at[2]),turn=turn,sub=0,sex='male',age='young',muscle='averagemuscle');d=at[1]-min(m.j['foot.L'][1],m.j['foot.R'][1])-m.j['root'][1]*0
    return m
def figure(c,x,y,z,s,turn,P,kind,g):
    """kind 0 sailor in shirt and loose trousers, 1 officer in tailcoat, 2 bare to the waist"""
    v=shaped(sex='male',age='young',muscle='averagemuscle');v=(v-[0,v[base()[1]].reshape(-1,3)[:,1].min(),0])*s;_,j,_,_=pose(v,P);R=rot(turn);low=min((R@j[k])[1] for k in('foot.L','foot.R','toe1-1.L','toe1-1.R') if k in j);old=c.F;c.F=np.full_like(old,1e3)
    m=Man(c,P,scale=s,at=(x,y-low+.06*s,z),turn=turn,sub=0,sex='male',age='young',muscle='maxmuscle' if kind==2 else 'averagemuscle');J=m.j
    pads={3:.012,4:.012,5:.012,6:.012,8:.016,9:.014,10:.010} if kind==0 else {4:.010,8:.014,9:.014} if kind==2 else {3:.018,4:.018,5:.015,6:.015,8:.010,9:.012,10:.012};c.F=np.minimum(m.pad(pads,.010),m.body).astype(np.float32)
    sp=sleeve_folds(m,'L',.010)+sleeve_folds(m,'R',.010) if kind!=2 else [];sp+=[(J['lowerleg01.'+q],.13*s,(1,.3,.3),.0065) for q in'LR']+[((J['upperleg01.'+q]*.6+J['lowerleg01.'+q]*.4),.15*s,(1,-.5,.3),.0065) for q in'LR']+([(m.trunk([[u,1.18,.06]])[0],.14*s,(u*8,-.6,.2),.0065) for u in(-.1,.1)] if kind!=2 else [])
    c.folds(sp,.022)
    W=m.trunk([[.165*math.sin(a),1.04,.018+.120*math.cos(a)] for a in np.linspace(0,6.283,21)]);c.tube(W,.016*s,.006,2)
    if kind==1:
        for q in'LR':c.ell(m.at('clavicle.'+q,m.J[m.b['upperarm01.'+q]['head']]+V(0,.055,0)),V(.062,.022,.06)*s,.006);cu=J['wrist.'+q];e=J['lowerarm01.'+q];d=(cu-e)/np.linalg.norm(cu-e);c.tube([cu-d*.11*s,cu-d*.02*s],.055*s,.004,2)
        for u in(-1,1):
            c.tube(m.trunk([[u*.02,1.43,.11],[u*.06,1.30,.155],[u*.085,1.14,.150],[u*.12,1.02,.115]]),.014*s,.005,5)
            h=J['upperleg01.'+('L' if u>0 else 'R')];b=m.trunk([[u*.12,1.03,-.05],[u*.15,.95,-.09]]);k=J['lowerleg01.'+('L' if u>0 else 'R')];c.tube([b[0],b[1],(b[1]+k)/2+V(u*.03,.02,-.05),k+V(u*.04,.02,-.06)],np.array([.06,.075,.08,.06])*s,.02,5,flat=.45)
    # hair, or a hat
    H=lambda *p:m.at('head',p)
    c.frame(H(0,1.665,.035),m.G['head']);c.ell((0,.035*s,-.012*s),V(.082,.080,.098)*s,.006);c.frame()
    if kind==1:P_=[H(-.17,1.75,.03),H(-.09,1.80,.05),H(0,1.835,.055),H(.09,1.80,.05),H(.17,1.75,.03)];c.tube(P_,np.array([.020,.052,.075,.052,.020])*s,.006,6,flat=.55,axis=m.G['head']@V(0,0,1))
    elif g.random()<.6:c.tube([H(.0,1.74,-.10),H(.02,1.68,-.14),H(.03,1.58,-.13)],np.array([.03,.025,.012])*s,.01)
    else:c.tube([H(.088*math.sin(a),1.715,.030+.103*math.cos(a)) for a in np.linspace(0,6.283,15)],.013*s,.004,2)
    c.F=np.minimum(old,c.F);return m
def D(x,y,z=.1):return(x,y,z)
def poses(g):
    """a stock of actions, given as limb directions on the panel (x right, y up, z out)"""
    a=[]
    # hauling on a rope, leaning back
    a.append(dict(arm=((.9,.25,.3),(.8,.35,.3)),fore=((.9,.35,.2),(.9,.2,.3)),thigh=((-.35,-1,.35),(.55,-1,.1)),shin=((-.75,-1,-.1),(.05,-1,-.2)),root=(62,0,0),spine=(0,-14,0),head=(-20,6,0)))
    # pointing, sword in the other hand
    a.append(dict(arm=((-.9,.35,.3),(.35,-.9,.1)),fore=((-1,.35,.2),(.6,-.5,.5)),thigh=((-.35,-1,.25),(.25,-1,-.05)),shin=((-.1,-1,-.1),(.35,-1,-.2)),root=(-30,0,0),spine=(-8,0,0),head=(-25,6,0)))
    # kneeling to lift a wounded man
    a.append(dict(arm=((-.55,-.7,.5),(.1,-.8,.6)),fore=((-.8,-.4,.5),(-.6,-.5,.5)),thigh=((-.7,-.35,.7),(.15,-1,.2)),shin=((-.05,-1,-.1),(.95,-.25,-.3)),root=(-45,0,0),spine=(0,-26,0),head=(0,-14,0)))
    # ramming a gun: both arms forward
    a.append(dict(arm=((-.8,-.15,.55),(-.6,-.1,.8)),fore=((-1,.1,.25),(-1,.05,.3)),thigh=((-.6,-1,.3),(.4,-1,.0)),shin=((-.05,-1,-.15),(.7,-1,-.2)),root=(-60,0,0),spine=(0,-16,0),head=(0,6,0)))
    # firing or looking up, arm raised
    a.append(dict(arm=((-.35,.9,.25),(.75,-.55,.2)),fore=((-.1,1,.15),(.15,-.7,.6)),thigh=((-.2,-1,.15),(.28,-1,.05)),shin=((-.05,-1,-.1),(.12,-1,-.12)),root=(20,0,0),spine=(4,8,0),head=(-10,22,0)))
    # standing, hand to breast
    a.append(dict(arm=((-.35,-.93,.05),(.45,-.85,.1)),fore=((-.1,-.9,.4),(-.75,.15,.6)),thigh=((-.10,-1,.05),(.16,-1,.18)),shin=((-.02,-1,-.05),(.08,-1,-.1)),root=(15,0,0),spine=(0,0,4),head=(12,-6,0)))
    return a
def act(p,flip,g):
    f=-1 if flip else 1;w=lambda v:tuple((V(*v)*[f,1,1]+g.normal(size=3)*.06).tolist());i,k=(1,0) if flip else (0,1);o={}
    for q in('arm','fore','thigh','shin'):o[q+'.R']=w(p[q][i]);o[q+'.L']=w(p[q][k])
    o['hand.R']=(*o['fore.R'],0);o['hand.L']=(*o['fore.L'],0);o['curl.R']=o['curl.L']=(20,45,50,55,60);y,pi,r=p['root'];o['root']=(y*f,pi,r*f);y,pi,r=p['spine'];o['spine']=(y*f,pi,r*f);y,pi,r=p['head'];o['head']=(y*f+g.normal()*8,pi+g.normal()*5,r*f);return o
def panel(n,cell=.0165,tris=6500,sq=.42):
    g=np.random.default_rng(40+n);c=Clay((-2.2,-2.25,-.30),(2.2,2.25,1.25),cell,.04)
    # deck, a gun, and ropes behind; all depths are before flattening
    c.ell((0,0,-.20),(2.10,2.15,.17),0,box=.01);A=poses(g);S=1.14
    mast=g.uniform(-.9,.9);c.tube([(mast,-1.6,.02),(mast+.03,2.05,.02)],[.13,.10],.01,3);c.tube([(mast-1.1,1.25,.10),(mast+1.1,1.40,.10)],.055,.01,2)
    for i in range(5):
        for s in(-1,1):c.tube([(mast+s*.04,2.0,.02),(mast+s*(.45+.28*i),-.5,.02)],.022,.004,2)
    for j in range(9):y=1.6-.22*j;c.tube([(mast-(.1+.13*(j+1.5)),y,.03),(mast+(.1+.13*(j+1.5)),y,.03)],.014,.004,2)
    for k in range(3):    # torn sail and smoke
        x=g.uniform(-1.7,1.7);c.sheet([[(x+.5*u+.05*v,1.95-.95*v+.05*math.sin(u*9),.02+.10*math.sin(u*7+k)+.06*v) for v in np.linspace(0,1,7)] for u in np.linspace(-1,1,25)],.03)
    back=np.linspace(-1.68,1.68,7);kinds=[0,1,0,0,1,0,2]
    for i,x in enumerate(back):figure(c,x+g.normal()*.08,-1.05+.10*g.random(),.22,S*.98,g.uniform(-10,10),act(A[(i*2+n+4)%6],x>0,g),kinds[(i+n)%7],g)
    front=np.array([-1.40,-.35,.62,1.45])+g.normal(size=4)*.06;order=[[1,2,5,0],[3,5,2,1],[4,2,1,3],[5,1,2,4]][n]
    for i,x in enumerate(front):figure(c,x,-1.93,.66+.10*g.random(),S*1.06,0,act(A[order[i]],x>.1,g),[1,0,2,1][(i+n)%4],g)
    # a man down across the foreground, and a gun muzzle
    fl=dict(arm=((-.6,.45,.6),(.7,-.2,.6)),fore=((-.9,-.3,.3),(.8,-.5,.3)),thigh=((.95,.15,.3),(.9,-.1,.4)),shin=((.8,-.55,.2),(1,-.1,.1)),root=(20,0,80),spine=(0,-8,6),head=(20,-10,0));P=act(fl,n%2==1,g);x=[-.55,.5,-.2,.35][n];figure(c,x,-1.74,.74,S,0,P,2 if n%2 else 0,g)
    s=1 if n%2 else -1;c.tube([(s*2.0,-1.45,.62),(s*1.2,-1.36,.72)],[.21,.15],.01,2);c.tube([(s*1.24,-1.36,.72),(s*1.18,-1.36,.72)],.18,.01,2);c.cut('tube',[(s*1.05,-1.35,.73),(s*1.3,-1.36,.72)],[.085,.085],.004)
    for x_ in(-1.9,1.9):c.tube([(x_,-2.0,.3),(x_,-1.7,.3)],.10,.02) if 0 else None
    X,Y=[(np.arange(c.n[i])*c.c+c.lo[i]) for i in(0,1)];c.F=np.maximum(c.F,np.maximum(np.abs(X)[:,None,None]-2.05,np.abs(Y)[None,:,None]-2.10)).astype(np.float32)
    # flatten: the near half more than the far half, as a relief carver does
    d=Clay((-2.2,-2.25,-.14),(2.2,2.25,.56),cell,.04);z=np.arange(d.n[2])*d.c+d.lo[2];zs=np.clip(z/sq,-.29,1.24);k=(zs-c.lo[2])/c.c;i0=np.clip(k.astype(int),0,c.n[2]-2);f=(k-i0).astype(np.float32);G=c.F[:d.n[0],:d.n[1]][:,:,i0]*(1-f)+c.F[:d.n[0],:d.n[1]][:,:,i0+1]*f
    gx,gy,gz=np.gradient(G,d.c);d.F=(G/np.clip(np.sqrt(gx**2+gy**2+gz**2),.8,2.6)).astype(np.float32)
    for a,b in(((-2.1,-2.15),(2.1,-2.15)),((2.1,-2.15),(2.1,2.15)),((2.1,2.15),(-2.1,2.15)),((-2.1,2.15),(-2.1,-2.15))):d.tube([(*a,.02),(*b,.02)],.07,.01,2)
    d.F=np.maximum(d.F,(-.06-(np.arange(d.n[2])*d.c+d.lo[2]))[None,None,:]).astype(np.float32);d.crisp(1.3,.030,.010);return d.mesh(tris,.28,keep=lambda p:p[:,2]>-.035)
if __name__=='__main__':
    for i in(map(int,sys.argv[2:]) if sys.argv[2:] else range(4)):save(f'relief{i}',panel(i),sys.argv[1],.07)
