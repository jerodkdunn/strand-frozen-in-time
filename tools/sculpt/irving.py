"""Henry Irving: frock coat under the open robe of a doctor of letters, right hand at the hip, mortar-board in the left; on a bronze base with wreath, monogram, wings and the two masks."""
from dress import *
def ring_sheet(c,f,nu,nv,t,k=.004,close=True,a0=-math.pi,a1=math.pi,edge=1.6):
    P=np.array([[f(a0+(a1-a0)*i/(nu-1),j/(nv-1)) for j in range(nv)] for i in range(nu)],float);T=np.full((nu,nv),t,float)*(1+(edge-1)*np.exp(-(nv-1-np.arange(nv))/2.)[None])
    return P,T
def hug(c,F,X,o):
    for _ in range(4):d=c.at(F,X);X=X+c.grad(F,X,.006)*np.clip(o-d,-.03,.03)[:,None]
    X=X.copy();X[1:-1]=.25*X[:-2]+.5*X[1:-1]+.25*X[2:];return X
def solid(c,gap=.007,keep=.020):
    """fill what no eye can reach: everything further than keep from the air around the figure"""
    from scipy.ndimage import distance_transform_edt,label
    o=np.pad(c.F>gap,1,constant_values=True);l,_=label(o);r=(l==l[0,0,0])[1:-1,1:-1,1:-1];d=distance_transform_edt(~r)*c.c;c.F=np.where(d>keep,np.minimum(c.F,-(d-keep+.001)),c.F).astype(np.float32)
def outside(c,F,P,lim,n=2):
    Q=P.reshape(-1,3)
    for _ in range(n):d=c.at(F,Q);g=c.grad(F,Q,c.c*2);Q=Q+g*np.clip(lim-d,0,.06)[:,None]
    P=Q.reshape(P.shape);P[:,1:-1]=.25*P[:,:-2]+.5*P[:,1:-1]+.25*P[:,2:];return P
def base(c):
    """in units of the figure: top at y=0, foot at y=-.358"""
    I=np.stack(np.meshgrid(*[np.arange(n)*c.c+o for n,o in zip(c.n,c.lo)],indexing='ij'),-1).astype(np.float32);y=I[...,1];m=np.maximum(np.abs(I[...,0]),np.abs(I[...,2]));r=np.hypot(I[...,0],I[...,2])
    H=np.interp(y,[-.37,-.318,-.316,-.300,-.285,-.27,-.22,-.17,-.12,-.08,-.062,-.060,-.045,-.043,-.018,-.016,0],[.415,.415,.392,.392,.380,.350,.305,.278,.266,.270,.285,.300,.302,.318,.322,.300,.298]);F=np.maximum(np.maximum(m-H,y),-.358-y)*.85;c.F=np.minimum(c.F,F.astype(np.float32))
    L=lambda P:np.array(P,float)
    h=lambda y_:float(np.interp(y_,[-.316,-.285,-.27,-.22,-.17,-.12,-.08],[.392,.380,.350,.305,.278,.266,.270]))
    for q in range(4):       # corner consoles: a small volute under the slab, a long S, a big foot
        c.frame((0,0,0),rot(90*q+45));S=spline(np.array([(0,-.088,.436),(0,-.070,.418),(0,-.082,.392),(0,-.125,.374),(0,-.180,.390),(0,-.228,.424),(0,-.260,.462),(0,-.280,.492),(0,-.295,.508),(0,-.305,.500)]),8);t=np.linspace(0,1,len(S));wd=.034+.030*t;tg=np.gradient(S,axis=0);tg/=np.linalg.norm(tg,axis=1,keepdims=True);nr=np.cross(V(1,0,0),tg)
        for f in np.linspace(-1,1,13):c.tube([S[i_]+V(f*wd[i_],0,0)+nr[i_]*(-.012*f*f) for i_ in range(len(S))],.013+.006*np.sin(np.pi*t)+(.0045 if abs(abs(f)-.83)<.1 else -.002),.0015,1)
        c.tube([S[i_]+nr[i_]*.014 for i_ in range(14,len(S)-8)],[.002,.010,.012,.010,.002],.002,2,flat=.7)
        for g in(-1,1):c.tube([(g*.036,-.088+.018*math.cos(a)*(1-a/16),.424+.018*math.sin(a)*(1-a/16)) for a in np.linspace(0,11,30)],.006,.001,1);[c.tube([S[30]+V(g*.008,0,0)+nr[30]*.016,S[38+4*u]+V(g*(.020+.006*u),0,0)+nr[38]*.018,S[46+4*u]+V(g*(.034+.006*u),0,0)+nr[46]*.006],[.004,.009,.0015],.001,4) for u in range(3)]
        c.frame()
        c.frame((0,0,0),rot(90*q));z=lambda y_,o=0.:h(y_)+o
        for g in(-1,1):      # wings above, acanthus scrolls below
            for i in range(7):
                u=i/6;x0=g*(.085+.012*i);P=[(x0,-.165+.070*u-.01,z(-.14,.000)),(g*(.12+.022*i),-.118+.030*u,z(-.11,.010)),(g*(.165+.022*i-.03*u*u),-.088+.012*u,z(-.09,.008))];c.tube(P,[.006,.011,.0015],.001,5,flat=.7,axis=(0,1,0),gn=3,gd=.3)
            a=np.linspace(0,8.6,38);rr=.050*np.exp(-a*.17);cx,cy=g*.205,-.255;c.tube([(cx-g*math.cos(t+2.2)*r_,cy+math.sin(t+2.2)*r_,z(cy+math.sin(t+2.2)*r_,.012)) for t,r_ in zip(a,rr)],np.linspace(.016,.007,38),.002,2);c.ell((cx,cy,z(cy,.016)),(.012,.012,.010),.002)
            for i in range(5):t=.5+i*.55;c.tube([(cx+g*math.cos(t)*.035,cy+math.sin(t)*.035,z(cy,.012)),(cx+g*math.cos(t+.25)*.062,cy+math.sin(t+.25)*.060,z(cy+.04,.018)),(cx+g*math.cos(t+.7)*.080,cy+math.sin(t+.7)*.066,z(cy+.05,.006))],[.007,.014,.002],.002,5,flat=.7)
            c.tube([(g*.095,-.290,z(-.29,.010)),(g*.13,-.235,z(-.235,.014)),(g*.165,-.215,z(-.215,.012)),(g*.215,-.195,z(-.195,.004))],[.016,.014,.011,.003],.003,5)
        if q%2==0:           # laurel wreath round HI
            C=(0,-.205);R=.078
            for i in range(30):
                t=i/30*2*math.pi
                for o,e in((-1,.35),(1,-.35),(0,0)):p=lambda t,r_:(math.cos(t)*r_,C[1]+math.sin(t)*r_,z(C[1]+math.sin(t)*r_,.016));c.tube([p(t,R+o*.006),p(t+.10,R+o*.014),p(t+.22,R+o*.017)],[.004,.0085,.0012],.001,3,flat=.6,axis=(0,0,1))
            zz=lambda y_:z(y_,.008);d=lambda P,r_=.0055:c.tube([(a,b,zz(b)) for a,b in P],r_,.001,1)
            for x in(-.030,.016):d([(x,-.158),(x,-.252)])
            d([(-.030,-.205),(.016,-.205)]);d([(.034,-.158),(.034,-.252)]);d([(-.007,-.168),(-.007,-.242)],.004)
            for x in(-.030,.016,.034):
                for yy in(-.158,-.252):d([(x-.011,yy),(x+.011,yy)],.0035)
        else:                # masks: tragedy on the actor's right hand, comedy on his left
            tr=q==3;k=1.0;M=lambda x,y_,o:(x*1.45,-.196+y_*1.22,z(-.196+y_*.6)+o*1.25-.004)
            c.ell(M(0,0,.012),(.084,.098,.055),.008);c.ell(M(0,.035,.034),(.064,.030,.020),.010)
            for g in(-1,1):
                c.tube([M(g*.008,.020+(.018 if tr else .006),.055),M(g*.026,.030,.056),M(g*.048,.012+(0 if tr else .014),.040)],[.006,.0085,.004],.003,4);c.ell(M(g*.025,.008,.054),(.020,.0095,.018),.002,sub=True);c.ell(M(g*.032,-.022,.042),(.022,.022,.016),.008);c.tube([M(g*.012,-.018,.060),M(g*.030,-.034,.054),M(g*.036,-.060 if tr else -.040,.044)],.0045,.003,4)
            c.tube([M(0,.028,.056),M(0,.005,.066),M(0,-.014,.073)],[.007,.009,.012],.004,4)
            c.tube([M(x,-.050-(-1 if not tr else 1)*.5*abs(x)**1.3*6,.056) for x in(-.030,-.016,0,.016,.030)],[.005,.011,.014,.011,.005],.002,4,sub=True);c.tube([M(x,-.078,.040) for x in(-.02,0,.02)],.014,.008,3)
            g=np.random.default_rng(q)
            for i in range(26):t=-.25+i/25*3.64;u=(.056+.004*g.random());p0=(math.cos(t)*u,.030+math.sin(t)*.050,.030);e=1.45+.25*g.random();c.tube([M(*p0),M(p0[0]*1.25,p0[1]*1.18+.006,.034),M(p0[0]*e,p0[1]*e-.012,.012+.010*g.random())],[.010,.012,.002],.002,4,gn=3,gd=.3)
    c.frame()
def irving(cell=.0052,tris=24000):
    c=Clay((-.60,-.385,-.60),(.60,1.86,.60),cell,.03)
    P={'move':(0,-.012,-.03),'thigh.L':(.10,-1,.26),'shin.L':(.06,-1,.10),'foot.L':(.28,-.52,1),'thigh.R':(-.07,-1,-.02),'shin.R':(-.05,-1,-.10),'foot.R':(-.55,-.54,1),'root':(0,0,0),'spine':(-6,-3,2),'neck':(-10,3,0),'head':(-26,8,0),
       'arm.R':(-.58,-.78,-.16),'fore.R':(.50,-.30,.80),'hand.R':(.80,-.42,.42,-20),'curl.R':(10,22,26,28,30),'arm.L':(.30,-.95,.02),'fore.L':(.08,-.93,.34),'hand.L':(-.02,-.95,.30,10),'curl.L':(20,40,42,44,46)}
    m=Man(c,P,sex='male',age='old',muscle='averagemuscle',more={'head-age-incr':.35,'cheek-volume-decr':.9});J=m.j;tr=lambda x,y,z:m.trunk([[x,y,z]])[0]
    g0=min(J['foot.L'][1],J['foot.R'][1])
    dressed(m,coat=.010,sleeve=.016,breech=.020,boot=.022,shoe=.008,gap=None);shoes(c,m)
    # trousers hang straight from the knee
    for s in'LR':
        k_=J['lowerleg01.'+s];a=J['foot.'+s];d=(a-k_)/np.linalg.norm(a-k_);c.tube([seg(J['upperleg01.'+s],k_,.55)+V(0,0,.005),k_+V(0,0,.008),seg(k_,a,.5)+V(0,0,-.004),a+V(0,-.005,.006)],[.085,.073,.066,.062],.012,5)
    c.folds([(J['lowerleg01.'+s]+V(0,0,.03),.10,(1,.35,.2),.003) for s in'LR']+[(seg(J['lowerleg01.'+s],J['foot.'+s],.6),.09,(.9,.5,.2),.003) for s in'LR']+[(J['foot.'+s]+V(0,.055,.03),.07,(1,.15,.2),.006) for s in'LR'],.016)
    # the coat, hung from the hull of the trunk
    I=m.I;ok=(m.body<0)&np.isin(m.L,[3,4,8])&(np.abs(I[...,0])<.20);na=181;A=np.linspace(-math.pi,math.pi,na);D=np.stack([np.sin(A),np.cos(A)],1);HEM=.38;Y=np.linspace(HEM,1.41,86);S=np.zeros((86,na));ctr=np.array([tr(0,max(y,.95),.012)*[1,0,1]+[0,y,0] for y in Y])
    for i,y in enumerate(Y):
        p=I[ok&(np.abs(I[...,1]-max(y,.88))<c.c)][:,[0,2]]-ctr[i,[0,2]];h=(p@D.T).max(0);S[i]=np.min(h[None]/np.maximum(D@D.T,.05)+(D@D.T<.05)*9,axis=1)
    k=int(np.argmin(abs(Y-1.03)));S[:k-4]=np.maximum.accumulate(S[:k-4][::-1],0)[::-1];S=gaussian_filter(S,(2.6,2.6),mode=('nearest','wrap'));q=np.clip((1.03-Y)/(1.03-HEM),0,1)[:,None]
    R=S+.017+.078*q**1.1*(.75+.25*np.abs(np.sin(A)))+.014*q**.7*(np.sin(7*A+.5*q+.6)+.6*np.sin(13*A+1.1))*(.35+.65*(np.abs(A)>.5))-.001*np.exp(-((Y-1.03)/.012)**2)[:,None]+.003*np.sin(40*(Y[:,None]-1)+3*A)*np.exp(-((Y[:,None]-1.05)/.12)**2);R[-5:]-=np.array([.002,.006,.014,.026,.042])[:,None]
    TR=c.F.copy()
    def pt(i,a,o=0.):r_=np.interp(a,A,R[i]);return ctr[i]+V((r_+o)*math.sin(a),0,(r_+o)*math.cos(a))
    a0=.20                    # closing line, a hand to his left of the middle
    for sd in(1,-1):          # two fronts; the lower edges fall apart
        N=100;G=np.zeros((N,86,3));T=np.zeros((N,86))
        for i in range(86):
            f=max(0,(.80-Y[i])/(.80-HEM))**1.2;e=(a0+.13*f) if sd>0 else (a0-.03-.17*f);e2=math.pi
            for j in range(N):
                u=j/(N-1);a=(e+(e2-e)*u) if sd>0 else (e-(e+e2)*u);o=(.007 if sd>0 else 0)*max(0,1-u*9);G[j,i]=pt(i,a,o)+V(0,(1-i/12)*.022*(1-abs(math.cos(a*.5)))*(i<12)-.02*(i<12)*(1-i/12)*(u<.25)*(1-u*4),0);G[j,i,1]+=(.055*math.sin(a)+.012*math.sin(5*a+1))*max(0,(.95-Y[i])/(.95-HEM))**1.5;T[j,i]=.0075*(1+.7*math.exp(-i/2.)+.5*math.exp(-j/2.))
        c.sheet(G,T,.003)
    c.sheet(np.array([[pt(i,a,-.012) for i in range(k-14,84)] for a in A]),.022,.004);FC=c.F.copy()
    # body of the coat is solid above the waist
    for i in range(k-10,80,6):c.tube([ctr[i],ctr[min(85,i+6)]],float(R[i:i+6].min())*.86,.01,2)
    # waist seam, buttons in two rows, lapels
    c.tube([pt(k,a,.0055) for a in np.linspace(-1.5,1.5,60)],.004,.002,2)
    iy=lambda y:int(np.argmin(abs(Y-y)))
    for n,y in enumerate((1.265,1.195,1.120,1.045)):
        for a in(a0+.18+.05*n*0,a0-.52-.02*(3-n)):c.ell(pt(iy(y),a,.011),(.0125,.0125,.006),.0015)
    for sd in(1,-1):
        L=[];yy=np.linspace(0,1,16);top=1.415;bot=1.285
        for u in yy:
            y=bot+(top-bot)*u;i=iy(y);e=a0*(1-u)+sd*.02*(1-u)+sd*(.44*u);w=.60*math.sin(min(1,u*1.25+.10)*math.pi*.62)*(1 if u<.80 else .80);L.append([pt(i,e+sd*w*v,.010+.010*math.sin(v*3.1)+.004*v) for v in np.linspace(0,1,9)])
        L=np.array(L);T=np.full(L.shape[:2],.0065);T[:,-1]*=1.5;c.sheet(L,T,.002)
    # shirt and neckcloth in the opening, high collar with open points
    c.tube([tr(0,1.30,.125),tr(0,1.38,.105),m.at('neck01',(0,1.455,.066))],[.030,.045,.040],.01,4,flat=.6,axis=(0,0,1));nk=lambda *p:m.at('neck01',p)
    for g in(-1,1):c.sheet(np.array([[nk(math.sin(a)*(.062+.006*q_),1.462+.052*q_*(1-.0*a),.012+math.cos(a)*(.064+.016*q_)) for q_ in np.linspace(0,1,8)] for a in np.linspace(g*.32,g*3.14,40)]),.006,.003);
    for g in(-1,1):c.tube([nk(0,1.452,.090),nk(g*.030,1.462,.090),nk(g*.058,1.455,.072)],[.009,.017,.010],.003,4,flat=.7);c.tube([nk(g*.004,1.45,.094),nk(g*.014,1.405,.108),nk(g*.020,1.365,.120)],[.008,.014,.010],.003,4,flat=.5,axis=(0,0,1))
    c.ell(nk(0,1.452,.094),(.013,.012,.010),.003)
    c.folds(sleeve_folds(m,'L',.006)+sleeve_folds(m,'R',.007)+[(pt(iy(1.10),a,0),.09,(math.cos(a),-.5,-math.sin(a)),.0035) for a in(-.9,.9)]+[(pt(iy(.98),a,0),.10,(.15*a,-1,.1),.004) for a in(-1.1,-.5,.6,1.1)],.013)
    # ---- the robe: yoke, long fronts, back to the heels
    BD=c.F.copy();ph=(.7,2.1,4.0);hemy=g0-.030;nv=70;nu=221
    OP=lambda w:.62+.30*w
    def rob(u,v):
        s=1 if u>=0 else -1;w0=max(0,(v-.17)/.83);op=OP(w0)*(1.12 if s<0 else .92);a=s*(op+(math.pi-op)*(1-abs(u)));ca,sa=math.cos(a),math.sin(a)
        n0=tr(sa*.084,1.462+.016*max(0,-ca),.004+ca*.088);sh=tr(sa*.190,1.425-.035*max(0,ca)+.012*max(0,-ca),-.004+ca*(.112 if ca<0 else .145))
        if v<.17:w=v/.17;return n0*(1-w)+sh*w+V(0,.026*math.sin(w*math.pi),0)
        w=w0;y=sh[1]*(1-w)+(hemy+.018*max(0,-ca)*0+.05*(abs(u)>.9)*(abs(u)-.9)*10)*w;rx=.190+.020*w+.148*w**1.4;rz=(.125+.085*min(1,w*3.2)**.8+.030*w**1.5 if ca<0 else .150+.035*w+.095*w**1.4);cz=-.01-.030*w**1.5;cc=tr(0,min(1.4,max(.95,y)),0)
        b_=a+.10*math.sin(2.3*a+1)+.05*math.sin(5*a+2.5*w);f1=math.sin(9*b_+ph[0]+.7*w);f2=math.sin(16*b_+ph[1]-1.1*w);k=(.005+.027*w**.7)*((1-2*abs(f1)**.7)*.75+.5*f2+.22*math.sin(31*a+ph[2]+w));return V(cc[0]*(1-.6*w)+sa*(rx+k),y,cz+cc[2]*(1-w)+ca*(rz+k))
    P_,T=ring_sheet(c,rob,nu,nv,.0125,close=False,a0=-1,a1=1);P_=outside(c,BD,P_,.013);c.sheet(P_,T,.004)
    # facings of the two fronts, turned back a little
    for e,s in((0,-1),(-1,1)):
        ed=P_[e];inn=P_[e+(9 if e==0 else -9)];out=c.grad(BD,ed,.01)
        c.tube(ed[2:]+out[2:]*.004,.0095,.003,1);0
    # ---- wide sleeves
    for s in'LR':h_,e_=J['upperarm01.'+s],J['lowerarm01.'+s];g=1 if s=='L' else -1;c.tube([h_+V(-g*.045,.018,0),h_+V(g*.008,.012,0),seg(h_,e_,.45)+V(g*.008,0,0)],np.array([.078,.084,.088])*(1 if s=='L' else .88),.022,5)
    def sleeve(s,path,rx,ry,dn,bk,am,sd):
        P_=spline(np.array(path),18);n=len(P_);t_=np.linspace(0,1,n);rx=np.interp(t_,np.linspace(0,1,len(rx)),rx);ry=np.interp(t_,np.linspace(0,1,len(ry)),ry);dn=np.interp(t_,np.linspace(0,1,len(dn)),dn);tg=np.gradient(P_,axis=0);tg/=np.linalg.norm(tg,axis=1,keepdims=True);G=np.zeros((73,n,3));fx=gaussian_filter(np.cross(tg,np.array(bk)),(2,0));fx/=np.linalg.norm(fx,axis=1,keepdims=True);fy=np.cross(fx,tg)
        for i in range(73):
            a=i/72*2*math.pi
            for j in range(n):
                q_=t_[j];ins=.011*(.5+.5*math.cos(math.pi*min(1,q_/.75)));kk=am*q_**.8*(math.sin(7*a+sd+2.2*q_)+.5*math.sin(12*a+2*sd-3*q_));p=P_[j]+fx[j]*math.cos(a)*(rx[j]+kk-ins)+fy[j]*math.sin(a)*(ry[j]+kk-ins);low=max(0,-(fx[j][1]*math.cos(a)*rx[j]+fy[j][1]*math.sin(a)*ry[j])/max(rx[j],ry[j]));G[i,j]=p-V(0,dn[j]*low**1.2,0)
        T=(.0095+.022*(.5+.5*np.cos(math.pi*np.clip(t_/.75,0,1))))[None]*np.ones((73,1))*(1+.8*np.exp(-(n-1-np.arange(n))/1.5)[None]);c.sheet(G,T,.006);return G
    h,e,w=J['upperarm01.R'],J['lowerarm01.R'],J['wrist.R'];d=(w-e)/np.linalg.norm(w-e);up=V(-.1,1,.0)
    sleeve('R',[h+V(.065,.004,0),seg(h,e,.30)+V(-.010,.004,-.01),seg(h,e,.72)+V(-.03,.0,-.01),e+V(-.030,-.012,-.005)+d*.02,seg(e,w,.45)+V(-.02,-.012,0),seg(e,w,.86)+V(0,-.008,.0)],[.066,.104,.112,.108,.096,.082],[.070,.108,.110,.102,.086,.068],[.0,.03,.12,.30,.44,.38],(.2,.1,1),.0085,1.)
    h,e,w=J['upperarm01.L']+V(.012,0,0),J['lowerarm01.L'],J['wrist.L']
    G=sleeve('L',[h+V(-.065,.004,0),seg(h,e,.35)+V(.006,.0,-.015),e+V(.014,.0,-.045),seg(e,w,.55)+V(.022,0,-.085),seg(e,w,1.02)+V(.030,-.02,-.115),seg(e,w,1.30)+V(.040,-.02,-.120)],[.066,.110,.114,.114,.118,.128],[.070,.124,.144,.160,.174,.180],[0,0,.0,.0,.02,.05],(0,.1,1),.011,2.2)
    c.folds([(seg(J['upperarm01.'+s],J['lowerarm01.'+s],f)+V(g*.05,0,.05),.11,dr,.007) for s,g in(('L',1),('R',-1)) for f,dr in((.15,(g*.4,-1,.1)),(.7,(g*.2,-1,.3)))]+[(J['lowerarm01.R']+V(-.05,-.10,.05),.13,(.5,-.9,.3),.008)],.015)
    # hood band across the collar, and a ribbon at his left breast
    q_=[tr(-.135,1.440,.085),tr(-.075,1.442,.118),tr(0,1.428,.142),tr(.075,1.442,.122),tr(.135,1.440,.090)];Q=spline(np.array(q_),6);c.tube(Q,.0105,.003,1);c.tube(Q+V(0,-.010,.004),.0055,.002,1);b=tr(.082,1.425,.142);c.ell(b,(.016,.015,.011),.002)
    for g in(-1,1):c.sheet(np.array([[b+V(g*.004+ (g*.014+.010)*t+.012*(v-.5),-.085*t-.002,.014+.004*math.sin(t*7+g)) for t in np.linspace(0,1,14)] for v in np.linspace(0,1,4)]),.0045,.001)
    # ---- mortar-board hanging from the left hand
    w=J['wrist.L'];f=m.G['wrist.L'];hp=w+V(.004,-.125,.055);Rt=rot(-6,-12,38);c.frame(hp+V(.062,-.082,-.002),Rt)
    bd=np.array([[ (x,y,.020*(x/.125)**2+.016*(y/.125)**2) for y in np.linspace(-.125,.125,20)] for x in np.linspace(-.125,.125,20)]);c.sheet(bd,.0055,.001);c.sheet((np.array([[(.082*math.cos(a)*(1-.10*q),.090*math.sin(a)*(1-.1*q),-.008-.055*q) for q in np.linspace(0,1,8)] for a in np.linspace(0,6.2832,40)])),.0055,.001);c.tube([(0,0,.006),(.05,.03,.012),(.10,.05,.026),(.118,.02,.030),(.122,-.06,.032)],[.004,.004,.004,.007,.009],.001,4);c.frame()
    c.crisp(1.0,.012,.004);hands(c,m,(7,1,2));c.F=np.minimum(c.F,1e3)
    # ---- the hair: high brow, long waves over the ears, curled at the nape
    H=lambda x,y,z:m.at('head',(x,y-.052,(z+.012)*1.08+.048));S_=m.G['head'];c.frame(H(0,1.690,-.012),S_);c.ell((0,.006,-.012),(.0750,.070,.094),.012);c.frame();SK=c.F.copy()
    for sd in(-1,1):
        for r in range(17):
            u=r/16;st=np.array([sd*(.010+.054*min(1,u*1.5)),1.774-.055*max(0,u-.2)**1.2,.052-.012*u-.045*max(0,u-.45)]);md=np.array([sd*(.085-.004*u),1.722-.020*u,.030-.085*u]);lo=np.array([sd*(.094-.020*u),1.650-.008*u,.006-.082*u]);en=np.array([sd*(.099-.045*u),1.585-.004*math.sin(r*2.1),-.002-.098*u]);Q_=[st,seg(md,st,.45)+[sd*.014,.020,.0],md,lo,en];t=np.linspace(0,4,17);C=np.array([np.interp(t,range(5),[x[j] for x in Q_]) for j in range(3)]).T;C[1:-1]=.25*C[:-2]+.5*C[1:-1]+.25*C[2:]
            C[:,1]+=.005*np.sin(t*3.6+u*3)*np.sin(np.pi*t/4);C[:,2]+=.006*np.sin(t*3.1+r*1.3)*np.sin(np.pi*t/4);X=np.array([H(*p) for p in C]);X=hug(c,SK,X,.004+(.006+.018*min(1,u*3+.15))*np.sin(np.pi*np.clip(np.linspace(.0,1,len(X)),0,.93))**.8+.0035*(r%2));n=c.grad(SK,X,.006);en_=X[-1];o=n[-1]*.012;X=np.vstack([X,en_+o-S_@V(0,.004,0),en_+o*1.9+S_@V(0,.008,0)]);tt=np.linspace(0,1,len(X));c.tube(X,.0028+.0078*np.sin(np.pi*np.clip(tt*.84+.08,0,1))**.7,.0012,3,gn=3,gd=.38,gp=r*1.7,flat=.7)
    for r in range(13):
        x=(r/12-.5)*.13;C=[(x*.55,1.785-.1*abs(x),.056-.15*abs(x)),(x*.9,1.782-.4*abs(x),.0),(x*1.1,1.735,-.095+.3*abs(x)),(x*1.1,1.660,-.108+.25*abs(x)),(x*1.15,1.592-.004*(r%3),-.085+.15*abs(x))];X=spline(np.array([H(*p) for p in C]),5);X=hug(c,SK,X,np.interp(np.linspace(0,1,len(X)),[0,.3,.7,1],[.004,.010,.014,.012])+.003*(r%2));c.tube(X,np.interp(np.linspace(0,1,len(X)),[0,.25,.5,.75,1],[.003,.0085,.0105,.0105,.002]),.0012,1,gn=3,gd=.38,gp=r,flat=.7)
    # brows, and the long lines from nose to mouth; hollow cheeks
    H0=lambda *p:m.at('head',p)
    for g in(-1,1):
        c.score([H0(g*.017,1.585,.158),H0(g*.030,1.568,.146),H0(g*.033,1.548,.138)],.0045,.0035);c.tube(c.skin([H0(g*.011,1.621,.148),H0(g*.027,1.630,.145),H0(g*.046,1.622,.128)]),[.003,.0058,.002],.002,4);c.ell(c.skin([H0(g*.055,1.566,.115)])[0]+S_@V(g*.010,0,.004),(.014,.024,.018),.008,sub=True)
    base(c);solid(c);M=c.mesh(tris,.11,focus=[(tuple(map(float,H(0,1.66,.03))),.15,2.5),(tuple(map(float,J['wrist.R']+V(.06,-.03,.03))),.10,1.6)]);M['v'][:,1]+=.358;M['lo']=np.array(M['lo'])+[0,.358,0];return M
def light(d,tris=6500):
    """the headset mesh is taken from a field of half the fineness: the many thin sheets do not survive a second lightening; pack it with: pack.py mesh/lo dist lo fig:irving:22000,6500:1600,760:0,1.95,0,.22,2.2"""
    m=np.load(f'{d}/irving.npz');c=Clay.__new__(Clay);c.F=gaussian_filter(m['F'].astype(np.float32),.8)[::2,::2,::2];c.c=float(m['c'])*2;c.lo=m['lo'];c.n=np.array(c.F.shape);c.W=[];os.makedirs(d+'/lo',exist_ok=True);save('irving',c.mesh(tris,.11,focus=[((0,1.95,0),.16,2.2)]),d+'/lo',.014)
if __name__=='__main__':
    import os;q=len(sys.argv)>2;save('irving',irving(.0075 if q else .0050,26000),sys.argv[1],.014);light(sys.argv[1])
