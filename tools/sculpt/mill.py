"""John Stuart Mill by Thomas Woolner, 1878, modelled after photographs of the statue (refs/mill): seated on a fluted stool, frock coat, left hand on the knee"""
from dress import *
from body import _joint
import sys
AT=(.055,.155,-.10);S=1.1
POSE={'move':(0,-.34,-.09),'root':(-6,2,0),'spine':(4,-9,0),'neck':(-8,4,0),'head':(-16,-6,0),
 'arm.L':(.36,-1,.20),'fore.L':(-.13,-.74,.78),'hand.L':(-.02,-.52,.86,40),'curl.L':(4,12,10,12,16),
 'arm.R':(-.36,-1,-.12),'fore.R':(-.02,-1,.16),'hand.R':(.05,-1,.12,0),'curl.R':(20,48,52,56,60),
 'thigh.R':(-.12,-.13,1),'shin.R':(.22,-1,.14),'foot.R':(.12,-.42,1),'thigh.L':(.37,-.10,1),'shin.L':(-.22,-1,-.24),'foot.L':(.22,-.50,1)}
SH=dict(age='old',muscle='averagemuscle',more={'head-age-incr':.3,'head-fat-decr':.5,'torso-scale-vert-incr':1.75,'neck-scale-vert-incr':.3,'cheek-volume-decr':.8,'cheek-inner-decr':.4,'forehead-scale-vert-incr':.35,'nose-scale-vert-incr':.35,'nose-curve-convex':.3,'mouth-scale-horiz-incr':.25,'hand-fingers-diameter-incr':.6,'eyebrows-trans-down':.2,'eye-bag-incr':.15,'chin-prominent-incr':.3})
def man(c):
    m=Man(c,POSE,scale=S,at=AT,**SH);b=base()[1];e=lambda w:((w[_joint('joint-l-eye')].mean(0)+w[_joint('joint-r-eye')].mean(0))/2,w[_joint('joint-mouth')].mean(0))
    w=shaped();w=w-[0,w[b].reshape(-1,3)[:,1].min(),0];(a,a1),(q,q1)=e(w),e(m.v);m.fit=(a,q,np.linalg.norm(q-q1)/np.linalg.norm(a-a1));return m   # hair is written for the kit's plain head: fit it to this one

def box(c,lo,hi,r=.006,sub=False):
    X,Y,Z=[np.arange(c.n[i])*c.c+c.lo[i] for i in range(3)];q=[np.abs(a-(l+h)/2)-(h-l)/2+r for a,l,h in zip((X[:,None,None],Y[None,:,None],Z[None,None,:]),lo,hi)];o=np.sqrt(sum(np.maximum(a,0)**2 for a in q))+np.minimum(np.maximum(np.maximum(q[0],q[1]),q[2]),0)-r
    c.F=(np.maximum(c.F,-o) if sub else np.minimum(c.F,o)).astype(np.float32)
def front(c,P,z0=.55,lift=0.):
    """first point of the surface met from in front"""
    P=np.asarray(P,float).reshape(-1,2);z=np.full(len(P),z0);go=np.ones(len(P),bool)
    for _ in range(900):
        d=c.at(c.F,np.column_stack([P,z]));go&=d>0;z=np.where(go,z-np.maximum(np.minimum(d*.5,.01),.001),z)
        if not go.any() or z.min()<-.5:break
    return np.column_stack([P,z+lift])
def rows(A,n):
    """a net of points through curves A[row][k], n points along each, rows smoothed too"""
    A=np.array([[np.interp(np.linspace(0,1,n),np.linspace(0,1,len(r)),[q[i] for q in r]) for i in range(len(r[0]))] for r in A]).transpose(0,2,1);return np.stack([spline(A[:,j],6) for j in range(n)])
def patch(c,A,t,lift=.0,n=24,edge=None):
    P=rows(A,n);a,b=P.shape[:2];Q=front(c,P.reshape(-1,2));Z=gaussian_filter(Q[:,2].reshape(a,b),1.2);Z=np.maximum(Z,np.where(P[...,1]<.97,.0,-9));Q=np.dstack([P,Z+lift]);T=np.full((a,b),t)
    if edge is not None:T=T*np.interp(np.linspace(0,1,a),[0,edge,1],[1,.12,.05])[:,None]
    c.sheet(Q,T,.002);return Q
STOOL=[((-.265,.1,-.41),(.375,.215,.06)),((-.247,.2,-.392),(.357,.245,.042)),((-.235,.24,-.38),(.345,.60,.03)),((-.255,.585,-.40),(.365,.625,.05))]
def mill(cell=.0056,tris=30000):
    c=Clay((-.54,-.02,-.60),(.62,2.0,.62),cell,.02);m=man(c);j=m.j;J=lambda k:np.array(j[k])
    # trousers, loose, falling over the shoes
    c.F=np.where(np.isin(m.L,[3,4,8]),m.pad({3:.03,4:.03,8:.012}),1e3).astype(np.float32)
    c.F=smooth_cloth(m,c.F,.012).astype(np.float32)
    for g in'LR':
        h,k,a=J('upperleg01.'+g),J('lowerleg01.'+g),J('foot.'+g);d=(a-k)/np.linalg.norm(a-k);t=(k-h)/np.linalg.norm(k-h);f=V(0,0,1)
        c.tube([h,seg(h,k,.5)+V(0,-.006,0),k-t*.035],[.108,.100,.086],.03,6);c.tube([k-t*.03+V(0,-.004,0),k+d*.10+f*.004,seg(k,a,.55),a+d*.02,a+d*.045+f*.008],[.084,.080,.071,.070,.074],.03,7)
    c.folds([(J('lowerleg01.L')+V(0,-.06,.05),.10,(.5,-.5,.3),.010),(J('lowerleg01.R')+V(0,-.05,.05),.10,(.6,-.5,.2),.010),(seg(J('upperleg01.R'),J('lowerleg01.R'),.75)+V(0,.08,0),.13,(1,.1,-.25),.010),(seg(J('upperleg01.L'),J('lowerleg01.L'),.8)+V(0,.05,0),.10,(.9,0,-.6),.008),(seg(J('lowerleg01.L'),J('foot.L'),.6),.17,(.1,-1,.1),.009),(seg(J('lowerleg01.R'),J('foot.R'),.6),.17,(.2,-1,.1),.009),(J('foot.R')+V(0,-.0,.05),.07,(1,.15,0),.008),(J('foot.L')+V(0,0,.05),.07,(1,.15,0),.008)],.017)
    shoes(c,m,.045)
    # the seat: a fluted stool with a cushion
    x0,x1,z0,z1=-.235,.345,-.38,.03;box(c,(x0-.03,.15,z0-.03),(x1+.03,.215,z1+.03),.008);box(c,(x0-.012,.21,z0-.012),(x1+.012,.245,z1+.012),.012);box(c,(x0,.24,z0),(x1,.60,z1),.006);box(c,(x0-.02,.585,z0-.02),(x1+.02,.625,z1+.02),.012)
    for i in range(11):x=x0+.03+(x1-x0-.06)*i/10;c.tube([(x,.285,z1+.006),(x,.555,z1+.006)],.0155,.003,2,sub=True)
    for i in range(9):
        z=z0+.03+(z1-z0-.06)*i/8
        for x in(x0-.006,x1+.006):c.tube([(x,.285,z),(x,.555,z)],.0155,.003,2,sub=True)
    for i in range(11):x=x0+.03+(x1-x0-.06)*i/10;c.tube([(x,.285,z0-.006),(x,.555,z0-.006)],.0155,.003,2,sub=True)
    c.ell((.055,.668,-.175),(.305,.056,.215),.01,box=.045)
    # coat: body, and the full flap that lies across the lap
    K=c.F;B=np.where(np.isin(m.L,[3,4]),m.pad({3:.024,4:.020}),1e3).astype(np.float32);c.F=smooth_cloth(m,B,.016).astype(np.float32)
    w=m.trunk([[0,1.10,.02]])[0];print('waist',w.round(2));ch=m.trunk([[0,1.30,.03]])[0];c.ell(w+V(.01,.01,.02),(.215,.17,.145),.07);c.ell(ch+V(0,0,.005),(.19,.15,.125),.06)
    for g in'LR':c.tube([J('clavicle.'+g)+V(0,-.01,-.02),J('upperarm01.'+g)+V(0,.012,0)],[.075,.078],.05,4)
    hL,kL=J('upperleg01.L'),J('lowerleg01.L');c.tube([w+V(-.03,-.12,.07),seg(hL,kL,.42)+V(-.03,.070,0),seg(hL,kL,.70)+V(.02,.060,0)],[.095,.080,.055],.07,6)
    c.tube([w+V(-.05,-.10,.05),J('upperleg01.R')+V(-.07,.07,.04)],[.085,.085],.06,4);c.F=np.maximum(c.F,-K-.0);trunk=c.F.copy();c.F=np.minimum(K,c.F)
    # skirts round the back of the stool, hanging free on both sides of it
    W=[[(-.12,1.06,-.04),(-.15,1.08,-.14),(-.10,1.10,-.25),(.05,1.11,-.285),(.19,1.10,-.25),(.235,1.08,-.15),(.235,1.04,-.03),(.21,1.0,.04)],[(-.215,.90,.07),(-.285,.87,-.07),(-.26,.86,-.33),(.05,.86,-.43),(.33,.86,-.34),(.42,.87,-.12),(.43,.88,.05),(.40,.90,.15)],[(-.235,.66,.10),(-.325,.64,-.06),(-.30,.63,-.40),(.05,.62,-.485),(.40,.62,-.42),(.455,.63,-.12),(.465,.65,.04),(.44,.68,.14)],[(-.225,.44,.10),(-.355,.42,-.05),(-.32,.42,-.41),(.05,.42,-.50),(.42,.42,-.43),(.475,.42,-.12),(.475,.43,.03),(.445,.45,.10)]]
    N=97;P=np.array([[np.interp(np.linspace(0,7,N),range(8),[q[i] for q in r]) for i in range(3)] for r in W]).transpose(0,2,1);P=gaussian_filter(P,(0,2.5,0),mode='nearest');P=np.stack([spline(P[:,i],9) for i in range(N)]);nv=P.shape[1];q=np.linspace(0,1,nv)[None];u=np.linspace(0,1,N)[:,None]
    T_=np.gradient(P,axis=0);n_=np.stack([T_[...,2],0*T_[...,0],-T_[...,0]],-1);n_/=np.linalg.norm(n_,axis=-1,keepdims=True)+1e-9;n_*=np.sign((n_*(P-V(.05,0,-.15))).sum(-1,keepdims=True));fo=(np.sin(u*34+q*1.5)+.6*np.sin(u*61+1.3-q*2)+.35*np.sin(u*95))*.0115*q**.7;P=P+n_*fo[...,None]
    Q=P.reshape(-1,3);H=c.F;mg=np.tile(np.clip(np.linspace(0,1,nv)*6,0,1)*.034-.016,N)
    for _ in range(3):d=c.at(H,Q);g=c.grad(H,Q,c.c*2);Q=Q+g*np.clip(mg-d,0,.04)[:,None]
    P=Q.reshape(P.shape);P[:,1:-1]=.25*P[:,:-2]+.5*P[:,1:-1]+.25*P[:,2:];T=np.full((N,nv),.0085);T[[0,1,-2,-1]]=.011;T[:,-2:]=.012;c.sheet(P,T,.022)
    # sleeves, set in at the shoulder
    A=c.F.copy();c.F=np.full_like(c.F,1e3)
    for g in'LR':
        s_,e,r=J('upperarm01.'+g),J('lowerarm01.'+g),J('wrist.'+g);a=(e-s_)/np.linalg.norm(e-s_);b=(r-e)/np.linalg.norm(r-e)
        c.tube([s_+V(0,-.004,0)-a*.012,seg(s_,e,.35),seg(s_,e,.75),e+(a-b)*.006,seg(e,r,.3),seg(e,r,.65),r-b*.012],[.088,.085,.078,.074,.072,.064,.060],.02,7);c.tube([r-b*.055,r-b*.002],[.0635,.0645],.004,2)
    c.folds([(p,r_,d,a_*1.9) for g in'LR' for p,r_,d,a_ in sleeve_folds(m,g,.0055)],.017,.8);SL=c.F.copy()
    for g in'LR':r=J('wrist.'+g);b=(r-J('lowerarm01.'+g));b/=np.linalg.norm(b);c.tube([r-b*.010,r+b*.03],.046,.004,2,sub=True)
    SL=c.F;h=np.maximum(.012-np.abs(A-SL),0)/.012;c.F=(np.minimum(A,SL)+h*h*.012*.35).astype(np.float32)   # the seam stays as a crease
    c.folds([(w+V(.10,.02,.14),.12,(1,-.45,0),.014),(ch+V(.14,-.05,.10),.10,(.7,-1,0),.011),(ch+V(-.13,-.05,.10),.09,(-.5,-1,0),.011),(w+V(-.12,-.0,.10),.09,(-.7,-.8,0),.010),(w+V(.18,.08,.06),.10,(1,.2,0),.012)],.018,.9)
    # front edge of the coat, lapels, buttons: as they lie in the photograph from in front
    E=[(-.085,1.295),(-.085,1.22),(-.072,1.13),(-.055,1.05)]
    patch(c,[[(x,y),(x+.06,y+.002),(.17+.5*max(0,1.0-y),y+.01)] for x,y in E],.011,.0,30,.5)
    # the flap of the left front, lying over the thigh and ending in a round corner
    G0=gaussian_filter(np.clip(c.F,-.08,.08),.020/c.c);L_=rows([[(-.060,1.06,-.0),(.08,1.06,.02),(.22,1.05,-.06)],[(-.035,.985,.02),(.10,.985,.05),(.245,.985,-.01)],[(.0,.915,.07),(.13,.94,.09),(.27,.95,.05)],[(.06,.865,.12),(.18,.905,.14),(.30,.92,.11)],[(.125,.845,.16),(.22,.885,.18),(.325,.905,.165)]],30);sh=L_.shape;Q=L_.reshape(-1,3)
    a=np.linspace(0,1,sh[0])[:,None];b_=np.linspace(0,1,sh[1])[None];of=(.011*np.clip(a*5,0,1)*np.clip((1-b_)*5,0,1)-.004-.010*np.clip(1-a*4,0,1)-.006*np.clip(1-(1-b_)*5,0,1)+.006*np.sin(b_*9+a*5)*np.clip(a*3,0,1)).ravel()
    for _ in range(12):Q=Q+c.grad(G0,Q,c.c*2)*np.clip(of-c.at(G0,Q),-.02,.02)[:,None]
    c.sheet(Q.reshape(sh),.0085,.008)
    cut=[(-.055,1.62),(-.058,1.55),(-.045,1.47),(-.022,1.405)];cut2=[(.085,1.62),(.07,1.55),(.03,1.47),(-.018,1.405)]
    # the opening at the throat
    G=rows([[a,b] for a,b in zip(cut,cut2)],14);O=front(c,G.reshape(-1,2)).reshape(*G.shape[:2],3);c.sheet(O,.022,.004,sub=True)
    nk=J('neck01');up=m.G['neck01']@V(0,1,.12);ht=J('head')
    b2=np.where(np.isin(m.L,[2]),m.body-.004,1e3);c.F=np.minimum(c.F,b2).astype(np.float32);cu=V(0,1,.42);cu/=np.linalg.norm(cu);c0=V(nk[0]-.004,1.600,nk[2]+.040)
    for i in range(6):ring(c,c0+cu*(-.028+.0135*i),cu,.083-.0018*i,.0125,.006,.90)
    # the coat collar, standing round the back of the neck from lapel to lapel
    a=np.linspace(-2.45,2.45,61);h_=np.linspace(0,1,7)[None];r_=.100-.010*h_;cc=c0+V(0,0,-.016);X=cc[0]+np.sin(a)[:,None]*r_*-1*-1;Zc=cc[2]-np.cos(a)[:,None]*(r_*1.0);Yc=1.585+.030*np.cos(a)[:,None]+.052*h_*np.clip(1.25-np.abs(a[:,None])/2.45,0,1);c.sheet(np.dstack([X,Yc,Zc]),.0085,.012)
    gz=front(c,[(.005,1.525)])[0][2];print('throat',gz.round(3),nk.round(3),ht.round(3));kx=V(.008,1.548,max(gz,.0)+.012)
    c.ell(kx,(.017,.017,.014),.004)
    for g in(-1,1):c.tube([kx,kx+V(g*.030,.012,.004),kx+V(g*.056,.006,-.006)],[.012,.021,.015],.004,5,gn=4,gd=.22);c.tube([kx+V(g*.004,-.008,0),kx+V(g*.014,-.045,.004),kx+V(g*.010-.012,-.100,-.002)],[.012,.016,.012],.006,5,gn=4,gd=.25)
    LA=[[(.088,1.625),(.158,1.585)],[(.078,1.555),(.182,1.515)],[(.055,1.50),(.170,1.462)],[(.030,1.455),(.158,1.432)],[(.005,1.42),(.122,1.380)],[(-.030,1.375),(.064,1.338)],[(-.062,1.33),(.0,1.308)],[(-.088,1.29),(-.080,1.285)]]
    RA=[[(-.058,1.625),(-.125,1.585)],[(-.060,1.555),(-.155,1.515)],[(-.052,1.50),(-.150,1.465)],[(-.042,1.46),(-.140,1.425)],[(-.030,1.425),(-.090,1.385)],[(-.022,1.402),(-.030,1.390)]]
    patch(c,RA,.011,.003,20);patch(c,LA,.012,.004,24)
    for L in([(.108,1.492),(.140,1.476),(.172,1.462)],[(-.098,1.492),(-.125,1.478),(-.152,1.466)]):Q=front(c,L);c.tube(Q+V(0,0,.004),.0055,.002,3,sub=True)
    for x,y in((-.055,1.262),(-.022,1.105)):q=front(c,[(x,y)])[0];nr=c.grad(c.F,q[None],.01)[0];c.tube([q-nr*.004,q+nr*.005],.0145,.0015,1)
    # hands and head
    hands(c,m,(7,1));hands(c,m,(2,)) if False else None
    H=lambda *p:m.at('head',p);S_=m.G['head'];g=np.random.default_rng(4);F=m.F;n=0
    for i in range(1500):
        u=g.normal(size=3);u/=np.linalg.norm(u);p=V(u[0]*.076,1.668+u[1]*.092,.050+u[2]*.097)
        side=abs(p[0])>.058;back=p[2]<.0
        if not(1.600<p[1]<1.742) or not(side or back) or p[2]>.088 or (p[1]>1.715 and p[2]>.045) or (p[2]>.060 and p[1]<1.655) or (p[1]<1.635 and p[2]>.030):continue
        q=H(*p);X=[];ph=g.random()*6.28;sg=1 if g.random()<.5 else -1;w_=V(np.sign(p[0])*.5,-.55,-.75) if p[2]>-.01 else V(np.sign(p[0])*.35,-1,-.2);w_=w_+g.normal(size=3)*.3;L=.050*S
        for t in range(7):nr=c.grad(F,q,.004);d_=c.at(F,q);q=q-nr*(d_-.005);X.append(q+nr*(.004+.013*math.sin(t/6*3.0)));d=S_@w_;d=d-nr*(d@nr);d/=np.linalg.norm(d)+1e-9;d=d+np.cross(nr,d)*sg*1.1*math.sin(ph+t*1.25);q=q+d*L/6
        c.tube(X,np.array([.006,.0105,.0125,.012,.010,.007,.002]),.0015,3,gn=3,gd=.32,gp=ph,flat=.8,axis=S_@V(0,.6,.6));n+=1
        if n>190:break
    print('locks',n)
    # papers beside the right foot, and the bronze slab
    c.sheet(np.array([[(-.36+.02*i,.172+.002*k,.27-.13*i+.0*k) for i in range(4)] if False else [(a+(b-a)*t,.168+.11*t*s_,.30-.30*s_) for s_ in np.linspace(0,1,8)] for t,a,b in[(t,-.38,-.06) for t in np.linspace(0,1,10)]]),.022,.004)
    c.sheet(np.array([[(-.33+.33*t,.184+.15*t*s_,.24-.28*s_) for s_ in np.linspace(0,1,8)] for t in np.linspace(0,1,10)]),.016,.003)
    # the stool and the slab are all straight lines: they are drawn in scans_a.js, so they are cut out here
    for lo,hi in STOOL:box(c,np.array(lo)-.006,np.array(hi)+.006,.001,True)
    c.floor(.153);return c.mesh(tris,.16,focus=(tuple(map(float,H(0,1.66,.06))),.17,2.4))
    for s_ in(-1,1):
        z=s_*.474;box(c,(-.405,.032,min(z,z-s_*.010)),(.405,.123,max(z,z-s_*.010)),.001,True);box(c,(-.39,.045,min(s_*.464,s_*.468)-.001),(.39,.110,max(s_*.464,s_*.468)+.001),.001)
        x=s_*.444;box(c,(min(x,x-s_*.010),.032,-.435),(max(x,x-s_*.010),.123,.435),.001,True);box(c,(min(s_*.434,s_*.438)-.001,.045,-.42),(max(s_*.434,s_*.438)+.001,.110,.42),.001)
    c.floor(0);return c.mesh(tris,.16,focus=(tuple(map(float,H(0,1.66,.06))),.17,2.4))
if __name__=='__main__':
    save('sc_mill',mill(*[float(a) for a in sys.argv[1:2]]),'../../mesh',.016);from sc_a import unseen;unseen('mill',lambda p:(p[...,1]<.1555)|np.any([np.all([(p[...,i]>lo[i]-.0095)&(p[...,i]<hi[i]+.0095) for i in range(3)],0) for lo,hi in STOOL],0))
