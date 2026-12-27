// "The Snowflake: Fuckari in Action" (16 Sep 2026). The spoken words are Jason's own, cut from the post.
// One crystal grows through the whole film: vapour, six molecules, a hexagon, corners, tips, arms, branches.
{
const P3=Math.PI/3,dir=(k,r,x=0,y=0)=>[x+Math.cos(k*P3-Math.PI/2)*r,y+Math.sin(k*P3-Math.PI/2)*r];
const hex=(r,x=0,y=0,z=0)=>Array.from({length:7},(_,k)=>[...dir(k,r,x,y),z]);
// a hexagon whose corners have grown out by p (0 = a plain hexagon)
const horned=(r,p)=>{const l=[];for(let k=0;k<6;k++){const c=dir(k,r),a=dir(k-1,r),b=dir(k+1,r),w=.2;l.push([mix(c[0],a[0],w),mix(c[1],a[1],w)],dir(k,r*(1+p)),[mix(c[0],b[0],w),mix(c[1],b[1],w)])}l.push(l[0]);return l};
// the ice lattice: honeycomb cells of side s inside radius R
const comb=(s,n)=>{const o=[];for(let q=-n;q<=n;q++)for(let r=-n;r<=n;r++)if(Math.abs(q+r)<=n)o.push(hex(s,s*Math.sqrt(3)*(q+r/2),s*1.5*r));return o};
// a six-fold flake with its own history: where the side branches sit and how long they are depends on the seed
const own=(R,s,m=4)=>{const o=[];for(let k=0;k<6;k++){const a=k*P3-Math.PI/2;o.push([[0,0],dir(k,R)]);for(let j=0;j<m;j++){const f=.2+.72*(j+.8*rnd(j,s))/m,l=R*(.1+.38*rnd(j,s+5))*(1.15-f*.7),b=dir(k,R*f);for(const d of[-1,1]){const e=[b[0]+Math.cos(a+d*P3)*l,b[1]+Math.sin(a+d*P3)*l];o.push([b,e]);if(rnd(j,s+9)>.5){const h=[mix(b[0],e[0],.6),mix(b[1],e[1],.6)];o.push([h,[h[0]+Math.cos(a)*l*.4,h[1]+Math.sin(a)*l*.4]])}}}}if(rnd(s,3)>.4)o.push(hex(R*(.16+.22*rnd(s,4))));return o};
// water: one oxygen and two hydrogens, 104.5 degrees apart
const water=(list,q=1)=>{const O=[],Hy=[];for(const[x,y,z,s,a]of list){O.push([x,y,z,30*s*q,s]);for(const d of[-.912,.912])Hy.push([x+Math.cos(a+d)*42*s*q,y+Math.sin(a+d)*42*s*q,z,17*s*q,s*.55])}return[O,Hy]};
// round blobs at chosen places [x,y,z,r,weight] (the engine's own dots shape covers only part of each ball)
SH.orbs=o=>{const P=o.pts,T=P.reduce((a,p)=>a+(p[4]||1),0);return i=>{let d=rnd(i,7)*T,k=0;while(d>(P[k][4]||1)&&k<P.length-1)d-=P[k++][4]||1;const p=P[k],u=1-2*rnd(i,11),a=rnd(i,12)*TAU,q=Math.sqrt(1-u*u),r=p[3]*Math.cbrt(rnd(i,3));return[p[0]+q*Math.cos(a)*r,p[1]+u*r,(p[2]||0)+q*Math.sin(a)*r,1]}};
const mol=(list,o={})=>{const[O,Hy]=water(list,o.q);const n=o.n||.4,k={flow:o.flow,wrap:o.wrap,spin:o.spin,rot:o.rot};return[{s:'orbs',pts:O,n:n*.62,c:o.c||['blue','lilac'],a:o.a||.4,...k},{s:'orbs',pts:Hy,n:n*.38,c:'bone',a:(o.a||.4)*1.1,...k}]};
const loose=(n,w,h,d,s0=1)=>Array.from({length:n},(_,k)=>[(rnd(k,61)-.5)*w,(rnd(k,62)-.5)*h,(rnd(k,63)-.5)*d,s0*(.7+.7*rnd(k,64)),rnd(k,65)*TAU]);
const cloud=x=>{x.lineWidth=9;x.beginPath();x.moveTo(130,350);x.bezierCurveTo(30,350,30,230,125,225);x.bezierCurveTo(125,130,255,100,295,180);x.bezierCurveTo(370,140,430,200,405,250);x.bezierCurveTo(485,260,480,350,400,350);x.closePath();x.stroke()};
const snow=(n,seed,c,sz=1)=>Array.from({length:n},(_,k)=>({s:'flake',depth:1,r:(46+80*rnd(k,seed))*sz,w:3,n:.5/n,at:[(rnd(k,seed+1)-.5)*1900,(rnd(k,seed+2)-.5)*1300,(rnd(k,seed+3)-.5)*1100-100],rot:[rnd(k,seed+4)*.9,rnd(k,seed+5)*.9,rnd(k,seed+6)*2],c:c[k%c.length],a:.4,flow:[0,60+50*rnd(k,seed+7),0],wrap:TALL?1700:1250}));
const vapour=(n=.1)=>({s:'field',w:2400,h:1500,d:1300,n,c:['blue','bone'],a:.3});
const six=(r,c='gold',n=.03,rr=16)=>({s:'orbs',pts:[0,1,2,3,4,5].map(k=>[...dir(k,r),10,rr]),n,c,a:.42});
const sheet=(y,c)=>({s:'wave',w:2600,d:1500,amp:26,rows:18,at:[0,y,-200],n:.09,c,a:.34,flow:[0,-150,0],wrap:1300});
const row=TALL?[[-250,-330],[250,-140],[-250,110],[230,330]]:[[-600,0],[-240,0],[170,0],[610,0]];
const step=(i,g)=>[...row[i],0];
const many=TALL?[[-270,-400],[270,-400],[-270,0],[270,0],[-270,400],[270,400]]:[[-560,-190],[0,-190],[560,-190],[-560,215],[0,215],[560,215]];
const dance=[{s:'galaxy',r:230,arms:3,n:.26,c:['gold','rose','bone'],a:.34,rot:[1.1,0,0],at:TALL?[0,-330,0]:[-480,0,0],spin:.5},{s:'flake',r:240,depth:2,w:3,n:.36,c:['bone','lilac'],a:.4,at:TALL?[0,290,0]:[480,0,0]}];
// two bent arrows between the pair: structure there, constraint back
const bow=q=>{const l=Array.from({length:40},(_,k)=>{const u=k/39;return TALL?[q*(110+110*Math.sin(u*Math.PI)),q*mix(170,-170,u)-40]:[q*mix(-250,250,u),-q*(110+170*Math.sin(u*Math.PI))]}),e=l[39],f=l[36],a=Math.atan2(e[1]-f[1],e[0]-f[0]);return[l,[[e[0]-34*Math.cos(a-.5),e[1]-34*Math.sin(a-.5)],e,[e[0]-34*Math.cos(a+.5),e[1]-34*Math.sin(a+.5)]]]};
const arcs=n=>[TALL?-1:1,TALL?1:-1].map((q,j)=>({s:'poly',lines:bow(q),w:6,n:n[j],c:j?'lilac':'gold',a:.6}));
const F0=d=>{if(TALL)for(const b of d.beats)for(const x of[b,...(b.then||[])])if(x.cam)x.cam.d*=.82;FILM(d)};
F0({slug:'snowflake-fuckari-in-action',tag:'jt05-',key:54,title:'The Snowflake',sub:'Fuckari in Action',
beats:[
 {say:'You have seen a few million of them. Most of them melted before anyone looked. A snowflake.',bg:'navy',hold:1,
  show:snow(34,71,['bone','blue','lilac']),cam:{d:1150,push:.12},
  then:[{on:'A snowflake',show:[{s:'flake',r:390,depth:2,w:4,n:.62,c:['bone','blue','lilac'],a:.4}],cam:{d:1080,yaw:.3,orbit:-.06}}]},
 {say:'Nobody has a stake in what a snowflake is. That is also why it is about you.',bg:'maroon',
  show:[{s:'flake',r:200,depth:2,w:3,n:.36,c:['bone','lilac'],a:.32},{s:'ring',r:400,w:4,n:.14,c:'rose',a:.4}],cam:{d:1080,orbit:.03},
  then:[{on:'That is also why',show:[{s:'being',h:640,n:.46,c:['bone','rose'],a:.3,at:[0,10,0]},{s:'flake',r:62,depth:1,w:2,n:.07,c:['gold','hot'],a:.6,at:[0,-120,90]}],cam:{d:1060,yaw:-.2,orbit:.03}}],
  words:[{t:'about you',on:'about you',x:640,y:-250,z:120,i:1,c:'rose',tall:{x:0,y:-450}}]},
 {say:'What forms changes what can form next.',bg:'purple',hold:1.1,
  show:[{s:'dot',r:24,n:.05,c:'gold',a:.8,at:step(0)},{s:'poly',lines:[hex(100),...comb(29,1)],w:3,n:.14,c:'lilac',a:.5,at:step(1)},{s:'flake',r:140,depth:0,w:7,n:.13,c:['lilac','blue'],a:.45,at:step(2)},{s:'flake',r:190,depth:2,w:2.5,n:.34,c:['bone','lilac'],a:.36,at:step(3)}],cam:{d:1180,push:.03},
  links:[[0,1,'What forms'],[1,2,'changes'],[2,3,'can form next']].map(([a,b,on],j)=>({a:step(a),b:step(b),c:'gold',on,bend:TALL?-60:-150}))},
 {say:'Imagine a snowflake forming high in the atmosphere. At first, there is no snowflake.',bg:'navy',
  show:[{s:'icon',draw:cloud,size:860,depth:90,n:.36,c:['bone','blue'],a:.42,at:[0,-10,0],tall:{size:800}},{s:'icon',draw:cloud,key:'b',size:420,depth:50,n:.12,c:'lilac',a:.3,at:[-640,-170,-500]},{s:'icon',draw:cloud,key:'c',size:460,depth:50,n:.12,c:'blue',a:.3,at:[680,140,-450]},vapour()],cam:{d:1200,push:.2},
  then:[{on:'At first',show:[...mol(loose(46,1900,1200,1300,1.25),{n:.62,a:.36,spin:.05}),vapour(.1)],cam:{d:950,yaw:.15,orbit:.05},sw:300}],
  words:[{t:'no snowflake',on:'no snowflake',z:120,i:1,c:'bone'}]},
 {say:'A small number of water molecules form an ordered ice structure.',bg:'navy',hold:1.2,
  show:[...mol([0,1,2,3,4,5].map(k=>[...dir(k,300+90*rnd(k,2)),(rnd(k,3)-.5)*300,2.1,rnd(k,8)*TAU]),{n:.5,a:.34}),vapour(.12)],cam:{d:1100,yaw:-.15,orbit:.04},
  then:[{on:'an ordered',show:[...mol([0,1,2,3,4,5].map(k=>[...dir(k,250),0,1.7,k*P3+P3-Math.PI/2+.912]),{n:.44,a:.34}),{s:'poly',lines:[hex(250)],w:4,n:.08,c:'gold',a:.5},{s:'poly',lines:comb(250,1),w:2,n:.1,c:'blue',a:.3,at:[0,0,-60]}],cam:{d:1120,yaw:.2,pit:.12,orbit:-.05}}]},
 {say:'The crystal becomes hexagonal. What happens after the hexagon exists?',bg:'purple',hold:1.2,mood:'hit',
  show:[{s:'poly',lines:comb(47,4),w:2.5,n:.42,c:['blue','lilac'],a:.34},{s:'poly',lines:[hex(400)],w:7,n:.18,c:'bone',a:.6},six(400)],cam:{d:1100,yaw:.35,pit:.3,orbit:-.07},
  then:[{on:'What happens',show:[{s:'poly',lines:[hex(340,0,0,60),hex(340,0,0,-60),...[0,1,2,3,4,5].map(k=>[[...dir(k,340),-60],[...dir(k,340),60]])],w:5,n:.4,c:['bone','lilac'],a:.5},{s:'field',w:2400,h:1500,d:1800,n:.24,c:['lilac','blue'],a:.25,flow:[0,40,0],wrap:1700}],cam:{d:1160,yaw:-.3,pit:.25,orbit:.08}}],
  words:[{t:'What happens after?',on:'What happens',z:60,i:1,c:'bone',tall:{t:'What happens\nafter?',z:88}}]},
 {say:'Before the crystal existed, there was no such thing as a corner. Now there is. And the corner changes what can happen locally.',bg:'army',
  show:[{s:'field',w:2600,h:1500,d:1800,n:.5,c:['green','bone'],a:.26}],cam:{d:1100,orbit:.03},
  then:[{on:'Now there is',show:[{s:'poly',lines:[hex(900,0,TALL?760:900)],w:9,n:.3,c:['bone','green'],a:.6},{s:'poly',lines:[hex(840,0,TALL?760:900)],w:4,n:.12,c:'green',a:.35},{s:'dot',r:34,n:.05,c:'gold',a:.9,at:[0,TALL?-140:0,10]},...mol([[0,-75,20,1.1,-1.57],[-70,-15,20,1,2.6],[74,-20,20,1,.5],[-60,-135,60,1,3.6],[70,-165,-60,.95,5],[-170,-230,0,1.2,1],[190,-280,-80,1.1,2],[20,-300,60,1.2,1.5],[-360,-130,-60,1.1,.4],[380,-90,40,1.15,2.8],[-560,-250,0,1.1,1.2],[590,-240,-60,1.1,2.4],[-330,-340,-200,1,.2],[400,-350,0,1,4]].map(q=>[q[0],q[1]+(TALL?-140:0),...q.slice(2)]),{n:.34,a:.55})],cam:{d:1080,yaw:.12,orbit:-.03}}],
  words:[{t:'no such thing',on:'no such thing',z:110,i:1,c:'green',out:-5}],
  labels:[{t:'corner',p:[0,TALL?-20:125,0],on:'the corner changes',c:'gold',z:44}],pulse:[{on:'Now there is',c:'gold',r:60,p:[0,TALL?-140:0,10]},{on:'the corner changes',c:'gold',r:60,p:[0,TALL?-140:0,10]}]},
 {say:'Because a corner has grown, it protrudes farther. Which gives it better vapor access. Which lets it grow faster. Which makes it protrude farther still.',bg:'maroon',mood:'rise',hold:1,
  show:[{s:'poly',lines:[horned(210,.14)],w:6,n:.34,c:['bone','rose'],a:.5},{s:'poly',lines:comb(30,3),w:2,n:.14,c:'lilac',a:.25},six(240),vapour(.1)],cam:{d:1040,pit:.1,push:0},
  then:[['Which gives',.42],['Which lets',.72],['farther still',1.05]].map(([on,p],j)=>({on,show:[{s:'poly',lines:[horned(210,p)],w:6,n:.34,c:['bone','rose'],a:.5},{s:'poly',lines:comb(30,3),w:2,n:.14,c:'lilac',a:.25},six(210*(1+p),'gold',.05+.02*j,16+4*j),{s:'poly',lines:[0,1,2,3,4,5].flatMap(k=>[-.16,0,.16].map(o=>[dir(k+o,980),dir(k+o*.35,210*(1+p)+45)])),w:7,n:.07+.03*j,c:['blue','lilac'],a:.3}],cam:{d:1040+20*j,pit:.1,yaw:.1*j,push:0},sw:70}))},
 {say:'No molecule was pushed. Every molecule did exactly what molecular physics says it does.',bg:'navy',mood:'still',
  show:[{s:'shell',r:165,n:.34,c:['blue','lilac'],a:.42,at:[0,-110,0]},{s:'shell',r:92,n:.14,c:'bone',a:.42,at:[-182,32,40]},{s:'shell',r:92,n:.14,c:'bone',a:.42,at:[182,32,40]},{s:'hoop',r:430,w:4,n:.08,c:'blue',a:.4,at:[0,-60,0],rot:[.3,0,.1]}],cam:{d:1060,orbit:.03},
  then:[{on:'did exactly',show:mol(Array.from({length:TALL?60:66},(_,k)=>{const c=TALL?6:11;return[(k%c-(c-1)/2)*(TALL?190:165),(((k/c)|0)-(TALL?4.5:2.5))*(TALL?130:155),(rnd(k,5)-.5)*260,1.05,Math.PI/2+(rnd(k,6)-.5)*1.4]}),{n:.8,a:.6}),cam:{d:1120,yaw:-.25,orbit:.04}}],
  words:[{t:'No molecule was pushed.',on:'No molecule',y:315,z:80,i:1,c:'bone',tall:{t:'No molecule\nwas pushed.',y:400},out:-3.6}]},
 {say:'The protruding corners become tips. The tips become arms. The arms become branches.',bg:'purple',mood:'hit',hold:1.3,
  show:[{s:'poly',lines:[horned(150,.9),hex(150)],w:5,n:.4,c:['bone','lilac'],a:.45},six(285,'gold',.06,18)],cam:{d:1000,yaw:-.2,push:0},
  then:[{on:'The tips',show:[{s:'flake',r:380,depth:1,w:5,n:.5,c:['bone','lilac'],a:.42},{s:'poly',lines:[hex(110)],w:4,n:.06,c:'gold',a:.5}],cam:{d:1040,yaw:.05,push:0},sw:90},
   {on:'The arms',show:[{s:'flake',r:410,depth:3,w:2,n:.76,c:['bone','lilac','blue'],a:.36}],cam:{d:1080,yaw:.3,pit:.15,orbit:-.06},sw:220}]},
 {say:'It is falling through the atmosphere, and the atmosphere is layered. The structure built under the previous regime persists into the next one.',bg:'navy',
  show:[sheet(-560,'blue'),sheet(-240,'lilac'),sheet(90,'blue'),sheet(420,'lilac'),{s:'flake',r:250,depth:2,w:3,n:.4,c:['bone','hot'],a:.42,rot:[-.75,-.2,.15],at:[0,-20,120]}],cam:{d:1120,pit:.25,orbit:.06},
  then:[{on:'The structure built',show:[sheet(-560,'ember'),sheet(-240,'rose'),sheet(90,'ember'),sheet(420,'rose'),{s:'flake',r:310,depth:2,w:3,n:.36,c:['bone','hot'],a:.42,rot:[-.45,.3,-.25],at:[0,-20,120]},{s:'poly',lines:[0,1,2,3,4,5].map(k=>hex(44,...dir(k,310))),w:4,n:.12,c:'gold',a:.5,rot:[-.45,.3,-.25],at:[0,-20,120]}],bg:'maroon',cam:{d:1140,pit:.2,orbit:-.05}}],
  words:[{t:'persists',on:'persists',x:TALL?0:560,y:270,z:110,i:1,c:'gold',tall:{y:470}}]},
 {say:'Noise is the seed material the constraint regime works on. This is why no two snowflakes are alike.',bg:'army',hold:1.2,
  show:[{s:'field',w:2200,h:1300,d:1200,n:.6,c:['green','bone','army'],a:.36},{s:'dot',r:24,n:.03,c:'gold',a:1}],cam:{d:1050,orbit:.04},
  then:[{on:'This is why',show:many.map((p,k)=>({s:'poly',lines:own(TALL?180:178,k*13+4,3+k%3),w:2.5,n:.135,c:[['bone','green'],['bone','gold'],['bone','blue'],['bone','lilac'],['bone','rose'],['bone','ember']][k],a:.42,at:[...p,0],rot:[0,(k%3-1)*.15,0]})),cam:{d:TALL?1090:1130,push:.03},sw:300}],
  pulse:[{on:'seed',c:'gold',r:60}],
  words:[{t:'noise',on:'Noise',y:-250,z:130,i:1,c:'bone',out:-4}]},
 {say:'A finished snowflake is not a shape that happens to have taken time to appear. It is a record.',bg:'maroon',hold:1.2,
  show:[{s:'poly',lines:own(400,17,5),w:3,n:.55,c:['bone','lilac'],a:.42}],cam:{d:1080,yaw:-.2,orbit:.05},
  then:[{on:'It is a record',show:[{s:'poly',lines:own(400,17,5),w:3,n:.3,c:'bone',a:.3},...['gold','ember','rose','lilac','blue','green'].map((c,k)=>({s:'poly',lines:[hex(68*(k+1))],w:5,n:.045+.014*k,c,a:.6,at:[0,0,(5-k)*46]}))],cam:{d:1160,yaw:.4,pit:.38,orbit:-.05}}],
  words:[{t:'a record',on:'a record',x:TALL?0:620,y:TALL?-490:-250,z:120,i:1,c:'gold'}]},
 {say:'That is the snowflake. That is constraint resonance. That is Fuckari.',bg:'purple',mood:'hit',hold:1.3,
  show:[{s:'flake',r:250,depth:2,w:3,n:.4,c:['bone','lilac'],a:.4}],cam:{d:1060,push:0},
  then:[{on:'That is constraint',show:[{s:'flake',r:200,depth:2,w:3,n:.3,c:['bone','lilac'],a:.38},...[0,1,2].map(k=>({s:'arc',r:350,a0:k*TAU/3+.12-Math.PI/2,a1:(k+1)*TAU/3-.12-Math.PI/2,w:9,n:.09,c:['gold','rose','blue'][k],a:.55})),{s:'orbs',pts:[0,1,2].map(k=>[Math.cos(k*TAU/3-Math.PI/2)*350,Math.sin(k*TAU/3-Math.PI/2)*350,0,20]),n:.04,c:'hot',a:.7}],cam:{d:1080,yaw:.15,push:0}},
   {on:'That is Fuckari',show:[{s:'text',t:'Fuckari',size:TALL?330:440,n:.6,c:['bone','gold','lilac'],a:.42,at:[0,-20,0],depth:50}],cam:{d:1060,yaw:-.12,orbit:.04},sw:420}]},
 {say:'The snowflake cannot question its own lattice. Consciousness is what emerges when a constraint regime becomes self-editable.',bg:'navy',mood:'warm',hold:1.4,
  show:[{s:'flake',r:330,depth:2,w:3,n:.36,c:['blue','bone'],a:.4,at:[0,-10,60]},{s:'poly',lines:comb(110,5),w:2.5,n:.3,c:'blue',a:.26,at:[0,0,-140]}],cam:{d:1080,yaw:.2,orbit:-.03},
  then:[{on:'Consciousness',show:[{s:'being',pose:0,h:640,n:.42,c:['bone','lilac'],a:.3,at:[0,20,0]},{s:'flake',r:430,depth:2,w:2.5,n:.26,c:['lilac','blue'],a:.26,at:[0,-60,-260]},{s:'dot',r:18,n:.03,c:'gold',a:.9,at:[0,-256,60]}],bg:'purple',cam:{d:1100,yaw:-.15,orbit:.03}}],
  pulse:[{on:'self-editable',c:'gold',r:70,p:[0,-256,60]}],
  words:[{t:'self-editable',on:'self-editable',x:TALL?0:560,y:TALL?460:240,z:96,i:1,c:'gold'}]},
 {say:'Emergence creates the structure. The structure constrains the next emergence. That is the entire dance.',bg:'maroon',hold:1.8,
  show:[...dance,...arcs([.09,.0])],cam:{d:1160,push:.03},
  then:[{on:'The structure constrains',show:[...dance,...arcs([.07,.07])],cam:{d:1160,push:.03},sw:60},{on:'That is the entire',show:[{s:'flake',r:330,depth:3,w:2,n:.42,c:['bone','gold','lilac'],a:.36},...snow(24,171,['bone','rose','lilac'],.9).map(p=>({...p,n:.02}))],bg:'purple',cam:{d:1120,pit:.12,yaw:-.3,orbit:.12},sw:420}]},
]})}
