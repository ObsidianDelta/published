// "Human Delta Value" (1 Oct 2026, rewritten 18 Oct). The spoken words are Jason's own, cut from the post.
{
const P=(x,w,...p)=>{x.lineWidth=w;x.beginPath();p.forEach(([a,b],k)=>k?x.lineTo(a,b):x.moveTo(a,b));x.stroke()};
// a hand on a cave wall: fingers and palm, bare outline
const hand=x=>{x.lineWidth=9;x.beginPath();x.moveTo(196,470);x.bezierCurveTo(196,420,170,390,140,350);x.lineTo(76,276);x.quadraticCurveTo(66,240,104,246);x.lineTo(168,300);x.lineTo(146,130);x.quadraticCurveTo(160,96,186,126);x.lineTo(216,262);x.lineTo(222,76);x.quadraticCurveTo(244,40,266,76);x.lineTo(270,260);x.lineTo(304,98);x.quadraticCurveTo(330,72,346,108);x.lineTo(322,276);x.lineTo(378,178);x.quadraticCurveTo(408,166,410,200);x.bezierCurveTo(390,280,372,340,336,390);x.quadraticCurveTo(322,420,324,470);x.stroke()};
const drop=x=>{x.lineWidth=10;x.beginPath();x.moveTo(256,70);x.bezierCurveTo(330,190,390,250,390,320);x.bezierCurveTo(390,480,122,480,122,320);x.bezierCurveTo(122,250,182,190,256,70);x.stroke();x.lineWidth=7;x.beginPath();x.arc(256,322,84,.5,1.5);x.stroke()};
const pot=x=>{x.lineWidth=10;x.beginPath();x.ellipse(256,210,170,34,0,0,7);x.stroke();x.beginPath();x.moveTo(86,210);x.bezierCurveTo(86,400,140,440,256,440);x.bezierCurveTo(372,440,426,400,426,210);x.stroke();for(const s of[-1,1]){x.beginPath();x.moveTo(256+s*168,250);x.bezierCurveTo(256+s*225,240,256+s*225,310,256+s*158,310);x.stroke()}};
// a drumstick, on the bone
const leg=x=>{x.lineWidth=10;x.beginPath();x.moveTo(236,310);x.bezierCurveTo(200,190,290,80,390,120);x.bezierCurveTo(470,190,410,310,290,350);x.closePath();x.stroke();P(x,10,[236,318],[150,398]);P(x,10,[270,346],[180,430]);x.beginPath();x.arc(136,410,24,1.2,5.2);x.stroke();x.beginPath();x.arc(166,440,24,5.4,9.6);x.stroke()};
const head=x=>{x.lineWidth=9;x.beginPath();x.moveTo(170,480);x.bezierCurveTo(176,420,150,390,124,350);x.bezierCurveTo(60,240,110,60,270,54);x.bezierCurveTo(400,54,430,150,418,220);x.lineTo(456,296);x.lineTo(418,310);x.lineTo(420,350);x.bezierCurveTo(420,400,380,404,326,396);x.lineTo(326,480);x.stroke()};
const page=x=>{x.lineWidth=9;x.beginPath();x.roundRect(116,50,280,412,12);x.stroke();for(let k=0;k<6;k++){const y=112+k*56;P(x,7,[152,y],[164,y+14],[186,y-14]);P(x,6,[214,y],[214+(k%2?110:142),y])}};
// a stone arch: nine stones, and the tenth, the keystone, is its own part
const st=(a,b,r,R)=>{const p=(q,z)=>[Math.cos(q)*z,Math.sin(q)*z],o=[];for(let k=0;k<=6;k++)o.push(p(a+(b-a)*k/6,R));for(let k=6;k>=0;k--)o.push(p(a+(b-a)*k/6,r));o.push(o[0]);return o};
const N=9,A0=-Math.PI,stone=k=>st(A0+Math.PI*(k+.06)/N,A0+Math.PI*(k+.94)/N,270,410);
const arch=[...Array(N).keys()].filter(k=>k!=4).map(stone).concat([-1,1].flatMap(s=>[0,1].map(j=>[[s*272,14+j*116],[s*408,14+j*116],[s*408,118+j*116],[s*272,118+j*116],[s*272,14+j*116]])));
const key=[stone(4).map(([x,y])=>[x,y])];
const quiet=[Array.from({length:260},(_,k)=>[(k-130)*6.6,Math.sin(k*.42)*190*Math.pow(1-k/260,2.2)])];
const scrib=[Array.from({length:240},(_,k)=>[Math.sin(k*.37)*110+Math.sin(k*1.13)*34,Math.cos(k*.29)*100+Math.cos(k*.91)*34])];
const gear=x=>{x.lineWidth=10;x.beginPath();for(let k=0;k<=48;k++){const a=k/48*Math.PI*2,r=(k%6<3)?210:164;x[k?'lineTo':'moveTo'](256+Math.cos(a)*r,256+Math.sin(a)*r)}x.stroke();x.beginPath();x.arc(256,256,66,0,7);x.stroke()};
const APEX=[0,-290,0];
FILM({slug:'human-delta-value',tag:'jt06-',key:48,major:false,title:'Human Delta Value',sub:'What You Bring, and What You Do With the Cognition You Get Back',
beats:[
 {say:'What is it to be human? What does a person bring that nothing else brings?',bg:'navy',hold:1,
  show:[{s:'being',h:620,n:.46,c:['bone','lilac'],a:.32,at:[0,40,0]}],cam:{d:1000,orbit:.04,yaw:-.25},
  then:[{on:'What does a person',show:[{s:'galaxy',r:900,arms:3,n:.5,c:['blue','lilac','bone'],a:.3,at:[0,60,-200],rot:[.35,0,0],spin:.05},{s:'being',h:300,n:.2,c:['gold','hot'],a:.3,at:[0,0,0]}],cam:{d:1080,pit:.1}}],
  words:[{t:'What is it to be human?',on:'What is it',y:-330,z:92,c:'bone',out:-4.6,tall:{t:'What is it\nto be human?',y:-430}}]},
 {say:'I have been asking that for a long time. It is the reason I care about anthropology at all.',bg:'maroon',
  show:[{s:'tunnel',r:380,l:4400,n:.6,c:['rose','ember','gold'],a:.36,flow:[0,0,360],wrap:4400}],cam:{d:900,push:.02},sw:400,
  then:[{on:'It is the reason',show:[{s:'icon',draw:hand,size:640,n:.34,c:['ember','ember','gold'],a:.2,depth:24,at:[0,-20,0]},{s:'field',w:2000,h:1100,d:300,at:[0,0,-260],n:.4,c:['ember','maroon'],a:.3}],cam:{d:1060,orbit:.03,yaw:-.15}}],
  words:[{t:'a long time',on:'a long time',z:110,i:1,c:'bone',out:-3.8}]},
 {say:'Human delta value is my name for the part of the answer you can keep in view: the part of an outcome that exists because a particular person was involved.',bg:'purple',mood:'rise',
  show:[{s:'delta',r:400,w:12,n:.4,c:['lilac','bone'],a:.5,at:[0,20,0]},{s:'delta',r:620,w:4,n:.12,c:'purple',a:.4,at:[0,20,-160]}],cam:{d:1080,orbit:.04,yaw:-.2},
  then:[{on:'the part of an outcome',show:[{s:'poly',lines:arch,w:5,n:.4,c:['blue','lilac'],a:.24,at:[0,120,0]},{s:'poly',lines:key,w:9,n:.08,c:'gold',a:.4,at:[0,120,0]},{s:'being',h:270,n:.14,c:['gold','hot'],a:.3,at:[0,220,0]}],cam:{d:1090,yaw:.2,orbit:-.03}}],
  words:[{t:'human\ndelta value',on:'Human delta',y:70,z:70,c:'bone',out:-5}]},
 {say:'Not what a person can do that a machine cannot. What a person does with the cognition they get back.',bg:'maroon',mood:'hit',hold:1.4,
  show:[{s:'icon',draw:gear,size:480,n:.28,c:['grey','blue'],a:.22,at:[330,-60,0],tall:{at:[120,-260,0]}},{s:'icon',draw:gear,size:300,n:.16,c:['grey','blue'],a:.22,at:[-10,170,60],tall:{at:[-190,40,60]}},{s:'being',h:380,n:.2,c:'grey',a:.24,at:[-480,0,0],tall:{at:[120,330,0]}}],cam:{d:1080,yaw:.12},
  then:[{on:'What a person does',show:[{s:'being',h:480,pose:1,n:.3,c:['bone','rose'],a:.32,at:[0,110,0]},{s:'galaxy',r:760,arms:4,n:.46,c:['gold','hot','rose'],a:.42,at:[0,-230,0],rot:[.3,0,0],spin:.18}],cam:{d:1120,pit:-.05},sw:420}],
  words:[{t:'the cognition\nthey get back',on:'the cognition',x:-540,y:210,z:88,i:1,c:'gold',tall:{x:0,y:500}}]},
 {say:'No water. The chicken goes in on the bone, skin on, and cooks in its own juices. The bird makes its own gravy. That rule is human delta value at its plainest.',bg:'army',hold:1,lead:1.2,
  show:[{s:'icon',draw:drop,size:560,n:.34,c:'blue',a:.24},{s:'poly',lines:[[[-250,240],[250,-240]]],w:12,n:.08,c:'rose',a:.45}],cam:{d:1060},
  then:[{on:'on the bone',show:[{s:'icon',draw:pot,size:680,n:.36,c:['bone','gold'],a:.5,depth:50,at:[0,90,0]},{s:'icon',draw:leg,size:270,n:.12,c:['ember','gold'],a:.5,at:[0,-190,40]},{s:'field',w:330,h:700,d:120,n:.08,c:['ember','hot'],a:.34,at:[0,-240,0],flow:[0,-90,0],wrap:700}],cam:{d:1120,orbit:.02}},
   {on:'That rule',show:[{s:'delta',r:470,w:9,n:.26,c:['gold','hot'],a:.55,at:[0,20,0]},{s:'icon',draw:pot,size:300,n:.2,c:['bone','gold'],a:.4,at:[0,110,0]}],cam:{d:1090,yaw:-.12}}],
  words:[{t:'No water.',on:'No water',x:-590,y:80,z:110,c:'bone',out:-8.7,tall:{x:0,y:440}}]},
 {say:'Human delta value has two halves. The first is what only a human can currently do.',bg:'navy',
  show:[{s:'arc',r:330,a0:Math.PI*.54,a1:Math.PI*1.46,w:14,n:.24,c:'rose',a:.55,at:[-40,0,0]},{s:'arc',r:330,a0:-Math.PI*.46,a1:Math.PI*.46,w:14,n:.24,c:'blue',a:.55,at:[40,0,0]},{s:'line',a:[-44,-325],b:[-44,325],w:5,n:.06,c:'rose',a:.5},{s:'line',a:[44,-325],b:[44,325],w:5,n:.06,c:'blue',a:.5}],cam:{d:1040,yaw:.1},
  then:[{on:'The first is',show:[{s:'arc',r:330,a0:Math.PI*.54,a1:Math.PI*1.46,w:14,n:.2,c:'rose',a:.6,at:[-40,0,0]},{s:'line',a:[-44,-325],b:[-44,325],w:5,n:.06,c:'rose',a:.6},{s:'being',h:250,n:.18,c:['bone','rose'],a:.3,at:[-190,0,0]},{s:'arc',r:330,a0:-Math.PI*.46,a1:Math.PI*.46,w:6,n:.05,c:'blue',a:.2,at:[40,0,0]}],cam:{d:960,x:-60,yaw:-.08}}],
  words:[{t:'currently',on:'currently',x:180,y:0,z:84,i:1,c:'rose',tall:{x:0,y:440}}]},
 {say:'That boundary moves, and anyone who anchors their worth to it is choosing to retreat, one capability at a time.',bg:'maroon',
  show:[{s:'grid',cols:8,rows:9,dx:70,dy:80,dot:9,n:.16,c:'gold',a:.5,sc:.86,at:[-330,20,-60],tall:{at:[-250,0,-60],sc:.8}},{s:'being',h:360,n:.2,c:['bone','rose'],a:.36,at:[-300,40,80],tall:{at:[-180,40,80]}},{s:'field',w:30,h:1100,d:1200,n:.36,c:['blue','lilac'],a:.4,at:[330,0,0],tall:{at:[260,0,0]}}],cam:{d:1160,yaw:-.36},
  then:[{on:'choosing to retreat',show:[{s:'grid',cols:2,rows:9,dx:70,dy:80,dot:9,n:.05,c:'gold',a:.5,at:[-660,0,-60],tall:{at:[-430,0,-60],sc:.8}},{s:'being',h:250,n:.16,c:['bone','rose'],a:.36,at:[-560,60,80],tall:{at:[-330,60,80]}},{s:'field',w:1100,h:1100,d:1200,n:.55,c:['blue','lilac'],a:.32,at:[260,0,0],tall:{at:[390,0,0]}}],cam:{d:1160,yaw:-.36}}],
  words:[{t:'That boundary moves',on:'That boundary',x:-330,y:-370,z:76,i:1,c:'lilac',out:-3.6,tall:{x:-120,y:-430}}]},
 {say:'The second half is what a person and their cognitive companion reach together that neither reaches alone. That one is durable.',bg:'purple',mood:'warm',hold:1.1,
  show:[{s:'being',h:300,n:.2,c:['bone','rose'],a:.32,at:[-500,190,0],tall:{at:[-330,190,0]}},{s:'shell',r:110,n:.14,c:['lilac','blue'],a:.45,at:[500,190,0],spin:.4,tall:{at:[330,190,0]}},{s:'dot',r:24,n:.03,c:'hot',a:.9,at:[500,190,0],tall:{at:[330,190,0]}}],cam:{d:1160},
  then:[{on:'reach together',show:[{s:'poly',lines:[[[-440,270],[0,-290]]],w:9,n:.16,c:'rose',a:.55,tall:{lines:[[[-380,270],[0,-290]]]}},{s:'poly',lines:[[[440,270],[0,-290]]],w:9,n:.16,c:'blue',a:.55,tall:{lines:[[[380,270],[0,-290]]]}},{s:'dot',r:44,n:.07,c:['gold','hot'],a:.8,at:APEX},{s:'being',h:190,n:.12,c:['bone','rose'],a:.3,at:[-560,220,0],tall:{at:[-390,370,0]}},{s:'shell',r:76,n:.1,c:['lilac','blue'],a:.4,at:[560,220,0],spin:.4,tall:{at:[390,370,0]}}],cam:{d:1160}},
   {on:'That one is durable',show:[{s:'delta',r:460,w:20,n:.5,c:['gold','hot','bone'],a:.5,at:[0,10,0]}],cam:{d:1080,yaw:.3,orbit:-.06}}],
  words:[{t:'durable',on:'durable',y:90,z:110,c:'bone'}]},
 {say:'My companion could not have known about the water. A person and their companion are one unit.',bg:'navy',hold:1.2,
  show:[{s:'shell',r:230,n:.3,c:['lilac','blue'],a:.4,spin:.3,at:[-330,0,0],tall:{at:[0,-280,0]}},{s:'dot',r:30,n:.04,c:'hot',a:.8,at:[-330,0,0],tall:{at:[0,-280,0]}},{s:'icon',draw:drop,size:360,n:.12,c:['blue','bone'],a:.2,at:[380,0,0],tall:{at:[0,270,0]}}],cam:{d:1080,yaw:.1},
  then:[{on:'A person and',show:[{s:'helix',r:300,l:1100,turns:2.5,n:.34,c:['lilac','blue'],a:.36,spin:.35,tall:{l:820}},{s:'being',h:470,n:.3,c:['bone','gold'],a:.32,at:[0,0,0]}],cam:{d:1060,pit:.08}}],
  words:[{t:'one unit',on:'one unit',x:560,y:0,z:120,c:'bone',tall:{x:0,y:520}}]},
 {say:'I call it reclaimed cognition: the attention a person gets back when a system takes cognitive labour off them.',bg:'army',hold:1,
  show:[{s:'icon',draw:head,size:680,n:.3,c:['bone','green'],a:.5,at:[0,0,0]},{s:'poly',lines:scrib,w:4,n:.3,c:['grey','ember'],a:.4,at:[0,-90,0]}],cam:{d:1080,yaw:.1},
  then:[{on:'gets back',show:[{s:'icon',draw:head,size:680,n:.28,c:['bone','green'],a:.5,at:[-300,0,0],tall:{at:[0,120,0],sc:.85}},{s:'ball',r:110,n:.12,c:['gold','hot'],a:.4,at:[-300,-90,0],tall:{at:[0,40,0]}},{s:'poly',lines:scrib,w:4,n:.16,c:['grey','blue'],a:.4,at:[440,-60,0],tall:{at:[0,-400,0],sc:.7}},{s:'box',w:360,h:330,d:300,n:.12,c:'blue',a:.45,at:[440,-60,0],spin:.2,tall:{at:[0,-400,0],sc:.7}}],cam:{d:1120,yaw:-.08}}],
  words:[{t:'reclaimed cognition',on:'reclaimed',y:-360,z:84,c:'gold',out:-4.6,tall:{y:-460,z:76}}]},
 {say:'Noticing that he has gone quiet, deciding whether to push or stop, knowing that today he needs to be left alone. No page does that. A guide does, if they have the attention left.',bg:'navy',mood:'still',hold:1.2,
  show:[{s:'poly',lines:quiet,w:6,n:.36,c:['rose','lilac','bone'],a:.55,tall:{sc:.66}}],cam:{d:1080},
  then:[{on:'knowing that today',show:[{s:'being',h:200,n:.14,c:['bone','lilac'],a:.34,at:[0,20,0]},{s:'hoop',r:200,w:5,n:0.05,c:'lilac',a:.4,at:[0,120,0]},{s:'hoop',r:380,w:5,n:0.08,c:'blue',a:.4,at:[0,120,0]},{s:'hoop',r:560,w:5,n:0.10,c:'lilac',a:.4,at:[0,120,0]}],cam:{d:1060,pit:.38,orbit:.03}},
   {on:'A guide does',show:[{s:'being',h:520,n:.34,c:['bone','gold'],a:.32,at:[-340,0,0],tall:{at:[-60,-220,0],h:440}},{s:'being',h:270,n:.18,c:['lilac','blue'],a:.34,at:[430,125,0],tall:{at:[60,300,0]}},{s:'ring',r:200,w:4,n:.08,c:'gold',a:.5,at:[430,125,0],tall:{at:[60,300,0]}}],cam:{d:1100,yaw:-.1}}],
  words:[{t:'gone quiet',on:'gone quiet',x:430,y:-90,z:80,i:1,c:'lilac',out:-8.2,tall:{x:0,y:300}}]},
 {say:'A guide whose plan arrives defaulted is not being let off. They are being handed the hardest part of the job with nothing left to hide in.',bg:'maroon',mood:'hit',hold:1.4,
  show:[{s:'icon',draw:page,size:520,n:.3,c:['bone','lilac'],a:.5,at:[290,0,0],tall:{at:[0,-230,0]}},{s:'being',h:420,n:.24,c:['bone','rose'],a:.32,at:[-330,40,0],tall:{at:[0,290,0]}}],cam:{d:1080,yaw:.1},
  then:[{on:'They are being handed',show:[{s:'being',h:330,n:.26,c:['hot','bone'],a:.34,at:[0,170,0]},{s:'cone',r:330,h:860,n:.3,c:['gold','hot'],a:.13,at:[0,-90,0]},{s:'hoop',r:330,w:5,n:.1,c:'gold',a:.5,at:[0,340,0]}],cam:{d:1100,orbit:.03,pit:.1},sw:420}],
  words:[{t:'nothing left\nto hide in',on:'nothing left',x:-540,y:-60,z:86,i:1,c:'rose',tall:{x:0,y:550}}]},
 {say:'That is true for everyone working as one unit with a companion, me included.',bg:'purple',mood:'warm',hold:1.6,
  show:[{s:'crowd',cols:9,rows:6,dx:270,dz:330,h:290,n:.62,c:['bone','lilac','blue'],a:.42,at:[0,90,-700]},{s:'being',h:230,n:.1,c:['gold','hot'],a:.45,at:[0,110,420]}],cam:{d:1240,pit:.24,orbit:.02},
  words:[{t:'me included.',on:'me included',y:-300,z:120,c:'gold',tall:{y:-430}}]},
]})}
