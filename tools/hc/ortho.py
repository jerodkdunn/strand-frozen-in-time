import numpy as np,math
from numba import njit
@njit(cache=True,fastmath=True)
def _ras(P,T,N,W,H,Z,S,L):
    for k in range(len(T)):
        a=P[T[k,0]];b=P[T[k,1]];c=P[T[k,2]]
        x0=max(0,int(math.floor(min(a[0],b[0],c[0]))));x1=min(W-1,int(math.ceil(max(a[0],b[0],c[0]))));y0=max(0,int(math.floor(min(a[1],b[1],c[1]))));y1=min(H-1,int(math.ceil(max(a[1],b[1],c[1]))))
        d=(b[0]-a[0])*(c[1]-a[1])-(c[0]-a[0])*(b[1]-a[1])
        if abs(d)<1e-12:continue
        s=abs(N[k,0]*L[0]+N[k,1]*L[1]+N[k,2]*L[2])*0+max(0.,N[k,0]*L[0]+N[k,1]*L[1]+N[k,2]*L[2])
        for y in range(y0,y1+1):
            for x in range(x0,x1+1):
                u=((x-a[0])*(c[1]-a[1])-(c[0]-a[0])*(y-a[1]))/d;v=((b[0]-a[0])*(y-a[1])-(x-a[0])*(b[1]-a[1]))/d
                if u<-1e-6 or v<-1e-6 or u+v>1+1e-6:continue
                z=a[2]+u*(b[2]-a[2])+v*(c[2]-a[2])
                if z>Z[y,x]:Z[y,x]=z;S[y,x]=s
def view(V,F,right,up,lo,hi,ppm,clip=None):
    """looking along -(right x up). lo,hi in (right,up) metres. returns shade 0..255 and depth"""
    r=np.array(right,float);u=np.array(up,float);n=np.cross(r,u);A=np.stack([V@r,V@u,V@n],1)
    if clip is not None:F=F[(A[F,2].mean(1)<clip[1])&(A[F,2].mean(1)>clip[0])]
    W=int((hi[0]-lo[0])*ppm);H=int((hi[1]-lo[1])*ppm);P=np.stack([(A[:,0]-lo[0])*ppm,H-1-(A[:,1]-lo[1])*ppm,A[:,2]],1);t=np.cross(A[F[:,1]]-A[F[:,0]],A[F[:,2]]-A[F[:,0]]);t/=np.linalg.norm(t,axis=1,keepdims=True)+1e-12
    Z=np.full((H,W),-1e9);S=np.zeros((H,W));L=np.array([-.45,.55,.70]);_ras(P,F,t,W,H,Z,S,L);I=np.where(Z>-1e8,40+S*215,0);return I.astype(np.uint8),np.where(Z>-1e8,Z,np.nan)
def label(I,lo,hi,ppm,step=1,sub=0):
    from PIL import Image,ImageDraw
    im=Image.fromarray(np.stack([I]*3,2));d=ImageDraw.Draw(im);H=I.shape[0]
    for x in np.arange(math.ceil(lo[0]/step)*step,hi[0],step):p=(x-lo[0])*ppm;d.line([(p,0),(p,H)],fill=(200,60,40) if abs(x/step%5)<1e-6 else (120,70,40));d.text((p+2,2),f'{x:g}',fill=(255,220,0))
    for y in np.arange(math.ceil(lo[1]/step)*step,hi[1],step):p=H-1-(y-lo[1])*ppm;d.line([(0,p),(I.shape[1],p)],fill=(200,60,40) if abs(y/step%5)<1e-6 else (120,70,40));d.text((2,p-11),f'{y:g}',fill=(255,220,0))
    return im
