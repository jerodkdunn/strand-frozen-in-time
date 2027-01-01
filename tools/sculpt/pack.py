"""Pack the finished sculptures for the walk: light meshes, all their carving in one grey height picture.
python3 pack.py meshdir distdir hi|lo -> sculpt[-lo].txt (header line, then deflated geometry in base64) and sculpt[-lo].webp"""
import numpy as np,sys,json,zlib,base64,os,tempfile
from numba import njit
import fast_simplification as fs
from scipy.spatial import cKDTree
from PIL import Image
from bake import bake
# name: triangles (desktop, headset), picture density (desktop, headset)
SET=dict(james=(15000,5500,1.05,.95),sphinx=(20000,7000,1.05,1.05),lamp=(16000,5600,1.35,1.2),lion=(22000,8000,1.05,1.05),charles=(18000,6800,1.05,1.0),george=(18000,6500,.95,.9),nelson=(8500,3000,1.15,.8),havelock=(8000,3400,.75,.75),napier=(8000,6500,1.25,1.2),mermaid=(12000,4800,1.,1.),triton=(17000,6000,1.,1.),arms0=(4500,1800,.8,.8),arms1=(4500,1800,.8,.8),relief0=(4600,4600,.42,.6),relief1=(4600,4600,.42,.6),relief2=(4600,4600,.42,.6),relief3=(4600,4600,.42,.6),armsm=(9000,3600,.62,.6),cavell=(8000,3000,1.25,1.1),eleanor=(38000,14000,.36,.30))
FOCUS=dict(james=((0,1.98,0),.2,2.4),sphinx=((0,1.98,1.45),.45,2.2),lamp=((0,2.3,0),.6,1.5),lion=((.03,2.54,1.42),.62,1.6),havelock=((.095,3.30,.01),.26,1.8),charles=((0,2.70,.08),.24,2.4),george=((0,2.62,.05),.24,2.4),triton=((-.35,1.6,.6),.27,2.2),cavell=((0,1.5,.03),.17,2.4),nelson=((0,1.72,.05),.18,1.8))
# the pieces of the city that load later have their own: python3 pack.py meshdir distdir hi|lo area
AREAS=dict(whitehall=(dict(churchill=(18000,6500,1.05,1.),lloydgeorge=(17000,6000,1.05,1.),palmerston=(16000,5600,1.,.95),peel=(16000,5600,1.,.95),women=(24000,9000,.72,.7)),dict(churchill=((0,3.35,.1),.3,2.3),lloydgeorge=((0,2.38,.05),.2,2.3),palmerston=((0,2.56,.05),.22,2.2),peel=((0,2.7,.05),.22,2.2))))
TAG=''
NAME='sculpt'
# one figure in files of its own: pack.py meshdir distdir hi|lo fig:<name>:<triangles desktop>,<headset>[:picture px desktop,headset][:x,y,z,r,gain]   the last part gives the face a bigger share
if len(sys.argv)>4 and __name__=='__main__':
    if sys.argv[4].startswith('fig:'):
        q=sys.argv[4].split(':');n=q[1];t=[int(x) for x in q[2].split(',')];PX=[int(x) for x in (q[3] if len(q)>3 and q[3] else '1024,512').split(',')];SET={n:(t[0],t[1],1.,1.)};FOCUS={}
        if len(q)>4:z=[float(x) for x in q[4].split(',')];FOCUS={n:(tuple(z[:3]),z[3],z[4])}
        NAME='fig_'+n
    else:SET,FOCUS=AREAS[sys.argv[4]];TAG='-'+sys.argv[4];PX=None
else:PX=None
@njit(cache=True)
def order(F,nb):
    n=len(F);seen=np.zeros(n,np.bool_);o=np.empty(n,np.int64);c=0;st=np.empty(n*4+4,np.int64)
    for s in range(n):
        if seen[s]:continue
        st[0]=s;sp=1
        while sp:
            sp-=1;f=st[sp]
            if seen[f]:continue
            seen[f]=True;o[c]=f;c+=1
            for e in range(3):
                g=nb[f,e]
                if g>=0 and not seen[g]:st[sp]=g;sp+=1
    return o
def neighbours(F):
    E=np.vstack([F[:,[0,1]],F[:,[1,2]],F[:,[2,0]]]);k=np.sort(E,1);k=k[:,0]*(1<<32)+k[:,1];i=np.argsort(k,kind='stable');n=len(F);nb=np.full(3*n,-1);s=k[i];p=np.where(s[1:]==s[:-1])[0];nb[i[p]]=i[p+1]%n;nb[i[p+1]]=i[p]%n;return nb.reshape(3,n).T.copy()
def octa(n):
    n=n/(np.abs(n).sum(1,keepdims=True)+1e-9);x,y,z=n.T;sx=np.where(x>=0,1,-1);sy=np.where(y>=0,1,-1);u=np.where(z<0,(1-abs(y))*sx,x);v=np.where(z<0,(1-abs(x))*sy,y);return np.round(np.stack([u,v],1)*31+32).clip(0,63).astype(np.int64)
@njit(cache=True)
def predict(F,A):
    """what is left of each vertex after guessing it from the known corners of the face that brings it in, and of the face next door"""
    nv=len(A);R=np.empty_like(A);known=0
    for f in range(len(F)):
        for e in range(3):
            v=F[f,e]
            if v==known:
                a=F[f,(e+1)%3];b=F[f,(e+2)%3]
                for k in range(A.shape[1]):
                    p=0
                    if a<known and b<known:p=(A[a,k]+A[b,k])>>1
                    elif a<known:p=A[a,k]
                    elif b<known:p=A[b,k]
                    elif known:p=A[known-1,k]
                    R[v,k]=A[v,k]-p
                known+=1
    return R
def enc(name,v,f,n,a,uv,rng,W,H):
    q=float(np.ptp(v,axis=0).max())/2047;lo=v.min(0);f=f.astype(np.int64);f=f[order(f,neighbours(f))]
    u,i=np.unique(f.ravel(),return_index=True);r=u[np.argsort(i)];inv=np.empty(len(v),np.int64);inv[r]=np.arange(len(r));f=inv[f];v,n,a,uv=v[r],n[r],a[r],uv[r]
    A=np.concatenate([np.round((v-lo)/q).astype(np.int64),octa(n),np.round(a.clip(0,1)*15).astype(np.int64)[:,None],np.round(uv*[W,H]).astype(np.int64)],1);R=predict(f,A);z=np.where(R<0,-2*R-1,2*R).astype(np.uint16)
    top=np.maximum.accumulate(np.concatenate([[-1],f.ravel()]))[:-1]+1;d=(top-f.ravel()).astype(np.uint32)
    pl=[(z[:,k]&255).astype(np.uint8).tobytes() for k in range(8)]+[(z[:,k]>>8).astype(np.uint8).tobytes() for k in(0,1,2,6,7)]+[(d>>s&255).astype(np.uint8).tobytes() for s in(0,8)]
    assert d.max()<65536;return dict(n=name,v=len(v),t=len(f),q=q,o=[round(float(x),4) for x in lo],r=round(float(rng),4)),b''.join(pl)
def apart(v,f,w,g,n=9000):
    r=np.random.default_rng(0)
    def on(v,f,n):t=v[f];a=np.linalg.norm(np.cross(t[:,1]-t[:,0],t[:,2]-t[:,0]),axis=1);i=r.choice(len(f),n,p=a/a.sum());p=r.random((2,n));k=p.sum(0)>1;p[:,k]=1-p[:,k];return t[i,0]+(t[i,1]-t[i,0])*p[0][:,None]+(t[i,2]-t[i,0])*p[1][:,None]
    return max(np.percentile(cKDTree(on(w,g,n*4)).query(on(v,f,n))[0],99.5),np.percentile(cKDTree(on(v,f,n*4)).query(on(w,g,n))[0],99.5))/float(np.ptp(v,axis=0).max())
def lighter(p,name,t):
    m=dict(np.load(p))
    if 'lv' in m:   # this one brings its own light mesh
        if t<len(m['f'])*.8:m.update({k:m['l'+k] for k in('v','f','n','vf','nf','a')},body=len(m['lf']))
        return m
    b=int(m['body']);v,f=m['v'].astype(np.float32),m['f'].astype(np.uint32);extra=len(f)-b;t=max(t-extra,800)
    if b>t*1.04:
        g=f[:b];u,i=np.unique(g,return_inverse=True);w=v[u];g=i.reshape(-1,3).astype(np.uint32);fo=FOCUS.get(name)
        if fo:ce=np.array(fo[0]);d=w-ce;r=np.linalg.norm(d,axis=1,keepdims=True);w=(ce+d*np.where(r<fo[1],fo[2],1+fo[1]*(fo[2]-1)/np.maximum(r,1e-9))).astype(np.float32)
        w0,g0=w,g;best=None
        for seq in((2,3,4,5,7),(1,2,4,7),(4,7),(0,),(7,),(3,),(1,)):    # greedy passes sometimes wreck a figure: measure, and try another way
            w,g=w0,g0
            for k in seq:
                if len(g)>t*1.04:w,g=fs.simplify(w,g.astype(np.uint32),1-t/len(g),agg=k)
            e=apart(w0,g0,w,g)+max(0,len(g)/t-1.1)*.1
            if best is None or e<best[0]:best=(e,w,g)
            if e<.018:break
        e,w,g=best;assert e<.03,(name,'came apart when lightened',e)
        if e>.018:print(name,'worst miss',round(e*100,2),'% of its size')
        if fo:d=w-ce;r=np.linalg.norm(d,axis=1,keepdims=True);w=(ce+d*np.where(r<fo[1]*fo[2],1/fo[2],1-fo[1]*(fo[2]-1)/np.maximum(r,1e-9))).astype(np.float32)
        ds,ix=cKDTree(v).query(w,k=3);h=1/(ds+1e-6);h/=h.sum(1,keepdims=True);X=f[b:];xu,xi=np.unique(X,return_inverse=True) if extra else (np.zeros(0,int),np.zeros(0,int));nw=len(w)
        mv=lambda q:np.vstack([w+((q-v)[ix]*h[...,None]).sum(1),q[xu]]).astype(np.float32);F=np.vstack([g.astype(np.int64),xi.reshape(-1,3)+nw]).astype(np.uint32);V=np.vstack([w,v[xu]])
        def nrm(q,old):
            n=np.zeros((len(q),3));fn=np.cross(q[F[:,1]]-q[F[:,0]],q[F[:,2]]-q[F[:,0]]);[np.add.at(n,F[:,i],fn) for i in range(3)];n/=np.linalg.norm(n,axis=1,keepdims=True)+1e-12;n[nw:]=old[xu];return n.astype(np.float32)
        vf=mv(m['vf']);m.update(a=np.concatenate([(m['a'][ix]*h).sum(1),m['a'][xu]]).astype(np.float32),n=nrm(V,m['n']),nf=nrm(vf,m['nf']),vf=vf,v=V,f=F,body=len(g))
    return m
if __name__=='__main__':
    SRC,OUT,lv=sys.argv[1:4];L=lv=='lo';px=(PX[1] if L else PX[0]) if PX else 1550 if L else 3280;T=tempfile.mkdtemp();names=[]
    for k,(a,b,d,e) in SET.items():np.savez(f'{T}/{k}.npz',**lighter(f'{SRC}/{k}.npz',k,b if L else a));names.append(f'{k}:{e if L else d}')
    bake(T,f'{T}/all',px,names,FOCUS);z=np.load(f'{T}/all.npz');im=Image.open(f'{T}/all.png').convert('L');H=[];B=b'';W_,H_=im.size
    for k in SET:h,b=enc(k,*[z[f'{k}_{q}'] for q in('v','f','n','a','uv')],z[f'{k}_r'][0],W_,H_);H.append(h);B+=b
    c=zlib.compressobj(9,zlib.DEFLATED,-15);Z=c.compress(B)+c.flush();e='-lo' if L else '';mx=2048 if L else 4096;im=im if max(im.size)<=mx else im.resize([round(q*mx/max(im.size)) for q in im.size],Image.LANCZOS);open(f'{OUT}/{NAME}{TAG}{e}.txt','w').write(json.dumps(dict(w=W_,h=H_,m=H),separators=(',',':'))+'\n'+base64.b64encode(Z).decode());im.save(f'{OUT}/{NAME}{TAG}{e}.webp',quality=72 if L else 74,method=6)
    print(lv,sum(h['v'] for h in H),'verts',sum(h['t'] for h in H),'tris',len(Z)//1024,'KB +',os.path.getsize(f'{OUT}/{NAME}{TAG}{e}.webp')//1024,'KB picture',W_,H_);import shutil;shutil.rmtree(T)
