# The whole borough at a glance -> dist/borough.json: street names with their postal districts, parks, water, the boundary and the places to go
import json,re,numpy as np,collections,os,sys;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from streets import *
os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
PL=[(r['at'],re.match(r'[A-Z]+\d+',r['pc'])) for r in L('places') if r.get('pc')];PL=[(a,m.group()) for a,m in PL if m];PA=np.array([a for a,_ in PL])
def pc(x,y):
    o=np.argsort((PA[:,0]-x)**2+(PA[:,1]-y)**2)[:9];return collections.Counter(PL[k][1] for k in o).most_common(1)[0][0]
st=collections.defaultdict(list)
for q,g in SG():
    if q.get('n') and q['t']=='road' and q.get('c') in(*W,'pedestrian','footway','steps') and q.get('level',0)>=0 and len(q['n'])<34:st[(q['n'],q.get('c') in('trunk','primary','secondary','motorway','tertiary'))].append(g)
out=[];AR=[json.load(open(f'tools/areas/{f}')) for f in sorted(os.listdir('tools/areas'))] # PACK=tower (then southbank) first, each leaves its part in data/borough_<pack>.json; then once without, which joins them
TU=unary_union([box(*a['box']) for a in AR if a.get('pack')==PACK]+([] if PACK else [box(-560,-400,500,340)])).buffer(60)
for (n,big),gs in st.items():
    m=shapely.line_merge(unary_union(gs))
    for g in lines(m):
        g=g.simplify(1.5);p=g.interpolate(.5,normalized=True)
        if g.length>14 and TU.intersects(g):out.append([n.upper().replace("'","’"),pc(p.x,p.y),int(big),[int(round(v)) for c in g.coords for v in c]])
ring=lambda p,t:[int(round(v)) for c in p.simplify(t).exterior.coords for v in c]
A=[(q,Polygon(xy(q['p'][0])).buffer(0)) for q in L('areas') if len(q['p'][0])>5]
grn=[ring(p,4) for p in polys(unary_union([g for q,g in A if q['c'] in('park','garden','grass','cemetery','golf_course','wood','recreation_ground','zoo','pitch')]).buffer(2).buffer(-2)) if p.area>2500]
wat=[ring(p,3) for p in polys(unary_union([g for q,g in A if q['k']=='water' and g.area>600]))]+[ring(Polygon(xy(p[0])).buffer(0) if Polygon(xy(p[0])).buffer(0).geom_type=='Polygon' else max(polys(Polygon(xy(p[0])).buffer(0)),key=lambda z:z.area),4) for p in json.load(open('data/river.json'))]
if PACK:
    grn=[ring(p,4) for g in grn for p in polys(Polygon([*zip(g[::2],g[1::2])]).buffer(0).intersection(TU))]
    json.dump(dict(st=out,grn=grn,wat=wat),open(f'data/borough_{PACK}.json','w'),separators=(',',':'),ensure_ascii=False);print(PACK,len(out),'streets');sys.exit()
T=[a['box'] for a in AR];have={(s[0],tuple(s[3][:2])) for s in out}
import glob
for f in sorted(glob.glob('data/borough_*.json')):
    d=json.load(open(f));out+=[s for s in d['st'] if (s[0],tuple(s[3][:2])) not in have];grn+=d['grn'];wat+=d['wat']
# name, where you arrive, what you look at (x, y, height above the street)
P=[('Buckingham Palace',-1284,-905,-1338,-933,12),("St James's Park",-895,-775,-1290,-905,14),("St James's Palace",-1021,-512,-1010,-540,12),('Piccadilly Circus',-829,-21,-826,14,8),('Regent Street',-885,26,-945,50,14),('Oxford Circus',-1350,592,-1370,640,14),('Carnaby Street',-1080,306,-1114,356,6),('Liberty',-1190,480,-1218,449,12),('Soho Square',-690,590,-666,625,8),('Chinatown',-652,183,-600,213,5),('Leicester Square',-500,60,-560,110,10),('Savile Row',-1203,73,-1235,124,8),('Burlington House',-1130,-150,-1169,-89,12),('Berkeley Square',-1603,-12,-1600,20,8),('Bond Street',-1462,192,-1429,142,8),('Grosvenor Square',-2060,150,-1950,200,10),('Selfridges',-2076,452,-2096,534,16),('Marble Arch',-2555,362,-2518,376,8),('Hyde Park Corner',-2010,-770,-1957,-811,14),('The Serpentine',-2640,-560,-3000,-500,2),('Royal Albert Hall',-3801,-890,-3802,-976,22),('Albert Memorial',-3790,-860,-3800,-770,25),('Italian Gardens',-3640,20,-3680,90,4),('Belgrave Square',-2080,-1230,-2150,-1180,12),('Eaton Square',-1830,-1390,-2000,-1560,10),('Victoria Station',-1497,-1518,-1543,-1600,14),('Westminster Cathedral',-1219,-1471,-1188,-1521,15),('Tate Britain',-265,-2060,-362,-2076,12),('Smith Square',-309,-1475,-309,-1534,22),('Lambeth Bridge',-105,-1692,40,-1700,4),('Chelsea Bridge',-1897,-2720,-1882,-2850,6),('Paddington Station',-3790,640,-3802,760,14),('Little Venice',-4130,1235,-4143,1300,2),('The Westway',-4700,1090,-4400,1080,14),('Baker Street',-2439,1431,-2422,1373,8),('Madame Tussauds',-2205,1417,-2236,1459,16),("Queen Mary's Gardens",-2230,1900,-2149,1982,4),('Sussex Place',-2590,1888,-2640,1822,10),('London Zoo',-2314,2830,-2310,2874,8),("Lord's",-3562,2060,-3553,2133,14),('Abbey Road',-3797,2479,-3857,2467,6),('Broadcasting House',-1443,906,-1450,960,24),('Wallace Collection',-2090,790,-2111,858,10),('Park Crescent',-1676,1478,-1745,1428,9),('London Eye',262,-640,215,-720,40),('South Bank',610,-225,570,-310,12),('Tower of London',3078,-140,3205,-175,16),('Inside the Tower',3190,-213,3228,-185,16),('Tower Bridge',3222,-291,3277,-440,26),('HMS Belfast',2858,-444,2860,-330,10),('London Bridge',2434,-200,2485,-60,14),('The Monument',2526,62,2542,39,34),('The Shard',2440,-440,2504,-588,110),('Southwark Cathedral',2305,-352,2290,-405,22),('Bank',2344,402,2400,424,10),('Guildhall Yard',2112,622,2124,664,10),('St Mary-le-Bow',2003,482,2012,456,34)]
json.dump(dict(st=out,grn=grn,wat=wat,box=[min(b[0] for b in T),min(b[1] for b in T),max(b[2] for b in T),max(b[3] for b in T)],tiles=T,pl=P),open('dist/borough.json','w'),separators=(',',':'),ensure_ascii=False)
import gzip;print(len(out),'streets',len(grn),'parks',len(wat),'waters',os.path.getsize('dist/borough.json')//1024,'KB gz',len(gzip.compress(open('dist/borough.json','rb').read()))//1024)
