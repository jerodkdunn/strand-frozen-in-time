import sys;sys.path[:0]=['tools/hc','tools/sculpt']
import numpy as np,PIL
from ortho import *
d=np.load('scan/archm.npz');v=d['v'].astype(float);f=d['f']
def V(r,u,lo,hi,p,clip=None,step=1):
    I,Z=view(v,f,r,u,lo,hi,p,clip);return label(I,lo,hi,p,step)
a=V((1,0,0),(0,1,0),(-9.6,1.9),(-2.2,13.6),62,(4.6,6.6));b=V((-1,0,0),(0,1,0),(2.2,1.9),(9.6,13.6),62,(4.6,6.6));c=V((0,0,1),(0,1,0),(-2,8.8),(3.2,13.6),130,(9,11.6));e=V((1,0,0),(0,1,0),(-4.4,-.1),(4.4,6),75,(-3,5))
W=a.width+b.width+c.width;s=PIL.Image.new('RGB',(W,a.height+0));s.paste(a,(0,0));s.paste(b,(a.width,0));s.paste(c.resize((c.width,c.height)),(a.width+b.width,0));s.save('out/w/a.jpg')
