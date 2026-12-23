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
 vec2 coord=clamp(uv+flow*periphery*margin,vec2(.002),vec2(.998));
 vec4 advected=texture2D(uCloud,coord);
 // Preserve the original thin warm cartographic filigree, brighter pinpoint stars, near-border detail,
 // and all center artwork, while the diffuse nebula itself changes shape and location.
 float gold=smoothstep(.012,.072,fixedArt.r-fixedArt.b)*smoothstep(.08,.30,max(fixedArt.r,max(fixedArt.g,fixedArt.b)));
 float star=smoothstep(.45,.74,dot(fixedArt.rgb,vec3(.2126,.7152,.0722)));
 float live=periphery*margin*(1.-max(gold,star));
 vec4 fragColor=mix(fixedArt,advected,live*.97);
 #pragma phaserTemplate(fragmentProcess)
 gl_FragColor=fragColor;
}`;
export function createCloudShader(scene){const shader=scene.add.shader({name:'SiderveilOriginalCloudFlow',fragmentSource:CLOUD_WARP_FRAGMENT,initialUniforms:{uCloud:0,uTime:0}},0,0,128,128,['landscape']);shader.setDepth(.01);return shader;}
export function updateCloudShader(scene,key,w,h,bg,scale,now,disabled){const s=scene.cloudWarp;if(!s)return false;s.setVisible(!disabled);scene.back.setVisible(!!disabled);if(disabled)return true;const change=scene.cloudWarpKey!==key||scene.cloudWarpW!==w||scene.cloudWarpH!==h;if(change){s.setTextures([key]);s.setTextureCoordinatesFromFrame(scene.textures.get(key).get());s.setPosition(w/2,h/2).setSize(bg.width*scale,bg.height*scale).setOrigin(.5,.5);scene.cloudWarpKey=key;scene.cloudWarpW=w;scene.cloudWarpH=h;}s.setUniform('uTime',(now/10000)%(Math.PI*2));return true;}
export function createCanvasCloudFlow(){let layers=null,cw=0,ch=0,last=-Infinity,lastBg=null;function setup(w,h){const scale=Math.min(1,720/Math.max(w,h));const newW=Math.max(1,Math.round(w*scale)),newH=Math.max(1,Math.round(h*scale));if(layers&&cw===newW&&ch===newH)return;cw=newW;ch=newH;last=-Infinity;layers=[0,1].map(i=>{const c=document.createElement('canvas');c.width=cw;c.height=ch;const m=document.createElement('canvas');m.width=cw;m.height=ch;const q=m.getContext('2d');const x=i===0?cw*.15:cw*.85,y=i===0?ch*.42:ch*.58;const rx=cw*.22,ry=ch*.47;q.save();q.translate(x,y);q.scale(rx,ry);const g=q.createRadialGradient(0,0,0,0,0,1);g.addColorStop(0,'rgba(0,0,0,.9)');g.addColorStop(.43,'rgba(0,0,0,.74)');g.addColorStop(.75,'rgba(0,0,0,.32)');g.addColorStop(1,'rgba(0,0,0,0)');q.fillStyle=g;q.fillRect(-1,-1,2,2);q.restore();return {c,m};});}
 return {paint(q,bg,w,h,now,disabled){if(disabled){last=-Infinity;return;}setup(w,h);if(now-last>=41||bg!==lastBg){last=now;lastBg=bg;const t=now/1000,scale=Math.max(cw/bg.width,ch/bg.height)*1.16;for(let i=0;i<2;i++){const {c,m}=layers[i],p=c.getContext('2d');p.globalCompositeOperation='source-over';p.clearRect(0,0,cw,ch);const dx=cw*.050*Math.sin(t*.66+i*2.1),dy=ch*.085*Math.sin(t*.64+i*2.4);p.drawImage(bg,(cw-bg.width*scale)/2+dx,(ch-bg.height*scale)/2+dy,bg.width*scale,bg.height*scale);p.globalCompositeOperation='destination-in';p.drawImage(m,0,0);p.globalCompositeOperation='source-over';}}
 for(const {c} of layers)q.drawImage(c,0,0,w,h);}};
}


