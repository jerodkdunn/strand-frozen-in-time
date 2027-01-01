# Second look at the measured street fronts (data/fronts.json), applied in place and safe to run again:
#  - stone or brick fronts whose trim came out a strong green or blue: that is the colour of bronze or painted window frames, so it moves to the frames
#  - a front with windows above and nothing at all drawn at the ground: a lorry, a tree or a garden wall hid it in every photograph. Shop bays where the map lists shops at that address or both neighbours are shops, otherwise windows below those above and a street door
#  - a blank stretch of ground storey, 5 m or more, in a front that otherwise has shop windows and has windows above the stretch: something stood in front of it in every photograph, so the shop bays go on
import json,colorsys,glob,sys,re
import numpy as np
sys.path.insert(0,'tools')
from streets import L
P='data/fronts.json';F=json.load(open(P));n=m=0
for k,b in F.items():
    for f in b['fs']:
        c=f.get('tc')
        if c and f.get('m') in('s','b','c'):
            h,s,v=colorsys.rgb_to_hsv(*[x/255 for x in c[:3]])
            if s>.3 and .17<h<.95:f['f']=[round(x*.8) for x in c];f['tc']=[min(255,round(x*1.03)) for x in f['c']];n+=1
        g=f.get('gr') or {};o=sorted(g.get('o') or [],key=lambda z:z[0]);S=[z for z in o if z[2]=='s' and z[1]-z[0]>1]
        if not S or f['W']<6:continue
        up=[x+(s['w'][min(i,len(s['w'])-1)])/2 for s in f['st'][:1] for i,x in enumerate(s['x'])]
        w=min(4.2,max(1.8,sorted(z[1]-z[0] for z in S)[len(S)//2]));top=sorted(z[4] for z in S)[len(S)//2];sill=sorted(z[3] for z in S)[len(S)//2]
        e=0;new=[]
        for z in o+[[f['W'],0]]:
            a=e+(.5 if e else .4);q=z[0]-.5
            if z[0]-e>=5 and sum(a<u<q for u in up)>=2:
                c=max(1,round((q-a+.5)/(w+.5)));p=(q-a+.5)/c
                new+=[[round(a+i*p,2),round(a+(i+1)*p-.5,2),'s',sill,top] for i in range(c)]
            e=max(e,z[1])
        if new:g['o']=sorted(o+new,key=lambda z:z[0]);m+=1
CH=set()
for q in glob.glob('data/area_*.json'):
    for b in json.load(open(q))['b']:
        if b.get('cl'):CH|={str(b['i']),str(b.get('o'))}
SH=np.array([r['at'] for r in L('places') if (r.get('conf') or 0)>.6 and re.search('restaurant|cafe|coffee|eatery|convenience|pharm|laundry|food_and|electronics_store|apparel|flowers|pub$|bar$|bakery',r.get('c') or '')])
Q=[(k,i,f) for k,b in F.items() for i,f in enumerate(b['fs'])];E=np.array([[*f['w'][:2],*f['w'][2:]] for _,_,f in Q])/10.
sh=np.array([any(z[2]=='s' and z[1]-z[0]>1.4 for z in (f.get('gr') or {}).get('o') or []) for _,_,f in Q]);bl=np.array([not (f.get('gr') or {}).get('o') for _,_,f in Q]);mid=(E[:,:2]+E[:,2:])/2;a_=ns=nh=0
for j in np.where(bl)[0]:
    k,_,f=Q[j];W=f['W'];s0=f['st'][0] if f['st'] else None
    if k in CH or W<3 or not s0 or len(s0['x'])<(2 if W>6 else 1) or s0['y'][0]<2.6 or s0['y'][1]-s0['y'][0]>4.2:continue
    u=(E[j,2:]-E[j,:2]);l=np.hypot(*u);u/=l;n=np.array([-u[1],u[0]]);r=SH-E[j,:2];t=r@u;c=np.abs(r@n);poi=int(((t>-1)&(t<l+1)&(c<9)).sum())
    r=mid-mid[j];t=r@u;c=np.abs(r@n);o=(c<2.5)&~bl&(np.abs(t)<l/2+22);left,right=sh[o&(t<0)],sh[o&(t>0)];near=len(left) and len(right) and left.mean()>.5 and right.mean()>.5
    g=f.setdefault('gr',{}) or {};f['gr']=g;h=g.setdefault('h',round(max(2.6,s0['y'][0]-.7),2));h=min(h,s0['y'][0]-.2);O=[]
    if h<2.5:continue
    if poi>=max(1,round(W/16)) or near:
        w=3.2;c=max(1,round((W-.4)/(w+.5)));p=(W-.4)/c;O=[[round(.45+i*p,2),round(.45+(i+1)*p-.5,2),'s',.35,round(min(h-.55,3.1),2)] for i in range(c)];ns+=1
    else:
        w0=s0['w'];X=[(x,w0[min(i,len(w0)-1)]) for i,x in enumerate(s0['x'])];X=[(x,min(w,2.4)) for x,w in X if x-w/2>.1 and x+w/2<W-.1]
        if not X:continue
        top=round(min(h-.35,2.95),2);d=0 if sum(map(ord,k))%2 else len(X)-1
        if W>16:d=len(X)//2
        for i,(x,w) in enumerate(X):
            if i==d:w=min(max(w,1.),1.3);O.append([round(x-w/2,2),round(x+w/2,2),'d',.05,top])
            else:O.append([round(x-w/2,2),round(x+w/2,2),'w',.95,top])
        nh+=1
    g['o']=O
print('hidden ground storeys: shops',ns,'houses',nh)
json.dump(F,open(P+'.new','w'));import os;os.replace(P+'.new',P);print('trim',n,'filled',m)
