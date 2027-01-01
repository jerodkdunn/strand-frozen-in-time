"""Pose of the Korean War soldier: a MakeHuman (CC0) body led to points measured in six photographs (bundle of cameras). Axes: x to his left, y up from the paving, z forward from the foot of the obelisk."""
import sys,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from boudwomen import *
from body import _joint
SH=dict(sex='male',age='young',muscle='averagemuscle',more={'measure-neck-circ-incr':.3,'head-rectangular':.35,'head-age-incr':.25,'eye-left-slit':.0,'chin-bones-incr':.3})
MEAS=dict(eyeR=(-.050,2.820,1.020),eyeL=(.052,2.822,1.000),nose=(-.004,2.759,1.045),mouth=(.005,2.735,.968),crown=(-.003,3.050,.89),earR=(-.136,2.872,.90),earL=(.128,2.870,.89))
GOAL={'foot.R':(-.245,.700,.575),'foot.L':(.262,.700,.585),'lowerleg01.R':(-.205,1.215,.665),'lowerleg01.L':(.235,1.215,.670),'lowerarm01.R':(-.425,2.235,.665),'wrist.R':(-.405,2.190,.915),'lowerarm01.L':(.480,2.280,.680),'wrist.L':(.632,1.985,.850)}
def marks(v):
    f=np.unique(base()[1]);h=f[v[f,1]>v[f,1].max()-.30];n=h[np.argmax(v[h,2])];cr=h[np.argmax(v[h,1])];L=h[np.abs(v[h,1]-v[n,1]-.02)<.045];e1=L[np.argmax(v[L,0])];e2=L[np.argmin(v[L,0])]
    f2=f[(np.abs(v[f,0])<.003)];k=v[f].max(0)[1]/1.7468;lip=f2[np.argmin(np.abs(v[f2,1]-1.5695*k)+np.abs(v[f2,2]-.163*k)*3)]
    return dict(nose=v[n],crown=v[cr],earL=v[e1],earR=v[e2],eyeL=v[_joint('joint-l-eye')].mean(0)+[0,0,.012],eyeR=v[_joint('joint-r-eye')].mean(0)+[0,0,.012],mouth=v[lip])
def solve(s=1.43,verbose=True):
    v=shaped(**SH);v=(v-[0,v[base()[1]].reshape(-1,3)[:,1].min(),0])*s;M=marks(v);only={k:('head',p) for k,p in M.items()};J0=pose(v,{},only)
    def P_(q):return {'root':(q[3],q[4],q[5]),'spine':(0,q[6],0),'neck':(q[7]*.4,q[8],0),'head':(q[7]*.6,q[9],q[10])}
    def f(q):
        j=pose(v,P_(q),only);off=q[:3]-j['root']*0;r=[(j[k]+off-MEAS[k])*(1 if k!='crown' else .6)*100 for k in MEAS]
        for sd in'LR':
            h=j['upperleg01.'+sd]+off;a=V(*GOAL['foot.'+sd]);L=np.linalg.norm(J0['upperleg01.'+sd]-J0['lowerleg01.'+sd])+np.linalg.norm(J0['lowerleg01.'+sd]-J0['foot.'+sd]);r.append([(np.linalg.norm(h-a)-L*.992)*80])
        hip=(j['upperleg01.L']+j['upperleg01.R'])/2+off;r.append([(hip[2]-.66)*25,(hip[0]-.0)*40,q[3]*.15,q[4]*.10,q[5]*.3,(q[6]+4)*.12,(q[8]+12)*.08,(q[9]+12)*.08,q[10]*.1]);return np.concatenate(r)
    q=least_squares(f,np.array([0,.55,.65,0,0,0,-4,0,-12,-12,0.])).x;P=P_(q);j=pose(v,P,only);off=q[:3]
    if verbose:
        print('scale',s,'cost',(f(q)**2).sum().round(1),q.round(2));print({k:((j[k]+off-MEAS[k])*1000).round(0).astype(int).tolist() for k in MEAS});print('hips',(j['upperleg01.L']+off).round(3),'sh',(j['upperarm01.L']+off).round(3),(j['upperarm01.R']+off).round(3),'neck',(j['neck01']+off).round(3))
    return v,P,off,(f(q)**2).sum()
if __name__=='__main__':
    for s in(1.40,1.43,1.46,1.5):solve(s)
