# sound of one film made with plan2: python3 score2.py d -> mix-d.wav. Music follows the voice clips: a chord under
# each, plucked phrases between, a landing at each "hits" moment of films2.json, the last one on the mark.
import sys,json;FN=sys.argv[1]
from plan2 import plan,FILMS
VO,CAP,PL=plan(FN);DUR=PL['dur'];AT=PL['AT'];END=PL['END'];F=FILMS[FN];exec(open('lib.py').read())
P=lambda m,t,g,pan=0,d=1.7:put(pluck(m,d),t,g,pan,.85)
def whoosh(d,lo=300,hi=3600,p=1.8):t=tt(d);return noise(d,lo,hi)*(np.sin(np.pi*(t/d)**p)**2)[:,None]
def bed(L,g=.33):
    for (s,c),(e,_) in zip(L,L[1:]):put(pad(list(c),e-s+2.2,850,1.6,2.2),s-.4,g)
def run(s,e,notes,step=.25,g=.05):
    i=0
    while s<e:P(notes[i%len(notes)],s,g*(.8+.2*np.sin(i)),.6*np.sin(i*.7));s+=step;i+=1
def land(s,c,v,g=1,d=4.5):put(taiko(.7),s,.30*g,0,.8);put(boom(4.5),s,.20*g,0,.8);put(pad(c,d,1200,.2,2),s,.42*g);put(choir(v,d,.5,2),s,.26*g,0,.9);put(bell(v[-1]+(12 if v[-1]<72 else 0),6),s+.04,.14*g,.2,.9)
Dm=(38,45,50,57,62);G=(43,50,55,59,62);A=(45,52,57,61,64);B=(47,54,59,62,66);E=(40,47,52,55,59);D2=(38,50,54,57,62)
put(pad([38,45,50],5.5,420,1.6,2),0,.30);put(whoosh(2.1,200,3200,2.4),.1,.12,0,.6);put(boom(4),2.15,.18,0,.8);put(bell(79,6),2.15,.20,0,.9)
for i,m in enumerate((74,78,81,86,86,81,78,74)):P(m,2.7+i*.24,.09,-.7+.2*i)
put(bell(74,6),4.55,.20,.1,.9);put(choir([62,66,69],2.6,.6,1.4),4.4,.14,0,.9)
T=lambda k:AT[k] if isinstance(k,str) else k
PROG={'calm':[Dm,G,B,A,Dm,E,G,A],'grave':[(38,45,50),E,B,G,Dm,E,A,B],'warm':[Dm,B,G,A,D2,G,E,A]}[F.get('mood','calm')]
clips=F['clips'];tE=END[clips[-1]]+.6;L=[(7.0,(38,45,50))]
for i,c in enumerate(clips):
    s,e=AT[c],END[c];L.append((s-.3,PROG[i%len(PROG)]))
    if e-s>9:L.append((s+(e-s)/2,PROG[(i+3)%len(PROG)]))
L+=[(tE,Dm),(DUR,Dm)];bed(L,F.get('bed',.33))
MOT=[(74,81,78,86),(69,74,78),(81,78,74),(62,66,69,74),(86,83,79,74)]
for i,c in enumerate(clips):
    m=MOT[i%len(MOT)];s=AT[c]-.9
    if i and AT[c]-END[clips[i-1]]>=1.4:
        for j,n in enumerate(m):P(n,s+j*.26,.085,-.5+.3*j)
    if i%3==2:put(whoosh(2.6,200,3200,2.2),AT[c]-2.2,.08,0,.7)
for h in F.get('hits',[]):
    t=T(h[0]);g=h[1] if len(h)>1 else 1;put(riser(2.6),t-2.6,.09*g,0,.5);land(t,list(D2),[62,66,69,74],g,5)
for r in F.get('runs',[]):run(T(r[0]),T(r[1]),[62,66,69,74,78,81,86,81,78,74,69,66],r[2] if len(r)>2 else .22,.045)
for b in F.get('bells',[]):put(bell(b[1] if len(b)>1 else 74,6),T(b[0])-.05,.2,b[2] if len(b)>2 else 0,.9)
for b in F.get('thumps',[]):put(drum(.9,.7),T(b[0]),.2,0,.5)
put(riser(3),tE-.6,.10,0,.5);land(tE+2.4,[38,45,50,57,62],[62,66,69,74],1.2,6.5);put(brass([38,50,57,62,66],5,.3,2.6,1700),tE+2.4,.22,0,.5)
for i,m in enumerate((62,66,69,74)):P(m,tE+4.6+i*.26,.10,-.3+.2*i)
t=tt(3.4);ir=rng.normal(size=(len(t),2))*np.exp(-t*1.8)[:,None];ir=np.stack([f(ir[:,c],180,5600) for c in(0,1)],1);ir/=np.sqrt((ir**2).sum(0))
m=dry+np.stack([oaconvolve(wet[:,c],ir[:,c])[:N] for c in(0,1)],1)*.95;m=f(m,28)
vo=np.zeros(N);SP=[]
for fn,x,y,s in VO:
    a,sr=sf.read(f'v/{fn}-s.wav');a=a[int(x*sr):int(y*sr)].copy();n=600;a[:n]*=np.linspace(0,1,n);a[-n:]*=np.linspace(1,0,n);a=f(a,65);a/=np.abs(a).max();a=a+.15*f(a,None,260)+.12*f(a,4500)
    a/=np.sqrt(np.mean(a[np.abs(a)>.03]**2));e=np.sqrt(np.maximum(f(a**2,None,12),1e-6));a*=np.minimum(1.35,(1/np.maximum(e,.25))**.35);i=int(s*R);vo[i:i+len(a)]+=np.tanh(a*.21)/1.5;SP.append((fn,i,i+len(a)))
t=tt(2.2);ir=rng.normal(size=(len(t),2))*np.exp(-t*2.8)[:,None];ir=np.stack([f(ir[:,c],250,4500) for c in(0,1)],1);ir/=np.sqrt((ir**2).sum(0));rv=np.stack([oaconvolve(vo,ir[:,c])[:N] for c in(0,1)],1)*.12
m/=np.percentile(np.sqrt(oaconvolve((m**2).mean(1),np.ones(R)/R,'same').clip(0)),70)/.12;m=np.tanh(m*.95)
w=np.hanning(int(.8*R));lv=np.sqrt(np.maximum(oaconvolve((m**2).mean(1),w/w.sum(),'same'),1e-9));m*=np.minimum(1,.19/lv)[:,None]
gg=np.ones(N)
for k,x,y in SP:
    need=np.sqrt(np.mean((vo[x:y]*1.2)**2))/np.sqrt(np.mean(m[x:y].mean(1)**2)+1e-9)/10**(11/20);a,b=max(0,x-int(.2*R)),y+int(.15*R)
    if need<1:gg[a:b]=np.minimum(gg[a:b],max(need,.14))
w=int(.25*R);gg=oaconvolve(np.pad(gg,(w,w),mode='edge'),np.ones(w)/w,'same')[w:-w];m*=gg[:,None]
out=m+vo[:,None]*1.2+rv;q=np.arange(N)/R;out*=np.clip((DUR-.05-q)/1.5,0,1)[:,None];out*=.9/np.abs(out).max();sf.write(f'mix-{FN}.wav',out.astype(np.float32),R,subtype='PCM_24')
db=lambda x:round(float(20*np.log10(np.sqrt(np.mean(x**2))+1e-9)),1)
print(FN,'voice over music',[round(db(vo[a:b]*1.2)-db(m[a:b].mean(1)),1) for k,a,b in SP]);print('per 4 s',[db(out[i*R:(i+4)*R]) for i in range(0,DUR-3,4)])
