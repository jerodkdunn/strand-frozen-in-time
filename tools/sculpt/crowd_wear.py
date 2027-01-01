"""The wardrobe: trousers, jackets, coats, puffers, hoodies, skirts, scarves and headscarves, each cut on the resting body and let fall on the posed one."""
from crowd_dress import *
def sc(h):return h.h/1.75
def nz(h):return h.J[SK['bones']['neck01']['head']]
def chest(h,x,lo=1.20,wide=.27,front=True,flo=.98,fw=.15):
    """how firmly the yoke of a jacket sits: shoulders, collar and lapels hold, sleeves and skirts are free"""
    s=sc(h);y=x[:,1];ax=np.abs(x[:,0]);c=np.clip((y-lo*s)/(.10*s),0,1)*np.clip((wide*s-ax)/(.05*s),0,1)
    if front:c=np.maximum(c,np.clip((fw*s-ax)/(.05*s),0,1)*np.clip((y-flo*s)/(.12*s),0,1)*(x[:,2]>nz(h)[2]))
    return np.where(c>.6,1,np.clip(c,.02*(y>1.0*s),.97))
def polysplit(x,P,W,n=1,*A):
    for _ in range(n):x,P,W=split(x,P,W)
    return x,P,W
def trousers(w,kind='suit',g=LEGS,ease=1.03,wide=0.,turn=0.,imp=.8,tight=0.,**o):
    """wide: metres added round the leg at the hem; turn: how much is cut off or rolled at the hem"""
    h=w.h;s=sc(h);x,f,W=outfit(h,*{'suit':('outfit_male_elegantsuit01',1,1),'jeans':('outfit_male_casualsuit05',1,1),'slacks':('outfit_toigo_suit_with_jacket_and_bowtie',1,1)}[kind])
    if wide or tight:
        for sd in'LR':
            a=along(h,sd,'upperleg01','foot');t=a(x);k=(x[:,0]>0)==(sd=='L');p=h.J[SK['bones']['upperleg01.'+sd]['head']];q=h.J[SK['bones']['foot.'+sd]['head']];c=p+(q-p)*t[:,None];d=x-c;r=np.hypot(d[:,0],d[:,2])+1e-6;u=np.clip((t-.12)/.88,0,1.1);m=(wide*u-tight*u)*(k&(t>.1));x=x+np.stack([d[:,0]/r*m,0*m,d[:,2]/r*m],1)
    if tight:
        b=bodycoll(h);b=(h.v[np.unique(GR['body'])],);n_=normals(h.v,tris(GR['body']))[np.unique(GR['body'])]
        for _ in range(2):d,i=cKDTree(b[0]).query(x);z=((x-b[0][i])*n_[i]).sum(1);x=x+n_[i]*np.clip(.0065-z,0,.05)[:,None]
    if turn:x,f,W=clip(x,f,x[:,1]-turn,W)
    top=x[:,1].max();c=w.fall(x,f,W,np.where(x[:,1]>top-.05*s,1,.03),ease=max(ease,1.025) if tight else ease,thk=.004,stretch=4e-7 if tight else 1e-9,feet=True,**{'wind':(0,0,-1.),**o});w.todo.append(lambda:w.cloth(c,g,imp=imp));return c
def slim(w,g=LEGS,loose=(.008,.010,.020),waist=1.02,hem=.085,ease=1.035,imp=.8,wind=(0,0,-.6),**o):
    """narrow trousers cut from the body itself; loose: at the seat, the thigh and the calf"""
    h=w.h;s=sc(h);T=tailor(h);a,b,c=loose;F=T.body({3:a,4:a,8:b,9:c,10:c},.05,.012);v,f,W=T.mesh(F,.016*s,(lambda v:np.minimum(waist*s-v[:,1],v[:,1]-hem*s),));f=outward(h,v,f);top=v[:,1].max()
    G=np.where(v[:,1]>top-.05*s,1,.04);c=w.fall(v,f,W,G,ease=1+(ease-1)*(1-G),thk=.004,feet=True,wind=wind,**o);w.todo.append(lambda:w.cloth(c,g,imp=imp));return c
def suitcoat(w,long=0.,flare=.05,grow=0.,ease=.025,tie=ACC,shirt=SHIRT,button=DARK,g=OUTER,wind=(0,0,-2.),close=.0,flo=.98,hem=None,under=True,**o):
    """a tailored jacket over shirt and tie; long: metres added below the hem (an overcoat), grow: thickness added all over"""
    h=w.h;s=sc(h);x,P,W,il=isles(h,'outfit_male_elegantsuit01');inner_q=np.isin(il,(4,8));pw=np.array([[q]*(len(p)-2) for p,q in zip(P,il)],dtype=object);f=tris(P);pi=np.concatenate([[q]*(len(p)-2) for p,q in zip(P,il)]).astype(int);inner=(pi==4)|(pi==8);im=np.zeros(len(x),bool);im[f[inner]]=True;x0=x.copy()
    if grow:n=normals(x,f);x=x+n*(np.where(im,0,grow)*np.clip((x[:,1]-.3)/.1,0,1))[:,None]
    for q in range(2,int(pi.max())+1):      # small round pieces are buttons
        u=np.unique(f[pi==q])
        if len(u) and q not in(4,8) and np.ptp(x[u],axis=0).max()<.03*s:pi[pi==q]=100
    if long:x,f,W,pi,x0=lengthen(h,x,f,W,pi,x0,long,flare);inner=(pi==4)|(pi==8);im=np.r_[im,np.zeros(len(x)-len(im),bool)]
    G=chest(h,x,flo=flo);G[im]=1;c=w.fall(x,f,W,G,ease=1+ease*(1-G),thk=.006+grow,wind=wind,**o)
    def put():
        fg=np.where(inner,99,np.where(pi==100,button,g));w.cloth(c,g,fg,skip=(99,),imps={button:2})
        if not under:return
        n=normals(c.x,c.f);half=lambda y:np.interp(y,[1.2*s,1.33*s,1.345*s,1.41*s],[.045*s,.034*s,.020*s,.017*s]);fi=c.f[inner];cf=pi[inner]==4;u,i=np.unique(fi[cf],return_inverse=True);i=i.reshape(-1,3)
        if tie is None:w.add(c.x[u],i,shirt,n=n[u],imp=2)
        else:val=half(x0[u,1])-np.abs(x0[u,0]);a=clip(c.x[u],i,val,n[u]);w.add(a[0],a[1],tie,n=a[2],imp=3);a=clip(c.x[u],i,-val,n[u]);w.add(a[0],a[1],shirt,n=a[2],imp=2)
        u,i=np.unique(fi[~cf],return_inverse=True);w.add(c.x[u],i.reshape(-1,3),shirt,n=n[u],imp=2)
    w.todo.append(put);return c
def lengthen(h,x,f,W,pi,x0,long,flare,rows=None,band=.05):
    """draw the lower edge of a garment down into skirts; openings at the front and vents behind are kept"""
    s=sc(h);e=np.concatenate([f[:,[0,1]],f[:,[1,2]],f[:,[2,0]]]);t=np.tile(np.arange(len(f)),3);se=np.sort(e,1);u,iv,c=np.unique(se,axis=0,return_inverse=True,return_counts=True);b=c[iv.ravel()]==1;e=e[b];t=t[b];trunk=~np.isin(pi[t],(4,8,10,11))&(np.abs(x[e]).max(1)[:,0]<.30*s);e=e[trunk];t=t[trunk];y=x[:,1];lo=y[e].min();k=(y[e].max(1)<lo+band)&(np.abs(y[e[:,0]]-y[e[:,1]])<.7*np.linalg.norm(x[e[:,0]]-x[e[:,1]],axis=1));e=e[k];rows=rows or int(round(long/.022));u,i=np.unique(e,return_inverse=True);i=i.reshape(-1,2);c=V(0,0,x[u][:,2].mean());d=x[u]-c;d[:,1]=0;d/=np.linalg.norm(d,axis=1,keepdims=True);V_=[x];Wn=[W];X0=[x0];F=[f];PI=[pi];prev=u;n=len(x)
    for r in range(1,rows+1):
        q=r/rows;p=x[u]+d*flare*q;p[:,1]=x[u][:,1]*(1-q)+(lo-long)*q if r==rows else x[u][:,1]-(x[u][:,1]-(lo-long))*q;V_.append(p);Wn.append(W[u]);X0.append(p);cur=n+np.arange(len(u));n+=len(u);a,b_=e[:,0],e[:,1];a0,b0=prev[i[:,0]],prev[i[:,1]];a1,b1=cur[i[:,0]],cur[i[:,1]];F+=[np.stack([b0,a0,a1],1),np.stack([b0,a1,b1],1)];PI+=[pi[t[k]],pi[t[k]]];prev=cur
    return np.vstack(V_),np.vstack(F),np.vstack(Wn).astype(np.float32),np.concatenate(PI).astype(int),np.vstack(X0)
def garment(w,name,comp,g,div=1,lo=1.2,wide=.27,front=False,grow=0.,ease=.03,thk=.005,imp=1.,hold=None,long=0.,**o):
    """any one piece of a ready-made outfit"""
    h=w.h;x,f,W=outfit(h,name,comp,div)
    if grow:x=x+normals(x,f)*grow
    G=chest(h,x,lo,wide,front) if hold is None else hold(x);c=w.fall(x,f,W,G,ease=1+ease*(1-G),thk=thk,**o);w.todo.append(lambda:w.cloth(c,g,imp=imp));return c
# ---------------------------------------------------------------- cut from the body itself
_T={}
def tailor(h,cell=.009):
    k=id(h)
    if k not in _T:_T[k]=Tailor(h,cell)
    return _T[k]
def armt(h,x):
    """for each point how far along the arm it is, from shoulder (0) to wrist (1), and whether it is on the arm"""
    T=tailor(h);b=h.v[np.unique(GR['body'])];lb=labels(WM[np.unique(GR['body'])]);d,i=cKDTree(b).query(x,k=3);on=(np.isin(lb[i],(5,6,7)).sum(1)>=2);t=np.zeros(len(x))
    for sd in'LR':a,c=[h.J[SK['bones'][q+'.'+sd]['head']] for q in('upperarm01','wrist')];k=(x[:,0]>0)==(sd=='L');t[k]=((x-a)@(c-a)/((c-a)@(c-a)))[k]
    return t,on
def outward(h,v,f):
    b=h.v[np.unique(GR['body'])];d,i=cKDTree(b).query(v[f].mean(1));c=(np.cross(v[f[:,1]]-v[f[:,0]],v[f[:,2]]-v[f[:,0]])*(v[f].mean(1)-b[i])).sum();return f if c>0 else f[:,::-1]
def stripe(v,f,u,w,*A):
    """split a mesh into the band |u|<w and the rest, with true edges"""
    l=clip(v,f,-w-u,u,*A);r=clip(v,f,u-w,u,*A);m=clip(v,f,u+w,u,*A);m=clip(m[0],m[1],w-m[2],*m[2:]);return m[:2]+m[3:],union(l[:2]+l[3:],r[:2]+r[3:])
def topshape(h,sleeve=1.06,hem=.86,neck=1.47,chestl=.03,arm=.022,waist=None,up=.014,cell=.009,edge=.017,open_=None,tuck=0.,legs=.03,soft=.014):
    """a top with sleeves: looseness at chest and arm, cut at the cuffs, the hem and the neck; a closed tube on which fronts can be drawn"""
    s=sc(h);T=tailor(h,cell);F=T.body({2:up*.6,3:chestl,4:chestl,5:arm,6:arm,7:arm,8:legs},.03,soft)
    y=T.I[...,1]
    def cuts(v):
        t,onarm=armt(h,v);a=np.where(onarm,(sleeve-t)*.5,1.);return np.minimum(a,np.minimum(np.where(onarm,1.,(v[:,1]-hem*s)*4),np.where(np.abs(v[:,0])<.14*s,(neck*s+np.clip(-(v[:,2]-nz(h)[2]),-.05,.05)*.35-v[:,1])*4,1.)))
    v,f,W=T.mesh(F,edge*s,(cuts,));return v,outward(h,v,f),W
def rib(x,val,amp,n):return amp*np.abs(np.sin(val*n*math.pi))
# ---------------------------------------------------------------- hard things
def sweep(P,r,n=8,closed=False,flat=1.,cap=True,up=(0,1,0),rw=None):
    """a rod or strap along a line of points; flat<1 makes a band"""
    P=np.asarray(P,float);m=len(P);T=np.roll(P,-1,0)-np.roll(P,1,0) if closed else np.gradient(P,axis=0);T/=np.linalg.norm(T,axis=1,keepdims=True)+1e-9;u=np.tile(np.array(up,float),(m,1)) if np.ndim(up)==1 else np.array(up,float);A=np.cross(u,T);bad=np.linalg.norm(A,axis=1)<.05;A[bad]=np.cross([1,0,.01],T[bad]);A/=np.linalg.norm(A,axis=1,keepdims=True);B=np.cross(T,A);r=np.broadcast_to(r,(m,));a=np.arange(n)*2*math.pi/n+math.pi/n;v=(P[:,None]+A[:,None]*(np.cos(a)[None,:,None]*r[:,None,None])+B[:,None]*(np.sin(a)[None,:,None]*r[:,None,None]*flat)).reshape(-1,3);f=[]
    for i in range(m if closed else m-1):
        for j in range(n):a0=i*n+j;a1=i*n+(j+1)%n;b0=((i+1)%m)*n+j;b1=((i+1)%m)*n+(j+1)%n;f+=[(a0,a1,b1),(a0,b1,b0)]
    if cap and not closed:
        v=np.vstack([v,P[:1],P[-1:]]);k=m*n
        for j in range(n):f+=[(k,(j+1)%n,j),(k+1,(m-1)*n+j,(m-1)*n+(j+1)%n)]
    return v,np.array(f)
def rbox(c,size,R=np.eye(3),r=.02,n=3,pw=None,fn=None):
    """a box with rounded edges"""
    h_=np.array(size,float)/2;g=np.unique(np.r_[-1,-1+.0001,1-.0001,1,np.linspace(-1,1,5)]);k=n;L=[]
    def axis(h):a=np.linspace(0,1,k+1);e=h-r+r*np.sin(a*math.pi/4)/math.sin(math.pi/4);m=np.linspace(-(h-r),h-r,5);return np.r_[-e[:0:-1],m,e[1:]]
    ax=[axis(q) for q in h_];V_=[];F=[];o=0
    for d in range(3):
        for sg in(-1,1):
            i,j=[q for q in range(3) if q!=d];A,B=np.meshgrid(ax[i],ax[j],indexing='ij');p=np.zeros(A.shape+(3,));p[...,i]=A;p[...,j]=B;p[...,d]=sg*h_[d];q=np.clip(p,-(h_-r),h_-r);e=p-q;e/=np.linalg.norm(e,axis=-1,keepdims=True)+1e-12;p=q+e*r;a,b=A.shape;ix=np.arange(a*b).reshape(a,b)+o;f=np.concatenate([np.stack([ix[:-1,:-1],ix[1:,:-1],ix[1:,1:]],-1).reshape(-1,3),np.stack([ix[:-1,:-1],ix[1:,1:],ix[:-1,1:]],-1).reshape(-1,3)]);flip=(sg<0)^(d==1);F.append(f[:,::-1] if flip else f);V_.append(p.reshape(-1,3));o+=a*b
    v=np.vstack(V_);f=np.vstack(F)
    if fn is not None:v=fn(v)
    u,iv=np.unique(np.round(v,6),axis=0,return_inverse=True);f=iv.ravel()[f];f=f[(f[:,0]!=f[:,1])&(f[:,1]!=f[:,2])&(f[:,0]!=f[:,2])];return u@np.asarray(R).T+np.array(c,float),f
def lathe(prof,n=24,c=(0,0,0),R=np.eye(3)):
    """profile of (radius, height) turned about the upright"""
    p=np.array(prof,float);a=np.arange(n)*2*math.pi/n;v=np.stack([p[:,:1]*np.cos(a),np.repeat(p[:,1:],n,1),p[:,:1]*np.sin(a)],-1).reshape(-1,3);f=[]
    for i in range(len(p)-1):
        for j in range(n):a0=i*n+j;a1=i*n+(j+1)%n;f+=[(a0,a0+n,a1+n),(a0,a1+n,a1)]
    f=np.array(f);return v@np.asarray(R).T+np.array(c,float),f
def curve(P,n=24):
    from scipy.interpolate import CubicSpline
    P=np.array(P,float);t=np.r_[0,np.cumsum(np.linalg.norm(np.diff(P,axis=0),axis=1))];return CubicSpline(t,P)(np.linspace(0,t[-1],n))
def onto(w,P,layers=None,gap=.006,smooth=2):
    """lay a line of points on the clothes"""
    L=layers or w.layers[-1:];x=np.vstack([c.x for c in L]);n=np.vstack([normals(c.x,c.f) for c in L]);t=cKDTree(x);P=np.array(P,float)
    for _ in range(4):
        d,i=t.query(P,k=6);q=x[i].mean(1);m=n[i].mean(1);m/=np.linalg.norm(m,axis=1,keepdims=True)+1e-9;h=((P-q)*m).sum(1);P=P+m*(gap-h)[:,None]
        for _ in range(smooth):P[1:-1]=.5*P[1:-1]+.25*(P[2:]+P[:-2])
    for _ in range(3):        # never beneath the cloth
        d,i=t.query(P,k=3);z=((P[:,None]-x[i])*n[i]).sum(2).min(1);P=P+m*np.clip(gap-z,0,.03)[:,None]
    return P,m
def strap(w,P,width=.045,thick=.006,g=BAG,layers=None,n=30,lay=True,**k):
    P=curve(P,n)
    if lay:P,m=onto(w,P,layers,thick*.6)
    else:m=k.pop('up')
    v,f=sweep(P,width/2*1.15,6,flat=thick/width*1.6,up=m);w.add(v,f,g,solid=True,**k);return P
# ---------------------------------------------------------------- soft things
def scarf(w,g=ACC,width=.15,ends=(.42,.36),seed=2,r=.088,tie=True,fat=.030,drop=.05):
    """a woollen scarf: two untidy turns round the neck, its ends hanging down the front"""
    h=w.h;s=sc(h);c=nz(h)+V(0,.030,.012)*s;rng=np.random.default_rng(seed);a=np.linspace(0,2*math.pi,72,endpoint=False);body_=h.v[np.unique(GR['body'])];bw=WM[np.unique(GR['body'])]
    for k,(dy,dr,tl,ft) in enumerate(((-.012,.004,.05,1.),(.026,-.006,.03,.85))):
        th=a+.3*k;rx=(r*.92+dr)*s*(1+.03*np.sin(3*th+k));rz=(r*1.02+dr)*s*(1+.04*np.sin(2*th+1));P=c+np.stack([np.sin(th)*rx,(dy-drop*.5*(1+np.cos(th))*(.9-.2*k)+.010*np.cos(th*2+k))*s,np.cos(th)*rz],1);n=20;m=len(P);T=np.roll(P,-1,0)-np.roll(P,1,0);T/=np.linalg.norm(T,axis=1,keepdims=True);O=P-c;O[:,1]=0;O/=np.linalg.norm(O,axis=1,keepdims=True);U=np.cross(T,O);U/=np.linalg.norm(U,axis=1,keepdims=True);U*=np.sign(U[:,1:2]);b=np.arange(n)*2*math.pi/n;tw=th[:,None]*1.0+b[None];fold=1+.16*np.sin(5*b[None]+2.1*np.sin(th)[:,None]+k)+.09*np.sin(8*b[None]-3*th[:,None]*1.+2*k);R_=fat*s*ft*fold;v=(P[:,None]+O[:,None]*(np.cos(b)[None,:,None]*R_[...,None]*.72)+U[:,None]*(np.sin(b)[None,:,None]*R_[...,None]*1.25)).reshape(-1,3);f=[]
        for i in range(m):
            for j in range(n):a0=i*n+j;a1=i*n+(j+1)%n;b0=((i+1)%m)*n+j;b1=((i+1)%m)*n+(j+1)%n;f+=[(a0,a1,b1),(a0,b1,b0)]
        f=np.array(f);nn=normals(v,f)
        if (nn*(v-np.repeat(P,n,0))).sum()<0:f=f[:,::-1]
        v2,Q=v,f;w.add(w.put(v,carry(v,body_,bw,12)),f,g,imp=1.5,solid=True)
    for k,L in enumerate(ends):
        nu,nv=13,int(L/.022);u=np.linspace(-.5,.5,nu);t=np.linspace(0,1,nv);X=c+V((.034 if k else -.030)*s,-.045*s,(.105+.016*k)*s);uu,tt=np.meshgrid(u,t);ww=width*(.45+.55*np.clip(tt*3,0,1));v=np.stack([X[0]+uu*ww*.8+(.03 if k else -.02)*tt,X[1]-tt*L,X[2]+.012*np.cos(uu*9+k)*(1-.3*tt)+tt*.05],-1).reshape(-1,3);f=[]
        for i in range(nv-1):
            for j in range(nu-1):a0=i*nu+j;f+=[(a0,a0+nu,a0+nu+1),(a0,a0+nu+1,a0+1)]
        f=np.array(f);W=carry(v,body_,bw,12);G=np.where(np.repeat(t,nu)<.06,1,0.);cl=w.fall(v,f,W,G,ease=1.02,thk=.006,bend=2e-6,wind=(0,0,-1.5));cl.track=cl.track;w.layers.pop();w.todo.append(lambda cl=cl:thicken(w,cl,g,.0045))
def thicken(w,c,g,t,**k):
    """a single sheet given two faces and an edge"""
    from collections import Counter
    n=normals(c.x,c.f);m=len(c.x);e=np.concatenate([c.f[:,[0,1]],c.f[:,[1,2]],c.f[:,[2,0]]]);se=np.sort(e,1);u,iv,cn=np.unique(se,axis=0,return_inverse=True,return_counts=True);b=e[cn[iv.ravel()]==1];f=np.vstack([c.f,c.f[:,::-1]+m,np.stack([b[:,1],b[:,0],b[:,0]+m],1),np.stack([b[:,1],b[:,0]+m,b[:,1]+m],1)]);w.add(np.vstack([c.x+n*t/2,c.x-n*t/2]),f,g,solid=True,**k)
def top(w,g=OUTER,quilt=0.,step=.075,zipper=None,ease=.06,hold=.97,ribs=None,imp=1.,wind=(0,0,-1.5),after=None,thk=.006,yoke=1.28,kw={},post=None,**o):
    """a top cut from the body; quilt: depth of padding between stitched lines"""
    h=w.h;s=sc(h);v,f,W=topshape(h,**o);t,onarm=armt(h,v);G=chest(h,v,yoke,.24,False);G=np.minimum(G,hold);hem=v[:,1].min();cuff=onarm&(t>t[onarm].max()-.03);G=np.where(cuff|(v[:,1]<hem+.02*s)&~onarm,.55 if ribs else .25,G);nk=(np.hypot(v[:,0],v[:,2]-nz(h)[2])<.12*s)&(v[:,1]>nz(h)[1]-.02*s);G[nk]=.99;G[nk&(v[:,1]>nz(h)[1]+.012*s)]=1
    if zipper:G=np.maximum(G,np.clip((.055*s-np.abs(v[:,0]))/(.035*s),0,1)*(v[:,2]>nz(h)[2])*np.clip((v[:,1]-hem)/(.05*s),.6,1))
    E=np.ones(len(v))+ease*(1-np.clip(G,0,1))
    if post:G,E=post(v,G,E)
    c=w.fall(v,f,W,G,ease=E,thk=thk,wind=wind,**kw);c.rest=v;c.armt=t;c.onarm=onarm;n=normals(c.x,c.f)
    if quilt:
        L=np.where(onarm,t*(np.linalg.norm(h.J[SK['bones']['wrist.L']['head']]-h.J[SK['bones']['upperarm01.L']['head']])),v[:,1]);q=np.abs(np.sin(L/(step*s)*math.pi))**.55;rng=np.random.default_rng(5);A=np.array([np.sin(v@rng.normal(size=3)*38+rng.uniform(0,6)) for _ in range(5)]).mean(0);c.x=c.x+n*(quilt*(q*(1+.18*A)-.35))[:,None]
    def put():
        nn=normals(c.x,c.f)
        w.add(c.x,c.f,g,n=nn,imp=imp)
        if zipper is None:return
        # the zip: a light ribbon laid down the middle of the front
        fr=np.flatnonzero((v[:,2]>nz(h)[2])&(np.abs(v[:,0])<.07*s)&~onarm);Y=np.linspace(v[fr,1].min()+.004,v[fr][np.abs(v[fr,0])<.01*s,1].max()-.003,26);d,i=cKDTree(v[fr,:2]).query(np.column_stack([0*Y,Y]),k=5);k=1/(d+1e-3)**2;k/=k.sum(1,keepdims=True);P=(c.x[fr[i]]*k[...,None]).sum(1);N=(nn[fr[i]]*k[...,None]).sum(1);N/=np.linalg.norm(N,axis=1,keepdims=True);T=np.gradient(P,axis=0);S_=np.cross(T,N);S_/=np.linalg.norm(S_,axis=1,keepdims=True)
        for _ in range(3):d,i=cKDTree(c.x).query(P,k=4);P=P+N*np.clip(.0022-((P[:,None]-c.x[i])*nn[i]).sum(2).min(1),-.002,.01)[:,None]
        m=len(P);X=np.vstack([P-S_*zipper*s,P+S_*zipper*s]);a=np.arange(m-1);F=np.vstack([np.column_stack([a,a+m,a+m+1]),np.column_stack([a,a+m+1,a+1])]);F=F if (normals(X,F)*np.vstack([N,N])).sum()>0 else F[:,::-1];w.add(X,F,DARK,n=np.vstack([N,N]),imp=1.2)
    w.todo.append(put);return c
def around(h,y,pad=.0,keep=lambda v:np.abs(v[:,0])<.25):
    """half width, half depth, middle of the body at a height"""
    b=h.v[np.unique(GR['body'])];b=b[(np.abs(b[:,1]-y)<.018)&keep(b)&(np.abs(b[:,0])<.24*sc(h))];return np.ptp(b[:,0])/2+pad,np.ptp(b[:,2])/2+pad,(b[:,2].max()+b[:,2].min())/2
def skirt(w,top=1.06,hem=.55,flare=.10,pad=.008,pleat=0,g=LEGS,n=110,ease=1.01,bend=2e-6,wind=(0,0,-2.),imp=1.,**o):
    """a skirt from the waist to the hem"""
    h=w.h;s=sc(h);H=np.linspace(top,hem,int((top-hem)/.017)+1)*s;R=[];mx=None
    for y in H:
        r=np.array(around(h,max(y,.80*s),pad));r=r if mx is None else np.array([max(r[0],mx[0]),max(r[1],mx[1]),r[2]*.3+mx[2]*.7]);mx=r;R.append(r)
    R=np.array(R);q=np.clip((.90*s-H)/(.35*s),0,2)[:,None]*flare;a=np.linspace(0,2*math.pi,n,endpoint=False);pw=2.25;ca,sa=np.sin(a),np.cos(a);k=(np.abs(ca)**pw+np.abs(sa)**pw)**(-1/pw);rr=1+(.06*np.sin(a*pleat)*np.clip((H[0]-H)/(.2*s),0,1)[:,None] if pleat else 0);v=np.stack([ca*k*(R[:,:1]+q)*rr,np.repeat(H[:,None],n,1),sa*k*(R[:,1:2]+q)*rr+R[:,2:]],-1).reshape(-1,3);m=len(H);f=[]
    for i in range(m-1):
        for j in range(n):a0=i*n+j;a1=i*n+(j+1)%n;f+=[(a0,a0+n,a1+n),(a0,a1+n,a1)]
    f=np.array(f);b=np.unique(GR['body']);b=b[np.abs(h.v[b,0])<.25*s];W=carry(v,h.v[b],WM[b],10);c=w.fall(v,f,W,np.where(v[:,1]>(top-.03)*s,1,0.),ease=ease,thk=.006,bend=bend,wind=wind,feet=False,**o);w.todo.append(lambda:w.cloth(c,g,imp=imp));return c
def tights(w,g=SOCK,top=.95,imp=1.5):
    h=w.h;x,Q,W=pick(h.v,GR['body'],(h.v[:,1]<top*sc(h))&(np.abs(h.v[:,0])<.25*sc(h)),WM);x,Q,W=split(x,Q,W);f=tris(Q);x=x+normals(x,f)*.0015;w.add(w.put(x,W),f,g,imp=imp,solid=True)
def hood(w,g=OUTER,size=1.,seed=3,r=.085):
    """a hood lying down behind the neck"""
    h=w.h;s=sc(h);c=nz(h)+V(0,-.005,.006)*s;a=np.radians(np.linspace(-158,158,70));sec=np.array([(0,-.03),(.004,.01),(.014,.042),(.032,.060),(.056,.058),(.078,.036),(.088,.0),(.086,-.045),(.070,-.088),(.044,-.112),(.014,-.110),(-.004,-.085)]);sec=curve(np.column_stack([sec,np.zeros(len(sec))]),26)[:,:2];bk=(1-np.cos(a))/2*0+np.cos(a/2*.98)**.9;V_=[]
    for t,k in zip(a,np.cos(a/2)**1.1):
        o=V(-math.sin(t),0,-math.cos(t));R0=(r+.006*math.sin(3*t))*s;q=(.30+.70*k)*size*s;wr=1+.10*np.sin(np.arange(26)*.9+t*5)+.07*math.sin(t*9);V_.append(c+o*(R0+sec[:,:1]*q*wr[:,None])+V(0,1,0)*((sec[:,1:]*q*(1 if 1 else 0)).clip(-.13*s*k-.02,None))+V(0,-.045*s,0)*(1-k)**1.5)
    v=np.array(V_).reshape(-1,3);n=26;f=[]
    for i in range(len(a)-1):
        for j in range(n-1):a0=i*n+j;f+=[(a0,a0+1,a0+n+1),(a0,a0+n+1,a0+n)]
    f=np.array(f);nn=normals(v,f);o=v-c;
    if (nn*o).sum()<0:f=f[:,::-1]
    b=np.unique(GR['body']);b=b[np.abs(h.v[b,0])<.16*s];W=carry(v,h.v[b],WM[b],16);x=w.put(v,W)
    if w.layers:            # rest it on the back of the top
        y=w.layers[-1];N=normals(y.x,y.f);t=cKDTree(y.x);
        for _ in range(3):d,i=t.query(x);z=((x-y.x[i])*N[i]).sum(1);k=(z<.006)&(d<.06);x[k]+=(N[i]*(.006-z)[:,None])[k]
        x=relax(x,f,2)
    w.add(x,f,g,imp=1.3)
def hijab(w,g=ACC,seed=1,low=1.30,pad=.011):
    """a headscarf: close about the face, crossed beneath the chin, its folds falling over the shoulders"""
    h=w.h;s=sc(h);T=tailor(h,.008);M=facemap(h);F=T.body({1:pad,2:.045,3:.020,4:.02,5:.02,6:.01},.03,.016);y=T.I[...,1];nk=nz(h);r=np.interp(y,[nk[1]-.10*s,nk[1]-.03*s,nk[1]+.03*s,M['mouth'][1]-.01*s],[.17*s,.115*s,.082*s,.072*s]);q=np.hypot(T.I[...,0]/1.05,T.I[...,2]-nk[2]-.008*s)-r;q=np.maximum(q,np.maximum(y-M['mouth'][1]+.005*s,nk[1]-.10*s-y));F=smin(F,q,.05);F=gaussian_filter(F,1.);fc=V(0,(M['eye'][1]+M['mouth'][1])/2+.012*s,0)
    def cut(v):
        e=np.sqrt((v[:,0]/(.063*s))**2+((v[:,1]-fc[1])/(.086*s))**2)-1;e=np.where(v[:,2]>M['ear'][2]+.012*s,e*.06,1);rr=np.abs(v[:,0])/(.20*s);return np.minimum(e,v[:,1]-(low+.02*np.cos(v[:,0]*20)+.10*np.clip(rr-.55,0,1)+.06*(v[:,2]<nk[2]))*s)
    v,f,W=T.mesh(F,.011*s,(cut,));f=outward(h,v,f);hd=np.clip((v[:,1]-nk[1]-.01*s)/(.05*s),0,1);a=np.degrees(np.arctan2(v[:,0],v[:,2]-nk[2]));c=w.fall(v,f,W,np.clip(hd*.995,0,.995),ease=1+.10*(1-hd),thk=.007,bend=1e-6,wind=(0,0,-1.));n=normals(c.x,c.f);th=np.radians(a);yy=(v[:,1]-M['mouth'][1])/s;low_=np.clip(-yy/.06+.3,0,1);fo=np.sin(th*2.+yy*95+1.2*np.sin(th*3))*.6+np.sin(th*3.1-yy*140+1.)*.4;up=np.sin((np.hypot(v[:,0],v[:,1]-fc[1])/s)*260+1.5*np.sin(3*th))*np.clip((.13-np.abs(np.hypot(v[:,0],v[:,1]-fc[1])/s-.10))/.06,0,1);fr=np.clip((v[:,2]-M['ear'][2]+.02*s)/(.05*s),0,1);d=.0055*fo*low_*np.clip((v[:,1]-(low-.02)*s)/(.05*s),.3,1)+.0016*up*fr*(1-low_);c.x=c.x+n*d[:,None];c.x=relax(c.x,c.f,1)
    # the edge lies against the face
    b=np.unique(GR['body']);b=b[h.v[b,1]>nk[1]];sk=w.put(h.v[b],WM[b]);sn=normals(w.put(h.v,WM),tris(GR['body']))[b];e0=np.sqrt((v[:,0]/(.063*s))**2+((v[:,1]-fc[1])/(.086*s))**2)-1;k=np.clip(1-e0/.30,0,1)*(v[:,2]>M['ear'][2]);d_,i=cKDTree(sk).query(c.x,k=4);z=np.median(((c.x[:,None]-sk[i])*sn[i]).sum(2),1);N_=sn[i[:,0]];c.x=c.x-N_*(np.clip(z-.0035,0,.03)*k)[:,None]
    w.todo.append(lambda:w.cloth(c,g,imp=2));return c
def beard(w,length=.008,seed=3,full=1.):
    """a close beard and moustache, thick at the chin and thinning up the cheeks"""
    h=w.h;M=facemap(h);s=M['s'];mo=M['mouth'];x,Q,W,ex=pick(h.v,GR['body'],(h.v[:,1]>mo[1]-.12*s)&(h.v[:,1]<mo[1]+.07*s)&(np.abs(h.v[:,0])<.1),WM,np.zeros((len(h.v),1)))
    for _ in range(3):x,Q,W=split(x,Q,W)
    f=tris(Q);n=normals(x,f);q=(x-mo)/s;ax=np.abs(q[:,0]);ss=lambda a,b,t:(lambda u:u*u*(3-2*u))(np.clip((t-a)/(b-a),0,1));ear=(M['ear'][2]-mo[2])/s
    line=np.interp(ax,[0,.020,.028,.042,.054,.064,.074],[.0135,.0125,.002,-.010,-.004,.016,.055]);line=np.where(q[:,2]>.004,np.minimum(line,.011),line);k=ss(0,.012,line-q[:,1])*ss(-.072,-.052,q[:,1])*ss(ear+.010,ear+.026,q[:,2]);lip=np.sqrt((q[:,0]/.027)**2+((q[:,1]+.001)/.0095)**2);k=k*ss(.95,1.25,lip);k*=1-.6*ss(.012,.004,np.abs(ax-.0))*ss(-.02,-.012,q[:,1])*ss(-.006,-.010,q[:,1])*0
    rng=np.random.default_rng(seed);A=rng.normal(size=(5,3))*110;L=sum(np.sin(x@a+i) for i,a in enumerate(A))/5;T=length*s*k*(.65+.5*ss(-.01,-.05,q[:,1]))*(1+.25*L)-.0008*(k<.05);y=x+n*T[:,None];y=relax(y,f,1);m=k>.02;a=sub(y,f,m,W);w.add(w.put(a[0],a[2]),a[1],HAIR,imp=6,solid=True)
from crowd_parts import sub as sub_
def longhair(w,name,imp=3.,below=None,**k):
    """below: under a hat, only what hangs out beneath its edge (metres above the eye)"""
    q=wig(w.h,name,**k)
    if below is not None:M=facemap(w.h);q=clip(q[0],q[1],M['eye'][1]+(below+.016)*M['s']-q[0][:,1]+.10*np.clip(q[0][:,2]-M['ear'][2],0,.02),*q[2:])
    l=comps_f(q[1],len(q[0]));n=np.bincount(l[q[1][:,0]],minlength=l.max()+1);q=sub_(q[0],q[1],n[l]>.12*n.max(),q[2])      # no stray wisps
    w.hair(q,imp)

def under(w,g=SHIRT,neck=1.44,loose=.010,hem=.95,sleeve=.35,imp=1.,**k):
    """a close-fitting jersey under an open coat, only as much as shows"""
    h=w.h;v,f,W=topshape(h,sleeve=sleeve,hem=hem,neck=neck,chestl=loose,arm=loose,up=loose*.5,legs=loose);x=w.put(v,W)
    
    def put():
        y=x
        for c in w.layers:y=w.tuck(y,c,.004,.04)
        w.add(y,f,g,imp=imp,**k)
    w.todo.append(put)
# ---------------------------------------------------------------- hats, spectacles, things carried
def headcap(w,kind='flat',g=ACC,seed=2):
    """a flat cap or a cycling helmet, built up from the skull"""
    h=w.h;M=facemap(h);s=M['s'];eye=M['eye'][1];x,Q,W=pick(h.v,GR['body'],(h.v[:,1]>eye-.05*s)&(np.abs(h.v[:,0])<.13),WM)
    for _ in range(2):x,Q,W=split(x,Q,W)
    f=tris(Q);c=V(0,eye+.02*s,(M['front']+M['back'])/2);d=x-c;az=np.degrees(np.arctan2(np.abs(d[:,0]),d[:,2]));ln=np.interp(az,[0,40,90,140,180],[.058,.054,.030,.004,-.004] if kind=='flat' else [.050,.050,.036,.018,.006] if kind=='helmet' else [.052,.048,.022,-.006,-.018])*s+eye;e=x[:,1]-ln;dn=d/np.linalg.norm(d,axis=1,keepdims=True);rd=.096*s
    # a smooth dome rather than the lumps of ears and skull
    el=np.clip(e/(.07*s),0,1)
    if kind=='flat':
        R_=np.linalg.norm(d,axis=1);t=.010+.016*np.sin(np.clip(el*1.3,0,1)*math.pi/2)+.010*np.clip(d[:,2]/(.08*s),0,1)*el+.0035*np.sin(d[:,0]*70/s+d[:,2]*35/s)*el;y=x+dn*(t*s)[:,None];y[:,1]-=.012*s*el*np.clip(-d[:,2]/(.09*s)+.2,0,1)*0
    elif kind=='beanie':      # knitted, with a turned-up edge and a little slack at the crown
        ve=np.cos(az*math.pi/5.5);t=.010+.012*np.clip((az-35)/45,0,1)*(1-.5*el)+.016*el+.006*(1-np.clip((el-.34)/.05,0,1))*np.clip(el/.04,0,1)+.0011*ve*np.clip(1.25-el,0,1)+.012*np.clip(-d[:,2]/(.09*s),0,1)*el**2;y=x+dn*(t*s)[:,None]
    else:
        t=.014+.018*el**.5;ve=np.abs(np.sin(d[:,0]/(.030*s)*math.pi))**8*np.clip((el-.25)*4,0,1)*(np.abs(d[:,2])<.085*s);t=t-.012*(ve<.02)*np.clip((el-.3)*4,0,1)*(np.abs(np.cos(d[:,2]/(.035*s)*math.pi))<.8);y=x+dn*(t*s)[:,None]
    y=relax(y,f,3);v=clip(y,f,e+.001,W,dn);w.add(w.put(v[0],v[2]),v[1],g,imp=3)
    # its turned-in edge
    if kind=='flat':
        a=np.radians(np.linspace(-62,62,25));lo=eye+np.interp(np.abs(np.degrees(a)),[0,40,62],[.066,.061,.052])*s;rx=.083*s;zf=M['front']+.014*s;zc=c[2];In=np.stack([np.sin(a)*rx,lo,zc+np.cos(a)*(zf-zc)-.008*s],1);k=np.cos(a/math.radians(64)*math.pi/2)**.7;Ou=In+np.stack([np.sin(a)*.012*s,-.018*s*k-.006*s*np.sin(a)**2,.058*s*k],1);Mi=(In+Ou)/2+[0,.006*s,0];L=[In+[0,.004,0],Mi+[0,.004,0],Ou+[0,.003,0],Ou-[0,.003,0],Mi-[0,.002,0],In-[0,.004,0]];n=25;v=np.vstack(L);F=[]
        for i in range(5):
            for j in range(n-1):q=i*n+j;F+=[(q,q+n,q+n+1),(q,q+n+1,q+1)]
        F=np.array(F);nn=normals(v,F)
        if nn[n:2*n,1].mean()<0:F=F[:,::-1]
        Wh=np.zeros((len(v),len(BN)),np.float32);Wh[:,BI['head']]=1;w.add(w.put(v,Wh),F,g,imp=3)
    elif kind=='helmet':
        for sd in(1,-1):e_=M['ear'];P=curve([(sd*.078*s,eye+.040*s,e_[2]+.018*s),(sd*.076*s,eye-.03*s,e_[2]+.022*s),(sd*.055*s,M['mouth'][1]-.035*s,e_[2]+.038*s),(0,M['mouth'][1]-.068*s,e_[2]+.050*s)],14);v,F=sweep(P,.006*s,6,flat=.35,up=(1,0,0));Wh=np.zeros((len(v),len(BN)),np.float32);Wh[:,BI['head']]=1;w.add(w.put(v,Wh),F,DARK,solid=True,imp=2)
def specs(w,g=DARK,rx=.0235,ry=.0185,r=.0011):
    h=w.h;M=facemap(h);s=M['s'];E_=M['eye'];parts=[];z=E_[2]+.024*s
    for sd in(1,-1):
        a=np.linspace(0,2*math.pi,20,endpoint=False);c=V(sd*(E_[0]+.001*s),E_[1]-.003*s,z);P=c+np.stack([np.sign(np.cos(a))*np.abs(np.cos(a))**.8*rx*s,np.sign(np.sin(a))*np.abs(np.sin(a))**.85*ry*s,-.006*s*(np.cos(a)*sd>0)*np.cos(a)**2],1);parts.append(sweep(P,r*1.2,5,True))
        parts.append(sweep(curve([c+V(sd*rx*s,.006*s,-.006*s),V(sd*.073*s,E_[1]+.004*s,z-.02*s),V(sd*(abs(M['ear'][0])-.006*s),M['ear'][1]+.026*s,M['ear'][2]+.005*s),V(sd*(abs(M['ear'][0])-.010*s),M['ear'][1]+.005*s,M['ear'][2]-.022*s)],10),r,5))
    parts.append(sweep(curve([V(-(E_[0]-rx*s*.93),E_[1]+.002*s,z),V(0,E_[1]+.006*s,z+.003*s),V(E_[0]-rx*s*.93,E_[1]+.002*s,z)],5),r,5));v,f=union(*parts);W=np.zeros((len(v),len(BN)),np.float32);W[:,BI['head']]=1;w.add(w.put(v,W),f,g,solid=True,imp=14)
def palm(w,sd):
    """centre of the palm, which way the fingers point and which way the palm faces"""
    h=w.h;J=h.J;b=SK['bones'];a=J[b['wrist.'+sd]['head']];m=J[b['finger3-1.'+sd]['head']];fw=m-a;ac=J[b['finger2-1.'+sd]['head']]-J[b['finger5-1.'+sd]['head']];fw/=np.linalg.norm(fw);nr=-np.cross(ac,fw)*(1 if sd=='L' else -1);nr-=fw*(nr@fw);nr/=np.linalg.norm(nr);G=h.G[BI['wrist.'+sd]];return h.on('wrist.'+sd,m*.75+a*.25),G@fw,G@nr
def backpack(w,g=BAG,size=(.30,.46,.15),off=.05,r=.05,pocket=True,drop=.0,straps=True,y=None):
    h=w.h;s=sc(h);i=BI['spine02'];R=h.G[i];c0=V(0,(y or 1.24)*s,0);b=h.v[np.unique(GR['body'])];bk=b[(np.abs(b[:,0])<.1)&(np.abs(b[:,1]-c0[1])<.12)][:,2].min();c=V(0,c0[1]-drop,bk-size[2]/2-off*.6);T=rot(0,4,0)
    def bulge(v):k=np.clip(-v[:,2]/size[2]+.5,0,1);v=v.copy();v[:,0]*=1-.10*k*(v[:,1]>0)*np.clip(v[:,1]/size[1]*2,0,1);v[:,2]-=.02*np.cos(np.clip(v[:,1]/size[1],-.5,.5)*math.pi)*k*np.cos(np.clip(v[:,0]/size[0],-.5,.5)*math.pi);return v
    P=lambda q:h.on('spine02',q);v,f=rbox((0,0,0),size,r=r,fn=bulge);w.add(P(v@T.T+c),f,g,solid=True,imp=1.3)
    if pocket:v,f=rbox((0,-size[1]*.20,-size[2]/2-.015),(size[0]*.78,size[1]*.42,.05),r=.02);w.add(P(v@T.T+c),f,g,solid=True,imp=1.3);v,f=sweep(curve([(-.03,size[1]/2-.005,.03),(-.025,size[1]/2+.03,.03),(.025,size[1]/2+.03,.03),(.03,size[1]/2-.005,.03)],8),.007,6);w.add(P(v@T.T+c),f,DARK,solid=True)
    if straps:
        for sd in(1,-1):
            A=[c+V(sd*.07,size[1]/2-.03,size[2]/2),c+V(sd*.095*s,size[1]/2+.02*s,size[2]/2+.03),V(sd*.105*s,1.475*s,.0),V(sd*.110*s,1.38*s,.11*s),V(sd*.125*s,1.24*s,.13*s),V(sd*.165*s,1.13*s,.07*s),V(sd*.165*s,1.07*s,-.04*s),c+V(sd*(size[0]/2-.02),-size[1]/2+.05,size[2]/2)];strap(w,P(np.array(A)),.05,.011,DARK,n=34,imp=1.5)
def tote(w,sd,g=BAG,size=(.33,.35,.065),hang=.30,y=None,back=.03,**k):
    """a bag on the shoulder"""
    h=w.h;s=sc(h);m=1 if sd=='L' else -1;sh=h.joint('upperarm01.'+sd);top_=sh+V(-.030*m*s,.055*s,0);c=V(sh[0]+m*.035*s,sh[1]-hang*s-size[1]/2,sh[2]-back)
    def f_(v):k=(v[:,1]/size[1]+.5);v=v.copy();v[:,2]*=1.15-.45*k;v[:,0]*=1-.05*(1-k);v[:,2]+=.010*np.sin(v[:,0]*26+v[:,1]*14)*(1-.4*k);v[:,1]-=.018*(k>.5)*np.cos(v[:,0]/size[0]*math.pi)*(k-.5)*2;return v
    v,f=rbox(c,size,R=rot(90+6*m,0,4*m),r=.022,fn=f_);L=w.layers[-1];n=normals(L.x,L.f);t=cKDTree(L.x);d,i=t.query(v);z=((v-L.x[i])*n[i]).sum(1);p=np.clip(.008-z,0,.2)*(d<.12);push=(n[i]*p[:,None]);v=v+V(m,0,0)*np.quantile(np.abs(push[:,0]),.9);w.add(v,f,g,solid=True,imp=1.2)
    for dz in(.07,-.07):P=[V(c[0]+m*.02,c[1]+size[1]/2-.02,c[2]+dz),V(sh[0]+m*.045*s,sh[1]-.10*s,sh[2]+dz*.7),top_+V(m*.02,-.01,dz*.45),top_+V(-m*.015,.004,dz*.3),V(sh[0]-m*.01,sh[1]-.06*s,sh[2]+dz*.9-.02*0),V(c[0]-m*.03,c[1]+size[1]/2-.02,c[2]+dz)];strap(w,P,.022,.005,g,n=26,imp=1.2)
def crossbag(w,sd,g=BAG,size=(.26,.20,.08)):
    """a small bag at the hip, its strap over the other shoulder; sd: side of the bag"""
    h=w.h;s=sc(h);m=1 if sd=='L' else -1;L=w.layers[-1];hip=h.joint('upperleg01.'+sd);c=V(hip[0]+m*.13*s,hip[1]+.03*s,hip[2]+.03);v,f=rbox(c,size,R=rot(90-12*m,0,0),r=.02);n=normals(L.x,L.f);d,i=cKDTree(L.x).query(v);z=((v-L.x[i])*n[i]).sum(1);v=v+V(m,0,.0)*max(0,np.quantile(.006-z,.85));c=v.mean(0);w.add(v,f,g,solid=True,imp=1.2);o=h.joint('upperarm01.'+('R' if sd=='L' else 'L'));P=[c+V(0,size[1]/2-.01,.08),h.joint('spine03')+V(m*.05,-.02,.16),h.joint('spine01')+V(-m*.055,.02,.12),o+V(m*.085*s,.085*s,.01),h.joint('spine01')+V(-m*.05,.0,-.10),h.joint('spine03')+V(m*.05,-.04,-.14),c+V(0,size[1]/2-.01,-.08)];strap(w,P,.028,.005,g,n=44,imp=1.2)
def bar(c,size):
    """a plain box of twelve triangles"""
    v=np.array([(x,y,z) for x in(-.5,.5) for y in(-.5,.5) for z in(-.5,.5)])*size+c;return v,np.array([(0,1,3),(0,3,2),(4,6,7),(4,7,5),(0,4,5),(0,5,1),(2,3,7),(2,7,6),(0,2,6),(0,6,4),(1,5,7),(1,7,3)])
def suitcase(w,sd,base,tilt=38,size=(.37,.54,.23),g=BAG,yaw=0):
    """a wheeled case drawn along: base is the middle of its wheels on the ground, the handle reaches the hand"""
    c,fd,pn=palm(w,sd);b=V(*base);d=c-b;L=np.linalg.norm(d);u=d/L;x=np.cross(u,[0,1,0]);x/=np.linalg.norm(x);z=np.cross(x,u);R=np.stack([x,u,z],1);rw=.028
    def put(v,f,gg,**k):w.add(v@R.T+b,f,gg,solid=True,**k)
    def ribs(v):v=v.copy();k=(np.abs(v[:,2])>size[2]/2-.004);return v
    o=size[1]/2+.056;v,f=rbox((0,o,-.05*0),size,r=.035,fn=ribs);put(v,f,g,imp=1.2)
    for q in np.linspace(-.4,.4,6):
        for zz in(-1,1):v,f=bar((q*size[0]*.9,o,zz*(size[2]/2)),(.018,size[1]*.86,.010));put(v,f,g,imp=.6)
    v,f=bar((0,o,0),(size[0]-.05,size[1]+.004,.014));put(v,f,DARK,imp=.6);v,f=bar((0,o,0),(size[0]+.004,size[1]-.05,.014));put(v,f,DARK,imp=.6)
    for q in(-1,1):
        v,f=sweep([(q*.085,size[1],.07*0-size[2]/2+.03),(q*.085,L-.01,-size[2]/2+.03)],.007,6);v=v+0;put(v,f,METAL,imp=1)
        for zz in(-1,1):
            # wheels keep to the ground although the case leans
            p=V(q*(size[0]/2-.05),.0,zz*(size[2]/2-.045));P=R@p+b
            if zz<0 or True:
                v,f=lathe([(0,-.012),(rw-.006,-.012),(rw,-.006),(rw,.006),(rw-.006,.012),(0,.012)],12,R=rot(0,0,90));y=P[1]
                if y<.12:v=v+V(P[0],rw if y<rw+.02 else y-.02,P[2]);w.add(v,f,DARK,solid=True,imp=1)
                else:w.add(v+V(*(P-u*.005)),f,DARK,solid=True,imp=1)
    v,f=sweep([(-.095,L,-size[2]/2+.03),(.095,L,-size[2]/2+.03)],.014,8);put(v,f,DARK,imp=1.5)
def stick(w,sd,foot,g=BAG,r=.010):
    """a walking stick with a crook, from the hand to the ground"""
    c,fd,pn=palm(w,sd);c=c+pn*.018;b=V(*foot);u=(c-b)/np.linalg.norm(c-b);fw=fd-u*(fd@u);fw/=np.linalg.norm(fw);P=[b+V(0,.012,0)+(c-b)*t for t in np.linspace(0,.93,8)];top_=c;Q=curve([P[-1],top_-fw*.040-u*.012,top_-fw*.022+u*.008,top_+fw*.02+u*.006,top_+fw*.055-u*.006,top_+fw*.075-u*.028],14);v,f=sweep(np.vstack([P[:-1],Q]),r,8);w.add(v,f,g,solid=True,imp=3);v,f=lathe([(0,0),(.013,0),(.013,.03),(.010,.034)],10,c=b);w.add(v,f,DARK,solid=True,imp=2)
def phone(w,sd,g=DARK,size=(.072,.150,.009),tilt=0,lift=.020,ahead=.03):
    c,fd,pn=palm(w,sd);x=np.cross(fd,pn);R=np.stack([x,fd,pn],1)@rot(0,tilt,0);v,f=rbox(c+pn*lift+fd*ahead,size,R=R,r=.004,n=1);w.add(v,f,g,solid=True,imp=3)
def cup(w,sd,g=SHIRT,lid=DARK):
    """a paper coffee cup in the hand, upright"""
    c,fd,pn=palm(w,sd);c=c+pn*.046+fd*.02;c=c-V(0,.055,0);v,f=lathe([(0,0),(.029,0),(.040,.108),(.0405,.110)],18,c=c);w.add(v,f,g,solid=True,imp=3);v,f=lathe([(.0425,.108),(.0425,.116),(.038,.119),(.037,.126),(0,.126)],18,c=c);w.add(v,f,lid,solid=True,imp=3);v,f=lathe([(.034,.035),(.0375,.036),(.0405,.078),(.038,.079)],18,c=c);w.add(v,f,BAG,solid=True,imp=2)

def carrier(w,sd,g=BAG,size=(.32,.36,.13),yaw=90,drop=.14):
    """a shopping bag hanging from the hand"""
    c,fd,pn=palm(w,sd);c=c+pn*.012;R=rot(yaw,0,0);b=c-V(0,drop+size[1]/2,0);sg=1 if sd=='L' else -1
    def f_(v):k=(v[:,1]/size[1]+.5);v=v.copy();v[:,2]*=1.1-.75*k;v[:,0]*=1+.04*k;v[:,2]+=.010*np.sin(v[:,0]*22+v[:,1]*17)*(1-.3*k);return v
    b=b+V(sg*.05,0,0);v,f=rbox(b,size,R=R,r=.012,fn=f_);w.add(v,f,g,solid=True,imp=1.4)
    for z in(.022,-.022):v,f=sweep(curve([b+R@V(-.075,size[1]/2-.01,z),b+R@V(-.045,size[1]/2+.07,z*.8),c+V(0,-.008,0)+R@V(-.02,0,0),c+V(0,-.004,0)+R@V(.02,0,0),b+R@V(.045,size[1]/2+.07,z*.8),b+R@V(.075,size[1]/2-.01,z)],18),.005,5);w.add(v,f,g,solid=True,imp=1.5)
