// "Meta DAX, Two Weeks In" (11 Oct 2026). The spoken words are Jason's own, cut from the post.
// The thread through the pictures is the table: one bowl with steam, and the bowls that come after it.
{
const near=d=>TALL?d*.8:d; // the upright frame has room above and below: come closer
const P2=Math.PI*2,circ=(r,y=0,x=0,z=0,n=40)=>Array.from({length:n+1},(_,k)=>[x+Math.cos(k/n*P2)*r,y,z+Math.sin(k/n*P2)*r]);
// a vessel turned on a wheel: a few hoops and a few ribs. prof = [[radius,height,hoops],...]
const turned=(prof,R,ribs=14)=>{const L=[];for(const[r,y,w]of prof)for(let k=0;k<(w||0);k++)L.push(circ(r*R,y*R));for(let k=0;k<ribs;k++){const a=k/ribs*P2;L.push(prof.map(([r,y])=>[Math.cos(a)*r*R,y*R,Math.sin(a)*r*R]))}return L};
const BOWL=[[1,-.34,3],[.97,-.12,0],[.84,.12,1],[.58,.32,0],[.36,.4,1],[.4,.5,1]];
const CHATTI=[[.78,-.52,3],[.7,-.42,1],[.86,-.26,0],[1,0,1],[.94,.26,0],[.7,.46,1],[.3,.56,1]];
// steam: loose coils that turn, so they seem to climb
const steam=(x,y,z,h,n=.05,a=.3)=>[-1,0,1].map(j=>({s:'poly',lines:[Array.from({length:50},(_,k)=>{const u=k/49,q=u*7+j*2,r=h*(.03+.085*u);return[Math.cos(q)*r,-u*h*(1-.16*Math.abs(j)),Math.sin(q)*r]})],w:7,n:n/3,at:[x+j*h*.24,y,z],c:['bone','lilac'],a,spin:.9}));
const bowl=(x,y,z,R,o={})=>[{s:'poly',lines:turned(BOWL,R),w:3,n:o.n||.22,at:[x,y,z],c:o.c||['gold','ember'],a:o.a||.34,spin:o.spin==null?.12:o.spin},{s:'disc',r:R*.9,w:R*.06,rot:[Math.PI/2,0,0],n:o.m||.1,at:[x,y-R*.2,z],c:o.fill||['ember','maroon','rose'],a:o.b||.2}];
const chatti=(x,y,z,R,n=.24)=>[{s:'poly',lines:turned(CHATTI,R),w:3,n,at:[x,y,z],c:['ember','gold'],a:.34,spin:.12}];
const rice=(x,y,z,R,n=.09)=>[{s:'poly',lines:[circ(R),circ(R),circ(R*.72,R*.05)],w:3,n:n*.4,at:[x,y,z],c:'blue',a:.4},{s:'cone',r:R*.68,h:R*.6,n:n*.6,at:[x,y-R*.28,z],c:'bone',a:.24}];
// string hoppers: flat nests of thread
const hopper=(R,s)=>Array.from({length:15},(_,k)=>{const a=rnd(k,s)*P2,d=R*.42*rnd(k,s+1),r=R*(.3+.28*rnd(k,s+2));return circ(r,(rnd(k,s+3)-.5)*R*.12,Math.cos(a)*d,Math.sin(a)*d,18)});
const hoppers=(x,y,z,R,n=.12)=>[{s:'poly',lines:[circ(R),circ(R)],w:3,n:n*.25,at:[x,y,z],c:'blue',a:.4},...[0,1,2].map(k=>({s:'poly',lines:hopper(R*.8,40+k*9),w:2,n:n*.25,at:[x,y-R*(.12+.2*k),z],c:['bone','gold'],a:.3}))];
const tableTop=(R,y,n=.08)=>({s:'poly',lines:[circ(R,y,0,0,80),circ(R,y,0,0,80),circ(R*.97,y+14,0,0,80)],w:4,n,c:['army','gold'],a:.5});
const feast=(k=1)=>[tableTop(620*k,70*k),...bowl(0,-20*k,90*k,190*k,{n:.17,m:.07}),...steam(0,-60*k,90*k,200*k,.06),...rice(-370*k,50*k,60*k,170*k),...hoppers(370*k,50*k,60*k,170*k),...[{s:'poly',lines:turned(CHATTI,130*k),w:3,n:.12,at:[-210*k,0,-330*k],c:['ember','rose'],a:.3}]];
// drawn on a 512 square
const drop=x=>{x.lineWidth=9;x.beginPath();x.moveTo(256,60);x.bezierCurveTo(300,170,390,240,390,320);x.arc(256,320,134,0,Math.PI);x.bezierCurveTo(122,240,212,170,256,60);x.stroke();x.lineWidth=6;x.beginPath();x.arc(256,320,92,Math.PI*.55,Math.PI*.95);x.stroke()};
const slash=x=>{x.lineWidth=15;x.beginPath();x.moveTo(90,440);x.lineTo(422,72);x.stroke()};
const bird=x=>{x.lineWidth=8;x.beginPath();x.moveTo(330,170);x.bezierCurveTo(330,110,350,80,385,80);x.bezierCurveTo(420,82,428,112,420,136);x.bezierCurveTo(405,200,440,240,410,310);x.bezierCurveTo(370,390,220,400,150,330);x.bezierCurveTo(110,290,90,220,60,150);x.bezierCurveTo(120,150,170,190,215,215);x.bezierCurveTo(265,225,315,215,330,170);x.stroke();x.beginPath();x.moveTo(424,112);x.lineTo(456,124);x.lineTo(420,134);x.moveTo(362,84);x.lineTo(360,56);x.lineTo(380,70);x.lineTo(392,48);x.lineTo(404,84);x.stroke();for(const X of[230,300]){x.beginPath();x.moveTo(X,382);x.lineTo(X,450);x.lineTo(X+30,450);x.moveTo(X,450);x.lineTo(X-16,460);x.stroke()}x.beginPath();x.arc(392,108,4,0,7);x.fill()};
const cuts=x=>{x.lineWidth=9;x.setLineDash([4,20]);for(const[a,b,c,d]of[[212,190,190,395],[318,170,330,400],[100,268,450,282]]){x.beginPath();x.moveTo(a,b);x.lineTo(c,d);x.stroke()}};
const pie=x=>{x.lineWidth=16;x.beginPath();x.arc(256,256,226,0,7);x.stroke();x.beginPath();x.moveTo(256,30);x.lineTo(256,482);x.moveTo(30,256);x.lineTo(482,256);x.stroke();x.globalAlpha=1;for(let r=30;r<215;r+=24){x.lineWidth=6;x.beginPath();x.arc(256,256,r,-Math.PI/2+.08,-.08);x.stroke()}};
const jeep=x=>{x.lineWidth=7;x.beginPath();x.roundRect(76,90,360,310,34);x.stroke();x.beginPath();x.roundRect(150,130,212,270,16);x.stroke();x.beginPath();x.moveTo(60,90);x.lineTo(452,90);x.moveTo(96,60);x.lineTo(416,60);for(const X of[96,176,256,336,416]){x.moveTo(X,60);x.lineTo(X,90)}x.stroke();x.beginPath();x.moveTo(176,400);x.lineTo(176,440);x.lineTo(336,440);x.lineTo(336,400);x.stroke();for(const X of[92,370]){x.beginPath();x.roundRect(X,402,50,64,12);x.stroke()}for(const X of[113,399]){x.beginPath();x.arc(X,330,13,0,7);x.stroke();x.beginPath();x.roundRect(X-15,150,30,100,8);x.stroke()}};
const potFront=x=>{x.lineWidth=7;x.beginPath();x.ellipse(256,120,170,26,0,0,7);x.stroke();x.beginPath();x.moveTo(86,120);x.bezierCurveTo(100,170,20,200,24,290);x.bezierCurveTo(30,420,150,470,256,470);x.bezierCurveTo(362,470,482,420,488,290);x.bezierCurveTo(492,200,412,170,426,120);x.stroke()};
const spoon=x=>{x.lineWidth=12;x.beginPath();x.ellipse(150,330,96,96,0,0,7);x.stroke();x.beginPath();x.moveTo(218,262);x.lineTo(430,60);x.stroke();x.lineWidth=8;x.beginPath();x.moveTo(62,330);x.lineTo(238,330);x.stroke()};
const flame=x=>{x.lineWidth=12;x.beginPath();x.moveTo(256,40);x.bezierCurveTo(290,150,410,210,400,330);x.bezierCurveTo(392,430,320,470,256,470);x.bezierCurveTo(180,470,112,420,112,330);x.bezierCurveTo(112,260,160,230,180,170);x.bezierCurveTo(210,210,210,230,220,250);x.bezierCurveTo(250,190,262,120,256,40);x.stroke()};
const clock=x=>{x.lineWidth=12;x.beginPath();x.arc(256,256,206,0,7);x.stroke();x.beginPath();x.moveTo(256,120);x.lineTo(256,256);x.lineTo(346,310);x.stroke()};
const pin=x=>{x.lineWidth=12;x.beginPath();x.moveTo(256,476);x.bezierCurveTo(220,370,106,300,106,196);x.arc(256,196,150,Math.PI,0);x.bezierCurveTo(406,300,292,370,256,476);x.stroke();x.beginPath();x.arc(256,196,54,0,7);x.stroke()};
const book=x=>{x.lineWidth=7;for(const s of[-1,1]){x.beginPath();x.moveTo(256,150);x.bezierCurveTo(256+s*60,100,256+s*150,100,256+s*226,130);x.lineTo(256+s*226,390);x.bezierCurveTo(256+s*150,360,256+s*60,360,256,410);x.stroke();x.lineWidth=5;for(let k=0;k<5;k++){x.beginPath();x.moveTo(256+s*46,178+k*40);x.bezierCurveTo(256+s*90,154+k*40,256+s*140,150+k*40,256+s*(k%2?150:192),158+k*40);x.stroke()}x.lineWidth=7}x.beginPath();x.moveTo(256,150);x.lineTo(256,410);x.stroke()};
const envelope=x=>{x.lineWidth=7;x.beginPath();x.moveTo(56,210);x.lineTo(56,450);x.lineTo(456,450);x.lineTo(456,210);x.moveTo(56,210);x.lineTo(256,350);x.lineTo(456,210);x.moveTo(56,210);x.lineTo(110,172);x.moveTo(456,210);x.lineTo(402,172);x.stroke();x.beginPath();x.moveTo(110,246);x.lineTo(110,50);x.lineTo(402,50);x.lineTo(402,246);x.stroke()};
const threeLines=x=>{x.lineWidth=13;for(const[y,w]of[[104,212],[158,160],[212,190]]){x.beginPath();x.moveTo(150,y);x.lineTo(150+w,y);x.stroke()}};
const half=s=>x=>{x.lineWidth=8;const c=[[256,150],[226,200],[284,250],[232,310],[270,360],[250,416]];x.beginPath();x.moveTo(256+s*210,150);x.lineTo(256,150);for(const[a,b]of c)x.lineTo(a,b);x.lineTo(256+s*70,416);x.bezierCurveTo(256+s*150,390,256+s*210,270,256+s*210,150);x.stroke()};
const cap=x=>{x.lineWidth=10;x.beginPath();x.moveTo(256,120);x.lineTo(476,220);x.lineTo(256,320);x.lineTo(36,220);x.closePath();x.stroke();x.beginPath();x.moveTo(130,268);x.lineTo(130,370);x.bezierCurveTo(200,424,312,424,382,370);x.lineTo(382,268);x.moveTo(430,242);x.lineTo(430,390);x.stroke()};
const five=x=>{x.lineWidth=8;x.beginPath();x.arc(256,256,226,0,7);x.stroke();x.lineWidth=6;for(let k=0;k<12;k++){const a=k/12*P2;x.beginPath();x.moveTo(256+Math.cos(a)*200,256+Math.sin(a)*200);x.lineTo(256+Math.cos(a)*216,256+Math.sin(a)*216);x.stroke()}};
const wedge=x=>{x.beginPath();x.moveTo(256,256);x.arc(256,256,186,-Math.PI/2,-Math.PI/3);x.closePath();x.fill()};
// the island, traced from longitudes and latitudes; the northern peninsula apart from the rest
const LL=(a,k=150)=>a.map(([x,y])=>[(x-80.75)*k,-(y-7.9)*k]);
const north=LL([[80.55,9.42],[80.2,9.83],[79.95,9.8],[79.7,9.68],[79.95,9.56],[80.15,9.42]]),isle=LL([[80.15,9.42],[80.05,9],[79.92,8.6],[79.75,8.2],[79.8,7.6],[79.85,7],[79.95,6.6],[80.2,6.05],[80.6,5.93],[81.3,6.3],[81.8,6.9],[81.85,7.4],[81.6,7.95],[81.2,8.57],[80.9,9],[80.55,9.42]]);
const GR=340,geo=(la,lo)=>{const a=la*Math.PI/180,b=lo*Math.PI/180;return[Math.cos(a)*Math.cos(b)*GR,-Math.sin(a)*GR,Math.cos(a)*Math.sin(b)*GR]},TOR=geo(43.7,165),JAF=geo(9.7,20);
// chairs round a table, doors round a room
const place=(L,a,R)=>L.map(l=>l.map(([x,y,z])=>{const Z=z+R;return[x*Math.cos(a)+Z*Math.sin(a),y,-x*Math.sin(a)+Z*Math.cos(a)]}));
const chair=(a,R)=>{const s=62,q=[[-s,0,-s],[s,0,-s],[s,0,s],[-s,0,s],[-s,0,-s]];return place([q,q,...[[-s,-s],[s,-s],[s,s],[-s,s]].map(([x,z])=>[[x,0,z],[x,125,z]]),[[-s,0,s],[-s,-165,s+16],[s,-165,s+16],[s,0,s]],[[-s,-95,s+9],[s,-95,s+9]]],a,R)};
const DN=['Parent','Tutor','Teacher','Trainer','Researcher'],DX=TALL?250:310;
const door=k=>{const w=TALL?82:98,h=185,x=(k-2)*DX,z=-90*Math.abs(k-2)*-1-60,a=.95;const f=[[x-w,h,z],[x-w,-h,z],[x+w,-h,z],[x+w,h,z]];const e=[x-w+2*w*Math.cos(a),z+2*w*Math.sin(a)];return[f,f,[[x-w,-h,z],[e[0],-h,e[1]],[e[0],h,e[1]],[x-w,h,z]]]};
// (rays, rings and stairs are drawn here because in the engine their own count and the share of points are both called n)
const rays=(k,r0,r1)=>Array.from({length:k},(_,j)=>{const a=(j+.5)/k*P2;return[[Math.cos(a)*r0,Math.sin(a)*r0],[Math.cos(a)*r1,Math.sin(a)*r1]]});
const rings=(k,r)=>Array.from({length:k},(_,j)=>circ((j+1)/k*r,0,0,0,70));
const steps=(k,w,h,d)=>{const L=[],e=[-d,d].map(()=>[]);for(let j=0;j<k;j++)[-d,d].forEach((z,q)=>e[q].push([(j-k/2)*w,(k/2-j)*h,z],[(j+1-k/2)*w,(k/2-j)*h,z],[(j+1-k/2)*w,(k/2-j-1)*h,z]));for(let i=0;i<e[0].length;i++)L.push([e[0][i],e[1][i]]);return[...e,...L]};
const row=(k,n,dx)=>[(k-(n-1)/2)*dx,0,0];
FILM({slug:'post-metadax-two-weeks',tag:'jt09-',key:50,major:true,title:'Meta DAX, Two Weeks In',sub:'One Dish, Its Story, and the One You Send Me Next',
beats:[
 {say:'My mother’s Jaffna chicken curry, built by the open Meta DAX recipe from an eight-line brief into a three D kitchen, Tamil and English on one click.',cap:'My mother’s Jaffna chicken curry, built by the open Meta DAX recipe from an eight-line brief into a 3D kitchen, Tamil and English on one click.',bg:'maroon',mood:'warm',
  show:[...bowl(0,120,0,330,{n:.32,m:.16}),...steam(0,0,0,420,.14)],cam:{d:near(1080),pit:-.3,orbit:.03},
  then:[{on:'open Meta DAX',show:[{s:'poly',lines:Array.from({length:8},(_,k)=>[[-360,-245+k*70],[360-[0,120,40,200,70,150,20,260][k],-245+k*70]]),w:9,n:.5,c:['bone','gold'],a:.34}],cam:{d:near(1060),yaw:-.15}},
        {on:'into a three',show:feast(1),cam:{d:1080,y:-70,pit:-.42,orbit:.05}}],
  words:[{t:'Tamil and English',on:'Tamil and English',y:-395,z:92,i:1,c:'gold',tall:{y:-500}}]},
 {say:'Where it comes from. The market and the map: the dry northern peninsula, and the line from Jaffna to Toronto.',bg:'army',
  show:[{s:'poly',lines:[isle],w:7,n:.24,c:['green','bone'],a:.4,at:[0,10,0]},{s:'poly',lines:[north,north],w:8,n:.2,c:['gold','hot'],a:.42,at:[0,10,0]}],cam:{d:near(1040),yaw:.14},
  then:[{on:'the line from',bg:'navy',show:[{s:'globe',r:GR,n:.55,c:['blue','lilac'],a:.24},{s:'dot',r:20,n:.03,c:'gold',a:.8,at:JAF},{s:'dot',r:20,n:.03,c:'rose',a:.8,at:TOR}],cam:{d:near(1130),y:-60,pit:-.12}}],
  words:[{t:'the dry northern\npeninsula',on:'the dry northern',x:430,y:-250,z:70,i:1,c:'gold',out:-3.4,tall:{x:0,y:-500}}],
  labels:[{t:'Jaffna',p:TALL?[JAF[0]+20,JAF[1]+85,JAF[2]]:[JAF[0]+110,JAF[1]+20,JAF[2]],on:'Jaffna to',c:'gold',z:42},{t:'Toronto',p:TALL?[TOR[0]-20,TOR[1]-85,TOR[2]]:[TOR[0]-140,TOR[1]-10,TOR[2]],on:'Toronto',c:'rose',z:42}],
  links:[{a:JAF,b:TOR,c:'gold',on:'Jaffna to',bend:-330}]},
 {say:'How to make it. The clay chatti on the fire: the fractions inside the cut bird, and the one rule no recipe writes down. No water.',bg:'maroon',hold:1.3,
  show:[...chatti(0,-40,0,290,.32),...steam(0,-170,0,200,.08),...[-2,-1,0,1,2].map(k=>({s:'icon',draw:flame,size:150+30*((k+2)%2),at:[k*105,225,40-Math.abs(k)*30],n:.06,c:['ember','rose'],a:.3}))],cam:{d:near(1080),pit:-.2,orbit:.03},
  then:[{on:'the fractions',show:[{s:'icon',draw:bird,size:680,n:.34,c:['bone','gold'],a:.34},{s:'icon',draw:cuts,size:680,n:.12,c:'rose',a:.6,at:[0,0,20]}],cam:{d:near(1040),yaw:-.12}},
        {on:'the one rule',bg:'navy',show:[{s:'icon',draw:drop,size:560,n:.34,c:['blue','bone'],a:.34,at:[0,-50,0]},{s:'icon',draw:slash,size:660,n:.12,c:'rose',a:.4,at:[0,-50,30]}],cam:{d:near(1060)}}],
  words:[{t:'No water.',on:'No water',y:320,z:130,c:'bone',tall:{y:430}}]},
 {say:'What it means. The table: the words the family uses.',bg:'army',
  show:feast(1.12),cam:{d:1150,y:-60,pit:-.6,orbit:.07,yaw:-.2},
  words:[{t:'the words the family uses',on:'the words',y:-425,z:78,i:1,c:'bone',tall:{y:-560,z:84}}]},
 {say:'Every family has a dish that only one person makes properly. Inside it is a whole lesson: the measuring and the ratios, the heat and the time, the one step that matters, and the story of where it comes from.',bg:'navy',mood:'rise',
  show:(()=>{const s=[];const c=TALL?3:7,r=TALL?5:3;for(let j=0;j<r;j++)for(let i=0;i<c;i++){const m=i==(c>>1)&&j==(r>>1);s.push({s:'poly',lines:turned(BOWL,m?110:74,10),w:2,n:m?.09:.03,at:[(i-(c-1)/2)*(TALL?330:260),(j-(r-1)/2)*(TALL?235:250),m?60:-60],c:m?['gold','hot']:['blue','lilac'],a:m?.5:.16})}return[...s,...steam(0,-30,60,150,.03)]})(),cam:{d:1100,pit:-.3},
  then:[{on:'Inside it',bg:'purple',show:[...bowl(0,180,0,400,{n:.24,m:.04,b:.12}),{s:'galaxy',r:370,arms:3,n:.42,at:[0,-40,0],c:['gold','rose','lilac','bone'],a:.4,spin:.25}],cam:{d:1080,y:20,pit:-.45,push:.12}},
        {on:'and the ratios',show:[spoon,flame,clock,pin].map((d,k)=>({s:'icon',draw:d,size:TALL?300:320,at:TALL?[(k%2?1:-1)*220,(k>1?1:-1)*220,0]:row(k,4,400),n:.15,c:[['gold','bone'],['ember','rose'],['blue','bone'],['green','bone']][k],a:.32})),cam:{d:near(1090),yaw:.1}}],
  words:[{t:'a whole lesson',on:'a whole lesson',y:-335,z:96,i:1,c:'gold',tall:{y:-530}}]},
 {say:'A lesson on fractions is the same lesson whether it is played in a football stadium, a kitchen, or the back of a jeepney. Same lesson, any skin, built for one person.',bg:'navy',hold:1,
  show:[{s:'icon',draw:pie,size:480,n:.4,c:['gold','bone'],a:.3}],cam:{d:near(1050)},
  then:[{on:'whether it is',bg:'army',show:[{s:'icon',draw:pie,size:270,n:.2,c:['gold','bone'],a:.3,at:[0,-20,0]},{s:'poly',lines:Array.from({length:8},(_,k)=>circ(330+k*48,150-k*34,0,0,70)).map(l=>l.map(([x,y,z])=>[x,y,z*.8])),w:4,n:.52,c:['green','bone'],a:.4}],cam:{d:1300,pit:-.4,orbit:.04}},
        {on:'a kitchen',bg:'maroon',show:(()=>{const p=TALL?[[0,-290],[0,290]]:[[-430,0],[430,0]],k=TALL?.8:1;return[...p.map(([x,y],j)=>({s:'icon',draw:pie,size:240*k,n:.13,c:['gold','bone'],a:.3,at:[x,y+(j?14:45)*k,30]})),{s:'icon',draw:potFront,size:600*k,n:.22,c:['ember','rose'],a:.34,at:[...p[0],0]},...steam(p[0][0],p[0][1]-200*k,0,140*k,.04),{s:'icon',draw:jeep,size:680*k,n:.28,c:['lilac','blue'],a:.34,at:[...p[1],0]}]})(),cam:{d:1090,yaw:.08}},
        {on:'Same lesson, any',show:[{s:'icon',draw:pie,size:330,n:.3,c:['gold','bone'],a:.3,at:[0,-70,0]},{s:'poly',lines:rays(36,200,250),w:4,n:.2,c:['gold','lilac'],a:.24,at:[0,-70,-20]}],cam:{d:near(1080)}}],
  words:[{t:'Same lesson, any skin,\nbuilt for one person.',on:'Same lesson, any',y:275,z:88,c:'bone',tall:{y:330,z:100}}]},
 {say:'The whole recipe is open. Free to read, fork and run. A recipe, never a product.',bg:'army',
  show:[{s:'icon',draw:book,size:760,n:.42,c:['bone','gold'],a:.34,at:[0,60,0],depth:30},{s:'poly',lines:rays(48,380,900),w:4,n:.2,c:['gold','green'],a:.26,at:[0,40,-80]}],cam:{d:1080,yaw:.14,pit:-.1},
  then:[{on:'fork and run',show:[{s:'icon',draw:book,size:520,n:.24,c:['bone','gold'],a:.32,at:[0,230,0]},{s:'tree',h:620,depth:7,n:.5,c:['green','gold'],a:.26,at:[0,-120,0]}],cam:{d:near(1180),orbit:.05,y:-10}}],
  words:[{t:'never a product',on:'never a product',x:610,y:-60,z:84,i:1,c:'gold',tall:{x:0,y:530}}]},
 {say:'One honest note. Making your own package is the part still being refined.',bg:'navy',mood:'still',hold:1.4,
  show:[{s:'poly',lines:[...[-1,1].flatMap(s=>{const L=[];for(const z of[-60,60])L.push([[s*820,120,z],[s*230,120,z]]);for(let k=0;k<9;k++)L.push([[s*(250+k*70),120,-60],[s*(250+k*70),120,60]]);for(const X of[300,560,800])for(const z of[-60,60])L.push([[s*X,120,z],[s*X,380,z]]);return L})],w:4,n:.46,c:['bone','blue'],a:.4,tall:{sc:.72}},{s:'field',w:380,h:900,d:300,at:[0,100,0],n:.06,c:'grey',a:.3,flow:[0,60,0],wrap:900}],cam:{d:1130,yaw:.2,pit:-.22,orbit:-.015},
  links:[-50,0,50].map(z=>({a:[TALL?-165:-230,TALL?86:120,z],b:[TALL?165:230,TALL?86:120,z],c:'gold',on:'refined',bend:-70})),
  words:[{t:'still being refined',on:'still being refined',y:-230,z:92,i:1,c:'lilac',tall:{y:-330}}]},
 {say:'Meta DAX is one system with many seats. Pull up the one that is yours.',bg:'maroon',mood:'warm',
  show:[{s:'poly',lines:[0,1,2,3,4,5,6,7].flatMap(k=>chair(k/8*P2+.2,430)),w:3,n:.5,c:['bone','blue','lilac'],a:.4,at:[0,60,0],spin:.05},tableTop(290,30,.09),...bowl(0,-20,0,110,{n:.09,m:.05}),...steam(0,-60,0,200,.05)],cam:{d:1180,y:20,pit:-.5},
  then:[{on:'Pull up the one',show:[{s:'poly',lines:chair(.45,0).map(l=>l.map(([x,y,z])=>[x*2,y*2,z*2])),w:6,n:.44,c:['gold','hot'],a:.36,at:[TALL?0:-330,60,60]},{s:'poly',lines:[circ(430,0,0,0,80),circ(430,0,0,0,80),circ(415,16,0,0,80)],w:4,n:.12,c:['army','gold'],a:.4,at:[TALL?0:400,30,-380]}],cam:{d:1080,pit:-.24,orbit:.05,yaw:-.1}}],
  words:[{t:'many seats',on:'many seats',y:-345,z:96,i:1,c:'bone',out:-2.6,tall:{y:-520}},{t:'yours',on:'yours',x:380,y:-260,z:160,i:1,c:'gold',tall:{x:0,y:-470}}]},
 {say:'None of these is the way in. They are doors onto one room.',bg:'purple',
  show:[...DN.map((_,k)=>({s:'poly',lines:door(k),w:4,n:.11,c:[['rose','bone'],['gold','bone'],['green','bone'],['blue','bone'],['lilac','bone']][k],a:.36,at:[0,-20,0]})),{s:'ball',r:120,n:.1,c:['hot','gold'],a:.2,at:[0,0,-900]},{s:'field',w:1700,h:380,d:700,n:.12,at:[0,0,-600],c:'gold',a:.2}],cam:{d:1130,pit:-.1,orbit:.02},
  labels:DN.map((t,k)=>({t,p:[(k-2)*DX,262,90*Math.abs(k-2)-60],on:.4+k*.25,c:'bone',z:TALL?30:38})),
  words:[{t:'doors onto one room',on:'doors onto',y:-350,z:96,i:1,c:'gold',tall:{y:-430}}]},
 {say:'Send me a scenario. A dish or any subject, a learner, a guide, three lines. The first ten get built in the open.',bg:'maroon',mood:'hit',hold:1,
  show:[{s:'icon',draw:envelope,size:680,n:.36,c:['bone','rose'],a:.34,at:[0,10,0]},{s:'icon',draw:threeLines,size:680,n:.14,c:['gold','hot'],a:.4,at:[0,10,20]}],cam:{d:near(1070),yaw:-.16,orbit:.03},
  then:[{on:'The first ten',bg:'navy',show:Array.from({length:10},(_,k)=>k).flatMap(k=>{const c=TALL?2:5,x=(k%c-(c-1)/2)*(TALL?430:330),y=((k/c|0)-(10/c-1)/2)*(TALL?235:290)+60;return[{s:'poly',lines:turned(BOWL,TALL?92:105,10),w:3,n:.05,at:[x,y,0],c:[['gold','ember'],['rose','bone'],['green','bone'],['blue','bone'],['lilac','bone']][k%5],a:.34,spin:.2},...steam(x,y-40,0,TALL?80:120,.018,.3)]}),cam:{d:1090,pit:-.26}}],
  words:[{t:'Send me a scenario.',on:'Send me',y:-335,z:96,c:'gold',out:-3.6,tall:{y:-430}},{t:'the first ten',on:'The first ten',y:-345,z:84,i:1,c:'bone',tall:{y:-580}}]},
 {say:'Open one showcase and tell me what broke. Not what you liked, what broke.',bg:'purple',
  show:[...bowl(0,80,0,330,{n:.34,m:.14,c:['bone','lilac'],fill:['lilac','purple']})],cam:{d:near(1080),pit:-.25},
  then:[{on:'what broke. Not',sw:480,show:[{s:'icon',key:'L',draw:half(-1),size:640,n:.24,c:['bone','lilac'],a:.36,at:[-70,20,0],rot:[0,.2,-.13]},{s:'icon',key:'R',draw:half(1),size:640,n:.24,c:['bone','lilac'],a:.36,at:[70,20,0],rot:[0,-.2,.13]},{s:'field',w:900,h:700,d:700,n:.1,c:['rose','ember'],a:.4}],cam:{d:near(1080)}}],
  words:[{t:'what broke',on:'what broke. Not',y:-300,z:120,c:'rose',tall:{y:-420}}]},
 {say:'Take a person who can communicate, and get them to the equivalent of a master’s degree from an Ivy League university, on five minutes of connectivity a day.',bg:'navy',mood:'hit',hold:1.1,
  show:[{s:'being',h:600,n:.42,c:['bone','gold'],a:.28},{s:'poly',lines:rings(5,800),rot:[Math.PI/2,0,0],w:4,n:.24,c:['blue','lilac'],a:.24,at:[0,-150,-60]}],cam:{d:1100,orbit:.03},
  then:[{on:'the equivalent',show:[{s:'poly',lines:steps(9,TALL?92:128,TALL?84:62,70),w:4,n:.42,c:['blue','lilac','bone'],a:.4,at:[0,60,0]},{s:'icon',draw:cap,size:300,n:.2,c:['gold','hot'],a:.36,at:TALL?[370,-430,0]:[510,-345,0]},{s:'being',h:230,n:.12,c:'bone',a:.22,at:TALL?[-540,385,0]:[-700,225,0]}],cam:{d:1190,yaw:.16,orbit:-.03}},
        {on:'on five minutes',bg:'maroon',show:[{s:'icon',draw:five,size:620,n:.34,c:['bone','lilac'],a:.34,at:[0,-50,0]},{s:'icon',draw:wedge,size:620,n:.12,c:['gold','hot'],a:.34,at:[0,-50,20]}],cam:{d:near(1080)}}],
  words:[{t:'five minutes a day',on:'five minutes',y:325,z:96,i:1,c:'gold',tall:{y:420}}]},
 {say:'It only has to work in theory for the design to be worth holding.',bg:'purple',mood:'warm',hold:1.6,
  show:[...bowl(0,140,0,310,{n:.28,m:.12}),...steam(0,40,0,260,.12),{s:'poly',lines:rings(6,900),w:4,n:.22,at:[0,265,0],c:['lilac','gold'],a:.3}],cam:{d:near(1090),pit:-.32,orbit:.04},
  words:[{t:'worth holding',on:'worth holding',y:-335,z:110,i:1,c:'bone',tall:{y:-470}}]},
]})}
