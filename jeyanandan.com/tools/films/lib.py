import numpy as np,json,soundfile as sf,subprocess,sys
from scipy.signal import butter,sosfilt,oaconvolve,iirpeak,lfilter
R=48000;D=DUR;N=R*D;rng=np.random.default_rng(7)
dry=np.zeros((N,2),np.float32);wet=np.zeros((N,2),np.float32);O=0.
def put(x,t,g=1,pan=0,send=.3):
    i=int((t+O)*R);x=x[:max(0,N-i)];l=np.cos((pan+1)*np.pi/4)*1.2;r=np.sin((pan+1)*np.pi/4)*1.2
    if x.ndim==1:x=np.stack([x*l,x*r],1)
    dry[i:i+len(x)]+=x*g;wet[i:i+len(x)]+=x*g*send
tt=lambda d:np.arange(int(d*R))/R
def f(x,lo=None,hi=None,o=2):
    if lo:x=sosfilt(butter(o,lo,'hp',fs=R,output='sos'),x,axis=0)
    if hi:x=sosfilt(butter(o,hi,'lp',fs=R,output='sos'),x,axis=0)
    return x
hz=lambda m:440*2**((m-69)/12)
env=lambda t,d,a,r:np.clip(t/a,0,1)*np.clip((d-t)/r,0,1)
def bell(m,d=6):
    t=tt(d);w=hz(m);return 1.5*np.clip(t/.09,0,1)*np.clip((d-t)/.4,0,1)*sum(a*np.exp(-t*q)*np.sin(2*np.pi*w*p*t) for p,a,q in((1,1,.75),(2,.25,1.4),(2.76,.1,2.2),(5.4,.04,3.5)))
def saws(ms,d,n=3,det=.07,vib=0):
    t=tt(d);o=np.zeros((len(t),2),np.float32)
    for m in ms:
        for c in range(2):
            for _ in range(n):
                w=hz(m+rng.uniform(-det,det))
                p=w*t+rng.random()
                if vib:p=p+w*vib/(2*np.pi*5)*np.sin(2*np.pi*(5+rng.uniform(-.5,.5))*t+rng.random()*6)
                o[:,c]+=2*(p%1)-1
    return o
def pad(ms,d,cut=900,att=.8,rel=1.2):return f(saws(ms,d),60,cut)*(env(tt(d),d,att,rel)**1.4)[:,None]/len(ms)**.7/3
def choir(ms,d,att=.7,rel=1.4,br=1):
    x=saws(ms,d,5,.13,.006)+.25*rng.normal(size=(int(d*R),2));y=f(x,120,500)*.35
    for fc,q,a in((640,5,1.),(1080,8,.62),(2550,10,.26*br),(3300,10,.14*br)):
        b,A=iirpeak(fc,q,fs=R);y+=lfilter(b,A,x,axis=0)*a*1.5
    return y*(env(tt(d),d,att,rel)**1.3)[:,None]/len(ms)**.65/3
def brass(ms,d,att=.12,rel=.8,top=2400):
    x=saws(ms,d,3,.05);t=tt(d);e=env(t,d,att,rel);k=(e**1.5)[:,None];return np.tanh((f(x,70,420)*(1-k)+f(x,70,top)*k)*.8)*e[:,None]/len(ms)**.6/1.6
def organ(ms,d,att=.05,rel=.25):
    t=tt(d);x=sum(a*np.sin(2*np.pi*hz(m)*p*t+rng.random()*6) for m in ms for p,a in((.5,.5),(1,1),(2,.6),(3,.3),(4,.34),(6,.14),(8,.12)));return x*env(t,d,att,rel)/len(ms)**.7/2.6
def spic(m,d=.26):
    t=tt(d);x=f(saws([m,m],d,2,.08),80,3200);return x*(np.clip(t/.006,0,1)*np.exp(-t*13))[:,None]/3
def drum(p=1,d=1.6):
    t=tt(d);x=np.sin(2*np.pi*(52*p*t+38*p*(1-np.exp(-t*22))/22*2))*np.exp(-t*3.6);n=f(rng.normal(size=len(t)),None,900)*np.exp(-t*26);return np.tanh((x+n*.8)*1.5)
def taiko(g=1):
    d=2.6;t=tt(d);o=np.zeros((len(t),2))
    for i in range(4):
        q=rng.uniform(.88,1.12);s=int(rng.uniform(0,.012)*R);x=np.sin(2*np.pi*(58*q*t+60*q*(1-np.exp(-t*30))/30))*np.exp(-t*3.2)+.5*f(rng.normal(size=len(t)),200,2600)*np.exp(-t*34);o[s:,i%2]+=x[:len(t)-s]
    return np.tanh(o*1.1)*g
def boom(d=5.5):
    t=tt(d);x=np.tanh(2.2*np.sin(2*np.pi*(29*t+75*(1-np.exp(-t*5))/5))*np.exp(-t*.8));n=noise(d,70,7500)*np.exp(-t*2.1)[:,None];return x[:,None]*.75+n*.42
def noise(d,lo,hi):return f(rng.normal(size=(int(d*R),2)),lo,hi)
def riser(d,a=.2):
    t=tt(d);u=t/d;ph=2*np.pi*np.cumsum(55+190*u**2)/R;return (np.tanh(1.5*(np.sin(ph)+.5*np.sin(2.01*ph)))*u**1.6*.5)[:,None]*np.clip((d-t)/.03,0,1)[:,None]+noise(d,600,8500)*(u**3*np.clip((d-t)/.03,0,1))[:,None]*.75
def pluck(m,d=1.4):
    t=tt(d);w=hz(m);return(np.sin(2*np.pi*w*t)+.4*np.sin(4*np.pi*w*t)*np.exp(-t*6)+.15*np.sin(6*np.pi*w*t)*np.exp(-t*11))*np.exp(-t*4.2)*np.clip(t/.004,0,1)
tone=lambda fs,d:sum(np.sin(2*np.pi*w*tt(d)) for w in fs)*np.clip(tt(d)/.008,0,1)*np.clip((d-tt(d))/.02,0,1)
phone=lambda x:f(x,350,3000,3)
# opening: the studio's slap, then the house note

from scipy.signal import resample_poly
def arp(notes,s,e,step=.1625,g=.09,oct=12):
    n=0
    while s<e:put(spic(notes[n%len(notes)]+oct*(n%2),.24),s,g,.5*np.sin(n),.35);n+=1;s+=step
def opening():put(bell(79),.4,.20,0,.9);put(pad([38,45],6,300,2.5,2),.3,.26)
def hit(s,m=74,g=.26,chord=None,d=5,cut=1000):
    put(bell(m,7),s,g,0,.9);put(taiko(.8),s,g*1.5,0,.8)
    if chord:put(pad(chord,d,cut,.4,1.6),s,.4)
def ending(M):
    put(riser(1.6),M-1.60,.14,0,.4);put(taiko(),M+0.00,.6,0,.8);put(boom(5),M+0.00,.38,0,.8)
    put(brass([38,50,57,62,66],4.4,.5,2.2,1500),M+0.00,.34,0,.5);put(choir([62,66,69,74],5.2,.6,2.6),M+0.00,.42,0,.8);put(pad([38,45,50,57,62],7.2,1200,.4,3),M+0.00,.42)
    put(bell(79,7),M+0.10,.2,-.2,.9);put(bell(74,8),M+1.10,.28,.2,.9)
    sl=noise(.35,700,6500)*np.exp(-tt(.35)*34)[:,None];put(sl,M+4.60,.30,-.3,.5);put(drum(1.6,.5),M+4.60,.26,-.3,.4)
    for i,m in enumerate((86,81)):put(pluck(m,.6),M+5.15+i*.13,.10,.4,.4)
