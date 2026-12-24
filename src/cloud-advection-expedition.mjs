import {materialMaskFor,materialMaskKey,materialAlphaFor} from './cloud-material-mask.mjs';
// Actual underlying original artwork advection. No gameplay state or geometry is modified.
export const CLOUD_WARP_FRAGMENT=`
#pragma phaserTemplate(shaderName)
#pragma phaserTemplate(extensions)
#pragma phaserTemplate(features)
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
#pragma phaserTemplate(fragmentDefine)
uniform sampler2D uCloud;
uniform float uTime;
 uniform float uMaterialSafe;
 uniform float uShade;
 uniform float uArchiveMask;
 uniform float uCrownMask;
 uniform sampler2D uHardMask;
 uniform float uHardMaskActive;
varying vec2 outTexCoord;
#pragma phaserTemplate(outVariables)
#pragma phaserTemplate(fragmentHeader)
void main(){
 vec2 uv=outTexCoord;
 vec4 fixedArt=texture2D(uCloud,uv);
 vec2 p=uv-vec2(.5);
 float periphery=smoothstep(.20,.43,max(abs(p.x),abs(p.y)));
 float margin=smoothstep(.018,.105,min(min(uv.x,1.-uv.x),min(uv.y,1.-uv.y)));
 float t=uTime;
 // Continuous changing curl field: neighboring cloud pixels travel at different velocities.
 vec2 flow=vec2(.040*sin(uv.y*9.2+t*9.)+.023*sin(uv.y*15.1+uv.x*4.0-t*7.),
                 .052*cos(uv.x*8.1-t*8.)+.025*sin(uv.y*11.3+uv.x*5.7+t*5.));
 float inner=max(abs(p.x),abs(p.y));
 float safeBand=smoothstep(.025,.14,inner)*(1.-smoothstep(.27,.43,inner));
 float architectureSafe=smoothstep(.28,.40,uv.y)*(1.-smoothstep(.60,.72,uv.y));
 float crownSafe=(1.-smoothstep(.23,.34,length(p*vec2(1.08,1.))))*(1.-smoothstep(.10,.20,max(0.,p.x+p.y*.9)));
 float motionRegion=mix(periphery*margin,safeBand*mix(1.,architectureSafe,uArchiveMask)*mix(1.,crownSafe,uCrownMask*(1.-uHardMaskActive)),uMaterialSafe);
 vec2 coord=clamp(uv+flow*motionRegion*mix(1.,.78,uMaterialSafe),vec2(.002),vec2(.998));
 vec4 advected=texture2D(uCloud,coord);
 // Preserve the original thin warm cartographic filigree, brighter pinpoint stars, near-border detail,
 // and all center artwork, while the diffuse nebula itself changes shape and location.
 float gold=smoothstep(.012,.072,fixedArt.r-fixedArt.b)*smoothstep(.08,.30,max(fixedArt.r,max(fixedArt.g,fixedArt.b)));
 float star=smoothstep(.45,.74,dot(fixedArt.rgb,vec3(.2126,.7152,.0722)));
 float live=motionRegion*(1.-mix(max(gold,star),star,uMaterialSafe));
 float hardA=texture2D(uHardMask,uv).r; float hardB=texture2D(uHardMask,coord).r;
 live*=1.-uHardMaskActive*max(hardA,hardB);
 vec4 fragColor=mix(fixedArt,advected,live*.97);fragColor.rgb*=1.-uShade;
 #pragma phaserTemplate(fragmentProcess)
 gl_FragColor=fragColor;
}`;
export function createCloudShader(scene){const shader=scene.add.shader({name:'SiderveilOriginalCloudFlow',fragmentSource:CLOUD_WARP_FRAGMENT,initialUniforms:{uCloud:0,uTime:0,uMaterialSafe:0,uShade:0,uArchiveMask:0,uCrownMask:0,uHardMask:1,uHardMaskActive:0}},0,0,128,128,['landscape','landscape']);shader.setDepth(.01);return shader;}
export function updateCloudShader(scene,key,w,h,bg,scale,now,disabled,materialSafe=false,shade=0,theme=0){const s=scene.cloudWarp;if(!s)return false;s.setVisible(!disabled);scene.back.setVisible(!!disabled);if(scene.cloudShade!==shade){const c=Math.round(255*(1-shade));scene.back.setTint(c*65793);scene.cloudShade=shade;}if(disabled)return true;const change=scene.cloudWarpKey!==key||scene.cloudWarpW!==w||scene.cloudWarpH!==h;if(change){const authored=materialMaskFor(key),maskKey=authored?key+"-hard-mask":key;if(authored&&!scene.textures.exists(maskKey))scene.textures.addCanvas(maskKey,authored);s.setTextures([key,maskKey]);s.setUniform("uHardMaskActive",authored?1:0);s.setTextureCoordinatesFromFrame(scene.textures.get(key).get());s.setPosition(w/2,h/2).setSize(bg.width*scale,bg.height*scale).setOrigin(.5,.5);scene.cloudWarpKey=key;scene.cloudWarpW=w;scene.cloudWarpH=h;}s.setUniform('uMaterialSafe',materialSafe?1:0);s.setUniform('uShade',shade);s.setUniform('uArchiveMask',materialSafe&&theme===3?1:0);s.setUniform('uCrownMask',materialSafe&&theme===4?1:0);s.setUniform('uTime',(now/10000)%(Math.PI*2));return true;}
export function createCanvasCloudFlow(){let layers=null,cw=0,ch=0,last=-Infinity,lastBg=null,lastMaterial=false,lastArchive=false,lastCrown=false,lastAuthored=false;function setup(w,h,materialSafe,archiveMask,crownMask,authored){const scale=Math.min(1,720/Math.max(w,h));const newW=Math.max(1,Math.round(w*scale)),newH=Math.max(1,Math.round(h*scale));if(layers&&cw===newW&&ch===newH&&lastMaterial===materialSafe&&lastArchive===archiveMask&&lastCrown===crownMask&&lastAuthored===authored)return;cw=newW;ch=newH;lastMaterial=materialSafe;lastArchive=archiveMask;lastCrown=crownMask;lastAuthored=authored;last=-Infinity;layers=[0,1].map(i=>{const c=document.createElement('canvas');c.width=cw;c.height=ch;const m=document.createElement('canvas');m.width=cw;m.height=ch;const q=m.getContext('2d');const x=crownMask?(i===0?cw*.40:cw*.60):materialSafe?(i===0?cw*.30:cw*.70):(i===0?cw*.15:cw*.85),y=i===0?ch*.42:ch*.58;const rx=cw*(authored?.25:crownMask?.15:materialSafe?.19:.22),ry=ch*(authored?.40:crownMask?.23:archiveMask?.22:materialSafe?.34:.47);q.save();q.translate(x,y);q.scale(rx,ry);const g=q.createRadialGradient(0,0,0,0,0,1);g.addColorStop(0,'rgba(0,0,0,.9)');g.addColorStop(.43,'rgba(0,0,0,.74)');g.addColorStop(.75,'rgba(0,0,0,.32)');g.addColorStop(1,'rgba(0,0,0,0)');q.fillStyle=g;q.fillRect(-1,-1,2,2);q.restore();return {c,m};});}
 return {paint(q,bg,w,h,now,disabled,materialSafe=false,archiveMask=false,crownMask=false){if(disabled){last=-Infinity;return;}const hard=materialAlphaFor(materialMaskKey(bg)),authored=!!hard;setup(w,h,materialSafe,archiveMask,crownMask,authored);if(now-last>=41||bg!==lastBg){last=now;lastBg=bg;const t=now/1000,scale=Math.max(cw/bg.width,ch/bg.height)*(authored?1.10:materialSafe?1.06:1.16);for(let i=0;i<2;i++){const {c,m}=layers[i],p=c.getContext('2d');p.globalCompositeOperation='source-over';p.clearRect(0,0,cw,ch);const dx=cw*(authored?.050:materialSafe?.035:.050)*Math.sin(t*.66+i*2.1),dy=ch*(authored?.075:materialSafe?.060:.085)*Math.sin(t*.64+i*2.4);p.drawImage(bg,(cw-bg.width*scale)/2+dx,(ch-bg.height*scale)/2+dy,bg.width*scale,bg.height*scale);p.globalCompositeOperation='destination-in';p.drawImage(m,0,0);if(hard){p.globalCompositeOperation='destination-out';p.drawImage(hard,(cw-bg.width*scale)/2+dx,(ch-bg.height*scale)/2+dy,bg.width*scale,bg.height*scale);const baseScale=Math.max(cw/bg.width,ch/bg.height);p.drawImage(hard,(cw-bg.width*baseScale)/2,(ch-bg.height*baseScale)/2,bg.width*baseScale,bg.height*baseScale);}p.globalCompositeOperation='source-over';}}
 for(const {c} of layers)q.drawImage(c,0,0,w,h);}};
}


