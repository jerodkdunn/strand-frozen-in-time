"""John Nash, the white bust on the tall block in the porch of All Souls: an elderly man's head with thick curling hair, a cloak drawn across the chest. Metres at life size; feet of the man at y=0, the bust cut at y=1.14."""
from vicmem import *
def nash(cell=.0055,tris=2600):
    c=Clay((-.32,1.08,-.20),(.32,1.90,.28),cell,.03);P={'root':(0,0,0),'head':(0,0,0),'arm.R':(-.3,-1,0),'arm.L':(.3,-1,0)}
    m=Man(c,P,sex='male',age='old',muscle='averagemuscle',more={'head-fat-incr':.5,'cheek-volume-incr':.3,'nose-volume-incr':.4});I=m.I
    w=.245-.35*np.clip(1.34-I[...,1],0,.2);cut=np.abs(I[...,0])>w;m.body=np.where(cut,np.maximum(m.body,.03),m.body).astype(np.float32);c.F=m.body.copy()
    c.ell((0,1.30,.0),(.215,.17,.125),.03)
    for i,(l,r) in enumerate(((1.435,1.375),(1.405,1.315),(1.36,1.265),(1.305,1.22),(1.25,1.18))):c.tube([(-.20+.01*i,l,-.05),(-.17,l-.02,.055),(-.05,(l+r)/2-.035-.008*i,.112+.008*i),(.09,r-.012,.112),(.205,r+.035,.02)],[.022,.026,.026,.022,.016],.007,6)
    c.tube([(-.16,1.455,-.06),(-.105,1.44,.03),(-.03,1.385,.098),(.02,1.365,.110)],[.024,.022,.018,.012],.008,5);c.tube([(.16,1.455,-.06),(.105,1.44,.03),(.04,1.385,.098),(.0,1.35,.112)],[.024,.022,.018,.012],.008,5)
    curls(m,150,.05,3);face(c,m,1.);c.crisp(1.,.012,.006);y=c.lo[1]+np.arange(c.n[1])*c.c;c.F=np.maximum(c.F,(1.14-y)[None,:,None]).astype(np.float32);M=c.mesh(tris,.2);return M
if __name__=='__main__':save('nashbust',nash(),os.path.dirname(os.path.abspath(__file__))+'/../../mesh')
