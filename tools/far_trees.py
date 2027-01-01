"""far_trees.py: the distant stand-ins for trees in dist/city.bin take the real trees of data/trees.json, with their own spread; beyond the list's reach the old scatter stays"""
import struct,json,numpy as np
from shapely.geometry import Polygon,Point,LineString,box
from shapely.ops import unary_union
import shapely
from scipy.spatial import cKDTree
A=json.load(open('dist/areas.json'));b=open('dist/city.bin','rb').read();n,=struct.unpack('<I',b[4:8]);o=12+n*10+4*sum(b[12+i*10] for i in range(n));k,=struct.unpack('<I',b[o:o+4])
T=[struct.unpack('<4h',b[o+4+i*8:o+12+i*8]) for i in range(k)];R=json.load(open('data/trees.json'))
riv=unary_union([Polygon([(p[0][i],p[0][i+1]) for i in range(0,len(p[0]),2)],[[(h[i],h[i+1]) for i in range(0,len(h),2)] for h in p[1:] if len(h)>5]).buffer(0) for p in json.load(open('data/river.json'))]+[LineString(l).buffer(14) for l in([(-150,-1674),(98,-1715.6)],[(-420,-2385),(-205,-2540)],[(-1899,-2692),(-1873,-2925)])]);shapely.prepare(riv)
# which piece stands for a far tree when it is loaded: read from the trees already there
old=np.array([t[:2] for t in T]);own=np.array([t[3] for t in T]);kd=cKDTree(old);core=box(-560,-400,500,340);ID={}
import os
for i,f in enumerate(sorted(f for f in os.listdir('tools/areas') if f.endswith('.json'))):ID[f[:-5]]=i+1
def tile(x,y):
    for i,a in enumerate(A):
        if a['box'][0]<=x<a['box'][2] and a['box'][1]<=y<a['box'][3]:return ID[a['name']]
    return 0
# check the numbering against what was there
ok=sum(1 for t in T[::50] if t[3]==tile(t[0],t[1]));print('numbering agrees',ok,'of',len(T[::50]))
q=[];P=[r for r in R if not core.contains(Point(r[0],r[1])) and not riv.contains(Point(r[0],r[1])) and -7900<r[0]<2200]
for x,y,K,w,h,src in P:
    if h<3.5 or w<2.5 or (w<6 if tile(x,y)==0 else w<3.5 and h<7):continue
    q.append((round(x),round(y),round(h*4)+256*min(120,round(w*4)),tile(x,y)))
kt=cKDTree(np.array([t[:2] for t in q]))
bx=[min(r[0] for r in R if r[5]==1),min(r[1] for r in R if r[5]==1),max(r[0] for r in R if r[5]==1),max(r[1] for r in R if r[5]==1)]
for t in T:
    if t[3]==0 and kt.query(t[:2])[0]>14 and not(riv.contains(Point(t[:2]))):q.append((t[0],t[1],min(255,t[2]%256 if t[2]>255 else t[2])+256*round(t[2]/4*.62*4) if t[2]<400 else t[2],0))
print(k,'->',len(q));open('dist/city.bin','wb').write(b[:o]+struct.pack('<I',len(q))+b''.join(struct.pack('<4h',*t) for t in q))
