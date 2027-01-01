"""Men of learning on the front of 6 Burlington Gardens: four standing in gown, mantle, cloak or court coat and one seated with a book. Cut for the height at which they stand: few planes, deep folds.
python scholars.py [names]"""
from vicmem import *
import burlniche as N
def steady(c,fl,r=(.31,.27)):c.ell((0,fl-.02,.03),(r[0],.035,r[1]),.006,box=.01);c.floor(fl-.05)
def sleeves(c,m,r0=.058,r1=.082):
    for s in'LR':
        h=m.j['upperarm01.'+s];e=m.j['lowerarm01.'+s];w=m.j['wrist.'+s];d=w-e;c.tube([h*.3+e*.7,e+d*.1,e+d*.5,e+d*.88],[.066,.066,(r0+r1)/2,r1],.012,4)
def book(c,p,r=(.10,.14,.024),ypr=(-20,-20,0)):c.ell(p,r,.003,ypr=ypr,box=.006)
def stand(kind,cell=.0082,tris=3000):
    c=Clay((-.54,-.10,-.44),(.54,1.96,.58),cell,.03)
    P={'thigh.R':(-.08,-1,.02),'shin.R':(-.03,-1,-.04),'foot.R':(-.3,-.3,1),'thigh.L':(.10,-1,.16),'shin.L':(.05,-1,-.10),'foot.L':(.4,-.3,1),'spine':(2,3,0),'neck':(0,0,0),'curl.L':(25,40,50,55,58),'curl.R':(25,40,50,55,58)}
    P.update({'schol':{'arm.R':(-.36,-.93,.12),'fore.R':(.62,.18,.78),'hand.R':(.7,.3,.5,0),'arm.L':(.36,-.93,.06),'fore.L':(-.10,-.86,.48),'hand.L':(-.1,-.9,.4,0),'head':(12,-10,0)},
     'schtoga':{'arm.R':(-.40,-.90,.18),'fore.R':(.45,.72,.55),'hand.R':(.4,.8,.3,0),'arm.L':(.42,-.90,.05),'fore.L':(-.42,-.10,.92),'hand.L':(-.5,-.1,.8,0),'head':(4,14,0)},
     'schcloak':{'arm.R':(-.42,-.90,.02),'fore.R':(-.04,-.90,.44),'hand.R':(0,-.9,.3,0),'arm.L':(.36,-.90,.24),'fore.L':(-.62,.35,.70),'hand.L':(-.7,.5,.3,0),'head':(10,16,0)},
     'schcoat':{'arm.R':(-.50,-.84,.10),'fore.R':(.30,-.30,.90),'hand.R':(.4,-.3,.8,0),'arm.L':(.46,-.88,-.06),'fore.L':(.02,-.80,.60),'hand.L':(0,-.9,.4,0),'head':(2,-16,0)}}[kind])
    m=Man(c,P,sex='male',age='young' if kind in('schtoga','schcoat') else 'old',muscle='averagemuscle');J=m.j;fl=min(J['foot.L'][1],J['foot.R'][1])-.082;rh,lh=J['finger3-1.R'],J['finger3-1.L']
    if kind=='schcoat':            # long coat, breeches, stockings, buckled shoes, a full wig; books at his heel
        dressed(m,coat=.016,sleeve=.024,breech=.026,boot=.005,shoe=.008,gap=None);skirts(m,edge=.10,gap=.35,hem=.50,flare=.62,nf=6,amp=.026,t=.011,seed=4);shoes(c,m)
        a=np.linspace(-1.25,1.25,13);c.sheet(np.array([[m.trunk([[math.sin(t)*(.150+.030*q),1.06-.27*q,.02+math.cos(t)*(.128+.045*q)+.006*math.sin(t*9)*q]])[0] for q in np.linspace(0,1,9)] for t in a]),.018,.010)
        for g in(-1,1):m.line([[g*.030,1.46,.10],[g*.036,1.30,.15],[g*.040,1.10,.15],[g*.05,1.02,.15]],.016,.010)
        buttons(m,[[.0,y,.16] for y in(1.36,1.28,1.20,1.12,1.05)],.010,False)
        for s in'LR':cuff(m,s,0,.62,.95,.062)
        c.folds(sleeve_folds(m,'L',.010)+sleeve_folds(m,'R',.010),.016);c.crisp(1.2,.014,.006)
        cloak(c,m,hem=.16,front=(.30,.55),open_=1.55,wide=1.02,seed=8,nf=7,amp=.030,t=.013);hands(c,m,(7,1,2))
        for g in(-1,1):
            for i in range(9):a=i/8;h0=m.at('head',(g*(.012+.040*a),1.782-.030*a,.095-.13*a));h1=m.at('head',(g*(.088+.012*math.sin(i)),1.68,.055-.13*a));h2=m.at('head',(g*(.098-.02*a),1.58,.045-.12*a));h3=m.trunk([[g*(.105-.03*a),1.44,.070-.15*a]])[0];c.tube([h0,h1,h2,h3],[.018,.025,.026,.014],.010,6,gn=3,gd=.35,gp=i)
        H=lambda *p:m.at('head',p);c.ell(H(0,1.735,.018),(.088,.062,.104),.012);c.ell(H(0,1.655,-.045),(.088,.105,.060),.02);c.ell(H(0,1.545,-.055),(.092,.070,.048),.02)
        for i,(y,w,a) in enumerate(((.045,.15,8),(.115,.135,-14),(.175,.12,20))):c.ell(V(-.24,fl+y,-.06),(w*.9,.032,w*.72),.002,ypr=(a,0,0),box=.005)
        book(c,rh+V(.03,-.01,.05),(.075,.105,.018),(-30,-50,0))
    else:
        dressed(m,coat=.020,sleeve=.026,breech=.02,gap=None);shoes(c,m);N.gown(c,m,nf={'schol':7,'schtoga':9,'schcloak':8}[kind],seed={'schol':97,'schtoga':4,'schcloak':98}[kind],belt={'schol':1.07,'schtoga':1.16,'schcloak':1.05}[kind],amp=.022)
        c.folds(sleeve_folds(m,'L',.012)+sleeve_folds(m,'R',.012),.018)
        if kind!='schtoga':sleeves(c,m,.060,.090 if kind=='schol' else .070)
        c.crisp(1.2,.014,.006)
        if kind=='schol':cloak(c,m,hem=.08,front=(.20,.34),open_=1.05,wide=1.08,seed=5,nf=6,amp=.034,t=.014)
        if kind=='schcloak':
            cloak(c,m,hem=.10,front=(.20,.45),open_=1.35,wide=1.10,seed=11,nf=6,amp=.032,t=.014);w=J['wrist.L'];e=J['lowerarm01.L']
            cloth(c,[[e+V(.05,.06,-.06),e+V(-.01,.07,.02),w*.6+e*.4+V(0,.075,.02),w+V(.03,.07,.03)],[e+V(.09,-.10,-.06),e+V(.05,-.10,.08),w*.6+e*.4+V(.03,-.10,.08),w+V(.03,-.08,.07)],[e+V(.10,-.45,-.05),e+V(.06,-.48,.08),w*.6+e*.4+V(.05,-.52,.07),w+V(.06,-.46,.05)],[e+V(.10,-.72,-.05),e+V(.07,-.78,.07),w*.6+e*.4+V(.06,-.84,.06),w+V(.08,-.74,.04)]],.016,2.4,.026,.012,3)
        if kind=='schtoga':        # mantle: over the left shoulder, across the back, under the right arm and up over the left forearm
            cloak(c,m,hem=.16,front=(.50,.25),open_=1.7,wide=1.06,seed=6,nf=6,amp=.032,t=.014);T=lambda *p:m.trunk([p])[0];w=J['wrist.L'];e=J['lowerarm01.L']
            cloth(c,[[T(-.19,1.12,-.03),T(-.13,1.16,.13),T(.02,1.22,.175),T(.13,1.34,.13),T(.15,1.47,.02)],[T(-.20,1.02,-.03),T(-.14,1.03,.16),T(.02,1.06,.21),T(.15,1.16,.20),T(.20,1.38,.05)],[T(-.21,.80,-.02),T(-.15,.78,.20),T(.02,.80,.25),T(.16,.92,.24),w+V(.02,.06,-.02)],[T(-.21,.50,-.02),T(-.15,.46,.22),T(.02,.46,.27),T(.17,.56,.26),w+V(.07,-.20,-.01)],[T(-.20,.26,-.02),T(-.15,.24,.21),T(.02,.30,.27),T(.17,.40,.25),w+V(.07,-.52,-.02)]],.016,3.6,.024,.014,7,(.35,1.))
        hands(c,m,(7,1,2));shell_head(m,n=110,L=.070,seed=3)
        if kind!='schtoga':beard(c,m,.10 if kind=='schol' else .075,130)
        if kind=='schol':book(c,rh+V(.03,.02,.04))
        if kind=='schcloak':c.tube([rh+V(.0,.05,.0),rh+V(-.02,-.20,.06)],[.026,.026],.003,3);c.ell(m.at('head',(0,1.735,.030)),(.096,.040,.112),.012)
        if kind=='schtoga':c.tube([lh+V(-.10,.0,.03),lh+V(.10,.02,.02)],[.024,.024],.003,3)
    steady(c,fl);hc=m.at('head',(0,1.66,.08));return c.mesh(tris,.16,focus=(tuple(map(float,hc)),.16,1.5))
def seat(cell=.0078,tris=3000):
    """in an arm-chair of stone, a book open on the knee, one foot drawn back"""
    c=Clay((-.50,.28,-.46),(.50,1.90,.80),cell,.03)
    P={'thigh.R':(-.16,-.06,1),'shin.R':(-.02,-1,-.10),'foot.R':(-.16,-.25,1),'thigh.L':(.18,-.02,1),'shin.L':(.05,-1,.22),'foot.L':(.18,-.25,1),'spine':(3,4,0),'neck':(4,0,0),'head':(12,8,0),
       'arm.R':(-.44,-.86,.10),'fore.R':(.28,-.30,.90),'hand.R':(.3,-.5,.8,0),'arm.L':(.44,-.84,.16),'fore.L':(-.30,-.10,.94),'hand.L':(-.4,-.3,.8,0),'curl.L':(20,36,44,48,50),'curl.R':(20,36,44,48,50)}
    m=Man(c,P,sex='male',age='old',muscle='averagemuscle');J=m.j;fl=min(J['foot.L'][1],J['foot.R'][1])-.082;dy=-fl
    dressed(m,coat=.020,sleeve=.026,breech=.02,gap=None);shoes(c,m);c.folds(sleeve_folds(m,'L',.012)+sleeve_folds(m,'R',.012),.018);sleeves(c,m,.060,.080);hem=fl+.10
    c.F=join(c.F,lap(c,m,hem,.020,.06),.03);pleat(c,lambda p:np.stack([p[:,0]*.5,-np.ones(len(p)),.20+0*p[:,0]],1),lambda p:np.clip((fl+.50-p[:,1])*7,0,1)*np.clip((p[:,2]-.10)*8,0,1),.028,.12,.60,5,.2,1.,.45)
    pleat(c,lambda p:np.stack([p[:,0]*.4,-np.ones(len(p)),0*p[:,0]],1),lambda p:np.clip((p[:,1]-fl-.62)*8,0,1)*np.clip((fl+1.12-p[:,1])*8,0,1)*np.clip((p[:,2])*12,0,1),.016,.06,.35,8,.26)
    c.crisp(1.0,.018,.008);T=lambda *p:m.trunk([p])[0]
    for g in(-1,1):cloth(c,[[T(g*.05,1.475,-.06),T(g*.075,1.46,.05),T(g*.085,1.36,.135)],[T(g*.14,1.445,-.08),T(g*.155,1.44,.04),T(g*.15,1.32,.14)],[T(g*.20,1.38,-.10),T(g*.225,1.34,.02),T(g*.19,1.20,.15)],[T(g*.235,1.10,-.12),T(g*.27,1.06,.01),T(g*.215,1.02,.17)],[T(g*.25,.94,-.14),T(g*.29,.90,.02),T(g*.24,.90,.20)]],.015,1.6,.016,.012,5+g)
    kl,kr=J['lowerleg01.L'],J['lowerleg01.R'];yk=(kl[1]+kr[1])/2;zk=max(kl[2],kr[2]);R=lambda y,z,w,b=0.:[V(x*w,y-b*(1-abs(x)),z-.5*b*(1-abs(x))) for x in(-1,-.5,0,.5,1)]
    cloth(c,[R(yk+.24,.155,.15),R(yk+.13,.20,.19),R(yk+.085,zk*.6+.06,.22,.02),R(yk+.07,zk+.03,.24,.05),R(yk-.06,zk+.085,.26,.06),R(yk-.28,zk+.09,.28,.06),R(fl+.06,zk+.10,.31,.05)],.018,4.,.030,.016,3,(.3,1.))
    cloth(c,[[T(-.17,1.02,.06),T(-.10,1.07,.15),T(.02,1.16,.175),T(.11,1.30,.15),T(.15,1.46,.03)],[T(-.19,.96,.05),T(-.12,.97,.19),T(.02,1.0,.21),T(.15,1.12,.19),T(.20,1.38,.04)],[T(-.20,.92,.08),T(-.13,.91,.24),T(.02,.92,.27),T(.17,.96,.25),T(.25,1.15,.05)]],.016,3.,.016,.014,9,(.5,1.))
    y=J['upperleg01.L'][1];slab(c,(0,(fl+y-.10)/2,-.06),(.30,(y-.10-fl)/2,.27),.004);slab(c,(0,y+.20,-.345),(.29,.34,.035),.004);c.ell(V(0,y+.54,-.345),(.17,.10,.035),.004)
    for g in(-1,1):slab(c,(g*.325,y+.17,-.10),(.040,.030,.27),.003);slab(c,(g*.325,(fl+y+.16)/2,.13),(.035,(y+.16-fl)/2,.035),.003);c.tube([V(g*.285,y+.17,.17),V(g*.365,y+.17,.17)],[.05,.05],.003,2)
    hands(c,m,(7,1,2));shell_head(m,n=110,L=.075,seed=3);beard(c,m,.06,110);w=(J['finger3-1.L']+J['finger3-1.R'])/2;c.ell(w+V(-.085,.0,.03),(.085,.014,.12),.003,ypr=(10,18,8),box=.004);c.ell(w+V(.085,.0,.03),(.085,.014,.12),.003,ypr=(-10,18,-8),box=.004)
    slab(c,(0,fl-.03,.12),(.42,.04,.50));c.floor(fl-.065);hc=m.at('head',(0,1.66,.08));M=c.mesh(tris,.16,focus=(tuple(map(float,hc)),.16,1.5))
    for k in('v','lo'):
        if k in M:M[k]=np.asarray(M[k],float)+[0,dy,0]
    print('height',float(np.asarray(M['v'])[:,1].max()));return M
if __name__=='__main__':
    import sys
    for k in(sys.argv[1:] or ['schol','schtoga','schcloak','schcoat','schseat']):save(k,seat() if k=='schseat' else stand(k),os.path.dirname(os.path.abspath(__file__))+'/../../mesh')
