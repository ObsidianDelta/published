// "One Month On" (21 Oct 2026). The spoken words are Jason's own, cut from the post. Nobody who pulled is named.
{
const T=TALL,L=(k,w)=>T?k:w;
// a chair in three dimensions, s = half the seat; the film comes back to it, empty
const chair=(s,o=[0,0,0])=>{const P=(x,y,z)=>[o[0]+x*s,o[1]+y*s,o[2]+z*s];return[
 [P(-1,0,-1),P(1,0,-1),P(1,0,1),P(-1,0,1),P(-1,0,-1)],[P(-1,0,1),P(-1,2,1)],[P(1,0,1),P(1,2,1)],[P(-1,0,-1),P(-1,2,-1)],[P(1,0,-1),P(1,2,-1)],
 [P(-1,0,-1),P(-1,-2.3,-1.25)],[P(1,0,-1),P(1,-2.3,-1.25)],[P(-1,-2.3,-1.25),P(1,-2.3,-1.25)],[P(-1,-1.6,-1.17),P(1,-1.6,-1.17)],[P(-1,-.9,-1.1),P(1,-.9,-1.1)]]};
const cube=(s,o)=>{const[x,y,z]=o,q=(a,b,c)=>[x+a*s,y+b*s,z+c*s],P=[];for(const c of[-1,1])P.push([q(-1,-1,c),q(1,-1,c),q(1,1,c),q(-1,1,c),q(-1,-1,c)]);for(const[a,b]of[[-1,-1],[1,-1],[1,1],[-1,1]])P.push([q(a,b,-1),q(a,b,1)]);return P};
// the ledger page
const RW=L(520,760),RY=[-225,-75,75,225].map(y=>y*L(1.25,1));
const ledger=[[[-RW,-300*L(1.25,1)],[RW,-300*L(1.25,1)]],...RY.map(y=>[[-RW,y+75*L(1.25,1)],[RW,y+75*L(1.25,1)]]),[[-RW+L(70,130),-300*L(1.25,1)],[-RW+L(70,130),300*L(1.25,1)]]];
const row=(t,on,k,c)=>({t,on,x:L(35,60),y:RY[k]+8,z:L(104,84),c,i:k==2});
// the work: a small web of points
const WP=Array.from({length:14},(_,k)=>{const u=1-2*(k+.5)/14,a=k*2.4,q=Math.sqrt(1-u*u);return[150*q*Math.cos(a),150*u,150*q*Math.sin(a)]}),WEB=[];for(let a=0;a<14;a++)for(let b=a+1;b<14;b++)if(Math.hypot(...WP[a].map((v,j)=>v-WP[b][j]))<150)WEB.push([WP[a],WP[b]]);
// night windows, one of them lit
const wins=[];for(let y=0;y<7;y++)for(let x=0;x<13;x++){if(x==6&&y==3)continue;const X=(x-6)*170,Y=(y-3)*170;wins.push([[X-52,Y-62],[X+52,Y-62],[X+52,Y+62],[X-52,Y+62],[X-52,Y-62]])}
// a page with a referee's pencil on it
const page=x=>{x.lineWidth=7;x.strokeRect(110,40,292,432);x.lineWidth=5;for(let k=0;k<9;k++){x.beginPath();x.moveTo(150,95+k*40);x.lineTo(150+[205,180,210,150,200,212,170,205,110][k],95+k*40);x.stroke()}};
const pencil=x=>{x.lineWidth=8;x.beginPath();x.ellipse(245,175,112,30,-.06,0,7);x.stroke();x.beginPath();x.moveTo(150,300);x.lineTo(355,292);x.stroke();x.beginPath();x.moveTo(425,170);x.lineTo(445,195);x.lineTo(490,130);x.stroke();x.beginPath();x.moveTo(430,270);x.lineTo(490,330);x.moveTo(490,270);x.lineTo(430,330);x.stroke();x.beginPath();x.moveTo(180,415);x.quadraticCurveTo(230,440,290,412);x.quadraticCurveTo(350,385,400,425);x.stroke()};
// twenty-nine lanes going away; four stop short
const BAD=[5,12,18,24],gap=L(38,66),lx=k=>(k-14)*gap,LZ=-1900,end=k=>[-350,-900,-100,-650][BAD.indexOf(k)];
const good=[],fail=[];for(let k=0;k<29;k++)BAD.includes(k)?fail.push([[lx(k),0,560],[lx(k),0,end(k)]]):good.push([[lx(k),0,560],[lx(k),0,LZ]]);
// two buildings
const tower=x=>{x.lineWidth=8;x.strokeRect(130,60,252,400);for(let r=0;r<5;r++)for(let c=0;c<3;c++)x.strokeRect(168+c*68,100+r*62,38,34);x.strokeRect(226,410,60,50)};
// the record: signed events on one thread that comes towards us
const ev=k=>[Math.sin(k*.31)*L(330,620),L(1,.62)*(Math.cos(k*.23)*230),700-k*62];
const REC=[];for(let k=0;k<44;k++)REC.push(ev(k));const HIT=16;
const M=[-1,0,1].map(k=>L([0,k*330-20,0],[k*560,10,0]));
const seats=[];for(let r=0;r<4;r++)for(let c=0;c<L(4,7);c++)seats.push([(c-L(1.5,3))*L(270,300),150-r*L(90,20),200-r*420]);
const book=x=>{x.lineWidth=8;x.strokeRect(90,80,70,360);x.strokeRect(170,120,60,320);x.strokeRect(240,60,80,380);x.beginPath();x.moveTo(345,125);x.lineTo(405,110);x.lineTo(465,425);x.lineTo(405,440);x.closePath();x.stroke();x.beginPath();x.moveTo(50,446);x.lineTo(480,446);x.stroke()};
const recipe=x=>{x.lineWidth=8;x.strokeRect(100,60,312,392);x.lineWidth=7;for(let k=0;k<4;k++){x.beginPath();x.arc(150,140+k*78,11,0,7);x.fill();x.beginPath();x.moveTo(190,140+k*78);x.lineTo(365-(k%2)*50,140+k*78);x.stroke()}};
const lanes=x=>{x.lineWidth=8;for(let k=-3;k<=3;k++){x.beginPath();x.moveTo(256+k*66,440);x.lineTo(256+k*16,90);x.stroke()}};
const seal=x=>{x.lineWidth=8;x.beginPath();x.arc(256,200,130,0,7);x.stroke();x.beginPath();x.arc(256,200,96,0,7);x.stroke();x.beginPath();x.moveTo(205,200);x.lineTo(243,240);x.lineTo(312,160);x.stroke();x.beginPath();x.moveTo(190,315);x.lineTo(160,450);x.lineTo(256,395);x.lineTo(352,450);x.lineTo(322,315);x.stroke()};
const four=[recipe,book,lanes,seal],FP=L([[-280,-440],[280,-440],[-280,330],[280,330]],[[-830,-60],[-410,-60],[410,-60],[830,-60]]);
const FC=['gold','lilac','blue','rose'];
const NIGHT=[{s:'poly',lines:wins,w:4,n:.42,c:['blue','navy'],a:.2},{s:'poly',lines:[[[-52,-62],[52,-62],[52,62],[-52,62],[-52,-62]]],w:5,n:.08,c:'gold',a:.6},{s:'disc',r:50,n:.05,c:'gold',a:.16,at:[0,0,-20]},{s:'being',pose:0,h:96,n:.08,c:['hot','bone'],a:.2,at:[0,8,10]}];
FILM({slug:'one-month-on',tag:'jt10-',key:49,major:false,title:'One Month On',sub:'Three people pulled, how far we have come, and the sentence I got wrong',
beats:[
 {say:'Not a victory lap. A ledger: who pulled, what is up that was not, the sentence I fucked up, and what has not moved an inch.',bg:'navy',hold:1,
  show:[{s:'poly',lines:ledger,w:5,n:.4,c:['bone','blue'],a:.4,order:'x'}],cam:{d:L(960,1080),yaw:-.1},
  words:[row('who pulled','who pulled',0,'gold'),row('what is up that was not','what is up',1,'bone'),row('the sentence I fucked up','the sentence',2,'rose'),row('what has not moved','what has not moved',3,'lilac')]},
 {say:'In one week three people pulled on the work from three directions. Nobody paid them. Nobody asked twice.',bg:'purple',
  show:[{s:'poly',lines:WEB,w:4,n:.22,c:['gold','bone'],a:.42,spin:.25,at:[0,L(0,30),0]},...[[L(-420,-680),L(-330,-20)],[L(420,680),L(-330,-20)],[0,L(420,-300)]].map(([x,y],k)=>({s:'being',h:L(300,k==2?210:360),n:.16,c:[['blue','bone'],['rose','bone'],['lilac','bone']][k],a:k==2&&!T?.2:.27,at:[x,y,0]}))],cam:{d:L(1000,1180)},
  links:[{a:[L(-90,-120),L(-60,20),0],b:[L(-330,-520),L(-330,-50),0],c:'blue',on:'three people',bend:-40},{a:[L(90,120),L(-60,20),0],b:[L(330,520),L(-330,-50),0],c:'rose',on:'pulled',bend:40},{a:[0,L(110,-70),0],b:[0,L(290,-215),0],c:'lilac',on:'three directions',bend:0}],
  words:[{t:'Nobody asked twice.',on:'Nobody asked twice',y:L(665,310),z:L(110,96),c:'bone'}]},
 {say:'One forked the recipe and sent a change back. That is the entire point of an open repository, and it happened.',bg:'army',
  show:[{s:'poly',lines:[[[L(-620,-1100),60,0],[L(620,1100),60,0]]],w:9,n:.2,c:['bone','green'],a:.45},{s:'poly',lines:[Array.from({length:41},(_,k)=>{const u=k/40;return[(u-.5)*L(860,1060),60-Math.min(1,Math.sin(u*Math.PI)*1.6)*250,0]})],w:9,n:.2,c:['gold','green'],a:.5,order:'x'},{s:'dots',pts:[[L(-430,-530),60,0,34],[L(-160,-220),-190,0,28],[L(160,220),-190,0,28],[L(430,530),60,0,46,1.6]],n:.14,c:['gold','bone'],a:.4}],cam:{d:L(900,1000),yaw:.12},
  links:[{a:[L(-160,-220),-190,0],b:[L(430,530),60,0],c:'gold',on:'sent a change back',bend:-70}],pulse:[{on:'it happened',c:'gold',r:110,p:[L(430,530),60,0]}],
  words:[{t:'it happened',on:'it happened',y:L(330,265),z:120,i:1,c:'gold'}]},
 {say:'One teacher installed it on their own subscription. No budget, nobody asking, nobody even watching.',bg:'navy',hold:1,
  show:NIGHT,cam:{d:L(900,1000)},
  then:[{on:'No budget',sw:0,show:NIGHT,cam:{d:L(400,430),push:.1}}],
  words:[{t:'nobody even watching',on:'nobody even',y:L(118,112),z:L(50,40),i:1,c:'gold'}]},
 {say:'One question came back like a referee’s report.',bg:'maroon',hold:1.2,
  show:[{s:'text',t:'?',size:L(420,620),n:.26,c:['lilac','bone'],a:.36,at:L([0,-420,0],[-480,0,0])},{s:'icon',draw:page,size:L(620,680),n:.26,c:'bone',a:.36,at:L([0,190,0],[380,0,0]),rot:[0,-.12,.04]}],cam:{d:L(960,1080),yaw:.08},
  then:[{on:'referee',show:[{s:'text',t:'?',size:L(420,620),n:.16,c:['lilac','bone'],a:.24,at:L([0,-420,0],[-480,0,0])},{s:'icon',draw:page,size:L(620,680),n:.24,c:'bone',a:.24,at:L([0,190,0],[380,0,0]),rot:[0,-.12,.04]},{s:'icon',draw:pencil,size:L(620,680),n:.24,c:['rose','hot'],a:.55,at:L([0,190,30],[380,0,30]),rot:[0,-.12,.04]}],cam:{d:L(900,1000),yaw:-.08}}],
  links:[{a:L([0,-250,0],[-350,-40,0]),b:L([0,-60,0],[190,-80,0]),c:'lilac',on:'came back',bend:L(0,-110)}]},
 {say:'Three is not a movement. It is the first evidence that any of this stands up when I am not in the room holding it.',bg:'army',hold:1.1,
  show:[{s:'dots',pts:[[L(-260,-420),0,0,46],[0,0,0,46],[L(260,420),0,0,46]],n:.2,c:['gold','bone'],a:.36},{s:'field',w:2800,h:1500,d:1500,n:.2,c:['army','bone'],a:.16}],cam:{d:L(900,1100)},
  then:[{on:'stands up',show:[{s:'box',w:L(820,1150),h:L(760,620),d:900,lw:4,n:.24,c:['green','bone'],a:.4},{s:'delta',r:210,w:11,n:.3,c:['gold','hot'],a:.42,at:[0,L(210,120),0],spin:.35},{s:'hoop',r:250,n:.08,c:'green',a:.4,at:[0,L(375,305),0]}],cam:{d:1330,yaw:.22,pit:-.1}}],
  words:[{t:'not a movement',on:'not a movement',y:L(230,200),z:90,i:1,c:'green',out:-6.2},{t:'I am not in the room',on:'I am not in the room',x:L(55,45),y:L(-215,-150),z:L(84,72),c:'bone'}]},
 {say:'Twenty-nine runs. Four failed, and the failures are the most useful thing on the Foundation’s site.',bg:'maroon',hold:1,mood:'hit',sw:420,lead:1.4,
  show:[{s:'poly',lines:good.concat(fail.map(l=>[l[0],[l[0][0],0,LZ]])),w:5,n:.6,c:['blue','bone'],a:.5,at:[0,210,0]}],cam:{d:1050,pit:-.24},
  then:[{on:'Four failed',show:[{s:'poly',lines:good,w:4,n:.42,c:['blue','navy'],a:.26,at:[0,210,0]},{s:'poly',lines:fail,w:7,n:.16,c:['rose','hot'],a:.6,at:[0,210,0]},{s:'dots',pts:BAD.map(k=>[lx(k),0,end(k),L(24,32)]),n:.12,c:['hot','rose'],a:.6,at:[0,210,0]}],cam:{d:960,pit:-.3}}],
  words:[{t:'29 runs',on:'Twenty-nine runs',y:L(-380,-270),z:L(170,160),c:'bone',out:-5.2},{t:'the failures',on:'the failures',y:L(-420,-285),z:110,c:'rose'},{t:'the most useful thing',on:'the most useful',y:L(-300,-185),z:L(72,70),i:1,c:'bone'}]},
 {say:'A rule in a prompt is a request. A rule the system checks before it acts is a constraint.',bg:'navy',hold:1.4,
  show:[{s:'poly',lines:Array.from({length:12},(_,k)=>[[0,-330+k*56],[0,-304+k*56]]),w:7,n:.1,c:'lilac',a:.6,rot:L([0,0,Math.PI/2],null)},{s:'field',w:2600,h:L(2000,440),d:420,n:.5,c:['blue','bone','blue'],a:.34,flow:L([0,300,0],[330,0,0]),wrap:2600,...(T?{w:480,h:2600}:{})}],cam:{d:1080,yaw:.1},
  then:[{on:'A rule the system',show:[{s:'wall',cols:L(8,3),rows:L(3,16),bw:L(118,80),bh:L(50,42),w:5,n:.34,c:['gold','hot'],a:.5},{s:'field',w:L(480,1050),h:L(620,440),d:420,n:.4,c:['blue','bone'],a:.34,at:L([0,-400,0],[-680,0,0])}],cam:{d:1080,yaw:-.12}}],
  words:[{t:'a request',on:'a request',x:L(0,430),y:L(330,-290),z:110,i:1,c:'lilac',out:-4.6},{t:'a constraint',on:'a constraint',x:L(0,520),y:L(260,0),z:L(140,130),c:'gold'}]},
 {say:'This site said that two organisations had run the fourth of May run between them. Nope. Three instances, on three separate machines, all of them mine.',cap:'This site said that two organisations had run the 4 May run between them. Nope. Three instances, on three separate machines, all of them mine.',bg:'purple',hold:1,
  show:[{s:'icon',draw:tower,size:L(470,600),n:.27,c:['bone','blue'],a:.42,at:[L(-270,-430),0,0]},{s:'icon',draw:tower,size:L(470,600),n:.27,c:['bone','lilac'],a:.42,at:[L(270,430),0,0]}],cam:{d:1100},
  then:[{on:'Nope',sw:700,show:M.map((o,k)=>({s:'poly',lines:cube(L(105,140),[0,0,0]),w:6,n:.19,c:[['blue','bone'],['lilac','bone'],['green','bone']][k],a:.45,at:o,spin:.4})).concat([{s:'dot',r:26,n:.05,c:'gold',a:.8,at:L([-440,-20,0],[0,335,0])}]),cam:{d:1160,pit:L(0,-.1)}}],
  links:M.map(o=>({a:L([-440,-20,0],[0,335,0]),b:L([-120,o[1],0],[o[0],o[1]+130,0]),c:'gold',on:'all of them',bend:0})),
  words:[{t:'Nope.',on:'Nope',y:L(-610,-285),z:L(230,170),c:'rose',out:-4.4},{t:'all of them mine',on:'all of them mine',y:L(570,-275),z:L(120,96),i:1,c:'gold'}]},
 {say:'I would love to tell you I caught it myself. The record caught it, which is what the record is for.',bg:'navy',hold:1.3,mood:'hit',
  show:[{s:'poly',lines:[REC],w:4,n:.14,c:'blue',a:.4},{s:'dots',pts:REC.map((p,k)=>[...p,k==HIT?1:20,k==HIT?.01:1]),n:.4,c:['bone','lilac','blue'],a:.36},{s:'dot',r:34,n:.06,c:['rose','hot'],a:.8,at:REC[HIT]}],cam:{d:L(1060,1250),yaw:.14},
  pulse:[{on:'The record caught',c:'rose',r:90,p:REC[HIT]},{on:'which is what',c:'rose',r:90,p:REC[HIT]}],
  words:[{t:'The record caught it.',on:'The record caught',y:L(-470,-300),z:L(104,120),c:'bone'}]},
 {say:'The old sentence is still in the History, with the date it was fixed. Go look.',bg:'maroon',hold:1.2,
  show:[{s:'text',t:L('two\norganisations','two organisations'),i:1,size:L(200,230),n:.5,c:['bone','lilac'],a:.34,at:[0,L(-90,-40),0]}],cam:{d:1080,yaw:-.12},
  then:[{on:'with the date',show:[{s:'text',t:L('two\norganisations','two organisations'),i:1,size:L(200,230),n:.44,c:['grey','lilac'],a:.2,at:[0,L(-90,-40),0]},{s:'poly',lines:L([[[-190,-200],[190,-206]],[[-520,30],[520,20]]],[[[-800,-20],[800,-40]]]),w:10,n:.14,c:['rose','hot'],a:.6}],cam:{d:1080,yaw:.1}}],
  words:[{t:'20 October',on:'the date',y:L(260,190),z:L(120,90),c:'rose'},{t:'Go look.',on:'Go look',y:L(420,315),z:L(120,84),i:1,c:'bone'}]},
 {say:'No person has sat in a chair. Every run so far has had a model or a script in every seat.',bg:'army',hold:1.1,mood:'still',
  show:[{s:'poly',lines:chair(130),w:8,n:.4,c:['bone','gold'],a:.5,spin:.16,at:[0,10,0]},{s:'hoop',r:330,n:.07,c:'green',a:.35,at:[0,270,0]}],cam:{d:1000,pit:-.2},
  then:[{on:'Every run',show:[{s:'poly',lines:seats.flatMap(o=>chair(52,o)),w:4,n:.55,c:['bone','green'],a:.42},{s:'dots',pts:seats.map(([x,y,z])=>[x,y-42,z,34]),n:.24,c:['blue','lilac'],a:.32}],cam:{d:1150,pit:-.12,yaw:.12}}],
  words:[{t:'No person',on:'No person',x:L(0,-560),y:L(-480,-120),z:130,c:'bone',out:-6}]},
 {say:'One month on it is still a theory, and it now has a recipe, a library, twenty-nine runs and a signed record behind it, three people pulling on it, and nobody yet in the chair.',bg:'purple',hold:1.1,
  show:four.map((d,k)=>({s:'icon',draw:d,size:L(350,370),n:.17,c:[FC[k],'bone'],a:.42,at:[...FP[k],0]})),cam:{d:1180},
  then:[{on:'three people pulling',show:[...four.map((d,k)=>({s:'icon',draw:d,size:L(350,370),n:.11,c:[FC[k],'bone'],a:.2,at:[...FP[k],0]})),{s:'poly',lines:chair(L(85,125)),spin:.16,w:8,n:.34,c:['gold','hot'],a:.5,at:[0,L(-20,0),0]}],cam:{d:1160,pit:-.1}}],
  labels:[['a recipe','a recipe'],['a library','a library'],['29 runs','twenty-nine'],['a signed record','a signed']].map(([t,on],k)=>({t,on,p:[FP[k][0],FP[k][1]+L(205,250),0],z:L(34,42),c:FC[k]})),
  words:[]},
 {say:'That is how far we have come, and it is further than I thought we would get. The next month is about the chair.',bg:'maroon',hold:1.7,mood:'warm',
  show:[{s:'tunnel',r:360,l:4400,n:.56,c:['rose','gold','bone'],a:.36,flow:[0,0,360],wrap:4400},{s:'poly',lines:chair(120),w:9,n:.1,c:['gold','hot'],a:.4,at:[0,20,-1500]}],cam:{d:900,push:.05},sw:400,
  then:[{on:'The next month',show:[{s:'poly',lines:chair(120),spin:.16,w:7,n:.38,c:['gold','hot'],a:.5,at:[0,-30,0]},{s:'rays',r:1000,r0:330,n:.26,c:['rose','gold'],a:.26,at:[0,-40,-250]}],cam:{d:1080,pit:-.14}}],
  words:[{t:'further than I thought',on:'further than',y:L(-420,-270),z:L(92,84),i:1,c:'bone',out:-4.8},{t:'The next month',on:'The next month',x:L(0,-590),y:L(-500,-20),z:L(110,92),c:'bone'},{t:'the chair',on:'the chair',x:L(0,590),y:L(420,-20),z:L(130,120),i:1,c:'gold'}]},
]})}
