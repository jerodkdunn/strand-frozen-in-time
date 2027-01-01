"""The seven airmen of the Bomber Command Memorial (after Philip Jackson's bronze), modelled to the photographs: flying clothing over a posed body.
Man-sized (feet at y 0, facing +z); the memorial shows them at one and a half. python airmen.py <outdir> name..."""
from gunners import *
def fur(c,P,r,n=60,seed=1,b=.012):
    """a rope of sheepskin: curls crowded round a line"""
    g=np.random.default_rng(seed);Q=spline(np.asarray(P,float),8);c.tube(Q[::3],r,.006,2);L=len(Q)
    for i in range(n):
        q=Q[min(L-1,int(g.random()*L))];u=g.normal(size=3);u/=np.linalg.norm(u);c.ell(q+u*r*.95,(b*g.uniform(.7,1.2),b*g.uniform(.5,.9),b*g.uniform(.7,1.2)),.0025,(g.uniform(0,180),g.uniform(-40,40),0))
def web(c,P,w=.021,t=.0045,sub=False,free=0):
    """flat webbing laid on whatever is beneath; the last 'free' points hang clear"""
    P=np.asarray(P,float);n=len(P)-free;Q=P.copy();Q[:n]=c.skin(P[:n]) if n else Q[:n];S=spline(Q,8);k=8*max(0,n-1)
    if n>1:S[:k]=c.skin(S[:k])
    N=c.grad(c.F,S,c.c*2);N=gaussian_filter(N,(3,0),mode='nearest');N/=np.linalg.norm(N,axis=1,keepdims=True)+1e-9;S=S+N*t*.6;T=np.gradient(S,axis=0);T/=np.linalg.norm(T,axis=1,keepdims=True)+1e-9;B=np.cross(T,N);B/=np.linalg.norm(B,axis=1,keepdims=True)+1e-9
    G=np.stack([S+B*w*u for u in np.linspace(-1,1,5)],1);c.sheet(G,t*1.5,.001);return S,N,B
def buckle(c,o,n,b,w=.026,h=.016):
    n=n/np.linalg.norm(n);b=b/np.linalg.norm(b);t=np.cross(n,b);P=[o+n*.008+b*w*x+t*h*y for x,y in((-1,-1),(1,-1),(1,1),(-1,1),(-1,-1))]
    for i in range(4):c.tube([P[i],P[i+1]],.0045,.001,1)
    c.tube([o+n*.008-b*w,o+n*.008+b*w],.0035,.001,1)
def hose(c,P,r=.0165):
    Q=spline(np.asarray(P,float),14);d=np.r_[0,np.cumsum(np.linalg.norm(np.diff(Q,axis=0),axis=1))];n=int(d[-1]/.0095);t=np.linspace(0,d[-1],n);S=np.stack([np.interp(t,d,Q[:,i]) for i in range(3)],1);c.tube(S,r*.84,.002,1);T=np.gradient(S,axis=0)
    for i in range(0,n):ring(c,S[i],T[i]/np.linalg.norm(T[i]),r*.90,.0036,.001)
def mask(c,o,G,s=1.):
    """rubber and hide oxygen mask with its microphone; G = its own axes, z out of the cup"""
    p=lambda x,y,z:o+G@V(x,y,z)*s;c.tube([p(0,.045,-.03),p(0,.01,.0),p(0,-.03,-.01),p(0,-.055,-.035)],[.026,.046,.044,.028],.008,4,flat=1.);c.tube([p(0,-.004,.030),p(0,-.004,.060)],.027,.003,2);c.tube([p(0,-.004,.058),p(0,-.004,.066)],.021,.001,2);c.tube([p(0,-.030,.02),p(0,-.060,.03)],.018,.004,2)
    for g in(-1,1):c.tube([p(g*.03,.01,-.01),p(g*.055,.02,-.04)],.010,.003,2);c.ell(p(g*.042,.012,-.012),(.008,)*3,.001)
def flyhelmet(c,m,goggles=False,seed=1):
    H=lambda *p:m.at('head',p);G=m.G['head'];s=m.s;F0=c.F.copy()
    c.F=np.full_like(F0,1e3);c.ell(H(0,1.672,.050),(.090*s,.098*s,.112*s),0,sub=False) if 0 else None
    # leather: skull, nape and cheeks, open round the face
    P=m.body-.011;I=m.I;face=((I[...,0]/.058)**2+((I[...,1]-1.600)/.092)**2<1)&(I[...,2]>.062);low=I[...,1]<1.525;W=np.where((np.isin(m.L,[1,2]))&~low,P,1e3);d=np.maximum(np.maximum(W,1.530-I[...,1]),np.where(I[...,2]>.055,(1-np.sqrt((I[...,0]/.060)**2+((I[...,1]-1.602)/.094)**2))*.06,-1.)).astype(np.float32);c.F=np.minimum(F0,d)
    A=np.linspace(0,6.283,33);c.tube(c.skin([H(.061*math.sin(a),1.602+.095*math.cos(a),.128-.055*abs(math.sin(a))**1.6-(.02 if math.cos(a)>.6 else 0)) for a in A]),.0055,.002,2)
    for x in(-.030,.030):c.tube(c.skin([H(x*(1+.4*math.sin(t)),1.665+.10*math.sin(t),.055-.11*math.cos(t)) for t in np.linspace(.3,2.6,12)]),.0032,.002,3)
    for g in(-1,1):
        o=H(g*.082,1.625,.048);n=G@V(g,0,.05);yw=math.degrees(math.atan2(G[0,2],G[2,2]));c.ell(o,(.017*s,.036*s,.036*s),.004,(yw,0,0));c.ell(o+n*.014,(.010*s,.026*s,.026*s),.002,(yw,0,0));ring(c,o+n*.012,n,.029*s,.0035,.001);c.tube(c.skin([H(g*.068,1.585,.075),H(g*.056,1.552,.090),H(g*.045,1.522,.075)]),.007,.002,3,flat=.5)
    if goggles:
        for g in(-1,1):
            o=H(g*.034,1.722,.118);n=G@rot(g*20,28,0)@V(0,0,1);c.tube([o-n*.02,o+n*.010],.030*s,.006,2);ring(c,o+n*.012,n,.029*s,.0055,.001);c.cut('ell',o+n*.018,(.022*s,)*3,.002)
        c.tube(c.skin([H(math.sin(a)*.09,1.715-.018*(1-math.cos(a)),.045+.10*math.cos(a)) for a in np.linspace(.6,5.68,19)]),.011,.002,2,flat=.4,axis=tuple(G@V(0,0,1)))
def flyboots(c,m,seed=0):
    s=m.s
    for q in'LR':
        a=m.j['foot.'+q];k=m.j['lowerleg01.'+q];d=k-a;t=(m.j['toe1-1.'+q]*.6+m.j['toe5-1.'+q]*.4)-a;t=V(t[0],0,t[2]);t/=np.linalg.norm(t);x=np.cross(V(0,1,0),t);y=a[1]-.072*s;p=lambda u,h,w=0:V(a[0],y+h*s,a[2])+(t*u+x*w)*s
        toeless(c,m,q,y,s)
        c.tube([p(-.040,.05),p(.03,.062),p(.09,.050),p(.150,.041),p(.196,.034)],[.045,.052,.053,.050,.033],.012,5);c.tube([p(-.050,.008),p(.02,.008),p(.09,.008),p(.155,.010),p(.200,.012)],[.045,.047,.056,.054,.034],.001,5,flat=.24,axis=(0,1,0))
        n=d/np.linalg.norm(d);c.tube([a+V(0,-.02,0),a+d*.10,a+d*.35,a+d*.62,a+d*.80],[.062,.066,.078,.088,.090],.012,5);e=a+d*.80;ring(c,e,n,.092,.009,.003);c.cut('tube',[e+n*.01,e-n*.03],.070,.004,2) if 0 else None
        ring(c,a+d*.09,n,.069,.0075,.002);b=a+d*.09+t*.070;box(c,b,(.014,.012,.006),r=.003);z=a+x*(.0);c.wire([a+d*f+t*(.070+.022*f/.8) for f in np.linspace(.14,.78,8)],.0045,3,4,flat=1.8);c.folds([(a+d*f+t*.05,.075,(1,(.4 if i%2 else -.5),.1),.006) for i,f in enumerate((.16,.26))]+[(a+d*.2-t*.05,.07,(1,.3,0),.007)],.016)
CREW={
 'air_shade':dict(arm=dict(L=((.80,.16,.50),(-.62,.78,.10),(-.85,.25,.42,-70)),R=((-.24,-.96,.10),(-.04,-.96,.26),(0,-1,.2,10))),head=(-6,7,3),stand=((.16,-1,.06),(.10,-1,-.05),(-.24,-1,.02),(-.06,-1,-.06)),bare=1,face=1),
 'air_mask':dict(arm=dict(R=((-.62,-.78,-.12),(.58,-.62,.52),(.6,-.5,.5,0)),L=((.42,-.90,.10),(-.60,.18,.76),(-.7,.1,.6,-60))),head=(-10,16,-4),stand=((.20,-1,.10),(.10,-1,-.05),(-.16,-1,.0),(-.08,-1,-.05)),helmet=1,face=2),
 'air_fur':dict(arm=dict(L=((.26,-.96,.06),(.10,-.93,.34),(0,-1,.3,20)),R=((-.24,-.96,.06),(.02,-.95,.30),(0,-1,.2,0))),head=(-16,-20,-3),stand=((.17,-1,.08),(.08,-1,-.06),(-.15,-1,.0),(-.06,-1,-.04)),bare=2,face=3),
 'air_folded':dict(arm=dict(R=((-.44,-.84,.30),(.84,.30,.44),(.9,.2,.3,40)),L=((.24,-.96,.04),(.04,-.97,.22),(0,-1,.2,0))),head=(22,2,-3),stand=((.17,-1,.05),(.10,-1,-.05),(-.18,-1,.02),(-.08,-1,-.05)),helmet=1,face=4),
 'air_cap':dict(arm=dict(R=((-.36,-.82,.42),(.86,.06,.50),(.9,.0,.3,60)),L=((.36,-.74,.54),(-.66,.70,.30),(-.7,.6,.2,-40))),head=(-4,-2,0),stand=((.17,-1,.03),(.10,-1,-.05),(-.16,-1,.03),(-.08,-1,-.05)),cap=1,face=5),
 'air_bag':dict(arm=dict(R=((-.30,-.92,.20),(.66,.16,.70),(.8,.1,.4,30)),L=((.26,-.96,.02),(.10,-.98,.16),(0,-1,.1,0))),head=(6,-10,2),stand=((.18,-1,.03),(.10,-1,-.05),(-.18,-1,.04),(-.08,-1,-.05)),helmet=2,face=6),
 'air_back':dict(arm=dict(L=((.62,-.78,-.10),(-.56,-.62,.54),(-.6,-.5,.5,0)),R=((-.24,-.96,.02),(.02,-.96,.24),(0,-1,.2,0))),head=(8,-4,0),stand=((.18,-1,.04),(.10,-1,-.05),(-.17,-1,.02),(-.08,-1,-.05)),bare=3,face=7)}
def suit(c,m,seed=0):
    """flying-suit legs: easy over the thigh, breaking in loops where they are stuffed into the boots"""
    g=np.random.default_rng(seed+40);B=m.pad({8:.046,4:.026,9:.012},.03);k=np.isin(m.L,[8,4]);W=gaussian_filter(np.where(k,B,np.maximum(B,.004)).astype(np.float32).clip(-.06,.06),.020/c.c);c.F=np.minimum(c.F,np.where(m.I[...,1]<1.10,W,1e3)).astype(np.float32)
    for q,s in(('L',1),('R',-1)):
        h=m.j['upperleg01.'+q];n=m.j['lowerleg01.'+q];a=m.j['foot.'+q];u=(a-n);L=np.linalg.norm(u);d=u/L;F=V(s*.3,0,.95);c.tube([h*.72+n*.28+V(s*.012,0,.0),h*.35+n*.65,n+V(0,.02,.006),n+u*.12],[.108,.104,.099,.092],.05,4)
        x=np.cross(d,F);x/=np.linalg.norm(x);z=np.cross(x,d);p0,p1,p2=g.uniform(0,6.28,3)
        def crush(X,Y,Z,n=n,d=d,x=x,z=z,L=L,s=s,p0=p0,p1=p1,p2=p2):
            qx,qy,qz=X-n[0],Y-n[1],Z-n[2];t=(qx*d[0]+qy*d[1]+qz*d[2])/L;a=np.arctan2(qx*x[0]+qy*x[1]+qz*x[2],qx*z[0]+qy*z[1]+qz*z[2]);r=np.sqrt(np.maximum(0,qx**2+qy**2+qz**2-(t*L)**2))
            w=t*6.6+.95*np.sin(a+p0)+.50*np.sin(2*a+p1+3*t)+.24*np.sin(3*a+11*t+p2);v=np.abs(np.sin(np.pi*w))**.8;e=np.clip((t+.30)/.22,0,1)*np.clip((.36-t)/.05,0,1)*(r<.17)*(.12+.88*np.sin(a+p1+7*t)**2);return -.0165*(v-.5)*e
        c.bump(crush)
        if s>0:o=(h+m.j['upperleg01.R'])/2;c.ell(o+V(0,-.085,.015),(.125,.085,.105),.05)      # slack at the fork
        c.folds([(h+(n-h)*.22+V(s*.03,0,.08),.13,(s*.55,-1,.1),.008),(h+(n-h)*.30+V(-s*.05,0,.05),.13,(-s*.35,-1,.1),.008),(h+(n-h)*.5+V(0,0,-.08),.13,(s*.5,-1,.0),.008)],.024)
def crew(k):
    o=CREW[k];sd=o['face'];up=o.get('cap') or 0;hi=1.97 if k=='air_shade' else 1.88;c=Clay((-.56,-.02,-.30),(.56,hi,.46),.0058,.03);st=o['stand'];sx=lambda v,f:(v[0]*f,v[1],v[2]*1.3);P={'thigh.L':sx(st[0],.38),'shin.L':sx(st[1],.22),'thigh.R':sx(st[2],.38),'shin.R':sx(st[3],.22),'foot.L':(.42,-.28,1),'foot.R':(-.42,-.28,1),'spine':(0,1,0),'neck':(o['head'][0]*.3,o['head'][1]*.3,0),'head':tuple(np.array(o['head'])*(.7,.7,1))}
    for q in'LR':P['arm.'+q],P['fore.'+q],P['hand.'+q]=o['arm'][q];P['curl.'+q]=(20,30,35,40,45)
    if k=='air_shade':P['curl.L']=(8,6,6,8,10);P['curl.R']=(40,60,65,65,65)
    if k in('air_mask','air_cap'):P['curl.L']=(45,75,80,80,80)
    if k in('air_fur','air_bag'):P['curl.L']=(45,75,80,80,80)
    m=Man(c,P,sex='male',age='young',muscle='averagemuscle',more={'measure-shoulder-dist-decr':.40});J=m.j;T=lambda x,y,z:m.trunk([[x,y,z]])[0]
    dressed(m,coat=.024,sleeve=.034,breech=.034,boot=.014,shoe=.006,gap=None);heavy(c,m,.034,.020);suit(c,m,sd);flyboots(c,m,sd)
    # leather and fleece jacket bloused over its waistband
    hull(c,m,hem=1.000,belt=1.065,ease=.026,flare=.004,nf=9,amp=.005,op=(.05,.015,.02),t=.018,seed=sd,pinch=.010)
    c.folds(sleeve_folds(m,'L',.011)+sleeve_folds(m,'R',.011)+[(T(g*.14,1.14,.10),.09,(g,-.7,.2),.006) for g in(-1,1)]+[(T(g*.10,1.16,-.12),.10,(g,-.6,.2),.006) for g in(-1,1)],.021)
    for q,g in(('L',1),('R',-1)):      # seams and fleece cuffs
        a=J['upperarm01.'+q];e=J['lowerarm01.'+q];w=J['wrist.'+q];d=(w-e)/np.linalg.norm(w-e);x=np.cross(d,V(0,0,1));x/=np.linalg.norm(x)+1e-9;y=np.cross(x,d);f=w-d*.022;fur(c,[f+(x*math.cos(b)+y*math.sin(b))*.043 for b in np.linspace(0,6.283,13)],.011,46,sd+g,.008);c.wire(c.skin([a*(1-u)+e*u+V(g*.07,.03,.0) for u in np.linspace(.15,.95,7)]),.0035,3,4,flat=1.6)
    R0=[T(.190*math.sin(b),1.010,.016+.155*math.cos(b)) for b in np.linspace(0,6.283,25)];fur(c,c.skin(R0),.009,130,sd+9,.008) if k in('air_shade','air_back','air_fur') else c.tube(c.skin(R0),.007,.004,2,flat=.7)
    # waist belt, map pockets, life-waistcoat, parachute harness and its round release box
    web(c,[T(.19*math.sin(b),1.065,.018+.155*math.cos(b)) for b in np.linspace(.02,6.26,23)],.022,.006);S,N,B=web(c,[T(-.035,1.065,.18),T(.035,1.065,.18)],.022,.004);buckle(c,S[len(S)//2],N[len(N)//2],T(1,1,0)-T(0,1,0),.030,.026)
    for q,g in(('L',1),('R',-1)):
        h=J['upperleg01.'+q];kn=J['lowerleg01.'+q];u=kn-h;Fz=V(g*.35,0,.94);p=c.skin([h+u*.52+Fz*.10])[0];n=c.grad(c.F,p,.02);yaw=math.degrees(math.atan2(n[0],n[2]));box(c,p-n*.004,(.060,.075,.014),yaw,0,0,.010,.004);box(c,p+V(0,.055,0)+n*.008,(.063,.026,.012),yaw,0,0,.008,.002);c.ell(p+V(0,.040,0)+n*.022,(.008,.008,.005),.001)
        web(c,[h+V(g*.05,-.03,.13),h+V(g*.11,.02,.09),h+V(g*.13,.03,0),h+V(g*.10,.0,-.09)],.020,.006)
        S,N,B=web(c,[T(g*.105,1.46,-.04),T(g*.105,1.475,.02),T(g*.105,1.42,.11),T(g*.095,1.32,.17),T(g*.075,1.22,.18),T(g*.02,1.10,.19)],.021,.006);i=int(len(S)*.55);buckle(c,S[i],N[i],B[i],.028,.018);i=int(len(S)*.72);c.tube([S[i]+N[i]*.006,S[i]+N[i]*.018],.016,.002,2)
        web(c,[T(g*.105,1.46,-.04),T(g*.07,1.30,-.13),T(g*.03,1.15,-.14)],.021,.006)
        if k!='air_cap':     # collar flap of the life-waistcoat over the shoulders
            c.sheet(np.array([[c.skin([T(g*(.075+.075*v),1.475-.02*v-.24*max(0,u-.35)*(1-.2*v),-.05+.19*min(1,u*1.6))])[0]+V(0,.012,.012) for v in np.linspace(0,1,7)] for u in np.linspace(0,1,14)]),.012,.004)
    p=c.skin([T(.01,1.115,.22)])[0];n=c.grad(c.F,p,.02);n/=np.linalg.norm(n);c.tube([p-n*.006,p+n*.022],.036,.002,2);c.tube([p+n*.020,p+n*.030],.022,.001,2);c.cut('tube',[p+n*.034+V(-.018,0,0),p+n*.034+V(.018,0,0)],.0035,.001,1)
    for g in(-1,1):web(c,[p+V(g*.025,0,.0),T(g*.12,1.10,.14),T(g*.19,1.09,.03)],.018,.006)
    # throat: fleece collar turned up, or scarf and lapels
    e=.016 if k in('air_fur','air_shade','air_back') else 0;fur(c,[m.at('neck01',(math.sin(a)*(.082+e),1.478+e*1.6-.030*math.cos(a)*(math.cos(a)>0)+.018*(math.cos(a)<0),.010+math.cos(a)*(.080+e))) for a in np.linspace(.35,5.93,21)],.023+e*.6,230,sd+3,.011)
    if e:fur(c,[T(math.sin(a)*(.098+.012*abs(math.sin(a))),1.492-.012*abs(math.sin(a))-.085*max(0,math.cos(a))**2,-.012+.135*math.cos(a) if math.cos(a)>0 else -.012+.085*math.cos(a)) for a in np.linspace(.42,5.86,23)],.034,340,sd+5,.012)
    c.tube([m.at('neck01',(math.sin(a)*.062,1.488,.018+math.cos(a)*.064)) for a in np.linspace(0,6.283,17)],.020,.006,2)
    # hanging tapes
    for x,L_ in((.055,.30),(-.075,.24)) if k in('air_mask','air_folded','air_bag') else ((-.03,.13),(.05,.17)):
        q=c.skin([T(x,1.02,.20)])[0];S,N,B=web(c,[q+V(0,.02,.004),q+V(.004,-.10,.02),q+V(.010*np.sign(x),-L_*.7,.028),q+V(.004,-L_,.030)],.018,.005,free=3);buckle(c,S[-1]+V(0,-.01,0),V(0,0,1),V(1,0,0),.020,.013)
    c.crisp(1.1,.013,.005);hands(c,m,(1,2,7));H=lambda *p:m.at('head',p);G=m.G['head']
    if o.get('helmet'):
        flyhelmet(c,m,o['helmet']==2);gaunt(c,m)
        if k!='air_bag':g=1;mo=H(g*.088,1.560,.110);mask(c,mo,G@rot(g*50,-10,0));hose(c,[mo+G@V(.03,-.06,.03),T(.115,1.40,.16),T(.10,1.30,.215),T(.07,1.22,.225)])
        else:hose(c,[T(.13,1.45,.09),T(.125,1.36,.18),T(.11,1.25,.21)])
    elif o.get('cap'):
        gaunt(c,m);shell_head(m,1.,5,110,front=False);n=49;A=np.linspace(0,6.283,n)
        c.tube([H(.082*math.sin(a),1.692+.010*math.cos(a),.045+.104*math.cos(a)) for a in A],.022,.004,1,flat=.55,axis=(0,.3,1) if 0 else (1,0,0)) if 0 else None
        prof=[(.080,1.675,.100),(.084,1.690,.104),(.084,1.722,.106),(.100,1.735,.122),(.122,1.752,.140),(.118,1.770,.136),(.07,1.782,.085),(0,1.784,0)];c.sheet(np.array([[H(x*math.sin(a),y+.016*math.cos(a)*(x/.1),.045+z*math.cos(a)) for x,y,z in prof] for a in A]),.010,.004);c.ell(H(0,1.735,.045),(.095,.040,.112),.01)
        pk=np.array([[H((.082+.016*v)*math.sin(a),1.688-.030*v-.012*v*abs(math.sin(a)),.045+(.106+.048*v)*math.cos(a)) for v in np.linspace(0,1,6)] for a in np.linspace(-1.05,1.05,19)]);c.sheet(pk,.007,.003);q=H(0,1.722,.158);c.ell(q,(.016,.016,.008),.002);[c.tube([q,q+G@V(g*.03,.004,-.004)],[.009,.003],.002,2) for g in(-1,1)]
    else:
        gaunt(c,m);shell_head(m,1.,sd+3,170,front=True,line=.70 if k!='air_back' else .74)
        if k=='air_shade':mo=T(.135,1.47,.13);mask(c,mo+V(0,.02,.01),rot(25,35,0)@np.eye(3));hose(c,[mo+V(0,-.03,.05),T(.07,1.335,.235),T(-.03,1.33,.235),T(-.10,1.42,.165),T(-.115,1.475,.09)]);w=J['wrist.R'];c.wire([mo+V(.01,-.05,.03),T(.06,1.22,.24),T(.0,1.04,.225),w+V(.08,-.06,.10),w+V(.03,-.08,.03)],.0045,8,5)
    # what they carry
    if k=='air_shade':
        w=J['wrist.R'];o_=w+V(.012,-.13,.045)
        for g in(-1,1):p_=o_+V(.010,g*.004-.02,g*.036);c.tube([p_-V(.018,0,0),p_+V(.014,0,0)],.033,.004,2);c.cut('ell',p_+V(.026,0,0),(.022,.026,.026),.002)
        c.tube([o_+V(0,.0,-.06),o_+V(.0,.06,-.05),o_+V(0,.07,.02),o_+V(0,.0,.07)],.011,.003,5,flat=.4,axis=(1,0,0))
    if k=='air_fur':
        w=J['wrist.L'];o_=w+V(.02,-.17,.06);c.ell(o_,(.070,.095,.085),.02,(20,0,10));c.cut('ell',o_+V(-.01,.09,.0),(.045,.05,.06),.01);mask(c,o_+V(.045,-.02,.06),rot(50,-20,0)@np.eye(3),.9);hose(c,[o_+V(.05,-.07,.09),o_+V(.03,-.15,.07),o_+V(.0,-.20,.03)],.014);web(c,[o_+V(-.03,.05,.06),o_+V(-.05,-.06,.07),o_+V(-.05,-.20,.05)],.012,.004,free=3);c.tube([w+V(0,-.06,.02),o_+V(0,.07,0)],[.03,.04],.012,2)
        c.folds([(o_,.09,(.6,-1,.2),.014)],.016)
    if k in('air_bag',):
        w=J['wrist.L'];o_=w+V(.025,-.33,.03);box(c,o_,(.055,.155,.115),12,0,4,.05,.006);[c.tube([o_+V(g*.012,.13,-.07),o_+V(g*.02,.215,-.03),o_+V(g*.02,.215,.05),o_+V(g*.012,.13,.08)],.009,.002,5) for g in(-1,1)];c.tube([o_+rot(12,0,4)@V(.057,.15*math.sin(b),.11*math.cos(b)) for b in np.linspace(0,6.283,25)],.006,.002,1);c.folds([(o_+V(.05,0,0),.13,(.2,-1,.4),.012)],.02)
    if k in('air_folded','air_mask'):S,N,B=web(c,[T(-.12,1.44,-.06),T(-.19,1.33,-.10),T(-.235,1.16,-.09),T(-.24,.96,-.08)] if k=='air_folded' else [T(.12,1.44,-.06),T(.20,1.33,-.10),T(.235,1.16,-.09),T(.24,.96,-.08)],.020,.006,free=3);buckle(c,S[-1],V(0,0,1),V(1,0,0),.022,.015)
    hc=m.at('head',(0,1.62,.09));return c.mesh(17500,.14,focus=[(tuple(hc),.16,1.7)])
if __name__=='__main__':
    for k in sys.argv[2:]:save(k,crew(k),sys.argv[1],.016)
