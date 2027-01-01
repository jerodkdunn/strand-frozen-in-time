"""Pictures of meshes with smooth shading, colour and shade, from any camera (orthographic or with a lens), and the same z-buffer used to find what is seen and how much sky each point sees."""
import numpy as np,math
from numba import njit
from PIL import Image
@njit(cache=True,fastmath=True)
def zbuf(P,F,H,W,cull):
    """P: x right, y down in pixels, z towards the eye. cull 0 none, 1 drop back faces. Returns depth, triangle, two weights"""
    Z=np.full((H,W),-1e18);I=np.full((H,W),-1,np.int32);A=np.zeros((H,W),np.float32);B=np.zeros((H,W),np.float32)
    for t in range(len(F)):
        a=P[F[t,0]];b=P[F[t,1]];c=P[F[t,2]];D=(b[0]-a[0])*(c[1]-a[1])-(c[0]-a[0])*(b[1]-a[1])
        if abs(D)<1e-12 or cull and D>0:continue
        y0=max(0,int(math.ceil(min(a[1],b[1],c[1]))));y1=min(H-1,int(max(a[1],b[1],c[1])));x0=max(0,int(math.ceil(min(a[0],b[0],c[0]))));x1=min(W-1,int(max(a[0],b[0],c[0])))
        for y in range(y0,y1+1):
            for x in range(x0,x1+1):
                u=((x-a[0])*(c[1]-a[1])-(c[0]-a[0])*(y-a[1]))/D;v=((b[0]-a[0])*(y-a[1])-(x-a[0])*(b[1]-a[1]))/D
                if u>=-1e-5 and v>=-1e-5 and u+v<=1.00001:
                    z=a[2]*(1-u-v)+b[2]*u+c[2]*v
                    if z>Z[y,x]:Z[y,x]=z;I[y,x]=t;A[y,x]=u;B[y,x]=v
    return Z,I,A,B
def axes(yaw,pitch,roll=0):
    a,p=np.radians([yaw,pitch]);r=np.array([math.cos(a),0,-math.sin(a)]);d=np.array([math.sin(a)*math.cos(p),math.sin(p),math.cos(a)*math.cos(p)]);u=np.cross(d,r);c,s=math.cos(math.radians(roll)),math.sin(math.radians(roll));return r*c+u*s,u*c-r*s,d
def shoot(v,f,n,col,cam,W=400,H=800,ao=None,ss=2,bg=(.62,.66,.72),sun=(-.5,.72,.55),spec=0,smooth=True,cull=0):
    """cam: dict(yaw,pitch,at=(x,y,z),h=metres high, dist=None orthographic or metres)"""
    r,u,d=axes(cam['yaw'],cam['pitch'],cam.get('roll',0));q=v-np.array(cam['at']);k=H*ss/cam['h'];x,y,z=q@r,q@u,q@d;D=cam.get('dist')
    if D:s=D/np.maximum(D-z,.05);x=x*s;y=y*s;z=z*s
    P=np.stack([W*ss/2+x*k,H*ss/2-y*k,z],1);Z,I,A,B=zbuf(P,f,H*ss,W*ss,cull);m=I>=0;t=f[I[m]];a=A[m][:,None];b=B[m][:,None];w=1-a-b;N=n[t[:,0]]*w+n[t[:,1]]*a+n[t[:,2]]*b if smooth else np.cross(v[t[:,1]]-v[t[:,0]],v[t[:,2]]-v[t[:,0]]);N/=np.linalg.norm(N,axis=1,keepdims=True)+1e-9;C=col[t[:,0]]*w+col[t[:,1]]*a+col[t[:,2]]*b;fn=np.cross(v[t[:,1]]-v[t[:,0]],v[t[:,2]]-v[t[:,0]]);back=fn@d<0
    L=np.array(sun)/np.linalg.norm(sun);L=r*L[0]+u*L[1]+d*L[2];O=1. if ao is None else (ao[t[:,0]]*w[:,0]+ao[t[:,1]]*a[:,0]+ao[t[:,2]]*b[:,0]);l=np.clip(N@L,0,1)*1.0*np.minimum(1,O*1.3)+(.34+.16*N[:,1]+.06*(N@d))*O;c=C*l[:,None];c[back]=[.5,.02,.02]
    im=np.tile(np.array(bg)**2.2,(H*ss,W*ss,1));im[m]=c;im=im.reshape(H,ss,W,ss,3).mean((1,3));return Image.fromarray((np.clip(im,0,1)**(1/2.2)*255).astype(np.uint8))
def sheet(L,cols,out,mx=2000):
    w=max(i.width for i in L);h=max(i.height for i in L);S=Image.new('RGB',(w*cols,h*((len(L)+cols-1)//cols)))
    for k,i in enumerate(L):S.paste(i,(k%cols*w,k//cols*h))
    if max(S.size)>mx:S.thumbnail((mx,mx))
    S.save(out,quality=90);return S
def dirs(n,lo=-1.):
    i=np.arange(n)+.5;y=1-(1-lo)*i/n;r=np.sqrt(np.clip(1-y*y,0,1));a=i*math.pi*(3-5**.5);return np.stack([np.cos(a)*r,y,np.sin(a)*r],1)
def frames(d):
    r=np.cross([0,1,0],d) if abs(d[1])<.98 else np.array([1.,0,0]);r=r/np.linalg.norm(r);return r,np.cross(d,r)
def seen(v,f,px=.004,n=90,lo=-.35,ring=2):
    """which triangles show their front, and which their back, from anywhere round about; those too small to catch a dot go with their neighbours"""
    F=np.zeros(len(f),np.int32);B=np.zeros(len(f),np.int32);c=v.mean(0)
    for d in dirs(n,lo):
        r,u=frames(d);q=v-c;P=np.stack([q@r/px,-(q@u)/px,q@d],1);mn=P[:,:2].min(0)-2;P[:,:2]-=mn;W,H=(P[:,:2].max(0)+3).astype(int);_,I,_,_=zbuf(P,f,H,W,0);cnt=np.bincount(I[I>=0],minlength=len(f));t=np.flatnonzero(cnt);fn=np.cross(v[f[t,1]]-v[f[t,0]],v[f[t,2]]-v[f[t,0]]);fr=fn@d>0;F[t[fr]]+=cnt[t[fr]];B[t[~fr]]+=cnt[t[~fr]]
    ar=np.linalg.norm(np.cross(v[f[:,1]]-v[f[:,0]],v[f[:,2]]-v[f[:,0]]),axis=1)/2;small=ar<6*px*px;k=F>=2
    for _ in range(ring):m=np.zeros(len(v),bool);m[f[k]]=True;k=k|small&m[f].any(1)
    F=np.maximum(F,k*5);return F,B
def shade(v,f,n,px=.005,k=140,eps=.008,ground=True):
    """share of the sky dome (cosine weighted) each point sees past the whole figure"""
    S=np.zeros(len(v));T=np.zeros(len(v));c=v.mean(0);p=v+n*.003
    for d in dirs(k,-.5):
        w=np.clip(n@d,0,1)
        if d[1]<0:w=w*.55      # light thrown up from the paving
        r,u=frames(d);q=v-c;P=np.stack([q@r/px,-(q@u)/px,q@d],1);mn=P[:,:2].min(0)-2;P[:,:2]-=mn;W,H=(P[:,:2].max(0)+3).astype(int);Z,_,_,_=zbuf(P,f,H,W,0);q=p-c;x=np.clip(np.round(q@r/px-mn[0]).astype(int),0,W-1);y=np.clip(np.round(-(q@u)/px-mn[1]).astype(int),0,H-1);o=q@d>Z[y,x]-eps
        S+=w*o;T+=w
    return S/np.maximum(T,1e-6)
