"""Working from a photograph through its own camera: find the point of the clay that lies under a pixel, draw a line on the stone where the photograph has it,
and see photograph and clay side by side from the same place. Cameras are those of fitpose.py (far-off lens)."""
from clay import *
from clay import _tri
import cv2
from scipy.ndimage import map_coordinates
from fitpose import cam
@njit(fastmath=True,cache=True,parallel=True)
def _march(F,lo,c,O,D,t0,t1,T):
    for i in prange(len(O)):
        t=t0;T[i]=-9.;pf=1.
        while t>t1:
            x=(O[i,0]+D[0]*t-lo[0])/c;y=(O[i,1]+D[1]*t-lo[1])/c;z=(O[i,2]+D[2]*t-lo[2])/c
            if x<0 or y<0 or z<0 or x>F.shape[0]-1 or y>F.shape[1]-1 or z>F.shape[2]-1:t-=.02;continue
            f=_tri(F,x,y,z)
            if f<.0004:T[i]=t;break
            t-=max(min(f,.05)*.75,.0008)
def pick(I,x,y,order=1,out=0.):
    return map_coordinates(I,[y,x],order=order,mode='constant',cval=out)
class Sight:
    def __init__(s,c,a,photo,k=1.):
        s.c=c;s.a=np.array(a,float);s.im=photo;y,q,r=np.radians(s.a[:3]);s.X=np.array([math.cos(y),0,-math.sin(y)]);s.D=np.array([math.sin(y)*math.cos(q),math.sin(q),math.cos(y)*math.cos(q)]);s.U=np.cross(s.D,s.X);s.cr,s.sr=math.cos(r),math.sin(r);s.m=math.exp(s.a[3])
    def bind(s,A,B):
        """A: pixels in the photograph, B: where the same marks fall on the clay; a smooth warp joins the two both ways"""
        from scipy.interpolate import RBFInterpolator as R
        A,B=np.array(A,float),np.array(B,float);s.w=R(A,B-A,smoothing=.5*s.m*.02,kernel='thin_plate_spline',degree=1);s.iw=R(B,A-B,smoothing=.5*s.m*.02,kernel='thin_plate_spline',degree=1);return s
    def ray(s,P,raw=False):
        P=np.atleast_2d(np.asarray(P,float))[:,:2];P=P+s.w(P) if getattr(s,'w',None) is not None and not raw else P;e=(P[:,0]-s.a[4])/s.m;f=-(P[:,1]-s.a[5])/s.m;x=e*s.cr+f*s.sr;h=-e*s.sr+f*s.cr;return x[:,None]*s.X+h[:,None]*s.U
    def hit(s,P,back=None):
        O=s.ray(P);T=np.zeros(len(O));_march(s.c.F,s.c.lo,s.c.c,O,s.D,3.,-3.,T);return O+s.D*T[:,None],T>-5
    def relief(s,H,box,depth,face=.25,mask=None,other=None):
        """press a relief read from the photograph (metres, on photograph pixels) into the clay that this camera sees, fading as the stone turns away"""
        c=s.c;x0,y0,x1,y1=box;z=1.5 if s.m<350 else 1.;w,h=int((x1-x0)*z),int((y1-y0)*z);X,Y=np.meshgrid(x0+(np.arange(w)+.5)/z,y0+(np.arange(h)+.5)/z);O=s.ray(np.stack([X.ravel(),Y.ravel()],1),True);T=np.zeros(len(O));_march(c.F,c.lo,c.c,O,s.D,3.,-3.,T);T=T.reshape(h,w).astype(np.float32)
        I=np.argwhere(np.abs(c.F)<.02).astype(np.int16);P=(I*np.float32(c.c)+c.lo.astype(np.float32)).astype(np.float32);e=P@s.X;f=P@s.U;u=s.a[4]+s.m*(e*s.cr-f*s.sr);v=s.a[5]-s.m*(e*s.sr+f*s.cr);t=pick(T,(u-x0)*z-.5,(v-y0)*z-.5,0,-9.);k=np.abs(P@s.D-t)<.05;I,P,u,v=I[k],P[k],u[k],v[k]
        n=c.grad(c.F,P,c.c*2.5);g=np.clip((n@s.D-face)/.35,0,1);q=np.stack([u,v],1)
        if other is not None:g=g*np.clip((n@s.D-n@other.D)/.24+.5,0,1)      # each point belongs to the camera that sees it more squarely
        if getattr(s,'iw',None) is not None:
            gx,gy=np.meshgrid(np.arange(x0-20,x1+30,10.),np.arange(y0-20,y1+30,10.));d=s.iw(np.stack([gx.ravel(),gy.ravel()],1)).reshape(gx.shape+(2,)).astype(np.float32);q=q+np.stack([pick(d[...,i],(u-x0+20)/10,(v-y0+20)/10) for i in(0,1)],1)
        r=pick(H.astype(np.float32),q[:,0],q[:,1],3);r=np.clip(r,-depth,depth)*g
        if mask is not None:r*=mask(P)
        c.F[I[:,0],I[:,1],I[:,2]]-=r.astype(np.float32);return s
    def line(s,P,w,d,ridge=False,k=None,n=8,jump=.05):
        """draw a groove or a ridge on the clay along a pixel path; broken where the path jumps to something farther off"""
        Q=spline(np.asarray(P,float),n);q,ok=s.hit(Q);o=np.flatnonzero(~ok);st=np.r_[0,np.flatnonzero(np.linalg.norm(np.diff(q,axis=0),axis=1)>jump)+1,len(q)]
        for a,b in zip(st[:-1],st[1:]):
            r=np.arange(a,b);r=r[ok[r]]
            if len(r)>2:s.c.score(q[r],w,d,k,1,False,ridge)
        return s
    def at(s,p):return s.hit([p])[0][0]
    def look(s,x0,y0,x1,y1,z=2.,out=None,L=(-.45,.75,.6)):
        """photograph | clay | the two blended | clay under a raking light"""
        w,h=int((x1-x0)*z),int((y1-y0)*z);X,Y=np.meshgrid(x0+(np.arange(w)+.5)/z,y0+(np.arange(h)+.5)/z);raw=s.w if hasattr(s,'w') else None;s.w=None;P,ok=s.hit(np.stack([X.ravel(),Y.ravel()],1));s.w=raw;n=s.c.grad(s.c.F,P,s.c.c*1.2);R=[]
        ao=np.ones(len(P));
        for d,wt in((.012,.5),(.03,.5),(.07,.45)):ao*=np.clip(1-wt*np.clip(1-s.c.at(s.c.F,P+n*d)/d,0,1),0,1)
        for l in(L,(.9,.25,.35)):
            l=np.array(l)/np.linalg.norm(l);v=l[0]*s.X+l[1]*s.U+l[2]*s.D;g=(.32+.30*n[:,1]+.75*np.clip(n@v,0,1))*ao;g=np.where(ok,np.clip(g,0,1)**.7*235,200);R.append(cv2.merge([(g*.93).reshape(h,w).astype(np.uint8),(g*.98).reshape(h,w).astype(np.uint8),g.reshape(h,w).astype(np.uint8)]))
        ph=cv2.warpAffine(s.im,np.float32([[z,0,-x0*z],[0,z,-y0*z]]),(w,h),flags=cv2.INTER_CUBIC);ph=np.clip((ph/255.)**.75*255*1.15,0,255).astype(np.uint8);I=np.hstack([ph,R[0],cv2.addWeighted(ph,.5,R[0],.5,0),R[1]])
        if out:cv2.imwrite(out,I)
        return I
