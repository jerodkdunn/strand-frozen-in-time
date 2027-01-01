"""second pass on the head alone: eyes, nose, mouth and chin in four photographs, with the cameras already found"""
from erospose import *
from fitpose import _g
Q=json.load(open('eros_pose.json'));v=body();P0={k:tuple(a) for k,a in Q['pose'].items()};M=marks(v);M['mouth']=('head',v[_g('joint-mouth')].mean(0)+[0,0,.012])
F={60:{'eyeR':(607,498),'eyeL':(634,508),'nose':(613,524),'mouth':(595,536),'chin':(587,558)},61:{'eyeR':(671,584),'eyeL':(686,588),'nose':(671,601),'mouth':(662,611),'chin':(653,628)},59:{'eyeR':(508,303),'eyeL':(521,304),'nose':(509,316),'mouth':(515,325),'chin':(517,337)},64:{'eyeR':(482,373),'nose':(488,386),'mouth':(477,394),'chin':(470,400)}}
def res(x,full=False):
    P=dict(P0);P['neck']=tuple(x[:3]*30);P['head']=tuple(x[3:6]*60);J=pose(v,P,only=M);r=[]
    for k,m in F.items():r.append((cam(np.array(Q['cams'][str(k)]),np.array([J[j] for j in m]),VIEWS[k][0],C0)-np.array(list(m.values())))/math.exp(Q['cams'][str(k)][3])*100)
    if full:return r,P,J
    return np.concatenate([np.concatenate(r).ravel(),(x[:3]-np.array(P0['neck'])/30)*.8,x[3:6]*.3])
best=None
for y in(-40,0,40,80):
    for rl in(-40,0,40):
        R=least_squares(res,np.r_[np.array(P0['neck'])/30,y/60,.1,rl/60],loss='soft_l1',f_scale=2,max_nfev=40)
        if best is None or R.cost<best.cost:best=R;print(y,rl,R.cost)
r,P,J=res(best.x,True)
for k,e in zip(F,r):print(k,e.round(1).tolist())
print('neck',np.round(P['neck'],1),'head',np.round(P['head'],1));Q['pose'].update({k:[float(a) for a in P[k]] for k in('neck','head')});json.dump(Q,open('eros_pose.json','w'),indent=0)
