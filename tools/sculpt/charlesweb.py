from web import *
import pickle
G={'crown':(0,2.95,.07),'beard':(0,2.60,.24),'nose':(0,1.83,1.38),'eyeL':(.07,2.2,1.2),'earL':(.06,2.5,1.05),'kneeFR':(-.165,.95,1.3),'hoofFR':(-.165,.30,1.2),'footFL':(.16,0,.8),'hockHL':(.18,.72,-.8),'footHL':(.17,0,-.28),'hockHR':(-.18,.65,-1.05),'footHR':(-.17,0,-.8),'tailroot':(0,1.85,-.95),'tailend':(0,.25,-1.2),'toeL':(.36,1.07,.74),'swordtip':(.42,1.5,-.7),'batontop':(-.26,2.64,.58)}
W={'8':dict(az=90,azw=.3,dist=25,h=-2.2,f=2,wh=(1920,1257),marks={'earL':(515,227),'nose':(475,496),'eyeL':(515,331),'beard':(889,180),'crown':(951,61),'tailroot':(1321,496),'kneeFR':(519,832),'hoofFR':(548,1092),'footFL':(694,1208),'hockHL':(1290,920),'footHL':(1114,1201),'hockHR':(1390,963),'footHR':(1327,1208),'tailend':(1452,1114),'toeL':(694,788),'swordtip':(1212,604)}),
'15':dict(az=40,dist=12,h=-2.6,f=1.8,wh=(1920,1285),marks={'earL':(661,76),'nose':(576,318),'eyeL':(645,185),'beard':(978,308),'crown':(1031,207),'kneeFR':(540,730),'hoofFR':(546,1097),'footFL':(1030,1186),'toeL':(1122,691),'swordtip':(1452,839)}),
'11':dict(az=-88,dist=14,h=-2.6,f=1.3,wh=(1920,1440),marks={'crown':(917,222),'tailroot':(457,577),'tailend':(260,1222),'kneeFR':(1446,953),'hoofFR':(1420,1245),'footHR':(457,1257),'hockHR':(381,973),'hockHL':(449,1071),'nose':(1416,663),'batontop':(1098,301)}),
'12':dict(az=30,dist=12,h=-2.6,f=1.8,wh=(1920,1440),marks={'crown':(1013,226),'beard':(1006,311),'nose':(731,387),'kneeFR':(686,684),'hoofFR':(686,964),'footFL':(1008,1074),'toeL':(1109,694),'swordtip':(1288,780)})}
rules=lambda q:[q[k][1]*15 for k in('footFL','footHL','footHR')]+[(q['crown'][1]-2.95)*20,q['tailroot'][0]*15,q['crown'][0]*10,q['earL'][0]*10-.6]+[(q[k][0]-x)*12 for k,x in dict(footFL=.22,toeL=.37,footHL=.17,hockHL=.18,footHR=-.17,hockHR=-.18,kneeFR=-.17,hoofFR=-.17,swordtip=.42).items()]
if __name__=='__main__':
    X,C=solve(G,W,(),('nose',),rules);pickle.dump((X,C),open('/tmp/s/sc/charlesweb.pkl','wb'));print({k:v.round(2).tolist() for k,v in X.items()})
