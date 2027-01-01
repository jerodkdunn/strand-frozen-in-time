"""Baily's Nelson, second carving. The pose comes from three photographs (nelpose2.py); lapels, ribbon, stars, coat edges and every fold are then drawn on the stone
through the cameras of the two close photographs (sight.py). Craigleith sandstone: flat clear planes, square-cut edges, deep narrow folds."""
from dress import *
from sight import Sight
from fitpose import marks,cam
import pickle
import nelpose2,cv2,time
ROOT=os.path.dirname(os.path.abspath(__file__))+'/../..'
def rope(c,P,r,turns,n=10,k=.0015,gn=0):
    """three strands laid together, deep between them"""
    Q=spline(np.array(P,float),n);d=np.gradient(Q,axis=0);d/=np.linalg.norm(d,axis=1,keepdims=True);u=np.cross(d[0],[.2,.9,.3]);U=[]
    for e in d:u=u-e*(u@e);u/=np.linalg.norm(u);U.append(u)
    U=np.array(U);W=np.cross(d,U);L=np.concatenate([[0],np.cumsum(np.linalg.norm(np.diff(Q,axis=0),axis=1))])
    for s in range(3):a=L*turns+s*2.0944;c.tube(Q+(U*np.cos(a)[:,None]+W*np.sin(a)[:,None])*r*.50,r*.585,k,1)
def base(cell):
    q,cams=nelpose2.pose_();q=dict(q);q['curl.L']=(30,45,62,66,70);q['hand.L']=(.40,-.42,.82,-25);q['foot.R']=(-.22,-.34,1.);q['foot.L']=(.42,-.34,.9);n_=q['neck'];h_=q['head'];q['neck']=(n_[0],n_[1]-3,n_[2]);q['head']=(h_[0]+2,h_[1]-6,h_[2])
    c=Clay((-.62,-.20,-.66),(.62,2.10,.62),cell,.03);m=Man(c,q,more={**nelpose2.SH,'head-age-incr':.5,'cheek-bones-incr':.7,'cheek-volume-decr':.8,'nose-hump-incr':.5,'chin-prominent-incr':.4,'neck-scale-horiz-incr':.4})
    J=m.j;fl=min(J['foot.L'][1],J['foot.R'][1])-.082;wr=J['wrist.R'];el=J['lowerarm01.R'];sh=J['upperarm01.R'];m.drop([7],wr,.26);sd=(wr-el)/np.linalg.norm(wr-el)
    shoes(c,m) if 0 else None;dressed(m,coat=.016,sleeve=.017,breech=.007,gap=None)
    # sleeves: heavy cloth, square at the elbow; the right one is empty and pinned flat to the breast
    B=Sight(c,cams[1],None);q1,q2,q3,q4=[B.at(p)+B.D*o for p,o in(((604,391),.006),((628,391),.020),((650,388),.030),((667,385),.030))];E_=el+V(-.018,-.004,.012);n=B.D;c.tube([seg(sh,el,.55),E_,q1,q2,q3],[.054,.058,.050,.044,.042],.006,5,flat=.80,axis=n);c.tube([q3,q4],[.048,.050],.0012,2,flat=.50,axis=n)
    for p in(q3,q4):ring(c,p,(q4-q3)/np.linalg.norm(q4-q3),.0500,.0034,.001,.52)
    m.cuffR=(q3,q4)
    cu=J['wrist.L'];e=J['lowerarm01.L'];d=(cu-e)/np.linalg.norm(cu-e);c.tube([e+d*.17,cu-d*.012],[.0515,.0475],.0015,3)
    ring(c,e+d*.17,d,.0515,.0042,.001);ring(c,cu-d*.012,d,.0470,.0030,.001)
    P=skirts(m,edge=.085,gap=.72,hem=.50,flare=.20,nf=4,amp=.007,seed=4,back=.02,t=.0075,out=.018,curve=.80)
    cr=m.at('root',(0,.875,.045));c.ell(cr,(.085,.060,.050),.03);hands(c,m,(7,));c.crisp(1.1,.012,.005)
    return c,m,q,cams,fl
def dress_up(c,m,cams,fl):
    J=m.j;wr=J['wrist.R'];el=J['lowerarm01.R']
    # breeches buckled below the knee, stockings, buckled shoes
    for s in'LR':
        k=J['lowerleg01.'+s];d=J['foot.'+s]-k;d/=np.linalg.norm(d);ring(c,k+d*.075,d,.0565,.0062,.0012);ring(c,k+d*.093,d,.0555,.0050,.001);o=V(-1 if s=='R' else 1,0,.45);c.studs([k+d*(.050-.026*i)+o*.055 for i in range(4)],.0085);m.fl=fl;shoe(c,m,s)
    [epaulette2(c,m,s) for s in'LR'];breast(c,m)
    face=np.isin(m.L,[1,2]);w=gaussian_filter(face.astype(np.float32),1);c.F=np.where(w>.5,np.minimum(c.F,m.body),c.F).astype(np.float32);shell_head(m,n=130,L=.060)
    hat(c,m);sword(c,m,fl)
    fx,fz=-.10,-.13;y=fl+.050
    for i,(R,dy,ax,az) in enumerate(((.205,0,0,0),(.210,.088,.01,-.01),(.200,.176,-.005,.0),(.185,.262,.0,.01),(.150,.330,.01,.0))):
        a0=i*1.1;rope(c,[(fx+ax+R*math.cos(a+a0),y+dy+.018*math.sin(a+i),fz+az+R*math.sin(a+a0)) for a in np.linspace(0,6.283,15)],.056,17)
    c.ell((fx,y+.13,fz),(.17,.20,.17),.01)
    e=np.array([.70,0,-.71]);C=V(.285,fl+.155,-.255);rope(c,[C+e*(.080+.016*math.cos(a))*math.cos(a)+V(0,.212*math.sin(a),0)-V(.6,0,.5)*.05*math.sin(a) for a in np.linspace(0,6.283,17)],.050,17);rope(c,[C-e*.09+V(-.02,.06,0),(.17,y+.02,-.17),(.10,y+.0,-.25),(-.03,y,-.33)],.050,17)
    X,Y,Z=[(np.arange(c.n[i])*c.c+c.lo[i]).astype(np.float32) for i in range(3)];r=np.hypot(X[:,None]+.056,Z[None]+.082);c.F=np.maximum(c.F,np.minimum((fl-Y)[None,:,None],(.40-r)[:,None,:])).astype(np.float32)
def breast(c,m):
    for x in(-1,1):c.ell(m.at('spine01',(x*.060,1.385,.050)),(.095,.110,.066),.035);c.ell(m.at('spine01',(x*.085,1.455,-.005)),(.080,.040,.062),.03)
    n0=m.at('neck01',(0,1.470,-.012));n1=m.at('neck01',(0,1.572,.006));d=(n1-n0)/np.linalg.norm(n1-n0);c.tube([n0,seg(n0,n1,.5),n1],[.094,.088,.086],.002,4)
    f=m.at('neck01',(0,1.52,.10))-m.at('neck01',(0,1.52,0));f/=np.linalg.norm(f);w=np.cross(d,f)
    for k in(.10,.42,.72,.97):R=.0945-.008*min(1,k*1.6);p=seg(n0,n1,k);c.tube([p+(f*math.cos(t)*1.0+w*math.sin(t))*R for t in np.linspace(.42,5.86,36)],.0058,.0006,1)
    for g in(1,-1):c.tube([seg(n0,n1,.06)+(f*math.cos(.40)+w*g*math.sin(.40))*.0945,n1+(f*math.cos(.42)+w*g*math.sin(.42))*.087],.0065,.001,3)
    c.tube([seg(n0,n1,.98)+f*.068,seg(n0,n1,.55)+f*.082,seg(n0,n1,.02)+f*.098,n0-d*.055+f*.106],[.020,.024,.022,.016],.003,5,flat=.6,axis=f)
def shoe(c,m,s):
    a=m.j['foot.'+s];t=m.j['toe1-1.'+s]-a;t[1]=0;t/=np.linalg.norm(t);w=np.cross((0,1,0),t);y=m.fl;p=lambda u,h:V(a[0],y,a[2])+t*u+V(0,h,0)
    c.tube([p(-.045,.040),p(.03,.046),p(.095,.036),p(.150,.026),p(.178,.022)],[.036,.040,.041,.036,.020],.006,6,flat=.92,axis=(0,1,0));c.tube([p(-.052,.009),p(.04,.008),p(.12,.008),p(.186,.009)],[.034,.034,.041,.022],.001,6,flat=.28,axis=(0,1,0));c.tube([p(-.040,.010),p(-.012,.010)],.033,.001,2)
    c.tube([p(-.03,.082)-w*.034,p(.035,.090),p(-.03,.082)+w*.034],.0065,.002,6);b=p(.062,.080);c.tube([b-w*.022-t*.010,b+w*.022-t*.010,b+w*.022+t*.018,b-w*.022+t*.018,b-w*.022-t*.010],.0052,.001,1)
def epaulette2(c,m,sd,n=18):
    """a stiff strap, a padded crescent and thick bullion hanging straight"""
    s=m.s;g=1 if sd=='L' else -1;h=m.j['upperarm01.'+sd];up=V(0,1,0);o=h-m.j['clavicle.'+sd];o[1]*=.25;o/=np.linalg.norm(o);f=np.cross(o,up)*g;f/=np.linalg.norm(f);up=np.cross(f,o)*g;up*=np.sign(up[1]);C=h+up*.040+o*.006;nk=m.at('clavicle.'+sd,(g*.070,1.492,.0))
    c.tube([nk,seg(nk,C,.6)+up*.008,C+up*.010],[.030,.034,.044],.002,5,flat=.30,axis=up);R=np.column_stack([o,up,f]);q0=(c.off.copy(),c.R.copy());c.frame(C,R);c.ell((0,.002,0),(.066,.022,.074),.002);c.ell((0,-.012,0),(.056,.024,.064),.003);c.frame(*q0)
    for i in range(n):a=(i/(n-1)-.5)*4.0;d=o*math.cos(a)*1.0+f*math.sin(a)*1.08;p=C+d*.064*(1+.12*abs(math.sin(a)));c.tube([p+up*.004,p+d*.010-up*.010,p+d*.011-up*.055],[.0095,.0112,.0115],.0003,3)
    c.tube([C+o*math.cos(a)*.070+f*math.sin(a)*.080+up*.004 for a in np.linspace(-2.1,2.1,25)],.0058,.001,1)
def hat(c,m):
    """bicorne worn athwart: the back flap tall, the front one lower, the points drooping to the ears"""
    H=m.G['head'];h0=m.at('head',(0,1.690,.040));o=(c.off.copy(),c.R.copy());c.frame(h0,H@rot(0,8,1))
    for z,h,wd,bow in((-.066,.240,.200,-.020),(.070,.195,.200,.022)):
        nu,nv=91,34;P=np.zeros((nu,nv,3));T=np.zeros((nu,nv))
        for i in range(nu):
            x=i/(nu-1)*2-1;ax=abs(x);top=h*(1-ax**1.75)**.88-.052*ax**1.7;bot=(.036*(1-x*x) if z>0 else -.004)-.072*ax**1.5
            for j in range(nv):v_=j/(nv-1);y=bot+(max(top,bot+.012)-bot)*v_;zz=z*(1-ax**2.6)*(1-.50*v_**1.5)+bow*math.sin(v_*math.pi)*(1-x*x)+.018*x*x;P[i,j]=(x*wd*1.10,y,zz);T[i,j]=.0075+.0045*(v_>.94)+.003*(v_<.06)
        c.sheet(P,T,.0015)
    c.ell((0,.055,.002),(.090,.095,.070),.010)
    cx,cy,zc=.062,.112,.092      # cockade, its loop and the diamond plume
    for i in range(16):a=i/16*6.283;c.tube([(cx+.012*math.cos(a),cy+.012*math.sin(a),zc),(cx+.033*math.cos(a),cy+.036*math.sin(a),zc-.002)],[.0035,.0075],.0005,2)
    c.ell((cx,cy,zc+.004),(.014,.015,.010),.001);c.tube([(cx,cy-.03,zc),(cx-.004,cy-.075,zc-.006)],[.010,.006],.001,2)
    for i in range(7):a=(i-3)*.12;c.tube([(cx,cy+.02,zc-.004),(cx+.05*math.sin(a),cy+.075,zc-.016),(cx+.085*math.sin(a),cy+.125-.006*abs(i-3),zc-.036)],[.007,.0095,.006],.0006,3)
    c.frame(*o)
def sword(c,m,fl):
    hd=seg(m.j['finger3-1.L'],m.j['finger2-1.L'],.5)+V(-.012,-.010,.004);tip=V(.236,fl+.004,-.120);ax=tip-hd;ax/=np.linalg.norm(ax);cr=np.cross(ax,(-.3,0,1.));cr/=np.linalg.norm(cr);f=np.cross(cr,ax)
    c.tube([hd-ax*.022,hd+ax*.085],[.0170,.0145],.001,3);c.ell(hd-ax*.026,(.020,.020,.020),.001);q0=hd+ax*.098
    c.tube([q0-cr*.088-ax*.022,q0-cr*.074+ax*.004,q0-cr*.045+ax*.006,q0,q0+cr*.045-ax*.006,q0+cr*.074-ax*.004,q0+cr*.088+ax*.022],[.013,.0095,.0095,.0145,.0095,.0095,.013],.001,5);c.ell(q0,(.020,.020,.020),.002)
    c.tube([q0,seg(q0,tip,.5),tip],[.0235,.0215,.0160],.001,3,flat=.55,axis=f)
    for u in(.10,.30,.62,.93):a=seg(q0,tip,u);c.tube([a-ax*.008,a+ax*.008],.0265-.007*u,.0005,2,flat=.62,axis=f)
# paths on photograph 5 (his right front) and photograph 4 (his left front), in pixels
R5=dict(sash=[[(617,334),(636,357),(655,381)],[(627,339),(645,359),(662,377)]],edge=[[(663,408),(641,414),(627,425),(615,444),(609,461),(611,485)],[(598,412),(617,408),(640,407),(660,406)]],
 cut=[],lace=[[(655,379),(666,382)],[(656,384),(667,387)],[(657,389),(668,392)]],
 fold=[[(596,337),(607,344),(611,357)],[(603,340),(606,351),(604,364)],[(617,340),(620,351),(611,365)],[(591,365),(615,370),(646,381)],[(587,378),(610,388),(645,391)],[(585,370),(598,379),(630,384)],[(646,432),(652,446),(653,458)],[(653,458),(664,440),(675,432)],[(655,424),(663,438),(656,456)],[(621,486),(639,480),(655,474)],[(623,493),(639,491),(656,486)],[(625,500),(641,500),(657,495)],[(591,424),(588,455),(587,488)],[(600,430),(596,460),(598,490)],[(672,432),(676,452),(674,478)],[(640,350),(655,366),(660,372)]])
L4=dict(belt=[[(504,686),(559,711),(640,739)],[(504,702),(565,727),(628,744)]],edge=[[(504,714),(522,732),(540,745),(585,742),(628,748)]],
 cut=[],
 fold=[[(582,668),(605,680),(633,694)],[(570,677),(600,692),(634,708)],[(600,655),(618,668),(630,682)],[(641,671),(665,657),(690,662)],[(643,690),(670,679),(692,690)],[(650,705),(672,698),(690,704)],[(462,901),(503,862),(541,841)],[(459,918),(509,900),(556,873)],[(462,935),(515,917),(554,890)],[(480,949),(520,934),(549,911)],[(500,960),(528,945),(545,928)],[(443,990),(470,985),(501,981)],[(444,1001),(472,996),(502,990)],[(446,1012),(475,1007),(503,1000)],[(559,885),(576,910),(612,921),(629,930)],[(575,935),(600,923),(626,936)],[(579,949),(604,962),(634,965)],[(587,974),(612,985),(637,982)],[(590,985),(614,995),(638,992)],[(600,770),(612,800),(618,840)],[(548,800),(560,830),(556,862)]])
def bound(c,cams,q):
    """both cameras, each photograph warped so that its marks fall on the same marks of the clay"""
    v=nelpose2.body_();J=pose(v,q,only=marks(v));S=[]
    for a,M,im in zip(cams,(nelpose2.left,nelpose2.right),('4','5')):
        K=[k for k in M if (len(M[k])<3 or M[k][2]>=.5) and not (im=='5' and k in('foot.L','lowerleg01.L')) and k[:5] not in('wrist','finge')];s=Sight(c,a,cv2.imread(f'{ROOT}/refs/{im}.jpg'));B=cam(s.a,np.array([J[k] for k in K]));A=np.array([M[k][:2] for k in K]);s.bind(A,B);print('photo',im,'marks off by',(np.hypot(*(A-B).T)/s.m*100).mean().round(1),'cm before the warp');S.append(s)
    return S
def cloth(P):
    """only the coat, breeches and stockings: head, hands, rope and sword have their own carving"""
    st=lambda a,b,x:np.clip((x-a)/(b-a),0,1);x,y,z=P.T;return (1-st(1.47,1.51,y))*st(.34,.42,y)*(1-st(.27,.31,x)*(1-st(1.00,1.06,y)))*(1-st(.20,.23,x)*(1-st(.55,.7,y)))*(1-st(.0,.03,x)*(1-st(.16,.19,x))*st(1.19,1.23,y)*st(.0,.04,z))
def fine(c,A,B,amt=1.):
    """the shallow carving (cloth, lace, stars, features) read from the tone of both photographs"""
    from battle_shade import unshade
    for S,box,lo,hi,am in((A,(425,415,770,1105),46,1.1,1.),(B,(560,258,740,565),24,.65,1.)):
        x0,y0,x1,y1=box;g=S.im[y0-90:y1+90,x0-90:x1+90].astype(np.float32)/255;sat=(g[...,0]-g[...,2]);sky=(sat>.10) if S is A else (g.min(2)>.80);v=g.mean(2)**2.2;sky=cv2.morphologyEx(sky.astype(np.uint8),cv2.MORPH_OPEN,np.ones((5,5),np.uint8));v=cv2.inpaint((np.clip(v/v[sky==0].mean()*80,0,255)).astype(np.uint8),cv2.dilate(sky,np.ones((3,3),np.uint8)),5,cv2.INPAINT_TELEA)/80.;L=np.log(.10+v).astype(np.float32);L=L-gaussian_filter(L,lo*.6);L=np.tanh(L*1.1)/1.1
        h=np.zeros(S.im.shape[:2],np.float32);h[y0-90:y1+90,x0-90:x1+90]=unshade(L,1.,.8,lo,hi)*am*amt/S.m;S.relief(h,box,.014,.30,cloth,B if S is A else A)
def draw(c,m,cams,q):
    A,B=bound(c,cams,q);fine(c,A,B)
    def fold(S,P,w,d):
        P=spline(np.array(P,float),6);t=np.gradient(P,axis=0);t/=np.linalg.norm(t,axis=1,keepdims=True);n=np.stack([-t[:,1],t[:,0]],1);n*=np.sign(n[:,1].mean()+1e-6);S.line(P-n*w*.55*S.m,w*1.1,d*.75,True,w*.6,1);S.line(P+n*w*.30*S.m,w*.75,d,False,w*.12,1)
    for S,Q in((B,R5),(A,L4)):
        for p in Q['fold']:fold(S,p,.020,.0055)
        for k,w,d in(('edge',.015,.011),('cut',.009,.006),('sash',.012,.009),('belt',.012,.009)):
            for p in Q.get(k,[]):S.line(p,w,d,False,.0012)
        for p in Q.get('lace',[]):S.line(p,.008,.0045,True,.001)
    front(c,q)
def disc(c,p,n,a,b,ra,rb,t,k=.001):
    o=(c.off.copy(),c.R.copy());c.frame(p,np.column_stack([a,b,n]));c.ell((0,0,0),(ra,rb,t),k);c.frame(*o)
def front(c,q):
    """coat front, buttons, collar lace, stars and medals, drawn from straight in front of the breast (millimetres)"""
    yaw=q['root'][1]+q['spine'][1];S=Sight(c,(yaw,0,0,math.log(1000),0,0),None);o=lambda x,y:(x,-y)
    for g in(1,-1):
        S.line([o(g*34,1478),o(g*70,1435),o(g*92,1370),o(g*88,1290),o(g*70,1200),o(g*62,1120),o(g*78,1060)],.018,.011,False,.0015);S.line([o(g*46,1482),o(g*83,1437),o(g*106,1370),o(g*102,1290),o(g*84,1200),o(g*76,1125)],.012,.0045,True,.001)
        P,ok=S.hit([o(g*78,y) for y in(1400,1340,1280,1220,1165)]);c.studs(P[ok]+S.D*.001,.0105)
    P,ok=S.hit([o(0,y) for y in(1330,1285,1240,1195,1150,1105)]);c.studs(P[ok],.0072);S.line([o(-9,1420),o(-9,1250),o(-7,1075)],.007,.004,False,.001)
    S.line([o(-62,1062),o(0,1046),o(62,1062)],.013,.008,False,.0015)
    def at(x,y):p=S.at(o(x,y));n=c.grad(c.F,p,.014)*.6+S.D*.4;n/=np.linalg.norm(n);a=np.cross((0,1,0),n);a/=np.linalg.norm(a);return p,n,a,np.cross(n,a)
    for x,y,r in((104,1262,.047),(112,1378,.042)):
        p,n,a,b=at(x,y)
        for i in range(16):t=i*math.pi/8+.1;e=a*math.cos(t)+b*math.sin(t);l=r*(1 if i%2==0 else .80);c.tube([p+n*.003+e*r*.3,p+n*.005+e*l],[.0058,.0036],.0004,1)
        disc(c,p+n*.004,n,a,b,r*.40,r*.40,.008);ring(c,p+n*.007,n,r*.40,.0040,.0006)
    for x,y in((38,1352),(30,1268)):
        p,n,a,b=at(x,y);disc(c,p+n*.001,n,a,b,.026,.032,.0075);c.tube([p+n*.005+a*.026*math.cos(t)+b*.032*math.sin(t) for t in np.linspace(0,6.283,25)],.0048,.0008,1);disc(c,p+n*.006,n,a,b,.010,.016,.007);c.tube([p+b*.032+n*.004,p+b*.060+n*.003],.0062,.0008,1)
def looks(c,cams,tag,z4=1.,z5=2.2,fl=None):
    F=c.F
    if fl is not None:c.F=F.copy();c.tube([(0,fl-.6,0),(0,fl-.42,0)],.42,.0,1) if 0 else None;X,Y,Z=[(np.arange(c.n[i])*c.c+c.lo[i]).astype(np.float32) for i in range(3)];c.F=np.minimum(F,np.maximum((Y-fl)[None,:,None],(np.hypot(X[:,None]+.056,Z[None]+.082)-.40)[:,None,:])).astype(np.float32)
    A=Sight(c,cams[0],cv2.imread(ROOT+'/refs/4.jpg'));B=Sight(c,cams[1],cv2.imread(ROOT+'/refs/5.jpg'));a=A.look(420,410,800,1190,z4);b=B.look(515,255,745,595,z5);h=min(a.shape[0],b.shape[0]);cv2.imwrite(f'{ROOT}/out/n2_{tag}.jpg',np.hstack([a[:h],b[:h]]),[1,90]);c.F=F;return A,B
if __name__=='__main__':
    t=time.time();cell=float(sys.argv[2]) if len(sys.argv)>2 else .008;st=sys.argv[3] if len(sys.argv)>3 else 'all';pk=f'{ROOT}/out/n2_{cell}.pkl'
    if st in('all','look','dress'):c,m,q,cams,fl=base(cell);dress_up(c,m,cams,fl);pickle.dump((c.lo,c.c,c.n,c.F,q,cams,fl),open(pk,'wb'),4);print('dressed',round(time.time()-t));sys.exit() if st=='dress' else None
    lo,cc,n,F,q,cams,fl=pickle.load(open(pk,'rb'));c=Clay(lo,np.array(lo)+(np.array(n)-1)*cc,cc,.03);c.F=F;c.n=np.array(F.shape);draw(c,None,cams,q);print('drawn',round(time.time()-t));looks(c,cams,'a',1.15,2.6,fl)
    if st not in('look','drawlook'):
        c.floor(fl-.05);hc=(.0,1.70,.08);me=c.mesh(18000,.11,focus=(hc,.20,2.1));print('mesh',{k:getattr(v,'shape',v) for k,v in me.items()});save('nelson2',me,ROOT+'/mesh',.012)
