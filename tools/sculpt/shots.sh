cd /home/user/strand/tools/sculpt;S=/tmp/s/sc
v(){ n=$1;k=$2;shift 2;node look.mjs $S/b_$n $n $S/v_$n.jpg 640 640 $k "$@"; }
(v nelson stone "-10,-16,5,0,1.0,0,24" "10,-10,2,0,1.45,0,26";v george bronze "-90,-4,8,0,1.45,.1,24" "-40,-10,7,0,1.6,.2,24")& (v havelock bronze "10,-8,4.4,0,.95,0,26";v napier bronze "10,-8,4.4,0,.95,0,26";v capital bronze "20,-20,12,0,1.5,1,24")& (v mermaid green "80,4,7.5,0,1.0,.1,24" "35,4,7.5,0,1.0,.1,24";v triton green "80,4,7.5,0,1.0,.0,24")& wait
(v arms0 stone "15,-10,7,0,0,0,24";v arms1 stone "-15,-10,7,0,0,0,24")& (v relief0 bronze "12,-12,11,0,0,0,24";v relief1 bronze "12,-12,11,0,0,0,24")& wait
python3 /tmp/s/lp/grid.py /tmp/s/lp/g_all.jpg 4 $S/v_{nelson_0,nelson_1,george_0,george_1,havelock_0,napier_0,mermaid_0,mermaid_1,triton_0,capital_0,arms0_0,arms1_0,relief0_0,relief1_0}.jpg
