"""Chantrey's George IV: a horse at rest with all four feet down, the king bareback in a long cloak, no stirrups."""
from dress import *
from horse import *
def shift(L,dz,mx=1):return [((a[0]+dz,a[1]),(b[0]+dz,b[1]),x*mx,w) for a,b,x,w in L]
REST=dict(FL=shift(CHARLES['FL'],.03),FR=shift(CHARLES['FL'],-.05,-1),HL=shift(CHARLES['HR'],.07,-1),HR=shift(CHARLES['HR'],-.02),tail=[(p[0],p[1] if p[1]>.5 else .42,p[2]) for p in CHARLES['tail']])
def george(cell=.0066,tris=22000):
    c=Clay((-.62,-.05,-1.38),(.62,2.98,1.42),cell,.05);horse(c,REST,mane='long');bridle(c);H=c.copy()
    sc=1.12;P={'thigh.L':(.74,-.62,.55),'shin.L':(.05,-1,-.10),'foot.L':(.15,-.55,.9),'thigh.R':(-.74,-.62,.55),'shin.R':(-.05,-1,-.10),'foot.R':(-.15,-.55,.9),'spine':(0,2,0),'neck':(0,0,0),'head':(0,0,0),'arm.L':(.36,-.92,.10),'fore.L':(-.45,-.18,.88),'hand.L':(-.3,-.3,.9,0),'arm.R':(-.46,-.88,-.05),'fore.R':(-.05,-.35,.94),'hand.R':(0,-.1,1,0),'curl.L':(20,60,62,64,66),'curl.R':(20,58,60,62,64)}
    sh=dict(sex='male',age='young',muscle='averagemuscle',more={'cheek-volume-incr':.8,'measure-waist-circ-incr':.4,'head-age-incr':.2});m=Man(c,P,scale=sc,at=(0,1.0,-.02),**sh);dy=1.80-(m.at('root',(0,.86,-.03))[1]);m=Man(c,P,scale=sc,at=(0,1.0+dy,-.02),**sh);J=m.j;c.F=np.full_like(H,1e3)
    dressed(m,coat=.013,breech=.007,boot=.010,shoe=.012,gap=None);c.folds(sleeve_folds(m,'L',.007)+sleeve_folds(m,'R',.007)+[(J['upperleg01.'+s]*.4+J['lowerleg01.'+s]*.6,.13,(1,.3,.3),.005) for s in'LR'],.017);c.crisp(1.1,.015,.006)
    for s in'LR':k=J['lowerleg01.'+s];d=J['foot.'+s]-k;d/=np.linalg.norm(d);ring(c,k+d*.04,d,.074,.008,.004);ring(c,k+d*.075,d,.070,.005,.003);cuff(m,s,2)
    for s in'LR':a=J['foot.'+s];t=J['toe1-1.'+s]-a;t/=np.linalg.norm(t);c.tube([a-t*.03,a+t*.05,a+t*.13,a+t*.21],[.052,.050,.046,.028],.02,5)
    for i in range(6):
        y=1.37-.045*i;P_=[(g*x,y+.010*abs(g),.17) for g,x in((-1,.075),(0,0),(1,.075))];m.line(P_,.012,.006)
    buttons(m,[(.080,1.37-.045*i,.16) for i in range(6)],.010);collar(m,.045,.060,.10,3)
    for s in'LR':epaulette(m,s,.056,18)
    c.F=np.minimum(c.F,H);cloak(c,m,hem=0,front=(.10,.10),open_=1.45,wide=1.12,seed=5,nf=7,amp=.030,t=.013,y0=1.32)
    o=m.at('neck01',(0,1.452,.085));c.tube([m.trunk([[g*.115,1.425,.075]])[0] for g in(-1,-.4,.4,1)],.012,.004,5);[c.ell(m.trunk([[g*.115,1.425,.082]])[0],(.022,.022,.014),.003) for g in(-1,1)]
    hands(c,m,(7,1,2));shell_head(m,n=170,L=.060,seed=12,flick=1.5)
    hL=J['wrist.L']+(J['finger3-1.L']-J['wrist.L'])*.9;hR=J['wrist.R']+(J['finger3-1.R']-J['wrist.R'])*.9;d=V(.25,.35,.9);d/=np.linalg.norm(d);c.tube([hR-d*.10,hR+d*.26],[.019,.019],.003,2)
    for s in(-1,1):c.wire([(s*.070,1.835,1.145),(s*.15,1.82,1.03),(s*.235,1.90,.80),(s*.16,2.04,.52),hL+V(s*.012,-.02,0)],.010,6,5)
    c.ell((0,-.03,-.03),(.42,.05,1.12),.008,box=.02);c.floor(-.04);hc=m.at('head',(0,1.66,.08));return c.mesh(tris,.22,focus=[(tuple(map(float,hc)),.18,2.1),((0,2.12,1.12),.28,1.35)])
if __name__=='__main__':save('george',george(),sys.argv[1],.018)
