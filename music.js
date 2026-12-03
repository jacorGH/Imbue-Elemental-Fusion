'use strict';
// Original procedural score. No samples, external files or copyrighted melodies.
const score = (()=>{
  const riffs=[ [0,7,10,12,7,3,5,7,0,7,10,14,12,10,7,5], [0,0,7,10,12,7,5,3,0,12,10,7,5,7,10,14], [0,12,7,0,10,12,15,12,0,7,12,10,6,7,10,12] ];
  const bpms=[104,120,144], roots=[50,46,48,45];
  let ctx,bus,step=0,next=0,level=0,session=null,playing=false,volume=.44,tempo=104,voices=new Set();
  function init(a){if(ctx===a&&bus)return;ctx=a;bus=ctx.createGain();bus.gain.value=0;bus.connect(ctx.destination);}
  function note(m,t,d,type,v,end=null){let o=ctx.createOscillator(),g=ctx.createGain();o.type=type;let hz=440*2**((m-69)/12);o.frequency.setValueAtTime(hz,t);if(end!==null)o.frequency.exponentialRampToValueAtTime(end,t+d*.8);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+.009);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(bus);let voice={o,g};voices.add(voice);o.onended=()=>{voices.delete(voice);o.disconnect();g.disconnect()};o.start(t);o.stop(t+d+.015);}
  function beat(t){let i=step%16,bar=Math.floor(step/16),root=roots[bar%4],q=60/tempo/4;
    if(i%2===0||level===2||level===1&&i%4===3)note(root+12+riffs[level][i],t,q*.86,level===2?'square':'triangle',level===2?.033:.06);
    if(i%4===0||level>0&&i%4===2)note(root-12+(i===12?7:0),t,q*2.4,'triangle',.14);
    if(i%4===0||level===2&&i%4===2)note(43,t,.11,'sine',.22,42);
    if(i%8===4)note(63,t,.07,'triangle',.10,115);
    if(i%2===1||level===2)note(93,t,.035,'square',.018,450);
    if(i===0||i===8){for(let n of [0,3,7])note(root+n,t,q*6,'sine',.025)}
    if(level===2&&i%4===1)note(root+24+(i===13?6:0),t,q*.7,'triangle',.022);
    step++;return q;
  }
  function stop(){if(!playing)return;playing=false;let t=ctx.currentTime;bus.gain.cancelScheduledValues(t);bus.gain.setTargetAtTime(0,t,.025);for(let {o} of voices){try{o.stop(t+.08)}catch{}}next=0;}
  function update(a,g,on,desired){if(!a||!g||!on||a.state!=='running'){stop();return}init(a);let t=ctx.currentTime;if(!playing||session!==g){stop();session=g;step=0;level=desired;tempo=bpms[desired];next=t+.045;playing=true;bus.gain.cancelScheduledValues(t);bus.gain.setTargetAtTime(volume,t,.055)}if(next<t-.18)next=t+.025;while(next<t+.10){if(step%16===0)level=desired;tempo+=(bpms[level]-tempo)*.055;next+=beat(next)}}
  function setVolume(v){volume=v;if(playing){bus.gain.cancelScheduledValues(ctx.currentTime);bus.gain.setTargetAtTime(v,ctx.currentTime,.05)}}
  return {update,stop,setVolume,get level(){return level},get playing(){return playing}};
})();
