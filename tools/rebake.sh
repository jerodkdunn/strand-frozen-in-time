cd /home/user/strand && node tools/bake_export.mjs > /tmp/s/exp.log && [ -x /tmp/bake ] && /tmp/bake ${1:-9} > /tmp/s/bake.log && python3 tools/bake_pack.py
