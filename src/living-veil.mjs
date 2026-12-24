// Optional visual-only study. By construction, all paths derive from truth graph,
// active packet render positions, current supply and actualTransitions; never writes model.
import {edgeControl,curvePoint,ownerColor,ownerKey} from './render-layout.mjs';
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const hash=s=>{let h=2166136261;for(const c of String(s))h=Math.imul(h^c.charCodeAt(0),16777619);return h>>>0;};
const COLORS={teal:0x74e6da,copper:0xffb77f,violet:0xc69bfa,neutral:0xabb8d1};
const hex=c=>'#'+c.toString(16).padStart(6,'0');
export function createLivingVeil(){
 let cachedLayout=null,cache=new Map(),winKey=null,winDistances=new Map();
 function geom(d,e){if(cachedLayout!==d.layout){cachedLayout=d.layout;cache=new Map();}if(cache.has(e.id))return cache.get(e.id);const a=d.layout.points[e.from],b=d.layout.points[e.to],c=edgeControl(d.layout,e);if(!a||!b||!c)return null;let length=Math.hypot(b.x-a.x,b.y-a.y);const inset=Math.min(.18,(d.layout.artSize*.33)/Math.max(1,length));const p={a,b,c,length,inset,phase:(hash(e.id)%1000)/1000*Math.PI*2};cache.set(e.id,p);return p;}
 function point(g,t,offset=0){const x=curvePoint(g.a,g.c,g.b,t);return {x:x.x-Math.sin(x.rotation)*offset,y:x.y+Math.cos(x.rotation)*offset,rotation:x.rotation};}
 function segment(g,u,v,count,offset=0){const p=[];for(let i=0;i<=count;i++){const t=u+(v-u)*i/count;p.push(point(g,t,typeof offset==='function'?offset(t):offset));}return p;}
 function facts(d){const nodes=new Map(d.view.nodes.map(n=>[n.id,n])),used=new Set(d.view.packets.map(p=>p.edgeId));return {nodes,used};}
 function victoryDistances(d){const w=d.view.result?.winner,key=w?d.view.mapId+':'+d.view.result.tick+':'+w:null;if(key===winKey)return winDistances;winKey=key;winDistances=new Map();if(!key)return winDistances;const own=new Set(d.view.nodes.filter(n=>n.owner===w&&n.supply==='connected').map(n=>n.id)),queue=d.view.nodes.filter(n=>own.has(n.id)&&n.type==='core').map(n=>n.id);for(const id of queue)winDistances.set(id,0);for(let i=0;i<queue.length;i++){const id=queue[i],depth=winDistances.get(id);for(const e of d.view.edges){if(e.locked)continue;const other=e.from===id?e.to:e.to===id?e.from:null;if(other&&own.has(other)&&!winDistances.has(other)){winDistances.set(other,depth+1);queue.push(other);}}}return winDistances;}
 function edgeInfo(d,e,f){const a=f.nodes.get(e.from),b=f.nodes.get(e.to),same=a?.owner!=null&&a.owner===b?.owner;return {a,b,owner:same?a.owner:null,powered:!e.locked&&same&&a.supply==='connected'&&b.supply==='connected',cut:!e.locked&&same&&(a.supply!=='connected'||b.supply!=='connected'),marked:(d.sel===e.from&&d.tar===e.to)||(d.sel===e.to&&d.tar===e.from),adjacent:d.sel===e.from||d.sel===e.to,timed:!!e.window,fast:!!e.currentWindow?.fast,used:f.used.has(e.id)};}
 function base(d,painter){const f=facts(d),hc=d.highContrast;for(const e of d.view.edges){const g=geom(d,e);if(!g)continue;const z=edgeInfo(d,e,f),lo=g.inset,hi=1-lo,col=z.owner?ownerColor(z.owner):0x91a5c7;
  if(e.locked){ // Authored shared reserve crossing, not ordinary supply loss.
   const gold=hc?0xfff1b2:0xf4cf86,m=point(g,.5),r=m.rotation;
   painter.path(segment(g,lo,.39,8),gold,hc?1.8:1.2,.78);painter.path(segment(g,.61,hi,8),gold,hc?1.8:1.2,.78);
   // Fixed upright lock shape remains readable in monochrome and reduced motion.
   const x=m.x,y=m.y;painter.path([{x:x-5,y:y-1},{x:x-5,y:y+6},{x:x+5,y:y+6},{x:x+5,y:y-1},{x:x-5,y:y-1}],gold,hc?1.8:1.4,1);
   painter.path([{x:x-3.5,y:y-1},{x:x-3.5,y:y-5},{x:x,y:y-7},{x:x+3.5,y:y-5},{x:x+3.5,y:y-1}],gold,hc?1.8:1.4,1);painter.dot(x,y+2,1,gold,1);continue;
  }
  if(z.cut){ // explicit break at true edge center, independent of hue
   painter.path(segment(g,lo,.42,8),col,hc?1.65:1,.43);painter.path(segment(g,.58,hi,8),col,hc?1.65:1,.43);const m=point(g,.5),r=m.rotation;for(const shift of [-3,3]){const cx=m.x+Math.cos(r)*shift,cy=m.y+Math.sin(r)*shift;const ang=r+Math.PI/3;painter.path([{x:cx-Math.cos(ang)*4,y:cy-Math.sin(ang)*4},{x:cx+Math.cos(ang)*4,y:cy+Math.sin(ang)*4}],0xffc18d,1.25,.9);} }
  else if(z.powered){ // connected geometry has fluid layered filament, not a hard rod; constant conservative backbone for reduced motion.
    painter.path(segment(g,lo,hi,12),col,8.4,hc?.07:.057);painter.path(segment(g,lo,hi,16),col,hc?1.35:.72,hc?.64:.20);painter.path(segment(g,lo,hi,14,t=>2.4*Math.sin(Math.PI*(t-lo)/(hi-lo))),col,.70,hc?.55:.24);
  } else { // dotted starlight adjacency: available route is visible but not mistaken for energized supply.
    const n=Math.max(5,Math.floor(g.length/13));for(let k=1;k<n;k++){const t=lo+(hi-lo)*k/n,mid=point(g,t);const opacity=hc?.85:z.adjacent?.84:z.used?.62:.48;const radius=hc?1.45:z.adjacent?1.48:z.used?1.25:1.10;painter.dot(mid.x,mid.y,radius,z.adjacent?0xe9d4a4:0xb7c9e4,opacity);}
    painter.path(segment(g,lo,hi,12),z.adjacent?0xe0c996:0x9eb5d8,z.adjacent?.84:.62,hc?.42:z.adjacent?.38:.27);
  }
  if(z.adjacent&&!z.marked){const pts=segment(g,lo,hi,14);painter.path(pts,0xf0d6a3,hc?1.35:.8,hc?.45:.30);}
  if(z.timed){const m=point(g,.5),r=m.rotation,c=Math.cos(r),s=Math.sin(r),p=(x,y)=>({x:m.x+c*x-s*y,y:m.y+s*x+c*y});
   // True phase encoded by a distinct outlined shape, not just a hue. Normal = hourglass; fast = diamond.
   const k=z.fast?0xd2fbec:0xf4d8a3,pts=z.fast?[p(-6,0),p(0,-4),p(6,0),p(0,4),p(-6,0)]:[p(-5,-4),p(5,-4),p(-5,4),p(5,4),p(-5,-4)];painter.path(pts,k,hc?1.65:1.2,.94);}
  if(z.marked){const good=!!d.q?.ok,mark=good?0xffe3a5:0xffa59a;const seq=segment(g,lo,hi,18);for(let i=0;i<seq.length-1;i+=2)painter.path([seq[i],seq[i+1]],mark,hc?2:1.05,.83);const t=d.sel===e.from?.79:.21,m=point(g,t),rot=m.rotation+(d.sel===e.from?0:Math.PI);painter.path([{x:m.x-Math.cos(rot-.55)*5,y:m.y-Math.sin(rot-.55)*5},m,{x:m.x-Math.cos(rot+.55)*5,y:m.y-Math.sin(rot+.55)*5}],mark,1.4,.94);}
 }}
 function dynamic(d,painter){if(d.reducedMotion)return;const f=facts(d),winner=d.view.result?.winner,win=winner!=null?clamp(d.winAge/1800,0,1):0,time=d.rt/20+(winner!=null?Math.min(d.winAge,2000)/1000:0),distances=victoryDistances(d);
 // Quiet living energy follows actual supplied paths only. Never draws impact on packet crossing.
 for(const e of d.view.edges){const g=geom(d,e);if(!g)continue;const z=edgeInfo(d,e,f);if(!z.powered)continue;const col=ownerColor(z.owner),lo=g.inset,hi=1-lo;const incident=d.fx.find(x=>(x.kind==='capture'||x.kind==='reconnect')&&(x.id===e.from||x.id===e.to)&&x.owner===z.owner);let frac=((time*.16+(g.phase/(2*Math.PI)))%1+1)%1;if(incident){const elapsed=clamp((d.rt-incident.tick)/18,0,1);frac=incident.id===e.from?elapsed:1-elapsed;}else if(winner===z.owner&&d.winAge<2000){const da=distances.get(e.from)??0,db=distances.get(e.to)??0,delay=Math.min(da,db)*180;const pulse=clamp((d.winAge-delay)/480,0,1);frac=da<=db?pulse:1-pulse;}
   const amp=d.highContrast?.9:2.5;const wave=(t)=>amp*Math.sin(2*Math.PI*(t*1.35-time*.62)+g.phase)*Math.sin(Math.PI*(t-lo)/(hi-lo));painter.path(segment(g,lo,hi,14,wave),col,.84,d.highContrast?.60:.50);if(!d.highContrast)painter.path(segment(g,lo,hi,14,t=>-wave(t)*.80),col,.55,.32);
   const center=lo+(hi-lo)*frac,left=Math.max(lo,center-.12),right=Math.min(hi,center+.12),focal=incident?1.25:winner===z.owner?1+win*.5:1; if(right-left>.01){painter.path(segment(g,left,right,5,wave),col,6.2,.10*focal);painter.path(segment(g,left,right,5,wave),col,2.0,.48*focal);const p=point(g,center,wave(center));painter.dot(p.x,p.y,1.65,col,.80);if(g.length>100&&!incident){const offset=center-.28;if(offset>lo+.03&&offset<hi-.03){const second=point(g,offset,wave(offset));painter.dot(second.x,second.y,1.12,col,.48);}};}
 }
 // Actual packet sprite samples remain exactly as baseline. Sparse trailing streaks are cosmetic, strictly within their existing travel tangent.
 const stride=Math.max(1,Math.ceil(d.sprites.length/60));for(let i=0;i<d.sprites.length;i+=stride){const p=d.sprites[i];if(p.progress<.06||p.progress>.96)continue;const l=5+2*Math.sin(time*3+i),a={x:p.x-Math.cos(p.rotation)*l,y:p.y-Math.sin(p.rotation)*l};painter.path([a,{x:p.x,y:p.y}],ownerColor(p.owner),.9,.26);}
 }
 function halos(d,paint){const winner=d.view.result?.winner,distances=victoryDistances(d);for(const n of d.view.nodes){const p=d.layout.points[n.id];if(!p||n.owner==null||n.supply!=='connected')continue;const phase=(hash(n.id)%200)/200*Math.PI*2,breath=d.reducedMotion?.6:.5+.5*Math.sin(d.rt/20*1.25+phase);const ownVictory=winner===n.owner,win=ownVictory?(d.reducedMotion?.6:clamp((d.winAge-(distances.get(n.id)??0)*170)/1100,0,1)):0;const r=d.layout.artSize*(1.45+.13*breath+(ownVictory?.45*win:0));const a=d.highContrast?.11:.28+.07*breath+(ownVictory?.18*win:0);paint(p.x,p.y,r,ownerKey(n.owner),a);}}
 function capture(d,painter){if(d.reducedMotion)return;for(const e of d.fx){if(e.kind!=='capture'&&e.kind!=='reconnect')continue;const p=d.layout.points[e.id];if(!p||e.owner==null)continue;const age=clamp((d.rt-e.tick)/18,0,1),s=d.layout.artSize,fade=(1-age)**1.35,col=ownerColor(e.owner),count=e.kind==='capture'?8:5;
  // Bloom remains tight to the actual captured/reconnected node; not a blast radius.
  for(let i=0;i<count;i++){const angle=i*Math.PI*2/count+hash(e.id)%31*.04;const r=s*(.38+.21*age),r2=r+s*(.05+.06*(1-age));painter.path([{x:p.x+Math.cos(angle)*r,y:p.y+Math.sin(angle)*r},{x:p.x+Math.cos(angle)*r2,y:p.y+Math.sin(angle)*r2}],col,1.1,.75*fade);}
  const arcR=s*(.39+.25*age);for(let j=0;j<3;j++){const a=j*2*Math.PI/3+age*.35,pts=[];for(let i=0;i<=8;i++){const t=a+i*.11;pts.push({x:p.x+Math.cos(t)*arcR,y:p.y+Math.sin(t)*arcR});}painter.path(pts,col,1.0,.52*fade);}
 }
 const winner=d.view.result?.winner;if(winner!=null&&d.winAge<2400){const distances=victoryDistances(d);for(const n of d.view.nodes){if(n.owner!==winner||n.supply!=='connected')continue;const p=d.layout.points[n.id],delay=(distances.get(n.id)??0)*170,local=d.winAge-delay;if(!p||local<0||local>1350)continue;const progress=clamp(local/1350,0,1),fade=(1-progress)*.65,r=d.layout.artSize*(.48+.42*progress),col=ownerColor(winner);for(let arc=0;arc<3;arc++){const pts=[];for(let i=0;i<=10;i++){const a=arc*2*Math.PI/3+i*.14+progress*.45;pts.push({x:p.x+r*Math.cos(a),y:p.y+r*Math.sin(a)});}painter.path(pts,col,1.5,fade);}for(let k=0;k<3;k++){const ang=k*2*Math.PI/3+progress*.52;const r2=r+3;painter.dot(p.x+r2*Math.cos(ang),p.y+r2*Math.sin(ang),1.3,col,fade*.95);}}}
 }
 return {base,dynamic,halos,capture};
}
export function canvasPainter(q){return {path(ps,c,w,a){if(ps.length<2||a<=0)return;q.globalAlpha=a;q.strokeStyle=hex(c);q.lineWidth=w;q.lineCap='round';q.beginPath();q.moveTo(ps[0].x,ps[0].y);for(let i=1;i<ps.length;i++)q.lineTo(ps[i].x,ps[i].y);q.stroke();q.globalAlpha=1;},dot(x,y,r,c,a){q.globalAlpha=a;q.fillStyle=hex(c);q.beginPath();q.arc(x,y,r,0,Math.PI*2);q.fill();q.globalAlpha=1;}};}
export function graphicsPainter(g,z){return {path(ps,c,w,a){if(ps.length<2||a<=0)return;g.lineStyle(w*z,c,a);for(let i=1;i<ps.length;i++)g.lineBetween(ps[i-1].x*z,ps[i-1].y*z,ps[i].x*z,ps[i].y*z);},dot(x,y,r,c,a){g.fillStyle(c,a);g.fillCircle(x*z,y*z,r*z);}};}
export function haloTextures(){const out={};for(const [owner,c] of Object.entries(COLORS)){const cv=document.createElement('canvas');cv.width=cv.height=96;const ctx=cv.getContext('2d'),g=ctx.createRadialGradient(48,48,0,48,48,48),color=hex(c);g.addColorStop(0,color+'90');g.addColorStop(.27,color+'58');g.addColorStop(.56,color+'20');g.addColorStop(1,color+'00');ctx.fillStyle=g;ctx.fillRect(0,0,96,96);out[owner]=cv;}return out;}
