# bash battle.sh <workspace> number : bakes one panel, packs it, and takes four views (square on, from the left, from the right, from the pavement)
W=$1;n=battle$2;cd "$(dirname "$0")"
python3 bake.py $W/mesh $W/mesh/b_$n 2000 $n|tail -1
for l in hi lo;do python3 pack.py $W/mesh $W/dist $l "fig:$n:20000,6500:${PX:-1500,760}"|tail -1;done
node look.mjs $W/mesh/b_$n $n $W/out/f_$n.jpg 800 800 bronze 0,0,9.5,0,0,0,28 55,-10,9.5,0,0,0,28 -55,-10,9.5,0,0,0,28 20,-35,4.2,.3,-.6,0,35
python3 $W/sheet.py $W/out/fig_$n.jpg 2 $W/out/f_${n}_{0,1,2,3}.jpg
