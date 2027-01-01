# Party walls are judged at their midpoint; where a house steps out past its neighbour (or the neighbour is lower) a strip of that wall is open to view.
# Writes b['gw']=[edge, from, to (dm), cover height (dm above the building's own ground, 0 = down to the ground), ...] in every building of the given files.
#   python3 -I tools/strips.py [file ...]      default: every dist/area-*.json and dist/core.json;  --new: only files not done yet
import json,sys,glob,math,numpy as np,shapely
from shapely.geometry import Polygon
from shapely.strtree import STRtree
ALL=sorted(glob.glob('dist/area-*.json'))+['dist/core.json'];arg=[a for a in sys.argv[1:] if a!='--new'];files=arg or ALL
if '--new' in sys.argv:
    files=[f for f in files if '"gwv":1' not in open(f).read()]
    if not files:sys.exit()
def load(f):return json.load(open(f))
def gh(h,x,y):
    i=min(max((x-h['x0'])/h['d'],0),h['nx']-1.001);j=min(max((y-h['y0'])/h['d'],0),h['ny']-1.001);a=int(i);b=int(j);u=i-a;v=j-b;V=h['v'];n=h['nx']
    return((V[b*n+a]*(1-u)+V[b*n+a+1]*u)*(1-v)+(V[b*n+n+a]*(1-u)+V[b*n+n+a+1]*u)*v)/100
def pts(b):p=b['p'];return[(p[i]/100,p[i+1]/100) for i in range(0,len(p),2)]
def own(b,h):
    p=pts(b);n=len(p);E=[(p[k],p[(k+1)%n],b['e'][k]) for k in range(n)];s=[e for e in E if e[2]==2] or [e for e in E if e[2]==1] or E
    L=sum(math.dist(a,c) for a,c,_ in s) or 1;return sum(gh(h,(a[0]+c[0])/2,(a[1]+c[1])/2)*math.dist(a,c) for a,c,_ in s)/L
G=[];seen=set()
for f in ALL:
    try:D=load(f)
    except Exception:continue
    for b in D['b']:
        k=(b['i'],tuple(b['p'][:4]))
        if k in seen or len(b['p'])<6:continue
        seen.add(k);g=Polygon(pts(b)).buffer(0);shapely.prepare(g);G.append((g,own(b,D['hc'])+b['h']))
T=STRtree([g for g,_ in G]);tot=0;m2=0
for f in files:
    D=load(f);h=D['hc'];c0=tot
    for b in D['b']:
        b.pop('gw',None);p=pts(b);n=len(p)
        if n<3:continue
        gl=None;out=[]
        for k in range(n):
            if b['e'][k] or b['nh'][k]>=99 or b['nh'][k]<2:continue
            a,c=p[k],p[(k+1)%n];l=math.dist(a,c)
            if l<.3:continue
            if gl is None:gl=own(b,h)
            t=((c[0]-a[0])/l,(c[1]-a[1])/l);N=max(3,int(l/.1));s=(np.arange(N)+.5)*l/N;x=a[0]+t[0]*s+t[1]*.45;y=a[1]+t[1]*s-t[0]*.45;cov=np.zeros(N)
            for z in T.query(shapely.linestrings(np.c_[x[[0,-1]],y[[0,-1]]])):
                g,top=G[z];w=shapely.contains_xy(g,x,y);cov[w]=np.maximum(cov[w],max(top-gl,.1))
            lim=min(b['nh'][k]-1,b['h']+.8);op=cov<lim-.6;cov=np.where(op,np.round(np.where(cov>0,np.maximum(cov,.1),0),1),-1)
            i=0
            while i<N:
                j=i
                while j<N and abs(cov[j]-cov[i])<.35 and(cov[j]>0)==(cov[i]>0) and (cov[j]<0)==(cov[i]<0):j+=1
                if cov[i]>=0 and (j-i)*l/N>.18:
                    u,v=i*l/N,j*l/N;out+=[k,round(u*10),round(v*10),round(float(cov[i:j].min())*10)];tot+=1;m2+=(v-u)*(lim-cov[i])
                i=j
        if out:b['gw']=out
    D['gwv']=1;json.dump(D,open(f,'w'),separators=(',',':'),ensure_ascii=False)
    print(f,tot-c0)
print('strips',tot,'m2',round(m2))
