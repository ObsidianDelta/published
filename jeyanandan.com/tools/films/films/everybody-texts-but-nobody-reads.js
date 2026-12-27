// "Everybody texts, but nobody fucking reads." (26 Dec 2026). The spoken words are Jason's own, cut from the post.
{
// a speech bubble, a phone, a notebook, a clay tablet: drawn on a 512 square
const bubble=x=>{x.lineWidth=7;x.beginPath();x.roundRect(70,150,372,150,40);x.stroke();x.beginPath();x.moveTo(150,300);x.lineTo(130,350);x.lineTo(200,300);x.stroke();for(const[y,w]of[[195,250],[225,200],[255,120]]){x.lineWidth=5;x.beginPath();x.moveTo(110,y);x.lineTo(110+w,y);x.stroke()}};
const phone=x=>{x.lineWidth=8;x.beginPath();x.roundRect(156,40,200,432,34);x.stroke();x.lineWidth=5;x.beginPath();x.moveTo(226,74);x.lineTo(286,74);x.stroke();x.beginPath();x.arc(256,432,13,0,7);x.stroke()};
const handset=x=>{x.lineWidth=30;x.beginPath();x.arc(256,330,190,Math.PI*1.18,Math.PI*1.82);x.stroke();x.lineWidth=8;for(const s of[-1,1]){x.beginPath();x.roundRect(256+s*172-42,196,84,112,26);x.fill()}};
const notebook=x=>{x.lineWidth=7;x.beginPath();x.roundRect(120,70,272,372,10);x.stroke();x.lineWidth=4;for(let y=130;y<410;y+=34){x.beginPath();x.moveTo(170,y);x.lineTo(360,y);x.stroke()}for(let y=100;y<430;y+=30){x.beginPath();x.arc(140,y,6,0,7);x.stroke()}};
const tablet=x=>{x.lineWidth=8;x.beginPath();x.moveTo(110,440);x.lineTo(110,150);x.quadraticCurveTo(256,40,402,150);x.lineTo(402,440);x.closePath();x.stroke();x.lineWidth=5;for(let y=190;y<420;y+=44)for(let k=0;k<5;k++){const X=150+k*50;x.beginPath();x.moveTo(X,y);x.lineTo(X+16,y+18);x.moveTo(X+16,y);x.lineTo(X+8,y+18);x.stroke()}};
const ear=x=>{x.lineWidth=9;x.beginPath();x.moveTo(300,440);x.bezierCurveTo(220,440,250,350,200,300);x.bezierCurveTo(120,220,160,70,280,70);x.bezierCurveTo(400,70,420,220,340,270);x.stroke();x.lineWidth=7;x.beginPath();x.moveTo(250,300);x.bezierCurveTo(200,240,220,140,280,130);x.bezierCurveTo(340,130,350,200,310,220);x.stroke()};
// the rain of messages: bubbles falling past
const rain=[];for(let k=0;k<26;k++)rain.push([(rnd(k,1)-.5)*1900,(rnd(k,2)-.5)*1300,(rnd(k,3)-.5)*900-150,.6+.7*rnd(k,4)]);
const bub=(k,c,a)=>({s:'icon',draw:bubble,size:170*rain[k][3],at:rain[k].slice(0,3),n:.03,c,a,flow:[0,70+40*rnd(k,5),0],wrap:1700});
const wave=(amp,c,y=0)=>({s:'poly',lines:[Array.from({length:140},(_,k)=>[(k-70)*11,y+Math.sin(k*.33)*amp*Math.sin(k/140*Math.PI)*(.5+.5*Math.sin(k*.071))])],w:5,n:.16,c,a:.6});
FILM({slug:'everybody-texts-but-nobody-reads',tag:'jt01-',key:50,title:'Everybody texts, but nobody fucking reads.',sub:'Text is a broken interface. Voice is older.',
beats:[
 {say:'I know people who send three hundred texts a day and have not fully read a document in years.',bg:'navy',
  show:rain.map((_,k)=>bub(k,['blue','lilac','bone'][k%3],.34)),cam:{d:1200,push:.1},
  words:[{t:'300',on:'three hundred',z:260,y:-40,c:'bone'},{t:'texts a day',on:'texts a day',z:70,y:150,i:1,c:'lilac'}]},
 {say:'You catch the first line, maybe the second, and then you’re done. You reply before you have finished. You agree before you have understood.',bg:'maroon',
  show:[{s:'poly',lines:[[[-380,-200],[380,-200]],[[-380,-140],[300,-140]]],w:9,n:.14,c:'bone',a:.7},{s:'poly',lines:[-80,-20,40,100,160,220].map((y,k)=>[[-380,y],[380-(k%3)*90,y]]),w:9,n:.3,c:'grey',a:.1}],cam:{d:1000,yaw:-.12},
  then:[{on:'You reply',show:[{s:'icon',draw:bubble,size:560,n:.4,c:'rose',a:.5,at:[0,10,0]}],cam:{d:1040,yaw:.1}}],
  words:[{t:'the first line',on:'first line',x:0,y:-290,z:54,i:1,c:'lilac',out:-6},{t:'understood?',on:'understood',y:300,z:90,i:1,c:'rose'}]},
 {say:'We call this communication. It is not.',bg:'maroon',hold:1,
  show:[{s:'text',t:'communication',size:150,n:.5,c:['bone','lilac'],a:.5}],
  then:[{on:'It is not',show:[{s:'field',w:2600,h:1600,d:1800,n:.5,c:['rose','bone'],a:.25}],sw:420}],cam:{d:1120}},
 {say:'The irony is that we built text to persist. A tablet survives. A letter survives.',bg:'army',
  show:[{s:'icon',draw:tablet,size:560,n:.5,c:['gold','bone'],a:.5,depth:40}],cam:{d:1080,yaw:.25,orbit:-.02},
  words:[{t:'built to persist',on:'persist',y:330,z:70,i:1,c:'gold'}]},
 {say:'And then we got smartphones and turned text into a firehose, and now nothing lands.',bg:'navy',
  show:[{s:'icon',draw:phone,size:520,n:.3,c:'bone',a:.55,at:[-520,0,0],tall:{at:[0,-330,0],sc:.7}},{s:'cone',r:420,h:1300,rot:[0,0,-Math.PI/2],at:[250,0,0],n:.5,c:['blue','lilac','bone'],a:.3,flow:[260,0,0],wrap:1900,tall:{rot:[0,0,0],at:[0,330,0],flow:[0,260,0]}}],cam:{d:1200,x:80},
  words:[{t:'nothing lands',on:'nothing lands',x:260,y:330,z:84,i:1,c:'lilac',tall:{x:0,y:560}}]},
 {say:'When I was working night shifts as a security guard, I was already writing the same problem in notebooks: the right information, to the right person, at the right time.',bg:'navy',hold:1,
  show:[{s:'icon',draw:notebook,size:520,n:.4,c:['bone','blue'],a:.5,at:[-470,0,0],rot:[0,.3,-.06],tall:{at:[0,-360,0],sc:.75}},{s:'field',w:2400,h:900,d:1600,at:[0,-500,-600],n:.1,c:'bone',a:.3}],cam:{d:1120,x:60,yaw:-.1},
  words:[{t:'the right information',on:'the right information',x:330,y:-110,z:74,c:'bone',tall:{x:0,y:190}},{t:'to the right person',on:'to the right person',x:330,y:0,z:74,c:'lilac',tall:{x:0,y:300}},{t:'at the right time',on:'at the right time',x:330,y:110,z:74,c:'rose',tall:{x:0,y:410}}]},
 {say:'The problem has never been the information. The problem has always been whether it reaches anyone in the shape they can receive it.',bg:'purple',
  show:[{s:'dot',r:44,n:.1,c:'gold',a:.9,at:[-560,0,0]},{s:'being',h:520,n:.45,c:['bone','lilac'],a:.3,at:[520,0,0]}],cam:{d:1200},
  links:[{a:[-520,0,0],b:[330,-60,0],c:'gold',on:'reaches',bend:-120}],
  tall:1},
 {say:'Voice is older. Voice is how we learned to trust each other before we learned to write.',bg:'maroon',
  show:[wave(150,['rose','gold'],0),wave(90,'lilac',0),{s:'rings',r:520,n:.2,c:'maroon',a:.3}],cam:{d:1120,pit:.08},
  words:[{t:'Voice is older.',on:'Voice is older',y:-300,z:120,c:'bone'}]},
 {say:'A phone call is still the most human interface there is. You do not have to learn it. You do not have to read anything. You just talk.',bg:'navy',hold:1,
  show:[{s:'icon',draw:handset,size:620,n:.5,c:['bone','gold'],a:.5,depth:60,at:[0,-20,0]}],cam:{d:1040,orbit:.03,yaw:-.2},
  words:[{t:'You just talk.',on:'You just talk',y:300,z:110,c:'bone'}]},
 {say:'This month I built a phone line to my own A.I. I can call it. It picks up. We talk.',cap:'This month I built a phone line to my own “AI”. I can call it. It picks up. We talk.',bg:'purple',
  show:[{s:'being',h:480,n:.3,c:['bone','lilac'],a:.3,at:[-560,20,0],tall:{at:[0,-380,0],h:400}},{s:'shell',r:150,n:.2,c:['lilac','blue'],a:.4,at:[560,0,0],spin:.3,tall:{at:[0,400,0]}},{s:'dot',r:30,n:.04,c:'gold',a:.9,at:[560,0,0],tall:{at:[0,400,0]}}],cam:{d:1200},
  links:[{a:[-430,-60,0],b:[400,0,0],c:'gold',on:'I can call it',bend:-150},{a:[400,10,0],b:[-430,-40,0],c:'lilac',on:'We talk',bend:150}],
  pulse:[{on:'It picks up',c:'lilac',r:150,p:[560,0,0]}]},
 {say:'The phone is different. You call, you speak, and the thing on the other end listens before it talks back. Listens first. That is rarer than it should be, in a tool or in a person.',bg:'purple',hold:1.3,
  show:[{s:'tunnel',r:340,l:4400,n:.6,c:['lilac','blue','bone'],a:.4,flow:[0,0,420],wrap:4400},{s:'dot',r:20,n:.03,c:'hot',a:1,at:[0,0,-2200]}],cam:{d:900,push:.02},sw:500,
  words:[{t:'Listens first.',on:'Listens first',z:150,c:'bone'}]},
 {say:'I built the phone line because I needed it. I looked for it, it did not exist.',bg:'army',
  show:[{s:'ring',r:230,w:5,n:.3,c:['green','bone'],a:.4},{s:'field',w:2600,h:1500,d:1500,n:.4,c:['green','bone'],a:.2}],cam:{d:1040,orbit:.02},
  words:[{t:'it did not exist',on:'it did not exist',z:64,i:1,c:'green'}]},
 {say:'The right information, to the right person, at the right time. The person is me. The time is when I am stuck. The phone gets it out.',bg:'maroon',
  show:[{s:'being',pose:0,h:560,n:.44,c:['bone','rose'],a:.32},{s:'dot',r:22,n:.04,c:'gold',a:1,at:[0,-232,60]}],cam:{d:1080,yaw:.2,orbit:-.02},
  then:[{on:'The phone gets it out',show:[{s:'being',pose:0,h:560,n:.4,c:['bone','rose'],a:.32},{s:'rays',r:900,r0:40,n:.4,c:['gold','rose'],a:.3,at:[0,-232,0]}],cam:{d:1160}}]},
 {say:'A phone call. Still the most human thing we have.',bg:'purple',hold:1.6,
  show:[{s:'icon',draw:handset,size:520,n:.4,c:['bone','gold'],a:.5,depth:60,at:[0,-40,0]},{s:'rings',r:640,n:.3,c:['lilac','rose'],a:.26,at:[0,-40,0]}],cam:{d:1120,orbit:.03},
  words:[{t:'Still the most human thing we have.',on:'Still',y:330,z:70,i:1,c:'bone',tall:{t:'Still the most human\nthing we have.',y:520}}]},
]})}
