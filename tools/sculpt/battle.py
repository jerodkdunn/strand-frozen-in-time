"""One of the four bronze battle panels under Nelson: heights read by battle_height.py and battle_shade.py, put upright, set in the splayed frame with its lettered
sill, then cut free behind: heads, arms and guns stand clear of what is behind them, as cast. python battle.py <workspace> name [cell]"""
from battle_shade import *
from clay import *
from PIL import Image,ImageDraw,ImageFont
from scipy.ndimage import distance_transform_edt as edt,map_coordinates
FONT='/usr/share/fonts/truetype/liberation/LiberationSerif-Bold.ttf'
N=dict(copenhagen=0,nile=1,stvincent=2,trafalgar=3)
SILL=dict(trafalgar=(.275,[('ENGLAND EXPECTS EVERY MAN WILL DO HIS DUTY.',.5,.085,.092)]),stvincent=(.185,[('ST VINCENT . 1797.',.225,.085,.080),('M.L. WATSON . SCULP',.83,.085,.060)]),nile=(.105,[('NILE . 1798',.50,.050,.055),('MOORE, FRESSANGE & MOORE',.20,.050,.045),('W.F. WOODINGTON',.86,.050,.045)]),copenhagen=(.20,[('COPENHAGEN 1801',.49,.075,.075),('J. TERNOUTH',.84,.075,.055),('MOORE, FRESSANGE & MOORE',.17,.075,.045)]))     # height of the sill; words, place across, height above the foot, size (metres)
FR=.145     # width of the splay, metres
def finer(r,k,D):
    """lay the ninths over the quarters where there are any"""
    n=SET[k]['net'][0];T=glob.glob(f'{r}/out/net/u_{n}_*.npy');num=np.zeros_like(D);den=np.full_like(D,1e-3);num+=D*1e-3
    for f in T:
        x,y=map(int,f[:-4].split('_')[-2:]);t=np.load(f);h,w=t.shape;b=D[y:y+h,x:x+w];s=36.;lt,lb=G(t,s,mode='nearest'),G(b,s,mode='nearest');q=(t-lt)*np.sqrt(G((b-lb)**2,s,mode='nearest'))/np.maximum(np.sqrt(G((t-lt)**2,s,mode='nearest')),1e-6);Y,X=np.mgrid[:h,:w];e=np.clip(np.minimum(np.minimum(X,w-1-X),np.minimum(Y,h-1-Y))/70.,.0,1)**2;num[y:y+h,x:x+w]+=(lb+q)*e;den[y:y+h,x:x+w]+=e
    return (num/den).astype(np.float32)
def edges(h,r=6,lo=.035):
    """outlines pulled together into a clean step, the rounding inside a form left alone"""
    k=cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(2*r+1,)*2)
    for _ in range(2):a,b=cv2.erode(h,k),cv2.dilate(h,k);w=np.clip(((b-a)-lo)/.05,0,1);u=np.clip((h-a)/np.maximum(b-a,1e-5),0,1);u=1/(1+np.exp(-(u-.5)*9));h=h*(1-w)+w*(a+(b-a)*u)
    return G(h,.8).astype(np.float32)
def upright(h,k):
    """each figure moved whole to its true place on the wall. The photograph looks up, so what lies deeper is seen too high; the Trafalgar one was taken from close by,
    7.6 m out, 5.6 m below the middle and 1.3 m to the right, so there the slope changes over the panel, sideways too"""
    Y,X=np.mgrid[:H,:W].astype(np.float32);y=(H/2-.5-Y)*MM;x=(X-W/2+.5)*MM;near=k=='trafalgar';ty=(y+5.58)/7.62 if near else SET[k]['e'];tx=(x-1.29)/7.62 if near else 0.
    S=G(cv2.dilate(h,np.ones((9,9),np.uint8)),34 if near else 14);z=S
    for _ in range(12):z=cv2.remap(S,X+z*tx/MM,Y-z*ty/MM,cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE)
    return cv2.remap(h,(X+z*tx/MM).astype(np.float32),(Y-z*ty/MM).astype(np.float32),cv2.INTER_CUBIC,borderMode=cv2.BORDER_REPLICATE)
def heights(r,k,amt=.8,deep=.36):
    D=finer(r,k,layers(r,k));P=level(D,k);h=BACK+deep*G(np.clip(P,0,1.15)**.80,1.1).astype(np.float32);h=h+.55*(h-G(h,24));h=edges(h);h=carve(r,k,h,amt,hi=.95);h=BACK+np.maximum(h-BACK,0);top=.055;h=np.where(h>top,top+.10*np.tanh((h-top)/.10),h).astype(np.float32)
    y=(H/2-.5-np.arange(H))*MM*1.0;h=upright(h,k)
    # the planked deck slopes up to the sill; below the reading's lower edge the legs simply run down to it
    s1=H-SILL[k][0]/MM;yy=np.arange(H,dtype=np.float32)[:,None];e=1150.;low=np.clip((yy-e)/14,0,1);h=h*(1-low)+low*G(np.repeat(h[int(e)-6:int(e)-2].mean(0)[None],3,0),(0,5))[:1];dk=BACK+(-.03-BACK)*np.clip((yy-(s1-150))/150,0,1)**1.4;dk=dk-.004*np.exp(-(((np.arange(W)[None]+.35*(yy-s1))%62-31)/1.3)**2);h=np.maximum(h,dk-.0).astype(np.float32)
    SI,words=SILL[k];X=(np.arange(W)+.5)*MM;Y=(np.arange(H)+.5)*MM;d=np.minimum(np.minimum(X,W*MM-X)[None,:],Y[:,None]);u=np.clip((d-.034)/(FR-.034),0,1);f=np.where(d<.034,.022,BACK-.02+(.24)*(1-np.sqrt(np.clip(1-(1-u)**2,0,1))));f=np.where((d>.030)&(d<.044),-.006,f)
    # sill with raised letters
    s0=H-int(SI/MM);sy=(np.arange(H)[:,None]-s0)*MM;in_=(np.minimum(X,W*MM-X)>FR*.80)[None,:]&(sy>0);q=np.where(in_,-.012-.02*np.clip(1-sy/.018,0,1),-9.)
    z=4;im=Image.new('L',(W*z//2,int(SI/MM)*z//2),0);dr=ImageDraw.Draw(im)
    for t,cx,cy,hh in words:ft=ImageFont.truetype(FONT,int(hh/MM*z/2*1.35));b=dr.textbbox((0,0),t,font=ft);dr.text((W*z/2*cx-(b[2]+b[0])/2,(1-cy/SI)*im.size[1]-(b[3]+b[1])/2),t,fill=255,font=ft)
    L=cv2.resize(np.array(im),(W,int(SI/MM)),interpolation=cv2.INTER_AREA).astype(np.float32)/255;m=np.zeros((H,W),np.float32);m[s0:s0+L.shape[0]]=L;q=q+.013*G(m,.7)*(q>-1)
    fade=np.clip((d-FR*.55)/(FR*.35),0,1);h=np.where(sy>0,np.minimum(h,q+.12*np.clip(1-sy/.13,0,1)),h);return np.maximum(np.maximum(BACK-.03+(h-BACK+.03)*fade,f),q).astype(np.float32),h
def solid(h,cell,SI):
    c=Clay((-W*MM/2,-H*MM/2,-.33),(W*MM/2,H*MM/2,.17),cell,.02);x,y,z=[(np.arange(c.n[i])*c.c+c.lo[i]).astype(np.float32) for i in range(3)];U,V=np.meshgrid((x+W*MM/2)/MM-.5,(H*MM/2-y)/MM-.5,indexing='ij');sg=max(.1,.42*cell/MM);S=lambda a:cv2.remap(G(a,sg).astype(np.float32),U.astype(np.float32),V.astype(np.float32),cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE)
    A=S(h);gx,gy=np.gradient(A,c.c);sl=np.sqrt(1+np.minimum(gx**2+gy**2,9.));F=(z[None,None,:]-A[...,None])/sl[...,None]
    # behind an outline the stone is hollowed: how far in, and how thick the front form stays, grows from its edge
    r=max(2,int(round(.042/cell)));k=cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(2*r+1,)*2);lowr=G(cv2.erode(A,k),1.);st=A-lowr;edge=(cv2.erode(A,np.ones((3,3),np.uint8))<A-.045);d=edt(~edge).astype(np.float32)*cell;w=np.clip((st-.075)/.03,0,1)*(np.abs(x)[:,None]<W*MM/2-FR-.02)*(y[None,:]>-H*MM/2+SI+.03)*(y[None,:]<H*MM/2-FR-.02)
    # hollow drawn with smooth walls: its outline, its roof under the front form and its floor on what lies behind are all faired
    w=G(w.astype(np.float32),1.6);d=G(d,1.3);cut=w>.5;lat=(.5-w)*.06;th=.036+1.15*np.maximum(d-.004,0);roof=G(A,.9)-th;Q=np.maximum(np.maximum(z[None,None,:]-roof[...,None],(lowr+.005)[...,None]-z[None,None,:])*.75,lat[...,None]);F=np.maximum(F,-Q)
    # the steep outer wall itself goes, so that a lip of full thickness overhangs the hollow instead of a torn film
    raw=np.hypot(gx,gy);wl=G(((raw>2.2)&(A-lowr<st.max())&cut&(cv2.dilate(A,np.ones((3,3),np.uint8))-A>.012)).astype(np.float32),.9);Q=np.maximum((lowr+.005)[...,None]-z[None,None,:],((.42-wl)*.03)[...,None]);F=np.maximum(F,-Q);print('undercut over %.1f%% of the panel'%(100*cut.mean()));c.F=F.astype(np.float32);return c
if __name__=='__main__':
    r,k=sys.argv[1:3];cell=float(sys.argv[3]) if len(sys.argv)>3 else .008;h,_=heights(r,k);np.save(f'{r}/out/hC_{k}.npy',h);cv2.imwrite(f'{r}/out/C_{k}.jpg',np.hstack([shade(h,(-.75,.35,.6)),shade(h,(.75,.35,.6))]));np.save(f'{r}/out/hC_{k}.npy',h.astype(np.float32));print(k,'heights',h.min().round(2),h.max().round(2))
    if cell>0:c=solid(h,cell,SILL[k][0]);m=c.mesh(20000,.25,keep=lambda p:p[:,2]>-.315);save(f'battle{N[k]}',m,r+'/mesh',.05)
