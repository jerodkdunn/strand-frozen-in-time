# For each wall left out because a neighbour hides it: does the survey have such a neighbour, as tall? FIX=1 puts the missing ones back.
import json,sys,os,math,numpy as np
from shapely.geometry import Polygon,Point
from shapely.strtree import STRtree
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import streets
B=streets.L('buildings');B=B if isinstance(B,list) else next(v for v in B.values() if isinstance(v,list));P=[]
for b in B:
    r=[[(q[i],q[i+1]) for i in range(0,len(q)-1,2)] for q in b['p']];P.append(Polygon(r[0],r[1:]).buffer(0))
T=STRtree(P);top=lambda x,y,d,G:max([B[i].get('g',G)+(B[i].get('h') or 9) for i in T.query(Point(x,y).buffer(d),predicate='intersects')],default=-99)
tot=0
for f in sys.argv[1:]:
    D=json.load(open(f));n=0;out=[]
    for b in D['b']:
        if b.get('hero') or 'core' in f and b['i'] in(563,564,565):continue
        p=[(b['p'][i]/100,b['p'][i+1]/100) for i in range(0,len(b['p']),2)];c=Polygon(p).buffer(0).representative_point();me=[B[i]['g'] for i in T.query(c,predicate='intersects') if 'g' in B[i]]
        if not me:continue
        g=min(me);mine=g+b['h']
        for i,a in enumerate(p):
            if b['e'][i]:continue
            q=p[(i+1)%len(p)];l=math.dist(a,q)
            if l<3:continue
            nx,ny=(q[1]-a[1])/l,-(q[0]-a[0])/l;t=sorted(top(a[0]+(q[0]-a[0])*k+nx*1.1,a[1]+(q[1]-a[1])*k+ny*1.1,.5,g) for k in(.12,.31,.5,.69,.88));nb=t[2];claim=min(mine,g+b['nh'][i]);hid=claim-max(nb,g)
            if hid>3.5:
                n+=1;out.append((round(hid*l),b['i'],round((a[0]+q[0])/2),round((a[1]+q[1])/2),round(l,1),round(hid,1)))
                if os.environ.get('FIX'):
                    if nb<g+2.5:b['e'][i]=1;b['nh'][i]=0
                    else:b['nh'][i]=round(nb-g,1)
    tot+=n;out.sort(reverse=True);print(os.path.basename(f),n,out[:6])
    if os.environ.get('FIX') and n:json.dump(D,open(f,'w'),separators=(',',':'))
print('all',tot)
