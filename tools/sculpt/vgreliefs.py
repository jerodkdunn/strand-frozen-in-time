"""The small bronzes of the gardens: the two panels of Gordon's pedestal (Fortitude and Faith from a photograph by nicolasmonk; Charity and Justice, black with shade in every picture, largely guessed), its laurel swag,
the medallion of the Iraq and Afghanistan Memorial (Paul Day, 2017; the soldier, the smaller men and the wheel as far as photographs by dsmm show them), and the arms on Frere's pedestal. Photographs: Mapillary, CC BY-SA 4.0.
python3 vgreliefs.py <out folder> [name ...]"""
from dress import *
from vgtools import loft,fold,nrm
UP=V(0,1,0);FW=V(0,0,1)
from scipy.ndimage import gaussian_filter
def squash(c,k,z0,zmax):
    """press the modelling towards its back: what stood at z0+d now stands at d*k"""
    nz=int(math.ceil((zmax+.03)/c.c))+4;z=np.arange(nz)*c.c-.02;q=np.clip((z/k+z0-c.lo[2])/c.c,0,c.n[2]-1.001);i=q.astype(int);t=(q-i).astype(np.float32);F=c.F[:,:,i]*(1-t)+c.F[:,:,i+1]*t
    gz=np.gradient(F,axis=2)/c.c;gx,gy=[np.gradient(F,axis=a)/c.c for a in(0,1)];g=np.sqrt(gx*gx+gy*gy+gz*gz);F=gaussian_filter(F/np.maximum(g,.6),.6)
    c.F=F.astype(np.float32);c.lo=np.array([c.lo[0],c.lo[1],-.02],c.lo.dtype);c.n=type(c.n)(F.shape) if not isinstance(c.n,np.ndarray) else np.array(F.shape);return c
def plate(c,W,H,lip=.040,d=.040,b=.030):
    """the sunk ground of a panel with its sloping frame (b: the ledge the figures stand on)"""
    X,Y,Z=np.meshgrid(*[np.arange(n)*c.c+o for n,o in zip(c.F.shape,c.lo)],indexing='ij');e=np.minimum(W-np.abs(X),H-Y);h=.010+d*np.clip(1.12-e/lip,0,1);h=np.maximum(h,.010+.085*np.clip((b-Y)/.012,0,1))
    F=np.minimum(c.F,np.maximum(Z-h,-.012-Z)*.75);c.F=np.maximum(F,np.maximum(np.abs(X)-W,np.maximum(Y-H,-Y))).astype(np.float32)
def robe(c,m,s,at,top=1.10,foot=.02,w0=.15,w1=.22,n=11,amp=.020,seed=1,sway=0.,turn=0.):
    """a long gown falling from the waist in deep straight folds"""
    r=np.random.default_rng(seed).random(4)*6.28;x0,z0=at
    S=[(foot,w1,.155),(.25,w1*.92,.15),(.55,(w0+w1)*.5,.145),(.85,w0*1.12,.135),(top,w0,.115)]
    f=lambda a,y:(amp/s)*np.clip((top+.02-y/s)/.45,0,1)*(np.sin(n*a+r[0]+turn*y)+.5*np.sin(1.9*n*a+r[1]))*.6
    loft(c,[(y*s,x0+sway*s*(1-y/top)**1.5,z0,w*s,d*s*1.15,d*s) for y,w,d in S],disp=lambda a,y:f(a,y)*s,k=.01)
def bodice(c,m,neck=True):
    """the gathered top of a gown over the breast"""
    q=lambda x,y,z=.17:m.trunk([[x,y,z]])[0];s=m.s
    for g in(-1,1):c.ell(q(g*.062,1.245,.085),(.066,.062,.060),.02)
    c.ell(q(0,1.19,.06),(.105,.075,.062),.03)
    if neck:
        for t in(0,1):fold(c,[q(math.sin(a)*(.118+.012*t),1.400-(.088+.020*t)*math.cos(a)**2,.06+.085*math.cos(a)) for a in np.linspace(-1.35,1.35,17)],.010,.007,.014,e=(.05,.05))
    for i in range(9):x=-.12+.03*i;fold(c,[q(x*.85,1.285,.14),q(x*1.0,1.20,.16),q(x*.62,1.07,.15)],.0075,.005,.011,e=(.35,.1))
def pair(kind,cell=.0042,tris=5600):
    W,H,s=.418,1.316,.748;c=Clay((-.47,-.03,-.26),(.47,1.34,.30),cell,.03);L=-.190;R=.180
    if kind=='faith':
        m=Man(c,{'thigh.R':(-.06,-1,.02),'foot.R':(-.3,-.35,1),'thigh.L':(.10,-1,.14),'shin.L':(.02,-1,-.10),'foot.L':(.3,-.35,1),'arm.R':(-.18,-.95,.10),'fore.R':(-.16,-.95,.16),'hand.R':(-.05,-.9,.3,0),'arm.L':(.22,-.95,.12),'fore.L':(.14,-.90,.30),'hand.L':(.3,-.7,.4,0),'head':(0,-2,2)},scale=s,at=(L,.020,0),sex='female',age='young')
        J=m.j;c.F=np.minimum(c.F,smooth_cloth(m,m.pad({3:.014,4:.018,5:.006,8:.01,2:.0}),.006)).astype(np.float32);robe(c,m,s,(L,.0),top=1.02,w0=.145,w1=.25,n=8,amp=.030,seed=5,sway=.03,turn=2.)
        # bodice, belt, the shawl knotted about the hips, puffed short sleeves with their bands
        w=m.trunk([[0,1.06,0]])[0];c.tube([w+V(.102*math.sin(a),0,.082*math.cos(a)) for a in np.linspace(0,6.283,25)],.0095,.002,2,flat=1.7,axis=UP)
        q=lambda x,y,z=.17:m.trunk([[x,y,z]])[0]
        bodice(c,m)
        for i in range(3):fold(c,[q(.15-.02*i,1.02-.035*i,.10),q(.04,.965-.035*i,.17),q(-.10,.86-.030*i,.17),q(-.20,.77-.02*i,.10)],.017,.008,.022,e=(.2,.2))   # the sash across her hips
        for i in range(7):t=i/6;a=q(.13-.30*t,1.00-.20*t,.16);fold(c,[a+V(0,.008,0),a+V(-.022,-.062,.022)],.010,.005,.012,e=(.3,.3))
        for i in range(4):fold(c,[q(.19,.90-.03*i,.08),q(.13,.80-.035*i,.17),q(.02,.765-.03*i,.20),q(-.09,.80-.02*i,.18)],.015,.007,.020,e=(.15,.2))     # the overskirt looped up under it
        for i,(x0,x1) in enumerate(((.10,.20),(.02,.10),(-.06,-.02),(-.12,-.13),(-.17,-.24))):fold(c,[q(x0,.72,.17),q(x0*.5+x1*.5-.02,.42,.22),q(x1,.06,.27)],.030,.012,.034,e=(.3,.1))
        for g,sd in((1,'L'),(-1,'R')):
            h,e=J['upperarm01.'+sd],J['lowerarm01.'+sd];c.ell(seg(h,e,.32)+V(g*.004,.010,0),(.050,.056,.050),.02);d=nrm(e-h)
            for f in(.55,.68):p=seg(h,e,f);c.tube([p+V(math.sin(a)*.037,0,math.cos(a)*.037) for a in np.linspace(0,6.283,15)],.0065,.002,2)
        b=m.trunk([[0,1.38,.10]])[0];fold(c,[b+V(x,.10*x*x*9-.02,-.5*x*x) for x in np.linspace(-.075,.075,9)],.010,.006,.016,e=(.1,.1))
        hands(c,m,(7,1,2));Hd=lambda x,y,z:m.at('head',(x,y,z))
        for g in(-1,1):    # the wings of her cap, spread behind the neck in three ranks of feathers
            b=Hd(g*.060,1.60,.02);b[2]=-.045
            for r in range(3):
                for i in range(5):
                    a=math.radians(-28+24*i);l=(.150-.032*r)*(1-.05*abs(i-2));d=V(g*math.cos(a),math.sin(a),0);u=V(0,1,0);z=V(0,0,.022*r);c.tube([b+d*.020+z,b+d*l*.55+u*.016+z,b+d*l+u*.046-V(g*.012,0,0)+z],[.017,.022,.013],.0015,4,flat=.45,axis=FW)
        c.ell(Hd(0,1.655,.035),(.062,.066,.078),.006);c.tube([Hd(math.sin(a)*.080,1.642,.045+math.cos(a)*.105) for a in np.linspace(-1.6,1.6,15)],.0075,.002,2);c.tube([Hd(0,1.66,.13),Hd(0,1.735,.06),Hd(0,1.70,-.05)],[.006,.012,.006],.004,4)
        for g in(-1,1):c.tube([Hd(g*.066,1.63,.06),Hd(g*.074,1.56,.045),Hd(g*.085,1.48,.05),Hd(g*.07,1.42,.08)],[.014,.016,.013,.004],.004,4)   # her hair
        # sword to the ground at her right, shield before her at her left under a rolled scroll
        p=J['finger3-1.R'];q=V(-.120,.020,.20);d=nrm(q-p);c.tube([p-d*.06,q],[.014,.012],.002,2,flat=1.5,axis=nrm(np.cross(d,FW)));c.tube([p-d*.05,q],.006,.001,2,off=(0,0,0)) if False else None;c.tube([p+V(-.055,.012,.010),p+V(.050,-.020,.010)],.011,.002,2);c.ell(p-d*.075,(.018,)*3,.003)
        c.tube([(-.385,.355,.03),(-.33,.36,.09),(-.285,.325,.11),(-.245,.285,.09)],[.022,.020,.014,.008],.004,4)
        T=np.array([[-.012,.590],[.142,.545],[.145,.295],[.02,.075],[-.017,.045],[-.110,.064],[-.108,.27],[-.128,.40]])[:,:];X=.02
        T=np.array([[-.02,.59],[.142,.545],[.145,.295],[-.005,.042],[-.110,.062],[-.128,.40]])
        g=np.stack(np.meshgrid(*[np.arange(n)*c.c+o for n,o in zip(c.F.shape,c.lo)],indexing='ij'),-1);x,y=g[...,0]-X,g[...,1];dd=-np.full(x.shape,9.)
        for i in range(len(T)):a,b=T[i],T[(i+1)%len(T)];n=np.array([-(b-a)[1],(b-a)[0]]);n=n/np.linalg.norm(n);dd=np.maximum(dd,(x-a[0])*n[0]+(y-a[1])*n[1])
        zc=.190-1.0*x*x-.25*(y-.3)**2;F=np.maximum(dd,np.maximum(g[...,2]-zc-.014,-.12-g[...,2]));F2=np.maximum(np.abs(dd+.008)-.008,np.abs(g[...,2]-zc)-.021);c.F=np.minimum(c.F,np.minimum(F,F2)).astype(np.float32);c.tube([(-.03,.600,.205),(.145,.560,.200)],.030,.004,2)
        g=np.random.default_rng(7)
        for i in range(8):
            y=.505-.043*i;w=.085-.008*abs(i-3);x=-w-.01*(i>5)
            while x<w-.012:l=g.uniform(.008,.018);c.tube([(.008+x,y-.12*x,.206-1.0*(x-.012)**2-.25*(y-.3)**2),(.008+x+l,y-.12*(x+l)+g.uniform(-.006,.006),.206-1.0*(x+l-.012)**2-.25*(y-.3)**2)],.0042,.001,2);x+=l+.009
    # ---- Faith, and on the other panel Justice: veiled, upright, her gown in straight flutes
    just=kind!='faith'
    f=Man(c,{'thigh.R':(-.05,-1,.02),'foot.R':(-.3,-.35,1),'thigh.L':(.06,-1,.08),'foot.L':(.3,-.35,1),'arm.R':(-.18,-.97,.05),'fore.R':(.20,-.85,.45) if not just else (-.05,-.75,.65),'hand.R':(.2,-.9,.3,0),'arm.L':(.34,-.90,.25) if not just else (.25,-.95,.1),'fore.L':(-.30,.92,.22) if not just else (.05,.62,.78),'hand.L':(-.1,1,.1,0),'head':(22,5,-3)},scale=s*.985,at=(R,.020,-.01),sex='female',age='young')
    c.F=np.minimum(c.F,smooth_cloth(f,f.pad({3:.014,4:.016,5:.016,6:.012,8:.01}),.006)).astype(np.float32);robe(c,f,s,(R,-.01),top=1.30,w0=.150,w1=.215,n=14,amp=.026,seed=8)
    bodice(c,f,False);Hd=lambda x,y,z:f.at('head',(x,y,z));hands(c,f,(7,1,2))
    if not just or True:
        nu,nv=81,40;Q=np.zeros((nu,nv,3))
        for i in range(nu):
            u=i/(nu-1)*2-1;a=u*2.45+math.pi
            for j in range(nv):
                q=j/(nv-1);h=Hd(math.sin(a)*.090,1.690-.10*q*3 if q<.33 else 1.59,.030+math.cos(a)*.108);top=Hd(0,1.765,.02)
                if q<.33:w=q/.33;p=top*(1-w**.5)+h*w**.5;p[1]=top[1]+(h[1]-top[1])*w**1.6
                else:w=(q-.33)/.67;o=V(math.sin(a),0,math.cos(a));e=V(R,0,-.01)+o*V(.255,0,.20)*s*(1+.10*w)+V(0,h[1]*(1-w)+.05*w,0);k=min(1,w*4);p=h*(1-k)+e*k;p[1]=e[1];p=p+o*.010*w*math.sin(9*a+1)
                Q[i,j]=p
        c.sheet(Q,.009,.004)
    for i in range(6):x=-.055+.022*i;q=f.trunk([[x*1.2,1.36,.12]])[0];fold(c,[q,q+V(.006*math.sin(i),-.14,.006),q+V(.0,-.30,.0)],.009,.005,.012,e=(.2,.3))
    if just:    # sword held upright and scales: guessed
        p=f.j['finger3-1.L'];c.tube([p+V(0,-.06,0),p+V(.004,.27,-.02)],[.014,.010],.002,2);c.tube([p+V(-.045,.02,0),p+V(.045,.02,0)],.008,.002,2);q=f.j['finger3-1.R'];c.tube([q+V(-.05,-.02,.01),q+V(.05,-.02,.01)],.005,.001,2)
        for g in(-1,1):c.tube([q+V(g*.05,-.02,.01),q+V(g*.05,-.15,.01)],.0035,.001,2);c.ell(q+V(g*.05,-.155,.01),(.030,.009,.026),.002)
        m=Man(c,{'thigh.R':(-.06,-1,.06),'foot.R':(-.3,-.35,1),'thigh.L':(.08,-1,.02),'foot.L':(.3,-.35,1),'arm.R':(-.25,-.92,.10),'fore.R':(.62,.10,.72),'hand.R':(.8,.1,.4,0),'arm.L':(.25,-.95,.10),'fore.L':(.05,-.80,.55),'hand.L':(.05,-.9,.3,0),'head':(-10,-8,6)},scale=s*.985,at=(L+.02,.020,-.01),sex='female',age='young')
        c.F=np.minimum(c.F,smooth_cloth(m,m.pad({3:.014,4:.016,5:.014,6:.008,8:.01}),.006)).astype(np.float32);robe(c,m,s,(L+.02,-.01),top=1.06,w0=.15,w1=.23,n=9,amp=.028,seed=3,turn=1.5);bodice(c,m);hands(c,m,(7,1,2));shell_head(m,n=70,L=.05,seed=3)
        e=m.j['wrist.R'];b=Man(c,{'thigh.R':(-.2,-.5,.8),'shin.R':(0,-.9,.2),'thigh.L':(.3,-.5,.8),'shin.L':(0,-.9,.2),'arm.R':(.3,-.2,.9),'fore.R':(.5,.5,.6),'arm.L':(.5,.3,.8),'fore.L':(.3,.7,.5),'head':(20,0,0)},scale=.62,at=(L-.055,.575,.085),turn=70,sex='male',age='baby');c.F=np.minimum(c.F,smooth_cloth(b,b.body-.004,.004)).astype(np.float32);hands(c,b,(1,7))
        
        t=b.trunk([[0,1.1,0]])[0] if False else V(-.232,.775,.135);c.tube([t+V(-.012,.085,0),t,t+V(.030,-.10,.0),t+V(.045,-.17,-.02)],[.040,.060,.056,.030],.012,5)
        for i in range(5):fold(c,[t+V(-.055+.006*i,.07-.045*i,.030),t+V(.0+.006*i,.045-.045*i,.062),t+V(.062+.004*i,.055-.05*i,.030)],.008,.004,.012,e=(.2,.2))
        b=Man(c,{'thigh.R':(-.06,-1,.1),'thigh.L':(.06,-1,-.05),'arm.R':(-.2,-.9,.3),'fore.R':(.2,-.6,.8),'arm.L':(.5,.6,.5),'fore.L':(.2,.9,.3),'head':(30,-18,0)},scale=.56,at=(-.005,.020,.125),turn=25,sex='male',age='child');c.F=np.minimum(c.F,smooth_cloth(b,b.pad({3:.014,4:.02,5:.01,8:.02,9:.004}),.006)).astype(np.float32);loft(c,[(.24,-.005,.128,.098,.080,.070),(.36,-.005,.126,.080,.066,.056),(.46,-.005,.124,.070,.060,.050),(.55,-.005,.122,.074,.060,.050),(.625,-.005,.120,.070,.046,.044),(.66,-.005,.120,.034,.034,.034)],disp=lambda a,y:.009*np.clip((.47-y)/.2,0,1)*np.sin(9*a+1),k=.008);c.tube([V(-.005+.074*math.sin(a),.462,.124+.064*math.cos(a)) for a in np.linspace(0,6.283,25)],.007,.002,2);hands(c,b,(1,7));shell_head(b,n=50,L=.05,seed=5)
    squash(c,.52,-.10,.20);plate(c,W,H);return c.mesh(tris,.05)
def faith():return pair('faith')
def justice():return pair('justice')
def swag(cell=.0042,tris=2200):
    """one side of the garland about the cap, with half its corner knots and ribbons"""
    c=Clay((-.74,-.08,.34),(.74,.42,.76),cell,.02);g=np.random.default_rng(2);P=spline(np.array([(-.535,.300,.525),(-.42,.20,.560),(-.24,.085,.605),(0,.045,.620),(.24,.085,.605),(.42,.20,.560),(.535,.300,.525)]),12);S=np.r_[0,np.cumsum(np.linalg.norm(np.diff(P,axis=0),axis=1))];at=lambda q:np.array([np.interp(q,S,P[:,i]) for i in range(3)]);c.tube(P,[.036]*len(P),.01,1)
    def leaf(p,d,o,l,w):
        x=np.cross(o,d);c.sheet(np.array([[p+d*l*u+x*w*v*math.sin(min(1,u*.97+.09)*3.1)+o*(.016*math.sin(u*3.1)-.010*abs(v)-.012*u*u) for v in(-1,-.5,0,.5,1)] for u in np.linspace(0,1,8)]),.006,.0015)
    L=S[-1];N=12
    for i in range(N+1):
        q=L*i/N;t=q/L*2-1;s_=1 if t<0 else -1;p=at(q);d=nrm(at(min(L,q+.01))-at(max(0,q-.01)))*s_;z=nrm(V(p[0]*.3,0,1));y=np.cross(d,z)
        for k in range(6):
            a=k*1.047+i*.55+g.uniform(-.2,.2);o=y*math.sin(a)+z*math.cos(a)
            if o[2]>-.6:leaf(p+o*.034-d*.045,nrm(d+o*.10+y*g.uniform(-.25,.25)),o,g.uniform(.115,.140),.026)
        if i%3==0:
            for k in range(3):a=g.uniform(-1.2,1.2);o=y*math.sin(a)+z*math.cos(a);c.ell(p+o*.060,(.013,)*3,.002)
    for s in(-1,1):      # the corner: a bow, its forked ends blown inward, and the bunch hanging over the angle
        k=V(s*.545,.315,.530);c.ell(k,(.040,.034,.040),.01)
        for Q,w in(([(0,.00,.01),(-.05,.060,.045),(-.13,.030,.060),(-.20,.040,.050),(-.255,.065,.045)],.030),([(-.01,.02,.01),(-.055,.062,.02),(-.10,.030,.03),(-.05,.000,.04),(0,.0,.03)],.024),([(0,.02,.0),(.03,.075,.02),(.06,.05,.02),(.02,.0,.03)],.022)):
            Q=spline(np.array([k+V(s*a,b,z) for a,b,z in Q]),5);n=len(Q);c.sheet(np.array([[q+V(0,1,.35)*w*v*(.5+.5*min(1,i/4))-V(s*-1,0,0)*(.030*(1-abs(v)) if i==n-1 and w>.029 else 0) for v in(-1,-.4,0,.4,1)] for i,q in enumerate(Q)]),.006,.002)
        b=V(s*.58,.27,.565);d=nrm(V(s*.25,-1,.25))
        for i in range(3):
            for k in range(5):a=k*1.257+i*.6;y=nrm(np.cross(d,V(0,0,1)));z=np.cross(d,y);o=y*math.sin(a)+z*math.cos(a);leaf(b+d*.055*i+o*.018,nrm(d+o*.25),o,.115,.024)
        c.tube([b-d*.02,b+d*.18],[.030,.010],.01,2)
    return c.mesh(tris,.10)
def medal(cell=.0068,tris=7600):
    R=.935;c=Clay((-1.0,-1.0,-.50),(1.0,1.0,.75),cell,.03)
    def man(P,at,s,turn,seed,helmet=True,pack=True,rifle=None):
        m=Man(c,P,scale=s,at=at,turn=turn,sex='male',age='young',muscle='averagemuscle');J=m.j;c.F=np.minimum(c.F,smooth_cloth(m,m.pad({3:.085*s,4:.065*s,5:.055*s,6:.045*s,8:.070*s,9:.062*s,10:.03*s,2:.02*s}),.010)).astype(np.float32);c.folds([(J['lowerarm01.'+q],.09*s,(1,.5,.2),.020*s) for q in'LR']+[(J['lowerleg01.'+q],.11*s,(1,.4,.2),.024*s) for q in'LR']+[(J['foot.'+q]+V(0,.08*s,0),.08*s,(1,.3,.1),.022*s) for q in'LR'],.018*s+.004);hands(c,m,(7,1));H=lambda x,y,z:m.at('head',(x,y,z));q0=(c.off.copy(),c.R.copy());c.frame(H(0,1.668,.045),m.G['head']);c.ell((0,.010*s,0),(.108*s,.098*s,.132*s),.004);c.ell((0,-.028*s,.002*s),(.118*s,.014*s,.144*s),.006*s);c.cut('ell',(0,-.10*s,.09*s),(.085*s,.065*s,.11*s),.004);c.frame(*q0)
        if pack:p=m.trunk([[0,1.30,-.19]])[0];c.frame(p,rot(turn));c.ell((0,0,0),(.17*s,.22*s,.11*s),.02*s,box=.04*s);c.frame(*q0)
        for g in(-1,1):p=m.trunk([[g*.085,1.20,.17]])[0];c.ell(p,(.055*s,.075*s,.04*s),.01*s,box=.015*s)
        if rifle:gun(m,rifle,s)
        return m
    def gun(m,A,s):
        a,b=[np.array(q,float) for q in A];d=nrm(b-a);y=nrm(UP-d*d[1]);L=np.linalg.norm(b-a);c.tube([a,a+d*L*.30],[.030*s,.036*s],.004,2,flat=1.5,axis=y);c.tube([a+d*L*.28,a+d*L*.62],[.034*s,.032*s],.004,2,flat=1.3,axis=y);c.tube([a+d*L*.6,b],[.014*s,.011*s],.003,2);c.tube([a+d*L*.42,a+d*L*.42-y*.15*s-d*.03*s],[.022*s,.018*s],.004,2);c.tube([a+d*L*.34+y*.055*s,a+d*L*.55+y*.055*s],.020*s,.004,2)
    # the near man, cut by the rim: helmet, goggles and scarf, looking away to the left
    s=2.70;big=Man(c,{'arm.R':(-.30,-.90,.10),'arm.L':(.15,-.95,.10),'head':(-6,-4,0),'neck':(-4,0,0)},scale=s,at=(.56,-4.24,-.10),turn=-64,sex='male',age='young',muscle='averagemuscle');J=big.j
    c.F=np.minimum(c.F,smooth_cloth(big,big.pad({3:.05,4:.03,2:.014}),.010)).astype(np.float32);H=lambda x,y,z:big.at('head',(x,y,z));q0=(c.off.copy(),c.R.copy());G=big.G['head']
    c.frame(H(0,1.655,.036),G);c.ell((0,.014*s,0),(.112*s,.101*s,.140*s),.006);c.cut('ell',(0,-.125*s,.115*s),(.13*s,.100*s,.15*s),.008);c.cut('ell',(0,-.165*s,-.02*s),(.15*s,.10*s,.11*s),.01);c.frame(*q0);c.F=np.where((big.L==1)&(c.F>big.body),np.minimum(c.F,big.body),c.F).astype(np.float32)
    c.tube([H(math.sin(a)*.116,1.632-.040*max(0,min(1,(abs(a)-.9)/.6)),.036+math.cos(a)*.148) for a in np.linspace(-2.9,2.9,33)],.018,.004,2)
    for g in(-1,1):c.ell(H(g*.034,1.598,.128),(.060,.048,.046),.012);c.tube([H(g*.060,1.598,.115),H(g*.086,1.590,.05),H(g*.088,1.588,-.03)],.018,.004,3,flat=1.5,axis=UP);c.ell(H(g*.082,1.575,.035),(.055,.085,.085),.012,box=.02);c.tube([H(g*.083,1.55,.05),H(g*.066,1.50,.085),H(g*.02,1.492,.125)],.013,.004,4)
    for i in range(4):y=1.475-.022*i;r=.082+.010*i;fold(c,[big.at('neck01',(math.sin(a)*r,y+.012*math.sin(a*2+i),.022+math.cos(a)*r)) for a in np.linspace(-1.9,1.9,21)],.050,.024,.060,e=(.1,.1))      # the scarf
    c.tube([(.20,-.28,.40),(.10,-.50,.42),(-.02,-.78,.38)],[.030,.026,.020],.006,4);c.tube([(.24,-.34,.42),(.13,-.56,.44),(.03,-.80,.40)],[.016,.014,.012],.004,4)
    for x,y,a in((.30,-.55,.07),(.46,-.44,.06),(.22,-.68,.06)):c.ell((x,y,.36),(a,a*1.3,.10),.012,box=.02)
    c.tube([H(math.sin(a)*.119,1.668-.030*max(0,min(1,(abs(a)-.9)/.6)),.036+math.cos(a)*.146) for a in np.linspace(-2.9,2.9,33)],.012,.006,2);c.tube([H(0,1.768,.03),H(.06,1.747,.03),H(.105,1.69,.03)],.012,.004,2)
    # the wheel of the vehicle beside him, half beyond the rim, and a smaller one
    for w,k in((V(.90,-.66,.54),1.0),(V(.20,-.79,.56),.21)):
        for r,t in((.44,.055),(.345,.030),(.25,.050),(.10,.05)):c.tube([w+V(math.cos(a)*r*k,math.sin(a)*r*k,0) for a in np.linspace(0,6.283,49)],t*(k if k==1 else k*1.3),.004,1)
        c.ell(w-V(0,0,.05),(.47*k,.47*k,.07),.01)
        if k==1:
            for i in range(40):a=i*.1571;c.ell(w+V(math.cos(a)*.485,math.sin(a)*.485,.01),(.020,.018,.05),.004,box=.006,ypr=(0,0,math.degrees(a)))
    # his section: one kneeling up to fire, one at his shoulder, more ahead of them
    man({'thigh.R':(-.2,-.55,.80),'shin.R':(0,-1,-.25),'thigh.L':(.1,-.95,-.35),'shin.L':(0,-.75,-.70),'spine':(0,-12,0),'arm.R':(.1,-.55,.80),'fore.R':(.1,.25,.95),'arm.L':(-.1,-.45,.90),'fore.L':(-.1,.30,.92),'head':(0,-5,0)},(-.03,-.78,.16),.62,-76,1,pack=False,rifle=((-.09,-.04,.26),(-.66,-.11,.32)))
    man({'thigh.R':(-.1,-.9,.35),'shin.R':(0,-.95,-.25),'thigh.L':(.1,-1,-.2),'shin.L':(0,-.9,-.45),'arm.R':(-.2,-.8,.4),'fore.R':(.3,.0,.9),'arm.L':(.2,-.7,.6),'fore.L':(-.3,.1,.9),'spine':(0,-8,0)},(.00,-.84,-.06),.56,-60,2,pack=False,rifle=((-.02,-.20,.06),(-.50,-.25,.12)))
    man({'thigh.R':(-.1,-.7,.65),'shin.R':(0,-1,-.1),'thigh.L':(.1,-.9,-.35),'shin.L':(0,-.75,-.65),'arm.R':(-.1,-.6,.7),'fore.R':(.1,.1,.95),'arm.L':(.1,-.5,.8),'fore.L':(-.1,.2,.95),'spine':(0,-14,0)},(-.34,-.66,.04),.46,-74,3,rifle=((-.34,-.16,.10),(-.74,-.20,.14)))
    man({'thigh.R':(-.1,-1,-.3),'shin.R':(0,-.85,-.5),'thigh.L':(.1,-.9,.45),'shin.L':(0,-1,-.1),'arm.R':(-.2,-.8,.4),'fore.R':(.3,-.4,.85),'arm.L':(.2,-.8,.5),'fore.L':(-.3,-.3,.9),'spine':(0,-10,0)},(-.62,-.44,-.14),.32,-72,4,rifle=((-.60,-.10,-.06),(-.80,-.14,-.04)))
    # the ground: low broken ridges, a wall behind
    g=np.random.default_rng(3)
    for i in range(16):y=-.36-.036*i-(i%3)*.01;x=g.uniform(-.8,-.1);l=g.uniform(.15,.4);c.tube([(x-l,y+g.uniform(-.02,.02),-.14+.018*i),(x,y+.02,-.12+.018*i),(x+l,y+g.uniform(-.02,.02),-.14+.018*i)],[.010,.030,.010],.03,4)
    squash(c,.25,-.20,.23);F=c.F;c.F=np.maximum(F,(np.arange(F.shape[2])*c.c+c.lo[2]-.215)[None,None,:]).astype(np.float32);X,Y=np.meshgrid(np.arange(F.shape[0])*c.c+c.lo[0],np.arange(F.shape[1])*c.c+c.lo[1],indexing='ij');r=np.hypot(X,Y)
    Z=(np.arange(c.F.shape[2])*c.c+c.lo[2])[None,None,:];c.F=np.minimum(c.F,np.abs(Z)-.012).astype(np.float32);c.tube([(math.cos(a)*(R-.010),math.sin(a)*(R-.010),.012) for a in np.linspace(0,6.2832,73)],.012,.002,1);c.F=np.maximum(c.F,(r-R)[...,None]).astype(np.float32);return c.mesh(tris,.10)
def arms(cell=.0040,tris=1800):
    """a bronze achievement of arms: shield, crest and mantling; the charges cannot be read in the photographs"""
    c=Clay((-.22,-.44,-.03),(.22,.44,.10),cell,.02);c.ell((0,-.02,.0),(.105,.150,.042),.006);c.tube([(math.sin(a)*.108,-.02+.153*math.cos(a),.016) for a in np.linspace(0,6.283,37)],.012,.003,1)
    c.tube([(-.07,.05,.040),(.07,-.05,.044)],.013,.003,3,flat=.5,axis=FW);[c.ell(p,(.018,.020,.012),.003) for p in((.045,.055,.040),(-.045,-.075,.040))]
    c.ell((0,.170,.018),(.046,.052,.040),.006);c.tube([(-.05,.215,.02),(0,.226,.045),(.05,.215,.02)],.013,.003,3);c.tube([(0,.225,.02),(.0,.285,.025),(.012,.34,.018)],[.022,.030,.006],.004,4);[c.tube([(g*.008,.245,.022),(g*.040,.29,.018),(g*.030,.325,.012)],[.012,.012,.004],.004,4) for g in(-1,1)]
    for g in(-1,1):
        for q in([(.04,.16,.02),(.11,.18,.025),(.155,.12,.022),(.125,.07,.015)],[(.10,.10,.015),(.165,.06,.025),(.170,-.02,.020),(.135,-.03,.014)],[(.12,-.02,.012),(.170,-.09,.022),(.140,-.16,.018),(.105,-.13,.014)],[(.09,-.13,.012),(.120,-.21,.022),(.060,-.255,.018),(.03,-.20,.016)]):c.tube([(g*x,y,z) for x,y,z in q],[.013,.021,.017,.006],.006,5,flat=.7,axis=FW)
    c.tube([(-.13,-.235,.02),(-.05,-.275,.034),(.05,-.275,.034),(.13,-.235,.02)],.020,.004,4,flat=.6,axis=FW);c.tube([(0,-.27,.012),(0,-.36,.016),(0,-.40,.006)],[.026,.018,.004],.01,3)
    c.ell((0,-.02,-.006),(.150,.235,.016),.01);c.ell((0,.19,-.004),(.085,.10,.014),.01);return c.mesh(tris,.06)
if __name__=='__main__':
    for n in(sys.argv[2:] or['faith','justice','swag','medal','arms']):save('vg_'+n,globals()[n](),sys.argv[1],.010)
