"""roofscore.py file.json... : how far the roofs of each layout stand from the 1 m laser grid, over the ordinary buildings of the first district"""
import json,sys,numpy as np,shapely;sys.path.insert(0,'tools')
from wells import H,x0,y0,nx,ny,X,Y,poly,local,shift
KD=json.load(open('/tmp/claude-0/s/761879774514/scratchpad/kinds.json'));K=json.load(open('data/lidar/kinds.json'));OV={'mansard':2.2,'gable':2.2,'step':1.8,'plant':1}
base=json.load(open('data/core_before_roofs.json'));PB={b['i']:poly(b['p']) for b in base['b']};L=list(PB.values());T=shapely.STRtree(L);SH={};M={}
for b in base['b']:
    k=KD.get(str(b['i']));g=PB[b['i']]
    if k is None or k.get('hero') or k.get('top') or k.get('fx') or k.get('moved') or g.area<70:continue
    near=shapely.union_all([L[j] for j in T.query(g.buffer(20))]);shapely.prepare(near);f,a,c=shift(g,near)
    if f>.7:SH[b['i']]=(a,c)
for f in sys.argv[1:]:
    D=json.load(open(f));Z=np.zeros(H.shape,'f4')
    for b in D['b']:
        g=poly(b['p']);s=local(g,2)
        if 0 in Z[s].shape:continue
        w=shapely.contains_xy(g,X[s],Y[s]);Z[s][w]=b['h']+(OV.get(b.get('rf') or K.get(str(b['i'])),0) if not b.get('low') else 0)
        for u in sorted(b.get('up') or [],key=lambda u:u[0]):
            q=poly(u[1])
            for t in (u[2]['q'] if len(u)>2 else []):q=q.difference(poly(t))
            w=shapely.contains_xy(q,X[s],Y[s]);Z[s][w]=u[0]
        for h,q in b.get('cf') or []:w=shapely.contains_xy(poly(q),X[s],Y[s]);Z[s][w]=h
    e=[];bad=[]
    for i,(a,c) in SH.items():
        g=PB[i].buffer(-1.2)
        if g.is_empty:continue
        s=local(PB[i],1);w=shapely.contains_xy(g,X[s],Y[s]);j,k=np.where(w);j+=s[0].start;k+=s[1].start;jj=np.clip(j+int(c),0,ny-1);kk=np.clip(k+int(a),0,nx-1);d=Z[j,k]-H[jj,kk];e.append(d)
        if len(d)>40:bad.append((round(float(np.abs(d).sum())),i,round(float(np.abs(d).mean()),1),round(float(np.median(d)),1)))
    e=np.concatenate(e);print(f,len(SH),'buildings',len(e),'m2: mean miss %.2f m, within 2 m %.0f%%, out by over 5 m %.0f%%'%(np.abs(e).mean(),100*(abs(e)<2).mean(),100*(abs(e)>5).mean()));print(sorted(bad)[::-1][:22])
