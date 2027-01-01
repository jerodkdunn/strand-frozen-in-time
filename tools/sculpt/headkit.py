"""Heads of real people: the resting anatomical head pulled, mark by mark, to the face solved from photographs (fit/facefit.py), then eyes, lids, lips and brows cut along those same marks.
Work is done in the frame of the resting head (x to his left, y up, z forward, size of life) and laid over into the frame of the statue at the end."""
from dress import *
from body import _joint
from persight import PS
from scipy.interpolate import RBFInterpolator
from scipy.ndimage import map_coordinates,gaussian_filter as gf
import cv2,pickle
nrm=lambda a:a/np.maximum(np.linalg.norm(a,axis=-1,keepdims=True),1e-9)
LID=([33,246,161,160,159,158,157,173,133],[33,7,163,144,145,153,154,155,133]);LIDL=([263,466,388,387,386,385,384,398,362],[263,249,390,373,374,380,381,382,362])
LIP=dict(up=[61,185,40,39,37,0,267,269,270,409,291],lo=[61,146,91,181,84,17,314,405,321,375,291],iu=[78,191,80,81,82,13,312,311,310,415,308],il=[78,95,88,178,87,14,317,402,318,324,308]);BROW=([46,53,52,65,55],[70,63,105,66,107]);BROWL=([276,283,282,295,285],[300,293,334,296,336])
def resample(c,R,t,k,lo,hi,cell):
    """the clay of a resting head turned, scaled and set in the frame of the statue"""
    o=Clay(lo,hi,cell,.03);n=o.n;out=np.zeros(n,np.float32);ys=np.stack(np.meshgrid(np.arange(n[1]),np.arange(n[2]),indexing='ij'),-1).reshape(-1,2)
    for i in range(n[0]):P=np.column_stack([np.full(len(ys),i),ys])*cell+o.lo;q=((P-t)@R/k-c.lo)/c.c;out[i]=map_coordinates(c.F,q.T,order=1,mode='nearest').reshape(n[1],n[2])*k
    o.F=out;return o
class Head:
    def __init__(h,fit,cell=.0028,anchors=(),low=1.44,push=None,neck=1.,lipset={},eyeset={},earturn=None,**sh):
        h.lipset=lipset;h.eyeset=eyeset
        """anchors: (place on the resting head, where it goes) for skull, ears, neck"""
        Z=np.load(fit);h.R,h.t,h.s,M,N=Z['R'],Z['t'],float(Z['s']),Z['M'],Z['N'];c0=np.array([0,1.63,.05]);h.t=h.t-h.R@c0*h.s;dq=np.linalg.norm(M[:,None]-M[None],axis=2);wq=np.exp(-.5*(dq/.0055)**2);N=N.copy();mid_=[(a+b)/2 for a,b in zip(N[LIP['up']]-M[LIP['up']],N[LIP['lo']]-M[LIP['lo']])]
        for a,b,d_ in zip(LIP['iu'],LIP['il'],mid_):N[a]=M[a]+d_;N[b]=M[b]+d_
        N=M+(wq@(N-M))/wq.sum(1,keepdims=True);h.N=N;sh={**dict(sex='male',age='young',muscle='averagemuscle',more={}),**sh};v=shaped(**sh);v=v-[0,v[base()[1]].reshape(-1,3)[:,1].min(),0];rest_=shaped();rest_=rest_-[0,rest_[base()[1]].reshape(-1,3)[:,1].min(),0];f=base()[1]
        u=np.unique(f);hd=rest_[u];hd=hd[(hd[:,1]>1.40)];from scipy.spatial import cKDTree
        dd,_=cKDTree(M).query(hd);far=hd[(dd>.050)|(hd[:,2]<.035)];rs=np.random.default_rng(1);far=far[rs.permutation(len(far))[:160]];A=np.array([a for a,b in anchors]).reshape(-1,3);B=np.array([b for a,b in anchors]).reshape(-1,3)
        if len(A):dd,_=cKDTree(A).query(far);far=far[dd>.045]
        if 'S' in Z.files:      # the skull and ears were measured too: the far parts follow them
            f_=RBFInterpolator(Z['S'],Z['T']-Z['S'],kernel='linear',smoothing=.002);B2=far+f_(far)*np.clip((far[:,1:2]-1.44)/.06,0,1);A=np.vstack([A,Z['S']]);B=np.vstack([B,Z['T']])
        else:B2=far
        S=np.vstack([M,far,A]);T=np.vstack([N,B2,B]);w=RBFInterpolator(S,T-S,kernel='linear',smoothing=.004,neighbors=None);h.w=w
        sel=rest_[:,1]>1.30;q=rest_.copy();q[sel]+=w(rest_[sel])*np.clip((rest_[sel][:,1:2]-1.38)/.06,0,1)
        if earturn:      # ears swung out about the line where they join the cheek
            a,k=np.radians(earturn[0]),earturn[1];X=rest_;e=np.clip((np.abs(X[:,0])-.0715)/.005,0,1)*(X[:,2]>.024)*(X[:,2]<.066)*(X[:,1]>1.578)*(X[:,1]<1.664)
            for g in(1,-1):
                i=np.flatnonzero((e>0)&(X[:,0]*g>0));pv=np.array([g*.072,1.622,.058]);d=(X[i]-pv)*k;r=np.column_stack([d[:,0]*np.cos(a)-g*d[:,2]*np.sin(a),d[:,1],d[:,2]*np.cos(a)+g*d[:,0]*np.sin(a)]);q[i]+=(r+pv-X[i])*e[i][:,None]
        h.v=q
        c=h.c=Clay((-.16,low,-.16),(.16,1.86,.26),cell,.02);k=np.full(len(q),-1);k[u]=np.arange(len(u));V_=q[u];F_=k[f];lab=np.zeros(len(u),int);keep=(V_[:,1]>low-.06)&(abs(V_[:,0])<.30);F_=F_[keep[F_].all(1)]
        for _ in range(2):V_,F_,lab=refine(V_,F_,lab)
        cc=Clay((-.16,low,-.16),(.16,1.86,.26),max(cell,.0028),.02);b,_=field(cc,V_,F_,lab);b=gf(np.clip(b,-.06,.06),.55)
        if cc.c>cell:
            from scipy.ndimage import zoom
            ax=[np.arange(c.n[i])*c.c/cc.c for i in range(3)];i0=[np.minimum(a.astype(int),cc.n[i]-2) for i,a in enumerate(ax)];w_=[(a-j).astype(np.float32) for a,j in zip(ax,i0)]
            b=b[i0[0]]*(1-w_[0])[:,None,None]+b[i0[0]+1]*w_[0][:,None,None];b=b[:,i0[1]]*(1-w_[1])[None,:,None]+b[:,i0[1]+1]*w_[1][None,:,None];b=b[:,:,i0[2]]*(1-w_[2])+b[:,:,i0[2]+1]*w_[2]
        h.body=b.astype(np.float32);c.F=h.body.copy();h.cell=cell
        eR=rest_[_joint('joint-r-eye')].mean(0);eL=rest_[_joint('joint-l-eye')].mean(0);h.eye=[]
        for lid in(LID,LIDL):
            k_=lid[0]+lid[1];h.eye.append((eR if lid is LID else eL)+np.mean(w(M[k_]),0))
        h.ball=.0124;h.front_skin(V_,F_)
    def P(h,i):return h.N[i]
    def front(h,P,lift=0.):
        """points dropped on the skin from straight ahead"""
        c=h.c;P=np.atleast_2d(np.array(P,float));o=[]
        for p in P:
            z=np.linspace(.24,-.02,261);f=c.at(c.F,np.column_stack([np.full(261,p[0]),np.full(261,p[1]),z]));i=np.flatnonzero(f<0);o.append([p[0],p[1],(z[i[0]] if len(i) else .1)+lift])
        return np.array(o)
    def side(h,P,g,lift=0.):
        """points (y,z) dropped on the skin from his left (g=1) or right"""
        c=h.c;o=[]
        for y,z in P:
            x=np.linspace(.155,0,200)*g;f=c.at(c.F,np.column_stack([x,np.full(200,y),np.full(200,z)]));i=np.flatnonzero(f<0);o.append([(x[i[0]] if len(i) else g*.07)+g*lift,y,z])
        return np.array(o)
    def soften(h,C,r,sig):
        """melt away the pinched edges of the resting mesh inside an ellipsoid r round C"""
        c=h.c;i0=np.clip(((C-r*1.6-c.lo)/c.c).astype(int),0,c.n-1);i1=np.clip(((C+r*1.6-c.lo)/c.c).astype(int)+1,1,c.n);sl=tuple(slice(a,b) for a,b in zip(i0,i1));pad=tuple(slice(max(0,a-8),b+8) for a,b in zip(i0,i1));G=gf(np.clip(c.F[pad],-.02,.02),sig/c.c);G=G[tuple(slice(a-max(0,a-8),a-max(0,a-8)+b-a) for a,b in zip(i0,i1))];X=np.stack(np.meshgrid(*[np.arange(a,b)*c.c+o for a,b,o in zip(i0,i1,c.lo)],indexing='ij'),-1);w=np.clip(2.2-1.7*np.linalg.norm((X-C)/r,axis=-1),0,1);c.F[sl]=(c.F[sl]*(1-w)+G*w).astype(np.float32)
    def front_skin(h,V_,F_,px=.0005):
        """lids and lips as the eye sees them from straight ahead: free of the pockets behind them"""
        import trimesh;from numba import njit
        sys.path.insert(0,os.path.dirname(os.path.abspath(__file__))+'/../fit');from headmap import zbuf
        c=h.c;T=np.vstack([F_[:,:3],F_[:,[0,2,3]]]);q=V_;nt=len(T)
        for e in h.eye:b=trimesh.creation.icosphere(4,h.ball);T=np.vstack([T,b.faces+len(q)]);q=np.vstack([q,b.vertices+e])
        x0,y0,w,hh=-.075,1.50,int(.15/px),int(.24/px);P=np.stack([(q[:,0]-x0)/px,(q[:,1]-y0)/px,q[:,2]],1);Z=np.full((hh,w),-1e9);I=np.full((hh,w),-1);zbuf(P,T,Z,I);Z=np.where(Z<-1,0,Z);h.Z=Z
        Z=h.lips(Z,x0,y0,px);Z=h.eyes(Z,x0,y0,px);h.Z=Z;Zs=gf(Z,1.5);gy,gx=np.gradient(Zs,px);k=gf(1/np.sqrt(1+np.minimum(gf(gx,2.)**2+gf(gy,2.)**2,6.)),5.);X=[np.arange(c.n[a])*c.c+c.lo[a] for a in range(3)];U,V__=np.meshgrid(X[0],X[1],indexing='ij');g=[(V__-y0)/px,(U-x0)/px];z2=map_coordinates(Zs,g,order=1,mode='nearest');k2=map_coordinates(k,g,order=1,mode='nearest');W=np.zeros_like(U)
        LP=[h.N[i] for i in(61,291,0,17)];mc=np.array([(LP[0][0]+LP[1][0])/2,(LP[2][1]+LP[3][1])/2]);wd=abs(LP[1][0]-LP[0][0])/2
        for C,rx,ry in[(e,.0215,.0165) for e in h.eye]+[(mc,wd*1.45,.0150)]:W=np.maximum(W,np.clip((1.25-np.hypot((U-C[0])/rx,(V__-C[1])/ry))/.30,0,1))
        st_=map_coordinates(gf(np.hypot(gf(gx,1.5),gf(gy,1.5)),2.),g,order=1,mode='nearest');W=W*np.clip((2.6-st_)/1.2,0,1);W=W*W*(3-2*W);f=np.clip((X[2][None,None]-z2[...,None])*k2[...,None],-.03,.03);w3=W[...,None]*np.clip((X[2][None,None]-z2[...,None]+.022)/.006,0,1);c.F=(c.F*(1-w3)+f*w3).astype(np.float32)
    def lips(h,Z,x0,y0,px,full=(.0013,.0016),gap=.0026):
        """the closed mouth modelled anew: the curve of the teeth carried across from the skin round it, then two lips between the marks, parted by a sharp line"""
        from scipy.interpolate import RBFInterpolator
        N=h.N;up,lo=[N[LIP[k]] for k in('up','lo')];f=getattr(h,'lipset',{});full=f.get('full',full);gap=f.get('gap',gap)
        def cur(P,x):o=np.argsort(P[:,0]);Q=spline(P[o][:,:2],6);o=np.argsort(Q[:,0]);return np.interp(x,Q[o,0],Q[o,1])
        a,b=up[0,0],up[-1,0];a,b=min(a,b),max(a,b);xx=np.arange(Z.shape[1])*px+x0;yy=(np.arange(Z.shape[0])*px+y0)[:,None];yu,yl=cur(up,xx),cur(lo,xx);ym=yl+(yu-yl)*f.get('part',.50);xn=np.clip((xx-(a+b)/2)/((b-a)/2),-1.3,1.3);e=np.clip(1-np.abs(xn)**3.5,0,1)
        C=np.vstack([up,lo[::-1]])[:,:2];c0=C.mean(0);R=[]
        for d_ in(.0045,.0075):
            for x in np.linspace(a-d_*.6,b+d_*.6,13):R+=[(x,np.interp(x,xx,yu)+d_),(x,np.interp(x,xx,yl)-d_*1.15)]
            R+=[(a-d_*1.1,np.interp(a,xx,ym)),(b+d_*1.1,np.interp(b,xx,ym))]
        R=np.array(R);zr=map_coordinates(gf(Z,2.),[(R[:,1]-y0)/px,(R[:,0]-x0)/px],order=1);rb=RBFInterpolator(R*100,zr,kernel='thin_plate_spline',smoothing=.02)
        iy=slice(int((C[:,1].min()-.012-y0)/px),int((C[:,1].max()+.012-y0)/px));ix=slice(int((a-.012-x0)/px),int((b+.012-x0)/px));X,Y=np.meshgrid(xx[ix],yy[iy,0]);S=rb(np.column_stack([X.ravel(),Y.ravel()])*100).reshape(X.shape);u,m,l,E=yu[ix],ym[ix],yl[ix],e[ix]
        t=(Y-m)/np.maximum(u-m,.0012);q=(m-Y)/np.maximum(m-l,.0012);A=np.where((t>0)&(t<1),np.sqrt(np.clip(1-((t-.30)/np.where(t<.30,.34,.70))**2,0,1)),0);B=np.where((q>0)&(q<1),np.sqrt(np.clip(1-((q-.38)/np.where(q<.38,.42,.62))**2,0,1)),0)
        H=S+E*(full[0]*gf(A,1.5)+full[1]*gf(B,1.5))-gap*np.clip(1.06-np.abs(xn[ix])**4,0,1)*np.exp(-np.abs((Y-m)/.0009)**1.4)-.0007*E*np.exp(-((Y-l+.0035)/.003)**2)-.0011*np.exp(-((np.abs(X-(a+b)/2)-(b-a)/2-.0005)/.0030)**2-((Y-m+.001)/.0035)**2)
        r=np.maximum(np.abs(X-(a+b)/2)/((b-a)/2+.007),np.maximum((Y-u)/.007+.0,(l-Y)/.008));w=np.clip((1.25-r)/.5,0,1);w=w*w*(3-2*w);Z=Z.copy();Z[iy,ix]=Z[iy,ix]*(1-w)+H*w;return Z
    def eyes(h,Z,x0,y0,px):
        """lids with an edge of their own thickness round a true ball, a fold above them, iris ringed and pupil sunk with a light left standing in it"""
        f=dict(iris=.0056,pupil=.0030,deep=.0034,edge=.0014,fold=.0013,at=.0052,look=(0.,0.),hood=0.,bag=0.,wide=(0.,0.));f.update(getattr(h,'eyeset',{}));N=h.N;Z=Z.copy()
        for e,L in zip(h.eye,(LID,LIDL)):
            up,lo=N[L[0]],N[L[1]];a,b=sorted((up[0,0],up[-1,0]));xx=np.arange(Z.shape[1])*px+x0;yy=(np.arange(Z.shape[0])*px+y0)[:,None]
            def cur(P,k):o=np.argsort(P[:,0]);Q=spline(P[o],6);o=np.argsort(Q[:,0]);return np.interp(xx,Q[o,0],Q[o,k])
            mid=(a+b)/2;xn=np.clip((xx-mid)/((b-a)/2),-1,1);yu=cur(up,1)+f['wide'][0]*(1-xn**2);yl=cur(lo,1)-f['wide'][1]*(1-xn**2);P=np.vstack([up,lo]);q=np.polyfit(P[:,0]-mid,P[:,2],2);zm=np.polyval(q,np.clip(xx,a-.004,b+.004)-mid)[None]
            M=((yy<yu)&(yy>yl)&(xx>a)&(xx<b)).astype(np.uint8);d=cv2.distanceTransform(1-M,cv2.DIST_L2,5)*px;r2=(xx-e[0])**2+(yy-e[1])**2;B=h.ball;zc=max(e[2],float((zm[0]-.0026-np.sqrt(np.maximum(B*B-(xx-e[0])**2,0)))[(xx>mid-.004)&(xx<mid+.004)].mean()));zb=zc+np.sqrt(np.maximum(B*B-r2,(.25*B)**2));sm=lambda p,q,k:(p+q+np.sqrt((p-q)**2+k*k))/2
            zl=sm(zb+f['edge'],zm,.0012);zin=sm(zb,zm-.0042,.0015);cx,cy=e[0]+f['look'][0],e[1]+f['look'][1];r=np.hypot(xx-cx,yy-cy);zin=zin-.0008*np.exp(-((r-f['iris'])/.0007)**2)-f['deep']*np.clip((f['pupil']-r)/.0010,0,1)*(1-np.clip((.0013-np.hypot(xx-cx-.0006,yy-cy-f['pupil']*.55))/.0006,0,1))
            above=(yy>(yu+yl)/2)*1.;w=np.exp(-(np.maximum(d-.0012,0)/np.where(above>0,.0042,.0036))**2);Zs=gf(Z,3.);o=Zs*(1-w)+zl*w;en=np.clip((xx-a+.003)/.004,0,1)*np.clip((b+.003-xx)/.004,0,1);o=o-f['fold']*above*en*np.exp(-((d-f['at'])/.0010)**2)-.0006*(1-above)*en*np.exp(-((d-.0045)/.0016)**2)-f['bag']*(1-above)*en*np.exp(-((d-.0100)/.0022)**2)
            if f['hood']:out=np.clip((xx-mid)*np.sign(mid)/((b-a)/2)*.6+.55,0,1);o=o+f['hood']*above*en*out*np.exp(-((d-f['at']-.0030)/.0028)**2)
            H=np.where(M>0,zin,o);R=np.hypot((xx-mid)/.0215,(yy-e[1]-.001)/.0165);W=np.clip((1.15-R)/.3,0,1);W=W*W*(3-2*W);Z=Z*(1-W)+H*W
        return Z
    def face(h,drill=0,iris=0,bag=.0,look=(0.,0.),mouth=1.,crease=0,hood=0.):
        """iris and pupil cut in the eyeballs, edges of lids and lips sharpened"""
        c=h.c;N=h.N;ball=h.ball;Lp={k:N[i] for k,i in LIP.items()};mm=(Lp['iu']+Lp['il'])/2
        0
        for e,L in zip(h.eye,(LID,LIDL)):
            d=nrm(np.array([look[0]-e[0]*.6,look[1],1.]));a=nrm(np.cross((0,1,0),d));b=np.cross(d,a)
            if iris:c.score([e+nrm(d+(a*math.cos(k)+b*math.sin(k))*iris/ball)*ball for k in np.linspace(0,6.2832,25)],.0016,.0009,.0006,1)
            if drill:c.cut('ell',e+d*ball,(drill,drill,.0034),.0005);c.ell(e+d*ball*.985+[.0013,.0017,0],(.0011,.0011,.0014),.0004)
            up=N[L[0]];lo=N[L[1]];n_=lambda P:h.front(P[:,:2])
            if crease:c.score(n_(spline(up,3)[3:-3]+[0,.0050,0]),.0030,.0014*crease,.0012,1)
            if hood:t=np.linspace(0,1,9);f=n_(up+np.column_stack([0*t,.0052-.0040*(1-t)**1.5,0*t]));c.tube(f+[0,0,.0002],np.interp(t,[0,.25,.7,1],[.5,1,.8,.3])*.0036*hood,.004,3)
            if bag:c.score(n_(spline(lo,3)[3:-3]+[0,-.0075,0]),.007,bag,.004,1)
        return h
    def brows(h,a=.0034,lift=.001,hair=True,seed=3,down=0.,frown=0.):
        c=h.c;r=np.random.default_rng(seed)
        for L,g in((BROW,-1),(BROWL,1)):
            lo,up=h.N[L[0]],h.N[L[1]];m=(lo*.55+up*.45);m=c.skin(m);c.tube(m+[0,0,lift-.001],[a*.45,a,a*1.15,a*1.25,a*.9],.006,5)
            if hair:
                for i in range(16):t=(i+.5)/16*.96;q=spline(m,10);p=q[int(t*(len(q)-1))];u=nrm(q[max(0,int(t*(len(q)-1))-3)]-q[min(len(q)-1,int(t*(len(q)-1))+3)]);o=r.uniform(-.5,.5)*a;p=p+[0,o,0];P=c.skin([p-u*.003-[0,.0015,0],p+u*.004+[0,.0012*(1-t*1.6),0],p+u*.010+[0,-.0008,0]])+[0,0,.0006];c.tube(P,[.0009,.0015,.0004],.0006,3)
            if frown:x=g*.0075;c.score(h.front([(x*.9,1.648),(x,1.660),(x*1.15,1.672)]),.005,frown,.003)
        return h
    def line(h,P,w,d,k=None,ridge=False,mir=False):
        """a wrinkle given from straight ahead (x,y)"""
        h.c.score(h.front(P),w,d,w*.45 if k is None else k,6,False,ridge)
        if mir:h.line([(-x,y) for x,y in P],w,d,k,ridge)
        return h
    def ears(h,at,size=1.,out=0.,g=(1,-1),tilt=-10,lobe=1.):
        """cut ears: rim, inner fold, shell and lobe. at: middle of the ear (x,y,z) for his left; out: degrees they stand away"""
        c=h.c;keep=(c.off.copy(),c.R.copy())
        for s in g:
            R=np.column_stack([V(0,0,1.),V(0,1.,0),V(-1.,0,0)]) if s<0 else np.column_stack([V(0,0,-1.),V(0,1.,0),V(1.,0,0)])       # local: x to the back (his left) , y up, z outwards
            b=-1. if s<0 else 1.;R=rot(s*out,0,0).T@R@rot(0,0,tilt*b);c.frame((at[0]*s,at[1],at[2]),R);S=size;q=lambda P:np.array([(x*b,y,z) for x,y,z in P])*S
            c.ell(q([(.002,.006,-.006)])[0],np.array([.016,.026,.0065])*S,.003);c.cut('ell',q([(.000,.006,.004)])[0],np.array([.0125,.021,.0058])*S,.002)
            c.tube(q([(-.008,-.002,.001),(-.0135,.010,.003),(-.011,.024,.005),(.000,.0325,.0065),(.0115,.027,.0068),(.0165,.013,.0062),(.0145,-.003,.0048),(.008,-.014,.0025),(.002,-.021,.0010)]),np.array([.0020,.0030,.0034,.0038,.0040,.0040,.0036,.0034,.0045])*S,.0012,5)
            c.tube(q([(.001,.022,.001),(.0070,.013,.0020),(.0075,.001,.0022),(.0015,-.0095,.0018),(-.0045,-.0085,.0016)]),np.array([.0020,.0030,.0030,.0028,.0030])*S,.0015,5);c.cut('ell',q([(-.0015,.0005,.000)])[0],np.array([.0062,.0080,.0075])*S,.002)
            c.ell(q([(-.001,-.0205,.000)])[0],np.array([.0078,.0092,.0045])*S*lobe,.003);c.ell(q([(-.0098,.0010,.0035)])[0],np.array([.0030,.0055,.0035])*S,.002)
        c.frame(*keep);return h
    def lay(h,base,p,l,ax=None):
        """drop a point on a surface from outside, l above it"""
        c=h.c;p=np.array(p,float);ax=np.array([0,min(p[1],1.675),.035]) if ax is None else np.array(ax,float);d=nrm(p-ax);t=np.linspace(.20,.0,161);q=ax+t[:,None]*d;f=np.ravel(c.at(base,q));i=np.flatnonzero(f<l);return q[i[0]] if len(i) else p
    def set(h,cell,lo,hi):return resample(h.c,h.R,h.t,h.s,lo,hi,cell)
    def sights(h,C,SZ,ns,refs):return {n:PS(h.c,C[n],SZ[n],f'{refs}/{n}.jpg',h.R,h.t,h.s) for n in ns}
def strand(c,P,r,k=.0008,flat=.65,gn=4,gd=.42,gp=0.,axis=None,taper=.15):
    P=np.array(P,float);w=np.interp(np.linspace(0,1,len(P)),[0,.15,.5,.85,1],[.5,.95,1.,.75,taper])*r
    if axis is None:n=c.grad(c.F,P[len(P)//2][None],c.c*2)[0];axis=n if np.isfinite(n).all() and np.linalg.norm(n)>.3 else (1,0,0)
    c.tube(P,w,k,4,gn=gn,gd=gd,gp=gp,flat=flat,axis=axis)
