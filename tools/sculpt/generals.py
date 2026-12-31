"""Havelock and Napier: frock coats, cloaks, bare heads. The body underneath is anatomical (body.py); the clothes are cut to it (dress.py)."""
from dress import *
def tunic(c,m,belt=1.045,hem=.50):
    """a buttoned tunic that hangs from chest and hips instead of clinging: the hull of the trunk at each height, gathered at the belt"""
    I=m.I;ok=(m.body<0)&np.isin(m.L,[3,4,8])&(np.abs(I[...,0])<.185);na=145;A=np.linspace(0,2*math.pi,na);D=np.stack([np.sin(A),np.cos(A)],1);zc=.015;Y=np.linspace(hem,1.40,84);S=np.zeros((84,na))
    for i,y in enumerate(Y):
        p=I[ok&(np.abs(I[...,1]-max(y,.86))<c.c)][:,[0,2]]-[0,zc];h=(p@D.T).max(0);S[i]=np.min(h[None]/np.maximum(D@D.T,.05)+(D@D.T<.05)*9,axis=1)
    k=int(np.argmin(abs(Y-belt)));S[:k-6]=np.maximum.accumulate(S[:k-6][::-1],0)[::-1];S=gaussian_filter(S,(3.2,3.),mode=('nearest','wrap'));q=np.clip((belt-Y)/(belt-hem),0,1)[:,None];b=np.clip((Y-belt)/.3,0,1)[:,None]
    R=S+.014+.060*q**.8+(q>0)*.011*q**.6*(np.sin(9*A+.6*q)+.6*np.sin(17*A+1.3))+(q<=0)*.0035*np.exp(-b*5)*np.sin(21*A+np.sin(3*A))-.010*np.exp(-((Y-belt)/.02)**2)[:,None];R[-5:]-=np.array([.003,.010,.022,.038,.058])[:,None]
    pt=lambda i,a,o=0.:V((R[i,a]+o)*D[a,0],Y[i],zc+(R[i,a]+o)*D[a,1]);c.sheet([[pt(i,a) for i in range(84)] for a in range(na)],.013,.010)
    for i in range(16,78,7):c.tube([V(0,Y[i],zc),V(0,Y[min(83,i+6)],zc)],float(R[i:i+7].min())*(.80 if i<20 else .87),.01,3)
    for d in(-.013,0,.013):c.tube([pt(k,a,.007)+V(0,d,0) for a in range(na)],.0095,.003,2)
    c.ell(pt(k,0,.017),(.024,.021,.007),.002,box=.006);c.tube([pt(i,3,.004) for i in range(4,82,3)],.007,.004,2)
    for i in range(k+6,82,6):     # two rows of buttons, wider at the chest
        for g in(-1,1):a=(-3+g*(5+int(3*(i-k)/(84-k))))%(na-1);c.ell(pt(i,a,.006),(.0095,.0095,.008),.0015)
def general(kind,cell=.0050,tris=11000):
    c=Clay((-.52,-.03,-.50),(.52,1.90,.52),cell,.03);hv=kind=='havelock'
    P={'thigh.R':(-.07,-1,.0),'shin.R':(-.03,-1,-.04),'foot.R':(-.35,-.3,1),'thigh.L':(.10,-1,.16),'shin.L':(.05,-1,-.06),'foot.L':(.45,-.3,1),'spine':(3,1,0),'neck':(0,0,0),'curl.L':(25,45,55,60,62),'curl.R':(25,45,55,60,62)}
    if hv:P.update({'arm.R':(-.34,-.92,-.12),'fore.R':(.06,-.82,.56),'hand.R':(.15,-.7,.7,0),'arm.L':(.36,-.92,-.05),'fore.L':(-.72,.10,.68),'hand.L':(-.9,.1,.4,0),'head':(10,-2,0)})
    else:P.update({'arm.R':(-.34,-.93,.06),'fore.R':(-.10,-.62,.78),'hand.R':(-.05,-.5,.85,0),'arm.L':(.36,-.90,.16),'fore.L':(-.60,.20,.72),'hand.L':(-.75,.4,.5,0),'head':(-14,2,0)})
    m=Man(c,P,sex='male',age='old' if not hv else 'young',muscle='averagemuscle',more={'head-age-incr':.8 if hv else .2,'cheek-volume-decr':.5});J=m.j
    dressed(m,coat=.015,breech=.012,boot=.012,shoe=.010,gap=None)
    shoes(c,m);skirts(m,edge=.012,gap=.16,hem=.46,flare=.34,nf=6,amp=.012,seed=6,out=.016) if hv else tunic(c,m)
    c.folds(sleeve_folds(m,'L',.0055)+sleeve_folds(m,'R',.0055)+[(J['lowerleg01.'+s]+V(0,.0,.02),.10,(1,.4,.2),.004) for s in'LR']+[(J['foot.'+s]+V(0,.05,.03),.07,(1,.2,.2),.004) for s in'LR']+[(m.trunk([[g*.12,1.10,.07]])[0],.09,(g*1.,-.5,.2),.0035) for g in(-1,1)],.014);c.crisp(1.2,.013,.005)
    if hv:m.line([(0,1.44,.12),(0,1.2,.17),(0,1.02,.16)],.008,.004,ridge=False)
    buttons(m,[(.052+.012*abs(i-3)/3,1.41-.052*i,.15) for i in range(8)],.0095);W=None if not hv else m.trunk([[.150*math.sin(a),1.055,.020+.112*math.cos(a)] for a in np.linspace(0,6.283,25)]);
    if hv:c.tube(W,.012,.004,2,flat=1.6,axis=(0,1,0))
    m.line([(-.13,1.43,.10),(-.04,1.30,.17),(.05,1.17,.17),(.13,1.06,.12)],.030,.006);collar(m,.040,.060,.12,2)
    for s in'LR':epaulette(m,s,.054,18);cuff(m,s,2)
    f=lambda x,y,r:c.ell(c.skin(m.trunk([[x,y,.17]]))[0],(r,r,r*.5),.002);[f(.085+.026*i,1.335,.014) for i in range(3)];f(.105,1.275,.024);f(.09,1.22,.022)
    cloak(c,m,hem=.10,front=(.35,.5),open_=1.75,wide=1.08,seed=8 if hv else 11,nf=8,amp=.022)
    if hv:
        a=(J['finger3-1.R']+J['wrist.R'])/2+V(0,-.03,.02);t=V(a[0]-.02,.0,a[2]+.10);c.tube([a+V(0,.03,0),a+V(0,-.10,.01)],[.014,.013],.002,2);c.wire([a+V(0,-.10,.01),t],[.014,.011],3,7);c.wire([a+V(0,.035,-.01),a+V(0,.0,.05),a+V(0,-.09,.04)],.007,4,4);c.tube([a+V(-.05,-.105,.01),a+V(.05,-.105,.01)],.008,.002,2)
    else:
        a=(J['finger3-1.R']*.8+J['wrist.R']*.2)+V(0,-.012,.03);d=V(.55,.12,.75);d/=np.linalg.norm(d);c.tube([a-d*.10,a+d*.17],[.020,.020],.003,2);c.cut('tube',[a+d*.15,a+d*.19],[.010,.010],.002);a=J['finger3-1.L']+V(0,0,.012);u=V(.34,1,.10);u/=np.linalg.norm(u);c.tube([a-u*.62,a+u*.13],[.0135,.0165],.002,2,flat=1.5,axis=(0,0,1));c.tube([a+u*.16,a+u*.27],[.0125,.0115],.002,2);c.ell(a+u*.285,(.017,.015,.017),.002);c.tube([a+u*.15+V(-.055,.006,0),a+u*.15+V(.055,-.006,0)],.0085,.002,2);c.wire([a+u*.15+V(.05,0,.0),a+u*.21+V(.045,0,.03),a+u*.275+V(.0,0,.012)],.006,3,4)
    hands(c,m,(7,1,2));shell_head(m,n=150,L=.055,seed=6 if hv else 9);beard(c,m,.040 if hv else .066,150,chops=hv,dy=0. if hv else -.064)
    if not hv:     # the long hooked nose everyone drew
        H=lambda x,y,z:m.at('head',(x,y,z));p=lambda y:c.skin([H(0,y,.19)])[0];S=m.G['head']@V(0,0,1);a=m.at('head',(0,1.692,.142));N=[H(0,1.606,.136),H(0,1.592,.150),H(0,1.578,.163),H(0,1.564,.171),H(0,1.554,.164)];c.tube(N,[.006,.0085,.0095,.0105,.009],.006,3,flat=1.);[c.ell(H(g*.0125,1.559,.150),(.0085,.008,.012),.004) for g in(-1,1)];[c.tube([H(g*.010,1.622,.146),H(g*.028,1.627,.146),H(g*.044,1.619,.134)],[.005,.0075,.004],.005,3) for g in(-1,1)]
    c.ell((0,.012,.02),(.33,.03,.30),.006,box=.01);c.floor(0);hc=m.at('head',(0,1.66,.08));return c.mesh(tris,.11,focus=(tuple(map(float,hc)),.17,1.9))
if __name__=='__main__':
    for k in(sys.argv[2:] or('havelock','napier')):save(k,general(k),sys.argv[1],.014)
