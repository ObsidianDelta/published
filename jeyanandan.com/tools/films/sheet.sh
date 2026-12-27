# sheet.sh film shape t1,t2,... -> st/sheet-film-shape.jpg (a contact sheet)
cd /home/user/jf; export NODE_PATH=$(npm root -g); rm -f st/$1-$2-*.jpg; node shoot.cjs still $1 $2 $3 2>&1 | grep -v "GPU stall"
n=$(ls st/$1-$2-*.jpg | wc -l); cols=${4:-3}; [ "$2" = tall ] && cols=${4:-6}
ffmpeg -y -loglevel error -pattern_type glob -i "st/$1-$2-*.jpg" -vf "scale=$([ "$2" = tall ] && echo 324 || echo 640):-1,tile=${cols}x$(( (n+cols-1)/cols ))" -frames:v 1 -q:v 4 st/sheet-$1-$2${5}.jpg
