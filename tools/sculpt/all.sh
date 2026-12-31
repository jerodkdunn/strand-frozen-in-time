# all.sh [out]: build every sculpture (about a minute and a half on four cores)
cd "$(dirname "$0")"; o=${1:-/tmp/s/sc}
(python3 lion.py $o;python3 carve.py $o cap)& (python3 charles.py $o;python3 nelson.py $o)& (python3 george.py $o;python3 mermaid.py $o)& wait
(python3 generals.py $o)& (python3 carve.py $o ped)& (python3 carve.py $o rel)& wait
