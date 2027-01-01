"""out/final_NAME.jpg: each figure from six sides and its face at full fineness, the lighter figures below, and the matched photograph where there is one."""
import sys
from crowd_dress import *
def go(n):
    show(n);A=[Image.open(ROOT+f'out/c_{n}.jpg')]
    L=Image.open(ROOT+f'out/l_{n}.jpg');q=ROOT+f'out/match_{n}.jpg'
    if os.path.exists(q):M=Image.open(q);k=L.height/M.height;M=M.resize((int(M.width*k),L.height),Image.LANCZOS);B=Image.new('RGB',(L.width+M.width,L.height));B.paste(M,(0,0));B.paste(L,(M.width,0));L=B
    L=L.resize((2000,L.height*2000//L.width),Image.LANCZOS) if L.width>2000 or os.path.exists(q) else L;A.append(L);S=Image.new('RGB',(2000,sum(a.height for a in A)),(158,168,184));y=0
    for a in A:S.paste(a,(0,y));y+=a.height
    S.save(ROOT+f'out/final_{n}.jpg',quality=88)
for n in sys.argv[1:]:go(n)
