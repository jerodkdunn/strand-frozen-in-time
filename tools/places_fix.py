"""places_fix.py <area json>... : takes names off the walls that the directory has put at the wrong address (data/place_ok.json, made by place_check.py)"""
import json,sys,re,math,collections
norm=lambda s:re.sub(r'[^a-z0-9]','',s.lower().replace('&','and').replace('saint ','st ').replace('\u00e9','e'));P=collections.defaultdict(list)
for q in json.load(open('data/place_ok.json')):P[norm(q[0])].append(q)
def ok(n,x,y):
    z=[q for q in P.get(norm(n),[]) if math.hypot(q[1]-x,q[2]-y)<80];return not z or any(q[3] for q in z)
if __name__=='__main__':
    T=0
    for f in sys.argv[1:]:
        D=json.load(open(f));k=0;L=[]
        for b in D['b']:
            s=b.get('sg')
            if not s:continue
            g=[q for q in s if ok(q[0],q[1]/10,q[2]/10)]
            if len(g)<len(s):L+=[q[0] for q in s if q not in g];k+=len(s)-len(g);b['sg']=g
            if not g:b.pop('sg')
        if k:json.dump(D,open(f,'w'),separators=(',',':'),ensure_ascii=False)
        T+=k;print(f.split('/')[-1],k,L[:8])
    print('taken down',T)
