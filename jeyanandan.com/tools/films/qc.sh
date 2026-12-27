# qc.sh film shape : one still late in every beat (when its words are up) -> st/sheet-film-shape.jpg
cd /home/user/jf; export NODE_PATH=$(npm root -g)
ts=$(node shoot.cjs info $1 $2 | grep '^{' | python3 -c "
import json,sys;I=json.load(sys.stdin);print(','.join('%.1f'%(b['t0']+.82*(b['t1']-b['t0'])) for b in I['beats']))")
./sheet.sh $1 $2 $ts 4
