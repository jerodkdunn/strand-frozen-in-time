"""Oliver Cromwell by Hamo Thornycroft, 1899. Pose from joints seen in four photographs at once; then buff coat, sash, baldric, gorget and collar, long boots, hat, Bible, rapier and the rock he stands on.
x to his left (south), y up from the top of the stone (6.57 m over the ground), z to his front (west)."""
from cromhead import *
from cromhead import head as chead
from lionhorse import on
from richard import pleats
Y0=6.57
P0={'root':(.09,6.,-3.),'spine':(-2.83,.59,5.5),'neck':(2.8,-13.7,-7.5),'head':(-1.7,-6.5,5.1),'arm.R':(-.611,-.738,.285),'fore.R':(-.522,-.735,.432),'hand.R':(-.55,-.35,.70),'arm.L':(.292,-.933,.21),'fore.L':(.083,-.763,.641),'hand.L':(-.17,-.85,.50),'thigh.R':(.005,-.987,-.14),'shin.R':(.105,-.99,-.05),'foot.R':(-.50,-.22,.80),'thigh.L':(.055,-.965,.27),'shin.L':(.09,-.985,.13),'foot.L':(.30,-.30,.90),'curl.R':(30,62,64,66,68),'curl.L':(14,16,14,14,18)}
AT=(-.024,6.9-Y0,-.043)
W=lambda x,y,z:V(x,y-Y0,z)
def build(cell=.009,HEAD_IN=True):
    c=Clay((-1.30,-.03,-.80),(.86,3.80,.86),cell,.03);m=Man(c,P0,scale=SC,at=AT,**SH);J=m.j;s=SC;tr=lambda *p:m.trunk([p])[0];x,y,z=[m.I[...,i] for i in range(3)]
    dressed(m,coat=.022,sleeve=.020,breech=.018,boot=.017,shoe=.012,gap=None);T0=c.F.copy()
    # the boots stand away from the leg as wide straight tubes
    for sd in'LR':
        k=J['lowerleg01.'+sd];a=J['foot.'+sd];h=J['upperleg01.'+sd];f=V(0,0,.02);c.tube([k+(h-k)*.42+f,k+(h-k)*.14+f*1.5,k*.80+a*.20+f*.5,k*.5+a*.5+V(0,0,-.012),k*.2+a*.8+f*.3,a+V(0,.075,.02)],np.array([.188,.170,.148,.138,.126,.140])*(1 if sd=='L' else np.array([1,.98,.93,.90,.90,.95])),.03,5)
    # ---- folds of sleeves and boots
    for sd in'LR':
        g=1 if sd=='L' else -1
        for a,b,wd,ls in((J['upperarm01.'+sd],J['lowerarm01.'+sd],.17,[([(.10,-.9),(.18,.1),(.14,1.1)],.045,.016),([(.24,-1.4),(.34,-.3),(.30,.9)],.045,.018),([(.36,-1.0),(.44,.0),(.40,1.0)],.040,.020),([(.42,1.2),(.47,2.1),(.44,3.0)],.040,.016),([(.08,1.4),(.24,2.0),(.34,2.7)],.045,.014)]),(J['lowerarm01.'+sd],J['wrist.'+sd],.13,[([(.02,-1.5),(.08,-.5),(.03,.6)],.036,.020),([(.10,-1.9),(.18,-.7),(.12,.5)],.038,.018),([(.20,-1.3),(.27,-.2),(.24,.9)],.034,.013),([(.10,1.0),(.20,1.7),(.26,2.6)],.036,.013)]),
                         (J['upperleg01.'+sd],J['lowerleg01.'+sd],.20,[([(.80,-1.9),(.915,-.9),(.955,.0),(.93,.8),(.86,1.6)],.055,.046),([(.93,-2.2),(1.00,-1.2),(1.02,-.4)],.045,.036),([(.84,1.0),(.95,1.7),(.99,2.6)],.055,.040),([(.66,1.4),(.80,2.2),(.86,3.1)],.06,.018)]),
                         (J['lowerleg01.'+sd],J['foot.'+sd],.15,[([(.10,-1.3),(.30,-1.0),(.50,-1.05)],.060,.016),([(.44,1.9),(.55,1.4),(.66,1.0)],.050,.020),([(.50,-.3),(.60,.1),(.67,.7)],.045,.018),([(.10,2.2),(.22,1.4),(.26,.7)],.055,.018),([(.62,-1.9),(.74,-1.2),(.80,-.5),(.78,.2)],.045,.042),([(.76,1.7),(.835,.9),(.86,.1),(.845,-.7)],.042,.042),([(.80,-2.4),(.88,-1.6),(.905,-.8)],.038,.036),([(.66,2.0),(.76,2.7),(.80,3.4)],.05,.022),([(.40,-2.6),(.52,-1.9),(.56,-1.2)],.055,.016)])):
            d=b-a;l=np.linalg.norm(d);d/=l;f=V(0,0,1.);f-=d*(f@d);f/=np.linalg.norm(f);e=np.cross(f,d)*1.;e*=np.sign(e[0])*g;w=gf(np.isin(m.L,[5] if wd==.17 else [6] if wd==.13 else [8] if wd==.20 else [9]).astype(np.float32),2.);w=w*(((x>J['root'][0])==(sd=='L')) if wd in(.15,.20) else ((x>.2) if sd=='L' else (x<-.2)))
            def co(p):r=p-a;return r@d,np.arctan2(r@e,r@f)*wd,c.at(w,p)
            pleats(c,co,[([(u,t*wd) for u,t in P],w_,h_) for P,w_,h_ in ls])
    c.folds([(J['lowerleg01.'+q],.24,(1,.35,.3),.004) for q in'LR']+[(J['foot.'+q]+V(0,.12,0),.16,(1,.2,.2),.006) for q in'LR']+[(J['lowerarm01.'+q],.2,(.5,.4,.6),.004) for q in'LR'],.022);c.crisp(.9,.03,.008)
    for sd in'LR':
        g=1 if sd=='L' else -1;k=J['lowerleg01.'+sd];a=J['foot.'+sd]+V(0,.06,0);d=a-k;l=np.linalg.norm(d);d/=l;f=V(0,0,1.)-d*d[2];f/=np.linalg.norm(f);e=np.cross(f,d);e*=np.sign(e[0])*g
        LP=lambda Q:[k+d*l*u+(f*math.cos(t)+e*math.sin(t))*.145 for u,t in Q]
        for Q,w_,h_ in(([(-.02,1.9),(.06,.9),(.10,.1),(.06,-.8),(-.03,-1.6)],.050,.024),([(.13,1.7),(.19,.7),(.30,-.1),(.45,-.55)],.055,.018),([(.42,1.5),(.55,.8),(.66,.0),(.72,-.8)],.055,.026),([(.60,1.8),(.72,1.0),(.80,.2),(.82,-.6),(.78,-1.5)],.050,.030),([(.76,2.2),(.86,1.2),(.915,.2),(.90,-.7),(.84,-1.6)],.044,.030),([(.30,-2.2),(.44,-1.5),(.62,-1.1),(.76,-1.0)],.050,.018),([(.70,-2.4),(.79,-1.9),(.83,-1.3)],.045,.024),([(.20,2.9),(.34,2.3),(.52,2.0)],.055,.016)):
            c.score(LP(Q),w_,h_,.012);c.score(LP([(u-.045,t) for u,t in Q]),w_*1.15,h_*.62,.020,ridge=True)
    # ---- boots: square toes, welt, heel, spur leathers, tops turned over the thigh
    for sd in'LR':
        g=1 if sd=='L' else -1;a=J['foot.'+sd];t=V(*P0['foot.'+sd]);t[1]=0;t/=np.linalg.norm(t);q=V(t[2],0,-t[0]);so=a[1]-.185
        top=lambda u:np.interp(u,[-.14,-.02,.10,.21,.33,.37],[.20,.25,.215,.150,.100,.070]);wi=lambda u:np.interp(u,[-.15,-.10,.0,.13,.24,.33,.37],[.058,.078,.080,.090,.104,.098,.080])
        n0=c.F.copy();c.F=np.where((np.linalg.norm(m.I-(a+t*.1),axis=-1)<.45)&(y<a[1]-.02),np.maximum(n0,.02),n0).astype(np.float32)
        G=[]
        for u in np.linspace(-.14,.37,17):c.frame(V(a[0],so,a[2])+t*u,np.stack([q,V(0,1,0),t],1));c.ell((0,.0,0),(wi(u),top(u),.045),.035)
        c.frame();c.F=np.where((y<so)&(np.linalg.norm(m.I-(a+t*.1),axis=-1)<.60),np.maximum(c.F,(so-y)),c.F).astype(np.float32)
        ol=[];[ol.append(V(a[0],so+.004,a[2])+t*u+q*(wi(u)+.010)) for u in np.linspace(-.13,.365,12)];[ol.append(V(a[0],so+.004,a[2])+t*u-q*(wi(u)+.010)) for u in np.linspace(.365,-.13,12)];ol.append(ol[0]);c.tube(ol,.014,.003,1)
        for h in(.0,-.018):c.sheet(np.array([[V(a[0],so+h,a[2])+t*u+q*(wi(u)+.006)*v for v in(-1,-.5,0,.5,1)] for u in np.linspace(-.13,.365,12)]),.016,.001)
        c.sheet(np.array([[V(a[0],so-.045,a[2])+t*u+q*wi(u)*v for v in(-1,0,1)] for u in np.linspace(-.13,-.02,4)]),.040,.004)
        # butterfly leather on the instep, strap under the arch, spur
        Bf=[]
        for v in np.linspace(0,1,15):
            hw=.060+.066*(math.exp(-((v-.17)/.16)**2)+math.exp(-((v-.83)/.16)**2));b0=a-V(0,.052,0)+(1-v)**2*V(0,.215,0)+2*v*(1-v)*V(0,.105,0)+t*((1-v)**2*.172+2*v*(1-v)*.172+v*v*.262)+V(0,v*v*.004,0);n_=t*(1.1-v*.6)+V(0,1,0)*(.10+v*.7);n_/=np.linalg.norm(n_);lf=.022*abs(2*v-1)**3
            Bf.append([b0+q*hw*u+n_*lf-(t*.62+V(0,.45,0))*(.052*u*u*(hw/.126))-(V(0,1,0) if v<.5 else -t*.4)*(.055*u*u*abs(2*v-1)) for u in np.linspace(-1,1,17)])
        c.sheet(np.array(Bf),.013,.003);E_=np.array(Bf);[c.tube(e_,.0075,.002,1) for e_ in(E_[0],E_[-1],E_[:,0],E_[:,-1])];c.ell(a+t*.178+V(0,.052,0),(.030,.022,.030),.004)
        c.tube([a+q*.115+t*.06+V(0,.0,0),a+q*.100-t*.06,a-t*.135+V(0,-.01,0),a-q*.100-t*.06,a-q*.115+t*.06],.013,.002,5);h=a-t*.14+V(0,-.012,0);c.wire([h,h-t*.07+V(0,.02,0),h-t*.13+V(0,.01,0)],[.012,.010,.008],3,5)
        for i in range(7):w_=i/7*6.283;c.wire([h-t*.13+V(0,.01,0),h-t*(.13+.045*math.cos(w_))+V(0,.01+.045*math.sin(w_),0)],[.007,.002],1,4)
        # boot top
        hp=J['upperleg01.'+sd];kn=J['lowerleg01.'+sd];d=kn-hp;l=np.linalg.norm(d);d/=l;f=V(0,0,1.);f-=d*(f@d);f/=np.linalg.norm(f);e=np.cross(f,d);R=[]
        kt=(.42 if g>0 else .30)
        for w_ in np.linspace(0,6.283,49):
            o_=math.sin(w_);fr=math.cos(w_);R.append([hp+d*(kt+.17*v+.085*o_*(1 if (e[0]*g)>0 else -1)*.5-.02*fr)*l+(f*fr+e*o_)*(.198+.010*math.sin(v*3.1)+(.036*v**1.4)*(1+.35*math.sin(w_*2+.7)+.2*fr)) for v in np.linspace(0,1,9)])
        R=np.array(R);c.sheet(R,.0095,.008);c.tube(R[:,-1],.009,.003,1)
    LG=c.F.copy()
    # ---- skirts of the buff coat: stiff leather, open in front, flaring to a sharp hem
    P=[];top=W(-.015,8.98,.0)
    for i in range(145):
        a=i/144*2*math.pi+.10;col=[]
        for v in np.linspace(0,1,26):
            yy=8.98-.66*v+.05*v*max(0,-math.cos(a)) -.05*v*max(0,math.cos(a-.2))-.055*v**2*max(0,-math.sin(a))+v**3*(.030*math.sin(a*5+2.2)+.018*math.sin(a*9+.3));f=v**.85;fo=f*(.034*math.sin(a*5+.8)+.030*(1-1.7*abs(math.sin(a*4.5-.6+.25*v))**.7)+.012*math.sin(a*14+2));rx=.300+(.185 if math.sin(a)<0 else .262)*f+fo;rz=.225+.185*f+fo+.03*max(0,math.cos(a))*(1-v);cx=-.015-.035*f+.02*f*math.sin(a);cz=.015-.035*f;bk=.10*f*max(0,math.cos(a-3.927))**2;p=W(cx+(rx+bk)*math.sin(a),yy,cz+(rz+bk)*math.cos(a));col.append(p)
        P.append(col)
    P=np.array(P);c.F=np.full_like(LG,1e3);c.sheet(P,np.array([[.0095+.0025*(v>.96) for v in np.linspace(0,1,26)]]*145),.004)
    # front edge lapped over from his right to his left
    e0=np.array([[W(.00+.055*v+u*.10,8.95-.655*v,.0)+V(0,0,.0) for v in np.linspace(0,1,14)] for u in np.linspace(0,1,6)]);sk=c.F.copy();E_=[]
    for r_ in e0:E_.append([V(p[0],p[1],0)+V(0,0,next((zz for zz in np.linspace(.70,.05,131) if float(np.ravel(c.at(sk,V(p[0],p[1],zz)[None]))[0])<.004),.3)) for p in r_])
    E_=np.array(E_)
    for _ in range(4):E_[:,1:-1]=.25*E_[:,:-2]+.5*E_[:,1:-1]+.25*E_[:,2:]
    c.sheet(E_+V(0,0,-.002),.0075,.0005);CT=c.F.copy();c.F=np.minimum(LG,CT);c.F=smin(c.F,np.where((y>8.98-Y0-.05)&(y<9.05-Y0)&(((x+.015)/.29)**2+((z-.015)/.215)**2<1),-.01,1e3).astype(np.float32),.0)
    # breast of the coat pulled into the sash
    cx=lambda yy:V(-.02,yy,-.03);wb=gf(np.isin(m.L,[3,4]).astype(np.float32),2.)*(y>2.36)
    pleats(c,lambda p:(np.arctan2(p[:,0]+.02,p[:,2]+.03)*.34,p[:,1],c.at(wb,p)),[([(-.38,2.50),(-.24,2.60),(-.06,2.67),(.04,2.70)],.034,.020),([(-.40,2.545),(-.28,2.66),(-.10,2.735)],.034,.017),([(-.36,2.46),(-.18,2.545),(.02,2.61),(.10,2.63)],.034,.020),([(-.30,2.62),(-.10,2.56),(.12,2.55)],.040,.010),([(-.34,2.54),(-.16,2.50),(.06,2.49)],.034,.014),([(-.10,2.70),(.02,2.58),(.05,2.46)],.036,.010),([(-.42,2.78),(-.36,2.62),(-.30,2.48)],.045,.014),([(.34,2.80),(.36,2.62),(.32,2.48)],.045,.014),([(-.24,2.82),(-.18,2.66),(-.16,2.5)],.05,.009),([(-.8,2.75),(-.7,2.55)],.05,.014),([(.9,2.85),(.8,2.6)],.05,.014)])
    # ---- sash in four folds, bow in front, knot and hanging ends at the back of the right hip
    B=c.F.copy();rg=lambda yy,rx,rz,t0=0,t1=6.2832,n=61,sl=0.:[W(-.015+rx*math.sin(a),yy+sl*math.sin(a),.012-.20*max(0,yy-8.98)+rz*math.cos(a)) for a in np.linspace(t0,t1,n)]
    for yy,r_,k_,sl in((9.075,.022,.0,.02),(9.125,.020,-.012,.03),(9.17,.016,-.020,-.03),(9.035,.027,.012,-.01),(8.995,.026,.018,.012),(8.955,.024,.020,-.008)):c.tube(rg(yy,.305+k_,.232+k_,sl=sl),r_,.008,1,gn=3,gd=.22)
    b=W(-.03,8.95,.285)
    for g in(1,-1):
        c.tube([b,b+V(g*.05,.035,.03),b+V(g*.105,.015,.035),b+V(g*.075,-.03,.03),b+V(0,-.005,.01)],[.010,.017,.019,.016,.010],.003,5,flat=.5);c.tube([b,b+V(g*.022-.01,-.10,.035),b+V(g*.040-.015,-.20,.055),b+V(g*.030-.02,-.30,.085)],[.010,.014,.013,.016],.002,5,flat=.45)
    c.ell(b+V(0,0,.012),(.026,.022,.022),.003);kn=W(-.40,8.96,-.13)
    for i in range(9):w_=i*2.4;r_=.030+.008*i;c.ell(kn+V(-.02-.03*math.cos(w_),r_*math.sin(w_)*.9,r_*math.cos(w_)),(.030,.036,.034),.006)
    c.sheet(np.array([[kn+V(-.03-.10*v-.024*math.sin(u*9.5+.8)*(.4+v),-.10-.86*v,(u-.5)*(.12+.13*v)-.10*v)+V(0,.05*math.sin(u*9)*(v>.9),0) for v in np.linspace(0,1,20)] for u in np.linspace(0,1,17)]),.016,.004)
    for i in range(9):q=kn+V(-.135,-.94,(i/8-.5)*.20-.10);c.tube([q,q+V(-.004,-.05,0),q+V(0,-.10,.004)],[.010,.013,.010],.002,2)
    # ---- baldric: narrow strap over his right shoulder, broad plate with its buckle on the breast, then under the hat to the left hip
    n0=c.F.copy();c.F=np.minimum(B,n0)
    def cast(px,py):
        zz=np.linspace(.80,-.10,150);q=np.stack([np.full(150,px),np.full(150,py),zz],1);h=np.flatnonzero(np.ravel(c.at(B,q))<0);return V(px,py,zz[h[0]] if len(h) else .1)
    def strap(A,B_,w0,w1,t,n=16):
        A=np.array(A);B_=np.array(B_);d=(B_-A)/np.linalg.norm(B_-A);nrm=np.array([-d[1],d[0]]);S=[]
        for u in np.linspace(0,1,n):w=(w0*(1-u)+w1*u)/2;S.append([cast(*(A+(B_-A)*u+nrm*w*v)) for v in np.linspace(-1,1,5)])
        S=np.array(S);S[1:-1]=.25*S[:-2]+.5*S[1:-1]+.25*S[2:];S=S+V(0,0,t*.7);c.sheet(S,t,.002);[c.tube(S[:,k]+V(0,0,t*.3),t*.32,.001,1) for k in(0,-1)];return S
    S1=strap((-.235,3.03),(.02,2.735),.150,.135,.016);S2=strap((.02,2.735),(.16,2.545),.125,.120,.016,8);S4=strap((.05,2.66),(.37,2.33),.080,.090,.013)
    d=np.array([.255,-.295]);d/=np.linalg.norm(d);S3=strap(np.array([.030,2.725])-d*.062,np.array([.030,2.725])+d*.062,.190,.190,.026,7)
    c.frame();Q=S3+V(0,0,.014);[c.tube(e_,.012,.002,1) for e_ in(Q[0],Q[-1],Q[:,0],Q[:,-1])];mq=Q[3];c.tube([mq[0]*.86+mq[-1]*.14,mq[2],mq[-1]*.86+mq[0]*.14]+V(0,0,.004),.019,.002,2)
    # ---- gorget and falling collar
    N=J['neck01'];dx,dy,dz=x-N[0],y-N[1],z-N[2]-.030;rr=np.sqrt((dx/1.06)**2+dz**2);ca=dz/np.maximum(rr,1e-6);sf_=-.062-.44*np.maximum(rr-.128,0)-.13*np.maximum(ca,0)**1.5*np.maximum(rr-.13,0)/.18+.030*np.maximum(-ca,0)
    ct=np.minimum(np.minimum((dy-sf_)*.85,rr-.118),.262-rr);c.F=np.maximum(c.F,np.where((dy<.16)&(rr<.30),ct,-1.)).astype(np.float32);del dx,dy,dz,rr,ca,sf_,ct;BB=c.F.copy();A_=np.linspace(0,6.2832,73)
    def ring(a,r,y_,lift):
        p=N+V(math.sin(a)*r*1.06,0,math.cos(a)*r+.030);yy=N[1]+y_-.13*max(0,math.cos(a))**1.5*max(0,r-.13)/.18+.030*max(0,-math.cos(a));ys=np.linspace(N[1]+.12,N[1]-.30,100);q=np.stack([np.full(100,p[0]),ys,np.full(100,p[2])],1);h=np.flatnonzero(np.ravel(c.at(BB,q))<0);sf=ys[h[0]] if len(h) else -9;return V(p[0],max(yy,min(sf+lift,yy+.09)),p[2])
    G2=np.array([[ring(a,r,y_,.010) for r,y_ in((.205,-.060),(.235,-.082),(.265,-.105),(.292,-.130),(.310,-.155))] for a in A_]);G1=np.array([[ring(a,r,y_+.022,.052) for r,y_ in((.128,.000),(.150,-.018),(.175,-.034),(.200,-.050),(.225,-.066))] for a in A_])
    for i_ in range(3):
        for G_ in(G1,G2):G_[:-1]=.25*np.roll(G_[:-1],1,0)+.5*G_[:-1]+.25*np.roll(G_[:-1],-1,0);G_[-1]=G_[0]
    c.sheet(G2,.010,.004);c.tube(G2[:,-1],.0115,.002,1);c.sheet(G1,.010,.003);c.tube(G1[:,-1],.011,.002,1);c.cut('tube',G1[:,-1]+(G1[:,-1]-G1[:,-2])*.62+V(0,-.012,0),.0075,.003,1);c.cut('tube',G2[:,-1]+(G2[:,-1]-G2[:,-2])*.62+V(0,-.012,0),.0075,.003,1)
    for g in(1,-1):
        Q=[]
        for u in np.linspace(0,1,15):
            a=g*(.20+2.6*u);k_=(1-u)**2.4;co_=max(0,math.cos(a));bk_=max(0,-math.cos(a));tp=N+V(math.sin(a)*.112,.055-.050*co_+.035*bk_,math.cos(a)*.112+.035);ad=a+g*.34*k_;dn=N+V(math.sin(ad)*(.196+.052*k_),.018-.080*k_-.020*co_+.020*bk_,math.cos(ad)*(.196+.058*k_)+.044);Q.append([tp*(1-v)+dn*v+V(math.sin(a),.6,math.cos(a))*.014*math.sin(v*3.14) for v in np.linspace(0,1,8)])
        Q=np.array(Q);c.sheet(Q,.0085,.002);c.tube(Q[:,-1],.0085,.002,1);c.tube(Q[0],.0085,.002,1);c.cut('tube',Q[:,-1]+(Q[:,-1]-Q[:,-2])*.35+V(0,-.018,0),.007,.003,1)
    # ---- wings on the shoulders, turned cuffs
    for sd in'LR':
        g=1 if sd=='L' else -1;h=J['upperarm01.'+sd];e=J['lowerarm01.'+sd]-h;e/=np.linalg.norm(e);Q=[];ax=V(g,0,0)
        for w_ in np.linspace(-1.9,1.9,27):
            up=V(0,1,0)-e*e[1];up/=np.linalg.norm(up);fr=np.cross(e,up);out=up*math.cos(w_)+fr*math.sin(w_);k_=max(0,math.cos(w_*.80))
            if g>0:q0=h-V(.050,.0,0)+up*.136*math.cos(w_)+fr*.150*math.sin(w_);D_=V(.052,.0,0)*k_+out*.022*k_+e*.085*k_
            else:q0=h+V(.030,.010,0)+up*.106*math.cos(w_)+fr*.140*math.sin(w_);D_=e*.080*k_+out*.052*k_
            Q.append([q0+D_*v+out*.010*math.sin(max(0,v)*3.1) for v in np.linspace(-.35,1,8)])
        Q=np.array(Q);c.sheet(Q,.0095,.004);c.tube(Q[:,-1],.0105,.002,1);c.tube(Q[:,1],.005,.002,1)
        a=J['lowerarm01.'+sd];b=J['wrist.'+sd];d=b-a;l=np.linalg.norm(d);d/=l;f=V(0,0,1.)-d*d[2];f/=np.linalg.norm(f);e_=np.cross(d,f);c.sheet(np.array([[a+d*l*(.80+.20*v)+(f*math.cos(w_)+e_*math.sin(w_))*(.092+.014*v) for v in np.linspace(0,1,6)] for w_ in np.linspace(0,6.283,33)]),.010,.006);c.tube([a+d*l*1.0+(f*math.cos(w_)+e_*math.sin(w_))*.106 for w_ in np.linspace(0,6.283,33)],.011,.002,1)
    # ---- hands
    hands(c,m,(7,));hR=J['wrist.R']+(J['finger3-1.R']-J['wrist.R'])*.85
    rapier(c,hR);bible(c,m);hat(c,g_=np.random.default_rng(3))
    # ---- second scabbard behind the left hip
    c.wire([W(.42,8.62,-.10),W(.325,8.0,-.35),W(.195,7.40,-.61)],[.024,.022,.017],4,6,.7);c.wire([W(.196,7.41,-.61),W(.147,7.17,-.71)],[.021,.014],2,6)
    if HEAD_IN:c.F=smin(c.F,placeh(c,m,headh(max(cell*.7,.006))),0)
    rock(c,m);return c,m
def headh(cell):
    import os;f=f'/tmp/s/out/w/chead_{cell:.4f}.pkl';src=os.path.join(os.path.dirname(os.path.abspath(__file__)),'cromhead.py')
    if os.path.exists(f) and os.path.getmtime(f)>os.path.getmtime(src):h=Clay((-.30,-.46,-.30),(.30,.24,.30),cell,.03);h.F=np.load(f,allow_pickle=True);return h
    h,_=chead(cell);x,y,z=[np.arange(n)*cell+o for n,o in zip(h.n,h.lo)];X,Y,Z=x[:,None,None],y[None,:,None],z[None,None,:];tube=np.sqrt(X**2+(Z+.05)**2)-.122
    h.F=np.where(((Y<-.300+.10*np.clip(-Z,0,1))&(Z>-.05))|(Y<-.36),np.maximum(h.F,tube),h.F).astype(np.float32);h.F.dump(f);return h
def placeh(c,m,h):
    HR=m.G['head'];HP=m.at('head',(0,1.672,.052));G=np.stack(np.meshgrid(*[np.arange(n)*c.c+o for n,o in zip(c.n,c.lo)],indexing='ij'),-1).reshape(-1,3);k=np.linalg.norm(G-HP,axis=1)<.62;L=(G[k]-HP)@HR;i=(L-h.lo)/h.c;ok=((i>1)&(i<np.array(h.n)-2)).all(1);F=np.full(len(G),1e3,np.float32);v=np.full(k.sum(),1e3,np.float32);v[ok]=h.at(h.F,L[ok]);F[k]=v;F=F.reshape(c.F.shape);return F
def rapier(c,hR):
    g=W(-1.034,8.442,.253);t=W(-.455,6.972,.099);d=t-g;d/=np.linalg.norm(d);u=g-d*.0;po=g-d*.32;n=V(.35,0,.94);n-=d*(n@d);n/=np.linalg.norm(n);s_=np.cross(d,n)
    c.wire([u,g+d*.35,g+d*1.1,t],[.040,.036,.028,.014],3,4,.45,n);c.tube([g-d*.02,po+d*.05],[.022,.019],.003,3)
    for i in range(7):q=g-d*(.05+.030*i);c.tube([q+(n*math.cos(w)+s_*math.sin(w))*.021 for w in np.linspace(0,6.283,9)],.006,.001,1)
    c.ell(po,(.036,.040,.036),.004)
    # two shells and the bars of the hilt
    for a in(1,-1):
        c.sheet(np.array([[g+d*(.035-.075*v**2)+n*a*(.115*v)*math.cos(w)+s_*(.125*v)*math.sin(w)+n*a*.008 for v in np.linspace(.08,1,7)] for w in np.linspace(-1.6,1.6,17)]),.012,.002)
        c.wire([g+s_*a*.125-d*.03,g+s_*a*.155-d*.14,g+s_*a*.10-d*.25,po+s_*a*.02+d*.02] if a>0 else [g+n*.115-d*.03,g+n*.135-d*.13,g+n*.09-d*.22,g+n*.03-d*.27],.0125,6,6)
    c.wire([g-s_*.17+d*.01,g-s_*.08,g+s_*.08,g+s_*.17-d*.01],[.018,.013,.013,.018],4,6)
def bible(c,m):
    J=m.j;h=J['wrist.L']+(J['finger3-1.L']-J['wrist.L'])*1.0
    A,B_,C_=W(.386,8.484,.548),W(.622,8.53,.323),W(.150,8.387,.280)   # corners of the lower board, from two photographs
    u=B_-A;lu=np.linalg.norm(u);u/=lu;v=C_-A;v-=u*(v@u);lv=np.linalg.norm(v);v/=lv;w=np.cross(v,u);w*=-np.sign(w[1]);lv=.31;o=A+u*lu/2+v*lv/2-w*.055
    R=np.stack([u,v,w],1);q=(c.off.copy(),c.R.copy());c.frame(o,R)
    B=lambda x0,x1,y0,y1,z0,z1,sub=False:c.sheet(np.array([[V(x0,y0,(z0+z1)/2),V(x0,y1,(z0+z1)/2)],[V(x1,y0,(z0+z1)/2),V(x1,y1,(z0+z1)/2)]]),abs(z1-z0)/2,0)
    x_,y_=lu/2,lv/2
    B(-x_+.016,x_-.014,-y_+.014,y_-.004,-.044,.044);B(-x_,x_,-y_,y_,.044,.058);B(-x_,x_,-y_,y_,-.058,-.044)
    c.tube([V(-x_,y_-.004,0),V(x_,y_-.004,0)],.050,.004,2)
    for k_ in np.linspace(-.036,.036,7):c.tube([V(-x_+.012,-y_+.012,k_),V(x_-.014,-y_+.012,k_)],.0035,.001,1);c.tube([V(-x_+.012,-y_+.012,k_),V(-x_+.012,y_-.02,k_)],.0035,.001,1)
    for k_ in(-.45,.45):c.tube([V(-x_-.004,k_*lv*.62,.055),V(-x_-.012,k_*lv*.62,0),V(-x_-.004,k_*lv*.62,-.055)],.012,.002,3)
    c.frame(*q)
def hat(c,g_):
    """broad felt hat pinched under the arm: the brim rolled up into a cup, the dented crown thrust out of it, plumes round the band and hanging below"""
    o=W(.350,9.125,.292);n=V(.42,-.20,.88);n/=np.linalg.norm(n);u=V(0,1,0)-n*n[1];u/=np.linalg.norm(u);s_=np.cross(u,n);q=(c.off.copy(),c.R.copy());c.frame(o,np.stack([s_,u,n],1));A=np.linspace(0,6.283,57)
    def rim(a,v):r=.86*(.075+.085*math.sin(v*1.5))*(1+.06*math.sin(a*2+.8));return V(r*math.cos(a)*1.02,r*math.sin(a)*1.04,-.055+.080*v**2.2+.018*math.sin(a*2-.6)*v+.010*math.sin(a*5)*v)
    BR=np.array([[rim(a,v) for v in np.linspace(0,1,9)] for a in A]);c.sheet(BR,.012,.002);c.tube(BR[:,-1],.0125,.002,1);c.sheet(np.array([[V(.077*math.cos(a)*v,.077*math.sin(a)*v,-.056) for v in(0,.5,1)] for a in A]),.014,.004)
    # crown leaning out to his left, its top pinched
    ax=V(.62,.02,.62);ax/=np.linalg.norm(ax);e1=np.cross(V(0,1,0),ax);e1/=np.linalg.norm(e1);e2=np.cross(ax,e1);b=V(.045,-.005,-.050);P=[]
    for i in range(10):
        v=i/9;P.append([b+ax*(.150+.030*math.sin(a+.6))*v-e2*.030*v*v+(e1*math.cos(a)+e2*math.sin(a)*(1-.22*v))*(.080-.016*v+.007*math.sin(v*7+a*2))*(1-.30*v*max(0,math.cos(a-1.9))**4-.22*v*max(0,math.cos(a+.7))**6+.10*math.sin(a*2+.5)*v) for a in A])
    c.sheet(np.array(P),.013,.004);PE=np.array(P)[-1];tp=PE[:-1].mean(0);c.sheet(np.array([[tp+(p_-tp)*v+ax*(.022*(1-v**2)-.030*math.exp(-(((p_-tp)@e1)*v/.022)**2)*(1-v**3)) for v in(0,.3,.6,.85,1)] for p_ in PE]),.012,.006);0 and c.sheet(np.array([[tp-ax*(.050*(1-v)**1.5*(1+.5*math.sin(a*2+1)))+(e1*math.cos(a)*.90+e2*math.sin(a))*.080*v for v in(0,.3,.6,.85,1)] for a in A]),.013,.006);c.tube([tp+(e1*math.cos(a)*.90*(1+.08*math.sin(a*3+2))+e2*math.sin(a))*.080 for a in A],.013,.006,1) if 0 else None
    for i in range(22):
        a=2.0+i/21*3.0;r=.070+.02*g_.random();p=V(r*math.cos(a),r*math.sin(a),-.040);t=V(math.cos(a+.5),math.sin(a+.5),0);strand(c,[p-t*.02,p+t*.02+V(0,0,.030+.012*g_.random()),p+t*.055+V(0,0,.026),p+t*.075+V(0,0,.002)],.017,.003,.55,3,.45,a+i)
    c.frame(*q)
    for i in range(12):          # plume hanging out beneath
        p=W(.395+.016*g_.normal(),9.000,.300);strand(c,[p,p+V(.030,-.045,.015)+g_.normal(size=3)*.012,p+V(.060,-.095,.010)+g_.normal(size=3)*.018,p+V(.080,-.135,-.010)+g_.normal(size=3)*.024],.019,.003,.6,3,.45,i)
def rock(c,m):
    """bronze rock: cut faces, chisel marks, broken top edge"""
    H,C=.645,.165;g=np.random.default_rng(9);ax=np.arange(c.n[0])*c.c+c.lo[0];az=np.arange(c.n[2])*c.c+c.lo[2];X,Z=np.meshgrid(ax,az,indexing='ij');n1=gf(g.standard_normal(X.shape),.16/c.c);n1/=n1.std();n2=gf(g.standard_normal(X.shape),.045/c.c);n2/=n2.std();n3=gf(g.standard_normal(X.shape),.016/c.c);n3/=n3.std()
    J=m.j;r=np.maximum(np.maximum(np.abs(X),np.abs(Z)),(np.abs(X)+np.abs(Z)+C)/1.0-H+0*X)
    sm=lambda p,rr:np.exp(-(((X-p[0])**2+(Z-p[2])**2)/rr**2)**2)
    top=.33+.022*n1+.012*n2+.005*n3-.05*np.clip((r-.50)/.14,0,1)**2
    for sd in'LR':t=V(*P0['foot.'+sd]);t[1]=0;t/=np.linalg.norm(t);a=J['foot.'+sd];w=np.maximum(sm(a+t*.06,.26),sm(a+t*.30,.22));top=top*(1-w)+(a[1]-.215)*w
    top=top-.12*np.clip((Z-.47)/.15,0,1)**.8*np.clip((X+.12)/.12,0,1)
    ts=W(-.455,6.985,.099);w=sm(ts,.13);top=top*(1-w)+(ts[1]-.0)*w
    Y=np.arange(c.n[1])*c.c+c.lo[1]
    k=slice(0,int(.62/c.c));d=np.maximum(np.maximum(np.abs(X),np.abs(Z))-H,(np.abs(X)+np.abs(Z)-(2*H-C))*.7071)
    N3=gf(g.standard_normal((c.n[0],k.stop,c.n[2])).astype(np.float32),.030/c.c);N3/=N3.std();N4=gf(g.standard_normal((c.n[0],k.stop,c.n[2])).astype(np.float32),.011/c.c);N4/=N4.std()
    N5=gf(g.standard_normal((c.n[0],k.stop,c.n[2])).astype(np.float32),(.09/c.c,.012/c.c,.09/c.c));N5/=N5.std();N6=gf(g.standard_normal((c.n[0],k.stop,c.n[2])).astype(np.float32),.14/c.c);N6=np.round(N6/N6.std()*1.3)/1.3;N6=gf(N6,.010/c.c);side=d[:,None,:]+.0028*np.abs(N3)+.0010*N4+.0010*N5+.006*N6+.03*np.clip((Y[k][None,:,None]-.10)/.3,0,1);F=np.maximum(side,(Y[k][None,:,None]-top[:,None,:])*.8).astype(np.float32);c.F[:,k]=np.minimum(c.F[:,k],F)
def fig(tris=22000,cell=.0095):
    c,m=build(cell,False);m.I=m.F=m.L=m.body=None;return c.mesh(tris,.30,keep=lambda p:p[:,1]>-.012,focus=[((-1.03,1.98,.25),.24,1.3),((-.03,3.02,.05),.36,1.35)])
def fighead(tris=7000,cell=.0050):
    m=Man(Clay((-.3,3.0,-.3),(.3,3.8,.3),.03,.03),P0,scale=SC,at=AT,**SH);HP=m.at('head',(0,1.672,.052));h=headh(cell);c=Clay(tuple(HP-V(.33,.42,.33)),tuple(HP+V(.33,.29,.33)),cell,.03);c.F=placeh(c,m,h);return c.mesh(tris,.18,focus=[(tuple(HP+m.G['head']@V(0,-.10,.12)),.15,1.5)])
if __name__=='__main__':
    import time;t=time.time()
    if 'head' in sys.argv:save('cromhead',fighead(),sys.argv[1],.008)
    else:save('cromwell',fig(),sys.argv[1],.008)
    print(round(time.time()-t),'s')
