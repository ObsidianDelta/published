# times.py : measures every voice clip in v/ and writes times.js (where the speaking starts and ends in each clip).
# Clips are v/<tag>NN.mp3; a film's tag is in its FILM({tag}). Run after new clips arrive.
import json,subprocess,glob,os,re,numpy as np
T={}
for f in sorted(glob.glob('v/*.mp3')):
    n=os.path.basename(f)[:-4];m=re.match(r'(.*?)(\d\d)([a-z]?)$',n)
    if not m:continue
    x=np.frombuffer(subprocess.run(['ffmpeg','-loglevel','error','-i',f,'-f','s16le','-ac','1','-ar','16000','-'],capture_output=True).stdout,np.int16).astype(np.float32)/32768
    e=np.sqrt(np.convolve(x**2,np.ones(320)/320,'same'));k=np.where(e>.012*max(1e-6,e.max())*4)[0]
    a,b=(k[0]/16000,k[-1]/16000) if len(k) else (0,len(x)/16000)
    T.setdefault(m.group(1),{})[int(m.group(2))]={'a':round(max(0,a-.03),3),'b':round(min(len(x)/16000,b+.08),3),'f':n}
S={}
for js in glob.glob('films/*.js'):
    s=open(js).read();sl=re.search(r"slug:'([^']+)'",s);tg=re.search(r"tag:'([^']+)'",s)
    if sl and tg and tg.group(1) in T:S[sl.group(1)]=T[tg.group(1)]
open('times.js','w').write('window.TIMES='+json.dumps(S))
print({k:(len(v),round(sum(x['b']-x['a'] for x in v.values()),1)) for k,v in S.items()})
