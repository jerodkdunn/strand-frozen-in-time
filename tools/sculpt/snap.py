"""quick clay pictures of any mesh, for looking at raw scans: snap(v,f,n,[(yaw,pitch,centre,size)...],out)"""
import numpy as np,math
from numba import njit,prange
from PIL import Image
@njit(parallel=True,fastmath=True,cache=True)
def _z(P,F,H,W):
    ns=8;Z=np.full((H,W),-1e9);I=np.full((H,W),-1);h=(H+ns-1)//ns
    for s in prange(ns):
        r0=s*h;r1=min(H,r0+h)
        for t in range(len(F)):
            a=P[F[t,0]];b=P[F[t,1]];c=P[F[t,2]];y0=max(r0,int(min(a[1],b[1],c[1])));y1=min(r1-1,int(max(a[1],b[1],c[1]))+1);x0=max(0,int(min(a[0],b[0],c[0])));x1=min(W-1,int(max(a[0],b[0],c[0]))+1)
            if y1<y0 or x1<x0:continue
            D=(b[0]-a[0])*(c[1]-a[1])-(c[0]-a[0])*(b[1]-a[1])
            if abs(D)<1e-12:continue
            for y in range(y0,y1+1):
                for x in range(x0,x1+1):
                    u=((x-a[0])*(c[1]-a[1])-(c[0]-a[0])*(y-a[1]))/D;v=((b[0]-a[0])*(y-a[1])-(x-a[0])*(b[1]-a[1]))/D
                    if u>=-1e-6 and v>=-1e-6 and u+v<=1.000001:
                        z=a[2]*(1-u-v)+b[2]*u+c[2]*v
                        if z>Z[y,x]:Z[y,x]=z;I[y,x]=t
    return Z,I
def snap(v,f,n,views,out,S=620,col=None,light=(-.55,.55,.62)):
    L=[]
    for yw,pt,ce,sz in views:
        a,p=np.radians([yw,pt]);r=np.array([math.cos(a),0,-math.sin(a)]);d=np.array([math.sin(a)*math.cos(p),math.sin(p),math.cos(a)*math.cos(p)]);u=np.cross(d,r);q=v-np.array(ce);k=S*2/sz;P=np.stack([q@r*k+S,S-q@u*k,q@d],1);Z,I=_z(P,f,S*2,S*2);m=I>=0;N=n[f[I[m]]].mean(1);N/=np.linalg.norm(N,axis=1,keepdims=True)+1e-9;l=np.array(light);l=l/np.linalg.norm(l);s=np.clip(N@(r*l[0]+u*l[1]+d*l[2]),0,1)*.8+.2*(.5+.5*N@u);im=np.full((S*2,S*2,3),.55);c=np.ones((m.sum(),3))*[.86,.82,.75] if col is None else col[f[I[m]]].mean(1)**.8*1.2;back=(N@d)<-.05;c=np.where(back[:,None],[.9,.2,.15],c);im[m]=np.clip(c*(s[:,None]*1.05 if col is None else 1),0,1);L.append(im.reshape(S,2,S,2,3).mean((1,3)))
    k=min(len(L),3);R=[np.hstack(L[i:i+k]+[np.ones_like(L[0])]*(k-len(L[i:i+k]))) for i in range(0,len(L),k)];Image.fromarray((np.vstack(R)*255).astype(np.uint8)).save(out,quality=90)
