# gaps.py : finds pictures that follow each other faster than 2.3 s (the flow into the first is cut short), with real voice times
import subprocess,json,glob,os,sys
from concurrent.futures import ThreadPoolExecutor
def go(f):
    f=os.path.basename(f)[:-3];o=subprocess.check_output(['node','shoot.cjs','info',f,'wide'],env=dict(os.environ)).decode()
    I=json.loads([l for l in o.splitlines() if l.startswith('{')][-1]);t=sorted([(b['t0'],b['i']) for b in I['beats']]+[(x-.35,b['i']) for b in I['beats'] for x in b['thens']]+[(I['mark'],99)])
    return f,round(I['dur'],1),[(a[1],round(b[0]-a[0],2)) for a,b in zip(t,t[1:]) if b[0]-a[0]<2.35],[b['i'] for b in I['beats'] if b['est']]
for r in ThreadPoolExecutor(4).map(go,sorted(glob.glob('films/*.js'))):print(*r)
