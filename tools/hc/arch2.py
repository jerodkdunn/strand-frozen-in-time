import sys;sys.path[:0]=['tools/hc','tools/sculpt']
import numpy as np
from ortho import *
d=np.load('scan/arch.npz');v=d['v'].astype(float);f=d['f'];K=.95;v=(v-[.695,-16.63,18.27])*K;np.savez('scan/archm.npz',v=v.astype(np.float32),f=f)
def V(name,r,u,lo,hi,p,clip=None,step=1):
    I,Z=view(v,f,r,u,lo,hi,p,clip);label(I,lo,hi,p,step).save(f'out/w/{name}.jpg',quality=88)
V('fr',(1,0,0),(0,1,0),(-11.6,-.2),(1,25),50)
V('sd',(0,0,1),(0,1,0),(-10,-.2),(10,25),50)
V('en',(1,0,0),(0,1,0),(-11.8,12.2),(-1.5,18.5),110)
