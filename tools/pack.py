"""pack.py outdir offset ovt_dir laser_dir x0 y0 x1 y1 : the base data of a district beyond the borough, in the layout the borough's own pack has, so area.py can lay it out.
Streets, outlines, areas and furniture from the open map (Overture, tools/fetch3.py); heights, roofs, ground and unlisted trees from the national laser survey (1 m surface and terrain models)."""
import sys,os;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import json,math,gzip,base64,re,numpy as np,shapely,pyarrow.parquet as pq
from shapely.geometry import *
from shapely.ops import unary_union,substring
from scipy.ndimage import gaussian_filter,maximum_filter,median_filter,map_coordinates,distance_transform_edt
O,OFF,OV,LD=sys.argv[1],int(sys.argv[2]),sys.argv[3],sys.argv[4];X0,Y0,X1,Y1=map(float,sys.argv[5:9]);PAD=60;R=box(X0-PAD,Y0-PAD,X1+PAD,Y1+PAD)
LAT0,LON0=51.5098,-0.1226;KX=111320*math.cos(math.radians(LAT0))*1.0006;KY=111250
TO=lambda g:shapely.transform(shapely.force_2d(g),lambda a:(a-[LON0,LAT0])*[KX,KY])
# ---- laser grids: survey/surface, looked up where each point truly is
def grid(k,x,y):
    from frame import gap;import laser;a,b=gap(x,y);return (laser.ground if k=='dtm' else laser.surface)(x+a,y+b)
gx=np.arange(X0-PAD-40,X1+PAD+41,1.0);gy=np.arange(Y0-PAD-40,Y1+PAD+41,1.0);GX,GY=np.meshgrid(gx,gy)
def fill(a):
    b=np.isnan(a)
    if not b.any():return a
    i=distance_transform_edt(b,return_distances=False,return_indices=True);return a[tuple(i)]
dt=grid('dtm',GX,GY);ds=grid('dsm',GX,GY)
def cloud():
    # where no survey grid is at hand: the ground and the tops from loose laser points (x,y,z,tree), *_laser.npy
    from scipy.ndimage import grey_opening
    F=[np.load(f'{LD}/{f}') for f in sorted(os.listdir(LD)) if f.endswith('_laser.npy')]
    if not F:return None
    P=np.concatenate(F);i=np.round(P[:,0]-gx[0]).astype(int);j=np.round(P[:,1]-gy[0]).astype(int);m=(i>=0)&(i<len(gx))&(j>=0)&(j<len(gy));i,j,z=i[m],j[m],P[m,2]
    hi=np.full(GX.shape,-99.);lo=np.full(GX.shape,999.);np.maximum.at(hi,(j,i),z);np.minimum.at(lo,(j,i),z);hi[hi<-90]=np.nan;lo[lo>900]=np.nan
    near=distance_transform_edt(np.isnan(hi))
    B=[TO(shapely.from_wkb(r['geometry'])) for r in pq.read_table(f'{OV}/city.parquet',columns=['geometry']).to_pylist()];B=unary_union([b.buffer(1.3) for b in B if b.intersects(R)])
    BR=unary_union([TO(shapely.from_wkb(r['geometry'])).buffer(13 if r['class'] in('primary','trunk','secondary','tertiary') else 4) for r in pq.read_table(f'{OV}/roads.parquet').to_pylist() if any((q.get('value') or 0)>0 for q in(r.get('level_rules') or []))])
    no=shapely.contains_xy(shapely.prepared.prep(unary_union([B,BR])).context,GX,GY);g=np.where(no,np.nan,lo);f=fill(g)
    for w,t in((5,.5),(9,.8),(17,1.3),(31,2)):
        o=grey_opening(f,w);g=np.where(f-o>t,np.nan,g);f=fill(g)
    # far from any point the nearest reading is carried on, ever smoother
    d=distance_transform_edt(np.isnan(g));o=f.copy()
    for a,sg in((2,1.5),(6,4),(20,12),(60,35)):o=np.where(d>a,gaussian_filter(f,sg),o)
    return gaussian_filter(o,.7),np.where(near<2.5,fill(hi),np.nan),no
CL=cloud() if np.isnan(dt).any() else None
if CL is not None:dt=np.where(np.isnan(dt),CL[0],dt);ds=np.where(np.isnan(ds),CL[1],ds)
if CL is not None and os.path.exists(f'{LD}/ground4.json'): # the borough's own 4 m ground reaches here
    q=json.load(open(f'{LD}/ground4.json'));g=np.frombuffer(gzip.decompress(base64.b64decode(q['data'])),'<i2').reshape(q['ny'],q['nx'])/100.;u=(GX-q['x0'])/q['step'];v=(GY-q['y0'])/q['step'];m=map_coordinates(g,[v,u],order=1,mode='nearest');i=(u<q['nx']-1)&(v<q['ny']-1)&(u>=0)&(v>=0);d0=dt.copy();dt=np.where(i,m,dt)
dt=fill(dt);KN=~np.isnan(ds);ds=np.where(np.isnan(ds),dt,ds);nh=ds-dt
at=lambda A,x,y:float(A[int(np.clip(round(y-gy[0]),0,len(gy)-1)),int(np.clip(round(x-gx[0]),0,len(gx)-1))])
r1=lambda v:round(float(v),1);r2=lambda v:round(float(v),2)
ring=lambda c,d=2:[round(float(v),d) for p in c for v in p]
os.makedirs(O,exist_ok=True);
from frame import gap
import laser
# what is read from the open map is turned into metres by a plain multiplication (TO); the project's own frame differs from that by a few metres this far out, so everything is moved into it as it is written
def mv(v):
    if v and isinstance(v[0],(int,float)):
        a=np.array(v,float).reshape(-1,2);q=np.c_[gap(a[:,0],a[:,1])];return [round(float(c),2) for c in (a+q).ravel()]
    return [mv(u) for u in v]
def true(d,n=''):
    if n=='river':return mv(d)
    if n=='tree_rows':return [mv(t[:2])+t[2:] for t in d]
    if isinstance(d,dict):return {k:(mv(v) if k in('p','at') and isinstance(v,list) else true(v)) for k,v in d.items()}
    if isinstance(d,list):return [true(v) for v in d]
    return d
W=lambda n,d:json.dump(true(d,n),open(f'{O}/{n}.json','w'),separators=(',',':'),ensure_ascii=False)
def rd(n):
    for r in pq.read_table(f'{OV}/{n}.parquet').to_pylist():
        g=TO(shapely.from_wkb(r['geometry']))
        if g.intersects(R):yield r,g,((r.get('names') or {}).get('primary') if r.get('names') else None)
def put(d,**k):
    for a,b in k.items():
        if b is not None and b!='' and b!=[]:d[a]=b
    return d
polys=lambda g:[g] if g.geom_type=='Polygon' else [p for q in getattr(g,'geoms',[]) for p in polys(q)]
lins=lambda g:[g] if g.geom_type=='LineString' else [p for q in getattr(g,'geoms',[]) for p in lins(q)]
FIX=json.load(open(f'{O}/shift.json')) if os.path.exists(f'{O}/shift.json') else [] # [[outline], dx, dy]: blocks the open map has misplaced
IDS=json.load(open(f'{O}/idshift.json')) if os.path.exists(f'{O}/idshift.json') else {} # single outlines set right against the laser: first eight letters of the map's id -> move
def shift(g,i=''):
    d=IDS.get(i[:8])
    if d:return shapely.transform(g,lambda a:a+d)
    for p,dx,dy in FIX:
        if Polygon(p).contains(g.representative_point()):return shapely.transform(g,lambda a:a+[dx,dy])
    return g
# ---- ground, 4 m
nx,ny=int((X1-X0+2*PAD+80)//4)+1,int((Y1-Y0+2*PAD+80)//4)+1;x0,y0=X0-PAD-40,Y0-PAD-40;g4=gaussian_filter(median_filter(fill(laser.ground(GX,GY)),5),1.2)[::4,::4][:ny,:nx] # read where the grid truly stands
W('ground',dict(x0=x0,y0=y0,step=4,nx=g4.shape[1],ny=g4.shape[0],data=base64.b64encode(gzip.compress(np.round(g4*100).astype('<i2').tobytes())).decode()))
# ---- buildings
gr=np.hypot(*np.gradient(gaussian_filter(ds,.6)))
def meas(d,g):
    a,b,c,e=g.bounds;i0,i1=max(0,int(a-gx[0])),min(len(gx),int(c-gx[0])+2);j0,j1=max(0,int(b-gy[0])),min(len(gy),int(e-gy[0])+2)
    X,Y=GX[j0:j1,i0:i1],GY[j0:j1,i0:i1];D,S,Q=dt[j0:j1,i0:i1],ds[j0:j1,i0:i1],gr[j0:j1,i0:i1]
    rg=g.buffer(2.5).exterior if g.buffer(2.5).geom_type=='Polygon' else g.exterior;P=[rg.interpolate(t).coords[0] for t in np.arange(0,rg.length,3)];G=[at(dt,*p) for p in P] or [float(np.median(D))];gd=float(np.median(G));d['g']=r1(gd)
    k=g.buffer(-.9);m=shapely.contains_xy(k if k.area>6 else g,X,Y)
    if m.sum()<4 or KN[j0:j1,i0:i1][m].mean()<.5:return d
    z=S[m]-gd;d['_gl']=float((z<1.5).mean())
    if np.percentile(z,70)<2:d['flat_in_lidar']=1;return d
    z=z[z>1.5];d['h'],d['low'],d['top']=r1(np.percentile(z,50)),r1(np.percentile(z,18)),r1(np.percentile(z,96))
    k=g.buffer(-2);m=shapely.contains_xy(k,X,Y)
    if m.sum()>8:s=math.degrees(math.atan(float(np.median(Q[m]))));d['slope']=round(s);d['roof']='pitched' if s>18 else 'flat' if s<9 else 'mixed'
    return d
OK=dict(osm_height='height',osm_num_floors='num_floors',osm_class='class',osm_roof_shape='roof_shape',osm_roof_material='roof_material',osm_facade_material='facade_material',osm_roof_color='roof_color',osm_facade_color='facade_color',osm_min_height='min_height',osm_roof_height='roof_height')
B=[];PT={}
for r,g,n in rd('parts'):
    if not r.get('is_underground'):PT.setdefault(r['building_id'],[]).append((r,shift(g,r['id'])))
for r,g,n in rd('city'):
    if r.get('is_underground') or (r.get('level') or 0)<0:continue
    g=shift(g,r['id'])
    for p in polys(g):
        if p.area<6:continue
        d=put(dict(id=r['id']),n=n);d['p']=[ring(p.exterior.coords[:-1])]+[ring(h.coords[:-1]) for h in p.interiors];meas(d,p);put(d,**{a:r.get(b) for a,b in OK.items()});ps=PT.get(r['id'],[])
        if ps:d['parts_cover']=r2(min(1,unary_union([q for _,q in ps]).intersection(p).area/p.area))
        if 'h' not in d and not d.get('flat_in_lidar'):
            z=r.get('height') or (r.get('num_floors') or 0)*3.5
            if z:d['h']=d['low']=d['top']=r1(z)
        # the survey's light goes through glass towers and reads the ground inside them: there the open map's height stands
        z=r.get('height') or (r.get('num_floors') or 0)*3.5
        if d.pop('_gl',0)>.2 and z>25 and z>1.3*(d.get('top') or 0):d['h']=d['low']=d['top']=r1(z);d['glass']=1;d.pop('flat_in_lidar',0)
        B.append(d)
ids={q['id'] for q in B}
for k,ps in PT.items():
    if k not in ids:continue
    for r,g in ps:
        for p in polys(g):
            if p.area<3:continue
            d=dict(id=r['id'],part_of=k,p=[ring(p.exterior.coords[:-1])]+[ring(h.coords[:-1]) for h in p.interiors]);meas(d,p);d.pop('_gl',0);z=r.get('height') or (r.get('num_floors') or 0)*3.5;d.update(dict.fromkeys(('h','low','top'),r1(z)) if z and 'h' not in d else {});B.append(put(d,**{a:r.get(b) for a,b in OK.items()}))
W('buildings',B);SOL=unary_union([Polygon(np.array(q['p'][0]).reshape(-1,2)).buffer(0) for q in B if not q.get('part_of')])
# ---- streets: a length changes where it rises onto a bridge or goes under
S=[]
for r,g,n in rd('roads'):
    cut={0.,1.};lv=r.get('level_rules') or [];fl=(r.get('road_flags') or [])+(r.get('rail_flags') or [])
    for q in lv+fl:
        if q.get('between'):cut|=set(q['between'])
    cut=sorted(cut)
    for a,b in zip(cut,cut[1:]):
        if b-a<1e-6:continue
        m=(a+b)/2;on=lambda q:not q.get('between') or q['between'][0]<=m<=q['between'][1];s=substring(g,a,b,normalized=True)
        if s.length<.3:continue
        for l in lins(s.intersection(R)):
            d=put(dict(t=r['subtype'],c=r.get('class')),sub=r.get('subclass'),n=n,level=next((q['value'] for q in lv if on(q) and q['value']),None),flags=sorted({v for q in fl if on(q) for v in(q.get('values') or [])}),surface=next((q['value'] for q in(r.get('road_surface') or []) if on(q)),None),width=next((q['value'] for q in(r.get('width_rules') or []) if on(q)),None));d['p']=ring(l.coords);S.append(d)
W('streets',S);W('roads',[])
# ---- areas, lines, single things
A=[]
for f,k in(('landuse','land_use'),('land','land'),('water','water')):
    for r,g,n in rd(f):
        if r['class'] in('land','archipelago','island') or g.area>6e6 and r['class']!='river':continue
        for p in polys(shift(g).intersection(R.buffer(400))):
            if p.area>4:A.append(put(dict(c=r['class'],k=k),n=n)|dict(p=[ring(p.exterior.coords,1)]+[ring(h.coords,1) for h in p.interiors]))
W('areas',A)
RV=unary_union([Polygon(np.array(q['p'][0]).reshape(-1,2),[np.array(h).reshape(-1,2) for h in q['p'][1:]]).buffer(0) for q in A if q['k']=='water' and q['c'] in('river','water') and (q.get('n')=='River Thames' or q['c']=='river')]);W('river',[[ring(p.exterior.coords)]+[ring(h.coords) for h in p.interiors] for p in polys(RV) if p.area>5000])
E=[];F={}
for r,g,n in rd('infra'):
    c=r['class'];tg=dict(r.get('source_tags') or []);g=shift(g);h=r.get('height')
    if g.geom_type=='Point':F.setdefault(c,[]).append(put(dict(at=[r2(g.x),r2(g.y)],g=r1(at(dt,g.x,g.y))),n=n,**{k:tg.get(k) for k in('barrier','artwork_type','material','ref','colour','bollard','backrest')}))
    elif c in('fence','wall','kerb','retaining_wall','hedge','gate','guard_rail','platform','bridge','pier','city_wall'):
        for l in(lins(g) or [LineString(p.exterior) for p in polys(g)]):E.append(put(dict(c={'city_wall':'wall'}.get(c,c)),n=n,h=h,material=tg.get('material'),fence_type=tg.get('fence_type'))|dict(p=ring(l.coords)))
    elif polys(g):q=g.centroid;F.setdefault(c,[]).append(put(dict(at=[r2(q.x),r2(q.y)],g=r1(at(dt,q.x,q.y))),n=n))
W('edges',E);W('furniture',F)
# ---- cycling: TfL's own survey of every lane, stop line and raised crossing (Cycling Infrastructure Database, Open Government Licence)
CY=os.environ.get('CYC','/tmp/s/lon/cyc')
if os.path.isdir(CY):
    def cy(n):
        for f in json.load(open(f'{CY}/{n}.json'))['features']:
            if not f.get('geometry'):continue
            g=TO(shapely.from_geojson(json.dumps(f['geometry'])))
            if g.intersects(R):
                for l in(getattr(g,'geoms',None) or [g]):yield l,f['properties']
    LA=[];yes=lambda p,*k:any(p.get(q)=='TRUE' for q in k)
    for g,p in cy('cycle_lane_track'):
        c=yes(p,'CLT_CARR')
        t=('segregated' if yes(p,'CLT_SEGREG') else 'partly segregated' if yes(p,'CLT_PARSEG') else 'mandatory lane' if yes(p,'CLT_MANDAT') else 'advisory lane' if yes(p,'CLT_ADVIS') else 'shared bus lane' if yes(p,'CLT_SHARED') else 'other on-road') if c else 'off-road, separate' if yes(p,'CLT_PARSEG','CLT_SEGREG') else 'off-road, shared'
        LA.append(put(dict(type=t,p=ring(g.coords,1),surveyed=(p.get('SVDATE') or '')[:7]),two_way=1 if yes(p,'CLT_BIDIRE') else None,contraflow=1 if yes(p,'CLT_CONTRA') else None,priority_at_side_roads=1 if yes(p,'CLT_PRIORI') else None,in_park=1 if yes(p,'CLT_PARKR') else None,by_water=1 if yes(p,'CLT_WATERR') else None,colour=None if (p.get('CLT_COLOUR') or 'NONE')=='NONE' else p['CLT_COLOUR'].lower()))
    TC=[]
    for g,p in cy('traffic_calming'):TC.append(dict(at=[r1(g.centroid.x),r1(g.centroid.y)],**{b:1 for a,b in(('TRF_RAISED','raised_table'),('TRF_ENTRY','raised_side_road'),('TRF_CUSHI','cushion'),('TRF_HUMP','hump'),('TRF_SINUSO','smooth_profile'),('TRF_BARIER','barrier'),('TRF_NAROW','narrowing')) if p.get(a)=='TRUE'}))
    W('cycling',dict(lanes_tfl=LA,advanced_stop_lines=[dict(p=ring(g.coords,1)) for g,p in cy('advanced_stop_line') if g.geom_type=='LineString'],cycle_crossings=[put(dict(p=ring(g.coords,1)),signals=1 if yes(p,'CRS_SIGNAL') else None,separate_from_walkers=1 if yes(p,'CRS_SEGREG') else None) for g,p in cy('crossing') if g.geom_type=='LineString'],traffic_calming=TC,cycle_signals=[dict(at=[r1(g.x),r1(g.y)]) for g,p in cy('signal') if g.geom_type=='Point'],cycle_parking=[put(dict(at=[r1(g.centroid.x),r1(g.centroid.y)]),spaces=p.get('PRK_CPT')) for g,p in cy('cycle_parking')]))
    print('cycling',len(LA),'lanes',len(TC),'calming')
else:W('cycling',dict(lanes_tfl=[],advanced_stop_lines=[],cycle_crossings=[],traffic_calming=[],cycle_signals=[],cycle_parking=[]))
if not os.path.exists(f'{O}/paving.json'):W('paving',dict(ids={},sett=[],paving_stones=[],asphalt=[]))
PL=[]
for r,g,n in rd('places'):
    if r.get('operating_status') not in(None,'open') or not n:continue
    c=(r.get('categories') or {}).get('primary') or r.get('basic_category');a=((r.get('addresses') or [{}])[0] or {});PL.append(put(dict(n=n,c=c,at=[r1(g.x),r1(g.y)]),a=a.get('freeform'),pc=(a.get('postcode') or '')[:5],conf=r2(r.get('confidence') or 0)))
W('places',PL)
# ---- trees: those on the map, then crowns the laser sees clear of every building, bridge and mast
TM=[(r2(g.x),r2(g.y)) for r,g,n in rd('land') if r['class']=='tree' and g.geom_type=='Point'];MM=MultiPoint(TM) if TM else Point(1e9,1e9)
bad=shapely.contains_xy(shapely.prepared.prep(unary_union([SOL.buffer(1.8),RV.buffer(-1.5)]+[LineString(np.array(q['p']).reshape(-1,2)).buffer(9) for q in S if q.get('level',0)>0 and len(q['p'])>3])).context,GX,GY)
sm=gaussian_filter(np.where(bad,0,np.clip(nh,0,40)),1.1);rough=gaussian_filter((ds-gaussian_filter(ds,1.5))**2,2)**.5;pk=(sm==maximum_filter(sm,7))&(sm>3.6)&(rough>.35)&~bad
LT=[(GX[j,i],GY[j,i],float(nh[max(0,j-1):j+2,max(0,i-1):i+2].max())) for j,i in np.argwhere(pk)];rn=lambda x,y:abs(math.sin(x*12.9898+y*78.233)*43758.5453)%1
T_=[]
for x,y in TM:
    h=float(nh[max(0,int(y-gy[0])-2):int(y-gy[0])+3,max(0,int(x-gx[0])-2):int(x-gx[0])+3].max());r=rn(x,y);h=h if 3<h<34 else 7+5*r;k=0 if h>16 else 4 if r<.5 else 3;T_.append([x,y,k,r1(max(3,h*(.62+.2*r))),r1(h),1])
P0=[t[:2] for t in T_]
for x,y,h in sorted(LT,key=lambda t:-t[2]):
    if any((x-a)**2+(y-b)**2<(4.2+.12*h)**2 for a,b in P0) or h>34:continue
    r=rn(x,y);P0.append([x,y]);T_.append([r2(x),r2(y),0 if h>17 else 4 if r<.45 else 3 if r<.7 else 6 if h<9 else 5,r1(max(2.6,h*(.55+.2*r))),r1(h),0])
W('tree_rows',T_);W('meta',dict(off=OFF,measured=round(float(KN.mean()),2),box=[X0,Y0,X1,Y1]))
print('buildings',len(B),'with height',sum('h' in q for q in B),'streets',len(S),'areas',len(A),'edges',len(E),'furniture',sum(map(len,F.values())),'places',len(PL),'trees',len(TM),'+',len(T_)-len(TM),'ground',g4.min(),g4.max())
