# distant-city blocks that stand where the first piece has its own buildings are folded away: that piece is always loaded
import struct,json
from shapely.geometry import Polygon
from shapely.strtree import STRtree
b=bytearray(open('dist/city.bin','rb').read());n,=struct.unpack_from('<I',b,4);D=json.load(open('dist/core.json'));G=[Polygon([(q['p'][i]/100,q['p'][i+1]/100) for i in range(0,len(q['p']),2)]).buffer(0) for q in D['b'] if 'p' in q];T=STRtree(G);o=12+n*10;k=0;tot=sum(b[12+i*10] for i in range(n));X=lambda j:struct.unpack_from('<h',b,o+2*j)[0];Y=lambda j:struct.unpack_from('<h',b,o+2*tot+2*j)[0];at=0
for i in range(n):
    c=b[12+i*10];P=[(X(at+j),Y(at+j)) for j in range(c)]
    if max(p[0] for p in P)/4>-700 and min(p[0] for p in P)/4<620 and max(p[1] for p in P)/4>-520 and min(p[1] for p in P)/4<460:
        g=Polygon([(x/4,y/4) for x,y in P]).buffer(0) if c>2 else Polygon()
        if g.area>4:
            a=sum(g.intersection(G[t]).area for t in T.query(g))
            if a>.35*g.area:
                k+=1;print(i,'own',struct.unpack_from('<BBHH4B',b,12+i*10)[4],'area',round(g.area),'covered %.2f'%(a/g.area),[round(v) for v in g.centroid.coords[0]])
                for j in range(1,c):struct.pack_into('<h',b,o+2*(at+j),P[0][0]);struct.pack_into('<h',b,o+2*tot+2*(at+j),P[0][1])
    at+=c
open('dist/city.bin','wb').write(b);print('folded',k)
