"""Stone figures for the two Millbank blocks: mgeorge and mbritannia, the tall straight-hung pair beside the arch of Thames House (St George in
armour and cloak with the dragon at his left foot; Britannia in crested helmet, shield at her left, a small lion at her right), and mseat1, mseat2, the draped
seated figures on the cornice of the corner block. Man-sized, soles at y 0, facing +z. python millbank.py outdir [names]"""
from dress import *
from mch import lionhead
def gown(c,m,belt=1.06,hem=.04,nf=9,amp=.017,flare=.055,seed=1,top=1.41):
    """a heavy gown falling straight from chest and hips: the hull of the trunk at each height, in deep folds below the belt"""
    I=m.I;ok=(m.body<0)&np.isin(m.L,[3,4,8,9])&(np.abs(I[...,0])<.20);na=181;A=np.linspace(0,2*math.pi,na);D=np.stack([np.sin(A),np.cos(A)],1);zc=.015;Y=np.linspace(hem,top,96);S=np.zeros((96,na));ph=np.random.default_rng(seed).random(3)*6.28
    for i,y in enumerate(Y):
        p=I[ok&(np.abs(I[...,1]-max(y,.50))<c.c*1.5)][:,[0,2]]-[0,zc];h=(p@D.T).max(0);S[i]=np.min(h[None]/np.maximum(D@D.T,.05)+(D@D.T<.05)*9,axis=1)
    k=int(np.argmin(abs(Y-belt)));S=gaussian_filter(S,(3.,2.5),mode=('nearest','wrap'));q=np.clip((belt-Y)/(belt-hem),0,1)[:,None]
    w=np.sin(nf*A+ph[0]+.9*q)+.55*np.sin(nf*2*A+ph[1]-.7*q);R=S+.014+flare*q**.8+(q>0)*amp*q**.55*w-.010*np.exp(-((Y-belt)/.02)**2)[:,None]+(q<=0)*.004*np.sin(15*A+ph[2]);R[-5:]-=np.array([.003,.010,.022,.038,.058])[:,None]
    pt=lambda i,a,o=0.:V((R[i,a]+o)*D[a,0],Y[i],zc+(R[i,a]+o)*D[a,1]);c.sheet([[pt(i,a) for i in range(96)] for a in range(na)],.016,.010)
    for i in range(6,90,7):c.tube([V(0,Y[i],zc),V(0,Y[min(95,i+6)],zc)],float(R[i:i+7].min())*.86,.01,3)
    for d in(-.014,0,.014):c.tube([pt(k,a,.004)+V(0,d,0) for a in range(na)],.010,.003,2)
def crest(c,m,vis=True,high=.16):
    """close helmet with a crest from brow to nape"""
    H=lambda *p:m.at('head',p);S=m.G['head'];c.frame(H(0,1.712,-.002),S);c.ell((0,.012,-.004),(.096,.096,.112),.004)
    # peak: one thin sheet, pointed over the brow
    A=np.linspace(-1.35,1.35,25);pk=.055 if vis else .03;c.sheet([[V((.094+q*.018)*math.sin(t),(-.004+.020*math.cos(t))+q*.012*math.cos(t),(.108+q*pk*math.cos(t)**.5)*math.cos(t)) for q in(0,.34,.67,1)] for t in A],.009,.003)
    c.tube([(.099*math.sin(t),-.004+.020*math.cos(t),.113*math.cos(t)) for t in np.linspace(0,6.2832,40)],.008,.002,2)
    # comb: a flat plate standing on the skull, its edge thickened and cut into plumes
    A=np.linspace(-.95,2.25,33);h=[high*(.30+.70*math.sin((i/32)**.8*3.14)**.7) for i in range(33)];c.sheet([[V(0,.012+math.cos(t)*(.088+q*h[i]),-math.sin(t)*(.100+q*h[i]*.75)-.004) for q in np.linspace(0,1,6)] for i,t in enumerate(A)],np.array([[.013,.011,.010,.011,.016,.014]]*33),.003)
    for i in range(2,31,2):
        t=A[i]
        for g in(-1,1):c.score([(g*.014,.012+math.cos(t)*(.100+q*h[i]),-math.sin(t)*(.112+q*h[i]*.75)-.004) for q in(.15,.6,1)],.006,.006,.002)
    c.frame()
def george(cell=.0066,tris=17000):
    c=Clay((-.62,-.12,-.46),(.66,2.14,.58),cell,.03)
    P={'thigh.R':(-.08,-1,.03),'shin.R':(-.02,-1,-.04),'foot.R':(-.25,-.3,1),'thigh.L':(.12,-1,.20),'shin.L':(.04,-1,-.10),'foot.L':(.35,-.3,1),'spine':(-3,1,0),'neck':(4,-3,0),'head':(26,-12,0),
       'arm.R':(-.36,-.92,.06),'fore.R':(.46,.30,.82),'hand.R':(.8,.1,.5,0),'arm.L':(.40,-.90,.16),'fore.L':(-.30,-.26,.90),'hand.L':(-.5,-.3,.8,0),'curl.L':(50,60,64,66,50),'curl.R':(50,60,64,66,50)}
    m=Man(c,P,sex='male',age='young',muscle='averagemuscle');J=m.j;dressed(m,coat=.018,sleeve=.018,breech=.016,boot=.014,gap=None);shoes(c,m)
    # surcoat to the knee, in straight pleats, over plate on the limbs
    gown(c,m,belt=1.04,hem=.30,nf=9,amp=.022,flare=.035,seed=4)
    for s in'LR':
        h=J['upperarm01.'+s];e=J['lowerarm01.'+s];w=J['wrist.'+s];k=J['lowerleg01.'+s];a=J['foot.'+s];g=1 if s=='L' else -1
        c.ell(h+V(g*.015,.005,0),(.092,.085,.092),.006);c.ell(h+V(g*.030,-.065,0),(.078,.060,.080),.003);c.ell(e,(.060,.060,.062),.004)
        d=w-e;c.tube([e+d*.25,e+d*.92],[.052,.060],.004,3);c.ell(k+V(0,.0,.035),(.066,.072,.060),.004);c.tube([k*.85+a*.15,k*.5+a*.5,k*.08+a*.92],[.066,.070,.052],.006,4)
    c.crisp(1.2,.013,.006);cloak(c,m,hem=.07,front=(.30,.16),open_=1.0,wide=1.12,seed=8,nf=8,amp=.032,t=.014);hands(c,m,(7,1,2))
    # the sword lies across his breast, its point down by the left hip
    a=J['finger3-1.R']+V(-.03,.03,.03);b=J['finger3-1.L']+V(.05,-.02,.03);d=(b-a)/np.linalg.norm(b-a);n=V(-d[1],d[0],0);n/=np.linalg.norm(n);c.tube([a-d*.16,a+d*.04],.016,.002,2);c.ell(a-d*.18,(.028,.028,.028),.003);c.tube([a+d*.06-n*.11,a+d*.06+n*.11],.015,.002,2);c.tube([a+d*.06,b,b+d*.34],[.030,.027,.008],.001,3,flat=.38,axis=V(0,.3,1))
    crest(c,m,True,.085)
    for g in(-1,1):c.tube([m.at('head',(g*.086,1.70,.02)),m.at('head',(g*.072,1.60,.045)),m.at('head',(g*.02,1.555,.075))],[.022,.026,.020],.008,4,flat=.6,axis=V(1,0,0))
    # dragon: body coiled at the left foot, neck reared against the thigh, wing folded back
    B=spline([V(-.20,.07,.30),V(.10,.08,.36),V(.34,.11,.24),V(.40,.20,.05),V(.34,.33,.10),V(.27,.45,.27),V(.33,.60,.33),V(.37,.71,.25)],8);n=len(B);r=np.interp(np.linspace(0,1,n),[0,.25,.5,.75,1],[.018,.060,.085,.070,.045]);c.tube(B,list(r),.008,2)
    for i in range(6,n-4,3):q=B[i];t=B[i+1]-B[i-1];t/=np.linalg.norm(t);o=q-V(.18,q[1]*.9,.05);o-=t*(o@t);o/=np.linalg.norm(o)+1e-6;c.tube([q+o*r[i]*.85,q+o*(r[i]+.038)+t*.018],[.022,.004],.003,2)
    hd=B[-1];c.ell(hd+V(0,.03,.02),(.062,.056,.075),.012);c.ell(hd+V(-.02,.035,.11),(.040,.026,.085),.010,(-14,6,0),box=.01);c.ell(hd+V(-.015,-.022,.085),(.034,.014,.075),.006,(-14,28,0),box=.006);c.tube([hd+V(-.02,.0,.06),hd+V(-.045,-.005,.18),hd+V(-.05,.012,.215)],[.012,.010,.003],.002,3)
    for g in(-1,1):c.tube([hd+V(g*.040,.065,.0),hd+V(g*.070,.115,-.06),hd+V(g*.070,.13,-.13)],[.020,.015,.003],.003,3);c.ell(hd+V(g*.036-.008,.060,.072),(.016,.012,.022),.003);c.ell(hd+V(g*.022-.03,.052,.175),(.011,.009,.014),.003)
    c.sheet(np.array([[V(.34+.17*u,.18+.42*v*(1-.35*u)+.03*math.cos(u*14),.02-.20*v-.10*u) for v in np.linspace(0,1,9)] for u in np.linspace(0,1,13)]),.014,.004)
    fl=min(J['foot.L'][1],J['foot.R'][1])-.082;c.ell((.02,fl-.02,.05),(.42,.04,.34),.004,box=.01);c.floor(fl-.055);hc=m.at('head',(0,1.66,.08));return c.mesh(tris,.16,focus=(tuple(map(float,hc)),.17,2.0))
def britannia(cell=.0066,tris=16000):
    c=Clay((-.62,-.12,-.46),(.66,2.20,.58),cell,.03)
    P={'thigh.R':(-.07,-1,.02),'shin.R':(-.02,-1,-.03),'foot.R':(-.2,-.3,1),'thigh.L':(.08,-1,.12),'shin.L':(.03,-1,-.08),'foot.L':(.3,-.3,1),'spine':(0,1,0),'neck':(0,-1,0),'head':(4,-4,0),
       'arm.R':(-.42,-.88,.10),'fore.R':(.58,.34,.74),'hand.R':(.9,.15,.3,0),'arm.L':(.42,-.88,.10),'fore.L':(-.62,.20,.74),'hand.L':(-.9,.1,.3,0),'curl.L':(30,40,46,50,50),'curl.R':(30,40,46,50,50)}
    m=Man(c,P,sex='female',age='young',muscle='averagemuscle',more={'head-age-incr':.4});J=m.j;dressed(m,coat=.016,sleeve=.022,breech=.02,gap=None);shoes(c,m)
    gown(c,m,belt=1.12,hem=.03,nf=11,amp=.019,flare=.030,seed=2,top=1.31);c.folds(sleeve_folds(m,'L',.010)+sleeve_folds(m,'R',.010),.015)
    for s in'LR':e=J['lowerarm01.'+s];w=J['wrist.'+s];d=w-e;c.tube([e+d*.2,e+d*.85],[.058,.074],.006,4);c.ell(J['upperarm01.'+s]+V((1 if s=='L' else -1)*.01,0,0),(.085,.072,.085),.008)
    c.crisp(1.2,.013,.006);cloak(c,m,hem=.06,front=(.10,.10),open_=1.05,wide=.90,throat=1.375,seed=6,nf=8,amp=.026,t=.014);hands(c,m,(7,1,2))
    for s in(-1,1):   # hair in rolls below the helmet
        for i in range(4):c.tube([m.at('head',(s*(.070+.008*i),1.70-.02*i,.035-.03*i)),m.at('head',(s*(.088+.004*i),1.63,.0-.03*i)),m.at('head',(s*.070,1.56-.02*i,-.01-.03*i))],[.016,.022,.014],.003,4,gn=3,gd=.3,gp=i)
    crest(c,m,True,.19)
    # a scroll held flat to the breast by both hands
    a=J['finger3-1.R'];b=J['finger3-1.L'];q=(a+b)/2;c.tube([q+V(-.17,.03,-.022),q+V(.17,.03,-.022)],[.034,.034],.002,2)
    # round shield stood on its edge at her left, boss and rim; lion's head and breast at her right
    o=V(.37,.40,.10);R=rot(28,-6);c.frame(o,R);c.ell((0,0,0),(.20,.36,.045),.003);c.tube([(.190*math.cos(t),.345*math.sin(t),.018) for t in np.linspace(0,6.2832,40)],.016,.003,2);c.score([(-.17,0,.05),(0,0,.06),(.17,0,.05)],.010,.008,.003);c.score([(0,-.31,.05),(0,0,.06),(0,.31,.05)],.010,.008,.003);c.ell((0,0,.045),(.055,.055,.035),.004);c.frame()
    L=V(-.33,0,.14);c.tube([L+V(.02,.02,-.10),L+V(.01,.22,-.05),L+V(0,.38,.02)],[.13,.115,.095],.02,4);lionhead(c,L+V(0,.47,.0),.47,.1,1)
    for g in(-1,1):
        c.tube([L+V(g*.065,.27,.05),L+V(g*.070,.12,.13),L+V(g*.070,.02,.15)],[.050,.042,.038],.010,4);c.ell(L+V(g*.070,.025,.19),(.042,.032,.055),.008)
        for i in(-1,0,1):c.ell(L+V(g*.070+i*.024,.022,.24),(.013,.022,.018),.003)
    for i in range(26):
        t=i*2.39996;u=i/26;d=V(math.sin(t),0,math.cos(t));p=L+V(0,.44-.20*u,.01)+d*(.085+.030*math.sin(u*3.1));c.tube([p,p+d*.022+V(0,-.05,0),p+V(0,-.10,0)],[.018,.024,.004],.004,3)
    fl=min(J['foot.L'][1],J['foot.R'][1])-.082;c.ell((.02,fl-.02,.05),(.44,.04,.34),.004,box=.01);c.floor(fl-.055);hc=m.at('head',(0,1.66,.08));return c.mesh(tris,.16,focus=(tuple(map(float,hc)),.17,2.0))
def seat(kind,cell=.0072,tris=14000):
    """seated on a block, long mantle over the knees falling to the feet; 1 holds up a tall torch, 2 bends over an open book"""
    w=kind==1;c=Clay((-.62,.26,-.50),(.62,2.56 if w else 2.0,.86),cell,.03)
    P={'thigh.R':(-.20,-.10,1),'shin.R':(-.04,-1,.10),'foot.R':(-.16,-.25,1),'thigh.L':(.24,.06,1),'shin.L':(.06,-1,.02),'foot.L':(.2,-.25,1),'neck':(0,-4,0),'curl.L':(30,46,50,52,48),'curl.R':(30,46,50,52,48)}
    P.update({'spine':(2,2,0),'head':(-18,0,0),'arm.R':(-.72,.40,.30),'fore.R':(-.05,.95,.25),'hand.R':(0,.9,.3,0),'arm.L':(.42,-.88,.18),'fore.L':(-.35,-.20,.90),'hand.L':(-.3,-.3,.9,0)} if w else {'spine':(0,14,0),'head':(10,-16,0),'arm.R':(-.40,-.84,.36),'fore.R':(.46,-.22,.85),'hand.R':(.5,-.3,.8,0),'arm.L':(.44,-.80,.40),'fore.L':(-.42,-.25,.86),'hand.L':(-.5,-.3,.8,0)})
    m=Man(c,P,sex='female' if w else 'male',age='young',muscle='averagemuscle',**({'more':{'head-age-incr':.4}} if w else {}));J=m.j;dressed(m,coat=.016 if w else .008,sleeve=.014 if w else .005,breech=.02,gap=None);shoes(c,m);fl=min(J['foot.L'][1],J['foot.R'][1])-.082
    hp=(J['upperleg01.L']+J['upperleg01.R'])/2;by=hp[1]-.10
    # block seat
    c.ell((0,(fl+by)/2,-.10),(.34,(by-fl)/2,.27),.002,box=.01);c.ell((0,by-.03,-.10),(.37,.035,.30),.002,box=.01)
    # mantle: one sheet laid from the waist over both knees and down to the feet, deep folds caught between the knees
    kl,kr=J['lowerleg01.L'],J['lowerleg01.R'];nu,nv=121,48;S=np.zeros((nu,nv,3))
    for i in range(nu):
        u=i/(nu-1)*2-1;x=u*.33;f=np.clip((u*1.25+1)/2,0,1);K=kr*(1-f)+kl*f;sag=-.085*math.exp(-(u/.32)**2)-.050*max(0,(abs(u)-.72)/.28)**2
        for j in range(nv):
            q=j/(nv-1)
            if q<.42:t=q/.42;p=V(x*(.62+.30*t),hp[1]+.13*(1-t)+(K[1]+.075-hp[1])*t+sag*t,hp[2]+.13+(K[2]-hp[2]-.02)*t)
            else:
                t=(q-.42)/.58;a=min(1,t*3.2)*1.57;p=V(x*(.92+.14*t),K[1]+.075+sag-.085*(1-math.cos(a))-(K[1]-.01-fl-.03)*max(0,t-.06)/.94,K[2]-.02+.100*math.sin(a)+.03*t+(-.050*math.cos(u*math.pi*.5)**2)*min(1,t*3))
            dp=min(1,q*1.6)*(.008+.034*max(0,q-.42));w1=1.5*abs(math.sin(u*9.5+1.3*q+.9*math.sin(3*q)))**.6-1+.45*math.sin(u*31-3*q);p=p+V(0,(1-max(0,(q-.35)/.3)) if q<.65 else 0,min(1,max(0,(q-.35)/.2)))*dp*w1;S[i,j]=p
    Q=S.reshape(-1,3);d=c.at(c.F,Q);n=c.grad(c.F,Q,c.c*2);Q=Q+n*np.clip(.012-d,0,.05)[:,None];c.sheet(Q.reshape(S.shape),.018,.006);S=Q.reshape(S.shape)
    for i in range(3,nu-3,9):c.tube([S[i,j]-V(0,.03,.03) for j in range(4,nv-1,5)],.036,.01,1)   # solid beneath
    S=Q.reshape(S.shape)
    for g,e in((-1,0),(1,nu-1)):
        jf=20;T=np.array([S[e,j] for j in range(jf+1)]);T=np.vstack([[T[0]+V(g*.03,-.01,-.30*(1-k/10)) for k in range(10)],T]);na,nd=len(T),30;K=np.zeros((na*3,nd,3));tt=np.linspace(0,na-1,na*3)
        for i,t in enumerate(tt):
            p=T[int(t)]*(1-t%1)+T[min(na-1,int(t)+1)]*(t%1);b=i/(na*3-1)
            for j in range(nd):
                q=j/(nd-1);y=p[1]-(p[1]-fl-.02-.10*(1-b))*q;o=g*(.045*min(1,q*6)**.5+.03*q);f_=min(1,q*5)*(.010+.020*q)*(1.5*abs(math.sin(b*13+.8*q))**.6-.9)*min(1,(1-b)*6)
                K[i,j]=V(max(abs(p[0]),.30*min(1,q*5))*g+o+g*f_,y,p[2]+.03*q*b)
        c.sheet(K,.018,.008)
    if w:c.folds([(m.trunk([[g*.10,y,.10]])[0],.11,(g*.35,-1,.1),.005) for g in(-1,1) for y in(1.05,1.20,1.34)]+sleeve_folds(m,'L',.004)+sleeve_folds(m,'R',.004),.022)
    # end of the mantle over the left shoulder and down the back
    Z=spline([m.trunk([[x,y,z]])[0] for x,y,z in((.02,.98,.13),(.10,1.14,.15),(.135,1.30,.145),(.135,1.42,.085),(.135,1.465,-.01),(.13,1.40,-.11),(.10,1.20,-.135),(.06,1.00,-.14))],6);M=[]
    for i,p in enumerate(Z):
        t=Z[min(len(Z)-1,i+1)]-Z[max(0,i-1)];t/=np.linalg.norm(t);o=m.trunk([[0,1.2,0]])[0];out=p-V(o[0],min(p[1],o[1]+.16),o[2]);out-=t*(out@t);out/=np.linalg.norm(out);sd=np.cross(t,out);sd*=np.sign(sd[0]) or 1
        M.append([p+sd*(v-.5)*.15+out*(.004+.013*(1.5*abs(math.sin(v*9.4+.3*math.sin(i*.2)))**.6-.9)-.030*(2*v-1)**4) for v in np.linspace(0,1,28)])
    c.sheet(M,.016,.006)
    c.crisp(1.2,.014,.006);hands(c,m,(7,1,2) if w else (7,));H=lambda *p:m.at('head',p)
    shell_head(m,1.1,5,150,L=.06)
    if w:
        c.ell(H(0,1.645,-.115),(.05,.045,.045),.006)
        g=(J['finger3-1.R']+J['wrist.R'])/2+V(.01,.02,.03);c.tube([g+V(0,-.30,0),g+V(0,.0,0),g+V(0,.34,0)],[.018,.024,.034],.002,3);c.tube([g+V(0,.34,0),g+V(0,.40,0)],[.060,.070],.002,2)
        for i in range(7):t=i*.9;c.tube([g+V(.030*math.sin(t),.41,.030*math.cos(t)),g+V(.055*math.sin(t+.5),.50,.055*math.cos(t+.5)),g+V(.012*math.sin(t+1),.62+.02*(i%3),.012*math.cos(t+1))],[.030,.030,.004],.006,4)
        l=J['finger3-1.L'];c.tube([l+V(-.06,-.09,.02),l+V(.05,.10,.03)],[.026,.026],.002,2)
    else:
        q=(J['finger3-1.L']+J['finger3-1.R'])/2+V(0,-.02,.02)
        for g in(-1,1):c.ell(q+V(g*.095,.018,0),(.10,.016,.135),.002,(0,0,g*12),box=.004);c.ell(q+V(g*.095,-.004,0),(.108,.010,.145),.002,(0,0,g*12),box=.004)
        beard(c,m,.05,110)
    c.ell((0,fl-.02,.10),(.44,.045,.56),.004,box=.01);c.floor(fl-.06);hc=m.at('head',(0,1.66,.08));M=c.mesh(tris,.16,focus=(tuple(map(float,hc)),.17,2.0));M['v']=M['v']-[0,fl-.06,0];M['lo']=np.asarray(M['lo'],float)-[0,fl-.06,0];return M
def head(cell=.0075,tris=1500):
    """a bearded man's head and collar standing from the wall, a metre high, for the corners above the shields"""
    c=Clay((-.26,1.34,-.16),(.26,1.84,.26),.0042,.02);m=Man(c,{'head':(0,-8,0),'neck':(0,0,0)},sex='male',age='young',muscle='averagemuscle');c.F=m.body.copy();shell_head(m,1.2,9,150,L=.07);beard(c,m,.06,120)
    c.tube([(-.20,1.42,.02),(-.08,1.43,.105),(0,1.40,.13),(.08,1.43,.105),(.20,1.42,.02)],[.035,.045,.035,.045,.035],.01,6,flat=.6);c.ell((0,1.385,.0),(.215,.030,.135),.004,box=.01);c.crisp(1.3,.012,.007);c.floor(1.36)
    M=c.mesh(tris,.12,focus=((0,1.63,.08),.14,1.4));k=2.15
    for q in('v','lo'):M[q]=(np.asarray(M[q],float)-[0,1.36,0])*k
    M['c']*=k;M['F']=M['F']*k;return M
HI=5.9+.05
def relief(kind):
    """height of a posed figure seen from the front, as a picture: cut flat like a coin"""
    A={'stand':{'arm.R':(-.5,-.85,.2),'fore.R':(.55,.45,.7),'arm.L':(.30,-.95,.0),'fore.L':(.1,-1,.2),'head':(25,0,0)},
      'raise':{'arm.R':(-.55,.80,.2),'fore.R':(.15,1,.1),'arm.L':(.60,-.75,.2),'fore.L':(-.5,-.5,.7),'head':(-25,8,6),'thigh.L':(.25,-1,.2),'shin.L':(.05,-1,-.15)},
      'stoop':{'root':(70,0,0),'spine':(0,32,0),'arm.R':(.45,-.75,.30),'fore.R':(.75,-.45,.1),'arm.L':(.60,-.65,.1),'fore.L':(.8,-.35,-.1),'thigh.L':(.62,-.80,.1),'shin.L':(-.10,-1,0),'thigh.R':(-.20,-1,0),'shin.R':(-.45,-.9,0),'head':(0,10,0)},
      'kneel':{'root':(-65,0,0),'spine':(0,18,0),'arm.R':(-.75,-.55,.2),'fore.R':(-.85,.25,.2),'arm.L':(-.6,-.75,.2),'fore.L':(-.9,.0,.2),'thigh.R':(-.95,-.15,.1),'shin.R':(.0,-1,0),'thigh.L':(.0,-1,0),'shin.L':(.95,-.12,0),'head':(0,14,0)},
      'pull':{'root':(50,0,-10),'spine':(0,-8,0),'arm.R':(.85,-.05,.35),'fore.R':(.95,.20,.1),'arm.L':(.85,-.20,.1),'fore.L':(.95,.05,0),'thigh.L':(.55,-.82,.1),'shin.L':(.10,-1,0),'thigh.R':(-.50,-.85,0),'shin.R':(-.55,-.8,0),'head':(10,0,0)}}[kind]
    c=Clay((-.80,-.06,-.50),(.80,2.16,.50),.0125,.03);P={'thigh.L':(.12,-1,.05),'shin.L':(.05,-1,-.05),'thigh.R':(-.12,-1,.02),'shin.R':(-.05,-1,-.05)};P.update(A);m=Man(c,P,sex='male',age='young',muscle='averagemuscle');c.F=m.body.copy();shell_head(m,1,3,70,L=.05)
    J=m.j;h=(J['upperleg01.L']+J['upperleg01.R'])/2   # a worker's apron or kilt
    for g in'LR':k=J['lowerleg01.'+g];c.tube([h+V(0,.10,0),(h+J['upperleg01.'+g])/2,(J['upperleg01.'+g]*.45+k*.55)],[.135,.13,.105],.03,4,gn=5,gd=.18)
    z=c.lo[2]+np.arange(c.n[2])*c.c;S=c.F<0;top=np.where(S.any(2),z[c.n[2]-1-np.argmax(S[:,:,::-1],2)],np.nan);zz=np.clip((top-np.nanpercentile(top,2))/(np.nanpercentile(top,98)-np.nanpercentile(top,2)),0,1);return c.lo[:2],c.c,np.where(np.isnan(top),0,.45+.55*zz)
def door(tris=8000):
    """the pair of tall leaves, twelve panels: miners, smiths, harvesters, builders; x across (viewer's right is -x seen from outside), y up from the sill"""
    from scipy.ndimage import map_coordinates
    q=.0065;X=np.arange(-1.47,1.47,q);Y=np.arange(-.02,HI+.02,q);xx,yy=np.meshgrid(X,Y,indexing='ij');H=np.full(xx.shape,.045);R={k:relief(k) for k in('stand','raise','stoop','kneel','pull')}
    ph=(HI-.10)/6;g=np.random.default_rng(4)
    def put(k,x,y,s,f,d):
        lo,cc,Z=R[k];u=(xx-x)*(-1 if f else 1)/s;w=(yy-y)/s;v=map_coordinates(Z,[(u-lo[0])/cc,(w-lo[1])/cc],order=1,cval=0);H[:]=np.maximum(H,np.where(v>.2,.030+d*v,0))
    def box(x0,x1,y0,y1,h,a=0.):
        cx,cy=(x0+x1)/2,(y0+y1)/2;ca,sa=math.cos(a),math.sin(a);u=(xx-cx)*ca+(yy-cy)*sa;w=-(xx-cx)*sa+(yy-cy)*ca;M=(abs(u)<(x1-x0)/2)&(abs(w)<(y1-y0)/2);H[M]=np.maximum(H[M],h)
    def disc(x,y,r,h,rin=0):d=np.hypot(xx-x,yy-y);M=(d<r)&(d>=rin);H[M]=np.maximum(H[M],h)
    SC=[(('pull',-.34,0),('stoop',.30,1)),(('raise',-.36,0),('kneel',.05,0),('stand',.44,1)),(('stand',-.38,0),('stoop',.16,0)),(('kneel',-.28,1),('raise',.32,1)),(('pull',-.42,0),('pull',-.04,0),('stand',.44,1)),(('raise',-.30,0),('stand',.06,0),('kneel',.40,1)),
        (('stoop',-.30,0),('raise',.34,1)),(('stand',-.42,0),('stand',-.14,1),('pull',.30,1)),(('kneel',-.34,1),('kneel',.30,0)),(('raise',-.34,1),('stand',.34,1)),(('stoop',-.36,0),('stoop',.04,0),('raise',.46,1)),(('pull',-.34,0),('kneel',.30,0))]
    n=0
    for e in(-1,1):
        for i in range(6):
            x0,x1=(-1.44,-.02) if e<0 else(.02,1.44);y=.05+i*ph;a,b=x0+.085,x1-.085;cx=(a+b)/2;M=(xx>a)&(xx<b)&(yy>y+.085)&(yy<y+ph-.02);H[M]=.014+.004*np.sin(xx[M]*9+yy[M]*5)
            M=(xx>a-.02)&(xx<b+.02)&(yy>y+.065)&(yy<y+ph)&~M;H[M]=.034
            # background: wheel, furnace, sheaves, crane, retort, hills
            by=y+.085;k=n%6
            if k==0:disc(cx+.05,by+.52,.30,.022);disc(cx+.05,by+.52,.30,.030,.26);[box(cx+.05-.29,cx+.05+.29,by+.505,by+.535,.027,t) for t in(0,.785,1.571,2.356)]
            elif k==1:box(cx+.02,cx+.36,by,by+.66,.024);box(cx+.10,cx+.28,by+.10,by+.36,.016);box(cx-.02,cx+.40,by+.66,by+.72,.030)
            elif k==2:[box(cx-.56+.16*t,cx-.52+.16*t,by,by+.58+.06*(t%2),.022,.10*(t-3.5)) for t in range(8)]
            elif k==3:box(cx-.03,cx+.03,by,by+.84,.024);box(cx-.5,cx+.5,by+.72,by+.77,.027,.12);box(cx+.36,cx+.375,by+.40,by+.76,.024);box(cx+.28,cx+.46,by+.30,by+.42,.030)
            elif k==4:disc(cx+.12,by+.34,.20,.026);box(cx+.10,cx+.15,by+.5,by+.80,.024);box(cx-.1,cx+.14,by+.76,by+.80,.024)
            else:[box(cx-.60,cx+.60,by+.12*t,by+.12*t+.105,.018+.002*((t*3)%4)) for t in range(7)]
            H[(xx>a)&(xx<b)&(yy>y+.085)&(yy<y+.125)]=.036
            for j,(p,dx,f) in enumerate(SC[n]):put(p,cx+dx*1.02,y+.115,.395+.02*((n+j)%3),f,.030+.006*(j%2))
            n+=1
    H[abs(xx)<.012]=.004
    for e in(-1,1):   # pull plates either side of the meeting line
        M=(abs(xx-e*.055)<.028)&(yy>1.02)&(yy<1.62);H[M]=.060;M=(abs(xx-e*.055)<.014)&(yy>1.10)&(yy<1.54);H[M]=.082
    out=(abs(xx)>1.445)|(yy<.0)|(yy>HI);c=Clay((X[0],Y[0],-.030),(X[-1],Y[-1],.105),q,.01);H=H[:c.n[0],:c.n[1]];H=np.pad(H,[(0,c.n[0]-H.shape[0]),(0,c.n[1]-H.shape[1])],mode='edge');o=np.zeros(c.n[:2],bool);o[:out.shape[0],:out.shape[1]]=out[:c.n[0],:c.n[1]];H=gaussian_filter(H,.55)
    gx,gy=np.gradient(H,q);z=c.lo[2]+np.arange(c.n[2])*q;F=(z[None,None]-H[...,None])/np.sqrt(1+gx**2+gy**2)[...,None];F=np.maximum(F,-.018-z[None,None]);F[o]=np.maximum(F[o],q);c.F=F.astype(np.float32)
    # the light mesh: an even net laid over the face, its rim turned back to the ground
    nx=max(8,round(math.sqrt(tris/2*3/6)));ny=round(tris/2/nx);gx=np.linspace(-1.44,1.44,nx-1);gy=np.linspace(.005,HI-.005,ny-1);gx=np.r_[-1.442,gx,1.442];gy=np.r_[.003,gy,HI-.003];vx,vy=np.meshgrid(gx,gy,indexing='ij');vz=map_coordinates(H,[(vx-X[0])/q,(vy-Y[0])/q],order=1)
    vz[[0,-1]]=-.018;vz[:,[0,-1]]=-.018;I=np.arange(vx.size).reshape(vx.shape);a,b,d,e=I[:-1,:-1],I[1:,:-1],I[1:,1:],I[:-1,1:];f=np.concatenate([np.stack([a,b,d],-1).reshape(-1,3),np.stack([a,d,e],-1).reshape(-1,3)]);return c.mesh(tris,.05,given=(np.stack([vx,vy,vz],-1).reshape(-1,3),f))
def key(n,tris=290):
    """keystone heads of chemists: 1 full beard, 2 clean-shaven with a high collar, 3 whiskers and moustache"""
    c=Clay((-.125,1.40,-.12),(.125,1.84,.26),.0042,.02);m=Man(c,{'head':((-10,0,10)[n-1],-6,0),'neck':(0,0,0)},sex='male',age='old' if n==3 else 'young',muscle='averagemuscle');c.F=m.body.copy();shell_head(m,1.2,3+n,120,L=.065)
    if n!=2:beard(c,m,.07 if n==1 else .045,120,chops=n==3)
    for i in(0,1):c.tube([m.at('neck01',(math.sin(a)*(.072+.012*i),1.475-.028*i,.012+math.cos(a)*(.070+.012*i))) for a in np.linspace(0,6.283,21)],.018,.004,2)
    c.crisp(1.4,.012,.008);c.F=np.maximum(c.F,(-.05-np.arange(c.n[2])*c.c-c.lo[2])[None,None]).astype(np.float32);c.floor(1.435)
    M=c.mesh(tris,.12,keep=lambda p:(p[:,2]>-.042)&(p[:,1]>1.445));k=1.62
    for q in('v','lo'):M[q]=(np.asarray(M[q],float)-[0,1.435,-.05])*k
    M['c']*=k;M['F']=M['F']*k;return M
def arms(cell=.0075,tris=1300):
    """royal arms in high relief for the frieze over the arch: garter and shield, lion and unicorn, crown, motto ribbon; 1.5 m wide, back on the wall at z 0"""
    from bpalace import loop,quarters,supporter,crown
    c=Clay((-.84,.0,-.10),(.84,1.62,.30),cell,.02);c.frame((0,.75,0));c.ell((0,-.03,.02),(.235,.30,.08),.006);c.tube(loop(.27,.335,.055),.032,.006,1);c.frame((0,.72,0));quarters(c,0,0,.102,.17,.21);c.frame((0,.75,0))
    keep=c.F;c.F=np.full_like(keep,1e3)
    for k,e in(('lion',-1),('unicorn',1)):supporter(c,k,e)
    c.F=np.minimum(c.F,keep);crown(c,0,.42,.02,.19,.30)
    for e in(-1,1):c.tube([(0,-.60,.06),(e*.16,-.57,.08),(e*.30,-.66,.06),(e*.44,-.56,.06),(e*.60,-.64,.03)],[.05,.055,.055,.05,.03],.01,5,flat=.4,axis=(0,.3,1))
    c.frame();c.crisp(1.2,.020,.010);z=np.arange(c.n[2])*c.c+c.lo[2];c.F=np.maximum(c.F,(-.02-z)[None,None]).astype(np.float32);return c.mesh(tris,.045,keep=lambda p:p[:,2]>-.012)
if __name__=='__main__':
    F=dict(mgeorge=george,mbritannia=britannia,mseat1=lambda:seat(1),mseat2=lambda:seat(2),mhead=head,mdoor=door,marms=arms,mkey1=lambda:key(1),mkey2=lambda:key(2),mkey3=lambda:key(3))
    for k in sys.argv[2:] or F:m=F[k]();save(k,m,sys.argv[1],.03 if k=='mdoor' else .02);v=np.asarray(m['v']);print(k,v.min(0).round(2),v.max(0).round(2))
