# The first piece (Strand, Covent Garden, Trafalgar) takes the measured fronts too: wall heights from the photographs, then party walls to match.
# python3 -I tools/fronts_core.py   then walls_check and a bake
import json,math,os,shutil
from shapely.geometry import Polygon,Point
from shapely.strtree import STRtree
os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
if not os.path.exists('data/core_before_fronts.json'):shutil.copy('dist/core.json','data/core_before_fronts.json')
D=json.load(open('dist/core.json'));O=json.load(open('data/fronts.json'));H0={b['i']:b['h'] for b in json.load(open('data/core_before_fronts.json'))['b']};n=0
P=[[(b['p'][i]/100,b['p'][i+1]/100) for i in range(0,len(b['p']),2)] for b in D['b']];G=[Polygon(p).buffer(0) for p in P];T=STRtree(G);ch=set()
for k,b in enumerate(D['b']):
    b.pop('fs',None);v=O.get('core:%d'%b['i'])
    if not v or b.get('hero'):continue
    b['fs']=v['fs'];m=max(v['fs'],key=lambda o:o['W']*o['q']);pa=v['over'].get('pa')
    if not pa:continue
    h0=H0[b['i']];hd=max([s['y'][1] for s in m['st'] if not any(g[2]-.3<s['y'][1] for g in m.get('ga',[]))]+[m.get('gr',{}).get('h',2.4)])
    if pa<5 or pa>max(h0,v['over']['lidar'])+4 or hd>pa+.2:continue
    h=round(max(2.6,min(max(pa-.95,hd+.2),pa-.3)),1);b['f']=v['over']['n'];n+=1;ch.add(k);b['h']=h;rest=max(h0,v['over']['lidar'])-pa
    if (rest>4.2 or v['over'].get('mod') and rest>2.2) and not b.get('up'):
        q=G[k].buffer(-2.6,join_style=2);q=max(q.geoms,key=lambda z:z.area) if q.geom_type=='MultiPolygon' else q
        if q.area>45:b['up']=[[round(h+rest,1),[int(round(c*100)) for p in Polygon(q.exterior).simplify(.2).exterior.coords[:-1] for c in p]]]
for k,b in enumerate(D['b']):
    p=P[k]
    for j,(a,q) in enumerate(zip(p,p[1:]+p[:1])):
        if b['e'][j] or b['nh'][j]>=99:continue
        l=max(math.dist(a,q),1e-9);t=Point((a[0]+q[0])/2+(q[1]-a[1])/l*.45,(a[1]+q[1])/2-(q[0]-a[0])/l*.45);c=[z for z in T.query(t,predicate='intersects') if z!=k]
        if c and (k in ch or any(z in ch for z in c)):b['nh'][j]=round(max(D['b'][z]['h']+(D['b'][z].get('g') or 0)-(b.get('g') or 0) for z in c),1)
json.dump(D,open('dist/core.json','w'),separators=(',',':'));print('first piece: heights from photographs on',n,'buildings')
