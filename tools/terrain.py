import sys;sys.path.insert(0,'tools')
import urllib.request,io,math,numpy as np
from PIL import Image
from concurrent.futures import ThreadPoolExecutor
from geo import LAT0,LON0,KX,KY
def tiles(z,x0,y0,x1,y1):
    n=2**z
    def tx(lon):return (lon+180)/360*n
    def ty(lat):return (1-math.asinh(math.tan(math.radians(lat)))/math.pi)/2*n
    X0,X1=int(tx(LON0+x0/KX)),int(tx(LON0+x1/KX));Y0,Y1=int(ty(LAT0+y1/KY)),int(ty(LAT0+y0/KY))
    def g(p):
        d=np.array(Image.open(io.BytesIO(urllib.request.urlopen(f'https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{p[0]}/{p[1]}.png').read())).convert('RGB')).astype(float)
        return p,d[...,0]*256+d[...,1]+d[...,2]/256-32768
    M=np.zeros(((Y1-Y0+1)*256,(X1-X0+1)*256))
    with ThreadPoolExecutor(12) as e:
        for (a,b),d in e.map(g,[(a,b) for a in range(X0,X1+1) for b in range(Y0,Y1+1)]): M[(b-Y0)*256:(b-Y0+1)*256,(a-X0)*256:(a-X0+1)*256]=d
    def f(x,y): return (tx(LON0+x/KX)-X0)*256,(np.vectorize(ty)(LAT0+y/KY)-Y0)*256
    return M,f
from scipy.ndimage import map_coordinates,gaussian_filter
def grid(z,x0,y0,x1,y1,step,sig):
    M,f=tiles(z,x0-200,y0-200,x1+200,y1+200)
    mpp=156543*math.cos(math.radians(LAT0))/2**z
    M=gaussian_filter(M,sig/mpp)
    xs=np.arange(x0,x1+1e-6,step);ys=np.arange(y0,y1+1e-6,step);X,Y=np.meshgrid(xs,ys)
    px,py=f(X,Y);return map_coordinates(M,[py-.5,px-.5],order=1),xs,ys
if __name__=='__main__':
    g,xs,ys=grid(15,-600,-440,560,400,10,7);np.save('data/hcore.npy',g)
    g2,_,_=grid(13,-5000,-4000,5000,4000,100,60);np.save('data/hfar.npy',g2)
    print(g.shape,g2.shape,g.min(),g.max(),g2.min(),g2.max())
    r,xs,ys=grid(15,-470,-260,-300,-90,10,2);np.set_printoptions(linewidth=250,precision=1,suppress=True)
    print(xs);[print(int(y),row) for y,row in list(zip(ys,r))[::-1]]
