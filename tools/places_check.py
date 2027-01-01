# places_check.py : every place in the menu must arrive in the open, with a clear sight line to what it looks at
import json,os,math
from shapely.geometry import Point,Polygon,LineString
T={f[:-5]:json.load(open('tools/areas/'+f))['box'] for f in os.listdir('tools/areas')};C={}
def near(x,y,r):
    o=[]
    for t,b in T.items():
        if b[0]-r<x<b[2]+r and b[1]-r<y<b[3]+r and os.path.exists(f'data/area_{t}.json'):
            if t not in C:C[t]=[(q.get('n') or q['i'],q.get('h',0),Polygon([(a/100,c/100) for a,c in zip(q['p'][::2],q['p'][1::2])]).buffer(0)) for q in json.load(open(f'data/area_{t}.json'))['b'] if len(q['p'])>5]
            o+=C[t]
    return o
for n,x,y,lx,ly,h in json.load(open('dist/borough.json'))['pl']:
    B=near(x,y,60);p=Point(x,y);ins=[b[0] for b in B if b[2].distance(p)<1];L=LineString([(x,y),(lx,ly)]);bl=[(b[0],round(b[2].distance(p))) for b in B if b[2].intersects(L) and b[1]>3.5]
    if ins or (bl and min(d for _,d in bl)<12):print(n,(x,y),'INSIDE '+str(ins) if ins else '','first wall',sorted(bl,key=lambda z:z[1])[:3])
