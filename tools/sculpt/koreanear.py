"""Small bronzes near the Korean War Memorial, from general knowledge of them and not from photographs: Lord Trenchard in greatcoat and cap (McMillan, 1961), the winged airman of the Fleet Air Arm (Butler, 2000), the chinthe of the Chindits (Forster, 1990).
python3 koreanear.py <out folder> [name ...]"""
from dress import *
from koreatools import loft,fold,smin,basis
import koreatools as K
UP=V(0,1,0)
def trenchard(cell=.008):
    c=Clay((-.44,-.03,-.34),(.44,1.96,.42),cell,.03)
    P={'thigh.R':(-.05,-1,.02),'shin.R':(-.03,-1,-.03),'foot.R':(-.30,-.3,1),'thigh.L':(.09,-1,.10),'shin.L':(.04,-1,-.05),'foot.L':(.36,-.3,1),'head':(3,6,0),'arm.R':(-.30,-.94,.06),'fore.R':(.10,-.86,.50),'hand.R':(.1,-.8,.5,0),'arm.L':(.30,-.94,.08),'fore.L':(-.16,-.84,.50),'hand.L':(-.1,-.8,.5,0),'curl.L':(40,60,70,72,74),'curl.R':(40,62,72,74,76)}
    m=Man(c,P,sex='male',age='old',muscle='averagemuscle',more={'head-age-incr':.5});J=m.j
    for s in'LR':
        a=J['foot.'+s];t=J['lowerleg01.'+s];c.tube([t,(t+a)/2,a+V(0,.03,0)],[.074,.070,.062],.01,4)
    w=gaussian_filter(np.isin(m.L,(10,)).astype(np.float32),1.);c.F=np.where(w>.4,np.minimum(c.F,m.body-.008),c.F).astype(np.float32);c.F[...]=c.F
    fl=lambda a,y:.016*np.maximum(0,1.0-np.maximum(y-.3,0)/.75)*(np.abs(np.sin(3.5*a+.4))**.7*1.5-.9)
    loft(c,[(.36,.01,.0,.245,.205,.215),(.60,.01,.0,.222,.188,.20),(.85,.005,.005,.200,.172,.172),(1.02,0,.012,.182,.155,.140),(1.10,0,.015,.180,.152,.130),(1.25,0,.015,.198,.158,.135),(1.37,0,.005,.205,.138,.130),(1.44,0,-.002,.165,.110,.115),(1.50,0,0,.085,.080,.085)],disp=fl,k=.01)
    for s in'LR':
        h,e,q=[J[n+s] for n in('upperarm01.','lowerarm01.','wrist.')];c.tube([h+V(0,-.005,0),(h+e)/2,e,(e+q)/2,q],[.078,.072,.066,.062,.064],.025,6);c.tube([q-(q-e)*.28,q+(q-e)*.02],[.068,.070],.004,2)
        for f in(.5,.62,.75):p=seg(h,e,f) if f<.7 else seg(e,q,.15);fold(c,[p+V(-.05,.015,.05),p+V(0,-.01,.07),p+V(.05,.02,.05)],.006,.006,.014)
    c.tube([V(.19*math.sin(a),1.055+.0*a,.012+(.160 if math.cos(a)>0 else .140)*math.cos(a)) for a in np.linspace(0,6.283,33)],.011,.003,2,flat=2.0,axis=UP);c.ell((0,1.055,.176),(.03,.026,.008),.002,box=.004)
    f=lambda x,y,a=-.4:K.nrm(V(0,0,1)) ;sk=lambda x,y:c.skin([(x,y,.20)])[0]
    for y0,y1 in((1.02,.40),):fold(c,[sk(-.055,y1+(y0-y1)*t) for t in np.linspace(0,1,9)],.008,.003,.03,e=(.02,.05))
    fold(c,[sk(-.055,1.09),sk(-.056,1.2),sk(-.05,1.27)],.007,.003,.02)
    for g in(-1,1):   # broad lapels, turned collar, two rows of buttons, pocket flaps, shoulder straps
        L=[(g*.025,1.475),(g*.115,1.445),(g*.135,1.385),(g*.040,1.245),(g*.005,1.25)];P3=np.array([sk(*p) for p in L]);S=np.array([[P3[0]*(1-t)+P3[3]*t+V(0,0,.004),(P3[0]*(1-t)+P3[3]*t)*.5+(P3[1]*(1-t)+P3[2]*t if t<.5 else P3[2]*(2-2*t)+P3[3]*(2*t-1))*.5+V(0,0,.014),(P3[1]*(1-2*t)+P3[2]*2*t if t<.5 else P3[2]*(2-2*t)+P3[3]*(2*t-1))+V(0,0,.012)] for t in np.linspace(0,1,15)]);c.sheet(S,.007,.002)
        for y in(1.20,1.13,.97,.86):p=sk(g*.072,y);c.ell(p,(.015,.015,.009),.002)
        p=sk(g*.15,.90);c.ell(p,(.055,.030,.010),.003,box=.006)
    Q=[[m.at('neck01',(math.sin(a)*(.064+.02*q),1.515-.048*q+.012*max(0,-math.cos(a)),.004+math.cos(a)*(.062+.022*q))) for q in(0,.5,1)] for a in np.linspace(.45,5.83,41)];c.sheet(np.array(Q),.008,.003)
    for s,g in(('L',1),('R',-1)):h=J['upperarm01.'+s];c.tube([V(g*.085,1.487,-.0),h+V(-g*.012,.066,0)],.016,.003,3,flat=.5,axis=UP)
    hands(c,m,(7,1,2));H=lambda x,y,z:m.at('head',(x,y,z));S=m.G['head'];q0=(c.off.copy(),c.R.copy())
    c.tube([H(-.0,1.585,.172),H(.022,1.582,.165),H(.036,1.574,.152)],[.009,.008,.003],.004,3);c.tube([H(0,1.585,.172),H(-.022,1.582,.165),H(-.036,1.574,.152)],[.009,.008,.003],.004,3)
    c.frame(H(0,1.690,.052),S@rot(0,8,0));c.ell((0,0,0),(.090,.030,.112),.004,box=.012);c.ell((0,.040,.010),(.126,.022,.146),.010);c.tube([(math.sin(a)*.090,-.018,math.cos(a)*.112) for a in np.linspace(-1.1,1.1,13)],[.005]*13,.002,2)
    Z=[[(math.sin(a)*(.088+.004*q),-.022-.030*q,math.cos(a)*(.108)+.058*q*max(0,math.cos(a))**.8) for q in np.linspace(0,1,6)] for a in np.linspace(-1.15,1.15,25)];c.frame(*q0);M=S@rot(0,8,0);c.sheet(np.array(Z)@M.T+H(0,1.690,.052),.0055,.002);c.ell(H(0,1.722,.182),(.022,.020,.008),.003)
    a=J['finger3-1.L']+V(-.01,-.025,.02);c.tube([a+V(0,.06,-.02),a+V(.03,-.80,.10)],[.012,.008],.002,2)   # the stick
    c.ell((0,.004,.02),(.30,.028,.25),.006,box=.01);c.floor(0);hc=m.at('head',(0,1.64,.09));return c.mesh(9000,.14,focus=(tuple(map(float,hc)),.17,1.6))
def daedalus(cell=.010):
    c=Clay((-1.34,-.03,-.50),(1.34,1.95,.42),cell,.03)
    P={'thigh.R':(-.06,-1,.04),'shin.R':(-.02,-1,-.06),'foot.R':(-.25,-.3,1),'thigh.L':(.10,-1,.02),'shin.L':(.03,-1,-.05),'foot.L':(.35,-.3,1),'head':(0,26,0),'neck':(0,10,0),'arm.R':(-.78,-.62,-.10),'fore.R':(-.74,-.60,.22),'hand.R':(-.7,-.6,.2,0),'arm.L':(.78,-.62,-.10),'fore.L':(.74,-.60,.22),'hand.L':(.7,-.6,.2,0),'curl.L':(15,25,30,30,30),'curl.R':(15,25,30,30,30)}
    m=Man(c,P,sex='male',age='young',muscle='averagemuscle');J=m.j
    c.F=smooth_cloth(m,m.pad({3:.022,4:.024,5:.018,6:.016,8:.024,9:.020,10:.010,2:.006}),.008).astype(np.float32);k=np.isin(m.L,(1,7));c.F=np.where(gaussian_filter(k.astype(np.float32),.8)>.5,1e3,c.F).astype(np.float32)
    c.folds(sleeve_folds(m,'L',.007)+sleeve_folds(m,'R',.007)+[(J['lowerleg01.'+s],.12,(1,.4,.2),.007) for s in'LR']+[(J['foot.'+s]+V(0,.10,0),.08,(1,.2,.2),.007) for s in'LR']+[(V(0,1.05,.10),.13,(1,.2,0),.006)],.016);c.crisp(1.1,.016,.006)
    c.tube([V(.165*math.sin(a),1.04,.01+.125*math.cos(a)) for a in np.linspace(0,6.283,33)],.014,.003,2,flat=1.6,axis=UP)
    for g in(-1,1):   # life jacket, harness
        c.tube([m.trunk([[g*.05,1.46,.09]])[0],m.trunk([[g*.085,1.33,.135]])[0],m.trunk([[g*.075,1.18,.135]])[0]],[.032,.045,.040],.01,4);c.tube([m.trunk([[g*.10,1.45,.07]])[0],m.trunk([[g*.14,1.25,.13]])[0],m.trunk([[g*.12,1.06,.13]])[0]],.011,.002,4)
    hands(c,m,(7,1));H=lambda x,y,z:m.at('head',(x,y,z));w=(m.L==1);q=(m.I-H(0,1.64,.05))@m.G['head'];cap=(q[...,1]>-.035-.0*q[...,2])&(q[...,2]<.062+.55*np.maximum(q[...,1]-.03,0));c.F=np.where(w&cap|(cap&(m.body<.03)&(np.linalg.norm(q,axis=-1)<.16)),np.minimum(c.F,m.body-.007),c.F).astype(np.float32);[c.ell(H(g*.032,1.705,.118),(.026,.018,.012),.003) for g in(-1,1)]
    for q in'LR':a=J['foot.'+q];t=J['lowerleg01.'+q];c.tube([(t+a)/2,a+V(0,.06,0),a+V(0,.0,0)],[.062,.058,.056],.01,4);f_=J['toe1-1.'+q] if 'toe1-1.'+q in J else a+V(0,-.05,.13);c.tube([a+V(0,-.045,-.02),(a+f_)/2+V(0,-.02,0),f_+V(0,.01,.02)],[.046,.046,.036],.02,4)
    for s,g in(('L',1),('R',-1)):   # wings bound along the arms: three ranks of feathers
        h,e,q,t=J['upperarm01.'+s]+V(0,.02,-.06),J['lowerarm01.'+s]+V(0,.02,-.05),J['wrist.'+s]+V(0,.02,-.04),J['wrist.'+s]+V(g*.16,-.02,-.05);A=spline(np.array([h-V(g*.05,0,0),h,e,q,t]),12);n=len(A)
        for r,(N,L0,L1,wd,dz) in enumerate(((13,.62,.95,.055,-.030),(13,.34,.50,.050,-.012),(15,.16,.22,.040,.004))):
            for i in range(N):
                f=i/(N-1);p=A[int(f*(n-1))]+V(0,0,dz);d=K.nrm(V(g*(.10+.62*f**1.5),-1,-.10));L=L0+(L1-L0)*math.sin(f*2.2);sd=np.cross(d,V(0,0,1));u=np.linspace(0,1,9);c.sheet(np.array([[p+d*L*a+sd*wd*b*(1-max(0,a-.75)**2*14*.9)+V(0,0,-.012*b*b-.02*a*a-.006*(i%2)) for b in(-1,0,1)] for a in u]),.0065,.0);
                if r<2:c.tube([p+d*L*a+V(0,0,-.02*a*a+.008) for a in(.0,.5,.95)],[.0055,.0045,.002],.002,3)
        c.tube(A,[.030]*n,.01,1)
    c.ell((0,.004,.02),(.27,.03,.24),.006,box=.01);c.floor(0);hc=m.at('head',(0,1.64,.09));return c.mesh(9500,.16,focus=(tuple(map(float,hc)),.17,1.5))
def chinthe(cell=.008):
    """a seated temple lion, one metre high"""
    c=Clay((-.38,-.03,-.50),(.38,1.10,.42),cell,.04)
    c.tube([(0,.20,-.20),(0,.42,-.08),(0,.62,.02),(0,.74,.06)],[.19,.185,.18,.14],.05,6)
    for g in(-1,1):
        c.ell((g*.16,.19,-.14),(.10,.17,.20),.03);c.tube([(g*.17,.09,.02),(g*.18,.045,.14)],[.070,.055],.02,4);c.ell((g*.18,.04,.18),(.062,.040,.075),.01);c.tube([(g*.115,.52,.10),(g*.13,.30,.17),(g*.13,.07,.17)],[.085,.062,.055],.03,5);c.ell((g*.13,.045,.215),(.065,.045,.080),.01)
        for k in(-1,0,1):
            c.cut('tube',[(g*.13+k*.024,.06,.27),(g*.13+k*.024,.035,.30)],.006,.002);c.cut('tube',[(g*.18+k*.022,.055,.235),(g*.18+k*.022,.03,.26)],.006,.002)
    c.ell((0,.84,.09),(.135,.130,.140),.04);c.ell((0,.815,.21),(.092,.050,.085),.02);c.ell((0,.735,.18),(.075,.030,.080),.015);c.cut('ell',(0,.772,.235),(.070,.022,.090),.006);c.ell((0,.855,.285),(.040,.026,.022),.008)
    for g in(-1,1):
        c.ell((g*.060,.895,.195),(.034,.030,.026),.006);c.cut('ell',(g*.060,.893,.222),(.014,.014,.010),.003);c.tube([(g*.025,.915,.215),(g*.065,.935,.205),(g*.115,.925,.165)],[.012,.018,.007],.005,4);c.tube([(g*.105,.95,.07),(g*.15,1.02,.05)],[.036,.008],.01,3)
        for x in(.022,.046,.062):c.tube([(g*x,.795,.285-x*.35),(g*x,.768,.288-x*.35)],[.009,.002],.001,2);c.tube([(g*x,.742,.262-x*.3),(g*x,.764,.266-x*.3)],[.008,.002],.001,2)
    for r,(R0,n,y0,l) in enumerate(((.150,15,.84,.050),(.172,15,.80,.058),(.188,15,.74,.064))):   # flames of the mane
        for i in range(n):
            a=(i/(n-1)-.5)*4.9+math.pi/2;p=V(math.cos(a)*R0,y0+math.sin(a)*R0*.95,.10-r*.085);d=V(math.cos(a),math.sin(a)*.8+.15,-.35);c.tube([p-d*.02,p+d*l*.5+V(0,.012,0),p+d*l+V(0,.030,0)],[.034,.027,.009],.010,4)
    for k,y in enumerate((.64,.56,.48)):
        for i in range(7):a=(i-3)*.30;p=V(math.sin(a)*(.155-.01*k),y,.02-.05*k+math.cos(a)*(.165-.012*k)+.035);c.tube([p+V(0,.03,-.01),p+V(0,-.045,.012)],[.030,.011],.008,3)
    c.tube([(0,.10,-.38),(0,.25,-.43),(0,.45,-.40),(0,.62,-.33),(0,.74,-.36)],[.045,.042,.045,.055,.008],.02,6)
    c.ell((0,.0,-.04),(.30,.032,.36),.006,box=.012);c.floor(0);return c.mesh(6500,.14,focus=((0.,.84,.15),.18,1.3))
if __name__=='__main__':
    for k in sys.argv[2:] or('trenchard','daedalus','chinthe'):save('korea_'+k,globals()[k](),sys.argv[1],.014)
