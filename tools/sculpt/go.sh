# go.sh script name[,name] kind W H px views... : build a sculpture, bake it, photograph it
cd /home/user/strand/tools/sculpt; p=$1;n=$2;k=$3;w=$4;h=$5;x=$6;shift 6;[ -n "$NOB" ] || python3 $p.py /tmp/s/sc $ARG || exit 1
for q in ${n//,/ };do python3 bake.py /tmp/s/sc /tmp/s/sc/b_$q $x $q && node look.mjs /tmp/s/sc/b_$q $q /tmp/s/sc/$q.jpg $w $h $k "$@";python3 /tmp/s/lp/grid.py /tmp/s/lp/g_$q.jpg ${COL:-2} $(for i in $(seq 0 $(($#-1))); do echo /tmp/s/sc/${q}_$i.jpg; done);done
