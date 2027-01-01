"""The two bronzes in the niches of the Royal Geographical Society: Shackleton in sledging overalls and balaclava (Sargeant Jagger, 1932), Livingstone in shirt-sleeves with his stick and a coat on his arm (Huxley-Jones, 1953).
Man-sized, feet at y 0, facing +z; poses and clothes from the two photographs taken from the pavement. python explorers.py <outdir> shackleton|livingstone"""
from presidents import *
def few(F,k=.5):return [(p,r*1.25,d,a*k) for p,r,d,a in F]
def livingstone():
    c=Clay((-.62,-.10,-.34),(.56,1.94,.50),.0054,.03)
    P={'thigh.R':(-.13,-1,.30),'shin.R':(-.13,-1,.08),'foot.R':(-.62,-.20,1),'thigh.L':(-.01,-1,-.02),'shin.L':(.02,-1,-.10),'foot.L':(.42,-.28,1),'spine':(2,-2,-1),'neck':(14,0,0),'head':(26,0,0),
       'arm.R':(-.52,-.90,-.12),'fore.R':(.06,-.92,.42),'hand.R':(.05,-.80,.60,-30),'arm.L':(.30,-.95,-.10),'fore.L':(-.10,.02,1),'hand.L':(-.55,-.05,.80,70),'curl.R':(40,70,80,82,84),'curl.L':(30,50,60,62,64)}
    m=Man(c,P,sex='male',age='old',muscle='averagemuscle',more={'head-age-incr':-.05});J=m.j;T=lambda x,y,z:m.trunk([[x,y,z]])[0];sk=lambda P:c.skin(np.array(P));H=lambda *p:m.at('head',p)
    dressed(m,coat=.014,sleeve=.022,breech=.014,boot=.012,shoe=.012,gap=None);shoes(c,m);heavy(c,m,.016,.014);legs(c,m)
    # shirt bloused over the belt
    coat(c,m,gath=.010,hem=1.02,top=1.43,belt=1.055,ease=.018,flare=.004,nf=11,amp=.006,op=(.30,.006,.006),t=.011,seed=4,pinch=.010)
    c.ell((J['root'][0],.93,J['root'][2]+.0),(.160,.125,.112),.05)
    a=np.linspace(0,6.283,41);W=sk([T(.19*math.sin(t),1.020,.018+.15*math.cos(t)) for t in a]);N=c.grad(c.F,W,.02)
    for dy in(-.012,0,.012):c.tube(W+N*.003+V(0,dy,0),.0095,.002,2)
    q=sk([T(.0,1.020,.2)])[0];box(c,q+V(0,0,.006),(.030,.026,.008),0,0,0,.006,.003);c.ell(q+V(0,0,.015),(.018,.014,.008),.002,box=.004,sub=True)
    for i in range(7):w=sk([T(.19*math.sin(t),1.02,.018+.15*math.cos(t)) for t in(-1.5+i*.5,)])[0]; c.tube([w+V(0,.022,0),w+V(0,-.024,0)],.007,.002,2)
    # placket, fly and pockets
    c.score([T(.012,1.40,.17),T(.012,1.25,.19),T(.010,1.06,.19)],.006,.005,.002,ridge=False);[c.ell(sk([T(.0,y,.2)])[0]+V(0,0,.002),(.007,.007,.005),.001) for y in(1.30,1.20,1.11)]
    c.score([T(.0,1.00,.17),T(.0,.93,.17),T(.0,.86,.15)],.007,.006,.002,ridge=False)
    for g in(-1,1):c.score([T(g*.10,1.000,.15),T(g*.155,.90,.10)],.007,.006,.002,ridge=False)
    c.folds(few(sleeve_folds(m,'R',.014)+sleeve_folds(m,'L',.014)+[(T(g*.11,1.13,.12),.12,(g*.8,-.7,.2),.011) for g in(-1,1)]+[(T(g*.15,1.38,.08),.10,(g*.5,-1,.1),.008) for g in(-1,1)]+[(T(.05,1.10,.15),.10,(.3,-1,0),.010),(J['upperleg01.R']+V(-.02,-.12,.10),.13,(.9,-.6,.2),.012),(J['lowerleg01.R']+V(0,.05,.06),.12,(1,.5,.1),.011),(J['lowerleg01.L']+V(0,.05,.06),.12,(1,-.5,.1),.011),(J['foot.R']+V(0,.12,.05),.10,(1,.3,0),.012),(J['foot.L']+V(0,.12,.05),.10,(1,-.3,0),.012)]),.030)
    # open collar and the knotted neckerchief
    for g in(-1,1):
        c.sheet(np.array([[m.at('neck01',(g*(.014+.056*u),1.492+.014*u-.050*v*(1-.25*u),.066-.064*u*u+.026*v)) for v in np.linspace(0,1,6)] for u in np.linspace(0,1,12)]),.009,.002)
    K=sk([T(.0,1.425,.15)])[0]+V(0,0,.010);c.ell(K,(.022,.018,.016),.004);c.sheet(np.array([[K+V(-.006+(.016+.030*v)*(u-.5)*2+.012*v,-.012-.13*v,.004-.010*v+.005*math.sin(u*9)) for v in np.linspace(0,1,8)] for u in np.linspace(0,1,9)]),.009,.003);c.sheet(np.array([[K+V(.010+.030*v+(.010+.020*v)*(u-.5)*2,-.010-.085*v,.006+.004*math.sin(u*8)) for v in np.linspace(0,1,6)] for u in np.linspace(0,1,7)]),.009,.003)
    c.crisp(.9,.015,.004);hands(c,m,(1,2,7));cuffs(c,m)
    # coat thrown over the left forearm
    e=J['lowerarm01.L'];w=J['wrist.L'];d=w-e;o=V(1,0,0);n=40;nv=46;C=np.zeros((n,nv,3))
    for i in range(n):
        u=i/(n-1);b=e+d*(-.10+1.02*u)
        for j in range(nv):
            s=j/(nv-1)*2-1;r=.064+.010*math.sin(u*7);L=(.50+.10*math.sin(u*3.0)) if s>0 else .24
            if abs(s)<.34:t=s/.34*1.5708;p=b+V(math.sin(t)*r,math.cos(t)*r,0)
            else:
                q=(abs(s)-.34)/.66;k=(.012+.045*q)*(math.sin(u*17+3*q+(1.3 if s>0 else 0))+.5*math.sin(u*31+1));p=b+V(np.sign(s)*(r+.012*q)+k*.8,-q*L,(u-.5)*.10*q+k*.35)
            C[i,j]=p
    Q=C.reshape(-1,3);B=c.F.copy()
    for _ in range(3):dd=c.at(B,Q);g=c.grad(B,Q,c.c*2);Q=Q+g*np.clip(.012-dd,0,.05)[:,None]
    c.sheet(Q.reshape(C.shape),.015,.004);c.tube([e+V(.07,-.10,.10),e+V(.095,-.32,.08),e+V(.08,-.60,.07)],[.060,.070,.058],.03,5,flat=.8,axis=(1,0,0));hands(c,m,(7,))
    c.folds([(e+V(.10,-.15,.10),.16,(.12,-1,.1),.022),(e+V(.10,-.38,.08),.16,(-.1,-1,.1),.022)],.024)
    # stick, a rough branch
    h=(J['finger3-1.R']+J['wrist.R'])/2+V(.0,-.030,.014);s=V(-.50,-.005,.30);c.tube([h+(h-s)*.06,h*.75+s*.25+V(.006,0,0),h*.5+s*.5+V(-.008,0,.004),h*.25+s*.75+V(.004,0,0),s],[.021,.0185,.019,.017,.016],.004,5);[c.ell(h+(s-h)*t+V(.008,0,.008),(.016,.014,.016),.006) for t in(.22,.47,.71)]
    # consular cap with neck cloth
    G=m.G['head'];A=np.linspace(0,6.283,61);pr=[(.083,1.690,.105),(.086,1.702,.108),(.090,1.724,.112),(.087,1.742,.108),(.062,1.756,.082),(0,1.760,0)]
    c.sheet(np.array([[H(x*math.sin(a),y+.016*math.cos(a)-.006,.036+z*math.cos(a)) for x,y,z in pr] for a in A]),.011,.004);c.ell(H(0,1.722,.036),(.082,.036,.102),.012)
    c.sheet(np.array([[H((.085+.010*v)*math.sin(a),1.707-.022*v-.016*v*abs(math.sin(a)),.036+(.108+.052*v)*math.cos(a)) for v in np.linspace(0,1,7)] for a in np.linspace(-1.1,1.1,23)]),.0075,.003)
    c.tube([H(.089*math.sin(a),1.716+.016*math.cos(a),.036+.111*math.cos(a)) for a in A],.006,.002,2)
    c.sheet(np.array([[H((.088+.022*v**2)*math.sin(a)*(1+.09*math.sin(a*8)*v),1.700-.190*v,.030+(.108-.022*math.sin(v*3.1)+.012*v)*math.cos(a)*(1+.10*math.sin(a*10+1)*v)) for v in np.linspace(0,1,12)] for a in np.linspace(1.75,4.53,60)]),.009,.004)
    shell_head(m,n=60,L=.035,front=False) if 0 else None
    # moustache, side hair, furrows
    for g in(-1,1):
        for k in range(8):Z=c.skin([H(g*(.003+.003*k),1.594-.0012*k,.16),H(g*(.018+.0025*k),1.588-.0022*k,.155),H(g*(.032+.002*k),1.570-.003*k,.145)])+m.G['head']@V(0,0,.004);c.tube(Z,[.006,.0095,.003],.0012,4,gn=3,gd=.35)
        for k in range(9):y=1.675-.006*k;c.tube([H(g*.076,y+.01,.062-.002*k),H(g*.080,y-.012,.058-.002*k),H(g*.078,y-.034,.060)],[.003,.008,.002],.0015,3,gn=3,gd=.3)
    lines(c,m,.0040,-.004)
    box(c,V(-.15,-.045,.10),(.43,.045,.28),0,0,0,.010,.004);hc=H(0,1.62,.09);return c.mesh(17800,.16,focus=[(tuple(hc),.16,1.7)])
def shackleton():
    c=Clay((-.56,-.10,-.34),(.56,1.92,.42),.0054,.03)
    P={'thigh.R':(.02,-1,.05),'shin.R':(.03,-1,-.05),'foot.R':(-.30,-.28,1),'thigh.L':(-.02,-1,.02),'shin.L':(-.03,-1,-.04),'foot.L':(.34,-.28,1),'spine':(0,-1,0),'neck':(0,-2,0),'head':(3,-6,0),
       'arm.R':(-.40,-.92,-.05),'fore.R':(-.12,-.95,.25),'hand.R':(.05,-.97,.25,10),'arm.L':(.40,-.92,-.05),'fore.L':(.12,-.95,.25),'hand.L':(-.05,-.97,.25,-10),'curl.L':(30,50,60,62,64),'curl.R':(30,50,60,62,64)}
    m=Man(c,P,**BIG);J=m.j;T=lambda x,y,z:m.trunk([[x,y,z]])[0];sk=lambda P:c.skin(np.array(P));H=lambda *p:m.at('head',p);rg=np.random.default_rng(11)
    dressed(m,coat=.034,sleeve=.030,breech=.030,boot=.022,shoe=.018,gap=None);heavy(c,m,.040,.026);trousers(c,m,.050,.55,.012)
    for q,g in(('L',1),('R',-1)):
        h=J['upperleg01.'+q];k=J['lowerleg01.'+q];a=J['foot.'+q];c.tube([h*.5+k*.5+V(0,0,.01),k+V(0,.03,.012),k*.5+a*.5+V(0,0,-.002),a+V(0,.11,.0)],[.112,.106,.104,.098],.03,5);ring(c,a+V(0,.085,0),V(0,1,0),.072,.012,.006)
    # the smock: one windproof bell from shoulders to mid thigh, torn at the hem
    hull(c,m,hem=.740,top=1.43,belt=1.37,ease=.056,flare=.060,nf=5,amp=.012,op=(.02,.004,.004),t=.013,seed=6,pinch=.0)
    for q,g in(('L',1),('R',-1)):
        s=J['upperarm01.'+q];e=J['lowerarm01.'+q];w=J['wrist.'+q];c.tube([s+V(-g*.03,-.02,0),s*.5+e*.5,e+V(g*.012,0,-.01),e*.5+w*.5,e*.12+w*.88],[.092,.094,.092,.084,.066],.05,5);ring(c,e*.10+w*.90,w-e,.058,.012,.005);c.tube([w+(w-e)*.02,w+(w-e)*.20],[.050,.056],.01,3)
    F=[]
    for q,g in(('L',1),('R',-1)):
        s=J['upperarm01.'+q];e=J['lowerarm01.'+q];w=J['wrist.'+q]
        F+=[(s*.6+e*.4,.13,(g*.9,-.5,.25),.018),(e,.12,(g*.6,-.8,.5),.020),(e*.5+w*.5,.11,(1,.25*g,.3),.018),(e*.25+w*.75,.09,(1,-.3*g,.2),.016),(T(g*.13,1.33,.10),.13,(g*.55,-1,.1),.014),(T(g*.12,1.02,.13),.15,(g*.35,-1,.05),.016),(J['lowerleg01.'+q]+V(0,-.02,.07),.14,(1,.45*g,.2),.018),(J['lowerleg01.'+q]+V(0,-.20,.05),.13,(1,-.4*g,.2),.020),(J['lowerleg01.'+q]+V(0,.15,.07),.12,(.9,-.5*g,.1),.014)]
    F+=[(T(0,1.0,.16),.16,(.15,-1,0),.013),(T(.05,1.22,.15),.13,(.25,-1,0),.010)];c.folds(few(F,.55),.032)
    for x in np.linspace(-.20,.20,15):
        p=T(x,.755+.02*math.sin(x*37),.25);c.cut('ell',c.skin([p])[0]+V(0,-.02,0),(.010,.018+.010*abs(math.sin(x*53)),.05),.004)
    c.crisp(.9,.016,.004)
    # chest pouch and yoke lines
    c.score([T(-.16,1.345,.12),T(0,1.335,.18),T(.16,1.345,.12)],.008,.006,.002,ridge=False);c.score([T(.0,1.335,.18),T(.0,1.18,.2)],.007,.005,.002,ridge=False);[c.ell(sk([T(0,y,.25)])[0]+V(0,0,.003),(.009,.009,.006),.001) for y in(1.30,1.23)]
    # bare face in the knitted helmet, roll at the throat
    hands(c,m,(1,2));W=m.I
    K=m.G['head'].T@np.stack([(W[...,i]-J['head'][i]) for i in range(3)]).reshape(3,-1);K=(K+m.J[m.b['head']['head']][:,None]).reshape(3,*W.shape[:3]);x,y,z=K
    face_=((x/.047)**2+((y-1.657)/.058)**2<1)&(z>.03);hood_=np.where(np.isin(m.L,[1,2])|(y>1.56),1.,0.)*(y>1.50);t=(.024+.0022*np.sin(x*520))*hood_*(1-gaussian_filter(face_.astype(np.float32),1.1));S=gaussian_filter(np.clip(m.body,-.06,.06),.016/c.c);hd=S-t
    c.F=np.where((y>1.50)&(t>.006)&(np.abs(x)<.13),np.minimum(c.F,hd),c.F).astype(np.float32)
    c.tube([H(.050*math.sin(a),1.657+.061*math.cos(a),.143-.9*(.052*math.sin(a))**2*12-.045*max(0,-math.cos(a))*.3-.030*max(0,math.cos(a))) for a in np.linspace(0,6.283,33)],.0085,.003,2,gn=5,gd=.25)
    for j,(r,y_) in enumerate(((.104,1.462),(.106,1.490),(.098,1.517))):c.tube([m.at('neck01',(math.sin(a)*r,y_-.020*math.cos(a),.022+math.cos(a)*r*1.04)) for a in np.linspace(0,6.283,37)],.022,.006,2)
    c.score([m.at('neck01',(0,1.47,.16))]*2,.001,.001,.001) if 0 else None
    for i in range(54):
        a=i/54*6.283;c.cut('tube',[m.at('neck01',(math.sin(a)*(.130-.006*abs(j-1)),1.445+.045*j-.020*math.cos(a),.022+math.cos(a)*(.133-.006*abs(j-1)))) for j in(0,1,2)],.0032,.0015,3)
    gaunt(c,m) if 0 else None;lines(c,m,.0045,-.006)
    # lampwick harness down the front carrying the fur mitts
    for q,g in(('L',1),('R',-1)):
        top=sk([m.at('neck01',(g*.085,1.47,.05))])[0];L=[(g*.098,1.40,.13),(g*.100,1.25,.2),(g*.108,1.08,.2),(g*.130,.94,.2)];S_=sk([T(*p) for p in L]);S_=np.vstack([top,S_]);N=c.grad(c.F,S_,.02);c.tube(S_+N*.004,.011,.002,5,flat=.42,axis=(0,0,1))
        m0=S_[-1]+V(g*.03,.03,.035);e1=m0+V(g*.060,-.13,.0);e2=m0+V(g*(.120 if g>0 else .02),-.36 if g>0 else -.30,-.01);c.tube([m0+V(-g*.03,.02,0),m0,e1,e1*.4+e2*.6,e2],[.040,.058,.066,.070,.048],.02,5,flat=.72,axis=(0,0,1));c.tube([e1+V(-g*.03,-.02,.015),e1+V(-g*.085,-.09,.02)],[.036,.022],.015,3)
        for k in range(230):
            t=rg.random();A=m0*(1-t)+e2*t+(e1-(m0+e2)/2)*(4*t*(1-t))*.5;a=rg.random()*6.283;p=c.skin([A+V(math.cos(a)*.11,0,math.sin(a)*.10)])[0]
            if np.linalg.norm((p-A)*[1,.3,1])>.10:continue
            nn=c.grad(c.F,p,.01);c.tube([p-nn*.004,p+nn*.004+V(rg.normal()*.004,-.012,0),p+nn*.001+V(rg.normal()*.006,-.030,0)],[.008,.007,.002],.0015,3)
        for k in range(26):t=(k+.5)/26;p=m0+V(g*(-.065+.13*t),.030+.016*math.sin(k*2.1),.018+.03*math.sin(t*3.1));c.tube([p,p+V(0,.030,.012),p+V(rg.normal()*.01,.052,.004)],[.008,.007,.0015],.002,3)
    # fur boots
    for q in'LR':
        a=J['foot.'+q];t=J['toe1-1.'+q]-a;t=V(t[0],0,t[2]);t/=np.linalg.norm(t);y0=a[1]-.072;b=lambda u,h:V(a[0],y0+h,a[2])+t*u;c.tube([b(-.05,.05),b(.03,.060),b(.11,.048),b(.18,.036),b(.235,.030)],[.050,.058,.058,.050,.030],.018,5)
        sd=V(t[2],0,-t[0])
        for k in range(130):u=rg.uniform(-.06,.24);an=rg.uniform(-.2,3.35);p=c.skin([b(u,.03)+sd*math.cos(an)*.09+V(0,math.sin(an)*.10,0)])[0];nn=c.grad(c.F,p,.01);c.tube([p-nn*.003,p+nn*.003+t*.012,p+t*.030+V(0,-.006,0)],[.008,.007,.002],.0015,3)
    box(c,V(0,-.045,.05),(.38,.045,.28),0,0,0,.008,.004);hc=H(0,1.62,.09);return c.mesh(17800,.16,focus=[(tuple(hc),.16,1.7)])
if __name__=='__main__':
    for k in sys.argv[2:]:save('rgs'+k,dict(livingstone=livingstone,shackleton=shackleton)[k](),sys.argv[1],.016)
