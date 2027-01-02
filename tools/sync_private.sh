#!/bin/bash
# sync_private.sh ["message"] : copies the whole working project (source, data, notes, and the scratch tools that live in /tmp/s) into the private repository and pushes it. Safe to run at any time.
S=/home/user/strand;T=/home/user/london-digital-twin;W=$T/work
exec 9>/tmp/sync_private.lock; flock -w 600 9 || exit 1
cd $T || exit 1
cpd(){ # from, to, then find tests: mirrors only the files that match
  python3 -I - "$@" <<'P'
import os,sys,shutil,filecmp
a,b,mx,*ex=sys.argv[1:];mx=float(mx)*1e6;keep=set()
ok=[e[1:] for e in ex if e[0]=='+'];no=[e[1:] for e in ex if e[0]=='-'];skip={'__pycache__','node_modules','.git','.ipynb_checkpoints'}|{n[:-1] for n in no if n.endswith('/')};no=[n for n in no if not n.endswith('/')]
import fnmatch
for d,ds,fs in os.walk(a):
    ds[:]=[x for x in ds if x not in skip and not os.path.islink(os.path.join(d,x))]
    for f in fs:
        p=os.path.join(d,f);r=os.path.relpath(p,a)
        try:s=os.path.getsize(p)
        except OSError:continue
        if os.path.islink(p) or s>mx or (ok and not any(fnmatch.fnmatch(f,o) for o in ok)) or any(fnmatch.fnmatch(f,o) for o in no):continue
        keep.add(r);q=os.path.join(b,r)
        if not os.path.exists(q) or os.path.getsize(q)!=s or os.path.getmtime(q)<os.path.getmtime(p):os.makedirs(os.path.dirname(q),exist_ok=True);shutil.copy2(p,q)
if os.path.isdir(a) and keep:
    for d,ds,fs in os.walk(b):
        for f in fs:
            r=os.path.relpath(os.path.join(d,f),b)
            if r not in keep:os.remove(os.path.join(d,f))
P
}
for d in src tools packs vendor mesh studio credits docs;do cpd $S/$d $T/$d 95;done
cpd $S/data $T/data 95 '-*.raw' '-bake*' '-*.pkl'
mkdir -p $T/dist;cp -u $S/dist/core.json $S/dist/city.bin $S/dist/areas.json $T/dist/;cp -u $S/package.json $T/;for f in README.md AGENTS.md CLAUDE.md;do [ -f $S/$f ]&&cp -u $S/$f $T/;done
cpd /tmp/s/lp $W/lp 2 '+*.py' '+*.sh' '+*.mjs' '+*.args'
cpd /tmp/s/agt $W/agt 3
cpd /tmp/s/lt $W/lt 1
cpd /tmp/s/lay $W/lay 1 '+*.sh' '+*.txt'
cpd /tmp/s/sgn $W/sgn 1 '+*.mjs' '+l.txt' '+s_a?'
cpd /tmp/s/shf $W/shf 8 '+*.py' '+*.json' '+*.txt' '+C.npy' '-o3.json' '-o4.json' '-outline2.json'
cpd /tmp/s/lon $W/lon 12 '+*.py' '+*.json' '+*.md' '+*.txt' '+*_laser.npy' '-ph/' '-ovw/' '-ovt/' '-cyc/' '-mm/' '-pack/' '-names*.json'
cpd /tmp/s/wm $W/wm 30 '+*.py' '+*.json' '-im/' '-ph/' '-mch/' '-new/'
cpd /tmp/s/mly $W/mly 9 '+*.py' '+*.sh' '+*.md' '+cameras.json' '+fronts.json' '+*.txt' '-ph/' '-fr/' '-w/' '-pv4/' '-pv5/' '-sh4/' '-sh5/'
cpd /tmp/s/tr $W/tr 5 '+*.py' '+*.json'
cpd /tmp/s/mf $W/mf 1 '+*.py'
cpd /tmp/s/refs $W/refs 12
rm -rf $W/sculptors.new;for a in /tmp/s/ag/*/;do k=$(basename $a);d=$W/sculptors/$k;mkdir -p $d; for f in $a*.md $a*.py $a*.json $a*.txt $a*.mjs $a/py/*.py;do [ -f "$f" ]&&[ $(stat -c %s "$f") -lt 300000 ]&&case $(basename $f) in package.json|camfit.py|cmp.mjs|sheet.py|gap.py|farhere.py);;*)cp -u "$f" $d/;;esac;done
# a landmark still being made has its own source only here
rm -rf $d/src;for f in $a/src/lm_*.js;do [ -f "$f" ]&&[ ! -f $S/src/$(basename $f) ]&&{ mkdir -p $d/src;cp -p $f $d/src/;};done;rmdir $d 2>/dev/null;done
git add -A
if git diff --cached --quiet;then echo "private repo: nothing new";else
git commit -q -m "${1:-Work in progress: $(date -u +%F' '%H:%M) UTC}

Co-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_01EFSHqJFuEm8vYE7fWaxoSB";fi
git pull -q --rebase origin main || { git rebase --abort 2>/dev/null; echo 'private repo: could not join the other changes, look at it'; exit 1; }
git push -q -u origin main && echo "private repo pushed: $(git log -1 --format="%h %s")"
