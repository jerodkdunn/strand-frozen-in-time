"""Anteros: the body posed to five photographs at once, each with its own camera (perspective: distance = focal length / scale)."""
from body import *
from fitpose import marks
from scipy.optimize import least_squares
import sys,json
SH=dict(sex='male',age='young',muscle='averagemuscle',more={'universal-male-young-maxmuscle-minweight':.25,'universal-male-young-averagemuscle-minweight':.75,'measure-upperleg-height-decr':.7,'measure-lowerleg-height-decr':.7,'torso-scale-horiz-decr':.35,'measure-waist-circ-decr':.4,'hip-scale-horiz-decr':.3})
START={'root':(-15,-15,-38),'spine':(5,-10,-8),'neck':(0,0,0),'head':(25,-10,-20),'move':(0,0,0),'arm.L':(.55,-.15,.8),'fore.L':(.25,.0,.95),'hand.L':(.1,.1,1),'arm.R':(-.8,0,-.55),'fore.R':(.35,-.15,.9),'hand.R':(.7,0,.6),'thigh.L':(.05,-1,.2),'shin.L':(0,-1,-.28),'foot.L':(.1,-.75,.6),'thigh.R':(-.1,-.7,-.7),'shin.R':(0,.2,-1),'foot.R':(-.1,-.9,-.4)}
S='upperarm01.';E_='lowerarm01.';W='wrist.';H='upperleg01.';K='lowerleg01.';A='foot.';T='toe2-1.'
VIEWS={ # image: focal px, first guess of yaw,pitch,log scale; marks
 59:(3164,(80,-38,5.7),{S+'L':(560,353),E_+'L':(521,371,.7),W+'L':(449,367),H+'L':(650,492,.6),K+'L':(626,592),A+'L':(662,722),T+'L':(646,744,.7),K+'R':(738,566),A+'R':(868,541),T+'R':(893,595),'eyeL':(513,305),'nose':(508,316,.7),'chin':(517,337),'navel':(588,455,.8),'nape':(574,332,.7),'crown':(532,268,.8),'finger3-1.R':(540,410,.7),S+'R':(566,366,.3)}),
 60:(6500,(-10,-38,6.35),{H+'R':(312,850,.6),S+'L':(606,640),E_+'L':(660,692),W+'L':(772,696),S+'R':(440,588),E_+'R':(305,602),W+'R':(348,582),H+'L':(415,880,.5),K+'L':(390,1035),A+'L':(325,1290),T+'L':(318,1335,.7),K+'R':(255,1000),A+'R':(330,1105),T+'R':(268,1180),'crown':(622,446),'nose':(610,518,.6),'chin':(597,560,.7),'pit':(512,606),'navel':(372,785)}),
 61:(4000,(-10,-28,6.05),{H+'R':(432,838,.6),S+'L':(668,690),E_+'L':(717,748),W+'L':(808,770),S+'R':(530,628),E_+'R':(425,640),W+'R':(462,632),H+'L':(508,865,.5),K+'L':(510,1005),A+'L':(462,1205),T+'L':(465,1245,.7),K+'R':(393,930),A+'R':(445,970),T+'R':(385,1035),'crown':(668,532),'nose':(676,598),'chin':(655,625),'pit':(600,655),'navel':(489,797)}),
 64:(5200,(-20,-18,5.55),{H+'R':(286,508,.6),S+'L':(486,440),E_+'L':(517,490),W+'L':(574,516),S+'R':(384,385),E_+'R':(307,374),W+'R':(342,382),H+'L':(352,545,.5),K+'L':(357,625),A+'L':(314,752),T+'L':(326,780,.7),A+'R':(252,560,.6),T+'R':(226,585),'crown':(470,337),'nose':(487,386),'eyeR':(478,371,.6),'chin':(472,398),'pit':(424,407),'navel':(352,492)}),
 62:(4650,(-20,-14,4.8),{H+'R':(361,514,.6),S+'L':(469,472),E_+'L':(492,500),W+'L':(521,518),S+'R':(419,440),E_+'R':(377,435),W+'R':(394,441),H+'L':(401,527,.5),K+'L':(401,582),A+'L':(377,655),T+'L':(385,672,.7),T+'R':(341,551),'crown':(466,417),'nose':(473,440),'chin':(466,447),'pit':(439,452),'navel':(402,498,.7)})}
def cam(a,p,f,c0):
    y,q,r=np.radians(a[:3]);X=np.array([math.cos(y),0,-math.sin(y)]);D=np.array([math.sin(y)*math.cos(q),math.sin(q),math.cos(y)*math.cos(q)]);U=np.cross(D,X);cr,sr=math.cos(r),math.sin(r);p=p-c0;s=math.exp(a[3]);k=1/(1-(p@D)*s/f);x=(p@X)*k;h=(p@U)*k;return np.stack([a[4]+s*(x*cr-h*sr),a[5]-s*(x*sr+h*cr)],1)
C0=np.array([0,1.,0.])
def solve(v,start,cams=None,stiff=1.,nf=80,verb=True):
    M=marks(v);Kk=[k for k in start if k!='move' and not k.startswith('curl')];rt=('root','spine','neck','head');sc=lambda k:40. if k in rt else 1.
    x0=np.concatenate([np.array(start[k][:3],float)/sc(k) for k in Kk]);n=len(x0);wt=np.concatenate([np.full(3,{'root':4.,'spine':6.,'neck':4.,'head':1.2}.get(k,2. if 'hand' in k else .6)) for k in Kk])
    def P(x):
        q=dict(start)
        for i,k in enumerate(Kk):q[k]=tuple(x[3*i:3*i+3]*sc(k))+tuple(start[k][3:])
        return q
    J=pose(v,P(x0),only=M);G={}
    for k,(f,(y,p,l),m) in VIEWS.items():
        if cams:G[k]=np.array(cams[k],float);continue
        a=np.array([y,p,0,l,0,0.]);e=np.array([m[j][:2] for j in m])-cam(a,np.array([J[j] for j in m]),f,C0);a[4:]=np.median(e,0);G[k]=a
    ks=list(G);us=np.array([1,1,1,.03,20,20])*5
    def f(x):
        J=pose(v,P(x[:n]),only=M);r=[(x[:n]-x0)*.15*stiff*wt]
        for i in range(0,n,3):
            k=Kk[i//3]
            if k not in rt:r.append([.3*(np.linalg.norm(x[i:i+3])-1)])
        for i,k in enumerate(ks):
            d=x[n+6*i:n+6*i+6];a=G[k]+d*us;fo,_,m=VIEWS[k];r.append([d[2]*2.5]);k==59 and r.append([(a[0]-86)*.12]);uv=np.array([m[j][:2] for j in m],float);w=np.array([m[j][2] if len(m[j])>2 else 1. for j in m]);r.append(((cam(a,np.array([J[j] for j in m]),fo,C0)-uv)/math.exp(a[3])*8*w[:,None]).ravel())
        return np.concatenate(r)
    R=least_squares(f,np.concatenate([x0,np.zeros(6*len(ks))]),loss='soft_l1',f_scale=.4,max_nfev=nf);q=P(R.x[:n]);cm={k:(G[k]+R.x[n+6*i:n+6*i+6]*us) for i,k in enumerate(ks)};J=pose(v,q,only=M);tot=[]
    for k in ks:
        fo,_,m=VIEWS[k];e=(cam(cm[k],np.array([J[j] for j in m]),fo,C0)-np.array([m[j][:2] for j in m]))/math.exp(cm[k][3])*100;tot+=list(np.hypot(*e.T))
        if verb:print(k,'yaw %.0f pitch %.0f roll %.1f'%tuple(cm[k][:3]),'px/m %.0f dist %.1f'%(math.exp(cm[k][3]),fo/math.exp(cm[k][3])),'mean %.1f cm'%np.hypot(*e.T).mean(),{j:e[i].round(1).tolist() for i,j in enumerate(m) if np.hypot(*e[i])>3.5})
    print('mean miss cm %.2f'%np.mean(tot));return q,cm,J,np.mean(tot)
def body():
    v=shaped(**SH);return v-[0,v[base()[1]].reshape(-1,3)[:,1].min(),0]
if __name__=='__main__':
    v=body();q,cm,J,_=solve(v,START);json.dump(dict(pose={k:[round(float(x),4) for x in a] for k,a in q.items()},cams={str(k):[round(float(x),4) for x in a] for k,a in cm.items()}),open('eros_pose.json','w'),indent=0)
    for k,a in q.items():print(k,np.round(a,2).tolist())
    # second round: let the shoulder blades move, starting from where they are now
    for sd in'LR':a=J['clavicle.'+sd] if 'clavicle.'+sd in J else None;d=J['clavicle.%s^'%sd]-J['clavicle.'+sd];q['clavicle.'+sd]=tuple(d/np.linalg.norm(d))
    q,cm,J,_=solve(v,q,cm,stiff=.5);json.dump(dict(pose={k:[round(float(x),4) for x in a] for k,a in q.items()},cams={str(k):[round(float(x),4) for x in a] for k,a in cm.items()}),open('eros_pose.json','w'),indent=0)
    for k,a in q.items():print(k,np.round(a,2).tolist())
