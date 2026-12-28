// Things the films of MetaDAX Studios are built from, all points of light: boxes, rings, beads,
// an aeroplane, floors, marks. Every helper adds to a Cloud and returns it.
import {rnd,mix} from './engine.js';
const TAU=6.2832;
// a cuboid drawn by its twelve edges. c = centre, s = [w,h,d], n = points an edge
export function box(c,ctr,s,n=500,L=1,g=0,j=.004,yaw=0){const[w,h,d]=s.map(x=>x/2),a=Math.cos(yaw),b=Math.sin(yaw),P=(x,y,z)=>[ctr[0]+x*a+z*b,ctr[1]+y,ctr[2]-x*b+z*a];
 for(const sx of[-1,1])for(const sy of[-1,1])c.line(P(sx*w,sy*h,-d),P(sx*w,sy*h,d),n,L,g,j);
 for(const sx of[-1,1])for(const sz of[-1,1])c.line(P(sx*w,-h,sz*d),P(sx*w,h,sz*d),n,L,g,j);
 for(const sy of[-1,1])for(const sz of[-1,1])c.line(P(-w,sy*h,sz*d),P(w,sy*h,sz*d),n,L,g,j);return c}
// a flat rectangle outline in the plane facing the camera (z fixed)
export function frame(c,x,y,z,w,h,n=600,L=1,g=0,j=.003){const K=[[-w,-h],[w,-h],[w,h],[-w,h]];K.forEach((p,i)=>{const q=K[(i+1)%4];c.line([x+p[0],y+p[1],z],[x+q[0],y+q[1],z],n,L,g,j)});return c}
// a circle. ax: 'y' lies flat, 'z' faces the camera, 'x' faces sideways
export function ring(c,x,y,z,r,n=900,L=1,g=0,ax='z',j=.004){return c.path(u=>{const a=u*TAU,p=Math.cos(a)*r,q=Math.sin(a)*r;return ax=='y'?[x+p,y,z+q]:ax=='x'?[x,y+p,z+q]:[x+p,y+q,z]},n,L,g,j)}
// a shaded ball with no seams
export function orb(c,x,y,z,r,n=3000,L=1,g=0){for(let i=0;i<n;i++){const u=rnd()*2-1,a=rnd()*TAU,q=Math.sqrt(1-u*u);c.add(x+Math.cos(a)*q*r,y+u*r,z+Math.sin(a)*q*r,L,g,1,Math.cos(a)*q,u,Math.sin(a)*q)}return c}
// a bead: a small bright core with a soft halo
export function bead(c,x,y,z,r=.04,n=900,L=1.4,g=0){c.glow(x,y,z,r,n,L,g);c.glow(x,y,z,r*3,Math.round(n*.5),L*.3,g);return c}
// rings on the floor, around (x,z) at height y
export function floor(c,y,g=0,R=2.6,x=0,z=0,L=.16,N=8){for(let r=1;r<=N;r++)c.path(u=>[x+Math.cos(u*TAU)*R*r/N,y,z+Math.sin(u*TAU)*R*r/N],900+r*260,L,g,.01);return c}
// a table seen with the people at it: top at height y, half width x, from z0 to z1
export function table(c,y,x,z0,z1,g=0,L=1){for(const z of[z0,z1])c.line([-x,y,z],[x,y,z],2600,L*.55,g,.004);for(const s of[-1,1]){c.line([s*x,y,z0],[s*x,y,z1],1200,L*.55,g,.004);for(const z of[z0,z1])c.line([s*x*.96,y,z],[s*x*.96,y-.48,z],700,L*.35,g,.004)}return c}
// a sheet of paper lying flat, with lines of writing
export function sheet(c,x,y,z,w,h,g=0,L=1,n=900){for(const[a,b]of[[[-w,-h],[w,-h]],[[w,-h],[w,h]],[[w,h],[-w,h]],[[-w,h],[-w,-h]]])c.line([x+a[0],y,z+a[1]],[x+b[0],y,z+b[1]],n,L,g,.003);for(let i=0;i<5;i++)c.line([x-w*.75,y,z-h*.7+i*h*.34],[x+w*(.1+.6*rnd()),y,z-h*.7+i*h*.34],n*.35,L*.6,g,.003);return c}
// a page standing up, facing the camera, with lines of writing. lines = how many, gap = index of a missing line (or -1)
export function page(c,x,y,z,w,h,g=0,L=1,lines=7,gap=-1,gl=g){frame(c,x,y,z,w,h,700,L,g);for(let i=0;i<lines;i++){const yy=y+h*.74-i*(h*1.48/(lines-1));c.line([x-w*.76,yy,z],[x+w*(i==gap?-.5:.2+.5*rnd()),yy,z],i==gap?80:420,L*.8,i==gap?gl:g,.003)}return c}
// a tick or a cross, facing the camera
export function tick(c,x,y,z,s,g=0,L=1.6,n=700){c.line([x-s*.5,y,z],[x-s*.12,y-s*.42,z],n*.4,L,g,.004);c.line([x-s*.12,y-s*.42,z],[x+s*.55,y+s*.45,z],n*.6,L,g,.004);return c}
export function cross(c,x,y,z,s,g=0,L=1.6,n=700){c.line([x-s*.45,y-s*.45,z],[x+s*.45,y+s*.45,z],n*.5,L,g,.004);c.line([x-s*.45,y+s*.45,z],[x+s*.45,y-s*.45,z],n*.5,L,g,.004);return c}
// a computer: a screen on a foot, with a light in it
export function computer(c,x,y,z,s=1,g=0,gl=g,yaw=0){const a=Math.cos(yaw),b=Math.sin(yaw),P=(u,v,w)=>[x+u*a+w*b,y+v,z-u*b+w*a],w=.34*s,h=.22*s,K=[[-w,-h],[w,-h],[w,h],[-w,h]];
 K.forEach((p,i)=>{const q=K[(i+1)%4];c.line(P(p[0],p[1]+.3*s,0),P(q[0],q[1]+.3*s,0),700,1.1,g,.004)});c.line(P(0,.08*s,0),P(0,-.06*s,0),200,.9,g,.004);c.line(P(-.16*s,-.06*s,0),P(.16*s,-.06*s,0),300,.9,g,.004);
 for(let i=0;i<5;i++)c.line(P(-w*.75,.3*s+h*.6-i*h*.3,0),P(w*(-.1+.7*rnd()),.3*s+h*.6-i*h*.3,0),160,.7,gl,.003);const o=P(0,.3*s,0);c.glow(o[0],o[1],o[2],.12*s,900,.35,gl);return c}
// an aeroplane, nose toward +x, about 2 long. Surfaces carry normals, so it is lit like the people
export function plane(c,g=0,L=1,n=42000){const P=(x,y,z,nx,ny,nz,l=1)=>c.add(x,y,z,L*l*(1.2+3*Math.pow(rnd(),16)),g,1,nx,ny,nz);
 for(let i=0;i<n*.5;i++){const u=rnd(),a=rnd()*TAU,x=mix(-1,1,u),r=.105*Math.sqrt(Math.min(1,u/.3))*Math.sqrt(Math.min(1,(1-u)/.1));P(x,Math.cos(a)*r+.05*Math.max(0,1-u/.3),Math.sin(a)*r,0,Math.cos(a),Math.sin(a))}
 const wing=(x0,span,sweep,chord,y,m,up=0)=>{for(let i=0;i<m;i++){const s=rnd()*2-1,v=Math.abs(s),w=rnd(),ch=chord*(1-.62*v);P(x0-sweep*v-w*ch,y+up*v+(rnd()-.5)*.012*(1-w),s*span,0,rnd()<.5?1:-1,0,.9)}};
 wing(.28,1.02,.5,.42,-.03,n*.3,.06);wing(-.74,.36,.2,.22,.03,n*.07,.01);
 for(let i=0;i<n*.07;i++){const v=rnd(),w=rnd(),ch=.3*(1-.55*v);P(-.72-.24*v-w*ch,.08+.36*v,(rnd()-.5)*.012,0,0,rnd()<.5?1:-1,.9)}
 for(const s of[-1,1])for(let i=0;i<n*.03;i++){const u=rnd(),a=rnd()*TAU;P(.2-.12*.38-u*.3+.18,-.11+Math.cos(a)*.05,s*.38+Math.sin(a)*.05,0,Math.cos(a),Math.sin(a))}
 return c}
// a scatter of far stars around the scene
export function stars(c,n=6000,R=9,g=0,L=.5){for(let i=0;i<n;i++){const u=rnd()*2-1,a=rnd()*TAU,q=Math.sqrt(1-u*u),r=R*(.6+.6*rnd());c.add(Math.cos(a)*q*r,u*r*.6,Math.sin(a)*q*r,L*(.3+2*Math.pow(rnd(),8)),g,1)}return c}
// title words over the picture, top of the frame: returns [y, size] for type()
export const head=(T,W,H)=>[T?H*.155:H*.135,T?84:80];
