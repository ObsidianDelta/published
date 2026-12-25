// The pictures behind the front page, all drawn on the visitor's own graphics chip.
//
// HOLE: a black hole, traced one light ray per pixel. Each ray is bent by gravity on its way
//   through, which is why the far side of the disc shows above and below the shadow. A dot
//   sits in the middle (preservation) and opens downward into a delta (expansion).
// POINTS: one cloud of points of light, in real depth, that rearranges itself into each idea
//   on the page. The hands and the land come from public/figures/front/light.bin, which
//   tools/light-data.py makes.
// SOFT, FINAL: the glow around bright light, and the finished picture.
//
// Black and white on purpose. We have not worked out the colours of love yet, and the page
// says so. When the research has them, tint `light` in FINAL; nothing else needs to change.

export const HOLE_VS = `#version 300 es
in vec2 p; void main(){ gl_Position = vec4(p, 0., 1.); }`;

export const HOLE_FS = `#version 300 es
precision highp float;
uniform vec2 uRes; uniform float uT, uFade, uDive; uniform vec2 uLean; uniform vec3 uView; // x,y centre (0..1), z scale in px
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
  float D = mix(17.,6.2,uDive), el = .235+.05*sin(uT*.07)+.5*uDive+uLean.y*.16, az = uT*.02+uLean.x*.3;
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
  o = vec4(vec3(L*uFade),1.);
}`;

// a.x thread 0..1, a.y place along the thread 0..1, a.z and a.w random 0..1
export const POINTS_VS = `#version 300 es
precision highp float;
// a: x thread 0..1, y place along the thread 0..1, z and w random 0..1
// reach, rest: the same place on a hand, reaching and at rest; skin: its normal, and w = 1 on a
// contour thread; land: a place on dry land, on a ball of radius 1
in vec4 a; in vec3 reach, rest, land; in vec4 skin;
uniform vec2 uRes; uniform float uT, uFade, uMix, uTurn, uPx, uGrow, uDrop, uHave, uScroll, uGain, uSpin;
uniform int uA, uB; uniform vec3 uC, uHi, uP; // uC: centre x, y (0..1), half size in px. uP: finger x, y in px, strength
out float vL; out float vSoft;
const float TAU=6.28318530718, CAM=4.2;
float SZ; // size of this point, set by shape()
vec3 rx(vec3 p,float t){float c=cos(t),s=sin(t);return vec3(p.x,p.y*c-p.z*s,p.y*s+p.z*c);}
vec3 ry(vec3 p,float t){float c=cos(t),s=sin(t);return vec3(p.x*c+p.z*s,p.y,-p.x*s+p.z*c);}
vec3 rz(vec3 p,float t){float c=cos(t),s=sin(t);return vec3(p.x*c-p.y*s,p.x*s+p.y*c,p.z);}
float g(float x){return fract(sin(x*127.1)*43758.5453);}
float bell(float x,float w){return exp(-x*x/(w*w));}
vec3 gauss(){ float R=sqrt(-2.*log(1.-a.y*.996)), z=a.z*2.-1., q=sqrt(1.-z*z); return R*vec3(cos(a.x*TAU)*q,sin(a.x*TAU)*q,z); }
// a resting heart: two sounds, then quiet
float beat(float t){ float p=fract(t*.92); return bell(p-.10,.055)+.6*bell(p-.36,.07); }

vec4 shape(int k){ // xyz place, w brightness
  float th=a.x, s=a.y, r=a.z, r2=a.w; vec3 p; float L=1.; SZ=1.;
  if(k==0){ // the fall: threads of beaded light, flown through toward one bright point
    if(r2>.93){ p=gauss()*(.012+.05*uDrop*uDrop)*(r<.3?3.:1.); L=.5+1.2*uDrop; }
    else {
      float id=floor(th*64.), u=fract(s-uT*.035-uDrop*1.25), z=.34+15.*u*u;
      float an=id/64.*TAU+.35*g(id)+z*.13+uT*.03, R=1.25+.75*g(id+4.);
      vec2 q=vec2(cos(an),sin(an))*R*(1.+.12*sin(z*1.4+id+uT*.5))+.28*vec2(sin(z*.5+uT*.21),cos(z*.43+uT*.17));
      q+=(vec2(r,r2)-.5)*.03; p=vec3(q*1.7/z,0.);
      float bead=pow(g(floor(s*90.)+id*13.),14.);
      SZ=clamp(1.5/z,.45,5.)*(1.+bead*.8); L=(1.15+8.*bead)*smoothstep(.34,.7,z)*(1.-.75*u)*(.5+.8*g(id+8.))/(.55+.45*SZ);
    }
  } else if(k==1){ // the mark: ring, delta, dot, apart and then one
    float e=1.-uTurn, sc=mix(1.,uGrow<1.?.60:.84,sin(e*1.5708)), c; vec3 q;
    if(r<.52){ float id=floor(th*17.), n=id/16.-.5, an=s*TAU+uT*.05; // threads wound round each other
      float w=an*2.+id*.9+uT*.35, tube=.035+.12*abs(n);
      q=vec3(vec2(cos(an),sin(an))*(1.+tube*cos(w)+.02*sin(an*5.+id*9.+uT*.6)),tube*1.3*sin(w)); c=-1.;
      float bead=pow(g(floor(s*170.)+id*7.),11.); L=(.30+2.8*bead)*uHi.x; SZ=1.+bead; }
    else if(r<.88){ float id=floor(th*13.), n=id/12.-.5, t=fract(s+uT*.012)*3.; int i=int(t); float f=fract(t);
      vec2 A=vec2(0,.70),B=vec2(.63,-.42),C=vec2(-.63,-.42);
      vec2 v= i==0?mix(A,B,f): i==1?mix(B,C,f):mix(C,A,f), dir= i==0?normalize(B-A): i==1?normalize(C-B):normalize(A-C);
      float w=f*9.42+id*1.3+uT*.4, tube=.10*abs(n)*sin(f*3.1416)+.006; c=0.;
      q=vec3(v+vec2(-dir.y,dir.x)*tube*cos(w),tube*1.4*sin(w));
      float bead=pow(g(floor(s*190.)+id*11.),11.); L=(.36+2.8*bead)*uHi.z; SZ=1.+bead; }
    else { q=gauss()*(r2>.75?.07:.026); c=1.; L=(r2>.75?.3:1.3)*uHi.y*(1.+.25*beat(uT)); }
    p=q*sc; p.z-=c*uGrow*sin(e*1.5708); // one behind the other: turn, and they line up
    p=ry(p,-e*1.12+.10*sin(uT*.27)*(.3+e)); p.x+=.14*e; p=rx(p,.10*e+.05*sin(uT*.21)); if(uGrow<1.) p*=.94;
  } else if(k==2){ // sound: a field of strings, and two voices answering across it
    float id=floor(th*70.), n=id/69.; float z=1.7-8.2*pow(n,1.25), x=(s-.5)*(6.+7.*n), far=uGrow<1.?.72:1.5;
    float d1=length(vec2(x+far,(z+.6)*.8)), d2=length(vec2(x-far,(z+.6)*.8));
    float c1=.55+.45*sin(uT*.8), c2=1.1-c1;
    float h=c1*sin(d1*6.2-uT*3.1)*exp(-d1*.42)+c2*sin(d2*8.6-uT*3.7)*exp(-d2*.42);
    float up=c1*exp(-d1*d1*9.)+c2*exp(-d2*d2*9.);
    p=vec3(x,h*.36+up*.42-.35,z)+(vec3(r,r2,g(r+r2))-.5)*.012;
    float bead=pow(g(floor(s*230.)+id*91.),18.);
    L=(.45+2.6*smoothstep(-.1,.95,h)+2.4*up+4.*bead*(.3+max(h,0.)))*(1.-.72*n)*smoothstep(0.,.07,s)*smoothstep(1.,.93,s); SZ=1.+bead;
    p=rx(p,.40);
  } else if(k==3){ // movement: two hands of light, reaching
    bool right=r>.5; float near=.5+.5*sin(uT*.55); // they come close, and draw back a little
    float gap=mix(.19,.055,near);
    if(r2>.94){ // what passes between them
      float f=th*2.-1.; if(r<.55){ p=gauss()*.020*(.8+.8*near); L=.5+1.5*near; }
      else { float id=floor(r*60.); p=vec3(f*gap*1.05,(1.-f*f)*.07*sin(id*2.4+uT*(2.+g(id)*3.))+.012*sin(f*19.+uT*8.+id),(1.-f*f)*.07*cos(id*1.7+uT*2.)); L=1.1*near+.15; }
    } else {
      float open=right?.62-.30*near:.10+.12*sin(uT*.4);
      vec3 q=mix(reach,rest,open)/16384., n=skin.xyz, tip=mix(vec3(0),vec3(-.085,-.30,.02),open);
      q-=tip; q+=(vec3(th,s,g(th+s))-.5)*.006;
      float roll=right?.55:-.35; q=rx(q,roll); n=rx(n,roll);
      float lift=right?.24+.03*sin(uT*.5):-.20+.03*sin(uT*.43); q=rz(q,-lift); n=rz(n,-lift);
      q.x-=gap*.5; if(right){ q.x=-q.x; n.x=-n.x; }
      vec3 to=-q; float d=length(to); // lit by the spark between them, and along the edge
      float lit=max(0.,dot(n,to/d))/(1.+16.*d*d)*(1.2+2.6*near), rim=pow(1.-abs(n.z),2.2), front=smoothstep(-.25,.25,n.z);
      float bead=pow(g(floor(th*4000.)),20.);
      L=((.07+.20*max(0.,dot(n,normalize(vec3(right?.5:-.5,.75,.45))))+.75*rim)*(skin.w>.5?1.7:.75)+lit*2.+bead*1.4)*mix(.12,1.,front);
      L*=1.9*smoothstep(1.62,1.0,abs(q.x)); p=q; SZ=.8+bead;
    }
    p*=uGrow<1.?1.5:1.85; p=ry(p,.16*sin(uT*.23));
    if(uHave<.5&&r2<=.94) L=0.;
  } else if(k==4){ // memory: rings kept year by year, with the oldest at the bottom, still lit
    if(r2>.93){ float u=fract(s+uT*.05*(.6+r)); float an=th*TAU+u*5.; float R=.03+.30*u*r; p=vec3(cos(an)*R,sin(an)*R,-1.5+2.9*u); L=1.5*sin(u*3.1416)*(1.-.4*u); SZ=1.3; }
    else { float id=floor(th*44.)+1., grow=id/44., an=s*TAU;
      float R=.07+grow*1.18+(.045*sin(an*3.+id*.16+1.)+.03*sin(an*5.-id*.22)+.012*sin(an*11.+id))*grow;
      float wave=pow(.5+.5*sin(uT*1.1-id*.30),8.);
      p=vec3(cos(an)*R,sin(an)*R,-1.5*pow(1.-grow,1.3)+.05*wave+.02*sin(an*9.+id+uT)*grow); p+=(vec3(r,r2,g(r))-.5)*.010;
      float bead=pow(g(floor(an*40.)+id*7.),12.);
      L=(.20+1.0*wave)*(.35+.65*g(id))+2.0*bead*(.4+wave)+.5*bell(grow,.16); SZ=1.+bead; }
    p=rz(p,uT*.05); p=rx(p,-.92+.10*sin(uT*.2)); p.y+=.12;
  } else if(k==5){ // everyone: the Earth, and people reaching each other across it
    float day=1.;
    if(r2>.86){ // threads between two places, lifting off and landing
      float id=floor(th*46.); vec3 A=normalize(vec3(g(id)-.5,(g(id+3.)-.35)*.9,g(id+7.)-.5)), C=normalize(A+1.1*(vec3(g(id+11.),g(id+13.),g(id+17.))-.5)*1.6);
      p=normalize(mix(A,C,s))*(1.+.26*length(A-C)*sin(s*3.1416)); float run=pow(fract(s-uT*(.10+.12*g(id+1.))+g(id+2.)),11.); L=.22+3.2*run; SZ=1.+run*1.2;
    } else if(r2>.74||uHave<.5){ // the sea: lines of latitude, barely there
      float z=(floor(th*37.)+.5)/18.5-1., q=sqrt(1.-z*z); p=vec3(cos(s*TAU)*q,z,sin(s*TAU)*q); L=.30; SZ=.8;
    } else { p=land/16384.*(1.+.006*(r-.5)); float city=pow(g(floor(th*9000.)),16.); L=.62+3.*city*(.7+.3*sin(uT*2.+r*90.)); SZ=.95+city; }
    p=ry(p,uSpin); p=rx(p,.36);
    day=.38+.75*smoothstep(-.6,.8,dot(normalize(p),normalize(vec3(-.65,.45,.6))));
    L*=day*mix(.10,1.,smoothstep(-.12,.22,p.z))*(1.+1.1*pow(1.-clamp(abs(p.z),0.,1.),4.));
    p*=1.14;
  } else if(k==6){ // a heart, beating
    float b=beat(uT);
    if(r2>.90){ // each beat goes out into the dark
      float ph=fract(uT*.92+.0), n=floor(r*3.); float u=(ph+n)/3.; float t=s*TAU, sn=sin(t);
      p=vec3(sn*sn*sn*.96,(13.*cos(t)-5.*cos(2.*t)-2.*cos(3.*t)-cos(4.*t))/16.7+.13,0.)*(1.05+u*2.1); p+=(vec3(th,r,g(th))-.5)*.02; L=.55*pow(1.-u,2.); SZ=1.+u; }
    else { float id=floor(th*46.), v=(id+.5)/46.*3.14159, t=s*TAU+uT*.03, sv=sin(v);
      p=vec3(sv*(15.*sin(t)-4.*sin(3.*t)),sv*(15.*cos(t)-5.*cos(2.*t)-2.*cos(3.*t)-cos(4.*t)),8.6*cos(v))/17.; p.y+=.12;
      p+=(vec3(r,r2,g(r+r2))-.5)*.012;
      float bead=pow(g(floor(s*150.)+id*17.),11.), run=pow(.5+.5*sin(t*2.-uT*2.2+id*.33),10.);
      L=.17+2.4*bead+.7*run+.55*b*(.4+sv); SZ=1.+bead; p*=1.+.085*b; }
    float turn=.55*sin(uT*.31); if(r2<=.90) p=ry(p,turn); p=rx(p,.08); L*=.35+.65*smoothstep(-.7,.6,p.z); p*=.98; p.y+=.05;
  } else { // out: a galaxy, slow, behind the last words
    if(r2>.90){ p=gauss()*vec3(.22,.22,.12); L=.35; }
    else { float R=.12+3.3*pow(s,.8), arm=floor(th*3.)/3.*TAU; float an=arm+2.7*log(R+.18)-uT*.035+(r-.5)*(r-.5)*(r-.5)*7.;
      p=vec3(cos(an)*R,sin(an)*R,(r2-.5)*.22*exp(-R*.4)); float st=pow(g(r*991.+th*77.),18.); L=(.10+1.2*st)*exp(-R*.42); SZ=1.+st; }
    p=rx(p,-1.02); p=rz(p,-.28);
  }
  return vec4(p,L);
}
void main(){
  float dpr=uPx; vec2 px; float size, L;
  if(a.w<.012){ // a few far stars, always there; they slide slower than the page
    float deep=a.z; px=vec2(a.x,fract(a.y+uScroll*(.02+.10*deep)))*uRes; L=(.10+.55*pow(g(a.y),6.))*(.7+.3*sin(uT*(.5+a.z)+a.x*80.)); size=.9+1.5*deep*deep;
  } else {
    vec4 A=shape(uA); float sA=SZ; vec4 B=A; float sB=sA; if(uB!=uA){ B=shape(uB); sB=SZ; }
    float d=clamp(uMix*1.5-a.z*.5,0.,1.); d=d*d*(3.-2.*d);
    vec4 q=mix(A,B,d); size=mix(sA,sB,d);
    float loose=sin(d*3.14159); // between two shapes the light drifts and swirls
    q.xyz+=loose*.45*vec3(sin(a.x*40.+uT*.4),cos(a.y*37.+uT*.5),sin(a.z*50.)); q.xyz=ry(q.xyz,loose*.9);
    float k=CAM/max(.35,CAM-q.z); px=uRes*uC.xy+q.xy*k*uC.z;
    float blur=abs(k-1.)*1.5; size*=k*(1.+blur*.5*step(.5,a.y)); L=q.w/(1.+blur*.35); // near and far go soft
    if(CAM-q.z<.35) L=0.;
  }
  vec2 v=px-uP.xy; float push=uP.z*exp(-dot(v,v)/(uC.z*uC.z*.16)); // light moves out of the way of a finger
  px+=v/max(length(v),1.)*push*uC.z*.20; L*=1.+push*.9;
  gl_Position=vec4(px/uRes*2.-1.,0.,1.);
  gl_PointSize=clamp(dpr*(1.5+a.z*.9)*size,1.,dpr*26.);
  vL=L*uFade*uGain; vSoft=smoothstep(2.,6.,size);
}`;
export const POINTS_FS = `#version 300 es
precision mediump float; in float vL, vSoft; out vec4 o;
void main(){ float d=length(gl_PointCoord-.5)*2.; if(d>1.) discard;
  float l=mix(smoothstep(1.,.1,d),(1.-d*d)*.55,vSoft)*vL; o=vec4(vec3(l),1.); }`;

// One blur step. uStep is the distance between samples; uAdd is a second picture to add first.
export const SOFT_FS = `#version 300 es
precision mediump float; uniform sampler2D uOne, uTwo; uniform vec2 uTo, uStep; uniform float uBoth, uCut; out vec4 o;
float at(vec2 p){ float l=texture(uOne,p).r; if(uBoth>.5) l+=texture(uTwo,p).r; return min(max(0.,l-uCut),6.); }
void main(){ vec2 p=gl_FragCoord.xy/uTo; float l=at(p)*.227;
  l+=(at(p+uStep*1.385)+at(p-uStep*1.385))*.316+(at(p+uStep*3.231)+at(p-uStep*3.231))*.0703; o=vec4(vec3(l),1.); }`;

export const FINAL_FS = `#version 300 es
precision highp float; uniform sampler2D uHole, uPoints, uNear, uMid, uWide, uFar; uniform vec2 uRes; uniform float uT, uK, uHoleOn; out vec4 o;
float hash(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
void main(){ vec2 p=gl_FragCoord.xy/uRes;
  float L=texture(uPoints,p).r+texture(uNear,p).r*.42+texture(uMid,p).r*.26+texture(uWide,p).r*.20+texture(uFar,p).r*.18; if(uHoleOn>.5) L+=texture(uHole,p).r;
  float light=1.-exp(-L*uK); vec2 c=p-.5; light*=1.-.55*dot(c,c);
  light+=(hash(gl_FragCoord.xy+fract(uT)*61.)-.5)*(1.5+5.*light*(1.-light))/255.;
  o=vec4(vec3(light),1.); }`;
