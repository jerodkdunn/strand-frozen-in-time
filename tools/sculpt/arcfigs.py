"""Stucco figures of the Royal Arcade: the draped maiden of the upper piers (racary), and the reclining goddess with two boys of the orange panels (rarelief, and rareliefb its mirror image, 2.5 m by 1.1 m, back at z 0).
python arcfigs.py [names]"""
from vicmem import *
from scholars import *
def cary(cell=.0078,tris=3000):
    c=Clay((-.46,-.08,-.36),(.46,1.98,.46),cell,.03)
    P={'thigh.R':(-.05,-1,.02),'shin.R':(-.01,-1,-.05),'foot.R':(-.2,-.4,1),'thigh.L':(.09,-1,.24),'shin.L':(.0,-1,-.22),'foot.L':(.25,-.45,1),'spine':(3,-3,-3),'neck':(4,4,3),'head':(14,16,4),'arm.R':(-.52,-.80,.20),'fore.R':(.62,.46,.62),'hand.R':(.6,.5,.4,0),'arm.L':(.40,-.90,.10),'fore.L':(-.34,-.66,.64),'hand.L':(-.4,-.7,.5,0),'curl.L':(20,35,38,40,42),'curl.R':(20,35,38,40,42)}
    m=Man(c,P,sex='female',age='young',muscle='averagemuscle');body=m.body.copy();T=lambda *p:m.trunk([p])[0];J=m.j
    c.F=np.minimum(m.pad({3:.006,4:.010,8:.010},.012),body).astype(np.float32);under=c.copy();c.F=np.full_like(under,1e3)
    gown(c,m,.03,1.16,.006,.035,(.003,.026),9,4,cling=([0,40,70,120,240,290,320,360],[.5,.5,.9,1,1,.9,.5,.5]),top=1.30,t=.011,wave=.02);c.F=join(c.F,under,.03)
    cloth(c,[[T(-.19,1.04,-.02),T(-.10,1.00,.13),T(.03,1.03,.16),T(.15,1.12,.10),T(.19,1.20,-.02)],[T(-.21,.92,-.02),T(-.12,.86,.18),T(.03,.86,.20),T(.17,.96,.15),T(.21,1.06,-.02)],[T(-.22,.72,-.02),T(-.13,.58,.20),T(.03,.60,.25),T(.18,.74,.20),T(.23,.86,-.02)],[T(-.23,.50,-.02),T(-.14,.36,.20),T(.03,.40,.27),T(.19,.56,.22),T(.24,.70,-.02)]],.015,3.,.022,.014,7,(.4,1.))
    ribbon(c,[T(.12,1.45,-.05),T(.02,1.50,-.14),T(-.18,1.38,-.15),T(-.27,1.05,-.12),T(-.26,.55,-.08)],.22,.012,2.2,.02,.012,(.2,.2,-1),(.5,.8,1,1,.9),3)
    c.crisp(.9,.018,.008);hands(c,m,(1,2,5,6,7));coif(c,m,(0,1.68,-.09),.036);H=lambda *p:m.at('head',p)
    for i in range(3):c.ell(J['finger3-1.R']+V(-.02+.03*i,.03,.02+.01*(i%2)),(.022,.022,.022),.004)
    fl=min(J['foot.L'][1],J['foot.R'][1])-.075;c.ell((0,fl-.03,.04),(.26,.045,.20),.01,box=.01);c.floor(fl-.065);return c.mesh(tris,.18,focus=(tuple(map(float,H(0,1.66,.08))),.15,1.6))
def panel(cell=.0098,tris=3600,mirror=False):
    c=Clay((-1.28,-.04,-.03),(1.28,1.16,.46),cell,.03);Z=.16
    P={'spine':(4,-10,-6),'neck':(2,-34,0),'hand.R':(-.5,.6,.4,0),'hand.L':(.5,-.6,.5,0),'curl.L':(14,26,28,30,32),'curl.R':(24,50,58,60,62),'foot.L':(-.8,-.5,.3),'foot.R':(-.9,-.3,.3)}
    m=place(c,P,(.36,.93,.03),(-.50,.14,.86),(.05,1,.06),(-.84,.10,.48),(.17,.24,Z),1.0,{'L':(V(.60,.20,Z+.20),(.9,-.5,.1)),'R':(V(-.30,.80,Z+.13),(-.1,-1,.35)),'fL':(V(-.60,.12,Z+.14),(.1,1,.35)),'fR':(V(-.80,.11,Z+.0),(.0,1,.2))},sex='female',age='young',muscle='averagemuscle');b=m.body.copy();T=lambda *p:m.trunk([p])[0]
    c.F=np.minimum(m.pad({4:.014,8:.018,9:.016},.012),b).astype(np.float32);F=np.where(np.isin(m.L,(8,9)),b,np.maximum(b,.06)).astype(np.float32)-.014;G=soft(c,fall(c,F,(-.05,-1,.0),.03,.0),.016);c.F=join(c.F,G,.03)
    for o,r in((0,.030),(.045,.034),(.085,.028)):c.tube([T(-.17,1.00-o,-.02),T(-.08,.97-o,.13),T(.06,.96-o,.14),T(.18,1.0-o,.02)],[r*.7,r,r,r*.7],.014,6,gn=3,gd=.25)
    c.F=np.where(np.abs(c.F)<.05,gaussian_filter(c.F.clip(-.06,.06),1.),c.F).astype(np.float32)
    pleat(c,lambda p:np.stack([-.9+0*p[:,0],-.55-.2*p[:,0],.1+0*p[:,0]],1),lambda p:np.clip((.50-p[:,1])*9,0,1)*np.clip((.22-p[:,0])*8,0,1),.022,.060,.45,4,.28)
    c.crisp(.9,.020,.008);hands(c,m,(1,2,5,6,7,10));bare(c,m,(3,),T(0,1.36,.07),.14);coif(c,m,(0,1.68,-.09),.036)
    for at,sc,up,fr,hf,R,sd in((( -.98,.52,Z),.78,(.20,1,.05),(.80,-.05,.60),(.80,-.5,.3),{'L':(V(-.62,.72,Z+.12),(.1,-1,.4)),'R':(V(-.66,.60,Z+.16),(-.1,-.9,.4)),'fL':(V(-.84,.07,Z+.05),(.7,.2,.6)),'fR':(V(-1.16,.09,Z+.02),(.6,.2,.6))},4),((1.00,.53,Z-.02),.77,(.06,1,.04),(-.34,-.05,.94),(-.1,-.9,.3),{'R':(V(.90,.80,Z+.15),(-.9,-.4,.2)),'L':(V(1.0,.72,Z+.16),(.9,-.4,.2)),'fL':(V(1.10,.07,Z+.03),(.2,.3,.9)),'fR':(V(.92,.07,Z+.06),(-.2,.3,.9))},8)):
        B=c.copy();c.F=np.full_like(B,1e3);k=place(c,{'spine':(0,0,0),'neck':(0,0,0),'curl.L':(20,40,44,46,48),'curl.R':(20,40,44,46,48)},up,fr,(.05*(1 if at[0]>0 else -1),1,0),hf,at,sc,R,sex='male',age='child',muscle='averagemuscle');c.F=(k.body-.013).astype(np.float32);curls(k,70,.055,sd);h=k.trunk([[0,1.0,.0]])[0] if 0 else V(*at)
        ribbon(c,[h+V(-.10,.05,.08),h+V(.02,-.01,.12),h+V(.11,-.08,.06)],.09,.011,1.6,.012,.012,(0,.4,1),(1,1,.8),sd);c.F=np.minimum(c.F,B)
    c.tube([V(-.60,.70,Z+.13)+V(math.cos(a)*.095,.095+math.sin(a)*.095,0) for a in np.linspace(0,6.283,24)],.022,.004,2,gn=5,gd=.3)
    c.tube([V(-.24,.34,Z+.10),V(-.30,.80,Z+.14),V(-.33,1.02,Z+.14)],.014,.004,2);c.ell((-.335,1.04,Z+.14),(.05,.035,.03),.01);c.ell((-.345,1.08,Z+.14),(.018,.04,.018),.008);[c.ell((-.10+.05*q,1.0+.02*q*q,.05),(.045,.02,.03),.01,rot=None) if 0 else c.ell((-.10+.05*q,1.0+.02*abs(q),.05),(.045,.022,.03),.01) for q in(-1,0,1)]
    for x,y,r in((-.95,.02,.10),(-.5,.0,.13),(-.1,.0,.14),(.3,.0,.17),(.7,.0,.15),(1.05,.02,.12)):c.ell((x,y,.10),(.22,r*.6,.16),.03)
    if mirror:c.F=c.F[::-1].copy()
    return c.mesh(tris,.25)
def term(cell=.0052,tris=3000):
    """the bearded, helmeted bust on the brackets of the Piccadilly front, cut square under the breast and at the shoulders; life size, y from 0"""
    c=Clay((-.34,1.12,-.22),(.34,1.95,.26),cell,.02);P={'arm.R':(-.20,-1,-.02),'fore.R':(0,-1,0),'arm.L':(.20,-1,-.02),'fore.L':(0,-1,0),'spine':(0,0,0),'neck':(8,6,0),'head':(14,9,0)}
    m=Man(c,P,sex='male',age='old',muscle='maxmuscle');x,y,z=m.I[...,0],m.I[...,1],m.I[...,2];F=m.body-.006;cut=np.maximum(np.maximum(1.17-y,np.abs(x)-.225),-z-.10);c.F=np.maximum(F,cut).astype(np.float32)
    w=np.maximum(np.maximum(np.abs(x)-.225,np.abs(y-1.205)-.035),np.maximum(z-.135,-z-.10));c.F=join(c.F,w.astype(np.float32),.006);face(c,m,1.);H=lambda *p:m.at('head',p)
    beard(c,m,.085,150);R=m.G['head'];q=lambda *p:H(*p)
    c.ell(H(0,1.745,-.008),(.098,.098,.118),.006);a=np.linspace(0,2*np.pi,30);c.tube([H(math.sin(t)*.108,1.735+.010*math.cos(t),-.008+math.cos(t)*(.128+.020*max(0,math.cos(t)))) for t in a],[.014]*30,.003,2);c.tube([H(0,1.745+.104*math.cos(t),-.008-.122*math.sin(t)) for t in np.linspace(-1.1,1.7,9)],[.010]*9,.006,3)
    for g in(-1,1):c.ell(H(g*.088,1.66,-.02),(.014,.050,.040),.008)
    c.crisp(1.1,.012,.006);f=H(0,1.67,.08)-V(0,1.17,0);c.lo=c.lo-V(0,1.17,0);return c.mesh(tris,.2,focus=(tuple(map(float,f)),.16,1.6))
def boys(cell=.0088,tris=2200,mirror=False):
    """a youth lying on the scroll, arm akimbo and looking down, with a small child before him; 1.1 m wide, back at z 0"""
    c=Clay((-.72,-.34,-.04),(.66,.66,.48),cell,.03);Z=.17
    m=place(c,{'spine':(6,0,0),'neck':(6,0,0),'curl.L':(14,26,28,30,32),'curl.R':(14,26,28,30,32)},(.93,.30,.14),(.22,-.55,.80),(.45,.86,.20),(.40,-.42,.80),(-.20,.20,Z),.80,{'R':(V(-.30,.13,Z+.20),(-.5,.9,.1)),'L':(V(.10,.02,Z+.16),(.2,-.8,.5)),'fR':(V(-.66,-.20,Z+.02),(.0,-.3,1)),'fL':(V(-.50,-.28,Z+.06),(.1,-.3,1))},sex='male',age='young',muscle='averagemuscle');c.F=(m.body-.006).astype(np.float32);hands(c,m,(1,2,5,6,7));curls(m,80,.045,5)
    B=c.copy();c.F=np.full_like(B,1e3);k=place(c,{'spine':(4,0,0),'neck':(0,0,0),'curl.L':(20,40,44,46,48),'curl.R':(20,40,44,46,48)},(-.10,1,.05),(-.45,-.05,.9),(0,1,.05),(-.7,-.2,.7),(.47,.07,Z),.60,{'R':(V(.28,.02,Z+.16),(-.3,-.8,.4)),'L':(V(.50,.04,Z+.20),(.8,-.5,.3)),'fL':(V(.52,-.22,Z+.08),(.1,.6,.8)),'fR':(V(.34,-.22,Z+.10),(-.3,.6,.8))},sex='male',age='child',muscle='averagemuscle');c.F=(k.body-.012).astype(np.float32);curls(k,60,.045,3);c.F=np.minimum(c.F,B)
    cloth(c,[[V(-.34,.22,Z+.02),V(-.30,.16,Z+.17),V(-.18,.04,Z+.19)],[V(-.44,.10,Z+.02),V(-.42,.02,Z+.18),V(-.26,-.08,Z+.20)],[V(-.62,-.06,Z),V(-.58,-.14,Z+.15),V(-.40,-.24,Z+.16)]],.016,2.4,.024,.014,5)
    if mirror:c.F=c.F[::-1].copy();c.lo=np.array([-(c.lo[0]+(c.n[0]-1)*c.c),c.lo[1],c.lo[2]])
    return c.mesh(tris,.22)
if __name__=='__main__':
    import sys
    f={'racary':cary,'rarelief':panel,'rareliefb':lambda:panel(mirror=True),'arcterm':term,'arcboy':boys,'arcboyb':lambda:boys(mirror=True)}
    for k in(sys.argv[1:] or f):save(k,f[k](),os.path.dirname(os.path.abspath(__file__))+'/../../mesh')
