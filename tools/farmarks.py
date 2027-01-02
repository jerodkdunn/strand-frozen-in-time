"""farmarks.py : the landmarks beyond the detailed pieces -> dist/fm.bin, and hides the plain far-city blocks they stand on (city.bin, piece number 255).
Models from survey/landmarks (OpenCities: ODbL / MIT, see README). Parts are sorted large to small, so far away only the large ones need drawing.
  /tmp/s/venv/bin/python tools/farmarks.py [survey folder]"""
import sys,os,json,struct,zlib,numpy as np,shapely
from scipy.sparse import coo_matrix
from scipy.sparse.csgraph import connected_components
S=sys.argv[1] if len(sys.argv)>1 else '/home/user/london-digital-twin/survey/landmarks'
NO={'lambeth-palace-garden-wall','exhibition-road-1','exhibition-road-2','exhibition-road-3','handyside-gardens'}
M=json.load(open(S+'/models.json'));BX=[a['box'] for a in json.load(open('dist/areas.json'))]+[[-560,-400,500,340]]
mid=lambda m:((m['box'][0]+m['box'][2])/2,(m['box'][1]+m['box'][3])/2)
M=[m for m in M if m['id'] not in NO and not any(b[0]<mid(m)[0]<b[2] and b[1]<mid(m)[1]<b[3] for b in BX)]
H=[];out=[];FP=[]
for m in M:
    b=open(f"{S}/glb/{m['id']}.glb",'rb').read();l=struct.unpack_from('<I',b,12)[0];j=json.loads(b[20:20+l]);o=28+l
    def acc(i):
        a=j['accessors'][i];v=j['bufferViews'][a['bufferView']];n=a['count']*{'SCALAR':1,'VEC3':3}[a['type']];return np.frombuffer(b,{5126:'<f4',5123:'<u2',5125:'<u4'}[a['componentType']],n,o+v.get('byteOffset',0)+a.get('byteOffset',0)).reshape(a['count'],-1)
    P=[];C=[];I=[];nv=0
    for q in j['meshes'][0]['primitives']:
        p=acc(q['attributes']['POSITION']).astype(float);ix=acc(q['indices']).ravel().astype(int);mt=j['materials'][q['material']];nm=mt['name'];hx=nm.split('#')[-1];c=[int(hx[k:k+2],16) for k in(0,2,4)]
        gl=nm.split()[0] in('glass','lit') or m['id'] in('walkie-talkie','gherkin','shard','cheesegrater','lloyds') and c[2]-c[0]>=12
        if c[0]-c[2]>70:y=sum(c)/3;c=[round((y+(v-y)*.72)*.93) for v in c] # toy reds and yellows -> weathered brick
        r=np.round(p*50).astype(int);u,iv=np.unique(r,axis=0,return_inverse=True);iv=iv.ravel();P.append(u);C.append(np.tile([*c,0 if gl else 255],(len(u),1)));I.append(iv[ix].reshape(-1,3)+nv);nv+=len(u)
    P=np.concatenate(P);C=np.concatenate(C);I=np.concatenate(I)
    ok=(I[:,0]!=I[:,1])&(I[:,1]!=I[:,2])&(I[:,0]!=I[:,2]);I=I[ok]
    P[:,1]=np.where(P[:,1]<15,np.minimum(P[:,1],0)-200,P[:,1]) # feet go 4 m down: the far ground is coarse
    _,lb=connected_components(coo_matrix((np.ones(len(I)*2),(np.r_[I[:,0],I[:,1]],np.r_[I[:,1],I[:,2]])),(nv,nv)),False)
    k=lb.max()+1;lo=np.full((k,3),1e9);hi=-lo;np.minimum.at(lo,lb,P);np.maximum.at(hi,lb,P);sz=np.sort((hi-lo)/50,1);sz=np.sqrt(np.maximum(sz[:,1],.05)*sz[:,2])[lb[I[:,0]]];od=np.argsort(-sz,kind='stable');I=I[od];sz=sz[od]
    cut=[int((sz>=t).sum())*3 for t in(8,4,2,1)]+[len(I)*3]
    assert abs(P).max()<32767,m['id'];big=nv>65535;H.append(dict(id=m['id'],x=m['x'],y=m['y'],z=m['z'],nv=nv,ni=len(I)*3,cut=cut));out+=[P.astype('<i2').tobytes(),C.astype('u1').tobytes(),I.astype('<u4').tobytes()]
    t=[shapely.Polygon([(P[v,0]/50+m['x'],-P[v,2]/50+m['y']) for v in f]) for f in I[:] if P[f,1].max()>150];FP.append(shapely.union_all(shapely.buffer(np.array([g for g in t if g.area>.3]),.05)));print(m['id'],nv,len(I),cut,'ground',round(FP[-1].area))
h=json.dumps(H,separators=(',',':')).encode();h+=b' '*(-len(h)%4);body=b''.join(x+b'\0'*(-len(x)%4) for x in out);z=zlib.compressobj(9,zlib.DEFLATED,-15);d=z.compress(struct.pack('<I',len(h))+h+body)+z.flush();open('dist/fm.bin','wb').write(d);print(len(H),'models',sum(q['ni'] for q in H)//3,'triangles',len(d)//1024,'KB')
b=bytearray(open('dist/city.bin','rb').read());n=struct.unpack_from('<I',b,4)[0];K=[b[12+i*10] for i in range(n)];o=12+n*10;tot=sum(K);X=np.frombuffer(bytes(b),'<i2',tot,o)/4;Y=np.frombuffer(bytes(b),'<i2',tot,o+tot*2)/4;k=c=0;T=shapely.STRtree(FP)
for i in range(n):
    q=12+i*10+6;g=shapely.Polygon(list(zip(X[k:k+K[i]],Y[k:k+K[i]]))).buffer(0);k+=K[i]
    if b[q]==255:b[q]=0
    if b[q] or not g.area:continue
    if sum(FP[t].intersection(g).area for t in T.query(g))>.45*g.area:b[q]=255;c+=1
open('dist/city.bin','wb').write(b);print(c,'plain blocks give way')
