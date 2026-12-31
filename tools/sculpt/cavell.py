"""Edith Cavell: a nurse in a loose belted dress and an open cloak, bare head, hair drawn back to a low knot; white marble."""
from dress import *
def cavell(cell=.0052,tris=11000):
    c=Clay((-.50,-.03,-.42),(.50,1.76,.42),cell,.03)
    P={'arm.L':(.17,-.98,.06),'fore.L':(.02,-.96,.28),'hand.L':(0,-1,.2,0),'arm.R':(-.17,-.98,.06),'fore.R':(-.02,-.96,.28),'hand.R':(0,-1,.2,0),'curl.L':(15,25,28,30,34),'curl.R':(15,25,28,30,34),'thigh.L':(.03,-1,.10),'shin.L':(.02,-1,-.02),'head':(0,6,0)}
    m=Man(c,P,sex='female',age='young',muscle='averagemuscle',more={'head-age-incr':.4});J=m.j
    c.F=np.minimum(m.pad({3:.021,2:.006,4:.014,5:.018,6:.016,8:.01,9:.01},.014),m.body).astype(np.float32)
    # the dress hangs from the widest points: at each height take the hull of the body, and below the belt never let it come back in
    I=m.I;ok=(m.body<0)&np.isin(m.L,[3,4,8])&(np.abs(I[...,0])<.165);na=145;A=np.linspace(0,2*math.pi,na);D=np.stack([np.sin(A),np.cos(A)],1);zc=.022;belt=1.005;Y=np.linspace(.03,1.30,92);S=np.zeros((92,na))
    for i,y in enumerate(Y):
        s=max(y,.55);p=I[ok&(np.abs(I[...,1]-s)<cell)][:,[0,2]]-[0,zc];h=(p@D.T).max(0)
        # radius of the hull along each direction
        S[i]=np.min(h[None]/np.maximum(D@D.T,.05)+(D@D.T<.05)*9,axis=1)
    k=int(np.argmin(abs(Y-belt)));S[:k+1]=np.maximum.accumulate(S[:k+1][::-1],0)[::-1];S=gaussian_filter(S,(1.6,2.2),mode=('nearest','wrap'));w=np.exp(-((Y-belt)/.022)**2)[:,None]
    q=np.clip((belt-Y)/(belt-.03),0,1)[:,None];b=np.clip((Y-belt)/.16,0,1)[:,None]
    bust=S[int(np.argmin(abs(Y-1.17)))][None];blouse=(Y[:,None]>belt)*np.exp(-((Y[:,None]-1.045)/.055)**2);R=S*(1-.45*blouse)+bust*.93*.45*blouse+.014+.055*q**.9+.012*np.sin(np.clip(q*9,0,math.pi))
    f=np.sin(15*A+.9*q)+.55*np.sin(23*A+1.7-1.4*q)+.3*np.sin(37*A+.4);R=R+(Y[:,None]<=belt)*(.004+.0135*q**.7)*f+(Y[:,None]>belt)*.0042*np.exp(-b*2.2)*np.sin(26*A+.8*np.sin(3*A))-.007*w
    R[-5:]-=np.array([.004,.012,.024,.040,.058])[:,None];P_=[[V(R[i,a]*D[a,0],Y[i],zc+R[i,a]*D[a,1]) for i in range(92)] for a in range(na)];c.sheet(P_,.013,.012)
    for i in range(6,86,8):c.tube([V(0,Y[i],zc),V(0,Y[i+7],zc)],float(R[i:i+8].min())*.86,.01,3)
    B=[V((R[k,a]+.008)*D[a,0],belt,zc+(R[k,a]+.008)*D[a,1]) for a in range(na)]
    for d in(-.012,0,.012):c.tube([p+V(0,d,0) for p in B],.0095,.003,2)
    # button band down the front of the bodice, white collar, sleeves
    a0=0;band=[V(0,Y[i],zc+R[i,a0]+.006) for i in range(k+3,86,3)];c.tube(band,.010,.004,2)
    for p in band[1::3]:c.ell(p+V(0,0,.009),(.0065,)*3,.001)
    c.folds(sleeve_folds(m,'L',.007)+sleeve_folds(m,'R',.007),.014);T0=m.trunk;m.trunk=lambda P:T0(np.asarray(P,float)*[1,.93,1]);collar(m,.050,.056,.0,2)
    for y,r in((1.372,.0565),(1.352,.062)):c.tube([T0([[r*math.sin(a)*.95,y+.016*max(0,-math.cos(a)),.012+r*math.cos(a)*1.02]])[0] for a in np.linspace(0,6.284,40)],.011,.004,2)
    cloak(c,m,hem=.03,front=(.05,.05),open_=.62,wide=1.05,seed=4,nf=9,amp=.022);m.trunk=T0
    hands(c,m,(7,1,2));H=lambda *p:m.at('head',p)
    # hair: parted in the middle, waved over the temples to a knot at the nape
    F=c.F.copy();S_=m.G['head'];g=np.random.default_rng(3);knot=H(0,1.625,-.075)
    c.frame(H(0,1.690,-.012),S_);c.ell((0,.012,-.008),(.0745,.078,.086),.010);c.frame()
    for sd in(-1,1):
        for r in range(15):
            u=r/14;st=np.array([sd*.004,1.772-.012*u-.035*max(0,u-.5),.078-.150*u]);md=np.array([sd*(.082-.004*u),1.705-.012*u,.052-.085*u]);lo=np.array([sd*(.074-.018*u),1.655-.006*u,.004-.058*u]);en=np.array([sd*.016,1.630+.012*(u-.5),-.080]);Q=[st,seg(md,st,.42)+[sd*.012,.022,.006],md,lo,en];t=np.linspace(0,4,15);C=np.array([np.interp(t,range(5),[q_[j] for q_ in Q]) for j in range(3)]).T;C[1:-1]=.25*C[:-2]+.5*C[1:-1]+.25*C[2:]
            C[:,1]+=.0035*np.sin(t*4.2+u*1.5)*np.sin(np.pi*t/4);X=np.array([H(*p) for p in C]);d=c.at(c.F,X);n=c.grad(c.F,X,.004);X=X+n*np.clip(.004-d,-.012,.02)[:,None];c.tube(X,.0035+.0065*np.sin(np.pi*np.clip(t/4*.92+.04,0,1))**.6,.0015,3,gn=3,gd=.30,gp=r,flat=.7)
    c.frame(knot,S_);c.ell((0,0,-.004),(.036,.032,.026),.004);c.tube([(.024*math.cos(a)*(1-a/22),.021*math.sin(a)*(1-a/22),-.022-.0008*a) for a in np.linspace(0,12.6,40)],.008,.002,3);c.frame()
    c.floor(0);return c.mesh(tris,.11,focus=(tuple(map(float,H(0,1.66,.08))),.15,2.6))
if __name__=='__main__':save('cavell',cavell(),sys.argv[1],.014)
