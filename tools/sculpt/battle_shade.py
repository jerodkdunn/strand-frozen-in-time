"""Fine carving of a battle panel from its own shading. The bronze stands in soft grey light from above and in front: a slope that looks up is bright, a hollow is
dark. Both effects are undone together, wave by wave, so folds, hair, faces and rope come back as relief; the big forms stay those of battle_height.py.
python battle_shade.py <workspace> name ..."""
from battle_height import *
def tone(r,n):
    """brightness against the plain bronze, evened out, with bird marks taken out"""
    I=cv2.imread(f'{r}/out/r_{n}.png').astype(np.float32)/255;s=I.max(2)-I.min(2);I=I.min(2)**2.2;I=I/np.median(I[140:210,150:450]);v=np.minimum(I,2.8);m=median_filter(v,9);w=((v-m)>.75)&(v>1.5);w=cv2.dilate(w.astype(np.uint8),np.ones((3,3),np.uint8));v=cv2.inpaint(np.clip(v*90,0,255).astype(np.uint8),w,4,cv2.INPAINT_TELEA)/90. if n[-1]!='2' else v
    return np.log(.10+v).astype(np.float32)
def unshade(L,up=1.,deep=.75,lo=70.,hi=1.3,eps=.02):
    """heights (picture units) whose slopes and hollows would give this tone; waves longer than lo or shorter than hi pixels are left out"""
    p=80;q=np.pad(L,p,mode='reflect');F=np.fft.rfft2(q);wy=np.fft.fftfreq(q.shape[0])[:,None]*2*np.pi;wx=np.fft.rfftfreq(q.shape[1])[None]*2*np.pi;w=np.hypot(wx,wy)
    # y runs down the picture: a height that rises towards the bottom faces up
    T=up*1j*wy+deep*w;K=np.exp(-(w*hi)**2/2)*(1-np.exp(-(w*lo/2/np.pi)**2*1.2));Z=F*np.conj(T)/(np.abs(T)**2+eps**2)*K;return np.fft.irfft2(Z,q.shape)[p:-p,p:-p].astype(np.float32)
def carve(r,k,h,amt=.55,**o):
    L=sum(tone(r,n)*w for n,w in zip(SET[k]['sh'],(.5,.5) if len(SET[k]['sh'])>1 else (1.,)));L=L-G(L,40);L=np.tanh(L*.9)/.9;return h+amt*MM*unshade(L,**o)
if __name__=='__main__':
    r=sys.argv[1]
    for k in sys.argv[2:]:
        P=level(layers(r,k),k);h=BACK+.34*G(P**.85,1.6);h=h+.6*(h-G(h,22));h=carve(r,k,h);np.save(f'{r}/out/hB_{k}.npy',h);cv2.imwrite(f'{r}/out/B_{k}.png',shade(h,(.0,.7,.7)))
