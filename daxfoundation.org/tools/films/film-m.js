// "Three things and one rule": what the DAX Foundation is working on. Three circles of light, and the line that runs under them.
import {Cloud,S,on,mix,rnd,TALL,type,W,H,info,seed,chair} from './engine.js';import {ident,endShot,endType} from './ident.js';
import {frame,ring,orb,bead,floor,page,stars,sheet,head} from './kit.js';
export function make(cap){const A=cap.AT,E=cap.END,T=TALL,PI=Math.PI,TAU=PI*2,ad=info('adult'),fl=(t,a,w=.12)=>Math.exp(-((t-a)**2)/w);
 // 1. a tree of light growing, people round it, and a dome that closes over them all
 seed(51);const s1=new Cloud(),fy=-.62,py=fy-ad.lo[1];
 const grow=(p,dir,len,g)=>{const q=[0,1,2].map(k=>p[k]+dir[k]*len),n=[5000,2000,900,380,150,55][g];s1.line(p,q,n,g<2?1.0:.9,g,[.05,.032,.02,.013,.009,.006][g]);
  if(g==5){s1.glow(q[0],q[1],q[2],.05,22,1.7,5);return}const m=g==0?4:3,a0=rnd()*TAU;for(let i=0;i<m;i++){const a=a0+i*TAU/m+rnd()*.4,b=.42+.3*rnd(),v=[dir[0]+Math.cos(a)*b*1.5,dir[1]*.95+.12,dir[2]+Math.sin(a)*b*1.5],l=Math.hypot(...v);grow(q,v.map(x=>x/l),len*(.66+.12*rnd()),g+1)}};
 grow([0,0,0],[0,1,0],.52,0);const NP1=8,R1=1.25;for(let i=0;i<NP1;i++){const a=mix(1.1,TAU-1.0,i/(NP1-1));/* open towards the camera, so nobody stands in front of the tree */s1.person('adult',{n:8200,s:.8,x:Math.sin(a)*R1,y:fy-.8*ad.lo[1],z:Math.cos(a)*R1,yaw:a+PI,g:6,L:1.1})}
 const RD=1.85,band=8;for(let b=0;b<band;b++){const e0=b/band*PI/2,e1=(b+1)/band*PI/2;for(let m=0;m<18;m++){const a=m*TAU/18;s1.path(u=>{const e=mix(e0,e1,u);return[Math.cos(a)*Math.cos(e)*RD,fy+Math.sin(e)*RD,Math.sin(a)*Math.cos(e)*RD]},130,.75,8+b,.004)}ring(s1,0,fy+Math.sin(e0)*RD,0,Math.cos(e0)*RD,1500,.8,8+b,'y')}
 floor(s1,fy,16,2.6,0,0,.16,6);s1.done();
 const a1=A['m1.1'],g1=(i,t)=>{if(i<6){const k=S(t,a1+.4+i*.75,a1+2.0+i*.75);return{y:fy,s:mix(.5,1,S(t,a1-1,a1+5.6)),l:k*(i==5?1.1+.4*Math.sin(t*2.6):1)}}if(i==6)return{l:.35+.75*S(t,a1-.4,a1+1.2)};if(i>=8&&i<16){const c=a1-.6+(i-8)*.26;return{l:S(t,c,c+.6)*(.75+1.8*fl(t,c+.6))}}return{}};
 // 2. three great circles, what is in each of them, and the line under all three
 seed(52);const s2=new Cloud(),R=1.35,C=T?[[0,1.5],[-1.46,-1.88],[1.46,-1.88]]:[[-3.05,0],[0,0],[3.05,0]],ly=T?-3.45:-1.72,lx=T?2.7:5.2;
 C.forEach(([x,y],k)=>{ring(s2,x,y,0,R,6000,3.4,k,'z',.012);ring(s2,x,y,-.16,R*.985,2200,1.5,k);ring(s2,x,y,.16,R*.985,2200,1.5,k);for(let m=0;m<48;m++){const a=m*TAU/48;s2.line([x+Math.cos(a)*R*.985,y+Math.sin(a)*R*.985,-.16],[x+Math.cos(a)*R*.985,y+Math.sin(a)*R*.985,.16],18,1.3,k,.004)}});
 const pl=(k,name,x,y,o)=>s2.person(name,{x:C[k][0]+x,y:C[k][1]+y,...o}),at=(k,x,y,z)=>[C[k][0]+x,C[k][1]+y,z],oy=-.12;
 // Meta DAX: a guide and a learner at a table with a page
 pl(0,'upright',-.56,oy,{yaw:.3,g:3,n:23000,L:1.25});pl(0,'guide',.58,oy-.053,{yaw:-.4,g:3,n:23000,L:1.25});{const X=C[0][0],Y=C[0][1]+oy;for(const z of[.24,.95])s2.line([X-.86,Y-.04,z],[X+.86,Y-.04,z],1500,.6,4,.004);for(const s of[-1,1]){s2.line([X+s*.86,Y-.04,.24],[X+s*.86,Y-.04,.95],700,.6,4,.004);for(const z of[.24,.95])s2.line([X+s*.83,Y-.04,z],[X+s*.83,Y-.52,z],350,.4,4,.004)}sheet(s2,X,Y-.03,.6,.16,.2,4,1.3,600);chair(s2,X-.56,Y-.075,Y-.52,0,.3,4);chair(s2,X+.58,Y-.13,Y-.52,0,-.4,4)}
 page(s2,0,0,0,.17,.23,5,1.5,7);
 // Nova DAX: one person, and the thread of beads that winds out from the heart
 pl(1,'adult',0,-.12,{g:6,n:21000,L:1.35});const NB=40,sp=u=>{const a=u*TAU*2.4+.6,r=.13+1.0*u;return[Math.sin(a)*r,.02+.1*Math.sin(u*9),Math.cos(a)*r]};
 for(let i=0;i<NB;i++){const u=i/(NB-1),p=sp(u),g=7+Math.floor(i/5);bead(s2,p[0],p[1],p[2],.028,330,1.6,g);ring(s2,p[0],p[1],p[2],.062,150,.9,g);s2.path(v=>sp(Math.min(1,u+v/(NB-1))),130,.9,g)}
 // Skippy DAX: one person, and a light of their own that works for them
 pl(2,'adult',-.34,-.12,{g:15,n:21000,yaw:.55,L:1.35});orb(s2,0,0,0,.13,3600,1.3,16);s2.glow(0,0,0,.1,1300,1.0,16);ring(s2,0,0,0,.22,900,1.2,17,'y');ring(s2,0,0,0,.29,900,.9,18,'x');page(s2,0,0,0,.075,.1,22,1.6,5);
 s2.path(u=>[(u*2-1)*lx,ly,0],9000,3.8,19,.012);s2.path(u=>[(u*2-1)*lx,ly,0],2500,.5,19,.07);bead(s2,0,ly,0,.05,1500,2.2,20);stars(s2,5000,15,21,.4);
 C.forEach(([x,y])=>floor(s2,0,23,.9,0,0,.1,1));s2.done();
 const e3=A.m3,e4=A.m4,e5=A.m5,e6=A.m6,t10=A.m10-1.6,tE=E.m10+.6;
 const g2=(i,t)=>{const L10=t>70,in3=S(t,e3-.7,e3+.8),in4=S(t,e4-.7,e4+.8),in5=S(t,e5-.7,e5+.8),back=S(t,e6-1.2,e6+.6),far=l=>1-(1-l)*back;
  if(i==23)return{l:0};if(i==21)return{};
  if(L10){const p=S(t,A.m10,A.m10+1.2);if(i==0)return{l:.5+.8*p+.8*fl(t,A.m10+1,.4)};if(i==1||i==2)return{l:.42-.2*p};if(i==3||i==4)return{l:.35+.6*p};if(i==5)return{x:C[0][0],y:C[0][1]+.52,z:.5,r:.3*Math.sin(t*.7),s:1.1,l:1.1*p};if(i==6||i==15)return{l:.3};if(i>=7&&i<15)return{x:C[1][0],y:C[1][1]+.1,r:t*.12,l:.2};if(i==16||i==17||i==18)return{x:C[2][0]+.48,y:C[2][1]+.42,z:.2,r:t*.5,l:.35};if(i==22)return{l:0};if(i==19)return{l:.8};if(i==20)return{x:lx*Math.sin(t*.5),l:.9};return{}}
  if(i<3){const c=A['m2.0']+.45+i*.5;return{l:.3+S(t,c-.5,c+.3)*(.45+1.6*fl(t,c+.3,.1)+.35*[on(t,e3-.5,e4-.4),on(t,e4-.5,e5-.4),on(t,e5-.5,e6-.8)][i])}}
  if(i==3||i==4)return{l:in3*far(.5)};if(i==5)return{x:C[0][0],y:C[0][1]+mix(.0,.5,S(t,e3+.5,e3+2.2)),z:.5,r:.35*Math.sin(t*.9),s:.4+.7*S(t,e3+.5,e3+2.2),l:S(t,e3+.4,e3+1.6)*1.2*far(.6)};
  if(i==6)return{l:in4*far(.5)};if(i>=7&&i<15){const c=A['m4.0']+.6+(i-7)*.5;return{x:C[1][0],y:C[1][1]+.1,r:(t-e4)*.16,l:S(t,c-.3,c+.4)*(1+1.4*fl(t,c+.3))*far(.5)}}
  if(i==15)return{l:in5*far(.5)};const ox=C[2][0]+.48+.05*Math.sin(t*.9),oyy=C[2][1]+.42+.05*Math.sin(t*1.4);if(i>=16&&i<19){const c=A['m5.0']+.9;return{x:ox,y:oyy,z:.2,r:t*(i==17?.5:-.8),s:.4+.6*S(t,c-.5,c+.6),l:S(t,c-.5,c+.6)*(1.1+.15*Math.sin(t*3)+fl(t,c+.5))*far(.6)}}
  if(i==22){const k=(t-A['m5.0']-2.5)/1.7,n=Math.floor(k),f=k-n;return n<0||n>3?{l:0}:{x:mix(ox,C[2][0]-.12,S(f,0,.8)),y:mix(oyy,C[2][1]+.02,S(f,0,.8))+.16*Math.sin(Math.min(1,f/.8)*PI),z:mix(.25,.42,f),s:.5+.7*S(f,0,.35),l:1.3*S(f,0,.15)*(1-S(f,.82,1))}}
  if(i==19){const c=A['m2.0']+2.0;return{l:S(t,c-.4,c+.5)*(.85+1.2*fl(t,c+.4,.2))*(1-(T?1:.8)*on(t,e3-.6,e6-.2,1,1))+1.3*S(t,A['m6.0']+.8,A['m6.0']+1.8)}}if(i==20)return{x:lx*mix(-1,1,S(t,A['m2.0']+1.5,A['m2.0']+4))*(t<30?1:-Math.cos((t-A['m6.0'])*1.3)),l:S(t,A['m2.0']+1.5,A['m2.0']+2)*(t>30&&t<44?0:1)*1.2};return{}};
 const ovd=T?11:7.0,ove=T?[0,-.3,0]:[0,-.12,0],ovy=T?.465:.5,ND=T?4.75:3.5;
 const near=(k,yaw,dd=0)=>({d:ND+dd,yaw,pitch:.13,eye:[C[k][0],C[k][1]+(T?0:-.03),0],y:T?.495:.52}),blend=(a,b,k)=>({d:mix(a.d,b.d,k)+Math.sin(k*PI)*1.3*(k<1&&k>0?1:0),yaw:mix(a.yaw,b.yaw,k),pitch:mix(a.pitch,b.pitch,k),eye:a.eye.map((v,j)=>mix(v,b.eye[j],k)),y:mix(a.y,b.y,k)});
 const c2=t=>{const u=(t,a,b)=>S(t,a,b),o={d:ovd+mix(3,0,S(t,A.m2-1.6,A.m2+3)),yaw:mix(-.6,-.1,S(t,A.m2-1.6,A.m2+3.6)),pitch:.1,eye:ove,y:ovy};
  let q=blend(o,near(0,mix(.35,-.2,u(t,e3,e4)),.0),S(t,e3-1.1,e3+.9));if(t>e4-1.2)q=blend(near(0,mix(.35,-.2,u(t,e3,e4))),near(1,mix(-.3,.3,u(t,e4,e5)),mix(.3,0,u(t,e4,e5))),S(t,e4-1.2,e4+.8));if(t>e5-1.2)q=blend(near(1,mix(-.3,.3,u(t,e4,e5))),near(2,mix(-.35,.25,u(t,e5,e6))),S(t,e5-1.2,e5+.8));
  if(t>e6-1.3)q=blend(near(2,mix(-.35,.25,u(t,e5,e6))),{d:ovd-.2+(T?0:-.1),yaw:mix(.35,-.15,u(t,e6-1,e6+4)),pitch:mix(.1,-.1,u(t,e6,e6+3.5)),eye:[0,ove[1]-(T?.1:.1),0],y:ovy},S(t,e6-1.3,e6+1.1));return q};
 const c10=t=>({d:ovd+mix(-1.2,.1,S(t,t10,A.m10+1.6)),yaw:mix(.3,0,S(t,t10,A.m10+1.6)),pitch:0,eye:ove,y:T?.47:.525});
 // 3. the rule: it is written, somebody owns it, and it is signed
 seed(53);const s3=new Cloud(),px=T?-.52:-.62,pY=.12,pw=.42,ph=.55,LN=5,lyy=j=>pY+ph*.72-j*ph*.27,le=[.72,.55,.78,.4,.66];page(s3,px,pY,0,pw,ph,0,2.6,0);for(let j=0;j<LN;j++)for(let k=0;k<3;k++){const w=pw*(.8+le[j]),x0=px-pw*.8;s3.line([x0+w*k/3,lyy(j),0],[x0+w*(k+1)/3,lyy(j),0],520,2.2,1+j*3+k,.006)}
 bead(s3,0,0,0,.035,1600,2,16);const qx=T?.66:1.12,hr=[qx-.03,py+ad.heart[1],.06];s3.person('adult',{x:qx,y:py,yaw:-.55,g:17,L:1.1});s3.path(u=>[mix(px+pw,hr[0],u),mix(pY,hr[1],u)-.08*Math.sin(u*PI),hr[2]*u],2600,1.7,18,.008);s3.glow(hr[0],hr[1],hr[2]+.05,.07,2200,1.5,18);
 for(const[r,l]of[[.80,1.6],[.86,.7]])ring(s3,0,0,0,r,3600,l,19);s3.path(u=>[px+mix(-.28,.26,u)+.03*Math.sin(u*31),pY-ph*.76+.055*Math.sin(u*23)*(1-u*.6),.01],1900,1.9,21,.005);
 floor(s3,fy-.12,22,3.2);const CX=T?.62:1.3,CY=T?.34:.12;for(let k=1;k<9;k++){const x=px-k*CX,z=-k*1.5,y=pY+k*CY;page(s3,x,y,z,pw*.9,ph*.9,23,1.6,5);ring(s3,x,y,z,.8,1500,2,23);s3.line([x,y,z],[px-(k-1)*CX,pY+(k-1)*CY,z+1.5],500,1.5,23,.004)}s3.done();
 const w0=A['m6.1']+.1,wd=2.2,o0=A['m6.2'],n0=A['m6.3']+.25,g3=(i,t)=>{if(i>=1&&i<=15){const c=w0+(i-1)/15*wd;return{l:S(t,c,c+.2)*(1+1.2*fl(t,c+.2,.03))}}
  if(i==16){const v=Math.max(0,Math.min(.999,(t-w0)/wd)),j=Math.floor(v*LN),f=v*LN-j,s=S(t,n0-.2,n0+.9);return s>0?{x:px+mix(-.28,.26,s),y:pY-ph*.76,z:.04,l:1.4*(1-S(t,n0+.9,n0+1.4))}:{x:px-pw*.8+pw*(.8+le[j])*f,y:lyy(j),z:.04,l:1.5*S(t,w0-.6,w0)*(1-S(t,w0+wd,w0+wd+.4))}}
  if(i==17)return{l:.22+.95*S(t,o0-.1,o0+.7)};if(i==18)return{l:S(t,o0,o0+.5)*(1+1.4*fl(t,o0+.5))};if(i==19){const k=S(t,n0+.2,n0+.75);return{x:px,y:pY,s:2.6-1.6*k,l:k*(1+2.6*fl(t,n0+.8,.06))}}if(i==21)return{l:S(t,n0-.1,n0+.5)*(1+fl(t,n0+.6))};if(i==23)return{l:.12+2.2*S(t,n0+.4,n0+1.2)};return{}};
 // 4. inside the line: a tunnel of beads, and a bright point where it ends
 seed(54);const s4=new Cloud(),TN=34,TZ=.75,tx=i=>.35*Math.sin(i*.16),ty=i=>.22*Math.sin(i*.13+.6);for(let i=0;i<TN;i++){const z=1-i*TZ;for(let k=0;k<20;k++){const a=k*TAU/20+i*.09,g=i%6;s4.glow(tx(i)+Math.cos(a)*1.0,ty(i)+Math.sin(a)*1.0,z,.035,120,1.7,g);if(k%2==0)s4.path(u=>{const j=i+u,b=k*TAU/20+j*.09;return[tx(j)+Math.cos(b),ty(j)+Math.sin(b),1-j*TZ]},110,.8,6,.004)}ring(s4,tx(i),ty(i),z,1.0,900,.5,i%6)}
 s4.glow(tx(TN),ty(TN),1-TN*TZ,.7,9000,2.6,7);s4.glow(tx(TN),ty(TN),1-TN*TZ,1.9,5000,.7,7);s4.done();
 // 5. the great graph: every person, every record and every companion a circle, and the lines between
 seed(55);const s5=new Cloud(),N=[],far2=(p,q)=>Math.hypot(p[0]-q[0],p[1]-q[1],p[2]-q[2]),GX=T?2.6:4.2,GY=T?3.3:2.3,GZ=4.2;for(let tr=0;tr<9000&&N.length<58;tr++){const p=[(rnd()*2-1)*GX,(rnd()*2-1)*GY,(rnd()*2-1)*GZ];if((p[0]/GX)**2+(p[1]/GY)**2+(p[2]/GZ)**2>1||Math.hypot(p[0],p[1])<.62||N.some(q=>far2(p,q)<1.0))continue;N.push(p)}
 N.forEach((p,i)=>{const r=.36,k=i%3,g=k;ring(s5,p[0],p[1],p[2],r,800,2,g,'z',.006);if(k==0)s5.person('adult',{n:2100,s:.33,x:p[0],y:p[1],z:p[2],yaw:rnd()-.5,g,L:1.4});else if(k==1){frame(s5,p[0],p[1],p[2],.13,.18,190,1.7,g);for(let j=0;j<5;j++)s5.line([p[0]-.095,p[1]+.13-j*.063,p[2]],[p[0]+.02+.07*rnd(),p[1]+.13-j*.063,p[2]],80,1.6,g,.003)}else{orb(s5,p[0],p[1],p[2],.09,600,1.7,g);s5.glow(p[0],p[1],p[2],.05,150,1.6,g);ring(s5,p[0],p[1],p[2],.17,240,1.7,g,'y');ring(s5,p[0],p[1],p[2],.21,240,1.3,g,'x')}});
 const ed=new Set();N.forEach((p,i)=>N.map((q,j)=>[far2(p,q),j]).sort((a,b)=>a[0]-b[0]).slice(1,5).forEach(([,j])=>ed.add(i<j?i*100+j:j*100+i)));for(const e of ed){const a=N[Math.floor(e/100)],b=N[e%100],l=far2(a,b),ph=rnd(),n=Math.round(310*l);for(let i=0;i<n;i++){const u=.36/l+rnd()*(1-.72/l),g=4+Math.floor(((u*l*.5+ph)%1)*10);s5.add(mix(a[0],b[0],u)+(rnd()-.5)*.008,mix(a[1],b[1],u)+(rnd()-.5)*.008,mix(a[2],b[2],u)+(rnd()-.5)*.008,.9+4*Math.pow(rnd(),14),g)}}
 stars(s5,5000,16,20,.4);s5.done();const r8=A['m8.1'],g5=(i,t)=>{if(i<3){const c=A['m8.0']+[.55,1.5,2.5][i];return{l:.35+.75*S(t,c-.2,c+.5)+.9*fl(t,c+.4,.15)-.45*S(t,r8+.2,r8+1.4)}}if(i>=4&&i<14){const f=((t*.75-(i-4)/10)%1+1)%1,p=Math.exp(-((f-.5)**2)/.012);return{l:.22+.35*p+S(t,r8,r8+1.2)*(.75+2.2*p)}}return{}};
 // 6. people on a rising stair, each a little higher than the one before
 const s6=new Cloud(),cw=info('climb'),dx=cw.wl[0]-cw.wr[0],dy=cw.wl[1]-cw.wr[1],R6=2.7,N6=16,da=2*Math.asin(dx/2/R6),sa=i=>i*da-1.9;for(let i=0;i<N6;i++){const a=sa(i),y=(i-3)*dy;s6.person('climb',{n:10800,x:Math.cos(a)*R6,y,z:Math.sin(a)*R6,yaw:Math.atan2(-Math.cos(a),-Math.sin(a)),L:1.6,g:i});for(const k of[-.02,.18])s6.path(u=>{const q=a+(u-.5)*da*.95,r=R6-.25+k*2.6;return[Math.cos(q)*r,y-.80,Math.sin(q)*r]},380,.7,20,.006);for(const s of[-.5,.5])s6.line([Math.cos(a+s*da*.95)*(R6-.3),y-.8,Math.sin(a+s*da*.95)*(R6-.3)],[Math.cos(a+s*da*.95)*(R6+.22),y-.8,Math.sin(a+s*da*.95)*(R6+.22)],140,.7,20,.005)}bead(s6,0,0,0,.07,1800,2,22);stars(s6,4000,17,21,.4);s6.done();
 const t9=A.m9-1.4,st6=t=>mix(3.4,N6-1,Math.max(0,Math.min(1,(t-A['m9.0'])/8.2))),g6=(i,t)=>{const h=st6(t);if(i<N6)return{l:.32+1.1*S(h,i-.8,i+.1)+.9*Math.exp(-((h-i-.1)**2)/.5)};if(i==22){const a=sa(h)+da*.45,r=R6;return{x:Math.cos(a)*r,y:(h-3)*dy+cw.wl[1]+.1,z:Math.sin(a)*r,l:1.2}}return{}};
 const c6=t=>{const h=st6(t)+(T?-.1:.2),k=S(t,A['m9.2']-.4,E.m9+.6),a=sa(h);return{d:mix(T?3.9:3.3,T?14.4:14.6,k),yaw:a-PI/2-.35-.9*k,pitch:mix(.04,.2,k),eye:[Math.cos(a)*R6*(1-k),mix((h-3)*dy,(N6/2-3)*dy,k),Math.sin(a)*R6*(1-k)],y:T?.46:.5}};
 const t3=A['m6.1']-1.0,t4=A.m7-1.0,t5=A.m8-1.1,s1t=A['m1.1']-1.0;
 const shots=[...ident(),
 {t:6.4,tr:.01,k:'world',gain:1.1,fade:t=>S(t,6.6,8.4),cam:t=>({d:mix(T?6.6:6.4,T?4.8:4.4,S(t,6.4,12.5)),y:T?.46:.49})},
 {t:s1t,tr:1.8,loose:.7,k:s1,gain:1.1,g:g1,cam:t=>({d:mix(T?5.4:4.0,T?6.6:4.9,S(t,s1t,A.m2)),yaw:mix(-.5,.35,(t-s1t)/8),pitch:mix(.1,.2,S(t,s1t,A.m2)),eye:[0,T?.25:.27,0],y:T?.47:.53})},
 {t:A.m2-1.5,tr:2.0,loose:.8,k:s2,gain:1.1,g:g2,cam:c2},
 {t:t3,tr:1.4,loose:.35,k:s3,gain:1.1,fade:t=>1+1.2*fl(t,t3+.7,.3),g:g3,cam:t=>({d:mix(mix(T?4.6:3.3,T?5.1:3.8,S(t,o0-.8,o0+.6)),T?5.5:4.3,S(t,n0+.5,n0+2.5)),yaw:mix(.4,-.22,S(t,t3,n0+2)),pitch:.1,eye:[mix(px,T?-.02:.12,S(t,o0-.9,o0+.6)),.06,0],y:T?.46:.51})},
 {t:t4,tr:1.7,loose:.8,k:s4,gain:1.15,g:(i,t)=>i<6?{l:.35+1.3*Math.max(0,Math.sin(t*4-i*TAU/6))**3}:i==7?{l:.8+2.2*S(t,A.m7+1,t5+1)}:{},cam:t=>{const k=S(t,t4-.6,t5+2.2),z=mix(.5,-19,k),i=(1-z)/TZ;return{d:2.0,yaw:.10*Math.sin(k*5),pitch:.04,roll:.5*k,eye:[tx(i),ty(i),z-1],y:T?.47:.5}}},
 {t:t5,tr:1.7,loose:.35,k:s5,gain:1.2,fade:t=>1+1.6*fl(t,t5+.8,.35),g:g5,cam:t=>{const k=S(t,t5-.8,r8+.4),b=S(t,r8-.2,E.m8+1.2);return{d:mix(mix(3.4,2.6,k),T?9.4:7.6,b),yaw:mix(-.25,.2,k)+.75*b,pitch:.05+.16*b,roll:.1*Math.sin((t-t5)*.4)*(1-b),eye:[0,0,mix(3.2,-1.6,k)*(1-b)],y:T?.475:.5}}},
 {t:t9,tr:1.7,loose:.35,k:s6,gain:1.6,fade:t=>1+1.4*fl(t,t9+.8,.35),g:g6,cam:c6},
 {t:t10,tr:1.8,loose:.35,k:s2,gain:1.1,fade:t=>1+1.4*fl(t,t10+.9,.35),g:g2,cam:c10},
 endShot(tE,2.4)];
 const[hy,hs]=head(T,W,H),half=T?430:320;let tt=0;const big=(s,a,b,z)=>type(s,W/2,hy,z||(T?76:hs),on(tt,a,b,.6,.6)),sub=(s,a,b)=>type(s,W/2,hy+(T?68:62),T?46:40,on(tt,a,b,.5,.6),{w:500,c:'#ddd'});
 // words that stand over a circle, when the camera looks straight at the three
 const lab=(k,name,st,a)=>{const c=c10(tt),q=half*4.2/c.d,x=W/2+(C[k][0]-c.eye[0])*q,y=H*c.y-(C[k][1]+R-c.eye[1])*q;type(name,x,y-(T?66:72),T?46:48,a);for(const[s,b]of st)type(s,x,y-(T?20:22),T?36:36,a*b,{w:500,c:'#ddd',ls:0,max:W})};
 return{shots,dur:cap.dur,t0:20,par:t=>({turn:1,spin:-.3+(t-8)*.08,grow:T?.8:1.5}),
 over:t=>{tt=t;big(T?'Life. People. Minds.':'Life. People. Minds.',A['m1.1']+.5,A.m2-.7);big('Three things. One rule.',A['m2.0']+.7,e3-.7);
  big('Meta DAX',e3+.2,e4-.8);sub('Being built now',A['m3.0']+.6,e4-.8);big('Nova DAX',e4+.3,e5-.8);sub('Still to come',e4+.6,e5-.8);big('Skippy DAX',e5+.4,e6-.7);sub('Still to come',e5+.7,e6-.7);
  big('One simple rule',A['m6.0']+.5,t3+.4);big('Written down',w0+.1,o0-.25);big('Owned',o0,n0-.35);big('Signed',n0,t4+.4);big('The Constraint Protocol',A['m7.0']+.7,t5+.7,T?80:92);
  big('What the lines are made of',r8+1.3,E.m8+.7,T?70:76);big('A little further ahead',A['m9.2']+.5,E.m9+.7);
  const a=S(t,A.m10+.2,A.m10+1.2)*(1-S(t,tE-.3,tE+.5)),x=S(t,A['m10.1']-.2,A['m10.1']+.5);if(a>0){lab(0,'Meta DAX',[['Running today, as an experiment',1-x],['Being built now',x]],a);lab(1,'Nova DAX',[['Still to come',1]],a*.8);lab(2,'Skippy DAX',[['Still to come',1]],a*.8)}
  endType(t,tE+1.2,'Three things and one rule')},
 out:t=>1-S(t,cap.dur-1.1,cap.dur-.1)}}
