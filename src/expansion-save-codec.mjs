// Lossless, synchronous, bounded local-save codec. No trust is attached to the encoding.
// The decoded payload still goes through the same model replay/custody validation.
const TAG='~sv1:', MAX_DECODED=16*1024*1024, MIN_PACK=262144;
const encoder=new TextEncoder(),decoder=new TextDecoder('utf-8',{fatal:true});
const b64=a=>{let s='';for(let i=0;i<a.length;i+=8192)s+=String.fromCharCode(...a.subarray(i,i+8192));return btoa(s)};
function compress(a){
 const table=new Int32Array(1<<18);table.fill(-1);const out=[];let i=0,begin=0;
 const hash=p=>Math.imul((a[p]|a[p+1]<<8|a[p+2]<<16|a[p+3]<<24),0x9e3779b1)>>>14;
 function literals(end){while(begin<end){const n=Math.min(128,end-begin);out.push(n-1);for(let j=0;j<n;j++)out.push(a[begin++]);}}
 while(i+3<a.length){
  const h=hash(i),prior=table[h];table[h]=i;let n=0,d=i-prior;
  if(prior>=0&&d<=0xffffff&&a[prior]===a[i]&&a[prior+1]===a[i+1]&&a[prior+2]===a[i+2]&&a[prior+3]===a[i+3]){
   n=4;while(n<131&&i+n<a.length&&a[prior+n]===a[i+n])n++;
  }
  if(n<5){i++;continue}
  literals(i);out.push(128+n-4,d&255,d>>>8&255,d>>>16);const end=i+n;
  for(i++;i<end&&i+3<a.length;i++)table[hash(i)]=i;
  i=end;begin=i;
 }literals(a.length);return Uint8Array.from(out);
}
export function packPayload(raw){
 if(typeof raw!=='string'||raw.length<MIN_PACK)return raw;
 const a=encoder.encode(raw);if(a.length>MAX_DECODED)throw Error('Operation replay exceeds decoded storage limit');
 const c=TAG+a.length+':'+b64(compress(a));return c.length<raw.length?c:raw;
}
export function unpackPayload(raw){
 if(typeof raw!=='string'||!raw.startsWith(TAG))return raw;
 const split=raw.indexOf(':',TAG.length),length=Number(raw.slice(TAG.length,split));
 if(!Number.isSafeInteger(length)||length<MIN_PACK||length>MAX_DECODED||String(length)!==raw.slice(TAG.length,split))throw Error('Invalid packed replay size');
 const s=atob(raw.slice(split+1)),out=new Uint8Array(length);let i=0,p=0;
 while(i<s.length){const tag=s.charCodeAt(i++);if(tag<128){const n=tag+1;if(i+n>s.length||p+n>length)throw Error('Invalid packed replay literals');for(let j=0;j<n;j++)out[p++]=s.charCodeAt(i++);}
 else{const n=(tag&127)+4;if(i+3>s.length)throw Error('Invalid packed replay match');const d=s.charCodeAt(i++)|s.charCodeAt(i++)<<8|s.charCodeAt(i++)<<16;if(d===0||d>p||p+n>length)throw Error('Invalid packed replay offset');for(let j=0;j<n;j++){out[p]=out[p-d];p++;}}}
 if(p!==length)throw Error('Incomplete packed replay');return decoder.decode(out);
}
export function encodeEnvelope(value){
 const a=value.active;if(!a)return JSON.stringify(value);const field=typeof a.payload==='string'?'payload':'operation';
 if(typeof a[field]!=='string')return JSON.stringify(value);
 return JSON.stringify({...value,active:{...a,[field]:packPayload(a[field])}});
}
export function decodeEnvelope(raw){
 const v=JSON.parse(raw),a=v?.active;if(a&&typeof a==='object'){for(const field of ['payload','operation'])if(typeof a[field]==='string')a[field]=unpackPayload(a[field]);}return v;
}

