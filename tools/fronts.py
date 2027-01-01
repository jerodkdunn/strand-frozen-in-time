# The measured street fronts -> data/fronts.json {building:{"fs":[fronts], "over":{h,rf,f}}} and, with --dist, straight into the built pieces (drawing only: baked light does not depend on them).
# In: fronts.json and the surveyors' spec/*.jsonl (positions in metres on square-on photographs).   python3 -I tools/fronts.py [--dist]
import json,glob,sys,os,math
S='/tmp/s/mly/';os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
MC=dict(brick='b',stone='s',stucco='u',pbrick='p',terracotta='t',tile='l',concrete='c',metal='m',glass='g');R1=lambda v:round(float(v),2)
def col(c,d=None):
    if isinstance(c,str) and c.startswith('#') and len(c)==7:c=[int(c[i:i+2],16) for i in(1,3,5)]
    return [max(0,min(255,int(v))) for v in c[:3]] if isinstance(c,(list,tuple)) and len(c)>=3 and all(isinstance(v,(int,float)) for v in c[:3]) else d
def norm(q,f):
    L,R=f['left'],f['right'];dx,dy=f.get('outline_shift') or (0,0)
    if f.get('shift_unsure'):dx=dy=0
    L=[L[0]-dx,L[1]-dy];R=[R[0]-dx,R[1]-dy];W=math.dist(L,R);t=[(R[0]-L[0])/W,(R[1]-L[1])/W];e=q.get('e') or [0,W];e0,e1=float(e[0]),float(e[1])
    if e1-e0<1.2:return None
    G0,G1=(q['E'] if 'E' in q else (e0,e1))
    a=0 if abs(e0)<=1.7 else max(0,e0);b=W if abs(e1-W)<=1.7 else min(W,e1)
    if 'E' in q:a,b=max(0,G0),min(W,G1)
    if b-a<1.2:return None
    WW=b-a;X=lambda x:R1((float(x)-e0)/(e1-e0)*WW);k=WW/(e1-e0);p=float(q.get('p') or 0);ky=max(.86,min(1.16,(G1-G0)/(e1-e0))) if 'E' in q else 1;ky=q.get('KY',ky);Y=lambda y:R1((float(y)-p-1.8)*ky+1.8)
    o={'w':[round(v*10) for v in(L[0]+t[0]*a,L[1]+t[1]*a,L[0]+t[0]*b,L[1]+t[1]*b)],'W':R1(WW),'q':q['q']}
    if q.get('m') in MC:o['m']=MC[q['m']]
    for s,d in(('c','c'),('tc','tc'),('f','f')):
        c=col(q.get(s))
        if c:o[d]=c
    if q.get('t') in MC:o['t']=MC[q['t']]
    st=[];pr=None
    for s in q.get('st') or []:
        if s.get('='):s={**(pr or {}),**s}
        if not s.get('y') or len(s['y'])<2:continue
        pr=s;w=s.get('w',1.1);w=w if isinstance(w,list) else [w];x=s.get('x') or []
        y0,y1=Y(min(s['y'])),Y(max(s['y']))
        if y1-y0<.3:continue
        pairs=sorted((X(v),R1(w[min(i,len(w)-1)]*k)) for i,v in enumerate(x));ws=[b_ for _,b_ in pairs];ws=ws[:1] if len(set(ws))==1 else ws
        st.append({'y':[y0,y1],'x':[a_ for a_,_ in pairs],'w':ws or [1],'s':str(s.get('s','f'))[:1],'d':str(s.get('d','n'))[:1],'g':s.get('g',1) if isinstance(s.get('g',1),int) else 1})
    st.sort(key=lambda s:s['y'][0]);o['st']=st
    g=q.get('gr') or {};G={}
    if g.get('h'):G['h']=Y(g['h'])
    if g.get('m') in MC:G['m']=MC[g['m']]
    if col(g.get('c')):G['c']=col(g['c'])
    if g.get('ru'):G['ru']=1
    op=[]
    for r in g.get('o') or []:
        try:op.append([X(r[0]),X(r[1]),str(r[2]),Y(min(r[3],r[4])),Y(max(r[3],r[4]))])
        except Exception:pass
    if op:G['o']=sorted(op)
    if g.get('fy'):G['fy']=[Y(min(g['fy'])),Y(max(g['fy']))]
    if col(g.get('fc')):G['fc']=col(g['fc'])
    n=g.get('n')
    if isinstance(n,str) and n.strip():G['n']=[[n.strip()[:40],X(g['nx']) if g.get('nx') is not None else R1(WW/2)]+([col(g['nc'])] if col(g.get('nc')) else [])]
    elif isinstance(n,list):
        N=[]
        for r in n:
            if isinstance(r,(list,tuple)) and r and isinstance(r[0],str):N.append([r[0][:40],X(r[1]) if len(r)>1 and isinstance(r[1],(int,float)) else R1(WW/2)]+([col(r[2])] if len(r)>2 and col(r[2]) else []))
        if N:G['n']=N
    for s in('aw','po'):
        z=[]
        for r in g.get(s) or []:
            try:z.append([X(r[0]),X(r[1]),Y(r[2])]+([col(r[3])] if s=='aw' and len(r)>3 and col(r[3]) else []))
            except Exception:pass
        if z:G[s]=z
    if g.get('ra'):G['ra']=1
    if G:o['gr']=G
    def each(key,fn):
        z=[]
        for r in q.get(key) or []:
            try:z.append(fn(r))
            except Exception:pass
        if z:o[key]=z
    each('bd',lambda r:[Y(r[0]),R1(r[1]),int(r[2]) if len(r)>2 else 1]);each('by',lambda r:[X(r[0]),X(r[1]),Y(r[2]),Y(r[3]),str(r[4])[:1]]);each('ba',lambda r:[X(r[0]),X(r[1]),Y(r[2]),str(r[3])[:1]])
    each('pi',lambda r:[Y(r[0]),Y(r[1]),R1(r[2]),str(r[3])[:1],[X(v) for v in r[4]]]);each('ga',lambda r:[X(r[0]),X(r[1]),Y(r[2]),Y(r[3]),str(r[4])[:1]])
    each('zo',lambda r:[X(r[0]),X(r[1]),Y(r[2]),Y(r[3]),MC[r[4]],col(r[5]) or o['c']])
    if q.get('co'):
        c=q['co'];o['co']=[Y(c[0]),int(c[1]) if len(c)>1 else 2] if isinstance(c,list) else [Y(c),2]
    if q.get('pa'):
        c=q['pa'];o['pa']=[Y(c[0]),str(c[1])[:1] if len(c)>1 else 'w'] if isinstance(c,list) else [Y(c),'w']
    r=q.get('ro') or {}
    if r.get('k'):
        o['ro']={'k':str(r['k'])[:1]}
        if r.get('y'):o['ro']['y']=Y(r['y'])
        if r.get('d') and r.get('dy'):o['ro'].update(d=[X(v) for v in r['d']],dw=R1(r.get('dw',1.1)),dy=[Y(min(r['dy'])),Y(max(r['dy']))])
    if q.get('qu'):o['qu']=1
    return o
def like(ps):
    # houses of one design: the full description once, the others by reference, mirrored where they are mirror images
    out={}
    for p,q in ps.items():
        b=ps.get(q.get('like'))
        if not b or not b.get('e') or not q.get('e') or not b.get('q'):out[p]=q;continue
        k=(q['e'][1]-q['e'][0])/max(.5,b['e'][1]-b['e'][0]);a0,a1=b['e'];n0,n1=q['e'];mi=q.get('mi');X=(lambda x:n1-(x-a0)*k) if mi else (lambda x:n0+(x-a0)*k);r=json.loads(json.dumps(b));G=r.get('gr') or {}
        pr=lambda v:[*sorted((X(v[0]),X(v[1]))),*v[2:]]
        for z in r.get('st') or []:
            if z.get('x'):
                w=z.get('w',1);xs=[X(v) for v in z['x']];ws=w if isinstance(w,list) else None
                if mi:xs=xs[::-1];ws=([ws[min(i,len(ws)-1)] for i in range(len(xs))][::-1] if ws else None)
                z['x']=xs
                if ws:z['w']=ws
        for o_,ks in((G,('o','aw','po')),(r,('by','ba','ga','zo'))):
            for z in ks:
                if o_.get(z):o_[z]=[pr(v) for v in o_[z]]
        if G.get('nx') is not None:G['nx']=X(G['nx'])
        if isinstance(G.get('n'),list):G['n']=[[v[0],X(v[1]),*v[2:]] if len(v)>1 and isinstance(v[1],(int,float)) else v for v in G['n']]
        for v in r.get('pi') or []:v[4]=[X(x) for x in v[4]]
        if (r.get('ro') or {}).get('d'):r['ro']['d']=[X(x) for x in r['ro']['d']]
        G.pop('n',None) if 'n' not in (q.get('gr') or {}) else None
        for a,v in q.items():
            if a=='gr' and isinstance(v,dict):r['gr']={**G,**v}
            elif a not in('like','mi'):r[a]=v
        r.setdefault('q',1);r.pop('like',None);out[p]=r
    return out
def rowfit(ps,f):
    # the photo's own place is out by up to two metres: slide and stretch what was read so that its party walls fall on the surveyed ones
    J=f['joints'];E=sorted({round(float(v),2) for q in ps.values() if q.get('q') and q.get('e') for v in q['e']})
    if not E:return ps
    best=(-1e9,1,0)
    for a in range(-14,15):
        for b in range(-26,27):
            k=1+a*.015;t=b*.1;v=-abs(k-1)*1.6-abs(t)*.16
            for x in E:v+=max(0,1-min(abs(x*k+t-j) for j in J)/.7)
            if v>best[0]:best=(v,k,t)
    _,k,t=best;X=lambda x:float(x)*k+t;hc=1.8;out={}
    snap=lambda x:min(J,key=lambda j:abs(j-x)) if min(abs(j-x) for j in J)<.9 else x
    for p,q in ps.items():
        q=dict(q)
        if q.get('e') and q.get('q'):q['E']=[snap(X(q['e'][0])),snap(X(q['e'][1]))]
        out[p]=q
    return out
def load():
    F=dict(enumerate(json.load(open(S+'fronts.json'))));sp={}
    if os.path.exists(S+'rows.json'):F.update((20000+i,o) for i,o in enumerate(json.load(open(S+'rows.json'))))
    if os.path.exists(S+'rowpick.json'):
        for i,a in json.load(open(S+'rowpick.json')).items():
            if 'photo' in a and 20000+int(i) in F:f=F[20000+int(i)];f.update({x:a[x] for x in('photo','trust','dist','by','taken')},z0=a['z']-.3,z1=a['z']-.3+f['z1']-f['z0'],roof_z=a['z']-.3+f['roof_z']-f['z0'])
    for fn in sorted(glob.glob(S+'spec/*.jsonl')):
        for l in open(fn):
            try:q=json.loads(l)
            except Exception:continue
            if isinstance(q.get('k'),int) and q['k'] in F:sp.setdefault(q['k'],{})[q.get('part','')]=q
    return F,sp
def third(Z='3',K0=30000):
    # houses read at an angle from ordinary street photographs, each in its own metres from its left end
    out=[];R=json.load(open(S+'rows%s_final.json'%Z)) if os.path.exists(S+'rows%s_final.json'%Z) else [];sp={}
    for fn in sorted(glob.glob(S+'spec%s/*.jsonl'%Z)):
        for l in open(fn):
            try:q=json.loads(l)
            except Exception:continue
            if not isinstance(q.get('k'),int) or not 0<=q['k']-K0<len(R):continue
            for p in str(q.get('part') or 'a').replace(' ','').split(','):
                i='abcdefghi'.find(p)
                if 0<=i<len(R[q['k']-K0]['h']):sp.setdefault(q['k'],{})[p]={**q,'part':p,'e':[0,R[q['k']-K0]['h'][i]['W']]}
    for k,ps in sp.items():
        r=R[k-K0]
        for p,q in like(ps).items():
            if not q.get('q'):continue
            h=r['h']['abcdefghi'.index(p)];f=dict(left=h['left'],right=h['right'],z0=0,z1=h['h']+9,roof_z=h['h']+.6,trust=0,photo=r['photo'],by=r['by'])
            try:
                o=norm(q,f)
                if not o or not(o['st'] or o.get('gr',{}).get('o')):continue
                top=(o.get('pa') or [max([z['y'][1] for z in o['st']]+[2.6])+1])[0];ky=1
                if top>h['h']*1.09 and not q.get('ga'):ky=max(.55,(h['h']*1.01-1.8)/(top-1.8))
                elif top<h['h']*.72 and (q.get('ro') or {}).get('k') not in('m','p') and len(o['st'])>1:ky=min(1.5,(h['h']*.95-1.8)/(top-1.8))
                if ky!=1:o=norm({**q,'KY':ky},f)
            except Exception:continue
            o['k']=k*10+'abcdefghi'.index(p);o['v']=int(q['q']);o['q']=1;out.append((str(h['b']),o,f))
    return out
def walls():
    # every street wall of the built pieces: (piece, building, ends, outward normal)
    import numpy as np
    W=[]
    for fn in sorted(glob.glob('data/area_?*.json'))+['dist/core.json']:
        c=fn.endswith('core.json')
        for b in json.load(open(fn))['b']:
            p=b['p'];n=len(p)//2;P=[(p[2*i]/100,p[2*i+1]/100) for i in range(n)]
            for i in range(n):
                if b['e'][i]!=2:continue
                a,z=P[i],P[(i+1)%n];l=math.dist(a,z)
                if l>.8:W.append(('core:%d'%b['i'] if c else str(b['i']),*a,*z,l))
    return [w[0] for w in W],np.array([w[1:] for w in W])
def stretch(o,k):
    o=json.loads(json.dumps(o));o['W']=R1(o['W']*k);g=o.get('gr') or {}
    for s in o['st']:s['x']=[R1(x*k) for x in s['x']];s['w']=[R1(w*k) for w in s['w']]
    for z in(g.get('o'),g.get('aw'),g.get('po'),o.get('by'),o.get('ba'),o.get('ga'),o.get('zo')):
        for r in z or []:r[0]=R1(r[0]*k);r[1]=R1(r[1]*k)
    for r in o.get('pi') or []:r[4]=[R1(x*k) for x in r[4]]
    if (o.get('ro') or {}).get('d'):o['ro']['d']=[R1(x*k) for x in o['ro']['d']]
    g.pop('n',None);return o
def terrace(O):
    # a house nobody photographed in a terrace of one build, wall to wall with a measured one, as wide and as high: it is taken to be of its neighbour's design, and so along the row
    import numpy as np
    W=[];H={};near={}
    for fn in sorted(glob.glob('data/area_?*.json')):
        for b in json.load(open(fn))['b']:
            p=b['p'];n=len(p)//2;P=[(p[2*i]/100,p[2*i+1]/100) for i in range(n)];k=str(b['i']);H[k]=b['h'];r=[]
            for i in range(n):
                a,z=P[i],P[(i+1)%n];l=math.dist(a,z)
                if b['e'][i]!=2 or l<.5:continue
                d=((z[0]-a[0])/l,(z[1]-a[1])/l)
                if r and math.dist(r[-1][1],a)<.05 and r[-1][2][0]*d[0]+r[-1][2][1]*d[1]>.985:
                    q=r[-1];m=math.dist(q[0],z);r[-1]=(q[0],z,((z[0]-q[0][0])/m,(z[1]-q[0][1])/m))
                else:r.append((a,z,d))
            for a,z,d in r:
                l=math.dist(a,z)
                if 3.2<l<15:W.append((k,a,z,d,l))
    for i,w in enumerate(W):
        for e in(1,2):near.setdefault((round(w[e][0]/3),round(w[e][1]/3)),[]).append(i)
    Q=[(k,o,v['over'].get('lidar'),0) for k,v in O.items() for o in v['fs'] if (o['q']>1 or o.get('v')==2) and 3.4<o['W']<12.5 and not k.startswith('core') and len(o['st'])>1];new={};q0=0
    while q0<len(Q):
        k,o,h,n=Q[q0];q0+=1
        if n>7:continue
        x0,y0,x1,y1=[v/10 for v in o['w']];l=math.hypot(x1-x0,y1-y0);d=((x1-x0)/l,(y1-y0)/l)
        for (x,y),e in(((x0,y0),2),((x1,y1),1)):
            c=(round(x/3),round(y/3))
            for i in{j for a in(-1,0,1) for b in(-1,0,1) for j in near.get((c[0]+a,c[1]+b),[])}:
                w=W[i];b=w[0]
                if b==k or b in O or b in new or math.dist(w[e],(x,y))>1.9 or abs((w[e][0]-x)*-d[1]+(w[e][1]-y)*d[0])>.9 or w[3][0]*d[0]+w[3][1]*d[1]<.985 or not .74<w[4]/o['W']<1.34 or not h or abs(H[b]-h)>1.3:continue
                z=stretch(o,w[4]/o['W']);z['w']=[round(v*10) for v in(*w[1],*w[2])];z['q']=1;z['nb']=1
                g=z.get('gr') or {}
                if g.get('fc') and any(r[2]=='s' for r in g.get('o') or []):g['fc']=[[30,30,34],[24,44,38],[90,26,30],[34,42,66],[226,222,212],[58,58,60]][int(b)*7%6]
                new[b]={'fs':[z],'over':{**O[k]['over'],'tr':0} if k in O else dict(new[k]['over'])};Q.append((b,z,H[b],n+1))
    return new
def main():
    import numpy as np
    F,sp=load();B={};bad=0;ids,W=walls();lost=moved=odd=fixed=back=0
    D=(W[:,2:4]-W[:,0:2])/W[:,4:5];from scipy.spatial import cKDTree;M_=cKDTree((W[:,0:2]+W[:,2:4])/2);BIG=np.nonzero(W[:,4]>90)[0]
    def owner(o,b):
        x0,y0,x1,y1=[v/10 for v in o['w']];l=math.dist((x0,y0),(x1,y1));d=np.array([(x1-x0)/l,(y1-y0)/l]);c={}
        I_=np.union1d(M_.query_ball_point([(x0+x1)/2,(y0+y1)/2],l/2+50),BIG).astype(int);W_=W[I_];D_=D[I_];al=D_@d>.86
        for t in(.15,.3,.5,.7,.85):
            p=np.array([x0+(x1-x0)*t,y0+(y1-y0)*t]);r=p-W_[:,0:2];s=np.clip((r*D_).sum(1),0,W_[:,4]);e=np.hypot(*(r-D_*s[:,None]).T);e[~al]=99;k=int(e.argmin())
            if e[k]<3.4:c[ids[I_[k]]]=c.get(ids[I_[k]],0)+1+(ids[I_[k]]==str(b))*.6
        return max(c,key=c.get) if c else None
    R3=third()+third('4',40000)+third('5',50000)
    for k,ps in sp.items():
        if len(ps)>1 and '' in ps:ps={p:q for p,q in ps.items() if p}
        ps=like(ps)
        if F[k].get('joints'):ps=rowfit(ps,F[k])
        for pt,q in ps.items():
            if not q.get('q'):continue
            # a wall read taller than the laser measured stands farther off or nearer than the flattening took it to be: heights scale about the camera's own height
            pa=q.get('pa');pa=pa[0] if isinstance(pa,list) and pa else pa;li=F[k]['roof_z']-F[k]['z0']-.3
            if isinstance(pa,(int,float)) and F[k]['trust']<2 and li>5:
                h_=pa-float(q.get('p') or 0);ky=max(.86,min(1.16,(q['E'][1]-q['E'][0])/(q['e'][1]-q['e'][0]))) if 'E' in q else 1
                if (h_-1.8)*ky+1.8>li*1.09 and not q.get('ga'):q={**q,'KY':max(.55,(li*1.02-1.8)/(h_-1.8))};fixed+=1
            try:o=norm(q,F[k])
            except Exception as e:bad+=1;print('front',k,repr(e));continue
            if not o or not(o['st'] or o.get('gr',{}).get('o')):continue
            # a front flattened on the wrong plane comes out at the wrong size: storeys of seven metres or of two
            ys=[z['y'][0] for z in o['st']];dy=sorted(b_-a_ for a_,b_ in zip(ys,ys[1:]) if b_-a_>1.6)
            if dy and len(ys)>1 and F[k]['trust']<2 and not 2.35<dy[len(dy)//2]<5.9:
                # ... unless the laser's height of the house puts storeys and top right together
                tp=(o.get('pa') or [max(z['y'][1] for z in o['st'])+1.2])[0];r=(li*.98-1.8)/max(1,tp-1.8);m_=dy[len(dy)//2]*r
                if li>5 and 2.55<m_<4.7 and .4<r<2.2:
                    q2={**q,'KY':q.get('KY',1)*r};o=norm(q2,F[k]);back+=1
                else:odd+=1;continue
            w=owner(o,F[k]['b'])
            if w is None:lost+=1;continue
            moved+=w!=str(F[k]['b']);o['k']=k;B.setdefault(w,[]).append(o)
    print('heights set by the laser:',fixed,'saved by it:',back,'wrong size:',odd,'no wall of ours there:',lost,'given to another building than the survey said:',moved)
    n3=0
    for b,o,f in R3:
        if b in B and not any(z.get('v') for z in B[b]):continue
        F[o['k']]=f;B.setdefault(b,[]).append(o);n3+=1
    print('read at an angle:',n3,'of',len(R3))
    O={}
    for b,fs in B.items():
        m=max(fs,key=lambda o:o['W']*o['q']*(1+F[o['k']]['trust']));v={}
        f=F[m['k']];pa=m.get('pa',[None])[0]
        # no top given though the picture goes well above the last window: the wall ends a parapet's height above it
        hw=max([s['y'][1] for s in m['st']]+[0]+[g[3]-.9 for g in m.get('ga',[])])
        if pa is None and m['q']>1 and hw>3 and f['z1']-f['z0']-hw>3:pa=R1(max(hw+1.1,(m.get('co') or [0])[0]+.9))
        v.update(pa=pa,lidar=R1(f['roof_z']-f['z0']-.3),tr=f['trust'],n=len(m['st'])+1,mod=int(bool(m['st']) and (sum(sum(s['w'])/len(s['w']) for s in m['st'])/len(m['st'])>1.7 or sum(s['g'] in(0,4) for s in m['st'])*2>len(m['st']))))
        if m.get('ro'):v['ro']=m['ro']['k'];v['ry']=m['ro'].get('y')
        O[b]={'fs':fs,'over':v}
    N=terrace(O);print('of their neighbours design:',len(N));O.update(N)
    json.dump(O,open('data/fronts.json','w'),separators=(',',':'));print(sum(len(p) for p in sp.values()),"fronts read,",sum(len(v['fs']) for v in O.values()),'used on',len(O),'buildings,',bad,'bad')
    if '--dist' in sys.argv:put(O)
def put(O):
    n=0
    for fn in glob.glob('dist/area-?*.json')+['dist/core.json']:
        D=json.load(open(fn));ch=0
        for b in D['b']:
            b.pop('fs',None);v=O.get('core:%d'%b['i']) if fn.endswith('core.json') else O.get(str(b['i']))
            if v:b['fs']=v['fs'];ch+=1
        if ch:json.dump(D,open(fn,'w'),separators=(',',':'));n+=ch
    print(n,'buildings in the built pieces have their measured fronts')
if __name__=='__main__':main()
