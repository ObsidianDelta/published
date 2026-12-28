# tail.sh <film> <wide|tall> <finished film, opener in front> <out folder> : the same film with the opener at the end.
# The picture is only cut and joined again, never encoded: finish.sh puts a key frame where the film starts (10.6 s).
# The sound is made again from out/<film>.wav (score.py) when it is there, or else from the finished film.
set -e; T="$(cd "$(dirname "$0")" && pwd)"; f=$1; in=$(realpath "$3"); mkdir -p "$4"; O=$(realpath "$4"); o=$O/$f$(if [ "$2" = tall ]; then echo -tall; fi).mp4
W=$(mktemp -d); trap 'rm -rf "$W"' EXIT; n(){ ffprobe -v error -select_streams v -show_entries stream=nb_frames -of csv=p=0 "$1" | tr -d ,; }
N=$(n "$in"); d=$(python3 -c "print(($N-318)/30)")
ffmpeg -y -loglevel error -i "$in" -map 0:v -c copy -f segment -segment_frames 318 -reset_timestamps 1 "$W/s%d.mp4"
[ "$(n "$W/s0.mp4")" = 318 ] || { echo "$f $2: no key frame at the start of the film"; exit 1; }
printf "file '%s'\n" "$W/s1.mp4" "$W/s0.mp4" > "$W/l"
if [ -f "$T/out/$f.wav" ]; then S=(-i "$T/out/$f.wav" -i "$T/opener.mp4"); A="[1:a]aresample=48000,apad=whole_dur=$d,atrim=0:$d[a0];[2:a]aresample=48000,apad=whole_dur=10.6,atrim=0:10.6[a1]"
else S=(-i "$in"); A="[1:a]aresample=48000,asplit[x][y];[x]atrim=start=10.6,asetpts=PTS-STARTPTS,apad=whole_dur=$d,atrim=0:$d[a0];[y]atrim=0:10.6[a1]"; fi
ffmpeg -y -loglevel error -f concat -safe 0 -i "$W/l" "${S[@]}" -filter_complex "$A;[a0][a1]concat=n=2:v=0:a=1,alimiter=limit=0.88:level=false[a]" -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 112k -movflags +faststart "$o"
[ "$(n "$o")" = "$N" ] || { echo "$f $2: $(n "$o") frames, not $N"; exit 1; }
echo "$(basename "$o") $N frames, $(python3 -c "import os;print(round(os.path.getsize('$o')/2**20,1))") MiB OK"
