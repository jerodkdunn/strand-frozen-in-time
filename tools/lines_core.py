# First piece: yellow lines left behind by an older layout are drawn again along the kerb beside them; crumbs of road go. Run after survey_core.py.
import json,os,sys;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from streets import *
import shapely.ops
os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
D=json.load(open('dist/core.json'));u=lambda p:[(p[i]/100,p[i+1]/100) for i in range(0,len(p),2)];r_=lambda c:[int(round(float(v)*100)) for p in c for v in p]
OFF=[(452,237),(413,214),(408,291),(399,246),(376,278)] # scraps of the old layout that lie in paved ground
P=[(q,Polygon(u(q[0]),[u(h) for h in q[1:]]).buffer(0)) for q in D['road']];n=len(P);gone=[g for q,g in P if g.area<14 or g.buffer(-.7).is_empty or g.area<80 and any(g.distance(Point(a))<3 for a in OFF)];R=unary_union([g for _,g in P]).difference(unary_union(gone+[Polygon()]).buffer(.01))
# hooks and spikes thinner than a pace go too
op=R.buffer(-.45,join_style=2).buffer(.45,join_style=2);th=[p for p in polys(R.difference(op)) if p.area>.35];gone+=th;R=R.difference(unary_union(th+[Polygon()]).buffer(.01));P=[(0,g) for g in polys(R) if g.area>14];D['road']=[[r_(r.coords) for r in [g.exterior,*g.interiors]] for _,g in P];L=unary_union([g for _,g in P])
if gone:
    V,I=D['g']['v'],D['g']['i'];Z_=unary_union([g.buffer(.05) for g in gone]);new={};near=STRtree([Point(sum(V[I[k+a]*3] for a in range(3))/300,sum(V[I[k+a]*3+1] for a in range(3))/300) for k in range(0,len(I),3)]);cs=near.geometries
    for g in gone:
        kk=[int(k) for k in near.query(g.buffer(4)) if V[I[k*3]*3+2] in(0,2,14)];m=max({V[I[k*3]*3+2] for k in kk} or {0},key=lambda m:sum(V[I[k*3]*3+2]==m for k in kk))
        for k in near.query(g.buffer(.1),predicate='intersects'):
            k=int(k)*3
            if V[I[k]*3+2]!=1:continue
            for a in range(3):
                v=I[k+a];q=(V[v*3],V[v*3+1],m)
                if q not in new:new[q]=len(V)//3;V.extend(q)
                I[k+a]=new[q]
    print('gone',[(round(g.area,1),[round(v) for v in g.centroid.coords[0]]) for g in gone][:30])
tk=unary_union([p for p in polys(L)]);IN=L.buffer(.12);mk=[];bad=[];red=[LineString(u(c)) for t,c in D['mk'] if t==4]
for t,c in D['mk']:
    l=LineString(u(c)) if len(c)>=4 else None
    if t!=0 or l is None or l.difference(IN).length<.6:mk.append([t,c]);continue
    for k in lines(l.intersection(L)):
        if k.length>2 and L.boundary.distance(k.interpolate(.5,normalized=True))<.75 and k.difference(L.boundary.buffer(.9)).length<.3*k.length:mk.append([0,r_(k.coords)])
    bad.append(l)
ok=unary_union([LineString(u(c)).buffer(.45) for t,c in mk if t==0 and len(c)>=4]+[Polygon()]);z=unary_union([l.buffer(3.8,cap_style=2) for l in bad]+[Polygon()]).difference(ok);m=0
for off in(.35,.6):
    for l in lines(L.buffer(-off).boundary.intersection(z)):
        # not on the far side of the road, nor across a side street's mouth
        if l.length>3:mk.append([0,r_(l.simplify(.05).coords)]);m+=l.length
# a bus stop's box and letters that stand half on the pavement slide sideways into the road
G=[LineString(u(c)) if len(c)>=4 else None for t,c in mk];out=[i for i,(t,c) in enumerate(mk) if t not in(0,4) and G[i] is not None and G[i].difference(IN).length>.3];mv=0
for z in polys(unary_union([G[i].buffer(1.3) for i in out]+[Polygon()]).buffer(.01)):
    h=z.convex_hull;S=[i for i in range(len(mk)) if mk[i] and mk[i][0] not in(0,4) and G[i] is not None and G[i].length<45 and h.buffer(.3).contains(G[i])];g=unary_union([G[i] for i in S]);far=max((Point(p) for i in S for p in G[i].coords),key=lambda p:L.distance(p),default=None)
    if far is None:continue
    n_=shapely.ops.nearest_points(L,far)[0];d=np.array([n_.x-far.x,n_.y-far.y]);l=np.hypot(*d)
    if l>6.5 or l<.05 or g.length<8:
        for i in S:
            k=lines(G[i].intersection(L));k=max(k,key=lambda a:a.length,default=None);mk[i]=[mk[i][0],r_(k.coords)] if k is not None and k.length>.3 else None
        continue
    d=d/l*(l+.3);mv+=1
    for i in S:mk[i]=[mk[i][0],r_([(x+d[0],y+d[1]) for x,y in G[i].coords])]
mk=[m for m in mk if m];print('strays',len(out),'boxes moved',mv)
D['mk']=mk;json.dump(D,open('dist/core.json','w'),separators=(',',':'),ensure_ascii=False);print('crumbs',n-len(P),'stray lines',len(bad),round(sum(l.length for l in bad)),'m; drawn again',round(m),'m')
