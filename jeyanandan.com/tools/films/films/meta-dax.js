// "Meta DAX: An Introduction" (28 Sep 2026). The spoken words are Jason's own, cut from the post.
{
const L=(x,...p)=>{x.beginPath();p.forEach(([a,b],i)=>i?x.lineTo(a,b):x.moveTo(a,b));x.stroke()},O=(x,a,b,r,f)=>{x.beginPath();x.arc(a,b,r,0,7);f?x.fill():x.stroke()};
// a billboard that has come down: its panel tipped over, its legs broken
const billboard=x=>{x.lineWidth=8;x.save();x.translate(256,270);x.rotate(-.24);x.strokeRect(-200,-105,400,190);x.lineWidth=5;x.strokeRect(-184,-89,368,158);L(x,[-110,85],[-130,175]);L(x,[110,85],[118,215]);L(x,[-130,175],[-95,190]);for(const k of[-120,0,120]){L(x,[k,-105],[k,-135]);L(x,[k-20,-135],[k+20,-135])}x.restore()};
const pome=x=>{x.lineWidth=16;O(x,256,300,150);L(x,[215,155],[185,75],[232,110],[256,60],[280,110],[327,75],[297,155]);for(const[a,b]of[[215,270],[262,250],[305,285],[235,325],[285,340]])O(x,a,b,17,1)};
// the circuit board: chips, traces and pads
const board=x=>{x.lineWidth=5;x.strokeRect(16,16,480,480);x.lineWidth=6;x.strokeRect(190,190,132,132);x.strokeRect(62,70,80,52);x.strokeRect(372,384,84,56);x.lineWidth=4;
 for(let k=0;k<6;k++){const p=202+k*22;L(x,[p,190],[p,168-k*12],[p+(k-2.5)*34,140-k*12],[p+(k-2.5)*34,44]);L(x,[p,322],[p,344+k*10],[p+(k-2.5)*34,372+k*10],[p+(k-2.5)*34,468]);L(x,[190,p],[164,p],[136,p+(k-2.5)*22],[44,p+(k-2.5)*22]);L(x,[322,p],[348,p],[376,p+(k-2.5)*20],[468,p+(k-2.5)*20]);
  for(const[a,b]of[[p+(k-2.5)*34,44],[p+(k-2.5)*34,468],[44,p+(k-2.5)*22],[468,p+(k-2.5)*20]])O(x,a,b,8,1)}};
// a boy on his knees at the side of a bed, under a window
const praying=x=>{x.lineWidth=8;O(x,176,232,34);x.beginPath();x.moveTo(166,268);x.quadraticCurveTo(120,330,140,404);x.lineTo(60,430);x.stroke();L(x,[140,404],[218,412],[212,440],[60,440]);L(x,[172,290],[226,330],[262,262]);L(x,[236,318],[272,264]);
 L(x,[284,460],[284,330],[496,330],[496,460]);L(x,[284,372],[496,372]);x.beginPath();x.roundRect(404,296,84,34,14);x.stroke();
 x.lineWidth=6;L(x,[330,210],[330,92]);x.beginPath();x.arc(385,92,55,Math.PI,0);x.stroke();L(x,[440,92],[440,210],[330,210]);L(x,[385,37],[385,210]);L(x,[330,130],[440,130])};
// the van, braking, back open, and the loaf
const loaf=x=>{x.lineWidth=16;x.beginPath();x.moveTo(60,380);x.lineTo(60,270);x.bezierCurveTo(60,120,452,120,452,270);x.lineTo(452,380);x.closePath();x.stroke();for(const k of[160,250,340])L(x,[k,190],[k+36,262])};
const van=x=>{x.lineWidth=7;x.beginPath();x.moveTo(40,350);x.lineTo(40,150);x.lineTo(330,150);x.quadraticCurveTo(400,160,430,240);x.lineTo(482,262);x.lineTo(482,350);x.lineTo(436,350);x.moveTo(334,350);x.lineTo(176,350);x.moveTo(74,350);x.lineTo(40,350);x.stroke();for(const c of[125,385]){O(x,c,354,40);O(x,c,354,12,1)}L(x,[340,180],[340,240],[404,240]);L(x,[56,282],[306,282])};
const gear=x=>{x.lineWidth=9;x.beginPath();const n=12;for(let k=0;k<=n*4;k++){const a=(k+.5)/(n*4)*Math.PI*2,r=(k%4)<2?226:180;x[k?'lineTo':'moveTo'](256+Math.cos(a)*r,256+Math.sin(a)*r)}x.closePath();x.stroke();O(x,256,256,80)};
const flask=x=>{x.lineWidth=8;L(x,[206,50],[306,50]);x.beginPath();x.moveTo(222,50);x.lineTo(222,190);x.lineTo(96,420);x.quadraticCurveTo(84,462,130,462);x.lineTo(382,462);x.quadraticCurveTo(428,462,416,420);x.lineTo(290,190);x.lineTo(290,50);x.stroke();x.lineWidth=6;x.beginPath();x.moveTo(140,344);x.quadraticCurveTo(200,320,256,344);x.quadraticCurveTo(312,368,372,344);x.stroke();for(const[a,b,r]of[[210,400,14],[280,410,20],[320,385,10],[256,290,11],[262,240,8]])O(x,a,b,r)};
const page=x=>{x.lineWidth=14;L(x,[90,40],[340,40],[422,122],[422,472],[90,472],[90,40]);L(x,[340,40],[340,122],[422,122]);x.lineWidth=11;for(const[y,w]of[[190,230],[250,190],[310,230],[370,140]])L(x,[142,y],[142+w,y])};
const clock=x=>{x.lineWidth=7;O(x,256,256,220);for(let k=0;k<12;k++){const a=k*Math.PI/6;x.lineWidth=k%3?5:10;L(x,[256+Math.sin(a)*188,256-Math.cos(a)*188],[256+Math.sin(a)*208,256-Math.cos(a)*208])}};
const slice=x=>{x.beginPath();x.moveTo(256,256);x.arc(256,256,172,-Math.PI/2,-Math.PI/3);x.closePath();x.fill()};
// the physics room: four tables turned to face each other, people round them
const tables=[];for(const[a,b]of[[-260,-150],[260,-150],[-260,190],[260,190]])tables.push([[a-150,150,b-80],[a+150,150,b-80],[a+150,150,b+80],[a-150,150,b+80],[a-150,150,b-80]]);
const seats=[];for(const[a,b]of[[-260,-150],[260,-150],[-260,190],[260,190]])for(const s of[-1,1])for(const q of[-75,75])seats.push([a+q,112,b+s*120]);
// thirty round one
const thirty=[];for(let k=0;k<30;k++){const a=k/30*Math.PI*2,r=k%2?400:318;thirty.push([Math.cos(a)*r*1.18,Math.sin(a)*r*.86,Math.sin(k*2.4)*150])}
const wideOf=(p,s)=>p.map(([x,y,z])=>[x*s,y,z]);
// one page, and what grows out of it
const kids=[];for(let k=0;k<22;k++){const a=k/22*Math.PI*2+.2,r=k%2?1:.62;kids.push([Math.cos(a)*740*r,Math.sin(a)*340*r,(rnd(k,3)-.5)*500-60])}
// a path across open ground, seen from above; and the many ways
const path=[];for(let k=0;k<=80;k++){const u=k/80;path.push([Math.sin(u*7)*420*(1-u*.35),170,500-u*2300])}
const stones=path.filter((_,k)=>k%4==0).map(p=>[p[0],p[1],p[2],24]);
const ways=Array.from({length:17},(_,j)=>Array.from({length:50},(_,k)=>{const u=k/49,s=(j-8)/8;return[s*980*Math.pow(u,1.25)+Math.sin(u*6+j*1.7)*62*u,230-u*(520+90*Math.cos(j*2.1))+Math.abs(s)*230*u,Math.sin(j*1.3)*260*u]}));
const waysT=ways.map(l=>l.map(([x,y,z])=>[x*.62,y*1.2,z]));
// (dots parts stay under n:.138: past 9,999 points the engine's dots come out as not-a-number)
// rays and a staircase as plain lines (the engine's own ones read n, the share of points, as their count)
const sun=(m,r0,r)=>Array.from({length:m},(_,k)=>{const a=(k+.5)/m*Math.PI*2,q=k%2?r:r*.72;return[[Math.cos(a)*r0,Math.sin(a)*r0],[Math.cos(a)*q,Math.sin(a)*q]]});
const steps=(m,w,h)=>{const P=[];for(let k=0;k<m;k++)for(const z of[-90,90])P.push([[k*w,-k*h,z],[k*w,-(k+1)*h,z],[(k+1)*w,-(k+1)*h,z]]);for(let k=0;k<=m;k++)P.push([[k*w,-k*h,-90],[k*w,-k*h,90]]);return P};
const word=(t,on,x,y,z,c,tall,o={})=>({t,on,x,y,z,c,tall,...o});
FILM({slug:'meta-dax',tag:'jt04-',key:52,major:true,title:'Meta DAX',sub:'An Introduction',
beats:[
 {say:'He is standing in a pomegranate field holding the broken control panel of a fallen billboard, realising there is a hidden world under the visible one.',bg:'maroon',hold:1,
  show:[{s:'icon',draw:billboard,size:640,n:.26,c:['bone','gold'],a:.5,at:[330,-10,0],tall:{at:[60,-150,0],size:620}},{s:'being',pose:0,h:330,n:.13,c:['bone','rose'],a:.32,at:[-250,125,120],tall:{at:[-220,230,120]}},
   ...[[-640,-190,-60],[-480,-300,-240],[-760,60,120],[-90,-290,-300],[700,-310,-200],[820,220,60]].map((p,k)=>({s:'icon',draw:pome,size:k%2?120:160,n:.035,c:['rose','ember'],a:.45,at:p,tall:{at:[p[0]*.62,p[1]*1.5-60,p[2]]}})),
   {s:'wave',w:2600,d:1500,amp:14,at:[0,330,-200],n:.16,c:['maroon','green'],a:.3}],cam:{d:1150,yaw:-.1,orbit:.02},
  then:[{on:'realising',show:[{s:'icon',draw:board,size:1500,n:.7,c:['green','gold','bone'],a:.42,rot:[1.02,0,.3],at:[0,195,-100],tall:{size:1350,at:[0,60,-100]}}],cam:{d:900,orbit:.05,push:.14},bg:'army',sw:380}],
  words:[word('a hidden world','hidden world',0,-262,120,'bone',{y:-440,z:115})]},
 {say:'A few years later he is at school in England, praying every night to be made smarter. He did not need to be smarter.',bg:'navy',hold:1.1,
  show:[{s:'icon',draw:praying,size:900,n:.5,tall:{size:1080},c:['bone','blue'],a:.45,at:[0,-10,0]},{s:'field',w:2400,h:900,d:1400,at:[0,-300,-700],n:.12,c:'bone',a:.3}],cam:{d:1080,yaw:.14,orbit:-.015},
  then:[{on:'He did not need',show:[{s:'being',pose:0,h:480,n:.42,c:['bone','lilac'],a:.32,at:[0,60,0]},{s:'poly',lines:sun(36,330,900),w:3,n:.3,c:['gold','blue'],a:.3,at:[0,40,-60]}],cam:{d:1080}}],
  words:[word('He did not need to be smarter.','He did not need',0,-318,82,'bone',{t:'He did not need\nto be smarter.',y:-420,z:115})]},
 {say:'What was sent did not land in him, and what he had did not come out.',bg:'purple',
  show:[{s:'being',pose:0,h:380,n:.24,c:['bone','lilac'],a:.32},{s:'shell',r:285,n:.24,c:['lilac','purple'],a:.3,spin:.1},
   {s:'field',w:2100,h:520,d:500,n:.2,c:['gold','hot'],a:.4,at:[-1330,0,0],tall:{w:1200,h:620,at:[0,-900,0]}}],cam:{d:1150,orbit:.02},
  links:TALL?[{a:[-330,-680,0],b:[-120,-262,0],c:'gold',on:'sent',bend:30},{a:[60,-680,0],b:[20,-285,0],c:'gold',on:'did not land',bend:30},{a:[-40,-40,0],b:[-90,268,0],c:'rose',on:'what he had',bend:30},{a:[40,-40,0],b:[110,262,0],c:'rose',on:'did not come out',bend:30}]:[{a:[-900,-160,0],b:[-275,-70,0],c:'gold',on:'sent',bend:-50},{a:[-900,60,0],b:[-285,30,0],c:'gold',on:'did not land',bend:30},{a:[40,-60,0],b:[275,-60,0],c:'rose',on:'what he had',bend:-40},{a:[40,0,0],b:[270,70,0],c:'rose',on:'did not come out',bend:30}],
  pulse:[{on:'land in',c:'gold',r:60,p:TALL?[-40,-280,0]:[-280,-20,0]},{on:'come out',c:'rose',r:60,p:TALL?[0,280,0]:[280,0,0]}],
  words:[word('it did not land','did not land',-590,-260,72,'gold',{x:330,y:-430,z:90},{i:1,t:'did not land'}),word('did not come out','did not come out',600,-260,72,'rose',{x:0,y:420,z:90},{i:1})]},
 {say:'Grade twelve physics: tables turned to face each other, and the whole room deriving E equals M C squared. Curiosity instead of compliance.',cap:'Grade 12 physics: tables turned to face each other, and the whole room deriving E = mc². Curiosity instead of compliance.',bg:'army',hold:1,
  show:[{s:'poly',lines:tables,w:7,n:.2,c:['gold','bone'],a:.5,tall:{sc:1.05}},...seats.map((p,k)=>({s:'being',h:170,n:.026,c:k%2?['bone','green']:['bone','gold'],a:.3,at:p,tall:{at:[p[0]*1.05,p[1]*1.05,p[2]*1.05]}})),{s:'being',pose:1,h:220,n:.05,c:['hot','gold'],a:.4,at:[0,60,-420]}],cam:{d:990,pit:-.42,orbit:.045,y:70},
  then:[{on:'the whole room',show:[{s:'text',t:'E = mc²',size:330,n:.6,c:['bone','gold'],a:.42,depth:40,at:[0,-20,0],tall:{size:290}},{s:'field',w:2200,h:1100,d:1000,n:.12,c:'green',a:.3}],cam:{d:1050,orbit:.03,yaw:-.12},sw:300}],
  words:[word('Curiosity instead of compliance.','Curiosity',0,270,84,'gold',{t:'Curiosity instead\nof compliance.',y:330,z:110},{i:1})]},
 {say:'The thing I want most is to invert the ratio. Not thirty students to one teacher. Thirty teachers, coaches and mentors to every one learner.',bg:'navy',hold:1.2,mood:'hit',
  show:[{s:'crowd',cols:10,rows:3,dx:118,dz:190,h:190,n:.5,c:['blue','grey'],a:.26,at:[0,170,-60],tall:{cols:6,rows:5,dx:120,h:170}},{s:'being',pose:0,h:260,n:.09,c:['gold','bone'],a:.4,at:[0,-60,-560]}],cam:{d:1120,pit:-.26},
  then:[{on:'Thirty teachers',show:[{s:'being',pose:1,h:330,n:.22,c:['bone','rose'],a:.32},{s:'dots',pts:thirty.map(p=>[...p,17]),n:.135,c:['gold','hot'],a:.55,big:1.2,tall:{pts:thirty.map(p=>[p[0]*.98,p[1]*1.15,p[2],17])}},{s:'poly',lines:thirty.map(p=>[p,[p[0]*.42,p[1]*.42,p[2]*.4]]),w:2,n:.26,c:['gold','lilac'],a:.3,tall:{lines:thirty.map(p=>[[p[0]*.98,p[1]*1.15,p[2]],[p[0]*.42,p[1]*.46,p[2]*.4]])}}],cam:{d:1120,orbit:.05},bg:'purple',sw:420}],
  words:[word('invert the ratio','invert the ratio',0,-320,110,'bone',{y:-420,z:120},{out:-6.5}),word('30','Thirty teachers',-660,0,230,'gold',{x:-150,y:-500,z:210}),word(': 1','every one learner',660,0,230,'bone',{x:150,y:-500,z:210})]},
 {say:'That is what Meta DAX means to me. Universal learning. Every human being. Any subject. Free, forever.',bg:'purple',hold:1.4,mood:'warm',
  show:[{s:'globe',r:280,at:[0,-60,0],n:.5,c:['blue','lilac','green'],a:.3,spin:.22,tall:{r:330}},{s:'shell',r:287,at:[0,-60,0],w:.02,n:.12,c:['hot','gold'],a:.5,spin:.22,big:1.4,tall:{r:338}},{s:'hoop',r:400,at:[0,-60,0],w:5,n:.1,c:'gold',a:.4,rot:[.3,0,.25],tall:{r:500}}],cam:{d:1160,push:.1},
  words:[word('Every\nhuman being.','Every human being',-690,-60,84,'bone',{t:'Every human being.',x:0,y:-500,z:100}),word('Any\nsubject.','Any subject',690,-60,84,'lilac',{t:'Any subject.',x:0,y:380,z:100}),word('Free, forever.','Free, forever',0,318,120,'hot',{y:490,z:120})]},
 {say:'The same first law of motion, and for a learner who bakes it arrives as a tray of loaves sliding off the back seat of a braking van. The physics is the same. The loaves are not.',bg:'navy',
  show:[{s:'dot',r:60,n:.1,c:['hot','gold'],a:.4,at:[330,0,0],tall:{at:[200,0,0]}},{s:'poly',lines:[-34,-12,12,34].map((y,k)=>[[-900+k*70,y],[230,y]]),w:3,n:.18,c:['blue','lilac'],a:.4},{s:'poly',lines:[[[-1200,72],[1200,72]]],w:3,n:.1,c:'bone',a:.4},{s:'field',w:2400,h:1100,d:1400,n:.2,c:'bone',a:.3,flow:[-160,0,0],wrap:2400}],cam:{d:1080},
  then:[{on:'it arrives',show:[{s:'icon',draw:van,size:900,n:.42,c:['bone','blue'],a:.42,at:[-60,0,0],tall:{size:1100,at:[0,0,0]}},...[[-335,3],[-205,3],[-75,3],[72,92]].map((p,k)=>({s:'icon',draw:loaf,size:122,n:.045,c:['gold','ember'],a:.42,at:[p[0],p[1],40],rot:[0,0,k==3?.75:0],tall:{size:149,at:[(p[0]+60)*1.22,p[1]*1.22,40]}})),{s:'poly',lines:[[[-1400,255],[1400,255]]],w:3,n:.08,c:'grey',a:.4}],cam:{d:1050,rol:.05,yaw:.1},bg:'maroon'},
   {on:'The physics',show:[{s:'icon',draw:loaf,size:620,n:.5,c:['gold','ember'],a:.45,depth:70,at:[0,20,0],tall:{size:800}}],cam:{d:1080,orbit:.05,yaw:-.15},bg:'maroon'}],
  words:[word('The physics is the same.','The physics',0,-300,86,'bone',{t:'The physics\nis the same.',y:-430,z:115}),word('The loaves are not.','The loaves are not',0,300,86,'gold',{y:420,z:100},{i:1})]},
 {say:'What is proven is that the machine works, end to end. Whether people learn from it is the next experiment.',bg:'army',
  show:[[-370,60,400,'green'],[-20,-50,360,'bone'],[320,70,400,'gold']].map(([x,y,z,c],k)=>({s:'icon',draw:gear,size:z,n:.2,c:[c,'bone'],a:.42,at:[x,y,k*30],rot:[0,0,k*.26],depth:46,tall:{size:500,at:[[-190,200,-150][k],[-400,-60,310][k],0]}})),cam:{d:1080,yaw:-.22,orbit:.04},
  then:[{on:'Whether people',show:[{s:'icon',draw:flask,size:600,n:.5,c:['lilac','bone'],a:.45,depth:50,at:[0,-30,0],tall:{size:800}}],cam:{d:1080,orbit:.04,yaw:.12},bg:'purple'}],
  words:[word('the next experiment','the next experiment',0,318,84,'lilac',{y:460,z:110},{i:1})]},
 {say:'One teacher’s afternoon becomes every teacher’s starting point.',bg:'maroon',hold:1.4,
  show:[{s:'icon',draw:page,size:420,n:.4,c:['bone','gold'],a:.45,tall:{size:560}},{s:'ring',r:330,w:3,n:.06,c:'gold',a:.3,tall:{r:470}}],cam:{d:1000},
  then:[{on:'becomes every',show:[{s:'icon',draw:page,size:200,n:.1,c:['hot','gold'],a:.42},...kids.map(p=>({s:'icon',draw:page,size:125,n:.022,c:['bone','rose'],a:.42,at:p,tall:{at:[p[0]*.64,p[1]*1.4,p[2]]}})),{s:'poly',lines:kids.map(p=>[[p[0]*.17,p[1]*.3,0],[p[0]*.86,p[1]*.8,p[2]*.9]]),w:2,n:.2,c:'gold',a:.32,tall:{lines:kids.map(p=>[[p[0]*.1,p[1]*.4,0],[p[0]*.55,p[1]*1.14,p[2]*.9]])}}],cam:{d:1180,orbit:.05},sw:420}]},
 {say:'Every course published, every question shared, makes the next person’s path shorter. For free. For good. For everyone.',bg:'army',hold:1.1,
  show:[{s:'dots',pts:stones,n:.135,c:['gold','hot'],a:.6,big:1.3},{s:'poly',lines:[path],w:14,n:.16,c:['green','gold'],a:.3},{s:'wave',w:3400,d:2600,amp:16,rows:40,at:[0,220,-700],n:.24,c:['army','green'],a:.26}],cam:{d:950,pit:-.2,push:.22,y:-40},
  then:[{on:'makes the next',show:[{s:'dots',pts:Array.from({length:15},(_,k)=>[0,170,420-k*150,26]),n:.135,c:['gold','hot'],a:.6,big:1.3},{s:'being',pose:0,h:270,n:.14,c:['bone','rose'],a:.42,at:[-265,45,120]},{s:'poly',lines:sun(28,60,700),w:4,n:.14,c:['hot','gold'],a:.35,at:[0,60,-1700]},{s:'wave',w:3400,d:2600,amp:16,rows:40,at:[0,220,-700],n:.22,c:['army','green'],a:.26}],cam:{d:1000,pit:-.2,push:.16,y:-40}}],
  words:[word('For free.','For free',-540,-270,88,'bone',{x:0,y:-520,z:100}),word('For good.','For good',-60,-270,88,'gold',{x:0,y:-400,z:100}),word('For everyone.','For everyone',480,-270,88,'hot',{x:0,y:-280,z:100})]},
 {say:'There is never the way. There is always a way.',bg:'navy',hold:1.4,mood:'still',
  show:[{s:'poly',lines:[[[0,330],[0,-330]]],w:7,n:.2,c:['bone','blue'],a:.4}],cam:{d:1080},
  then:[{on:'There is always',show:[{s:'poly',lines:ways,w:5,n:.8,c:['gold','lilac','green','rose','blue'],a:.2,tall:{lines:waysT}}],cam:{d:1120,orbit:.05},bg:'purple',sw:350}],
  words:[word('never the way','never the way',-420,0,100,'lilac',{x:0,y:-440,z:110},{out:-2.75,i:1}),word('always a way','always a way',0,318,120,'bone',{y:500,z:130})]},
 {say:'Take a person who can communicate, and get them to the equivalent of a master’s degree, on five minutes of connectivity a day.',bg:'navy',mood:'rise',
  show:[{s:'being',pose:0,h:230,n:.14,c:['bone','gold'],a:.36,at:[-560,215,0],tall:{at:[-420,330,0]}},{s:'poly',lines:steps(11,96,56),w:5,n:.5,c:['blue','lilac'],a:.42,at:[-430,325,0],tall:{lines:steps(9,88,72),at:[-230,440,0]}},{s:'poly',lines:sun(18,40,130),w:4,n:.08,c:['hot','gold'],a:.45,at:[720,-300,0],tall:{at:[520,-330,0]}},{s:'dot',r:26,n:.02,c:'hot',a:.7,at:[720,-300,0],tall:{at:[520,-330,0]}}],cam:{d:1200,yaw:-.1,orbit:.02},
  then:[{on:'on five minutes',show:[{s:'icon',draw:clock,size:560,n:.36,c:['bone','blue'],a:.4,at:[0,-10,0],tall:{size:760}},{s:'icon',draw:slice,size:560,n:.2,c:['gold','hot'],a:.42,at:[0,-10,10],depth:30,tall:{size:760}}],cam:{d:1050,orbit:.03}}],
  words:[word('five minutes','five minutes',-570,-20,100,'gold',{x:0,y:-490,z:125}),word('a day','a day',560,-20,100,'bone',{x:0,y:470,z:125},{i:1})]},
 {say:'I am not claiming it is achievable. If it works at the edge, it works everywhere.',bg:'army',hold:1.2,
  show:[{s:'galaxy',r:620,arms:4,n:.55,c:['navy','purple','grey'],a:.13,spin:.04,tall:{r:500}},{s:'dot',r:20,n:.03,c:['hot','gold'],a:.9,at:[560,0,250],tall:{at:[400,0,250]}}],cam:{d:1120,pit:-.4},
  then:[{on:'it works everywhere',show:[{s:'galaxy',r:900,arms:4,n:.85,c:['gold','hot','green','lilac'],a:.42,spin:.12,tall:{r:680}}],cam:{d:1080,pit:-.4,orbit:.04},sw:300}],
  pulse:[{on:'the edge',c:'gold',r:60,p:[560,0,250]}].filter(()=>!TALL).concat(TALL?[{on:'the edge',c:'gold',r:60,p:[400,0,250]}]:[]),
  words:[word('everywhere','it works everywhere',0,-318,130,'bone',{y:-430,z:140})]},
 {say:'I was the kid it did not exist for. I would like to be the last one.',bg:'maroon',hold:1.8,lead:1,mood:'warm',
  show:[{s:'being',pose:0,h:300,n:.26,c:['bone','rose'],a:.36,at:[0,60,0]},{s:'wave',w:2800,d:1700,amp:12,at:[0,225,-200],n:.2,c:['maroon','green'],a:.28},...[[-430,-140,-200],[420,-200,-260],[-640,60,60],[660,40,20]].map((p,k)=>({s:'icon',draw:pome,size:120,n:.03,c:['rose','ember'],a:.4,at:p,tall:{at:[p[0]*.66,p[1]*1.5,p[2]]}}))],cam:{d:1000},
  then:[{on:'I would like',show:[{s:'being',pose:1,h:300,n:.2,c:['hot','gold'],a:.4,at:[0,60,120]},{s:'crowd',cols:12,rows:5,dx:210,dz:240,h:270,n:.7,c:['bone','rose','gold','lilac'],a:.42,at:[-50,75,-560]}],cam:{d:1000,pit:-.22,orbit:.02},bg:'purple',sw:300}],
  words:[word('the last one','the last one',0,-310,130,'bone',{y:-430,z:140})]},
]})}
