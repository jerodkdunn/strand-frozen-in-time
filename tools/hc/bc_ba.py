# joint solve of cameras and main planes of the Bomber Command Memorial. local x along the front (right as seen from the park), y toward Piccadilly, h above the floor
import numpy as np,json,sys
from scipy.optimize import least_squares
from PIL import Image
L={}
def add(n,*a):L.setdefault(n,[]).extend(a)
add(123,(313,467,'-c3','-cy','h0'),(445,467,'-c2','-cy','h0'),(575,467,'-c1','-cy','h0'),(705,467,'c1','-cy','h0'),(833,467,'c2','-cy','h0'),(964,467,'c3','-cy','h0'),
 (310,178,'-c3','-cy','hc'),(442,178,'-c2','-cy','hc'),(573,178,'-c1','-cy','hc'),(706,178,'c1','-cy','hc'),(838,178,'c2','-cy','hc'),(970,178,'c3','-cy','hc'),
 (258,96,'-kx','-ky','hk'),(1015,96,'kx','-ky','hk'),(285,50,'-bx','-by','hb'),(992,50,'bx','-by','hb'),(128,70,'-qx','-qy','hq'),(1147,71,'qx','-qy','hq'),(126,190,'-W','-D','hm'),(1150,188,'W','-D','hm'),(128,430,'-W','-D','hd'),(1155,430,'W','-D','hd'),
 (598,404,'-Sf','-Sy','hs'),(683,404,'Sf','-Sy','hs'),(478,440,'-c3','cy','h0'),(541,440,'-c2','cy','h0'),(741,440,'c2','cy','h0'),(803,440,'c3','cy','h0'),(477,296,'-c3','cy','hc'),(541,296,'-c2','cy','hc'),(740,296,'c2','cy','hc'),(803,296,'c3','cy','hc'),)
add(122,(313,327,'-c3','-cy','hc'),(480,343,'-c2','-cy','hc'),(628,360,'-c1','-cy','hc'),(763,374,'c1','-cy','hc'),(880,388,'c2','-cy','hc'),(983,401,'c3','-cy','hc'),(312,678,'-c3','-cy','h0'),
 (270,238,'-kx','-ky','hk'),(1026,341,'kx','-ky','hk'),(295,182,'-bx','-by','hb'),(1002,291,'bx','-by','hb'),(40,163,'-qx','-qy','hq'),(1108,320,'qx','-qy','hq'),(31,312,'-W','-D','hm'),(1113,423,'W','-D','hm'),(27,630,'-W','-D','hd'),(380,446,'-c2','cy','hc'),(580,458,'c1','cy','hc'),(676,463,'c2','cy','hc'))
add(129,(446,384,'-c3','-cy','hc'),(577,396,'-c2','-cy','hc'),(684,408,'-c1','-cy','hc'),(778,419,'c1','-cy','hc'),(865,430,'c2','-cy','hc'),(943,439,'c3','-cy','hc'),(432,281,'-kx','-ky','hk'),(972,371,'kx','-ky','hk'),(430,221,'-bx','-by','hb'),(947,319,'bx','-by','hb'),(222,372,'-W','-D','hm'))
add(130,(1032,338,'Xi','yi','hi'),(145,1077,'-c1','cy','h0'),(150,185,'-c1','cy','hc'),(187,1340,'-Py2','-Pc','h0'),(470,1375,'-Pf','-Pyb','h0'),(150,1250,'-Py2','Pc','h0'),(466,930,'-Sf','-Sy','hs'),(1027,905,'Sf','-Sy','hs'),(233,925,'-Sx','-Sc','hs'),(190,912,'-Sx','Sc','hs'))
add(125,(1048,203,'Xi','yi','hi'),(1070,822,'Xi','yi','h0'),(225,115,'-c1','cy','hc'),(427,768,'-Sf','-Sy','hs'),(1003,735,'Sf','-Sy','hs'),(228,765,'-Sx','-Sc','hs'),(208,748,'-Sx','Sc','hs'))
add(126,(495,768,'-Xi','yi','hi'),(577,353,'-ox','oy','ho'),(55,65,'-ox','-oy','ho'),(575,263,'-ox','oy','hot'),(1060,1762,'Py2','Pc','h0'),(1005,1366,'Sx','Sc','hs'),(613,1795,'Pf','-Pyb','h0'),(932,1802,'Py2','-Pc','h0'),(207,1643,'-Pf','-Pyb','h0'),(625,1370,'Sf','-Sy','hs'),(922,1374,'Sx','-Sc','hs'),(1045,672,'-c1','cy','hc'),(735,760,'-c2','cy','hc'))
add(124,(105,268,'-Xi','yi','hi'),(135,340,'-c3','cy','hc'),(625,298,'-c1','cy','hc'),(135,875,'-Sf','-Sy','hs'),(1035,935,'Sf','-Sy','hs'),(1228,908,'Sx','-Sc','hs'),(1250,225,'c2','cy','hc'),(925,265,'c1','cy','hc'))
add(127,(234,822,'W','-D','hq'),(1097,818,'W','D','hq'),(1097,960,'W','D','ht'),(1100,1072,'W','D','hm'),(1105,1590,'W','D','hd'),(1112,1675,'W','D','h0'),(960,1232,'W','wy','ha'),(972,1577,'W','wy','he'),(975,1675,'W','wy','h0'),(703,832,'wx','wy2','hwk'),(428,795,'wx','wz2','hwk'),(690,1530,'wx1','wy','he'),(445,560,'vx','wy2','hwk'),(47,495,'vx','wz2','hwk'),(445,800,'wx','-wy2','hwk') if 0 else (960,1140,'W','wy2','hwk'))
G=dict(h0=0,hc=6.0,hk=7.7,hb=8.7,hq=8.3,hm=5.9,hd=1.05,hi=6.6,ho=8.6,hot=9.2,hs=1.75,ht=7.2,ha=4.6,he=1.05,hwk=5.6,hwc=4.4,W=11.17,D=4.78,c1=1.36,c2=4.08,c3=6.8,cy=4.9,kx=7.8,ky=5.9,bx=7.3,by=5.3,qx=11.1,qy=4.7,Xi=7.4,yi=4.2,ox=2.6,oy=1.4,Px=2.4,Py=1.1,Py2=2.9,Pc=.6,Pf=2.0,Pyb=1.4,Sf=1.7,Sy=1.1,Sx=2.5,Sc=.5,wy=3.,wy2=3.3,wx=33,wx1=32.5,wyc=2.6,wz2=.7,vx=36)
used=set(k.lstrip('-') for a in L.values() for q in a for k in q[2:]);K=[k for k in G if k in used and k not in('h0','W','D')];ix={k:i for i,k in enumerate(K)}
cam={123:(0,-20,1.6,0,0,85),122:(-9,-21,1.5,12,8,68),129:(-15,-27,.8,30,8,58),130:(-3.2,-5.5,1.7,30,2,75),125:(-2.8,-5.3,1.7,27,8,62),126:(5,-4.8,1.7,-52,14,70),124:(1.5,-4.5,1.5,-10,12,65),127:(48,6,.8,-97,1,34)}
FREE=[int(a[1:]) for a in sys.argv[1:] if a[0]=='f']
CK=[int(a) for a in sys.argv[1:] if a.isdigit()] or list(cam);nk=len(K);P0=np.array([G[k] for k in K]+[v for n in CK for v in(*cam[n],0,0,33 if n==127 and n in FREE else 0)],float);sz={n:Image.open(f'refs/{n}.jpg').size for n in CK};FX={'h0':0.,'W':11.17,'D':4.78}
def proj(q,P,W,H):
    a,b,r=np.radians([q[3],q[4],q[6]]);f=np.array([np.sin(a)*np.cos(b),np.cos(a)*np.cos(b),np.sin(b)]);R=np.array([np.cos(a),-np.sin(a),0]);U=np.cross(R,f);R2=R*np.cos(r)-U*np.sin(r);U2=R*np.sin(r)+U*np.cos(r);d=P-q[:3];z=np.maximum(d@f,.05);k=max(W,H)/2/np.tan(np.radians(q[5])/2);return np.stack([W/2+q[7]*W/100+d@R2/z*k,H/2+q[8]*H/100-d@U2/z*k],1)
I={n:(np.array([[ix.get(k.lstrip('-'),-1) for k in q[2:]] for q in L[n]]),np.array([[-1 if k[0]=='-' else 1 for k in q[2:]] for q in L[n]]),np.array([[FX.get(k.lstrip('-'),0) for k in q[2:]] for q in L[n]])) for n in CK};UV={n:np.array([q[:2] for q in L[n]],float) for n in CK}
def pts(x,n):i,s,f=I[n];return np.where(i>=0,x[i],f)*s
def res(x):
    o=[]
    for i,n in enumerate(CK):q=x[nk+9*i:nk+9*i+9];W,H=sz[n];o.append(((proj(q,pts(x,n),W,H)-UV[n])/max(W,H)*900).ravel());o.append([q[6]*1.5,*(q[7:9]*(.12 if n in FREE else 50)),(q[5]-cam[n][5])*.02])
    o.append((x[:nk]-P0[:nk])*.15);return np.concatenate(o)
def show(x,n,P):
    i=CK.index(n);return proj(x[nk+9*i:nk+9*i+9],np.array(P,float),*sz[n]).round(0)
if __name__=='__main__':
    o=least_squares(res,P0,loss='soft_l1',f_scale=3,max_nfev=90,ftol=1e-5,x_scale=np.r_[np.ones(nk),np.tile([3,3,1,8,5,8,2,3,3],len(CK))]);x=o.x
    for i,n in enumerate(CK):
        q=x[nk+9*i:nk+9*i+9];W,H=sz[n];e=np.linalg.norm(proj(q,pts(x,n),W,H)-UV[n],axis=1)/max(W,H)*900;print(n,q.round(2),'median px',np.median(e).round(2),'max',e.max().round(1),[(L[n][j][2:],round(e[j],1)) for j in np.argsort(-e)[:3]])
    print({k:round(float(x[i]),2) for k,i in ix.items()});json.dump(dict(g={k:float(x[i]) for k,i in ix.items()},cam={n:list(map(float,x[nk+9*i:nk+9*i+9])) for i,n in enumerate(CK)}),open('out/bc_ba.json','w'))

    if 122 in CK:g=dict(zip(K,x));print('122 inner',[(k,show(x,122,[(sg*g[k],g['cy'],g['hc'])])[0].tolist()) for k in('c3','c2','c1') for sg in(-1,1)])
