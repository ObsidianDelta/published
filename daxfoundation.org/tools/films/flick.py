# python3 flick.py file...: seconds where brightness wobbles from frame to frame (up-down-up), in the finished file
import subprocess,sys,numpy as np
from concurrent.futures import ThreadPoolExecutor
def f(p):
    r=np.frombuffer(subprocess.run(['ffmpeg','-threads','1','-loglevel','error','-i',p,'-vf','scale=96:96,format=gray','-f','rawvideo','-'],capture_output=True).stdout,np.uint8).reshape(-1,96*96).mean(1)
    dip=np.minimum(r[:-2],r[2:])-r[1:-1];bad=[i+1 for i in range(len(dip)) if dip[i]>.35 and dip[i]>.06*r[i]]
    s={}
    for i in bad:s.setdefault(i//30,[]).append(round(float(dip[i-1]),2))
    return p,len(bad),{k:max(v) for k,v in s.items()}
with ThreadPoolExecutor(3) as e:
    for x in e.map(f,sys.argv[1:]):print(*x)
