"""Look at one admiral's head alone through the matched cameras: photograph, clay, and the clay's outline and chief marks drawn over the photograph.
headview.py jellicoe|beatty|cunningham [cell] : out/hv_<name>.jpg, and the chief proportions beside the marks found in the photographs"""
from busts import *
CROP=dict(jellicoe=(('218',(540,70,770,390)),('221',(0,0,0,0)),('219',(0,0,0,0)),('222',(0,0,0,0))),beatty=(),cunningham=())
def crops(h,n,S):
    o=[]
    P=np.array([(x,y,z) for x in(-.095,.095) for y in(1.50,1.765+.06) for z in(-.06,.10)])
    for k in PH[n]:q=S[k].px((P@np.eye(3)));a,b=q.min(0),q.max(0);m=(b-a)*.05;o.append((k,(*(a-m),*(b+m))))
    return o
def view(h,n,ks=None,H=760,name=None,marks=()):
    S=sights(h,n);R=[]
    for k,b in crops(h,n,S):
        if ks and k not in ks:continue
        z=H/(b[3]-b[1]);I=S[k].look(*b,z,panes=2);w=I.shape[1]//2;ph,cl=I[:,:w],I[:,w:];T=S[k].skinmap(b,None,z)[:ph.shape[0],:w];T=np.pad(T,((0,ph.shape[0]-T.shape[0]),(0,w-T.shape[1])),mode='edge');ov=ph.copy();e=np.zeros(T.shape,bool);t=np.where(T<0,99,T);e[:-1]|=np.abs(np.diff(t,axis=0))>.012;e[:,:-1]|=np.abs(np.diff(t,axis=1))>.012;ov[e]=(40,40,255)
        for i in marks:q=(S[k].px(h.N[i][None])[0]-[b[0],b[1]])*z;cv2.circle(ov,(int(q[0]),int(q[1])),3,(0,255,0),-1)
        for im in(ph,ov):
            for g in range(0,int(b[3]-b[1]),20):
                y=int((np.ceil(b[1]/20)*20+g-b[1])*z);cv2.putText(im,str(int(np.ceil(b[1]/20)*20+g)),(0,y),0,.35,(0,255,255),1) if 0<y<H else 0
            for g in range(0,int(b[2]-b[0]),20):
                x=int((np.ceil(b[0]/20)*20+g-b[0])*z);cv2.putText(im,str(int(np.ceil(b[0]/20)*20+g)),(x,10),0,.33,(0,255,255),1)
        R.append(np.hstack([ph,cl,ov]))
    return R
if __name__=='__main__':
    n=sys.argv[1];cell=float(sys.argv[2]) if len(sys.argv)>2 else .0022;h=DO[n][0](cell);R=view(h,n,marks=(10,151,9,168,6,1,2,98,327,61,291,0,17,152,172,397,127,356,33,133,263,362,70,300,107,336,50,280,205,425))
    h_=max(r.shape[0] for r in R)
    for i,r in enumerate(R):cv2.imwrite(f'{ROOT}/out/hv_{n}_{i}.jpg',r,[1,90]);print(i,r.shape)
