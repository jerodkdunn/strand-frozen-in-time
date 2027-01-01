import sys
from crowd_dress import *
# name level x y z height [yaws]
a=sys.argv;zoom(a[1],int(a[2]),tuple(map(float,a[3:6])),float(a[6]),tuple(map(float,a[7].split(','))) if len(a)>7 else (0,90,180,270))
