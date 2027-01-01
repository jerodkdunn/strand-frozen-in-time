"""Bartolomeu Dias in his niche: knitted cap over long hair, pleated tunic with an astrolabe at the belt, open coat, high boots; one hand on the arm of the stone cross."""
from irving import *
def dias(cell=.0052,tris=18000):
    c=Clay((-.58,-.03,-.42),(.50,1.90,.48),cell,.03)
    P={'thigh.L':(.035,-1,.05),'shin.L':(.02,-1,-.02),'foot.L':(.50,-.52,1),'thigh.R':(-.055,-1,.10),'shin.R':(-.045,-1,.02),'foot.R':(-.62,-.54,1),'spine':(0,0,0),'head':(2,4,0),'arm.R':(-.40,-.91,.0),'fore.R':(-.32,-.90,.26),'hand.R':(-.25,-.85,.45,0),'curl.R':(20,50,55,58,60),'arm.L':(.36,-.92,.0),'fore.L':(-.84,.16,.52),'hand.L':(-.93,.10,.36,0),'curl.L':(15,40,44,46,48)}
    m=Man(c,P,sex='male',age='young',muscle='averagemuscle',more={'head-age-incr':.3,'cheek-volume-decr':.9});J=m.j;tr=lambda x,y,z:m.trunk([[x,y,z]])[0]
    dressed(m,coat=.008,sleeve=.012,breech=.008,boot=.010,shoe=.008,gap=None);shoes(c,m)
    for s in'LR':
        k_=J['lowerleg01.'+s];a=J['foot.'+s];d=(a-k_)/np.linalg.norm(a-k_);ax=np.cross(d,(0,0,1))
        c.tube([k_-d*.02+V(0,0,.0),k_+d*.05,k_+d*.13,k_+d*.24,a-d*.03],[.066,.066,.068,.060,.050],.010,5);c.tube([k_+d*.015,k_+d*.055],[.078,.073],.003,3);ring(c,k_+d*.060,d,.071,.004,.002)
        for i,u in enumerate((.72,.80,.88)):ring(c,seg(k_,a,u)+V(0,0,.004),d+V(0,0,.35*(-1)**i),.056,.006,.006)
        # breeches bagged over the boot
        for i in range(3):ring(c,k_-d*(.03+.03*i),d+V(.2*(-1)**i,0,.3),.072+.003*i,.008,.010)
    # tunic: hull of the trunk, box pleats below the belt
    I=m.I;ok=(m.body<0)&np.isin(m.L,[3,4,8])&(np.abs(I[...,0])<.20);na=261;A=np.linspace(-math.pi,math.pi,na);D=np.stack([np.sin(A),np.cos(A)],1);HEM=.63;Y=np.linspace(HEM,1.42,88);S=np.zeros((88,na));B_=1.075;ctr=np.array([tr(0,max(y,.95),.012)*[1,0,1]+[0,y,0] for y in Y])
    for i,y in enumerate(Y):
        p=I[ok&(np.abs(I[...,1]-max(y,.88))<c.c)][:,[0,2]]-ctr[i,[0,2]];h=(p@D.T).max(0);S[i]=np.min(h[None]/np.maximum(D@D.T,.05)+(D@D.T<.05)*9,axis=1)
    k=int(np.argmin(abs(Y-B_)));S[:k-4]=np.maximum.accumulate(S[:k-4][::-1],0)[::-1];S=gaussian_filter(S,(2.6,3.6),mode=('nearest','wrap'));q=np.clip((B_-Y)/(B_-HEM),0,1)[:,None];b=np.clip((Y-B_)/.3,0,1)[:,None]
    pl=np.tanh(2.6*np.cos(17*A))*.5-.5*np.abs(np.sin(17*A))**6;R=S*.97+.008+.046*q**.9+.015*(q>0)*np.minimum(1,q*3+.35)*pl+(q<=0)*.006*np.exp(-b*3)*np.sin(26*A)-.008*np.exp(-((Y-B_)/.014)**2)[:,None];R[-5:]-=np.array([.002,.006,.014,.026,.042])[:,None]
    pt=lambda i,a,o=0.:ctr[i]+V((np.interp(a,A,R[i])+o)*math.sin(a),0,(np.interp(a,A,R[i])+o)*math.cos(a));T=np.full((na,88),.011);T[:,:2]*=1.2;c.sheet(np.array([[pt(i,a) for i in range(88)] for a in A]),T,.004)
    for i in range(k-6,82,6):c.tube([ctr[i],ctr[min(87,i+6)]],float(R[i:i+6].min())*.86,.01,2)
    iy=lambda y:int(np.argmin(abs(Y-y)))
    c.tube([pt(k,a,.007) for a in A[::2]],.0125,.003,1,flat=.55,axis=(0,0,1));c.tube([pt(k,a,.010) for a in A[::2]],.006,.002,1)
    # neck of the tunic with its corded opening
    c.tube([pt(iy(1.38),a,.004) for a in np.linspace(-.42,.42,12)],.007,.002,2)
    for i in range(9):y=1.365-.020*i;c.tube([pt(iy(y),-.17+.01*i,.006),pt(iy(y)-1,0,.011),pt(iy(y),.17-.01*i,.006)],.0055,.0015,3)
    for g in(-1,1):c.tube([m.at('neck01',(g*.052,1.49,.040)),m.at('neck01',(g*.046,1.455,.080)),pt(iy(1.395),g*.28,.006)],[.008,.012,.008],.003,5,flat=.6)
    BD=c.F.copy();OPN=.60
    # open coat: broad facings, straight falls to the knee
    def rob(u,v):
        s=1 if u>=0 else -1;w0=max(0,(v-.19)/.81);op=OPN+.34*w0;a=s*(op+(math.pi-op)*(1-abs(u)));ca,sa=math.cos(a),math.sin(a);n0=tr(sa*.084,1.462+.014*max(0,-ca),.004+ca*.088);sh=tr(sa*.172,1.420-.035*max(0,ca),-.004+ca*(.115 if ca<0 else .150))
        if v<.19:w=v/.19;return n0*(1-w)+sh*w+V(0,.024*math.sin(w*math.pi),0)
        w=w0;y=sh[1]*(1-w)+.335*w;rx=.176+.040*w+.030*w**1.3;rz=(.118 if ca<0 else .158)+.105*w;b_=a+.1*math.sin(2.3*a);kk=(.003+.020*w**.8)*((1-2*abs(math.sin(7*b_+.4+.5*w))**.8)*.8+.4*math.sin(13*b_-w));return V(sh[0]/max(.3,abs(sa))*abs(sa)*(1-w)*0+sa*(rx+kk),y,-.01+ca*(rz+kk))
    P_,T=ring_sheet(c,rob,201,60,.0115,close=False,a0=-1,a1=1);P_=outside(c,BD,P_,.016,5);c.sheet(P_,T,.004)
    for e,o in((0,1),(-1,-1)):
        ed=P_[e];c.tube(ed[1:]+c.grad(BD,ed,.01)[1:]*.004,.013,.004,1);iq=P_[e+o*16] if e==0 else P_[e-16];c.tube(iq[9:40]+c.grad(BD,iq,.01)[9:40]*.004,.006,.003,1)
    # sleeves: full, ruched, with little bosses down the outside
    for s in'LR':
        g=1 if s=='L' else -1;h,e,w=J['upperarm01.'+s],J['lowerarm01.'+s],J['wrist.'+s];c.tube([h+V(-g*.04,.015,0),h+V(g*.008,.010,0),seg(h,e,.5)+V(g*.006,0,0),e+V(g*.004,-.006,0),seg(e,w,.45),seg(e,w,.90)],[.070,.072,.066,.064,.052,.040],.014,5);a=(e-h)/np.linalg.norm(e-h);b=(w-e)/np.linalg.norm(w-e)
        for i in range(5):ring(c,seg(h,e,.52+.10*i),a+V(.18*(-1)**i,0,.2),.0665-.001*i,.0065,.008)
        for i in range(8):ring(c,seg(e,w,.10+.10*i),b+V(.2*(-1)**i,.1,0),.063-.0035*i,.0055,.007)
        for i in range(6):c.ell(c.skin([seg(h,e,.15+.16*i)+V(g*.09,0,.02)])[0],(.011,.011,.008),.002)
    # one empty hanging sleeve of the coat at his left
    c.sheet(np.array([[V(.262+.030*math.cos(t)+.012*v,1.02-.56*v,.045+.040*math.sin(t)+.01*math.sin(5*v)) for v in np.linspace(0,1,24)] for t in np.linspace(0,6.283,25)]),.010,.008);ring(c,V(.264,.99,.045),V(0,1,0),.040,.010,.004,.9);ring(c,V(.271,.70,.045),V(0,1,0),.040,.008,.004,.9)
    c.folds([(tr(g*.10,1.25,.14),.08,(g*.4,-1,0),.004) for g in(-1,1)],.014);c.crisp(1.1,.012,.004)
    # astrolabe on its cord
    o=pt(k,0,.034)+V(-.005,-.035,0);F_=rot(0,-4,0);c.frame(o,F_);r_=.066
    c.tube([(r_*math.cos(t),r_*math.sin(t),0) for t in np.linspace(0,6.2832,49)],.0105,.001,1);c.ell((0,0,0),(.016,.016,.010),.002)
    for t in(.2,1.77,):c.tube([(r_*math.cos(t),r_*math.sin(t),0),(-r_*math.cos(t),-r_*math.sin(t),0)],.0075,.001,2)
    c.tube([(-.05,.046,.008),(.05,-.046,.008)],[.005,.010,.005],.001,2);c.tube([(0,r_,0),(.004,r_+.055,-.002),(.006,r_+.12,.004)],.0065,.002,3);c.ell((0,-.005,-.025),(.05,.05,.02),.012);c.frame()
    hands(c,m,(7,1,2))
    # long hair in heavy locks, and the cap
    H=lambda *p:m.at('head',p);S_=m.G['head'];SK=c.F.copy();rg=np.random.default_rng(5)
    for sd in(-1,1):
        for r in range(15):
            u=r/14;a=(.52+.48*u)*math.pi*.99-.35*(1-u);x,zc=math.sin(a),math.cos(a);C=[]
            for t in np.linspace(0,1,13):y=1.700-.185*t;C.append(H(sd*(x*(.074+.018*t)+.006*math.sin(t*9+r*2.1)),y,.045+zc*(.096+.010*t)*(-1 if 0 else 1)+.006*math.cos(t*9+r*1.7)))
            X=np.array(C);d=c.at(SK,X);n=c.grad(SK,X,.004);X=X+n*np.clip(.006-d,0,.03)[:,None];c.tube(X,.004+.011*np.sin(np.pi*np.clip(np.linspace(.15,.98,13),0,1))**.7,.0015,3,gn=3,gd=.36,gp=r*1.3,flat=.8)
    for i in range(7):x=(i/6-.5)*.10;X=c.skin([H(x,1.708,.14),H(x*1.15,1.693,.15),H(x*1.3,1.678,.145)]);c.tube(X,[.008,.009,.002],.0015,4,gn=3,gd=.3)
    c.frame(H(0,1.705,.046),S_);L=[(0,.084,.104),(.028,.0845,.1045),(.030,.078,.098),(.060,.073,.090),(.092,.058,.070),(.118,.034,.042),(.130,.012,.016)];ys=[l[0] for l in L]
    G=np.array([[(math.sin(a)*np.interp(y,ys,[l[1] for l in L]),y,math.cos(a)*np.interp(y,ys,[l[2] for l in L])-.10*max(0,y-.03)) for y in np.linspace(0,.13,30)] for a in np.linspace(0,6.2832,90)]);c.sheet(G,.010,.002);c.ell((0,.045,-.002),(.066,.060,.082),.01)
    for i in range(44):a=i/44*6.2832;c.tube([(math.sin(a)*.090,.001,math.cos(a)*.110),(math.sin(a)*.090,.027,math.cos(a)*.110)],.0048,.001,2)
    for y in(.045,.060,.075):c.tube([(math.sin(a)*(np.interp(y,ys,[l[1] for l in L])+.006),y,math.cos(a)*(np.interp(y,ys,[l[2] for l in L])+.006)-.10*(y-.03)) for a in np.linspace(0,6.2832,49)],.003,.002,1)
    c.frame();H0=H
    for g in(-1,1):c.tube(c.skin([H0(g*.012,1.658,.16),H0(g*.028,1.664,.155),H0(g*.045,1.657,.140)]),[.003,.005,.002],.002,4);c.score([H0(g*.018,1.618,.165),H0(g*.030,1.600,.155)],.0035,.002)
    c.floor(0.);solid(c);return c.mesh(tris,.10,focus=[(tuple(map(float,H(0,1.67,.09))),.15,2.3),(tuple(map(float,J['wrist.L']+V(-.06,0,.03))),.09,1.5)])
if __name__=='__main__':save('dias',dias(.0075 if len(sys.argv)>2 else .0050),sys.argv[1],.014)
