"""core_walk.py : standing room for the whole first district, beyond the tour's own corridor -> dist/core.json 'walk2' (rings in cm, even-odd). Run after core.json's buildings change."""
import json,sys,os,numpy as np;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from streets import *
from shapely.geometry import Polygon,LineString,box
D=json.load(open('dist/core.json'));pg=lambda p:Polygon(np.array(p,float).reshape(-1,2)/100).buffer(0);R=box(-560,-400,500,340)
solid=unary_union([pg(b['p']) for b in D['b'] if len(b['p'])>5]).buffer(.3)
river=unary_union([Polygon(xy(p[0]),[xy(h) for h in p[1:]]).buffer(0) for p in json.load(open('data/river.json'))]).buffer(.6)
fence=unary_union([LineString(f[1]).buffer(.25) for f in D['fence'] if len(f[1])>1]);old=pg(D['walk'][0])
W=R.difference(solid).difference(river).difference(fence).buffer(-.15).buffer(.02)
# yards nobody can reach from a street stay shut: keep what joins the corridor or runs on into the next piece
E=R.boundary.buffer(.5);J=unary_union([W,old.intersection(R)]);keep=[p for p in polys(J) if p.area>400 and (p.intersects(old) or p.intersects(E))]
N=unary_union(keep).difference(old.buffer(-.1)).simplify(.08);N=[p for p in polys(N) if p.area>1]
D['walk2']=[[int(round(v*100)) for c in r.coords[:-1] for v in c] for p in N for r in [p.exterior,*p.interiors]]
json.dump(D,open('dist/core.json','w'),separators=(',',':'),ensure_ascii=False);print('corridor',round(old.area),'m2; added',round(sum(p.area for p in N)),'m2 in',len(D['walk2']),'rings',sum(map(len,D['walk2']))//2,'corners')
