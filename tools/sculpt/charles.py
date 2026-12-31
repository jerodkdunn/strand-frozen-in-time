"""Le Sueur's Charles I: horse from horse.py, an anatomical rider in the armour of the 1630s. Places are read off the photographs through the solved cameras."""
from horse import *
from dress import Man,smooth_cloth
from scipy.ndimage import gaussian_filter
def plate(c,m,parts,t,blur=.008,lo=None):
    """a shell of plate over some parts of the body"""
    F=gaussian_filter(np.clip(m.body,-.05,.05),blur/c.c)-t;w=gaussian_filter(np.isin(m.L,parts).astype(np.float32),.7)>(.5 if lo is None else lo);return np.where(w,F,1e3).astype(np.float32)
def charles(cell=.0064,tris=26000,rider=True):
    c=Clay((-.62,-.03,-1.35),(.62,3.05,1.42),cell,.05);horse(c);bridle(c)
    # saddlecloth: laid on the barrel, hanging free at its lower edge
    for s in(-1,1):
        P=np.array([[(0,0,0) for v in range(9)] for u in range(13)],float)
        for u in range(13):
            z=-.17+.80*u/12
            for v in range(9):q=v/8;y=1.84-.47*q;P[u,v]=(s*(np.interp(y,[1.36,1.45,1.55,1.65,1.73,1.79,1.84],[.402,.398,.382,.345,.285,.205,.12])-.02*max(0,z-.4)),y,z-.03*q*(u/12-.4))
        c.sheet(P,.012)
        for L in(P[:,-1],P[0],P[-1]):c.tube(L+[s*.010,0,0],.010,.004,2)
        c.tube(P[1:-1,-2]+[s*.012,.012,0],.005,.002,2)
    c.ell((0,1.86,.08),(.20,.075,.26),.05).ell((0,1.91,-.17),(.15,.10,.035),.05,(0,-15,0)).ell((0,1.92,.33),(.10,.085,.035),.05,(0,15,0))
    H=c.copy()
    if rider:
        P={'thigh.L':(.66,-.72,.58),'shin.L':(.03,-1,.10),'foot.L':(.10,-.12,1),'thigh.R':(-.66,-.72,.58),'shin.R':(-.03,-1,.10),'foot.R':(-.10,-.12,1),'spine':(0,2,0),'neck':(-4,0,0),'head':(-8,4,0),'arm.R':(-.52,-.16,.84),'fore.R':(.16,.32,.93),'hand.R':(.05,.10,1,0),'arm.L':(.42,-.90,-.02),'fore.L':(-.66,-.06,.75),'hand.L':(-.5,-.2,.85,0),'curl.L':(20,60,62,64,66),'curl.R':(20,62,64,66,68)}
        sc=1.09;c.F=np.full_like(H,1e3);k=c;keep=None;m=Man(c,P,scale=sc,at=(0,1.0,-.03),sex='male',age='young',muscle='averagemuscle');dy=2.90-m.at('head',(0,1.755,.05))[1]
        m=Man(c,P,scale=sc,at=(0,1.0+dy,.035),sex='male',age='young',muscle='averagemuscle',more={'head-age-incr':.3,'cheek-volume-decr':.6});J=m.j
        c.F=np.minimum(plate(c,m,[1,2,7],0,.0001),plate(c,m,[8],.030,.02)).astype(np.float32)
        # cuirass: one hard shell, a ridge down the breast, waist flange
        sh=np.minimum(plate(c,m,[3,4],.018,.022),1e3);o_=c.F;c.F=sh;c.ell(m.trunk([[.075,1.34,.055]])[0],(.115,.150,.105),.03);c.ell(m.trunk([[-.075,1.34,.055]])[0],(.115,.150,.105),.03);c.ell(m.trunk([[.12,1.40,.02]])[0],(.09,.08,.075),.03);c.ell(m.trunk([[-.12,1.40,.02]])[0],(.09,.08,.075),.03);sh=c.F;c.F=o_;c.F=np.minimum(c.F,sh);tr=lambda *p:m.trunk([p])[0]
        c.tube([tr(0,1.40,.10),tr(0,1.28,.155),tr(0,1.14,.165),tr(0,1.06,.150)],[.02,.03,.036,.02],.07)
        W=m.trunk([[.158*math.sin(a),1.045,.018+.118*math.cos(a)] for a in np.linspace(0,6.283,25)]);c.tube(W,.012,.006,2);c.tube(W-[0,.022,0],.010,.004,2)
        for x in(.0,.062,.118):c.score(m.trunk([(x*1.05,1.40,.17),(x,1.24,.20),(x*.72,1.07,.19)]),.012,.005,.003,ridge=True,mir=False);x and c.score(m.trunk([(-x*1.05,1.40,.17),(-x,1.24,.20),(-x*.72,1.07,.19)]),.012,.005,.003,ridge=True)
        # arms in overlapping lames
        for s in'LR':
            g=1 if s=='L' else -1;a=J['upperarm01.'+s];e=J['lowerarm01.'+s];w=J['wrist.'+s];d=(e-a)/np.linalg.norm(e-a);f=(w-e)/np.linalg.norm(w-e);L=np.linalg.norm(e-a)
            c.tube([a-d*.01,e],[.068,.058],.01,2);c.tube([e,w-f*.02],[.058,.043],.01,2);c.ell(a+V(g*.006,.014,0),(.094,.082,.094),.012);c.ell(e,(.066,.066,.066),.012)
            for i in range(5):q=a+d*(.030+.036*i);c.tube([q,q+d*.026],[.090-.0055*i,.095-.0055*i],.004,2)
            for i in range(3):q=e+f*(-.035+.035*i);ring(c,q,f if i>0 else d,.066-.003*i,.007,.002)
            c.ell(e+np.cross(d,f)*g*.055,(.030,.034,.034),.006);c.tube([w-f*.085,w-f*.012],[.047,.064],.005,2);ring(c,w-f*.012,f,.064,.007,.002)
        # skirt of plates round the hips, down to the saddle
        for i in range(4):
            y0=1.045-.045*i;ri=[m.at('root',((.158+.011*i)*math.sin(a),y0+.004,-.004+(.118+.012*i)*math.cos(a))) for a in np.linspace(1.0,2*math.pi-1.0,25)];ro=[m.at('root',((.170+.013*i)*math.sin(a),y0-.055,-.006+(.130+.016*i)*math.cos(a))) for a in np.linspace(1.0,2*math.pi-1.0,25)];c.sheet([[p,q_] for p,q_ in zip(ri,ro)],.012);c.tube(ro,.006,.002,1)
        # tassets: five plates down each thigh, then padded breeches, boots
        for s in'LR':
            g=1 if s=='L' else -1;h=J['upperleg01.'+s];kn=J['lowerleg01.'+s];an=J['foot.'+s];d=(kn-h)/np.linalg.norm(kn-h);o=V(g*.62,.50,.60);o=o-d*(o@d);o/=np.linalg.norm(o);b=np.cross(d,o);Q=lambda u,t,r:h+d*u+(o*math.cos(t)+b*math.sin(t))*r
            for i in range(8):
                u=.030+.052*i;P_=[[Q(u+.066*v/3,t,.128-.0045*i+.005*(v/3)+.004*(v==3)) for v in range(4)] for t in np.linspace(-1.25,1.25,13)];c.sheet(P_,.011);c.tube([p[-1] for p in P_],.0065,.002,2)
                if i:[c.ell(P_[j][1],(.0085,)*3,.002) for j in(1,11)]
            c.tube([h+d*.30,kn-d*.02],[.098,.082],.03,3);n=(an-kn)/np.linalg.norm(an-kn)
            c.tube([kn-n*.03,kn+n*.10,kn+n*.24,an-n*.01],[.082,.076,.074,.056],.02,5);e1=V(1,0,0)-n*n[0];e1/=np.linalg.norm(e1);e2=np.cross(n,e1);c.sheet([[kn+n*(-.035+.125*v)+(e1*math.cos(t)+e2*math.sin(t))*(.128-.045*v**.7) for v in(0,.33,.66,1)] for t in np.linspace(0,2*math.pi,33)],.012);ring(c,kn-n*.035,n,.128,.008,.003)
            c.folds([(kn+n*(.10+.085*i),.07,lambda p,n=n,i=i:np.cross(np.tile(n,(len(p),1)),p-kn)+n*.03*(-1)**i,.016) for i in range(4)],.013,seed=7)
            t=J['toe1-1.'+s]-an;t[1]=-.12*np.linalg.norm(t);t/=np.linalg.norm(t);c.tube([an+n*.02,an+n*.05+t*.09,an+n*.045+t*.19],[.056,.050,.030],.025,4,flat=1.05,axis=(1,0,0));c.ell(an+n*.055-t*.02,(.042,.040,.045),.02)
            so=an+n*.098;c.tube([so-t*.035,so+t*.08,so+t*.215+V(0,.012,0)],[.020,.017,.018],.006);q=an+t*.055+V(0,.02,0);fl=[[q+V(g*.055*math.sin(a),-.01-.06*abs(math.sin(a))**1.5,0)+t*(.05*v-.02)-n*(.075*v*(1-abs(math.sin(a))*.6)) for v in(0,.5,1)] for a in np.linspace(-1.4,1.4,9)];c.sheet(fl,.010)
            c.wire([so+t*.085+V(-.05,0,0),q+V(-.062,.10,.01),q+V(0,.34,-.02),q+V(.062,.10,.01),so+t*.085+V(.05,0,0)],.010,4,4);sp=an+n*.045-t*.06;c.tube([sp,sp-t*.07],[.009,.006],.004,2);c.ell(sp-t*.085,(.006,.024,.024),.002)
        # collar and sash; bow behind the left shoulder
        for i in range(2):ring(c,m.at('neck01',(0,1.462+.016*i,.012)),m.G['neck01']@V(0,1,.3),(.098-.012*i)*sc,.014,.006,.88)
        co=[[m.at('neck01',(math.sin(a)*(.058+.055*v),1.500-.034*v**1.6,.014+math.cos(a)*(.062+.045*v))) for v in(0,.4,.75,1)] for a in np.linspace(-1.9,1.9,21)];c.sheet(co,.009)
        S_=[(.150,1.42,.055),(.10,1.375,.125),(.01,1.25,.180),(-.08,1.13,.165),(-.150,1.06,.06),(-.12,1.12,-.09),(0,1.26,-.125),(.10,1.38,-.10),(.150,1.42,-.01)];S3=m.trunk(S_);c.tube(S3,.028,.006,6,flat=.40,axis=(0,.35,1),gn=4,gd=.16)
        b0=tr(.10,1.40,-.115)
        for a in(-1.3,-.5,.5,1.3):c.tube([b0,b0+V(.075*math.sin(a)+.02,.045*math.cos(a),-.065),b0+V(.12*math.sin(a)+.03,.06*math.cos(a)-.02,-.10)],[.014,.036,.012],.006,5,flat=.45,gn=4,gd=.3)
        # baton, sword, reins, crupper
        hR=(J['finger2-1.R']+J['finger4-1.R'])/2;gR=J['wrist.R']+(hR-J['wrist.R'])*.95+V(0,-.02,0);c.wire([gR+V(0,.045,.015),gR,V(-.215,1.98,.43)],[.018,.017,.021],3,8)
        hL=J['wrist.L']+(J['finger3-1.L']-J['wrist.L'])*.9
        for s in(-1,1):c.wire([(s*.070,1.835,1.145),(s*.15,1.80,1.03),(s*.235,1.88,.80),(s*.16,2.06,.52),hL+V(s*.012,-.02,0)],.009,6,5);c.wire([(s*.066,1.70,1.10),(s*.15,1.66,1.04),(s*.255,1.72,.82),(s*.17,2.03,.50),hL+V(s*.012,-.035,0)],.009,6,5);c.wire([(s*.21,1.90,-.17),(s*.27,1.80,-.42),(s*.27,1.74,-.68),(s*.10,1.70,-.90)],.011,5,4)
        c.wire([(.31,2.02,.36),(.43,1.86,.06),(.41,1.36,-.58)],[.015,.017,.010],3,7);sw=V(.31,2.02,.36);c.ell(sw,(.030,.042,.042),.006).tube([sw+V(-.03,-.05,.03),sw+V(.03,.05,.03),sw+V(0,.07,.10)],.009,.004,4);c.tube([sw,sw+V(-.03,.045,.10)],.012,.003,2).ell(sw+V(-.035,.052,.118),(.019,)*3,.003)
        c.crisp(1.1,.012,.006)
        # his own hair: long, parted, falling to the collar; moustache and pointed beard
        fr=c.copy();c.F=np.full_like(H,1e3);hd=m.G['head'];o=(c.off.copy(),c.R.copy());c.frame(m.at('head',(0,1.672,.052)),hd);q=lambda *a:V(*a)*sc
        c.ell(q(0,.030,-.012),q(.090,.090,.106),.01).ell(q(.062,-.055,-.030),q(.046,.105,.066),.03,mir=True).ell(q(0,-.06,-.075),q(.075,.12,.045),.04).ell(q(.078,-.125,-.010),q(.040,.065,.050),.03,mir=True)
        c.cut('ell',q(0,-.045,.092),q(.060,.115,.088),.012);c.frame(*o);hr=c.copy();c.F=np.minimum(c.F,fr);ct=m.at('head',(0,1.76,.06))
        W=flow(c,lambda p:np.stack([np.sign(p[:,0])*(.9*np.clip((p[:,1]-ct[1]+.09)*12,0,1)+.12),-1.*np.ones(len(p)),-.25*np.ones(len(p))],1),.75,.085,C=.015,seed=5);on=lambda p:np.clip((.016-c.at(hr,p))/.012,0,1);locks(c,W,on,.024,.017,.12,1.0,3,edge=.2);locks(c,W,on,.007,.0075,.08,1.1,4,edge=.25)
        at=lambda *p:m.at('head',p)
        for g in(-1,1):c.tube([at(g*.004,1.604,.158),at(g*.022,1.600,.154),at(g*.040,1.606,.138),at(g*.050,1.618,.126)],[.006,.0085,.006,.002],.003,4,gn=4,gd=.3)
        c.tube([at(0,1.578,.150),at(0,1.555,.153),at(0,1.525,.158),at(0,1.500,.160)],[.010,.017,.012,.002],.006,4,gn=6,gd=.3)
    c.F=np.minimum(c.F,H);c.floor(0);hc=(0,2.80,.14);return c.mesh(tris,.22,focus=[(hc,.17,2.1),((0,2.12,1.12),.28,1.35)])
if __name__=='__main__':
    import time;t=time.time();save('charles',charles(),sys.argv[1],.018);print(round(time.time()-t),'s')
