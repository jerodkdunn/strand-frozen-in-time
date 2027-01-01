"""The eight bronze women on the piers of Vauxhall Bridge (1907): Agriculture, Architecture, Engineering and Pottery by F. W. Pomeroy, Science, Fine Arts, Local Government and Education by Alfred Drury.
Each is modelled life size (1.7 m), feet on the plinth at y=0, x to her left, z forward; the bridge module enlarges them to what the photographs measure."""
import sys
from vicmem import *
FEM=dict(sex='female',age='young',muscle='averagemuscle')
def clay(lo,hi,cell):return Clay(lo,hi,cell,.03)
def stand(c,P,R,hf,hup=(0,1,0),up=(0,1,0),front=(0,0,1),to=(0,0,0),**more):
    """a standing woman, her waist above to; R leads wrists and ankles to measured places"""
    sh=dict(FEM,more=more) if more else FEM;P=dict({'hand.L':(0,-1,.1,0),'hand.R':(0,-1,.1,0),'foot.L':(.12,-.35,.9),'foot.R':(-.12,-.35,.9)},**P);v=shaped(**sh);v=v-[0,v[base()[1]].reshape(-1,3)[:,1].min(),0];j=pose(v,{})[1];return place(c,P,up,front,hup,hf,(to[0],float(j['spine05'][1])-.018+to[1],to[2]),1.,R,**sh)
def bodice(c,m,chest=.007,hips=.012):c.F=np.minimum(m.pad({3:chest,4:hips,8:hips},.012),m.body).astype(np.float32)
def skirt(c,m,waist=1.05,hem=.03,seed=1,flare=.10,nf=10,amp=(.003,.030),lean=(0,0),press=.040,cling=None,top=1.26,t=.011,out=None):
    """the gown over the legs: thin where a thigh presses through, deep straight folds elsewhere, its edge lying on the plinth"""
    leg=m.pad({8:.010,9:.008,4:.012},.012);F=c.copy();z_=(c.lo[2]+c.c*np.arange(c.F.shape[2])).reshape(1,1,-1);y_=(c.lo[1]+c.c*np.arange(c.F.shape[1])).reshape(1,-1,1);hl=(y_<.17)&(z_<.05);F=np.where(hl,1e3,F).astype(np.float32);leg=np.where(hl,1e3,leg).astype(np.float32);fresh(c);gown(c,m,hem,waist,.004,flare,amp,nf,seed,lean,cling=cling or([0,40,80,130,230,280,320,360],[.45,.5,.8,1,1,.8,.5,.45]),top=top,t=t,wave=.012,out=out);calm(c,.7);c.F=join(c.F,np.minimum(leg,F),press)
    J=m.j;z=(c.lo[2]+c.c*np.arange(c.F.shape[2])).reshape(1,1,-1);f=np.where((m.L==10)&(z>.05),m.body,1e3).astype(np.float32);c.F=np.minimum(c.F,f)
def puddle(c,a0,a1,r,n=9,seed=1,w=.03,z0=0.,x0=0.):
    """folds of the hem breaking on the plinth"""
    g=np.random.default_rng(seed)
    for i in range(n):
        a=math.radians(a0+(a1-a0)*i/(n-1)+g.uniform(-6,6));q=V(math.sin(a),0,math.cos(a));o=V(x0,0,z0);b=r*g.uniform(.86,1.08);c.tube([o+q*b*.62+V(0,.17,0),o+q*b*.80+V(0,.07,0),o+q*b+V(0,.016,0),o+q*(b+.045)+V(.02*math.sin(i*2.),.004,0)],[.012,w*.72,w*.62,.010],.022,5,flat=.8)
def swag(c,m,A,B,drop,out,n=6,r=(.012,.022),seed=1,k=.012,skew=0.,at=None):
    """a cloth hung between two edges: round folds that sag between A (top,bottom) and B (top,bottom)"""
    g=np.random.default_rng(seed);A0,A1,B0,B1=(V(*p) for p in(*A,*B));rows=[]
    for i in range(n):
        u=i/(n-1);a=seg(A0,A1,u**1.1);b=seg(B0,B1,u**1.1);s=np.linspace(0,1,7);d=drop[0]+(drop[1]-drop[0])*u;o=out[0]+(out[1]-out[0])*u;rows.append([seg(a,b,x)+V(0,-d*math.sin(math.pi*x**(1+skew)),o*math.sin(math.pi*x)) for x in s])
    R=np.array(rows)
    for row in R:
        for p in row[1:-1]:
            e=c.at(c.F,p)
            if e<.006:p+=c.grad(c.F,p,.012)*min(.06,.008-e)
    G=surf(R,10,8);T=np.full(G.shape[:2],.012);c.sheet(G,T,k)
    for i,row in enumerate(R):
        q=r[0]+(r[1]-r[0])*g.random();N=np.array([c.grad(c.F,p,.015) for p in row]);c.tube(row+N*.004,np.array([.55,.9,1.,1.,1.,.9,.55])*q,.010,6,gn=2,gd=.18,gp=i)
    return R
def fallcloth(c,rows,nf=2.5,amp=.016,t=.012,seed=1,ends=(.5,1.),k=.010,fray=.012):
    """a hanging cloth, its upper edge tucked in, its folds running down it"""
    G=surf(rows,10,10);n,w=G.shape[:2];a=np.gradient(G,axis=0);b=np.gradient(G,axis=1);N=np.cross(a,b);N/=np.linalg.norm(N,axis=2,keepdims=True)+1e-9;p=np.random.default_rng(seed).random(4)*6.28;x=np.linspace(0,1,w)[None];y=np.linspace(0,1,n)[:,None]
    u=nf*x+p[0]/6.283+.18*np.sin(2.6*y+p[2]);q=u%1;f=np.where(q<.68,q/.68,(1-q)/.32)*2-1;f=f*(.75+.35*np.sin(3.1*np.floor(u)+p[1]))+.3*np.sin(6.283*nf*2.3*x+p[1]-1.8*y);G=G+N*(f*amp*(ends[0]+(ends[1]-ends[0])*y))[...,None];G[...,1]+=fray*y**6*np.sin(x*31+p[3])
    T=np.full((n,w),t);T[:3]*=np.array([.4,.6,.8])[:,None];T[-1]*=1.4;T[:,[0,-1]]*=1.25;c.sheet(G,T,k);return G
def trunkfolds(c,m,way,lo,hi,amp=.010,w=.032,L=.30,seed=3,half=.24):
    y0,y1=m.trunk([[0,lo,0]])[0][1],m.trunk([[0,hi,0]])[0][1];x=m.trunk([[0,(lo+hi)/2,0]])[0][0];pleat(c,lambda p:np.tile(V(*way),(len(p),1)),lambda p:np.clip((p[:,1]-y0)*10,0,1)*np.clip((y1-p[:,1])*10,0,1)*(np.abs(p[:,0]-x)<half),amp,w,L,seed,.28)
def finish(c,m,tris,skin=(1,2,5,6,7,10),lid=1.3):
    c.crisp(.8,.020,.008);hands(c,m,skin);face(c,m,lid)
def out(c,m,tris,ao=.30):H=m.at('head',(0,1.66,.08));c.floor(0);return c.mesh(tris,ao,focus=(tuple(map(float,H)),.15,1.9))
# ---------------------------------------------------------------- upstream, F. W. Pomeroy
def agriculture(cell=.0068,tris=3680):
    """hooded, a sheaf of corn on her right arm, a scythe down her left side with its blade over her head"""
    c=clay((-.50,-.02,-.34),(.42,1.80,.42),cell)
    m=stand(c,{'spine':(-3,4,5),'neck':(4,10,0),'hand.R':(.9,.25,.15,60),'hand.L':(.05,-.85,.45,0),'curl.R':(10,24,28,32,36),'curl.L':(14,40,46,50,54)},
        {'R':(V(-.055,1.20,.235),(-1,-.25,.15)),'L':(V(.255,.915,.10),(.6,-.1,-.8)),'fR':(V(-.075,.075,.0),(-.1,.2,1)),'fL':(V(.125,.075,.045),(.25,.2,1))},(.50,-.22,.85),(.04,1,0),(.015,1,-.01),to=(-.01,0,0));J=m.j;T=lambda *p:m.trunk([p])[0]
    bodice(c,m);skirt(c,m,1.06,.03,4,.11,11,(.003,.032),(0,.01))
    trunkfolds(c,m,(-.25,-1,0),1.08,1.44,.009,.030,.28,5)
    # the mantle slung from elbow to hip, and its end hanging at her left
    er,el=J['lowerarm01.R'],J['lowerarm01.L']
    swag(c,m,(er+V(-.02,-.05,.02),(-.19,.74,.10)),((.15,1.12,.09),(.19,.84,.10)),(.13,.13),(.055,.055),7,(.014,.024),3,skew=.25)
    fallcloth(c,[[er+V(-.05,.0,.02),er+V(.0,-.04,.06),(-.11,1.0,.13)],[(-.275,.95,.03),(-.22,.92,.10),(-.13,.86,.14)],[(-.225,.66,.03),(-.19,.64,.11),(-.10,.62,.14)],[(-.225,.43,.02),(-.18,.37,.10),(-.07,.32,.13)]],2.6,.017,seed=5)
    fallcloth(c,[[T(.085,1.385,.045),T(.12,1.38,.0),T(.12,1.37,-.05)],[T(.13,1.325,.085),T(.205,1.28,.0),T(.17,1.28,-.09)],[(.15,1.02,.12),(.215,1.02,.06),(.215,1.02,-.06)],[(.14,.70,.13),(.235,.68,.07),(.22,.70,-.07)],[(.11,.36,.13),(.20,.28,.08),(.20,.33,-.07)]],3.2,.019,seed=8)
    puddle(c,-105,105,.235,11,4)
    finish(c,m,tris);tresses(c,m,(0,1.65,-.05),.03);veilcap(c,m,.13,.10,2,(.080,.096))
    # a sash end with a fringe under the hand
    fallcloth(c,[[(-.03,1.17,.19),(.05,1.14,.19)],[(.0,1.06,.20),(.085,1.03,.19)],[(.03,.95,.185),(.125,.925,.17)]],2,.008,.010,2)
    # the sheaf
    h=V(-.10,1.215,.215);g=np.random.default_rng(4)
    c.tube([(.055,.965,.20),h,(-.18,1.32,.20)],[.034,.040,.060],.006,6,gn=11,gd=.28,flat=.8,axis=(0,0,1))
    for i in range(46):
        u=(i+.5)/46;a=math.radians(-96+92*((i*7)%46)/45+g.uniform(-3,3));ly=i%3;L=g.uniform(.20,.25)+.05*ly;b=V(-.155,1.285,.215-.030*ly);d=V(math.sin(a)*.95,math.cos(a),-.10-.10*ly+g.uniform(-.1,.1));e=b+d*L;c.tube([b,b+d*L*.55],[.005,.006],.002,2);c.tube([b+d*L*.42,b+d*L*.72+V(0,.006,.008),e+V(-.01,-.012,0)],[.007,.0155,.004],.0015,4,gn=5,gd=.36,gp=i)
    # the scythe: shaft, grip and blade
    sh=[(.185,.012,.12),(.225,.30,.15),(.262,.62,.15),(.268,.80,.145),(.215,1.10,.02),(.175,1.38,-.06),(.150,1.655,-.03)];c.tube(sh,[.014,.0145,.0145,.0145,.014,.014,.016],.003,7);c.tube([(.232,.42,.165),(.315,.425,.19)],[.013,.014],.004,3);c.tube([(.150,1.60,-.035),(.147,1.70,-.015)],.023,.004,3,gn=3,gd=.2)
    B=np.array([(.152,1.690,-.02),(.06,1.722,-.10),(-.08,1.712,-.125),(-.22,1.655,-.10),(-.33,1.575,-.05),(-.385,1.50,-.01)]);c.tube(B,[.018,.024,.027,.024,.016,.004],.002,7,flat=.34,axis=(0,-.25,1))
    return out(c,m,tris)
def lathe(c,o,P,ax=(0,1,0),k=.003,n=3):
    """a turned form: [[height, radius],...] along ax"""
    a=V(*ax);a/=np.linalg.norm(a);o=V(*o);c.tube([o+a*h for h,_ in P],[r for _,r in P],k,n)
def ring(c,o,r,w,ax=(0,1,0),k=.002,n=34,a0=0.,a1=6.283,flat=1.):
    a=V(*ax);a/=np.linalg.norm(a);u=np.cross(a,V(.3,.2,.93));u/=np.linalg.norm(u);v=np.cross(a,u);o=V(*o);c.tube([o+(u*math.cos(t)+v*math.sin(t))*r for t in np.linspace(a0,a1,n)],w,k,2,flat=flat,axis=tuple(a))
def tresses(c,m,knot=(0,1.645,-.070),rk=.040,puff=0.,n=6):
    """full hair low on the brow, parted and drawn back in a few broad waves to a knot"""
    F=c.copy();fresh(c);H=lambda *p:m.at('head',p);S=m.G['head'];s=m.fit[2] if m.fit else 1.;c.frame(H(0,1.672,.050),S);c.ell((0,0,0),((.089+puff)*s,.092*s,.120*s),.004);c.frame(H(0,1.632,.190),S);c.ell((0,0,0),(.071*s,.078*s,.105*s),.006,sub=True);c.frame(H(0,1.578,.03),S);c.ell((0,0,0),(.14*s,.052*s,.17*s),.010,sub=True);c.frame();B=c.copy()
    for g in(-1,1):
        for i in range(n):
            u=i/(n-1);Q=[(g*.004,1.752,.140-.120*u),(g*.046,1.742-.006*u,.138-.110*u),(g*(.085+puff),1.700-.004*u,.108-.075*u),(g*(.086+puff),1.668,.040-.045*u),(g*.050,knot[1]+.022*(1-u),-.038-.010*u),(g*.012,knot[1]+.012*(.5-u),knot[2]+.015)];X=np.array([H(*q) for q in Q]);X=surf([X,X+1e-4],1,4)[0];d=c.at(B,X);G=c.grad(B,X,.006);X=X-G*np.clip(d-.001,-.03,.03)[:,None];t=np.linspace(0,1,len(X));X[:,1]+=.005*np.sin(t*15+i*1.3)*np.sin(np.pi*t);c.tube(X,(.006+.0085*np.sin(np.pi*np.clip(t*.9+.08,0,1))**.5),.003,2,gn=2,gd=.24,gp=i)
    c.frame(H(*knot),S);c.ell((0,0,0),(rk,rk*.95,rk*.85),.004);c.tube([(rk*.66*math.cos(a)*(1-a/22),rk*.6*math.sin(a)*(1-a/22),-.72*rk-.001*a) for a in np.linspace(0,12.6,36)],.0095,.002,2);c.frame();c.F=np.minimum(F,c.F).astype(np.float32)
def band(c,m,y=1.712,w=.009,tilt=.012,k=1.,**o):c.tube([m.at('head',(.091*k*math.sin(a),y+tilt*math.cos(a),.050+.121*k*math.cos(a))) for a in np.linspace(0,6.283,40)],w,.002,2,**o)
def veilcap(c,m,fall_=.10,w=.095,seed=13,open_=(.088,.118)):
    """a veil laid over the hair, set back from the brow, gathered behind the neck"""
    F=c.copy();fresh(c);H=lambda *p:m.at('head',p);S=m.G['head'];s=m.fit[2];c.frame(H(0,1.672,.030),S);c.ell((0,0,0),(.099*s,.104*s,.126*s),.004);c.frame();n=m.trunk([[0,1.47,-.045]])[0];c.tube([H(0,1.64,-.0),n+V(0,.02,-.02),n+V(0,-fall_,-.055)],[.078,w*.85,w*.8],.03,6,flat=.66,axis=(0,0,1));c.frame(H(0,1.630,.200),S);c.ell((0,0,0),(open_[0]*s,open_[1]*s,.140*s),.006,sub=True);c.frame()
    pleat(c,lambda p:np.stack([(p[:,0]-H(0,1.7,0)[0])*2.5,-np.ones(len(p)),-.5+0*p[:,0]],1),lambda p:np.ones(len(p)),.008,.028,.22,seed,.3);c.F=np.minimum(F,c.F).astype(np.float32)
def cloak(c,m,low=.10,seed=8,w=1.,nf=8,open_=1.,left=0.,right=0.):
    """a cloak lying on both shoulders and falling behind; left/right lift that front edge"""
    T=lambda x,y,z:m.trunk([(x,y,z)])[0];r=lambda y,x,z,zb,up=0:[(-x*open_,y+right*up,z),(-x*1.36*w,y,0.),(0,y,-zb),(x*1.36*w,y,0.),(x*open_,y+left*up,z)]
    fallcloth(c,[[T(-.085,1.400,.050),T(-.120,1.385,-.02),T(0,1.43,-.060),T(.120,1.385,-.02),T(.085,1.400,.050)],[T(-.135,1.325,.085),T(-.222,1.28,-.02),T(0,1.30,-.145),T(.222,1.28,-.02),T(.135,1.325,.085)],r(1.0,.190,.115,.185),r(.55,.195,.135,.215,.5),r(low,.185,.145,.24,1)],nf,.019,.013,seed=seed,fray=.012)
def flatten(c,o,a,h,r,hole=0.,deep=.03):
    """cut a turned form square at height h along a, and hollow its mouth"""
    a=V(*a);a/=np.linalg.norm(a);o=V(*o);t=V(0,1,0);ax=np.cross(t,a);th=math.degrees(math.asin(min(1,np.linalg.norm(ax))));c.ell(o+a*(h+.06),(r,.06,r),.001,sub=True,box=.001)
    if hole:c.ell(o+a*h,(hole,deep,hole),.002,sub=True)
def architecture(cell=.0068,tris=3680):
    """robed and cloaked, St Paul's on her left hand, dividers in the other"""
    c=clay((-.42,-.02,-.34),(.46,1.80,.46),cell)
    m=stand(c,{'spine':(-2,-4,-5),'neck':(4,8,0),'hand.L':(.35,.1,.95,80),'hand.R':(-.05,-1,.18,0),'curl.L':(6,14,16,18,20),'curl.R':(16,40,44,46,48)},
        {'L':(V(.175,1.12,.225),(.9,-.55,-.1)),'R':(V(-.265,.83,.07),(-.6,-.1,-.8)),'fL':(V(.085,.075,.0),(.1,.2,1)),'fR':(V(-.115,.075,.05),(-.25,.2,1))},(.30,-.30,.90),(-.03,1,.03),(-.015,1,0),to=(.012,0,0));J=m.j;T=lambda *p:m.trunk([p])[0]
    bodice(c,m);skirt(c,m,1.10,.03,7,.10,10,(.003,.034),(0,.01));trunkfolds(c,m,(.15,-1,0),1.10,1.44,.010,.028,.28,6)
    # the cloak: over both shoulders, crossing the lap in long hanging loops to the arm that bears the church
    el=J['lowerarm01.L'];swag(c,m,((-.17,1.13,.08),(-.20,.70,.09)),(el+V(.0,-.02,.05),(.19,.88,.12)),(.12,.10),(.055,.05),7,(.013,.023),5,skew=-.15)
    cloak(c,m,.06,11);fallcloth(c,[[el+V(.0,-.0,.07),el+V(.055,.0,.0),el+V(.02,.02,-.06)],[(.20,.88,.14),(.265,.88,.05),(.22,.90,-.07)],[(.18,.60,.15),(.265,.56,.06),(.22,.60,-.09)],[(.16,.36,.14),(.25,.27,.06),(.21,.34,-.10)]],3.0,.019,seed=12)
    puddle(c,-105,105,.225,11,9);finish(c,m,tris);tresses(c,m,(0,1.665,-.072),.042);band(c,m)
    # St Paul's: platform, nave and choir, transepts, west towers, drum, dome and lantern
    o=J['wrist.L']+V(-.005,.040,.100);c.ell(o,(.082,.012,.155),.002,(18,0,0),box=.004);R=rot(18,0,0);q=lambda x,y,z:o+R@V(x,y,z)
    c.ell(q(0,.045,-.01),(.034,.036,.135),.002,(18,0,0),box=.004);c.ell(q(0,.045,-.015),(.070,.036,.032),.002,(18,0,0),box=.004);c.ell(q(0,.085,-.01),(.018,.014,.128),.006,(18,0,0),box=.002)
    for g in(-1,1):c.tube([q(g*.036,.0,.122),q(g*.036,.10,.122),q(g*.036,.118,.122),q(g*.036,.150,.122)],[.0165,.0165,.013,.004],.002,3)
    for g in(-1,1):
        for z in np.linspace(-.12,.09,7):c.tube([q(g*.0345,.015,z),q(g*.0345,.075,z)],.0062,.0015,2)
    lathe(c,q(0,.08,-.015),[[0,.040],[.045,.040],[.05,.047],[.058,.047],[.062,.038]],(0,1,0));c.ell(q(0,.142,-.015),(.041,.052,.041),.002);lathe(c,q(0,.185,-.015),[[0,.013],[.022,.012],[.026,.016],[.034,.010],[.052,.004]],(0,1,0))
    for i in range(12):a=i*math.pi/6;c.tube([q(math.cos(a)*.040,.085,-.015+math.sin(a)*.040),q(math.cos(a)*.040,.125,-.015+math.sin(a)*.040)],.0062,.0012,2)
    # dividers
    h=J['finger2-1.R']+V(.0,-.02,.03);
    for g in(-1,1):c.tube([h+V(.0,.03,.0),h+V(g*.03,-.10,.01),h+V(g*.050,-.25,.015)],[.010,.0085,.004],.003,4)
    c.ell(h+V(0,.04,0),(.017,.017,.013),.003);return out(c,m,tris)
def engineering(cell=.0068,tris=3680):
    """bare-armed, both hands under a steam engine held before her"""
    c=clay((-.42,-.02,-.34),(.44,1.80,.50),cell)
    m=stand(c,{'spine':(4,2,3),'neck':(8,-6,0),'hand.L':(-.75,.1,.65,90),'hand.R':(.75,.1,.65,-90),'curl.L':(8,24,28,30,32),'curl.R':(8,24,28,30,32)},
        {'L':(V(.155,1.075,.215),(.95,-.5,-.25)),'R':(V(-.155,1.06,.215),(-.95,-.5,-.25)),'fR':(V(-.080,.075,.0),(-.1,.2,1)),'fL':(V(.120,.075,.055),(.2,.2,1))},(-.28,-.36,.90),(.03,1,.05),(.012,1,0),to=(-.01,0,0));J=m.j;T=lambda *p:m.trunk([p])[0]
    bodice(c,m,.006);skirt(c,m,1.05,.03,12,.10,9,(.003,.034),(0,.01));trunkfolds(c,m,(.0,-1,0),1.06,1.42,.010,.030,.28,9)
    # heavy cloth wound about the hips, knotted at the left, and a cloak behind
    swag(c,m,((-.185,1.04,.06),(-.215,.62,.07)),((.17,1.00,.09),(.20,.80,.10)),(.06,.10),(.045,.05),7,(.014,.024),7,skew=.2)
    fallcloth(c,[[(.10,.99,.13),(.17,.98,.10),(.20,.97,.03)],[(.10,.78,.16),(.19,.76,.13),(.235,.78,.04)],[(.09,.50,.17),(.20,.47,.14),(.25,.50,.04)],[(.10,.30,.17),(.19,.20,.15),(.24,.28,.05)]],2.6,.019,seed=3);c.ell((.15,.995,.13),(.045,.034,.030),.012)
    cloak(c,m,.05,21)
    puddle(c,-105,105,.225,11,15);finish(c,m,tris);tresses(c,m,(0,1.700,-.066),.046);band(c,m,1.705);band(c,m,1.727,k=.93)
    # the engine: bed, boiler with its chimney, cylinder, connecting rod and flywheel
    o=V(0,1.125,.285);c.ell(o,(.165,.014,.068),.002,box=.003);c.ell(o+V(0,-.022,0),(.150,.012,.055),.002,box=.003);c.tube([o+V(-.135,.070,0),o+V(.045,.070,0)],.047,.002,2)
    for x in(-.135,-.075,-.015,.045):ring(c,o+V(x,.070,0),.048,.0065,(1,0,0))
    lathe(c,o+V(-.110,.105,0),[[0,.017],[.10,.015],[.105,.022],[.13,.022]]);c.ell(o+V(-.02,.122,0),(.020,.022,.020),.004);c.tube([o+V(.045,.045,.045),o+V(.125,.045,.045)],.019,.002,2)
    w=o+V(.105,.078,.060);ring(c,w,.072,.0105,(0,0,1));c.ell(w,(.015,.015,.020),.002)
    for i in range(6):a=i*math.pi/3+.3;c.tube([w,w+V(math.cos(a)*.07,math.sin(a)*.07,0)],.0068,.002,2)
    c.tube([w+V(-.012,.03,.012),o+V(-.03,.055,.060)],.0075,.002,2)
    return out(c,m,tris)
def pottery(cell=.0068,tris=3680):
    """kerchiefed and cloaked, a two-handled jar held before her breast in both hands"""
    c=clay((-.42,-.02,-.34),(.42,1.80,.48),cell)
    m=stand(c,{'spine':(-2,4,5),'neck':(10,10,0),'hand.L':(-.75,.1,.55,90),'hand.R':(.80,.25,.45,0),'curl.L':(8,20,22,24,26),'curl.R':(8,22,26,28,32)},
        {'L':(V(.120,1.085,.235),(.95,-.5,-.25)),'R':(V(-.120,1.215,.235),(-.95,-.5,-.1)),'fR':(V(-.085,.075,.01),(-.1,.2,1)),'fL':(V(.125,.075,.05),(.25,.2,1))},(.42,-.40,.82),(-.02,1,.05),(.02,1,0),to=(-.016,0,0));J=m.j;T=lambda *p:m.trunk([p])[0]
    bodice(c,m,.008);skirt(c,m,1.04,.03,19,.11,10,(.003,.034),(0,.01));trunkfolds(c,m,(.2,-1,0),1.05,1.44,.010,.028,.28,12)
    cloak(c,m,.06,31,1.04,7,.92);fallcloth(c,[[(-.15,1.07,.07),(-.05,1.07,.125),(.08,1.07,.115),(.145,1.07,.06)],[(-.17,.80,.12),(-.05,.79,.19),(.09,.79,.18),(.17,.80,.10)],[(-.17,.52,.14),(-.05,.50,.22),(.09,.50,.21),(.17,.52,.12)],[(-.16,.36,.14),(-.05,.33,.22),(.08,.33,.21),(.16,.36,.13)]],3.6,.014,seed=6)
    puddle(c,-105,105,.230,11,23);finish(c,m,tris);tresses(c,m,(0,1.65,-.05),.03);veilcap(c,m,.11,.10,9,(.082,.100))
    o=V(.0,1.155,.285);a=(.06,1,-.04);lathe(c,o,[[-.085,.040],[-.07,.044],[-.03,.070],[.03,.092],[.085,.088],[.125,.058],[.15,.040],[.185,.037],[.205,.048],[.215,.052]],a);flatten(c,o,a,.214,.08,.036,.04)
    for h,r in((.100,.084),(.0,.084),(.15,.042)):ring(c,o+V(.06*h,h,-.04*h),r,.0065,a)
    for g in(-1,1):c.tube([o+V(.01+g*.042,.19,-.007),o+V(.01+g*.086,.182,-.007),o+V(.008+g*.100,.140,-.005),o+V(.006+g*.080,.095,-.004)],[.009,.010,.010,.010],.004,6)
    return out(c,m,tris)
# ---------------------------------------------------------------- downstream, Alfred Drury
def science(cell=.0068,tris=3680):
    """veiled, a globe with its rings on her left hand, the right laid to it"""
    c=clay((-.42,-.02,-.34),(.44,1.84,.46),cell)
    m=stand(c,{'spine':(-3,-6,-4),'neck':(8,10,0),'hand.L':(-.2,.25,.9,90),'hand.R':(.8,.35,.3,0),'curl.L':(6,12,14,16,18),'curl.R':(8,20,24,26,30)},
        {'L':(V(.155,1.13,.235),(.95,-.5,-.2)),'R':(V(-.045,1.245,.225),(-.9,-.6,.0)),'fL':(V(.085,.075,.0),(.1,.2,1)),'fR':(V(-.115,.075,.05),(-.2,.2,1))},(.34,-.42,.86),(.0,1,.05),(-.012,1,0),to=(.012,0,0));J=m.j;T=lambda *p:m.trunk([p])[0]
    bodice(c,m,.009);skirt(c,m,1.12,.03,27,.085,14,(.003,.028),(0,.005),press=.030);trunkfolds(c,m,(-.1,-1,0),1.10,1.44,.010,.026,.28,14)
    veil=[[T(-.10,1.44,.02),T(0,1.47,-.06),T(.10,1.44,.02)],[T(-.215,1.28,.03),T(0,1.30,-.13),T(.215,1.28,.03)],[(-.25,.95,.06),(.0,.95,-.16),(.25,.95,.06)],[(-.255,.55,.08),(.0,.55,-.19),(.255,.55,.08)],[(-.25,.20,.08),(.0,.16,-.20),(.25,.20,.08)]];fallcloth(c,veil,6.5,.018,seed=7)
    for g,h in((-1,.20),(1,.34)):fallcloth(c,[[J['lowerarm01.'+('L' if g>0 else 'R')]+V(-g*.03,.01,.05),J['lowerarm01.'+('L' if g>0 else 'R')]+V(g*.03,.0,-.03)],[(g*.18,.80,.14),(g*.25,.80,.02)],[(g*.16,h+.03,.16),(g*.25,h,.02)]],2.2,.018,seed=33+g)
    puddle(c,-105,105,.205,11,33);finish(c,m,tris);tresses(c,m,(0,1.65,-.05),.03);veilcap(c,m)
    o=J['wrist.L']+V(-.055,.135,.065);c.ell(o,(.083,.083,.083),.002);ring(c,o,.101,.0085,(.35,.9,.15));ring(c,o,.101,.0085,(.9,-.35,.2));lathe(c,o+V(0,-.135,0),[[0,.034],[.012,.034],[.018,.013],[.05,.011]])
    c.ell(o+V(0,.103,0),(.012,.014,.012),.002);return out(c,m,tris)
def finearts(cell=.0068,tris=3680):
    """a painter in her loose gown, palette and brushes on the left arm, the right hand raised with a brush"""
    c=clay((-.46,-.02,-.34),(.46,1.80,.48),cell)
    m=stand(c,{'spine':(-4,10,5),'neck':(2,-14,0),'hand.L':(.1,-.2,.95,90),'hand.R':(.35,.75,.45,0),'curl.L':(14,36,40,44,46),'curl.R':(12,40,48,54,58)},
        {'L':(V(.205,1.045,.215),(.9,-.5,-.3)),'R':(V(-.165,1.315,.265),(-.85,-.7,-.1)),'fR':(V(-.080,.075,.0),(-.1,.2,1)),'fL':(V(.135,.075,.045),(.3,.2,1))},(-.50,-.12,.86),(.03,1,0),(.02,1,0),to=(-.015,0,0));J=m.j;T=lambda *p:m.trunk([p])[0]
    bodice(c,m,.008,.018);skirt(c,m,1.24,.03,41,.13,11,(.004,.034),(0,.01),top=1.34,press=.030);trunkfolds(c,m,(0,-1,0),1.20,1.42,.010,.028,.28,17)
    # wide sleeves falling from the elbows
    for g,s_ in(('L',1),('R',-1)):u,e,w=J['upperarm01.'+g],J['lowerarm01.'+g],J['wrist.'+g];c.tube([u,seg(u,e,.5),e,seg(e,w,.45)],[.062,.066,.070,.064],.012,5,gn=5,gd=.16);fallcloth(c,[[seg(e,w,.45)+V(0,-.01,.03),e+V(0,-.02,.0),e+V(-s_*.03,-.0,-.05)],[seg(e,w,.45)+V(s_*.02,-.16,.03),e+V(s_*.03,-.19,.0),e+V(0,-.15,-.05)],[seg(e,w,.35)+V(s_*.02,-.30,.02),e+V(s_*.03,-.36,.0),e+V(.0,-.26,-.05)]],2.2,.015,seed=51+s_)
    swag(c,m,((-.20,.80,.08),(-.22,.40,.10)),((.16,1.10,.09),(.19,.92,.10)),(.03,.06),(.05,.05),6,(.013,.022),15,skew=.2)
    puddle(c,-105,105,.25,11,43);finish(c,m,tris);tresses(c,m,(0,1.635,-.078),.050,.007)
    o=J['wrist.L']+V(.02,.030,.085);R=rot(0,-18,0);c.ell(o,(.135,.016,.100),.002,(25,38,-8));c.cut('ell',o+V(-.05,-.03,.045),(.020,.07,.020),.003)
    for i in range(5):a=(i-2)*.16;c.tube([o+V(.015,-.03,-.005),o+V(.05+.10*math.sin(a),.11,.03),o+V(.07+.22*math.sin(a),.215+.01*(i%2),.05)],[.006,.0065,.008],.002,3)
    for i in range(5):c.ell(o+V(-.06+.035*i,.014+.004*i,-.04+.004*i),(.013,.008,.012),.004)
    h=J['finger2-1.R'];c.tube([h+V(-.02,-.09,.01),h+V(.005,.02,.012),h+V(.04,.16,.02)],[.005,.007,.0095],.002,4)
    return out(c,m,tris)
def government(cell=.0068,tris=3680):
    """upright and formal, a great cloak clasped at the breast, a tall staff and a charter with its seal"""
    c=clay((-.42,-.02,-.36),(.42,1.84,.42),cell)
    m=stand(c,{'spine':(-3,0,0),'neck':(2,-4,0),'hand.R':(.1,.5,.85,0),'hand.L':(-.35,-.55,.75,60),'curl.R':(20,52,58,62,66),'curl.L':(14,44,50,54,58)},
        {'R':(V(-.245,1.19,.215),(-.8,-.6,-.3)),'L':(V(.135,.985,.225),(.95,-.3,-.3)),'fL':(V(.095,.075,.02),(.1,.2,1)),'fR':(V(-.095,.075,.02),(-.1,.2,1))},(-.16,-.14,.97),(0,1,.0),(0,1,0));J=m.j;T=lambda *p:m.trunk([p])[0]
    bodice(c,m,.010,.016);skirt(c,m,1.07,.03,57,.085,16,(.004,.026),(0,.0),press=.020);trunkfolds(c,m,(0,-1,0),1.08,1.44,.010,.024,.30,21)
    K=[[T(-.085,1.405,.050),T(-.12,1.39,-.02),T(0,1.43,-.060),T(.12,1.39,-.02),T(.085,1.405,.050)],[T(-.15,1.34,.085),T(-.235,1.28,-.02),T(0,1.30,-.15),T(.235,1.28,-.02),T(.15,1.34,.085)],[(-.20,1.0,.12),(-.28,1.0,.0),(0,1.0,-.19),(.28,1.0,.0),(.20,1.0,.12)],[(-.19,.55,.14),(-.285,.55,.0),(0,.55,-.22),(.285,.55,.0),(.19,.55,.14)],[(-.17,.05,.16),(-.29,.04,.0),(0,.03,-.25),(.29,.04,.0),(.17,.05,.16)]];fallcloth(c,K,9,.019,.013,seed=11,fray=.004)
    c.tube([T(-.110,1.365,.085),T(0,1.315,.118),T(.110,1.365,.085)],[.014,.013,.014],.006,6);c.ell(T(0,1.312,.122),(.026,.026,.014),.003)
    puddle(c,-60,60,.19,7,53);finish(c,m,tris);tresses(c,m,(0,1.645,-.072),.042)
    # a mural crown
    H=lambda *p:m.at('head',p);s=m.fit[2];ax=m.G['head']@V(0,1,.12);o=H(0,1.738,.045);ring(c,o,.078*s,.013*s,tuple(ax),.002);ring(c,o+ax*.022*s,.078*s,.012*s,tuple(ax),.002)
    for i in range(8):a=i*math.pi/4;b=m.G['head']@V(math.sin(a),0,math.cos(a));c.ell(o+b*.079*s+ax*.046*s,(.017*s,.019*s,.017*s),.002,box=.003)
    c.tube([(-.262,.005,.19),(-.262,.9,.235),(-.258,1.62,.25)],[.0135,.013,.012],.003,6);c.ell((-.258,1.655,.25),(.028,.036,.028),.004);ring(c,(-.258,1.615,.25),.019,.008,(0,1,0))
    h=J['finger3-1.L']+V(0,-.0,.02);c.tube([h+V(.05,.16,-.03),h,h+V(-.04,-.20,.03)],[.028,.030,.028],.003,5,gn=3,gd=.12);ring(c,h+V(.005,.04,-.005),.031,.006,(.2,1,-.1));c.tube([h+V(-.03,-.10,.04),h+V(-.05,-.22,.05),h+V(-.05,-.30,.045)],[.006,.006,.006],.002,3);c.ell(h+V(-.05,-.325,.045),(.032,.032,.011),.003)
    return out(c,m,tris)
def education(cell=.0070,tris=3680):
    """a mother with an infant on her arm and a boy at her side, reading"""
    c=clay((-.46,-.02,-.34),(.44,1.80,.50),cell)
    m=stand(c,{'spine':(2,4,-5),'neck':(10,-12,0),'hand.L':(-.85,.1,.45,60),'hand.R':(.15,-.75,.5,0),'curl.L':(10,26,30,32,34),'curl.R':(8,18,20,22,24)},
        {'L':(V(.095,1.085,.245),(.95,-.5,.0)),'R':(V(-.235,.985,.20),(-.8,-.2,-.6)),'fL':(V(.085,.075,.0),(.1,.2,1)),'fR':(V(-.06,.075,.04),(-.1,.2,1))},(-.38,-.48,.80),(-.04,1,.06),(-.02,1,0),to=(.03,0,0));J=m.j;T=lambda *p:m.trunk([p])[0]
    bodice(c,m,.008);skirt(c,m,1.09,.03,61,.10,11,(.003,.032),(.01,.01));trunkfolds(c,m,(.1,-1,0),1.10,1.44,.010,.028,.28,23)
    swag(c,m,((-.15,1.02,.08),(-.17,.60,.10)),((.17,1.06,.10),(.215,.82,.11)),(.08,.11),(.05,.05),7,(.013,.023),17,skew=.1);cloak(c,m,.06,61,right=.30)
    puddle(c,-40,105,.225,9,63);finish(c,m,tris);tresses(c,m,(0,1.65,-.05),.03);veilcap(c,m,.09,.09,17)
    # the infant in the crook of her arm
    a,b=V(.215,1.275,.155),V(-.045,1.105,.265);d=b-a;c.tube([a+d*.12,a+d*.42+V(0,-.005,.012),a+d*.8,b],[.056,.074,.062,.036],.010,5,gn=6,gd=.14);h=a+V(.0,.045,.015);c.ell(h,(.056,.062,.060),.005);c.ell(h+V(-.024,-.014,.038),(.032,.034,.028),.012);c.ell(h+V(-.032,-.012,.066),(.007,.008,.007),.004);ring(c,h+V(-.022,-.008,.018),.047,.011,(-.45,-.1,.9),.005)
    for k_ in(.35,.6,.82):p_=a+d*k_;ring(c,p_,.070-.022*abs(k_-.45)*2,.0085,tuple(d/np.linalg.norm(d)+V(.3*(-1)**int(k_*5),0,.1)),.004)
    w=(m.L==7)&(m.I[...,0]>-.1);c.F=np.where(gaussian_filter(w.astype(np.float32),.8)>.5,np.minimum(c.F,m.body),c.F).astype(np.float32)
    # the boy with his book
    B=fresh(c);sh=dict(sex='male',age='child',muscle='averagemuscle',more={'head-scale-horiz-incr':.6,'head-scale-vert-incr':.6,'head-scale-depth-incr':.6});v=shaped(**sh);v=v-[0,v[base()[1]].reshape(-1,3)[:,1].min(),0];k=.90/float(v[:,1].max());y=float(pose(v,{})[1]['spine05'][1])*k
    n=place(c,{'spine':(6,6,0),'neck':(14,0,0),'hand.L':(-.5,.2,.8,60),'hand.R':(.5,.2,.8,-60),'curl.L':(14,34,38,40,42),'curl.R':(14,34,38,40,42),'foot.L':(.1,-.35,.9),'foot.R':(-.15,-.35,.9)},(0,1,.03),(-.05,0,1),(.05,1,.10),(.05,-.55,.83),(-.255,y-.006,.13),k,{'L':(V(-.185,.60,.285),(.7,-.6,-.2)),'R':(V(-.325,.60,.285),(-.7,-.6,-.2)),'fL':(V(-.215,.045,.125),(.1,.2,1)),'fR':(V(-.300,.045,.150),(-.2,.2,1))},**sh)
    c.F=np.minimum(n.pad({3:.010,4:.016,5:.012,8:.016},.012),n.body).astype(np.float32);N=n.j;fallcloth(c,[[(-.335,y+.05,.13),(-.255,y+.05,.20),(-.175,y+.05,.13)],[(-.355,y-.10,.13),(-.255,y-.11,.235),(-.155,y-.10,.13)],[(-.36,y-.19,.12),(-.255,y-.20,.24),(-.15,y-.19,.12)]],4,.010,.010,seed=71);hands(c,n,(1,2,6,7,9,10));curls(n,90,.055);face(c,n,1.2)
    o=(N['wrist.L']+N['wrist.R'])/2+V(0,.03,.045)
    for g in(-1,1):c.ell(o+V(g*.052,.006,0),(.054,.013,.070),.002,(0,38,g*10),box=.002)
    c.F=np.minimum(c.F,B).astype(np.float32);H=m.at('head',(0,1.66,.08));h2=n.at('head',(0,1.66,.06));c.floor(0);return c.mesh(tris,.30,focus=[(tuple(map(float,H)),.14,1.7),(tuple(map(float,h2)),.11,1.5)])
FIG={'vx_agriculture':agriculture,'vx_architecture':architecture,'vx_engineering':engineering,'vx_pottery':pottery,'vx_science':science,'vx_finearts':finearts,'vx_government':government,'vx_education':education}
if __name__=='__main__':n=sys.argv[1];save(n,FIG[n](*([float(sys.argv[3]),int(sys.argv[4])] if len(sys.argv)>4 else [])),sys.argv[2],.02)
