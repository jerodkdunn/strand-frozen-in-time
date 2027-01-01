# takes trees that stand in the river out of dist/city.bin (the laser reads masts as trees)
import struct
BAD=[(576.3,76.8),(549.6,49.5),(528.5,46.1),(503.5,44.7),(498.4,42.8),(-9.6,-594.9)]
b=open('dist/city.bin','rb').read();n,=struct.unpack('<I',b[4:8])
o=12+n*10+4*sum(b[12+i*10] for i in range(n));k,=struct.unpack('<I',b[o:o+4])
T=[struct.unpack('<4h',b[o+4+i*8:o+12+i*8]) for i in range(k)];K=[t for t in T if not any(abs(t[0]-x)<=1.6 and abs(t[1]-y)<=1.6 for x,y in BAD)]
print(k,'trees',k-len(K),'dropped');open('dist/city.bin','wb').write(b[:o]+struct.pack('<I',len(K))+b''.join(struct.pack('<4h',*t) for t in K)+b[o+4+k*8:])
