let observed=null, pending=null;
const preparing='Preparing offline play. Keep this tab online.';
const failed='Offline unavailable. Online play still works. Retry offline setup.';
const updateFailed='Offline ready. Update failed. Retry offline setup.';
export function installOffline(onStatus=()=>{}){
 if(!('serviceWorker' in navigator)){onStatus('Offline install unavailable in this browser.');return Promise.resolve(null)}
 if(pending)return pending;
 onStatus(preparing);
 pending=(async()=>{
  try{
   const reg=await navigator.serviceWorker.register('./sw.js',{scope:'./'});
   const stop=observed;stop?.();
   const listeners=new Map();
   const active=()=>reg.active?.state==='activated';
   const status=()=>{
    if(reg.waiting?.state==='installed'){onStatus('Update ready. Close and reopen Siderveil to apply.');return}
    if(reg.installing){onStatus(active()?'Offline ready. Preparing update.':preparing);return}
    if(active()){onStatus('Offline ready');return}
    // A worker may reach activated between registration state notifications.
    onStatus(failed);
   };
   const watch=worker=>{
    if(!worker||listeners.has(worker))return;
    const change=()=>{
     if(worker.state==='redundant'){
        if(reg.waiting||reg.installing&&reg.installing!==worker){status();return}
      onStatus(active()?updateFailed:failed);return;
     }
     status();
    };
    listeners.set(worker,change);worker.addEventListener('statechange',change);
   };
   const found=()=>{watch(reg.installing);status()};
   const control=()=>status();
   reg.addEventListener('updatefound',found);
   navigator.serviceWorker.addEventListener('controllerchange',control);
   // Observe immediately, rather than await ready (which never resolves after
   // a first failed installation). Reobservation is safe for explicit retry.
   watch(reg.installing);watch(reg.waiting);watch(reg.active);status();
   observed=()=>{
    reg.removeEventListener('updatefound',found);
    navigator.serviceWorker.removeEventListener('controllerchange',control);
    for(const [worker,change] of listeners)worker.removeEventListener('statechange',change);
   };
   // Explicit retry also requests any available update. A successful active
   // registration remains usable if the network/update fetch fails.
   if(stop){try{await reg.update();status()}catch{onStatus(active()?updateFailed:failed)}}
   return reg;
  }catch{onStatus(failed);return null}
 })().finally(()=>{pending=null});
 return pending;
}

// Browser-consented standalone installation is separate from offline caching.
export function createAppInstaller(win,onChange=()=>{}){
 const display=win.matchMedia('(display-mode: standalone)');
 let prompt=null,installed=display.matches||win.navigator.standalone===true,busy=false,help=false,message='';
 const state=()=>({installed,busy,help,ready:!!prompt,message});
 const notify=()=>onChange(state());
 const available=e=>{e.preventDefault();if(installed)return;prompt=e;if(!help)message='';notify()};
 const complete=()=>{installed=true;prompt=null;busy=false;help=false;message='';notify()};
 const displayChanged=()=>{if(display.matches)complete()};
 win.addEventListener('beforeinstallprompt',available);win.addEventListener('appinstalled',complete);display.addEventListener('change',displayChanged);
 async function request(){
  if(installed||busy)return;
  if(!prompt){help=!help;notify();return;}
  const captured=prompt;prompt=null;busy=true;message='';notify();
  try{await captured.prompt();const choice=await captured.userChoice;if(!installed){message=choice?.outcome==='accepted'?'Installation requested. Follow the browser confirmation.':'Installation canceled. You can try again from Chrome’s menu.';help=choice?.outcome!=='accepted';}}
  catch{if(!installed){message='The browser could not open the installer. Try the instructions below.';help=true;}}
  finally{busy=false;notify();}
 }
 return {state,request,closeHelp(){if(help){help=false;message='';notify();}},destroy(){win.removeEventListener('beforeinstallprompt',available);win.removeEventListener('appinstalled',complete);display.removeEventListener('change',displayChanged)}};
}
