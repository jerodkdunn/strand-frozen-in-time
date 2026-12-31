"""The two fountain groups in Trafalgar Square, laid out from side photographs: places are read in picture pixels, depth is judged from what overlaps what.
The people are anatomical bodies (body.py) set to directions seen in the photographs."""
from dress import *
def scales(c,T,R,size=.095,dep=.013,ends=(.10,.10)):
    """overlapping scales on the skin of a tube with spine T and radii R, fading out at both ends"""
    from scipy.spatial import cKDTree
    Q=spline(np.array(T,float),24);n=len(Q);t=np.linspace(0,1,n);r=np.interp(t,np.linspace(0,1,len(R)),R);D=np.gradient(Q,axis=0);D/=np.linalg.norm(D,axis=1,keepdims=True)
    U=np.zeros_like(Q);u=np.cross(D[0],[.3,1,.2])
    for i in range(n):u=u-D[i]*(u@D[i]);u/=np.linalg.norm(u);U[i]=u
    V_=np.cross(D,U);L=np.concatenate([[0],np.cumsum(np.linalg.norm(np.diff(Q,axis=0),axis=1))]);I=np.argwhere(np.abs(c.F)<3*c.c);p=I*c.c+c.lo
    d,k=cKDTree(Q).query(p);g=d/r[k];m=(g>.72)&(g<1.22);I,p,k,g=I[m],p[m],k[m],g[m];o=p-Q[k];l=L[k]+(o*D[k]).sum(1);a=np.arctan2((o*V_[k]).sum(1),(o*U[k]).sum(1))/6.28318+.5
    N=max(6,round(6.28*float(np.mean(r))/size));h=l/(size*.62);best=np.full(len(p),-9.)
    for dr in(0,1):           # this row, and the one it is tucked under
        row=np.floor(h)-dr;x=((a*N+.5*(row%2))%1-.5)*2;y=h-row;edge=1.55-.62*x*x-y;best=np.maximum(best,np.where(edge>0,np.minimum(1,edge*5)*(.35+.42*y)*(1-.25*x*x),-9.))
    w=np.clip(l/L[-1]/ends[0],0,1)*np.clip((1-l/L[-1])/ends[1],0,1)*np.clip((g-.72)/.12,0,1)*np.clip((1.22-g)/.12,0,1)
    c.F[I[:,0],I[:,1],I[:,2]]-=(dep*w*(np.maximum(best,0)-.45)).astype(np.float32)
def fluke(c,p,d,up,s,n=9,spread=70,k=.012):
    n=int(n*1.45)
    """a ribbed tail fin: n rays fanned about d in the plane that holds up"""
    p=V(*p);d=V(*d);d/=np.linalg.norm(d);u=V(*up);u=u-d*np.dot(u,d);u/=np.linalg.norm(u);w=np.cross(d,u)
    for i in range(n):
        a=math.radians(-spread+2*spread*i/(n-1));L=s*(.72+.28*abs(math.sin(a*1.1)));e=d*math.cos(a)+u*math.sin(a);c.tube([p,p+e*L*.5+w*.05*s,p+e*L+w*-.02*s],[.05*s,.078*s,.058*s],k*.4,3,flat=.42,axis=w,gn=5,gd=.34)
def dolphin(c,P,s,up=(0,1,0)):
    """dolphin along the spine P (nose first), body radius s"""
    Q=spline(np.array(P,float),6);n=len(Q);t=np.linspace(0,1,n);R=np.interp(t,[0,.05,.12,.17,.34,.55,.85,1],[.11,.17,.23,.50,1,.86,.32,.15])*s;u=V(*up)
    c.tube(Q,R,.02,1);i=int(n*.46);d=Q[i+1]-Q[i];d/=np.linalg.norm(d);w=np.cross(d,u);w/=np.linalg.norm(w);v=np.cross(w,d);b=Q[i]+v*R[i]*.85;c.tube([b-d*s*.3,b+v*s*.55+d*s*.35,b+v*s*.75+d*s*.8],[.22*s,.13*s,.03*s],.015,4,flat=.4,axis=w)
    j=int(n*.28)
    for g in(-1,1):q=Q[j]+w*g*R[j]*.8-v*R[j]*.4;c.tube([q,q+w*g*s*.55-v*s*.45+d*s*.5,q+w*g*s*.7-v*s*.7+d*s*.95],[.24*s,.18*s,.04*s],.015,4,flat=.4,axis=v);e=Q[int(n*.15)]+w*g*R[int(n*.15)]*.92+v*.1*s;c.ell(e,(.09*s,)*3,.004)
    e=Q[-1];d=Q[-1]-Q[-2];d/=np.linalg.norm(d)
    for g in(-1,1):c.tube([e-d*s*.1,e+d*s*.4+w*g*s*.55,e+d*s*.55+w*g*s*1.05],[.2*s,.2*s,.04*s],.015,4,flat=.4,axis=v)
    a,b=Q[0],Q[int(n*.13)];c.cut('tube',[(a+b*0)-v*R[0]*.1+w*g*R[0] for g in(-1,1)],.004,.004,2)

def euler(M):
    """yaw, pitch, roll of clay.rot"""
    p=math.asin(max(-1,min(1,M[1,2])));return math.degrees(math.atan2(M[0,2],M[2,2])),math.degrees(p),math.degrees(math.atan2(M[1,0],M[1,1]))
def axes(up,front):
    u=V(*up);u/=np.linalg.norm(u);f=V(*front);f=f-u*(f@u);f/=np.linalg.norm(f);return np.column_stack([np.cross(u,f),u,f])
def set_body(c,P,up,front,hup,hfront,anchor,to,scale,**sh):
    """turn the trunk so that its axis runs along up and its chest looks to front; same for the head; put joint anchor at to"""
    P=dict(P);P['root']=euler(axes(up,front));v=shaped(**sh);v=(v-[0,v[base()[1]].reshape(-1,3)[:,1].min(),0])*scale
    P['head']=(0,0,0);_,j,G,_=pose(v,P);P['head']=euler(G['neck03'].T@axes(hup,hfront));_,j,G,_=pose(v,P);return Man(c,P,scale=scale,at=V(*to)-j[anchor],sub=1,**sh)
def lay(c,m,parts,k,near=None,r=.3):
    """join the chosen parts of a body to the clay; blended by k only around near"""
    w=gaussian_filter(np.isin(m.L,parts).astype(np.float32),1.);B=np.where(w>.5,m.body,np.maximum(m.body,(.5-w)*2*c.c*2)).astype(np.float32)
    if near is None:c.F=np.minimum(c.F,B);return
    kk=np.maximum(k*np.clip(1.4-np.linalg.norm(m.I-V(*near).astype(np.float32),axis=-1)/r,0,1),1e-4);h=np.maximum(kk-np.abs(c.F-B),0)/kk;c.F=(np.minimum(c.F,B)-h*h*kk*.25).astype(np.float32)
def tresses(c,m,back,L=.42,n=34,seed=3,wave=.05,r=.030):
    """heavy modelled hair: locks start at the hairline, hug the skull, and stream away along back"""
    g=np.random.default_rng(seed);s=m.s;C=m.at('head',(0,1.665,.030));R=m.G['head'];back=V(*back);back/=np.linalg.norm(back);side=np.cross(back,V(0,1,0));side/=np.linalg.norm(side);up=np.cross(side,back);b=R.T@back
    c.ell(C,V(.080,.100,.100)*s,.004,euler(R));E=V(.083,.103,.104)
    for i in range(n):
        a=math.radians(-118+236*(i+.5*g.random())/n);d0=V(math.sin(a)*.95,math.cos(a)*.80+.12,.50-.35*abs(math.sin(a)));d0/=np.linalg.norm(d0);d1=b+V(*g.normal(size=3))*.30;d1/=np.linalg.norm(d1);P=[];ph=g.random()*6.28;l=L*s*g.uniform(.65,1.15)
        for q in np.linspace(0,1,6):d=d0*(1-q)+d1*q+V(0,.35*math.sin(q*3.14),0)*0;d/=np.linalg.norm(d);P.append(C+R@(d*E*(1+.05*math.sin(q*3.1)))*s)
        e=P[-1]-C
        for u in np.linspace(.2,1,7):w=wave*s*(u**.7);P.append(C+e*(1+.25*u)+back*l*u+(side*math.cos(ph+u*6.)+up*math.sin(ph+u*6.))*w*1.1+up*.03*s*math.sin(u*3))
        k=g.uniform(.85,1.25);c.tube(P,np.interp(np.linspace(0,1,len(P)),[0,.2,.6,.85,1],[.012,.022,.030,.022,.004])*s*k,.004,5,flat=.72,axis=R@V(0,.4,1),gn=5,gd=.34)
def mermaid(cell=.0090,tris=17000):
    c=Clay((-1.02,-.12,-1.36),(.80,1.98,1.42),cell,.05);X=lambda px,py,x:(x,(838-py)*.00225,(px-560)*.00225);T=lambda P:[X(*p) for p in P]
    # the great body: hips sink into it, it swells down to the water and rises behind in an arch
    c.ell(X(430,650,-.02),(.50,.43,.66),.05).ell(X(640,660,.02),(.40,.34,.36),.20);c.tube(T([(330,650,-.02),(215,560,-.05),(205,440,-.02),(255,365,.10),(345,390,.24),(450,520,.26)]),[.40,.345,.290,.235,.235,.26],.10,8)
    c.tube(T([(400,810,-.02),(480,815,0)]),[.24,.24],.10)
    B=c.copy()
    # tail: over the near side, coiled like a horn, fin to the water
    A=T([(730,690,-.10),(735,610,-.33),(650,600,-.50),(555,640,-.60),(530,715,-.63),(580,765,-.62),(660,745,-.57)]);RA=[.22,.215,.200,.175,.150,.115,.075];c.tube(A,RA,.02,8);scales(c,A,RA,.050,.012,(.25,.03))
    fluke(c,X(650,745,-.57),(.05,-.72,.70),(0,.55,.6),.36,10,48,.008)
    c.tube(T([(735,560,-.12),(690,560,-.36),(585,560,-.52),(500,600,-.63),(455,680,-.69),(480,770,-.69)]),[.02,.034,.036,.034,.028,.012],.006,8,gn=6,gd=.3)
    # figurehead fish below her, mouth open
    c.tube(T([(700,640,.0),(770,650,-.02),(835,632,-.02)]),[.19,.13,.028],.06);c.tube(T([(710,690,.0),(780,695,-.02),(838,708,-.02)]),[.16,.085,.022],.05);c.cut('tube',T([(790,668,-.02),(850,672,-.02)]),[.012,.05],.01);c.ell(X(762,625,-.13),(.022,.022,.022),.004)
    # waves cut on the flank, with the little wind face
    q=lambda P,w,d:c.score([X(a,b,-.60) for a,b in P],w,d,w*.45,ridge=True)
    for i in range(5):q([(185+7*i,640+13*i),(255+4*i,655+13*i),(315+2*i,700+11*i),(345,748+5*i)],.020,.011)
    for i in range(4):q([(395+2*i,722+13*i),(430,716+16*i),(480,728+15*i)],.018,.009)
    for i in range(6):q([(330+9*i,730+2*i),(322+10*i,752),(338+7*i,768)],.012,.009)
    # dolphins swimming round her
    dolphin(c,T([(170,492,-.52),(215,478,-.565),(290,482,-.60),(370,505,-.60),(430,525,-.60),(520,552,-.60)]),.088,(-.35,1,0));dolphin(c,T([(80,622,-.36),(66,560,-.36),(78,490,-.33),(100,430,-.27),(135,372,-.22)]),.080,(-.5,.2,-1));dolphin(c,T([(172,690,-.48),(138,650,-.44),(140,590,-.42),(182,550,-.46),(238,536,-.50)]),.075,(-.5,.2,-1))
    c.tube(T([(245,262,-.10),(285,300,-.02),(345,330,.05)]),[.022,.045,.07],.02)
    c.crisp(1.2,.026,.010);F=c.copy()
    # her: trunk leaning out along the water's line, face turned to us
    sc=1.40;P={'spine':(16,8,6),'neck':(0,14,0),'arm.L':(-.42,.02,.90),'fore.L':(-.10,.02,1.),'hand.L':(-.15,-.28,1.,30),'arm.R':(.18,-.18,-1.),'fore.R':(.10,-.28,-1.),'hand.R':(0,-.1,-1,0),'thigh.L':(-.30,-.75,.45),'thigh.R':(-.05,-1,-.10),'curl.L':(8,14,14,16,20),'curl.R':(10,20,20,20,24)}
    m=set_body(c,P,(-.10,.64,.76),(-.86,-.22,.44),(.05,1,.02),(-.90,-.02,.46),'spine05',X(560,475,-.22),sc,sex='female',age='young',muscle='averagemuscle',more={'neck-scale-vert-incr':.0} if 0 else {});J=m.j
    lay(c,m,[1,2,3,4,5,6,7,8],.16,J['root'],.38);c.F=np.where(m.L>=9,F,c.F).astype(np.float32);tresses(c,m,(.10,.10,-1.),.50,40,3)
    # the dolphin she steers, tail in her lap
    w=J['finger3-1.L'];c.tube
    dolphin(c,[V(*w)+V(.09,-.05,.15),V(*w)+V(.09,-.06,-.06),V(.0,w[1]-.13,w[2]-.24),X(700,430,-.30),X(610,510,-.38)],.145,(0,1,-.2));c.crisp(1.,.018,.006);c.floor(-.08)
    return c.mesh(tris,.35,focus=(tuple(map(float,m.at('head',(0,1.655,.08)))),.24,1.9))
def triton(cell=.0090,tris=17000):
    c=Clay((-.80,-.12,-1.40),(.85,1.78,1.28),cell,.05);k_=.0024;X=lambda px,py,x:(x,(640-py)*k_,(430-px)*k_);T=lambda P:[X(*p) for p in P]
    # foot and scallop
    c.ell(X(465,660,0),(.38,.075,.38),.006);c.tube(T([(465,640,0),(465,600,0)]),[.235,.20],.02)
    C=V(*X(420,610,0))
    for v in range(3):pass
    P=np.zeros((265,9,3));th=np.zeros((265,9))
    for i in range(265):
        a=2*math.pi*i/264;rim=(.44+.10*max(0,math.cos(a)))*(1+.020*math.cos(22*a));up_=.21+.05*max(0,math.cos(a))
        for j in range(9):u=j/8;P[i,j]=C+V(math.sin(a)*rim*u,up_*u**1.9+.016*math.cos(22*a)*u**.6,math.cos(a)*rim*u);th[i,j]=.030-.012*u
    c.sheet(P,th,.004);c.ell(C+V(0,.01,0),(.20,.05,.20),.03)
    # second tail rising out of the foot to the far fin, first tail coiled in front of it
    B2=T([(430,560,.0),(520,520,-.05),(640,490,-.10),(735,455,-.10),(785,390,-.08),(795,310,-.06),(805,225,-.02)]);R2=[.19,.20,.20,.195,.165,.115,.070];c.tube(B2,R2,.04,8)
    A=T([(355,540,.02),(352,450,.10),(430,418,.20),(520,440,.27),(600,470,.30),(670,455,.29),(705,390,.27),(680,335,.24),(625,325,.20),(580,340,.06),(570,360,-.10)]);RA=[.13,.165,.165,.165,.160,.155,.150,.140,.130,.12,.11];c.tube(A,RA,.012,8)
    scales(c,B2,R2,.055,.010,(.3,.05))
    fluke(c,X(805,235,-.02),(.05,.62,-.75),(0,.7,.7),.36,10,42,.008);fluke(c,X(560,490,.24),(.10,-.80,.45),(.2,.4,-1),.34,9,34,.008)
    for g_,(px,py) in enumerate(((500,392),)):
        o=V(*X(px,py,.36))
        for i in range(7):a=math.radians(-60+20*i);c.tube([o,o+V(.012,math.cos(a)*.065,math.sin(a)*.065)],[.006,.013],.003,3)
    c.score(T([(352,470,.28),(440,488,.36),(540,498,.42),(620,455,.45),(660,400,.44)]),.016,.007,.006,ridge=True)
    dolphin(c,T([(622,272,.13),(660,262,.15),(710,272,.15),(770,300,.13),(815,325,.12),(858,352,.12)]),.105,(0,1,0));dolphin(c,T([(204,490,.12),(222,492,.12),(250,505,.12),(275,530,.10),(296,556,.06)]),.055,(0,1,-.4))
    c.crisp(1.2,.026,.010);F=c.copy()
    # the woman, leaning forward over her dolphin
    sc=1.36;Q={'spine':(0,10,0),'neck':(0,-10,0),'arm.L':(.15,-.72,.62),'fore.L':(-.18,-.45,.85),'hand.L':(-.2,-.3,.9,0),'arm.R':(-.42,-.55,.75),'fore.R':(.25,-.32,.92),'hand.R':(.3,-.2,.9,0),'thigh.L':(.18,-.85,.40),'thigh.R':(-.10,-.95,.25),'curl.L':(10,22,22,24,26),'curl.R':(10,22,22,24,26)}
    m=set_body(c,Q,(.0,.62,.78),(.12,-.72,.66),(0,.96,.20),(.06,-.16,1.),'spine05',X(440,315,-.13),sc,sex='female',age='young',muscle='averagemuscle')
    lay(c,m,[1,2,3,4,5,6,7,8],.14,m.j['root'],.34);c.F=np.where(m.L>=9,F,c.F).astype(np.float32);tresses(c,m,(.05,.16,-1.),.40,40,8)
    dolphin(c,T([(-28,268,-.12),(20,262,-.12),(100,292,-.12),(200,325,-.10),(270,365,-.06),(330,420,.0)]),.150,(0,1,0));G=c.copy()
    # the merchild above, swimming level; the lower half is a fish, scaled from the waist
    s2=1.30;U={'spine':(0,14,0),'neck':(0,24,0),'arm.L':(.30,-.95,.12),'fore.L':(-.14,-.90,.42),'hand.L':(-.1,-.9,.3,0),'arm.R':(-.40,.12,-.90),'fore.R':(-.10,.12,-1.),'hand.R':(.1,.05,-1,0),'thigh.L':(.10,.0,-1),'shin.L':(-.02,.30,-1),'thigh.R':(-.10,.08,-1),'shin.R':(.02,.34,-1),'curl.L':(8,16,16,18,20),'curl.R':(8,14,14,16,18)}
    b=set_body(c,U,(.0,-.04,1.),(.22,-1.,.0),(0,.72,.60),(.10,-.55,.85),'spine05',X(520,178,.17),s2,sex='male',age='child',muscle='averagemuscle');J=b.j;c.F=np.full_like(G,1e3);lay(c,b,[1,2,3,4,5,6,7,8,9],.01)
    for g in'LR':
        h,kn,an=J['upperleg01.'+g],J['lowerleg01.'+g],J['foot.'+g];t_=[h*.6+J['spine05']*.4,h,kn,an];r_=[.10*s2,.098*s2,.066*s2,.044*s2];c.tube(t_,r_,.05,8);d=an-kn;d/=np.linalg.norm(d);fluke(c,an-d*.03,d,(0,.75,-.5),.28,8,40,.007);scales(c,[h,kn,an],[.098*s2,.066*s2,.044*s2],.040,.006,(.25,.05))
    c.ell((J['upperleg01.L']+J['upperleg01.R'])/2,(.15*s2,.095*s2,.11*s2),.05);c.F=np.minimum(c.F,G);shell_head(b,n=130,L=.060,seed=4)
    # the smallest one, clinging to the dolphin
    c.tube(T([(228,372,.10),(262,410,.12),(305,452,.10)]),[.075,.085,.060],.02);c.tube(T([(222,378,.13),(178,352,.13),(118,326,.09)]),[.036,.030,.022],.012,6);head(c,X(212,340,.13),10,-10,.72,hair='short')
    c.crisp(1.,.018,.006);c.floor(-.08);H=lambda q:tuple(map(float,q.at('head',(0,1.655,.08))));return c.mesh(tris,.35,focus=[(H(m),.22,1.8),(tuple(map(float,J['mouth'])),.18,1.8)])
if __name__=='__main__':
    for k in(sys.argv[2:] or('mermaid','triton')):save(k,dict(mermaid=mermaid,triton=triton)[k](),sys.argv[1],.025)
