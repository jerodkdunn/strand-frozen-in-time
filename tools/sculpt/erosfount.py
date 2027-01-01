"""Bronze of the Shaftesbury Memorial below the archer, read from photographs 58, 62, 63 and 65: the vase and dolphin knot he stands on (one piece),
the big eight-sided bowl (one corner of eight) and the shoal of fish, shells and helmeted boys under it (one quarter of four). Metres; z out from the axis."""
import sys
from dress import *
from scipy.spatial import cKDTree
pi=np.pi;out=os.path.abspath('../../mesh')
def cells(c,f,k=0):
    """join f(x,y,z) (a distance) to the clay, a slab at a time"""
    y,z=[np.arange(n)*c.c+o for n,o in zip(c.n[1:],c.lo[1:])];Y,Z=np.meshgrid(y,z,indexing='ij')
    for i in range(c.n[0]):
        G=f(np.full_like(Y,c.lo[0]+i*c.c),Y,Z);A=c.F[i]
        if k:h=np.maximum(k-np.abs(A-G),0)/k;c.F[i]=np.minimum(A,G)-h*h*k*.25
        else:c.F[i]=np.minimum(A,G)
def turned(P,mod=None,soft=.55):
    """a turned (or lobed) solid: P [(h,r)..] from the bottom up; mod(angle,h) multiplies the radius"""
    P=np.array(P,float)
    def f(x,y,z):
        r=np.interp(y,P[:,0],P[:,1]);a=np.arctan2(x,z);r=r*(mod(a,y) if mod else 1);return np.maximum((np.hypot(x,z)-r)*soft,np.maximum(P[0,0]-y,y-P[-1,0]))
    return f
def octo(P,turn=0.):
    """eight flat sides: r is the distance to a side; a side faces angle turn (degrees)"""
    P=np.array(P,float);A=np.radians(turn+45*np.arange(8))
    def f(x,y,z):d=np.max([x*np.sin(a)+z*np.cos(a) for a in A],0);return np.maximum((d-np.interp(y,P[:,0],P[:,1]))*.75,np.maximum(P[0,0]-y,y-P[-1,0]))
    return f
def leaf(c,P,w,n=5,t=.008,cup=.02,N=None,k=.003,rag=.18):
    """an acanthus leaf along P with ragged lobes and a raised middle rib; N the way its face looks"""
    P=spline(np.asarray(P,float),8);m=len(P);T=np.gradient(P,axis=0);T/=np.linalg.norm(T,axis=1,keepdims=True);N=np.broadcast_to(np.asarray(N,float),P.shape);S=np.cross(T,N);S/=np.linalg.norm(S,axis=1,keepdims=True);N=np.cross(S,T);f=np.linspace(0,1,m);W=w*np.sin(np.clip(.18+f*.86,0,1)*pi)**.6*(1-rag*np.abs(np.sin(f*n*pi))**3);v=np.linspace(-1,1,11)
    G=P[:,None]+S[:,None]*(W[:,None]*v)[...,None]+N[:,None]*((.30*np.abs(v)**1.5*w*cup*12-.004*np.cos(v*3*pi)))[None,:,None];c.sheet(G,t,k)
def scroll(c,o,X,Y,r,turns,w,end=.3,k=.002,start=None,sg=1):
    """a volute in the plane X,Y about o; starts from the point `start` if given"""
    a=np.linspace(0,turns*2*pi,int(turns*14)+4);R=r*(1-.86*a/a[-1]);P=[np.asarray(o)+np.asarray(X)*q*np.cos(t)+np.asarray(Y)*q*np.sin(t)*sg for q,t in zip(R,a)];P=([np.asarray(p,float) for p in start] if start is not None else [])+P;c.tube(P,np.linspace(w,w*end,len(P)),k,2)
def fish(c,P,r,up,seed=0,flat=.8,tail=.20,mouth=True):
    """a heavy-headed heraldic fish: P from snout to tail"""
    P=np.asarray(P,float);Q=spline(P,10);f=np.linspace(0,1,len(Q));R=r*np.interp(f,[0,.05,.14,.30,.55,.8,1],[.45,.72,.98,1.,.78,.42,.20]);c.tube(Q,R,.012,1,flat=flat,axis=up);T=np.gradient(Q,axis=0);T/=np.linalg.norm(T,axis=1,keepdims=True);up=np.asarray(up,float);S=np.cross(T,up);S/=np.linalg.norm(S,axis=1,keepdims=True);Nn=np.cross(S,T)
    tr=cKDTree(Q);i0=int(.24*len(Q))
    I=np.argwhere(np.abs(c.F)<.02);p=I*c.c+c.lo;d,j=tr.query(p);o=(d<r*1.25)&(j>i0)&(j<len(Q)-6);I,p,j=I[o],p[o],j[o];e=p-Q[j];a=np.arctan2((e*S[j]).sum(1),(e*Nn[j]).sum(1));L=np.linalg.norm(Q[1]-Q[0]);s=(j+((e*T[j]).sum(1)/L).clip(-1,1))*L/(r*.34);u=a*3.2;q=np.round(s);b=np.abs(((u+.5*(q%2))%1)-.5)*2;sc=(s-q+.5)+.35*b**2;c.F[I[:,0],I[:,1],I[:,2]]+=(.0055*(np.clip(sc,0,1.35)-.6)*(r/.1)).astype(np.float32)
    # tail of two lobes, back fin of spines, side fins
    e=Q[-1];t=T[-1];s=S[-1]
    for g in(-1,1):leaf(c,[e-t*.03,e+t*tail*.45+s*g*tail*.30,e+t*tail*.85+s*g*tail*.75,e+t*tail*.75+s*g*tail*1.1],tail*.28,4,.008,.01,up)
    a,b=int(.28*len(Q)),int(.72*len(Q));F=[];hh=r*.75
    for i in range(a,b,2):z=(i-a)/(b-a);F.append([Q[i]+Nn[i]*R[i]*flat*.8,Q[i]+Nn[i]*(R[i]*flat+hh*.5*np.sin(pi*(z*.9+.1))**.6),Q[i]+T[i]*.02+Nn[i]*(R[i]*flat+hh*np.sin(pi*(z*.9+.1))**.6*(1 if (i//2)%2 else .72))])
    c.sheet(np.array(F),.009,.004)
    i=int(.26*len(Q))
    for g in(-1,1):leaf(c,[Q[i]+S[i]*g*R[i]*.8,Q[i]+S[i]*g*R[i]*1.4+T[i]*r*.7,Q[i]+S[i]*g*R[i]*1.5+T[i]*r*1.7-Nn[i]*r*.2],r*.5,3,.008,.01,Nn[i]*1.+S[i]*.3)
    # face: brow, round eye, gill, lips rolled back
    h=int(.10*len(Q))
    for g in(-1,1):
        ey=Q[h]+S[h]*g*R[h]*.72+Nn[h]*R[h]*flat*.50;c.ell(ey,(r*.20,)*3,.003);c.tube([ey-T[h]*r*.30+Nn[h]*r*.06,ey+Nn[h]*r*.24+S[h]*g*.01,ey+T[h]*r*.34+Nn[h]*r*.05],[.010,.016,.008],.004,4);z=int(.20*len(Q));c.score([Q[z]+Nn[z]*R[z]*.9+S[z]*g*.01,Q[z]+S[z]*g*R[z]*1.05+T[z]*r*.18,Q[z]-Nn[z]*R[z]*.8+S[z]*g*.02],.018,.010)
    if mouth:
        m=Q[0];t=T[0];n=Nn[0];s=S[0];c.ell(m-t*r*.25,(r*.34,)*3,.01);ring=[m-t*r*.34+(s*np.cos(a)*.50+n*np.sin(a)*.42)*r for a in np.linspace(0,2*pi,14)];c.tube(ring,r*.13,.006,2);c.cut('ell',m-t*r*.52,(r*.30,)*3,.006)
def shell(c,o,N,U,r,n=9):
    """a gaping bivalve: hollow, ribbed, its edge turned out. N looks into it, U points from hinge to lip"""
    o,N,U=[np.asarray(q,float) for q in(o,N,U)];N/=np.linalg.norm(N);U=U-N*(U@N);U/=np.linalg.norm(U);X=np.cross(U,N);G=[]
    for q in np.linspace(.04,1.08,12):
        row=[]
        for a in np.linspace(-1.25,1.25,40):
            e=r*q*(1+.06*np.abs(np.sin(a*n*1.25))*q);d=.55*r*(q*q)-.55*r+(.05*r*max(0,q-.9)*6);row.append(o-U*r*.9+(U*np.cos(a)*1.85+X*np.sin(a)*1.15)*e*(.55+.45*np.cos(a)**2+.25*abs(np.sin(a)))*.80+N*(d+.012*np.abs(np.sin(a*n*1.25))*q))
        G.append(row)
    c.sheet(np.array(G),.014,.006)
def sector(c,half,over=.006):
    """keep the wedge within +-half degrees of +z"""
    a=np.radians(half);ca,sa=np.cos(a),np.sin(a);y,z=[np.arange(n)*c.c+o for n,o in zip(c.n[1:],c.lo[1:])]
    for i in range(c.n[0]):x=c.lo[0]+i*c.c;c.F[i]=np.maximum(c.F[i],np.maximum(x*ca-z*sa,-x*ca-z*sa)[None,:]-over)
def vase(cell=.0085,tris=6500):
    """y=0 at the top of the eight-sided pedestal (26.10 above the sea); the archer's foot stands at 2.25"""
    c=Clay((-.80,-.03,-.80),(.80,2.32,.80),cell,.02);R=lambda a,r,h:np.array([np.sin(a)*r,h,np.cos(a)*r]);lob=lambda a:np.abs(np.cos(2*a))**.75
    # collar of leaves and little heads, fluted waist, four-lobed bowl, a flat lip
    cells(c,turned([(-.03,.40),(.05,.40),(.09,.36),(.16,.34),(.24,.30)]))
    for i in range(8):
        a=i*pi/4+pi/8
        leaf(c,[R(a,.33,.05),R(a,.40,.16),R(a,.47,.235),R(a,.50,.20)],.105,4,.014,.03,R(a,1,.3)*[1,1,1],.006)
        if i%2:c.ell(R(a,.44,.10),(.055,.065,.055),.01);c.ell(R(a,.49,.095),(.018,.016,.018),.006);[c.cut('ell',R(a+g*.05,.492,.118),(.012,)*3,.004) for g in(-1,1)]
        else:scroll(c,R(a,.45,.09),R(a+pi/2,1,0),(0,1,0),.055,1.3,.016)
    cells(c,turned([(.18,.27),(.30,.255),(.38,.275),(.46,.33)],lambda a,h:1+.05*np.abs(np.sin(8*a))),.02)
    B=[(.36,.26),(.40,.34),(.44,.47),(.50,.585),(.58,.645),(.68,.655),(.76,.625),(.83,.565),(.875,.52),(.90,.50)];cells(c,turned(B,lambda a,h:.80+.27*lob(a)*np.interp(h,[.36,.5,.9],[.35,1,.72])),.02)
    cells(c,turned([(.855,.555),(.885,.575),(.91,.565),(.925,.54)],lambda a,h:.84+.20*lob(a)))
    for i in range(4):
        a=i*pi/2
        c.tube([R(a+s,.60-.05*abs(s)*3,.86-.06*abs(s)) for s in np.linspace(-.42,.42,9)],[.006,.014,.019,.022,.024,.022,.019,.014,.006],.006,3)
        for s in np.linspace(-.46,.46,9):c.score([R(a+s,.66,.80),R(a+s*.92,.70,.66),R(a+s*.75,.60,.49),R(a+s*.55,.38,.39)],.022,.010)   # gadroons under the lip
        for g in(-1,1):   # the goggling mask on each lobe
            c.ell(R(a+g*.13,.685,.70),(.040,.034,.030),.01);c.cut('ell',R(a+g*.13,.716,.70),(.014,)*3,.003);c.tube([R(a+g*.02,.70,.735),R(a+g*.12,.71,.768),R(a+g*.25,.68,.74)],[.008,.015,.006],.004,4)
        c.ell(R(a,.715,.655),(.020,.030,.022),.012);c.tube([R(a+s,.675-.1*abs(s),.585-.06*abs(s)) for s in np.linspace(-.28,.28,7)],[.005,.012,.016,.017,.016,.012,.005],.006,3);c.score([R(a+s,.70-.1*abs(s),.61-.05*abs(s)) for s in np.linspace(-.22,.22,7)],.016,.012)
        # a leaf clasps each notch and curls over the lip, and a crocket stands on the lip of each lobe
        b=a+pi/4;leaf(c,[R(b,.27,.40),R(b,.44,.50),R(b,.545,.68),R(b,.52,.86),R(b,.56,.95),R(b,.61,.93)],.085,5,.014,.02,R(b,1,-.2),.006);c.ell(R(a,.59,.905),(.050,.028,.030),.008);c.tube([R(a+g*.10,.585,.92) for g in(-1,0,1)],[.010,.020,.010],.004,3)
    # the stem out of the bowl: an eight-sided foot, four leaf-skirts that flare and turn up their toes
    cells(c,octo([(.88,.30),(1.02,.295),(1.05,.27),(1.20,.21),(1.5,.15)]))
    for i in range(4):
        a=i*pi/2
        leaf(c,[R(a,.155,1.56),R(a,.165,1.40),R(a,.205,1.26),R(a,.285,1.14),R(a,.385,1.085),R(a,.43,1.125)],.150,3,.017,.016,R(a,1,.45),.008,.10)
        for g in(-1,1):leaf(c,[R(a+g*.55,.16,1.55),R(a+g*.62,.17,1.36),R(a+g*.70,.235,1.20),R(a+g*.76,.325,1.13),R(a+g*.78,.36,1.16)],.055,2,.013,.01,R(a+g*.7,1,.4),.006);c.score([R(a+g*.20,.21,1.50),R(a+g*.24,.23,1.34),R(a+g*.30,.32,1.19)],.016,.008)
        b=a+pi/4;c.tube([R(b,.15,1.46),R(b,.20,1.535),R(b,.225,1.565),R(b,.235,1.535)],[.030,.036,.030,.016],.006,4);c.tube([R(a,.15,1.50),R(a,.205,1.56),R(a,.225,1.545)],[.04,.04,.02],.006,4)
    # the knot: four dolphins nose-down with their tails tied under the cap, open between them
    c.tube([(0,1.45,0),(0,1.70,0)],[.11,.060],.01);c.tube([(0,1.60,0),(0,2.0,0)],[.055,.085],.01)
    for i in range(4):
        a=i*pi/2+pi/4;fish(c,[R(a-.10,.075,1.625),R(a-.02,.17,1.655),R(a+.10,.262,1.75),R(a+.34,.272,1.86),R(a+.72,.20,1.935),R(a+1.1,.13,1.97)],.062,R(a+.1,1,-.35),i,.9,.13);leaf(c,[R(a+.45,.22,1.80),R(a+.5,.30,1.87),R(a+.5,.335,1.94),R(a+.48,.365,1.93)],.05,3,.011,.02,R(a+.5,1,0))
    # the hollow-sided cap and the little mound he stands on
    def cap(x,y,z):
        u=np.maximum(np.abs(x),np.abs(z));w=np.minimum(np.abs(x),np.abs(z));r=np.interp(y,[1.97,2.0,2.05,2.10,2.16,2.20,2.23],[.13,.165,.205,.24,.25,.235,.205])-.050*(1-(w/.24).clip(0,1)**2);return np.maximum((u-r)*.7,np.maximum(1.97-y,y-2.23))
    cells(c,cap);c.ell((.0,2.20,-.01),(.20,.060,.17),.012)
    c.crisp(.7,.014,.004);save('erosvase',c.mesh(tris),out)
def bowl(cell=.0095,tris=1900):
    """one corner of the eight-sided bowl, y=0 at 23.50; the corner looks along +z; faces at +-22.5 degrees"""
    c=Clay((-.80,-.06,.84),(.80,1.54,1.98),cell,.02);A=1.655
    P=[(-.06,1.06),(.0,1.09),(.06,1.17),(.14,1.28),(.24,1.38),(.36,1.50),(.44,1.575),(.50,1.60),(.56,1.585),(.60,1.60),(.63,1.565),(.66,1.545),(1.10,1.545),(1.12,1.565),(1.15,1.575),(1.17,1.56),(1.30,1.575),(1.32,1.60),(1.35,1.625),(1.40,1.655),(1.44,1.66),(1.48,1.64),(1.50,1.60),(1.505,1.5)]
    cells(c,octo(P,22.5))
    # the corner pier breaks forward with a rounded front
    K=np.array([(.58,.0),(.60,.075),(.66,.055),(1.10,.055),(1.16,.075),(1.30,.06),(1.34,.085),(1.44,.085),(1.49,.06),(1.50,.0)]);R0=1.545/np.cos(pi/8)
    def pier(x,y,z):
        r=np.interp(y,K[:,0],K[:,1]);return np.maximum((np.hypot(x,z-(R0-.20))-(.215+r))*.9,np.maximum(.58-y,y-1.50))
    cells(c,pier);zf=R0-.20+.27
    c.ell((0,.86,zf-.012),(.088,.088,.030),.004);c.ell((0,.86,zf+.006),(.058,.058,.03),.003);c.score([(np.sin(a)*.074,.86+.074*np.cos(a),zf) for a in np.linspace(0,2*pi,20)],.014,.010)
    for g in(-1,1):   # strapwork and sprigs about the roundel
        scroll(c,(g*.085,1.02,zf-.02),(g,0,-.25),(0,1,0),.040,1.3,.011,start=[(g*.03,.955,zf),(g*.13,.96,zf-.045)]);scroll(c,(g*.10,.72,zf-.03),(g,0,-.3),(0,-1,0),.036,1.2,.011,start=[(g*.10,.80,zf-.03)]);leaf(c,[(g*.01,.98,zf-.005),(g*.05,1.06,zf-.005),(g*.10,1.09,zf-.03)],.022,2,.008,.01,(0,0,1));c.tube([(g*.165,.68,zf-.085),(g*.165,1.08,zf-.085)],.010,.003,2)
        # flutes of the upper pier
        for s in(.035,.095,.145):c.score([(g*s,1.14,zf-.02-s*s*2.5),(g*s,1.30,zf-.02-s*s*2.5)],.016,.008)
    # the mask that holds the lower moulding
    o=np.array([0,.60,zf-.01]);c.ell(o+[0,0,-.03],(.090,.110,.085),.01);c.ell(o+[0,.005,.062],(.021,.036,.030),.010);c.tube([o+(-.055,.040,.040),o+(0,.030,.062),o+(.055,.040,.040)],[.012,.016,.012],.006,4)
    for g in(-1,1):c.ell(o+[g*.037,.016,.045],(.017,.013,.014),.003);c.ell(o+[g*.050,-.022,.035],(.028,.026,.024),.010);c.tube([o+(g*.07,.06,.01),o+(g*.13,.08,-.02),o+(g*.17,.03,-.06),o+(g*.15,-.02,-.05)],[.022,.028,.020,.008],.006,5,gn=4);c.tube([o+(g*.02,.085,.03),o+(g*.06,.115,.0),o+(g*.11,.10,-.03)],[.02,.024,.012],.005,4,gn=4)
    c.tube([o+(-.035,-.050,.040),o+(0,-.040,.055),o+(.035,-.050,.040)],[.009,.013,.009],.004,4);c.cut('ell',o+[0,-.066,.050],(.026,.014,.022),.004);c.tube([o+(0,-.085,.02),o+(0,-.14,.02),o+(0,-.20,-.03)],[.045,.050,.012],.01,5,gn=5)
    # on each face: a framed cushion among scrolls (half of it here), then the swelling hem that runs into volutes, and the weedy underside
    for g in(-1,1):
        a=g*pi/8;N=np.array([np.sin(a),0,np.cos(a)]);X=np.array([np.cos(a),0,-np.sin(a)]);Q=lambda s,h,d=0.:N*(1.545+d)+X*s+np.array([0,h,0]);w=.44*-g   # s runs along the face; the pier is at g*.64, the middle at 0
        for s0,h0,s1,h1 in((-.47,.69,.47,.69),(-.47,1.08,.47,1.08),(-.47,.69,-.47,1.08),(.47,.69,.47,1.08)):c.tube([Q(s0,h0,.004),Q(s1,h1,.004)],.016,.002,1)
        for s0,h0,s1,h1 in((-.32,.775,.32,.775),(-.32,.995,.32,.995),(-.32,.775,-.32,.995),(.32,.775,.32,.995)):c.tube([Q(s0,h0,.016),Q(s1,h1,.016)],.017,.003,1)
        cells(c,lambda x,y,z:np.maximum((((np.abs(x*X[0]+z*X[2])/.300)**4+(np.abs(y-.885)/.100)**2.6+(np.maximum(x*N[0]+z*N[2]-1.545,0)/.058)**2)**.5-1)*.05,1.52-(x*N[0]+z*N[2])))
        for m in(-1,1):
            scroll(c,Q(m*.395,1.035,.008),X*m,(0,1,0),.034,1.2,.010,start=[Q(m*.16,1.04,.010),Q(m*.28,1.065,.012)]);scroll(c,Q(m*.395,.735,.008),X*m,(0,-1,0),.030,1.2,.010,start=[Q(m*.12,.735,.010),Q(m*.27,.715,.012)]);c.tube([Q(m*.395,.80,.010),Q(m*.425,.88,.014),Q(m*.395,.97,.010)],[.006,.012,.006],.003,4);leaf(c,[Q(m*.02,1.03,.005),Q(m*.08,1.045,.012),Q(m*.15,1.03,.008)],.018,2,.007,.01,N);c.ell(Q(0,1.035,.012),(.022,)*3,.004);c.ell(Q(0,.735,.012),(.020,)*3,.004)
        c.tube([Q(-.50,.545,.072),Q(-.30,.53,.078),Q(0,.525,.080),Q(.30,.53,.078),Q(.50,.545,.072)],[.034,.040,.042,.040,.034],.008,4)
        for m in(-1,1):
            scroll(c,Q(m*.13,.425,.030),X*-m,(0,-1,0),.062,1.5,.022,start=[Q(m*.50,.50,.055),Q(m*.34,.465,.060),Q(m*.17,.492,.055)]);leaf(c,[Q(m*.20,.40,.03),Q(m*.30,.33,.00),Q(m*.36,.22,-.07),Q(m*.33,.12,-.15)],.085,4,.013,.02,N+[0,-.6,0]);leaf(c,[Q(m*.06,.33,.0),Q(m*.10,.22,-.09),Q(m*.09,.10,-.20)],.060,4,.012,.02,N+[0,-.7,0]);c.tube([Q(m*.42,.40,.0),Q(m*.45,.28,-.07),Q(m*.38,.14,-.17),Q(m*.30,.03,-.26)],[.02,.03,.03,.02],.008,5,gn=5)
        scroll(c,Q(0,.27,-.045),X,(0,1,0),.040,1.3,.014)
    sector(c,22.5,.022);c.crisp(.7,.014,.004);a=np.radians(22.5)
    save('erosbowl',c.mesh(tris,keep=lambda p:(np.abs(p[:,0])*np.cos(a)-p[:,2]*np.sin(a)<.019)&(np.hypot(p[:,0],p[:,2])>.95)),out)
def shoal(cell=.0105,tris=5200):
    """a quarter of the shoal: y=0 at 22.35 above the sea. Shell basins with rolled lips below, then fish, gaping shells and a helmeted boy climbing out of the water"""
    c=Clay((-1.72,-.06,.55),(1.72,1.34,2.36),cell,.02);R=lambda a,r,h:np.array([np.sin(np.radians(a))*r,h,np.cos(np.radians(a))*r])
    lip=lambda a:1+.045*np.cos(8*a)+.018*np.cos(24*a+1)
    cells(c,turned([(-.06,1.42),(.03,1.50),(.12,1.66),(.22,1.83),(.30,1.93),(.36,1.94),(.41,1.90),(.46,1.76),(.54,1.56),(.68,1.38),(.85,1.22),(1.0,1.13),(1.15,1.06),(1.34,1.03)],lambda a,h:1+(lip(a)-1)*np.interp(h,[0,.2,.4,.6],[.2,1,1,.2])))
    for k in range(-5,6):   # rolled lips of the basins, doubled, with gouged shells beneath
        a0=22.5*k;A=np.linspace(a0-11.5,a0+11.5,9);rr=lambda a:1.99*(1+.045*np.cos(np.radians(8*a)))
        c.tube([R(a,rr(a)+.02,.37-.045*np.cos(np.radians((a-a0)*15.6))) for a in A],[.03,.040,.046,.050,.052,.050,.046,.040,.03],.008,3);c.tube([R(a,rr(a)-.07,.25-.035*np.cos(np.radians((a-a0)*15.6))) for a in A],[.02,.030,.034,.036,.037,.036,.034,.030,.02],.006,3)
        for j in range(7):a=a0-9+3*j;c.score([R(a,1.90,.21),R(a*.99+a0*.01,1.74,.10),R(a*.97+a0*.03,1.55,.01)],.030,.016)
        if k%2:c.tube([R(a0+11.2,2.02,.40),R(a0+11.2,2.10,.33),R(a0+11.2,2.09,.22),R(a0+11.2,1.95,.13)],[.05,.062,.055,.03],.012,5,gn=4);c.ell(R(a0+11.2,2.115,.30),(.05,.05,.05),.01)
    for q in(-90,0,90):
        # two great fish to a quarter: one dives out to the left, one noses out to the right
        fish(c,[R(q-27,1.93,.60),R(q-24,1.76,.66),R(q-15,1.56,.79),R(q-4,1.37,.97),R(q+5,1.24,1.10)],.155,(.0,.8,.6) if q==0 else R(q,.6,.8),1,.88,.30)
        fish(c,[R(q+40,2.02,.585),R(q+34,1.80,.70),R(q+26,1.58,.86),R(q+15,1.36,1.03),R(q+6,1.20,1.17)],.145,R(q+30,.6,.8),2,.88,.28)
        fish(c,[R(q-50,1.76,.74),R(q-46,1.55,.90),R(q-38,1.36,1.04),R(q-30,1.22,1.16)],.110,R(q-45,.6,.8),3,.9,.24)
        shell(c,R(q-12,1.70,.66),R(q-10,1,.45),R(q-60,.35,1),.30);shell(c,R(q+21,1.72,.62),R(q+24,1,.40),R(q+80,.5,.9),.27);shell(c,R(q-38,1.80,.60),R(q-36,1,.5),R(q-130,.5,.85),.22);shell(c,R(q+38,1.40,.93),R(q+38,1,.2),(0,1,0),.19)
        fish(c,[R(q+13,1.93,.50),R(q+4,1.86,.56),R(q-6,1.80,.52),R(q-14,1.84,.62),R(q-18,1.90,.74)],.095,R(q,.5,.9),4,.9,.18);fish(c,[R(q-20,1.66,.86),R(q-14,1.48,.98),R(q-8,1.30,1.10),R(q-4,1.2,1.2)],.10,R(q-15,.6,.8),5,.9,.2);fish(c,[R(q+47,1.62,.72),R(q+50,1.74,.58),R(q+58,1.84,.52),R(q+66,1.86,.56)],.085,R(q+55,.5,.9),6,.9,.17)
        # water: curling crests and weed between
        for a,r,h,t in((14,1.95,.46,1),(-20,1.95,.46,-1),(-45,1.98,.46,1),(40,1.96,.46,-1),(16,1.40,1.0,1),(-32,1.46,.95,-1),(30,1.60,.72,1),(-6,1.9,.48,1)):
            o=R(q+a,r,h);X=R(q+a+90*t,1,0);c.tube([o-X*.26+[0,-.04,0],o-X*.10+[0,-.005,0],o+X*.03+[0,.06,0],o+X*.11+[0,.14,0]]+[o+X*(.05+.075*np.cos(u))+[0,.145+.075*np.sin(u),0] for u in np.linspace(.3,4.6,7)]+[o+X*.05+[0,.10,0]],[.045,.05,.046,.036,.032,.030,.028,.026,.024,.022,.018,.012],.012,3,gn=4,gd=.25)
        for j in range(9):
            a=q-42+j*10.5;leaf(c,[R(a,1.30,.98),R(a+4*(-1)**j,1.22,1.12),R(a+2,1.26,1.25),R(a-3*(-1)**j,1.34,1.30)],.060,4,.012,.02,R(a,1,.2),.006)
    # the boy: helmet with a fish-tail crest, arms round the fish on either side
    S0=1.16;KH=1.13
    c.fur(lambda p:np.stack([p[:,2],.25*np.sin(p[:,0]*9)*np.ones(len(p)),-p[:,0]],1),lambda p:np.clip((p[:,1]-.45)*8,0,1)*np.clip((1.2-p[:,1])*5,0,1),.011,.03,9,3,2.2)
    for q in(0,):
        m=Man(c,{'root':(12,-58,0),'spine':(6,26,6),'neck':(0,16,-6),'head':(14,20,-8),'arm.L':(.75,-.15,.60),'fore.L':(.55,-.35,.70),'arm.R':(-.80,.05,.45),'fore.R':(-.50,-.55,.60),'thigh.L':(.3,-.5,-.8),'shin.L':(0,-.3,-1),'thigh.R':(-.3,-.5,-.8),'shin.R':(0,-.3,-1),'curl.L':(20,40,45,45,45),'curl.R':(20,40,45,45,45)},scale=S0,at=(0.02,-.33,1.16),sex='male',age='child',muscle='averagemuscle',more={'universal-male-child-averagemuscle-maxweight':.55,'universal-male-child-averagemuscle-averageweight':.45},sub=1)
        h=m.j['head'];H=m.G['head'];s=S0;c.F=np.minimum(c.F,m.body);top=h+H@np.array([0,.165*s,.02*s]);print('boy head',h.round(2))
        W=lambda x,y,z:top+H@(np.array([x,y,z])*KH);c.frame(W(0,-.008,-.012),H);c.ell((0,0,0),(.100*KH,.088*KH,.112*KH),.004);c.frame();c.tube([W(np.sin(a)*.104,-.032+.018*np.cos(a),-.010+np.cos(a)*.118) for a in np.linspace(0,2*pi,20)],[.013],.003,2)
        c.tube([W(0,.02,.105),W(0,.078,.075),W(0,.100,.0),W(0,.078,-.075),W(0,.01,-.13),W(0,-.06,-.17)],[.012,.022,.026,.026,.022,.010],.004,6,flat=.6,axis=H@[1,0,0],gn=6)
        for g in(-1,1):leaf(c,[W(g*.095,-.02,.03),W(g*.125,.02,-.01),W(g*.135,.075,-.06),W(g*.12,.11,-.10)],.032,3,.009,.01,H@[g,0,0])
    sector(c,45);c.crisp(.75,.016,.005);a=np.pi/4
    save('erosshoal',c.mesh(tris,focus=[(h+H@np.array([0,.10,.05]),.21,1.9)],keep=lambda p:(np.abs(p[:,0])*np.cos(a)-p[:,2]*np.sin(a)<.003)&(np.hypot(p[:,0],p[:,2])>.9)&(p[:,1]>-.055)&(p[:,1]<1.335)),out)
def trough(cell=.0095,tris=1100):
    """one corner of the eight-sided trough, y=0 on the top step (21.24 above the sea); the corner looks along +z"""
    c=Clay((-1.22,-.04,1.0),(1.22,1.33,3.08),cell,.02);ca=np.cos(pi/8);arc=lambda h0,r0,h1,r1,b,n=9:[(h0+(h1-h0)*t,r0+(r1-r0)*t+b*np.sin(pi*t)**.8) for t in np.linspace(0,1,n)]
    P=[(-.04,2.735),(.115,2.735),(.13,2.72),(.145,2.69)]+arc(.15,2.66,.345,2.62,-.055)+[(.35,2.64),(.37,2.645)]+arc(.375,2.62,.625,2.62,.115,13)+[(.63,2.60),(.645,2.60)]+arc(.65,2.58,.69,2.58,-.01,4)+arc(.695,2.59,.765,2.60,.045,7)+arc(.77,2.58,.83,2.60,-.03,5)+[(.832,2.64),(.845,2.668),(.875,2.682),(.90,2.672),(.91,2.62),(.912,2.45),(.915,2.44)]
    P+=[(.925,2.34),(.955,2.325),(.975,2.29),(1.10,1.84),(1.12,1.80),(1.14,1.79),(1.16,1.74),(1.27,1.35),(1.275,1.2)]
    cells(c,octo(P,22.5))
    R=lambda x,r,h:np.array([x,h,r]);z=lambda h:np.interp(h,[q[0] for q in P],[q[1] for q in P])/ca   # z of the corner at a height
    # cartouche: a knot of strapwork over the lip, two volutes on the small roll, a split tail running down the great roll
    for g in(-1,1):
        bk=lambda x:-abs(x)*np.tan(pi/8);V=lambda x,h,d=0.:R(g*x,z(h)+d+bk(x),h)
        X=np.array([g*np.cos(pi/8),0,-np.sin(pi/8)])
        scroll(c,V(.105,.70,.045),X,(0,1,0),.066,1.6,.021,start=[V(.02,.90,.055),V(.055,.86,.060),V(.13,.80,.055)],sg=-1)
        scroll(c,V(.125,.575,.055),X,(0,-1,0),.050,1.4,.017,start=[V(.03,.64,.06),V(.08,.635,.065)],sg=-1)
        c.tube([V(.035,.66,.05),V(.055,.56,.05),V(.045,.46,.05),V(.09,.40,.035),V(.19,.375,.02)],[.026,.030,.026,.020,.007],.006,6)
        leaf(c,[V(.06,.92,.03),V(.13,.935,.02),V(.21,.915,.03),V(.25,.87,.035)],.055,3,.011,.02,(g*.3,.6,.7));leaf(c,[V(.03,.93,.01),V(.07,.965,-.10),V(.15,.965,-.17)],.05,3,.011,.02,(0,1,.3))
        # low strap on the plinth under it
        c.tube([V(.0,.085,.006),V(.14,.10,.010),V(.27,.085,.010),V(.40,.10,.006),V(.47,.09,.0)],[.022,.016,.022,.015,.006],.006,5)
        N=np.array([g*np.sin(pi/8),0,np.cos(pi/8)]);T=np.array([g*np.cos(pi/8),0,-np.sin(pi/8)]);F=lambda s,h,d=0.:N*(np.interp(h,[q[0] for q in P],[q[1] for q in P])+d)+T*(s)+np.array([0,h,0])
        # sunk panel in the sloping back
        for (s0,h0),(s1,h1) in(((-.62,1.005),(.62,1.005)),((-.46,1.085),(.46,1.085)),((-.62,1.005),(-.46,1.085)),((.62,1.005),(.46,1.085))):c.tube([F(s0,h0,-.002),F(s1,h1,-.002)],.011,.002,1)
    c.ell(R(0,z(.78)+.03,.775),(.046,.060,.040),.010);c.ell(R(0,z(.78)+.062,.785),(.022,.030,.020),.004);c.tube([R(0,z(.9)+.005,.93),R(0,z(.88)+.05,.88),R(0,z(.8)+.05,.83)],[.045,.050,.03],.01,5,gn=5)
    c.tube([R(0,z(.62)+.03,.63),R(0,z(.5)+.045,.52),R(0,z(.4)+.03,.40),R(0,z(.34)+.01,.33)],[.030,.040,.030,.008],.01,6,gn=5)
    sector(c,22.5,.022);c.crisp(.5,.012,.003);a=np.radians(22.5)
    save('erostrough',c.mesh(tris,focus=[(R(0,z(.7),.68),.30,2.6)],keep=lambda p:(np.abs(p[:,0])*np.cos(a)-p[:,2]*np.sin(a)<.019)&(np.hypot(p[:,0],p[:,2])>1.3)&(p[:,1]>-.032)),out)
def ped(cell=.0085,tris=900):
    """the waisted eight-sided pedestal between the bowl and the vase: y=0 at 24.88"""
    c=Clay((-.76,-.07,-.76),(.76,1.30,.76),cell,.02);f=np.cos(pi/8)
    P=[(-.03,.70),(.16,.70),(.18,.68),(.20,.645),(.225,.64),(.24,.66),(.29,.66),(.31,.63),(.37,.56),(.44,.51),(.52,.478),(.62,.462),(.74,.462),(.82,.475),(.88,.50),(.90,.535),(.93,.55),(.95,.60),(.98,.612),(1.05,.612),(1.065,.59),(1.075,.53),(1.10,.50),(1.15,.485),(1.20,.46),(1.225,.45),(1.24,.44)]
    def body(x,y,z):   # eight slightly hollowed sides
        b=np.arctan2(x,z);b=(b+pi/8)%(pi/4)-pi/8;r=np.interp(y,[q[0] for q in P],[q[1]*f for q in P])*(1-.022*(1-(b/(pi/8))**2))/np.cos(b);return np.maximum((np.hypot(x,z)-r)*.7,np.maximum(P[0][0]-y,y-P[-1][0]))+.0004*np.sin(x*61+y*37)*np.sin(z*53+y*29)
    cells(c,body)
    for k in range(8):
        a=k*pi/4+pi/8;V=lambda r,h:np.array([np.sin(a)*r,h,np.cos(a)*r]);rr=lambda h:np.interp(h,[q[0] for q in P],[q[1] for q in P])
        c.tube([V(rr(h)-.008,h) for h in(.30,.36,.44,.54,.66,.78,.87)],[.034,.028,.024,.022,.022,.024,.03],.006,4)
        b=k*pi/4;U=lambda s,h,d=0.:np.array([np.sin(b),0,np.cos(b)])*(rr(h)*f+d)+np.array([np.cos(b),0,-np.sin(b)])*s+np.array([0,h,0])
        for s0,h0,s1,h1 in((-.115,.42,.115,.42),(-.105,.85,.105,.85),(-.115,.42,-.105,.85),(.115,.42,.105,.85)):c.tube([U(s0+(s1-s0)*t,h0+(h1-h0)*t,.0) for t in(0,.33,.66,1)],.009,.002,3)
        c.ell(U(0,.63,.002),(.05,.11,.05),.004)
    c.crisp(.6,.012,.003);save('erosped',c.mesh(tris),out)
if __name__=='__main__':
    for n in sys.argv[1].split(','):globals()[n](*[float(x) if '.' in x else int(x) for x in sys.argv[2:]])
