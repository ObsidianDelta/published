#!/usr/bin/env python3
"""People made of points, for the films. python3 figures.py <makehuman/data> figures.bin [preview.png]
MakeHuman's base mesh, skeleton and shape targets (CC0, github.com/makehumancommunity/makehuman),
blended in equal parts from its three ancestries and both sexes, so nobody is anybody in particular.
Per pose: N x float32 xyz, N x float32 normal. 1.0 = 1 metre-ish (adult about 1.7). Feet or seat as posed."""
import json,sys
from pathlib import Path
import numpy as np
from PIL import Image
N=30000;rng=np.random.default_rng(9)
D=Path(sys.argv[1])
verts,faces,g=[],[],None
for l in (D/'3dobjs/base.obj').read_text().splitlines():
    if l.startswith('v '):verts.append([float(x) for x in l.split()[1:4]])
    elif l.startswith('g '):g=l[2:].strip()
    elif l.startswith('f ') and g=='body':
        f=[int(p.split('/')[0])-1 for p in l.split()[1:]];faces+=[[f[0],f[i],f[i+1]] for i in range(1,len(f)-1)]
V0=np.array(verts);F=np.array(faces);SK=json.loads((D/'rigs/default.mhskel').read_text());WT=json.loads((D/'rigs/default_weights.mhw').read_text())['weights']
tcache={}
def tgt(n):
    if n not in tcache:
        a=np.zeros_like(V0)
        for l in (D/f'targets/macrodetails/{n}.target').read_text().splitlines():
            if l and l[0]!='#':
                i,*d=l.split();a[int(i)]+=[float(x) for x in d]
        tcache[n]=a
    return tcache[n]
def body(ages,sexes=(.5,.5)):
    v=V0.copy()
    for age,k in ages.items():
        for s,ks in zip(('female','male'),sexes):
            if not ks:continue
            v+=k*ks*tgt(f'universal-{s}-{age}-averagemuscle-averageweight')
            for a in('african','asian','caucasian'):v+=k*ks/3*tgt(f'{a}-{s}-{age}')
    J={k:v[i].mean(0) for k,i in SK['joints'].items()};v=dress(v,'child' in ages)
    B={n:(b['parent'],J[b['head']],J[b['tail']]) for n,b in SK['bones'].items()}
    return v,B
# loose clothes: the parts under a shirt and trousers are smoothed and moved outward, with a hem at the ends
import scipy.sparse as sp
used=np.unique(F);E=np.r_[F[:,[0,1]],F[:,[1,2]],F[:,[2,0]]];A=sp.coo_matrix((np.ones(len(E)*2),(np.r_[E[:,0],E[:,1]],np.r_[E[:,1],E[:,0]])),shape=(len(V0),)*2).tocsr();A.data[:]=1;AD=np.maximum(np.asarray(A.sum(1)).ravel(),1)
def weight(pre):
    t=np.zeros(len(V0))
    for n,ws in WT.items():
        if n.startswith(pre):np.add.at(t,[w[0] for w in ws],[w[1] for w in ws])
    return t
SHIRT=weight(('spine','clavicle','shoulder','breast','pelvis','root','upperarm01','upperarm02'));LEG=weight(('upperleg','lowerleg','pelvis'));NECK=weight(('neck','head'))
def dress(v,young):
    v=v.copy();wear=((SHIRT+LEG)>.5)&(NECK<.12);J=SK['joints']
    yk=v[SK['joints'][SK['bones']['lowerleg01.L']['head']]].mean(0)[1];ya=v[SK['joints'][SK['bones']['foot.L']['head']]].mean(0)[1]
    legs=(LEG>.5)&(SHIRT<.5);wear&=~(legs&(v[:,1]<(yk-.35 if young else ya+.35)))
    wear&=np.isin(np.arange(len(v)),used);q=v.copy()
    for _ in range(45):m=(A@q)/AD[:,None];q[wear]=q[wear]*.4+m[wear]*.6
    p=q[F];n=np.cross(p[:,1]-p[:,0],p[:,2]-p[:,0]);vn=np.zeros_like(q)
    for k in range(3):np.add.at(vn,F[:,k],n)
    vn/=np.linalg.norm(vn,axis=1)[:,None]+1e-9
    hang=np.where(legs,.20,.30);q[wear]+=(vn*hang[:,None])[wear];v[wear]=q[wear];return v
nz=lambda a:np.array(a,float)/np.linalg.norm(a)
def turn(ax,deg):
    a=nz(ax);t=np.radians(deg);k=np.array([[0,-a[2],a[1]],[a[2],0,-a[0]],[-a[1],a[0],0]]);return np.eye(3)+np.sin(t)*k+(1-np.cos(t))*k@k
def between(a,b):
    a,b=nz(a),nz(b);x=np.cross(a,b);s=np.linalg.norm(x);c=a@b
    return np.eye(3) if s<1e-6 else turn(x,np.degrees(np.arctan2(s,c)))
class Pose:
    def __init__(s,vb):s.v,s.B=vb;s.r={};s.m={}
    def M(s,n):   # world matrix; rotations are set from the root outward
        if n in s.m:return s.m[n]
        p,h,_=s.B[n];r=s.r.get(n,np.eye(3));o=np.eye(4);o[:3,:3]=r;o[:3,3]=h-r@h
        s.m[n]=(s.M(p) if p else np.eye(4))@o;return s.m[n]
    def head(s,n):p,h,_=s.B[n];M=s.M(p) if p else np.eye(4);return M[:3,:3]@h+M[:3,3]
    def rot(s,n,ax,deg):s.r[n]=turn(ax,deg)@s.r.get(n,np.eye(3));s.m={}
    def aim(s,n,to,d):   # turn bone n so that the line from its head to the rest place of joint `to` points along d
        s.m={};p=s.B[n][0];R=s.M(p)[:3,:3];d0=s.B[to][1]-s.B[n][1];s.r[n]=between(d0,R.T@nz(d));s.m={}
    def ik(s,a,b,c,target,hint):
        s.m={};A=s.head(a);l1=np.linalg.norm(s.B[b][1]-s.B[a][1]);l2=np.linalg.norm(s.B[c][1]-s.B[b][1])
        t=np.array(target,float)-A;d=min(np.linalg.norm(t),(l1+l2)*.995);t=nz(t);x=(l1*l1-l2*l2+d*d)/(2*d);h=np.sqrt(max(0,l1*l1-x*x));u=np.array(hint,float);u-=t*(u@t);E=A+t*x+nz(u)*h
        s.aim(a,b,E-A);s.aim(b,c,A+t*d-E)
    def curl(s,side,deg,thumb=20):
        x=nz(s.B[f'finger3-1.{side}'][1]-s.B[f'wrist.{side}'][1]);z=s.B[f'finger2-1.{side}'][1]-s.B[f'finger5-1.{side}'][1];z=nz(z-x*(z@x));y=np.cross(z,x);y=-y if y[1]<0 else y;aw=np.cross(x,-y)
        for f in range(2,6):
            for j in(1,2,3):s.r[f'finger{f}-{j}.{side}']=turn(aw,deg*(.8+.07*f))
    def out(s):
        s.m={};o=np.zeros_like(s.v);T=np.zeros(len(s.v));H=np.c_[s.v,np.ones(len(s.v))]
        for n,ws in WT.items():
            if n not in s.B or not ws:continue
            i=np.array([w[0] for w in ws]);k=np.array([w[1] for w in ws]);np.add.at(o,i,(H[i]@s.M(n)[:3].T)*k[:,None]);np.add.at(T,i,k)
        return np.where(T[:,None]>0,o/np.maximum(T,1e-9)[:,None],s.v)
# points, chosen once on the young body: level lines round it and some between
YOUNG=body({'young':1});v=YOUNG[0];p=v[F];area=np.linalg.norm(np.cross(p[:,1]-p[:,0],p[:,2]-p[:,0]),axis=1)/2;c=p.mean(1)
fine=np.where((np.abs(c[:,0])>4.2)|(c[:,1]>5.9),2.2,1.);pr=area*fine/(area*fine).sum();L=int(N*.72);f1=rng.choice(len(F),L*14,p=pr)
def bw(n):r=np.sqrt(rng.random(n));q=rng.random(n);return np.c_[1-r,r*(1-q),r*q]
w=bw(len(f1));P=(v[F[f1]]*w[:,:,None]).sum(1);step=np.where(fine[f1]>1,.115,.23)
key=np.where(np.abs(P[:,0])>2.2,np.abs(P[:,0]),P[:,1])  # rings go round the arms too
near=np.abs((key/step)%1-.5)<.035;f1,w=f1[near][:L],w[near][:L];f2=rng.choice(len(F),N-len(f1),p=pr);o=rng.permutation(N)
FI=np.r_[f1,f2][o];WI=np.r_[w,bw(len(f2))][o]
def points(q):
    t=q[F];n=np.cross(t[:,1]-t[:,0],t[:,2]-t[:,0]);n/=np.linalg.norm(n,axis=1)[:,None]+1e-9
    return (q[F[FI]]*WI[:,:,None]).sum(1)*.1,n[FI]
S={'L':1,'R':-1}
CH={'child':.72,'young':.28};X,Y,Z=np.eye(3)
def legs_sit(P,spread=.7,fwd=1,down=-1):
    for s,k in S.items():
        P.aim(f'upperleg01.{s}',f'lowerleg01.{s}',[k*.22*spread,-.06,1]);P.aim(f'lowerleg01.{s}',f'foot.{s}',[k*.02,-1,-.08 if s=='L' else .16]);P.aim(f'foot.{s}',f'toe1-1.{s}',[k*.15,-.35,1])
def relax(P,s,out=.16,fwd=.05,curl=16):
    k=S[s];P.rot(f'clavicle.{s}',Z,-k*6);P.aim(f'upperarm01.{s}',f'lowerarm01.{s}',[k*out,-1,fwd-.05]);P.aim(f'lowerarm01.{s}',f'wrist.{s}',[k*out*.35,-1,.22+fwd]);P.curl(s,curl)
def stand(b):
    P=Pose(b)
    for s in S:relax(P,s)
    return P
def stuck():
    P=Pose(body(CH));P.rot('spine04',X,10);P.rot('spine03',X,12);P.rot('spine02',X,10);P.rot('neck01',X,14);P.rot('head',X,12);P.rot('head',Z,9);legs_sit(P)
    hd=P.head('head')
    # the left hand holds up the head, the right lies on the page
    P.ik('upperarm01.L','lowerarm01.L','wrist.L',hd+[.95,-.35,.75],[.8,-1,.3]);P.aim('wrist.L','finger3-1.L',[-.35,1,-.1]);P.curl('L',38)
    sh=P.head('upperarm01.R');P.ik('upperarm01.R','lowerarm01.R','wrist.R',sh+[.5,-2.35,2.5],[-1,-.5,-.2]);P.aim('wrist.R','finger3-1.R',[.5,-.15,1]);P.curl('R',22);return P
def upright():
    P=Pose(body(CH));P.rot('spine04',X,3);P.rot('neck01',X,3);P.rot('head',Y,24);P.rot('head',X,-4);legs_sit(P)
    sh=P.head('upperarm01.L');P.ik('upperarm01.L','lowerarm01.L','wrist.L',sh+[-.5,-2.35,2.5],[1,-.5,-.2]);P.aim('wrist.L','finger3-1.L',[-.4,-.1,1]);P.curl('L',14)
    sh=P.head('upperarm01.R');P.ik('upperarm01.R','lowerarm01.R','wrist.R',sh+[-.6,.9,2.2],[-1,-.8,0]);P.aim('wrist.R','finger3-1.R',[-.1,1,.35]);P.curl('R',8);return P
def bat():
    P=Pose(body(CH));P.rot('root',Y,62);P.rot('spine05',X,8);P.rot('spine03',Y,18);P.rot('spine01',Y,8);P.rot('head',Y,-52);P.rot('neck01',X,4)
    P.m={}
    for s,k in S.items():
        a=P.head(f'upperleg01.{s}');P.ik(f'upperleg01.{s}',f'lowerleg01.{s}',f'foot.{s}',a+np.array([-.9*0+ (1.15 if s=='L' else -1.25)*.25,-6.6 if 0 else -5.3,(-1.35 if s=='L' else 1.35)]),[.9,0,.2 if s=='R' else .2])
    hd=P.head('head');H=hd+np.array([.75,-.95,1.75])
    P.ik('upperarm01.L','lowerarm01.L','wrist.L',H+[0,-.12,0],[.6,-1,-.2]);P.ik('upperarm01.R','lowerarm01.R','wrist.R',H+[0,.32,0],[.2,-.3,1])
    for s in S:P.aim(f'wrist.{s}',f'finger3-1.{s}',[.3,.35,.5]);P.curl(s,62)
    P.hands=H;return P
def hit():   # the moment of contact: hips open, arms long, the bat level
    P=Pose(body(CH));P.rot('root',Y,104);P.rot('spine05',X,6);P.rot('spine03',Y,16);P.rot('spine01',Y,10);P.rot('head',Y,-10);P.rot('head',X,14);P.m={}
    for s,k in S.items():
        a=P.head(f'upperleg01.{s}');P.ik(f'upperleg01.{s}',f'lowerleg01.{s}',f'foot.{s}',a+np.array([.25*k,-5.3,(-1.7 if s=='L' else 1.35)]),[.9,0,.1])
    hd=P.head('head');H=hd+np.array([1.75,-2.0,-1.35]);d=nz([.93,-.05,-.36])
    P.ik('upperarm01.L','lowerarm01.L','wrist.L',H-d*.12,[.2,-1,-.6]);P.ik('upperarm01.R','lowerarm01.R','wrist.R',H+d*.32,[-.2,-1,.6])
    for s in S:P.aim(f'wrist.{s}',f'finger3-1.{s}',[.5,-.1,-.8]);P.curl(s,62)
    P.hands=H;return P
def guide():
    P=Pose(body({'young':1},(.75,.25)));P.rot('spine04',X,9);P.rot('spine03',Z,5);P.rot('spine02',X,6);P.rot('head',Y,-26);P.rot('head',X,10);legs_sit(P,.5)
    sh=P.head('upperarm01.R');P.ik('upperarm01.R','lowerarm01.R','wrist.R',sh+[-1.3,-2.3,3.3],[-.6,-1,-.2]);P.aim('wrist.R','finger3-1.R',[-.5,-.35,1]);P.curl('R',30)
    for j in(1,2,3):P.r[f'finger2-{j}.R']=np.eye(3)
    sh=P.head('upperarm01.L');P.ik('upperarm01.L','lowerarm01.L','wrist.L',sh+[-.3,-2.9,2.6],[1,-.6,-.2]);P.aim('wrist.L','finger3-1.L',[-.5,-.1,1]);P.curl('L',18);return P
def climb():   # walks toward +x, up a step; one hand ahead and up, one behind and down
    P=Pose(YOUNG);P.rot('root',Y,90);P.rot('spine04',Y,-14);P.rot('spine02',Y,-26);P.rot('head',Y,-38);P.rot('head',X,3)
    a=P.head('upperleg01.R');P.ik('upperleg01.R','lowerleg01.R','foot.R',a+[-1.5,-7.6,0],[1,0,0])
    a=P.head('upperleg01.L');P.ik('upperleg01.L','lowerleg01.L','foot.L',a+[1.9,-5.7,0],[1,.3,0])
    P.aim('foot.L','toe1-1.L',[1,-.22,0]);P.aim('foot.R','toe1-1.R',[1,-.45,0])
    for s,d,h in(('L',[4.15,1.35,1.0],[0,-1,.2]),('R',[-4.15,-2.1,1.0],[0,-1,.4])):
        a=P.head(f'upperarm01.{s}');P.ik(f'upperarm01.{s}',f'lowerarm01.{s}',f'wrist.{s}',a+d,h);P.aim(f'wrist.{s}',f'finger3-1.{s}',d);P.curl(s,14)
    return P
def elder():
    P=Pose(body({'old':1},(.8,.2)));P.rot('spine04',X,8);P.rot('spine02',X,9);P.rot('neck01',X,5);P.rot('head',X,-6);legs_sit(P,.6)
    for s,k in S.items():
        a=P.head(f'upperarm01.{s}');P.ik(f'upperarm01.{s}',f'lowerarm01.{s}',f'wrist.{s}',a+([k*1.0,-.9,2.7] if s=='R' else [k*.35,-2.5,2.4]),[k*1,-1,0]);P.aim(f'wrist.{s}',f'finger3-1.{s}',[k*.3,.9 if s=='R' else .1,.8]);P.curl(s,14)
    return P
def listen():
    P=Pose(body({'child':1}));P.rot('spine04',X,8);P.rot('head',X,-16);
    for s,k in S.items():   # cross legged on the floor
        P.aim(f'upperleg01.{s}',f'lowerleg01.{s}',[k*.8,-.12,.72]);P.aim(f'lowerleg01.{s}',f'foot.{s}',[-k*1,-.16,.12 if s=='L' else .42]);
        a=P.head(f'upperarm01.{s}');P.ik(f'upperarm01.{s}',f'lowerarm01.{s}',f'wrist.{s}',a+[-k*.2,-2.6,1.7],[k*1,-.5,-.2]);P.aim(f'wrist.{s}',f'finger3-1.{s}',[-k*.6,-.3,.8]);P.curl(s,16)
    return P
ALL=dict(adult=lambda:stand(YOUNG),stuck=stuck,bat=bat,upright=upright,guide=guide,climb=climb,elder=elder,listen=listen,hit=hit)
rec=[];info={}
for n,f in ALL.items():
    P=f();q=P.out();a,nn=points(q);mid=q[F.reshape(-1)]*.1
    info[n]=dict(lo=mid.min(0).round(3).tolist(),hi=mid.max(0).round(3).tolist(),head=(P.head('head')*.1).round(3).tolist(),heart=(P.head('spine02')*.1).round(3).tolist(),wl=(P.head('finger3-1.L')*.1).round(3).tolist(),wr=(P.head('finger3-1.R')*.1).round(3).tolist())
    if n in('bat','hit'):info[n]['hands']=(P.hands*.1).round(3).tolist()
    rec+=[a.astype('<f4'),nn.astype('<f4')]
np.concatenate([r.reshape(-1) for r in rec]).tofile(sys.argv[2]);json.dump(info,open('figures.json','w'));print(json.dumps(info,indent=0))
if len(sys.argv)>3:
    k=len(ALL);W=420;im=np.zeros((W*2,W*k))
    for j in range(k):
        a,nn=rec[2*j],rec[2*j+1]
        for r,yaw in enumerate((0.35,1.4)):
            c,s=np.cos(yaw),np.sin(yaw);x=a[:,0]*c+a[:,2]*s;z=-a[:,0]*s+a[:,2]*c;nzz=-nn[:,0]*s+nn[:,2]*c;on=nzz>-.05
            ix=(W*(j+.5)+x[on]*200).astype(int).clip(0,W*k-1);iy=(W*(r+.5)-a[on,1]*200).astype(int).clip(0,2*W-1);np.add.at(im,(iy,ix),60+160*(1-np.abs(nzz[on]))**2)
    Image.fromarray(im.clip(0,255).astype('uint8')).save(sys.argv[3])
