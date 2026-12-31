from fig import *
for n,o in(('h1',dict(hair='short')),('h2',dict(hair='long',beard='vandyke'))):
    c=Clay((-.16,-.20,-.17),(.16,.17,.16),.0028,.02);c.tube([(0,-.2,-.01),(0,-.05,0)],.055,.03);head(c,(0,0,0),0,0,1.,**o);save(n,c.mesh(9000,.06,focus=((0,0,.07),.07,1.6)),sys.argv[1],.01)
