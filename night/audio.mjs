// A dry close mix for movement, with spatialised bamboo flute over distant
// surf. No external samples or timers. The simulation supplies the listener.
export function createAudio(){
  let ctx,master,bus,seaGain,panNode,noise,rainGain,enabled=true,failed=false;
  let nextBell=0;
  let nextNote=0,nextBeat=0,melody=0,beat=0,playing=false,fighting=false;
  const clamp=(v,lo=0,hi=1)=>Math.min(hi,Math.max(lo,v));
  const vol=(dest,amount)=>{
    const g=ctx.createGain();
    g.gain.value=amount;
    g.connect(dest);
    return g;
  };
  function init(){
    const Audio=window.AudioContext||window.webkitAudioContext;
    ctx=new Audio();
    master=vol(ctx.destination,.0001);
    const sampleCount=Math.floor(ctx.sampleRate*3.6);
    noise=ctx.createBuffer(1,sampleCount,ctx.sampleRate);
    const samples=noise.getChannelData(0);
    for(let i=0;i<sampleCount;i++) samples[i]=Math.random()*2-1;
    panNode=ctx.createStereoPanner?ctx.createStereoPanner():ctx.createGain();
    panNode.connect(master);
    bus=vol(panNode,.0001);
    const echo=ctx.createDelay(.5),returnGain=vol(panNode,.17);
    echo.delayTime.value=.245;
    bus.connect(echo);
    echo.connect(returnGain);
    returnGain.connect(echo);
    seaGain=vol(master,.0001);
    rainGain=vol(master,0);
    const rain=ctx.createBufferSource(),filter=ctx.createBiquadFilter();
    rain.buffer=noise;rain.loop=true;
    filter.type='bandpass';filter.frequency.value=1720;filter.Q.value=.51;
    rain.connect(filter).connect(rainGain);rain.start();
    for (const hz of [305,1260]){
      const surf=ctx.createBufferSource();
      surf.buffer=noise;
      surf.loop=true;
      surf.playbackRate.value=hz===305?.71:1.04;
      const filter=ctx.createBiquadFilter();
      filter.type='lowpass';
      filter.frequency.value=hz;
      filter.Q.value=.1;
      surf.connect(filter).connect(vol(seaGain,hz===305?1:.2));
      surf.start();
    }
  }
  function start(){
    if(failed||!enabled)return;
    try{
      if(!ctx)init();
      if(ctx.state==='suspended'||ctx.state==='interrupted')ctx.resume().catch(()=>{});
      if(master.gain.value<.45)master.gain.setTargetAtTime(.48,ctx.currentTime,.045);
    }catch{failed=true;}
  }
  function toggle(){
    enabled=!enabled;
    if(enabled)start();
    if(master&&!failed){
      master.gain.cancelScheduledValues(ctx.currentTime);
      master.gain.setTargetAtTime(enabled?.48:0,ctx.currentTime,.035);
    }
    return enabled&&!failed;
  }
  function envelope(dest,t,duration,level,rise=.006,hold=.05){
    const node=vol(dest,0), g=node.gain;
    g.setValueAtTime(0,t);
    g.linearRampToValueAtTime(level,t+rise);
    g.linearRampToValueAtTime(level*.82,t+Math.max(rise,duration*hold));
    g.exponentialRampToValueAtTime(.00001,t+duration);
    return node;
  }
  function note(t,hz,seconds,level,end=hz,shape='sine',out=master,wind=false){
    const gain=envelope(out,t,seconds,level,wind?.045:.005,wind?.62:.02);
    const source=ctx.createOscillator();
    source.type=shape;
    source.frequency.setValueAtTime(hz,t);
    source.frequency.exponentialRampToValueAtTime(end,t+(wind?.066:seconds*.77));
    if(wind){
      const vibrato=ctx.createOscillator();
      vibrato.frequency.value=5.4;
      const width=vol(source.detune,0);
      width.gain.setValueAtTime(0,t);
      width.gain.linearRampToValueAtTime(11,t+seconds*.7);
      vibrato.connect(width);
      vibrato.start(t);vibrato.stop(t+seconds);
    }
    source.connect(gain);
    source.start(t);source.stop(t+seconds+.01);
  }
  function air(t,hz,end,seconds,level,rise=.009,out=master,q=.79){
    const gust=ctx.createBufferSource(),filter=ctx.createBiquadFilter();
    gust.buffer=noise;
    filter.type='bandpass';
    filter.frequency.setValueAtTime(hz,t);
    filter.frequency.exponentialRampToValueAtTime(end,t+seconds);
    filter.Q.value=q;
    gust.connect(filter).connect(envelope(out,t,seconds,level,rise,.23));
    gust.start(t,Math.random());
    gust.stop(t+seconds+.01);
  }
  function chime(t,hz,level,ring){
    [1,2.03,2.8,4.05,5.41].forEach((r,i)=>{
      note(t+.001*i,hz*r,ring/(1+i*.34),level/(1+i),hz*r*.999);
    });
  }
  function drum(t,level){
    note(t,122,.38,level,53);
    note(t,195,.32,.35*level,103);
    air(t,460,110,.09,level);
  }
  // Each entry is a pitch offset from D5, then note length and the onset
  // interval, in beats. Rests leave room for the sound of the quay.
  const tune=[[0,1,1.35],[2,.48,.6],[7,1.58,2.12],[9,.44,.53],[7,.46,.53],
    [4,1.85,3.85],[2,.38,.48],[4,.48,.52],[7,.86,1],[12,1.07,1.12],
    [9,.87,1.08],[7,.53,.69],[4,.39,.47],[2,2.14,3.58],[-3,.69,.82],[0,2.45,5.92]];
  function update(dt,distanceToFlute,pan,sea,combat,flute,rain=0,temple=false){
    if(!ctx||failed||!enabled||ctx.state!=='running')return;
    const now=ctx.currentTime;
    rainGain.gain.setTargetAtTime(.082*rain,now,.18);
    if(temple&&now>nextBell){
      chime(now,146.83,.071,5.9);note(now,149,4.2,.034,146);
      nextBell=now+19;
    }
    const proximity=1/(1+Math.max(0,distanceToFlute||0)*.082);
    bus.gain.setTargetAtTime(flute?(.09+.91*proximity)*(combat?.24:1):0,now,.13);
    if(panNode.pan)panNode.pan.setTargetAtTime(clamp(pan||0,-.9,.9),now,.08);
    const wave=.75+.16*Math.sin(now*1.49)+.09*Math.sin(now*2.74+.5);
    seaGain.gain.setTargetAtTime((.012+.176*clamp(sea||0))*wave,now,.24);
    if(flute&&!playing){melody=0;nextNote=now+.02;}
    playing=flute;
    if(flute&&nextNote<now+.11){
      const [step,len,spacing]=tune[melody++%tune.length];
      const t=Math.max(now,nextNote),f=587.33*Math.pow(2,step/12),d=len*.5;
      note(t,f*.975,d,.118,f,'sine',bus,true);
      note(t,f*1.95,d*.9,.018,f*2,'sine',bus,true);
      air(t,f*2.2,f*1.33,d,.048,.038,bus,2);
      nextNote=t+spacing*.5;
    }
    if(combat&&!fighting){beat=0;nextBeat=now;}
    fighting=combat;
    if(combat&&nextBeat<now+.08){
      const t=Math.max(now,nextBeat),index=beat++%8;
      if(index===0||index===4) drum(t,.19);
      else if(index===3||index===6) drum(t,.095);
      if(index%2===0)note(t,index===4?73.42:97.99,.79,.035,73.42,'triangle');
      nextBeat=t+.295;
    }
  }
  function play(name){
    if(!ctx||failed||!enabled)return;
    const t=ctx.currentTime, r=.92+.16*Math.random();
    switch(name){
      case 'rope':air(t,690,4400,.32,.27);chime(t+.12,622,.041,.56);break;
      case 'splash':air(t,4500,720,.32,.36,.019);note(t,340,.12,.063,622);break;
      case 'foot':
        air(t,640*r,190,.135,.194);
        note(t,116*r,.113,.082,55);
        air(t+.036,3800,1390,.08,.045);
        break;
      case 'jump': air(t,325,1700,.36,.144,.035);break;
      case 'vault':
        air(t,370,2300,.52,.064,.092);
        note(t,246,.52,.061,595);
        chime(t+.044,879,.033,.72);break;
      case 'cut':
        air(t,2280*r,277,.29,.43,.067);
        note(t+.012,332*r,.238,.06,98);break;
      case 'hit':
        drum(t,.31);air(t,2900,430,.21,.33);
        chime(t,820*r,.062,.27);break;
      case 'hurt':
        note(t,187,.43,.16,44,'triangle');
        drum(t,.24);air(t,930,86,.35,.37);break;
      case 'parry':
        air(t,4910,1450,.143,.232);
        chime(t,1207,.103,1.22);chime(t+.028,1873,.053,.91);
        drum(t,.12);break;
      case 'warn':
        note(t,315,.37,.111,416,'triangle');
        chime(t,542,.06,.39);break;
      case 'pickup':
        [587.33,880,1174.66].forEach((f,i)=>chime(t+.093*i,f,.052,.96));break;
      case 'win':
        [293.66,440,587.33,659.26,880,1174.66].forEach((f,i)=>{
          chime(t+i*.19,f,.066,2.16);
          note(t+i*.19,f*.49,1.3,.054,f*.5,'sine',master,true);
        });break;
    }
  }
  return {start,toggle,update,play};
}
