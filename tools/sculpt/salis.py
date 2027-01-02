"""Ornament of the Salisbury public house, St Martin's Court: the winged boys on the brackets of the corner door, the cartouche with its garlands between them,
and the bronze nymphs that carry the lamps along the bar. Boys and cartouche follow two street photographs of October 2024; the nymphs follow written descriptions only.
Axes: x to the figure's left, y up, z the way it faces; metres."""
import sys
from colis import *
TAU=2*math.pi
def fan(c,o,a0,a1,n,l,w,rise=.02,flat=.42):
    """plain feathers in a fan from o"""
    for i in range(n):t=i/(n-1);a=a0+(a1-a0)*t;L=l*(1-.35*t);d=V(math.cos(a),math.sin(a),0);o=V(*o);c.tube([o+d*L*.1,o+d*L*.55+V(0,.012,rise),o+d*L+V(0,-.01,rise*.3)],[w*.6,w,w*.35],.0015,5,flat=flat,axis=(0,0,1))
def boy(cell=.0052,tris=1700):
    c=Clay((-.50,-.02,-.20),(.50,.96,.30),cell,.02);S=.70
    P={'spine':(6,0,0),'neck':(14,0,0),'curl.L':(40,70,70,60,50),'curl.R':(40,70,70,60,50),'foot.L':(.15,-.5,.9),'foot.R':(-.15,-.5,.9)}
    m=place(c,P,(.02,1,.10),(0,0,1),(.02,1,.02),(.05,-.28,1),(0,.47,.02),S,{'L':(V(.19,.42,.13),(.9,-.2,-.5)),'R':(V(-.14,.47,.17),(-.9,-.3,-.3)),'fL':(V(.050,.06,.02),(.1,0,1)),'fR':(V(-.050,.06,.02),(-.1,0,1))},**KID)
    J=m.j;print({k:np.round(J[k],2) for k in('head','wrist.L','eye.L','upperarm01.L','foot.L')});c.F=np.minimum(c.F,m.body).astype(np.float32);T=lambda *p:m.trunk([p])[0];H=lambda *p:m.at('head',p);h=J['eye.L']*.5+J['eye.R']*.5
    sh=(J['upperarm01.L']+J['upperarm01.R'])/2;hp=(J['upperleg01.L']+J['upperleg01.R'])/2
    # wings spread level behind the shoulders
    for g in(-1,1):
        r=sh+V(g*.05,-.01,-.085);c.tube([r,r+V(g*.10,.055,-.02),r+V(g*.22,.065,-.015),r+V(g*.33,.035,0)],[.030,.034,.028,.012],.006,6)
        for k,(n,l,w,z) in enumerate(((9,.17,.022,0),(8,.10,.018,.016))):
            for i in range(n):t=i/(n-1);b=r+V(g*(.02+.30*t),.03+.05*math.sin(t*2.6)-.02*t,-.012+z);a=-1.45+1.28*t;d=V(g*math.cos(a),math.sin(a),0);L=l*(.75+.5*t);c.tube([b,b+d*L*.55+V(0,0,.012),b+d*L],[w*.7,w,w*.35],.0015,5,flat=.45,axis=(0,0,1))
    # a sash from the right shoulder to the left hip, and a cloth about the loins
    a,b=sh+V(-.105,.02,.01),hp+V(.12,.06,.02);ribbon(c,[a,sh*.72+hp*.28+V(-.05,0,.125),sh*.35+hp*.65+V(.05,0,.14),b],.085,.008,2.2,.010,.006,(0,.1,1),(.9,1,1,1),3)
    W=[hp+V(.122*math.sin(t),.045+.01*math.sin(2*t),.035+.080*math.cos(t)) for t in np.linspace(0,TAU,30)];c.tube(W,.026,.008,1,gn=4,gd=.4)
    for x in(-.07,.0,.07):c.tube([hp+V(x,.04,.115),hp+V(x*1.2,-.03,.115),hp+V(x*1.3,-.10,.09)],[.030,.040,.030],.010,5,gn=4,gd=.35)
    c.crisp(.9,.012,.007);face(c,m,1.8)
    # curls, thick as grapes
    g_=np.random.default_rng(4);q=np.linalg.norm(J['eye.L']-J['eye.R'])/.062;top=h+V(0,.045*q,-.055*q)
    for i in range(46):
        u=g_.uniform(-.15,1);a=g_.uniform(0,TAU);s=math.sqrt(1-u*u);d=V(s*math.sin(a),u,s*math.cos(a))
        if d[2]>.45 and d[1]<.52:continue
        p=top+d*V(.082,.088,.098)*q;r=.019*q;c.tube([p+V(math.cos(t)*r*.8,math.sin(t)*r*.8,0) for t in np.linspace(0,4.6,7)],r*.42,.0015,2)
    c.floor(0);return c.mesh(tris,.22,focus=(tuple(map(float,h)),.10,2.2))
def arms(cell=.0062,tris=2300):
    """the cartouche leans out from the wall at its head (z .48) and dies into a corbel of leaves over the door"""
    c=Clay((-.98,-.02,-.05),(.98,1.22,.72),cell,.02);Z=lambda y:.10+.42*np.clip(y/1.15,0,1)**1.25
    Q=lambda x,y,z=0:V(x,y,float(Z(y))+z-.35*x*x)
    # body: a swelling shield, hollow-sided, over a tapering foot
    for y,w,r in((.98,.13,.12),(.86,.20,.13),(.72,.24,.14),(.58,.22,.13),(.46,.16,.11)):
        for x in np.linspace(-w,w,5):c.ell(Q(x,y,-.06),(.11,.12,r),.03)
    c.tube([(0,.88,.20),(0,.5,.10),(0,.1,.03)],[.13,.12,.06],.03,4)
    c.tube([Q(0,.46,-.05),Q(0,.30,-.02),Q(0,.16,-.01),Q(0,.04,.0)],[.125,.105,.080,.055],.02,6,gn=7,gd=.28)
    # the oval with the arms in it
    O=[Q(.155*math.sin(t),.76+.20*math.cos(t),.085) for t in np.linspace(0,TAU,36)];c.tube(O,.021,.004,1);c.ell(Q(0,.76,.05),(.145,.19,.045),.004)
    for s in(-1,1):
        c.tube([Q(s*.02,.90,.095),Q(s*.06,.80,.10),Q(s*.05,.68,.10),Q(0,.61,.095)],[.014,.022,.020,.010],.003,5)
        # rolled sides: big volutes above, middle and below
        spir=lambda o,r,t0,g,w,z:c.tube([Q(o[0]+math.cos(t0+g*a)*r*(1-.13*a),o[1]+math.sin(t0+g*a)*r*(1-.13*a),z+.012*a) for a in np.linspace(0,6.2,26)],[w*(1-.09*a) for a in np.linspace(0,6.2,26)],.004,2,gn=2,gd=.3)
        spir((s*.25,1.02),.115,math.pi/2,-s,.040,.02);spir((s*.335,.62),.10,math.pi/2,-s,.036,.0);spir((s*.20,.40),.095,-math.pi/2,s,.032,.045)
        c.tube([Q(s*.19,.95,.06),Q(s*.27,.84,.05),Q(s*.29,.72,.05),Q(s*.24,.56,.06),Q(s*.14,.47,.08)],[.030,.042,.046,.042,.026],.005,6,gn=3,gd=.35)
        acanth(c,[Q(s*.05,.47,.07),Q(s*.13,.36,.07),Q(s*.10,.22,.07),Q(s*.05,.10,.06)],.075,.030,6,(0,0,1));c.tube([Q(s*.06,1.0,.05),Q(s*.14,1.05,.07),Q(s*.19,1.13,.06)],[.030,.045,.014],.005,5,gn=3,gd=.35)
        # garland to the hand of the boy
        fruit(c,[Q(s*.38,.74,.0),(s*.52,.63,.34),(s*.66,.60,.32),(s*.80,.66,.27),(s*.90,.76,.22)],(.060,.052,.056,.048,.030),30,5+s,False)
    acanth(c,[Q(0,.50,.08),Q(0,.34,.10),Q(0,.16,.08),Q(0,.03,.05)],.085,.034,7,(0,0,1))
    # coronet over all
    c.tube([Q(.13*math.sin(t),1.06+.0*math.cos(t),.03+.07*math.cos(t)) for t in np.linspace(0,TAU,24)],.022,.004,1)
    for i in range(7):t=-1.35+.45*i;p=Q(.135*math.sin(t),1.09,.03+.075*math.cos(t));c.tube([p,p+V(.02*math.sin(t),.055,.01)],[.016,.008],.003,2);c.ell(p+V(.02*math.sin(t),.066,.01),(.017,.017,.017),.002)
    c.crisp(.9,.014,.008);return c.mesh(tris,.25)
def nymph(cell=.0048,tris=1500):
    """she stands among long-stemmed flowers and holds two of them out; each flower is a lamp"""
    c=Clay((-.34,-.02,-.20),(.34,.94,.24),cell,.02);S=.40
    P={'spine':(-4,6,4),'neck':(-4,-10,-6),'curl.L':(40,60,60,50,40),'curl.R':(40,60,60,50,40)}
    m=place(c,P,(.06,1,-.02),(.10,0,1),(-.08,1,0),(-.25,-.10,1),(0,.52,0),S,{'L':(V(.155,.66,.05),(.7,-.7,-.1)),'R':(V(-.15,.60,.06),(-.7,-.7,-.1)),'fL':(V(.035,.13,.03),(.2,0,1)),'fR':(V(-.040,.12,-.01),(-.1,0,1))},sex='female',age='young',muscle='averagemuscle')
    J=m.j;c.F=np.minimum(c.F,m.body).astype(np.float32);H=lambda *p:m.at('head',p);hp=(J['upperleg01.L']+J['upperleg01.R'])/2;print({k:np.round(J[k],2) for k in('head','wrist.L','wrist.R','eye.L')},hp.round(2))
    # a skirt slipping from the hips and swirling into the mound
    for i in range(15):
        t=TAU*i/15;d=V(math.sin(t),0,math.cos(t));c.tube([hp+V(d[0]*.062,.02+.012*math.sin(3*t),d[2]*.050),hp+V(d[0]*.066,-.13,d[2]*.058),V(d[0]*.085+.02,.20,d[2]*.075),V(d[0]*.125+.05*math.sin(t+1),.055,d[2]*.115)],[.018,.022,.025,.023],.012,6,gn=3,gd=.35)
    c.ell((0,.035,0),(.16,.045,.13),.02)
    for g,hd in((1,J['wrist.L']),(-1,J['wrist.R'])):
        e=V(.20,.64,.07) if g>0 else V(-.19,.60,.05);u=V(.10,.78,.03) if g>0 else V(-.11,.78,.06)
        c.tube([V(g*.10,.05,.06),V(g*.17,.26,.07),V(g*.13,.46,.07),hd+V(0,.0,.02),e+V(g*.03,.09,0),e+V(0,.04,0),e],[.011,.010,.009,.009,.008,.007,.010],.003,7)
        c.tube([V(g*.05,.05,-.08),V(g*.14,.34,-.07),V(g*.13,.62,-.04),u+V(g*.05,.10,-.01),u+V(0,.05,0),u],[.011,.010,.008,.007,.007,.010],.003,7)
        for k in(e,u):
            for a in np.linspace(0,TAU,7)[:-1]:d=V(math.cos(a),0,math.sin(a));c.tube([k+V(0,.012,0),k+d*.026+V(0,-.004,0),k+d*.032+V(0,-.036,0)],[.006,.010,.003],.002,4,flat=.5,axis=(0,1,0))
        for P in([V(g*.10,.05,.06),V(g*.22,.20,.08),V(g*.27,.36,.05)],[V(g*.06,.05,-.08),V(g*.20,.24,-.07),V(g*.20,.44,-.06)]):c.tube(P,[.010,.026,.003],.003,6,flat=.35,axis=(0,.2,1))
    c.crisp(.7,.010,.005);coif(c,m,(0,1.66,-.10),.040,12);face(c,m,1.3);c.floor(0);return c.mesh(tris,.22,focus=(tuple(map(float,H(0,1.66,.06))),.07,2.0))
if __name__=='__main__':
    W=os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../mesh'));n=sys.argv[1]
    if n=='boy':
        M=boy();save('salisboy',M,W);p=W+'/salisboy.npz';z=dict(np.load(p));F=z['F'];lo=z['lo'].copy();q=float(z['c'])
        for k in('v','n','vf','nf'):z[k]=z[k]*np.array([-1,1,1],np.float32)
        z['f']=z['f'][:,::-1];lo[0]=-(lo[0]+(F.shape[0]-1)*q);z['lo']=lo;z['F']=F[::-1];np.savez(W+'/salisboyr.npz',**z)
    else:save('salisarms' if n=='arms' else 'salisnymph',{'arms':arms,'nymph':nymph}[n](),W)
