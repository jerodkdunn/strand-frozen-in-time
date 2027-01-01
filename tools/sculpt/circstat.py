"""Draped stone women for the roofs round Piccadilly Circus: 'maid', an attendant figure with a staff and a wreath, and 'brit', Britannia with crested helmet, trident and round shield."""
from dress import *
def woman(kind,cell=.0062,tris=3600):
    B_=kind=='brit';c=Clay((-.80,-.03,-.45),(.72,2.25,.50),cell,.03)
    P={'arm.L':(.42,-.80,.10),'fore.L':(.20,-.75,.45),'hand.L':(.1,-.9,.3,0),'arm.R':(-.80,.02,.12),'fore.R':(-.25,.93,.18),'hand.R':(-.1,.8,.5,0),'curl.L':(45,50,52,55,40),'curl.R':(68,72,75,78,55),'thigh.L':(.05,-1,.24),'shin.L':(.03,-1,-.18),'head':(0,-4,14)}
    m=Man(c,P,sex='female',age='young',muscle='averagemuscle',more={'head-age-incr':.4});J=m.j
    c.F=np.minimum(m.pad({3:.021,2:.006,4:.014,5:.018,6:.016,8:.01,9:.01},.014),m.body).astype(np.float32)
    # the dress hangs from the widest points: at each height take the hull of the body, and below the belt never let it come back in
    I=m.I;ok=(m.body<0)&np.isin(m.L,[3,4,8])&(np.abs(I[...,0])<.165);na=145;A=np.linspace(0,2*math.pi,na);D=np.stack([np.sin(A),np.cos(A)],1);zc=.022;belt=1.005;Y=np.linspace(.03,1.30,92);S=np.zeros((92,na))
    for i,y in enumerate(Y):
        s=max(y,.55);p=I[ok&(np.abs(I[...,1]-s)<cell)][:,[0,2]]-[0,zc];h=(p@D.T).max(0)
        # radius of the hull along each direction
        S[i]=np.min(h[None]/np.maximum(D@D.T,.05)+(D@D.T<.05)*9,axis=1)
    k=int(np.argmin(abs(Y-belt)));S[:k+1]=np.maximum.accumulate(S[:k+1][::-1],0)[::-1];S=gaussian_filter(S,(1.6,2.2),mode=('nearest','wrap'));w=np.exp(-((Y-belt)/.022)**2)[:,None]
    q=np.clip((belt-Y)/(belt-.03),0,1)[:,None];b=np.clip((Y-belt)/.16,0,1)[:,None]
    bust=S[int(np.argmin(abs(Y-1.17)))][None];blouse=(Y[:,None]>belt)*np.exp(-((Y[:,None]-1.045)/.055)**2);R=S*(1-.45*blouse)+bust*.93*.45*blouse+.014+.055*q**.9+.012*np.sin(np.clip(q*9,0,math.pi))
    lean=np.clip(1-abs(np.angle(np.exp(1j*(A-.45))))/.55,0,1)*np.exp(-((Y[:,None]-.55)/.28)**2)     # the bent knee presses the cloth smooth
    f=np.abs(np.sin(7.5*A+.8*q+.4*np.sin(2*A)))**.7*1.5-.9+.6*np.sin(23*A+1.7-1.9*q);R=R+(Y[:,None]<=belt)*(.006+.026*q**.6)*f*(1-.8*lean)+.03*lean+(Y[:,None]>belt)*.010*np.sin(19*A+2.5*np.sin(A)*b)-.010*w
    R[-5:]-=np.array([.004,.012,.024,.040,.058])[:,None];P_=[[V(R[i,a]*D[a,0],Y[i],zc+R[i,a]*D[a,1]) for i in range(92)] for a in range(na)];c.sheet(P_,.014,.010)
    for i in range(6,86,8):c.tube([V(0,Y[i],zc),V(0,Y[i+7],zc)],float(R[i:i+8].min())*.86,.01,3)
    # the overfold of the peplos, falling to a zigzag edge below the girdle
    O=[]
    for a in range(na):
        e=.80+.05*np.abs(np.sin(7.5*A[a]))+.05*np.sin(A[a]*2+.5);col=[]
        for u in np.linspace(0,1,14):y=belt+.03+(e-belt-.03)*u;j=int(np.argmin(abs(Y-y)));r=R[j,a]+.012+.020*u+.008*math.sin(15*A[a]+1)*u;col.append(V(r*D[a,0],y,zc+r*D[a,1]))
        O.append(col)
    c.sheet(O,.010,.004);c.tube([V((R[k,a]+.014)*D[a,0],belt+.012,zc+(R[k,a]+.014)*D[a,1]) for a in range(na)],.013,.003,2)
    # mantle thrown over the left shoulder and across the back
    M=[];T=m.trunk
    for i,u in enumerate(np.linspace(0,1,40)):
        row=[]
        for v in np.linspace(0,1,26):
            x=.19-.16*v*(1-u)-.30*u*v+.03*math.sin(9*v+3*u);y=1.43-1.12*u-.06*v;z=-.045-.10*min(1,u*3)-.03*u-.045*math.sin(v*22+2*u)*(.25+.75*u)-.05*math.sin(v*math.pi);row.append(V(x,y,z))
        M.append(row)
    c.sheet(M,.014,.012);c.tube([V(.15,1.16,.16),V(.155,1.30,.135),V(.150,1.415,.06),V(.135,1.435,-.02),V(.10,1.38,-.10)],[.020,.045,.055,.055,.05],.014,4,flat=.5,axis=V(.3,1,.3))
    hands(c,m,(7,1,2));H=lambda *p:m.at('head',p);S_=m.G['head']
    c.frame(H(0,1.690,-.012),S_);c.ell((0,.012,-.008),(.0765,.080,.090),.010);c.frame()
    for sd in(-1,1):
        for r in range(7):
            u=r/6;c.tube([H(sd*.006,1.775-.03*u,.080-.13*u),H(sd*.058,1.745-.02*u,.066-.11*u),H(sd*(.088-.006*u),1.690-.01*u,.035-.08*u),H(sd*.060,1.640,-.045-.02*u),H(0,1.625,-.090)],.011,.002,3)
    c.frame(H(0,1.630,-.095),S_);c.ell((0,0,0),(.040,.036,.034),.004);c.frame()
    def grip(sd):
        k=[q for q in m.j if q.endswith('.'+sd) and any(s in q for s in('finger2','finger3','hand'))];return np.mean([np.asarray(m.j[q],float) for q in k],0) if k else np.zeros(3)
    g=grip('R')
    up=V(g[0]+.022,0,g[2]+.012)
    if B_:
        c.tube([up,up+V(0,2.20,0)],.025,.003,2)
        for e in(-1,0,1):c.tube([up+V(0,1.98,0),up+V(e*.075,2.03,0),up+V(e*.075,2.20,0)],[.016,.014,.006],.003,2)
        c.frame(H(0,1.712,-.004),S_);c.ell((0,.014,-.004),(.092,.092,.108),.006);c.tube([(0,.03,.125),(0,.135,.085),(0,.175,-.01),(0,.135,-.115),(0,.0,-.165),(0,-.11,-.155)],[.014,.030,.038,.036,.028,.012],.006,4,flat=.55,axis=V(1,0,0));c.tube([(-.085,-.005,.055),(-.05,.015,.108),(0,.022,.126),(.05,.015,.108),(.085,-.005,.055)],.011,.003,3);c.frame()
        q=V(.40,.62,.10);c.frame(q,rot(18,-6));c.ell((0,0,0),(.36,.36,.055),.004);c.tube([(.345*math.cos(a),.345*math.sin(a),.02) for a in np.linspace(0,6.2832,48)],.020,.004,2);c.ell((0,0,.05),(.10,.10,.05),.01);c.frame()
    else:
        c.tube([up,up+V(0,1.95,0)],.025,.003,2);c.ell(up+V(0,1.98,0),(.045,.07,.045),.004)
        hl=np.asarray(grip('L'),float)+V(.01,-.07,.04)
        for i in range(18):a=i/18*6.2832;c.ell(hl+V(.02+.02*math.sin(a),-.09+.115*math.cos(a),.115*math.sin(a)),(.034,.030,.030),.004)
    c.ell((-.06,.02,.0),(.46,.05,.36),.006)
    c.floor(0);return c.mesh(tris,.11,focus=(tuple(map(float,H(0,1.66,.08))),.16,2.2))
if __name__=='__main__':
    for k in sys.argv[2:] or('maid','brit'):save('circ'+k,woman(k),sys.argv[1],.016)
