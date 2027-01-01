"""lay a mesh (or the posed body) over the photographs, from the solved cameras"""
from erospose import *
import cv2
W=os.path.abspath('../..')
def draw(v,f,n,cm,pic=True):
    fo=VIEWS[n][0];im=cv2.imread(f'{W}/refs/{n}.jpg');a=cm[str(n)];uv=cam(np.array(a),v,fo,C0);y,q=np.radians(a[:2]);D=np.array([math.sin(y)*math.cos(q),math.sin(q),math.cos(y)*math.cos(q)]);t=v[f];nr=np.cross(t[:,1]-t[:,0],t[:,2]-t[:,0]);nr/=np.linalg.norm(nr,axis=1,keepdims=True)+1e-12;L=np.array([.4,.8,.45]);L/=np.linalg.norm(L);z=(t.mean(1)@D);o=np.argsort(z);k=(nr@D)>-.1;S=(60+150*np.clip(nr@D,0,1)*.5+90*np.clip(nr@L,0,1)).astype(int);out=np.full_like(im,255);mk=np.zeros(im.shape[:2],np.uint8)
    for i in o:
        if k[i]:p=np.round(uv[f[i]]*8).astype(np.int32);c=int(S[i]);cv2.fillConvexPoly(out,p,(c,c,c),cv2.LINE_AA,3);cv2.fillConvexPoly(mk,p,255,8,3)
    return im,out,mk
def sheet(v,f,cm,name,ns=(59,60,61,64,62),box=None,H=900):
    R=[]
    for n in ns:
        im,o,mk=draw(v,f,n,cm);B={59:(400,60,930,760),60:(220,60,1220,1360),61:(350,160,1150,1270),64:(200,60,770,800),62:(330,250,640,690)}[n] if box is None else box[n];x0,y0,x1,y1=B;im,o,mk=[q[y0:y1,x0:x1] for q in(im,o,mk)];cn=cv2.findContours(mk,cv2.RETR_LIST,cv2.CHAIN_APPROX_NONE)[0];A=im.copy();s=H/(y1-y0);rs=lambda q:cv2.resize(q,None,fx=s,fy=s,interpolation=cv2.INTER_CUBIC);A=rs(A);cn=[np.round(c*s).astype(int) for c in cn if len(c)>30];cv2.drawContours(A,cn,-1,(40,60,255),1,cv2.LINE_AA);R.append(np.hstack([A,rs(o)]))
    rows=[np.hstack(R[:2]),np.hstack(R[2:4]),R[4] if len(R)>4 else None];rows=[r for r in rows if r is not None];w=max(r.shape[1] for r in rows);rows=[cv2.copyMakeBorder(r,0,8,0,w-r.shape[1],cv2.BORDER_CONSTANT) for r in rows];O=np.vstack(rows);k=min(1,1990/max(O.shape[:2]));cv2.imwrite(f'{W}/out/{name}.jpg',cv2.resize(O,None,fx=k,fy=k,interpolation=cv2.INTER_AREA),[1,90])
if __name__=='__main__':
    Q=json.load(open('eros_pose.json'));v=body();p,j,G,lab=pose(v,{k:tuple(a) for k,a in Q['pose'].items()});f=base()[1];T=np.vstack([f[:,[0,1,2]],f[:,[0,2,3]]]);sheet(p,T,Q['cams'],'eros_over',(60,61,59,64))
