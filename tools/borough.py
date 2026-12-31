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
out=[];TU=unary_union([box(*json.load(open(f'tools/areas/{f}'))['box']) for f in os.listdir('tools/areas')]+[box(-560,-400,500,340)]).buffer(60)
for (n,big),gs in st.items():
    m=shapely.line_merge(unary_union(gs))
    for g in lines(m):
        g=g.simplify(1.5);p=g.interpolate(.5,normalized=True)
        if g.length>14 and TU.intersects(g):out.append([n.upper().replace("'","’"),pc(p.x,p.y),int(big),[int(round(v)) for c in g.coords for v in c]])
ring=lambda p,t:[int(round(v)) for c in p.simplify(t).exterior.coords for v in c]
A=[(q,Polygon(xy(q['p'][0])).buffer(0)) for q in L('areas') if len(q['p'][0])>5]
grn=[ring(p,4) for p in polys(unary_union([g for q,g in A if q['c'] in('park','garden','grass','cemetery','golf_course','wood','recreation_ground','zoo','pitch')]).buffer(2).buffer(-2)) if p.area>2500]
wat=[ring(p,3) for p in polys(unary_union([g for q,g in A if q['k']=='water' and g.area>600]))]+[ring(Polygon(xy(p[0])).buffer(0) if Polygon(xy(p[0])).buffer(0).geom_type=='Polygon' else max(polys(Polygon(xy(p[0])).buffer(0)),key=lambda z:z.area),4) for p in json.load(open('data/river.json'))]
T=[json.load(open(f'tools/areas/{f}'))['box'] for f in sorted(os.listdir('tools/areas'))]
# name, where you arrive, what you look at (x, y, height above the street)
P=[('Buckingham Palace',-1215,-865,-1338,-933,12),("St James's Park",-895,-775,-1290,-905,14),("St James's Palace",-985,-470,-1010,-540,12),('Piccadilly Circus',-845,-10,-824.6,4.5,9),('Regent Street',-905,20,-1010,90,14),('Oxford Circus',-1300,560,-1370,640,14),('Carnaby Street',-1090,300,-1129,378,8),('Liberty',-1190,480,-1218,449,12),('Soho Square',-690,590,-666,625,8),('Chinatown',-655,190,-588,222,6),('Leicester Square',-500,60,-560,110,10),('Savile Row',-1225,60,-1190,200,8),('Burlington House',-1130,-150,-1169,-89,12),('Berkeley Square',-1640,-60,-1600,20,10),('Bond Street',-1500,170,-1400,330,10),('Grosvenor Square',-2060,150,-1950,200,10),('Selfridges',-2080,440,-2096,534,16),('Marble Arch',-2560,330,-2517.5,367,9),('Hyde Park Corner',-2010,-770,-1957,-811,14),('The Serpentine',-2640,-560,-3000,-500,2),('Royal Albert Hall',-3801,-890,-3802,-976,22),('Albert Memorial',-3790,-860,-3800,-770,25),('Italian Gardens',-3640,20,-3680,90,4),('Belgrave Square',-2080,-1230,-2150,-1180,12),('Eaton Square',-1830,-1390,-2000,-1560,10),('Victoria Station',-1500,-1500,-1543,-1600,14),('Westminster Cathedral',-1265,-1540,-1167,-1553,40),('Tate Britain',-265,-2060,-362,-2076,12),('Smith Square',-309,-1475,-309,-1534,22),('Lambeth Bridge',-105,-1692,40,-1700,4),('Chelsea Bridge',-1897,-2720,-1882,-2850,6),('Paddington Station',-3790,640,-3802,760,14),('Little Venice',-4130,1235,-4143,1300,2),('The Westway',-4700,1090,-4400,1080,14),('Baker Street',-2482,1420,-2482,1520,10),('Madame Tussauds',-2200,1400,-2236,1459,16),("Queen Mary's Gardens",-2230,1900,-2149,1982,4),("Regent's Park",-2380,2300,-2160,2250,10),('London Zoo',-2380,2790,-2310,2874,8),("Lord's",-3520,2010,-3553,2133,14),('Abbey Road',-3790,2440,-3857,2467,8),('Broadcasting House',-1425,850,-1450,960,24),('Wallace Collection',-2090,790,-2111,858,10),('Marylebone High Street',-2020,1010,-1990,1200,8)]
json.dump(dict(st=out,grn=grn,wat=wat,box=[min(b[0] for b in T),min(b[1] for b in T),max(b[2] for b in T),max(b[3] for b in T)],tiles=T,pl=P),open('dist/borough.json','w'),separators=(',',':'),ensure_ascii=False)
import gzip;print(len(out),'streets',len(grn),'parks',len(wat),'waters',os.path.getsize('dist/borough.json')//1024,'KB gz',len(gzip.compress(open('dist/borough.json','rb').read()))//1024)
