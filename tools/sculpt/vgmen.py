"""Lord Portal (Oscar Nemon, 1975), striding and looking up, bareheaded in the service dress of the Royal Air Force; Sir Bartle Frere (Thomas Brock, 1888) in the long mantle of the Star of India.
Poses and outlines from photographs by tommorris (Mapillary, CC BY-SA 4.0). Portal is modelled at 1/1.56 of the bronze, Frere at 1/1.85; Frere's face and front are not in any photograph used.
python3 vgmen.py <out folder> [name ...] [quick]"""
from dress import *
from vgtools import loft,fold,nrm
UP=V(0,1,0)
def ring_(c,p,d,r,t,n=2.,f=.9):
    d=nrm(d);x=nrm(np.cross(d,UP if abs(d[1])<.9 else V(0,0,1)));y=np.cross(d,x);c.tube([p+(x*math.cos(a)+y*math.sin(a)*f)*r for a in np.linspace(0,6.283,25)],t,.002,2)
def portal(cell=.0052,tris=13500):
    c=Clay((-.40,-.05,-.48),(.40,1.84,.58),cell,.03)
    P={'thigh.R':(-.03,-.91,.38),'shin.R':(-.02,-1,.20),'foot.R':(-.12,-.22,1),'thigh.L':(.03,-1,-.11),'shin.L':(.01,-.90,-.37),'foot.L':(.16,-.30,1),
       'root':(0,6,0),'spine':(17,6,0),'neck':(-3,0,0),'head':(-9,8,0),'arm.R':(-.24,-.93,-.28),'fore.R':(.02,-.98,-.06),'hand.R':(.0,-1,.05,-20),'arm.L':(.24,-.93,-.28),'fore.L':(-.02,-.98,-.06),'hand.L':(.0,-1,.05,20),'curl.L':(25,38,44,48,52),'curl.R':(25,38,44,48,52)}
    m=Man(c,P,sex='male',age='old',muscle='averagemuscle',more={'head-age-incr':.15,'cheek-volume-decr':.6});J=m.j
    dressed(m,coat=.018,sleeve=.032,breech=.022,boot=.030,shoe=.008,gap=None)
    f=min(J['foot.L'][1],J['foot.R'][1])
    for s in'LR':     # loose trousers breaking on the shoe
        h,k,a=J['upperleg01.'+s],J['lowerleg01.'+s],J['foot.'+s];c.tube([seg(h,k,.25),seg(h,k,.65),k,seg(k,a,.4),seg(k,a,.85),a+V(0,-.01,.0)],[.094,.086,.078,.073,.072,.074],.02,6)
        t=J['toe1-1.'+s]-a;t=V(t[0],0,t[2]);t=nrm(t);b=V(a[0],a[1]-.075,a[2]);p=lambda u,y:b+t*u+V(0,y,0)
        c.tube([p(-.03,.040),p(.06,.040),p(.135,.034),p(.190,.028)],[.040,.046,.045,.028],.012,5);c.tube([p(-.045,.008),p(.06,.006),p(.14,.006),p(.205,.008)],[.036,.042,.044,.026],.003,5,flat=.35,axis=UP)
    skirts(m,edge=.008,gap=.05,hem=.735,flare=.20,waist=1.04,nf=4,amp=.006,seed=2,out=.022,t=.009,split=False)
    loft(c,[(.76,0,.004,.190,.150,.172),(.90,0,.008,.184,.150,.166),(1.04,0,.014,.174,.146,.146),(1.14,0,.014,.182,.158,.150),(1.26,0,.010,.190,.164,.152),(1.37,0,-.002,.178,.138,.140),(1.45,0,-.010,.115,.080,.085)],k=.03)
    c.folds(sleeve_folds(m,'L',.005)+sleeve_folds(m,'R',.005)+[(J['lowerleg01.'+s]+V(0,.02,.03),.11,(1,.5,.2),.008) for s in'LR']+[(J['foot.'+s]+V(0,.09,.02),.09,(1,.35,.2),.010) for s in'LR']+[(seg(J['upperleg01.'+s],J['lowerleg01.'+s],.45),.12,(.4,-1,.3),.008) for s in'LR']+[(m.trunk([[g*.10,1.12,.10]])[0],.10,(g,.3,.2),.006) for g in(-1,1)],.020);c.crisp(1.3,.015,.006)
    for s,g in(('L',1),('R',-1)):
        h,k,a=J['upperleg01.'+s],J['lowerleg01.'+s],J['foot.'+s];d=nrm(a-k)
        for q0,q1,w in((.5,.98,.09),(.72,.40,.085)):A=seg(h,k,q0);b=seg(k,a,q1-.5) if q1>.5 else seg(h,k,q1);fold(c,[A+V(g*.05,0,.07),seg(A,b,.5)+V(-g*.01,0,.095),b+V(-g*.05,0,.06)],.006,.003,.024,e=(.3,.3))
        for i,f_ in enumerate((.72,.84,.95)):
            p=seg(k,a,f_);fold(c,[p+V(math.sin(x)*.07,.03*math.sin(x+i*2),math.cos(x)*.07) for x in np.linspace(-1.9,1.9,11)+.4*i],.010,.004,.018,e=(.3,.3))
        h,e,w=[J[n+s] for n in('upperarm01.','lowerarm01.','wrist.')];a_=nrm(w-h)
        for i,f_ in enumerate((.28,.45,.60,.74)):p=seg(h,w,f_);fold(c,[p+V(math.sin(x)*.066,.035*math.sin(x*1.2+i),math.cos(x)*.066) for x in np.linspace(-1.7,1.7,9)+i*1.1],.009,.004,.018,e=(.3,.3))
        b=nrm(w-e);c.tube([seg(e,w,.55),seg(e,w,.97)],[.060,.056],.004,2);[ring_(c,seg(e,w,f_),b,.058,.0038) for f_ in(.70,.76,.82)]
    # belt with its buckle, four pockets, lapels, wings and ribbons, tie
    W=[[.190*math.sin(a),1.045,.012+(.150 if math.cos(a)>0 else .138)*math.cos(a)] for a in np.linspace(0,6.283,37)];W=np.array([c.skin([p])[0] for p in m.trunk(W)]);c.tube(W,.012,.003,2,flat=2.1,axis=UP);b=c.skin(m.trunk([[0,1.045,.17]]))[0];c.ell(b,(.030,.026,.009),.002,box=.004)
    sk=lambda x,y,z=.17:c.skin(m.trunk([[x,y,z]]))[0]
    for g in(-1,1):
        for y,w,h in((1.30,.042,.046),(.90,.058,.066)):
            Q=np.array([[sk(g*(.095 if y>1 else .105)+w*u,y+h*v)+V(0,0,.004) for v in np.linspace(-1,1,5)] for u in np.linspace(-1,1,5)]);c.sheet(Q,.007,.002);Q=np.array([[sk(g*(.095 if y>1 else .105)+w*1.06*u,y+h*(.55+.5*v)-.006*(1-abs(u)))+V(0,0,.009) for v in np.linspace(-1,1,4)] for u in np.linspace(-1,1,5)]);c.sheet(Q,.006,.001);c.ell(sk(g*(.095 if y>1 else .105),y+h*.25)+V(0,0,.012),(.0085,)*3,.001)
        L=[(g*.018,1.465),(g*.098,1.440),(g*.112,1.375),(g*.030,1.215),(g*.006,1.215)];P3=np.array([sk(*p) for p in L]);e=lambda t:P3[1]*(1-2*t)+P3[2]*2*t if t<.5 else P3[2]*(2-2*t)+P3[3]*(2*t-1);i_=lambda t:P3[0]*(1-t)+P3[4]*t
        c.sheet(np.array([[i_(t)+V(0,0,.004),(i_(t)+e(t))*.5+V(0,0,.014),e(t)+V(0,0,.010)] for t in np.linspace(0,1,17)]),.006,.002)
        h=J['upperarm01.'+('L' if g>0 else 'R')];c.tube([m.trunk([[g*.085,1.475,-.01]])[0],h+V(-g*.01,.070,0)],.017,.003,3,flat=.45,axis=UP)
    for y in(1.17,1.10,.97,.86):c.ell(sk(.004,y)+V(0,0,.003),(.0125,.0125,.008),.001)
    c.tube([sk(-.004,1.20),sk(.0,1.0),sk(.004,.76)],.004,.002,3)
    for y,w in((1.392,.046),(1.372,.046),(1.352,.040)):c.tube([sk(.095-w,y)+V(0,0,.004),sk(.095+w,y)+V(0,0,.003)],.0085,.001,3,flat=.8,axis=UP)
    c.tube([sk(.05,1.418)+V(0,0,.004),sk(.095,1.412)+V(0,0,.006),sk(.142,1.420)+V(0,0,.0)],[.004,.009,.003],.002,4)
    for q,r0 in((0,0),(1,.008)):c.sheet(np.array([[m.at('neck01',(math.sin(a)*(.062+r0+.012*t),1.462+.034*(1-t) if q else 1.452+.044*t,.006+math.cos(a)*(.064+r0+.012*t)+.008*(1-t))) for t in(0,.5,1)] for a in np.linspace(.30,5.98,41)]),.006,.003)
    c.tube([m.at('neck01',(0,1.462,.078)),m.at('neck01',(0,1.440,.094)),sk(0,1.33)+V(0,0,-.004)],[.017,.020,.024],.004,3,flat=.5,axis=V(0,0,1))
    hands(c,m,(7,1,2));H=lambda x,y,z:m.at('head',(x,y,z));S=m.G['head']
    # thin hair brushed back from a high forehead, strong nose and chin
    g=np.random.default_rng(4);F=c.F.copy();n=0
    while n<190:
        u=g.normal(size=3);u/=np.linalg.norm(u);p=V(u[0]*.078,1.640+u[1]*.090,.045+u[2]*.097)
        if (p[2]>.05 and p[1]<1.700) or (p[2]>.02 and p[1]<1.630) or p[1]<1.555:continue
        n+=1;q=H(*p);w=S@V(np.sign(p[0])*.25,-.25 if p[2]<0 else .15,-1);w=w if p[2]>-.01 else S@V(0,-1,-.2);Q=[]
        for j in range(6):nr=c.grad(F,q,.004);q=q-nr*(c.at(F,q)-.001);Q.append(q+nr*.002*math.sin(j/5*3.14));w=w-nr*(w@nr);w/=np.linalg.norm(w)+1e-9;q=q+w*.010
        c.tube(Q,np.array([.5,1,1,.9,.7,.2])*.0062,.0035,3,gn=3,gd=.2,gp=n)
    c.tube([H(0,1.615,.146),H(0,1.595,.160),H(0,1.575,.172),H(0,1.561,.170)],[.005,.007,.0085,.0085],.006,3)
    for g_ in(-1,1):c.tube([H(g_*.012,1.623,.142),H(g_*.032,1.629,.140),H(g_*.050,1.617,.122)],[.005,.0078,.004],.005,3);c.tube([H(g_*.020,1.567,.140),H(g_*.034,1.547,.130),H(g_*.034,1.525,.124)],[.003,.005,.003],.006,3)
    c.ell(H(0,1.500,.128),(.020,.014,.014),.012)
    r=np.random.default_rng(1);ph=r.random((9,3))*6.28;fq=r.normal(size=(9,3))*70;c.bump(lambda x,y,z:.0003*sum(np.sin(x*f[0]+p[0]+np.sin(y*f[1]+p[1]))*np.sin(z*f[2]+p[2]) for f,p in zip(fq,ph)))   # the quick thumbed surface
    c.F=np.where(m.I[...,1]<f-.092,1e3,c.F).astype(np.float32);hc=m.at('head',(0,1.64,.09));return c.mesh(tris,.12,focus=(tuple(map(float,hc)),.17,1.9))
def frere(cell=.0056,tris=13500):
    c=Clay((-.46,-.09,-.52),(.46,1.84,.52),cell,.03)
    P={'thigh.R':(-.05,-1,.02),'shin.R':(-.02,-1,-.04),'foot.R':(-.30,-.3,1),'thigh.L':(.07,-1,.18),'shin.L':(.03,-1,-.10),'foot.L':(.28,-.3,1),
       'spine':(0,0,0),'neck':(0,-2,0),'head':(4,-3,0),'arm.L':(.28,-.94,.10),'fore.L':(.05,-.78,.62),'hand.L':(.05,-.5,.85,20),'arm.R':(-.36,-.92,-.02),'fore.R':(.30,-.60,.72),'hand.R':(.5,-.45,.7,-20),'curl.L':(15,25,35,42,48),'curl.R':(25,45,55,58,60)}
    m=Man(c,P,sex='male',age='old',muscle='averagemuscle',more={'head-age-incr':.7,'cheek-volume-decr':.3});J=m.j
    dressed(m,coat=.016,sleeve=.016,breech=.006,boot=.006,shoe=.010,gap=None);shoes(c,m)
    skirts(m,edge=.010,gap=.10,hem=.50,flare=.30,waist=1.03,nf=6,amp=.010,seed=3,out=.020,t=.008);c.folds(sleeve_folds(m,'L',.007)+sleeve_folds(m,'R',.007),.016)
    m.line([(0,1.44,.12),(0,1.2,.17),(0,1.02,.16)],.008,.004,ridge=False);buttons(m,[(.0,1.40-.05*i,.17) for i in range(8)],.0095,mir=False);collar(m,.045,.062,.10,2)
    for s in'LR':cuff(m,s,2)
    # the mantle: hung from both shoulders, drawn off the left arm, its train heaped on the bronze ground
    nu,nv=221,60;Q=np.zeros((nu,nv,3));ph=(.7,2.1,4.0)
    for i in range(nu):
        u=i/(nu-1)*2-1;op=.72 if u<0 else 1.02;a=(1 if u>=0 else -1)*(op+(math.pi-op)*(1-abs(u)));bk=max(0,-math.cos(a));n0=m.trunk([[math.sin(a)*.085,1.462+.014*bk,.004+math.cos(a)*.082]])[0];sh=m.trunk([[math.sin(a)*.222,1.412+.03*bk,-.008+math.cos(a)*(.160 if math.cos(a)<0 else .125)]])[0];lft=math.exp(-((a-1.25)/.45)**2)
        for j in range(nv):
            q=j/(nv-1)
            if q<.13:w=q/.13;w=w*w*(3-2*w)*.6+w*.4;p=n0*(1-w)+sh*w+V(0,.024*math.sin(w*3.14),0)
            else:
                w=(q-.13)/.87;y=sh[1]*(1-w)+(-.020+.0*bk)*w;fl=1+.10*w+.26*bk*w**.8+.30*w**5*(.5+.6*bk);o=V(math.sin(a),0,math.cos(a));k=.030*(.30+.9*w**.6)*(math.sin(8*a+ph[0]+.5*w)+.45*math.sin(17*a+ph[1]-.8*w)+.25*math.sin(29*a+ph[2]));p=V(sh[0]*fl,y,-.008+(sh[2]+.008)*fl)+o*k
                if w>.90:p=p+o*(w-.90)*(.9*(.4+bk)+.5*math.sin(5*a+1))
            Q[i,j]=p
    T=c.F.copy();R=Q.reshape(-1,3)
    for _ in range(3):d=c.at(T,R);n=c.grad(T,R,c.c*2);R=R+n*np.clip(.016-d,0,.05)[:,None]
    Q=R.reshape(Q.shape);Q[1:-1]=.15*Q[:-2]+.7*Q[1:-1]+.15*Q[2:];th=np.full((nu,nv),.011);th[[0,1,-2,-1]]=.017;c.sheet(Q,th,.006)
    # heaped folds of the train
    for i,(x,z,r,l) in enumerate(((.20,-.24,.050,.9),(-.18,-.26,.055,-.8),(.02,-.33,.055,.1),(.30,-.05,.050,1.5),(-.30,-.08,.050,-1.5),(.25,.20,.050,2.3),(.08,.30,.045,.2),(-.24,.22,.045,-2.3))):
        d=V(math.cos(l),0,math.sin(l));c.tube([V(x,-.03,z)-d*.13,V(x,.015,z)+V(0,.015*(i%2),0),V(x,-.03,z)+d*.14],[r*.5,r,r*.45],.02,5,flat=.7,axis=UP)
    # collar of the order with its jewel, tasselled cords
    A=[m.trunk([[.175*math.sin(a)*(1-.25*max(0,math.cos(a))),1.43-.16*max(0,math.cos(a))**1.5+.02*max(0,-math.cos(a)),.0+.13*math.cos(a)]])[0] for a in np.linspace(-1.75,1.75,19)];A=[c.skin([p])[0] for p in A];[c.ell(p,(.013,.013,.008),.002) for p in A];c.tube(A,.005,.002,3);p=A[9]+V(0,-.035,.0);p=c.skin([p])[0];c.ell(p,(.022,.026,.008),.002)
    for g in(-1,1):c.tube([c.skin(m.trunk([[g*.045,1.42,.14]]))[0],c.skin(m.trunk([[g*.05,1.2,.18]]))[0]+V(0,0,.008),c.skin(m.trunk([[g*.03,.95,.18]]))[0]+V(0,0,.012),V(g*.05,.72,.22)],.008,.002,6);c.tube([V(g*.05,.72,.22),V(g*.05,.63,.222)],[.012,.020],.003,2)
    p=c.skin(m.trunk([[.10,1.26,.17]]))[0]
    for i in range(8):a=i*.785;c.tube([p,p+V(math.cos(a),math.sin(a),0)*.040],[.010,.003],.002,2,flat=.5,axis=V(0,0,1))
    hands(c,m,(7,1,2));a=J['finger3-1.R'];c.tube([a+V(-.06,.02,-.03),a+V(.10,-.01,.05)],[.021,.021],.003,2)   # a rolled paper
    shell_head(m,n=150,L=.032,seed=8,line=.80);H=lambda x,y,z:m.at('head',(x,y,z))
    c.tube([H(-.044,1.515,.118),H(-.022,1.534,.143),H(0,1.539,.150),H(.022,1.534,.143),H(.044,1.515,.118)],[.004,.0105,.008,.0105,.004],.003,4)
    c.tube([(-.16,-.05,.12),(0,-.035,.02),(.14,-.045,-.10)],[.10,.16,.12],.05,4,flat=.30,axis=UP);c.ell((0,-.045,0),(.37,.034,.39),.012,box=.06)
    c.floor(-.075);hc=m.at('head',(0,1.64,.09));return c.mesh(tris,.12,focus=(tuple(map(float,hc)),.17,1.8))
if __name__=='__main__':
    A=sys.argv[2:];q='quick' in A;A=[a for a in A if a!='quick'] or ['portal','frere']
    for n in A:save('vg_'+n,globals()[n](*([.009,8000] if q else [])),sys.argv[1],.014)
