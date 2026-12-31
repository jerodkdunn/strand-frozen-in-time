import numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter,median_filter
import sys,json;AN=sys.argv[1] if len(sys.argv)>1 else '';SF='-'+AN if AN else '';M_=json.load(open(f'data/bake-{AN or "core"}.meta'))
W=2048
o=np.fromfile(f'data/lm{SF}.raw',np.float32).reshape(2048,W,3)[:2048]
g=np.fromfile(f'data/glm{SF}.raw',np.float32).reshape(M_['gh'],M_['gw'],3)
def den(a,m):
    # masked blur: never mix lit texels with empty padding
    out=np.empty_like(a);w=gaussian_filter(m.astype(np.float32),.8)+1e-6
    for k in range(3): out[...,k]=gaussian_filter(np.where(m,median_filter(a[...,k],3)*.5+a[...,k]*.5,0),.8)/w
    return out
m=o.sum(2)>1e-6;l=den(o,m)
mg=g.sum(2)>.004;gg=den(g,mg)
# dilate ground under walls
f=gg.copy();w=mg.astype(np.float32)
for s in(1.5,4):
    ww=gaussian_filter(w,s);fill=np.stack([gaussian_filter(np.where(mg,gg[...,k],0),s) for k in range(3)],2)/(ww[...,None]+1e-4);f=np.where((f.sum(2,keepdims=True)<.004)|(~mg[...,None]),fill,f)
gg=f
l2=l.copy()
ww=gaussian_filter(m.astype(np.float32),1.2);fill=np.stack([gaussian_filter(np.where(m,l[...,k],0),1.2) for k in range(3)],2)/(ww[...,None]+1e-4);l2=np.where(m[...,None],l,fill)
LO,GO=(f'dist/area{SF}-lm.webp',f'dist/area{SF}-glm.webp') if AN else ('dist/lm.webp','dist/glm.webp')
enc=lambda a:(np.sqrt(np.clip(a/2,0,1))*255+.5).astype(np.uint8)
Image.fromarray(enc(l2)).save(LO,quality=88,method=5);Image.fromarray(enc(gg)).save(GO,quality=84,method=5)
import os;print('lm',os.path.getsize(LO)//1024,'KB glm',os.path.getsize(GO)//1024,'KB','means',l[m].mean(0),gg.reshape(-1,3).mean(0))
