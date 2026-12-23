// Pure display geometry. Never writes to the simulation view.
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const authoredPortrait={
 tutorial:{a:[430,120],b:[555,310],c:[470,500],d:[570,690],e:[430,880]},
 fork:{a:[500,105],b:[230,280],c:[770,280],d:[230,500],e:[770,500],f:[230,720],g:[770,720],h:[500,895],i:[500,500]},
 crossroads:{a:[500,100],b:[130,830],c:[870,830],d:[300,260],e:[700,260],f:[140,520],g:[860,520],h:[300,880],m:[700,880],i:[315,435],j:[500,740],k:[685,435],l:[500,570]}
};
export const OWNER_COLORS=Object.freeze({teal:0x74e6da,copper:0xffb77f,violet:0xc69bfa,neutral:0xa6b1c3});
export const ownerKey=o=>o==null?'neutral':String(o);
export function ownerColor(o){return OWNER_COLORS[ownerKey(o)]??0xe6e6eb;}
export function layoutView(view,width,height,{portrait=height>width,alternate=null}={}){
 const w=Math.max(1,width),h=Math.max(1,height),insetX=Math.min(30,w/2),insetY=Math.min(34,h/2);
 const l=insetX,r=w-insetX,t=insetY,b=h-insetY;
 let points=view.nodes.map(n=>{
  const p=(portrait?(alternate?.portrait??authoredPortrait[view.mapId]):alternate?.landscape)?.[n.id];
  const xy=Array.isArray(p)?p:portrait&&view.mapId!=='crossroads'?[n.y,n.x]:[n.x,n.y];
  return {id:n.id,x:l+clamp(xy[0]/1000,0,1)*(r-l),y:t+clamp(xy[1]/1000,0,1)*(b-t)};
 });
 // Only adjust if actual surface is too tight. Deterministic nearest-point
 // separation, no camera moves or selection-dependent layout. Graph unchanged.
 const minGap=49;
 for(let pass=0;pass<32;pass++){
  let changed=false;
  for(let i=0;i<points.length;i++)for(let j=i+1;j<points.length;j++){
   const a=points[i],z=points[j],dx=z.x-a.x,dy=z.y-a.y,d=Math.hypot(dx,dy);if(d>=minGap)continue;
   const theta=(i*73+j*41)*Math.PI/180,ux=d>0.0001?dx/d:Math.cos(theta),uy=d>0.0001?dy/d:Math.sin(theta),push=(minGap-d)/2+.03;
   a.x=clamp(a.x-ux*push,l,r);a.y=clamp(a.y-uy*push,t,b);z.x=clamp(z.x+ux*push,l,r);z.y=clamp(z.y+uy*push,t,b);changed=true;
  }if(!changed)break;
 }
 // Real hit areas are squares, not circles. Separate overlapping corners too.
 for(let pass=0;pass<48;pass++){
  let changed=false;
  for(let i=0;i<points.length;i++)for(let j=i+1;j<points.length;j++){
   const a=points[i],z=points[j],dx=z.x-a.x,dy=z.y-a.y;if(Math.abs(dx)>=45||Math.abs(dy)>=45)continue;
   const useX=Math.abs(dx)>=Math.abs(dy),axis=useX?'x':'y',lo=useX?l:t,hi=useX?r:b,delta=useX?dx:dy;
   const sign=delta>=0?1:-1,needed=45-Math.abs(delta)+.05,first=clamp(a[axis]-sign*needed/2,lo,hi),second=clamp(z[axis]+sign*(needed-Math.abs(first-a[axis])),lo,hi);
   a[axis]=clamp(first-sign*Math.max(0,needed-Math.abs(first-a[axis])-Math.abs(second-z[axis])),lo,hi);z[axis]=second;changed=true;
  }if(!changed)break;
 }
 const minDistance=points.reduce((v,p,i)=>Math.min(v,...points.filter((_,j)=>j!==i).map(q=>Math.hypot(p.x-q.x,p.y-q.y))),Infinity);
 const artSize=Math.max(32,Math.min(w>=850?72:w>=600?64:51,Number.isFinite(minDistance)?minDistance-5:52,h/2));
 return {width:w,height:h,portrait,points:Object.fromEntries(points.map(p=>[p.id,p])),artSize,hitSize:44,minDistance};
}
export function nearestNode(layout,x,y){let chosen=null,best=Infinity;for(const p of Object.values(layout?.points??{})){const dx=Math.abs(p.x-x),dy=Math.abs(p.y-y),d=dx*dx+dy*dy;if(dx<=22&&dy<=22&&d<=best){chosen=p.id;best=d;}}return chosen;}
const hash=s=>{let h=2166136261;for(const c of String(s))h=Math.imul(h^c.charCodeAt(0),16777619);return h>>>0;};
// Deterministic gentle quadratic arc. The same physical edge is identical
// in either direction, and never changes travel ticks or connectivity.
const controlCache=new WeakMap();
export function edgeControl(layout,edge){
 const a=layout.points[edge.from],b=layout.points[edge.to];if(!a||!b)return null;
 let memo=controlCache.get(layout);if(!memo)controlCache.set(layout,memo=new Map());if(memo.has(edge.id))return memo.get(edge.id);
 const dx=b.x-a.x,dy=b.y-a.y,d=Math.max(1,Math.hypot(dx,dy)),sign=hash(edge.id)%2?1:-1,bend=Math.min(21,d*.12)*sign,mx=(a.x+b.x)/2,my=(a.y+b.y)/2,ux=dx/d,uy=dy/d,nx=-uy,ny=ux;
 const others=Object.values(layout.points).filter(p=>p.id!==edge.from&&p.id!==edge.to);const ideal=Math.min(24,layout.artSize*.47+3);
 function clearance(c){let best=Infinity;for(let i=1;i<48;i++){const t=i/48,u=1-t,x=u*u*a.x+2*u*t*c.x+t*t*b.x,y=u*u*a.y+2*u*t*c.y+t*t*b.y;if(x<6||x>layout.width-6||y<6||y>layout.height-6)return -1;for(const n of others){const ds=(n.x-x)**2+(n.y-y)**2;if(ds<best)best=ds;}}return Math.sqrt(best);}
 const preferred={x:mx+nx*bend,y:my+ny*bend};let best=preferred,cl=clearance(preferred),score=cl>=ideal?1000:cl;if(cl<ideal){for(const shift of [0,-.19,.19,-.32,.32])for(const v of [0,sign*12,-sign*12,sign*25,-sign*25,sign*40,-sign*40,sign*58,-sign*58,sign*82,-sign*82,sign*110,-sign*110]){const c={x:mx+nx*v+ux*shift*d,y:my+ny*v+uy*shift*d},gap=clearance(c),cost=Math.abs(v-bend)*.035+Math.abs(shift)*4,sc=gap>=ideal?1000-cost:gap-cost*.10;if(sc>score){best=c;cl=gap;score=sc;}}}
 memo.set(edge.id,best);return best;
}
export function curvePoint(a,c,b,t){const u=1-t;return {x:u*u*a.x+2*u*t*c.x+t*t*b.x,y:u*u*a.y+2*u*t*c.y+t*t*b.y,rotation:Math.atan2(2*u*(c.y-a.y)+2*t*(b.y-c.y),2*u*(c.x-a.x)+2*t*(b.x-c.x))};}
export function packetSprites(view,layout,renderTick,cap=600){
 const packets=view.packets.filter(p=>p.count>0&&layout.points[p.source]&&layout.points[p.target]);if(!packets.length)return [];
 const budget=Math.max(0,cap|0),sum=packets.reduce((n,p)=>n+p.count,0);if(!budget)return [];
 const edgeMap=new Map(view.edges.map(e=>[e.id,e]));const selected=packets.slice(0,budget);
 let remaining=budget;const rows=[];
 for(let i=0;i<selected.length;i++){
  const p=selected[i],edge=edgeMap.get(p.edgeId),a=layout.points[p.source],b=layout.points[p.target];
  const control= edge?edgeControl(layout,edge):{x:(a.x+b.x)/2,y:(a.y+b.y)/2},travel=Math.max(1,p.arrivalTick-p.departTick),progress=clamp((renderTick-p.departTick)/travel,0,.999);
  // Cosmetic density only; exact combat remains in the packet/count model.
  const amount=Math.min(p.count,Math.max(1,Math.min(remaining-(selected.length-i-1),Math.round(p.count*budget/Math.max(1,sum)))));remaining-=amount;
  const lane=9; // opposite directions retain opposite sides even at max width.
  const along=Math.min(.12,layout.artSize/Math.max(50,Math.hypot(b.x-a.x,b.y-a.y))*.3),width=Math.min(6,2+Math.sqrt(p.count)*.35);
  for(let k=0;k<amount;k++){
   const h=hash(p.id+'-'+k),phase=amount===1?0:((h&255)/255-.5),f=clamp(progress+phase*along,0,.999),s=curvePoint(a,control,b,f),spread=((h>>>8&255)/255-.5)*width*2+Math.sin(progress*Math.PI*4+(h>>>16&255)/23)*1.7;
   const nx=-Math.sin(s.rotation),ny=Math.cos(s.rotation),gate=Math.sin(Math.PI*Math.min(.999,Math.max(0,f)))**.45;
   rows.push({packetId:p.id,owner:p.owner,x:s.x+nx*(lane+spread)*gate,y:s.y+ny*(lane+spread)*gate,rotation:s.rotation,progress:f,scale:amount>40?.68:1,edgeId:edge?.id??p.edgeId});
  }
 }
 return rows;
}
export function actualTransitions(before,after){
 if(!before||before.mapId!==after.mapId||after.tick<before.tick)return [];
 const prev=new Map(before.nodes.map(n=>[n.id,n])),active=new Set(after.packets.map(p=>p.id)),events=[];
 const arrivals=new Map();for(const p of before.packets)if(!active.has(p.id)&&p.arrivalTick<=after.tick)arrivals.set(p.target,p.owner);
 for(const [id,owner] of arrivals)events.push({kind:'arrival',id,owner,tick:after.tick});
 for(const n of after.nodes){const old=prev.get(n.id);if(!old)continue;
  if(old.owner!==n.owner)events.push({kind:'capture',id:n.id,owner:n.owner,tick:after.tick});
  if(old.owner===n.owner&&n.owner!=null){if(old.supply==='connected'&&(n.supply==='grace'||n.supply==='isolated'))events.push({kind:'cut',id:n.id,owner:n.owner,tick:after.tick});if(old.supply!=='connected'&&n.supply==='connected')events.push({kind:'reconnect',id:n.id,owner:n.owner,tick:after.tick});}
 }return events;
}
