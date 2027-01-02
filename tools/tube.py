# Where the Underground comes up: TfL's own list of station entrances, each matched to its flight of steps or to the front it opens through -> data/tube.json
import json,math,sys,os
# PACK=name writes packs/<name>/tube.json for that district alone
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from streets import *
LAT0,LON0=51.5098,-0.1226;KX=111320*math.cos(math.radians(LAT0))*1.0006;KY=111250
d=json.load(open('/tmp/s/tfl/tube.json'));E_={};x0,y0,x1,y1=json.load(open(PD+'meta.json'))['box'] if PACK else(-6700,-2900,900,3600)
def walk(s,top,modes):
    m=s.get('modes') or modes
    if s['stopType'] in('NaptanMetroEntrance','NaptanRailEntrance'):
        n=(s.get('commonName') or top).replace(' Underground Station','').replace(' Station','').replace('(London)','').strip();x,y=(s['lon']-LON0)*KX,(s['lat']-LAT0)*KY
        if x0<x<x1 and y0<y<y1:E_.setdefault((round(x),round(y)),[n,x,y,s.get('indicator'),sorted(m)])
    for c in s.get('children',[]):walk(c,top,m)
for s in (d.get('stopPoints',d) if isinstance(d,dict) else d):walk(s,s['commonName'],s.get('modes'))
B=[(i,g) for i,q,g in BG()];BT=STRtree([g for _,g in B])
S=[(q,g) for q,g in SG() if q.get('c')=='steps'];ST=STRtree([g for _,g in S])
R=[(q,g) for q,g in SG() if q.get('t')=='road'];RT=STRtree([g for _,g in R])
out=[]
for n,x,y,ind,modes in E_.values():
    p=Point(x,y);o=dict(n=n,x=round(x,2),y=round(y,2),m=modes)
    ds=sorted(((S[i][1].distance(p),i) for i in ST.query(p.buffer(14))));dn=[(a,i) for a,i in ds if 'is_tunnel' in S[i][0].get('flags',[]) or (S[i][0].get('level') or 0)<0]
    inb=sorted((B[i][1].distance(p),i) for i in BT.query(p.buffer(7)))
    if inb and inb[0][0]<.3:o['k']='front';o['b']=B[inb[0][1]][0];o['in']=1
    elif dn and dn[0][0]<12:
        g=S[dn[0][1]][1];c=list(g.coords)
        if math.dist(c[-1],(x,y))<math.dist(c[0],(x,y)):c=c[::-1]
        o['k']='steps';o['l']=[[round(a,2),round(b,2)] for a,b in c];o['w']=S[dn[0][1]][0].get('width')
    elif inb and inb[0][0]<5:o['k']='front';o['b']=B[inb[0][1]][0]
    else:
        o['k']='well';r=sorted((R[i][1].distance(p),i) for i in RT.query(p.buffer(40)))
        if r:
            g=R[r[0][1]][1];t=g.project(p);a=g.interpolate(max(0,t-2)).coords[0];b=g.interpolate(min(g.length,t+2)).coords[0];l=math.dist(a,b) or 1;o['d']=[round((b[0]-a[0])/l,3),round((b[1]-a[1])/l,3)]
    out.append(o)
json.dump(out,open(PD+'tube.json' if PACK else 'data/tube.json','w'))
import collections;print(len(out),collections.Counter(o['k'] for o in out))
for o in sorted(out,key=lambda o:o['n']):
    if PACK or -6000<o['x']<700:print(o['n'],o['k'],o['x'],o['y'],o.get('b',''),o.get('w',''),[round(math.dist(a,b),1) for a,b in zip(o.get('l',[]),o.get('l',[])[1:])],ind or '')
