#!/bin/bash
# setup.sh : gets a fresh machine ready to work on this project (see AGENTS.md)
set -e
R="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
[ -e /home/user/strand ] || { mkdir -p /home/user && ln -s "$R" /home/user/strand; }
mkdir -p /tmp/s/v /tmp/s/ag /tmp/s/lay
for d in lp agt lt lay sgn shf lon wm mly tr mf refs; do [ -d "$R/work/$d" ] && mkdir -p /tmp/s/$d && cp -rn "$R/work/$d/." /tmp/s/$d/; done
[ -d "$R/work/sculptors" ] && cp -rn "$R/work/sculptors/." /tmp/s/ag/
[ -x /tmp/s/venv/bin/python ] || { python3 -m venv /tmp/s/venv; /tmp/s/venv/bin/pip -q install numpy scipy shapely pillow pandas pyarrow pyproj mapbox_earcut convertbng opencv-python-headless scikit-image scikit-learn trimesh duckdb; }
python3 -c "import numpy,shapely,scipy,PIL" 2>/dev/null || pip install -q --break-system-packages numpy scipy shapely pillow mapbox_earcut || true
[ -x /tmp/bake ] || g++ -O3 -march=native -fopenmp -pthread -o /tmp/bake "$R/tools/bake.cpp"
[ -x /tmp/bake2 ] || cp /tmp/bake /tmp/bake2
# the baked light, figures and built pieces come from the public site
[ -d /home/user/strand-frozen-in-time/.git ] || git clone --depth 1 https://github.com/jerodkdunn/strand-frozen-in-time /home/user/strand-frozen-in-time
cp -n /home/user/strand-frozen-in-time/*.{webp,txt,bin,png,jpg} "$R/dist/" 2>/dev/null || true
cd "$R" && NOGP=1 bash tools/build.sh && echo "ready: python3 -m http.server -d dist 8000"
