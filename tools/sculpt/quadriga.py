"""Adrian Jones's quadriga on the Wellington Arch, from artfletch's photogrammetric survey (CC BY 4.0, zenodo.org/records/10330662).
python quadriga.py <archm.npz> <outdir> : lifted off the roof, sealed, cleaned of scan pitting, its undercuts restored, and lightened."""
from scan import *
from stwscan import pts,longest
import sys,os
z=np.load(sys.argv[1]);v=z['v'].astype(float);f=z['f'].astype(np.int64);T0=22.62
c=v[f].mean(1);k=(c[:,1]>T0)&(np.abs(c[:,0])<6.5);f=f[k];e=longest(v,f);print('faces',len(f),'edges',np.percentile(e,[10,50,90,99]).round(3))
f=biggest(v,f,least=400);v=v-[0,22.8,0];u=np.unique(f);print('size',v[u].min(0).round(2),v[u].max(0).round(2))
raw=sys.argv[2]+'/quadriga_sealed.npz'
if not os.path.exists(raw):
    P,N=pts(v,f,fill=.03);print('points',len(P));V,F=seal(P,N,10,6.,1.2);from scipy.spatial import cKDTree as K;d=K(P).query(V,workers=4)[0];F=F[(d[F].max(1)<.16)|(V[F][:,:,1].max(1)<.15)];F=biggest(V,F,least=3000);V=denoise(V,F,s=.035,edge=.5,k=48,it=2,move=2,log='quadriga');np.savez(raw,v=V,f=F)
d=np.load(raw);V=d['v'];F=d['f'];print('sealed',len(F),V.min(0).round(2),V.max(0).round(2))
raw2=raw.replace('sealed','clean')
if not os.path.exists(raw2):np.savez(raw2,v=denoise(V,F,s=.06,edge=.55,grain=3.,k=48,it=3,move=3,log='second pass'))
V=np.load(raw2)['v']
C=clay(V,F,.03,band=4);g=np.ones(C.F.shape,np.float32);deepen(C,g,6.,.32);C.k=.015
X,Y,Zz=[(np.arange(C.n[i])*C.c+C.lo[i]).astype(np.float32) for i in range(3)];X=X[:,None,None];Y=Y[None,:,None];Zz=Zz[None,None,:]
# the ragged skirt the survey left round the platform goes; hooves that hang past its edge stay
box=np.maximum(np.abs(X)-3.55,np.maximum(Zz-4.3,-4.45-Zz));C.F=np.where((Y<.2)&(Zz<5.0),np.maximum(C.F,np.minimum(box,.12)),C.F).astype(np.float32);C.ell((0,.03,-.08),(3.6,.14,4.42),0,box=.03);cut(C,-.06)
# wings: the survey saw them as bare blades. Quills and two rows of coverts are cut along the feathers' own run
def wing(sel,lead):
    P=V[sel];m=P.mean(0);U,_,W=np.linalg.svd(P-m,full_matrices=False);n=W[2]
    A=V[(np.abs((V-m)@n)<.17)&(V[:,1]>6.85)&((V[:,0]<-.75) if m[0]<0 else (V[:,0]>.12))&(V[:,2]<-.12)];n=np.linalg.svd(A-A.mean(0),full_matrices=False)[2][2];m=A.mean(0);u=np.array([0,1.,0]);u-=n*(u@n);u/=np.linalg.norm(u);w=np.cross(n,u);w*=np.sign(w@np.array([0,0,-1.]))
    a=(A-m)@u;b=(A-m)@w;R=np.linspace(np.percentile(a,.5),np.percentile(a,99.7),24);lo=[];hi=[]
    for r in R:k=np.abs(a-r)<.09;q=b[k] if k.sum()>5 else np.array([0,0.]);lo.append(np.percentile(q,2));hi.append(np.percentile(q,98))
    lo=np.array(lo);hi=np.array(hi);print('wing',m.round(2),'normal',n.round(2),'up',R[[0,-1]].round(2),'fore',lo[::6].round(2),'aft',hi[::6].round(2))
    H=lambda r,b_:m+u*r+w*b_;L=lambda t:(R[0]+(R[-1]-R[0])*(.42+.56*t),np.interp(.42+.56*t,np.linspace(0,1,24),lo));T=lambda t:(R[0]+(R[-1]-R[0])*(.98*t),np.interp(.98*t,np.linspace(0,1,24),hi));N=19
    for i in range(N):
        t=(i+.5)/N;p=np.array(L(t**.8));q=np.array(T(t));c=(p+q)/2+np.array([.10*(1-t),.06]);Q=[H(*p),H(*(p*.5+c*.5)),H(*c),H(*(c*.4+q*.6)),H(*q)]
        for s in(-1,1):C.cut('tube',[x+n*s*.075 for x in Q],[.03,.034,.036,.04,.05],.006,5)
    for fr,am in((.26,.03),(.52,.026)):
        K=[H(*(np.array(L(t**.8))*(1-fr)+np.array(T(t))*fr)) for t in np.linspace(.02,.97,12)]
        for s in(-1,1):C.cut('tube',[x+n*s*.085 for x in K],.034,.004,3)
V3=lambda *a:np.array(a,float)
wing((V[:,1]>9.1)&(V[:,0]<-1.7),0);wing((V[:,1]>9.15)&(V[:,0]>.45),0)
# her face, and the wreath she holds up
h=np.array([-.36,8.62,.02]);q=V[(np.abs(V[:,0]-h[0])<.22)&(np.abs(V[:,1]-8.62)<.18)&(V[:,2]>-.1)];zf=np.percentile(q[:,2],97);print('face at',zf);C.ell((h[0],8.60,zf+.0),(.028,.07,.045),.02);C.tube([(h[0]-.12,8.665,zf-.05),(h[0],8.675,zf-.01),(h[0]+.12,8.665,zf-.05)],.022,.02)
for s in(-1,1):C.cut('ell',(h[0]+s*.075,8.625,zf+.0),(.045,.026,.05),.02)
C.cut('ell',(h[0],8.49,zf+.03),(.06,.010,.05),.012)
w=V[(V[:,1]>9.42)&(V[:,0]>-1.5)&(V[:,0]<-.4)&(V[:,2]>.4)];c=w.mean(0);print('wreath',c.round(2),np.ptp(w,axis=0).round(2));C.cut('ell',c+V3(0,.06,.12),np.ptp(w,axis=0)*V3(.62,.5,.55),.01);C.tube([c+V3(-.05,-.42,-.42),c+V3(-.03,-.16,-.36),c+V3(.0,.02,-.42)],[.085,.075,.06],.03)
g=np.random.default_rng(2);e1=np.array([1.,.10,0]);e2=np.array([0,-.05,1.]);ring=[c+(e1*math.cos(t)+e2*math.sin(t))*.42 for t in np.linspace(0,6.283,25)];C.tube(ring,.045,.01,2)
for t in np.linspace(0,6.283,34):
    o=c+(e1*math.cos(t)+e2*math.sin(t))*.42;d=(-e1*math.sin(t)+e2*math.cos(t));v_=np.array([g.normal()*.5,g.normal()*.6+.3,g.normal()*.5]);C.tube([o,o+(d+v_*.7)*.10,o+(d+v_)*.17],[.035,.045,.008],.008,2)
m=C.mesh(46000,ao=.18);save('quadriga',m,sys.argv[2],rng=.05)
