"""Cameras close to a bronze (ordinary perspective), in the bronze's own space: foot of the group at 0, y up, z the way it faces, x to its left. Built on sight.py."""
from sight import *
from sight import _tri
O_=os.path.dirname(os.path.abspath(__file__))+'/../../'
AX=math.radians(14.58)
def frame(foot,face):
    """foot: east, north, height of the top of its stone; face: bearing in degrees -> functions city->own, own->city"""
    b=math.radians(face);f=np.array([math.sin(b),math.cos(b)]);l=np.array([-f[1],f[0]]);foot=np.array(foot,float)
    def own(p):p=np.atleast_2d(p)-foot;return np.stack([p[:,0]*l[0]+p[:,1]*l[1],p[:,2],p[:,0]*f[0]+p[:,1]*f[1]],1)
    def city(p):p=np.atleast_2d(p);return np.stack([p[:,0]*l[0]+p[:,2]*f[0]+foot[0],p[:,0]*l[1]+p[:,2]*f[1]+foot[1],p[:,1]+foot[2]],1)
    return own,city
class Near(Sight):
    """q: camera as in cams.json (p, yaw, pitch, roll, fov along the long side); own: city -> bronze"""
    def __init__(s,c,q,photo,own,scale=1.):
        s.c=c;s.im=photo;h,w=photo.shape[:2];s.W,s.H=w,h;p=np.array(q['p'],float);a,b,r=[math.radians(q[k]) for k in('yaw','pitch','roll')];f=np.array([math.sin(a)*math.cos(b),math.cos(a)*math.cos(b),math.sin(b)]);R=np.array([math.cos(a),-math.sin(a),0]);U=np.cross(R,f);R,U=R*math.cos(r)-U*math.sin(r),R*math.sin(r)+U*math.cos(r)
        o=own(p)[0];s.P=o*scale;t=lambda d:own(p+d)[0]-o;s.X=t(R);s.U=t(U);s.D=-t(f);s.f=max(w,h)/2/math.tan(math.radians(q['fov']/2));s.m=s.f/np.linalg.norm(s.P)   # s.D looks back to the camera
    def px(s,P):
        d=np.atleast_2d(np.asarray(P,float))-s.P;z=np.maximum(-(d@s.D),.05);return np.stack([s.W/2+s.f*(d@s.X)/z,s.H/2-s.f*(d@s.U)/z],1)
    def dirs(s,P,raw=False):
        P=np.atleast_2d(np.asarray(P,float))[:,:2];P=P+s.w(P) if getattr(s,'w',None) is not None and not raw else P;d=(P[:,0]-s.W/2)[:,None]/s.f*s.X-(P[:,1]-s.H/2)[:,None]/s.f*s.U-s.D;return d/np.linalg.norm(d,axis=1,keepdims=True)
    def hit(s,P,raw=False):
        d=s.dirs(P,raw);T=np.full(len(d),-9.);L=np.linalg.norm(s.P);_far(s.c.F,s.c.lo,s.c.c,s.P,d,max(.2,L-3.2),L+3.2,T);return s.P+d*T[:,None],T>-5
    def on(s,p,q,n=None):
        """the point on the line of sight of pixel p nearest the height-free plane through q facing the camera (or with normal n)"""
        d=s.dirs([p],True)[0];n=s.D if n is None else np.asarray(n,float);return s.P+d*((np.asarray(q,float)-s.P)@n/(d@n))
    def relief(s,H,box,depth,face=.25,mask=None,other=None):
        c=s.c;x0,y0,x1,y1=box;z=1.;w,h=int(x1-x0),int(y1-y0);X,Y=np.meshgrid(x0+np.arange(w)+.5,y0+np.arange(h)+.5);P,ok=s.hit(np.stack([X.ravel(),Y.ravel()],1),True);T=np.where(ok,np.linalg.norm(P-s.P,axis=1),-9).reshape(h,w).astype(np.float32)
        I=np.argwhere(np.abs(c.F)<.02).astype(np.int16);P=(I*np.float32(c.c)+c.lo.astype(np.float32)).astype(np.float32);q=s.px(P).astype(np.float32);t=pick(T,q[:,0]-x0-.5,q[:,1]-y0-.5,0,-9.);v=s.P-P;L=np.linalg.norm(v,axis=1);k=np.abs(L-t)<.05;I,P,q,v,L=I[k],P[k],q[k],v[k],L[k];n=c.grad(c.F,P,c.c*2.5);g=np.clip(((n*v).sum(1)/L-face)/.35,0,1)
        if other is not None:o=other.P-P;g=g*np.clip(((n*v).sum(1)/L-(n*o).sum(1)/np.linalg.norm(o,axis=1))/.24+.5,0,1)
        if getattr(s,'iw',None) is not None:q=q+s.iw(q)
        r=np.clip(pick(H.astype(np.float32),q[:,0],q[:,1],3),-depth,depth)*g
        if mask is not None:r*=mask(P)
        c.F[I[:,0],I[:,1],I[:,2]]-=r.astype(np.float32);return s
    def look(s,x0,y0,x1,y1,z=1.,out=None,L=(-.45,.75,.6),clay=True):
        w,h=int((x1-x0)*z),int((y1-y0)*z);X,Y=np.meshgrid(x0+(np.arange(w)+.5)/z,y0+(np.arange(h)+.5)/z);P,ok=s.hit(np.stack([X.ravel(),Y.ravel()],1),True);n=s.c.grad(s.c.F,P,s.c.c*1.2);R=[];ao=np.ones(len(P))
        for d,wt in((.012,.5),(.03,.5),(.07,.45)):ao*=np.clip(1-wt*np.clip(1-s.c.at(s.c.F,P+n*d)/d,0,1),0,1)
        for l in(L,(.9,.25,.35)):
            l=np.array(l)/np.linalg.norm(l);v=l[0]*s.X+l[1]*s.U+l[2]*s.D;g=(.32+.30*n[:,1]+.75*np.clip(n@v,0,1))*ao;g=np.where(ok,np.clip(g,0,1)**.7*235,200);R.append(cv2.merge([(g*.93).reshape(h,w).astype(np.uint8),(g*.98).reshape(h,w).astype(np.uint8),g.reshape(h,w).astype(np.uint8)]))
        ph=cv2.warpAffine(s.im,np.float32([[z,0,-x0*z],[0,z,-y0*z]]),(w,h),flags=cv2.INTER_AREA if z<1 else cv2.INTER_CUBIC);ph=np.clip((ph/255.)**.75*255*1.15,0,255).astype(np.uint8);m=ok.reshape(h,w).astype(np.uint8);e=cv2.dilate(m,np.ones((3,3)))-m;b=ph.copy();b[e>0]=(0,0,255);I=np.hstack([ph,R[0],cv2.addWeighted(b,.6,R[0],.4,0),R[1]])
        if out:cv2.imwrite(out,I)
        s.mask=m;return I
@njit(fastmath=True,cache=True,parallel=True)
def _far(F,lo,c,O,D,t0,t1,T):
    nx,ny,nz=F.shape
    for i in prange(len(D)):
        a=t0;b=t1                       # where the line is inside the block of clay
        for q in range(3):
            n=F.shape[q];d=D[i,q];l=lo[q]+c*.01;h=lo[q]+(n-1.01)*c
            if abs(d)<1e-9:
                if O[q]<l or O[q]>h:b=-1.
                continue
            u=(l-O[q])/d;v=(h-O[q])/d
            if u>v:u,v=v,u
            a=max(a,u);b=min(b,v)
        t=a
        while t<b:
            f=_tri(F,(O[0]+D[i,0]*t-lo[0])/c,(O[1]+D[i,1]*t-lo[1])/c,(O[2]+D[i,2]*t-lo[2])/c)
            if f<.0004:T[i]=t;break
            t+=max(min(f,.05)*.75,.0008)
def cams():return json.load(open(O_+'cams.json'))
def photo(n):return cv2.imread(O_+f'refs/{n}.jpg')
Z=np.load(O_+'out/ba.npz');FT=Z['ft'];FM=json.load(open(O_+'out/m243.json'))['q'][7:]
own_t,city_t=frame((FT[0],FT[1],FT[2]),270-14.58);own_m,city_m=frame((FM[0],FM[1],FM[2]),90-14.58)
TW={str(k):p for k,p in zip(Z['names'],own_t(Z['X']))}   # the Triton's measured points, in his own space
def twin(c,n):
    """a photograph of the Triton turned into a picture of his mirror twin: picture flipped, camera reflected"""
    im=photo(n);s=Near(c,cams()[str(n)],cv2.flip(im,1),own_t);m=np.array([-1,1,1.]);s.P=s.P*m;s.X=-s.X*m;s.U=s.U*m;s.D=s.D*m;return s
def fl(s,p):return(s.W-p[0],p[1])
def both(s1,p1,s2,p2):
    """the point nearest two lines of sight, and how far apart they pass"""
    a,b=s1.dirs([p1],True)[0],s2.dirs([p2],True)[0];w=s1.P-s2.P;k=a@b;d=1-k*k;t=(k*(b@w)-a@w)/d;u=((b@w)-k*(a@w))/d;A=s1.P+a*t;B=s2.P+b*u;return (A+B)/2,np.linalg.norm(A-B)
if __name__=='__main__':
    for k,p in TW.items():print(k,p.round(2))
    c=Clay((-1,-1,-1),(1,1,1),.1);im=photo(243).copy();s=Near(c,cams()['243'],im,own_m);print('camera',s.P.round(2),s.f)
    for k,p in TW.items():
        u=s.px(p*[-1,1,1])[0];cv2.circle(im,(int(u[0]),int(u[1])),6,(0,0,255),-1);cv2.putText(im,k,(int(u[0])+8,int(u[1])),0,.7,(0,0,255),2);print(k,u.round())
    for r in(.25,.468):
        for h in(0,1.0):cv2.polylines(im,[s.px([(r*math.cos(a),h,r*math.sin(a)) for a in np.linspace(0,6.28,60)]).astype(int)],True,(0,255,255),2)
    for v,cl in(((1.5,0,0),(255,0,0)),((0,0,1.5),(0,255,0))):cv2.line(im,tuple(s.px((0,0,0))[0].astype(int)),tuple(s.px(v)[0].astype(int)),cl,3)
    cv2.imwrite(O_+'out/twin.jpg',im[650:1600])
