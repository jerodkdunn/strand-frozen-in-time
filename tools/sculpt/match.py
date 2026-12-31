"""match.py name kind photo cam.pkl index out.jpg [mid x,y,z] [view height m]: photograph the sculpture from the solved camera and lay it beside and over the photo"""
import numpy as np,sys,pickle,subprocess,math
from PIL import Image,ImageOps,ImageFilter
from fitpose import cam
def match(name,kind,photo,a,out,mid=(0,.95,0),vh=2.1,W=700,H=1000,S='/tmp/s/sc'):
    D=60.;f=2*math.degrees(math.atan(vh/2/D));y,p,r=a[:3];subprocess.run(['node','look.mjs',f'{S}/b_{name}',name,f'{S}/m_{name}.jpg',str(W),str(H),kind,','.join(map(str,(y,p,D,*mid,f)))],check=True);R=Image.open(f'{S}/m_{name}_0.jpg').rotate(r,resample=Image.BICUBIC,fillcolor=(148,165,187));s=math.exp(a[3]);c=cam(a,np.array([mid],float))[0];im=ImageOps.exif_transpose(Image.open(photo)).convert('RGB');k=H/vh/s;h=H/k/2;w=W/k/2
    P=im.crop(tuple(int(round(q)) for q in(c[0]-w,c[1]-h,c[0]+w,c[1]+h))).resize((W,H),Image.LANCZOS);A=np.asarray(R).astype(int);bg=np.median(A[:12].reshape(-1,3),0);m=Image.fromarray(((np.abs(A-bg).sum(2)>26)*255).astype(np.uint8)).filter(ImageFilter.MedianFilter(5));e=np.asarray(m.filter(ImageFilter.MaxFilter(5))).astype(int)-np.asarray(m.filter(ImageFilter.MinFilter(3)));O=np.asarray(P).copy();O[e>0]=(255,40,20);o=Image.new('RGB',(W*3,H));o.paste(P,(0,0));o.paste(Image.fromarray(O),(W,0));o.paste(R,(2*W,0));o.save(out,quality=90)
if __name__=='__main__':
    n,k,ph,pk,i,out=sys.argv[1:7];c=pickle.load(open(pk,'rb'))[1][int(i)];mid=tuple(map(float,sys.argv[7].split(','))) if len(sys.argv)>7 else (0,.95,0);match(n,k,ph,c,out,mid,float(sys.argv[8]) if len(sys.argv)>8 else 2.1)
