# render.sh <film> <wide|tall> [fps] : draw every frame (4 at a time), add the sound, put the studio opener in front.
# -> out/<film>-<shape>.mp4 (1080p master) and out/site/<film>[-tall].mp4 (under 25 MiB, what the site serves) + poster jpg
set -e; cd /home/user/jf; export NODE_PATH=$(npm root -g); f=$1; s=${2:-wide}; fps=${3:-30}; w=seg/$f-$s; rm -rf $w; mkdir -p $w out/site
dur=$(node shoot.cjs info $f $s | grep '^{' | python3 -c "import json,sys;print(json.load(sys.stdin)['dur'])"); n=$(python3 -c "print(int($dur*$fps))")
seq 0 $((fps*10)) $((n-1)) | xargs -P${JOBS:-4} -I{} sh -c 'e=$(({}+'$((fps*10))')); [ $e -gt '$n' ] && e='$n'; node shoot.cjs seg '$f' '$s' {} $e '$w'/$(printf %06d {}).mp4 '$fps' 2>&1 | grep -E "ERR|rror" || true'
ls $w/*.mp4 | sed "s/^/file '\/home\/user\/jf\//;s/$/'/" > $w/list.txt
ffmpeg -y -loglevel error -f concat -safe 0 -i $w/list.txt -i out/$f.wav -map 0:v -map 1:a -c:v copy -c:a pcm_s16le -shortest $w/joined.mov
# opener in front (it is wide; in a tall film it sits in the middle of the frame)
if [ $s = tall ]; then VF="[0:v]fps=$fps,scale=1080:-2,pad=1080:1920:0:(oh-ih)/2-140:black,setsar=1[o]"; else VF="[0:v]fps=$fps,setsar=1[o]"; fi
ffmpeg -y -loglevel error -i opener.mp4 -i $w/joined.mov -filter_complex "$VF;[1:v]setsar=1[m];[o][m]concat=n=2:v=1:a=0[v];[0:a]aresample=48000,apad=whole_dur=10.6,atrim=0:10.6[a0];[a0][1:a]concat=n=2:v=0:a=1,alimiter=limit=0.88:level=false[a]" -map "[v]" -map "[a]" -c:v libx264 -preset medium -crf 17 -pix_fmt yuv420p -c:a aac -b:a 256k -movflags +faststart out/$f-$s.mp4
# the site's copy: two passes aimed just under 25 MiB (Cloudflare Pages takes nothing bigger), never more than 2.6 Mbit/s
tot=$(ffprobe -v error -show_entries format=duration -of csv=p=0 out/$f-$s.mp4); vb=$(python3 -c "print(int(min(2600,(24.2*8*1024/$tot)-128)))"); o=out/site/$f$([ $s = tall ] && echo -tall).mp4
sc=$([ $s = tall ] && echo 720:1280 || echo 1280:720)
ffmpeg -y -loglevel error -i out/$f-$s.mp4 -vf scale=$sc -c:v libx264 -preset slow -b:v ${vb}k -pass 1 -passlogfile $w/p -an -f mp4 /dev/null
ffmpeg -y -loglevel error -i out/$f-$s.mp4 -vf scale=$sc -c:v libx264 -preset slow -b:v ${vb}k -pass 2 -passlogfile $w/p -pix_fmt yuv420p -c:a aac -b:a 128k -movflags +faststart $o
ffmpeg -y -loglevel error -ss ${POSTER:-13} -i out/$f-$s.mp4 -frames:v 1 -vf scale=$sc -q:v 3 ${o%.mp4}.jpg
ls -la out/$f-$s.mp4 $o; rm -rf $w
