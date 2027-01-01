"""Selfridges: the angular capital with its acorn drops, the wreathed cartouche of the attic, and the lion mask on the cornice. Origin of the capital: the neck of the shaft."""
from fig import *
TAU=2*math.pi
def solid(c,r=2):
    """stop up hidden pockets and hairline gaps, so that triangles are spent on what shows"""
    from scipy.ndimage import binary_fill_holes,binary_closing
    b=binary_fill_holes(c.F<0);c.F=np.where(b&(c.F>=0),-c.c*.6,c.F).astype(np.float32);return c
def scroll(c,x,o,r,turn,w,z=0,k=.004):
    """a spiral fillet on a disc facing +x at o, outer radius r"""
    c.tube([(x,o[1]+math.sin(a)*r*(1-.80*a/turn),o[2]+math.cos(a)*r*(1-.80*a/turn)) for a in np.linspace(0,turn,int(turn*5))],w,k,1)
def drop(c,p,H,r,n=5,seed=0):
    """a hanging cone of overlapping scales"""
    c.tube([(p[0],p[1]-H*t,p[2]) for t in(0,.25,.6,.9,1)],[r*.45,r*.9,r,r*.6,r*.2],.01,3)
    for i in range(n):
        t=(i+.5)/n;y=p[1]-H*(.08+.9*t);R=r*(.55+.5*math.sin(math.pi*min(1,t*.9+.1)))
        for j in range(7):a=j*TAU/7+(i%2)*TAU/14;c.ell((p[0]+math.sin(a)*R,y,p[2]+math.cos(a)*R),(r*.30,H*.11,r*.30),.004)
def capital(cell=.0140,tris=1700):
    c=Clay((-1.24,-.62,-1.24),(1.24,.80,1.24),cell,.02);ring=lambda y,R,r,k=.01:c.tube([(math.sin(a)*R,y,math.cos(a)*R) for a in np.linspace(0,TAU,49)],r,k,1)
    c.tube([(0,-.05,0),(0,.10,0)],.575,.01,2);ring(.02,.575,.028);ring(.075,.575,.018);c.tube([(0,.06,0),(0,.60,0)],.60,.01,2)
    ring(.30,.60,.13,.04)
    for i in range(20):
        a=(i+.5)*TAU/20;d=V(math.sin(a),0,math.cos(a));c.ell(d*.70+V(0,.29,0),(.062,.095,.062),.006);e=a+TAU/40;d=V(math.sin(e),0,math.cos(e));c.cut('tube',[d*.755+V(0,.40,0),d*.74+V(0,.24,0),d*.68+V(0,.16,0)],.020,.008,3)
    for q in range(4):
        R=rot(q*90+45);c.frame((0,0,0),R)          # towards a corner
        o=V(0,.27,1.16);rr=.255
        K=c.copy();c.F=np.full_like(K,1e3);c.tube([(-.12,*o[1:]),(.12,*o[1:])],rr,.006,2)
        for g in(-1,1):
            c.cut('ell',(g*(.150+.30),*o[1:]),(.30,.34,.34),.002,box=.004);c.cut('tube',[(g*.150,o[1]+math.sin(a)*rr*(.80-.62*a/(TAU*2.1)),o[2]+math.cos(a)*rr*(.80-.62*a/(TAU*2.1))) for a in np.linspace(0,TAU*2.1,46)],np.linspace(.040,.018,46),.004,1);c.ell((g*.140,*o[1:]),(.045,.050,.050),.004)
        c.F=np.minimum(c.F,K)
        for x in(-.075,0,.075):c.tube([(x,o[1]+math.sin(a)*rr*1.0,o[2]+math.cos(a)*rr*1.0) for a in np.linspace(-2.2,2.0,24)],.022,.006,1)
        # the web that carries the scroll in under the abacus
        c.tube([(0,.50,.52),(0,.50,.86),(0,.47,1.08)],[.17,.15,.10],.03,4,flat=.75,axis=(0,1,0))
        # a cone hangs on either side between scroll and bell
        for g in(-1,1):c.tube([(g*.15,.42,.98),(g*.20,.36,.88)],[.04,.05],.02,3);drop(c,(g*.215,.33,.86),.52,.105,6)
        # horned abacus: the corner block
        c.ell((0,.64,1.30),(.16,.115,.12),.006,box=.01)
        c.frame((0,0,0),rot(q*90))                  # towards a face
        n=13;P=[]
        for i in range(n):
            u=i/(n-1)*2-1;z=.70+.26*abs(u)**1.9;P.append((u*.86,.60,z))
        for y,r,dz in((.70,.055,.015),(.60,.045,-.02),(.52,.060,-.01)):c.tube([(p[0],y,p[2]+dz) for p in P],r,.008,2)
        c.ell((0,.64,.36),(.86,.115,.37),.01,box=.01)
        # leaf mask at the middle of each side, with two curled horns
        c.ell((0,.52,.83),(.12,.16,.10),.02);c.ell((0,.44,.92),(.055,.075,.06),.012)
        for g in(-1,1):
            c.tube([(g*.05,.56,.88),(g*.15,.64,.88),(g*.22,.60,.86),(g*.20,.52,.88)],[.045,.050,.042,.030],.01,4);c.tube([(g*.05,.38,.84),(g*.14,.42,.84),(g*.26,.46,.80)],[.04,.055,.045],.012,4);c.cut('ell',(g*.045,.545,.925),(.022,.018,.02),.006)
            for j in range(3):c.ell((g*(.10+.07*j),.47-.03*j,.86-.02*j),(.035,.05,.035),.008)
    c.frame();c.crisp(.8,.03,.012);Y=(np.arange(c.n[1])*cell+c.lo[1])[None,:,None];c.F=np.maximum(c.F,(Y-.755).astype(np.float32))
    return solid(c).mesh(tris,.20)
def cartouche(cell=.0115,tris=1500,W=1.):
    """the oval shield in its wreath, a bearded head over it; back on z=0, origin at the middle of the oval"""
    c=Clay((-.98*W,-1.0,-.05),(.98*W,1.0,.55),cell,.02);el=lambda a,rx,ry:(rx*W*math.sin(a),ry*math.cos(a))
    c.ell((0,0,.02),(.52*W,.66,.10),.01);c.ell((0,-.02,.08),(.41*W,.54,.19),.004);c.tube([(*el(a,.40,.53),.13) for a in np.linspace(0,TAU,41)],.026,.004,1)
    # wreath of laurel thickening to a tied point below
    for g in(-1,1):
        for i in range(15):
            a=.55+i*(math.pi-.55)/14.5;rx,ry=.60,.72;x,y=el(a,rx,ry);w=.10+.05*math.sin(a*.8);c.ell((g*x,y-.06*(i>11),.12),(w,w,.11),.012)
            for j in(-1,0,1):
                b=a+j*.05;s=1+.13*j;u,v=el(b,rx*s,ry*s);t=math.degrees(math.atan2(-ry*math.sin(a),rx*math.cos(a)));c.ell((g*u,v-.06*(i>11),.19+.02*(j==0)),(.085,.040,.035),.004,(0,0,g*(t+j*28)))
        c.tube([(g*.52*W,.50,.14),(g*.66*W,.66,.16),(g*.60*W,.80,.14),(g*.47*W,.76,.16)],[.07,.085,.07,.05],.01,4)          # the scrolled ears
        for j in range(4):c.ell((g*(.50+.06*j)*W,.60+.05*j,.24),(.045,.06,.03),.006,(0,0,-g*30))
    c.tube([(0,-.62,.12),(0,-.80,.14),(0,-.97,.08)],[.17,.12,.03],.02,4)
    for i in range(6):
        for g in(-1,0,1):c.ell((g*(.11-.016*i),-.58-.062*i,.22-.012*i),(.05,.045,.05),.006)
    # ribbon across the foot of the shield
    c.tube([(-.30*W,-.40,.22),(0,-.46,.27),(.30*W,-.40,.22)],[.05,.07,.05],.012,4)
    for g in(-1,1):c.tube([(g*.06,-.45,.26),(g*.16,-.36,.27),(g*.24,-.44,.24)],[.035,.045,.02],.008,4)
    # head
    y=.72;c.ell((0,y,.20),(.150,.185,.16),.02);c.ell((0,y-.11,.22),(.105,.10,.13),.03);c.ell((0,y-.03,.37),(.030,.065,.045),.015);c.ell((0,y+.055,.33),(.115,.030,.045),.012);c.tube([(-.05,y-.10,.345),(0,y-.095,.36),(.05,y-.10,.345)],.018,.006,3)
    for g in(-1,1):
        c.cut('ell',(g*.055,y+.02,.345),(.036,.022,.03),.01);c.ell((g*.055,y+.018,.325),(.026,.018,.022),.004);c.ell((g*.080,y-.05,.30),(.045,.040,.04),.015)
        for i in range(6):a=.1+i*.36;c.tube([(g*.15*math.sin(a),y+.19*math.cos(a),.27),(g*.20*math.sin(a+.2),y+.20*math.cos(a+.2),.21),(g*.22*math.sin(a+.42),y+.19*math.cos(a+.42),.14)],[.045,.055,.03],.006,3)
        c.cut('tube',[(g*.03,y-.085,.35),(g*.065,y-.14,.33)],.008,.006,2)
    c.crisp(.9,.03,.014);Z=(np.arange(c.n[2])*cell+c.lo[2])[None,None,:];c.F=np.maximum(c.F,(-Z).astype(np.float32));return solid(c).mesh(tris,.18,keep=lambda p:p[:,2]>.006)
def lion(cell=.0070,tris=420):
    """a lion's head with a fringe of mane; back on z=0"""
    c=Clay((-.34,-.34,-.06),(.34,.34,.38),cell,.02);c.ell((0,0,0),(.27,.27,.12),.01);c.ell((0,.03,.14),(.16,.16,.14),.03);c.ell((0,-.045,.235),(.085,.070,.085),.02);c.ell((0,.015,.27),(.035,.060,.05),.015);c.ell((0,-.01,.318),(.040,.022,.02),.006);c.ell((0,-.13,.19),(.06,.045,.07),.012);c.cut('tube',[(-.07,-.10,.27),(0,-.085,.31),(.07,-.10,.27)],.014,.008,3)
    for g in(-1,1):
        c.ell((g*.045,-.055,.285),(.040,.035,.035),.01);c.ell((g*.065,.085,.235),(.05,.022,.035),.01);c.cut('ell',(g*.070,.052,.258),(.026,.018,.02),.008);c.ell((g*.070,.050,.242),(.017,.014,.015),.003);c.ell((g*.15,.135,.13),(.045,.05,.035),.01);c.cut('ell',(g*.15,.135,.165),(.022,.026,.02),.008)
    for k,(R,n,r,z) in enumerate(((.175,12,.042,.14),(.245,16,.045,.07))):
        for i in range(n):a=(i+.5*k)*TAU/n;c.tube([(math.sin(a)*(R-.05),math.cos(a)*(R-.05),z+.03),(math.sin(a+.12)*R,math.cos(a+.12)*R,z+.01),(math.sin(a+.05)*(R+.035),math.cos(a+.05)*(R+.035),z-.05)],[r*.8,r*1.1,r*.6],.005,3)
    c.crisp(.9,.02,.009);Z=(np.arange(c.n[2])*cell+c.lo[2])[None,None,:];c.F=np.maximum(c.F,(-Z).astype(np.float32));return solid(c).mesh(tris,.10,keep=lambda p:p[:,2]>.004)
def flat(c,lo=.004):
    Z=(np.arange(c.n[2])*c.c+c.lo[2])[None,None,:];c.F=np.maximum(c.F,(-Z).astype(np.float32));return solid(c)
def leafs(c,x,y,z,n,L,w,spread,up=1,t=.35,roll=.03):
    """a fan of pointed leaves with a midrib, tips rolled outward"""
    for i in range(n):
        a=(i/(n-1)*2-1)*spread if n>1 else 0;d=V(math.sin(a),up*math.cos(a),0);b=V(x,y,z);P=[b,b+d*L*.35+V(0,0,.018),b+d*L*.75+V(0,0,.022),b+d*L+V(0,0,.022+roll)];c.tube(P,[w*.55,w,w*.8,w*.12],.004,4,flat=t,axis=(0,0,1));c.cut('tube',[q+V(0,0,w*t*1.02) for q in P[:3]],w*.13,.003,4)
def strip(cell=.0095,tris=520):
    """one length of the bronze uprights: a rosette in its ring, a fluted cup of leaves, and a husk stack; 2.1 m high, back on z=0"""
    c=Clay((-.34,-.02,-.05),(.34,2.12,.24),cell,.01);ring=lambda y,R,r,z:c.tube([(math.sin(a)*R,y+math.cos(a)*R,z) for a in np.linspace(0,TAU,33)],r,.003,1)
    for g in(-1,1):c.tube([(g*.305,-.02,.03),(g*.305,2.12,.03)],.026,.003,2)
    c.ell((0,1.05,-.02),(.325,1.09,.034),.001,box=.002);y=.34;c.ell((0,y,.0),(.255,.255,.07),.004);ring(y,.235,.030,.075);ring(y,.175,.012,.07)
    for k,(n,L,w) in enumerate(((8,.155,.040),(6,.085,.030))):
        for i in range(n):a=(i+.5*k)*TAU/n;d=V(math.sin(a),math.cos(a),0);b=V(0,y,.075+.02*k);c.tube([b,b+d*L*.55+V(0,0,.02),b+d*L+V(0,0,.0)],[w*.4,w,w*.25],.003,4,flat=.5,axis=(0,0,1))
    c.ell((0,y,.115),(.034,.034,.03),.003)
    leafs(c,0,.66,.03,5,.34,.065,.75);leafs(c,0,.66,.05,3,.24,.05,.5)                # a tuft over the rosette
    for i in range(7):                                                            # the fluted cup
        u=(i-3)/3;c.tube([(u*.085,.98,.05+.05*(1-u*u)),(u*.13,1.20,.05+.07*(1-u*u)),(u*.19,1.40,.05+.08*(1-u*u))],[.018,.026,.032],.002,4)
    for yy,ww,rr in((.965,.11,.026),(1.43,.235,.032),(1.48,.20,.018)):c.tube([(-ww,yy,.07),(0,yy,.125),(ww,yy,.07)],rr,.003,3)
    for j in range(4):leafs(c,0,1.50+.13*j,.035+.004*j,3,.22-.012*j,.060-.004*j,.55)
    c.crisp(.8,.02,.008);return flat(c).mesh(tris,.10,keep=lambda p:p[:,2]>.004)
def trophy(cell=.0095,tris=480):
    """one of the trophies hung up the end uprights: helm or shield, crossed arms, drapery; .8 x 2.3 m"""
    c=Clay((-.46,-.02,-.05),(.46,2.32,.34),cell,.01)
    for g in(-1,1):
        c.tube([(g*.34,.30,.08),(-g*.30,1.95,.10)],.030,.004,2);c.tube([(-g*.27,1.80,.10),(-g*.33,2.02,.10),(-g*.38,2.22,.10)],[.030,.075,.008],.003,4,flat=.35,axis=(0,0,1));c.tube([(g*.30,.48,.09),(g*.36,.26,.09)],[.05,.07],.004,2,flat=.5,axis=(0,0,1))
        for j in range(3):c.tube([(g*(.10+.08*j),1.52,.10),(g*(.17+.07*j),1.25,.13),(g*(.13+.085*j),.98,.10),(g*(.20+.07*j),.80-.05*j,.10)],[.03,.05,.045,.02],.004,4)
    c.ell((0,1.15,.03),(.27,.36,.16),.006);c.tube([(.25*math.sin(a),1.15+.34*math.cos(a),.085) for a in np.linspace(0,TAU,33)],.022,.003,1);c.ell((0,1.17,.16),(.085,.11,.08),.008);leafs(c,0,1.16,.13,7,.20,.035,2.6)
    c.ell((0,1.76,.08),(.15,.18,.16),.006);c.cut('ell',(0,1.69,.22),(.085,.10,.07),.004);c.ell((0,1.69,.13),(.075,.10,.07),.006)
    for i in range(8):a=-1.3+i*.42;c.tube([(0,1.86,.06+.01*i),(math.sin(a)*.12,2.0+.03*math.cos(a),.10),(math.sin(a)*.26,1.98+.10*math.cos(a),.10)],[.02,.04,.012],.003,3)
    c.tube([(-.38,.12,.07),(0,.05,.14),(.38,.12,.07)],[.05,.06,.05],.004,4,gn=5,gd=.35);leafs(c,0,.14,.05,5,.32,.06,.9)
    c.crisp(.8,.02,.008);return flat(c).mesh(tris,.12,keep=lambda p:p[:,2]>.004)
def swag(cell=.0095,tris=300):
    """a garland of leaves and fruit hung from two ribbons, 1.5 m wide, hung points at y=0"""
    c=Clay((-.82,-.52,-.05),(.82,.16,.26),cell,.01);g_=np.random.default_rng(4);N=19
    for i in range(N):
        u=i/(N-1)*2-1;p=V(u*.66,-.36*(1-u*u),.04);s=1-.55*u*u
        for k in range(3):
            a=-.9+k*.9+g_.random()*.3;q=p+V(0,math.sin(a)*.085*s,math.cos(a)*.085*s)
            if (i+k)%3==0:c.ell(q,(.046*s,)*3,.003)
            else:c.tube([q,q+V(-math.copysign(.05,u)*.9,-.03+.02*k,.018),q+V(-math.copysign(.10,u)*.9,-.05+.035*k,.008)],[.02*s,.042*s,.006],.003,3,flat=.5,axis=(0,.4,1))
    c.tube([(x*.66,-.36*(1-x*x),.03) for x in np.linspace(-1,1,20)],[.03+.06*(1-x*x) for x in np.linspace(-1,1,20)],.008,2)
    for e in(-1,1):
        c.ell((e*.69,.02,.05),(.065,.065,.06),.004);c.tube([(e*.69,.0,.05),(e*.75,-.15,.06),(e*.70,-.28,.05),(e*.76,-.42,.03)],[.03,.05,.045,.03],.003,4,flat=.4,axis=(0,0,1))
    c.crisp(.8,.02,.008);return flat(c).mesh(tris,.10,keep=lambda p:p[:,2]>.004)
def leaf(cell=.0072,tris=260):
    """the strip of laurel on the entrance pylons: one metre, leaves in pairs on a stem, .36 wide"""
    c=Clay((-.20,-.01,-.03),(.20,1.01,.11),cell,.008);c.tube([(0,-.02,.02),(0,1.02,.02)],.018,.003,2)
    for i in range(-1,9):
        y=i*.125
        for g in(-1,1):
            P=[V(g*.005,y,.018),V(g*.060,y+.055,.040),V(g*.115,y+.120,.036),V(g*.145,y+.190,.016)];c.tube(P,[.014,.040,.036,.004],.002,5,flat=.45,axis=(0,0,1));c.cut('tube',[q+V(0,0,.019) for q in P[:3]],.006,.002,4)
        c.ell((g*0,y+.10,.036),(.017,.022,.020),.002)
    c.crisp(.8,.015,.006);Y=(np.arange(c.n[1])*c.c+c.lo[1])[None,:,None];c.F=np.maximum(c.F,np.maximum(Y-1.0,-Y).astype(np.float32));return flat(c).mesh(tris,.06,keep=lambda p:p[:,2]>.003)
def arms(cell=.0135,tris=3000):
    """the group over the middle light of the loggia screen: two draped figures at a shield under a mask; 2.5 m wide, 1.9 high"""
    from vicmem import Man,lap,pleat,coif,cloth,V,gaussian_filter,ribbon
    c=Clay((-1.28,-.02,-.10),(1.28,2.02,.72),cell,.02)
    P={'root':(24,0,8),'spine':(10,8,-8),'neck':(0,0,0),'head':(6,16,0),'arm.L':(.62,.70,.25),'fore.L':(.50,.82,.10),'hand.L':(.6,.7,.3,0),'arm.R':(-.72,-.45,.45),'fore.R':(-.92,.05,.35),'hand.R':(-.9,0,.3,0),'thigh.L':(.38,-.42,.80),'shin.L':(.10,-.98,-.10),'foot.L':(.3,-.5,.8),'thigh.R':(-.25,-.30,.90),'shin.R':(-.15,-.98,-.05),'foot.R':(-.1,-.5,.8)}
    m=Man(c,P,scale=.92,sex='female',age='young',muscle='averagemuscle',at=(.60,.20,.24));c.F=np.minimum(m.body,1.).astype(np.float32)
    try:
        G=lap(c,m,.16,.012,.05);c.F=np.minimum(c.F,G);pleat(c,lambda p:np.stack([.3*(p[:,0]-.6),np.full(len(p),-1.),np.zeros(len(p))],1),lambda p:np.clip((m.j['spine05'][1]+.05-p[:,1])*9,0,1),.028,.060,.45,3,.25)
    except Exception as e:print('lap',e)
    c.F=np.where(np.isin(m.L,(1,2,5,6,7)),np.minimum(c.F,m.body),c.F).astype(np.float32);coif(c,m,(0,1.66,-.085),.045,10)
    ribbon(c,[m.trunk([[.10,1.30,-.10]])[0],V(1.02,1.0,.14),V(1.10,.62,.16),V(1.18,.30,.10)],.30,.018,2.4,.040,.012,(0,0,1),(.5,.9,1.1,.8),4)
    F=np.minimum(c.F,c.F[::-1]);c.F=F.astype(np.float32)
    c.ell((0,.95,.22),(.40,.44,.16),.01,box=.05);c.tube([(.38*math.sin(a)*(1+.10*math.sin(4*a)**2),.95+.43*math.cos(a)*(1+.10*math.sin(4*a)**2),.33) for a in np.linspace(0,TAU,41)],.040,.004,1);c.ell((0,.95,.34),(.24,.28,.07),.006)
    c.ell((0,1.60,.26),(.13,.17,.14),.01);c.ell((0,1.55,.40),(.03,.06,.04),.008);c.tube([(-.1,1.64,.37),(0,1.63,.41),(.1,1.64,.37)],.025,.006,3)
    for g in(-1,1):
        c.cut('ell',(g*.052,1.605,.395),(.030,.020,.03),.006);c.ell((g*.045,1.48,.34),(.05,.06,.06),.01)
        for i in range(6):a=.1+i*.42;c.tube([(g*.12*math.sin(a),1.62+.16*math.cos(a),.30),(g*.21*math.sin(a+.15),1.62+.22*math.cos(a+.15),.28),(g*.25*math.sin(a+.4),1.62+.23*math.cos(a+.4),.20)],[.04,.05,.012],.004,3)
        for j in range(4):c.tube([(g*.10*j,.50,.22),(g*(.12+.10*j),.34-.04*j,.28),(g*(.10+.14*j),.16-.03*j,.20)],[.05,.055,.02],.006,4)
    c.ell((0,.30,.20),(.16,.22,.14),.01);c.crisp(.8,.03,.012);Z=(np.arange(c.n[2])*c.c+c.lo[2])[None,None,:];c.F=np.maximum(c.F,(-Z).astype(np.float32));return solid(c).mesh(tris,.16,keep=lambda p:p[:,2]>.006)
ALL=dict(cap=capital,cart=cartouche,lion=lion,big=lambda:cartouche(.0115,1700,1.42),strip=strip,troph=trophy,swag=swag,leaf=leaf,arms=arms)
if __name__=='__main__':
    for k in(sys.argv[2:] or ALL):save('self'+k,ALL[k](),sys.argv[1],.018)
