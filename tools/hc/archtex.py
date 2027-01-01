import json,struct,io,numpy as np,sys
from PIL import Image
Image.MAX_IMAGE_PIXELS=None
d=open('scan/arch.glb','rb').read();n=struct.unpack('<I',d[12:16])[0];J=json.loads(d[20:20+n]);B=d[28+n:]
bv=J['bufferViews'][J['images'][0]['bufferView']];im=Image.open(io.BytesIO(B[bv.get('byteOffset',0):bv.get('byteOffset',0)+bv['byteLength']])).convert('RGB');print(im.size);A=np.asarray(im)
P=[];C=[];N=[]
def acc(i,k,t):
    a=J['accessors'][i];v=J['bufferViews'][a['bufferView']];o=v.get('byteOffset',0)+a.get('byteOffset',0);return np.frombuffer(B,t,a['count']*k,o).reshape(-1,k)
M=np.array(J['nodes'][0]['matrix']).reshape(4,4).T
for m in J['meshes']:
    q=m['primitives'][0]['attributes'];p=acc(q['POSITION'],3,'<f4')@M[:3,:3].T+M[:3,3];nn=acc(q['NORMAL'],3,'<f4')@M[:3,:3].T;uv=acc(q['TEXCOORD_0'],2,'<f4');x=np.clip((uv[:,0]*A.shape[1]).astype(int),0,A.shape[1]-1);y=np.clip((uv[:,1]*A.shape[0]).astype(int),0,A.shape[0]-1);P.append(p);N.append(nn);C.append(A[y,x])
P=np.vstack(P);N=np.vstack(N);C=np.vstack(C).astype(float);np.savez('scan/tex/col.npz',P=P,N=N,C=C)
for nm,d_ in [('+x',(1,0,0)),('-x',(-1,0,0)),('+z',(0,0,1)),('-z',(0,0,-1))]:
    k=(N@np.array(d_)>.95)&(P[:,1]>-13)&(P[:,1]<5);print(nm,k.sum(),C[k].mean(0).round(),'std',C[k].std(0).round())
g=(N[:,1]>.95)
for h in[(-17.5,-16.4),(0,2),(5.5,8)]:
    k=g&(P[:,1]>h[0])&(P[:,1]<h[1]);print('top',h,k.sum(),C[k].mean(0).round())
k=(P[:,1]>7.5);print('bronze',C[k].mean(0).round(),np.percentile(C[k],[10,50,90],axis=0).round())
# ground brightness map: shadow direction
k=g&(P[:,1]<-16);Q=P[k];c=C[k].mean(1);H=np.zeros((60,60));K=np.zeros((60,60));i=((Q[:,0]+14)/28*59).astype(int).clip(0,59);j=((Q[:,2]-4)/28*59).astype(int).clip(0,59);np.add.at(H,(j,i),c);np.add.at(K,(j,i),1);Image.fromarray(np.where(K>0,H/np.maximum(K,1),0).astype(np.uint8)).resize((600,600),0).save('out/w/b.jpg')
