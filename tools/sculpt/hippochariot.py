"""The charioteer on the crown of the London Hippodrome: a light two-wheeled car, its driver leaning back with the whip swung over his head and the reins
in his left hand. The pair of rearing horses in front are separate castings. Group axes: x to his left, y up from the plinth, z forward; the middle of the plinth
is the origin. python hippochariot.py <outdir>"""
import sys,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from dress import *
def V(*a):return np.array(a,float)
def ring(c,p,ax,r,w,k=.003,n=40):
    a=np.linspace(0,2*np.pi,n+1);u=np.cross(ax,(0,1,0));u/=np.linalg.norm(u);v=np.cross(ax,u);c.tube([p+r*(math.cos(t)*u+math.sin(t)*v) for t in a],w,k,1)
def strap(c,P,r=.011):c.tube(spline(np.array(P,float),8),r,.002,1)
def tunic(c,m,waist=1.03,hem=.60,nf=11,amp=.017,flare=.30,sway=(0,0,0),t=.008,seed=2,top=True):
    """short belted tunic: cloth over the chest, and a pleated skirt that hangs clear of the thighs"""
    if top:c.F=np.minimum(c.F,np.where((m.I[...,1]>m.trunk([[0,waist-.03,0]])[0][1])&np.isin(m.L,(2,3,4,5,8)),m.pad({2:.012,3:.016,4:.018,5:.014,8:.014},.02),1e3)).astype(np.float32)
    nu,nv=170,36;ph=np.random.default_rng(seed).random(4)*6.28;P=np.zeros((nu,nv,3))
    for i in range(nu):
        a=2*np.pi*i/(nu-1)
        for j in range(nv):
            q=j/(nv-1);R=1+flare*q**.8;s=abs(math.sin(nf*a*.5+ph[0]+.25*math.sin(2*a)))**.7-.5;k=amp*(.25+q**.7*.9)*2*s;x=math.sin(a)*(.160*R+k);z=.012+math.cos(a)*(.122*R+k);y=waist-(waist-hem)*q+.012*q*math.sin(3*a+ph[1]);yy=max(y,.95);P[i,j]=m.trunk([[x,yy,z]])[0]+V(0,y-yy,0)*m.s+V(*sway)*q**1.5
    Q=P.reshape(-1,3);d=c.at(m.body,Q);n=c.grad(m.body,Q,c.c*2);Q=Q+n*np.clip(.014-d,0,.10)[:,None];P=Q.reshape(P.shape);P[:,1:-1]=.25*P[:,:-2]+.5*P[:,1:-1]+.25*P[:,2:];T=np.full((nu,nv),t);T[:,-1]*=1.5;c.sheet(P,T,.003)
    a=np.linspace(0,2*np.pi,40);b=m.trunk([[math.sin(t_)*.166,waist+.005,.012+math.cos(t_)*.130] for t_ in a]);c.tube(b,.019,.003,1);c.cut('tube',b+V(0,-.026,0),.006,.004,1);c.cut('tube',b+V(0,.026,0),.006,.004,1)
def chest_folds(c,m,seed=1,n=9,top=1.40,low=1.06):
    g=np.random.default_rng(seed)
    for i in range(n):
        for z in(1,-1):
            u=(i+.5)/n*2-1;q=m.trunk([[u*.09+.06*u*abs(u),top,.10*z],[u*.13,(top+low)/2,.135*z+.0*u],[u*.125,low,.118*z]]);c.score(q,.022,.011+.004*g.random(),.008)
def car():
    c=Clay((-.78,-.005,-1.75),(.78,2.62,.62),.0078,.02);AX=V(0,.34,-.98)
    # wheels: felloe, tyre, eight turned spokes, nave
    for g in(-1,1):
        p=AX+V(g*.50,0,0);ring(c,p,V(1,0,0),.305,.030);ring(c,p,V(1,0,0),.332,.014)
        for s in(-.022,.022):ring(c,p+V(s,0,0),V(1,0,0),.275,.009)
        for k in range(8):
            a=k*math.pi/4+.2;e=V(0,math.cos(a),math.sin(a));c.tube([p+e*.05,p+e*.12,p+e*.19,p+e*.29],[.022,.014,.021,.013],.003,4)
        c.ell(p,(.075,.055,.055),.004);c.ell(p+V(g*.07,0,0),(.022,.032,.032),.004)
    c.tube([AX+V(-.5,0,0),AX+V(.5,0,0)],.030,.003,1)
    # floor and body: a curved breastwork, high in front, sweeping down to the tail
    c.ell((0,.415,-.99),(.37,.026,.40),.003,box=.01)
    nu,nv=121,24;P=np.zeros((nu,nv,3));X=lambda u:V(.385*math.sin(u),0,-.86+.34*math.cos(u)) if abs(u)<=np.pi/2 else V(.385*np.sign(u),0,-.86-(abs(u)-np.pi/2)*.36);top=lambda u:.43+.60*(1-.70*ss(abs(u),.7,2.55))+.03*math.exp(-((abs(u)-2.6)/.2)**2)
    for i in range(nu):
        u=-2.75+5.5*i/(nu-1);p=X(u);o=V(math.sin(u),0,max(0,math.cos(u)))
        for j in range(nv):q=j/(nv-1);P[i,j]=p+V(0,.42+(top(u)-.42)*q,0)+o*(.045*math.sin(q*math.pi*.9)+.03*q*q)
    c.sheet(P,.013,.002);rim=P[:,-1];c.tube(rim[::4],.021,.003,2);c.tube(P[::4,2],.017,.003,2)
    for s,w in((.16,.007),(.84,.007)):
        k=int(s*(nv-1));n=np.array([[math.sin(-2.75+5.5*i/(nu-1)),0,max(0,math.cos(-2.75+5.5*i/(nu-1)))] for i in range(nu)]);c.tube((P[:,k]+n*.014)[::3],w,.002,2)
    for g in(-1,1):   # a volute closes each side
        e=rim[0 if g<0 else -1];T=np.linspace(0,4.6*math.pi/2,26);c.tube([e+V(0,-.07+.07*(1-t/9)*math.cos(t),-.0-.07*(1-t/9)*math.sin(t)) for t in T],.017,.002,2)
    # fan of leaves on the breastwork, masks at the sides
    for k in range(-4,5):
        a=k*.33;u=a*.50;b=lambda r,dd=0.:(lambda uu,y:V((.385+dd)*math.sin(uu),y,-.86+(.34+dd)*math.cos(uu)))(a*.55*r,.56+.30*r*math.cos(a*.8));c.tube([b(.06,.045),b(.4,.072),b(.75,.085),b(1.,.066)],[.012,.026,.030,.006],.003,4);c.cut('tube',[b(.2,.085),b(.6,.112),b(.95,.10)],[.003,.006,.002],.003,4)
    c.ell((0,.555,-.475),(.050,.050,.028),.004)
    for g in(-1,1):
        q=V(g*.425,.62,-1.02);ring(c,q,V(1,0,0),.085,.014)
        for k in range(6):a=k*math.pi/3;c.ell(q+V(g*.006,math.cos(a)*.040,math.sin(a)*.040),(.016,.022,.022),.003)
        c.ell(q+V(g*.012,0,0),(.016,.015,.015),.003)
    # pole up to the yoke
    c.tube(spline(np.array([[0,.40,-.60],[0,.42,-.20],[0,.60,.20],[0,.90,.50]]),8),.028,.004,1)
    return c,P,rim
def ss(x,a,b):t=np.clip((x-a)/(b-a),0,1);return t*t*(3-2*t)
def group():
    c,body,rim=car()
    P={'root':(0,-7,0),'thigh.R':(-.16,-1,-.16),'shin.R':(-.06,-1,-.42),'foot.R':(-.30,-.12,1),'thigh.L':(.14,-1,.46),'shin.L':(.06,-1,-.22),'foot.L':(.24,-.12,1),'spine':(10,-3,4),'neck':(0,6,0),'head':(4,9,0),
       'arm.R':(-.78,.62,-.16),'fore.R':(.26,.92,-.40),'hand.R':(.45,.85,-.3,20),'arm.L':(.42,-.42,.80),'fore.L':(-.18,.22,.96),'hand.L':(-.05,.12,1,-10),'curl.L':(60,78,78,74,70),'curl.R':(50,80,80,78,72)}
    m=Man(c,P,scale=.93,at=(0,.44,-1.02),age='young',muscle='maxmuscle');J=m.j;c.F=np.minimum(c.F,m.body)
    print({k:J[k].round(2) for k in('wrist.L','wrist.R','foot.L','foot.R','upperarm01.L','head')})
    tunic(c,m,hem=.64,sway=(0,.02,-.10),flare=.34);chest_folds(c,m)
    # bare limbs: sandal straps; a fillet round short locks
    for g in'LR':
        k=J['lowerleg01.'+g];a=J['foot.'+g]
        for i in range(4):ring(c,k*(1-(.35+.17*i))+a*(.35+.17*i)+V(0,0,-.012),(a-k)/np.linalg.norm(a-k),[.060,.054,.046,.042][i]*.93,.0075)
    g=np.random.default_rng(3);hd=m.at('head',(0,1.655,-.012));top=m.at('head',(0,1.80,-.02));fr=m.at('head',(0,1.655,.12));up=(top-hd)/np.linalg.norm(top-hd);f=fr-hd;f-=up*(f@up);f/=np.linalg.norm(f);x=np.cross(up,f)
    for i in range(190):
        z=g.uniform(-.55,1);a=g.uniform(0,6.283);r=math.sqrt(max(0,1-z*z));d=x*math.sin(a)*r+f*math.cos(a)*r+up*z;cf=d@f
        if cf>.30 and z<.42 or cf>-.15 and z<-.1:continue
        o=hd+up*.004+x*(d@x)*.076+f*(d@f)*.094+up*z*.094;w=-f*.8+up*-.35+x*g.uniform(-.5,.5);w-=d*(w@d);w/=np.linalg.norm(w)+1e-6;s=np.cross(d,w);L=g.uniform(.030,.050);c.tube([o+w*L*t+d*(.006+.012*math.sin(t*3.1))+s*.010*math.sin(t*4+i) for t in np.linspace(0,1,5)],[.006,.0105,.010,.007,.002],.002,3)
    a=np.linspace(0,2*np.pi,30);c.tube([hd+up*.050+x*math.sin(t)*.079+f*(math.cos(t)*.097) for t in a],.009,.002,1)
    # a cloak pinned at the neck streams out behind him
    nu,nv=61,60;S=np.zeros((nu,nv,3));nk=m.trunk([[0,1.46,-.02]])[0]
    for i in range(nu):
        u=i/(nu-1)*2-1;s0=m.trunk([[u*.17,1.445-.03*u*u,-.085+.05*u*u]])[0]
        for j in range(nv):
            q=j/(nv-1);k=.006+.040*q**.8;S[i,j]=s0+V(u*.13*q+.02*q*math.sin(4*q*3.14),-.58*q+.10*math.sin(q*4.2),-.10*q-.34*q**1.2)+V(.25*k*math.cos(u*9+2*q),.3*k*math.sin(u*9+2.5*q),k*(math.sin(u*9+2.5*q)+.4*math.sin(u*17-3*q)))
    c.sheet(S,.009,.004)
    for g_ in(-1,1):q=m.trunk([[g_*.175,1.415,-.03],[g_*.13,1.445,.055],[g_*.05,1.415,.108],[0,1.395,.118]]);c.tube(spline(q,6),[.030]*19 if len(spline(q,6))==19 else .028,.006,1);c.score(q+V(0,.012,.012),.012,.008,.003)
    c.ell(m.trunk([[0,1.392,.128]])[0],(.026,.026,.013),.003)
    # whip: a stock and a long lash thrown forward in a loop
    hR=J['wrist.R']+unit(J['wrist.R']-J['lowerarm01.R'])*.085
    d=unit(V(.18,.62,-.76));A=hR-d*.10;B=hR+d*.46;c.tube([A,hR,B],[.016,.014,.010],.002,3)
    c.tube(spline(np.array([B,B+V(.03,.10,-.05),B+V(.10,.19,.10),B+V(.16,.17,.32),B+V(.18,.05,.48),B+V(.16,-.04,.44),B+V(.14,.0,.34)]),8),[*np.linspace(.0115,.0095,49)],.002,1)
    # reins from the left fist, over the breastwork, towards the bits
    hL=J['wrist.L']+unit(J['wrist.L']-J['lowerarm01.L'])*.075
    for g_ in(-1,1):
        for e in(.0,.02):strap(c,[hL+V(g_*.012,e,0),hL+V(g_*.07,-.035+e,.20),V(g_*(.17+2*e),1.56+e,.05),V(g_*(.25+2*e),1.60+e,.50)],.0085)
    strap(c,[hL+V(0,-.02,-.02),hL+V(.02,-.12,-.03),hL+V(.0,-.22,.02)],.010)
    c.crisp(.8,.014,.005);c.floor(0.);h=m.at('head',(0,1.68,.06));return c,h
def unit(a):return a/np.linalg.norm(a)
if __name__=='__main__':
    import time;T0=time.time();c,h=group();m=c.mesh(18000,.3,focus=[(tuple(map(float,h)),.15,1.6)]);save('hippochariot',m,sys.argv[1] if len(sys.argv)>1 else '../../mesh',.02);print(len(m['f']),time.time()-T0)
