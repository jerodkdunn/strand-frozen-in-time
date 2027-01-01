"""trees_core.py: the first piece's trees from data/trees.json -> dist/core.json"""
import json,math,shapely,numpy as np
from shapely.geometry import *
from shapely.ops import unary_union,nearest_points
D=json.load(open('dist/core.json'));pg=lambda p:Polygon(np.array(p).reshape(-1,2)/100).buffer(0)
S=unary_union([pg(b['p']) for b in D['b']]);R=unary_union([Polygon(np.array(p[0]).reshape(-1,2)/100,[np.array(h).reshape(-1,2)/100 for h in p[1:] if len(h)>5]).buffer(0) for p in D['road']]);V=np.array(D['g']['v']).reshape(-1,3)/100;I=np.array(D['g']['i']).reshape(-1,3);G=unary_union(shapely.buffer(shapely.polygons(np.concatenate([V[I][:,:,:2],V[I][:,:1,:2]],1)),.01)).buffer(-.4)
for g in(S,R,G):shapely.prepare(g)
G2=G.buffer(2.5);shapely.prepare(G2);BX=G2.bounds;T=[];H=[];mv=lo=0
NO=json.load(open('data/fix.json'))['notree']
for x,y,k,w,h,src in json.load(open('data/trees.json')):
    p=Point(x,y)
    if any(math.hypot(x-a,y-b)<r for a,b,r in NO):continue
    if not(BX[0]<x<BX[2] and BX[1]<y<BX[3]) or not G2.contains(p):continue
    if not src and (S.distance(p)<2.2 or R.contains(p)):continue
    if S.contains(p) or S.distance(p)<.35:
        b=nearest_points(S.boundary,p)[0];d=b.distance(p);i=S.contains(p)
        if i and d>3.5:lo+=1;continue
        u=(b.x-p.x,b.y-p.y) if i else (p.x-b.x,p.y-b.y);m=math.hypot(*u) or 1;p=Point(b.x+u[0]/m*.6,b.y+u[1]/m*.6);mv+=1
        if S.contains(p):lo+=1;continue
    if R.contains(p):
        b=nearest_points(R.boundary,p)[0];d=b.distance(p)
        if d>3.5:lo+=1;continue
        p=Point(b.x+(b.x-p.x)/(d or 1)*.55,b.y+(b.y-p.y)/(d or 1)*.55);mv+=1
        if R.contains(p) or S.contains(p):lo+=1;continue
    if not G.contains(p) or any(abs(t[0]-p.x)<1.5 and abs(t[1]-p.y)<1.5 for t in T):continue
    T.append([round(p.x,2),round(p.y,2)]);H.append(int(round(h*10))+1000*k+100000*int(round(w*10)))
print('core trees',len(D['pt']['tree']),'->',len(T),'moved',mv,'left out',lo);D['pt']['tree']=T;D['th']=H;json.dump(D,open('dist/core.json','w'),separators=(',',':'))
