const esc = (v='') => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
const button = (label, action, value='', opt={}) => '<button type="button" data-action="'+esc(action)+'" data-value="'+esc(value)+'"'+(opt.primary?' class="sv-primary"':'')+(opt.active===undefined?'':' aria-pressed="'+Boolean(opt.active)+'"')+(opt.ariaLabel?' aria-label="'+esc(opt.ariaLabel)+'"':'')+(opt.disabled?' disabled':'')+'>'+esc(label)+'</button>';
const clock = secs => Number.isFinite(secs) ? Math.floor(secs/60)+':'+String(Math.floor(secs%60)).padStart(2,'0') : '—';
export const captureCount=n=>`${n} capture${n===1?'':'s'}`;
export function mountShell(host,{actions={},surface=document.createElement('div')}={}) {
  let state={}, screen='', modal='', compact=false, percent=50, mapInfo='', doctrineDetail='', reviewedReset=null,reviewedEcho=null,reviewedEchoItems=[],reviewedEchoTarget=null,pressedOffer=null;
  host.innerHTML='<div class="sv-shell"><main class="sv-menu"></main><section class="sv-match" hidden><header class="sv-hud"></header><div class="sv-surface"></div><footer class="sv-orders"></footer></section><dialog class="sv-dialog"></dialog><div class="sv-sr" aria-live="polite"></div></div>';
  const q=s=>host.querySelector(s), root=q('.sv-shell'), menu=q('.sv-menu'), match=q('.sv-match'), top=q('.sv-hud'), orders=q('.sv-orders'), dialog=q('dialog'), announce=q('.sv-sr');
  q('.sv-surface').append(surface);
  const emit=(name,...args)=>actions[name]?.(...args);
  function patchChildren(parent,source){
    const fresh=[...source.childNodes];for(let i=0;i<fresh.length;i++){const next=fresh[i],old=parent.childNodes[i];if(!old){parent.append(next.cloneNode(true));continue;}if(old.nodeType!==next.nodeType||old.nodeName!==next.nodeName||old.nodeType===1&&(old.dataset.action!==next.dataset.action||old.dataset.value!==next.dataset.value||old.className!==next.className)){old.replaceWith(next.cloneNode(true));continue;}if(old.nodeType===3){if(old.data!==next.data)old.data=next.data;continue;}if(old.nodeType===1){for(const a of [...old.attributes])if(!next.hasAttribute(a.name))old.removeAttribute(a.name);for(const a of [...next.attributes])if(old.getAttribute(a.name)!==a.value)old.setAttribute(a.name,a.value);patchChildren(old,next);}}while(parent.childNodes.length>fresh.length)parent.lastChild.remove();
  }
  const paint=(element,html)=>{
    if(element.__html===html)return;
    const focused=document.activeElement, owned=element.contains(focused), key=owned&&focused.dataset.action, val=owned&&focused.dataset.value;
    if(element===orders||element===top){const fragment=document.createElement('template');fragment.innerHTML=html;patchChildren(element,fragment.content);}else element.innerHTML=html; element.__html=html;
    if(key&&!focused.isConnected) [...element.querySelectorAll('button')].find(b=>b.dataset.action===key&&b.dataset.value===val&&!b.disabled)?.focus({preventScroll:true});
  };
  const heading=(eyebrow,title,description='')=>'<p class="sv-kicker">'+esc(eyebrow)+'</p><h1 tabindex="-1">'+esc(title)+'</h1>'+(description?'<p class="sv-intro">'+esc(description)+'</p>':'');
  const group=(title,html)=>'<section class="sv-group"><h2>'+esc(title)+'</h2><div class="sv-flow">'+html+'</div></section>';
  function draw(focus=false){
    const s=state, m=s.match||{}, settings=s.settings||{};
    root.dataset.screen=s.screen||'home';root.dataset.outcome=s.report?.won?'won':s.report?.draw?'draw':s.report?'lost':'';root.dataset.contrast=settings.contrast?'high':'normal'; root.dataset.motion=settings.reducedMotion?'reduced':'auto';
    match.hidden=s.screen!=='match'; menu.hidden=!match.hidden; match.dataset.timed=m.hasTimedRoutes?'yes':'no';
    if(match.hidden){
      let html='';
      const tierButtons=()=>[['learning','Learning'],['standard','Standard'],['expert','Expert']].map(([id,l])=>button(l,'difficulty',id,{active:s.difficulty===id})).join('');
      const backBar=(label='Back',to='home')=>'<nav class="sv-back-bar" aria-label="Page navigation">'+button(label,'navigate',to)+'</nav>';
      const rewardsBrief=r=>r?'<div class="sv-reward-plan"><strong>Star goals</strong><p>★ Win the operation. +★ Preserve '+esc(r.reservePercent)+'% of starting + generated forces. +★ '+esc(r.label)+'</p></div>':'';
      const sectorChooser=(list,practice=false)=>{
        const sectors=list||[],sector=sectors.find(x=>x.id===s.selectedSector)||sectors[0],current=sector?.maps.find(x=>x.mapId===(practice?s.practiceMapId:s.mapId));
        const tabs=sectors.map(x=>button(x.title,'sector',x.id,{active:x.id===sector?.id})).join('');
        const briefing=current&&!practice?'<section class="sv-selected-brief"><h3>'+esc(current.label)+'</h3><p>'+esc(current.objective)+'</p><p class="sv-record">15-minute operation limit.</p>'+(current.hint?'<p>'+esc(current.hint)+'</p>':'')+(s.learningStartBrief?'<p>'+esc(s.learningStartBrief)+'</p>':'')+rewardsBrief(current.reward)+'<p class="sv-record">Loadout: '+esc((s.doctrines||[]).find(d=>d.id===s.effectiveDoctrine)?.label||'Plain')+'</p><div class="sv-map-launch">'+button('Begin operation','start','campaign',{primary:true,disabled:s.busy})+button('Doctrine Studio','navigate','doctrine')+'</div></section>':'';
        const rows=(sector?.maps||[]).map(x=>{
          const active=x.mapId===(practice?s.practiceMapId:s.mapId),status=practice?'Practice':x.locked?'Locked':x.stars?x.stars+'/3 ★':'Uncleared';
          const detail=mapInfo===x.mapId?'<div class="sv-map-detail"><p>'+esc(x.objective)+'</p><p>'+esc(x.introduction)+'</p>'+(practice?'':rewardsBrief(x.reward))+(x.record&&!practice?'<p class="sv-record">Best '+clock(x.record.bestTicks/20)+' · '+esc(x.record.wins)+' recorded wins</p>':'')+'</div>':'';
          return '<article class="sv-map-row">'+button(x.label,practice?'practiceMap':'map',x.mapId,{active,disabled:x.locked})+'<span class="sv-map-status">'+esc(status)+'</span>'+button('Info','mapInfo',x.mapId,{active:mapInfo===x.mapId,ariaLabel:'Preview '+x.label})+detail+'</article>';
        }).join('');
        return '<section class="sv-group sv-sector"><h2>Sector</h2><div class="sv-sector-grid">'+tabs+'</div>'+(sector?'<p class="sv-sector-description">'+esc(sector.description)+'</p>':'')+briefing+(practice?'':'<p class="sv-record">Clear the preceding operation on this difficulty or harder to unlock the next.</p>')+'<div class="sv-map-rows">'+rows+'</div></section>';
      };
      const launchInfo=(name)=>'<section class="sv-group sv-objective"><h2>Operation briefing</h2><p>'+esc(s.selectedObjective||'Choose an available operation.')+'</p><p class="sv-record">15-minute operation limit.</p>'+(s.selectedHint?'<p>'+esc(s.selectedHint)+'</p>':'')+(s.learningStartBrief?'<p>'+esc(s.learningStartBrief)+'</p>':'')+'<p>Loadout: '+esc(name||'Plain')+'</p></section>';
      if(s.screen==='campaign'){
        html=backBar()+heading('Navigation / 01','Campaign','Clear higher tiers to unlock lower-tier content. Stars are earned separately.');
        html+=group('Difficulty',tierButtons())+sectorChooser(s.sectors);
        html+=group('Knowledge',button('Field guide','navigate','guide'));
        
      }else if(s.screen==='doctrine'){
        html=backBar('Back to setup',s.returnTo||'campaign')+heading('Navigation / 02','Doctrine Studio',s.doctrinePractice?'Sandbox: all role-compatible choices available.':'Choose one doctrine. Bonuses never stack.');
        const equipped=s.doctrinePractice?s.practiceDoctrine:s.rankedDoctrine, all=s.doctrines||[], detail=all.find(d=>d.id===doctrineDetail)||all.find(d=>d.id===equipped)||all[0];
        const node=d=>'<div class="sv-doctrine-node" data-branch="'+esc(d.branch)+'">'+button(d.label,'inspectDoctrine',d.id,{active:detail?.id===d.id})+'<span class="sv-node-status">'+esc(d.id===equipped?(d.locked?'Preferred':'Equipped'):d.locked?'Locked':'Available')+'</span></div>';
        const plain=all.find(d=>d.branch==='plain');
        html+='<section class="sv-doctrine-tree" aria-label="Doctrine branches">'+(plain?'<div class="sv-doctrine-root">'+node(plain)+'</div>':'')+'<div class="sv-branch-grid">'+[['weave','Weave','Supply'],['bloom','Bloom','Economy'],['aegis','Aegis','Defense']].map(([id,title,desc])=>'<section class="sv-doctrine-branch" data-branch="'+id+'"><h2>'+title+' <small>'+desc+'</small></h2><div class="sv-branch-nodes">'+all.filter(d=>d.branch===id).sort((a,b)=>a.afterSector-b.afterSector).map(node).join('<div class="sv-branch-link" aria-hidden="true"></div>')+'</div></section>').join('')+'</div></section>';
        if(detail)html+='<section class="sv-doctrine-detail"><h2>'+esc(detail.label)+'</h2><p class="sv-record">'+esc(detail.afterSector?'Sector '+detail.afterSector+' unlock':'Starting loadout')+'</p><p><strong>Strength:</strong> '+esc(detail.benefit)+'</p><p><strong>Tradeoff:</strong> '+esc(detail.cost)+'</p><p class="sv-record">'+esc(detail.id===equipped?(detail.locked?'Preferred; unavailable on this map. Plain is used.':'Equipped · one active doctrine'):detail.locked?detail.unlockLabel:'Available to equip')+'</p>'+button(detail.id===equipped?'Equipped':'Equip '+detail.label,'doctrine',detail.id,{primary:detail.id!==equipped,disabled:detail.locked||detail.id===equipped})+'</section>';
      }else if(s.screen==='guide'){
        html=backBar('Back',s.returnTo||'home')+heading('Knowledge base','Field guide','The values below are base model statistics. Doctrine and supply may modify them.');
        html+='<div class="sv-doctrine-grid">'+(s.roleGuide||[]).map(r=>'<article class="sv-doctrine-card"><h2>'+esc(r.label)+'</h2><p>'+esc(r.description)+'</p><p class="sv-record">'+esc(r.rate)+' units/sec · cap '+esc(r.cap)+' · defense ×'+esc(r.defense)+'</p></article>').join('')+'</div>';
        if(s.firstLightGuide)html+=group('First Light', '<p>'+esc(s.firstLightGuide)+'</p>');
        html+=group('Orders', '<p>Every operation has a 15-minute limit. If no faction wins by then, it ends in a draw.</p><p>Tap a friendly node and then an adjacent target; choose the dispatch percentage, verify the quote and Send. Drag to send immediately when enabled. Friendly nodes can reinforce one another.</p><p>Supply travels through connected friendly holdings to a Core. A site cut off from supply keeps normal production during a short grace period; afterward it produces at the reduced rate. Reconnect to restore full production.</p><p>A generation cap limits new production, not storage. Friendly reinforcements can exceed that number.</p><p>Timed routes on Tides of Glass and Veilstorm never close. They alternate normal and fast travel. Select a timed link to see the current window and the next ETA. A dispatched fleet keeps its departure ETA.</p>');
        html+=group('Stars','<p>A genuine win earns one star. Two independent bonuses can each earn an additional star: preserve the displayed percentage of all starting and produced forces, and complete the operation-specific tactical goal. Remaining forces include units in transit. Each map and difficulty has its own earned stars and best time. Practice earns no ranked stars.</p>');

      }else if(s.screen==='practice'){
        html=backBar()+heading('Navigation / 03','Practice sandbox','All authored operations and supported loadouts are available; no ranked awards or unlocks.');
        html+=group('Difficulty',tierButtons())+sectorChooser(s.practiceSectors,true);
        html+=group('Isolated production',[50,70,100].map(p=>button(p+'%','practiceSupply',p,{active:s.practiceSupply===p})).join(''));
        html+=group('Opponent behavior',[['default','Authored'],['expansion','Expansion'],['defensive','Defense'],['cut','Cut supply'],...(s.adaptiveAvailable?[['adaptive-expansion','Adaptive Expansion']]:[])].map(([id,l])=>button(l,'practicePolicy',id,{active:s.practicePolicy===id})).join('')+(s.adaptiveAvailable?'<p>Optional rival: Adaptive Expansion stages a breakthrough if neither side claims rival territory for 20 seconds. Same unit stats. Skirmish only.</p>':''));
        html+=group('Seed', '<p class="sv-record">'+esc(s.practiceSeed)+'</p>'+button('Fresh seed','freshSeed')+button('Default seed','defaultSeed'));
        if(s.canContinuePractice) html+=group('Saved practice',button('Continue practice','continuePractice','',{disabled:s.busy}));
        html+=launchInfo((s.doctrines||[]).find(d=>d.id===s.effectiveDoctrine)?.label);
        html+=group('Launch',button('Doctrine Studio','navigate','doctrine')+button('Field guide','navigate','guide')+button('Begin practice','start','practice',{primary:true,disabled:!s.practiceMapId||s.busy}));
      }else if(s.screen==='echo'){
        html=backBar()+heading('Strategy / Echo Lab','Echo Lab','Revisit your own completed battle, rewind a decision, and play a different approach. No campaign or ordinary practice progress changes.');
        const archive=s.echoArchive??[],archiveLabel=r=>'Recording '+(archive.findIndex(x=>x.id===r.id)+1)+': '+r.title+' · '+r.outcome+(r.seconds===null?'':' · '+clock(r.seconds));
        if(archive.length){html+='<section class="sv-group"><h2>Personal recordings · '+archive.length+'/'+(s.echoArchiveLimit??3)+'</h2><p>Keep memorable wins, setbacks or different tactics. Recordings are replay-verified when opened. No ranked rewards.</p>'+archive.map(r=>{const selected=r.id===s.echoSelectedId,verified=selected&&s.echo;return '<article class="sv-echo-card" data-echo-entry="'+esc(r.id)+'"><h3>'+esc('Recording '+(archive.findIndex(x=>x.id===r.id)+1)+' · '+r.title)+'</h3><p>'+esc(r.outcome+(r.difficulty?' · '+r.difficulty:'')+(r.rivalLabel?' · '+r.rivalLabel:'')+(r.doctrine&&s.doctrines?.find(d=>d.id===r.doctrine)?.title?' · '+s.doctrines.find(d=>d.id===r.doctrine).title:'')+(r.origin==='unknown'?' · earlier recording':' · '+r.origin)+(r.savedAt===null?'':' · '+new Date(r.savedAt).toLocaleDateString()))+(r.seconds===null?'':' · '+clock(r.seconds))+'</p>'+(verified?'<p>'+esc(captureCount(s.echo.original.captures))+' · Replay verified</p><div class="sv-flow">'+button('Inspect recording','echoInspect','',{primary:true})+button('Rehearse from start','echoRestart')+button('Delete recording','echoDeleteDialog',r.id)+'</div>':selected?'<p>Recording unavailable. Original bytes retained.</p>'+button('Delete recording','echoDeleteDialog',r.id):button('Open recording','echoSelect',r.id,{ariaLabel:'Open '+archiveLabel(r)}))+'</article>'}).join('')+'<p>Storage: '+Math.ceil((s.echoArchiveBytes??0)/1024)+' KiB of '+Math.floor((s.echoArchiveMaxBytes??1048576)/1024)+' KiB. No recording is removed automatically.</p></section>';}
        else if(s.echoArchiveUnavailable)html+='<section class="sv-echo-card"><h2>Archive unavailable</h2><p>Original bytes retained. Deletion of an unreadable archive may remove all its recordings.</p>'+button('Delete unreadable archive','echoDeleteDialog','unreadable-archive')+'</section>';
        else html+='<section class="sv-echo-card"><h2>No recording kept</h2><p>Complete a campaign or practice operation, then choose Keep recording in the report. Up to three recordings can be kept on this device.</p></section>';
        if(s.echoError)html+='<p role="alert">'+esc(s.echoError)+'</p>';
      }else if(s.screen==='settings'){
        html=heading('Preferences','Settings');
        html+=group('Audio',button('Sound','setting','sound',{active:settings.sound})+button('Music','setting','music',{active:settings.music}));
        html+=group('Display',button('Reduced motion','setting','reducedMotion',{active:settings.reducedMotion})+button('High contrast','setting','contrast',{active:settings.contrast}));
        html+=group('Controls',button('Drag to send','setting','dragToSend',{active:settings.dragToSend}));
        html+=group('Match defaults',button('Normal speed','settingValue','speed:1',{active:settings.speed!==2})+button('Double speed','settingValue','speed:2',{active:settings.speed===2})+button('Start paused','setting','startPaused',{active:settings.startPaused}));
        html+=group('Progress',button('Reset progress…','resetDialog')+button('Back','navigate',s.returnTo||'home'));
      }else if(s.screen==='report'&&s.mode==='echo'){
        const c=s.report?.echoCompare;html=heading('Echo Lab / Comparison','Alternate outcome',s.report?.summary||'');
        if(s.report?.cause)html+='<p class="sv-result-cause">'+esc(s.report.cause)+'</p>';
        if(c)html+='<section class="sv-echo-card"><table class="sv-echo-compare"><thead><tr><th scope="col">Metric</th><th scope="col">Recorded</th><th scope="col">Alternative</th></tr></thead><tbody>'+[['Outcome','outcome'],['Time','seconds'],['Captures','captures'],['Forces remaining','ownUnits'],['Forces lost','losses']].map(([label,key])=>'<tr><th scope="row">'+esc(label)+'</th><td>'+esc(key==='seconds'?clock(c.recorded[key]):c.recorded[key])+'</td><td>'+esc(key==='seconds'?clock(c.fork[key]):c.fork[key])+'</td></tr>').join('')+'</tbody></table><p>Original recording unchanged. No ranked awards.</p></section>';
        html+=group('Echo Lab',button('Try again','replay')+button('Back to Echo Lab','navigate','echo',{primary:true})+button('Home','navigate','home'));
      }else if(s.screen==='report'){
        html='<div class="sv-report-mark" aria-hidden="true"></div>'+heading('Operation report',s.report?.won?'Sector secured':s.report?.draw?'Stalemate':'Sector lost',s.report?.summary||'');
        if(s.report?.cause)html+='<p class="sv-result-cause">'+esc(s.report.cause)+'</p>';
        if(s.report?.rewardChecks?.length) html+='<section class="sv-group"><h2>'+esc(s.report.ranked?'Star checklist':s.report.unsaved?'Goals (not saved)':'Practice goals (unranked)')+'</h2><div class="sv-reward-results">'+s.report.rewardChecks.map(r=>'<p><strong class="'+(r.met?'sv-reward-met':'sv-reward-unmet')+'">'+(r.met?'✓ Achieved':'○ Not awarded')+'</strong> · '+esc(r.label)+(r.detail?' · '+esc(r.detail):'')+'</p>').join('')+'</div></section>';
        if(s.report?.metrics) html+='<section class="sv-group"><h2>Operation metrics</h2><div class="sv-map-grid">'+s.report.metrics.map(r=>'<article class="sv-map-card"><strong>'+esc(r.value)+'</strong><p>'+esc(r.label)+'</p></article>').join('')+'</div></section>';
        if(s.report?.insight)html+='<section class="sv-group sv-objective"><h2>Strategy note</h2><p>'+esc(s.report.insight)+'</p></section>';
        if(s.report?.recordable||s.report?.recordKept)html+=group('Echo Lab',s.report.recordKept?'<p>Recording kept on this device.</p>'+button('Open Echo Lab','navigate','echo'):s.echoArchiveUnavailable?'<p>Resolve the unreadable archive before keeping a new recording.</p>'+button('Open Echo Lab','navigate','echo'):button((s.echoArchive?.length??0)>=(s.echoArchiveLimit??3)?'Choose recording to replace':'Keep recording','echoKeepDialog'))+(s.echoError?'<p role="alert">'+esc(s.echoError)+'</p>':'');
        if(s.pendingResult)html+=group('Unsaved result',button('Retry result save','retryResult','',{primary:true})+button('Leave result unsaved','leaveResult'));
        if(!s.pendingResult)html+=group('Debrief',[[s.report?.won&&s.report?.nextId?'Next operation':null,'next',s.report?.nextId],['Replay','replay'],['Home','navigate','home']].filter(x=>x[0]).map(x=>button(...x)).join(''));
      }else{
        html='<div class="sv-home-mark" aria-hidden="true"></div>'+heading('Conquest beyond the light','Siderveil','Command luminous citadels. Redirect your forces. Take the veil.');
        html+='<div class="sv-flow">'+(s.canContinue?button('Continue','continue','',{primary:true,disabled:s.busy}):'')+button('New campaign','navigate','campaign',{primary:!s.canContinue})+button('Expeditions','navigate','expeditions')+button('Fracture Accord','navigate','fracture')+button('Skirmish','navigate','practice')+button('Echo Lab','navigate','echo')+button('Veil Chronicle','navigate','chronicle')+button('Field guide','navigate','guide')+button('Settings','navigate','settings')+'</div>';
      }
      if(s.offlineStatus) html+='<p class="sv-fixture" role="status">'+esc(s.offlineStatus)+'</p>'+(s.offlineStatus.includes('Retry offline setup.')?button('Retry offline setup','retryOffline'):'');
      if(s.persistenceNotice||s.storageWarnings?.length)html='<p class="sv-persistence-notice" role="alert">'+esc(s.persistenceNotice||s.storageWarnings.join(' '))+'</p>'+html;
      if(s.fixture) html+='<p class="sv-fixture">Interface fixture · no simulated battle</p>';
      paint(menu,html);
    }else{
      const selected=m.selected, expanded=selected&&!compact, preview=selected?.previews?.[percent];
      const factionClasses = {teal:['teal','◆'],copper:['copper','■'],violet:['violet','⬟'],neutral:['neutral','○']};
      const factions = (m.factions||[]).map(f=>{const [tone]=factionClasses[f.id]||factionClasses.neutral;return '<span class="sv-faction sv-'+tone+'"><img src="./assets/owner-'+tone+'.svg" alt="" aria-hidden="true"> '+esc(f.label||f.id)+' '+esc(f.count)+'</span>';}).join('');
      const meterColors={teal:'#71e6d7',copper:'#ffba85',violet:'#cb9af3',neutral:'#aebbd4'};
      const meter=(m.factions||[]).length>1?'<div class="sv-faction-meter" aria-hidden="true">'+(m.factions||[]).map(f=>'<b style="--share:'+Math.max(0,Number(f.count)||0)+';--fill:'+(meterColors[f.id]||meterColors.neutral)+'"></b>').join('')+'</div>':'';
      paint(top,'<div class="sv-status"><strong>'+esc(m.title||'Operation')+'</strong><span aria-label="Elapsed time">'+clock(m.seconds)+'</span>'+(m.resources==null?'':'<span class="sv-resource">'+esc(m.resources)+'</span>')+(m.ai==null?'':'<span class="sv-ai">'+esc(m.ai)+'</span>')+factions+meter+'</div><div class="sv-flow sv-hud-actions">'+(s.mode==='echo-review'?button('Back','navigate','echo'):button(m.paused?'Resume':'Pause','pause')+button(m.speed===2?'2×':'1×','speed'))+'</div>');
      let html='';
      if(s.mode==='echo-review'&&s.echo){const e=s.echo,d=e.decision;html='<div class="sv-echo-review"><div class="sv-echo-position"><strong>'+esc(d?'Before decision '+(e.cursor+1)+' / '+e.total:'Checkpoint '+(e.cursor+1)+' / '+e.total)+'</strong><span>'+esc(d?d.sourceLabel+' → '+d.targetLabel+' · '+d.pct+'%':(e.forkStatus||'Recorded '+clock(e.original.seconds)))+'</span></div><div class="sv-echo-controls">'+button('Time','echoSeek','time',{active:e.seek==='time'})+button('Decision','echoSeek','decision',{active:e.seek==='decision',disabled:!e.hasDecisions})+button('‹','echoMove','-1',{ariaLabel:'Previous checkpoint',disabled:!e.hasPrev})+button('›','echoMove','1',{ariaLabel:'Next checkpoint',disabled:!e.hasNext})+button('Fork here','echoFork','',{primary:true,disabled:!e.canFork})+'</div></div>';}
      else if(m.eliminated){html='<section class="sv-eliminated" role="status"><p>Your forces are eliminated. Keep watching or surrender.</p>'+button('Surrender','surrender','',{primary:true})+'</section>';}
      else if(selected){
        html='<div class="sv-order-summary"><div><strong>'+esc(selected.label)+'</strong><span>'+esc([selected.type,selected.count==null?null:selected.count+' '+(selected.count===1?'unit':'units'),selected.supply].filter(x=>x!=null).join(' · '))+'</span></div><div class="sv-flow">'+button(compact?'Orders':'Collapse','compact')+button('Clear','clear')+'</div></div>';
        if(expanded) html+='<div class="sv-order-controls"><div class="sv-percent" role="group" aria-label="Dispatch fraction">'+[25,50,75,100].map(p=>button(p+'%','percent',p,{active:percent===p})).join('')+'</div><div class="sv-dispatch"><span>'+esc(preview?.count==null?(selected.count===0?'No units to send':m.targetId?'No legal route':'Select a destination'):(m.hint?.startsWith('Dispatch estimate changed')?'Updated: ':'')+preview.count+' '+(preview.count===1?'unit':'units')+(Number.isFinite(preview.seconds)?' · ETA '+Number(preview.seconds.toFixed(2))+'s':'')+(m.targetLabel?' · '+m.targetLabel:''))+'</span>'+(m.paused&&!s.saveFailed?(s.mode==='echo'?button('Leave alternative','echoLeaveDialog'):button('Save & exit','navigate','home')):button(m.hint?.startsWith('Dispatch estimate changed')?'Send again':'Send','send','',{primary:true,disabled:!m.targetId||!preview?.count||preview?.allowed===false||m.paused}))+'</div></div>';
      }else if(m.hint) html='<p class="sv-hint">'+esc(m.hint)+'</p>';
      if(expanded&&m.timedRoute){
        const t=m.timedRoute;html+='<div class="sv-timed-route"><strong>'+esc(t.fast?'Fast window':'Normal window')+'</strong> · changes in '+esc(Number(t.changeIn.toFixed(2)))+'s · next ETA '+esc(Number(t.nextEta.toFixed(2)))+'s'+(m.lastTimedDispatch?' · Last dispatch '+esc(m.lastTimedDispatch.count)+' unit'+(m.lastTimedDispatch.count===1?'':'s')+' / '+esc(Number(m.lastTimedDispatch.seconds.toFixed(2)))+'s':'')+'</div>';
      }
      if(s.saveFailed||s.volatile)html+='<p class="sv-persistence-notice" role="alert">'+esc(s.persistenceNotice||'Session-only battle. No progress will be saved.')+'</p>';
      if(m.paused&&s.saveFailed&&['ranked','practice'].includes(s.mode))html+='<div class="sv-flow sv-paused-actions">'+button('Retry save & exit','retrySave')+button('Leave unsaved','leaveUnsaved')+'</div>';
      else if(m.paused&&s.mode!=='echo-review'&&!expanded) html+='<div class="sv-flow sv-paused-actions">'+(s.mode==='echo'?button('Leave alternative','echoLeaveDialog'):button('Save & exit','navigate','home'))+'</div>';
      paint(orders,html); orders.hidden=!html;
    }
    if(s.launchPrompt&&!dialog.open&&!modal){paint(dialog,'<h2>Unfinished battle</h2><p>Resume the existing battle or explicitly replace it with a new one.</p><div class="sv-flow">'+button('Resume','launchResume')+button('Replace','launchReplace','',{primary:true})+button('Cancel','launchCancel')+'</div>');dialog.showModal();dialog.querySelector('button').focus();}
    else if(modal==='reset'&&!dialog.open){paint(dialog,'<h2>Reset progress?</h2><p>This deletes campaign and ordinary practice progress. This cannot be undone. Echo Lab recordings can be deleted separately.</p><div class="sv-flow">'+button('Keep progress','cancelReset')+button('Delete progress','reset')+'</div>');dialog.showModal();dialog.querySelector('button').focus();}
    else if(modal==='echoLeave'&&!dialog.open){paint(dialog,'<h2>Leave this alternative?</h2><p>This unranked attempt is not saved. Your original recording and other progress remain unchanged.</p><div class="sv-flow">'+button('Keep playing','cancelEcho')+button('Leave alternative','echoLeave')+'</div>');dialog.showModal();dialog.querySelector('button').focus();}
    else if((modal==='echoKeep'||modal==='echoDelete')&&!dialog.open){const keep=modal==='echoKeep',items=reviewedEchoItems,full=items.length>=(s.echoArchiveLimit??3),label=r=>'recording '+(items.findIndex(x=>x.id===r.id)+1)+': '+r.title+' · '+r.outcome+(r.seconds===null?'':' · '+clock(r.seconds)),target=items.find(r=>r.id===reviewedEchoTarget),bad=reviewedEchoTarget==='unreadable-archive';if(keep){paint(dialog,'<h2>'+(full?'Choose a recording to replace':'Keep this recording?')+'</h2><p>'+esc(full?'The archive is full. Replacing a named recording removes only that recording.':'Keep this battle in an available slot. You may instead explicitly replace a named recording.')+'</p><p>No change to campaign or ordinary practice progress.</p><div class="sv-flow">'+button('Cancel','cancelEcho')+(!full?button('Keep recording','echoKeep','append',{primary:true}):'')+items.map(r=>button('Replace '+label(r),'echoKeep','replace:'+r.id)).join('')+'</div>');}else{paint(dialog,'<h2>'+esc(bad?'Delete unreadable archive?':'Delete this recording?')+'</h2><p>'+esc(bad?'This explicitly removes the unreadable Echo archive, which may contain multiple recordings. The original bytes cannot be recovered after deletion.':('Remove only '+(target?label(target):'the reviewed recording')+'. Other recordings remain.'))+'</p><p>Campaign and ordinary practice progress are unchanged.</p><div class="sv-flow">'+button('Cancel','cancelEcho')+button(bad?'Delete unreadable archive':'Delete recording','echoDelete',reviewedEchoTarget)+'</div>');}dialog.showModal();dialog.querySelector('button').focus();}
    else if(!modal&&!s.launchPrompt&&dialog.open) dialog.close();
    if(focus){ if(match.hidden) menu.querySelector('h1')?.focus({preventScroll:true}); else if(!match.contains(document.activeElement)) top.querySelector('button')?.focus({preventScroll:true}); }
  }
  const captureOffer=()=>{const m=state.match||{};return {sourceId:m.selected?.id,targetId:m.targetId,percent,displayedOffer:m.selected?.previews?.[percent]?.offer};};
  const press=e=>{pressedOffer=e.target.closest('button[data-action=send]')?captureOffer():null;};
  const keyPress=e=>{if((e.key==='Enter'||e.key===' ')&&!e.repeat)press(e);};
  const cancelPress=()=>{pressedOffer=null;};
  function click(e){const pending=pressedOffer;pressedOffer=null;const b=e.target.closest('button[data-action]'); if(!b||b.disabled||!host.contains(b))return;
    const {action,value}=b.dataset,m=state.match||{};
    if(action==='echoLeaveDialog'){modal='echoLeave';draw();return;}
    if(action==='echoLeave'){modal='';draw();emit('navigate','echo');return;}
    if(action==='echoKeepDialog'||action==='echoDeleteDialog'){reviewedEcho=state.echoIdentity;reviewedEchoItems=(state.echoArchive??[]).map(x=>({...x}));reviewedEchoTarget=value||state.echoSelectedId;modal=action==='echoKeepDialog'?'echoKeep':'echoDelete';draw();return;}
    if(['echoKeep','echoDelete','cancelEcho'].includes(action)){modal='';draw();if(action!=='cancelEcho')emit(action,value,reviewedEcho);return;}
    if(action==='resetDialog'){reviewedReset=state.resetIdentity;modal='reset';draw();return;}
    if(action==='cancelReset'||action==='reset'){modal='';draw();if(action==='reset')emit('reset',reviewedReset);return;}
    if(action==='mapInfo'){mapInfo=mapInfo===value?'':value;draw();return;}
    if(action==='inspectDoctrine'){doctrineDetail=value;draw();return;}
    if(action==='sector')mapInfo='';
    if(action==='compact'){compact=!compact;draw();return;}
    if(action==='percent'){percent=Number(value);emit('percent',percent);draw();return;}
    if(action==='send'){emit('send',pending||captureOffer());return;}
    if(action==='pause'){emit('pause',!m.paused);return;}
    if(action==='speed'){emit('speed',m.speed===2?1:2);return;}
    if(action==='setting'){emit('setting',value,!state.settings?.[value]);return;}
    if(action==='settingValue'){const [k,n]=value.split(':');emit('setting',k,Number(n));return;}
    emit(action,value);
  }
  const cancel=e=>{e.preventDefault();if(state.launchPrompt)emit('launchCancel');else{modal='';draw();}};
  host.addEventListener('pointerdown',press);host.addEventListener('pointercancel',cancelPress);host.addEventListener('keydown',keyPress);host.addEventListener('click',click);dialog.addEventListener('cancel',cancel);
  return {setState(next){const previous=state;state=next||{};if([25,50,75,100].includes(state.fraction))percent=state.fraction;if(previous.match?.selected?.id!==state.match?.selected?.id)compact=false;const focus=screen!==state.screen;if(focus){mapInfo='';doctrineDetail='';window.scrollTo(0,0);menu.scrollTop=0;}screen=state.screen;if(state.announcement&&announce.textContent!==String(state.announcement))announce.textContent=String(state.announcement);draw(focus);},destroy(){host.removeEventListener('pointerdown',press);host.removeEventListener('pointercancel',cancelPress);host.removeEventListener('keydown',keyPress);host.removeEventListener('click',click);dialog.removeEventListener('cancel',cancel);if(dialog.open)dialog.close();host.replaceChildren();}};
}
