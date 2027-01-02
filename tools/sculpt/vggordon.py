"""General Gordon (Hamo Thornycroft, 1888): undress patrol jacket, breeches and high boots, no hat; the left foot on a broken cannon, chin on his right hand, the cane under his left arm.
Pose and outline from photographs by tommorris and nicolasmonk (Mapillary, CC BY-SA 4.0). Model is 1/1.7 of the bronze.
python3 vggordon.py <out folder>"""
from dress import *
from vgtools import loft,fold,nrm
UP=V(0,1,0)
def curls(c,m,n=260,seed=3,L=.034,r=.0105):
    """short thick curling hair: small hooked locks all over the crown, lower at the back"""
    g=np.random.default_rng(seed);S=m.G['head'];F=c.F.copy();k=0
    while k<n:
        u=g.normal(size=3);u/=np.linalg.norm(u)
        p=V(u[0]*.078,1.640+u[1]*.092,.050+u[2]*.098)
        if u[1]<-.75 or (p[2]>.060 and p[1]<1.698+.25*(p[2]-.10)) or (p[2]>.050 and p[1]<1.66) or (p[1]<1.575 and p[2]>.02) or p[1]<1.55:continue
        k+=1;q=m.at('head',p);w=S@(V(np.sign(p[0])*.5,.75,-.35) if p[2]>.095 else V(np.sign(p[0])*.5,-.4,.35) if p[2]>.03 else V(np.sign(p[0])*.2,-1,-.1));sg=1 if g.random()<.5 else -1;P=[];ph=g.random()*2
        for j in range(7):
            nr=c.grad(F,q,.004);q=q-nr*(c.at(F,q)-.004);P.append(q+nr*(.002+.009*math.sin(j/6*math.pi)));w=w-nr*(w@nr);w/=np.linalg.norm(w)+1e-9;q=q+w*L/5;w=w+np.cross(nr,w)*sg*(.25+.28*j*.5)
        c.tube(P,np.array([.5,.95,1.05,1,.85,.6,.2])*r,.0015,3,gn=3,gd=.3,gp=ph)
def gordon(cell=.0052,tris=17500):
    c=Clay((-.36,-.05,-.50),(.36,1.86,.54),cell,.03)
    P={'thigh.R':(-.06,-1,-.02),'shin.R':(-.01,-1,-.05),'foot.R':(-.42,-.3,1),'thigh.L':(.06,-.80,.60),'shin.L':(-.01,-.93,-.33),'foot.L':(.30,-.18,1),
       'spine':(-3,-2,0),'neck':(-3,-5,0),'head':(-5,-8,0),'arm.R':(.02,-.74,.66),'fore.R':(.52,1.0,-.20),'hand.R':(.25,.80,-.10,60),'arm.L':(.20,-.97,-.06),'fore.L':(-.76,.02,.68),'hand.L':(-.95,.10,.25,-50),'curl.R':(20,55,62,68,72),'curl.L':(25,35,40,46,50)}
    m=Man(c,P,sex='male',age='old',muscle='averagemuscle',more={'head-age-incr':.35,'cheek-volume-decr':.4});J=m.j
    dressed(m,coat=.020,sleeve=.024,breech=.020,boot=.012,shoe=.012,gap=None);shoes(c,m)
    # breeches: full over the knee, hanging over the boot top
    for s in'LR':
        h,k,a=J['upperleg01.'+s],J['lowerleg01.'+s],J['foot.'+s];d=nrm(a-k);o=V(0,0,.010)
        c.tube([seg(h,k,.35),seg(h,k,.70),k+V(0,.0,.012),k+d*.060+o],[.086,.082,.080,.073],.03,5)
        c.tube([k+d*.060,k+d*.078],[.074,.066],.006,2)
        c.tube([k+d*.085,k+d*.17,k+d*.28,k+d*.35,a+V(0,.01,0)],[.060,.063,.056,.053,.054],.014,5);c.tube([k+d*.088,k+d*.098],[.0665,.0665],.002,2)
    Sk=skirts(m,edge=.010,gap=.10,hem=.845,flare=.30,waist=1.05,nf=5,amp=.007,seed=4,out=.020,t=.009,split=False)
    loft(c,[(.865,0,.010,.178,.140,.168),(.93,0,.012,.172,.140,.155),(1.02,0,.018,.160,.132,.146),(1.10,.0,.02,.163,.134,.128),(1.22,-.005,.02,.176,.142,.130),(1.34,-.005,.01,.168,.128,.118),(1.43,0,-.005,.12,.085,.085)],k=.035)
    c.ell((0,1.03,-.100),(.155,.19,.052),.05)
    c.folds(sleeve_folds(m,'L',.010)+sleeve_folds(m,'R',.010)+[(J['lowerleg01.'+s]+V(0,-.03,.05),.075,(1,.5,.1),.010) for s in'LR']+[(seg(J['upperleg01.'+s],J['lowerleg01.'+s],.6),.12,(.5,-1,.3),.009) for s in'LR']+[(seg(J['lowerleg01.'+s],J['foot.'+s],.80),.075,(1,.28,.15),.012) for s in'LR']+[(m.trunk([[g*.10,1.06,.10]])[0],.10,(g*1.,.25,.2),.008) for g in(-1,1)]+[(m.trunk([[.0,1.0,-.12]])[0],.13,(1.,.1,.2),.007)],.017);c.crisp(1.3,.014,.006)
    # the deep creases seen on both boots and under the knees
    for s,g in(('L',1),('R',-1)):
        k,a=J['lowerleg01.'+s],J['foot.'+s];d=nrm(a-k)
        for i,(f,t) in enumerate(((.60,.35),(.70,-.3),(.79,.32),(.87,-.25),(.95,.2))):
            p=seg(k,a,f);A=np.linspace(-1.9,1.9,11)+(.5 if i%2 else -.4);R=.060;fold(c,[p+V(math.sin(x)*R,t*.05*math.sin(x+.6)+.012*math.cos(x),math.cos(x)*R) for x in A],.0135,.006,.020,e=(.3,.3))
        for i,y in enumerate((.02,-.018,-.05)):
            A=np.linspace(-1.5,1.5,11)+(.35*(-1)**i);R=.085;p=k+V(0,y,.0);fold(c,[p+V(math.sin(x)*R,.022*math.sin(x*1.3+i)-.012*math.cos(x),math.cos(x)*R) for x in A],.015,.006,.024,e=(.3,.3))
        h=J['upperleg01.'+s]
        for i in range(3):
            q0,q1=seg(h,k,.22+.14*i),seg(h,k,.62+.12*i);fold(c,[q0+V(g*(.07-.06*i),.0,.08),seg(q0,q1,.5)+V(g*(.03-.03*i),0,.10),q1+V(-g*.04,0,.08)],.009,.004,.022,e=(.3,.3))
    for s in'LR':     # sleeves: creases at the bend, a plain turned cuff
        h,e,w=[J[n+s] for n in('upperarm01.','lowerarm01.','wrist.')];a,b=nrm(e-h),nrm(w-e);n=nrm(np.cross(a,b));x=nrm(np.cross(a,n))
        for i,f in enumerate((.35,.55,.72,.88)):
            p=seg(h,e,f);fold(c,[p+a*t*.05*(1 if i%2 else -1)+(n*math.sin(u)+x*math.cos(u))*.07 for t,u in zip(np.linspace(-1,1,9),np.linspace(-1.6,1.6,9)+i)],.008,.0035,.016,e=(.3,.3))
        c.tube([e+b*.02,seg(e,w,.5),seg(e,w,.90)],[.056,.050,.045],.015,4);c.tube([seg(e,w,.66),seg(e,w,.93)],[.050,.048],.003,2)
        for i,f in enumerate((.15,.36)):p=seg(e,w,f);y=nrm(np.cross(b,n));fold(c,[p+b*t*.03*(-1)**i+(n*math.sin(u)+y*math.cos(u))*.058 for t,u in zip(np.linspace(-1,1,9),np.linspace(-1.5,1.5,9)+i)],.007,.0035,.015,e=(.3,.3))
    m.T=None
    m.line([(0,1.43,.12),(.002,1.28,.17),(.004,1.12,.17),(.006,1.0,.16)],.007,.004,ridge=False)
    for g in(-1,1):m.line([(g*.055,1.33,.15),(g*.125,1.325,.13)],.012,.005);m.line([(g*.06,1.10,.15),(g*.15,1.105,.12)],.012,.005)
    # standing collar falling open, a strap over the left shoulder to the glasses on his back
    for q,rr in((0,.0),(1,.006)):c.sheet(np.array([[m.at('neck01',(math.sin(a)*(.064+rr+.010*t),1.470+.048*(1-t) if q else 1.462+.056*t,.006+math.cos(a)*(.066+rr+.010*t)+.010*(1-t))) for t in(0,.5,1)] for a in np.linspace(.35,5.93,41)]),.006,.003)
    S=m.trunk([[-.10,1.02,.14],[-.03,1.18,.16],[.06,1.33,.15],[.11,1.44,.08],[.115,1.475,.0],[.08,1.42,-.11],[.0,1.30,-.15],[-.07,1.18,-.14],[-.13,1.08,-.09]]);S=spline(S,6);S=np.array([c.skin([p])[0] for p in S]);c.tube(S,.010,.002,2,flat=.5)
    b=c.skin(m.trunk([[.03,1.36,-.16]]))[0]
    for g in(-1,1):c.tube([b+V(g*.022,.045,-.018),b+V(g*.022,-.035,-.020)],[.018,.022],.004,2)
    c.ell(b+V(0,.005,-.012),(.03,.012,.016),.003)
    # back seam and vent of the jacket
    m.line([(0,1.42,-.10),(0,1.2,-.12),(0,1.10,-.11)],.005,.003,ridge=False)
    hands(c,m,(7,1,2))
    # the book under his left hand, the cane through the crook of the arm
    w=J['wrist.L'];q=J['finger3-1.L'];c.frame((w+q)/2+V(.005,-.030,.018),rot(-32,4,6));c.ell((0,0,0),(.050,.010,.036),.002,box=.003);c.ell((0,0,.002),(.047,.0135,.036),.001,box=.002);c.frame()
    c.tube([V(.205,1.345,-.225),V(.175,1.200,.13),V(.135,1.060,.510)],[.0115,.0095,.0070],.002,3);c.ell((.206,1.348,-.231),(.017,.015,.022),.003)
    curls(c,m);H=lambda x,y,z:m.at('head',(x,y,z))
    c.tube([H(-.032,1.535,.136),H(-.014,1.542,.152),H(0,1.539,.155),H(.014,1.542,.152),H(.032,1.535,.136)],[.004,.0085,.0075,.0085,.004],.003,4)   # moustache
    for g in(-1,1):c.tube([H(g*.072,1.607,.060),H(g*.071,1.577,.066),H(g*.066,1.557,.072)],[.007,.008,.003],.004,3);c.tube([H(g*.012,1.614,.140),H(g*.028,1.619,.139),H(g*.046,1.610,.124)],[.004,.0065,.0035],.005,3)
    # the broken gun under the left foot, ring of the breech to the front, the torn muzzle tipped up behind
    x=.095;T=lambda t:V(x-.02*(t-.5),.048+.115*t,.185-.45*t);ax=nrm(T(1)-T(0))
    c.tube([T(0),T(.1),T(.45),T(.5),T(.95),T(1.02)],[.084,.092,.084,.072,.056,.060],.004,2)
    for t,r in((.02,.096),(.12,.097),(.46,.089),(.60,.074),(.93,.064)):c.tube([T(t)-ax*.007,T(t)+ax*.007],[r,r],.002,2)
    for i in range(9):a=i*.698;c.cut('ell',T(1.03)+V(math.sin(a)*.054,math.cos(a)*.054,-.004*(i%3)),(.018,.020,.022+.010*(i%2)),.002)
    c.cut('tube',[T(.93),T(1.1)],[.026,.030],.003)
    c.tube([T(-.02),T(-.07)],[.048,.026],.004,2);r=.036;o=T(-.175)+V(0,-.018,0);c.tube([o+V(0,math.cos(a)*r,math.sin(a)*r) for a in np.linspace(0,6.283,21)],.0115,.002,2)
    for g in(-1,1):c.tube([T(.47)+V(g*.05,0,0),T(.47)+V(g*.12,0,0)],[.022,.020],.003,2)
    c.tube([(-.10,.00,.20),(-.03,.006,-.03),(.02,.0,-.24)],[.05,.07,.045],.02,4,flat=.35,axis=UP)
    c.ell((0,-.028,0),(.25,.030,.26),.010);c.tube([(.02,.00,-.2),(.10,.005,0),(.12,.0,.18)],[.06,.075,.06],.03,4,flat=.45,axis=UP)
    c.floor(-.03);hc=m.at('head',(0,1.64,.09));return c.mesh(tris,.12,focus=(tuple(map(float,hc)),.17,1.9))
if __name__=='__main__':save('vg_gordon',gordon(*([.009,9000] if 'quick' in sys.argv else [])),sys.argv[1],.014)
