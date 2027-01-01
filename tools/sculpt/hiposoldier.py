"""The helmeted guards on the parapet of the London Hippodrome, beside the corner tower: a Roman soldier in crested helmet, moulded cuirass and kilt of
straps, spear upright in the right hand, oval shield grounded at his left. Feet at y 0 on a small plinth, facing +z. python hiposoldier.py <outdir>"""
from hippochariot import *
def soldier():
    c=Clay((-.62,-.075,-.42),(.62,2.10,.46),.0068,.02)
    P={'thigh.R':(-.11,-1,.02),'shin.R':(-.06,-1,-.06),'foot.R':(-.42,-.16,1),'thigh.L':(.16,-1,.16),'shin.L':(.10,-1,-.20),'foot.L':(.42,-.16,1),'spine':(0,-2,2),'neck':(4,-2,0),'head':(14,-2,0),
       'arm.R':(-.62,-.72,.16),'fore.R':(-.20,.72,.66),'hand.R':(0,.55,.75,10),'arm.L':(.42,-.90,.04),'fore.L':(.22,-.90,.36),'hand.L':(.05,-.9,.3,0),'curl.L':(40,50,55,55,50),'curl.R':(40,76,80,78,74)}
    m=Man(c,P,scale=1.,at=(0,0,0),age='young',muscle='maxmuscle');J=m.j;c.F=np.minimum(c.F,m.body);print({k:J[k].round(2) for k in('wrist.L','wrist.R','foot.L','foot.R','head')})
    # cuirass moulded to the chest, its edge, straps at shoulder and hip
    c.F=np.minimum(c.F,np.where((m.I[...,1]>.99)&(m.I[...,1]<1.44)&np.isin(m.L,(2,3,4,5,8)),m.pad({2:.0,3:.022,4:.024,5:.0,8:.02},.010),1e3)).astype(np.float32)
    for g in(-1,1):
        c.ell(m.trunk([[g*.070,1.315,.118]])[0],(.078,.055,.030),.016);c.score(m.trunk([[g*.014,1.262,.150],[g*.075,1.250,.145],[g*.135,1.29,.10]]),.012,.008,.004)
        for y in(1.19,1.13,1.07):c.ell(m.trunk([[g*.036,y,.122]])[0],(.030,.026,.016),.008)
    c.score(m.trunk([[0,1.33,.15],[0,1.2,.15],[0,1.05,.15]]),.012,.008,.004)
    a=np.linspace(0,2*np.pi,40);b=m.trunk([[math.sin(t)*.172,1.02-.035*max(0,math.cos(t))**3,.012+math.cos(t)*.140] for t in a]);c.tube(b,.014,.002,1)
    b2=m.trunk([[math.sin(t)*.180,1.235,.004+math.cos(t)*.150] for t in a]);tunic(c,m,waist=1.00,hem=.58,nf=12,amp=.010,flare=.24,top=False,t=.007)
    for tier,(y1,N,L,r0) in enumerate(((1.00,20,.30,.032),(1.00,20,.17,.046))):
        for i in range(N):
            t=2*np.pi*(i+.5*tier)/N;f=lambda q:m.trunk([[math.sin(t)*(.160*(1+.30*q)+r0),max(y1-L*q,.95),.012+math.cos(t)*(.122*(1+.32*q)+r0)]])[0]+V(0,min(0,y1-L*q-.95),0);X_=V(math.cos(t),0,-math.sin(t));S=np.array([[f(q)+X_*s*.021 for q in np.linspace(0,1,8)] for s in(-1,0,1)]);c.sheet(S,.0065,.001);e=f(.97);c.ell(e,(.014,.014,.014),.002)
    for g,sd in((1,'L'),(-1,'R')):
        sh=J['upperarm01.'+sd];el=J['lowerarm01.'+sd];ax=unit(el-sh)
        for i in range(9):
            t=-1.9+3.8*i/8;o=unit(np.cross(ax,(0,0,1)));o2=np.cross(ax,o);d=(o*math.cos(t)*(-g if (o[0]*g<0) else g)+o2*math.sin(t));c.tube([sh+d*.050+V(0,.035,0),sh+ax*.06+d*.076,sh+ax*.15+d*.072],[.015,.018,.014],.002,3,flat=.5,axis=d)
        c.ell(sh+V(g*.005,.035,0),(.072,.050,.075),.010)
        k=J['lowerleg01.'+sd];an=J['foot.'+sd];ax=unit(an-k)   # greaves
        c.tube([k+V(0,.045,.022),k+V(0,-.01,.022),k*.6+an*.4+V(0,0,.016),k*.15+an*.85+V(0,0,.014)],[.052,.060,.053,.038],.006,4);c.cut('tube',[k+V(g*.03,.03,.080),k+V(0,-.005,.088),k+V(-g*.03,.03,.080)],.005,.003,3);ring(c,an*.9+k*.1,ax,.047,.008)
    # helmet: bowl, brow plate, cheek pieces, neck guard, horsehair crest
    H=lambda x,y,z:m.at('head',(x,y,z));hd=H(0,1.665,-.012);R=m.G['head'];keep=(c.off.copy(),c.R.copy());c.frame(hd,R);c.ell((0,.030,.006),(.094,.104,.122),.004);c.cut('ell',(0,-.052,.105),(.066,.075,.060),.004);c.frame(*keep)
    c.tube(spline(np.array([H(-.094,1.672,-.01),H(-.074,1.692,.070),H(0,1.716,.122),H(.074,1.692,.070),H(.094,1.672,-.01)]),7),.014,.002,1,flat=.6,axis=R[:,1]);c.tube(spline(np.array([H(-.060,1.700,.098),H(0,1.722,.142),H(.060,1.700,.098)]),7),.009,.006,1)
    for g in(-1,1):S=np.array([[H(g*(.090-.004*v_-.030*u*v_),1.670-.105*v_,.005+.062*u+.022*v_) for v_ in np.linspace(0,1,7)] for u in np.linspace(0,1,5)]);c.sheet(S,.007,.002)
    S=np.array([[H(.100*math.sin(t),1.625-.035*v_,-.020-math.cos(t)*(.108+.045*v_)) for v_ in np.linspace(0,1,5)] for t in np.linspace(-1.2,1.2,15)]);c.sheet(S,.007,.002)
    arc=lambda t,r:H(0,1.690+math.sin(t)*r,-.015+math.cos(t)*r*1.08);T=np.linspace(.75,3.75,30);c.tube([arc(t,.113) for t in T],.013,.003,1)
    for s in(-.011,.0,.011):
        for i,t in enumerate(np.linspace(.62,3.95,40)):L=.085+.045*math.sin((t-.62)/3.3*math.pi)+.05*max(0,t-3.2);o=arc(t,.116)+R@V(s,0,0);e=arc(t+.13+(.10 if t>3 else 0),.116+L)+R@V(s*1.6,0,0);c.tube([o,o*.5+e*.5+R@V(s*.4,0,0),e],[.0085,.0095,.004],.001,2)
    # short cloak behind, caught at the shoulders
    nu,nv=71,50;S=np.zeros((nu,nv,3))
    for i in range(nu):
        u=i/(nu-1)*2-1;s0=m.trunk([[u*.205,1.445-.02*u*u,-.095+.09*u*u]])[0]
        for j in range(nv):q=j/(nv-1);k=.005+.026*q**.7;S[i,j]=s0+V(u*.10*q,-.86*q,-.10*q**.8-.03)+V(.3*k*math.cos(u*13),0,k*(math.sin(u*13+1.5*q)+.4*math.sin(u*23-2*q)))
    c.sheet(S,.009,.004)
    for g in(-1,1):c.ell(m.trunk([[g*.165,1.43,.045]])[0],(.024,.024,.016),.003)
    # spear, and the shield grounded beside him
    hR=J['wrist.R']+unit(J['wrist.R']-J['lowerarm01.R'])*.085;ax=unit(V(-.02,1,-.02));A=hR-ax*(hR[1]-.0);B=hR+ax*(1.90-hR[1]);c.tube([A,hR,B],[.016,.016,.013],.002,3);q=B;c.tube([q-ax*.01,q+ax*.05,q+ax*.11,q+ax*.19],[.014,.030,.022,.003],.002,4,flat=.45,axis=V(0,0,1))
    o=V(.43,.505,.13);Rk=rot(24,-3,0);keep=(c.off.copy(),c.R.copy());c.frame(o,Rk)
    nu,nv=49,13;S=np.zeros((nu,nv,3))
    for i in range(nu):
        t=2*np.pi*i/(nu-1)
        for j in range(nv):r=j/(nv-1);S[i,j]=(math.cos(t)*.235*r,math.sin(t)*.480*r,.075*(1-r*r))
    c.sheet(S,.011,.002);c.tube([S[i,-1] for i in range(nu)],.019,.002,1);c.ell((0,0,.080),(.058,.058,.045),.004);ring(c,V(0,0,.072),V(0,0,1),.085,.009)
    for k in range(8):
        t=k*math.pi/4+.39;e=V(math.cos(t)*.235,math.sin(t)*.48,0);c.tube([e*.36+V(0,0,.072),e*.6+V(0,0,.058),e*.86+V(0,0,.026)],[.008,.020,.004],.002,4)
    c.frame(*keep);hL=J['wrist.L'];c.tube([hL+V(.0,-.06,.02),hL+V(.05,-.10,.06)],.03,.006,2)
    c.ell((.03,-.035,.03),(.54,.036,.34),.003,box=.008);c.crisp(.8,.014,.005);return c,H(0,1.66,.07)
if __name__=='__main__':
    import time;T0=time.time();c,h=soldier();m=c.mesh(16000,.3,focus=[(tuple(map(float,h)),.17,1.5)]);save('hiposoldier',m,sys.argv[1] if len(sys.argv)>1 else '../../mesh',.02);print(len(m['f']),time.time()-T0)
