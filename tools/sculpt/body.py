"""An anatomically sound human to dress and carve: MakeHuman's CC0 base mesh and shape targets, posed by its CC0 skeleton.
Files (base.obj, default.mhskel, default_weights.mhw, *.target) are looked for in $MH."""
import os,json,math,numpy as np
from numba import njit
from clay import rot
MH=os.environ.get('MH','/tmp/claude-0/s/761879774514/scratchpad/mh');V=lambda *a:np.array(a,float)
_c={}
def base():
    if 'b' not in _c:
        v=[];f=[];g=''
        for l in open(MH+'/base.obj'):
            if l[:2]=='v ':v.append([float(x) for x in l.split()[1:4]])
            elif l[:2]=='g ':g=l.split()[1]
            elif l[:2]=='f ' and g=='body':f.append([int(x.split('/')[0])-1 for x in l.split()[1:5]])
        s=json.load(open(MH+'/default.mhskel'));w=json.load(open(MH+'/default_weights.mhw'))['weights'];_c['b']=(np.array(v),np.array(f),s,w)
    return _c['b']
def _joint(g):
    if 'groups' not in _c:
        q={};k=''
        for l in open(MH+'/base.obj'):
            if l[:2]=='g ':k=l.split()[1]
            elif l[:2]=='f ' and k.startswith('joint'):q.setdefault(k,set()).update(int(x.split('/')[0])-1 for x in l.split()[1:5])
        _c['groups']={k:sorted(x) for k,x in q.items()}
    return _c['groups'][g]
def target(n):
    if n not in _c:
        a=np.array([l.split()[:4] for l in open(f'{MH}/t/{n}.target') if l.strip() and l[0]!='#'],float).reshape(-1,4);_c[n]=(a[:,0].astype(int),a[:,1:4])
    return _c[n]
def shaped(sex='male',age='young',muscle='averagemuscle',more={}):
    v=base()[0].copy();T={f'caucasian-{sex}-{age}':1.,f'universal-{sex}-{age}-{muscle}-averageweight':1.}
    if age!='baby':T[f'{sex}-{age}-{muscle}-averageweight-idealproportions']=.6
    T.update(more)
    for n,w in T.items():
        names=[n] if os.path.exists(f'{MH}/t/{n}.target') else [f'l-{n}',f'r-{n}']
        for m in names:i,d=target(m);v[i]+=d*w
    return v*.1     # decimetres to metres
def between(a,b):
    a=a/np.linalg.norm(a);b=b/np.linalg.norm(b);c=np.cross(a,b);s=np.linalg.norm(c);d=a@b
    if s<1e-9:return np.eye(3)
    k=c/s;K=np.array([[0,-k[2],k[1]],[k[2],0,-k[0]],[-k[1],k[0],0]]);return np.eye(3)+s*K+(1-d)*K@K
def about(ax,deg):
    k=np.asarray(ax,float);k=k/np.linalg.norm(k);K=np.array([[0,-k[2],k[1]],[k[2],0,-k[0]],[-k[1],k[0],0]]);a=math.radians(deg);return np.eye(3)+math.sin(a)*K+(1-math.cos(a))*K@K
def pose(v,P,only=None):
    """P: bone (or 'arm.L','fore.L','hand.L','thigh.L','shin.L','foot.L','spine','neck','head') -> direction (3 numbers, optional 4th twist in degrees),
    or ('r',yaw,pitch,roll) for spine, neck, head; 'curl.L': degrees each finger joint bends. Everything is given in the figure's own axes."""
    B,F,s,W=base();b=s['bones'];J={k:v[i].mean(0) for k,i in s['joints'].items()};G={};H={}
    al={'arm':['upperarm01','upperarm02'],'fore':['lowerarm01','lowerarm02'],'hand':['wrist'],'thigh':['upperleg01','upperleg02'],'shin':['lowerleg01','lowerleg02'],'foot':['foot']};D={}
    for k,x in P.items():
        a,_,sd=k.partition('.')
        if a in('root','spine','neck','head','move','curl'):continue
        for i,q in enumerate(al.get(a,[a])):D[q+('.'+sd if sd else '')]=(x,i,al.get(a,[a]))
    sp=['spine05','spine04','spine03','spine02','spine01'];nk=['neck01','neck02','neck03']
    def go(n):
        x=b[n];p=x['parent'];h=J[x['head']];t=J[x['tail']]
        if p and p not in G:go(p)
        R=G[p] if p else np.eye(3);pos=H[p]+R@(h-J[b[p]['head']]) if p else h+V(*P.get('move',(0,0,0)));L=np.eye(3);bn=n.partition('.')[0]
        if n=='root' and 'root' in P:L=rot(*P['root'])
        if bn in sp and 'spine' in P:L=rot(*(np.array(P['spine'])/5))
        if bn in nk and 'neck' in P:L=rot(*(np.array(P['neck'])/3))
        if n=='head' and 'head' in P:L=rot(*P['head'])
        if n in D:
            x_,i,ch=D[n];sd='.'+n.partition('.')[2]
            if i==0:
                a=J[b[ch[0]+sd]['head']];e=J[b[ch[-1]+sd]['tail']];rootR=R0(n,D,b,P,G);d=V(*x_[:3]);M=between(rootR@(e-a),d);R=M@rootR;L=np.eye(3)
                if len(x_)>3:R=about(d,x_[3]*(.5 if len(ch)>1 else 1))@R
            elif len(x_)>3:R=about(V(*x_[:3]),x_[3]*.5)@R
        if bn.startswith('finger') and 'curl'+n[-2:] in P:
            cu=P['curl'+n[-2:]];cu=cu if hasattr(cu,'__len__') else [cu*.45]+[cu]*4;fi=int(bn[6])-1;wr='wrist'+n[-2:]
            fw=J[b['finger3-1'+n[-2:]]['head']]-J[b[wr]['head']];ac=J[b['finger2-1'+n[-2:]]['head']]-J[b['finger5-1'+n[-2:]]['head']]
            # bending axis: across the palm; the thumb folds in towards the palm
            ax=ac if fi else np.cross(np.cross(ac,fw)*(1 if n[-1]=='L' else -1),fw)*-1+ac*.55*0;L=about(ax,cu[fi]*(-1 if n[-1]=='L' else 1)) if fi else about(fw*(1 if n[-1]=='L' else -1)+ac*(.6 if n[-1]=='L' else .6),cu[0])
        R=R@L if n not in D else R;G[n]=R;H[n]=pos
    def R0(n,D,b,P,G):return G[b[n]['parent']]
    for n in b:
        if n not in G:go(n)
    if only is not None:
        q={n:H[n] for n in b};q.update({n+'^':H[n]+G[n]@(J[b[n]['tail']]-J[b[n]['head']]) for n in b});q.update({k:G[n]@(p-J[b[n]['head']])+H[n] for k,(n,p) in only.items()});return q
    out=np.zeros_like(v);ws=np.zeros(len(v))
    for n,l in W.items():
        if n not in G:continue
        a=np.array(l);i=a[:,0].astype(int);w=a[:,1];out[i]+=w[:,None]*((v[i]-J[b[n]['head']])@G[n].T+H[n]);ws[i]+=w
    k=ws>1e-6;out[k]/=ws[k,None];out[~k]=v[~k];pj={n:H[n] for n in b};pj.update({n+'^':H[n]+G[n]@(J[b[n]['tail']]-J[b[n]['head']]) for n in b})
    lab=np.zeros(len(v),int);best=np.zeros(len(v));PART={'head':1,'neck':2,'jaw':1,'spine':3,'breast':3,'clavicle':3,'shoulder':3,'root':4,'pelvis':4,'upperarm':5,'lowerarm':6,'wrist':7,'metacarpal':7,'finger':7,'upperleg':8,'lowerleg':9,'foot':10,'toe':10}
    for n,l in W.items():
        pt=next((q for k_,q in PART.items() if n.startswith(k_)),1);a=np.array(l);i=a[:,0].astype(int);m=a[:,1]>best[i];lab[i[m]]=pt;best[i[m]]=a[m,1]
    hd=b['head']['head'];mo=v[[int(x) for x in _joint('joint-mouth')]].mean(0);pj['mouth']=G['head']@(mo-J[hd])+H['head']
    for sd in'LR':ey=v[_joint('joint-%s-eye'%sd.lower())].mean(0);pj['eye.'+sd]=G['head']@(ey-J[hd])+H['head']
    return out,pj,G,lab
def refine(v,f,lab):
    """one Catmull-Clark step on quads"""
    nv=len(v);fc=v[f].mean(1);e=np.stack([f,np.roll(f,-1,1)],2).reshape(-1,2);es=np.sort(e,1);u,inv=np.unique(es,axis=0,return_inverse=True);inv=inv.ravel();fi=np.repeat(np.arange(len(f)),4)
    cnt=np.bincount(inv);mid=(v[u[:,0]]+v[u[:,1]])/2;fs=np.zeros((len(u),3));np.add.at(fs,inv,fc[fi]);ep=np.where((cnt==2)[:,None],(mid*2+fs)/4,mid)
    val=np.zeros(nv);np.add.at(val,f.ravel(),1);Fv=np.zeros((nv,3));np.add.at(Fv,f.ravel(),np.repeat(fc,4,0));ev=np.zeros(nv);Ev=np.zeros((nv,3));np.add.at(ev,u.ravel(),1);np.add.at(Ev,u.ravel(),np.repeat(mid,2,0))
    bd=np.zeros(nv,bool);bd[u[cnt!=2].ravel()]=True;n=np.maximum(val,1)[:,None];nw=(Fv/n+2*Ev/np.maximum(ev,1)[:,None]+(n-3)*v)/n;nw[bd|(val==0)]=v[bd|(val==0)]
    E=nv+inv.reshape(-1,4);C=nv+len(u)+np.arange(len(f));q=np.stack([np.stack([f[:,i],E[:,i],C,E[:,i-1]],1) for i in range(4)],1).reshape(-1,4);return np.vstack([nw,ep,fc]),q,np.concatenate([lab,lab[u[:,0]],lab[f[:,0]]])
@njit(cache=True,fastmath=True)
def _near(D,S,T,P,N,L,lo,c,band):
    nx,ny,nz=D.shape;r=band*c
    for t in range(len(T)):
        a,b,d=P[T[t,0]],P[T[t,1]],P[T[t,2]];ab=b-a;ac=d-a
        i0=[max(0,int((min(a[k],b[k],d[k])-r-lo[k])/c)) for k in range(3)];i1=[min(D.shape[k]-1,int((max(a[k],b[k],d[k])+r-lo[k])/c)+1) for k in range(3)]
        d00=(ab*ab).sum();d01=(ab*ac).sum();d11=(ac*ac).sum();den=d00*d11-d01*d01
        if den<1e-20:continue
        for i in range(i0[0],i1[0]+1):
            for j in range(i0[1],i1[1]+1):
                for k in range(i0[2],i1[2]+1):
                    px=lo[0]+i*c-a[0];py=lo[1]+j*c-a[1];pz=lo[2]+k*c-a[2];d20=px*ab[0]+py*ab[1]+pz*ab[2];d21=px*ac[0]+py*ac[1]+pz*ac[2];v=(d11*d20-d01*d21)/den;w=(d00*d21-d01*d20)/den
                    if v<0 or w<0 or v+w>1:      # nearest point on the three edges
                        be=1e9;bv=bw=0.
                        for q in range(3):
                            if q==0:h=min(1.,max(0.,d20/d00));vv=h;ww=0.
                            elif q==1:h=min(1.,max(0.,d21/d11));vv=0.;ww=h
                            else:l=d00-2*d01+d11;h=min(1.,max(0.,(d00-d01-d20+d21)/l));vv=1-h;ww=h
                            ex=px-ab[0]*vv-ac[0]*ww;ey=py-ab[1]*vv-ac[1]*ww;ez=pz-ab[2]*vv-ac[2]*ww;e=ex*ex+ey*ey+ez*ez
                            if e<be:be=e;bv=vv;bw=ww
                        v=bv;w=bw
                    ex=px-ab[0]*v-ac[0]*w;ey=py-ab[1]*v-ac[1]*w;ez=pz-ab[2]*v-ac[2]*w;e=math.sqrt(ex*ex+ey*ey+ez*ez)
                    if e<D[i,j,k]:
                        D[i,j,k]=e;u=1-v-w;n0=N[T[t,0]]*u+N[T[t,1]]*v+N[T[t,2]]*w;S[i,j,k]=1 if ex*n0[0]+ey*n0[1]+ez*n0[2]>=0 else -1;L[i,j,k]=T[t,3]
def field(c,v,f,lab,band=4):
    """signed distance of a closed quad or triangle mesh on the grid of clay c, and which part each cell is nearest to"""
    from scipy.ndimage import label,distance_transform_edt
    T=np.vstack([f[:,[0,1,2]],f[:,[0,2,3]]]) if f.shape[1]==4 else f;n=np.zeros_like(v);fn=np.cross(v[T[:,1]]-v[T[:,0]],v[T[:,2]]-v[T[:,0]])
    for i in range(3):np.add.at(n,T[:,i],fn)
    n/=np.linalg.norm(n,axis=1,keepdims=True)+1e-12;D=np.full(c.F.shape,1e3,np.float32);S=np.ones(c.F.shape,np.int8);L=np.zeros(c.F.shape,np.int8);_near(D,S,np.column_stack([T,lab[T[:,0]]]).astype(np.int64),v.astype(np.float64),n.astype(np.float64),L,c.lo.astype(np.float64),float(c.c),float(band))
    far=D>1e2;out=(S>0)|far;l,k=label(out&~((D<.35*c.c)));o=l==l[0,0,0];ins=~o&~((S>0)&~far&(D<.36*c.c));e=distance_transform_edt(far,return_indices=True);D=np.where(far,e[0]*c.c+D[tuple(e[1])],D);L=L[tuple(e[1])];return np.where(ins,-D,D).astype(np.float32),L
def person(c,P,scale=1.,at=(0,0,0),turn=0,sub=1,k=0,**sh):
    """put a posed person into clay c; returns joints, bone rotations, own field and part labels"""
    v=shaped(**sh);foot=v[base()[1]].reshape(-1,3)[:,1].min();v=(v-[0,foot,0])*scale;v,j,G,lab=pose(v,P);R=rot(turn);v=v@R.T+V(*at);j={a:R@b+V(*at) for a,b in j.items()};f=base()[1];u,i=np.unique(f,return_inverse=True);v=v[u];lab=lab[u];f=i.reshape(-1,4)
    for _ in range(sub):v,f,lab=refine(v,f,lab)
    F,L=field(c,v,f,lab);keep=(c.F,c.off.copy(),c.R.copy());c.F=F;c.frame()
    for g in'LR':
        if 'eye.'+g in j:e=j['eye.'+g];c.ell(e,(.0122*scale,)*3,.0004)
    m=j['mouth'];hr=R@G['head'];c.frame(m,hr);c.ell((0,0,-.013*scale),(.024*scale,.013*scale,.013*scale),.002);F=c.F;c.F,o_,r_=keep;c.frame(o_,r_);c.F=np.minimum(c.F,F) if not k else c.F;return j,{a:R@b for a,b in G.items()},F,L

