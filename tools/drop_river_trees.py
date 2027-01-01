# takes every far tree that stands in the river, or on one of the three road bridges, out of dist/city.bin (the laser reads masts, cables and lamp standards as trees)
import struct,json
from shapely.geometry import Polygon,Point,LineString
from shapely.ops import unary_union
from shapely.prepared import prep
R=json.load(open('data/river.json'));xy=lambda p:[(p[i],p[i+1]) for i in range(0,len(p),2)]
riv=unary_union([Polygon(xy(p[0]),[xy(h) for h in p[1:] if len(h)>5]).buffer(0) for p in R]+[LineString(l).buffer(14) for l in([(-150,-1674),(98,-1715.6)],[(-420,-2385),(-205,-2540)],[(-1899,-2692),(-1873,-2925)])]);P=prep(riv)
b=open('dist/city.bin','rb').read();n,=struct.unpack('<I',b[4:8]);o=12+n*10+4*sum(b[12+i*10] for i in range(n));k,=struct.unpack('<I',b[o:o+4])
T=[struct.unpack('<4h',b[o+4+i*8:o+12+i*8]) for i in range(k)];K=[t for t in T if not P.contains(Point(t[:2]))]
print(k,'trees',k-len(K),'dropped');open('dist/city.bin','wb').write(b[:o]+struct.pack('<I',len(K))+b''.join(struct.pack('<4h',*t) for t in K)+b[o+4+k*8:])
