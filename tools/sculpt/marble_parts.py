"""Marble Arch, the small repeated carving: column and pilaster capitals, the scrolled consoles of the attic, laurel wreaths."""
from clay import *
V=lambda *a:np.array(a,float)
def grid(c):return [(np.arange(c.n[i])*c.c+c.lo[i]) for i in(0,1,2)]
def acanthus(c,put,prof,w,t=.012,nl=4,ribs=.010,k=.004,curl=1.):
    """one leaf. prof: rows (out, up) from the foot to the curled tip; put(side,up,out) -> point"""
    P=spline(np.array(prof,float),10);L=np.concatenate([[0],np.cumsum(np.linalg.norm(np.diff(P,axis=0),axis=1))]);v=L/L[-1];nv=len(P);T=np.gradient(P,axis=0);T/=np.linalg.norm(T,axis=1,keepdims=True);N=np.stack([T[:,1],-T[:,0]],1)
    U=np.linspace(-1,1,33);Q=np.zeros((33,nv,3));W=w*(.80+.35*np.sin(np.clip(v*1.15,0,1)*math.pi)**.8)*np.clip((1.04-v)/.24,0,1)**.55
    th=np.zeros((33,nv))
    for i,u in enumerate(U):
        a=abs(u);sc=1-.24*a**2*np.abs(np.sin(v*nl*math.pi+.35))**1.6*(v<.93);rib=ribs*(np.exp(-(u/.10)**2)*1.3+.75*np.cos(math.pi*(a*3.2-v*2.2))*np.clip(a*3,0,1))-.030*a*a*curl*(w/.12)
        s=u*W*sc;o=P[:,0]+N[:,0]*rib;h=P[:,1]+N[:,1]*rib+a*W*.30*(1-v)*0-a*.03*v
        for j in range(nv):Q[i,j]=put(s[j],h[j],o[j])
        th[i]=t*(1-.45*a)*(1+.5*v)
    c.sheet(Q,th,k)
def volute(c,put,P,R,turns=1.6,r=.020,flat=.5,sgn=1,w=1.):
    """a stem that runs along P (side,up) and ends in a spiral of radius R; put(side,up,rise)"""
    P=[V(*p) for p in P];e=P[-1];d=P[-1]-P[-2];d/=np.linalg.norm(d);n=V(-d[1],d[0])*sgn;C=e+n*R;S=[];a0=math.atan2(*(e-C)[::-1])
    for a in np.linspace(0,turns*2*math.pi,int(turns*16)):
        q=R*(1-a/(turns*2*math.pi)*.86);S.append(C+q*V(math.cos(a0+sgn*a),math.sin(a0+sgn*a)))
    A=np.vstack([spline(np.array(P),6)[:-1],S]);z=np.concatenate([np.zeros(len(A)-len(S)),np.linspace(0,.035,len(S))]);return np.array([put(p[0],p[1],q) for p,q in zip(A,z)]),C
def capital(cell=.0062,lo=False):
    H=.98;q_=dict(t=.030,ribs=.004) if lo else {};c=Clay((-.60,-.02,-.60),(.60,1.0,.60),cell,.01);X,Y,Z=grid(c);r=.32
    x,y,z=np.meshgrid(X,Y,Z,indexing='ij',sparse=True);R=np.sqrt(x*x+z*z)
    bell=np.interp(Y,[0,.05,.5,.72,.84,.87],[.318,.312,.312,.335,.385,.40])[None,:,None];c.F=np.maximum(R-bell,y-.87).astype(np.float32);c.F=np.minimum(c.F,np.maximum(R-.32,y-.2)).astype(np.float32)
    c.tube([(.337*math.sin(a),.03,.337*math.cos(a)) for a in np.linspace(0,6.2832,60)],.024,.003,1);c.tube([(.327*math.sin(a),.068,.327*math.cos(a)) for a in np.linspace(0,6.2832,60)],.010,.002,1)
    for i in range(8):
        a=i*math.pi/4;s,k=math.sin(a),math.cos(a);put=lambda u,h,o,s=s,k=k:V((o)*s+u*k,h,(o)*k-u*s)
        acanthus(c,put,[(.322,.08),(.330,.18),(.340,.27),(.372,.345),(.425,.375),(.455,.350),(.452,.315)],.115,nl=4,**q_)
        a+=math.pi/8;s,k=math.sin(a),math.cos(a);put=lambda u,h,o,s=s,k=k:V((o)*s+u*k,h,(o)*k-u*s)
        acanthus(c,put,[(.316,.12),(.322,.30),(.336,.45),(.366,.555),(.425,.60),(.462,.575),(.462,.535)],.105,nl=5,**q_)
    # stalks rise between the leaves, each splitting into the long corner scroll and the small one beneath the flower
    for i in range(4):
        b=i*math.pi/2;s,k=math.sin(b),math.cos(b)
        for g in(-1,1):
            def put(u,h,o,s=s,k=k,g=g):
                # u: distance from the middle of the face; the scroll lies on a surface that sweeps out to the corner
                q=np.clip((h-.45)/.38,0,1);d=np.interp(h,[.3,.6,.86],[.335,.352,.40])+.15*np.clip(u/.48,0,1.1)**2*q;f=math.sqrt(max(.336**2-min(u,.33)**2,0.)) if h<.55 else 0;d=max(d if u<.30 or q>.3 else f,f)+o;return V(d*s+g*u*k,h,d*k-g*u*s)
            A,C=volute(c,put,[(.125,.42),(.140,.55),(.20,.68),(.30,.79),(.40,.835)],.052,1.5,sgn=-1);t=np.linspace(0,1,len(A));c.tube(A,np.interp(t,[0,.3,.6,1],[.016,.024,.024,.018]),.003,1)
            c.tube(A+V(s,0,k)*.012,np.interp(t,[0,.3,.6,1],[.006,.010,.009,.006]),.002,1,sub=True)
            A,C=volute(c,put,[(.128,.44),(.118,.56),(.10,.66),(.075,.725)],.034,1.3,sgn=1);c.tube(A,np.linspace(.013,.014,len(A)),.003,1)
            c.tube([put(.128,.30,.01),put(.127,.42,.02)],[.022,.030],.004,2);c.tube([put(.095,.445,.028),put(.128,.455,.036),put(.160,.445,.028)],.013,.003,3)
            for q,u in((.60,.175),(.70,.235)):c.tube([put(u-.02,q-.05,.02),put(u,q-.01,.035),put(u+.045,q-.005,.055)],[.02,.024,.006],.004,3,flat=.5)
        # the flower on the abacus
        o=V(s,0,k);e=V(k,0,-s);m=o*.405+V(0,.915,0)
        for j in range(6):a=j*math.pi/3;d=e*math.cos(a)+V(0,1,0)*math.sin(a);c.ell(m+d*.036+o*.02,(.026,.020,.020),.003,(math.degrees(b),0,0))
        c.ell(m+o*.035,(.018,)*3,.003);c.tube([o*.36+V(0,.76,0),o*.40+V(0,.85,0)],[.02,.028],.005,2)
    def ab(e):  # concave plate, corners cut off
        a=np.minimum(.0,0)+(np.abs(z)-(.372+e+.10*(x/.45)**2));b=np.abs(x)-(.372+e+.10*(z/.45)**2);return np.maximum(np.maximum(a,b)*.9,(np.abs(x)+np.abs(z)-(.865+e*1.5))*.7071)
    P=np.interp(Y,[.855,.862,.90,.915,.916,.93,.965,.98],[-.03,-.018,-.010,0.0,.012,.020,.020,.014])
    F=np.stack([ab(P[j])[:,0,:] for j in range(len(Y))],1);F=np.maximum(F,np.maximum(.857-y,y-.98));c.F=np.minimum(c.F,F).astype(np.float32);c.F=np.maximum(c.F,-y).astype(np.float32);c.crisp(.0 if lo else .5,.02,.004)
    return c.mesh(1500 if lo else 4200,.20,keep=lambda p:(p[:,1]<.972)&(p[:,1]>.006))
def pilcap(cell=.0062):
    """the same leaves folded round a flat pilaster .60 wide and .25 deep; the wall is z=0"""
    c=Clay((-.50,-.02,-.06),(.50,1.0,.48),cell,.01);X,Y,Z=grid(c);x,y,z=np.meshgrid(X,Y,Z,indexing='ij',sparse=True);w,d=.30,.25
    e=np.interp(Y,[0,.05,.5,.72,.84,.87],[0,-.004,-.004,.012,.05,.06])[None,:,None];c.F=np.maximum(np.maximum(np.abs(x)-w-e,z-d-e),y-.87).astype(np.float32)
    for yy,r in((.03,.022),(.066,.010)):c.tube([(-w-.01,yy,-.05),(-w-.01,yy,d+.01)],r,.003,1).tube([(-w-.01,yy,d+.01),(w+.01,yy,d+.01)],r,.003,1).tube([(w+.01,yy,d+.01),(w+.01,yy,-.05)],r,.003,1)
    F=lambda o0:(lambda u,h,o:V(o0+u,h,o))
    lo=[(.0,.08),(.008,.18),(.018,.27),(.05,.345),(.10,.375),(.13,.350),(.127,.315)];hi=[(-.004,.12),(.002,.30),(.016,.45),(.046,.555),(.105,.60),(.14,.575),(.14,.535)]
    for q in(-.19,.19):acanthus(c,F(q),[(a+d,b) for a,b in lo],.12,nl=4)
    for q in(-.02,):acanthus(c,F(0),[(a+d,b) for a,b in hi],.11,nl=5)
    for g in(-1,1):
        acanthus(c,lambda u,h,o,g=g:V(g*(w+o*.7),h,d-.01-g*u*0+u),[(a,b) for a,b in hi],.09,nl=5);acanthus(c,lambda u,h,o,g=g:V(g*(w+o*.7),h,.08+u),[(a,b) for a,b in lo],.09,nl=4)
        put=lambda u,h,o,g=g:V(g*u,h,d+np.interp(h,[.3,.6,.86],[.01,.03,.07])+.12*np.clip((u-.12)/.3,0,1)**2+o)
        A,C=volute(c,put,[(.125,.42),(.140,.55),(.20,.68),(.28,.79),(.35,.835)],.050,1.5,sgn=-1);t=np.linspace(0,1,len(A));c.tube(A,np.interp(t,[0,.3,.6,1],[.016,.024,.024,.018]),.003,1)
        A,C=volute(c,put,[(.128,.44),(.118,.56),(.10,.66),(.075,.725)],.034,1.3,sgn=1);c.tube(A,.0135,.003,1);c.tube([put(.128,.30,.01),put(.127,.42,.02)],[.022,.030],.004,2)
    for j in range(6):a=j*math.pi/3;c.ell(V(.036*math.cos(a),.915+.036*math.sin(a),d+.10),(.026,.020,.020),.003)
    def ab(e):return np.maximum(np.maximum(z-(d+.07+e+.09*(x/.42)**2),np.abs(x)-(.365+e+.05*((z-.02)/.3)**2)),(np.abs(x)+z-(.735+e))*.7071)
    P=np.interp(Y,[.855,.862,.90,.915,.916,.93,.965,.98],[-.03,-.018,-.010,0.0,.012,.020,.020,.014]);G=np.stack([ab(P[j])[:,0,:] for j in range(len(Y))],1);G=np.maximum(G,np.maximum(.857-y,y-.98));c.F=np.minimum(c.F,G).astype(np.float32);c.crisp(.5,.02,.004)
    return c.mesh(2600,.20,keep=lambda p:(p[:,2]>-.01)&(p[:,1]<.972)&(p[:,1]>.006))
def console(cell=.0062):
    """the S-scroll before each attic pier: back z=0, foot y=0, half width .27"""
    w=.27;c=Clay((-.36,-.03,-.05),(.36,1.0,.86),cell,.01);X,Y,Z=grid(c)
    # side outline as a polygon in (z,y): big roll low in front, small roll high at the back, sweeping S between
    a=np.linspace(-.5*math.pi,.62*math.pi,16);big=[(.50+.20*math.cos(t),.215+.20*math.sin(t)) for t in a];neck=spline(np.array([(.42,.42),(.345,.47),(.31,.54),(.305,.60)]),6).tolist();b=np.linspace(-.38*math.pi,.62*math.pi,12);sm=[(.225+.135*math.cos(t),.735+.135*math.sin(t)) for t in b]
    O=np.array([(-.08,.015)]+big+neck+sm+[(-.08,.88)])
    from matplotlib.path import Path
    from scipy.ndimage import distance_transform_edt as edt
    ZZ,YY=np.meshgrid(Z,Y,indexing='ij');q=4;zf=np.linspace(Z[0],Z[-1],len(Z)*q);yf=np.linspace(Y[0],Y[-1],len(Y)*q);In=Path(O).contains_points(np.stack(np.meshgrid(zf,yf,indexing='ij'),-1).reshape(-1,2)).reshape(len(zf),len(yf));D=(edt(~In)-edt(In))*(zf[1]-zf[0]);D=D[::q,::q][:len(Z),:len(Y)]
    if D.shape!=(len(Z),len(Y)):D=np.pad(D,((0,len(Z)-D.shape[0]),(0,len(Y)-D.shape[1])),mode='edge')
    x=np.abs(X)[:,None,None]
    # flutes across the face, a beaded band down the middle
    f=np.interp(np.abs(X),[0,.030,.036,.05,.10,.15,.16,.20,.245,.252,.27,.275],[.0,.0,-.016,-.018,-.006,-.018,-.018,-.006,-.016,0,0,-.03])[:,None,None];S=np.maximum(D.T[None]-f*(1),x-w)
    c.F=S.astype(np.float32)
    P=[(z_,y_) for z_,y_ in big[3:]+neck+sm];Q=spline(np.array(P),1) if 0 else np.array(P);L=np.concatenate([[0],np.cumsum(np.linalg.norm(np.diff(Q,axis=0),axis=1))])
    for s in np.arange(.02,L[-1],.052):p=V(np.interp(s,L,Q[:,0]),np.interp(s,L,Q[:,1]));c.ell((0,p[1],p[0]),(.022,)*3,.003)
    for g in(-1,1):   # spirals and the leaf on the cheeks
        for C,R,T in(((.50,.215),.17,2.1),((.225,.735),.11,1.8)):
            A=[(g*(w+.004+.016*u),C[1]+R*(1-.85*u)*math.sin(math.pi*.5+T*6.283*u*-1),C[0]+R*(1-.85*u)*math.cos(math.pi*.5+T*6.283*u*-1)) for u in np.linspace(0,1,50)];c.tube(A,np.linspace(.022,.017,50),.004,1);c.ell((g*(w+.012),C[1],C[0]),(.026,.034,.034),.004)
        for p,r in(((.25,.42),.085),((.13,.30),.07),((.12,.52),.07),((.20,.20),.06),((.09,.13),.05),((.10,.66),.045)):
            A=[(g*(w+.002),p[1]+r*(1-.8*u)*math.sin(5.5*u*1.6+p[0]*20),p[0]+r*(1-.8*u)*math.cos(5.5*u*1.6+p[0]*20)) for u in np.linspace(0,1,22)];c.tube(A,np.linspace(.018,.014,22),.004,1)
        c.cut('ell',(g*(w+.02),.40,.42),(.02,.05,.04),.01)
    c.crisp(.5,.02,.004);return c.mesh(3000,.18,keep=lambda p:(p[:,2]>.004)&(p[:,1]>.02))
def wreath(cell=.007):
    """laurel wreath round a dark opening, seen square on; wall z=0"""
    R=.405;c=Clay((-.56,-.56,-.06),(.56,.56,.20),cell,.008);c.tube([(R*math.cos(a),R*math.sin(a),.02) for a in np.linspace(0,6.2832,60)],.065,.004,1);g=np.random.default_rng(2)
    for s in(-1,1):
        n=22
        for i in range(n):
            a=-math.pi/2+s*(i+.4)*math.pi/n
            for o,z in((.048,.050),(0,.078),(-.048,.050)):
                r=R+o;p=V(r*math.cos(a),r*math.sin(a),z);t=V(-math.sin(a),math.cos(a),0)*s;n_=V(math.cos(a),math.sin(a),0)*np.sign(o);d=t+n_*.42;d/=np.linalg.norm(d);L=.095
                c.tube([p-d*L*.45+V(0,0,-.022),p+V(0,0,.008),p+d*L*.35+V(0,0,.014),p+d*L*.72+V(0,0,.004)],[.010,.027,.022,.002],.002,3,flat=.42,axis=(0,0,1))
    for k in range(4):   # ribbons cross the wreath at four places
        a=k*math.pi/2;e=V(math.cos(a),math.sin(a),0)
        for d in(-.03,0.03):t=V(-e[1],e[0],0)*d;c.tube([e*(R-.10)+t+V(0,0,.02),e*(R-.05)+t+V(0,0,.10),e*(R+.05)+t+V(0,0,.10),e*(R+.10)+t+V(0,0,.02)],.020,.003,4,flat=.7,axis=(0,0,1))
    c.crisp(.5,.02,.004);return c.mesh(2000,.16,keep=lambda p:p[:,2]>-.012)
if __name__=='__main__':
    for n in sys.argv[2:]:save('marble_'+n,dict(cap=capital,pcap=pilcap,console=console,wreath=wreath)[n](),sys.argv[1],.02)
    if 'cap' in sys.argv[2:]:os.makedirs(sys.argv[1]+'/lo',exist_ok=True);save('marble_cap',capital(.012,True),sys.argv[1]+'/lo',.03)   # the headset's own, with thicker leaves
