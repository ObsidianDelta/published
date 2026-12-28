# bash encode.sh <film letter> <slug> <poster second>: joins picture and sound, two shapes, each under the site's 25 MiB a file
cd "$(dirname "$0")"; F=$1; mkdir -p out; D=$(grep -o '"dur": [0-9.]*' cap-$F.js | cut -d' ' -f2); V=$((${SIZE:-22500}*8/D-110))
for s in wide tall; do n=$2$([ $s = tall ] && echo -tall); I="-i pic-$F$s.mp4"; X="-map 0:v -vf format=gray,format=yuv420p -c:v libx264 -preset ${PRESET:-medium} -profile:v high -b:v ${V}k -maxrate $((V*2))k -bufsize $((V*4))k -x264-params weightp=0:weightb=0 -colorspace bt709 -color_primaries bt709 -color_trc bt709 -g 60"
 (ffmpeg -y -loglevel error $I $X -pass 1 -passlogfile out/$n -an -f null /dev/null && ffmpeg -y -loglevel error $I -i mix-$F.wav $X -pass 2 -passlogfile out/$n -map 1:a -c:a aac -b:a 96k -movflags +faststart out/$n.mp4
 ffmpeg -y -loglevel error -ss $3 -i pic-$F$s.mp4 -frames:v 1 -vf "scale=$([ $s = tall ] && echo 720 || echo 1280):-2" -q:v 4 out/$n.jpg) & done; wait; rm -f out/*.log out/*.mbtree; ls -la out/$2*
