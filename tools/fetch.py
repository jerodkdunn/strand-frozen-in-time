import pyarrow.dataset as ds, pyarrow.fs as fs, pyarrow.compute as pc, pyarrow.parquet as pq, os,sys,time
from concurrent.futures import ThreadPoolExecutor
os.environ.setdefault('AWS_CA_BUNDLE','/root/.ccr/ca-bundle.crt')
kw=dict(anonymous=True,region='us-west-2')
if os.environ.get('HTTPS_PROXY'): kw['proxy_options']=os.environ['HTTPS_PROXY']
fs.initialize_s3
s3=fs.S3FileSystem(tls_ca_file_path='/root/.ccr/ca-bundle.crt',**kw)
R='overturemaps-us-west-2/release/2026-12-16.0'
near=(-0.137,51.502,-0.106,51.518); city=(-0.19,51.475,-0.06,51.54)
def q(theme,typ,b,out,drop=()):
    t=time.time()
    d=ds.dataset(f'{R}/theme={theme}/type={typ}/',filesystem=s3,format='parquet')
    x0,y0,x1,y1=b
    f=(pc.field('bbox','xmin')<x1)&(pc.field('bbox','xmax')>x0)&(pc.field('bbox','ymin')<y1)&(pc.field('bbox','ymax')>y0)
    tb=d.to_table(filter=f,columns=[c for c in d.schema.names if c not in ('sources',)])
    pq.write_table(tb,f'data/{out}.parquet'); print(out,tb.num_rows,round(time.time()-t),tb.column_names,flush=True)
J=[('buildings','building',city,'city'),('buildings','building_part',city,'parts'),('transportation','segment',near,'roads'),
('base','land_use',city,'landuse'),('base','land',near,'land'),('base','infrastructure',city,'infra'),('base','water',city,'water'),('places','place',near,'places')]
def r(j):
    try:q(*j)
    except Exception as e:print(j[3],'ERR',str(e)[:400],flush=True)
with ThreadPoolExecutor(3) as ex:list(ex.map(r,J))
