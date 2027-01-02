# Carriageways, cycle tracks and pavements from measured positions: mapped kerb lines, surveyed crossing points at the kerb,
# and pavement centre lines read against the building line. Shared by every area.
import json,math,os,functools,numpy as np,shapely,shapely.affinity
from shapely.geometry import *
from shapely.ops import unary_union
from shapely.strtree import STRtree
P='/tmp/s/wm/pack/'
# a district beyond the borough keeps its own base data in packs/<name>/ ("pack" in its tools/areas file); everything else reads the borough's
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
def _pack():
    for a in __import__('sys').argv[1:]:
        m=__import__('re').match(r'(?:.*/area[_-])?([a-z0-9_]+)(?:\.json)?$',a);f=m and f'{ROOT}/tools/areas/{m[1]}.json'
        if f and os.path.exists(f):return json.load(open(f)).get('pack')
    return os.environ.get('PACK')
PACK=_pack();PD=f'{ROOT}/packs/{PACK}/' if PACK else ROOT+'/data/';OFF=0
if PACK:P=PD;OFF=json.load(open(PD+'meta.json'))['off']
def polys(g):
    if g.is_empty:return []
    if g.geom_type=='Polygon':return [g]
    return [p for q in getattr(g,'geoms',[]) for p in polys(q)]
def lines(g):
    if g.is_empty:return []
    if g.geom_type in('LineString','LinearRing'):return [g]
    return [l for q in getattr(g,'geoms',[]) for l in lines(q)]
xy=lambda p:np.array(p,float).reshape(-1,2)
@functools.lru_cache(None)
def L(n):return json.load(open(P+n+'.json'))
NEW=PD if PACK else '/tmp/s/wm/new/'
@functools.lru_cache(None)
def LN(n):return json.load(open(NEW+n+'.json'))
@functools.lru_cache(None)
def TR():return [[round(t[0]+.9,2),round(t[1]-.3,2),*t[2:]] if t[5]==0 else t for t in json.load(open(PD+('tree_rows.json' if PACK else 'trees.json')))] # laser-only trees were placed that much too far north-west
@functools.lru_cache(None)
def prof():return {r['i']:r for r in LN('roads')}
@functools.lru_cache(None)
def SG():
    # every street and road of the borough, then those just beyond it from the open map
    a=[(dict(q,_i=i),LineString(xy(q['p']))) for i,q in enumerate(L('streets')) if len(q['p'])>3];f=PD+'outroads.json'
    a=a+([(q,LineString(xy(q['p']))) for q in json.load(open(f)) if len(q['p'])>3] if os.path.exists(f) else [])
    for k,(q,g) in enumerate(a):q['_k']=k
    return a
# corrections measured against photographs: outlines the survey has slightly off, trees that do not stand there
@functools.lru_cache(None)
def FIX():
    f=PD+'fix.json';return json.load(open(f)) if os.path.exists(f) else {}
# where the laser survey puts each building (tools/outline.py): every corner of an outline with its move
@functools.lru_cache(None)
def OUTL():
    f=PD+'outline.json';return json.load(open(f)) if os.path.exists(f) else {}
def mv(i,g):
    o=OUTL().get(str(i))
    if not o:return g
    r=[[(q[k]+q[k+2]/100,q[k+1]+q[k+3]/100) for k in range(0,len(q),4)] for q in o];n=Polygon(r[0],[h for h in r[1:] if len(h)>2]).buffer(0);return n if not n.is_empty and n.geom_type=='Polygon' and abs(n.area/max(g.area,1)-1)<.25 else shapely.affinity.translate(g,float(np.mean(o[0][2::4]))/100,float(np.mean(o[0][3::4]))/100)
def mvpt(i,x,y):
    # a point on the old outline of building i -> where it has gone
    o=OUTL().get(str(i))
    if not o:return x,y
    b=(9e9,0,0)
    for q in o:
        m=len(q)//4
        for k in range(m):
            ax,ay,au,av=q[4*k:4*k+4];k=(k+1)%m;cx,cy,cu,cv=q[4*k:4*k+4];l=(cx-ax)**2+(cy-ay)**2 or 1;t=max(0,min(1,((x-ax)*(cx-ax)+(y-ay)*(cy-ay))/l));e=(ax+t*(cx-ax)-x)**2+(ay+t*(cy-ay)-y)**2
            if e<b[0]:b=(e,au+t*(cu-au),av+t*(cv-av))
    return x+b[1]/100,y+b[2]/100
@functools.lru_cache(None)
def BG():return [(i,q,mv(i,Polygon(xy(q['p'][0]),[xy(h) for h in q['p'][1:] if len(h)>5]).buffer(0))) for i,q in enumerate(L('buildings'),OFF)]
W=dict(motorway=7,trunk=5.2,primary=4.6,secondary=4.4,tertiary=3.9,residential=3.0,unclassified=3.1,living_street=2.8,service=1.9)
class City:
    def __init__(s,box_,pad=40):
        s.box=box_;R=box_.buffer(pad);inb=lambda g:g.intersects(R)
        S=SG();s.st=[(q,g) for q,g in S if inb(g) and not('is_tunnel' in q.get('flags',[]) or q.get('level',0)<0)]
        s.road=[(q,g) for q,g in s.st if q['t']=='road' and q.get('c') in W and q.get('sub') not in('driveway','parking_aisle')];s.drive=[(q,g) for q,g in s.st if q.get('sub') in('driveway','parking_aisle')]
        s.cyc=[(q,g) for q,g in s.st if q.get('c')=='cycleway'];s.foot=[(q,g) for q,g in s.st if q.get('c') in('footway','path')];s.steps=[(q,g) for q,g in s.st if q.get('c')=='steps'];s.ped=[(q,g) for q,g in s.st if q.get('c')=='pedestrian'];s.rail=[(q,g) for q,g in s.st if q['t']=='rail' and q.get('c')!='subway']
        # streets closed to motors but still laid as a street (tarmac between kerbs) keep their carriageway
        rn={q.get('n') for q,_ in s.road if q.get('n')}
        cl=[(q,g) for q,g in s.ped if q.get('surface')=='paved' and q.get('n') in rn|{'Oxford Street'} and g.length>12]
        s.ped=[z for z in s.ped if not any(z[0] is c[0] for c in cl)];s.road+=[(dict(q,c='living_street',width=q.get('width') or 8),g) for q,g in cl]
        E=[(q,LineString(xy(q['p']))) for q in L('edges') if len(q['p'])>3];s.edge=[(q,g) for q,g in E if inb(g)]
        s.kerb=[g for q,g in s.edge if q['c']=='kerb'];s.wall=[g for q,g in s.edge if q['c'] in('fence','wall','retaining_wall','hedge')]
        s.B=[b for b in BG() if inb(b[2])]
        s.F={k:[f for f in v if R.contains(Point(f['at']))] for k,v in L('furniture').items()}
        s.A=[(q,Polygon(xy(q['p'][0]),[xy(h) for h in q['p'][1:] if len(h)>5]).buffer(0)) for q in L('areas') if len(q['p'][0])>5];s.A=[a for a in s.A if inb(a[1])]
        s.T=[t for t in TR() if R.contains(Point(t[0],t[1]))]
    def area(s,*c):return unary_union([g for q,g in s.A if q['c'] in c])
def layout(C,step=3.0,verbose=True):
    solid=unary_union([b[2] for b in C.B if not b[1].get('part_of')]);C.solid=solid
    walls=[l for p in polys(solid) for l in [p.exterior]]+C.wall
    def segs(gs):
        o=[]
        for g in gs:
            c=np.array(g.coords)
            for a,b in zip(c,c[1:]):o.append(LineString([a,b]))
        return o
    KS,WS=segs([k for k in C.kerb]),segs(walls);kt,wt=STRtree(KS),STRtree(WS)
    FS=[];[FS.extend(segs([g])) for q,g in C.foot];ft=STRtree(FS)
    CS=[];CW=[]
    for q,g in C.cyc:
        for l in segs([g]):CS.append(l);CW.append(q.get('width') or 2.0)
    ct=STRtree(CS) if CS else None
    RS=[];RI=[]
    for k,(q,g) in enumerate(C.road):
        for l in segs([g]):RS.append(l);RI.append(k)
    rt=STRtree(RS);N=np.array([f['at'] for f in C.F.get('kerb',[])]).reshape(-1,2);nt=STRtree([Point(p) for p in N]) if len(N) else None
    def ray(t,G,p,n,m,par=None,skip=None):
        l=LineString([p+n*.05,p+n*m]);best=None
        for k in t.query(l,predicate='intersects'):
            if skip is not None and skip(k):continue
            if par is not None:
                c=np.array(G[k].coords);d=c[1]-c[0];d=d/max(1e-9,np.hypot(*d))
                if abs(d@n)>par:continue
            q=l.intersection(G[k]);d=min(math.dist(p,z) for z in shapely.get_coordinates(q))
            if best is None or d<best[0]:best=(d,k)
        return best
    stat=dict(kerb=0,node=0,cyc=0,pair=0,walk=0,guess=0);quads=[];C.prof=[];RES=[]
    for k,(q,g) in enumerate(C.road):
        n=max(2,int(math.ceil(g.length/step))+1);S=np.linspace(0,g.length,n);pt=np.array([g.interpolate(t).coords[0] for t in S]);w0=W[q['c']]
        if q.get('width'):w0=q['width']/2
        tn=np.array([np.subtract(g.interpolate(min(g.length,t+1)).coords[0],g.interpolate(max(0,t-1)).coords[0]) for t in S]);tn/=np.maximum(1e-9,np.hypot(*tn.T))[:,None]
        side=[];pr_=prof().get(q.get('_i'));mr=None
        if pr_ and len(pr_['s']):
            z=np.array([[g.project(Point(r[0],r[1])),r[3],r[4],r[9],r[10],r[11]] for r in pr_['s'] if r[3] and r[4]],float);mr=z[np.argsort(z[:,0])] if len(z) else None
        for sg in(1,-1):
            D=np.full(n,np.nan);G2=np.full(n,np.nan);cap=np.full(n,99.);pair=np.zeros(n,bool)
            for i in range(n):
                p,nn=pt[i],np.array([-tn[i][1],tn[i][0]])*sg;c=[]
                a=ray(kt,KS,p,nn,14,.6)
                if a and a[0]>1.4:c.append(a[0]);stat['kerb']+=1
                if nt is not None:
                    for j in nt.query(Point(p).buffer(13)):
                        v=N[j]-p;al,lt=v@tn[i],v@nn
                        if abs(al)<2.2 and 1.6<lt<12:c.append(lt);stat['node']+=1
                r=ray(rt,RS,p,nn,17,.45,lambda z:RI[z]==k)
                if r:cap[i]=r[0]/2+.03;pair[i]=C.road[RI[r[1]]][0].get('n')==q.get('n') and r[0]>5
                if ct is not None:
                    y=ray(ct,CS,p,nn,14,.45)
                    if y and y[0]-CW[y[1]]/2>1.6:cap[i]=min(cap[i],y[0]-CW[y[1]]/2-.45);stat['cyc']+=1
                w=ray(wt,WS,p,nn,30)
                if w:cap[i]=min(cap[i],max(1.3,w[0]-1.1))
                if c:D[i]=min(c)
                else:
                    f=ray(ft,FS,p,nn,16,.45)
                    if f and w and .5<w[0]-f[0]<7.5 and 2*f[0]-w[0]>1.4:G2[i]=np.clip(2*f[0]-w[0],w0-1.3,w0+3);stat['walk']+=1
                    elif f:G2[i]=np.clip(f[0]-1.5,w0-1.1,w0+2.2);stat['walk']+=1
                    else:stat['guess']+=1
                if r and D[i]!=D[i]:stat['pair']+=1
            # measured values spread 24 m along the road; beyond that, the pavement reading or the class width
            m=~np.isnan(D);base=np.where(np.isnan(G2),w0,G2)
            if mr is not None:
                kd=mr[:,1 if sg>0 else 2];tr_=mr[:,3 if sg>0 else 4];w_=np.array([.45,.8,1.,1.])[tr_.astype(int)]*np.where(mr[:,5].astype(int)&1,.5,1);q_=np.exp(-((S[:,None]-mr[None,:,0])/11.)**2)*w_+1e-9
                est=(q_*kd).sum(1)/q_.sum(1);cf=np.clip((q_*w_).sum(1)/q_.sum(1),0,1)*np.clip(1.6-np.min(np.abs(S[:,None]-mr[None,:,0]),1)/14,0,1);cf=np.where(np.isnan(G2),1,cf);base=base*(1-cf)+est*cf;stat['section']=stat.get('section',0)+n
            ker=np.ones(7);bs=np.convolve(np.pad(base,3,'edge'),ker/7,'valid')
            if m.any():
                md=D[m];pr=np.interp(S,S[m],md);dd=np.min(np.abs(S[:,None]-S[m][None]),1);u=np.clip(1-dd/24,0,1);u=u*u*(3-2*u);h=pr*u+bs*(1-u)
            else:h=bs
            h=np.minimum(h,cap)
            # between a pair of carriageways the road surface is continuous unless a kerb is recorded right there
            nr=np.min(np.abs(S[:,None]-S[m][None]),1) if m.any() else np.full(n,99.)
            # two carriageways mapped apart have something between them: where the measured inner kerbs leave room, a raised reservation stays (cut out further down)
            if mr is not None and os.environ.get('NOMED')!='1':
                minor=q['c'] in('residential','unclassified','living_street')
                res=pair&(nr>4)&(cf>(.6 if minor else .3))&(cap-est>.3)&(cap-est<3.2)&bool(q.get('n') and q['c'] not in('service','track','pedestrian'))
                for i in range(n-1):
                    if res[i] and res[i+1]:
                        nn=[np.array([-tn[j][1],tn[j][0]])*sg for j in(i,i+1)]
                        z=MultiPoint([pt[i]+nn[0]*est[i],pt[i+1]+nn[1]*est[i+1],pt[i+1]+nn[1]*(cap[i+1]+.05),pt[i]+nn[0]*(cap[i]+.05)]).convex_hull
                        if z.geom_type=='Polygon':RES.append(z)
            else:res=np.zeros(n,bool)
            h=np.where(pair&(nr>4),np.where(res,np.minimum(est,cap),cap) if res.any() else cap,h)
            h=np.array([np.median(h[max(0,i-1):i+2]) for i in range(n)]);side.append(np.maximum(h,1.2))
        lf,rg=side
        nv=np.stack([-tn[:,1],tn[:,0]],1);A=pt+nv*lf[:,None];Bq=pt-nv*rg[:,None];C.prof.append((q,pt,lf,rg))
        for i in range(n-1):
            z=MultiPoint([A[i],A[i+1],Bq[i+1],Bq[i]]).convex_hull
            if z.geom_type=='Polygon':quads.append(z)
        for i in(0,n-1):quads.append(Point(pt[i]).buffer(min(lf[i],rg[i])*.98))
    if verbose:print('kerb readings',stat)
    isl=[Polygon(k) for k in C.kerb if k.is_ring and Polygon(k).area<900 and Polygon(k).area>.6]
    # refuges drawn as two open kerbs a few metres apart count as islands too
    op=[k for k in C.kerb if not k.is_ring]
    rd=unary_union(quads).buffer(1.6).buffer(-1.6).difference(solid.buffer(1.0));isl=unary_union(isl).buffer(0)
    tr=[]
    for q,g in C.cyc:
        if (q.get('sub') or '')=='cycle_crossing':continue
        tr.append(g.buffer((q.get('width') or 2.0)/2,cap_style=2))
    trk=unary_union(tr).buffer(.4).buffer(-.4).difference(solid.buffer(.8)) if tr else Polygon()
    if RES:
        # not across junctions: roads that run over it are kept clear (the two carriageways themselves never do)
        rv=unary_union(RES).buffer(.3).buffer(-.3)
        rv=rv.difference(unary_union([g.buffer(W[q['c']]+.5) for q,g in C.road if g.intersection(rv).length>.4]+[Polygon()]))
        rv=unary_union([p for p in polys(rv.buffer(-.3).buffer(.3)) if p.area>6 and p.length>18]+[Polygon()]).simplify(.05)
        C.res=rv
    else:C.res=Polygon()
    cx=unary_union([g.buffer((q.get('width') or 2)/2+.3) for q,g in C.cyc if q.get('sub')=='cycle_crossing']+[Polygon()])
    rd=rd.union(cx.intersection(rd.buffer(1.5)))
    rd=rd.buffer(-.9).buffer(.9).difference(isl)
    rd=unary_union([p for p in polys(rd.difference(C.res)) if p.area>25]).simplify(.06)
    trk=trk.difference(rd)
    trk=unary_union([p for p in polys(trk) if p.area>4]+[Polygon()]).simplify(.05)
    C.rd,C.trk,C.isl=rd,trk,isl
    return rd,trk,isl
if __name__=='__main__':
    import matplotlib;matplotlib.use('Agg');import matplotlib.pyplot as plt,sys
    b=[float(v) for v in sys.argv[2:6]];C=City(box(*b));rd,tk,isl=layout(C)
    fig,ax=plt.subplots(figsize=(18,18*(b[3]-b[1])/(b[2]-b[0])))
    for p in polys(rd):
        ax.fill(*p.exterior.xy,fc='#888');[ax.fill(*h.xy,fc='w') for h in p.interiors]
    for p in polys(tk):ax.fill(*p.exterior.xy,fc='#48f')
    for i,q,g in C.B:
        if not q.get('part_of'):
            for p in polys(g):ax.fill(*p.exterior.xy,fc='#ecc')
    for k in C.kerb:ax.plot(*k.xy,'k',lw=1)
    for q,g in C.foot:ax.plot(*g.xy,'g',lw=.6)
    for g in C.wall:ax.plot(*g.xy,c='#840',lw=.6)
    for f in C.F.get('kerb',[]):ax.plot(*f['at'],'r.',ms=6)
    for p in C.prof:ax.plot(*p[1].T,'y',lw=.6)
    ax.set_xlim(b[0],b[2]);ax.set_ylim(b[1],b[3]);ax.set_aspect('equal');plt.tight_layout();plt.savefig(sys.argv[1],dpi=80)
