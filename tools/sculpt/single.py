"""Lift one figure out of a packed set into files of its own, unchanged: python3 single.py distdir <name> <new name>"""
import sys,json,zlib,base64,io
import numpy as np
from PIL import Image
from scipy.sparse import coo_matrix
from scipy.sparse.csgraph import connected_components
D,N,M=sys.argv[1:4]
for lo in('','-lo'):
    t=open(f'{D}/sculpt{lo}.txt').read();k=t.index('\n');H=json.loads(t[:k]);raw=zlib.decompress(base64.b64decode(t[k+1:].strip()),-15);o=0
    for m in H['m']:
        L=13*m['v']+6*m['t']
        if m['n']==N:break
        o+=L
    d=bytearray(raw[o:o+L]);n,T=m['v'],m['t']*3;P=[np.frombuffer(bytes(d[i*n:i*n+n]),np.uint8).astype(np.int64) for i in range(13)]
    q=np.frombuffer(bytes(d[13*n:13*n+T]),np.uint8).astype(np.int64)|np.frombuffer(bytes(d[13*n+T:]),np.uint8).astype(np.int64)<<8
    idx=[0]*T;top=0
    for i,v in enumerate(q.tolist()):
        idx[i]=top-v
        if not v:top+=1
    A=[[0,0] for _ in range(n)];z=[(P[j]|P[h]<<8).tolist() for j,h in((6,11),(7,12))];kn=0
    for i in range(T):
        if idx[i]!=kn:continue
        f=i-i%3;a=idx[f+(i%3+1)%3];b=idx[f+(i%3+2)%3]
        for j in(0,1):
            w=z[j][kn];w=-(w+1>>1) if w&1 else w>>1
            A[kn][j]=w+((A[a][j]+A[b][j]>>1) if a<kn and b<kn else A[a][j] if a<kn else A[b][j] if b<kn else A[kn-1][j] if kn else 0)
        kn+=1
    # the figure's patches lie all over the shared picture: gather them on a small one of its own
    A=np.array(A);F=np.array(idx).reshape(-1,3);g=coo_matrix((np.ones(len(F)*2),(np.r_[F[:,0],F[:,1]],np.r_[F[:,1],F[:,2]])),(n,n));nc,lab=connected_components(g,False)
    lo_=np.full((nc,2),1<<30);hi_=np.zeros((nc,2),int);np.minimum.at(lo_,lab,A);np.maximum.at(hi_,lab,A);p=3;lo_=np.maximum(lo_-p,0);hi_=hi_+p;S=hi_-lo_;W=int(max(S[:,0].max(),np.sqrt((S[:,0]*S[:,1]).sum()*1.12)));x=y=h=0;at=np.zeros_like(lo_)
    for c in np.argsort(-S[:,1]):
        if x+S[c,0]>W:x=0;y+=h;h=0
        at[c]=x,y;x+=S[c,0];h=max(h,S[c,1])
    Hh=int(y+h);im=Image.open(f'{D}/sculpt{lo}.webp').convert('L');sx,sy=im.size[0]/H['w'],im.size[1]/H['h'];out=Image.new('L',(round(W*sx),round(Hh*sy)),128)
    for c in range(nc):
        u,v=[round(t) for t in at[c]*[sx,sy]];w,k=[max(1,round(t)) for t in S[c]*[sx,sy]];out.paste(im.resize((w,k),Image.BICUBIC,box=(lo_[c,0]*sx,lo_[c,1]*sy,min(im.size[0],hi_[c,0]*sx),min(im.size[1],hi_[c,1]*sy))),(u,v))
    print(lo,n,'patches',nc,out.size);out.save(f'{D}/fig_{M}{lo}.webp',quality=86,method=6);B=(A-lo_[lab]+at[lab]).tolist();kn=0
    for i in range(T):
        if idx[i]!=kn:continue
        f=i-i%3;a=idx[f+(i%3+1)%3];b=idx[f+(i%3+2)%3]
        for j in(0,1):
            w=B[kn][j]-((B[a][j]+B[b][j]>>1) if a<kn and b<kn else B[a][j] if a<kn else B[b][j] if b<kn else B[kn-1][j] if kn else 0);w=2*w if w>=0 else -2*w-1;d[(6+j)*n+kn]=w&255;d[(11+j)*n+kn]=w>>8
        kn+=1
    c=zlib.compressobj(9,zlib.DEFLATED,-15);b=c.compress(bytes(d))+c.flush();open(f'{D}/fig_{M}{lo}.txt','w').write(json.dumps(dict(w=W,h=Hh,m=[{**m,'n':M}]),separators=(',',':'))+'\n'+base64.b64encode(b).decode())
