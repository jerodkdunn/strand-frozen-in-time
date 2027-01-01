"""The two rearing horses of the Westminster group. A scanned bronze horse, mirrored and set on bones (rearing.py, rearing2.py), is posed to
joints measured in the photographs (hposes.json); eyes, ears, mane, tail and harness are modelled here."""
import sys,os,json
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from horsepose import *
import scan
from clay import *
HERE=os.path.dirname(os.path.abspath(__file__))
def V(*a):return np.array(a,float)
def nrm(a):return a/np.maximum(np.linalg.norm(a,axis=-1,keepdims=True),1e-9)
def hose(P,n=60):
    """evenly spaced points on a smooth line"""
    Q=spline(np.array(P,float),12);l=np.r_[0,np.cumsum(np.linalg.norm(np.diff(Q,axis=0),axis=1))];t=np.linspace(0,l[-1],n);return np.stack([np.interp(t,l,Q[:,i]) for i in range(Q.shape[1])],1)
def sheet(c,P,t,k=0):
    """Clay.sheet worked in the box round the cloth only"""
    P=np.asarray(P,float);W=c._w(P.reshape(-1,3));m=float(np.max(t))+k+6*c.c;a=np.clip(np.floor((W.min(0)-m-c.lo)/c.c).astype(int),0,c.n-2);b=np.clip(np.ceil((W.max(0)+m-c.lo)/c.c).astype(int)+1,a+2,c.n)
    d=Clay.__new__(Clay);d.lo=c.lo+a*c.c;d.c=c.c;d.n=b-a;d.k=c.k;d.off=c.off;d.R=c.R;d.W=[];i=tuple(slice(x,y) for x,y in zip(a,b));d.F=c.F[i].copy();d.sheet(P,t,k);c.F[i]=d.F
class Horse:
    def __init__(h,key,cell,extra):
        # posing and turning the mesh to clay are slow: the result is kept beside the workspace scratch files
        import hashlib;P=json.load(open(HERE+'/hposes.json'))[key];v,f=load();h.v0=v;h.P=P;tag=W+'c_%s_%s.npz'%(key,hashlib.md5(repr((P,cell)).encode()).hexdigest()[:8])
        if os.path.exists(tag):z=np.load(tag);h.v=z['p'];c=Clay((0,0,0),(1,1,1),.5);c.lo=z['lo'];c.c=cell;c.F=z['F'].astype(np.float32);c.n=np.array(c.F.shape)
        else:
            import fast_simplification as fs
            h.v=Rig(v,f).pose(P);a,b=fs.simplify(h.v.astype(np.float32),f.astype(np.uint32),.55,agg=3);c=scan.clay(a.astype(float),b.astype(np.int64),cell,.05);np.savez(tag,p=h.v.astype(np.float32),lo=c.lo,F=c.F.astype(np.float16))
        from scipy.spatial import cKDTree
        h.T=cKDTree(v);lo=np.minimum(h.v.min(0),extra[0]);hi=np.maximum(h.v.max(0),extra[1]);lo[1]=max(lo[1],-.02)
        a=np.floor((lo-c.lo)/cell).astype(int)-4;b=np.ceil((hi-c.lo)/cell).astype(int)+4;n=np.array(c.F.shape);G=np.full(b-a+1,5*cell,np.float32);s0=np.maximum(a,0);s1=np.minimum(b+1,n);G[tuple(slice(x-p,y-p) for x,y,p in zip(s0,s1,a))]=c.F[tuple(slice(x,y) for x,y in zip(s0,s1))]
        d=Clay(c.lo+a*cell,c.lo+a*cell+(np.array(G.shape)-1.5)*cell,cell,.03);d.F=G[:d.n[0],:d.n[1],:d.n[2]];h.c=d;h.wide()
    def wide(h):
        """true distances further out than the narrow band of the scan"""
        from scipy.ndimage import distance_transform_edt as D
        c=h.c;b=4*c.c;F=c.F;o=D(F<b)*0 if 0 else None;far=F>=b;e=D(far)*c.c;c.F=np.where(far,b+np.maximum(e-c.c,0),F).astype(np.float32);inn=c.F<=-b;e=D(inn)*c.c;c.F=np.where(inn,-b-np.maximum(e-c.c,0),c.F).astype(np.float32)
    def calm(h):
        """scan noise is evened out, most where the source had only broken surface (under the dock); the head keeps its detail"""
        from scipy.ndimage import gaussian_filter as G
        c=h.c;F=np.clip(c.F,-.08,.08);A=G(F,.007/c.c);k=np.abs(c.F)<.05;I=np.argwhere(k)[:: 1];p=(I*c.c+c.lo);q=h.at([[0,-4.2,-4.3]])[0];d=np.linalg.norm(p-q,axis=1);w=np.clip((.42-d)/.15,0,1);hd=h.at([[0,7,4.4]])[0];u=np.clip((np.linalg.norm(p-hd,axis=1)-.30)/.1,0,1);i=tuple(I.T);B=G(F,.028/c.c)[i];a=A[i];f=c.F[i];c.F[i]=(f*(1-u)+a*u)*(1-w)+B*w;
        # the shanks are cleaner than the plaster's: feathered fetlocks are drawn in
        S=np.inf*np.ones(len(p));
        for k in('HL','HR','FL','FR'):
            L=[V(*t) for t in h.P['legs'][k][1:]] if k[0]=='H' else [h.at([[1.3*(1 if k[1]=='L' else -1),.6,3.3]])[0]]+[V(*t) for t in h.P['legs'][k]];L[-1]=L[-1]*.45+L[-2]*.55
            for a_,b_ in zip(L[:-1],L[1:]):e_=b_-a_;t_=np.clip((p-a_)@e_/(e_@e_),0,1);S=np.minimum(S,np.linalg.norm(p-a_-t_[:,None]*e_,axis=1))
        w=np.clip((.20-S)/.06,0,1);E=G(F,.017/c.c)[i]+.004;c.F[i]=c.F[i]*(1-w)+E*w
        # Thornycroft's haunch is one great rounded form running into the gaskin: hollows filled, small knots planed
        S=np.inf*np.ones(len(p));rump=h.at([[0,-2.6,-3.4]])[0]
        for k in('HL','HR'):
            L=[V(*t) for t in h.P['legs'][k]];x=rump+V(L[0][0]-rump[0],0,0)*.75
            for a_,b_,r_ in((x,L[0],.40),(L[0],L[0]*.35+L[1]*.65,.20)):e_=b_-a_;t_=np.clip((p-a_)@e_/(e_@e_),0,1);S=np.minimum(S,np.linalg.norm(p-a_-t_[:,None]*e_,axis=1)-r_)
        w=np.clip(-S/.08,0,1);f=np.clip(c.F,-.12,.12);B=G(f,.034/c.c);B=G(np.minimum(f,B),.026/c.c)[i];f=c.F[i];c.F[i]=f*(1-w)+(np.minimum(B,.25*f+.75*B)+.003)*w
        # the gaskin: one clean tapering column from under the thigh to the hock, not a knot
        for k in('HL','HR'):
            L=[V(*t) for t in h.P['legs'][k]];a_,b_=L[0],L[1];e_=b_-a_;n_=np.linalg.norm(e_);lo=np.clip(np.floor((np.minimum(a_,b_)-.36-c.lo)/c.c).astype(int),0,None);hi=np.minimum(np.ceil((np.maximum(a_,b_)+.36-c.lo)/c.c).astype(int),c.n);b=tuple(slice(x,y) for x,y in zip(lo,hi))
            p=np.stack(np.meshgrid(*[np.arange(x,y) for x,y in zip(lo,hi)],indexing='ij'),-1)*c.c+c.lo;t_=(p-a_)@e_/n_**2;r_=np.interp(t_,[-.1,.12,.35,.7,1.],[.190,.165,.120,.088,.084]);q_=np.linalg.norm(p-a_-t_[...,None]*e_,axis=-1)-r_
            S=lambda x:(lambda y:y*y*(3-2*y))(np.clip(x,0,1));w=S((t_-.0)/.42)*S((1.06-t_)/.42)*S((np.interp(t_,[.25,.45],[.18,.27])-q_)/.06);f=c.F[b];s=.020;u=np.clip(.5+.5*(q_-f)/s,0,1);m=f*(1-u)+q_*u+s*u*(1-u);m=f*(1-w)+np.minimum(m,q_+.022)*w;g_=S((t_+.25)/.2)*S((1.-t_)/.2)*S((.26-q_)/.07);c.F[b]=m*(1-g_)+G(np.clip(m,-.06,.06),.013/c.c)*g_
        h.base=c.copy();return c
    def slim(h,line,amt,r=.30):
        """draws the surface in along a line of the upright horse by the given depths, dying away within r: the source has a heavier neck"""
        from scipy.spatial import cKDTree;from scipy.ndimage import map_coordinates as mc
        c=h.c;h.base=c.copy() if hasattr(c,'copy') else c;A=h.snap(h.at(hose(line,60)));O=h.normal(A)
        for _ in range(15):O=nrm(np.vstack([O[:1],.25*O[:-2]+.5*O[1:-1]+.25*O[2:],O[-1:]]))
        a=np.interp(np.linspace(0,1,60),np.linspace(0,1,len(amt)),amt);lo=np.maximum(((A.min(0)-r-c.lo)/c.c).astype(int),0);hi=np.minimum(((A.max(0)+r-c.lo)/c.c).astype(int)+1,c.F.shape);t=tuple(slice(p,q) for p,q in zip(lo,hi));I=np.stack(np.meshgrid(*[np.arange(p,q) for p,q in zip(lo,hi)],indexing='ij'),-1).reshape(-1,3);p=I*c.c+c.lo;k=np.abs(c.F[t].ravel())<.25;d,j=cKDTree(A).query(p[k],distance_upper_bound=r);ok=np.isfinite(d);ix=np.flatnonzero(k)[ok];d=d[ok];j=j[ok];u=np.clip(1-(d-.05)/(r-.05),0,1);w=u*u*(3-2*u);q=I[ix]+O[j]*(a[j]*w/c.c)[:,None];f=c.F[t].ravel().copy();f[ix]=mc(c.F,q.T,order=1,mode='nearest');c.F[t]=f.reshape(c.F[t].shape);h.base=c.copy()
    def bridge(h,r=.28):
        from scipy.ndimage import distance_transform_edt as D
        c=h.c;q=slice(None,None,2);G=h.base[q,q,q];e=D(G<r)*c.c*2;d=Clay.__new__(Clay);d.lo=c.lo;d.c=c.c*2;d.n=np.array(G.shape);d.F=np.where(G>=r,G,r-e+c.c).astype(np.float32);h.hull=d
    def outer(h,g,y,z):
        """the outermost skin of the horse on side g at a height and depth"""
        x=h.P['at'][0]+g*np.linspace(.75,0,160);d=h.c.at(h.base,np.column_stack([x,x*0+y,x*0+z]));i=np.argmax(d<0);return x[i] if d[i]<0 else None
    def flank(h,YZ,g,start):
        """a taut line over the side of the horse through places (height, depth) measured in the photographs: it bears on the swelling forms and spans the hollows"""
        q=[(p[1],p[2]) for p in start]+[tuple(p) for p in YZ];P=hose([(0,)+p for p in q],40)[:,1:];X=[h.outer(g,*p) for p in P];k=[i for i,x in enumerate(X) if x is not None];x=np.interp(range(40),k,[g*X[i] for i in k]);l=np.r_[0,np.cumsum(np.linalg.norm(np.diff(P,axis=0),axis=1))]
        u=[]
        for i in range(40):  # upper hull of the outline
            while len(u)>1 and (x[u[-1]]-x[u[-2]])*(l[i]-l[u[-2]])<=(x[i]-x[u[-2]])*(l[u[-1]]-l[u[-2]]):u.pop()
            u.append(i)
        x=np.interp(l,l[u],x[u])+.016;return np.column_stack([g*x,P])
    def trail(h,g,YZ,end):
        """the plaited end of the trace, from the strap round the quarter to the chariot"""
        s=h.ends[g];e=V(*end);n=len(YZ);P=[s]
        for i,(y,z) in enumerate(YZ):
            x=s[0]+(e[0]-s[0])*((i+1)/(n+1))**2;o=h.outer(g,y,z)
            if o is not None and g*(o-x)>-.02:x=o+g*.022
            P.append(V(x,y,z))
        chain(h.c,P+[e],r=.013)
    def rest(h,Q,up=0.):
        d=h.hull
        for _ in range(6):Q=Q-d.grad(d.F,Q,.03)*np.clip(d.at(d.F,Q)-up,-.08,.08)[:,None]
        return Q
    def at(h,P):
        """a place on the upright horse, carried to the posed one"""
        P=np.atleast_2d(np.array(P,float));d,i=h.T.query(P,k=8);w=1/(d+.02)**2;w/=w.sum(1,keepdims=True);return (h.v[i]*w[...,None]).sum(1)
    def normal(h,Q):return h.c.grad(h.base,Q,.025)
    def snap(h,Q,up=0.,F=None):
        F=h.base if F is None else F;c=h.c
        for _ in range(6):Q=Q-c.grad(F,Q,c.c*1.5)*np.clip(c.at(F,Q)-up,-.06,.06)[:,None]
        return Q
    def strap(h,P,w,t,snap=True,studs=0,rows=2,size=.013,edge=0.,lift=0.,taut=False,face=None):
        """a leather strap along P (posed places): a band lying on the skin; its line is pulled straight between the points where it bears"""
        c=h.c;Q=hose(P,max(12,int(len(P)*14)))
        if taut:h.hull if hasattr(h,'hull') else h.bridge();Q=h.rest(Q,lift)
        elif snap:Q=h.snap(Q,lift)
        for _ in range(6):Q[1:-1]=.25*Q[:-2]+.5*Q[1:-1]+.25*Q[2:]
        if snap:d=c.at(h.base,Q);N=h.normal(Q);Q=Q+N*np.maximum(lift-d,0)[:,None]
        T=nrm(np.gradient(Q,axis=0));N=h.hull.grad(h.hull.F,Q,.05) if taut else h.normal(Q)
        if face is not None:N=nrm(.6*N+np.array(face,float))
        for _ in range(8):N=nrm(np.vstack([N[:1],.25*N[:-2]+.5*N[1:-1]+.25*N[2:],N[-1:]]))
        N=nrm(N-T*(N*T).sum(1,keepdims=True));S=np.cross(T,N);ww=np.interp(np.linspace(0,1,len(Q)),np.linspace(0,1,len(np.atleast_1d(w))),np.atleast_1d(w))
        G=np.stack([Q+S*(ww*u)[:,None] for u in np.linspace(-.5,.5,7)],1)
        if snap:g=G.reshape(-1,3);d=c.at(h.base,g);G=(g+c.grad(h.base,g,c.c*2)*np.clip(t*.35-d,0,.05)[:,None]).reshape(G.shape)
        sheet(c,G,t)
        if edge:
            for j in(0,-1):c.tube(G[:,j]+N*t*.5,edge,.001,1)
        if studs:
            l=np.r_[0,np.cumsum(np.linalg.norm(np.diff(Q,axis=0),axis=1))]
            for s in np.arange(studs*.6,l[-1]-studs*.3,studs):
                q,n,tg=[np.array([np.interp(s,l,X[:,i]) for i in range(3)]) for X in(Q,N,T)];b=np.cross(tg,n);W=np.interp(s,l,ww);M=np.column_stack([b,n,tg])
                for u in(np.linspace(-1,1,rows)*.27 if rows>1 else[0]):
                    keep=(c.off.copy(),c.R.copy());c.frame(q+b*u*W+n*t*.8,nrm(M.T).T)
                    if size<0:c.ell((0,-size*.2,0),(-size,)*3,.002)
                    else:c.ell((0,0,0),(size*.85,size*.62,size*1.25),.001,box=.12)
                    c.frame(*keep)
        return Q,N,T,S
    def lock(h,p,d,L,r,wave=.15,out=None,ph=0.,turns=1.3,F=None,flat=.62,n=9,curl=0.,gn=5,sharp=.32,side=None):
        """one modelled strand: starts at p, runs along d (a direction or a list of them), swelling and closing to a point"""
        D=np.atleast_2d(np.array(d,float));t=np.linspace(0,1,n);dd=nrm(np.stack([np.interp(t,np.linspace(0,1,len(D)),D[:,i]) for i in range(3)],1));sd=V(1,0,0) if side is None else side;P=[np.array(p,float)]
        for i in range(1,n):
            a=np.cross(dd[i],sd);a=a/np.linalg.norm(a);P.append(P[-1]+(dd[i]+a*wave*2.2*math.sin(ph+turns*6.28*t[i])+sd*wave*.7*math.cos(ph*1.7+turns*5*t[i]))*L/(n-1))
        P=np.array(P)
        if F is not None:q=h.c.at(F,P);P=P+h.c.grad(F,P,.02)*np.clip((.35*r)-q,0,.08)[:,None]
        R=r*np.interp(t,[0,.12,.35,.65,.86,1],[.62,.9,1.,.82,.45,.07]);h.c.tube(P,R,.0025,3,flat=flat,axis=sd,gn=gn,gd=sharp,gp=ph);return P
    def eye(h,x,ball=.043):
        """round bronze eye between rolled lids"""
        c=h.c;p=h.at([[x,7.52,4.02]])[0];p=h.snap(p[None])[0];n=h.normal(p[None])[0];u=h.at([[x*.9,7.95,3.95]])[0]-p;u=nrm(u-n*(u@n));s=np.cross(u,n);M=np.column_stack([s,u,n]);keep=(c.off.copy(),c.R.copy());c.frame(p,M)
        c.cut('ell',(0,0,.004),(.052,.044,.020),.006);c.ell((0,.001,-.016),(ball,ball*.96,ball),.001);a=np.linspace(0,6.283,33)
        lid=lambda w,hh,z,r:c.tube(np.stack([w*np.cos(a),hh*np.sin(a)*np.where(np.sin(a)>0,1,.86),z-.016*np.cos(a)**2],1),r,.003,1)
        lid(.045,.040,.012,.0080);lid(.060,.053,.004,.0055);c.tube([(-.055,.030,.006),(-.02,.052,.013),(.025,.053,.013),(.058,.030,.004)],[.004,.010,.010,.004],.008,5);c.frame(*keep)
    def nostril(h,x,z=5.32,y=5.78):
        """wide open, with a rolled wing"""
        c=h.c;p=h.snap(h.at([[x,y,z]]))[0];n=h.normal(p[None])[0];u=h.snap(h.at([[x*.9,y+.40,z-.10]]))[0]-p;u=nrm(u-n*(u@n));s=np.cross(u,n);keep=(c.off.copy(),c.R.copy());c.frame(p,np.column_stack([s,u,n]));a=np.linspace(0,6.283,33);c.tube(np.stack([.035*np.cos(a),.041*np.sin(a),0*a+.002],1),np.interp(a,[0,3.14,6.283],[.012,.016,.012]),.010,1);c.cut('ell',(0,0,-.004),(.030,.036,.042),.004);c.frame(*keep)
    def ear(h,base,tip,face,w=.052):
        """a leaf rolled into a cone, open towards face"""
        c=h.c;b=V(*base);t=V(*tip);d=t-b;L=np.linalg.norm(d);d/=L;f=V(*face);f=nrm(f-d*(f@d));s=np.cross(d,f);P=np.zeros((25,13,3));T=np.zeros((25,13))
        for i in range(25):
            for j in range(13):
                a=(i/24*2-1)*2.35;q=j/12;r=w*np.interp(q,[0,.12,.38,.65,.88,1],[.62,.86,1.,.74,.32,.03]);bend=.07*L*math.sin(q*3.1);P[i,j]=b+d*L*q-f*bend+(-f*math.cos(a)+s*math.sin(a)*(1-.10*q))*r;T[i,j]=.011*(1-.35*q)
        sheet(c,P,T,.004);c.ell(b,(w*.75,)*3,.03);c.tube([b-d*.02-f*w*.55,b+d*L*.5-f*(w*1.02+.05*L)],[.014,.006],.01,5)
        for i in(0,-1):c.tube(P[i],[.010,.009,.004],.002,1)
def mane(h,n=30,L=(.24,.36),out=1.,seed=3,y0=3.35,size=1.,prof=(.12,.40,.9,1.),body=1.,blow=0):
    """the crest: big strands in three ranks that lift off the neck, stream back and turn up at the tips"""
    c=h.c;g=np.random.default_rng(seed);Y=[8.45,8.38,8.0,7.3,6.4,5.4,4.4,3.7,y0];Z=[2.75,2.0,1.35,.95,.88,.75,.45,.35,.25];X=np.column_stack([np.zeros(9),Y,Z]);A=h.snap(h.at(hose(X,60)));A=hose(A,60);D=nrm(np.gradient(A,axis=0));O=h.normal(A)
    for _ in range(12):O=nrm(np.vstack([O[:1],.25*O[:-2]+.5*O[1:-1]+.25*O[2:],O[-1:]]))
    O=nrm(O-D*(O*D).sum(1,keepdims=True));S=np.cross(D,O);c.tube(A[2:]+O[2:]*(.010*body-.012*(1-body)),[.030,.046,.052,.050,.040],.012,1,flat=.8,axis=S[30])
    for off,lift,m,rr in((-1,.10,n,.9),(1,.10,n,.9),(-.45,.62,int(n*.8),1.05),(.45,.62,int(n*.8),1.05),(0,1.,int(n*.75),1.15)):
        for i in range(m):
            t=(i+g.uniform(-.25,.25))/m*57+1;k=int(np.clip(t,0,58));f=float(np.interp(k,[0,12,28,59],prof))*out;p=A[k]+S[k]*off*.040+O[k]*(.004+.030*body*(1-abs(off)));l=g.uniform(*L)*np.interp(k,[0,8,25,48,59],[.8,1.,1.1,.95,.6])*(1-.15*abs(off))
            q=int(min(59,k+l*16));dn=nrm(D[k]+D[q]);o=nrm(O[k]+O[q]);w=g.uniform(.8,1.2);d0=o*(.25+.75*lift)*f+dn*.55+S[k]*off*.45;d1=o*(.12+.62*lift)*f+dn*.95+S[k]*off*.12;d2=o*(.25+.70*lift)*f*w+dn*.90;d3=o*(.75+.75*lift)*f*w+dn*.45
            h.lock(p,[d0,d1,d2,d3],l,g.uniform(.034,.046)*size*rr,g.uniform(.07,.15),ph=g.uniform(0,6.28),turns=g.uniform(.6,1.0),flat=.50,side=S[k],F=h.base,sharp=.40,n=11,gn=4)
    # the mass of the mane blown over to one side, in long curling tongues
    if blow:
        for rank in range(2):
            for i in range(17):
                k=int(np.clip((i+.5*rank+g.uniform(-.25,.25))/17*50+3,2,54));W=S[k]*np.sign(S[k][0])*np.sign(blow);p=A[k]+W*.035+O[k]*(.012-.02*rank);u=W*(1.-.25*rank);w=g.uniform(.8,1.2)
                h.lock(p,[u*.7+O[k]*.35+D[k]*.10,u*.95+D[k]*.55,u*.78*w+D[k]*.90-O[k]*.12,u*w+D[k]*.50+O[k]*.10],g.uniform(.34,.46)*abs(blow)*np.interp(k,[0,8,40,59],[.75,1.,1.,.75]),g.uniform(.036,.048),g.uniform(.10,.18),ph=g.uniform(0,6.28),turns=g.uniform(.7,1.2),flat=.50,side=O[k],F=h.base,sharp=.42,n=12,gn=4)
def forelock(h,way,seed=5,n=12,spread=1.):
    """hair falling between the ears and blown over the brow"""
    g=np.random.default_rng(seed);c=h.c;F=h.base
    for i in range(n):
        u=(i+.5)/n*2-1+g.uniform(-.1,.1);z0=g.uniform(2.6,3.2);X=[[u*.42,8.6,z0],[u*.46+way*.10,8.45,3.45],[u*.52*spread+way*.30,8.15,3.80],[u*.60*spread+way*.55,7.85,3.95+.06*(i%3)]];P=h.snap(h.at(hose(X,11)),.016);t=np.linspace(0,1,11);b=nrm(np.gradient(P,axis=0));N=h.normal(P);sd=np.cross(b,N);ph=g.uniform(0,6.28);P=P+sd*(.018*np.sin(ph+t*7)*t)[:,None]+N*(.018*np.sin(t*3.14)+.022*t**3)[:,None];c.tube(P,g.uniform(.026,.034)*np.interp(t,[0,.15,.5,.85,1],[.5,.9,1,.55,.08]),.003,3,flat=.55,axis=N[5],gn=4,gd=.42,gp=ph)
def rosette(c,p,n,up,r):
    n=nrm(n);u=nrm(up-n*(up@n));M=np.column_stack([np.cross(u,n),u,n]);keep=(c.off.copy(),c.R.copy());c.frame(p,M);c.ell((0,0,0),(r,r,.022),.004);a=np.linspace(0,6.283,49);c.tube(np.stack([r*.96*np.cos(a),r*.96*np.sin(a),0*a+.010],1),.009,.002,1);c.ell((0,0,.030),(.024,.024,.018),.002);c.tube(np.stack([.036*np.cos(a),.036*np.sin(a),0*a+.022],1),.007,.002,1)
    for i in range(8):q=i*.7854;d=V(math.cos(q),math.sin(q),0);e=V(-math.sin(q),math.cos(q),0);c.tube([d*.045+V(0,0,.020),d*r*.62+e*.010+V(0,0,.030),d*r*.86+e*.030+V(0,0,.018)],[.010,.017,.006],.002,5,gn=3,gd=.4)
    c.frame(*keep)
def harness(h,sides=(-1,1),rear=None):
    """studded collar with its rosette, breast strap, saddle pad and girths, and the broad trace with two rows of square studs"""
    c=h.c;h.ends={};m=lambda P,g:[(x*-g,y,z) for x,y,z in P]
    ring=[(0,2.75,.12),(-1.0,2.62,.85),(-1.18,2.95,1.45),(-1.10,3.24,2.4),(-1.12,3.28,3.2),(-.85,3.02,3.95),(-.42,2.62,4.40),(0,2.42,4.60)]
    if 1:
        R=ring+[(-x,y,z) for x,y,z in ring[-2:0:-1]]+[ring[0]];h.strap(h.at(R),.062,.016,studs=.098,rows=1,size=-.0135,edge=.004)
        for g in(-1,1):
            b=[(-1.60,1.42,1.62),(-1.86,1.72,2.5),(-1.86,2.10,3.05),(-1.62,2.62,3.60),(-1.22,2.74,4.05),(-.78,2.50,4.50),(-.30,2.28,4.66),(0,2.22,4.70)];h.strap(h.at(m(b,-g)),.052,.014,edge=.003)
        # pad across the withers, girth
        top=[(-1.76,.72,1.10),(-1.80,1.24,.86),(-1.55,1.85,.45),(-1.0,2.30,.02),(-.4,2.42,-.12),(0,2.44,-.14)];T=top+[(-x,y,z) for x,y,z in top[-2::-1]];h.strap(h.at(T),.150,.022,edge=.007);h.strap(h.at(T),.062,.040,edge=.004)
        gi=[(-1.76,.80,1.12),(-1.62,.10,1.66),(-1.26,-.70,2.12),(-.70,-1.36,2.40),(0,-1.55,2.45)];G=gi+[(-x,y,z) for x,y,z in gi[-2::-1]];h.strap(h.at(G),.13,.009,edge=.0025)
    p=h.snap(h.at([[0,2.36,4.62]]))[0];rosette(c,p+h.normal(p[None])[0]*.02,h.normal(p[None])[0]+V(0,.12,.2),V(0,1,0),.115)
    for g in sides:
        s=[(-1.72,1.66,1.86),(-1.80,.95,1.42),(-1.90,.18,.98),(-2.04,-.62,.52),(-2.10,-1.42,-.02),(-2.22,-2.50,-.62),(-2.40,-3.70,-1.35),(-2.46,-4.85,-2.45)];A=h.flank(rear[g],g,list(h.at(m(s[:2],-g))));Q,N,Tn,S=h.strap(A,[.094,.094,.090,.086],.017,studs=.070,rows=2,size=-.0165,edge=.004,lift=.012,snap=False,face=(g,0,0));h.ends[g]=Q[-1]+N[-1]*.010
        # keepers and buckles
        l=np.r_[0,np.cumsum(np.linalg.norm(np.diff(Q,axis=0),axis=1))]
        def fit(s,kind):
            i=int(np.searchsorted(l,s*l[-1]));M=np.column_stack([S[i],N[i],Tn[i]]);keep=(c.off.copy(),c.R.copy());c.frame(Q[i]+N[i]*.016,M);w=.058
            if kind=='buckle':
                for z in(-.045,.035):c.tube([(-w,.008,z),(w,.008,z)],.009,.002,2)
                for x in(-w,w):c.tube([(x,.008,-.045),(x,.008,.035)],.009,.002,2)
                c.tube([(0,.012,-.045),(0,.020,.04)],.007,.002,2);c.ell((0,.010,.085),(w*1.05,.011,.022),.002,box=.2)
            elif kind=='loop':c.ell((0,.014,0),(w*1.12,.020,.040),.002,box=.35);c.tube([(-w*1.1,.028,-.03),(w*1.1,.028,-.03)],.011,.003,2);c.tube([(-w*1.1,.026,.03),(w*1.1,.026,.03)],.007,.002,2)
            else:
                for a in range(6):q=a*1.047;c.ell((.027*math.cos(q),.016,.027*math.sin(q)),(.018,.010,.018),.002)
                c.ell((0,.022,0),(.014,.010,.014),.002)
            c.frame(*keep)
        fit(.02,'flower');fit(.13,'loop');fit(.21,'buckle');fit(.40,'loop');fit(.445,'flower')
        # shaped hanger with two bosses, on the ribs below the pad
        q=h.snap(h.at(m([(-1.82,1.05,2.0)],-g)))[0];n=h.normal(q[None])[0];e=h.snap(h.at(m([(-1.72,.35,2.15)],-g)))[0];d=nrm(e-q);t=np.cross(d,n);c.tube([q-d*.10,q-d*.02+t*.02,q+d*.05-t*.02,e],[.030,.022,.034,.040],.004,5,flat=.45,axis=n)
        for k in(q-d*.09,e+t*.035,e-t*.035):k=h.snap(k[None],.012)[0];c.ell(k,(.030,)*3,.003);c.ell(k+n*.026,(.012,)*3,.002)
def chain(c,P,pitch=.045,r=.009):
    """plaited trace"""
    Q=hose(P,max(8,int(np.linalg.norm(np.diff(np.array(P),axis=0),axis=1).sum()/.012)));c.tube(Q,r*1.05,.002,1)
    for i in range(0,len(Q)-3,2):T=nrm(Q[i+2]-Q[i]);s=nrm(np.cross(T,V(.3,1,.1)));o=s*(1 if i%4 else -1)*r*.55;c.ell(Q[i+1]+o,(r*1.05,r*.95,r*1.05),.002)
def tail(h,root,flows,n,seed,r=(.026,.040),core=.05,L=(.82,1.04)):
    """flows: guide lines (lists of points) between which the strands are dealt out"""
    g=np.random.default_rng(seed);c=h.c;H=[hose([root]+list(f),14) for f in flows]
    # the mass of hair the strands lie on
    for a,b in zip(H[:-1],H[1:]):
        m=(a+b)/2;w=np.linalg.norm(a-b,axis=1)*.62+.022;c.tube(m[:12],np.minimum(w[:12],.075)*np.interp(np.arange(12),[0,2,8,11],[.8,1,1,.45]),.02,1,flat=core/.075,axis=nrm(np.cross(np.gradient(m,axis=0)[6],(a-b)[6]+1e-6)))
    for i in range(n):
        u=(i+g.random())/n*(len(H)-1.001);k=int(u);w=u-k;P=H[k]*(1-w)+H[k+1]*w;L_=g.uniform(*L);t=np.linspace(0,L_,14);P=np.stack([np.interp(t,np.linspace(0,1,14),P[:,j]) for j in range(3)],1);T=nrm(np.gradient(P,axis=0));out=V(g.normal()*.3,g.normal()*.3,g.normal()*.3);ph=g.uniform(0,6.28);tt=np.linspace(0,1,14);A=nrm(np.cross(T,V(np.sign(root[0]) if 0 else 1,.2,.1)));B=nrm(np.cross(T,A));amp=.030*tt**.6
        P=P+A*(amp*np.sin(ph+tt*g.uniform(7,11)))[:,None]+B*(g.uniform(-.03,.04)*np.minimum(1,tt*3)+amp*.4*np.cos(ph+tt*7))[:,None]+out*.03*tt[:,None];R=g.uniform(*r)*np.interp(tt,[0,.1,.4,.75,.93,1],[.55,.75,1,.8,.4,.06]);c.tube(P,R,.003,3,flat=.6,axis=B[7],gn=5,gd=.38,gp=ph)
def h1(cell):
    h=Horse('H1',cell,((-2.15,0,-1.85),(-.45,3.60,2.65)));c=h.calm();h.slim([(0,8.45,2.75),(0,8.38,2.0),(0,8.0,1.35),(0,7.3,.95),(0,6.4,.88),(0,5.4,.75),(0,4.4,.45),(0,3.3,.1),(0,2.6,-.4),(0,2.2,-1.2)],[.0,.06,.12,.155,.14,.11,.09,.10,.10,.02])
    for x in(-.80,.80):h.eye(x)
    for x in(-.52,.52):h.nostril(x)
    c.crisp(.9,.030,.008)
    mane(h,30,(.20,.32),1.,3,3.55,.92,(.05,.14,.75,1.10),.35,blow=1.);h.ear((-1.72,3.25,1.17),(-1.75,3.44,1.20),(-.5,.1,1.),.046);h.ear((-1.52,3.28,1.30),(-1.565,3.48,1.40),(.35,.1,1.),.046);forelock(h,.55,5,13)
    # cheek strap of the bridle
    q=h.at([(-1.0,7.9,2.75),(-1.02,7.2,2.75),(-.98,6.6,2.95),(-.93,6.1,3.35)]);c.score(q,.012,.008,ridge=True)
    harness(h,(-1,1),dict.fromkeys((-1,1),[(1.38,.54),(1.03,.17),(.90,.03),(.78,-.10)]))
    h.trail(-1,[(.66,-.27),(.61,-.42),(.62,-.58),(.75,-.74)],(-1.32,.925,-.87));h.trail(1,[(.66,-.27),(.66,-.42)],(-.76,.90,-.62))
    tail(h,(-1.19,1.10,-.36),[[(-1.24,1.357,-.613),(-1.314,1.489,-.78),(-1.374,1.525,-.974),(-1.389,1.478,-1.181),(-1.405,1.378,-1.389),(-1.42,1.291,-1.589)],[(-1.24,1.327,-.614),(-1.314,1.442,-.813),(-1.374,1.463,-1.008),(-1.389,1.368,-1.164),(-1.405,1.271,-1.27),(-1.42,1.212,-1.494)],[(-1.24,1.297,-.614),(-1.314,1.401,-.797),(-1.374,1.409,-.967),(-1.389,1.306,-1.081),(-1.405,1.175,-1.121),(-1.42,1.079,-1.226)],[(-1.24,1.267,-.615),(-1.333,1.337,-.771),(-1.382,1.296,-.905),(-1.401,1.201,-.984),(-1.42,1.08,-.997)],[(-1.24,1.23,-.616),(-1.333,1.245,-.724),(-1.382,1.187,-.841),(-1.401,1.118,-.895),(-1.42,1.021,-.88)]],64,4,(.020,.030))
    return h
def h2(cell):
    h=Horse('H2',cell,((.35,0,-.95),(2.10,3.70,2.75)));c=h.calm();h.slim([(0,8.2,1.7),(0,7.3,.95),(0,6.4,.88),(0,5.4,.75),(0,4.4,.45),(0,3.3,.1)],[.0,.05,.07,.06,.04,.0]);h.slim([(0,6.7,3.0),(0,5.8,2.95),(0,5.0,3.15),(0,4.2,3.6),(0,3.2,4.1)],[.02,.07,.09,.06,.0],.26)
    for x in(-.80,.80):h.eye(x)
    for x in(-.52,.52):h.nostril(x)
    c.crisp(.9,.030,.008)
    mane(h,28,(.34,.50),1.25,8,3.45,1.12,(.10,.45,1.25,1.35));h.ear((1.00,3.52,1.24),(.95,3.60,1.03),(-1.,.0,-.1),.046);h.ear((1.22,3.53,1.20),(1.29,3.59,1.00),(1.,.0,-.1),.046);forelock(h,-.2,6,11,.8)
    harness(h,(-1,1),dict.fromkeys((-1,1),[(1.47,.84),(1.19,.51),(.84,.18),(.69,0.)]))
    h.trail(1,[(.62,-.16),(.60,-.34),(.655,-.52),(.77,-.70)],(1.31,.925,-.87));h.trail(-1,[(.62,-.16),(.66,-.36)],(.60,.90,-.62))
    tail(h,(1.0,1.20,.05),[[(1.06,1.56,-.34),(1.14,1.50,-.62),(1.22,1.36,-.82)],[(1.14,1.52,-.34),(1.27,1.42,-.58),(1.34,1.22,-.76)],[(1.16,1.44,-.34),(1.30,1.28,-.50),(1.33,1.05,-.62)],[(1.14,1.36,-.32),(1.25,1.14,-.42),(1.26,.88,-.46)],[(1.10,1.30,-.26),(1.18,1.05,-.34),(1.18,.76,-.38)]],52,7,(.020,.031))
    return h
if __name__=='__main__':
    import time;T0=time.time();k=sys.argv[1];cell=float(sys.argv[3]) if len(sys.argv)>3 else .0095;h=(h1 if k=='1' else h2)(cell);c=h.c;c.crisp(.7,.016,.005);c.floor(0.);
    from scipy.ndimage import label;q,n=label(c.F<0);z=np.bincount(q.ravel());z[0]=0;c.F=np.where((q>0)&(q!=z.argmax()),.02,c.F).astype(np.float32)  # loose crumbs
    np.savez(W+'k'+k+'.npz',F=c.F.astype(np.float16),lo=c.lo,c=c.c)
    if 'only' in sys.argv:sys.exit()
    e=[(tuple(map(float,h.at([[0,7.2,4.1]])[0])),.30,1.7)];m=c.mesh(22000,.35,focus=e);save('boudh'+k,m,sys.argv[2],.022);print(c.F.shape,len(m['f']),time.time()-T0)
