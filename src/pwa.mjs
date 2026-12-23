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
