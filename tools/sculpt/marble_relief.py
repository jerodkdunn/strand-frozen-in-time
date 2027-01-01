"""Relief carving for Marble Arch: real bodies posed and draped in the round, then pressed towards the wall the way a relief carver does.
Panel space: x to the viewer's right, y up, z out from the wall."""
from dress import *
from body import _joint
P0=lambda *a:np.array(a,float)
def shade(c,out,box=None,k=1.,light=(-.45,.62,.62),photo=None):
    """a quick look straight on, lit from the upper left"""
    from PIL import Image
    F=c.F;n=F.shape[2];s=F<0;top=np.where(s.any(2),n-1-np.argmax(s[:,:,::-1],2),0);i=np.clip(top,0,n-2);a=np.take_along_axis(F,i[...,None],2)[...,0];b=np.take_along_axis(F,(i+1)[...,None],2)[...,0];z=(i+np.where(s.any(2),np.clip(a/(a-b+1e-9),0,1),0))*c.c+c.lo[2]
    gx=np.gradient(z,c.c,axis=0);gy=np.gradient(z,c.c,axis=1);N=np.stack([-gx,-gy,np.ones_like(z)],-1);N/=np.linalg.norm(N,axis=-1,keepdims=True);L=np.array(light);L=L/np.linalg.norm(L);d=np.clip((N*L).sum(-1),0,1)
    ao=np.clip(1-np.clip(gaussian_filter(z,.05/c.c)-z,0,.2)*7,.25,1)*np.clip(1-np.clip(gaussian_filter(z,.018/c.c)-z,0,.2)*12,.35,1);sh=np.ones_like(z);h=z.copy()
    for q in range(1,int(.3/c.c)):
        dx=int(round(-L[0]*q/max(abs(L[0]),abs(L[1]))));dy=int(round(-L[1]*q/max(abs(L[0]),abs(L[1]))));w_=int(.3/c.c)+2;Z_=np.pad(z,w_,constant_values=-9);r=np.roll(np.roll(Z_,dx,0),dy,1)[w_:-w_,w_:-w_]-q*c.c*L[2]/max(abs(L[0]),abs(L[1]));sh=np.where(r>z+.004,0.,sh)
    im=np.clip(((.25*ao+.60*d*gaussian_filter(sh,.7)*(.5+.5*ao)))*255,0,255).astype(np.uint8);I=Image.fromarray(im.T[::-1]).resize((int(im.shape[0]*k),int(im.shape[1]*k)),3)
    if photo:p=Image.open(photo).convert('L');p=p.resize((int(p.width*I.height/p.height),I.height));S=Image.new('L',(I.width+p.width,I.height));S.paste(I,(0,0));S.paste(p,(I.width,0));I=S
    I.save(out,quality=90)
def body(c,P,scale,pelvis,sex='female',muscle='averagemuscle',age='young',sub=1,**k):
    """a posed person with the pelvis where it is wanted"""
    v=shaped(sex=sex,age=age,muscle=muscle,**k);v=(v-[0,v[base()[1]].reshape(-1,3)[:,1].min(),0])*scale;j=pose(v,P)[1];m=Man(c,P,scale=scale,at=tuple(P0(*pelvis)-j['root']),sub=sub,sex=sex,age=age,muscle=muscle,**k)
    if m.fit is None:   # an old head is longer than the one the points were written on
        e=lambda w:((w[_joint('joint-l-eye')].mean(0)+w[_joint('joint-r-eye')].mean(0))/2,w[_joint('joint-mouth')].mean(0));w=shaped();w=w-[0,w[base()[1]].reshape(-1,3)[:,1].min(),0];(a,a1),(b,b1)=e(w),e(m.v);m.fit=(a,b,np.linalg.norm(b-b1)/np.linalg.norm(a-a1))
    return m
def flatten(c,sq,depth=.36,back=-.03,smooth=.0,gain=1.,crisp=0,z0=0.):
    """press the depth by sq; the wall is z0"""
    d=Clay((c.lo[0],c.lo[1],back),(c.lo[0]+(c.n[0]-1)*c.c,c.lo[1]+(c.n[1]-1)*c.c,depth),c.c,.02);d.n[:2]=np.minimum(d.n[:2],c.n[:2]);d.F=np.full(d.n,1e3,np.float32);z=np.arange(d.n[2])*d.c+d.lo[2];k=np.clip((z/sq+z0-c.lo[2])/c.c,0,c.n[2]-1.001);i=k.astype(int);f=(k-i).astype(np.float32);G=np.clip(c.F[:d.n[0],:d.n[1]],-.2,.2);G=G[:,:,i]*(1-f)+G[:,:,i+1]*f
    gx,gy,gz=np.gradient(G,d.c);g=np.sqrt(gx**2+gy**2+gz**2);d.F=(G/np.clip(g,.7,2.6)).astype(np.float32)
    if smooth:d.F=gaussian_filter(d.F,smooth)
    from scipy.ndimage import label
    l,q=label(d.F<0);n=np.bincount(l.ravel());bad=(l>0)&(n[l]<n[1:].max()*.004);d.F=np.where(gaussian_filter(bad.astype(np.float32),1.2)>.02,np.maximum(d.F,d.c),d.F).astype(np.float32)
    if crisp:d.crisp(crisp,.022,.010).crisp(crisp*.6,.05,.012)
    return d
def add(d,o,k=0):G=o.F if hasattr(o,'F') else o;q=tuple(slice(0,min(a,b)) for a,b in zip(d.F.shape,G.shape));d.F[q]=np.minimum(d.F[q],G[q]).astype(np.float32)
def ribbon(c,P,W,nf=3,amp=.03,t=.012,ph=0.,hem=.0,grow=.6,k=.004,n=90,zig=1.,nu=61,q0=0.):
    """a length of cloth: runs along P, W is the half width vector at each point; folds run its length and open out towards the end, the hem swallow-tails"""
    P=np.asarray(P,float);W=np.asarray(W,float);A=spline(P,max(4,n//len(P)));B=spline(W,max(4,n//len(P)));m=len(A);T=np.gradient(A,axis=0);T/=np.linalg.norm(T,axis=1,keepdims=True)+1e-9;N=np.cross(T,B);N/=np.linalg.norm(N,axis=1,keepdims=True)+1e-9;N*=np.sign(N[:,2:3]+1e-9);u=np.linspace(-1,1,nu);q=np.linspace(q0,1,m)
    a=nf*math.pi*u[:,None]+ph;tri=2/math.pi*np.arcsin(np.sin(a+.5*q[None]));s=.65*tri+.35*np.sin(a+.5*q[None]);z=amp*(q[None]**grow)*s
    lat=.55*zig*np.cos(a+.5*q[None])*np.linalg.norm(B,axis=1)[None]/(nf*math.pi)*q[None]**grow     # overlapping of the folds
    X=A[None]+B[None]*u[:,None,None]+N[None]*z[...,None]+(B/np.linalg.norm(B,axis=1,keepdims=True))[None]*lat[...,None];X=X+T[None]*(hem*np.abs(tri)*np.clip((q-.6)/.4,0,1)[None])[...,None]
    th=np.full((nu,m),t);th[:,-2:]*=1.6;th[[0,-1]]*=1.5;c.sheet(X,th,k);return X
def feathers(c,edge,tips,z=0.,w=.05,rows=((1.,0.),(.62,.020),(.40,.036),(.22,.048)),n=(13,12,11,10),t=.34,arm=.05):
    """a wing seen flat. edge: leading edge from shoulder to wrist; tips: where the longest feathers end, in the same order"""
    edge=[(*p,0.)[:3] for p in edge];tips=[(*p,0.)[:3] for p in tips]
    E=spline(np.array(edge,float),12);T=spline(np.array(tips,float),12);pick=lambda A,u:A[min(len(A)-1,int(u*(len(A)-1)+.5))]
    for (L,dz),m in zip(rows,n):
        for i in range(m):
            u=(i+.5*(rows.index((L,dz))%2))/(m-.5);a=pick(E,u);b=pick(T,u);e=a+(b-a)*L*(.96+.04*((i*7)%3));d=e-a;l=np.linalg.norm(d);nn=P0(-d[1],d[0],0)/l;bow=nn*l*.05;ww=w*(.75+.35*L)
            Q=[a+(0,0,z+dz*.6),a+d*.35+bow+(0,0,z+dz),a+d*.75+bow+(0,0,z+dz*.9),a+d*.94+bow*.4+(0,0,z+dz*.6+.004),e+(0,0,z+dz*.5)];c.tube(Q,np.array([ww*.6,ww,ww,ww*.8,ww*.22]),.0015,5,flat=t,axis=(.25,.1,1.))
            c.score([Q[1],Q[2],Q[3]],.007,.004,.002,5)
    c.tube(E+[0,0,z+.05],np.interp(np.linspace(0,1,len(E)),[0,.5,1],[arm*1.15,arm,arm*.7]),.02,1,flat=.7,axis=(0,0,1))
def wreath(c,p,R,r,z=0.,n=13,tilt=1.):
    for i in range(n):
        for s in(-1,1):
            a=6.283*(i+.25*s)/n;q=P0(R*math.cos(a)*tilt,R*math.sin(a),0);t=P0(-math.sin(a),math.cos(a),0)+P0(math.cos(a),math.sin(a),0)*.45*s;t/=np.linalg.norm(t);l=R*.38;c.tube([p+q-t*l*.6,p+q+(0,0,r*.5),p+q+t*l*.9],[r*.5,r*.72,r*.10],.004,3,flat=.55,axis=(0,0,1))
    c.tube([p+P0(R*math.cos(a)*tilt,R*math.sin(a),-r*.2) for a in np.linspace(0,6.283,30)],r*.75,.004,1)
def knot_hair(c,m,knot=(0,1.70,-.085),style='knot',nl=12,band=True,vol=1.):
    """parted hair waved back from the brow to a knot, sharp strands"""
    H=lambda p:m.at('head',p);S=m.G['head'];s=m.s*(m.fit[2] if m.fit else 1);kn=P0(*knot);o=c.off.copy(),c.R.copy()
    c.frame(H((0,1.700,.010)),S);c.ell((0,0,0),P0(.080,.082,.100)*s*vol,.008*s);c.frame(*o)
    for sd in(-1,1):
        for r in range(nl):
            u=r/(nl-1);st=P0(sd*.004,1.782-.010*u-.05*max(0,u-.4),.085-.175*u);lo=P0(sd*(.088-.012*u),1.690-.010*u,.058-.115*u);md=(st+lo)/2+P0(sd*.026,.024,.010-.01*u);en=kn+P0(sd*.012,.02*(.5-u),.02);Q=spline(np.array([st,md,lo,(lo*.45+en*.55)+P0(sd*.018,-.004,-.005),en]),6);t=np.linspace(0,1,len(Q));Q=Q+P0(sd*.6,.6,.2)*(.006*np.sin(t*17+u*2.4)*np.sin(np.pi*t))[:,None]
            X=np.array([H(p) for p in Q]);d=c.at(c.F,X);n=c.grad(c.F,X,c.c*1.5);X=X+n*np.clip(.003*s-d,-.01,.02)[:,None];c.tube(X,(.004+.0085*np.sin(np.pi*np.clip(t*.92+.04,0,1))**.6)*s,.0012,1,gn=3,gd=.34,gp=r,flat=.7)
    if style=='knot':
        c.frame(H(kn),S);c.ell((0,0,-.012*s),P0(.040,.036,.036)*s,.004)
        for a in range(4):c.tube([P0(.034*math.cos(b+a*1.6),.030*math.sin(b+a*1.6),-.020-.018*math.sin(b))*s for b in np.linspace(0,2.6,8)],.010*s,.0012,2,gn=3,gd=.3)
        c.frame(*o)
    if band:c.tube([H((.0825*math.sin(a),1.735+.012*math.cos(a),.008+.104*math.cos(a))) for a in np.linspace(0,6.283,24)],.0065*s,.001,1)
def cloth(m,T,blur=.012):return np.minimum(m.pad(T,blur),m.body*0+9).astype(np.float32)
def grooves(c,L,w=.022,d=.014,k=.003):
    for P in L:c.score(P,w,d,k,6)
def shed(m,parts,a,b,a2,b2):
    """leave out one shin (hidden by cloth): the cells of those parts nearer to line a-b than to line a2-b2"""
    I=m.I;D=lambda p,q:np.linalg.norm(I-p-np.clip(((I-p)@(q-p)/((q-p)@(q-p))),0,1)[...,None]*(q-p),axis=-1);k=np.isin(m.L,parts)&(D(a,b)<D(a2,b2))&(np.linalg.norm(I-a,axis=-1)>.07*m.s);w=gaussian_filter(k.astype(np.float32),1.2);m.body=np.where(w>.35,np.maximum(m.body,.07),m.body)
