"""Thinning a mesh by quadric edge collapse over the whole figure at once: each point has its own worth, open edges hold their line, nothing flips over."""
import numpy as np,heapq
from numba import njit
@njit(cache=True,fastmath=True)
def _quad(Q,x,y,z):return Q[0]*x*x+2*Q[1]*x*y+2*Q[2]*x*z+2*Q[3]*x+Q[4]*y*y+2*Q[5]*y*z+2*Q[6]*y+Q[7]*z*z+2*Q[8]*z+Q[9]
@njit(cache=True,fastmath=True)
def _best(Q,a,b,o):
    """cheapest point: the solved one, or one of the ends or the middle"""
    A,B,C,E,F,I=Q[0],Q[1],Q[2],Q[4],Q[5],Q[7];d=A*(E*I-F*F)-B*(B*I-F*C)+C*(B*F-E*C);L=(a[0]-b[0])**2+(a[1]-b[1])**2+(a[2]-b[2])**2;tr=(A+E+I)/3
    if d>1e-4*tr*tr*tr and d>0:
        p,q,r=-Q[3],-Q[6],-Q[8];x=(p*(E*I-F*F)-B*(q*I-F*r)+C*(q*F-E*r))/d;y=(A*(q*I-r*F)-p*(B*I-F*C)+C*(B*r-q*C))/d;z=(A*(E*r-q*F)-B*(B*r-q*C)+p*(B*F-E*C))/d;mx,my,mz=(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2
        if (x-mx)**2+(y-my)**2+(z-mz)**2<1.0*L:o[0]=x;o[1]=y;o[2]=z;return max(0.,_quad(Q,x,y,z))
    best=1e99
    for t in(0.,.5,1.):
        x=a[0]*(1-t)+b[0]*t;y=a[1]*(1-t)+b[1]*t;z=a[2]*(1-t)+b[2]*t;c=_quad(Q,x,y,z)
        if c<best:best=c;o[0]=x;o[1]=y;o[2]=z
    return max(0.,best)
@njit(cache=True)
def _thin(v,f,imp,n,edgew,reg,ED,OB,nob,sliver):
    nv=len(v);nf=len(f);Q=np.zeros((nv,10));alive=np.ones(nf,np.bool_);ver=np.zeros(nv,np.int64);o=np.zeros(3);VF=[[0 for _ in range(0)] for _ in range(nv)]
    for t in range(nf):
        a,b,c=f[t];e=v[b]-v[a];g=v[c]-v[a];x=e[1]*g[2]-e[2]*g[1];y=e[2]*g[0]-e[0]*g[2];z=e[0]*g[1]-e[1]*g[0];l=(x*x+y*y+z*z)**.5
        for k in(a,b,c):VF[k].append(t)
        if l<1e-16:continue
        x/=l;y/=l;z/=l;d=-(x*v[a,0]+y*v[a,1]+z*v[a,2]);w=l/6
        q=np.array([x*x,x*y,x*z,x*d,y*y,y*z,y*d,z*z,z*d,d*d])*w
        for k in(a,b,c):Q[k]+=q
    bd=np.zeros(nv,np.bool_)
    H=[(0.,0,0,0,0)];H.pop()
    # open edges
    for r in range(len(OB)):
        a,b,c=OB[r]
        if r<nob:bd[a]=True;bd[b]=True
        e=v[b]-v[a];g=v[c]-v[a];L=(e*e).sum()
        if L<1e-16:continue
        g=g-e*((g*e).sum()/L);l=(g*g).sum()**.5
        if l<1e-9:continue
        g=g/l;d=-(g*v[a]).sum();x=g[0];y=g[1];z=g[2];q=np.array([x*x,x*y,x*z,x*d,y*y,y*z,y*d,z*z,z*d,d*d])*L*edgew;Q[a]+=q;Q[b]+=q
    for r in range(len(ED)):
        a=ED[r,0];b=ED[r,1]
        S=Q[a]+Q[b];c=_best(S,v[a],v[b],o)*(imp[a]+imp[b])/2+reg*((v[a]-v[b])**2).sum()*(imp[a]+imp[b]);H.append((c,a,b,0,0))
    heapq.heapify(H);m=nf
    while m>n and len(H):
        c,a,b,sa,sb=heapq.heappop(H)
        if ver[a]!=sa or ver[b]!=sb or ver[a]<0 or ver[b]<0:continue
        # neighbours in common
        Na=set([a]);Nb=set([b]);sh=0
        for t in VF[a]:
            if alive[t]:
                h=False
                for k in range(3):
                    Na.add(f[t,k])
                    if f[t,k]==b:h=True
                if h:sh+=1
        for t in VF[b]:
            if alive[t]:
                for k in range(3):Nb.add(f[t,k])
        com=0
        for k in Na:
            if k in Nb and k!=a and k!=b:com+=1
        if sh==0 or com>sh or (bd[a] and bd[b] and sh==2):continue
        S=Q[a]+Q[b];_best(S,v[a],v[b],o)
        if bd[a]!=bd[b]:
            k=a if bd[a] else b;o[:]=v[k]
        ok=True
        for s_,r in((a,b),(b,a)):
            for t in VF[s_]:
                if not alive[t]:continue
                i,j,k=f[t]
                if i==r or j==r or k==r:continue
                P=np.empty((3,3))
                for q in range(3):
                    if f[t,q]==s_:P[q]=o
                    else:P[q]=v[f[t,q]]
                e=v[j]-v[i];g=v[k]-v[i];h=g-e;m0=max((e*e).sum(),(g*g).sum(),(h*h).sum())+1e-18;n0=np.array([e[1]*g[2]-e[2]*g[1],e[2]*g[0]-e[0]*g[2],e[0]*g[1]-e[1]*g[0]]);e=P[1]-P[0];g=P[2]-P[0];n1=np.array([e[1]*g[2]-e[2]*g[1],e[2]*g[0]-e[0]*g[2],e[0]*g[1]-e[1]*g[0]]);l0=(n0*n0).sum()**.5;l1=(n1*n1).sum()**.5;h=P[2]-P[1];mx=max((e*e).sum(),(g*g).sum(),(h*h).sum())
                if (l0>.02*m0 and (n0*n1).sum()<.25*l0*l1) or (l1<sliver*mx and l1*m0<=l0*mx*1.0001):ok=False;break      # a needle may stay a needle so long as it is no worse
            if not ok:break
        if not ok:continue
        v[a]=o;Q[a]=S;imp[a]=max(imp[a],imp[b]);bd[a]=bd[a] or bd[b];ver[b]=-1;ver[a]+=1
        for t in VF[b]:
            if not alive[t]:continue
            h=False
            for k in range(3):
                if f[t,k]==a:h=True
            if h:alive[t]=False;m-=1
            else:
                for k in range(3):
                    if f[t,k]==b:f[t,k]=a
                VF[a].append(t)
        VF[a]=[t for t in VF[a] if alive[t]]
        N=set([a]);N.discard(a)
        for t in VF[a]:
            for k in range(3):
                if f[t,k]!=a:N.add(f[t,k])
        for k in N:
            S=Q[a]+Q[k];c=_best(S,v[a],v[k],o)*(imp[a]+imp[k])/2+reg*((v[a]-v[k])**2).sum()*(imp[a]+imp[k]);heapq.heappush(H,(c,a,k,ver[a],ver[k]))
    return alive
def thin(v,f,n,imp=None,edgew=.5,reg=1e-9,lab=None,sliver=.04):
    """returns points, triangles, which old point each comes from, which old triangle each was. lab: a number on each triangle whose border lines are to be kept"""
    v=np.array(v,float);f=np.array(f,np.int64);imp=np.ones(len(v)) if imp is None else np.array(imp,float);e=np.concatenate([f[:,[0,1]],f[:,[1,2]],f[:,[2,0]]]);op=np.concatenate([f[:,2],f[:,0],f[:,1]]);u,ix,iv,c=np.unique(np.sort(e,1),axis=0,return_index=True,return_inverse=True,return_counts=True);OB=np.column_stack([e[ix],op[ix]])[c==1];nob=len(OB)
    if lab is not None:
        l=np.tile(lab,3);iv=iv.ravel();mn=np.full(len(u),1<<30);mx=np.full(len(u),-1);np.minimum.at(mn,iv,l);np.maximum.at(mx,iv,l);OB=np.vstack([OB,np.column_stack([e[ix],op[ix]])[(mn!=mx)&(c==2)]])
    k=_thin(v,f,imp,int(n),edgew,reg,u,OB,nob,sliver);f=f[k];u,i=np.unique(f,return_inverse=True);return v[u],i.reshape(-1,3),u,np.flatnonzero(k)
