"""The water nymphs of the Italian Gardens (John Thomas's workshop, 1862, Portland stone): seated on a rock by the pier, bare to the hips, tipping a wide-mouthed jar into the basin.
Pose read off one street photograph of the pair (refs/i5.jpg). Axes: x to her left, y up from the top of the rock, z the way she faces. The second of the pair is her mirror image."""
import sys
from vicmem import *
def waves(c,m,n=10):
    """hair parted in the middle and drawn back in waves over the ears"""
    H=lambda *p:m.at('head',p);s=m.s*m.fit[2]
    for g in(-1,1):
        for i in range(n):u=i/(n-1);c.tube([H(g*.003,1.758+.030*min(1,u*3)-.02*max(0,u-.5),.104-.15*u),H(g*.034,1.738+.030*u,.112-.15*u),H(g*.068,1.700+.022*u,.082-.125*u),H(g*.085,1.655+.015*u,.040-.080*u),H(g*.082,1.615+.01*u,.000-.055*u),H(g*.055,1.605,-.060-.02*u)],np.array([.006,.011,.0125,.012,.010,.006])*s,.002,4,gn=3,gd=.34,gp=i)
TAU=2*math.pi;PI_=math.pi
FEM=dict(sex='female',age='young',muscle='averagemuscle')
c=Clay((-.62,-.52,-.48),(.62,1.14,.86),.0075,.03);S=1.0
P={'spine':(0,-10,0),'neck':(0,-8,0),'foot.L':(.1,-.6,.8),'foot.R':(-.1,-.6,.8),'curl.L':(14,22,26,28,30),'curl.R':(20,34,40,42,44),'hand.R':(.45,-.10,.85,0),'hand.L':(-.35,-.1,.9,0)}
R={'R':(V(-.075,.375,.385),(-.85,-.5,-.1)),'L':(V(.17,.19,.24),(.85,-.4,-.3)),'fL':(V(.13,-.38,.42),(.15,.4,1)),'fR':(V(-.13,-.40,.30),(-.15,.4,1))}
m=place(c,P,(.03,1,.20),(.05,-.05,1),(.06,.93,.34),(.10,-.42,.90),V(0,.10,-.04),S,R,**FEM);J=m.j;body=m.body;T=lambda *p:m.trunk([p])[0];H=lambda *p:m.at('head',p)
print({k:np.round(J[k],2) for k in('lowerleg01.L','lowerleg01.R','wrist.L','wrist.R','eye.L','upperarm01.R')})
kL,kR=J['lowerleg01.L'],J['lowerleg01.R'];c.F=body.copy()
# the rock
B=fresh(c);slab(c,(0,-.27,-.10),(.30,.25,.24),.05);g=np.random.default_rng(5)
for i in range(26):a=g.uniform(0,TAU);r=g.uniform(.22,.36);c.ell((r*math.sin(a),g.uniform(-.50,-.12),-.08+r*.85*math.cos(a)),(g.uniform(.07,.13),g.uniform(.05,.10),g.uniform(.07,.12)),.03,(g.uniform(-40,40),g.uniform(-25,25),0))
add(c,B)
# cloth over the hips and lap, falling between and outside the legs
c.F=join(c.F,lap(c,m,-.47,.016,.08),.03)
a,b=kL,kR;y=lambda p,dx,dy,dz:tuple(p+V(dx,dy,dz));mid=(a+b)/2
rows=[[(-.25,.07,-.06),(-.13,.16,.02),(0,.13,.05),(.13,.16,.02),(.25,.07,-.06)],
      [(b[0]-.13,b[1]-.02,.14),y(b,0,.090,-.15),(mid[0],mid[1]+.01,.16),y(a,0,.090,-.15),(a[0]+.13,a[1]-.02,.14)],
      [y(b,-.14,-.05,-.05),y(b,-.01,.050,.055),y(mid,0,-.07,.020),y(a,.01,.050,.055),y(a,.14,-.05,-.05)],
      [(b[0]-.16,-.20,b[2]-.03),(b[0]-.01,-.16,b[2]+.08),(mid[0],-.20,mid[2]+.04),(a[0]+.01,-.16,a[2]+.09),(a[0]+.17,-.20,a[2]-.02)],
      [(b[0]-.18,-.44,b[2]-.06),(b[0]-.01,-.36,b[2]+.08),(mid[0],-.42,mid[2]+.06),(a[0]+.01,-.36,a[2]+.10),(a[0]+.19,-.45,a[2]-.04)]]
cloth(c,np.array(rows,float)+[0,-.03,-.035],.040,0,0,.03,3);cloth(c,np.array(rows,float),.018,0,0,.03,3)
for s_ in(-1,1):cloth(c,[[(s_*.20,.13,-.16),(s_*.25,.10,-.02),(s_*.27,.04,.14)],[(s_*.27,-.08,-.22),(s_*.33,-.10,-.02),(s_*.32,-.12,.16)],[(s_*.30,-.30,-.24),(s_*.37,-.32,-.02),(s_*.35,-.34,.18)],[(s_*.31,-.48,-.25),(s_*.39,-.50,-.02),(s_*.37,-.50,.20)]],.018,3.2,.030,.014,5+s_,(.4,1.))
# and behind her, over the rock
cloth(c,[[(-.20,.10,-.13),(0,.11,-.19),(.20,.10,-.13)],[(-.25,-.02,-.24),(0,-.02,-.30),(.25,-.02,-.24)],[(-.30,-.26,-.34),(0,-.26,-.38),(.30,-.26,-.34)],[(-.31,-.50,-.36),(0,-.50,-.40),(.31,-.50,-.36)]],.035,4.,.022,.03,8)
calm(c,.9)
pleat(c,lambda p:np.stack([p[:,0]*.55-.25,-np.ones(len(p)),.12+0*p[:,0]],1),lambda p:np.clip((.02-p[:,1])*9,0,1)*np.clip((p[:,2]-.02)*8,.35,1),.026,.100,.60,11,.22,1.,.45)
pleat(c,lambda p:np.stack([np.sign(p[:,0])*.6+p[:,0],-.35*np.ones(len(p)),np.ones(len(p))*.9],1),lambda p:np.clip((p[:,1]-.0)*12,0,1)*np.clip((.20-p[:,1])*12,0,1)*np.clip((p[:,2]-.0)*8,0,1),.014,.060,.40,5,.3)
c.crisp(.8,.020,.008)
keep_=c.F.copy();bare(c,m,(1,2,3,5,6));YY=m.I[...,1];k_=np.clip((YY-.10)/.05,0,1);c.F=(keep_*(1-k_)+c.F*k_).astype(np.float32);# the twisted roll of cloth about the hips
hipr=[T(math.sin(q)*.150,.945+.030*math.cos(q),-.002+math.cos(q)*.112) for q in np.linspace(0,TAU,30)]
for k_ in range(3):c.tube([p+V(0,.018*math.sin(i*.9+k_*2.1),.0)+.016*V(math.sin(i*.9+k_*2.1)*.3,0,math.cos(i*.9+k_*2.1)) for i,p in enumerate(hipr)],.019,.022,2)
# the jar: a round belly on her lap, its mouth flaring out and down over the water
j0=V(.05,.205,.19);n0=V(-.01,.285,.37);mo=V(-.03,.225,.53);d=V(-.05,-.55,.9);d/=np.linalg.norm(d);u1=V(1,0,.05);u1-=d*(u1@d);u1/=np.linalg.norm(u1);u2=np.cross(d,u1)
BJ=fresh(c);c.tube([j0+V(.02,-.03,-.08),j0,j0*.55+n0*.45,n0,n0*.45+mo*.55+V(0,.012,0),mo],[.070,.108,.090,.060,.080,.118],.004,8);c.cut('tube',[n0*.5+mo*.5,mo,mo+d*.12],[.050,.100,.15],.004,6)
c.tube([mo+d*.012+.114*(u1*math.cos(q)+u2*math.sin(q)) for q in np.linspace(0,TAU,40)],.009,.003,2);add(c,BJ)
hands(c,m,(7,))
# the hair drawn back in waves to a knot, one lock on the nape
face(c,m,1.1);s=m.s*m.fit[2]
# the mass of the hair first: a close cap, its edge low on the brow and over the ears
HC=fresh(c);c.frame(H(0,1.700,-.014),m.G['head']);c.ell((0,.012*s,-.004*s),(.088*s,.088*s,.106*s),.004);c.cut('ell',(0,-.050*s,.100*s),(.072*s,.086*s,.090*s),.012);c.cut('ell',(0,-.120*s,0),(.14*s,.075*s,.16*s),.012);c.frame();c.F=join(HC,c.F,.012)
waves(c,m,11);coif(c,m,(0,1.672,-.112),.044,16)
c.tube([H(.01,1.63,-.10),H(.03,1.57,-.085),H(.02,1.51,-.085),H(.03,1.46,-.075)],[.014,.013,.010,.005],.006,4,gn=3,gd=.3)
M=c.mesh(60000,.35,focus=(tuple(map(float,H(0,1.66,.06))),.14,1.8));W=os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../mesh'));save('italnymph',M,W)
import numpy as np   # the second of the pair: the same figure seen in a mirror
p=W+'/italnymph.npz';z=dict(np.load(p));F=z['F'];lo=z['lo'].copy();q=float(z['c'])
for k in('v','n','vf','nf'):z[k]=z[k]*np.array([-1,1,1],np.float32)
z['f']=z['f'][:,::-1];lo[0]=-(lo[0]+(F.shape[0]-1)*q);z['lo']=lo;z['F']=F[::-1];np.savez(W+'/italnymphr.npz',**z)
