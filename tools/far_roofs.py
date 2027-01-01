"""Distant blocks: mark which have pitched roofs (bit 16 of the kind), from the survey inside the borough, by size and kind outside it. python3 -I tools/far_roofs.py"""
import struct,numpy as np,os,sys,collections
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..'));sys.path.insert(0,'tools')
from scipy.spatial import cKDTree
from streets import BG
d=bytearray(open('dist/city.bin','rb').read());n=struct.unpack_from('<I',d,4)[0];H=[struct.unpack_from('<BBHH4B',d,12+i*10) for i in range(n)];o=12+n*10;tot=sum(h[0] for h in H)
X=np.frombuffer(bytes(d[o:o+tot*2]),'<i2')/4;Y=np.frombuffer(bytes(d[o+tot*2:o+tot*4]),'<i2')/4
B=[(q,g) for i,q,g in BG()];P=np.array([[*g.centroid.coords[0],g.area] for q,g in B]);t=cKDTree(P[:,:2]);k=0;c=collections.Counter()
for i,h in enumerate(H):
    x,y=X[k:k+h[0]],Y[k:k+h[0]];k+=h[0];a=x*np.roll(y,-1)-np.roll(x,-1)*y;s=a.sum()/2
    if abs(s)<1e-3:continue
    cx,cy=((x+np.roll(x,-1))*a).sum()/6/s,((y+np.roll(y,-1))*a).sum()/6/s;s=abs(s);st=h[1]&15;p=0;hh=h[2]/10
    e,j=t.query((cx,cy))
    if e<4 and .6<(P[j,2]+1)/(s+1)<1.6:
        q=B[j][0];p=(q.get('roof')=='pitched' or q.get('roof')=='mixed' and (q.get('slope') or 0)>=12) and (q.get('slope') or 20)>=9 and hh<45;c['survey',bool(p)]+=1
    elif st in(0,1,2) and hh<17 and s<700:p=1;c['guess',True]+=1
    else:c['guess',False]+=1
    d[12+i*10+1]=st|(16 if p else 0)
open('dist/city.bin','wb').write(d);print(c)
