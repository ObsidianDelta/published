# bash render.sh: draws all three films, wide and tall. seg/<film><shape>/*.mp4 -> pic-<film><shape>.mp4
cd "$(dirname "$0")"; rm -rf seg; J=""
for f in ${FILMS:-a b c}; do n=$(node -p "Math.round(30*$(grep -o '"dur": [0-9.]*' cap-$f.js | cut -d' ' -f2))"); for s in wide tall; do mkdir -p seg/$f$s; for i in $(seq 0 240 $((n-1))); do e=$((i+240)); [ $e -gt $n ] && e=$n; echo "$f $i $e seg/$f$s/$(printf %05d $i).mp4 $([ $s = tall ] && echo tall)" | sed "s, *$,,"; done; done; done > jobs.txt
xargs -P4 -L1 timeout 900 node shoot.cjs seg < jobs.txt
for d in seg/*; do ls $PWD/$d/*.mp4 | sed "s/^/file '/;s/$/'/" > $d/l.txt; ffmpeg -y -loglevel error -f concat -safe 0 -i $d/l.txt -c copy pic-$(basename $d).mp4; done; echo DONE
