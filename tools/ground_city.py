"""ground_city.py : the ground of packs/city. Run after pack.py.
The bare-ground laser model is invented under buildings, and in the City it falls into deep holes there (Bloomberg, Walbrook) that spill over the pavements once smoothed.
So only open ground counts: cells clear of every outline where the surface and bare-ground models agree. Between them the ground is drawn smoothly from edge to edge, so a building stands on the level of the streets round it.
One open spot was a real hole in 2020 and has since been built over: the Bank station site by Cannon Street. There the ground carries on from the streets round it.
Along y=120 the levels are those of packs/tower, eased in over 32 m."""
import json,gzip,base64,numpy as np,sys,os
from scipy.ndimage import gaussian_filter
os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
def g(f):
    G=json.load(open(f));return G,np.frombuffer(gzip.decompress(base64.b64decode(G['data'])),'<i2').reshape(G['ny'],G['nx'])/100.
f='packs/city/ground.json';G,a=g(f);bk='packs/city/ground_before_laser.json'
if not os.path.exists(bk):json.dump(G,open(bk,'w'))
_,b=g(bk);a=b;X=G['x0']+4*np.arange(G['nx']);Y=G['y0']+4*np.arange(G['ny']);XX,YY=np.meshgrid(X,Y)
sys.path.insert(0,'tools')
import shapely,laser;from frame import gap
from shapely.geometry import Polygon;from shapely.ops import unary_union
B=unary_union([Polygon(np.array(q['p'][0]).reshape(-1,2),[np.array(r).reshape(-1,2) for r in q['p'][1:]]).buffer(1.2) for q in json.load(open('packs/city/buildings.json')) if not q.get('part_of') and not q.get('flat_in_lidar')]);shapely.prepare(B)
o=np.arange(-2,2.1,1);V=[]
for u in o:
    for v in o:
        x,y=XX+u,YY+v;gx,gy=gap(x,y);z,t=laser.surface(x+gx,y+gy),laser.ground(x+gx,y+gy);V.append(np.where((np.abs(z-t)<.45)&~shapely.contains_xy(B,x,y),t,np.nan))
V=np.array(V);n=np.isfinite(V).sum(0);import warnings;warnings.simplefilter('ignore');m=np.nanmedian(V,0);m[n<4]=np.nan
for x0,y0,x1,y1,_ in((2386,164,2440,232,1),(2112,280,2156,330,0)):
    i=(XX>=x0)&(XX<=x1)&(YY>=y0)&(YY<=y1);rim=np.nanpercentile(m[i],85);m[i&(m<rim-.9)]=np.nan
k=np.isfinite(m)
# a lone reading far from its neighbours is a light well, not the street
from scipy.ndimage import generic_filter,distance_transform_edt
q=generic_filter(np.where(k,m,np.nan),np.nanmedian,7,mode='nearest');m[k&(np.abs(m-q)>1.6)]=np.nan;k=np.isfinite(m)
h=m[tuple(distance_transform_edt(~k,return_distances=False,return_indices=True))]
for it in range(1500):
    e=np.pad(h,1,'edge');e=(e[:-2,1:-1]+e[2:,1:-1]+e[1:-1,:-2]+e[1:-1,2:])/4;h=np.where(k,m,e)
g2=gaussian_filter(h,.6);h=np.where(k,.5*h+.5*g2,g2);print('open ground read',int(k.sum()),'of',k.size,'moved over .5 m',int((abs(h-b)>.5).sum()))
# the shared edge
T,_=g('packs/tower/ground.json');t=np.load('packs/tower/ground_fill.npy')/100.
i=np.round((X-T['x0'])/4).astype(int);ok=(i>=0)&(i<T['nx'])&(X>=2200)
def tw(y):return np.where(ok,t[min(T['ny']-1,int(round((y-T['y0'])/4))),np.clip(i,0,T['nx']-1)],np.nan)
j0=int(round((120-G['y0'])/4));d=np.where(ok,tw(Y[j0])-h[j0],0);d=gaussian_filter(d,.5)
for j in range(G['ny']):
    if Y[j]<=120:h[j]=np.where(ok&np.isfinite(tw(Y[j])),tw(Y[j]),h[j])
    elif Y[j]<152:h[j]+=d*(1-(Y[j]-120)/32)
G['data']=base64.b64encode(gzip.compress(np.round(h*100).astype('<i2').tobytes())).decode();json.dump(G,open(f,'w'),separators=(',',':'));print('edge moved at most',round(float(abs(d).max()),2))
