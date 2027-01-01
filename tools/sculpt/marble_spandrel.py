"""Marble Arch: the winged Victories in the angles of the great arch, and the keystone heads."""
from marble_relief import *
def victory(cell=.012,north=False):
    """the left-hand Victory of the park side, in profile, holding her wreath towards the keystone. Feet to head about 2.3 m on a slant"""
    c=Clay((-3.0,7.35,-.30),(-.35,9.72,.80),cell,.02);S=1.24
    P={'root':(40,-14,-22),'spine':(-12,8,2),'neck':(18,4,0),'head':(62,2,2),
       'arm.L':(.93,-.16,.36),'fore.L':(.92,.34,.10),'hand.L':(.8,.5,.1,0),'curl.L':(20,40,50,55,60),
       'arm.R':(-.86,-.44,.10),'fore.R':(-.86,-.42,.06),'hand.R':(-.9,-.3,.1,0),'curl.R':(15,30,35,40,45),
       'thigh.L':(.44,-.38,.80),'shin.L':(-.72,-.66,-.30),'foot.L':(-.55,-.8,.1),'thigh.R':(-.44,-.90,.06),'shin.R':(-.36,-.94,.0),'foot.R':(-.24,-.96,.2)}
    if north:P.update({'root':(14,-8,-22),'spine':(-4,4,6),'neck':(14,2,0),'head':(34,-2,4),'thigh.L':(-.12,-.93,.34),'shin.L':(-.50,-.86,-.10),'thigh.R':(-.46,-.88,.16),'shin.R':(-.44,-.90,-.08),'arm.R':(-.62,-.78,.12),'fore.R':(-.80,-.58,.10),'arm.L':(.90,-.30,.32),'fore.L':(.95,.24,.12)})
    m=body(c,P,S,(-2.13,8.76,.05));J=m.j;s=S;A=lambda *p:P0(*p)
    # wings: one sweeps down behind her, the other shows beyond her head
    w=Clay(c.lo,c.lo+(c.n-1)*c.c,cell,.02);feathers(w,[(-1.95,9.20),(-2.10,9.44),(-2.35,9.52),(-2.60,9.42)],[(-2.42,8.86),(-2.72,8.74),(-2.94,8.78),(-2.97,9.02)],-.03,.050)
    feathers(w,[(-1.60,9.20),(-1.44,9.44),(-1.25,9.50),(-1.08,9.45)],[(-1.38,9.06),(-1.18,9.10),(-1.00,9.16),(-.88,9.26)],-.045,.050,n=(10,9,8,7),arm=.04)
    # the skirt blown back along the straight leg, a second fall under the raised knee, and the sash streaming from her girdle
    c.F=np.full_like(c.F,1e3);kl_,kr_,fr_,hp_=J['lowerleg01.L'],J['lowerleg01.R'],J['foot.R'],J['root'];h_=J['upperleg01.R'];z_=lambda p,dx,dy,z:P0(p[0]+dx,p[1]+dy,z)
    ribbon(c,[z_(h_,.02,.10,.10),z_(kr_,.02,.16,.12),z_(kr_,-.03,-.18,.10),z_(fr_,-.02,.06,.07)],[(.12,.06,0),(.19,.11,0),(.22,.12,0),(.24,.13,0)],4,.060,.014,.4,.07,zig=1.3)
    ribbon(c,[z_(h_,.14,.02,.16),z_(kr_,.20,.18,.15),z_(kr_,.12,-.06,.11),z_(kr_,.02,-.28,.07)],[(.06,.02,0),(.13,.09,0),(.15,.11,0),(.13,.10,0)],3,.060,.014,1.4,.08,zig=1.5)
    ribbon(c,[z_(kl_,-.16,.02,.12),z_(kl_,-.20,-.16,.12),z_(kl_,-.31,-.33,.08)],[(.16,.05,0),(.16,.13,0),(.12,.12,0)],3,.050,.013,.6,.08,zig=1.4)
    ribbon(c,[(-2.12,9.00,.12),(-2.32,8.88,.14),(-2.58,8.66,.10),(-2.78,8.36,.06),(-2.87,8.10,.04)],[(.02,.05,0),(.04,.07,0),(.09,.08,0),(.10,.05,0),(.09,.03,0)],2,.050,.013,.2,.07,zig=1.5)
    ribbon(c,[(-2.10,8.96,.12),(-2.26,8.76,.15),(-2.48,8.52,.12),(-2.60,8.36,.12)],[(.03,.06,0),(.05,.06,0),(.09,.06,0),(.08,.03,0)],2,.05,.013,1.9,.06,zig=1.5)
    ribbon(c,[(-1.84,9.00,.16),(-1.70,8.91,.10),(-1.56,8.90,.05),(-1.40,8.97,.03)],[(.02,.04,0),(.03,.07,0),(.02,.07,0),(.01,.05,0)],2,.04,.012,.9,.03,zig=1.2)
    if north:   # the overfold of her tunic flies up in points round the hips
        h=J['root']
        for x,y,z,hw,q in((-.20,.06,.10,.13,.3),(-.02,.02,.17,.15,1.2),(.16,.03,.12,.12,2.2)):ribbon(c,[(h[0]+x*.75,h[1]+y+.24,h[2]+z*.8),(h[0]+x,h[1]+y+.08,h[2]+z+.05),(h[0]+x*1.5+.02,h[1]+y-.10,h[2]+z+.07)],[(hw*.6,.02,0),(hw,.03,0),(hw*1.35,.04,0)],2,.055,.013,q,.10,zig=1.6)
    back=c.F.copy()
    # the dress: thin and clinging over breast, hip and legs, cut into long folds
    skin=m.body
    if not north:shed(m,[9,10],J['lowerleg01.L'],J['foot.L'],J['lowerleg01.R'],J['foot.R']);skin=m.body
    D=m.pad({3:.012,4:.018,8:.020,9:.020,2:-.02,5:-.02,6:-.03,7:-.03,1:-.03,10:-.02},.012);T=gaussian_filter(np.clip(D,-.12,.12),.010/cell*1.0);c.F=T.astype(np.float32)
    hp,kl,kr,fl,fr=J['root'],J['lowerleg01.L'],J['lowerleg01.R'],J['foot.L'],J['foot.R'];hl,hr=J['upperleg01.L'],J['upperleg01.R'];nk,sl,sr=J['neck01'],J['upperarm01.L'],J['upperarm01.R']
    c.folds([(tuple(kr),.26,(-.42,-.90,0),.006),(tuple(seg(nk,hp,.45)),.16,(.55,.62,.2),.006)],.020)
    g=np.random.default_rng(3)
    for i in range(9):   # long ridges from the girdle down the leg
        u=i/8;a=hp+A(-.13+.25*u,.10,.17-.10*abs(u-.5));b=seg(hr,kr,.6)+A(-.09+.20*u,.02,.13);e=fr+A(-.16+.30*u,.10+.05*u,.06);c.score([a,seg(a,b,.6)+A(.012*math.sin(i*2.1),0,0),b,seg(b,e,.5)+A(.02*math.sin(i*1.7),0,0),e],.030,.020,.004,6,ridge=i%2==0)
    for i in range(6):   # folds swung round the raised thigh
        u=i/5;a=hp+A(.02+.05*u,.16-.20*u,.17);b=seg(hl,kl,.55)+A(.10-.04*u,.09-.20*u,.10);e=kl+A(-.02-.12*u,-.10-.02*u,.02);c.score([a,seg(a,b,.5)+A(.03,.02,.06),b,e],.026,.016,.004,6,ridge=i%2==0)
    c.F=np.minimum(c.F,back);c.F=np.where(gaussian_filter(np.isin(m.L,[1,2,5,6,7,10]).astype(np.float32),.9)>.5,np.minimum(c.F,skin),np.minimum(c.F,skin+.004)).astype(np.float32)
    # neckline, girdle knotted at her side, and the roll of cloth over the hip
    N=[m.trunk([p])[0] for p in (((-.150,1.24,.06),(-.08,1.20,.135),(.02,1.24,.150),(.09,1.33,.125),(.135,1.43,.04)) if not north else ((-.115,1.385,.085),(-.09,1.31,.130),(-.01,1.22,.155),(.10,1.17,.13),(.15,1.15,.06)))]
    for q in range(4):c.tube([p+A(.006*q,-.026*q,.006-.002*q) for p in N],.011*s,.003,5)
    B=[m.trunk([[.150*math.sin(a),1.12+.02*math.sin(a*2),.020+.128*math.cos(a)]])[0] for a in np.linspace(-1.9,1.9,15)]
    for q in(-.022,0,.022):c.tube([p+A(0,q*s,0) for p in B],.015*s,.004,3)
    for q in range(4):c.tube([m.trunk([[-.15,1.13-.02*q,.03]])[0],m.trunk([[-.05,1.05-.035*q,.145]])[0],m.trunk([[.08,.99-.04*q,.155]])[0],m.trunk([[.17,.97-.045*q,.06]])[0]],np.array([.012,.020,.020,.012])*s,.004,6)
    c.ell(m.trunk([[-.14,1.12,.075]])[0],A(.040,.034,.034)*s,.006)
    knot_hair(c,m,knot=(0,1.69,-.105),nl=10);W=J['wrist.L'];wreath(c,W+A(.17,.10,.02),.115,.030,n=10,tilt=.95)
    d=flatten(c,.74,z0=.03,depth=.42);dw=flatten(w,1.35,depth=.42);add(d,dw);return d
def fit(o,name,k):
    shade(o,'/tmp/s/ag/marble/out/r.jpg',k=k,photo=name)
def keystone(d):
    "the plain wedge behind each head"
    X,Y,Z=[(np.arange(d.n[i])*d.c+d.lo[i]) for i in(0,1,2)];w=np.interp(Y,[8.60,9.70],[.262,.345])[None,:,None];d.F=np.minimum(d.F,np.maximum(np.maximum(np.abs(X)[:,None,None]-w,Z[None,None,:]-.105),np.maximum(8.60-Y,Y-9.66)[None,:,None])).astype(np.float32);return d
def god(cell=.010):
    "river god: long face, wild wet hair, moustache and beard running to points"
    big=Clay((-.42,8.52,-.15),(.42,9.76,.95),cell,.02);c=Clay((-.42,8.52+44*cell,-.15),(.42,9.76,.95),cell,.02);S=3.0;P={'root':(0,0,0),'head':(0,-4,0)};m=body(c,P,S,(0,9.40-1.66*S+1.0*S,.0),sex='male',age='old');e=(m.j['eye.L']+m.j['eye.R'])/2;d=P0(0,9.43,.44)-e
    m=body(c,P,S,tuple(m.j['root']+d),sex='male',age='old');H=lambda *p:m.at('head',P0(*p));c.F=np.where(np.isin(m.L,[1,2]),m.body,.3).astype(np.float32)
    for g in(-1,1):c.tube([H(.006*g,1.668,.150),H(.028*g,1.680,.150),H(.052*g,1.668,.128)],np.array([.009,.010,.004])*S,.006,4);c.ell(H(.050*g,1.640,.118),P0(.020,.022,.016)*S,.03)
    big.F[:,44:44+c.n[1],:][:,:c.n[1]]=c.F[:,:big.n[1]-44];c=m.c=big;g=np.random.default_rng(5);m.F=None
    def lock(P,r,k=.004,gp=0.):c.tube(P,np.array([.55,1,1,.9,.6,.12])*r*S,k,4,gn=5,gd=.34,gp=gp,flat=.8,axis=(0,.1,1))
    for sd in(-1,1):
        for i in range(9):   # hair springs from the crown and falls beside the face
            u=i/8;x=sd*(.012+.050*u);a=[H(x*.5,1.765-.02*u,.135-.10*u),H(x*1.2,1.790-.03*u,.145-.09*u),H(sd*(.045+.050*u),1.775-.05*u,.130-.09*u),H(sd*(.078+.030*u),1.725-.10*u,.095-.06*u),H(sd*(.070+.035*u+.012*math.sin(i*2)),1.660-.13*u,.085-.05*u),H(sd*(.086+.030*u),1.610-.14*u,.080-.05*u)];lock(a,.0155,gp=i)
        for i in range(4):x=sd*(.004+.006*i);lock([H(x,1.612-.002*i,.158),H(sd*(.020+.004*i),1.610-.006*i,.156),H(sd*(.038+.004*i),1.594-.012*i,.140),H(sd*(.050+.004*i),1.570-.014*i,.122),H(sd*(.054+.003*i),1.545-.014*i,.112),H(sd*(.046+.005*i),1.520-.016*i,.112)],.0085,gp=i*2)
        for i in range(8):   # beard in twisted falls
            u=i/7;x=sd*(.006+.062*u);y=1.572+.055*u*u;w=.010*math.sin(i*2.3);lock([H(x,y,.140-.060*u*u),H(x*1.08+sd*.006,y-.035,.142-.055*u*u),H(x*.95+w,y-.075,.138-.05*u*u),H(x*.95-w,y-.120+.02*u,.130-.05*u),H(x*.80+w,y-.165+.05*u,.118-.045*u),H(x*.62-w,y-.205+.085*u,.105-.045*u)],.0120,gp=i*1.3)
    lock([H(0,1.578,.146),H(.004,1.550,.150),H(-.006,1.510,.146),H(.007,1.46,.136),H(-.005,1.415,.120),H(0,1.385,.108)],.0145)
    d=flatten(c,.60,depth=.46,z0=0);return keystone(d)
def lion(cell=.010):
    "the lion of the north side: the head of Landseer's bronze from Trafalgar Square, reduced, with two paws below"
    z=np.load('/tmp/s/scan/out/lion.npz');L=Clay.__new__(Clay);L.F=z['F'].astype(np.float32);L.lo=z['lo'].astype(float);L.c=float(z['c']);L.n=np.array(L.F.shape);k=.47;c=Clay((-.42,8.52,-.10),(.42,9.76,.80),cell,.02);X=np.stack(np.meshgrid(*[np.arange(n)*c.c+o for n,o in zip(c.n,c.lo)],indexing='ij'),-1);o=P0(-.03,2.36,1.42)
    q=(X-P0(0,9.40,.24))/k;q=q@rot(9,-6,0)+o;v=L.at(L.F,q.reshape(-1,3)).reshape(c.F.shape)*k;ins=((q>=L.lo)&(q<=L.lo+(L.n-1)*L.c)).all(-1);c.F=np.where(ins,v,.05).astype(np.float32);y=X[...,1];r=np.sqrt((X[...,0]/.36)**2+((y-9.34)/.42)**2);c.F=np.maximum(c.F,(r-1)*.33).astype(np.float32)
    for ring_,rr,m_ in((0,.30,20),(1,.345,24)):   # curls of the mane close the outline
        for i in range(m_):
            a=-.75+(math.pi+1.5)*i/(m_-1);p=P0(rr*math.cos(a)*1.0,9.33+rr*math.sin(a)*1.05,.20-.07*ring_);t=P0(math.cos(a),math.sin(a),0);n_=P0(-t[1],t[0],0)*(1 if math.cos(a)>0 else -1);c.tube([p-t*.045+(0,0,.03),p+(0,0,.045)+n_*.008,p+t*.035+n_*.024+(0,0,.03),p+t*.040+n_*.050,p+t*.018+n_*.056],[.016,.026,.024,.018,.006],.004,3,gn=3,gd=.34,gp=i,flat=.8,axis=(0,0,1))
    for g in(-1,1):
        for i in range(4):x=g*(.055+.058*i);c.tube([(x,9.0,.12),(x,8.88,.24-.012*abs(i-1.5)),(x*1.02,8.80,.25-.012*abs(i-1.5)),(x*1.02,8.74,.20)],[.034,.040,.038,.026],.008,4);c.tube([(x,8.765,.245),(x,8.735,.262),(x,8.708,.245)],[.012,.010,.003],.004,3)
    d=flatten(c,.66,depth=.46);return keystone(d)
def helm(cell=.010):
    "bearded head in a crested helmet, over the side arches of the north front"
    c=Clay((-.42,8.52,-.15),(.42,9.76,.90),cell,.02);S=2.45;P={'root':(0,0,0),'head':(0,-10,0)};m=body(c,P,S,(0,9,0),sex='male',age='old');e=(m.j['eye.L']+m.j['eye.R'])/2;m=body(c,P,S,tuple(m.j['root']+P0(0,9.06,.38)-e),sex='male',age='old');H=lambda *p:m.at('head',P0(*p));c.F=np.where(np.isin(m.L,[1,2]),m.body,.3).astype(np.float32);R=m.G['head']
    c.frame(H(0,1.715,.020),R);c.ell((0,.03*S,0),P0(.092,.115,.125)*S,.004);c.frame();c.tube([H(.098*math.sin(a),1.690+.012*math.cos(a),.028+.128*math.cos(a)) for a in np.linspace(-1.9,1.9,22)],.0095*S,.002,2)
    c.tube([H(0,1.715,.158),H(0,1.775,.153),H(0,1.84,.113),H(0,1.87,.04)],np.array([.010,.016,.019,.02])*S,.004,5,flat=.8,axis=(1,0,0))
    for g in(-1,1):c.tube([H(.012*g,1.712,.155),H(.045*g,1.732,.143),H(.078*g,1.708,.113)],.008*S,.004,5);c.tube([H(.075*g,1.70,.10),H(.082*g,1.655,.085),H(.078*g,1.615,.085)],np.array([.022,.020,.010])*S,.004,4,flat=.5,axis=(1,0,.2))
    for i in range(26):
        a=i*2.4;r=.012+.060*(i/26)**.6;x=r*math.cos(a);y=1.560+.052*math.sin(a)*(i/26)**.5-.01;p=H(x,y,.140-9*x*x);c.tube([p+P0(.018*math.cos(t+i),.018*math.sin(t+i),.004*t)*S for t in np.linspace(0,5,9)],np.linspace(.0085,.0035,9)*S,.002,2,gn=3,gd=.3)
    for g in(-1,1):c.tube([H(0,1.612,.158),H(.022*g,1.610,.154),H(.045*g,1.588,.135)],np.array([.008,.009,.003])*S,.002,4,gn=3,gd=.3)
    return keystone(flatten(c,.62,depth=.46))
def pair(north,cell=.011,mirror=True):
    d=victory(cell,north);n=2*int(round(-d.lo[0]/cell))+1;e=Clay((-(n-1)/2*cell,d.lo[1],d.lo[2]),((n-1)/2*cell-1e-6,d.lo[1]+(d.n[1]-1)*cell-1e-6,d.lo[2]+(d.n[2]-1)*cell-1e-6),cell,.02);k=int(round((d.lo[0]-e.lo[0])/cell));q=min(d.n[0],e.n[0]-k);e.F[k:k+q,:d.n[1],:d.n[2]]=d.F[:q];e.F=np.minimum(e.F,e.F[::-1]);return e
def fill(d,sx=1.21,sy=1.14,sz=1.40,fat=.014):
    """fit the pair to the measured angle of the arch: wider and taller from the outer top corner, fuller and standing farther out"""
    from scipy.ndimage import map_coordinates
    hi=d.lo+(np.array(d.n)-1)*d.c;I=np.argwhere(d.F<0)*d.c+d.lo;xo,yt=float(-I[:,0].min()),float(I[:,1].max());e=Clay((d.lo[0]-.02,yt-(yt-d.lo[1])*sy,d.lo[2]),(hi[0]+.02,yt+(hi[1]-yt)*sy,d.lo[2]+(hi[2]-d.lo[2])*1.25),d.c,.02);X,Y,Z=[np.arange(k)*e.c+l for k,l in zip(e.n,e.lo)]
    gx=np.sign(X)*(xo-(xo-np.abs(X))/sx);gx=np.where(np.abs(gx)*np.sign(X)*np.sign(gx)<0,0,gx);gy=yt-(yt-Y)/sy;gz=np.where(Z>0,Z/sz,Z)
    A,B,C=np.meshgrid((gx-d.lo[0])/d.c,(gy-d.lo[1])/d.c,(gz-d.lo[2])/d.c,indexing='ij');e.F=(map_coordinates(d.F,[A,B,C],order=1,mode='nearest')*1.12-fat*np.clip(Z/.05,0,1)[None,None,:]).astype(np.float32);print('angle filled',xo,yt);return e
WH=dict(vics=lambda:fill(pair(False)),vicn=lambda:fill(pair(True)),god=god,lion=lion,helm=helm)
if __name__=='__main__':
    for n in sys.argv[2:]:
        d=WH[n]();shade(d,f'/tmp/s/ag/marble/out/r_{n}.jpg',k=3 if n[:3]=='vic' else 6);t=11000 if n[:3]=='vic' else 3200;d.lo=d.lo-P0(0,8.6,0);save('marble_'+n,d.mesh(t,.20,keep=lambda p:p[:,2]>-.012),sys.argv[1],.03)
