# names every street photographer whose picture a front in data/fronts.json was measured from -> credits/streetfronts.txt
import json,collections
M='/tmp/s/mly/';F=json.load(open(M+'fronts.json'));R=json.load(open(M+'rows.json'));K=json.load(open(M+'rowpick.json'));R3=json.load(open(M+'rows3_final.json'));R4=json.load(open(M+'rows4_final.json'));R5=json.load(open(M+'rows5_final.json'));n=collections.Counter()
for f in('data/fronts.json','data/fronts_core.json'):
    try:D=json.load(open(f))
    except Exception:continue
    for v in D.values():
        for o in v.get('fs',v) if isinstance(v,dict) else v:
            k=o.get('k') if isinstance(o,dict) else None
            if k is None:continue
            by=R5[k//10-50000]['by'] if k>=500000 else R4[k//10-40000]['by'] if k>=400000 else R3[k//10-30000]['by'] if k>=300000 else (K.get(str(k-20000),{}).get('by') or R[k-20000]['by']) if k>=20000 else F[k]['by'];n[by]+=1
h=open('credits/streetfronts.txt').read().split('Photographers, with')[0]
open('credits/streetfronts.txt','w').write(h+'Photographers, with the number of fronts measured from their pictures:\n'+''.join('%s - %d\n'%(a,b) for a,b in n.most_common()));print(len(n),'photographers',sum(n.values()))
