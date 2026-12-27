// "Thirty to One" (18 Oct 2026, updated 22 Oct). The spoken words are Jason's own, cut from the post.
{
// a chair of light in 3D: floor point (x,y,z), size s, turned by a (0 = facing the viewer)
const chair=(x,y,z,s,a=0)=>{const q=(X,Y,Z)=>[x+(X*Math.cos(a)-Z*Math.sin(a))*s,y-Y*s,z+(Z*Math.cos(a)+X*Math.sin(a))*s],w=.27;
 return[[q(-w,.45,-w),q(w,.45,-w),q(w,.45,w),q(-w,.45,w),q(-w,.45,-w)],[q(-w,0,-w),q(-w,1,-w),q(w,1,-w),q(w,0,-w)],[q(-w,.74,-w),q(w,.74,-w)],[q(-w,.45,w),q(-w,0,w)],[q(w,.45,w),q(w,0,w)]]};
// the thirty seats: rows of 8, 10 and 12, bent round the one learner, each row a step higher
const SEATS=[];[[8,430,0],[10,600,95],[12,770,190]].forEach(([n,R,up])=>{for(let k=0;k<n;k++){const h=(k/(n-1)-.5)*2.5;SEATS.push([R*Math.sin(h),260-up,-R*Math.cos(h)+260,150,h])}});
const GUIDE=5,PEOPLE=[1,2]; // the guide's seat is gold; the reader's and the family's are rose
const seats=(o={})=>{const A=SEATS.map((s,k)=>[k,chair(...s)]),L=f=>A.filter(([k])=>f(k)).flatMap(x=>x[1]),b=o.b||1;
 return[{s:'poly',lines:L(k=>k!=GUIDE&&!PEOPLE.includes(k)),w:4,n:.5,c:['lilac','blue','bone'],a:.42*b,...o.p},{s:'poly',lines:L(k=>PEOPLE.includes(k)),w:4,n:.04,c:'rose',a:.6*b,...o.p},...(o.noguide?[]:[{s:'poly',lines:L(k=>k==GUIDE),w:5,n:.035,c:'gold',a:.6,...o.p}])]};
const beams=(n,a,b)=>Array.from({length:n},(_,k)=>{const h=(k+.5)/n*Math.PI*2;return[a,b].map(q=>[Math.cos(h)*q,Math.sin(h)*q])});
const small={sc:.74,at:[0,40,0]};
const learner=(o={})=>({s:'being',h:300,n:.1,c:['bone','hot'],a:.4,at:[0,150,260],tall:{at:[0,150,200],h:270},...o});
// the class: thirty learners in three rows of ten
const CLASS=[];for(let r=0;r<3;r++)for(let c=0;c<10;c++)CLASS.push([(c-4.5)*150,120+r*95,r*60]);
const plane=x=>{x.lineWidth=9;x.beginPath();x.moveTo(60,270);x.lineTo(450,90);x.lineTo(300,420);x.lineTo(225,300);x.closePath();x.stroke();x.beginPath();x.moveTo(225,300);x.lineTo(450,90);x.stroke()};
const emc=x=>{x.font='italic 600 190px CG';x.textAlign='center';x.textBaseline='middle';x.fillText('E = mc²',256,262,480)};
const book=x=>{x.lineWidth=7;x.beginPath();x.roundRect(110,40,292,432,14);x.stroke();x.beginPath();x.moveTo(150,40);x.lineTo(150,472);x.stroke();x.lineWidth=5;for(let k=0;k<8;k++){const y=120+k*42;x.strokeRect(182,y-9,18,18);x.beginPath();x.moveTo(222,y);x.lineTo(222+[140,110,130,90,140,120,100,130][k],y);x.stroke()}};
const page=x=>{x.lineWidth=7;x.beginPath();x.moveTo(90,30);x.lineTo(350,30);x.lineTo(422,102);x.lineTo(422,482);x.lineTo(90,482);x.closePath();x.stroke();x.beginPath();x.moveTo(350,30);x.lineTo(350,102);x.lineTo(422,102);x.stroke()};
const card=(x,y,w,h)=>[[[x-w/2,y-h/2],[x+w/2,y-h/2],[x+w/2,y+h/2],[x-w/2,y+h/2],[x-w/2,y-h/2]],[[x-w*.32,y-h*.2],[x+w*.32,y-h*.2]],[[x-w*.32,y],[x+w*.32,y]],[[x-w*.32,y+h*.2],[x+w*.1,y+h*.2]]];
const dash=L=>L.flatMap(l=>{const o=[];for(let i=0;i+1<l.length;i++){const a=l[i],b=l[i+1],n=Math.max(1,Math.round(Math.hypot(b[0]-a[0],b[1]-a[1],b[2]-a[2])/26));for(let k=0;k<n;k++)o.push([0,.5].map(u=>[0,1,2].map(j=>mix(a[j],b[j],(k+u)/n))))}return o});
// roles named in the post, round the one learner
const ROLES=[['the storyteller',-520,-290],['the translator',520,-290],['the mistake-mapper',-700,-150],['the question writer',700,-150],['the pacer',-740,20],['the coach',740,20],['the hint-giver',-790,250],['the librarian',790,250]];
// one learner with an arc of seats, small, many times over
const many=[],ones=[];for(let r=0;r<5;r++)for(let c=0;c<7;c++){const X=(c-3+(r%2)*.5-.25)*360,Z=-r*330+200,Y=150;ones.push([X,Y-14,Z,24]);for(let k=0;k<30;k++){const row=k<8?0:k<18?1:2,n=[8,10,12][row],j=k-[0,8,18][row],h=(j/(n-1)-.5)*2.5,R=76+row*32;many.push([X+R*Math.sin(h),Y-row*16,Z-R*Math.cos(h),7.5,.5])}}
FILM({slug:'thirty-to-one',tag:'jt08-',key:55,major:true,title:'Thirty to One',sub:'Thirty Seats Behind One Learner, and the One Nothing Else Can Fill',
beats:[
 {say:'A classroom is twenty to thirty learners to one teacher. The teacher’s attention is the scarcest thing in the building, and it is divided by everyone in it.',bg:'navy',
  show:[{s:'crowd',cols:10,rows:3,dx:150,dz:190,h:230,n:.55,c:['blue','bone','lilac'],a:.3,at:[-35,190,100],tall:{dx:108,h:190,at:[-25,230,100]}},{s:'being',h:400,n:.2,c:['gold','hot'],a:.36,at:[0,-110,-300]}],cam:{d:1150,pit:-.16},
  then:[{on:'The teacher’s attention',show:[{s:'dot',r:42,n:.1,c:['gold','hot'],a:.7,at:[0,-230,0]},{s:'poly',lines:CLASS.map(p=>[[0,-230,0],p]),w:2,n:.4,c:'gold',a:.2,tall:{sc:.72}},{s:'dots',pts:CLASS.map(p=>[...p,19]),n:.3,c:['blue','bone'],a:.4,tall:{sc:.72}}],cam:{d:1080,pit:-.12}}],
  words:[{t:'one teacher',on:'one teacher',y:-350,z:76,i:1,c:'gold',out:-9},{t:'divided by everyone in it',on:'divided by',y:-335,z:76,i:1,c:'bone',tall:{y:-400,z:68}}]},
 {say:'I had fifteen years of school where what was sent did not land, with three exceptions. The best was a Grade 12 physics room where the whole class derived E equals M C squared by hand.',cap:'I had fifteen years of school where what was sent did not land, with three exceptions. The best was a Grade 12 physics room where the whole class derived E = mc² by hand.',bg:'maroon',
  show:[...Array.from({length:18},(_,k)=>({s:'icon',draw:plane,size:130+70*rnd(k,2),n:.026,c:['grey','blue','rose'][k%3],a:.36,at:[(rnd(k,3)-.5)*2300,(k%6-2.5)*140,(rnd(k,5)-.5)*700-100],flow:[210+90*rnd(k,6),0,0],wrap:2400})),{s:'being',h:360,pose:0,n:.2,c:'bone',a:.36,at:[0,40,120]}],cam:{d:1150},
  then:[{on:'The best was',show:[{s:'icon',draw:emc,size:900,n:.46,c:['bone','hot'],a:.42,at:[0,-20,0],tall:{sc:.86}},{s:'poly',lines:[[[-560,-250],[560,-250],[560,200],[-560,200],[-560,-250]]],w:7,n:.16,c:'green',a:.5,tall:{sc:.86}}],cam:{d:1100,yaw:-.16,orbit:.025}}],
  words:[{t:'did not land',on:'did not land',y:-300,z:92,i:1,c:'rose',out:-8.5},{t:'by hand',on:'by hand',y:290,z:92,i:1,c:'gold'}]},
 {say:'Meta DAX is built to turn the ratio over. Not thirty learners to one teacher. One learner, and thirty seats behind them.',bg:'purple',mood:'hit',hold:1.4,sw:260,
  show:[{s:'crowd',cols:10,rows:3,dx:150,dz:190,h:230,n:.55,c:['blue','bone','lilac'],a:.24,at:[-35,190,100],tall:{dx:108,h:190,at:[-25,230,100]}},{s:'being',h:400,n:.2,c:['gold','hot'],a:.36,at:[0,-110,-300]}],cam:{d:1150,pit:-.16},
  then:[{on:'One learner, and',show:[learner(),...seats({p:{tall:small}})],cam:{d:1180,pit:-.2,orbit:.02},sw:480}],
  words:[{t:'One learner,',on:'One learner, and',y:-345,z:100,c:'bone',tall:{y:-440}},{t:'thirty seats behind them.',on:'thirty seats',y:-245,z:70,i:1,c:'lilac',tall:{y:-350}}]},
 {say:'Thirty is not a headcount. It is roughly the team one learner would have if time and money were no object.',bg:'navy',
  show:[{s:'being',h:440,n:.24,c:['bone','hot'],a:.34,at:[0,10,0]},...[[330,.35,0],[450,-.3,.12],[560,.22,-.1]].map(([r,s,z],k)=>({s:'dots',pts:Array.from({length:10},(_,j)=>{const h=j/10*6.283+k;return[Math.cos(h)*r,0,Math.sin(h)*r,17]}),n:.11,c:['lilac','blue','gold'][k],a:.55,at:[0,(k-1)*120,0],spin:s,tall:{sc:.8}})),...[330,450,560].map((r,k)=>({s:'hoop',r,w:2,n:.05,c:['lilac','blue','gold'][k],a:.22,at:[0,(k-1)*120,0],tall:{sc:.8}}))],cam:{d:1180,pit:-.2,orbit:.02},
  labels:ROLES.map(([t,x,y],k)=>({t,p:TALL?[(x<0?-1:1)*265,[-430,-430,-350,-350,370,370,450,450][k],0]:[x,y,0],on:['roughly','the team','one learner','would have','if time','and money','were no','object'][k],c:['bone','lilac'][k%2],z:TALL?27:34})),
  },
 {say:'The recipe fills the first twenty-seven: some well, some partly, some only on paper so far. The last three are people.',bg:'purple',
  show:[...[0,1,2,3,4,5,6,7].map(c=>({s:'poly',lines:[0,1,2].flatMap(r=>chair((c-4)*125-90,-130+r*165,0,125,.35)),w:4,n:.05,c:['lilac','blue'],a:.66-c*.065,at:[90,40,0],tall:{sc:.86,at:[78,-20,0]}})),{s:'poly',lines:dash([0,1,2].flatMap(r=>chair(4*125-90,-130+r*165,0,125,.35))),w:3,n:.05,c:'bone',a:.36,at:[90,40,0],tall:{sc:.86,at:[78,-20,0]}}],cam:{d:1120,yaw:.1},
  then:[{on:'The last three',show:[{s:'poly',lines:[0,1,2].flatMap(r=>[0,1,2,3,4,5,6,7,8].flatMap(c=>chair((c-4)*125-90,-130+r*165,0,125,.35))),w:3,n:.3,c:['lilac','blue'],a:.16,at:[-150,0,-300],tall:{sc:.86,at:[78,-240,-100]}},...[0,1,2].map(k=>({s:'being',h:420,n:.13,c:k==2?['gold','hot']:['rose','bone'],a:.36,at:[-250+k*430,30,140],tall:{at:[(k-1)*330,270,0],h:360}}))],cam:{d:1120}}],
  words:[{t:'27',on:'twenty-seven',y:-345,z:120,c:'lilac',out:-2.2,tall:{y:-400,z:190}},{t:'people',on:'are people',y:-330,z:110,i:1,c:'gold',tall:{y:510,z:130}}]},
 {say:'What is left is the one seat that is not a task. Noticing that the learner has gone quiet. Deciding whether to push today or leave it until tomorrow.',bg:'maroon',mood:'still',
  show:[{s:'poly',lines:chair(0,300,0,500,.45),w:9,n:.5,c:['gold','hot'],a:.46,tall:{sc:1.25}},{s:'hoop',r:330,w:5,n:.12,c:'rose',a:.3,at:[0,305,0],tall:{sc:1.25,at:[0,380,0]}}],cam:{d:1100,pit:-.14,orbit:.05,yaw:-.1},
  then:[{on:'Noticing',show:[{s:'being',h:460,n:.32,c:['bone','lilac'],a:.32,at:[-480,20,0],tall:{at:[0,-160,0],h:540}},{s:'poly',lines:[Array.from({length:150},(_,k)=>[-250+k*7,Math.sin(k*.42)*130*Math.exp(-k*.034)*(.6+.4*Math.sin(k*.13))])],w:5,n:.24,c:['rose','lilac'],a:.55,tall:{sc:.85,at:[-235,240,0]}}],cam:{d:1080}},
   {on:'Deciding',show:[{s:'poly',lines:[[[0,330],[0,90],[-60,0],[-400,-150]],[[0,90],[60,0],[400,-150]],[[-345,-175],[-400,-150],[-375,-95]],[[345,-175],[400,-150],[375,-95]]],w:9,n:.34,c:['gold','rose'],a:.5,tall:{sc:.8}},{s:'dot',r:30,n:.06,c:'hot',a:.8,at:[0,330,0],tall:{at:[0,264,0]}}],cam:{d:1080}}],
  words:[{t:'not a task',on:'not a task',y:-330,z:92,i:1,c:'gold',out:-6.9,tall:{y:-500}},{t:'push today',on:'push today',x:-480,y:-245,z:82,c:'bone',tall:{x:-290,y:-230,z:72}},{t:'or leave it\nuntil tomorrow',on:'leave it',x:480,y:-275,z:72,i:1,c:'lilac',tall:{x:285,y:-250,z:68}}]},
 {say:'That seat is what I call human delta value: what a person brings that nothing else brings.',bg:'purple',mood:'warm',hold:1.1,
  show:[{s:'delta',r:410,w:10,n:.22,c:['gold','lilac'],a:.5,at:[0,10,0],tall:{sc:.95}},{s:'being',h:330,n:.22,c:['bone','hot'],a:.36,at:[0,85,30]},{s:'galaxy',r:950,arms:4,n:.36,c:['lilac','rose','blue'],a:.24,at:[0,300,-250],spin:.12}],cam:{d:1150,pit:-.18,orbit:.03,yaw:-.1},
  words:[{t:'human delta value',on:'human delta value',y:-345,z:104,c:'bone',tall:{y:-430,z:112}}]},
 {say:'A bold claim, labelled as one: if the thirty seats are filled and the guide is gone, that is not the inversion. It is replacement.',bg:'navy',hold:1.4,
  show:[learner({at:[-90,150,260]}),{s:'being',h:350,n:.12,c:['gold','hot'],a:.42,at:[110,130,230]},...seats({b:.8,p:{tall:small}})],cam:{d:1180,pit:-.2},
  then:[{on:'the guide is gone',show:[learner({at:[-90,150,260],a:.34}),{s:'field',w:1500,h:1000,d:900,n:.1,c:'gold',a:.3,at:[110,0,100]},...seats({b:.6,noguide:1,p:{tall:small}})],cam:{d:1240,pit:-.2},bg:'maroon',sw:420}],
  words:[{t:'It is replacement.',on:'It is replacement',y:-320,z:120,c:'rose',tall:{y:-410}}]},
 {say:'What exists: the whole recipe, open. Five showcases and nine sample packages you can open now.',bg:'army',
  show:[{s:'icon',draw:page,size:600,n:.3,c:['green','bone'],a:.5},{s:'poly',lines:beams(36,400,1000),w:3,n:.3,c:['green','gold'],a:.3,at:[0,0,-60]}],cam:{d:1080,yaw:-.18},
  then:[{on:'Five showcases',show:[{s:'poly',lines:[0,1,2,3,4].flatMap(k=>card((k-2)*235,-130,185,235)),w:5,n:.38,c:['gold','hot'],a:.46,at:[0,0,60],tall:{sc:.78,at:[0,-60,0]}},{s:'poly',lines:[0,1,2,3,4,5,6,7,8].flatMap(k=>card((k-4)*138,170,105,135)),w:4,n:.4,c:['green','bone'],a:.44,tall:{sc:.78,at:[0,60,0]}}],cam:{d:1120,yaw:.08}}],
  words:[{t:'the whole recipe, open',on:'the whole recipe',y:-345,z:80,i:1,c:'bone',out:-5,tall:{y:-400}},{t:'five showcases',on:'Five showcases',y:-330,z:72,i:1,c:'gold',tall:{y:-370,z:84}},{t:'nine sample packages',on:'nine sample',y:310,z:72,i:1,c:'green',tall:{y:350,z:84}}]},
 {say:'What does not, yet: Making your own package is still being refined. None of it has been measured with real learners.',bg:'navy',hold:1.2,
  show:[{s:'poly',lines:[[[-760,60],[-120,60]],[[260,60],[375,60]]],w:9,n:.16,c:['blue','bone'],a:.6,tall:{sc:.68}},{s:'poly',lines:dash([[[-100,60,0],[250,60,0]]]),w:5,n:.05,c:'rose',a:.45,tall:{sc:.68}},{s:'dot',r:40,n:.08,c:'gold',a:.7,at:[-780,60,0],tall:{at:[-530,40,0]}},{s:'box',w:280,h:280,d:280,lw:4,n:.2,c:['bone','lilac'],a:.42,at:[600,60,0],rot:[.12,.35,0],tall:{sc:.68,at:[400,40,0]}}],cam:{d:1120},
  then:[{on:'None of it',show:[{s:'poly',lines:[[[-620,130],[620,130]],...Array.from({length:31},(_,k)=>[[-600+k*40,130],[-600+k*40,k%5?95:55]])],w:6,n:.4,c:['bone','blue'],a:.5,tall:{sc:.75}},{s:'field',w:2200,h:1200,d:1200,n:.16,c:'blue',a:.2}],cam:{d:1080}}],
  labels:[],
  words:[{t:'not yet',on:'does not, yet',y:-250,z:130,i:1,c:'rose',out:-6.4},{t:'None of it has been measured',on:'None of it',y:-90,z:74,i:1,c:'rose',tall:{t:'None of it has\nbeen measured',y:-150,z:88}}]},
 {say:'That Grade 12 room was not magic because of the syllabus. It was magic because of a teacher who was genuinely excited and had the room to show it.',bg:'maroon',
  show:[{s:'icon',draw:book,size:620,n:.42,c:['grey','lilac'],a:.4,depth:40,at:[0,-20,0]}],cam:{d:1080,orbit:.04,yaw:-.25},
  then:[{on:'It was magic',show:[{s:'being',pose:1,h:470,n:.3,c:['gold','hot'],a:.36,at:[0,20,0]},{s:'poly',lines:beams(40,330,1150).filter(l=>!(l[0][1]<0&&Math.abs(l[0][0])<215)),w:3,n:.34,c:['gold','ember','rose'],a:.32,at:[0,-40,-80]},{s:'crowd',cols:10,rows:2,dx:170,dz:150,h:200,n:.2,c:['blue','bone'],a:.24,at:[-40,310,160],tall:{at:[-40,350,120]}}],cam:{d:1140,pit:-.08},sw:420}],
  words:[{t:'genuinely excited',on:'genuinely excited',y:-345,z:92,i:1,c:'bone',tall:{y:-420}}]},
 {say:'Thirty to one is how a guide gets that room back, for every learner.',bg:'purple',mood:'hit',hold:1.8,
  show:[learner({at:[-90,150,260]}),{s:'being',h:350,n:.12,c:['gold','hot'],a:.42,at:[110,130,230]},...seats({p:{tall:small}})],cam:{d:1080,pit:-.2},
  then:[{on:'for every learner',show:[{s:'dots',pts:many,n:.64,c:['lilac','blue','lilac','bone'],a:1},{s:'dots',pts:ones,n:.3,c:['gold','hot'],a:.8}],cam:{d:1250,pit:-.36,orbit:.03,y:-40},sw:300}],
  words:[{t:'for every learner',on:'for every learner',y:-300,z:120,c:'bone',tall:{y:-400}}]},
]})}
