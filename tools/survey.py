# What the street photographs show of the ground: kerbs, painted lines and signs, covers, posts and bins (data/survey.json, made by tools/photo/*.py from Mapillary's picture outlines, CC BY-SA 4.0).
import json,math,numpy as np,shapely
from shapely.geometry import *
from shapely.ops import unary_union
from shapely.strtree import STRtree
from streets import lines,polys
import paint
U=lambda h:np.array([math.sin(math.radians(h)),math.cos(math.radians(h))])
class Survey:
    def __init__(s,REG):
        S=json.load(open('data/survey.json'));x0,y0,x1,y1=REG.bounds;s.REG=REG;R=box(x0-12,y0-12,x1+12,y1+12);b=(x0-12,y0-12,x1+12,y1+12)
        def area(k):
            o=[]
            for p in S[k]:
                a=np.array(p[0]);
                if a[:,0].max()<b[0] or a[:,0].min()>b[2] or a[:,1].max()<b[1] or a[:,1].min()>b[3]:continue
                g=shapely.clip_by_rect(Polygon(p[0],p[1:]).buffer(0),*b)
                if not g.is_empty:o.append(g.buffer(.002))
            return unary_union(o+[Polygon()])
        s.road=area('road');s.seen=area('seen');inb=lambda q:x0-4<q[0]<x1+4 and y0-4<q[1]<y1+4
        s.pt={k:[q for q in S[k] if inb(q)] for k in S if k not in('road','seen','kerb','white')}
        s.near=STRtree([LineString(c) for _,c,*_ in S['white'] if any(inb(p) for p in c)]);s.kerb=[(n,LineString(c),(e or [3])[0]) for n,c,*e in S['kerb'] if any(inb(p) for p in c)];s.white=[(n,LineString(c),(e or [3])[0]) for n,c,*e in S['white'] if any(inb(p) for p in c)]
    def roads(s,rd,trk,C):
        r=s.road.intersection(s.REG).buffer(0)
        # where the reading runs the road right up to a house on a street that has pavements, the pavement comes back: 1.6 m, or what the map leaves
        mews=unary_union([g.buffer(7) for q,g in C.road if q.get('c') in('service','living_street','track') or any(w in (q.get('n') or '') for w in(' Mews',' Yard',' Court',' Passage',' Alley',' Row'))]+[Polygon()]).difference(unary_union([g.buffer(6) for q,g in C.road if q.get('c') in('primary','secondary','tertiary')]+[Polygon()]))
        z=unary_union([p for p in polys(r.difference(rd.buffer(.1)).intersection(C.solid.buffer(1.6)).difference(mews).buffer(-.2).buffer(.25)) if p.area>3]+[Polygon()]);z=z.difference(rd.buffer(.02))
        if not z.is_empty:k=r.difference(z);r=k.buffer(-.5).buffer(.5).union(k.difference(z.buffer(2))).buffer(.02).buffer(-.02);s.given=z.area;print('pavement given back',round(z.area),'m2')
        import dejog;r=dejog.smooth(r).intersection(s.REG).buffer(0)
        t=trk.intersection(r.buffer(.3)).buffer(0);r=r.difference(t.buffer(.02)).buffer(0) if not t.is_empty else r
        # the width each way from the middle of every street, measured again to the new kerbs
        bd=r.union(t).buffer(.05);B=shapely.boundary(bd);shapely.prepare(B);P=[]
        for q,pt,lf,rg in C.prof:
            if len(pt)<2:P.append((q,pt,lf,rg));continue
            pt=np.asarray(pt,float);tn=np.gradient(pt,axis=0);tn/=np.maximum(np.hypot(*tn.T),1e-9)[:,None];nv=np.stack([-tn[:,1],tn[:,0]],1);l2,r2=np.array(lf,float),np.array(rg,float)
            for i in range(len(pt)):
                p=Point(pt[i])
                if not s.REG.contains(p) or not bd.contains(p):continue
                for sg,w in((1,l2),(-1,r2)):
                    h=LineString([pt[i],pt[i]+nv[i]*sg*16]).intersection(B)
                    if not h.is_empty:
                        d=h.distance(p)
                        if d<2.2*w[i]+3:w[i]=max(d,1.)
            P.append((q,pt,l2,r2))
        C.prof=P;s.C=C;isl=unary_union([Polygon(h) for p in polys(r) for h in p.interiors if Polygon(h).area<400]+[Polygon()]);return r,t,isl
    def marks(s,mk,bike,rd,trk,red,cz):
        """the rule-drawn marks give way wherever the ground was seen; then everything that was seen"""
        seen=s.seen.buffer(-.15);o=[];inn=s.REG;low=rd.union(trk).buffer(.02);KEEP=(10,11,12,13,15,16,5,6)
        W_=STRtree([Point(w[:2]) for w in s.pt['words']]) if s.pt['words'] else None
        for t,l in mk:
            if t in(15,16) and W_ is not None and W_.query(l,predicate='dwithin',distance=14).size:continue
            if t in KEEP:o.append((t,l));continue
            for k in lines(l.difference(seen)):
                if k.length>(1.2 if t in(0,4) else .4):o.append((t,k))
        # kerbside lines: the kerb itself carries them, for as long as the photographs show paint along it
        for dbl in(1,2):
            g=[l.buffer(1.05,cap_style=1) for n,l,c in s.kerb if n==dbl and c!=0]
            if not g:continue
            z=unary_union(g).buffer(1.6).buffer(-1.6).intersection(s.seen.buffer(1))
            for off in(.3,.52)[:dbl] if dbl==2 else(.35,):
                for l in lines(rd.buffer(-off).boundary.intersection(z).intersection(inn)):
                    for k in lines(l.intersection(red)):
                        if k.length>1:o.append((4,k.simplify(.05)))
                    for k in lines(l.difference(red)):
                        if k.length>1:o.append((0,k.simplify(.05)))
        for n,l,c in s.white+[(min(n,2),l,c) for n,l,c in s.kerb if c==0]:
            for k in lines(l.intersection(low).intersection(inn)):
                if k.length>.35:o.append(((15 if n==1 else 23) if c==1 else 4 if c==2 and n<3 else 16+n,k))
        bk=[b for b in bike if not s.seen.contains(Point(b[:2]))]
        main=[(LineString(p),paint.oneway(q)) for q,p,_,_ in s.C.prof if len(p)>1];T=STRtree([g for g,_ in main]) if main else None
        def flow(x,y,u):
            """u turned to the way the traffic runs there: keep left"""
            if T is None:return u
            k=min((int(i) for i in T.query(Point(x,y).buffer(14))),key=lambda i:main[i][0].distance(Point(x,y)),default=None)
            if k is None:return u
            g,one=main[k];z=g.project(Point(x,y));a=np.array(g.interpolate(max(0,z-1)).coords[0]);b=np.array(g.interpolate(min(g.length,z+1)).coords[0]);d=(b-a)/max(np.hypot(*(b-a)),1e-9);c=(a+b)/2
            if not one and (x-c[0])*-d[1]+(y-c[1])*d[0]<0:d=-d
            return d if abs(d@u)>.72 else (u if u@d>=0 else -u)
        for x,y,h,nm,al,hi,c,sure in s.pt['words']:
            if nm=='@bike' and inn.contains(Point(x,y)) and low.contains(Point(x,y)):bk.append([x,y,h])
        F=[] # filled shapes: colour, outline
        def quad(c,u,L,W,k=0):
            c=np.asarray(c,float);v=np.array([u[1],-u[0]]);return (k,[c+u*a*L/2+v*b*W/2 for a,b in((-1,-1),(-1,1),(1,1),(1,-1))])
        wide=low.buffer(.15)
        for x,y,h,nm,al,hi,c,sure in s.pt['words']:
            if nm[0]!='@' or nm[1:] not in('straight','left','right','straight-left','straight-right','left-right') or not(inn.contains(Point(x,y)) and low.contains(Point(x,y))):continue
            u=U(h);L=min(max(hi,1.1),6.2);nm=nm[1:];k=L/4;v=np.array([u[1],-u[0]]);c=np.array((x,y),float);at=lambda a,b:c+u*a*k+v*b*min(1.2,k)
            st='straight' in nm or nm=='other';sh='straight' in nm
            F.append((0,[at(-2,-.075),at(-2,.075),at(.9 if sh else .5,.075),at(.9 if sh else .5,-.075)]))
            if sh and ('straight' in nm or nm in('other','u-turn')):F.append((0,[at(.9,-.3),at(.9,.3),at(2,0)]))
            for w_,g in(('right',1),('left',-1)):
                if w_ in nm:b=-.4 if sh else .35;F.append((0,[at(b,0),at(b+.17,0),at(b+.55,.42*g),at(b+.38,.42*g)]));F.append((0,[at(b+.12,.36*g),at(b+.82,.36*g),at(b+.6,.95*g)]))
        for x,y,h,L,W in s.pt['dot']:
            if inn.contains(Point(x,y)) and wide.contains(Point(x,y)) and not s.near.query(Point(x,y),predicate='dwithin',distance=.25).size:F.append(quad((x,y),U(h),max(L,.12),min(max(W,.1),.5)))
        for x,y,h,L,W in s.pt['zebra']:
            if not(inn.contains(Point(x,y)) and low.contains(Point(x,y))):continue
            if L>2.8 and W>1.8: # the whole crossing seen: bars across it
                f=flow(x,y,U(h));v=np.array([f[1],-f[0]]);l=max(lines(LineString([np.array((x,y))-v*9,np.array((x,y))+v*9]).intersection(rd)),key=lambda g:-g.distance(Point(x,y)),default=None)
                if l is not None and 4<l.length<16:
                    a=np.array(l.coords[0]);n=int(l.length/.6)//2*2+1;w=l.length/n
                    for i in range(0,n,2):F.append(quad(a+(np.array(l.coords[-1])-a)/l.length*(i+.5)*w,f,2.6,w*.98))
            elif W<1:F.append(quad((x,y),U(h),L,max(W,.3)))
        for x,y,h,L,W in s.pt['hatch']:
            if inn.contains(Point(x,y)) and low.contains(Point(x,y)) and W<.6:F.append(quad((x,y),U(h),L,max(W,.15)))
        for x,y,h,nm,al,hi,c,sure in s.pt['words']:
            p=Point(x,y)
            if nm[0] in'@?' and nm!='@roundel' or not inn.contains(p) or not wide.buffer(.3).contains(p):continue
            if nm=='@roundel':
                a_,b_=max(al,1.)/2,max(hi,1.)/2;u=U(h);v=np.array([u[1],-u[0]]);o.append((17,LineString([np.array((x,y))+u*math.cos(a)*b_+v*math.sin(a)*a_ for a in np.linspace(0,2*math.pi,25)])));continue
            o+=paint.line_(nm,(x,y),U(h),(15 if hi>.6 else 24) if c=='y' else 18 if hi>1.3 else 17 if hi>.6 else 22,al,hi)
        return o,bk,F
    def things(s,O,P,kerb,pave,low,isl,solid,rg):
        """posts, lamps, signals, bins, stands and bicycles where the photographs show them; what was set out by rule or off the map moves to them"""
        hd=lambda a,b:round(math.degrees(math.atan2(a,b)),1);inR=s.REG.buffer(-.5);wall=solid.buffer(.12);seen=s.seen.buffer(.6);C=s.C;r2=lambda a:round(float(a),2)
        for g in(inR,wall,seen,low):shapely.prepare(g)
        for k in('hoop','bike','hire','dock','terminal','signP','signN','signK','signR','cabinet'):O[k]=[]
        def stand(x,y,back=.35,deep=1.1):
            """off the carriageway: a foot seen just over the kerb goes behind it, one well out in the road is no fixture"""
            if not inR.contains(Point(x,y)) or wall.contains(Point(x,y)):return None
            k=kerb(x,y,40)
            if low.contains(Point(x,y)):
                if not k or math.hypot(x-k[0],y-k[1])>deep:return None
                return k[0]+k[2]*back,k[1]+k[3]*back,k
            if k and math.hypot(x-k[0],y-k[1])<back*.7:return k[0]+k[2]*back,k[1]+k[3]*back,k
            return x,y,k
        def put(k,x,y,h,R,*e):
            """into the list unless one is there already, which then moves here"""
            n=min((o for o in O[k] if abs(o[0]-x)<R and abs(o[1]-y)<R),key=lambda o:math.dist(o[:2],(x,y)),default=None)
            if n is not None and not (len(n)>6 and math.dist(n[:2],(x,y))>.7*R):n[0],n[1]=r2(x),r2(y);return n
            O[k].append([r2(x),r2(y),h,*e]);return O[k][-1]
        L=[];tall=[]
        for x,y,h,w,n,ws,lamp,light,ped,sg,park,az in sorted(s.pt['post'],key=lambda q:-q[5]):
            q=stand(x,y)
            if not q or isl.contains(Point(x,y)) and not s.REG.contains(Point(x,y)):continue
            X,Y,k=q;on=isl.buffer(.3).contains(Point(X,Y))
            if h>3:tall.append((X,Y,h))
            if light>.28 and h>1.6:put('signal',X,Y,hd(-k[3],k[2]) if k else 0,4,1)
            elif lamp>.3 and h>2.7:L.append((X,Y,h))
            elif sg>.3 and 1.5<h<5 or ws>.9 and h>1.7 and h<3.4 and w<.13:
                if on:O['signK'].append([r2(X),r2(Y),hd(-k[3],k[2]) if k else 0,1])
                elif not any(math.dist(o[:2],(X,Y))<1.2 for o in O['signP']):O['signP'].append([r2(X),r2(Y),hd(-k[2],-k[3]) if k else 0,1])
            elif .5<h<1.35 and .05<w<.36 and ws>.3 and not any(math.dist(o[:2],(X,Y))<.7 for o in O['bollard']):O['bollard'].append([r2(X),r2(Y),0,1])
        # lamps
        far=lambda o,R:min((math.dist(o[:2],l[:2]) for l in L),default=99)>R;keep=[]
        for o in O['lamp']:
            if not seen.contains(Point(o[:2])) or o[3]==2:keep.append(o);continue
            if not far(o,6 if o[3]==1 else 14):continue
            if o[3]==0:
                t=min(tall,key=lambda t:math.dist(t[:2],o[:2]),default=None)
                if t and math.dist(t[:2],o[:2])<9:o[0],o[1]=r2(t[0]),r2(t[1])
            keep.append(o)
        for X,Y,h in L:
            if any(math.dist(o[:2],(X,Y))<3.5 for o in keep):continue
            k=kerb(X,Y,40);keep.append([r2(X),r2(Y),hd(-k[2],-k[3]) if k else 0,1 if h<5.7 else 0])
        O['lamp']=keep
        for k,to,R in(('bin','bin',3),('phone','phone',4),('bench','bench',3),('box','cabinet',2)):
            for q in s.pt[k]:
                z=stand(q[0],q[1],.55)
                if z:put(to,z[0],z[1],hd(z[2][2],z[2][3]) if z[2] and k!='bench' else hd(-z[2][2],-z[2][3]) if z[2] else 0,R,1)
        # cycle stands, seen or mapped, and the bicycles at them
        H=O['hoop']
        for q in s.pt['rack']:
            z=stand(q[0],q[1],.9,2.4)
            if z and not any(math.dist(o[:2],z[:2])<.7 for o in H):H.append([r2(z[0]),r2(z[1]),hd(z[2][2],z[2][3]) if z[2] else 0,1])
        for q in P['bicycle_parking']:
            x,y=q[:2]
            if any(math.dist(o[:2],(x,y))<7 for o in H):continue
            k=kerb(x,y,40);z=stand(x,y,.9,3)
            if not z:continue
            t=np.array([-k[3],k[2]]) if k else np.array([1.,0.])
            for u in(-1.8,-.9,0,.9,1.8):
                p=np.array(z[:2])+t*u
                if stand(*p,.5) and not low.contains(Point(p)) and not wall.buffer(.5).contains(Point(p)):H.append([r2(p[0]),r2(p[1]),hd(k[2],k[3]) if k else 0,1])
        D=[]
        for q in P['bicycle_rental']:
            x,y=q[:2];k=kerb(x,y,14)
            if not k:continue
            road=low.contains(Point(x,y));B=low.boundary;ln=min(lines(B),key=lambda l:l.distance(Point(k[:2])));t0=ln.project(Point(k[:2]));near=sum(math.dist(c[:2],(x,y))<11 for c in s.pt['cycle']);N=0
            for u in np.arange(-7.5,7.6,.8):
                t=(t0+u)%ln.length if ln.is_ring else t0+u
                if not 0<t<ln.length:continue
                e=ln.interpolate(t);e2=kerb(e.x,e.y,2);a=np.array(ln.interpolate(max(0,t-.3)).coords[0]);b=np.array(ln.interpolate(min(ln.length,t+.3)).coords[0]);d=(b-a)/max(np.hypot(*(b-a)),1e-9);n=np.array([-d[1],d[0]])
                if low.contains(Point(np.array([e.x,e.y])+n*.3)):n=-n
                o=-.3 if road else .45;p=np.array([e.x,e.y])+n*o;f=-n if road else n
                if not inR.contains(Point(p)) or wall.contains(Point(p+f*1.9)) or wall.contains(Point(p)) or low.contains(Point(p+f*1.2))!=road:continue
                O['dock'].append([r2(p[0]),r2(p[1]),hd(*-f),1]);N+=1
                if road:D.append((p[0],p[1]))
                if rg.random()<.55:c=p+f*.95;O['hire'].append([r2(c[0]),r2(c[1]),hd(*-f),1])
            if N>3:
                o=O['dock'][-1];a=math.radians(o[2]);c=np.array(o[:2])+np.array([math.cos(a),-math.sin(a)])*1.1
                if inR.contains(Point(c)) and not wall.buffer(.3).contains(Point(c)):O['terminal'].append([r2(c[0]),r2(c[1]),o[2],1])
        bk=O['bike'];dk=O['dock']
        for h in H:
            if rg.random()<.55:a=math.radians(h[2]);sd=rg.choice([-1,1])*.2;bk.append([r2(h[0]+math.cos(a)*sd),r2(h[1]-math.sin(a)*sd),r2(h[2]+(180 if rg.random()<.5 else 0)+rg.uniform(-3,3)),1])
        for q in s.pt['cycle']:
            z=stand(q[0],q[1],.5,1.)
            if not z or any(math.dist(o[:2],z[:2])<.75 for o in bk) or any(math.dist(o[:2],z[:2])<2.2 for o in dk) or wall.buffer(.25).contains(Point(z[:2])):continue
            k=z[2];bk.append([r2(z[0]),r2(z[1]),r2((hd(-k[3],k[2]) if k else 0)+rg.uniform(-9,9)+(180 if rg.random()<.5 else 0)),1])
        # no entry, both sides of the mouth a one-way street empties through
        ends=[(tuple(np.round(p[e],1)),q.get('n'),e,paint.oneway(q)) for q,p,_,_ in C.prof if len(p)>2 for e in(0,-1)]
        for q,p,lf,rg_ in C.prof:
            if len(p)<12 or not paint.oneway(q) or q['c']=='service' or not q.get('n'):continue
            e=tuple(np.round(p[-1],1));m=[z for z in ends if math.dist(z[0],e)<.3 and z[1:3]!=(q.get('n'),-1)]
            if not m or any(z[1]==q.get('n') for z in m):continue
            i=len(p)-1;st=0
            while i>1 and st<9:st+=float(np.hypot(*(p[i]-p[i-1])));i-=1
            u=(p[i+1]-p[i])/max(np.hypot(*(p[i+1]-p[i])),1e-9);n=np.array([-u[1],u[0]])
            for sd,w in((1,lf[i]),(-1,rg_[i])):
                z=stand(*(p[i]+n*sd*(w+.35)))
                if z and w<9:O['signN'].append([r2(z[0]),r2(z[1]),hd(*u),1])
        return D

def tint(box):
    """[x0,y0,step,nx,ny,text] : paving lightness and warmth over a piece, two letters a cell"""
    T=json.load(open('data/tint.json'));S=T['s'];i0=int((box[0]-T['x'])//S);j0=int((box[1]-T['y'])//S);nx=int((box[2]-box[0])//S)+3;ny=int((box[3]-box[1])//S)+3;g=lambda k,i,j:T[k][j][i] if 0<=j<T['n'][1] and 0<=i<T['n'][0] else 30
    return [T['x']+(i0+.5)*S,T['y']+(j0+.5)*S,S,nx,ny,''.join(chr(65+g('l',i0+i,j0+j))+chr(65+g('w',i0+i,j0+j)) for j in range(ny) for i in range(nx))]
