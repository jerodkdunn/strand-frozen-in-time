"""In the Beginning (Mike Chapman, 1999): a newborn carved on the punched top of a block of Portland stone.
Block, cameras and the child's pose were solved from five photographs (fit/begin.py, fit/childpts.py); the child is finished through those cameras.
Frame: x east, y up from the paving, z south, middle of the block.   beginning.py child cell [tris] | block cell [tris]"""
from headkit import *
from dress import *
from persight import PS
import cv2,time,pickle
from scipy.interpolate import RBFInterpolator
from scipy.spatial.transform import Rotation as Ro
ROOT=os.path.normpath(os.path.dirname(os.path.abspath(__file__))+'/../..');SV=json.load(open(ROOT+'/tools/fit/begin.json'));K=SV['block'];A2,B2=K['a']/2,K['b']/2
px=lambda k,P:np.array(P,float)/SV['CR'][k][0]+[SV['CR'][k][1],SV['CR'][k][2]]
# ---- the top of the stone: rims read from the photographs, a hollow under the child, the gully running out over the east face
def top():
    P=[];a=lambda x,z,y:P.append((x,z,y));E=[(B2,K['hSE']),(.34,1.285),(K['dipz']+.06,K['diph']+.012),(K['dipz']-.02,K['diph']),(.02,1.262),(-.15,1.33),(-.30,1.395),(-B2,K['hNE'])]
    for z,y in E:a(A2,z,y)
    for t in np.linspace(.12,1,6):a(A2-t*2*A2,B2,K['hSE']+(K['hSW']-K['hSE'])*t+.012*math.sin(t*9))
    for z,y in((.25,1.480),(.08,1.498),(-.10,1.522),(-.26,1.535),(-B2,1.47)):a(-A2-.10,z,y)
    for x,y in((-.45,1.415),(-.30,1.385),(-.12,1.365),(.06,1.37),(.25,1.385),(.40,1.41)):a(x,-B2,y)
    J=json.load(open(ROOT+'/tools/fit/childpts.json'));v={k:PS(None,SV['C'][k],SV['SZ'][k]) for k in('333','334')}
    for (u,w),z in(((620,585),-.250),((560,600),-.245),((800,600),-.335),((900,540),-.318),((1004,474),-.292),((1055,463),-.300),((1102,452),-.304),((1160,428),-.296),((1205,408),-.272),((440,645),-.290),((320,635),-.245),((700,560),-.262)):q=v['333'].on([(u,w)],z)[0];a(q[0],q[2],q[1]+(.011 if u>1050 else 0))
    for k,d in(('elR',.016),('fiR',.014),('knR',.032),('anR',.016),('toR',.013),('shR',.020)):a(J[k][0],J[k][2]+.012,J[k][1]-d)
    a(-.56,-.14,1.455);a(-.60,-.22,1.470);a(-.50,-.13,1.440);a(-.48,-.30,1.440);a(-.57,-.32,1.470);a(.10,-.18,1.335);a(.10,.10,1.325);a(-.10,.15,1.400);a(-.3,.2,1.465);a(.3,-.05,1.290)
    P=np.array(P);return RBFInterpolator(P[:,:2],P[:,2],kernel='thin_plate_spline',smoothing=1e-5)
TOP=top()
def topgrid(X,Z):x,z=np.meshgrid(np.linspace(X[0],X[-1],90),np.linspace(Z[0],Z[-1],90),indexing='ij');g=TOP(np.column_stack([x.ravel(),z.ravel()])).reshape(90,90);i=(X-X[0])/(X[-1]-X[0])*89;k=(Z-Z[0])/(Z[-1]-Z[0])*89;return map_coordinates(g,np.meshgrid(i,k,indexing='ij'),order=1)
def punched(shape,c,seed,amp=1.):
    """marks of the punch: every blow leaves a small hollow, and the hollows meet in sharp crests"""
    from scipy.spatial import cKDTree
    g=np.random.default_rng(seed);n=lambda s:(lambda q:q/q.std())(gaussian_filter(g.standard_normal(shape).astype(np.float32),s/c));X,Z=np.meshgrid(np.arange(shape[0])*c,np.arange(shape[1])*c,indexing='ij');wx=X+.006*n(.02);wz=Z+.006*n(.02);H=np.zeros(shape)
    for d,k,t,st in((.0150,52.,.0034,1.22),(.0080,95.,.0021,1.15)):
        m=int(shape[0]*shape[1]*c*c/(d*d*.8*st));P=np.column_stack([g.uniform(0,shape[0]*c,m)/st,g.uniform(0,shape[1]*c,m)]);h=g.normal(0,t,m);D,I=cKDTree(P).query(np.column_stack([wx.ravel()/st,wz.ravel()]),k=6,workers=3);H+=np.minimum((h[I]+k*D*D).min(1),.0085).reshape(shape)
    return amp*(H-H.mean()+.0035*n(.045)+.0008*n(.0042)).astype(np.float32)
J={k:np.array(p) for k,p in json.load(open(ROOT+'/tools/fit/childpts.json')).items()}
def headfit():
    """the head of a newborn body turned and sized until nose, ear, eye, mouth and crown fall on photographs 333 and 334"""
    from body import shaped,base,pose
    from scipy.optimize import least_squares
    v=shaped(age='baby');u=np.unique(base()[1]);v=v-[0,v[u][:,1].min(),0];o,j,G,lab=pose(v,{});q=v[u[lab[u]==1]];mid=q[np.abs(q[:,0])<.004];n=q[q[:,2].argmax()];lo=mid[(mid[:,1]<n[1]-.006)&(mid[:,2]>n[2]-.02)]
    W=dict(nose=V(0,.512,.082),ear=q[q[:,0]<q[:,0].min()+.004].mean(0),top=q[q[:,1].argmax()],back=q[q[:,2].argmin()],eye=j['eye.R']+V(0,0,.010),mouth=V(0,.4935,.074))
    W['mouth']=V(-.0135,.4945,.066);W['cran']=V(0,.550,-.004);A={'333':dict(nose=(1042,424),ear=(965,335),eye=(1043,382),mouth=(990,456),cran=(1085,372)),'334':dict(nose=(885,372),ear=(592,318),eye=(822,305),cran=(600,300)),'335':dict(nose=(1007,1035),ear=(865,1015),eye=(968,1010),cran=(905,1030)),'336':dict(nose=(930,1232),ear=(778,1207),eye=(890,1212),cran=(820,1222))}
    W.pop('back');W.pop('top');names=list(W);print({k:x.round(3).tolist() for k,x in W.items()});X=np.array([W[k] for k in names]);c0=X.mean(0);R0=np.stack([V(0,-1.,0),V(-1.,0,0),V(0,0,-1.)],1)   # right ear up, crown west, face north
    f=lambda p:np.concatenate([((v_[k].px(((X[names.index(n_)]-c0)*p[6])@(Ro.from_rotvec(p[:3]).as_matrix()@R0).T+p[3:6])[0]-xy)/(14 if n_!='cran' else 25)).ravel() for k,d in A.items() for n_,xy in d.items()]+[p[:3]/.8,[(p[6]-1.15)/.15]])
    v_={k:PS(None,SV['C'][k],SV['SZ'][k]) for k in A};p=least_squares(f,np.r_[0,0,0,J['ear']+V(-.01,0,-.05),1.1],loss='soft_l1').x;r=f(p);print('head scale',p[6].round(3),'turn',np.degrees(p[:3]).round(),'miss px',(r[:-4]*14).round().astype(int).tolist());return Ro.from_rotvec(p[:3]).as_matrix()@R0,p[3:6],p[6],c0
def head(c,cell):
    """carved upright at its own size, then turned into the stone"""
    R_,t,s,c0=headfit();h=Clay((-.09,.40,-.10),(.09,.64,.12),.0022,.01);m=Man(h,{},age='baby');H=m.G['head'];j=m.j;g=gaussian_filter(m.pad({1:.0,2:.002}),.6);y=np.arange(h.n[1])*h.c+h.lo[1];z=np.arange(h.n[2])*h.c+h.lo[2]
    jaw=V(0,.482,0);h.F=np.maximum(g,(jaw[1]-.012-y)[None,:,None]-(.35*(-z))[None,None,:]*0).astype(np.float32)
    e=lambda P,g_:[m.at('head',V(g_*a,b_,.10)) for a,b_ in P]
    for k in(1,-1):
        p=j['eye.L' if k>0 else 'eye.R'];h.ell(p+V(k*.0005,.0035,.0022),(.0125,.0105,.0085),.007);h.ell(p+V(0,-.0008,.0040),(.0105,.0078,.0076),.003)   # the shut lid, full and round
        h.score(h.skin([p+V(k*x,y_,.014) for x,y_ in((-.0095,-.0022),(-.005,-.0050),(.001,-.0060),(.0065,-.0046),(.0105,-.0016))]),.0020,.0014,.0006)
        # ear: a raised rim round a bowl
        H_=m.v[np.unique(base()[1])];e=H_[(H_[:,0]*k).argmax()];e=V(e[0]-k*.003,e[1]+.001,e[2]);ring=[e+V(k*(.0035+.0015*math.cos(q)),1.3*.0150*math.sin(q),-.0125*math.cos(q)-.004*math.sin(q)) for q in np.linspace(-2.3,2.5,12)]
        h.ell(e+V(-k*.002,0,0),(.0045,.0185,.0120),.003);h.ell(e+V(k*.0045,-.001,.0015),(.0048,.0120,.0078),.0012,sub=True);h.tube(ring,.0030,.0008,3);h.ell(e+V(k*.001,-.0135,.004),(.0032,.0045,.0040),.0015)
    n=V(0,m.v[:,1].max()*0,0);mo=V(0,.4935,.074)
    h.score(h.skin([mo+V(x,y_,.02) for x,y_ in((-.0125,-.0015),(-.006,.0006),(0,-.0006),(.006,.0006),(.0125,-.0015))]),.003,.0030,.0006)
    for k in(1,-1):h.score(h.skin([mo+V(k*.0060,.0125,.02),mo+V(k*.0085,.0150,.02),mo+V(k*.0080,.019,.02)]),.0022,.0016,.0006)
    # combed lines of fine hair, from the temple back over the crown
    cr=j['eye.L']*.5+j['eye.R']*.5
    for i in range(21):
        a=(i/20-.5)*2.7;Q=[cr+V(math.sin(a)*(.026+.048*min(1,k/3)),.034+.011*k-.0009*k*k-.012*abs(a)**1.5,.010-.019*k) for k in range(7)];h.score(h.skin(Q),.0032,.0016,.0010)
    h.crisp(.5,.005,.0012);X=[(np.arange(c.n[i])*c.c+c.lo[i]) for i in range(3)]
    for a in range(c.n[0]):y,z=np.meshgrid(X[1],X[2],indexing='ij');p=((np.stack([np.full(y.shape,X[0][a]),y,z],-1).reshape(-1,3)-t)@R_)/s+c0;d=np.maximum(np.maximum(h.lo-p,p-(h.lo+np.array(h.n)*h.c-h.c*2)),0).max(1);g=h.at(h.F,p)*s;c.F[a]=np.where(d>0,np.maximum(g,d+.004),g).reshape(y.shape)
    return R_,t,s
def fist(c,w,f,back,side,r,thumb=1):
    """a shut hand: w wrist, f middle of the fist, back = way out of the back of the hand, side = towards the thumb"""
    d=nrm(f-w);b=nrm(back-d*(back@d));u=nrm(np.cross(d,b));u=u if u@side>0 else -u;k=r/.020
    c.ell(f-d*.004*k+b*.002,(.001,.001,.001),.001);c.tube([w+b*.001,f-d*.006*k+b*.004*k],[.0135*k,.0155*k],.005,3,flat=.86,axis=tuple(b))
    for i,o in enumerate((.0135,.0048,-.0040,-.0120)):
        l=(1.,1.06,1.,.88)[i]*k;q=f+u*o*k;rr=(.0054,.0055,.0052,.0046)[i]*k
        c.tube([q-d*.002*l+b*.0095*k,q+d*.0105*l+b*.0070*k,q+d*.0140*l-b*.0030*k,q+d*.0070*l-b*.0105*k,q-d*.0030*l-b*.0080*k],[rr,rr*1.08,rr*1.05,rr,rr*.85],.0010,4)
    c.tube([w*.45+f*.55+u*.0130*k-b*.003*k,f+u*.0185*k-b*.0070*k+d*.001*k,f+u*.0120*k-b*.0150*k+d*.0065*k],[.0066*k,.0062*k,.0052*k],.0022,4)
def foot(c,an,he,to,sole,big,r=1.):
    """heel, ball, arch and five toes; sole = way out of the sole, big = towards the big toe"""
    d=nrm(to-he);L=np.linalg.norm(to-he);s=nrm(sole-d*(sole@d));u=nrm(np.cross(d,s));u=u if u@big>0 else -u;W=.0205*r
    c.tube([an,he*.55+an*.45+d*.004,he-s*.008+d*.012],[.0185*r,.0185*r,.0170*r],.007,4);c.tube([he-s*.010+d*.012,he-s*.013-u*.003+d*L*.45,he-s*.011+d*L*.74],[.0165*r,.0165*r,.0185*r],.006,4,flat=.80,axis=tuple(s));c.tube([he-s*.009+d*L*.70+u*W*.52,he-s*.009+d*L*.66-u*W*.55],[.0115*r,.0105*r],.005,3)
    c.ell(he+d*L*.42+u*W*.75+s*.003,(.010,.010,.010),.008,sub=True)
    for i,(o,l,q) in enumerate(((.66,.96,.0078),(.18,.965,.0060),(-.20,.92,.0056),(-.56,.85,.0053),(-.86,.76,.0049))):p=he+u*W*o*1.12+d*L*l-s*.007;c.tube([p-d*.013-s*.001,p-d*.004-s*.002,p+d*.0015+s*.0025],[q*.80*r,q*.84*r,q*r],.0014,3)
def crease(c,p,d,R_,w=.0042,t=.0026,arc=(0,6.283),ref=V(.3,.9,.2)):d=nrm(d);u=nrm(np.cross(d,ref));b=np.cross(d,u);Q=c.skin([p+(u*math.cos(x)+b*math.sin(x))*R_ for x in np.linspace(*arc,13)]);c.score(Q,w,t,.0022)
def child(cell):
    c=Clay(*BOX,cell,.012);c.F[:]=.2;R_,t_,s_=head(c,cell);v=views(c);hF=c.F.copy();c.F=np.full_like(hF,.2);j=J
    # ---- trunk: ribs, belly, pelvis; the breast lies higher than the belly on his right, the back is in the stone
    T=[(-.420,1.428,-.208),(-.380,1.436,-.202),(-.330,1.436,-.188),(-.280,1.432,-.172),(-.232,1.420,-.160),(-.198,1.405,-.155)]
    for (p,(a,b)) in zip(T,((.046,.032),(.066,.041),(.068,.0445),(.0625,.0430),(.057,.040),(.050,.036))):c.ell(V(*p),(.036,b,a),.022,ypr=(-12,0,0))
    c.F=gaussian_filter(c.F,.007/cell).astype(np.float32)
    for g in(1,-1):c.ell(V(-.380,1.462,-.202+g*.032),(.027,.011,.024),.012,ypr=(-14,0,0))
    c.tube([V(-.405,1.437,-.214),V(-.440,1.448,-.222)],[.030,.030],.010,2)
    # ---- arms
    S=lambda k:v[k]
    shL,elL,wrL,fiL=j['shL'],j['elL'],j['wrL'],j['fiL'];shR,elR,wrR,fiR=j['shR'],j['elR'],j['wrR'],j['fiR']
    c.tube([shL+V(.006,-.020,.022),shL+V(.004,-.018,-.006),shL*.45+elL*.55+V(0,-.008,.0),elL],[.024,.0225,.0225,.0215],.006,5);c.tube([elL,elL*.5+wrL*.5+V(0,.003,0),wrL],[.0215,.0215,.0150],.006,5)
    c.tube([shR+V(.004,-.004,-.022),shR+V(.004,-.002,.0),shR*.45+elR*.55+V(0,.002,0),elR],[.027,.0215,.0200,.0205],.010,5);c.tube([elR,elR*.5+wrR*.5+V(0,.002,0),wrR],[.0205,.0190,.0140],.005,5)
    fist(c,wrL,fiL,V(.3,.35,-.8),V(.2,.6,.75),.0195);fist(c,wrR,fiR,V(-.2,.45,.8),V(-.2,.4,-.9),.0195)
    crease(c,wrL*.9+elL*.1,wrL-elL,.016);crease(c,wrR*.9+elR*.1,wrR-elR,.016);crease(c,elL*.86+wrL*.14,V(.3,0,-1),.02,.004,.0022,(2.2,5.0))
    # ---- legs: his left folded with the foot standing, his right thrown open
    hL,kL,aL,heL,toL=j['hipL'],j['knL'],j['anL'],j['heL'],j['toL'];hR,kR,aR,toR=j['hipR'],j['knR'],j['anR'],j['toR']
    c.tube([hL+V(-.018,-.006,.012),hL+V(-.010,-.004,-.018),hL*.45+kL*.55+V(.012,-.022,.004),kL+V(.002,-.020,-.002)],[.036,.038,.0365,.031],.012,6)
    k2=kL+V(.004,-.001,.006);a2=aL+V(.000,-.004,-.006);c.tube([k2+V(0,-.012,-.004),k2*.62+a2*.38+V(.002,.000,-.004),a2*.75+k2*.25,a2],[.030,.0285,.0235,.0180],.004,6)
    foot(c,a2,heL+V(.004,-.004,0),toL+V(.004,.004,0),V(.74,.14,.66),V(-.65,.28,.70),1.06)
    c.score(c.skin([kL*.35+a2*.65+V(.035,-.018,-.002),kL*.6+a2*.4+V(.035,-.020,-.002),kL*.85+a2*.15+V(.032,-.018,-.002)]),.006,.004,.002)
    c.tube([hR+V(-.018,-.010,-.014),hR+V(-.006,-.010,.012),hR*.4+kR*.6+V(.0,-.010,.004),kR+V(-.002,-.012,-.008)],[.037,.0385,.037,.032],.012,6)
    k3=kR+V(.004,-.010,-.010);c.tube([k3,k3*.55+aR*.45+V(.002,.004,.002),aR*.8+k3*.2,aR],[.031,.030,.0230,.0180],.006,6)
    heR=aR+V(-.004,-.014,.012);foot(c,aR,heR,toR+V(.006,-.004,.004),V(-.35,-.75,.5),V(.1,.5,-.8),1.)
    crease(c,aR*.94+k3*.06,aR-k3,.021,.0045,.003);crease(c,a2*.90+k2*.10,a2-k2,.021,.0045,.003)
    g=c.at;gr=j['groin'];hip=lambda P,w=.012,d=.0024:c.score(S('334').hit(P)[0],w,d,.0025)
    c.ell(gr+V(-.004,.006,.002),(.016,.017,.017),.005);c.ell(gr+V(-.012,.018,.006),(.011,.009,.009),.003)
    hip([(395,800),(455,830),(500,890),(520,960)]);hip([(715,870),(690,930),(660,1010)]);hip([(185,920),(250,965),(330,980)],.010,.0022)
    for p in((790,530),):c.ell(S('334').hit([p])[0][0],(.0032,.0032,.0032),.0008)
    c.F=np.minimum(c.F,hF);k=.006;A,B=c.F,hF
    # ---- the cord: two strands twisted, from the navel over his right side, under the knee, out to the gully
    F0=c.F.copy();surf=lambda x,z,h:V(x,float(TOP([[x,z]])[0])+h,z)
    up_=lambda x,z,h:c.skin([V(x,1.48,z)])[0]+V(0,h,0)
    C=np.array([up_(-.262,-.168,.004),up_(-.276,-.156,.0095),up_(-.292,-.138,.010),up_(-.292,-.120,.010),c.skin([V(-.276,1.45,-.10)])[0]+V(0,.006,.007),surf(-.254,-.082,.022),surf(-.230,-.070,.014),surf(-.205,-.064,.008)])
    D=np.array([surf(-.135,-.100,.014),surf(-.105,-.108,.013),surf(-.070,-.1115,.013),surf(-.035,-.110,.013),surf(.0,-.098,.012),surf(.05,-.070,.011),surf(.12,-.02,.009),surf(.19,.03,.006)])
    def cord(Q,r,taper=1.):
        Q=spline(Q,10);l=np.r_[0,np.cumsum(np.linalg.norm(np.diff(Q,axis=0),axis=1))];t=np.linspace(0,l[-1],int(l[-1]/.0035));Q=np.column_stack([np.interp(t,l,Q[:,i]) for i in range(3)]);d=np.gradient(Q,axis=0);d/=np.linalg.norm(d,axis=1,keepdims=True);u=np.cross(d,V(0,1.,0));u/=np.linalg.norm(u,axis=1,keepdims=True);w=np.cross(d,u);rr=r*np.interp(t/t[-1],[0,.7,1],[1,1,taper])
        for p in(0,math.pi):a=t/.021*3.1416+p;c.tube(Q+(u*np.cos(a)[:,None]+w*np.sin(a)[:,None])*rr[:,None]*.42,rr*.68,.0012,1)
    cord(C,.0118);cord(D,.0128,.8)
    c.crisp(.45,.006,.0014);return c
BOX=((-.60,1.28,-.44),(.20,1.66,.10));TOPAT=V(-.20,1.40,-.17)
def views(c):return {k:PS(c,SV['C'][k],SV['SZ'][k],f'{ROOT}/refs/{k}.jpg') for k in SV['C']}
def look(c,V_,name,H=520):
    I=[]
    for k,b in(('334',(60,160,1240,1800)),('335',(340,930,1280,1640)),('333',(0,250,1280,752)),('336',(180,1120,1100,1720)),('337',(440,100,1160,420))):z=H/(b[3]-b[1]);I.append(V_[k].look(*b,z,panes=2))
    a,b=np.hstack(I[:2]+I[4:]),np.hstack(I[2:4]);w=max(a.shape[1],b.shape[1]);q_=[V_['333'].look(840,270,1260,500,2.2,panes=2),V_['335'].look(790,940,1110,1200,1.95,panes=2)];cv2.imwrite(f'{ROOT}/out/{name}f.jpg',np.hstack([i[:500] for i in q_]),[1,90]);cv2.imwrite(f'{ROOT}/out/{name}.jpg',np.vstack([np.pad(i,((0,0),(0,w-i.shape[1]),(0,0))) for i in(a,b)]),[1,88])
def stone(cell,hollow=None):
    c=Clay((-.80,-.02,-B2-.08),(A2+.03,1.66,B2+.03),cell,.03);X=[(np.arange(c.n[i])*c.c+c.lo[i]) for i in range(3)];h=topgrid(X[0],X[2])+punched((c.n[0],c.n[2]),cell,5)
    x,y,z=np.meshgrid(*X,indexing='ij',sparse=True);g=np.random.default_rng(9);W=lambda s,n=1:(lambda q:q/q.std())(gaussian_filter(g.standard_normal(c.n[1]).astype(np.float32),s/cell))[None,:,None]
    f=(y-h[:,None,:]).astype(np.float32);f*=.85
    wl=lambda y:np.interp(y,[0,.1,.6,.9,1.0,1.08,1.25,1.5],[-.745,-.740,-.700,-.665,-.600,-.560,-.550,-.540])   # the south-west edge as photograph 337 shows it
    k=np.clip((B2-z)/(2*B2),0,1);k=np.clip(k/.16,0,1)**2*(3-2*np.clip(k/.16,0,1));west=wl(y)*(1-k)+(-.655-.10*np.clip(1-y/1.3,0,1))*k;f=np.maximum(f,np.maximum(x-A2,west-x).astype(np.float32));north=B2+.040*np.clip(y/.12,0,1)*np.clip((1.36-y)/.12,0,1)*(1-.5*np.clip((.75-y)/.1,0,1));f=np.maximum(f,np.maximum(z-B2,-north-z).astype(np.float32))
    # the broken corners: south-west and north-east, and the nicks of the sharp one
    n3=gaussian_filter(g.standard_normal(tuple(c.n)).astype(np.float32),.016/cell);n3/=n3.std()
    f=np.maximum(f,((-(x-west)-(B2-z))*.707+.030+.020*W(.05)+.010*W(.018)+.0035*n3).astype(np.float32));f=np.maximum(f,((-(A2-x)-(z+north))*.707+.006+.012*W(.06)+.006*W(.02)+.0035*n3).astype(np.float32));f=np.maximum(f,((-(x-west)-(z+B2))*.707+.020+.014*W(.05)+.0035*n3).astype(np.float32));f=np.maximum(f,((-(A2-x)-(B2-z))*.707+.0035+.006*np.maximum(W(.03)-1.1,0)+.0015*n3).astype(np.float32))
    low=.012+.016*np.abs(gaussian_filter(g.standard_normal(c.n[0]).astype(np.float32),.05/cell))*12;f=np.maximum(f,(-(y)-(B2-z)*1.1+.01+.5*np.clip(low-.03,0,.03)[:,None,None]).astype(np.float32))
    c.F=f;c.crisp(.3,.008,.0015);return c
def wrap(c,d,inner,seed=3):
    """the block's own mesh: each face laid out flat, close points along the edges and few in the middle, then pressed on to the clay"""
    from scipy.spatial import Delaunay
    g=np.random.default_rng(seed);W=1.35;H=1.45;D=2*B2;key={};P=[];T=[];n=lambda L,s:np.linspace(0,1,int(round(L/s))+1)
    def face(L,M,to,fine):
        q=[(u,v) for u in n(L,d) for v in(0,1)]+[(u,v) for v in n(M,d)[1:-1] for u in(0,1)]
        if fine:q+=[(u+g.uniform(-.2,.2)*d/L,v+g.uniform(-.2,.2)*d/M) for u in n(L,d)[1:-1] for v in n(M,d)[1:-1]]
        for i in(.007,.007+d*.9):
            if fine and i>.01:break
            a,b=i/L,i/M;q+=[(a+(1-2*a)*u,v) for u in n(L,d*(1 if i<.01 else 1.3)) for v in(b,1-b)]+[(u,b+(1-2*b)*v) for v in n(M,d*(1 if i<.01 else 1.3))[1:-1] for u in(a,1-a)]
        if not fine:e=.007+d*1.9;q+=[(u,v) for u in np.linspace(e/L,1-e/L,int(L/inner)+1) for v in np.linspace(e/M,1-e/M,int(M/inner)+1)]
        q=np.array(q);I=[]
        for u,v in q:
            k=tuple(np.round(to(u,v),5))
            if k not in key:key[k]=len(P);P.append(k)
            I.append(key[k])
        I=np.array(I);t=Delaunay(q*[L,M]).simplices;e1=q[t[:,1]]-q[t[:,0]];e2=q[t[:,2]]-q[t[:,0]];ar=(e1[:,0]*e2[:,1]-e1[:,1]*e2[:,0]);t=t[np.abs(ar)*L*M>1e-9];T.append(I[t])
    face(W,D,lambda u,v:(u,1,v),True)
    for s in(0,1):face(W,H,lambda u,v:(u,v,s),False);face(D,H,lambda u,v:(s,v,u),False)
    P=np.array(P,float);f=np.vstack(T);X=[np.arange(c.n[i])*c.c+c.lo[i] for i in range(3)]
    z=-B2+P[:,2]*D;y0=P[:,1]*H;west=np.array([X[0][np.argmax(c.at(c.F,np.column_stack([X[0],np.full(len(X[0]),min(max(a,.05),1.2)),np.full(len(X[0]),np.clip(b,-B2+.1,B2-.1))]))<0)] for a,b in zip(y0,z)]);x=west+P[:,0]*(A2-west)
    v=np.column_stack([x,P[:,1]*TOP(np.column_stack([x,z])),z])
    for i in range(14):
        h=c.at(c.F,v);N=c.grad(c.F,v,c.c*1.5);v=v-np.clip(h,-.02,.02)[:,None]*N*.7
    print('wrapped',len(v),len(f),'left over mm',round(float(np.percentile(np.abs(c.at(c.F,v)),98))*1000,2))
    # faces all look outwards
    tn=np.cross(v[f[:,1]]-v[f[:,0]],v[f[:,2]]-v[f[:,0]]);m=c.grad(c.F,v[f].mean(1),c.c*2);w=(tn*m).sum(1)<0;f[w]=f[w][:,::-1];return v,f
if __name__=='__main__':
    t0=time.time();what,cell=sys.argv[1],float(sys.argv[2])
    if what=='child':
        o=child(cell);X=[(np.arange(o.n[i])*o.c+o.lo[i]) for i in range(3)];h=topgrid(X[0],X[2]);np.savez_compressed(ROOT+'/out/child_f.npz',F=o.F,lo=o.lo,c=o.c)
        y=X[1][None,:,None];keep=o.F.copy();o.F=np.minimum(o.F,(y-h[:,None,:]-punched((o.n[0],o.n[2]),cell,6,.9)[:,None,:])*.85).astype(np.float32);look(o,views(o),'be');o.F=np.maximum(keep,h[:,None,:]-.022-y).astype(np.float32);AT=TOPAT
    else:o=stone(cell);V_=views(o);I=[V_[k].look(*b,z,panes=3) for k,b,z in(('337',(0,80,1280,1676),.4),('335',(0,820,1280,1707),.7),('333',(0,60,1280,852),.7))];h=max(i.shape[0] for i in I);cv2.imwrite(ROOT+'/out/bb.jpg',np.hstack([np.pad(i,((0,h-i.shape[0]),(0,0),(0,0))) for i in I]));AT=V(0,0,0)
    print('clay',round(time.time()-t0),flush=True)
    if len(sys.argv)>3:me=o.mesh(int(sys.argv[3]),.04 if what=='child' else .08,given=None if what=='child' else wrap(o,.025,.2),focus=((-.47,1.48,-.24),.07,1.6) if what=='child' else None);me['v']=me['v']-AT;me['lo']=me['lo']-AT;save('begin_'+what,me,ROOT+'/mesh',.008)
    if what=='block' and len(sys.argv)>3:
        q=ROOT+'/mesh/begin_block.npz';hi=dict(np.load(q));lo=o.mesh(1,.08,given=wrap(o,.036,.3));save('begin_block',lo,ROOT+'/mesh',.008);l=dict(np.load(q));np.savez(q,**hi,**{'l'+k:l[k] for k in('v','f','n','vf','nf','a')})
