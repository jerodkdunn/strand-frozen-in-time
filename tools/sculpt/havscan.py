"""Havelock from "Sir Henry Havelock - Statue Scan" by JackMGlauser (CC BY 4.0, zenodo.org/records/10271817)"""
from scan import *
import sys
TALL=3.30     # sole to crown of the figure alone, metres
def points(raw):
    z=np.load(raw);v=z['v'].astype(float);f=biggest(v,z['f'].astype(np.int64));v=np.stack([v[:,2],v[:,1],-v[:,0]],1);k=TALL/36.6;v*=k;y0=12.35*k;m=(v[:,1]>y0)&(v[:,1]<y0+.12);v-=[(v[m,0].min()+v[m,0].max())/2,y0,(v[m,2].min()+v[m,2].max())/2]
    e=np.stack([np.linalg.norm(v[f[:,i]]-v[f[:,(i+1)%3]],axis=1) for i in range(3)],1).max(1);b=np.zeros(len(v));np.maximum.at(b,f.ravel(),np.repeat(e,3));n=normals(v,f);r=np.maximum(abs(v[:,0]),abs(v[:,2]));ok=(b>0)&(b<.03)&(np.linalg.norm(n,axis=1)>.5)&(v[:,1]>-.05)&~((v[:,1]<.02)&(r>.62));print('kept',ok.sum(),'median edge mm',np.median(e)*1000,'base',np.ptp(v[m],axis=0));return v[ok],n[ok]
def finish(V,F,cell=.0052,tris=13000):
    top=V[:,1].max();k=(V[:,1]>-.12);F=F[k[F].all(1)] if False else F;V=denoise(V,F,s=.0115-.0070*np.maximum(np.clip((V[:,1]-(top-.50))/.08,0,1),np.clip((.25-np.linalg.norm(V-np.array([.06,2.72,.25]),axis=1))/.05,0,1)),edge=.55,grain=4.,log='havelock');c=clay(V,F,cell);print('grid',c.F.shape,flush=True);y=np.arange(c.n[1])*cell+c.lo[1];ce=V[V[:,1]>top-.05].mean(0);print('top',top,'crown',ce)
    face=np.clip((y-(top-.55))/.05,0,1)[None,:,None];calm(c,1-face*.8,1.);deepen(c,np.float32(1),6.,.7)
    c.ell((ce[0],ce[1]-.105,ce[2]),(.135,.145,.165),.03);g=np.random.default_rng(2);T=c.F.copy()
    for i in range(34):       # short waved hair over the part no camera saw
        a=i*2.399;r=.02+.13*(i/34)**.6;p=np.array([ce[0]+r*math.sin(a),top+.09,ce[2]+1.15*r*math.cos(a)]);d=np.array([math.sin(a)+.3,-.1,math.cos(a)+.2]);P=[];ph=g.random()*6
        while c.at(T,p)>.003 and p[1]>top-.3:p[1]-=.003
        for j in range(6):n=c.grad(T,p,.008);p=p-n*(c.at(T,p)-.001);P.append(p.copy());q=d-n*(d@n);q/=np.linalg.norm(q)+1e-9;q=q+np.cross(n,q)*.6*math.sin(ph+j);p=p+q*.022
        c.tube(P,np.array([.005,.012,.014,.012,.008,.002]),.006,3,gn=3,gd=.3,gp=ph,flat=.7)
    cut(c,0.);return c.mesh(tris,.2,focus=((ce[0],top-.17,ce[2]),.26,2.))
if __name__=='__main__':
    if sys.argv[-1]!='clay':P,N=points('/tmp/s/scan/hav_raw.npz');V,F=seal(P,N,10);print('seal',V.min(0),V.max(0));np.savez('/tmp/s/scan/hav_seal.npz',v=V.astype(np.float32),f=F.astype(np.int32))
    z=np.load('/tmp/s/scan/hav_seal.npz');save('havelock',finish(z['v'].astype(float),z['f'].astype(np.int64)),'/tmp/s/scan/out',.022)
