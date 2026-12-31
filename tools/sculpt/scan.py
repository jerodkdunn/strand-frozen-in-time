"""Real scans as clay. A photogrammetry mesh is cleaned, laid into figure space (x to its left, y up, z forward, metres), sealed with a
screened Poisson surface and turned into the same signed-distance clay the hand sculpts use, so lightening, unwrapping and baking are shared."""
import numpy as np,json,struct
from clay import *
from scipy.spatial import cKDTree
def glb(p):
    """positions, triangles, colours of every primitive (plain glTF, no extensions)"""
    d=open(p,'rb').read();n=struct.unpack('<I',d[12:16])[0];J=json.loads(d[20:20+n]);B=d[28+n:];T={5120:'i1',5121:'u1',5122:'<i2',5123:'<u2',5125:'<u4',5126:'<f4'};K={'SCALAR':1,'VEC2':2,'VEC3':3,'VEC4':4}
    def acc(i):
        a=J['accessors'][i];v=J['bufferViews'][a['bufferView']];t=np.dtype(T[a['componentType']]);k=K[a['type']];o=v.get('byteOffset',0)+a.get('byteOffset',0);s=v.get('byteStride',0) or t.itemsize*k
        if s==t.itemsize*k:return np.frombuffer(B,t,a['count']*k,o).reshape(-1,k)
        r=np.frombuffer(B,'u1',s*(a['count']-1)+t.itemsize*k,o);return np.lib.stride_tricks.as_strided(r,(a['count'],t.itemsize*k),(s,1)).copy().view(t).reshape(-1,k)
    V=[];F=[];C=[];o=0
    def mat(q):
        if 'matrix' in q:return np.array(q['matrix']).reshape(4,4).T
        M=np.eye(4)
        if 'rotation' in q:x,y,z,w=q['rotation'];M[:3,:3]=[[1-2*(y*y+z*z),2*(x*y-z*w),2*(x*z+y*w)],[2*(x*y+z*w),1-2*(x*x+z*z),2*(y*z-x*w)],[2*(x*z-y*w),2*(y*z+x*w),1-2*(x*x+y*y)]]
        M[:3,:3]=M[:3,:3]*np.array(q.get('scale',[1,1,1]));M[:3,3]=q.get('translation',[0,0,0]);return M
    def walk(i,M):
        nonlocal o
        q=J['nodes'][i];M=M@mat(q)
        if 'mesh' in q:
            for r in J['meshes'][q['mesh']]['primitives']:
                x=r.get('extensions',{}).get('KHR_draco_mesh_compression')
                if x:
                    import DracoPy
                    b=J['bufferViews'][x['bufferView']];b=b.get('byteOffset',0),b['byteLength'];g=DracoPy.decode(bytes(B[b[0]:b[0]+b[1]]));v=np.asarray(g.points,float).reshape(-1,3);V.append(v@M[:3,:3].T+M[:3,3]);F.append(np.asarray(g.faces,np.int64).reshape(-1,3)+o);C.append(np.ones((len(v),3),np.float32));o+=len(v);continue
                v=acc(r['attributes']['POSITION']).astype(np.float64);V.append(v@M[:3,:3].T+M[:3,3]);F.append((acc(r['indices']).reshape(-1,3).astype(np.int64) if 'indices' in r else np.arange(len(v)).reshape(-1,3))+o);o+=len(v)
                c=acc(r['attributes']['COLOR_0'])[:,:3].astype(np.float32) if 'COLOR_0' in r['attributes'] else np.ones((len(v),3),np.float32);C.append(c/(c.max() if c.max()>1 else 1))
        for k in q.get('children',[]):walk(k,M)
    for i in J['scenes'][J.get('scene',0)]['nodes']:walk(i,np.eye(4))
    v=np.vstack(V);f=np.vstack(F);c=np.vstack(C)
    # weld the seams the exporter split
    q=np.round((v-v.min(0))/np.ptp(v,axis=0).max()*2e6).astype(np.int64);k=q[:,0]*(1<<42)+q[:,1]*(1<<21)+q[:,2];_,i,inv=np.unique(k,return_index=True,return_inverse=True);f=inv[f];f=f[(f[:,0]!=f[:,1])&(f[:,1]!=f[:,2])&(f[:,0]!=f[:,2])];return v[i],f,c[i]
def normals(v,f):
    n=np.zeros((len(v),3));t=np.cross(v[f[:,1]]-v[f[:,0]],v[f[:,2]]-v[f[:,0]])
    for i in range(3):
        for j in range(3):n[:,j]+=np.bincount(f[:,i],t[:,j],len(v))
    return n/(np.linalg.norm(n,axis=1,keepdims=True)+1e-12)
def biggest(v,f,n=1,least=None):
    """keep the largest connected pieces"""
    from scipy.sparse import coo_matrix;from scipy.sparse.csgraph import connected_components
    _,l=connected_components(coo_matrix((np.ones(len(f)*2),(np.r_[f[:,0],f[:,1]],np.r_[f[:,1],f[:,2]])),shape=(len(v),)*2),directed=False);c=np.bincount(l[f[:,0]]);k=np.argsort(-c)[:n] if least is None else np.where(c>least)[0];return f[np.isin(l[f[:,0]],k)]
def seal(P,N,depth=10,weight=4.,samples=1.5):
    """closed surface through oriented points"""
    import pymeshlab as ml
    s=ml.MeshSet();s.add_mesh(ml.Mesh(vertex_matrix=P,v_normals_matrix=N));s.generate_surface_reconstruction_screened_poisson(depth=depth,pointweight=weight,samplespernode=samples,preclean=False,threads=1);m=s.current_mesh();return m.vertex_matrix().copy(),m.face_matrix().astype(np.int64)
@njit(parallel=True,fastmath=True,cache=True)
def _near(F,V,T,lo,c,band):
    nx,ny,nz=F.shape
    # one slab of x per task: no two threads share a voxel
    B=16;nb=(nx+B-1)//B;t0=np.zeros(len(T),np.int64);t1=np.zeros(len(T),np.int64)
    for i in range(len(T)):
        a=min(V[T[i,0],0],V[T[i,1],0],V[T[i,2],0]);b=max(V[T[i,0],0],V[T[i,1],0],V[T[i,2],0]);t0[i]=int((a-lo[0])/c)-band;t1[i]=int((b-lo[0])/c)+band+1
    for s in prange(nb):
        x0=s*B;x1=min(nx,x0+B)
        for i in range(len(T)):
            if t1[i]<x0 or t0[i]>=x1:continue
            a=V[T[i,0]];b=V[T[i,1]];d=V[T[i,2]];y0=max(0,int((min(a[1],b[1],d[1])-lo[1])/c)-band);y1=min(ny-1,int((max(a[1],b[1],d[1])-lo[1])/c)+band+1);z0=max(0,int((min(a[2],b[2],d[2])-lo[2])/c)-band);z1=min(nz-1,int((max(a[2],b[2],d[2])-lo[2])/c)+band+1)
            e0=b-a;e1=d-a;nn=np.cross(e0,e1);L=math.sqrt((nn*nn).sum())
            if L<1e-14:continue
            nn=nn/L;A=(e0*e0).sum();Bq=(e0*e1).sum();C=(e1*e1).sum();det=A*C-Bq*Bq
            for x in range(max(x0,t0[i]),min(x1-1,t1[i])+1):
                for y in range(y0,y1+1):
                    for z in range(z0,z1+1):
                        p0=lo[0]+x*c-a[0];p1=lo[1]+y*c-a[1];p2=lo[2]+z*c-a[2];h=p0*nn[0]+p1*nn[1]+p2*nn[2]
                        if abs(h)>=abs(F[x,y,z]):continue
                        q0=p0*e0[0]+p1*e0[1]+p2*e0[2];q1=p0*e1[0]+p1*e1[1]+p2*e1[2];u=(C*q0-Bq*q1)/det;v=(A*q1-Bq*q0)/det
                        if u<0 or v<0 or u+v>1:
                            m=1e9;u=min(max(q0/A,0),1);r=(p0-u*e0[0])**2+(p1-u*e0[1])**2+(p2-u*e0[2])**2;m=min(m,r);u=min(max(q1/C,0),1);r=(p0-u*e1[0])**2+(p1-u*e1[1])**2+(p2-u*e1[2])**2;m=min(m,r)
                            g=e1-e0;w=min(max(((p0-e0[0])*g[0]+(p1-e0[1])*g[1]+(p2-e0[2])*g[2])/(g*g).sum(),0),1);r=(p0-e0[0]-w*g[0])**2+(p1-e0[1]-w*g[1])**2+(p2-e0[2]-w*g[2])**2;m=min(m,r);w=math.sqrt(m)
                        else:w=abs(h)
                        if w<abs(F[x,y,z])-1e-7:F[x,y,z]=w if h>=0 else -w
def clay(v,f,cell,pad=.03,band=5):
    """closed mesh -> clay"""
    from scipy.ndimage import label
    c=Clay(tuple(v.min(0)-pad),tuple(v.max(0)+pad),cell,.03);F=np.full(c.F.shape,1e3,np.float32);_near(F,v.astype(np.float64),f,np.asarray(c.lo,float),float(cell),band)
    k=band*cell*.99;far=np.abs(F)>k;l,n=label(far);o=l[0,0,0];F[far]=np.where(l[far]==o,k,-k);
    # pockets of air closed inside, and stray flips of sign at sharp edges, take the sign of what surrounds them
    lab,n=label(F<0);b=np.bincount(lab.ravel());b[0]=0;F=np.where((lab>0)&(lab!=b.argmax()),np.abs(F),F);lab,n=label(F>=0);F=np.where((lab>0)&(lab!=lab[0,0,0]),-np.abs(F),F);c.F=F.astype(np.float32);return c
def cut(c,y=0.):c.F=np.maximum(c.F,(y-(np.arange(c.n[1])*c.c+c.lo[1]))[None,:,None]).astype(np.float32)
def calm(c,w,s):
    """soften scan noise where w (0..1 over the grid) says so"""
    from scipy.ndimage import gaussian_filter
    F=np.clip(c.F,-4*c.c,4*c.c);c.F=(F*(1-w)+gaussian_filter(F,s)*w).astype(np.float32)
def deepen(c,w,s,k):
    """photogrammetry rounds off undercuts: push every form away from its own blur, where w says so"""
    from scipy.ndimage import gaussian_filter
    F=np.clip(c.F,-5*c.c,5*c.c);c.F=(F+w*k*(F-gaussian_filter(F,s))).astype(np.float32)
@njit(parallel=True,fastmath=True,cache=True)
def _grain(P,N,I,s2):
    """which way the form runs at each point (the direction the normal changes least), and how sure that is: folds and hair 1, pitting 0"""
    n=len(P);E=np.zeros((n,3));C=np.zeros(n)
    for i in prange(n):
        a0=N[i,0];a1=N[i,1];a2=N[i,2];W=1e-9;xx=xy=yy=0.
        if abs(a2)<.9:u0=a1;u1=-a0;u2=0.
        else:u0=0.;u1=a2;u2=-a1
        l=math.sqrt(u0*u0+u1*u1+u2*u2)+1e-12;u0/=l;u1/=l;u2/=l;v0=a1*u2-a2*u1;v1=a2*u0-a0*u2;v2=a0*u1-a1*u0
        # second moments of slope, measured from neighbours' normals in the tangent plane
        for k in range(I.shape[1]):
            j=I[i,k];d=P[j]-P[i];n0=N[j,0];n1=N[j,1];n2=N[j,2];w=math.exp(-(d*d).sum()/s2)*max(0.,n0*a0+n1*a1+n2*a2);W+=w;p=n0*u0+n1*u1+n2*u2;q=n0*v0+n1*v1+n2*v2;xx+=w*p*p;xy+=w*p*q;yy+=w*q*q
        t=.5*math.atan2(2*xy,xx-yy)+math.pi/2;ct=math.cos(t);st=math.sin(t);E[i,0]=u0*ct+v0*st;E[i,1]=u1*ct+v1*st;E[i,2]=u2*ct+v2*st;l=math.sqrt((xx-yy)**2+4*xy*xy);C[i]=l/(xx+yy+1e-6*W)
    return E,C
@njit(parallel=True,fastmath=True,cache=True)
def _pass(P,N,I,S,E,C,r2,g,move):
    n=len(P);O=np.empty_like(P)
    for i in prange(n):
        s2=2*S[i]*S[i];a=b=c=t=0.;W=1e-12;h=g*C[i]
        for k in range(I.shape[1]):
            j=I[i,k];d=P[j]-P[i];l=(d*d).sum();al=(d*E[i]).sum();ac=max(0.,l-al*al);dn=N[j]-N[i];w=math.exp(-(al*al/(1+h)+ac*(1+h)*(1+h))/s2-(dn*dn).sum()/r2);W+=w
            if move:t+=w*(d*N[j]).sum()
            else:a+=w*N[j,0];b+=w*N[j,1];c+=w*N[j,2]
        if move:t=min(max(t/W,-S[i]*.4),S[i]*.4);O[i]=P[i]+N[i]*t
        else:q=math.sqrt(a*a+b*b+c*c)+1e-12;O[i,0]=a/q;O[i,1]=b/q;O[i,2]=c/q
    return O
def denoise(V,F,s=.008,edge=.45,grain=2.5,k=56,it=3,move=3,log=''):
    """clean a scan without blurring it. Pitting has no direction, carved forms do: average the surface's facing along the form, hardly
    across it, never over a crease, then move each point onto the planes its neighbours agree on. s: metres, one value or one a vertex"""
    V=V.astype(np.float64);o=V;S=np.broadcast_to(np.asarray(s,float),(len(V),)).copy();N=normals(V,F);ed=np.median(np.linalg.norm(V[F[:,0]]-V[F[:,1]],axis=1));m=float(np.percentile(S,95))
    step=max(1,int(round(math.pi*(1.9*m)**2/(ed*ed*.87)/k)));I=(cKDTree(V[::step]).query(V,k=k,workers=4)[1]*step).astype(np.int32);I[:,0]=np.arange(len(V))
    E,C=_grain(V,N,I,2*(1.3*m)**2)
    for _ in range(it):N=_pass(V,N,I,S,E,C,2*edge*edge,grain,False)
    for _ in range(move):V=_pass(V,N,I,S,E,C,2*edge*edge,grain,True)
    print('denoised',log,'edge mm',round(ed*1000,1),'neighbours 1 in',step,'moved mm',np.percentile(np.linalg.norm(V-o,axis=1)*1000,[50,95,99]).round(1),flush=True);return V
