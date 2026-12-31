from web import *
import pickle
G={'nose':(0,2.05,2.35),'chin':(0,1.45,2.2),'eyeR':(-.2,2.3,1.9),'eyeL':(.2,2.3,1.9),'earR':(-.6,2.5,1.2),'earL':(.6,2.5,1.2),'crown':(0,3.0,1.5),'hipR':(-.6,1.45,-2.3),'hipL':(.6,1.45,-2.3),'maneback':(0,1.5,-.3),'rump':(0,.5,-3.1),'pawR':(-.7,.12,3.0),'pawL':(.9,.12,3.3),'mouthR':(-.25,1.75,2.0),'mouthL':(.25,1.75,2.0)}
W={'2':dict(az=-80,wh=(1920,1280),marks={'nose':(1226,562),'chin':(1213,742),'eyeR':(1081,502),'earR':(883,497),'crown':(1044,350,.4),'hipR':(241,773),'maneback':(642,756,.6),'pawR':(1551,1140,.6),'pawL':(1695,1140,.6),'rump':(55,1089,.4)}),
'15':dict(az=-78,wh=(1920,1440),marks={'nose':(1542,502),'chin':(1499,679),'eyeR':(1392,430),'earR':(1189,390),'crown':(1335,258,.4),'hipR':(424,643),'maneback':(888,639,.6),'pawR':(1834,1064,.6),'rump':(226,1009,.4)}),
'6':dict(az=-50,wh=(1920,1440),marks={'nose':(1242,575),'chin':(1231,761),'eyeR':(1127,527),'eyeL':(1252,512),'earR':(969,527),'crown':(1125,378,.4),'hipR':(585,825),'maneback':(831,803,.6),'pawR':(1391,1150),'pawL':(1772,1160),'rump':(451,1067,.4)}),
'7':dict(az=-8,wh=(1920,1440),marks={'nose':(865,578),'chin':(858,789),'eyeR':(780,541),'eyeL':(939,539),'earL':(1052,539),'crown':(891,370,.4),'hipR':(525,895),'pawR':(697,1235),'pawL':(1336,1250)}),
'5':dict(az=48,wh=(1920,1920),marks={'nose':(1071,617),'chin':(1165,985),'eyeL':(1344,477),'earL':(1787,378),'crown':(1497,114,.4),'pawL':(1011,1765),'pawR':(347,1765)}),
'12':dict(az=60,wh=(1920,1431),marks={'nose':(994,577),'chin':(1047,763),'eyeL':(1154,487),'earL':(1383,451),'crown':(1240,287,.4),'pawL':(983,1200),'pawR':(626,1210),'maneback':(1619,727,.6)}),
'11':dict(az=88,wh=(1920,1442),marks={'nose':(471,528),'chin':(520,675),'eyeL':(591,465),'earL':(770,430),'crown':(716,322,.4),'hipL':(1504,621),'maneback':(1083,639,.6),'rump':(1817,979,.4),'pawL':(130,1040,.4)}),
'9':dict(az=84,wh=(1920,1440),marks={'nose':(486,531),'chin':(525,683),'eyeL':(584,456),'earL':(732,407),'crown':(708,278,.4),'hipL':(1581,650),'maneback':(1100,647,.6),'rump':(1865,1065,.4),'pawL':(139,1050,.4)})}
del G['mouthR'],G['mouthL'],G['rump']
for v in W.values():v['marks'].pop('rump',None);v['h']=-.6
G.update({'turn':(0,0,0),'hipR':(-.5,1.5,-2.1),'hipL':(.5,1.5,-2.1),'maneback':(0,1.5,-.2),'eyeR':(-.2,2.05,1.9),'eyeL':(.2,2.05,1.9),'nose':(0,1.85,2.35),'chin':(0,1.3,2.2),'earR':(-.55,2.25,1.2),'earL':(.55,2.25,1.2),'crown':(0,2.7,1.5)})
rules=lambda q:[(q['hipL'][2]+1.9)*30,(q['hipR'][2]+1.9)*30,(q['pawL'][2]-3.2)*20,(q['pawR'][2]-3.2)*20,(q['hipL'][0]-.55)*20,(q['hipR'][0]+.55)*20,(q['pawL'][2]+q['pawR'][2]-6.5)*5,(q['pawR'][1]-.02)*20,(q['pawL'][1]-.02)*20,(q['earL'][0]-q['earR'][0]-1.1)*5,(q['pawL'][2]-q['pawR'][2])*2,(q['maneback'][0])*8,q['turn'][1],q['turn'][2]]
for k,w in {'7':{'chestR':(600,1000,.7),'chestL':(1160,1000,.7)}}.items():W[k]['marks'].update(w)
G.update(chestR=(-.86,.6,.8),chestL=(.86,.6,.8))
W['11'].update(az=86,azw=.25);W['15'].update(az=-84,azw=.25);W['9'].update(az=82,azw=.25);W['7'].update(az=-10,azw=.3)      # seen from the slope of the plinth's edge
if __name__=='__main__':
    X,C=solve(G,W,(('chestL','chestR'),('eyeL','eyeR'),('earL','earR'),('hipL','hipR')),('nose','chin','crown'),rules,('nose','chin','crown','eyeL','eyeR','earL','earR'));pickle.dump((X,C),open('/tmp/s/sc/lionweb.pkl','wb'));print({k:v.round(2).tolist() for k,v in X.items()})
