"""Stone carving of the Royal School of Mines: the memorial groups to Wernher and Beit (Paul Montford, 1910s), the pairs of boys with shields on the attic, and the royal arms on the corner.
Base at y 0, facing +z, metres at full size; poses read from two photographs taken from the pavement. python rsmfigs.py <outdir> wernher|beit|putti|arms"""
from presidents import *
from body import pose,base,shaped
MALE=dict(sex='male',age='young',muscle='maxmuscle');FEM=dict(sex='female',age='young',muscle='averagemuscle')
def put(c,P,s,x,z,turn,y=0.,**sh):
    """a posed figure set down so that its lowest point rests at y"""
    v=shaped(**sh);v=(v-[0,v[base()[1]].reshape(-1,3)[:,1].min(),0])*s;q=pose(v,P)[0];u=np.unique(base()[1]);q=q[u]@rot(turn).T;r=pose(v,P)[1]['root'];r=rot(turn)@r
    return Man(c,P,scale=s,at=(x-r[0],y-q[:,1].min(),z-r[2]),turn=turn,**sh)
def rock(c,p,r,seed,n=7):
    g=np.random.default_rng(seed)
    for k in range(n*2):c.ell(np.array(p)+g.normal(size=3)*np.array(r)*.5,np.array(r)*g.uniform(.35,.75,3),.05,ypr=tuple(g.uniform(-35,35,3)),box=.025 if k%2 else 0.)
def lapcloth(c,m,hem=.10,up=.0,r0=.125,r1=.10,flare=.10,t=.022,amp=.03,sides=(1.25,1.25),seed=3,v0=-.10):
    """heavy cloth over both knees: along each leg from the hip, over the knee and down to the hem, slack between"""
    s=m.s;J=m.j;L=[[J['upperleg01.'+g],J['lowerleg01.'+g],J['foot.'+g]] for g in'RL'];nu,nv=72,46;O=np.zeros((nu,nv,3));f=(L[0][1]+L[1][1])/2-(L[0][0]+L[1][0])/2;f[1]=0;f/=np.linalg.norm(f);w=np.cross(V(0,1,0),f);w*=np.sign(w@(L[1][0]-L[0][0]));g=np.random.default_rng(seed);ph=g.random(8)*6.28
    def leg(i,v):
        a,k,b=L[i];T=(k-a);T/=np.linalg.norm(T)
        if v<.46:q=v/.46;p=a+(k-a)*(v0+(1.03-v0)*q);d=V(0,1,0)*.95+f*.15;e=0
        elif v<.62:q=(v-.46)/.16;p=k+T*.015*s;d=V(0,1,0)*math.cos(q*1.45)+(f*.9+T*.3)*math.sin(q*1.45);e=q
        else:q=(v-.62)/.38;p=k*(1-q)+b*q;p=V(p[0],k[1]*(1-q)+(hem)*q,p[2])+f*.05*s*q;d=f+V(0,.05,0);e=1
        return p,d/np.linalg.norm(d),e,(0 if v<.62 else q)
    for i in range(nu):
        u=i/(nu-1)
        for j in range(nv):
            v=j/(nv-1);R=(r0+(r1-r0)*min(1,v/.5))*s
            if u<.34 or u>.66:
                k=0 if u<.34 else 1;q=(.34-u)/.34 if k==0 else (u-.66)/.34;p,d,e,h=leg(k,v);a=q*(sides[k]+.5*h);o=w*(-1 if k==0 else 1);P=p+(d*math.cos(a)+o*math.sin(a))*R*(1+flare*h*q)
            else:
                q=(u-.34)/.32;p,d,e,h=leg(0,v);P0=p+d*R;p,d,e,h=leg(1,v);P1=p+d*R;b_=math.sin(q*math.pi)**.8;P=P0*(1-q)+P1*q-f*b_*(.02+.26*e)*s-V(0,1,0)*b_*(.05+.20*min(1,v/.46))*s*(1-e)-V(0,1,0)*b_*e*(1-h)*.18*s
            h=max(0,(v-.45)/.55);mid=math.sin(min(1,max(0,(u-.34)/.32))*3.1416);k=amp*s*(.25+h)*(math.sin(u*26+ph[0]+2*v)+.6*math.sin(u*43+ph[1]-3*v))*(1-.6*mid)+.034*s*mid*math.sin(u*62+5*v*(u-.5)*6)*(.5+.5*h);O[i,j]=P+d*k*(.4+.6*h)+V(0,-1,0)*0
    Q=O.reshape(-1,3);B=m.body
    for _ in range(3):dd=c.at(B,Q);n=c.grad(B,Q,c.c*2);Q=Q+n*np.clip(.02*s-dd,0,.08)[:,None]
    c.sheet(Q.reshape(O.shape),t*s,.008*s)
def drape(c,m,hem=(.3,.3),k=.15,amp=.030,link=.09,flare=.055,wall=.030,seed=3,nf=9,th=(.108,.100),apron=.0,straight=.55,waist=.16,cross=7.):
    """cloth over a seated lap as one skin: both thighs and shins drawn together by a soft web, pulled into folds that run across the thighs and fall in pipes from the knees"""
    s=m.s;J=m.j;I=m.I;Y=V(0,1,0);a=[J['upperleg01.'+g] for g in'RL'];b=[J['lowerleg01.'+g] for g in'RL'];f_=[J['foot.'+g] for g in'RL'];w=(a[1]-a[0])*V(1,0,1);w/=np.linalg.norm(w);F=np.cross(w,Y);F*=np.sign(F@((b[0]+b[1])-(a[0]+a[1])))
    def cap(p,q,r0,r1):
        d=q-p;t=np.clip(((I-p)@d)/(d@d),0,1);e=I-p-t[...,None]*d;return np.sqrt((e*e).sum(-1))-(r0+(r1-r0)*t),t
    def smin(x,y,k):h=np.clip(.5+.5*(y-x)/k,0,1);return y*(1-h)+x*h-k*h*(1-h)
    D=None;TT=[];g=np.random.default_rng(seed);ph=g.random(9)*6.28
    for i in(0,1):
        h=hem[i]-.10;q=b[i]+(f_[i]-b[i])*(1-straight)*.8;q=V(q[0],h,q[2])+F*.03*s;d,t=cap(a[i]-Y*.01*s,b[i],th[0]*s,th[1]*s);e,u=cap(b[i],q,th[1]*s*.96,(th[1]+flare)*s);TT.append((d,t,e,u));o=np.minimum(d,e);o=smin(d,e,.05*s);D=o if D is None else smin(D,o,k*s)
    l,_=cap(b[0]-Y*.02*s,b[1]-Y*.02*s,link*s,link*s);D=smin(D,l,.10*s)
    if apron:mk=(b[0]+b[1])/2;l,_=cap(mk-Y*.05*s,V(mk[0],min(hem)-.1,mk[2])-F*.02*s,apron*s,(apron+flare)*s);D=smin(D,l,.12*s)
    hp=(a[0]+a[1])/2;l,_=cap(a[0],a[1],.135*s,.135*s);D=smin(D,l,.06*s)
    X=(I-hp)@w;Zf=(I-hp)@F;y=I[...,1];ky=(b[0][1]+b[1][1])/2;low=np.clip((ky+.02*s-y)/(.16*s),0,1)
    an=np.arctan2(X,Zf-.02*s);R_=np.sqrt(X*X+Zf*Zf);A=an*nf*1.0+.9*np.sin(an*5+ph[0])+1.1*(ky-y)/s*np.sin(an*7+ph[1]);pipe=np.abs(np.sin(A))**.8
    # across the thighs: folds wound round each leg, drawn towards the fork
    top=0
    d0,d1=TT[0][0],TT[1][0];W1=np.clip(.5+(d0-d1)/(.10*s),0,1)
    for i,wt in((0,1-W1),(1,W1)):t=TT[i][1];sx=(X-((a[i]-hp)@w)-t*((b[i]-a[i])@w))/s;top=top+wt*np.abs(np.sin(t*cross+(1 if i==0 else -1)*sx*9+1.2*np.sin(sx*13+ph[2+i])+ph[4+i]))**.8
    fold=(pipe*low*(.6+.8*np.clip((ky-y)/(.5*s),0,1))+top*(1-low)*.62);D=D+(amp*s)*(fold-.45)
    hm=hem[0]+(hem[1]-hem[0])*np.clip(.5+X/np.linalg.norm((b[1]-b[0]))*.9,0,1)+.035*s*np.sin(an*nf*.9+ph[6])+.02*s*np.sin(an*5+ph[7])
    G=np.maximum(np.maximum(D,(hm-y)),y-(hp[1]+waist*s-.10*np.abs(X)));hol=np.maximum(D+wall*1.5*s,y-(hm+.07*s));G=np.maximum(G,-hol)
    kk=.012*s;h=np.clip(.5+.5*(c.F-G)/kk,0,1);c.F=(c.F*(1-h)+G*h-kk*h*(1-h)).astype(np.float32)
def refit(m,sh):
    """points on the head are written for a grown young man; match this head to his by eyes and mouth"""
    from body import _joint
    e=lambda w:((w[_joint('joint-l-eye')].mean(0)+w[_joint('joint-r-eye')].mean(0))/2,w[_joint('joint-mouth')].mean(0));w=shaped();w=w-[0,w[base()[1]].reshape(-1,3)[:,1].min(),0];(a,a1),(b,b1)=e(w),e(m.v);m.fit=(a,b,np.linalg.norm(b-b1)/np.linalg.norm(a-a1));m.eye=a
def bust(c,y0,top,s,z,old,hair,cloth):
    """head and shoulders far over life size, cut off below the breast, in a loose antique cloak"""
    v=shaped(**old);h=v[base()[1]].reshape(-1,3);H=(h[:,1].max()-h[:,1].min())*s;G=c.F;c.F=np.full_like(G,1e3);m=Man(c,{'arm.L':(.22,-.97,.0),'arm.R':(-.22,-.97,.0),'neck':(0,-3,0),'head':(0,2,0)},scale=s,at=(0,top-H,z),**old);refit(m,old);c.F=np.minimum(c.F,m.F).astype(np.float32);hair(c,m)
    Y=m.I[...,1];X=m.I[...,0];Z=m.I[...,2];lo=y0+.02+.20*(np.abs(X)/.62)**2*s/2.7+.05*np.maximum(0,(Z-z)/-.3);c.F=np.maximum(c.F,(lo-Y)).astype(np.float32);c.F=np.maximum(c.F,np.abs(X)-.235*s).astype(np.float32);cloth(c,m);Y_=m.I[...,1];c.F=np.maximum(c.F,(y0-.03-Y_)).astype(np.float32);c.crisp(.9,.03,.01);c.F=np.minimum(c.F,G)
    return m
def mantle(c,m,seed=2):
    """cloak round the shoulders: rolled at the neck, slack folds in rings over the breast, a deeper loop to one side"""
    s=m.s;T=lambda x,y,z:m.trunk([[x,y,z]])[0];c.ell(T(0,1.25,.0),np.array((.215,.10,.125))*s,.03*s);nu,nv=300,130;O=np.zeros((nu,nv,3))
    for i in range(nu):
        a=i/(nu-1)*2*math.pi;f=max(0,math.cos(a));sd=math.sin(a)
        for j in range(nv):
            q=j/(nv-1);r=.085+.145*q**.8;w=min(1,q*5)*min(1,(1.03-q)*6);k=w*(f**.5*.017*((1-abs(math.sin(q*10.5+1.5*(1-f)+1.5*sd+.3)))**1.3-.35)+(1-f)*.008*math.sin(a*13-3*q)+.004*math.sin(a*7+9*q));y=1.470-.19*q**1.5-.035*math.cos(a)*(1-q)*1.2-.05*f**2*q**2+.02*f*q*sd;O[i,j]=T((r+k)*math.sin(a)*(1+.12*q),y,-.005+(r*.66+k)*math.cos(a)*(1 if math.cos(a)>0 else .9)+.03*(1-q)*f)
    Q=O.reshape(-1,3);dd=c.at(m.body,Q);n=c.grad(m.body,Q,c.c*2);Q=Q+n*np.clip(.010*s-dd,0,.08)[:,None];c.sheet(Q.reshape(O.shape),.015*s,.004*s)
    c.tube([T(.088*math.sin(a),1.462-.052*max(0,math.cos(a))**1.5,-.005+.088*math.cos(a)) for a in np.linspace(0,6.283,33)],.018*s,.008*s,3,flat=.8)
def brow(c,m):
    R=m.G['head']
    for g,q in((-1,'R'),(1,'L')):
        e=m.j['eye.'+q];P=c.skin([e+R@V(g*x,y,.03)*m.s for x,y in((-.020,.013),(-.006,.021),(.010,.021),(.024,.012))]);c.tube(P,np.array([.003,.0055,.005,.0015])*m.s,.003*m.s,4,gn=3,gd=.25)
        P=c.skin([e+R@V(g*x,y,.03)*m.s for x,y in((-.014,-.016),(.0,-.021),(.014,-.015))]);c.tube(P,np.array([.001,.0028,.001])*m.s,.003*m.s,4)
def tache(c,m,w=.040,d=.016,n=4,lift=-.033):
    """moustache: locks laid on the lip itself, found by coming in from the front"""
    M_=m.j['mouth'];R=m.G['head'];F0=c.F.copy();Z=np.linspace(.16,0,161)
    def q(x,y,o):
        P=np.array([M_+R@V(x,y,z)*m.s for z in Z]);i=int(np.argmax(c.at(F0,P)<0));return M_+R@V(x,y,Z[i]+o)*m.s
    for g in(-1,1):
        for k in range(n):t=k/(n-1);c.tube([q(g*.003,lift-.007*t,.0015),q(g*(.45*w),lift-.002-.008*t,.0025),q(g*(.8*w),lift-.5*d-.006*t,.002),q(g*(w-.002*k),lift-d-.004*t,.001)],np.array([.0030,.0046,.0040,.0014])*m.s,.0012*m.s,4)
def chin(c,m):
    """short pointed beard: locks from the lower lip and jaw drawn together under the chin"""
    M_=m.j['mouth'];q=lambda x,y,z:M_+m.G['head']@V(x,y,z)*m.s;c.ell(q(0,-.070,.070),np.array((.032,.026,.020))*m.s,.02*m.s);c.ell(q(0,-.092,.072),np.array((.017,.024,.013))*m.s,.016*m.s)
    for x in np.linspace(-1,1,9):c.tube([q(.030*x,-.056+.012*abs(x),.088-.022*x*x),q(.027*x,-.080,.092-.020*x*x),q(.007*x,-.116+.012*abs(x),.076)],np.array([.0025,.0056,.002])*m.s,.001*m.s,5)
def haircap(c,m,t=.020,line=1.722,ear=1.625,wave=.006,nape=1.56,top=9.,beard=0,soft=.010):
    """hair as a solid mass over the skull, its edge drawn round brow, temple and nape, waved in long strands"""
    J=m.J[m.b['head']['head']];p=((m.I-m.j['head'])@m.G['head'])/m.s+J
    if m.fit is not None:a,b,k=m.fit;p=(p-b)/k+a
    x,y,z=p[...,0],p[...,1],p[...,2];e=np.minimum(y-(line-.012*(np.abs(x)/.05)**2-np.clip((.075-z)*1.35,0,.5)*(line-ear)/.10),y-nape);
    if top<5:e=np.minimum(e,np.minimum(top-.02*np.clip(z+.02,0,1)/.05-y,.060-z))
    if beard:e=np.minimum(np.minimum(1.583+.022*np.clip((np.abs(x)-.026)/.02,0,1)-y,y-1.520),np.minimum(z-.072,.047-np.abs(x)))
    e=np.clip(e/soft,0,1);e*=(np.abs(m.F)<.12)&((x/.11)**2+((y-1.65)/.19)**2+((z-.03)/.19)**2<1)
    w=np.sin(x*95+18*np.sin(z*40)+y*30)*np.cos(z*55-y*70)+.6*np.sin((y*1.2+z)*150+x*40);G=m.F-(t+wave*w)*m.s;c.F=np.where(e>.02,np.minimum(c.F,G+(1-e)*(t+.01)*m.s),c.F).astype(np.float32)
def belt(c,P,r):c.tube(P,r,.006,3,flat=.7)
def torsofolds(c,m,k=.02):pass
def wernher():
    c=Clay((-1.62,-.06,-1.0),(1.62,4.42,1.18),.0165,.05)
    # woman with the treasures of the earth: seated low, leaning on her right arm, head turned to the miner
    W=put(c,{'root':(0,-10,0),'spine':(-4,-24,26),'neck':(18,-4,-6),'head':(40,-10,-4),'thigh.L':(.40,-.42,.82),'shin.L':(0,-.80,-.60),'foot.L':(.3,-.35,1),'thigh.R':(-.82,-.42,.45),'shin.R':(.35,-.82,-.45),'foot.R':(-.3,-.35,1),
       'arm.R':(-.46,-.86,.16),'fore.R':(-.10,-.98,.22),'hand.R':(-.05,-1,.1),'arm.L':(.72,-.56,-.16),'fore.L':(.05,-.86,.52),'hand.L':(.10,-.85,.5),'curl.L':(30,45,50,52,54),'curl.R':(20,30,34,36,38)},1.90,-.56,-.20,-4,.02,**FEM)
    M=put(c,{'root':(0,-4,0),'spine':(0,-28,0),'neck':(0,-46,0),'head':(-8,-30,0),'thigh.R':(-.10,-.90,.42),'shin.R':(.02,-.10,-1),'foot.R':(.0,-.75,-.55),'thigh.L':(.10,-.72,.70),'shin.L':(.0,-.12,-1),'foot.L':(0,-.75,-.55),
       'arm.R':(-.34,.02,-.92),'fore.R':(.10,-.84,.52),'hand.R':(.15,-.8,.55,40),'arm.L':(.10,-.86,.46),'fore.L':(.05,-.97,.22),'hand.L':(0,-.9,.4),'curl.R':(40,70,82,84,86),'curl.L':(25,40,50,52,54)},1.86,.62,.02,80,.02,**MALE)
    for m in(W,M):c.grow(m.F,0,.01)
    c.crisp(.7,.03,.008)
    drape(c,W,hem=(.36,.44),k=.15,amp=.050,link=.075,flare=.0,nf=7,cross=10.,straight=.15,waist=.11,th=(.112,.100));J=W.j
    # girdle of twisted cloth, a mantle blown behind her from arm to arm
    hip=(J['upperleg01.L']+J['upperleg01.R'])/2;X=J['upperleg01.L']-J['upperleg01.R'];X/=np.linalg.norm(X)
    for k in range(3):c.tube([hip+X*a*.30+V(0,.13+.02*k-.05*abs(a),.20*(1-a*a)+.06*k*.3) for a in np.linspace(-1,1,9)],.050,.03,4,gn=5,gd=.25)
    e=J['lowerarm01.L'];h=J['wrist.L'];sh=J['upperarm01.L'];b=J['upperarm01.R']
    O=np.zeros((60,22,3))
    for i in range(60):
        t=i/59;p=b*(1-t)+sh*t+V(0,.10*math.sin(t*3.14)+.03,-.26-.10*math.sin(t*3.14)) if t<.55 else None
        if p is None:q=(t-.55)/.45;p=(b*.45+sh*.55+V(0,.13,-.36))*(1-q)**1.5+(e+V(.13,.02,-.04))*(1-(1-q)**1.5)+V(0,.16*math.sin(q*3.14),0)
        for j in range(22):s=j/21;O[i,j]=p+V(.02*math.sin(7*t+5*s),-s*(.95-.15*t),-.06*s+.05*math.sin(t*24+3*s)*(.3+s))
    c.sheet(O,.045,.02);O=np.zeros((26,26,3))
    for i in range(26):
        for j in range(26):t=i/25;s=j/25;p=e*(1-t)+h*t;O[i,j]=p+V(.13*math.cos(-.4+2.6*t)+.03*math.sin(s*9+t*4),.07-.55*s,-.02+.09*math.sin(t*11+s*2)*(.5+s))
    c.sheet(O,.04,.02)
    # tumbled jar with ore at her hand, chain behind, blocks under her feet
    r=J['wrist.R']+V(-.10,-.34,.08);ax=V(.35,.28,.9);ax/=np.linalg.norm(ax);r[1]=.24
    c.tube([r-ax*.34,r-ax*.18,r+ax*.02,r+ax*.10,r+ax*.16],[.06,.19,.20,.16,.20],.02,5);c.tube([r+ax*.06,r+ax*.24],[.145,.165],.01,2,sub=True);rock(c,r+ax*.07,(.07,.07,.05),4,5)
    for k in range(9):q=V(-1.24+.03*math.sin(k),1.42-.11*k,-.28);c.tube([q+V(.035*math.cos(a)*(k%2 or .3),.065*math.sin(a),.035*math.cos(a)*((k+1)%2 or .3)) for a in np.linspace(0,6.283,13)],.016,.002,2)
    c.tube([(-1.28,.1,-.34),(-1.27,1.5,-.36)],.05,.02,2);rock(c,(-.55,.28,-.42),(.48,.34,.30),6,9);rock(c,(.15,.22,-.25),(.30,.24,.30),8,6);rock(c,(.55,.18,-.35),(.5,.20,.25),9,7)
    for p,b_ in(((-.30,.05,.55),(.22,.07,.16)),((.02,.10,.42),(.16,.10,.14)),((.20,.34,.16),(.17,.34,.17)),((-.24,.44,.10),(.24,.40,.16))):box(c,V(*p),b_,0,0,0,.012,.01)
    rock(c,(-.66,.42,.06),(.42,.40,.26),16,10);rock(c,(.62,.16,.10),(.36,.16,.24),19,7)
    O=np.zeros((50,40,3))
    for i in range(50):
        for j in range(40):t=i/49;q=j/39;O[i,j]=V(-1.36+.50*t-.10*q+.05*math.sin(q*5+t*3),1.12-.06*t-.95*q,.10+.10*q+.10*abs(math.sin(t*9+1.2*math.sin(q*3)))**.8*(.3+q))
    c.sheet(O,.045,.02)
    # the pick he leans on, his loin cloth and the knotted band round his head
    w=(M.j['wrist.R']+M.j['finger3-1.R'])/2;top=w+V(-.26,.42,.0);bot=V(w[0]+.50,.06,w[2]-.10);c.tube([top,w+V(.01,0,.0),bot],[.052,.045,.050],.006,4);c.tube([bot+V(-.26,.10,.04),bot+V(-.02,.03,0),bot+V(.20,-.02,-.05)],[.018,.055,.018],.01,4)
    hp=(M.j['upperleg01.L']+M.j['upperleg01.R'])/2
    for k in range(4):c.tube([hp+V(.16*math.sin(a)-.02,.14-.05*k+.05*math.cos(a),.29*math.cos(a)) for a in np.linspace(0,6.283,25)],.032,.02,3,gn=4,gd=.25)
    H=lambda *p:M.at('head',p);haircap(c,M,.016,1.722);c.tube([H(.083*math.sin(a),1.708+.012*math.cos(a),.036+.106*math.cos(a)) for a in np.linspace(0,6.283,33)],.020,.006,2,flat=.7)
    # her hair: a thick waved wreath, parted, rolled at the nape
    G=lambda *p:W.at('head',p);haircap(c,W,.022,1.728)
    c.ell(G(0,1.655,-.085),np.array((.050,.045,.042))*W.s,.02);[c.tube([G(g*.050,1.735,.095),G(g*.080,1.700,.050),G(g*.084,1.668,.0),G(g*.050,1.650,-.06)],np.array([.006,.013,.015,.010])*W.s,.01,4,gn=5,gd=.4) for g in(-1,1)]
    c.folds([(J['lowerleg01.L']+V(.05,-.3,.1),.34,(.2,-1,.1),.034),(J['lowerleg01.R']+V(-.05,-.3,.1),.34,(-.2,-1,.1),.034),((J['lowerleg01.L']+J['lowerleg01.R'])/2+V(0,-.1,0),.30,(1,-.35,0),.030)],.045)
    bust(c,2.86,4.30,2.70,-.34,dict(sex='male',age='old',muscle='averagemuscle',more={'head-age-incr':-.1}),lambda c,m:(tache(c,m,.040,.016,6),haircap(c,m,.006,1.706,1.640,.003,soft=.030),chin(c,m),brow(c,m)),mantle)
    hc=(0,3.95,-.10);return c.mesh(17800,.35,focus=[(hc,.50,1.6),(tuple(W.at('head',(0,1.65,.08))),.34,1.5),(tuple(M.at('head',(0,1.65,.08))),.34,1.4)])
def beit():
    c=Clay((-1.66,-.06,-1.0),(1.92,4.42,1.18),.0165,.05)
    M=put(c,{'root':(0,-24,0),'spine':(0,-40,0),'neck':(0,-26,0),'head':(10,-26,0),'thigh.L':(.16,-.33,.93),'shin.L':(.0,-.68,-.73),'foot.L':(.05,-.30,1),'thigh.R':(-.12,-.78,.64),'shin.R':(.02,-.20,-1),'foot.R':(0,-.8,-.5),
       'arm.L':(.16,-.98,.10),'fore.L':(.0,-.97,.24),'hand.L':(0,-.75,.66),'arm.R':(-.10,-.90,.42),'fore.R':(.05,-.95,.30),'hand.R':(0,-.8,.6),'curl.L':(25,40,46,48,50),'curl.R':(25,40,46,48,50)},1.86,-.44,.04,-80,.02,**MALE)
    W=put(c,{'root':(0,-10,0),'spine':(-10,-16,24),'neck':(-8,4,4),'head':(-24,4,10),'thigh.L':(.24,.04,.97),'shin.L':(.06,-.98,-.20),'foot.L':(.5,-.3,1),'thigh.R':(-.06,-.20,.97),'shin.R':(.10,-.93,-.36),'foot.R':(.3,-.3,1),
       'arm.R':(-.72,-.62,.30),'fore.R':(-.28,-.94,.20),'hand.R':(-.05,-.95,.3,30),'arm.L':(.30,-.93,-.06),'fore.L':(-.72,-.16,.66),'hand.L':(-.9,.0,.4,40),'curl.L':(40,70,80,82,84),'curl.R':(40,66,78,80,82)},1.84,.70,-.24,10,.02,**FEM)
    for m in(M,W):c.grow(m.F,0,.01)
    c.crisp(.7,.03,.008);J=W.j;H=lambda *p:W.at('head',p);T=lambda x,y,z:W.trunk([[x,y,z]])[0]
    # armour: breastplate, plated arms, mail sleeve, crested helmet
    B=W.pad({3:.020,5:.018,6:.012,4:.014},.02);keep=c.F.copy();c.F=np.minimum(c.F,B).astype(np.float32);hands(c,W,(7,1,2))
    for g in(-1,1):
        a=J['upperarm01.'+'RL'[g>0]];e=J['lowerarm01.'+'RL'[g>0]];w=J['wrist.'+'RL'[g>0]]
        for q,r in((.05,.155),(.30,.135),(.52,.125),(.78,.118)):p=a+(e-a)*q;d=(e-a)/np.linalg.norm(e-a);x=np.cross(d,V(0,0,1));x/=np.linalg.norm(x);y=np.cross(d,x);c.tube([p+(x*math.cos(t)+y*math.sin(t))*r*.86 for t in np.linspace(0,6.283,21)],.020,.01,2)
        c.ell(e,(.11,.11,.11),.02);d=(w-e)/np.linalg.norm(w-e);p=e+(w-e)*.86;x=np.cross(d,V(0,0,1));x/=np.linalg.norm(x);y=np.cross(d,x);c.tube([p+(x*math.cos(t)+y*math.sin(t))*.085 for t in np.linspace(0,6.283,21)],.018,.006,2)
        q=c.skin([T(g*.075,1.265,.20)])[0];c.tube([q+V(.085*math.cos(t),.085*math.sin(t),.0) for t in np.linspace(0,6.283,21)],.012,.006,2);c.ell(q,(.085,.085,.045),.02)
    for y in(1.18,1.13,1.08,1.03):c.score([T(.17*math.sin(a),y+.03*math.cos(a),.02+.17*math.cos(a)) for a in np.linspace(-1.5,1.5,13)],.024,.014,.008,ridge=False)
    for k in range(7):a=(k-3)*.24;c.score([T(.0,1.06,.18),T(.11*math.sin(a),1.06+.10*math.cos(a),.18)],.014,.010,.006,ridge=False)
    # close helmet: shell with a rim rising to a point over the brow, strap under the chin, scrolled comb behind
    haircap(c,W,.022,1.712,1.630,0.,1.585,soft=.006);RM=[H(-.088,1.630,-.030),H(-.096,1.668,.020),H(-.080,1.705,.085),H(-.040,1.728,.132),H(0,1.748,.150),H(.040,1.728,.132),H(.080,1.705,.085),H(.096,1.668,.020),H(.088,1.630,-.030)];c.tube(RM,.0085*W.s,.003,5,flat=.7)
    c.tube([H(0,1.745,.140),H(0,1.795,.095),H(0,1.818,.030),H(0,1.800,-.045)],.0070*W.s,.004,5)
    for g in(-1,1):
        c.tube([H(g*.092,1.655,.015),H(g*.086,1.610,.030),H(g*.066,1.560,.050),H(g*.030,1.528,.070),H(0,1.522,.074)],np.array([.011,.012,.011,.010,.010])*W.s,.006,5,flat=.55)
        c.tube([H(g*.096,1.685,.030),H(g*.100,1.720,-.020),H(g*.092,1.742,-.070),H(g*.078,1.716,-.100),H(g*.084,1.690,-.078),H(g*.090,1.703,-.055)],np.array([.006,.013,.015,.012,.009,.006])*W.s,.003,6,flat=.6)
        for k in range(3):c.tube([H(g*.094,1.660-.012*k,-.01-.02*k),H(g*.090,1.60-.01*k,-.02-.02*k),H(g*.070,1.55-.01*k,-.03-.015*k)],np.array([.009,.012,.004])*W.s,.006,4,gn=4,gd=.35)
    for k in range(11):t=k/10;p=H(0,1.800-.16*t**1.6,.035-.155*t);q=H(0,1.870-.15*t**1.4,.000-.215*t);c.tube([p,(p+q)/2+V(0,.012,0),q,q+(p-q)*.25+V(.03*(-1)**k,-.02,0)],np.array([.017,.018,.013,.006])*W.s,.006,5,flat=.7,axis=(0,0,1))
    drape(c,W,hem=(.22,.50),k=.15,amp=.062,link=.095,flare=.085,nf=7,apron=.11,cross=6.,straight=.6,waist=.10)
    # hammer in her lap, the long blade across her knees to the ground, boots
    h=(J['wrist.L']+J['finger3-1.L'])/2;c.tube([h+V(.16,-.04,-.02),h+V(-.16,.07,.08)],.028,.004,2);box(c,h+V(-.20,.085,.09),(.05,.09,.05),20,0,20,.010,.004)
    r=(J['wrist.R']+J['finger3-1.R'])/2;c.tube([r+V(-.05,.12,-.01),r,r+V(.16,-.42,.24),r+V(.48,-.86,.42),r+V(1.02,r[1]*-1+.06,.56)],[.030,.030,.026,.024,.016],.004,6,flat=.55,axis=(0,1,0));c.tube([r+V(-.10,-.05,.06),r+V(.11,-.10,-.02)],.026,.004,2)
    for g in'LR':a=J['foot.'+g];t=J['toe1-1.'+g]-a;t=V(t[0],0,t[2]);t/=np.linalg.norm(t);c.tube([a+V(0,.34,-.01),a+V(0,.12,0),a+V(0,-.02,0)+t*.03,a+V(0,-.06,0)+t*.2,a+V(0,-.08,0)+t*.36],[.13,.105,.115,.10,.05],.03,5);c.tube([a+V(.115*math.cos(q),.26,.115*math.sin(q)) for q in np.linspace(0,6.283,17)],.02,.01,2)
    # tree stump with great leaves or plumes between the two; shells on his belt
    rg=np.random.default_rng(5);c.tube([(-.10,.0,.12),(-.04,.7,.12),(-.08,1.2,.12),(-.12,1.52,.12)],[.34,.25,.21,.17],.06,6,gn=11,gd=.28)
    SP=[V(-.16,1.62,.20),V(-.08,1.60,.30),V(-.03,1.40,.36),V(-.06,1.05,.40),V(-.18,.72,.42)];O=np.zeros((60,40,3))
    for i in range(60):
        u=i/59*4;a=min(3,int(u));p=SP[a]*(1-u+a)+SP[a+1]*(u-a)
        for j in range(40):v=j/39*2-1;O[i,j]=p+V(v*(.17+.05*math.sin(u*3)),-.05*v*v+.04*math.sin(u*2+v*3),-.10*v*v+.030*math.sin(v*11+u*3)+.015*math.sin(u*13))
    for _ in range(4):O[1:-1]=.25*O[:-2]+.5*O[1:-1]+.25*O[2:]
    c.sheet(O,.05,.03);q=V(-.06,1.56,.38);c.ell(q,(.12,.065,.085),.03);[c.tube([q+V(.03*(k-1.5),.02,.04),q+V(.045*(k-1.5)+.03,.0,.11),q+V(.05*(k-1.5)+.035,-.06,.13)],[.026,.032,.016],.012,4) for k in range(4)]
    for k in range(120):
        t=(k+rg.random())/120;p=V(-.52+.42*rg.random()-.1*t,.92-.72*t+.06*rg.normal(),.33+.10*rg.random()-.05*t);d=V(-.35+.9*rg.random()-.3*t,-.9,.30*rg.random());d/=np.linalg.norm(d);n=V(0,.15,1);x=np.cross(d,n);L=rg.uniform(.13,.22);b_=.03*rg.choice([-1,1]);c.tube([p,p+d*L*.35+n*.045,p+d*L*.7+n*.035+x*b_,p+d*L+x*b_*2.2],[.022,.034,.026,.006],.008,5,gn=3,gd=.3)
    c.ell((-.34,.58,.10),(.24,.40,.16),.05)
    rock(c,(.66,.44,.10),(.42,.42,.26),26,10);O=np.zeros((60,44,3))
    for i in range(60):
        for j in range(44):t=i/59;q=j/43;O[i,j]=V(.20+.62*t-.06*q*(1-t),1.06-.98*q,.16+.12*q+.13*abs(math.sin(t*10+1.3*math.sin(q*2.5)))**.8*(.25+q))
    c.sheet(O,.045,.02)
    hp=(M.j['upperleg01.L']+M.j['upperleg01.R'])/2
    for k in range(9):a=-1.2+.30*k;q=c.skin([hp+V(-.10+.16*math.sin(a),.06+.02*math.sin(a*3),.40*math.cos(a*.5))])[0];c.ell(q,(.050,.050,.035),.01);c.ell(q+V(0,0,.03),(.026,.030,.03),.006,sub=True)
    G=lambda *p:M.at('head',p);haircap(c,M,.014,1.718);shell_head(M,L=.040,n=200,flick=3.2,sideburn=False);rock(c,(-.60,.10,-.35),(.45,.14,.25),6,7);rock(c,(.60,.30,-.45),(.48,.38,.28),7,9);rock(c,(1.18,.28,.10),(.20,.32,.34),11,7);rock(c,(.05,.05,.35),(.35,.06,.18),12,6)
    c.folds([(J['lowerleg01.L']+V(.05,-.3,.1),.36,(.15,-1,.1),.036),(J['lowerleg01.R']+V(-.05,-.3,.1),.36,(-.3,-1,.1),.036),((J['lowerleg01.L']+J['lowerleg01.R'])/2+V(0,-.05,0),.32,(1,-.45,0),.034)],.045)
    def hr(c,m):brow(c,m);tache(c,m,.034,.008);haircap(c,m,.008,1.80,1.640,.004,top=1.715)
    bust(c,2.86,4.24,2.66,-.34,dict(sex='male',age='old',muscle='averagemuscle',more={'head-age-incr':-.2}),hr,mantle)
    return c.mesh(17800,.35,focus=[((0,3.9,-.10),.50,1.6),(tuple(W.at('head',(0,1.65,.08))),.34,1.5),(tuple(M.at('head',(0,1.65,.08))),.34,1.4)])
def shield(c,w,h,y,z,t=.07,bulge=.16,n=30):
    f=lambda v:w*(1-.05*math.sin(v*9))*(1 if v<.45 else max(.03,math.cos((v-.45)/.55*1.5)**.75));O=np.array([[V(u*f(v),y+h*(1-v),z+bulge*(1-u*u)*(.5+.5*math.sin(v*3.1))) for v in np.linspace(0,1,n)] for u in np.linspace(-1,1,n)]);c.sheet(O,t,.01)
    R=[V(g*f(v),y+h*(1-v),z) for g,vs in((-1,np.linspace(0,1,20)),(1,np.linspace(1,0,20))) for v in vs];c.tube(R+[R[0]],t*.62,.01,2)
def putti():
    c=Clay((-1.34,-.05,-.42),(1.34,2.52,.50),.0125,.03);S=dict(sex='male',age='child',muscle='maxmuscle');v=shaped(**S);h=v[base()[1]].reshape(-1,3)[:,1];s=2.12/(h.max()-h.min());ms=[]
    for g,q in((-1,'RL'),(1,'LR')):
        o,i=q   # o = the arm on the outside
        P={'spine':(g*-8,-4,g*-6),'neck':(g*-12,-4,0),'head':(g*-26,-10,g*6),'thigh.'+o:(g*.10,-1,.02),'shin.'+o:(0,-1,-.08),'foot.'+o:(g*.4,-.3,1),'thigh.'+i:(g*.02,-.95,.32),'shin.'+i:(g*-.02,-1,-.22),'foot.'+i:(g*-.1,-.3,1),
           'arm.'+o:(g*.42,-.80,.20),'fore.'+o:(g*-.62,.10,.70),'hand.'+o:(g*-.9,.1,.4),'arm.'+i:(g*-.55,.55,.30),'fore.'+i:(g*-.75,.45,.2),'hand.'+i:(g*-.9,.2,.2)}
        m=put(c,P,s,g*.86,0,g*-14,.0,**S);ms.append(m);c.grow(m.F,0,.01);shell_head(m,L=.055,n=110,flick=2.4,sideburn=False)
    c.crisp(.8,.02,.006);shield(c,.50,1.45,.50,-.02);rg=np.random.default_rng(3)
    for g in(-1,1):
        for k in range(16):t=k/15;p=V(g*(.06+.62*t),2.22-.42*t-.26*math.sin(t*3.14),.14);c.ell(p+V(*(rg.normal(size=3)*.02)),(.075,.060,.06),.012,ypr=(0,0,g*50*t))
        c.tube([(g*.50,1.90,.02),(g*.66,1.72,.10),(g*.56,1.58,.14),(g*.48,1.70,.15)],[.06,.06,.05,.03],.01,5);c.tube([(g*.42,.75,.02),(g*.58,.62,.08),(g*.50,.46,.12),(g*.38,.56,.13)],[.05,.055,.05,.03],.01,5)
        c.sheet(np.array([[V(g*(.72+.34*u+.03*math.sin(v*8)),1.05-.72*v-.10*u,-.16+.06*math.sin(u*9+v*4)) for v in np.linspace(0,1,14)] for u in np.linspace(0,1,14)]),.03,.01)
    for k in range(5):c.tube([(0,1.96,.10),((k-2)*.10,2.20,.14),((k-2)*.17,2.30-.03*abs(k-2),.10)],[.05,.06,.02],.01,4,flat=.6,axis=(0,0,1))
    box(c,V(0,.01,0),(1.26,.05,.36),0,0,0,.01,.004);return c.mesh(7600,.22)
def arms():
    """royal arms wrapped round the corner: y 0 at the scroll, the drop hangs below"""
    c=Clay((-1.45,-1.45,-1.25),(1.45,3.45,.62),.0165,.03);shield(c,.66,1.90,.30,.22,.09,.20,34);rg=np.random.default_rng(4)
    for g in(-1,1):   # lion and unicorn rearing against the shield, bodies laid back along the two walls
        w=lambda x,y,z:V(g*x,y,z);c.tube([w(.62,.55,-.12),w(.92,.72,-.34),w(1.00,1.15,-.36),w(.88,1.62,-.26),w(.80,1.95,-.16)],[.15,.24,.21,.25,.19],.06,6);c.ell(w(.76,2.20,-.06),(.17,.19,.20),.05,ypr=(g*-25,0,0));c.ell(w(.68,2.14,.10),(.10,.10,.12),.04)
        for y0,x1,y1 in((1.75,.50,2.02),(1.55,.52,1.60)):c.tube([w(.84,y0,-.12),w(.74,y0+.02,.10),w(x1,y1,.20)],[.11,.085,.075],.03,4)
        c.tube([w(.96,.70,-.25),w(.82,.42,.02),w(.94,.12,-.08),w(.80,.02,.10)],[.19,.13,.075,.08],.04,5);c.tube([w(1.02,.66,-.42),w(1.22,.9,-.56),w(1.16,1.35,-.50),w(1.26,1.62,-.58)],[.05,.045,.05,.09],.02,6)
        if g<0:
            for k in range(44):a=rg.uniform(0,6.28);p=w(.84+.20*math.cos(a),1.98+.26*rg.uniform(-1,1),-.16+.20*math.sin(a));c.tube([p,p+V(0,-.10,.03),p+V(rg.normal()*.03,-.20,.01)],[.045,.045,.012],.008,3)
        else:
            c.tube([w(.70,2.30,.06),w(.60,2.62,.16)],[.040,.008],.01,2,gn=4,gd=.3)
            for k in range(14):p=w(.90,2.30-.05*k,-.12);c.tube([p,p+w(.10,-.02,-.03),p+w(.13,-.13,-.02)],[.04,.04,.012],.008,3)
        R=[w(.0,-.16,.32),w(.40,-.06,.28),w(.66,.10,.12),w(.98,.02,-.18),w(1.14,-.16,-.38),w(.98,-.34,-.26)];L=np.array([np.interp(np.linspace(0,5,40),range(6),[q[i] for q in R]) for i in range(3)]).T;c.sheet(np.array([[q+V(0,h,.03*math.sin(h*12)) for h in np.linspace(-.13,.13,8)] for q in L]),.045,.01)
        for k in range(9):t=k/8;c.ell(w(.10+.52*t,2.22-.10*t+.10*math.sin(t*3.1),.22-.16*t),(.11,.13,.09),.015,ypr=(0,0,g*30))
    c.score([(0,2.15,.5),(0,.75,.5)],.035,.014,.004,ridge=True);c.score([(-.60,1.35,.4),(0,1.35,.5),(.60,1.35,.4)],.035,.014,.004,ridge=True)
    for x0,y0 in((-.30,1.95),(-.30,1.75),(-.30,1.55),(.30,1.05),(.34,1.22),(.30,1.75),(-.28,1.05)):c.tube(c.skin([(x0-.16,y0-.02,.38),(x0,y0+.04,.42),(x0+.16,y0-.01,.38)]),[.02,.045,.02],.01,4,flat=.7,axis=(0,0,1))
    c.ell((0,2.52,.06),(.26,.25,.26),.03)
    for k in range(5):c.tube([(-.17,2.50-.06*(k-2),.22),(0,2.51-.06*(k-2),.33),(.17,2.50-.06*(k-2),.22)],.018,.004,3)
    for a in np.linspace(0,6.283,13)[:-1]:c.ell((.27*math.sin(a),2.84,.05+.27*math.cos(a)),(.045,.07,.045),.01)
    c.tube([(.26*math.sin(a),2.76,.05+.26*math.cos(a)) for a in np.linspace(0,6.283,25)],.05,.006,2)
    for g in(-1,1):c.tube([(g*.27,2.84,.05),(g*.24,3.06,.05),(0,3.12,.05)],.05,.01,5)
    c.tube([(0,2.84,.32),(0,3.06,.28),(0,3.12,.05)],.05,.01,5);c.ell((0,3.21,.05),(.07,.07,.07),.01);c.tube([(0,3.24,.05),(0,3.40,.05)],.03,.01,2)
    c.ell((0,-.42,.18),(.19,.17,.18),.03);c.ell((0,-.42,.36),(.09,.08,.07),.01,sub=True)
    for y,r in((-.70,.16),(-.90,.12),(-1.08,.09),(-1.24,.06)):c.ell((0,y,.10),(r,r*.95,r),.02);[c.ell((g*r*.9,y+.03,.12),(r*.5,r*.4,r*.5),.02) for g in(-1,1)]
    c.tube([(0,-.3,.05),(0,-1.34,.05)],[.08,.03],.02,2);return c.mesh(8600,.3)
def quick(name,c_mesh=None):pass
if __name__=='__main__':
    for k in sys.argv[2:]:save('rsm'+k,dict(wernher=wernher,beit=beit,putti=putti,arms=arms)[k](),sys.argv[1],.016)
