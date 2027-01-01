"""Second step: the hind legs below the calf, which hair hides in the scan. The hock is modelled; cannon, pastern and hoof are the scan's own foreleg, drawn out."""
from scan import *
W='/tmp/s/ag/boudicca/out/w/'
c=lambda *a:np.array(a,float)
# joints of the upright, straight horse (left, up, forward; the scan's own unit)
J=dict(hip=c(1.1,-2.0,-3.2),stifle=c(1.55,-4.6,-2.3),hock=c(1.75,-7.35,-4.6),fetl=c(1.75,-10.8,-4.1),toe=c(1.8,-12.9,-4.95),elbow=c(1.35,-.2,4.1),carpus=c(1.88,.45,7.25),fetf=c(2.0,-.72,9.12),toef=c(2.1,-2.55,10.0))
def unit(a):return a/np.linalg.norm(a)
def build():
    z=np.load(W+'canon.npz');v,f=z['v'],z['f'].astype(np.int64);C=clay(v,f,.04,pad=.12)
    lo=c(-3,-13.6,-6.6);hi=v.max(0)+.15;K=Clay(tuple(lo),tuple(hi),.04,.1);i=np.round((C.lo-lo)/.04).astype(int);K.F[:]=.2
    # lay the scan's clay into the taller box
    P=np.stack(np.meshgrid(*[np.arange(n)*.04+l for n,l in zip(K.n,K.lo)],indexing='ij'),-1) if False else None
    for a in range(K.n[0]):
        y,zz=np.meshgrid(np.arange(K.n[1])*.04+K.lo[1],np.arange(K.n[2])*.04+K.lo[2],indexing='ij');p=np.stack([np.full_like(y,a*.04+K.lo[0]),y,zz],-1);g=(p-C.lo)/C.c;ok=((g>=0)&(g<np.array(C.F.shape)-1)).all(-1);r=np.full(y.shape,.2,np.float32);r[ok]=C.at(C.F,p[ok]);K.F[a]=r
    # the foreleg below the knee, moved to the hock
    a0,a1=J['carpus'],J['fetf'];ax=unit(a1-a0);L=np.linalg.norm(a1-a0);h0,h1=J['hock'],J['fetl'];bx=unit(h1-h0);M=np.linalg.norm(h1-h0)
    side=unit(np.cross(ax,c(0,-1,0)))*-1;side=unit(c(1,0,0)-ax*ax[0]);fr=np.cross(ax,side);S=np.stack([side,ax,fr]);s2=unit(c(1,0,0)-bx*bx[0]);T=np.stack([s2,bx,np.cross(bx,s2)])
    q=(v-a0)@S.T;k=(q[:,1]>.32*L)&(v[:,0]>0)&(v[:,2]>7);g=f[k[f].all(1)];u=np.unique(g);m=np.full(len(v),-1);m[u]=np.arange(len(u));g=m[g];q=q[u];t=q[:,1]/L
    y=np.where(t<1,t*M*(.80+.20*t),M+(q[:,1]-L)*1.12);w=1.08+.10*np.clip(1-t,0,1);p=np.column_stack([q[:,0]*w,y,q[:,2]*w]);V=p@T+h0;N=np.zeros_like(V)
    import fast_simplification
    # close the cut end
    from collections import Counter
    e=np.vstack([g[:,[0,1]],g[:,[1,2]],g[:,[2,0]]]);es=set(map(tuple,e));b=[(x,y_) for x,y_ in es if (y_,x) not in es];cc=V[[x for x,_ in b]].mean(0);V=np.vstack([V,cc]);g=np.vstack([g,[(y_,x,len(V)-1) for x,y_ in b]])
    leg=clay(V,g,.04,pad=.12)
    H=Clay(tuple(c(.6,-13.5,-6.4)),tuple(c(3.,-5.2,-2.6)),.04,.15);H.F[:]=.2
    for a in range(H.n[0]):
        y,zz=np.meshgrid(np.arange(H.n[1])*.04+H.lo[1],np.arange(H.n[2])*.04+H.lo[2],indexing='ij');p=np.stack([np.full_like(y,a*.04+H.lo[0]),y,zz],-1);r=np.full(y.shape,.2,np.float32);G=(p-leg.lo)/leg.c;ok=((G>=0)&(G<np.array(leg.F.shape)-1)).all(-1);r[ok]=leg.at(leg.F,p[ok]);H.F[a]=r
    k0=J['hock'];x=k0[0];A=lambda dx,up,back:k0+c(dx,0,0)-bx*up+unit(np.cross(c(1,0,0),bx))*back   # up the line of the cannon, back from it
    tip=A(0,.42,.80)
    H.tube([c(1.88,-6.15,-3.72),c(1.84,-6.7,-4.12),A(.02,.10,-.06)],[.60,.50,.46],.2)                  # shin bone to the joint
    H.tube([c(1.88,-6.0,-4.0),c(1.82,-6.62,-4.70),tip+c(0,.10,.08)],[.42,.26,.21],.2)                     # Achilles tendon
    H.tube([c(1.86,-6.3,-4.1),A(.0,.45,.42)],[.40,.24],.2)                                                # the web between
    H.tube([tip,A(0,-.05,.66),A(0,-.75,.52),A(0,-1.5,.42),A(0,-2.1,.34)],[.25,.27,.25,.22,.16],.14)       # heel bone and its ligament
    H.ell(A(0,-.10,.12),(.43,.54,.56),.2);H.ell(A(0,-.70,.04),(.40,.60,.47),.2);H.tube([A(0,-.6,.0),A(0,-1.3,.02),A(0,-1.9,.02)],[.42,.36,.30],.2)
    for s_ in(1,-1):H.ell(A(.34*s_,.24,-.04),(.15,.26,.26),.12).ell(A(.33*s_,-.42,-.06),(.14,.30,.24),.12)
    for s_ in(1,-1):
        H.score([A(.42*s_,.45,.36),A(.42*s_,.0,.44),A(.38*s_,-.8,.34),A(.33*s_,-1.7,.24),A(.30*s_,-2.6,.2)],.15,.055,.07)
        H.score([c(1.88+.46*s_,-5.9,-4.05),c(1.84+.38*s_,-6.6,-4.44),A(.28*s_,.42,.46)],.20,.08,.10)
        H.tube([A(.20*s_,.75,-.40),A(.32*s_,.1,-.38),A(.24*s_,-.8,-.38)],[.07,.08,.05],.07)
    H.ell(A(0,-.98,-.06),(.40,.42,.42),.15).ell(A(0,-1.25,-.04),(.36,.42,.36),.15)
    H.crisp(.7,.10,.02)
    for sg in(1,-1):
        for a in range(K.n[0]):
            xx=a*.04+K.lo[0]
            if xx*sg<.7:continue
            y,zz=np.meshgrid(np.arange(K.n[1])*.04+K.lo[1],np.arange(K.n[2])*.04+K.lo[2],indexing='ij');p=np.stack([np.full_like(y,abs(xx)),y,zz],-1);G=(p-H.lo)/H.c;ok=((G>=0)&(G<np.array(H.F.shape)-1)).all(-1);r=np.full(y.shape,.3,np.float32);r[ok]=H.at(H.F,p[ok]);F=K.F[a];kk=.14;h=np.maximum(kk-np.abs(F-r),0)/kk;K.F[a]=np.minimum(F,r)-h*h*kk*.25
    return K
if __name__=='__main__':
    from skimage.measure import marching_cubes
    from rearing import plot
    K=build();v,f,_,_=marching_cubes(np.pad(np.clip(K.F,-.16,.16),1,constant_values=.16),0.);v=(v-1)*K.c+K.lo
    if np.einsum('ij,ij->i',v[f[:,0]],np.cross(v[f[:,1]],v[f[:,2]])).sum()<0:f=f[:,::-1]
    f=biggest(v,f.astype(np.int64));u,i=np.unique(f,return_inverse=True);v=v[u];f=i.reshape(-1,3);print(v.shape,f.shape,v.min(0),v.max(0));np.savez(W+'horse0.npz',v=v,f=f);plot(v,f,1,W+'q1.jpg',150,(-3.6,-9),900,1500);plot(v,f,-1,W+'q2.jpg',60,(2,-2),1050,1500)
