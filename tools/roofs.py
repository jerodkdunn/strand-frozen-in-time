"""roofs.py <piece> [spread] : courtyards, light wells, low rear parts and set-back top floors of one piece's ordinary buildings, from the 1 m laser survey (tools/laser.py).
Runs on data/area_<piece>.json straight after area.py; needs data/kinds-<piece>.json (node tools/kinds_area.mjs <piece>) to leave alone what a landmark draws or alters.
The first district has its own copy of this: roofs_core.py."""
import json,sys,os,math,time,glob,zlib,numpy as np,shapely
from shapely.geometry import Polygon,Point,box,LineString
from shapely.affinity import rotate,translate
from shapely.ops import unary_union
from scipy.ndimage import label,binary_opening,binary_closing
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)));import laser
T0=time.time();NAME=sys.argv[1];F=f'data/area_{NAME}.json';C=json.load(open(F));KD=json.load(open(f'data/kinds-{NAME}.json'))
NB=os.environ.get('NB','/home/user/strand/data')
def poly(r):return Polygon(np.array(r).reshape(-1,2)/100).buffer(0)
AN=[a['name'] for a in json.load(open('dist/areas.json'))];BX=C['box'];X0,Y0,X1,Y1=min([BX[0]]+[min(b['p'][::2])/100 for b in C['b']])-30,min([BX[1]]+[min(b['p'][1::2])/100 for b in C['b']])-30,max([BX[2]]+[max(b['p'][::2])/100 for b in C['b']])+30,max([BX[3]]+[max(b['p'][1::2])/100 for b in C['b']])+30
# neighbours across the edge of the piece, for lining up and for party walls
OB=[]
for f in glob.glob(NB+'/area_*.json')+[NB+'/../dist/core.json']:
    if f.endswith(f'area_{NAME}.json'):continue
    try:d=json.load(open(f))
    except Exception:continue
    q=d.get('box') or [-560,-400,500,340]
    if q[0]-60>X1 or q[2]+60<X0 or q[1]-60>Y1 or q[3]+60<Y0:continue
    OB+=[b for b in d['b'] if X0<b['p'][0]/100<X1 and Y0<b['p'][1]/100<Y1]
x0,y0=math.floor(X0),math.floor(Y0);X,Y=np.meshgrid(np.arange(x0,math.ceil(X1)+1.),np.arange(y0,math.ceil(Y1)+1.));ny,nx=X.shape
HH=lambda x,y:np.nan_to_num(laser.surface(x,y)-laser.ground(x,y),nan=-99)
H=HH(X,Y)
PK={'mansard':3.2,'gable':3.2};polys=lambda g:[] if g.is_empty else [g] if g.geom_type=='Polygon' else [q for q in g.geoms if q.geom_type=='Polygon']
def plain(b):k=KD.get(str(b['i']));return k is not None and not k and not b.get('hero')
P={b['i']:poly(b['p']) for b in C['b']};L=list(P.values())+[poly(b['p']) for b in OB];T=shapely.STRtree(L)
SP=float(sys.argv[2]) if len(sys.argv)>2 else 1.5
def shift(g,U):
    a_,b_,c_,d_=g.bounds;s=(slice(max(0,int(b_-14-y0)),min(ny,int(d_+14-y0)+2)),slice(max(0,int(a_-14-x0)),min(nx,int(c_+14-x0)+2)));h=H[s]
    if (h<-50).mean()>.05:return 0,0,0
    Hx=h>4.5;x,y=X[s],Y[s];best=(-9,0,0)
    for a in np.arange(-SP,SP+.1,.75):
        for b in np.arange(-SP,SP+.1,.75):
            m=shapely.contains_xy(U,x-a,y-b);v=(Hx==m).mean()-.0008*np.hypot(a,b)
            if v>best[0]:best=(v,a,b)
    return best
HI={b['i']:b['h'] for b in C['b']}
pts=lambda b:np.array(b['p']).reshape(-1,2)/100
kind=lambda b:b.get('rf')
def frame(b):
    a=pts(b);d=np.roll(a,-1,0)-a;l=np.hypot(*d.T);e=np.array(b['e']);s=np.zeros(18)
    w=np.where(e==2,1.5,1)*l;an=np.degrees(np.arctan2(d[:,1],d[:,0]))%90
    k=max(range(len(an)),key=lambda k:sum(w[j] for j in range(len(an)) if min(abs(an[j]-an[k]),90-abs(an[j]-an[k]))<4));return float(an[k])
def rect(m,u0,v0):
    """blocky mask in the building's own axes -> tidy right-angled outlines"""
    m=binary_closing(np.pad(m,3),np.ones((3,3)));m=binary_opening(m,np.ones((3,3)));lb,n=label(m);o=[]
    for k in range(1,n+1):
        r=lb==k;j,i=np.where(r);g=unary_union([box(a,c,a+1,c+1) for c,a in zip(j,i)]);bb=box(i.min(),j.min(),i.max()+1,j.max()+1)
        if g.area>(.74 if g.area>220 else .62)*bb.area:g=bb
        else:
            k=2.3 if g.area>90 else 1.3;q=g.buffer(k,join_style=2,cap_style=3).buffer(-2*k,join_style=2).buffer(k,join_style=2)
            g=max(polys(q),key=lambda z:z.area) if polys(q) else g
            g=Polygon(g.exterior,[h for h in g.interiors if Polygon(h).area>14])
        o.append(translate(g,u0-3,v0-3))
    return o
def sample(g,an,sh):
    c=g.centroid;q=rotate(g,-an,origin=(0,0));a,b,c_,d=q.bounds;u=np.arange(math.floor(a)-1,math.ceil(c_)+1)+.5;v=np.arange(math.floor(b)-1,math.ceil(d)+1)+.5;U,V=np.meshgrid(u,v)
    r=math.radians(an);x=U*math.cos(r)-V*math.sin(r)+sh[0];y=U*math.sin(r)+V*math.cos(r)+sh[1];A=HH(x,y);return q,U,V,A,u[0]-.5,v[0]-.5
new=[];st=dict(b=0,wells=0,low=0,up=0,void=0);nid=[1000000+AN.index(NAME)*2000];LOG={};SH=[];FT=[]
for b in C['b']:
    if not plain(b):continue
    g=P[b['i']]
    if g.area<70 or not g.is_valid or g.geom_type!='Polygon':continue
    near=shapely.union_all([L[k] for k in T.query(g.buffer(20))]);shapely.prepare(near);f,a,c=shift(g,near)
    SH.append((a,c));FT.append(f)
    if f<.7:continue
    an=frame(b);q,U,V,A,u0,v0=sample(g,an,(a,c));ins=q.buffer(-1.4);m=shapely.contains_xy(ins,U,V)
    if m.sum()<20:continue
    p=pts(b);E=[(p[k],p[(k+1)%len(p)],b['e'][k]) for k in range(len(p))]
    fr=[LineString([x,y]) for x,y,e in E if e==2];fz=rotate(unary_union(fr).buffer(4.2,cap_style=2),-an,origin=(0,0)) if fr else Polygon();inner=m&~shapely.contains_xy(fz,U,V) if fr else m
    roof=float(np.percentile(A[m],60));h0=b['h'];wet=[]
    # the survey's light goes through glass: a tall building that reads as bare ground inside is a glass one, not a hollow one
    if h0>28 and not b.get('q') and ((A[m]<1.5).mean()>.3 or roof<.55*h0):st['glass']=st.get('glass',0)+1;continue
    # ---- what stands well below the roof
    for k in b.get('q') or []:
        z=rotate(poly(k).buffer(-.3),-an,origin=(0,0));w=shapely.contains_xy(poly(k) and rotate(poly(k),-an,origin=(0,0)).buffer(1.5),U,V);fl=float(np.percentile(A[w],12)) if w.sum()>3 else 0;wet.append([rotate(poly(k),-an,origin=(0,0)),max(0,fl),1])
    lo=inner&(A<roof-5)&(A<.72*roof)
    for z in rect(lo,u0,v0):
        z=z.intersection(q)
        for z in polys(z):
            if z.area<9 or any(z.intersection(w[0].buffer(4)).area>.25*z.area for w in wet if w[2]):continue
            w=shapely.contains_xy(z.buffer(-.4),U,V)
            if w.sum()<5:continue
            fl=float(np.percentile(A[w],25 if z.area>150 else 15))
            if roof-fl<5:continue
            gap=q.exterior.distance(z)
            if gap<2.6: # an open back: carry it out to the boundary, but never through a street wall
                z2=z.buffer(2.7,join_style=2,cap_style=3).intersection(q).difference(fz)
                side=[s for s in polys(z2.difference(z)) if s.area>.5];z=unary_union([z]+[s for s in side if s.distance(q.exterior)<.01 and s.area>1.2]).buffer(.05,join_style=2).buffer(-.05,join_style=2);z=max(polys(z),key=lambda t:t.area) if polys(z) else z
            wet.append([z,max(0,fl),0])
    cut=unary_union([w[0] for w in wet]) if wet else Polygon()
    rest=[r for r in polys(q.difference(cut).buffer(-.35,join_style=2).buffer(.35,join_style=2).simplify(.05)) if r.area>12] if wet else [q]
    if not rest or sum(r.area for r in rest)<.3*q.area:wet=[];cut=Polygon();rest=[q]
    # ---- what stands above the cornice
    base=h0+PK.get(kind(b),0);ups=[];body=q.difference(cut.buffer(.5,join_style=2)) if wet else q;bi=body.buffer(-.9,join_style=2);okm=shapely.contains_xy(bi.buffer(.3),U,V)
    def rise(mask,bs,d):
        for z in rect(mask&(A>bs+2.3),u0,v0):
            w=shapely.contains_xy(z,U,V)&mask&(A>bs+2.3)
            if w.sum()<18:continue
            hh=float(np.percentile(A[w],40))
            z=Polygon(z.exterior,[t for t in z.interiors if Polygon(t).area>40 and not cut.buffer(2).intersects(Polygon(t).buffer(-.5))]);full=Polygon(q.exterior).buffer(-2.4,join_style=2)
            if Polygon(z.exterior).area>.66*full.area and full.geom_type=='Polygon' and not z.interiors:z=full if d==1 else z.intersection(full)
            for y in polys(z.difference(cut.buffer(.45,join_style=2)).intersection(bi if d==1 and z is not full else bi)):
                y=y.buffer(-.8,join_style=2).buffer(.8,join_style=2).simplify(.12)
                for y in polys(y):
                    if y.area<18 or y.buffer(-1.1).is_empty:continue
                    ups.append((hh,y))
            if d<3:rise(w,hh,d+1)
    if g.area>80:rise(okm,base,1)
    if not wet and not ups and not b.get('up'):continue
    st['b']+=1;bk=lambda z:rotate(z,an,origin=(0,0));ring=lambda z:[int(round(v*100)) for xy in shapely.geometry.polygon.orient(Polygon(z.exterior)).exterior.coords[:-1] for v in xy]
    b.pop('up',None);U2=[]
    for hh,y in ups:
        e_=shapely.geometry.polygon.orient(bk(y),1.0);cc=lambda r:[int(round(v*100)) for p_ in r.coords[:-1] for v in p_];c_=y.representative_point();under=[w for w,z in ups if w<hh-1 and z.contains(c_)]
        U2.append([round(hh,1),cc(e_.exterior),{'b':round(max(under),1) if under else 0,'q':[cc(t) for t in e_.interiors if Polygon(t).area>3]}])
    if U2:b['up']=U2;st['up']+=len(U2)
    LOG[b['i']]=dict(h=h0,roof=round(roof,1),wells=[(round(w[0].area),round(w[1],1),w[2]) for w in wet],up=[(u[0],len(u[1])//2) for u in U2])
    b.pop('q',None)
    if not wet:continue
    st['wells']+=len(wet);OE=[(LineString([x,y]),e,b['nh'][k] if k<len(b.get('nh',[])) else 0,k) for k,(x,y,e) in enumerate(E)]
    def finish(r,low):
        """ring with its interiors opened by cuts of no width, and for each edge what it faces"""
        e_=shapely.geometry.polygon.orient(bk(r),1.0);rg=[tuple(p) for p in e_.exterior.coords[:-1]];cs=set()
        for hole in sorted(e_.interiors,key=lambda t:-Polygon(t).area):
            z=[tuple(p) for p in hole.coords[:-1]];_,i,j=min((math.dist(s,t),i,j) for i,s in enumerate(rg) for j,t in enumerate(z));z=z[j:]+z[:j+1];cs|={(rg[i],z[0]),(z[0],rg[i])};rg=rg[:i+1]+z+rg[i:]
        es=[];nh=[];rs=[]
        for s,t in zip(rg,rg[1:]+rg[:1]):
            if (s,t) in cs:es.append(0);nh.append(99);continue
            mid=Point((s[0]+t[0])/2,(s[1]+t[1])/2);o=min(OE,key=lambda o:o[0].distance(mid))
            if o[0].distance(mid)<.12:
                es.append(o[1] if not(low and o[1]==2) else 1);nh.append(o[2])
                if o[3] in (b.get('rs') or []):rs.append(len(es)-1)
            else:es.append(0 if low else 1);nh.append(99 if low else 0)
        k_=[k for k in range(len(rg)) if math.dist(rg[k],rg[(k+1)%len(rg)])>.04];return [int(round(v*100)) for k in k_ for v in rg[k]],[es[k] for k in k_],[nh[k] for k in k_],[k_.index(k) for k in rs if k in k_]
    rest.sort(key=lambda r:-r.area);cf=[]
    for n,r in enumerate(rest):
        pp,es,nh,rs=finish(r,0)
        if n==0:
            b['p'],b['e'],b['nh']=pp,es,nh;b.pop('rs',None);b.pop('gw',None)
            if rs:b['rs']=rs
        else:
            o={k:v for k,v in b.items() if k not in('p','e','nh','rs','gw','up','sg','q','cf')};nid[0]+=1;o.update(i=nid[0],p=pp,e=es,nh=nh);rp=Polygon(np.array(pp).reshape(-1,2)/100).buffer(.3)
            if rs:o['rs']=rs
            sg=[s for s in b.get('sg',[]) if rp.distance(Point(s[1]/10,s[2]/10))<1.5];
            if sg:o['sg']=sg;b['sg']=[s for s in b['sg'] if s not in sg]
            u=[w for w in b.get('up',[]) if rp.contains(Polygon(np.array(w[1]).reshape(-1,2)/100).representative_point())]
            if u:o['up']=u;b['up']=[w for w in b['up'] if w not in u]
            new.append(o)
    for z,fl,_ in wet:
        for z in polys(z.intersection(q)):
            if z.area<4:continue
            if fl<3.2:cf.append([round(max(.06,fl if fl>1 else .06),2),ring(bk(z))]);st['void']+=1
            else:
                pp,es,nh,_r=finish(z,1);nid[0]+=1;o=dict(i=nid[0],p=pp,s='M',rf='flat',f=max(1,round(fl/3.7)),h=round(fl,1),e=es,nh=nh,low=1)
                if b.get('fm'):o['fm']=b['fm']
                new.append(o);st['low']+=1
    if cf:b['cf']=cf
C['b']+=new
# party walls show only above the neighbour
B=C['b'];PP=[poly(b['p']) for b in B]+[poly(b['p']) for b in OB];BB=B+OB;TT=shapely.STRtree(PP);touched=set(LOG)|{b['i'] for b in new}
for b in B:
    if b.get('hero'):continue
    a=pts(b);n=np.roll(a,-1,0)
    for k,e in enumerate(b['e']):
        if e or b['nh'][k]>=99:continue
        d=n[k]-a[k];l=max(math.hypot(*d),1e-9);t=Point((a[k]+n[k])/2+np.array([d[1],-d[0]])/l*.45)
        c=[BB[q] for q in TT.query(t) if BB[q] is not b and PP[q].contains(t)]
        if c and (b['i'] in touched or any(q['i'] in touched for q in c)):b['nh'][k]=round(max(q['h'] for q in c),1)
C['rv']=2
json.dump(C,open(F+'.new','w'),separators=(',',':'),ensure_ascii=False);os.replace(F+'.new',F);json.dump(LOG,open(f'data/roofs-{NAME}.json','w'))
print('roofs',NAME,st,'buildings',len(C['b']),'fit',round(float(np.median(FT)),2) if FT else 0,'offset',np.round(np.mean(SH,0),2) if SH else 0,round(time.time()-T0,1),'s')
