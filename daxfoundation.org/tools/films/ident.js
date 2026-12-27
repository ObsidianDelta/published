// "MetaDAX Studios": two hands, each the other's mirror image, touch. The light between them becomes the
// name, first in mirror writing, then it turns and can be read.
import {Cloud,S,TALL,type,W,H} from './engine.js';
export function ident(){const w=new Cloud();if(TALL)w.text('MetaDAX',.42,{y:.22,n:60000,w:500,g:1}).text('Studios',.42,{y:-.42,n:46000,g:1});else w.text('MetaDAX',.40,{x:-.93,n:60000,w:500,g:1}).text('Studios',.40,{x:1.27,n:46000,g:1});w.done();
 return[{t:0,k:'hand',fade:t=>S(t,.15,1.3)*(1+2.2*Math.exp(-((t-2.15)**2)/.03)),cam:t=>({d:4.5-.5*S(t,0,2.6),yaw:-.25+.25*S(t,0,2.4),y:.5})},
 {t:2.15,tr:.9,loose:1.3,k:w,gain:1.25,fade:t=>1-S(t,5.5,6.2),cam:t=>({yaw:Math.PI*(1-S(t,2.4,4.5)),d:4.6-.35*S(t,2.2,6.2),y:.5})}]}
// the last picture of every film: the mark, whole
export const endShot=(t0,tr=2.4)=>({t:t0,tr,k:'mark',cam:t=>({d:4.5,y:TALL?.38:.38,half:TALL?430:300})});
export const endType=(t,a,title)=>{const k=S(t,a,a+1);type(title,W/2,TALL?H*.665:H*.79,TALL?62:58,k);type('daxfoundation.org',W/2,TALL?H*.725:H*.865,TALL?46:40,S(t,a+.5,a+1.5),{w:500,c:'#ddd'});type('MetaDAX Studios',W/2,TALL?H*.93:H*.955,TALL?32:26,S(t,a+1,a+2)*.75,{w:500,c:'#bbb'})};
