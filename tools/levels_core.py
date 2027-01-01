# The first piece's ground from the borough survey: levels read on open streets and lawns, carried smoothly under the buildings. Run after cycle_core.py.
import json,gzip,base64,os,numpy as np,shapely
from shapely.geometry import Polygon,Point
from shapely.ops import unary_union
from scipy.ndimage import gaussian_filter,median_filter,map_coordinates
os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
G4=json.load(open('/tmp/s/wm/pack/ground.json'));GV=np.frombuffer(gzip.decompress(base64.b64decode(G4['data'])),'<i2').reshape(G4['ny'],G4['nx'])/100.
D=json.load(open('dist/core.json'));old=json.load(open('data/core.precycle.json'))['hc'];OH=np.array(old['v']).reshape(old['ny'],old['nx'])/100
un=lambda a:[(a[i]/100,a[i+1]/100) for i in range(0,len(a),2)]
def pg(p):
    if isinstance(p[0],list) and isinstance(p[0][0],list):return unary_union([pg(z) for z in p])
    r=[un(z) for z in p] if isinstance(p[0],list) else [un(p)];return Polygon(r[0],r[1:]).buffer(0)
x0,y0,x1,y1=old['x0']-40,old['y0']-40,old['x0']+(old['nx']-1)*10+40,old['y0']+(old['ny']-1)*10+40
i0,j0=int((x0-G4['x0'])//4),int((y0-G4['y0'])//4);i1,j1=int((x1-G4['x0'])//4)+1,int((y1-G4['y0'])//4)+1
xs=G4['x0']+4*np.arange(i0,i1);ys=G4['y0']+4*np.arange(j0,j1);X,Y=np.meshgrid(xs,ys);H=GV[j0:j1,i0:i1].copy()
river=unary_union([Polygon(un([v*100 for v in p[0]])).buffer(0) for p in json.load(open('data/river.json'))])
wet=shapely.contains_xy(river.buffer(3.2),X,Y);w=(~wet).astype(float);num=np.where(wet,0,H)
for s in(1.2,3,8,30):
    a=gaussian_filter(num*(w>0),s);b=gaussian_filter((~wet).astype(float),s);H=np.where(wet&(b>.03)&(w==0),a/np.maximum(b,1e-6),H);w=np.where(wet&(b>.03),1,w)
H=median_filter(H,3)
solid=unary_union([pg(b['p']) for b in D['b']]);road=unary_union([pg(p) for p in D['road']]);walk=unary_union([pg(p) for p in D['walk']])
# the bridge stands over the ground, and Somerset House's court over a cellar: neither says where the ground is
A=np.array([306.7,26.1]);t=np.array([np.sin(np.radians(150.91)),np.cos(np.radians(150.91))]);n=np.array([t[1],-t[0]]);deck=Polygon([A+t*a+n*b for a,b in((-14,-14),(-14,14),(540,14),(540,-14))])
O=np.array([352.04,198.56]);som=Polygon([O+np.array([.9104*s-.4137*v,.4137*s+.9104*v]) for s,v in((-110,-119),(60,-119),(60,12),(-110,12))])
from streets import City,box
C_=City(box(-640,-60,240,440));plz=unary_union([g.buffer(3) for q,g in C_.ped+C_.foot if not q.get('level')]+[C_.area('plaza','pedestrian','park','garden','grass')]).intersection(box(-640,-60,240,440)) # squares, gardens and streets for walkers only
ok=shapely.contains_xy(unary_union([road.buffer(2),walk,plz]).buffer(0),X,Y)&~shapely.contains_xy(unary_union([solid.buffer(2.2),deck,som,river.buffer(6)]),X,Y)
F0=np.where(ok,H,0);W0=ok.astype(float);E_=np.full(H.shape,np.nan)
for s_ in(.8,1.6,3,6,12,30,90):
    w_=gaussian_filter(W0,s_);v_=gaussian_filter(F0,s_)/np.maximum(w_,1e-9);E_=np.where(np.isnan(E_)&(w_>.12),v_,E_)
E_=np.where(np.isnan(E_),H,E_);E_=gaussian_filter(E_,1.0);k_=gaussian_filter(W0,.7);N=np.where(ok,H,E_*(1-k_*.5)+H*k_*.5)
nx,ny=(old['nx']-1)*2+1,(old['ny']-1)*2+1;gx=old['x0']+5*np.arange(nx);gy=old['y0']+5*np.arange(ny);U,V=np.meshgrid(gx,gy)
S=lambda M,a,b,d:map_coordinates(M,[(V-b)/d,(U-a)/d],order=1,mode='nearest')
new=S(N,xs[0],ys[0],4)
# Lancaster Place runs level to the bridge; the survey there sees down the underpass ramp, which underpass.js builds
ds=(U-A[0])*t[0]+(V-A[1])*t[1];dd=(U-A[0])*n[0]+(V-A[1])*n[1];lp=(ds>-118)&(ds<-4)&(dd>-15)&(dd<15);new=np.where(lp,14.5,new);was=S(OH,old['x0'],old['y0'],10)
# out where nothing here is drawn from this grid keep what was there, and ease between
land=unary_union([solid,road,walk]).buffer(30).buffer(-22);k=gaussian_filter(shapely.contains_xy(land,U,V).astype(float),1.2);wetz=shapely.contains_xy(unary_union([river.buffer(14),deck.buffer(12),som.buffer(12)]),U,V);k=np.maximum(k,gaussian_filter((~wetz).astype(float),1.2)*(~wetz)*((V>-50)&(U<210)));R=new*k+was*(1-k)
D['hc']=dict(x0=old['x0'],y0=old['y0'],d=5,nx=nx,ny=ny,v=[int(round(v*100)) for v in R.ravel()])
json.dump(D,open(os.environ.get('OUT','dist/core.json'),'w'),separators=(',',':'));print('levels',nx,ny,'open readings',int(ok.sum()),'changed by',np.percentile(np.abs(R-was)[k>.9],[50,90,99]).round(2))
# NOTE: east of x 200 and south of y -45 the levels now in dist/core.json were joined to the neighbouring pieces afterwards; keep those (see the merge in the log) when running this again.
