# Everything carried above the ground: road bridges and flyovers at their surveyed level, footbridges, railway viaducts, and the open railway tracks.
# One pass over the borough -> data/decks.json, so that neighbouring pieces agree about every deck.
import json,math,gzip,base64,os,sys,numpy as np,collections
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from streets import *
from scipy.ndimage import map_coordinates,maximum_filter1d,minimum_filter1d,gaussian_filter1d
G=L('ground');GV=np.frombuffer(gzip.decompress(base64.b64decode(G['data'])),'<i2').reshape(G['ny'],G['nx'])/100.
def raw(P):P=np.asarray(P,float).reshape(-1,2);return map_coordinates(GV,[(P[:,1]-G['y0'])/4,(P[:,0]-G['x0'])/4],order=1,mode='nearest')
S=SG();R=prof();AR=[(a,Polygon(xy(a['p'][0]),[xy(h) for h in a['p'][1:] if len(h)>5]).buffer(0)) for a in L('areas') if len(a['p'][0])>5]
river=unary_union([Polygon(xy(p[0]),[xy(h) for h in p[1:]]).buffer(0) for p in json.load(open("data/river.json"))])
water=unary_union([g for a,g in AR if a['k']=='water' and a['c'] in('canal','lake','basin','pond','water','reservoir') and g.area>40]+[river]);railA=unary_union([g for a,g in AR if a['c']=='railway']).buffer(1);shapely.prepare(water);shapely.prepare(railA)
DONE=[box(-640,-430,560,390),box(-150,-1060,130,-900)] # the first piece carries its own bridges
br=lambda q:('is_bridge' in q.get('flags',[]) or q.get('level',0)>0) and not 'is_tunnel' in q.get('flags',[]) and q.get('level',0)>=0
step=5.
def pts(g):n=max(2,int(round(g.length/step))+1);s=np.linspace(0,g.length,n);return s,np.array([g.interpolate(t).coords[0] for t in s])
# --- road bridges
rb=[(i,q,g) for i,(q,g) in enumerate(S) if br(q) and q['t']=='road' and (q.get('c') in W or q.get('c')=='pedestrian') and q.get('_i') in R and len(R[q['_i']]['s'])>0 and q.get('n') not in('Westminster Bridge',)]
out=[];cut={}
def level(q,g,s):
    r=R[q['_i']];z=[(g.project(Point(p[0],p[1])),p[2],p[3] or 3,p[4] or 3) for p in r['s'] if p[2] is not None]
    if not z:return None
    z=np.array(sorted(z));return [np.interp(s,z[:,0],z[:,k]) for k in(1,2,3)]
# chains of one name joined end to end, so that a lost reading in one length is bridged from the next
used=set();chains=[]
for i,q,g in rb:
    if i in used:continue
    ch=[(i,q,g,1)];used.add(i)
    for end in(1,0):
        while 1:
            a=ch[-1] if end else ch[0];p=(a[2].coords[-1] if a[3]>0 else a[2].coords[0]) if end else (a[2].coords[0] if a[3]>0 else a[2].coords[-1]);da=np.subtract(*(a[2].coords[-1],a[2].coords[0]))*a[3];b=None
            for j,r,h in rb:
                if j in used or r.get('n')!=q.get('n') or not q.get('n'):continue
                for sg,e in((1,h.coords[0] if end else h.coords[-1]),(-1,h.coords[-1] if end else h.coords[0])):
                    if math.dist(e,p)<.6 and np.dot(np.subtract(h.coords[-1],h.coords[0])*sg,da)>0:b=(j,r,h,sg)
            if not b:break
            used.add(b[0]);ch=ch+[b] if end else [b]+ch
    chains.append(ch)
def runs(m):
    o=[];i=0
    while i<len(m):
        if m[i]:
            j=i
            while j+1<len(m) and m[j+1]:j+=1
            o.append((i,j));i=j
        i+=1
    return o
for ch in chains:
    P=[];H=[];Lf=[];Rg=[];own=[]
    for i,q,g,sg in ch:
        s,p=pts(g);v=level(q,g,s)
        if v is None:continue
        h,l,r=v
        if sg<0:p=p[::-1];h=h[::-1];l,r=r[::-1],l[::-1]
        k=1 if P and math.dist(P[-1],p[0])<.7 else 0
        P+=list(p[k:]);H+=list(h[k:]);Lf+=list(l[k:]);Rg+=list(r[k:]);own+=[i]*(len(p)-k)
    if len(P)<2:continue
    P=np.array(P);H=np.array(H);q=ch[0][1];z=raw(P);wt=shapely.contains_xy(water,P[:,0],P[:,1])
    # readings that fell through to the ground between two lengths of deck: carry the deck across
    hi=H-z>2.4
    for a,b in runs(~hi):
        if a>0 and b<len(H)-1 and (b-a+1)*step<190:
            g0=abs(H[a]-H[a-1])/step;g1=abs(H[b+1]-H[b])/step
            if max(g0,g1)>.16:H[a:b+1]=np.interp(np.arange(a,b+1),[a-1,b+1],[H[a-1],H[b+1]])
        elif (a==0)!=(b==len(H)-1) and len(H)>8: # a cliff near an end: keep the slope of the deck until it meets the ground
            e=b+1 if a==0 else a-1;d=1 if a==0 else -1
            if abs(H[e]-H[e-d])/step>.16 and (b-a+1)*step<60 and 0<=e+4*d<len(H):
                sl=np.clip((H[e+4*d]-H[e])/(4*step),-.06,.06)
                for n,k in enumerate(range(e-d,(a-1 if a==0 else b+1),-d)):H[k]=max(z[k],H[e]-sl*step*(n+1))
    H=np.maximum(gaussian_filter1d(H,2.6,mode='nearest'),z);rise=H-z;up=(rise>.8)|wt
    if not up.any():continue
    for a,b in runs(up):
        if b-a<1 and not wt[a:b+1].any():continue
        a0,b0=a,b
        while a0>0 and rise[a0]>.12 and a-a0<6:a0-=1
        while b0<len(H)-1 and rise[b0]>.12 and b-b0>-6:b0+=1
        a0=max(0,a0-(a0==a));b0=min(len(H)-1,b0+(b0==b));K=slice(a0,b0+1);tg=(R[q['_i']].get('tags') or {})
        if any(d.contains(Point(P[(a0+b0)//2])) for d in DONE):continue
        out.append(dict(k='road',c=q['c'],n=q.get('n') or '',p=P[K],h=H[K],l=np.array(Lf)[K],r=np.array(Rg)[K],lanes=int(tg.get('lanes') or 0) if str(tg.get('lanes','')).isdigit() else 0,one=int(tg.get('oneway')=='yes')))
        for i in set(own[a0:b0+1]):cut.setdefault(i,[]).append(LineString(P[K]))
# where two carriageways of one bridge run side by side the inner edges meet
for d in out:d['g']=LineString(d['p'])
for d in out:
    for sg,k in((1,'l'),(-1,'r')):
        for i in range(len(d['p'])):
            a,b=d['p'][max(0,i-1)],d['p'][min(len(d['p'])-1,i+1)];t=(b-a)/max(np.hypot(*(b-a)),1e-9);n=np.array([-t[1],t[0]])*sg;l=LineString([d['p'][i]+n*.5,d['p'][i]+n*16])
            for e in out:
                if e is d or not e['g'].intersects(l):continue
                x=e['g'].distance(Point(d['p'][i]));j=int(np.argmin(np.hypot(*(e['p']-d['p'][i]).T)))
                if x<15 and x/2<d[k][i]+1.6 and abs(e['h'][j]-d['h'][i])<1.6:d[k][i]=x/2+.2;d.setdefault('in'+k,set()).add(i)
# --- pavements and cycle tracks that run beside a road deck belong to it; others are bridges of their own
RT=[d['g'].buffer(14) for d in out];drop=[]
for d in out:d['pl']=np.zeros(len(d['p']));d['pr']=np.zeros(len(d['p']))
def side(d,x,y):
    j=int(np.argmin(np.hypot(*(d['p']-np.array([x,y])).T)));a,b=d['p'][max(0,j-1)],d['p'][min(len(d['p'])-1,j+1)];t=(b-a)/max(np.hypot(*(b-a)),1e-9);v=np.array([x,y])-d['p'][j];return j,v@np.array([-t[1],t[0]]),abs(v@t)
soft=[(i,q,g) for i,(q,g) in enumerate(S) if q['t']=='road' and q.get('c') in('footway','cycleway','path','bridleway','steps') and q.get('level',0)>=0 and not 'is_tunnel' in q.get('flags',[]) and 'is_indoor' not in q.get('flags',[])]
own=[]
for i,q,g in soft:
    s,p=pts(g);w=(q.get('width') or (2.2 if q.get('c')!='steps' else 2.4))/2;hit=np.zeros(len(p),bool)
    for d,bz in zip(out,RT):
        if not bz.intersects(g):continue
        for n,(x,y) in enumerate(p):
            j,o,al=side(d,x,y)
            if al>4 or not br(q) and q.get('c')!='footway':continue
            e=d['l'][j] if o>0 else d['r'][j];x0=abs(o)-e
            if -1<x0<6.5 and br(q) or -1<x0<4 and d['h'][j]-raw([[x,y]])[0]<1.2:
                hit[n]=True;K='pl' if o>0 else 'pr';d[K][j]=max(d[K][j],min(7,x0+w))
    if br(q) and q.get('c')!='steps':own.append((i,q,g,s,p,hit,w))
    for a,b in runs(hit):
        if b>a:cut.setdefault(i,[]).append(LineString(p[a:b+1]))
for d in out:
    for K in('pl','pr'):
        m=d[K]>0
        if m.any():d[K]=np.where(maximum_filter1d(m.astype(int),7)>0,maximum_filter1d(d[K],9),0)
# --- footbridges over water, railway or road (a long path is a bridge only where it crosses something)
roads=unary_union([g.buffer(3) for q,g in S if q['t']=='road' and q.get('c') in W and q.get('c')!='service' and not br(q) and q.get('level',0)>=0]);shapely.prepare(roads)
rl=unary_union([g.buffer(2.5) for q,g in S if q['t']=='rail' and q.get('level',0)>=0 and not 'is_tunnel' in q.get('flags',[])]);shapely.prepare(rl)
for i,q,g,s,p,hit,w in own:
    z=raw(p);wt=shapely.contains_xy(water,*p.T);ov=shapely.contains_xy(roads,*p.T);ra=shapely.contains_xy(rl,*p.T)
    if hit.mean()>.6 or any(d.contains(Point(p[len(p)//2])) for d in DONE) or g.length<4:continue
    need=np.where(ra,z+5.4,np.where(wt,z+2.6,np.where(ov&(g.length<130),z+5.3,z)));cl=minimum_filter1d(maximum_filter1d(z,13),13)
    if not(wt.any() or ra.any()) and (cl-z).max()<1.2:continue
    ch=np.interp(s,[0,s[-1]],[z[0],z[-1]]) if g.length<130 else z;h=np.maximum(np.maximum(ch,cl),0)
    if (ra|wt|(ov&(q.get('level',0)>0)&(g.length<130))).any():h=np.maximum(h,np.where(wt&~ra,np.maximum(ch,cl)+.0,need));h=gaussian_filter1d(maximum_filter1d(h,5),1.5,mode='nearest')
    if (h-z).max()<.8 and not wt.any():continue
    h=np.maximum(h,z)
    core_=maximum_filter1d((wt|ra|(h-z>2.2)&(g.length<130)).astype(int),9)>0
    for a,b in runs(((h-z>.6)&core_)|wt):
        a=max(0,a-1);b=min(len(p)-1,b+1)
        if hit[a:b+1].mean()>.5:continue
        m=b-a+1;out.append(dict(k='foot',c=q['c'],n=q.get('n') or '',p=p[a:b+1],h=h[a:b+1],l=np.full(m,w),r=np.full(m,w),pl=np.zeros(m),pr=np.zeros(m),lanes=0,one=0));cut.setdefault(i,[]).append(LineString(p[a:b+1]))
# --- railway: track on the ground in the open, a deck wherever the ground falls away under it
tracks=[]
for i,(q,g) in enumerate(S):
    if q['t']!='rail' or q.get('level',0)<0 or 'is_tunnel' in q.get('flags',[]) or q.get('c') not in('standard_gauge','subway','light_rail'):continue
    s,p=pts(g);z=raw(p);rv=shapely.contains_xy(river,*p.T);inA=shapely.contains_xy(railA,*p.T)
    if q.get('c')!='standard_gauge':
        ok=inA
        if ok.mean()<.1:continue
    else:ok=np.ones(len(p),bool)
    n=11;cl=gaussian_filter1d(minimum_filter1d(maximum_filter1d(z,n,mode='nearest'),n,mode='nearest'),3,mode='nearest')
    for a,b in runs(rv):cl[a:b+1]=np.interp(np.arange(a,b+1),[max(0,a-3),min(len(z)-1,b+3)],[max(cl[max(0,a-3)],9.5),max(cl[min(len(z)-1,b+3)],9.5)])
    cl=np.maximum(cl,z);up=(cl-z>1.4)|rv
    for a,b in runs(ok):
        if b>a:tracks.append(np.c_[p[a:b+1],cl[a:b+1]])
    for a,b in runs(up&ok):
        a=max(0,a-1);b=min(len(p)-1,b+1);m=len(p[a:b+1])
        if any(d.contains(Point(p[(a+b)//2])) for d in DONE) or b-a<2:continue
        out.append(dict(k='rail',c='rail',n=q.get('n') or '',p=p[a:b+1],h=cl[a:b+1],l=np.full(m,2.),r=np.full(m,2.),pl=np.zeros(m),pr=np.zeros(m),lanes=0,one=0))
# the borough ends in mid-river: carry each deck that stops over the Thames straight on to the far bank and down to the street there
wet_=unary_union([river]).buffer(1);shapely.prepare(wet_)
for d in out:
    d['x']=[]
    for end in(0,1):
        q=lambda v:v if end else v[::-1]
        P=np.array(q(np.array(d['p'])));p=P[-1]
        if d['k']=='foot' or not wet_.contains(Point(p)):continue
        u=P[-1]-P[max(0,len(P)-6)];u=u/np.hypot(*u);n=0
        while n<90 and wet_.contains(Point(p+u*step*(n+1))):n+=1
        if n<6 and d['k']=='road' and q(np.array(d['h']))[-1]-raw([p])[0]<2.6: # it stops at the quay of this bank: only ease it down on to the street within 30 m
            E=np.array([p+u*step*(k+1) for k in range(6)]);zg=raw(E);h0=q(np.array(d['h']))[-1];h=np.maximum(zg+.02,[h0+(zg[-1]-h0)*(k+1)/6 for k in range(6)])
            for K,v in(('p',E),('h',h),*((K,np.full(6,q(np.array(d[K]))[-1])) for K in('l','r','pl','pr'))):d[K]=q(np.concatenate([q(np.array(d[K])),v]))
            if not end:
                for K in('inl','inr'):
                    if K in d:d[K]={i+6 for i in d[K]}
            print('landed',d['n'],[round(float(v),2) for v in h-zg]);continue
        m=n+(4 if d['k']=='rail' else 18);E=np.array([p+u*step*(k+1) for k in range(m)]);h0=q(np.array(d['h']))[-1];zb=5.2
        h=np.array([h0 if k<=n else (h0 if d['k']=='rail' else h0+(zb-h0)*min(1,(k-n)/(m-n-1))) for k in range(m)])
        for K,v in(('p',E),('h',h),*((K,np.full(m,q(np.array(d[K]))[-1])) for K in('l','r','pl','pr'))):d[K]=q(np.concatenate([q(np.array(d[K])),v]))
        if not end:
            for K in('inl','inr'):
                if K in d:d[K]={i+m for i in d[K]}
            d['x']=[]
        d['x'].append([0,m-1] if not end else [len(d['p'])-m-1,len(d['p'])-2]);print('carried on',d['n'],m)
# the middle rails of tracks that cross with them
for t in list(tracks):
    for end in(0,1):
        a=t if end else t[::-1];p=a[-1,:2]
        if not wet_.contains(Point(p)) or len(a)<7:continue
        u=p-a[-6,:2];u=u/np.hypot(*u);n=0
        while n<90 and wet_.contains(Point(p+u*step*(n+1))):n+=1
        tracks.append(np.array([[*(p+u*step*k),a[-1,2]] for k in range(n+4)]))
rd=lambda a,n=2:[round(float(v),n) for v in a]
for d in out:d.pop('g',None);d['il']=sorted(d.pop('inl',[]));d['ir']=sorted(d.pop('inr',[]));d['p']=[rd(p) for p in d['p']];[d.__setitem__(k,rd(d[k])) for k in('h','l','r','pl','pr')];d['z']=rd(raw(d['p']))
# decks measured from photographs: data/fix.json gives their widths, or null where the map has one that is not there
for n,v in FIX().get('deck',{}).items():
    for d in [d for d in out if d['n']==n]:
        if v is None:out.remove(d)
        elif len(v['l'])==len(d['p']):d.update(v)
        else:print('deck fix does not fit',n)
# one level for each sheet of water, from the low edge of its whole outline
lk=[]
for a,g in AR:
    if a['k']=='water' and g.area>40:
        for p in polys(g):lk.append([rd(p.representative_point().coords[0]),round(float(np.percentile(raw(np.array(p.exterior.segmentize(6).coords)),12))-.25,2),a['c'],round(p.area)])
json.dump(dict(decks=out,cut={i:[[rd(c) for c in l.coords] for l in v] for i,v in cut.items()},tracks=[[rd(p) for p in t] for t in tracks],water=lk),open('data/decks.json','w'))
print(len(out),collections.Counter(d['k'] for d in out),'cut',len(cut),'tracks',len(tracks),os.path.getsize('data/decks.json')//1024,'KB')
for d in out:
    if d['k']!='rail':print(d['k'],d['n'][:26],len(d['p']),'h',min(d['h']),max(d['h']),'rise',round(max(np.subtract(d['h'],d['z'])),1),'ends',round(d['h'][0]-d['z'][0],1),round(d['h'][-1]-d['z'][-1],1),'w',round(np.median(d['l'])+np.median(d['r']),1),'pave',round(max(d['pl']),1),round(max(d['pr']),1),d['p'][len(d['p'])//2])
print([w for w in lk if w[3]>900])
