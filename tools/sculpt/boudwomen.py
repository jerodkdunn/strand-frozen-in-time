"""The queen and her two daughters. Bodies are anatomical (body.py), led to joints measured in the photographs; the gown is a surface of measured
sections with its pleats drawn on it, cloak, hair and wraps are modelled over them. Group axes: x to her left, y up from the bronze plate, z forward."""
import sys,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from dress import *
from mermaid import euler,axes
from scipy.optimize import least_squares
import body,dress
_shaped=body.shaped
def nrm(a):return a/np.maximum(np.linalg.norm(a,axis=-1,keepdims=True),1e-9)
def shaped(sex='male',age='young',muscle='averagemuscle',more={}):
    """body.shaped, with arms drawn out: more['arms']=(left,right) added share of their length"""
    more=dict(more);arms=more.pop('arms',None);v=_shaped(sex,age,muscle,more)
    if arms:
        s=base()[2];J={k:v[i].mean(0) for k,i in s['joints'].items()};b=s['bones'];o=v.copy()
        for sd,k in zip('LR',arms):
            a=J[b['upperarm01.'+sd]['head']];e=J[b['lowerarm01.'+sd]['head']];w=J[b['wrist.'+sd]['head']];g=1 if sd=='L' else -1;z=nrm(w-a);l=(v-a)@z;m=(v[:,0]*g>a[0]*g-.02)&(l>0)&(np.linalg.norm(v-a-l[:,None]*z,axis=1)<.21)
            for p,q in((a,e),(e,w)):d=q-p;L=np.linalg.norm(d);d=d/L;o+=(m*np.clip((v-p)@d,0,L)*k)[:,None]*d
        v=o
    return v
body.shaped=dress.shaped=shaped
W=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../out/w/')
def nrm(a):return a/np.maximum(np.linalg.norm(a,axis=-1,keepdims=True),1e-9)
def ss(x,a,b):t=np.clip((x-a)/(b-a),0,1);return t*t*(3-2*t)
def ridge(p,q=.75):
    """pleat profile, 0 in a sharp hollow to 1 on a round back"""
    return np.abs(np.sin(p*.5))**q
def hose(P,n=40):
    Q=spline(np.array(P,float),12);l=np.r_[0,np.cumsum(np.linalg.norm(np.diff(Q,axis=0),axis=1))];t=np.linspace(0,l[-1],n);return np.stack([np.interp(t,l,Q[:,i]) for i in range(Q.shape[1])],1)
def led(P,up,front,hup,hfront,anchor,to,scale,goals,sh,sides={},line=None):
    """trunk and head turned to given axes; limbs led to goals {joint: place}; sides {hand bone: wanted direction from little finger to forefinger}"""
    P=dict(P);P['root']=euler(axes(up,front));v=shaped(**sh);v=(v-[0,v[base()[1]].reshape(-1,3)[:,1].min(),0])*scale;P['head']=(0,0,0);_,j,G,_=pose(v,P);P['head']=euler(G['neck03'].T@axes(hup,hfront));V_=[]
    if line is not None:
        best=None
        for r in range(-32,33,8):
            for w in range(-24,25,8):
                q=dict(P);q['spine']=(w,P['spine'][1],r);_,j,G,_=pose(v,q);best=max(best or(-9,),(nrm(j['upperarm01.L']-j['upperarm01.R'])@nrm(V(*line))-(r*r+w*w)*2e-5,q['spine']))
        P['spine']=best[1];_,j,G,_=pose(v,P);P['head']=euler(G['neck03'].T@axes(hup,hfront))
    names={'arm':('upperarm01.','lowerarm01.'),'fore':('lowerarm01.','wrist.'),'thigh':('upperleg01.','lowerleg01.'),'shin':('lowerleg01.','foot.')}
    for it in range(4):
        _,j,G,_=pose(v,P);off=V(*to)-j[anchor]
        for sd in'LR':
            for a in('arm','fore','thigh','shin'):
                b=names[a][1]+sd
                if b in goals:
                    h=j[names[a][0]+sd]+off;P[a+'.'+sd]=tuple(nrm(V(*goals[b])-h));_,j,G,_=pose(v,P)
        for k,want in sides.items():
            sd=k[-1];best=None
            for t in range(-180,180,12):
                P[k]=tuple(P[k][:3])+(t,);_,q,_,_=pose(v,P);d=nrm(q['finger2-1.'+sd]-q['finger5-1.'+sd])@nrm(V(*want));best=max(best or(-9,0),(d,t))
            P[k]=tuple(P[k][:3])+(best[1],)
    _,j,G,_=pose(v,P);off=V(*to)-j[anchor]
    for b,g in goals.items():print('   ',b,'miss',(j[b]+off-V(*g)).round(3),end='')
    print(sides and {k:P[k] for k in sides});return P,tuple(off)
def curved(c,m,parts=None):pass
def locks(c,m,guides,n,r,seed,k=.003,wave=.010,gn=4,gd=.42,lift=.004,flat=.6,per=1):
    """hair: strands dealt between guide lines given on a grown man's head"""
    g=np.random.default_rng(seed);H=[hose([m.at('head',p) for p in G],16) for G in guides];F=m.body
    for i in range(n):
        u=(i+.5+g.uniform(-.25,.25))/n*(len(H)-1.0001);a=int(u);w=u-a;P=H[a]*(1-w)+H[a+1]*w;L=g.uniform(.86,1.05);t=np.linspace(0,1,16);P=np.stack([np.interp(t*L,t,P[:,j]) for j in range(3)],1);d=c.at(F,P);N=c.grad(F,P,.01);P=P+N*np.clip(lift*m.s+.35*r[0]-d,0,.06)[:,None];T=nrm(np.gradient(P,axis=0));S=np.cross(T,N);ph=g.uniform(0,6.28);f=g.uniform(8,12);P=P+S*(wave*m.s*np.sin(ph+f*t)*np.sin(t*2.9))[:,None]+N*(wave*.7*m.s*np.cos(ph+f*t)*np.sin(t*2.9))[:,None]
        R=g.uniform(*r)*np.interp(t,[0,.12,.5,.85,1],[.45,.9,1,.8,.25]);c.tube(P,R,k,2,flat=flat,axis=N[8],gn=gn,gd=gd,gp=ph)
def curl(c,p,ax,r,w,turns=1.4,n=22):
    """a snail curl about ax"""
    ax=nrm(V(*ax));u=nrm(np.cross(ax,V(.3,.5,.8)));v=np.cross(ax,u);t=np.linspace(0,1,n);a=t*turns*6.28;P=V(*p)+np.outer(np.cos(a)*r*(1-.72*t),u)+np.outer(np.sin(a)*r*(1-.72*t),v)+np.outer(t*w*.8,ax);c.tube(P,w*np.interp(t,[0,.2,1],[.5,1,.7]),.002,2,gn=4,gd=.4)
# ------------------------------------------------------------------ the queen
SEC=np.array([ # y, her right, her left, front, back (measured outlines of the gown)
 (4.02,-.36,.14,-1.150,-1.40),(3.94,-.385,.17,-1.050,-1.445),(3.83,-.39,.205,-.965,-1.465),(3.72,-.385,.230,-.915,-1.465),(3.60,-.375,.238,-.895,-1.420),(3.48,-.375,.265,-.880,-1.365),(3.34,-.41,.305,-.868,-1.350),(3.18,-.455,.35,-.858,-1.42),(3.02,-.47,.39,-.855,-1.50),(2.80,-.475,.42,-.850,-1.55),(2.50,-.465,.43,-.825,-1.60),(2.20,-.45,.40,-.785,-1.66),(1.95,-.45,.38,-.80,-1.74),(1.60,-.47,.38,-.80,-1.86),(1.22,-.50,.39,-.80,-1.98)])
def lip(p,n):
    """cloth pulled along its folds: narrow round ridges, broad hollows between"""
    return (.5+.5*np.cos(p))**n
def flow(a,y):
    """where on the girdle line the cloth now at (angle, height) hangs from: the flow lines are traced upwards"""
    na,ny=361,180;A=np.linspace(-math.pi,math.pi,na);Y=np.linspace(4.05,1.15,ny);T=np.zeros((na,ny));t=A.copy();dy=Y[0]-Y[1]
    k=lambda u,h:1.15*ss(-u,-.30,1.15)*ss(-u,3.05,2.2)*ss(h,3.70,3.35)-.16*ss(u,.75,1.5)*ss(h,3.7,3.2)-.20*np.exp(-((u-.20)/.16)**2)*ss(h,3.0,2.7)
    T[:,0]=A
    # carry the labels down with the cloth, then read them back at every angle
    P=A.copy()
    for j in range(1,ny):P=P-k(P,Y[j])*dy;P=np.maximum.accumulate(P);T[:,j]=np.interp(A,P+np.arange(na)*1e-7,A)
    from scipy.ndimage import map_coordinates
    return map_coordinates(T.astype(np.float32),[(a+math.pi)/(2*math.pi)*(na-1),(4.05-np.clip(y,1.15,4.05))/dy],order=1,mode='nearest').astype(np.float32)
def gown(c,m,I):
    """signed distance of the gown: ovals through SEC with the forward knee, then the pleats"""
    y=I[...,1];q=[np.interp(y,SEC[::-1,0],SEC[::-1,i]).astype(np.float32) for i in range(1,5)];yy=np.arange(c.n[1])*c.c+c.lo[1]
    from scipy.interpolate import PchipInterpolator as PI
    q=[np.broadcast_to(PI(SEC[::-1,0],SEC[::-1,i])(np.clip(yy,1.22,4.02)).astype(np.float32)[None,:,None],y.shape) for i in range(1,5)]
    cx=(q[0]+q[1])*.5;cz=(q[2]+q[3])*.5;hx=(q[1]-q[0])*.5;hz=(q[2]-q[3])*.5;x=(I[...,0]-cx);z=(I[...,2]-cz);a=np.arctan2(x/hx,z/hz);r=np.sqrt(x*x+z*z)+1e-6;ca=np.abs(x)/r;sa=np.abs(z)/r;pw=2.25;R=((ca/hx)**pw+(sa/hz)**pw)**(-1/pw)
    g=lambda u,s:np.exp(-(u/s)**2)
    # her left thigh and knee push the cloth forward; the breasts lift it
    th=g(a-.62,.42)*(ss(y,3.15,2.62)*ss(y,1.35,2.45));R=R+.150*th
    R=R+.050*(g(a-.44,.25)+g(a+.44,.25))*g(y-3.735,.085)-.020*g(a,.15)*g(y-3.74,.08)-.014*g(y-3.58,.05)*g(a,.9)
    # pleats: one system hangs from the neckline, another swings back and down round her right side; each pleat follows a flow line of the cloth
    A2=flow(a,y);w1=.55*np.sin(2*a+1.1)+.40*np.sin(5*a+.4)+.3*np.sin(9*a+2);A1=.35*a+.65*A2+.014*np.sin(5*y+2*a);p1=lip(36*A1+3.4*w1,1.5);v1=.62+.38*np.sin(6*A1+1.2)*np.sin(2.6*y+3*A1)
    w2=np.sin(2*A2+.6)*1.5+np.sin(4*A2+2.)*1.1+.6*np.sin(9*A2)+.25*np.sin(2.1*y+A2*2);p2=lip(18*A2+w2,2.3);p3=lip(43*A2+2.6*w2+1.,1.6);v2=.70+.30*np.sin(5*A2+.8)
    top=ss(y,4.0,3.90);amp1=(.017*g(a,.85)+.004)*top*ss(y,2.65,3.35)*v1
    smooth=np.maximum.reduce([.92*g(a+1.05,.36)*g(y-3.60,.20),.80*g(a+1.15,.36)*g(y-2.95,.22),.92*g(a-.60,.36)*ss(y,1.75,2.2)*ss(y,2.98,2.75),.80*g(a-.44,.2)*g(y-3.73,.09),.80*g(a+.44,.2)*g(y-3.73,.09)])
    grow=.004+.050*ss(y,3.55,2.45)+.016*ss(y,2.4,1.4);back=1-.35*ss(np.abs(a),2.0,2.8);amp2=grow*(1-smooth)*back*v2
    # where the pleats have drawn apart new ones open between them
    e=.02;st=np.abs(flow(a+e,y)-flow(a-e,y))/(2*e);A3=a+.16*(3.4-y)*ss(-a,-.2,.8);p4=lip(21*A3+1.2*np.sin(4*A3+1)+.8*np.sin(9*A3),2.);R=R+grow*(1-smooth)*ss(st,.75,.30)*ss(y,3.2,2.7)*.95*(p4-.33)*(.7+.3*np.sin(7*A3+1.5*y))
    R=R+amp1*(1-.7*smooth)*(p1-.35)+amp2*(p2-.33)+amp2*.22*(p3-.35)
    # creases across the lifted thigh and the hollow between the legs
    t=y-2.55+.55*(a-.6)**2-.10*(a-.6);R=R-.013*g(a-.62,.42)*ss(y,1.8,2.2)*ss(y,3.0,2.8)*(.5+.5*np.sin(7*a+t*4))*np.clip(1-np.abs(np.sin(t*11+.9*np.sin(a*4)+1.5*t*t))*2.6,0,1)
    R=R-.055*g(a-.02,.17)*ss(y,3.0,2.5)*ss(y,1.2,1.9)
    F=(r-R)*.80;return np.maximum(F,y-4.03).astype(np.float32)
def queen(cell):
    c=Clay((-1.02,1.18,-2.52),(1.00,4.76,-.16),cell,.03);s=1.76;sh=dict(sex='female',age='young',muscle='averagemuscle',more={'measure-upperleg-height-incr':1.,'measure-lowerleg-height-incr':.6,'head-age-incr':.15,'nose-hump-incr':.5,'nose-compression-uncompress':.4,'head-scale-vert-incr':.25,'measure-neck-height-incr':-.5,'arms':(.30,.16)})
    P={'spine':(0,-3,0),'neck':(0,2,0),'hand.R':(-.05,.06,1.,0),'hand.L':(.07,.20,.20,0),'curl.R':[(38),62,72,74,76],'curl.L':[4,3,6,8,10]}
    P,at=led(P,(-.05,1,-.13),(0,.02,1),(0,1,-.02),(.02,-.05,1),'neck01',(-.115,4.088,-1.285),s,{'lowerarm01.R':(-.70,4.09,-.90),'wrist.R':(-.74,4.26,-.49),'lowerarm01.L':(.47,4.165,-.90),'wrist.L':(.67,4.47,-.585),'lowerleg01.L':(.27,2.52,-.72),'foot.L':(.22,1.40,-.95),'lowerleg01.R':(-.20,2.3,-1.05),'foot.R':(-.30,1.36,-1.75)},sh,{'hand.R':(.03,.97,.23),'hand.L':(.0,.8,-.45)})
    m=Man(c,P,scale=s,at=at,**sh);J=m.j;print('nose',m.at('head',(0,1.648,.108)).round(2));print('queen eye',J['eye.R'].round(2),J['eye.L'].round(2),'mouth',J['mouth'].round(2),'shoulders',J['upperarm01.R'].round(2),J['upperarm01.L'].round(2),'grip',((J['finger3-1.R']+J['finger3-3.R'])/2).round(3),'tipL',J['finger3-3.L^'].round(2),'thumb',J['finger1-3.L^'].round(2))
    I=m.I;x,y,z=I[...,0],I[...,1],I[...,2]
    # skin above the neckline and along the arms; cloth over the chest
    skin=np.isin(m.L,[1,2,5,6,7])|(y>4.0);c.F=np.where(skin,m.body,1e3).astype(np.float32)
    G=gown(c,m,I);chest=m.pad({3:.012,4:.012,5:.0},.02);chest=chest+np.clip(y-4.05-.05*np.abs(x+.115),0,1)*1.5+np.clip(3.86-y,0,1)*.45;kk=.05;h=np.maximum(kk-np.abs(G-chest),0)/kk;G=np.minimum(G,chest)-h*h*kk*.25
    a=np.arctan2(x+.10,z+1.2);G=G-.010*(ridge(44*a+2*np.sin(3*a),.8)-.6)*ss(y,3.86,3.94)*ss(np.abs(a),1.5,.9);c.F=np.minimum(c.F,G.astype(np.float32))
    # short sleeves, slit and caught along the top, dragged into rings
    for sd,g in(('R',-1),('L',1)):
        h=J['upperarm01.'+sd];e=J['lowerarm01.'+sd];d=nrm(e-h);q=(I-h)@d;pr=I-h-q[...,None]*d;r=np.linalg.norm(pr,axis=-1);u=nrm(np.cross(d,V(0,1,0)));w=np.cross(u,d);an=np.arctan2(pr@w,pr@u);L=.205+.035*np.cos(an+1.57);rad=.104+.012*ss(q,.02,.18)*(1+.9*np.cos(an+1.57))+.010*np.cos(2*an);f=ridge(70*(q+.10*np.cos(an+.6)+.035*np.sin(2*an))+2*np.sin(an*2),.7);R=rad+.020*(f-.6);S=np.maximum((r-R)*.85,np.maximum(q-L,-q-.10));S=np.maximum(S,-(np.maximum(m.body,-1)+0) if 0 else S);inner=np.maximum(r-R+.016,q-L-.01);S=np.maximum(S,-np.maximum(r-(rad-.012),L-.030-q)*1.) ;k=.035;hh=np.maximum(k-np.abs(c.F-S),0)/k;c.F=(np.minimum(c.F,S)-hh*hh*k*.25*(q<L-.03)).astype(np.float32)
        for i in range(3):p=h+d*(.03+.065*i)+w*(.110+.004*i);c.ell(p,(.014,)*3,.003)
    c.crisp(.9,.022,.007)
    # cloak: hung from the shoulders, blown out behind, longest at her left
    U=np.linspace(-1,1,9);Lft=[(.23,4.11,-1.32),(.34,3.98,-1.48),(.43,3.72,-1.62),(.49,3.40,-1.67),(.54,3.02,-1.64),(.57,2.60,-1.52)];Mid=[(-.10,4.20,-1.43),(-.10,4.03,-1.64),(-.08,3.79,-1.84),(-.04,3.45,-1.90),(.06,3.05,-1.90),(.16,2.62,-1.84)];Rgt=[(-.43,4.12,-1.31),(-.61,4.06,-1.46),(-.70,3.90,-1.57),(-.66,3.62,-1.60),(-.52,3.27,-1.58),(-.34,2.94,-1.56)];Q1=[(.07,4.17,-1.40),(.15,4.0,-1.62),(.22,3.76,-1.84),(.27,3.42,-1.94),(.34,3.03,-1.95),(.40,2.52,-1.86)];Q3=[(-.27,4.18,-1.39),(-.36,4.07,-1.61),(-.42,3.85,-1.83),(-.36,3.52,-1.92),(-.22,3.13,-1.93),(-.05,2.76,-1.88)]
    for p,k in((Rgt,.45),(Q3,1),(Mid,1),(Q1,1),(Lft,.45)):p[:]=[(a,b-.03*k*(i>0),d+k*e) for i,((a,b,d),e) in enumerate(zip(p,(0,.11,.19,.15,.10,.06)))]
    C=np.stack([hose(p,60) for p in(Rgt,Q3,Mid,Q1,Lft)]);nu=241;from scipy.interpolate import CubicSpline;uu=np.linspace(0,4,nu);S=CubicSpline(np.arange(5),C,axis=0)(uu);v=np.linspace(0,1,60)[None];u=np.linspace(0,1,nu)[:,None]
    N=nrm(np.cross(np.gradient(S,axis=0),np.gradient(S,axis=1)));N=N*np.sign(-N[...,2:3]+1e-6)
    fan=34*(u-.34*ss(v,.0,.9)*(1-u)**1.3)+1.6*np.sin(u*9+1)+1.0*np.sin(v*3+u*5);f=ridge(fan,.6)-.6;f2=ridge(fan*2.2+1.,.8)-.6;f3=(ridge(26*(v+.30*(u-.52)**2*4*.30)+1.2*np.sin(u*8),.8)-.6)*ss(v,.03,.10)*ss(v,.42,.20)*ss(np.abs(u-.5),.48,.25);S=S+N*((.030*f3+.018+.072*ss(v,.0,.5)*(.75+.35*np.sin(u*14+2)))*f+.016*ss(v,.1,.6)*f2)[...,None];S[:,-9:]+=N[:,-9:]*(.05*np.sin(uu*2.6+.5)[:,None]*np.linspace(0,1,9)**2)[...,None];S[:,-1,1]+=.03*np.sin(uu*7);T=np.full((nu,60),.020);T[:,-2:]=.030;T[[0,1,-2,-1]]=.032;sheet(c,S,T)
    sh_=lambda p:c.tube(p[0],p[1],.012,5,flat=.45,axis=p[2],gn=3,gd=.35)
    n0=V(-.115,4.055,-1.115)
    sh_(([(-.45,4.12,-1.33),(-.37,4.145,-1.21),(-.24,4.115,-1.13),n0],[.050,.050,.038,.022],(-.1,1,.5)));sh_(([(.24,4.11,-1.34),(.15,4.14,-1.21),(.01,4.105,-1.13),n0],[.050,.050,.038,.022],(.1,1,.5)));sh_(([(-.42,4.14,-1.36),(-.26,4.20,-1.41),(-.11,4.215,-1.43),(.05,4.20,-1.42),(.21,4.13,-1.37)],[.05,.055,.055,.055,.05],(0,1,.5)))
    c.ell(n0+[0,.0,.02],(.036,.036,.020),.003);c.ell(n0+[0,0,.040],(.016,.016,.012),.002)
    # head, hands and arms once more, clean, over the cloth
    w=gaussian_filter(np.isin(m.L,[1,2,7]).astype(np.float32),.8);c.F=np.where((w>.5)&((y>4.12)|(np.abs(x+.1)>.45)),np.minimum(c.F,m.body),c.F).astype(np.float32)
    face(c,m,1.)
    hair_queen(c,m)
    return c,m
def face(c,m,k=1.):
    """sharper lids, lips, nostrils: the forms that carry at a distance"""
    s=m.s;H=lambda p:m.at('head',p);R=m.G['head'];keep=(c.off.copy(),c.R.copy())
    for sd in'LR':
        e=m.j['eye.'+sd];c.frame(e,R);g=1 if sd=='L' else -1
        a=np.linspace(math.pi,0,13);c.tube([(x_*g,y_,z_) for x_,y_,z_ in np.stack([.0158*np.cos(a),.0074*np.sin(a)+.0006,.0118-.0070*np.cos(a)**2],1)*s],.0021*s,.0008*s,2);a=np.linspace(math.pi,2*math.pi,13);c.tube([(x_*g,y_,z_) for x_,y_,z_ in np.stack([.0150*np.cos(a),.0062*np.sin(a)-.0004,.0112-.0070*np.cos(a)**2],1)*s],.0015*s,.0008*s,2)
        a=np.linspace(math.pi*.96,.1,13);c.cut('tube',[(x_*g,y_,z_) for x_,y_,z_ in np.stack([.0172*np.cos(a),.0112*np.sin(a)+.0008,.0135-.0070*np.cos(a)**2],1)*s],.0014*s,.0016*s,2)
        c.cut('ell',V(.0,-.0002,.0137)*s,V(.0030,.0030,.0022)*s,.001*s)
    mo=m.j['mouth'];c.frame(mo,R);S=lambda P:[V(*p)*s for p in P]
    c.frame(*keep)
def crownlocks(c,m,n,r,seed,low=1.62):
    """the back of the head, combed from the crown to the nape"""
    s=m.s
    for g in(-1,1):G=[[(g*.004+.012*math.sin(b),1.788,-.020-.02*math.cos(b)),(g*.066*math.sin(b),1.775,-.030-.072*math.cos(b)),(g*.090*math.sin(b),1.725,-.022-.092*math.cos(b)),(g*.080*math.sin(b),1.670,-.024-.088*math.cos(b)),(g*.045*math.sin(b),low,-.040-.068*math.cos(b))] for b in(.05,.6,1.15,1.75)];locks(c,m,G,n,r,seed+g,wave=.007)
def hair_queen(c,m):
    H=lambda *p:m.at('head',p);s=m.s;R=m.G['head'];keep=(c.off.copy(),c.R.copy());c.frame(H(0,1.690,-.012),R);c.ell((0,.014*s,-.010*s),V(.080,.080,.094)*s,.012);c.frame(*keep)
    crownlocks(c,m,9,(.013*s,.018*s),31)
    for g in(-1,1):
        # from the parting, waved over the temples and ears, gathered to the nape and falling in curls
        G=[[(g*.003,1.741+.012*i,.108-.045*i),(g*.042,1.736+.012*i,.100-.045*i),(g*.080,1.706+.002*i,.070-.040*i),(g*.092,1.690-.006*i,.022-.034*i),(g*.084,1.650,-.030-.022*i),(g*.055,1.605-.006*i,-.082-.004*i),(g*.040,1.545,-.105),(g*.036,1.490,-.120)] for i in range(4)];locks(c,m,G,15,(.013*s,.018*s),7+g,wave=.0075)
        G=[[(g*.005,1.736,.110),(g*.044,1.726,.103),(g*.082,1.692,.070),(g*.097,1.672,.036),(g*.094,1.625,.012),(g*.074,1.588,-.030)],[(g*.006,1.756,.098),(g*.050,1.748,.088),(g*.094,1.715,.030),(g*.100,1.660,.004),(g*.088,1.612,-.030),(g*.060,1.580,-.065)]];locks(c,m,G,7,(.014*s,.019*s),17+g,wave=.010)
    rng=np.random.default_rng(4)
    for i in range(26):
        g=1 if i%2 else -1;u=rng.random();p=H(g*rng.uniform(.0,.088),1.640-.17*u,-.060-.060*math.sin(u*2.6)+(.05 if u<.5 and rng.random()<.4 else 0));curl(c,p,(g*.8,rng.uniform(-.3,.3),-.9),.026*s,.0115*s,1.25)
    # crown: a plain band and eight points
    C=H(0,1.757,.002);R2=R@rot(0,-10,0);keep=(c.off.copy(),c.R.copy());c.frame(C,R2);a=np.linspace(0,6.2832,49);rx,rz=.083*s,.092*s
    P=np.stack([np.stack([(rx+.004*s*q)*np.sin(a),0*a+(-.010+.024*q)*s,(rz+.004*s*q)*np.cos(a)],1) for q in np.linspace(0,1,5)],1);sheet(c,P,.0065*s)
    for q in(0,1):c.tube([(rx*1.03*math.sin(b),(-.010+.024*q)*s,rz*1.03*math.cos(b)) for b in a],.0042*s,.001,1)
    for i in range(8):
        b=(i+.5)*.7854;d=V(math.sin(b)*rx,0,math.cos(b)*rz);n=nrm(d);t=np.cross(n,V(0,1,0));p=d*1.03+V(0,.016*s,0);c.tube([p,p+V(0,.022*s,0)+n*.004*s,p+V(0,.050*s,0)+n*.012*s],[.0130*s,.0090*s,.0028*s],.002,4,flat=.55,axis=n);c.ell(d*1.05,(.007*s,)*3,.001)
        for g in(-1,1):b2=b+g*.3927;e=V(math.sin(b2)*rx,0,math.cos(b2)*rz)*1.03+V(0,.017*s,0);c.tube([p+V(0,.012*s,0),(p+e)*.5+V(0,.004*s,0),e],.0055*s,.002,3)
    c.frame(*keep)
def sheet(c,P,t,k=0):
    P=np.asarray(P,float);W_=c._w(P.reshape(-1,3));m=float(np.max(t))+k+6*c.c;a=np.clip(np.floor((W_.min(0)-m-c.lo)/c.c).astype(int),0,c.n-2);b=np.clip(np.ceil((W_.max(0)+m-c.lo)/c.c).astype(int)+1,a+2,c.n)
    d=Clay.__new__(Clay);d.lo=c.lo+a*c.c;d.c=c.c;d.n=b-a;d.k=c.k;d.off=c.off;d.R=c.R;d.W=[];i=tuple(slice(x,y) for x,y in zip(a,b));d.F=c.F[i].copy();d.sheet(P,t,k);c.F[i]=d.F
# ------------------------------------------------------------------ the daughters
def tris(I,T,r):
    """distance to cloth stretched over a few triangles"""
    out=np.full(I.shape[:3],9.,np.float32)
    for a,b,d in T:
        a,b,d=[np.asarray(q,np.float32) for q in(a,b,d)];n=np.cross(b-a,d-a);n=n/np.linalg.norm(n);ins=np.ones(I.shape[:3],bool);e=np.full(I.shape[:3],9.,np.float32)
        for p,q in((a,b),(b,d),(d,a)):v=q-p;w=I-p;ins&=(w@np.cross(n,v))>=0;u=np.clip(w@v/(v@v),0,1);e=np.minimum(e,np.linalg.norm(w-u[...,None]*v,axis=-1))
        out=np.minimum(out,np.where(ins,np.abs((I-a)@n),e))
    return out-r
def wrap(c,m,region,t=.030,n=(26,),swirl=.0,amp=.040,swag=None,seed=0,calm=()):
    """a cloth tied at the waist: it lies on hips and thighs and falls straight from them to the floor; its folds run out from the waist and down"""
    I=m.I;x,y,z=I[...,0],I[...,1],I[...,2];w=gaussian_filter(np.isin(m.L,[4,8,9]).astype(np.float32),1.2);B=np.where(w>.4,gaussian_filter(np.clip(m.pad({4:t,8:t,9:t},.02),-.12,.12),.018/c.c),.3).astype(np.float32);B=np.clip(B,-.12,.12)
    q=m.j;hR,hL,kR,kL=[q[n].astype(np.float32) for n in('upperleg01.R','upperleg01.L','lowerleg01.R','lowerleg01.L')];dn=np.array([0,-.03,0],np.float32);lap=np.clip(tris(I,[(hR,hL,kL+dn),(hR,kR*.75+hR*.25,kL*.93+hL*.07+dn)],.072),-.12,.3);h=np.maximum(.10-np.abs(B-lap),0)/.10;B=np.minimum(B,lap)-h*h*.025;B=np.maximum(np.clip(B,-.12,.3),region(I))
    ty=.16*y;D=np.minimum.accumulate((B+ty)[:,::-1],axis=1)[:,::-1]-ty;D=gaussian_filter(D,(.030/c.c,.012/c.c,.030/c.c));h=np.maximum(.05-np.abs(B-D),0)/.05;F=np.minimum(B,D)-h*h*.05*.25;free=gaussian_filter(ss(B-D,.00,.07),.02/c.c)
    from scipy.ndimage import distance_transform_edt as edt
    s_=gaussian_filter(F,.012/c.c)<0;F=gaussian_filter((np.minimum(edt(~s_),24)-np.minimum(edt(s_),24)).astype(np.float32)*c.c,.017/c.c)
    J=m.j;p=(J['upperleg01.R']+J['upperleg01.L'])/2;r=np.hypot(x-p[0],z-p[2]);a=np.arctan2(x-p[0],z-p[2]);d=np.clip(p[1]+.15-y,0,2);A=a+swirl*d+.25*np.sin(2*a+seed)*np.clip(r,0,.6);w_=1.4*np.sin(2*A+seed)+1.0*np.sin(5*A+2*seed)+.7*np.sin(9*A)+.5*np.sin(3*y+4*A);f=lip(n[0]*A+w_,2.1);g=lip(2.3*n[0]//1*A+2.2*w_+1,1.6);v=.62+.38*np.sin(6*A+seed+1.7*y);am=amp*(.20+1.0*np.maximum(free,.75*ss(B-(np.where(w>.4,0,1)*.0+lap),.05,-.01)*ss(gaussian_filter(w,1.),.5,.1)))*v
    if swag is not None:
        u,k=swag(x,y,z);q=lip(u,1.4);f=f*(1-k)+q*k;am=am*(1-k)+amp*.40*k
    for ce,ra,k in calm:am=am*(1-k*np.exp(-((x-ce[0])**2/ra[0]**2+(y-ce[1])**2/ra[1]**2+(z-ce[2])**2/ra[2]**2)))
    F=F-am*ss(r,.10,.34)*(f-.33)-am*.20*(g-.35);return np.maximum(F,region(I)-.004).astype(np.float32)
def rolls(c,F,P,n,r,twist=5.,k=.006,seed=1,flat=.75):
    """bunched cloth: folds lying side by side along P on the surface of F, turning about each other"""
    g=np.random.default_rng(seed);Q=hose(P,60)
    for _ in range(8):Q=Q-c.grad(F,Q,.012)*np.clip(c.at(F,Q)-r*.55,-.05,.05)[:,None]
    for _ in range(3):Q[1:-1]=.25*Q[:-2]+.5*Q[1:-1]+.25*Q[2:]
    T=nrm(np.gradient(Q,axis=0));A=c.grad(F,Q,.03);A=nrm(A-T*(A*T).sum(1,keepdims=True));B=np.cross(T,A);t=np.linspace(0,1,60);e=np.clip(np.minimum(t,1-t)*7,.25,1)
    for i in range(n):a=i/n*6.28+twist*t+.5*np.sin(t*9+i);d=r*(.75+.35*np.sin(t*6+i*2))*e;c.tube(Q+A*(np.cos(a)*d*.55)[:,None]+B*(np.sin(a)*d*1.25)[:,None],r*g.uniform(.40,.62)*e*(1+.2*np.sin(t*13+i)),k,1,flat=flat,axis=A[30],gn=2,gd=.2,gp=i)
def fuller(c,m):
    """rounder arms than the base figure has"""
    w=gaussian_filter(np.isin(m.L,[5,6]).astype(np.float32),.030/c.c);return (m.body-.013*w*ss(m.body,.12,.0)).astype(np.float32)
SH=dict(sex='female',age='young',muscle='averagemuscle')
def hair_girl(c,m,back,seed,side=1):
    """waves drawn back from a middle parting to a loose knot blown behind"""
    H=lambda *p:m.at('head',p);s=m.s;R=m.G['head'];keep=(c.off.copy(),c.R.copy());c.frame(H(0,1.690,-.012),R);c.ell((0,.010*s,-.010*s),V(.081,.082,.096)*s,.012);c.frame(*keep);crownlocks(c,m,9,(.014*s,.020*s),41+seed)
    for g in(-1,1):
        G=[[(g*.003,1.742+.014*i-.012*max(0,i-1),.108-.050*i),(g*.044,1.736+.014*i-.012*max(0,i-1),.099-.048*i),(g*.083,1.704+.003*i,.066-.040*i),(g*.101,1.668+.002*i,.012-.032*i),(g*.090,1.648-.002*i,-.050-.014*i),(g*.066,1.640,-.108),(g*.050,1.636,-.150+.005*i),(g*.036,1.615+.014*i,-.195)] for i in range(4)];locks(c,m,G,12,(.017*s,.024*s),seed+g,wave=.012)
    g=np.random.default_rng(seed)
    for i in range(30):
        p=H(g.uniform(-.062,.062),1.632+g.uniform(-.058,.045),-.105-g.uniform(0,.090));curl(c,p,(g.uniform(-1,1),g.uniform(-.4,.4),-.5),.027*s,.0125*s,1.2)
def right_girl(cell):
    """she kneels on her right knee, left knee up, stooping forward with an open hand"""
    c=Clay((-1.66,1.18,-2.66),(.30,3.40,-.75),cell,.03);s=1.68;sh=dict(SH,more={'measure-upperleg-height-incr':.4,'arms':(.12,.0)})
    P={'spine':(-4,-14,0),'neck':(0,-50,0),'hand.R':(-.12,.30,.9,0),'hand.L':(.9,-.12,.05,0),'curl.R':[4,6,10,12,14],'curl.L':[14,34,38,40,42],'foot.R':(0,-.72,-.55,0),'foot.L':(0,-.3,1,0)}
    P,at=led(P,(.02,.93,.32),(-.14,-.30,.93),(-.02,.97,.75),(.10,-.85,1),'neck01',(-.98,2.83,-1.45),s,{'lowerarm01.R':(-1.31,2.40,-1.86),'wrist.R':(-1.365,2.43,-1.47),'lowerarm01.L':(-.58,2.40,-1.86),'wrist.L':(-.20,2.31,-1.93),'lowerleg01.L':(-.60,2.02,-1.18),'foot.L':(-.60,1.34,-1.16),'lowerleg01.R':(-1.22,1.40,-1.62),'foot.R':(-1.08,1.44,-2.26)},sh,{'hand.R':(1.,.25,-.05),'hand.L':(0,.9,.3)},(.61,.08,.15))
    m=Man(c,P,scale=s,at=at,**sh);J=m.j;print('nose',m.at('head',(0,1.648,.108)).round(2));print('R girl eye',J['eye.R'].round(2),J['eye.L'].round(2),'mouth',J['mouth'].round(2),'hip',J['upperleg01.R'].round(2),J['upperleg01.L'].round(2),'sh',J['upperarm01.R'].round(2),J['upperarm01.L'].round(2),'tip',J['finger3-3.R^'].round(2))
    m.body=np.minimum(m.body,np.where(np.isin(m.L,[5,6]),m.body-.010,m.body)).astype(np.float32) if 0 else fuller(c,m);c.F=m.body.copy();hp=(J['upperleg01.R']+J['upperleg01.L'])/2;up=nrm(J['spine03']-hp);kL=J['lowerleg01.L'];hL=J['upperleg01.L'];kR=J['lowerleg01.R'];hR=J['upperleg01.R'];region=lambda p:(p-hp.astype(np.float32))@up.astype(np.float32)-.17
    # swags are drawn across the seat and the kneeling thigh from her right hip round behind
    sw=lambda x,y,z:(30*(y+.30*(x-hR[0]-.12)**2*2-.30*(z-hR[2])-.16*(x-hR[0]))+1.4*np.sin(3*x+4*z)+.9*np.sin(8*y+2*x),ss(z,hR[2]-.02,hR[2]-.14)*ss(y,1.42,1.6)*(.55+.25*np.sin(4*y+3*x)))
    F=wrap(c,m,region,.028,(24,),.25,.052,sw,1.,[((hR[0]-.16,hR[1]-.12,hR[2]+.02),(.12,.20,.15),.65),((kL[0]-.03,kL[1]+.05,kL[2]-.04),(.12,.10,.15),.65),((hp[0],hp[1]-.02,hp[2]-.26),(.18,.14,.14),.6)]);c.F=np.minimum(c.F,F);B=np.minimum(F,m.body)
    # round the seat: long shallow folds sweeping from her right heel up round to the left hip
    def fo(a,y):
        d=0.
        for y0,sl,cu,A,a0 in((1.36,.10,.05,.022,.9),(1.47,.17,.06,.030,.3),(1.60,.22,.05,.026,-.3),(1.74,.28,.03,.020,-.5),(1.90,.30,.0,.014,-.2)):d=np.maximum(d,A*pleat(y-y0-sl*a+cu*a*a,.014,.060)*ss(np.abs(a-a0),1.9,.9))
        return d
    B=np.minimum(B,seat(c,m.I,(-.90,1.66,-1.83),(.32,.50,.31),fo))
    f=nrm(np.cross(up,V(-1,0,0)));sd=nrm(np.cross(up,f));w0=hp+up*.165;Rg=[w0+sd*.25*math.sin(t)+f*(.19*math.cos(t)+.015)+up*(.06*math.sin(t+.6)-.09*max(0,math.cos(t))) for t in np.linspace(-.3,6.1,15)];rolls(c,B,Rg,6,.050,4.,.006,2)
    c.crisp(.9,.022,.007);w=gaussian_filter(np.isin(m.L,[1,2,7,10]).astype(np.float32),.8);c.F=np.where(w>.5,np.minimum(c.F,m.body),c.F).astype(np.float32);face(c,m);hair_girl(c,m,None,3)
    for g in(-1,1):nipple(c,m,g)
    return c,m
def pleat(x,a,b):
    """one fold in section: steep on one side, easy on the other"""
    return np.exp(-np.abs(x/np.where(x<0,a,b))**1.6)
def seat(c,I,C,R,fold,k=.11):
    """the skirt drawn taut round the haunches and down over the heels: one full rounded form (photograph 81) with a few long folds; fold(azimuth, height) -> metres"""
    q=(I-np.array(C,np.float32))/np.array(R,np.float32);r=(np.hypot(q[...,0],q[...,2])**2.4+np.maximum(q[...,1],0)**2.8)**(1/2.4)+.10*np.minimum(q[...,1],0);d=(r-1)*min(R[0],R[2])
    n=np.abs(d)<.12;a=np.arctan2(q[n][:,0],-q[n][:,2]);d[n]-=fold(a,I[n][:,1]).astype(np.float32);h=np.maximum(k-np.abs(d-c.F),0)/k;c.F=np.minimum(c.F,d)-h*h*k*.25;return c.F
def nipple(c,m,g):
    p=m.at('spine01',(g*.083,1.196,.118))
    for _ in range(6):p=p-c.grad(m.body,p[None],.01)[0]*np.clip(c.at(m.body,p[None])[0],-.06,.06)
    c.ell(p,(.0095*m.s,)*3,.004*m.s)
def left_girl(cell):
    """she crouches, braced on her left hand, and looks out along the street"""
    c=Clay((-.42,1.12,-2.66),(1.66,3.16,-.70),cell,.03);s=1.68;sh=dict(SH,more={'arms':(.08,.12)})
    P={'spine':(6,-12,-4),'neck':(-8,-40,0),'hand.L':(.02,-.90,.35,0),'hand.R':(-.85,.12,-.10,0),'curl.L':[10,30,34,36,38],'curl.R':[14,30,34,36,38],'foot.R':(-.2,-.62,-.6,0),'foot.L':(.2,-.3,1,0)}
    P,at=led(P,(.28,.80,.38),(.06,-.32,.93),(.02,1,-.04),(-.22,-.03,.97),'neck01',(1.01,2.62,-1.38),s,{'lowerarm01.L':(1.29,2.02,-1.52),'wrist.L':(1.305,1.555,-1.47),'lowerarm01.R':(.47,2.18,-1.62),'wrist.R':(.06,2.28,-1.90),'lowerleg01.L':(1.04,1.66,-1.24),'foot.L':(1.08,1.33,-1.58),'lowerleg01.R':(.40,1.48,-1.42),'foot.R':(.20,1.40,-2.10)},sh,{'hand.L':(.0,.15,.95),'hand.R':(0,.9,.3)})
    m=Man(c,P,scale=s,at=at,**sh);J=m.j;print('nose',m.at('head',(0,1.648,.108)).round(2));print('L girl eye',J['eye.R'].round(2),J['eye.L'].round(2),'mouth',J['mouth'].round(2),'hip',J['upperleg01.R'].round(2),J['upperleg01.L'].round(2),'sh',J['upperarm01.R'].round(2),J['upperarm01.L'].round(2),'tipL',J['finger3-3.L^'].round(2))
    m.body=np.minimum(m.body,np.where(np.isin(m.L,[5,6]),m.body-.010,m.body)).astype(np.float32) if 0 else fuller(c,m);c.F=m.body.copy();hp=(J['upperleg01.R']+J['upperleg01.L'])/2;up=nrm(J['spine03']-hp);kL=J['lowerleg01.L'];hL=J['upperleg01.L'];kR=J['lowerleg01.R'];hR=J['upperleg01.R'];region=lambda p:(p-hp.astype(np.float32))@up.astype(np.float32)-.17
    F=wrap(c,m,region,.034,(24,),-.35,.056,None,3.,[((hp[0]+.02,hp[1]+.02,hp[2]-.22),(.20,.12,.14),.7),((kL[0],kL[1]+.04,kL[2]-.03),(.11,.10,.13),.6)]);c.F=np.minimum(c.F,F);B=np.minimum(F,m.body)
    # round the seat: folds fanning from the waist to the floor
    def fo(a,y):
        d=0.
        for a0,sl,A,w in((-1.5,.9,.024,.16),(-.95,.55,.034,.22),(-.42,.20,.026,.17),(.05,-.10,.036,.24),(.55,-.45,.024,.15),(.98,-.60,.034,.22),(1.5,-.9,.026,.18)):d=np.maximum(d,A*pleat(a-a0*(.45+.55*ss(y,2.1,1.3))-sl*(1.55-y)*.5-.05*np.sin(y*9+a0*5),w*.28,w)*ss(y,2.08-.06*np.cos(a0*7),1.50))
        return d
    B=np.minimum(B,seat(c,m.I,(.68,1.58,-1.82),(.27,.47,.28),fo))
    f=nrm(np.cross(up,V(-1,0,0)));sd=nrm(np.cross(up,f));w0=hp+up*.165;Rg=[w0+sd*.25*math.sin(t)+f*(.19*math.cos(t)+.015)+up*(.06*math.sin(t+.6)-.09*max(0,math.cos(t))) for t in np.linspace(-.3,6.1,15)];rolls(c,B,Rg,6,.050,4.,.006,6)
    c.crisp(.9,.022,.007);w=gaussian_filter(np.isin(m.L,[1,2,7,10]).astype(np.float32),.8);c.F=np.where(w>.5,np.minimum(c.F,m.body),c.F).astype(np.float32);face(c,m);hair_girl(c,m,None,9)
    for g in(-1,1):nipple(c,m,g)
    return c,m
def group(cell):
    """all three on one lattice, with the spear"""
    lo=np.array([-1.66,1.18,-2.66]);n=np.ceil((np.array([1.66,4.80,-.14])-lo)/cell).astype(int)+1;c=Clay(lo,lo+(n-1)*cell,cell,.03);F=np.full(c.F.shape,.3,np.float32);fo=[]
    for w in('queen','right_girl','left_girl'):
        z=np.load(W+'w_'+w+'.npz');q=z['F'].astype(np.float32);d=(z['lo']-c.lo)/cell;i0=np.floor(d).astype(int);f=d-i0
        from scipy.ndimage import shift
        q=shift(q,f,order=1,mode='nearest');a=np.maximum(i0,0);b=np.minimum(i0+np.array(q.shape),c.F.shape);t=tuple(slice(x,y) for x,y in zip(a,b));F[t]=np.minimum(F[t],q[tuple(slice(x-p,y-p) for x,y,p in zip(a,b,i0))]);fo.append(tuple(map(float,z['head'])))
    c.F=F;tip=V(-.68,5.15,-.18);bs=V(-.683,4.80,-.262);lo_=V(-.80,1.60,-1.035);h=V(-.710,4.26,-.393)
    c.wire([lo_,h*.6+lo_*.4,h,bs],.0215,6,7);u=nrm(tip-bs);side=V(1,0,0)
    c.wire([bs-u*.06,bs-u*.05,bs-u*.02,bs+u*.0,bs+u*.02],[.024,.038,.030,.038,.026],2,8)
    c.wire([bs+u*q for q in(.01,.05,.10,.16,.24,.31,.355)],[.022,.038,.070,.066,.044,.020,.003],4,4,1/2.6,(0,0,1))
    return c,fo
if __name__=='__main__':
    import time;T0=time.time();which=sys.argv[1];cell=float(sys.argv[2]);import boudwomen as B
    if which=='group':
        c,fo=B.group(cell);tris=int(sys.argv[4]);m=c.mesh(tris,.35,focus=[(fo[0],.24,2.1),(fo[1],.22,1.9),(fo[2],.22,1.9)]);save('boudwomen',m,sys.argv[3],.022);print(len(m['f']),time.time()-T0);sys.exit()
    c,m=getattr(B,which)(cell);np.savez(W+'w_'+which+'.npz',F=np.clip(c.F,-1,1).astype(np.float16),lo=c.lo,c=c.c,head=m.at('head',(0,1.655,.08)));print(which,c.F.shape,round(time.time()-T0))
