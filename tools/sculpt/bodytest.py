from fig import *
from body import *
import time
t=time.time();c=Clay((-.85,-.05,-.35),(.85,1.95,.6),.0075,.02)
j,G,F,L=person(c,{'spine':(0,-4,0),'arm.R':(-.45,-.85,-.1),'fore.R':(.8,.1,.6),'arm.L':(.35,-.93,.1),'fore.L':(.25,-.85,.45),'curl.L':55,'curl.R':10,'head':(18,0,0),'thigh.L':(.12,-1,.12),'shin.L':(.05,-1,-.05)},sex='male',age='young',muscle='averagemuscle')
print(time.time()-t,{k:v.round(2).tolist() for k,v in j.items() if k in('head','head^','wrist.L','wrist.R','foot.L','upperarm01.L','lowerarm01.L')});save('man',c.mesh(16000,.12),sys.argv[1],.01)
c=Clay((-.16,-.2,-.16),(.16,.2,.18),.0024,.02);v=1.
j,G,F,L=person(c,{},at=(0,-1.58,0),sub=2);save('manhead',c.mesh(9000,.06),sys.argv[1],.006)
