// "The Constraint" (21 Sep 2026). The spoken words are Jason's own, cut from the post.
{
const P=(x,...l)=>{for(const q of l){x.beginPath();q.forEach((p,i)=>i?x.lineTo(p[0],p[1]):x.moveTo(p[0],p[1]));x.stroke()}};
const temple=x=>{x.lineWidth=11;P(x,[[60,190],[256,70],[452,190],[60,190]],[[70,420],[442,420]],[[40,455],[472,455]]);for(const X of[110,207,305,402])P(x,[[X,205],[X,405]])};
const press=x=>{x.lineWidth=11;P(x,[[110,450],[110,70],[402,70],[402,450]],[[70,450],[442,450]],[[256,70],[256,230]],[[170,140],[342,140]]);x.strokeRect(160,230,192,46);x.strokeRect(130,340,252,40)};
const clock=x=>{x.lineWidth=11;x.beginPath();x.arc(256,256,190,0,7);x.stroke();P(x,[[256,256],[256,120]],[[256,256],[345,300]]);for(let k=0;k<12;k++){const a=k*Math.PI/6;P(x,[[256+165*Math.cos(a),256+165*Math.sin(a)],[256+182*Math.cos(a),256+182*Math.sin(a)]])}};
const tv=x=>{x.lineWidth=11;x.beginPath();x.roundRect(60,160,392,270,34);x.stroke();x.beginPath();x.roundRect(95,192,250,206,28);x.stroke();P(x,[[256,160],[170,60]],[[256,160],[342,60]],[[130,430],[110,470]],[[382,430],[402,470]]);for(const y of[240,310]){x.beginPath();x.arc(398,y,18,0,7);x.stroke()}};
const feed=x=>{x.lineWidth=11;x.beginPath();x.roundRect(146,36,220,440,36);x.stroke();for(const y of[90,215,340]){x.strokeRect(180,y,152,70);P(x,[[180,y+94],[290,y+94]])}};
const glass=x=>{x.lineWidth=9;P(x,[[120,50],[392,50]],[[120,462],[392,462]]);for(const s of[-1,1]){x.beginPath();x.moveTo(256+s*110,54);x.bezierCurveTo(256+s*110,190,256+s*12,220,256+s*12,256);x.bezierCurveTo(256+s*12,292,256+s*110,322,256+s*110,458);x.stroke()}x.beginPath();x.moveTo(180,165);x.lineTo(332,165);x.lineTo(258,240);x.closePath();x.fill();x.beginPath();x.moveTo(160,450);x.quadraticCurveTo(256,330,352,450);x.fill();x.lineWidth=5;P(x,[[256,240],[256,400]])};
const bolt=x=>{x.lineWidth=11;P(x,[[300,30],[130,290],[245,290],[200,482],[390,205],[270,205],[300,30]])};
const tag=x=>{x.lineWidth=11;P(x,[[60,256],[160,130],[450,130],[450,382],[160,382],[60,256]]);x.beginPath();x.arc(165,256,22,0,7);x.stroke();x.lineWidth=9;P(x,[[250,220],[400,220]],[[250,290],[360,290]])};
const book=x=>{x.lineWidth=8;for(const s of[-1,1]){x.beginPath();x.moveTo(256,130);x.quadraticCurveTo(256+s*110,70,256+s*225,110);x.lineTo(256+s*225,390);x.quadraticCurveTo(256+s*110,350,256,410);x.stroke();x.lineWidth=6;for(let y=165;y<350;y+=42){x.beginPath();x.moveTo(256+s*35,y+8);x.quadraticCurveTo(256+s*110,y-28,256+s*190,y-12);x.stroke()}x.lineWidth=8}P(x,[[256,130],[256,410]])};
// an aeroplane from the side, nose to the right
const plane=x=>{x.lineWidth=7;x.beginPath();x.moveTo(40,232);x.lineTo(400,232);x.quadraticCurveTo(480,240,490,268);x.quadraticCurveTo(470,292,400,294);x.lineTo(150,294);x.quadraticCurveTo(80,280,40,232);x.stroke();P(x,[[52,236],[24,130],[70,130],[130,232]],[[290,272],[190,380],[232,380],[360,278]],[[430,240],[425,258],[476,260]]);for(let X=170;X<410;X+=34){x.beginPath();x.arc(X,254,5,0,7);x.stroke()}};
// the same thing from above, nose up
const jet=x=>{x.lineWidth=9;P(x,[[256,30],[285,90],[285,200],[480,320],[480,355],[285,300],[278,410],[340,455],[340,480],[256,460],[172,480],[172,455],[234,410],[227,300],[32,355],[32,320],[227,200],[227,90],[256,30]])};
const pylon=x=>{x.lineWidth=7;P(x,[[190,490],[240,40],[272,40],[322,490]],[[90,150],[422,150]],[[120,230],[392,230]],[[90,150],[240,100]],[[422,150],[272,100]],[[202,390],[306,300],[212,300],[312,390],[202,390]],[[215,280],[290,200]],[[297,280],[222,200]])};
const page=x=>{x.lineWidth=9;P(x,[[110,40],[340,40],[402,102],[402,472],[110,472],[110,40]],[[340,40],[340,102],[402,102]]);x.lineWidth=7;for(let y=150;y<370;y+=42)P(x,[[155,y],[357-(y%4)*22,y]]);x.beginPath();x.moveTo(160,425);x.bezierCurveTo(190,370,205,460,230,415);x.bezierCurveTo(250,390,255,450,330,415);x.stroke()};
const lens=x=>{x.lineWidth=16;x.beginPath();x.arc(210,210,140,0,7);x.stroke();x.lineWidth=30;P(x,[[315,315],[460,460]])};
const box3=(X,Y,Z,c,n=.07,w=230)=>({s:'box',w,h:w*.8,d:w*.8,lw:5,at:[X,Y,Z],n,c,a:.5});
// rays as plain lines (in a part, `n` is the share of points, so the engine's rays cannot also be told how many)
const burst=(k,r0,r)=>Array.from({length:k},(_,j)=>{const a=(j+.5)/k*TAU,q=r*(.75+.25*rnd(j,5));return[[Math.cos(a)*r0,Math.sin(a)*r0],[Math.cos(a)*q,Math.sin(a)*q]]});
const five=[[temple,'gold'],[press,'bone'],[clock,'rose'],[tv,'blue'],[feed,'lilac']];
const X5=k=>(k-2)*345,T5=[[-300,-480],[300,-480],[0,-60],[-300,360],[300,360]];
// wires sagging from pylon to pylon, away into the distance
const PZ=[260,-300,-1000,-1900,-3000],PX=[-600,-250,250,1100,2500];
const wires=[];for(const[dx,dy]of[[-208,-133],[208,-133],[-170,-33],[170,-33]])for(let k=0;k<4;k++)wires.push(Array.from({length:13},(_,j)=>{const u=j/12;return[mix(PX[k],PX[k+1],u)+dx*1.25,dy*1.25+Math.sin(u*Math.PI)*70,mix(PZ[k],PZ[k+1],u)]}));
const grid=()=>[...PZ.map((z,k)=>({s:'icon',draw:pylon,size:640,at:[PX[k],0,z],n:.075,c:['bone','blue'],a:.46})),{s:'poly',lines:wires,w:5,n:.26,c:['gold','hot'],a:.55}];
// flights round the world: great circles lifted off the globe
const ways=[];for(let k=0;k<9;k++){const r=[rnd(k,1)*3,rnd(k,2)*6,rnd(k,3)*3],a0=rnd(k,4)*6;ways.push(Array.from({length:30},(_,j)=>{const a=a0+j/29*1.9,R=325+75*Math.sin(j/29*Math.PI);return rot3([Math.cos(a)*R,Math.sin(a)*R,0],r)}))}
const orb=(r,rot,c)=>({s:'ring',r,w:5,rot,n:.1,c,a:.5});
FILM({slug:'the-constraint',tag:'jt03-',key:47,title:'The Constraint',sub:'Something Will Go Wrong. Keep the Record.',
beats:[
 {say:'For three hundred thousand years, meaning has been handed to people by something that isn’t them. The temple. The printing press. The factory clock. Television. The feed.',bg:'navy',
  show:[{s:'crowd',cols:11,rows:5,dx:165,dz:230,h:250,at:[0,190,-150],n:.46,c:['bone','blue'],a:.34},{s:'poly',lines:Array.from({length:22},(_,k)=>[[0,-370,-100],[(k%11-5)*165,110,-380+(k%2)*460]]),w:3,n:.2,c:['gold','hot'],a:.3},{s:'dot',r:44,at:[0,-370,-100],n:.05,c:'gold',a:.8}],cam:{d:1150,pit:.12,orbit:.03},
  then:[{on:'The temple',show:five.map(([d,c],k)=>({s:'icon',draw:d,size:310,at:[X5(k),-20,0],n:.16,c:[c,'bone'],a:.5,tall:{at:[...T5[k],0],size:380}})),cam:{d:1080}}],
  words:[{t:'handed to people',on:'handed to people',x:400,y:-330,z:90,i:1,c:'gold',until:'The temple',tall:{x:0,y:-620,z:150}}]},
 {say:'Every one of them was slow, and slowness was the defence. You can notice a regime that takes a century to install.',bg:'army',
  show:[{s:'icon',draw:glass,size:640,n:.55,c:['gold','bone'],a:.42,depth:50,at:[0,-20,0],tall:{size:800,at:[0,-60,0]}}],cam:{d:1050,yaw:-.2,orbit:.05},
  then:[{on:'a regime',show:[{s:'being',pose:0,h:430,n:.26,c:['bone','hot'],a:.34,at:[-520,120,60],tall:{at:[0,520,60]}},{s:'wall',cols:9,rows:10,bw:120,bh:62,w:4,n:.52,c:['green','gold','bone'],a:.42,at:[290,-20,-100],rot:[0,-.35,0],tall:{at:[0,-190,-100],rot:[0,.2,0]}}],cam:{d:1150,orbit:.02}}],
  words:[{t:'slowness',on:'slowness was',x:-580,y:-30,z:110,c:'bone',until:'a regime',tall:{x:0,y:-720,z:150}},{t:'was the defence',on:'the defence',x:560,y:-30,z:84,i:1,c:'gold',until:'a regime',tall:{x:0,y:690,z:130}}]},
 {say:'A capable enough intelligence takes the waiting out.',bg:'purple',mood:'hit',hold:1.3,sw:520,
  show:[{s:'tunnel',r:360,l:4400,n:.72,lanes:34,c:['lilac','blue','bone','rose'],a:.44,flow:[0,0,1500],wrap:4400}],cam:{d:900,push:.03,rol:.1},
  words:[{t:'takes the waiting out',on:'takes the waiting',z:120,c:'bone',tall:{t:'takes the\nwaiting out',z:170}}]},
 {say:'Every new power we have ever picked up came with a cost attached, and the cost was not a bug in the power.',bg:'maroon',
  show:[{s:'icon',draw:bolt,size:680,n:.34,c:['gold','hot'],a:.55,depth:50,at:[-330,-20,0],tall:{at:[-140,-330,0]}},{s:'poly',lines:burst(28,340,480),w:4,at:[-330,-20,-40],a:.2,c:'gold',n:.1,tall:{at:[-140,-330,-40]}},{s:'icon',draw:tag,size:430,n:.26,c:['rose','bone'],a:.55,at:[430,90,0],rot:[0,0,.12],tall:{at:[130,400,0]}}],cam:{d:1080,orbit:.02,yaw:-.08},
  links:TALL?[{a:[-110,-130,0],b:[53,390,0],c:'rose',on:'with a cost',bend:0}]:[{a:[-240,60,0],b:[354,82,0],c:'rose',on:'with a cost',bend:130}],
  words:[{t:'a cost attached',on:'a cost attached',x:430,y:-200,z:90,i:1,c:'rose',tall:{x:0,y:720,z:140}}]},
 {say:'Then we split the atom. Everybody who understood it knew, from the first day, that something would go wrong.',bg:'navy',
  show:[{s:'ball',r:95,n:.2,c:['hot','rose'],a:.3},orb(400,[1.25,0,0],'blue'),orb(400,[1.25,0,1.05],'lilac'),orb(400,[1.25,0,-1.05],'bone'),{s:'dots',pts:[[400,0,0,20],[-200,-346,0,20],[-200,346,0,20]],n:.04,c:'gold',a:.8}],cam:{d:1000,orbit:.05},
  then:[{on:'Everybody',sw:620,cam:{d:1080,orbit:.04},show:[{s:'ball',r:130,n:.2,c:['hot','rose'],a:.3,at:[-340,0,0],tall:{at:[0,-330,0]}},{s:'ball',r:130,n:.2,c:['hot','rose'],a:.3,at:[340,0,0],tall:{at:[0,330,0]}},{s:'poly',lines:burst(30,40,1100),w:4,n:.34,c:['gold','ember','bone'],a:.3}]}],
  words:[{t:'something would go wrong',on:'something would',y:-300,z:96,c:'bone',tall:{t:'something\nwould go wrong',y:-690,z:140}}]},
 {say:'Nobody un-split the atom. What changed was the record.',bg:'maroon',mood:'still',hold:1.6,
  show:[{s:'ball',r:130,n:.24,c:['ember','rose'],a:.24,at:[-340,0,0],tall:{at:[0,-330,0]}},{s:'ball',r:130,n:.24,c:['ember','rose'],a:.24,at:[340,0,0],tall:{at:[0,330,0]}}],cam:{d:1080},
  then:[{on:'What changed',show:[{s:'icon',draw:book,size:820,n:.62,c:['bone','gold'],a:.5,depth:40,at:[0,-50,0]}],cam:{d:1080,pit:.12,orbit:.03}}],
  words:[{t:'What changed was the record.',on:'What changed',y:330,z:92,c:'gold',tall:{t:'What changed\nwas the record.',y:520,z:150}}]},
 {say:'Flying did not get safe because planes stopped crashing. It got safe because every crash was kept, and read, and learned from.',bg:'navy',
  show:[{s:'icon',draw:jet,size:900,n:.42,c:['bone','blue'],a:.55,rot:[.75,0,.45],at:[0,-20,0],depth:30},{s:'field',w:3000,h:1700,d:2400,n:.36,c:['bone','blue'],a:.22,flow:[-260,300,200],wrap:2400}],cam:{d:1050,yaw:-.15},
  then:[{on:'It got safe',cam:{d:1180,orbit:.03,x:200},show:[{s:'globe',r:310,n:.36,c:['blue','navy'],a:.34,spin:.12,at:[-160,-10,0],tall:{at:[200,-190,0],sc:1.25}},{s:'poly',lines:ways,w:5,n:.3,c:['gold','hot'],a:.55,spin:.12,at:[-160,-10,0],tall:{at:[200,-190,0],sc:1.25}}]}],
  words:[{t:'kept',on:'kept',x:640,y:-130,z:120,c:'bone',tall:{x:200,y:450,z:150}},{t:'and read',on:'and read',x:640,y:0,z:120,c:'gold',tall:{x:200,y:600,z:150}},{t:'and learned from',on:'and learned',x:640,y:130,z:100,i:1,c:'lilac',tall:{x:200,y:750,z:150}}]},
 {say:'What we have now is a new kind of electricity, and it is arriving faster than any of these did. Something will go wrong with it.',bg:'army',
  show:grid(),cam:{d:1150,x:-60,yaw:.1,orbit:-.02,push:.16},
  then:[{on:'Something will',bg:'maroon',cam:{d:1050,x:-60,yaw:.05,push:.05},show:[...grid(),{s:'poly',lines:burst(18,60,380),w:6,n:.1,at:[0,-70,-650],c:['ember','hot'],a:.6},{s:'dot',r:62,n:.05,at:[0,-70,-650],c:'ember',a:.8}]}],
  pulse:[{on:'Something will',c:'ember',r:110,p:[0,-70,-650]}],
  words:[{t:'a new kind of electricity',on:'a new kind',x:250,y:-330,z:90,c:'gold',until:'Something will',tall:{t:'a new kind\nof electricity',x:-60,y:-640,z:150}},{t:'Something will go wrong.',on:'Something will',x:250,y:-330,z:90,c:'bone',tall:{t:'Something\nwill go wrong.',x:-60,y:-640,z:150}}]},
 {say:'Not preventive. Proactive. What we can do is make sure the record exists before the thing goes wrong.',bg:'purple',mood:'hit',
  show:[{s:'wall',cols:13,rows:11,bw:130,bh:64,w:4,n:.62,c:['purple','lilac'],a:.2,at:[0,0,-150]}],cam:{d:1100,yaw:.15},
  then:[{on:'the record exists',cam:{d:1150},show:[{s:'icon',draw:book,size:500,n:.36,c:['gold','bone'],a:.55,at:[-480,20,0],tall:{at:[0,-330,0],size:620}},{s:'poly',lines:burst(16,30,240),w:6,n:.18,c:['ember','hot'],a:.4,at:[560,20,0],tall:{at:[0,440,0]}},{s:'ring',r:250,w:4,n:.06,c:'ember',a:.4,at:[560,20,0],tall:{at:[0,440,0]}}]}],
  links:TALL?[{a:[0,-120,0],b:[0,190,0],c:'gold',on:'before',bend:0}]:[{a:[-240,20,0],b:[310,20,0],c:'gold',on:'before',bend:-60}],
  words:[{t:'Not preventive.',on:'Not preventive',y:-90,z:130,c:'bone',until:'the record exists',tall:{z:170,y:-130}},{t:'Proactive.',on:'Proactive',y:80,z:190,c:'gold',until:'the record exists',tall:{z:240,y:110}},{t:'before',on:'before',x:40,y:-170,z:110,i:1,c:'bone',tall:{x:290,y:35,z:150}}]},
 {say:'We built the Constraint Protocol. It does not prevent anything, and it was never meant to. It is the flight recorder, not the autopilot.',bg:'maroon',
  show:[{s:'box',w:520,h:340,d:340,lw:8,n:.4,c:['ember','gold'],a:.5,spin:.25,rot:[.25,0,0]},{s:'poly',lines:[Array.from({length:120},(_,k)=>[(k-60)*3.6,Math.sin(k*.5)*80*Math.sin(k/119*Math.PI)*(.4+.6*rnd(k>>2,3))])],w:4,n:.16,c:'bone',a:.6}],cam:{d:950,yaw:.2},
  then:[{on:'It is the flight',cam:{d:1040,orbit:.03,yaw:-.1},show:[{s:'icon',draw:plane,size:1250,n:.46,c:['bone','blue'],a:.4,at:[0,60,0],tall:{size:1200}},{s:'box',w:84,h:54,d:54,lw:9,n:.08,c:'ember',a:.7,at:[-360,82,0],tall:{at:[-345,80,0]}},{s:'dot',r:30,n:.04,c:'ember',a:.8,at:[-360,82,0],tall:{at:[-345,80,0]}}]}],
  pulse:[{on:'flight recorder',c:'ember',r:80,p:TALL?[-345,80,0]:[-360,82,0]}],
  words:[{t:'the Constraint Protocol',on:'the Constraint',y:-320,z:90,c:'gold',until:'It is the flight',tall:{t:'the Constraint\nProtocol',y:-520,z:160}},{t:'the flight recorder',on:'the flight recorder',y:-330,z:110,c:'ember',tall:{t:'the flight\nrecorder',y:-560,z:170}},{t:'not the autopilot',on:'not the autopilot',x:60,y:-220,z:66,i:1,c:'grey',tall:{x:0,y:-330,z:110}}]},
 {say:'Declare what you won’t do, and everything after that is witnessed, signed, and can’t be quietly edited.',bg:'navy',
  show:[{s:'being',pose:0,h:520,n:.36,c:['bone','lilac'],a:.34,at:[0,-40,0]},{s:'hoop',r:430,w:9,n:.16,c:'rose',a:.6,at:[0,215,0]},{s:'hoop',r:410,w:4,n:.06,c:'gold',a:.4,at:[0,215,0]}],cam:{d:1080,pit:.34,orbit:.05},
  then:[{on:'witnessed',cam:{d:1150,x:TALL?-190:0,yaw:TALL?0:.1,orbit:-.02,push:.12},show:[box3(-560,130,250,'gold',.11),box3(-250,90,-60,'bone',.1),box3(60,50,-420,'lilac',.1),box3(400,10,-860,'blue',.09),box3(800,-40,-1450,'bone',.08),box3(1270,-90,-2200,'lilac',.06),{s:'poly',lines:[[[-560,130,250],[-250,90,-60],[60,50,-420],[400,10,-860],[800,-40,-1450],[1270,-90,-2200]]],w:8,n:.12,c:'gold',a:.6}]}],
  words:[{t:'witnessed',on:'witnessed',x:-420,y:-280,z:100,c:'bone',tall:{x:-190,y:-560,z:150}},{t:'signed',on:'signed',x:30,y:-280,z:100,c:'gold',tall:{x:-190,y:-400,z:150}},{t:'can’t be quietly edited',on:'can’t be quietly',x:510,y:-280,z:72,i:1,c:'lilac',tall:{x:-190,y:480,z:130}}]},
 {say:'It has run in full exactly once. What the protocol provides is the capacity for accountability, not its exercise: somebody still has to go and look.',bg:'army',hold:1.2,
  show:[{s:'hoop',r:560,w:5,n:.14,c:['green','bone'],a:.45,at:[0,210,0]},{s:'dot',r:38,n:.08,c:'gold',a:.8,at:[-560,210,0],spin:0},{s:'text',t:'1',f:'IN',size:600,n:.4,c:['bone','gold'],a:.42,at:[0,-20,0],depth:50}],cam:{d:1120,pit:.18,orbit:.04},
  then:[{on:'the capacity',cam:{d:1080,push:.18},show:[{s:'wall',cols:16,rows:11,bw:150,bh:78,w:4,n:.32,c:['green','bone'],a:.42,at:[-520,-10,-500],rot:[0,1.25,0]},{s:'wall',cols:16,rows:11,bw:150,bh:78,w:4,n:.32,c:['green','bone'],a:.42,at:[520,-10,-500],rot:[0,-1.25,0]},{s:'being',pose:0,h:330,n:.14,c:['hot','bone'],a:.4,at:[0,150,-60]},{s:'dot',r:18,n:.03,c:'gold',a:.9,at:[0,60,0]}]}],
  words:[{t:'exactly once',on:'exactly once',x:470,y:-60,z:100,i:1,c:'gold',until:'the capacity',tall:{x:0,y:-560,z:170}},{t:'somebody still has to go and look',on:'somebody still',y:-300,z:84,c:'bone',tall:{t:'somebody still has\nto go and look',y:-620,z:140}}]},
 {say:'What are you operating under? Where is it written down? What does it forbid? And can somebody who does not trust you go and check whether you held to it?',bg:'purple',mood:'warm',hold:1.6,
  show:[{s:'icon',draw:page,size:680,n:.5,c:['bone','lilac'],a:.5,depth:30,at:[-430,-10,0],rot:[0,.25,0],tall:{at:[0,-330,0],size:760}}],cam:{d:1080,yaw:-.05},
  then:[{on:'who does not trust',cam:{d:1120,orbit:.02},show:[{s:'being',pose:0,h:500,n:.24,c:['bone','lilac'],a:.34,at:[-600,40,0],tall:{at:[-290,-440,0],h:500}},{s:'icon',draw:page,size:400,n:.2,c:['gold','bone'],a:.5,at:[0,20,0],tall:{at:[0,20,0],size:460}},{s:'icon',draw:lens,size:330,n:.14,c:['rose','hot'],a:.5,at:[90,40,90],tall:{at:[100,60,90]}},{s:'being',pose:0,h:500,n:.24,c:['rose','bone'],a:.34,at:[600,40,0],tall:{at:[290,520,0],h:500}}]}],
  words:[{t:'What are you operating under?',on:'What are you',x:330,y:-150,z:74,c:'bone',until:'who does not trust',tall:{x:0,y:210,z:115}},{t:'Where is it written down?',on:'Where is it',x:330,y:-10,z:74,c:'gold',until:'who does not trust',tall:{x:0,y:370,z:115}},{t:'What does it forbid?',on:'What does it',x:330,y:130,z:74,c:'rose',until:'who does not trust',tall:{x:0,y:530,z:115}},{t:'go and check',on:'go and check',y:-310,z:110,i:1,c:'bone',tall:{x:-345,y:420,z:140}}]},
]});
// `until`: a word leaves as that phrase is spoken, whatever the length of the voice clip
for(const B of BEATS)for(const w of B.words||[])if(w.until)w.out=B.when(w.until)-.15-B.t1;
}
