# First piece: stretches where the photo reading ran the road over a pavement get their pavement back. Kerb lines measured from matched photographs; elsewhere a least width beside the houses. Run after lines_core.py.
import json,os,sys;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from streets import *
os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
import mapbox_earcut as earcut
D=json.load(open('dist/core.json'));u=lambda p:[(p[i]/100,p[i+1]/100) for i in range(0,len(p),2)];r_=lambda c:[int(round(float(v)*100)) for p in c for v in p]
solid=unary_union([Polygon(u(b['p'])).buffer(0) for b in D['b']])
# St Martin's Lane, west side: north of the Coliseum, and beside it
K1=[(-318.3,178),(-317.1,169),(-315.3,160),(-313.7,152),(-312.7,145),(-311.9,136),(-310.9,129),(-309.8,122),(-308.7,113),(-306.6,103),(-304.6,94),(-302.9,86)]
K2=[(-304.0,-6),(-303.7,8),(-303.5,20),(-303.4,31)]
Z=[Polygon([*K1,(-330,86),(-330,178)]),Polygon([*K2,(-318,31),(-318,-6)])]
for x0,y0,x1,y1,w in((-250,-34,-228,-16,1.9),(-10,2,10,14,2.0),(-381,305,-362,327,1.0),(-420,320,-381,330,1.6),(-155,-112,-132,-92,2.2),(-42,-38,-22,-20,.9)):Z.append(solid.buffer(w).intersection(box(x0,y0,x1,y1)))
# and wherever a wall set right by the laser survey now stands over the kerb: a narrow pavement in front of it
R0=unary_union([Polygon(u(q[0]),[u(h) for h in q[1:]]).buffer(0) for q in D['road']])
for b in D['b']:
    g=Polygon(u(b['p'])).buffer(0)
    if g.intersection(R0).area>.9:Z.append(g.buffer(1.1).intersection(g.intersection(R0).buffer(6)))
Z=unary_union(Z)
R=unary_union([Polygon(u(q[0]),[u(h) for h in q[1:]]).buffer(0) for q in D['road']]);N=R.difference(Z);N=N.buffer(-.5).buffer(.5).union(N.difference(Z.buffer(3))).buffer(.02).buffer(-.02);P=[g for g in polys(N) if g.area>14];N=unary_union(P);cut=R.difference(N).intersection(Z.buffer(3))
D['road']=[[r_(r.coords) for r in [g.exterior,*[h for h in g.interiors if Polygon(h).area>.3]]] for g in P]
V,I=D['g']['v'],D['g']['i'];J=[];mp={};c=cut.buffer(.01);n=0;ma=0
def vid(x,y,m):
    k=(int(round(x*100)),int(round(y*100)),m)
    if k not in mp:mp[k]=len(V)//3;V.extend(k)
    return mp[k]
for k in range(0,len(I),3):
    t=I[k:k+3];m=V[t[0]*3+2];T=Polygon([(V[i*3]/100,V[i*3+1]/100) for i in t])
    if m!=1 or not T.intersects(c):J+=t;continue
    n+=1
    for g,kind in((T.difference(c),1),(T.intersection(c),0)):
        for p in polys(g):
            if p.area<.003:continue
            if kind==0:ma+=p.area
            v=np.array(p.exterior.coords[:-1]);e=[len(v)]
            for h in p.interiors:w=np.array(h.coords[:-1]);v=np.vstack([v,w]);e.append(len(v))
            t3=earcut.triangulate_float64(v,np.array(e,dtype=np.uint32))
            for a in range(0,len(t3),3):
                q=[v[j] for j in t3[a:a+3]];ar=(q[1][0]-q[0][0])*(q[2][1]-q[0][1])-(q[1][1]-q[0][1])*(q[2][0]-q[0][0])
                if abs(ar)>1e-4:z=[vid(*s,kind) for s in q];J+=z if ar>0 else z[::-1]
D['g']['i']=J
# paint left on the pavement goes
mk=[]
for t,l in D['mk']:
    L=LineString(u(l)) if len(l)>=4 else None
    if L is None or not L.intersects(cut):mk.append([t,l]);continue
    for s in lines(L.difference(cut.buffer(.15))):
        if s.length>.5:mk.append([t,r_(s.coords)])
D['mk']=mk
json.dump(D,open('dist/core.json','w'),separators=(',',':'),ensure_ascii=False);print('pavement given back',round(ma),'m2 in',n,'triangles; road',round(R.area),'->',round(N.area))
