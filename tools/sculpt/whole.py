"""python whole.py <figure>: keeps only the one big piece of a light mesh; crumbs beside it and hollows shut inside it go"""
import numpy as np,sys
from scipy.sparse import coo_matrix
from scipy.sparse.csgraph import connected_components as cc
p=f'/tmp/s/ag/nelson2/mesh/{sys.argv[1]}.npz';z=dict(np.load(p));V=z['v'];F=z['f'];u,i=np.unique(V.round(5),axis=0,return_inverse=True);f=i.ravel()[F];e=np.r_[f[:,:2],f[:,1:]];n,l=cc(coo_matrix((np.ones(len(e)),(e[:,0],e[:,1])),(len(u),len(u))));b=np.bincount(l,minlength=n)
T=u[f];vol=np.einsum('ij,ij->i',T[:,0],np.cross(T[:,1],T[:,2]))/6;L=l[f[:,0]];s=np.bincount(L,vol,n)
for k in np.argsort(b)[::-1][:7]:print(b[k],'hollow' if s[k]<0 else 'solid',(s[k]*1e6).round(1),'cm3')
z['f']=F[L==b.argmax()];z['body']=np.array(float(len(z['f'])));print({k:getattr(v,'shape',0) for k,v in z.items()},'left out',(L!=b.argmax()).sum());np.savez(p,**z)
