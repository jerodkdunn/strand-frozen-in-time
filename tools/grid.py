# Cuts the borough into pieces round the two finished ones and writes a settings file for each -> tools/areas/t<col>_<row>.json.  python3 -I tools/grid.py
import os,sys,json,math
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)));os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from streets import *
from look import D
BD=Polygon(xy(L('boundary'))).buffer(0);DONE=[box(-560,-400,500,340),box(-620,-1310,130,-400)]
W=(-6500,-2940,812,3400);out=[]
def split(a,b,s):n=max(1,round((b-a)/s));return [(a+(b-a)*i/n,a+(b-a)*(i+1)/n) for i in range(n)]
rows=[]
for y in split(W[1],-1310,540):rows.append((y,[(W[0],W[2])]))
for y in split(-1310,-400,455):rows.append((y,[(W[0],-620),(130,W[2])]))
for y in split(-400,340,370):rows.append((y,[(W[0],-560),(500,W[2])]))
for y in split(340,W[3],510):rows.append((y,[(W[0],W[2])]))
for r,(y,xs) in enumerate(rows):
    for a,b in xs:
        for x in split(a,b,540 if b-a>700 else 320):
            q=box(x[0],y[0],x[1],y[1]);g=q.intersection(BD)
            if g.area<2500:continue
            u=g.buffer(18).intersection(q).bounds
            out.append((r,[round(v) for v in u],g))
# slivers join the neighbour they share a whole side with
def area(b):return (b[2]-b[0])*(b[3]-b[1])
ch=True
while ch:
    ch=False
    for i,(r,b,g) in enumerate(out):
        if g.area>26000:continue
        best=None
        for j,(r2,c,h) in enumerate(out):
            if i==j:continue
            touch=(abs(b[0]-c[2])<3 or abs(b[2]-c[0])<3) and min(b[3],c[3])-max(b[1],c[1])>.5*(b[3]-b[1]) or (abs(b[1]-c[3])<3 or abs(b[3]-c[1])<3) and min(b[2],c[2])-max(b[0],c[0])>.5*(b[2]-b[0])
            if not touch:continue
            u=[min(b[0],c[0]),min(b[1],c[1]),max(b[2],c[2]),max(b[3],c[3])]
            if any(box(*u).intersection(box(*o[1])).area>1 for k,o in enumerate(out) if k not in(i,j)) or any(box(*u).intersection(d).area>1 for d in DONE):continue
            w=area(u)-area(b)-area(c)
            if (u[2]-u[0]<=700 and u[3]-u[1]<=700) and (best is None or w<best[0]):best=(w,j,u)
        if best:
            j=best[1];out[j]=(out[j][0],best[2],out[j][2].union(g));del out[i];ch=True;break
def label(g):
    c=g.centroid;return min(D,key=lambda d:math.hypot(d[1]-c.x,d[2]-c.y)/d[3])[0].replace('St Jamess',"St James's").replace('St Johns',"St John's").replace('Regents',"Regent's")
old=[f for f in os.listdir('tools/areas') if f.startswith('t') and f[1:2].isdigit()]
OV=json.load(open('tools/tiles.json')) if os.path.exists('tools/tiles.json') else {}
cnt={}
for r,b,g in out:
    n=f't{r}_{cnt.setdefault(r,0)}';cnt[r]+=1
    json.dump({'label':label(g),'box':b,'tile':1,'people':int(60+g.area/1500),'seed':7+r*31+cnt[r],**OV.get(n,{})},open(f'tools/areas/{n}.json','w'))
    if f'{n}.json' in old:old.remove(f'{n}.json')
print(len(out),'pieces',round(sum(area(o[1]) for o in out)/1e6,2),'km2; left over files',old)
miss=BD.difference(unary_union([box(*o[1]) for o in out]+DONE));print('not covered m2',round(miss.area),[ (round(p.centroid.x),round(p.centroid.y),round(p.area)) for p in polys(miss)][:12])
if __name__=='__main__' and len(sys.argv)>1:
    import matplotlib;matplotlib.use('Agg');import matplotlib.pyplot as plt
    f,ax=plt.subplots(figsize=(13,12));ax.plot(*BD.exterior.xy,'r')
    for (r,b,g),n in zip(out,[k for k in range(len(out))]):ax.plot([b[0],b[2],b[2],b[0],b[0]],[b[1],b[1],b[3],b[3],b[1]],'b',lw=.6);ax.text((b[0]+b[2])/2,(b[1]+b[3])/2,label(g)[:12],fontsize=6,ha='center')
    ax.set_aspect('equal');plt.tight_layout();plt.savefig(sys.argv[1],dpi=80)
