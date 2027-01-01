#!/usr/bin/env python3
"""The first piece marked only the walls along its main streets as street fronts. Here every wall that stands on, or looks out on,
   public ground becomes one (e=2), by the same rule as in tools/area.py.   faces_core.py [file]"""
import sys,os,json,math,numpy as np;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import contextlib,io
from streets import *
import shapely
os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__))));F=sys.argv[1] if len(sys.argv)>1 else 'dist/core.json'
D=json.load(open(F));u=lambda p:[(p[i]/100,p[i+1]/100) for i in range(0,len(p),2)];REG=box(-640,-420,720,440);C=City(REG)
B=[b for b in D['b'] if 'p' in b and 'e' in b];P=[u(b['p']) for b in B];G=[Polygon(p).buffer(0) for p in P];solid=unary_union(G)
rd=unary_union([Polygon(u(q[0]),[u(h) for h in q[1:]]).buffer(0) for q in D['road']])
pub=unary_union([rd.buffer(5)]+[g.buffer(4) for q,g in C.foot+C.ped if not q.get('level')]+[g.buffer(4) for q,g in C.road+C.drive]+[C.area('plaza','pedestrian').buffer(1)]).intersection(REG)
opn=pub.difference(solid.buffer(.35)).buffer(-.4).buffer(.4);opn=unary_union([p for p in polys(opn) if p.area>120])
cs=[Point(p) for p in shapely.get_coordinates(opn.segmentize(14))];cst=STRtree(cs);sol=[g.buffer(-.4) for g in G];sot=STRtree(sol);near=opn.buffer(3);shapely.prepare(near)
def los(p,q):
    s=LineString([p,q]);return not any(sol[k].intersects(s) for k in sot.query(s))
n=0;m0=0.
for b,p in zip(B,P):
    if b.get('hero') or b.get('fx'):continue
    for i,(a,q) in enumerate(zip(p,p[1:]+p[:1])):
        if b['e'][i]!=1:continue
        d=np.subtract(q,a);l=math.hypot(*d)
        if l<.01:continue
        nr=np.array([d[1],-d[0]])/l;o=(np.array(a)+q)/2;P0=Point(o+nr*1.6);v=0
        if near.contains(P0):v=1
        elif l>1.2:
            for k in cst.query(P0.buffer(45)):
                if (np.array(cs[k].coords[0])-o)@nr>1 and los(o+nr*1.6,cs[k]):v=1;break
        if v:b['e'][i]=2;n+=1;m0+=l
# the shops of those fronts, as tools/area.py places them, and the streets where every front has shop windows
import re
from shops import KEEP,clean
RET_=set(re.search(r"RET_=set\('''(.*?)'''",open('tools/area.py').read(),re.S)[1].split('|'));GOV=re.compile(r'Church|Chapel|Embassy|High Commission|Court|School|Library|Museum|Gallery|Opera|Police|Zimbabwe|Canada House|South Africa')
SHOPS=re.compile('restaurant|cafe|coffee|eatery|store|shop|bar$|pub|bakery|pharm|beauty|laundry|bank|fast_food|lounge|grocer|market|salon|barber|gallery|travel_service|real_estate_service|shopping$|dessert|juice|theater|optic')
E=[(b,a,q,i) for b,p in zip(B,P) if not b.get('hero') and not GOV.search(b.get('n') or '') and b.get('fm')!=1 for i,(a,q) in enumerate(zip(p,p[1:]+p[:1])) if b['e'][i]==2 and math.dist(a,q)>2.4];EL=[LineString(z[1:3]) for z in E];et=STRtree(EL);C_=[];seen=[(s[0],s[1]/10,s[2]/10) for b in B for s in b.get('sg') or []];k0=len(seen);by={id(b):g for b,g in zip(B,G)}
for r in L('places'):
    if not REG.contains(Point(r['at'])):continue
    n=(r.get('n') or '').strip();cat=r.get('c') or '';k=bool(KEEP.match(n));cf=r.get('conf') or 0
    if not n or len(n)>34 or ord(max(n))>0x2122:continue
    if not k and (cf<.72 or not SHOPS.search(cat) or re.search(r'\bltd|limited|\bllc|online|\.com|\.co|consult|escort|luggage|group|agency|offices?\b|trading|holdings|property|estates|associates|ventures|architect|invest|chambers|dental|clinic|surgery|solicitor|recruit|closed|service|permanently|@|\d{4}',n,re.I)):continue
    n=clean(n).replace('Jhon','John')
    if n and len(n)<=24 and not re.search(r'\b(Statue|Memorial|Monument)\b',n):C_.append((n,*r['at'],1+cf if k else cf,7 if re.search('restaurant|cafe|coffee|pub|bar$|bakery|eatery|dessert|juice|food',cat) else 9 if re.search('apparel|fashion|shoe|jewel',cat) else 8))
C_.sort(key=lambda c:(-c[3],c[0],c[1]))
for n,x,y,s,kind in C_:
    if any(m==n and abs(x-a)+abs(y-c)<60 for m,a,c in seen):continue
    p=Point(x,y);best=None
    for k in et.query(p.buffer(12)):
        d=EL[k].distance(p)+(0 if by[id(E[k][0])].buffer(.6).contains(p) else 2.5)
        if best is None or d<best[0]:best=(d,k)
    if not best or best[0]>12:continue
    b=E[best[1]][0];q=EL[best[1]].interpolate(EL[best[1]].project(p));sg=b.setdefault('sg',[])
    if len(sg)>=16 or any(abs(z[1]/10-q.x)+abs(z[2]/10-q.y)<3.4 for z in sg):continue
    sg.append([n,round(q.x*10),round(q.y*10),kind]);seen.append((n,x,y))
_rs=[(g,q['n']) for q,g in C.road+C.ped if q.get('n')];_rt=STRtree([g for g,_ in _rs]);rs=0
for b,a,q,i in E:
    l=math.dist(a,q);m=Point((a[0]+q[0])/2+(q[1]-a[1])/l*5,(a[1]+q[1])/2-(q[0]-a[0])/l*5);d=sorted((_rs[k][0].distance(m),_rs[k][1]) for k in _rt.query(m.buffer(15)))
    if d and d[0][0]<15 and d[0][1] in RET_ and i not in b.get('rs',[]):b.setdefault('rs',[]).append(i);rs+=1
print('shop names',k0,'->',len(seen),'| shopping fronts',rs)
for b in B:
    if not b.get('hero') and not b.get('fx') and 'fm' not in b:b['fm']=2
json.dump(D,open(F,'w'),separators=(',',':'),ensure_ascii=False);print('walls now street fronts:',n,round(m0),'m')
