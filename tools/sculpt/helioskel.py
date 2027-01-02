"""The horses of Helios: one horse's skeleton and how it bends. Horse space: x to its left, y up, z forward, metres (before its scale)."""
import numpy as np,math
from clay import rot
V=lambda *a:np.array(a,float)
J=dict(mid=V(0,1.45,-.05),pel=V(0,1.55,-.30),nb=V(0,1.58,.66),nm=V(0,1.99,.77),poll=V(0,2.36,1.00),
 el=V(.19,1.22,.66),ca=V(.205,.62,.695),ff=V(.22,.21,.665),fh=V(.235,0,.70),hip=V(.17,1.40,-.56),st=V(.195,1.06,-.38),ho=V(.185,.655,-.635),hf=V(.176,.24,-.295),hh=V(.175,0,-.275))
# marks of the head and trunk, for reading photographs
M=dict(muz=('head',V(0,1.80,1.24)),nos=('head',V(0,1.86,1.255)),chin=('head',V(0,1.75,1.15)),brow=('head',V(0,2.30,1.17)),jaw=('head',V(0,2.10,.99)),eyeL=('head',V(.10,2.265,1.13)),eyeR=('head',V(-.10,2.265,1.13)),poll=('head',V(0,2.47,1.02)),
 breast=('fore',V(0,1.42,1.03)),girth=('fore',V(0,.95,.42)),belly=('fore',V(0,.925,-.05)),groin=('pelv',V(0,1.03,-.36)),withers=('fore',V(0,1.86,.6)),crest=('nk2',V(0,2.2,.58)))
# parameters: name -> (neutral, spread)
P0=dict(x=(0,9),y=(0,9),h=(0,9),yaw=(0,90),pitch=(45,25),roll=(0,10),s=(1.,.06),pel=(0,15),pely=(0,8),
 n1y=(0,18),n1p=(0,22),n2y=(0,18),n2p=(0,22),n2r=(0,12),hy=(0,22),hp=(0,25),hr=(0,18))
for l in('fl','fr'):P0.update({l+'e':(60,45),l+'a':(0,14),l+'t':(0,15),l+'c':(-50,45),l+'f':(-15,30)})
for l in('hl','hr'):P0.update({l+'e':(-10,30),l+'a':(0,12),l+'t':(0,15),l+'s':(0,35),l+'c':(0,35),l+'f':(0,25)})
NAMES=list(P0)
def bones(p):
    """p: dict of parameters (degrees) -> bone -> (R, o) with world = R@q+o, in horse axes turned to (east, north, up) of the map by base()"""
    B={};g=lambda n:p.get(n,P0[n][0])
    def put(n,par,piv,R):
        Rp,op=B[par];B[n]=(Rp@R,Rp@(piv-R@piv)+op)
    Rt=rot(0,g('pitch'),0)@rot(0,0,g('roll'));B['fore']=(Rt*g('s'),-g('s')*Rt@J['mid'])
    put('pelv','fore',J['pel'],rot(g('pely'),g('pel'),0));put('nk1','fore',J['nb'],rot(g('n1y'),g('n1p'),0));put('nk2','nk1',J['nm'],rot(g('n2y'),g('n2p'),g('n2r')));put('head','nk2',J['poll'],rot(g('hy'),g('hp'),g('hr')))
    for l in('fl','fr','hl','hr'):
        m=1 if l[1]=='l' else -1;q=lambda n:J[n]*[m,1,1];a=rot(0,0,m*g(l+'a'))@rot(m*g(l+'t'),0,0)
        if l[0]=='f':put(l+'1','fore',q('el'),a@rot(0,g(l+'e'),0));put(l+'2',l+'1',q('ca'),rot(0,g(l+'c'),0));put(l+'3',l+'2',q('ff'),rot(0,g(l+'f'),0))
        else:put(l+'1','pelv',q('hip'),a@rot(0,g(l+'e'),0));put(l+'2',l+'1',q('st'),rot(0,g(l+'s'),0));put(l+'3',l+'2',q('ho'),rot(0,g(l+'c'),0));put(l+'4',l+'3',q('hf'),rot(0,g(l+'f'),0))
    return B
def base(p):
    a=math.radians(p['yaw']);return np.array([[-math.cos(a),0,math.sin(a)],[math.sin(a),0,math.cos(a)],[0,1,0]]),V(p['x'],p['y'],p['h'])
def mark(B,n):
    if n in M:b,q=M[n]
    else:
        l,j=n.split('.');m=1 if l[1]=='l' else -1;k={'el':'1','ca':'1','ff':'2','fh':'3','hip':'1','st':'1','ho':'2','hf':'3','hh':'4'}[j];b=l+k;q=J[j]*[m,1,1]
    R,o=B[b];return R@q+o
