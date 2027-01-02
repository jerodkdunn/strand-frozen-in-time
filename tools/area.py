# One area of the city -> dist/areas/<name>.json, in the layout src/core.js reads. usage: python3 -I tools/area.py name
import sys,os;sys.path.insert(0,__import__('os').path.dirname(__import__('os').path.abspath(__file__)))
import re,json,gzip,base64,math,shapely.ops,numpy as np,shapely,mapbox_earcut as earcut
from streets import *
from shapely.geometry.polygon import orient
from shapely import affinity
os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__))));NAME=sys.argv[1]
CFG=json.load(open(f'tools/areas/{NAME}.json'));X0,Y0,X1,Y1=CFG['box'];REG=box(*CFG['box'])
C=City(REG)
# what a bridge carries leaves the ground: those lengths of street go to the deck, and the kerbs are found for the rest
DK=json.load(open(PD+'decks.json')) if CFG.get('tile') and os.path.exists(PD+'decks.json') else dict(decks=[],cut={},tracks=[],water=[]);CUT={int(k):unary_union([LineString(l).buffer(1.6,cap_style=2) for l in v if len(l)>1]) for k,v in DK['cut'].items()}
def uncut(A):
    o=[]
    for q,g in A:
        c=CUT.get(q.get('_k'))
        o+=[(q,g)] if c is None or not c.intersects(g) else [(q,l) for l in lines(g.difference(c)) if l.length>1.5]
    return o
for k_ in('road','drive','cyc','foot','steps','ped'):setattr(C,k_,uncut(getattr(C,k_)))
import os as _o
if CFG.get('nomed'):_o.environ['NOMED']='1'
rd,trk,isl=layout(C)
for p_ in CFG.get('carriageway',[]):rd=rd.union(Polygon(p_).buffer(.01).intersection(REG)).buffer(0)
RDX=[Polygon(p_).intersection(REG) for p_ in CFG.get('carriageway',[])]
def sides(d):
    P=np.array(d['p']);T=np.gradient(P,axis=0);T/=np.maximum(np.hypot(*T.T),1e-9)[:,None];return P,np.stack([-T[:,1],T[:,0]],1),T
DKS=[];DKR=[];LOWR=[] # decks of this piece, their footprints where they stand clear of the ground, and the ends that lie on it
for d in DK['decks']:
    P_,N_,T_=sides(d)
    if not (P_[:,0].min()<X1+30 and P_[:,0].max()>X0-30 and P_[:,1].min()<Y1+30 and P_[:,1].max()>Y0-30):continue
    l,r,h,z=[np.array(d[k]) for k in('l','r','h','z')];lo=l+d['pl'];ro=r+d['pr'];m=(P_[1:]+P_[:-1])/2;s=((m[:,0]>=X0)&(m[:,0]<X1)&(m[:,1]>=Y0)&(m[:,1]<Y1)).astype(int);w_=float(np.median(l+r));d['nl']=d['lanes'] if d['lanes'] and 2.2<w_/d['lanes']<5 else max(1,int(round(w_/3.4)));d['nl']=2 if d['nl']==1 and not d['one'] and w_>4.6 else d['nl'];
    for a_,b_ in d.get('x',[]):
        e_=P_[b_+1] if a_==0 else P_[a_] # where the borough's part of the bridge stops
        if X0<=e_[0]<X1 and Y0<=e_[1]<Y1 and not s[a_:b_+1].all():s[a_:b_+1]=1
    DKS.append((d,P_,N_,T_,s,h-z))
    for k in range(len(P_)-1):
        f=lambda a,b:Polygon([P_[k]+N_[k]*a[k],P_[k+1]+N_[k+1]*a[k+1],P_[k+1]-N_[k+1]*b[k+1],P_[k]-N_[k]*b[k]]).buffer(0)
        if d['k']!='rail' and max(h[k]-z[k],h[k+1]-z[k+1])<.7 and d['k']=='road':LOWR.append(f(l,r).buffer(.05))
        if min(h[k]-z[k],h[k+1]-z[k+1])>.5:DKR.append((f(lo,ro),float(min(h[k]-z[k],h[k+1]-z[k+1]))))
if LOWR:rd=rd.union(unary_union(LOWR).intersection(REG)).buffer(0)
OVERH=unary_union([g for g,c in DKR]+[Polygon()]);shapely.prepare(OVERH)
for q in CFG.get('islands',[]):rd=rd.difference(affinity.translate(affinity.rotate(affinity.scale(Point(0,0).buffer(1,8) if q.get('round') else box(-1,-1,1,1).buffer(-.15).buffer(.15),q['w']/2,q['l']/2),-q['a'],origin=(0,0)),*q['at']))
# refuges painted level with the road, not kerbed: the hole in the carriageway is filled and gets a white line down each side
FL=[]
for q in CFG.get('flush',[]):
    for g in (rd.geoms if hasattr(rd,'geoms') else [rd]):
        for h in g.interiors:
            z=Polygon(h)
            if z.contains(Point(q)):FL.append(z);rd=rd.union(z.buffer(.02));break
# the kerbs as the street photographs show them
SVY=None
if CFG.get('tile') and os.path.exists(PD+'survey.json'):
    import survey;SVY=survey.Survey(REG);rd,trk,isl=SVY.roads(rd,trk,C)
rnd2=lambda r:[int(round(float(v)*100)) for p in r for v in p]
# ---- ground heights
G4=L('ground');GV=np.frombuffer(gzip.decompress(base64.b64decode(G4['data'])),'<i2').reshape(G4['ny'],G4['nx'])/100.
def gh(x,y):
    u=(x-G4['x0'])/4;v=(y-G4['y0'])/4;i,j=int(u),int(v);a,b=u-i,v-j;return (GV[j,i]*(1-a)+GV[j,i+1]*a)*(1-b)+(GV[j+1,i]*(1-a)+GV[j+1,i+1]*a)*b
i0,j0=int((X0-24-G4['x0'])//4),int((Y0-24-G4['y0'])//4);i1,j1=int((X1+28-G4['x0'])//4),int((Y1+28-G4['y0'])//4)
river=unary_union([Polygon(xy(p[0]),[xy(h) for h in p[1:]]) for p in json.load(open(PD+'river.json'))]).intersection(REG.buffer(60)).buffer(0);lake=unary_union([g for q,g in C.A if q['c'] in('lake','basin','pond','canal','reservoir') or q['c']=='water' and g.area>40]).buffer(0).difference(river);ballast=C.area('railway').buffer(0)
H=GV[j0:j1,i0:i1].copy();xs=G4['x0']+4*np.arange(i0,i1);ys=G4['y0']+4*np.arange(j0,j1)
from scipy.ndimage import gaussian_filter,median_filter
# the survey dips to the water at the embankment wall: carry the quay's level out to the wall and past it
RX,RY=np.meshgrid(xs,ys);wet=shapely.contains_xy(river.buffer(3.2),RX,RY);w=(~wet).astype(float);num=np.where(wet,0,H)
for s in(1.2,3,8,30):
    a=gaussian_filter(num*(w>0),s);b=gaussian_filter((~wet).astype(float),s);H=np.where(wet&(b>.03)&(w==0),a/np.maximum(b,1e-6),H);w=np.where(wet&(b>.03),1,w)
H=median_filter(H,3)
if os.path.exists(PD+'ground_fill.npy'):H=np.load(PD+'ground_fill.npy')[j0:j1,i0:i1]/100. # worked out once for the whole district (tools/ground_fill.py), so pieces meet
elif CFG.get('tile') or sys.argv[1]=='whitehall':
    # under and between buildings the survey is guesswork: keep what was read in the open and draw the rest smoothly across
    ok=shapely.contains_xy(shapely.prepared.prep(unary_union([rd.buffer(3.5),trk.buffer(2)]+[g.buffer(3) for q,g in C.foot+C.ped if not q.get('level')]+[C.area('grass','park','garden','wood','pitch','playground').buffer(-3),ballast.buffer(-2.5)])).context,*np.meshgrid(xs,ys))&~shapely.contains_xy(C.solid.buffer(2.2),*np.meshgrid(xs,ys))
    F0=np.where(ok,H,0);W0=ok.astype(float);A_=None;E_=np.full(H.shape,np.nan)
    for s_ in(.8,1.6,3,6,12,30,90):
        w_=gaussian_filter(W0,s_);v_=gaussian_filter(F0,s_)/np.maximum(w_,1e-9);E_=np.where(np.isnan(E_)&(w_>.12),v_,E_)
    E_=np.where(np.isnan(E_),H,E_);E_=gaussian_filter(E_,1.0);k_=gaussian_filter(ok.astype(float),.7);H2=np.where(ok,H,E_*(1-k_*.5)+H*k_*.5)
    # the oldest piece keeps its survey but where a pavement would run down under a wall
    if not CFG.get('tile'):
        nr=shapely.contains_xy(shapely.prepared.prep(rd.buffer(13)).context,*np.meshgrid(xs,ys))&~ok&~wet&(np.abs(H2-H)>.25);print('level kept under walls at',int(nr.sum()),'points, up to',round(float(np.abs(H2-H)[nr].max()) if nr.any() else 0,2),'m');ix=np.argwhere(nr);print([(int(xs[i]),int(ys[j]),round(float((H2-H)[j,i]),1)) for j,i in ix[:400:6]]);H2=np.where(nr,H2,H)
    H=H2
# ramps into tunnels (data/ramps.json): the survey looks down into them, so the street beside is carried across
RAMP=[r for r in json.load(open(PD+'ramps.json')) if Polygon(r['L']+r['R'][::-1]).buffer(6).intersects(REG)] if os.path.exists(PD+'ramps.json') else []
if RAMP:
    from scipy.spatial import cKDTree
    RX,RY=np.meshgrid(xs,ys)
    for r in RAMP:
        g=Polygon(r['L']+r['R'][::-1]);a_=shapely.contains_xy(g.buffer(5.5),RX,RY);b_=~a_&shapely.contains_xy(g.buffer(17).difference(C.solid.buffer(2)),RX,RY)
        if not b_.any():continue
        t_=cKDTree(np.c_[RX[b_],RY[b_]]);d_,i_=t_.query(np.c_[RX[a_],RY[a_]],k=min(12,int(b_.sum())));w_=1/np.maximum(d_,2)**2;H[a_]=np.sum(H[b_][i_]*w_,1)/np.sum(w_,1)
# ---- buildings
CORE=[Polygon(np.array(b['p']).reshape(-1,2)/100).buffer(0) for b in json.load(open('dist/core.json'))['b']];ct=STRtree(CORE)
def incore(g):return sum(CORE[k].intersection(g).area for k in ct.query(g))>.4*g.area
ST={**CFG.get('style',{}),**FIX().get('style',{})};LK=json.load(open(PD+'look.json')) if os.path.exists(PD+'look.json') else None;SKIP=set(CFG.get('skip',[]))|set(FIX().get('skip',[]));HERO={int(k):v for k,v in CFG.get('hero',{}).items()}
byid={q['id']:(i,q,g) for i,q,g in C.B};parts={}
for i,q,g in C.B:
    if q.get('part_of'):parts.setdefault(q['part_of'],[]).append((i,q,g))
OVER={'mansard':2.0,'gable':2.0,'step':1.8,'plant':1.0,'flat':.3}
SM={'brick':'VG','stone':'S','plaster':'N','concrete':'M','glass':'M','metal':'M'}
rn=lambda i,k=0:((i*7919+k*104729+13)*2654435761%2**32)/2**32
def slit(g):
    # courtyards: open the ring with a cut of no width, so one ring carries both walls
    e=orient(g,1.0);r=[tuple(p) for p in e.exterior.coords[:-1]];cut=[]
    for h in sorted(e.interiors,key=lambda h:-Polygon(h).area):
        if Polygon(h).area<14:continue
        q=[tuple(p) for p in h.coords[:-1]];best=min(((math.dist(a,b),i,j) for i,a in enumerate(r) for j,b in enumerate(q)))
        _,i,j=best;q=q[j:]+q[:j+1];cut+=[(r[i],q[0])];r=r[:i+1]+q+r[i:]
    return r,cut
# no shop lets a front in a ministry, church, barracks, court or school
from streets import BG as BGN_
GOV=re.compile(r'Ministry of|Scotland Yard|Treasury|Cabinet Office|Foreign|Parliament|Portcullis|Church|Chapel|Barracks|Embassy|High Commission|Crime Agency|Horse Guards|Banqueting|Richmond House|Supreme Court|Abbey|Cathedral|School|Library|Magistrates|Crown Court|Synagogue|Mosque|Palace of|St\.? James.s Palace')
GOV_={i for i,q_,_ in BGN_() if GOV.search(q_.get('n') or '')}
B=[];boats=[]
def add(i,q,g,own,top=None):
    for p in sorted(polys(g),key=lambda z:-z.area):
        if p.area<10:continue
        s=p.simplify(.3);s=s if s.geom_type=='Polygon' and s.is_valid else p
        a=p.area;st=ST.get(str(own)) or ST.get(str(i));f=None
        if str(i) in FIX().get('h',{}):q={**q,**dict.fromkeys(('h','low','top'),FIX()['h'][str(i)])}
        h=q.get('h') or 0
        if h<2.2:
            if a<40:continue
            h=q.get('osm_height') or 4
        kc=0
        if isinstance(st,list):kc=st[2] if len(st)>2 else 0;st,f=st[0],st[1]
        m=q.get('osm_facade_material') or byid.get(q.get('part_of'),(0,{}))[1].get('osm_facade_material')
        if not st and LK:
            z=LK[str(i)] if isinstance(LK,dict) else LK[i]
            if q.get('part_of') and not m:o=LK[str(own)] if isinstance(LK,dict) else LK[own];z=[o[0],z[1],o[2]]
            st=z[0];f=z[1] or None;kc=z[2];h=z[3] if len(z)>3 else h
        elif not st:
            u=rn(i);st=SM[m][int(u*len(SM[m]))] if m in SM else ('V' if u<.35 else 'G' if u<.6 else 'S' if u<.85 else 'N')
        B.append(dict(i=i,own=own,g=s,s=st,f=f,h=h,low=q.get('low') or h,topv=q.get('top') or h,rf=q.get('roof'),slope=q.get('slope') or 0,n=q.get('n'),kc=kc,cl=q.get('osm_class'),sh=q.get('osm_roof_shape'),hero=HERO.get(own) or HERO.get(i)))
for i,q,g in C.B:
    if q.get('part_of') or i in SKIP or not g.intersects(REG):continue
    if incore(g):continue
    c=g.centroid
    if river.intersection(g).area>.45*g.area:
        if g.area>60:boats.append([q.get('n') or '',[[round(x,1),round(y,1)] for x,y in list(g.minimum_rotated_rectangle.exterior.coords)[:4]]])
        continue
    if not REG.contains(c):continue
    if HERO.get(i)=='drop':continue
    ps=[p for p in parts.get(q['id'],[]) if p[0] not in SKIP]
    if (q.get('parts_cover') or 0)>.6 and ps and not HERO.get(i) and i not in(11300,19717):
        # parts replace the outline; what they leave uncovered keeps the outline's height
        done=Polygon()
        for j,r,h in sorted(ps,key=lambda z:-(z[1].get('h') or 0)):
            if (r.get('osm_min_height') or 0)>6:continue
            z=h.difference(done.buffer(.02));done=done.union(h)
            for w in polys(z):
                if w.area>12:add(j,r,w,i)
        for w in polys(g.difference(done.buffer(.4))):
            if w.area>30:add(i,q,w.buffer(.35,join_style=2).intersection(g),i)
    else:add(i,q,g,i)
# outlines drawn over one another (a block and a house inside it): the smaller keeps its ground, the larger gives it up; one without a height of its own inside a taller one goes
k_=0
t_=STRtree([b['g'] for b in B]);gone=set()
for i,b in enumerate(B):
    for j in t_.query(b['g']):
        j=int(j)
        if j<=i or i in gone or j in gone or b['own']==B[j]['own']:continue
        big,sm=(b,B[j]) if b['g'].area>=B[j]['g'].area else (B[j],b);x=big['g'].intersection(sm['g']).area
        if x<8 or x<.3*sm['g'].area or big['hero'] or sm['hero']:continue
        k_+=1
        if sm['h']<=4 and big['h']>sm['h']:gone.add(i if sm is b else j);continue
        z=polys(big['g'].difference(sm['g'].buffer(.02)).buffer(-.25,join_style=2).buffer(.25,join_style=2))
        z=max(z,key=lambda p:p.area) if z else None
        if z is None or z.area<12:gone.add(j if sm is b else i)
        else:big['g']=z.simplify(.1)
B=[b for i,b in enumerate(B) if i not in gone]
if k_:print('outlines over one another',k_)
print('buildings',len(B))
# ---- what can be seen from the ground
solid=unary_union([b['g'] for b in B]).buffer(0)
pub=unary_union([rd.buffer(5),trk.buffer(4)]+[g.buffer(4) for q,g in C.foot+C.ped if not q.get('level')]+[Polygon(p) for p in CFG.get('open',[])]+[C.area('plaza','pedestrian').buffer(1)]).intersection(REG).buffer(0)
shut=unary_union([Polygon(p) for p in CFG.get('closed',[])]+[Polygon()])
opn=pub.difference(solid.buffer(.35)).difference(shut).buffer(-.4).buffer(.4)
opn=unary_union([p for p in polys(opn) if p.area>120])
T=STRtree([b['g'] for b in B]);cs=[Point(p) for p in shapely.get_coordinates(opn.segmentize(14))];cst=STRtree(cs);sol=[b['g'].buffer(-.4) for b in B];sot=STRtree(sol)
def los(p,q):
    s=LineString([p,q]);return not any(sol[k].intersects(s) for k in sot.query(s))
near=opn.buffer(3);shapely.prepare(near)
for b in B:
    r,cut=slit(b['g']);b['r']=r;e=[];nh=[];cs2={(a,c) for a,c in cut}|{(c,a) for a,c in cut}
    for a,q in zip(r,r[1:]+r[:1]):
        if (a,q) in cs2:e.append(0);nh.append(99);continue
        d=np.subtract(q,a);l=max(np.hypot(*d),1e-9);n=np.array([d[1],-d[0]])/l;m=(np.array(a)+q)/2;t=Point(m+n*.45)
        cov=[k for k in T.query(t) if B[k] is not b and B[k]['g'].contains(t)]
        if cov:e.append(0);nh.append(max(B[k]['h'] for k in cov));continue
        P0=Point(m+n*1.6);v=1
        if near.contains(P0):v=2
        elif l>1.2:
            for k in cst.query(P0.buffer(45)):
                if (np.array(cs[k].coords[0])-m)@n>1 and los(m+n*1.6,cs[k]):v=2;break
        e.append(v);nh.append(0)
    b['e']=e;b['nh']=nh
    ref=[(np.add(a,q)/2,math.dist(a,q)) for a,q,v in zip(r,r[1:]+r[:1],e) if v==2] or [(np.add(a,q)/2,math.dist(a,q)) for a,q,v in zip(r,r[1:]+r[:1],e) if v==1] or [(np.array(r).mean(0),1)]
    b['gl']=sum(gh(*m)*l for m,l in ref)/sum(l for _,l in ref)
g0={i:q.get('g') for i,q,g in C.B}
PL=[]
if CFG.get('tile') or CFG.get('names'):
    from shops import JUNK,KEEP,clean
    import re
    pin=[r for r in L('places') if X0-20<r['at'][0]<X1+20 and Y0-20<r['at'][1]<Y1+20]
    SHOPS=re.compile('restaurant|cafe|coffee|eatery|store|shop|bar$|pub|bakery|pharm|beauty|laundry|bank|fast_food|lounge|grocer|market|salon|barber|gallery|travel_service|real_estate_service|shopping$|dessert|juice|theater|optic')
    ED=[(b,a,q) for b in B if not b['hero'] and b['i'] not in GOV_ and b['own'] not in GOV_ for a,q,v in zip(b['r'],b['r'][1:]+b['r'][:1],b['e']) if v==2 and math.dist(a,q)>2.4];EL=[LineString(z[1:]) for z in ED];et=STRtree(EL);C_=[]
    for r in pin:
        n=(r.get('n') or '').strip();cat=r.get('c') or '';k=bool(KEEP.match(n));cf=r.get('conf') or 0
        if not n or len(n)>34 or ord(max(n))>0x2122:continue
        if not k and (cf<.72 or not SHOPS.search(cat) or re.search(r'\bltd|limited|\bllc|online|\.com|\.co|consult|escort|luggage|group|agency|offices?\b|trading|holdings|property|estates|associates|ventures|architect|invest|chambers|dental|clinic|surgery|solicitor|recruit|closed|service|permanently|@|\d{4}',n,re.I)):continue
        n=clean(n).replace('Jhon','John')
        if n and len(n)<=24 and not re.search(r'\b(Statue|Memorial|Monument)\b',n):C_.append((n,*r['at'],1+cf if k else cf,7 if re.search('restaurant|cafe|coffee|pub|bar$|bakery|eatery|dessert|juice|food',cat) else 9 if re.search('apparel|fashion|shoe|jewel',cat) else 8))
    C_.sort(key=lambda c:(-c[3],c[0],c[1]));seen=[];cnt=0
    for n,x,y,s,kind in C_:
        if any(m==n and abs(x-a)+abs(y-c)<60 for m,a,c in seen):continue
        p=Point(x,y);best=None
        for k in et.query(p.buffer(12)):
            d=EL[k].distance(p)+(0 if ED[k][0]['g'].buffer(.6).contains(p) else 2.5)
            if best is None or d<best[0]:best=(d,k)
        if not best or best[0]>12:continue
        b=ED[best[1]][0];q=EL[best[1]].interpolate(EL[best[1]].project(p));sg=b.setdefault('sg',[])
        if len(sg)>=16 or any(abs(z[1]/10-q.x)+abs(z[2]/10-q.y)<3.4 for z in sg):continue
        sg.append([n,round(q.x*10),round(q.y*10),kind]);seen.append((n,x,y));cnt+=1
    # a nameplate where each street-facing wall ends at a corner, with the postal district most of its neighbours give
    pcs=[(r['at'],r['pc'].split()[0]) for r in L('places') if r.get('pc') and X0-150<r['at'][0]<X1+150 and Y0-150<r['at'][1]<Y1+150];PA=np.array([z[0] for z in pcs]).reshape(-1,2)
    def dist(x,y):
        if not len(PA):return ''
        o=np.argsort(np.hypot(PA[:,0]-x,PA[:,1]-y))[:9];c={}
        for k in o:v=re.match(r'[A-Z]+\d+',pcs[k][1]);v=v and v.group();c[v]=c.get(v,0)+1
        return max(c,key=c.get) or ''
    rn_=[(g,q['n']) for q,g in C.road+C.ped if q.get('n')];rt_=STRtree([g for g,_ in rn_]);bt_=STRtree([b['g'] for b in B])
    def street(x,y,R):
        p=Point(x,y);c=[(rn_[k][0].distance(p),rn_[k][1]) for k in rt_.query(p.buffer(R))];return min(c) if c else (99,'')
    for b in B:
        if b['hero'] or b['h']<6:continue
        for a,q,v in zip(b['r'],b['r'][1:]+b['r'][:1],b['e']):
            l=math.dist(a,q)
            if v!=2 or l<4.6:continue
            t=((q[0]-a[0])/l,(q[1]-a[1])/l);n=(t[1],-t[0])
            for s,o in((1.3,-7),(l-1.3,l+7)):
                d,nm=street(a[0]+t[0]*s+n[0]*3,a[1]+t[1]*s+n[1]*3,17);w=(a[0]+t[0]*o-n[0]*6,a[1]+t[1]*o-n[1]*6);d2,n2=street(*w,17)
                if d>15 or not nm or len(nm)>26 or not n2 or n2==nm or d2>9:continue
                z=Point(a[0]+t[0]*o-n[0]*1.5,a[1]+t[1]*o-n[1]*1.5)
                if len(bt_.query(z,predicate='intersects')):continue
                x,y=a[0]+t[0]*s,a[1]+t[1]*s
                if any(u[0]==nm and math.dist((u[1]/10,u[2]/10),(x,y))<16 for u in PL):continue
                PL.append([nm,round(x*10),round(y*10),dist(x,y)])
    print('shop names',cnt,'of',len(pin),'nameplates',len(PL))
for b in B:
    a=b['g'].area;rf='flat' if (b['rf']=='flat' or b['slope']<9) else 'mansard' if b['s'] in'SHNGV' else None
    if a>1500 and rf=='mansard' and b['s'] in 'S':rf='flat'
    b['roof']=CFG.get('roofs',{}).get(str(b['own'])) or rf
    d=(g0.get(b['i']) if g0.get(b['i']) is not None else b['gl'])-b['gl'];w=b['h']+d-OVER.get(b['roof'] or 'flat',.8)
    if b['h']<8.5:w=b['h']+d;b['roof']='flat'
    b['H']=round(max(3.2,w),1);f=b['f'];sh=b['H']/f if f else 0
    b['F']=f if f and 2.9<=sh<=6.5 else max(1,round((b['H']-4.8)/(4.6 if b['s'] in'PQ' else 3.65))+1)
# where the street front was measured off a photograph, the wall is as tall as it was read; what the laser saw above it is a roof, or a block standing further back
FR_=json.load(open(PD+'fronts.json')) if os.path.exists(PD+'fronts.json') else {};nfr=0
for b in B:
    v=FR_.get(str(b['i']))
    if not v or b['hero'] or not v['over'].get('pa'):continue
    m=max(v['fs'],key=lambda o:o['W']*o['q']);pa=v['over']['pa'];hd=max([s['y'][1] for s in m['st'] if not any(g[2]-.3<s['y'][1] for g in m.get('ga',[]))]+[m.get('gr',{}).get('h',2.4)]);lid=b['h'];ro=v['over'].get('ro')
    if pa<2.6 or pa>lid+4 or hd>pa+.2 and not m.get('ga'):continue
    b['H']=round(max(2.6,min(max(pa-.95,hd+.2),pa-.3)),1);rest=lid-pa;b['F']=v['over']['n'];nfr+=1
    b['roof']='mansard' if (ro in('m','p') or 1.2<rest and not v['over'].get('mod')) and b['g'].area<2500 and pa>5 else 'flat'
    if (rest>4.2 or b['roof']=='flat' and rest>2.2) and not CFG.get('noup'):
        q=b['g'].buffer(-2.6,join_style=2)
        if q.geom_type=='MultiPolygon':q=max(q.geoms,key=lambda z:z.area)
        if q.area>45:b['upb']=[[round(lid-.4,1),rnd2([tuple(p) for p in orient(Polygon(q.exterior),1.0).simplify(.2).exterior.coords[:-1]])]];b['roof']='flat'
print('fronts as measured',nfr)
# party walls follow the finished heights
for b in B:
    r=b['r']
    for k,(a,q) in enumerate(zip(r,r[1:]+r[:1])):
        if b['e'][k] or b['nh'][k]>=99:continue
        d=np.subtract(q,a);l=max(np.hypot(*d),1e-9);t=Point(np.add(a,q)/2+np.array([d[1],-d[0]])/l*.45);c=[B[z]['H']+B[z]['gl']-b['gl'] for z in T.query(t) if B[z] is not b and B[z]['g'].contains(t)]
        if c:b['nh'][k]=round(max(c),1)
        # inside one complex a wall that rises over its neighbour is an outside wall, not a party wall
        same=[B[z] for z in T.query(t) if B[z] is not b and B[z]['g'].contains(t) and B[z]['own']==b['own']]
        if same and b['H']-b['nh'][k]>2.2:b['e'][k]=1
# ---- ground partition
S=10;green=C.area('grass','park','garden','wood','grassland','village_green').buffer(0);beds=C.area('flowerbed').buffer(0);plz=C.area('plaza').union(unary_union([Polygon(p) for p in CFG.get('plaza',[])]+[Polygon()]))
gravel=unary_union([Polygon(p) for p in CFG.get('gravel',[])]+[Polygon()]);paths=unary_union([g.buffer((q.get('width') or 3)/2) for q,g in C.foot if g.intersects(green.buffer(-1.5))]+[Polygon()])
sett=unary_union([Polygon(p) for p in CFG.get('sett',[])]+[Polygon()]) # the map says no street of the borough is cobbled, so only where a photograph shows it
lawn=unary_union([Polygon(p) for p in CFG.get('lawn',[])]+[Polygon()])
free=REG.difference(river.buffer(.02)).difference(lake).difference(unary_union([b['g'].buffer(-.25) for b in B]))
drv=unary_union([g.buffer(1.7) for q,g in C.drive]+[Polygon()]).difference(solid.buffer(.4))
# the Underground: a flight of steps in the pavement, a name over the door of a building, or a sign on a post
HOLE_=[];TUBE=[]
if os.path.exists(PD+'tube.json') and NAME!='core':
    from streets import BG as BG_
    walkable=free.difference(rd).difference(trk).difference(unary_union([b['g'].buffer(.5) for b in B]+[g.buffer(.5) for _,_,g in BG_() if g.distance(REG)<8 and g.distance(REG.boundary)<8]))
    def rect(x,y,a,w,l):
        u=(math.sin(a),math.cos(a));r=(u[1],-u[0]);return Polygon([(x+r[0]*p_*w/2+u[0]*q_*l,y+r[1]*p_*w/2+u[1]*q_*l) for p_,q_ in((-1,0),(1,0),(1,1),(-1,1))])
    for t in json.load(open(PD+'tube.json')):
        x,y=t['x'],t['y']
        if not(X0<=x<X1 and Y0<=y<Y1) or any(math.dist((x,y),z[:2])<4.5 for z in HOLE_) or any(math.dist((x,y),z[:2])<4.5 for z in TUBE):continue
        best=None
        if t['k']!='front':
            L_=t.get('l');c=[]
            if L_ and math.dist(L_[0],L_[1])>.5:
                k=next((i for i in range(1,len(L_)) if math.dist(L_[0],L_[i])>1.5),len(L_)-1);a=math.atan2(L_[k][0]-L_[0][0],L_[k][1]-L_[0][1]);c+=[(*L_[0],a,0),(*L_[0],a+math.pi,.8)]
            d=t.get('d')
            if d:
                for e in(0,math.pi):
                    a=math.atan2(d[0],d[1])+e;n_=(math.cos(a),-math.sin(a))
                    c+=[(x+n_[0]*o_+math.sin(a)*v_,y+n_[1]*o_+math.cos(a)*v_,a,1+abs(o_)+abs(v_+2)*.5) for o_ in(0,-.8,.8,-1.6,1.6,-2.6,2.6) for v_ in(-2.2,0,-4)]
            for cx,cy,a,pn in c:
                for w,l in((2.4,5),(2.0,4.5),(1.6,4),(1.5,3.3)):
                    q=rect(cx,cy,a,w,l)
                    if walkable.contains(q.buffer(.5 if w>1.55 else .3)) and REG.contains(q.buffer(1)):
                        sc=pn+(2.4-w)*2
                        if best is None or sc<best[0]:best=(sc,cx,cy,a,w,l,q)
        if best:HOLE_.append([round(best[1],2),round(best[2],2),round(math.degrees(best[3]),1),best[4],best[5],t['n'],best[6]]);continue
        nb=sorted((b['g'].distance(Point(x,y)),b['i']) for b in B if b['g'].distance(Point(x,y))<(11 if t['k']=='front' else 3.2))
        TUBE.append([round(x,2),round(y,2),nb[0][1] if nb else -1,t['n']])
    print('tube: steps',len(HOLE_),'fronts and posts',[(z[3],z[2]) for z in TUBE])
G={};rest=MultiPolygon(polys(free.difference(unary_union([z[6] for z in HOLE_])) if HOLE_ else free))
def take(k,z):
    global rest
    only=lambda g:MultiPolygon(polys(g)) if polys(g) else Polygon()
    z=only(z);G[k]=only(rest.intersection(z));rest=only(rest.difference(z))
# the ceremonial roads to the palace are laid in red
RD_={'The Mall','Constitution Hill','Spur Road','Queens Gardens','Marlborough Road'};rr_=unary_union(RDX+[g.buffer(13) for q,g in C.road if q.get('n') in RD_]+[Polygon()]);nr_=unary_union([g.buffer(13) for q,g in C.road if q.get('n') not in RD_ and q['c'] in('trunk','primary','secondary','tertiary','unclassified')]+[Polygon()]).difference(unary_union([g.buffer(7) for q,g in C.road if q.get('n') in RD_]+[Polygon()]))
# what each street is laid with, from the map's own notes: cobbles in the mews (unless it says tarmac), granite blocks in the small streets of the West End, tarmac elsewhere
_sf={}
def surf(q,R):
    # the map's own note; what the photographs show; for a mews without a note, what the rest of it is noted as
    n=q.get('n') or '';i=q.get('_i')
    if not _sf:
        P=json.load(open(PD+'paving.json'));_sf.update(ids=P['ids'],ph={m:k for k in('sett','paving_stones','asphalt') for m in P[k]},mw={})
        for r in R.values():
            t=(r.get('tags') or {}).get('surface')
            if t and 'Mews' in (r.get('n') or ''):_sf['mw'].setdefault(r['n'],t)
    t=((R.get(i) or {}).get('tags') or {}).get('surface')
    if str(i) in _sf['ids']:return _sf['ids'][str(i)]
    if n in _sf['ph'] and (not t or _sf['ph'][n]!='paving_stones'):return _sf['ph'][n]
    return t or _sf['mw'].get(n)
def paved():
    from streets import prof
    R=prof();o=([],[]);oth=[]
    for q,g in C.road:
        sf=surf(q,R);mw=bool(re.search(r'\bMews\b',q.get('n') or ''))
        if q['c'] in('trunk','primary','secondary'):k=None
        elif sf in('sett','cobblestone','unhewn_cobblestone','pebblestone') or mw and sf not in('asphalt','concrete','paving_stones'):k=0
        elif sf in('paving_stones','paved','bricks'):k=0 if mw else 1
        else:k=None
        if k is None:oth.append((q,g))
        else:o[k].append(g)
    keep=unary_union([g.buffer((q.get('width') or 2*W[q['c']])/2+1.2,cap_style=2) for q,g in oth]+[Polygon()])
    # a mews without kerbs is cobbled from wall to wall
    mw=[g.difference(rd.buffer(.5)) for q,g in SG() if q['t']=='road' and re.search(r'\bMews\b',q.get('n') or '') and q.get('c') in(*W,'pedestrian') and q.get('level',0)>=0 and surf(q,R)!='asphalt' and g.intersects(REG)]
    global MEWS;MEWS=unary_union([g.buffer(6.5,cap_style=2) for g in mw if g.length>1]+[Polygon()]).difference(unary_union([g.buffer((q.get('width') or 2*W[q['c']])/2+3.2,cap_style=2) for q,g in C.road if 'Mews' not in (q.get('n') or '')]+[Polygon()]))
    a,b=[unary_union([g.buffer(8,cap_style=2) for g in v]+[Polygon()]).difference(keep) for v in o];return a,b.difference(a)
take('cycle',trk);take('redroad',rd.intersection(rr_).difference(nr_));SF_=paved();take('settroad',rd.intersection(SF_[0]));take('blockroad',rd.intersection(SF_[1]));take('road',rd);take('ballast',ballast if CFG.get('tile') else Polygon());take('beds',beds.difference(lawn));take('gravel',gravel);take('path',paths.intersection(green.difference(lawn)));take('grass',green.union(lawn));take('plaza',plz);take('sett',sett.union(MEWS));G['pave']=rest
MAT=dict(pave=0,road=1,sett=2,plaza=3,grass=4,basin=5,gravel=6,cycle=7,beds=8,path=9,ballast=10,redroad=11,settroad=12,blockroad=13);gv=[];gi=[];vm={}
def vid(x,y,m):
    k=(round(x*50),round(y*50),m)
    if k not in vm:vm[k]=len(gv);gv.append(k)
    return vm[k]
for nm,g in G.items():
    m=MAT[nm];ps=polys(g);tr=STRtree(ps)
    for cx in np.arange(X0,X1,S):
        for cy in np.arange(Y0,Y1,S):
            q=box(cx,cy,min(X1,cx+S),min(Y1,cy+S))
            for k in tr.query(q):
                for p in polys(ps[k].intersection(q)):
                    if p.area<.02:continue
                    v=np.array(p.exterior.coords[:-1]);ends=[len(v)]
                    for h in p.interiors:w=np.array(h.coords[:-1]);v=np.vstack([v,w]);ends.append(len(v))
                    t=earcut.triangulate_float64(v,np.array(ends,dtype=np.uint32))
                    for a in range(0,len(t),3):
                        A=[v[j] for j in t[a:a+3]];ar=(A[1][0]-A[0][0])*(A[2][1]-A[0][1])-(A[1][1]-A[0][1])*(A[2][0]-A[0][0])
                        if abs(ar)<1e-4:continue
                        I=[vid(*z,m) for z in A];gi+=I if ar>0 else I[::-1]
print('ground',len(gv),len(gi)//3)
# ---- paint on the road
P_B=[];mk=[];low=rd.union(trk);RED=set(CFG.get('red',[]))
cr=[Point(f['at']) for f in C.F.get('crossing',[]) if REG.contains(Point(f['at']))];
import paint
if CFG.get('tile'):sigs=[Point(f['at']) for f in C.F.get('traffic_signals',[])];cr=[p for p in cr if any(p.distance(z)<20 for z in sigs)]
cz=unary_union([p.buffer(4.5) for p in cr]+[Polygon()]);ln_mk,ln_bk,LT_=paint.lanes(C,REG,rd,trk,cz);st_mk,st_bk,ASL=paint.stops(C,REG,rd)
main=[(q,g) for q,g in C.road if q['c'] in('trunk','primary','secondary','tertiary','unclassified','residential')]
bare=unary_union([C.res,isl]+[Polygon(h) for p in polys(rd) for h in p.interiors if Polygon(h).area<60]).buffer(1.0) # no lines round central strips and refuges
redz=unary_union([g.buffer(12) for q,g in main if q.get('n') in RED or q['c']=='trunk']+[Polygon()]);yel=unary_union([g.buffer(12) for q,g in main]+[g.buffer(12) for q,g in C.road if q.get('n')=='Oxford Street']+[Polygon()])
for off in(.35,.6):
    for l in lines(rd.buffer(-off).boundary.intersection(yel).difference(cz).difference(bare).difference(trk.buffer(1.2)).intersection(REG.buffer(-.5))):
        for z,t in((redz,4),(yel.difference(redz),0)):
            for k in lines(l.intersection(z)):
                if k.length>3:mk.append((t,k.simplify(.05)))
# centre and lane lines: read off the width that was found
for n_,(q,pt,lf,rg) in enumerate(C.prof):
    if (q['c'] not in('trunk','primary','secondary','tertiary') and q.get('n')!='Oxford Street') or len(pt)<3:continue
    if (n_,1) in LT_:lf=lf-LT_[(n_,1)];rg=rg-LT_[(n_,-1)]
    tn=np.gradient(pt,axis=0);tn/=np.maximum(np.hypot(*tn.T),1e-9)[:,None];nv=np.stack([-tn[:,1],tn[:,0]],1);one='is_one_way' in str(q) or q['c']=='primary';wd=lf+rg;mid=(lf-rg)/2
    nl=int(np.clip(round(np.median(wd)/3.4),1,4));lt_=str(paint.tags(q).get('lanes',''))
    if lt_.isdigit() and 2.3<np.median(wd)/int(lt_)<5.2:nl=int(lt_)
    for j in range(1,nl):
        l=LineString(pt+nv*(-rg+wd*j/nl)[:,None])
        for k in lines(l.intersection(rd.buffer(-1.4)).difference(cz)):
            if k.length>7:mk.append((1,k.simplify(.05)))
ml=[g for q,g in main]
for z in FL:
    c=np.array(z.minimum_rotated_rectangle.exterior.coords)[:4];e=max(((c[1]-c[0]),(c[2]-c[1])),key=lambda v:np.hypot(*v));L=np.hypot(*e);e=e/L;m=np.array(z.centroid.coords[0]);n=np.array([-e[1],e[0]]);hw=z.area/L/2-.1
    print('flush refuge',m.round(1),round(L,1),round(2*hw,1))
    for o in(-hw,hw):mk.append((3,LineString([m+n*o-e*(L/2-1),m+n*o+e*(L/2-1)])))
    for t in(-.44,-.36,.36,.44):P_B.append([*(m+e*L*t),0])
for p in cr:
    n=min(ml,key=lambda g:g.distance(p)) if ml else None
    if n is None or n.distance(p)>1.5:continue
    s=n.project(p);a=np.array(n.interpolate(max(0,s-1)).coords[0]);b_=np.array(n.interpolate(min(n.length,s+1)).coords[0]);d=(b_-a)/max(1e-6,np.hypot(*(b_-a)));q=np.array([-d[1],d[0]])
    for o,t in((-1.6,2),(1.6,2),(-3.6,3),(3.6,3)):
        c0=np.array(p.coords[0])+d*o
        if t==3 and any(a_.distance(Point(c0))<9 for a_ in ASL):continue
        for l in lines(LineString([c0-q*9,c0+q*9]).intersection(rd.buffer(-.3 if t==2 else -.9))):
            if l.distance(Point(c0))<.5:mk.append((t,l))
# cycle tracks: a broken line down two-way tracks, and a painted bicycle every 28 m each way
mk+=ln_mk+st_mk;bike=ln_bk+st_bk
bs_mk,bike=paint.buses(C,REG,rd,cz,[f['at'] for f in C.F.get('bus_stop',[])],ln_mk,bike);mk+=bs_mk
for q,g in C.cyc:
    w=q.get('width') or 2.0
    if q.get('sub')=='cycle_crossing':
        for o in(-w/2,w/2):mk.append((6,g.parallel_offset(abs(o),'left' if o<0 else 'right')))
        continue
    two=w>=2.6
    if two:
        for k in lines(g.intersection(trk)):
            if k.length>4:mk.append((5,k.simplify(.05)))
    for t in np.arange(7,g.length-3,28):
        a,b=np.array(g.interpolate(t).coords[0]),np.array(g.interpolate(t+.5).coords[0]);d=(b-a)/.5;n=np.array([d[1],-d[0]]);an=math.degrees(math.atan2(d[0],d[1]))
        for sg,z in(((-1,0),(1,180)) if two else ((0,0),)):
            c=a+n*w/4*sg
            if trk.contains(Point(c)) and REG.contains(Point(c)):bike.append([round(c[0],2),round(c[1],2),round(an+z,1)])
PP=[]
if SVY:
    mk,bike,F_=SVY.marks(mk,bike,rd,trk,redz,cz);n_=len(mk);mk=paint.uncross(mk,C);print('uncrossed',n_-len(mk));_or=lambda c:c if sum((b[0]-a_[0])*(b[1]+a_[1]) for a_,b in zip(c,c[1:]+c[:1]))<0 else c[::-1]
    PP=[[0,0,rnd2(_or([tuple(p) for p in c]))] for _,c in F_]
    for x,y,h,l_,w_,k in SVY.pt['cover']:
        p=Point(x,y)
        if not REG.contains(p) or solid.buffer(.3).contains(p) or C.area('grass','park','garden').contains(p):continue
        u_=survey.U(h);v_=np.array([u_[1],-u_[0]]);c=np.array((x,y));PP.append([1+(k==1),0 if low.contains(p) else 1,rnd2(_or([tuple(c+u_*a_*l_/2+v_*b_*w_/2) for a_,b_ in((-1,-1),(-1,1),(1,1),(1,-1))]))])
# ---- things in the street
inR=REG.buffer(-.5);P={};fur=lambda k:[f for f in C.F.get(k,[]) if inR.contains(Point(f['at'])) and not solid.contains(Point(f['at']))]
for k in('street_lamp','bollard','traffic_signals','bench','bus_stop','post_box','waste_basket','bicycle_rental','bicycle_parking'):P[k]=[[round(v,2) for v in f['at']]+([round(float(f['direction']))] if str(f.get('direction','')).replace('.','').isdigit() else []) for f in fur(k)]
tree=[];TH=[];trkz=unary_union([LineString(np.array(t)[:,:2]).buffer(2.4) for t in DK['tracks'] if len(t)>1]+[Polygon()]);shapely.prepare(trkz)
# a listed trunk stands where the council put it, but never in the carriageway or inside a wall: one a step out is brought to the kerb or the wall's foot
def settle(p,ls):
    if solid.contains(p) or solid.distance(p)<.35:
        b=shapely.ops.nearest_points(solid.boundary,p)[0];d=b.distance(p);ins=solid.contains(p)
        if ins and d>(3.5 if ls else 1.2):return None
        u=((b.x-p.x),(b.y-p.y)) if ins else ((p.x-b.x),(p.y-b.y));m=math.hypot(*u) or 1;p=Point(b.x+u[0]/m*.6,b.y+u[1]/m*.6)
        if solid.contains(p):return None
    if low.contains(p):
        b=shapely.ops.nearest_points(low.boundary,p)[0];d=b.distance(p)
        if d>(3.5 if ls else 1.5):return None
        m=d or 1;p=Point(b.x+(b.x-p.x)/m*.55,b.y+(b.y-p.y)/m*.55)
        if low.contains(p) or solid.contains(p):return None
    return p
nT=[0,0,0]
for x,y,kd,w,h,src in C.T:
    p=Point(x,y)
    if not inR.contains(p) or lake.contains(p) or river.contains(p):continue
    if not src and (solid.distance(p)<2.2 or low.contains(p)):continue
    p0=p;p=settle(p,src==1)
    if p is None:nT[1]+=1;continue
    if p is not p0:nT[2]+=1
    if any(abs(t[0]-p.x)<1.5 and abs(t[1]-p.y)<1.5 for t in tree):continue
    if OVERH.contains(p) or trkz.contains(p):continue
    tree.append([round(p.x,2),round(p.y,2)]);TH.append(int(round(h*10))+1000*kd+100000*int(round(w*10)));nT[0]+=1
print('trees',nT[0],'left out',nT[1],'moved',nT[2])
P['tree']=tree
fen=[[{'wall':1,'retaining_wall':1,'hedge':2}.get(q['c'],0),[[round(x,2),round(y,2)] for x,y in g.simplify(.1).coords]] for q,g in C.edge if q['c'] in('wall','fence','retaining_wall','hedge') and g.length>1.5 and REG.intersects(g)]
import garden;fen=garden.merge(fen,REG,low,solid)
for x,y,r in FIX().get('cut',[]):
    fen=[[f[0],[[round(u,2),round(v,2)] for u,v in l.coords],*f[2:]] for f in fen for l in lines(LineString(f[1]).difference(Point(x,y).buffer(r)))]
for x,y,r in FIX().get('rail',[]):
    for f in fen:
        if f[0]==1 and math.hypot(sum(p[0] for p in f[1])/len(f[1])-x,sum(p[1] for p in f[1])/len(f[1])-y)<r:f[0]=0
gates=[[round(v,2) for v in f['at']] for f in fur('gate')]
# clipped hedges inside the railings of the garden squares, where the street photographs show them (data/hedges.json: height, line); paths and gates go through
_hg=unary_union([g.buffer(1.5) for q,g in C.foot if not q.get('level')]+[Point(p).buffer(1.7) for p in gates]+[low.buffer(.6),solid.buffer(.9)])
_mh=[(f,LineString(f[1])) for f in fen if f[0]==2];_hg=_hg.union(unary_union([g.buffer(2.6) for _,g in _mh]+[Polygon()]))
for h,c in (json.load(open(PD+'hedges.json')) if os.path.exists(PD+'hedges.json') else []):
    l=LineString(c)
    if not l.intersects(REG):continue
    for f,g in _mh:
        if g.distance(l)<2.6 and len(f)<3:f.append(round(h*10))
    for k in lines(l.intersection(REG).difference(_hg)):
        if k.length>1.5:fen.append([2,[[round(x,2),round(y,2)] for x,y in k.segmentize(6).coords],round(h*10)])
walk=REG.difference(river.buffer(.6)).difference(lake.buffer(.4)).difference(solid.buffer(.3)).difference(shut).difference(unary_union([g.buffer(.25) for g in C.wall]+[Polygon()]).difference(unary_union([Point(p).buffer(1.6) for p in gates]+[Polygon()])))
wk=[p for p in polys(walk.buffer(-.15)) if p.area>400];print('walkable',[round(p.area) for p in wk][:8])
wk=max(wk,key=lambda p:p.area).simplify(.1)
# ---- lamps, shelters, signals: set out from the kerb that was found
kb=low.boundary if not low.is_empty else LineString([(1e7,1e7),(1e7+1,1e7)])
def kerb(x,y,R=12):
    q=Point(x,y)
    if kb.distance(q)>R:return None
    n=shapely.ops.nearest_points(kb,q)[0];d=np.array([x-n.x,y-n.y]);l=np.hypot(*d);d=d/l if l>.05 else np.array([1.,0.])
    if low.contains(Point(n.x+d[0]*.3,n.y+d[1]*.3)):d=-d
    return n.x,n.y,d[0],d[1]
hd=lambda a,b:round(math.degrees(math.atan2(a,b)),1)
O={k:[] for k in('lamp','bollard','bench','signal','post','bin','phone','shelter','bus','cab','car','person','pigeon','planter')}
O['lamp']=[[x,y,0,1] for x,y,*_ in P['street_lamp']]
pave=REG.difference(low).difference(solid).difference(river).difference(lake).buffer(-.25)
for l in lines(rd.buffer(.6).boundary.intersection(yel)):
    for t in np.arange(6,l.length,9.):
        q=l.interpolate(t)
        if not pave.contains(q) or any(math.dist(o[:2],(q.x,q.y))<25 for o in O['lamp']):continue
        k=kerb(q.x,q.y)
        if k:O['lamp'].append([round(q.x,2),round(q.y,2),hd(-k[2],-k[3]),0])
O['bollard']=[[x,y,0,1] for x,y,*_ in P['bollard']+P_B]
for x,y,*_ in P['traffic_signals']:
    k=kerb(x,y,11)
    if k:
        z=[round(k[0]+k[2]*.55,2),round(k[1]+k[3]*.55,2),hd(-k[3],k[2]),1]
        if not any(math.dist(o[:2],z[:2])<2 for o in O['signal']):O['signal'].append(z)
for x,y,*d in P['bench']:k=kerb(x,y,40);O['bench'].append([x,y,d[0] if d else hd(-k[2],-k[3]) if k else 0,1])
for x,y,*_ in P['post_box']:O['post'].append([x,y,0,1])
for x,y,*_ in P['waste_basket']:O['bin'].append([x,y,0,1])
for x,y,*_ in P['bus_stop']:
    k=kerb(x,y,9)
    if k and pave.contains(Point(k[0]+k[2]*2.2,k[1]+k[3]*2.2)):O['shelter'].append([round(k[0]+k[2]*1.5,2),round(k[1]+k[3]*1.5,2),hd(-k[2],-k[3]),1])
for x,y in CFG.get('phones',[]):k=kerb(x,y,14);O['phone'].append([round(k[0]+k[2]*1.4,2),round(k[1]+k[3]*1.4,2),hd(k[2],k[3]),1])
DOCKS=SVY.things(O,P,kerb,pave,low,isl,solid,np.random.default_rng(5)) if SVY else []
# ---- traffic: line direction is the direction of travel on a one-way road; two-way roads keep left of the middle
rg_=np.random.default_rng(CFG.get('seed',7));ONE=set(CFG.get('oneway',[]));inn=rd.buffer(-.95)
def fits(x,y,a,L_,W_=1.0):
    c,s=math.cos(a),math.sin(a);return all(inn.contains(Point(x+s*u*L_+c*v*W_*0,y+c*u*L_-s*v*W_*0)) for u in(-.5,0,.5) for v in(0,))
VEH=[]
for q,pt,lf,rg in C.prof:
    if q['c'] in('service',) or len(pt)<5:continue
    if any(z in str(q.get('n')) for z in CFG.get('quiet',[])):continue
    d=np.hypot(*np.diff(pt,axis=0).T);S_=np.r_[0,np.cumsum(d)];big=q['c'] in('primary','secondary','tertiary') or q.get('n')=='Oxford Street';t=rg_.uniform(4,20);one=q.get('n') in ONE or paint.oneway(q)
    while t<S_[-1]-6:
        i=min(len(pt)-2,int(np.searchsorted(S_,t)));u=(pt[i+1]-pt[i])/max(d[i],1e-9);a=math.atan2(u[0],u[1]);nl=np.array([-u[1],u[0]])
        wd=lf[i]+rg[i];sides=[(1,0)] if one else [(1,0),(-1,180)]
        for sg,fl in sides:
            if rg_.random()>(.78 if big else .35):continue
            o=(rg_.choice([lf[i]-1.75,max(-rg[i]+1.75,lf[i]-5.1)]) if wd>6.4 else (lf[i]-rg[i])/2) if one else (sg*(min(lf[i],rg[i])/2 if min(lf[i],rg[i])>2.4 else 99))
            if abs(o)>20:continue
            x,y=pt[i]+nl*o;k=rg_.choice(['bus','cab','bus','cab','bus']) if q.get('n')=='Oxford Street' else rg_.choice(['bus','cab','car','car','cab']) if big else rg_.choice(['cab','car','car']);L_=11.2 if k=='bus' else 4.8;h=a+(math.pi if fl else 0)
            if not fits(x,y,h,L_) or cz.buffer(-1.5).contains(Point(x,y)):continue
            if any(math.dist(v[1:3],(x,y))<(v[4]+L_)/2+1.6 for v in VEH):continue
            VEH.append([k,x,y,math.degrees(h),L_])
        t+=rg_.uniform(9,30)
for k,x,y,h,_ in VEH:O[k].append([round(x,2),round(y,2),round(h,1),1])
# cars parked along the kerbs of the quieter streets, where the map does not say otherwise
if CFG.get('tile'):
    PK=0;BAY=[];jn=[Point(p[1][k]) for p in C.prof for k in(0,-1) if len(p[1])]
    for q,pt,lf,rg in C.prof:
        tg=paint.tags(q)
        if len(pt)<6 or q.get('n')=='Oxford Street' or q['c'] not in('residential','unclassified','living_street') and tg.get('parking:both')!='lane':continue
        d=np.hypot(*np.diff(pt,axis=0).T);S_=np.r_[0,np.cumsum(d)];ends=[Point(pt[0]),Point(pt[-1])]
        for sg,sd in((1,'left'),(-1,'right')):
            v=tg.get('parking:'+sd,tg.get('parking:both',''))
            if v in('no','separate','half_on_kerb'):continue
            t=9+rg_.uniform(0,3);run=0
            while t<S_[-1]-9:
                i=min(len(pt)-2,int(np.searchsorted(S_,t)));u=(pt[i+1]-pt[i])/max(d[i],1e-9);w=(lf if sg>0 else rg)[i];wd=lf[i]+rg[i]
                if run<=0:
                    if rg_.random()<.46:t+=rg_.uniform(9,24);run=int(rg_.integers(2,7));continue
                    run=int(rg_.integers(2,7))
                run-=1
                if wd<(5.6 if v=='lane' else 7.0) or (wd<8.4 and sg<0 and v!='lane'):t+=5.6;continue
                x,y=pt[i]+np.array([-u[1],u[0]])*sg*(w-1.12);h=math.degrees(math.atan2(u[0],u[1]))+(180 if sg<0 else 0)
                if rd.buffer(-.8).contains(Point(x,y)) and not cz.contains(Point(x,y)) and all(math.dist(v_[1:3],(x,y))>(v_[4]+4.8)/2+.5 or abs((v_[1]-x)*-u[1]+(v_[2]-y)*u[0])>2.1 for v_ in VEH):
                    BAY.append(LineString([np.array([x,y])-u*3,np.array([x,y])+u*3]));VEH.append(['car',x,y,h,4.8]);O['car'].append([round(x,2),round(y,2),round(h,1),1]);PK+=1
                t+=rg_.uniform(5.3,6.1)
    # parking bays: no yellow lines beside them, a broken white line round them
    if BAY:
        bz=unary_union([l.buffer(1.05,cap_style=2) for l in BAY]).buffer(.3,join_style=2).buffer(-.3,join_style=2);wide=bz.buffer(1.0);mk=[(t,k) for t,l in mk for k in ([l] if t!=0 else lines(l.difference(wide))) if t!=0 or k.length>1.5]
        for l in lines(bz.buffer(.02).boundary.intersection(rd.buffer(-.5))):
            if l.length>1:mk.append((6 if 0 else 14,l.simplify(.05)))
    print('parked',PK,'cycle marks',len(ln_mk),'bicycles',len(bike),'advanced stops',len(ASL))
if DOCKS:
    for k_,r_ in(('car',4.2),('cab',4.2),('bus',6)):O[k_]=[v for v in O[k_] if not any(math.dist(v[:2],d)<r_ for d in DOCKS)]
# nothing on wheels stands on a central strip
if C.res.area>1:
    for k_,l_,w_ in(('bus',10.5,2.5),('cab',4.6,1.8),('car',4.6,1.8)):
        O[k_]=[v for v in O[k_] if affinity.translate(affinity.rotate(box(-w_/2,-l_/2,w_/2,l_/2),-v[2],origin=(0,0)),v[0],v[1]).intersection(C.res).area<.25]
# ---- people on the pavements, thicker where visitors gather
stand=opn.intersection(REG).difference(C.res.buffer(.3)).difference(low.buffer(.5)).difference(solid.buffer(.7)).difference(lake.buffer(1)).difference(green.difference(paths)).difference(unary_union([g.buffer(.6) for g in C.wall]+[Polygon()]));shapely.prepare(stand)
crowd=[(1,None)]+[(c['n'],Polygon(c['p'])) for c in CFG.get('crowd',[])];npe=CFG.get('people',300)
def person(x,y,h):
    if not stand.contains(Point(x,y)) or any(abs(o[0]-x)<.62 and abs(o[1]-y)<.62 for o in O['person']) or any(math.dist(t[:2],(x,y))<.8 for t in tree) or any(math.dist(t[:2],(x,y))<.7 for t in O['lamp']+O['bollard']+O['signal']+O.get('hoop',[])+O.get('bike',[])+O.get('signP',[])+O.get('dock',[])+O.get('hire',[])):return 0
    O['person'].append([round(x,2),round(y,2),round(h,1),round(.93+rg_.random()*.12,3),int(rg_.integers(0,8))]);return 1
n=0
pkl=[g for q,g in C.foot if g.length>8 and g.intersects(green)] if CFG.get('tile') else [];npk=len(pkl)
mainln=pkl+[g for q,g in main if q['c'] in('primary','secondary','tertiary','unclassified') or q.get('n') in('King Charles Street','Horse Guards Road')]
wt_=np.array([min(g.length,200)*(.5 if k<npk else 1) for k,g in enumerate(mainln)]);wt_=wt_/max(wt_.sum(),1e-9)
for _ in range(60000 if mainln else 0):
    if n>=npe:break
    gi_=int(rg_.integers(len(mainln))) if not CFG.get('tile') else int(rg_.choice(len(mainln),p=wt_));g=mainln[gi_];t=rg_.random()*g.length;a=np.array(g.interpolate(t).coords[0]);b=np.array(g.interpolate(min(g.length,t+1)).coords[0])-a
    if np.hypot(*b)<.5:continue
    b/=np.hypot(*b);z=rg_.choice([-1,1])*(rg_.uniform(5,17) if gi_>=npk else rg_.uniform(.2,1.4));x,y=a+np.array([-b[1],b[0]])*z;h=hd(*b)+(180 if rg_.random()<.5 else 0)+rg_.uniform(-14,14)
    if person(x,y,h):
        n+=1
        if rg_.random()<.42:r_=math.radians(h);n+=person(x+math.cos(r_)*.74,y-math.sin(r_)*.74,h+rg_.uniform(-5,5))
# the shopping and theatre streets carry many more: people per metre of street, both pavements together
BUSY={'Oxford Street':.95,'Regent Street':.6,'Piccadilly':.4,'Coventry Street':1.1,'Carnaby Street':.9,'Old Compton Street':.6,'New Bond Street':.3,'Old Bond Street':.3,'Charing Cross Road':.45,'Shaftesbury Avenue':.45,'Wardour Street':.3,'Victoria Street':.35,'Edgware Road':.3,'Baker Street':.25,'Marylebone High Street':.3,'Queensway':.4,'Praed Street':.25,'Haymarket':.3,'Gerrard Street':1.0,'Lisle Street':.5,'Dean Street':.3,'Frith Street':.3,'Greek Street':.3,'Berwick Street':.4,'Brewer Street':.35,'South Molton Street':.6,'Argyll Street':1.0,'James Street':.5,'St Christopher\'s Place':.6,'Long Acre':.6,'Cranbourn Street':1.0,'Irving Street':.8,'Swiss Court':1.2,'Leicester Square':1.4,'Westbourne Grove':.25,'Wilton Road':.25,'Warwick Way':.25,'Tachbrook Street':.2,'Church Street':.3,'Jermyn Street':.2,'Burlington Arcade':.5,'Poland Street':.25,'Great Marlborough Street':.35,'Tottenham Court Road':.4,'Brompton Road':.4,'Knightsbridge':.3,'Strand':.5,'Parliament Street':.3}
rb_=np.random.default_rng(77);nb=0
nrd={q.get('n') for q,g in C.road}
for q,g in list(C.road)+[(q,g) for q,g in C.foot if q.get('n') not in nrd]:
    k=BUSY.get(q.get('n'))
    if not k or g.length<4:continue
    for _ in range(rb_.poisson(k*g.length*.5)):
        for _ in range(12):
            t=rb_.random()*g.length;a=np.array(g.interpolate(t).coords[0]);b=np.array(g.interpolate(min(g.length,t+1)).coords[0])-a
            if np.hypot(*b)<.5:continue
            b/=np.hypot(*b);x,y=a+np.array([-b[1],b[0]])*rb_.choice([-1,1])*rb_.uniform(0,13);h=hd(*b)+(180 if rb_.random()<.5 else 0)+rb_.uniform(-12,12)
            if person(x,y,h):
                nb+=1
                if rb_.random()<.4:r_=math.radians(h);nb+=person(x+math.cos(r_)*.74,y-math.sin(r_)*.74,h+rb_.uniform(-5,5))
                break
print('busy street people',nb)
for k,z in crowd[1:]:
    a,b,c,d=z.bounds;m=0
    for _ in range(k*30):
        if m>=k:break
        x,y=rg_.uniform(a,c),rg_.uniform(b,d)
        if z.contains(Point(x,y)):m+=person(x,y,rg_.uniform(0,360))
print({k:len(v) for k,v in O.items()})
# traffic, lamps and people carried by the decks
UP=[]
def put(k,P,n,o,t,x,rest):
    q=[round(float(P[0]+n[0]*o),2),round(float(P[1]+n[1]*o),2),*rest];UP.append(q[:2]);O[k].append(q)
for d,P_,N_,T_,s,rise in DKS:
    if d['k']!='road':continue
    st_=np.r_[0,np.cumsum(np.hypot(*np.diff(P_,axis=0).T))];nl=d['nl'];one=d['one'];big=d['n'] in('Westway','Marylebone Flyover')
    at_=lambda t:(lambda i,u:(P_[i]+(P_[i+1]-P_[i])*u,N_[i],T_[i],d['l'][i],d['r'][i],s[i],max(d['pl'][i],0),max(d['pr'][i],0),rise[i]))(*(lambda i:(i,(t-st_[i])/max(st_[i+1]-st_[i],1e-9)))(min(len(P_)-2,max(0,int(np.searchsorted(st_,t))-1))))
    for ln in range(nl):
        t=rg_.uniform(5,25)
        while t<st_[-1]-7:
            p,n_,u,l,r,in_,pl,pr,ri=at_(t);o=l-(l+r)*(ln+.5)/nl;back=(not one) and o<0;k=rg_.choice(['bus','cab','car','car','car']) if not big else rg_.choice(['car','car','car','cab'])
            if in_ and l+r>2.6 and rg_.random()<.75:put(k,p,n_,o,t,0,[round(math.degrees(math.atan2(u[0],u[1]))+(180 if back else 0),1),1])
            t+=rg_.uniform(16,42)
    for sg,K in((1,6),(-1,7)):
        t=rg_.uniform(2,6)
        while t<st_[-1]-1:
            v=at_(t);w=v[K]
            if v[5] and w>1.2 and rg_.random()<.5:h_=math.degrees(math.atan2(v[2][0],v[2][1]))+(180 if rg_.random()<.5 else 0);put('person',v[0],v[1],sg*((v[3] if sg>0 else v[4])+w*rg_.uniform(.35,.8)),t,0,[round(h_+rg_.uniform(-10,10),1),round(.93+rg_.random()*.12,3),int(rg_.integers(0,8))])
            t+=rg_.uniform(3,14)
        t=8
        while t<st_[-1]-4:
            v=at_(t);w=v[K]
            if v[5] and w>.8 and v[8]>.5:put('lamp',v[0],v[1],sg*((v[3] if sg>0 else v[4])+.45),t,0,[hd(*(-sg*v[1])),0])
            t+=28
def rightward(l):
    c=list(l.coords);v=0
    for a,b in zip(c,c[1:]):
        d=np.subtract(b,a);n=np.array([d[1],-d[0]])/max(np.hypot(*d),1e-9);v+=(1 if river.contains(Point((np.array(a)+b)/2+n*.5)) else -1)*np.hypot(*d)
    return c if v>0 else c[::-1]
# the level of each sheet of water comes from its whole outline, so that it is one level in every piece
WTR=[(*w,[g for q,g in C.A if q['k']=='water' and g.contains(Point(w[0]))]) for w in DK['water']];WTR=[w for w in WTR if w[4]]
TRK=[]
for t in DK['tracks']:
    a=np.array(t);m=(a[1:,:2]+a[:-1,:2])/2;ok_=(m[:,0]>=X0)&(m[:,0]<X1)&(m[:,1]>=Y0)&(m[:,1]<Y1)
    if river.contains(Point(a[0,:2])) and X0<=a[0,0]<X1 and Y0<=a[0,1]<Y1 and not REG.contains(Point(a[-1,:2])):ok_[:]=True
    if ok_.any():ok_&=~shapely.contains_xy(solid.buffer(-1),m[:,0],m[:,1])
    k=0
    while k<len(m):
        if ok_[k]:
            e=k
            while e+1<len(m) and ok_[e+1]:e+=1
            TRK.append([int(round(v*100)) for v in a[k:e+2].ravel()]);k=e
        k+=1
def r2(g):return [rnd2(r.coords) for r in [g.exterior,*g.interiors]]
# places where the survey mixes the deck of a bridge with the water below it: a stated level, eased in over one cell
for g in CFG.get('grade',[]):
    for a,y in enumerate(ys):
        for b,x in enumerate(xs):
            if g['x'][0]<=x<=g['x'][1] and g['y'][0]<=y<=g['y'][1]:
                t=(x-g['x'][0])/(g['x'][1]-g['x'][0]);H[a,b]=max(H[a,b],g['h'][0]+(g['h'][1]-g['h'][0])*t)
out=dict(tn=survey.tint(CFG['box']) if SVY else None,pp=PP,ramp=RAMP,name=NAME,label=CFG['label'],box=CFG['box'],b=[],boats=boats,inst=O,quay=[rnd2(rightward(l)) for l in lines(river.simplify(.4).boundary.intersection(REG.buffer(-.5))) if l.length>3],pl=PL,holes=[z[:6] for z in HOLE_],tube=TUBE,g=dict(v=[int(v) for k in gv for v in(k[0]*2,k[1]*2,k[2])],i=gi),road=[r2(p) for p in polys(low.intersection(REG))],
 mk=[[t,rnd2(g.coords)] for t,l in mk for g in(l.geoms if hasattr(l,'geoms') else[l]) if len(g.coords)>1],bike=bike,pt=P,th=TH,fence=fen,gates=gates,fo=[],basin=[[1e6,1e6],[1e6+1,1e6],[1e6,1e6+1]],steps=[[1e6,1e6],[1e6+1,1e6],[1e6,1e6+1]],
 stairs=[[rnd2(g.coords),q.get('width') or 2.4] for q,g in C.steps if REG.contains(g) and not solid.contains(g.centroid)],walk=r2(wk),
 lake=[r2(p) for p in polys(lake.intersection(REG))],lz=[int(round(100*(lambda c:c[0][1] if c else 1e4)(sorted((Point(w[0]).distance(p) if w[3]<3e5 else 0,w[1]) for w in WTR if any(a_.intersects(p) for a_ in w[4]))))) for p in polys(lake.intersection(REG))],
 deck=[dict(k=d['k'],n=d['n'],c=d['c'],nl=d['nl'],one=d['one'],s=s.tolist(),il=d['il'],ir=d['ir'],p=[int(round(v)) for k in range(len(P_)) for v in(P_[k][0]*100,P_[k][1]*100,d['h'][k]*100+2,d['l'][k]*100,d['r'][k]*100,d['pl'][k]*100,d['pr'][k]*100)]) for d,P_,N_,T_,s,rise in DKS if s.any()],up=UP,track=TRK,hc=dict(x0=float(xs[0]),y0=float(ys[0]),d=4,nx=H.shape[1],ny=H.shape[0],v=[int(round(v*100)) for v in H.ravel()]))
names=sorted({(q.get('n'),q['c']) for q,g in main if q.get('n')})
# the shopping streets: every front there has shop windows, whether or not the map names the shop
RET_=set('''Oxford Street|Regent Street|Piccadilly|New Bond Street|Old Bond Street|Jermyn Street|South Molton Street|Marylebone High Street|Queensway|Edgware Road|Carnaby Street|Shaftesbury Avenue|Charing Cross Road|Old Compton Street|Coventry Street|Haymarket|Leicester Square|Knightsbridge|Brompton Road|Sloane Street|Victoria Street|Strand|Praed Street|St John's Wood High Street|Westbourne Grove|Mount Street|Wardour Street|Tottenham Court Road|Long Acre|Neal Street|James Street|Baker Street|Wigmore Street|Chiltern Street|Motcomb Street|Berwick Street|Brewer Street|Rupert Street|Gerrard Street|Lisle Street|Cranbourn Street|Clifton Road|Warwick Way|Wilton Road|Strutton Ground|Conduit Street|Savile Row|Burlington Gardens|Henrietta Street|King Street|Bedford Street|St Martin's Lane|Villiers Street|Irving Street|Church Street|Dean Street|Frith Street|Greek Street|Poland Street|Beak Street|Kingly Street|Great Marlborough Street|Argyll Street|Duke Street|Davies Street|Floral Street|Garrick Street|New Row|Monmouth Street|Earlham Street|Connaught Street|Elizabeth Street|Porchester Road|Glasshouse Street|Air Street|Sackville Street|Swallow Street|Heddon Street|Foubert's Place|Ganton Street|Marshall Street|Newport Court|Little Newport Street|Panton Street|St Christopher's Place|Thayer Street|Paddington Street|Blandford Street|Great Castle Street|Market Place|Eastcastle Street|Great Titchfield Street'''.split('|'))
_rs=[(g,q['n']) for q,g in C.road+C.ped if q.get('n')];_rt=STRtree([g for g,_ in _rs]) if _rs else None
def retail(b):
    o=[];R=b['r'];n=len(R)
    for k in range(n):
        if b['e'][k]!=2:continue
        a,c=R[k],R[(k+1)%n];l=math.dist(a,c)
        if l<.4:continue
        m=Point((a[0]+c[0])/2+(c[1]-a[1])/l*5,(a[1]+c[1])/2-(c[0]-a[0])/l*5)
        d=sorted((_rs[i][0].distance(m),_rs[i][1]) for i in _rt.query(m.buffer(15)))
        if d and d[0][0]<15 and d[0][1] in RET_:o.append(k)
    return o
def fsh(i,fs):
    # a measured front goes where its wall went
    return [dict(f,w=[round(c*10) for k in(0,2) for c in mvpt(i,f['w'][k]/10,f['w'][k+1]/10)]) for f in fs] if OUTL().get(str(i)) else fs
for b in B:
    o=dict(i=b['i'],o=b['own'],p=rnd2(b['r']),s=b['s'],f=b['F'],h=b['H'],e=b['e'],nh=[round(float(x),1) for x in b['nh']])
    if b['roof']:o['rf']=b['roof']
    if b['n']:o['n']=b['n']
    if b.get('upb'):o['up']=b['upb']
    if str(b['i']) in FR_ and not b['hero']:o['fs']=fsh(b['i'],FR_[str(b['i'])]['fs'])
    if b['hero']:o['hero']=b['hero']
    if b['kc']:o['kc']=b['kc']
    if b.get('sg'):o['sg']=b['sg']
    if b['cl'] in('church','chapel','cathedral','mosque','synagogue','train_station','school','garages','garage'):o['cl']=b['cl']
    if 1:
        o['fm']=2;rs=retail(b) if _rt and b['i'] not in GOV_ and b['own'] not in GOV_ else []
        if rs:o['rs']=rs
    out['b'].append(o)
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)));from open_party import open_party;print('half-hidden walls opened',*open_party(out['b']))
json.dump(out,open(f'data/area_{NAME}.json','w'),separators=(',',':'))
print('out',os.path.getsize(f'data/area_{NAME}.json')//1024,'KB gz',len(gzip.compress(open(f'data/area_{NAME}.json','rb').read()))//1024,'front m',round(sum(math.dist(a,q) for b in B for a,q,e in zip(b['r'],b['r'][1:]+b['r'][:1],b['e']) if e==2)),{k:len(v) for k,v in P.items()},'mk',len(mk),'bike',len(bike),'fence',len(fen),'boats',boats)
print(names)
