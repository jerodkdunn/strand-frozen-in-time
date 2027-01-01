"""The artists in the niches of Burlington House's upper storey: three long-robed figures, cut for a distance. They are shared among the nine niches."""
from dress import *
def gown(c,m,belt=1.06,hem=.04,nf=9,amp=.017,flare=.055,seed=1):
    """a heavy gown falling straight from chest and hips: the hull of the trunk at each height, in deep folds below the belt"""
    I=m.I;ok=(m.body<0)&np.isin(m.L,[3,4,8,9])&(np.abs(I[...,0])<.20);na=181;A=np.linspace(0,2*math.pi,na);D=np.stack([np.sin(A),np.cos(A)],1);zc=.015;Y=np.linspace(hem,1.41,96);S=np.zeros((96,na));ph=np.random.default_rng(seed).random(3)*6.28
    for i,y in enumerate(Y):
        p=I[ok&(np.abs(I[...,1]-max(y,.50))<c.c*1.5)][:,[0,2]]-[0,zc];h=(p@D.T).max(0);S[i]=np.min(h[None]/np.maximum(D@D.T,.05)+(D@D.T<.05)*9,axis=1)
    k=int(np.argmin(abs(Y-belt)));S=gaussian_filter(S,(3.,2.5),mode=('nearest','wrap'));q=np.clip((belt-Y)/(belt-hem),0,1)[:,None]
    w=np.sin(nf*A+ph[0]+.9*q)+.55*np.sin(nf*2*A+ph[1]-.7*q);R=S+.014+flare*q**.8+(q>0)*amp*q**.55*w-.010*np.exp(-((Y-belt)/.02)**2)[:,None]+(q<=0)*.004*np.sin(15*A+ph[2]);R[-5:]-=np.array([.003,.010,.022,.038,.058])[:,None]
    pt=lambda i,a,o=0.:V((R[i,a]+o)*D[a,0],Y[i],zc+(R[i,a]+o)*D[a,1]);c.sheet([[pt(i,a) for i in range(96)] for a in range(na)],.016,.010)
    for i in range(6,90,7):c.tube([V(0,Y[i],zc),V(0,Y[min(95,i+6)],zc)],float(R[i:i+7].min())*.86,.01,3)
    for d in(-.014,0,.014):c.tube([pt(k,a,.004)+V(0,d,0) for a in range(na)],.010,.003,2)
def man(kind,cell=.0085,tris=5200):
    c=Clay((-.52,-.10,-.42),(.52,1.95,.56),cell,.03)
    P={'thigh.R':(-.08,-1,.02),'shin.R':(-.03,-1,-.04),'foot.R':(-.3,-.3,1),'thigh.L':(.10,-1,.14),'shin.L':(.05,-1,-.08),'foot.L':(.4,-.3,1),'spine':(3,2,0),'neck':(0,0,0),'curl.L':(25,40,50,55,58),'curl.R':(25,40,50,55,58)}
    P.update({'a':{'arm.R':(-.34,-.93,.10),'fore.R':(.55,.25,.80),'hand.R':(.7,.3,.5,0),'arm.L':(.34,-.93,.08),'fore.L':(-.15,-.80,.55),'hand.L':(-.1,-.9,.4,0),'head':(12,4,0)},
      'b':{'arm.R':(-.34,-.93,.02),'fore.R':(.10,-.72,.66),'hand.R':(.1,-.7,.7,0),'arm.L':(.40,-.88,.20),'fore.L':(-.50,.62,.60),'hand.L':(-.5,.8,.2,0),'head':(-14,-4,0)},
      'c':{'arm.R':(-.45,-.85,.25),'fore.R':(-.05,.30,.95),'hand.R':(0,.3,.9,0),'arm.L':(.35,-.93,-.05),'fore.L':(-.75,-.15,.62),'hand.L':(-.9,0,.3,0),'head':(4,6,0)}}[kind])
    m=Man(c,P,sex='male',age='old' if kind!='c' else 'young',muscle='averagemuscle');J=m.j;dressed(m,coat=.020,sleeve=.030,breech=.02,gap=None);shoes(c,m);gown(c,m,nf={'a':8,'b':7,'c':9}[kind],seed=ord(kind),belt=1.06 if kind!='b' else 1.12)
    c.folds(sleeve_folds(m,'L',.010)+sleeve_folds(m,'R',.010),.016)
    for s in'LR':e=J['lowerarm01.'+s];w=J['wrist.'+s];d=w-e;c.tube([e+d*.35,e+d*.9],[.058,.078],.006,4)
    c.crisp(1.2,.014,.006)
    if kind!='c':cloak(c,m,hem=.10,front=(.25,.40),open_=1.15,wide=1.10,seed=5 if kind=='a' else 9,nf=7,amp=.030,t=.013)
    hands(c,m,(7,1,2));shell_head(m,n=110,L=.075,seed=3)
    if kind!='c':beard(c,m,.085,130)
    if kind=='a':p=J['finger3-1.R'];c.ell(p+V(.03,.02,.04),(.10,.13,.022),.004,ypr=(-20,-20,0),box=.01)
    if kind=='b':
        H=lambda x,y,z:m.at('head',(x,y,z));c.ell(H(0,1.738,.030),(.108,.036,.118),.012);c.ell(H(0,1.708,.030),(.088,.030,.100),.01);p=J['finger3-1.R'];c.tube([p+V(0,.10,.02),p+V(0,-.30,.04)],[.022,.022],.003,3)
    if kind=='c':p=J['finger3-1.R']+V(0,.0,.02);c.tube([p+V(0,-.14,-.02),p+V(0,.18,.05)],[.012,.010],.002,2);p=J['finger3-1.L'];c.ell(p+V(-.02,.02,.03),(.12,.09,.016),.003,ypr=(10,-25,0),box=.01)
    fl=min(J['foot.L'][1],J['foot.R'][1])-.082;c.ell((0,fl-.02,.03),(.31,.035,.27),.006,box=.01);c.floor(fl-.05);hc=m.at('head',(0,1.66,.08));return c.mesh(tris,.16,focus=(tuple(map(float,hc)),.16,1.5))
if __name__=='__main__':
    import sys
    for k in(sys.argv[1] if len(sys.argv)>1 else 'abc'):save('burl_'+k,man(k),os.path.dirname(os.path.abspath(__file__))+'/../../mesh')
