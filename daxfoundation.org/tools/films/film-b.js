// "Before words": what the Foundation is researching. Sound, movement, memory, and the colours of love.
import {chair,Cloud,S,on,mix,rnd,TALL,type,W,H,info} from './engine.js';import {ident,endType} from './ident.js';
export function make(cap){
 // an elder and a child, and the rings of a story going out from them
 const e=info('elder'),fl=-.62,ex=TALL?-.38:-.55,cx=TALL?.42:.62,st=new Cloud();
 st.person('elder',{x:ex,y:fl-e.lo[1],yaw:.85,g:0}).person('elder',{x:ex,y:fl-e.lo[1],yaw:.85,g:0,L:.5}).person('listen',{x:cx,y:fl-info('listen').lo[1],yaw:-1.05,g:1}).person('listen',{x:cx,y:fl-info('listen').lo[1],yaw:-1.05,g:1,L:.5});
 chair(st,ex,fl-e.lo[1]-.085,fl,0,.85,22,1.1);const hx=ex+.03,hy=fl-e.lo[1]+e.heart[1];st.glow(hx,hy,.05,.04,5000,1.6,2).glow(hx,hy,.05,.14,3000,.4,2);
 for(let r=0;r<18;r++){const R=.35+r*.17;st.path(u=>{const a=u*6.283,w=R*(1+.04*Math.sin(a*3+r)+.03*Math.sin(a*5-r*.6));return[ex+Math.cos(a)*w,fl-.01,Math.sin(a)*w]},Math.round(900+R*1500),.75,3+r,.012)}
 for(let j=0;j<34;j++){const a0=rnd()*6.28,r0=.25+rnd()*1.3,h=.9+rnd()*1.2;st.path(u=>[ex+Math.cos(a0+u*3.2)*r0*(.5+u*.8),fl+.05+u*h,Math.sin(a0+u*3.2)*r0*(.5+u*.8)-.2],420,.30,21,.004)}st.done();
 const story=t=>(i)=>i==0?{l:1-S(t,63.2,66.0),d:.35*S(t,63.0,66.4)}:i==22?{l:1-.55*S(t,63.4,66)}:i==2?{s:1,l:1+1.5*S(t,63.4,65.5)}:i>2&&i<21?{l:(.18+1.6*Math.pow(.5+.5*Math.sin(t*2.1-(i-3)*.42),6))*S(t,54.6+(i-3)*.16,56+(i-3)*.2)}:i==21?{l:S(t,56,60),r:t*.12}:{};
 const dummy=0,near=(t,a)=>Math.exp(-((t-a)**2)/.6);
 const shots=[...ident(),
 {t:6.6,tr:.01,k:'heart',fade:t=>S(t,7.4,12)*(.4+.6*S(t,11,15)),cam:t=>({d:6.2-2.2*S(t,7,15.6)})},
 {t:15.6,tr:1.8,k:'sound',gain:1.15,cam:t=>({d:4.4-.4*S(t,15.6,21),yaw:-.35+.3*S(t,15.6,21.5)})},
 {t:20.8,tr:1.8,k:'hand',cam:t=>({d:4.9-.9*S(t,21,25),yaw:.5-.45*S(t,21,26),pitch:.10})},
 {t:25.0,tr:1.8,k:'fall',gain:1.3,cam:t=>({roll:-.3*S(t,25,32)})},
 {t:31.6,tr:2,k:'sound',gain:1.15,cam:t=>({d:4.3-.7*S(t,32,39),yaw:.5-.75*S(t,32,39),pitch:-.06})},
 {t:38.4,tr:2.2,k:'world',gain:1.1,cam:t=>({d:5.2-1.1*S(t,38.4,45)})},
 {t:44.2,tr:2,k:'hand',cam:t=>({d:mix(5.0,TALL?3.4:2.7,S(t,44.4,51.5)),yaw:-.45+.45*S(t,44.4,51)}),fade:t=>1+1.1*near(t,50.2)},
 {t:53.4,tr:2.2,loose:.7,k:st,cam:t=>({d:mix(3.9,3.1,S(t,53.6,66)),yaw:-.25+.5*S(t,53.6,67),pitch:.30-.08*S(t,53,66),eye:[TALL?0:0,-.05,0]}),g:(i,t)=>story(t)(i)},
 {t:66.6,tr:2.4,k:'heart',cam:t=>({d:TALL?4.8-.9*S(t,66.6,81):5.4-.6*S(t,66.6,81),y:TALL?.42:.49}),fade:t=>1-.25*S(t,74,77)},
 {t:82.0,tr:2.2,k:'sound',gain:1.15,cam:t=>({d:4.4-.5*S(t,82,93),yaw:-.2+.35*S(t,82,94)}),fade:t=>1-.6*S(t,91,92.4)}];
 return{shots,dur:cap.dur,t0:22.9-2.0,par:t=>({drop:.1+.8*S(t,24.6,32.6),spin:-.3+(t-38)*.09,turn:1,grow:TALL?.8:1.5}),
 over:t=>{const y=TALL?H*.155:H*.135,z=TALL?92:84;type('Sound',W/2,y,z,on(t,33,44.2,.8,.8));type('Movement',W/2,y,z,on(t,45.6,53.4,.8,.8));type('Memory',W/2,y,z,on(t,55.4,66.4,.8,.8));type('What are the colours of love?',W/2,y,TALL?72:72,on(t,70.9,81.6,1,.8));
  type('What does love sound like?',W/2,TALL?H*.40:H*.42,TALL?88:92,S(t,91,92));type('daxfoundation.org',W/2,TALL?H*.50:H*.52,TALL?56:48,S(t,91.4,92.4),{w:500});type('MetaDAX Studios',W/2,TALL?H*.545:H*.57,TALL?32:28,S(t,91.8,92.8)*.75,{w:500,c:'#bbb'})},
 out:t=>1-S(t,94,94.9)}}
