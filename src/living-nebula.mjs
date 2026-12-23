// Cached original procedural atmospheric currents: pure decoration behind tactical graph.
const clamp=(x,lo=0,hi=1)=>Math.max(lo,Math.min(hi,x));const ease=x=>{x=clamp(x);return x*x*(3-2*x)};
function seeded(seed){return()=>((seed=(Math.imul(seed,1664525)+1013904223)|0)>>>0)/4294967296;}
function noiseGrid(size,rng){return Float32Array.from({length:size*size},rng)}
function smoothed(grid,n,x,y){const ix=Math.max(0,Math.min(n-2,Math.floor(x))),iy=Math.max(0,Math.min(n-2,Math.floor(y))),u=ease(x-ix),v=ease(y-iy);return (grid[iy*n+ix]*(1-u)+grid[iy*n+ix+1]*u)*(1-v)+(grid[(iy+1)*n+ix]*(1-u)+grid[(iy+1)*n+ix+1]*u)*v;}
export function nebulaTextures(){
 const c=document.createElement('canvas');c.width=c.height=512;const q=c.getContext('2d'),image=q.createImageData(512,512),p=image.data;const rng=seeded(939013);const grids=[7,14,28,56].map(n=>[n,noiseGrid(n,rng)]);
 for(let iy=0;iy<512;iy++)for(let ix=0;ix<512;ix++){const x=ix/511*2-1,y=iy/511*2-1;let n=0,amp=.52;for(const [size,g]of grids){n+=amp*smoothed(g,size,(x+1)*.5*(size-1),(y+1)*.5*(size-1));amp*=.51;}
  const left=-.80+.14*Math.sin(y*3.5+1)+.045*Math.sin(y*8.2+.6),right=.79+.12*Math.sin(y*3.0-2)+.035*Math.cos(y*7);const warp=(n-.48)*.25;const l=(x-left+warp),r=(x-right+warp);const fade=ease((Math.abs(x)-.43)/.35);const cap=ease((1.06-Math.abs(y))/.28);const base=(Math.exp(-l*l/.027)*(.62+.38*Math.cos(y*2.7-.7))+Math.exp(-r*r/.035)*(.64+.36*Math.sin(y*2.3+1)))*fade*cap;
  const ridge=(Math.exp(-Math.pow((l-.035)/.033,2))*.65+Math.exp(-Math.pow((r+.048)/.042,2))*.58)*fade*cap;const turbulent=ease((n-.21)/.55);const opacity=clamp(base*(.12+.50*turbulent)+ridge*.35*turbulent,0,.56);const k=(iy*512+ix)*4,glow=clamp(.25+n*.8+ridge*.24);p[k]=Math.round(96+68*glow);p[k+1]=Math.round(72+72*glow);p[k+2]=Math.round(158+79*glow);p[k+3]=Math.round(opacity*255);
 }q.putImageData(image,0,0);
 const s=document.createElement('canvas');s.width=s.height=512;const a=s.getContext('2d');const rand=seeded(13903);
 for(let i=0;i<65;i++){const x=rand()*512,y=rand()*512;const peripheral=Math.abs(x-256)>107||Math.abs(y-256)>180;if(!peripheral&&i%7!==0)continue;const r=.4+rand()*.65;a.fillStyle=`rgba(196,212,255,${.17+rand()*.43})`;a.beginPath();a.arc(x,y,r,0,Math.PI*2);a.fill();}
 // A second, differently advected translucent filament cloud and a few soft moving star trails.
 for(const [x,y,rx,ry,angle] of [[46,116,125,19,-.62],[484,382,137,20,-.60],[55,441,94,14,.34],[466,91,83,16,-.3]]){a.save();a.translate(x,y);a.rotate(angle);a.scale(rx,ry);const g=a.createRadialGradient(0,0,0,0,0,1);g.addColorStop(0,'rgba(149,111,235,.30)');g.addColorStop(.38,'rgba(106,132,205,.16)');g.addColorStop(.72,'rgba(96,95,180,.05)');g.addColorStop(1,'rgba(80,80,150,0)');a.fillStyle=g;a.fillRect(-1,-1,2,2);a.restore();}
 for(let i=0;i<11;i++){const x=rand()*512,y=rand()*512;if(Math.abs(x-256)<100&&Math.abs(y-256)<170)continue;a.save();a.translate(x,y);a.rotate(-.5+rand()*.3);const len=1.8+rand()*4.8;const g=a.createLinearGradient(-len,0,len,0);g.addColorStop(0,'rgba(194,209,255,0)');g.addColorStop(.65,'rgba(194,209,255,.16)');g.addColorStop(1,'rgba(194,209,255,.51)');a.fillStyle=g;a.beginPath();a.ellipse(0,0,len,.55+rand()*.35,0,0,Math.PI*2);a.fill();a.restore();}
 return {clouds:c,stars:s};
}
// Continual low-frequency organic drift, smooth reversals, no animation tied to combat.
export function nebulaPose(now,w,h,disabled=false){if(disabled)return null;const t=now/1000;return {cloudX:w*(.5+.069*Math.sin(t*.53)),cloudY:h*(.5+.12*Math.sin(t*.42+.7)),cloudW:w*1.25,cloudH:h*1.30,cloudA:.80+.16*Math.sin(t*.68),starX:w*(.5+.073*Math.sin(t*.34+1)),starY:h*(.5+.085*Math.sin(t*.43+2)),starW:w*1.22,starH:h*1.25,starA:.79+.12*Math.sin(t*.48+.4)};}
export function paintNebula(q,tex,p){if(!p)return;q.globalAlpha=p.cloudA;q.drawImage(tex.clouds,p.cloudX-p.cloudW/2,p.cloudY-p.cloudH/2,p.cloudW,p.cloudH);q.globalAlpha=p.starA;q.drawImage(tex.stars,p.starX-p.starW/2,p.starY-p.starH/2,p.starW,p.starH);q.globalAlpha=1;}
export function updateNebulaSprites(scene,p){scene.nebulaCloud.setVisible(!!p);scene.nebulaStar.setVisible(!!p);if(!p)return;scene.nebulaCloud.setPosition(p.cloudX,p.cloudY).setDisplaySize(p.cloudW,p.cloudH).setAlpha(p.cloudA);scene.nebulaStar.setPosition(p.starX,p.starY).setDisplaySize(p.starW,p.starH).setAlpha(p.starA);}
