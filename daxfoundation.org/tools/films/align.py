# word times in every voice clip, slowed to 0.94 -> words.json, v/*-s.wav (48k)
import json,re,subprocess,soundfile as sf,numpy as np
from pocketsphinx import Decoder
T=json.load(open('lines.json'));out={}
for k,t in T.items():
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i',f'v/{k}.mp3','-ac','1','-ar','48000','-af','atempo=0.94',f'v/{k}-s.wav'],check=True)
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i',f'v/{k}-s.wav','-ar','16000',f'v/{k}-16.wav'],check=True)
    a,_=sf.read(f'v/{k}-16.wav',dtype='int16');w=re.sub(r"[^a-z' ]",'',t.lower().replace('’',"'").replace('neighbour','neighbor').replace('colours','colors')).split()
    d=Decoder(samprate=16000,loglevel='FATAL');[d.add_word(*x,True) for x in(('dax','D AE K S'),('liam','L IY AH M'),('meta','M EH T AH')) if d.lookup_word(x[0]) is None]
    d.set_align_text(' '.join(w));d.start_utt();d.process_raw(a.tobytes(),full_utt=True);d.end_utt()
    s=[(x.word,x.start_frame/100,x.end_frame/100+.01) for x in d.seg() if x.word not in('<s>','</s>','<sil>','(NULL)')];s=[(re.sub(r'\(\d\)','',x),b,e) for x,b,e in s]
    assert [x[0] for x in s]==w,(k,w,s);out[k]=s
    print(k,' '.join(f"{x}{'|%.2f|'%(s[i+1][1]-e) if i+1<len(s) and s[i+1][1]-e>.08 else ''}" for i,(x,b,e) in enumerate(s)))
json.dump(out,open('words.json','w'))
