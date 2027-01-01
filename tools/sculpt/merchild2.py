"""The mermaid with a boy of her kind on her back, a baby under a dolphin, and a scallop shell for a foot: west basin of the Trafalgar Square fountains, its east side (1948).
Everything seen in photograph 236 is placed through its solved camera (merwest.py); how near or far each part lies, and the whole far side, is judged."""
from merwest import *
from mermaid2 import *
from body import base,_joint as _g
import mermaid2 as m2
LO,HI=np.array((-.82,-.05,-1.56)),np.array((.86,2.10,1.98))
TILES=[(f'{i}{j}',LO+[0,1.05*j,.885*i],np.where([0,j,0],HI,LO+[1.68,1.05,0])*[1,1,0]+[0,0,LO[2]+.885*(i+1)],.0066) for i in range(4) for j in range(2)]+[('heads',np.array((-.28,1.25,.30)),np.array((.62,2.06,1.08)),.0052)]
def rope(g,P,r=.011,step=.0):
    c=g.c;q,ok=g.M.hit(spline(np.array(P,float),6),True);q=snap(c,q[ok]);e=np.clip(np.minimum(np.arange(len(q)),len(q)-1-np.arange(len(q)))/6,0,1);c.tube(q,r*(.2+.8*e),.003,1)
def crop(g,m,J,n=30,rows=3,r=.0105,face=52,seed=3):
    """a boy's short hair: wavy locks falling from the crown, all round but for the face"""
    c=g.c;S=m.s;R=m.G['head'];fc=base()[1];v=m.v[np.unique(fc)];e=(m.v[_g('joint-l-eye')].mean(0)+m.v[_g('joint-r-eye')].mean(0))/2;top=v[:,1].max();y0=e[1]+.22*(top-e[1]);h=v[v[:,1]>y0];z0=(h[:,2].max()+h[:,2].min())/2;cap=np.array([np.abs(h[:,0]).max(),top-y0,np.ptp(h[:,2])/2]);P0=lambda p:R@((p-m.J[m.b['head']['head']])*S)+m.j['head'];c0=np.array([0,y0,z0]);print('skull',cap.round(3));rg=np.random.default_rng(seed);TB=[]
    for k in range(rows):
        for i in range(n):
            a=2*math.pi*(i+.5*(k%2))/n+rg.normal(0,.05);d=abs((a+math.pi)%(2*math.pi)-math.pi);top=.55 if d<math.radians(face) else 1.;t0=(.10,.62,1.15)[k];t1=min((1.15,1.72,2.25)[k],1.84 if d<math.radians(face) else 1.84 if d<math.radians(face+50) else 9)
            if t1-t0<.2:continue
            T=np.linspace(t0,t1,6);w=rg.random()*6.28;A=a+.07*np.sin(T*4+w)+.28*T;ti=.35;P=[]
            for j,(t,b) in enumerate(zip(T,A)):
                x=V(math.sin(t)*math.sin(b),math.cos(t)*math.cos(ti)-math.sin(t)*math.cos(b)*-math.sin(ti)*-1,0);q=V(math.sin(t)*math.sin(b),math.cos(t),math.sin(t)*math.cos(b));q=V(q[0],q[1]*math.cos(ti)+q[2]*math.sin(ti),-q[1]*math.sin(ti)+q[2]*math.cos(ti))
                P.append(P0(c0+q*cap))
            P=np.array(P);Q=snap(c,P,6);N_=c.grad(c.F,Q,c.c*3);P=Q+N_*(r*S*np.array([.55,.6,.6,.65,.9,.5]))[:,None];TB.append((P,np.array([.7,1.,1.1,1.05,.9,.25])*r*S,w))
    for P,r_,w in TB:c.tube(P,r_,.0015,4,gn=3,gd=.34,gp=w)
def lids(g,m,J):
    """carved eyes, brows and lips of a small bronze head, set by its own bones"""
    c=g.c;R=m.G['head'];s=m.s*m.hk;X,Y,Z=R[:,0],R[:,1],R[:,2]
    for k,q in(('eyeL',1),('eyeR',-1)):
        e=np.array(J[k]);f=lambda P:[e+X*q*a*s+Y*b*s+Z*.004*s for a,b in P];c.ell(e-Z*.012*s,(.0135*s,)*3,.004)
        c.score(f([(-.016,-.002),(-.008,.006),(.002,.008),(.012,.005),(.019,-.002)]),.0045*s,.002*s,.0015,4,False,True);c.score(f([(-.014,-.005),(-.004,-.009),(.006,-.009),(.016,-.004)]),.004*s,.0018*s,.0015,4,False,True)
        c.score(f([(-.017,.004),(-.006,.014),(.006,.015),(.021,.006)]),.006*s,.0025*s,.002,4);c.score(f([(-.018,.018),(-.004,.025),(.010,.025),(.025,.017)]),.008*s,.0015*s,.002,4,False,True);c.cut('ell',e+Z*.0025*s,(.0032*s,)*3,.001)
MH_=[[(600,500),(594,489),(603,476),(624,469),(645,474),(662,484),(685,483),(708,478)],[(602,498),(606,484),(625,476),(645,483),(660,492),(682,494),(700,500),(712,503)],[(606,495),(613,487),(628,485),(643,491),(657,499),(672,497),(692,491),(710,493)],[(611,493),(622,492),(636,497),(648,505),(660,508),(676,503),(694,500),(708,505)],[(617,494),(629,498),(640,506),(649,515),(660,519),(674,514),(690,512),(703,516)],[(622,496),(633,504),(641,514),(648,525),(658,531),(672,528),(686,526),(697,529)],[(627,499),(636,510),(641,521),(648,533),(657,541),(668,541),(680,538),(690,541)]]
def locks(g,m):
    """her long hair, parted at the brow and blown back over her shoulders"""
    c=g.c;M=g.M;S=m.s*max(1,m.hk);H=lambda *p:m.at('head',p);C=H(0,1.668,.012);rg=np.random.default_rng(6);u=np.linspace(0,1,12);c.ell(M.on((638,495),C),(.155,.105,.215),.012)
    A=[];F_=[np.stack([np.interp(u,np.linspace(0,1,len(P)),np.array(P,float)[:,i]) for i in(0,1)],1)+[0,5] for P in MH_]
    for a,b in zip(F_[:-1],F_[1:]):A+=[a,a*.5+b*.5]
    A.append(F_[-1]);W=-M.D*0;half=.088*S;KEEP=[]
    for side in(1,-1):
        for i,P in enumerate(A):
            ph=rg.random(3)*6.28;t=i/(len(A)-1);z0=side*half*(.25+.80*math.sin(min(1,t*1.15)*math.pi/2));o=z0*(np.sin(np.clip(u*3.2,0,1)*math.pi/2)*.75+.25)*(1-.25*u)+.006*(i%2)*S
            if side<0:P=P+np.stack([np.sin(u*5+ph[0]),np.cos(u*6+ph[1])],1)*1.6*u[:,None]
            if side>0:
                q,ok=M.hit(P,True);ok&=np.abs(q[:,0]-C[0])<.30;y=np.where(ok,q[:,0],np.nan);y=np.interp(np.arange(12),np.flatnonzero(ok),y[ok]) if ok.sum()>1 else C[0]+o;y=np.minimum(gaussian_filter1d(y,1.,mode='nearest')+.004*S*(1+(i%2)),C[0]+.19)
                Q=np.array([M.on(p,C+V(a-C[0],0,0)) for p,a in zip(P,y)]);KEEP.append(y)
            else:y=KEEP[i];Q=np.array([M.on(p,C) for p in P]);Q[:,0]=2*C[0]-y
            r=np.interp(u,[0,.15,.45,.75,1],[.006,.0115,.0140,.0115,.003])*S*(1.12 if i%2==0 else .82);c.tube(Q,r,.0015,4,flat=.9,axis=(1,0,0),gn=4,gd=.32,gp=ph[0])
    for j in range(7):      # the middle of the head, between the two sides
        x=(j-3)*.022*S;ph=rg.random(2)*6.28;P=A[0]+np.stack([0*u,-1.5*np.sin(u*6+ph[0])*u+.9*abs(j-3)],1);Q=np.array([M.on(p,C) for p in P])+V(1,0,0)*(x*(1+.3*np.sin(u*4+ph[1])))[:,None];c.tube(Q,np.interp(u,[0,.15,.5,.8,1],[.006,.0115,.0135,.011,.003])*S,.0015,4,gn=4,gd=.32)
class West(Group):
    def __init__(g,cell,lo=LO,hi=HI):
        g.c=Clay(lo,hi,cell,.03);g.M=cam_w(g.c);g.K={k:merpose.cached('west_'+k,None) for k in('mother','boy','baby')};g.J=g.K['mother'][2];g.S=lambda *a:S(g.M,*a);g.pix=1/g.M.m
        S_=g.S;p=g.pix;H,HL=np.array(g.J['upperleg01.R']),np.array(g.J['upperleg01.L'])
        # the near leg: along the shell, round and over in a ring, and down behind itself
        g.tL=([tuple(HL*.4+S_(735,705,.14)*.6),S_(788,690,.27),S_(846,711,.33),S_(893,712,.34),S_(922,686,.32),S_(924,655,.29),S_(902,630,.26),S_(870,628,.21),S_(839,649,.12),S_(840,690,-.02),S_(872,722,-.14),S_(905,728,-.22)],[.26,.222,.212,.192,.168,.152,.136,.124,.108,.098,.080,.05])
        # the far leg: a second coil behind it, rising to the level flukes
        g.tR=([tuple(H*.4+S_(735,705,-.14)*.6),S_(790,700,-.26),S_(850,712,-.34),S_(910,712,-.34),S_(940,680,-.31),S_(938,640,-.25),S_(918,606,-.17),S_(900,597,-.10)],[.25,.215,.195,.180,.165,.140,.105,.075])
        g.bT=([None,S_(868,566,.28),S_(900,556,.25),S_(926,545,.22)],[.120,.112,.085,.060]);g.bU=([None,S_(858,533,.17),S_(884,523,.17),S_(905,517,.17)],[.110,.095,.075,.052])
    def shell(g):
        c=g.c;n=26;A=26*10+1;B=26;P=np.zeros((A,B,3));T=np.zeros((A,B));zc=.14
        for i in range(A):
            a=2*math.pi*i/(A-1);f=math.cos(a);x_=math.sin(a);R=(.71 if f>0 else .63)*abs(f)**1.0*abs(f)+(.60 if x_>0 else .56)*x_*x_;hr=(.36 if f>0 else .31)*f*f+(.225 if x_>0 else .52)*x_*x_;rib=2*abs(math.cos(n*a/2))-1
            for j in range(B):
                s=.28+.72*j/(B-1);r=R;h=.035+hr*(.10*s+.90*s**3.6)+.020*rib*s**1.2+(.016*abs(math.sin(n*a/2))*s**8);ex=x_*(r+.012*rib);ez=zc+f*(r+.012*rib);P[i,j]=(ex*s,h,-.20*(1-s)+ez*s);T[i,j]=.030-.014*s
        P[:,:,2]=np.where(P[:,:,2]-zc<.0,P[:,:,2],P[:,:,2]);c.sheet(P,np.maximum(T,.85*c.c),.006)
        c.tube([(0,.02,.02),(0,.07,.03)],[.39,.37],.03);c.tube([(0,.08,.03),(.0,.34,.02)],[.30,.25],.05)
    def tails(g,lay=True):
        c=g.c;c.tube(*g.tL,.012,8);c.tube(*g.tR,.012,8);S_=g.S;p=g.pix
        c.tube([S_(906,600,-.10),S_(880,592,-.10),S_(850,601,-.09),S_(822,632,-.07)],[.095,.098,.074,.010],.02,7,flat=.55,axis=(1,0,.1));c.tube([S_(898,601,-.10),S_(932,610,-.07),S_(962,626,-.04),S_(993,652,-.02)],[.085,.092,.072,.010],.02,7,flat=.55,axis=(1,0,.1))
        c.tube([S_(931,606,-.08),S_(927,586,.00),S_(925,566,.10)],[.092,.078,.066],.015,6)
    def beasts(g):
        c=g.c;S_=g.S;p=g.pix
        T=[S_(478,599,-.10),S_(508,606,-.10),S_(545,616,-.10),S_(590,630,-.12),S_(640,651,-.16),S_(688,669,-.16),S_(722,690,-.10)];R=[.062,.160,.185,.158,.112,.080,.050];up=(0,1,.25)
        Q,_=spine_of(T,R,10);f=Q[0]-Q[1];f/=np.linalg.norm(f);sd=np.cross(-f,up);sd/=np.linalg.norm(sd);u=np.cross(sd,-f);tip=[((q-Q[0])@f,(q-Q[0])@u,(q-Q[0])@sd) for q in(S_(434,599,-.10),S_(434,623,-.10))]
        dolphin(c,T,R,up,.012,mouth=1.,dorsal=.37,tip=tip)
        T=[S_(609,720,.02),S_(620,726,.02),S_(636,735,.02),S_(665,745,.04),S_(700,742,.06),S_(735,735,.05)];R=[.046,.076,.092,.095,.075,.040];dolphin(c,T,R,(0,1,0),.012,mouth=1.,dorsal=.26,pec=False)
    def boytail(g):
        c=g.c;S_=g.S;j=g.K['boy'][2];g.bT[0][0]=tuple(np.array(j['upperleg01.L'])+V(0,0,-.08));g.bU[0][0]=tuple(np.array(j['upperleg01.R'])+V(0,0,-.08));c.tube(*g.bT,.012,8);c.tube(*g.bU,.012,8)
        F=lambda E,x:[S_(a,b,x+d) for a,b,d in E]
        fan(c,S_(903,518,.17),F([(893,490,-.02),(907,487,.0),(924,493,.02),(938,508,.04),(950,524,.05),(953,545,.05),(948,558,.04)],.15),.05,12,t0=.045,t1=.013,bow=(.03,.0,0),rib=.42)
        fan(c,S_(928,546,.21),F([(956,519,.02),(985,517,.0),(1014,524,-.02),(996,545,.0),(988,562,.01),(991,580,.0),(998,597,-.03),(968,580,.02)],.19),.05,13,t0=.045,t1=.013,bow=(.03,.0,0),rib=.42)
    def babytail(g):
        c=g.c;S_=g.S;j=g.K['baby'][2];h=(np.array(j['upperleg01.L'])+np.array(j['upperleg01.R']))/2;c.tube([h+V(0,.02,.01),S_(665,697,.08),S_(682,709,.09),S_(703,708,.10),S_(722,700,.12)],[.080,.080,.066,.046,.02],.012,7)
    def figure(g,k,sh,hands=True,drop=(9,10),knee=True):
        c=g.c;keep=c.F;c.F=np.full_like(keep,1e3);P,s,J=g.K[k];P=dict(P);P['move']=tuple(np.array(P['move'])*s)
        if k=='mother':
            for a,t in(('L',g.tL),('R',g.tR)):P['thigh.'+a]=tuple(np.array(t[0][1])-np.array(t[0][0]));P['shin.'+a]=tuple(np.array(t[0][2])-np.array(t[0][1]))
        if k=='boy':
            for a,t in(('L',g.bT),('R',g.bU)):P['thigh.'+a]=tuple(np.array(t[0][1])-np.array(J['upperleg01.'+a]));P['shin.'+a]=tuple(np.array(t[0][2])-np.array(t[0][1]))
        m=Man(c,P,scale=s,sub=1,**sh);m.hk=m.fit[2] if m.fit else 1.;print(k,'head',round(m.hk,2));c.F=keep
        leg=gaussian_filter(np.isin(m.L,[8,9,10]).astype(np.float32),2.)
        if k!='baby':
            hj=(np.array(m.j['upperleg01.L'])+np.array(m.j['upperleg01.R']))/2;far=np.clip((np.linalg.norm(m.I-hj.astype(np.float32),axis=-1)-(.34 if k=='mother' else .24))*.55,0,.3);m.body=m.body+leg*far
        d=gaussian_filter(np.isin(m.L,drop).astype(np.float32),1.);B=np.where(d>.05,np.maximum(m.body,(d-.3)*.15),m.body).astype(np.float32);q=np.where(np.isin(m.L,[4,8]),.045,.0015).astype(np.float32);q=gaussian_filter(q,2.);h=np.maximum(q-np.abs(c.F-B),0)/q;c.F=(np.minimum(c.F,B)-h*h*q*.25).astype(np.float32);del m.I,m.L,m.F;m.body=None;return m
    def body(g,sub=1):g.m=g.figure('mother',MO)
    def body2(g):g.b=g.figure('boy',BO)
    def body3(g):g.i=g.figure('baby',BB)
    def ridge(g):
        for d,r in((0,.0105),):rope(g,[(752,702),(775,712),(800,719),(830,725),(860,724),(885,715),(902,699),(910,679),(906,664),(895,655),(880,653)],r)
        c=g.c;M=g.M
        for root,edge in(((818,670),[(836,668),(841,676),(837,685),(826,688)]),((846,573),[(868,572),(872,577),(864,581)]),((762,554),[(776,556),(786,561),(778,566)])):
            r=onit(g,[root])[0];E=[M.on(e,r+V(.008,0,0)) for e in edge];fan(c,r-V(.004,0,0),E,.012,len(edge)+1,t0=.011,t1=.007,k=.003,rib=0)
            for e in E:c.score([r*.7+e*.3,r*.35+e*.65,r*.06+e*.94],.007,.004,.002,3)
def go(g,o,head):
    if o=='mother':g.body()
    elif o=='boy':g.body2()
    elif o=='baby':g.body3()
    elif o=='crisp':g.c.frame();g.c.crisp(1.,.014,.005)
def again(g,ops):
    for o in ops:
        if len(o)==1:go(g,o[0],0)
        else:n,a,k,R,off=o;g.c.frame(off,R);getattr(g.c,n)(*a,**k)
    g.c.frame()
if __name__=='__main__':
    t=time.time();cell=float(sys.argv[1]);st=sys.argv[2] if len(sys.argv)>2 else 'all';T=lambda w:print(w,round(time.time()-t),flush=True);B={b[0]:b for b in TILES}
    if st in B:
        _,a,b,cl=B[st];g=West(cell or cl,a-PAD,b+PAD);print(g.c.n);again(g,pickle.load(open(O_+'out/mc_ops.pkl','rb')));pickle.dump((g.c.F.astype(np.float16),g.c.lo,g.c.c,a,b),open(O_+f'mesh/merchild2.{st}.tile','wb'),protocol=4)
        if st=='heads':cv2.imwrite(O_+'out/mcd.jpg',g.M.look(570,455,790,620,4))
        T('done');sys.exit()
    g=West(cell);r=g.rec=Rec(g.c);print(g.c.n,flush=True)
    g.shell();g.tails();T('shell, tails');g.beasts();T('dolphins');g.boytail();g.babytail();r.mark('mother');g.body();r.mark('boy');g.body2();r.mark('baby');g.body3();T('bodies')
    g.ridge();locks(g,g.m);crop(g,g.b,g.K['boy'][2],24);crop(g,g.i,g.K['baby'][2],16,3,r=.0095,seed=5);lids(g,g.m,g.J);lids(g,g.b,g.K['boy'][2]);lids(g,g.i,g.K['baby'][2]);r.mark('crisp');g.c.crisp(1.,.014,.005);g.c.ell((0,0,0),(.43,.030,.43),.004);g.c.floor(-.03);T('hair')
    pickle.dump(r.ops,open(O_+'out/mc_ops.pkl','wb'))
    L=g.M.look(420,450,1040,850,2.);cv2.imwrite(O_+'out/mca.jpg',L[:,:2480]);cv2.imwrite(O_+'out/mcb.jpg',L[:,2480:])
    if st=='mesh':me=g.c.mesh(18000,.18,focus=[(tuple((np.array(g.J['nose'])+np.array(g.J['crown']))/2),.24,1.7)]);save('merchild2',me,O_+'mesh',.014);T('mesh')
    if st=='full':round_(g,'mcr')
    T('done')


