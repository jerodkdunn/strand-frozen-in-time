"""Ian Walters' International Brigade memorial (1985): four volunteers, arms flung up, close round a fifth who sinks between them. One bronze.
Model space: x to the group's left, y up, z to the front."""
from dress import *
U=lambda *a:V(*a)/np.linalg.norm(a)
LEG=lambda a,b,c=.05:{'thigh.L':U(a,-.96,.16),'shin.L':U(a*.5,-.98,-.10),'foot.L':U(.2,-.45,.9),'thigh.R':U(-b,-.97,c),'shin.R':U(-b*.5,-.98,-.16),'foot.R':U(-.25,-.45,.9)}
F=[# left front: right arm reaching down to the fallen man, left fist to the sky
 dict(at=(.52,0,.06),turn=-14,P={**LEG(.16,.10),'spine':(6,4,4),'neck':(-8,0,0),'head':(-16,8,0),'arm.L':U(.42,.86,.22),'fore.L':U(.06,.98,.10),'hand.L':U(0,.98,.1),'arm.R':U(-.62,-.66,.40),'fore.R':U(-.82,-.42,.36),'hand.R':U(-.8,-.4,.3),'curl.L':(40,80,82,84,86),'curl.R':30}),
 # right front: open hand thrust up, the other under the wounded man's arm
 dict(at=(-.52,0,.04),turn=16,P={**LEG(.10,.18,.12),'spine':(4,-6,-4),'neck':(-6,0,0),'head':(-18,-10,0),'arm.R':U(-.50,.80,.30),'fore.R':U(-.16,.95,.22),'hand.R':U(-.05,.95,.2),'arm.L':U(.60,-.66,.42),'fore.L':U(.84,-.36,.36),'hand.L':U(.8,-.35,.3),'curl.R':8,'curl.L':30}),
 # two behind, shoulder to shoulder
 dict(at=(.25,.10,-.42),turn=6,P={**LEG(.10,.10),'spine':(-4,0,-3),'neck':(-8,0,0),'head':(-14,-4,0),'arm.L':U(.34,.90,-.05),'fore.L':U(-.10,.98,.14),'hand.L':U(-.1,.97,.1),'arm.R':U(-.50,-.84,.20),'fore.R':U(-.30,-.60,.72),'hand.R':U(-.2,-.5,.8),'curl.L':(40,80,82,84,86),'curl.R':25}),
 dict(at=(-.27,.12,-.44),turn=-8,P={**LEG(.10,.10),'spine':(-2,0,3),'neck':(-4,0,0),'head':(-10,8,0),'arm.R':U(-.30,.90,-.10),'fore.R':U(.16,.97,.10),'hand.R':U(.1,.97,.1),'arm.L':U(.45,-.86,.20),'fore.L':U(.25,-.55,.78),'hand.L':U(.2,-.5,.8),'curl.R':10,'curl.L':25}),
 # the wounded man, on one knee, head fallen, arms over his comrades' hands
 dict(at=(.0,0,.34),turn=4,low=1,P={'thigh.L':U(.22,-.30,.93),'shin.L':U(.05,-.99,-.10),'foot.L':U(.1,-.35,.93),'thigh.R':U(-.16,-.95,.22),'shin.R':U(-.05,-.16,-.98),'foot.R':U(-.05,-.5,-.86),'spine':(16,4,8),'neck':(22,0,8),'head':(26,8,10),'arm.L':U(.86,-.10,.36),'fore.L':U(.50,-.66,.50),'hand.L':U(.3,-.85,.3),'arm.R':U(-.86,-.02,.36),'fore.R':U(-.46,-.62,.56),'hand.R':U(-.3,-.85,.3),'curl.L':22,'curl.R':22})]
def group(cell=.0125,tris=18000):
    c=Clay((-1.12,-.10,-.86),(1.12,2.62,1.02),cell,.04);tot=np.full_like(c.F,1e3);S=1.06;foc=[]
    for i,f in enumerate(F):
        kw=dict(sex='male',age='young',muscle='maxmuscle' if i%2 else 'averagemuscle');v=shaped(**kw);v=v-[0,v[base()[1]].reshape(-1,3)[:,1].min(),0];_,j,_,_=pose(v,f['P']);low=min(j[k][1] for k in j if k.startswith('toe') or k.startswith('foot') or k.startswith('lowerleg01'))
        x,y,z=f['at'];c.F=np.full_like(tot,1e3);m=Man(c,f['P'],scale=S,at=(x,y+(.045-low)*S,z),turn=f['turn'],**kw);J=m.j;c.F=np.full_like(tot,1e3)
        dressed(m,coat=.030,sleeve=.020,breech=.034,boot=.030,shoe=.018,gap=None)
        # short jackets: a heavy hem below a belt, trouser ends over the boots
        an=np.linspace(0,2*math.pi,25)[:-1];hem=lambda y,a,b,z0:m.trunk([(a*math.cos(t),y+.008*math.sin(t*5+i),z0+b*math.sin(t)) for t in an]);c.tube(np.vstack([hem(.905,.205,.158,0.),hem(.905,.205,.158,0.)[:1]]),.026,.02,3);c.tube(np.vstack([hem(.95,.196,.150,0.),hem(.95,.196,.150,0.)[:1]]),.026,.02,3);c.tube(np.vstack([hem(1.045,.180,.138,.005),hem(1.045,.180,.138,.005)[:1]]),.020,.004,3)
        for s in'LR':k=J['foot.'+s];d=J['lowerleg01.'+s]-k;d/=np.linalg.norm(d);ring(c,k+d*.05,d,.066,.018,.012)
        c.folds(sleeve_folds(m,'L',.013)+sleeve_folds(m,'R',.013)+[(J['upperleg01.'+s]*.4+J['lowerleg01.'+s]*.6,.14,(1,.3,.3),.013) for s in'LR']+[(J['foot.'+s]*.8+J['lowerleg01.'+s]*.2,.11,(1,.2,.3),.012) for s in'LR'],.020)
        for s in'LR':cuff(m,s,2)
        collar(m,.045,.055,.10,3);m.line([(0,1.40,.16),(.005,1.2,.17),(0,1.0,.16)],.014,.006)
        hands(c,m,(7,1,2));shell_head(m,n=90,L=.050,seed=20+i,flick=1.2);tot=np.minimum(tot,c.F);h=m.at('head',(0,1.66,.08));foc.append((tuple(map(float,h)),.16,1.8));print(i,np.round(h,2),flush=True)
    c.F=tot;c.ell((0,-.02,-.02),(.98,.085,.80),.03,box=.25);c.ell((0,.03,-.44),(.72,.115,.36),.05,box=.2);c.crisp(1.1,.02,.007);c.floor(-.06);return c.mesh(tris,.24,focus=foc)
if __name__=='__main__':save('brigade',group(),sys.argv[1],.03)
