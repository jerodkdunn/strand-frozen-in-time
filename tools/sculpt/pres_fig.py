"""A figure made of several clays: shared cavity shading, hidden faces thrown away, light meshes, one height picture."""
from pres_kit import *
from skimage.measure import marching_cubes,label
class Figure:
    def __init__(s,name):s.name=name;s.P=[]
    def add(s,c,tris,dens=1.,name='',focus=None,lo=None,mesh=None):s.P.append(dict(c=c,t=len(mesh[1]) if mesh else tris,d=dens,n=name,focus=focus,lo=len(mesh[2] if len(mesh)>2 else mesh[1]) if mesh else lo,mesh=mesh));return c
    def union(s,cell=.008):
        lo=np.min([p['c'].lo for p in s.P],0)-.05;hi=np.max([p['c'].lo+np.array(p['c'].n)*p['c'].c for p in s.P],0)+.05;n=np.ceil((hi-lo)/cell).astype(int);U=np.full(n,1.,np.float32);ax=[np.arange(k)*cell+o for k,o in zip(n,lo)]
        for p in s.P:
            c=p['c'];i0=np.clip(np.ceil((c.lo-lo)/cell).astype(int),0,n);i1=np.clip(np.floor((c.lo+(np.array(c.n)-1)*c.c-lo)/cell).astype(int)+1,0,n);g=np.meshgrid(*[(ax[k][i0[k]:i1[k]]-c.lo[k])/c.c for k in range(3)],indexing='ij');G=map_coordinates(np.clip(c.F,-.05,.05),[q.ravel() for q in g],order=1).reshape(g[0].shape);sl=tuple(slice(a,b) for a,b in zip(i0,i1));U[sl]=np.minimum(U[sl],G)
        s.D=distance_transform_edt(U>0)*cell;s.Dlo=lo;s.Dc=cell;return s
    def air(s,v,n,ao=.30):
        a=np.zeros(len(v));W=0
        for i,h in enumerate((.02,.045,.09,.17,.30)):
            h*=ao/.30;w=.75**i;q=(v+n*(h+.004)-s.Dlo)/s.Dc;a+=w*np.clip(map_coordinates(s.D,q.T,order=1,mode='nearest')/h,0,1);W+=w
        return np.clip(a/W*1.15-.03,0,1)
    lean=None                     # (camera, how far back each point belongs): found from photographs taken from below
    def settle(s,v,f,n):
        """slide the points away along the first camera's lines of sight: its view stays as it is, only depth changes"""
        if s.lean is None:return v,f,n
        cam,back=s.lean;C=cam.mat()[0];g=lambda p:p+(p-C)*(back(p)/np.maximum(np.abs(p[:,2]-C[2]),1e-6))[:,None];e=1e-4
        J=np.stack([(g(v+np.eye(3)[k]*e)-g(v-np.eye(3)[k]*e))/(2*e) for k in range(3)],2);m=np.linalg.solve(np.transpose(J,(0,2,1)),n[...,None])[...,0];return g(v),f,(m/np.linalg.norm(m,axis=1,keepdims=True)).astype(n.dtype)
    def full(s,drop=True):
        """every clay as a dense mesh: [(v,f,n,a)]"""
        s.union();O=[]
        for k,p in enumerate(s.P):
            c=p['c'];F=np.pad(np.clip(c.F,-4*c.c,4*c.c),1,constant_values=4*c.c);lab=label(F<0,connectivity=1);nn=np.bincount(lab.ravel());big=[i for i in range(1,len(nn)) if nn[i]>p.get('speck',220)];F=np.where((lab>0)&~np.isin(lab,big),c.c,F);v,f,_,_=marching_cubes(F,0.);f=f[:,::-1];v=(v-1)*c.c+c.lo
            if drop:
                m=v[f].mean(1);hid=np.zeros(len(f),bool)
                for j,q in enumerate(s.P):
                    if j==k:continue
                    d=q['c'];g=(m-d.lo)/d.c;ok=((g>0)&(g<np.array(d.n)-1)).all(1);e=np.full(len(m),1.);e[ok]=map_coordinates(np.clip(d.F,-.05,.05),g[ok].T,order=1);hid|=e<-.0035
                f=f[~hid];u,i=np.unique(f,return_inverse=True);v=v[u];f=i.reshape(-1,3)
            n=c.grad(c.F,v,c.c);t=v[f];
            if (np.cross(t[:,1]-t[:,0],t[:,2]-t[:,0])*n[f].mean(1)).sum()<0:f=f[:,::-1]
            O.append((v,f,n,s.air(v,n)))
        s.O=O;return [(*s.settle(v,f,n),a) for v,f,n,a in O]   # s.O keeps the clay's own place for the light meshes and their detail
def _miss(v,T,w,g,n=60000):
    """how far the light mesh strays from the dense one, both ways (98 of 100 points), and how much its outer box shrinks"""
    from scipy.spatial import cKDTree
    R=np.random.default_rng(3)
    def pts(v,f):a=np.linalg.norm(np.cross(v[f[:,1]]-v[f[:,0]],v[f[:,2]]-v[f[:,0]]),axis=1);k=R.choice(len(f),n,p=a/a.sum());r=R.random((n,2));m=r.sum(1)>1;r[m]=1-r[m];return v[f[k,0]]+(v[f[k,1]]-v[f[k,0]])*r[:,:1]+(v[f[k,2]]-v[f[k,0]])*r[:,1:]
    a,b=pts(v,T),pts(w,g);e=np.r_[cKDTree(b).query(a)[0],cKDTree(a).query(b)[0]];return float(np.percentile(e,98)+np.percentile(e,99.8)*.5+np.abs(np.r_[w.min(0)-v.min(0),w.max(0)-v.max(0)]).max()*.5)
def light_mesh(v,f,t,focus=None):
    """the fewest faces asked for, by several strengths of simplifying, and of those the one that strays least"""
    import fast_simplification as fs
    w=v.astype(np.float32);g=f.astype(np.uint32);C=[]
    for ag in(1,2,3,4,5,6,7,8):
        a,b=w,g
        for lim in(max(t*6,1),max(t*2.2,1),t):
            if len(b)>lim*1.02:a,b=fs.simplify(a,b.astype(np.uint32),1-lim/len(b),agg=ag)
        if len(b)>t*.5:C.append((_miss(v,f,a.astype(float),b.astype(np.int64))*(1+max(0,len(b)/t-1.03)*6),len(b),ag,a,b))
    C.sort(key=lambda c:c[0]);e,n,ag,w,g=C[0];print('   light',int(t),n,'strength',ag,'miss mm',round(e*1e3,1));return w.astype(np.float64),g.astype(np.int64)
def pack(F,outdir,px=(1400,720),totals=None,rng=.012):
    """light meshes of both weights, the height picture of each, mesh/b_<name> and dist/fig_<name>"""
    import xatlas,bake as bk,json,zlib,base64;F.O if hasattr(F,'O') else F.full()
    for kk,lim in(('t',17600),('lo',6350)):
        n=sum(p[kk] for p in F.P)
        for p in F.P:p[kk]=int(p[kk]*min(1,lim/n))
    W_=outdir;rep={}
    for lv,kk in(('hi','t'),('lo','lo')):
        V_,F_,N_,A_,rg=[],[],[],[],[];nv=nf=0;at=xatlas.Atlas()
        lim=17900 if lv=='hi' else 6450;want=[p[kk] for p in F.P];LM_=[p['mesh'] or light_mesh(o[0],o[1],t,p['focus']) for p,o,t in zip(F.P,F.O,want)]
        for _ in range(4):
            got=[len(m[1]) for m in LM_];k=lim/sum(got)
            if k>=1:break
            want=[t*k*.995 for t in want];LM_=[p['mesh'] or light_mesh(o[0],o[1],int(t),p['focus']) for p,o,t in zip(F.P,F.O,want)]
        for p,(v,f,n,a),(w,g) in zip(F.P,F.O,LM_):
            c=p['c'];G=gaussian_filter(np.clip(c.F,-4*c.c,4*c.c),.6)
            for _ in range(0 if p['mesh'] else 2):   # lay the light corners on the true surface
                w=w-c.grad(G,w,c.c*1.2)*np.clip(c.at(G,w),-.004,.004)[:,None]
            m=vnorm(w,g);gn=c.grad(c.F,w,c.c*2);bad=(m*gn).sum(1)<0
            if bad.mean()>.5:g=g[:,::-1];m=-m
            V_.append(w);F_.append(g+nv);N_.append(m);A_.append(F.air(w,nz(m+gn)));rg.append((nf,nf+len(g),c));nv+=len(w);nf+=len(g)
        v=np.vstack(V_).astype(np.float32);f=np.vstack(F_).astype(np.uint32);n=np.vstack(N_).astype(np.float32);a=np.concatenate(A_).astype(np.float32)
        q=v.copy();nb=0
        for w,p in zip(V_,F.P):q[nb:nb+len(w)]*=p['d'];nb+=len(w)
        at.add_mesh(q,f,n);co,po=xatlas.ChartOptions(),xatlas.PackOptions();co.max_iterations=1;co.normal_deviation_weight=1.2;X=px[0] if lv=='hi' else px[1];po.padding=3 if lv=='hi' else 2;po.resolution=X;po.bilinear=True;po.create_image=False;po.bruteForce=False;at.generate(co,po);t=at.texels_per_unit
        while at.atlas_count>1:t*=.95;po.texels_per_unit=t;at.generate(co,po)
        W,Hh=at.width,at.height;vm,g,uv=at[0];uv=uv*[W,Hh];H=np.zeros((Hh,W),np.float32);M=np.zeros((Hh,W),np.uint8);SX=np.zeros((Hh,W),np.float32);SY=np.zeros((Hh,W),np.float32);g=g.astype(np.int64)
        for i0,i1,c in rg:bk.raster(uv.astype(np.float64),g[i0:i1],v[vm].astype(np.float64),n[vm].astype(np.float64),i1-i0,c.lo.astype(np.float64),float(c.c),np.clip(c.F,-.12,.12).astype(np.float32),H,M,rng,SX,SY)
        H=H*rng;H=bk.relief(H,M>0,SX,SY);r=bk.fit(H,M>0,1.)[0];i=distance_transform_edt(M==0,return_distances=False,return_indices=True);H=H[i[0],i[1]];H=gaussian_filter(H,.5);im=Image.fromarray(np.clip(np.round(127.5+H*127),0,255).astype(np.uint8));k=F.name
        v,_,n=F.settle(v.astype(float),g,n.astype(float));v=v.astype(np.float32);n=n.astype(np.float32)   # only now lean the finished mesh back
        if lv=='hi':
            im.save(f'{W_}/mesh/b_{k}.png');np.savez(f'{W_}/mesh/b_{k}.npz',names=np.array([k]),**{k+'_v':v[vm],k+'_n':n[vm],k+'_a':a[vm],k+'_f':g,k+'_uv':uv/[W,Hh],k+'_r':np.array([r]),k+'_b':np.array([len(g)])})
        else:im.save(f'{W_}/out/p2/lo_{k}.png');np.savez(f'{W_}/out/p2/lo_{k}.npz',names=np.array([k]),**{k+'_v':v[vm],k+'_n':n[vm],k+'_a':a[vm],k+'_f':g,k+'_uv':uv/[W,Hh],k+'_r':np.array([r]),k+'_b':np.array([len(g)])})
        sys_argv=sys.argv;sys.argv=['pack'];import pack as pk;sys.argv=sys_argv;h,b=pk.enc(k,v[vm],g,n[vm],a[vm],uv/[W,Hh],r,W,Hh);z=zlib.compressobj(9,zlib.DEFLATED,-15);Z=z.compress(b)+z.flush();e='-lo' if lv=='lo' else '';os.makedirs(f'{W_}/dist',exist_ok=True);open(f'{W_}/dist/fig_{k}{e}.txt','w').write(json.dumps(dict(w=W,h=Hh,m=[h]),separators=(',',':'))+'\n'+base64.b64encode(Z).decode());im.save(f'{W_}/dist/fig_{k}{e}.webp',quality=72 if e else 76,method=6)
        print(k,lv,len(g),'triangles',len(vm),'corners',W,Hh,'carving mm',round(r*1000,1),'texels/m',round(at.texels_per_unit),'KB',len(Z)//1024,os.path.getsize(f'{W_}/dist/fig_{k}{e}.webp')//1024,flush=True)

def show(build,tag,cams,H):
    """build at the grain asked for (Q=1 is final), draw it from the photographs' cameras and all round; with 'pack' write the light meshes"""
    import time;t=time.time();q=float(os.environ.get('Q','1.5'));O=W+'/out/p2/';os.makedirs(O,exist_ok=True);F=build(q);P=F.full()
    import pres_more;cams=list(cams)+pres_more.views(tag,cams[0][1])
    for n,c,bx,k,lift,clay in cams:sheet(c,P,bx,k,O+f'{tag}_{n}.jpg',lift=lift,clay=clay)
    turn(P,O+tag+'_turn.jpg',H=H,views=((0,5),(50,5),(95,5),(180,5),(-90,5),(-45,5)),w=330,h=800)
    if 'pack' in sys.argv:pack(F,W)
    print('done',round(time.time()-t),'s',flush=True)
