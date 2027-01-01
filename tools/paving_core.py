# What the walkers' streets of the first piece are laid with, off the street photographs: grey granite slabs round Leicester Square, York flags in the courts off St Martin's Lane; the rest keep their setts. Run any time after cycle_core.py.
import json,os,sys,numpy as np
from shapely.geometry import box,Point,LineString
from shapely.ops import unary_union
os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__))));sys.path.insert(0,'tools')
from streets import City
C=City(box(-640,-60,260,420));nm=lambda S,w:unary_union([g.buffer(w,cap_style=2) for q,g in C.ped+C.road if q.get('n') in S])
cars=unary_union([g.buffer(13) for q,g in C.road if q.get('n') in {'Charing Cross Road','Coventry Street','Shaftesbury Avenue','Orange Street','Whitcomb Street'} and q.get('c')!='pedestrian'])
slab=box(-640,-48,-425,172).union(nm({'Irving Street','Newport Court','Little Newport Street','Leicester Court','Bear Street','Leicester Place','Swiss Court','Cranbourn Street'},9)).difference(nm({'Lisle Street','Gerrard Street'},7));flag=nm({"Cecil Court","St Martin's Court","May's Court"},9)
p=sys.argv[1] if len(sys.argv)>1 else 'dist/core.json';D=json.load(open(p));g=D['g'];V=g['v'];I=g['i'];new={};n=[0,0]
for t in range(0,len(I),3):
    if V[I[t]*3+2] not in(0,2,14):continue
    c=Point(sum(V[I[t+k]*3] for k in range(3))/300,sum(V[I[t+k]*3+1] for k in range(3))/300);k0=V[I[t]*3+2];m=(14 if slab.contains(c) and not(k0==0 and cars.contains(c)) else 0) if k0==0 else 14 if slab.contains(c) else 0 if flag.contains(c) else 2
    if m==V[I[t]*3+2]:continue
    n[m==0]+=1
    for k in range(3):
        i=I[t+k];q=(V[i*3],V[i*3+1],m)
        if q not in new:new[q]=len(V)//3;V.extend(q)
        I[t+k]=new[q]
json.dump(D,open(p,'w'),separators=(',',':'),ensure_ascii=False);print('paving: triangles turned to slabs, flags',n)
