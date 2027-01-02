"""ground_fill.py : the ground of a whole district worked out once -> data/ground_fill.npy (packs/<name>/ground_fill.npy with PACK=<name>), on the same 4 m grid as ground.json.
Read where it was seen: on streets, paths and lawns, and in any yard where the laser's surface and its bare earth agree. Carried smoothly under buildings and out over the river from there.
tools/area.py takes every piece from it, so two pieces always meet at the same height. Run again after streets or outlines change."""
import json,gzip,base64,glob,os,sys,numpy as np;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from streets import *
import laser
from scipy.ndimage import gaussian_filter,median_filter
from shapely.geometry import Polygon,LineString
G4=L('ground');H=np.frombuffer(gzip.decompress(base64.b64decode(G4['data'])),'<i2').reshape(G4['ny'],G4['nx'])/100.
X,Y=np.meshgrid(G4['x0']+4*np.arange(G4['nx']),G4['y0']+4*np.arange(G4['ny']));S=H.shape
def mark(gs,buf=0):
    m=np.zeros(S,bool)
    for g in gs:
        g=g.buffer(buf) if buf else g
        if g.is_empty:continue
        a,b,c,d=g.bounds;i0=max(0,int((a-G4['x0'])//4));i1=min(S[1],int((c-G4['x0'])//4)+2);j0=max(0,int((b-G4['y0'])//4));j1=min(S[0],int((d-G4['y0'])//4)+2)
        if i1>i0 and j1>j0:m[j0:j1,i0:i1]|=shapely.contains_xy(g,X[j0:j1,i0:i1],Y[j0:j1,i0:i1])
    return m
AR={f.split('/')[-1][:-5]:json.load(open(f)) for f in glob.glob('tools/areas/*.json')};roads=[];solid=[]
for n,a in AR.items():
    if a.get('pack')!=PACK or not os.path.exists(f'data/area_{n}.json'):continue
    d=json.load(open(f'data/area_{n}.json'))
    for r in d['road']:
        q=[np.array(k[:len(k)//2*2],float).reshape(-1,2)/100 for k in (r if isinstance(r[0],list) else [r])];roads.append(Polygon(q[0],q[1:]).buffer(0))
    solid+=[Polygon(np.array(b['p'],float).reshape(-1,2)/100).buffer(0) for b in d['b'] if len(b['p'])>5]
if not PACK:
    d=json.load(open('dist/core.json'));solid+=[Polygon(np.array(b['p'],float).reshape(-1,2)/100).buffer(0) for b in d['b'] if len(b['p'])>5]
foot=[g for q,g in SG() if q.get('c') in('footway','pedestrian','path','steps','cycleway','living_street','residential','unclassified','service','tertiary','secondary','primary') and not q.get('level')]
A=[(q,Polygon(xy(q['p'][0])).buffer(0)) for q in L('areas') if len(q['p'][0])>5];green=[g for q,g in A if q['c'] in('grass','park','garden','wood','pitch','playground')]
river=[Polygon(xy(p[0]),[xy(h) for h in p[1:]]).buffer(0) for p in json.load(open(PD+'river.json'))]
wet=mark(river,3.2);w=(~wet).astype(float);num=np.where(wet,0,H)
for s in(1.2,3,8,30):
    a=gaussian_filter(num*(w>0),s);b=gaussian_filter((~wet).astype(float),s);H=np.where(wet&(b>.03)&(w==0),a/np.maximum(b,1e-6),H);w=np.where(wet&(b>.03),1,w)
H=median_filter(H,3);near=mark(solid,2.2)
ok=(mark(roads,3.5)|mark(foot,3)|mark(green,-3))&~near
LG=np.asarray(laser.ground(X,Y),float);LS=np.asarray(laser.surface(X,Y),float)
seen=np.isfinite(LG)&np.isfinite(LS)&(np.abs(LS-LG)<.45)&~wet&~ok&~mark(solid,1.1);H=np.where(seen,LG,H);ok|=seen
F=np.where(ok,H,0);W=ok.astype(float);E=np.full(S,np.nan)
for s in(.8,1.6,3,6,12,30,90):
    a=gaussian_filter(W,s);v=gaussian_filter(F,s)/np.maximum(a,1e-9);E=np.where(np.isnan(E)&(a>.12),v,E)
E=np.where(np.isnan(E),H,E);E=gaussian_filter(E,1.);k=gaussian_filter(ok.astype(float),.7);H2=np.where(ok,H,E*(1-k*.5)+H*k*.5)
np.save(PD+'ground_fill.npy',np.round(H2*100).astype('<i2'));print(PACK or 'borough','read',int(ok.sum()),'of',ok.size,'points; yards',int(seen.sum()),'; moved over 0.5 m',int((np.abs(H2-np.where(ok,H,H2))>.5).sum()))
