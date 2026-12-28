// "What would you play?": the Sound Lab. One small strand of light, made of five threads and five notes, is "your sound":
// it is made, sent, changed, asked about, kept, erased, and made again.
import {chair,Cloud,S,on,mix,rnd,TALL,type,W,H,info,seed} from './engine.js';import {ident,endShot,endType} from './ident.js';
import {frame,ring,orb,bead,floor,cross,tick,stars,head} from './kit.js';
const TAU=6.2832,LAND=40000,raw=await(await fetch('light.bin')).arrayBuffer(),dry=new Uint8Array(raw,16000*16),bump=(t,a,w)=>Math.exp(-((t-a)**2)/w);
// the strand, about 2 long, along x. v: 0 the sound as first made, 1 the same five notes after somebody changed them
const BU=[.13,.32,.5,.69,.87],mid=(u,v)=>{const e=Math.pow(Math.sin(Math.PI*u),.7);return v?e*(.34*Math.sin(TAU*1.35*u+2.6)+.09*Math.sin(TAU*5*u)):e*.25*Math.sin(TAU*2.6*u)},
 thr=(u,k,v)=>{const e=Math.sin(Math.PI*u),a=u*TAU*(v?2.4:1.5)+k*TAU/5,r=(v?.13:.1)*e+.004;return[(u-.5)*2,mid(u,v)+Math.cos(a)*r,Math.sin(a)*r]};
const strand=(c,g,v=0,n=2400,L=1,x=0,y=0,z=0,s=1,m=900,j=.008)=>{for(const u of BU)bead(c,x+(u-.5)*2*s,y+mid(u,v)*s,z,.045*s,m,1.5*L,g);for(let k=0;k<5;k++)c.path(u=>{const p=thr(u,k,v);return[x+p[0]*s,y+p[1]*s,z+p[2]*s]},n,L,g,j*s);return c};
export function make(cap){const A=cap.AT,E=cap.END,T=TALL,Z=T?1.3:1,PI=Math.PI,ad=info('adult'),fy=-.62,py=fy-ad.lo[1],hh=py+ad.heart[1],beat=t=>{const p=((t+20)*.92)%1;return bump(p,.10,.003)+.6*bump(p,.36,.005)};
 // rings of sound on the ground: each band of rings is a group, so a real wave can run through them
 const field=(c,g0,n,r0,r1,m,L)=>{for(let b=0;b<n;b++)for(let q=0;q<3;q++){const R=mix(r0,r1,(b+q/3)/n),ph=b*1.7+q;c.path(u=>{const a=u*TAU;return[Math.cos(a)*R,fy+.03*Math.sin(a*5+ph)+.02*Math.sin(a*11-ph),Math.sin(a)*R]},Math.round(m*(.35+R)),L*(1-.45*b/n),g0+b,.012)}};
 // 1. one person in the dark, and sound arriving from all round
 seed(61);const s1=new Cloud(),NB=18;s1.person('adult',{y:py,g:0}).person('adult',{y:py,g:0,L:.6});s1.glow(0,hh,.06,.035,2500,1.5,1).glow(0,hh,.06,.13,2000,.35,1);field(s1,2,NB,.45,5.2,560,2.6);s1.done();
 const g1=(i,t)=>{if(i==0)return{l:.7+.5*S(t,A['h1.1'],A['h1.1']+2)};if(i==1)return{l:S(t,A['h1.1'],A['h1.1']+1.2)*(.7+.9*beat(t))};if(i<2+NB){const b=i-2,a=A['h1.0']+.2+(NB-1-b)*.2,w=Math.sin(b*.85+t*2.6);return{y:.17*w*S(t,a,a+1.5)*Math.min(1,.2+b*.12),l:S(t,a,a+1.1)*(.35+1.7*Math.pow(.5+.5*w,3))}}return{}};
 // 2. a heart in a window; then the window goes past and the words for love are standing round it
 seed(62);const s2=new Cloud(),wd=T?[['love',-.5,1.16,.35],['amour',.55,.96,-.2],['amor',-.68,-.72,.1],['Liebe',.62,-.84,.2],['amore',-.04,-1.2,-.1]]:[['love',-1.78,.62,.35],['amour',1.75,.7,-.2],['amor',-1.95,-.38,-.1],['Liebe',1.95,-.3,.3],['amore',0,-1.0,.2]],wh=T?.2:.22;
 for(let i=0;i<62000;i++){const id=Math.floor(rnd()*46),v=(id+.5)/46*PI,t=rnd()*TAU,q=Math.sin(v),b=Math.pow(rnd(),13);s2.add(q*(15*Math.sin(t)-4*Math.sin(3*t))/17+rnd()*.012,(q*(15*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t)))/17+.17+rnd()*.012,8.6*Math.cos(v)/17,.42+3.6*b,0,1+b)}
 for(let k=0;k<2;k++)s2.path(u=>{const t=u*TAU,q=Math.sin(t);return[q*q*q*.98,(13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t))/16.7+.16,0]},3500,.6,1+k,.02);
 const win=(c,w,h,z,g)=>{frame(c,0,0,z,w,h,2600,1.3,g,.005);c.line([-w,h-.17,z],[w,h-.17,z],1800,.9,g,.004);for(let k=0;k<3;k++)ring(c,-w+.12+k*.12,h-.085,z,.032,260,1.2,g)};
 win(s2,T?1.2:1.95,T?1.45:1.28,.2,3);wd.forEach((w,i)=>s2.text(w[0],wh,{n:11000,w:500,L:1.15,g:4+i,d:.05}));for(let k=0;k<2;k++)ring(s2,0,0,0,1,1700,1.1,9+k,'z',.01);
 const lp=wd[0];s2.path(u=>{const k=u;return[mix(lp[1]+(T?.12:.42),T?-.3:-.62,k),mix(lp[2]-(T?.16:.08),T?.62:.45,k)+.1*Math.sin(k*PI),mix(lp[3],.1,k)+.12*Math.sin(k*PI)]},2200,1.3,11,.012);stars(s2,6000,9,12,.6);s2.done();
 const tap=A['h3.1']+1.05,g2=(i,t)=>{const inn=S(t,A.h3-1,A.h3+1.6),hs=mix(1,T?.68:.74,inn),hy=T?.02*inn:.08*inn;if(i==0)return{y:hy,s:hs*(1+.075*beat(t)),l:.85+.5*beat(t)+.5*S(t,tap+.5,tap+1.4),r:.45*Math.sin(t*.4)};if(i<3){const u=(((t+20)*.92)%1+(i-1))/2;return{y:hy,s:hs*(1.05+u*1.3),l:.9*(1-u)**2}}
  if(i==3)return{s:1+2.2*S(t,A.h3-.9,A.h3+1.5),l:S(t,A['h2.1']-1.2,A['h2.1']+.2)*(1-S(t,A.h3-.2,A.h3+1.2))*(1+.8*bump(t,A['h2.1']+1.5,.3))};
  if(i>3&&i<9){const k=i-4,w=wd[k],a=A['h3.0']+1.75+k*.24,f=S(t,a,a+1),p=k==0?S(t,tap-.3,tap):0;return{x:w[1]*(1+.5*(1-f)),y:w[2]+.03*Math.sin(t*.9+k*2),z:w[3]-1.2*(1-f)+.25*p,s:1+.2*p-.12*bump(t,tap,.015),l:f*(k==0?.8+1.1*p+1.5*bump(t,tap+.1,.06):mix(.8,.45,S(t,tap,tap+.6))+.45*S(t,A['h3.2'],A['h3.2']+.8))}}
  if(i<11&&i>8){const u=(t-tap-(i-9)*.3)/1.3;return u<0||u>1?{l:0}:{x:lp[1],y:lp[2],z:lp[3]+.25,s:.15+1.0*u,l:2*(1-u)**1.5}}if(i==11)return{l:1.5*S(t,tap+.25,tap+1)*(.7+.5*beat(t))};return{}};
 // 3. a piece of music as a long ribbon; six guesses rise out of it, five are right
 seed(63);const s3=new Cloud(),nx=k=>(k-2)*(T?.47:.72),gy=[.05,.3,.12,.42,.2],PR=4;
 for(let k=0;k<6;k++){const b=k<5?k:0;for(let q=0;q<1;q++){s3.glow(0,0,0,.055,2600,1.5,8+k);s3.glow(0,0,0,.17,1400,.4,8+k);ring(s3,0,0,0,.15,900,1.1,8+k)}}
 for(let k=0;k<5;k++)tick(s3,0,0,0,.15,14+k,2,700);cross(s3,0,0,0,.15,19,2,700);
 for(let h=0;h<64;h++){const g=h%8,z=(h/63-.5)*1.7,m=Math.exp(-z*z*2.2);s3.path(u=>{const x=(u-.5)*18,p=x*TAU/PR,en=.35+.65*Math.pow(.5+.5*Math.sin(p+1),1.5);return[x,m*en*(.52*Math.sin(p*3+z*1.6)+.2*Math.sin(p*7+z*3))-.12,z]},1850,2.1*(.35+.65*m),g,.01)}s3.done();
 const up=k=>A['h4.1']+.5+k*.42,dc=A['h4.1']+3.55,bpos=k=>k<5?[nx(k),gy[k]+(T?.45:.35)]:[T?.24:.36,T?1.12:.86],g3=(i,t)=>{if(i<8){const br=S(t,A['h4.1']+.3,A['h4.1']+3);return{x:-((t*.55)%PR)+0,y:.03*Math.sin(t*2+i)-.35*br,z:.05*Math.sin(t*.8+i*2),l:(1.05-.74*br)*(.75+.45*Math.sin(t*2.4+i*.8)),d:.07*br}}
  const m=i>=14,k=m?i-14:i-8,ord=[0,2,4,1,3,5][k],a=up(ord),f=S(t,a,a+1.1),b=bpos(k),ok=dc+ord*.28,no=k==5?S(t,ok+.7,ok+1.5):0;
  return m?{x:b[0],y:b[1]+.29,z:.3,l:S(t,ok,ok+.3)*(1-no)}:{x:b[0],y:mix(-.3,b[1],f)+.02*Math.sin(t*1.6+k),z:.3,s:.4+.6*f,l:f*(1+.8*bump(t,ok+.2,.05))*(1-no),d:.5*no}};
 // 4. five lines, and the five feelings sitting on them as notes
 seed(64);const s4=new Cloud(),step=[1,3,0,4,2],ls=.2,NY=k=>(step[k]-2)*ls;for(let k=0;k<5;k++){for(let q=0;q<2600;q++){const a=rnd()*TAU,r=Math.sqrt(rnd()),X=Math.cos(a)*r*.125,Y=Math.sin(a)*r*.085;s4.add(nx(k)+X*.94-Y*.34,NY(k)+X*.34+Y*.94,(rnd()-.5)*.03,1.5+2*Math.pow(rnd(),10),k,1)}s4.glow(nx(k),NY(k),0,.2,1400,.4,k);const u=step[k]<3?1:-1;s4.line([nx(k)+u*.115,NY(k)+u*.03,0],[nx(k)+u*.115,NY(k)+u*.62,0],900,1.5,k,.012)}
 for(let k=0;k<5;k++)s4.line([-(T?1.35:2.3),(k-2)*ls,0],[T?1.35:2.3,(k-2)*ls,0],9000,.85,5+k,.008);stars(s4,5000,9,12,.5);s4.done();
 const g4=(i,t)=>i<5?{l:.75+2.0*bump(t,A['h5.0']+.15+i*.36,.03)+.25*S(t,A['h5.0'],A['h5.0']+1)}:i<10?{l:.6+.3*Math.sin(t*2-i)}:{};
 // 5. the five lines wind together: your sound
 seed(65);const s5=new Cloud();for(const u of BU)for(const[r,m,L]of[[.05,3400,1.5],[.17,1500,.4]])s5.glow((u-.5)*2,mid(u,0),0,r,m,L,0);for(let k=0;k<5;k++)s5.path(u=>thr(u,k,0),9000,1.15,1+k,.008);for(let k=0;k<4;k++)s5.path(u=>{const a=u*TAU*7,e=Math.sin(PI*u)*(.42+k*.09);return[(u-.5)*2.5,mid(u,0)+Math.cos(a+k*1.6)*e,Math.sin(a+k*1.6)*e]},3400,.8,6+k,.01);stars(s5,6000,9,12,.6);s5.done();
 const g5=(i,t)=>i==0?{l:1+.6*bump(t,A['h5.1']+1.6,.4),r:0}:i<6?{l:.8+.45*Math.sin(t*2.4+i*1.2)}:i<10?{l:S(t,A['h5.1']+1.1,A['h5.1']+2.4)*(.7+.4*Math.sin(t*3+i))}:{};
 // 6. two people, far apart; the strand goes over, is changed, comes back
 seed(66);const s6=new Cloud(),pa=T?[-.78,.7]:[-2.35,.3],pb=T?[.95,-2.3]:[2.35,-.5],yw=Math.atan2(pb[0]-pa[0],pb[1]-pa[1]),AY=T?1.75:1.25,arc=(u,s)=>[mix(pa[0]+(T?.2:.42),pb[0]-(T?.2:.42),u),mix(hh,hh,u)+Math.sin(PI*u)*(AY-hh)*(s?.72:1),mix(pa[1],pb[1],u)+(s?.25:0)];
 s6.person('adult',{x:pa[0],z:pa[1],y:py,yaw:yw,g:0}).person('adult',{x:pb[0],z:pb[1],y:py,yaw:yw+PI,g:1}).person('adult',{x:pb[0],z:pb[1],y:py,yaw:yw+PI,g:1,L:T?.8:.3});strand(s6,2,0,2200);strand(s6,3,1,2200);floor(s6,fy,4,.75,pa[0],pa[1],.3,5);floor(s6,fy,5,.75,pb[0],pb[1],.3,5);
 for(let q=0;q<2;q++)for(let k=0;k<8;k++)s6.path(u=>arc((k+u)/8,q),800,.9,6+q*8+k,.012);stars(s6,6000,9,22,.5);s6.done();
 const t60=A['h6.0'],t61=A['h6.1'],go=t=>S(t,t60-.1,t60+1.35),back=t=>S(t,t61+1.0,t61+2.7),chg=t=>S(t,t61+.25,t61+.85),g6=(i,t)=>{const u=go(t),b=back(t),c=chg(t),p=b>0?arc(1-b,1):arc(u,0),sc=(T?.34:.42)*(1+.35*bump(t,t61+.55,.12));
  if(i==0)return{l:.95+.5*S(t,t61+2.4,t61+3)};if(i==1)return{l:.35+.9*S(t,t60+1,t61+.3)};if(i==2)return{x:p[0],y:p[1],z:p[2],s:sc*(.35+.65*S(t,t60-1.2,t60)),l:1.2*(1-c),r:c*2};if(i==3)return{x:p[0],y:p[1],z:p[2],s:sc,l:1.2*c*(1+1.2*bump(t,t61+.75,.05)),r:(1-c)*-2};
  if(i==4)return{};if(i==5)return{l:.5+S(t,t60+1,t61)};if(i>5&&i<22){const q=i>13,k=(i-6)%8,h=q?1-b:u,on1=q?S((1-h)*8,7-k,8-k):S(h*8,k,k+1);return{l:on1*(q?.8:.8*(1-.6*b))}}return{}};
 // 7. the Earth: words that differ, and then the same small strand asked about in every place
 seed(67);const s7=new Cloud(),GR=1.14,PL=[[40,-98,'love',1.5],[-9,-52,'amor',1.5],[9,-3,'amour',1.5],[52,11,'Liebe',1.6],[39,17,'amore',1.66],[1,38],[21,78],[-25,134]],at=(la,lo,r)=>{const a=la*PI/180,b=lo*PI/180;return[Math.cos(a)*Math.sin(b)*r,Math.sin(a)*r,Math.cos(a)*Math.cos(b)*r]};
 const ld=[];for(let i=0;i<LAND;i++)if(dry[i>>3]>>(i&7)&1)ld.push(i);for(let i=0;i<72000;i++){const n=ld[Math.floor(rnd()*ld.length)],y=1-2*(n+.5)/LAND,q=Math.sqrt(1-y*y),lo=(n+.5)*PI*(3-Math.sqrt(5)),j=()=>(rnd()-.5)*.012,X=q*Math.sin(lo)+j(),Y=y+j(),K=q*Math.cos(lo)+j(),b=Math.pow(rnd(),16);s7.add(X*GR,Y*GR,K*GR,2.2+7*b,0,1+b,X,Y,K)}
 for(let i=0;i<17000;i++){const y=(Math.floor(rnd()*37)+.5)/18.5-1,q=Math.sqrt(1-y*y),a=rnd()*TAU;s7.add(Math.cos(a)*q*GR,y*GR,Math.sin(a)*q*GR,.75,0,1,Math.cos(a)*q,y,Math.sin(a)*q)}
 PL.forEach((p,k)=>{const o=at(p[0],p[1],GR),e=at(p[0],p[1],p[3]?p[3]-.06:1.4);bead(s7,...o,.022,700,1.8,14+k);s7.line(o,e,500,.9,14+k,.004);if(p[2])s7.text(p[2],.115,{n:7000,w:500,L:1.2,g:1+k,d:.02});strand(s7,6+k,0,650,1,0,0,0,1,260,.012)});stars(s7,5000,9,22,.6);s7.done();
 const t7=A.h7-1.4,rG=t=>mix(.95,-.2,S(t,t7,A.h8)),g7=(i,t)=>{const r=rG(t);if(i==0)return{r,l:.95-.45*S(t,A['h7.1']-.2,A['h7.1']+1)};if(i>13&&i<22)return{r,l:S(t,A['h7.0']+.3+(i-14)*.15,A['h7.0']+.8+(i-14)*.15)*(1+.4*Math.sin(t*3+i))};if(i==22)return{};if(i>13)return{};
  const wo=i<6,k=wo?i-1:i-6,p=PL[k],o=at(p[0],p[1],p[3]||1.45),x=o[0]*Math.cos(r)+o[2]*Math.sin(r),z=-o[0]*Math.sin(r)+o[2]*Math.cos(r),vis=S(z*Math.cos(.3)+o[1]*Math.sin(.3),-.05,.35),a=A['h7.1']+.1+k*.35,b=A['h7.2']+.1+k*.12;
  const Y=o[1]+.17*Math.max(0,z)/1.5;return wo?{x,y:Y,z,l:vis*S(t,a,a+.6)*(1-S(t,A['h7.2']-.3+k*.1,A['h7.2']+.3+k*.1))}:{x,y:Y,z,s:.2,l:1.5*vis*S(t,b,b+.6)*(1+.5*Math.sin(t*3.2+k*1.3))}};
 // 8. people in different places, and one sound reaching each of them
 seed(68);const s8=new Cloud(),rx=T?1.22:2.15,rz=T?2.1:1.7,pos=k=>{const a=k*TAU/6;return[Math.cos(a)*rx,Math.sin(a)*rz]};strand(s8,0,0,3600,1.1);for(let k=0;k<6;k++){const[x,z]=pos(k),yaw=Math.atan2(-x,-z);s8.person('adult',{n:16000,x,z,y:py,yaw,g:1+k,L:1.25});s8.glow(x+Math.sin(yaw)*.08,hh,z+Math.cos(yaw)*.08,.05,900,1.7,7+k);s8.glow(x+Math.sin(yaw)*.08,hh,z+Math.cos(yaw)*.08,.16,900,.4,7+k);floor(s8,fy,21,.48,x,z,.34,4)}
 for(let b=0;b<8;b++)for(const y of[fy]){const f=(b+1)/8;s8.path(u=>[Math.cos(u*TAU)*rx*f*.8,y,Math.sin(u*TAU)*rz*f*.8],1500+b*300,1,13+b,.014)}s8.done();
 const ar=k=>A['h8.0']+1.0+k*.62,g8=(i,t)=>i==0?{y:T?.62:.6,s:T?.5:.62,r:t*.25,l:1.1+.3*Math.sin(t*3)}:i<7?{l:.45+.75*S(t,ar(i-1),ar(i-1)+.7)}:i<13?{l:S(t,ar(i-7),ar(i-7)+.6)*(1+.5*Math.sin(t*3.4+i)+1.5*bump(t,ar(i-7)+.4,.06))}:i<21?{l:.12+1.3*Math.pow(.5+.5*Math.sin(t*3-(i-13)*.75),5)*S(t,t8,A['h8.0']+.6),y:.03*Math.sin(t*3-(i-13)*.75)}:{};
 // 9. asking, and writing it down: a notebook filling line by line
 seed(69);const s9=new Cloud(),bw=T?.92:.82,bh=T?.84:.95,bx=T?0:.98,by=T?-.42:.0,NL=9,lyy=i=>by+bh*.60-i*bh*.185,nl=i=>T?-1:-1;frame(s9,bx,by,0,bw,bh,2300,1.3,0,.005);frame(s9,bx+.03,by-.03,-.05,bw,bh,1200,.5,0,.005);for(let k=0;k<9;k++)ring(s9,bx-bw,by+bh*(.84-k*.21),0,.055,300,1.3,0,'z');s9.line([bx-bw*.74,by-bh,0],[bx-bw*.74,by+bh,0],900,.45,0,.003);
 for(let i=0;i<NL;i++)s9.line([bx-bw*.95,lyy(i)-.045,0],[bx+bw*.95,lyy(i)-.045,0],700,.28,0,.003);
 const wl=[];for(let i=0;i<NL;i++){const len=i%4==3?.45+.2*rnd():.86+.12*rnd();wl.push(len);for(let h=0;h<2;h++){const x0=bx-bw*.68,x1=bx-bw*.68+bw*1.56*len;s9.path(u=>{const q=(h+u)/2,x=mix(x0,x1,q),wo=Math.sin(q*len*34+i*5);return[x+.012*Math.sin(q*len*160),lyy(i)+(wo<-.72?-.0:1)*(.026*Math.sin(q*len*190+i)+.02*Math.sin(q*len*71+i*3)),0]},1500,wl?1.05:1,1+i*2+h,.004)}}
 bead(s9,0,0,0,.03,1500,1.9,19);s9.line([0,0,0],[.17,.27,.14],700,1.6,19,.008);strand(s9,20,0,1500,1.1,0,0,0,1,700);
 const qx=T?0:-1.22,qy=T?1.0:0,qs=T?.74:1,qd=T?.62:.56,e=info('elder');s9.person('guide',{x:qx-qd*qs,y:qy-.053*qs,yaw:1.15,s:qs,g:21}).person('elder',{x:qx+qd*qs,y:qy-.52*qs-e.lo[1]*qs,yaw:-1.15,s:qs,g:22});chair(s9,qx-qd*qs,qy-.13*qs,qy-.52*qs,0,1.15,23,.7);chair(s9,qx+qd*qs,qy-.52*qs-e.lo[1]*qs-.085*qs,qy-.52*qs,0,-1.15,23,.7);floor(s9,qy-.52*qs,23,T?1.1:1.15,qx,0,.25,5);s9.done();
 const w0=A['h8.2']+.35,wd1=(E.h8-w0+.4)/NL,g9=(i,t)=>{const q=(t-w0)/wd1;if(i>0&&i<19){const li=Math.floor((i-1)/2),h=(i-1)%2,s=li+h*.45;return{l:1.2*S(q,s+.05,s+.45)}}if(i==19){const l=Math.max(0,Math.min(NL-1,Math.floor(q))),f=Math.max(0,Math.min(1,(q-l)/.88));return{x:bx-bw*.68+bw*1.56*wl[l]*f,y:lyy(l)+.02*Math.sin(t*26),z:.03,l:S(t,w0-.8,w0-.2)}}
  if(i==20)return{x:bx+bw*.12,y:by+bh*.82,z:0,s:.2,l:.6+.6*S(t,A['h8.1'],A['h8.1']+1)};if(i==21)return{l:1.15};if(i==22)return{l:.7+.6*Math.pow(.5+.5*Math.sin(t*2.1),2)};return{}};
 // 10. a window with your sound in it, one button, and then nothing
 seed(70);const s10=new Cloud(),ww=T?1.1:1.75,wq=T?1.3:1.02,byy=-wq+.24;win(s10,ww,wq,0,0);strand(s10,1,1,7000,1.15,0,0,0,1,2600);ring(s10,0,byy,0,.115,1300,1.5,2);cross(s10,0,byy,0,.1,2,1.6,500);s10.glow(0,byy,0,.1,1200,.4,2);for(let k=0;k<2;k++)ring(s10,0,0,0,1,1700,1.1,3+k,'z',.01);for(let k=1;k<5;k++)frame(s10,0,0,-k*.7,ww,wq,1100,.5-.09*k,5,.005);stars(s10,6000,9,6,.6);s10.done();
 const pr=A['h9.1']+.55,g10=(i,t)=>i==0?{l:1.25-.2*S(t,pr+.8,pr+2)}:i==1?{y:.12,s:T?.92:1.3,r:.35*Math.sin(t*.9),l:(1+.25*Math.sin(t*3))*(1-S(t,pr+.5,pr+2.0)),d:1.1*S(t,pr+.05,pr+2.1)}:i==2?{y:0,l:.55+.6*S(t,A['h9.1']-.3,A['h9.1']+.3)+2.4*bump(t,pr,.03)-.5*S(t,pr+1,pr+2)}:i<5?(u=>u<0||u>1?{l:0}:{y:byy,s:.12+(T?1.1:1.7)*u,l:1.8*(1-u)**1.5})((t-pr-(i-3)*.25)/1.4):i==5?{l:1-.5*S(t,pr+.8,pr+2)}:{};
 // 11. the person from the beginning, and the person they thought of
 seed(71);const s11=new Cloud(),ox=T?.62:.86;s11.person('adult',{x:-ox,y:py,yaw:PI/2-.25,g:0}).person('adult',{x:ox,y:py,yaw:-PI/2+.25,g:1}).person('adult',{x:ox,y:py,yaw:-PI/2+.25,g:1,L:.4});strand(s11,2,0,2600,1.2);field(s11,3,14,.4,4.6,520,2.2);s11.done();
 const g11=(i,t)=>{const u=S(t,A['h10.1']+.1,A['h10.1']+1.7);if(i==0)return{l:1.1};if(i==1)return{l:.3+1.1*S(t,A['h10.1']+1.0,A['h10.1']+2)};if(i==2)return{x:mix(-ox+.36,ox-.42,u),y:hh+.02+.32*Math.sin(PI*u),z:.12,s:T?.22:.27,l:1.4+.8*bump(t,A['h10.1']+1.8,.1)};if(i<17){const b=i-3,w=Math.sin(b*.85-t*2.8);return{y:.1*w,l:S(t,A['h10.1']-.6+b*.08,A['h10.1']+.4+b*.12)*(.3+1.3*Math.pow(.5+.5*w,3))}}return{}};
 const t2=A.h2-1.2,t2b=A['h2.1']-1.4,t3=A.h4-1.4,t4=A.h5-1.2,t5=A['h5.1']-.5,t6=A.h6-1.4,t8=A.h8-1.3,t9=A['h8.1']-.7,t10=A.h9-1.3,t11=A.h10-1.2,t12=A['h10.1']-1.1,tE=E.h10+.6;
 const shots=[...ident(),
 {t:6.4,tr:.01,k:s1,g:g1,fade:t=>S(t,6.6,8.4),cam:t=>{const k=S(t,6.6,t2+1);return{d:mix(2.9,4.5,k)*(T?1.15:1),yaw:mix(-.9,.25,k),pitch:mix(.1,.3,k),eye:[0,mix(T?.2:.12,.02,k),0],y:T?.45:.5}}},
 {t:t2,tr:1.8,loose:.7,k:'heart',cam:t=>({d:mix(3.7,4.4,S(t,t2,t2b+1)),y:T?.43:.48})},
 {t:t2b,tr:1.5,loose:.25,k:s2,g:g2,cam:t=>{const a=S(t,t2b,A['h2.1']+1.4),b=S(t,A.h3-1.2,A.h3+1.6);return{d:mix(mix(4.4,T?5.0:5.0,a),T?4.7:4.25,b)-.35*S(t,tap,t3+1),yaw:.32*Math.sin((t-t2b)*.42)*(T?.6:.8),pitch:.05,eye:[0,T?-.12*b:0,0],y:T?.44:.48}}},
 {t:t3,tr:2.0,loose:.7,k:s3,g:g3,cam:t=>{const k=S(t,A.h4,A['h4.1']+2.6);return{d:mix(3.5,4.3,k)*(T?1.12:1),yaw:mix(-1.0,-.08,k),pitch:mix(.22,.1,k),eye:[0,mix(0,T?.3:.22,k),0],y:T?.45:.5}}},
 {t:t4,tr:1.5,loose:.25,k:s4,g:g4,cam:t=>({d:mix(T?4.9:4.4,T?4.8:3.7,S(t,t4,t5+1)),yaw:mix(-.35,.18,S(t,t4,t5+1.5)),pitch:.06,y:T?.45:.49})},
 {t:t5,tr:1.7,loose:.3,k:s5,g:g5,cam:t=>({d:mix(T?4.4:3.2,T?4.05:2.55,S(t,t5,t6)),yaw:mix(.18,-.75,S(t,t5+.6,t6+1.5)),roll:T?.5*S(t,t5,t5+2):.12*S(t,t5,t6),pitch:.1,y:T?.46:.48})},
 {t:t6,tr:2.0,loose:.7,k:s6,g:g6,cam:t=>({d:mix(T?6.1:4.9,T?5.4:4.5,S(t,t6,E.h6+1)),yaw:mix(-.22,.16,S(t,t6,E.h6+1)),pitch:T?.2:.14,eye:[T?.05:0,T?.2:.2,T?-.6:0],y:T?.47:.5})},
 {t:t7,tr:2.2,loose:.8,k:s7,g:g7,gain:1.1,cam:t=>({d:mix(T?6.2:5.9,T?6.0:4.6,S(t,t7,A['h7.1']+1.5)),pitch:.3,yaw:0,y:T?.47:.51})},
 {t:t8,tr:2.0,loose:.7,k:s8,g:g8,cam:t=>{const k=S(t,t8,t9+1);return{d:mix(T?6.8:6.0,T?6.1:5.1,k),yaw:mix(-.4,.3,k)*(T?.5:1),pitch:mix(.45,.26,k),eye:[0,T?.0:-.08,.2],y:T?.46:.45}}},
 {t:t9,tr:1.9,loose:.7,k:s9,g:g9,cam:t=>{const k=S(t,t9,A['h8.2']+.8),q=S(t,A['h8.2'],E.h8+.6);return{d:mix(T?4.9:4.3,T?4.5:3.75,q),yaw:mix(.4,-.14,S(t,t9,E.h8+1))*(T?.6:1),pitch:.06,eye:[T?0:mix(-.55,.12,k),T?.12:.05,0],y:T?.47:.49}}},
 {t:t10,tr:1.9,loose:.7,k:s10,g:g10,cam:t=>({d:mix(5.2,4.1,S(t,t10,A['h9.1']+1))*(T?1.12:1),yaw:mix(.5,-.12,S(t,t10,pr+1)),pitch:.06,eye:[0,0,0],y:T?.45:.49})},
 {t:t11,tr:1.7,k:'hand',cam:t=>({d:mix(4.9,T?3.9:3.6,S(t,t11,t12+1)),yaw:.45-.45*S(t,t11,t12+.5),pitch:.08,y:T?.45:.5})},
 {t:t12,tr:1.4,loose:.6,k:s11,g:g11,cam:t=>({d:mix(3.3,4.0,S(t,t12,tE+1))*(T?1.25:1),yaw:mix(-.3,.2,S(t,t12,tE+1)),pitch:mix(.1,.2,S(t,t12,tE+1)),eye:[0,.12,0],y:T?.45:.5})},
 endShot(tE,2.4)];
 const[hy,hz]=head(T,W,H);
 return{shots,dur:cap.dur,t0:20,par:t=>({turn:1,grow:T?.8:1.5}),
 over:t=>{const big=(s,a,b)=>type(s,W/2,hy,T?80:hz,on(t,a,b,.6,.6));big('The Sound Lab',A['h2.0']+.3,A['h2.1']-.2);big('A guess',up(0),dc-.3);big('You decide',dc,t4+.4);big('Your sound',A['h5.1']+.8,t6+.5);big('Why we’re asking',A['h7.0'],A['h7.1']-.1);endType(t,tE+1.2,'What does love sound like?')},
 out:t=>1-S(t,cap.dur-1.1,cap.dur-.1)}}
