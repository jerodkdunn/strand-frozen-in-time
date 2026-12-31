"""overlay.py baked name kind out.jpg photo=key ... : photograph the sculpture through each solved camera (web.py) and draw its outline and inner edges over the photo"""
import numpy as np,sys,pickle,subprocess,math
from PIL import Image,ImageOps,ImageFilter
from web import ray
def overlay(bk,name,kind,out,items,cams,W=1000):
    T=[]
    for ph,k,crop in items:
        im=ImageOps.exif_transpose(Image.open(ph)).convert('RGB');a=cams[k];H=round(W*im.height/im.width);D=9.;_,_,d=ray(a);m=a[:3]+d*D;f=math.exp(a[6])*max(im.size);fov=2*math.degrees(math.atan(im.height/2/f));tmp=f'/tmp/s/sc/o_{name}_{k}.jpg'
        T.append((im,a,W,H,','.join(f'{q:.4f}' for q in(a[3],-a[4],D,*m,fov)),tmp,crop))
    P=[subprocess.Popen(['node','look.mjs',bk,name,t[5],str(t[2]),str(t[3]),kind,t[4]]) for t in T];[p.wait() for p in P];rows=[]
    for im,a,W,H,_,tmp,crop in T:
        R=Image.open(tmp.replace('.jpg','_0.jpg')).rotate(-a[5],resample=Image.BICUBIC,fillcolor=(148,165,187));A=np.asarray(R).astype(int);m=Image.fromarray(((np.abs(A-[148,165,187]).sum(2)>30)*255).astype(np.uint8)).filter(ImageFilter.MedianFilter(5));e=np.asarray(m.filter(ImageFilter.MaxFilter(5))).astype(int)-np.asarray(m);I=im.resize((W,H),Image.LANCZOS).point(lambda v:int(255*(v/255)**.7));O=np.asarray(I).copy();O[e>0]=(255,40,20);o=Image.new('RGB',(W*2,H));o.paste(Image.fromarray(O),(0,0));o.paste(R,(W,0))
        if crop:s=W/im.width;x0,y0,x1,y1=[int(c*s) for c in crop];q=Image.new('RGB',(2*(x1-x0),y1-y0));q.paste(o.crop((x0,y0,x1,y1)),(0,0));q.paste(o.crop((W+x0,y0,W+x1,y1)),(x1-x0,0));o=q
        rows.append(o)
    w=1000;rows=[r.resize((w,r.height*w//r.width),Image.LANCZOS) for r in rows];cols=2;hs=[max(r.height for r in rows[i:i+cols]) for i in range(0,len(rows),cols)];S=Image.new('RGB',(w*cols,sum(hs)));y=0
    for j,h in enumerate(hs):
        for i,r in enumerate(rows[j*cols:(j+1)*cols]):S.paste(r,(i*w,y))
        y+=h
    S.save(out,quality=88)
if __name__=='__main__':
    pk,bk,name,kind,out=sys.argv[1:6];C=pickle.load(open(pk,'rb'))[1];it=[]
    for q in sys.argv[6:]:k,ph,*c=q.split(':');it.append((ph,k,list(map(int,c[0].split(','))) if c else None))
    overlay(bk,name,kind,out,it,C)
