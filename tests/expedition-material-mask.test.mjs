import test from 'node:test';
import assert from 'node:assert/strict';
import {materialMaskFor,materialMaskKey,materialAlphaFor} from '../src/cloud-material-mask.mjs';
import {CLOUD_WARP_FRAGMENT} from '../src/cloud-advection-expedition.mjs';

test('hard material masks are orientation-specific, cached, feathered and only apply to authored sectors',()=>{
 const previous=globalThis.document;
 const canvases=[];
 globalThis.document={createElement(tag){assert.equal(tag,'canvas');const polygons=[],strokes=[],ctx={
   globalAlpha:1,fillStyle:'',strokeStyle:'',lineWidth:0,
   fillRect(){},beginPath(){},moveTo(x,y){polygons.push([[x,y]]);},
   lineTo(x,y){polygons.at(-1).push([x,y]);},closePath(){},
   stroke(){strokes.push([this.lineWidth,this.globalAlpha]);},fill(){},
   drawImage(){},getImageData(){return {data:Uint8ClampedArray.from([0,0,0,255,128,128,128,255,255,255,255,255])};},
   putImageData(id){this.alpha=id.data;}
 };const canvas={width:0,height:0,ctx,polygons,strokes,getContext(){return ctx;}};canvases.push(canvas);return canvas;}};
 try{
   const keys=['expedition-foundry-portrait','expedition-foundry-landscape','expedition-convergence-portrait','expedition-convergence-landscape'];
   const masks=keys.map(key=>materialMaskFor(key)); assert.equal(new Set(masks).size,4);
   for(let i=0;i<keys.length;i++){const k=keys[i],m=masks[i];assert.equal(materialMaskFor(k),m);
     assert.equal(m.width,512);assert.equal(m.height,512);assert.ok(m.polygons.every(p=>p.length>=3&&p.every(([x,y])=>x>=0&&x<=512&&y>=0&&y<=512)));
     assert.deepEqual(m.strokes,[[64,.12],[48,.20],[34,.30],[22,.50],[12,1]]);
     assert.equal(materialMaskKey({src:'https://example.invalid/assets/'+k+'.webp?revision=1'}),k);
     const a=materialAlphaFor(k);assert.equal(materialAlphaFor(k),a);assert.deepEqual([...a.ctx.alpha],[255,255,255,0,255,255,255,128,255,255,255,255]);
   }
   for(const k of ['expedition-null-portrait','expedition-archive-landscape','landscape','sector-2-portrait']){assert.equal(materialMaskFor(k),null);assert.equal(materialAlphaFor(k),null);assert.equal(materialMaskKey({src:'https://example.invalid/assets/'+k+'.webp'}),'');}
 }finally{globalThis.document=previous;}
 assert.match(CLOUD_WARP_FRAGMENT,/hardA=texture2D\(uHardMask,uv\)/);
 assert.match(CLOUD_WARP_FRAGMENT,/hardB=texture2D\(uHardMask,coord\)/);
 assert.match(CLOUD_WARP_FRAGMENT,/live\*=1\.-uHardMaskActive\*max\(hardA,hardB\)/);
});
