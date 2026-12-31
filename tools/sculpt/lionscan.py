"""Landseer's lion from the scan "Nelson's Column Lion" by JackMGlauser (CC BY 4.0, zenodo.org/records/10346362)"""
from scan import *;from snap import snap
import sys
def lion(raw,LEN=6.35,cell=.0085):
    z=np.load(raw);v=z['v'].astype(float);f=z['f'].astype(np.int64);f=biggest(v,f)
    # the slab's own edges give the axes: level and square it, nose to +z
    k=LEN/28.0;v=v*k;v-=[(v[:,0].min()+v[:,0].max())/2,v[:,1].min(),(v[:,2].min()+v[:,2].max())/2]
    e=np.stack([np.linalg.norm(v[f[:,i]]-v[f[:,(i+1)%3]],axis=1) for i in range(3)],1).max(1);big=np.zeros(len(v));np.maximum.at(big,f.ravel(),np.repeat(e,3));n=normals(v,f)
    ok=(big<.035)&(big>0)&(np.linalg.norm(n,axis=1)>.5);P=v[ok];N=n[ok]
    top=(P[:,1]>v[:,1].max()-.30);print('kept',ok.mean().round(3),'near crown',top.sum(),'median edge mm',round(float(np.median(e))*1000,1),flush=True)
    return v,f,n,P,N,ok
def finish(V,F,cell=.0085,tris=26000):
    c=clay(V,F,cell);y=np.arange(c.n[1])*cell+c.lo[1];z=np.arange(c.n[2])*cell+c.lo[2]
    # the flanks and rump are smooth bronze: their pits are camera noise. Face, mane and paws keep everything.
    w=np.clip((.10-z)/.35,0,1)[None,None,:]*np.clip((y-.22)/.12,0,1)[None,:,None];w=np.maximum(w*.95,.0);calm(c,w.astype(np.float32),2.3);calm(c,(1-w)*.8,.9);deepen(c,(1-w)*1.,5.,1.25)
    # crown, never seen from the ground: domed, with locks thrown forward and to the sides from the centre
    ce=V[(V[:,1]>V[:,1].max()-.12)].mean(0);print('crown',ce.round(3));c.ell((ce[0],ce[1]-.17,ce[2]-.12),(.21,.185,.33),.09);g=np.random.default_rng(4);T=c.F.copy()
    for i in range(30):
        a=i*2.399;r=.03+.20*(i/30)**.6;p=np.array([ce[0]+r*math.sin(a),ce[1]+.05,ce[2]-.10+1.3*r*math.cos(a)]);
        while c.at(T,p)>.004 and p[1]>2.6:p[1]-=.004
        d=np.array([math.sin(a)*.9,-.1,math.cos(a)+.35]);d/=np.linalg.norm(d);P=[];ph=g.random()*6.28
        for j in range(8):
            n=c.grad(T,p,.012);p=p-n*(c.at(T,p)-.002);P.append(p.copy());q=d-n*(d@n);q/=np.linalg.norm(q)+1e-9;q=q+np.cross(n,q)*.55*math.sin(ph+j*.9);p=p+q*.040
        c.tube(P,np.array([.008,.020,.028,.029,.026,.020,.012,.003]),.012,3,gn=3,gd=.34,gp=ph,flat=.8)
    cut(c,0.);c.lo=c.lo.copy();return c.mesh(tris,.34,focus=((ce[0],ce[1]-.45,ce[2]+.30),.62,1.75))
if __name__=='__main__':
    if len(sys.argv)<2 or sys.argv[1]!='clay':v,f,n,P,N,ok=lion('/tmp/s/scan/lion_raw.npz');V,F=seal(P,N,10);np.savez('/tmp/s/scan/lion_seal.npz',v=V.astype(np.float32),f=F.astype(np.int32))
    z=np.load('/tmp/s/scan/lion_seal.npz');save('lion',finish(z['v'].astype(float),z['f'].astype(np.int64)),'/tmp/s/scan/out',.045)
