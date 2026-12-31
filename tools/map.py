import sys;sys.path.insert(0,'tools')
from geo import *
import matplotlib;matplotlib.use('Agg');import matplotlib.pyplot as plt
b=load('city');r=load('roads')
box=shapely.box(-520,-260,480,330)
b=b[[g.intersects(box) for g in b.g]].reset_index(drop=True)
fig,ax=plt.subplots(figsize=(26,16))
for i,x in b.iterrows():
    for p in (x.g.geoms if x.g.geom_type=='MultiPolygon' else [x.g]):
        ax.fill(*p.exterior.xy,fc='#e8d8c0' if not x.has_parts else '#c0d8e8',ec='k',lw=.4)
    c=x.g.representative_point()
    if box.contains(c): ax.text(c.x,c.y,f"{i} {(x.nm or '')[:18]}\n{'' if pd.isna(x.height) else round(x.height,1)}/{'' if pd.isna(x.num_floors) else int(x.num_floors)}",fontsize=4.5,ha='center')
for i,x in r.iterrows():
    if x.subtype=='road' and x.g.intersects(box):
        ax.plot(*x.g.xy,lw={'primary':2,'secondary':2,'trunk':2}.get(x['class'],.5),c='r' if x['class'] in('primary','secondary','trunk','tertiary') else 'b',alpha=.5)
ax.set_xlim(-520,480);ax.set_ylim(-260,330);ax.set_aspect('equal');plt.tight_layout();plt.savefig('/tmp/map.png',dpi=110)
b.drop(columns=['g','geometry']).to_pickle('/tmp/core.pkl')
print(len(b),b.height.notna().sum(),b.num_floors.notna().sum())
print(b[b.nm!=""][['nm','height','num_floors','has_parts','roof_shape','facade_material','facade_color']].to_string())
