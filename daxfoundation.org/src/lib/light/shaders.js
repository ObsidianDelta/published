// The two pictures behind the front page, both drawn on the visitor's own graphics chip.
//
// HOLE: a black hole, traced one light ray per pixel. Each ray is bent by gravity on its way
//   through, which is why the far side of the disc shows above and below the shadow. A dot
//   sits in the middle (preservation) and opens downward into a delta (expansion).
// POINTS: one cloud of points of light that rearranges itself into each idea on the page.
//
// Black and white only: the Foundation has not chosen its colours yet. When it does, tint
// `light` at the end of each fragment shader; nothing else needs to change.

export const HOLE_VS = `#version 300 es
in vec2 p; void main(){ gl_Position = vec4(p, 0., 1.); }`;

export const HOLE_FS = `#version 300 es
precision highp float;
uniform vec2 uRes; uniform float uT, uFade, uDive; uniform vec3 uView; // x,y centre (0..1), z scale in px
out vec4 o;
const float RIN = 2.7, ROUT = 9.5;
float hash(vec2 p){ p = fract(p*vec2(123.34, 456.21)); p += dot(p, p+45.32); return fract(p.x*p.y); }
float vnoise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x), mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x), f.y); }
// value noise that closes on itself every n cells around the disc
float ring(float r, float a, float n){ vec2 p=vec2(r,a*n); vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
  float a0=mod(i.y,n), a1=mod(i.y+1.,n);
  return mix(mix(hash(vec2(i.x,a0)),hash(vec2(i.x+1.,a0)),f.x), mix(hash(vec2(i.x,a1)),hash(vec2(i.x+1.,a1)),f.x), f.y); }
float disc(vec3 q, vec3 dir){
  float r = length(q.xz); if (r<RIN || r>ROUT) return 0.;
  float a = atan(q.z,q.x)/6.28318+.5;
  float k = (r-RIN)/(ROUT-RIN);
  float edge = smoothstep(0.,.05,k)*pow(1.-k,1.35);
  // threads: narrow tracks, each going round at its own speed, with beads of light on them
  float s = 0.;
  for (int l=0;l<2;l++){
    float K = l==0 ? 4.6 : 8.5, id = floor(r*K), f = fract(r*K)-.5;
    float w = 1.25*pow(r,-1.5), ph = fract(a - uT*w*.16 + hash(vec2(id,7.+float(l))));
    float n = floor(5.+9.*hash(vec2(id,3.)));
    float b = ring(id*3.7, ph, n*3.); b = pow(b,2.6);
    float bead = pow(ring(id*9.1+40., ph, n*14.), 9.)*2.4;
    s += (b*1.5+bead)*exp(-f*f*(l==0?9.:7.))*(l==0?1.:.65);
  }
  float haze = .16+.34*ring(r*1.3, fract(a - uT*.018), 9.);
  // the side turning toward us is brighter
  vec3 v = normalize(vec3(-q.z,0.,q.x)); float beam = pow(clamp(1.+.62*dot(v,-dir)*pow(RIN/r,.5),.2,2.),3.);
  return (s+haze)*edge*beam*1.15*pow(RIN/r,.55)*1.9;
}
float stars(vec3 d){
  float s=0.; vec2 u=vec2(atan(d.z,d.x)*14., d.y*30.);
  for(int l=0;l<2;l++){ vec2 i=floor(u), f=fract(u)-.5; float h=hash(i+float(l)*17.);
    vec2 off=vec2(hash(i+3.1),hash(i+9.7))-.5; float dd=length(f-off*.7);
    s+=step(.84,h)*smoothstep(.10,.0,dd)*(.25+.75*hash(i+21.))*(.75+.25*sin(uT*1.3+h*90.)); u=u*1.9+7.; }
  return s;
}
void main(){
  vec2 uv = (gl_FragCoord.xy - uView.xy*uRes)/uView.z;
  float D = mix(17.,6.2,uDive), el = .235+.05*sin(uT*.07)+.5*uDive, az = uT*.02;
  vec3 ro = D*vec3(cos(el)*sin(az), sin(el), cos(el)*cos(az));
  vec3 fw=-normalize(ro), rt=normalize(cross(fw,vec3(0,1,0))), up=cross(rt,fw);
  float roll=-.10; mat2 m=mat2(cos(roll),-sin(roll),sin(roll),cos(roll)); vec2 q2=m*uv;
  vec3 v = normalize(fw*1.0 + (rt*q2.x + up*q2.y));
  vec3 x=ro, h=cross(x,v); float h2=dot(h,h), L=0., thru=1., minr=99.; bool fell=false;
  for(int i=0;i<110;i++){
    float r=length(x); minr=min(minr,r);
    if(r<1.){ fell=true; break; }
    if(r>D+3. && dot(x,v)>0.) break;
    float dt = r>ROUT+1. ? max(.35,(r-ROUT)*.8) : clamp(.11*r,.05,.6);
    vec3 a=-1.5*h2*x/pow(r,5.);
    vec3 xn=x+v*dt+.5*a*dt*dt; v+=a*dt;
    if(x.y*xn.y<0.){ vec3 c=mix(x,xn,x.y/(x.y-xn.y)); float e=disc(c,normalize(v)); L+=thru*e; thru*=1.-clamp(e*.55,0.,.75); }
    x=xn;
  }
  if(!fell) L += thru*stars(normalize(v))*.8*smoothstep(1.4,2.2,minr);
  // the ring: light that went all the way round once
  float R=length(uv), shadow=2.6/D; 
  // the dot, kept
  float beat=.85+.15*sin(uT*1.9)*sin(uT*.95);
  float dpx=R*uView.z/uRes.x*400.; dpx=R/shadow;
  float dotl=smoothstep(.085,.055,dpx)+ .55*exp(-dpx*dpx*22.)*beat + .10*exp(-dpx*3.)*beat;
  L = L + dotl*1.6;
  // the delta: from the dot, opening downward
  float y=-uv.y/shadow, xx=uv.x/shadow;
  if(y>0.){
    float s=xx/max(y,.001)/.62; // -1..1 across the opening
    float in1=smoothstep(1.03,.97,abs(s));
    float rays=0.; float c=s*26.; float id=floor(c), f=fract(c)-.5; float hh=hash(vec2(id,5.));
    float along=fract(y*.12/(1.+.4*hh)-uT*(.05+.07*hh)+hh);
    rays=exp(-f*f*30.*min(1.,.25+y*.3))*(.20+.45*hh)*(.5+1.9*pow(along,7.));
    float edge=exp(-pow((abs(s)-1.)*y*7.,2.))*1.15+exp(-abs(abs(s)-1.)*y*1.6)*.16;
    float fall=exp(-y*.23)*smoothstep(0.,.35,y);
    L += (in1*(rays*.75+.05)+edge)*fall*(1.-uDive);
  }
  float light = 1.-exp(-L*1.25);
  light = pow(light, .94)*uFade;
  light += (hash(gl_FragCoord.xy+fract(uT))-.5)/255.;
  o = vec4(vec3(light),1.);
}`;

// a.x thread 0..1, a.y place along the thread 0..1, a.z and a.w random 0..1
export const POINTS_VS = `#version 300 es
precision highp float;
in vec4 a;
uniform vec2 uRes; uniform float uT, uFade, uMix, uTurn, uPx, uGrow; uniform int uA, uB; uniform vec3 uC, uHi; // uC: centre x, y (0..1) and half size in px
out float vL;
const float TAU=6.28318530718;
vec3 rx(vec3 p,float t){float c=cos(t),s=sin(t);return vec3(p.x,p.y*c-p.z*s,p.y*s+p.z*c);}
vec3 ry(vec3 p,float t){float c=cos(t),s=sin(t);return vec3(p.x*c+p.z*s,p.y,-p.x*s+p.z*c);}
vec3 rz(vec3 p,float t){float c=cos(t),s=sin(t);return vec3(p.x*c-p.y*s,p.x*s+p.y*c,p.z);}
float g(float x){return fract(sin(x*127.1)*43758.5453);}
// 21 points of a hand, open, palm to us (the Gesture Lab reads the same 21)
const vec2 H[21]=vec2[21](vec2(0,-.95),vec2(-.30,-.72),vec2(-.56,-.42),vec2(-.76,-.18),vec2(-.94,.02),
 vec2(-.27,.02),vec2(-.34,.42),vec2(-.38,.68),vec2(-.41,.92),vec2(-.03,.07),vec2(-.03,.52),vec2(-.03,.82),vec2(-.03,1.08),
 vec2(.19,.01),vec2(.24,.42),vec2(.27,.69),vec2(.29,.93),vec2(.39,-.12),vec2(.50,.18),vec2(.57,.39),vec2(.63,.59));

vec4 shape(int k){ // xyz place, w brightness
  float th=a.x, s=a.y, r=a.z, r2=a.w; vec3 p; float L=1.;
  if(k==0){ // dust falling in, the way the hole left it
    float u=fract(s+uT*.03*(.6+r)); float R=mix(2.6,.25,pow(u,.7)); float an=th*TAU+3.2/(R+.35)+uT*.1;
    p=vec3(cos(an)*R,(r2-.5)*.22*R,sin(an)*R); p=rx(p,.5); L=.35+.9*pow(u,3.);
  } else if(k==1){ // the mark: ring, delta, dot, apart and then one
    float e=1.-uTurn; vec2 q; float c, sc=1., small=uGrow<1.?.36:.72;
    if(r<.50){ float n=floor(th*13.)/12.-.5, an=s*TAU+uT*.05; // threads of light wound round each other
      float w=n*.26*cos(an*1.5+uT*.25+.6)+.022*sin(an*4.+n*9.+uT*.6); q=vec2(cos(an),sin(an))*(1.+w); c=-1.;
      L=(.34+1.9*pow(g(floor(s*140.)+floor(th*13.)*7.),9.))*uHi.x; sc=mix(1.,small,sin(e*1.5708)); }
    else if(r<.90){ float n=floor(th*9.)/8.-.5, t=fract(s+uT*.012)*3.; int i=int(t); float f=fract(t);
      vec2 A=vec2(0,.70),Bb=vec2(.63,-.42),C=vec2(-.63,-.42);
      q= i==0?mix(A,Bb,f): i==1?mix(Bb,C,f):mix(C,A,f);
      vec2 dir= i==0?normalize(Bb-A): i==1?normalize(C-Bb):normalize(A-C);
      q+=vec2(-dir.y,dir.x)*n*.12*sin(f*3.1416)*cos(f*4.+uT*.35+float(i)); c=0.;
      L=(.42+1.9*pow(g(floor(s*160.)+floor(th*9.)*11.),9.))*uHi.z; sc=mix(1.,small,sin(e*1.5708)); }
    else { float an=th*TAU, R=.034*sqrt(-2.*log(1.-s*.995)); if(r2>.7) R*=2.6; q=vec2(cos(an),sin(an))*R; c=1.; L=(r2>.7?.16:.75)*uHi.y; }
    // seen from the side they stand apart; turn, and they line up
    p=vec3(q*sc+vec2(c*sin(e*1.5708)*uGrow,0.),0.)*(uGrow<1.?.92:1.);
  } else if(k==2){ // sound: strings, two notes answering
    float x=(s-.5)*2., n=floor(th*34.)/33.; float env=pow(cos(x*1.5708),1.4);
    float call=.5+.5*sin(uT*.9), ans=1.-call;
    float w=sin(x*7.+uT*2.1+n*2.6)*call+sin(x*10.5-uT*2.6+n*3.4)*ans;
    p=vec3(x*uRes.x*.51/uC.z,(w*.36*(.35+.65*n)+(n-.5)*.20*sin(x*3.+uT*.5))*env+(r-.5)*.006,0.);
    L=.28+.55*env+1.6*pow(g(floor(s*160.-uT*3.*(n-.5))+n*91.),16.);
  } else if(k==3){ // movement: a hand of light, waving, with where it has just been
    float gh=floor(th*th*7.), tt=uT-gh*.13; vec2 q; float rim;
    if(r<.30){ // the palm, threads from the wrist to the knuckles
      float n=floor(r/.30*15.)/14.; vec2 w0=mix(vec2(-.20,-1.12),vec2(.27,-1.10),n);
      vec2 k1= n<.36?mix(vec2(-.38,.02),H[9],n/.36): n<.68?mix(H[9],H[13],(n-.36)/.32): mix(H[13],vec2(.50,-.14),(n-.68)/.32);
      vec2 mid=mix(vec2(-.42,-.50),vec2(.47,-.62),n); q=mix(mix(w0,mid,s),mix(mid,k1,s),s); rim=(pow(abs(n*2.-1.),4.)*.8+.22)*smoothstep(0.,.3,s)*(1.-.75*smoothstep(.75,1.,s));
    } else { // five fingers, each a tube of threads, rounded at the tip
      float f=floor((r-.30)/.70*4.999); int i0=f<.5?1:int(f)*4+1; float u=s*3.; int j=int(min(u,2.)); 
      vec2 A=H[i0+j],Bb=H[i0+j+1]; float fu=u-float(j); q=mix(A,Bb,fu);
      vec2 d1=normalize(H[i0+3]-H[i0]), nr=vec2(-d1.y,d1.x); float n=floor(r2*7.)/6.*2.-1.;
      float wd=(f<.5?.105:f>3.5?.078:.095)*(1.-.22*s); q+=nr*n*wd*sqrt(max(0.,1.-pow(max(0.,(s-.86)/.14),2.)));
      rim=(pow(abs(n),3.)*.75+.25)*(f<.5?smoothstep(.0,.35,s):smoothstep(-.06,.22,s));
    }
    float w=.30*sin(tt*1.5)*(.35+.65*smoothstep(-1.,1.,q.y));
    vec2 o=q-vec2(0,-1.15); o=vec2(o.x*cos(w)-o.y*sin(w),o.x*sin(w)+o.y*cos(w)); q=o+vec2(0,-1.15);
    p=vec3(q*.92+vec2(.06,.02),0.); p=ry(p,.35*sin(tt*.6));
    L=(gh==0.?1.2:.42*pow(1.-gh/7.,1.4))*rim*(.6+2.2*pow(g(floor(s*50.)+floor(r*90.)*3.),10.));
  } else if(k==4){ // memory: rings, one for each year kept
    float n=floor(th*30.)+1.; float grow=n/30.; float an=s*TAU;
    float R=grow*1.12+.045*sin(an*3.+n*.22+1.)*grow+.03*sin(an*5.-n*.31)*grow+.012*sin(an*11.+n)*grow+.012*sin(uT*.7-n*.45);
    p=vec3(cos(an)*R,sin(an)*R*.94,0.); p+=(vec3(r,r2,.5)-.5)*.007; p=rx(p,-.35+.08*sin(uT*.2)); p=rz(p,uT*.015);
    L=(.34+1.0*pow(.5+.5*sin(uT*.8-n*.42),6.))*(.4+.6*g(n))*(.7+1.6*pow(g(floor(an*24.)+n*7.),5.));
  } else if(k==5){ // everyone: a world of single lights
    float z=1.-2.*fract(th*1.0+r*.618), an=s*TAU; float q=sqrt(max(0.,1.-z*z)); p=vec3(cos(an)*q,z,sin(an)*q)*1.05;
    if(r2>.62){ // threads between two people, lifting off the surface and landing
      float id=floor(th*34.); float t0=g(id)*TAU,t1=t0+.6+g(id+9.)*1.5; float z0=g(id+3.)*1.5-.75,z1=g(id+5.)*1.5-.75;
      vec3 A=vec3(cos(t0)*sqrt(1.-z0*z0),z0,sin(t0)*sqrt(1.-z0*z0)),C=vec3(cos(t1)*sqrt(1.-z1*z1),z1,sin(t1)*sqrt(1.-z1*z1));
      p=normalize(mix(A,C,s))*1.05*(1.+.17*sin(s*3.1416)); L=.42+2.6*pow(fract(s-uT*(.12+.1*g(id+1.))),9.);
    } else L=.35+1.5*pow(g(floor(r*4000.)),7.)*(.6+.4*sin(uT*2.+r2*90.));
    p=ry(p,uT*.09); p=rx(p,.32); L*=.30+.70*smoothstep(-1.,.9,p.z);
  } else { // out: every point on its own way, wider than it began
    float an=th*TAU, d=fract(r+uT*.02); float R=.1+d*3.4; p=vec3(cos(an)*R,sin(an)*R*1.3,(s-.5)*2.); L=.45*sin(d*3.1416)*(.3+pow(r2,4.));
  }
  return vec4(p,L);
}
void main(){
  vec4 A=shape(uA), Bq=shape(uB);
  float d=clamp(uMix*1.5-a.w*.5,0.,1.); d=d*d*(3.-2.*d);
  vec4 q=mix(A,Bq,d);
  float loose=sin(d*3.14159); // between two shapes the light drifts
  q.xyz+=loose*.35*vec3(sin(a.x*40.+uT*.4),cos(a.y*37.+uT*.5),sin(a.z*50.));
  vec2 px=uRes*uC.xy+q.xy*uC.z;
  gl_Position=vec4(px/uRes*2.-1.,0.,1.);
  float big=step(.985,a.w); gl_PointSize=uPx*(2.2+a.z*1.2+big*4.5)*(1.+q.z*.12);
  vL=q.w*uFade*(.75+.5*big);
}`;
export const POINTS_FS = `#version 300 es
precision mediump float; in float vL; out vec4 o; uniform float uGain;
void main(){ float d=length(gl_PointCoord-.5)*2.; if(d>1.) discard;
  float l=(smoothstep(.55,.05,d)+.16*(1.-d)*(1.-d))*vL*uGain; o=vec4(vec3(l),1.); }`;
