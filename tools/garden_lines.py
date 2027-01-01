# data/garden.json out of the traced lines (argv 1) and their wall colours (argv 2): [3, points, wall height, rail top, hedge top (dm), [r,g,b], material, bits]
import json,sys,collections,numpy as np
from shapely.geometry import LineString
L=json.load(open(sys.argv[1]));W=json.load(open(sys.argv[2]));O=[];S=collections.Counter()
def med(a,n=5):
    a=np.array(a,float);p=np.pad(a,n//2,mode='edge');return np.array([np.median(p[i:i+n]) for i in range(len(a))])
def runs(k,d,mn=1.6):
    """stretches of one kind, the slivers given to their neighbours"""
    R=[]
    for i,v in enumerate(k):
        if R and R[-1][2]==v:R[-1][1]=i
        else:R.append([i,i,v])
    while len(R)>1:
        j=min(range(len(R)),key=lambda j:d[R[j][1]]-d[R[j][0]])
        if d[R[j][1]]-d[R[j][0]]>=mn:break
        nb=[q for q in(j-1,j+1) if 0<=q<len(R)];q=max(nb,key=lambda q:R[q][1]-R[q][0]);R[q][0]=min(R[q][0],R[j][0]);R[q][1]=max(R[q][1],R[j][1]);R.pop(j)
        o=[R[0]]
        for r in R[1:]:
            if r[2]==o[-1][2]:o[-1][1]=r[1]
            else:o.append(r)
        R=o
    return R
def colour(n):
    c=[]
    for r in W.get(str(n),[]):
        q=np.array(r[:3]);g=np.mean(r[3:6]);k=np.clip(122/g,.75,2.3) if g>12 else 1.3;c.append(q*k)
    if not c:return None
    c=np.median(c,0).clip(28,232);m=c.mean()
    if c[2]>c[0]:c=m*np.array([1.02,1,.96]) # the blue of open shade, not paint
    m=c.mean();w=(c[0]-c[2])/m
    if w>.26 and m<165:return'b',c
    return('s',c) if m>120 else('t',c)
for n,q in enumerate(L):
    p=np.array(q['p']);
    if len(p)<3:continue
    d=np.r_[0,np.cumsum(np.hypot(*np.diff(p,axis=0).T))];hw,hf,hv,fr,fv=[med(q[k]) for k in('hw','hf','hv','fr','fv')]
    wall=(fr>.5)&(hw>.22);rail=(hf>.6)&(~wall|(hf>hw+.3));hed=(fv>np.where(rail,.85,.5))&(hv>.8)&(hv<3.3);kind=wall*1+hed*2+rail*4
    col=colour(n) or('b',np.array([150,122,88.]));R=[r for r in runs(list(kind),d) if d[r[1]]-d[r[0]]>1.2]
    for a,b,k in R:
        if not k:continue
        e=b if b==len(p)-1 else b+1;s=slice(a,b+1);h=min(3.2,float(np.median(hw[s]))) if k&1 else 0;f=float(np.median(hf[s])) if k&4 else 0;v=float(np.median(hv[s])) if k&2 else 0
        if v:v=min(v,max(h,f,1.1)+.35,2.3)
        f=min(f,h+1.9,3.4) if k&1 else min(f,2.6)
        if not k&1 and k&4 and np.median(hw[s])>.12:h=round(min(.4,float(np.median(hw[s]))),1)
        g=LineString(p[a:e+1]).simplify(.09)
        if g.length<1.2:continue
        N=int(np.ceil(g.length/24))
        for i in range(N):
            c=[g.interpolate(g.length*i/N)]+[__import__('shapely').Point(x) for x in g.coords if g.length*i/N+.3<g.project(__import__('shapely').Point(x))<g.length*(i+1)/N-.3]+[g.interpolate(g.length*(i+1)/N)]
            bits=(1 if i==0 else 0)|(2 if i==N-1 else 0) if k&1 and h<2.2 and h>.45 else 0
            O.append([3,[[round(z.x,2),round(z.y,2)] for z in c],round(h*10),round(f*10),round(v*10),[int(x) for x in col[1]],col[0],bits])
        S[k]+=g.length
json.dump(O,open('data/garden.json','w'),separators=(',',':'));print(len(O),{k:round(v) for k,v in S.items()},collections.Counter(o[6] for o in O if o[2]>4))
