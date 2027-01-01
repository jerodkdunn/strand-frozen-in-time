"""Cameras of the photographs in the figure's own space (feet at 0, facing +z, x to his left, metres of a living man), a quick renderer, and side-by-side sheets."""
import numpy as np,math,os
from numba import njit,prange
from PIL import Image,ImageDraw
from scipy.optimize import least_squares
W=os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)),'../..'))
V=lambda *a:np.array(a,float)
class Cam:
    """az: degrees the camera stands round toward his left; D: level distance; h: height of the eye against his soles; yaw,pitch: where it aims; f: pixels"""
    def __init__(s,photo,size,az,D,h,f,yaw=0,pitch=0,roll=0):s.photo=photo;s.size=size;s.p=np.array([az,D,h,f,yaw,pitch,roll],float)
    def mat(s,p=None):
        az,D,h,f,yaw,pitch,roll=s.p if p is None else p;a=math.radians(az);C=V(D*math.sin(a),h,D*math.cos(a));y=a+math.pi+math.radians(yaw);q=math.radians(pitch);F=V(math.sin(y)*math.cos(q),math.sin(q),math.cos(y)*math.cos(q));R=np.cross(F,V(0,1,0));R/=np.linalg.norm(R);U=np.cross(R,F);r=math.radians(roll);return C,R*math.cos(r)+U*math.sin(r),U*math.cos(r)-R*math.sin(r),F,f
    def px(s,P,p=None):
        C,R,U,F,f=s.mat(p);Q=np.asarray(P,float)-C;z=Q@F;return np.stack([s.size[0]/2+f*(Q@R)/z,s.size[1]/2-f*(Q@U)/z],-1)
    def ray(s,uv):
        C,R,U,F,f=s.mat();uv=np.asarray(uv,float);d=F+((uv[...,0]-s.size[0]/2)/f)[...,None]*R-((uv[...,1]-s.size[1]/2)/f)[...,None]*U;return C,d
    def on(s,uv,z):
        """the point seen at pixel uv whose depth in the figure (its z) is z"""
        C,d=s.ray(uv);return C+d*((np.asarray(z,float)-C[2])/d[...,2])[...,None]
    def fit(s,P,uv,prior=None,w=None,free=(0,1,2,3,4,5,6)):
        """least squares over the chosen parameters; prior: {index:(value,sigma)}"""
        P=np.asarray(P,float);uv=np.asarray(uv,float);p0=s.p.copy();free=list(free);w=np.ones(len(P)) if w is None else np.asarray(w,float);sc=np.array([5,1,.3,300,3,3,1.])
        def r(x):
            p=p0.copy();p[free]=p0[free]+x*sc[free];e=((s.px(P,p)-uv)*w[:,None]).ravel();return np.r_[e,[(p[k]-v)/g for k,(v,g) in (prior or {}).items()]]
        o=least_squares(r,np.zeros(len(free)),loss='soft_l1',f_scale=6.);s.p[free]=p0[free]+o.x*sc[free];e=np.linalg.norm(s.px(P)-uv,axis=1);return e
@njit(fastmath=True,cache=True)
def _rast(P,F,N,A,W,H,Z,NB,AB):
    for t in range(len(F)):
        a,b,c=F[t];x0,y0,z0=P[a];x1,y1,z1=P[b];x2,y2,z2=P[c]
        if z0<=0 or z1<=0 or z2<=0:continue
        D=(x1-x0)*(y2-y0)-(x2-x0)*(y1-y0)
        if abs(D)<1e-9:continue
        for y in range(max(0,int(math.ceil(min(y0,y1,y2)))),min(H-1,int(max(y0,y1,y2)))+1):
            for x in range(max(0,int(math.ceil(min(x0,x1,x2)))),min(W-1,int(max(x0,x1,x2)))+1):
                u=((x-x0)*(y2-y0)-(x2-x0)*(y-y0))/D;v=((x1-x0)*(y-y0)-(x-x0)*(y1-y0))/D
                if u<-1e-6 or v<-1e-6 or u+v>1+1e-6:continue
                w=1-u-v;z=1/(w/z0+u/z1+v/z2)
                if z<Z[y,x]:
                    Z[y,x]=z
                    for k in range(3):NB[y,x,k]=w*N[a,k]+u*N[b,k]+v*N[c,k]
                    AB[y,x]=w*A[a]+u*A[b]+v*A[c]
def render(cam,parts,box=None,k=1.,light=(-.45,.75,.5),ss=2,clay=False):
    """draw [(v,f,n,a)...] from a camera; box: the part of the photograph (x0,y0,x1,y1) wanted, k: scale. Light is given in the camera's axes (right, up, toward us)."""
    box=box or (0,0,*cam.size);k=k*ss;w=int(round((box[2]-box[0])*k));h=int(round((box[3]-box[1])*k));C,R,U,F,f=cam.mat();Z=np.full((h,w),1e9);NB=np.zeros((h,w,3));AB=np.zeros((h,w))
    for v,fc,n,a in parts:
        q=cam.px(v);P=np.column_stack([(q[:,0]-box[0])*k,(q[:,1]-box[1])*k,(v-C)@F]);_rast(P.astype(np.float64),fc.astype(np.int64),n.astype(np.float64),a.astype(np.float64),w,h,Z,NB,AB)
    hit=Z<1e8;n=NB/(np.linalg.norm(NB,axis=2,keepdims=True)+1e-9);n=np.stack([n@R,n@U,-(n@F)],-1);n[...,2]=np.abs(n[...,2]);L=np.array(light,float);L/=np.linalg.norm(L);d=np.clip(n@L,0,1);A=AB.clip(0,1)
    wy=n[...,1]*U[1]+n[...,2]*(-F[1]);rz=2*n[...,2:3]*n-V(0,0,1);ry=rz[...,1]*U[1]-rz[...,2]*F[1];sp=np.clip(rz@L,0,1)**18
    if clay:col=(.10+.62*d+.20*(.6+.4*wy))[...,None]*(.35+.65*A[...,None]**1.5)*V(.86,.80,.74)
    else:
        sky=V(.25,.23,.2)+(V(.75,.85,1.)-V(.25,.23,.2))*np.clip((ry+.3)/1.,0,1)[...,None];fr=.05+.6*(1-n[...,2])**4;col=V(.055,.050,.046)*(d*1.3+(.6+.4*wy)*A*A)[...,None]+sky*(fr*A*A*.8)[...,None]+(sp*.45*A)[...,None]
    col=np.where(hit[...,None],col.clip(0,1)**.4545,V(.79,.83,.87));im=Image.fromarray((col*255).astype(np.uint8)).resize((w//ss,h//ss),Image.LANCZOS);return im,Image.fromarray((hit*255).astype(np.uint8)).resize((w//ss,h//ss))
def sheet(cam,parts,box,k,out,clay=False,grid=0,light=(-.45,.75,.5),lift=1.):
    """photograph | model | model's outline over the photograph"""
    im=Image.open(f'{W}/refs/wm/{cam.photo}.jpg').convert('RGB').crop(tuple(int(x) for x in box));m,mk=render(cam,parts,box,k,light,clay=clay);im=im.resize(m.size,Image.LANCZOS)
    if lift!=1:im=Image.fromarray(((np.asarray(im)/255.)**(1/lift)*255).astype(np.uint8))
    M=np.asarray(mk)>127;E=np.zeros_like(M);E[1:]|=M[1:]!=M[:-1];E[:,1:]|=M[:,1:]!=M[:,:-1];o=np.asarray(im).copy();o[E]=(255,60,40);S=Image.new('RGB',(m.size[0]*3,m.size[1]))
    for i,x in enumerate((im,m,Image.fromarray(o))):S.paste(x,(i*m.size[0],0))
    if grid:
        d=ImageDraw.Draw(S)
        for X in range(int(box[0]//grid+1)*grid,int(box[2]),grid):
            for i in range(2):x=(X-box[0])*k+i*m.size[0];d.line([(x,0),(x,m.size[1])],fill=(255,220,0),width=1);d.text((x+1,1),str(X),fill=(0,255,0))
        for Y in range(int(box[1]//grid+1)*grid,int(box[3]),grid):
            y=(Y-box[1])*k;d.line([(0,y),(2*m.size[0],y)],fill=(255,220,0),width=1);d.text((1,y+1),str(Y),fill=(0,255,0))
    S.save(out,quality=92);return M
def turn(parts,out,H=1.9,views=((0,0),(50,0),(95,0),(180,0),(-90,0),(-40,0)),at=None,size=.0,w=420,h=900,clay=False,fov=None,cols=6):
    """free views: (azimuth, elevation)"""
    ims=[]
    for az,el in views:
        D=8.;c=at if at is not None else V(0,H*.5,0);f=h/(size or H*1.12)*D;cam=Cam('',(w,h),0,1,0,f);a=math.radians(az);e=math.radians(el)
        C=V(*c)+D*V(math.sin(a)*math.cos(e),math.sin(e),math.cos(a)*math.cos(e));F=(V(*c)-C)/D;R=np.cross(F,V(0,1,0));R/=np.linalg.norm(R);U=np.cross(R,F);cam.mat=lambda p=None,q=(C,R,U,F,f):q;ims.append(render(cam,parts,clay=clay)[0])
    n=len(ims);r=(n+cols-1)//cols;S=Image.new('RGB',(w*min(cols,n),h*r))
    for i,x in enumerate(ims):S.paste(x,(i%cols*w,i//cols*h))
    S.save(out,quality=92)
