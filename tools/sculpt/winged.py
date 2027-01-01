# The Winged Figure of 1963 on the Holles Street wall: two thin curved sheets, traced as edges in eight photographs and solved as space curves (tools/figcurves.py).
# Each sheet is a surface over a plane (right: out-from-wall over along-wall; left: along-wall over out-from-wall), cut to its outline and openings, given a thickness with a raised rim.
# python winged.py <step> -> out/winged_<step>.json (wall metres: s along Holles Street, d out from the survey line, z above sea level)
import sys,json,numpy as np
from scipy.spatial import Delaunay,cKDTree
from scipy.interpolate import PchipInterpolator,CubicSpline
CUT=34.03
def cv(rows):r=np.array(sorted(rows));return lambda z:np.array([PchipInterpolator(r[:,0],r[:,i],extrapolate=True)(z) for i in range(1,r.shape[1])]).T
# edges: z, s, d
A=cv([(40.12,3.66,-.13),(39.75,3.56,-.06),(39.25,3.43,.06),(38.75,3.29,.18),(38.25,3.13,.31),(37.75,3.02,.41),(37.25,2.985,.47),(36.75,3.03,.49),(36.25,3.14,.45),(35.75,3.27,.39),(35.25,3.38,.33),(34.75,3.48,.27),(34.25,3.60,.19),(33.9,3.67,.15)])
Bc=cv([(40.12,3.67,-.14),(39.9,3.70,-.30),(39.75,3.70,-.35),(39.25,3.69,-.40),(38.75,3.67,-.44),(38.25,3.66,-.49),(37.75,3.65,-.56),(37.25,3.64,-.62),(36.75,3.63,-.64),(36.25,3.67,-.61),(35.75,3.78,-.55),(35.25,3.83,-.46),(34.75,3.81,-.36),(34.25,3.76,-.26),(33.9,3.74,-.20)])
R=cv([(40.2,4.81,.81),(39.75,4.93,.75),(39.25,5.06,.67),(38.75,5.19,.59),(38.25,5.31,.53),(37.75,5.42,.47),(37.25,5.50,.41),(36.75,5.52,.35),(36.25,5.47,.28),(35.75,5.36,.18),(35.25,5.20,.08),(34.75,5.03,-.01),(34.25,4.88,-.08),(33.9,4.78,-.11)])
L=cv([(40.2,4.60,.48),(39.75,4.60,.39),(39.25,4.64,.24),(38.75,4.67,.10),(38.25,4.67,-.03),(37.9,4.58,-.10),(37.6,4.44,-.16)])
N=cv([(37.6,4.86,-.08),(37.25,4.92,-.20),(36.75,4.90,-.25),(36.25,4.88,-.27),(35.75,4.85,-.28),(35.25,4.76,-.28),(34.75,4.68,-.27),(34.25,4.60,-.26),(33.9,4.54,-.25)])
M=cv([(37.6,4.35,-.24),(37.25,4.35,-.36),(36.75,4.35,-.43),(36.25,4.33,-.45),(35.75,4.33,-.45),(35.25,4.36,-.42),(34.75,4.34,-.36),(34.25,4.34,-.33),(33.9,4.34,-.31)])
def right_d(s,z): # d of the right sheet at s,z
    zz=np.clip(z,33.9,40.2);o=np.empty(len(s));lo=zz<=37.6
    for i in range(len(s)):
        q=zz[i]
        if q<=37.6:P=np.array([Bc(q),M(q),N(q),R(q)])
        else:
            l,r=L(q),R(q);t=np.clip((q-37.6)/1.2,0,1);k=.07*t*min(1,(r[0]-l[0])/.6);n0=(l+r)/2+np.array([.7,-.7])*k
            # below 38.8 the section still remembers the hollow of the waist
            w=np.array([Bc(37.6),M(37.6),N(37.6),R(37.6)]);e=l+(w[0]-w[1])*.8;P=np.array([e,l,n0*t+(1-t)*(w[2]+(l-w[1]+r-w[3])/2),r])
        P=P[np.argsort(P[:,0])];o[i]=CubicSpline(P[:,0],P[:,1],bc_type='natural')(s[i])
    return o
def left_s(d,z):
    zz=np.clip(z,33.9,40.12);a,b=A(zz),Bc(zz);w=np.maximum(np.hypot(*(a-b).T),1e-3);f=(d-b[:,1])/np.where(abs(a[:,1]-b[:,1])<1e-3,1e-3,a[:,1]-b[:,1])
    bow=np.interp(zz,[34,35.5,37,38.5,40],[.13,.15,.13,.08,.02])*np.minimum(1,w/.5)
    return b[:,0]+(a[:,0]-b[:,0])*f-bow*4*f*(1-f)
def spl(P,n,closed=True):
    P=np.array(P,float);Q=np.r_[P,P[:1]] if closed else P;t=np.r_[0,np.cumsum(np.hypot(*np.diff(Q,axis=0).T))]
    c=CubicSpline(t,Q,bc_type='periodic' if closed else 'natural');return c(np.linspace(0,t[-1],n,endpoint=not closed))
HOLER=[(5.05,37.97),(5.15,37.91),(5.22,37.70),(5.245,37.35),(5.245,37.0),(5.235,36.5),(5.17,36.05),(5.08,35.75),(4.97,35.70),(4.90,35.95),(4.885,36.4),(4.895,36.9),(4.91,37.35),(4.95,37.75)]
HOLEL=[(-.10,37.42),(.03,37.45),(.11,37.30),(.135,36.95),(.13,36.45),(.07,36.20),(-.10,36.08),(-.33,36.02),(-.46,36.18),(-.52,36.60),(-.47,37.00),(-.32,37.28)]
def outline_right():
    z=np.linspace(CUT,40.17,60);r=np.c_[R(z)[:,0],z]
    l=np.array([40.17,39.7,39.25,38.75,38.35,38.05,37.87]);l=np.c_[L(l)[:,0],l]
    web=[(4.47,37.72),(4.34,37.60),(4.13,37.53),(3.9,37.54),(3.70,37.66)]
    b=np.array([37.45,36.9,36.5,36.2]);b=np.c_[Bc(b)[:,0]+.01,b]
    arch=[(3.76,36.02),(3.92,36.0),(4.10,35.88),(4.25,35.65),(4.34,35.3),(4.37,34.9),(4.38,34.4),(4.39,CUT)]
    ins=spl(np.r_[l,web],60,False);ar=spl(arch,40,False)
    return [r,ins,b,ar]
def outline_left():
    z=np.linspace(CUT,40.10,70);return [np.c_[A(z)[:,1],z],np.c_[Bc(z)[:,1],z][::-1]]
def dense(segs,h):
    P=np.concatenate(segs);P=np.r_[P,P[:1]];o=[]
    for a,b in zip(P[:-1],P[1:]):
        n=max(1,int(round(np.hypot(*(b-a))/h)));o+= [a+(b-a)*i/n for i in range(n)]
    return thin(np.array(o),h)
def thin(P,h):
    o=[P[0]]
    for i in range(1,len(P)):
        p,q=P[i],P[(i+1)%len(P)];u,v=p-P[i-1],q-p;turn=abs(u[0]*v[1]-u[1]*v[0])/(np.hypot(*u)*np.hypot(*v)+1e-9)
        if np.hypot(*(p-o[-1]))>h*.8 or turn>.5:o.append(p)
    return np.array(o)
def inside(P,poly):
    x,y=P.T;c=np.zeros(len(P),bool);j=len(poly)-1
    for i in range(len(poly)):
        (a,b),(e,f)=poly[i],poly[j];m=(b>y)!=(f>y)
        with np.errstate(divide='ignore',invalid='ignore'):c^=m&(x<(e-a)*(y-b)/(f-b)+a)
        j=i
    return c
def sheet(segs,hole,fun,axis,h,T=.052,rim=.035,rw=.07):
    O=dense(segs,h);H=dense([spl(hole,80)],h);X,Y=np.meshgrid(np.arange(O[:,0].min(),O[:,0].max(),h),np.arange(CUT,40.2,h*1.15));X=X+(np.arange(X.shape[0])%2)[:,None]*h/2;G=np.c_[X.ravel(),Y.ravel()]
    kt=cKDTree(np.r_[O,H]);G=G[inside(G,O)&~inside(G,H)];G=G[kt.query(G)[0]>h*.6]
    # a second line just inside every edge carries the inner lip of the raised rim
    def off(P,sg):
        a=np.roll(P,1,0);b=np.roll(P,-1,0);t=b-a;t/=np.hypot(*t.T)[:,None];n=np.c_[t[:,1],-t[:,0]]*sg;q=P+n*rw;return q
    def area(P):x,y=P.T;return .5*np.sum(x*np.roll(y,-1)-y*np.roll(x,-1))
    lips=np.r_[off(O,-1 if area(O)>0 else 1),off(H,1 if area(H)>0 else -1)]
    k2=cKDTree(np.r_[O,H]);dd=k2.query(lips)[0];lips=lips[(dd>rw*.8)&inside(lips,O)&~inside(lips,H)];tl=cKDTree(lips);G=G[(tl.query(G)[0]>h*.55)&(k2.query(G)[0]>rw)]
    P=np.r_[O,H,lips,G];no,nh=len(O),len(H);t=Delaunay(P).simplices;c=P[t].mean(1);t=t[inside(c,O)&~inside(c,H)]
    def S(p):v=fun(p[:,0],p[:,1]);return np.c_[p[:,0],v,p[:,1]] if axis=='s' else np.c_[v,p[:,0],p[:,1]]
    V=S(P);e=.01;du=S(P+[e,0])-S(P-[e,0]);dv=S(P+[0,e])-S(P-[0,e]);n=np.cross(du,dv);n/=np.linalg.norm(n,axis=1)[:,None]
    a=np.cross(V[t[:,1]]-V[t[:,0]],V[t[:,2]]-V[t[:,0]]);f=(a*n[t[:,0]]).sum(1)<0;t[f]=t[f][:,::-1]
    dist=k2.query(P)[0];th=np.where(dist<rw*.5,T/2+rim/2,T/2);o=dict(V=[],N=[],F=[],k=[]);m=0
    def add(v,nn,f,k):
        nonlocal m;o['V'].append(v);o['N'].append(nn);o['F'].append(f+m);o['k'].append(np.full(len(v),k));m+=len(v)
    lipi=np.zeros(len(P),bool);lipi[no+nh:no+nh+len(lips)]=True
    for sg in(1,-1):
        add(V+n*(th*sg)[:,None],n*sg,t if sg>0 else t[:,::-1],0)
    # rims: boundary edges
    E={}
    for q in t:
        for i in range(3):a,b=int(q[i]),int(q[(i+1)%3]);E[(a,b)]=E.get((a,b),0)+1
    be=[(a,b) for a,b in E if (b,a) not in E]
    rv=[];rn=[];rf=[]
    for a,b in be:
        pa,pb=V[a],V[b];w=np.cross(pb-pa,(n[a]+n[b])/2);w/=np.linalg.norm(w)+1e-9;k=len(rv)
        rv+=[pa+n[a]*th[a],pa-n[a]*th[a],pb-n[b]*th[b],pb+n[b]*th[b]];rn+=[w]*4;rf+=[(k,k+1,k+2),(k,k+2,k+3)]
    add(np.array(rv),np.array(rn),np.array(rf),1)
    return {k:np.concatenate(v) for k,v in o.items()},(O,H,S)
def build(h):
    r,ro=sheet(outline_right(),HOLER,right_d,'s',h);l,lo=sheet(outline_left(),HOLEL,lambda d,z:left_s(d,z),'d',h);return r,l,ro,lo
def ao(V,N,F,VV,n=48):
    rng=np.random.default_rng(3);u=rng.normal(size=(n,3));u/=np.linalg.norm(u,axis=1)[:,None];T=VV[F];a=T[:,0];e1=T[:,1]-a;e2=T[:,2]-a;out=np.zeros(len(V))
    for i in range(len(V)):
        d=u*np.where(u@N[i]<0,-1,1)[:,None]*1.0;d=d+N[i]*.9;d/=np.linalg.norm(d,axis=1)[:,None];o=V[i]+N[i]*.012
        p=np.cross(d[:,None],e2[None]);q=(p*e1).sum(-1);tv=o-a;with_=np.where(abs(q)<1e-9,1e-9,q);U=(p*tv).sum(-1)/with_;Q=np.cross(tv,e1);W=(d@Q.T)/with_;t=(Q*e2).sum(-1)/with_
        hit=((U>=0)&(W>=0)&(U+W<=1)&(t>1e-3)&(t<2.5)).any(1);wall=(d[:,1]<0)&((-.65-o[1])/np.minimum(d[:,1],-1e-6)<2.5);out[i]=1-.85*(hit|wall).mean()
    return out
if __name__=='__main__':
    h=float(sys.argv[1]);r,l,_,_=build(h);V=np.r_[r['V'],l['V']];N=np.r_[r['N'],l['N']];F=np.r_[r['F'],l['F']+len(r['V'])]
    print('verts',len(V),'tris',len(F));json.dump(dict(V=V.round(4).tolist(),N=N.round(3).tolist(),F=F.tolist(),n=[len(r['F']),len(l['F'])]),open(f'out/winged_{sys.argv[1]}.json','w'))
