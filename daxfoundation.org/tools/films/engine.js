// The films' renderer: the front page's own light (src/lib/light/shaders.js), plus clouds of points
// that a film builds itself (people, words, things), a camera, and captions. Every frame is draw(t).
import {HOLE_VS,HOLE_FS,POINTS_VS,POINTS_FS,SOFT_FS,FINAL_FS} from './shaders.mjs';
const Q=new URLSearchParams(location.search),TALL=Q.get('tall')==='1',W=TALL?1080:1920,H=TALL?1920:1080;
const c=document.getElementById('c');c.width=W;c.height=H;const g=c.getContext('2d',{willReadFrequently:true});
const G=document.createElement('canvas');G.width=W;G.height=H;const gl=G.getContext('webgl2',{antialias:false,alpha:false,preserveDrawingBuffer:true});
gl.getExtension('EXT_color_buffer_float');gl.getExtension('EXT_color_buffer_half_float');
export const cl=(x,a=0,b=1)=>x<a?a:x>b?b:x,S=(t,a,b)=>{const x=cl((t-a)/(b-a));return x*x*(3-2*x)},on=(t,a,b,i=.6,o=.6)=>S(t,a,a+i)*(1-S(t,b-o,b)),mix=(a,b,k)=>a+(b-a)*k;
let sd=7;export const rnd=()=>{sd=(sd*1664525+1013904223)>>>0;return sd/4294967296};export const seed=x=>{sd=x>>>0;for(let i=0;i<5;i++)rnd()};
export{TALL,W,H};
const NP=200000,TW=1024,TH=Math.ceil(NP/TW),NG=24;
// ---------- shaders: the site's, with a camera and two film clouds added
const swap=(s,a,b)=>{if(!s.includes(a))throw new Error('shader text not found: '+a);return s.replace(a,b)};
let VS=swap(POINTS_VS,'vec4 shape(int k){',`uniform highp sampler2D uPA,uNA,uPB,uNB; uniform vec4 uGA[${NG}],uGB[${NG}],uHA[${NG}],uHB[${NG}]; uniform mat3 uCam; uniform vec3 uEye; uniform float uCD,uLoose;
vec4 cloud(bool b){ ivec2 i=ivec2(gl_VertexID%${TW},gl_VertexID/${TW}); vec4 P=b?texelFetch(uPB,i,0):texelFetch(uPA,i,0), N=b?texelFetch(uNB,i,0):texelFetch(uNA,i,0);
  int gr=int(N.w); vec4 go=b?uGB[gr]:uGA[gr], h=b?uHB[gr]:uHA[gr]; SZ=.6+fract(N.w)*4.; vec3 p=P.xyz,n=N.xyz;
  p+=h.z*(vec3(a.x,a.y,g(a.x+a.y))-.5)*vec3(2.6,2.,2.6)+h.z*.5*vec3(sin(uT*.6+a.x*30.),cos(uT*.5+a.y*30.),0.);
  p=ry(p,h.y)*go.w+go.xyz; n=ry(n,h.y); float L=P.w*h.x*(.82+.18*sin(uT*2.+a.x*90.));
  if(dot(n,n)>.1){ vec3 m=uCam*n; L*=(.13+.95*pow(1.-abs(m.z),1.7)+.42*max(0.,dot(m,normalize(vec3(-.55,.7,.45)))))*smoothstep(-.25,.2,m.z); }
  return vec4(p,L); }
vec4 shape(int k){ if(k>=8) return cloud(k==9);`);
VS=swap(VS,'float k=CAM/max(.35,CAM-q.z); px=uRes*uC.xy+q.xy*k*uC.z;','q.xyz=uCam*(q.xyz-uEye); float dz=uCD-q.z,k=CAM/max(.3,dz); px=uRes*uC.xy+q.xy*k*uC.z;');
VS=swap(VS,'float loose=sin(d*3.14159);','float loose=uLoose*sin(d*3.14159);');
VS=swap(VS,'float blur=abs(k-1.)*1.5;','float blur=abs(k*uCD/CAM-1.)*1.2; k=min(k,3.);');
VS=swap(VS,'if(CAM-q.z<.35) L=0.;','L*=smoothstep(.3,.8,dz); if(q.w<=0.) L=0.;');
VS=swap(VS,'gl_Position=vec4(px/uRes*2.-1.,0.,1.);','gl_Position=L*uFade<=1e-4?vec4(9.,9.,0.,1.):vec4(px/uRes*2.-1.,0.,1.);');
// the dot and the delta drawn over the hole can be turned down on their own; on a film the hole is a bare one at first
let HF=swap(HOLE_FS,'uniform vec2 uLean;','uniform vec2 uLean; uniform vec2 uDD;');HF=swap(HF,'L = L + dotl*1.6;','L = L + dotl*1.6*uDD.x;');HF=swap(HF,'*fall*(1.-uDive);','*fall*(1.-uDive)*uDD.y;');
function program(vs,fs){const p=gl.createProgram();for(const[ty,src]of[[gl.VERTEX_SHADER,vs],[gl.FRAGMENT_SHADER,fs]]){const s=gl.createShader(ty);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(s));gl.attachShader(p,s)}
 (vs===HOLE_VS?['p']:['a','reach','rest','skin','land']).forEach((n,i)=>gl.bindAttribLocation(p,i,n));gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(p));const u={};for(let i=0;i<gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);i++){const n=gl.getActiveUniform(p,i).name;u[n.replace('[0]','')]=gl.getUniformLocation(p,n)}return{p,u}}
const pHole=program(HOLE_VS,HF),pPts=program(VS,POINTS_FS),pSoft=program(HOLE_VS,SOFT_FS),pFin=program(HOLE_VS,FINAL_FS);
const quad=gl.createVertexArray();gl.bindVertexArray(quad);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
function surface(w,h){w=Math.round(w);h=Math.round(h);const tex=gl.createTexture(),fb=gl.createFramebuffer();gl.bindTexture(gl.TEXTURE_2D,tex);gl.texImage2D(gl.TEXTURE_2D,0,gl.R16F,w,h,0,gl.RED,gl.HALF_FLOAT,null);
 for(const[k,v]of[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,k,v);gl.bindFramebuffer(gl.FRAMEBUFFER,fb);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,tex,0);return{tex,fb,w,h}}
const HQ=.6,to={hole:surface(W*HQ,H*HQ),points:surface(W,H)};for(const[n,k]of[['near',4],['mid',8],['wide',16],['far',32]]){to[n]=surface(W/k,H/k);to[n+'2']=surface(W/k,H/k)}
const into=s=>{gl.bindFramebuffer(gl.FRAMEBUFFER,s?s.fb:null);gl.viewport(0,0,s?s.w:W,s?s.h:H)};
// ---------- the site's cloud: random numbers, hands, land
const HAND=16000,LAND=40000,STRIDE=24;let vao;
async function siteCloud(){seed(11);const raw=await(await fetch('light.bin')).arrayBuffer(),d=new Float32Array(NP*4);for(let i=0;i<d.length;i++)d[i]=rnd();vao=gl.createVertexArray();gl.bindVertexArray(vao);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,d,gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,4,gl.FLOAT,false,0,0);
 const src=new DataView(raw),dry=new Uint8Array(raw,HAND*16),pl=[];for(let i=0;i<LAND;i++)if(dry[i>>3]>>(i&7)&1)pl.push(i);const out=new DataView(new ArrayBuffer(NP*STRIDE));
 for(let i=0;i<NP;i++){const o=i*STRIDE,h=(i%HAND)*16;for(let k=0;k<6;k++)out.setInt16(o+k*2,src.getInt16(h+k*2,true),true);for(let k=12;k<16;k++)out.setUint8(o+k,src.getUint8(h+k));out.setInt8(o+15,src.getUint8(h+15)?127:0);const n=pl[Math.floor(rnd()*pl.length)]+.5+(rnd()-.5)*.02,y=1-2*n/LAND,q=Math.sqrt(1-y*y),lon=(Math.floor(n)+.5)*Math.PI*(3-Math.sqrt(5));[q*Math.sin(lon),y,q*Math.cos(lon)].forEach((v,k)=>out.setInt16(o+16+k*2,(v+(rnd()-.5)*.012)*16384,true))}
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,out.buffer,gl.STATIC_DRAW);for(const[at,n,ty,no,off]of[[1,3,gl.SHORT,false,0],[2,3,gl.SHORT,false,6],[3,4,gl.BYTE,true,12],[4,3,gl.SHORT,false,16]]){gl.enableVertexAttribArray(at);gl.vertexAttribPointer(at,n,ty,no,STRIDE,off)}}
// ---------- film clouds
let FIG,FI;const FN=30000,NAMES=['adult','stuck','bat','upright','guide','climb','elder','listen','hit'];
export class Cloud{constructor(){this.P=new Float32Array(TW*TH*4);this.N=new Float32Array(TW*TH*4);this.n=0}
 add(x,y,z,L=1,gr=0,sz=1,nx=0,ny=0,nz=0){if(this.n>=NP)return;const i=this.n++*4;this.P[i]=x;this.P[i+1]=y;this.P[i+2]=z;this.P[i+3]=L;this.N[i]=nx;this.N[i+1]=ny;this.N[i+2]=nz;this.N[i+3]=gr+cl((sz-.6)/4,0,.99);return this}
 // a person from figures.bin. n = points used; yaw, scale and place are baked in
 person(name,o={}){const j=NAMES.indexOf(name),b=j*FN*6,n=o.n||FN,s=o.s||1,y=o.yaw||0,cs=Math.cos(y),sn=Math.sin(y),m=o.mirror?-1:1;for(let i=0;i<n;i++){const k=n<FN?Math.floor(i*FN/n):i,a=b+k*3,q=b+FN*3+k*3,x=FIG[a]*m,z=FIG[a+2],nx=FIG[q]*m,nz=FIG[q+2],bd=Math.pow(rnd(),18);this.add((x*cs+z*sn)*s+(o.x||0),FIG[a+1]*s+(o.y||0),(-x*sn+z*cs)*s+(o.z||0),(o.L||1)*(1.35+3*bd),o.g||0,1+bd*.6,nx*cs+nz*sn,FIG[q+1],-nx*sn+nz*cs)}return this}
 line(a,b,n,L=1,gr=0,j=.004,sz=1){for(let i=0;i<n;i++){const u=rnd();this.add(mix(a[0],b[0],u)+(rnd()-.5)*j,mix(a[1],b[1],u)+(rnd()-.5)*j,mix(a[2],b[2],u)+(rnd()-.5)*j,L*(.5+4*Math.pow(rnd(),14)),gr,sz)}return this}
 path(f,n,L=1,gr=0,j=.004){for(let i=0;i<n;i++){const p=f(rnd());this.add(p[0]+(rnd()-.5)*j,p[1]+(rnd()-.5)*j,p[2]+(rnd()-.5)*j,L*(.5+4*Math.pow(rnd(),14)),gr,1)}return this}
 ball(x,y,z,r,n,L=1,gr=0){for(let i=0;i<n;i++){const u=rnd()*2-1,a=rnd()*6.2832,q=Math.sqrt(1-u*u);this.add(x+Math.cos(a)*q*r,y+u*r,z+Math.sin(a)*q*r,L,gr,1,Math.cos(a)*q,u,Math.sin(a)*q)}
  // two seams of a baseball, drawn as light
  for(let i=0;i<n*.5;i++){const t=rnd()*6.2832,A=.44;let v=[Math.cos(t)*(1-A)+Math.cos(3*t)*A*.0+A*Math.cos(t)*0,0,0];const al=.4,X=Math.cos(al)*Math.cos(t)*1,b=t;const yy=.62*Math.cos(2*b),R=Math.sqrt(1-yy*yy);v=[R*Math.cos(b+.25*Math.sin(2*b)*0),yy,R*Math.sin(b)];const w=1.01+.02*rnd();this.add(x+v[0]*r*w,y+v[1]*r*w,z+v[2]*r*w,L*2.6,gr,1,v[0],v[1],v[2])}return this}
 glow(x,y,z,r,n,L=1,gr=0){for(let i=0;i<n;i++){const u=rnd()*2-1,a=rnd()*6.2832,q=Math.sqrt(1-u*u),R=r*Math.sqrt(-2*Math.log(1-rnd()*.996))*.5;this.add(x+Math.cos(a)*q*R,y+u*R,z+Math.sin(a)*q*R,L,gr,1)}return this}
 // words as light: h = height of a capital
 text(str,h,o={}){const c2=document.createElement('canvas');c2.width=3000;c2.height=420;const q=c2.getContext('2d',{willReadFrequently:true});q.font=`${o.w||300} 260px ID`;q.letterSpacing=(o.ls||0)+'px';const w=Math.min(2960,q.measureText(str).width);q.fillStyle='#fff';q.fillText(str,20,300);const D=q.getImageData(0,0,3000,420).data,px=[],ed=[];
  const A=(x,y)=>D[(y*3000+x)*4+3]>120;for(let y=2;y<418;y++)for(let x=2;x<2998;x++)if(A(x,y)){if(!A(x-2,y)||!A(x+2,y)||!A(x,y-2)||!A(x,y+2))ed.push(x,y);else px.push(x,y)}
  const s=h/189,n=o.n||26000,al=o.align==='left'?0:o.align==='right'?w:w/2;for(let i=0;i<n;i++){const e=rnd()<.62&&ed.length,l=e?ed:(px.length?px:ed),k=Math.floor(rnd()*l.length/2)*2,bd=Math.pow(rnd(),16);this.add((l[k]-20+rnd()-al)*s+(o.x||0),(300-l[k+1]+rnd())*s-h/2+(o.y||0),(o.z||0)+(rnd()-.5)*(o.d||.03),(o.L||1)*((e?1:.5)+3*bd),o.g||0,1)}this.lastW=w*s;return this}
 done(){for(let i=this.n;i<NP;i++){const j=Math.floor(rnd()*this.n)*4,k=i*4;for(let q=0;q<3;q++)this.P[k+q]=this.P[j+q];this.P[k+3]=0;this.N[k+3]=this.N[j+3]}
  const tx=d=>{const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA32F,TW,TH,0,gl.RGBA,gl.FLOAT,d);for(const k of[gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(gl.TEXTURE_2D,k,gl.NEAREST);return t};this.tp=tx(this.P);this.tn=tx(this.N);this.P=this.N=null;return this}}
export const info=n=>FI[n];
const SHAPES={hole:0,fall:0,mark:1,sound:2,hand:3,rings:4,world:5,heart:6,out:7};
const rot=(yaw,pitch,roll=0)=>{const a=Math.cos(yaw),b=Math.sin(yaw),c1=Math.cos(pitch),d=Math.sin(pitch),e=Math.cos(roll),f=Math.sin(roll);
 // rows: roll * pitch * yaw
 const M=[[a,0,b],[d*b,c1,-d*a],[-c1*b,d,c1*a]],R=[[e*M[0][0]-f*M[1][0],e*M[0][1]-f*M[1][1],e*M[0][2]-f*M[1][2]],[f*M[0][0]+e*M[1][0],f*M[0][1]+e*M[1][1],f*M[0][2]+e*M[1][2]],M[2]];return R};
const CAM0={yaw:0,pitch:0,roll:0,eye:[0,0,0],d:4.2,x:.5,y:TALL?.42:.46,half:TALL?430:320};
const groups=(f,t)=>{const a=new Float32Array(NG*4),b=new Float32Array(NG*4);for(let i=0;i<NG;i++){const q=f?f(i,t)||{}:{};a.set([q.x||0,q.y||0,q.z||0,q.s??1],i*4);b.set([q.l??1,q.r||0,q.d||0,0],i*4)}return[a,b]};
let FILM;
function points(t){const sh=FILM.shots;let i=0;sh.forEach((s,k)=>{if(t>=s.t)i=k});const B=sh[i],m=i?cl((t-B.t)/(B.tr||2)):1,A=m<1?sh[i-1]:B;
 const cam=(s,q)=>({...CAM0,...(s.cam?s.cam(q):{})}),ca=cam(A,t),cb=cam(B,t),k=m*m*(3-2*m),v={};for(const n in CAM0)v[n]=Array.isArray(ca[n])?ca[n].map((z,j)=>mix(z,cb[n][j],k)):mix(ca[n],cb[n],k);
 const f=(A.fade?A.fade(t):1)*(1-k)+(B.fade?B.fade(t):1)*k;into(to.points);gl.clearColor(0,0,0,1);gl.clear(gl.COLOR_BUFFER_BIT);if(f<=.002)return;
 gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE);gl.useProgram(pPts.p);gl.bindVertexArray(vao);const u=pPts.u,p={turn:0,hi:[1,1,1],drop:0,spin:-.3,loose:1,grow:1.5,...(FILM.par?FILM.par(t):{})};if(B.loose!=null&&m<1)p.loose=B.loose;
 gl.uniform2f(u.uRes,W,H);gl.uniform1f(u.uT,t+(FILM.t0||20));gl.uniform1f(u.uFade,f);gl.uniform1f(u.uMix,m<1?m:0);gl.uniform1i(u.uA,A.k instanceof Cloud?8:SHAPES[A.k]);gl.uniform1i(u.uB,m<1?(B.k instanceof Cloud?9:SHAPES[B.k]):(A.k instanceof Cloud?8:SHAPES[A.k]));
 gl.uniform1f(u.uTurn,p.turn);gl.uniform3f(u.uHi,...p.hi);gl.uniform1f(u.uDrop,p.drop);gl.uniform1f(u.uHave,1);gl.uniform1f(u.uSpin,p.spin);gl.uniform1f(u.uScroll,t*.01);gl.uniform1f(u.uPx,1.2);gl.uniform1f(u.uGrow,p.grow);
 const b=mix(A.gain||1,B.gain||1,k);gl.uniform1f(u.uGain,.30*Math.min(2.4,(v.half/150)**1.5*(90000/NP))*b);gl.uniform3f(u.uC,v.x,1-v.y,v.half);gl.uniform3f(u.uP,0,0,0);gl.uniform1f(u.uLoose,p.loose);gl.uniform1f(u.uCD,v.d);gl.uniform3f(u.uEye,...v.eye);
 const R=rot(v.yaw,v.pitch,v.roll);gl.uniformMatrix3fv(u.uCam,false,[R[0][0],R[1][0],R[2][0],R[0][1],R[1][1],R[2][1],R[0][2],R[1][2],R[2][2]]);
 [[A,'uPA','uNA','uGA','uHA',0],[B,'uPB','uNB','uGB','uHB',2]].forEach(([s,a,n,ga,ha,o])=>{const x=s.k instanceof Cloud?s.k:ANY;gl.activeTexture(gl.TEXTURE0+o);gl.bindTexture(gl.TEXTURE_2D,x.tp);gl.uniform1i(u[a],o);gl.activeTexture(gl.TEXTURE1+o);gl.bindTexture(gl.TEXTURE_2D,x.tn);gl.uniform1i(u[n],o+1);const[q,h]=groups(s.g,t);gl.uniform4fv(u[ga],q);gl.uniform4fv(u[ha],h)});
 gl.drawArrays(gl.POINTS,0,NP);gl.disable(gl.BLEND)}
let ANY;
function frame(t){const h=FILM.hole?FILM.hole(t):null,wh=h&&h.fade>.003;points(t);
 if(wh){into(to.hole);gl.disable(gl.BLEND);gl.useProgram(pHole.p);gl.bindVertexArray(quad);const u=pHole.u;gl.uniform2f(u.uRes,to.hole.w,to.hole.h);gl.uniform1f(u.uT,t+20);gl.uniform1f(u.uFade,h.fade);gl.uniform1f(u.uDive,h.dive||0);gl.uniform2f(u.uLean,h.lx||0,h.ly||0);gl.uniform2f(u.uDD,h.dot??1,h.delta??1);gl.uniform3f(u.uView,h.x??.5,1-(h.y??(TALL?.42:.46)),(h.s||1)*(TALL?W*.95:H*.86)*HQ);gl.drawArrays(gl.TRIANGLES,0,3)}
 gl.bindVertexArray(quad);gl.useProgram(pSoft.p);const u=pSoft.u;gl.uniform1i(u.uOne,0);gl.uniform1i(u.uTwo,1);
 const blur=(o,a,b,sx,sy,cut)=>{into(o);gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,(b??a).tex);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,a.tex);gl.uniform2f(u.uTo,o.w,o.h);gl.uniform2f(u.uStep,sx/o.w,sy/o.h);gl.uniform1f(u.uBoth,b?1:0);gl.uniform1f(u.uCut,cut);gl.drawArrays(gl.TRIANGLES,0,3)};
 blur(to.near2,to.points,wh?to.hole:null,1,0,.12);blur(to.near,to.near2,null,0,1,0);for(const[f,n]of[['near','mid'],['mid','wide'],['wide','far']]){blur(to[n+'2'],to[f],null,1,0,0);blur(to[n],to[n+'2'],null,0,1,0)}
 into(null);gl.useProgram(pFin.p);const v=pFin.u;[['uHole',to.hole],['uPoints',to.points],['uNear',to.near],['uMid',to.mid],['uWide',to.wide],['uFar',to.far]].forEach(([n,s],i)=>{gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,s.tex);gl.uniform1i(v[n],i)});
 gl.uniform2f(v.uRes,W,H);gl.uniform1f(v.uT,t);gl.uniform1f(v.uK,1.25);gl.uniform1f(v.uHoleOn,wh?1:0);gl.drawArrays(gl.TRIANGLES,0,3)}
// ---------- words on the picture
export function type(str,x,y,size,a,o={}){if(a<=.003)return;g.save();g.globalAlpha=cl(a);g.font=`${o.w||300} ${size}px ID`;g.letterSpacing=(o.ls??-size*.012)+'px';g.textAlign=o.align||'center';g.textBaseline='alphabetic';g.shadowColor='#000';g.shadowBlur=size*.5;g.fillStyle=o.c||'#fff';const L=wrap(str,o.max||W*.88);L.forEach((l,i)=>{const yy=y+(i-(o.up?L.length-1:0))*size*1.2;g.fillText(l,x,yy);g.fillText(l,x,yy)});g.restore()}
function wrap(s,max){const w=x=>g.measureText(x).width,fit=(p,m)=>{const o=[];let l='';for(const x of p.split(' ')){const y=l?l+' '+x:x;if(l&&w(y)>m){o.push(l);l=x}else l=y}o.push(l);return o},out=[];for(const p of s.split('\n')){let b=fit(p,max);if(b.length>1){for(let m=max;m>max*.3;m-=max*.02){const f=fit(p,m);if(f.length>b.length)break;b=f}}out.push(...b)}return out}
export function chair(c,x,sy,fy,z,yaw,gr,L=.7,back=true){const r=.17,a=Math.cos(yaw),b=Math.sin(yaw),P=(u,y,v)=>[x+u*a+v*b,y,z-u*b+v*a],K=[[-r,-r],[r,-r],[r,r],[-r,r]];K.forEach((p,i)=>{const q=K[(i+1)%4];c.line(P(p[0],sy,p[1]),P(q[0],sy,q[1]),500,L,gr,.004);c.line(P(p[0],sy,p[1]),P(p[0],fy,p[1]),500,L*.8,gr,.004)});if(back){for(const u of[-r,r])c.line(P(u,sy,-r),P(u,sy+.42,-r-.04),450,L*.8,gr,.004);for(const h of[.2,.31,.42])c.line(P(-r,sy+h,-r-.03),P(r,sy+h,-r-.03),350,L*.8,gr,.004)}return c}
const CS=TALL?58:48;
function captions(t){for(const[a,b,s]of FILM.cap||[])if(t>=a-.15&&t<b+.25){const al=Math.min(S(t,a-.15,a+.1),1-S(t,b,b+.25)),cy=TALL?H*.81:H*.90,q=g.createRadialGradient(0,0,0,0,0,1);q.addColorStop(0,`rgba(0,0,0,${.72*al})`);q.addColorStop(.55,`rgba(0,0,0,${.5*al})`);q.addColorStop(1,'rgba(0,0,0,0)');g.save();g.translate(W/2,cy);g.scale(W*.5,H*(TALL?.075:.095));g.fillStyle=q;g.beginPath();g.arc(0,0,1,0,7);g.fill();g.restore();type(s,W/2,TALL?H*.80:H*.915,CS,Math.min(S(t,a-.15,a+.1),1-S(t,b,b+.25)),{w:500,ls:0,max:TALL?W*.86:W*.72,up:!TALL,c:'#f4f4f4'})}}
window.draw=t=>{frame(t);g.globalCompositeOperation='copy';g.drawImage(G,0,0);g.globalCompositeOperation='source-over';if(FILM.over)FILM.over(t);captions(t);const e=FILM.out?FILM.out(t):1;if(e<1){g.fillStyle=`rgba(0,0,0,${1-e})`;g.fillRect(0,0,W,H)}};
window.ready=(async()=>{await Promise.all(['300','500','700'].map(w=>document.fonts.load(w+' 40px ID')));FI=await(await fetch('figures.json')).json();FIG=new Float32Array(await(await fetch('figures.bin')).arrayBuffer());await siteCloud();seed(3);ANY=new Cloud();ANY.add(0,0,0,0);ANY.done();const f=await import('./film-'+Q.get('f')+'.js');let cap=[];try{cap=(await import('./cap-'+Q.get('f')+'.js')).default}catch{}FILM=f.make(cap);FILM.cap??=cap.CAP;window.DUR=FILM.dur})();
