"""Eleanor Cross at Charing Cross, from a photo scan by artfletch (CC BY 4.0, zenodo.org/records/10346859)"""
from scan import *
import sys
TALL=21.3;K=TALL/37.23
def points(raw):
    z=np.load(raw);v=z['v'].astype(float);f=z['f'].astype(np.int64);n=normals(v,f);e=np.stack([np.linalg.norm(v[f[:,i]]-v[f[:,(i+1)%3]],axis=1) for i in range(3)],1).max(1);b=np.zeros(len(v));np.maximum.at(b,f.ravel(),np.repeat(e,3))
    m=(v[:,1]>-10)&(v[:,1]<0);ce=[(v[m,i].min()+v[m,i].max())/2 for i in(0,2)];v=(v-[ce[0],-18.0,ce[1]])*K;b*=K;print('centre',ce,'median edge mm',np.median(e)*K*1000)
    D=np.array([[math.sin(a),math.cos(a)] for a in np.arange(8)*math.pi/4]);R=(v[:,[0,2]]@D.T).max(1);y=v[:,1];ok=(b>0)&(b<.12)&(np.linalg.norm(n,axis=1)>.5)&(y>-.02)
    # the plinth: eight equal sides, so whatever stands further out than most at its height does not belong
    Y=np.arange(0,3.0,.03)
    for q in Y:
        s=ok&(y>=q)&(y<q+.03)
        if s.sum()>50:
            side=(v[s][:,[0,2]]@D.T).argmax(1);lim=np.median([np.percentile(R[s][side==i],85) for i in range(8) if (side==i).sum()>8]);i=np.where(s)[0];ok[i[R[s]>lim+.03]]=False
    ok&=R<np.interp(y,[0,3,6,12,21.3],[2.6,2.1,1.95,1.6,.7]);P=v[ok];N=n[ok]
    # the corner where somebody was sitting: borrow the opposite side
    a=np.degrees(np.arctan2(P[:,0],P[:,2]));low=P[:,1]<1.75;bad=low&(a>10)&(a<85);opp=low&(a<-95)&(a>-170);P=np.vstack([P[~bad],P[opp]*[-1,1,-1]]);N=np.vstack([N[~bad],N[opp]*[-1,1,-1]]);print('points',len(P),flush=True);return P,N
def finish(V,F,cell=.0165,tris=42000):
    c=clay(V,F,cell);print('grid',c.F.shape,'top',V[:,1].max(),flush=True);calm(c,np.float32(.7),.8);deepen(c,np.float32(1),4.,.8);# the plinth stands on nothing: carry its sloping sides straight down through the paving
    D=np.array([[math.sin(a),math.cos(a)] for a in np.arange(8)*math.pi/4]);R=(V[:,[0,2]]@D.T).max(1);y=V[:,1];Y=np.arange(.45,.85,.05);r=[np.median(R[(y>=q)&(y<q+.05)]) for q in Y];k=np.polyfit(Y,r,1);print('plinth',k.round(3))
    X=np.arange(c.n[0])*cell+c.lo[0];Z=np.arange(c.n[2])*cell+c.lo[2];O=(X[:,None,None]*D[:,0]+Z[None,:,None]*D[:,1]).max(-1)
    for j in range(int((.5-c.lo[1])/cell)):h=c.lo[1]+j*cell;c.F[:,j]=np.maximum(c.F[:,j],O-np.polyval(k,max(h,0))-.004)
    cut(c,.03);return c.mesh(tris,.9)
if __name__=='__main__':
    if sys.argv[-1]!='clay':P,N=points('/tmp/s/scan/ele_raw.npz');V,F=seal(P,N,11);print('seal',V.min(0),V.max(0));np.savez('/tmp/s/scan/ele_seal.npz',v=V.astype(np.float32),f=F.astype(np.int32))
    z=np.load('/tmp/s/scan/ele_seal.npz');save('eleanor',finish(z['v'].astype(float),z['f'].astype(np.int64)),'/tmp/s/scan/out',.07)
