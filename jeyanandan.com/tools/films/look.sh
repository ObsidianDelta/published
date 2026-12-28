# look.sh <film> : 12 stills from each finished shape + sound level, long-black check -> st/fin-<film>.jpg
cd /home/user/jf; f=$1; d=/tmp/look-$f; rm -rf $d; mkdir -p $d
for p in "" -tall; do o=out/site/$f$p.mp4; L=$(ffprobe -v error -show_entries format=duration -of csv=p=0 $o); for i in $(seq 0 11); do t=$(python3 -c "print(round(($L-14)*$i/11+11.6 if $i<11 else $L-3,2))"); ffmpeg -v error -y -ss $t -i $o -frames:v 1 -vf scale=$([ -z "$p" ] && echo 448:252 || echo 224:398) $d/x$p-$(printf %02d $i).png; done; done
ffmpeg -v error -y -i $d/x-%02d.png -vf tile=4x3 -frames:v 1 $d/w.png; ffmpeg -v error -y -i $d/x-tall-%02d.png -vf tile=8x2,scale=1792:-1 -frames:v 1 $d/t.png
ffmpeg -v error -y -i $d/w.png -i $d/t.png -filter_complex vstack -q:v 3 st/fin-$f.jpg
for p in "" -tall; do o=out/site/$f$p.mp4; echo $f$p $(ffmpeg -hide_banner -i $o -vf scale=320:-2,blackdetect=d=1.2:pix_th=0.04 -af ebur128=peak=true -f null - 2>&1 | grep -E "^ +I:|Peak:|black_start" | tail -8 | sed 's/.*black_start/black_start/' | tr -s ' \n' ' ') $(stat -c %s $o); done
