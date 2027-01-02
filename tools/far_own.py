"""far_own.py : tells the far city which detailed piece stands in for each of its blocks and trees, for the districts beyond the borough (pieces with an "order"). Run after adding such a piece, and again after tools/farmarks.py (which frees the blocks under a far landmark once a piece has its own)."""
import json,struct,glob,numpy as np
A=sorted(glob.glob('tools/areas/*.json'),key=lambda f:(json.load(open(f)).get('order',0),f));A=[json.load(open(f)) for f in A]
T=[(k+1,a['box']) for k,a in enumerate(A) if a.get('order')];lo=min(k for k,_ in T)
b=bytearray(open('dist/city.bin','rb').read());n=struct.unpack_from('<I',b,4)[0];H=[b[12+i*10] for i in range(n)];o=12+n*10;tot=sum(H)
X=np.frombuffer(b,'<i2',tot,o)/4;Y=np.frombuffer(b,'<i2',tot,o+tot*2)/4;k=0;c=0
# blocks outside the borough that a borough landmark has rebuilt: middle of the block -> piece
EX=[(-2572,-923,'t3_3'),(-2655,-957,'t3_3')];NM=[__import__('os').path.basename(f)[:-5] for f in sorted(glob.glob('tools/areas/*.json'),key=lambda f:(json.load(open(f)).get('order',0),f))]
def code(x,y):return next((t for t,q in T if q[0]<x<q[2] and q[1]<y<q[3]),0)
for i in range(n):
    m=H[i];x,y=X[k:k+m].mean(),Y[k:k+m].mean();t=code(x,y);k+=m;q=12+i*10+6
    for a,z,nm in EX:
        if abs(x-a)<2 and abs(y-z)<2:b[q]=NM.index(nm)+1;c+=1
    if b[q]!=255 and (t or b[q]>=lo):b[q]=t;c+=t>0
o+=tot*4;m=struct.unpack_from('<I',b,o)[0];o+=4;d=0
for i in range(m):
    x,y,_,w=struct.unpack_from('<4h',b,o+i*8);t=code(x,y)
    if t or w>=lo:struct.pack_into('<h',b,o+i*8+6,t);d+=t>0
open('dist/city.bin','wb').write(b);print('blocks',c,'trees',d,'given to',[a['label'] for a in A if a.get('order')])
