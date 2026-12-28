# python3 align2.py d e f : word times for the clips of those films (lines2.json) -> words2.json, v/*-s.wav
import json,re,subprocess,sys,soundfile as sf,numpy as np
from pocketsphinx import Decoder
T=json.load(open('lines2.json'));
try:out=json.load(open('words2.json'))
except Exception:out={}
EXTRA={'maths':'M AE TH S','chatbot':'CH AE T B AA T','homeschool':'HH OW M S K UW L','sasquatch':'S AE S K W AA CH','dax':'D AE K S','meta':'M EH T AH','nova':'N OW V AH','skippy':'S K IH P IY','megabyte':'M EH G AH B AY T','hinton':'HH IH N T AH N','schwarzenegger':'SH W AO R T S AH N EY G ER','krizhevsky':'K R IH ZH EH V S K IY','sutskever':'S AH T S K EH V ER','ilya':'IH L Y AH','hopfield':'HH AA P F IY L D'}
def norm(t):
    t=t.lower().replace('’',"'").replace('a.i.','a i').replace('-',' ').replace('neighbour','neighbor').replace('colours','colors')
    return re.sub(r"[^a-z' ]",'',t).split()
for k,t in T.items():
    if k[0] not in sys.argv[1:] and re.sub(r'\d+$','',k) not in sys.argv[1:]:continue
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i',f'v/{k}.mp3','-ac','1','-ar','48000','-af','atempo=0.94',f'v/{k}-s.wav'],check=True)
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i',f'v/{k}-s.wav','-ar','16000',f'v/{k}-16.wav'],check=True)
    a,_=sf.read(f'v/{k}-16.wav',dtype='int16');w=norm(t)
    a=np.concatenate([a,np.zeros(8000,np.int16)])+np.random.default_rng(1).integers(-6,7,len(a)+8000).astype(np.int16) # a little silence after, so the last word can end
    for bm in (1e-48,1e-80,1e-120,1e-200):
        d=Decoder(samprate=16000,loglevel='FATAL',beam=bm,pbeam=bm,wbeam=max(bm,1e-80))
        for x in set(w):
            if d.lookup_word(x) is None:
                assert x in EXTRA,('no sound for word',x,k);d.add_word(x,EXTRA[x],True)
        d.set_align_text(' '.join(w));d.start_utt();d.process_raw(a.tobytes(),full_utt=True);d.end_utt()
        s=[(re.sub(r'\(\d\)','',x.word),x.start_frame/100,x.end_frame/100+.01) for x in (d.seg() or []) if x.word not in('<s>','</s>','<sil>','(NULL)')]
        if [x[0] for x in s]==w:break
    if [x[0] for x in s]!=w:print("BAD",k,len(s),len(w),s[-3:]);continue
    out[k]=dict(w=s,len=(len(a)-8000)/16000)
    json.dump(out,open('words2.json','w'))
    print(k,round(len(a)/16000-.5,1),' '.join(f"{x}{'|%.2f|'%(s[i+1][1]-e) if i+1<len(s) and s[i+1][1]-e>.12 else ''}" for i,(x,b,e) in enumerate(s)))
json.dump(out,open('words2.json','w'))
