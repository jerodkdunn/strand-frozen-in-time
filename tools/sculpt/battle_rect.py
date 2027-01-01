"""Straightens the photographs of the four pedestal panels: outer edge of the bronze frame -> a 1200 x 1254 picture (1 mm of picture = 3.6 mm of bronze)."""
import cv2,numpy as np,sys
W,H=1200,1254
Q={'262':[(127,110),(1157,116),(1187,1200),(124,1202)],'257':[(117,113),(1160,111),(1175,1213),(104,1213)],'260':[(119,133),(1160,133),(1165,1236),(97,1231)],'264':[(330,184),(1008,147),(1062,822),(200,828)],'263':[(207,45),(1083,42),(1166,930),(103,935)],'261':[(219,38),(1076,34),(1138,922),(147,926)]}
def rect(n,root):
    a=cv2.imread(f'{root}/refs/{n}.jpg');M=cv2.getPerspectiveTransform(np.float32(Q[n]),np.float32([(0,0),(W,0),(W,H),(0,H)]));return cv2.warpPerspective(a,M,(W,H),flags=cv2.INTER_CUBIC)
def onto(n,base,root,dense=True):
    """a second photograph of the same panel laid over the first: features, then optical flow for what the depth of the relief shifts"""
    a=cv2.imread(f'{root}/refs/{n}.jpg');C=cv2.createCLAHE(3,(8,8));g=lambda x:C.apply(cv2.cvtColor(x,cv2.COLOR_BGR2GRAY));s=cv2.SIFT_create(12000,contrastThreshold=.01);k1,d1=s.detectAndCompute(g(a),None);k2,d2=s.detectAndCompute(g(base),None)
    m=[p for p,q in cv2.BFMatcher().knnMatch(d1,d2,k=2) if p.distance<.8*q.distance];P=np.float32([k1[x.queryIdx].pt for x in m]);R=np.float32([k2[x.trainIdx].pt for x in m]);M,ok=cv2.findHomography(P,R,cv2.RANSAC,6.);b=cv2.warpPerspective(a,M,(W,H),flags=cv2.INTER_CUBIC);print(n,'matches',len(m),'kept',int(ok.sum()))
    if dense:
        f=cv2.DISOpticalFlow_create(cv2.DISOPTICAL_FLOW_PRESET_MEDIUM).calc(g(base),g(b),None);f=cv2.GaussianBlur(cv2.medianBlur(f,5),(0,0),6);y,x=np.mgrid[:H,:W].astype(np.float32);b=cv2.remap(b,x+f[...,0],y+f[...,1],cv2.INTER_CUBIC);print('flow px',np.percentile(np.hypot(*f.transpose(2,0,1)),[50,95]).round(1))
    return b
if __name__=='__main__':
    r=sys.argv[1]
    for k,(a,b) in dict(stvincent=('257','256'),nile=('260','259'),copenhagen=('262','261'),trafalgar=('264','263')).items():
        A=rect(a,r);cv2.imwrite(f'{r}/out/r_{k}.png',A);cv2.imwrite(f'{r}/out/r_{k}2.png',onto(b,A,r))
