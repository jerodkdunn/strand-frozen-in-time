"""Heads, eyes, hair, feet, and clothes cut from the body itself: everything a passer-by is put together from."""
from crowd_kit import *
from crowd_look import zbuf,seen,shade
from clay import Clay,spline
from body import _near,_joint
from PIL import Image
from scipy.ndimage import gaussian_filter,distance_transform_edt
SKIN,HAIR,OUTER,LEGS,SHOE,BAG,SHIRT,ACC,SOLE,EYE,METAL,SOCK,DARK=range(13)
def part(v,f,g,ex=None,imp=1.,n=None,name=''):return dict(v=np.asarray(v,float),f=np.asarray(f,int),g=g,ex=np.zeros((len(v),2)) if ex is None else np.asarray(ex,float),imp=imp,n=n,name=name)
def pick(v,P,keep,*A):
    """polygons all of whose corners are kept"""
    Q=[p for p in P if keep[p].all()];u,i=np.unique(np.concatenate(Q),return_inverse=True);e=np.cumsum([len(q) for q in Q]);return (v[u],[i[a-len(q):a] for a,q in zip(e,Q)])+tuple(a[u] for a in A)
def clip(v,f,val,*A):
    """cut a mesh cleanly along val=0, keeping val>0"""
    val=np.asarray(val,float);val=np.where(np.abs(val)<1e-6,1e-6,val);V_=[v];AA=[[a] for a in A];new={};F=[];nv=len(v);ex=[]
    def cut(i,j):
        k=(min(i,j),max(i,j))
        if k not in new:new[k]=nv+len(ex);t=val[k[0]]/(val[k[0]]-val[k[1]]);ex.append((k[0],k[1],t))
        return new[k]
    p=val[f]>0;c=p.sum(1);F=[tuple(t) for t in f[c==3]]
    for t,q in zip(f[(c==1)|(c==2)],p[(c==1)|(c==2)]):
        if q.sum()==1:r=int(np.argmax(q));a,b,d=t[r],t[(r+1)%3],t[(r+2)%3];F.append((a,cut(a,b),cut(a,d)))
        else:r=int(np.argmin(q));a,b,d=t[r],t[(r+1)%3],t[(r+2)%3];x,y=cut(a,b),cut(a,d);F+=[(x,b,d),(x,d,y)]
    F=np.array(F)
    if ex:
        e=np.array(ex);i,j,t=e[:,0].astype(int),e[:,1].astype(int),e[:,2:];v=np.vstack([v,v[i]*(1-t)+v[j]*t]);A=[np.vstack([a,a[i]*(1-t)+a[j]*t]) if a.ndim==2 else np.concatenate([a,a[i]*(1-t[:,0])+a[j]*t[:,0]]) for a in A]
    u,i=np.unique(F,return_inverse=True);return (v[u],i.reshape(-1,3))+tuple(a[u] for a in A)
def union(*L):
    """several meshes as one; each (v,f,*arrays)"""
    o=0;V_=[];F=[];A=[[] for _ in L[0][2:]]
    for m in L:
        V_.append(m[0]);F.append(m[1]+o);o+=len(m[0])
        for a,b in zip(A,m[2:]):a.append(b)
    return (np.vstack(V_),np.vstack(F))+tuple(np.concatenate(a) for a in A)
def weld(v,f,*A):
    u,i,j=np.unique(np.round(v,6),axis=0,return_index=True,return_inverse=True);f=j.ravel()[f];return (v[i],f[(f[:,0]!=f[:,1])&(f[:,1]!=f[:,2])&(f[:,0]!=f[:,2])])+tuple(a[i] for a in A)
def decimate(v,f,n,lv=0):
    """quadric edge collapse that keeps open edges where they are"""
    if len(f)<=n:return v,f
    import pymeshlab as ml
    m=ml.MeshSet();m.add_mesh(ml.Mesh(np.asarray(v,float)*100,np.asarray(f,np.int32)));m.meshing_decimation_quadric_edge_collapse(targetfacenum=int(n),qualitythr=.3,preserveboundary=True,boundaryweight=1.,preservenormal=lv<2,optimalplacement=True,planarquadric=True,planarweight=.001);q=m.current_mesh();return q.vertex_matrix()*.01,q.face_matrix().copy().astype(int)
# ---------------------------------------------------------------- head, neck, hands
_tx={}
def skinmap(n='skin_young_caucasian_male_bare.jpg'):
    if n not in _tx:
        I=np.asarray(Image.open(MHA+'textures/'+n).convert('RGB').resize((1024,1024))).astype(float)/255;L=I.mean(2);R=I[...,0]/(I[...,1]+.02);_tx[n]=(gaussian_filter(L,1.5),gaussian_filter(R,1.5))
    return _tx[n]
def bodyuv():
    m,a=pack('base.pack')
    if 'uv' not in _tx:
        fv=a['faceVerts'].reshape(-1,4).astype(int);fu=a['faceUVs'].reshape(-1,4).astype(int);u=a['uvs'].reshape(-1,2);o=np.zeros((len(B0),2));o[fv.ravel()]=u[fu.ravel()];_tx['uv']=o
    return _tx['uv']
def flesh(h,brow='eyebrows_eyebrow001',stubble=0.,lash=.55,lips=1.,tex='skin_young_caucasian_male_bare.jpg',browk=1.):
    """the skin that shows, twice refined on the head and hands: (v at rest, quads, weights, extras lip/blush and hair tint, darkness)"""
    P=GR['body'];J=h.J;v=h.v;W=WM;uv=bodyuv();cy=J[SK['bones']['neck01']['head']][1]
    hd=W[:,[i for i,n in enumerate(BN) if n.startswith(('wrist','finger','metacarpal','lowerarm02'))]].sum(1)>.5;k=(v[:,1]>cy-.07)&(np.abs(v[:,0])<.14*h.h/1.75)
    out=[]
    for keep in(k,hd):
        x,Q,w,u=pick(v,P,keep,W,uv)
        for _ in range(1):x,Q,w,u=split(x,Q,w,u)
        if keep is k:x,Q,w,u=split(x,Q,w,u)
        out.append((x,np.array(Q),w,u))
    x,Q,w,u=union(*[(a,b,c,d) for a,b,c,d in out]);L,R=skinmap(tex);px=np.clip((u[:,0]*1023),0,1023).astype(int);py=np.clip((1-u[:,1])*1023,0,1023).astype(int);l=L[py,px];r=R[py,px];ml=np.median(l);mr=np.median(r);dark=np.clip(l/ml,.55,1.15);g=np.clip((r/mr-1.03)*1.1,0,1)*lips;n0=len(out[0][0]);b=np.zeros(len(x));g[n0:]*=.5
    if brow:
        m,a=pack('proxies/'+brow+'.pack');bx,BP,_,_=proxy(h,brow);fu=a['faceUVs'].astype(int);bu=a['uvs'].reshape(-1,2);e=np.cumsum([len(p) for p in BP]);A=np.asarray(Image.open(MHA+'textures/'+brow+'.png').convert('RGBA'))[...,3]/255.;pts=[];al=[];T=np.linspace(0.03,.97,9)
        for p,q in zip(BP,e):
            uu=bu[fu[q-len(p):q]]
            if len(p)!=4:continue
            for s in T:
                for t in np.linspace(.03,.97,5):w4=np.array([(1-s)*(1-t),s*(1-t),s*t,(1-s)*t]);pts.append(w4@bx[p]);q_=w4@uu;al.append(A[int(np.clip((1-q_[1]),0,.999)*A.shape[0]),int(np.clip(q_[0],0,.999)*A.shape[1])])
        pts=np.array(pts);al=np.array(al);t=cKDTree(pts);d,i=t.query(x,k=12);ww=np.exp(-(d/.0022)**2);b=np.maximum(b,np.clip((ww*al[i]).sum(1)/(ww.sum(1)+.35)*2.6*browk,0,1))
    if lash:
        L_=np.vstack([h.v[np.unique(GR[q])] for q in GR if 'eyelashes-1' in q]);d,_=cKDTree(L_).query(x);b=np.maximum(b,lash*np.exp(-(d/.0022)**2)*(d<.006))
    if stubble:
        M=facemap(h);s=M['s'];q=(x-M['mouth'])/s+np.array([0,.043,0]);ax=np.abs(q[:,0]);ss=lambda a,b,t:(lambda u:u*u*(3-2*u))(np.clip((t-a)/(b-a),0,1));ear=(M['ear'][2]-M['mouth'][2])/s;
        # from before the ear down the jaw, a slant across the cheek to the corner of the mouth, and over the lip
        t=np.clip((q[:,2]-ear)/(.118-ear),0,1.3);line=np.interp(t,[0,.14,.30,.50,.68,.82,1.3],[.066,.056,.034,.012,-.003,-.006,-.006]);lip=ss(.034,.026,ax)*ss(.60,.72,t);line=np.maximum(line,np.where(lip>0,-.010+.0265*lip,-1));mouth=ss(.95,1.35,np.sqrt((q[:,0]/.026)**2+((q[:,1]+.001)/.0085)**2));bare=1-.55*ss(.016,.010,ax)*ss(-.008,-.012,q[:,1])*ss(-.022,-.018,q[:,1])
        k=ss(-.004,.014,line-q[:,1]+.003)*ss(-.022,.0,q[:,1]-np.interp(t,[0,.15,.35,.6,1],[.040,.014,-.022,-.050,-.062]))*ss(.03,.13,t)*mouth*bare;amt=.20*min(stubble,1)+.62*max(stubble-1,0);b=np.maximum(b,np.clip(amt*k,0,.92)*(np.arange(len(x))<n0))
    return x,Q,w,np.stack([g,b],1),dark,n0
def eyes(h,look=(0,0)):
    """two eyeballs as rings about the line of sight, skinned to the head"""
    o=[];W1=np.zeros((1,len(BN)),np.float32);W1[0,BI['head']]=1
    for sd in'LR':
        hv=h.v[np.unique(GR['helper-%s-eye'%sd.lower()])];c=(hv.max(0)+hv.min(0))/2;r=np.ptp(hv,axis=0)[:2].mean()/2;R=rot(look[0],look[1],0);ang=np.radians([0,9.5,11,27,30,48,75]);S=14;v=[c+R@V(0,0,r*1.02)];ex=[(1,1)]
        for a,e in zip(ang[1:],[(1,1),(1,0),(1,0),(0,0),(0,0),(0,0)]):
            for j in range(S):t=2*math.pi*j/S;v.append(c+R@(V(math.cos(t)*math.sin(a),math.sin(t)*math.sin(a),math.cos(a))*r*(1.02 if a<.5 else 1)));ex.append(e)
        f=[(0,1+j,1+(j+1)%S) for j in range(S)]
        for k in range(len(ang)-2):
            for j in range(S):a=1+k*S+j;b=1+k*S+(j+1)%S;f+=[(a,a+S,b+S),(a,b+S,b)]
        o.append((np.array(v),np.array(f),np.repeat(W1,len(v),0),np.array(ex,float)))
    return union(*o)
def skingrid(c,v,f):
    """signed distance of a closed triangle mesh on the grid of clay c"""
    n=normals(v,f);D=np.full(c.F.shape,1e3,np.float32);S=np.ones(c.F.shape,np.int8);L=np.zeros(c.F.shape,np.int8);_near(D,S,np.column_stack([f,np.zeros(len(f),int)]).astype(np.int64),v.astype(float),n,L,c.lo.astype(float),float(c.c),4.)
    from scipy.ndimage import label
    far=D>1e2;out=(S>0)|far;l,_=label(out&~(D<.35*c.c));ins=~(l==l[0,0,0])&~((S>0)&~far&(D<.36*c.c));e=distance_transform_edt(far,return_indices=True);D=np.where(far,e[0]*c.c+D[tuple(e[1])],D);return np.where(ins,-D,D).astype(np.float32)
def headmesh(h,low=.10):
    cy=h.J[SK['bones']['neck01']['head']][1];x,Q,w=pick(h.v,GR['body'],(h.v[:,1]>cy-low)&(np.abs(h.v[:,0])<.2),WM);x,Q,w=split(x,Q,w);return x,tris(Q),w
def tomesh(c,F=None,tris_=None):
    from skimage.measure import marching_cubes
    F=c.F if F is None else F;F=np.pad(np.clip(F,-4*c.c,4*c.c),1,constant_values=4*c.c);v,f,_,_=marching_cubes(F,0.);v=(v-1)*c.c+c.lo;f=f[:,::-1];n=normals(v,f);g=c.grad(c.F,v)
    if (n*g).sum()<0:f=f[:,::-1]
    return v,f
def wig(h,name,thick=.0045,cell=.003,smooth=1.3,groove=.0016,gs=2.6,stretch=18,lift=.0,scale=1.,cut=None,seed=3,close=.006):
    """a solid head of hair from a wig of cards: the cards thickened, closed over the scalp, and combed along their own length"""
    x,P,W,_=proxy(h,name);m,a=pack('proxies/'+name+'.pack')
    if scale!=1:c0=h.J[SK['bones']['head']['head']];x=c0+(x-c0)*scale
    f=tris(P);hx,hf,hw=headmesh(h);lo=x.min(0)-.02;hi=x.max(0)+.02;lo=np.minimum(lo,hx[hx[:,1]>x[:,1].min()].min(0)-.01);c=Clay(lo,hi,cell);D=np.full(c.F.shape,1e3,np.float32);S=np.ones(c.F.shape,np.int8);L=np.zeros(c.F.shape,np.int8);_near(D,S,np.column_stack([f,np.zeros(len(f),int)]).astype(np.int64),x,normals(x,f),L,c.lo.astype(float),float(cell),6.);D=np.where(D>1e2,.02,D)
    H=skingrid(c,*hx_f(hx,hf));ez=facemap(h)['ear'][2];zz=np.arange(D.shape[2])*cell+c.lo[2];F=D-(.0045+(thick-.0045)*np.clip((ez+.02-zz)/.05,0,1))[None,None];F=gaussian_filter(np.clip(F,-.02,.02),smooth)
    # fill the gap between hair and scalp
    gap=(H<.022)&(H>-.01);near=gaussian_filter((F<0).astype(np.float32),.006/cell);F=np.where(gap&(near>.34),np.minimum(F,H-.022),F)
    # one solid mass with the head: chinks between the locks closed, no pockets within
    from scipy.ndimage import distance_transform_edt as edt,label
    F=np.minimum(F,H);rr=.008/cell;a_=edt(F>0)-edt(F<=0);wide=edt(a_<rr)-edt(a_>=rr);B_=rr-wide;F=np.minimum(F,np.clip(B_*cell,-.02,.02));l_,_=label(F>0);F=np.where((F>0)&(l_!=l_[0,0,0]),-.004,F);F=gaussian_filter(F,.8);c.F=F.astype(np.float32)
    # comb
    u=a['uvs'].reshape(-1,2);fu=a['faceUVs'].astype(int);e=np.cumsum([len(p) for p in P]);T=np.zeros_like(x);N=np.zeros(len(x))
    for p,q in zip(P,e):
        if len(p)!=4:continue
        U=u[fu[q-4:q]];E=x[np.roll(p,-1)]-x[p];du=np.roll(U,-1,0)-U;M=np.linalg.lstsq(du,E,rcond=None)[0];t=M[1];t=t/(np.linalg.norm(t)+1e-9);t=t*(-1 if t[1]>0 else 1);T[p]+=t;N[p]+=1
    T/=np.linalg.norm(T,axis=1,keepdims=True)+1e-9;kt=cKDTree(x)
    def way(p):d,i=kt.query(p,k=6);w=1/(d+.002)**2;return (T[i]*w[...,None]).sum(1)
    if groove:c.fur(way,lambda p:np.ones(len(p)),groove,.006,stretch//2,seed,gs)
    v,fc=tomesh(c)
    d=c.at(H,v);val=d-.0042
    if cut is not None:val=np.minimum(val,cut(v))
    v,fc=clip(v,fc,val);l=comps_f(fc,len(v));n=np.bincount(l);v,fc=sub(v,fc,np.isin(l,np.flatnonzero(n>max(200,n.max()*.02))))
    v,fc=remesh(v,fc,.0052);l=comps_f(fc,len(v));n=np.bincount(l);v,fc=sub(v,fc,np.isin(l,np.flatnonzero(n>n.max()*.02)))       # even triangles, no needles
    d=c.at(H,v);n=np.stack([c.at(H,v+q*.002)-c.at(H,v-q*.002) for q in np.eye(3)],1);n/=np.linalg.norm(n,axis=1,keepdims=True)+1e-9;v=v-n*((d+.0015)*np.clip(1-(d-.0042)/.006,0,1))[:,None]        # the edge runs down to the skin
    return v,fc,carry(v,x,W)
def hx_f(v,f):
    """close the open neck of a head so that inside and outside are known"""
    from collections import defaultdict
    e=np.vstack([f[:,[0,1]],f[:,[1,2]],f[:,[2,0]]]);s=np.sort(e,1);u,i,c=np.unique(s,axis=0,return_inverse=True,return_counts=True);b=e[c[i.ravel()]==1];nx=dict(b.tolist());done=set();F=[f];V_=[v];n=len(v)
    for a in list(nx):
        if a in done:continue
        L=[a];done.add(a)
        while nx.get(L[-1]) is not None and nx[L[-1]] not in done:L.append(nx[L[-1]]);done.add(L[-1])
        if len(L)<3:continue
        V_.append(v[L].mean(0)[None]);F.append(np.array([(L[(k+1)%len(L)],L[k],n) for k in range(len(L))]));n+=1
    return np.vstack(V_),np.vstack(F)
def comps_f(f,n):
    from scipy.sparse import coo_matrix
    from scipy.sparse.csgraph import connected_components
    return connected_components(coo_matrix((np.ones(len(f)*2),(np.r_[f[:,0],f[:,1]],np.r_[f[:,1],f[:,2]])),shape=(n,n)),directed=False)[1]
def sub(v,f,keep,*A):
    f=f[keep[f].all(1)];u,i=np.unique(f,return_inverse=True);return (v[u],i.reshape(-1,3))+tuple(a[u] for a in A)
# ---------------------------------------------------------------- cloth cut from the body
def labels(W):
    PART={'head':1,'neck':2,'jaw':1,'spine':3,'breast':3,'clavicle':3,'shoulder':3,'root':4,'pelvis':4,'upperarm':5,'lowerarm':6,'wrist':7,'metacarpal':7,'finger':7,'upperleg':8,'lowerleg':9,'foot':10,'toe':10}
    g=np.array([next((q for k,q in PART.items() if n.startswith(k)),1) for n in BN]);S=np.zeros((len(W),11));[S.__setitem__((slice(None),q),W[:,g==q].sum(1)) for q in range(1,11)];return S.argmax(1)
class Tailor:
    """distance grid of the resting body by parts, from which garments are cut with a given looseness for each part"""
    def __init__(t,h,cell=.008):
        t.h=h;v,Q,W=split(h.v,GR['body'],WM);u,i=np.unique(Q,return_inverse=True);v=v[u];W=W[u];f=tris(i.reshape(-1,4));lo=v.min(0)-.12;hi=v.max(0)+.12;c=Clay(lo,hi,cell);t.c=c;n=normals(v,f);D=np.full(c.F.shape,1e3,np.float32);S=np.ones(c.F.shape,np.int8);L=np.zeros(c.F.shape,np.int8);lb=labels(W);_near(D,S,np.column_stack([f,lb[f[:,0]]]).astype(np.int64),v,n,L,c.lo.astype(float),float(cell),4.)
        from scipy.ndimage import label
        far=D>1e2;out=(S>0)|far;l,_=label(out&~(D<.35*cell));ins=~(l==l[0,0,0])&~((S>0)&~far&(D<.36*cell));e=distance_transform_edt(far,return_indices=True);D=np.where(far,e[0]*cell+D[tuple(e[1])],D);t.D=np.where(ins,-D,D).astype(np.float32);t.L=L[tuple(e[1])];t.v=v;t.W=W;t.f=f
        t.I=np.stack(np.meshgrid(*[np.arange(m)*cell+o for m,o in zip(c.n,c.lo)],indexing='ij'),-1).astype(np.float32)
    def body(t,T,blur=.02,smooth=.012):
        """offset surface; T: looseness by part number (missing parts are left out)"""
        k=np.zeros(12,np.float32);m=np.zeros(12,bool)
        for q,x in T.items():k[q]=x;m[q]=True
        F=np.where(m[t.L],t.D,np.maximum(t.D,.03));F=F-gaussian_filter(k[t.L],blur/t.c.c);return gaussian_filter(np.clip(F,-.06,.06),smooth/t.c.c)
    def tube(t,rows,k=.03,F=None,pw=2.3):
        """a hanging tube: rows of (height, half width, half depth, centre z)"""
        R=np.array(rows,float);R=R[np.argsort(R[:,0])];y=t.I[...,1];a=np.interp(y,R[:,0],R[:,1]);b=np.interp(y,R[:,0],R[:,2]);z=np.interp(y,R[:,0],R[:,3]);q=(np.abs(t.I[...,0]/a)**pw+np.abs((t.I[...,2]-z)/b)**pw)**(1/pw);G=(q-1)*np.minimum(a,b);G=np.maximum(G,np.maximum(R[0,0]-y,y-R[-1,0])).astype(np.float32)
        return G if F is None else smin(F,G,k)
    def mesh(t,F,edge=.016,cuts=()):
        """surface of F, evenly triangulated and trimmed: cuts are functions of points, positive where cloth stays"""
        v,f=tomesh(t.c,F);l=comps_f(f,len(v));v,f=sub(v,f,l==np.bincount(l).argmax());v,f=remesh(v,f,edge)
        for q in cuts:v,f=clip(v,f,q(v))
        l=comps_f(f,len(v));v,f=sub(v,f,l==np.bincount(l).argmax());return v,f,carry(v,t.v,t.W,6)
def smin(a,b,k):h=np.clip(k-np.abs(a-b),0,None)/k;return np.minimum(a,b)-h*h*k*.25
def along(h,sd,a,b):
    """for a limb: how far along from joint a (0) to joint b (1) a point is, and how near the limb it is"""
    p=h.J[SK['bones'][a+'.'+sd]['head']];q=h.J[SK['bones'][b+'.'+sd]['head']]
    return lambda v:(v-p)@(q-p)/((q-p)@(q-p))

def isles(h,name,comp=0):
    """a ready-made garment with the number of the cut-out piece (from its pattern) each polygon belongs to: v, polygons, weights, piece numbers by size"""
    m,a=pack('proxies/'+name+'.pack');x,P,W,_=proxy(h,name);c=comps(P,len(x));fu=a['faceUVs'].astype(int);e=np.cumsum([len(q) for q in P]);cu=comps([fu[b-len(q):b] for q,b in zip(P,e)],fu.max()+1);ids=np.array([cu[fu[b-1]] for b in e]);big=np.argsort(-np.bincount(c),kind='stable')[comp];k=np.flatnonzero(c[[q[0] for q in P]]==big);u,i,n=np.unique(ids[k],return_inverse=True,return_counts=True);r=np.argsort(np.argsort(-n,kind='stable'));used=np.unique(np.concatenate([P[j] for j in k]));mp=np.full(len(x),-1);mp[used]=np.arange(len(used));return x[used],[mp[P[j]] for j in k],W[used],r[i.ravel()]
def facemap(h):
    """where things are on a head: ear, eye, brow, crown, in metres of the resting body"""
    J=h.J;b=SK['bones'];cy=J[b['neck01']['head']][1];v=h.v[np.unique(GR['body'])];H=v[(v[:,1]>cy+.02)&(np.abs(v[:,0])<.13)];top=H[:,1].max();eye=h.v[np.unique(GR['helper-l-eye'])].mean(0);mo=h.v[_joint('joint-mouth')].mean(0);e=H[(H[:,1]>mo[1])&(H[:,1]<eye[1]+.03)];e=e[np.argsort(-e[:,0])[:25]];return dict(top=top,eye=eye,mouth=mo,ear=e.mean(0),s=(top-mo[1])/.165,back=H[H[:,1]>eye[1]-.02][:,2].min(),front=H[np.abs(H[:,0])<.02][:,2].max())
def crop(h,top=.028,side=.010,nape=.008,front=.0,recede=.25,sweep=(.3,.5),lump=.004,wave=70,seed=1,fade=.03,burn=.0,bald=0.,low=0.,puff=1.,strand=.0018):
    """short hair grown out of the scalp: thick on top, cropped at the sides, running out to nothing at a drawn hairline.
    front raises the hairline, recede draws back the temples, sweep (sideways, back) lays the top over, burn lengthens the sideburns"""
    M=facemap(h);s=M['s'];cy=M['mouth'][1]-.11*s;x,Q,w=pick(h.v,GR['body'],(h.v[:,1]>cy)&(np.abs(h.v[:,0])<.13),WM)
    for _ in range(3):x,Q,w=split(x,Q,w)
    f=tris(Q);n=normals(x,f);ex,ey,ez=M['ear'];c=V(0,M['eye'][1]+.02*s,(M['front']+M['back'])/2);d=x-c;az=np.degrees(np.arctan2(np.abs(d[:,0]),d[:,2]))   # 0 front, 180 back
    eye=M['eye'][1]
    # lower edge of the hair as a height for each direction; before the ear it is an upright line (the sideburn)
    az_e=math.degrees(math.atan2(.075*s,ez-c[2]))
    K=np.array([(0,eye+(.076+front)*s),(18,eye+(.075+front)*s),(34,eye+(.072+front+.030*recede)*s),(46,eye+(.056+front+.040*recede)*s),(54,eye+(.032+.03*recede)*s),(60,eye+(.018)*s),(az_e-20,eye+(.008)*s),(az_e-16,eye-(.022+burn)*s),(az_e-7,eye-(.026+burn)*s),(az_e-5,eye+.004*s),(az_e+4,eye+.016*s),(az_e+14,eye+.006*s),(az_e+20,eye-.035*s),(150,eye-(.072+low)*s),(180,eye-(.080+low)*s)]);K=K[np.argsort(K[:,0],kind='stable')]
    from scipy.interpolate import PchipInterpolator
    kx=K[:,0]+np.arange(len(K))*1e-4;ln=PchipInterpolator(kx,K[:,1])(az);e=x[:,1]-ln                     # height above the line
    # ears stay bare
    er=np.sqrt(((x[:,1]-ey)/(.036*s))**2+((x[:,2]-ez-.004)/(.024*s))**2);isear=(np.abs(x[:,0])>.062*s)&(er<1.15);up=np.clip((x[:,1]-(eye+.015*s))/(.085*s),0,1);up=up*up*(3-2*up);bk=np.clip((az-95)/50,0,1);T=(side*(1-bk)+nape*bk)*(1-up)+top*up;
    if bald:r=np.hypot(d[:,0],(d[:,2]+.02*s))/(.085*s);T=T*(1-bald*np.clip(1.25-r,0,1)**.5*(up>0))-.004*(bald>.6)*np.clip(1.15-r,0,1)
    edge=np.clip(e/(fade*s),0,1);edge=np.where(az<62,np.clip(e/(.034*s),0,1)**.8,edge**.8);T=T*edge*puff-.0012*(edge<.02);T=np.where(isear,-.002,T)
    rng=np.random.default_rng(seed);A=rng.normal(size=(7,3));A/=np.linalg.norm(A,axis=1,keepdims=True);ph=rng.uniform(0,6.28,7);L=sum(np.sin(x@a*wave*(.6+.22*i)+p)/(1+.35*i) for i,(a,p) in enumerate(zip(A,ph)))/3
    # locks: ridges that run the way the hair is combed
    lay=V(sweep[0],0,-sweep[1]);side_=np.cross(n,lay);side_/=np.linalg.norm(side_,axis=1,keepdims=True)+1e-9;u=(x*side_).sum(1)*up+(1-up)*(az/57.3*.085);rd=np.sin(u*520+3*L)*.6+np.sin(u*900+5*L+1.)*.4;g=np.clip(T/.012,0,1);y=x+n*(T+(lump*L*up+strand*rd)*g)[:,None]+(lay+[0,.35,0])*(T*up*.4)[:,None]
    keep=e>-.006*s;keep&=~isear
    y,f,w=sub(y,f,keep,w);l=comps_f(f,len(y));k=l==np.bincount(l[f[:,0]]).argmax();y,f,w=sub(y,f,k,w);return y,f,w
