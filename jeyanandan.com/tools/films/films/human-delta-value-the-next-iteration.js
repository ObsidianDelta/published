// "Human Delta Value: the next iteration" (9 Nov 2026). The spoken words are Jason's own, cut from the post.
// The film is built from the piece's own marks: the delta (gold), the dot (hot), and the person (bone).
{
const Tl=TALL,line=(x,w,...P)=>{x.lineWidth=w;for(const l of P){x.beginPath();l.forEach((p,i)=>i?x.lineTo(...p):x.moveTo(...p));x.stroke()}};
const wrench=x=>{x.lineWidth=9;x.beginPath();x.arc(150,150,78,-.15,Math.PI*1.5-.15);x.stroke();line(x,9,[[227,138],[172,138],[138,104],[138,73]],[[214,194],[420,400]],[[180,222],[386,430]]);x.beginPath();x.arc(403,415,22,-.7,2.4);x.stroke()};
const flowbox=x=>{x.lineWidth=9;for(const[a,b]of[[60,70],[310,200],[60,330]])x.strokeRect(a,b,142,100);line(x,8,[[202,120],[381,120],[381,192]],[[362,172],[381,194],[400,172]],[[381,300],[381,380],[212,380]],[[232,361],[210,380],[232,399]])};
const clock=x=>{x.lineWidth=9;x.beginPath();x.arc(256,256,210,0,7);x.stroke();for(let k=0;k<12;k++){const a=k*Math.PI/6;line(x,k%3?5:9,[[256+Math.cos(a)*182,256+Math.sin(a)*182],[256+Math.cos(a)*(k%3?168:152),256+Math.sin(a)*(k%3?168:152)]])}line(x,10,[[256,256],[256,120]],[[256,256],[340,304]])};
// a lattice of small squares with a person missing from the middle of it
const missing=x=>{const inn=(a,b)=>Math.hypot(a-256,b-112)<46||(Math.abs(a-256)<66&&b>150&&b<330)||(Math.abs(Math.abs(a-256)-32)<27&&b>=320&&b<500);x.lineWidth=3;for(let a=18;a<500;a+=25)for(let b=18;b<500;b+=25)if(!inn(a,b))x.strokeRect(a-8,b-8,16,16)};
const D=(o={})=>({s:'delta',r:400,w:9,n:.3,c:['gold','hot'],a:.5,...o}),dot=(o={})=>({s:'dot',r:34,n:.05,c:['gold','hot'],a:.3,...o});
const man=(o={})=>({s:'being',pose:0,h:520,n:.36,c:['bone','lilac'],a:.32,...o});
// many small deltas at many depths; one of them is yours
const cap1=(t,x,y)=>({s:'text',t,i:true,size:84,n:.06,c:'bone',a:.42,at:[x,240,0],tall:{at:[250,y,0],size:96}});
const swarm=[];for(let k=0;k<48;k++){const X=(rnd(k,1)-.5)*2300,Y=(rnd(k,2)-.5)*1500;if(Math.hypot(X,Y)>380&&!(Math.abs(X)<700&&Y>120))swarm.push({s:'delta',r:70+60*rnd(k,4),w:4,n:.013,c:['blue','navy','lilac'][k%3],a:.4,at:[X,Y,-500*rnd(k,3)-100],rot:[0,(rnd(k,5)-.5)*1.4,0],spin:.2,tall:{at:[X*.5,Y*1.25+(Y>0?330:-60),-300*rnd(k,3)-100]}})}
FILM({slug:'human-delta-value-the-next-iteration',tag:'jt12-',key:46,major:false,title:'Human Delta Value: the next iteration',sub:'The delta, DAX, and the dot',
beats:[
 {say:'Every system that works on people eventually has to answer one question: what did the person bring?',bg:'navy',hold:1,
  show:[{s:'crowd',cols:10,rows:2,dx:266,dz:420,h:380,n:.55,c:['bone','lilac','blue'],a:.34,at:[0,90,-200],flow:[90,0,0],wrap:2660},{s:'hoop',r:290,w:7,rot:[0,0,Math.PI/2],n:.14,c:'blue',a:.5,at:[0,95,-60]}],cam:{d:1080,yaw:.3,pit:.12,orbit:-.03},
  words:[{t:'What did the person bring?',on:'what did the person',y:-300,z:112,c:'gold',tall:{t:'What did the\nperson bring?',y:-430,z:150}}]},
 {say:'Not the tool. Not the model. Not the process. The person.',bg:'navy',hold:1.4,
  show:[{s:'icon',draw:wrench,size:380,n:.2,c:'grey',a:.45,at:[-560,-60,0],tall:{at:[-170,-440,0],sc:.85}},{s:'net',r:200,c:['grey','blue'],a:.4,at:[0,-40,0],spin:.3,tall:{at:[-170,-30,0],sc:.85}},{s:'icon',draw:flowbox,size:370,n:.2,c:'grey',a:.45,at:[560,-40,0],tall:{at:[-170,390,0],sc:.85}},cap1('the tool',-560,-440),cap1('the model',0,-30),cap1('the process',560,390)],cam:{d:1080},
  then:[{on:'The person.',show:[man({h:640,n:.5}),dot({r:20,at:[0,-120,60]})],cam:{d:1040,yaw:.15}}]},
 {say:'If you cannot point at the part of the outcome that exists because that human was in the room, you have lost track of them.',bg:'maroon',hold:1,
  show:[{s:'box',w:1400,h:640,tall:{w:860,h:1080},d:800,lw:5,n:.2,c:'rose',a:.45,at:[0,0,-150]},...[-460,-230,230,460].map((x,k)=>man({h:430,n:.09,c:'grey',a:.24,at:[x*1.15,95,-200-60*(k%2)],tall:{at:[x*.72,k%3?-60:250,-200]}})),man({h:480,n:.18,c:['gold','hot'],a:.36,at:[0,75,60]})],cam:{d:1240,yaw:-.18,orbit:.04},
  words:[{t:'in the room',on:'because that human',y:-240,z:92,i:1,c:'gold',out:-3.2,tall:{y:-400,z:150}}],
  then:[{on:'you have lost',sw:380,show:[{s:'box',w:1400,h:640,tall:{w:860,h:1080},d:800,lw:5,n:.2,c:'rose',a:.4,at:[0,0,-150]},...[-460,-230,230,460].map((x,k)=>man({h:430,n:.09,c:'grey',a:.24,at:[x*1.15,95,-200-60*(k%2)],tall:{at:[x*.72,k%3?-60:250,-200]}})),{s:'field',w:1500,h:900,d:900,n:.18,c:['gold','hot'],a:.2}],cam:{d:1300,yaw:-.1}}]},
 {say:'And a system that cannot say what the human brought has stopped extending people and started replacing them.',bg:'maroon',mood:'rise',hold:1.2,
  show:[man({pose:1,h:480,n:.36}),{s:'rings',r:560,c:['gold','rose'],a:.34,at:[0,-40,-40]}],cam:{d:1120,yaw:.15},
  then:[{on:'started replacing',show:[{s:'icon',draw:missing,size:680,n:.8,c:['grey','blue'],a:.36,depth:30,at:[0,-20,0]}],cam:{d:1040,yaw:-.12},bg:'navy'}],
  words:[{t:'replacing them',on:'replacing them',x:0,y:0,z:120,i:1,c:'rose',tall:{y:460,z:130},...(Tl?{}:{x:600,y:0,t:'replacing\nthem'})}]},
 {say:'I needed a word for that part. I call it Human Delta Value.',bg:'purple',mood:'hit',hold:1.5,
  show:[{s:'field',w:2200,h:1300,d:1400,n:.7,c:['gold','lilac','bone'],a:.24}],cam:{d:1100},
  then:[{on:'I call it',sw:420,show:[D({r:470,n:.5,a:.55,at:[0,-20,0]}),{s:'delta',r:470,w:60,n:.2,c:'gold',a:.09,at:[0,-20,0]}],cam:{d:1100,yaw:.2,orbit:-.05}}],
  words:[{t:'Human\nDelta\nValue',on:'Human Delta',y:80,z:92,c:'bone'}]},
 {say:'The delta is the oldest symbol for change there is. Mathematicians have used it for centuries to mean exactly one thing: the difference between before and after.',bg:'army',hold:1,
  show:[D({r:440,c:['green','gold']}),{s:'rays',r:1000,r0:430,c:'green',a:.16}],cam:{d:1040,yaw:-.25,orbit:.05},
  then:[{on:'the difference between',show:[D({r:200,n:.24,at:[0,0,0],c:'gold'}),{s:'shell',r:85,n:.14,c:'green',a:.35,at:[-560,0,0],tall:{at:[0,-420,0]}},{s:'shell',r:220,n:.3,c:['green','bone'],a:.4,at:[560,0,0],spin:.3,tall:{at:[0,440,0]}}],cam:{d:1150}}],
  words:[{t:'before',on:'before',x:-560,y:170,z:78,i:1,c:'green',tall:{x:330,y:-420,z:130}},{t:'after',on:'after',x:560,y:300,z:78,i:1,c:'bone',tall:{x:400,y:440,z:130}}],
  links:Tl?[{a:[0,-330,0],b:[0,-150,0],c:'gold',on:'between'},{a:[0,140,0],b:[0,215,0],c:'gold',on:'after'}]:[{a:[-470,0,0],b:[-130,0,0],c:'gold',on:'between'},{a:[130,0,0],b:[340,0,0],c:'gold',on:'after'}]},
 {say:'It is the change that happens because you were involved, the piece no one else could have made, because no one else is you.',bg:'purple',mood:'warm',hold:1.2,
  show:[D({r:500,n:.36,at:[0,20,-40]}),man({h:400,n:.34,at:[0,70,20]})],cam:{d:1080,yaw:.22,orbit:-.05},
  then:[{on:'the piece no one',sw:260,show:[D({r:290,n:.2}),...swarm],cam:{d:1080,orbit:.03,yaw:-.1}}],
  words:[{t:'no one else is you',on:'no one else is you',y:300,z:100,i:1,c:'gold',tall:{y:290,z:130}}]},
 {say:'DAX is how you say the delta out loud. The name is the symbol, and the symbol is the change a person brings.',bg:'maroon',mood:'hit',hold:1.1,
  show:[{s:'text',t:'DAX',size:400,n:.5,c:['bone','gold'],a:.42},...[1,2,3].flatMap(k=>[0,1].map(s=>({s:'arc',r:430+k*105,w:7,a0:s*Math.PI-.5,a1:s*Math.PI+.5,n:.05,c:'rose',a:.5,tall:{r:330+k*85,a0:s*Math.PI+Math.PI/2-.6,a1:s*Math.PI+Math.PI/2+.6}})))],cam:{d:1120},
  then:[{on:'The name is',show:[D({r:480,n:.55})],cam:{d:1060,yaw:-.25,orbit:.06}}],
  pulse:[{on:'the change a',c:'gold',r:230,p:[0,30,0]}],
  words:[{t:'the change\na person brings',on:'the change a',y:110,z:66,i:1,c:'bone',tall:{y:120,z:84}}]},
 {say:'Then there is the dot.',bg:'navy',mood:'still',lead:.9,hold:1.8,
  show:[dot({r:60,n:.2,a:.14}),{s:'field',w:3000,h:1700,d:2000,n:.12,c:['blue','bone'],a:.2}],cam:{d:1000,push:.25},pulse:[{on:'dot',c:'gold',r:80}]},
 {say:'A capable enough intelligence takes the waiting out of things. That moment is coming whether we are ready or not.',bg:'navy',mood:'rise',hold:1,
  show:[{s:'icon',draw:clock,size:600,n:.5,c:['bone','blue'],a:.45,depth:30}],cam:{d:1060,yaw:.25,orbit:-.05},
  then:[{on:'That moment',sw:480,bg:'purple',show:[{s:'tunnel',r:360,l:4400,n:.66,c:['lilac','blue','bone'],a:.42,flow:[0,0,520],wrap:4400},dot({r:90,n:.08,a:.3,at:[0,0,-1500]})],cam:{d:900,push:.03}}],
  words:[{t:'ready or not',on:'ready or not',y:290,z:120,i:1,c:'bone',tall:{y:380,z:150}}]},
 {say:'The dot is the point. It marks the instant when it matters most that humanity was not caught unprepared, and it is the commitment that we won’t be.',bg:'purple',hold:1.3,
  show:[{s:'galaxy',r:680,arms:4,n:.7,c:['lilac','gold','bone'],a:.36,spin:.16,rot:[.5,0,0]},dot({r:48,n:.08})],cam:{d:1080,pit:.18},
  then:[{on:'that humanity',bg:'navy',show:[{s:'globe',r:290,at:[-360,0,0],tall:{at:[0,0,0]},n:.5,c:['blue','green','bone'],a:.4,spin:.25},{s:'ring',r:380,at:[-360,0,0],tall:{at:[0,0,0]},w:7,n:.14,c:'gold',a:.5},dot({r:30,n:.05,at:[-360,-380,0],tall:{at:[0,-380,0]}})],cam:{d:1080,yaw:.12}}],
  words:[{t:'the commitment\nthat we won’t be',on:'the commitment',x:440,y:0,z:104,i:1,c:'bone',tall:{x:0,y:530,z:120}}]},
 {say:'The delta is you. The dot is the moment. The Foundation exists in the space between them: to make sure that when the moment arrives, every human being arrives at it larger than they were, and able to say what they brought.',bg:'army',mood:'hit',hold:1.4,
  show:[D({r:400,n:.3,at:[-440,0,0],tall:{at:[0,-280,0]}}),dot({r:56,n:.1,at:[560,100,0],tall:{at:[0,330,0]}}),{s:'text',t:'you',i:true,size:130,n:.06,c:'bone',a:.45,at:[-440,90,0],tall:{at:[0,-190,0]}},{s:'text',t:'the moment',i:true,size:90,n:.07,c:'bone',a:.45,at:[560,240,0],tall:{at:[0,470,0],size:110}}],cam:{d:1080,yaw:.1},
  then:[{on:'The Foundation',show:[D({r:400,n:.3,at:[-440,0,0],tall:{at:[0,-280,0]}}),dot({r:56,n:.1,at:[560,100,0],tall:{at:[0,330,0]}}),{s:'text',t:'you',i:true,size:130,n:.06,c:'bone',a:.45,at:[-440,90,0],tall:{at:[0,-190,0]}},{s:'text',t:'the moment',i:true,size:90,n:.07,c:'bone',a:.45,at:[560,240,0],tall:{at:[0,470,0],size:110}},{s:'cone',r:120,h:800,rot:[0,0,Math.PI/2],at:[90,60,0],n:.3,c:['lilac','gold','bone'],a:.3,spin:0,tall:{rot:[Math.PI,0,0],h:340,at:[0,110,0]}}],cam:{d:1080,yaw:-.12}},{on:'to make sure',bg:'purple',show:[...[0,1,2,3,4].map(k=>man({h:150+k*90,n:.06+.035*k,c:k==4?['gold','bone']:['bone','lilac'],at:[-720+k*k*38+k*150,230-(150+k*90)/2,-160+k*40],tall:{at:[-430+k*150+k*k*8,330-(150+k*90)/2,-160+k*40]}})),dot({r:50,n:.08,at:[720,-60,0],tall:{at:[250,-460,0]}}),{s:'poly',lines:[[[-900,236],[900,236]]],w:5,n:.06,c:'lilac',a:.4,tall:{at:[0,100,0]}}],cam:{d:1120,push:.09}}]},
 {say:'Human first. The rest follows from that.',bg:'maroon',mood:'warm',hold:1.8,
  show:[man({h:430,n:.42,at:[0,50,20]}),D({r:510,n:.3,at:[0,0,-60]}),dot({r:30,n:.05,at:[500,295,0],tall:{at:[490,295,0]}})],cam:{d:1120,yaw:-.15,orbit:.04},
  words:[{t:'Human first.',on:'Human first',x:-590,y:-215,z:116,c:'bone',tall:{x:0,y:-480,z:170}}]},
]})}
