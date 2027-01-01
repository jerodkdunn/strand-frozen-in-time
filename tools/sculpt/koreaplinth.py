"""The bronze plinth of the Korean War soldier: a smooth battered front for the lettering under a broken ledge of slate. Axes as koreaman.py. python3 koreaplinth.py cell [save]"""
from koreatools import *
import sys
def build(cell):
    c=Clay((-.56,-.06,.04),(.56,.80,1.58),cell,.02);X,Y,Z=np.meshgrid(*[np.arange(n)*c.c+o for n,o in zip(c.n,c.lo)],indexing='ij');g=np.random.default_rng(5)
    from scipy.ndimage import map_coordinates
    def noise(u,v,w,f,seed):
        q=np.random.default_rng(seed).random((64,)*3).astype(np.float32);return map_coordinates(q,[np.mod(u*f,60),np.mod(v*f,60),np.mod(w*f,60)],order=1)
    def cells(u,v,w,f,seed):   # broken slabs: nearest of scattered points, so that faces meet in sharp arrises
        g=np.random.default_rng(seed);n=int(46);P=g.random((n,3))*[1.3,.5,1.7]+[-.65,.45,0.];A=np.stack([u,v*f,w],-1);d=np.full(u.shape,1e9,np.float32);i=np.zeros(u.shape,np.int16)
        for k,p in enumerate(P):q=((A-p*[1,f,1])**2).sum(-1);m=q<d;d=np.where(m,q,d);i=np.where(m,k,i)
        return g.random(n)[i],g.standard_normal((n,3))[i]
    sl=(1.521-1.12)/.581;zf=1.521-np.clip(Y,0,.581)*sl;edge=.474+.004*(noise(X,Y,Z,9,1)-.5);F=np.maximum(np.maximum(np.abs(X)-edge,(Z-zf)*.823),.06-Z)
    # the ledge: slabs tilted each its own way, higher at the corners and toward the stone, trodden flat under the boots
    h,nn=cells(X,np.full_like(Y,.6),Z,1.,7);h2,n2=cells(X*1.6,np.full_like(Y,.55),Z*1.6,1.,11)
    top=.545+.045*h+.016*h2+.085*ss(X,.20,.48)*(1-ss(Z,.60,1.05))+.045*ss(-X,.20,.48)*ss(Z,.45,.8)+.05*ss(.25-Z,0,.2)+(nn[...,0]*(X)+nn[...,2]*(Z-.6))*.060+.022*(noise(X,Y,Z,22,2)-.5)
    for x,z in((-.27,.67),(.29,.68)):r=np.hypot((X-x)/1.,(Z-z)/1.75);w=1-ss(r,.085,.15);top=top*(1-w)+.545*w
    over=.040*ss(Y,.48,.54)*(.25+.9*h2)+.02*(noise(X,Y*3,Z,14,4)-.5)*ss(Y,.44,.54);R=np.maximum(np.maximum(np.abs(X)-edge-over*.45,(Z-zf)*.823-over),np.maximum(.06-Z,.44-Y));F=np.maximum(np.minimum(F,R),(Y-top)*.9)
    # lines of cleavage in the broken edge, and runs of metal below it
    cl=.006*np.abs(np.mod(Y*9+X*7.1+5*noise(X,Y,Z,7,6),1)-.5)*2*ss(Y,.47,.52);F=F+cl*(np.abs(F)<.05)
    n9=noise(X,np.zeros_like(Y),Z,11,9);dr=noise(X,Y*.12,Z,24,8);drip=.016*np.clip(dr-.42,0,1)*2*ss(Y,.50-.11*n9,.53-.05*n9);F=F-drip*(np.abs(F)<.05)
    from scipy.ndimage import gaussian_filter
    # flakes of slate hanging over the smooth faces, each a wedge with one sharp side
    u=np.where((Z-zf)*.823>np.abs(X)-edge,X,Z+3.1);r_=np.random.default_rng(21).random((3,400));w_=.5+(u+1.2)/.074+.9*(noise(u,np.zeros_like(u),np.zeros_like(u),9,12)-.5);k_=np.clip(w_.astype(int),0,399);f_=w_-k_;pk=.25+.5*r_[0][k_];tr=np.where(f_<pk,f_/pk,(1-f_)/(1-pk));ln_=(.030+.095*r_[1][k_]**1.5)*tr**.8;ln_=np.where((np.abs(X)<.385)&((Z-zf)*.823>np.abs(X)-edge),ln_*.38-.008,ln_);th=(.005+.019*r_[2][k_])*(.35+.65*f_)
    F=F-th*ss(Y-(.548-ln_),0,.006)*(np.abs(F)<.06)*(Y<top+.02)
    F=np.maximum(F,(Y-top)*.9)
    F=gaussian_filter(np.clip(F,-.03,.03),.8)
    c.F=np.maximum(F+.0008*(noise(X,Y,Z,40,3)-.5)*2,-.0-Y).astype(np.float32);return c
if __name__=='__main__':
    c=build(float(sys.argv[1]))
    if len(sys.argv)>2:m=c.mesh(5000,.2,smooth=.9);save('koreaplinth',m,'/tmp/s/ag/korea/mesh')
    sys.path.insert(0,'/tmp/s/ag/korea/py');from view import *
    v,f,n=field_mesh(c.F,c.lo,c.c);np.savez('/tmp/s/ag/korea/out/p.npz',v=v,f=f,n=n)
