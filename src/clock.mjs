// Model ticks are exactly 50 ms, independent from render frequency.
// Hidden/background elapsed time is not simulated; resume starts on a clean accumulator.
export const TICK_MS=50;
export function fixedClock({tick,render=()=>{},canRun=()=>true,speed=()=>1}){
  let last=null,acc=0;
  function frame(now){
    if(last===null){last=now;render(0);return 0;}
    const elapsed=Math.max(0,Math.min(250,now-last));last=now;
    if(!canRun()){acc=0;render(0);return 0;}
    acc+=elapsed*(speed()===2?2:1);let count=0;
    while(acc>=TICK_MS&&canRun()){tick();acc-=TICK_MS;count++;}
    render(acc/TICK_MS);return count;
  }
  return {frame,reset(){last=null;acc=0;}};
}