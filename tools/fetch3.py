# the open map for a district beyond the borough: fetch3.py lon0 lat0 lon1 lat1 outdir
import pyarrow.dataset as ds, pyarrow.fs as fs, pyarrow.compute as pc, pyarrow.parquet as pq, os,sys,time
from concurrent.futures import ThreadPoolExecutor
kw=dict(anonymous=True,region='us-west-2')
if os.environ.get('HTTPS_PROXY'): kw['proxy_options']=os.environ['HTTPS_PROXY']
s3=fs.S3FileSystem(tls_ca_file_path='/root/.ccr/ca-bundle.crt',**kw)
L=[s.base_name for s in s3.get_file_info(fs.FileSelector('overturemaps-us-west-2/release/'))];R='overturemaps-us-west-2/release/'+sorted(L)[-1];print(R)
x0,y0,x1,y1=map(float,sys.argv[1:5]);O=sys.argv[5]
def q(theme,typ,out):
    t=time.time();d=ds.dataset(f'{R}/theme={theme}/type={typ}/',filesystem=s3,format='parquet')
    f=(pc.field('bbox','xmin')<x1)&(pc.field('bbox','xmax')>x0)&(pc.field('bbox','ymin')<y1)&(pc.field('bbox','ymax')>y0)
    tb=d.to_table(filter=f,columns=[c for c in d.schema.names if c not in('sources',)]);pq.write_table(tb,f'{O}/{out}.parquet');print(out,tb.num_rows,round(time.time()-t),flush=True)
def r(j):
    try:q(*j)
    except Exception as e:print(j[2],'ERR',str(e)[:300],flush=True)
with ThreadPoolExecutor(3) as ex:list(ex.map(r,[('transportation','segment','roads'),('base','land','land'),('places','place','places'),('base','land_use','landuse'),('base','water','water'),('base','infrastructure','infra'),('buildings','building','city'),('buildings','building_part','parts')]))
