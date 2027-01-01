# writes the solved cameras into cams.json, and puts the airmen's feet on the slab
import json,math,numpy as np
from PIL import Image
S=json.load(open('out/bc_ba.json'));C=json.load(open('cams.json'));O=(-1830.9,-723.25);X=(.8065,.591);Z=16.41;rot=math.degrees(math.atan2(X[1],X[0]))
for n,q in S['cam'].items():
    if abs(q[7])+abs(q[8])>1:continue
    C[n]=dict(p=[round(O[0]+X[0]*q[0]-X[1]*q[1],3),round(O[1]+X[1]*q[0]+X[0]*q[1],3),round(Z+q[2],3)],yaw=round((q[3]-rot)%360,3),pitch=round(q[4],3),roll=round(q[6],3),fov=round(q[5],3))
json.dump(C,open('cams.json','w'))
def onH(n,u,v,h):
    q=S['cam'][str(n)];W,H=Image.open(f'refs/{n}.jpg').size;a,b,r=np.radians([q[3],q[4],q[6]]);f=np.array([np.sin(a)*np.cos(b),np.cos(a)*np.cos(b),np.sin(b)]);R=np.array([np.cos(a),-np.sin(a),0]);U=np.cross(R,f);R2=R*np.cos(r)-U*np.sin(r);U2=R*np.sin(r)+U*np.cos(r);k=max(W,H)/2/np.tan(np.radians(q[5])/2);d=f+R2*(u-W/2-q[7]*W/100)/k-U2*(v-H/2-q[8]*H/100)/k;t=(h-q[2])/d[2];return (np.array(q[:3])+d*t)[:2].round(2),
if __name__=='__main__':
    hs=S['g']['hs'];F=dict(A={130:((475,920),(570,910)),124:((225,880),(415,880)),125:((440,750),(545,740))},B={130:((760,890),(885,905)),124:((705,855),(800,905)),125:((740,705),(855,735))},C={130:((995,890),(925,885)),124:((1005,850),(1125,900)),125:((975,715),(895,705)),126:((840,1350),(760,1300))},D={130:((255,905),(370,890)),125:((250,740),(350,720))},E={130:((600,885),(700,885)),125:((597,705),(690,680))},F={124:((465,825),(585,830))},G={126:((945,1330),(1010,1330))})
    for k,v in F.items():
        for n,p in v.items():print(k,n,*[tuple(onH(n,*q,hs+.03)[0].tolist()) for q in p])
