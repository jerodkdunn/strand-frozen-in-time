"""Unwrap light meshes and bake the carving of their fine fields into one grey height map.
`python3 bake.py meshdir out px name[:density] ...` -> out.png (height, 128 = on the light surface, +-RANGE) and out.npz"""
import numpy as np,sys,xatlas,math
from numba import njit,prange
from clay import _tri
from PIL import Image
@njit(fastmath=True,cache=True)
def raster(UV,F,V,N,fl,lo,c,R,H,M,rng,SX,SY):
    h,w=H.shape
    for t in range(len(F)):
        a,b,d=F[t];ax,ay=UV[a];bx,by=UV[b];cx,cy=UV[d];D=(bx-ax)*(cy-ay)-(cx-ax)*(by-ay)
        if abs(D)<1e-9:continue
        # how the flat triangle runs across the picture: metres per texel to the right and down
        Pu=((V[b]-V[a])*(cy-ay)-(V[d]-V[a])*(by-ay))/D;Pv=((V[d]-V[a])*(bx-ax)-(V[b]-V[a])*(cx-ax))/D
        for y in range(max(0,int(min(ay,by,cy))-1),min(h,int(max(ay,by,cy))+3)):
            for x in range(max(0,int(min(ax,bx,cx))-1),min(w,int(max(ax,bx,cx))+3)):
                px=x+.5;py=y+.5;u=((px-ax)*(cy-ay)-(cx-ax)*(py-ay))/D;v=((bx-ax)*(py-ay)-(px-ax)*(by-ay))/D;e=min(u,v,1-u-v);tol=-.9/math.sqrt(abs(D)+1e-9)
                if e<tol or (M[y,x]>0 and e<0) or (M[y,x]==2):continue
                q=1-u-v;h0=0.
                if t<fl:
                    X=V[a]*q+V[b]*u+V[d]*v;n=N[a]*q+N[b]*u+N[d]*v;n=n/(np.sqrt((n*n).sum())+1e-9);G=(X-lo)/c;sg=0.
                    # the shaded normal already rounds the facet off: measure from that rounded surface, not the flat one
                    for i3,w3 in((a,q),(b,u),(d,v)):sg-=.5*w3*(((X-V[i3])*N[i3]).sum())*((N[i3]*n).sum())
                    for _ in range(6):
                        z=G+n*(h0/c);f=_tri(R,z[0],z[1],z[2]);g=(_tri(R,z[0]+n[0],z[1]+n[1],z[2]+n[2])-_tri(R,z[0]-n[0],z[1]-n[1],z[2]-n[2]))/(2*c);h0-=.85*f/max(g,.45);h0=min(max(h0,-rng),rng)
                    # the slope the height map must have here for the shaded normal to come out as the real one
                    z=G+n*(h0/c);k=.8;t0=_tri(R,z[0]+k,z[1],z[2])-_tri(R,z[0]-k,z[1],z[2]);t1=_tri(R,z[0],z[1]+k,z[2])-_tri(R,z[0],z[1]-k,z[2]);t2=_tri(R,z[0],z[1],z[2]+k)-_tri(R,z[0],z[1],z[2]-k)
                    dn=max(.3*math.sqrt(t0*t0+t1*t1+t2*t2),t0*n[0]+t1*n[1]+t2*n[2])+1e-9;g0=n[0]-t0/dn;g1=n[1]-t1/dn;g2=n[2]-t2/dn;gn=g0*n[0]+g1*n[1]+g2*n[2];g0-=gn*n[0];g1-=gn*n[1];g2-=gn*n[2]
                    SX[y,x]=g0*Pu[0]+g1*Pu[1]+g2*Pu[2];SY[y,x]=g0*Pv[0]+g1*Pv[1]+g2*Pv[2]
                    h0=max(-1.,min(1.,(h0-sg)/rng))
                H[y,x]=h0;M[y,x]=2 if e>=0 else 1
@njit(parallel=True,fastmath=True,cache=True)
def _lap(X,m,e,O):
    h,w=X.shape
    for y in prange(1,h-1):
        for x in range(1,w-1):
            if not m[y,x]:O[y,x]=0.;continue
            t=e*X[y,x]
            for b,a in((0,1),(0,-1),(1,0),(-1,0)):
                if m[y+b,x+a]:t+=X[y,x]-X[y+b,x+a]
            O[y,x]=t
@njit(parallel=True,fastmath=True,cache=True)
def _rhs(H,m,SX,SY,e,O):
    h,w=H.shape
    for y in prange(1,h-1):
        for x in range(1,w-1):
            if not m[y,x]:O[y,x]=0.;continue
            t=e*H[y,x]
            if m[y,x+1]:t-=.5*(SX[y,x]+SX[y,x+1])
            if m[y,x-1]:t+=.5*(SX[y,x]+SX[y,x-1])
            if m[y+1,x]:t-=.5*(SY[y,x]+SY[y+1,x])
            if m[y-1,x]:t+=.5*(SY[y,x]+SY[y-1,x])
            O[y,x]=t
def relief(H,m,SX,SY,e=.015,n=60):
    """light shows slope, not depth: the height map whose slopes match the real surface best (conjugate gradients), held loosely to the measured depth"""
    m=m.copy();m[[0,-1]]=0;m[:,[0,-1]]=0;X=np.where(m,H,0).astype(np.float64);B=np.zeros_like(X);A=np.zeros_like(X);_rhs(X,m,SX,SY,e,B);_lap(X,m,e,A);R=B-A;P=R.copy();r=(R*R).sum();r0=r
    for _ in range(n):
        _lap(P,m,e,A);q=(P*A).sum()
        if q<=0 or r<1e-7*r0:break
        a=r/q;X+=a*P;R-=a*A;z=(R*R).sum();P=R+P*(z/r);r=z
    return np.where(m,X,H).astype(np.float32)
def fit(H,m,r):
    """use all 256 greys: a carving that only needs a few millimetres must not be stored in steps meant for centimetres"""
    q=min(1.,max(.002,float(np.percentile(np.abs(H[m]),99.3))*1.12));H[m]=np.clip(H[m]/q,-1,1);return r*q,r*q
def bake(src,out,px,names,near={}):
    A=xatlas.Atlas();L=[]
    for s in names:
        k,_,d=s.partition(':');d=float(d or 1);m=dict(np.load(f'{src}/{k}.npz'));L.append((k,d,m));q=m['v'].astype(np.float32)
        if k in near:ce,r0,g=near[k];g=min(g,1.8);t=q-np.float32(ce);r=np.linalg.norm(t,axis=1,keepdims=True);q=np.float32(ce)+t*np.where(r<r0,g,1+r0*(g-1)/np.maximum(r,1e-9)).astype(np.float32)   # faces get a bigger share of the picture
        A.add_mesh(q*d,m['f'],m['n'])
    co,po=xatlas.ChartOptions(),xatlas.PackOptions();co.max_iterations=1;co.normal_deviation_weight=1.2;po.padding=3;po.resolution=px;po.bilinear=True;po.create_image=False;po.bruteForce=False
    A.generate(co,po);W=A.width
    if A.atlas_count>1:    # shrink until everything fits one sheet
        tpu=A.texels_per_unit
        while A.atlas_count>1:tpu*=.95;po.texels_per_unit=tpu;A.generate(co,po)
    W,Hh=A.width,A.height;H=np.zeros((Hh,W),np.float32);M=np.zeros((Hh,W),np.uint8);SX=np.zeros((Hh,W),np.float32);SY=np.zeros((Hh,W),np.float32);ID=np.zeros((Hh,W),np.uint8);R={}
    for i,(k,d,m) in enumerate(L):
        vm,f,uv=A[i];uv=uv*[W,Hh];was=M>0;raster(uv.astype(np.float64),f.astype(np.int64),m['v'][vm].astype(np.float64),m['n'][vm].astype(np.float64),int(m['body']),m['lo'],float(m['c']),m['F'].astype(np.float32),H,M,float(m['rng']),SX,SY);now=(M>0)&~was;H[now]*=float(m['rng']);ID[now]=i+1;R.update({k+'_v':m['vf'][vm],k+'_n':m['nf'][vm],k+'_a':m['a'][vm],k+'_f':f,k+'_uv':uv/[W,Hh],k+'_r':np.array([float(m['rng'])]),k+'_b':np.array([int(m['body'])])})
    H=relief(H,M>0,SX,SY);G=[]
    for i,(k,d,m) in enumerate(L):q=fit(H,ID==i+1,1.)[0];R[k+'_r']=np.array([q]);G.append(f'{k} {q*1000:.1f}')
    print('carving within mm:',', '.join(G))
    from scipy.ndimage import distance_transform_edt
    i=distance_transform_edt(M==0,return_distances=False,return_indices=True);H=H[i[0],i[1]]
    from scipy.ndimage import gaussian_filter
    H=gaussian_filter(H,.6);Image.fromarray(np.clip(np.round(127.5+H*127),0,255).astype(np.uint8)).save(out+'.png');np.savez(out+'.npz',names=np.array([l[0] for l in L]),**R);print('atlas',W,Hh,'use',round(float((M>0).mean()),2),'texels/m',round(A.texels_per_unit,1),flush=True)
if __name__=='__main__':bake(sys.argv[1],sys.argv[2],int(sys.argv[3]),sys.argv[4:])
