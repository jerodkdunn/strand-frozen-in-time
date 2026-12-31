"""Where a later piece of the city brings a street past the first piece's edge, the first piece's walls there become street fronts.
python3 tools/join.py  (after prep; safe to run again)"""
import json
C=json.load(open('dist/core.json'));D=json.load(open('data/area_whitehall.json'))
def un(p):return [(p[i]/100,p[i+1]/100) for i in range(0,len(p),2)]
def ins(p,x,y):
    c=False
    for i in range(len(p)):
        a,b=p[i],p[i-1]
        if (a[1]>y)!=(b[1]>y) and x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0]:c=not c
    return c
road=[[un(z) for z in r] for r in D['road']+C['road']];bb=[(min(p[0] for p in r[0]),min(p[1] for p in r[0]),max(p[0] for p in r[0]),max(p[1] for p in r[0])) for r in road]
def onroad(x,y):return any(b[0]<=x<=b[2] and b[1]<=y<=b[3] and ins(r[0],x,y) and not any(ins(h,x,y) for h in r[1:]) for r,b in zip(road,bb))
B=[un(b['p']) for b in C['b']]+[un(b['p']) for b in D['b']]
def built(x,y):return any(min(p[0] for p in q)<=x<=max(p[0] for p in q) and min(p[1] for p in q)<=y<=max(p[1] for p in q) and ins(q,x,y) for q in N)
n=0
for b in C['b']:
    p=un(b['p']);cy=min(q[1] for q in p)
    if cy>-318:continue
    N=[q for q in B if abs(q[0][0]-p[0][0])<90 and abs(q[0][1]-p[0][1])<90]
    for i in range(len(p)):
        a,c=p[i],p[(i+1)%len(p)];dx,dy=c[0]-a[0],c[1]-a[1];l=(dx*dx+dy*dy)**.5
        if b['e'][i]!=1 or l<2.2 or (a[1]+c[1])/2>-318:continue
        nx,ny=dy/l,-dx/l;mx,my=(a[0]+c[0])/2,(a[1]+c[1])/2;ok=False
        for d in range(1,15):
            x,y=mx+nx*d,my+ny*d
            if built(x,y):break
            if onroad(x,y):ok=True;break
        if ok:b['e'][i]=2;n+=1;print(b['i'],i,round(l,1),round(mx),round(my))
json.dump(C,open('dist/core.json','w'),separators=(',',':'));print(n,'walls became street fronts')
