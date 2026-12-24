// Complete a valid single-touch control tap even if browser omits its compatibility click.
// Keep normal click semantics for keyboard, mouse, and programmatic accessibility actions.
const activeTouch=new Set();let touchGeneration=0;
document.addEventListener('pointerdown',e=>{if(e.pointerType==='touch'){activeTouch.add(e.pointerId);if(activeTouch.size>1)touchGeneration++;}},true);
for(const kind of ['pointerup','pointercancel'])document.addEventListener(kind,e=>{if(e.pointerType==='touch')activeTouch.delete(e.pointerId);},true);
export function bindTouchControl(button){
 let press=null,handled=null;
 const clear=()=>{press=null};
 button.addEventListener('pointerdown',e=>{if(e.pointerType==='touch'&&e.isPrimary&&activeTouch.size===1&&!button.disabled){press={id:e.pointerId,x:e.clientX,y:e.clientY,moved:false,generation:touchGeneration};}else clear();});
 button.addEventListener('pointermove',e=>{if(press?.id===e.pointerId&&Math.hypot(e.clientX-press.x,e.clientY-press.y)>=12)press.moved=true;});
 button.addEventListener('pointercancel',clear);
 button.addEventListener('pointerup',e=>{const d=press;clear();if(e.pointerType!=='touch'||!e.isPrimary||d?.id!==e.pointerId||d.moved||d.generation!==touchGeneration||button.disabled||Math.hypot(e.clientX-d.x,e.clientY-d.y)>=12)return;const r=button.getBoundingClientRect(),at=document.elementFromPoint(e.clientX,e.clientY);if(!r.width||!r.height||!at||!button.contains(at)||e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)return;handled={at:performance.now(),x:e.clientX,y:e.clientY};e.preventDefault();button.click();});
 // A trusted compatibility click, if generated, is not a second input.
 button.addEventListener('click',e=>{if(!e.isTrusted||!handled)return;const touch=e.pointerType==='touch'||e.sourceCapabilities?.firesTouchEvents;if(touch&&performance.now()-handled.at<700){e.preventDefault();e.stopImmediatePropagation();handled=null;}},true);
 // Safari may expose a compatibility MouseEvent without pointerType/sourceCapabilities.
 // Suppress it at the originating touchend only if this touch was already completed.
 button.addEventListener('touchend',e=>{if(handled&&performance.now()-handled.at<100&&[...e.changedTouches].some(t=>Math.hypot(t.clientX-handled.x,t.clientY-handled.y)<12))e.preventDefault();},{passive:false});
}
