// Home-only decoration: advect the original diffuse cloud pixels while keeping authored
// gold filigree and pinpoint stars stationary. No simulation or input state is modified.
const clamp=(v,lo=0,hi=1)=>Math.max(lo,Math.min(hi,v));
const smooth=(a,b,v)=>{const t=clamp((v-a)/(b-a));return t*t*(3-2*t)};
const lerp=(a,b,t)=>a+(b-a)*t;
const MAX_SIDE=660, INTERVAL=66;
function prepare(img,w,h){
  const c=document.createElement('canvas');c.width=w;c.height=h;
  const q=c.getContext('2d',{willReadFrequently:true}),s=Math.max(w/img.width,h/img.height);
  q.drawImage(img,(w-img.width*s)/2,(h-img.height*s)/2,img.width*s,img.height*s);
  const source=q.getImageData(0,0,w,h),p=source.data,dist=new Uint16Array(w*h),mask=new Float32Array(w*h);
  for(let i=0;i<w*h;i++){const k=i*4,r=p[k],g=p[k+1],b=p[k+2],lum=.2126*r+.7152*g+.0722*b;dist[i]=((r-b>3&&r>46&&g>30)||(lum>145&&Math.max(r,g,b)-Math.min(r,g,b)<45))?0:1000;}
  // Distance-to-hard-material: solid two-pixel guarding with a broad tapered transition.
  // Bright violet clouds are NOT stars; do not freeze broad luminous gas patches.
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=y*w+x;let d=dist[i];if(x)d=Math.min(d,dist[i-1]+1);if(y){d=Math.min(d,dist[i-w]+1);if(x)d=Math.min(d,dist[i-w-1]+1);if(x<w-1)d=Math.min(d,dist[i-w+1]+1);}dist[i]=d;}
  for(let y=h-1;y>=0;y--)for(let x=w-1;x>=0;x--){const i=y*w+x;let d=dist[i];if(x<w-1)d=Math.min(d,dist[i+1]+1);if(y<h-1){d=Math.min(d,dist[i+w]+1);if(x)d=Math.min(d,dist[i+w-1]+1);if(x<w-1)d=Math.min(d,dist[i+w+1]+1);}dist[i]=d;mask[i]=1-smooth(2,14,d);}  const strength=new Float32Array(w*h);
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){const u=x/(w-1||1),v=y/(h-1||1),margin=smooth(.008,.085,Math.min(u,1-u,v,1-v)),edge=smooth(.12,.42,Math.max(Math.abs(u-.5),Math.abs(v-.5)));strength[y*w+x]=margin*(.28+.72*edge);}
  return {source,mask,strength,frame:q.createImageData(w,h),w,h};
}
function warp(data,time){
  const {source,mask,strength,frame,w,h}=data,src=source.data,dst=frame.data,t=time/1000;
  // Two distinct rotating curl fields, not a translation or pan of the scene.
  for(let y=0;y<h;y++){const v=y/(h-1||1),fy=Math.sin(v*9.4+t*.83),gy=Math.sin(v*12.6-t*.61);
    for(let x=0;x<w;x++){const i=y*w+x,k=i*4,z=strength[i];
      if(mask[i]>=.999||z<.01){dst[k]=src[k];dst[k+1]=src[k+1];dst[k+2]=src[k+2];dst[k+3]=255;continue;}
      const u=x/(w-1||1),dx=(.055*fy+.035*Math.sin(v*15.1+u*4.0-t*.69))*w*z,dy=(.061*Math.cos(u*8.1-t*.75)+.034*gy*Math.cos(u*5.7+t*.38))*h*z;
      const xx=clamp(x+dx,0,w-1),yy=clamp(y+dy,0,h-1),x0=Math.floor(xx),y0=Math.floor(yy),x1=Math.min(x0+1,w-1),y1=Math.min(y0+1,h-1),a=y0*w+x0,b=y0*w+x1,c=y1*w+x0,d=y1*w+x1;

      const fx=xx-x0,fy2=yy-y0,mix=.92*z*(1-mask[i])*(1-Math.max(mask[a],mask[b],mask[c],mask[d]));
      for(let ch=0;ch<3;ch++){const moved=lerp(lerp(src[a*4+ch],src[b*4+ch],fx),lerp(src[c*4+ch],src[d*4+ch],fx),fy2);dst[k+ch]=lerp(src[k+ch],moved,mix);}
      dst[k+3]=255;
    }
  }return frame;
}
export function mountHomeCloud(root){
  const canvas=document.createElement('canvas');canvas.className='sv-home-cloud';canvas.setAttribute('aria-hidden','true');root.prepend(canvas);
  const q=canvas.getContext('2d');if(!q)return {update(){},destroy(){canvas.remove();}};
  const media=matchMedia('(prefers-reduced-motion: reduce)');let active=false,reduced=false,contrast=false,id=0,orientation='',img=null,data=null,request=0,last=-Infinity,disposed=false;
  const stop=()=>{if(request)cancelAnimationFrame(request);request=0;};
  const disabled=()=>reduced||contrast||media.matches;
  function render(now){
    request=0;if(disposed||!active||document.hidden)return;
    const rect=canvas.getBoundingClientRect(),orient=rect.height>rect.width?'portrait':'landscape';if(rect.width<1||rect.height<1)return;
    if(orient!==orientation){orientation=orient;const ticket=++id,photo=new Image();img=null;data=null;photo.onload=()=>{if(ticket!==id||disposed)return;img=photo;last=-Infinity;wake();};photo.src=new URL('../assets/void-'+orient+'.webp',import.meta.url).href;return;}
    if(!img)return;
    const scale=Math.min(1,MAX_SIDE/Math.max(rect.width,rect.height)),w=Math.max(1,Math.round(rect.width*scale)),h=Math.max(1,Math.round(rect.height*scale));
    if(!data||data.w!==w||data.h!==h){canvas.width=w;canvas.height=h;data=prepare(img,w,h);last=-Infinity;}
    if(last===-Infinity||(!disabled()&&now-last>=INTERVAL)){q.putImageData(disabled()?data.source:warp(data,now),0,0);last=now;canvas.dataset.ready='true';}
    if(!disabled())request=requestAnimationFrame(render);
  }
  function wake(){stop();if(active&&!disposed&&!document.hidden)request=requestAnimationFrame(render);}
  function reset(){last=-Infinity;wake();}
  const resize=new ResizeObserver(reset);resize.observe(root);
  media.addEventListener('change',reset);document.addEventListener('visibilitychange',reset);
  return {update(enabled,settings={}){const changed=active!==enabled||reduced!==!!settings.reducedMotion||contrast!==!!settings.contrast;active=enabled;reduced=!!settings.reducedMotion;contrast=!!settings.contrast;if(changed)reset();},destroy(){disposed=true;stop();resize.disconnect();media.removeEventListener('change',reset);document.removeEventListener('visibilitychange',reset);canvas.remove();}};
}