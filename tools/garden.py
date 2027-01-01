# Garden walls, railings and hedges measured off the street photographs (data/garden.json), fitted in with the mapped fence lines. Shared by every area and the first piece.
import json,math,os,numpy as np
from shapely.geometry import *
from shapely.ops import unary_union
from shapely.strtree import STRtree
def polys(g):
    if g.is_empty:return []
    if g.geom_type in('LineString',):return [g]
    return [l for q in getattr(g,'geoms',[]) for l in polys(q)]
def merge(fen,REG,road=None,bld=None):
    """fen: [[kind,points]] -> with the measured lines in, and the mapped ones out wherever a measured one runs along them"""
    P=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../data/garden.json')
    if not os.path.exists(P):return fen
    M=[]
    for g in json.load(open(P)):
        l=LineString(g[1])
        if not REG.contains(l.interpolate(.5,normalized=True)):continue
        if bld is not None and l.intersection(bld).length>.5*l.length:continue
        if road is not None:
            m=l.interpolate(.5,normalized=True);e=m.distance(road)
            if road.contains(m) and m.distance(road.boundary)>.6:continue # a works barrier, out in the carriageway
            if g[2]<4 and g[4]==0 and (e<.9) and g[3]<14:g=g[:7]+[g[7]|4];g[3]=11
        M.append((l,g))
    if not M:return fen
    Z=unary_union([l.buffer(1.3,cap_style=2) for l,_ in M]);o=[]
    T=STRtree([l for l,_ in M])
    for f in fen:
        l=LineString(f[1])
        if not l.intersects(Z):o.append(f);continue
        R=polys(l.difference(Z));part=1-sum(q.length for q in R)/l.length
        for q in R:
            if q.length<1.2:continue
            c=[[round(x,2),round(y,2)] for x,y in q.coords];m,g=M[T.nearest(q)]
            # the rest of a fence mostly measured is built like the measured part
            if part>.3 and f[0]!=2 and g[2]<30 and not g[7]&4 and m.distance(q)<2.5:
                e=min((Point(c[0]),Point(c[-1])),key=m.distance);k=m.project(e);a,b=m.interpolate(max(0,k-1)),m.interpolate(min(m.length,k+1));u,v=c[-1][0]-c[0][0],c[-1][1]-c[0][1]
                if u*(b.x-a.x)+v*(b.y-a.y)<0:c=c[::-1]
                n=max(1,math.ceil(q.length/24));w=LineString(c)
                for i in range(n):
                    h=[w.interpolate(w.length*i/n)]+[Point(p) for p in c if w.length*i/n+.3<w.project(Point(p))<w.length*(i+1)/n-.3]+[w.interpolate(w.length*(i+1)/n)];o.append([3,[[round(p.x,2),round(p.y,2)] for p in h],*g[2:7],0])
            elif q.length>1.5:o.append([f[0],c])
    return o+[g for _,g in M]
