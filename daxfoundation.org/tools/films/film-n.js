// "The record that stays yours": Nova DAX. Records that turn to dust, and one thread that doesn't. It is a design, not a thing that exists.
import {Cloud,S,on,mix,rnd,TALL,type,W,H,info,seed,chair} from './engine.js';import {ident,endShot,endType} from './ident.js';
import {box,frame,ring,orb,bead,floor,page,tick,cross,computer,stars,head} from './kit.js';
// dry land, as points on a ball of radius 1 (the same map the engine's Earth uses)
const RAW=await(await fetch('light.bin')).arrayBuffer(),DRY=new Uint8Array(RAW,16000*16),LANDP=[];
for(let i=0;i<40000;i++)if(DRY[i>>3]>>(i&7)&1){const n=i+.5,y=1-2*n/40000,q=Math.sqrt(1-y*y),l=n*Math.PI*(3-Math.sqrt(5));LANDP.push([q*Math.sin(l),y,q*Math.cos(l)])}
const TAU=6.2832,pulse=(t,a,w=.08)=>Math.exp(-((t-a)**2)/w);
// a key lying along x: its ring at the left, its teeth at the right. About .5 long
const key=(c,g,L=1.8)=>{ring(c,-.17,0,0,.085,1500,L,g);ring(c,-.17,0,0,.06,900,L*.7,g);for(const o of[-.008,.008])c.line([-.085,o,0],[.25,o,0],900,L,g,.004);for(const[x,h]of[[.17,.075],[.235,.095]])for(const o of[-.012,.012])c.line([x+o,0,0],[x+o,-h,0],300,L,g,.004);return c};
// a plant of beaded lines. Its points are put in groups g0..g0+G-1 by how far along the plant they are, so it can grow
const plant=(c,x,y,z,len,lev,g0,G,L,q=1)=>{const M=len*(1-Math.pow(.76,lev))/.24,gr=d=>g0+Math.min(G-1,Math.floor(d/M*G));
 const go=(p,dir,l,k,d0)=>{const side=[rnd()-.5,rnd()*.3,rnd()-.5],e=[0,1,2].map(j=>p[j]+dir[j]*l),n=Math.round((1500*l+90)*q);for(let i=0;i<n;i++){const u=rnd(),b=Math.sin(u*3.14)*.12*l;c.add(mix(p[0],e[0],u)+side[0]*b+(rnd()-.5)*.012*(k/lev+.2),mix(p[1],e[1],u)+side[1]*b+(rnd()-.5)*.004,mix(p[2],e[2],u)+side[2]*b+(rnd()-.5)*.012*(k/lev+.2),L*(.55+4*Math.pow(rnd(),14))*(.55+.45*k/lev),gr(d0+u*l),1)}
  c.glow(e[0],e[1],e[2],k==1?.022:.028,Math.round((k==1?90:260)*q),L*1.5,gr(d0+l));if(k<=1)return;const m=3,a0=rnd()*TAU;for(let i=0;i<m;i++){const a=a0+i*TAU/m+(rnd()-.5)*.5,w=.62+.2*rnd();let v=[dir[0]+Math.cos(a)*w,dir[1]+.12,dir[2]+Math.sin(a)*w];const h=Math.hypot(...v);go(e,v.map(s=>s/h),l*.76*(.85+.3*rnd()),k-1,d0+l)}};go([x,y,z],[0,1,0],len,lev,0);return c};
export function make(cap){const A=cap.AT,E=cap.END,T=TALL,Z=T?1.3:1,PI=Math.PI,ad=info('adult'),fy=-.62,py=fy-ad.lo[1];
 // 1. a walk past pages that turn to dust, to a door with an empty page behind it
 seed(51);const s1=new Cloud(),NP=8,gx=i=>-2.0+i*.68,DX=4.0;s1.person('adult',{y:py,yaw:PI/2,g:0});for(let i=0;i<NP;i++){page(s1,gx(i),.22,-.55,.25,.34,1+i,1.5,8);tick(s1,gx(i)+.15,-.02,-.54,.13,1+i,2,300)}
 for(const s of[-1,1])s1.line([DX,fy,s*.5],[DX,fy+1.78,s*.5],2400,1.6,10,.01);s1.line([DX,fy+1.78,-.5],[DX,fy+1.78,.5],1500,1.6,10,.01);s1.line([DX,fy,-.5],[DX,fy,.5],1200,.8,10,.01);
 frame(s1,DX+.75,.22,-.3,.25,.34,1100,1.5,11);for(let r=1;r<=7;r++)s1.path(u=>[-3+u*9,fy,-1.6+r*.4],1500,.16,12,.01);stars(s1,5000,14,12,.35);s1.done();
 const wx=t=>mix(-2.6,DX-.55,Math.min(1,Math.max(0,(t-6.6)/8.2))),hit=i=>6.6+8.2*(gx(i)+2.6+.35)/(DX+2.05);
 const g1=(i,t)=>{if(i==0){const m=1-S(t,14.3,14.8);return{x:wx(t),y:.012*Math.abs(Math.sin(t*4.4))*m}}if(i>=1&&i<=NP){const h=Math.min(hit(i-1)-.5,A['n1.1']+.4+i*.17),k=S(t,h,h+2.1);return{d:.5*k*k,y:.3*k,l:(1+1.2*pulse(t,h-.1,.1))*(1-Math.pow(k,2.4))*(1+1.3*k)}}if(i==10)return{l:.35+.8*S(t,A['n1.2']-.4,A['n1.2']+.6)};if(i==11)return{l:S(t,A['n1.2']+.9,A['n1.2']+1.8)*(.85+.15*Math.sin(t*5))};return{}};
 // 2. the thread that begins at a person's heart
 seed(52);const s2=new Cloud(),NB=54,hy=py+ad.heart[1],bz=i=>-.12-i*.52,am=i=>Math.min(1,i/5),wd=i=>am(i)*(.16+.0011*i*i),bx=i=>wd(i)*Math.sin(i*.42),by=i=>hy+.62*wd(i)*Math.sin(i*.42+1.3)-(.62*Math.sin(1.3)*.16*0),bg=i=>1+Math.min(18,Math.floor(i/2));
 s2.person('adult',{y:py,yaw:PI,g:0});for(let i=0;i<NB;i++){bead(s2,bx(i),by(i),bz(i),i?.035:.05,1000,1.5,bg(i));if(i)s2.line([bx(i-1),by(i-1),bz(i-1)],[bx(i),by(i),bz(i)],420,.7,bg(i),.005)}
 s2.glow(0,hy,-31,.5,5000,1.6,20);floor(s2,fy,21,2.4);stars(s2,8000,18,21,.45);s2.done();const a2=A['n2.0'];
 const g2=(i,t)=>i>=1&&i<=18?{l:S(t,a2-.5+(i-1)*.13,a2+(i-1)*.13)*(1+1.3*pulse(t,a2+(i-1)*.13,.1))}:i==20?{l:S(t,a2+2.2,a2+3.6)}:i==0?{l:1.1}:{};
 // 3. four kinds of bead
 seed(53);const s3=new Cloud(),D3=1.7,R3=.5;for(let k=0;k<4;k++){const x=k*D3;ring(s3,x,0,0,R3,2600,1.4,k);ring(s3,x,0,0,R3*1.07,1800,.7,k);ring(s3,x,0,0,R3,1200,.35,k,'y');ring(s3,x,0,0,R3,1200,.35,k,'x')}
 page(s3,0,0,0,.21,.29,4,1.5,8);cross(s3,D3-.2,0,0,.26,5,2.2,1500);tick(s3,D3+.2,0,0,.28,6,2.2,1500);
 s3.person('adult',{n:14000,s:.42,x:2*D3-.15,y:-.36+.42*-ad.lo[1],yaw:.7,g:7}).person('adult',{n:12000,s:.32,x:2*D3+.17,y:-.36+.32*-ad.lo[1],yaw:-.7,g:8});
 for(let r=1;r<=9;r++)s3.path(u=>{const a=u*TAU,q=r*.043+(.008*Math.sin(a*3+r)+.006*Math.sin(a*5-r))*r*.35;return[3*D3+Math.cos(a)*q,Math.sin(a)*q,0]},500+r*130,1.2,9);
 for(let k=-1;k<4;k++)for(let j=0;j<8;j++){const u=(j+.5)/8,x=mix(k*D3+R3*1.08,(k+1)*D3-R3*1.08,u);bead(s3,x,.03*Math.sin(u*TAU),0,.016,260,1.4,10)}for(let k=-1;k<4;k++)s3.line([k*D3+R3,0,0],[(k+1)*D3-R3,0,0],500,.5,10);stars(s3,6000,12,11,.4);s3.done();
 const w3=[A['n3.0'],A['n3.1'],A['n3.2'],A['n3.3']],own=[[0,4],[1,5,6],[2,7,8],[3,9]],g3=(i,t)=>{const k=own.findIndex(o=>o.includes(i));return k<0?{}:{l:(i>3?.05:.3)+(i>3?1:.8)*S(t,w3[k]-.25,w3[k]+.25)+1.2*pulse(t,w3[k]+.2,.05)}};
 // 4. one whole life: from a small child to an old person, and the thread over all of it
 seed(54);const s4=new Cloud(),X=T?1.0:2.15,f4=T?-.85:-.78,ch=info('listen'),up=info('upright'),el=info('elder'),P4=[[-X,.55],[-X*.42,.72],[X*.28,.84],[X,.84]];
 s4.person('listen',{s:.55,x:-X,y:f4-.55*ch.lo[1],yaw:.5,g:0}).person('upright',{s:.7,x:P4[1][0],y:f4-.7*up.lo[1],yaw:.25,g:1}).person('adult',{s:.8,x:P4[2][0],y:f4-.8*ad.lo[1],g:2}).person('elder',{s:.84,x:X,y:f4-.84*el.lo[1],yaw:-.4,g:3});
 chair(s4,P4[1][0],f4+.29,f4,0,.25,1);chair(s4,X,f4+.3,f4,0,-.4,3);
 const c0=[-X,f4-.55*ch.lo[1]+.02],c1=[X,f4-.84*el.lo[1]+.21],arc=u=>[mix(c0[0],c1[0],u),mix(c0[1],c1[1],u)+Math.pow(Math.sin(u*PI),.8)*(T?1.5:1.18),.12+.25*Math.sin(u*PI)],N4=T?34:44;
 for(let i=0;i<N4;i++){const u=i/(N4-1),p=arc(u),g=4+Math.min(17,Math.floor(u*18));bead(s4,p[0],p[1],p[2],.024+.012*(i==0||i==N4-1),620,1.6,g)}for(let k=0;k<18;k++)s4.path(u=>arc((k+u)/18),500,.7,4+k,.006);floor(s4,f4,22,T?2.2:3.2);s4.done();
 const a4=A['n4.0']-.1,b4=E.n4-.5,uu=t=>(t-a4)/(b4-a4),at4=[0,.29,.64,1],g4=(i,t)=>i<4?{l:.14+S(uu(t),at4[i]-.1,at4[i]+.04)}:i<22?{l:S(uu(t),(i-4)/18-.02,(i-4)/18+.06)*(1+1.6*pulse(uu(t),(i-3.5)/18,.004))}:{};
 // 5. a school, an employer, a platform: each reaches for the thread, and none of them keeps it
 seed(55);const s5=new Cloud(),bX=T?1.0:1.2,bZ=T?-1.4:-.9,bO=T?0:-1.15,pX=T?0:1.35,gy=T?fy+1.12:fy,wn=(x,y,z,w,h,g)=>frame(s5,x,y,z,w,h,60,.8,g);
 {const x=bO-bX,h=.62,w=T?.8:.95,z=bZ+.3;box(s5,[x,gy+h/2,bZ],[w,h,.6],700,1.3,1);for(const q of[-.3,.3]){s5.line([x-w/2,gy+h,bZ+q],[x,gy+h+.32,bZ+q],600,1.3,1);s5.line([x+w/2,gy+h,bZ+q],[x,gy+h+.32,bZ+q],600,1.3,1)}s5.line([x,gy+h+.32,bZ-.3],[x,gy+h+.32,bZ+.3],400,1.3,1);wn(x,gy+.16,z,.08,.16,1);for(const s of[-.36,-.22,.22,.36])wn(x+s*w,gy+.36,z,.045,.08,1);ring(s5,x,gy+h+.12,z,.06,250,1,1)}
 {const h=1.45,w=.6;box(s5,[bO,gy+h/2,bZ],[w,h,.6],900,1.3,2);for(let r=0;r<7;r++)for(let k=0;k<4;k++)wn(bO+(k-1.5)*.13,gy+.26+r*.17,bZ+.3,.04,.05,2)}
 {const w=T?.8:.95,h=.7;box(s5,[(bO+bX),gy+.62,bZ],[w,h,.14],900,1.3,3);frame(s5,(bO+bX),gy+.62,bZ+.08,w*.45,h*.42,500,.9,3);s5.line([(bO+bX),gy,bZ],[(bO+bX),gy+.27,bZ],500,1.3,3);s5.line([(bO+bX)-.25,gy,bZ],[(bO+bX)+.25,gy,bZ],500,1.3,3);for(let r=0;r<3;r++){frame(s5,(bO+bX)-w*.3,gy+.81-r*.18,bZ+.09,.05,.05,120,1,3);s5.line([(bO+bX)-w*.18,gy+.81-r*.18,bZ+.09],[(bO+bX)+w*.36,gy+.81-r*.18,bZ+.09],200,1,3)}}
 if(T)for(const z of[bZ-.5,bZ+.5])s5.line([-1.7,gy,z],[1.7,gy,z],1400,.6,8);
 s5.person('adult',{y:py,g:0,yaw:T?0:-.35});const coil=u=>{const a=u*TAU*2.25-1.2,r=.16+.3*Math.min(1,u*3);return[Math.sin(a)*r,hy-.0+(u<.12?0:(u-.12)*.62)-.32*S(u,.1,.5)*1.2,.12+Math.cos(a)*r*.85]};
 for(let i=0;i<30;i++){const p=coil(i/29);bead(s5,p[0],p[1],p[2],.02,520,1.7,7)}s5.path(coil,4200,.9,7,.006);bead(s5,0,hy,.16,.04,1500,1.7,7);
 [[bO-bX,gy+.75],[bO,gy+1.3],[bO+bX,gy+.8]].forEach((p,k)=>{for(let j=0;j<5;j++)s5.path(u=>{const v=u;return[mix(p[0],pX+(T?(k-1)*.3:-.3),v)+(j-2)*.09*(1-v),mix(p[1],hy+.05,v)+Math.sin(v*PI)*(T?.05:k==1?.3:.3+.2*(1-k))+(j-2)*.03*(1-v),mix(bZ+.3,k==1?-.1:.1,v)]},900,.9,4+k,.006)});floor(s5,fy,8,3.6);s5.done();
 const w5=[A['n5.1'],A['n5.2'],A['n5.3']],a5=A.n5-.7,g5=(i,t)=>{const m=S(t,A['n5.3']+.1,A.n6-.2);if(i==0||i==7)return{x:pX+(T?0:-.1)*m,z:(T?.9:1.0)*m,y:.01*Math.abs(Math.sin(t*4.4))*(m>0&&m<1?1:0),l:i==7?(.4+.5*S(t,A['n5.0']-.4,A['n5.0']+.3))*(1+.2*Math.sin(t*3))*(1-.35*m):.7+.4*S(t,A['n5.0']-.4,A['n5.0']+.3)};
  if(i>=1&&i<=3){const c=w5[i-1]+.15;return{l:(1+.7*pulse(t,c-.05,.04))*(1-.72*S(t,c,c+.7))}}if(i>=4&&i<=6){const c=w5[i-4]+.15,k=S(t,c,c+.8);return{l:S(t,a5+.6+(i-4)*.15,a5+1.6+(i-4)*.15)*(.8+.2*Math.sin(t*9+i))*(1-k),d:.3*k}}return{}};
 // 6. a key, and one bead that opens to somebody else, and closes again
 seed(56);const s6=new Cloud(),X6=T?.78:1.25,cy=.2,R6=.3;s6.person('adult',{x:-X6,y:py,yaw:.9,g:0}).person('adult',{x:X6,y:py,yaw:-.9,g:1});key(s6,2);
 for(const h of[1,-1]){const g=h>0?3:4;for(let k=0;k<7;k++){const b=k/7*PI/2,r=Math.cos(b)*R6;s6.path(u=>[Math.cos(u*TAU)*r,h*Math.sin(b)*R6,Math.sin(u*TAU)*r],k?700:1800,k?.8:1.5,g)}for(let k=0;k<8;k++){const a=k/8*TAU;s6.path(u=>[Math.cos(a)*Math.cos(u*PI/2)*R6,h*Math.sin(u*PI/2)*R6,Math.sin(a)*Math.cos(u*PI/2)*R6],420,.8,g)}}
 page(s6,0,0,0,.13,.17,5,1.6,6);s6.glow(0,0,0,.09,1500,.7,5);for(let j=0;j<7;j++)s6.path(u=>[mix(R6*.6,X6-.12,u),mix(cy,hy,u)+(j-3)*.045*Math.sin(u*PI)*1.3,mix(0,.1,u)],800,.9,6,.006);
 floor(s6,fy,8,2.8);s6.done();
 const o1=A['n6.1']+1.75,o2=A['n6.2']+.35,opn=t=>S(t,o1,o1+.8)*(1-S(t,o2+.3,o2+1.0)),hd=[-X6+.23,py-.06,.12],kp=t=>S(t,o1-1.1,o1-.2)*(1-S(t,o2+.7,o2+1.5)),g6=(i,t)=>{const o=opn(t),k=kp(t);
  if(i==2){const s=mix(1.25,1.05,k),lit=S(t,A['n6.0']-.4,A['n6.0']+.3);return{x:mix(hd[0]+.12,-R6-.17,k),y:mix(hd[1]+.02,cy,k),z:mix(hd[2]+.16,.12,k),s,l:lit*(1+.9*pulse(t,A['n6.0']+.2,.15)+.7*pulse(t,o1-.1,.05))}}
  if(i==3)return{y:cy+.23*o,l:.9+.5*pulse(t,o2+1,.05)};if(i==4)return{y:cy-.23*o,l:.9+.5*pulse(t,o2+1,.05)};if(i==5)return{y:cy,l:.12+1.1*o};if(i==6)return{l:o*(.8+.2*Math.sin(t*8))};if(i==1)return{l:.14+.95*o};if(i==0)return{l:1.05};return{}};
 // 7. a ring closes round every bead; something tries to change one, and can't
 seed(57);const s7=new Cloud(),N7=40,z7=i=>.8-i*.72,x7=i=>.14*Math.sin(i*.5),y7=i=>.09*Math.sin(i*.41+1),K7=7;for(let i=0;i<N7;i++){bead(s7,x7(i),y7(i),z7(i),.05,1100,1.5,20);if(i)s7.line([x7(i-1),y7(i-1),z7(i-1)],[x7(i),y7(i),z7(i)],420,.7,20,.005);}
 for(let i=0;i<18;i++){ring(s7,0,0,0,.19,1700,1.5,i);ring(s7,0,0,0,.215,900,.8,i)}for(let i=18;i<N7;i++)ring(s7,x7(i),y7(i),z7(i),.19,700,1,21);
 for(let j=0;j<900;j++){const a=rnd()*TAU,b=rnd()*2-1,q=Math.sqrt(1-b*b),r=.03+.06*Math.pow(rnd(),2);s7.add(Math.cos(a)*q*r,b*r,Math.sin(a)*q*r,1.5,22)}s7.line([0,0,0],[.4,.26,.1],900,1.1,22,.02);stars(s7,7000,16,23,.45);s7.done();
 const a7=A['n7.0'],t7i=i=>a7-.6+i*.3,hit7=A['n7.0']+3.0,g7=(i,t)=>{if(i<18){const k=S(t,t7i(i),t7i(i)+.4);return{x:x7(i),y:y7(i),z:z7(i),s:2.1-1.1*k,l:k*(1+2*pulse(t,t7i(i)+.4,.04)+(i==K7?2.4*pulse(t,hit7,.05):0))}}if(i==21)return{l:S(t,t7i(16),t7i(22))};
  if(i==22){const k=S(t,hit7-.9,hit7),o=S(t,hit7,hit7+.9);return{x:x7(K7)+mix(1.3,.2,k)+.7*o,y:y7(K7)+mix(.85,.13,k)+.45*o,z:z7(K7)+.05,l:S(t,hit7-.9,hit7-.5)*(1-o),d:.35*o}}return{}};
 // 8. the seed, and the whole plant
 seed(63);const s8=new Cloud(),f8=-1.0;s8.glow(0,f8,0,.07,3500,1.8,0);s8.glow(0,f8,0,.2,2500,.5,0);plant(s8,0,f8,0,.56,5,1,19,1.35,.9);
 for(let k=0;k<9;k++){const a=k/9*TAU;s8.path(u=>[Math.cos(a+u*.9)*u*.5,f8-.02-.16*u*Math.sin(u*2+k),Math.sin(a+u*.9)*u*.5],420,.7,20,.005)}s8.person('adult',{n:15000,s:.3,x:.52,y:f8-.3*ad.lo[1],z:.35,yaw:-1.0,g:21});floor(s8,f8,22,3);stars(s8,6000,14,23,.4);s8.done();
 const b8=A['n8.1'],d8=A['n8.2'],g8=(i,t)=>{if(i==0)return{l:(.4+.8*S(t,A['n8.0']-.6,A['n8.0']+.4))*(1+.15*Math.sin(t*3))};if(i>=1&&i<20){const a=i<4?b8+.8+(i-1)*.5:d8-.5+(i-4)*.14;return{l:S(t,a,a+.5)*(1+1.2*pulse(t,a+.4,.1))}}if(i==20)return{l:S(t,b8,b8+1.6)};if(i==21)return{l:1.1};return{}};
 // 9. only the seed is real: a frame going up round it, and the plant no more than dust above
 seed(63);const s9=new Cloud(),f9=-.62,sy=f9+.42;plant(s9,0,sy,0,.4,5,16,1,.5,.35);orb(s9,0,sy,0,.12,4000,1.2,0);s9.glow(0,sy,0,.08,3500,1.4,0);s9.glow(0,sy,0,.24,2500,.35,0);
 const Bw=.42,Eg=[];for(const a of[-1,1])for(const b of[-1,1]){Eg.push([[a*Bw,-Bw,b*Bw],[a*Bw,Bw,b*Bw]]);Eg.push([[-Bw,a*Bw,b*Bw],[Bw,a*Bw,b*Bw]]);Eg.push([[a*Bw,b*Bw,-Bw],[a*Bw,b*Bw,Bw]])}Eg.sort((p,q)=>(p[0][1]+p[1][1])-(q[0][1]+q[1][1]));Eg.forEach((e,k)=>{s9.line([e[0][0],e[0][1]+sy,e[0][2]],[e[1][0],e[1][1]+sy,e[1][2]],1300,1.6,1+k,.006);for(const p of e)s9.glow(p[0],p[1]+sy,p[2],.018,120,1.3,1+k)});
 for(const[x,z,y]of[[-.95,.25,1.2],[.95,.25,-1.2]])s9.person('adult',{n:22000,s:.62,x:x*(T?.84:1.05),y:f9-.62*ad.lo[1],z,yaw:y,g:14});floor(s9,f9,15,2.6);stars(s9,5000,14,17,.4);s9.done();
 const b9=A['n9.1'],g9=(i,t)=>{if(i==0)return{l:.7+.6*S(t,b9,b9+1)+.15*Math.sin(t*3)};if(i>=1&&i<=12){const e=Eg[i-1],m=[0,1,2].map(j=>(e[0][j]+e[1][j])/2),a=b9-.1+(i-1)*.17,k=S(t,a,a+.6),o=(1-k)*1.6;return{x:m[0]*o,y:(m[1]+.3)*o,z:m[2]*o,l:k*(1+1.3*pulse(t,a+.6,.03))}}if(i==14)return{l:.45+.7*S(t,b9-.3,b9+.7)};if(i==16)return{l:.55*(1-S(t,b9-.2,b9+1.4)),d:.02+.14*S(t,b9-.2,b9+1.6)};return{}};
 // 10. the beginning of a record: a person on the Earth, and the thread that starts with them
 seed(58);const s10=new Cloud(),RE=2.3,cE=-RE-.5,tl=-.95,ct=Math.cos(tl),st=Math.sin(tl);for(let i=0;i<80000;i++){const p=LANDP[Math.floor(rnd()*LANDP.length)],x=-p[0]*-1,y=p[1]*ct-p[2]*st,z=p[1]*st+p[2]*ct,j=()=>(rnd()-.5)*.012;s10.add((x+j())*RE,(y+j())*RE,(z+j())*RE,.9*1.9+9*Math.pow(rnd(),16),0,1,x,y,z)}
 for(let r=1;r<30;r++){const b=r/30*PI,q=Math.sin(b),h=Math.cos(b);for(let i=0;i<900*q;i++){const a=rnd()*TAU;s10.add(Math.cos(a)*q*RE,h*RE,Math.sin(a)*q*RE,.5,0,1,Math.cos(a)*q,h,Math.sin(a)*q)}}
 const sP=.72,pY=-.5-sP*ad.lo[1],h10=pY+sP*ad.heart[1];s10.person('adult',{s:sP,y:pY,yaw:.35,g:1});const th=u=>{const v=u*u*.15+u*.85,a=1.25+v*4.6,r=.32*(1-Math.exp(-v*14))+v*(T?.85:1.8);return[Math.sin(a)*r,h10+v*(T?1.55:.95)+.06*Math.sin(u*17)*u,.1+Math.cos(a)*r*.9-v*1.2]};
 for(let i=0;i<54;i++){const u=i/53,p=th(u);bead(s10,p[0],p[1],p[2],i?.02:.04,480,1.6,2+Math.min(17,Math.floor(u*18)))}for(let k=0;k<18;k++)s10.path(u=>th((k+u)/18),420,.8,2+k,.006);stars(s10,9000,18,21,.5);s10.done();
 const a10=A['n10.0']+.4,b10=E.n10-.5,g10=(i,t)=>{if(i==0)return{y:cE,r:t*.03};if(i==1)return{l:1.15};if(i>=2&&i<20){const a=mix(a10,b10,(i-2)/18);return{l:S(t,a,a+.4)*(1+1.4*pulse(t,a+.4,.1))}}return{}};
 const t2=A.n2-1.1,t3=A.n3-1.0,t3b=A['n3.3']-.2,t4=A.n4-1.2,t5=A.n5-1.1,t6=A.n6-1.0,t7=A.n7-1.0,t8=A.n8-1.1,t9=A.n9-1.1,t10=A.n10-1.75,tE=E.n10+.6;
 const c4={y:T?.48:.52};
 const C5=t=>({d:mix(T?6.6:4.9,T?6.1:4.5,S(t,t5,A.n6)),yaw:mix(.3,T?-.2:-.1,S(t,t5,A.n6)),pitch:.13,eye:[T?0:-.3,T?.62:.08,-.25],y:T?.47:.52});
 const shots=[...ident(),
 {t:6.4,tr:.01,k:s1,gain:1.2,fade:t=>S(t,6.5,7.8),g:g1,cam:t=>{const k=S(t,A['n1.2']-1,A['n1.2']+1.4);return{d:mix(3.9,3.9,k)*(T?1.12:1),yaw:mix(-.62,.3,S(t,7,A['n1.2']+1.5)),pitch:.1,eye:[wx(t)+mix(.35,.55,k),.14,-.1],y:T?.45:.5}}},
 {t:t2,tr:2.0,loose:.8,k:s2,gain:1.2,g:g2,cam:t=>{const k=S(t,a2+1.3,t3+1.2);return{d:mix(T?4.6:4.5,2.5,S(k,.45,.95)),yaw:mix(1.0,T?.2:.42,S(t,t2+.5,a2+3.6)),pitch:mix(.1,.05,k),roll:.08*Math.sin(k*3.1),eye:[0,mix(.2,hy,k),mix(T?-.4:-.9,-11,k)],y:T?.46:.52}}},
 {t:t3,tr:1.5,loose:.8,k:s3,gain:1.25,g:g3,cam:t=>{const e=[1,2,3].reduce((s,k)=>s+S(t,w3[k]-.75,w3[k]+.05),0);return{d:mix(T?3.3:2.6,T?2.9:2.4,S(t,t3,t3b)),yaw:.22*Math.sin((t-t3)*.9+.6),pitch:.06,eye:[e*D3,0,0],y:T?.46:.5}}},
 {t:t3b,tr:1.1,loose:.5,k:'rings',gain:1.15,cam:t=>({d:mix(4.9,3.7,S(t,t3b,t4+1))*(T?1.12:1),yaw:-.2+.3*S(t,t3b,t4+1.5),y:T?.46:.48})},
 {t:t4,tr:1.8,loose:.7,k:s4,gain:1.2,g:g4,cam:t=>({d:mix(T?5.4:4.8,T?5.0:4.5,S(t,t4,t5)),yaw:mix(.42,-.32,S(t,t4,t5+.5)),pitch:.1,eye:[0,T?.05:-.02,0],...c4})},
 {t:t5,tr:1.7,loose:.7,k:s5,gain:1.2,g:g5,cam:C5},
 {t:t6,tr:1.7,loose:.7,k:s6,gain:1.2,g:g6,cam:t=>{const k=S(t,A['n6.0']+.9,o1),c=S(t,o2,o2+1.4);return{d:mix(T?4.4:3.7,T?4.6:3.8,k),yaw:mix(-.28,.24,S(t,t6,t7+1)),pitch:.1,eye:[mix(T?-.2:-.7,0,k),mix(.05,.13,k),0],y:T?.46:.52}}},
 {t:t7,tr:1.7,loose:.8,k:s7,gain:1.25,g:g7,cam:t=>{const k=S(t,t7,hit7-.4);return{d:mix(3.3,1.8,k)*(T?1.15:1),yaw:mix(-.3,-.56,k),pitch:mix(.05,.14,k),roll:.1*Math.sin(k*3.1),eye:[mix(0,x7(K7)+.08,k),mix(0,y7(K7),k),mix(-1.3,z7(K7),k)],y:T?.46:.52}}},
 {t:t8,tr:1.8,loose:.7,k:s8,gain:1.2,g:g8,cam:t=>{const k=S(t,b8+.6,E.n8-.6);return{d:mix(T?2.1:1.7,T?4.9:3.9,k),yaw:mix(-.5,.5,S(t,t8,t9+1.5)),pitch:mix(.22,.06,k),eye:[mix(.18,0,k),mix(f8+.18,T?-.05:-.06,k),0],y:T?.48:mix(.54,.52,k)}}},
 {t:t9,tr:1.8,loose:.6,k:s9,gain:1.2,g:g9,cam:t=>{const k=S(t,t9+1,b9+1.4);return{d:mix(T?4.8:3.9,T?3.9:2.9,k),yaw:mix(.5,-.3,S(t,t9,t10+1)),pitch:mix(.08,.18,k),eye:[0,mix(.45,-.16,k),0],y:T?.47:.52}}},
 {t:t10,tr:2.0,loose:.8,k:s10,gain:1.2,g:g10,cam:t=>{const k=S(t,A['n10.0']+.6,tE+.6);return{d:mix(T?3.4:2.9,T?5.6:5.0,k),yaw:mix(-.35,.3,S(t,t10,tE+1)),pitch:mix(.12,.2,k),eye:[0,mix(.1,T?.1:-.02,k),0],y:T?.46:.5}}},
 endShot(tE,2.4)];
 // where a place in the scene lands on the screen, for the names under the three buildings
 const proj=(c,p)=>{const a=Math.cos(c.yaw),b=Math.sin(c.yaw),q=Math.cos(c.pitch),s=Math.sin(c.pitch),x=p[0]-c.eye[0],y=p[1]-c.eye[1],z=p[2]-c.eye[2],h=(T?430:320)*4.2/(c.d-(-q*b*x+s*y+q*a*z));return[W/2+(a*x+b*z)*h,H*c.y-(s*b*x+q*y-s*a*z)*h]};
 const[ty,tz]=head(T,W,H),big=(s,a,b,z)=>type(s,W/2,ty,z||(T?76:tz),on(tt,a,b,.5,.5));let tt=0;
 return{shots,dur:cap.dur,t0:20,par:t=>({turn:1,grow:T?.8:1.5}),
 over:t=>{tt=t;big('Nova DAX',a2,t3+.4,T?120:116);
  big('What you learned',w3[0]-.1,w3[1]-.1);big('What you tried',w3[1]-.05,w3[2]-.1);big('Who guided you',w3[2]-.05,w3[3]-.1);big('Your memories',w3[3]-.05,t4+.6);
  big('It’s yours',A['n5.0'],t6+.3);if(t>t5&&t<A.n6){const c=C5(t);[['the school',bO-bX,gy+1.12],['the employer',bO,gy+1.62],['the platform',bO+bX,gy+1.14]].forEach(([s,x,y],k)=>{const p=proj(c,[x,y,bZ]);type(s,p[0],p[1],T?32:32,S(t,a5+.8,a5+1.5)*(1-.65*S(t,w5[k]+.15,w5[k]+.8))*(1-S(t,t6-.3,t6+.4)),{w:500,c:'#ddd'})})}
  big('You hold the key',A['n6.0'],o1-.5);big('Shared, if you choose',o1-.1,o2+.1);big('And taken back',o2+.3,t7+.4);big('Every entry is signed',A['n7.0'],t8+.3);
  big('Meta DAX: the seed',b8,d8-.2);big('Nova DAX: the whole plant',d8,t9+.4,T?68:tz);big('Not built yet',A['n9.0']-.2,t10+.5,T?96:96);
  type('Nova DAX is a design. It is not built yet.',W/2,T?H*.93:H*.965,T?36:32,(on(t,a2+.8,t10+.5,.6,.5))*.85,{w:500,c:'#c8c8c8',ls:0});
  endType(t,tE+1.2,'Nova DAX')},
 out:t=>1-S(t,cap.dur-1.1,cap.dur-.1)}}
