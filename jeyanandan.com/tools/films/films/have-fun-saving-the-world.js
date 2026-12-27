// "Have Fun Saving the World" (2 Oct 2026). The spoken words are Jason's own, cut from the post.
{
const L=(x,...p)=>{x.beginPath();p.forEach(([a,b],i)=>i?x.lineTo(a,b):x.moveTo(a,b));x.stroke()};
const O=(x,a,b,r)=>{x.beginPath();x.arc(a,b,r,0,7);x.stroke()};
const wheel=x=>{x.lineWidth=11;O(x,256,236,190);x.lineWidth=6;O(x,256,236,164);O(x,256,236,30);for(let k=0;k<8;k++){const a=k*Math.PI/4+.2;L(x,[256+30*Math.cos(a),236+30*Math.sin(a)],[256+164*Math.cos(a),236+164*Math.sin(a)])}x.lineWidth=8;L(x,[20,432],[492,432]);L(x,[350,432],[450,432],[430,330],[350,432])};
// a man on his knees, one arm down in the mud to the shoulder
const kneel=x=>{x.lineWidth=9;O(x,196,190,36);x.beginPath();x.moveTo(222,222);x.bezierCurveTo(290,205,350,240,372,320);x.stroke();L(x,[372,320],[300,390],[440,390]);L(x,[222,222],[214,300],[205,392]);L(x,[236,250],[280,320],[276,390])};
const can=x=>{x.lineWidth=16;x.beginPath();x.ellipse(256,120,120,42,0,0,7);x.stroke();L(x,[136,120],[136,390]);L(x,[376,120],[376,390]);x.beginPath();x.ellipse(256,390,120,42,0,0,Math.PI);x.stroke();L(x,[136,210],[376,210]);L(x,[136,310],[376,310])};
// a web page with three checked lines, and a glass held over it
const page=x=>{x.lineWidth=7;x.beginPath();x.roundRect(40,60,400,350,18);x.stroke();L(x,[40,118],[440,118]);for(const X of[68,94,120]){x.beginPath();x.arc(X,89,7,0,7);x.fill()}for(const y of[175,250,325]){x.lineWidth=9;L(x,[78,y],[94,y+17],[124,y-18]);x.lineWidth=6;L(x,[156,y],[y==175?390:260,y])}
 x.save();x.globalCompositeOperation='destination-out';x.beginPath();x.arc(352,298,78,0,7);x.fill();x.restore();x.lineWidth=10;O(x,352,298,78);x.lineWidth=20;L(x,[410,356],[480,430]);x.lineWidth=12;L(x,[315,298],[343,328],[392,268])};
const crack=x=>{x.lineWidth=6;L(x,[0,60],[110,100],[200,40],[330,90],[430,30],[512,80]);L(x,[110,100],[90,230],[190,290],[300,220],[330,90]);L(x,[300,220],[420,260],[512,200]);L(x,[90,230],[0,270]);L(x,[190,290],[170,420],[60,460],[0,420]);L(x,[170,420],[290,480],[400,400],[420,260]);L(x,[400,400],[512,440]);L(x,[290,480],[290,512]);L(x,[60,460],[50,512])};
// two people in long clothes, from a distance; she carries a bundle
const robe=(x,X,h,w)=>{const y=440;x.lineWidth=8;O(x,X,y-h,30);x.beginPath();x.moveTo(X-16,y-h+34);x.bezierCurveTo(X-w,y-h+90,X-w,y-120,X-w-12,y);x.lineTo(X+w+12,y);x.bezierCurveTo(X+w,y-120,X+w,y-h+90,X+16,y-h+34);x.stroke()};
const parents=x=>{robe(x,165,340,50);robe(x,350,310,50)};
const bundle=x=>{x.save();x.translate(256,256);x.rotate(1.05);x.lineWidth=15;x.beginPath();x.moveTo(0,220);x.bezierCurveTo(-120,120,-130,-60,-100,-130);x.bezierCurveTo(-70,-230,70,-230,100,-130);x.bezierCurveTo(130,-60,120,120,0,220);x.stroke();O(x,0,-120,58);L(x,[-104,-50],[62,130]);L(x,[104,-50],[-20,84]);x.restore()};
// two bowed heads, close together, eyes down
const faces=x=>{x.lineWidth=8;const f=(s,X,Y)=>{x.save();x.translate(X,Y);x.scale(s,1);x.rotate(.3);x.beginPath();x.ellipse(0,0,70,94,0,0,7);x.stroke();x.beginPath();x.moveTo(-64,150);x.bezierCurveTo(-130,60,-110,-130,0,-126);x.bezierCurveTo(60,-126,86,-80,80,-40);x.stroke();x.lineWidth=7;for(const e of[-6,42]){x.beginPath();x.arc(e,-8,15,.25,Math.PI-.25);x.stroke()}L(x,[24,2],[34,28],[20,32]);L(x,[2,58],[34,56]);x.lineWidth=8;x.restore()};f(1,140,200);f(-1,372,220);x.beginPath();x.moveTo(24,470);x.bezierCurveTo(30,380,60,350,100,330);x.stroke();x.beginPath();x.moveTo(488,470);x.bezierCurveTo(482,390,456,366,420,346);x.stroke()};
const tv=x=>{x.lineWidth=14;x.beginPath();x.roundRect(40,110,432,300,34);x.stroke();x.lineWidth=10;L(x,[180,30],[256,108],[340,20]);L(x,[150,412],[130,460]);L(x,[362,412],[382,460]);x.lineWidth=9;L(x,[110,330],[190,240],[250,300],[320,200],[400,330])};
const hand=x=>{x.lineWidth=9;x.beginPath();x.moveTo(30,330);x.bezierCurveTo(90,300,130,300,180,330);x.lineTo(290,330);x.bezierCurveTo(330,332,330,374,290,376);x.lineTo(210,376);x.stroke();x.beginPath();x.moveTo(318,346);x.lineTo(430,286);x.bezierCurveTo(470,270,492,304,462,326);x.lineTo(330,424);x.bezierCurveTo(300,442,270,440,240,438);x.lineTo(130,430);x.lineTo(30,460);x.stroke()};
const cursor=x=>{x.lineWidth=12;x.lineJoin='round';L(x,[150,60],[150,400],[232,322],[290,452],[346,428],[290,302],[400,296],[150,60])};
const chest=x=>{x.lineWidth=9;L(x,[70,250],[442,250],[442,440],[70,440],[70,250]);x.beginPath();x.moveTo(70,214);x.bezierCurveTo(60,90,140,70,190,66);x.lineTo(420,40);x.bezierCurveTo(480,60,470,150,442,172);x.lineTo(70,214);x.stroke();x.beginPath();x.roundRect(226,230,60,72,10);x.stroke();O(x,256,262,8);x.lineWidth=6;L(x,[130,250],[130,440]);L(x,[382,250],[382,440])};
const city=x=>{x.lineWidth=6;L(x,[0,420],[30,420],[30,300],[90,300],[90,420],[110,420],[110,210],[170,210],[170,420],[190,420]);x.beginPath();x.moveTo(196,420);x.bezierCurveTo(236,320,180,250,216,130);x.lineTo(262,130);x.bezierCurveTo(300,230,236,320,270,420);x.stroke();x.beginPath();x.moveTo(286,420);x.bezierCurveTo(260,330,330,270,296,180);x.lineTo(338,180);x.bezierCurveTo(376,280,310,330,346,420);x.stroke();L(x,[362,420],[362,260],[420,260],[420,420],[436,420],[436,330],[486,330],[486,420],[512,420]);for(const[a,b]of[[60,340],[60,380],[140,250],[140,300],[140,350],[391,300],[391,350],[461,370]])L(x,[a-9,b],[a+9,b])};
const clue=x=>{x.lineWidth=8;L(x,[110,90],[400,90]);L(x,[110,90],[110,390]);L(x,[400,90],[400,390]);x.beginPath();x.ellipse(110,64,34,26,0,0,7);x.stroke();L(x,[110,38],[400,38]);x.beginPath();x.ellipse(400,64,34,26,0,0,7);x.stroke();x.beginPath();x.ellipse(110,416,34,26,0,0,7);x.stroke();L(x,[110,442],[400,442]);x.beginPath();x.ellipse(400,416,34,26,0,0,7);x.stroke();
 x.beginPath();x.arc(255,260,92,0,Math.PI);x.closePath();x.stroke();L(x,[215,352],[295,352]);for(const X of[215,255,295]){x.beginPath();x.moveTo(X,232);x.bezierCurveTo(X-22,205,X+22,185,X,150);x.stroke()}};
// a man in a long coat walking into the wind, a litter picker in one hand and a bag in the other
const walker=x=>{x.lineWidth=9;O(x,276,84,36);L(x,[262,124],[206,300],[316,318],[300,124],[262,124]);L(x,[232,306],[196,390],[150,462],[118,458]);L(x,[284,316],[318,392],[322,468],[358,468]);L(x,[294,160],[346,216],[388,226]);x.lineWidth=7;L(x,[378,206],[446,440]);L(x,[446,440],[432,470]);L(x,[446,440],[466,464]);x.lineWidth=9;L(x,[262,150],[206,206],[176,262]);x.lineWidth=7;x.beginPath();x.moveTo(176,262);x.bezierCurveTo(90,300,60,420,120,424);x.bezierCurveTo(200,428,214,330,176,262);x.stroke()};
const snow=(n,z,v)=>({s:'field',w:2600,h:1700,d:z,n,c:['bone','white','blue'],a:.5,flow:[-v,v*.75,0],wrap:2600,big:1.7});
const seat=(k,N,R)=>{const a=k/N*TAU+.3;return[Math.cos(a)*R,60,Math.sin(a)*R*.8]};
const sit=(k,c,a,n,o={})=>({s:'being',pose:0,h:270,n,c,a,at:seat(k,7,460),tall:{at:seat(k,7,330),h:230},...o});
const loop=(k,a)=>({s:'hoop',r:62,w:4,n:.025,c:'grey',a,at:[seat(k,7,460)[0],200,seat(k,7,460)[2]],tall:{at:[seat(k,7,330)[0],180,seat(k,7,330)[2]]}});
const gold=(k,o={})=>({s:'ring',r:46+20*rnd(k,41),w:9,n:.032,c:'gold',a:.36,spin:.8+rnd(k,44),rot:[.5*rnd(k,42),1.2*rnd(k,43),0],...o});
const RAYS=[...Array(14)].map((_,k)=>{const a=k/14*TAU,c=Math.cos(a),q=Math.sin(a);return[[c*90,q*90],[c*(k%2?135:170),q*(k%2?135:170)]]});
const ORB=[...Array(9)].map((_,k)=>gold(k,{at:[Math.cos(k/9*TAU)*560,70+Math.sin(k/9*TAU)*130,Math.sin(k/9*TAU)*560],tall:{at:[Math.cos(k/9*TAU)*400,70+Math.sin(k/9*TAU)*150,Math.sin(k/9*TAU)*400]}}));
FILM({slug:'have-fun-saving-the-world',tag:'jt07-',key:53,major:true,title:'Have Fun Saving the World',sub:'An Epic Failure, and the Shape I Keep Building',
beats:[
 {say:'It was an epic failure. It never got rolling.',hold:1.2,bg:'maroon',
  show:[{s:'icon',draw:wheel,size:680,n:.5,c:['bone','rose'],a:.5,depth:50,at:[0,20,0]}],cam:{d:1080,yaw:.22,orbit:-.02},
  words:[{t:'an epic failure',on:'an epic failure',y:-330,z:96,i:1,c:'rose',tall:{y:-430}}]},
 {say:'An earthquake off Sumatra sent a tsunami across the Indian Ocean.',bg:'navy',mood:'hit',
  show:[{s:'globe',r:340,n:.5,c:['blue','bone'],a:.4,spin:.12},{s:'dot',r:16,n:.03,c:'hot',a:1,at:[60,20,350]}],cam:{d:1080},
  pulse:[{on:'earthquake',c:'rose',r:30,p:[60,20,350]},{on:'off Sumatra',c:'rose',r:60,p:[60,20,350]}],
  then:[{on:'sent a tsunami',sw:420,show:[{s:'wave',w:3000,d:1700,amp:80,rows:24,n:.8,c:['blue','lilac','bone'],a:.4,flow:[0,0,160],wrap:3000}],cam:{d:1000,y:-60,pit:.42}}]},
 {say:'I saw a photograph of a man standing in a field of mud with his arm buried, feeling for cans of food. That was the end of it being about me.',bg:'army',hold:1.4,
  show:[{s:'icon',draw:kneel,size:640,n:.3,c:'bone',a:.55,at:[0,-20,0]},{s:'wave',w:2200,d:700,amp:9,rows:20,n:.3,c:['army','ember'],a:.4,at:[0,150,0]},{s:'poly',lines:[[[-64,150],[-105,215],[-165,262]]],w:9,n:.05,c:'bone',a:.45},...[[-225,290],[110,310],[330,250]].map(([a,b],k)=>({s:'icon',draw:can,size:110,n:.035,c:'gold',a:.42,at:[a,b,40],rot:[0,0,.5-k*.6]}))],cam:{d:1080,y:20,yaw:.12},
  then:[{on:'That was the end',show:[{s:'globe',r:900,n:.55,c:['blue','bone','rose'],a:.3,at:[0,740,-300],spin:.04},{s:'being',h:130,n:.1,c:'bone',a:.28,at:[0,-190,-100]}],cam:{d:1150}}],
  words:[{t:'the end of it\nbeing about me',on:'the end of it',y:130,z:92,i:1,c:'bone',tall:{y:200}}]},
 {say:'So I built All Charities dot org, so that someone deciding where to give could decide on evidence instead of on advertising.',cap:'So I built AllCharities.org, so that someone deciding where to give could decide on evidence instead of on advertising.',bg:'navy',
  show:[{s:'icon',draw:page,size:680,n:.55,c:['bone','blue','lilac'],a:.5,depth:30,at:[-340,10,0],tall:{at:[0,-160,0]}}],cam:{d:1080,yaw:.16,orbit:-.02},
  words:[{t:'evidence',on:'evidence',x:440,y:-50,z:140,c:'gold',tall:{x:0,y:280}},{t:'instead of on advertising',on:'instead',x:440,y:70,z:62,i:1,c:'grey',tall:{x:0,y:390}}]},
 {say:'In 2011 the rains failed across the Horn of Africa. The report told the story: a father and a mother who had walked for a week through the drought to reach a hospital with their baby.',bg:'maroon',
  show:[{s:'icon',draw:crack,size:2300,rot:[1.25,0,0],n:.45,c:['ember','gold'],a:.5,at:[0,250,-300]},{s:'disc',r:130,n:.16,c:['hot','ember'],a:.24,at:[0,-190,-500]},{s:'ring',r:200,w:8,n:.05,c:'ember',a:.25,at:[0,-190,-520]}],cam:{d:1050,y:0,push:.12},
  then:[{on:'The report',show:[{s:'icon',draw:parents,size:560,n:.36,c:['bone','ember'],a:.5,at:[0,-20,0]},{s:'icon',draw:bundle,size:100,n:.04,c:'gold',a:.6,at:[60,-60,30]},{s:'icon',draw:crack,size:2300,rot:[1.3,0,0],n:.3,c:['ember','gold'],a:.35,at:[0,230,-100],flow:[0,0,60],wrap:2300}],cam:{d:1080,orbit:.02}}],
  words:[{t:'for a week',on:'for a week',y:-340,z:80,i:1,c:'bone',tall:{y:-400}}]},
 {say:'The baby had died. The look on their faces is what stayed.',bg:'navy',lead:1,hold:2,mood:'still',sw:60,
  show:[{s:'icon',draw:bundle,size:230,n:.2,c:['gold','bone'],a:.3}],cam:{d:1000,push:.02},
  then:[{on:'The look',sw:60,show:[{s:'icon',draw:faces,size:640,n:.5,c:['bone','lilac'],a:.42,at:[0,-10,0]}],cam:{d:1080,push:.12}}]},
 {say:'The pictures came every night, and people had stopped being able to look. Not how to make people feel more. How to give them something to do.',bg:'purple',hold:1.2,
  show:[...Array(20)].map((_,k)=>({s:'icon',draw:tv,size:230,n:.042,c:['blue','lilac','bone'][k%3],a:.42,at:[(k%5-2)*380+(rnd(k,3)-.5)*90,(((k/5)|0)-1.5)*270,(rnd(k,5)-.5)*900-150],flow:[0,0,40],wrap:3000})),cam:{d:1150,orbit:.03},
  then:[{on:'Not how',bg:'maroon',show:[{s:'heart',r:270,n:.4,c:'rose',a:.36,at:[0,0,0]},{s:'heart',r:200,n:.12,c:'maroon',a:.3}],cam:{d:1080}},{on:'How to give them',bg:'army',show:[{s:'icon',draw:hand,size:720,n:.45,c:'bone',a:.5,at:[0,40,0]},{s:'ball',r:58,n:.1,c:['gold','hot'],a:.45,at:[30,-90,0]},{s:'poly',lines:RAYS,w:5,n:.07,c:'gold',a:.5,at:[30,-90,0]}],cam:{d:1080}}],
  words:[{t:'something to do',on:'something to do',y:-330,z:100,c:'gold',tall:{y:-430}}]},
 {say:'What if with just one click, you could save one life? That was the pitch, and the mechanism behind it was to be a treasure hunt.',bg:'navy',mood:'rise',lead:1.3,
  show:[{s:'icon',draw:cursor,size:560,n:.4,c:['bone','blue'],a:.5,depth:40,at:[60,30,0]}],cam:{d:1050,yaw:-.2},
  pulse:[{on:'one click',c:'gold',r:40,p:[-55,-175,0]}],
  then:[{on:'one life',bg:'maroon',show:[{s:'heart',r:300,n:.4,c:['rose','hot'],a:.42},{s:'dot',r:26,n:.05,c:'gold',a:.9}],cam:{d:1060}},{on:'and the mechanism',bg:'army',show:[{s:'icon',draw:chest,size:600,n:.45,c:['gold','bone'],a:.5,depth:60,at:[0,50,0]},{s:'cone',r:460,h:420,rot:[Math.PI,0,0],at:[0,-215,0],n:.2,c:['gold','hot'],a:.34,spin:.3}],cam:{d:1100,yaw:.25,orbit:-.03}}],
  words:[{t:'One click, one life.',on:'one click',y:-340,z:92,c:'bone',out:-4.2,tall:{y:-430}}]},
 {say:'Real gold rings, buried around Mississauga. Every clue carrying a piece of information on how to fight hunger.',bg:'army',
  show:[{s:'icon',draw:city,size:820,n:.32,c:['bone','blue'],a:.5,at:[0,-190,-60],tall:{at:[0,-200,-60]}},{s:'poly',lines:[[[-1300,75],[1300,75]]],w:6,n:.08,c:'green',a:.6},...[...Array(11)].map((_,k)=>gold(k,{at:[(k-5)*165,210+(k%3)*60-40,(rnd(k,6)-.5)*300],tall:{at:[(k%4-1.5)*230+((k/4)|0)%2*110-30,180+((k/4)|0)*130+40*rnd(k,8),0]}}))],cam:{d:1100,orbit:.02,yaw:-.1},
  then:[{on:'Every clue',show:[{s:'icon',draw:clue,size:660,n:.5,c:['bone','gold'],a:.5,depth:30}],cam:{d:1060,yaw:.2,orbit:-.02},bg:'maroon'}]},
 {say:'On the way home, I would pick up garbage. The storm hit properly while I was walking.',bg:'navy',mood:'rise',
  show:[{s:'icon',draw:walker,size:640,n:.32,c:'bone',a:.55,at:[0,10,0]},{s:'wave',w:2400,d:700,amp:8,rows:16,n:.16,c:['blue','bone'],a:.3,at:[0,320,0]},snow(.1,1200,90)],cam:{d:1080,yaw:.12},
  then:[{on:'The storm hit',sw:380,show:[{s:'icon',draw:walker,size:640,n:.3,c:'bone',a:.6,at:[0,10,0]},{s:'wave',w:2400,d:700,amp:22,rows:16,n:.16,c:['blue','bone'],a:.3,at:[0,320,0]},snow(.5,1900,420)],cam:{d:1000,yaw:-.12}}]},
 {say:'It is bigger than me. You got to do what’s got to be done.',bg:'purple',mood:'hit',hold:1.4,sw:420,
  show:[{s:'galaxy',r:900,arms:3,n:.72,c:['bone','lilac','blue'],a:.4,rot:[.5,0,0],at:[0,-60,-300],spin:.12},{s:'icon',draw:walker,size:150,n:.08,c:'gold',a:.5,at:[0,40,200]}],cam:{d:1200,push:.1},
  words:[{t:'You got to do\nwhat’s got to be done.',on:'You got to',y:285,z:92,c:'bone',tall:{t:'You got to do\nwhat’s got\nto be done.',y:430}}]},
 {say:'A synergy is a strange thing to try to start. It is a claim that everybody wins when everybody shows up, and until everybody shows up it is a pitch.',bg:'army',
  show:[{s:'hoop',r:330,w:10,n:.14,c:'gold',a:.45,at:[0,120,0],tall:{sc:.7}},...[...Array(7)].map((_,k)=>loop(k,.45))],cam:{d:960,y:40,pit:.3,orbit:.04},
  then:[{on:'everybody wins',show:[{s:'hoop',r:330,w:10,n:.1,c:['gold','hot'],a:.6,at:[0,120,0],tall:{sc:.7}},...[...Array(7)].map((_,k)=>sit(k,[['bone','rose'],['bone','blue'],['bone','green'],['bone','lilac']][k%4],.34,.09))],cam:{d:960,y:40,pit:.3,orbit:.04}},{on:'and until',show:[{s:'hoop',r:330,w:6,n:.1,c:'grey',a:.3,at:[0,120,0],tall:{sc:.7}},sit(5,'bone',.36,.12),...[...Array(7)].map((_,k)=>loop(k,.4))],cam:{d:940,y:40,pit:.28,orbit:.03}}],
  words:[{t:'it is a pitch',on:'it is a pitch',y:-250,z:84,i:1,c:'gold',tall:{y:-400}}]},
 {say:'Lay what I was trying to build in 2011 next to what I am building in 2026, and the shapes line up almost one for one.',bg:'maroon',
  show:[{s:'net',r:300,c:['gold','ember'],a:.4,at:[-430,0,0],spin:.25,tall:{at:[0,-330,0],sc:.8}},{s:'net',r:300,c:['lilac','blue'],a:.4,at:[430,0,0],spin:.25,tall:{at:[0,250,0],sc:.8}}],cam:{d:1180},
  words:[{t:'2011',on:'2011',x:-430,y:-350,z:90,c:'gold',tall:{x:-400,y:-560}},{t:'2026',on:'2026',x:430,y:-350,z:90,c:'lilac',tall:{x:-400,y:20}}],
  links:[-150,0,150].map((y,k)=>({a:TALL?[y,-250,0]:[-250,y,0],b:TALL?[y,170,0]:[250,y,0],c:'hot',on:'the shapes line up'}))},
 {say:'The domain changed. The instinct did not.',bg:'purple',mood:'hit',hold:1.8,
  show:[{s:'net',r:330,c:['gold','ember'],a:.32,spin:.2},{s:'dot',r:34,n:.05,c:'hot',a:1}],cam:{d:1100,orbit:.03},
  then:[{on:'The instinct',sw:380,show:[{s:'helix',r:170,l:2000,turns:6,n:.6,c:['lilac','blue','bone'],a:.42,rot:[0,0,Math.PI/2],at:[0,-20,0]},{s:'dot',r:34,n:.05,c:'hot',a:1,at:[0,-20,0]}],cam:{d:1100,orbit:.03}}],
  words:[{t:'The domain changed.',on:'The domain',out:-3.1,y:-345,z:80,i:1,c:'lilac',tall:{y:-430}},{t:'The instinct did not.',on:'The instinct',y:310,z:110,c:'bone',tall:{y:430}}]},
 {say:'I meant it every time: have fun saving the world.',bg:'navy',mood:'warm',hold:1.8,
  show:[{s:'globe',r:270,n:.42,c:['blue','green','bone'],a:.4,spin:.2,at:[0,70,0],tall:{r:290}},...ORB],cam:{d:1200,pit:.12,orbit:.05},
  words:[{t:'Have fun saving the world.',on:'have fun',y:-345,z:96,c:'bone',tall:{t:'Have fun\nsaving the world.',y:-450}}]},
]})}
