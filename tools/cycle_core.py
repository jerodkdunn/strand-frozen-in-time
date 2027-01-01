# The first piece's cycle tracks, lanes and stop lines, cut into its ground: data/core.precycle.json -> dist/core.json
import sys,os,json,math,numpy as np,mapbox_earcut as earcut;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from streets import *
import paint,shapely.ops
os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
D=json.load(open('data/core.precycle.json'));REG=box(-560,-400,500,340);C=City(REG);rd,trk,isl=layout(C);V=D['g']['v'];I=D['g']['i'];u=lambda p:[(p[i]/100,p[i+1]/100) for i in range(0,len(p),2)];r_=lambda c:[int(round(float(v)*100)) for p in c for v in p]
A=np.array([306.7,26.1]);T=np.array([.4862,-.8739]);N=np.array([-.8739,-.4862]);bridge=Polygon([A+T*s+N*d for s,d in((-3,-13),(500,-13),(500,13),(-3,13))])
solid=unary_union([Polygon(u(b['p'])).buffer(0) for b in D['b']]);trk=trk.intersection(REG).difference(bridge).difference(solid.buffer(.2));trk=unary_union([p for p in polys(trk) if p.area>20]);Z=trk.buffer(7,join_style=2).intersection(REG).difference(bridge)
keep=[];pool=[]
for k in range(0,len(I),3):
    t=I[k:k+3];p=Polygon([(V[i*3]/100,V[i*3+1]/100) for i in t]);m=V[t[0]*3+2]
    (pool if m in(0,1) and p.intersects(Z) else keep).append((m,t,p))
zone=unary_union([p for _,_,p in pool]).buffer(.004);was=unary_union([p for m,_,p in pool if m==1]).buffer(.004)
cyc=trk.intersection(zone);road=was.difference(Z).union(rd.intersection(Z).intersection(zone)).difference(cyc);road=unary_union([p for p in polys(road.buffer(-.05).buffer(.05)) if p.area>.5]);pave=zone.difference(road).difference(cyc)
nv=[];ni=[];mp={};old={}
def vid(x,y,m):
    k=(int(round(x*50))*2,int(round(y*50))*2,m)
    if k not in mp:mp[k]=len(nv)//3;nv.extend(k)
    return mp[k]
for m,t,p in keep:
    for i in t:
        if i not in old:old[i]=len(nv)//3;nv.extend(V[i*3:i*3+3])
        ni.append(old[i])
for m,g in((7,cyc),(1,road),(0,pave)):
    ps=polys(g);tr=STRtree(ps);x0,y0,x1,y1=g.bounds
    for cx in np.arange(math.floor(x0/10)*10,x1,10):
        for cy in np.arange(math.floor(y0/10)*10,y1,10):
            q=box(cx,cy,cx+10,cy+10)
            for k in tr.query(q):
                for p in polys(ps[k].intersection(q)):
                    if p.area<.02:continue
                    v=np.array(p.exterior.coords[:-1]);ends=[len(v)]
                    for h in p.interiors:w=np.array(h.coords[:-1]);v=np.vstack([v,w]);ends.append(len(v))
                    t=earcut.triangulate_float64(v,np.array(ends,dtype=np.uint32))
                    for a in range(0,len(t),3):
                        P=[v[j] for j in t[a:a+3]];ar=(P[1][0]-P[0][0])*(P[2][1]-P[0][1])-(P[1][1]-P[0][1])*(P[2][0]-P[0][0])
                        if abs(ar)>1e-4:J=[vid(*z,m) for z in P];ni+=J if ar>0 else J[::-1]
D['g']=dict(v=[int(v) for v in nv],i=ni)
R0=unary_union([Polygon(u(q[0]),[u(h) for h in q[1:]]).buffer(0) for q in D['road']]);low=R0.difference(Z).union(rd.intersection(Z)).union(trk).buffer(.03,join_style=2).buffer(-.03,join_style=2).intersection(REG);low=[p for p in polys(low) if p.area>1];D['road']=[[r_(r.coords) for r in [p.exterior,*[h for h in p.interiors if Polygon(h).area>.3]]] for p in low];low=unary_union(low)
# paint: what lay where the ground was recut comes from the new layout; lanes, stop lines and painted bicycles are added everywhere
cr=[Point(f['at']) for f in C.F.get('crossing',[]) if REG.contains(Point(f['at']))];cz=unary_union([p.buffer(4.5) for p in cr]+[Polygon()]);rn=rd.difference(bridge);lm,lb,_=paint.lanes(C,REG,rn,trk,cz);sm,sb,ASL=paint.stops(C,REG,rn);mk=[]
for t,c in D['mk']:
    l=LineString(u(c))
    if t==3 and any(l.distance(a)<7 for a in ASL):continue
    for k in ([l] if not l.intersects(Z) else lines(l.difference(Z.buffer(-.3)))):
        if k.length>.3:mk.append((t,k))
red=[l for t,l in mk if t==4]
for off in(.35,.6):
    for l in lines(rd.buffer(-off).boundary.intersection(Z).difference(cz).difference(trk.buffer(1.0)).difference(solid.buffer(3) if 0 else Polygon())):
        if l.length>3 and not l.intersects(bridge):mk.append((0,l.simplify(.05)))
park=[Polygon([(-520,-330),(-300,-330),(-300,-120),(-520,-120)])] # the square and its roundabout were set by hand from photographs
mk+=[(t,l) for t,l in lm+sm if not l.intersects(bridge)];bike=[b for b in lb+sb if not bridge.contains(Point(b[:2]))]
bm_,bike=paint.buses(C,REG,rn,cz,[q[:2] for q in D['pt'].get('bus_stop',[])],[m for m in lm if not m[1].intersects(bridge)],bike);mk+=bm_
for q,g in C.cyc:
    w=q.get('width') or 2.0;two=w>=2.6
    if two:
        for k in lines(g.intersection(trk)):
            if k.length>4:mk.append((5,k.simplify(.05)))
    for t in np.arange(7,g.length-3,28):
        a,b=np.array(g.interpolate(t).coords[0]),np.array(g.interpolate(t+.5).coords[0]);d=(b-a)/.5;n=np.array([d[1],-d[0]]);an=math.degrees(math.atan2(d[0],d[1]))
        for sg,z in(((-1,0),(1,180)) if two else ((0,0),)):
            c=a+n*w/4*sg
            if trk.contains(Point(c)):bike.append([round(c[0],2),round(c[1],2),round(an+z,1)])
D['mk']=[[t,r_(l.coords)] for t,l in mk if len(l.coords)>1];D['bike']=bike
# what stood in the way of the track moves to its edge
mv=0;tb=trk.buffer(.55).union(rd.intersection(Z).buffer(.45));carr=unary_union([low,rd]).buffer(.4);cedge=carr.buffer(.1).boundary.intersection(REG);edge=tb.buffer(.05).boundary.intersection(REG)
for k,L_ in D['pt'].items():
    for q in L_:
        p=Point(q[0],q[1])
        if k in('tree','bench','post_box','waste_basket') and carr.contains(p) and not bridge.contains(p):n=shapely.ops.nearest_points(cedge,p)[0];q[0],q[1]=round(n.x,2),round(n.y,2);mv+=1;continue
        if tb.contains(p) and k!='traffic_signals':n=shapely.ops.nearest_points(edge,p)[0];q[0],q[1]=round(n.x,2),round(n.y,2);mv+=1
json.dump(D,open('dist/core.json','w'),separators=(',',':'));print('triangles',len(I)//3,'->',len(ni)//3,'track m2',round(trk.area),'marks',len(D['mk']),'bicycles',len(bike),'stops',len(ASL),'moved',mv,'rings',len(D['road']))
