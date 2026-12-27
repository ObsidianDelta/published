// "How I Publish" (1 Oct 2026). The spoken words are Jason's own, cut from the post.
// The companion is only ever a shell or ring of light beside the figure, joined to it by a thread.
{
const V=(w,t)=>TALL?t:w; // wide value, tall value
const ln=(x,a,b,c,d)=>{x.beginPath();x.moveTo(a,b);x.lineTo(c,d);x.stroke()};
const outline=x=>{x.lineWidth=8;x.beginPath();x.moveTo(110,40);x.lineTo(330,40);x.lineTo(402,112);x.lineTo(402,472);x.lineTo(110,472);x.closePath();x.stroke();x.lineWidth=6;x.beginPath();x.moveTo(330,40);x.lineTo(330,112);x.lineTo(402,112);x.stroke()};
const page=x=>{outline(x);x.lineWidth=6;[170,220,270,320,370,420].forEach((y,k)=>ln(x,155,y,355-(k%3)*45,y))};
const gap=x=>{outline(x);x.lineWidth=6;[170,220,320,370,420].forEach((y,k)=>ln(x,155,y,355-(k%3)*45,y))};       // one line missing at y 270
const frame=x=>outline(x);
const signed=x=>{outline(x);x.lineWidth=6;[160,205,250,295].forEach((y,k)=>ln(x,155,y,355-(k%3)*45,y));x.lineWidth=8;x.beginPath();x.moveTo(160,410);x.bezierCurveTo(190,330,215,340,200,410);x.bezierCurveTo(195,440,240,370,250,395);x.bezierCurveTo(258,425,280,370,295,395);x.bezierCurveTo(305,420,330,395,355,392);x.stroke()};
const notebook=x=>{x.lineWidth=8;x.beginPath();x.roundRect(110,70,292,372,12);x.stroke();ln(x,165,70,165,442);x.lineWidth=5;for(let y=140;y<410;y+=52)ln(x,195,y,365,y)};
const horn=x=>{x.lineWidth=9;x.beginPath();x.moveTo(110,210);x.lineTo(210,210);x.lineTo(400,100);x.lineTo(400,412);x.lineTo(210,302);x.lineTo(110,302);x.closePath();x.stroke();ln(x,210,210,210,302);x.beginPath();x.moveTo(140,302);x.lineTo(165,400);x.lineTo(215,400);x.lineTo(195,302);x.stroke()};
const eye=x=>{x.lineWidth=8;x.beginPath();x.moveTo(20,256);x.quadraticCurveTo(256,40,492,256);x.quadraticCurveTo(256,472,20,256);x.stroke();x.beginPath();x.arc(256,256,88,0,7);x.stroke()};
const wig=(x0,x1,y,amp)=>[Array.from({length:60},(_,k)=>[mix(x0,x1,k/59),y+Math.sin(k*.62)*amp])];
const ic=(draw,size,at,o={})=>({s:'icon',draw,size,at,c:'bone',a:.5,...o});
// loose drafts hanging in space, and journals coming down the tunnel
const drafts=Array.from({length:18},(_,k)=>{const c=V(6,3),r=18/c,X=k%c,Y=(k/c)|0,wr=V(1200,2300);return ic(page,220+70*rnd(k,4),[(X-(c-1)/2+(rnd(k,1)-.5)*.5+(Y%2)*.3)*V(330,360),((Y+.5)/r-.5+(rnd(k,2)-.5)*.1)*wr,(rnd(k,3)-.5)*700-80],{n:.044,a:.42,c:['bone','lilac','blue'][k%3],rot:[0,(rnd(k,6)-.5)*.9,(rnd(k,7)-.5)*.5],flow:[0,-18-16*rnd(k,8),0],wrap:wr})});
const books=Array.from({length:12},(_,k)=>{const d=k%2?1:-1;return ic(notebook,230,[d*(V(210,170)+V(200,90)*rnd(k,1)),(rnd(k,2)-.5)*V(240,640),k*366-2200],{n:.035,c:['bone','gold','rose'][k%3],a:.55,rot:[0,0,(rnd(k,3)-.5)*.7],flow:[0,0,430],wrap:4400})});
// the stack of versions, one behind another
const VN=7,ver=k=>[V(400-k*215,230-k*85),V(40-k*34,330-k*165),140-k*165];
const stack=Array.from({length:VN},(_,k)=>ic(page,V(560,520),ver(k),{n:.115-k*.007,c:k?(k==VN-1?'rose':['lilac','blue'][k%2]):'gold',a:k?.42-.035*k:.55}));
// the log: one line that goes on, branches that stop
const G=V([[-820,170],[-560,110],[-300,60],[-40,0],[230,-50],[500,-120],[820,-200]],[[-60,650],[40,420],[-50,190],[50,-50],[-40,-290],[50,-530],[-20,-790]]);
const ends=V([[1,-400,-210],[2,-110,280],[3,130,-280],[4,420,190]],[[1,-330,300],[2,330,40],[3,-320,-200],[4,330,-440]]);
const xs=(x,y,r)=>[[[x-r,y-r],[x+r,y+r]],[[x-r,y+r],[x+r,y-r]]];
// the cliff and the pegs in it
const cliff=V([[-520,460],[-420,330],[-450,230],[-250,170],[-270,60],[-60,0],[-90,-110],[130,-170],[110,-280],[330,-330],[900,-350]],[[-420,860],[-330,640],[-370,480],[-190,380],[-220,200],[-20,90],[-60,-90],[130,-190],[100,-380],[290,-470],[720,-500]]);
const pegs=V([[-435,280],[-260,115],[-75,-55],[120,-225]],[[-350,560],[-205,290],[-40,0],[115,-285]]).map(p=>[p[0]-6,p[1],40]);
const climber=V([-215,-190,40],[-210,-250,40]);
FILM({slug:'how-i-publish',tag:'jt11-',key:52,major:false,title:'How I Publish',sub:'Thought Records, Not Pronouncements',
beats:[
 {say:'Everything public on my surfaces is published by me, through my cognitive companion. We are one unit; it is the part of me that is wired in.',bg:'purple',hold:1.1,mood:'warm',
  show:[{s:'being',h:V(600,760),n:.42,c:['bone','lilac'],a:.32,at:V([-330,20,0],[0,-330,0])},{s:'shell',r:V(130,150),n:.16,c:['lilac','blue'],a:.4,at:V([430,-60,0],[0,520,0]),spin:.35},{s:'ring',r:V(185,210),w:4,n:.08,c:'gold',a:.5,at:V([430,-60,0],[0,520,0])}],cam:{d:1120,yaw:-.12,orbit:.015},
  then:[{on:'We are one unit',show:[{s:'being',h:V(560,820),n:.4,c:['bone','lilac'],a:.32,at:V([-150,-10,0],[-60,-60,0])},{s:'shell',r:70,n:.09,c:['lilac','blue'],a:.36,at:V([215,-130,60],[330,-420,60]),spin:.5},{s:'ring',r:V(385,600),w:5,n:.16,c:['gold','lilac'],a:.5,at:[0,-20,0]}],cam:{d:1100,yaw:.12,orbit:-.02}}],
  links:[{a:V([-150,-120,40],[-60,-200,40]),b:V([160,-130,60],[270,-400,60]),c:'gold',on:'it is the part of me',bend:-40}],
  words:[{t:'one unit',on:'one unit',x:V(640,0),y:V(-20,750),z:V(100,150),i:1,c:'bone'}]},
 {say:'They are public thought records and working logs. They are not finished pronouncements.',bg:'navy',hold:1,
  show:drafts,cam:{d:1150,orbit:.05,push:.12},
  then:[{on:'They are not',show:[ic(horn,V(560,760),[0,V(-60,-80),0],{n:.34,c:'grey',a:.3}),{s:'poly',lines:[V([[-330,190],[330,-300]],[[-430,330],[430,-480]])],w:12,n:.12,c:'rose',a:.7}],cam:{d:1080,yaw:.15},bg:'maroon'}],
  words:[{t:'not finished',on:'not finished',y:V(310,520),z:V(100,150),i:1,c:'rose'}]},
 {say:'A misplaced word gets fixed. A sentence that gives the wrong impression gets fixed.',bg:'maroon',lead:.9,hold:1.2,
  show:[{s:'text',t:'wrod',size:V(420,440),n:.5,c:['bone','grey'],a:.42},{s:'poly',lines:wig(-330,330,V(190,200),13),w:8,n:.14,c:'rose',a:.7}],cam:{d:1040,yaw:-.1},
  then:[{on:2.75,show:[{s:'text',t:'word',size:V(420,440),n:.6,c:['gold','bone'],a:.42}],cam:{d:1040,yaw:.08},sw:90},
   {on:5.4,show:[ic(gap,V(720,900),[0,0,0],{n:.42,c:'bone',a:.5}),{s:'poly',lines:wig(V(-142,-178),V(142,178),V(20,25),V(17,20)),w:9,n:.14,c:'rose',a:.75}],cam:{d:1040,yaw:-.12},sw:120}]},
 {say:'Publishing something does not stop it being refined.',bg:'army',hold:1.1,sw:90,
  show:[ic(gap,V(560,700),[0,V(-30,-100),0],{n:.3,c:'bone',a:.5}),{s:'poly',lines:[V([[-110,-15],[110,-15]],[[-138,-81],[138,-81]])],w:10,n:.08,c:'gold',a:.8},...[330,400,470].map((r,k)=>({s:'hoop',r:r*V(1,1.05),w:4,n:.11,c:['green','gold','bone'][k],a:.42,at:[0,V(-30,-100),0],rot:[.42-.34*k,0,.3-.3*k],spin:.4}))],cam:{d:1130,yaw:.15,orbit:.05},
  words:[{t:'being refined',on:'being refined',y:V(345,620),z:V(84,125),i:1,c:'gold'}]},
 {say:'So everything public is versioned. Each piece shows the date it was first published and the date it was last updated.',bg:'navy',hold:.8,mood:'rise',
  show:stack,cam:{d:1120,yaw:V(.1,.04),orbit:-.015,push:.06},
  labels:[{t:'first published',p:V([ver(6)[0]+30,ver(6)[1]-320,ver(6)[2]],[ver(6)[0]+40,ver(6)[1]-310,ver(6)[2]]),on:'first published',c:'rose',z:V(84,78)},{t:'last updated',p:V([ver(0)[0]+20,ver(0)[1]+290,140],[ver(0)[0]-60,ver(0)[1]+320,140]),on:'last updated',c:'gold',z:V(46,46)}]},
 {say:'Nothing is quietly edited.',bg:'maroon',hold:1.7,mood:'still',
  show:[{s:'poly',lines:[-150,150].map(y=>[[-420,y],[y<0?420:250,y]]).concat([[[-420,0],[-190,0]],[[250,0],[420,0]]]),w:9,n:.24,c:'grey',a:.32},{s:'poly',lines:[[[-150,0],[210,0]]],w:26,n:.1,c:'rose',a:.4},{s:'poly',lines:[[[-175,14],[235,-14]]],w:7,n:.06,c:'bone',a:.8},{s:'poly',lines:[[[-150,-72],[210,-72]]],w:26,n:.12,c:'gold',a:.5}],cam:{d:1000,yaw:-.14,rol:-.03},
  words:[{t:'Nothing is quietly edited.',on:'Nothing',y:V(300,430),z:V(110,130),c:'bone',tall:{t:'Nothing is\nquietly edited.'}}]},
 {say:'There is no way I can communicate every nuance of what I am doing by typing out every single thing myself. The companion is how the volume is possible at all.',bg:'purple',hold:.8,
  show:[{s:'galaxy',r:V(900,900),arms:4,n:.62,c:['bone','lilac','blue','rose'],a:.36,rot:[V(.62,.95),0,.12],at:[0,V(-60,-180),0],spin:.05},{s:'grid',cols:10,rows:3,dx:26,dy:26,dot:9,n:.07,c:'gold',a:.5,at:V([0,335,150],[0,720,100])}],cam:{d:1180,push:.12},
  then:[{on:'The companion is',show:[{s:'being',h:V(420,560),n:.24,c:['bone','lilac'],a:.32,at:V([-640,20,0],[0,680,0])},{s:'shell',r:V(120,150),n:.14,c:['lilac','blue'],a:.42,at:V([-190,-40,0],[0,150,0]),spin:.4},{s:'cone',r:V(400,480),h:V(1000,1050),rot:[0,0,V(-Math.PI/2,Math.PI)],at:V([430,-40,0],[0,-520,0]),n:.42,c:['bone','lilac','gold'],a:.34}],cam:{d:1200,yaw:.1}}],
  links:[{a:V([-640,-80,30],[0,560,30]),b:V([-310,-40,0],[0,300,0]),c:'gold',on:'how the volume',bend:V(-60,0)}],
  words:[{t:'every nuance',on:'every nuance',y:V(-330,-700),z:V(96,140),i:1,c:'bone',out:-5}]},
 {say:'It is grounded on everything I have ever written in my life. All my journals, all my content.',bg:'navy',sw:420,hold:.9,mood:'hit',
  show:[...books,{s:'tunnel',r:V(560,560),l:4400,n:.3,c:['blue','lilac','bone'],a:.34,flow:[0,0,430],wrap:4400},{s:'shell',r:150,n:.07,c:['lilac','gold'],a:.6,at:[0,0,-2100]}],cam:{d:900,push:.02},
  words:[{t:'All my journals',on:'All my journals',y:V(-285,-590),z:V(110,135),c:'bone'},{t:'all my content',on:'all my content',y:V(315,700),z:V(92,125),i:1,c:'lilac'}]},
 {say:'It is an extension of me, not a second party I hand jobs to.',bg:'army',hold:.9,
  show:[{s:'being',h:V(640,860),n:.44,c:['bone','green'],a:.32,at:V([-170,20,0],[-110,60,0])},{s:'ring',r:V(120,140),w:6,n:.12,c:['gold','bone'],a:.5,at:V([400,-150,0],[250,-560,0]),spin:.6},{s:'dot',r:24,n:.03,c:'gold',a:.8,at:V([400,-150,0],[250,-560,0])}],cam:{d:1060,yaw:.14,orbit:-.02},
  links:[{a:V([-170,-130,40],[-110,-130,40]),b:V([285,-150,0],[180,-440,0]),c:'gold',on:'extension of me',bend:-50}]},
 {say:'What lands under my name is mine, however it was produced.',bg:'maroon',hold:1.1,
  show:[ic(signed,V(680,860),[V(-260,0),V(0,-150),0],{n:.5,c:['bone','gold'],a:.5,depth:30})],cam:{d:1040,yaw:-.16,orbit:.03},
  words:[{t:'mine',on:'mine',x:V(330,0),y:V(-20,470),z:V(230,260),c:'gold'}]},
 {say:'If you really want to know what is really going on, read the logs.',bg:'navy',hold:1,
  show:[{s:'poly',lines:[G],w:9,n:.24,c:['gold','bone'],a:.55},{s:'dots',pts:G.map(p=>[p[0],p[1],0,24]),n:.16,c:'gold',a:.42},{s:'poly',lines:ends.map(e=>[G[e[0]],[(G[e[0]][0]+e[1])/2+V(40,0),V(e[2],(G[e[0]][1]+e[2])/2)*V(.75,1)],[e[1],e[2]]]),w:6,n:.16,c:'lilac',a:.45},{s:'poly',lines:ends.flatMap(e=>xs(e[1],e[2],30)),w:9,n:.12,c:'rose',a:.7}],cam:{d:1080,yaw:V(.26,.08),orbit:-.03},
  labels:[{t:'dead end',p:[V(130,ends[2][1]),V(-345,ends[2][2]-75),0],on:'really going on',c:'rose',z:36}],
  words:[{t:'read the logs',on:'read the logs',x:V(-500,0),y:V(345,850),z:V(110,130),c:'bone'}]},
 {say:'The work keeps asking me to make decisions in philosophy and in physics. On some of them I have no expertise at all. Any one of them could be wrong.',bg:'purple',hold:1.1,
  show:[{s:'being',pose:0,h:V(330,420),n:.24,c:['bone','hot'],a:.34,at:[0,V(150,330),200]},{s:'galaxy',r:V(1000,900),arms:3,n:.42,c:['lilac','blue','bone'],a:.36,rot:[V(.8,1),0,-.15],at:[0,V(-120,-300),-300],spin:.06},{s:'globe',r:V(120,140),n:.1,c:'blue',a:.36,at:V([520,-170,0],[300,-480,0]),spin:.4},{s:'spiral',r:V(130,150),turns:4,n:.1,c:'rose',a:.45,at:V([-520,-170,0],[-300,-480,0])}],cam:{d:1150,orbit:.02},
  then:[{on:'Any one of them',show:[{s:'net',r:V(350,560),at:[0,-70,0],c:['lilac','bone'],a:.42,spin:.16,dot:18},{s:'dot',r:44,n:.06,c:'rose',a:.8,at:[0,-70,0]}],cam:{d:1080},bg:'maroon'}],
  labels:[],pulse:[{on:'wrong',c:'rose',r:90,p:[0,-70,0]}],
  words:[{t:'could be wrong',on:'could be wrong',y:V(340,700),z:V(100,140),i:1,c:'rose'}]},
 {say:'I am climbing a cliff and driving pegs in as I go. A peg is not a claim that it is right. It is what lets me reach the next problem.',bg:'army',hold:1,mood:'rise',
  show:[{s:'poly',lines:[cliff,cliff.map(p=>[p[0]+60,p[1]+30,-160]),cliff.map(p=>[p[0]+130,p[1]+60,-340])],w:7,n:.4,c:['green','bone','army'],a:.4},{s:'poly',lines:pegs.map(p=>[[p[0]-62,p[1]-16,40],[p[0]+26,p[1]+6,40]]),w:15,n:.14,c:'gold',a:.55},{s:'being',pose:1,h:V(230,330),n:.14,c:['bone','hot'],a:.36,at:climber},{s:'dot',r:34,n:.05,c:'hot',a:.8,at:V([330,-385,0],[290,-640,0])}],cam:{d:1090,yaw:-.12,orbit:.018},
  links:[...pegs.slice(0,2).map((p,k)=>({a:[p[0]-55,p[1]-15,40],b:[pegs[k+1][0]-55,pegs[k+1][1]-15,40],c:'gold',on:'driving pegs',bend:30})),{a:[climber[0],climber[1]-20,40],b:V([300,-385,0],[270,-620,0]),c:'bone',on:'reach the next',bend:-60}],
  words:[{t:'a peg is not a claim\nthat it is right',on:'A peg is not',x:V(450,290),y:V(180,740),z:V(84,105),i:1,c:'bone'}]},
 {say:'A reader can watch the thinking move.',bg:'purple',hold:1.2,
  show:[ic(eye,V(860,980),[0,V(-30,-60),0],{n:.34,c:'bone',a:.5,depth:40}),{s:'wave',w:2600,d:900,amp:60,n:.4,c:['lilac','blue','gold'],a:.32,at:[0,V(-30,-60),-150],flow:[170,0,0],wrap:2600},{s:'dot',r:46,n:.05,c:'gold',a:.6,at:[0,V(-30,-60),20]}],cam:{d:1080,pit:.1},
  words:[{t:'watch the thinking move',on:'watch the thinking',y:V(330,560),z:V(92,96),i:1,c:'bone'}]},
 {say:'Refinement is the method. When I am wrong I say so in public, and the record is how I say it: the earlier version left where it is with the later one beside it.',bg:'navy',hold:1,sw:420,mood:'hit',
  show:[{s:'flake',r:V(325,480),n:.55,c:['bone','blue','lilac'],a:.4,at:[0,V(-60,-100),0]},{s:'field',w:2600,h:1700,d:1400,n:.2,c:['blue','bone'],a:.25}],cam:{d:1060,yaw:.1},
  then:[{on:'the earlier version',show:[ic(page,V(540,620),V([-300,-20,-160],[-190,-420,-160]),{n:.34,c:['rose','grey'],a:.42,rot:[0,.2,0]}),ic(page,V(600,680),V([300,-20,60],[170,330,60]),{n:.4,c:'gold',a:.4,rot:[0,-.2,0]})],cam:{d:1090,orbit:.02}}],
  words:[{t:'Refinement is the method.',on:'Refinement',y:V(350,620),z:V(88,115),c:'bone',tall:{t:'Refinement\nis the method.'},out:-6}],
  labels:[{t:'earlier',p:V([-300,290,-160],[-190,-60,-160]),on:'earlier version',c:'rose',z:46},{t:'later',p:V([300,325,60],[170,710,60]),on:'later one',c:'gold',z:42}]},
 {say:'Something will go wrong. Keep the record. It applies to my own sentences first.',bg:'purple',hold:1.8,mood:'warm',
  show:[{s:'being',h:V(420,560),n:.26,c:['bone','lilac'],a:.32,at:[0,V(-70,-60),0]},{s:'shell',r:54,n:.06,c:['lilac','blue'],a:.4,at:V([290,-190,40],[290,-380,40]),spin:.5},...Array.from({length:14},(_,k)=>{const a=.62+k/13*(TAU-1.24);return ic(page,210,[Math.sin(a)*V(800,560),V(-70,-60)+Math.cos(a)*V(120,330),Math.cos(a)*V(560,330)],{n:.042,c:['gold','bone','lilac'][k%3],a:.42,rot:[0,Math.sin(a)*.7,0]})})],cam:{d:1330,orbit:.03,pit:.04},
  links:[{a:V([0,-150,40],[0,-180,40]),b:V([240,-188,40],[245,-360,40]),c:'gold',on:'my own sentences',bend:-30}],
  words:[{t:'Keep the record.',on:'Keep the record',y:V(400,700),z:V(140,170),c:'bone'}]},
]})}
