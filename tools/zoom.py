import sys;sys.path.insert(0,'tools')
from geo import *
import matplotlib;matplotlib.use('Agg');import matplotlib.pyplot as plt
b=load('city');r=load('roads');inf=load('infra');lu=load('landuse');land=load('land');pt=load('parts')
box=shapely.box(-520,-260,480,330)
b=b[[g.intersects(box) for g in b.g]].reset_index(drop=True)
C={'street_lamp':'orange','bollard':'k','kerb':'m','traffic_signals':'r','bench':'brown','bus_stop':'c','artwork':'lime','fence':'gray','wall':'gray','crossing':'pink','post_box':'red','fountain':'blue'}
for name,(x0,y0,x1,y1) in dict(a=(190,130,480,330),b=(-10,20,260,200),c=(-250,-130,50,60),d=(-480,-260,-180,-20),e=(-190,90,160,330)).items():
    fig,ax=plt.subplots(figsize=(20,20*(y1-y0)/(x1-x0)))
    q=shapely.box(x0,y0,x1,y1)
    for _,x in lu.iterrows():
        if x.g.intersects(q) and x.g.geom_type=='Polygon':
            ax.fill(*x.g.exterior.xy,fc={'grass':'#bfb','pedestrian':'#eee','plaza':'#eef'}.get(x['class'],'none'),ec='#8c8',lw=.5)
    for i,x in b.iterrows():
        if not x.g.intersects(q):continue
        for p in (x.g.geoms if x.g.geom_type=='MultiPolygon' else [x.g]): ax.fill(*p.exterior.xy,fc='#e8d8c0',ec='k',lw=.8)
        c=x.g.representative_point()
        if q.contains(c):ax.text(c.x,c.y,f"{i} {x.nm[:14]}\n{'' if pd.isna(x.height) else round(x.height,1)}/{'' if pd.isna(x.num_floors) else int(x.num_floors)}",fontsize=8,ha='center')
    for i,x in pt.iterrows():
        if x.g.intersects(q):
            for p in (x.g.geoms if x.g.geom_type=='MultiPolygon' else [x.g]): ax.plot(*p.exterior.xy,c='teal',lw=.5)
    for i,x in r.iterrows():
        if x.g.intersects(q) and x.subtype=='road':
            big=x['class'] in('primary','secondary','trunk','tertiary','residential','unclassified','service')
            ax.plot(*x.g.xy,lw=2 if big else .4,c='r' if big else 'b',alpha=.5)
    for i,x in inf.iterrows():
        if x['class'] in C and x.g.intersects(q):
            if x.g.geom_type=='Point': ax.plot(x.g.x,x.g.y,'o',ms=4,c=C[x['class']])
            elif x.g.geom_type=='LineString': ax.plot(*x.g.xy,c=C[x['class']],lw=1)
            elif x.g.geom_type=='Polygon': ax.plot(*x.g.exterior.xy,c=C[x['class']],lw=1)
    for i,x in land.iterrows():
        if x['class']=='tree' and x.g.intersects(q): ax.plot(x.g.x,x.g.y,'g*',ms=9)
    ax.set_xlim(x0,x1);ax.set_ylim(y0,y1);ax.set_aspect('equal');plt.tight_layout();plt.savefig(f'/tmp/z_{name}.png',dpi=85);plt.close()
d=r[[g.intersects(box) for g in r.g]];print(d[['nm','class','subclass']][d.subtype=='road'].drop_duplicates().to_string())
