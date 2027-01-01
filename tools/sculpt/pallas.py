"""Pallas Athene over the porch of the Athenaeum, after the gilded figure by E. H. Baily (1830): spear in her raised right hand, left arm held out,
the helmet pushed back from her brow and a mantle wound from the waist to the shins over a long pleated dress. Read from a street photograph; her back is guessed.
Modelled life size (1.75 m to the crown); x to her left, y up, z the way she faces."""
from palladium import *
def pallas(cell=.0062,tris=18000):
    c=Clay((-.56,-.03,-.44),(.66,2.62,.62),cell,.03)
    P={'root':(0,0,3),'spine':(4,-2,-4),'neck':(10,-6,0),'head':(16,-10,-3),'arm.R':(-.86,-.10,.26),'fore.R':(-.10,.97,.16),'hand.R':(.02,.95,.3,-60),'arm.L':(.50,-.80,.20),'fore.L':(.52,-.22,.82),'hand.L':(.45,-.06,.88,80),'thigh.L':(.12,-.94,.32),'shin.L':(.03,-.97,-.24),'thigh.R':(-.02,-1,.03),'shin.R':(-.02,-1,-.05),'foot.L':(.3,-.5,.83),'foot.R':(-.2,-.5,.83),'curl.L':(16,12,16,20,24),'curl.R':(30,62,66,70,74)}
    m=Man(c,P,sex='female',age='young',muscle='averagemuscle',at=(0,.04,0));J=m.j;T=lambda *p:m.trunk([p])[0]
    leg=np.minimum(m.pad({3:.012,4:.014,8:.012,9:.010},.012),m.body).astype(np.float32);c.F=np.full_like(leg,1e3)
    gown(c,m,.02,1.07,.010,.060,(.004,.034),13,5,(0,-.03),cling=([0,30,70,180,290,360],[.6,.5,.9,1,.9,.6]),top=1.30,t=.011,blouse=.7);c.F=join(c.F,leg,.030);skirt=c.copy()
    # the mantle: a second skirt that stops above the ankles, drawn up towards her left hip, its edge rolled round the waist
    c.F=np.full_like(leg,1e3);gown(c,m,.27,1.10,.030,.060,(.003,.016),9,12,(0,-.01),cling=([0,30,70,180,290,360],[.45,.35,.8,1,.9,.45]),top=1.15,t=.012,wave=.05,blouse=.1);add(c,skirt)
    way=lambda p:np.stack([.95*np.clip(1-(p[:,1]-.2)*.55,.25,1)*np.where(p[:,2]>-.05,1,.3),np.where(p[:,2]>-.05,.75,-1.),0*p[:,0]],1)
    pleat(c,way,lambda p:np.clip((1.06-p[:,1])*9,0,1)*np.clip((p[:,1]-.30)*12,0,1),.026,.060,.55,5,.24,1.,.4)
    pleat(c,lambda p:np.stack([0*p[:,0],-np.ones(len(p)),0*p[:,0]],1),lambda p:np.clip((.28-p[:,1])*16,0,1)*np.clip((p[:,1]-.01)*20,0,1),.020,.040,.40,8,.12,1.,.3)
    top=T(0,1.40,0)[1];pleat(c,lambda p:np.stack([-p[:,0]*1.4,-np.ones(len(p)),0*p[:,0]],1),lambda p:np.clip((p[:,1]-1.12)*9,0,1)*np.clip((top-p[:,1])*9,0,1)*(np.abs(p[:,0])<.24),.012,.034,.30,9,.28)
    for dy,r,a in((0,.022,0.),(-.036,.018,.7),(.030,.014,1.6),(-.062,.013,2.4)):c.tube([T(math.sin(t)*.172,1.085+dy+.030*math.sin(t+a),.016+math.cos(t)*.148) for t in np.linspace(0,6.283,44)],r,.010,2,gn=3,gd=.35,gp=a)
    hL=T(.17,1.05,.06)
    # its end thrown over the left hip: the stiff fall with a zigzag edge seen at her side
    ribbon(c,[T(-.14,1.02,.15),T(.02,1.07,.19),hL+V(.02,.04,.06),hL+V(.05,-.18,.10),hL+V(.06,-.46,.09),hL+V(.06,-.70,.06)],.28,.010,4.6,.022,.008,((0,.3,1),(0,.3,1),(.4,.3,1),(.5,0,1),(.5,0,1),(.5,0,1)),(.5,.8,1,1,1.05,1.1),6)
    # mantle down the back from the right shoulder, and the goat-skin on her breast with its rolled edge
    ribbon(c,[T(-.15,1.42,-.03),T(-.20,1.28,-.09),T(-.20,1.05,-.13),T(-.20,.80,-.15)],.30,.013,3.,.028,.012,((-.5,.6,-.7),(-.5,0,-1),(-.4,0,-1),(-.3,0,-1)),(.6,1,1.1,1),8)
    ribbon(c,[J['upperarm01.R']+V(.02,.05,.03),J['upperarm01.R']+V(-.06,-.04,.05),J['upperarm01.R']+V(-.07,-.22,.04),J['upperarm01.R']+V(-.05,-.40,.03)],.24,.010,4.6,.018,.008,((-.2,.8,.6),(-.5,.3,1),(-.6,0,1),(-.6,0,1)),(.7,1,1.05,1.1),4)
    q=c.skin([T(0,1.27,.14)])[0];c.ell(q,(.036,.042,.018),.004);c.ell(q+V(0,-.004,.014),(.016,.022,.012),.002)
    calm(c,.7);c.crisp(1.,.022,.011);hands(c,m,(1,2,5,6,7,10));tress(c,m);face(c,m,1.3)
    # Corinthian helmet worn on the back of the head, its mask making a peak over the brow
    H=lambda *p:m.at('head',p);s=m.s*(m.fit[2] if m.fit else 1);R=m.G['head']
    for g in(-1,1):
        for i,(a,b_) in enumerate(((0,0),(.010,.006),(.020,.010),(-.006,.016))):c.tube([H(g*.010,1.735-a*.6,.100-b_),H(g*.050,1.722-a,.090-b_),H(g*.084,1.692-a,.046-b_),H(g*(.094-.3*b_),1.655-a,-.006-b_),H(g*.066,1.632-a*.5,-.066)],[.006,.0105,.0125,.0125,.010],.0025,4,gn=3,gd=.35,gp=i)
    c.ell(H(0,1.640,-.100),(.050,.046,.042),.006)
    c.frame(H(0,1.720,.004),R@rot(0,6));c.ell((0,.020*s,-.012*s),(.106*s,.096*s,.128*s),.003)
    c.tube([(math.sin(t)*.107*s,(-.012+.016*math.cos(t))*s,(-.006+math.cos(t)*.130)*s) for t in np.linspace(0,6.283,40)],.0070*s,.002,2)
    for w in(.0,1.):c.tube([(0,(.050-.02*w)*s,(.100)*s),(0,(.030-.016*w)*s,.140*s),(0,.000,.178*s)],[.052*s,.042*s,.010*s],.004,4,flat=.20,axis=V(0,1,.25))
    for g in(-1,1):c.tube([(g*.014*s,.040*s,.146*s),(g*.040*s,.046*s,.122*s),(g*.066*s,.040*s,.094*s)],[.005*s,.011*s,.004*s],.002,4,True,flat=.6)
    c.tube([(0,(.020+.102*math.cos(t))*s,(-.012-.134*math.sin(t))*s) for t in np.linspace(-.9,1.5,20)],.0060*s,.002,2);c.frame()
    g=(J['finger3-1.R']+J['finger3-2.R'])/2 if 'finger3-2.R' in J else J['finger3-1.R'];x=g[0]+.012;z=g[2]+.022
    c.tube([V(x-.05,.03,z-.05),V(x,g[1],z),V(x+.022,2.10,z+.022)],.0135,.001,2)
    c.tube([V(x+.022,2.06,z+.022),V(x+.024,2.12,z+.024),V(x+.027,2.28,z+.027)],[.014,.030,.004],.002,5,flat=.4,axis=V(0,0,1))
    c.ell((.0,-.01,.0),(.30,.05,.27),.01,box=.01);c.floor(0);return c.mesh(tris*2,.30,focus=(tuple(map(float,H(0,1.66,.08))),.14,2.0))
if __name__=='__main__':save('pallas',pallas(*([float(sys.argv[2])] if len(sys.argv)>2 else [])),sys.argv[1],.02)
