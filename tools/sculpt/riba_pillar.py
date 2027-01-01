"""The two figures carved out of the heads of the free-standing pillars of 66 Portland Place (James Woodford): a woman at the north, a man at the south,
each with an arm thrown over the head, standing free in front of the round shaft that is left behind them, a cloth falling beside them."""
import sys,os
from dress import *
from riba_men import near_z
HERE=os.path.dirname(os.path.abspath(__file__))
def one(who,cell=.0068):
    c=Clay((-.52,-.03,-.36),(.52,2.40,.44),cell,.03);X,Y,Z=np.meshgrid(*[(np.arange(c.n[i])*c.c+c.lo[i]).astype(np.float32) for i in(0,1,2)],indexing='ij')
    R=.325;top=1.84;rad=np.sqrt(X**2+Z**2)-R;dome=np.sqrt(X**2+Z**2+(np.maximum(Y-top,0)*.86)**2)-R;shell=np.where(Y>top,dome,rad)
    # the shaft is cut back to a hollow behind the figure; a cloth falls in flutes down one side of it
    fl=np.clip((X-.07-.03*np.sin(Y*2.2))/.05,0,1);zb=.015+fl*(.085+.030*np.abs(np.sin(X*46+.5*np.sin(Y*2.6)))-.35*np.maximum(X-.2,0));hollow=np.where(Y>.22,(Z-zb)*.62,Z-.34)
    c.F=np.maximum(shell,hollow).astype(np.float32);base=np.maximum(rad,Y-.22-.05*np.cos(X*5)-.05*X);c.F=np.minimum(c.F,base).astype(np.float32)
    if who=='maid':P={'root':(8,0,-7),'spine':(6,-6,12),'neck':(-10,8,6),'head':(-52,14,14),'arm.L':(.42,.90,.08),'fore.L':(-.97,.20,.06),'hand.L':(-.9,-.3,.1),'arm.R':(-.26,-.95,-.10),'fore.R':(.04,-.97,.18),'hand.R':(.10,-.98,.1),'thigh.L':(-.02,-.93,.36),'thigh.R':(.07,-.95,.28),'shin.L':(-.36,-.90,-.26),'shin.R':(-.30,-.93,-.22),'foot.L':(-.05,-.75,.65),'foot.R':(-.30,-.75,.6),'curl.L':20,'curl.R':25};kw=dict(sex='female',age='young')
    else:P={'root':(-8,0,7),'spine':(-6,-4,-11),'neck':(10,6,-6),'head':(46,12,-14),'arm.R':(-.56,.80,.10),'fore.R':(.93,.34,.10),'hand.R':(.9,-.3,.1),'arm.L':(.24,-.95,-.06),'fore.L':(-.02,-.98,.16),'hand.L':(-.08,-.98,.1),'thigh.R':(.0,-.93,.36),'thigh.L':(-.06,-.95,.28),'shin.R':(.34,-.90,-.26),'shin.L':(.28,-.93,-.22),'foot.L':(.28,-.75,.6),'foot.R':(.05,-.75,.65),'curl.L':25,'curl.R':20};kw=dict(sex='male',age='young',muscle='maxmuscle')
    o=c.copy();c.F=np.full_like(o,1e3);S=1.20 if who=='maid' else 1.16;v=shaped(**kw);v=v-[0,v[base_()[1]].reshape(-1,3)[:,1].min(),0];_,j,_,_=pose(v,P);low=min(j[k][1] for k in('toe1-1.L','toe1-1.R'));m=Man(c,P,scale=S,at=(-.03 if who=='maid' else -.02,.245-(low-.03)*S,.125),sub=1,**kw);F=m.body;c.F=np.minimum(o,F).astype(np.float32);J=m.j
    c.crisp(.9,.03,.010);s=1 if who=='maid' else -1;g=np.random.default_rng(3)
    # hair: waved masses laid back into the stone
    h=lambda *p:m.at('head',p)
    G=m.G['head'];c.frame(h(0,1.672,-.012),G);c.ell((0,.030,-.012),V(.090,.088,.108)*S,.006);c.ell((0,-.045,-.075),V(.078,.085,.060)*S,.02)
    for i in range(13):a=(i-6)/6;c.tube([(a*.055,.095*S,.085*S*(1-.3*abs(a))),(a*.088*S,.085*S-.02*abs(a),.0),(a*.098*S,.02,-.075*S),(a*.080*S,-.09,-.10*S)],[.006,.013,.015,.008],.0025,5,gn=2,gd=.35,gp=i)
    c.frame()
    for i in range(0):a=-1.5+3.0*i/21;c.tube([h(.050*math.sin(a),1.735,.055+.02*math.cos(a)),h(.092*math.sin(a),1.72,-.01),h(.098*math.sin(a),1.64,-.07),h(.085*math.sin(a)+.01*math.sin(i*2),1.56,-.10)],[.010,.019,.021,.010],.004,5,gn=2,gd=.3,gp=i)
    # the end of the cloth drawn over the hand and round the thigh of the far side
    sd='R' if who=='maid' else 'L';w=J['wrist.'+sd]
    for i in range(5):c.tube([w+V((-.02+.012*i),-.05,.02),w+V(-.03+.018*i,-.28,-.03),w+V(-.03+.022*i,-.55,-.06)],[.010,.022,.012],.008,4)
    hands(c,m,(7,1));c.F=np.maximum(c.F,(-.005-Y)).astype(np.float32);return c
from body import base as base_
def keep(p):
    """the plain round back and the drum below are built with the shaft itself"""
    r=np.hypot(np.hypot(p[:,0],p[:,2]),np.maximum(p[:,1]-1.84,0)*.86);return ~((r>.3215)&(p[:,2]<.012)|(p[:,1]<.13)|(r>.3215)&(p[:,1]<.158))
def view(c,out):
    from PIL import Image
    L=[]
    for turn in(0,1):
        F=c.F if not turn else c.F.transpose(2,1,0);o=type('o',(),{})();o.lo=c.lo if not turn else c.lo[[2,1,0]];o.n=F.shape;o.c=c.c;z,ok=near_z(o,F);z=np.where(ok,z,o.lo[2]);gx,gy=np.gradient(z,c.c);N=1/np.sqrt(1+gx**2+gy**2);d=(gx*.45-gy*.66+.6)*N;im=np.where(ok,50+185*np.clip(.2+.85*d,0,1),110).astype(np.uint8)[:,::-1].T;L.append(Image.fromarray(im if not turn else im[:,::-1]).convert('RGB').resize((int(im.shape[1]*c.c*380),int(im.shape[0]*c.c*380)),3))
    W=Image.new('RGB',(sum(i.width for i in L)+6,L[0].height));x=0
    for i in L:W.paste(i,(x,0));x+=i.width+6
    W.save(out)
if __name__=='__main__':
    w=sys.argv[1];c=one(w);view(c,f'{HERE}/../../out/v_{w}.jpg')
    if len(sys.argv)<3:save('riba_'+w,c.mesh(4600,.28,focus=[((0,1.95,.15),.18,1.3)],keep=keep),HERE+'/../../mesh',.05)
