"""Roof sculpture of Tate Britain: Britannia seated between the lion and the unicorn, and the winged sphinxes on the corner piers.
Read off two street photographs taken at 15 to 25 m; faces and small folds are free. python3 tate.py outdir [names]"""
import sys
import bpalace
bpalace.crown=lambda *a,**k:None          # these beasts go bareheaded
from vicmem import *
def britannia(cell=.0074,tris=11000):
    """seated on a block, trident upright in the right hand, the left on the rim of the shield beside her"""
    c=Clay((-.66,-.03,-.52),(.60,1.72,.56),cell,.03)
    P={'spine':(-4,-2,0),'neck':(-10,-2,0),'hand.R':(-.25,.75,.5,0),'hand.L':(.4,-.6,.6,0),'curl.R':(30,62,66,70,74),'curl.L':(8,20,24,24,26),'foot.L':(.15,-.35,.9),'foot.R':(-.12,-.35,.9)}
    R={'R':(V(-.43,1.02,.16),(-.5,-.9,-.1)),'L':(V(.33,.86,.17),(.8,-.3,-.5)),'fR':(V(-.13,.09,.22),(-.15,.2,1)),'fL':(V(.15,.08,.13),(.2,.2,1))}
    m=place(c,P,(0,1,.0),(0,0,1),(0,1,.06),(-.06,-.06,.95),(0,.62,-.14),1.,R,sex='female',age='young',muscle='averagemuscle');J=m.j
    c.F=np.minimum(soft(c,m.pad({3:.022,4:.034,5:.012},.02),.020),m.body).astype(np.float32)
    F=np.where(np.isin(m.L,(4,8,9)),m.body,np.maximum(m.body,.30)).astype(np.float32)-.016;G=soft(c,fall(c,F,(0,-1,0),.10,.0),.016);c.F=join(c.F,G,.03);c.ell((.0,.27,-.20),(.29,.27,.22),.02,box=.03)
    T=lambda *p:m.trunk([p])[0];sh=J['upperarm01.R'];sl=J['upperarm01.L']
    # mantle: off the right shoulder, across the breast to the left hip, and down behind both arms
    ribbon(c,[sh+V(.01,.035,-.02),T(-.07,1.31,.13),T(.08,1.16,.15),T(.17,1.02,.08)],.17,.014,2.2,.016,.016,((0,.3,1),(0,.2,1),(0,.2,1),(.3,.2,1)),(.8,1,1,.8),3)
    for g,s,k in((-1,sh,4),(1,sl,6)):ribbon(c,[s+V(0,.05,-.07),s+V(g*.05,-.20,-.13),V(g*.30,.55,-.20),V(g*.33,.06,-.16)],.30,.014,2.6,.026,.02,((0,.5,-1),(g*.5,.1,-1),(g*.7,0,-1),(g*.8,0,-.6)),(.7,1,1,1.1),k)
    ribbon(c,[T(.0,1.47,-.07),T(0,1.25,-.15),T(0,1.02,-.17),V(0,.50,-.30)],.34,.016,2.4,.022,.02,(0,0,-1),(.6,1,1.1,1.2),8)
    kl,kr=J['lowerleg01.L'],J['lowerleg01.R']
    pleat(c,lambda p:np.stack([(p[:,0])*.9+.25*np.sin(p[:,1]*7),np.where(p[:,1]>.60,-.35,-1.),np.where(p[:,1]>.55,.9,.10)],1),lambda p:np.clip((.80-p[:,1])*9,0,1)*np.clip((p[:,1]+.02)*14,0,1)*np.clip((np.minimum(np.linalg.norm(p-kl,axis=1),np.linalg.norm(p-kr,axis=1))-.05)*9,.15,1)*np.clip((p[:,2]+.06)*12,0,1),.026,.070,.42,3,.30,1.1,.5)
    pleat(c,lambda p:np.stack([.5+0*p[:,0],-np.ones(len(p)),0*p[:,0]],1),lambda p:np.clip((p[:,1]-.78)*9,0,1)*np.clip((T(0,1.44,0)[1]-p[:,1])*9,0,1)*(np.abs(p[:,0])<.24),.012,.040,.30,9,.28)
    c.crisp(.9,.020,.010);hands(c,m,(1,2,6,7,10))
    # helmet with a tall forward-curling crest, hair gathered under it
    H=lambda *p:m.at('head',p);c.frame(H(0,1.700,-.006),m.G['head']);c.ell((0,.016,-.004),(.096,.100,.116),.002);c.cut('ell',(0,-.075,.078),(.078,.078,.078),.006);hands(c,m,(1,2));c.tube([(math.sin(a)*.096,-.010+.020*abs(math.sin(a/2)),math.cos(a)*.116) for a in np.linspace(-3.14,3.14,40)],.010,.002,2)
    c.tube([(0,.085,.090),(0,.150,.085),(0,.178,.030),(0,.160,-.050),(0,.090,-.125),(0,-.02,-.165),(0,-.11,-.160)],[.014,.030,.036,.038,.036,.030,.010],.006,6,gn=6,gd=.25,flat=.55,axis=(1,0,0));c.frame()
    for i in range(12):a=(i-5.5)*.16;c.tube([H(math.sin(a+math.pi)*.07,1.66,.02+math.cos(a+math.pi)*.095),H(math.sin(a+math.pi)*.090,1.60,.0+math.cos(a+math.pi)*.105),H(math.sin(a+math.pi)*.080,1.52+.01*(i%3),-.0+math.cos(a+math.pi)*.09)],[.011,.016,.004],.003,4,gn=4,gd=.3)
    face(c,m)
    # shield, standing on its edge, turned a little outward
    from clay import rot
    c.frame((.375,.44,.20),rot(28,-6,0));u=np.linspace(-1,1,21);P_=np.array([[(.215*math.sqrt(max(0,1-v*v))*s,.42*v,.045*(1-s*s*(1-v*v)-v*v)+.01) for s in np.linspace(-1,1,17)] for v in np.linspace(-.999,.999,33)]);c.sheet(P_,.030,.004)
    c.tube([(.215*math.sin(a),.42*math.cos(a),.012) for a in np.linspace(0,6.2832,49)],.020,.003,1);c.tube([(0,-.38,.055),(0,0,.072),(0,.38,.055)],.013,.006,3);c.tube([(-.19,0,.045),(0,0,.072),(.19,0,.045)],.013,.006,3)
    for s in(-1,1):c.tube([(-.12*s,-.26,.045),(0,0,.072),(.12*s,.26,.045)],.009,.005,3)
    c.frame()
    # trident
    q=J['wrist.R']+V(-.015,.055,.035);X,Z=q[0],q[2];c.wire([(X,.0,Z-.02),(X,.8,Z),(X,1.60,Z)],(.017,.016,.013),2,6)
    c.wire([(X-.075,1.78,Z),(X-.085,1.66,Z),(X-.05,1.585,Z),(X,1.57,Z),(X+.05,1.585,Z),(X+.085,1.66,Z),(X+.075,1.78,Z)],(.006,.011,.012,.013,.012,.011,.006),4,5);c.wire([(X,1.6,Z),(X,1.84,Z)],(.012,.006),2,5)
    for dx,y in((-.075,1.78),(.075,1.78),(0,1.84)):c.wire([(X+dx,y-.03,Z),(X+dx,y+.045,Z)],(.020,.002),1,4)
    c.floor(0);return c.mesh(tris,.32,focus=(tuple(map(float,H(0,1.66,.08))),.14,1.8))
def sphinx(cell=.0078,tris=6000):
    """seated, upright, a woman's head and breast, tall wings curling back over the haunches; 1.2 m"""
    c=Clay((-.42,-.03,-.50),(.42,1.30,.42),cell,.03)
    c.ell((0,.035,-.02),(.27,.035,.36),.006,box=.012);z0=.0
    c.tube([(0,.24,-.25),(0,.40,-.18),(0,.60,-.03),(0,.74,.07)],[.155,.165,.155,.135],.06,6);c.ell((0,.66,.10),(.135,.16,.11),.05);c.ell((.062,.70,.185),(.058,.062,.050),.02,mir=True)
    c.tube([(.11,.28,-.24),(.175,.30,-.08),(.185,.25,.02)],[.12,.115,.07],.04,5,mir=True);c.tube([(.185,.24,.03),(.19,.13,-.07),(.185,.10,.05),(.18,.095,.16)],[.06,.045,.042,.048],.03,5,mir=True)
    c.tube([(.095,.62,.12),(.105,.42,.19),(.100,.24,.20),(.100,.12,.21)],[.078,.055,.043,.045],.03,5,mir=True);c.ell((.100,.095,.255),(.058,.045,.085),.02,mir=True)
    for d in(-.030,0,.030):c.ell((.100+d,.082,.325-abs(d)*.3),(.019,.030,.034),.005,mir=True);c.ell((.18+d,.085,.20-abs(d)*.3),(.019,.028,.036),.005,mir=True)
    c.score([(.13,.46,-.20),(.22,.42,-.08),(.26,.28,.03)],.05,.008,mir=True)
    c.tube([(0,.14,-.36),(.14,.09,-.40),(.255,.11,-.26),(.265,.24,-.16)],[.040,.034,.030,.036],.02,6)
    # neck and head, hair parted and bound in a low knot
    c.tube([(0,.80,.07),(0,.93,.075)],[.078,.060],.05,3);head(c,(0,1.035,.085),s=.95,hair='long',fem=True)
    # wings: a fan of long feathers sprung from the shoulder, its outline curling up behind the head; two rows of coverts over them
    for g in(1,-1):
        root=V(g*.125,.60,.04)
        for (n,a0,a1,l0,l1,r0,out) in((15,.10,2.15,.66,.34,.036,.0),(11,.15,2.0,.40,.22,.034,.020),(8,.2,1.8,.22,.13,.032,.036)):
            for i in range(n):
                u=i/(n-1);a=a0+(a1-a0)*u;L=l0+(l1-l0)*u**.8;P=[]
                for s in np.linspace(0,1,6):b=a-.55*(1-s)*(1-u)+.20*s*s;P.append(root+V(g*(.055*math.sin(s*2.6)+out+.004*(i%2)),math.cos(b)*L*s,-math.sin(b)*L*s-.02*s))
                c.tube(P,np.array([.5,.85,1.,1.,.9,.35])*r0,.004,4,flat=.42,axis=(1,0,0),sub=False)
        c.tube([root+V(0,-.03,.03),root+V(g*.045,.20,.055),root+V(g*.05,.42,.0),root+V(g*.03,.60,-.09)],[.050,.046,.036,.020],.015,5)
    c.floor(0);c.crisp(1.1,.022,.010);return c.mesh(tris,.25,focus=((0,1.03,.12),.14,1.6))
JOBS=dict(tbritannia=lambda:save('tbritannia',britannia(),O,.022),tsphinx=lambda:save('tsphinx',sphinx(),O,.018),tlion=lambda:save('tlion',bpalace.beast('lion'),O,.025),tunicorn=lambda:save('tunicorn',bpalace.beast('unicorn'),O,.025))
if __name__=='__main__':
    O=sys.argv[1]
    for k in sys.argv[2:] or JOBS:JOBS[k]()
