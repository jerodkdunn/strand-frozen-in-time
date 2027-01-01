"""The solved cameras of the photographs: U puts a picture point at a given depth, T meets the sight lines of several pictures."""
import json,os,numpy as np
_d=json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'koreacams.json')));CAM={int(k):np.array(v) for k,v in _d['C'].items()};SZ={int(k):v for k,v in _d['SZ'].items()};G=_d['g']
def ray(n,x,y):
    c=CAM[n];W,H=SZ[n];a,b,r=np.radians(c[3:6]);f=np.array([-np.sin(a)*np.cos(b),np.sin(b),-np.cos(a)*np.cos(b)]);R=np.array([np.cos(a),0,-np.sin(a)]);U_=np.cross(R,f);R2=R*np.cos(r)-U_*np.sin(r);U2=R*np.sin(r)+U_*np.cos(r);k=np.exp(c[6]);d=f+(x-W/2)/k*R2-(y-H/2-c[7])/k*U2;return c[:3],d/np.linalg.norm(d)
def U(n,x,y,z):
    """where the sight line of picture n through (x,y) meets the depth z"""
    o,d=ray(n,x,y);return o+d*(z-o[2])/d[2]
def T(*q):
    """meeting point of sight lines: T((n,x,y),(n,x,y),...)"""
    A=np.zeros((3,3));b=np.zeros(3)
    for n,x,y in q:o,d=ray(n,x,y);M=np.eye(3)-np.outer(d,d);A+=M;b+=M@o
    return np.linalg.solve(A,b)
