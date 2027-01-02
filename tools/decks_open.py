"""decks_open.py (run with PACK=tower): what stands above the ground in a district without street-by-street levels -> packs/<name>/decks.json.
London Bridge on its surveyed centre line, and the railway viaducts at the height the laser read on the tracks. Tower Bridge carries its own deck."""
import os,sys,json,gzip,base64,numpy as np;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from streets import *;import laser;from frame import gap
from scipy.ndimage import gaussian_filter1d
G=L('ground');GV=np.frombuffer(gzip.decompress(base64.b64decode(G['data'])),'<i2').reshape(G['ny'],G['nx'])/100.
from scipy.ndimage import map_coordinates
raw=lambda P:map_coordinates(GV,[(np.asarray(P)[:,1]-G['y0'])/4,(np.asarray(P)[:,0]-G['x0'])/4],order=1,mode='nearest')
def sur(P,hw,pc):
    P=np.asarray(P,float);o=np.arange(-hw,hw+.1,1.);D=np.array([(a,b) for a in o for b in o]);X=P[:,None,0]+D[None,:,0];Y=P[:,None,1]+D[None,:,1];a,b=gap(X,Y);return np.nanpercentile(laser.surface(X+a,Y+b),pc,axis=1)
S=SG();out=[];cut={};tracks=[];rd=lambda a,n=2:[round(float(v),n) for v in a]
def deck(k,c,n,P,h,l,r,lanes=0,pl=0,pr=0):
    m=len(P);P=np.asarray(P);out.append(dict(k=k,c=c,n=n,p=[rd(p) for p in P],h=rd(h),l=[l]*m,r=[r]*m,pl=[pl]*m,pr=[pr]*m,lanes=lanes,one=0,x=[],il=[],ir=[],z=rd(raw(P))))
# ---- London Bridge: both carriageways on one deck
M=json.load(open(ROOT+'/../london-digital-twin/survey/landmark_scans/measures.json'))['london_bridge'] if os.path.exists(ROOT+'/../london-digital-twin/survey/landmark_scans/measures.json') else None
if PACK=='tower':
    a=np.radians(77.098);s=np.arange(-200,200,5.);P=np.c_[2424.1+np.cos(a)*s,-190.6+np.sin(a)*s];h=gaussian_filter1d(np.nanmedian([sur(P+[np.sin(a)*o,-np.cos(a)*o],1,50) for o in(-5,5)],axis=0),1.5,mode='nearest');print('London Bridge',[(round(u-0),round(float(v),2)) for u,v in zip(s,h)][::3])
    deck('road','primary','London Bridge',P,h,9.,9.,6,7,7)
    for i,(q,g) in enumerate(S):
        if q.get('n')=='London Bridge' and 'is_bridge' in (q.get('flags') or []):cut.setdefault(i,[]).append(g)
# ---- railways
for i,(q,g) in enumerate(S):
    if q['t']!='rail' or q.get('c')!='standard_gauge' or (q.get('level') or 0)<0 or any(f in (q.get('flags') or []) for f in('is_tunnel','is_covered')) or g.centroid.y>-300 or g.length<8:continue
    n=max(2,int(round(g.length/5))+1);s=np.linspace(0,g.length,n);P=np.array([g.interpolate(t).coords[0][:2] for t in s]);h=sur(P,1,15);h=np.where(np.isfinite(h),h,np.nanmedian(h))
    e=h.copy()
    for _ in range(3):
        for k in range(1,n):e[k]=min(e[k],e[k-1]+.03*(s[k]-s[k-1]))
        for k in range(n-2,-1,-1):e[k]=min(e[k],e[k+1]+.03*(s[k+1]-s[k]))
    ok=h-e<.5
    if ok.sum()<2:continue
    h=gaussian_filter1d(np.interp(s,s[ok],h[ok]),3,mode='nearest');z=raw(P);h=np.maximum(h,z);tracks.append(np.c_[P,h]);up=h-z>1.2;k=0
    while k<n:
        if up[k]:
            j=k
            while j+1<n and up[j+1]:j+=1
            a=max(0,k-1);b=min(n-1,j+1)
            if b-a>1:deck('rail','rail',q.get('n') or '',P[a:b+1],h[a:b+1],2.,2.)
            k=j
        k+=1
json.dump(dict(decks=out,cut={i:[[rd(c[:2]) for c in l.coords] for l in v] for i,v in cut.items()},tracks=[[rd(p) for p in t] for t in tracks],water=[]),open(PD+'decks.json','w'))
H=np.concatenate([d['h'] for d in out[1:]] or [[0]]);print(len(out),'decks, rail height',np.percentile(H,[0,10,50,90,100]).round(1),'tracks',len(tracks))
