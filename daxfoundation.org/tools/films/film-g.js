// "Turn the sound off": the Gesture Lab. What people say to each other without words.
import {Cloud,S,on,mix,rnd,cl,TALL,type,W,H,info,seed,chair} from './engine.js';import {ident,endShot,endType} from './ident.js';
import {box,frame,ring,orb,bead,floor,computer,stars,head} from './kit.js';
const TAU=6.2832,PI=Math.PI,pulse=(t,a,w=.12)=>Math.exp(-((t-a)**2)/w);
// the front page's own hand, reaching: x runs from the elbow (-1.6) to the fingertip (0)
const HN=16000,raw=new DataView(await(await fetch('light.bin')).arrayBuffer()),HP=[];
for(let i=0;i<HN;i++){const o=i*16;HP.push([raw.getInt16(o,true)/16384,raw.getInt16(o+2,true)/16384,raw.getInt16(o+4,true)/16384,raw.getInt8(o+12)/127,raw.getInt8(o+13)/127,raw.getInt8(o+14)/127])}
// its 21 points: the wrist, then four on each finger, thumb first. The height is read off the hand itself
const J=[[-.98,-.16],[-.83,-.06],[-.67,.04],[-.52,.12],[-.385,.175],[-.44,-.01],[-.29,.012],[-.155,.027],[-.03,.038],[-.42,-.155],[-.29,-.17],[-.175,-.185],[-.09,-.2],[-.46,-.27],[-.345,-.31],[-.27,-.345],[-.22,-.38],[-.52,-.345],[-.455,-.39],[-.405,-.435],[-.375,-.465]].map(([x,z])=>{let s=0,n=0;for(const p of HP)if((p[0]-x)**2+(p[2]-z)**2<.0012){s+=p[1];n++}return[x,n?s/n:0,z]});
const BONES=[];for(let f=0;f<5;f++)for(let k=0;k<4;k++)BONES.push([k?f*4+k:0,f*4+k+1]);
// the hand as light. m places a point; far = how much of the forearm is kept
function hand(c,m,n,L=1,g=0,far=-1.45){const o=m([0,0,0]);for(let i=0;i<n;i++){const p=HP[Math.floor(rnd()*HN)],k=S(p[0],far,far+.45);if(k<=.01)continue;const q=m([p[0]+(rnd()-.5)*.006,p[1]+(rnd()-.5)*.006,p[2]+(rnd()-.5)*.006]),r=m([p[3],p[4],p[5]]),v=r.map((x,j)=>x-o[j]),l=Math.hypot(...v)||1;c.add(q[0],q[1],q[2],L*k*(1.2+3*Math.pow(rnd(),16)),g,1,v[0]/l,v[1]/l,v[2]/l)}return c}
// a person whose arms, back and head can be moved. arms: {l,r}: [raise, elbow, out]; lean, turn (head), kid
const rX=(p,c,a)=>{const y=p[1]-c[1],z=p[2]-c[2],C=Math.cos(a),D=Math.sin(a);return[p[0],c[1]+y*C-z*D,c[2]+y*D+z*C]},rY=(p,c,a)=>{const x=p[0]-c[0],z=p[2]-c[2],C=Math.cos(a),D=Math.sin(a);return[c[0]+x*C+z*D,p[1],c[2]-x*D+z*C]};
const bend=(p,q,o)=>{const s=q[0]>0?1:-1,A=o[s>0?'l':'r'];
 if(A&&Math.abs(q[0])>.158&&q[1]>-.13&&q[1]<.56){const w=1-S(q[1],.4,.56),e=1-S(q[1],.16,.27);p=rX(p,[0,.21,.02],-A[1]*e);p=rX(p,[0,.5,.005],-A[0]*w);p=rY(p,[s*.185,0,.005],s*(A[2]||0)*w)}
 if(o.kid&&q[1]>.6)p=[p[0]*1.22,.6+(p[1]-.6)*1.22,p[2]*1.22];
 if(o.turn)p=rY(p,[0,0,.02],o.turn*S(q[1],.56,.66));
 if(o.lean){const k=S(q[1],-.15,.25);p=rX(p,[0,-.02,0],o.lean*k)}return p};
function fig(c,o){const i0=c.n,s=o.s||1,y=o.yaw||0,put=p=>{const q=rY(p,[0,0,0],y);return[q[0]*s+(o.x||0),q[1]*s+(o.y||0),q[2]*s+(o.z||0)]};c.person('adult',{n:o.n||20000,g:o.g||0,L:o.L||1});
 for(let i=i0;i<c.n;i++){const k=i*4,q=[c.P[k],c.P[k+1],c.P[k+2]],n=[c.N[k],c.N[k+1],c.N[k+2]],a=put(bend(q,q,o)),b=put(bend(q.map((v,j)=>v+n[j]*.01),q,o)),v=b.map((x,j)=>x-a[j]),l=Math.hypot(...v)||1;for(let j=0;j<3;j++){c.P[k+j]=a[j];c.N[k+j]=v[j]/l}}
 return p=>put(bend(p,p,o))}
const TIP=s=>[s*.215,-.115,.12],EYE=[0,.71,.12];
// a rope: a tube with strands laid round it. seg = how many groups it is split into along its length
function rope(c,f,r,n,g0,seg,L=1){for(let i=0;i<n;i++){const u=rnd(),e=.004,p=f(u),q=f(Math.min(1,u+e)),o=f(Math.max(0,u-e));let T=q.map((x,j)=>x-o[j]);const l=Math.hypot(...T);T=T.map(x=>x/l);let A=[-T[2],0,T[0]];const m=Math.hypot(...A)||1;A=A.map(x=>x/m);const B=[T[1]*A[2]-T[2]*A[1],T[2]*A[0]-T[0]*A[2],T[0]*A[1]-T[1]*A[0]],k=Math.floor(rnd()*4),a=u*150+k*TAU/4+(rnd()-.5)*.55,x=Math.cos(a),y=Math.sin(a),N=A.map((v,j)=>v*x+B[j]*y);
  c.add(p[0]+N[0]*r,p[1]+N[1]*r,p[2]+N[2]*r,L*(1.2+3*Math.pow(rnd(),14)),g0+Math.min(seg-1,Math.floor(u*seg)),1,...N)}}
// threads wound round each other from a to b, with beads on them
function braid(c,a,b,n,g,L=1,w=.05,bow=0){for(let i=0;i<n;i++){const u=rnd(),k=Math.floor(rnd()*5),an=u*11+k*TAU/5,r=w*Math.sin(u*PI)*(.5+.5*Math.sin(u*7+k)),bd=Math.pow(Math.abs(Math.sin(Math.floor(u*60)*12.9+k*7)),24);c.add(mix(a[0],b[0],u)+(rnd()-.5)*.005,mix(a[1],b[1],u)+Math.cos(an)*r+bow*Math.sin(u*PI)+(rnd()-.5)*.005,mix(a[2],b[2],u)+Math.sin(an)*r+(rnd()-.5)*.005,L*(.5+3.5*bd),g,1+bd)}}
export function make(cap){const A=cap.AT,E=cap.END,T=TALL,Z=T?1.3:1,ad=info('adult'),fy=-.62,py=fy-ad.lo[1];
 // 1. somebody explains how to tie a knot. The knot is tied a piece at a time; the sound is a string that goes flat
 seed(51);const s1=new Cloud(),gx=T?.72:1.0,ky=T?.62:.3,SG=10;s1.person('guide',{x:-gx,y:-.053,yaw:1.15,g:0}).person('upright',{x:gx,y:0,yaw:-1.15,g:1});chair(s1,-gx,-.13,-.52,0,1.15,2);chair(s1,gx,-.075,-.52,0,-1.15,2);
 const kn=T?.1:.115,hW=(n,x,y,yw)=>{const w=info(n).wl,q=rY([w[0],w[1],w[2]+.09],[0,0,0],yw);return[q[0]+x,q[1]+y-.01,q[2]]},HA=hW('guide',-gx,-.053,1.15),HB=hW('upright',gx,0,-1.15),kv=v=>[(v**3-3*v)*kn*.85,ky-(v**4-4*v*v+.6)*kn*.6,(v**5-10*v)*kn*.16+.2],PT=[],V=2.02,qb=(a,c,b,u)=>a.map((x,j)=>x*(1-u)**2+2*c[j]*u*(1-u)+b[j]*u*u),ext=(s)=>{const p=kv(s*V),q=kv(s*(V+.06));return p.map((x,j)=>x+(q[j]-x)*1.6)};
 for(let i=0;i<60;i++)PT.push(qb(HA,ext(-1),kv(-V),i/60));for(let i=0;i<=600;i++)PT.push(kv(-V+2*V*i/600));for(let i=1;i<=60;i++)PT.push(qb(kv(V),ext(1),HB,i/60));
 const AL=[0];for(let i=1;i<PT.length;i++)AL.push(AL[i-1]+Math.hypot(...PT[i].map((x,j)=>x-PT[i-1][j])));const K=u=>{const l=u*AL.at(-1);let a=0,b=PT.length-1;while(b-a>1){const m=a+b>>1;if(AL[m]>l)b=m;else a=m}const f=(l-AL[a])/(AL[b]-AL[a]);return PT[a].map((x,j)=>mix(x,PT[b][j],f))};rope(s1,K,.023,60000,3,SG,.8);
 for(let i=0;i<9000;i++){const u=rnd(),x=(u-.5)*12;s1.add(x,.16*Math.sin(x*TAU/1.2)+.05*Math.sin(x*TAU/.4)+(rnd()-.5)*.006,-1.1,.9*(.5+4*Math.pow(rnd(),12)),13,1)}
 s1.line([-5,0,-1.1],[5,0,-1.1],3500,.35,14,.004);for(let k=0;k<4;k++)ring(s1,0,0,0,.3,1100,1.1,15+k,'x');floor(s1,-.52,20,3);s1.done();
 const off=A['g1.1']+.75,g1=(i,t)=>{const q=S(t,off,off+.55);
  if(i==0||i==1)return{l:.95+.35*S(t,off+.3,off+1.6)};if(i>=3&&i<3+SG){const a=A['g1.0']-.2+(i-3)*.2;return{l:S(t,a,a+.4)*(.75+.45*S(t,off,off+1.2)+1.3*pulse(t,A['g1.2']+.2+(i-3)*.17,.05))}}
  if(i==13)return{x:-((t*1.6)%1.2),y:.45,l:.75*(1-q)};if(i==14)return{y:.45,l:q*(1-S(t,off+.7,off+2))};if(i>=15&&i<19){const u=((t*.75+(i-15)/4)%1);return{x:-gx+.22+u*(gx*2-.5),y:mix(.55,.42,u),z:.12,s:.25+.9*u,l:.8*Math.sin(u*PI)*(1-q)}}return{}};
 // 2. a hand going by, and the threads its fingertips leave in the air
 seed(52);const s2=new Cloud(),hs=T?1.15:1.2,hr=T?.42:.7,M2=p=>[hr+(p[2]+.15)*hs,(p[0]+.62)*hs,p[1]*hs];hand(s2,M2,62000,1.15,0,-1.35);for(const j of[4,8,12,16,20]){const q=M2(J[j]),R=Math.hypot(q[0],q[2]),a0=Math.atan2(q[2],q[0]);s2.glow(...q,.03,900,1.5,1);
  for(let k=0;k<17000;k++){const v=Math.pow(rnd(),1.3),th=Math.floor(rnd()*7),b=Math.pow(Math.abs(Math.sin(Math.floor(v*150)*17.3+th*5+j)),30),a=a0+v*4.6,w=.012+.09*v,r=R+w*Math.cos(v*16+th*.9+j)+v*.25*(R-hr);s2.add(Math.cos(a)*r,q[1]+w*Math.sin(v*16+th*.9+j)-.1*v,Math.sin(a)*r,(.55+4.5*b)*(1-v)**1.2,2,1+b)}}stars(s2,3000,9,3,.35);s2.done();
 // 3. the idea about words: a tunnel written on all sides, toward one bright point
 seed(53);const s3=new Cloud(),WD=['born ready','for language','every human language','shares something','underneath','words','put together'],RW=8;for(let k=0;k<RW;k++){const ph=(k<4?0:PI)+(k%4-1.5)*.36,C=Math.cos(ph),D=Math.sin(ph),dir=C<0?1:-1,up=C<0?[D,-C]:[-D,C],R=1.05+.12*(k%3);let z=1.2-(k*1.37%2.4);for(let m=0;m<3;m++){const i0=s3.n;s3.text(WD[(k*3+m)%7],.33,{n:7900,L:.8,w:500,d:.008,g:k%4,align:dir>0?'left':'right'});for(let i=i0;i<s3.n;i++){const o=i*4,x=s3.P[o],y=s3.P[o+1],e=s3.P[o+2];s3.P[o]=C*(R+e)+up[0]*y;s3.P[o+1]=D*(R+e)+up[1]*y;s3.P[o+2]=z-Math.abs(x)}z-=s3.lastW+.5}}
 s3.glow(0,0,-15,.14,5000,1.6,5).glow(0,0,-15,.5,3000,.5,5);s3.done();
 // 4. a hand that points
 seed(54);const s4=new Cloud(),PX=T?.075:.1;hand(s4,p=>[p[0]*1.5,p[1]*1.5,p[2]*1.5],90000,1.2,0,-1.45);for(let k=0;k<12;k++)s4.line([.02+k*PX,0,.05],[.02+(k+1)*PX,0,.05],900,1.6,1+k,.006);s4.glow(.05+12*PX,0,.05,.05,3000,1.7,13).glow(.05+12*PX,0,.05,.2,1800,.4,13);stars(s4,3000,9,14,.35);s4.done();
 // 5. a whole room: one points, one looks, one leans in, and then everybody
 seed(55);const s5=new Cloud(),RR=1.95,NC=14,O=[0,.42,0],th=k=>1.3+k*TAU/NC,at=(k,o)=>fig(s5,{x:Math.sin(th(k))*RR,z:Math.cos(th(k))*RR,y:py,yaw:th(k)+PI,...o});
 const p0=at(0,{g:0,n:17000,r:[1.22,.0,0]}),h0=p0(TIP(-1));s5.line(h0,O,2600,1.3,1,.006);const p1=at(1,{g:2,n:15000}),e1=p1(EYE);s5.line(e1,O,2200,1.1,3,.012);for(let k=0;k<4;k++)at(2,{g:4+k,n:13000,lean:.13*k,l:[.2*k,.2*k,0],r:[.2*k,.2*k,0]});
 for(let k=3;k<NC;k++){fig(s5,{g:5+k,n:9200});const q=[Math.sin(th(k))*RR,py+.71,Math.cos(th(k))*RR];s5.line([q[0]*.93,q[1],q[2]*.93],O,520,.55,19,.004)}
 s5.glow(...O,.05,3500,1.8,20).glow(...O,.22,2500,.4,20);floor(s5,fy,21,3.4,0,0,.2);s5.done();
 const a1=A['g4.1'],a2=A['g4.2'],a3=A['g4.3'],g5=(i,t)=>{const ro=S(t,a3+.2,a3+2.6);if(i==1)return{l:1-.5*ro};if(i==2)return{l:.25+1.0*S(t,a1-.3,a1+.3)};if(i==3)return{l:S(t,a1+.3,a1+1.0)*(1-.5*ro)};
  if(i>=4&&i<8){const u=3*S(t,a2-.1,a2+.75);return{l:Math.max(0,1-Math.abs(u-(i-4)))*(.25+1.0*S(t,a1+.9,a2))}}
  if(i>=8&&i<19){const k=i-5,q=S(t,a3+.15+((k*5)%11)*.1,a3+1.2+((k*5)%11)*.1);return{x:Math.sin(th(k))*RR,z:Math.cos(th(k))*RR,y:py,r:th(k)+PI+(1-q)*(k%2?1:-1)*(1.5+(k*.37%1.2)),l:.1+1.0*q}}
  if(i==19)return{l:S(t,a3+2.0,a3+3.2)};if(i==20)return{l:.8+1.1*S(t,a3+1.5,a3+3)+.2*Math.sin(t*3)};return{}};
 // 6. all of it, all at once, between two people
 seed(56);const s6=new Cloud(),wx=T?.78:1.15,q0=fig(s6,{x:-wx,y:py,yaw:PI/2,g:0,n:30000,l:[.75,.75,.15],r:[.35,1.1,.1],lean:.08}),q1=fig(s6,{x:wx,y:py,yaw:-PI/2,g:1,n:30000,l:[.5,1.0,.1],r:[.95,.5,.1],lean:.1});
 const PR=[[q0(EYE),q1(EYE),.05],[q0([0,.60,.1]),q1([0,.60,.1]),-.0],[q0(TIP(1)),q1(TIP(-1)),.0],[q0([0,.3,.1]),q1([0,.3,.1]),0]];PR.splice(1,1);braid(s6,PR[0][0],PR[0][1],15000,2,1.1,.05,.05);braid(s6,PR[1][0],PR[1][1],15000,3,1.1,.05);braid(s6,PR[2][0],PR[2][1],15000,4,1.1,.07,-.06);
 for(let k=0;k<9;k++)bead(s6,0,0,0,.022,420,1.7,5+k);for(const p of[q0(TIP(1)),q0(TIP(-1)),q1(TIP(1)),q1(TIP(-1))])s6.glow(...p,.04,700,1.3,14);floor(s6,fy,15,3);s6.done();
 const g6=(i,t)=>{const a=A['g5.0']+.9,lit=k=>S(t,a+k*.45,a+k*.45+.5);if(i>=2&&i<5)return{l:.08+lit(i-2)*(.8+1.1*S(t,a+1.5,a+2.2))};if(i>=5&&i<14){const k=(i-5)%3,m=Math.floor((i-5)/3),v=(t*.42+m/3+k*.13)%1,u=(m+k)%2?v:1-v,p=PR[k];return{x:mix(p[0][0],p[1][0],u),y:mix(p[0][1],p[1][1],u)+[.05,0,-.06][k]*Math.sin(u*PI),z:mix(p[0][2],p[1][2],u),l:lit(k)*Math.sin(v*PI)*1.2}}if(i==14)return{l:.4+.8*lit(1)};return{}};
 // 7. an idea: ten points of light that make one shape, and the child who is learning it
 const tri=(x,y,z,r)=>{const o=[];for(let j=0;j<4;j++)for(let k=0;k<=j;k++)o.push([x+(k-j/2)*r,y-j*r*.87,z]);return o},ks=.86,kid={kid:1,s:ks,y:fy-ad.lo[1]*ks},UP={l:[2.35,.35,.25],r:[2.35,.35,.25]},links=(c,q,g,L)=>{let i=0;for(let j=0;j<3;j++)for(let k=0;k<=j;k++,i++){for(const m of[i+j+1,i+j+2])c.line(q[i],q[m],220,L,g,.003);c.line(q[i+j+1],q[i+j+2],220,L,g,.003)}};
 seed(57);const s7=new Cloud(),T7=tri(0,1.74,.1,.25);fig(s7,{...kid,...UP,g:0,n:30000});for(let k=0;k<10;k++){bead(s7,0,0,0,.032,900,1.7,1+k);ring(s7,0,0,0,.075,350,.8,1+k)}links(s7,T7,11,.7);floor(s7,fy,12,3);stars(s7,2500,8,13,.3);s7.done();
 const g7=(i,t)=>{if(i>=1&&i<=10){const k=i-1,a=A['g6.1']-.2+k*.17,u=S(t,a,a+1.2),n=k*2.4,p=T7[k];return{x:mix(Math.cos(n)*(T?1.1:2.1),p[0],u),y:mix(.55+Math.sin(n*1.7)*.7,p[1],u),z:mix(-.8,p[2],u),l:.3+.8*u+.9*pulse(t,a+1.2,.04)}}if(i==11)return{l:S(t,A['g6.1']+1.9,A['g6.1']+2.6)};if(i==0)return{l:.8+.5*S(t,A['g6.1'],A['g6.1']+1.5)};return{}};
 // 8. two groups: some used their hands, some only spoke
 seed(58);const s8=new Cloud(),dx=T?.62:1.25,sp=T?.27:.44,PL=[[-1,.35],[0,.55],[1,.35],[-.5,-.35],[.5,-.35]],k8=.56,TT=[-1,1].map(s=>tri(s*dx,1.12,0,T?.17:.18));for(const s of[-1,1])PL.forEach(([a,z],n)=>{const o={kid:1,s:k8,x:s*dx+a*sp,z:z*.9,y:fy-ad.lo[1]*k8,yaw:-s*.12,n:9500,g:s<0?0:1};if(s<0){const p=fig(s8,{...o,l:[1.5+.4*(n%2),.7,.2],r:[1.1+.5*((n+1)%2),.9,.2]});for(const h of[1,-1])s8.glow(...p(TIP(h)),.04,900,1.8,2)}else{const p=fig(s8,o),m=p([0,.62,.16]);for(let r=1;r<4;r++)ring(s8,m[0],m[1],m[2]+r*.05,r*.035,260,1.5-.3*r,3,'z',.002)}});
 TT.forEach((q,s)=>{q.forEach(p=>{bead(s8,...p,.022,600,1.5,4+s)});links(s8,q,4+s,.5)});floor(s8,fy,6,3);s8.done();
 const g8=(i,t)=>{const a=A['g6.2'],b=A['g6.3'];if(i==0)return{l:.35+.8*S(t,a-.3,a+.5)-.35*S(t,b,b+.6)};if(i==2)return{l:S(t,a+.2,a+.9)*(.85+.35*Math.sin(t*5))};if(i==1)return{l:.3+.9*S(t,b-.2,b+.5)};if(i==3)return{l:S(t,b,b+.4)*(.6+.4*Math.sin(t*9))};if(i==4||i==5)return{l:.9};return{}};
 // 9. four weeks later: one of each, close. The shape above the first holds; above the second it goes
 seed(59);const s9=new Cloud(),d9=T?1.1:1.35,k9=[-1,1].map(s=>tri(s*d9,1.68,.1,.23)),f0=fig(s9,{...kid,l:[1.5,.8,.25],r:[1.9,.55,.25],x:-d9,yaw:.15,g:0,n:30000});fig(s9,{...kid,x:d9,yaw:-.15,g:1,n:30000});for(const h of[1,-1])s9.glow(...f0(TIP(h)),.05,1600,1.7,2);
 k9[0].forEach((p,k)=>{const g=k==6||k==4?4:3;bead(s9,...p,.032,900,1.6,g);ring(s9,...p,.075,350,.8,g)});k9[1].forEach((p,k)=>{const g=k==7||k==2?5:6+(k%4);bead(s9,...p,.032,900,1.6,g);ring(s9,...p,.075,350,.8,g)});links(s9,k9[0],10,.7);links(s9,k9[1],11,.7);
 for(let k=0;k<4;k++)bead(s9,0,0,0,.05,1800,1.6,12+k);floor(s9,fy,16,3.6);s9.done();
 const g9=(i,t)=>{const b=A['g7.0'],a=A['g7.1'],c=A['g7.2'],k=S(t,c+.9,c+3.2);if(i==0)return{l:.6+.6*S(t,a,a+.8)-.5*S(t,c-.4,c+.6)+.45*S(t,E.g7+.2,E.g7+1)};if(i==2)return{l:.35+.9*S(t,a+.4,a+1.2)};if(i==3)return{l:.75+.6*S(t,a+1.6,a+2.6)};if(i==4)return{l:.75-.55*S(t,a+1.2,a+2.4)};if(i==10)return{l:.8-.3*S(t,a+1.2,a+2.4)};
  if(i==1)return{l:.45+.6*S(t,c-.4,c+.6)};if(i==5)return{l:.75};if(i>=6&&i<=9){const u=S(t,c+.8+(i-6)*.4,c+2.4+(i-6)*.4);return{l:.75*(1-u)+.02,y:-.35*u,d:.10*u}}if(i==11)return{l:.8*(1-k)};
  if(i>=12&&i<16){const w=b-.9+(i-12)*.45,u=cl((t-w)/1.1),an=PI*(1-u);return{x:Math.cos(an)*(T?1.5:2.4),y:-.3+Math.sin(an)*(T?1.9:1.65),z:-1,l:Math.sin(u*PI)}}return{}};
 // 10. software: a screen with writing on it, and a person whose hands it never sees
 seed(60);const s10=new Cloud(),sx=T?.85:1.25,m0=fig(s10,{x:-sx,y:py,yaw:PI/2-.15,g:0,n:30000,L:1.3,l:[1.0,.9,.15],r:[1.6,.55,.2]});for(const h of[1,-1]){const p=m0(TIP(h));s10.glow(...p,.045,2600,1.8,1).glow(...p,.15,1200,.4,1);for(let k=0;k<5;k++)ring(s10,p[0]+.12+k*.13,p[1]-(k*.02),p[2],.05+k*.035,520,1.2-.12*k,3+k,'x')}
 computer(s10,sx*.8,-.12,0,T?2.0:2.25,8,9,-PI/2+.35);floor(s10,fy,10,3);s10.done();
 const g10=(i,t)=>{const a=A['g8.0'];if(i==1)return{l:S(t,a-.6,a+.3)*(.9+.35*Math.sin(t*4))};if(i>=3&&i<8){const u=(t*.8-(i-3)*.2)%1;return{l:S(t,a-.2,a+.5)*(.25+1.1*pulse(((u+1)%1),.3,.03))*(1-.13*(i-3))}}if(i==9)return{l:1.5-1.0*S(t,a+1.6,a+2.6)};if(i==8)return{l:1.35-.3*S(t,a+1.6,a+2.6)};return{}};
 // 11. twenty-one points on a hand, on a phone. The picture stays; only the points come out
 seed(61);const s11=new Cloud(),hz=1.55,M=p=>[-(p[2]+.15)*hz,(p[0]+.5)*hz,-(p[1]+.05)*hz],Q=J.map(M),PW=.64,PH=1.1;hand(s11,M,56000,1.0,0,-1.32);
 for(const z of[-.32,-.38])s11.path(u=>{const r=.12,a=PW-r,b=PH-r,k=u*4,q=Math.floor(k),f=k-q,cn=[[1,1],[-1,1],[-1,-1],[1,-1]][q%4];if(f<.18){const an=q*PI/2+f/.18*PI/2;return[cn[0]*a+Math.cos(an)*r,cn[1]*b+Math.sin(an)*r,z]}const v=(f-.18)/.82;return q==0?[mix(a,-a,v),PH,z]:q==1?[-PW,mix(b,-b,v),z]:q==2?[mix(-a,a,v),-PH,z]:[PW,mix(-b,b,v),z]},8000,1.5,1,.005);s11.line([-.13,PH-.07,-.32],[.13,PH-.07,-.32],700,1.2,1,.005);
 Q.forEach((p,k)=>{const g=2+(k?1+Math.floor((k-1)/4):0);s11.glow(...p,.02,900,2.1,g);s11.glow(...p,.06,300,.4,g)});BONES.forEach(([a,b],k)=>s11.line(Q[a],Q[b],420,1.1,8+Math.floor(k/4),.003));stars(s11,2500,8,14,.3);s11.done();
 const g11=(i,t)=>{const a=A['g9.1'],b=A['g9.2'],o=S(t,b+.2,b+2.0),z=.75*o;if(i==0)return{l:(1.1-.45*S(t,a,a+1))*(1-.72*o)};if(i==1)return{l:S(t,A.g9-.4,A['g9.0']+.6)*(1+.5*pulse(t,b+.2,.1))};if(i==2)return{z,l:S(t,a-.1,a+.2)};if(i>=3&&i<8){const w=a+.25+(i-3)*.3;return{z,l:S(t,w,w+.3)*(1+1.2*pulse(t,w+.3,.03))}}if(i>=8&&i<13){const w=a+.35+(i-8)*.3;return{z,l:S(t,w,w+.4)}}return{}};
 const t2=A.g2-1.1,t3=A.g3-1.0,t3b=A['g3.2']-.7,t4=A.g4-1.1,t5=A['g4.1']-.7,t6=A.g5-1.3,t7=A.g6-1.2,t8=A['g6.2']-1.0,t9=A.g7-1.1,t10=A.g8-1.2,t11=A.g9-1.2,t12=A.g10-1.2,tE=E.g10+.6;
 const yw=k=>-(th(k)+PI+mix(.35,.6,k/2))+TAU,foc=k=>[Math.sin(th(k))*RR*.8,.18,Math.cos(th(k))*RR*.8];
 const shots=[...ident(),
 {t:6.4,tr:.01,k:s1,gain:1.1,fade:t=>S(t,6.6,8.2),g:g1,cam:t=>({d:mix(4.3,T?4.0:3.1,S(t,6.6,t2+1)),yaw:mix(-.55,.3,S(t,6.6,t2+1.5)),pitch:.12,eye:[0,T?.2:.17,.1],y:T?.47:.47})},
 {t:t2,tr:1.8,loose:.6,k:s2,gain:1.2,cam:t=>({d:T?4.0:3.4,yaw:.1,pitch:.34,eye:[0,.02,0],y:T?.48:.53}),g:(i,t)=>i<3?{r:mix(1.6,-.75,S(t,t2-1,t3+1.6)),l:i==1?1.2:1}:{}},
 {t:t3,tr:1.8,loose:.7,k:s3,gain:1.35,cam:t=>{const k=(t-t3)/(t3b+1.4-t3);return{d:2.6,yaw:.10*Math.sin(k*4),pitch:.05*Math.sin(k*3+1),roll:-.12+.32*k,eye:[0,0,mix(.2,-7.4,k*k*.45+k*.55)],y:T?.45:.47}},g:(i,t)=>i<4?{l:1+.6*Math.sin(t*1.6+i*1.6)**2}:{}},
 {t:t3b,tr:1.6,loose:.8,k:'hand',gain:1.1,cam:t=>({d:mix(T?4.6:4.3,T?4.1:3.6,S(t,t3b,t4+1)),yaw:mix(-.3,.12,S(t,t3b,t4)),y:T?.46:.5})},
 {t:t4,tr:1.3,loose:.25,k:s4,gain:1.15,cam:t=>({d:mix(T?4.5:3.4,T?4.0:3.0,S(t,t4,t5+1)),yaw:mix(.75,.35,S(t,t4,t5+1)),pitch:.12,eye:[T?-.05:-.1,0,0],y:T?.45:.49}),g:(i,t)=>{const a=A['g4.0']+.05;return i>=1&&i<=12?{l:S(t,a+(i-1)*.04,a+.12+(i-1)*.04)}:i==13?{l:S(t,a+.45,a+.65)*(1+1.5*pulse(t,a+.65,.03))}:{}}},
 {t:t5,tr:.75,loose:.15,k:s5,gain:1.15,g:g5,cam:t=>{const k=S(t,t5,a1+.4)+S(t,a2-.6,a2+.5),w=S(t,a3-.35,a3+2.8),f=foc(k);return{d:mix(T?3.3:2.75,T?8.0:6.2,w),yaw:mix(yw(k),-.45-.12*S(t,a3+2,t6+1.5),w),pitch:mix(.06,T?.55:.42,S(w,0,.55)),eye:[mix(f[0],0,w),mix(f[1],-.05,w),mix(f[2],0,w)],y:mix(T?.46:.5,T?.47:.51,w)}}},
 {t:t6,tr:1.8,loose:.6,k:s6,gain:1.15,g:g6,cam:t=>({d:mix(4.0,3.1,S(t,t6,t7+1))*(T?1.12:1),yaw:mix(-.5,.4,S(t,t6,t7+1.5)),pitch:.08,eye:[0,mix(.0,.22,S(t,t6,t7)),0],y:T?.46:.5})},
 {t:t7,tr:1.8,loose:.6,k:s7,gain:1.1,g:g7,cam:t=>({d:mix(T?4.6:5.3,T?4.0:4.75,S(t,t7,t8+1)),yaw:mix(.4,-.15,S(t,t7,t8+1)),pitch:.02,eye:[0,.54,0],y:T?.46:.5})},
 {t:t8,tr:1.6,loose:.6,k:s8,gain:1.15,g:g8,cam:t=>({d:mix(T?4.5:4.1,T?4.2:3.8,S(t,t8,t9)),yaw:mix(-.16,.12,S(t,t8,t9+1)),pitch:.1,eye:[0,.24,0],y:T?.46:.44})},
 {t:t9,tr:1.5,loose:.6,k:s9,gain:1.1,g:g9,cam:t=>{const a=A['g7.1'],c=A['g7.2'],p=S(t,a-1.1,a+.9),q=S(t,c-1.0,c+.8),e=S(t,c+2.3,c+4.0);const m=d9*(T?1:.45),x=mix(mix(0,-m,p),m,q);return{d:mix(mix(T?5.6:5.2,T?4.4:4.5,p),T?5.9:5.0,e)+(T?.6:.4)*pulse(t,c-.1,.4),yaw:mix(mix(0,-.28,p),.28,q)*(1-e),pitch:.02,eye:[x*(1-e),.52,0],y:T?.48:.5}}},
 {t:t10,tr:1.8,loose:.6,k:s10,gain:1.1,g:g10,cam:t=>({d:mix(4.1,3.5,S(t,t10,t11+1))*(T?1.12:1),yaw:mix(.05,-.32,S(t,t10,t11+1)),pitch:.1,eye:[0,.12,0],y:T?.46:.5})},
 {t:t11,tr:1.8,loose:.6,k:s11,gain:1.1,g:g11,cam:t=>({d:mix(T?4.6:4.8,T?4.25:4.35,S(t,t11,A['g9.1'])),yaw:mix(-.55,.6,S(t,t11,t12+1.4)),pitch:.05,eye:[0,0,.05],y:T?.485:.51})},
 {t:t12,tr:2.2,k:'world',gain:1.1,cam:t=>({d:(T?5.6:6.0)-.9*S(t,t12,tE+2),y:T?.47:.5})},
 endShot(tE,2.4)];
 const[hy,hz_]=head(T,W,H);let tt=0;const big=(s,a,b,z)=>type(s,W/2,hy,z||(T?74:hz_),on(tt,a,b,.6,.6)),lab=(s,x,a,b)=>type(s,W/2+x,T?H*.725:H*.81,T?40:36,on(tt,a,b,.5,.5),{w:500,c:'#ddd',ls:0});
 return{shots,dur:cap.dur,t0:20,par:t=>({turn:1,spin:-.3+(t-t12)*.08,grow:T?.8:1.5}),
 over:t=>{tt=t;big('The Gesture Lab',A['g2.0']+.5,t3+.4,T?92:96);big('Universal grammar',A['g3.0']+.7,A['g3.1']-.1);big('What we say without words',A['g3.2']+.4,t4+.4,T?72:76);big('All of it, all at once',A['g5.0']+1.5,t7+.3);
  const lx=T?W*.235:W*.205;lab('used their hands',-lx,A['g6.2']+.4,t9+.3);lab('only spoke',lx,A['g6.3']+.1,t9+.3);big('Four weeks later',A['g7.0'],A['g7.1']+.1);big('Kept most of it',A['g7.1']+1.8,A['g7.2']-.5);big('Lost most of it',A['g7.2']+1.8,t10+.3);
  big('21 points on each hand',A['g9.1']+.3,A['g9.2']-.1,T?72:hz_);big('No picture and no sound leaves the phone',A['g9.2']+.3,t12+.4,T?64:68);endType(t,tE+1.2,'The Gesture Lab')},
 out:t=>1-S(t,cap.dur-1.1,cap.dur-.1)}}
