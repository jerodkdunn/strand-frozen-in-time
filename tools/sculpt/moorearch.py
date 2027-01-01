"""The Arch by Henry Moore (1980, travertine), Kensington Gardens: carved out of space by its outlines in seven street photographs with solved cameras (out/mask.py, out/ba.py, out/mk.py).
Axes: x east, y up, z south, metres; 6.0 m high, feet on y 0. Far side (away from the path) is only what those outlines allow."""
import sys,numpy as np
from clay import *
from scipy.ndimage import zoom,gaussian_filter,map_coordinates
W='/tmp/s/ag/hydewater/';A=np.load(W+'out/hull.npy').astype(np.float32);H=.06;LO=np.array([-3516.,-242.,1.8]);GZ=2.62;TOP=LO[2]+H*np.argwhere(A<0)[:,2].max();K=6.0/(TOP-GZ);I=np.argwhere(A[:,:,int((GZ+.5-LO[2])/H)]<0);C=LO[:2]+H*(I.min(0)+I.max(0))/2
print('scale',K,'middle of the feet',C)
c=Clay((-3.4,-.25,-3.0),(3.4,6.2,3.0),.026,.05);g=np.stack(np.meshgrid(*[c.lo[i]+c.c*np.arange(c.n[i]) for i in range(3)],indexing='ij'),-1)
q=np.stack([(g[...,0]/K+C[0]-LO[0])/H,(-g[...,2]/K+C[1]-LO[1])/H,(np.maximum(g[...,1],.5)/K+GZ-LO[2])/H]);F=map_coordinates(A,q,order=1,mode='nearest')*K;F=gaussian_filter(F,.8);print('volume m3',(F<0)[:,g[0,:,0,1]>0].sum()*c.c**3)
# joints between the stones, read off the photographs: level cuts round each leg and the brow
y=g[...,1];x=g[...,0]
for h,lo,hi in((3.72,-9,9),(1.72,0.,9),(4.75,-9,.1)):F=np.maximum(F,-(np.maximum(np.abs(y-h-.02*x)-.006,-F-.02))*1.) if 0 else F+.012*np.exp(-((y-h-.02*x)/.016)**2)*((x>lo)&(x<hi))
# the grain of travertine: long level pores
r=np.random.default_rng(4);n=r.standard_normal(c.F.shape).astype(np.float32);n=gaussian_filter(n,(3.2,.55,3.2));n/=n.std();F=F+.007*np.clip(n-1.1,0,1.6);n=gaussian_filter(r.standard_normal(c.F.shape).astype(np.float32),(12,1.3,12));n/=n.std();F=F+.0025*n
c.F=F.astype(np.float32);save('moorearch',c.mesh(60000,.5),W+'mesh')
