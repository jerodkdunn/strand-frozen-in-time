"""A web of points shared by many photographs: solve every camera and every point's true place together. Pinhole cameras: position, yaw, pitch, roll, focal length."""
import numpy as np,math
from scipy.optimize import least_squares
def ray(a):
    y,p,r=np.radians(a[3:6]);d=np.array([-math.sin(y)*math.cos(p),math.sin(p),-math.cos(y)*math.cos(p)]);x=np.cross(d,[0,1.,0]);x/=np.linalg.norm(x);u=np.cross(x,d);c,s=math.cos(r),math.sin(r);return x*c+u*s,-x*s+u*c,d
def shoot(a,P,wh):
    x,u,d=ray(a);q=np.atleast_2d(P)-a[:3];z=np.maximum(q@d,.05);f=math.exp(a[6])*max(wh);return np.stack([wh[0]/2+f*(q@x)/z,wh[1]/2-f*(q@u)/z],1)
def solve(start,views,pairs=(),mid=(),rules=lambda q:[],turned=(),keep=.25,it=200):
    """start: name->guess; views: name->dict(az,dist,wh,h,marks); pairs: mirrored names; mid: names on the centre line. az is where the camera stands, degrees from the front towards the left side"""
    K=list(start);X0=np.array([start[k] for k in K],float);C0=[];V=list(views.values())
    for v in V:
        a=math.radians(v['az']);t=X0[[K.index(k) for k in v['marks']]].mean(0);D=v.get('dist',12);C0.append([t[0]+D*math.sin(a),v.get('h',-1.2),t[2]+D*math.cos(a),v['az'],math.degrees(math.atan2(t[1]-v.get('h',-1.2),D)),0,math.log(v.get('f',1.05))])
    C0=np.array(C0);S=np.array([3,1.,3,8,5,2,.25]);n=len(K)*3
    def f(x):
        X=X0+x[:n].reshape(-1,3);C=C0+x[n:].reshape(-1,7)*S;r=[x[:n]*keep,(x[n:].reshape(-1,7)*[.05,4.,.05,.3,.05,.8,1.1]).ravel(),[(C[i,3]-v['az'])*v['azw'] for i,v in enumerate(V) if 'azw' in v]]
        for v,a in zip(V,C):
            i=[K.index(k) for k in v['marks']];m=np.array([w[:2] for w in v['marks'].values()],float);w=np.array([w[2] if len(w)>2 else 1. for w in v['marks'].values()]);r.append(((shoot(a,X[i],v['wh'])-m)/max(v['wh'])*250*w[:,None]).ravel())
        q=dict(zip(K,X));q0=q
        if turned:                      # these parts are symmetrical about an axis of their own, turned by q['turn'][0]
            t=q['turn'][0];co,si=math.cos(t),math.sin(t);q=dict(q)
            for k in turned:x,y,z=q[k]-[0,0,.5];q[k]=np.array([co*x-si*z,y,si*x+co*z+.5])
        for a,b in pairs:r.append((q[a]*[1,1,1]+q[b]*[1,-1,-1])*[6,8,8])
        for a in mid:r.append(np.array([q[a][0]*10]))
        r.append(np.array(rules(q0),float).ravel());return np.concatenate(r)
    R=least_squares(f,np.zeros(n+7*len(V)),loss='soft_l1',f_scale=1.5,max_nfev=it);X=X0+R.x[:n].reshape(-1,3);C=C0+R.x[n:].reshape(-1,7)*S
    for (k,v),a in zip(views.items(),C):
        i=[K.index(j) for j in v['marks']];e=shoot(a,X[i],v['wh'])-np.array([w[:2] for w in v['marks'].values()]);D=np.linalg.norm(X[i]-a[:3],axis=1);e=e*D[:,None]/(math.exp(a[6])*max(v['wh']))*100;m=np.hypot(*e.T);print(k,'stands %.0f deg, %.1f m off, eye %.1f, pitch %.0f, lens %.2f'%(a[3],math.hypot(a[0],a[2]-X[:,2].mean()),a[1],a[4],math.exp(a[6])),'miss %.1f cm'%np.median(m),{j:e[q].round().tolist() for q,j in enumerate(v['marks']) if m[q]>9})
    return dict(zip(K,X)),dict(zip(views,C))
