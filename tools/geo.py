import math, pandas as pd, shapely, shapely.affinity as A
LAT0,LON0=51.5098,-0.1226
KX=111320*math.cos(math.radians(LAT0))*1.0006; KY=111250
def P(g): # -> metres, x east, y north
    return shapely.transform(g,lambda a:(a-[LON0,LAT0])*[KX,KY])
def load(n):
    d=pd.read_parquet(f'/home/user/strand/data/{n}.parquet')
    d['g']=[P(shapely.from_wkb(x)) for x in d.geometry]
    d['nm']=[ (x or {}).get('primary') if isinstance(x,dict) else '' for x in d.names]
    return d
def ll(lat,lon): return ((lon-LON0)*KX,(lat-LAT0)*KY)
