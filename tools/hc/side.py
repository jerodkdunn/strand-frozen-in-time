# side.py out H N...: the photo and the model of each comparison sheet, side by side at height H (add x0,y0,x1,y1 as fractions after a colon to crop)
import sys
from PIL import Image
o,H=sys.argv[1],int(sys.argv[2]);I=[]
for a in sys.argv[3:]:
    n,_,c=a.partition(':');im=Image.open(f'out/cmp_{n}.jpg');w=im.width//3;c=[float(v) for v in c.split(',')] if c else[0,0,1,1]
    for k in(0,1):
        t=im.crop((int(k*w+c[0]*w),int(c[1]*im.height),int(k*w+c[2]*w),int(c[3]*im.height)));I.append(t.resize((int(t.width*H/t.height),H),3))
s=Image.new('RGB',(sum(i.width for i in I),H));x=0
for i in I:s.paste(i,(x,0));x+=i.width
s.save(o,quality=90)
