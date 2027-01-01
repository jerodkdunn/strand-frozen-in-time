"""Edward Jenner (W. Calder Marshall, 1858, bronze): from the photogrammetry scan by artfletch (CC BY 4.0, zenodo.org/records/10351953).
The stone pedestal is cut away; the bronze with its own base is laid in figure space, sealed and sampled."""
import sys
from scan import *
K=.68;v,f,c=glb('/tmp/s/ag/italian/scan/jenner.glb')
k=(v[:,1]>.30)&(np.abs(v[:,0]+.36)<.95);f=f[k[f].all(1)];f=biggest(v,f);u=np.unique(f);m=np.full(len(v),-1);m[u]=np.arange(len(u));v=v[u];f=m[f]
n=normals(v,f);v=(v-[-.38,.375,.3])*K;n=n/np.linalg.norm(n,axis=1,keepdims=True)
k=v[:,1]>.01;v,n=v[k],n[k];x0,x1=np.percentile(v[v[:,1]<.12,0],[1,99]);z0,z1=np.percentile(v[v[:,1]<.12,2],[1,99]);print('base',x0,x1,z0,z1,'top',v[:,1].max())
g=np.mgrid[x0:x1:.012,z0:z1:.012].reshape(2,-1).T;v=np.r_[v,np.c_[g[:,0],np.zeros(len(g)),g[:,1]]];n=np.r_[n,np.tile([0,-1.,0],(len(g),1))]
V,F=seal(v,n,9);print(len(V),V.min(0),V.max(0));V=denoise(V,F,s=.006)
C=clay(V,F,.0075);cut(C,0.)
save('italjenner',C.mesh(60000,.2,focus=((0,1.82,.05),.24,2.)),'/tmp/s/ag/italian/mesh')
