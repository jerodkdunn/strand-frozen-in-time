# Cycle lanes, bus lanes, advanced stop lines and one-way travel: the surveyed lanes first, the open map's tags where nothing was surveyed.
import math,numpy as np
from shapely.geometry import *
from shapely.strtree import STRtree
from streets import LN,prof,lines,xy
TINT={'green':10,'blue':11,'red':12,'buff/yellow':13}
WID={'adv':1.5,'man':1.6,'bus':3.1,'seg':2.0,'sym':0}
KIND={'advisory lane':'adv','mandatory lane':'man','shared bus lane':'bus','segregated':'seg','partly segregated':'seg','other on-road':'sym'}
OSM={'shared bus lane':'bus','painted lane':'man','painted lane (exclusive)':'man','painted lane (advisory)':'adv','shared lane markings':'sym','separated track':'seg'}
def tags(q):return (prof().get(q.get('_i')) or {}).get('tags',{})
def oneway(q):return tags(q).get('oneway')=='yes'
def lanes(C,REG,rd,trk,cz):
    """mark lines, painted bicycles, and how much of each side of a road its lanes take"""
    mk=[];bike=[];take={};R=REG.buffer(30);TL=[(l,LineString(xy(l['p']))) for l in LN('cycling')['lanes_tfl'] if len(l['p'])>3];TL=[(l,g) for l,g in TL if g.intersects(R)];tt=STRtree([g for _,g in TL]) if TL else None;inn=REG.buffer(-.4)
    for n,(q,pt,lf,rg) in enumerate(C.prof):
        if len(pt)<3 or q['c']=='service' and not q.get('n'):continue
        tn=np.gradient(pt,axis=0);tn/=np.maximum(np.hypot(*tn.T),1e-9)[:,None];nv=np.stack([-tn[:,1],tn[:,0]],1);cy=(prof().get(q.get('_i')) or {}).get('cycle') or {};one=oneway(q)
        for sg,w,side in((1,lf,'left'),(-1,rg,'right')):
            at=[]
            for i in range(len(pt)):
                c=pt[i]+nv[i]*sg*(w[i]-1.1);a=None
                if tt is not None:
                    p=Point(c);b=None
                    for k in tt.query(p.buffer(3.2)):
                        l,g=TL[k];d=g.distance(p)
                        if d>3.2 or l['type'] not in KIND:continue
                        s=g.project(p);u=np.subtract(g.interpolate(min(g.length,s+1)).coords[0],g.interpolate(max(0,s-1)).coords[0]);u=u/max(np.hypot(*u),1e-9)
                        if abs(u@tn[i])<.8:continue
                        if b is None or d<b[0]:b=(d,(KIND[l['type']],TINT.get(l.get('colour'),0),bool(l.get('contraflow'))))
                    if b:a=b[1]
                if a is None and OSM.get(cy.get(side)):a=(OSM[cy[side]],0,one and side=='right')
                if a and a[0]=='seg' and trk.distance(Point(pt[i]+nv[i]*sg*w[i]))<3:a=None
                if a and a[0]!='sym' and lf[i]+rg[i]-WID[a[0]]<2.6:a=('sym',0,a[2])
                at.append(a)
            tk=np.array([WID[a[0]] if a else 0. for a in at]);take[(n,sg)]=tk;i=0
            while i<len(at):
                j=i
                while j+1<len(at) and at[j+1]==at[i]:j+=1
                a=at[i]
                if a and j-i>=2:
                    kd,ti,cf=a;K=slice(i,j+1);o=lambda f:LineString(pt[K]+nv[K]*(sg*f)[:,None]);W=w[K];wd=WID[kd];road=rd.buffer(-.3)
                    if kd!='sym':
                        for l in lines(o(W-wd).intersection(road).difference(cz)):
                            if l.length>3:mk.append(({'adv':7,'man':8,'bus':9,'seg':9}[kd],l.simplify(.05)))
                    if ti and kd!='bus' and kd!='sym':
                        for l in lines(o(W-wd/2-.05).intersection(road).intersection(inn)):
                            if l.length>2:mk.append((ti,l.simplify(.05)))
                    # a painted bicycle a few metres in and then at intervals, facing the way that side travels
                    g=o(W-(1.5 if kd=='bus' else 1.2 if kd=='sym' else wd/2));back=(sg<0 and not one) or cf
                    for t in np.arange(5,g.length-3,34 if kd!='sym' else 26):
                        p=g.interpolate(t);r=g.interpolate(t+.5);h=math.degrees(math.atan2(r.x-p.x,r.y-p.y))+(180 if back else 0)
                        if inn.contains(p) and road.contains(p) and not cz.contains(p):bike.append([round(p.x,2),round(p.y,2),round(h,1)])
                i=j+1
    # paths shared with walkers, off the road
    for l,g in TL:
        if not l['type'].startswith('off-road'):continue
        for t in np.arange(9,g.length-3,46):
            p=g.interpolate(t);r=g.interpolate(t+.5)
            if inn.contains(p) and not rd.buffer(.3).contains(p) and not trk.contains(p) and not C.solid.contains(p):bike.append([round(p.x,2),round(p.y,2),round(math.degrees(math.atan2(r.x-p.x,r.y-p.y)),1),1])
    return mk,bike,take
def stops(C,REG,rd):
    """advanced stop lines: the cyclists' line as surveyed, the drivers' line behind it, a bicycle between"""
    mk=[];bike=[];at=[];RD=[(LineString(p[1]),p[0]) for p in C.prof if len(p[1])>1]
    if not RD:return mk,bike,at
    T=STRtree([g for g,_ in RD])
    for a in LN('cycling')['advanced_stop_lines']:
        l=LineString(xy(a['p']));m=l.interpolate(.5,normalized=True)
        if not REG.buffer(-1).contains(m):continue
        v=np.subtract(l.coords[-1],l.coords[0]);v=v/max(np.hypot(*v),1e-9);b=None
        for k in T.query(m.buffer(12)):
            g,q=RD[k];s=g.project(m);u=np.subtract(g.interpolate(min(g.length,s+1)).coords[0],g.interpolate(max(0,s-1)).coords[0]);u=u/max(np.hypot(*u),1e-9);d=g.distance(m)+4*abs(u@v)
            if abs(u@v)<.5 and (b is None or d<b[0]):b=(d,g,q,u,g.interpolate(s))
        if not b:continue
        _,g,q,u,c=b;left=(m.x-c.x)*-u[1]+(m.y-c.y)*u[0];d=u if oneway(q) or left>0 else -u
        for o in(0,-4.6):
            for z in lines(translate(l,d*o).intersection(rd.buffer(-.3))):
                if z.length>1:mk.append((3,z))
        p=np.array(m.coords[0])-d*2.3
        if rd.contains(Point(p)):bike.append([round(p[0],2),round(p[1],2),round(math.degrees(math.atan2(*d)),1)])
        at.append(m)
    return mk,bike,at
def translate(l,d):return LineString(np.array(l.coords)+d)
