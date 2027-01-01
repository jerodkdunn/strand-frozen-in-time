"""crop.py N x0 y0 x1 y1 scale out : a piece of a photo with a pixel grid, for picking points"""
import sys
from PIL import Image,ImageDraw
n,x0,y0,x1,y1,s,o=sys.argv[1:8];x0,y0,x1,y1=map(int,(x0,y0,x1,y1));s=float(s);im=Image.open(f'refs/{n}.jpg').convert('RGB').crop((x0,y0,x1,y1));im=im.resize((int(im.width*s),int(im.height*s)),Image.LANCZOS);d=ImageDraw.Draw(im);st=int(sys.argv[8]) if len(sys.argv)>8 else 50
for x in range(x0-x0%st+st,x1,st):d.line([((x-x0)*s,0),((x-x0)*s,im.height)],fill=(255,0,0) if x%(st*2)==0 else (255,150,0),width=1);d.text(((x-x0)*s+2,2),str(x),fill=(255,0,255))
for y in range(y0-y0%st+st,y1,st):d.line([(0,(y-y0)*s),(im.width,(y-y0)*s)],fill=(255,0,0) if y%(st*2)==0 else (255,150,0),width=1);d.text((2,(y-y0)*s+2),str(y),fill=(255,0,255))
im.save(o,quality=92)
