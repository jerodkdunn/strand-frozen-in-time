import sys,json,struct,numpy as np
b=open(sys.argv[1],'rb').read();print(b[:4],struct.unpack('<II',b[4:12]));n,t=struct.unpack('<I4s',b[12:20]);j=json.loads(b[20:20+n]);print({k:len(v) if isinstance(v,list) else v for k,v in j.items()})
print(j.get('materials'));print(j.get('meshes'));print(j.get('nodes'));print(j.get('accessors'));print(j.get('images'),j.get('extensionsUsed'))
