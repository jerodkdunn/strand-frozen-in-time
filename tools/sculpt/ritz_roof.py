"""The Ritz: the copper lion heads on the hips of the roof (2.5 m, mane over scrolls and a hanging acanthus), and the bearded keystone mask of the street arches (.95 m)."""
import sys,os,math
from clay import *
V=lambda *a:np.array(a,float)
def lock(c,p0,ang,l,r,z0,dz,bend=.35,tip=.02,n=7):
    """one lock of hair in the front plane: starts at p0, sets off at ang, curls by bend"""
    P=[V(*p0)];a=ang
    for i in range(n):a+=bend/n*2;P.append(P[-1]+V(math.cos(a),math.sin(a),0)*l/n+V(0,0,dz/n))
    c.tube(P,list(np.interp(np.linspace(0,1,n+1),[0,.35,1],[r*.8,r,tip])),.008,3,flat=.8)
def scroll(c,p,R,r,s,z=0,turn=2.1):
    P=[];n=26
    for i in range(n+1):t=i/n;a=s*t*turn*2*math.pi+math.pi/2;q=R*(1-.82*t);P.append(V(p[0]+math.cos(a)*q,p[1]+math.sin(a)*q,p[2]+z*t))
    c.tube(P,[r*(1-.45*i/n) for i in range(n+1)],.008,3)
def leaf(c,x,y0,y1,w,z,out=.12,lob=5):
    """acanthus hanging from y0 to y1, its tip rolled forward"""
    n=14
    for side in(-1,1):
        for j in range(lob):
            t=j/lob;y=y0+(y1-y0)*(t*.85+.08);W=w*(1-.55*t)*(.75+.5*math.sin(min(1,t*2.2)*1.57));b=V(x,y,z+.05+out*t*t)
            c.tube([b,b+V(side*W*.45,-.02-.03*j,.05),b+V(side*W*.85,-.10,.03),b+V(side*W,-.2,.07)],[.07,.095,.085,.05],.022,4,flat=.5)
    c.tube([V(x,y0+(y1-y0)*t,z+.07+out*t*t+(.10*max(0,t-.8)/.2)) for t in np.linspace(0,1,n)],[.055]*(n-3)+[.07,.08,.05],.01,3)
def lion():
    c=Clay((-.95,-.15,-.55),(.95,2.65,.95),.0125,.03)
    H=V(0,1.72,.22)
    c.ell(H,(.36,.42,.36),.05);c.ell(H+V(0,-.10,.26),(.215,.20,.20),.06)           # skull, muzzle
    c.tube([H+V(0,.22,.28),H+V(0,.02,.47)],[.085,.10],.03,3,flat=.75);c.ell(H+V(0,.0,.485),(.10,.06,.06),.02)   # bridge, nose
    for s in(-1,1):
        c.ell(H+V(s*.115,-.13,.40),(.125,.11,.10),.03);c.ell(H+V(s*.16,.235,.27),(.15,.07,.10),.03,ypr=(0,0,s*-18))   # lips, brows
        c.ell(H+V(s*.23,-.02,.20),(.12,.15,.13),.04);c.ell(H+V(s*.15,.135,.315),(.055,.045,.05),.006,sub=True);c.ell(H+V(s*.15,.135,.285),(.048,.040,.048),.004)
        c.ell(H+V(s*.34,.36,.02),(.11,.13,.07),.02,ypr=(s*20,0,s*-20));c.ell(H+V(s*.345,.36,.075),(.06,.08,.05),.01,sub=True)
        for k in range(3):c.ell(H+V(s*.045,-.0,.535),(.022,.018,.03),.005,sub=True)
    c.ell(H+V(0,-.27,.36),(.13,.085,.13),.015,sub=True);c.ell(H+V(0,-.345,.30),(.12,.07,.12),.03)   # open mouth, chin
    for s in(-1,1):c.tube([H+V(s*.075,-.225,.46),H+V(s*.07,-.30,.445)],[.022,.008],.004,2)
    # mane: a full mass close to the skull, its locks lying on it and falling back and down, then long tresses over the breast
    C=H+V(0,-.04,-.06);Rm=(.50,.60,.50);c.ell(C,Rm,.05);c.ell(H+V(0,-.05,.20),(.27,.33,.22),.03)
    rng=np.random.default_rng(4);S=lambda a,f,k=1.0:C+V(math.cos(a)*math.sin(f)*Rm[0],math.sin(a)*math.sin(f)*Rm[1],math.cos(f)*Rm[2])*k
    for ring,(f0,f1,n,r) in enumerate([(.78,1.32,18,.058),(.98,1.62,20,.07),(1.35,1.95,20,.075)]):
        for i in range(n):
            a=math.radians(-48)+math.radians(276)*(i+.5*(ring%2))/(n-1+.5);side=1 if math.cos(a)>=0 else -1;fall=.42*abs(math.cos(a))+.06;P=[]
            for j in range(8):t=j/7;P.append(S(a-side*fall*t+.10*math.sin(t*5+i*1.9),f0+(f1-f0)*t,1.03+.05*math.sin(t*3.1)))
            c.tube(P,list(np.interp(np.linspace(0,1,8),[0,.4,1],[r*.75,r,r*.35])),.010,3,flat=.8)
    for s in(-1,1):
        for i in range(6):
            x=.06+.085*i;y0=-.30+.05*i;L=.72-.035*i;P=[H+V(s*(x*(1-.25*(j/8)**2)+.028*math.sin(j*1.05+i*1.7)),y0-L*j/8,.30-.055*i-.10*(j/8)) for j in range(9)]
            c.tube(P,list(np.interp(np.linspace(0,1,9),[0,.45,1],[.05,.068,.022])),.010,3,flat=.85)
    # body of the corner piece: scrolls each side, a pad behind, hanging acanthus
    c.ell((0,1.35,-.12),(.52,.95,.26),.06);c.tube([V(0,1.1,.0),V(0,.15,.02)],[.26,.17],.05,3,flat=.7)
    for s in(-1,1):scroll(c,(s*.55,1.02,.05),.27,.085,-s);scroll(c,(s*.42,.52,.02),.17,.06,s);leaf(c,s*.62,1.35,.85,.20,.02,.05,3)
    leaf(c,0,1.18,.0,.34,.20,.10,6);c.crisp(1.1,.016,.008);return c.mesh(7500,.25)
def mask():
    c=Clay((-.34,-.08,-.14),(.34,1.06,.42),.0062,.015);H=V(0,.56,.06)
    c.ell(H,(.175,.25,.17),.02);c.ell(H+V(0,-.13,.05),(.13,.13,.12),.03);c.ell(H+V(0,.17,.07),(.145,.10,.11),.03)
    c.tube([H+V(0,.09,.185),H+V(0,-.045,.235)],[.022,.036],.012,3);c.ell(H+V(0,-.055,.225),(.045,.026,.032),.01)
    for s in(-1,1):
        c.ell(H+V(s*.065,.095,.155),(.065,.024,.04),.012,ypr=(0,0,s*-14));c.ell(H+V(s*.062,.050,.165),(.034,.022,.03),.004,sub=True);c.ell(H+V(s*.062,.050,.145),(.028,.020,.030),.003)
        c.ell(H+V(s*.09,-.03,.13),(.05,.05,.045),.02);lock(c,H+V(s*.012,-.095,.205),-math.pi/2+s*.75,.16,.026,0,-.05,bend=-s*.5,tip=.008)
    c.ell(H+V(0,-.135,.18),(.05,.014,.03),.004,sub=True);c.ell(H+V(0,-.155,.175),(.045,.018,.02),.006)
    c.ell(H+V(0,-.27,.05),(.13,.17,.10),.02)   # hair and beard in tight round curls
    C=H+V(0,.0,-.03);R=(.20,.285,.21);curl=lambda p,r,s:(c.ell(p,(r,r,r*.8),.006),c.tube([p+V(math.cos(u)*r*.55*(1-u/9),math.sin(u)*r*.55*(1-u/9),r*.72) for u in np.linspace(0,5.6,9)][::s],[r*.30]*9,.003,2))
    for k,(f,n,r,a0,a1) in enumerate([(.80,9,.036,15,165),(1.10,13,.040,-8,188),(1.42,15,.042,-22,202),(1.75,13,.042,-22,202)]):
        for i in range(n):
            a=math.radians(a0+(a1-a0)*(i+.5*(k%2)*0)/(n-1));p=C+V(math.cos(a)*math.sin(f)*R[0],math.sin(a)*math.sin(f)*R[1],math.cos(f)*R[2]);curl(p,r*(1+.12*math.sin(i*2.7+k)),1 if i%2 else -1)
    for k,(y,w,n,z,r) in enumerate([(-.155,.155,6,.10,.032),(-.215,.15,6,.145,.036),(-.275,.125,5,.135,.036),(-.335,.09,4,.115,.034),(-.39,.045,2,.09,.032)]):
        for i in range(n):
            t=2*i/(n-1)-1
            if k==0 and abs(t)<.5:continue
            curl(H+V(t*w,y+.012*math.sin(i*3+k),z-.06*t*t),r,1 if (i+k)%2 else -1)
    c.ell((0,.52,-.06),(.17,.36,.10),.02);c.crisp(1.0,.010,.004);return c.mesh(2600,.10)
if __name__=='__main__':
    for k in(sys.argv[1:] or['lion','mask']):save('ritz'+k,{'lion':lion,'mask':mask}[k](),os.path.dirname(os.path.abspath(__file__))+'/../../mesh')
