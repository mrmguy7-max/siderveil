import {MAP_IDS,TIERS,doctrineAvailable,isUnlocked} from './authority/src/progression.mjs';
import {restore as restoreBattle} from './authority/src/ordinary-battle-engine.mjs';
import {rankedAllowed} from './authority/src/ordinary-active.mjs';
import {freshOrdinaryMap} from './authority/src/ordinary-map-variants.mjs';
import {rebuildRewardTrace,rewardFacts} from './authority/src/reward-trace.mjs';
import {evaluateCampaignStars} from './authority/src/reward-spec.mjs';
import {recordVictory} from './authority/src/storage.mjs';
export const VERSION='shadow-ordinary-533556f-progression-2';
export const branches=Object.freeze({weave:{title:'Weave',forks:['reconnect','converge'],capstone:'continuity'},bloom:{title:'Bloom',forks:['accelerate','reserve-bond'],capstone:'cultivation'},aegis:{title:'Aegis',forks:['ward','interdict'],capstone:'sanctuary'}});
const EMPTY=()=>({version:1,kind:'ranked',stars:{},active:null});const cp=x=>JSON.parse(JSON.stringify(x));
const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);const ok=(x,m)=>{if(!x)throw Error(m)};
const slotIds=['slot-1','slot-2','slot-3'];const tiers=TIERS;
function base(version){return {version,revision:0,slots:Object.fromEntries(slotIds.map(id=>[id,{rank:EMPTY(),tree:{branch:null,fork:null,capstone:null,secondaryBranch:null,secondaryFork:null,equipped:null,refitUsed:false},active:null}])),practice:null,skin:'default',journal:[]}}
function earned(s){return Object.keys(s.rank.stars).filter(id=>MAP_IDS.includes(id)&&tiers.some(t=>s.rank.stars[id]?.[t]>0)).length}
function bank(s){return earned(s)-(s.tree.branch?3:0)-(s.tree.fork?5:0)-(s.tree.capstone?8:0)-(s.tree.secondaryBranch?3:0)-(s.tree.secondaryFork?5:0)}
export function accountSkins(state){const best=(id,t)=>Math.max(0,...slotIds.map(s=>state.slots[s].rank.stars[id]?.[t]||0));const master=id=>Math.max(best(id,'standard'),best(id,'expert'));return ['default',...(MAP_IDS.slice(0,6).every(id=>master(id)>=1)?['glacial-pearl']:[]),...(['tides-glass','veilstorm'].every(id=>master(id)===3)?['prismatic-thread']:[])]}
export function summary(state,id){const s=state.slots[id];ok(s,'Unknown slot');return {earned:earned(s),bank:bank(s),tree:cp(s.tree),active:cp(s.active),cosmetics:accountSkins(state)}}
// Production authority unchanged. Shadow version never imports old save stars as new Insight.
export function ordinaryReceipt(raw,slot,launch){ok(launch.loadout?.trait===null&&launch.loadout?.maneuver===null&&launch.loadout?.capstone===null,'Shadow ordinary rules cannot verify skill effects');const b=restoreBattle(raw);ok(b&&b.result&&b.result.winner===b.map.player,'No verified victory');ok(b.map.id===launch.map&&b.config.difficulty===launch.tier&&b.config.doctrines[b.map.player]===launch.doctrine,'Wrong launch identity');ok(same(b.map,freshOrdinaryMap(launch.map,launch.tier)),'Wrong fresh map revision');ok(rankedAllowed(b,slot.rank),'Ranked setup not eligible');const trace=rebuildRewardTrace(b);ok(trace.commands>0,'No paid player action');const a=evaluateCampaignStars(b.map.id,rewardFacts(b,trace));ok(a.stars>=1,'No ranked award');return {stars:a.stars,ticks:b.tick,paid:trace.commands}}
function loadout(t){if(t.equipped==='primary'&&t.branch)return {trait:t.branch,maneuver:t.fork,capstone:t.capstone};if(t.equipped==='secondary'&&t.secondaryBranch)return {trait:t.secondaryBranch,maneuver:t.secondaryFork,capstone:null};return {trait:null,maneuver:null,capstone:null}}
function quote(state,a){ok(a&&typeof a.kind==='string','Unknown action');const s=state.slots[a.slot],t=s?.tree;let cost=0,label='';
 if(a.kind==='practice-start'){ok(!state.practice&&typeof a.map==='string'&&MAP_IDS.includes(a.map)&&tiers.includes(a.tier),'Practice unavailable');ok(doctrineAvailable(EMPTY(),a.doctrine,true,a.map),'Practice doctrine unavailable');ok(a.branch===null||Object.hasOwn(branches,a.branch),'Unknown practice branch');label='Practice; unranked';}
 else if(a.kind==='practice-end'){ok(state.practice,'No practice');label='Leave practice';}
 else if(a.kind==='skin'){ok(accountSkins(state).includes(a.skin),'Skin not earned');label='Appearance only';}
 else {ok(s,'Unknown slot');switch(a.kind){case 'start':ok(!s.active&&!state.practice&&MAP_IDS.includes(a.map)&&tiers.includes(a.tier)&&isUnlocked(s.rank,a.map,a.tier)&&doctrineAvailable(s.rank,a.doctrine,false,a.map),'Ranked launch unavailable');ok(!slotIds.some(i=>state.slots[i].active),'Finish active battle first');label='Begin ranked';break;
 case 'abandon':ok(!state.practice&&s.active&&a.launch===s.active.id,'Wrong active launch');label='Abandon; no award';break;
 case 'result':ok(!state.practice&&s.active&&a.launch===s.active.id&&a.mode==='ranked'&&typeof a.battle==='string','Wrong ranked result custody');label='Verify result';break;
 case 'foundation':ok(!s.active&&!state.practice&&Object.hasOwn(branches,a.branch)&&!t.branch&&earned(s)>=3,'Foundation unavailable');cost=3;label=branches[a.branch].title;break;
 case 'fork':ok(!s.active&&!state.practice&&t.branch&&branches[t.branch].forks.includes(a.fork)&&!t.fork&&earned(s)>=8,'Fork unavailable');cost=5;label=a.fork;break;
 case 'capstone':ok(!s.active&&!state.practice&&t.fork&&branches[t.branch].capstone===a.capstone&&!t.capstone&&earned(s)>=16,'Capstone unavailable');cost=8;label=a.capstone;break;
 case 'secondary-foundation':ok(!s.active&&!state.practice&&t.capstone&&Object.hasOwn(branches,a.branch)&&a.branch!==t.branch&&!t.secondaryBranch&&earned(s)>=19,'Second discipline unavailable');cost=3;label=branches[a.branch].title+' alternate';break;
 case 'secondary-fork':ok(!s.active&&!state.practice&&t.secondaryBranch&&branches[t.secondaryBranch].forks.includes(a.fork)&&!t.secondaryFork&&earned(s)>=24,'Alternate fork unavailable');cost=5;label=a.fork+' alternate';break;
 case 'equip':ok(!s.active&&!state.practice&&(['none','primary','secondary'].includes(a.build))&&(a.build==='none'||a.build==='primary'&&t.branch||a.build==='secondary'&&t.secondaryBranch),'Build unavailable');label=a.build==='none'?'No discipline':a.build==='primary'?'Primary build':'Alternate build';break;
 case 'refit':ok(!s.active&&!state.practice&&t.branch&&!t.capstone&&!t.refitUsed,'Refit unavailable');label='Return spent Insight once';break;
 default:throw Error('Unknown action');}ok(bank(s)>=cost,'Not enough Insight');}
 return {label,cost,revision:state.revision};}
function apply(state,a,receipt){const q=quote(state,a),n=cp(state),s=n.slots[a.slot],t=s?.tree;let effect={};switch(a.kind){case 'practice-start':n.practice={map:a.map,tier:a.tier,doctrine:a.doctrine,branch:a.branch};break;case 'practice-end':n.practice=null;break;case 'skin':n.skin=a.skin;break;case 'start':s.active={id:`${n.version}:${a.slot}:${n.revision+1}`,map:a.map,tier:a.tier,doctrine:a.doctrine,tree:cp(t),loadout:loadout(t)};break;case 'abandon':s.active=null;break;case 'result':{const award=receipt(a.battle,s,s.active),old=earned(s);s.rank=recordVictory(s.rank,s.active.map,s.active.tier,award.stars,{ticks:award.ticks});s.active=null;effect={insight:earned(s)-old,...award};break;}case 'foundation':t.branch=a.branch;t.equipped='primary';break;case 'fork':t.fork=a.fork;break;case 'capstone':t.capstone=a.capstone;break;case 'secondary-foundation':t.secondaryBranch=a.branch;break;case 'secondary-fork':t.secondaryFork=a.fork;break;case 'equip':t.equipped=a.build==='none'?null:a.build;break;case 'refit':t.branch=t.fork=t.equipped=null;t.refitUsed=true;break;}
 n.revision++;n.journal.push(cp(a));return {state:n,effect,quote:q};}
function create(version,receipt){const issued=new WeakSet();const freeze=x=>{if(x&&typeof x==='object'){Object.values(x).forEach(freeze);Object.freeze(x)}return x};const issue=x=>{issued.add(x);return freeze(x)};const valid=s=>ok(issued.has(s)&&s.version===version,'Unissued or wrong campaign');return Object.freeze({fresh:()=>issue(base(version)),quote(state,a){valid(state);return quote(state,a)},commit(state,a,expected){valid(state);ok(state.revision===expected,'Stale revision');ok(state.journal.length<4096,'Prototype journal full');const r=apply(state,a,receipt);r.state=issue(r.state);return r},serialize(state){valid(state);return JSON.stringify(state)},restore(raw){try{const saved=JSON.parse(raw);ok(saved.version===version&&Array.isArray(saved.journal)&&saved.journal.length<=4096,'Version or journal incompatible');let state=base(version);for(const action of saved.journal)state=apply(state,action,receipt).state;ok(same(state,saved),'State differs from replay');return issue(state)}catch{return null}}})}
export const progression=create(VERSION,ordinaryReceipt);
// Explicitly separate synthetic fixture authority; never imported by real shadow API.
export const designFixture=(version,validator)=>{ok(typeof version==='string'&&version.startsWith('design-fixture-')&&typeof validator==='function','Fixture identity required');return create(version,validator)};
// UI visual state deliberately not accepted as combat parameters. New engine abilities not implemented.
export function battleSelection(state,id){const s=state.slots[id];ok(s?.active,'No active battle');return cp(s.active)}


