// "A record, not a wall": the Constraint Protocol. Flying learned to write down what went wrong; this is that habit for AI.
import {Cloud,S,on,mix,rnd,TALL,type,W,H,info,seed} from './engine.js';import {ident,endShot,endType} from './ident.js';
import {box,ring,bead,floor,page,cross,computer,plane,stars,head} from './kit.js';
export function make(cap){const A=cap.AT,E=cap.END,T=TALL,Z=T?1.3:1,PI=Math.PI;
 // 1. an aeroplane, and what it leaves behind it: a line of marks
 seed(21);const s1=new Cloud();plane(s1,0);stars(s1,9000,14,1);for(let i=0;i<8;i++){const x=-1.5-i*1.05;s1.line([x,0,0],[x-.8,0,0],1500,.8,2+i,.006);bead(s1,x-.4,0,0,.035,700,1.6,2+i);ring(s1,x-.4,0,0,.13,500,.9,2+i,'x')}s1.done();
 const g1=(i,t)=>i==0?{y:.05*Math.sin(t*.7),r:0}:i>=2&&i<10?{l:.12+1.2*S(t,A['d2.0']+(i-2)*.62,A['d2.0']+(i-2)*.62+.7)}:{};
 // 2. a closed box with the only record in it, one keeper, and the people who can't see in
 const s2=new Cloud(),ad=info('adult'),fy=-.62,py=fy-ad.lo[1];box(s2,[0,fy+.42,0],[.84,.84,.84],1400,1.2,1);s2.glow(0,fy+.42,0,.13,5000,1.3,2);page(s2,0,fy+.42,0,.13,.18,2,.9);
 s2.person('adult',{x:.95,y:py,yaw:-.9,g:0});for(let i=0;i<5;i++)s2.person('adult',{n:9000,x:-1.5-.42*(i%3)-.2*rnd(),y:py,z:-.9+i*.45,yaw:1.2,g:3,L:.8});floor(s2,fy,4,3);s2.done();
 // 3. the record: a thread of beads, each with a ring round it, going on out of sight
 seed(5);const s3=new Cloud(),NB=56,bz=i=>1.2-i*.8,bx=i=>.16*Math.sin(i*.55),by=i=>.10*Math.sin(i*.37+1);for(let i=0;i<NB;i++){const g=i==9?5:i%2;bead(s3,bx(i),by(i),bz(i),.035,900,1.5,g);ring(s3,bx(i),by(i),bz(i),.12,520,.9,g);if(i)s3.line([bx(i-1),by(i-1),bz(i-1)],[bx(i),by(i),bz(i)],420,.5,2,.004)}
 s3.person('adult',{n:26000,x:bx(9)+.95,y:by(9)-.25,z:bz(9),yaw:-PI/2,g:6});s3.line([bx(9)+.14,by(9),bz(9)],[bx(9)+.8,by(9)+.02,bz(9)],900,1.1,7,.004);stars(s3,5000,16,3,.4);s3.done();
 // 4. the three rules, with people: two sides, a witness, and a judge who stands apart
 const s4=new Cloud();s4.person('adult',{x:-.85,y:py,yaw:PI/2,g:0}).person('adult',{x:.85,y:py,yaw:-PI/2,g:1}).person('adult',{n:24000,x:0,y:py,z:-1.5,g:2}).person('adult',{n:26000,x:2.9,y:py+.28,z:-.5,yaw:-.9,g:3});
 page(s4,0,0,0,.11,.15,4,1.3,6);page(s4,0,0,0,.11,.15,5,1.3,6);bead(s4,0,0,0,.04,1600,1.8,6);ring(s4,0,0,0,.13,1500,1.5,7);ring(s4,0,0,0,.19,1700,1.5,8);
 for(let k=0;k<3;k++)ring(s4,2.9,fy+.28-k*.09,-.5,.55+k*.12,1300,.8,9,'y');s4.line([-.6,.12,.25],[.6,.12,.25],1200,.35,10,.004);floor(s4,fy,11,3.2);s4.done();
 const a6=A['d6.1'],a7=A['d7.1'],a8=A.d8,g4=(i,t)=>{const mv=S(t,a7,a7+2.6),bxp=mix(-.6,.6,mv);
  if(i==4)return{x:-.42,y:.62,z:.3,l:S(t,a6,a6+.9),s:.6+.4*S(t,a6,a6+.9)};if(i==5)return{x:.42,y:.62,z:.3,l:S(t,a6+1.3,a6+2.2),s:.6+.4*S(t,a6+1.3,a6+2.2)};
  if(i==6)return{x:bxp,y:.12,z:.25,l:S(t,a7-.4,a7+.3)};if(i==7){const k=S(t,a7+1.2,a7+1.8);return{x:bxp,y:.12,z:.25,s:3-2*k,l:k*(1+2*Math.exp(-((t-a7-1.8)**2)/.08))}}
  if(i==8){const k=S(t,a7+3.0,a7+3.9);return{x:bxp,y:.12,z:mix(-1.3,.25,k),s:1,l:S(t,a7+2.9,a7+3.3)*(1+2*Math.exp(-((t-a7-3.9)**2)/.08))}}
  if(i==2)return{l:.25+.9*S(t,a7+2.4,a7+3.2)};if(i==3||i==9)return{l:S(t,a8-.2,a8+1.2)*(i==3?1.15:1)};if(i==10)return{l:S(t,a7-.4,a7+.4)};if(i==0)return{l:1-.35*S(t,A['d8.1'],A['d8.1']+1)};return{}};
 // 5. three computers, forty-four marks between them, three requests that were refused
 seed(9);const s5=new Cloud(),V=[0,1,2].map(k=>{const a=PI/2+k*2*PI/3;return[Math.cos(a)*1.45,-.2,-Math.sin(a)*1.45*.9]});V.forEach((p,k)=>computer(s5,p[0],p[1],p[2],1.25,0,1,[0,.5,-.5][k]));
 let nb=0;for(let e=0;e<3;e++){const a=V[e],b=V[(e+1)%3],m=e<2?15:14;for(let i=0;i<m;i++){const u=(i+1.5)/(m+2),g=3+Math.floor(nb/4);bead(s5,mix(a[0],b[0],u),a[1]+.3,mix(a[2],b[2],u),.028,620,1.5,g);ring(s5,mix(a[0],b[0],u),a[1]+.3,mix(a[2],b[2],u),.07,260,.8,g,'y');nb++}s5.line([a[0],a[1]+.3,a[2]],[b[0],b[1]+.3,b[2]],1500,.3,2,.004)}
 for(let k=0;k<3;k++){const u=.3+k*.2,a=V[1],b=V[2];cross(s5,mix(a[0],b[0],u),a[1]+.72,mix(a[2],b[2],u),.2,14+k,1.8,1100);ring(s5,mix(a[0],b[0],u),a[1]+.72,mix(a[2],b[2],u),.2,900,1.1,14+k)}floor(s5,-.62,17,3);s5.done();
 const c0=A['d10.1']-1.6,g5=(i,t)=>i>=3&&i<14?{l:.1+1.3*S(t,c0+(i-3)*.26,c0+(i-3)*.26+.4)}:i>=14&&i<17?{l:S(t,A['d10.2']+1.0+(i-14)*.7,A['d10.2']+1.4+(i-14)*.7)*(1+1.5*Math.exp(-((t-A['d10.2']-1.4-(i-14)*.7)**2)/.05))}:i==1?{l:.7+.3*Math.sin(t*3+i)}:{};
 const t3=A.d5-1.4,t4=A.d6-1.4,t9=A.d9-1.2,t10=A.d10-1.4,t12=A.d12-1.0,tE=E.d12+.6;
 const shots=[...ident(),
 {t:6.4,tr:.01,k:s1,gain:1.1,fade:t=>S(t,6.6,8.6),g:g1,cam:t=>{const k=S(t,A.d2-.5,A.d2+5.5);return{d:mix(3.4,6.2,k)*Z,yaw:mix(-1.0,-.35,S(t,6.6,A.d2))+.5*k,pitch:.16+.1*k,eye:[mix(.1,-4.4,k),0,0],y:T?.45:.48}}},
 {t:A.d3-.8,tr:2.2,k:'world',gain:1.1,cam:t=>({d:(T?5.8:5.4)-.8*S(t,A.d3,A.d4),y:T?.46:.5})},
 {t:A.d4-1.2,tr:2.0,loose:.7,k:s2,cam:t=>({d:mix(4.9,3.9,S(t,A.d4-1,E.d4))*Z,yaw:mix(.5,-.25,S(t,A.d4-1,E.d4+1)),pitch:.14,eye:[-.2,.12,0],y:T?.44:.5}),g:(i,t)=>i==2?{l:.55+.45*Math.sin(t*5.3)*Math.sin(t*1.7)}:i==3?{l:.25+.5*S(t,A['d4.2'],A['d4.2']+1.5)}:i==1?{l:1+.6*S(t,A['d4.2'],A['d4.2']+1.5)}:{}},
 {t:t3,tr:2.2,loose:.8,k:s3,gain:1.2,cam:t=>{const k=(t-t3)/(t4-t3);return{d:2.3,yaw:.25*Math.sin(k*2.4),pitch:.05,roll:.12*Math.sin(k*3.1),eye:[0,0,mix(2.2,-17,S(t,t3,t4+1))],y:.5}},g:(i,t)=>i==6||i==7?{l:0}:i<2||i==5?{l:.7+.5*Math.sin(t*2.2+i*3)**2}:{}},
 {t:t4,tr:2.0,loose:.7,k:s4,g:g4,cam:t=>{const k=S(t,a8-.6,a8+2.6);return{d:mix(mix(4.0,3.6,S(t,t4,a7)),5.8,k)*Z,yaw:mix(.32,-.12,S(t,t4,a8))-.42*k,pitch:.13+.05*k,eye:[.9*k,.05,-.2*k],y:T?.47:.56}}},
 {t:t9,tr:2.2,loose:.8,k:s3,gain:1.2,cam:t=>{const k=S(t,t9,A['d9.1']+1.5);return{d:mix(5.5,2.9,k)*(T?1.25:1),yaw:mix(.5,1.15,k),pitch:.12,eye:[bx(9)+.3*k,by(9),mix(-2,bz(9),k)],y:T?.45:.48}},g:(i,t)=>i==5?{l:1+2.2*S(t,A['d9.1']+1.6,A['d9.1']+2.6),s:1}:i==6||i==7?{l:S(t,A['d9.2']-.2,A['d9.2']+1)}:i<2?{l:.55}:{}},
 {t:t10,tr:2.2,loose:.7,k:s5,gain:1.1,g:g5,cam:t=>({d:mix(5.2,4.3,S(t,t10,A['d10.2']))*Z,yaw:mix(-.5,.45,S(t,t10,E.d11)),pitch:mix(.42,.3,S(t,t10,E.d10)),eye:[0,-.05,0],y:T?.44:.47}),fade:t=>1-.3*S(t,A.d11,A.d11+1.5)},
 {t:t12,tr:2.4,k:'world',gain:1.1,cam:t=>({d:(T?5.6:6.0)-.9*S(t,t12,tE+2),y:T?.47:.52})},
 endShot(tE,2.4)];
 const[hy,hz]=head(T,W,H),rule=(s,a,b)=>type(s,W/2,hy,T?72:76,on(t_,a,b,.7,.7));let t_=0;
 return{shots,dur:cap.dur,t0:20,par:t=>({turn:1,spin:-.3+(t-A.d3)*.08,grow:T?.8:1.5}),
 over:t=>{t_=t;type('The Constraint Protocol',W/2,hy,T?76:hz,on(t,A['d5.0']+.8,t4+.4,.9,.8));rule('1   Say it first',A.d6,A.d7-.5);rule('2   Sign what happens',A.d7,A.d8-.5);rule('3   Keep judging separate',A.d8,t9+.3);
  type('44 signed events',W/2,hy,T?80:hz,on(t,A['d10.1'],A['d10.2']+.6,.6,.6));type('3 requests refused',W/2,hy,T?80:hz,on(t,A['d10.2']+1.6,E.d10+.6,.6,.8));
  type('One run, 4 May 2026. Three computers, all ours.',W/2,T?H*.93:H*.965,T?36:32,on(t,A['d10.0']+.5,E.d11+.4,.6,.6)*.85,{w:500,c:'#c8c8c8',ls:0});
  endType(t,tE+1.2,'A record, not a wall')},
 out:t=>1-S(t,cap.dur-1.1,cap.dur-.1)}}
