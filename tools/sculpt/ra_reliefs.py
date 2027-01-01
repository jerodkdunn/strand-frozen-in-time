"""The four carved battles on the Royal Artillery Memorial, composed over the rectified photographs: men, guns and horses massed in the round, then pressed into relief.
python ra_reliefs.py <outdir> ra_ne|ra_se|ra_nw|ra_sw   (viewer's right is +x, y up from the ledge, z out of the wall)"""
from dress import *
from gunners import hull
W_=.0039
class Panel:
    def __init__(s,w,h=2.0,px=1300,cell=.0118):
        s.w=w;s.h=h;s.px=px;s.c=Clay((-w/2-.12,-.12,-.16),(w/2+.12,h+.10,1.42),cell,.03);s.g=np.random.default_rng(px+int(w*100));s.kx=w/px
    def p(s,u,v,z=.2):return V((u-s.px/2)*s.kx,(520-v)*W_,z)
    def man(s,u,v,z,k,yaw,P,hat=1,bare=False,lean=(0,0),spine=(0,0,0),head=(0,0,0),coat=True):
        """hips at u,v; k scale; limbs given on the panel (right, up, out)"""
        c=s.c;o=s.p(u,v,z);Q=dict(P);Q['root']=(yaw,*lean);Q['spine']=spine;Q['head']=head
        for q in'LR':Q.setdefault('hand.'+q,(*Q['fore.'+q][:3],0));Q.setdefault('curl.'+q,(25,50,55,60,60))
        old=c.F;c.F=np.full_like(old,1e3);m=Man(c,Q,scale=k,at=(o[0],o[1]-.94*k,o[2]),sub=0,sex='male',age='young',muscle='maxmuscle');J=m.j
        B=m.pad({3:.03,4:.03,5:.026,6:.022 if coat else .002,8:.03,9:.016,10:.018},.02);c.F=np.minimum(gaussian_filter(np.clip(B,-.06,.06),.9),m.body).astype(np.float32)
        # tunic: collar to skirt, belted, cut from the same pattern as the big bronzes and bent with the body
        if hat!=2:
            old2=c.F;c.F=np.full_like(old2,1e3);sh=c.sheet;box_={}
            c.sheet=lambda P,t,k_=0,sub=None:box_.update(P=P,t=t);hull(c,m,hem=.74,ease=.030,flare=.06,nf=5,amp=.014,op=(.03,.02,.12),t=.016,seed=int(u)%9);c.sheet=sh;c.F=old2
            P_=box_['P'][::3,::3];c.sheet(m.trunk(P_.reshape(-1,3)).reshape(P_.shape),.020*k,.012)
        c.folds([(J['lowerarm01.'+q],.12*k,(.5,1,.3),.018) for q in'LR']+[(J['lowerleg01.'+q],.14*k,(1,.5*(1 if q=='L' else -1),.3),.020) for q in'LR']+[((J['upperarm01.'+q]+J['lowerarm01.'+q])/2,.10*k,(1,.6,.2),.016) for q in'LR']+[(m.trunk([[x,1.18,.08]])[0],.15*k,(x*7,-.7,.2),.018) for x in(-.1,.1)]+[(m.trunk([[x,1.2,-.10]])[0],.16*k,(x*7,-.7,.2),.018) for x in(-.1,.1)],.026)
        c.tube(m.trunk([[.180*math.sin(a),1.05,.018+.145*math.cos(a)] for a in np.linspace(0,6.283,21)]),.020*k,.004,2)
        for q in'LR':   # puttees and boots
            a=J['foot.'+q];l=J['lowerleg01.'+q];d=l-a;t=J['toe1-1.'+q]-a;c.tube([a-t*.3,a+t*.5,a+t*1.25],np.array([.05,.055,.045])*k,.02,3);[ring(c,a+d*f,d/np.linalg.norm(d),(.055+.02*f)*k,.010*k,.004) for f in(.25,.4,.55,.7)]
        if hat==1:
            G=m.G['head'];o_=m.at('head',(0,1.700,.045));pr=[(0,.090),(.05,.087),(.082,.072),(.098,.042),(.104,.012),(.126,.0),(.158,-.008)];c.sheet(np.array([[o_+G@V(math.sin(a)*r,h_-.012*(r/.16)**3*math.cos(a)**2,math.cos(a)*r*1.1)*k for r,h_ in pr] for a in np.linspace(0,6.283,49)]),.020*k,.004);c.tube([o_,o_+G@V(0,.05,0)*k],.085*k,.01,2)
        c.F=np.minimum(old,c.F);return m
    def beam(s,a,b,w,t,z0=.2,z1=.2,k=.004):A=s.p(*a,z0);B=s.p(*b,z1);d=B-A;L=np.linalg.norm(d);s.c.ell((A+B)/2,(L/2,w/2,t/2),k,(0,0,0),box=.008) if abs(d[1])<1e-3 else s._bar(A,B,w,t,k)
    def _bar(s,A,B,w,t,k):
        d=B-A;L=np.linalg.norm(d);x=d/L;z=V(0,0,1)-x*x[2];z/=np.linalg.norm(z);y=np.cross(z,x);f=(s.c.off.copy(),s.c.R.copy());s.c.frame((A+B)/2,np.column_stack([x,y,z]));s.c.ell((0,0,0),(L/2,w/2,t/2),k,box=.008);s.c.frame(*f)
    def tube(s,pts,r,k=.01,n=5,**o):s.c.tube([s.p(*q) for q in pts],r,k,n,**o)
    def cloth(s,top,bot,n=6,amp=.035,t=.02,sharp=.6):
        from gunners import pleats
        s.c.sheet(pleats([s.p(*q) for q in top],[s.p(*q) for q in bot],n,amp,30,90,sharp=sharp,start=.25),t,.01)
    def wheel(s,u,v,R,z=.45,sp=12,tilt=.1):
        c=s.c;o=s.p(u,v,z);n=V(math.sin(tilt),0,math.cos(tilt));x=V(math.cos(tilt),0,-math.sin(tilt));A=np.linspace(0,6.283,49);c.tube([o+(x*math.cos(a)+V(0,math.sin(a),0))*R for a in A],.036,.004,1,flat=1.6,axis=tuple(n));c.tube([o-n*.06,o+n*.10],[.09,.07],.004,2)
        for i in range(sp):a=6.283*i/sp;d=x*math.cos(a)+V(0,math.sin(a),0);c.tube([o+d*.05,o+d*R],[.026,.018],.003,1)
    def ground(s,pts,r=.12):s.tube(pts,r,.03)
    def bags(s,u0,u1,v0,v1,z=.3):
        for r,v in enumerate(np.arange(v1,v0,-24)):
            for u in np.arange(u0+(r%2)*22,u1,46):s.c.ell(s.p(u+s.g.normal()*3,v+s.g.normal()*2,z+s.g.normal()*.02),(.095,.046,.09),.01,(0,0,s.g.normal()*5),box=.03)
    def leaves(s,cs,n,z=.16):
        for _ in range(n):
            u,v,r=cs[s.g.integers(len(cs))];a=s.g.uniform(0,6.28);q=r*math.sqrt(s.g.random());o=s.p(u+q*math.cos(a),v+q*math.sin(a),z+s.g.uniform(-.04,.09));d=s.g.normal(size=3)*V(1,1,.5);d/=np.linalg.norm(d);s.c.tube([o-d*.035,o,o+d*.04],[.010,.028,.006],.004,2,flat=.4,axis=tuple(s.g.normal(size=3)))
    def horse(s,P,head,ear=1,z=.4,k=1.):
        """neck and head seen from the side: P poll-side neck line from withers, head = muzzle point"""
        c=s.c;Q=[s.p(*q,z) for q in P];c.tube(Q,np.linspace(.26,.13,len(Q))*k,.05,5,flat=.7,axis=(0,0,1));a=Q[-1];b=s.p(*head,z+.03);d=b-a;L=np.linalg.norm(d);d/=L;up=V(-d[1],d[0],0)*ear
        c.tube([a-d*.03,a+d*L*.35-up*.02,a+d*L*.7,b],np.array([.13,.125,.085,.072])*k,.03,5,flat=.75,axis=(0,0,1));c.tube([a+d*L*.15-up*.09*k,a+d*L*.35-up*.10*k],[.06,.05],.03,2);c.cut('ell',b+d*.02+up*.01+V(0,0,.05),(.022,.014,.03),.01);c.cut('tube',[b+d*.05-up*.035,b-d*.12-up*.030],.012,.004,2)
        c.ell(a+d*L*.30+up*.055*k+V(0,0,.085*k),(.026,.018,.02),.01);c.tube([a+d*L*.20+up*.08*k+V(0,0,.07),a+d*L*.42+up*.05*k+V(0,0,.09)],.018,.01,2)
        for g in(-.05,.05):c.tube([a+up*.09*k+V(0,0,g),a+up*.17*k-d*.02+V(0,0,g*1.3),a+up*.25*k-d*.05+V(0,0,g)],[.03,.034,.006],.008,3,flat=.6)
        for f in(.45,.75):e=a+d*L*f;c.tube([e+(up*math.cos(t)+V(0,0,1)*math.sin(t)*.78)*np.interp(f,[.45,.75],[.125,.09])*k for t in np.linspace(0,6.283,17)],.012,.003,1)
        for i in range(16):
            t=i/15;j=t*(len(Q)-1);o=Q[int(min(j,len(Q)-2))]*(1-(j-int(min(j,len(Q)-2))))+Q[int(min(j,len(Q)-2))+1]*(j-int(min(j,len(Q)-2)));n=(Q[-1]-Q[0]);n=V(-n[1],n[0],0)/np.linalg.norm(n)*ear;h=np.interp(t,[0,1],[.22,.12])*k;c.tube([o+n*h,o+n*(h+.06)-V(.05*ear,.0,-.05),o+n*(h-.02)-V(.12*ear,.03,-.10)],[.02,.034,.006],.006,3)
    def finish(s,sq=.34,tris=9000,cavity=.30):
        c=s.c;X,Y=[(np.arange(c.n[i])*c.c+c.lo[i]) for i in(0,1)];h=s.h;c.F=np.maximum(c.F,np.maximum(np.abs(X)[:,None,None]-s.w/2,np.maximum(-Y-.01,Y-h)[None,:,None])).astype(np.float32)
        c.ell((0,h/2,-.10),(s.w/2,h/2+.005,.10),.0,box=.006)
        d=Clay((c.lo[0],c.lo[1],-.24),(c.lo[0]+(c.n[0]-1)*c.c,c.lo[1]+(c.n[1]-1)*c.c,.42),c.c,.03);z=np.arange(d.n[2])*d.c+d.lo[2];G=np.zeros(d.F.shape,np.float32)
        zz=(np.arange(c.n[2])*c.c+c.lo[2]);c.F=np.maximum(c.F,(zz-.97)[None,None]).astype(np.float32);fl=lambda e:np.where(e>0,np.where(e<E1,(-1+np.sqrt(1+4*A1*np.maximum(e,0)))/(2*A1)*sq,.3+(e-E1)*sq/1.35),e*sq/.6);A1=.35*sq/.3;E1=.3/sq*1.35;Zf=fl(zz)
        for j,y in enumerate(Y[:d.n[1]]):    # lean with the battered wall, and flatten the near half more than the far; surfaces are carried over exactly, so no terraces
            S=c.F[:d.n[0],j];a,b=S[:,:-1],S[:,1:];cr=(a<0)!=(b<0);zc=np.where(cr,Zf[None,:-1]+(Zf[1:]-Zf[:-1])[None]*(a/np.where(cr,a-b,1)),np.inf);up=np.minimum.accumulate(zc[:,::-1],1)[:,::-1];up=np.pad(up,((0,0),(0,2)),constant_values=np.inf);dn=np.maximum.accumulate(np.where(cr,zc,-np.inf),1);dn=np.pad(dn,((0,0),(1,1)),constant_values=-np.inf)
            q=z+.095*(y-1.0);e=np.where(q>0,q/sq*(1+.35*np.clip(q/.3,0,1)),q/sq*.6);k=np.clip((e-c.lo[2])/c.c,0,c.n[2]-1.001);i0=k.astype(int);f=(k-i0).astype(np.float32);g=S[:,i0]*(1-f)+S[:,i0+1]*f;h=zc[:,i0];qq=q[None]
            U_=np.where(h>qq,np.minimum(h,up[:,i0+1]),up[:,i0+1])-qq;D_=qq-np.where(h<=qq,h,dn[:,i0]);G[:,j]=np.sign(g)*np.minimum(np.abs(g),np.minimum(np.abs(U_),np.abs(D_)))
        d.F=G;Z=z[None,None,:]+.095*(Y[:d.n[1]][None,:,None]-1);d.F=np.maximum(d.F,-.035-Z).astype(np.float32);d.F=gaussian_filter(d.F,.75);d.crisp(1.5,.028,.011);return d.mesh(tris,cavity,keep=lambda p:p[:,2]+.095*(p[:,1]-1)>-.028)
A=lambda al,fl,ar,fr,tl,sl,tr,sr:{'arm.L':al,'fore.L':fl,'arm.R':ar,'fore.R':fr,'thigh.L':tl,'shin.L':sl,'thigh.R':tr,'shin.R':sr}
def ra_nw():
    s=Panel(5.36);g=s.g     # the gun team breaking down: wheel, plunging horses, a man hauling
    s.ground([(20,505,.12),(300,490,.2),(650,500,.25),(980,490,.2),(1290,500,.15)],.13);s.ground([(930,470,.1),(1000,340,.1),(1100,330,.1)],.20)
    s.tube([(10,330,.1),(60,230,.18),(90,140,.12)],[.09,.06,.02]);s.tube([(25,400,.2),(70,300,.2),(115,230,.2)],[.08,.06,.05]);s.c.ell(s.p(105,250,.25),(.09,.10,.08),.01);[s.beam((40+i*22,335+i*12),(150-i*8,390-i*30),.05,.06,.25,.3) for i in range(4)]
    s.beam((60,490),(190,430),.12,.10,.4,.5);s.wheel(395,365,.55,.42,14);s.beam((230,360),(395,280),.11,.08,.6,.65)
    s.beam((430,130),(690,265),.13,.12,.25,.35);s.beam((410,155),(520,65),.10,.08,.2,.25);s.beam((210,60),(300,140),.10,.08,.12,.15);s.tube([(280,140,.1),(330,190,.15),(420,200,.15)],[.16,.18,.12],.05);[s.tube([(270+40*i,60+8*i,.1),(300+38*i,40+14*i,.16),(330+36*i,75+10*i,.12)],[.04,.05,.02]) for i in range(5)]
    s.man(170,395,.55,.86,50,A((.9,-.2,.4),(.9,.3,.3),(.6,-.6,.6),(.95,.1,.4),(.8,-.5,.5),(-.3,-1,.1),(-.3,-1,.3),(-.6,-.8,.0)),lean=(0,-14),spine=(0,-22,0))
    # leading horses thrown back, their riders down along the necks
    s.tube([(620,120,.3),(720,110,.35),(870,85,.3)],[.13,.17,.12],.05);s.horse([(850,200),(905,130),(915,80)],(1020,55),1,.32,.95);s.horse([(950,240),(1010,150),(1040,90)],(1135,65),1,.5,1.0);s.tube([(560,190,.3),(640,150,.3),(700,230,.35)],[.10,.14,.10],.04)
    s.horse([(720,190),(690,140),(650,120)],(635,95),-1,.25,.55);s.man(790,235,.62,.80,80,A((.5,-.6,.5),(.7,.3,.4),(-.6,-.6,.4),(-.9,-.3,.3),(-.8,-.5,.4),(-.7,-.7,.1),(-.6,-.8,.3),(-.8,-.6,.1)),hat=0,lean=(0,-30),spine=(0,-10,0))
    s.tube([(560,340,.5),(620,290,.55),(690,225,.55)],[.075,.09,.10],.02);s.tube([(850,235,.6),(960,175,.6),(1090,230,.5)],.022,.004,4)
    # wheeler down under his rug
    s.tube([(700,300,.35),(830,285,.45),(960,300,.4)],[.24,.30,.22],.06);s.cloth([(690,245,.62),(790,205,.82),(890,220,.82),(990,245,.62)],[(640,390,.72),(740,415,.95),(850,430,.98),(915,470,.7)],7,.05,.022);s.tube([(560,440,.55),(620,460,.6),(700,400,.6),(760,350,.6)],[.05,.045,.05,.08],.02);s.tube([(840,430,.5),(870,460,.55),(930,480,.5)],[.09,.06,.05],.02);s.tube([(500,320,.5),(545,350,.55),(580,380,.55)],[.10,.10,.07],.03)
    s.tube([(980,275,.7),(1060,262,.72),(1130,255,.75)],.026,.004,4)
    s.man(1185,365,.60,.98,-8,A((.95,-.15,.2),(.7,-.6,.4),(-1,.12,.25),(-1,.05,.2),(.75,-.75,.3),(.15,-1,-.1),(-.85,-.6,.4),(-.75,-.75,.0)),lean=(0,6),head=(-28,4,0));s.beam((990,300),(1110,300),.10,.08,.35,.35)
    for i in range(7):s.beam((40+g.uniform(0,250),350+g.uniform(0,120)),(100+g.uniform(0,250),400+g.uniform(0,90)),.05,.05,.3,.35)
    return s.finish(tris=15000)
def ra_ne():
    s=Panel(5.36);g=s.g     # the heavy howitzer in its pit
    s.ground([(20,505,.12),(300,495,.2),(650,500,.2),(1000,500,.2),(1290,500,.15)],.10)
    s.beam((0,95),(190,190),.42,.10,.05,.08);s.tube([(230,0,.05),(228,120,.08),(225,250,.1)],[.05,.05,.05]);s.tube([(110,60,.1),(240,100,.12)],.035)
    # tarpaulin and sheerlegs
    s.cloth([(560,75,.30),(610,45,.34),(655,18,.34),(690,60,.3)],[(530,320,.42),(580,320,.48),(690,205,.48),(830,250,.36)],3,.03,.02);s.tube([(655,15,.36),(740,170,.4),(830,245,.4)],.022);s.tube([(655,15,.36),(520,90,.36),(370,130,.33)],.022);s.beam((672,215),(680,400),.10,.09,.5,.5);s.beam((700,190),(860,430),.05,.06,.55,.5)
    # breech and cradle, the layer's wheel, long barrel run down to the right
    s.tube([(400,190,.3),(450,150,.35),(505,155,.35)],[.20,.24,.20],.03);s.wheel(545,205,.17,.58,4);s.tube([(380,210,.4),(420,160,.45),(490,130,.42)],.04);s.beam((490,170),(500,330),.09,.10,.5,.5)
    s.tube([(690,180,.35),(800,235,.42),(960,330,.45)],[.13,.15,.17],.01,2);s.tube([(900,295,.45),(915,304,.45)],.20,.004,1);s.tube([(790,228,.42),(806,237,.42)],.18,.004,1);s.beam((1000,275),(1095,205),.12,.10,.5,.55);s.tube([(860,200,.3),(960,240,.35),(1080,200,.4)],.02);s.beam((470,365),(645,385),.13,.12,.5,.5)
    s.bags(490,660,410,500,.28);s.bags(690,950,440,500,.25);s.tube([(660,415,.3),(800,430,.35),(960,470,.3)],[.10,.10,.06],.03)
    L=(.9,-.1,.4)
    s.man(285,300,.42,.92,55,A((.8,.05,.5),(1,.25,.2),(.7,-.3,.5),(1,.2,.3),(.25,-1,.2),(-.1,-1,0),(-.15,-1,.1),(-.2,-1,-.1)),hat=0,lean=(0,-6),head=(0,0,0))
    s.man(400,320,.30,.92,30,A((.9,.1,.4),(1,.3,.2),(-.2,-.9,.4),(.7,-.3,.5),(.2,-1,.2),(0,-1,0),(-.1,-1,.1),(-.1,-1,-.1)),hat=0,spine=(0,-8,0))
    s.man(205,420,.70,.98,115,A((.8,-.3,.4),(.9,.2,.2),(.5,-.6,.6),(.9,0,.4),(.6,-.75,.4),(-.4,-1,.1),(-.1,-1,.3),(-.5,-.9,.0)),lean=(0,-26),spine=(0,-14,0))
    s.man(85,405,.50,.95,70,A((.8,-.3,.4),(.9,.2,.2),(.3,-.8,.5),(.8,-.1,.5),(.5,-.8,.4),(-.1,-1,.1),(-.1,-1,.2),(-.3,-1,.0)),spine=(0,-14,0))
    s.man(420,420,.66,.90,60,A((.7,-.5,.5),(.9,.1,.3),(.5,-.7,.5),(.8,-.1,.5),(.8,-.4,.5),(-.2,-1,.1),(.3,-.9,.4),(-.4,-.9,.0)),lean=(0,-20),spine=(0,-14,0),hat=0)
    # a man lying at the foot of the piece, another peering through
    s.man(790,405,.55,.90,10,A((.6,-.4,.6),(-.4,.0,.8),(-.7,-.2,.6),(.2,-.1,.9),(.95,-.12,.3),(.9,-.25,.1),(.9,-.05,.3),(.85,-.35,.2)),hat=0,lean=(0,82));s.man(715,350,.22,.80,-20,A((.5,-.8,.3),(-.3,-.3,.8),(-.5,-.8,.3),(.3,-.3,.8),(.1,-1,.1),(0,-1,0),(-.1,-1,.1),(0,-1,0)))
    # the crew on the right, heaving
    s.man(1165,345,.42,1.0,-55,A((.4,-.8,.4),(-.6,-.5,.5),(-.8,-.4,.4),(-.95,.1,.3),(.4,-1,.2),(.3,-1,-.1),(-.3,-1,.3),(.1,-1,-.1)),lean=(0,-16),spine=(0,-14,0))
    s.man(1160,435,.72,1.0,-75,A((-.6,-.5,.6),(-1,.15,.3),(-.8,-.2,.5),(-1,.25,.2),(-.5,-.75,.5),(.5,-.9,0),(-.8,-.5,.4),(.1,-1,.1)),lean=(0,-34),spine=(0,-14,0),head=(0,20,0))
    s.man(1265,370,.35,.95,-40,A((.5,-.8,.3),(-.3,-.6,.6),(-.6,-.6,.4),(-.8,.1,.5),(.2,-1,.2),(.2,-1,-.1),(-.1,-1,.3),(.1,-1,-.1)))
    s.beam((1005,155),(1120,170),.05,.05,.12,.12);s.beam((1065,60),(1125,165),.03,.04,.1,.1);s.tube([(1180,190,.12),(1215,110,.14),(1290,95,.14)],.035);[s.beam((1210,170+22*i),(1295,170+22*i),.06,.06,.14,.14) for i in range(7)]
    return s.finish(tris=15000)
def ra_se():
    s=Panel(1.70,px=480);g=s.g     # gun hidden under leaves, stretcher-bearers below
    s.ground([(10,505,.12),(240,500,.2),(470,505,.15)],.10);s.leaves([(90,130,55),(150,190,50),(200,110,70),(290,80,75),(330,110,60),(380,170,55),(190,250,45),(250,60,50),(110,90,50)],520)
    s.beam((105,60),(255,250),.16,.14,.26,.36);s.beam((175,50),(330,240),.14,.13,.26,.36);s.tube([(118,55,.38),(265,240,.46)],.03);s.tube([(235,215,.42),(300,250,.45),(350,260,.42)],[.12,.15,.12],.02);s.beam((270,190),(250,260),.10,.09,.5,.5)
    s.tube([(20,330,.2),(45,270,.25),(100,240,.25)],[.10,.08,.05]);s.tube([(20,300,.3),(60,310,.3),(115,290,.3)],[.09,.08,.04]);s.beam((0,390),(130,385),.10,.12,.4,.4);s.beam((0,440),(150,480),.11,.12,.5,.55);s.beam((0,415),(90,430),.07,.08,.35,.35);s.beam((110,350),(80,400),.08,.09,.45,.45)
    s.man(300,355,.50,1.0,200,A((-.7,-.5,.4),(-.5,-.8,.3),(.8,-.3,.4),(.5,-.8,.3),(-.4,-.9,.3),(-.4,-1,0),(.4,-.9,.3),(.5,-.9,0)),lean=(0,-24),spine=(0,-14,0))
    s.man(425,360,.45,.95,-30,A((.6,-.7,.3),(-.3,-.3,.8),(-.7,-.6,.3),(-.8,-.1,.4),(.3,-1,.2),(.2,-1,0),(-.2,-1,.2),(0,-1,0)),spine=(0,-12,0))
    s.man(270,440,.80,.95,60,A((.6,-.5,.6),(.5,-.6,.5),(-.4,-.6,.7),(.2,-.8,.5),(.8,-.4,.4),(.1,-1,.1),(.3,-.8,.5),(-.6,-.8,0)),hat=0,lean=(0,-40),spine=(0,-16,0))
    s.beam((350,410),(470,500),.05,.06,.8,.75);s.beam((130,380),(250,340),.03,.04,.6,.6);s.c.ell(s.p(370,440,.75),(.10,.12,.09),.01);return s.finish(tris=7500,cavity=.24)
def ra_sw():
    s=Panel(1.70,px=480);g=s.g     # signallers in the ruins of a wood
    s.ground([(10,505,.15),(240,495,.25),(470,505,.2)],.12)
    s.tube([(300,60,.25),(345,190,.3),(370,280,.3)],[.09,.12,.13],.02);s.tube([(318,20,.25),(322,90,.26)],[.05,.07],.02);s.tube([(350,140,.25),(385,85,.27),(460,55,.24)],[.07,.055,.03],.02);s.tube([(395,120,.12),(385,170,.12),(420,250,.12)],.03);s.tube([(10,30,.2),(60,95,.25),(140,150,.25)],[.04,.06,.06],.02);s.tube([(0,170,.22),(60,165,.25),(120,190,.25)],[.05,.055,.05],.02);s.tube([(10,130,.2),(70,100,.22)],.035,.02)
    s.man(210,290,.42,1.02,0,A((.5,-.8,.3),(-.7,.0,.6),(-.5,-.8,.3),(.6,.05,.7),(.15,-1,.1),(.05,-1,0),(-.15,-1,.1),(-.05,-1,0)))
    s.beam((85,205),(300,300),.04,.05,.66,.7);s.tube([(20,480,.2),(35,360,.25),(110,250,.3)],[.05,.05,.05],.01)
    s.man(120,390,.55,.95,30,A((.6,-.5,.5),(.9,.2,.3),(-.2,-.8,.5),(.6,.1,.7),(.7,-.4,.5),(-.1,-1,.1),(-.4,-.7,.5),(-.2,-1,-.1)),lean=(0,-14),spine=(0,-14,0),hat=0)
    s.man(250,425,.70,.98,-15,A((.6,-.6,.5),(-.2,-.2,.9),(-.5,-.7,.5),(.4,.0,.9),(.8,-.3,.5),(-.1,-1,.1),(-.6,-.3,.7),(-.2,-1,.1)),spine=(0,-14,0))
    s.cloth([(285,250,.60),(340,250,.7),(440,280,.6)],[(280,390,.75),(330,420,.85),(370,440,.8)],4,.035,.02);s.beam((440,270),(350,450),.05,.06,.75,.8);s.beam((390,400),(480,395),.10,.10,.4,.4);s.beam((420,300),(475,310),.12,.10,.3,.3);s.tube([(440,230,.4),(455,310,.4)],.04)
    for i in range(9):s.beam((20+g.uniform(0,380),440+g.uniform(0,50)),(70+g.uniform(0,380),450+g.uniform(0,45)),.05,.05,.35,.4)
    return s.finish(tris=7500,cavity=.24)
if __name__=='__main__':
    for k in sys.argv[2:]:save(k,globals()[k](),sys.argv[1],.03)
