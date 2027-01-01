"""The two marble figures in the niches of the Temple Bar memorial (J. E. Boehm, 1880): the Queen in robes of state with sceptre and orb, the Prince of Wales as a field marshal in a cloak."""
from generals import *
from vicmem import gown,coif
def crown(c,x,y,z,r,h):
    R=lambda t,k=1.:(x+r*k*math.sin(t),z+r*k*math.cos(t));A=np.linspace(0,6.2832,33)
    for dy,k,q in((0,1.,.17),(.2,1.02,.11)):c.tube([(R(t,k)[0],y+dy*h,R(t,k)[1]) for t in A],q*r,.02*r,2)
    c.tube([(x,y-.02,z),(x,y+.30*h,z)],[.9*r,.9*r],.002)
    for i in range(8):
        a,b=R(i*.7854,1.03);a2,b2=R(i*.7854,1.14);c.tube([(a,y+.2*h,b),(a2,y+(.62 if i%2==0 else .46)*h,b2)],[.09*r,.17*r],.03*r,2)
    for i in range(4):a,b=R(i*1.5708,1.1);c.tube([(a,y+.5*h,b),(x+(a-x)*.95,y+.78*h,z+(b-z)*.95),(x+(a-x)*.45,y+.96*h,z+(b-z)*.45),(x,y+.92*h,z)],.10*r,.03*r,4)
    c.ell((x,y+.45*h,z),(.86*r,.40*h,.86*r),.03*r);c.ell((x,y+1.06*h,z),(.17*r,)*3,.02*r);c.tube([(x,y+1.1*h,z),(x,y+1.36*h,z)],.06*r,.01*r,2);c.tube([(x-.14*r,y+1.25*h,z),(x+.14*r,y+1.25*h,z)],.06*r,.01*r,2)
def queen(cell=.0058,tris=10000):
    c=Clay((-.50,-.03,-.50),(.50,1.96,.50),cell,.03)
    P={'arm.L':(.30,-.95,.10),'fore.L':(-.18,-.05,.98),'hand.L':(-.2,.12,.95,80),'arm.R':(-.34,-.93,.08),'fore.R':(-.05,-.30,.95),'hand.R':(.1,-.2,.95,-10),'curl.L':(10,28,34,38,40),'curl.R':(25,58,64,66,66),'thigh.L':(.04,-1,.10),'shin.L':(.02,-1,-.02),'neck':(0,0,0),'head':(6,-1,0)}
    m=Man(c,P,sex='female',age='young',muscle='averagemuscle',more={'head-fat-incr':.45,'torso-scale-horiz-incr':.25});J=m.j;H=lambda *p:m.at('head',p)
    c.F=np.minimum(m.pad({3:.010,2:.004,4:.014,5:.012,8:.01,9:.01},.014),m.body).astype(np.float32)
    gown(c,m,.03,1.06,.012,.19,(.004,.026),12,3,blouse=.15,top=1.36)
    c.folds(sleeve_folds(m,'L',.006)+sleeve_folds(m,'R',.006),.014)
    cloak(c,m,hem=.02,front=(.10,.10),open_=.95,wide=1.10,seed=6,nf=10,amp=.026)
    for s in'LR':cuff(m,s,2)
    W=m.trunk([[.150*math.sin(a),1.06,.020+.115*math.cos(a)] for a in np.linspace(0,6.283,25)]);m.line([(-.14,1.42,.10),(-.05,1.28,.17),(.05,1.16,.17),(.13,1.06,.13)],.026,.006)
    A=np.linspace(0,2*math.pi,61);RW=[(.066,.062,1.398,-.008),(.095,.082,1.388,.002),(.150,.110,1.362,.010),(.198,.140,1.305,.014),(.222,.162,1.225,.018),(.230,.172,1.198,.018)]
    c.sheet([[m.trunk([[rx*math.sin(a),y-(.05*max(0,math.cos(a))**3*(j>2)),z+rz*math.cos(a)]])[0] for j,(rx,rz,y,z) in enumerate(RW)] for a in A],.016,.010)
    for a in np.linspace(-1.35,1.35,13):q=m.trunk([[.165*math.sin(a),1.345-.085*max(0,math.cos(a))**2,.014+.150*math.cos(a)]])[0];c.ell(q,(.014,.014,.014),.003)
    hands(c,m,(7,1,2));coif(c,m,knot=(0,1.655,-.080),rk=.040)
    hc=H(0,1.768,.004);crown(c,hc[0],hc[1]-.004,hc[2],.064,.095)
    # veil from the crown down the back
    Q=[[H(g*.050,1.785,-.055),H(g*.076,1.72,-.075),H(g*.080,1.62,-.095),m.trunk([[g*.105,1.42,-.13]])[0],m.trunk([[g*.13,1.12,-.165]])[0]] for g in np.linspace(-1,1,7)]
    for i,q in enumerate(Q):
        b=1-abs(i-3)/3;q[0]=q[0]+V(0,.008*b,-.03*b);q[1]=q[1]+V(0,.01*b,-.055*b);q[2]=q[2]+V(0,0,-.05*b)
    c.sheet([[V(p)+V(0,0,.006*math.sin(i*2.4)*min(1,j/2)) for j,p in enumerate(spline(q,5))] for i,q in enumerate(Q)],.011,.006)
    a=J['finger3-1.R']*.75+J['wrist.R']*.25+V(0,-.015,.02);d=V(-.10,1,.10);d/=np.linalg.norm(d);c.tube([a-d*.34,a+d*.40],[.011,.011],.002,2)
    for t,r in((-.33,.018),(-.12,.016),(.10,.017),(.30,.018),(.40,.024)):c.ell(a+d*t,(r,r*.8,r),.003)
    c.ell(a+d*.45,(.022,.032,.022),.004);c.tube([a+d*.47,a+d*.54],.006,.002,2);c.tube([a+d*.51+V(-.022,0,0),a+d*.51+V(.022,0,0)],.006,.002,2)
    o=J['finger3-1.L']*.7+J['wrist.L']*.3+V(-.005,.058,.02);c.ell(o,(.056,.056,.056),.003);c.tube([o+V(.057*math.sin(t),0,.057*math.cos(t)) for t in np.linspace(0,6.283,21)],.007,.002,2);c.tube([o+V(0,.057*math.sin(t),.057*math.cos(t)) for t in np.linspace(0,3.1416,13)],.007,.002,2);c.tube([o+V(0,.05,0),o+V(0,.105,0)],.007,.002,2);c.tube([o+V(-.022,.085,0),o+V(.022,.085,0)],.006,.002,2)
    c.crisp(1.1,.013,.005);c.ell((0,.010,.0),(.40,.026,.37),.006,box=.008);c.floor(0);return c.mesh(tris,.12,focus=(tuple(map(float,H(0,1.68,.06))),.17,2.))
def prince(cell=.0055,tris=10000):
    c=Clay((-.50,-.03,-.50),(.50,1.90,.50),cell,.03)
    P={'thigh.R':(-.06,-1,.0),'shin.R':(-.03,-1,-.04),'foot.R':(-.35,-.3,1),'thigh.L':(.10,-1,.18),'shin.L':(.05,-1,-.08),'foot.L':(.45,-.3,1),'spine':(1,1,0),'neck':(0,0,0),'curl.L':(25,45,55,60,62),'curl.R':(25,50,58,62,64),'arm.R':(-.36,-.92,.10),'fore.R':(.10,-.35,.93),'hand.R':(.2,-.2,.9,0),'arm.L':(.40,-.90,-.10),'fore.L':(-.15,-.90,.42),'hand.L':(-.2,-.8,.5,0),'head':(-8,1,0)}
    m=Man(c,P,sex='male',age='young',muscle='averagemuscle',more={'head-fat-incr':.3,'torso-scale-horiz-incr':.25});J=m.j
    dressed(m,coat=.016,breech=.011,boot=.013,shoe=.010,gap=None);shoes(c,m);tunic(c,m,1.04,.60)
    c.folds(sleeve_folds(m,'L',.0055)+sleeve_folds(m,'R',.0055)+[(J['lowerleg01.'+s]+V(0,.0,.02),.10,(1,.4,.2),.004) for s in'LR']+[(J['foot.'+s]+V(0,.05,.03),.07,(1,.2,.2),.004) for s in'LR'],.014);c.crisp(1.2,.013,.005)
    m.line([(.13,1.43,.10),(.04,1.30,.17),(-.05,1.17,.17),(-.13,1.06,.12)],.032,.007);collar(m,.050,.068,.06,3);A=np.linspace(0,2*math.pi,41);c.tube([m.trunk([[.070*math.sin(a),1.452-.012*math.cos(a),.008+.072*math.cos(a)]])[0] for a in A],.016,.008,2)
    for s in'LR':epaulette(m,s,.056,20);cuff(m,s,2)
    f=lambda x,y,r:c.ell(c.skin(m.trunk([[x,y,.17]]))[0],(r,r,r*.5),.002);[[m.line([(x+r*.2*math.sin(a),y+r*.2*math.cos(a),.17),(x+r*math.sin(a),y+r*math.cos(a),.17)],.0075,.008,ridge=False) for a in np.arange(8)*.7854]+[f(x,y,r*.42)] for x,y,r in((.095,1.29,.034),(.082,1.205,.030))];[f(-.085-.024*i,1.335,.013) for i in range(3)]
    cloak(c,m,hem=.05,front=(.25,.25),open_=1.35,wide=1.12,seed=8,nf=9,amp=.026);A=np.linspace(.9,5.38,45);c.sheet([[m.trunk([[rx*math.sin(a),y,z+rz*math.cos(a)]])[0] for rx,rz,y,z in((.078,.074,1.475,.0),(.13,.10,1.45,.005),(.205,.14,1.385,.008),(.222,.160,1.335,.008))] for a in A],.018,.008);[buttons(m,[(g*(.040+.014*i/5),1.10+.055*i,.15) for i in range(6)],.010) for g in(-1,1)]
    a=J['finger3-1.R']*.8+J['wrist.R']*.2+V(0,-.012,.02);d=V(-.30,.55,.75);d/=np.linalg.norm(d);c.tube([a-d*.13,a+d*.27],[.019,.019],.003,2);[c.ell(a+d*t,(.024,.024,.024),.003) for t in(-.13,.27)]
    b=J['finger3-1.L']+V(.02,0,.0);c.wire([b+V(0,.06,.03),b+V(.0,-.30,-.02),V(b[0]+.01,.05,b[2]-.10)],[.021,.020,.019],3,8);c.tube([b+V(-.0,.10,.05),b+V(0,.055,.03)],[.012,.016],.002,2);c.tube([b+V(-.05,.06,.03),b+V(.05,.06,.03)],.008,.002,2)
    hands(c,m,(7,1,2));shell_head(m,n=130,L=.040,seed=9,front=False);beard(c,m,.048,150)
    c.ell((0,.010,.0),(.38,.026,.35),.006,box=.008);c.floor(0);return c.mesh(tris,.11,focus=(tuple(map(float,m.at('head',(0,1.67,.08)))),.17,2.))
if __name__=='__main__':
    for k in(sys.argv[2:] or('queen','prince')):save('tb'+k,globals()[k](),sys.argv[1],.016)
