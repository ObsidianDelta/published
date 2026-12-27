# sound of one film: python3 score.py a|b|c -> mix-<film>.wav (voice, music, effects). Instruments: lib.py. D major, slow.
import sys;FN=sys.argv[1]
from times import plan,F
VO,CAP=plan(FN);DUR=F[FN]['dur'];exec(open('lib.py').read());from scipy.signal import resample_poly
P=lambda m,t,g,pan=0,d=1.7:put(pluck(m,d),t,g,pan,.85)
def whoosh(d,lo=300,hi=3600,p=1.8):t=tt(d);return noise(d,lo,hi)*(np.sin(np.pi*(t/d)**p)**2)[:,None]
def thump(s,g=.2):put(drum(.9,.7),s,g,0,.5);put(drum(.85,.6),s+.283,g*.55,0,.5)
def bed(L,g=.33):   # chords, each held until the next
    for (s,c),(e,_) in zip(L,L[1:]):put(pad(list(c),e-s+2.2,850,1.6,2.2),s-.4,g)
def run(s,e,notes,step=.25,g=.05):
    i=0
    while s<e:P(notes[i%len(notes)],s,g*(.8+.2*np.sin(i)),.6*np.sin(i*.7));s+=step;i+=1
def land(s,c,v,g=1,d=4.5):put(taiko(.7),s,.30*g,0,.8);put(boom(4.5),s,.20*g,0,.8);put(pad(c,d,1200,.2,2),s,.42*g);put(choir(v,d,.5,2),s,.26*g,0,.9);put(bell(v[-1]+(12 if v[-1]<72 else 0),6),s+.04,.14*g,.2,.9)
Dm=(38,45,50,57,62);G=(43,50,55,59,62);A=(45,52,57,61,64);B=(47,54,59,62,66);E=(40,47,52,55,59);D2=(38,50,54,57,62)
# the studio's opening: a phrase, and its mirror image
put(pad([38,45,50],5.5,420,1.6,2),0,.30);put(whoosh(2.1,200,3200,2.4),.1,.12,0,.6);put(boom(4),2.15,.18,0,.8);put(bell(79,6),2.15,.20,0,.9)
for i,m in enumerate((74,78,81,86,86,81,78,74)):P(m,2.7+i*.24,.09,-.7+.2*i)
put(bell(74,6),4.55,.20,.1,.9);put(choir([62,66,69],2.6,.6,1.4),4.4,.14,0,.9)
if FN=='a':
    k0=[(np.pi/2+2*np.pi*k)/5.78 for k in range(20)];[thump(t-.02,.13) for t in k0 if 8<t<20.5]
    bed([(7.2,(38,45,50)),(13.4,Dm),(17.6,G),(21,B),(25,G),(28.4,A),(32.4,Dm),(37,E)])
    for i,m in enumerate((74,81,78,86)):P(m,10.8+i*.9,.06,-.4+.25*i)
    put(whoosh(4.2,150,3000,2.6),18,.12,0,.8);put(choir([57,62,66,69],7,2,2.5),20.8,.17,0,.9);run(21,28,[74,78,81,83,86,90],.33,.035)
    put(bell(74,7),32.7,.22,0,.9);put(choir([62,66,69],4,1,2),32.7,.14,0,.9)
    bed([(37,G),(40.5,A),(44.4,B),(47,A),(49.6,Dm),(52.6,Dm)],.36);put(whoosh(3.6,200,4200,2),37,.12,0,.7);run(38,49,[62,66,69,74,78,81,86,81,78,74,69,66],.18,.055);put(riser(4.6),44.8,.12,0,.5)
    for t in np.arange(40.6,49.2,1.08):put(drum(1,.9),t,.10+.012*(t-40),0,.4)
    land(49.4,list(D2),[62,66,69,74],.9,4)
    put(riser(2.4),50.8,.12,0,.5);put(boom(6),53.2,.42,0,.9);put(taiko(),53.2,.42,0,.8);put(organ([26,38,45,50],7.5,1.2,2.5),53.2,.20,0,.6);put(choir([50,57,62,66],7.5,1.4,2.6),53.2,.26,0,.9);put(brass([38,45,50,57],6.5,1.2,2.6,1500),53.2,.24,0,.5)
    for t,m,p in((62,74,-.5),(63.7,81,.5),(65.4,78,0)):put(bell(m,6),t-.05,.24,p,.9);put(boom(3),t-.05,.07,p,.7)
    bed([(60.4,(38,45,50)),(67,G),(71,A),(75.2,Dm),(80.4,G),(83.6,A),(87,B),(91,G),(94.2,Dm),(98,Dm)]);put(riser(3.8),71.3,.12,0,.5);put(whoosh(4,200,3600,2.4),71.2,.14,0,.7);run(71.4,75,[62,66,69,74,78,81,86,90],.16,.05)
    land(75.1,[38,45,50,57,62],[62,66,69,74],1.35,6.5);put(brass([38,50,57,62,66],5,.3,2.6,1700),75.1,.26,0,.5)
    run(86.4,95,[74,78,81,86,83,79,74,71],.36,.045)
    for i,m in enumerate((62,66,69,74)):P(m,94.3+i*.26,.10,-.3+.2*i)
if FN=='b':
    beats=[(k+.10)/.92-20.9 for k in range(110)];[thump(t-.03,.21 if t<16 else .15) for t in beats if 7.2<t<16.4 or 67<t<81.5]
    bed([(7,(38,45,50)),(13.6,G),(17,Dm),(21.2,B),(25,E),(29,A),(32.4,Dm),(36.6,G),(41,A),(45,Dm),(48.5,G),(52.6,A),(54.4,B),(59,G),(63.2,Dm),(67.4,G),(71,E),(74.4,A),(78.6,Dm),(82.6,G),(86.6,A),(90.8,Dm),(95,Dm)])
    # two voices, a phrase and its answer
    for s in(16.6,34,37,83.6,87.6):
        for i,m in enumerate((69,74,78)):P(m,s+i*.28,.10,-.7)
        for i,m in enumerate((81,78,74)):P(m,s+1.35+i*.28,.10,.7)
    put(whoosh(3,200,2600),20.4,.08,0,.7);put(bell(78,6),22.4,.18,0,.9);put(whoosh(6,200,3600,2),25,.12,0,.7);run(25.4,32,[62,66,69,74,78,81],.22,.045);put(riser(2.4),30,.07,0,.5)
    put(whoosh(3,200,3000),38.2,.09,0,.7);run(39,44.4,[74,78,81,86,90],.3,.04)
    put(whoosh(2.6,200,3400,2.4),47.7,.09,0,.7);put(bell(86,6),50.1,.24,0,.9);put(bell(74,7),50.2,.20,0,.9);put(choir([62,66,69,74],4,.4,2.4),50.1,.26,0,.9);put(boom(4),50.1,.16,0,.8)
    for i,m in enumerate((66,69,74,73,69,66,64,62)):P(m,55.4+i*1.05,.085,.4*np.sin(i))
    put(choir([57,62,66],5,2,2.4),63,.24,0,.9);put(bell(74,8),64.6,.24,0,.9);put(bell(81,7),65.7,.12,.2,.9)
    put(choir([55,62,67],5,1.6,2.4),70.6,.16,0,.9)
    for i,m in enumerate((62,66,69,74)):P(m,91.2+i*.26,.11,-.3+.2*i)
    put(bell(74,5),92.3,.16,0,.9)
if FN=='c':
    H=28.6;bed([(7,(38,45,50)),(13.4,E),(17.6,(40,47,52,55)),(21.6,A),(24.4,Dm),(28.4,Dm)],.30)
    for i,m in enumerate((62,66,64,62)):P(m,8+i*1.5,.08,-.2)
    for t,m in((14.7,74),(15.9,71),(17.9,67)):P(m,t,.09)
    put(pad([53,59],2.6,700,.1,1.6),18.95,.26);P(58,18.95,.08);P(59,18.98,.08)   # the wrong answer rubs
    put(whoosh(2,200,3000),22.6,.09,0,.7);crowd=noise(9,250,2400);t=tt(9);put(crowd*(np.clip(t/3,0,1)*np.clip((9-t)/2.6,0,1)*(.5+.9*np.exp(-((t-6.6)/1.1)**2)))[:,None],22.8,.085,0,.6)
    for q in np.arange(24.6,H-.2,.5):put(spic(50,.2),q,.16,0,.3)
    put(whoosh(1.1,500,5000,3),H-1.1,.13,0,.4)
    cr=noise(.12,900,9000)*np.exp(-tt(.12)*60)[:,None];put(cr,H,.9,.1,.5);put(tone((820,1240,1910),.09)*np.exp(-tt(.09)*45),H,.22,.1,.5);put(boom(4),H,.34,0,.8);put(taiko(),H,.4,0,.8);put(brass([50,57,62,66],2.6,.05,1.8,2200),H,.26,0,.5);put(choir([62,66,69,74],3.4,.2,2.2),H,.24,0,.9)
    bed([(28.6,D2),(32,Dm),(34.4,G),(38,A),(41,B),(43.2,G),(45.4,Dm),(47.4,A),(49.8,Dm),(54,G),(58.6,A),(61.4,Dm),(65,G),(69.8,A),(73.4,Dm),(78,G),(81.2,B),(84.2,A),(87.4,Dm),(91.4,G),(93.4,Dm),(96.8,E),(101.8,A),(104,G),(107.4,Dm),(112,Dm)],.32)
    for i in range(6):P(74+[0,2,4,5,7,9][i]-12,31.5+i*.16,.08,-.6+.24*i)
    for i in range(3):P((74,78,81)[i],35.35+i*.28,.14,-.6+.25*i);put(bell((74,78,81)[i],3),35.35+i*.28,.05,0,.8)
    for i in range(2):P((83,86)[i],39.75+i*.3,.14,.1+.3*i);put(bell((83,86)[i],3),39.75+i*.3,.05,0,.8)
    for t,c in((41.25,(74,78,81)),(42.05,(83,86)),(44.05,(74,78,81,83,86))):[P(m,t,.09,(m-80)*.05) for m in c]
    land(45.55,list(Dm),[62,66,69,74],.7,3);[P(m,50.5+i*.13,.12,-.4+.2*i) for i,m in enumerate((74,78,81,86,90))];put(bell(86,5),51,.16,0,.9)
    P(67,57.6,.1,-.4);P(71,57.75,.08,-.4);P(78,60,.1,-.5);P(81,60.15,.08,-.5);put(whoosh(2,250,3200),61,.10,0,.7);put(bell(81,5),62.9,.18,0,.9);run(62.8,65,[74,78,81,86],.2,.05)
    P(74,65.5,.11,.5);P(81,67.5,.11,-.5);put(whoosh(2.6,200,2600),70,.07,0,.7)
    run(73.4,88,[50,57,62,66,69,74,69,66,62,57],.24,.06)
    for i,t in enumerate((78.35,79.85,81.4)):put(bell((74,78,81)[i],4),t,.13,(i-1)*.4,.9)
    put(riser(3),84.6,.10,0,.5);land(87.6,list(D2),[62,66,69,74],1.1,6);run(88,96,[74,78,81,86,90,86,81,78],.28,.045)
    put(choir([62,66,69,74],3,.4,2),94.3,.18,0,.9)
    for i,m in enumerate((62,66,69,74)):P(m,107.8+i*.26,.11,-.3+.2*i)
    put(bell(74,5),108.9,.16,0,.9)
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
