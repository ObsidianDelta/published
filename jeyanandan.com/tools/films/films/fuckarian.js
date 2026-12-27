// "The Fuckarian. Where the Argument Came From." (21 Sep 2026). The spoken words are Jason's own, cut from the post.
{
const bz=(a,b,c,d,n=24)=>Array.from({length:n+1},(_,i)=>{const u=i/n,v=1-u;return[0,1].map(k=>v*v*v*a[k]+3*v*v*u*b[k]+3*v*u*u*c[k]+u*u*u*d[k])});
// a home-made certificate, a speech bubble, a head seen from the side, an ear, a briefcase, a house with a heart in it
const cert=x=>{x.lineWidth=6;x.strokeRect(20,96,472,320);x.lineWidth=3;x.strokeRect(36,112,440,288);x.textAlign='center';x.font='600 82px CG';x.fillText('Fuckarian',256,232);x.lineWidth=4;for(const[a,b,y]of[[130,382,278],[160,352,304]]){x.beginPath();x.moveTo(a,y);x.lineTo(b,y);x.stroke()}x.beginPath();x.arc(400,346,26,0,7);x.stroke();x.beginPath();x.arc(400,346,15,0,7);x.stroke();x.beginPath();x.moveTo(386,368);x.lineTo(376,440);x.lineTo(400,420);x.lineTo(424,440);x.lineTo(414,368);x.stroke();x.beginPath();x.moveTo(90,360);x.bezierCurveTo(130,310,130,400,160,350);x.bezierCurveTo(180,320,190,390,240,346);x.stroke()};
const bubble=x=>{x.lineWidth=9;x.beginPath();x.roundRect(70,130,372,180,46);x.stroke();x.beginPath();x.moveTo(150,310);x.lineTo(120,376);x.lineTo(214,310);x.stroke();x.lineWidth=7;for(const[y,w]of[[190,250],[245,170]]){x.beginPath();x.moveTo(120,y);x.lineTo(120+w,y);x.stroke()}};
const head=x=>{x.lineWidth=8;x.beginPath();x.moveTo(168,490);x.bezierCurveTo(176,400,84,350,84,220);x.bezierCurveTo(84,90,180,28,260,28);x.bezierCurveTo(350,28,392,100,384,186);x.lineTo(430,272);x.lineTo(390,290);x.lineTo(400,322);x.lineTo(384,334);x.lineTo(396,352);x.bezierCurveTo(396,420,360,412,304,404);x.lineTo(310,490);x.stroke()};
const ear=x=>{x.lineWidth=9;x.beginPath();x.moveTo(300,440);x.bezierCurveTo(220,440,250,350,200,300);x.bezierCurveTo(120,220,160,70,280,70);x.bezierCurveTo(400,70,420,220,340,270);x.stroke();x.lineWidth=7;x.beginPath();x.moveTo(250,300);x.bezierCurveTo(200,240,220,140,280,130);x.bezierCurveTo(340,130,350,200,310,220);x.stroke()};
const caseI=x=>{x.lineWidth=9;x.beginPath();x.roundRect(60,170,392,250,24);x.stroke();x.beginPath();x.moveTo(190,170);x.lineTo(190,116);x.lineTo(322,116);x.lineTo(322,170);x.stroke();x.beginPath();x.moveTo(60,280);x.lineTo(226,280);x.moveTo(286,280);x.lineTo(452,280);x.stroke();x.strokeRect(226,256,60,48)};
const home=x=>{x.lineWidth=9;x.beginPath();x.moveTo(40,246);x.lineTo(256,60);x.lineTo(472,246);x.stroke();x.beginPath();x.moveTo(96,204);x.lineTo(96,440);x.lineTo(416,440);x.lineTo(416,204);x.stroke();x.beginPath();x.moveTo(256,392);x.bezierCurveTo(110,300,170,200,256,262);x.bezierCurveTo(342,200,402,300,256,392);x.stroke()};
const tree=x=>{x.lineWidth=8;x.beginPath();x.moveTo(256,480);x.lineTo(256,250);x.moveTo(256,350);x.lineTo(180,270);x.moveTo(256,320);x.lineTo(336,240);x.stroke();x.lineWidth=6;x.beginPath();x.arc(256,170,150,0,7);x.stroke();for(const[a,b]of[[180,160],[256,90],[330,150],[230,220],[300,235]]){x.beginPath();x.arc(a,b,19,0,7);x.fill();x.beginPath();x.moveTo(a-9,b-30);x.lineTo(a,b-18);x.lineTo(a+9,b-30);x.stroke()}};
// voices closing in: bubbles at different depths, all round one small figure
const crowdOf=[[-640,-210,120,330],[620,-190,60,340],[-700,150,-120,280],[690,170,-60,290],[-300,-300,-260,230],[300,-310,-300,230],[-420,300,220,170],[430,290,200,180]];
const tallOf=[[-330,-430,60,320],[330,-400,60,330],[-400,-60,-120,280],[400,-20,-60,280],[0,-520,-260,260],[-340,410,100,280],[340,430,60,300],[0,540,-100,240]];
// tangle: a thought with too many ends
const knot=[Array.from({length:900},(_,i)=>{const u=i/899*TAU;return[170*Math.sin(3*u+.6)+110*Math.sin(11*u+2),160*Math.sin(4*u+1)+120*Math.cos(9*u),150*Math.cos(5*u+1)+90*Math.sin(13*u)]})];
// sound: a loud trace
const loud=(w,amp,s)=>[Array.from({length:120},(_,k)=>{const u=k/119;return[(u-.5)*w,Math.sin(k*.62+s)*amp*Math.sin(u*Math.PI)*(.45+.55*Math.abs(Math.sin(k*.17+s)))]})];
const coins=[];[[-210,6],[0,11],[210,8]].forEach(([x,n])=>{for(let k=0;k<n;k++)coins.push(Array.from({length:29},(_,i)=>[x+Math.cos(i/28*TAU)*88,230-k*42,Math.sin(i/28*TAU)*88]))});
// the wave: its side, swept back into the distance
const side=[...bz([-1100,300],[-760,270],[-560,-120],[-330,-300]),...bz([-330,-300],[-180,-420],[60,-370],[110,-170]),...bz([110,-170],[20,-280],[-110,-260],[-150,-90]),...bz([-150,-90],[-190,90],[-90,290],[110,300])];
const sea=Array.from({length:15},(_,k)=>{const z=(k-7)*85,q=1+.06*Math.sin(k*.42+1);return side.map(([x,y])=>[x+60*Math.sin(k*.33),300+(y-300)*q,z])});
const crest=[24,38,49,62,74].map(j=>sea.map(l=>l[j]));
const waveP=(n,at,o={})=>[{s:'poly',lines:sea,w:4,n:n*.75,c:['blue','navy','lilac'],a:.34,at,...o},{s:'poly',lines:crest,w:5,n:n*.25,c:'bone',a:.4,at,...o}];
const sand=(y,a=.4)=>({s:'poly',lines:[-300,-100,100,300].map(z=>[[-1300,y,z],[1300,y,z]]),w:4,n:.07,c:'gold',a});
// the rock face: jagged uprights one behind the other, a ledge at the top, pegs
const edge=(k)=>Array.from({length:19},(_,j)=>[70+70*(rnd(j,40+(k>>1))-.5)+j*-5+90,560-j*50,(k-4)*85]);
const cliff=[];for(let k=0;k<9;k++){const e=edge(k),t=e[18];cliff.push([...e,[t[0]+160,t[1]-10,t[2]],[1200,t[1]+20,t[2]]])}for(let j=0;j<19;j+=2)cliff.push(Array.from({length:9},(_,k)=>edge(k)[j]));
const pegs=[0,1,2,3,4,5,6].map(k=>[[150-k*8,430-k*106,150],[20-k*8,416-k*106,150]]);
// a circuit board lying under the field
const tr=[],pads=[];for(let k=0;k<54;k++){let x=Math.round((rnd(k,61)-.5)*26)*70,z=Math.round((rnd(k,62)-.5)*16)*70;const l=[[x,0,z]];pads.push([x,0,z,15,1]);for(let j=0;j<4;j++){const d=(1+Math.floor(rnd(k,70+j)*4))*70*(rnd(k,80+j)<.5?-1:1);if((j+k)%2)x+=d;else z+=d;l.push([x,0,z])}tr.push(l);pads.push([x,0,z,15,1])}
const chips=[];[[-380,-60],[330,90],[-40,-330],[620,-300],[-700,260]].forEach(([x,z])=>{const w=120,d=80,h=-46;chips.push([[x-w,h,z-d],[x+w,h,z-d],[x+w,h,z+d],[x-w,h,z+d],[x-w,h,z-d]],[[x-w,0,z+d],[x-w,h,z+d]],[[x+w,0,z+d],[x+w,h,z+d]],[[x-w,0,z+d],[x+w,0,z+d]]);for(let j=-2;j<3;j++)chips.push([[x+j*44,0,z+d],[x+j*44,0,z+d+46]],[[x+j*44,h,z-d],[x+j*44,0,z-d-46]])});
// a maze, and the road that goes through
const maze=x=>{x.lineWidth=7;const R=[232,192,152,112,72];R.forEach((r,k)=>{const a=[.4,2.9,5.2,1.5,4][k];x.beginPath();x.arc(256,256,r,a+.22*232/r*.6,a+TAU-.1);x.stroke()});[[1.4,232,192],[4.1,192,152],[.6,192,152],[3.2,152,112],[5.9,152,112],[2.6,112,72],[3.6,232,192],[5.4,232,192]].forEach(([a,p,q])=>{x.beginPath();x.moveTo(256+Math.cos(a)*p,256+Math.sin(a)*p);x.lineTo(256+Math.cos(a)*q,256+Math.sin(a)*q);x.stroke()})};
const beams=(k,a,b)=>Array.from({length:k},(_,i)=>{const q=i/k*TAU;return[[Math.cos(q)*a,Math.sin(q)*a],[Math.cos(q)*b,Math.sin(q)*b]]});
const round=(...R)=>R.map(q=>Array.from({length:73},(_,i)=>[Math.cos(i/72*TAU)*q,Math.sin(i/72*TAU)*q]));
const steps=(z)=>{const l=[];for(let k=0;k<=8;k++){l.push([(k-4)*125-60,(4-k)*92+30,z]);l.push([(k-3)*125-60,(4-k)*92+30,z]);if(k<8)l.push([(k-3)*125-60,(3-k)*92+30,z])}return l};
const flight=[steps(130),steps(-130),...steps(130).map((q,i)=>[q,steps(-130)[i]])];
const road=[[[-150,300,1100],[-150,300,-1700]],[[150,300,1100],[150,300,-1700]]],dash=Array.from({length:13},(_,k)=>[[0,300,1000-k*210],[0,300,890-k*210]]);
const P=(h,at,c,n,o={})=>({s:'being',h,at,c,n,a:.36,...o});
const ringOf=[0,1,2,3,4,5,6].map(k=>{const a=k/7*TAU+.25;return[Math.cos(a)*400,20,Math.sin(a)*330]});

FILM({slug:'fuckarian',tag:'jt02-',key:45,major:false,title:'The Fuckarian',sub:'Where the Argument Came From',
beats:[
 {say:'I am a Fuckarian, which is a word I made up, which means nobody gets to tell me I do not qualify.',bg:'purple',
  show:[{s:'spiral',r:430,turns:5,w:7,n:.4,c:['lilac','rose'],a:.3,flow:[0,0,0]},{s:'dot',r:26,n:.04,c:'gold',a:.9}],cam:{d:1050,pit:.35,orbit:.02},
  then:[{on:'which is a word',show:[{s:'icon',draw:cert,size:900,n:.72,c:['bone','bone','gold'],a:.42,tall:{size:860}}],cam:{d:1050,yaw:-.16,orbit:.03}}]},
 {say:'All my life I have heard the same refrain. You don’t listen.',bg:'maroon',hold:1.2,
  show:[P(250,[0,20,0],['bone','hot'],.16),...crowdOf.map((q,k)=>({s:'icon',draw:bubble,size:q[3]*1.15,at:q.slice(0,3),n:.075,c:['rose','ember','lilac'][k%3],a:.4,tall:{at:tallOf[k].slice(0,3),size:tallOf[k][3]*1.1}}))],cam:{d:1180,push:.16},
  words:[{t:'You don’t listen.',on:'You don',y:255,z:120,c:'bone',tall:{y:210,z:130}}]},
 {say:'The words simply did not come out. Underneath, I was at full volume.',bg:'navy',hold:1.1,
  show:[{s:'icon',draw:head,size:760,n:.42,c:['bone','blue'],a:.4}],cam:{d:1100,yaw:-.1},
  then:[{on:'Underneath',sw:320,show:[{s:'icon',draw:head,size:760,n:.3,c:['bone','blue'],a:.4},...[0,1,2,3,4].map(k=>({s:'poly',lines:loud(390,[70,120,150,110,60][k],k*1.7),w:5,n:.1,c:['rose','ember','hot','gold','lilac'][k],a:.42,at:[-40,-190+k*50,(k-2)*50]}))],cam:{d:940,x:190,y:-20,yaw:.12,push:.12}}],
  words:[{t:'full volume',on:'full volume',x:650,y:-60,z:112,i:1,c:'rose',tall:{x:130,y:470,z:150}}]},
 {say:'When I speak, it is sometimes very hard for me to get the concepts out. That is on me, and I am working on it. But it is you who needs to listen.',bg:'army',hold:1.2,
  show:[{s:'poly',lines:knot,w:5,n:.5,c:['green','bone','gold'],a:.34,spin:.25,at:[-280,0,0],sc:1.2,tall:{at:[0,-190,0],sc:1.25}},{s:'poly',lines:[[[60,20,0],[860,20,0]]],w:5,n:.05,c:'gold',a:.5,tall:{lines:[[[0,130,0],[0,520,0]]]}}],cam:{d:1080},
  then:[{on:'But it is you',show:[{s:'icon',draw:ear,size:800,n:.42,c:['bone','green'],a:.44,depth:60,at:[260,0,0],tall:{at:[0,-60,0]}},{s:'poly',lines:round(420,520,620),w:4,n:.16,c:['green','army'],a:.2,at:[260,0,-150],tall:{at:[0,-60,-150]}}],cam:{d:1080,yaw:.16,orbit:-.02}}],
  words:[{t:'it is you\nwho needs to listen',on:'it is you',x:-420,y:0,z:96,c:'bone',tall:{x:0,y:430,z:120}}]},
 {say:'Given love, respect and patience, the words come out.',bg:'purple',mood:'warm',hold:1.3,
  show:[{s:'icon',draw:head,size:700,n:.34,c:['bone','hot'],a:.42,at:[-420,0,0],tall:{at:[-120,-160,0],size:700}},{s:'heart',r:70,fill:1,n:.06,c:'rose',a:.4,at:[-450,-90,0],tall:{at:[-150,-250,0]}}],cam:{d:1120},
  then:[{on:'the words come',show:[{s:'icon',draw:head,size:700,n:.26,c:['bone','hot'],a:.42,at:[-420,0,0],tall:{at:[-120,-160,0]}},{s:'heart',r:70,fill:1,n:.05,c:'rose',a:.4,at:[-450,-90,0],tall:{at:[-150,-250,0]}},...Array.from({length:9},(_,k)=>{const u=(k+1)/9;return{s:'icon',draw:bubble,size:90+150*u,n:.055,c:['gold','rose','lilac'][k%3],a:.42,at:[-190+u*980,100+Math.sin(k*2.4)*250*u,120*Math.cos(k*2)],tall:{at:[90+Math.sin(k*2.4)*330*u,20+u*470,60*Math.cos(k*2)],size:80+130*u}}})],cam:{d:1120,x:20,yaw:-.12,orbit:.03}}]},
 {say:'I was lectured about responsibility. We were using the same word for two different things.',bg:'navy',hold:1,
  show:[{s:'text',t:'responsibility',size:240,n:.6,c:['bone','blue'],a:.42,tall:{size:170}}],cam:{d:1080,yaw:.12},
  then:[{on:'two different',sw:300,show:[{s:'icon',draw:caseI,size:560,n:.34,c:['blue','bone'],a:.42,at:[-460,-10,0],rot:[0,.25,0],tall:{at:[0,-330,0],size:520}},{s:'icon',draw:home,size:600,n:.38,c:['rose','gold'],a:.42,at:[460,-10,0],rot:[0,-.25,0],tall:{at:[0,250,0],size:580}}],cam:{d:1120,push:.04}}],
 },
 {say:'To me, wealth is not how much money I have. It is how happy and well off the people I love are.',bg:'army',hold:1.2,mood:'warm',
  show:[{s:'poly',lines:coins,w:5,n:.6,c:['gold','hot'],a:.32}],cam:{d:1050,pit:-.25,yaw:.2,orbit:.04},
  then:[{on:'It is how happy',show:[...ringOf.map((p,k)=>P(290,p,['gold','rose','bone','lilac','green','ember','bone'][k],.088,{a:.34})),{s:'ball',r:80,n:.08,c:['gold','hot'],a:.3,at:[0,0,0]},{s:'hoop',r:400,w:5,n:.06,c:'gold',a:.35,at:[0,165,0]}],cam:{d:1150,pit:-.26,orbit:.07}}],
  words:[{t:'the people I love',on:'the people I love',y:-345,z:96,i:1,c:'gold',tall:{y:430,z:130}}]},
 {say:'Picture a beach. Everyone on it is arguing about how best to clean it. And out past the argument, where nobody is looking, a thousand-foot wave is on its way in.',bg:'army',hold:1.2,mood:'rise',
  show:[sand(150),{s:'crowd',cols:9,rows:2,dx:130,dz:200,h:210,n:.42,c:['bone','gold','green'],a:.36,at:[0,45,0],tall:{cols:5}},...[[-420,-190],[-60,-250],[330,-180]].map(([x,y],k)=>({s:'icon',draw:bubble,size:240,n:.07,c:['rose','ember','lilac'][k],a:.42,at:[x,y,0],tall:{at:[(k-1)*270,y-40,0]}}))],cam:{d:1080,pit:-.1},
  then:[{on:'a thousand-foot',bg:'navy',sw:380,show:[...waveP(.66,[0,40,0],{sc:.87}),sand(300,.3),{s:'crowd',cols:6,rows:2,dx:62,dz:110,h:64,n:.07,c:['gold','hot'],a:.6,at:[500,268,60],tall:{at:[330,268,60],cols:4}}],cam:{d:1330,x:-60,y:-40,yaw:-.24,push:.12},}],
 },
 {say:'If you even suspect a wave that size, then responsibility stops being one job and becomes two.',bg:'purple',hold:1.1,
  show:[{s:'dot',r:60,n:.2,c:['gold','hot'],a:.4},{s:'ring',r:260,w:6,n:.24,c:['blue','lilac'],a:.4}],cam:{d:1050,yaw:.1},
  then:[{on:'becomes two',show:[...[[-340,'blue'],[340,'gold']].flatMap(([x,c],k)=>[{s:'dot',r:60,n:.12,c:[c,'hot'],a:.4,at:[x,0,0],tall:{at:[0,k?270:-300,0]}},{s:'ring',r:260,w:6,n:.18,c,a:.4,at:[x,0,0],tall:{at:[0,k?270:-300,0],r:240}}])],cam:{d:1050,yaw:-.1}}]},
 {say:'You do what you can to blunt the impact. And you turn around and tell the people.',bg:'navy',hold:1.1,mood:'rise',
  show:[...waveP(.46,[-190,60,0],{sc:.8,tall:{at:[-190,60,0]}}),{s:'wall',cols:3,rows:11,bw:70,bh:44,n:.17,c:['bone','green'],a:.45,at:[130,60,60],tall:{at:[40,60,60]}},P(250,[400,175,60],['gold','hot'],.14,{pose:1,tall:{at:[260,175,60]}}),sand(300,.3)],cam:{d:1160,y:-10,yaw:-.16},
  then:[{on:'And you turn',bg:'maroon',show:[P(420,[-520,60,0],['gold','hot'],.24,{tall:{at:[0,-310,0],h:430}}),{s:'crowd',cols:6,rows:4,dx:140,dz:150,h:200,n:.44,c:['bone','rose','lilac'],a:.38,at:[330,150,-150],tall:{at:[0,350,-150],cols:5}}],cam:{d:1150,yaw:.1,pit:-.12}}],
  links:(TALL?[[0,-330,-190,390,-90],[0,-330,0,390,0],[0,-330,190,390,90]]:[[-340,-90,150,70,-150],[-340,-90,420,70,-210],[-340,-90,600,70,-270]]).map((q,k)=>({a:[q[0],q[1],0],b:[q[2],q[3],0],bend:TALL?0:q[4],c:k<2?'gold':'rose',on:['turn around','tell','the people'][k]}))},
 {say:'I am not building a staircase. What I am doing is driving pegs into a rock face and climbing them, one at a time, to see what is over the edge.',bg:'maroon',mood:'hit',hold:1.4,
  show:[{s:'poly',lines:flight,w:6,n:.6,sc:.84,c:['bone','rose'],a:.42}],cam:{d:1080,yaw:.35,pit:-.12,orbit:.02},
  then:[{on:'What I am doing',sw:460,show:[{s:'poly',lines:cliff,w:5,n:.56,c:['lilac','bone','purple'],a:.34},{s:'poly',lines:pegs.slice(0,5),w:9,n:.12,c:['gold','hot'],a:.6},P(210,[10,-30,160],['gold','hot'],.12,{pose:1,a:.45})],cam:{d:1050,x:60,y:80,yaw:.2}},
   {on:'to see what',bg:'purple',show:[{s:'poly',lines:cliff,w:5,n:.44,c:['lilac','bone','purple'],a:.34},{s:'poly',lines:pegs,w:9,n:.12,c:['gold','hot'],a:.6},P(210,[-20,-290,160],['gold','hot'],.11,{pose:1,a:.45}),{s:'poly',lines:beams(28,150,900),w:4,n:.18,c:['gold','rose'],a:.3,at:[760,-560,-500],tall:{at:[380,-620,-500]}},{s:'ball',r:100,n:.06,c:['hot','gold'],a:.35,at:[760,-560,-500],tall:{at:[380,-620,-500]}}],cam:{d:1150,x:100,y:-260,yaw:.14}}],
  words:[{t:'over the edge',on:'over the edge',x:520,y:0,z:100,i:1,c:'gold',tall:{x:440,y:120,z:96}}]},
 {say:'I am responsible to the kid. The one in the pomegranate field who saw a circuit board for the first time, and realised there was a hidden world under the visible one.',bg:'army',hold:1.4,
  show:[...[[-640,-60,-120,560],[-250,-90,-420,560],[300,-90,-380,560],[680,-60,-100,560]].map((q,k)=>({s:'icon',draw:tree,size:q[3],at:q.slice(0,3),n:.13,c:['green','army','rose'],a:.42,tall:{at:[[-400,-40,-60],[-170,-160,-500],[200,-170,-460],[410,-40,-60]][k]}})),P(210,[0,140,120],['gold','hot'],.15,{a:.45}),sand(245,.3)],cam:{d:1080,push:.14},
  then:[{on:'saw a circuit',bg:'navy',show:[{s:'poly',lines:tr,w:5,n:.44,c:['green','blue','gold'],a:.36,rot:[-1.25,0,0],sc:.75},{s:'dots',pts:pads,n:.2,c:['gold','hot'],a:.36,rot:[-1.25,0,0],sc:.75},{s:'poly',lines:chips,w:5,n:.2,c:'bone',a:.42,rot:[-1.25,0,0],sc:.75}],cam:{d:950,orbit:.03}},
   {on:'there was a hidden',bg:'purple',show:[{s:'poly',lines:tr,w:5,n:.4,c:['green','blue','gold'],a:.4,at:[0,190,-150]},{s:'dots',pts:pads,n:.18,c:['gold','hot'],a:.38,at:[0,190,-150]},{s:'poly',lines:chips,w:5,n:.14,c:'bone',a:.4,at:[0,190,-150]},sand(-10,.55),P(190,[0,-105,0],['gold','hot'],.12,{a:.5})],cam:{d:1050,pit:-.34,orbit:.03}}],
  words:[{t:'the kid',on:'the kid',y:-330,z:130,i:1,c:'gold',out:-8.5,tall:{y:-450}},{t:'a hidden world',on:'a hidden world',y:-280,z:110,c:'bone',tall:{y:-330,z:140}}]},
 {say:'If you don’t fight for your love, what kind of love do you have?',bg:'maroon',mood:'hit',hold:1.6,
  show:[{s:'heart',r:400,n:.32,c:['rose','hot'],a:.42,at:[0,-20,0],spin:0},{s:'heart',r:365,n:.14,c:'maroon',a:.4,at:[0,-20,0],spin:0},{s:'field',w:1900,h:1500,d:1100,n:.3,c:['ember','gold','rose'],a:.42,flow:[0,-150,0],wrap:1500}],cam:{d:1080,push:.14,orbit:.05,yaw:-.15},sw:500,
  words:[{t:'fight\nfor your love',on:'fight',y:-35,z:92,c:'bone',tall:{z:112}}]},
 {say:'The most responsible thing I can think of to do with what I have been through is this: make sure that another being does not have to go through it, unnecessarily, again.',bg:'navy',hold:1.6,mood:'warm',
  show:[{s:'icon',draw:maze,size:1050,n:.56,c:['blue','lilac','bone'],a:.36,rot:[.75,0,0],at:[0,40,0],depth:40,tall:{size:980}},P(130,[0,-10,20],['gold','hot'],.1,{a:.5})],cam:{d:1100,orbit:.05},
  then:[{on:'make sure',bg:'purple',show:[{s:'poly',lines:road,w:7,n:.18,c:['bone','lilac'],a:.45},{s:'poly',lines:dash,w:8,n:.12,c:'gold',a:.5},P(430,[-330,85,0],['bone','lilac'],.24,{tall:{at:[-300,85,0],h:400}}),P(230,[0,185,-120],['gold','hot'],.12,{a:.45}),{s:'disc',r:210,n:.12,c:['gold','hot'],a:.3,at:[0,40,-900]},{s:'poly',lines:beams(32,260,1000),w:4,n:.14,c:['gold','rose'],a:.26,at:[0,40,-900]}],cam:{d:1080,y:20,push:.1}}],
  words:[{t:'another being',on:'another being',y:-300,z:110,i:1,c:'bone',tall:{y:-420,z:140}}]},
]})}
