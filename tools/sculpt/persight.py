"""Working through a solved perspective camera (fit/*.json): find the clay under a pixel, draw on it, lay plates and cloth along pixel paths, compare photograph and clay."""
from sight import *
from clay import _tri
import cv2,json
@njit(fastmath=True,cache=True,parallel=True)
def _marchp(F,lo,c,O,D,T):
    hi=np.array([F.shape[0]-1,F.shape[1]-1,F.shape[2]-1])*c+lo
    for i in prange(len(D)):
        a=0.;b=1e9;T[i]=-1.
        for k in range(3):
            d=D[i,k] if abs(D[i,k])>1e-9 else 1e-9;u=(lo[k]-O[k])/d;v=(hi[k]-O[k])/d;a=max(a,min(u,v));b=min(b,max(u,v))
        t=a+.001
        while t<b:
            f=_tri(F,(O[0]+D[i,0]*t-lo[0])/c,(O[1]+D[i,1]*t-lo[1])/c,(O[2]+D[i,2]*t-lo[2])/c)
            if f<.0003:T[i]=t;break
            t+=max(min(f,.05)*.8,.0006)
class PS:
    def __init__(s,c,q,size,photo=None,R=None,t=None,k=1.):
        """q: camera (place, yaw, pitch, roll, log focal length over the long side). R,t,k: frame of the clay in the scene, p_scene = k R p + t"""
        s.c=c;s.q=np.array(q,float);s.sz=size;a,b,r=s.q[3:6];f=np.array([np.sin(a)*np.cos(b),np.sin(b),-np.cos(a)*np.cos(b)]);X=np.array([np.cos(a),0,np.sin(a)]);U=np.cross(X,f);s.M=np.array([X*np.cos(r)-U*np.sin(r),X*np.sin(r)+U*np.cos(r),f]);s.O=s.q[:3];s.f=max(size)*np.exp(s.q[6])
        if R is not None:s.O=R.T@(s.O-t)/k;s.M=s.M@R
        s.im=cv2.imread(photo) if isinstance(photo,str) else photo;s.D=-s.M[2];s.sh=np.zeros(2)
    def rays(s,P):P=np.atleast_2d(np.asarray(P,float))[:,:2]-s.sh;d=np.stack([(P[:,0]-s.sz[0]/2)/s.f,(s.sz[1]/2-P[:,1])/s.f,np.ones(len(P))],1)@s.M;return d/np.linalg.norm(d,axis=1,keepdims=True)
    def px(s,X):d=(np.atleast_2d(X)-s.O)@s.M.T;return np.stack([s.sz[0]/2+s.f*d[:,0]/d[:,2],s.sz[1]/2-s.f*d[:,1]/d[:,2]],1)+s.sh
    def hit(s,P,F=None):
        D=s.rays(P);T=np.zeros(len(D));_marchp(s.c.F if F is None else F,s.c.lo.astype(float),float(s.c.c),s.O,D,T);return s.O+D*T[:,None],T>0
    def at(s,p):return s.hit([p])[0][0]
    def on(s,P,z):
        """points where the rays meet z (number or one for each)"""
        D=s.rays(P);t=(np.asarray(z)-s.O[2])/D[:,2];return s.O+D*t[:,None]
    def onx(s,P,x):D=s.rays(P);t=(np.asarray(x)-s.O[0])/D[:,0];return s.O+D*t[:,None]
    def line(s,P,w,d,ridge=False,k=None,n=8,jump=.04,mask=None):
        Q=spline(np.asarray(P,float),n);q,ok=s.hit(Q)
        if mask is not None:ok&=mask(q)
        st=np.r_[0,np.flatnonzero(np.linalg.norm(np.diff(q,axis=0),axis=1)>jump)+1,len(q)]
        for a,b in zip(st[:-1],st[1:]):
            r=np.arange(a,b);r=r[ok[r]]
            if len(r)>2:s.c.score(q[r],w,d,k,1,False,ridge)
        return s
    def fold(s,P,w,d):
        """a fold of cloth: a round back on one side (w>0: under/right of the path) and a sharp deep hollow"""
        P=spline(np.array(P,float),6);t=np.gradient(P,axis=0);t/=np.linalg.norm(t,axis=1,keepdims=True)+1e-9;n=np.stack([-t[:,1],t[:,0]],1);q,ok=s.hit(P[len(P)//2][None]);m=s.f/max(.3,np.linalg.norm(q[0]-s.O)) if ok[0] else s.f/5;s.line(P+n*w*.55*m,abs(w)*1.15,d*.8,True,abs(w)*.6,1);s.line(P-n*w*.25*m,abs(w)*.7,d,False,abs(w)*.12,1);return s
    def plate(s,A,B,t,o=.004,nu=48,nv=14,k=0,F=None,smooth=3.,bulge=0.,toward=None):
        """a flap of cloth between two pixel paths, laid on what the camera sees there, o metres proud"""
        A=spline(np.array(A,float),10);B=spline(np.array(B,float),10);rs=lambda P:np.stack([np.interp(np.linspace(0,1,nu),np.r_[0,np.cumsum(np.linalg.norm(np.diff(P,axis=0),axis=1))]/np.linalg.norm(np.diff(P,axis=0),axis=1).sum(),P[:,i]) for i in(0,1)],1);A,B=rs(A),rs(B);v=np.linspace(0,1,nv);G=A[:,None]*(1-v[None,:,None])+B[:,None]*v[None,:,None];D=s.rays(G.reshape(-1,2));q,ok=s.hit(G.reshape(-1,2),F);T=np.linalg.norm(q-s.O,axis=1);T=np.where(ok,T,np.median(T[ok]) if ok.any() else 5.).reshape(nu,nv)
        from scipy.ndimage import gaussian_filter,median_filter
        T=gaussian_filter(median_filter(T,5,mode='nearest'),smooth,mode='nearest');oo=o+bulge*np.sin(v*math.pi)[None];P=s.O+D.reshape(nu,nv,3)*(T-oo)[...,None];s.c.sheet(P,t,k);return P
    def skinmap(s,box,F=None,z=1.):
        """how far the clay lies from the lens under every pixel of a box"""
        x0,y0,x1,y1=box;w,h=int((x1-x0)*z),int((y1-y0)*z);X,Y=np.meshgrid(x0+(np.arange(w)+.5)/z,y0+(np.arange(h)+.5)/z);D=s.rays(np.stack([X.ravel(),Y.ravel()],1));T=np.zeros(len(D));_marchp(s.c.F if F is None else F,s.c.lo.astype(float),float(s.c.c),s.O,D,T);return T.reshape(h,w)
    def patch(s,poly,o,F=None,deep=.05,roll=0.,rw=.012,n=6,soft=0.,cut=False,put=True,closed=True,lift=None):
        """a layer of cloth or leather with the outline poly (pixels), o metres thick, cut square at its edge and lying on the clay the camera sees; roll lifts the rim. lift(u,v) adds more, in pixels' frame"""
        c=s.c;B=c.F if F is None else F;Q=spline(np.array(list(poly)+[poly[0]],float),n)[:-1] if n>1 else np.array(poly,float);x0,y0=np.floor(Q.min(0)-30);x1,y1=np.ceil(Q.max(0)+30);z=3. if max(x1-x0,y1-y0)<500 else 2.;w,h=int((x1-x0)*z),int((y1-y0)*z);M=np.zeros((h,w),np.uint8);cv2.fillPoly(M,[np.round((Q-[x0,y0])*z*16).astype(np.int32)],255,cv2.LINE_8,4)
        sd=(cv2.distanceTransform(255-M,cv2.DIST_L2,5)-cv2.distanceTransform(M,cv2.DIST_L2,5)).astype(np.float32)/z;T=s.skinmap((x0,y0,x1,y1),B,.5);T=np.where(T<0,1e3,T);I=np.argwhere(np.abs(B)<max(.05,o+.03)).astype(np.int32);P=I*c.c+c.lo;d=(P-s.O)@s.M.T;u=s.sz[0]/2+s.f*d[:,0]/d[:,2]+s.sh[0];v=s.sz[1]/2-s.f*d[:,1]/d[:,2]+s.sh[1];k=(u>x0+1)&(u<x1-1)&(v>y0+1)&(v<y1-1);I,P,u,v,d=I[k],P[k],u[k],v[k],d[k]
        r=np.linalg.norm(P-s.O,axis=1);from scipy.ndimage import minimum_filter as mf
        t=mf(T,3)[np.clip(((v-y0)*.5).astype(int),0,T.shape[0]-1),np.clip(((u-x0)*.5).astype(int),0,T.shape[1]-1)];k=r-t<deep;I,P,u,v,r,d=I[k],P[k],u[k],v[k],r[k],d[k]
        e=pick(sd,(u-x0)*z-.5,(v-y0)*z-.5)*d[:,2]/s.f;b=B[I[:,0],I[:,1],I[:,2]];oo=o+roll*np.exp(-np.clip(-e,0,None)/rw)
        if lift is not None:oo=oo+lift(u,v)
        if cut:g=np.maximum(c.F[I[:,0],I[:,1],I[:,2]],np.minimum(-e,b+o));c.F[I[:,0],I[:,1],I[:,2]]=g.astype(np.float32);return s
        g=np.maximum(b-oo,e)
        if soft:h=np.maximum(soft-np.abs(c.F[I[:,0],I[:,1],I[:,2]]-g),0)/soft;c.F[I[:,0],I[:,1],I[:,2]]=(np.minimum(c.F[I[:,0],I[:,1],I[:,2]],g)-h*h*soft*.25).astype(np.float32)
        else:c.F[I[:,0],I[:,1],I[:,2]]=np.minimum(c.F[I[:,0],I[:,1],I[:,2]],g).astype(np.float32)
        return s
    def inside(s,poly,P,n=6):
        """signed distance in metres of points P from the prism through the lens over poly (negative inside)"""
        Q=spline(np.array(list(poly)+[poly[0]],float),n)[:-1] if n>1 else np.array(poly,float);x0,y0=np.floor(Q.min(0)-60);x1,y1=np.ceil(Q.max(0)+60);z=2.;M=np.zeros((int((y1-y0)*z),int((x1-x0)*z)),np.uint8);cv2.fillPoly(M,[np.round((Q-[x0,y0])*z*16).astype(np.int32)],255,cv2.LINE_8,4);sd=(cv2.distanceTransform(255-M,cv2.DIST_L2,5)-cv2.distanceTransform(M,cv2.DIST_L2,5)).astype(np.float32)/z;d=(P-s.O)@s.M.T;q=s.px(P);return pick(sd,(q[:,0]-x0)*z-.5,(q[:,1]-y0)*z-.5,1,60.)*d[:,2]/s.f
    def look(s,x0,y0,x1,y1,z=1.,out=None,L=(-.45,.75,.6),F=None,gamma=.75,panes=4):
        w,h=int((x1-x0)*z),int((y1-y0)*z);X,Y=np.meshgrid(x0+(np.arange(w)+.5)/z,y0+(np.arange(h)+.5)/z);F=s.c.F if F is None else F;P,ok=s.hit(np.stack([X.ravel(),Y.ravel()],1),F);n=s.c.grad(F,P,s.c.c*1.2);R=[];ao=np.ones(len(P));V_=s.M
        for d,wt in((.012,.5),(.03,.5),(.07,.45)):ao*=np.clip(1-wt*np.clip(1-s.c.at(F,P+n*d)/d,0,1),0,1)
        for l in(L,(.9,.25,.35)):
            l=np.array(l)/np.linalg.norm(l);v=l[0]*V_[0]+l[1]*V_[1]-l[2]*V_[2];g=(.32+.30*n[:,1]+.75*np.clip(n@v,0,1))*ao;g=np.where(ok,np.clip(g,0,1)**.7*235,200);R.append(cv2.merge([(g*.93).reshape(h,w).astype(np.uint8),(g*.98).reshape(h,w).astype(np.uint8),g.reshape(h,w).astype(np.uint8)]))
        ph=cv2.warpAffine(s.im,np.float32([[z,0,-x0*z],[0,z,-y0*z]]),(w,h),flags=cv2.INTER_AREA if z<1 else cv2.INTER_CUBIC);ph=np.clip((ph/255.)**gamma*255*1.15,0,255).astype(np.uint8);I=np.hstack([ph,R[0],cv2.addWeighted(ph,.5,R[0],.5,0),R[1]][:panes])
        if out:cv2.imwrite(out,I,[1,88])
        return I
