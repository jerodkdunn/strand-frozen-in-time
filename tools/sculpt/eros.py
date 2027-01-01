"""Anteros on the Shaftesbury Memorial: a winged youth leaning off one foot, a sash blown behind him, a bow just loosed.
Pose, wings, bow and sash are placed from photographs 58 to 64 (erospose.py, eroshead.py, tri.py). Space: figure's left, up, forward; 1 unit = 1.22 m on the memorial."""
import json,sys
from dress import *
from erospose import SH,VIEWS,cam,C0
Q=json.load(open('eros_pose.json'));CM={int(k):np.array(a) for k,a in Q['cams'].items()}
U=lambda a:np.asarray(a,float)/(np.linalg.norm(a)+1e-12)
def ray(k,uv,z=None,x=None,y=None):
    """the point on the sight line through pixel uv of photograph k that has the given z (or x, or y)"""
    a=CM[k];f=VIEWS[k][0];i,v=(2,z) if z is not None else (0,x) if x is not None else (1,y);lo=np.zeros(3);from scipy.optimize import fsolve
    def g(w):p=np.insert(w,i,v);return cam(a,p[None],f,C0)[0]-np.array(uv,float)
    return np.insert(fsolve(g,[.3,1.1] if i else [1.1,.1]),i,v)
class Part:
    """a window on the clay, so that small things cost little"""
    def __new__(cls,c,lo,hi):
        i0=np.clip(np.floor((np.asarray(lo)-c.lo)/c.c).astype(int),0,c.n-2);i1=np.clip(np.ceil((np.asarray(hi)-c.lo)/c.c).astype(int)+1,i0+2,c.n);s=Clay.__new__(Clay);s.lo=c.lo+i0*c.c;s.c=c.c;s.n=i1-i0;s.k=c.k;s.rng=c.rng;s.off=np.zeros(3);s.R=np.eye(3);s.W=[];s.sl=tuple(slice(a,b) for a,b in zip(i0,i1));s.F=c.F[s.sl].copy();return s
def lay(c,P,t,k=0,sub=False):
    P=np.asarray(P);m=np.max(t)+k+4*c.c;s=Part(c,P.reshape(-1,3).min(0)-m,P.reshape(-1,3).max(0)+m);s.sheet(P,t,k,sub);c.F[s.sl]=s.F
def bez(P,n):
    P=spline(np.asarray(P,float),12);l=np.r_[0,np.cumsum(np.linalg.norm(np.diff(P,axis=0),axis=1))];return np.stack([np.interp(np.linspace(0,l[-1],n),l,P[:,j]) for j in range(3)],1)
def feather(c,P,N,w,t=.0065,tilt=.012,camber=.006,shape=(.45,.85,1.,1.,.92,.70,.0),shaft=.0045,k=.0015,edge=1,lift=0.):
    """one feather: P its quill, N the way it faces, w half its width; tilt lifts one edge over its neighbour like a slate"""
    n=22;C=bez(P,n);T=np.gradient(C,axis=0);T/=np.linalg.norm(T,axis=1,keepdims=True);N=np.broadcast_to(np.asarray(N,float),(n,3));N=N-T*(N*T).sum(1)[:,None];N/=np.linalg.norm(N,axis=1,keepdims=True);S=np.cross(T,N);f=np.linspace(0,1,n);W=w*np.maximum(np.interp(f,np.linspace(0,1,len(shape)-1)*.94,shape[:-1])*np.sqrt(np.clip(1-(1-np.clip((1-f)*np.linalg.norm(np.diff(C,axis=0),axis=1).sum()/(w*1.15),0,1))**2,0.004,1)),.04)
    v=np.linspace(-1,1,9);G=C[:,None]+S[:,None]*(W[:,None,None]*(v[None,:,None]))+N[:,None]*((edge*tilt*v+camber*(1-v*v)+lift)[None,:,None]*np.minimum(1,W/w+.2)[:,None,None]);G=G-T[:,None]*(.18*w*np.abs(v)**2.)[None,:,None]
    lay(c,G,t*np.interp(f,[0,.7,1],[1,.8,.55])[:,None]*np.ones(9),k)
    if shaft:
        for sg in(1,-1):s=C+N*(camber+lift+sg*t*.72);c.tube(s[1:-2],[shaft*1.3,shaft,shaft*.5],.0015,2)
def wing(c,lead,tips,face,w,base,cov,arm,bow=.10,camb=.02,w0=1.,edge=1,rows=(),count=0):
    """lead: front edge from shoulder to tip; tips: ends of the long feathers from the tip inwards; base(q): how far out along the front edge each one springs"""
    L=bez(lead,200);T=np.asarray(tips,float);T=bez(T,count) if count else T;n=len(T);at=lambda u:L[int(np.clip(u,0,1)*199)];face=U(face)
    def quill(q,f1=1.):
        i=q*(n-1);j=int(min(i,n-2));e=T[j]*(1-i+j)+T[j+1]*(i-j);b=at(base(q));d=e-b;l=np.linalg.norm(d);s=U(np.cross(d,face));fw=at(min(1,base(q)+.3))-b;s*=np.sign(s@fw+1e-9);u=np.linspace(0,f1,7);return b-s*w(q)*.92*max(0,1-q*n*.5)*np.minimum(1,u*5+.3)[:,None]+d*u[:,None]+(s*bow(q)*l)[None]*(4*u*(1-u))[:,None]+(face*camb*l)[None]*(4*u*(1-u))[:,None]
    g=np.array([quill(q,.80) for q in np.linspace(0,1,30)]);lay(c,g,.006,.003)     # a skin behind the feathers, so that no light comes through
    for i in range(n):
        q=i/(n-1);ww=w(q)
        feather(c,quill(q),face,ww,edge=edge,shape=(.55,.8,.95,1.,1.,.97,0) if i else (.7,.85,.95,.95,.9,.85,0))
    for r,(ln,wd,lf,den) in enumerate(rows):
        m=int(n*(1.25+.25*r)*den)
        for sg in(1,-1):
            for i in range(m)[::-1]:
                q=(i+.5*(r%2)+.25)/m;P=quill(q,ln*(1.05-.25*q if cov else 1));l=np.linalg.norm(P[-1]-P[0]);feather(c,P,face*sg,min(wd*(1.05-.1*q),l*.45),.006,.007,.008,(.75,.95,1.05,1.05,1.,.95,0),0,edge=edge*sg,lift=lf)
    A=[at(u) for u in np.linspace(0,.62,9)];c.tube(A,np.interp(np.linspace(0,1,9),np.linspace(0,1,len(arm)),arm),.022,5,flat=.8,axis=face)
def ribbon(c,P,N,w,t=.008,nf=4,amp=.010,seed=0,roll=.0,k=.004,sh=(1,1),n=60,tw=0.):
    """a length of cloth along P, facing N (one or one per point), gathered into nf folds with sharp ridges"""
    C=bez(P,n);T=np.gradient(C,axis=0);T/=np.linalg.norm(T,axis=1,keepdims=True);N=np.asarray(N,float);N=np.broadcast_to(N,(n,3)) if N.ndim==1 else np.stack([np.interp(np.linspace(0,1,n),np.linspace(0,1,len(N)),N[:,j]) for j in range(3)],1);S=np.cross(T,N);S/=np.linalg.norm(S,axis=1,keepdims=True);N=np.cross(S,T);f=np.linspace(0,1,n);v=np.linspace(-1,1,14*nf+1);W=np.interp(f,np.linspace(0,1,len(sh)),sh)*w
    g=np.random.default_rng(int(seed*97)+5);h=np.zeros((n,len(v)))
    for i in range(nf+1):
        c0=-1+2*(i+.65*(g.random()-.5))/nf;dr=.32*(g.random()-.5);a0=.55+.75*g.random();ph=g.random()*6.3;q=c0+dr*(2*f-1)+.07*np.sin(f*6+ph);wd=(.22+.16*g.random())*(1+.35*np.sin(f*4+ph))/max(nf,2)*3;on=np.clip(.25+1.1*np.sin(np.pi*np.clip(f*(1+.3*g.random())-.15*g.random(),0,1)),.1,1)
        x=(v[None]-q[:,None])/wd[:,None];lean=1+.55*np.sign(g.random()-.5)*np.sign(x);h=np.maximum(h,(a0*on)[:,None]*np.clip(1-np.abs(x)*lean,0,None)**1.25)
    h=(h-.25)*amp*2.6*np.interp(f,np.linspace(0,1,len(sh)),np.clip(np.asarray(sh,float),.5,1.3))[:,None]-roll*w*np.abs(v[None])**3
    G=C[:,None]+S[:,None]*(W[:,None]*v[None])[...,None]+N[:,None]*h[...,None];lay(c,G,t,k)
def hit(m,k,uv,out=.0):
    """where the sight line through a pixel first meets the body"""
    a=ray(k,uv,z=1.2);b=ray(k,uv,z=-.9);t=np.linspace(0,1,2500)[:,None];P=a*(1-t)+b*t;ok=((P>m.c.lo+.01)&(P<m.c.lo+m.c.n*m.c.c-.02)).all(1);d=np.where(ok,m.c.at(m.body,P),9.);i=np.argmax(d<out) if (d<out).any() else d.argmin();return P[i]
def head(c,m):
    H=lambda *p:m.G['head']@(np.asarray(p,float)-m.J[m.b['head']['head']])+m.j['head'];h=lambda P:np.array([H(*p) for p in P])
    skull=c.copy();R=m.G['head'];inv=lambda P:(np.asarray(P)-m.j['head'])@R+m.J[m.b['head']['head']]
    # a close cap of hair, then locks combed off the brow, back over the ears, to a roll at the nape
    c.frame(H(0,1.578,.052),R);c.ell((0,0,0),(.083,.086,.106),.006);c.frame();cap=c.copy()
    for sg in(-1,1):
        for r,(y,rr) in enumerate(((1.622,.0125),(1.602,.0145),(1.580,.0155),(1.558,.0150),(1.537,.0135))):
            k=r/4;c.tube(h([(sg*.012,y+.022-.030*k,.142-.004*r),(sg*.045,y+.012-.006*k,.128),(sg*.077,y-.004,.082),(sg*.091,y-.018,.030),(sg*.083,y-.030,-.022),(sg*.045,y-.036+.01*r,-.058),(sg*.0,1.545-.004*r,-.066)]),np.array([.006,.010,1.15*rr,1.25*rr,1.2*rr,rr,.006]),.003,6,gn=5,gd=.30,gp=r*1.7+sg,flat=.8,axis=R@[sg,0,.2])
        for i in range(6):   # tumbled ends low over the ear
            a=i/5;c.tube(h([(sg*.080,1.575-.012*i,.070-.020*i),(sg*(.094),1.548-.008*i,.058-.022*i),(sg*(.092),1.525-.005*i,.040-.022*i),(sg*(.078),1.522-.003*i,.050-.02*i)]),[.006,.011,.010,.004],.002,5,gn=4,gd=.3,gp=i)
    S=c.surface(cap,70,lambda P:(lambda q:(q[:,1]>1.615)&(q[:,2]<.145))(inv(P)),3)
    way=lambda q:R@np.array([np.sign(inv(q)[0]+1e-4)*.55,-.25,-.8]);c.hair(cap,S,way,.085,(.010,.003),(.001,.006),.5,.0015,8,.7,1.,5,.32)
    # fringe
    for i in range(9):
        x=-.052+.013*i;c.tube(h([(x*.7,1.640,.120),(x,1.626,.146),(x+.007,1.608,.152),(x+.016*(1 if i%2 else -1),1.596,.147-abs(x)*.25)]),[.005,.0085,.008,.0025],.0015,5,gn=3,gd=.3,gp=i)
    # the winged fillet: on each side a front wing that rises over the brow and a shorter one behind it
    c.tube(h([(np.sin(a)*.088,1.632+.004*np.cos(a),.050+np.cos(a)*.108) for a in np.linspace(0,6.283,30)]),.0062,.001,2)
    for sg in(-1,1):
        r0=np.array([sg*.090,1.632,.120])
        for i in range(7):
            q=i/6;t=np.array([sg*(.022+.010*q),1.668+.080*q-.018*q*q,.232-.135*q+.0*sg]);mid=(r0+t)/2+np.array([sg*.016,.022,.010-.02*q]);b=r0+np.array([0,.010*q,-.012*q])
            feather(c,h([b,mid,t]),R@U([sg*.9,.35,.25]),.0078,.0036,.0022,.001,(.6,.9,1,.95,.8,.55,0),0,edge=1)
        for i in range(5):
            q=i/4;b=r0+np.array([-sg*.002,-.010+.006*i,-.004-.008*i]);t=b+np.array([sg*.004,.030+.010*q,.040-.045*q]);feather(c,h([b,(b+t)/2+[sg*.010,.004,0],t]),R@U([sg,.2,.1]),.0105,.0045,.002,.003,(.8,1,1.05,1,.9,.7,0),0)
        r1=np.array([sg*.088,1.630,.028])
        for i in range(6):
            q=i/5;t=r1+np.array([sg*(.030+.012*q),.090-.040*q,-.030-.075*q]);feather(c,h([r1+[0,0,-.01*i],(r1+t)/2+[sg*.016,.012,-.004],t]),R@U([sg,.25,.0]),.0145,.0055,.003,.003,(.8,1.0,1.05,1,.9,.7,0),.0016)
        for i in range(5):
            b=r1+np.array([sg*.004,-.012,.012-.012*i]);t=b+np.array([sg*.014,.040,-.022]);feather(c,h([b,(b+t)/2+[sg*.012,0,0],t]),R@U([sg,.2,0]),.013,.006,.002,.004,(.8,1,1.05,1,.9,.7,0),0)
def bow(c):
    T,B=np.array([.885,1.155,.591]),np.array([.586,.269,.478]);g=np.array([.804,.689,.590]);ht=np.array([.842,.883,.633]);hb=np.array([.727,.560,.580]);a=U(T-B);fw=U((g-(T+B)/2)-a*((g-(T+B)/2)@a))
    up=[g+a*.075,g+a*.105+fw*.010,ht-fw*.004,ht+a*.075+fw*.006,ht+a*.150-fw*.006,T-a*.045+fw*.002,T+a*.000,T+a*.012-fw*.014,T+a*.000-fw*.022]
    dn=[g-a*.065,g-a*.095+fw*.010,hb+fw*.002,hb-a*.080+fw*.012,hb-a*.170-fw*.002,B+a*.050-fw*.004,B+a*.0,B-a*.012-fw*.010,B-a*.002-fw*.020]
    for P in(up,dn):
        c.tube(P,[.012,.015,.021,.0165,.0125,.009,.0070,.0062,.0052],.003,8,gn=4,gd=.20);sg=1 if P is up else -1;o=P[2]-fw*.014
        s=np.linspace(0,7.5,26);c.tube([o-fw*(.004+.019*np.cos(q)*(1-q/11))+a*sg*(-.020+.019*np.sin(q)*(1-q/11)) for q in s],np.linspace(.0085,.0045,26),.0015,2)
        for d_,r_ in((.0,.022),(.013,.018)):c.tube([P[0]+a*sg*(d_-.012),P[0]+a*sg*(d_-.006)],r_,.002,1)
    c.tube([g-a*.075,g,g+a*.085],[.0125,.0145,.0125],.002,4)
    return T,B,a,fw
def neck(m):
    """the cut between head and body, hidden in the neck: how far a point is inside the head's share"""
    a=m.j['neck02'];u=U(m.j['head']-m.j['neck01']);o=m.j['head']+m.G['head']@np.array([0,.09,.03]);return lambda p:np.minimum((p-a)@u,.185-np.linalg.norm(p-o,axis=-1))
def grid(c,f):
    """f at every cell, a slab at a time"""
    O=np.empty(c.F.shape,np.float32);y,z=[np.arange(n)*c.c+o for n,o in zip(c.n[1:],c.lo[1:])];Y,Z=np.meshgrid(y,z,indexing='ij')
    for i in range(c.n[0]):O[i]=f(np.stack([np.full_like(Y,c.lo[0]+i*c.c),Y,Z],-1))
    return O
def posed():
    P={k:tuple(a) for k,a in Q['pose'].items()};P['hand.L']=(*U([.62,-.10,.60]),-15);P['curl.L']=(38,62,66,66,64);P['hand.R']=(*U([.62,-.30,.42]),20);P['curl.R']=(12,30,42,52,58);return P
def heads(cell,tris,out):
    c=Clay((.27,1.02,-.04),(.80,1.52,.66),cell,.01);m=Man(c,posed(),**SH);N=neck(m);c.F=np.maximum(m.body,-grid(c,N)-.006).astype(np.float32);c.crisp(.5,.008,.0015);head(c,m);c.crisp(.5,.007,.0015);o=m.j['head']+m.G['head']@np.array([0,.11,.11]);M=c.mesh(tris,focus=[(o,.085,1.7)]);save('eroshead',M,out)
def left(cell,tris,out):
    c=Clay((.28,.60,-.56),(1.46,1.50,.38),cell,.02)
    T=[(1.370,1.201,.076),(1.251,1.248,-.004),(1.149,1.269,-.079),(1.042,1.294,-.104),(.938,1.283,-.155),(.835,1.259,-.187),(.735,1.206,-.201),(.613,1.221,-.286),(.57,1.176,-.341),(.472,1.107,-.405),(.410,1.04,-.427),(.371,.943,-.413),(.36,.82,-.19)]
    wing(c,[(.36,1.17,.08),(.47,1.235,.17),(.633,1.317,.262),(.80,1.335,.255),(1.0,1.322,.265),(1.18,1.272,.285),(1.300,1.212,.24),(1.370,1.201,.076)],T+[(.352,.72,-.02)],(.05,.90,-.40),lambda q:.085-.022*q+.006*(q<.03),lambda q:.52-.44*q,True,(.055,.050,.038,.026,.014),bow=lambda q:.065+.01*q,camb=.05,edge=1,rows=((.52,.074,.010,.72),(.36,.066,.018,.72),(.20,.054,.026,.75)),count=15)
    c.crisp(.6,.010,.003);save('eroswl',c.mesh(tris),out)
def right(cell,tris,out):
    c=Clay((-.30,.90,-.22),(.44,2.34,.34),cell,.02)
    T=[(.045,2.268,.228),(-.040,2.145,.208),(-.100,1.985,.140),(-.098,1.772,.105),(-.110,1.59,.06),(-.10,1.44,.03),(-.10,1.29,-.01),(-.06,1.14,-.05),(.0,1.02,-.06)]
    wing(c,[(.26,1.19,.05),(.285,1.36,-.01),(.285,1.55,-.03),(.255,1.76,-.01),(.215,1.92,.035),(.130,2.11,.125),(.045,2.268,.228)],T,(.18,-.08,1.),lambda q:.076-.004*q,lambda q:.50-.42*q,True,(.060,.055,.045,.034,.016),bow=lambda q:.055,camb=-.03,edge=-1,rows=((.42,.078,.012,.62),(.22,.064,.021,.66)))
    c.crisp(.6,.010,.003);save('eroswr',c.mesh(tris),out)
def make(cell,tris,out,stage=9):
    c=Clay((-.42,-.10,-.93),(.96,1.46,.74),cell,.02);P=posed()
    m=Man(c,P,**SH);c.F=m.body.copy();J=m.j;print('body',flush=True)
    for pts,wd,dp in (([(.012,1.36,.1),(.004,1.27,.13),(.0,1.20,.13)],.020,.006),([(.0,1.18,.12),(.0,1.08,.12),(.0,.99,.12)],.018,.0045),([(.018,1.205,.13),(.065,1.195,.12),(.115,1.225,.09)],.024,.007),([(.012,1.165,.12),(.055,1.11,.11),(.095,1.05,.085)],.030,.006),([(.008,1.125,.12),(.055,1.118,.11)],.014,.003),([(.008,1.065,.12),(.060,1.06,.11)],.014,.003),([(.060,1.12,.11),(.066,1.03,.11),(.058,.95,.10)],.022,.0045),([(.135,.985,.05),(.100,.93,.085),(.050,.885,.09)],.024,.006)):
        for g in(1,-1):
            if g<0 and pts[0][0]<.001:continue
            q=m.trunk(np.array(pts)*[g,1,1]);c.score(q,wd,dp*.38,wd*.9)
    c.crisp(.45,.016,.003);m.body=c.F.copy()
    if stage>1:
        # what cloth lies on: the right thigh is wrapped
        ax=J['lowerleg01.R']-J['upperleg01.R'];L=np.linalg.norm(ax);ax/=L;s=(m.I-J['upperleg01.R'])@ax/L;r=np.linalg.norm(m.I-J['upperleg01.R']-(s*L)[...,None]*ax,axis=-1);w=np.clip((s-.02)/.10,0,1)*np.clip((.96-s)/.05,0,1)*(r<.16)*np.isin(m.L,np.unique(m.L[(np.abs(m.body)<.02)&(s>.2)&(s<.9)&(r<.14)]))
        w=gaussian_filter(w.astype(np.float32),.006/cell);cl=np.where(w>.02,m.body-.013*w,9.).astype(np.float32);keep=c.F;c.F=cl;ph=lambda p:np.cross(p-J['upperleg01.R'],ax)+ax*.25*np.linalg.norm(p-J['upperleg01.R'],axis=1)[:,None]
        mid=lambda f:J['upperleg01.R']*(1-f)+J['lowerleg01.R']*f;c.folds([(mid(.3),.15,ph,.010),(mid(.75),.15,ph,.009)],.013);thigh=c.F;c.F=np.minimum(keep,np.where(w>.02,thigh,9.)).astype(np.float32)
        X=lambda q,o=.0:hit(m,61,q)+U(ray(61,q,z=1.2)-ray(61,q,z=0.))*o
        band=np.array([X(q,.016) for q in((572,817),(533,836),(489,859),(444,874),(400,878),(378,886))]);Lk=J['upperleg01.R']+[-.02,.0,-.10]
        knot=np.array([.262,.868,.095]);ribbon(c,np.vstack([[knot],band,[band[-1]+[-.012,-.004,-.07],Lk+[-.05,.02,-.02]]]),np.array([[.3,-.3,1],[.1,-.35,1],[0,-.4,1],[-.2,-.4,1],[-.9,-.3,.4],[-1,0,-.4]]),.056,.006,4,.016,.7,sh=(.45,.75,1.0,1.15,1.2,1.15,1.1,1),k=.006)
        e=np.array([X((470,868),.03),X((436,905),.045),X((430,935),.035),X((446,950),.02)]);ribbon(c,e,(.2,-.2,1),.038,.006,2,.016,2.,sh=(.7,1.1,1.05,.6))
        # the sash: gathered on the left shoulder, down the flank to the knot; a loose loop hanging outside it
        ribbon(c,[(.36,1.195,.17),(.435,1.165,.135),(.435,1.08,.075),(.405,.98,.045),(.335,.905,.060),knot],np.array([[.3,1,0],[.9,.4,-.2],[1,0,-.25],[.95,-.2,-.2],[.8,-.5,.2],[.4,-.4,1]]),.074,.006,5,.017,1.3,sh=(.55,.8,1.15,1.1,.8,.5),k=.006)
        lp=[(.43,1.10,.045),ray(61,(686,728),z=-.01),ray(61,(680,780),z=-.01),ray(61,(640,812),z=.02),ray(61,(596,815),z=.07),knot+[0,-.01,.0]];ribbon(c,lp,np.array([[.8,0,.5],[.5,-.1,.9],[.3,-.5,1],[.1,-.5,1]]),.050,.006,3,.018,3.1,sh=(.8,1.1,1.1,1.0,.8,.45),k=.005)
        # behind the shoulders it blows up over the right arm, falls behind the elbow and streams away to a curl
        ar=[(.37,1.20,.13),ray(60,(516,533),z=.03),ray(60,(464,487),z=.0),ray(60,(397,470),z=.0),ray(60,(334,500),z=.02),ray(60,(312,548),z=.0),ray(60,(330,610),z=-.03),ray(60,(372,650),z=-.04)]
        ribbon(c,ar,np.array([[0,.8,.4],[.3,.3,1],[.1,-.2,1],[0,-.5,1],[-.5,-.2,1],[-.8,.2,.6],[-.3,.3,1]]),.046,.006,2,.014,.2,sh=(.7,.9,1.1,1.1,1,1,.9,.7),k=.004,n=90)
        st=[ray(60,(372,650),z=-.05),ray(60,(334,682),z=-.05),ray(60,(284,703),z=-.02),ray(60,(248,712),z=.02),ray(60,(230,730),z=.05),ray(60,(234,752),z=.06),ray(60,(250,757),z=.05)];ribbon(c,st,(.15,.55,.8),.032,.0065,2,.008,1.,sh=(1.2,1.1,.9,.75,.65,.6,.5),k=.003)
        print('cloth',flush=True)
    bow(c);c.F=np.maximum(c.F,grid(c,neck(m)));m.I=m.F=m.L=None
    c.crisp(.7,.012,.004)
    M=c.mesh(tris,focus=[(np.array([.79,.69,.57]),.10,1.5)]);save('eros',M,out);T,B,a,fw=.0,0,0,0
    return M
if __name__=='__main__':dict(body=make,head=heads,wl=left,wr=right)[sys.argv[1]](float(sys.argv[2]),int(sys.argv[3]),os.path.abspath('../../mesh'))
