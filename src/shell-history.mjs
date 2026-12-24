// Browser history stores only navigation views, never a battle or progress.
const KEY='siderveilShellView',menus=new Set(['home','campaign','practice','doctrine','guide','settings','echo']),transient=new Set(['match','report']);
const known=v=>menus.has(v)||transient.has(v);
function entry(raw){const s=raw?.[KEY];return s?.version===1&&Array.isArray(s.trail)&&s.trail.length>0&&s.trail.every(known)&&s.trail.at(-1)===s.view&&menus.has(s.returnTo)?s:null;}
export function shellHistory({history=globalThis.history,location=globalThis.location,events=globalThis,onPop=()=>{},onOverlayDismiss=()=>{}}={}){
 let current=null,applying=false,pending=false,enabled=true,skipOrigin=null;
 const state=(view,trail,returnTo='home')=>({version:1,view,trail,returnTo:menus.has(returnTo)?returnTo:'home'});
 const write=(s,replace=false,url=location.href)=>{if(!enabled)return false;try{history[replace?'replaceState':'pushState']({...history.state,[KEY]:s},'',url);current=s;return true;}catch{enabled=false;return false;}};
 const base=()=>{const u=new URL(location.href);for(const k of ['view','tier','map'])u.searchParams.delete(k);return u.href;};
 const home=()=>state('home',['home']);
 const isOverlay=s=>s?.overlay==='install-help'&&['home','settings'].includes(s.view);
 const baseState=s=>state(s.view,s.trail,s.returnTo);
 const sameView=(a,b)=>a.view===b.view&&a.trail.length===b.trail.length&&a.trail.every((v,i)=>v===b.trail[i]);
 function retreat(){pending=true;try{history.go(-1);return true;}catch{pending=false;return false;}}
 function initialize(requested){const old=entry(history.state);if(old){current=old;if(isOverlay(old)){const underlying=baseState(old);if(!retreat())write(underlying,true);return underlying;}const requestedMenu=menus.has(requested)?requested:'home';if(old.view!==requestedMenu){if(old.trail.at(-2)===requestedMenu){const underlying=state(requestedMenu,old.trail.slice(0,-1));if(retreat())return underlying;}const fresh=state(requestedMenu,[...old.trail.slice(0,-1),requestedMenu]);if(!write(fresh,true))current=fresh;}return current;}const original=location.href,deep=menus.has(requested)&&requested!=='home';if(!write(home(),true,deep?base():original))return deep?state(requested,['home',requested]):home();if(deep&&!write(state(requested,['home',requested]),false,original))return state(requested,['home',requested]);return current??home();}
 function sync(view,returnTo='home'){if(!enabled||!current||applying||pending||!known(view)||current.view===view)return;const trail=current.trail;if(transient.has(view)){const replacing=transient.has(current.view);write(state(view,replacing?[...trail.slice(0,-1),view]:[...trail,view],returnTo),replacing);return;}const prior=trail.lastIndexOf(view);if(prior>=0&&prior<trail.length-1){pending=true;try{history.go(prior-(trail.length-1));}catch{pending=false;write(state(view,[...trail,view],returnTo));}return;}write(state(view,[...trail,view],returnTo));}
 // The browser has no delete-entry API. One modal entry sits directly after its
 // owning menu; closing returns to that menu, and a stale Forward is skipped.
 function syncOverlay(open){if(!enabled||!current||applying||pending)return;if(open){if(!isOverlay(current)&&['home','settings'].includes(current.view))write({...current,overlay:'install-help'});return;}if(isOverlay(current)&&!retreat())write(baseState(current),true);}
 function pop(e){if(!enabled||!current)return;const skipping=skipOrigin!==null,previous=skipOrigin??current;skipOrigin=null;pending=false;current=entry(e.state)??home();
  if(isOverlay(current)){skipOrigin=previous;if(retreat())return;skipOrigin=null;write(baseState(current),true);}
  applying=true;let result;
  try{if(isOverlay(previous)){const overlayResult=onOverlayDismiss()??{};result=sameView(previous,current)?overlayResult:onPop(current,baseState(previous))??{};}else if(skipping&&sameView(previous,current)){result=onOverlayDismiss()??{};}else result=onPop(current,previous)??{};}finally{applying=false;}
  if(result.retain){write(baseState(previous),false);return;}if(!entry(e.state))write(current,true);if(known(result.view)&&result.view!==current.view){if(transient.has(current.view)&&menus.has(result.view)){write(state(result.view,[...current.trail.slice(0,-1),result.view],result.returnTo),true);return;}sync(result.view,result.returnTo);}
 }
 events.addEventListener('popstate',pop);return {initialize,sync,syncOverlay,destroy(){events.removeEventListener('popstate',pop);}};
}
