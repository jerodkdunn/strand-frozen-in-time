"""frame.py : the project's metres (x east, y north) against the quick ones, (lon+.1226)*KX and (lat-51.5098)*111250 with KX=111320*cos(51.5098)*1.0006.
The two agree at the Strand and drift apart away from it: 1.3 m at Hyde Park, 2.5 m at the Tower. gap(x,y) -> how far to move a quick point, metres east and north.
Fitted to the official grid transformation within .06 m; survey/frame/frame.py is the exact one."""
import numpy as np
def gap(x,y):
    u=np.asarray(x,float)/1000;v=np.asarray(y,float)/1000;G=(1+0*u,u,v,u*u,u*v,v*v)
    return sum(k*g for k,g in zip((.08228,.48752,-.14613,.00155,-.19674,-.00219),G)),sum(k*g for k,g in zip((.08157,.14794,-.88965,.09936,.00395,.00079),G))
