import sys;sys.path[:0]=['tools/hc','tools/sculpt']
import numpy as np
from scan import glb
from ortho import *
v,f,c=glb('scan/arch.glb');print(v.shape,f.shape,v.min(0),v.max(0));np.savez('scan/arch.npz',v=v.astype(np.float32),f=f.astype(np.int32))
import PIL
lo=v.min(0);hi=v.max(0);O=[]
for r,u in[((1,0,0),(0,1,0)),((0,0,1),(0,1,0)),((1,0,0),(0,0,-1))]:
    a=(np.dot(lo,r),np.dot(lo,u));b=(np.dot(hi,r),np.dot(hi,u));l=(min(a[0],b[0]),min(a[1],b[1]));h=(max(a[0],b[0]),max(a[1],b[1]));p=600/max(h[1]-l[1],20);I,Z=view(v,f,r,u,l,h,p);O.append(label(I,l,h,p,2))
W=sum(i.width for i in O);H=max(i.height for i in O);s=PIL.Image.new('RGB',(W,H));x=0
for i in O:s.paste(i,(x,0));x+=i.width
s.save('out/w/a.jpg')
