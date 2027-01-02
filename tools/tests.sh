# all checks, three at a time
cd /home/user/strand; mkdir -p /tmp/s/t
run(){ n=$1;shift;/tmp/s/lp/mem.sh 4 "$@" > /tmp/s/t/$n.log 2>&1;echo "$n exit $? : $(tail -1 /tmp/s/t/$n.log|cut -c1-180)" >> /tmp/s/t/sum.log;}
: > /tmp/s/t/sum.log
(run exit node tools/handtest.mjs exit;run pads node tools/handtest.mjs pads;run walk node tools/walktest.mjs;run face node tools/facetest.mjs)&
(run arrive node tools/handtest.mjs arrive;run gaze node tools/handtest.mjs gaze;run window node tools/windowtest.mjs;run single bash -c 'node tools/single.mjs && node /tmp/s/lp/one.mjs';run sight node tools/sight.mjs)&
(run hands node tools/handtest.mjs hands;run floor node tools/floortest.mjs;run ride node tools/ride.mjs)&
wait; echo done >> /tmp/s/t/sum.log
