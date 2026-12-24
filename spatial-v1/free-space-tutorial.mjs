// Free-space learning guide: read-only evidence from canonical battle events.
// No action locks, rewards, or mutations to the game model.
export const TUTORIAL_SAVE_KEY='siderveil.free-space-tutorial.v1';
const KEYSET=['guide','zoom','pan','speed'];
const FROZEN=(x)=>Object.freeze(x);
const milestone=(id,label,hint)=>FROZEN({id,label,hint});
export const CHAPTERS=FROZEN([
 FROZEN({id:'move',title:'Move and claim',required:FROZEN([
  milestone('dispatch','Send a force','Tap your force, then a neutral or enemy site. Drag to any destination.'),
  milestone('capture','Claim a site','Send enough units to take a neutral or rival site.'),
  milestone('stage','Gather in open space','Send units to empty space and let them arrive.'),
  milestone('redirect','Move a fleet again','Select a moving or parked fleet. Send it somewhere new.')
 ])}),
 FROZEN({id:'develop',title:'Build your position',required:FROZEN([
  milestone('invest','Invest in a site','Select a supplied site. Use its upgrade or change-role action; leave enough units to defend.'),
  milestone('developed','Finish development','Keep the site while it develops. You can direct other forces meanwhile.')
 ]),note:'Forges produce more, Relays send units faster, Bastions guard nearby space. Investment uses real units.'}),
 FROZEN({id:'tactics',title:'Fight on two fronts',required:FROZEN([
  milestone('reinforce','Reinforce a friendly site','Drag from your source to an owned site. On desktop, right-click the target.'),
  milestone('parallel','Make overlapping orders','Send from two distinct sources to different destinations before the first force arrives.')
 ]),note:'Watch visible rival reserves and moving fleets. An exposed site may offer an opening; a strong defender may hold.'})
]);
export const OPTIONAL=FROZEN([
 milestone('multi','Send a selected group','Sweep over two or more friendly forces, then order them together.'),
 milestone('fraction','Keep some units back','Choose less than 100% and launch a force.'),
 milestone('convert','Change a site role','Complete a paid role change at an eligible supplied site.'),
 milestone('zoom','Zoom the map','Pinch on touch, or use the mouse wheel.'),
 milestone('pan','Move the camera','Use two fingers or the desktop pan gesture.'),
 milestone('speed','Change battle speed','Choose a speed directly from the battle controls.')
]);
export function freshTutorialUI(){return {guide:true,zoom:false,pan:false,speed:false};}
function validUI(x){return !!x&&typeof x==='object'&&!Array.isArray(x)&&Object.keys(x).length===KEYSET.length&&KEYSET.every(k=>Object.hasOwn(x,k)&&typeof x[k]==='boolean');}
function uiCopy(x){if(!validUI(x))throw Error('Invalid tutorial preferences');return Object.fromEntries(KEYSET.map(k=>[k,x[k]]));}
export function showTutorialGuide(ui,visible){if(typeof visible!=='boolean')throw Error('Guide visibility must be boolean');return {...uiCopy(ui),guide:visible};}
// Call after the actual camera transform commits, not on pointer down.
export function observeTutorialCamera(ui,before,after){
 const next=uiCopy(ui),valid=v=>v&&[v.x,v.y,v.z].every(Number.isFinite)&&v.z>0;if(!valid(before)||!valid(after))return next;
 if(Math.abs(after.z-before.z)>1e-6)next.zoom=true;
 // Pan is independent of zoom; a pinch anchored at a point does not earn both.
 if(Math.abs(after.z-before.z)<=1e-6&&(Math.abs(after.x-before.x)>1e-6||Math.abs(after.y-before.y)>1e-6))next.pan=true;
 return next;
}
// Call after the live simulation speed has actually changed, not on a click.
export function observeTutorialSpeed(ui,before,after){
 const next=uiCopy(ui);if([.5,1,2,3].includes(before)&&[.5,1,2,3].includes(after)&&before!==after)next.speed=true;return next;
}
const sourceKey=s=>s&&['site','fleet'].includes(s.kind)?s.kind+':'+s.id:null;
const targetKey=t=>t?.kind==='site'?'site:'+t.id:t?.kind==='point'?'point:'+t.x+','+t.y:null;
const positive=n=>Number.isFinite(n)&&n>0;
const owned=(e,player)=>e?.owner===player;
function makeScan(battle,player){
 return {battle,player,events:battle.events,commands:battle.commands,i:0,j:0,byOrder:new Map(),fleets:new Map(),development:new Map(),owners:new Map((battle.map?.sites??[]).map(n=>[n.id,n.owner])),capturedAt:new Map(),contributors:new Map(),orderIntents:new Map(),proof:{}};
}
function mark(s,id,e,detail={}){
 if(!s.proof[id])s.proof[id]={tick:e.tick,event:e.kind,...detail};
}
function remove(s,id){s.fleets.delete(id);}
function damage(s,id,loss){const f=s.fleets.get(id);if(!f||!positive(loss))return;f.units-=loss;if(f.units<=0)remove(s,id);}
function scan(s){
 const b=s.battle,p=s.player;
 // Commands are read before events: submit writes both synchronously. Only a
 // positive authoritative dispatch event can credit the chosen fraction.
 for(;s.j<b.commands.length;s.j++){const c=b.commands[s.j];if(c&&typeof c.id==='string')s.byOrder.set(c.id,c);}
 for(;s.i<b.events.length;s.i++){
  const e=b.events[s.i];if(!e||!Number.isSafeInteger(e.tick))continue;
  if(e.kind==='queued'&&e.target?.kind==='site'&&!s.orderIntents.has(e.order))s.orderIntents.set(e.order,{site:e.target.id,owner:s.owners.get(e.target.id)});
  if(e.kind==='dispatch'&&positive(e.units)&&Number.isSafeInteger(e.fleet)&&sourceKey(e.source)){
   const origin=sourceKey(e.source),destination=targetKey(e.target),priorSource=e.source.kind==='fleet'?s.fleets.get(e.source.id):null;
   if(e.target?.kind==='site'&&!s.orderIntents.has(e.order))s.orderIntents.set(e.order,{site:e.target.id,owner:s.owners.get(e.target.id)});
   if(owned(e,p)){
    mark(s,'dispatch',e,{order:e.order,source:origin,units:e.units});
    if(e.source.kind==='fleet'&&priorSource?.owner===p)mark(s,'redirect',e,{order:e.order,fleet:e.fleet});
    const c=s.byOrder.get(e.order);if(c?.owner===p&&[25,50,75].includes(c.pct))mark(s,'fraction',e,{order:e.order,pct:c.pct});
    if(!s.proof.multi){let set=s.contributors.get(e.order);if(!set)s.contributors.set(e.order,set=new Set());set.add(origin);if(set.size>=2)mark(s,'multi',e,{order:e.order,sources:[...set]});}
    // Two distinct actual source/order intents with force still in flight.
    if(!s.proof.parallel&&destination)for(const [id,f] of s.fleets){if(f.owner===p&&f.moving&&f.arrivalTick>e.tick&&id!==e.fleet&&!(e.source.kind==='fleet'&&id===e.source.id)&&f.order!==e.order&&f.origin!==origin&&f.destination&&f.destination!==destination){mark(s,'parallel',e,{firstOrder:f.order,secondOrder:e.order,firstSource:f.origin,secondSource:origin});break;}}
   }
   if(priorSource&&e.source.id!==e.fleet)damage(s,e.source.id,e.units);
   s.fleets.set(e.fleet,{owner:e.owner,units:e.units,moving:true,arrivalTick:e.arrivalTick,order:e.order,origin,destination});
  }else if(e.kind==='staged'){
   const f=s.fleets.get(e.fleet);if(f){f.moving=false;f.units=e.units;if(f.owner===p&&positive(e.units))mark(s,'stage',e,{fleet:e.fleet,units:e.units});}
  }else if(e.kind==='capture'){
   s.owners.set(e.site,e.to);s.capturedAt.set(e.site,e.tick);if(e.to===p&&e.from!==p)mark(s,'capture',e,{site:e.site,from:e.from});
  }else if(e.kind==='arrival'){
   if(e.owner===p&&s.owners.get(e.site)===p&&s.capturedAt.get(e.site)!==e.tick&&e.incoming?.some(x=>{const f=s.fleets.get(x.id),intent=s.orderIntents.get(f?.order);return x.owner===p&&positive(x.units)&&intent?.site===e.site&&intent.owner===p;}))mark(s,'reinforce',e,{site:e.site});
   for(const f of e.incoming??[])remove(s,f.id);
  }else if(e.kind==='clash'){damage(s,e.a,e.loss);damage(s,e.b,e.loss);}
  else if(e.kind==='guard')damage(s,e.fleet,e.loss);
  else if(e.kind==='development-start'&&positive(e.cost)){
   s.development.set(e.site,{owner:e.owner,action:e.action,role:e.role,completeTick:e.completeTick});
   if(owned(e,p))mark(s,'invest',e,{site:e.site,cost:e.cost,action:e.action});
  }else if(e.kind==='development-canceled')s.development.delete(e.site);
  else if(e.kind==='development-complete'){
   const d=s.development.get(e.site);s.development.delete(e.site);
   if(owned(e,p)&&d?.owner===p&&d.action===e.action&&d.role===e.role&&d.completeTick===e.tick){
    mark(s,'developed',e,{site:e.site,role:e.role,action:e.action});if(e.action==='convert')mark(s,'convert',e,{site:e.site,role:e.role});
   }
  }
 }
}
const uiEvidence=(ui,id)=>['zoom','pan','speed'].includes(id)&&ui[id]?{event:'actual-ui-change'}:null;
function report(s,ui){
 const proof=Object.fromEntries(Object.entries(s.proof).map(([k,v])=>[k,{...v,...(v.sources?{sources:[...v.sources]}:{})}]));
 for(const id of ['zoom','pan','speed']){const e=uiEvidence(ui,id);if(e)proof[id]=e;}
 const row=m=>({...m,done:!!proof[m.id],evidence:proof[m.id]??null});
 const chapters=CHAPTERS.map(ch=>({...ch,required:ch.required.map(row)})).map(ch=>({...ch,done:ch.required.every(m=>m.done)}));
 const nextChapter=chapters.find(ch=>!ch.done),next=nextChapter?.required.find(m=>!m.done)??null;
 return {guide:ui.guide,done:!nextChapter,chapter:nextChapter?.id??null,chapterTitle:nextChapter?.title??null,next,chapters,optional:OPTIONAL.map(row),proof};
}
// Use one instance for the active mounted lesson. Scans only newly appended
// events; rebuilding after restore derives completion from canonical history.
export function createTutorialTracker(){
 let state=null;
 return {progress(battle,player='teal',ui=freshTutorialUI()){
  const prefs=uiCopy(ui);if(!battle||!Array.isArray(battle.events)||!Array.isArray(battle.commands)||!battle.map?.owners?.includes(player))throw Error('Invalid tutorial battle');
  if(!state||state.battle!==battle||state.player!==player||state.events!==battle.events||state.commands!==battle.commands||state.i>battle.events.length||state.j>battle.commands.length)state=makeScan(battle,player);
  scan(state);return report(state,prefs);
 }};
}
export function deriveTutorialProgress(battle,player='teal',ui=freshTutorialUI()){return createTutorialTracker().progress(battle,player,ui);}

// Derive the map/rule/config pin from an actual fresh canonical lesson battle.
export function tutorialBattleIdentity(reference){
 if(!reference?.map||typeof reference.rules!=='string'||!reference.config)throw Error('Canonical tutorial reference required');
 const map=JSON.stringify(reference.map),config=JSON.stringify(reference.config),rules=reference.rules;
 return battle=>battle?.rules===rules&&JSON.stringify(battle.map)===map&&JSON.stringify(battle.config)===config;
}
const MAX_SAVE=8*1024*1024+1024;
export function tutorialStore(storage,{restoreBattle,serializeBattle,isTutorialBattle}){
 if(typeof restoreBattle!=='function'||typeof serializeBattle!=='function'||typeof isTutorialBattle!=='function')throw Error('Canonical tutorial save adapter required');
 const fail=reason=>({ok:false,reason});
 function save(battle,ui){
  try{
   if(!isTutorialBattle(battle))return fail('not-tutorial-battle');const prefs=uiCopy(ui),battleRaw=serializeBattle(battle);
   if(typeof battleRaw!=='string')return fail('invalid-battle');
   const raw=JSON.stringify({version:1,kind:'free-space-tutorial',battle:battleRaw,ui:prefs});if(raw.length>MAX_SAVE)return fail('save-too-large');
   storage.setItem(TUTORIAL_SAVE_KEY,raw);return {ok:true};
  }catch{return fail('save-unavailable');}
 }
 function load(){
  try{
   const raw=storage.getItem(TUTORIAL_SAVE_KEY);if(raw===null)return {ok:true,value:null};
   if(typeof raw!=='string'||raw.length>MAX_SAVE)return fail('invalid-save');const x=JSON.parse(raw);
   if(!x||x.version!==1||x.kind!=='free-space-tutorial'||Object.keys(x).length!==4||typeof x.battle!=='string'||!validUI(x.ui))return fail('invalid-save');
   const battle=restoreBattle(x.battle);if(!battle||!isTutorialBattle(battle)||serializeBattle(battle)!==x.battle)return fail('invalid-save');
   return {ok:true,value:{battle,ui:uiCopy(x.ui)}};
  }catch{return fail('invalid-save');}
 }
 return {load,save};
}
