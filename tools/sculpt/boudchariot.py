"""The chariot: solid wheels with scythes, thick platform with volute-ended sides, curved front with its sunburst of leaves, pole and winged yoke."""
import sys,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from boudwomen import *
X0,X1,XM=-1.29,1.28,-.03
def box(c,a,b,k=.002,r=.0):
    a=V(*a);b=V(*b);c.ell((a+b)/2,np.abs(b-a)/2,k,box=.012)
def beam(c,p,q,w,h,up=(0,1,0)):
    p=V(*p);q=V(*q);d=q-p;L=np.linalg.norm(d);d/=L;s=nrm(np.cross(V(*up),d));u=np.cross(d,s);keep=(c.off.copy(),c.R.copy());c.frame((p+q)/2,np.column_stack([s,u,d]));c.ell((0,0,0),(w/2,h/2,L/2),.002,box=.010);c.frame(*keep)
SIDE=[(-2.44,1.012),(-2.55,1.035),(-2.625,1.10),(-2.645,1.19),(-2.605,1.29),(-2.52,1.335),(-2.30,1.385),(-1.89,1.445),(-1.77,1.485),(-1.68,1.565),(-1.58,1.592),(-1.40,1.605),(-.94,1.64),(-.63,1.675),(-.49,1.725),(-.44,1.76)]
def chariot(cell):
    c=Clay((-2.46,-.01,-2.72),(2.46,1.92,2.02),cell,.02)
    # platform and side plates
    box(c,(X0+.02,1.012,-2.555),(X1-.02,1.238,-.40))
    I=np.stack(np.meshgrid(*[np.arange(n)*c.c+o for n,o in zip(c.n[1:],c.lo[1:])],indexing='ij'),-1)
    from matplotlib.path import Path
    from scipy.ndimage import distance_transform_edt as edt
    R=hose(SIDE,160);poly=np.vstack([R,[(-.44,1.012)]]);ins=Path(poly).contains_points(I[...,::-1].reshape(-1,2)).reshape(I.shape[:2]);
    sd=(edt(~ins)-edt(ins)).astype(np.float32)*c.c+(.5*c.c)*np.where(ins,1,-1)*0;sd=gaussian_filter(sd,.8);xs=np.arange(c.n[0])*c.c+c.lo[0]
    for x,g in((X0,-1),(X1,1)):
        d=np.abs(xs-(x-g*.030))-.032;c.F=np.minimum(c.F,np.maximum(d[:,None,None],sd[None])).astype(np.float32)
        P=np.column_stack([np.full(160,x-g*.022),R[:,1],R[:,0]]);c.tube(P,np.interp(np.linspace(0,1,160),[0,.1,.9,1],[.022,.030,.032,.022]),.004,1);c.tube(P+np.column_stack([np.full(160,g*.010),0*R[:,1],0*R[:,0]])-np.column_stack([np.zeros(160),*(nrm(np.column_stack([-np.gradient(R[:,0]),np.gradient(R[:,1])]))*[1,1]).T])*0,.012,.004,1)
        c.tube([(x+g*.004,1.024,-2.44),(x+g*.004,1.024,-.46)],.020,.003,1)
        # inner line of the rim and the volute in the end
        t=np.linspace(0,1,70);a=1.35+t*2.15*6.283;r=.112*(1-t)**.85+.012;sp=np.column_stack([np.full(70,x+g*.006),1.188+np.sin(a)*r,-2.485+np.cos(a)*r*1.0]);c.tube(sp,np.interp(t,[0,.7,1],[.017,.014,.022]),.002,1)
        ln=np.array([(z,y-.062) for z,y in SIDE[6:15]]);c.tube([(x+g*.004,y,z) for z,y in ln],.0075,.002,4)
    # curved front, in two leaves meeting on the pole
    q=np.linspace(-1,1,121);xq=np.where(q<0,XM+q*(XM-X0-.02),XM+q*(X1-XM-.02));zq=-.47+.43*(1-np.abs(q)**1.7);yt=1.70+.02*np.cos(q*3.14)-.055*np.exp(-((np.abs(q)-.55)/.2)**2)+.07*np.exp(-(q/.12)**2);v=np.linspace(0,1,24);G=np.stack([np.stack([xq,1.03+(yt-1.03)*w,zq+.05*math.sin(w*3.14)-.03*w],1) for w in v],1);sheet(c,G,.026);c.tube(G[:,-1],.032,.004,1);c.tube(G[:,-1]+[0,-.065,.022],.008,.002,1);c.tube(G[:,0]+[0,.03,.02],.022,.003,1)
    for i in range(14):
        u=(i+.5)/14*120;k=int(u);p=G[k,3];c.ell(p+V(0,.035,.018),(.070,.060,.016),.006)
    N0=V(XM,1.44,.005)
    for i in range(11):
        a=(i-5)*.36;d=V(math.sin(a),math.cos(a),0);L=.36-.045*abs(i-5)**1.05;s=V(d[1],-d[0],0);c.tube([N0+d*.05,N0+d*L*.5+V(0,0,.075),N0+d*L*.85+V(0,0,.050),N0+d*L+V(0,0,.012)],[.022,.046,.030,.004],.003,5,flat=.42,axis=(0,0,1),gn=5,gd=.45)
        if i<10:a+=.18;d=V(math.sin(a),math.cos(a),0);c.tube([N0+d*.05,N0+d*L*.55+V(0,0,.03),N0+d*L*.8+V(0,0,.012)],[.018,.036,.004],.003,4,flat=.4,axis=(0,0,1),gn=3,gd=.4)
    c.ell(N0+V(0,0,.050),(.070,.070,.050),.006);c.ell(N0+V(0,0,.100),(.030,.030,.022),.002)
    # carriage below
    for x in(-.86,XM,.67):box(c,(x-.055,.93,-2.42),(x+.055,1.02,-.35))
    box(c,(X0+.10,.86,-.62),(X1-.10,1.02,-.46));AY,AZ=.63,-1.585;box(c,(X0-.06,AY-.072,AZ-.072),(X1+.06,AY+.072,AZ+.072))
    for x in(-.86,.67):
        box(c,(x-.065,AY,AZ-.085),(x+.065,1.02,AZ+.085))
        for g in(-1,1):c.tube([(x,.96,AZ+g*.52),(x,.80,AZ+g*.24),(x,.70,AZ+g*.07)],[.050,.042,.040],.006,4,flat=.8,axis=(1,0,0))
    # wheels, hubs, scythes
    a=np.linspace(0,6.2832,97)
    for x,g in((X0-.055,-1),(X1+.055,1)):
        K=np.stack([(1,0,0),(0,1,0),(0,0,1)],1).astype(float);keep=(c.off.copy(),c.R.copy());C=V(x+g*.075,AY-.008,AZ);xx=I[...,0]-C[1];zz=I[...,1]-C[2];r=np.sqrt(xx*xx+zz*zz)
        h=lambda q:np.interp(r,*zip(*q)).astype(np.float32)
        out=h([(0,.046),(.522,.046),(.528,.070),(.590,.070),(.600,.060),(.61,.0)]);inn=h([(0,-.075),(.60,-.068),(.61,0)]);y=(xs-C[0])*g;d=np.maximum(np.maximum(y[:,None,None]-out[None],inn[None]-y[:,None,None]),(r-.602)[None]);c.F=np.minimum(c.F,d.astype(np.float32))
        ho=[(.03,.170),(.082,.168),(.090,.152),(.096,.120),(.122,.120),(.130,.106),(.150,.099),(.240,.098),(.330,.084),(.400,.060),(.430,.050),(.436,.0)];y1=y[:,None,None];hr=np.interp(y,*zip(*ho)).astype(np.float32)[:,None,None];d=np.maximum((r[None]-hr)*.75,np.maximum(.03-y1,y1-.436));c.F=np.minimum(c.F,d.astype(np.float32))
        for i in range(9):
            q=i*.698;e=V(0,math.sin(q),math.cos(q));P=C+V(g*.200,0,0);c.tube([P+e*.094,P+V(g*.035,0,0)+e*.104,P+V(g*.075,0,0)+e*.088],[.016,.026,.006],.003,4,flat=.6,axis=e,gn=3,gd=.4)
        for i in range(4):
            h_=.340+.026*i;R_=.088-.0130*i;w=np.linspace(0,6.2832,49);c.tube(np.stack([C[0]+g*(h_+.006*np.sin(w*8)),C[1]+R_*np.cos(w),C[2]+R_*np.sin(w)],1),.0105,.002,1)
        # the blade: flat, a hand's breadth deep, sweeping up to its point
        # (carried as its own clean faces, like the ropes: too thin to survive the lightening of the rest)
        u=np.array([-.16,0,.18,.38,.58,.76,.90,1.]);q=np.maximum(u,0);lo_=.582-.012*np.sin(3.14*q)+.108*q**2.4;hi_=.676-.024*np.sin(3.14*q)+.014*q
        c.wire(np.column_stack([g*(1.80+.62*u),(lo_+hi_)/2,AZ+.10*q**1.5]),(hi_-lo_)/2*1.06,2,4,.36)
    # pole, yoke, rosette
    a0=V(XM,1.30,-.10);b0=V(-.075,1.60,1.80);beam(c,a0,b0,.105,.125);d=nrm(b0-a0)
    for t in(.12,.86):p=seg(a0,b0,t);beam(c,p-d*.03,p+d*.03,.125,.145)
    Y=[(-.555,1.520),(-.600,1.480),(-.595,1.415),(-.520,1.375),(-.420,1.390),(-.310,1.460),(-.215,1.570),(-.085,1.650),(.045,1.570),(.140,1.460),(.250,1.390),(.350,1.375),(.425,1.415),(.430,1.480),(.385,1.520)];Z=1.80
    c.tube([(x,y,Z+.015*math.cos((x+.085)*5)) for x,y in Y],[.014,.022,.032,.042,.050,.058,.066,.080,.066,.058,.050,.042,.032,.022,.014],.004,6,flat=.62,axis=(0,0,1),gn=6,gd=.40)
    for g in(-1,1):
        for i in range(7):
            u=i/6;x=-.085+g*(.10+.30*u);y=1.61-.24*u;c.tube([(x,y+.045,Z+.035),(x+g*.055,y+.020,Z+.050),(x+g*.115,y-.055,Z+.035),(x+g*.150,y-.050,Z+.020)],[.010,.017,.013,.003],.002,4,gn=3,gd=.4)
        e=V(-.085+g*.500,1.440,Z);b=np.linspace(0,6.2832,25);c.tube([e+V(g*.02+.052*math.cos(q),.045+.0*q,.060*math.sin(q)) for q in b],.011,.002,1)
    p=V(-.085,1.650,Z+.062);c.frame(p);c.ell((0,0,0),(.088,.088,.030),.004)
    for i in range(8):q=i*.7854;e=V(math.cos(q),math.sin(q),0);c.tube([e*.026+V(0,0,.024),e*.058+V(0,0,.036),e*.086+V(0,0,.018)],[.012,.021,.007],.002,4,gn=3,gd=.4)
    c.ell((0,0,.036),(.024,.024,.018),.002);c.frame()
    # ropes from the yoke to the horses' pads and the plaited lead slung below the pole
    J=dict(a=V(*[-0.949400007724762, 1.8245999813079834, 0.9366000294685364]),b=V(*[0.8422999978065491, 2.0013999938964844, 1.2476999759674072]))   # places on the horses' pads
    rope(c,[(-.585,1.47,Z),(-.70,1.50,Z-.12),J['a']]);rope(c,[(.415,1.47,Z),(.50,1.52,Z-.12),J['b']])
    rope(c,[(-.02,1.53,1.62),(.05,1.38,1.25),(.08,1.22,.80),(.04,1.20,.35),(-.02,1.36,.08)],.018)
    # hooks and buckles for the traces
    for x,g in((X0+.02,-1),(X1-.02,1)):
        p=V(x,.955,-.93);c.tube([p+V(-g*.05,.08,0),p,p+V(g*.03,-.03,.05)],[.022,.024,.022],.004,3)
        for z in(.06,.17):c.tube([p+V(g*.03,-.03-.4*z-.05,z),p+V(g*.03,-.03-.4*z+.05,z)],.013,.002,2)
        for y in(-.05,.05):c.tube([p+V(g*.03,-.054+y,.06),p+V(g*.03,-.098+y,.17)],.013,.002,2)
        c.ell(p+V(g*.03,-.08,.12),(.016,.034,.070),.002,box=.1)
    c.crisp(.7,.016,.004);c.floor(0.);return c
def rope(c,P,r=.015):
    """plaited rope: a tube pinched at every turn"""
    Q=hose(P,max(8,int(np.linalg.norm(np.diff(np.array(P,float),axis=0),axis=1).sum()/.030)));c.wire(Q,[r*(1.25 if i%2 else .80) for i in range(len(Q))],1,5)
if __name__=='__main__':
    import time;T0=time.time();cell=float(sys.argv[1]);tris=int(sys.argv[3]) if len(sys.argv)>3 else 16000;c=chariot(cell)
    if 'only' in sys.argv:np.savez(W+'w_chariot.npz',F=np.clip(c.F,-1,1).astype(np.float16),lo=c.lo,c=c.c,head=(0,0,0));print(c.F.shape,time.time()-T0);sys.exit()
    m=c.mesh(tris,.35,smooth=.6);save('boudchariot',m,sys.argv[2],.02);print(len(m['f']),time.time()-T0)
