# copy the built site into the repository checkout; a piece of the city goes only when its light maps are there too
S=/home/user/strand;T=/home/user/strand-frozen-in-time;cd $S
for f in dist/*; do case $f in *city.bin|dist/area-*|dist/areas.json);; *) cp -r "$f" $T/;; esac; done
python3 - <<P
import json,os,shutil
A=json.load(open('dist/areas.json'));n=0
for a in A:
    f=[f"area-{a['name']}{e}" for e in('.json','-lm.webp','-glm.webp','-gp.webp')]
    a['ready']=int(all(os.path.exists('dist/'+q) for q in f));n+=a['ready']
    if a['ready']:
        for q in f:shutil.copy('dist/'+q,'$T/'+q)
json.dump(A,open('$T/areas.json','w'));print(n,'of',len(A),'pieces ready')
P
python3 $S/tools/gpack.py $T/core.json $T/area-*.json
node $S/tools/stamp.mjs $T
rm -rf $T/tools; cp -r tools $T/tools; find $T/tools -name __pycache__ -prune -exec rm -r {} +
rm -rf $T/credits; cp -r credits $T/credits
