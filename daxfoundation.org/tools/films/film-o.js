// "If people learn where you are": an open call to every place of learning, to do research with the Foundation. Adults only.
import {Cloud,S,on,mix,rnd,TALL,type,W,H,info,seed,chair} from './engine.js';import {ident,endShot,endType} from './ident.js';
import {box,frame,ring,orb,bead,floor,page,computer,table,sheet,stars,head} from './kit.js';
// dry land, as points on a ball of radius 1 (the same map the engine's Earth uses)
const RAW=await(await fetch('light.bin')).arrayBuffer(),DRY=new Uint8Array(RAW,16000*16),LANDP=[];
for(let i=0;i<40000;i++)if(DRY[i>>3]>>(i&7)&1){const n=i+.5,y=1-2*n/40000,q=Math.sqrt(1-y*y),l=n*Math.PI*(3-Math.sqrt(5));LANDP.push([q*Math.sin(l),y,q*Math.cos(l)])}
const TAU=6.2832,PI=Math.PI,pulse=(t,a,w=.08)=>Math.exp(-((t-a)**2)/w),gs=()=>(rnd()+rnd()+rnd()-1.5)*.8;
// the Earth: land, a thin lit edge, and a net of faint lines. r turns with the group
const earth=(c,g,ge)=>{for(const p of LANDP)for(let k=0;k<6;k++){const j=()=>(rnd()-.5)*.02;c.add(p[0]+j(),p[1]+j(),p[2]+j(),1.15*(.6+2.5*Math.pow(rnd(),12)),g,1,p[0],p[1],p[2])}
 for(let i=0;i<26000;i++){const u=rnd()*2-1,a=rnd()*TAU,q=Math.sqrt(1-u*u),n=[Math.cos(a)*q,u,Math.sin(a)*q];c.add(n[0]*.995,n[1]*.995,n[2]*.995,.3,ge,1,...n)}return c};
// a light on the ground of the Earth, hidden when it is round the far side
const lamp=(c,p,g,r=.012,n=260,L=5)=>{for(let i=0;i<n;i++){const k=i<n*.55?1:3.2;c.add(p[0]*1.01+gs()*r*k,p[1]*1.01+gs()*r*k,p[2]*1.01+gs()*r*k,L*(k==1?1:.3),g,1,p[0],p[1],p[2])}return c};
const at=(la,lo)=>{la*=PI/180;lo*=PI/180;return[Math.cos(la)*Math.sin(lo),Math.sin(la),Math.cos(la)*Math.cos(lo)]};
const unit=v=>{const h=Math.hypot(...v);return v.map(x=>x/h)};
// a filled bar of light
const bar=(c,x,y,z,w,h,n,L,g)=>{for(let i=0;i<n;i++)c.add(x+(rnd()*2-1)*w,y+(rnd()*2-1)*h,z,L*(.6+2*Math.pow(rnd(),8)),g,1);return c};

// ---------- the seven places. Each stands on y=F, faces +z, with its middle at x=0,z=0
const F=-.62,LN=(c,g)=>(a,b,n=300,L=1)=>c.line(a,b,n,L,g,.004);
const win=(c,g,x,y,z,w,h,lit=.5)=>{frame(c,x,y,z,w,h,55,.9,g);if(lit&&rnd()<lit)bar(c,x,y,z,w*.8,h*.8,70,.5,g)};
const PLACES=[
 (c,g)=>{const l=LN(c,g);for(let k=0;k<3;k++)box(c,[0,F+.04+k*.07,.1],[1.8-k*.12,.07,1.0-k*.12],260,.9,g);const b=F+.215,t=b+.72; // university: steps, columns, pediment
  for(let k=0;k<6;k++){const x=-.7+k*.28;for(const[o,L]of[[-.04,1.1],[-.014,.5],[.014,.5],[.04,1.1]])l([x+o,b,.5],[x+o,t,.5],300,L);box(c,[x,t-.015,.5],[.13,.03,.1],35,1,g);box(c,[x,b+.015,.5],[.13,.03,.1],35,1,g)}
  box(c,[0,t+.05,.1],[1.66,.1,.9],420,1.2,g);for(const z of[-.35,.55]){l([-.83,t+.1,z],[0,t+.46,z],700,1.4);l([.83,t+.1,z],[0,t+.46,z],700,1.4)}l([0,t+.46,-.35],[0,t+.46,.55],300);l([-.68,t+.13,.55],[0,t+.41,.55],400,.7);l([.68,t+.13,.55],[0,t+.41,.55],400,.7);ring(c,0,t+.23,.55,.07,350,1.4,g);
  frame(c,0,b+.25,-.1,.13,.25,350,1.1,g);c.glow(0,b+.25,-.1,.1,700,.8,g)},
 (c,g)=>{const l=LN(c,g);box(c,[0,F+.3,0],[1.8,.6,.6],600,1.1,g);box(c,[0,F+.62,.05],[.42,1.24,.7],600,1.3,g); // college: two wings and a clock tower
  for(const[x,z]of[[-.21,-.3],[.21,-.3],[.21,.4],[-.21,.4]])l([x,F+1.24,z],[0,F+1.62,.05],320,1.2);ring(c,0,F+1.02,.41,.12,700,1.6,g);l([0,F+1.02,.41],[0,F+1.11,.41],80,1.8);l([0,F+1.02,.41],[.06,F+1.02,.41],60,1.8);
  c.path(u=>{const a=u*PI;return[Math.cos(a)*.12,F+.3+Math.sin(a)*.12,.41]},350,1.4,g);for(const s of[-.12,.12])l([s,F,.41],[s,F+.3,.41],220,1.4);c.glow(0,F+.2,.38,.09,700,.8,g);
  for(const s of[-1,1])for(let k=0;k<4;k++)for(const y of[.17,.43])win(c,g,s*(.31+k*.165),F+y,.305,.045,.075)},
 (c,g)=>{const l=LN(c,g);box(c,[-.1,F+.36,0],[1.7,.72,.6],650,1.2,g);l([-.95,F+.36,.3],[.75,F+.36,.3],600,.8);for(let r=0;r<2;r++)for(let k=0;k<9;k++)if(r||k!=4)win(c,g,-.83+k*.183,F+.19+r*.35,.305,.065,.09,.6); // high school: two long floors, a flag
  box(c,[-.1,F+.2,.4],[.4,.4,.22],200,1.3,g);for(const s of[-.09,.09])frame(c,-.1+s,F+.16,.515,.085,.16,140,1.2,g);c.glow(-.1,F+.17,.5,.09,700,.8,g);
  l([.92,F,.45],[.92,F+1.35,.45],600,1.3);for(let k=0;k<7;k++)c.path(u=>[.92-u*.42,F+1.32-k*.04+.025*Math.sin(u*6),.45+.03*Math.sin(u*7)],170,1,g)},
 (c,g)=>{const l=LN(c,g),w=1.8,h=.62,n=4;box(c,[0,F+h/2,0],[w,h,.7],550,1.1,g); // trade school: a workshop under a saw-tooth roof
  for(let k=0;k<n;k++){const a=-w/2+k*w/n,b=a+w/n;for(const z of[-.35,.35]){l([a,F+h,z],[a,F+h+.36,z],260,1.5);l([a,F+h+.36,z],[b,F+h,z],330,1.5)}l([a,F+h+.36,-.35],[a,F+h+.36,.35],260,1.2);for(let j=1;j<4;j++)l([a,F+h+j*.09,-.35],[a,F+h+j*.09,.35],90,.7)}
  frame(c,-.42,F+.24,.355,.3,.24,420,1.4,g);for(let j=1;j<6;j++)l([-.72,F+j*.08,.355],[-.12,F+j*.08,.355],150,.7);const R=.19,q=u=>{const a=u*TAU,r=R*(1+.13*Math.sign(Math.sin(a*10)));return[.42+Math.cos(a)*r,F+.31+Math.sin(a)*r,.36]};c.path(q,1500,1.7,g,.003);ring(c,.42,F+.31,.36,.07,400,1.5,g)},
 (c,g)=>{const l=LN(c,g);box(c,[0,F+.55,0],[1.6,1.1,.7],650,1.2,g);box(c,[0,F+1.14,0],[1.74,.08,.82],350,1.1,g); // library: glass, and the shelves behind it
  for(let r=0;r<4;r++)for(const s of[-1,1]){const y=F+.09+r*.25,x0=s>0?.16:-.72;l([x0,y,.1],[x0+.56,y,.1],220,1);let x=x0+.02;while(x<x0+.54){const h=.11+.08*rnd();l([x,y,.1],[x,y+h,.1],38,1.5);x+=.026+.012*rnd()}}
  for(const x of[-.75,-.13,.13,.75])l([x,F,.355],[x,F+1.1,.355],260,.8);frame(c,0,F+.24,.355,.11,.24,300,1.4,g);c.glow(0,F+.26,.3,.1,700,.8,g)},
 (c,g)=>{const l=LN(c,g),w=.75,h=.62;box(c,[0,F+h/2,0],[w*2,h,.7],480,1.1,g); // community hall: a gable, wide-open doors, a string of lamps
  for(const z of[-.35,.4]){l([-w-.08,F+h-.05,z],[0,F+h+.5,z],600,1.5);l([w+.08,F+h-.05,z],[0,F+h+.5,z],600,1.5)}l([0,F+h+.5,-.35],[0,F+h+.5,.4],300,1.3);for(const s of[-1,1])l([s*(w+.08),F+h-.05,-.35],[s*(w+.08),F+h-.05,.4],260,1);
  ring(c,0,F+h+.17,.4,.1,500,1.5,g);l([-.1,F+h+.17,.4],[.1,F+h+.17,.4],80);l([0,F+h+.07,.4],[0,F+h+.27,.4],80);frame(c,0,F+.24,.36,.22,.24,450,1.5,g);for(const s of[-1,1]){l([s*.22,F+.48,.36],[s*.38,F+.45,.52],110,1.2);l([s*.38,F+.45,.52],[s*.38,F,.52],160,1.2);win(c,g,s*.54,F+.32,.36,.09,.12,1)}c.glow(0,F+.22,.33,.15,1400,.8,g);
  const lampY=u=>F+h-.02-.09*Math.abs(Math.sin(u*PI*3));for(let k=0;k<=18;k++){const u=k/18;bead(c,mix(-w,w,u),lampY(u),.43,.013,90,1.8,g)}c.path(u=>[mix(-w,w,u),lampY(u),.43],350,.7,g)},
 (c,g)=>{box(c,[0,F+.73,0],[.8,1.46,.7],700,1.3,g);box(c,[.62,F+.3,.05],[.44,.6,.6],260,1.1,g);for(let r=0;r<8;r++)for(let k=0;k<5;k++)win(c,g,-.3+k*.15,F+.4+r*.135,.355,.05,.045,.55);for(let r=0;r<2;r++)for(let k=0;k<2;k++)win(c,g,.53+k*.18,F+.2+r*.23,.355,.06,.07,1); // workplace: a tower
  frame(c,0,F+.14,.36,.16,.14,350,1.5,g);c.glow(0,F+.14,.34,.11,900,.9,g);LN(c,g)([0,F+1.46,0],[0,F+1.62,0],160,1.2)}];
const NAMES=['Universities','Colleges','High schools','Trade schools','Libraries','Community programs','Workplaces that train people'];

export function make(cap){const A=cap.AT,E=cap.END,T=TALL,Z=T?1.3:1,ad=info('adult'),py=F-ad.lo[1],w=(k,s)=>A[k]+s; // w: the second a word is spoken, counted from its clip
 // 1. the Earth, and lights coming on across it
 seed(61);const s1=new Cloud();earth(s1,0,1);const NL=16,spots=[];for(let i=0;spots.length<150&&i<9000;i++){const p=LANDP[Math.floor(rnd()*LANDP.length)];if(p[1]<-.7||p[1]>.88||spots.some(q=>Math.hypot(p[0]-q[0],p[1]-q[1],p[2]-q[2])<.13))continue;spots.push(p)}
 spots.forEach((p,i)=>lamp(s1,p,2+i%NL,.012+.007*rnd(),300));stars(s1,7000,16,20,.45);s1.done();
 const l0=A['o1.0'],r1=t=>-1.2+.12*(t-6.4),g1=(i,t)=>i<2?{r:r1(t)}:i<2+NL?{r:r1(t),l:S(t,l0-.6+(i-2)*.27,l0-.1+(i-2)*.27)*(1+1.4*pulse(t,l0+(i-2)*.27,.05)+.15*Math.sin(t*3+i))}:{};
 // 2. a street with seven places on it. The camera backs down the street, so each new one stands in front and the rest stay in sight
 seed(62);const s2=new Cloud(),GZ=T?2.0:1.9,GX=T?.92:1.18,sd=i=>i%2?1:-1;const add=s2.add;s2.add=function(...a){if(rnd()<.7){a[3]*=1.25;add.apply(s2,a)}return s2};PLACES.forEach((f,i)=>f(s2,i));delete s2.add;
 for(let i=0;i<7;i++)s2.person('adult',{n:3000,s:.36,x:-sd(i)*(i==6?.55:.62),y:F-.36*ad.lo[1],z:.78,yaw:sd(i)*.5,g:i}).person('adult',{n:2600,s:.34,x:-sd(i)*(i==6?.3:.36),y:F-.34*ad.lo[1],z:.86,yaw:-sd(i)*1.1,g:i});
 for(const s of[-1,1])for(const o of[.2,.24])s2.line([s*o,F,-3],[s*o,F,19],3600,.5,7,.01);for(let k=0;k<26;k++)s2.line([0,F,-3+k*.85],[0,F,-3+k*.85+.4],110,.8,7,.006);stars(s2,6000,22,8,.5);s2.done();
 const nm=[0,1,2,3,4,5,6].map(i=>A['o2.'+i]),g2=(i,t)=>i<7?{x:sd(i)*GX,z:(i-walk(t))*GZ,r:-sd(i)*(T?.3:.42),d:.5*(1-S(t,nm[i]-.45,nm[i]+.25)),l:S(t,nm[i]-.4,nm[i]+.15)*(1+.9*pulse(t,nm[i]+.25,.05))*(i<6?1-.42*S(t,nm[i]+1,nm[i]+2)*(1-S(t,nm[6]+.9,nm[6]+2)):1)}:i==7?{z:-walk(t)*GZ}:{z:3-walk(t)*.9};
 const walk=t=>{let z=0;for(let i=1;i<7;i++)z+=S(t,nm[i]-.75,nm[i]+.3);return z},side=t=>{let x=sd(0);for(let i=1;i<7;i++)x=mix(x,sd(i),S(t,nm[i]-.6,nm[i]+.35));return x};
 // 3. a door with a blank sign over it
 seed(63);const s3=new Cloud(),dw=.44,dh=1.36,top=F+dh;for(let r=0;r<13;r++){const y=F+r*.158;for(const s of[-1,1]){const x0=y<top?dw+.09:0;if(y>top+.12&&y<top+.5){s3.line([s*.8,y,0],[s*2.6,y,0],420,.34,0,.006)}else s3.line([s*x0,y,0],[s*2.6,y,0],520,.34,0,.006);for(let k=0;k<9;k++){const x=.62+k*.24+(r%2)*.12;if(!(y>top-.1&&x<.86))s3.line([s*x,y,0],[s*x,y+.158,0],36,.34,0,.004)}}}
 for(const o of[0,.07]){for(const s of[-1,1])s3.line([s*(dw+o),F,0],[s*(dw+o),top+o,0],1300,1.4,1,.005);s3.line([-dw-o,top+o,0],[dw+o,top+o,0],900,1.4,1,.005)}
 box(s3,[0,top+.31,.06],[1.4,.3,.05],900,1.5,2);frame(s3,0,top+.31,.09,.66,.115,700,.8,2);bar(s3,0,top+.31,.09,.64,.1,5000,.32,3);
 s3.line([0,F,0],[0,top,0],1200,1.3,4,.005).line([dw*2,F,0],[dw*2,top,0],1200,1.3,4,.005).line([0,F,0],[dw*2,F,0],700,1.3,4,.005).line([0,top,0],[dw*2,top,0],700,1.3,4,.005);for(const[y,h]of[[F+.36,.25],[F+.98,.26]])for(const x of[.24,.64])frame(s3,x,y,0,.14,h,300,1,4);s3.glow(dw*2-.08,F+.66,.03,.035,900,2,4);
 for(let k=0;k<44;k++){const x=mix(-dw,dw,rnd()),y=mix(F,top,Math.pow(rnd(),.8)),a=x*3.4,z=2.6;s3.path(u=>[x+a*u*u*.9+x*u,mix(y,y<F+.5?F:y+(y-F-.7)*.7,u),u*z-.3],430,.5*(1-.3*rnd()),5,.012)}
 for(let k=0;k<30;k++){const x=mix(-dw,dw,k/29);s3.path(u=>[x*(1+u*2.2),F,u*2.4],260,.9*(1-.4*Math.abs(x/dw)),5,.01)}
 s3.person('adult',{n:26000,x:-.02,y:py,z:-.75,yaw:.1,g:6}).person('adult',{n:17000,x:-.42,y:py,z:-1.75,yaw:.7,g:6}).person('adult',{n:17000,x:.46,y:py,z:-1.75,yaw:-.7,g:6});s3.glow(0,F+.8,-2.6,.55,6000,.7,5);s3.done();
 const oa=A['o3.0']+.35,op=t=>S(t,oa,oa+2.4),g3=(i,t)=>{const o=op(t);if(i==4)return{x:-dw,r:-1.95*o,l:1.1};if(i==5)return{l:o*(.9+.1*Math.sin(t*3))};if(i==6)return{l:.02+1.2*S(t,oa+.5,oa+2.6)};if(i==2)return{l:.8+.9*S(t,A['o3.1']+.2,A['o3.1']+.9)};if(i==3)return{l:.35+2.6*S(t,A['o3.1']+.2,A['o3.1']+.9)};if(i==1)return{l:.8+.7*o};return{}};
 // 4. two groups across a table, and a thread of light between them
 seed(64);const s4=new Cloud(),f4=-.52,gX=T?.8:.95,sit=(c,x,z,yaw,g,name='guide',n=20000)=>{c.person(name,{n,x,y:name=='elder'?-.044:-.053,z,yaw,g});chair(c,x,-.13,f4,z,yaw,19,.5)};
 for(const s of[-1,1]){const g=s<0?0:1;sit(s4,s*gX,.42,-s*PI/2,g,s<0?'guide':'elder',16500);sit(s4,s*gX,-.38,-s*PI/2,g,s<0?'elder':'guide',14500);s4.person('adult',{n:10000,x:s*(gX+(T?.05:.42)),y:f4-ad.lo[1],z:-1.0,yaw:-s*1.15,g});if(!T)s4.person('adult',{n:10000,x:s*(gX+.85),y:f4-ad.lo[1],z:-.25,yaw:-s*1.4,g})}
 {const y=-.06,x=T?.42:.52;for(const z of[-.85,.85])s4.line([-x,y,z],[x,y,z],1200,.7,19,.004);for(const s of[-1,1]){s4.line([s*x,y,-.85],[s*x,y,.85],1600,.7,19,.004);for(const z of[-.85,.85])s4.line([s*x*.95,y,z],[s*x*.95,f4,z],500,.5,19,.004)}}
 const thr=(u,k=0)=>[mix(-gX+.12,gX-.12,u),.24+(.36+.05*k)*Math.sin(u*PI)+.03*Math.sin(u*14+k),.42*Math.cos(u*PI)*.55+k*.05*Math.sin(u*PI)];
 for(let i=0;i<23;i++){const u=i/22,p=thr(u),g=2+Math.min(5,Math.floor(Math.min(u,1-u)*12));bead(s4,...p,.024,700,1.7,g)}for(let g=0;g<6;g++)for(const v of[0,1])for(let k=-1;k<2;k++)s4.path(u=>{const q=(g+u)/12;return thr(v?1-q:q,k)},420,.8,2+g,.005);
 bead(s4,0,0,0,.06,3000,1.8,9);ring(s4,0,0,0,.16,1100,1.4,9);ring(s4,0,0,0,.16,900,1,9,'y');floor(s4,f4,10,3);s4.done();
 const mt=A.o4+3.0,g4=(i,t)=>i<2?{l:S(t,A.o4-.9+i*.8,A.o4+.2+i*.8)}:i<8?{l:S(t,mt-1.6+(i-2)*.28,mt-1.2+(i-2)*.28)*(1+.35*Math.sin(t*4-i))}:i==9?{y:.62,l:S(t,mt-.05,mt+.35)*(1+1.8*pulse(t,mt+.3,.08)),s:.3+.7*S(t,mt-.05,mt+.7),r:t*.8}:{};
 // 6. Meta DAX: a lesson between two people; and beside them the only learners so far, inside a computer
 seed(66);const s6=new Cloud(),cx=T?2.9:2.75;sit(s6,-.86,0,PI/2,0,'guide',30000);sit(s6,.86,0,-PI/2,1,'elder',30000);{const y=-.06,x=.44;for(const z of[-.42,.42])s6.line([-x,y,z],[x,y,z],1100,.8,19,.004);for(const s of[-1,1]){s6.line([s*x,y,-.42],[s*x,y,.42],900,.8,19,.004);for(const z of[-.42,.42])s6.line([s*x*.95,y,z],[s*x*.95,f4,z],450,.5,19,.004)}}
 page(s6,0,0,0,.17,.235,2,1.6,8);s6.glow(0,0,0,.12,1500,.5,2);{const q=(x,y)=>[cx+x,y+.28,-.1];for(const[p,r]of[[[-.98,-.55],[.98,-.55]],[[.98,-.55],[.98,.62]],[[.98,.62],[-.98,.62]],[[-.98,.62],[-.98,-.55]]])for(const o of[0,.05])s6.line(q(p[0]*(1+o),p[1]*(1+o)),q(r[0]*(1+o),r[1]*(1+o)),1500,1.5,3,.004);s6.line([cx,-.31,-.1],[cx,f4+.02,-.1],400,1.3,3,.02);s6.line([cx-.4,f4+.02,-.1],[cx+.4,f4+.02,-.1],700,1.3,3,.005);for(let r=0;r<26;r++)s6.line([cx-.96,-.24+r*.045,-.12],[cx+.96,-.24+r*.045,-.12],260,.22,4,.002)}
 for(let k=0;k<4;k++)s6.person('adult',{n:15000,s:.55,x:cx-.69+k*.46,y:.25,z:0,yaw:(k-1.5)*-.25,g:5+k,L:.8});floor(s6,f4,10,3,cx/2);s6.done();
 const a6=A['o6.1'],pan=t=>S(t,a6-.9,a6+.9),g6=(i,t)=>{if(i<2)return{l:(1-.6*pan(t))};if(i==2)return{y:.33,z:.0,r:.25*Math.sin(t*.8),l:(.8+.5*S(t,w('o6',1.6),w('o6',2.6)))*(1-.5*pan(t))};if(i==3)return{l:.25+.95*pan(t)};if(i==4)return{l:.2+pan(t)};if(i>=5&&i<9){const f=.5+.5*Math.sin(t*(7+i)+i*2),gl=Math.sin(t*2.3+i*1.7)>.8?1:0;return{l:S(t,a6+.2+(i-5)*.35,a6+.7+(i-5)*.35)*(.45+.25*f),d:.015+.05*gl,x:.02*gl}}return{}};
 // 7. the Earth again, and a voice going from one place to the next
 seed(67);const s7=new Cloud();earth(s7,0,1);const hop=[[45.5,-73.6],[14.7,-17.4],[48.8,2.3],[30,31.2],[-1.3,36.8],[28.6,77.2],[35.7,139.7]].map(p=>at(...p)),K7=hop.length-1;hop.forEach((p,i)=>{lamp(s7,p,2+i,.02,1100,6);for(let r=1;r<4;r++){const n=p,u=unit([n[2],0,-n[0]]),v=[n[1]*u[2]-n[2]*u[1],n[2]*u[0]-n[0]*u[2],n[0]*u[1]-n[1]*u[0]];for(let k=0;k<260+r*90;k++){const a=rnd()*TAU,q=r*.045;s7.add(...[0,1,2].map(j=>n[j]*1.012+(u[j]*Math.cos(a)+v[j]*Math.sin(a))*q),3/r,2+i,1,...n)}}});
 for(let i=0;i<K7;i++)for(let m=-2;m<3;m++)for(let k=0;k<900;k++){const u=rnd(),a=hop[i],b=hop[i+1],sd7=Math.sin(u*PI)*(.2+.012*m),cr=[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],n=unit([0,1,2].map(j=>mix(a[j],b[j],u)+cr[j]*sd7*(i%2?-1:1.6))),h=1.01+(.15+m*.025)*Math.sin(u*PI)*(.5+.5*Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2]))+.012*Math.sin(u*46+m);s7.add(n[0]*h,n[1]*h,n[2]*h,(3+9*Math.pow(rnd(),14)),9+i*2+(u>.5?1:0),1,...n)}stars(s7,5000,16,22,.45);s7.done();
 const a7=A['o7.1'],r7=t=>mix(.95,-1.75,S(t,a7-.9,a7+3.4)),g7=(i,t)=>{const st=.42,b=a7-.1;if(i<2)return{r:r7(t)};if(i<2+hop.length){const c=b+(i-2)*st;return{r:r7(t),l:S(t,c-.15,c+.15)*(1+1.5*pulse(t,c+.1,.04))}}if(i<9+K7*2){const c=b+(i-9)*st/2;return{r:r7(t),l:S(t,c,c+st*.6)*(.85+.3*Math.sin(t*6-i))}}return{}};
 // 8. a question, a room, people; and coming the other way, the tools
 seed(68);const s8=new Cloud(),rw=T?1.5:2.3,rh=1.42;s8.text('?',.95,{n:24000,w:300,d:.08,L:1.3,g:0});box(s8,[0,F+rh/2,-.1],[rw,rh,1.5],1300,1.2,1);{const x=T?.38:.5,m=T?.32:.5,y=-.2;for(const z of[-.25,.35])s8.line([m-x,y,z],[m+x,y,z],900,.9,2,.004);for(const s of[-1,1]){s8.line([m+s*x,y,-.25],[m+s*x,y,.35],600,.9,2,.004);for(const z of[-.25,.35])s8.line([m+s*x*.96,y,z],[m+s*x*.96,F,z],350,.7,2,.004)}for(const[cxx,cz,yw]of[[m-.25,-.55,0],[m+.25,-.55,0],[-rw/2+.35,-.6,.4]])chair(s8,cxx,-.27,F,cz,yw,2,.9)}
 for(let k=0;k<3;k++)s8.person('adult',{n:21000,s:.76,y:F-.76*ad.lo[1],yaw:PI/2-.35-.1*k,g:3+k});page(s8,0,0,0,.15,.2,6,1.7,7);computer(s8,0,.05,0,.85,7,7);for(let k=0;k<9;k++){const a=k/9*TAU;bead(s8,Math.cos(a)*.15,Math.sin(a)*.15,0,.022,420,1.8,8)}ring(s8,0,0,0,.15,700,1,8);floor(s8,F,9,3.2);s8.done();
 const q8=w('o8',.7),m8=w('o8',1.7),p8=w('o8',2.9),k8=[w('o8',6.35),w('o8',6.7),w('o8',7.7)],j8=w('o8',8.0),fx=T?1.45:1.75,meet=t=>S(t,j8,j8+1.5),g8=(i,t)=>{const m=meet(t);
  if(i==0){const k=S(t,m8-.5,m8+.5);return{x:(T?.32:.5)*m,y:mix(mix(.15,F+rh+.32,k),.5,m),s:mix(mix(1.25,.5,k),.42,m),r:.5*Math.sin(t*.9)*(1-k*.5),l:S(t,A.o8-.8,q8)*(1+.9*pulse(t,q8+.1,.1)+.9*pulse(t,j8+1.5,.15))}}
  if(i==1)return{l:S(t,m8-.1,m8+.6)*(1+.6*m)};if(i==2)return{l:S(t,m8+.3,m8+1.1)};
  if(i>=3&&i<6){const k=i-3,a=p8-.5+k*.25,v=S(t,a,a+1.4),mv=v>0&&v<1||m>0&&m<1;return{x:mix(mix(-fx-1.3,-fx+(T?.0:.0)-(T?-.2:.28)*k,v),(T?-.56:-.95)+k*(T?.2:.34),m),z:(k-1)*(T?.42:.3)+.1,y:mv?.012*Math.abs(Math.sin(t*8+k)):0,l:S(t,a,a+.6)}}
  if(i>=6&&i<9){const k=i-6,a=k8[k],v=S(t,a-.4,a+.4),X=[T?.03:.1,T?.32:.52,T?.61:.92][k],Y=[.06,-.14,.0][k];return{x:mix(mix(fx+1.0,fx+(T?-.27:.1),v),X,m),y:mix((T?[.85,.12,-.35]:[1.0,.02,-.42])[k],Y,m)+.02*Math.sin(t*2+k),z:mix(.35,.08+(k==1?-.1:.1),m),s:mix(T?.85:1.15,.8,m),r:k==2?.4*Math.sin(t):-.3+.15*Math.sin(t+k),l:v*(1+1*pulse(t,a+.3,.06))}}return{}};
 // 9. what we learn, out in the open, with a bright plate where a name goes
 seed(69);const s9=new Cloud(),pw=.52,ph=.72,ly=i=>ph*.78-i*(ph*1.56/10);for(const o of[0,.012])frame(s9,0,0,0,pw+o,ph+o,1500,1.4,0);for(let i=0;i<11;i++){if(i==6||i==7)continue;const own=i==8||i==9,z=i==0?.2:.35+.4*rnd();s9.line([-pw*.8,ly(i),0],[pw*z,ly(i),0],i?750:1200,i?.95:1.7,own?1:0,.005)}
 const by=(ly(6)+ly(7))/2;frame(s9,-pw*.2,by,.01,pw*.6,.062,900,1.4,2);bar(s9,-pw*.2,by,.01,pw*.57,.045,9000,1.5,3);s9.glow(-pw*.2,by,.02,.16,2600,.35,3);for(let k=0;k<16;k++)page(s9,0,0,0,.2,.28,4+k,1.5,7),bar(s9,-.04,-.05,.005,.1,.018,500,1.3,4+k);stars(s9,9000,14,20,.6);s9.done();
 const n9=w('o9',3.2),g9=(i,t)=>{if(i==1)return{l:.6+1.6*S(t,w('o9',3.9),w('o9',4.6))};if(i==0)return{l:1-.35*S(t,n9,n9+.8)};if(i==2)return{l:.5+1.2*S(t,n9-.1,n9+.5)};if(i==3)return{l:S(t,n9,n9+.5)*(1+1.2*pulse(t,n9+.45,.12))};
  if(i>=4&&i<20){const k=i-4,a=w('o9',1.0)+k*.09,u=S(t,a,a+2.4),sx=k%2?1:-1,c=(k>>1)%4,b=k>>3,X=sx*(T?(b?1.02:.76):.92+.42*c+.1*b),Y=T?(c-1.5)*.42+(b?.18:0):(b?-.36:.36)+.1*Math.sin(k*5);return{x:X*u,y:Y*u,z:-.05-u*(T?.1+.7*b:.3+.2*((k*3)%4)),s:mix(.6,T?.7:1,u),r:u*.5*Math.sin(t*.5+k*1.3),l:S(t,a,a+.4)*(T?.6:.8)}}return{}};
 // 10. adults, side by side; and one who reads every page that comes in
 seed(70);const s10=new Cloud(),N=T?6:8;for(let k=0;k<N;k++){const u=k-(N-1)/2,x=u*(T?.4:.56);s10.person('adult',{n:12000,s:.98+.025*((k*5)%3-1),x,y:0,z:-.75-.03*u*u+(k%2)*(T?-.3:-.14),yaw:-u*.1,g:k})}
 s10.person('guide',{n:26000,x:.12,y:-.053,z:.1,yaw:-.12,g:8});chair(s10,.12,-.13,f4,.1,-.12,9,.6);for(let k=0;k<8;k++)page(s10,0,0,0,.12,.16,10+k,1.7,6);floor(s10,f4,18,3.2);s10.done();
 const e10=A['o10.1']+.7,rd=w('o10',7.7),g10=(i,t)=>{const cl=S(t,A['o10.2']-.6,A['o10.2']+.8);
  if(i<N){const sc=.98+.025*((i*5)%3-1),d=Math.abs(i-(N-1)/2);return{y:f4-ad.lo[1]*sc,l:mix(.1+(i==Math.floor(N/2)?1.0*S(t,A.o10-.4,A.o10+.6):0),1.1,S(t,e10+d*.22,e10+.6+d*.22))*(1-.6*cl)}}
  if(i==8||i==9)return{l:cl*(i==8?1.15:1)};if(i>=10&&i<18){const k=i-10,a=A['o10.2']-.2+k*.62,u=S(t,a,a+.8),v=S(t,a+.95,a+1.6),hx=-.06,hy=.26,hz=.66;return{x:mix(mix(T?1.15:2.1,hx,u),(T?-.8:-1.15)-.03*k,v),y:mix(mix(.65,hy,u)+.18*Math.sin(u*PI),-.3+.07*k,v)+.1*Math.sin(v*PI),z:mix(mix(.2,hz,u),.35-.05*k,v),r:mix(-.5,.15,u)+.35*v,s:mix(.9,1,u),l:S(t,a,a+.3)*(1+.7*u*(1-v))*(1-.35*v)}}return{}};
 const t2=A.o2-.7,t3=A.o3-1.0,t4=A.o4-1.2,t5=A.o5-1.0,t6=A.o6-1.2,t7=A.o7-1.0,t7b=a7-.9,t8=A.o8-1.1,t9=A.o9-1.2,t10=A.o10-1.1,tE=E.o10+.6;
 const shots=[...ident(),
 {t:6.4,tr:.01,k:s1,gain:1.15,fade:t=>S(t,6.5,8.2),g:g1,cam:t=>({d:mix(T?5.6:4.9,T?4.6:3.7,S(t,6.4,t2+1)),pitch:mix(.35,.15,S(t,6.4,t2)),yaw:0,y:T?.44:.46})},
 {t:t2,tr:1.0,loose:.6,k:s2,gain:1.15,g:g2,cam:t=>{const f=S(t,nm[6]+.9,E.o2+.3),x=side(t);return{d:mix((T?4.3:3.4)+.25*S(t,nm[6]-.7,nm[6]+.3),T?7.6:6.0,f),eye:[x*(T?.64:.62)*(1-f),mix(.12,.0,f),-1.6*f],yaw:x*.1*(1-f),pitch:mix(.09,.36,f),y:mix(T?.47:.495,T?.5:.52,f)}}},
 {t:t3,tr:1.3,loose:.7,k:s3,g:g3,cam:t=>{const f=S(t,E.o3-.1,t4+1.6),k=S(t,t3,A['o3.1']);return{d:mix(mix(T?5.2:4.4,T?4.3:3.7,k),1.6,f),yaw:mix(-.42,.06,S(t,t3,E.o3)),pitch:.06,eye:[0,mix(.34,.15,f),mix(0,-.6,f)],y:T?.45:.47}}},
 {t:t4,tr:1.7,loose:.7,k:s4,g:g4,cam:t=>({d:mix(T?5.0:4.2,T?4.1:3.5,S(t,t4,E.o4+.8)),yaw:mix(-.5,.42,S(t,t4,E.o4+1.2)),pitch:.2,eye:[0,.18,0],y:T?.44:.51})},
 {t:t5,tr:1.8,k:'hand',gain:1.1,cam:t=>({d:mix(4.6,3.5,S(t,t5,E.o5+.5))*(T?1.12:1),yaw:mix(-.55,.4,S(t,t5,E.o5+1)),pitch:mix(.15,-.05,S(t,t5,E.o5)),y:T?.45:.52})},
 {t:t6,tr:1.8,loose:.7,k:s6,g:g6,cam:t=>{const p=pan(t);return{d:mix(mix(T?4.8:3.6,T?4.2:3.1,S(t,t6,a6-1)),T?4.4:3.5,p),yaw:mix(mix(.4,-.15,S(t,t6,a6)),mix(-.3,.12,S(t,a6,t7)),p),pitch:.14,eye:[mix(0,cx-(T?0:.35),p),.2,0],y:T?.45:.49}}},
 {t:t7,tr:1.8,k:'sound',gain:1.1,cam:t=>({d:mix(4.4,3.5,S(t,t7,t7b+1)),yaw:mix(-.25,.15,S(t,t7,t7b+1)),y:T?.44:.5})},
 {t:t7b,tr:1.4,k:s7,gain:1.15,g:g7,cam:t=>({d:mix(T?5.2:4.3,T?4.5:3.6,S(t,t7b,t8+.8)),pitch:.3,y:T?.44:.46})},
 {t:t8,tr:1.5,loose:.7,k:s8,g:g8,cam:t=>({d:mix(mix(3.6,T?5.8:4.6,S(t,m8-.6,m8+.8)),T?4.6:3.5,S(t,j8,E.o8+.8)),yaw:mix(-.25,.25,S(t,t8,E.o8+.8)),pitch:.13,eye:[0,mix(.1,mix(.33,.12,meet(t)),S(t,m8,m8+1)),0],y:T?.45:.49})},
 {t:t9,tr:1.6,loose:.8,k:s9,g:g9,cam:t=>{const k=S(t,n9-.5,n9+1.3);return{d:mix(mix(3.4,T?4.6:4.0,S(t,A.o9,n9-.4)),T?3.5:3.45,k),yaw:mix(-.4,.2,S(t,t9,E.o9+.6)),pitch:.03,eye:[-.05*k,by*.55*k,0],y:T?.47:.5}}},
 {t:t10,tr:1.7,loose:.7,k:s10,g:g10,cam:t=>{const k=S(t,A['o10.2']-.8,A['o10.2']+1.4);return{d:mix(mix(T?4.9:4.8,T?4.4:4.0,S(t,t10,A['o10.2'])),T?3.9:3.35,k),yaw:mix(-.35,.18,S(t,t10,tE+1)),pitch:.1,eye:[mix(0,T?.05:.1,k),mix(.3,.2,k),0],y:T?.47:.53}}},
 endShot(tE,2.2)];
 const[hy,hz]=head(T,W,H),big=(s,a,b,z)=>type(s,W/2,hy,z||(T?78:hz),on(tt,a,b,.35,.35));let tt=0;
 // on the tall shape the title takes two lines, so the address goes lower than endType puts it
 const last=(t,a)=>{const s='An open call to every place of learning';if(!T)return endType(t,a,s);type(s,W/2,H*.655,62,S(t,a,a+1));type('daxfoundation.org',W/2,H*.745,46,S(t,a+.5,a+1.5),{w:500,c:'#ddd'});type('MetaDAX Studios',W/2,H*.93,32,S(t,a+1,a+2)*.75,{w:500,c:'#bbb'})};
 return{shots,dur:cap.dur,t0:20,par:t=>({turn:1,grow:T?.8:1.5}),
 over:t=>{tt=t;NAMES.forEach((s,i)=>big(s,nm[i]-.15,i<6?Math.min(nm[i+1]-.12,nm[i]+1.7):E.o2+.3,T?(i==6?72:88):88));
  big('Partners, to do research with',A['o4.0']+1.2,t5+.4,T?70:hz);big('The Gesture Lab',A['o5.0'],t6+.4);big('Meta DAX',A['o6.0'],a6-.5);big('Only computers, so far',a6+.1,t7+.4);big('The Sound Lab',w('o7',.5),a7-.1);
  big('Published in the open',w('o9',1.0),n9-.3);big('Your name on your part of it',n9,t10+.4,T?70:hz);
  big('We’re early',A['o10.0'],A['o10.1']+.7);big('Everyone who takes part is 18 or older',A['o10.1']+1,A['o10.2']-.3,T?72:74);big('A person reads every registration',A['o10.2']+.1,tE+.3,T?72:74);
  last(t,tE+1.2)},
 out:t=>1-S(t,cap.dur-1.1,cap.dur-.1)}}
