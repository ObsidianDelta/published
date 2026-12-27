// node shoot.cjs still <film> <wide|tall> 1,2,3      -> st/<film>-<shape>-<t>.jpg
// node shoot.cjs seg   <film> <wide|tall> from to out.mp4 [fps]   (frame numbers)
// node shoot.cjs info  <film>                         -> prints the plan (beats, times, length) as JSON
const {chromium}=require('playwright'),fs=require('fs'),{spawn}=require('child_process'),path=require('path');
(async()=>{const[,,m,film,shape,...a]=process.argv;
const A=['--allow-file-access-from-files','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--disable-web-security'];
const b=await chromium.launch(process.env.CHROME=='bundled'?{channel:'chromium',args:A}:{executablePath:process.env.CHROME||'/usr/bin/google-chrome',args:A});let bad=0;
const p=await b.newPage();p.on('pageerror',e=>{bad=1;console.error('ERR',e.message)});p.on('console',x=>console.log('LOG',x.text()));
await p.goto('file://'+path.resolve(__dirname,'film.html')+'?film='+film+'&shape='+(shape||'wide'));await p.evaluate(()=>window.ready);
const grab=async(t,q)=>Buffer.from((await p.evaluate(([t,q])=>{draw(t);return document.getElementById('c').toDataURL('image/jpeg',q)},[t,q])).split(',')[1],'base64');
if(m=='info'){console.log(JSON.stringify(await p.evaluate(()=>({slug:D.slug,tag:D.tag,key:D.key||50,major:!!D.major,dur:DUR,mark:TMARK,t0:T0,beats:BEATS.map(b=>({i:b.i,t0:b.t0,v0:b.v0,v1:b.v1,t1:b.t1,a:b.clip.a||0,say:b.say,est:!!b.clip.est,mood:b.mood||'',words:(b.words||[]).map(w=>b.when(w.on)),thens:(b.then||[]).map(w=>b.when(w.on)),pulses:(b.pulse||[]).map(w=>b.when(w.on))}))}))))}
else if(m=='still'){for(const t of a[0].split(',')){fs.writeFileSync(`st/${film}-${shape}-${(+t).toFixed(1).padStart(5,'0')}.jpg`,await grab(+t,.8))}}
else{const[f,to,out,fps='60']=a,ff=spawn('ffmpeg',['-y','-loglevel','error','-f','image2pipe','-framerate',fps,'-c:v','mjpeg','-i','-','-vf','noise=c0s=4:c0f=t,scale=out_color_matrix=bt709:out_range=tv,format=yuv420p','-c:v','libx264','-preset','veryfast','-crf','19','-maxrate','16M','-bufsize','24M','-threads','1','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709',out],{stdio:['pipe','inherit','inherit']});
for(let i=+f;i<+to;i++){if(!ff.stdin.write(await grab(i/+fps,.93)))await new Promise(r=>ff.stdin.once('drain',r))}ff.stdin.end();await new Promise(r=>ff.on('close',r))}
await b.close();process.exit(bad)})().catch(e=>{console.error('ERR',e&&e.stack||e);process.exit(1)});
