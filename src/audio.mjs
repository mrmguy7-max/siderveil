const IDS=['music-veil','music-crossing','select','dispatch','arrival','capture','lost','supply-cut','supply-restore'];
export function makeAudio({base='./assets/audio/'}={}){
 let context,loading,buffers={},musicGain,sfxGain,musicSource,musicId,preferences={sound:true,music:true},desiredTrack='music-veil';
 function apply(){if(!context)return;musicGain.gain.setTargetAtTime(preferences.music ? .45 : 0,context.currentTime,.12);sfxGain.gain.setTargetAtTime(preferences.sound ? .55 : 0,context.currentTime,.05);}
 async function unlock(){try{
  context ||= new (window.AudioContext||window.webkitAudioContext)();if(!musicGain){musicGain=context.createGain();sfxGain=context.createGain();musicGain.connect(context.destination);sfxGain.connect(context.destination);apply();}
  if(context.state==='suspended')await context.resume();if(!loading)loading=Promise.all(IDS.map(async id=>{const r=await fetch(base+id+'.mp3');if(!r.ok)throw Error(id);buffers[id]=await context.decodeAudioData(await r.arrayBuffer());})).then(()=>{startMusic(desiredTrack);return IDS.length;}).catch(()=>{loading=null;return 0;});
  return loading;
 }catch{return 0;}}
 function startMusic(id){desiredTrack=id;if(!context||!buffers[id]||musicId===id)return;
  const source=context.createBufferSource(),gain=context.createGain();source.buffer=buffers[id];source.loop=true;source.loopStart=.5;source.loopEnd=id==='music-veil'?64.5:48.5;gain.gain.setValueAtTime(0,context.currentTime);gain.gain.linearRampToValueAtTime(1,context.currentTime+.8);source.connect(gain).connect(musicGain);source.start(0,.5);
  if(musicSource){const old=musicSource;old.gain.gain.cancelScheduledValues(context.currentTime);old.gain.gain.setValueAtTime(old.gain.gain.value,context.currentTime);old.gain.gain.linearRampToValueAtTime(0,context.currentTime+.8);old.source.stop(context.currentTime+.82);}
  musicSource={source,gain};musicId=id;
 }
 function cue(id){if(!preferences.sound||!context||context.state!=='running'||!buffers[id])return;const s=context.createBufferSource();s.buffer=buffers[id];s.connect(sfxGain);s.start();}
 function set(p){preferences=p;apply();}
 return {unlock,set,cue,track:startMusic,destroy(){musicSource?.source.stop();context?.close().catch(()=>{});}};
}