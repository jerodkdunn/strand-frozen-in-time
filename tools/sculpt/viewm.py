"""quick software views of a mesh: viewm.py mesh.npz out.jpg yaw,pitch[,zoom[,cx,cy,cz]] ...  (npz with v,f)"""
import numpy as np,sys,math
from numba import njit
@njit(cache=True)
def ras(Z,I,P,F,S):
    H,W=Z.shape
    for t in range(len(F)):
        a=P[F[t,0]];b=P[F[t,1]];c=P[F[t,2]];d=(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])
        if abs(d)<1e-9:continue
        x0=max(0,int(min(a[0],b[0],c[0])));x1=min(W-1,int(max(a[0],b[0],c[0]))+1);y0=max(0,int(min(a[1],b[1],c[1])));y1=min(H-1,int(max(a[1],b[1],c[1]))+1)
        for y in range(y0,y1+1):
            for x in range(x0,x1+1):
                u=((x-a[0])*(c[1]-a[1])-(y-a[1])*(c[0]-a[0]))/d;v=((b[0]-a[0])*(y-a[1])-(b[1]-a[1])*(x-a[0]))/d
                if u<0 or v<0 or u+v>1:continue
                z=a[2]+(b[2]-a[2])*u+(c[2]-a[2])*v
                if z>Z[y,x]:Z[y,x]=z;I[y,x]=t
def view(v,f,yaw,pitch,W=640,H=640,zoom=1.,c=None,light=(-.5,.8,.6)):
    a,b=math.radians(yaw),math.radians(pitch);R=np.array([[math.cos(a),0,-math.sin(a)],[0,1,0],[math.sin(a),0,math.cos(a)]]);R=np.array([[1,0,0],[0,math.cos(b),-math.sin(b)],[0,math.sin(b),math.cos(b)]])@R
    lo,hi=v.min(0),v.max(0);c=(lo+hi)/2 if c is None else np.array(c);s=min(W,H)*.92/np.linalg.norm(hi-lo)*zoom*1.15;q=(v-c)@R.T;P=np.stack([W/2+q[:,0]*s,H/2-q[:,1]*s,q[:,2]*s],1);Z=np.full((H,W),-1e9);I=np.full((H,W),-1);ras(Z,I,P,f.astype(np.int64),s)
    n=np.zeros_like(v);t=np.cross(v[f[:,1]]-v[f[:,0]],v[f[:,2]]-v[f[:,0]]);
    for i in range(3):np.add.at(n,f[:,i],t)
    n/=np.linalg.norm(n,axis=1,keepdims=True)+1e-12;n=n@R.T;L=np.array(light);L=L/np.linalg.norm(L);fn=n[f].mean(1);sh=np.clip(fn@L,0,1)*.75+.15+.15*np.clip(fn[:,2],0,1)+.5*np.clip(fn@((L+[0,0,1])/np.linalg.norm(L+[0,0,1])),0,1)**30
    o=np.where(I>=0,np.clip(sh[I],0,1),.45);return (o*255).astype(np.uint8)
if __name__=='__main__':
    from PIL import Image
    z=np.load(sys.argv[1]);v,f=z['v'].astype(float),z['f'];T=[]
    for q in sys.argv[3:]:q=[float(x) for x in q.split(',')];T.append(view(v,f,q[0],q[1],zoom=q[2] if len(q)>2 else 1.,c=q[3:6] if len(q)>5 else None))
    n=min(3,len(T));T+=[T[0]*0]*((-len(T))%n);Image.fromarray(np.vstack([np.hstack(T[i:i+n]) for i in range(0,len(T),n)])).save(sys.argv[2],quality=88)
