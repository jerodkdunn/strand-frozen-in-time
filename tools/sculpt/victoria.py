"""Stone people of Victoria Station: the mermaids who carry the gables of the Chatham front (one with a ship, one with a lighthouse) and the two
figures who lie on the broken pediment beside the Brighton side's clock. Posed from photographs; x to the figure's left, y up, z forward."""
from dress import *
TAU=2*math.pi
def mirror(m):
    for k in('v','n'):m[k]=m[k]*[-1,1,1]
    m['f']=m['f'][:,::-1];n=m['F'].shape[0];m['F']=np.ascontiguousarray(m['F'][::-1]);m['lo']=np.array([-(m['lo'][0]+(n-1)*m['c']),m['lo'][1],m['lo'][2]]);return m
def lock(c,P,r,w=.018,f=2.5,ph=0.,k=.003):
    """a wavy strand of hair along P"""
    Q=spline(np.array(P,float),6);n=len(Q);t=np.linspace(0,1,n);Q=Q+np.stack([w*np.sin(TAU*f*t+ph),0*t,.5*w*np.cos(TAU*f*t+ph)],1)*np.minimum(1,t*4)[:,None];c.tube(Q,np.interp(t,[0,.25,.8,1],[r*.7,r,r*.8,r*.25]),k,1)
def mermaid(kind='ship',cell=.0066,tris=9000):
    c=Clay((-.50,-.02,-.30),(.55,1.90,.42),cell,.03)
    P={'root':(14,0,-6),'spine':(4,4,10),'head':(8,-20,-10),'neck':(0,-6,-4),'arm.R':(-.46,.88,-.04),'fore.R':(.74,.58,-.34),'hand.R':(.9,.1,.1,0),'curl.R':25,'arm.L':(.40,-.86,-.02),'fore.L':(.22,-.30,.62),'hand.L':(-.5,-.2,.6,0),'curl.L':30,'thigh.L':(.05,-1,.15),'thigh.R':(.02,-1,.15),'move':(-.035,.05,0)}
    m=Man(c,P,sex='female',age='young',muscle='averagemuscle',more={'breast-volume':0} if 0 else {});J=m.j;m.drop((9,10));I=m.I;cut=(I[...,1]<.80)&np.isin(m.L,(8,));m.body=np.where(cut,np.maximum(m.body,.03),m.body).astype(np.float32);c.F=m.body.copy()
    hp=(np.asarray(J['upperleg01.L'],float)+np.asarray(J['upperleg01.R'],float))/2
    T=[tuple(hp+V(0,.07,.0)),tuple(hp+V(.03,-.05,.02)),(.10,.755,.07),(.105,.655,.10),(.01,.565,.13),(-.10,.495,.12),(-.115,.405,.09),(-.01,.345,.10),(.10,.300,.09),(.115,.235,.07)]
    R=[.135,.165,.150,.128,.112,.098,.085,.074,.058,.045];c.tube(T,R,.035,8);Q=spline(np.column_stack([np.array(T),R]),8)
    # scales: rows of shallow crescents round the coil
    L=np.concatenate([[0],np.cumsum(np.linalg.norm(np.diff(Q[:,:3],axis=0),axis=1))])
    pts=I[(np.abs(c.F)<.02)];D=np.linalg.norm(pts[:,None]-Q[None,::2,:3],axis=2);k=D.argmin(1);q=Q[::2][k];l=L[::2][k];tg=np.gradient(Q[:,:3],axis=0)[::2][k];tg/=np.linalg.norm(tg,axis=1,keepdims=True);d=pts-q[:,:3];d=d/np.maximum(np.linalg.norm(d,axis=1,keepdims=True),1e-6);l=l+((pts-q[:,:3])*tg).sum(1);e=np.cross(tg,[0,0,1.]);e/=np.linalg.norm(e,axis=1,keepdims=True);an=np.arctan2((d*e).sum(1),d[:,2])
    on=(D.min(1)<q[:,3]*1.15)&(l>.10)&(pts[:,1]<.97);row=l/.036;u=an*q[:,3]/.040;v=(row%1);w=np.abs(((u+.5*(np.floor(row)%2))%1)-.5)*2;h=np.where(v<1-.75*w**2,0,1)*0+(-.0055*(v>1-.55*np.sqrt(np.clip(1-w**2,0,1))));idx=np.round((pts-c.lo)/c.c).astype(int);c.F[idx[on,0],idx[on,1],idx[on,2]]-=(.006*(1-v[on])*(1-w[on]**2)).astype(np.float32)
    # leafy fins where the girl ends, and the great tail fin hanging over the corbel
    for a,ln,tw in((-1.5,.20,.05),(-.95,.25,.05),(-.35,.22,.02),(.25,.27,0),(.85,.24,-.03),(1.45,.22,-.06),(2.1,.22,0),(-2.1,.22,0)):
        b=hp+V(math.sin(a)*.155,.055,math.cos(a)*.13);o=V(math.sin(a),0,math.cos(a));c.tube([b,b+o*.03+V(tw*.3,-ln*.45,0),b+o*.055+V(tw+.02,-ln,0)],[.030,.036,.006],.008,5,flat=.42,axis=o)
    for x,y,r in((.235,.075,.036),(.14,.015,.040),(.035,.045,.040),(-.075,.03,.038),(-.165,.10,.030)):
        p=V(.105,.255,.07);e=V(x,y,.085);c.tube([p,p*.45+e*.55+V(-.02,.03,.045),e],[.040,r*1.25,.008],.012,6,flat=.40,axis=(0,.15,1))
        c.cut('tube',[p*.7+e*.3+V(0,.01,.075),p*.35+e*.65+V(-.01,.015,.062),p*.1+e*.9+V(0,0,.03)],[.006,.007,.003],.003,4)
    for s,y in((1,.50),(-1,.36)):c.tube([(-.10,y,.10),(-.20,y-.02-.02*s,.10),(-.27,y-.08,.08)],[.03,.035,.006],.01,5,flat=.35,axis=(0,.2,1))
    # head: a wreath of curls, and hair falling in long waves down her right side
    S_=m.G['head'];H=lambda *p:m.at('head',p);hands(c,m,(7,1,2));c.frame(H(0,1.695,-.012),S_);c.ell((0,.012,-.012),(.082,.084,.096),.01);c.frame()
    g=np.random.default_rng(3)
    for i in range(46):
        a=i*2.4;u=(i+.5)/46;r=.083*math.sqrt(1-(1-u*1.05)**2) if u<.95 else .083;p=(1.10*r*math.sin(a),1.80-.13*u,-.012+r*math.cos(a)*1.16)
        if p[2]>.045 and p[1]<1.725:continue
        c.frame(H(*p),S_);c.ell((0,0,0),(.027,.023,.027),.003);c.ell((.0,.004,.006),(.007,.007,.020),.002,sub=True);c.frame()
    sh=V(*J['upperarm01.R'])
    a0=H(-.07,1.69,-.05);c.tube([a0,a0+V(-.11,.02,-.05),V(-.27,1.30,-.09),V(-.29,1.05,-.08),V(-.25,.84,-.06)],[.045,.060,.075,.070,.030],.02,6,flat=.55,axis=V(0,.1,1))
    for i in range(20):
        u=i/19;st=H(-.05-.03*u,1.74-.08*u,.02-.07*(i%3)/2);b=V(-.36+.20*((i*7)%10)/9,1.22+.03*(i%4),-.05+.03*(i%3));e=V(-.37+.24*((i*3)%10)/9,.72+.26*((i*5)%7)/6,-.04+.03*(i%3))
        lock(c,[st,st*.55+b*.45+V(-.07,.08,0),b,b*.45+e*.55+V(-.03*math.sin(i*2),0,.01),e],.024,.020,2.0+.25*(i%4),i*1.3)
    # the cushion of weed on her head under the cap
    top=H(0,1.80,-.01);c.ell(top+V(-.01,.035,-.02),(.17,.040,.13),.012);
    for i in range(16):a=i/16*TAU;c.ell(top+V(-.01+.16*math.sin(a),.030+.012*(i%2),-.02+.12*math.cos(a)),(.032,.028,.032),.006)
    hl=np.mean([np.asarray(J[q],float) for q in J if q.endswith('.L') and 'finger3' in q],0)
    if kind=='ship':
        o=V(.25,.86,.15);c.frame(o,rot(20,0,0));c.tube([(-.15,.07,0),(-.10,.015,0),(0,-.015,0),(.10,.015,0),(.16,.095,0)],[.018,.046,.056,.050,.022],.01,6,flat=1.1)
        c.cut('ell',(0,.085,0),(.115,.042,.034),.004);c.tube([(.10,.06,0),(.15,.12,0)],[.03,.032],.004,2);c.tube([(-.11,.05,0),(-.15,.105,0)],[.024,.022],.004,2)
        for x,h in((-.075,.24),(0,.33),(.075,.25)):
            c.tube([(x,.03,0),(x,h,0)],.008,.003,1)
            for y0,y1,w in((.10,.10+(h-.10)*.5,.036),(.10+(h-.10)*.56,h-.02,.026)):c.ell((x,(y0+y1)/2,.018),(w,(y1-y0)/2,.022),.004,box=.006)
        for s in(-1,1):c.tube([(-.16,.06,.05*s),(0,.02,.066*s),(.16,.085,.05*s)],.007,.003,4)
        c.frame()
    else:
        o=V(.25,.80,.14);c.frame(o,rot(0,0,4));c.tube([(0,0,0),(0,.05,0),(0,.30,0)],[.085,.068,.050],.004,4);c.tube([(0,.30,0),(0,.315,0)],[.066,.066],.003,1);c.tube([(0,.32,0),(0,.375,0)],[.036,.036],.003,1);c.ell((0,.385,0),(.045,.035,.045),.003);c.ell((0,.43,0),(.013,.02,.013),.003)
        for y in(.09,.17,.25):c.cut('ell',(0,y,.066-.06*y),(.011,.018,.02),.002)
        for i in range(12):a=i*2.4;c.ell((.075*math.sin(a),.01-.01*i%3,.075*math.cos(a)),(.032,.045,.032),.006)
        c.frame()
    c.ell((0,-.015,.02),(.20,.05,.16),.006,box=.02);c.floor(0);hd=H(0,1.66,.08)
    return c.mesh(tris,.16,focus=(tuple(map(float,hd)),.13,1.9))
def lying(kind='man',cell=.0076,tris=9000):
    """half lying on the curve of the pediment: seat at the origin, legs running down to the figure's right"""
    w=kind=='woman';c=Clay((-1.32,-.86,-.34),(.52,1.06,.52),cell,.03)
    P={'root':(-38,0,-10),'spine':(26,2,6),'neck':(0,0,2),'head':(-14 if not w else 10,4,4),'thigh.R':(-.92,-.06,.34),'shin.R':(-.72,-.66,.10),'foot.R':(-.8,-.55,.2),'thigh.L':(-.80,.16,.50),'shin.L':(-.58,-.80,-.02),'foot.L':(-.7,-.5,.3),'arm.L':(.52,-.84,-.10),'fore.L':(.25,-.95,.15),'hand.L':(.6,-.6,.3,0),'curl.L':12}
    P.update({'arm.R':(-.66,-.62,.35),'fore.R':(-.55,.25,.70),'hand.R':(-.4,.3,.7,0),'curl.R':(40,70,74,76,60)} if not w else {'arm.R':(-.50,-.80,.20),'fore.R':(-.80,.05,.50),'hand.R':(-.8,-.1,.4,0),'curl.R':35});
    P['move']=(0,-.80,0);m=Man(c,P,sex='female' if w else 'male',age='young',muscle='maxmuscle' if not w else 'averagemuscle');J=m.j;c.F=m.body.copy();j=lambda k:np.asarray(J[k],float)
    # a cloth across the thighs, falling between and behind them
    hip=(j('upperleg01.L')+j('upperleg01.R'))/2;kL,kR=j('lowerleg01.L'),j('lowerleg01.R');fL,fR=j('foot.L'),j('foot.R');M=[]
    for u in np.linspace(0,1,44):
        a=hip*(1-u)+kL*u if u<.55 or not w else None
        uu=u*(1.0 if w else .62);p=(lambda t,a,b,c_:a*(1-t*2)+b*t*2 if t<.5 else b*(2-2*t)+c_*(2*t-1));A=p(uu,j('upperleg01.L')+V(.02,0,-.04),kL,fL);B=p(uu,j('upperleg01.R'),kR,fR);row=[]
        for v in np.linspace(-.35,1.3,34):
            q=A*(1-v)+B*v;r=.105-.055*uu;lift=r*(1+.10*math.sin(v*17+5*u))+.020*math.sin(v*30+7*u);hh=1-min(1,max(0,v-1))*1.0-min(1,max(0,-v))*1.0;row.append(q+V(.012*math.sin(v*23+9*u),lift*hh-.34*max(0,v-1)-.45*max(0,-v)-.03*math.sin(math.pi*min(1,max(0,v))),.10*max(0,v-.9)+.05*math.sin(math.pi*min(1,max(0,v)))))
        M.append(row)
    c.sheet(np.array(M),.017,.018)
    for i in range(7):
        t=i/6;b=hip+V(.10+.05*t,-.02,-.02+.10*t);c.tube([b+V(-.14,.07,.03),b+V(-.02,-.02,0),b+V(.08,-.08-.01*t,.02),b+V(.17,-.10,.01*i)],[.03,.034,.03,.016],.012,5)
    hands(c,m,(7,1,2));S_=m.G['head'];H=lambda *p:m.at('head',p);c.frame(H(0,1.695,-.012),S_);c.ell((0,.012,-.010),(.080,.082,.094),.01);c.frame()
    for i in range(40):
        a=i*2.4;u=(i+.5)/40;r=.090*math.sqrt(max(0,1-(1-u)**2));p=(r*math.sin(a),1.797-.15*u,-.012+r*math.cos(a)*1.14)
        if p[2]>.05 and p[1]<1.718 or p[2]>.0 and p[1]<1.69:continue
        c.frame(H(*p),S_);c.ell((0,0,0),(.021,.017,.021),.003);c.frame()
    for i in range(22):
        a=i/22*TAU;c.frame(H(.088*math.sin(a),1.742+.014*math.cos(a),-.008+.102*math.cos(a)),S_@rot(math.degrees(a),0,0));c.ell((0,.008,.004),(.012,.026,.008),.003,(0,18,25*(-1)**i));c.frame()
    if w:
        for i in range(9):st=H(-.03+.008*i,1.66,-.09);e=V(*(j('spine01')+V(-.16+.05*i,-.06-.02*(i%3),-.10)));lock(c,[st,st*.5+e*.5+V(0,.02,-.05),e],.022,.014,1.6,i)
        h=j('wrist.R');c.tube([h+V(-.16,.03,.05),h+V(-.05,-.02,.05),h+V(.08,-.10,.04)],[.05,.065,.04],.02,5)     # a sheaf under her hand
        for i in range(10):c.tube([h+V(-.05,-.02,.05),h+V(-.20-.02*(i%3),.02+.022*i-.06,.04+.02*(i%4))],[.014,.018],.004,2)
    else:
        k=[np.asarray(J[q],float) for q in J if q.endswith('.R') and('finger2' in q or 'finger3' in q)];g=np.mean(k,0);d=V(-.10,1,.06);d/=np.linalg.norm(d);c.tube([g-d*.34,g+d*.52],.013,.003,2);top=g+d*.50;c.ell(top+d*.03,(.032,)*3,.004)
        for s in(-1,1):
            c.tube([g+d*(-.05+.42*t)+V(s*.045*math.sin(t*2.5*math.pi),0,s*.03*math.cos(t*2.5*math.pi)) for t in np.linspace(0,1,16)],[.012,.016,.012],.003,3)
            for q in range(4):c.tube([top-d*.02*q,top-d*.02*q+V(s*.10,.05-.025*q,0),top-d*.02*q+V(s*(.20-.03*q),.075-.05*q,-.01)],[.014,.020,.005],.004,4,flat=.5,axis=(0,0,1))
    c.ell((-.05,-.035,.0),(.34,.07,.20),.02)
    return c.mesh(tris,.16,focus=(tuple(map(float,H(0,1.66,.08))),.14,1.9))
def curls(c,H,S_,n=40,r0=.090,y0=1.797,drop=.15,low=1.69):
    c.frame(H(0,1.695,-.012),S_);c.ell((0,.012,-.010),(.080,.082,.094),.01);c.frame()
    for i in range(n):
        a=i*2.4;u=(i+.5)/n;r=r0*math.sqrt(max(0,1-(1-u)**2));p=(r*math.sin(a),y0-drop*u,-.012+r*math.cos(a)*1.14)
        if p[2]>.05 and p[1]<1.718 or p[2]>.0 and p[1]<low:continue
        c.frame(H(*p),S_);c.ell((0,0,0),(.022,.017,.022),.003);c.frame()
def clothe(c,m,y0,y1,t,only=None):
    """a thin cloth over the trunk between two heights"""
    I=m.I;on=(I[...,1]>y0)&(I[...,1]<(y1(I) if callable(y1) else y1))&np.isin(m.L,(8,9,10,11)) if False else (I[...,1]>y0)&(I[...,1]<(y1(I) if callable(y1) else y1))&(np.abs(I[...,0])<.17)
    if only is not None:on&=only(I)
    c.F=np.where(on,np.minimum(c.F,m.body-t),c.F).astype(np.float32)
def ballerina(cell=.0072,tris=8000):
    """Pavlova in gilt: on the point of her right foot, left leg bent behind her, right arm thrown up, skirt flying"""
    c=Clay((-.72,-.10,-.85),(.72,2.46,.86),cell,.03)
    P={'root':(0,4,0),'spine':(8,-6,0),'head':(14,-10,-4),'arm.R':(-.12,.90,.34),'fore.R':(.06,.88,.44),'hand.R':(.1,.6,.75,0),'curl.R':8,'arm.L':(.58,-.68,.42),'fore.L':(.34,-.34,.86),'hand.L':(.3,-.05,.9,0),'curl.L':12,
       'thigh.R':(.10,-1,.02),'shin.R':(.06,-1,-.04),'foot.R':(0,-1,.12),'thigh.L':(.10,-.80,.58),'shin.L':(-.10,-.10,-1),'foot.L':(0,.05,-1)}
    m=Man(c,P,sex='female',age='young',muscle='averagemuscle');J=m.j;c.F=m.body.copy();j=lambda k:np.asarray(J[k],float)
    hp=(j('upperleg01.L')+j('upperleg01.R'))/2;w=hp+V(0,.17,0);M=[]
    for u in np.linspace(0,1,26):
        row=[]
        for v in np.linspace(0,1,241):
            a=v*TAU;k=math.cos(a);hem=V(.50*math.sin(a),-.27-.26*k-.03*math.sin(a),.44*k-.02);e=.115*(1-u)
            ruf=math.sin(a*23+2.2*math.sin(a*3));q=w+V(.118*math.sin(a),0,.098*k)*(1-u)+hem*u+V(0,.075*math.sin(math.pi*u)*(1-.5*k),0)
            q=q+V(.018*ruf*u*math.sin(a),.026*ruf*u+.016*u*u*math.sin(a*9+1),.018*ruf*u*k);row.append(q);void=e
        M.append(row)
    c.sheet(np.array(M),.0105,.010)
    clothe(c,m,hp[1]+.10,lambda I:j('upperarm01.L')[1]-.055-.03*np.cos(I[...,0]*16),.008)
    for i in range(3):c.tube([w+V(.125*math.sin(a),.012*i-.01,.105*math.cos(a)) for a in np.linspace(0,TAU,19)],.009,.004,1)
    b=j('spine01') if 'spine01' in J else w+V(0,.35,0)
    S_=m.G['head'];H=lambda *p:m.at('head',p);hands(c,m,(7,1,2));curls(c,H,S_,46,.082,1.79,.12,1.70)
    c.frame(H(0,1.735,-.115),S_);c.ell((0,0,0),(.045,.040,.040),.01);c.frame()
    f=j('foot.R');t=min(f[1],float(m.I[...,1][m.body<0].min()));c.tube([V(f[0],t+.10,f[2]),V(f[0],t-.01,f[2])],[.035,.045],.01,1);c.floor(t-.005)
    return c.mesh(tris,.12,focus=(tuple(map(float,H(0,1.66,.08))),.12,1.8))
def seated(kind='west',cell=.0082,tris=8000):
    """the two women who sit on the attic either side of the pediment"""
    w=kind=='west';c=Clay((-.82,-.16,-.62),(.86,1.92,.98),cell,.03)
    P={'root':(0,-4,0),'spine':(-6 if w else 4,2,0),'head':(26 if w else -4,-4,0),'thigh.L':(.24,-.20,.90),'shin.L':(.02,-1,.10),'thigh.R':(-.20,-.06,.92),'shin.R':(-.02,-1,-.16),'foot.L':(.1,-.2,1),'foot.R':(-.1,-.25,1)}
    P.update({'arm.L':(.74,.56,-.12),'fore.L':(.52,.84,.06),'hand.L':(.45,.85,.1,0),'curl.L':(5,50,60,65,40),'arm.R':(-.50,-.84,.10),'fore.R':(-.46,-.80,.36),'hand.R':(-.3,-.8,.4,0),'curl.R':30} if w else
             {'arm.L':(.40,-.84,.30),'fore.L':(.34,-.34,.84),'hand.L':(.3,-.5,.8,0),'curl.L':55,'arm.R':(-.44,-.86,-.06),'fore.R':(-.25,-.50,.70),'hand.R':(.1,-.4,.8,0),'curl.R':35})
    m=Man(c,P,sex='female',age='young',muscle='averagemuscle');J=m.j;c.F=m.body.copy();j=lambda k:np.asarray(J[k],float)
    hl,hr=j('upperleg01.L'),j('upperleg01.R');kL,kR,fL,fR=j('lowerleg01.L'),j('lowerleg01.R'),j('foot.L'),j('foot.R');base=min(fL[1],fR[1])-.07;M=[]
    def leg(h,k,f):
        return spline(np.array([h+V(0,.10,-.05),h*.45+k*.55+V(0,.105,.02),k+V(0,.085,.03),k+V(0,-.03,.105),k*.55+f*.45+V(0,0,.10),f+V(0,-.05,.10)]),11)
    PL,PR_=leg(hl+V(.03,0,0),kL,fL),leg(hr-V(.03,0,0),kR,fR);n=len(PL)
    for i in range(n):
        u=i/(n-1);dn=max(0,(u-.42)/.58);row=[]
        for v in np.linspace(-.5,1.5,61):
            o=max(0,v-1)+max(0,-v);q=PL[i]*(1-v)+PR_[i]*v;g=math.sin(math.pi*min(1,max(0,v)));sg=1 if v<.5 else -1
            fold=.016*math.sin(v*27+4*math.sin(u*5+v*2))+.010*math.sin(v*49+7*u)
            row.append(q+V(sg*min(.10,o*.35)+.012*math.sin(v*23+6*u),(1-dn)*(-.075*g-o*.75+fold)-dn*o*.10,dn*(fold*1.7-.05*g*(1-dn)-.22*o)-(1-dn)*.05*o))
        M.append(row)
    c.sheet(np.array(M),.018,.018)
    hip=(hl+hr)/2
    for i in range(20):   # skirts breaking over her feet and the ledge
        a=(i/19-.5)*2.;c.tube([(kL+kR)/2+V(a*.26,-.28,.13-.05*abs(a)),(fL+fR)/2+V(a*.34,.10,.13-.10*abs(a)+.02*(i%2)),V((fL+fR)[0]/2+a*.42,base+.04,(fL+fR)[2]/2+.16-.22*abs(a)+.03*(i%3))],[.012,.022,.026],.014,6)
    # tunic across the breast
    sh=j('upperarm01.L'),j('upperarm01.R');wa=hip+V(0,.18,.10)
    top=sh[0][1];clothe(c,m,hip[1]+.05,top-.02 if not w else (lambda I:top-.06+(I[...,0])*1.1),.014)
    for i in range(12):
        t=i/11;a=sh[0]+V(-.04-.07*t,.045-.012*i*.6,.035+.05*t);b=wa+V(.15-.30*t,.0,.0+.03*math.sin(math.pi*t));k=(a+b)/2;k[2]=max(k[2],.0)+.085-.03*abs(2*t-1);c.tube([a,k,b],[.007,.011,.008],.012,6)
        if not w and i<8:a=sh[1]+V(.04+.07*t,.045-.01*i,.035+.05*t);b=wa+V(-.15+.2*t,0,.02);k=(a+b)/2;k[2]+=.08;c.tube([a,k,b],[.007,.011,.008],.012,6)
    for i in range(3):c.tube([wa+V(.155*math.sin(a),-.01-.03*i,-.10+.145*math.cos(a)) for a in np.linspace(0,TAU,19)],.016,.008,1)
    if w:   # mantle swelling out behind the lifted arm
        e=j('lowerarm01.L');s0=sh[0];M=[]
        for u in np.linspace(0,1,24):
            row=[]
            for v in np.linspace(0,1,24):
                top=s0*(1-u)+(e+V(.02,.03,0))*u;low=hip+V(.14+.10*u,.10,-.06);b=math.sin(math.pi*v);row.append(top*(1-v)+low*v+V(.24*b*(.35+u*.65),.05*b,-.06-.10*b+.018*math.sin(u*17+3*v)))
            M.append(row)
        c.sheet(np.array(M),.016,.014)
        h=j('wrist.R');c.ell(h+V(-.03,-.10,.10),(.07,.09,.05),.012)   # a mask at her side
    else:
        h=j('wrist.L');c.tube([h+V(.02,-.04,-.18),h+V(.04,-.06,.06),h+V(.07,-.13,.26)],[.022,.026,.030],.004,4)   # a scroll
        for k in range(6):c.tube([V(-.20,.25+hip[1]-.0,-.10),V(-.30-.03*k,.52+hip[1]-.05*k,-.12),V(-.33-.03*k,.20+hip[1]-.06*k,-.10)],[.03,.05,.012],.008,6,flat=.5,axis=(0,0,1))
    c.ell((hip[0],hip[1]-.27,hip[2]-.02),(.30,.24,.26),.02,box=.05);c.ell((0,base+.02,.14),(.44,.06,.42),.02,box=.03)
    g=np.random.default_rng(5)
    for i in range(11):a=i*.61;c.ell((.50*math.sin(a),base+.05+.03*(i%2),.16+.42*math.cos(a)),(.095,.032,.085),.05)
    hands(c,m,(7,1,2));S_=m.G['head'];H=lambda *p:m.at('head',p);curls(c,H,S_,44)
    c.frame(H(0,1.70,-.11),S_);c.ell((0,0,-.01),(.055,.05,.045),.012);c.frame()
    for i in range(15):
        a=(i/14-.5)*2.9;c.frame(H(.092*math.sin(a),1.765,-.012+.104*math.cos(a)),S_@rot(math.degrees(a),0,0));c.ell((0,.008 if w else .03,0),(.013,.022 if w else .035,.007),.003);c.frame()
    c.floor(base-.02)
    return c.mesh(tris,.18,focus=(tuple(map(float,H(0,1.66,.08))),.13,1.9))
def bust(cell=.0066,tris=1500):
    """head and draped shoulders for the roundels of the Grosvenor Hotel, cut off flat behind"""
    c=Clay((-.30,1.10,-.07),(.30,1.94,.24),cell,.03);P={'root':(0,0,0),'head':(18,0,0),'arm.R':(-.3,-1,0),'arm.L':(.3,-1,0)}
    m=Man(c,P,sex='male',age='old',muscle='averagemuscle');I=m.I;cut=(I[...,1]<1.28)|(np.abs(I[...,0])>.235);m.body=np.where(cut,np.maximum(m.body,.03),m.body).astype(np.float32);c.F=m.body.copy()
    for i in range(8):t=i/7;c.tube([(-.21+.03*t,1.42-.03*i*.6,.03),(-.05,1.34-.012*i,.11),(.20-.02*t,1.38+.05*t,.06)],[.018,.022,.016],.01,6)
    c.ell((0,1.28,.02),(.20,.045,.07),.02);S_=m.G['head'];H=lambda *p:m.at('head',p);curls(c,H,S_,40)
    for i in range(16):a=(i-7.5)*.13;c.frame(H(.055*math.sin(a*1.3),1.600-.018*(i%3)-.02*math.cos(a*1.2),.055+.025*math.cos(a*1.5)),S_);c.ell((0,-.006,0),(.017,.026,.016),.005);c.frame()
    c.floor(1.235)
    for a in('v','verts'):pass
    return c.mesh(tris,.10)
MADE={'vic_mermaid_l':lambda:mermaid('ship'),'vic_mermaid_r':lambda:mirror(mermaid('light')),'vic_time_l':lambda:lying('man'),'vic_time_r':lambda:mirror(lying('woman')),'vpt_dancer':ballerina,'vpt_west':lambda:seated('west'),'vpt_east':lambda:seated('east'),'gros_bust':bust}
if __name__=='__main__':
    for k in sys.argv[2:] or MADE:save(k,MADE[k](),sys.argv[1],.016)
