# joint solve of cameras and tier planes of the artillery memorial. local axes: t east-ish, n north-ish (=-s), h above the terrace
import numpy as np,json,sys
from scipy.optimize import least_squares
from PIL import Image
# photo: list of (u,v, tname, nname, hname). '-name' mirrors
L={}
def add(n,*a):L.setdefault(n,[]).extend(a)
E='-'
# 89 and 97: from the east
add(89,(242,727,'At','As','h1'),(237,786,'At','As','h0'),(397,735,'AEt','AEs','h1'),(752,735,'AEt','AEn','h1'),(752,790,'AEt','AEn','h0'),(517,735,'PEt','PEs','h1'),(646,734,'PEt','PEn','h1'),(506,797,'PEt','PEs','h0'),(647,797,'PEt','PEn','h0'),(1157,740,'At','An','h1'),(1160,793,'At','An','h0'),(1213,739,'NAt','NAn','h1'),
 (290,705,'Bt','Bs','h2'),(288,723,'Bt','Bs','h1'),(430,708,'BEt','BEs','h2'),(431,727,'BEt','BEs','h1'),(718,712,'BEt','BEn','h2'),(721,730,'BEt','BEn','h1'),(1098,719,'Bt','Bn','h2'),(1099,735,'Bt','Bn','h1'),(528,706,'QEt','QEs','h2f'),(527,732,'QEt','QEs','h1'),(630,706,'QEt','QEn','h2f'),(630,732,'QEt','QEn','h1'),
 (448,550,'CEtt','CEst','h3'),(432,705,'CEtb','CEsb','h2'),(709,562,'CEtt','CEnt','h3'),(717,712,'CEtb','CEnb','h2'),(1070,574,'Ctt','Cnt','h3'),(1093,717,'Ctb','Cnb','h2'),
 (340,502,'Dtt','Dst','h4a'),(337,555,'Dtb','Dsb','h3'),(1038,509,'Dtt','Dnt','h4c'),(1053,571,'Dtb','Dnb','h3'),(472,480,'DEtt','DEst','h4b'),(467,555,'DEtb','DEsb','h3'),(694,487,'DEtt','DEnt','h4b'),(696,560,'DEtb','DEnb','h3'),
 (368,447,'Ett','Est','h5'),(367,484,'Ett','Est','he'),(917,466,'Ett','Ent','h5'),(922,513,'Etb','Enb','h4a'),(496,393,'FEtt','FEst','h6'),(488,480,'FEtb','FEsb','h4b'),(678,399,'FEtt','FEnt','h6'),(680,485,'FEtb','FEnb','h4b'),(813,413,'Gt','Gn','h7'),(816,460,'Gt','Gn','h5'))
add(97,(149,722,'At','As','h1'),(147,768,'At','As','h0'),(367,725,'PEt','PEs','h1'),(497,725,'PEt','PEn','h1'),(602,725,'AEt','AEn','h1'),(1000,724,'At','An','h1'),(1082,725,'NAt','NAn','h1'),(1084,767,'NAt','NAn','h0'),
 (190,702,'Bt','Bs','h2'),(189,720,'Bt','Bs','h1'),(386,700,'QEt','QEs','h2f'),(486,700,'QEt','QEn','h2f'),(385,722,'QEt','QEs','h1'),(487,722,'QEt','QEn','h1'),(576,703,'BEt','BEn','h2'),(577,721,'BEt','BEn','h1'),(948,702,'Bt','Bn','h2'),(950,722,'Bt','Bn','h1'),
 (313,565,'CEtt','CEst','h3'),(311,700,'CEtb','CEsb','h2'),(565,564,'CEtt','CEnt','h3'),(574,703,'CEtb','CEnb','h2'),(932,567,'Ctt','Cnt','h3'),(944,702,'Ctb','Cnb','h2'),
 (215,512,'Dtt','Dst','h4a'),(214,566,'Dtb','Dsb','h3'),(931,497,'Dtt','Dnt','h4c'),(933,566,'Dtb','Dnb','h3'),(332,490,'DEtt','DEst','h4b'),(329,564,'DEtb','DEsb','h3'),(550,490,'DEtt','DEnt','h4b'),(554,564,'DEtb','DEnb','h3'),
 (241,458,'Ett','Est','h5'),(240,498,'Etb','Esb','he'),(794,457,'Ett','Ent','h5'),(795,512,'Etb','Enb','h4a'),(349,400,'FEtt','FEst','h6'),(347,490,'FEtb','FEsb','h4b'),(538,400,'FEtt','FEnt','h6'),(542,490,'FEtb','FEnb','h4b'),(703,402,'Gt','Gn','h7'),(703,455,'Gt','Gn','h5'))
m=lambda *n:n
W=lambda t:'-'+t
add(90,(571,778,W('AEt'),'AEn','h1'),(1020,778,W('AEt'),'AEs','h1'),(715,778,W('PEt'),'PEn','h1'),(885,778,W('PEt'),'PEs','h1'),(1207,779,W('At'),'As','h1'),(13,785,W('At'),'An','h1'),
 (88,762,W('Bt'),'Bn','h2'),(86,785,W('Bt'),'Bn','h1'),(612,757,W('BEt'),'BEn','h2'),(612,778,W('BEt'),'BEn','h1'),(977,755,W('BEt'),'BEs','h2'),(977,779,W('BEt'),'BEs','h1'),(1153,754,W('Bt'),'Bs','h2'),(1160,779,W('Bt'),'Bs','h1'),(735,745,W('QEt'),'QEn','h2f'),(861,745,W('QEt'),'QEs','h2f'),
 (119,563,W('Ctt'),'Cnt','h3'),(102,752,W('Ctb'),'Cnb','h2'),(1120,558,W('Ctt'),'Cst','h3'),(1148,752,W('Ctb'),'Csb','h2'),(624,558,W('CEtt'),'CEnt','h3'),(615,757,W('CEtb'),'CEnb','h2'),(961,557,W('CEtt'),'CEst','h3'),(976,752,W('CEtb'),'CEsb','h2'),
 (129,470,W('Dtt'),'Dnt','h4c'),(127,562,W('Dtb'),'Dnb','h3'),(641,456,W('DEtt'),'DEnt','h4b'),(639,557,W('DEtb'),'DEnb','h3'),(937,455,W('DEtt'),'DEst','h4b'),(941,555,W('DEtb'),'DEsb','h3'),
 (317,415,W('Ett'),'Ent','h5'),(315,487,W('Etb'),'Enb','h4a'),(1067,412,W('Ett'),'Est','h5'),(1070,487,W('Etb'),'Esb','h4a'),(664,338,W('FEtt'),'FEnt','h6'),(661,455,W('FEtb'),'FEnb','h4b'),(911,337,W('FEtt'),'FEst','h6'),(916,452,W('FEtb'),'FEsb','h4b'),(450,341,W('Gt'),'Gn','h7'),(450,415,W('Gt'),'Gn','h5'))
add(91,(365,623,'PSt','PSs','h1'),(357,692,'PSt','PSs','h0'),(305,621,W('PSt'),'PSs','h1'),(305,685,W('PSt'),'PSs','h0'),(508,625,'At','As','h1'),(506,696,'At','As','h0'),(671,626,'AEt','AEs','h1'),(671,690,'AEt','AEs','h0'),(803,629,'PEt','PEs','h1'),(804,690,'PEt','PEs','h0'),(1053,632,'At','An','h1'),(1054,668,'At','An','h0'),
 (537,598,'Bt','Bs','h2'),(536,623,'Bt','Bs','h1'),(683,602,'BEt','BEs','h2'),(683,625,'BEt','BEs','h1'),(1021,612,'Bt','Bn','h2'),(1024,630,'Bt','Bn','h1'),(800,600,'QEt','QEs','h2f'),(800,628,'QEt','QEs','h1'),(367,594,'QSt','QSs','h2f'),(328,596,W('QSt'),'QSs','h2f'),
 (684,448,'CEtt','CEst','h3'),(682,600,'CEtb','CEsb','h2'),(1001,513,'Ctt','Cnt','h3'),(555,357,'Dtt','Dst','h4a'),(551,428,'Dtb','Dsb','h3'),(683,362,'DEtt','DEst','h4b'),(683,447,'DEtb','DEsb','h3'),(986,469,'Dtt','Dnt','h4c'),(990,507,'Dtb','Dnb','h3'),(503,345,'DSt','DSst','h4b'),(502,428,'DSb','DSsb','h3'),
 (561,302,'Ett','Est','h5'),(560,342,'Ett','Est','he'),(922,413,'Ett','Ent','h5'),(925,455,'Etb','Enb','h4a'),(684,274,'FEtt','FEst','h6'),(682,362,'FEtb','FEsb','h4b'),(809,322,'FEtt','FEnt','h6'),(814,394,'FEtb','FEnb','h4b'),(840,367,'Gt','Gn','h7'),(280,752,'Tt','Ts','h0'),(273,845,'Tt','Ts','hg'))
add(93,(497,1501,W('PSt'),'PSs','h1'),(878,1498,'PSt','PSs','h1'),(495,1655,W('PSt'),'PSs','h0'),(882,1655,'PSt','PSs','h0'),(189,1505,W('At'),'As','h1'),(186,1648,W('At'),'As','h0'),(1182,1502,'At','As','h1'),(1186,1643,'At','As','h0'),
 (549,1431,W('QSt'),'QSs','h2f'),(834,1430,'QSt','QSs','h2f'),(250,1458,W('Bt'),'Bs','h2'),(248,1500,W('Bt'),'Bs','h1'),(1110,1454,'Bt','Bs','h2'),(1114,1499,'Bt','Bs','h1'),
 (414,1077,W('CSt'),'CSst','h3'),(396,1452,W('CSb'),'CSsb','h2'),(944,1077,'CSt','CSst','h3'),(971,1452,'CSb','CSsb','h2'),(296,1086,W('Ctt'),'Cst','h3'),(1057,1084,'Ctt','Cst','h3'),
 (456,890,W('DSt'),'DSst','h4b'),(449,1077,W('DSb'),'DSsb','h3'),(899,889,'DSt','DSst','h4b'),(908,1076,'DSb','DSsb','h3'),(336,950,W('Dtt'),'Dst','h4a'),(330,1085,W('Dtb'),'Dsb','h3'),(1017,951,'Dtt','Dst','h4a'),(1026,1084,'Dtb','Dsb','h3'),
 (390,820,W('Ett'),'Est','h5'),(960,821,'Ett','Est','h5'),(964,950,'Etb','Esb','h4a'),(363,779,W('FEtt'),'FEst','h6'),(973,779,'FEtt','FEst','h6'))
add(92,(617,600,'PSt','PSs','h1'),(617,648,'PSt','PSs','h0'),(734,597,'At','As','h1'),(734,647,'At','As','h0'),(826,595,'AEt','AEs','h1'),(923,593,'PEt','PEs','h1'),(1092,589,'At','An','h1'),(1094,620,'At','An','h0'),(606,576,'QSt','QSs','h2f'),(919,571,'QEt','QEs','h2f'),(755,575,'Bt','Bs','h2'),(1063,578,'Bt','Bn','h2'),
 (825,455,'CEtt','CEst','h3'),(1047,488,'Ctt','Cnt','h3'),(732,393,'Dtt','Dst','h4a'),(730,446,'Dtb','Dsb','h3'),(1035,455,'Dtt','Dnt','h4c'),(1037,487,'Dtb','Dnb','h3'),(818,390,'DEtt','DEst','h4b'),(819,450,'DEtb','DEsb','h3'),(732,350,'Ett','Est','h5'),(980,409,'Ett','Ent','h5'),(982,441,'Etb','Enb','h4a'),(813,318,'FEtt','FEst','h6'),(812,390,'FEtb','FEsb','h4b'),(900,344,'FEtt','FEnt','h6'),(904,405,'FEtb','FEnb','h4b'),(707,673,'Tt','Ts','h0'),(709,723,'Tt','Ts','hg'),(372,795,'LEt','LEs','hg'),(371,870,'LEt','LEs','hf'),(777,728,'LEt','LEn','hg'),(273,758,'LSt','LEs','hg'),(198,783,'LSt','LSs','hg'))
add(95,(431,1400,'PEt','PEs','h1'),(428,1637,'PEt','PEs','h0'),(912,1398,'PEt','PEn','h1'),(927,1637,'PEt','PEn','h0'),(103,1393,'AEt','AEs','h1'),(90,1590,'AEt','AEs','h0'),(497,1304,'QEt','QEs','h2f'),(497,1395,'QEt','QEs','h1'),(845,1303,'QEt','QEn','h2f'),(849,1392,'QEt','QEn','h1'),(221,1326,'BEt','BEs','h2'),(219,1388,'BEt','BEs','h1'),(1155,1315,'BEt','BEn','h2'),(1160,1376,'BEt','BEn','h1'),
 (281,861,'CEtt','CEst','h3'),(235,1325,'CEtb','CEsb','h2'),(1074,832,'CEtt','CEnt','h3'),(1141,1312,'CEtb','CEnb','h2'),(341,650,'DEtt','DEst','h4b'),(328,855,'DEtb','DEsb','h3'),(1000,622,'DEtt','DEnt','h4b'),(1026,830,'DEtb','DEnb','h3'),(408,424,'FEtt','FEst','h6'),(391,645,'FEtb','FEsb','h4b'),(929,398,'FEtt','FEnt','h6'),(950,624,'FEtb','FEnb','h4b'))
G=dict(h0=0,h1=.95,h2=1.25,h2f=1.35,h3=3.6,h4a=4.6,h4b=4.9,h4c=4.8,he=4.9,h5=5.5,h6=6.4,h7=6.3,hg=-1.1,At=2.9,As=-6,An=6,AEt=3.1,AEs=-3.5,AEn=1.8,PEt=3.7,PEs=-2,PEn=0,NAt=1.5,NAn=7,Bt=2.6,Bs=-5.4,Bn=5.4,BEt=2.9,BEs=-3,BEn=1.2,QEt=3.5,QEs=-1.7,QEn=-.3,PSt=1.2,PSs=-7,QSt=.9,QSs=-6.7,Ctt=2.3,Ctb=2.5,Cnt=5,Cnb=5.3,Cst=-5,Csb=-5.3,CEtt=2.6,CEtb=2.8,CEst=-2.8,CEsb=-3,CEnt=1,CEnb=1.2,CSt=1.6,CSb=1.7,CSst=-5.3,CSsb=-5.6,Dtt=2.1,Dtb=2.15,Dst=-4.7,Dsb=-4.8,Dnt=4.6,Dnb=4.8,DEtt=2.4,DEtb=2.5,DEst=-2.6,DEsb=-2.7,DEnt=.8,DEnb=.9,DSt=1.4,DSb=1.4,DSst=-5,DSsb=-5.1,Ett=1.9,Etb=1.9,Est=-4.3,Esb=-4.3,Ent=3,Enb=3,FEtt=2.1,FEtb=2.2,FEst=-2.4,FEsb=-2.5,FEnt=.6,FEnb=.6,Gt=1.5,Gn=2,Tt=4.8,Ts=-8.6,LEt=5,LEs=-13,LEn=-7,hf=-1,LSt=3,LSs=-14)
K=list(G);hw=set(k for a in L.values() for q in a for k in(q[2].lstrip('-'),q[3],q[4]));K=[k for k in K if k in hw and k!='h0'];ix={k:i for i,k in enumerate(K)}
cam={89:(15.9,-1.7,1.5,274.8,11.5,68),97:(52,3.4,.26,267.8,5.6,21.7),90:(-25,.25,1.16,90,7,34),91:(10,-10.3,.74,310.4,10,75.8),93:(-.4,-20,.64,.6,13.4,38),92:(11.5,-15.6,.8,312.5,7.1,70),95:(9.4,-1,1.2,265.8,15,57.6)}
CK=list(cam);import os
if os.path.exists('out/ra_ba.json') and 'fresh' not in sys.argv:
    _d=json.load(open('out/ra_ba.json'));G0=dict(G)
P0=np.array([G[k] for k in K]+[v for n in CK for v in(*cam[n],0)],float);nk=len(K);sz={n:Image.open(f'refs/{n}.jpg').size for n in CK}
rows=[(CK.index(n),u,v,*[(ix.get(a.lstrip('-'),-1),-1 if a[0]=='-' else 1) for a in q]) for n in CK for u,v,*q in L[n]]
def proj(q,P,W,H):
    a,b,r=np.radians([q[3],q[4],q[6]]);f=np.array([np.sin(a)*np.cos(b),np.cos(a)*np.cos(b),np.sin(b)]);R=np.array([np.cos(a),-np.sin(a),0]);U=np.cross(R,f);R2=R*np.cos(r)-U*np.sin(r);U2=R*np.sin(r)+U*np.cos(r);d=P-q[:3];z=np.maximum(d@f,.05);k=max(W,H)/2/np.tan(np.radians(q[5])/2);return np.stack([W/2+k*(d@R2)/z,H/2-k*(d@U2)/z],1)
def pts(x,n):
    i=CK.index(n);A=[]
    for r in rows:
        if r[0]==i:A.append([ (x[j]*s if j>=0 else 0.) for j,s in r[3:]])
    return np.array(A)
PI={n:(np.array([[ix.get(q[2].lstrip('-'),-1),ix.get(q[3],-1),ix.get(q[4],-1)] for q in L[n]]),np.array([[-1 if q[2][0]=='-' else 1,1,1] for q in L[n]])) for n in CK}
def pts(x,n):I,S=PI[n];return np.where(I>=0,x[I],0.)*S
UV={n:np.array([q[:2] for q in L[n]],float) for n in CK}
def res(x):
    o=[]
    for i,n in enumerate(CK):q=x[nk+7*i:nk+7*i+7];W,H=sz[n];o.append(((proj(q,pts(x,n),W,H)-UV[n])/max(W,H)*900).ravel());o.append([q[6]*1.5,(q[5]-cam[n][5])*.01])
    g=x[:nk];pr=[(g[ix[a+'b']]-g[ix[a+'t']])*0 for a in()];o.append((g-P0[:nk])*.12);return np.concatenate(o+[[(g[ix['An']]-g[ix['As']]-12.6)*50]])
if __name__=='__main__':
    o=least_squares(res,P0,loss='soft_l1',f_scale=3,max_nfev=200);x=o.x
    for i,n in enumerate(CK):
        q=x[nk+7*i:nk+7*i+7];W,H=sz[n];e=np.linalg.norm(proj(q,pts(x,n),W,H)-UV[n],axis=1)/max(W,H)*900;print(n,'cam',q.round(2),'median px',np.median(e).round(2),'max',e.max().round(1));b=np.argsort(-e)[:4];print('   worst',[(L[n][j][:5],round(e[j],1)) for j in b])
    print({k:round(float(x[i]),2) for k,i in ix.items()});json.dump(dict(g={k:float(x[i]) for k,i in ix.items()},cam={n:list(map(float,x[nk+7*i:nk+7*i+7])) for i,n in enumerate(CK)}),open('out/ra_ba.json','w'))
