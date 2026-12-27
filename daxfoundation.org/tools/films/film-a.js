// "The ring, the dot and the delta": what the DAX Foundation is for.
import {Cloud,S,on,mix,rnd,TALL,type,W,H,info} from './engine.js';import {ident,endShot,endType} from './ident.js';
export function make(cap){const hy=info('adult').heart[1];
 const dot=new Cloud();dot.glow(0,0,0,.035,9000,1.5,1).glow(0,0,0,.12,5000,.35,1).done();
 const per=new Cloud();per.person('adult',{y:-hy}).person('adult',{y:-hy,L:.5}).glow(0,0,.04,.035,9000,1.6,1).glow(0,0,.04,.10,5000,.4,1);
 for(let j=0;j<26;j++){const a=j/26*6.283,r0=.10+.05*rnd(),h=(rnd()-.5)*.35;per.path(u=>[Math.cos(a+u*2.6)*r0*(1-u*.3),h*(1-u)+(u-.5)*.3,Math.sin(a+u*2.6)*r0*.5+.02],700,.4,2,.003)}per.done();
 // the delta opening from the dot
 const fan=new Cloud();fan.glow(0,0,0,.035,9000,1.6,1).glow(0,0,0,.14,5000,.4,1);const Y=5;for(let j=0;j<120;j++){const u=j/119*2-1,w=.62*u,ph=rnd()*6,z=(rnd()-.5)*.5,e=Math.abs(u)>.96?2.4:1;fan.path(k=>{const q=k*k*Y;return[w*q+.03*Math.sin(q*3+ph)*k,-q,z*q*.6+.04*Math.cos(q*2.4+ph)*k]},1300,.75*e,3+(j%3),.004)}fan.done();
 const shots=[...ident(),
 {t:6.4,tr:.01,k:dot,fade:t=>S(t,7.6,10.4),cam:t=>({d:5.4-1.5*S(t,7,14.5)}),g:(i,t)=>i==1?{s:1+.12*Math.max(0,Math.sin(t*5.78))**8}:{}},
 {t:13.4,tr:2.6,loose:.55,k:per,cam:t=>({d:mix(3.7,3.3,S(t,13.4,17.6))-2.2*S(t,17.8,22.2)**1.5,yaw:-.55+.5*S(t,13.4,21),eye:[0,.03*(1-S(t,17,21)),0]}),g:(i,t)=>i==0?{l:1-.55*S(t,19,21.4)}:i==1?{s:1+.12*Math.max(0,Math.sin(t*5.78))**8}:{r:t*.5}},
 {t:20.9,tr:2.4,k:'out',gain:2.1,cam:t=>({d:mix(2.2,4.6,S(t,20.9,29)),yaw:.25*Math.sin(t*.12),pitch:-.15+.35*S(t,21,29)})},
 {t:28.2,tr:2.6,k:per,cam:t=>({d:mix(2.9,3.6,S(t,28.2,37)),yaw:.42-.5*S(t,28.5,37)}),g:(i,t)=>i==0?{l:.55+.45*S(t,31,34)}:i==1?{s:1.15+.12*Math.max(0,Math.sin(t*5.78))**8}:{r:t*.5}},
 {t:37.0,tr:2.2,loose:.4,k:fan,gain:1.15,cam:t=>({d:mix(4.4,3.0,S(t,38,45.4)),pitch:mix(0,1.12,S(t,40.0,45.2)),yaw:-.35*S(t,38.5,44),eye:[0,mix(0,-1.9,S(t,38.6,45.4)),0],y:mix(TALL?.36:.33,.5,S(t,38.4,44))}),g:(i,t)=>{const s=S(t,37.3+(i-3)*.35,41.5+(i-3)*.5);return i==1?{}:{s:Math.max(.001,s),l:.3+.7*s}}},
 {t:44.6,tr:1.4,k:'fall',gain:1.25,cam:t=>({roll:.25*S(t,44.6,50)})},
 {t:49.2,tr:2.2,k:'mark',cam:t=>({d:5.0-.7*S(t,49,54),yaw:-.35+.3*S(t,49,55)}),fade:t=>1-S(t,53.0,54.6)},
 {t:58.8,tr:.01,k:'mark',fade:t=>S(t,59.6,61.4),cam:t=>({d:mix(4.9,4.65,S(t,60,76)),yaw:.10*Math.sin((t-60)*.25)})},
 {t:85.6,tr:3.2,k:'world',gain:1.1,cam:t=>({d:5.0-.5*S(t,86,97)})}];
 return{shots,dur:cap.dur,t0:20,hole:t=>t>52.6&&t<62?{fade:S(t,52.8,55.2)*(1-S(t,59.4,61.4)),dive:.85*(1-S(t,53,59.5)),dot:1,delta:S(t,55,57.5),lx:-.5+.6*S(t,53,60),ly:.6*(1-S(t,53,59))}:null,
 par:t=>{const h=t<58?[.22,.22,1]:[Math.max(on(t,61.8,63.8),S(t,67,68)),Math.max(on(t,63.5,65.5),S(t,67,68)),Math.max(on(t,65.2,67.3),S(t,67,68))].map(x=>.16+.84*x);return{turn:t<58?0:S(t,71.2,75.2),hi:h.map(x=>x*(1+1.6*Math.exp(-((t-75.0)**2)/.25))),drop:S(t,44.2,50.2)*.95,spin:-.3+(t-85)*.06,grow:TALL?.8:1.5}},
 over:t=>{const y=TALL?H*.155:H*.135,z=TALL?92:84;type('Preservation',W/2,y,z,on(t,32.9,36.8,.8,.8));type('Expansion',W/2,y,z,on(t,49.6,53.2,.8,.8));type('DAX Foundation',W/2,y,z,on(t,78.2,86.2,1,.8));type('daxfoundation.org',W/2,TALL?H*.9:H*.105,TALL?56:52,S(t,94.6,95.8),{w:500});type('MetaDAX Studios',W/2,TALL?H*.945:H*.155,TALL?32:28,S(t,95,96.2)*.75,{w:500,c:'#bbb'})},
 out:t=>1-S(t,96.9,97.9)}}
