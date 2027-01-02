"""ground_raised.py x0 y0 x1 y1 (run with PACK=name): streets built up above the natural ground.
The bare-ground laser model takes them for bridges and cuts them away, leaving Borough High Street, the station forecourt or a bridge's
approach at the level of the cellars. Here every street that is not itself a bridge or tunnel gets the level the laser read on its surface:
along each street the lowest returns are kept, whatever stands over it (railway bridges, trees, towers) is stepped over, and the ground
between is drawn smoothly from street to street and to whatever open ground both laser models agree on."""
import os,sys,json,gzip,base64,numpy as np
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from streets import *;import laser;from frame import gap
from scipy.ndimage import distance_transform_edt,binary_erosion,minimum_filter
X0,Y0,X1,Y1=map(float,sys.argv[1:5]);f=PD+'ground.json';G=json.load(open(f));bk=PD+'ground_before_raised.json'
if not os.path.exists(bk):json.dump(G,open(bk,'w'))
G=json.load(open(bk));V=np.frombuffer(gzip.decompress(base64.b64decode(G['data'])),'<i2').reshape(G['ny'],G['nx'])/100.
xs=G['x0']+4*np.arange(G['nx']);ys=G['y0']+4*np.arange(G['ny']);river=unary_union([Polygon(xy(p[0]),[xy(h) for h in p[1:]]).buffer(0) for p in json.load(open(PD+'river.json'))]).buffer(3);shapely.prepare(river)
def las(x,y):a,b=gap(x,y);return laser.surface(x+a,y+b),laser.ground(x+a,y+b)
K=('motorway','trunk','primary','secondary','tertiary','unclassified','residential','living_street') # not paths: they wander through buildings and over roofs
bad=('is_bridge','is_tunnel','is_indoor','is_covered');D=np.array([(a,b) for a in np.arange(-1.5,1.6,1) for b in np.arange(-1.5,1.6,1)])
L=[] # samples every 3 m: x,y,level read, line
for i,(q,g) in enumerate(SG()):
    fl=q.get('flags') or []
    if q['t']!='road' or q.get('c') not in K or any(b in fl for b in bad) or q.get('level',0)<0 or g.length<6 or not g.intersects(box(X0-40,Y0-40,X1+40,Y1+40)):continue
    for s in np.arange(0,g.length+.01,3):
        p=g.interpolate(min(s,g.length));L.append((p.x,p.y,i,q.get('c')))
P=np.array([(a,b) for a,b,_,_ in L]);I=np.array([i for *_,i,_ in L]);C=np.array([c for *_,c in L])
S_,T_=las(P[:,None,0]+D[None,:,0],P[:,None,1]+D[None,:,1]);h=np.nanpercentile(S_,20,axis=1);t=np.nanmedian(T_,axis=1);ok=np.isfinite(h)&~shapely.contains_xy(river,*P.T);P,I,C,h,t=P[ok],I[ok],C[ok],h[ok],t[ok]
# no street climbs more than one in nine (steps one in two): a reading higher than its neighbours allow is something standing over the street
from scipy.spatial import cKDTree
T=cKDTree(P);prs=T.query_pairs(4.6,output_type='ndarray');w=np.hypot(*(P[prs[:,0]]-P[prs[:,1]]).T);st=(C[prs[:,0]]=='steps')|(C[prs[:,1]]=='steps');same=(I[prs[:,0]]==I[prs[:,1]])|(w<3.1)
prs,w,st=prs[same],w[same],st[same];lim=np.maximum(w,.5)*np.where(st,.6,.11)+.05;e=h.copy()
for _ in range(400):
    a=e[prs[:,0]]+lim;b=e[prs[:,1]]+lim;n=e.copy();np.minimum.at(n,prs[:,1],a);np.minimum.at(n,prs[:,0],b)
    if np.abs(n-e).max()<1e-3:break
    e=n
good=(h-e<.35);print(len(P),'samples',int((~good).sum()),'under something')
# what is overhung takes its level from the street either side
z=np.where(good,h,np.nan)
for _ in range(4000):
    m=np.isnan(z)
    if not m.any():break
    num=np.zeros(len(z));den=np.zeros(len(z))
    for a,b in((0,1),(1,0)):
        k=~np.isnan(z[prs[:,a]]);np.add.at(num,prs[k,b],z[prs[k,a]]);np.add.at(den,prs[k,b],1.)
    k=m&(den>0)
    if not k.any():break
    z[k]=num[k]/den[k]
fix=~good&np.isfinite(z)
for _ in range(600):
    num=np.zeros(len(z));den=np.zeros(len(z));y=np.nan_to_num(z)
    for a,b in((0,1),(1,0)):np.add.at(num,prs[:,b],y[prs[:,a]]/w.clip(.3));np.add.at(den,prs[:,b],1/w.clip(.3))
    z[fix]=(num/np.maximum(den,1e-9))[fix]
z=np.where(np.isnan(z),t,z);z=np.maximum(z,t-.3);up=z-t
# ---- the grid
gx,gy=np.meshgrid(xs,ys);o=np.arange(-1.5,1.6,1.);S4=[];T4=[]
for a in o:
    for b in o:s,t_=las(gx+a,gy+b);S4.append(s);T4.append(t_)
S4=np.array(S4);T4=np.array(T4);free=(np.nanmedian(S4-T4,axis=0)<.35)|shapely.contains_xy(river,gx,gy);R=(gx>X0)&(gx<X1)&(gy>Y0)&(gy<Y1)
d,j=cKDTree(P).query(np.c_[gx.ravel(),gy.ravel()],k=4);d=d.reshape(*gx.shape,4);j=j.reshape(*gx.shape,4);W=1/np.maximum(d,.4)**2;lev=(z[j]*W).sum(-1)/W.sum(-1);ris=(up[j]*W).sum(-1)/W.sum(-1);HW={'primary':8,'secondary':7,'tertiary':6,'pedestrian':5,'unclassified':5,'residential':5}
hw=np.array([HW.get(c,3.) for c in C])[j[...,0]];street=(d[...,0]<hw)&(ris>.6)&R
known=(free|street|~R);N=np.where(street,lev,V);u=~known&R;print('grid',int(street.sum()),'raised street cells',int(u.sum()),'to fill')
# cells under buildings far from any raised street keep what they had
near=distance_transform_edt(~street)*4<70;u&=near
i=distance_transform_edt(u,return_distances=False,return_indices=True);N=np.where(u,N[tuple(i)],N)
for _ in range(3000):
    M=(np.roll(N,1,0)+np.roll(N,-1,0)+np.roll(N,1,1)+np.roll(N,-1,1))/4;N=np.where(u,M,N)
print('raised most',round(float((N-V).max()),2),'lowered most',round(float((N-V).min()),2),'cells over 1 m',int((N-V>1).sum()))
G['data']=base64.b64encode(gzip.compress(np.round(N*100).astype('<i2').tobytes(),9)).decode();json.dump(G,open(f,'w'))
np.save('/tmp/s/rt/raised.npy',N)
from PIL import Image
k=(xs>X0-20)&(xs<X1+20);l=(ys>Y0-20)&(ys<Y1+20);Image.fromarray((np.clip((np.hstack([V[l][:,k],N[l][:,k]])[::-1]-2)/15,0,1)*255).astype('uint8')).resize((int(k.sum())*2*6,int(l.sum())*6),0).save('/tmp/s/v/rais.png')
