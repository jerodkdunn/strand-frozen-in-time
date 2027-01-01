"""The stand-in blocks seen before a piece loads take their walling from the same survey of looks as the finished piece. python3 -I tools/city_kinds.py"""
import json,struct,numpy as np,os,collections
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..'))
from scipy.spatial import cKDTree
d=bytearray(open('dist/city.bin','rb').read());n=struct.unpack_from('<I',d,4)[0];H=[struct.unpack_from('<BBHH4B',d,12+i*10) for i in range(n)];o=12+n*10;tot=sum(h[0] for h in H)
X=np.frombuffer(bytes(d[o:o+tot*2]),'<i2')/4;Y=np.frombuffer(bytes(d[o+tot*2:o+tot*4]),'<i2')/4
def cen(x,y):
    a=x*np.roll(y,-1)-np.roll(x,-1)*y;s=a.sum()/2
    return (x.mean(),y.mean(),0) if abs(s)<1e-3 else (((x+np.roll(x,-1))*a).sum()/6/s,((y+np.roll(y,-1))*a).sum()/6/s,abs(s))
k=0;C=[]
for h in H:C.append(cen(X[k:k+h[0]],Y[k:k+h[0]]));k+=h[0]
L=json.load(open('data/look.json'));R=json.load(open('/tmp/s/wm/pack/buildings.json'));P=[];S=[]
for i,b in enumerate(R):
    q=b.get('p') or b.get('outline') or b.get('poly')
    if q is None or str(i) not in L:continue
    a=np.asarray(q[0],float).reshape(-1,2);P.append(cen(a[:,0],a[:,1]));S.append(L[str(i)][0])
P=np.array(P);t=cKDTree(P[:,:2]);K={'V':1,'G':1,'N':2,'S':0,'P':2};ch=collections.Counter()
for i,h in enumerate(H):
    if h[4]==0:continue
    c=C[i];e,j=t.query(c[:2])
    if e<4 and .6<(P[j,2]+1)/(c[2]+1)<1.6:
        w=K.get(S[j])
        if w is not None and h[1]!=w and h[2]<600 and (h[1]==3 or w==2):d[12+i*10+1]=w;ch[(h[1],w)]+=1
        if h[5]+h[6]+h[7] and h[1]==3 and w is not None:d[12+i*10+7:12+i*10+10]=bytes(3)
open('dist/city.bin','wb').write(d);print(ch)
