import sys;sys.path[:0]=['tools/hc','tools/sculpt']
import numpy as np,PIL
from ortho import *
d=np.load('scan/archm.npz');v=d['v'].astype(float);f=d['f']
def V(r,u,lo,hi,p,clip=None,step=1):
    I,Z=view(v,f,r,u,lo,hi,p,clip);return label(I,lo,hi,p,step)
a=V((1,0,0),(0,0,-1),(-11.6,-9.6),(.6,9.6),40,(-2,5));b=V((0,0,1),(0,1,0),(-9.6,-.1),(9.6,13),40,(-.3,8));c=V((0,0,-1),(1,0,0),(-6.5,-3.5),(6.5,3.5),40,(-13.5,-9.3))
W=max(a.width+b.width,c.width);s=PIL.Image.new('RGB',(a.width+b.width,max(a.height,b.height+c.height)));s.paste(a,(0,0));s.paste(b,(a.width,0));s.paste(c,(a.width,b.height));s.save('out/w/a.jpg')
