#!/usr/bin/env python3
"""A shared wall is left out up to its neighbour's height. Where the neighbour hides only part of it, the rest was a hole:
   mostly open -> an outside wall; mostly hidden -> a blank gable drawn from the ground up.   open_party.py file.json"""
import json,sys,math
import numpy as np,shapely
def open_party(B):
    B=[b for b in B if b.get('p') and b.get('e')];P=[np.array(b['p'],float).reshape(-1,2)/100 for b in B]
    G=shapely.make_valid(np.array([shapely.Polygon(p) for p in P]));T=shapely.STRtree(G);X=[];K=[]
    for bi,b in enumerate(B):
        p=P[bi];sg=1 if np.sum(p[:,0]*np.roll(p[:,1],-1)-p[:,1]*np.roll(p[:,0],-1))>0 else -1
        for i in range(len(p)):
            if b['e'][i]!=0 or b['nh'][i]>=90:continue
            a,c=p[i],p[(i+1)%len(p)];L=math.hypot(*(c-a))
            if L<1.5:continue
            t=(c-a)/L;S=np.arange(.2,L,.4);X.append(a+t*S[:,None]+np.array([t[1],-t[0]])*sg*.5);K.append((bi,i,len(S)))
    if not K:return 0,0
    Q=np.concatenate(X);own=np.repeat([k[0] for k in K],[k[2] for k in K]);q,g=T.query(shapely.points(Q),predicate='within');hid=np.zeros(len(Q),bool);hid[q[g!=own[q]]]=True
    n=m=j=0
    for bi,i,l in K:
        u=l-hid[j:j+l].sum();j+=l
        if u*.4<1.1:continue
        if u/l>=.5:B[bi]['e'][i]=1;n+=1
        else:m+=1
        B[bi]['nh'][i]=0
    return n,m
if __name__=='__main__':
    for f in sys.argv[1:]:
        D=json.load(open(f));r=open_party(D['b']);json.dump(D,open(f,'w'),separators=(',',':'),ensure_ascii=False);print(f,*r)
