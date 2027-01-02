"""The three Daughters of Helios: gilded women leaping from the roof. Each is posed by directions read in photographs from two sides; model space here is x = west, y = up, z = north, origin at the feet."""
import sys;from loft import *;from body import *
W='/tmp/s/ag/helios'
U=lambda *a:V(*a)/np.linalg.norm(a)
D={'helios_d1':dict(s=1.20,P={'root':(-9,-97,0),'spine':(0,48,0),'neck':(0,26,0),'head':(0,24,0),'arm.L':U(.34,.60,.70),'fore.L':U(.10,.90,.34),'hand.L':U(0,.80,.55),'arm.R':U(-.40,.55,.70),'fore.R':U(-.16,.86,.40),'hand.R':U(-.05,.7,.65),
   'thigh.L':U(.30,.16,-.95),'shin.L':U(.16,.40,-.90),'foot.L':U(.10,.30,-.95),'thigh.R':U(.02,.10,-1),'shin.R':U(.10,.34,-.94),'foot.R':U(.10,.25,-.96),'curl.L':12,'curl.R':12}),
 'helios_d2':dict(s=1.24,P={'root':(-24,-36,0),'spine':(0,44,0),'neck':(0,16,0),'head':(0,20,0),'arm.L':U(.22,.94,.22),'fore.L':U(-.06,.97,-.20),'hand.L':U(-.1,.9,-.3),'arm.R':U(-.36,.90,.20),'fore.R':U(-.10,.97,-.18),'hand.R':U(0,.9,-.35),
   'thigh.L':U(.34,-.90,-.36),'shin.L':U(.38,-.84,-.46),'foot.L':U(.34,-.90,-.25),'thigh.R':U(.20,-.94,-.20),'shin.R':U(.34,-.80,-.50),'foot.R':U(.34,-.88,-.30),'curl.L':10,'curl.R':10}),
 'helios_d3':dict(s=1.24,P={'root':(20,-34,0),'spine':(0,34,0),'neck':(0,14,0),'head':(0,16,0),'arm.L':U(.86,.10,.44),'fore.L':U(.90,-.16,.34),'hand.L':U(.90,-.28,.20),'arm.R':U(-.90,.24,-.18),'fore.R':U(-.92,.18,-.22),'hand.R':U(-.9,.05,-.3),
   'thigh.L':U(-.16,-.92,-.42),'shin.L':U(-.20,-.86,-.50),'foot.L':U(-.22,-.90,-.30),'thigh.R':U(-.30,-.94,-.18),'shin.R':U(-.16,-.82,-.58),'foot.R':U(-.20,-.88,-.36),'curl.L':8,'curl.R':8})}
def make(k,cell=.011,tris=9000):
    d=D[k];s=d['s'];sh=dict(sex='female',age='young',muscle='averagemuscle');v=shaped(**sh);foot=v[base()[1]].reshape(-1,3)[:,1].min();q=pose((v-[0,foot,0])*s,d['P']);j=q[1];f=(j['foot.L^']+j['foot.R^'])/2;b=q[0][np.unique(base()[1])]-f
    c=Clay(tuple(b.min(0)-.20),tuple(b.max(0)+.20),cell,.03);J,G,F,L=person(c,d['P'],s,tuple(-f),0,1,**sh)
    # hair: a cap of locks drawn back from the brow and streaming behind the leap
    hr=G['head'];o=J['head'];up=J['head^']-J['head'];c.frame(o,hr);H=.0+np.linalg.norm(up);c.ell((0,H*.66,-.030*s),(.082*s,.088*s,.094*s),.010)
    g=np.random.default_rng(5);keep=c.F
    for i in range(34):
        a=(i/33-.5)*3.5;y=H*(.98-.42*abs(a)/1.75);P=[V(.070*s*math.sin(a),y,.055*s*math.cos(a)*.6),V(.088*s*math.sin(a),y-.01,-.04*s),V(.080*s*math.sin(a),y-.05*s,-.115*s)];w=V(.10*s*math.sin(a)*1.3+.03*g.normal(),-.10*s+.05*g.normal(),-.27*s-.10*s*g.random());P+=[P[-1]*.5+w*.5+V(0,.0,-.05*s),P[-1]*.15+w*1.05+V(0,-.02,-.03)]
        c.tube(P,np.array([.014,.019,.018,.013,.003])*s,.006,5,flat=.7,axis=(0,.6,.8),gn=5,gd=.35,gp=i)
    c.frame();c.crisp(.5,.018,.003)
    m=c.mesh(tris,ao=.3);return m
if __name__=='__main__':
    for k in sys.argv[1:] or D:save(k,make(k),W+'/mesh')
