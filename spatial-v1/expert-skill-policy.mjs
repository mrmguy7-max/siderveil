import {legalSkills,legalAdvanced,view,quote,ADVANCED_SKILLS} from './free-space-core.mjs';import {observedForecast} from './spatial-rival.mjs';
const sum=a=>a.reduce((n,x)=>n+x,0);
export function chooseRivalSkill(s,owner,planned,roleInfo){
 const v=view(s),by=new Map(v.sites.map(n=>[n.id,n])),f=observedForecast(v,{speed:s.config.speed,unitsPerTick:s.config.unitsPerTick??4,roleInfo}),rows=[];
 for(const a of legalSkills(s,owner,'xs-'+owner+'-'+s.tick)){
  const c=a.command,q=a.quote,n=by.get(c.siteId);let score=-Infinity;
  if(c.skill==='accelerate'&&q.oldCompleteTick-q.completeTick>=20)score=4+(q.oldCompleteTick-q.completeTick)/20;
  if(c.skill==='ward'){const th=f.threat(n,owner);if(th&&th.eta<=100&&th.incoming>=n.units*.65&&th.incoming<=n.units*1.8+8)score=7+Math.min(8,th.incoming-n.units*.5)/2;}
  if(c.skill==='relay-surge'&&planned?.kind==='order'&&planned.cmd.target.kind==='site'&&by.get(planned.cmd.target.id)?.owner===owner&&planned.cmd.sources.some(z=>z.kind==='site'&&z.id===n.id)&&planned.q.latestEta>=30&&f.threat(by.get(planned.cmd.target.id),owner)?.deficit>=2)score=6+planned.q.latestEta/40;
  if(Number.isFinite(score))rows.push({...a,score});
 }
 for(const a of legalAdvanced(s,owner,'xa-'+owner+'-'+s.tick)){
  const c=a.command,q=a.quote,n=by.get(c.siteId);let score=-Infinity;
  if(c.skill==='foldspace'){const useful=q.destinations.filter(z=>{const d=by.get(z.id),th=f.threat(d,owner);return th&&th.deficit>=2&&th.eta>=q.endTick-s.tick;});if(useful.length&&sum(useful.map(z=>z.units))>=Math.max(5,q.cost))score=8+sum(useful.map(z=>z.units))/4;}
  if(c.skill==='starforge'&&s.tick>=120&&n.units<roleInfo(n).cap*.65&&q.donors.length&&q.donors.every(id=>by.get(id).units>=14&&(!f.threat(by.get(id),owner)||f.threat(by.get(id),owner).deficit<=0)))score=3+q.donors.length;
  if(c.skill==='horizon'){const threats=q.fleets.filter(z=>{const flight=v.fleets.find(x=>x.id===z.id),site=flight?.target?.kind==='site'?by.get(flight.target.id):null;return site?.owner===owner&&f.threat(site,owner)?.deficit>=1;});if(threats.length&&sum(threats.map(x=>v.fleets.find(f=>f.id===x.id)?.units??0))>=q.cost)score=9+threats.length;}
  if(Number.isFinite(score))rows.push({...a,score});
 }
 // Targeted actual Foldspace quote, rather than arbitrary lowest-garrison destination.
 const level=s.config.advancedLoadouts[owner]?.foldspace;
 if(level){const terms=ADVANCED_SKILLS.foldspace.levels[level-1];for(const src of v.sites.filter(n=>n.owner===owner&&n.supplied&&n.type==='relay'&&n.units>=terms.cost+12)){
  for(const dest of v.sites.filter(n=>n.owner===owner&&n.supplied&&n.id!==src.id)){
   const th=f.threat(dest,owner);if(!th||th.deficit<3||th.eta<terms.travel||th.eta>120)continue;
   const st=f.threat(src,owner);if(st&&st.deficit>0)continue;
   const units=Math.min(terms.units,src.units-terms.cost-6,Math.ceil(th.deficit)+4);if(units<Math.max(5,terms.cost)||units<th.deficit)continue;
   const command={kind:'advanced',id:'xt-'+owner+'-'+s.tick+'-'+src.id+'-'+dest.id,owner,siteId:src.id,skill:'foldspace',destinations:[{id:dest.id,units}]},q=quote(s,command);
   if(q.ok)rows.push({command,quote:q,score:10+units/3});
  }
 }}
 return rows.sort((a,b)=>b.score-a.score||a.command.id.localeCompare(b.command.id))[0]??null;
}
