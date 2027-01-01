import sys;sys.path.insert(0,'tools/hc')
from ra_ba import *
d=json.load(open('out/ra_ba.json'))
def pj(n,p):q=np.array(d['cam'][str(n)]);W,H=sz[n];return proj(q,np.array([p],float),W,H)[0].round(1)
def ray(n,u,v):
    q=np.array(d['cam'][str(n)]);W,H=sz[n];a,b,r=np.radians([q[3],q[4],q[6]]);f=np.array([np.sin(a)*np.cos(b),np.cos(a)*np.cos(b),np.sin(b)]);R=np.array([np.cos(a),-np.sin(a),0]);U=np.cross(R,f);R2=R*np.cos(r)-U*np.sin(r);U2=R*np.sin(r)+U*np.cos(r);k=max(W,H)/2/np.tan(np.radians(q[5])/2);return q[:3],f+R2*(u-W/2)/k-U2*(v-H/2)/k
def onT(n,u,v,t):o,e=ray(n,u,v);return (o+e*(t-o[0])/e[0]).round(2)
def onN(n,u,v,t):o,e=ray(n,u,v);return (o+e*(t-o[1])/e[1]).round(2)
def onH(n,u,v,t):o,e=ray(n,u,v);return (o+e*(t-o[2])/e[2]).round(2)
