import os
"""Poses the upright horse on its bones: the trunk rigid, the neck a chain, each leg a string of bones led to points measured in the photographs."""
import numpy as np,json,math
from rearing2 import J,unit,W
from rearing import turn
S=.206
def sm(x,a,b):t=np.clip((x-a)/(b-a),0,1);return t*t*(3-2*t)
def rv(v):from scipy.spatial.transform import Rotation as Q;return Q.from_rotvec(np.asarray(v,float)).as_matrix()
def seg(v,a,b):d=b-a;L=np.linalg.norm(d);d=d/L;t=(v-a)@d;q=np.linalg.norm(v-a-np.clip(t,0,L)[:,None]*d,axis=1);return t,q,L
NB=np.array([[0,1.9,2.6],[0,3.4,2.35],[0,4.9,2.05],[0,6.2,1.95],[0,7.1,2.2]],float)   # neck joints, the last where the skull turns
class Rig:
    def __init__(s,v,f=None):
        """weights are worked out on a light copy, evened out over its surface and carried to the full mesh"""
        if f is None:s.raw(v);s.even(v,s.F0 if hasattr(s,'F0') else None);return
        import fast_simplification as fs
        from scipy.spatial import cKDTree
        a,b=fs.simplify(v.astype(np.float32),f.astype(np.uint32),1-min(.99,40000/len(f)));a=a.astype(float);s.raw(a);s.even(a,b);d,i=cKDTree(a).query(v,k=6,workers=2);w=1/(d+.01)**2;w/=w.sum(1,keepdims=True);m=lambda x:(x[i]*w).sum(1);s.neck=[m(x) for x in s.neck];s.legs={k:(j,[m(x) for x in q]) for k,(j,q) in s.legs.items()};s.v=v
    def even(s,v,f):
        if f is None:return
        from scipy.sparse import coo_matrix,diags
        e=np.vstack([f[:,[0,1]],f[:,[1,2]],f[:,[2,0]]]).astype(int);n=len(v);A=coo_matrix((np.ones(len(e)*2),(np.r_[e[:,0],e[:,1]],np.r_[e[:,1],e[:,0]])),(n,n)).tocsr();A.data[:]=1;D=diags(1/np.maximum(np.asarray(A.sum(1)).ravel(),1))@A
        def g(x,k):
            for _ in range(k):x=.5*x+.5*(D@x)
            return x
        s.neck=[g(x.astype(float),14) for x in s.neck];s.legs={k:(j,[g(np.asarray(x,float),14 if i==0 else 6) for i,x in enumerate(q)]) for k,(j,q) in s.legs.items()}
    def raw(s,v):
        s.v=v;x=v[:,0];n=len(v);s.wt={}
        # neck: shares of the bend taken by each joint
        b=lambda p,q,o,w:sm((v-p)@unit(q),o-w,o+w)
        up=[(0,1,-.15),(0,1,-.15),(0,1,-.1),(0,1,-.05)];front=sm(v[:,2],-.4,1.0)
        s.neck=[b(NB[i],np.array(up[i],float),0,.9)*(front if i<2 else 1)*(v[:,1]>.6) for i in range(4)]
        # skull: everything before a plane through the poll and the throat
        d=(v-np.array([0,6.2,2.75]))@unit(np.array([0,.35,.94]));g=np.maximum(sm(v[:,1],4.5,5.7),sm(v[:,2],3.75,4.05)*(v[:,1]>4));k4=sm(d,-.8,.75)*g*(v[:,1]>3.9)
        s.neck=[np.maximum(w,k4) for w in s.neck]+[k4]
        s.legs={}
        for sd,g in(('L',1),('R',-1)):
            m=np.array([g,1,1.]);k=(x*g>0)
            e,c,f,t=[J[q]*m for q in('elbow','carpus','fetf','toef')];h,st,ho,ff,to=[J[q]*m for q in('hip','stifle','hock','fetl','toe')]
            ta,da,La=seg(v,e,c);w1=k*sm(ta,-.4,.95)*(1-sm(da,.95,1.6))
            far=(v[:,2]>5.2)&(v[:,1]<2.2);w1=np.where(k&far,1,w1)
            tb,_,_=seg(v,c,f);ax=unit(unit(c-e)+unit(f-c));w2=k*far*sm((v-c)@ax,-.35,.35)
            tc,_,_=seg(v,f,t);ax=unit(unit(f-c)+unit(t-f));w3=k*far*sm((v-f)@ax,-.28,.28)
            s.legs['F'+sd]=([e,c,f,t],[w1,w2,w3])
            tt,_,Lt=seg(v,h,st);u=k*sm(tt,-.4,Lt*.9)*sm(-v[:,2],.6,1.7)*sm(np.abs(x),.05,.75)
            ax=unit(unit(st-h)+unit(ho-st));u2=k*sm((v-st)@ax,-.55,.75)*(v[:,2]<-1)*sm(np.abs(x),.25,.7);_,dg,_=seg(v,st,ho);u2=u2*(1-sm(dg,1.2,2.1));u=np.maximum(u,u2)
            ax=unit(unit(ho-st)+unit(ff-ho));u3=k*(v[:,1]<-5.6)*sm((v-ho)@ax,-.42,.42)
            # the heel bone belongs to the foot
            tip=ho+np.array([0,.33,-.9]);u3=np.maximum(u3,k*(1-sm(np.linalg.norm(v-tip,axis=1),.35,.95))*(v[:,1]<-6))
            ax=unit(unit(ff-ho)+unit(to-ff));u4=k*(v[:,1]<-9)*sm((v-ff)@ax,-.45,.45)
            s.legs['H'+sd]=([h,st,ho,ff,to],[u,u2,u3,u4])
    def pose(s,P,v=None,which=None):
        """P: yaw,pitch,roll (degrees), at (world place of the trunk's middle), neck: 5 rotation vectors (degrees, trunk axes), legs: name -> joint targets in the world"""
        idx=slice(None) if which is None else which;v=s.v[idx];a=np.radians(P['ypr']);R=rv([0,a[0],0])@rv([-a[1],0,0])@rv([0,0,a[2]]);c0=np.array([0,-.6,0.]);T=lambda q:(q-c0)@R.T*S+np.array(P['at'])
        o=v.copy();M=[]
        # neck
        A=np.eye(3);t=np.zeros(3);cur=[(np.eye(3),np.zeros(3))]
        piv=list(NB[:4])+[np.array([0,6.6,2.1])];q=v.copy()
        for i in range(5):
            r=rv(np.radians(P['neck'][i]));p=piv[i];pw=A@p+t;A2=A@r;t2=pw-A2@p;cur.append((A2,t2));A,t=A2,t2
        w=[x[idx] for x in s.neck];w=[w[0]]+[np.minimum(w[i],w[i-1]) if i<4 else w[i] for i in range(1,5)];ws=[1-w[0]]+[w[i]-w[i+1] for i in range(4)]+[w[4]];ws=[np.clip(x,0,1) for x in ws];tot=sum(ws);o=sum((x/tot)[:,None]*(v@A.T+t) for x,(A,t) in zip(ws,cur));s.skull=(R@cur[-1][0],T(cur[-1][1][None])[0])
        o=T(o);nk=np.array(P.get('nk',(0,0,0)),float);o=o+(sum(w[:4])/4)[:,None]*nk
        c4=s.skull[1]+0;hc=T((np.array([0,6.6,2.1])@cur[-1][0].T+cur[-1][1])[None])[0]+nk;o=o+(w[4]*(P.get('hs',1.06)-1))[:,None]*(o-hc)
        for name,(jo,wt) in s.legs.items():
            tg=P['legs'].get(name)
            if tg is None:continue
            tg=[None if x is None else np.array(x,float) for x in tg];b0=T(jo[0][None])[0];pr=o;pts=[b0]+tg
            tw=P.get('twist',{}).get(name,[0]*len(wt));B=R*1.
            for i,wi in enumerate(wt):
                if pts[i+1] is None:pts[i+1]=pts[i]+(B@(jo[i+1]-jo[i]))*S
                d=unit(jo[i+1]-jo[i]);L0=np.linalg.norm(jo[i+1]-jo[i]);e=pts[i+1]-pts[i];L1=np.linalg.norm(e);Q=turn(B@d,e/L1)@B;Q=rv(np.radians(tw[i])*e/L1)@Q
                l=v-jo[i];k=(l@d)[:,None];st=L1/(L0*S);last=i==len(wt)-1;loc=l+(0 if last else 1)*(k*d)*(st-1)
                X=loc@Q.T*S+pts[i];wx=wi[idx][:,None];o=o*(1-wx)+X*wx;B=Q
        return o
def load():z=np.load(os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../mesh/src_boudhorse.npz'));return z['v'].astype(float),z['f'].astype(np.int64)
