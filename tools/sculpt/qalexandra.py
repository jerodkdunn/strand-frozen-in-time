"""The Queen Alexandra Memorial's bronze group (Alfred Gilbert, 1932): Love enthroned and crowned behind, her cloak spread wide over a young figure
who stands before her with open arms (her light shift is carried up over the breast here); Faith and Hope crouch either side, bowed and wreathed. Set out on points measured from two photographs.
Local axes: x to the viewer's right, y up from the plinth's top, z towards the street."""
from dress import *
def loft(G,nu=90,nv=48,nf=9,amp=.02,ph=0.,grow=.6,sharp=.75,fan=0.,end=0.,seed=1,var=.5,push=None):
    """cloth through guide lines (each a polyline from its top to its foot), with folds that run down the guides"""
    K=[np.array(g,float) for g in G];rows=[]
    for g in K:
        q=spline(g,10);d=np.concatenate([[0],np.cumsum(np.linalg.norm(np.diff(q,axis=0),axis=1))]);rows.append(np.array([np.interp(np.linspace(0,d[-1],nv),d,q[:,i]) for i in range(3)]).T)
    R=np.array(rows);P=np.zeros((nu,nv,3))
    gap=np.concatenate([[0],np.cumsum(np.linalg.norm(np.diff(R,axis=0),axis=2).mean(1)+.01)]);gap/=gap[-1];ui=np.interp(np.linspace(0,1,nu),gap,np.arange(len(gap)))   # folds evenly spaced over the cloth, however the guides lie
    for j in range(nv):q=spline(R[:,j],12);t=ui*12;P[:,j]=np.array([np.interp(t,range(len(q)),q[:,i]) for i in range(3)]).T
    if push:P=over(push[0],P,push[1],push[2])
    du=np.gradient(P,axis=0);dv=np.gradient(P,axis=1);N=np.cross(dv,du);N/=np.linalg.norm(N,axis=2,keepdims=True)+1e-9
    u=np.linspace(0,1,nu)[:,None];v=np.linspace(0,1,nv)[None];g=np.random.default_rng(seed);w=sum(a*np.sin(6.283*f*u+p) for a,f,p in zip((.35,.25,.15),(1.3,2.7,4.1),g.random(3)*6.28))*var
    x=math.pi*nf*(u+w/nf+fan*(v-.5)*u/nf)+ph;f=np.abs(np.sin(x))**sharp-.62;f=f+.35*(np.abs(np.sin(2.3*x+1.1+1.5*v))**sharp-.6);return P+N*(amp*(grow+(1-grow)*v)*f)[...,None]*(1-end*np.clip((v-.72)/.22,0,1))[...,None]
def over(c,P,F,d=.014,far=.16,n=3):
    """keep cloth outside the body it covers, then let it settle"""
    sh=P.shape;Q=P.reshape(-1,3).copy()
    for _ in range(n):a=c.at(F,Q);g=c.grad(F,Q,c.c*3);Q=Q+g*np.clip(d-a,0,far)[:,None]
    P=Q.reshape(sh);P[:,1:-1]=.25*P[:,:-2]+.5*P[:,1:-1]+.25*P[:,2:];P[1:-1]=.15*P[:-2]+.7*P[1:-1]+.15*P[2:];return P
def mir(G):return [[(-x,y,z) for x,y,z in g] for g in G[::-1]]
def sit(P,root,scale,turn=0,**sh):
    """where to put a posed body so that its hips come to root"""
    v=shaped(**sh);v=(v-[0,v[base()[1]].reshape(-1,3)[:,1].min(),0])*scale;q=pose(v,P,only={});return tuple(np.array(root)-rot(turn)@q['root'])
def put(c,F,k=.01):
    h=np.maximum(k-np.abs(c.F-F),0)/k;c.F=(np.minimum(c.F,F)-h*h*k*.25).astype(np.float32)
def leaves(c,ctr,R,n,r,seed,up=(0,1,0),band=.03):
    """a wreath: overlapping leaves and roses round a ring"""
    g=np.random.default_rng(seed);R_=between(V(0,1,0),V(*up))
    for i in range(n):
        a=6.283*(i+g.random()*.6)/n;d=R_@V(math.cos(a),0,math.sin(a));p=np.array(ctr)+d*R*(1+.10*g.random())+R_@V(0,(g.random()-.5)*band,0);t=R_@V(-math.sin(a),(g.random()-.5)*1.4,math.cos(a));q=p+t*r*1.7+d*r*(.2+.9*g.random())
        c.tube([p-t*r*.4,seg(p,q,.5)+d*r*.35,q],np.array([.35,.62,.06])*r,.0015,3,flat=.4,axis=d)
        if i%4==0:
            for h in range(3):c.ell(p+d*r*(.35+.22*h),(r*(.62-.15*h),)*2+(r*.22,),.0012,(math.degrees(math.atan2(d[0],d[2])),math.degrees(math.asin(d[1])),0))
# the solved camera of the frontal photograph (1920 px wide), in the group's own axes: folds are traced in it and laid on the clay
EYE=np.array([.4172,1.6342,15.6067]);AX=np.array([[.99933,-.00265,-.03655],[.0051,.99775,.06688],[-.03629,.06702,-.99709]]);FP=3365.72;PP=(917.46,536.61)
def way(p):
    p=np.atleast_2d(np.asarray(p,float));return np.stack([(p[:,0]-PP[0])/FP,-(p[:,1]-PP[1])/FP,np.ones(len(p))],1)@AX
def px(*q):
    """picture point x,y at depth z"""
    d=way([q[:2]])[0];return tuple(EYE+d*((q[2]-EYE[2])/d[2]))
def lay(c,P,n=5):
    """where the traced points of the picture meet the clay"""
    P=spline(np.array([(a,b,0) for a,b in P],float),n)[:,:2];d=way(P);d/=np.linalg.norm(d,axis=1,keepdims=True);t=((.55-EYE[2])/d[:,2]);ok=np.zeros(len(t),bool)
    for _ in range(160):v=c.at(c.F,EYE+d*t[:,None]);ok|=v<.002;t=np.where(ok,t,t+np.clip(v*.8,.001,.04))
    z=(EYE+d*t[:,None])[:,2];ok&=z>-.35
    if ok.sum()<.55*len(ok):return None
    i=np.arange(len(t));a,b=i[ok][0],i[ok][-1]+1;i,t,d,ok=i[a:b],t[a:b],d[a:b],ok[a:b];t=np.interp(i,i[ok],t[ok]);t[1:-1]=.25*t[:-2]+.5*t[1:-1]+.25*t[2:];return EYE+d*t[:,None]
def fold(c,P,w,h,groove=False,ends=(.25,.35)):
    """a fold (or the hollow between two) along a traced line: half-width w, height h"""
    Q=lay(c,P)
    if Q is None:return
    g=c.grad(c.F,Q,c.c*3);d=way([P[0]])[0];d/=np.linalg.norm(d);g=g-d*.5;g/=np.linalg.norm(g,axis=1,keepdims=True);e=np.linspace(0,1,len(Q));e=np.minimum(1,np.minimum(ends[0]+e*6,ends[1]+(1-e)*4))
    h=h*1.15;c.tube(Q+g*((w-h*e) if groove else (h*e-w))[:,None],w*(.55+.45*e),w*.6,1,sub=groove)
def queen(c):
    P={'root':(0,-4,0),'spine':(0,-14,3),'neck':(2,-14,0),'head':(8,-12,-3),'arm.L':(.93,-.16,.04),'fore.L':(.93,-.30,.02),'arm.R':(-.93,-.16,.04),'fore.R':(-.93,-.30,.02),'thigh.L':(.30,-.22,.93),'shin.L':(.06,-1,.06),'thigh.R':(-.30,-.22,.93),'shin.R':(-.06,-1,.06)}
    sh=dict(sex='female',age='young',muscle='averagemuscle');s=1.2;m=Man(c,P,scale=s,at=sit(P,(-.005,1.26,-.37),s,**sh),**sh);put(c,np.where(np.isin(m.L,[9,10]),1e3,m.pad({3:.02,4:.03,5:.03,6:.02,8:.03},.02)),.02);put(c,np.where(np.isin(m.L,[7,9,10]),1e3,m.body),.004);return m
def girl(c):
    P={'spine':(0,2,-3),'neck':(4,-6,-9),'head':(8,-16,-15),'arm.L':(.93,-.40,.04),'fore.L':(.99,.0,.10),'hand.L':(.9,-.35,.25),'arm.R':(-.92,-.42,.06),'fore.R':(-.995,.02,.05),'hand.R':(-.9,-.35,.25),'curl.L':(20,45,50,55,60),'curl.R':(20,45,50,55,60),'thigh.L':(.03,-1,.05),'shin.L':(-.03,-1,.0),'thigh.R':(-.03,-1,.10),'shin.R':(.03,-1,-.02)}
    sh=dict(sex='female',age='young',muscle='averagemuscle')
    s=.94;m=Man(c,P,scale=s,at=sit(P,(.012,1.165,.03),s,**sh),**sh);put(c,np.where(np.isin(m.L,[8,9,10]),1e3,m.body),.004)
    sh_=gaussian_filter(np.clip(np.where(np.isin(m.L,[8,9,10]),.05,m.body),-.05,.05),.032/c.c)-.020;put(c,np.where(np.isin(m.L,[3,4]),sh_,1e3).astype(np.float32),.012)
    # a plain shift over the breast
    T=lambda *p:m.trunk([p])[0]
    for i in range(7):x=-.075+.025*i;c.score([T(x*.9,1.31,.12),T(x*1.15,1.20,.14),T(x*.8,1.06,.13),T(x*.95,.99,.13)],.014,.005,.004,ridge=True)
    return m
def maid(c):
    P={'root':(24,-4,-2),'spine':(18,-22,-9),'neck':(2,-50,-30),'head':(-8,-30,-24),'arm.R':(-.93,-.36,-.02),'fore.R':(-.56,-.72,.42),'hand.R':(-.55,-.5,.65),'curl.R':(20,40,45,50,55),'arm.L':(.30,-.74,.62),'fore.L':(.48,-.40,.72),'hand.L':(.7,-.2,.6),'curl.L':(20,40,45,50,55),'thigh.R':(-.22,.06,.97),'shin.R':(-.06,-1,-.06),'thigh.L':(.66,.16,.74),'shin.L':(.02,-1,.04)}
    sh=dict(sex='female',age='young',muscle='averagemuscle');s=1.08;m=Man(c,P,scale=s,at=sit(P,(-.95,.50,-.18),s,**sh),**sh);b=np.isin(m.L,[9,10]);put(c,np.where(b,1e3,m.pad({3:.010,4:.014,8:.014,5:.001},.012)),.008);put(c,np.where(b,1e3,m.body),.004);return m
def shroud(c,m,pts,r,k=.006,flat=.5):
    for P in pts:c.tube([m.at('head',p) for p in P],r,k,6,flat=flat,axis=m.G['head']@V(0,0,1))
def group(cell=.009,tris=22000,stage=9):
    c=Clay((-1.53,-.02,-.72),(1.53,2.36,.56),cell,.02);half=c.F.copy()
    # ---- one crouching figure, then its mirror image
    w=maid(c);J=w.j
    for a in('head','upperarm01.R','upperarm01.L','lowerarm01.R','lowerarm01.L','wrist.R','wrist.L','lowerleg01.R','lowerleg01.L'):print(a,J[a].round(2))
    c.ell((-.82,.20,-.04),(.24,.22,.20),.03)
    for a,b in(((-1.02,.27,.08),(.13,.24,.20)),((-.70,.28,.12),(.16,.24,.20))):c.ell(a,b,.04)
    for P,q in(([(754,892,-.02),(736,905,.02),(720,930,.07)],[.085,.092,.070]),([(712,930,.08),(690,955,.14),(662,984,.21)],[.056,.050,.034])):c.tube([px(*a) for a in P],q,.03,5)
    wb=np.where(np.isin(w.L,[9,10]),.3,w.body)
    S=[[(716,1004,-.22),(700,1034,-.20),(694,1075,-.16),(706,1106,-.10)],[(708,1003,.0),(690,1030,.02),(682,1055,.08),(688,1082,.12),(712,1100,.16),(724,1117,.18)],[(722,988,.06),(717,1000,.20),(700,1025,.22),(696,1055,.25),(703,1085,.25),(722,1116,.26)],[(742,988,.12),(740,1000,.29),(732,1018,.35),(722,1050,.36),(722,1080,.35),(730,1116,.36)],[(752,988,.12),(747,1002,.31),(746,1025,.38),(744,1055,.39),(742,1085,.39),(745,1117,.39)],[(770,988,.12),(766,1006,.22),(765,1045,.30),(768,1070,.33),(765,1095,.35),(762,1118,.38)],[(795,1003,.26),(790,1035,.33),(788,1070,.36),(782,1100,.38),(778,1119,.41)],[(825,996,.29),(822,1015,.38),(812,1060,.39),(803,1095,.41),(798,1120,.42)],[(838,1000,.24),(838,1025,.32),(834,1070,.36),(828,1105,.38),(820,1120,.40)],[(842,1006,.05),(845,1040,.10),(844,1075,.14),(842,1100,.18),(838,1118,.22)],[(842,1006,-.20),(846,1040,-.18),(845,1075,-.15),(842,1112,-.10)]]
    c.sheet(loft([[px(*p) for p in g] for g in S],150,70,9,.013,.5,.5,.62,1.,seed=3,push=(c,wb,.020)),.028,.02)
    # the scarf she gathers: from the outer hand across her knees, round her head and up into the lap
    B=[[(652,1004,.25),(700,1002,.33),(735,996,.39),(775,1001,.41),(815,993,.41),(850,978,.40),(878,958,.38),(895,922,.34),(897,885,.28),(890,858,.17)],[(650,997,.26),(700,992,.35),(740,985,.41),(780,986,.43),(815,973,.43),(850,958,.43),(872,938,.40),(887,910,.35),(887,885,.28),(877,857,.17)],[(655,984,.22),(700,979,.27),(740,975,.32),(780,969,.36),(808,956,.37),(840,938,.37),(862,924,.33),(877,906,.28),(872,884,.22),(862,862,.13)]]
    c.sheet(loft([[px(*p) for p in g] for g in B],50,110,3,.006,.3,.6,.62,.5,end=1,seed=5,push=(c,wb,.018)),.014,.012)
    # the sleeve slipped from the shoulder, and the bodice gathered under the breast
    for P,k,h in(([(726,893),(718,908),(711,926),(712,942),(719,945)],3.6,.014),([(732,897),(724,913),(719,930),(721,943)],3.2,.012),([(738,903),(732,918),(726,934),(723,944)],3.0,.010),([(748,911),(742,922),(734,932),(728,937)],2.6,.008),
      ([(737,936),(740,950),(750,959),(763,958),(774,949),(780,930)],2.8,.012),([(783,928),(784,944),(777,959),(762,967),(742,971)],2.6,.011),([(734,934),(729,950),(718,966),(704,977)],2.8,.011),([(741,955),(732,965),(720,973)],2.2,.008),([(786,940),(787,955),(781,969)],2.4,.009),([(790,928),(794,945),(792,962)],2.2,.007),([(768,968),(752,973),(735,975)],2.,.007),([(764,902),(754,913),(745,924),(740,934)],2.2,.006)):fold(c,P,k*.0044,h)
    for P in([(759,879),(761,888),(762,897),(760,906),(753,914),(746,922),(741,931)],[(762,898),(768,906),(774,916),(780,924),(787,930),(796,932)]):
        Q=lay(c,P,4)
        for i,q in enumerate(Q if Q is not None else []):c.ell(q,(.011,.010,.009),.0015,(40*i,0,0))
    hh=lambda *p:w.at('head',p);up=w.G['head']@V(0,1,-.10)
    # hair, wreath and small crown
    c.frame(hh(0,1.70,-.005),w.G['head']);c.ell((0,0,0),(.082,.078,.098),.008);c.frame()
    for i in range(22):
        a=i/21*5.0-2.5;p=hh(math.sin(a)*.078,1.69,.0-math.cos(a)*.08);q=hh(math.sin(a)*.088,1.63,-.01-math.cos(a)*.088);c.tube([p,seg(p,q,.5)+w.G['head']@V(.008*math.sin(i*2.1),0,0),q],[.012,.015,.005],.002,3)
    leaves(c,hh(0,1.715,.006),.108,80,.023,4,up,.075);c.frame(hh(0,1.765,.0),w.G['head']);ring(c,V(0,-.02,.0),V(0,1,0),.072,.009,.002);ring(c,V(0,.028,.0),V(0,1,0),.060,.006,.002)
    for i in range(8):a=i*.785;c.tube([(.072*math.cos(a),-.02,.072*math.sin(a)),(.074*math.cos(a),.03,.074*math.sin(a)),(.034*math.cos(a),.062,.034*math.sin(a)),(0,.066,0)],.0062,.002,4)
    c.ell((0,.082,0),(.016,)*3,.002);c.frame()
    # folds traced from the photograph: the scarf
    def group_(L):
        for P,k,h in L:fold(c,P,abs(k)*.0044,h,k<0)
    group_((([(776,992),(800,984),(824,972),(850,962)],-2.2,.012),([(740,980),(775,977),(800,969),(824,955),(850,943)],-2.0,.011),([(660,996),(690,992),(716,982),(745,979)],-1.8,.009),
      ([(658,1003),(690,999),(715,989),(745,983),(780,981),(800,975),(820,963),(845,952),(862,942),(878,925),(888,905),(891,886),(884,868)],2.6,.014),([(690,987),(715,979),(745,976),(775,972),(800,961),(822,948),(846,936),(864,925)],2.2,.010),
      ([(716,998),(745,996),(775,999),(800,992),(820,982),(845,970),(868,959),(886,940),(895,915)],2.8,.015),([(868,930),(880,914),(883,896),(877,880),(866,868)],2.2,.010),([(790,1003),(815,997),(835,991),(856,979)],2.0,.009)))
    # the skirt: a swag between the knees, folds fanning from each of them
    group_((([(757,1056),(764,1074),(757,1097)],-4.5,.030),([(708,1040),(711,1062),(711,1088)],-4.0,.026),([(733,1032),(734,1060),(733,1098)],-3.4,.018),([(752,1034),(752,1060),(748,1092)],-3.4,.018),([(774,1016),(768,1027),(770,1036)],-3.2,.014),
      ([(812,1030),(801,1052),(786,1074)],-2.4,.013),([(818,1042),(808,1066),(794,1090),(776,1108)],-2.6,.016),([(823,1050),(814,1074),(804,1094)],-2.2,.013),([(833,1040),(830,1068),(820,1096),(808,1112)],-2.8,.016),
      ([(704,1042),(716,1025),(728,1014),(740,1009),(748,1016),(753,1030),(760,1044),(767,1049),(778,1043),(790,1031),(803,1015),(814,1005)],3.6,.024),([(688,1050),(697,1036),(711,1017),(727,1004),(745,1000),(762,1003),(778,1010),(792,1007),(806,1000)],3.0,.016),([(683,1046),(694,1028),(706,1012),(722,1001)],3.0,.016),
      ([(745,1014),(744,1035),(741,1060),(740,1084)],2.6,.013),([(736,1015),(726,1034),(721,1058),(722,1084),(727,1106)],3.2,.018),([(757,1046),(760,1066),(757,1088),(750,1106)],2.8,.014),([(697,1040),(692,1060),(695,1082),(708,1096)],3.4,.018),([(716,1028),(709,1046),(704,1068),(708,1090)],2.6,.012),
      ([(823,1006),(815,1028),(807,1049),(798,1070),(786,1087),(766,1098),(748,1110),(734,1118)],3.6,.022),([(826,1014),(819,1040),(809,1062),(797,1084),(780,1104),(764,1116)],2.8,.016),([(828,1016),(825,1040),(816,1062),(807,1082),(796,1102),(784,1118)],2.8,.016),([(831,1016),(828,1046),(821,1072),(812,1094),(800,1116)],2.6,.014),([(836,1008),(840,1040),(840,1070),(834,1096),(820,1116)],3.4,.018),
      ([(808,1006),(797,1025),(783,1045),(770,1060)],2.8,.014),([(813,1012),(802,1035),(788,1055),(771,1076)],2.4,.012),([(788,1012),(779,1022),(772,1034)],2.2,.010)))
    # her other hand, closed on a fan of pleats
    for i in range(6):a=.5*i-.2;fold(c,[(842+1.5*i,1000-1.*i),(848+2.2*i,992-1.5*i),(855+2.*i,980+1.2*i)],.0052,.010)
    c.ell((-.83,.02,.12),(.36,.05,.31),.05)
    maidF=c.F.copy();c.F=half
    # ---- the middle two
    q=queen(c);J=q.j
    for a in('head','upperarm01.R','lowerarm01.R','wrist.R','lowerleg01.R'):print('Q',a,J[a].round(2))
    c.ell((0,.72,-.30),(.46,.30,.28),.03,box=.05)
    T=[[(-.50,1.14,-.42),(-.56,.90,-.30),(-.56,.66,-.20),(-.55,.43,-.12)],[(-.43,1.22,-.26),(-.48,1.10,.02),(-.49,.78,.09),(-.50,.43,.12)],[(-.32,1.27,-.22),(-.35,1.22,.14),(-.38,.88,.22),(-.40,.43,.24)],[(-.20,1.27,-.20),(-.20,1.21,.22),(-.22,.88,.27),(-.25,.43,.30)],[(-.09,1.22,-.18),(-.10,1.12,.10),(-.12,.82,.18),(-.14,.43,.25)],[(0,1.18,-.16),(0,1.02,.0),(0,.75,.06),(0,.43,.14)]]
    T=[[(x*.90,y,z) for x,y,z in g] for g in T]
    c.sheet(loft(T+mir(T[:-1]),200,70,11,.010,.2,.5,.62,.6,seed=2,push=(c,np.where(np.isin(q.L,[7,9,10]),.3,q.body),.02)),.014,.014)
    for P,k,h in(([(909,892),(907,925),(907,960),(914,990)],-3.2,.020),([(921,893),(923,930),(924,965),(926,1000)],-2.4,.015),([(932,900),(934,935),(936,970),(939,1003)],-2.8,.018),([(891,900),(892,940),(891,985)],-3.2,.020),
      ([(896,868),(898,892),(900,920),(898,950),(900,972),(908,992),(912,1012)],3.8,.022),([(904,890),(908,882),(914,884),(917,897),(917,925),(916,955),(919,985),(922,1012)],3.0,.018),([(912,878),(920,884),(925,896),(928,922),(930,952),(931,985),(935,1012)],3.0,.018),([(926,876),(933,894),(937,920),(939,950),(941,980),(945,1008)],2.8,.016),([(884,930),(885,955),(882,985),(880,1010)],3.0,.018),([(878,960),(874,985),(872,1012)],2.8,.014),
      ([(880,840),(900,836),(920,838),(932,852),(936,872)],2.6,.012),([(884,846),(904,852),(922,862),(931,878)],2.4,.011)):
        Q=lay(c,P)
        for m_ in(1,-1):
            if Q is None:continue
            A=Q*[m_,1,1];g=c.grad(c.F,A,c.c*3);g[:,2]+=.5;g/=np.linalg.norm(g,axis=1,keepdims=True);w_=abs(k)*.0044;e=np.linspace(0,1,len(A));e=np.minimum(1,np.minimum(.3+e*6,.5+(1-e)*4));c.tube(A+g*((w_-h*e) if k<0 else (h*e-w_))[:,None],w_*(.6+.4*e),w_*.6,1,sub=k<0)
    # the cloak: a shell open to the front, its rim running from the throat over the arm, round the hanging lobe and back to the lap
    rim=[(-.15,1.68,.06),(-.33,1.585,.10),(-.50,1.535,.11),(-.68,1.555,.11),(-.80,1.50,.09),(-.85,1.41,.07),(-.845,1.28,.06),(-.78,1.18,.05),(-.60,1.13,.04),(-.42,1.16,.02),(-.30,1.22,.0)]
    crest=[(-.12,1.985,-.10),(-.32,1.90,-.09),(-.52,1.81,-.07),(-.73,1.69,-.04),(-.865,1.52,-.02),(-.905,1.37,-.02),(-.89,1.22,-.02),(-.81,1.10,-.02),(-.60,1.05,-.04),(-.42,1.08,-.05),(-.28,1.14,-.06)]
    back=[(-.06,1.92,-.36),(-.20,1.86,-.40),(-.38,1.76,-.43),(-.56,1.66,-.46),(-.68,1.52,-.48),(-.72,1.38,-.48),(-.70,1.24,-.48),(-.62,1.14,-.46),(-.48,1.10,-.42),(-.36,1.12,-.36),(-.24,1.16,-.30)]
    G=[]
    for a,m_,b in zip(rim,crest,back):
        a,m_,b=V(*a),V(*m_),V(*b);o=V(-.42,1.42,0);e=a-o;e[2]=0;e/=np.linalg.norm(e)+1e-9;G.append([a-e*.022+V(0,0,-.03),a-e*.004+V(0,0,.012),a+e*.014,seg(a,m_,.5)+e*.022+V(0,0,.022),m_,seg(m_,b,.5)+e*.03,b])
    for g in(G,mir(G)):
        P_=loft(g,150,50,2,.0,0,1);u=np.linspace(0,1,150)[:,None];v=np.linspace(0,1,50)[None];sgn=-1 if g is G else 1
        # folds that run along the cloak, from the throat to the hand and round
        uu=u if g is G else 1-u;f=np.abs(np.sin(math.pi*(4.6*v+.55*np.sin(5*uu+.6)+1.5*uu)))**.62-.62;f=f+.4*(np.abs(np.sin(math.pi*(9.5*v-1.2*uu+.4*np.sin(7*uu))))**.7-.6);o=V(sgn*.42,1.42,-.25);d=P_-o;d/=np.linalg.norm(d,axis=2,keepdims=True);c.sheet(P_+d*(f*.026*np.clip(uu*9,0,1)*np.clip((1-uu)*6,0,1)*np.clip(v*7,0,1))[...,None],.015,.006)
        rr,tt=np.meshgrid(np.linspace(.02,1,40),np.linspace(0,2*math.pi,120),indexing='ij');xs=.41+.40*rr*np.cos(tt);ys=1.43+.33*rr*np.sin(tt);q_=np.hypot(xs-.30,ys-1.02);t_=np.arctan2(ys-1.02,xs-.25);z_=-.47+.10*rr**4+.020*np.abs(np.sin(6.5*t_+2*q_))**.7;c.sheet(np.stack([sgn*xs,ys,z_],-1),.03,.03)
    # veil over the head and down the sides of the neck
    hq=lambda *p:q.at('head',p);c.frame(hq(0,1.69,-.015),q.G['head']);c.ell((0,.004,-.006),(.088,.090,.100),.010);c.frame()
    for g in(-1,1):
        W=[[hq(g*a*.96,1.745,b+.012),hq(g*(a+.012),1.67,b+.004),hq(g*(a+.020),1.59,b-.006),V(g*x1,y1,z1),V(g*x2,y2,z2)] for a,b,x1,y1,z1,x2,y2,z2 in((.056,.062,.105,1.93,.0,.25,1.60,.075),(.074,.040,.135,1.96,-.03,.36,1.72,.05),(.086,.008,.15,1.985,-.07,.44,1.80,-.03),(.086,-.035,.14,2.0,-.12,.42,1.83,-.10),(.064,-.075,.10,2.0,-.20,.34,1.84,-.20))]
        c.sheet(loft(W if g<0 else W[::-1],70,50,4.5,.018,.3,1.,.62,.3,end=1,seed=9),.012,.010)
    # the crown
    c.frame(hq(0,1.752,.004),q.G['head']@rot(0,6,0)*1.06)
    for y,r,t in((-.012,.100,.012),(.010,.103,.011),(.028,.106,.009),(.045,.109,.009),(.064,.112,.010)):ring(c,V(0,y,0),V(0,1,0),r,t,.002)
    for i in range(12):
        a=i*math.pi/6;d=V(math.cos(a),0,math.sin(a));c.tube([d*.103+V(0,.0,0),d*.112+V(0,.035,0),d*.113+V(0,.064,0)],.009,.002,3);c.tube([d*.113+V(0,.064,0),d*.118+V(0,.092,0),d*.116+V(0,.108,0)],[.010,.014,.003],.002,3,flat=.6,axis=d)
        if i%3==0:
            c.tube([d*.110+V(0,.07,0),d*.108+V(0,.108,0),d*.07+V(0,.132,0),V(0,.130,0)],.0085,.002,5);c.tube([d*.125+V(0,.0,0),d*.128+V(0,.15,0)],[.008,.005],.002,2);c.ell(d*.128+V(0,.155,0),(.011,)*3,.001)
        e=V(math.cos(a+.26),0,math.sin(a+.26));c.tube([d*.112+V(0,.03,0),e*.113+V(0,.05,0),e*.108+V(0,.015,0)],.005,.0015,4)
    c.ell((0,.03,0),(.098,.075,.098),.004);c.ell((0,.148,0),(.018,)*3,.002);c.frame();leaves(c,hq(0,1.745,.006),.128,30,.027,6,q.G['head']@V(0,1,0),.018)
    # ---- the girl
    m=girl(c);J=m.j
    for a in('head','upperarm01.R','lowerarm01.R','wrist.R','wrist.L','upperarm01.L'):print('G',a,J[a].round(2))
    X=.015;g_=[]
    for i in range(13):
        a=-2.0+4.0*i/12;s,k=math.sin(a),math.cos(a);g_.append([(X+s*.145,1.265-.03*k,.06+k*.115),(X+s*.170,1.13,.07+k*.135),(X+s*.140,.95,.10+k*.13),(X+s*.130,.72,.12+k*.13),(X+s*.20,.44,.14+k*.17)])
    gP=loft(g_,150,90,11,.024,.4,.35,.62,.5,seed=7,push=(c,np.where(np.isin(m.L,[7,9,10]),.3,m.body),.016));c.sheet(gP,.010,.008)
    # girdle of flowers and the long sash before her
    for i in range(40):
        a=-1.9+3.8*i/39;p=gP[int(i/39*149),1];o_=p-V(X,p[1],.06);p=p+o_/np.linalg.norm(o_)*.008+V(0,.008*math.sin(i*2.4)-.012,0);c.ell(p,(.015,.012,.011),.0015,(math.degrees(a),20*math.sin(i*1.7),0))
    for g in(-1,1):c.tube(V(0,0,.006)+c.skin([(X-.008+g*.020,1.21,.22),(X-.012+g*.030,1.10,.22),(X-.012+g*.026,.95,.23),(X+g*.022,.72,.25),(X+g*.03,.50,.32)]),[.014,.016,.013,.013,.015],.004,8,flat=.6,axis=(0,0,1))
    # hood and long hair
    hg=lambda *p:m.at('head',p);S_=m.G['head'];c.frame(hg(0,1.69,-.012),S_);c.ell((0,.006,-.004),(.088,.094,.104),.008);c.ell((0,-.075,.085),(.052,.070,.060),.012,sub=True);c.frame();put(c,np.where(np.isin(m.L,[1]),m.body,1e3),.002)
    for g in(-1,1):
        tk=lambda x,y,z:m.trunk([[g*x,y,z]])[0]
        W=[[hg(0,1.795,b0),hg(g*a*.72,1.772,b+.01),hg(g*(a+.014),1.70,b+.006),hg(g*(a+.018),1.62,b-.01),hg(g*(a+.008),1.55,b-.03),tk(x1,y1,z1)] for b0,a,b,x1,y1,z1 in((.088,.058,.082,.085,1.33,.105),(.06,.078,.050,.115,1.36,.085),(.02,.090,.008,.13,1.42,.02),(-.03,.084,-.045,.11,1.43,-.04),(-.08,.055,-.090,.05,1.42,-.08))]
        c.sheet(loft(W if g<0 else W[::-1],60,60,5,.011,.3,.3,.62,.3,seed=12),.009,.006)
    for i in range(9):a=-1.2+2.4*i/8;c.ell(m.trunk([[math.sin(a)*.062,1.452-.03*math.cos(a),.02+math.cos(a)*.060]])[0],(.012,.010,.010),.002)
    for sd in'LR':p=m.j['wrist.'+sd]+V(.075*(1 if sd=='L' else -1),-.035,.02);leaves(c,p,.030,12,.026,9 if sd=='L' else 11);c.ell(p,(.036,.034,.034),.004)
    put(c,maidF,.012);put(c,maidF[::-1],.012)
    # ground: loose folds and roses over the step
    gr=np.random.default_rng(5)
    for i in range(16):x=gr.uniform(-.44,.44);y=.445;z=.24+.06*gr.random();a=gr.random()*3.14;d=V(math.cos(a),.0,math.sin(a)*.5)*.06;c.tube([V(x,y,z)-d,V(x,y+.02,z),V(x,y,z)+d],[.006,.016,.004],.006,4,flat=.7,axis=(0,1,0))
    c.floor(0.);c.crisp(.9,.022,.012);return c,(w,q,m)
if __name__=='__main__':
    import time;t=time.time();fine=len(sys.argv)<3;c,(w,q,m)=group(.0062 if fine else float(sys.argv[2]));print('clay',round(time.time()-t))
    if not fine:np.savez(sys.argv[1]+'/qa_clay.npz',F=c.F.astype(np.float16),lo=c.lo,c=c.c)
    else:
        f=[(tuple(map(float,o.at('head',(0,1.66,.07)))),.16,1.9) for o in(q,m,w)];f.append(((-f[2][0][0],)+f[2][0][1:],.16,1.9))
        # the back stands against the wall: no triangles for what nobody sees
        save('qalexandra',c.mesh(24000,.16,focus=f,keep=lambda p:~((p[:,2]<-.50)|(p[:,1]<.012))),sys.argv[1],.014)
