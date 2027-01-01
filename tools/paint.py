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
# lettering on the road, as strokes: unit wide, unit tall, read by someone driving up to it
_a=lambda cx,cy,rx,ry,a,b,n=7:[(cx+rx*math.sin(math.radians(a+(b-a)*i/(n-1))),cy+ry*math.cos(math.radians(a+(b-a)*i/(n-1)))) for i in range(n)]
GLY={'B':[[(0,0),(0,1),(.6,1)]+_a(.6,.77,.33,.23,0,180,5)+[(0,.54)],[(.6,.54)]+_a(.6,.27,.4,.27,0,180,5)+[(0,0)]],'U':[[(0,1),(0,.3)]+_a(.5,.3,.5,.3,270,90,7)+[(1,.3),(1,1)]],
 'S':[_a(.5,.76,.48,.24,75,-90,6)+_a(.5,.76,.5,.24,-90,-180,4)+_a(.5,.26,.5,.26,0,90,4)+_a(.5,.26,.5,.26,90,255,6)],'L':[[(0,1),(0,0),(.9,0)]],'A':[[(0,0),(.5,1),(1,0)],[(.2,.36),(.8,.36)]],'N':[[(0,0),(0,1),(1,0),(1,1)]],
 'E':[[(.9,1),(0,1),(0,0),(.9,0)],[(0,.52),(.75,.52)]],'T':[[(0,1),(1,1)],[(.5,1),(.5,0)]],'O':[_a(.5,.5,.5,.5,0,360,13)],'P':[[(0,0),(0,1),(.55,1)]+_a(.55,.73,.42,.27,0,180,6)+[(0,.46)]],
 'R':[[(0,0),(0,1),(.55,1)]+_a(.55,.75,.4,.25,0,180,6)+[(0,.5)],[(.5,.5),(1,0)]],'I':[[(.5,0),(.5,1)]],'G':[_a(.5,.5,.5,.5,60,-180,9)+_a(.5,.5,.5,.5,180,90,4)+[(.55,.5)]],'H':[[(0,0),(0,1)],[(1,0),(1,1)],[(0,.52),(1,.52)]],'F':[[(0,0),(0,1),(.9,1)],[(0,.54),(.7,.54)]],'K':[[(0,0),(0,1)],[(.95,1),(0,.42)],[(.3,.6),(1,0)]],
 'X':[[(0,0),(1,1)],[(0,1),(1,0)]],'W':[[(0,1),(.25,0),(.5,.75),(.75,0),(1,1)]],'2':[_a(.5,.74,.48,.26,-80,110,7)+[(0,0),(1,0)]],'3':[_a(.48,.77,.46,.23,-75,180,6),_a(.48,.27,.5,.27,0,255,7)],'4':[[(.75,0),(.75,1),(0,.3),(1,.3)]],'5':[[(.9,1),(.1,1),(.05,.56)]+_a(.45,.3,.52,.3,-20,250,7)],'0':[_a(.5,.5,.48,.5,0,360,13)]}
GLY.update({'C':[_a(.52,.5,.5,.5,50,-180,8)+_a(.52,.5,.5,.5,180,130,3)],'D':[[(0,0),(0,1),(.4,1)]+_a(.4,.5,.6,.5,0,180,9)+[(0,0)]],'J':[[(.9,1),(.9,.28)]+_a(.45,.28,.45,.28,90,250,6)],'M':[[(0,0),(0,1),(.5,.35),(1,1),(1,0)]],'V':[[(0,1),(.5,0),(1,1)]],'Y':[[(0,1),(.5,.48),(1,1)],[(.5,.48),(.5,0)]],'Z':[[(0,1),(1,1),(0,0),(1,0)]],
 'Q':[_a(.5,.5,.5,.5,0,360,13),[(.6,.28),(1,0)]],'1':[[(.2,.8),(.55,1),(.55,0)]],'6':[_a(.5,.3,.48,.3,0,360,11),[(.03,.36),(.1,.62),(.45,.95),(.75,1)]],'7':[[(0,1),(1,1),(.35,0)]],'8':[_a(.5,.76,.42,.24,0,360,10),_a(.5,.26,.5,.26,0,360,10)],'9':[_a(.5,.7,.48,.3,0,360,11),[(.97,.64),(.9,.38),(.55,.05),(.25,0)]],
 '/':[[(.1,0),(.9,1)]],'-':[[(.2,.48),(.8,.48)]],'&':[[(1,0),(.2,.78)]+_a(.48,.8,.28,.2,-90,120,7)+[(.1,.3)]+_a(.42,.24,.4,.24,-90,-240,6)+[(1,.45)]],'.':[[(.45,0),(.55,0)]],"'":[[(.5,1),(.45,.8)]],'>':[[(0,.5),(1,.5)],[(.6,.75),(1,.5),(.6,.25)]],'<':[[(1,.5),(0,.5)],[(.4,.75),(0,.5),(.4,.25)]]})
NARROW={'I':.3,'1':.6,' ':.55,'.':.3,"'":.3,'/':.7}
def line_(txt,c,u,t,along,high):
    """one line of lettering filling a measured box: c its middle, u the way the tops of the letters point"""
    u=np.asarray(u,float);r=np.array([u[1],-u[0]]);W_=[NARROW.get(z,1.) for z in txt];g=.34;k=along/(sum(W_)+g*(len(txt)-1));x=-along/2;o=[]
    for z,w in zip(txt,W_):
        for q in GLY.get(z,[]):
            f=(lambda a:.5+(a-.5)*.3/w if 0 else a);o.append((t,LineString([np.asarray(c)+r*(x+a*w*k)+u*((h-.5)*high) for a,h in q])))
        x+=(w+g)*k
    return o
def word(txt,p,u,t,H=1.6,w=.42,gap=.2,lead=.9):
    """two or more words stacked along the lane, the first furthest away; u = the way the reader travels"""
    u=np.asarray(u,float);r=np.array([u[1],-u[0]]);o=[];L=txt.split()
    for k,z in enumerate(L):
        W_=len(z)*w+(len(z)-1)*gap;b=(len(L)-1-k)*(H+lead)
        for i,c in enumerate(z):
            for g in GLY[c]:o.append((t,LineString([np.asarray(p)+r*(-W_/2+i*(w+gap)+a*w)+u*(b+h*H) for a,h in g])))
    return o
def buses(C,REG,rd,cz,stops,mk,bike):
    """BUS LANE in the lanes, and a yellow bay with BUS STOP at each stop; takes painted bicycles out from under the words"""
    out=[];at=[];road=rd.buffer(-.3);wide=rd.buffer(-.1);inn=REG.buffer(-.6)
    def put(txt,c,u,t):
        L=word(txt,c,u,t);z=MultiPoint([q for _,l in L for q in l.coords]).convex_hull
        if not inn.contains(z) or not wide.contains(z) or z.intersects(cz) or any(math.dist(c,a)<10 for a in at):return False
        out.extend(L);at.append(tuple(np.asarray(c)+np.asarray(u)*2));return True
    for x,y in stops:
        P=Point(x,y);b=None
        for q,pt,lf,rg in C.prof:
            if len(pt)<3 or q['c'] in('service','footway') or not q.get('n'):continue
            d=np.hypot(*(pt-(x,y)).T);i=int(d.argmin())
            if d[i]>16:continue
            tn=np.gradient(pt,axis=0);tn/=np.maximum(np.hypot(*tn.T),1e-9)[:,None];nv=np.stack([-tn[:,1],tn[:,0]],1);l=float((np.array((x,y))-pt[i])@nv[i]);sg=1 if l>0 else -1;w=lf if sg>0 else rg;e=abs(abs(l)-w[i])
            if e<5 and (b is None or e<b[0]):b=(e,q,pt,tn,nv,sg,w,lf,rg,i)
        if not b:continue
        e,q,pt,tn,nv,sg,w,lf,rg,i=b
        if lf[i]+rg[i]<6.2:continue
        fw=1 if oneway(q) or sg>0 else -1;o=LineString(pt+nv*(sg*(w-2.95))[:,None]);s=o.project(Point(x,y));a,z=(s-20,s+4) if fw>0 else (s-4,s+20);a,z=max(a,1),min(z,o.length-1)
        if z-a<9:continue
        l=shapely_sub(o,a,z)
        if cz.intersects(l):l=max(lines(l.difference(cz)),key=lambda g:g.length,default=None)
        if l is None or l.length<8 or not road.buffer(.1).contains(l) or not inn.contains(l) or any(g.distance(l)<1 for t,g in out if t==16):continue
        out.append((16,l.simplify(.05)))
        for m in(0,-1):
            k=int(np.hypot(*(pt-np.array(l.coords[m])).T).argmin());c=np.array(l.coords[m]);v=nv[k]*sg;out.append((16,LineString([c,c+v*2.3])))
        m=l.interpolate(.5,normalized=True);k=int(np.hypot(*(pt-(m.x,m.y)).T).argmin());u=tn[k]*fw;put('BUS STOP',np.array((m.x,m.y))+nv[k]*sg*1.12-u*2,u,15)
    for t,l in mk:
        if t!=9 or l.length<22:continue
        # a bus lane's broad line: the kerb side is the side with less road beyond it
        for s in np.arange(9 if l.length>30 else 5,l.length-9,70):
            p=np.array(l.interpolate(s).coords[0]);r=np.array(l.interpolate(s+1).coords[0])-p;r/=max(np.hypot(*r),1e-9);b=None
            for q,pt,lf,rg in C.prof:
                if len(pt)<3 or not q.get('n'):continue
                d=np.hypot(*(pt-p).T);i=int(d.argmin())
                if b is None or d[i]<b[0]:b=(d[i],q,pt,i,lf,rg)
            if b is None or b[0]>9:continue
            d,q,pt,i,lf,rg=b;tn=pt[min(i+1,len(pt)-1)]-pt[max(i-1,0)];tn=tn/max(np.hypot(*tn),1e-9);nn=np.array([-tn[1],tn[0]]);sg=1 if (p-pt[i])@nn>0 else -1
            W_=(lf if sg>0 else rg)[i]-abs((p-pt[i])@nn)
            if not 2.6<W_<3.9:continue
            fw=1 if oneway(q) or sg>0 else -1;put('BUS LANE',p+nn*sg*(W_*.5-.33),tn*fw,8)
    bk=[b for b in bike if all(math.dist(b[:2],a)>4.6 for a in at)]
    return out,bk
def shapely_sub(l,a,b):
    from shapely.ops import substring
    return substring(l,a,b)
def uncross(mk,C):
    """where two mapped versions of one crossing lie over each other, keep the one that stands squarer to the road"""
    I=[i for i,(t,l) in enumerate(mk) if t in(2,3,8,9,14,19,20) and 2<l.length<40]
    if not I:return mk
    L=[mk[i][1] for i in I];T=STRtree(L);RD=[LineString(p[1]) for p in C.prof if len(p[1])>1];RT=STRtree(RD) if RD else None
    dr=lambda l:(lambda v:v/max(np.hypot(*v),1e-9))(np.subtract(l.coords[-1],l.coords[0]))
    def sq(l):
        m=l.interpolate(.5,normalized=True);b=(99,0)
        for k in RT.query(m.buffer(14)):
            g=RD[k];s=g.project(m);u=np.subtract(g.interpolate(min(g.length,s+1)).coords[0],g.interpolate(max(0,s-1)).coords[0]);u=u/max(np.hypot(*u),1e-9);a=abs(float(u@dr(l)));d=g.distance(m)+6*a
            if d<b[0]:b=(d,a)
        return b[1]
    G=list(range(len(L)))
    def root(i):
        while G[i]!=i:i=G[i]
        return i
    bad=[]
    for i,l in enumerate(L):
        for j in T.query(l.buffer(6)):
            if j<=i:continue
            c=abs(float(dr(l)@dr(L[j])));d=l.distance(L[j])
            if c>.993 and d<5.2 and L[j].intersection(l.buffer(6,cap_style=2)).length>.6*min(l.length,L[j].length):G[root(j)]=root(i)
            elif .5<c<.985 and l.intersects(L[j]):bad.append((i,j))
    S={};out=set()
    for i in range(len(L)):S.setdefault(root(i),[]).append(i)
    for i,j in bad:
        a,b=root(i),root(j)
        if a==b or a in out or b in out:continue
        v=[np.mean([sq(L[k]) for k in S[r]]) for r in(a,b)];out.add(a if v[0]>v[1] else b)
    dead={I[k] for r in out for k in S[r]}
    return [q for i,q in enumerate(mk) if i not in dead]
