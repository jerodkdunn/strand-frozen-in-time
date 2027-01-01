"""George III by Matthew Cotes Wyatt, Cockspur Street: a proud trotting horse, tail streaming, and the king upright with his hat held low.
The outline is read off the square-on photograph through its solved camera, the depths off the others (see.py)."""
from dress import *
from body import _joint,base,shaped
from horse import half,limb,loft,locks,flow,rot,CHARLES
from see import *
AT=dict(at=(-.035,0,2.62),turn=0,sc=1.15)
C351,C352,C353,C354,C355,C356=(Cam('out/w/bg.json',n,**AT) for n in(351,352,353,354,355,356))
M1=lambda X,Y:(80+X/1.0648,30+Y/1.0648);M2=lambda X,Y:(230+(X-1150)/1.2346,90+Y/1.2346);M4=lambda X,Y:(320+(X-1000)/1.2838,80+Y/1.2838);M5=lambda X,Y:(80+X/.8482,100+Y/.8482)   # marks on the enlarged crops
OUT=HERE+'/out/w/'
H3=dict(
 FR=[((.895,1.42),(.43,1.20),-.18,.135),((.90,1.20),(.60,.94),-.19,.120),((.977,1.118),(.844,.915),-.185,.088),((1.093,1.100),(1.009,.951),-.18,.066),((1.180,1.090),(1.120,.960),-.18,.068),((1.245,1.045),(1.180,.938),-.18,.062),((1.290,.979),(1.224,.899),-.18,.048),((1.372,.872),(1.309,.813),-.185,.043),((1.441,.779),(1.370,.728),-.19,.053),((1.467,.725),(1.400,.680),-.19,.046),((1.482,.679),(1.376,.628),-.19,.064),((1.512,.500),(1.395,.600),-.19,.080)],
 FL=[((.86,1.38),(.437,1.30),.17,.135),((.800,1.05),(.471,.98),.17,.118),((.762,.837),(.535,.800),.16,.088),((.784,.718),(.615,.645),.145,.066),((.815,.617),(.680,.505),.135,.068),((.841,.533),(.725,.440),.125,.062),((.874,.415),(.776,.340),.12,.048),((.924,.271),(.826,.212),.115,.043),((.974,.190),(.870,.126),.11,.054),((1.024,.147),(.934,.103),.11,.047),((1.068,.120),(.964,.063),.11,.066),((1.147,-.01),(.957,-.01),.11,.082)],
 HR=[((-.20,1.42),(-1.07,1.42),-.17,.165),((-.215,1.16),(-1.075,1.20),-.19,.160),((-.300,.94),(-1.00,.99),-.20,.128),((-.430,.80),(-.840,.815),-.20,.086),((-.478,.650),(-.716,.640),-.20,.060),((-.506,.530),(-.722,.535),-.20,.059),((-.480,.440),(-.655,.405),-.205,.047),((-.364,.315),(-.520,.245),-.21,.043),((-.270,.205),(-.415,.130),-.215,.054),((-.219,.152),(-.343,.096),-.22,.047),((-.162,.118),(-.359,.060),-.22,.066),((-.075,-.01),(-.352,-.01),-.22,.082)],
 HL=[((-.25,1.42),(-1.09,1.42),.17,.165),((-.27,1.16),(-1.09,1.20),.19,.160),((-.44,.95),(-1.05,1.00),.20,.128),((-.600,.835),(-.935,.845),.20,.086),((-.711,.700),(-.938,.680),.20,.060),((-.772,.560),(-.990,.560),.20,.059),((-.768,.460),(-.945,.435),.20,.047),((-.674,.300),(-.808,.235),.20,.043),((-.600,.200),(-.738,.125),.205,.054),((-.546,.152),(-.685,.096),.205,.047),((-.491,.128),(-.700,.066),.205,.066),((-.412,-.01),(-.757,-.01),.205,.082)],
 tail=[(0,1.56,-1.00),(0,1.585,-1.155),(0,1.575,-1.34),(0,1.475,-1.50),(0,1.285,-1.625),(0,1.07,-1.715),(0,.86,-1.87),(0,.745,-2.04),(0,.70,-2.20)])
K5=lambda x,y,X=0:C351.on(560+x*.8526,40+y*.8526,X=X)      # marks on the enlarged head of photograph 351
def _sim(a,b,A,B):
    """the turn, stretch and shift that carries a,b to A,B, all (y,z)"""
    a,b,A,B=(complex(*q) for q in(a,b,A,B));m=(B-A)/(b-a);return m,A-m*a
_m,_t=_sim((2.265,1.115),(1.845,1.250),K5(562,233,-.10)[1:],K5(607,345,-.06)[1:])
def hd(p):
    """points written for the head of Charles I's horse, moved to this one by eye and nostril"""
    p=np.array(p,float);w=(p[...,-2]+1j*p[...,-1])*_m+_t;q=p.copy();q[...,-2]=w.real;q[...,-1]=w.imag;return q
def hoof(c,a,b,k=.006):
    """a hoof between the coronet row a and the ground row b: sloping wall, flat sole, no spikes at the toe"""
    (f0,b0,x0,w0),(f1,b1,x1,w1)=a,b;f0,b0,f1,b1=(np.array(q,float) for q in(f0,b0,f1,b1));C=(f0+b0+f1+b1)/4;lo=V(min(x0,x1)-.16,C[1]-.24,C[0]-.24);hi=V(max(x0,x1)+.16,C[1]+.24,C[0]+.24)
    i0=np.clip(((lo-c.lo)/c.c).astype(int),0,None);i1=np.minimum(((hi-c.lo)/c.c).astype(int)+1,c.n);s=tuple(slice(p,q) for p,q in zip(i0,i1))
    x,y,z=np.meshgrid(*[np.arange(p,q)*c.c+o for p,q,o in zip(i0,i1,c.lo)],indexing='ij')
    def pl(f,b,o):n=V(-(f-b)[1],(f-b)[0])/np.linalg.norm(f-b);n=n*np.sign(n@(o-f));return (z-f[0])*n[0]+(y-f[1])*n[1],(f-b)/np.linalg.norm(f-b)
    da,ua=pl(f0,b0,C);db,ub=pl(f1,b1,C);t=np.clip(da/np.maximum(da+db,1e-4),0,1);u=ua+(ub-ua)*t[...,None];m0,m1=(f0+b0)/2,(f1+b1)/2;r0,r1=np.linalg.norm(f0-b0)/2,np.linalg.norm(f1-b1)/2
    L=(z-m0[0]-(m1-m0)[0]*t)*u[...,0]+(y-m0[1]-(m1-m0)[1]*t)*u[...,1];r=r0+(r1-r0)*t;w=w0+(w1-w0)*t;e=(np.sqrt((L/r)**2+((x-x0-(x1-x0)*t)/w)**2)-1)*np.minimum(r,w)*.9
    F=np.maximum(np.maximum(e,-da-.012),-db);G=c.F[s];h=np.maximum(k-np.abs(G-F),0)/k;c.F[s]=np.minimum(G,F)-h*h*k*.25
def horse3(c,H=H3):
    k=.06
    B=[(.885,1.50,1.165,.120),(.80,1.68,1.03,.235),(.66,1.76,.955,.290),(.45,1.755,.888,.320),(.18,1.70,.853,.345),(-.095,1.68,.841,.365),(-.33,1.685,.880,.365),(-.573,1.700,.960,.352),(-.778,1.675,1.040,.315),(-.949,1.635,1.100,.240),(-1.085,1.48,1.20,.11)]
    loft(c,[half((z,t),(z,b),w,(0,.42,.86,1.,.93,.62,0),(0,.035,.19,.45,.74,.94,1.)) for z,t,b,w in B],0,16,14)
    N=[((1.110,2.300),(1.065,2.02),.085),((.960,2.335),(.965,1.93),.100),((.790,2.325),(.930,1.80),.122),((.640,2.245),(.910,1.66),.150),((.515,2.09),(.900,1.50),.190),((.415,1.92),(.890,1.34),.240),((.28,1.74),(.84,1.16),.255)]
    loft(c,[half(a,b,w,(0,.26,.62,.92,1.,.70,0),(0,.02,.17,.42,.70,.93,1.)) for a,b,w in N],.09,16,14)
    f=lambda a:tuple(K5(*a)[[2,1]]);HD=[((526,162),(482,212),.060),((550,186),(470,255),.092),((568,216),(467,288),.108),((580,250),(486,306),.104),((592,284),(512,319),.082),((604,314),(537,331),.067),((614,334),(558,342),.064),((620,352),(582,358),.056),((613,370),(594,369),.032)]
    loft(c,[half(f(a),f(b),w,(0,.62,.92,1.,.90,.60,0),(0,.02,.16,.38,.66,.93,1.)) for a,b,w in HD],.02,16,14)
    T=lambda P:hd(np.array(P,float))
    c.tube([K5(500,305),K5(522,335),K5(540,358),K5(553,374)],[.060,.047,.040,.026],.02,5)        # the lower jaw dropped by the bit
    for q in('FL','FR','HL','HR'):
        L=list(H[q]);a,b=L[-2],L[-1];r0=L[0];ce=(np.array(r0[0])+np.array(r0[1]))/2;ce1=(np.array(L[1][0])+np.array(L[1][1]))/2;L[0]=(tuple(ce*.5+np.array(r0[0])*.5),tuple(ce*.5+np.array(r0[1])*.5),r0[2]*.8,r0[3]*.5);mid=lambda t:(tuple(np.array(a[0])*(1-t)+np.array(b[0])*t),tuple(np.array(a[1])*(1-t)+np.array(b[1])*t),a[2],a[3]*(1-t)+b[3]*t);L=[((np.array(z[0])*(1-e)+np.array(z[1])*e),(np.array(z[1])*(1-e)+np.array(z[0])*e),z[2],z[3]) if (e:={6:.07,7:.08,9:.05}.get(i_,0)) else z for i_,z in enumerate(L)];z_=mid(.45);ce=(np.array(z_[0])+np.array(z_[1]))/2;limb(c,L[:-1]+[(tuple(ce*.45+np.array(z_[0])*.55),tuple(ce*.45+np.array(z_[1])*.55),z_[2],z_[3]*.55)],k);b=(b[0],tuple(np.array(b[1])+(.25*(np.array(b[0])-np.array(b[1])) if q[0]=='H' else 0)),b[2],b[3]);hoof(c,a,b)
    c.ell((.225,1.42,.52),(.085,.30,.16),.09,(0,24,-6),mir=True).ell((.130,1.33,.76),(.13,.19,.13),.09,mir=True).ell((.235,1.16,.46),(.08,.13,.15),.07,mir=True).ell((.235,1.42,-.72),(.10,.22,.25),.10,mir=True)
    c.tube(T([(.094,2.285,1.115),(.082,2.16,1.165),(.060,2.03,1.19),(.050,1.96,1.20)]),[.014,.013,.010,.005],.025,mir=True)
    c.cut('ell',T((.108,2.265,1.115)),(.022,.026,.034),.02,mir=True).ell(T((.090,2.262,1.118)),(.022,.024,.028),.004,mir=True)
    c.tube(T([(.082,2.250,1.155),(.107,2.285,1.140),(.106,2.300,1.105),(.095,2.285,1.075)]),[.006,.012,.012,.006],.012,mir=True);c.tube(T([(.088,2.245,1.150),(.104,2.240,1.125),(.100,2.255,1.090)]),[.005,.007,.005],.010,mir=True)
    c.ell(T((.044,1.850,1.232)),(.030,.042,.034),.02,mir=True).cut('ell',T((.062,1.845,1.250)),(.016,.028,.020),.010,mir=True)
    c.cut('tube',T([(0,1.775,1.20),(.045,1.800,1.165),(.060,1.835,1.125)]),[.014,.011,.005],.008,mir=True)
    c.tube([K5(540,178)+V(.045,0,0),K5(556,158)+V(.064,0,0),K5(570,143)+V(.060,0,0),K5(580,133)+V(.050,0,0)],[.030,.036,.024,.004],.014,flat=.6,axis=(.4,.3,.9),mir=True).cut('tube',[K5(562,163)+V(.066,0,0),K5(574,146)+V(.060,0,0)],[.016,.010],.008,mir=True)
    S=lambda P,w,d:c.score(P,w,d,w*.5,mir=True)
    for P,w,d in(([(.18,1.66,.42),(.30,1.48,.36),(.33,1.28,.34),(.30,1.10,.32)],.11,.006),([(.30,1.26,.58),(.29,1.14,.48),(.25,1.04,.40)],.07,.012),([(.20,1.64,-.46),(.33,1.42,-.40),(.34,1.16,-.42),(.26,.98,-.46)],.12,.005),([(.12,1.64,-.86),(.25,1.44,-.92),(.27,1.22,-.98),(.24,1.02,-.90)],.10,.008),([(.31,1.28,-.62),(.31,1.10,-.70),(.26,.92,-.68)],.08,.011),
        ([(.09,2.16,1.00),(.125,1.96,.945),(.17,1.78,.90)],.08,.005),([(0,1.50,.90),(0,1.36,.92),(0,1.22,.90)],.08,.009),([(.10,2.10,.96),(.14,1.90,.86),(.20,1.68,.76)],.06,.003),([(0,1.72,-.60),(0,1.69,-.80),(0,1.60,-.98)],.05,.009),([(.30,1.05,.10),(.31,.98,-.15),(.28,.99,-.36)],.07,.007)):S(P,w,d)
    for q in('FL','FR','HL','HR'):
        L=H[q];a,b=(5,8)
        for u in(1,-1):
            P=[]
            for j in(a+1,a+2,b):(zf,yf),(zb,yb),x,w=L[j];P.append((x+u*w*1.02,yf*.30+yb*.70,zf*.30+zb*.70))
            c.score(P,.022,.007,.010)
        for j,r in((4,.018),(5,.016)):      # knee and hock: bony edges
            (zf,yf),(zb,yb),x,w=L[j]
            for u in(1,-1):c.ell((x+u*w*.72,yf*.45+yb*.55,zf*.45+zb*.55),(r,r*1.5,r*1.6),.03)
        (zf,yf),(zb,yb),x,w=L[10];c.tube([(x+w*1.02*math.sin(t),(yf+yb)/2+(yf-yb)/2*math.cos(t)*1.03,(zf+zb)/2+(zf-zb)/2*math.cos(t)*1.03) for t in np.linspace(0,6.283,18)],.0075,.006,2)
    c.folds([((g*x,y,z),r,(0,-.62,.78),.003) for g in(-1,1) for x,y,z,r in((.085,2.20,.93,.12),(.115,2.04,.86,.13),(.15,1.86,.80,.13))]+[((g*.24,.99,-.47),.10,(.2,.8,-.6),.007) for g in(-1,1)]+[((-.24,1.06,.66),.12,(0,.5,.8),.009)],.020,seed=9)
    # veins and sinew drawn on the near side
    for P in([(905,300),(900,360),(885,400)],[(800,560),(770,575),(700,578)],[(880,420),(895,450),(905,480)],[(470,470),(500,520),(530,560)],[(420,440),(440,500),(470,560)]):draw(c,C351,[M1(*p) for p in P],.030,.006,False,.012)
    F=gaussian_filter(c.F,1.3,truncate=2.5);c.F=F;c.crisp(.85,.032,.008);face3(c);body=c.copy()
    # tail: a full plume, two cuts of lock
    T_=np.array(H['tail'],float);n=len(T_);tt=np.linspace(0,1,n);g=np.random.default_rng(6);Rf=lambda t:np.interp(t,[0,.12,.30,.55,.75,.9,1],[.040,.062,.088,.116,.104,.074,.045]);c.tube(T_,Rf(tt)*.80,.03,8)
    Q=spline(T_,12);D=np.gradient(Q,axis=0);D/=np.linalg.norm(D,axis=1)[:,None];U=np.cross(D,(1,0,0));U/=np.linalg.norm(U,axis=1)[:,None];qt=np.linspace(0,1,len(Q))
    for i in range(96):
        a0=i*2.39996;ly=(.80,.92,1.02)[i%3];t0=max(0,(-.02,.0,.12)[i%3]+.25*(i%3==2)*g.random());t1=min(1.03,(1.03 if i%3<2 else .80)-.20*g.random()*(i%4>0)+.02);tw=.9*g.normal()*.5;wv=g.random()*6;P=[]
        for t in np.linspace(t0,t1,14):
            e=min(t,1);o_=np.array([np.interp(e,qt,Q[:,k]) for k in range(3)])+(t-e)*V(0,.1,-1.);u_=np.array([np.interp(e,qt,U[:,k]) for k in range(3)]);a=a0+tw*t+.16*math.sin(t*9+wv);r=Rf(e)*ly*(1+.07*math.sin(t*7+wv));P.append(o_+V(1,0,0)*r*math.cos(a)*.86+u_*r*math.sin(a))
        r=.0125+.008*g.random();c.tube(P,np.interp(np.linspace(0,1,14),[0,.12,.5,.85,1],[r*.5,r*.85,r*1.1,r*.8,.003]),.004,3,gn=2,gd=.2,gp=wv)
    return body
def face3(c):
    """eye, nostril and open mouth, cut last so they stay sharp"""
    e=K5(562,233,-.10)*[-1,1,1];c.cut('ell',e+V(.014,0,0),(.022,.026,.034),.012,mir=True);c.ell(e-V(.006,0,0),(.022,.022,.025),.001,mir=True)
    c.tube([e+V(.002,-.006,.030),e+V(.016,.016,.014),e+V(.018,.021,-.006),e+V(.004,.008,-.030)],[.006,.0095,.0095,.005],.004,mir=True);c.tube([e+V(.002,-.008,.028),e+V(.014,-.018,.006),e+V(.006,-.008,-.026)],[.004,.007,.004],.004,mir=True)
    n=K5(608,344,-.05)*[-1,1,1];c.tube([n+V(.006,.022,-.022),n+V(.014,.026,.004),n+V(.006,.006,.022)],[.006,.011,.008],.008,mir=True);c.cut('ell',n+V(.010,.000,-.002),(.018,.026,.018),.006,mir=True)
    c.cut('tube',[K5(594,378),K5(572,366),K5(552,350),K5(538,336)],[.018,.016,.013,.006],.004,6,flat=6.,axis=(1,0,0))
    a=[K5(576,364),K5(566,358),K5(556,350)];c.tube([p+V(0,.012,0) for p in a],[.016,.018,.014],.004,3,flat=2.2,axis=(1,0,0))
def mane(c,body):
    """combed over to his right: long flat locks that leave the crest and lie down the neck in scallops"""
    g=np.random.default_rng(3);cr=spline(np.array([(0,2.315,1.02),(0,2.325,.93),(0,2.312,.80),(0,2.245,.655),(0,2.11,.525),(0,1.94,.425),(0,1.79,.34)]),10);n=64
    c.tube(cr+V(-.022,-.016,0),.046,.03,1,flat=.9);c.tube(cr+V(-.060,-.080,0),.040,.05,1)
    for row,(L0,r0,lift,N) in enumerate(((.42,.016,.000,70),(.33,.0135,.007,64),(.23,.011,.014,56))):
        for i in range(N):
            u=(i+.6*g.random())/N;q=cr[int(u*(len(cr)-1))]+V(.014-.01*row,.022,0);L=L0*(.75+.45*g.random())*(1-.25*abs(u-.5));P=[];ph=g.random()*6;s=.22*math.sin(u*19+row)+.10*g.normal();m_=12
            for j in range(m_):
                t=j/(m_-1);P.append(q.copy());d=V(-1.2*max(0,1-t*3)-.05,-1.,.22+s*math.sin(t*3.6+u*9));a=c.grad(body,q,.012);d=d-a*(d@a);d/=np.linalg.norm(d);q=q+d*L/(m_-1);dd=c.at(body,q);a=c.grad(body,q,.012);q=q-a*(dd-(.016+lift)*(1-.9*t**1.5)-.004*math.sin(t*3.1)*(1+math.sin(ph)))
            c.tube(P,np.interp(np.linspace(0,1,m_),[0,.15,.55,.85,1],[r0*.8,r0,r0*.9,r0*.5,.002]),.003,3,gn=2,gd=.22,gp=ph,flat=.62,axis=(1,0,.2))
    for i in range(12):      # forelock
        a=(i-5.5)/5.5;P=np.array([K5(526,160)+V(a*.030,0,0),K5(546,172)+V(a*.040,0,0),K5(558,188)+V(a*.050+.01*math.sin(i),0,0),K5(566,206+6*math.cos(i*2))+V(a*.055,0,0)]);P=np.array([q-c.grad(body,q,.01)*(c.at(body,q)-.006) for q in P]);c.tube(P,[.010,.014,.012,.002],.001,4,gn=2,gd=.25)
def tack(c,body):
    T=lambda P:hd(np.array(P,float))
    def on(P,r,lift=.004,mir=False,flat=.72,F=body,n=5,to=None):
        P=spline(np.array(P,float),n)
        for s in((1,-1) if mir else(1,)):
            Q=P*[s,1,1]
            for _ in range(3):a=c.grad(F,Q,.008);Q=Q-a*(c.at(F,Q)-lift)[:,None]
            A=c.grad(F,Q,.008);c.tube(Q,r,.0008,1,flat=flat,axis=tuple(A.mean(0)))
    for z,y,ry,rx,t in((1.155,1.985,.105,.082,-28),(1.085,2.345,.150,.112,-52)):        # noseband, brow and poll
        R=rot(0,t,0);on(T([V(0,y,z)+R@V(rx*math.sin(a),0,ry*math.cos(a)) for a in np.linspace(0,6.283,17)]),.011)
    on(T([(.098,2.36,1.05),(.103,2.20,1.085),(.085,2.02,1.115),(.070,1.88,1.14)]),.011,mir=True);on(T([(.090,2.39,1.02),(.108,2.22,.99),(.07,2.07,.985),(.02,1.99,.995)]),.009,mir=True)
    for s in(1,-1):
        b=T((s*.072,1.832,1.135));c.ell(b,(.012,.028,.028),.002);c.ell(b+V(s*.006,0,0),(.010,.015,.015),.001);k=T([(s*.074,1.90,1.125),(s*.076,1.83,1.135),(s*.076,1.76,1.115),(s*.072,1.70,1.085)]);c.tube(k,[.008,.009,.009,.007],.001,4);c.ell(k[-1],(.008,.014,.014),.001)
    for i in range(9):t=i/8;p=T((.072*(1-2*t),1.765-.03*math.sin(t*3.14),1.085-.02*math.sin(t*3.14)));c.ell(p,(.010,.0075,.007) if i%2 else (.006,.0075,.011),.0008)       # curb chain
    # breast strap round the chest, up to the holsters, and girth
    on([(-.20,1.645,.42),(-.245,1.56,.60),(-.19,1.475,.79),(0,1.43,.90),(.19,1.475,.79),(.245,1.56,.60),(.20,1.645,.42)],.0095,n=8)
    # saddle cloth with pointed corners and a worked border
    for s in(-1,1):
        nu,nv=44,16;P=np.zeros((nu,nv,3))
        for i in range(nu):
            z=-.62+.98*i/(nu-1);dr=np.interp(z,[-.62,-.50,-.30,-.05,.20,.36],[.34,.34,.31,.31,.30,.20]);x0=np.interp(z,[-.8,.36],[.05,.05])
            for j in range(nv):P[i,j]=V(s*(x0+.34*math.sin(j/(nv-1)*1.5)),1.80,z+(-.10*(j/(nv-1)) if z<-.45 else 0))
            # walk down the barrel
            q=V(s*.02,1.80,z);q-=c.grad(body,q,.01)*c.at(body,q)
            for j in range(nv):
                P[i,j]=q+c.grad(body,q,.012)*.012;a=c.grad(body,q,.012);sl=-.48*np.clip((-.25-z)/.3,0,1);d=V(s*1.,-.6,sl);d=V(0,-1,sl) if abs(q[0])>.26 else d;d=d-a*(d@a);d/=np.linalg.norm(d);q=q+d*(dr*1.35+.13)/(nv-1);a=c.grad(body,q,.012);q=q-a*c.at(body,q)
        t=np.full((nu,nv),.011);t[:,-2:]=.016;t[:2]=.016;t[-2:]=.016;c.sheet(P,t,.001);c.tube(P[3:-2,-4]+[s*.008,0,0],.0045,.001,1);c.tube(P[3,:-3]+[s*.008,0,0],.0045,.001,1)
        b=P[6,-7]+V(s*.012,0,0);a=c.grad(body,b,.02);u=np.cross(a,(0,1,0));v=np.cross(u,a)      # crowned cipher in the corner
        for k in range(10):w=k*.628;c.tube([b,b+(u*math.cos(w)+v*math.sin(w))*(.040 if k%2 else .028)],[.008,.005],.001,1)
        c.ell(b,(.018,.018,.018),.002)
    # saddle: low pommel and cantle, flap
    c.ell((0,1.735,-.02),(.20,.070,.27),.04).ell((0,1.775,-.25),(.15,.085,.040),.04,(0,-15,0)).ell((0,1.775,.235),(.10,.085,.040),.04,(0,15,0))
    for s in(-1,1):
        fl=np.array([[V(s*.30,1.70-.42*v*(1-.12*(2*u-1)**2),-.14+.34*u+.05*v) for v in np.linspace(0,1,12)] for u in np.linspace(0,1,14)]);Q=fl.reshape(-1,3)
        for _ in range(4):a=c.grad(body,Q,.012);Q=Q-a*(c.at(body,Q)-.026)[:,None]
        fl=Q.reshape(fl.shape);t=np.full(fl.shape[:2],.010);t[:,-2:]=.014;t[:2]=.014;t[-2:]=.014;c.sheet(fl,t,.001)
        # holster with its flap, hung before the saddle
        h=V(s*.255,1.665,.335);d=V(s*.10,-1.,.42);d/=np.linalg.norm(d);c.tube([h+V(0,.03,-.02),h+d*.13,h+d*.285],[.058,.050,.034],.006,4);c.ell(h+d*.295,(.030,.030,.030),.003)
        o=V(s*1.,.35,.15);o/=np.linalg.norm(o);e=np.cross(d,o);e/=np.linalg.norm(e);o=np.cross(e,d)
        F=np.array([[h+e*((u-.5)*(.185+.070*v))+o*(.066+.018*math.cos((u-.5)*2.6)-.07*abs(u-.5)**1.5+.012*v)+d*(-.055+.265*v*(1-.22*(2*u-1)**2)) for v in np.linspace(0,1,10)] for u in np.linspace(0,1,13)]);t=np.full(F.shape[:2],.008);t[:,-2:]=.012;t[:2]=.012;t[-2:]=.012;c.sheet(F,t,.001)
        q=F[6,5]+o*.008;c.ell(q,(.020,.026,.020),.004);[c.tube([q,q+(e*math.cos(w)+d*math.sin(w))*.042],[.007,.004],.001,1) for w in np.linspace(0,6.283,9)[:-1]]
RP={'root':(0,-3,0),'spine':(0,-2,0),'neck':(-9,4,0),'head':(-15,0,0),'clavicle.R':(-.96,-.10,-.16),'clavicle.L':(.96,-.10,-.16),'thigh.L':(.43,-.50,.75),'shin.L':(-.03,-1,.05),'foot.L':(.16,-.08,1),'thigh.R':(-.43,-.50,.75),'shin.R':(.03,-1,.05),'foot.R':(-.18,-.05,1),
 'arm.R':(-.35,-.93,-.11),'fore.R':(-.17,-.98,.03),'hand.R':(.0,-.95,.12,10),'curl.R':(25,62,64,66,68),'arm.L':(.32,-.92,.16),'fore.L':(-.52,-.34,.80),'hand.L':(-.45,-.10,.88,20),'curl.L':(22,62,64,66,68)}
RS=dict(sex='male',age='young',muscle='averagemuscle',more={'head-age-incr':.5,'cheek-volume-incr':.5,'head-fat-incr':.5,'neck-double-incr':.4,'nose-volume-incr':.3,'forehead-trans-backward':.4,'chin-height-decr':.2,'measure-waist-circ-incr':.7,'mouth-angles-down':.3,'measure-bust-circ-incr':.3,'measure-shoulder-dist-decr':.5,'measure-upperleg-height-incr':1.,'measure-lowerleg-height-incr':.6})
class Rider(Man):
    """longer in the leg than the pattern: points written for the trunk and head of the pattern are lifted with it"""
    def __init__(m,*a,**k):
        Man.__init__(m,*a,**k);q=dict(k);q['more']={i:j for i,j in k['more'].items() if 'leg-height' not in i};q.pop('scale');q.pop('at');v=shaped(**q);v=v-[0,v[base()[1]].reshape(-1,3)[:,1].min(),0];i=_joint('joint-mouth');m.up=m.v[i].mean(0)[1]-v[i].mean(0)[1];print('lift',m.up)
    def at(m,bone,p):return Man.at(m,bone,np.asarray(p,float)+V(0,0 if 'leg' in bone or 'foot' in bone or 'toe' in bone else m.up,0))
def rider(c,sc=1.17,at=(-.163,1.800,-.246)):
    m=Man(c,RP,scale=sc,at=(0,0,0),**RS);d=V(*at)-m.j['upperleg01.R'];m=Rider(c,RP,scale=sc,at=tuple(d),**RS);J=m.j
    for k in('wrist.R','finger3-1.R','upperleg01.R','lowerleg01.R','foot.R','toe1-1.R','wrist.L','upperarm01.R'):print(k,J[k].round(3))
    return m
def clay(cell):return Clay((-.68,-.06,-2.36),(.60,2.86,1.62),cell,.05)
def main(cell=.012,part='all'):
    """the horse and the rider are carved apart, each in a field as fine as it needs, and stand in the same place"""
    if part=='rider':
        c=Clay((-.66,.80,-.78),(.50,2.84,.74),cell,.05);m=rider(c);c.F=np.full_like(c.F,1e3);dress3(c,m);after3(c,m,None);return c,m
    c=clay(cell);body=horse3(c)
    if part!='horse':mane(c,body);tack(c,body);H=c.F.copy();m=rider(c);c.F=H;reins(c,m,body);return c,m
    return c,None
def epaulet(m,sd,r=.060,n=46):
    """a flat strap and crescent with a short straight fringe"""
    c=m.c;s=m.s;g=1 if sd=='L' else -1;h=m.j['upperarm01.'+sd];up=V(0,1,0);o=h-m.j['clavicle.'+sd];o[1]*=.35;o/=np.linalg.norm(o);f=np.cross(o,up)*g;f/=np.linalg.norm(f);up=np.cross(f,o)*g;up*=np.sign(up[1]);C=h+up*.076*s+o*.016*s
    c.tube([m.at('clavicle.'+sd,(g*.070,1.505,.0)),C-o*.03*s+up*.008*s,C+up*.008*s],[.024*s,.028*s,.034*s],.004,4,flat=.26,axis=up)
    R=np.column_stack([o,up,f]);q0=(c.off.copy(),c.R.copy());c.frame(C,R);c.ell((0,.000,0),(r*s,.013*s,r*1.1*s),.003);c.frame(*q0)
    c.tube([C+(o*math.cos(a)+f*math.sin(a)*1.1)*r*.98*s+up*.002 for a in np.linspace(-1.9,1.9,15)],.0075,.001,3)
    for i in range(n):a=(i/(n-1)-.5)*3.8;d=o*math.cos(a)+f*math.sin(a)*1.1;p=C+d*r*s;c.tube([p,p+d*.007*s-up*.012*s,p+d*.007*s-up*.028*s,p+d*.003*s-up*.046*s],np.array([.0055,.0062,.0062,.0054])*s,.0006,3)
def dress3(c,m):
    import yorkduke as yd
    J=m.j;s_=m.s;C=dressed(m,coat=.020,sleeve=.025,breech=.007,boot=.006,shoe=.012,gap=None)
    c.ell(m.trunk([[0,1.28,.068]])[0],(.160,.20,.137),.07);c.ell(m.trunk([[0,1.10,.070]])[0],(.165,.17,.165),.09);m.T=c.F.copy()
    c.folds(sleeve_folds(m,'L',.010)+sleeve_folds(m,'R',.010)+[(J['upperleg01.'+s]*.45+J['lowerleg01.'+s]*.55,.11,(1,.3,.3),.006) for s in'LR']+[(m.trunk([[g*.10,y,.11]])[0],.08,(1,.25*g,0),.006) for g in(1,-1) for y in(1.10,1.20,1.30)],.013)
    for s in'LR':      # boots with turned tops, spurs, stirrups
        k=J['lowerleg01.'+s];a=J['foot.'+s];d=(a-k)/np.linalg.norm(a-k);t=J['toe1-1.'+s]-a;t/=np.linalg.norm(t);up=-d-t*(-d@t);up/=np.linalg.norm(up);p=lambda f,h:a+t*f+up*h
        c.tube([k+d*.06,k+d*.17,k+d*.28,a-d*.05],[.082,.086,.076,.058],.012,4);ring(c,k+d*.055,d,.083,.0075,.0015);ring(c,k+d*.105,d,.085,.0045,.001)
        c.tube([a-d*.05,p(0,-.012),p(.07,-.040),p(.15,-.062),p(.215,-.070)],[.058,.058,.052,.050,.032],.015,5);c.tube([p(-.06,-.090),p(.03,-.094),p(.12,-.096),p(.235,-.090)],[.036,.040,.051,.028],.002,5,flat=.26,axis=up);c.tube([p(-.05,-.078),p(-.015,-.082)],.038,.002,2)
        c.folds([(p(.02,.01),.06,tuple(np.cross(up,t)),.006),(a-d*.06,.06,tuple(np.cross(up,t)),.005)],.009,seed=3)
        q=p(-.065,-.035);c.tube([q,q-t*.075],[.008,.006],.002,2);c.ell(q-t*.085,(.006,.020,.020),.001)
        g=np.cross(up,t);b=p(.075,-.108);w=[b+g*.066,b+g*.062+up*.07,b+up*.155,b-g*.062+up*.07,b-g*.066];c.wire([*w,w[0]],.0085,4,4);c.tube([w[0],w[4]],.012,.001,2,flat=.5,axis=up);top=b+up*.16;c.tube([top,top*.5+(k+V(0,.05,-.05))*.5+V(0,0,.01),k+V(0,.05,-.04)],.014,.002,3,flat=.25,axis=(1,0,0))
    # front of the coat: one edge lapped over the other down to the belly, small buttons, lapels turned back at the throat
    R1=lambda x,y:(560+x*.23,40+y*.23);R2=lambda x,y:(455+(x-1000)*.235,130+y*.235)
    m.line([(-.004,1.385,.17),(-.006,1.25,.18),(-.004,1.10,.19)],.009,.006,ridge=False);m.line([(.008,1.385,.17),(.006,1.25,.18),(.008,1.10,.19)],.014,.006)
    for i,y in enumerate((1.335,1.295,1.255,1.215,1.175,1.135,1.095)):      # cloth dragged by the buttons: broad soft ridges, sharp valleys between
        m.line([(.012,y,.18),(.060,y+.004,.18),(.110,y+.022-.004*i,.15),(.150,y+.050-.006*i,.08)],.028,.0055,k=.012);m.line([(.016,y-.019,.18),(.060,y-.016,.18),(.105,y-.002,.15)],.010,.0035,ridge=False)
        if i in(1,4,5):m.line([(-.014,y-.01,.18),(-.06,y-.012-.004*i,.17),(-.115,y-.010-.006*i,.12)],.024,.0025,k=.010)
    buttons(m,[(.020,1.345-.040*i,.17) for i in range(7)],.0085,False)
    for P,w,d in(([(1470,680),(1400,740),(1320,800),(1230,850)],.022,.005),([(1470,650),(1380,690),(1290,720),(1210,760)],.022,.004),([(1480,700),(1440,770),(1380,830)],.018,.005),([(1260,480),(1310,560),(1300,660)],.020,.006),([(1230,470),(1250,560),(1240,640)],.018,.009)):draw(c,C352,[R2(*q) for q in P],w,d,True,.005)
    for P,w,d in(([(650,880),(580,910),(480,930),(380,960)],.022,.0045),([(650,940),(570,1010),(470,1050),(380,1080)],.022,.0045),([(650,1010),(590,1080),(520,1130)],.020,.0045),([(640,760),(560,790),(440,800)],.022,.002),([(620,650),(520,690),(430,690)],.022,.002)):draw(c,C351,[R1(*q) for q in P],w,d,True,.006)
    for P,w,d in(([(210,610),(250,650),(330,690),(390,650)],.018,.009),([(200,700),(260,760),(340,790)],.018,.010),([(200,790),(270,840),(330,850)],.016,.008),([(210,960),(260,990),(320,985)],.016,.007),([(220,560),(270,600),(330,620)],.016,.006)):draw(c,C351,[R1(*q) for q in P],w,d,True,.004)
    for g in(1,-1):      # lapel corners
        P=np.array([[V(g*(.020*(1-u)+.090*u)*(1-v)+g*.004*v,(1.462*(1-u)+1.432*u)*(1-v)+1.372*v,.14) for v in np.linspace(0,1,7)] for u in np.linspace(0,1,9)]);Q=m.trunk(P.reshape(-1,3))
        for _ in range(8):a=c.grad(m.T,Q,c.c*1.5);Q=Q-a*np.clip(c.at(m.T,Q)-.006,-.04,.04)[:,None]
        c.sheet(Q.reshape(P.shape),.0075,.001);e=Q.reshape(P.shape);c.tube(e[:,0],.0045,.001,1)
    # waistcoat, sword belt and its plate under the parted coat
    m.line([(-.13,1.005,.10),(-.06,1.035,.16),(.02,1.055,.18),(.08,1.06,.16)],.045,.010);q=m.trunk([[-.035,1.045,.17]])[0]
    for _ in range(8):q=q-c.grad(c.F,q,.008)*np.clip(c.at(c.F,q),-.04,.04)
    c.ell(q,(.030,.030,.012),.002,(-15,0,0),box=.004)
    skirts(m,edge=.215,gap=.35,hem=.60,flare=.36,waist=1.04,nf=6,amp=.010,t=.009,seed=4,out=.020,back=.10)
    collar(m,.096,.066,.24,1);yd.stock(c,m)
    for i in range(5):m.line([((-1)**i*.012,1.455-.018*i,.13),(-(-1)**i*.014,1.445-.018*i,.15)],.014,.010)
    # the skirts of the coat cut away from the waist over each hip
    F0=gaussian_filter(np.clip(c.F,-.10,.10),.022/c.c,truncate=2.5);N1=lambda x,y:(540+x/2.826,36+y/2.826)
    for s in(-1,1):
        f=lambda P,n:spline(np.array([C351.on(*N1(x,y),X=-.235) for x,y in P],float),n);W=f([(510,612),(450,580),(350,570),(250,572)],8);E_=f([(508,628),(462,752),(370,862),(235,960)],8);n=len(W);nv=20;u_=np.linspace(0,1,n)[:,None];v_=np.linspace(0,1,nv)[None]
        P=np.array([[W[i]*(1-v)+E_[i]*v for v in v_[0]] for i in range(n)]);P[...,0]=-.035+s*(.235-.19*np.clip(1-u_*2.6,0,1)**1.4)
        for k in range(9):
            Q=P.reshape(-1,3);a=c.grad(F0,Q,.015);of=(-.034+.052*np.clip(v_*2.2,0,1))*np.ones((n,1));Q=Q-a*np.clip(c.at(F0,Q)-of.ravel(),-.05,.04)[:,None];P=Q.reshape(P.shape)
            if k<8:P[1:-1,1:-1]=.5*P[1:-1,1:-1]+.125*(P[:-2,1:-1]+P[2:,1:-1]+P[1:-1,:-2]+P[1:-1,2:])
        t=np.full(P.shape[:2],.011);t[:,-1:]=.014;t[:1]=.014;c.sheet(P,t,.010)
    for s in'LR':epaulet(m,s);cuff(m,s,1,w0=.72,w1=.95,r=.0455)
def after3(c,m,body):
    import yorkduke as yd
    J=m.j;s_=m.s;hands(c,m,(1,7));yd.head(c,m);H=lambda *p:m.at('head',p)
    # wig: two rolls over each ear, a tail of hair tied at the nape
    G_=np.random.default_rng(8)
    for g in(1,-1):      # rows of small curls over the ears and round to the nape
        for y,zs in((1.672,(.052,.030,.008,-.014,-.034)),(1.650,(.046,.024,.002,-.020,-.040)),(1.628,(.030,.008,-.014,-.036)),(1.606,(.010,-.012,-.034))):
            for z in zs:
                q=H(g*.086,y,z)
                for _ in range(5):a=c.grad(m.body,q,.006);q=q-a*(c.at(m.body,q)-.008)
                u=np.cross(a,(0,1,0));u/=np.linalg.norm(u);v=np.cross(u,a);p0=G_.random()*6
                c.ell(q-a*.004,(.017,.017,.017),.003);c.tube([q+a*(.004+.009*k)+(u*math.cos(p0+k*5.4)+v*math.sin(p0+k*5.4))*.0135*(1-.66*k) for k in np.linspace(0,1,8)],np.linspace(.0066,.0042,8),.001,2)
    P=[H(0,1.605,-.045),H(0,1.560,-.066),H(0,1.505,-.074),m.trunk([[0,1.44,-.128]])[0],m.trunk([[0,1.36,-.138]])[0]];c.tube(P,np.array([.030,.026,.019,.018,.006])*s_,.006,5,gn=6,gd=.22);ring(c,P[1]*.6+P[2]*.4,V(0,1,.05),.027,.007,.001)
    b=P[1]*.5+P[2]*.5
    for g in(1,-1):c.tube([b,b+V(g*.035,.012,-.02),b+V(g*.06,-.01,-.012)],[.008,.018,.006],.002,4,flat=.5)
    hat(c,m)
def hat(c,m):
    """the cocked hat held low behind the thigh: two stiff leaves that meet along the round top, lace at the edge"""
    U=lambda X,Y,x:C351.on(*M1(X,Y),X=x);ed=[(545,350),(590,352),(630,372),(662,405),(684,440),(692,476)];lo=[(545,350),(530,378),(522,405),(516,432),(600,455),(692,476)]
    for side,(x0,x1) in enumerate(((-.415,-.385),(-.415,-.505))):
        A=spline(np.array(ed,float),6);B=spline(np.array(lo,float),6);n=len(A);P=np.zeros((n,12,3));T=np.full((n,12),.0085)
        for i in range(n):
            for j in range(12):q=j/11;a=A[i]*(1-q)+B[i]*q;P[i,j]=U(a[0],a[1],x0+(x1-x0)*math.sin(q*1.57)**.8)
        T[:,:1]=.012;T[:,-1:]=.014;c.sheet(P,T,.003);c.tube(P[:,-2],.0055,.001,1)
    q=U(575,385,-.50);c.ell(q,(.008,.028,.028),.002);0
def reins(c,m,body):
    J=m.j;h=J['wrist.L']+(J['finger3-1.L']-J['wrist.L'])*.95
    for s in(1,-1):
        for k,(y,z,sg) in enumerate(((1.832,1.135,.05),(1.71,1.088,.09))):
            b=hd((s*.080,y,z));n=b*.55+h*.45;n=V(s*(.150 if k==0 else .175),n[1]-sg,n[2]);P=spline(np.array([b,b*.75+n*.25+V(0,-sg*.3,0),n,V(s*.10,h[1]-.03,h[2]+.13),h+V(s*.012,-.015,0)]),5)
            for _ in range(3):d=c.at(body,P);a=c.grad(body,P,.01);P=P+a*np.clip(.010-d,0,.05)[:,None]
            c.tube(P,.0095,.001,1,flat=.6)
if __name__=='__main__':
    import sys,time;t=time.time();cell=float(sys.argv[1]);c,m=main(cell,sys.argv[2]);print('built',round(time.time()-t,1))
    if len(sys.argv)>3:
        if sys.argv[2]=='rider':f=m.at('head',(0,1.665,.09));save('george3r',c.mesh(12500,.12,focus=(tuple(f),.16,2.3)),HERE+'/mesh',.012)
        else:save('george3',c.mesh(15500,.25,focus=(tuple(K5(560,270)),.35,1.5)),HERE+'/mesh',.016)
    if sys.argv[2]=='rider':side(c,C351,(540,36,770,344),OUT+'r1.jpg',.32);side(c,C352,(440,110,690,440),OUT+'r2.jpg',.33);raise SystemExit
    side(c,C351,(80,30,1160,854),OUT+'g1.jpg',1.15);side(c,C352,(230,90,1040,800),OUT+'g2.jpg',1.15);side(c,C354,(320,80,1060,880),OUT+'g4.jpg',1.15);side(c,C351,(560,40,1100,420),OUT+'g5.jpg',.6);side(c,C351,(440,640,1120,830),OUT+'g7.jpg',.7);side(c,C352,(430,110,870,420),OUT+'g6.jpg',.5);turn(c,OUT+'g8.jpg') if 0 else 0;print('seen',round(time.time()-t,1))
