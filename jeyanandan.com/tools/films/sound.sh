# sound.sh <film> : the opener's sound and the film's own (score.py) as the finished track -> s/<film>.m4a
set -e; cd "$(dirname "$0")"; mkdir -p s; d=$(NODE_PATH=$(npm root -g) node shoot.cjs info $1 wide | grep "^{" | python3 -c "import json,sys;print(int(json.load(sys.stdin)[\"dur\"]*30)/30)")
ffmpeg -y -loglevel error -i opener.mp4 -i out/$1.wav -filter_complex "[0:a]aresample=48000,apad=whole_dur=10.6,atrim=0:10.6[a0];[1:a]atrim=0:$d[a1];[a0][a1]concat=n=2:v=0:a=1,alimiter=limit=0.88:level=false[a]" -map "[a]" -c:a aac -b:a 112k s/$1.m4a
echo $1 $(ffprobe -v error -show_entries format=duration -of csv=p=0 s/$1.m4a)
