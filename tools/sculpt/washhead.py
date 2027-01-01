"""Head of George Washington (Houdon's head of 1785) in its own fine grid: high brow, hair drawn back into rolls over the ears and a tied queue."""
from headkit import *
ROOT=os.path.normpath(os.path.dirname(os.path.abspath(__file__))+'/../..');SV=json.load(open(ROOT+'/tools/fit/wash.json'))
def head(cell=.0028):
    h=Head(ROOT+'/tools/fit/wface.npz',cell,low=1.40,more={'head-age-incr':.3},eyeset=dict(wide=(-.0012,.0),fold=.0020,hood=.0016));c=h.c;
    h.line([(.018,1.600),(.029,1.585),(.034,1.568)],.009,.0002,mir=True)
    for y in(1.700,1.713):h.line([(-.034,y-.002),(-.012,y),(.012,y),(.034,y-.002)],.007,.00014)
    [h.soften(np.array([g*.030,1.580,.098]),np.array([.014,.026,.025]),.0035) for g in(1,-1)];c.crisp(.6,.006,.002);F=c.F.copy();c.F=np.full_like(F,1e3)
    # mass of the hair: a close cap behind the hairline, rolls over the ears, the queue
    X,Y,Z=[(np.arange(c.n[i])*c.c+c.lo[i]) for i in range(3)];x,y,z=np.meshgrid(X,Y,Z,indexing='ij',sparse=True);hl=.100-.52*np.clip(1.742-y,0,.05)-.30*np.clip(np.abs(x)-.035,0,.05)-.9*np.clip(1.69-y,0,.04)*0;cap=np.maximum(h.body-.0095*np.clip((hl-z)/.045,0,1),np.maximum(z-hl,1.60-y));c.F=np.minimum(c.F,cap).astype(np.float32)
    c.tube([(.062,1.705,.062),(.077,1.672,.046),(.086,1.640,.030),(.088,1.615,.018),(.082,1.597,.008)],[.010,.018,.0240,.0250,.012],.012,5,mir=True);c.tube([(0,1.70,-.045),(0,1.63,-.062),(0,1.56,-.058),(0,1.50,-.070)],[.045,.050,.036,.018],.02,5);B=c.F.copy();g=np.random.default_rng(4)
    L=[]
    for s in(1,-1):
        for i in range(11):      # from the brow straight back over the crown to the queue
            f=(i+.5)/11;x0=s*(.004+.052*f);P=[(x0,1.752-.030*f**2,.098-.022*f),(x0*1.18,1.774-.024*f,.060),(x0*1.22,1.775-.030*f,.005),(x0*1.15,1.725-.02*f,-.050),(x0*.8,1.66,-.085),(x0*.35,1.595,-.085)];L.append((P,.0066,.0025))
        for i in range(13):      # from the temple back and down into the roll
            f=(i+.5)/13;P=[(s*(.058+.012*f),1.722-.046*f,.084-.036*f),(s*.078,1.712-.046*f,.055-.045*f),(s*.092,1.685-.036*f,.048-.055*f),(s*.103,1.645-.014*f,.042-.060*f),(s*.104,1.614-.004*f,.036-.058*f),(s*.092,1.594,.024-.046*f),(s*.078,1.594,.012-.036*f)];L.append((P,.0072,.0030))
        for i in range(7):       # second layer, curls turning under
            f=(i+.5)/7;P=[(s*.092,1.670-.01*f,.052-.060*f),(s*.104,1.640,.050-.068*f),(s*.105,1.610,.042-.068*f),(s*.092,1.592,.030-.058*f),(s*.074,1.597,.018-.045*f)];L.append((P,.0085,.0050))
    for P,r,l in L:
        P=np.array(P,float);P[:,0]*=np.where(P[:,0]>.05,.94,1.);P=spline(P,3);ph=g.uniform(0,6.28);n=len(P);P=P+np.stack([0*P[:,0],.0018*np.sin(np.arange(n)*.9+ph),.0022*np.sin(np.arange(n)*.8+ph)],1);Q=np.array([h.lay(B,p,l*g.uniform(.3,1.)*min(1,.1+k_/5)) for k_,p in enumerate(P)]);Q[1:-1]=.25*Q[:-2]+.5*Q[1:-1]+.25*Q[2:];strand(c,Q,r*g.uniform(.8,1.2),.0008,.55,3,.42,ph)
    c.tube(circle_((0,1.575,-.066),(0,1,-.15),.030),.0055,.001,1);c.tube([(0,1.57,-.068),(0,1.50,-.083),(0,1.43,-.100)],[.024,.018,.010],.002,5,gn=6,gd=.35)
    for s in(1,-1):c.tube([(0,1.575,-.100),(s*.022,1.590,-.108),(s*.036,1.572,-.104),(s*.014,1.566,-.102)],[.005,.010,.010,.005],.001,4,flat=.4,axis=(0,0,1))
    H_=c.F.copy();c.F=np.minimum(F,H_);c.crisp(.5,.006,.002);return h
def circle_(C,ax,r,n=33):
    ax=nrm(V(*ax));u=nrm(V(1.,0,0)-ax*ax[0]);w=np.cross(ax,u);return np.array([V(*C)+(u*math.cos(a)+w*math.sin(a))*r for a in np.linspace(0,6.2832,n)])
if __name__=='__main__':
    h=head(float(sys.argv[1]));S=h.sights(SV['C'],SV['SZ'],('202','207','206','208'),ROOT+'/refs');I=[S['202'].look(480,95,660,275,2.6,panes=3),S['206'].look(590,120,720,250,3.6,panes=3)];J_=[S['207'].look(620,240,735,365,3.744,panes=3,gamma=.6),S['208'].look(520,410,650,535,3.744,panes=3,gamma=.6)]
    f=lambda I:np.hstack([cv2.resize(i,(int(i.shape[1]*468/i.shape[0]),468)) for i in I]);a,b=f(I),f(J_);w=max(a.shape[1],b.shape[1]);cv2.imwrite(ROOT+'/out/wh.jpg',np.vstack([np.pad(i,((0,0),(0,w-i.shape[1]),(0,0))) for i in(a,b)]),[1,90])
    if len(sys.argv)>2:
        o=h.set(.0024,(-.24,1.50,-.30),(.12,1.94,.12));X=[np.arange(o.n[i])*o.c+o.lo[i] for i in range(3)];me=o.mesh(int(sys.argv[2]),.06,focus=(tuple(h.R@V(0,1.62,.12)*h.s+h.t),.075,1.7));save('washhead',me,ROOT+'/mesh',.008)
