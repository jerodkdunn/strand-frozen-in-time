"""The bronze lion at Cromwell's feet. Placed by points seen in four photographs: he lies along the edge of the deck with his weight on one hip, forelegs out, the great maned head turned over his shoulder to the west.
x south, y up from the deck, z west; origin under the middle of the plinth."""
from clay import *
from lionhorse import strand,V,rot,spline,math,np
from scipy.ndimage import gaussian_filter as gf
D0=2.60
w=lambda x,y,z:V(x+.12*min(1,max(0,(-.6-x)/.8))*min(1,max(0,(x+1.9)/.35)),y-D0,z)
PHI=math.radians(24);E0=w(.407,3.69,2.195);HR=np.stack([V(math.cos(PHI),0,-math.sin(PHI)),V(0,1,0),V(math.sin(PHI),0,math.cos(PHI))],1)
HR=HR@np.array([[1,0,0],[0,math.cos(.05),-math.sin(.05)],[0,math.sin(.05),math.cos(.05)]])
hp=lambda *p:E0+HR@V(*p)
def lion(cell=.010):
    c=Clay((-2.12,-.02,.50),(1.62,1.62,2.52),cell,.03);T=c.tube;E=c.ell;P=lambda a:[w(*p) for p in a]
    # ---- trunk, loins narrow, ribs deep, rolled over on the right hip
    T(P([(-1.30,2.76,2.02),(-1.10,2.84,1.97),(-.80,2.90,1.93),(-.45,2.94,1.91),(-.05,3.00,1.88),(.27,3.02,1.84)]),[.15,.225,.250,.290,.345,.30],.08,8)
    E(w(-1.02,3.00,1.70),(.29,.190,.13),.085,(6,0,-6));E(w(-1.24,2.84,1.84),(.20,.165,.20),.09);E(w(-.86,3.13,1.69),(.15,.095,.105),.04)                      # left hip riding high
    E(w(-1.10,2.79,2.10),(.32,.185,.165),.05,(0,-4,0));T(P([(-1.42,2.70,2.14),(-1.10,2.69,2.20),(-.78,2.675,2.20)]),[.085,.095,.080],.05,6)       # right thigh folded flat, the knee forward
    E(w(-.745,2.672,2.185),(.105,.075,.085),.04);T(P([(-1.44,2.655,2.20),(-1.10,2.65,2.29),(-.85,2.645,2.30)]),[.045,.048,.040],.03,5)
    T(P([(-1.42,2.70,2.14),(-1.24,2.90,2.12),(-1.00,3.075,2.05),(-.70,3.185,1.97),(-.35,3.27,1.92)]),[.045,.036,.028,.022,.02],.075,8)            # the spine stands out
    T(P([(-1.32,2.86,1.98),(-1.05,3.06,1.86),(-.86,3.16,1.80)]),[.02,.03,.02],.05)
    T(P([(-.96,2.98,2.17),(-.78,2.89,2.17),(-.64,2.76,2.13)]),[.02,.030,.018],.09)
    T(P([(-.40,3.24,2.04),(-.16,3.16,2.12),(.0,3.05,2.18)]),[.03,.05,.03],.07)
    g_=np.random.default_rng(5)
    for i in range(44):x=-.58+.80*i/43+.02*g_.normal();p=w(x,2.722+.02*g_.random(),2.085+.03*g_.random());d=V(-.03-.03*g_.random(),-.036,.012*g_.normal());strand(c,[p,p+d*.5,p+d,p+d*1.3+V(0,-.006,0)],.010,.022,.6,2,.3,i)
    # ---- shoulders and forelegs
    for s,z0,xe in((1,0,-.055),(-1,1,.0)):
        z=lambda v:v if s>0 else 3.76-v-.04
        E(w(.10,2.98,z(2.06)),(.25,.29,.17),.07);T(P([(.02,3.10,z(2.12)),(.16,2.92,z(2.20)),(.27,2.76,z(2.17))]),[.12,.13,.10],.05,6)
        T(P([(.24,2.735,z(2.15)),(.52,2.755,z(2.12)),(.86,2.735,z(2.07)),(1.16+xe,2.700,z(2.02)),(1.30+xe,2.69,z(2.0))]),[.095,.110,.086,.072,.074],.04,8,flat=.92)
        T(P([(.30,2.80,z(2.20)),(.62,2.80,z(2.17)),(.95,2.755,z(2.10))]),[.03,.042,.015],.04);T(P([(.42,2.84,z(2.06)),(.80,2.80,z(2.02)),(1.12,2.75,z(1.99))]),[.02,.028,.014],.03)
        c.cut('tube',P([(.40,2.815,z(2.13)),(.75,2.79,z(2.08)),(1.05,2.75,z(2.03))]),[.006,.013,.006],.03)
        for k in range(5):p=w(.27+.03*k,2.70-.004*k,z(2.21-.006*k));strand(c,[p,p+V(-.05,-.02,s*.03),p+V(-.10,-.045,s*.02),p+V(-.13,-.06,0)],.022,.004,.7,3,.4,k)
        q=w(1.36+xe,2.672,z(1.995));E(q,(.135,.070,.100),.03)
        for k in range(4):u=(k-1.5);o=q+V(.085-.020*abs(u),-.004,u*.047);T([o+V(-.10,.030,-u*.006),o+V(0,.036,0),o+V(.060,.006,u*.004),o+V(.078,-.022,u*.004)],[.024,.031,.030,.022],.009,5)
        for k in range(3):u=k-1;o=q+V(.10,.02,u*.047);c.cut('tube',[o+V(-.10,.035,0),o+V(-.01,.022,0),o+V(.045,-.03,0)],[.003,.008,.007],.008)
    # ---- tail along the deck, inside the pier, tuft turned up
    T(P([(-1.44,2.76,2.08),(-1.58,2.68,1.98),(-1.66,2.648,1.75),(-1.70,2.645,1.45),(-1.80,2.645,1.10),(-1.90,2.65,.84)]),[.085,.060,.046,.040,.037,.040],.03,8)
    for k in range(9):a=k*.7;p=w(-1.885,2.655,.88);strand(c,[p,p+V(-.02+.02*math.sin(a),.012*math.cos(a),-.08),p+V(-.03+.035*math.sin(a),.02+.02*math.cos(a),-.16),p+V(-.02+.02*math.sin(a),.065,-.215)],.026,.004,.8,3,.4,a)
    c.crisp(1.2,.05,.012);BODY=c.F.copy()
    # ---- head, in its own frame between the eyes: x to his left, z out along the face
    q0=(c.off.copy(),c.R.copy());c.F=np.full_like(BODY,1e3);c.frame(E0,HR)
    E((0,.02,-.22),(.215,.215,.24),.03);E((0,.080,-.085),(.160,.120,.105),.06);T([(0,.05,-.050),(0,-.05,.034),(0,-.150,.094)],[.080,.074,.080],.030,6,flat=.90,axis=(0,.6,.8))
    for g in(1,-1):
        E((g*.128,-.120,-.135),(.095,.150,.13),.05);E((g*.056,-.222,.050),(.080,.066,.096),.040);T([(g*.150,-.050,-.070),(g*.118,-.13,-.030),(g*.082,-.200,.035)],[.050,.050,.052],.045);E((g*.094,.046,-.006),(.086,.027,.050),.018,(g*-22,0,g*14));E((g*.050,.095,.010),(.045,.070,.026),.060);E((g*.165,-.035,-.075),(.055,.060,.055),.03)
        c.cut('ell',(g*.124,-.006,.018),(.042,.022,.024),.012);E((g*.121,-.006,-.020),(.031,.028,.030),.002)
        T([(g*.084,-.012,.006),(g*.106,.014,.016),(g*.136,.013,.008),(g*.164,-.008,-.022)],[.007,.012,.012,.006],.004,5);T([(g*.084,-.012,.006),(g*.110,-.028,.010),(g*.140,-.024,.002),(g*.164,-.008,-.022)],[.005,.007,.007,.004],.004,5)
        c.cut('ell',(g*.124,-.007,.012),(.009,.009,.006),.002)
    E((0,-.325,.035),(.078,.052,.088),.018);E((0,-.31,-.07),(.14,.085,.10),.04)
    c.crisp(.8,.02,.005)
    c.cut('tube',[(-.155,-.245,-.055),(-.118,-.283,.040),(-.062,-.294,.118),(0,-.264,.150),(.062,-.294,.118),(.118,-.283,.040),(.155,-.245,-.055)],[.010,.014,.013,.010,.013,.014,.010],.006,8)
    c.cut('tube',[(0,-.205,.168),(0,-.272,.150)],[.006,.006],.004);E((0,-.168,.128),(.074,.036,.044),.006);T([(-.066,-.158,.126),(0,-.143,.154),(.066,-.158,.126)],[.018,.024,.018],.008,5)
    for g in(1,-1):c.cut('tube',[(g*.020,-.194,.170),(g*.042,-.182,.164),(g*.066,-.160,.142)],[.007,.012,.005],.003)
    for i in range(3):
        for g in(1,-1):
            for k in range(4):c.cut('ell',(g*(.050+.018*k),-.222-.017*i,.148-.014*k-.004*i),(.0045,.0045,.008),.002)
    for g in(1,-1):    # ears half lost in the mane
        e=V(g*.190,.205,-.185);E(e,(.075,.082,.040),.015,(g*28,0,g*-18));c.cut('ell',e+V(g*.012,-.005,.040),(.048,.055,.032),.008,(g*28,0,g*-18))
    FACE=c.F.copy();c.frame(*q0)
    # ---- mane: the mass first, then flame-shaped locks laid on it in rows, thrown back from the face
    c.F=np.full_like(BODY,1e3);c.frame(E0,HR);E((0,.045,-.25),(.250,.235,.210),.05);E((.035,-.03,-.30),(.325,.265,.21),.08);E((.01,-.24,-.28),(.345,.31,.215),.08);c.frame(*q0)
    E(w(.12,3.36,1.80),(.43,.37,.33),.12);E(w(-.08,3.31,1.84),(.27,.19,.25),.10);E(w(.47,3.05,1.78),(.27,.33,.28),.12);E(w(.62,2.97,1.72),(.20,.23,.22),.08)
    E(w(.26,3.12,2.03),(.27,.24,.18),.10);E(w(.42,3.04,1.98),(.20,.23,.15),.09);E(w(-.10,3.32,2.0),(.18,.18,.13),.09)
    E(w(.20,3.12,2.10),(.22,.22,.17),.08);E(w(.36,3.06,2.06),(.19,.20,.16),.08);E(w(.50,2.98,1.98),(.16,.19,.16),.08)
    MB=c.F.copy();rng=np.random.default_rng(11);c.F=np.minimum(BODY,MB+.024)
    G=lambda p:c.grad(MB,p,.02)
    def lock(p,d,L,r,ph,lift=.03,amp=.6,k=9):
        Q=[];st=L/k
        for j in range(k+1):
            for _ in range(2):
                n=G(p);v=float(np.ravel(c.at(MB,p[None]))[0])
                if v>.5:return
                p=p-n*np.clip(v-(.006+lift*(j/k)**2.5),-.05,.05)
            Q.append(p.copy());t=d-n*(d@n);t/=np.linalg.norm(t)+1e-9;s=np.cross(n,t);t=t+s*amp*math.sin(ph+j*6.4/k)+V(0,-.10,0);t/=np.linalg.norm(t);p=p+t*st
        R=r*np.array([np.interp(j/k,[0,.15,.45,.75,1],[.55,1.,1.05,.75,.12]) for j in range(k+1)]);T(Q,R,.002,2,gn=5,gd=.55,gp=ph,flat=.72,axis=tuple(np.nan_to_num(G(Q[len(Q)//2]))+1e-6))
    ring=[]      # rim of the face in the head frame, clockwise from the forehead
    for i in range(26):a=i/26*2*math.pi;ring.append((a,V(.205*math.sin(a),-.055+.245*math.cos(a)-.02*(math.cos(a)<-.5),-.075-.05*abs(math.sin(a))-.02*math.cos(a))))
    # seats of the locks: spread evenly over the mass, the farthest from the face laid first so that nearer ones lie over them
    S=np.argwhere((np.abs(MB)<.7*c.c)&(BODY>.012)&(FACE>.050))*c.c+c.lo;rng.shuffle(S);keep=[];fc=hp(0,-.06,-.10)
    for p in S:
        if all(((p-q)**2).sum()>.112**2 for q in keep):keep.append(p)
    keep.sort(key=lambda p:-np.linalg.norm(p-fc))
    for p in keep:
        l=(p-fc)@HR;ds=np.linalg.norm(l);d=(p-fc)/ds;f=np.clip((ds-.25)/.45,0,1);d=d*(1-.55*f)+HR[:,2]*-.45*(1-f)+V(-.10,-.85,0)*f+V(0,-.35,0)*(l[1]<.05)
        lock(p-d*.05,d+rng.normal(size=3)*.16,rng.uniform(.30,.50),rng.uniform(.058,.088),rng.random()*6.3,.095,1.05)
    for row,(gr,back) in enumerate(((1.20,-.10),(1.05,-.03))):
        for i in range(19):
            a=(i+.5*row+.2*rng.normal())/19*2*math.pi;u=HR@V(math.sin(a),math.cos(a)*.8,-.6)
            lock(hp(.205*gr*math.sin(a),-.055+.245*gr*math.cos(a),-.085+back),u+V(0,-.5*(math.cos(a)<.2),0),rng.uniform(.28,.44),rng.uniform(.052,.070),rng.random()*6.3,.09,.95)
    for i in range(16):      # forelock falling back over the brow
        a=(i-7.5)/7.5;p=hp(.17*a,.185-.05*a*a,-.10);lock(p,HR@V(.55*a,.95,-.60),.27,.048,rng.random()*6.3,.03,.5)
    HD=c.F;c.F=np.where(MB<.12,HD,HD);c.crisp(1.1,.018,.010);c.F=np.where(np.minimum(BODY,1e3)<=HD+1e-5,HD,c.F).astype(np.float32);MN=c.F.copy();c.F=np.minimum(MN,FACE);c.frame(E0,HR)
    for i in range(20):      # beard
        a=(i%10-4.5)/4.5;z=.045 if i<10 else .010;p=V(.085*a,-.365,z-.02*a*a);strand(c,[p,p+V(.012*a,-.040,.022),p+V(.03*a,-.085,.018),p+V(.045*a,-.120,-.010)],.019,.004,.7,3,.45,i*1.7)
    c.frame(*q0);F=c.F;F[:,:int((0-c.lo[1])/c.c)+1]=np.maximum(F[:,:int((0-c.lo[1])/c.c)+1],0.004);c.F=F
    return c
def fig(tris=20000,cell=.0085):c=lion(cell);return c.mesh(tris,.22,focus=[(tuple(hp(0,-.12,.03)),.26,1.6)])
if __name__=='__main__':
    import time;t=time.time();save('cromlion',fig(),sys.argv[1],.02);print(round(time.time()-t),'s')
