// "The Teacher": a tribute. A stubborn idea, a machine that learns from examples, and what it takes to hand it on.
// Nobody named in the words is drawn: the idea is a light, his two students are two lights.
import {Cloud,S,on,mix,rnd,TALL,type,W,H,info,seed,chair} from './engine.js';import {ident,endShot,endType} from './ident.js';
import {box,frame,ring,orb,bead,floor,page,tick,cross,computer,stars,head} from './kit.js';
export function make(cap){const A=cap.AT,E=cap.END,T=TALL,PI=Math.PI,TAU=PI*2,pu=(t,a,w=.1)=>Math.exp(-((t-a)**2)/w),ad=info('adult'),li=info('listen');
 const thread=(c,a,b,n,L,g,j=.005)=>{for(let i=0;i<n;i++){const u=rnd();c.add(mix(a[0],b[0],u)+(rnd()-.5)*j,mix(a[1],b[1],u)+(rnd()-.5)*j,mix(a[2],b[2],u)+(rnd()-.5)*j,L*(.55+4*Math.pow(rnd(),14)),g,1)}};
 // 1. one light, and a crowd with its back to it
 seed(301);const s1=new Cloud(),fy=-.95;s1.glow(0,-.05,0,.05,4000,2.6,0);s1.glow(0,-.05,0,.2,3500,.5,0);ring(s1,0,-.05,0,.15,1200,1.1,0,'y');
 [[9,1.05,1],[14,1.75,2],[19,2.5,3]].forEach(([n,r,g])=>{for(let k=0;k<n;k++){const a=(k+.5*g)/n*TAU;s1.person('adult',{n:3600,x:Math.sin(a)*r*(T?.8:1),y:fy-ad.lo[1]*.9,s:.9,z:Math.cos(a)*r,yaw:a,g,L:1.25})}});floor(s1,fy,4,3.4);stars(s1,4000,12,5,.3);s1.done();
 const g1=(i,t)=>i==0?{y:.05*Math.sin(t*1.3),l:S(t,7,9)*(1+.18*Math.sin(t*4.7)+.12*Math.sin(t*11))}:i<=3?{l:.25+.55*S(t,A['x1.1']-.4+i*.3,A['x1.1']+1+i*.3),z:0,s:1+.10*S(t,A['x1.1']+1,A.x2)}:{};
 // 2. a wall of rules, line after line
 seed(303);const s2=new Cloud(),RW=[];for(let r=0;r<(T?18:15);r++)for(let c=0;c<(T?3:6);c++){const x=(c-(T?1:2.5))*(T?.86:1.02),y=(T?1.42:1.12)-r*(T?.145:.175),w=.3+.42*rnd(),g=Math.floor(r/(T?18:15)*8);s2.line([x-.4,y,0],[x-.4+w,y,0],560,1.5,g,.007);s2.glow(x-.45,y,0,.012,60,2,g)}stars(s2,4000,10,9,.3);s2.done();
 const g2=(i,t)=>{if(i<8){const q=A.x2+.2+i*.42;return{l:S(t,q,q+.35)*(.8+pu(t,q+.35,.05)),z:.7*(1-S(t,q,q+.5))}}return{}};
 // 3. a child on the floor, and examples drifting by, one after another
 seed(304);const s3=new Cloud(),py=-.8,hd=[li.head[0],py-li.lo[1]+li.head[1],li.head[2]];s3.person('listen',{y:py-li.lo[1],g:0,L:1.35});
 const shape=[c=>g=>{for(let k=0;k<6;k++){const a=k/6*TAU;ring(c,Math.cos(a)*.13,Math.sin(a)*.13,0,.085,330,1.6,g)}c.glow(0,0,0,.05,500,1.8,g);c.line([0,-.2,0],[0,-.5,0],300,1.4,g)},   // a flower
  c=>g=>{c.line([-.24,-.12,0],[.24,-.12,0],300,1.6,g);c.line([-.24,-.12,0],[-.14,-.26,0],180,1.6,g);c.line([.24,-.12,0],[.14,-.26,0],180,1.6,g);c.line([-.14,-.26,0],[.14,-.26,0],260,1.6,g);c.line([0,-.12,0],[0,.3,0],260,1.6,g);c.line([0,.3,0],[.2,-.05,0],260,1.6,g);c.line([0,-.05,0],[.2,-.05,0],180,1.6,g)}, // a boat
  c=>g=>{c.line([-.2,-.25,0],[.2,-.25,0],300,1.6,g);for(const s of[-1,1]){c.line([s*.2,-.25,0],[s*.2,.05,0],260,1.6,g);c.line([s*.26,.03,0],[0,.27,0],300,1.6,g)}frame(c,0,-.15,0,.05,.1,90,1.4,g)}, // a house
  c=>g=>{ring(c,0,0,0,.2,900,1.7,g);for(const s of[-1,1]){c.line([s*.19,.07,0],[s*.17,.3,0],180,1.7,g);c.line([s*.17,.3,0],[s*.06,.19,0],180,1.7,g);c.glow(s*.075,.04,0,.018,130,2,g);for(const q of[-.03,.02])c.line([s*.07,-.06,0],[s*.28,-.06+q*2,0],110,1.2,g)}}, // a cat
  c=>g=>{ring(c,0,.12,0,.17,800,1.6,g);ring(c,0,.12,0,.10,400,1.0,g);c.line([0,-.05,0],[0,-.32,0],320,1.8,g,.014)}, // a tree
  c=>g=>{ring(c,0,0,0,.1,500,2,g);c.glow(0,0,0,.06,500,1.6,g);for(let k=0;k<10;k++){const a=k/10*TAU;c.line([Math.cos(a)*.15,Math.sin(a)*.15,0],[Math.cos(a)*.25,Math.sin(a)*.25,0],90,1.6,g)}}]; // a sun
 shape.forEach((f,k)=>f(s3)(1+k));s3.glow(...hd,.12,1800,.9,8);floor(s3,py,9,2.8);stars(s3,5000,11,10,.4);s3.done();
 const g3=(i,t)=>{if(i>=1&&i<=6){const u=(t-A['x2.1']-.3)*.17-(i-1)*.165+.12,R=T?1.2:2.0;if(u<0||u>1)return{l:0};const a=mix(PI*.98,PI*.02,u);return{x:Math.cos(a)*R,y:hd[1]+.1+Math.sin(a)*(T?1.1:.72),z:.25,s:T?1.05:.85,l:S(u,0,.1)*(1-S(u,.9,1))*(1+1.1*Math.exp(-((u-.5)**2)/.01))}}if(i==8){const u=(t-A['x2.1']-.3)*.17/.165;return{l:.5+.9*Math.abs(Math.sin(u*PI))**6}}return{}};
 // 4. the machine: layers of points. A picture goes in, a guess comes out, the error runs back, and it tries again
 seed(305);const s4=new Cloud(),LY=T?[4,6,7,6,4,1]:[5,8,9,8,5,1],NY=6,dx=T?.36:.66,ND=LY.map((n,l)=>Array.from({length:n},(_,k)=>[(l-2.5)*dx,(k-(n-1)/2)*(T?.33:.30),(l==5?0:.28*Math.sin(k*2.1+l*1.7))]));
 ND.forEach((L,l)=>L.forEach(p=>{bead(s4,...p,l==5?.045:.026,l==5?1500:420,2,l);ring(s4,...p,l==5?.1:.062,l==5?700:260,1.2,l)}));for(let l=0;l<NY-1;l++)for(const a of ND[l])for(const b of ND[l+1])if(l==4||rnd()<.62){const n=T?190:210;for(let i=0;i<n;i++){const u=rnd();s4.add(mix(a[0],b[0],u),mix(a[1],b[1],u)+(rnd()-.5)*.004,mix(a[2],b[2],u),.62*(.55+4*Math.pow(rnd(),14)),6+l*2+(u<.5?0:1),1)}}
 const ix=ND[0][0][0]-(T?.0:.75),iy=T?1.4:0;shape[3](s4)(16);frame(s4,0,0,0,.36,.40,420,1.2,16);const tx=ND[5][0][0]+(T?0:.62),ty0=T?-.0:0;frame(s4,0,0,0,.13,.15,300,1.6,17);
 // where the answer should be: a ring; where the guess lands: a bead
 for(const[r,l]of[[.15,1.9],[.2,.8]])ring(s4,0,0,0,r,900,l,18);bead(s4,0,0,0,.045,1500,2.4,19);s4.path(u=>[0,-u,0],900,1.4,20,.006);stars(s4,5000,11,21,.35);s4.done();
 const R4=[[A['x3.0'],4.6],[A['x3.3']+.2,.95],[A['x3.3']+1.15,.75],[A['x3.3']+1.9,.6],[A['x3.3']+2.5,.5],[A['x3.3']+3.0,.45],[A['x3.3']+3.45,.45],[A['x3.3']+3.9,.45]],er=[.92,.62,.4,.25,.14,.07,.03,0];
 const g4=(i,t)=>{let r=0;R4.forEach(([a],k)=>{if(t>=a)r=k});const slow=r==0,a0=R4[r][0],fw=slow?S(t,a0+.2,A['x3.1']+.4):S(t,a0,a0+R4[r][1]*.55),bw=slow?S(t,A['x3.2']+1.4,A['x3.2']+3.0):S(t,a0+R4[r][1]*.5,a0+R4[r][1]),fx=mix(-3.2,3.6,fw),bx=mix(3.6,-3.6,bw),late=t>A.x4-.9,done=S(t,A.x4-.4,A.x4+.6);
  const wave=x=>(fw>0&&fw<1?1.9*Math.exp(-((x-fx)**2)/.5):0)+(bw>0&&bw<1?1.9*Math.exp(-((x-bx)**2)/.5):0),pos=T?[ND[5][0][0]-.0,-0,0]:[tx+.18,0,0];
  if(i<6)return{l:.45+.35*S(fx,(i-3.2)*1,(i-2.4)*1)+wave((i-2.5)*1.1)+.8*done};if(i<16){const l=Math.floor((i-6)/2)+((i-6)%2?.75:.25);return{l:.16+wave((l-2.5)*1.1)*.75+.1*r*.6+.7*done}}
  if(i==16)return{x:T?0:ix-.12,y:T?1.36:0,s:T?.72:1,l:S(t,A['x3.0']-.3,A['x3.0']+.3)*(late?1-.6*done:1)};if(i==17)return{l:0};
  const ex=T?[.0,-1.27]:[tx+.32,.0],e=(slow?er[0]:mix(er[r-1],er[r],fw)),sh=slow?S(t,A['x3.1'],A['x3.1']+.5):1;
  if(i==18)return{x:ex[0],y:ex[1],l:S(t,A['x3.1']-.4,A['x3.1']+.2)*(1+2*pu(t,A.x4+.1,.1))};if(i==19)return{x:ex[0]+(T?e*.9:0),y:ex[1]+(T?.0:e),l:sh*(1+.6*done)};if(i==20)return T?{l:0}:{x:ex[0],y:ex[1]+e,s:Math.max(.001,e),l:S(t,A['x3.2'],A['x3.2']+.4)*(e>.05?1:0)*(1-done)};return{}};
 // 5. he was right: a great medal of light with nothing engraved on it, and two beads that share it
 seed(306);const s5=new Cloud();for(const[r,l,n]of[[1.02,2.2,6000],[1.06,1.3,4000],[.93,.9,3500]])ring(s5,0,0,.0,r,n,l,0,'z',.012);for(let k=0;k<96;k++){const a=k/96*TAU;s5.line([Math.cos(a)*1.02,Math.sin(a)*1.02,-.05],[Math.cos(a)*1.02,Math.sin(a)*1.02,.05],40,1.4,0)}
 for(let k=0;k<72;k++){const a=k/72*TAU;s5.line([Math.cos(a)*1.25,Math.sin(a)*1.25,0],[Math.cos(a)*(1.5+(k%3?0:.35)),Math.sin(a)*(1.5+(k%3?0:.35)),0],110,1.3,1+k%4,.006)}
 const nn=[[-.45,0],[-.0,.36],[0,0],[0,-.36],[.45,.18],[.45,-.18]];nn.forEach(([x,y])=>{bead(s5,x,y,.02,.035,1100,2,5);ring(s5,x,y,.02,.08,400,1.2,5)});[[0,1],[0,2],[0,3],[1,4],[1,5],[2,4],[2,5],[3,4],[3,5]].forEach(([a,b])=>thread(s5,[...nn[a],.02],[...nn[b],.02],900,1.2,5));for(const g of[6,7]){bead(s5,0,0,0,.06,2200,2.4,g);ring(s5,0,0,0,.13,700,1.2,g)}stars(s5,7000,10,8,.5);s5.done();
 const g5=(i,t)=>{const a=A['x4.0'];if(i==0)return{l:S(t,a-.3,a+.6)*(1+1.6*pu(t,a+.6,.1))};if(i<=4)return{l:S(t,a+.2,a+1)*(.35+1.1*Math.max(0,Math.sin(t*2.4-i*PI/2))**3),r:0};if(i==5)return{l:S(t,a+.1,a+.9)};if(i==6||i==7){const s=i==6?-1:1,q=i==6?A['x4.2']-.2:A['x4.2']+2.6,an=t*.7+(s>0?PI:0),u=S(t,q,q+.8);return{x:Math.cos(an)*1.02,y:Math.sin(an)*1.02,z:.12,l:u*(1+pu(t,q+.8))}}return{}};
 // 6. two lights come in from the dark, and the great net wakes up
 seed(307);const s6=new Cloud(),NP=[];for(let k=0;k<9000&&NP.length<150;k++){const u=rnd()*2-1,a=rnd()*TAU,q=Math.sqrt(1-u*u),r=.35+.65*Math.cbrt(rnd()),p=[Math.cos(a)*q*r*(T?1.1:1.9),u*r*1.25,Math.sin(a)*q*r*1.5];if(NP.every(m=>Math.hypot(p[0]-m[0],p[1]-m[1],p[2]-m[2])>.24))NP.push(p)}
 NP.forEach((p,i)=>{const g=1+Math.min(9,Math.floor((Math.hypot(...p)/2.1)*10));bead(s6,...p,.024,170,1.9,g);NP.map((q,j)=>[Math.hypot(p[0]-q[0],p[1]-q[1],p[2]-q[2]),j]).sort((a,b)=>a[0]-b[0]).slice(1,5).forEach(([d,j])=>{if(j>i||rnd()<.3)thread(s6,p,NP[j],Math.round(220*d+20),.85,g)})});for(const g of[11,12]){bead(s6,0,0,0,.06,2600,2.6,g);ring(s6,0,0,0,.13,700,1.2,g)}stars(s6,6000,11,13,.4);s6.done();
 const jn=A['x5.1']+1.1,g6=(i,t)=>{if(i<=10){const q=jn+(i-1)*.16;return{l:.13+S(t,q,q+.3)*(.8+1.8*pu(t,q+.3,.05))}}if(i==11||i==12){const s=i==11?-1:1,u=S(t,A.x5-1.0,jn),r=mix(T?1.6:3.2,.0,u)+.16,a=(s>0?0:PI)+u*5+t*.6;return{x:Math.cos(a)*r,y:Math.sin(a)*r*.55,z:mix(2,0,u)*Math.sin(a)*.5+.3,l:S(t,A.x5-.9,A.x5)}}return{}};
 // 7. a wall of pictures, and it gets them right
 seed(308);const s7=new Cloud(),CX=T?3:5,CY=T?5:3,PC=[];for(let r=0;r<CY;r++)for(let c=0;c<CX;c++)PC.push([(c-(CX-1)/2)*(T?.78:.98),(CY-1)/2*(T?.78:.86)-r*(T?.78:.86)]);
 PC.forEach(([x,y],k)=>{const tmp=new Cloud();shape[(k*5+Math.floor(k/6))%6](tmp)(0);for(let i=0;i<tmp.n;i++)s7.add(tmp.P[i*4]*.82+x,tmp.P[i*4+1]*.82+y,0,tmp.P[i*4+3],1+k,1);frame(s7,x,y,0,.32,.34,330,1.1,1+k);tick(s7,x+.23,y-.23,.05,.16,17,2.4,260)});s7.line([0,-1.4,0],[0,1.4,0],1,0,0);stars(s7,4000,11,18,.35);s7.done();
 const g7=(i,t)=>{if(i>=1&&i<=15){const q=A['x6.1']-.5+(i-1)*.11;return{l:.18*S(t,A.x6-.6,A.x6+.4)+S(t,q,q+.25)*(.85+1.6*pu(t,q+.25,.03)),z:.12*S(t,q,q+.3)}}if(i==17)return{l:S(t,A['x6.2']-.1,A['x6.2']+.6)*(1+1.4*pu(t,A['x6.2']+.6)),z:.12};return{}};
 // 8. a computer in a bedroom, at night
 seed(309);const s8=new Cloud(),rx=T?1.05:1.7,ry=T?1.15:.95,rz=1.15,by=-ry;for(const z of[-rz,rz*.9])if(z<0){frame(s8,0,0,z,rx,ry,1700,1.0,0)}for(const s of[-1,1]){s8.line([s*rx,by,-rz],[s*rx,by,rz],1300,.8,0);s8.line([s*rx,ry,-rz],[s*rx,ry,rz],900,.5,0)}
 const bxx=T?-.42:-.95;box(s8,[bxx,by+.24,-.35],[.85,.16,1.5],900,1.4,1);box(s8,[bxx,by+.08,-.35],[.8,.16,1.45],350,.7,1);box(s8,[bxx,by+.4,-.93],[.56,.13,.26],420,1.5,1);box(s8,[bxx,by+.42,-1.12],[.9,.72,.05],420,1.0,1); // the bed
 const kx=T?.42:.62;box(s8,[kx,by+.68,-.8],[T?1.0:1.35,.04,.6],700,1.4,2);for(const s of[-1,1])for(const z of[-1.05,-.55])s8.line([kx+s*(T?.46:.64),by,z],[kx+s*(T?.46:.64),by+.68,z],320,1.1,2);computer(s8,kx-.05,by+.80,-.78,.95,3,4);box(s8,[kx+(T?.34:.5),by+.88,-.8],[.17,.36,.4],420,1.5,3);s8.glow(kx+(T?.34:.5),by+.95,-.58,.02,400,2.6,4);chair(s8,kx-.05,by+.45,by,-.2,PI,2);
 const wx=T?-.45:-.75,wy=.36;frame(s8,wx,wy,-rz,.36,.36,900,1.5,5);s8.line([wx,wy-.36,-rz],[wx,wy+.36,-rz],420,1.2,5);s8.line([wx-.36,wy,-rz],[wx+.36,wy,-rz],420,1.2,5);for(let k=0;k<26;k++)s8.glow(wx+(rnd()-.5)*.66,wy+(rnd()-.5)*.66,-rz-.4,.008,40,2.2,6);
 const cc=[kx-.05,by+1.09,-.7];NP.slice(0,60).forEach((p,i)=>{const q=[cc[0]+p[0]*.36,cc[1]+.55+p[1]*.36,cc[2]+.2+p[2]*.3];bead(s8,...q,.012,110,1.9,7+i%4);if(i%2)thread(s8,cc,q,170,.8,7+i%4)});s8.done();
 const g8=(i,t)=>{if(i==4)return{l:1.3+.3*Math.sin(t*7)};if(i>=7&&i<=10){const q=A['x6.2']+.7+(i-7)*.35;return{l:S(t,q,q+.5)*(1+.5*Math.sin(t*4+i))}}return{}};
 // 9. three beads: somebody said do it, somebody made it work, and the ring goes to the third
 seed(310);const s9=new Cloud(),B9=T?[[-.62,.75],[.62,.1],[0,-.85]]:[[-1.55,.05],[0,.05],[1.55,.05]];B9.forEach(([x,y],k)=>{bead(s9,x,y,0,.085,5200,2.4,k);orb(s9,x,y,0,.17,3200,1.0,k);ring(s9,x,y,0,.29,1200,1.1,k);ring(s9,x,y,0,.29,900,.9,k,'y')});thread(s9,[...B9[0],0],[...B9[1],0],3000,1.3,3);thread(s9,[...B9[1],0],[...B9[2],0],3000,1.3,4);
 for(const[r,l]of[[.52,2.2],[.56,1.1]])ring(s9,0,0,0,r,3600,l,5,'z',.01);for(let k=0;k<36;k++){const a=k/36*TAU;s9.line([Math.cos(a)*.64,Math.sin(a)*.64,0],[Math.cos(a)*(k%3?.72:.84),Math.sin(a)*(k%3?.72:.84),0],90,1.4,5)}stars(s9,6000,11,6,.45);s9.done();
 const q9=['x7.1','x7.2','x7.3'].map(k=>A[k]),g9=(i,t)=>{if(i<3)return{l:.12*S(t,A.x7-.6,A.x7+.4)+S(t,q9[i]-.1,q9[i]+.4)*(1+pu(t,q9[i]+.4))};if(i==3||i==4)return{l:S(t,q9[i-2]-.4,q9[i-2]+.2)*.8};if(i==5){const u=S(t,q9[2]+.7,q9[2]+1.5);return{x:B9[2][0],y:B9[2][1]+(1-u)*1.1,z:0,s:1+.6*(1-u),l:u*(1+1.8*pu(t,q9[2]+1.55,.06)),r:0}}return{}};
 // 10. a flame in the wind, long enough for two others to take it and run
 seed(311);const s0=new Cloud(),f0=-.95;s0.glow(0,0,0,.075,5200,2.6,0);s0.glow(0,0,0,.26,4200,.55,0);for(let i=0;i<30000;i++)s0.add((rnd()-.5)*(T?3.4:6),(rnd()-.5)*(T?4:3),(rnd()-.5)*3,.75*(.3+2.6*Math.pow(rnd(),10)),1+i%6,1);
 const cl0=info('climb');for(const g of[7,8]){s0.person('climb',{n:26000,y:f0-cl0.lo[1],yaw:PI/2*.92,g,L:1.35});{const y0=PI/2*.92,c0=Math.cos(y0),q0=Math.sin(y0),w=cl0.wr[2]>cl0.wl[2]?cl0.wr:cl0.wl;s0.glow(w[0]*c0+w[2]*q0+.04,f0-cl0.lo[1]+w[1]+.09,-w[0]*q0+w[2]*c0,.05,2400,2.8,g+2)}}floor(s0,f0,11,3);s0.done();
 const g0=(i,t)=>{const h=A['x8.3']-.3,k=S(t,h,h+1.1);if(i==0)return{x:.04*Math.sin(t*5.3),y:.1+.03*Math.sin(t*7),s:1+.18*Math.sin(t*9)*(1-k),l:(1+.35*Math.sin(t*13)*Math.sin(t*3))*(1-.25*k)};if(i<=6){const sp=.9+.25*i;return{x:(((t*sp+i)%2)-1)*1.4,l:(1-Math.abs((t*sp+i)%2-1))**.7*(1-.8*k)*S(t,A.x8-.5,A.x8+1)}}
  if(i>=7&&i<=10){const w=(i-7)%2,u=Math.max(0,t-h-.5-w*.35),x=(T?-.25:-.15)+u*(.42+w*.1);return{x:x-w*.25,z:w?-.5:.45,y:.045*Math.abs(Math.sin(t*5+w)),l:S(t,h+w*.35,h+.8+w*.35)*(i>8?1.2:1)}}return{}};
 // 11. he walks out of the great building, and the warning goes out over everybody
 seed(312);const sa=new Cloud(),bz=-1.7;for(let x=0;x<(T?3:6);x++)for(let y=0;y<(T?7:5);y++)box(sa,[(x-(T?1:2.5))*.62,-.95+.25+y*.5,bz],[.56,.44,.5],95,1.2,1+(x+y)%4,.004);bead(sa,0,0,0,.075,4200,2.6,0);ring(sa,0,0,0,.17,900,1.3,0);
 for(let r=0;r<6;r++)ring(sa,0,0,0,1,2600,2.0,6+r,'y',.008);for(let k=0;k<64;k++){const a=k*2.39996,r=.95+1.9*Math.sqrt(k/64);sa.person('adult',{n:1900,s:.42,x:Math.cos(a)*r*(T?.62:1.15),y:-.95-.42*ad.lo[1],z:Math.sin(a)*r*.75+.75,yaw:Math.atan2(-Math.cos(a),-Math.sin(a)),g:12+Math.min(5,Math.floor((r-.95)/1.9*6)),L:1.7})}floor(sa,-.95,18,3.4,0,.6);stars(sa,4000,12,19,.4);sa.done();
 const ot=t=>S(t,A['x9.0']+.8,A['x9.1']+.2),wr=A['x9.1']+.1,ga=(i,t)=>{const u=ot(t),z=mix(bz,.75,u),y=mix(-.35,-.1,u)+.05*Math.sin(t*1.6);if(i==0)return{x:0,y,z,l:S(t,A.x9-.8,A.x9)*(1+.7*S(t,wr,wr+1))};if(i<=4)return{l:mix(1.0,.34,u)};if(i>=6&&i<=11){const q=((t-wr)/3.6-(i-6)/6),f=q-Math.floor(q);return{x:0,y:mix(-.1,-.55,f),z:.75,s:.15+f*2.9,l:q<0?0:S(f,0,.08)*(1-f)**1.1*1.25}}
  if(i>=12&&i<=17){const q=wr+.6+(i-12)*.35;return{l:.22+S(t,q,q+.5)*(.7+.5*Math.max(0,Math.sin((t-wr)/3.6*TAU-(i-12)*.7))**3)}}return{}};
 // 12. the net again, at rest
 const t2=A.x2-1.1,t3=A['x2.1']-.9,t4=A.x3-1.2,t5=A.x4-.7+.2,t6=A.x5-1.4,t7=A.x6-1.0,t8=A['x6.2']-.9+.4,t9=A.x7-1.2,t10=A.x8-1.0,t11=A.x9-1.4,t12=A.x10-1.4,tE=E.x10+.7;
 const shots=[...ident(),
 {t:6.4,tr:.01,k:s1,gain:1.15,fade:t=>S(t,6.6,8.2),g:g1,cam:t=>{const k=S(t,6.4,t2+.6);return{d:mix(T?2.6:2.2,T?6.6:5.6,k),yaw:mix(-.4,.35,k),pitch:mix(.05,.33,k),eye:[0,mix(-.05,-.3,k),0],y:T?.47:.5}}},
 {t:t2,tr:1.3,loose:.8,k:s2,gain:1.1,g:g2,cam:t=>({d:mix(T?4.4:3.9,T?5.2:4.9,S(t,t2,t3+1)),yaw:mix(.55,.12,S(t,t2,t3+1)),pitch:-.05,eye:[0,0,0],y:T?.46:.5})},
 {t:t3,tr:1.4,loose:.9,k:s3,gain:1.1,g:g3,cam:t=>({d:mix(T?4.4:3.6,T?4.8:4.1,S(t,t3,t4+.6)),yaw:mix(-.3,.25,S(t,t3,t4+.6)),pitch:.06,eye:[0,T?.05:.0,0],y:T?.47:.5})},
 {t:t4,tr:1.4,loose:.8,k:s4,gain:1.15,g:g4,cam:t=>{const k=S(t,t4,t5+1);return T?{d:4.9,yaw:mix(-.45,.35,k),pitch:.05,eye:[0,.17,0],y:.46}:{d:mix(4.6,5.2,k),yaw:mix(-.35,.3,k),pitch:.07,eye:[.0,0,0],y:.5}}},
 {t:t5,tr:1.1,loose:.7,k:s5,gain:1.1,g:g5,cam:t=>({d:mix(3.4,T?5.9:5.2,S(t,t5,A['x4.2']+.4)),yaw:mix(-.7,.3,S(t,t5,t6+1)),pitch:.05,eye:[0,0,0],y:T?.46:.5})},
 {t:t6,tr:1.6,loose:.8,k:s6,gain:1.1,g:g6,cam:t=>({d:mix(T?6:5.6,T?4.4:3.9,S(t,t6,t7+.5)),yaw:mix(-.5,.45,S(t,t6,t7+1)),pitch:.08,eye:[0,0,0],y:T?.46:.5})},
 {t:t7,tr:1.3,loose:.9,k:s7,gain:1.05,g:g7,cam:t=>({d:mix(T?4.5:3.7,T?5.2:4.6,S(t,t7,A['x6.1'])),yaw:mix(-.4,.18,S(t,t7,t8+.8)),pitch:.0,eye:[0,0,0],y:T?.46:.5})},
 {t:t8,tr:1.3,loose:.7,k:s8,gain:1.15,g:g8,cam:t=>({d:mix(T?5.2:4.5,T?4.6:3.8,S(t,t8,t9+.6)),yaw:mix(.32,-.12,S(t,t8,t9+.8)),pitch:.12,eye:[mix(0,T?.05:.25,S(t,t8,t9)),-.1,-.3],y:T?.47:.5})},
 {t:t9,tr:1.4,loose:.7,k:s9,gain:1.1,g:g9,cam:t=>({d:mix(T?5:5,T?5.2:4.7,S(t,t9,t10)),yaw:mix(-.35,.25,S(t,t9,t10+1)),pitch:.06,eye:[0,0,0],y:T?.46:.5})},
 {t:t10,tr:1.4,loose:1,k:s0,gain:1.1,g:g0,cam:t=>{const h=A['x8.3']-.4,k=S(t,h,h+2.6);return{d:mix(mix(2.4,3.1,S(t,t10,h)),T?4.7:4.0,k),yaw:mix(-.2,.2,S(t,t10,t11)),pitch:.05,eye:[mix(0,T?.35:.75,k),mix(.05,-.1,k),0],y:T?.47:.5}}},
 {t:t11,tr:1.6,loose:.8,k:sa,gain:1.15,g:ga,cam:t=>{const u=ot(t),k=S(t,wr,wr+4);return{d:mix(mix(3.8,3.0,u),T?6.4:5.4,k),yaw:mix(-.35,.3,S(t,t11,t12+1)),pitch:mix(.06,.4,k),eye:[0,mix(-.05,T?-.35:-.45,k),mix(mix(bz,.4,u),.5,k)],y:T?.47:.5}}},
 {t:t12,tr:1.8,loose:.8,k:s6,gain:1.0,fade:t=>1,g:(i,t)=>i<=10?{l:.45+.35*Math.sin(t*1.4-i*.6)}:i==11||i==12?{x:Math.cos(t*.5+(i==11?PI:0))*(T?1.2:2.2),y:.35*Math.sin(t*.5+(i==11?PI:0)),z:.6*Math.sin(t*.5),l:1}:{},cam:t=>({d:mix(5.4,T?5.4:4.8,S(t,t12,tE)),yaw:(t-t12)*.05-.3,pitch:.1,eye:[0,0,0],y:T?.46:.48})},
 endShot(tE,2.4)];
 const[hy,hs]=head(T,W,H);let tt=0;const big=(s,a,b,z)=>type(s,W/2,hy,z||(T?76:hs),on(tt,a,b,.6,.6)),sub=(s,a,b)=>type(s,W/2,hy+(T?68:62),T?44:38,on(tt,a,b,.5,.6),{w:500,c:'#ddd'});
 return{shots,dur:cap.dur,t0:20,par:t=>({turn:1,grow:T?.8:1.5}),
 over:t=>{tt=t;big('A stubborn idea',10.6,t2+.3);big('Write it rules',A.x2+.4,t3+.4);big('Or let it learn',A['x2.1'],t4+.5);big('Guess. Get it wrong. Adjust.',A['x3.1'],t5+.4,T?68:0);big('Nobel Prize in Physics',A['x4.2'],t6+.5,T?80:0);sub('2024, with John Hopfield',A['x4.2']+.6,t6+.5);big('2012',A['x5.0']+1.2,t7+.4);big('Then they took it, and ran',A['x8.3'],t11+.4,T?70:0);big('He told people about the dangers',A['x9.0']+2.6,t12+.4,T?58:0);
  big('A tribute',A.x10+.1,tE-.1);sub('Our own commentary. Not affiliated with anyone named.',A['x10.1'],tE-.1);
  endType(t,tE+1.2,'The Teacher')},
 out:t=>1-S(t,cap.dur-1.1,cap.dur-.1)}}
