"""George Washington after Houdon, bronze on the lawn of the National Gallery. Pedestal, cameras and the main points of the figure were solved together from six photographs (fit/wash.py);
the anatomical body is led to those points, the clothes are laid on it along pixel paths through the same cameras. x to his left, y up from his soles, z forward, metres."""
from boudwomen import *
from persight import PS
import pickle,time,cv2
ROOT=os.path.normpath(os.path.dirname(os.path.abspath(__file__))+'/../..');SV=json.load(open(ROOT+'/tools/fit/wash.json'))
SC=1.05;SH=dict(sex='male',age='young',muscle='averagemuscle',more={'measure-waist-circ-incr':.55,'measure-hips-circ-incr':.15,'measure-shoulder-dist-decr':.8})
GO={'lowerarm01.R':(-.350,1.262,-.150),'wrist.R':(-.463,1.045,.030),'lowerarm01.L':(.315,1.245,-.085),'wrist.L':(.250,1.452,.085),'lowerleg01.R':(-.143,.555,-.045),'foot.R':(-.098,.110,-.070),'lowerleg01.L':(.066,.560,.118),'foot.L':(.064,.112,.118)}
def strand(c,P,r,k=.001,flat=.65,gn=4,gd=.4,gp=0.,axis=(1,0,0)):
    P=np.array(P,float);w=np.interp(np.linspace(0,1,len(P)),[0,.15,.5,.85,1],[.55,.95,1.,.72,.12])*r;c.tube(P,w,k,4,gn=gn,gd=gd,gp=gp,flat=flat,axis=axis)
def views(c,ns=('202','206','208','207','201')):
    return {n:PS(c,SV['C'][n],SV['SZ'][n],f'{ROOT}/refs/{n}.jpg') for n in ns}
def posed():
    P={'spine':(0,0,0),'neck':(4,2,0),'head':(4,4,0),'foot.R':(-.62,-.42,.62),'foot.L':(.42,-.42,1.),'hand.R':(-.62,-.42,.55,0),'hand.L':(-.10,-.12,1.,0),'curl.R':(30,48,62,70,74),'curl.L':(18,26,30,34,38)}
    P,off=led(P,(.095,1,-.03),(.10,0,1),(-.01,1,-.16),(.22,.17,1),'neck01',(-.075,1.580,-.108),SC,GO,SH,sides={'hand.R':(.1,.75,.55),'hand.L':(-1,0,0)},line=(1,.025,.08));return P,off
def base(cell):
    c=Clay((-.68,-.07,-.44),(.60,1.72,.50),cell,.03);P,off=posed();m=Man(c,P,scale=SC,at=off,**SH);m.P=P;return c,m

def circle(C,ax,r,n=33,a0=0.,a1=6.2832,ref=(0,0,1)):
    ax=nrm(V(*ax));u=V(*ref)-ax*(V(*ref)@ax);u=nrm(u);w=np.cross(ax,u);r=np.broadcast_to(r,2);return np.array([V(*C)+u*math.cos(a)*r[0]+w*math.sin(a)*r[1] for a in np.linspace(a0,a1,n)])
def clothes(c,m,v):
    A=v['202'];J=m.j;X=m.I
    dressed(m,coat=.016,sleeve=.017,breech=.009,boot=.011,gap=None)
    # a full waistcoat over belly and breast
    k=.05;c.ell((-.085,1.17,-.035),(.150,.17,.140),.07);c.ell((-.088,1.36,-.060),(.155,.15,.130),.06);c.ell((-.09,1.02,-.06),(.150,.09,.125),.06);c.ell((-.060,.935,-.045),(.085,.065,.085),.05);B0=c.F.copy()
    # ---- the coat: a shell over the waistcoat, open between its two front edges
    tr=np.isin(m.L,[3,4]);y=X[...,1];cx=np.interp(y,[1.0,1.5],[-.09,-.088]);hull=np.minimum(gaussian_filter(np.clip(np.where(np.isin(m.L,[3,4,2]),B0,.05),-.05,.05),1.2),1e3)-.017;hull=np.where(np.isin(m.L,[3,4]),hull,1e3);hull=np.maximum(hull,np.maximum(.99-y,y-1.60))
    R=[(540,215),(528,262),(516,300),(507,350),(503,390),(492,440),(475,500),(458,555),(446,600),(436,650),(430,700),(425,760)];L=[(700,760),(697,700),(694,620),(684,560),(668,500),(654,450),(640,400),(626,340),(617,300),(611,262),(600,215)]
    near=np.abs(hull)<.06;ix=np.argwhere(near&(X[...,2]>-.09));P=X[tuple(ix.T)];e=A.inside(R+L,P,4);hull[tuple(ix.T)]=np.maximum(hull[tuple(ix.T)],-e);keep=c.F.copy();c.F=np.minimum(c.F,hull).astype(np.float32);coat=hull
    # ---- skirts of the coat, hung from the waist behind the legs
    Yp=[1.06,1.0,.9,.8,.7,.6,.505];nu,nv=121,34;G=np.zeros((nu,nv,3));T=np.zeros((nu,nv))
    for i in range(nu):
        u=i/(nu-1)
        for j in range(nv):
            q=j/(nv-1);yy=1.06-.555*q;a=-1.02-.30*q+(3.75+.40*q)*u*-1          # from his right front edge round the back
            rx=.166+.070*q**.7-.022*q**4;rz=.150+.062*q**.8;f=.016*q**.7*(math.sin(7*a+.8+.5*q)+.5*math.sin(13*a+1.7));G[i,j]=(-.088-.014*q+math.sin(a)*(rx+f),yy,-.055-.018*q+math.cos(a)*(rz+f));T[i,j]=.0080+.0025*(q>.985)
    Q=G.reshape(-1,3);d=c.at(B0,Q);n=c.grad(B0,Q,c.c*2);Q=Q+n*np.clip(.010-d,0,.06)[:,None];G=Q.reshape(G.shape);G[:,1:-1]=.25*G[:,:-2]+.5*G[:,1:-1]+.25*G[:,2:];c.sheet(G,T,.003)
    # ---- waistcoat: skirts, flaps, opening, buttons
    A.patch([(438,606),(500,606),(563,611),(563,617),(545,638),(522,672),(502,690),(470,694),(434,682),(432,640)],.017,F=B0,roll=.003,n=4);A.patch([(566,612),(640,614),(706,612),(706,690),(660,696),(627,702),(612,692),(588,652),(567,620)],.017,F=B0,roll=.003,n=4);W=c.F.copy()
    A.patch([(446,606),(534,609),(531,616),(507,647),(476,638),(440,633)],.0055,n=1,roll=.002);A.patch([(601,614),(704,614),(704,648),(660,651),(622,653),(610,641)],.0055,n=1,roll=.002)
    for g in([(438,604),(500,604),(563,609)],[(566,611),(640,612),(700,610)]):A.line(g,.010,.004)
    A.line([(563,612),(564,560),(565,500),(566,450),(566,400),(566,372)],.006,.004);A.line([(560,612),(561,560),(562,500),(563,450),(563,400)],.010,.002,True)
    for g in([(486,412),(520,420),(556,412)],[(482,520),(520,512),(556,520)],[(470,560),(515,572),(560,566)],[(462,585),(515,594),(560,588)],[(520,540),(545,545),(562,540)],[(576,424),(610,421),(640,432)],[(576,450),(600,450),(632,462)],[(576,474),(612,480),(650,494)],[(576,502),(620,505),(664,522)],[(576,528),(620,533),(670,548)],[(576,562),(612,565),(680,575)],[(576,596),(620,594),(680,598)],[(660,470),(640,478),(615,470)]):A.fold(g,.020,.0013)
    P,ok=A.hit([(571,y_) for y_ in(413,438,463,490,517,549,583,611)]);[c.ell(p-A.D*.000,(.0082,.0082,.0040),.0006) for p in P[ok]]
    for y_ in(335,357,383):A.line([(580,y_+1),(597,y_)],.0035,.0025)
    P,ok=A.hit([(548,322),(551,360),(562,390)]);[c.ell(p,(.0075,.0075,.006),.0006) for p in P[ok]]
    # ---- facings of the coat with their big buttons; collar turned down
    A.patch([(527,268),(519,300),(507,350),(503,390),(492,440),(475,500),(458,555),(446,600),(437,645),(424,640),(428,590),(436,540),(444,500),(450,450),(452,400),(462,345),(484,285)],.0055,F=hull,roll=.0025,n=4);A.patch([(607,268),(614,300),(624,340),(638,400),(652,450),(666,500),(682,560),(694,600),(700,560),(700,480),(694,420),(684,370),(664,318),(636,284)],.0055,F=hull,roll=.0025,n=4)
    P,ok=A.hit([(491,346),(477,383),(468,427),(459,470),(451,515),(441,560),(432,600)]);[c.ell(p+V(-.02,0,1)*.002,(.0115,.0115,.0075),.0008) for p in P[ok]];P,ok=A.hit([(654,344)]);[c.ell(p+V(0,0,.002),(.0115,.0115,.0075),.0008) for p in P[ok]]
    for x_,y_ in((661,383),(672,420),(680,462)):A.line([(x_-7,y_+1),(x_+6,y_-2)],.004,.003)
    nb=V(-.080,1.555,-.085);nt=V(-.070,1.668,-.072);ax=nrm(nt-nb)
    c.tube([nb,seg(nb,nt,.5),nt],[.066,.0615,.0600],.004,4);ST=[]
    for i,q in enumerate(np.linspace(.18,1.0,9)):
        C=seg(nb,nt,q);ph=i*1.9;c.tube([p+ax*.0045*math.sin(a*2+ph) for p,a in zip(circle(C,ax+V(0,0,.10*math.sin(i*2.1)),(.0605+.0015*(i%2),.0590)),np.linspace(0,6.28,33))],.0070-.001*(i%3==1),.0022,1)
    return B0,coat
def limbs(c,m,v):
    A=v['202'];J=m.j
    # folds of sleeves and breeches
    c.folds(sleeve_folds(m,'R',.0040)+[(J['upperarm01.R']+V(-.02,-.06,.03),.06,(.5,-.8,.3),.0035)],.013)
    for g in([(404,345),(425,360),(445,385)],[(405,362),(420,380),(440,402)],[(388,498),(405,505),(425,520)],[(384,508),(402,518),(420,535)],[(440,420),(425,440),(412,470)]):A.fold(g,.020,.0022)
    e=J['lowerarm01.R'];w=J['wrist.R'];d=nrm(w-e);c.tube([seg(e,w,.20),seg(e,w,.94)],[.0535,.0455],.006,3);C=seg(e,w,.60);c.tube(circle(C,d,.0505),.0030,.001,1)
    for q,r in((.94,.0475),(.985,.0505),(1.03,.0500),(1.07,.0455)):c.tube([p+d*.006*math.sin(3*a+q*40) for p,a in zip(circle(seg(e,w,q),d,r),np.linspace(0,6.28,33))],.0068,.002,1)
    for g in([(560,690),(585,715),(600,740)],[(575,780),(610,790),(640,780)],[(570,765),(600,768),(630,755)],[(560,700),(563,740),(566,775)],[(470,720),(500,735),(545,745)],[(600,700),(630,712),(665,705)],[(490,925),(505,922),(520,930)],[(492,945),(508,950),(525,945)],[(648,925),(668,935),(690,925)],[(645,945),(670,952),(690,945)]):A.fold(g,.018,.0024)
    c.crisp(.55,.012,.003)
    for sd in'LR':      # boots: strapped below the knee, tops turned over, soles, heels, spur leathers
        kn=J['lowerleg01.'+sd];an=J['foot.'+sd];d=nrm(an-kn);l=np.linalg.norm(an-kn);rz=.062;C=lambda q:seg(kn,an,q)+V(0,0,-.006)
        fr=V(0,0,1.)
        ys=[.10,.135,.29];c.tube([C(.145),C(.22),C(.30),C(.345)],[.0570,.0575,.0590,.0600],.016,4);c.tube(circle(C(.345),d,.0610),.0032,.001,1);c.tube(circle(C(.145),d,.0580),.0030,.001,1);c.tube([C(.095),C(.130)],[.0605,.0605],.002,2)
        t=m.j['toe1-1.'+sd]-an;t[1]=0;t=nrm(t);q=np.cross((0,1,0),t);fl=.0;p=lambda u,h,s_=0.:V(an[0],fl+h,an[2])+t*u+q*s_
        c.tube([p(-.040,.085),p(.0,.075),p(.05,.056),p(.105,.042),p(.165,.031),p(.194,.024)],[.037,.039,.037,.037,.033,.017],.012,6,flat=.95,axis=(0,1,0));c.tube([p(-.045,.045),p(-.042,.10)],[.037,.038],.012,3)
        so=[[p(u,.016-.004*(u>.05),s_*wd) for s_ in(-1,-.5,0,.5,1)] for u,wd in((-.084,.016),(-.070,.032),(-.03,.036),(.03,.033),(.08,.042),(.13,.046),(.175,.040),(.20,.026),(.214,.008))];c.sheet(np.array(so),.0055,.001);c.sheet(np.array([[p(u,.006,s_*wd) for s_ in(-1,0,1)] for u,wd in((-.084,.018),(-.065,.033),(-.02,.034))]),.009,.001)
        for g in((-.060,.10),(-.045,.112)):pass
        c.tube([p(-.075,.072),p(-.03,.070,.041),p(.030,.085,.036),p(.055,.096,0),p(.030,.085,-.036),p(-.03,.070,-.041),p(-.075,.072)],.0050,.0012,5,flat=.7);c.ell(p(.055,.100),(.018,.010,.014),.002);c.wire([p(-.08,.07),p(-.115,.066)],[.005,.004],1,5)
        for h in(.13,.155,.118):c.score([p(.046-.1*(h-.118),h-.006,-.03),p(.060-.3*(h-.118),h,0),p(.046-.1*(h-.118),h-.006,.03)],.012,.0035,.003)
def tops(c,F,ymax=1.64):
    """height of the topmost clay over every x,z"""
    n=min(c.n[1],int((ymax-c.lo[1])/c.c));G=F[:,:n]<0;i=n-1-np.argmax(G[:,::-1],1);ok=G.any(1);H=np.where(ok,c.lo[1]+i*c.c,-1.)
    def f(x,z):
        u=np.clip((np.asarray(x)-c.lo[0])/c.c,0,c.n[0]-1.01);v=np.clip((np.asarray(z)-c.lo[2])/c.c,0,c.n[2]-1.01);a,b=u.astype(int),v.astype(int);p,q=u-a,v-b;return H[a,b]*(1-p)*(1-q)+H[a+1,b]*p*(1-q)+H[a,b+1]*(1-p)*q+H[a+1,b+1]*p*q
    return f
def neck(c,v):
    """collar, frill and epaulettes, laid on the finished coat"""
    X=[(np.arange(c.n[i])*c.c+c.lo[i]) for i in range(3)];x,y,z=np.meshgrid(*X,indexing='ij',sparse=True);c.F=np.maximum(c.F,-np.maximum(1.632-y,np.hypot(x+.08,z+.085)-.16)).astype(np.float32)
    A=v['202'];F0=c.F.copy();top=tops(c,F0,1.60);cx,cz=-.080,-.088;f_=lambda a:np.clip(math.cos(a),0,1)
    Yt=lambda a:1.614+.026*(1-math.cos(a))*.5
    Pn=np.array([[V(cx+math.sin(a)*(.092-.012*w),1.50+(Yt(a)-1.50)*w,cz+math.cos(a)*(.092-.010*w)) for w in np.linspace(0,1,10)] for a in np.linspace(.42,2*math.pi-.42,71)]);c.sheet(Pn,.0052,.003)
    Pn=[]
    for a in np.linspace(.40,2*math.pi-.40,81):
        ro=.124-.008*(1-math.cos(a))*.5+.034*math.exp(-((min(a,6.283-a)-.78)/.30)**2);row=[]
        for w in np.linspace(0,1,12):
            r=.079+(ro-.079)*w**.8;x,z=cx+math.sin(a)*r,cz+math.cos(a)*r;g=float(top(x,z));e=Yt(a)-.085*w**1.25-.048*f_(a)*w+.006*math.sin(min(1,w*3)*3.14);row.append(V(x,max(e,g+.0065) if w>.5 and g<1.585 else e,z))
        Pn.append(row)
    c.sheet(np.array(Pn),.0050,.002)
    P,ok=A.hit([(497,318)]);[c.ell(p,(.0105,.0105,.007),.0008) for p in P[ok]]
    g=np.random.default_rng(2);cl=spline(np.array([A.hit([p],F0)[0][0] for p in((571,283),(568,305),(566,330),(566,355),(566,388))]),16);t=np.linspace(0,1,len(cl));W=lambda x,ph:(2/math.pi)*np.arcsin(.96*np.sin(x+ph))
    for sd,ph in((1,0.),(-1,1.9)):
        x=t*33+1.2*np.sin(t*9+ph);S_=np.array([[p+V(sd*(.002+.021*w*(1-.55*q)*(.8+.25*math.sin(5*q+ph)))+.0045*w*W(k_*.5,ph),.0062*w*W(k_,ph+1.2),.005+.013*w*(1-.4*q)+.0065*w*W(k_,ph)) for w in np.linspace(0,1,8)] for p,q,k_ in zip(cl,t,x)]);c.sheet(S_,.0034,.0004)
    c.ell(A.hit([(571,276)],F0)[0][0]+V(0,0,.004),(.015,.011,.012),.003)
    for sd,C,o in((-1,(-.292,-.128),(-1,0,.12)),(1,(.128,-.118),(1,0,.30))):epaul(c,F0,top,sd,C,o)
def epaul(c,F0,top,g,C,o):
    """strap laced with cord, padded edge, twisted bullion falling over the arm"""
    o=nrm(V(*o));f=nrm(np.cross(o,(0,1,0))*g);y=lambda p:float(top(p[0],p[2]));C=V(C[0],0,C[1]);C[1]=y(C)+.010;nk=C-o*.100;nk[1]=y(nk)+.008
    R=np.array([[seg(nk,C,q)+f*w*(.030+.010*q)+V(0,.006*(1-w*w)+.006*math.sin(q*3.1),0) for w in np.linspace(-1,1,9)] for q in np.linspace(0,1,12)]);c.sheet(R,.0085,.001)
    for w in(-.75,-.25,.25,.75):c.tube([seg(nk,C,q)+f*w*(.028+.010*q)+V(0,.013+.006*math.sin(q*3.1)-.005*w*w,0) for q in np.linspace(0,1,7)],.0045,.001,3,gn=3,gd=.35)
    c.ell(C+V(0,-.004,0),(.050,.016,.050),.004)
    for n,r,l in((21,.060,.064),(15,.046,.040)):
        for i in range(n):
            a=(i/(n-1)-.5)*3.9;e=o*math.cos(a)*(1. if abs(a)<1.57 else .6)+f*math.sin(a);p=C+e*r+V(0,.004 if r<.05 else 0,0);Q=np.array([C+e*(r-.010)+V(0,.006,0),p]+[p+e*.004+V(0,-.012-l*q,0) for q in(0,.35,.7,1)]);Q=spline(Q,3)
            for _ in range(3):d=c.at(F0,Q);Q=Q+np.where(d<.0045,.0045-d,0)[:,None]*(e*.8+c.grad(F0,Q,c.c*2)*.2)
            c.tube(Q,.0066,.0003,1,gn=3,gd=.38)
    c.tube([C+(o*math.cos(a)*(1. if abs(a)<1.57 else .6)+f*math.sin(a))*.050+V(0,.006,0) for a in np.linspace(-1.95,1.95,29)],.0080,.001,1,gn=3)
def things(c,m,v):
    """fasces, cloak, sword, leather tube, cane, plough, the rough bronze ground"""
    A=v['202'];K=v['206'];J=m.j;b=V(.231,0,.112);t=V(.246,1.36,.118);ax=nrm(t-b);at=lambda y:b+ax*(y/ax[1])
    for i in range(13):a=i/13*6.283;o=V(math.cos(a),0,math.sin(a))*.0745;c.tube([at(.004)+o*1.02,at(.5)+o*1.0,at(1.10)+o*1.04],.0188,.0012,2)
    c.tube([at(0.01),at(1.1)],.070,.0,2);c.tube([at(1.08),at(1.37)],[.086,.088],.0,2)
    for y0,y1,r in((.075,.138,.0985),(1.012,1.066,.1035),(1.072,1.098,.1005)):
        c.tube([at(y0+.01),at(y1-.01)],r-.006,.0,2) if 0 else c.sheet(np.array([[at(y)+V(math.cos(a),0,math.sin(a))*(r-.004) for y in(y0,y1)] for a in np.linspace(0,6.283,49)]),.0052,.0006)
        for y in(y0,y1):c.tube(circle(at(y),ax,r),.0026,.0008,1)
    for i in range(14):a=i/14*6.283;p=at(1.085)+V(math.cos(a),0,math.sin(a))*.104;c.ell(p,(.007,)*3,.001)
    for y in(1.20,1.27):c.tube(circle(at(y),ax,.0875),.0022,.0008,1)
    for i in range(9):a=.2+i/9*3.4-.5;e=V(math.cos(a),0,math.sin(a));c.tube([at(1.01)+e*.094,at(.9)+e*.092,at(.77)+e*.093],[.0030,.0034,.0060],.0008,3)
    # cloak: over the forearm and the top of the bundle, down behind it in heavy pleats
    el=J['lowerarm01.L'];wr=J['wrist.L'];hd=J['finger3-1.L']
    c.tube([el+V(.02,.00,-.03),seg(el,wr,.45)+V(.015,.015,0),wr+V(.012,-.068,.01),hd+V(.012,-.082,.005)],[.076,.068,.054,.042],.02,5);c.tube([at(1.31),at(1.345)],[.098,.085],.03,2)
    nu,nv=150,44;G=np.zeros((nu,nv,3));T=np.zeros((nu,nv));pl=hose([(.335,.085),(.392,.030),(.418,-.065),(.402,-.155),(.335,-.212),(.235,-.222),(.145,-.207),(.060,-.190)],nu);tg=np.gradient(pl,axis=0);tg/=np.linalg.norm(tg,axis=1,keepdims=True);nr=np.stack([tg[:,1]*-1,tg[:,0]],1)*-1;top=hose([(.300,1.395,.100),(.345,1.380,.060),(.375,1.350,-.02),(.365,1.33,-.085),(.300,1.335,-.120),(.230,1.33,-.130),(.150,1.27,-.135),(.080,1.20,-.145)],nu)
    for i in range(nu):
        u=i/(nu-1);hem=.45-.02*math.sin(u*9)+.05*math.exp(-(u/.12)**2)*2-.16*ss(u,.50,.72)
        for j in range(nv):
            q=j/(nv-1);w=min(1,q/.16);w=w*w*(3-2*w);yy=top[i,1]+(hem-top[i,1])*q;k=(.020*q**.35)*(math.sin(u*33+.7+.8*q)+.45*math.sin(u*61+2-.9*q));bl=np.array([1+.05*q,.60+.52*q]);xz=pl[i]*bl+nr[i]*k+[.018*q**2,-.012*q];G[i,j]=(top[i,0]*(1-w)+xz[0]*w,yy,top[i,2]*(1-w)+xz[1]*w);T[i,j]=.0085+.003*(q>.985)+.003*(u<.012)
    G[1:-1]=.25*G[:-2]+.5*G[1:-1]+.25*G[2:];c.sheet(G,T,.004)
    # front of the cloak: an apron of cloth falling before the bundle, a turned corner over it
    zf=lambda u,v_:.236+.012*v_
    Le=hose([(742,372),(700,396),(672,418),(664,440),(678,500),(689,545),(682,600),(677,640),(690,660)],46);Ri=hose([(845,372),(842,405),(828,440),(806,490),(790,540),(776,585),(758,617),(735,640),(700,660)],46);nu=46;nv=40;G=np.zeros((nu,nv,3))
    for i in range(nu):
        q=i/(nu-1)
        for j in range(nv):
            w=j/(nv-1);p=Le[i]*(1-w)+Ri[i]*w;fo=.016*min(1,q*2.5)*(math.sin(w*13+1.2-q*1.5)+.35*math.sin(w*27+q*2));z=.222+.026*q*(1-q)*4*math.sin(w*3.14)**.5+fo-.050*(1-w)**2*(1-.3*q)-.030*max(0,w-.85)/.15*(1-q);z-=.045*max(0,.10-q)/.10;G[i,j]=A.on([p],z)[0]
    c.sheet(G,.0060,.003);AP=c.F.copy()
    A.patch([(760,352),(752,385),(738,410),(716,424),(708,452),(714,470),(738,474),(762,500),(792,545),(800,505),(812,462),(830,425),(848,388),(852,372),(820,352)],.014,roll=.006,n=4,soft=.0);A.patch([(664,425),(682,403),(720,392),(724,402),(716,418),(700,424),(694,440),(700,468),(716,492),(700,512),(688,517),(678,480)],.014,roll=.007,n=4)
    for g,w in(([(757,388),(752,410),(760,436)],.022),([(790,385),(786,410),(768,440)],.020),([(830,385),(806,410),(776,470)],.022),([(700,432),(712,450),(720,470)],.02),([(742,478),(765,492),(788,528)],.02),([(716,520),(712,560),(702,610)],.024),([(745,520),(738,560),(722,605)],.024),([(772,540),(760,575),(742,600)],.02),([(870,395),(862,420),(868,440)],.016),([(696,500),(694,550),(697,600)],.018)):A.fold(g,w,.0065)
    A.line([(683,640),(694,614),(700,620),(712,618),(758,588)],.006,.004)
    # sword hung on the outer side, its knot, and the leather tube
    pm=V(.415,1.076,.179);gu=V(.400,.935,.168);tp=V(.345,.36,.045);d=nrm(gu-pm);c.ell(pm,(.0135,.019,.0135),.001);c.tube([pm,seg(pm,gu,.5),gu],[.0105,.0130,.0105],.001,3,gn=9,gd=.12)
    c.tube([gu+V(-.045,.004,.01),gu,gu+V(.030,0,.01),gu+V(.046,.010,.014)],[.007,.010,.007,.008],.001,4);c.tube([gu+V(.032,.0,.012),gu+V(.036,.030,.014),gu+V(.022,.046,.012),gu+V(.010,.040,.008)],.0055,.001,4);c.ell(gu+V(-.006,0,0),(.034,.0055,.024),.001)
    c.tube([gu,seg(gu,tp,.5),tp],[.0185,.0170,.0120],.001,3,flat=.5,axis=(.4,0,-1));a=gu+V(.016,-.012,.012);c.tube([a,a+V(.002,-.035,.004)],.0055,.001,2,gn=3);c.ell(a+V(.002,-.044,.004),(.0125,.011,.0125),.002);c.tube([a+V(.002,-.046,.004),a+V(.003,-.095,.004)],[.013,.020],.001,3,gn=11,gd=.35)
    s0=V(.345,1.33,.12);c.tube([s0,V(.352,1.20,.155),V(.372,1.09,.160),gu+V(-.01,.02,.01)],[.0045,.0045,.005,.005],.001,5);c.tube([s0+V(.01,0,-.02),V(.366,1.18,.14),V(.395,1.10,.168)],.004,.001,5)
    tt=V(.463,.893,.146);tb=V(.345,.46,.0);d=nrm(tt-tb);c.tube([tb,seg(tb,tt,.45)],[.017,.029],.001,3);c.sheet(np.array([circle(seg(tb,tt,q),d,.017+.0235*q) for q in(.35,.5,.65,.8,.9,1.)]),.0055,.001);c.tube(circle(tt-d*.03,d,.0425),.0035,.001,1);c.tube(circle(tt,d,.040),.0045,.001,1)
    # cane, its cord and tassel
    cb=V(-.361,.0,-.012);ct=V(-.545,1.020,.074);c.tube([ct,seg(ct,cb,.45),cb],[.0150,.0125,.0105],.001,3);c.ell(ct+V(0,.006,0),(.019,.014,.019),.002);a=seg(ct,cb,.10)+V(-.004,0,.014);c.tube([a,a+V(-.012,-.05,.006),a+V(.004,-.10,.006)],.0050,.001,4,gn=3);c.ell(a+V(.0,-.105,.006),(.012,.010,.012),.002);c.tube([a+V(0,-.108,.006),a+V(.002,-.16,.004)],[.0125,.020],.001,3,gn=11,gd=.35)
    # plough: mouldboard, sole and the foot of its stilts
    Pt=hose([(-.315,.248,-.165),(-.17,.262,-.205),(0,.272,-.235),(.17,.290,-.255)],24);Pb=hose([(-.225,.098,-.235),(-.13,.060,-.250),(0,.050,-.262),(.17,.050,-.270)],24);c.sheet(np.array([[a_*(1-w)+b_*w+V(0,0,-.016*math.sin(w*3.1)) for w in np.linspace(0,1,10)] for a_,b_ in zip(Pt,Pb)]),.0105,.002)
    c.ell((-.035,.050,-.262),(.19,.052,.030),.002,box=.004);c.ell((-.105,.075,-.228),(.010,.010,.010),.001,box=.001);c.ell((.26,.12,-.20),(.030,.14,.022),.003,(0,0,8),box=.004)
def ground(c):
    """the bronze earth on the block: broken edges, lifted at the back"""
    X=[(np.arange(c.n[i])*c.c+c.lo[i]) for i in range(3)];g=np.random.default_rng(3);n=gaussian_filter(g.standard_normal((c.n[0],c.n[2])),.045/c.c);n/=n.std();n2=gaussian_filter(g.standard_normal((c.n[0],c.n[2])),.014/c.c);n2/=n2.std();x,z=np.meshgrid(X[0],X[2],indexing='ij')
    h=-.006+.004*n+.0022*n2+.040*ss(-z,.15,.34)*ss(x,-.25,.25)-.016*ss(-x,.20,.43)*ss(z,.0,.3);h=np.minimum(h,-.001+.05*(z<-.20));y=X[1][None,:,None];bx,bz=.424,.342;e=np.maximum(np.abs(x-.004-.030*ss(z,-.1,.1)*ss(x,.2,.42)*1.)-bx-.010*n2*.3-.022*ss(x,.2,.42),np.abs(z)-bz-.004*n2);f=np.maximum(np.maximum((y-h[:,None,:])*.8,e[:,None,:]+.25*np.clip(-.01-y,0,.1)),-(y+.062));c.F=np.minimum(c.F,f).astype(np.float32)
def figure(cell):
    c,m=base(cell);c.lo;v=views(c);clothes(c,m,v);limbs(c,m,v);hands(c,m,(7,));things(c,m,v);hands(c,m,(7,));ground(c);pickle.dump((c.lo,c.c,c.n,c.F,c.mar if hasattr(c,'mar') else 0),open(ROOT+'/out/wstage.pkl','wb'),4);neck(c,v);return c,m,v
def staged():
    """the figure as it was before collar and epaulettes"""
    lo,cc,n,F,_=pickle.load(open(ROOT+'/out/wstage.pkl','rb'));c=Clay((0,0,0),(.1,.1,.1),cc,.03);c.lo,c.c,c.n,c.F=lo,cc,n,F;v=views(c);neck(c,v);return c,v
if __name__=='__main__' and sys.argv[1]=='neck':
    c,v=staged();cv2.imwrite(ROOT+'/out/wc.jpg',np.hstack([v['202'].look(380,200,840,560,2,panes=2),cv2.resize(v['206'].look(520,180,780,400,3.2,panes=2),(1664,720))]))
elif __name__=='__main__':
    cell=float(sys.argv[1]);t0=time.time();c,m,v=figure(cell);print('carved',round(time.time()-t0));pickle.dump((c.lo,c.c,c.n,c.F),open(ROOT+'/out/wash.pkl','wb'),4)
    I=[v['202'].look(240,100,1000,1400,.5,panes=3),v['206'].look(420,120,880,920,.8125,panes=3)];cv2.imwrite(ROOT+'/out/wb.jpg',np.hstack(I));I=[v['208'].look(300,400,960,1520,.58,panes=3),v['207'].look(480,240,1000,1120,.738,panes=3)];cv2.imwrite(ROOT+'/out/wb2.jpg',np.hstack(I));cv2.imwrite(ROOT+'/out/wc.jpg',v['202'].look(240,200,960,760,1.3,panes=2));print(time.time()-t0)
    if len(sys.argv)>2:me=c.mesh(int(sys.argv[2]),.11);save('washington',me,ROOT+'/mesh',.014)
