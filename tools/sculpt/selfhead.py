"""The river-god's head over a blank round shield, hung with laurel, on the corner piers of Selfridges (photograph 199). Back on z=0, origin at the middle of the shield; one unit is a metre."""
from vicmem import *
from selforn import leafs
TAU=2*math.pi
def wreath_(cell=.0108,tris=3400):
    c=Clay((-1.02,-1.24,-.06),(1.02,1.34,.56),cell,.02);s=2.95
    # shield
    c.tube([(0,0,-.02),(0,0,.06)],.66,.004,1);c.cut('ell',(0,0,.13+.30),(.9,.9,.30),.003,box=.004);K=c.copy();c.F=np.full_like(K,1e3);c.tube([(.655*math.sin(a),.655*math.cos(a),.085) for a in np.linspace(0,TAU,61)],.030,.002,1);c.ell((0,0,.05),(.635,.635,.080),.002,box=.0);c.F=np.minimum(c.F,K)
    # the head, turned straight to the street, brow drawn
    P={'head':(4,0,0),'neck':(0,0,0),'arm.L':(.1,-1,0),'arm.R':(-.1,-1,0)};m=Man(c,P,scale=s,sex='male',age='young',muscle='maxmuscle',at=(0,.84-1.665*s,-.02),more={'head-age-incr':.9});H=lambda *p:m.at('head',p)
    hd=np.where(np.isin(m.L,(1,)),m.body,1e3).astype(np.float32);hd=np.maximum(hd,np.where(np.abs(m.I[...,0])>.30,1,-1)).astype(np.float32);S=c.copy();c.F=hd.copy();face(c,m,1.)
    SK=c.copy()
    def on(P,off):
        P=np.array(P,float);off=np.broadcast_to(np.asarray(off,float),len(P))
        for _ in range(5):P=P+c.grad(SK,P,c.c*1.5)*np.clip(off-c.at(SK,P),-.08,.08)[:,None]
        return P
    el,er,mo=(V(*m.j[k]) for k in('eye.L','eye.R','mouth'));n=V(0,0,1)
    for g,e in((1,el),(-1,er)):
        c.tube([e+V(-g*.050,.052,.050),e+V(g*.0,.062,.062),e+V(g*.062,.044,.030)],[.018,.024,.012],.012,4);c.cut('ell',e+V(0,0,.038),(.012,.012,.014),.003)
        c.score([e+V(-g*.055,-.045,.060),e+V(-g*.0,-.062,.040),e+V(g*.05,-.050,.02)],.016,.009,.010)
        c.tube(on([mo+V(g*.006,.046,.10),mo+V(g*.052,.030,.10),mo+V(g*.098,-.030,.08),mo+V(g*.118,-.100,.06)],[.014,.020,.022,.030]),[.020,.034,.028,.010],.004,5,gn=4,gd=.35)   # moustache
    c.score([el+V(-.07,.02,.07),el+V(-.085,.07,.07)],.012,.010,.006);c.score([er+V(.07,.02,.07),er+V(.085,.07,.07)],.012,.010,.006)
    # beard in heavy falls cut square
    def zf(x,y,d):
        Z=np.arange(.54,0,-c.c*.7);v=c.at(SK,np.stack([np.full_like(Z,x),np.full_like(Z,y),Z],1));i=np.argmax(v<0);return Z[i] if v[i]<0 else d
    for i in range(7):
        u=(i-3)/3;x=u*.185;z=.055*(1-u*u);x0=mo[0]+x*.80;y0=mo[1]-.085+.085*abs(u)**2;L=.27-.05*abs(u);Q=[];zz_=.3
        for k_ in range(6):yy=y0-L*k_/5;zz_=max(zf(x0,yy,0)+.010,zz_-.022 if k_ else 0);Q.append(V(x0+x*.05*k_+.007*(-1)**(i+k_//2),yy,zz_))
        c.tube(Q,[.024,.032,.036,.037,.037,.036],.003,4,gn=2,gd=.30,gp=i*1.3)
    for g in(-1,1):
        for i in range(4):c.tube(on([H(g*.074,1.690-.022*i,.030-.012*i),H(g*(.084+.004*i),1.655-.022*i,.030-.01*i),H(g*.078,1.615-.018*i,.034-.008*i)],[.012,.022,.018]),[.022,.034,.024],.004,4,gn=3,gd=.35)
    # hair combed down over the brow in hooked locks, three tiers, and down past the ears
    ey=el[1]
    for r_ in range(3):
        n_=9-r_
        for i in range(n_):
            x=(i/(n_-1)*2-1)*(.265-.035*r_);b=.185+.050*r_-.07*(abs(x)/.26)**2;s_=(-1)**(i+r_);P_=[]
            for k_,(f,dx) in enumerate(((1.,-.10),(.72,-.02),(.42,.05),(.15,.02),(0,-.055))):
                y=ey+b+(.40-b)*f*(1-.25*(abs(x)/.26)**2);xx=x*(1-.25*f)+s_*dx*.55;P_.append(V(xx,y,max(zf(xx,min(y,ey+.27),.02),.05)*(1-.55*f**3)+.018+.016*r_))
            c.tube(P_,[.022,.036,.040,.032,.008],.003,5,gn=3,gd=.36,gp=i)
    for g in(-1,1):
        for i in range(5):
            y=ey+.15-.07*i;P_=[V(g*(.245+.012*(j%2)+.01*i*(j>1)),y-.045*j,.13-.012*i+.03*math.sin(j*1.6)) for j in range(4)];c.tube(P_,[.020,.040,.038,.012],.003,5,gn=3,gd=.35,gp=i)
    hF=c.copy();c.F=np.minimum(S,hF)
    # console scroll over the head, leaves under the chin
    c.tube([(-.26,1.235,.13),(.26,1.235,.13)],.10,.006,2)
    for g in(-1,1):
        c.ell((g*.30,1.235,.14),(.05,.135,.13),.004);c.cut('tube',[(g*.345,1.235+math.sin(a)*(.10-.012*a),.14+math.cos(a)*(.10-.012*a)) for a in np.linspace(0,7,26)],.014,.003,1)
        for i,(x,y) in enumerate(((.30,.62),(.34,.50))):c.tube([(g*.22,y+.06,.12),(g*x,y,.17),(g*(x+.05),y-.10,.13)],[.05,.085,.02],.004,4,flat=.45,axis=(0,0,1),gn=5,gd=.3)
        Q=spline(np.array([(.32,.82,.10),(.50,.72,.11),(.66,.52,.12),(.76,.22,.12),(.80,-.08,.11),(.79,-.34,.08)]),8);N=7
        for i in range(N):       # overlapping leaves, five to a bunch
            q=Q[int((i+.1)/N*(len(Q)-1))];q2=Q[min(len(Q)-1,int((i+1.25)/N*(len(Q)-1)))];d=q2-q;L=np.linalg.norm(d)*1.30;d/=L/1.30;sd=V(-d[1],d[0],0)
            for k,o in enumerate((-.85,.85,-.45,.45,0)):
                b=V(g*q[0],q[1],q[2]-.03);D=V(g*d[0],d[1],d[2]);SD=V(g*sd[0],sd[1],0);up=.035+.055*(1-abs(o));e=b+D*L*(.80+.30*(1-abs(o)))+SD*o*.17+V(0,0,up*.75);md=b+D*L*.48+SD*o*.125+V(0,0,up+.006);P_=[b+SD*o*.03,b*.55+md*.45+V(0,0,.012),md,e*.6+md*.4+V(0,0,.012),e];A_=SD*o*.9+V(0,0,1);c.tube(P_,[.020,.040,.052,.034,.003],.002,4,flat=.34,axis=A_);N_=A_/np.linalg.norm(A_);c.cut('tube',[q+N_*.018 for q in P_[1:4]],.0065,.002,3)
        for i in range(9):a=i*2.4;r=.018*math.sqrt(i+.3)*1.5;c.ell((g*.79+math.cos(a)*r,-.43-.01*i,.08+math.sin(a)*r),(.030,.030,.030),.002)
        # ribbon crimped round the lower rim, and its curled ends above
        for i in range(13):a=math.pi-.10-i*.095;r0,r1=.69,.80;z=.05+.035*(i%2);c.tube([(g*math.sin(a)*r0,math.cos(a)*r0,z),(g*math.sin(a)*r1,math.cos(a)*r1,z+.015)],[.030,.036],.003,2)
        for i in range(5):a=.45+i*.16;r0=.80+.04*i;c.tube([(g*math.sin(a)*r0*1.0,math.cos(a)*r0+.10,.05+.03*(i%2)),(g*math.sin(a)*(r0+.09),math.cos(a)*(r0+.09)+.10,.06+.03*(i%2))],[.046,.056],.003,2)
        c.tube([(g*.02,-.80,.10),(g*.11,-.88,.13),(g*.09,-1.00,.12),(g*.0,-.96,.12)],[.03,.045,.04,.03],.004,4,flat=.5,axis=(0,0,1))
        c.tube([(0,-.92,.10),(g*.06,-1.06,.10),(g*.05,-1.18,.07)],[.03,.045,.02],.004,4,gn=3,gd=.3)
    c.ell((0,-.84,.12),(.05,.06,.06),.006);c.crisp(.7,.03,.010);Z=(np.arange(c.n[2])*cell+c.lo[2])[None,None,:];c.F=np.maximum(c.F,(-Z).astype(np.float32))
    return c.mesh(tris,.16,focus=((0,.84,.25),.34,1.7),keep=lambda p:p[:,2]>.006)
if __name__=='__main__':save('selfhead',wreath_(),sys.argv[1],.016)
