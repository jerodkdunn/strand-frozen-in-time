"""The sculpture of the Albert Memorial, from real scans by artfletch (CC BY 4.0): the whole monument zenodo.org/records/10307114, the seated Albert
10228067, America 10331945, Europe 10238172; and Asia from Scan the World (CC BY-NC-SA 4.0, zenodo.org/records/21528173), which stays in files of its own.
python albert.py <name>: cleans, seals and cuts one piece and writes mesh/<name>.npz. The scans (glb) are expected in out/scan.
Each scan was laid on the whole monument by least squares (albert_fit.json), so sizes and places agree. Figure space: x east, y up, z south, on the Memorial's own axes."""
from scan import *
from stwscan import pts
import sys,os,json
H=os.path.dirname(os.path.abspath(__file__))+'/../..';SC=H+'/out/scan/';FIT=json.load(open(os.path.dirname(os.path.abspath(__file__))+'/albert_fit.json'));S=6.35;BASE=2.43
def raw(n):
    p=SC+n+'.npz'
    if not os.path.exists(p):v,f,_=glb(SC+n+'.glb');np.savez(p,v=v.astype(np.float32),f=f.astype(np.int32))
    z=np.load(p);return z['v'].astype(float),z['f'].astype(np.int64)
def whole():
    v,f=raw('whole');v=np.stack([(v[:,2]-1.7855)*S,(v[:,0]-.573)*S,(v[:,1]+3.95)*S],1);return np.stack([v[:,0],v[:,2]-.0064*v[:,1],-(v[:,1]+.0064*v[:,2])],1),f     # east, up, south; upright again
def part(v,f,ok):f=f[ok(v[f].mean(1))];u,i=np.unique(f,return_inverse=True);return v[u],i.reshape(-1,3)
def fitted(n):
    v,f=raw(n);v={'america':lambda q:np.stack([-q[:,0],q[:,1],-q[:,2]],1),'albert':lambda q:q}.get(n,lambda q:np.stack([-q[:,2],q[:,1],q[:,0]],1))(v);k=FIT[n];return v@np.array(k['R']).T*k['s']+np.array(k['t']),f
def sealed(v,f,depth=9,fill=.02,least=None,wt=4.):
    P,N=pts(v,f,fill=fill);w=np.ptp(P,axis=0).max()/2**depth*.8;k=np.round(P/w).astype(np.int64);_,i=np.unique(k@np.array([1,100003,100003**2]),return_index=True);P,N=P[i],N[i];print('points',len(P),flush=True);V,F=seal(P,N,depth,wt);return V,biggest(V,F,least=least)
def grid(c):return [x.astype(np.float32) for x in(((np.arange(c.n[0])*c.c+c.lo[0])[:,None,None]),((np.arange(c.n[1])*c.c+c.lo[1])[None,:,None]),((np.arange(c.n[2])*c.c+c.lo[2])[None,None,:]))]
def both(c,*d):
    for x in d:c.F=np.maximum(c.F,x).astype(np.float32)
def turn(v,a):a=math.radians(a);return v@np.array([[math.cos(a),0,-math.sin(a)],[0,1,0],[math.sin(a),0,math.cos(a)]])
def solid(n,at,depth,s):
    v,f=fitted(n)if n!='africa' else whole();v=v-np.array([at[0],BASE,at[1]]);v,f=part(v,f,lambda p:(abs(p[:,0])<2.8)&(abs(p[:,2])<2.8)&(p[:,1]>-.35)&(p[:,1]<5));f=biggest(v,f);V,F=sealed(v,f,depth);print(n,len(V),V.min(0).round(2),V.max(0).round(2),flush=True)
    return (denoise(V,F,s=s-.0035*np.clip((V[:,1]-2.6)/.3,0,1),edge=.45,grain=2.5,log=n) if s else V),F
def group(n,at,depth=9,s=.009,cell=.015,tris=26000,deep=.45):
    V,F=solid(n,at,depth,s);c=clay(V,F,cell,pad=.12);X,Y,Z=grid(c);both(c,abs(X)-2.6,abs(Z)-2.6);both(c,np.where(Y<.13,np.maximum(abs(X),abs(Z))-1.78,-1.));deepen(c,np.float32(1),5.,deep);cut(c,0.);return c.mesh(tris,.3)
def albert():
    v,f=fitted('albert');v=v-np.array([0,12.04,0]);v,f=part(v,f,lambda p:p[:,1]>-.3);f=biggest(v,f);V,F=sealed(v,f,wt=1.2);V=denoise(V,F,s=.021-.011*np.clip((V[:,1]-3.72)/.1,0,1),edge=.4,grain=3.,k=72,it=4,log='albert');c=clay(V,F,.014);print(c.F.shape,V.min(0),V.max(0),flush=True);deepen(c,np.float32(1),8.,.3);cut(c,0.);h=V[V[:,1]>V[:,1].max()-.25].mean(0);print('head',h);return c.mesh(26000,.3,focus=((h[0],h[1]-.2,h[2]),.42,2.2))
def podium(i):
    # one of the four groups over the corners of the podium; turned to face outward along its diagonal
    a=[135,225,315,45][i];v,f=whole();v=turn(v,-(180-a)) if 0 else v;t=math.radians(a);o=np.array([math.sin(t),0,-math.cos(t)]);r=np.array([-o[2],0,o[0]])*-1;q=np.stack([v@np.cross([0,1.,0],o),v[:,1]-8.05,v@o-8.1],1);v,f=part(q,f,lambda p:(abs(p[:,0])<1.35)&(p[:,1]>-.05)&(p[:,1]<4)&(p[:,2]>-1.62)&(p[:,2]<1.75))
    V,F=sealed(v,f,9,.02);print('podium',i,flush=True);print(len(V),V.min(0).round(2),V.max(0).round(2));V=denoise(V,F,s=.012,edge=.4,grain=3.,log=str(i));c=clay(V,F,.0115);X,Y,Z=grid(c);both(c,abs(X)-1.3,abs(Z)-1.66,np.where(Y<.17,np.maximum(abs(X)-.97,np.maximum(Z-1.34,-1.5-Z)),-1.));c.F=np.minimum(c.F,np.maximum(np.maximum(abs(X)-.97,Y-.2),np.maximum(Z-1.34,-1.5-Z))).astype(np.float32);deepen(c,np.float32(1),5.,.6);cut(c,0.);return c.mesh(20000,.25)
def several(parts,box,cell,tris,deep=.6,fill=.02,s=.01,depth=8,close=None):
    """a number of separate pieces in one clay, so they share a file"""
    lo,hi=box;c=Clay(lo,hi,cell,.03);c.F[:]=.1;n=0
    for v,f in parts:
        if len(f)<80:continue
        V,F=sealed(v,f,depth,fill)
        m=(V>v.min(0)-.06).all(1)&(V<v.max(0)+.06).all(1);V=denoise(V,F,s=s,edge=.4,grain=3.,log='part') if s else V
        g=clay(V,F,cell);G=g.F;i=np.round((np.asarray(g.lo)-np.asarray(c.lo))/cell).astype(int);X,Y,Z=grid(g);l,h=v.min(0)-.015,v.max(0)+.015
        for d in(l[0]-X,X-h[0],l[1]-Y,Y-h[1],l[2]-Z,Z-h[2]):G=np.maximum(G,d)
        a=np.maximum(i,0);b=np.minimum(i+np.array(G.shape),np.array(c.F.shape))
        if (b<=a).any():continue
        q=c.F[a[0]:b[0],a[1]:b[1],a[2]:b[2]];c.F[a[0]:b[0],a[1]:b[1],a[2]:b[2]]=np.minimum(q,G[a[0]-i[0]:b[0]-i[0],a[1]-i[1]:b[1]-i[1],a[2]-i[2]:b[2]-i[2]]);n+=1
    print('pieces',n,c.F.shape,flush=True);deepen(c,np.float32(1),4.,deep);return c.mesh(tris,.25)
def corners(h0,h1,d0,d1,w,big=1):
    v,f=whole();P=[]
    for a in(45,135,225,315):
        t=math.radians(a);o=np.array([math.sin(t),0,-math.cos(t)]);r=np.array([o[2],0,-o[0]]);q,g=part(v,f,lambda p:(p[:,1]>h0)&(p[:,1]<h1)&(p@o>d0)&(p@o<d1)&(abs(p@r)<w))
        if big:g=biggest(q,g)
        u=np.unique(g);P.append((q-np.array([0,h0,0]),g));print(a,len(g),q[u].min(0).round(2),q[u].max(0).round(2))
    return P
def sides(h0,h1,d0,d1,w):
    v,f=whole();P=[]
    for a in(0,90,180,270):
        t=math.radians(a);o=np.array([math.sin(t),0,-math.cos(t)]);r=np.array([o[2],0,-o[0]]);q,g=part(v,f,lambda p:(p[:,1]>h0)&(p[:,1]<h1)&(p@o>d0)&(p@o<d1)&(abs(p@r)<w));P.append((q-np.array([0,h0,0]),g));print(a,len(g))
    return P
def one(P,j):
    v,g=P[j];u=np.unique(g);m=(v[u].min(0)+v[u].max(0))/2;return v-np.array([m[0],0,m[2]]),g
def slice_(h0,h1,r,cell,tris):
    v,f=whole();v=v-np.array([0,h0,0]);v,f=part(v,f,lambda p:(p[:,1]>-.1)&(p[:,1]<h1-h0+.1)&(np.hypot(p[:,0],p[:,2])<r));V,F=sealed(v,f,9,.02);V=denoise(V,F,s=.011,edge=.4,grain=3.,log='tier');c=clay(V,F,cell);X,Y,Z=grid(c);deepen(c,np.float32(1),4.,.6);both(c,Y-(h1-h0));cut(c,0.);print(c.F.shape);return c.mesh(tris,.25)
# ---- the Frieze of Parnassus: the podium's plan with the carving standing off it, one quarter to a file
A0,A1=4.77,9.33;AW=.89
def star():
    # middle of the east side round by the north-east arm, and so on: corners of the plan at the back of the relief (east, south)
    k=AW*2**.5;P=[]
    for i in range(4):
        t=i*math.pi/2;R=lambda x,y:(x*math.cos(t)+y*math.sin(t),-x*math.sin(t)+y*math.cos(t))       # quarter turns
        e=A1/2**.5;w=AW/2**.5;P+=[R(A0,0),R(A0,-(A0-k)),R(e+w,-(e-w)),R(e-w,-(e+w)),R(A0-k,-A0)]
    return np.array(P)
def frieze(i):
    v,f=whole();h0,h1=5.42,7.40;P=star();n=len(P);G={};c=Clay((-.3,0,-9.),(9.,h1-h0,.3),.022,.03);X,Y,Z=grid(c);Q=P[[0,1,2,3,4,5]];x=X[:,0,:]+0*Z[:,0,:];z=Z[:,0,:]+0*X[:,0,:];T=turn(v,-90*i) if i else v
    F=np.full(c.F.shape,9.,np.float32);ar=[]
    for j in range(5):
        a,b=Q[j],Q[j+1];L=np.hypot(*(b-a));t=(b-a)/L;m=np.array([-t[1],t[0]]);m=m if m@(a+b)>0 or j==99 else -m
        # which way is out: away from the podium's middle line
        mid=(a+b)/2;m=m if [lambda:mid@m>0][0]() else -m
        s=(T[:,0]-a[0])*t[0]+(T[:,2]-a[1])*t[1];d=(T[:,0]-a[0])*m[0]+(T[:,2]-a[1])*m[1];ok=(s>-.3)&(s<L+.3)&(d>-.25)&(d<.45)&(T[:,1]>h0-.1)&(T[:,1]<h1+.1);g=f[ok[f].all(1)];V=np.stack([s,T[:,1]-h0,d],1)
        # look straight at the face and keep the nearest surface
        px=.011;W,K=int(L/px)+1,int((h1-h0)/px)+1;D=np.full((W,K),-.2);q=V[g];ar_=np.linalg.norm(np.cross(q[:,1]-q[:,0],q[:,2]-q[:,0]),axis=1);k=np.clip(np.ceil(ar_/2/px**2*3),1,500).astype(int);I=np.repeat(np.arange(len(g)),k);r=np.random.default_rng(1).random((len(I),2));o=r.sum(1)>1;r[o]=1-r[o];p=q[I,0]+(q[I,1]-q[I,0])*r[:,:1]+(q[I,2]-q[I,0])*r[:,1:]
        u=np.round(p[:,0]/px).astype(int);w=np.round(p[:,1]/px).astype(int);o=(u>=0)&(u<W)&(w>=0)&(w<K);np.maximum.at(D,(u[o],w[o]),p[o,2]);from scipy.ndimage import median_filter,gaussian_filter,map_coordinates
        D=median_filter(D,3);D=np.clip(D,-.02,.34);D=gaussian_filter(D,.8);D=D+.45*(D-gaussian_filter(D,7));D=np.clip(D,0,.34);ar.append((round(float(np.median(D)),3),round(float(D.max()),3)));G[j]=(a,t,m,L,D,px)
    print('relief median/most',ar)
    # solid: inside the plan grown by the relief of the nearest face
    from matplotlib.path import Path
    poly=np.array([(0,0),*[tuple(p) for p in Q]]);ins=Path(poly).contains_points(np.stack([x.ravel(),z.ravel()],1)).reshape(x.shape);best=np.full(x.shape,9.);pick=np.zeros(x.shape,int);sx=np.zeros(x.shape)
    for j,(a,t,m,L,D,px) in G.items():
        s=(x-a[0])*t[0]+(z-a[1])*t[1];d=(x-a[0])*m[0]+(z-a[1])*m[1];e=np.hypot(d,np.maximum(0,np.maximum(-s,s-L)));k=e<best;best=np.where(k,e,best);pick=np.where(k,j,pick);sx=np.where(k,np.clip(s,0,L),sx)
    sd=np.where(ins,-best,best);y=np.arange(c.n[1])*c.c+c.lo[1]
    for j,(a,t,m,L,D,px) in G.items():
        k=pick==j;h=map_coordinates(D,[np.repeat(sx[k][:,None],len(y),1)/px,np.clip(np.repeat(y[None],k.sum(),0)/px,0,D.shape[1]-1)],order=1,mode='nearest');tmp=F.transpose(0,2,1);tmp[k]=(sd[k][:,None]-h)*.72
    c.F=np.clip(F,-.12,.12);both(c,-Y+.001,Y-(h1-h0-.001),-.235-(sd[:,None,:]+.0) if 0 else -.4-sd[:,None,:],X*-1,Z)
    m=c.mesh(26000,.2,keep=lambda p:np.ones(len(p),bool));return m
def seated():
    # one of the seated women of the Europe group, cut out of the finished group (so bake aleurope first) and turned to face the front
    z=np.load(H+'/mesh/aleurope.npz');e=float(z['c']);lo=np.asarray(z['lo'],float);F=z['F'].astype(np.float32);F=F.transpose(2,1,0)[::-1];lo=np.array([-(lo[2]+(z['F'].shape[2]-1)*e),lo[1],lo[0]]);c=Clay(tuple(lo),tuple(lo+(np.array(F.shape)-1)*e),e,.03);c.F=F.copy();X,Y,Z=grid(c);both(c,-1.5-X,X+.06,.5-Y,Y-2.6,.47-Z,Z-1.64,np.minimum(X+.5,.74-Z));c.lo=c.lo-np.array([-.85,.5,1.0]);from scipy.ndimage import label
    l,n=label(c.F<0);b=np.bincount(l.ravel());b[0]=0;c.F=np.where((l>0)&(l!=b.argmax()),e,c.F).astype(np.float32);return c.mesh(16000,.25)
W0=18.87
RUN=dict(alalbert=albert,alamerica=lambda:group('america',(-W0,-W0)),aleurope=lambda:group('europe',(-W0,W0)),alasia=lambda:group('asia',(W0,W0),s=.004,deep=.3),alafrica=lambda:group('africa',(W0,-W0),9,.016,deep=.6),
 alpod0=lambda:podium(0),alpod1=lambda:podium(1),alpod2=lambda:podium(2),alpod3=lambda:podium(3),alfr0=lambda:frieze(0),alfr1=lambda:frieze(1),alfr2=lambda:frieze(2),alfr3=lambda:frieze(3),
 alcol=lambda:several(corners(12.28,15.0,5.95,7.5,.75),((-5.6,-.05,-5.6),(5.6,2.8,5.6)),.022,22000),alniche=lambda:several(corners(17.95,20.28,5.84,7.0,.41),((-5.2,-.05,-5.2),(5.2,2.5,5.2)),.022,18000),
 altier1=lambda:several(corners(34.45,37.15,1.55,2.7,.42)+sides(34.75,37.55,.62,1.6,.5),((-2.3,-.05,-2.3),(2.3,3.0,2.3)),.014,20000),altier2=lambda:slice_(42.32,44.75,1.6,.0115,18000),altier3=lambda:slice_(45.42,48.1,1.4,.0115,16000),alseat4=lambda:several(corners(31.5,33.0,2.2,3.1,.45),((-2.4,-.05,-2.4),(2.4,1.6,2.4)),.013,9000),
 alprince=lambda:several([one(corners(12.28,15.0,5.95,7.5,.75),1)],((-.9,-.05,-.9),(.9,2.8,.9)),.011,14000),alseated=seated)
if __name__=='__main__':
    os.makedirs(H+'/mesh',exist_ok=True)
    for k in sys.argv[1:]:save(k,RUN[k](),H+'/mesh',.03)
