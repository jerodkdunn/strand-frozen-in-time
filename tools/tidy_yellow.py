# yellow and red lines along the kerbs, drawn again in one clean sweep: where they run and whether single or double comes from the lines already there;
# each then follows the smoothed kerb at a steady distance instead of stepping wherever two photographs disagree.   tidy_yellow.py file.json ...
import json,os,sys,numpy as np
from scipy.spatial import cKDTree
from scipy.ndimage import gaussian_filter1d
from matplotlib.path import Path
st=.5
def ring(w):
    q=np.asarray(w,float).reshape(-1,2)/100
    if np.hypot(*(q[0]-q[-1]))>.01:q=np.vstack([q,q[:1]])
    l=np.r_[0,np.cumsum(np.hypot(*np.diff(q,axis=0).T))]
    if l[-1]<6:return None
    n=max(12,int(l[-1]/st));s=np.linspace(0,l[-1],n,endpoint=False);return np.c_[np.interp(s,l,q[:,0]),np.interp(s,l,q[:,1])]
def dense(q,step=.25):
    l=np.r_[0,np.cumsum(np.hypot(*np.diff(q,axis=0).T))]
    if l[-1]<.05:return q[:1]
    s=np.arange(0,l[-1]+1e-6,step);return np.c_[np.interp(s,l,q[:,0]),np.interp(s,l,q[:,1])]
def runs(m):
    """stretches of a closed row that are true: (start, length)"""
    n=len(m)
    if m.all():return[(0,n)]
    if not m.any():return[]
    a=int(np.flatnonzero(~m)[0]);r=np.roll(m,-a);o=[];i=0
    while i<n:
        if r[i]:
            j=i
            while j<n and r[j]:j+=1
            o.append(((i+a)%n,j-i));i=j
        else:i+=1
    return o
def fill(m,k):
    for s,l in runs(~m):
        if l<=k and l<len(m):m[np.arange(s,s+l)%len(m)]=True
def drop(m,k):
    for s,l in runs(m):
        if l<k:m[np.arange(s,s+l)%len(m)]=False
def crossings(D,S,N):
    """kerb points at the mouth of a crossing: between its two rows of studs, carried on to the kerb. No waiting lines are painted there."""
    Q=[(np.asarray(c,float).reshape(-1,2)[[0,-1]]/100) for t,c in D['mk'] if t==2 and len(c)>=4 or t==1 and len(c)>=4];K=[t for t,c in D['mk'] if t==2 and len(c)>=4 or t==1 and len(c)>=4];J=[i for i,q in enumerate(Q) if (np.hypot(*(q[1]-q[0]))>2.2 if K[i]==2 else 4<np.hypot(*(q[1]-q[0]))<16)];Q=[Q[i] for i in J];K=[K[i] for i in J];C=[q.mean(0) for q in Q];o=[np.zeros(len(s),bool) for s in S];P=[s+n*.4 for s,n in zip(S,N)]
    for x,y,r in json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'../data/no_yellow.json'))): # corners seen bare in the photographs
        for m,p in zip(o,P):m|=np.hypot(p[:,0]-x,p[:,1]-y)<r
    for i,a in enumerate(Q):
        d=a[1]-a[0];l=np.hypot(*d);d/=l;n=np.array([-d[1],d[0]])
        for j in range(i+1,len(Q)):
            b=Q[j]
            if K[j]!=K[i] or np.hypot(*(C[i]-C[j]))>14:continue
            e=b[1]-b[0];e/=np.hypot(*e)
            if abs(d@e)<.96:continue
            g=(b-a[0])@n;h=(b-a[0])@d;w=g.mean()
            if not 1.9<abs(w)<7.5 or min(h.max(),l)-max(h.min(),0)<.5*min(l,np.ptp(h)):continue
            u0,u1=min(0,h.min())-1.7,max(l,h.max())+1.7;lo,hi=min(0,w)-.25,max(0,w)+.25
            for m,p,nn in zip(o,P,N):
                u,v=(p-a[0])@d,(p-a[0])@n;m|=(u>u0)&(u<u1)&(v>lo)&(v<hi)&(np.abs(nn@d)>.5)
    return o
def tidy(D):
    R=[];D['mk']=[m for m in D['mk'] if m[0]!=25];SEED=np.array(json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'../data/kerb_ticks.json'))))
    ts=cKDTree(SEED[:,:2])
    for P in D['road']:
        for k,w in enumerate(P):
            q=ring(w)
            if q is None:continue
            A=.5*np.sum(q[:,0]*np.roll(q[:,1],-1)-np.roll(q[:,0],-1)*q[:,1]);R.append(q[::-1] if (A>0)!=(k==0) else q) # road on the left of the walk
    if not R:return 0,0
    S=[np.c_[gaussian_filter1d(q[:,0],2.4,mode='wrap'),gaussian_filter1d(q[:,1],2.4,mode='wrap')] for q in R]
    # keep true corners: where smoothing moves the kerb a good way it is a bend, and the kerb itself is followed
    for q,s in zip(R,S):
        d=np.hypot(*(q-s).T);w=np.clip((d-.22)/.25,0,1)[:,None];s[:]=s*(1-w)+q*w;s[:,0]=gaussian_filter1d(s[:,0],.8,mode='wrap');s[:,1]=gaussian_filter1d(s[:,1],.8,mode='wrap')
    N=[]
    for s in S:
        t=np.roll(s,-1,0)-np.roll(s,1,0);t/=np.maximum(np.hypot(*t.T),1e-6)[:,None];N.append(np.c_[-t[:,1],t[:,0]])
    X=crossings(D,S,N)
    AP,AN=np.vstack(S),np.vstack(N);own=np.concatenate([np.full(len(s),i) for i,s in enumerate(S)]);ix=np.concatenate([np.arange(len(s)) for s in S]);T=cKDTree(AP);mk=[];n0=0;out=[]
    for col in(0,4):
        L=[(i,np.asarray(c,float).reshape(-1,2)/100) for i,(t,c) in enumerate(D['mk']) if t==col];take=set();hit={i:[] for i in range(len(S))}
        for i,q in L:
            p=dense(q);_,j=T.query(p);d=((p-AP[j])*AN[j]).sum(1);ok=(np.abs(d)<1.05)&(d>-.35)
            if ok.mean()>.7:
                take.add(i)
                for a,b in zip(j[ok],d[ok]):hit[own[a]].append((ix[a],b,i))
        if not take:continue
        n0+=len(take)
        for k,h in hit.items():
            if not h:continue
            n=len(S[k]);h=np.array(h);c=h[:,0].astype(int);m=np.zeros(n,bool);m[c]=True;fill(m,5);m&=~X[k];drop(m,6)
            for s0,l in runs(m): # the scrap of kerb on a corner between two crossings is bare too
                if l<14 and l<n and (X[k][(s0-1)%n] or X[k][(s0+l)%n]):m[np.arange(s0,s0+l)%n]=False
            # two lines side by side, or one: how far apart the offsets seen within three metres lie
            lo=np.full(n,np.nan);two=np.zeros(n)
            for a in np.flatnonzero(m):
                w=h[(np.abs((c-a+n/2)%n-n/2)<=5)];per=[np.median(w[w[:,2]==e,1]) for e in set(w[:,2])]
                if per:lo[a]=min(per);two[a]=max(per)-min(per)>.11 and len(per)>1
            tw=gaussian_filter1d(two,8,mode='wrap')>.28*np.maximum(gaussian_filter1d(m.astype(float),8,mode='wrap'),.05);base=.27
            if col==0: # pairs of ticks across the kerbstones every three metres, fifteen metres either way from where the photographs show one
                c_=cKDTree(S[k]);ss=[i for i in ts.query_ball_tree(c_,1.3)];near=[(SEED[i,2],int(c_.query(SEED[i,:2])[1])) for i,g in enumerate(ss) if g];e=np.zeros(n,bool)
                for _,i in near:e[np.arange(i-30,i+31)%n]=True
                e&=m;dl=np.hypot(*(np.roll(S[k],-1,0)-S[k]).T)
                for s0,l in runs(e):
                    I=np.arange(s0,s0+l)%n;L_=np.r_[0,np.cumsum(dl[I])[:-1]];pos={int(a):b for a,b in zip(I,L_)};g=[(h_,pos[i]) for h_,i in near if i in pos]
                    if not g or L_[-1]<2.5:continue
                    a0=max(g)[1]%3
                    for a in np.arange(a0 if a0>.4 else a0+3,L_[-1]-.3,3):
                        for o_ in(-.1,.1):
                            q=np.array([np.interp(a+o_,L_,S[k][I,i]) for i in(0,1)]);v=np.array([np.interp(a+o_,L_,N[k][I,i]) for i in(0,1)]);out.append([25,np.round(np.r_[q+v*.01,q-v*.26]*100).astype(int).tolist()])
            for s0,l in runs(m):
                I=np.arange(s0,s0+l+(1 if l==n else 0))%n
                for off,sel in((base,np.ones(len(I),bool)),(base+.2,tw[I])):
                    e=np.r_[False,sel,False];b=np.flatnonzero(e[1:]&~e[:-1]);z=np.flatnonzero(~e[1:]&e[:-1])
                    for u,v in zip(b,z):
                        if v-u<4:continue
                        q=S[k][I[u:v]]+N[k][I[u:v]]*off
                        # straight where it is straight
                        keep=[0,len(q)-1];stk=[(0,len(q)-1)]
                        while stk:
                            a_,b_=stk.pop()
                            if b_<a_+2:continue
                            dd=q[b_]-q[a_];LL=np.hypot(*dd);w=q[a_+1:b_]-q[a_];er=np.abs(w[:,0]*dd[1]-w[:,1]*dd[0])/LL if LL>1e-6 else np.hypot(*w.T);g=int(er.argmax())
                            if er[g]>.03:g+=a_+1;keep.append(g);stk+=[(a_,g),(g,b_)]
                        out.append([col,np.round(q[sorted(keep)]*100).astype(int).ravel().tolist()])
        D['mk']=[m_ for i,m_ in enumerate(D['mk']) if i not in take]
    D['mk']+=out;return n0,len(out)
if __name__=='__main__':
    for f in sys.argv[1:]:
        t=os.stat(f);D=json.load(open(f));a,b=tidy(D);json.dump(D,open(f,'w'),separators=(',',':'),ensure_ascii=False);os.utime(f,ns=(t.st_atime_ns,t.st_mtime_ns));print(f.split('/')[-1],a,'lines ->',b)
