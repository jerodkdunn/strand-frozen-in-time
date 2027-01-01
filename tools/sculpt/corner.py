"""Smaller bronzes of Hyde Park Corner, from general knowledge: the Duke of Wellington on Copenhagen (Boehm), his four soldiers, and the David of the Machine Gun Corps (Derwent Wood).
python corner.py <outdir> name..."""
from gunners import *
from george import REST
from horse import *
def duke(cell=.0072,tris=22000):
    c=Clay((-.62,-.05,-1.38),(.62,3.02,1.42),cell,.05);horse(c,REST,mane='short' if 0 else 'long');bridle(c);H=c.copy();sc=1.10
    P={'thigh.L':(.74,-.62,.55),'shin.L':(.05,-1,-.14),'foot.L':(.15,-.35,.95),'thigh.R':(-.74,-.62,.55),'shin.R':(-.05,-1,-.14),'foot.R':(-.15,-.35,.95),'spine':(0,0,0),'neck':(0,0,0),'head':(-6,-2,0),'arm.L':(.34,-.92,.14),'fore.L':(-.50,-.10,.86),'hand.L':(-.6,-.1,.8,0),'arm.R':(-.38,-.90,.10),'fore.R':(.10,-.40,.92),'hand.R':(.1,-.3,.95,0),'curl.L':(40,65,70,70,70),'curl.R':(40,65,70,70,70)}
    sh=dict(sex='male',age='young',muscle='averagemuscle',more={'head-age-incr':.5});m=Man(c,P,scale=sc,at=(0,1.0,-.02),**sh);dy=1.80-(m.at('root',(0,.86,-.03))[1]);m=Man(c,P,scale=sc,at=(0,1.0+dy,-.02),**sh);J=m.j
    dressed(m,coat=.018,sleeve=.018,breech=.012,boot=.012,shoe=.012,gap=None);heavy(c,m,.026);c.folds(sleeve_folds(m,'L',.009)+sleeve_folds(m,'R',.009)+[(J['upperleg01.'+s]*.4+J['lowerleg01.'+s]*.6,.13,(1,.3,.3),.006) for s in'LR'],.018);c.crisp(1.1,.015,.006)
    for s in'LR':
        k=J['lowerleg01.'+s];a=J['foot.'+s];d=a-k;n=d/np.linalg.norm(d);c.tube([k+d*.10,k+d*.3,k+d*.65,k+d*.95],[.078,.074,.064,.056],.010,4);ring(c,k+d*.09,n,.080,.007,.003);cuff(m,s,2);t=J['toe1-1.'+s]-a;t/=np.linalg.norm(t);c.tube([a-t*.04,a+t*.05,a+t*.13,a+t*.21],[.052,.052,.046,.028],.02,5)
        g=1 if s=='L' else -1;o=a+t*.09;c.tube([o+V(0,-.052,0)+V(g*.05*math.cos(b),.0,0) for b in(0,3.14)],.012,.003,1);c.tube([o+V(g*.055,-.05,0),o+V(g*.06,.06,0),o+V(0,.11,0),o+V(-g*.06,.06,0),o+V(-g*.055,-.05,0)],.007,.002,4);c.wire([o+V(0,.11,0),k+V(g*.06,.05,-.06),V(g*.27,1.72,.0)],.010,6,5,flat=1.6);c.tube([a-t*.07,a-t*.12],.006,.002,2)
    # frock coat with skirts parted over the saddle, sash, buttons, star
    P_=pleats([V(g_*.0,0,0) if 0 else m.trunk([[.19*math.sin(a),1.02,.01-.15*math.cos(a)]])[0] for a in np.linspace(-2.1,2.1,11)],[V(.42*math.sin(a),1.46+.10*abs(math.sin(a)),-.10-.42*math.cos(a)) for a in np.linspace(-2.1,2.1,11)],7,.022,24,100,start=.2,out=lambda u:V(math.sin(-2.1+4.2*u),0,-math.cos(-2.1+4.2*u)));lay(c,P_,.010,.012)
    c.tube(m.trunk([[.165*math.sin(a),1.04,.018+.130*math.cos(a)] for a in np.linspace(0,6.283,25)]),.026,.004,2,flat=.5,axis=(0,0,1));buttons(m,[(.0,1.40-.055*i,.16) for i in range(6)],.010,False);collar(m,.055,.064,.10,3);[c.ell(c.skin(m.trunk([[.085,1.30,.15]]))[0],(.022,.022,.008),.002)]
    for s in'LR':epaulette(m,s,.052,16)
    c.F=np.minimum(c.F,H);hands(c,m,(7,1,2));gaunt(c,m);shell_head(m,n=90,L=.045,seed=12,front=False);cocked(c,m)
    hL=J['wrist.L']+(J['finger3-1.L']-J['wrist.L'])*.9;hR=J['wrist.R']+(J['finger3-1.R']-J['wrist.R'])*.9;d=V(.45,.25,.85);d/=np.linalg.norm(d);c.tube([hR-d*.11,hR+d*.05],.026,.002,2);c.tube([hR+d*.05,hR+d*.20],.021,.002,2);ring(c,hR+d*.05,d,.026,.004,.001);ring(c,hR+d*.20,d,.021,.004,.001)
    for s in(-1,1):c.wire([(s*.070,1.835,1.145),(s*.15,1.82,1.03),(s*.235,1.90,.80),(s*.16,2.04,.52),hL+V(s*.012,-.02,0)],.010,6,5)
    h=V(.30,1.62,-.05);c.tube([h,h+V(.06,-.40,-.32),h+V(.07,-.62,-.62)],[.020,.018,.013],.003,4);c.tube([h+V(-.01,.03,.02),h+V(-.02,.15,.09)],[.016,.016],.003,3)
    c.ell((0,-.03,-.03),(.42,.05,1.12),.008,box=.02);c.floor(-.04);hc=m.at('head',(0,1.68,.08));return c.mesh(tris,.22,focus=[(tuple(map(float,hc)),.20,2.0),((0,2.12,1.12),.28,1.35)])
def cocked(c,m):
    """bicorne worn fore and aft"""
    H=lambda *p:m.at('head',p);s=m.s;c.ell(H(0,1.745,.045),(.080*s,.055*s,.105*s),.01)
    for g in(-1,1):
        P=np.array([[H(g*(.022+.072*(1-v)**1.2*math.cos(u*1.45)+.006),1.695+(.045+.165*math.cos(u*1.42)**.8)*v+.020*u*u*(1-v),.045+.265*u*(1-.06*v)) for v in np.linspace(0,1,9)] for u in np.linspace(-1,1,25)]);c.sheet(P,.010*s,.004)
        c.tube(P[:,-1],.006*s,.002,1)
    c.tube([H(-.05,1.76,.10),H(-.055,1.83,.075)],.012*s,.002,2,flat=.4)
def soldier(k):
    c=Clay((-.50,-.10,-.30),(.50,2.06,.42),.0064,.03);P={'thigh.L':(.12,-1,.05),'shin.L':(.06,-1,-.05),'thigh.R':(-.12,-1,.02),'shin.R':(-.06,-1,-.05),'foot.L':(.4,-.28,1),'foot.R':(-.4,-.28,1),'spine':(0,1,0),'neck':(0,0,0),'head':(0,-2,0),'arm.L':(.24,-.96,.08),'fore.L':(.02,-.90,.40),'hand.L':(0,-1,.2,0),'arm.R':(-.24,-.94,.18),'fore.R':(.30,-.10,.95),'hand.R':(.3,.0,.95,0),'curl.R':(40,65,70,70,70),'curl.L':(25,40,45,50,50)}
    m=Man(c,P,sex='male',age='young',muscle='averagemuscle');J=m.j;dressed(m,coat=.018,sleeve=.018,breech=.020,boot=.012,shoe=.010,gap=None);heavy(c,m,.024);boots(c,m,puttee=False)
    if k=='sol_grenadier':hull(c,m,hem=.42,ease=.026,flare=.09,nf=6,amp=.014,op=(.02,.01,.06),t=.012,seed=2)
    else:trousers(c,m,.018,.06 if k=='sol_highlander' else .95,.005);hull(c,m,hem=.80 if k!='sol_highlander' else .93,ease=.022,flare=.05,nf=5,amp=.008,op=(.02,.01,.05),t=.011,seed=3)
    if k=='sol_highlander':
        A=np.linspace(0,6.283,241);pr=np.linspace(0,1,16);c.sheet(np.array([[V((.185+.075*q+.012*q*math.sin(26*a))*math.sin(a),1.02-.50*q,.015+(.150+.075*q+.012*q*math.sin(26*a))*math.cos(a)) for q in pr] for a in A]),.009,.004);c.ell((0,.80,.262),(.055,.09,.022),.006);[c.tube([(x,.76,.285),(x*1.1,.62,.29)],[.012,.005],.003,2) for x in(-.03,0,.03)]
        for q in'LR':a=J['foot.'+q];l=J['lowerleg01.'+q];ring(c,a+(l-a)*.80,(l-a)/np.linalg.norm(l-a),.064,.010,.003)
    c.folds(sleeve_folds(m,'L',.009)+sleeve_folds(m,'R',.009)+[(m.trunk([[g*.12,1.12,.09]])[0],.09,(g,-.6,.2),.007) for g in(-1,1)],.017)
    c.tube([m.trunk([[.182*math.sin(a),1.045,.018+.145*math.cos(a)]])[0] for a in np.linspace(0,6.283,29)],.024,.004,2,flat=.4,axis=(0,0,1));collar(m,.05,.066,.06,3);buttons(m,[(.0,1.40-.05*i,.17) for i in range(7)],.009,False)
    for g in(-1,1):c.sheet(lay_line(c,m,[(g*.12,1.45,.02),(g*.10,1.38,.14),(g*-.02,1.22,.17),(g*-.15,1.02,.09)],.022),.007,.002)
    for q,g in(('L',1),('R',-1)):c.ell(m.trunk([[g*.175,1.435,.0]])[0],(.060,.018,.050),.004,(0,0,-g*14),box=.01);cuff(m,q,2)
    box(c,m.trunk([[0,1.10,-.17]])[0],(.095,.060,.040),r=.012);box(c,m.trunk([[0,1.32,-.19]])[0],(.150,.150,.050),r=.02);c.tube([m.trunk([[-.13,1.495,-.19]])[0],m.trunk([[.13,1.495,-.19]])[0]],.050,.004,2)
    c.crisp(1.1,.013,.005);hands(c,m,(1,2,7));gaunt(c,m,k!='sol_fusilier');H=lambda *p:m.at('head',p)
    if k in('sol_grenadier','sol_fusilier'):
        h=.20 if k=='sol_grenadier' else .13;g=np.random.default_rng(3);c.tube([H(0,1.71,.045),H(0,1.71+h*.6,.045),H(0,1.71+h,.035)],[.098,.118,.085],.02,5)
        for i in range(420):a=g.uniform(0,6.283);y=g.uniform(0,1);r=np.interp(y,[0,.6,1],[.100,.120,.075]);p=H(r*math.sin(a),1.70+y*(h+.05),.045+r*1.02*math.cos(a));c.tube([p+V(0,.018,0),p+V(math.sin(a)*.008,-.006,math.cos(a)*.008),p+V(math.sin(a)*.004,-.030,math.cos(a)*.004)],[.004,.009,.003],.004,2)
        strap(c,m)
    elif k=='sol_highlander':
        c.tube([H(.088*math.sin(a),1.705,.045+.100*math.cos(a)) for a in np.linspace(0,6.283,25)],.022,.004,1,flat=1.);g=np.random.default_rng(5);c.tube([H(0,1.72,.045),H(0,1.85,.045),H(.02,1.93,.045)],[.092,.112,.075],.02,4)
        for i in range(300):a=g.uniform(0,6.283);y=g.uniform(.1,1);r=np.interp(y,[0,.5,1],[.095,.118,.07]);p=H(r*math.sin(a)+.02*y,1.72+y*.24,.045+r*math.cos(a));t=g.normal(size=3)*.012;c.tube([p-t,p+t+V(0,.006,0),p+t*2.2+V(0,-.012,0)],[.006,.011,.003],.004,3)
    else:   # dragoon's helmet with its crest and hanging tail
        c.ell(H(0,1.735,.045),(.092,.085,.112),.004);c.sheet(np.array([[H((.088+.012*v)*math.sin(a),1.700-.022*v,.045+(.108+.045*v)*math.cos(a)) for v in np.linspace(0,1,5)] for a in np.linspace(-1.1,1.1,17)]),.008,.003);c.tube([H(0,1.80,.14),H(0,1.875,.09),H(0,1.875,-.0),H(0,1.80,-.075)],[.014,.030,.034,.024],.006,5,flat=.6,axis=(1,0,0));c.tube([H(0,1.84,-.05),H(0,1.76,-.12),H(0,1.62,-.13),H(0,1.52,-.115)],[.03,.036,.034,.012],.008,5,gn=7,gd=.3);strap(c,m)
    hR=J['wrist.R']+(J['finger3-1.R']-J['wrist.R'])*.9;x,z=hR[0],hR[2]
    if k=='sol_dragoon':c.tube([(x,hR[1]+.02,z),(x-.02,.05,z+.05)],[.020,.012],.003,2,flat=.6);c.tube([(x,hR[1]+.0,z),(x,hR[1]+.13,z-.01)],.016,.003,2);c.tube([(x,hR[1]+.13,z),(x-.0,hR[1]+.10,z+.07),(x,hR[1]+.02,z+.05)],.007,.002,4)
    else:    # musket ordered, bayonet fixed
        c.tube([(x,.02,z+.02),(x,.22,z+.02),(x,.36,z+.02)],[.034,.028,.020],.004,3,flat=.5,axis=(1,0,0));c.tube([(x,.34,z+.02),(x,1.18,z+.02)],.0165,.003,2);c.tube([(x,.50,z+.034),(x,1.46,z+.034)],.0105,.002,2);c.tube([(x+.012,1.44,z+.034),(x+.012,1.84,z+.034)],[.009,.004],.002,2);[ring(c,V(x,y,z+.026),V(0,1,0),.017,.004,.001) for y in(.62,.86,1.10)];c.ell((x+.018,.40,z+.02),(.010,.045,.020),.003)
    c.ell((0,-.045,.085),(.36,.045,.31),.004,box=.01);hc=m.at('head',(0,1.62,.09));return c.mesh(9000,.14,focus=[(tuple(hc),.16,1.6)])
def lay_line(c,m,P,w):
    Q=spline(c.skin([m.trunk([p])[0] for p in P]),6);Q=c.skin(Q);N=c.grad(c.F,Q,c.c*2);N/=np.linalg.norm(N,axis=1,keepdims=True)+1e-9;T=np.gradient(Q,axis=0);B=np.cross(T,N);B/=np.linalg.norm(B,axis=1,keepdims=True)+1e-9;return np.stack([Q+N*.004+B*w*u for u in(-1,-.5,0,.5,1)],1)
def david():
    c=Clay((-.64,-.10,-.34),(.60,1.90,.56),.0056,.02);P={'root':(0,0,-3),'thigh.R':(-.05,-1,.02),'shin.R':(-.02,-1,-.05),'foot.R':(-.35,-.28,1),'thigh.L':(.26,-1,.16),'shin.L':(.06,-1,-.22),'foot.L':(.55,-.30,1),'spine':(-3,1,5),'neck':(6,-2,-2),'head':(14,-6,-3),'arm.L':(.62,-.76,-.20),'fore.L':(-.62,-.52,.50),'hand.L':(-.5,-.4,-.3,40),'arm.R':(-.42,-.88,.14),'fore.R':(-.16,-.52,.80),'hand.R':(0,-.5,.8,0),'curl.L':(20,35,40,40,40),'curl.R':(45,75,80,80,80)}
    m=Man(c,P,sex='male',age='young',muscle='maxmuscle');J=m.j;c.F=np.minimum(c.F,m.body).astype(np.float32);c.crisp(1.5,.012,.008);shell_head(m,1.2,9,190,L=.055)
    hR=J['wrist.R']+(J['finger3-1.R']-J['wrist.R'])*.85;t=V(-.30,-.01,hR[2]+.02);d=(t-hR);L=np.linalg.norm(d);d/=L;x=V(1,0,0)-d*d[0];x/=np.linalg.norm(x);n=np.cross(d,x)
    c.tube([hR-d*.10,hR+d*.12],[.021,.019],.002,3);c.ell(hR-d*.125,(.034,.034,.034),.003);c.tube([hR+d*.13-x*.14,hR+d*.125,hR+d*.13+x*.14],[.014,.020,.014],.004,4);B=[hR+d*.13,hR+d*(L*.55),hR+d*(L*.90),t];W=[.044,.040,.034,.006];S=np.array([[p+x*w*u+n*.010*(1-abs(u)) for u in np.linspace(-1,1,7)] for p,w in zip(spline(np.array(B),6),np.interp(np.linspace(0,1,len(spline(np.array(B),6))),[0,.5,.85,1],W))]);c.sheet(S,.010,.002)
    c.tube([J['foot.R']+V(-.02,.02,-.10),J['foot.R']+V(-.04,.30,-.10),J['foot.R']+V(-.02,.52,-.07)],[.085,.065,.045],.03,5);c.ell((0,-.045,.06),(.40,.05,.29),.006,box=.02);c.floor(-.09);hc=m.at('head',(0,1.62,.09));return c.mesh(16000,.16,focus=[(tuple(hc),.15,1.7)])
if __name__=='__main__':
    for k in sys.argv[2:]:save(k,duke() if k=='duke' else david() if k=='david' else soldier(k),sys.argv[1],.018)
