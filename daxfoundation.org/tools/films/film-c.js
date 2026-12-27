// "It's just outs": Meta DAX, told through one stuck spot. Liam and his mom are made up; their lesson is on the site.
import {chair,Cloud,S,on,mix,rnd,TALL,type,W,H,info,seed} from './engine.js';import {ident,endShot,endType} from './ident.js';
export function make(cap){
 const T=TALL,frac=(c,n,d,x,y,h,g,L=1,k=7000)=>c.text(n,h,{x,y:y+h*.85,g,L,n:k,w:500}).text(d,h,{x,y:y-h*.85,g,L,n:k,w:500}).line([x-h*.55,y,0],[x+h*.55,y,0],1800,L*1.2,g,.012);
 // the table, with a page on it
 const table=(c,g=9,L=1)=>{const y=-.04,x=T?.62:1.0;for(const z of[.24,.95])c.line([-x,y,z],[x,y,z],2600,L*.55,g,.004);for(const s of[-1,1]){c.line([s*x,y,.24],[s*x,y,.95],1200,L*.55,g,.004);for(const z of[.24,.95])c.line([s*x*.96,y,z],[s*x*.96,-.52,z],700,L*.35,g,.004)}return c};
 const sheet=(c,x,z,w,h,g,L=1,n=900)=>{const y=-.03;for(const[a,b]of[[[-w,-h],[w,-h]],[[w,-h],[w,h]],[[w,h],[-w,h]],[[-w,h],[-w,-h]]])c.line([x+a[0],y,z+a[1]],[x+b[0],y,z+b[1]],n,L,g,.003);for(let i=0;i<5;i++)c.line([x-w*.75,y,z-h*.7+i*h*.34],[x+w*(.1+.6*rnd()),y,z-h*.7+i*h*.34],n*.35,L*.6,g,.003);return c};
 const floor=(c,g,R=2.6)=>{for(let r=1;r<9;r++)c.path(u=>[Math.cos(u*6.283)*R*r/8,-.52,Math.sin(u*6.283)*R*r/8+.3],900+r*260,.16,g,.01);return c};
 // 1. alone
 const s1=new Cloud();s1.person('stuck',{}).person('stuck',{L:.5});table(s1,9);sheet(s1,0,.58,.13,.17,10,1.3);floor(s1,11);chair(s1,0,-.075,-.52,0,0,9);
 const fy=T?.98:.84,fh=T?.17:.15,fx=T?[-.62,-.31,0,.31,.62]:[-.85,-.5,-.15,.2,.55].map(x=>x+.15);
 frac(s1,'1','2',fx[0],fy,fh,1);s1.text('+',fh,{x:fx[1],y:fy,g:2,n:3000,w:500});frac(s1,'1','3',fx[2],fy,fh,3);s1.text('=',fh,{x:fx[3],y:fy,g:4,n:3000,w:500});frac(s1,'2','5',fx[4],fy,fh,5);s1.done();
 // 2. at the plate, seen from behind it: the diamond, the stands, the lights, a bat
 const b=info('bat'),h=info('hit'),gy=b.lo[1],HIT=28.6,bd=[.93,-.05,-.36],bx=-.45,hp=[bx+h.hands[0]+.60*bd[0],h.hands[1]+.60*bd[1],h.hands[2]+.60*bd[2]];
 const field=(name,hd,d)=>{seed(77);const s2=new Cloud(),bl=Math.hypot(...d),u0=d.map(x=>x/bl);s2.person(name,{x:bx,g:0}).person(name,{x:bx,g:0,L:.6});
 let p=Math.abs(u0[1])>.9?[1,0,0]:[0,1,0],v1=[u0[1]*p[2]-u0[2]*p[1],u0[2]*p[0]-u0[0]*p[2],u0[0]*p[1]-u0[1]*p[0]],m1=Math.hypot(...v1);v1=v1.map(x=>x/m1);const v2=[u0[1]*v1[2]-u0[2]*v1[1],u0[2]*v1[0]-u0[0]*v1[2],u0[0]*v1[1]-u0[1]*v1[0]];
 for(let i=0;i<5200;i++){const u=rnd(),r=.014+.028*S(u,.45,.95),a=rnd()*6.283,n=[0,1,2].map(k=>v1[k]*Math.cos(a)+v2[k]*Math.sin(a)),l=-.10+u*.86;s2.add(bx+hd[0]+u0[0]*l+n[0]*r,hd[1]+u0[1]*l+n[1]*r,hd[2]+u0[2]*l+n[2]*r,1.7,0,1,...n)}
 const bs=2.6,Q=[[0,0],[bs,-bs],[0,-2*bs],[-bs,-bs]].map(([x,z])=>[x+.05,gy,z-.1]);for(let i=0;i<4;i++)s2.line(Q[i],Q[(i+1)%4],2600,.9,3,.02);s2.line(Q[0],[Q[0][0]+10,gy,-10.1],3000,.6,3,.02);s2.line(Q[0],[Q[0][0]-10,gy,-10.1],3000,.6,3,.02);
 for(let k=0;k<22;k++)s2.path(u=>{const a=Math.PI*(1.0+u),R=10+k*.36;return[Math.cos(a)*R,gy+.5+k*.27+.05*rnd(),Math.sin(a)*R*.95]},2300,4.2+3*rnd(),4,.09);
 for(let k=0;k<6;k++){const a=Math.PI*(1.12+.76*k/5),R=17.5,x=Math.cos(a)*R,z=Math.sin(a)*R*.95;s2.line([x,gy+5,z],[x,gy+8.6,z],300,.8,4,.03);for(let i=0;i<14;i++)s2.glow(x+(i%7-3)*.34,gy+8.6+Math.floor(i/7)*.4,z,.12,110,3.4,5)}
 s2.ball(0,0,0,.052,4500,1.6,1);s2.glow(0,0,0,.16,1500,.8,1);for(let i=0;i<14000;i++){const u=rnd()*2-1,a=rnd()*6.283,q=Math.sqrt(1-u*u),r=.1+Math.pow(rnd(),.6);s2.add(Math.cos(a)*q*r,u*r,Math.sin(a)*q*r,1.2,2,1)}return s2.done()};
 const s2=field('bat',b.hands,[-.30,.86,.42]),s2b=field('hit',h.hands,bd);
 const plate=(i,t)=>{if(i==0)return{};
  if(i==1){if(t<HIT){const v=(t-HIT+1.25)/1.25;return{x:mix(.3,hp[0],v),y:mix(.55,hp[1],v)+.12*Math.sin(Math.max(0,Math.min(1,v))*3.14),z:mix(-13,hp[2],v),l:v>0?1:0,r:t*9}}const v=t-HIT;return{x:hp[0]-.9*v,y:hp[1]+3.0*v-.3*v*v,z:hp[2]-7.5*v,r:-t*11,l:1.8,s:1.3}}
  if(i==2){const v=t-HIT;return v<0?{l:0}:{x:hp[0],y:hp[1],z:hp[2],s:.1+2.6*(1-Math.exp(-v*2.6)),l:3.0*Math.exp(-v*2.6)}}
  if(i==4)return{l:.8+1.6*S(t,HIT,HIT+.4)*Math.exp(-Math.max(0,t-HIT)*.4)};return{}};
 // 3. six outs
 const s3=new Cloud(),by=T?.35:.28,BP=T?[[-.62,.62],[0,.62],[.62,.62],[-.62,-.02],[0,-.02],[.62,-.02]]:[0,1,2,3,4,5].map(i=>[(i-2.5)*.70,by]),br=T?.24:.27;BP.forEach(([x,y],i)=>{s3.ball(0,0,0,br,14000,.85,1+i);s3.path(u=>[Math.cos(u*6.283)*br*1.13,Math.sin(u*6.283)*br*1.13,0],1400,.45,10,.004);for(let k=s3.n-1400;k<s3.n;k++){s3.P[k*4]+=x;s3.P[k*4+1]+=y}});
 const my=T?-.72:-.52,mh=T?.17:.17,mx=T?[-.72,-.36,0,.36,.72]:[-.9,-.45,0,.45,.9];frac(s3,'1','2',mx[0],my,mh,11);s3.text('+',mh,{x:mx[1],y:my,g:12,n:2600,w:500});frac(s3,'1','3',mx[2],my,mh,13);s3.text('=',mh,{x:mx[3],y:my,g:14,n:2600,w:500});frac(s3,'5','6',mx[4],my,mh,15,1.5,9000);s3.done();
 const outs=(i,t)=>{if(i>=1&&i<=6){const P=BP[i-1],a=S(t,31.2+i*.16,32.4+i*.16),lit=i<=3?S(t,35.3+(i-1)*.28,35.8+(i-1)*.28):i<=5?S(t,39.7+(i-4)*.3,40.2+(i-4)*.3):0,pu=i<=3?Math.exp(-((t-41.3)**2)/.06):i<=5?Math.exp(-((t-42.1)**2)/.06):0,five=i<=5?.5*Math.exp(-((t-44.1)**2)/.2):0;return{x:P[0],y:P[1]+(1-a)*1.4,s:(.86+.14*lit)*(1+.13*(pu+five)),l:a*(.13+1.0*lit)*(1+.9*(pu+five)),r:t*.7+i}}
  const at={11:34.7,12:39.0,13:38.5,14:43.4,15:44.0}[i];return i==10?{l:S(t,32,33.4)}:at?{l:S(t,at,at+.7)*(i==15?1+.8*Math.exp(-((t-45.6)**2)/.3):1)}:{}};
 // 4. two people at the table
 const s4=new Cloud(),cx=T?-.34:-.56,gx=T?.38:.62;const two=c=>{c.person('upright',{x:cx,yaw:.18,g:0}).person('upright',{x:cx,yaw:.18,g:0,L:.5}).person('guide',{x:gx,y:-.053,yaw:-.22,g:1}).person('guide',{x:gx,y:-.053,yaw:-.22,g:1,L:.5});table(c,9);floor(c,11);chair(c,cx,-.075,-.52,0,.18,9);chair(c,gx,-.13,-.52,0,-.22,9);return c};two(s4);
 // what it is told (two lights), the lesson they turn into, its two sides
 s4.glow(0,0,0,.05,4000,1.5,2).glow(0,0,0,.15,1800,.4,2);s4.ball(0,0,0,.085,5000,1.1,3);
 const pg=(sd,g)=>{const x0=sd*.17,w=.15,h=.21;for(const[a,q]of[[[-w,-h],[w,-h]],[[w,-h],[w,h]],[[w,h],[-w,h]],[[-w,h],[-w,-h]]])s4.line([x0+a[0],a[1],0],[x0+q[0],q[1],0],1500,1.3,g,.003);
  if(sd>0)for(let i=0;i<6;i++)s4.line([x0-w*.75,h*.65-i*h*.25,0],[x0+w*(.2+.5*rnd()),h*.65-i*h*.25,0],500,.9,g,.003);else for(let i=0;i<6;i++)s4.ball(x0+(i%3-1)*.085,(i<3?.05:-.055),0,.032,900,i<5?1.4:.35,g)};pg(-1,4);pg(1,5);s4.done();
 const PX=(cx+gx)/2-.01,PY=T?1.16:.46;
 const lesson=(i,t)=>{const m=S(t,61.2,62.6),up=S(t,61.8,63.4),bye=S(t,70.4,72.6);if(i==0)return{l:.35+.65*Math.max(S(t,49.4,50.4)*(1-S(t,53.6,55)),S(t,62.6,64.4))+.35*on(t,67.4,69.6)};if(i==1)return{l:S(t,52.8,54.8)*(.8+.35*on(t,65.4,67.2))};
  if(i==2)return{x:mix(cx,PX,m),y:mix(.40,PY,S(t,56.8,58.4)*.45+m*.55),z:.35,l:S(t,56.6,57.6)*(1-up)*1.3};if(i==3)return{x:mix(cx+(T?.62:-.55)*(1-m)*(T?.0:1)-(T?.42*(1-m):0),PX,m),y:mix(T?.55:.35,PY,S(t,59.3,61)*.6+m*.4),z:.35,l:S(t,59.2,60.2)*(1-up),r:t*1.2,s:1.25};
  if(i==4||i==5){const f=i==4?on(t,67.4,69.8):on(t,65.4,67.3);return{x:PX,y:PY+.03*Math.sin(t*.9)+bye*.35,z:.32,s:Math.max(.001,up)*1.5,l:up*(.75+.75*f)*(1-bye),r:.14*Math.sin(t*.6)+(i==4?.18:-.18)*up,d:.5*bye}}return{}};
 // 5. everyone a step ahead of someone: a stair of people, hand to hand
 const cl=info('climb'),st=new Cloud(),dx=cl.wl[0]-cl.wr[0],dy=cl.wl[1]-cl.wr[1],R=2.7,N=24,da=2*Math.asin(dx/2/R);for(let i=0;i<N;i++){const a=i*da-1.9,x=Math.cos(a)*R,z=Math.sin(a)*R,y=(i-3)*dy;st.person('climb',{n:7200,x,y,z,yaw:Math.atan2(-Math.cos(a),-Math.sin(a)),L:1.7,g:i==3?1:i==4?2:i==5?3:0});for(const k of[-.02,.18])st.path(u=>{const q=a+(u-.5)*da*.95,r=R-.25+k*2.6;return[Math.cos(q)*r,y-.80,Math.sin(q)*r]},340,.55,0,.006)}st.done();
 const s5=new Cloud();two(s5);sheet(s5,PX,.58,.13,.17,4,1.4);sheet(s5,PX+.3,.58,.13,.17,4,1.4);s5.done();
 const sway=(t,a)=>.05*Math.sin((t-a)*.4);
 const shots=[...ident(),
 {t:6.4,tr:.01,k:s1,fade:t=>S(t,6.6,8.4),cam:t=>({d:mix(3.6,T?3.2:2.6,S(t,6.6,13.0))+(T?.5:.45)*S(t,13.0,15),yaw:-.85+.5*S(t,6.6,15),pitch:.14,eye:[0,mix(.12,T?.38:.36,S(t,12.6,15)),.2],y:T?.44:.46}),g:(i,t)=>i>=1&&i<=5?{l:S(t,[14.7,15.6,15.9,17.9,18.9][i-1],[15.5,16.2,16.8,18.4,19.7][i-1])*(i==5&&t>20.2?.55+.35*Math.sin(t*11)*Math.exp(-(t-20.2)*1.2):1),x:i==5?.02*Math.sin(t*23)*on(t,20,21.6,.2,.6):0}:i==11?{l:.8}:{}},
 ...[[22.8,2.0,s2],[HIT-.2,.26,s2b]].map(([t0,tr,k],n)=>({t:t0,tr,loose:n?0:.8,k,gain:1.15,cam:t=>({d:mix(T?4.0:3.5,T?3.6:2.9,S(t,23,HIT-.3))+1.5*S(t,HIT+.15,HIT+2.6),yaw:.42-.30*S(t,23,HIT)-.10*S(t,HIT,HIT+3),pitch:.05-.17*S(t,HIT,HIT+2.4),eye:[0,-.05+.8*S(t,HIT+.15,HIT+2.6),0],y:T?.46:.50}),g:plate,fade:t=>1+.8*Math.exp(-Math.max(0,t-HIT)*4)*(t>=HIT?1:0)})),
 {t:30.9,tr:1.7,loose:.6,k:s3,gain:1.05,cam:t=>({d:mix(4.3,T?3.9:3.6,S(t,31,46)),yaw:.10*Math.sin((t-31)*.22),eye:[0,T?-.02:-.02,0]}),g:outs},
 {t:47.0,tr:2.0,loose:.7,k:s4,cam:t=>({d:mix(T?2.7:2.2,T?4.2:3.1,S(t,51.4,55)),yaw:mix(.55,-.1,S(t,47,58))+.12*Math.sin((t-58)*.22)*S(t,58,60),pitch:.12,eye:[mix(cx,0,S(t,51.4,55)),mix(.22,T?.42:.20,S(t,51.4,55)),.2],y:T?.47:.47}),g:lesson},
 {t:72.8,tr:2.4,k:st,gain:1.7,cam:t=>{const k=S(t,81.5,89),a=mix(-.75,.45,(t-72.8)/11),f=mix(2.5,5.1,(t-72.8)/11);return{d:mix(T?3.6:3.1,T?13:10.5,k),yaw:a-1.571-1.0*k,pitch:mix(.06,.26,k),eye:[Math.cos(a)*R*(1-k),mix((f-3)*dy+.05,2.7,k),Math.sin(a)*R*(1-k)],y:T?.44:.46}},g:(i,t)=>i==1?{l:1+1.3*on(t,78.2,79.5,.3,.5)}:i==2?{l:1+1.3*on(t,79.7,81,.3,.5)}:i==3?{l:1+1.3*on(t,81.2,83.8,.3,.6)}:{}},
 {t:87.0,tr:2.4,k:'world',gain:1.1,cam:t=>({d:(T?5.6:6.2)-.9*S(t,87,96),y:T?.48:.53})},
 {t:95.8,tr:2.4,loose:.7,k:s5,cam:t=>({d:mix(T?3.7:2.8,T?4.2:3.3,S(t,96,110)),yaw:.40-.5*S(t,96,110),pitch:.12,eye:[0,.12,.2],y:T?.42:.46}),fade:t=>1-.72*S(t,107.4,108.4),g:(i,t)=>i==4?{l:.6+.5*Math.sin(t*1.3)**2}:{}}];
 return{shots,dur:cap.dur,t0:20,par:t=>({turn:1,spin:-.3+(t-87)*.09,grow:T?.8:1.5}),
 over:t=>{const y=T?H*.155:H*.135,z=T?92:84,sm=T?36:32;type('Liam and his mom are made up. Their lesson is real.',W/2,T?H*.93:H*.965,sm,on(t,9.6,13.8,.6,.6)*.85,{w:500,c:'#c8c8c8',ls:0});type('Meta DAX',W/2,y,z,on(t,54.5,73,.8,.8));type(T?'Every human being.\nAny subject. Any domain.\nFree, forever.':'Every human being. Any subject. Any domain.\nFree, forever.',W/2,T?H*.12:H*.09,T?66:54,on(t,90,96.2,1.2,.8));
  type('Start where they’re stuck.',W/2,T?H*.40:H*.42,T?88:92,S(t,107.6,108.6));type('daxfoundation.org/metadax',W/2,T?H*.50:H*.52,T?56:48,S(t,108,109),{w:500});type('MetaDAX Studios',W/2,T?H*.545:H*.57,T?32:28,S(t,108.4,109.4)*.75,{w:500,c:'#bbb'})},
 out:t=>1-S(t,110.9,111.9)}}
