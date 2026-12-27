# score.py <film> : writes out/<film>.wav, the whole sound of one film (music made here, voice clips from v/).
# The music follows the film's own plan: a chord for every beat, a bell where a picture changes, a pluck where a
# word appears, drums where a beat says mood:'hit', and the studio's two bells at the end (G for the dot, D for the delta).
import json,subprocess,sys,os
film=sys.argv[1]
env=dict(os.environ,NODE_PATH=subprocess.check_output(['npm','root','-g']).decode().strip())
o=subprocess.check_output(['node','shoot.cjs','info',film,'wide'],env=env).decode()
I=json.loads([l for l in o.splitlines() if l.startswith('{')][-1])
DUR=int(I['dur'])+1;M=I['mark'];K=I['key'];B=I['beats']
exec(open('lib.py').read())
TM=json.load(open('times.js').read()[len('window.TIMES='):] and __import__('io').StringIO(open('times.js').read()[len('window.TIMES='):])).get(I['slug'],{})
sc=[0,3,7,8,10,12,15] if not I['major'] else [0,4,7,9,11,12,16]
# chords of the key, by degree: i VI III VII iv v (minor) or I vi IV V ii iii (major)
if I['major']:CH=[[0,7,12,16,19],[-3,4,9,12,16],[-7,5,9,12,17],[-5,7,11,14,19],[2,9,14,17],[-8,4,7,11,16]]
else:CH=[[0,7,12,15,19],[-4,3,8,12,15],[-9,3,7,10,15],[-2,5,10,14,17],[-7,5,8,12,17],[-5,7,10,14,19]]
ORD=[0,1,2,3,0,4,1,3,0,2,5,3]
ch=lambda n:[K+x for x in CH[ORD[n%len(ORD)]]]
# opening: from black, the G bell
put(bell(79),.4,.18,0,.9);put(pad([K-12,K-5],T:=B[0]['t0']+2,300,2.5,2),.3,.26);put(choir(ch(0)[1:4],B[0]['t0']-.6,1.6,1.8),1.0,.2,0,.8)
for n,b in enumerate(B):
    d=b['t1']-b['t0'];c=ch(n);mood=b['mood']
    put(pad(c,d+2.2,700 if mood=='still' else 950,1.0,1.8),b['t0']-.4,.2 if mood=='still' else .3)
    put(pad([c[0]-12],d+2,260,1.2,1.6),b['t0']-.3,.22)
    if mood!='still':put(bell(c[2]+12,5),b['t0']+.15,.07,(-1)**n*.4,.9)
    if mood in('rise','hit'):arp([x+12 for x in c[:4]]+[c[2]+12,c[1]+12],b['t0']+.6,b['t1']-.2,.1875,.045)
    if mood=='hit':
        put(riser(1.4),b['t0']-1.3,.1,0,.4);put(taiko(.8),b['t0']+.1,.34,0,.7);put(boom(4.5),b['t0']+.1,.2,0,.8);put(choir([x+12 for x in c[1:4]],min(d,5),.5,1.8),b['t0']+.1,.22,0,.8)
    if mood=='warm':put(choir([x+12 for x in c[1:4]],d+.6,1.2,1.8),b['t0'],.16,0,.8)
    for j,w in enumerate(b['words']):put(pluck(c[(j+2)%len(c)]+12,1.6),w,.085,.3*(-1)**j,.7);put(bell(c[(j+1)%len(c)]+24,3),w,.03,-.3*(-1)**j,.9)
    for j,w in enumerate(b['thens']):put(bell(c[3]+12,4),w-.1,.07,.3,.9);put(noise(1.2,900,6000)*(np.sin(np.pi*tt(1.2)/1.2)**2)[:,None],w-.7,.022,0,.5)
    for w in b['pulses']:put(bell(c[4]+12,5),w,.1,0,.9);put(drum(1.4,.5),w,.1,0,.4)
    # a breath of air where the picture turns into the next
    put(noise(1.8,700,5200)*(np.sin(np.pi*tt(1.8)/1.8)**2)[:,None],b['t0']-.9,.03,0,.5)
# the ending: the figure gathers; then the two bells
E=[K-12,K,K+7,K+12,K+16 if I['major'] else K+15]
put(riser(1.6),M-1.6,.12,0,.4);put(taiko(),M,.5,0,.8);put(boom(5),M,.3,0,.8)
put(brass(E,4.4,.5,2.2,1400),M,.26,0,.5);put(choir([K+12,K+16 if I['major'] else K+15,K+19,K+24],6.5,.6,3),M,.4,0,.8);put(pad(E,DUR-M-.2,1100,.4,3.4),M,.4)
put(bell(79,7),M+2.4,.2,-.2,.9);put(bell(74,8),M+3.5,.26,.2,.9)
# ---- room, voices, mixdown
t=tt(3.6);ir=rng.normal(size=(len(t),2))*np.exp(-t*1.7)[:,None];ir=np.stack([f(ir[:,c],180,5200) for c in(0,1)],1);ir/=np.sqrt((ir**2).sum(0))
m=dry+np.stack([oaconvolve(wet[:,c],ir[:,c])[:N] for c in(0,1)],1)*1.1
vo=np.zeros(N);SP=[]
for b in B:
    tm=TM.get(str(b['i']))
    if not tm:continue
    raw=subprocess.run(['ffmpeg','-loglevel','error','-i','v/%s.mp3'%tm['f'],'-f','f32le','-ac','1','-ar',str(R),'-'],capture_output=True).stdout
    a=np.frombuffer(raw,np.float32).astype(np.float64)[int(tm['a']*R):int(tm['b']*R)];a=f(a,65)
    n=900;a[:n]*=np.linspace(0,1,n);a[-n:]*=np.linspace(1,0,n);a/=np.abs(a).max()
    a=a+.15*f(a,None,260)+.12*f(a,4500)
    a/=np.sqrt(np.mean(a[np.abs(a)>.03]**2));e=np.sqrt(np.maximum(f(a**2,None,12),1e-6));a*=np.minimum(1.35,(1/np.maximum(e,.25))**.35)
    i=int(b['v0']*R);a=a[:max(0,N-i)];vo[i:i+len(a)]+=np.tanh(a*.21)/1.5;SP.append((i,i+len(a)))
t=tt(2.0);ir=rng.normal(size=(len(t),2))*np.exp(-t*3)[:,None];ir=np.stack([f(ir[:,c],250,4500) for c in(0,1)],1);ir/=np.sqrt((ir**2).sum(0))
rv=np.stack([oaconvolve(vo,ir[:,c])[:N] for c in(0,1)],1)*.09
e=oaconvolve(np.abs(vo),np.ones(12000)/12000,'same');duck=1-.5*np.clip(e/.03,0,1)
m/=np.sqrt(np.mean(m[int((M+.1)*R):int((M+5.1)*R)]**2))/.24;m=np.tanh(m*.95)*duck[:,None]
gg=np.ones(N)
for x,y in SP:
    v=np.sqrt(np.mean((vo[x:y]*1.2)**2));q=np.sqrt(np.mean(m[x:y].mean(1)**2));need=v/max(q,1e-9)/10**(11/20)
    if need<1:gg[max(0,x-int(.25*R)):y+int(.2*R)]=max(need,.1)
w=int(.35*R);gg=oaconvolve(np.pad(gg,(w,w),mode='edge'),np.ones(w)/w,'same')[w:-w];m*=gg[:,None]
tq=np.arange(N)/R;m*=(.5+.5*np.clip((tq-2.6)/2.4,0,1))[:,None]
out=m+vo[:,None]*1.2+rv;fo=np.clip((I['dur']-np.arange(N)/R)/1.8,0,1);out*=fo[:,None];out*=.94/np.abs(out).max()
os.makedirs('out',exist_ok=True);sf.write('out/%s.wav'%film,out.astype(np.float32),R)
db=lambda x:round(float(20*np.log10(np.sqrt(np.mean(x**2))+1e-9)),1)
print(film,'length',round(I['dur'],1),'voices',len(SP),'voice over music',[round(db(vo[a:b]*1.2)-db(m[a:b].mean(1)),1) for a,b in SP][:6],'level per 10 s',[db(out[i*R:(i+10)*R]) for i in range(0,DUR,10)])
