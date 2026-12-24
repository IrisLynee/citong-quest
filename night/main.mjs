import {createStory} from './story.mjs';
import {createLedger} from './ledger.mjs';
import * as T from 'three';
import {skies,stones,pier,shadow} from './world.mjs';
import {createTemple,templeSolids} from './temple.mjs';
import {createAtlas} from './atlas.mjs';
import {createTown,homeSolids} from './town.mjs';
import {createLandmarks} from './landmarks.mjs';
import {createHarbor} from './harbor.mjs';
import {makeFighter} from './swordsman.mjs';
import {createQuest,range,bearing,diff,columns,intentions} from './quest.mjs';
import {effects} from './effects.mjs';
import {createAudio} from './audio.mjs';
import {createQuay} from './quay.mjs';
import {street} from './street.mjs';

const {sin,cos,PI,abs,max,min}=Math;
const {clamp,lerp}=T.MathUtils;
const $=s=>document.querySelector(s), canvas=$('#world'),panel=$('#panel'),hud=$('#hud');
const put=(q,v)=>{const e=$(q);if(e.textContent!==v)e.textContent=v};
const clock=t=>Math.floor(t/60)+'分'+String(Math.floor(t%60)).padStart(2,'0')+'秒';

function launch(){
  const renderer=new T.WebGLRenderer({canvas,antialias:true,powerPreference:'high-performance'});
  renderer.outputColorSpace=T.SRGBColorSpace;
  renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.06;
  renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFShadowMap;renderer.shadowMap.autoUpdate=false;
  const scene=new T.Scene(),camera=new T.PerspectiveCamera(54,1,.06,320);
  const quality=renderer.extensions.has('EXT_color_buffer_float');
  let density=1.45;
  function resize(){
    camera.aspect=innerWidth/innerHeight;
    camera.fov=clamp(54/Math.sqrt(min(1,camera.aspect)),54,75);
    camera.updateProjectionMatrix();
    renderer.setPixelRatio(min(devicePixelRatio,density,Math.sqrt(2450000/(innerWidth*innerHeight))));
    renderer.setSize(innerWidth,innerHeight,false);
  }
  resize();window.addEventListener('resize',resize);
  const sky=skies(scene),reflect=stones(scene,renderer),town=createTown(scene);
  const landmarks=createLandmarks(scene),harbor=createHarbor(scene);
  const temple=createTemple(scene);
  const details=street(scene,town.buildings);
  const lights=town.lamps.concat(temple.lamps);
  pier(scene);
  columns.push(...createQuay(scene));
  const hero=makeFighter('hero'),rival=makeFighter('rival'),witness=makeFighter('witness');
  const captain=makeFighter('captain');
  scene.add(hero.root,rival.root,witness.root,captain.root);
  const shades=[hero,rival,witness,captain].map(a=>shadow(scene,a.root));
  const lamps=[0,1,2,3].map(()=>{
    const light=new T.PointLight(0xff852e,3.45,4.4,1.7);scene.add(light);return light;
  });
  // Preserve the figure's rim and silk colour against dark roofs in the rain.
  const edgeLight={value:0};
  hero.root.traverse(child=>{
    if(!child.isMesh)return;
    child.material.onBeforeCompile=shader=>{
      shader.uniforms.nightTrim=edgeLight;
      shader.fragmentShader='uniform float nightTrim;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',`
        float rim=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),2.95);
        outgoingLight+=nightTrim*(diffuseColor.rgb*.29+vec3(.074,.156,.24)*rim);
        #include <opaque_fragment>`);
    };
  });
  const audio=createAudio(),fx=effects(scene,hero,rival);
  let toastLeft=0,drag=null,lastShadow=-1,elapsed=0,canCancel=true,speaker=null,conversationTime=0;
  function toast(text,len=2.38){
    put('#feedback',text);$('#feedback').style.opacity=1;toastLeft=len;
  }
  function dialog(kicker,title,words,resume,action,other,secondary,speaking=true,force=false){
    game.clear();drag=null;canCancel=!game.failed&&!force;hud.hidden=true;
    put('#kicker',kicker);put('#panel h2',title);put('#panel article',words);
    put('#resume',resume);put('#other',other||'');$('#other').hidden=!other;
    panel.classList.toggle('speaking',speaking);
    const person=speaking&&(story.rooms.active?story.rooms.guests:[...Object.values(story.folk),{name:'沉舟客',root:rival.root,actor:rival,p:game.enemy},{name:'船主',root:captain.root,actor:captain,p:game.delivery}]).find(n=>n.name===title);
    speaker=person&&person.p.distanceTo(s.p)<3.1?person:null;
    conversationTime=elapsed;
    panel.showModal();$('#resume').focus({preventScroll:true});
    $('#resume').onclick=()=>{closePanel();action?.()};
    $('#other').onclick=()=>{closePanel();secondary?.()};
  }
  function closePanel(){speaker=null;panel.close();hud.hidden=false;canvas.focus({preventScroll:true})}
  panel.addEventListener('cancel',e=>{e.preventDefault();if(canCancel)closePanel()});
  let ledger,story;
  const game=createQuest(town.buildings,{play:audio.play,toast,dialog,sparks:fx.sparks,nextChapter:()=>story.advance('monk'),stage(i){
    const [chapter,goal,detail,act]=intentions[i];
    put('#chapter',chapter);put('#goal',goal);put('#detail',detail);put('#act span',act);
    $('#feedback').style.opacity=0;toastLeft=0;
  }},[...templeSolids,...homeSolids]);
  const s=game;
  const atlas=createAtlas(scene,s,toast,audio.play);
  const weather={day:0,night:0,rain:0,player:s.p,roof:s.roof,dt:0};
  const skiesList=[['流时',17.55],['斜阳',17.4],['夜雨',21.5],['月夜',23],['晴昼',12],['清晨',6.7]];
  let season=0,hour=17.55;
  function changeSky(data){
    season=skiesList[data?.season]?data.season:0;
    hour=Number.isFinite(data?.hour)?data.hour:17.55;
  }
  function setTime(h,rain=false){hour=h;season=rain?2:0}
  function switchSky(){
    if(story.rooms.active)return;
    if(story.locked){toast('灯影已现，追踪结束后可切换天色');return}
    season=(season+1)%skiesList.length;
    if(season)hour=skiesList[season][1];
    toast(season===0?'天色随时辰流转　·　四分钟一昼夜':'天色　·　'+skiesList[season][0],1.6);
  }
  $('#season').onclick=switchSky;
  function climate(dt){
    if(!season&&ledger?.opened)hour=(hour+dt/10)%24;
    const day=clamp(min((hour-5.8)/2.5,(17.8-hour)/2.9),0,1);
    const night=clamp(max((5.9-hour)/1.9,(hour-18)/1.85),0,1);
    const rain=season===2?1:!season&&hour>20.5&&hour<22.2?.86:0;
    const k=1-Math.exp(-dt*2.35);
    weather.day=lerp(weather.day,day,k);weather.night=lerp(weather.night,night,k);
    weather.rain=lerp(weather.rain,rain,k);weather.dt=dt;
    put('#season span',skiesList[season][0]+' '+String(Math.floor(hour)).padStart(2,'0')+':'+String(Math.floor(hour*60)%60).padStart(2,'0'));
  }
  s.reset();
  story=createStory(scene,s,{play:audio.play,toast,dialog,atlas,setTime,save:()=>ledger?.write()});
  ledger=createLedger(s,story,atlas,{toast,dialog,setTime,changeSky,sky:()=>({season,hour})});
  const rooms=story.rooms;
  const obscured=(x,y,z)=>rooms.active?rooms.blocked(x,y,z):s.map.obscures(x,y,z);
  const move=dt=>rooms.active?rooms.step(dt):s.step(dt);
  $('#exitRoom').onclick=rooms.leave;
  ledger.start();
  function journal(){ledger.show()}
  function sound(){const on=audio.toggle();$('#sound').setAttribute('aria-pressed',String(on));toast(on?'声起':'静音',1)}
  $('#book').onclick=journal;$('#sound').onclick=sound;$('#act').onclick=story.act;
  const keys=s.keys;
  window.addEventListener('keydown',e=>{
    if(e.ctrlKey||e.metaKey||e.altKey)return;
    if(e.repeat)return;
    audio.start();
    if(ledger.key(e)||story.paused)return;
    if(e.code==='Tab'||e.code==='Space')e.preventDefault();
    if(atlas.modal.open){
      if(e.code==='KeyG'||e.code==='Tab')atlas.close();
      return;
    }
    if(panel.open){
      if(e.code==='KeyE')$('#resume').click();
      if(e.code==='Tab'&&canCancel)closePanel();
      return;
    }
    if(rooms.active){
      if(e.code==='KeyG'){rooms.leave();return}
      if(['KeyT','KeyQ','KeyJ','KeyK','KeyR','Space','ShiftLeft','ShiftRight'].includes(e.code)){
        if(e.code.startsWith('Shift'))keys.add(e.code);
        return;
      }
    }
    keys.add(e.code);
    switch(e.code){
      case 'KeyR':s.hook();break;
      case 'KeyT':switchSky();break;
      case 'KeyG':atlas.open();break;
      case 'ShiftLeft':case 'ShiftRight':s.vault(true);break;
      case 'KeyM':sound();break;
      case 'KeyH':hud.hidden=!hud.hidden;break;
      case 'KeyE':story.act();break;
      case 'KeyQ':toastLeft=0;s.vault();break;
      case 'KeyJ':s.slash();break;
      case 'KeyK':s.block();break;
      case 'Space':s.leap();break;
      case 'Escape':case 'Tab':journal();break;
    }
  });
  window.addEventListener('keyup',e=>keys.delete(e.code));
  window.addEventListener('blur',()=>{s.clear();drag=null});
  window.addEventListener('pointerdown',()=>audio.start(),true);
  canvas.oncontextmenu=e=>e.preventDefault();
  canvas.onpointerdown=e=>{
    canvas.setPointerCapture(e.pointerId);
    if(!rooms.active&&e.button===2){keys.add('KeyK');s.block();return}
    if(e.button===0)drag={x:e.clientX,y:e.clientY,moved:0};
  };
  canvas.onpointermove=e=>{
    if(!drag||panel.open)return;
    const x=e.clientX-drag.x,y=e.clientY-drag.y;
    drag.x=e.clientX;drag.y=e.clientY;drag.moved+=abs(x)+abs(y);
    if(!s.duel)s.yaw-=x*.0054;
    s.pitch=clamp(s.pitch+y*.004,-.39,1.24);
  };
  canvas.onpointerup=e=>{
    if(e.button===2)keys.delete('KeyK');
    if(e.button===0&&drag){if(!rooms.active&&drag.moved<6)s.slash();drag=null}
  };
  canvas.onpointercancel=()=>{drag=null;s.clear()};
  canvas.onwheel=e=>{s.zoom=clamp(s.zoom+e.deltaY*.003,2.25,10.8);e.preventDefault()};
  const ticks=Array.from({length:48},(_,i)=>{
    const node=document.createElement('i');$('#bearings').appendChild(node);
    if(i%6===0)node.textContent=['北','东北','东','东南','南','西南','西','西北'][i/6];
    return node;
  });
  const at=new T.Vector3(),offset=new T.Vector3(),sample=new T.Vector3(),mark=new T.Vector3();
  // Freeze the quest clock while the speakers face one another. Try the
  // opposite shoulder in narrow alleys so a shop wall cannot hide the scene.
  function converse(dt){
    if(!speaker)return;
    const other=speaker.root||witness.root;
    if(hero.root.parent!==(rooms.scene||scene))(rooms.scene||scene).add(hero.root);
    const face=bearing(s.p,speaker.p);
    conversationTime+=dt;
    hero.root.visible=true;hero.root.position.copy(s.p);hero.root.rotation.y=face;
    other.rotation.y=face+PI;
    hero.animate(dt,conversationTime,{speed:0});
    if(speaker.pose)speaker.pose(dt,conversationTime,0,!rooms.active&&weather.rain>.34,!rooms.active&&weather.night>.4,true,false);
    else (speaker.actor||witness).animate(dt,conversationTime,{flute:false,talking:true});
    at.copy(s.p).lerp(speaker.p,.56);at.y+=speaker.id==='child'?.94:1.15;
    const distance=clamp(range(s.p,speaker.p)*.62+1.4,2.25,3.45);
    let best=0;
    for(const a of [1.06,-1.06,.62,-.62,1.56,-1.56,0]){
      offset.set(sin(face+a),.14,cos(face+a));
      let d=.2;
      for(;d<distance;d+=.12){
        sample.copy(at).addScaledVector(offset,d);
        if(obscured(sample.x,sample.y,sample.z))break;
        if(rooms.active&&rooms.guests.some(g=>g!==speaker&&range(sample,g.p)<.95))break;
      }
      if(d>best){best=d;camera.position.copy(at).addScaledVector(offset,d-.11)}
      if(best>=distance)break;
    }
    camera.fov=clamp(49/Math.sqrt(min(1,camera.aspect)),48,74);
    camera.updateProjectionMatrix();camera.lookAt(at);
    renderer.render(rooms.scene||scene,camera);
  }
  let reach=s.zoom,shoulder=0,angle=0;
  function view(dt){
    angle=lerp(angle,s.duel?.84:0,1-Math.exp(-dt*6));
    const pitch=s.pitch+(s.duel?.115:0),yaw=s.yaw+angle,zoom=s.zoom+(s.duel?.8:0);
    // Keep a clear sightline to the character near shop walls, pillars and arches.
    shoulder=lerp(shoulder,s.duel?.84:.32,1-Math.exp(-dt*5));
    at.copy(s.p);at.y+=s.duel?1.22:1.34;
    at.x+=cos(yaw)*shoulder;at.z-=sin(yaw)*shoulder;
    offset.set(sin(yaw)*cos(pitch),sin(pitch),cos(yaw)*cos(pitch));
    let end=zoom;
    for(let d=.42;d<=zoom;d+=.13){
      sample.copy(at).addScaledVector(offset,d);
      const {x,y,z}=sample;
      if(obscured(x,y,z)){
        end=max(.58,d-.23);break;
      }
    }
    reach=min(end,lerp(reach,end,1-Math.exp(-dt*9)));
    const fov=clamp((rooms.active?62:54)/Math.sqrt(min(1,camera.aspect)),54,75)+(s.dash>0?8:s.flight||s.glide?5:s.speed>6?2:0);
    camera.fov=lerp(camera.fov,fov,1-Math.exp(-dt*9));camera.updateProjectionMatrix();
    camera.position.copy(at).addScaledVector(offset,reach);
    camera.position.x+=(Math.random()-.5)*s.shake;
    camera.position.y+=(Math.random()-.5)*s.shake;
    camera.lookAt(at);camera.updateMatrixWorld(true);
    hero.root.visible=reach>(rooms.active?1.7:1.03);
  }
  function updateUI(dt){
    if(hud.hidden)return;
    toastLeft-=dt;if(toastLeft<=0||s.actionable())$('#feedback').style.opacity=0;
    $('#flash').style.opacity=s.hit*.82;
    const t=story.getPrompt(),near=!!t.action;
    const guide=t.action&&!t.citizen?null:atlas.active,dest=guide?.arrived?null:guide?.p||t.p;
    put('#chapter',story.title());put('#act span',t.action||'');
    const tag=$('#nameTag');tag.hidden=true;
    if(t.citizen){
      mark.copy(t.citizen.p);mark.y+=2.22;mark.project(camera);
      if(mark.z<1&&abs(mark.x)<.85&&abs(mark.y)<.67){
        tag.hidden=false;tag.style.left=(50+50*mark.x)+'%';tag.style.top=(50-50*mark.y)+'%';
        put('#nameTag',t.citizen.name+'　·　'+t.citizen.activity);
      }
    }
    const hiddenMarker=near&&!t.citizen&&!t.keepGuide;
    $('#act').hidden=!near;$('#target').hidden=!dest||hiddenMarker||!!s.flight;
    const move=s.onWater?'空格　·　踏水':s.flight?.kind==='climb'?'攀檐':s.glide?'乘风':s.p.y>3&&s.p.z>47&&s.map.towers.some(b=>range(b,s.p)<3.6&&s.p.y<b.h-.2)?'按 R 登上下一层':'';
    $('#motion').hidden=!move;put('#motion',move);
    const ropeSpot=$('#hookSpot');
    ropeSpot.hidden=true;
    if(!rooms.active&&!s.duel&&!s.flight&&!near&&(s.pitch<.14||s.p.z>40||s.air||s.p.y>1)){
      const hook=s.findHook();
      if(hook){
        mark.copy(hook.to);mark.y+=.4;mark.project(camera);
        if(mark.z<1&&abs(mark.x)<.85&&abs(mark.y)<.66){
          ropeSpot.hidden=false;ropeSpot.style.left=50*(1+mark.x)+'%';ropeSpot.style.top=50*(1-mark.y)+'%';
        }
      }
    }
    if(dest&&!hiddenMarker&&!s.flight&&!s.duel){
      mark.copy(dest);mark.y+=guide?1.6:t.h;
      mark.project(camera);
      let x=mark.x,y=mark.y;
      const edge=abs(x)>.884||abs(y)>.68||mark.z>1;
      if(edge){
        if(mark.z>1){x=-sin(diff(bearing(s.p,dest)-s.yaw));y=-1}
        const m=max(abs(x)/.88,abs(y)/.66);x/=m;y/=m;
      }
      const target=$('#target');target.classList.toggle('edge',edge);
      target.style.left=50*(1+x)+'%';target.style.top=50*(1-y)+'%';
      $('.diamond').style.transform=edge?'rotate('+(Math.atan2(x,y)-PI/4)+'rad)':'';
      put('#target span',rooms.active?(t.mark||''):Math.ceil(s.p.distanceTo(dest))+' m');
    }
    const region=s.p.z< -19?'刺桐津 · 海舶':s.p.z< -8?'刺桐津 · 码头':s.p.z>43?
      (s.map.towers.find(b=>range(b,s.p)<5)?.name||'开元寺 · 寺院'):s.p.z>34?'开元寺 · 寺前街':
      abs(s.p.x)>15?(s.p.x<0?'南市 · 瓷坊':'南市 · 染坊'):s.p.y>3?'南市 · 飞檐':'泉州 · 南市';
    put('#region',rooms.title||region);
    ticks.forEach((tick,i)=>tick.style.left=(50+diff(i*PI/24+s.yaw)*39)+'%');
    hud.classList.toggle('fighting',s.duel);
    $('#enemy').hidden=!s.duel;
    if(s.duel){
      put('#tell',s.phase==='stun'?'破势　按 J 回击':s.phase==='warn'?(s.enemyAttack>.14?'此刻格挡　K':'蓄势…'):s.phase==='strike'?'出剑':s.phase==='recover'?'收势　按 J 追击':'游步');
      put('#goal','夺回船册');
    }else put('#goal',guide?(guide.arrived?'游历':'前往')+guide.name:t.goal);
    const detail=guide?(guide.arrived?'按 G 选择下一站或回到主线':guide.i>=5?'面向石塔，按 R 逐层登塔':'按 G 展开舆图，切回主线'):t.detail;
    put('#detail',detail+(s.stage>=2&&s.stage<5?'　·　'+clock(Math.ceil(s.remaining)):''));
    for(const [id,n] of [['life',s.hp],['energy',s.stamina],['enemy-hp',s.foe]])$('#'+id).style.transform='scaleX('+n/100+')';
    for(const [id,v] of [['jump',s.air],['cut',s.attack>=0],['parry',s.guard],['vault',s.dash>0],['rope',s.flight?.kind==='rope']])$('#'+id).classList.toggle('held',!!v);
  }
  function paint(dt){
    elapsed+=dt;
    const visibleScene=rooms.scene||scene;
    if(hero.root.parent!==visibleScene){visibleScene.add(hero.root);reach=s.zoom;renderer.shadowMap.needsUpdate=true}
    if(rooms.active){
      edgeLight.value=.18;
      story.update(dt,elapsed,weather,hour);ledger.tick(dt);
      hero.root.position.copy(s.p);hero.root.rotation.y=s.heading;
      hero.animate(dt,elapsed,{speed:s.speed});
      view(dt);updateUI(dt);
      audio.update(dt,24,0,0,false,false,0,false);
      renderer.render(visibleScene,camera);
      return;
    }
    climate(dt);edgeLight.value=weather.night;
    s.tailLocked=story.locked;
    if(ledger.opened)atlas.update(elapsed);
    story.update(dt,elapsed,weather,hour);
    ledger.tick(dt);
    hero.root.position.copy(s.p);hero.root.rotation.y=s.heading;
    rival.root.position.copy(s.enemy);rival.root.rotation.y=s.enemyHeading;
    witness.root.position.copy(s.bard);witness.root.rotation.y=-2.15;
    captain.root.visible=s.stage<5;
    rival.root.visible=s.stage<4;
    captain.root.position.copy(s.delivery);captain.root.rotation.y=range(s.p,s.delivery)<6?bearing(s.delivery,s.p):-2.7;
    captain.animate(dt,elapsed,{});
    hero.animate(dt,elapsed,{speed:s.speed,air:s.air,move:s.flight?.kind,glide:s.glide,dash:s.dash,vertical:s.vertical,guard:s.guard,hit:s.hit,attack:s.attack,combo:s.combo,drawn:s.drawn>s.time});
    rival.animate(dt,elapsed,{speed:s.enemySpeed,hit:s.enemyHit,attack:s.enemyAttack,drawn:s.duel,dead:s.death,guard:s.phase==='approach'&&s.duel});
    witness.animate(dt,elapsed,{flute:true});
    shades[0](s.roof(s.p.x,s.p.z,s.p.y+.1));shades[1](0);shades[2](0);shades[3](0);
    sky(elapsed,weather);town.update(elapsed,weather);temple.update(elapsed,weather);landmarks(elapsed);harbor(elapsed,s.sailing,weather);details(elapsed,weather);
    lights.sort((a,b)=>range(a,s.p)-range(b,s.p));
    lamps.forEach((light,i)=>{light.position.copy(lights[i]);light.intensity=(5.4+sin(elapsed*4+i)*.4)*(1+weather.night*.4-weather.day*.58)});
    fx.update(s,elapsed,dt);view(dt);updateUI(dt);
    audio.update(dt,range(s.p,s.bard),sin(s.yaw-bearing(s.p,s.bard)),clamp((5-s.p.z)/32,0,1),s.duel,s.stage<2||s.stage===5,weather.rain,s.p.z>43);
    reflect(camera,elapsed,quality,weather);
    if(elapsed-lastShadow>.133||s.p.distanceToSquared(lastOrigin)>64){
      renderer.shadowMap.needsUpdate=true;lastShadow=elapsed;lastOrigin.copy(s.p);
    }
    renderer.render(scene,camera);
  }
  const lastOrigin=new T.Vector3();
  let last=0,frames=0,slow=0;
  function frame(now){
    const gap=last?(now-last)/1000:.016;last=now;
    let dt=min(.099,gap);
    if(!document.hidden){
      if(panel.open&&speaker)converse(dt);
      else if(!panel.open&&!atlas.modal.open&&!ledger.modal.open&&!story.paused){
        if(ledger.opened)for(let t=dt;t>.000001&&!panel.open;t-=1/90)move(min(1/90,t));
        if(frames>10&&frames<100&&gap>.037)slow++;
        if(frames===100&&slow>32){density=.84;resize()}
        frames++;
        paint(dt);
        $('#loading').hidden=true;
      }
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}
window.addEventListener('error',e=>{
  if(!$('#loading').hidden)put('#status','载入失败，请检查浏览器的硬件加速。 '+e.message);
});
launch();
