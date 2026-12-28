# python3 check.py slug...: faults in finished films: length, one-frame flashes, black stretches, loudness, clipped sound
import subprocess,sys,numpy as np,json
for s in sys.argv[1:]:
    for n in (s,s+'-tall'):
        p=f'out/{n}.mp4';j=json.loads(subprocess.run(['ffprobe','-v','error','-show_entries','stream=codec_type,duration,width,height,nb_frames','-show_entries','format=size','-of','json',p],capture_output=True,text=True).stdout)
        v=[x for x in j['streams'] if x['codec_type']=='video'][0];a=[x for x in j['streams'] if x['codec_type']=='audio'][0]
        w,h=(160,90) if not n.endswith('-tall') else (90,160)
        r=np.frombuffer(subprocess.run(['ffmpeg','-loglevel','error','-i',p,'-vf',f'scale={w}:{h},format=gray','-f','rawvideo','-'],capture_output=True).stdout,np.uint8).reshape(-1,h*w).astype(np.int16)
        d1=np.abs(np.diff(r,axis=0)).mean(1);d2=np.abs(r[2:]-r[:-2]).mean(1)
        # a flash: a frame far from both neighbours while the neighbours are alike
        fl=[i+1 for i in range(len(d2)) if min(d1[i],d1[i+1])>2.0 and d2[i]<.4*min(d1[i],d1[i+1])]
        m=r.max(1);dark=[i for i in range(30*7,len(m)-45) if m[i]<40];runs=[]
        for i in dark:
            if runs and i-runs[-1][1]<=1:runs[-1][1]=i
            else:runs.append([i,i])
        runs=[(round(x/30,1),round((y-x+1)/30,1)) for x,y in runs if y-x>=12]
        jump=int(np.argmax(d1))
        vol=[l.split(':')[-1].strip() for l in subprocess.run(['ffmpeg','-i',p,'-vn','-af','volumedetect','-f','null','-'],capture_output=True,text=True).stderr.splitlines() if 'mean_volume' in l or 'max_volume' in l]
        print(n,f"{v['width']}x{v['height']}",v['nb_frames'],'v',v['duration'],'a',a['duration'],round(int(j['format']['size'])/2**20,1),'MiB flashes',[round(x/30,2) for x in fl][:8],'dark',runs,'biggest change',round(jump/30,2),round(float(d1[jump]),1),vol)
