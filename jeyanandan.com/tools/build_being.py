"""Builds assets/being.bin: the human figure on the home page.
Source: MakeHuman base mesh, default rig and macro targets (assets are CC0), fetched beside this script.
A neutral adult (equal parts of the three base targets), posed twice after Leonardo's Vitruvian
drawing: A = arms level, legs together; B = arms raised, legs apart. Palms face the viewer.
Usage: python3 build_being.py <source folder> <out.bin>"""
import json,sys,numpy as np
from scipy.sparse import coo_matrix,diags
from scipy.sparse.linalg import spsolve
src,out=sys.argv[1]+'/',sys.argv[2]
V=[];F=[];g=''
for l in open(src+'base.obj'):
    if l.startswith('v '): V.append([float(x) for x in l.split()[1:4]])
    elif l.startswith('g '): g=l.split()[1]
    elif l.startswith('f ') and g=='body': F.append([int(x.split('/')[0])-1 for x in l.split()[1:]])
V=np.array(V)
for n,w in(('caucasian-male-young',1/3),('african-male-young',1/3),('asian-male-young',1/3),('universal-male-young-averagemuscle-averageweight',.55),('universal-male-young-maxmuscle-averageweight',.45)):
    for l in open(src+n+'.target'):
        if l[0]!='#' and l.strip():
            i,x,y,z=l.split();V[int(i)]+=w*np.array([float(x),float(y),float(z)])
S=json.load(open(src+'default.mhskel'));W=json.load(open(src+'default_weights.mhw'))['weights'];B=S['bones']
J={k:V[v].mean(0) for k,v in S['joints'].items()}
hd=lambda b:J[B[b]['head']];tl=lambda b:J[B[b]['tail']]
def rot(ax,a):
    ax=ax/np.linalg.norm(ax);K=np.array([[0,-ax[2],ax[1]],[ax[2],0,-ax[0]],[-ax[1],ax[0],0]]);return np.eye(3)+np.sin(a)*K+(1-np.cos(a))*K@K
def between(a,b):
    a=a/np.linalg.norm(a);b=b/np.linalg.norm(b);c=np.cross(a,b);n=np.linalg.norm(c)
    return np.eye(3) if n<1e-6 else rot(c,np.arctan2(n,a@b))
def pose(arm,leg):
    L={}  # world rotation added at a bone, about its own head, inherited by its children
    for s,sg in(('L',1),('R',-1)):
        sh=hd('upperarm01.'+s);el=hd('lowerarm01.'+s);wr=hd('wrist.'+s)
        t=lambda deg,fwd=0:np.array([sg*np.cos(np.radians(deg)),np.sin(np.radians(deg)),fwd])
        cl=rot(np.array([0,0,1.]),sg*np.radians(5+arm*.28));Rcl=cl
        Ru=between(el-sh,t(arm));Rl=between(wr-el,t(arm+1,.03))
        # palm: normal of the hand after Rl, turned about the forearm to face +z
        f=lambda k:hd('finger%d-1.%s'%(k,s))
        hv=(f(3)-wr);across=f(5)-f(2);nrm=np.cross(hv,across)*(-1 if s=='L' else 1)
        Rh=between(Rl@hv,t(arm+2,.03))@Rl;n=Rh@nrm;ax=t(arm+2,.03);ax/=np.linalg.norm(ax)
        p=n-ax*(n@ax);z=np.array([0,0,1.]);z=z-ax*(z@ax)
        sgn=np.arctan2(np.cross(p,z)@ax,p@z);print(s,'palm turn',round(np.degrees(sgn)))
        tw=lambda k:rot(ax,sgn*k)
        L['clavicle.'+s]=('abs',cl);L['upperarm01.'+s]=('abs',tw(.12)@Ru);L['upperarm02.'+s]=('abs',tw(.3)@Ru)
        L['lowerarm01.'+s]=('abs',tw(.5)@Rl);L['lowerarm02.'+s]=('abs',tw(.8)@Rl);L['wrist.'+s]=('abs',tw(1)@Rh)
        hp=hd('upperleg01.'+s);kn=hd('lowerleg01.'+s);an=hd('foot.'+s)
        d=lambda deg:np.array([sg*np.sin(np.radians(deg)),-np.cos(np.radians(deg)),0])
        Rg=between(kn-hp,d(leg)+[0,0,.01]);Rk=between(an-kn,d(leg)+[0,0,-.02])
        L['upperleg01.'+s]=('abs',Rg);L['lowerleg01.'+s]=('abs',Rk)
        L['foot.'+s]=('abs',rot(np.array([0,1.,0]),sg*np.radians(14 if leg<8 else 26))@rot(np.array([1.,0,0]),np.radians(16)))
    M={}
    def world(b):
        if b in M: return M[b]
        p=B[b]['parent'];P=world(p) if p else (np.eye(3),np.zeros(3))
        h=hd(b);h2=P[0]@h+P[1];R=L[b][1] if b in L else P[0];M[b]=(R,h2-R@h);return M[b]
    X=np.zeros_like(V);T=np.zeros(len(V))
    for b,ws in W.items():
        if b not in B: continue
        R,t=world(b);i=np.array([a for a,_ in ws],int);w=np.array([c for _,c in ws])
        X[i]+=w[:,None]*(V[i]@R.T+t);T[i]+=w
    X[T>0]/=T[T>0,None];X[T==0]=V[T==0];return X
A=pose(0,2.5);C=pose(24,19)
F=np.array([[f[0],f[1],f[2]] for f in F]+[[f[0],f[2],f[3]] for f in F if len(f)==4 and f[3]!=f[2]])
use=np.unique(F);m=-np.ones(len(V),int);m[use]=np.arange(len(use));F=m[F];A=A[use];C=C[use]
# height 1, feet of pose A at y=0, x centred
lo,hi=A[:,1].min(),A[:,1].max();s=1/(hi-lo);A=(A-[0,lo,0])*s;C=(C-[0,lo,0])*s;z0=A[:,2].mean();A[:,2]-=z0;C[:,2]-=z0
# distance over the skin from the heart: rings of it run out to palms, feet and crown
e=np.vstack([F[:,[0,1]],F[:,[1,2]],F[:,[2,0]]]);n=len(A)
heart=np.array([0,.735,.06]);src_v=[np.argmin(np.linalg.norm(A-heart,axis=1)),np.argmin(np.linalg.norm(A-heart*[1,1,-1],axis=1))]
# (the heat method: Crane, Weischedel, Wardetzky 2013)
P0,P1,P2=A[F[:,0]],A[F[:,1]],A[F[:,2]];Nf=np.cross(P1-P0,P2-P0);ar=np.maximum(np.linalg.norm(Nf,axis=1),1e-12);Nu=Nf/ar[:,None]
I=[];Jj=[];Vv=[]
for i,j,k in((0,1,2),(1,2,0),(2,0,1)):
    u=A[F[:,i]]-A[F[:,k]];v=A[F[:,j]]-A[F[:,k]];ct=np.clip((u*v).sum(1)/ar,-20,20)*.5
    I+=[F[:,i],F[:,j],F[:,i],F[:,j]];Jj+=[F[:,j],F[:,i],F[:,i],F[:,j]];Vv+=[ct,ct,-ct,-ct]
Lc=coo_matrix((np.concatenate(Vv),(np.concatenate(I),np.concatenate(Jj))),shape=(n,n)).tocsc()
Mv=np.zeros(n);[np.add.at(Mv,F[:,i],ar/6) for i in range(3)]
dl=np.zeros(n);dl[src_v]=1;h=np.linalg.norm(A[e[:,0]]-A[e[:,1]],axis=1).mean()
uu=spsolve((diags(Mv+1e-12)-30*h*h*Lc).tocsc(),dl)
gr=(uu[F[:,0],None]*np.cross(Nu,P2-P1)+uu[F[:,1],None]*np.cross(Nu,P0-P2)+uu[F[:,2],None]*np.cross(Nu,P1-P0));gr=-gr/np.maximum(np.linalg.norm(gr,axis=1,keepdims=True),1e-300)
dv=np.zeros(n)
for i,j,k in((0,1,2),(1,2,0),(2,0,1)):
    e1=A[F[:,j]]-A[F[:,i]];e2=A[F[:,k]]-A[F[:,i]];o=A[F[:,k]]-A[F[:,j]]
    c1=np.clip((e2*o).sum(1)/ar,-20,20);c2=np.clip((-e1*o).sum(1)/ar,-20,20)
    np.add.at(dv,F[:,i],.5*(c1*(e1*gr).sum(1)+c2*(e2*gr).sum(1)))
D=spsolve((Lc-1e-9*diags(np.ones(n))).tocsc(),dv);D-=D[src_v].min();D=np.maximum(D,0) if D.mean()>0 else np.maximum(-D,0)
print('lost islands',(D>1.3).sum())
D=np.minimum(D,1.3)
def nrm(P):
    N=np.zeros_like(P);q=np.cross(P[F[:,1]]-P[F[:,0]],P[F[:,2]]-P[F[:,0]])
    for i in range(3): np.add.at(N,F[:,i],q)
    return N/np.maximum(np.linalg.norm(N,axis=1,keepdims=True),1e-9)
print('verts',n,'tris',len(F),'A span',np.ptp(A[:,0]),'B',C[:,0].min(),C[:,0].max(),C[:,1].min(),C[:,1].max(),'D',D.max())
q=lambda P:np.round(P*20000).astype('<i2');nq=lambda N:np.round(N*127).astype('i1')
pad=lambda N:np.hstack([nq(N),np.zeros((n,1),'i1')])
with open(out,'wb') as f:
    f.write(np.array([n,len(F)*3],'<u4').tobytes()+np.hstack([q(A),np.round(D*20000).astype('<i2')[:,None]]).tobytes()+np.hstack([q(C),np.zeros((n,1),'<i2')]).tobytes()+pad(nrm(A)).tobytes()+pad(nrm(C)).tobytes()+F.astype('<u2').tobytes())
