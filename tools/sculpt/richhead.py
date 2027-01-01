"""Head of Richard I in its own frame (metres of the statue): x to his left, y up, z out of the face, origin on the axis of the skull above the brow.
Placed by HP, HR, which come from eyes, nose, mouth and brow in three photographs."""
from dress import *
from lionhorse import on,strand
from scipy.ndimage import gaussian_filter as gf
SH=dict(sex='male',age='young',muscle='maxmuscle',more={'measure-shoulder-dist-incr':.3,'head-age-incr':.35,'cheek-volume-decr':.5})
SC=2.027;HR=rot(12.,-.9,3.2);HP=V(.079,4.622,-.104)
TI=math.radians(37);CO=V(0,-.064,-.002);UA=V(0,math.cos(TI),-math.sin(TI));UZ=V(0,math.sin(TI),math.cos(TI));UX=V(1.,0,0)
RX,RZ=.166,.222
def cr(an,h,k=0.):
    """a point of the crown: an round from the front, h up its axis, k out"""
    return CO+UX*(RX+k)*math.sin(an)+UZ*(RZ+k)*math.cos(an)+UA*h
def smin(A,B,k):
    if k<=0:return np.minimum(A,B)
    h=np.maximum(k-np.abs(A-B),0)/k;return (np.minimum(A,B)-h*h*k*.25).astype(np.float32)
def links(t,u,p=.037):
    v=t/p;i=np.floor(v);a=v-i-.5;w=u/p+.5*(i%2);b=w-np.floor(w)-.5;r=np.hypot(a*1.08,b)/.5;return np.exp(-((r-.66)/.27)**2)
def leaf(c,b,up,out,h,w):
    """a pointed three-lobed leaf standing on the band"""
    sd=np.cross(up,out);sd/=np.linalg.norm(sd);T=.0075
    c.tube([b,b+up*h*.45],[w*.13,w*.10],.002,2,flat=.8,axis=out);m_=b+up*h*.46+out*.004
    c.ell(m_,(w*.15,)*3,.002);c.tube([m_,m_+up*h*.28,m_+up*h*.55+out*.003],[w*.11,w*.215,w*.03],.002,5,flat=.7,axis=out)
    for g in(1,-1):c.tube([m_,m_+up*h*.10+sd*g*w*.20,m_+up*h*.16+sd*g*w*.40,m_+up*h*.02+sd*g*w*.50],[w*.10,w*.12,w*.165,w*.05],.002,5,flat=.75,axis=out)
def head(cell=.005):
    c=Clay((-.27,-.46,-.30),(.27,.24,.30),cell,.03);m=Man(c,{},scale=SC,at=(0,0,0),**SH);o=m.at('head',(0,1.672,.052));c=Clay((-.27,-.46,-.30),(.27,.24,.30),cell,.03);m=Man(c,{},scale=SC,at=tuple(-o),**SH);x,y,z=m.I[...,0],m.I[...,1],m.I[...,2]
    c.F=np.where(gf(np.isin(m.L,[1,2]).astype(np.float32),.8)>.5,m.body,1e3).astype(np.float32);c.cut('ell',(0,-.52,0),(.6,.14,.6),.01)
    # ---- face: leaner, brows drawn down, cheekbones and nose cut sharp
    c.ell((.066,-.073,.156),(.030,.030,.030),.004,mir=True)
    c.cut('ell',(.070,-.072,.207),(.042,.021,.032),.014,mir=True);c.ell((.066,-.074,.153),(.0275,)*3,.0005,mir=True)
    c.tube([(.028,-.078,.182),(.046,-.0675,.190),(.070,-.0645,.189),(.098,-.077,.170)],[.005,.0075,.0075,.005],.003,5,mir=True);c.tube([(.030,-.083,.180),(.050,-.0875,.183),(.072,-.0875,.180),(.094,-.076,.169)],[.0035,.0050,.0050,.003],.003,5,mir=True)
    for g in(1,-1):c.cut('ell',(g*.068,-.074,.181),(.006,.007,.004),.002)
    c.tube([(.014,-.050,.211),(.042,-.040,.213),(.076,-.040,.203),(.110,-.058,.170)],[.010,.0145,.013,.006],.010,5,mir=True)
    c.tube([(0,-.050,.206),(0,-.085,.221),(0,-.122,.240),(0,-.143,.249)],[.012,.0125,.0135,.0145],.010,5);c.ell((.018,-.147,.226),(.013,.012,.016),.006,mir=True);c.cut('ell',(.012,-.160,.232),(.006,.006,.009),.003,mir=True)
    c.ell((.092,-.128,.134),(.034,.020,.036),.045,(0,0,-14),mir=True);c.cut('ell',(.108,-.185,.178),(.022,.040,.024),.045,mir=True)
    c.tube([(-.034,-.206,.198),(-.014,-.201,.215),(0,-.204,.217),(.014,-.201,.215),(.034,-.206,.198)],[.004,.0075,.0065,.0075,.004],.004,4);c.tube([(-.030,-.214,.196),(0,-.219,.214),(.030,-.214,.196)],[.004,.0095,.004],.004,5);c.score([(-.040,-.210,.196),(-.014,-.2085,.218),(0,-.210,.220),(.014,-.2085,.218),(.040,-.210,.196)],.006,.006,.002)
    c.score([(.030,-.140,.222),(.048,-.168,.205),(.056,-.190,.190)],.014,.004,.010,mir=True);c.score([(.006,-.040,.216),(.009,-.058,.213)],.008,.005,.004,mir=True)
    c.tube([(0,-.255,.185),(0,-.285,.170)],[.036,.030],.03,2);face=c.F.copy()
    # throat: windpipe and the two long muscles
    c.tube([(.110,-.20,-.030),(.075,-.34,.055),(.030,-.45,.105)],[.030,.030,.022],.02,5,mir=True);c.score([(.062,-.30,.10),(.030,-.40,.12)],.03,.010,.02,mir=True);B0=c.F.copy()
    # ---- helmet: round skull on the leaning ring of the crown
    c.F=np.full_like(face,1e3);dome=[]
    for h in np.linspace(-.075,.228,18):
        k=math.sqrt(max(0.,1-(max(h,0)/.232)**2.3));k=k if h>0 else 1.;dome.append([CO+UA*h+UX*(RX+.0-.004*(h<0))*k*math.sin(a)+UZ*RZ*k*math.cos(a) for a in np.linspace(0,2*math.pi,49)])
    c.ell(CO,(RX,.236,RZ),.0,(0,math.degrees(TI)*-1,0)) if False else None
    P=np.stack([x,y,z],-1).reshape(-1,3)-CO;a_=P@UA;r_=np.sqrt((P[:,0]/RX)**2+((P@UZ)/RZ)**2);h_=np.clip(a_,0,None)/.268;s_=(r_**2.25+h_**1.85)**(1/2.05);c.F=(((s_-1)*(.19)).reshape(x.shape)).astype(np.float32)
    # lower edge: over the brow in front, lower behind the ear, at the nape behind
    low=(a_- (-.032-.036*np.clip(np.cos(np.arctan2(P[:,0],P@UZ)),0,1)**1.5-.030*np.clip(-(P@UZ)/RZ,0,1)));c.F=np.maximum(c.F,-low.reshape(x.shape)).astype(np.float32);inn=(((s_-.915)*.19).reshape(x.shape));c.F=np.maximum(c.F,np.where(a_.reshape(x.shape)<-.02,-inn,-1.)).astype(np.float32)
    c.ell(CO+UA*.272,(.015,)*3,.014)
    Z=np.linspace(0,2*math.pi,73);rim=[cr(a,-.032-.036*max(0,math.cos(a))**1.5-.030*max(0,-math.cos(a)),-.003) for a in Z];c.tube(rim,.0065,.002,1)
    c.sheet(np.array([[cr(a,-.022+.052*v,.004+.022*v) for v in np.linspace(0,1,6)] for a in Z]),.0075);c.tube([cr(a,-.024,.007) for a in Z],.0085,.002,1);c.tube([cr(a,.032,.026) for a in Z],.0075,.002,1)
    for i in range(24):
        a=i/24*2*math.pi;out=(cr(a,0,.1)-cr(a,0))/.1;t=cr(a+.02,0)-cr(a-.02,0);t/=np.linalg.norm(t);q=cr(a,.004,.017)
        if i%2:c.ell(q+out*.003,(.0115,.0115,.0115),.001)
        else:c.sheet(np.array([[q+t*u+UA*v+out*.003 for v in(-.0125,0,.0125)] for u in(-.012,0,.012)]),.006,0);[c.ell(q+t*u+UA*v+out*.005,(.0045,)*3,.001) for u in(-.012,.012) for v in(-.012,.012)]
    for i in range(24):
        a=i/24*2*math.pi;out=(cr(a,0,.1)-cr(a,0))/.1;up=UA+out*.35;up/=np.linalg.norm(up);leaf(c,cr(a,.034,.026),up,out,.074 if i%2==0 else .044,.072 if i%2==0 else .042)
    # neck guard: a stiff plate behind, hung from the lower edge, with a turned rim and rivets
    G=lambda a,v:V((RX-.010+.022*v)*math.sin(a),-.170-.045*(-math.cos(a))-(.105+.045*(-math.cos(a)))*v,-.005+(.165+.062*v)*math.cos(a));A=np.linspace(1.66,2*math.pi-1.66,37);c.sheet(np.array([[G(a,v) for v in np.linspace(0,1,7)] for a in A]),.009,.001)
    for l in([G(a,1) for a in A],[G(A[0],v) for v in(0,.5,1)],[G(A[-1],v) for v in(0,.5,1)]):c.tube(l,.0085,.002,1)
    for a in A[1::4]:c.ell(G(a,.86)+V(math.sin(a),0,math.cos(a))*.008,(.0075,)*3,.001)
    HE=c.F.copy()
    # ---- hair: waves drawn back from the temple under the edge of the helmet
    g_=np.random.default_rng(4);c.F=np.full_like(face,1e3)
    for g in(1,-1):
        c.tube([(g*.112,-.022,.112),(g*.132,-.060,.070),(g*.143,-.105,.022),(g*.138,-.140,-.03)],[.022,.036,.042,.034],.03,4);base=smin(c.F,face,0);kp=c.F;c.F=base;xs=np.linspace(.27,.04,116)
        def lay(P,l):
            O=[]
            for p in P:q=np.stack([g*xs,np.full(116,p[1]),np.full(116,p[2])],1);h=np.flatnonzero(np.ravel(c.at(base,q))<l);O.append(V(g*xs[h[0]] if len(h) else p[0],p[1],p[2]))
            O=np.array(O);O[1:-1]=.25*O[:-2]+.5*O[1:-1]+.25*O[2:];return O
        ST_=[]
        for i in range(24):
            u=(i%8)/7;j=i//8;P=[];ph=g_.uniform(0,1.2)
            for k in range(11):
                t=k/10;w=math.sin(t*10.+u*3+j*2.1+ph);P.append(V(g*.1,-.006-.100*u-.018*j-.080*t*(1-.55*u)+.0135*w*min(1,t*4)+g_.normal()*.001,.146-.012*u-.034*j-.145*t))
            ST_.append((lay(P,.004+.009*(i%2)),.0105+.005*g_.random()))
        c.F=kp
        for i,(P,r_) in enumerate(ST_):strand(c,P,r_,.001,.9,3,.45,i*1.3)
        for s0,f in(((.138,-.150,.060),1.),((.146,-.158,.030),1.2),((.132,-.135,.085),.9),((.150,-.125,.045),1.),((.126,-.115,.100),.8)):
            q=V(g*s0[0],s0[1],s0[2]);c.tube([q+V(g*.012*math.sin(t*3),-.030*f*math.sin(t*2.4),.024*f*math.cos(t*4.2)-.01) for t in np.linspace(0,1.35,8)],[.004,.010,.012,.0115,.009,.003],.001,3,gn=4,gd=.45)
    HA=c.F.copy();c.F=smin(B0,HA,.0);HB=c.F.copy()
    # ---- moustache, and a short beard of separate curls following the jaw
    for g in(1,-1):
        for dy,r in((0,.0105),(-.009,.008)):c.tube([(g*.006,-.180+dy,.226),(g*.026,-.186+dy,.219),(g*.046,-.203+dy,.200),(g*.060,-.226+dy,.180)],[.006,r,r*.95,.002],.002,5,gn=4,gd=.42)
    ck=lambda a:np.interp(abs(a),[0,.22,.45,.8,1.2,1.62],[-.246,-.240,-.226,-.210,-.182,-.140])
    pts=[]
    for a in np.linspace(-1.60,1.60,47):
        top=ck(a);bot=np.interp(abs(a),[0,.5,1.0,1.62],[-.292,-.288,-.270,-.222]);n=max(2,int(round((top-bot)/.021)))
        for j in range(n):pts.append((a+(j%2)*.04+g_.normal()*.012,top+(bot-top)*(j+.5)/n+g_.normal()*.003))
    for a,yy in pts:
        ro=V(math.sin(a)*.26,yy,.02+math.cos(a)*.30);d=-V(math.sin(a),0,math.cos(a));t=0.
        while t<.28:
            f=float(np.ravel(c.at(face,(ro+d*t)[None]))[0])
            if f<.002:break
            t+=max(.002,min(f*.8,.03))
        else:continue
        if t>=.28:continue
        q=ro+d*t;N=c.grad(face,q[None],.012)[0];dn=V(0,-1,0)-N*(-N[1]);dn/=np.linalg.norm(dn)+1e-9;sd=np.cross(N,dn);sg=1 if g_.random()<.5 else -1;R=.008+.006*g_.random();L=.024+.012*g_.random();fz=np.interp(abs(a),[0,.4,.9],[1.7,1.2,.7])
        C=[q+N*fz*(.002+.017*math.sin(min(t_*2.5,2.8)))+dn*(L*t_)+sd*sg*R*math.sin(t_*5.0)*(.5+.5*t_) for t_ in np.linspace(0,1,8)];c.tube(C,[.003,.0065,.0085,.008,.006,.002],.001,3,gn=3,gd=.45)
    c.crisp(.7,.012,.004);BE=c.F.copy();c.F=smin(BE,HE,0);return c,m
def place(c,h):
    """the finished head set into the figure's clay"""
    G=np.stack(np.meshgrid(*[np.arange(n)*c.c+o for n,o in zip(c.n,c.lo)],indexing='ij'),-1).reshape(-1,3);k=np.linalg.norm(G-HP,axis=1)<.62;L=(G[k]-HP)@HR;i=(L-h.lo)/h.c;from_=((i>1)&(i<np.array(h.n)-2)).all(1);F=np.full(len(G),1e3,np.float32);v=np.full(k.sum(),1e3,np.float32);v[from_]=h.at(h.F,L[from_]);F[k]=v;return F.reshape(c.F.shape)
