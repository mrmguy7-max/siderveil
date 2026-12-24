// Storage access may throw even before getItem in restricted browsing contexts.
// Preserve the real store when available. Fail closed on denial: never substitute
// a memory object that could be mistaken for durable progress.
export function expansionStorage(get=()=>globalThis.localStorage){
 try{const store=get();if(!store||typeof store.getItem!=='function'||typeof store.setItem!=='function')throw Error('Storage unavailable');store.getItem('siderveil.storage-read-check');return store;}
 catch{const fail=()=>{throw Error('Browser storage unavailable. Saved progress cannot be accessed or written.');};return Object.freeze({getItem:fail,setItem:fail,removeItem:fail});}
}

/** Do not expose browser error messages, keys or raw data to players. */
export function expansionStorageFailure(e,{read=false,custom=false}={}){const retained=custom?'Existing custom bytes retained.':'Existing bytes retained.';if(e?.name==='QuotaExceededError')return 'Browser storage is full. Free space without clearing game data, then retry the save.';if(e?.name==='SecurityError'||e?.message?.startsWith('Browser storage unavailable'))return 'Browser storage unavailable. Allow browser storage or open a normal browser window, then try again. '+retained;if(read)return 'Saved progress is unreadable. '+retained+' Do not clear game data if you want to keep your progress.';return e?.name==='SyntaxError'?'Saved progress is unreadable. '+retained:e?.message??'Unable to verify saved progress. Try again.';}
