cd "$(dirname "${BASH_SOURCE[0]}")/.." && cp src/*.js src/index.html dist/ && cp vendor/package/build/three.module.min.js vendor/package/build/three.core.min.js dist/

# the far city as text (base64 lines), so any static host serves it
python3 -c "import base64,json;b=base64.b64encode(open('dist/city.bin','rb').read()).decode();open('dist/city.json','w').write('[\n'+',\n'.join(json.dumps(b[i:i+4000]) for i in range(0,len(b),4000))+'\n]')"

# the areas beyond the first
# (one laid out again since its light was baked waits for its new light)
for f in data/area_*.json; do n=$(basename $f .json);n=${n#area_}; [ -f dist/area-$n-lm.webp ] && [ $f -nt dist/area-$n-lm.webp ] && [ -f dist/area-$n.json ] || cp $f dist/area-$n.json; done
python3 -c "import json,glob,os;print(json.dumps([dict(name=os.path.basename(f)[:-5],label=json.load(open(f))['label'],box=json.load(open(f))['box'],ready=int(os.path.exists('data/area_'+os.path.basename(f)))) for f in sorted(glob.glob('tools/areas/*.json'),key=lambda f:(json.load(open(f)).get('order',0),f))]))" > dist/areas.json
# which way the paving is laid and with what, for pieces laid out since
L=$([ dist/core.json -nt dist/gp.webp ] && echo core; for f in data/area_*.json; do n=$(basename $f .json);n=${n#area_}; [ $f -nt dist/area-$n-gp.webp ] && echo $n; done); [ -n "$L" ] && [ -z "$NOGP" ] && PYTHONDONTWRITEBYTECODE=1 ${GPY:-/tmp/s/venv/bin/python} tools/groundplan.py $L; true
