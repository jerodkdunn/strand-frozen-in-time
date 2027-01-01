"""The Duke of York by Richard Westmacott, on the column: short coat with scrolled lace, sash and sword belt, breeches and boots, the cloak off one shoulder.
Pose and every drawn line are read off the photographs through their solved cameras (see.py)."""
from dress import *
from see import *
AT=dict(at=(0,0,37.60),turn=0,sc=2.46)
C52=Cam('out/w/ba.json',52,**AT);C55=Cam('out/w/ba.json',55,**AT);C53=Cam('out/w/ba.json',53,**AT);C54=Cam('out/w/ba.json',54,**AT)
O=lambda X,Y:(180+X/1.5,150+Y/1.5)      # marks on the enlarged crop of photograph 52
SH=dict(sex='male',age='young',muscle='averagemuscle',more={'head-age-incr':.45,'cheek-volume-incr':.35,'head-fat-incr':.55,'neck-double-incr':.5,'nose-hump-incr':.5,'nose-scale-depth-incr':.3,'measure-waist-circ-incr':.9,'measure-bust-circ-incr':.7,'measure-underbust-circ-incr':.7,'measure-thigh-circ-incr':.2,'measure-hips-circ-incr':.5,'measure-calf-circ-incr':.4,'neck-scale-vert-decr':.8,'measure-upperarm-length-incr':.6,'measure-lowerarm-length-incr':.6,'mouth-scale-horiz-decr':.3,'mouth-angles-down':.4,'chin-height-decr':.4,'nose-volume-incr':.4,'neck-scale-horiz-incr':.6})
POSE={'root':(4,0,0),'spine':(2,1,1.5),'clavicle.R':(-.95,-.20,-.08),'clavicle.L':(.95,-.12,-.08),'neck':(4,2,7),'head':(13,-2,-8),
 'arm.R':(-.34,-.92,.20,0),'fore.R':(-.50,-.80,.42,0),'hand.R':(-.25,-.72,.62,35),'curl.R':(20,42,46,48,52),
 'arm.L':(.58,-.82,.04),'fore.L':(-.62,-.72,.20),'hand.L':(-.5,-.8,.2,0),'curl.L':(20,40,45,48,50),
 'thigh.R':(-.13,-.96,.30),'shin.R':(-.15,-.98,.06),'foot.R':(-.42,-.52,.80),'thigh.L':(-.04,-1,.07),'shin.L':(-.14,-1,-.06),'foot.L':(.50,-.25,.80)}
def clay(cell):return Clay((-.62,-.16,-.60),(.68,1.95,.46),cell,.03)
R_=HERE+'/out/w/'
def body_(cell,at=(.02,.93,-.075)):
    c=clay(cell);m=Man(c,POSE,at=(0,0,0),**SH);J=m.j;dy=.075-min(J['foot.L'][1],J['foot.R'][1]+.02);c=clay(cell);m=Man(c,POSE,at=(.022,dy,-.13),**SH);return c,m

def grid2(K,nu,nv,qs):
    """a smooth surface through control columns K[i][j]"""
    K=np.array(K,float);A=np.stack([spline(k,12) for k in K]);tq=np.linspace(0,1,A.shape[1]);kq=np.interp(tq,np.linspace(0,1,K.shape[1]),qs);B=np.stack([np.stack([np.interp(np.linspace(0,1,nv),kq,a[:,d]) for d in range(3)],-1) for a in A]);C_=np.stack([spline(B[:,j],16) for j in range(nv)],1);u=np.linspace(0,len(C_)-1,nu);i=np.minimum(u.astype(int),len(C_)-2);f=(u-i)[:,None,None];return C_[i]*(1-f)+C_[i+1]*f
def outward(P):
    du=np.gradient(P,axis=0);dv=np.gradient(P,axis=1);n=np.cross(du,dv);n/=np.linalg.norm(n,axis=-1,keepdims=True)+1e-9;return n
COLS=[[(.085,1.415,.030),(.125,1.385,.065),(.162,1.25,.125),(.185,1.02,.115),(.195,.60,.090),(.160,.035,.060)],
 [(.110,1.425,-.015),(.175,1.375,.025),(.240,1.21,.090),(.280,1.00,.125),(.280,.60,.100),(.235,.020,.060)],
 [(.120,1.440,-.065),(.215,1.345,-.030),(.315,1.17,.010),(.405,1.06,.040),(.365,.62,.030),(.300,.080,.000)],
 [(.118,1.460,-.120),(.232,1.345,-.120),(.355,1.16,-.125),(.418,1.05,-.120),(.398,.66,-.110),(.372,.300,-.110)],
 [(.110,1.490,-.170),(.240,1.385,-.220),(.355,1.19,-.255),(.380,1.00,-.260),(.350,.62,-.270),(.290,.120,-.240)],
 [(.055,1.500,-.195),(.135,1.41,-.270),(.195,1.20,-.315),(.210,1.00,-.325),(.195,.60,-.335),(.160,.000,-.290)],
 [(.000,1.505,-.200),(.000,1.41,-.285),(.000,1.20,-.315),(.000,1.00,-.325),(.000,.60,-.340),(.000,-.020,-.300)],
 [(-.055,1.500,-.190),(-.130,1.40,-.265),(-.155,1.20,-.290),(-.155,1.00,-.300),(-.155,.60,-.310),(-.160,-.030,-.260)],
 [(-.090,1.480,-.165),(-.190,1.37,-.195),(-.200,1.20,-.215),(-.190,1.00,-.215),(-.190,.60,-.205),(-.205,-.060,-.150)],
 [(-.085,1.470,-.150),(-.170,1.36,-.175),(-.172,1.20,-.165),(-.165,1.00,-.150),(-.170,.60,-.125),(-.212,-.070,-.085)]]
def wave(x,sharp=1.6):
    """rounded ridges with tight hollows between"""
    w=np.abs(np.sin(x*.5));return (w**(1/sharp))*2-1
def cloak2(c,m):
    nu,nv=300,150;P=grid2(COLS,nu,nv,(0,.10,.27,.42,.70,1.));n=outward(P);u=np.linspace(0,9,nu)[:,None];q=np.linspace(0,1,nv)[None]
    if (n[150,70]@V(0,0,-1))<0:n=-n
    back=np.clip((u-3.2)/.6,0,1);am=(.006+.046*np.clip((q-.06)/.5,0,1)**.8)*back*(1-.35*np.clip((u-8.3)/.7,0,1));dr=.55*np.sin(u*1.9+1)*q**1.2
    f=am*wave((u-3.2)*5.6+dr+.25*np.sin(3*q+u*2.3))+.010*back*np.clip(q*3,0,1)*wave((u-3)*11.3+1.3+.7*np.sin(4*q+u))
    fl=1-np.clip((u-3.1)/.6,0,1);f=f+fl*np.clip((q-.30)/.25,0,1)*(.030*wave(u*6.0+.9-1.2*q)+.008*wave(u*12.5+2*q))
    P=P+n*f[...,None];T=m.body
    Q=P.reshape(-1,3)
    for _ in range(2):d=c.at(T,Q);g=c.grad(T,Q,c.c*2);Q=Q+g*np.clip(.022-d,0,.05)[:,None]
    P=Q.reshape(P.shape);P[1:-1]=.2*P[:-2]+.6*P[1:-1]+.2*P[2:];t=np.full((nu,nv),.021);t[:3]=.0175;t[-3:]=.0155;t[:,-3:]=.0145;c.sheet(P,t,.004)
    # the broad collar that lies over it, its lower edge rolled
    ed=np.interp(np.linspace(0,9,nu),[0,.7,1.25,1.5,2,3,4,5,5.8,6.3,7,7.8,9],[.48,.52,.50,.30,.15,.140,.195,.25,.27,.20,.08,.03,.02]);nw=40;S=np.zeros((nu,nw,3));N=outward(P);N=N*np.sign((N*n).sum(-1,keepdims=True))
    N=np.stack([gaussian_filter(N[...,k],3) for k in range(3)],-1);G=np.stack([gaussian_filter(P[...,k],(5,2)) for k in range(3)],-1)
    for i in range(nu):
        for j in range(nw):x=ed[i]*j/(nw-1)*(nv-1);a=int(min(x,nv-2));w=x-a;l=(1-w)*G[i,a]+w*G[i,a+1];k=(1-w)*N[i,a]+w*N[i,a+1];S[i,j]=l+k*(.020+.012*(j/(nw-1))**2+.006*math.sin(i*.16)*j/nw)
    Q=S.reshape(-1,3)
    for _ in range(3):d=c.at(c.F,Q);g=c.grad(c.F,Q,c.c*2);Q=Q+g*np.clip(.006-d,0,.03)[:,None]
    S=Q.reshape(S.shape);S[1:-1]=.25*S[:-2]+.5*S[1:-1]+.25*S[2:];t=np.full((nu,nw),.0085);t[:,-2:]=.013;t[:2]=.012;c.sheet(S[:int(nu*.83)],t[:int(nu*.83)],.002);return P,S
def spiral(x,y,r,turns,a0=0,sg=1,n=26):t=np.linspace(0,1,n);a=a0+sg*t*turns*6.283;return [O(x+r*(1-.86*k)*math.cos(b),y+r*(1-.86*k)*math.sin(b)) for k,b in zip(t,a)]
def band(c,m,y0,y1,t,tilt=(0,0),F=None):
    """cloth wound round the waist"""
    B=gaussian_filter(np.clip(F if F is not None else m.body,-.05,.05),.016/c.c)-t;Y=m.I[...,1]-tilt[0]*m.I[...,0]-tilt[1]*m.I[...,2];G=np.maximum(B,np.maximum(y0-Y,Y-y1));G=np.where(np.isin(m.L,(5,6,7)),1e3,G);h=np.maximum(.003-np.abs(c.F-G),0)/.003;c.F=(np.minimum(c.F,G)-h*h*.003*.25).astype(np.float32)
def build(cell):
    c,m=body_(cell);J=m.j;V_=lambda X,Y:O(X,Y)
    C=dressed(m,coat=.015,sleeve=.017,breech=.008,boot=.007,shoe=.010,gap=None);B0=c.F.copy()
    # the stout front of the coat, boned smooth; the front edge a little below the waist
    c.ell(m.trunk([[0,1.28,.075]])[0],(.120,.150,.075),.05);c.ell(m.trunk([[0,1.13,.085]])[0],(.120,.110,.075),.05)
    P0,ok=hit(c,C52,[O(600,478),O(600,552),O(460,500),O(720,490)]);print('waist',P0.round(3).tolist());yt,yb=P0[0,1],P0[1,1]
    band(c,m,yb+.002,yt-.004,.013,(.0,.0),B0);band(c,m,yb+.018,yt-.022,.019,(.02,.0),B0)
    # belt with its plate
    for X,Y,w,h in((628,521,.030,.030),):q,_=hit(c,C52,[O(X,Y)]);g=c.grad(c.F,q,.02)[0];g[1]*=.3;g/=np.linalg.norm(g);a=np.cross((0,1,0),g);a/=np.linalg.norm(a);o=(c.off.copy(),c.R.copy());c.frame(q[0]+g*.004,np.column_stack([a,np.cross(g,a),g]));c.ell((0,0,0),(w,h,.009),.001,box=.004);c.cut('ell',(0,0,.010),(w*.62,h*.62,.006),.001,box=.003);c.frame(*o)
    # boots: tops with a turned edge, a flap over the knee, feet
    for s in'LR':
        k=J['lowerleg01.'+s];a=J['foot.'+s];d=(a-k)/np.linalg.norm(a-k)
        c.tube([k+d*.085,k+d*.16,k+d*.25,a-d*.05],[.070,.0735,.066,.052],.012,4);ring(c,k+d*.085,d,.0705,.0070,.0015);c.tube([k-d*.050,k+d*.02,k+d*.085],[.0705,.0725,.0665],.010,3);ring(c,k-d*.048,d,.0690,.0045,.001)
        t=J['toe1-1.'+s]-a;t/=np.linalg.norm(t);up=-d-t*(-d@t);up/=np.linalg.norm(up);p=lambda f,h:a+t*f+up*h
        c.tube([a-d*.05,p(-.005,-.012),p(.06,-.036),p(.13,-.056),p(.185,-.062)],[.052,.052,.046,.045,.030],.015,5);c.tube([p(-.055,-.080),p(.03,-.083),p(.10,-.084),p(.20,-.082)],[.034,.036,.046,.026],.002,5,flat=.26,axis=up);c.tube([p(-.045,-.070),p(-.015,-.073)],.034,.002,2)
        c.folds([(p(.02,.01),.05,tuple(np.cross(up,t)),.006),(a-d*.06,.05,tuple(np.cross(up,t)),.005)],.008,seed=3)
    # sleeves pulled at the elbow, breeches at the knee and fork
    c.folds([*sleeve_folds(m,'R',.008),(J['lowerleg01.R']+V(0,.09,.05),.07,(1,.15,0),.005),(J['lowerleg01.L']+V(0,.09,.05),.07,(1,-.15,0),.005),(J['upperleg01.R']+V(.03,-.06,.09),.08,(.8,.5,0),.005)],.011,seed=8)
    cloak2(c,m)
    # right cuff: a stiff bell open over the hand
    e=J['lowerarm01.R'];w=J['wrist.R'];d=(w-e)/np.linalg.norm(w-e);c.tube([w-d*.125,w-d*.06,w-d*.012],[.054,.066,.060],.004,4);c.cut('tube',[w-d*.016,w+d*.05],[.046,.056],.003,2);ring(c,w-d*.125,d,.0565,.0055,.001);ring(c,w-d*.014,d,.0570,.0055,.001);hands(c,m,(7,))
    # left hand in the cloth at the hip
    return c,m
def finish(c,m):
    J=m.j
    collar(m,h=.062,r=.0685,open_=.10,n=1)
    stock(c,m)
    face=np.isin(m.L,[1]);w=gaussian_filter(face.astype(np.float32),1);c.F=np.where(w>.5,np.minimum(c.F,m.body),c.F).astype(np.float32)
    head(c,m);lines(c,m);sword(c,m)
def stock(c,m):
    for i,(h,r) in enumerate(((1.520,.0715),(1.535,.0705),(1.549,.0705),(1.562,.0715))):ring(c,m.at('neck01',(0,h,.018+.004*i)),m.G['neck01']@V(.05*(-1)**i,1,.28),r,.0095,.003,.96)
def head(c,m):
    """planes of the face set harder: brow, lids over a full eye, wings of the nose, lips, the jowl; then short curls in rows"""
    H=lambda *p:m.at('head',p);S=m.G['head'];J=m.j;z_=m.s
    for g in'LR':
        s=1 if g=='L' else -1;e=J['eye.'+g];E=lambda x,y,z:e+S@V(s*x,y,z)*z_
        c.ell(E(0,-.0005,.0005),(.0150*z_,)*3,.0006)
        c.score([E(-.020,.015,.016),E(-.004,.019,.020),E(.014,.018,.014),E(.024,.008,.002)],.014,.0035,.006,ridge=True)
        c.tube([E(-.0165,-.002,.0120),E(-.009,.0078,.0146),E(.002,.0100,.0146),E(.011,.0066,.0116),E(.0180,-.002,.0040)],np.array([.0016,.0034,.0036,.0032,.0018])*z_,.0006,6)
        c.tube([E(-.0165,-.003,.0120),E(-.006,-.0072,.0135),E(.004,-.0080,.0130),E(.0180,-.003,.0040)],np.array([.0014,.0026,.0027,.0016])*z_,.0006,6)
        c.score([E(-.008,-.0135,.015),E(0,-.0155,.0155),E(.014,-.013,.010)],.006,.0018,.002)
        c.ell(E(.000,-.0003,.0155),(.0036*z_,.0036*z_,.0024*z_),.0003,sub=True)
    c.score([H(-.026,1.5975,.138),H(-.010,1.6015,.152),H(0,1.6000,.154),H(.010,1.6015,.152),H(.026,1.5975,.138)],.0045,.0030,.0012)
    return curls(c,m)
def curls(c,m,n=210,seed=4):
    g=np.random.default_rng(seed);F=m.body;H=lambda *p:m.at('head',p);S=m.G['head'];P=[]
    for i in range(9000):
        u=g.normal(size=3);u/=np.linalg.norm(u);p=V(u[0]*.078,1.675+u[1]*.092,.045+u[2]*.100)
        if p[2]>.098-.25*max(0,1.735-p[1]) and p[1]<1.738:continue
        if p[1]<1.66 and p[2]>.055-.3*(1.66-p[1]):continue
        if p[1]<1.585:continue
        if all(np.linalg.norm(p-q)>.0135 for q in P):P.append(p)
        if len(P)>=n:break
    for p in P:
        q=H(*p)
        for _ in range(3):d=c.at(F,q);a=c.grad(F,q,.004);q=q-a*(d-.003*m.s)
        t=np.cross(a,S@V(*g.normal(size=3)));t/=np.linalg.norm(t);b=np.cross(a,t);sg=1 if g.random()<.5 else -1;r=m.s*.0120*(.8+.4*g.random());a0=g.random()*6.28
        c.tube([q+a*(.001+.0095*k)*m.s+(t*math.cos(a0+sg*k*5.2)+b*math.sin(a0+sg*k*5.2))*r*(1-.62*k) for k in np.linspace(0,1,7)],np.linspace(.0070,.0046,7)*m.s,.0012,2)
def lines(c,m):
    D=lambda P,w,d,r=False,k=None:draw(c,C52,[O(*p) for p in P],w,d,r,k)
    for P in([(470,240),(455,285),(440,340),(432,400),(442,462)],[(622,240),(630,330),(640,420),(648,478)]):D(P,.010,.0055)
    D([(630,245),(638,330),(648,420),(655,480)],.008,.004,True,.001);D([(445,462),(510,468),(590,476),(650,484),(715,476)],.013,.008,True,.0015);D([(446,474),(520,482),(640,496),(716,488)],.010,.008)
    for x,y,r,tu,a,g in((600,388,20,1.5,1.6,1),(602,432,27,1.7,4.7,-1),(543,436,15,1.4,0,1),(662,400,18,1.5,1.6,-1),(668,442,24,1.6,4.7,1)):draw(c,C52,spiral(x,y,r,tu,a,g),.0070,.0042,True,.0006,3)
    for P in([(556,440),(575,452),(590,460),(625,462)],[(583,400),(578,415),(583,428)],[(645,330),(650,360),(655,385)],[(678,415),(690,425),(692,450)]):D(P,.0070,.0042,True,.0006)
    for P in([(452,500),(520,498),(600,503)],[(455,538),(520,540),(600,545),(715,536)],[(455,520),(500,524),(560,520)]):D(P,.009,.0045)
    # breeches: folds of the fork, seams
    for P in([(600,612),(560,600),(520,592)],[(606,625),(604,660),(600,700)],[(470,690),(510,700),(560,680)],[(460,750),(500,760),(545,745)],[(640,800),(665,790),(700,800)],[(590,640),(570,665),(540,680)]):D(P,.016,.006,k=.008)
    # sleeve
    for P in([(385,300),(405,330),(430,345)],[(370,345),(395,365),(425,370)],[(350,400),(380,420),(415,415)],[(335,440),(365,455),(405,445)],[(325,470),(355,490),(392,480)],[(395,270),(425,290),(440,310)],[(420,460),(405,490),(385,520)]):D(P,.014,.006,k=.006)
    # the fall of the cloak on his left: the turned front edge and the deep hollows behind the arm
    for P,w,d in(([(742,560),(748,640),(752,740),(745,830),(735,930),(728,1060)],.022,.020),([(760,480),(775,560),(790,640),(820,700)],.030,.026),([(800,560),(815,620),(840,680)],.026,.022),([(850,790),(830,860),(805,930),(800,1040)],.026,.022),([(890,500),(870,570),(850,640),(835,700)],.030,.024),([(905,560),(893,640),(880,720),(868,800)],.024,.018),([(790,700),(800,780),(780,880),(765,960)],.022,.016),([(880,850),(872,930),(862,1010)],.022,.016)):draw(c,C52,[O(*p) for p in P],w*1.1,d*.9,False,.010)
    for P in([(715,440),(760,436),(805,462),(832,505)],[(690,300),(702,370),(712,440)],[(715,300),(735,350),(760,400)]):D(P,.012,.006,k=.005)
    for P in([(852,757),(835,800),(815,850),(800,900)],[(735,480),(752,560),(775,650),(810,710),(850,757)]):D(P,.015,.008,True,.004)
    U=lambda X,Y:(605+X*.075,28+Y*.075)
    for P in([(440,450),(470,560),(520,700),(560,900),(600,1060)],[(530,430),(500,520),(545,660),(590,800)],[(370,500),(400,640),(430,800),(440,980)],[(570,420),(575,600),(610,850),(645,1060)],[(625,400),(640,640),(660,900)],[(300,400),(310,640),(350,860)],[(350,370),(350,520),(390,700)]):draw(c,C53,[U(*q) for q in P],.030,.016,False,.014)
    # star
    q,ok=hit(c,C52,[O(822,362)])
    if ok[0]:
        g=c.grad(c.F,q,.02)[0];a=np.cross((0,1,0),g);a/=np.linalg.norm(a);b=np.cross(g,a)
        for i in range(16):t=i*math.pi/8;e=a*math.cos(t)+b*math.sin(t);l=.052*(1 if i%2==0 else .78);c.tube([q[0]+e*.014+g*.006,q[0]+e*l+g*.003],[.0058,.0032],.0005,1)
        c.ell(q[0]+g*.005,(.017,.017,.017),.001)
def sword(c,m):
    J=m.j;h=(J['finger3-1.R']*.5+J['finger2-1.R']*.2+J['finger3-2.R']*.3)+V(.014,-.012,.0);tip=C52.on(*O(388,1075),Y=.04);tip=V(tip[0],.03,min(tip[2],.10));d=tip-h;L=np.linalg.norm(d);d/=L;g=h+d*.085;s_=np.cross(d,(0,0,1.));s_/=np.linalg.norm(s_);s_*=np.sign(s_[0]);f=np.cross(s_,d)
    print('hand',h.round(3),((C52.px(h)-[180,150])*1.5).round(0),'tip',tip.round(3),'guard',((C52.px(g)-[180,150])*1.5).round(0))
    c.tube([h-d*.045,h,h+d*.085],[.017,.0145,.014],.001,4);c.ell(h-d*.050,(.019,.019,.019),.002);o=(c.off.copy(),c.R.copy());c.frame(g,np.column_stack([s_,d,f]));c.ell((.0,0,0),(.056,.0075,.034),.002);c.ell((.052,.006,0),(.010,.010,.010),.002);c.frame(*o)
    c.tube([h-d*.048,h-d*.040-s_*.045,h+d*.02-s_*.062,h+d*.075-s_*.045],.0068,.001,8);c.tube([g,g+(tip-g)*.5,tip],[.0165,.0155,.0110],.001,3,flat=.5,axis=f)
    k=h+d*.045-s_*.064;c.tube([k,k+V(-.006,-.05,.004),k+V(.012,-.105,.0)],.0055,.001,5);e=k+V(.014,-.112,0);c.ell(e,(.013,.013,.013),.002)
    for i in range(9):a=i*.698;c.tube([e+V(.006*math.cos(a),-.006,.006*math.sin(a)),e+V(.016*math.cos(a),-.055,.016*math.sin(a))],[.006,.0065],.0006,2)
def bust(cell=.0035):
    """the head alone, to tune the likeness"""
    c=clay(.02);m=Man(c,POSE,at=(0,0,0),**SH);J=m.j;dy=.075-min(J['foot.L'][1],J['foot.R'][1]+.02);c=Clay((-.22,1.36,-.34),(.26,1.92,.16),cell,.03);m=Man(c,POSE,at=(.022,dy,-.13),**SH)
    c.F=np.minimum(m.body,9).astype(np.float32).copy();collar(m,h=.062,r=.0685,open_=.10,n=1);stock(c,m);head(c,m);side(c,C52,(470,160,640,330),R_+'y5.jpg',.28);turn(c,R_+'y6.jpg',((-25,0),(20,0),(65,0),(155,0)),520,ce=(0.02,1.66,-.06),R=.22)
if __name__=='__main__':
    import sys,time
    if sys.argv[1:]==['bust']:bust();sys.exit()
    t=time.time();cell=float(sys.argv[1]) if len(sys.argv)>1 else .010;c,m=build(cell);finish(c,m);print('built',round(time.time()-t,1))
    st=1.;side(c,C52,(200,150,900,1000),R_+'y1.jpg',st);side(c,C53,(600,26,690,118),R_+'y3.jpg',.14);turn(c,R_+'y2.jpg',((0,0),(50,0),(115,0),(180,0),(245,0),(310,0)),420);side(c,C52,(470,160,640,330),R_+'y5.jpg',.28);print('seen',round(time.time()-t,1))
    if len(sys.argv)>2:
        c.crisp(.9,.010,.004);fa=m.at('head',(0,1.665,.10));me=c.mesh(18000,.11,focus=(tuple(fa),.15,2.2));save('yorkduke',me,HERE+'/mesh',.012);print({k:getattr(v,'shape',v) for k,v in me.items() if k in'vf'},fa)
