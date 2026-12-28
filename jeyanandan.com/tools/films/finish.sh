# finish.sh <film> <wide|tall> <picture.mp4 from the farm> : opener + picture + sound -> out/site/<film>[-tall].mp4 (720p,
# about 16 MiB: Cloudflare takes 25, and git carries every one) and its still. One decode, two encoding passes, no 1080p copy in between (the farm's release keeps that).
set -e; cd /home/user/jf; f=$1; s=$2; pic=$3; fps=30; o=out/site/$f$(if [ $s = tall ]; then echo -tall; fi).mp4; p=out/pass-$f-$s; mkdir -p out/site
if [ $s = tall ]; then A="scale=720:-2,pad=720:1280:0:(oh-ih)/2-93:black"; B=720:1280; else A="scale=1280:720"; B=1280:720; fi
d=$(ffprobe -v error -show_entries format=duration -of csv=p=0 $pic); tot=$(python3 -c "print($d+10.6)")
vb=$(python3 -c "print(int(min(2600,(16.0*8*1024/$tot)-112)))")
G="[0:v]fps=$fps,$A,setsar=1,format=yuv420p[o];[1:v]scale=$B:flags=lanczos,setsar=1,format=yuv420p[m];[o][m]concat=n=2:v=1:a=0[v]"
ffmpeg -y -loglevel error -i opener.mp4 -i $pic -filter_complex "$G" -map "[v]" -c:v libx264 -preset slow -b:v ${vb}k -pass 1 -passlogfile $p -threads ${TH:-2} -f mp4 /dev/null
ffmpeg -y -loglevel error -i opener.mp4 -i $pic -i out/$f.wav -filter_complex "$G;[0:a]aresample=48000,apad=whole_dur=10.6,atrim=0:10.6[a0];[2:a]atrim=0:$d[a1];[a0][a1]concat=n=2:v=0:a=1,alimiter=limit=0.88:level=false[a]" -map "[v]" -map "[a]" -c:v libx264 -preset slow -b:v ${vb}k -pass 2 -passlogfile $p -threads ${TH:-2} -c:a aac -b:a 112k -movflags +faststart $o
ffmpeg -y -loglevel error -ss ${POSTER:-13.2} -i $o -frames:v 1 -q:v 3 ${o%.mp4}.jpg; rm -f $p*
python3 - $o $tot <<'P'
import sys,os,subprocess
o,t=sys.argv[1],float(sys.argv[2]);n=os.path.getsize(o);d=float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',o]))
print(o,round(n/2**20,1),'MiB',round(d,1),'s','OK' if n<25*2**20 and abs(d-t)<.3 else 'BAD')
P
