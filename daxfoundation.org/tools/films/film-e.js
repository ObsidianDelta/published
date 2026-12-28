// "What we tested, and what failed": 22 experiments on Meta DAX, 18 and 19 October 2026. Nobody real took part.
import {Cloud,S,on,mix,rnd,TALL,type,W,H,info,seed,chair} from './engine.js';import {ident,endShot,endType} from './ident.js';
import {box,frame,ring,orb,bead,floor,page,tick,cross,computer,table,sheet,head} from './kit.js';
export function make(cap){const A=cap.AT,E=cap.END,T=TALL,Z=T?1.3:1,PI=Math.PI,ad=info('adult'),fy=-.62,py=fy-ad.lo[1];
 // 1. something we made, on a table, and one of us leaning over it
 seed(31);const s1=new Cloud();s1.person('guide',{x:.5,y:-.053,yaw:-.3,g:0}).person('guide',{x:.5,y:-.053,yaw:-.3,g:0,L:.5});table(s1,-.04,T?.7:1.0,.24,.95,9);sheet(s1,0,-.03,.6,.15,.19,1,1.5);s1.glow(0,.02,.6,.1,2500,.5,1);chair(s1,.5,-.13,-.52,0,-.3,9);floor(s1,-.52,11);s1.done();
 // 2. twenty-two lamps: 11 passed, 2 passed with a warning, 5 settled nothing, 4 failed. Under them, a computer playing people
 const s2=new Cloud(),C=T?5:11,R=Math.ceil(22/C),gx=i=>(i%C-(C-1)/2)*(T?.42:.44),gy=i=>(T?1.1:.62)-Math.floor(i/C)*(T?.42:.48),cat=i=>i<11?3:i<13?4:i<18?5:6;
 for(let i=0;i<22;i++){const g=cat(i);orb(s2,gx(i),gy(i),0,.13,2600,.8,g);ring(s2,gx(i),gy(i),0,.17,600,.5,2);if(g==3||g==4)tick(s2,gx(i),gy(i),.14,.15,g+4,2.0,500);if(g==4)ring(s2,gx(i),gy(i),0,.21,1100,1.6,12);if(g==6)cross(s2,gx(i),gy(i),.14,.17,11,2.0,600)}
 const cy=T?-1.75:-.95;computer(s2,0,cy,.3,1.2,0,1);for(let k=0;k<4;k++)s2.person('adult',{n:9000,s:.55,x:(k<2?-1:1)*(.75+.5*(k%2)),y:cy+.05+.45,z:.2,g:13,L:.8});s2.done();
 const g2=(i,t)=>{const a=A['e4.0'],b=A['e4.1'],c=A['e4.2'],d=A['e4.3'],base=.16*S(t,A.e2-.5,A.e2+1);
  if(i==2)return{l:S(t,A.e2-.5,A.e2+1)};if(i==3)return{l:base+1.1*S(t,a,a+.6)};if(i==4)return{l:base+1.1*S(t,b,b+.6)};if(i==5)return{l:base+.38*S(t,c,c+.8)*(.75+.25*Math.sin(t*4))};if(i==6)return{l:base*(1-.8*S(t,d+.6,d+1.4))};
  if(i==7)return{l:S(t,a+.2,a+.8)};if(i==8)return{l:S(t,b+.2,b+.8)};if(i==12)return{l:S(t,b+.9,b+1.5)*(.6+.4*Math.sin(t*5)**2)};if(i==11)return{l:S(t,d+.5,d+1.1)};
  if(i==13)return{l:S(t,A['e2.2']-.3,A['e2.2']+.8)*(.35+.25*Math.sin(t*6))*(1-S(t,A.e4-1.5,A.e4-.3))};if(i==0||i==1)return{l:S(t,A['e2.1'],A['e2.1']+1)*(1-S(t,A.e4-1.5,A.e4-.3))};return{}};
 // 3. the age check: a gate that stands open, and eight small figures walking through it
 const s3=new Cloud();for(const s of[-1,1])s3.line([0,fy,s*.6],[0,fy+1.25,s*.6],2600,1.4,0,.008);s3.line([0,fy+1.25,-.6],[0,fy+1.25,.6],2200,1.4,0,.008);s3.line([0,fy+.62,-.6],[.5,fy+.62,-1.3],1500,.9,0,.006);
 for(let k=0;k<8;k++)s3.person('adult',{n:12000,s:.52,y:.52*(-ad.lo[1]),yaw:PI/2,g:1+k});floor(s3,fy,10,3.2);s3.done();
 const g3=(i,t)=>i>=1&&i<=8?{x:mix(-3.4,3.4,(t-A.e5+1.5-(i-1)*.62)/9),y:fy+.012*Math.sin(t*9+i*2),z:.12*Math.sin(i*2.3),l:1}:{};
 // 4. a closed room with private notes in it, and ten copies going out through the wall
 const s4=new Cloud();box(s4,[-.7,0,0],[1,1,1],1500,1.2,0);page(s4,-.7,0,0,.16,.22,1,1.3,7);s4.glow(-.7,0,0,.12,2200,.5,1);for(let k=0;k<10;k++)page(s4,0,0,0,.11,.15,2+k,1.2,6);s4.done();
 const g4=(i,t)=>{if(i<2||i>11)return{};const k=i-2,a=A['e6.1']+.2+k*.42,u=S(t,a,a+1.6);return{x:mix(-.7,.35+(k%5)*.36,u),y:mix(0,(k<5?.3:-.3),u),z:.1,s:mix(.5,1,u),l:S(t,a,a+.3)}};
 // 5. a session saved wrong (a page that falls apart) and a mark that is missed
 const s5=new Cloud();page(s5,-.85,0,0,.3,.42,0,1.3,10);for(let r=1;r<=4;r++)ring(s5,.85,0,0,r*.11,500+r*300,r==1?1.6:.8,1);bead(s5,0,0,0,.035,1500,1.8,2);s5.done();
 const g5=(i,t)=>i==0?{d:.12*S(t,A['e7.0']+.6,A['e7.0']+2.2)}:i==2?{x:mix(2.3,1.16,S(t,A['e7.1']+.4,A['e7.1']+1.5)),y:mix(.9,-.27,S(t,A['e7.1']+.4,A['e7.1']+1.5)),l:S(t,A['e7.1']+.3,A['e7.1']+.6)}:i==1?{l:.5+.5*S(t,A['e7.1']-.3,A['e7.1']+.5)}:{};
 // 6. a lesson with three wrong facts in it and one thing left out, and the person who has to look
 seed(12);const s6=new Cloud(),pw=.5,ph=.68,ly=i=>ph*.74-i*(ph*1.48/8);frame(s6,0,0,0,pw,ph,1500,1.2,0);for(let i=0;i<9;i++){if(i==5)continue;const wrong=[1,3,7].indexOf(i);s6.line([-pw*.76,ly(i),0],[pw*(.3+.4*rnd()),ly(i),0],700,.9,wrong<0?0:1+wrong,.004);if(wrong>=0)cross(s6,pw*.9+.14,ly(i),0,.11,1+wrong,2,600)}
 frame(s6,-pw*.1,ly(5),0,pw*.66,.045,500,1.6,4);s6.person('adult',{n:28000,x:1.35,y:py-.45+.45,z:.2,yaw:-.7,g:5});s6.done();
 const g6=(i,t)=>i>=1&&i<=3?{l:.75+1.6*S(t,A['e8.2']+.3+(i-1)*.45,A['e8.2']+.7+(i-1)*.45)}:i==4?{l:S(t,A['e8.3']+1.1,A['e8.3']+1.9)*(.6+.4*Math.sin(t*5)**2)}:i==5?{l:.12+1.1*S(t,A.e9,A.e9+1.2)}:{};
 // 7. one sentence becomes a short course; a week of learning in a small cube
 const s7=new Cloud();s7.line([-.9,.75,0],[.9,.75,0],2600,1.6,0,.006);for(let k=0;k<7;k++)page(s7,-.9+k*.3,-.05,-k*.16,.2,.28,1+k,1.1,7);box(s7,[0,0,0],[.26,.26,.26],900,1.6,8);s7.glow(0,0,0,.05,1500,1.4,8);s7.done();
 const g7=(i,t)=>i==0?{l:S(t,A['e10.1']-.6,A['e10.1']+.3)*(1-.7*S(t,A['e10.2']-.6,A['e10.2']+.4))}:i>=1&&i<=7?{l:S(t,A['e10.1']+.9+(i-1)*.22,A['e10.1']+1.4+(i-1)*.22)*(1-.8*S(t,A['e10.2']-.6,A['e10.2']+.4))}:i==8?{x:0,y:T?.3:.2,z:.6,r:t*.5,l:S(t,A['e10.2']-.3,A['e10.2']+.8),s:1.4}:{};
 // 8. real people, starting with adults who teach
 const s8=new Cloud();for(let k=0;k<7;k++){const a=-1.1+k*.37,r=2.2;s8.person('adult',{n:24000,x:Math.sin(a)*r,y:py,z:-Math.cos(a)*r+1.6,yaw:-a*.8,g:k==3?1:0})}floor(s8,fy,2,3.4);s8.done();
 const t2=A.e2-1.2,t3=A.e5-1.4,t4=A.e6-1.3,t5=A.e7-1.2,t6=A.e8-1.3,t7=A.e10-1.3,t9=A.e11-1.2,t10=A.e12-1.2,tE=E.e12+.6,gc=t=>({d:(T?5.4:4.6),y:T?.44:.47,yaw:.14*Math.sin(t*.13)});
 const shots=[...ident(),
 {t:6.4,tr:.01,k:s1,fade:t=>S(t,6.6,8.4),cam:t=>({d:mix(3.6,T?3.3:2.6,S(t,6.6,A.e2)),yaw:-.7+.6*S(t,6.6,A.e2),pitch:.2,eye:[0,.2,.3],y:T?.45:.47}),g:(i,t)=>i==1?{l:.8+.4*Math.sin(t*2)**2}:{}},
 {t:t2,tr:2.0,loose:.7,k:s2,g:g2,cam:t=>({...gc(t),eye:[0,mix(T?-.25:-.05,T?.3:.36,S(t,A.e4-1.5,A.e4+.5)),0],d:mix(T?6.6:4.3,T?4.6:3.7,S(t,A.e4-1.5,A.e4+.5))})},
 {t:t3,tr:2.0,loose:.7,k:s3,g:g3,cam:t=>({d:mix(4.0,3.3,S(t,t3,E.e5))*Z,yaw:mix(.5,1.05,S(t,t3,E.e5+1)),pitch:.2,eye:[0,-.05,0],y:T?.44:.48})},
 {t:t4,tr:2.0,loose:.7,k:s4,g:g4,cam:t=>({d:mix(3.2,3.7,S(t,t4,E.e6))*Z,yaw:mix(-.45,.2,S(t,t4,E.e6+1)),pitch:.12,eye:[mix(-.5,.3,S(t,A['e6.1'],E.e6)),0,0],y:T?.44:.48})},
 {t:t5,tr:1.8,loose:.7,k:s5,g:g5,cam:t=>({d:3.3*Z,yaw:.12*Math.sin((t-t5)*.4),eye:[0,0,0],y:T?.44:.5})},
 {t:t6,tr:2.0,loose:.7,k:s6,g:g6,cam:t=>({d:mix(3.3,4.1,S(t,A['e8.3'],A.e9+1.5))*(T?1.25:1),yaw:mix(-.3,.22,S(t,t6,E.e9)),eye:[mix(.1,.5,S(t,A['e8.3'],A.e9+1.5)),0,0],y:T?.46:.54})},
 {t:t7,tr:2.0,loose:.7,k:s7,g:g7,cam:t=>({d:mix(3.6,2.9,S(t,t7,E.e10))*Z,yaw:mix(.5,-.2,S(t,t7,E.e10)),pitch:.14,eye:[0,.1,0],y:T?.44:.48})},
 {t:t9,tr:2.0,loose:.7,k:s2,cam:t=>({...gc(t),eye:[0,T?.3:.36,0],d:mix(T?4.4:3.6,T?4.9:4.0,S(t,t9,t10))}),g:(i,t)=>i==0||i==1||i==13?{l:0}:i==5?{l:.5}:i==6?{l:.06}:{}},
 {t:t10,tr:2.2,loose:.7,k:s8,cam:t=>({d:mix(5.2,4.2,S(t,t10,tE))*Z,yaw:mix(-.3,.25,S(t,t10,tE+1)),pitch:.14,eye:[0,.1,.4],y:T?.45:.5}),g:(i,t)=>i==1?{l:1+.9*S(t,A['e12.1'],A['e12.1']+1.2)}:{}},
 endShot(tE,2.4)];
 const[hy,hz]=head(T,W,H),big=(s,a,b)=>type(s,W/2,hy,T?76:hz,on(tt,a,b,.5,.5));let tt=0;
 return{shots,dur:cap.dur,t0:20,par:t=>({turn:1,grow:T?.8:1.5}),
 over:t=>{tt=t;big('22 experiments',A['e2.0']+1.2,A.e3+.2);big('11 passed',A['e4.0'],A['e4.1']-.15);big('2 passed, with a warning',A['e4.1'],A['e4.2']-.15);big('5 didn’t settle anything',A['e4.2'],A['e4.3']-.15);big('4 failed',A['e4.3'],t3+.3);
  big('The age check: 8 of 8 got through',A['e5.2']-.4,t4+.2);big('Private notes: out, 10 times of 10',A['e6.2']-.3,t5+.2);big('3 wrong facts caught. 1 missing thing missed.',A['e8.3']+1,t7+.2);big('A week of learning, about 1 MB',A['e10.2']+1.2,t9+.2);big('All 22 are published',A['e11.0']+.8,t10+.2);
  type('18 and 19 October 2026. A model or a script played every person.',W/2,T?H*.93:H*.965,T?34:32,on(t,A['e2.1'],t7,.6,.6)*.85,{w:500,c:'#c8c8c8',ls:0,max:W*.9});
  endType(t,tE+1.2,'What we tested, and what failed')},
 out:t=>1-S(t,cap.dur-1.1,cap.dur-.1)}}
