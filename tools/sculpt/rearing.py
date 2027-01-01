"""A rearing horse made from one half of a real one. The scan is Theodor Friedl's Rossbaendiger, Vienna, 1892 (www.noe-3d.at, CC BY 4.0). Its tamer, harness of leaves
and hair hide half of the animal, so the clean half of each part (left of the trunk and legs, right of the neck and head) is taken off, laid into its own
upright frame, mirrored and later posed on bones."""
import numpy as np,sys,math
sys.path.insert(0,'/tmp/s/ag/boudicca/tools/sculpt')
W='/tmp/s/ag/boudicca/out/w/'
def unit(a):a=np.asarray(a,float);return a/np.linalg.norm(a)
# mirror planes (unit normal to its left, offset), found by laying the scan on its own reflection
TR=(unit([.995,.007,-.099]),-.287);HE=(unit([.7030,-.3430,-.6230]),-5.485)
def frame(pl,up,o):
    """rows: left, up, forward; origin on the plane near o"""
    m,d=pl;u=np.asarray(up,float);u=unit(u-m*(u@m));f=np.cross(m,u);o=np.asarray(o,float);o=o-m*(o@m-d);return np.stack([m,u,f]),o
FT=frame(TR,(0,1,0),(0,9,-1.5));FH=frame(HE,(-.35,.80,-.55),(1.0,16.,1.6))
def nrm(V,F):
    n=np.zeros_like(V);t=np.cross(V[F[:,1]]-V[F[:,0]],V[F[:,2]]-V[F[:,0]])
    for i in range(3):np.add.at(n,F[:,i],t)
    return n/(np.linalg.norm(n,axis=1,keepdims=True)+1e-12)
def load():z=np.load(W+'ross0.npz');v=z['v'];f=z['f'];return v,f,nrm(v,f)
def plot(v,f,side,name,s,c,W_,H,marks=()):
    """profile picture in a part's own frame, seen from its left (side 1) or right (-1), with the frame's numbers"""
    from viewm import ras
    from PIL import Image,ImageDraw
    R=np.array([[0,0,-side],[0,1,0],[side,0,0]],float);q=(v-np.array([0,c[1],c[0]]))@R.T;P=np.stack([W_/2+q[:,0]*s,H/2-q[:,1]*s,q[:,2]*s],1);Z=np.full((H,W_),-1e9);I=np.full((H,W_),-1);ras(Z,I,P,f.astype(np.int64),s)
    fn=np.cross(v[f[:,1]]-v[f[:,0]],v[f[:,2]]-v[f[:,0]]);fn/=np.linalg.norm(fn,axis=1,keepdims=True)+1e-12;L=unit([-.5,.7,.6]);sh=np.clip(fn@R.T@L,0,1)*.75+.2;im=Image.fromarray((np.where(I>=0,sh[I],.4)*255).astype(np.uint8)).convert('RGB');d=ImageDraw.Draw(im,'RGBA')
    for g in np.arange(-20,20,.25 if s>300 else .5 if s>90 else 1):
        X=W_/2+(-side*(g-c[0]))*s;Y=H/2-(g-c[1])*s
        if 0<X<W_:d.line([(X,0),(X,H)],fill=(255,255,0,60));d.text((X+2,2),f'{g:g}',fill=(255,60,60))
        if 0<Y<H:d.line([(0,Y),(W_,Y)],fill=(255,255,0,60));d.text((2,Y),f'{g:g}',fill=(255,60,60))
    im.save(name,quality=90)
def inside(z,y,P):
    from matplotlib.path import Path
    return Path(P).contains_points(np.column_stack([z,y]))
def turn(a,b):
    """least rotation that takes unit a to unit b"""
    v=np.cross(a,b);c=float(a@b);K=np.array([[0,-v[2],v[1]],[v[2],0,-v[0]],[-v[1],v[0],0]]);return np.eye(3)+K+K@K/(1+c)
def slerp(R,t):
    from scipy.spatial.transform import Rotation as Q
    return Q.from_rotvec(Q.from_matrix(R).as_rotvec()*t).as_matrix()
# profile outlines (forward, up) of what is worth keeping
TRUNK=[(4.6,2.35),(3.4,2.3),(1.9,2.25),(1.15,2.0),(.62,.75),(0,.0),(-.38,.55),(-.75,1.3),(-1.4,1.0),(-2.0,.62),(-3.3,.2),(-4.6,-1.2),(-5.12,-2.05),(-5.22,-2.9),(-5.15,-4.0),(-4.6,-5.0),(-4.15,-5.75),(-4.2,-6.2),(-4.5,-6.65),(-3.75,-7.05),(-2.5,-6.5),(-1.7,-5.5),(-1.3,-4.5),(-1.1,-3.75),(-.8,-3.65),(.75,-2.75),(2.1,-2.3),(3.4,-1.15),(4.1,-1.35),(5.5,-1.0),(7.6,-1.2),(9.6,-3.5),(11,-3),(11,2),(6,3),(5.2,2)]
NECK=[(4.9,2.45),(3.2,2.55),(2.0,2.5),(2.0,3.6),(1.8,4.2),(1.6,4.6),(1.85,5.2),(1.4,5.8),(1.25,6.5),(1.12,7.1),(1.3,7.8),(1.75,8.35),(2.3,8.52),(2.65,8.3),(2.78,7.8),(2.82,6.6),(2.85,6.0),(3.0,5.3),(3.45,4.6),(4.6,3.3)]
HEAD=[(-1.42,-.02),(-.9,-.06),(-.4,.02),(0,.17),(.24,.24),(.36,.12),(.55,.10),(.78,.10),(1.0,.22),(1.5,.2),(1.4,-1),(1.2,-3.2),(-1.4,-3.2),(-1.2,-1.0),(-1.5,-.5)]
def pieces():
    from scipy.sparse import coo_matrix
    from scipy.sparse.csgraph import connected_components
    v,f,n=load();out={}
    def take(R,o,keep,side):
        p=(v-o)@R.T;q=n@R.T;k=keep(p,q);g=f[k[f].all(1)];A=coo_matrix((np.ones(len(g)*3),(g.ravel(),np.roll(g,1,1).ravel())),(len(v),)*2);_,l=connected_components(A,False);u=np.unique(g);b=np.bincount(l[u]).argmax();u=u[l[u]==b];return p[u],q[u]
    # trunk, left half
    P,N=take(*FT,lambda p,q:(p[:,0]>.0)&inside(p[:,2],p[:,1],TRUNK)&~((p[:,2]>4.2)&(p[:,1]<1.6)&(p[:,0]<.75)&(p[:,2]>5.2)),1);T=(P,N)
    # neck, right half, straightened about its own bent middle surface
    RT,oT=FT;RH,oH=FH;m=RT@RH[0];o1=RT@((np.array([0,.95,-1.15])@RH+oH)-oT);o0=np.array([0,2.2,2.7]);D=turn(np.array([1.,0,0]),m)
    ts=np.linspace(0,1,9);L=np.linalg.norm(o1-o0);d0=np.array([0,.97,-.22]);d1=D@d0;d1=d1-m*(d1@m);H=[(2*t**3-3*t*t+1)*o0+(t**3-2*t*t+t)*d0*L+(-2*t**3+3*t*t)*o1+(t**3-t*t)*d1*L for t in ts]
    H=np.array(H);C=[H[0]]
    for i in range(1,9):
        lat=slerp(D,ts[i-1]*.5+ts[i]*.5)[:,0];e=H[i]-H[i-1];C.append(C[-1]+turn(lat,np.array([1.,0,0]))@(e-lat*(e@lat)))
    C=np.array(C);C[:,0]=0;print('neck mid',H[-1].round(2),'straight',C[-1].round(2),'head lateral in trunk',m.round(2))
    def straight(p,q):
        ax=H[-1]-H[0];s=((p-H[0])@ax)/(ax@ax);w=np.clip(s,0,1)*8;i=np.clip(w.astype(int),0,7);a=(w-i)[:,None];o=np.zeros_like(p);nn=np.zeros_like(p)
        for j in range(9):
            Rj=slerp(D,ts[j]).T;k=np.where(i==j,1-a[:,0],np.where(i+1==j,a[:,0],0))[:,None];o+=k*((p-H[j])@Rj.T+C[j]);nn+=k*(q@Rj.T)
        return o,nn
    def neck(p,q):r,_=straight(p,q);return (r[:,0]<.02)&(p[:,0]<1.2)&inside(p[:,2],p[:,1],NECK)
    P,N=take(RT,oT,neck,-1);P,N=straight(P,N);K=(P*[-1,1,1],N*[-1,1,1])
    P,N=take(RH,oH,lambda p,q:(p[:,0]<.0)&(p[:,0]>-1.3)&inside(p[:,2],p[:,1],HEAD),-1);A=slerp(D,1).T@RT@RH.T;P,N=P@A.T+(A@(-np.array([0,.95,-1.15]))+C[-1]),N@A.T;Hd=(P*[-1,1,1],N*[-1,1,1])
    return T,K,Hd,A,A@(-np.array([0,.95,-1.15]))+C[-1]
def helpers(A,b):
    """places the scan never saw: middle of the back under the mane, crest, forehead"""
    P=[];N=[]
    def head(z,y,x,n):P.append(np.array([x,y,z])@A.T+b);N.append(unit(np.array(n,float)@A.T))
    for x in(0,.18,.36):
        for z,y,n in((1.16,.35,(0,.0,1)),(1.17,.6,(0,.08,1)),(1.12,.85,(0,.25,1)),(1.0,1.1,(0,.5,.9)),(.8,1.32,(0,.8,.6))):head(z-x*x*.55,y,x,(n[0]+x*1.3,n[1],n[2]))
    for z,y,w in((.98,6.3,.30),(.78,5.6,.34),(.50,4.8,.40),(.18,4.0,.46),(-.18,3.25,.52),(-.60,2.55,.58),(-1.05,1.95,.66)):
        for a in np.radians((0,28,56)):P.append(np.array([w*math.sin(a),y-w*.6*(1-math.cos(a)),z+w*(1-math.cos(a))*.9]));N.append(unit([math.sin(a),.42*math.cos(a),-.9*math.cos(a)]))
    return np.array(P),np.array(N)
if __name__=='__main__':
    from scan import seal
    T,K,Hd,A,b=pieces();print('points',len(T[0]),len(K[0]),len(Hd[0]));G=helpers(A,b)
    P=np.vstack([T[0],K[0],Hd[0],G[0]]);N=np.vstack([T[1],K[1],Hd[1],G[1]]);N/=np.linalg.norm(N,axis=1,keepdims=True)
    P2=np.vstack([P,P*[-1,1,1]]);N2=np.vstack([N,N*[-1,1,1]]);v,f=seal(P2,N2,depth=10,weight=6.);print(v.shape,f.shape)
    np.savez(W+'half.npz',P=P2,N=N2,A=A,b=b);np.savez(W+'canon.npz',v=v,f=f);plot(v,f,1,W+'q1.jpg',85,(2.5,1.2),1500,1500);
    def at(p,d,r):k=np.abs((v-p)@unit(d))<.06;q=v[k&(np.linalg.norm(v-p,axis=1)<r)&(v[:,0]>0)];return q.min(0).round(2),q.max(0).round(2)
    for nme,p,d,r in(('gaskin end',(1.2,-6.4,-3.9),(0,-.6,-.8),1.3),('gaskin mid',(1.2,-5.4,-2.9),(0,-.6,-.8),1.3),('elbow',(1.5,-.3,4.2),(0,.2,1),1.4),('carpus',(1.8,.45,7.2),(0,-.3,1),1.),('cannon',(1.8,.0,8.3),(0,-.6,.8),.8),('fetlock',(1.8,-.7,9.2),(0,-.8,.6),.8),('hoof',(1.8,-2,9.8),(0,-1,.2),1.)):print(nme,*at(np.array(p),d,r))
