"""Helpers for the carvings on 55 Broadway: clay laid out in the pixels of a straight-on photograph, and a quick shaded front view beside it."""
from clay import *
from scipy.ndimage import gaussian_filter
V=lambda *a:np.array(a,float)
class Rel(Clay):
    def setup(s,cx,base,ppm):s.cx=cx;s.base=base;s.ppm=ppm;return s
    def q(s,u,v,z):return V((u-s.cx)/s.ppm,(s.base-v)/s.ppm,z)
    def t(s,P,r,k=.03,n=6,**o):
        """tube through picture points (u,v,z); r in metres (one, or one a point)"""
        return s.tube([s.q(*p) for p in P],r,k,n,**o)
    def e(s,p,r,k=.03,ypr=(0,0,0),**o):return s.ell(s.q(*p),r,k,ypr,**o)
    def box(s,u0,u1,v0,v1,z0,z1,k=.02,rd=.02,sub=False):
        a=s.q(u0,v1,z0);b=s.q(u1,v0,z1);return s.ell((a+b)/2,np.maximum((b-a)/2,.004),k,sub=sub,box=rd)
    def groove(s,P,w=.022,d=.02,k=.004,ridge=False,n=8,taper=4):
        """line drawn on the front skin through picture points (u,v): an even V cut (or a raised fold)"""
        Q=spline(np.array([[u,v] for u,v in P],float),n);X=np.array([s.q(u,v,0) for u,v in Q]);L=np.r_[0,np.cumsum(np.linalg.norm(np.diff(X,axis=0),axis=1))];m=max(6,int(L[-1]/(s.c*1.5)));l=np.linspace(0,L[-1],m);X=np.stack([np.interp(l,L,X[:,a]) for a in range(3)],1);X[:,2]=s.front(X);X=X[X[:,2]>-5]
        if len(X)<4:return
        X[:,2]=gaussian_filter(X[:,2],3,mode='nearest');g=s.grad(s.F,X,s.c*2);g=np.stack([gaussian_filter(g[:,a],3,mode='nearest') for a in range(3)],1);g/=np.linalg.norm(g,axis=1,keepdims=True);t=np.linspace(0,1,len(X));e=np.clip(np.minimum(t,1-t)*taper,0,1)**.7;r=max(w*.5,1.1*s.c)
        if ridge:s.tube(X+g*(d*e-r)[:,None],np.full(len(X),r),k,1);return
        f=0.
        while True:
            q=max(.85*s.c,r*(1-f*.6));s.tube(X+g*(q*.5-d*e*f)[:,None],q*(.45+.55*e),k,1,sub=True)
            if f>=1:break
            f=min(1,f+r*.8/max(d,.001))
    def front(s,X):
        i=np.clip(np.round((X[:,0]-s.lo[0])/s.c).astype(int),0,s.n[0]-1);j=np.clip(np.round((X[:,1]-s.lo[1])/s.c).astype(int),0,s.n[1]-1);D=s.F[i,j]<0;k=D.shape[1]-1-np.argmax(D[:,::-1],1);z=s.lo[2]+k*s.c;return np.where(D.any(1),z,-9.)
    def prism(s,UV,z0,z1,k=.004,rd=.0,bev=0,sub=False,lean=(0,0)):
        """flat-faced block: an outline (u,v) in the picture, from depth z0 to z1; lean: how z1 falls off per metre along x and y; bev: 45 degree edge"""
        P=np.array([s.q(u,v,0)[:2] for u,v in UV]);a=sum(P[i-1][0]*P[i][1]-P[i][0]*P[i-1][1] for i in range(len(P)))
        if a<0:P=P[::-1]
        m=k+3*s.c;i0,i1=s._box(V(*P.min(0),z0),V(*P.max(0),z1+abs(lean[0])+abs(lean[1])*.5),m);G=np.stack(np.meshgrid(*[np.arange(i0[a],i1[a])*s.c+s.lo[a] for a in range(3)],indexing='ij'),-1).astype(np.float32);C=P.mean(0)
        x=G[:,:,0,0];y=G[:,:,0,1];D2=np.full(x.shape,1e9);ins=np.zeros(x.shape,bool)
        for i in range(len(P)):
            A,B=P[i-1],P[i];e=B-A;wx=x-A[0];wy=y-A[1];t=np.clip((wx*e[0]+wy*e[1])/(e@e+1e-12),0,1);D2=np.minimum(D2,(wx-e[0]*t)**2+(wy-e[1]*t)**2);g=(A[1]>y)!=(B[1]>y);ins^=g&(x<A[0]+(y-A[1])*e[0]/(e[1] if abs(e[1])>1e-9 else 1e-9))
        ed=(np.sqrt(D2)*np.where(ins,-1,1))[:,:,None];zf=(G[...,2]-(z1+lean[0]*(G[...,0]-C[0])+lean[1]*(G[...,1]-C[1])))/math.sqrt(1+lean[0]**2+lean[1]**2);D=np.maximum(ed,zf)
        if bev:D=np.maximum(D,(ed+zf+bev)*.7071)
        D=np.maximum(D,z0-G[...,2]).astype(np.float32);sl=tuple(slice(i0[a],i1[a]) for a in range(3));F=s.F[sl]
        sm=lambda a,b:np.minimum(a,b)-np.maximum(k-np.abs(a-b),0)**2/(4*max(k,1e-6))
        s.F[sl]=-sm(-F,D) if sub else sm(F,D);return s
    def fan(s,A,C,n,r,k=.012,r2=None,sub=False):
        """n folds between line A and line C (lists of (u,v,z))"""
        A=np.array(A,float);C=np.array(C,float)
        for i in range(n):f=i/(n-1);s.t(A*(1-f)+C*f,r if r2 is None else r*(1-f)+r2*f,k,sub=sub)
    def pleats(s,A,B,n,z,amp,t=.05,k=.006,sharp=1.6,top=.15,rev=False,nu=110,nv=16):
        """cloth between top line A and bottom line B ((u,v),(u,v)): saw-edged folds, each one lapping hard over the next"""
        P=[]
        for i in range(nu):
            f=i/(nu-1);h=(f*n)%1. if f<1 else 1.;h=(1-h if rev else h)**sharp;R=[]
            for j in range(nv):g=j/(nv-1);a=f*(A[1][0]-A[0][0])+A[0][0],f*(A[1][1]-A[0][1])+A[0][1];b=f*(B[1][0]-B[0][0])+B[0][0],f*(B[1][1]-B[0][1])+B[0][1];R.append(s.q(a[0]*(1-g)+b[0]*g,a[1]*(1-g)+b[1]*g,(z[0]*(1-g)+z[1]*g)+amp*h*(top+(1-top)*g**.8)))
            P.append(R)
        s.sheet(np.array(P),t,k);return s
    def view(s,photo,out,box,light=(-.35,.75,.55),yaw=0,W=700):
        from PIL import Image
        F=s.F;X=None
        if yaw:
            from scipy.ndimage import rotate
            F=rotate(np.pad(F,((0,0),(0,0),(60,60)),constant_values=.1),yaw,axes=(0,2),reshape=False,order=1,cval=.1)
        D=F<0;any_=D.any(2);k=F.shape[2]-1-np.argmax(D[:,:,::-1],2);k=np.minimum(k,F.shape[2]-2);I,J=np.indices(k.shape);a=F[I,J,k];b=F[I,J,k+1];z=(k+np.clip(a/(a-b+1e-9),0,1))*s.c;z=np.where(any_,z,0)
        gx,gy=np.gradient(z,s.c);n=np.stack([-gx,-gy,np.ones_like(z)],-1);n/=np.linalg.norm(n,axis=-1,keepdims=True);L=V(*light);L/=np.linalg.norm(L);sh=.28+.72*np.clip(n@L,0,1)
        bl=gaussian_filter(z,.10/s.c);ao=np.clip(1-(bl-z)*3.2,.35,1.1);im=np.where(any_,sh*ao,.95)*225;im=np.clip(im,0,255).astype(np.uint8).T[::-1]
        m=Image.fromarray(im).convert('RGB')
        if yaw:m=m.resize((int(W*.75),int(W*.75*m.height/m.width)),3);m.save(out);return
        # the same window of the photograph
        u0,v0,u1,v1=box;ph=Image.open(photo).convert('RGB');kx=ph.width/getattr(s,'pw',1848);ph=ph.crop([int(t*kx) for t in box]).resize((W,int(W*(v1-v0)/(u1-u0))),3)
        x0=(u0-s.cx)/s.ppm;x1=(u1-s.cx)/s.ppm;y0=(s.base-v1)/s.ppm;y1=(s.base-v0)/s.ppm;H=s.n[1]*s.c+s.lo[1];m=m.transform((W,ph.height),Image.AFFINE,((x1-x0)/W/s.c,0,(x0-s.lo[0])/s.c,0,(y1-y0)/ph.height/s.c,(H-y1)/s.c),2,fillcolor=(240,240,240))
        r=Image.new('RGB',(W*2+6,ph.height));r.paste(ph,(0,0));r.paste(m,(W+6,0));r.save(out,quality=90)
