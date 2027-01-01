"""Jagger's reading soldier on the Great Western Railway's war memorial, Paddington, platform 1: a letter in both hands, the greatcoat slung over the shoulders, its sleeves empty.
Man-sized here (feet at y 0, facing +z, rock from -.12); the memorial shows him at about 1.3. python gwrsoldier.py <outdir>"""
from gunners import *
def smooth(t):return t*t*(3-2*t)
def soldier():
    c=Clay((-.66,-.135,-.42),(.66,1.93,.50),.0058,.03)
    P={'thigh.R':(-.20,-1,.09),'shin.R':(-.14,-1,-.04),'foot.R':(-.55,-.28,1),'thigh.L':(.20,-1,.12),'shin.L':(.17,-1,-.07),'foot.L':(.60,-.28,1),'spine':(0,-3,0),'neck':(2,-11,0),'head':(5,-13,3),
       'arm.R':(-.30,-.95,.02),'fore.R':(.34,-.08,.94),'hand.R':(.62,.10,.78,-30),'arm.L':(.30,-.95,.02),'fore.L':(-.36,-.16,.93),'hand.L':(-.62,.06,.78,30),'curl.L':(16,30,34,38,44),'curl.R':(16,22,28,34,42)}
    m=Man(c,P,**BIG);J=m.j;print({k:J[k].round(2) for k in('wrist.L','wrist.R','lowerarm01.L','lowerarm01.R','foot.L','foot.R','upperarm01.L','lowerleg01.L')},m.at('head',(0,1.75,.05)).round(2))
    dressed(m,coat=.016,sleeve=.020,breech=.034,boot=.012,shoe=.012,gap=None);heavy(c,m,.020);trousers(c,m,.052,.20,.008)
    c.folds(sleeve_folds(m,'L',.009)+sleeve_folds(m,'R',.009),.016)
    # breeches: full at the thigh, gathered into the puttee below the knee with deep creases
    for q,g in(('L',1),('R',-1)):
        k=J['lowerleg01.'+q];h=J['upperleg01.'+q];a=J['foot.'+q];c.tube([h*.5+k*.5+V(g*.012,0,.0),k+V(g*.014,.09,.01),k+V(g*.01,-.02,.016)],[.108,.112,.090],.03,4)
        for i,(dy,w,t) in enumerate(((.20,.9,.3),(.13,1.1,-.35),(.065,1.,.25),(.01,.8,-.2))):
            o=k+V(g*.01,dy,.0);r=.114;c.cut('tube',[o+V(math.sin(b)*r,t*.10*b*g+.018*math.cos(2*b),math.cos(b)*r*1.02) for b in np.linspace(-w*1.1-.25*(i%2),w*1.1+.3*(i%2),9)],[.002,.008,.013,.008,.002],.014,3)
    # leather jerkin, belted by nothing but its own stiffness, hem in rags
    c.F=np.minimum(c.F,np.where((m.I[...,1]<1.40)&(m.I[...,1]>.86),m.pad({3:.030,4:.034,8:.03},.03),1e3)).astype(np.float32);hull(c,m,hem=.93,top=1.40,ease=.022,flare=.045,nf=5,amp=.012,op=(.02,.01,.02),t=.012,seed=5)
    g_=np.random.default_rng(4)
    def leaf(o,d,n,L,w,tw):       # a torn tongue of leather: two planes meeting on a ridge
        d=d/np.linalg.norm(d);n=n-d*(n@d);n/=np.linalg.norm(n);x=np.cross(d,n);R=about(d,tw);n=R@n;x=R@x;S=np.zeros((7,9,3))
        for a_ in range(7):
            for b_ in range(9):u=(a_-3)/3;q=b_/8;ww=w*(1-.25*abs(q-.35))*(1-q**3)*(1+.25*math.sin(9*q+u));S[a_,b_]=o+d*L*q*(1-.22*abs(u))+x*u*ww+n*(.022*(1-abs(u))*(1-q*.6)+.030*q*q)
        c.sheet(S,.0085,.002)
    for tier,(y0,r0,N) in enumerate(((.99,.222,22),(.935,.226,24),(.885,.222,24))):
        for i in range(N):
            a=-2.1+4.2*(i+.5*(tier%2)+g_.uniform(-.25,.25))/N
            if abs(a)>1.9 and tier:continue
            n=V(math.sin(a),0,math.cos(a));o=V(n[0]*r0,y0+g_.uniform(-.02,.02),.018+n[2]*r0*.84);leaf(o,V(g_.uniform(-.35,.35),-1,0)+n*g_.uniform(-.05,.22),n,g_.uniform(.10,.155),g_.uniform(.022,.036),g_.uniform(-38,38))
    # the respirator satchel hung high on the breast, its flap pulled tight
    satchel(c,m.trunk([[.0,1.255,.172]])[0],.112,.098,.034,7)
    for p,d,l,w in(((-.05,1.31,.215),(.5,-1,0),.10,.014),((.03,1.30,.22),(-.3,-1,0),.12,.012),((.07,1.26,.21),(-1,-.5,0),.09,.012),((-.02,1.22,.22),(1,.25,0),.09,.010)):d=V(*d)/np.linalg.norm(d);o=m.trunk([p])[0];c.cut('tube',[o-d*l*.5+V(0,0,.008),o+V(0,0,.003),o+d*l*.5+V(0,0,.008)],[.002,w,.002],.012,4)
    for g,y0 in((-1,1.15),(1,1.13)):   # wide shining creases over the breast
        q=m.trunk([[g*.14,y0+.05,.11],[g*.07,y0,.155],[g*-.01,y0-.02,.165]]);c.score(q,.020,.011,.010)
    ys=m.trunk([[0,1.37,.14],[.004,1.2,.16],[.0,1.05,.16]]);c.score(ys,.010,.010,.003)
    for y in(1.12,1.05):c.studs(m.trunk([[-.022,y,.18]]),.0095)
    # the coat over the shoulders, round the back from his right front edge to his left
    LV=[(1.525,.095,.075,.110,.070,.070),(1.50,.155,.090,.125,.098,.098),(1.455,.215,.105,.140,.135,.135),(1.39,.270,.135,.160,.165,.165),(1.22,.335,.180,.190,.215,.215),(.98,.405,.190,.215,.255,.262),(.70,.470,.170,.245,.262,.285),(.40,.540,.155,.275,.240,.285)]
    Y=np.array([l[0] for l in LV])[::-1];C=lambda k,y:np.interp(y,Y,np.array([l[k] for l in LV])[::-1]);nu,nv=210,70;A=np.zeros((nu,nv,3));ph=(1.1,.3,2.)
    for j in range(nv):
        q=j/(nv-1);y=1.525-(1.525-.395)*(q**1.25);W,zf,zb,gr,gl=[C(k,y) for k in range(1,6)];dy=(.02*math.sin(q*3)*0)
        for i in range(nu):
            u=i/(nu-1);s=-1+2*u   # -1 right edge, 0 middle of the back, 1 left edge
            a=abs(s);sg=np.sign(s) or 1;g=gr if s<0 else gl
            if a>.62:      # front panel: from the side round to the edge
                t=(a-.62)/.38;th=t*math.pi/2;x=g+(W-g)*math.cos(th)**.75;z=zf*math.sin(th)**.8
            else:th=(1-a/.62)*math.pi/2;x=W*math.cos(th)**.8;z=-zb*math.sin(th)**.85
            n=V(sg*x/W**2,0,(z/(zf if z>0 else zb)**2));n/=np.linalg.norm(n)+1e-9;f=np.clip((1.36-y)/.9,0,1)**.8
            w=math.sin(a*19+ph[0]+.7*f*sg)*.6+.5*math.sin(a*33+ph[1]*sg);w=math.copysign(abs(w)**.7,w);p=V(sg*x,y-.035*max(0,1-a*1.6)*0,z-.01)+n*((.030 if a<.62 else .011)*f*w+.010*f*math.sin(6*y+s*5)+.012*f**4*math.sin(s*31));A[i,j]=p
    A[:,:,1]+=(np.linspace(0,1,nv)**4)[None]*(.018*np.sin(np.linspace(0,1,nu)*23))[:,None]
    D=A.reshape(-1,3);T=c.F
    for _ in range(3):d=c.at(T,D);n=c.grad(T,D,c.c*2);D=D+n*np.clip(.012-d,0,.05)[:,None]
    A=D.reshape(A.shape);A[:,1:-1]=.25*A[:,:-2]+.5*A[:,1:-1]+.25*A[:,2:];A[1:-1]=.2*A[:-2]+.6*A[1:-1]+.2*A[2:];t=np.full((nu,nv),.0115);t[:15]*=1.55;t[-15:]*=1.55;c.sheet(A,t,.0015);COAT=A
    print('coat',A[...,0].min().round(2),A[...,0].max().round(2),A[...,1].min().round(2))
    # facing turned back along both edges, with its buttons
    for e,g in((7,-1),(-8,1)):
        for k in(20,31,42,52):p=A[e][k];n=V(g*.35,0,.94);c.ell(p+n*.016,(.0125,.0125,.006),.001,(g*20,0,0))
    # the empty sleeves, flat and broken at the elbow
    for g in(-1,1):
        S=[V(g*.235,1.385,-.01),V(g*.325,1.20,.0),V(g*.415,1.03,.025),V(g*.482,.865,.03)];K_=c.F;c.F=np.full_like(K_,1e3);c.tube(S,[.056,.072,.078,.088],0,6,flat=.36,axis=(1,.3*g*0,-.2*g));c.tube([S[3]*.72+S[2]*.28,S[3]],[.090,.092],.002,3,flat=.38,axis=(1,0,-.2*g));c.cut('tube',[S[3]+V(0,.05,0),S[3]+V(g*.01,-.06,0)],[.066,.078],.002,2,flat=.28,axis=(1,0,-.2*g))
        for yy,l in((1.14,.05),(1.08,-.05),(1.0,.05),(.95,-.03)):o=V(g*(.365+(1.14-yy)*.50),yy,.02);c.cut('tube',[o+V(g*.055,-l,-.06),o+V(g*.050,0,.02),o+V(g*.0,l,.062)],[.003,.011,.003],.008,3)
        c.F=np.minimum(K_,c.F)
    # broad collar, standing away from the neck and turned down to long points at the shoulders
    n1=121;B_=np.zeros((n1,14,3));pt=lambda K,a:np.array([np.interp(a,np.linspace(0,1,len(K)),[k[i] for k in K]) for i in range(3)])
    lo_=[(0,1.475,-.105),(.060,1.474,-.090),(.100,1.468,-.040),(.120,1.460,.020),(.165,1.458,.060),(.240,1.482,.058),(.335,1.528,.020)];hi=[(0,1.585,-.150),(.085,1.588,-.130),(.145,1.600,-.080),(.175,1.606,-.030),(.215,1.596,.0),(.275,1.570,.012),(.340,1.538,.016)]
    L_=spline(lo_,8);H_=spline(hi,8)
    for i in range(n1):
        s=-1+2*i/(n1-1);a=abs(s);g=np.sign(s) or 1;l=pt(L_,a);h=pt(H_,a)
        for j in range(14):q=j/13;p=l*(1-q)+h*q;n=V(.5,.1,-.6);p=p+n*.022*math.sin(q*math.pi)*(1-a*.3);B_[i,j]=p*V(g,1,1)+V(0,.004*math.sin(a*14)*q,0)
    t=np.full((n1,14),.0125);t[:,-2:]*=1.3;c.sheet(B_,t,.003)
    # and the lapels thrown open below it
    for g in(-1,1):
        K1=[V(g*.110,1.475,.085),V(g*.150,1.40,.150),V(g*.190,1.30,.195)];K2=[V(g*.215,1.49,.070),V(g*.275,1.425,.110),V(g*.215,1.30,.190)];K1=spline(K1,8);K2=spline(K2,8);S=np.stack([K1*(1-q)+K2*q+V(0,0,.018*math.sin(q*3.1)) for q in np.linspace(0,1,9)],1);c.sheet(S,.0105,.002)
    # ribbed scarf: once round the throat, one end down his right side, the other across to his left
    def scarf(K,w,rib=.0235,fl=.24,ax=(0,0,1),fr=True):
        K=np.array(K);c.tube(K,w,.004,7,flat=fl,axis=ax);Q=spline(K,40);l=np.r_[0,np.cumsum(np.linalg.norm(np.diff(Q,axis=0),axis=1))];a=np.array(ax,float)
        for s in np.arange(rib*.7,l[-1],rib):
            p=V(*[np.interp(s,l,Q[:,k]) for k in range(3)]);d=V(*[np.interp(min(l[-1],s+.01),l,Q[:,k]) for k in range(3)])-V(*[np.interp(max(0,s-.01),l,Q[:,k]) for k in range(3)]);d/=np.linalg.norm(d)+1e-9;x=np.cross(a,d);x/=np.linalg.norm(x);z=np.cross(d,x);ww=np.interp(s/l[-1],np.linspace(0,1,len(np.atleast_1d(w))),np.atleast_1d(w));z*=np.sign(z@a) or 1
            c.cut('tube',[p+x*ww*u+z*(ww*fl*math.sqrt(max(0,1-u*u))+.002) for u in(-1,-.6,0,.6,1)],.0072,.002,2)
    c.tube([m.at('neck01',(math.sin(b)*.080,1.455+.010*math.cos(b),.016+math.cos(b)*.084)) for b in np.linspace(0,6.283,25)],.026,.005,2)
    scarf([V(-.055,1.49,.085),V(-.125,1.43,.150),V(-.165,1.30,.205),V(-.195,1.12,.235),V(-.200,.95,.245),V(-.195,.80,.240)],[.042,.058,.062,.062,.062,.066])
    scarf([V(.045,1.49,.095),V(.060,1.43,.160),V(.130,1.33,.205),V(.190,1.20,.235),V(.205,1.06,.240)],[.042,.058,.062,.062,.056])
    scarf([V(-.075,1.475,.07),V(-.02,1.45,.135),V(.05,1.455,.135),V(.085,1.47,.07)],[.034,.040,.040,.034],.022,.5)
    for i in range(11):x=-.250+.011*i;c.tube([V(x,.80,.242),V(x+g_.uniform(-.006,.006),.755,.248),V(x+g_.uniform(-.01,.01),.705+g_.uniform(-.012,.012),.246)],[.0068,.0066,.0045],.0015,3)
    c.crisp(1.15,.013,.006);hands(c,m,(7,1,2));gaunt(c,m)
    # forearms in front of the coat: cuffs of the tunic
    for q in'LR':cuff(m,q,0,.55,.90,.050)
    # the letter, held in both hands and bent in the middle; its back to us
    wl=(J['finger3-1.L']+J['wrist.L'])/2;wr=(J['finger3-1.R']+J['wrist.R'])/2;mid=(wl+wr)/2;print('hands',wl.round(3),wr.round(3));n=33;S=np.zeros((n,14,3))
    for i in range(n):
        s=-1+2*i/(n-1)
        for j in range(14):q=j/13;S[i,j]=V(mid[0]+.01+s*.112,mid[1]+.006+.036*abs(s)**1.2-q*.112-.02*(1-abs(s)),mid[2]+.098-.055*abs(s)**1.1+q*.085)
    K_=c.F;c.sheet(S,.0072,.001);H=V(0,0,0)
    strap(c,m);helmet(c,m,-5,y=1.710,z=.046,s=.98)
    # coarse stuff: the coat's skin is broken like bark
    from scipy.ndimage import gaussian_filter as gf
    N=gf(np.random.default_rng(6).standard_normal(c.F.shape).astype(np.float32),(.95,1.9,.95));N/=N.std();I=m.I;dd=np.full(c.F.shape,1e3,np.float32);K_=c.F;c.F=dd;c.sheet(COAT,.024,0);near_=c.F<.010;c.F=K_;c.F=(c.F+np.where(near_&(I[...,1]<1.40),np.clip(N,-1.4,1.8)*.0019,0)).astype(np.float32)
    # the rock: a split block, its faces flat
    c.ell((0,-.066,.0),(.425,.066,.275),.002,box=.004)
    for o,r_,a_ in(((.0,.0,-.10),(.34,.04,.15),(8,-7,4)),((-.27,-.005,.0),(.15,.034,.25),(-12,3,-5)),((.27,-.006,.02),(.16,.034,.24),(15,4,6)),((-.08,.04,-.12),(.12,.07,.07),(40,-22,24)),((-.02,.05,-.15),(.07,.07,.06),(-35,18,-28)),((.02,-.03,.2),(.36,.022,.075),(2,9,2))):c.ell(o,r_,.010,a_,box=.006)
    for o,r_,a_ in(((-.2,-.05,.31),(.25,.05,.05),(14,20,8)),((.25,-.09,.31),(.22,.04,.05),(-10,-18,-6)),((.46,-.02,.1),(.05,.08,.2),(8,0,22)),((-.46,-.05,-.05),(.05,.08,.2),(-10,0,-24)),((.0,.015,.27),(.12,.03,.05),(0,35,10))):c.cut('ell',o,r_,.002,a_,box=.003)
    boots(c,m)
    hc=m.at('head',(0,1.62,.09));return c.mesh(18000,.15,focus=[(tuple(hc),.16,1.6)])
if __name__=='__main__':save('gwrsoldier',soldier(),sys.argv[1] if len(sys.argv)>1 else '../../mesh')
