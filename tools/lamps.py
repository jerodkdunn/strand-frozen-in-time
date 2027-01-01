# Streets with their own lamp standards: marks the lamps within reach of their centre lines in the finished pieces.   python3 -I tools/lamps.py
import sys,os,json,glob
sys.path.insert(0,'tools')
from streets import *
import shapely
KIND={'The Mall':2,'Constitution Hill':2}
from shapely.geometry import box
C=City(box(-2300,-1400,0,0))
R={}
for q,g in C.road:
    k=KIND.get(q.get('n'))
    if k:R.setdefault(k,[]).append(g)
R={k:shapely.unary_union(v).buffer(19) for k,v in R.items()};n=0
for f in sorted(glob.glob('dist/area-*.json'))+['dist/core.json']:
    D=json.load(open(f));L=(D.get('inst') or {}).get('lamp');c=0
    for l in L or []:
        for k,g in R.items():
            if l[3]!=k and g.contains(shapely.Point(l[0],l[1])):l[3]=k;c+=1
    if c:json.dump(D,open(f,'w'),separators=(',',':'),ensure_ascii=False);print(f,c)
    n+=c
print('lamps',n)
