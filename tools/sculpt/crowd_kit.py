import os
for q in("OMP_NUM_THREADS","OPENBLAS_NUM_THREADS","NUMBA_NUM_THREADS"):os.environ.setdefault(q,"1")
"""The makings of a passer-by: a MakeHuman body of any build (its shape targets, clothes, shoes and hair are CC0), posed by its skeleton,
and garments that are hung on it: cloth is let fall from the resting pose into the final one, so that every fold has a cause.
Assets: the ara3d-data npm package (CC0), unpacked at $MHA. Space: x to the figure's left, y up, z forward, metres."""
import os,json,gzip,math,numpy as np
import body
from body import base,_joint,rot,between,about
from numba import njit,prange
from scipy.spatial import cKDTree
MHA=os.environ.get('MHA','/tmp/ara3d-data/package/assets/')       # the npm package ara3d-data 1.4.0, unpacked
TY=dict(Uint32Array='<u4',Float32Array='<f4',Uint8Array='u1',Int16Array='<i2',Uint16Array='<u2',Int32Array='<i4',Int8Array='i1')
V=lambda *a:np.array(a,float)
_p={}
def pack(f):
    if f not in _p:
        b=gzip.decompress(open(MHA+f,'rb').read());n=int.from_bytes(b[4:8],'little');H=json.loads(b[8:8+n]);o=8+n;o+=(-o)%4
        _p[f]=(H['meta'],{a['name']:np.frombuffer(b,TY[a['type']],a['length'],o+a['offset']) for a in H['arrays']})
    return _p[f]
def target(n):
    m,a=pack('targets.pack');o,c,s=m['targets'][n];i=np.cumsum(a['idx'][o:o+c].astype(int));d=np.stack([np.cumsum((a[k+'lo'][o:o+c].astype(np.uint16)|a[k+'hi'][o:o+c].astype(np.uint16)<<8).view(np.int16).astype(int)) for k in 'xyz'],1)*s;return i,d
def has(n):return n in pack('targets.pack')[0]['targets']
# ---------------------------------------------------------------- the body
B0,F0,SK,WT=base();BN=list(SK['bones']);BI={n:i for i,n in enumerate(BN)};PAR=[BI.get(SK['bones'][n]['parent'],-1) for n in BN]
WM=np.zeros((len(B0),len(BN)),np.float32)
for n,l in WT.items():
    if n in BI:
        a=np.array(l);WM[a[:,0].astype(int),BI[n]]+=a[:,1]
WM/=np.maximum(WM.sum(1,keepdims=True),1e-6)
def groups():
    g={};k=''
    for l in open(body.MH+'/base.obj'):
        if l[:2]=='g ':k=l.split()[1]
        elif l[:2]=='f ':g.setdefault(k,[]).append([int(x.split('/')[0])-1 for x in l.split()[1:5]])
    return {k:np.array(x) for k,x in g.items() if not k.startswith('joint')}
ORD=[]
def _ord(i):
    if i in ORD:return
    if PAR[i]>=0:_ord(PAR[i])
    ORD.append(i)
for _i in range(len(BN)):_ord(_i)
GR=groups()
SOLE=np.unique(GR['body']);SOLE=SOLE[WM[SOLE][:,[i for i,n in enumerate(BN) if n.startswith(('foot','toe'))]].sum(1)>.5];WSOLE=WM[SOLE]
class Human:
    """sex 0 woman..1 man; age: dict of child/young/old; race: dict of african/asian/caucasian; weight, muscle, height -1..1; more: single targets"""
    def __init__(s,sex=1.,age=None,race=None,weight=0.,muscle=0.,height=0.,prop=.5,more={},tall=None):
        v=B0.copy();age=age or {'young':1.};race=race or {'caucasian':1.}
        pm=lambda x,a:{('min'+a):max(0,-x),('average'+a):1-abs(x),('max'+a):max(0,x)}
        for sx,ws in(('male',sex),('female',1-sex)):
            for ag,wa in age.items():
                if ws*wa<1e-4:continue
                for r,wr in race.items():s.add(v,f'macrodetails/{r}-{sx}-{ag}',ws*wa*wr)
                for mu,wm in pm(muscle,'muscle').items():
                    for we,ww in pm(weight,'weight').items():
                        w=ws*wa*wm*ww
                        if w<1e-4:continue
                        s.add(v,f'macrodetails/universal-{sx}-{ag}-{mu}-{we}',w)
                        if height:s.add(v,f'macrodetails/height/{sx}-{ag}-{mu}-{we}-'+('max' if height>0 else 'min')+'height',w*abs(height))
                        if prop:s.add(v,f'macrodetails/proportions/{sx}-{ag}-{mu}-{we}-'+('ideal' if prop>0 else 'uncommon')+'proportions',w*abs(prop))
        for n,w in more.items():
            if w<0 and n.endswith('-incr'):n=n[:-5]+'-decr';w=-w
            if has(n):s.add(v,n,w)
            else:
                d,_,q=n.partition('/');ok=0
                for sd in('l-','r-'):
                    if has(d+'/'+sd+q):s.add(v,d+'/'+sd+q,w);ok=1
                if not ok:print('no target',n)
        v*=.1;b=v[F0].reshape(-1,3);v-=[0,b[:,1].min(),0]
        if tall:v*=tall/np.ptp(b[:,1])
        s.v=v;s.h=np.ptp(v[F0].reshape(-1,3)[:,1]);s.J={k:v[i].mean(0) for k,i in SK['joints'].items()};s.head=np.array([s.J[SK['bones'][n]['head']] for n in BN]);s.tail=np.array([s.J[SK['bones'][n]['tail']] for n in BN])
    def add(s,v,n,w):
        if not has(n):
            if 'proportions' not in n:print('no target',n)
            return
        i,d=target(n);v[i]+=d*w
    def pose(s,P):
        """as body.pose: directions for limbs, rotations for the trunk. Adds 'clav.L': (up, forward) degrees; 'finger.L': (bend per joint list for thumb..little, spread)"""
        J=s.J;b=SK['bones'];G={};al={'arm':['upperarm01','upperarm02'],'fore':['lowerarm01','lowerarm02'],'hand':['wrist'],'thigh':['upperleg01','upperleg02'],'shin':['lowerleg01','lowerleg02'],'foot':['foot']};D={}
        for k,x in P.items():
            a,_,sd=k.partition('.')
            if a in al:
                for i,q in enumerate(al[a]):D[q+'.'+sd]=(x,i,al[a])
        sp=['spine05','spine04','spine03','spine02','spine01'];nk=['neck01','neck02','neck03']
        def go(n):
            p=b[n]['parent']
            if p and p not in G:go(p)
            R=G[p] if p else np.eye(3);bn,_,sd=n.partition('.');L=np.eye(3)
            if n=='root' and 'root' in P:L=rot(*P['root'])
            if bn in sp and 'spine' in P:L=rot(*(np.array(P['spine'])/5))
            if bn in nk and 'neck' in P:L=rot(*(np.array(P['neck'])/3))
            if n=='head' and 'head' in P:L=rot(*P['head'])
            if n=='jaw' and 'jaw' in P:L=rot(0,-P['jaw'],0)
            if bn=='clavicle' and 'clav.'+sd in P:u,f=P['clav.'+sd];g=1 if sd=='L' else -1;L=rot(-f*g,0,u*g)
            if bn.startswith('toe') and bn.endswith('-1') and 'toe.'+sd in P:L=rot(0,P['toe.'+sd],0)
            if n in D:
                x,i,ch=D[n]
                if i==0:
                    a=J[b[ch[0]+'.'+sd]['head']];e=J[b[ch[-1]+'.'+sd]['tail']];d=V(*x[:3]);R=between(R@(e-a),d)@R
                    if len(x)>3:R=about(d,x[3]*(.5 if len(ch)>1 else 1))@R
                elif len(x)>3:R=about(V(*x[:3]),x[3]*.5)@R
                G[n]=R;return
            if bn.startswith('finger') and 'finger.'+sd in P:
                cu,spread=P['finger.'+sd];fi=int(bn[6])-1;jt=int(bn[8])-1;c=cu[fi];c=c[jt] if hasattr(c,'__len__') else c
                fw=J[b['finger3-1.'+sd]['head']]-J[b['wrist.'+sd]['head']];ac=J[b['finger2-1.'+sd]['head']]-J[b['finger5-1.'+sd]['head']];fw/=np.linalg.norm(fw);ac/=np.linalg.norm(ac);g=1 if sd=='L' else -1;nr=np.cross(ac,fw)*g   # back of the hand
                if fi:
                    L=about(ac,-c*g)
                    if jt==0:L=about(nr,(fi-2)*-spread*g)@L
                else:L=about(fw*g+ac*.5,c) if jt==0 else about(np.cross(s.tail[BI[n]]-s.head[BI[n]],nr),-c)
            G[n]=R@L
        for n in BN:
            if n not in G:go(n)
        for sd in'LR':
            if 'palm.'+sd in P and not getattr(s,'_nopalm',False):
                # turn the hand to the wanted frame; the forearm takes up half the turning
                fd,pd=[V(*q)/np.linalg.norm(q) for q in P['palm.'+sd]];fw=J[b['finger3-1.'+sd]['head']]-J[b['wrist.'+sd]['head']];ac=J[b['finger2-1.'+sd]['head']]-J[b['finger5-1.'+sd]['head']];fw/=np.linalg.norm(fw);nr=-np.cross(ac,fw)*(1 if sd=='L' else -1);nr-=fw*(nr@fw);nr/=np.linalg.norm(nr);pd=pd-fd*(pd@fd);pd/=np.linalg.norm(pd);A=np.stack([fw,nr,np.cross(fw,nr)],1);Bm=np.stack([fd,pd,np.cross(fd,pd)],1);R=Bm@A.T;i=BI['wrist.'+sd];old=G['wrist.'+sd];ax=G['lowerarm01.'+sd]@(s.head[i]-s.head[BI['lowerarm01.'+sd]]);ax/=np.linalg.norm(ax);D_=R@old.T;from_=np.cross(ax,[.3,.9,.2]);from_/=np.linalg.norm(from_);to=D_@from_;to-=ax*(to@ax);tw=math.degrees(math.atan2(np.cross(from_,to)@ax,from_@to));G['lowerarm02.'+sd]=about(ax,tw*.6)@G['lowerarm02.'+sd];G['lowerarm01.'+sd]=about(ax,tw*.2)@G['lowerarm01.'+sd];M=R@old.T
                for n in BN:
                    if n.endswith('.'+sd) and n.startswith(('wrist','metacarpal','finger')):G[n]=M@G[n]
            if sd in getattr(s,'fixed',{}):
                old=G['foot.'+sd];M=s.fixed[sd]@old.T
                for n in BN:
                    if n.endswith('.'+sd) and n.startswith(('foot','toe')):G[n]=M@G[n]
        return np.array([G[n] for n in BN])
    def place(s,G,move=(0,0,0)):
        H=np.zeros((len(BN),3))
        for i in ORD:p=PAR[i];H[i]=s.head[i]+V(*move) if p<0 else H[p]+G[p]@(s.head[i]-s.head[p])
        return H
    def skin(s,x,W,G,H):
        x=np.asarray(x,float);S=s._sp(W);M=np.concatenate([G.reshape(-1,9),H-np.einsum('nij,nj->ni',G,s.head)],1);m=S@M;return np.einsum('nij,nj->ni',m[:,:9].reshape(-1,3,3),x)+m[:,9:]
    def _sp(s,W):
        from scipy.sparse import csr_matrix
        c=s.__dict__.setdefault('_c',{});k=id(W)
        if k not in c or c[k][0] is not W:c[k]=(W,csr_matrix(np.where(W>1e-5,W,0)))
        return c[k][1]
    def between(s,G,t):
        """bones part of the way from rest to G: each joint turns by the same share"""
        from scipy.spatial.transform import Rotation as Ro
        if s.__dict__.get('_bk') is not G:s._bk=G;s._rv=Ro.from_matrix(np.array([G[i] if PAR[i]<0 else G[PAR[i]].T@G[i] for i in range(len(BN))])).as_rotvec()
        L=Ro.from_rotvec(s._rv*t).as_matrix();O=[None]*len(BN)
        for i in ORD:O[i]=L[i] if PAR[i]<0 else O[PAR[i]]@L[i]
        return np.array(O)
    def set(s,P,shoes=None):
        """take up the pose. P['step']={'L':dict(z,x,yaw,pitch,toe),'R':...}: where each ankle stands, how the foot is turned and tipped; the legs are bent to reach.
        P['grip.L']=(wrist point, elbow pole[, fingers' direction, palm's direction]) does the same for an arm"""
        P=dict(P);s.P=P;s.shoes=shoes;sv,sw=(s.v[SOLE],WSOLE) if shoes is None else shoes
        if 'step' in P:
            base_=s.pose({k:v for k,v in P.items() if not k.startswith(('thigh','shin','foot'))});H=s.place(base_,P.get('move',(0,0,0)));st=P['step'];J=s.J;b=SK['bones'];T={};FR={};ln={}
            for sd in'LR':
                q=st[sd];i=BI['foot.'+sd];toe=q.get('toe',0);a0=s.head[i];rest=s.tail[i]-a0;ry=math.degrees(math.atan2(rest[0],rest[2]));R=rot(q.get('yaw',0)-ry*.0,q.get('pitch',0),q.get('roll',0));FR[sd]=R
                ti=[k for k,n in enumerate(BN) if n.startswith('toe') and n.endswith('.'+sd)];w=sw[:,i]+sw[:,[BI[n] for n in BN if n.startswith('lowerleg') and n.endswith('.'+sd)]].sum(1);wt=sw[:,ti].sum(1);k=(w+wt)>.5;th=s.head[ti[0]];y=(sv[k]-a0)@R.T;RT=R@rot(0,toe,0);yt=(sv[k]-th)@RT.T+(th-a0)@R.T;y=y*(1-wt[k,None])+yt*wt[k,None];T[sd]=V(q['x'],-y[:,1].min()+q.get('lift',0),q['z'])
                ln[sd]=(np.linalg.norm(s.head[BI['lowerleg01.'+sd]]-s.head[BI['upperleg01.'+sd]]),np.linalg.norm(a0-s.head[BI['lowerleg01.'+sd]]))
            best=1e9
            for sd in'LR':
                h_=H[BI['upperleg01.'+sd]];a,b_=ln[sd];r=(a+b_)*st[sd].get('reach',.995);d=T[sd]-h_;hz=math.hypot(d[0],d[2]);best=min(best,T[sd][1]+math.sqrt(max(r*r-hz*hz,.01))-h_[1])
            H=H+[0,best,0];P['move']=tuple(V(*P.get('move',(0,0,0)))+[0,best,0])
            for sd in'LR':
                h_=H[BI['upperleg01.'+sd]];a,b_=ln[sd];d=T[sd]-h_;L=min(np.linalg.norm(d),(a+b_)*.9995);u=d/np.linalg.norm(d);c=(a*a+L*L-b_*b_)/(2*a*L);pl=rot(st[sd].get('yaw',0)*.6+st[sd].get('knee',0))@V(0,0,1);pl=pl-u*(pl@u);pl/=np.linalg.norm(pl);kn=h_+u*a*c+pl*a*math.sqrt(max(0,1-c*c));P['thigh.'+sd]=tuple(kn-h_);P['shin.'+sd]=tuple(T[sd]-kn);P.setdefault('toe.'+sd,st[sd].get('toe',0))
            s.fixed=FR
        else:s.fixed={}
        s.G=s.pose(P)
        for it in range(3):
            g=[k for k in P if k.startswith('grip.')]
            if not g:break
            H=s.place(s.G,P.get('move',(0,0,0)))
            for k in g:
                sd=k[-1];q=P[k];h_=H[BI['upperarm01.'+sd]];a=np.linalg.norm(s.head[BI['lowerarm01.'+sd]]-s.head[BI['upperarm01.'+sd]]);b_=np.linalg.norm(s.head[BI['wrist.'+sd]]-s.head[BI['lowerarm01.'+sd]]);d=V(*q[0])-h_;L=min(np.linalg.norm(d),(a+b_)*.998);u=d/np.linalg.norm(d);c=(a*a+L*L-b_*b_)/(2*a*L);pl=V(*q[1]);pl=pl-u*(pl@u);pl/=np.linalg.norm(pl);el=h_+u*a*c+pl*a*math.sqrt(max(0,1-c*c));P['arm.'+sd]=tuple(el-h_);P['fore.'+sd]=tuple(h_+u*L-el)
                if len(q)>2:P['palm.'+sd]=(q[2],q[3])
            s.G=s.pose(P)
        s.H=s.place(s.G,P.get('move',(0,0,0)));s.x=s.skin(s.v,WM,s.G,s.H)
        y=s.skin(sv,sw,s.G,s.H)[:,1].min() if P.get('ground',True) else 0;s.P['move']=tuple(V(*P.get('move',(0,0,0)))-[0,y,0]);s.H=s.H-[0,y,0];s.x=s.x-[0,y,0];return s
    def at(s,t):
        G=s.between(s.G,t);H=s.place(G,np.array(s.P.get('move',(0,0,0)))*t);sv,sw=(s.v[SOLE],WSOLE) if s.shoes is None else s.shoes;y=s.skin(sv,sw,G,H)[:,1].min()*(1 if s.P.get('ground',True) else 0);return G,H-[0,y,0]
    def joint(s,n,end=0):i=BI[n];return s.H[i]+(s.G[i]@(s.tail[i]-s.head[i]) if end else 0)
    def on(s,bone,p):i=BI[bone];return (np.asarray(p,float)-s.head[i])@s.G[i].T+s.H[i]
def proxy(h,f):
    """a garment, shoe or wig fitted to the resting body: verts, polygons, skin weights, which body verts it hides"""
    m,a=pack('proxies/'+f+'.pack');r=a['refs'].reshape(-1,3).astype(int);w=a['weights'].reshape(-1,3).astype(float);o=a['offsets'].reshape(-1,3).astype(float)*.1;v=h.v;sc=[]
    for k,q in enumerate(m.get('scale') or [None]*3):sc.append(1. if q is None else abs(v[q[0],k]-v[q[1],k])*10/q[2])
    x=(v[r]*w[...,None]).sum(1)+o*np.array(sc);W=(WM[r]*w[...,None]).sum(1);W=np.clip(W,0,None);W/=W.sum(1,keepdims=True);n=a['faceSizes'].astype(int);e=np.cumsum(n);fv=a['faceVerts'].astype(int);P=[fv[q-k:q] for q,k in zip(e,n)];return x,P,W.astype(np.float32),a.get('deleteVerts',np.zeros(0)).astype(int)
# ---------------------------------------------------------------- meshes
def tris(P):return np.array([(p[0],p[i],p[i+1]) for p in P for i in range(1,len(p)-1)])
def normals(v,f):
    a=v[f[:,1]]-v[f[:,0]];b=v[f[:,2]]-v[f[:,0]];fn=(a[:,1]*b[:,2]-a[:,2]*b[:,1],a[:,2]*b[:,0]-a[:,0]*b[:,2],a[:,0]*b[:,1]-a[:,1]*b[:,0]);q=f.ravel();n=np.stack([np.bincount(q,np.repeat(c,3),len(v)) for c in fn],1)
    return n/(np.linalg.norm(n,axis=1,keepdims=True)+1e-12)
def split(v,P,*A):
    """Catmull-Clark once on any polygons; A: per-vertex arrays carried along"""
    n=len(v);f=np.concatenate([np.asarray(p) for p in P]);k=np.array([len(p) for p in P]);fi=np.repeat(np.arange(len(P)),k);e=np.cumsum(k);nx=np.arange(len(f))+1;nx[e-1]=e-k;ed=np.stack([f,f[nx]],1);u,inv=np.unique(np.sort(ed,1),axis=0,return_inverse=True);inv=inv.ravel();cnt=np.bincount(inv)
    def go(x,smooth):
        fc=np.zeros((len(P),x.shape[1]));np.add.at(fc,fi,x[f]);fc/=k[:,None];mid=(x[u[:,0]]+x[u[:,1]])/2
        if not smooth:return np.vstack([x,mid,fc])
        fs=np.zeros((len(u),x.shape[1]));np.add.at(fs,inv,fc[fi]);ep=np.where((cnt==2)[:,None],(mid*2+fs)/4,mid);val=np.bincount(f,minlength=n);Fv=np.zeros_like(x);np.add.at(Fv,f,fc[fi]);ev=np.bincount(u.ravel(),minlength=n);Ev=np.zeros_like(x);np.add.at(Ev,u.ravel(),np.repeat(mid,2,0));m=np.maximum(val,1)[:,None];nw=(Fv/m+2*Ev/np.maximum(ev,1)[:,None]+(m-3)*x)/m
        bd=np.zeros(n,bool);be=u[cnt!=2];bd[be.ravel()]=True;bs=np.zeros_like(x);bc=np.zeros(n);np.add.at(bs,be[:,0],x[be[:,1]]);np.add.at(bs,be[:,1],x[be[:,0]]);np.add.at(bc,be.ravel(),1);ok=bd&(bc==2);nw[bd]=x[bd];nw[ok]=.75*x[ok]+.125*bs[ok];nw[val==0]=x[val==0];return np.vstack([nw,ep,fc])
    pv=np.arange(len(f))-1;st=e-k;pv[st]=e-1;Q=np.stack([f,n+inv,n+len(u)+fi,n+inv[pv]],1);return (go(v,True),Q)+tuple(go(a,False) for a in A)
def comps(P,n):
    from scipy.sparse import coo_matrix
    from scipy.sparse.csgraph import connected_components
    a=np.concatenate([np.asarray(p) for p in P]);b=np.concatenate([np.roll(p,-1) for p in P]);return connected_components(coo_matrix((np.ones(len(a)),(a,b)),shape=(n,n)),directed=False)[1]
def remesh(v,f,L,it=6):
    import pymeshlab as ml
    m=ml.MeshSet();m.add_mesh(ml.Mesh(v,f));m.meshing_isotropic_explicit_remeshing(iterations=it,targetlen=ml.PureValue(L),featuredeg=180);q=m.current_mesh();return q.vertex_matrix().copy(),q.face_matrix().copy()
def carry(v,src,W,k=4):
    """skin weights for points v from weighted points src"""
    d,i=cKDTree(src).query(v,k=k);w=1/(d+1e-4)**2;w/=w.sum(1,keepdims=True);return (W[i]*w[...,None]).sum(1).astype(np.float32)
# ---------------------------------------------------------------- cloth
@njit(cache=True,fastmath=True)
def _step(x,p,im,E,L,al,wd,dt,ndiag):
    a=1/(dt*dt)
    for e in range(len(E)):
        i=E[e,0];j=E[e,1];wi=im[i];wj=im[j];s=wi+wj
        if s<=0:continue
        dx=p[i,0]-p[j,0];dy=p[i,1]-p[j,1];dz=p[i,2]-p[j,2];l=math.sqrt(dx*dx+dy*dy+dz*dz)+1e-12;C=l-L[e]
        if C<0 and wd[e]>0:al_=wd[e]          # cloth gives way to pushing much more readily than to pulling
        else:al_=al[e]
        k=C/(s+al_*a)/l;dx*=k;dy*=k;dz*=k;p[i,0]-=dx*wi;p[i,1]-=dy*wi;p[i,2]-=dz*wi;p[j,0]+=dx*wj;p[j,1]+=dy*wj;p[j,2]+=dz*wj
@njit(cache=True,fastmath=True,parallel=True)
def _push(p,x,C,N,cv,thk,im,mu,lim):
    for i in prange(len(p)):
        if im[i]<=0:continue
        for q in range(C.shape[1]):
            d=(p[i,0]-C[i,q,0])*N[i,q,0]+(p[i,1]-C[i,q,1])*N[i,q,1]+(p[i,2]-C[i,q,2])*N[i,q,2]-thk[i]
            if d<0 and d>-lim[q] and (p[i,0]-C[i,q,0])**2+(p[i,1]-C[i,q,1])**2+(p[i,2]-C[i,q,2])**2<(lim[q]+.03)**2:      # a contact reaches only as far as the thing touched
                for k in range(3):p[i,k]-=N[i,q,k]*d
                # friction: the cloth goes along with what it lies on
                vx=p[i,0]-x[i,0]-cv[i,q,0];vy=p[i,1]-x[i,1]-cv[i,q,1];vz=p[i,2]-x[i,2]-cv[i,q,2];vn=vx*N[i,q,0]+vy*N[i,q,1]+vz*N[i,q,2];tx=vx-vn*N[i,q,0];ty=vy-vn*N[i,q,1];tz=vz-vn*N[i,q,2];t=math.sqrt(tx*tx+ty*ty+tz*tz)+1e-12;m=min(1.,-mu*d/t);p[i,0]-=tx*m;p[i,1]-=ty*m;p[i,2]-=tz*m
@njit(cache=True,fastmath=True)
def _self(p,im,A,r):
    for e in range(len(A)):
        i=A[e,0];j=A[e,1];s=im[i]+im[j]
        if s<=0:continue
        dx=p[i,0]-p[j,0];dy=p[i,1]-p[j,1];dz=p[i,2]-p[j,2];l=math.sqrt(dx*dx+dy*dy+dz*dz)+1e-9
        if l<r:k=.5*(r-l)/l/s;p[i,0]+=dx*k*im[i];p[i,1]+=dy*k*im[i];p[i,2]+=dz*k*im[i];p[j,0]-=dx*k*im[j];p[j,1]-=dy*k*im[j];p[j,2]-=dz*k*im[j]
class Cloth:
    """v,f: garment on the resting body; W skin weights; goal 0..1 how firmly each vertex keeps its skinned place; ease: growth of the cut, one number or one a vertex"""
    def __init__(s,v,f,W,goal,ease=1.,bend=2e-5,soft=2e-7,thk=.004,stretch=1e-9):
        s.v=np.asarray(v,float);s.f=np.asarray(f);s.W=W;s.goal=np.broadcast_to(np.asarray(goal,float),(len(v),)).copy();e=np.concatenate([s.f[:,[0,1]],s.f[:,[1,2]],s.f[:,[2,0]]]);op=np.concatenate([s.f[:,2],s.f[:,0],s.f[:,1]]);se=np.sort(e,1);o=np.lexsort((se[:,1],se[:,0]));se=se[o];op=op[o];same=(se[1:]==se[:-1]).all(1);i=np.flatnonzero(same);u=np.unique(se,axis=0);B=np.stack([op[i],op[i+1]],1);B=B[B[:,0]!=B[:,1]];ez=np.broadcast_to(np.asarray(ease,float),(len(v),));E=np.vstack([u,B]);rng=np.random.default_rng(1)
        L=np.linalg.norm(s.v[E[:,0]]-s.v[E[:,1]],axis=1)*(ez[E[:,0]]+ez[E[:,1]])/2;bd=np.broadcast_to(np.asarray(bend,float),(len(v),));al=np.concatenate([np.full(len(u),stretch),(bd[B[:,0]]+bd[B[:,1]])/2]);wd=np.concatenate([np.full(len(u),soft),np.zeros(len(B))]);q=rng.permutation(len(E));s.E=E[q].astype(np.int64);s.L=L[q];s.al=al[q];s.wd=wd[q];s.thk=np.broadcast_to(np.asarray(thk,float),(len(v),)).copy();s.nb=u
    def fall(s,h,coll,T=1.3,settle=1.4,sub=10,fps=60,wind=(0,0,0),g=9.81,mu=.5,selfr=0.,verbose=False,damp=.6,tag=None,lead=.28):
        """coll: list of functions t->(points,normals); returns the track at every frame, so that it can be a collider for what is worn over it"""
        N=int((T+settle)*fps);dt=1/fps/sub;x=s.v.copy();vel=np.zeros_like(x);tr=[];G,H=h.at(0);x=h.skin(s.v,s.W,G,H);last=None;k_=s.goal>.999;im=np.where(k_,0.,1.);gk=1-(1-np.clip(s.goal,0,.999))**(1/sub);acc=V(*wind)-[0,g,0]
        ease=lambda t:t*t*(3-2*t);Y0=x.copy();thk=s.thk.copy()
        for c in coll[:1]:P,M,_=c(0);i=near(P,c.tag,x,tag);thk=np.minimum(thk,np.maximum(((x-P[i])*M[i]).sum(1)-.0015,.0008));c.prev=None    # layers of one garment keep their order
        lim=np.array([c.lim for c in coll])
        free=gk.copy();g1=np.maximum(np.clip(s.goal,0,.999),lead)
        for n in range(N):
            r_=np.clip((1.02-n/(T*fps))/.3,0,1);gk=np.maximum(free,1-(1-g1*r_)**(1/sub))       # while the figure moves into its pose the cloth is led along, then let go
            t0=ease(min(1,(n)/(T*fps)));t1=ease(min(1,(n+1)/(T*fps)));G,H=h.at(t1);Y1=h.skin(s.v,s.W,G,H);C=[];Nn=[];Cv=[]
            for c in coll:
                P,M,key=c(t1);P0=c.prev if c.prev is not None and len(c.prev)==len(P) else P;i=near(P,c.tag,x,tag);C.append(P[i]);Nn.append(M[i]);Cv.append((P[i]-P0[i])/sub);c.prev=P
            C=np.stack(C,1);Nn=np.stack(Nn,1);Cv=np.stack(Cv,1);A=np.zeros((0,2),np.int64)
            if selfr:
                A=cKDTree(x).query_pairs(selfr*1.5,output_type='ndarray').astype(np.int64);d0=np.linalg.norm(s.v[A[:,0]]-s.v[A[:,1]],axis=1);A=A[d0>selfr*2.2]
            end=n/(N);dm=math.exp(-dt*(damp+ (16*max(0,(n-(T+settle*.5)*fps)/(settle*.5*fps))**2)))
            for q in range(sub):
                vel+=acc*dt;vel*=dm;p=x+vel*dt;u=(q+1)/sub;Y=Y0*(1-u)+Y1*u;p[k_]=Y[k_]
                m=(gk>0)&~k_;p[m]+=(Y[m]-p[m])*gk[m,None]
                _step(x,p,im,s.E,s.L,s.al,s.wd,dt,0)
                if len(A):_self(p,im,A,selfr)
                _push(p,x,C-Cv*(1-u)*sub*0+Cv*(u-1)*sub,Nn,Cv,thk,im,mu,lim)
                vel=(p-x)/dt;sp=np.linalg.norm(vel,axis=1,keepdims=True);vel*=np.minimum(1,6/np.maximum(sp,1e-9));x=p
            Y0=Y1;tr.append(x.astype(np.float32).copy())
            if verbose and n%30==0:print(n,np.abs(vel).mean().round(3),flush=True)
        s.x=x;s.track=tr;return s
SEES={0:(0,1,2,3,4),1:(0,1),2:(0,2),3:(0,3,5),4:(0,4,6)}
def tags(W,legs=True,body=False):
    """0 trunk, 1 and 2 left and right leg, 3 and 4 left and right arm: a sleeve is not pushed about by the leg it swings past"""
    o=np.zeros(len(W),int);q=lambda K,sd:W[:,[i for i,n in enumerate(BN) if n.startswith(K) and n.endswith(sd)]].sum(1)
    if legs:
        for k,sd in((1,'.L'),(2,'.R')):o[q(('upperleg','lowerleg','foot','toe'),sd)>.6]=k
    for k,sd in((3,'.L'),(4,'.R')):o[q(('upperarm','lowerarm','wrist','finger','metacarpal'),sd)>.6]=k
    if body:
        for k,sd in((5,'.L'),(6,'.R')):o[q(('upperarm02','lowerarm','wrist','finger','metacarpal'),sd)>.5]=k      # forearm and hand: the skirts of a coat pay them no heed
    return o
def near(P,tp,x,tx):
    """nearest collider point that each cloth point may touch"""
    if tp is None or tx is None:return cKDTree(P).query(x)[1]
    o=np.zeros(len(x),int)
    for k in np.unique(tx):
        m=tx==k;s=np.flatnonzero(np.isin(tp,SEES[k]))
        o[m]=s[cKDTree(P[s]).query(x[m])[1]] if len(s) else cKDTree(P).query(x[m])[1]
    return o
class Coll:
    """a collider: the skinned body, or cloth already fallen"""
    def __init__(s,fn,tag=None,lim=.035):s.lim=lim;s.fn=fn;s.prev=None;s.tag=tag
    def __call__(s,t):return s.fn(t)
def bodycoll(h,keep=None,sub=1,grow=0.):
    P=GR['body'];v,Q,W=split(h.v,P,WM);u,i=np.unique(Q,return_inverse=True);v=v[u];W=W[u];Q=i.reshape(Q.shape);f=tris(Q)
    if keep is not None:k=keep(v)
    else:k=np.ones(len(v),bool)
    c={}
    def fn(t):
        t=round(float(t),5)
        if t not in c:
            if len(c)>400:c.clear()
            G,H=h.at(t);x=h.skin(v,W,G,H);n=normals(x,f);c[t]=(x[k]+n[k]*grow,n[k],t)
        return c[t]
    return Coll(fn,tags(W,body=True)[k],.12)
def clothcoll(c,T=1.3,fps=60,grow=0.):
    i=[0]
    def fn(t):
        x=c.track[min(i[0],len(c.track)-1)].astype(float);i[0]+=1;return x+0,normals(x,c.f),t
    return Coll(fn,getattr(c,'tag',None))
