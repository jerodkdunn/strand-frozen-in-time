"""Prospero and Ariel over the door of Broadcasting House (Eric Gill, 1932-33), Portland stone: the old man in a long pleated robe, his head bowed,
holds the naked boy before him; the boy's arms are bent up, a pipe in his right hand. Breadths and levels are read from photographs taken across the road and below."""
from dress import *
from body import base,_joint
OUT=1.94      # the clay is worked at life size, the group stands 3.6 m high
def ridge(x,s=.62):
    """carved pleats: round backs, sharp hollows"""
    q=np.abs(np.sin(x*.5));return q**s*2-1.15
def prospero(cell=.0046,tris=18000):
    c=Clay((-.43,-.03,-.27),(.43,1.93,.50),cell,.03)
    P={'arm.L':(.30,-.97,.0),'fore.L':(-.13,-.94,.36),'hand.L':(-.25,-.95,.16,-20),'arm.R':(-.28,-.97,.0),'fore.R':(.10,-.93,.40),'hand.R':(.90,-.26,.26,55),'curl.L':(8,10,14,18,20),'curl.R':(6,8,12,16,18),
       'thigh.L':(.06,-1,.05),'shin.L':(.02,-1,-.04),'thigh.R':(-.13,-.92,.42),'shin.R':(-.02,-1,-.18),'spine':(0,-4,0),'neck':(-6,-14,0),'head':(-16,-16,3)}
    m=Man(c,P,scale=1.09,age='old');J=m.j;s=m.s
    c.F=m.pad({3:.022,2:.006,4:.022,5:.012,6:.010,8:.012,9:.01},.014).astype(np.float32)
    c.F=np.where(m.L==10,np.float32(.05),c.F);shL,shR,eL,eR,wL,wR=[J[k] for k in('upperarm01.L','upperarm01.R','lowerarm01.L','lowerarm01.R','wrist.L','wrist.R')]
    # the robe: one tall bell, flat to the front, hung from the shoulders to the globe
    na,nv=181,90;A=np.linspace(0,2*math.pi,na);Y=np.linspace(-.02,1.49,nv);S=np.zeros((na,nv,3));kn=J['lowerleg01.R'];ph=np.random.default_rng(5).random(4)*6.28
    for i,a in enumerate(A):
        for j,y in enumerate(Y):
            w=np.interp(y,[0,.35,.75,1.0,1.2,1.38,1.49],[.268,.262,.250,.220,.200,.165,.105]);d=np.interp(y,[0,.5,.9,1.20,1.40,1.49],[.175,.165,.155,.160,.130,.080]);x=math.sin(a);z=math.cos(a);e=2.5;r=(abs(x/w)**e+abs(z/d)**e)**(-1/e);S[i,j]=(x*r,y,z*r-.005)
    c.sheet(S,.016,.014)
    for y in np.arange(.02,1.40,.055):q=S[:,int(np.argmin(abs(Y-y)))];c.ell((0,y,-.005),(np.abs(q[:,0]).max()*.97,.065,np.abs(q[:,2]).max()*.95),.0)
    # the bent knee pushes the cloth out on the viewer's left, and folds fall round it
    K=V(-.165,.60,.155);c.tube([V(-.13,.93,.04),V(-.155,.76,.105),K],[.105,.108,.102],.05,5);c.tube([K+V(0,-.02,-.01),V(-.17,.36,.10),V(-.175,.05,.085)],[.095,.085,.095],.06,5)
    # the sleeves, wide and full
    def sleeve(a,b,w,sd):
        q=seg(b,w,.80);c.tube([a+V(-.085*sd,-.012,0),a+V(-.022*sd,-.060,0),seg(a,b,.60)+V(.004*sd,0,.0),b+V(.012*sd,-.02,-.004),seg(b,w,.45)+V(.010*sd,0,0),q],[.066,.078,.084,.089,.084,.072],.045,7);return q
    qL=sleeve(shL,eL,wL,1);qR=sleeve(shR,eR,wR,-1)
    # mantle: shoulder to waist, filling in between arm and trunk at the back
    for sd,a,b in((1,shL,eL),(-1,shR,eR)):c.sheet(np.array([[seg(V(.05*sd,1.42-.5*t,-.09),seg(a,b,t*1.05)+V(.02*sd,0,-.055),u) for t in np.linspace(0,1,14)] for u in np.linspace(0,1,10)]),.030,.03)
    c.F=gaussian_filter(np.clip(c.F,-.06,.06),.7)
    # pleats, cut with the chisel
    def arm(p,a,b,w):
        o=[]
        for u,v,t0,t1 in((a,b,0,1),(b,w,1,1.9)):
            d=v-u;L=d@d;t=np.clip(((p-u)@d)/L,0,1);o.append((np.linalg.norm(p-u-t[:,None]*d,axis=1),t0+(t1-t0)*t))
        k=o[0][0]<o[1][0];return np.where(k,o[0][0],o[1][0]),np.where(k,o[0][1],o[1][1])
    def cut(x,y,z):
        p=np.column_stack([x,y,z]);o=np.zeros(len(x))
        st=np.clip((z+.02)/.06,0,1)
        # breast: long pleats running down from under the beard
        f=np.clip((1.42-y)/.10,0,1)*np.clip((y-.86)/.14,0,1)*np.clip((.168-np.abs(x-.01))/.04,0,1)*st;o+=f*.0105*ridge((x-.01)*(155-62*(1.42-y))+1.2*np.sin(y*5+x*9)+2+1.1*np.sin(x*31))
        ed=np.interp(y,[.95,1.2,1.34,1.46],[.158,.155,.128,.085]);o-=.010*np.clip((np.abs(x-.005)-ed)/.007,0,1)*np.clip((1.50-y)/.05,0,1)*np.clip((y-.95)/.1,0,1)*st*np.clip((.235-np.abs(x))/.06,0,1)
        # skirt: straight pleats on the viewer's right, strained folds on his left round the knee
        g=np.clip((.93-y)/.10,0,1);rt=np.clip((x+.02)/.05,0,1)*g;ang=np.arctan2(x,z+.25);o+=rt*.0120*ridge(ang*44+1.1*np.sin(y*3.2+1)+1.2*np.sin(ang*9))*(1-.35*np.clip((.12-y)/.12,0,1))
        fa=np.arctan2(x-K[0]-.01,K[1]+.16-y);lf=np.clip((.035-x)/.05,0,1)*g*np.clip((.47-y)/.16,0,1)*st*np.clip((np.hypot(x-K[0],y-K[1])-.12)/.06,0,1);o=o*(1-lf)+lf*.0115*ridge(fa*30+5.5*(.5-y)*np.clip(x-K[0],-.05,1)*9+1.3*np.sin(y*5)+1)
        u=np.clip(1.6-np.abs(x+.05)/.06,0,1)*np.clip((.34-y)/.10,0,1)*st;o=o*(1-u)+u*.009*ridge((y-((x+.05)/.07)**2*.055+.03*np.sin(x*20))*62+1.2*np.sin(y*17))
        sd=np.clip((-.21-x)/.03,0,1)*g;o+=sd*(1-lf)*.006*ridge(ang*40)
        bk=np.clip((-.05-z)/.05,0,1)*np.clip((1.3-y)/.2,0,1);o+=bk*.010*ridge(x*95+np.sin(y*4))
        # sleeves: rings of cloth dragged round the arm
        for sg,a,b,w in((1,shL,eL,wL),(-1,shR,eR,wR)):
            dd,t=arm(p,a,b,w);n=np.clip((.128-dd)/.02,0,1)*np.clip((t-.12)/.25,0,1)*np.clip((1.74-t)/.05,0,1)*np.clip((sg*x-.155)/.035+np.clip((t-1.1)*6,0,1),0,1)
            o=o*(1-n)+n*.0056*ridge(t*27+sg*x*17-z*17*(1-.5*np.clip(t-1,0,1))+1.9*np.sin(t*5+z*14)+1.1*np.sin(t*13+sg),.8)*(.55+.45*np.clip(t,0,1)+.4*np.clip(t-1.1,0,.5))
        return -o
    c.bump(cut,.05)
    # sleeve mouths
    for q,w,b in((qL,wL,eL),(qR,wR,eR)):
        d=(w-b)/np.linalg.norm(w-b);ring(c,q,d,.071,.0085,.004);c.ell(q+d*.022,(.055,.055,.055),.0,sub=True)
    # hands large, in Gill's manner
    for sd in'LR':
        k=np.isin(m.L,[7])|(np.isin(m.L,[6])&(np.linalg.norm(m.I-J['wrist.'+sd],axis=-1)<.13));w=gaussian_filter((k&(m.I[...,0]*(1 if sd=='L' else -1)>-.02 if sd=='L' else k&(m.I[...,0]<.10))).astype(np.float32),.8);c.F=np.where(w>.5,np.minimum(c.F,m.body-.006),c.F).astype(np.float32)
    head_old(c,m);boy(c);c.crisp(.45,.016,.006)
    c.floor(0);M=c.mesh(tris,.11,focus=((-.02,1.62,.14),.18,2.4))
    for k in[q for q in('v','vf','F','lo','c') if q in M]:M[k]=(np.asarray(M[k])*OUT).astype(np.asarray(M[k]).dtype)
    return M
def man(m=None):
    if m is not None and m.fit is None:return own(m,'joint-l-eye'),own(m,'joint-r-eye'),own(m,'joint-mouth'),m.v[np.unique(base()[1])][:,1].max()
    w=shaped();w=w-[0,w[base()[1]].reshape(-1,3)[:,1].min(),0];g=lambda n:w[_joint(n)].mean(0);h=w[np.unique(base()[1])];return g('joint-l-eye'),g('joint-r-eye'),g('joint-mouth'),h[:,1].max()
def own(m,n):return m.v[_joint(n)].mean(0)
def fall(c,F,p,D,row,S):
    X=[p]
    for a,b in zip(D[:-1],D[1:]):
        d=b-a;w=np.clip(-D[len(X)-1][1]/.05,0,1);X.append(X[-1]+(S@d)*(1-w)+w*V(d[0],d[1],d[2]*.3))
    X=np.array(X)
    for _ in range(3):dd=c.at(F,X);n=c.grad(F,X,.008);X=X+n*np.clip(.009+.007*row-dd,0,.05)[:,None]*V(.3,.3,1.25)
    return X
def locks(c,X,r,tip=.25,gn=2,gd=.26,gp=0.,k=.0015):
    t=np.linspace(0,1,len(X));c.tube(X,r*np.interp(t,[0,.12,.75,1],[.55,1,.95,tip]),k,4,gn=gn,gd=gd,gp=gp)
def face(c,m):
    """long lids, a sharp brow and nose, full lips: hard-edged cutting"""
    S=m.G['head'];s=m.s*(m.fit[2] if m.fit else 1);el,er,mo,_=man(m)
    for g,e in((1,el),(-1,er)):
        q=m.at('head',e);f=lambda P,z=.006:[q+S@(V(x*g,y,z)*s) for x,y in P];c.ell(q+S@V(0,-.001,.0012)*s,(.0155*s,.0125*s,.0145*s),.002)
        c.score(f([(-.019,-.003),(-.008,-.0085),(.005,-.0095),(.018,-.004)]),.0062*s,.0050*s,.0008,5)
        c.score(f([(-.019,.003),(-.006,.0145),(.009,.0145),(.024,.003)]),.0070*s,.0052*s,.0012,5)
        c.score(f([(-.017,.012),(-.003,.0245),(.013,.0235),(.031,.010)]),.0090*s,.0042*s,.0012,5,False,True)
    q=m.at('head',mo);f=lambda y,z,w:[q+S@(V(x*w,y-.002*abs(x),z-.010*x*x)*s) for x in(-1,-.5,0,.5,1)]
    c.tube(c.skin(f(.0065,.022,.021)),np.array([.003,.0055,.0050,.0055,.003])*s,.003,4);c.tube(c.skin(f(-.0070,.020,.018)),np.array([.003,.0060,.0068,.0060,.003])*s,.003,4);c.score(f(0,.03,.024),.0050*s,.0055*s,.0008,5)
def mane(c,m,mass,groove,keep=None,k=.002):
    """hair as one mass, parted into waving locks with the chisel; mass and grooves are given on a grown man's head"""
    S=m.G['head'];b=m.J[m.b['head']['head']];ks=m.s*(m.fit[2] if m.fit else 1);F=c.F;c.F=np.full_like(F,1e3);H=lambda p:m.at('head',p);o=H(V(0,0,0));mass(H,S,ks)
    loc=lambda x,y,z:((np.column_stack([x,y,z])-o)@S/ks).T
    c.bump(lambda x,y,z:-groove(*loc(x,y,z))*ks,.03);c.F=np.clip(c.F,-.04,1e3);h=k-np.abs(F-c.F);mn=np.minimum(F,c.F);c.F=np.where(h>0,mn-h*h/(4*k),mn).astype(np.float32)
def fringe(c,H,ks,ey,ez,zc,top):
    for y,r in((ey+.040,.017),(ey+.060,.019),(ey+.078,.019)):
        d=.099*math.sqrt(max(.1,1-((y-ey-.028)/(top+.012-ey-.028))**2));c.tube([H(V(.80*d*math.sin(a),y,zc+(d-.006)*math.cos(a)+.004)) for a in np.linspace(-1.35,1.35,11)],r*ks,.014,4)
def head_old(c,m):
    face(c,m);el,er,mo,top=man(m);ey,ez=el[1],el[2];cy=ey+.028;zc=ez-.088
    def mass(H,S,ks):
        c.frame(H(V(0,cy,zc)),S);c.ell((0,0,0),(.0895*ks,(top+.014-cy)*ks,.1085*ks),.01);c.ell((0,-.07*ks,-.045*ks),(.088*ks,.13*ks,.070*ks),.03);c.frame()
        fringe(c,H,ks,ey,ez,zc,top)
        for sd in(-1,1):c.tube([H(V(.066*sd,ey+.055,zc+.045)),H(V(.083*sd,ey+.005,zc+.050)),H(V(.090*sd,ey-.060,zc+.045)),H(V(.097*sd,ey-.130,zc+.040))+V(0,0,.01),H(V(.106*sd,ey-.215,zc+.040))+V(.012*sd,0,.035),H(V(.112*sd,ey-.275,zc+.040))+V(.020*sd,0,.045)],np.array([.020,.029,.034,.036,.034,.018])*ks,.02,6)
        c.frame(H(V(0,ey-.045,ez+.050)),S);c.ell((0,0,0),(.064*ks,.071*ks,.072*ks),.003,(0,0,0),True,.022*ks);c.frame()
    def gr(x,y,z):
        th=np.arctan2(x,z-zc);dn=np.clip((ey+.03-y)/.06,0,1);a=np.clip((top+.008-y)/.02,.0,1);side=np.clip((np.abs(th)-.55)/.25,0,1);return a*(.0042+.0030*dn)*ridge(th*36+side*(1.9*np.sin(y*46+3*np.abs(th))+.9*np.sin(y*88+x*30)),.55)
    mane(c,m,mass,gr)
    # beard: one tapering mass falling plumb over the breast
    H=lambda *p:m.at('head',p);S=m.G['head'];F1=c.F;q=H(0,mo[1]-.020,mo[2]+.006);X=fall(c,F1,q,np.array([V(0,-t,0) for t in np.linspace(0,.34,9)]),2,S);X[:,0]+=np.linspace(0,.012,9);tip=X[-1][1]
    c.F=np.full_like(F1,1e3);c.tube(X,[.030,.040,.046,.049,.048,.044,.038,.030,.018],.0,4)
    for sd in(-1,1):
        for w in(.5,1.):c.tube(np.array([X[i]+V(sd*w*o,.0,-.012*w) for i,o in((1,.030),(3,.046),(5,.050),(6,.047),(7,.040))]),[.024,.034,.034,.028,.014],.02,4)
        c.tube([H(.072*sd,ey-.030,ez-.045),H(.066*sd,mo[1]+.004,mo[2]-.034),H(.050*sd,mo[1]-.026,mo[2]-.016),X[2]+V(.040*sd,0,-.004)],[.014,.021,.026,.034],.02,5)
        c.tube([H(.003*sd,mo[1]+.0135,mo[2]+.019),H(.018*sd,mo[1]+.0125,mo[2]+.015),H(.034*sd,mo[1]-.001,mo[2]+.004),H(.042*sd,mo[1]-.030,mo[2]-.002),X[2]+V(.038*sd,0,.026)],[.0065,.0095,.011,.012,.014],.004,5)
    c.bump(lambda x,y,z:-(.0062*ridge((x-np.interp(y,X[::-1,1],X[::-1,0]))*330+1.7*np.sin(y*44+x*16)+.8*np.sin(y*83+x*55)+.6,.55)*np.clip((mo[1]*m.s+.10-y)/.06,.25,1)),.03)
    h=.002-np.abs(F1-c.F);mn=np.minimum(F1,c.F);c.F=np.where(h>0,mn-h*h/.008,mn).astype(np.float32)
def boy(c):
    P={'arm.R':(-1,-.06,.16),'fore.R':(.20,1,.10),'hand.R':(.10,1,.12,-60),'arm.L':(.98,-.24,.12),'fore.L':(.24,1,-.02),'hand.L':(.16,1,.16,40),'curl.R':(35,62,66,66,66),'curl.L':(18,34,40,44,46),
       'thigh.R':(-.20,-.96,.24),'shin.R':(-.22,-1,-.06),'thigh.L':(-.02,-.99,.14),'shin.L':(-.13,-1,-.12),'foot.R':(-.12,-.42,.9),'foot.L':(.06,-.42,.9),'head':(-14,2,-5),'spine':(0,2,0)}
    kw=dict(age='child',muscle='maxmuscle');
    try:v=shaped(**kw)
    except Exception:kw=dict(age='child');v=shaped(**kw)
    h=np.ptp(v[base()[1].ravel()][:,1]);s=1.10/h;m=Man(c,P,scale=s,at=(.015,.055,.235),**kw);J=m.j
    low=min(J['foot.L'][1],J['foot.R'][1]);print('boy',h,s,{k:np.round(J[k],3).tolist() for k in('upperleg01.L','foot.L','foot.R','upperarm01.L','lowerarm01.L','wrist.L','wrist.R','head')})
    c.F=np.minimum(c.F,gaussian_filter(m.pad({1:.002,3:.007,4:.007,5:.007,6:.005,8:.011,9:.008},.02),.6)).astype(np.float32);g=m.L;Z=m.trunk
    # he leans back against the robe: stone is left standing between
    for p,r in(((.02,.90,.13),(.060,.075,.07)),((.02,.66,.14),(.06,.10,.07)),((.03,.35,.15),(.045,.22,.055))):c.ell(p,r,.02)
    face(c,m);el,er,mo,top=man();ey,ez=el[1],el[2];t_=m.fit[0][1]+(m.v[np.unique(base()[1])][:,1].max()-m.fit[1][1])/m.fit[2];w_=(t_-ey)/(top-ey);top=t_;cy=ey+.030;zc=ez-.088;print('skull',w_)
    def mass(H,S,ks):
        c.frame(H(V(0,cy,zc)),S);c.ell((0,0,0),(.100*ks*w_**.7,(top+.016-cy)*ks,.1115*ks*w_**.5),.01);c.ell((0,-.06*ks,-.025*ks),(.108*ks,.085*ks,.090*ks),.03);c.frame()
        fringe(c,H,ks,ey,ez,zc,top)
        for sd in(-1,1):c.tube([H(V(.072*sd,ey+.055,zc+.050)),H(V(.092*sd,ey+.000,zc+.050)),H(V(.101*sd,ey-.055,zc+.046)),H(V(.090*sd,ey-.110,zc+.042))],np.array([.024,.035,.041,.026])*ks,.02,6)
        c.frame(H(V(0,ey-.045,ez+.050)),S);c.ell((0,0,0),(.069*ks,.072*ks,.070*ks),.003,(0,0,0),True,.022*ks);c.frame()
    def gr(x,y,z):
        th=np.arctan2(x,z-zc);a=np.clip((top+.016-y)/.02,0,1);side=np.clip((np.abs(th)-.5)/.25,0,1);return a*(.0055+.0035*side)*ridge(th*27+side*(1.9*np.sin(y*50+3*np.abs(th))),.55)
    mane(c,m,mass,gr)
    # modelling: collar bones, breast, ribs, navel line, groin
    f=lambda L:[Z([q])[0] for q in L];sc=lambda L,w,d,r=False:c.score(f(L),w*s,d*s,None,6,False,r)
    hp=(J['upperleg01.L']+J['upperleg01.R'])/2;ne=J['neck01'];up=(ne-hp);at=lambda x,t,z=.10:hp+up*t+V(x*s,0,z)
    for sd in(-1,1):c.score([at(.11*sd,.17,.07),at(.07*sd,.05),at(.022*sd,-.06)],.014*s,.0040*s,None,5);c.ell(at(.058*sd,.765,.085),(.0035*s,)*3,.002)
    c.score([at(-.11,.335,.05),at(-.05,.318),at(.05,.318),at(.11,.335,.05)],.007*s,.0035*s,None,5);q=c.skin([at(0,.33)])[0];c.ell(q,(.006*s,.008*s,.008*s),.002,sub=True)
    q=c.skin([at(0,-.085,.09)])[0];c.ell(q+V(0,-.008,.006),(.019*s,.021*s,.018*s),.008*s);c.tube([q+V(0,.008,.012),q+V(0,-.010,.022),q+V(0,-.024,.020)],np.array([.0095,.0095,.006])*s,.004,4)
    # the pipe, held level beside his head
    h=seg(J['wrist.R'],J['finger3-2.R'] if 'finger3-2.R' in J else J['wrist.R']+V(0,.07,.02),.80)+V(0,.012,.012);A,B=h+V(-.125,-.004,.012),h+V(.095,.006,.0);c.tube([A,B],[.0125,.0115],.001,1)
    for t in np.linspace(.12,.88,7):c.ell(seg(A,B,t)+V(0,.003,.0125),(.0042,)*3,.0005,sub=True)
if __name__=='__main__':save('prospero',prospero(),sys.argv[1],.022)
