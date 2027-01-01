"""The four battle panels as heights over the wall: a rough layering of the figures read off the straightened photograph, levelled to the bronze's true depth
(the recess is .26 m deep, measured from how the frame shifts between photographs), sharpened to clean outlines, then carved finely by its own shading.
python battle_height.py <workspace> name ..."""
import cv2,numpy as np,os,sys,glob,math
from scipy.ndimage import gaussian_filter as G,minimum_filter,maximum_filter,percentile_filter,median_filter
W,H=1200,1254;MM=4.10/1200;BACK=-.26
# photographs: the one the layering is read from, all that the carving is read from, and the tangent of the angle they look up at
SET=dict(stvincent=dict(net=('stvincent2','stvincent'),sh=('stvincent','stvincent2'),e=.13,gain=1.),nile=dict(net=('nile2',),sh=('nile','nile2'),e=.13,gain=1.),copenhagen=dict(net=('copenhagen',),sh=('copenhagen',),e=.13,gain=1.),trafalgar=dict(net=('trafalgar',),sh=('trafalgar',),e=.73,gain=1.))
def layers(r,k):
    """one depth picture from the whole view and its four quarters"""
    D=0
    for n in SET[k]['net']:
        d=np.load(f'{r}/out/net/d_{n}.npy').astype(np.float32);g=np.full((H,W),np.nan,np.float32);y0=60;g[y0:y0+d.shape[0],50:50+d.shape[1]]=d;m=np.isfinite(g).astype(np.uint8);i=cv2.distanceTransformWithLabels(1-m,cv2.DIST_L2,5,labelType=cv2.DIST_LABEL_PIXEL)[1];g=g[m>0][(i-1)[...]] if m.min()==0 else g;D=D+(g-g.min())/np.ptp(g)
    D=D/len(SET[k]['net']);n=SET[k]['net'][0];num=np.zeros((H,W),np.float32);den=np.zeros((H,W),np.float32)
    for f in glob.glob(f'{r}/out/net/t_{n}_*.npy'):
        x,y=map(int,f[:-4].split('_')[-2:]);t=np.load(f);h,w=t.shape;b=D[y:y+h,x:x+w];s=60.;lt,lb=G(t,s,mode='nearest'),G(b,s,mode='nearest');vt=np.sqrt(G((t-lt)**2,s,mode='nearest'));vb=np.sqrt(G((b-lb)**2,s,mode='nearest'));q=(t-lt)*(vb/np.maximum(vt,1e-6));Y,X=np.mgrid[:h,:w];e=np.minimum(np.minimum(X,w-1-X),np.minimum(Y,h-1-Y))/90.;e=np.clip(e,.01,1)**2;num[y:y+h,x:x+w]+=(lb+q)*e;den[y:y+h,x:x+w]+=e
    return np.where(den>0,num/np.maximum(den,1e-6),D) if den.max()>0 else D
def shock(h,it=6,r=1):
    """push every soft step to the side it is nearer to: outlines become edges"""
    k=np.ones((3,3),np.uint8)
    for _ in range(it):a,b=cv2.erode(h,k),cv2.dilate(h,k);l=G(h,2.2)-G(h,3.2);w=np.clip((b-a)/.012,0,1);h=h*(1-w)+w*np.where(l<0,h*.45+a*.55,h*.45+b*.55) if False else h*(1-w)+w*np.where(h-a<b-h,a*.6+h*.4,b*.6+h*.4)
    return h.astype(np.float32)
def level(D,k):
    """take out the lean of the picture: what stands behind the figures is the back wall, and the deck a narrow ledge"""
    I=D[110:1190,70:1130];y=np.arange(H);b=np.interp(y,np.arange(110,1190),[np.percentile(r,6) for r in I]);b=np.maximum.accumulate(G(b,12));b=G(b,20)[:,None]
    P=np.clip(D-b,0,None);P/=np.percentile(P[150:1150,80:1120],99.5);return P
def shade(h,e=(-.35,.6,.72),ao=True,cell=1.):
    """a quick look: soft light from the upper left and shut-in hollows"""
    gy,gx=np.gradient(h/MM/cell);n=np.stack([-gx,gy,np.ones_like(h)],-1);n/=np.linalg.norm(n,axis=-1,keepdims=True);e=np.array(e)/np.linalg.norm(e);d=np.clip(n@e,0,1);o=1.
    for s,w in((4,.5),(12,.6),(30,.5)):o=o*np.clip(1-w*np.clip((G(h,s)-h)/(s*MM*1.2),0,1),0,1)
    return np.clip(255*(.18+.95*d**1.1)*o,0,255).astype(np.uint8)
if __name__=='__main__':
    r=sys.argv[1]
    for k in sys.argv[2:]:
        D=layers(r,k);P=level(D,k);cv2.imwrite(f'{r}/out/P_{k}.png',np.clip(P*255,0,255).astype(np.uint8));h=BACK+.34*P;h=shock(h);cv2.imwrite(f'{r}/out/A_{k}.png',shade(h));np.save(f'{r}/out/hA_{k}.npy',h)
