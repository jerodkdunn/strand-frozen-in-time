"""Earth and Water (Charles Wheeler, Portland stone), the two colossal reclining women beside the north door of the Ministry of Defence.
Only street photographs from Whitehall show them, so what is known is the outline: the trunk rising at the street end with the head turned out over the road, one arm behind as a prop,
the other laid along the lifted knee, daylight under the arm, between thigh and breast and below the knee, and the far foot sliding to the wall end of the block. The rest is studied from the life.
Axes: x to her left, y up from the top of the block, z toward her feet (the building). The second is the mirror of the first with her hair let down."""
import sys
from vicmem import *
PI2=2*math.pi;W=os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../mesh'))
CELL=float(sys.argv[2]) if len(sys.argv)>2 else .0072;which=sys.argv[1] if len(sys.argv)>1 else 'earth'
FEM=dict(sex='female',age='young',muscle='averagemuscle',more={'universal-female-young-maxmuscle-averageweight':.45,'universal-female-young-averagemuscle-averageweight':-.45})
c=Clay((-.56,-.08,-.62),(.50,1.06,.94),CELL,.03)
P={'fore.R':(.2,.1,1,float(os.environ.get('TW','-80'))),'spine':(-14,2,4),'neck':(-10,0,0),'foot.L':(-.05,-.30,.95),'foot.R':(.80,-.35,.45),'curl.L':(8,14,16,18,20),'curl.R':(10,22,26,28,30),'hand.R':(.25,-.35,.85,0),'hand.L':(.30,-.35,-.85,0)}
R={'R':(V(.060,.560,.185),(-.75,-.50,-.05)),'L':(V(.16,.13,-.375),(.75,.1,-.5)),'fR':(V(.015,.085,.300),(-.95,.38,.35)),'fL':(V(.115,.09,.375),(.12,1,.20))}
m=place(c,P,(-.02,.86,-.50),(-.42,.22,.82),(-.10,1,-.10),(-.86,-.02,.40),V(.0,.190,.0),1.,R,**FEM);J=m.j
print({k:np.round(J[k],2).tolist() for k in('lowerleg01.L','lowerleg01.R','wrist.L','wrist.R','eye.L','foot.L','foot.R','upperarm01.L','upperarm01.R')})
c.F=m.pad({k:(0 if k in(1,7) else .016) for k in range(16)});H=lambda *p:m.at('head',p);s=m.s*m.fit[2]
# planes laid on with the chisel: the trunk and limbs kept broad, creases cut where flesh meets flesh
c.crisp(1.0,.022,.010);hands(c,m,(7,));face(c,m,.9)
# hair: a close cap in waves, gathered at the nape
HC=fresh(c);c.frame(H(0,1.700,-.014),m.G['head']);c.ell((0,.012*s,-.004*s),(.098*s,.096*s,.118*s),.004);c.cut('ell',(0,-.050*s,.100*s),(.072*s,.086*s,.090*s),.012);c.cut('ell',(0,-.120*s,0),(.14*s,.075*s,.16*s),.012);c.frame();c.F=join(HC,c.F,.012)
for g in(-1,1):
    for i in range(11):u=i/10;c.tube([H(g*.003,1.758+.030*min(1,u*3)-.02*max(0,u-.5),.104-.15*u),H(g*.034,1.738+.030*u,.112-.15*u),H(g*.068,1.700+.022*u,.082-.125*u),H(g*.085,1.655+.015*u,.040-.080*u),H(g*.082,1.615+.01*u,.000-.055*u),H(g*.055,1.605,-.060-.02*u)],np.array([.006,.011,.0125,.012,.010,.006])*s,.002,4,gn=3,gd=.34,gp=i)
coif(c,m,(0,1.650,-.125),.066,16)
if which=='water':
    TT=lambda *p:m.trunk([p])[0];hb=fresh(c)
    for i in range(11):
        a=(i-5)*.014;c.tube([H(a*.7,1.655,-.112),H(a*1.1,1.57,-.095),TT(a*1.2,1.47,-.062),TT(a*1.5+.008*math.sin(i*3),1.38,-.098),TT(a*1.7,1.28,-.108),TT(a*1.8+.008*math.sin(i*2),1.19+.03*math.sin(i*5),-.090)],[.014,.018,.020,.020,.017,.005],.006,6,gn=3,gd=.30,gp=i)
    c.F=join(hb,c.F,.012)
# the block she lies on, and the swell of stone left under thigh and hand
B=fresh(c);slab(c,(-.005,-.030,.0),(.218,.030,.450),.004);add(c,B)
B=fresh(c)
for p,r in(((.0,.02,-.05),(.18,.15,.18)),((-.14,.0,.20),(.12,.07,.17)),((.145,.02,-.385),(.085,.125,.072)),((.10,.01,-.33),(.14,.07,.12)),((-.06,.0,.30),(.16,.05,.20)),((.12,.0,.43),(.10,.055,.09))):c.ell(p,r,.03)
c.F=join(c.F,np.maximum(B,-(m.I[...,1]+.04)),.03) if 0 else join(c.F,B,.035)
# drapery: a fall of cloth under the hips and over the block's edge
def dr(x0,x1,z0,z1,g,sd):cloth(c,[[(x0,.05,z0),(x0,.055,(z0+z1)/2),(x0,.05,z1)],[(x1,.012,z0-.02),(x1,.022,(z0+z1)/2),(x1,.012,z1+.02)],[(x1+g*.022,-.055,z0-.04),(x1+g*.03,-.055,(z0+z1)/2),(x1+g*.022,-.055,z1+.04)]],.014,5,.016,.010,sd,(.4,1.))
dr(-.10,-.262,-.18,.14,-1,3)
if which=='water':dr(.08,.245,-.05,.30,1,5)
T=lambda *p:m.trunk([p])[0];kL,kR=J['lowerleg01.L'],J['lowerleg01.R'];hL,hR=J['upperleg01.L'],J['upperleg01.R'];on=lambda h,k,t,o:tuple(h*(1-t)+k*t+V(*o))
low=lambda x,z,y=.035:(x,y,z)
cloth(c,[[low(hR[0]-.20,hR[2]-.06),on(hR,kR,.02,(-.125,.03,-.02)),on(hR,kR,.10,(-.01,.100,-.03)),tuple((hL+hR)/2+V(0,.090,.055)),on(hL,kL,.10,(.01,.100,-.02)),on(hL,kL,.02,(.13,.03,-.02)),low(hL[0]+.17,hL[2]-.05)],
  [low(hR[0]-.21,hR[2]+.06),on(hR,kR,.25,(-.125,-.02,.01)),on(hR,kR,.30,(-.005,.094,-.035)),tuple((hL+hR)/2+V(0,.035,.15)),on(hL,kL,.36,(.0,.094,-.01)),on(hL,kL,.30,(.125,.0,.0)),low(hL[0]+.18,hL[2]+.10)],
  [low(hR[0]-.20,hR[2]+.17),on(hR,kR,.40,(-.12,-.10,.04)),on(hR,kR,.50,(.045,.046,.02)),tuple((hL+hR)/2+V(0,-.03,.24)),on(hL,kL,.62,(-.01,.088,.0)),on(hL,kL,.60,(.11,-.02,.0)),low(hL[0]+.17,hL[2]+.24)]],.018,9,.020,.018,9,(.5,1.),16,12)
# loose specks of stone are knocked off
from scipy.ndimage import label,binary_opening
q=np.isin(m.L,(5,6,7));
S_=c.F<0;O_=binary_opening(S_,iterations=4);far=gaussian_filter(O_.astype(np.float32),1.5)<.10;near=(np.linalg.norm(m.I-np.array(J['upperarm01.R'],np.float32),axis=-1)<.22)&(m.I[...,1]<.60)&(m.L!=1);c.F=np.where(S_&far&near,.01,c.F).astype(np.float32)
calm(c,.7);c.F=np.maximum(c.F,-(m.I[...,1]+.060)).astype(np.float32)
M=c.mesh(60000,.35,focus=(tuple(map(float,H(0,1.66,.06))),.14,1.6));n='mod_'+which;save(n,M,W)
if which=='water':   # mirrored: she leans the other way, toward the door's other side
    p=W+'/%s.npz'%n;z=dict(np.load(p));F=z['F'];lo=z['lo'].copy();q=float(z['c'])
    for k in('v','n','vf','nf'):z[k]=z[k]*np.array([-1,1,1],np.float32)
    z['f']=z['f'][:,::-1];lo[0]=-(lo[0]+(F.shape[0]-1)*q);z['lo']=lo;z['F']=F[::-1];np.savez(p,**z)
