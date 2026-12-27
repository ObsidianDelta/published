# draws whatever is missing or cut short, then joins
cd "$(dirname "$0")"; while pgrep -f "render.sh" >/dev/null; do sleep 2; done
while read f a b o T; do n=$(ffprobe -v error -show_entries stream=width,nb_frames -of csv=p=0 $o </dev/null 2>/dev/null); [ "$n" = "$([ -n "$T" ] && echo 1080 || echo 1920),$((b-a))" ] || echo $f $a $b $o $T | sed 's, *$,,'; done < jobs.txt > j2.txt; wc -l j2.txt
xargs -P4 -L1 timeout 900 node shoot.cjs seg < j2.txt
for d in seg/*; do ls $PWD/$d/*.mp4 | sed "s/^/file '/;s/$/'/" > $d/l.txt; ffmpeg -y -loglevel error -f concat -safe 0 -i $d/l.txt -c copy pic-$(basename $d).mp4; done; echo ALLDONE
