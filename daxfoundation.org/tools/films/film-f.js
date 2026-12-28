// "What a person brings": human delta value. Two teachers, the same saved hour, two different results.
import {Cloud,S,on,mix,rnd,TALL,type,W,H,info,seed,chair} from './engine.js';import {ident,endShot,endType} from './ident.js';
import {box,ring,orb,bead,floor,computer,table,sheet,head} from './kit.js';
export function make(cap){const A=cap.AT,E=cap.END,T=TALL,Z=T?1.3:1,PI=Math.PI,ad=info('adult'),fy=-.62,py=fy-ad.lo[1];
 const clock=(c,x,y,z,r,g,gh)=>{ring(c,x,y,z,r,1500,1.3,g);for(let k=0;k<12;k++){const a=k*PI/6;c.line([x+Math.cos(a)*r*.86,y+Math.sin(a)*r*.86,z],[x+Math.cos(a)*r*.97,y+Math.sin(a)*r*.97,z],60,1.2,g,.003)}c.line([x,y,z],[x,y+r*.72,z],400,1.6,gh,.004);c.line([x,y,z],[x+r*.45,y,z],300,1.6,gh,.004);return c};
 // 1. two teachers, each with a computer that planned the lesson, and each with an hour in hand
 seed(41);const s1=new Cloud(),dx=T?.95:1.25,dz=0,desk=(sx,g0)=>{const x=sx*dx,z=sx*dz*-.5;s1.person('guide',{x:x+.15,y:-.053,z,yaw:-.25*sx,g:g0});for(const zz of[.24,.95])s1.line([x-.7,-.04,z+zz],[x+.7,-.04,z+zz],1500,.55,9,.004);for(const s of[-1,1])s1.line([x+s*.7,-.04,z+.24],[x+s*.7,-.04,z+.95],700,.55,9,.004);computer(s1,x-.38,-.02,z+.55,.6,9,g0+1,.5);sheet(s1,x+.1,-.03,z+.62,.11,.15,9,1.1);chair(s1,x+.15,-.13,-.52,z,-.25*sx,9);clock(s1,x+.15,.98,z,.2,g0+2,g0+2)};
 desk(-1,0);desk(1,3);s1.person('stuck',{x:-dx+.95,y:0,z:dz*.5+.1,yaw:-.9,g:6});chair(s1,-dx+.95,-.075,-.52,dz*.5+.1,-.9,7);floor(s1,-.52,11,3.2);s1.done();
 const g1=(i,t)=>{const q=S(t,A['f2.0']+.6,A['f2.0']+2.6),e=S(t,A['f3.0'],A['f3.0']+2);
  if(i==2)return{l:1-.85*q,y:0};if(i==6)return{l:.22+1.0*S(t,A['f2.0']+1.4,A['f2.0']+3.6)};if(i==7)return{l:.5};if(i==0)return{l:1+.25*q};if(i==5)return{l:1-.8*e,d:.25*S(t,A['f3.1'],A['f3.1']+2)};if(i==3)return{l:1-.45*S(t,A['f3.1'],E.f4)};if(i==4)return{l:.8+.5*S(t,A['f3.1'],A['f3.1']+1.5)};return{}};
 // 2. the name for it: a person, and the delta that is there because of them
 const s2=new Cloud(),hy0=py+ad.heart[1];s2.person('adult',{y:py,g:0}).person('adult',{y:py,g:0,L:.5});const tri=[[0,1.02],[-.95,-.56],[.95,-.56]].map(([x,y])=>[x*1.25,hy0+y*1.25,-.25]);for(let k=0;k<3;k++)s2.line(tri[k],tri[(k+1)%3],5200,1.5,1,.01);s2.glow(0,hy0,.1,.05,4000,1.6,2).glow(0,hy0,.1,.16,2500,.4,2);floor(s2,fy,3,3);s2.done();
 // 3. its two halves: a person who notices; and a person and their companion (a light, never a person) lifting what neither could alone
 const s3=new Cloud(),hx=T?1.1:1.35,hz=0;s3.person('guide',{x:-hx+.2,y:-.053,z:hz*.5,yaw:.5,g:0}).person('stuck',{x:-hx-.6,y:0,z:hz*.5+.15,yaw:.9,g:1});chair(s3,-hx+.2,-.13,-.52,hz*.5,.5,9);chair(s3,-hx-.6,-.075,-.52,hz*.5+.15,.9,9);
 s3.person('adult',{x:hx-.45,y:py+.1,z:-hz*.5,yaw:.5,g:2});orb(s3,hx+.5,.6,-hz*.5,.13,5000,1.3,3);ring(s3,hx+.5,.6,-hz*.5,.2,900,1.1,3);ring(s3,hx+.5,.6,-hz*.5,.2,900,1.1,3,'y');
 for(let k=0;k<6;k++){const a=k*PI/3,b=a+PI/3,r=.3;s3.line([Math.cos(a)*r,Math.sin(a)*r,0],[Math.cos(b)*r,Math.sin(b)*r,0],700,1.5,4,.004);s3.line([Math.cos(a)*r,Math.sin(a)*r,0],[0,0,.3],500,1.2,4,.004);s3.line([Math.cos(a)*r,Math.sin(a)*r,0],[0,0,-.3],500,1.2,4,.004)}s3.glow(0,0,0,.07,2500,1.2,4);
 s3.line([hx-.25,.2,-hz*.5+.1],[hx+.02,.95,-hz*.5],700,.7,5,.004);s3.line([hx+.42,.7,-hz*.5],[hx+.08,.95,-hz*.5],700,.7,5,.004);floor(s3,-.6,11,3.4);s3.done();
 const g3=(i,t)=>{const b=S(t,A.f7-.6,A.f7+.8),up=S(t,A['f7.0']+1.5,A['f7.1']+1.2);
  if(i==0||i==9)return{l:(i==9?.7:1)*(1-.95*b)};if(i==1)return{l:(.2+.95*S(t,A['f6.2'],A['f6.2']+1.6))*(1-.95*b)};if(i==2)return{l:1.15*b};if(i==3)return{l:(1.2*b)*(.8+.2*Math.sin(t*3)),r:t*.6};
  if(i==4)return{x:hx+.05,y:mix(.1,1.05,up),z:-hz*.5,r:t*.7,s:.4+.8*up,l:S(t,A['f7.0']+1.2,A['f7.0']+2)*(1+1.2*S(t,A['f7.2'],A['f7.2']+1))};if(i==5)return{l:up*.9};return{}};
 // 4. hours saved, counted; and nobody saying where they went
 const s4=new Cloud(),HN=10;for(let k=0;k<HN;k++)clock(s4,0,0,0,.2,1+k,1+k);s4.person('adult',{n:30000,y:py-.3,z:-.2,g:12});s4.done();
 const cx=k=>T?((k%2)-.5)*.62:(k-(HN-1)/2)*.5,cy=k=>T?1.25-Math.floor(k/2)*.52:.55;
 const g4=(i,t)=>{if(i>=1&&i<=HN){const k=i-1,a=A['f8.0']+.3+k*.26,go=S(t,A['f8.1']+.3+k*.1,A['f8.1']+2.6+k*.1);return{x:cx(k)+go*(k-4.5)*.5,y:cy(k)+go*1.6,z:-go*2.5,l:S(t,a,a+.4)*(1-.92*go),r:go*2}}if(i==12)return{x:T?0:0,y:T?-.9:-.25,l:S(t,A.f9-.4,A.f9+1.2)};return{}};
 // 5. where we could be wrong: three columns (the person, the AI, the two together), and what a person has to bring
 const s5=new Cloud(),col=(x,n,g)=>{for(let k=0;k<n;k++){box(s5,[x,-.5+k*.2,0],[.34,.15,.34],150,1.1,g);s5.glow(x,-.5+k*.2,0,.06,300,.6,g)}};col(-.8,6,1);col(0,4,2);col(.8,8,3);
 s5.person('adult',{n:26000,x:-.8,y:py-.72,z:.0,s:.0001,g:0});computer(s5,2.2,-.5,0,1.1,5,5,-.4);s5.person('adult',{x:3.4,y:py,z:.1,yaw:-.7,g:6});bead(s5,3.05,.25,.45,.05,3000,1.8,7);floor(s5,-.62,11,3);s5.done();
 const g5=(i,t)=>{const a=A['f10.1'],b=A['f10.2'];if(i==1)return{l:.3+.9*S(t,a+3.2,a+3.9)};if(i==2)return{l:.3+.9*S(t,a+4.4,a+5.1)};if(i==3)return{l:.15+1.4*S(t,b,b+1)};if(i==7)return{l:S(t,A['f11.1'],A['f11.1']+1)*(1+.5*Math.sin(t*3)**2)};if(i==6||i==5)return{l:S(t,A.f11-.5,A.f11+1)};return{}};
 const t2=A.f5-1.3,t3=A.f6-1.3,t4=A.f8-1.3,t5=A.f10-1.3,t6=A.f12-1.2,tE=E.f12+.6,k11=t=>S(t,A.f11-.8,A.f11+1.6);
 const shots=[...ident(),
 {t:6.4,tr:.01,k:s1,fade:t=>S(t,6.6,8.4),g:g1,cam:t=>{const l=S(t,A.f2-.6,A.f2+1.6)*(1-S(t,A.f3-.8,A.f3+1.2)),r=S(t,A.f3-.8,A.f3+1.2)*(1-S(t,A.f4-.8,A.f4+1)),n=Math.max(l,r);return{d:mix(T?6.6:4.6,T?3.9:3.0,n),yaw:mix(-.2,.2,S(t,6.6,E.f4))+(T?.5*(l-r):0),pitch:.2,eye:[dx*(r-l)+.2*n,.22,(T?dz*.5:0)*(l-r)+.3],y:T?.46:.5}}},
 {t:t2,tr:2.2,loose:.7,k:s2,gain:1.1,cam:t=>({d:mix(5.4,4.4,S(t,t2,t3))*(T?1.15:1),yaw:mix(-.4,.3,S(t,t2,t3+1)),eye:[0,hy0-.05,0],y:T?.45:.5}),g:(i,t)=>i==1?{l:S(t,A['f5.0']+.9,A['f5.0']+2.2)*(1+.9*Math.exp(-((t-A['f5.0']-2.2)**2)/.3))}:i==2?{l:.4+1.2*S(t,A['f5.1'],A['f5.1']+2)}:{}},
 {t:t3,tr:2.2,loose:.7,k:s3,g:g3,cam:t=>{const b=S(t,A.f7-.8,A.f7+1.2);return{d:mix(T?3.8:3.4,T?4.2:3.6,b),yaw:mix(-.3,.25,b)+(T?mix(.35,-.35,b):0),pitch:.16,eye:[mix(-hx,hx,b)*.75,mix(.15,.4,b),mix(hz*.5,-hz*.5,b)],y:T?.46:.5}}},
 {t:t4,tr:2.0,loose:.7,k:s4,g:g4,cam:t=>({d:mix(4.6,4.0,S(t,t4,E.f9))*(T?1.2:1),yaw:.1*Math.sin((t-t4)*.3),eye:[0,T?.15:.2,0],y:T?.45:.48})},
 {t:t5,tr:2.0,loose:.7,k:s5,g:g5,cam:t=>({d:mix(4.2,4.6,k11(t))*Z,yaw:mix(-.35,.15,S(t,t5,A.f11))-.3*k11(t),pitch:.14,eye:[mix(0,2.7,k11(t)),.15,0],y:T?.46:.5})},
 {t:t6,tr:2.4,k:'world',gain:1.1,cam:t=>({d:(T?5.6:6.0)-.9*S(t,t6,tE+2),y:T?.47:.52})},
 endShot(tE,2.4)];
 const[hy,hs]=head(T,W,H),big=(s,a,b,z)=>type(s,W/2,hy,z||(T?76:hs),on(tt,a,b,.6,.6));let tt=0;const lab=(s,x,a,b)=>type(s,W/2+x*W,T?H*.70:H*.745,T?34:34,on(tt,a,b,.5,.5),{w:500,c:'#ddd'});
 return{shots,dur:cap.dur,t0:20,par:t=>({turn:1,spin:-.3+(t-t6)*.08,grow:T?.8:1.5}),
 over:t=>{tt=t;big('The same hour',A['f4.0'],t2+.3);big('Human delta value',A['f5.0']+.9,t3+.3,T?84:92);big('What only a person can do',A['f6.1'],A.f7-.5);big('What the two can do together',A['f7.0']+1,t4+.3);
  big('Hours saved',A['f8.0'],A['f8.1']-.2);big('Where did they go?',A['f8.1']+.4,A.f9-.3);big('What did it take off your hands?',A['f9.1'],A['f9.2']-.15,T?66:72);big('What did you do instead?',A['f9.2'],t5+.3,T?66:72);
  big('A review of 106 experiments',A['f10.1'],A.f11-.6,T?64:72);if(!T){lab('a person',-.125,A['f10.1']+3.2,A.f11-.6);lab('an AI',0,A['f10.1']+4.4,A.f11-.6);lab('together',.125,A['f10.2'],A.f11-.6)}
  big('We haven’t measured this with real people yet.',A['f12.0'],tE+.2,T?58:64);endType(t,tE+1.2,'What a person brings')},
 out:t=>1-S(t,cap.dur-1.1,cap.dur-.1)}}
