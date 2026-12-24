import * as T from 'three';
import {makeFighter} from './swordsman.mjs';

const {PI,atan2,cos,sin,abs,max,min,hypot}=Math;
const {clamp}=T.MathUtils;
const V=T.Vector3;
const gap=(a,b)=>hypot(a.x-b.x,a.z-b.z);
const aim=(a,b)=>atan2(a.x-b.x,a.z-b.z);
const delta=a=>atan2(sin(a),cos(a));
const route=[
  new V(8,0,38),new V(0,0,37.4),new V(-.48,0,24),
  new V(.58,0,13),new V(-1,0,-2.6)
];
// Resume at the previous safe corner, never in the middle of a turn.
const stops=[0,2,3,4];
const spawns=[[15,38,PI/2],[-.32,33.5,0],[.28,22.3,0],[0,4,PI/2]];
export const whispers=[
  ['沉舟客','海生，你送过收条，跟我说句实话。我娘一文钱也没领到，怎么账上写着十三家都领了？'],
  ['海生','我也觉得不对，拆了一封。你瞧，这上头盖的白鹭印，两只爪子都是全的。'],
  ['沉舟客','这印是假的！我哥出海那天，真印摔掉了一趾。许棠查的那本账呢？我翻遍了船册，只找到一张图。'],
  ['海生','还在南市瓷坊。找一只碗口有三道蓝线的碗，掀开底下那块油布，账就在里头。']
];

function makeCourier(){
  const actor=makeFighter('captain');
  const recolour=new T.Color(),ochre=new T.Color(0x9d4f29),blue=new T.Color(0x326a7b);
  actor.root.name='海生 · 夜行';
  actor.root.traverse(node=>{
    if(!node.isMesh)return;
    const c=node.geometry.getAttribute('color');
    if(!c)return;
    for(let i=0;i<c.count;i++){
      recolour.fromBufferAttribute(c,i);
      const f=recolour.r/ochre.r;
      if(abs(recolour.g-ochre.g*f)<.006&&abs(recolour.b-ochre.b*f)<.005&&f>.29){
        c.setXYZ(i,blue.r*f,blue.g*f,blue.b*f);
      }
    }
  });
  actor.root.scale.setScalar(.96);
  const lamp=new T.Group(),body=new T.MeshBasicMaterial({color:0xffcc65,toneMapped:false});
  const amber=new T.MeshBasicMaterial({color:0xffeab4,toneMapped:false});
  const dark=new T.MeshStandardMaterial({color:0x6b2813,roughness:.7});
  const brass=new T.MeshStandardMaterial({color:0xf79748,metalness:.2});
  function piece(shape,mat,y){
    const n=new T.Mesh(shape,mat);
    n.position.y=y;lamp.add(n);return n;
  }
  piece(new T.TorusGeometry(.086,.008,4,18),brass,-.08);
  piece(new T.CylinderGeometry(.135,.135,.313,8),body,-.29);
  piece(new T.CylinderGeometry(.137,.137,.035,8),amber,-.29);
  for(const h of [-.125,-.454])piece(new T.CylinderGeometry(.142,.142,.028,8),dark,h);
  piece(new T.CylinderGeometry(.009,.032,.135,7),dark,-.53);
  const aura=new T.PointLight(0xffa44e,3.4,3.4);
  aura.position.y=-.29;lamp.add(aura);
  actor.hand.add(lamp);
  const arm=actor.hand.parent.parent,elbow=actor.hand.parent;
  const inverse=new T.Quaternion();
  actor.pose=(dt,time,speed,face,talk)=>{
    actor.root.rotation.y=face;
    actor.animate(dt,time,{speed});
    arm.rotation.set(.54+.05*sin(5*time),0,.385);
    elbow.rotation.set(.95+talk*.12*sin(6*time),0,0);
    actor.hand.getWorldQuaternion(inverse);
    lamp.quaternion.copy(inverse.invert());
    lamp.rotateY(face);
    lamp.rotateX(.08*sin(time*4.7)+speed*.061*sin(7*time));
    lamp.rotateZ(.045*sin(time*3.57));
    aura.intensity=3.65+.24*sin(time*7.2);
  };
  return actor;
}

function sceneProps(scene){
  const group=new T.Group(),courier=makeCourier(),buyer=makeFighter('rival');
  buyer.root.position.set(1.14,0,-2.1);
  const shadowGeo=new T.CircleGeometry(.39,18);
  const shadowMat=new T.MeshBasicMaterial({color:0x0a151d,transparent:true,opacity:.47,depthWrite:false});
  for(const actor of [courier,buyer]){
    const shadow=new T.Mesh(shadowGeo,shadowMat);
    shadow.rotation.x=-PI/2;shadow.position.y=.023;shadow.scale.y=.73;
    actor.root.add(shadow);group.add(actor.root);
  }
  const marker=new T.Group();
  const gold=new T.MeshBasicMaterial({color:0xfee48b,transparent:true,opacity:.8,depthWrite:false,side:T.DoubleSide});
  const ring=new T.Mesh(new T.RingGeometry(.72,.753,48),gold);
  ring.rotation.x=-PI/2;marker.add(ring);
  const gem=new T.Mesh(new T.OctahedronGeometry(.128),gold);
  marker.add(gem);group.add(marker);
  // A cone on the street shows the area that will be inspected on a head turn.
  const fan=new T.Mesh(new T.CircleGeometry(7.8,32,PI/2-.76,1.52),
    new T.MeshBasicMaterial({color:0xff9f49,opacity:.12,transparent:true,depthWrite:false,side:T.DoubleSide}));
  fan.rotation.x=-PI/2;group.add(fan);
  scene.add(group);group.visible=false;
  return {courier,buyer,group,fan,marker,gem};
}

function createReadout(){
  if(typeof document==='undefined')return null;
  const hud=document.querySelector('#hud');
  if(!hud)return null;
  const box=document.createElement('aside');
  box.id='tailWatch';box.hidden=true;
  box.innerHTML='<div class="tail-status"><strong></strong><span></span></div><div class="tail-meter"><i></i></div><p></p>';
  hud.appendChild(box);
  const title=box.querySelector('strong'),count=box.querySelector('span'),fill=box.querySelector('i'),hint=box.querySelector('p');
  return {
    hide(){box.hidden=true},
    draw(name,mark,message,progress,tone){
      box.hidden=false;
      if(box.dataset.tone!==tone)box.dataset.tone=tone;
      if(title.textContent!==name)title.textContent=name;
      if(count.textContent!==mark)count.textContent=mark;
      if(hint.textContent!==message)hint.textContent=message;
      fill.style.transform='scaleX('+clamp(progress,0,1)+')';
    }
  };
}

export function createTail(scene,s,{toast,play,onCaught,onChange,onFinish}){
  const {courier,buyer,group,fan,marker,gem}=sceneProps(scene),panel=createReadout();
  const c=courier.root.position,b=buyer.root.position,p=s.p;
  const eaves=new V(-6.5,s.roof(-6.5,4),4);
  marker.position.copy(eaves);marker.position.y+=.108;
  marker.rotation.z=Math.atan2(s.roof(-6.4,4)-s.roof(-6.6,4),.2);
  let mode='off',leg=0,line=0,next=1,face=0,turn=0,alarm=0,lost=0,grace=0;
  const save=()=>onChange({leg,line});
  const high=()=>p.y>=2.9;
  const listening=()=>!s.flight&&!s.air&&gap(p,eaves)<2.26&&abs(p.y-eaves.y)<1.56;
  const canAim=()=>!s.flight&&!s.air&&p.y<1&&p.z>1.22&&p.z<7.95&&p.x<3.86;
  function visible(){
    if(high())return false;
    const n=Math.ceil(gap(c,p)*2.6);
    for(let i=1;i<n;i++){
      const t=i/n;
      if(s.map.obscures(c.x+(p.x-c.x)*t,1.56+(p.y-.35)*t,c.z+(p.z-c.z)*t))return false;
    }
    return true;
  }
  function stop(){
    mode='off';s.listenSpot=null;panel?.hide();group.visible=false;
  }
  function start(state={}){
    const resume=Number.isInteger(state?.leg)&&state.leg>=0&&state.leg<=3;
    leg=resume?state.leg:0;
    line=leg===3?clamp(Math.floor(Number(state.line)||0),0,4):0;
    mode=!resume?'ready':leg===3?'listen':'walk';
    s.listenSpot=mode==='listen'?eaves:null;
    if(resume)s.relocate(...spawns[leg]);
    group.visible=true;buyer.root.visible=marker.visible=mode==='listen';
    fan.visible=false;panel?.hide();
    next=stops[leg]+1;
    c.copy(route[next-1]);
    face=aim(c,route[next]||b);
    alarm=turn=lost=0;grace=3;
    courier.pose(0,0,0,face,0);
    buyer.root.rotation.y=aim(b,c);
  }
  function report(text){
    mode='caught';panel?.hide();fan.visible=false;s.clear();
    play('warn');onCaught(text);
  }
  function watch(dt,time){
    if(mode==='ready')return;
    const d=gap(c,p);
    grace=max(0,grace-dt);
    const inspecting=mode==='turn'&&turn>1.65&&turn<4.32;
    const facing=cos(aim(c,p)-face)>.72;
    const unhidden=visible();
    const close=unhidden&&d<3.5;
    const seen=unhidden&&inspecting&&facing&&d<7.8;
    const noisy=unhidden&&(s.attack>=0||s.dash>0)&&d<8;
    if(!grace&&(close||seen||noisy)){
      alarm=min(1,alarm+dt*(close?.86:noisy?.72:.53));
    }else alarm=max(0,alarm-dt*.32);
    if(alarm>=1){
      report(seen?'灯光扫过你的衣角，海生快步拐进了巷子。下次见他停步，退到八米外，或上屋顶藏身。':'海生听到了脚步声。跟在灯后，留出六到十三米，尽量别在近处拔剑、闪避。');
      return;
    }
    lost=d>18?lost+dt:max(0,lost-2*dt);
    if(lost>5){
      report('跟丢了。下次留意距离，超过十八米时按 Shift 疾行追上。');return;
    }
    const watch=mode==='turn'&&turn<4.32;
    fan.visible=watch;
    if(watch){
      fan.position.copy(c);fan.position.y=.045;
      fan.rotation.z=PI;
      fan.material.color.setHex(inspecting?0xff5938:0xffbc50);
      fan.material.opacity=.13+.037*sin(time*6.5);
    }
    let label='灯下行踪',tip='跟在六至十三米外，灯停人也停',tone='quiet';
    if(d>16){
      label='灯影渐远';tone='warn';tip=d>18?'快追上灯火　·　还剩 '+Math.ceil(5-lost)+' 秒':'按 Shift 疾行，别跟丢了';
    }else if(high()){
      label='屋脊掩护';tip='沿屋脊走，留意下方灯火';
    }else if(watch){
      label=inspecting?'回头查探':'他停步了';tone=seen?'alarm':'warn';
      tip=d<8.1?'按 S 后退到八米外，或上屋顶':'守住距离，等他转身';
    }else if(close||noisy){
      label='惊动海生';tone='alarm';tip='拉开距离，放轻脚步';
    }else if(!unhidden){
      label='藏在暗处';tip='墙柱挡住了他的视线';
    }else if(d<5.7&&grace===0){
      label='脚步太近';tone='warn';tip='停下来，让他先走几步';
    }
    panel?.draw(label,'警觉 '+Math.round(alarm*100)+'%　·　'+d.toFixed(1)+' 米',tip,alarm,tone);
  }
  function update(dt,time){
    if(mode==='off'||mode==='caught')return;
    let speed=0;
    if(mode==='walk'){
      const dest=route[next],r=gap(c,dest);
      face+=delta(aim(c,dest)-face)*min(1,dt*9);
      speed=gap(c,p)>15?1.32:next===1?2.45:2.22;
      c.lerp(dest,min(1,dt*speed/max(.0001,r)));
      if(r<=speed*dt+.0001){
        if(next===1)next++;
        else if(next===4){
          mode='listen';leg=3;line=0;s.listenSpot=eaves;save();panel?.hide();
          buyer.root.visible=marker.visible=true;
          toast('有人接应　·　上听潮阁屋顶偷听');
        }else{mode='turn';turn=0;play('warn')}
      }
    }else if(mode==='turn'){
      turn+=dt;
      const target=turn<1.24?0:turn<4.26?PI+.27*sin((turn-2)*1.8):0;
      face+=delta(target-face)*min(1,dt*6.2);
      if(turn>4.91){
        leg++;save();next++;mode='walk';grace=.65;turn=0;
      }
    }
    if(mode==='listen'){
      face+=delta(aim(c,b)-face)*min(1,dt*5);
      buyer.root.rotation.y=aim(b,c);
      buyer.animate(dt,time,{speed:0,drawn:false});
      gem.position.y=.49+.08*sin(time*3.5);gem.rotation.y=time;
      marker.visible=!listening();
      if(listening()&&line){
        const [speaker,words]=whispers[line-1];
        panel?.draw(speaker,'窃听　'+line+' / '+whispers.length,words,line/whispers.length,'voice');
      }else panel?.hide();
    }else watch(dt,time);
    courier.pose(dt,time,speed,face,mode==='listen'&&line%2===0?1:0);
  }
  function use(){
    if(mode==='ready'&&gap(c,p)<=4.15&&abs(p.y)<1.25&&!s.flight){
      mode='walk';grace=3.7;s.clear();save();
      s.yaw=aim(p,route[1]);s.pitch=.17;
      toast('等他走远几步再跟上');return true;
    }
    if(mode!=='listen')return false;
    if(listening()){
      if(line<whispers.length){
        line++;save();
        const target=line%2===0?c:b;
        s.clear();s.yaw=aim(p,target);s.heading=s.yaw;s.pitch=.52;
        panel?.draw(whispers[line-1][0],'窃听　'+line+' / '+whispers.length,whispers[line-1][1],line/whispers.length,'voice');
      }else{
        stop();onFinish();
      }
      return true;
    }
    if(canAim()){
      s.clear();s.yaw=aim(p,eaves);s.heading=s.yaw;s.pitch=-.13;
      toast('按 R 抛索，落稳再靠近金环');return true;
    }
    return false;
  }
  return {
    start,stop,update,use,
    get target(){return mode==='listen'?eaves:mode==='off'?null:c},
    get action(){
      if(mode==='ready'&&gap(c,p)<=4.15&&abs(p.y)<1.25&&!s.flight)return '暗中跟随';
      if(mode==='listen'){
        if(listening())return !line?'俯身偷听':line<whispers.length?'继续听':'记下线索';
        if(canAim())return '望向听潮阁屋檐';
      }
      return '';
    },
    get goal(){
      if(mode==='ready')return '寻找提灯的海生';
      if(mode==='listen')return '听潮阁上听密语';
      return '尾随海生';
    },
    get detail(){
      if(mode==='ready')return '寺前横街，靠近琥珀色的提灯';
      if(mode==='listen'){
        if(listening())return '留心白鹭印和藏账的地方';
        return high()?'落到听潮阁屋面的金环内':'在阁前按 E 对准屋檐，再按 R 上屋';
      }
      return '跟住灯火　·　已避开回望 '+leg+' / 2';
    }
  };
}
