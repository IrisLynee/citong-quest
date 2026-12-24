import * as T from 'three';
import {createRoom} from './rooms.mjs';
import {makeCitizen} from './npc-tailor.mjs';
import {nodes,investigate} from './casebook.mjs';
import {names,cast,points,sequence,pending,records,freightNotes,createFreightPanel} from './freight.mjs';

const {sin,cos,atan2,abs,hypot,PI}=Math,{clamp}=T.MathUtils;
const profiles={
  tang:['许棠',0x246e69,0xb0442b,0xffdc83,.995],
  tea:['叶掌柜',0x386b58,0x334244,0xe2b674,1.006],
  potter:['吴陶',0x99704c,0x44484b,0x93a697,.99],
  scribe:['傅秀才',0x77948b,0x233c44,0xe9c686,1],
  porter:['洪担',0x485f75,0x344259,0xb97d46,1.025]
};
const v=(x,z)=>new T.Vector3(x,0,z);
const doors={tea:v(-3.95,12.3),kiln:v(-20.8,10.9),office:v(4.95,-4.2)};
const outside={tea:[-2.66,12.3,PI/2],kiln:[-20.8,9.6,PI],office:[3.32,-4.2,-PI/2]};
const exit=v(0,4.72);
const gap=(a,b)=>hypot(a.x-b.x,a.z-b.z);
const within=(q,x,z,pad)=>abs(x-q.x)<q.w/2+pad&&abs(z-q.z)<q.d/2+pad;
export function createInteriors(s,{save,dialog,toast,atlas,play},plot,advance){
  const file=createFreightPanel({save,play});
  const actors=new Map(),spots={},shadows=[];
  let room=null,guests=[];
  const shadowGeo=new T.CircleGeometry(.34,24),ink=new T.MeshBasicMaterial({color:0x280f0a,opacity:.26,transparent:true,depthWrite:false});
  for(let i=0;i<3;i++){
    const blob=new T.Mesh(shadowGeo,ink);blob.rotation.x=-PI/2;blob.scale.y=.72;
    shadows.push(blob);
  }
  function character(id){
    if(!actors.has(id)){
      const [name,robe,sash,accent,size]=profiles[id];
      const body=makeCitizen({id,name,robe,sash,accent,size,indoor:true});
      actors.set(id,{...body,id,name,p:body.root.position});
    }
    return actors.get(id);
  }
  function switchTo(id){
    room?.dispose();room=null;guests=[];
    atlas.reset();s.clear();s.attack=-1;s.drawn=0;
    document.querySelector('#hud').classList.toggle('inside',!!id);
    if(!id)return;
    room=createRoom(id);
    for(const [key,pair] of Object.entries(room.spots))spots[key]=v(...pair);
    guests=cast[id].map((key,i)=>{
      const guest=character(key);
      guest.p.copy(spots['npc'+(i+1)]);guest.root.rotation.y=PI;
      room.scene.add(guest.root);return guest;
    });
    room.scene.add(...shadows);
    update(.1,0);
  }
  function arrive(){
    s.relocate(0,2.44,0);s.pitch=.145;s.zoom=3;
  }
  function enter(id){
    const w=plot();w.inside=id;
    switchTo(id);arrive();save();play('foot');
    toast('',0);
  }
  function leave(){
    if(!room)return;
    const w=plot(),id=w.inside;
    w.inside='';switchTo('');
    const [x,z,a]=outside[id];
    s.relocate(x,z,a+PI);save();play('foot');
    toast(w.node===id?'线索已保留，可随时回来':nodes[w.node][2],3);
  }
  function recover(){
    const w=plot();
    if(room&&w.inside===w.node){arrive();return}
    if(room)leave();
    const id=w.node==='settled'?'tea':w.node;
    s.relocate(...outside[id]);atlas.reset();
  }
  function blocked(x,y,z){
    return abs(x)>5.83||abs(z)>4.87||y>4.38||y<.17||
      room.solids.some(q=>q.h+.08>y&&within(q,x,z,.1));
  }
  function walkable(x,z){
    return abs(x)<5.54&&abs(z)<4.57&&!room.solids.some(q=>within(q,x,z,.275))&&
      guests.every(n=>hypot(n.p.x-x,n.p.z-z)>.66);
  }
  function step(dt){
    const p=s.p,k=s.keys;
    s.time+=dt;
    const x=+k.has('KeyD')-k.has('KeyA'),z=+k.has('KeyW')-k.has('KeyS');
    s.speed=0;
    if(!x&&!z)return;
    const dir=s.yaw+atan2(-x,z),speed=k.has('ShiftLeft')||k.has('ShiftRight')?3.9:2.25;
    s.heading+=atan2(sin(dir-s.heading),cos(dir-s.heading))*(1-Math.exp(-16*dt));
    const dx=-sin(dir)*dt*speed,dz=-cos(dir)*dt*speed,bx=p.x,bz=p.z;
    if(walkable(bx+dx,bz))p.x+=dx;
    if(walkable(p.x,bz+dz))p.z+=dz;
    s.speed=hypot(p.x-bx,p.z-bz)/dt;
    if(s.speed>.2&&s.stepTime<s.time){play('foot');s.stepTime=s.time+(speed>3?.29:.4)}
    s.safe.copy(p);
  }
  function update(dt,time){
    if(!room)return;
    room.update(dt,time);
    shadows[0].position.copy(s.p);shadows[0].position.y=.021;
    guests.forEach((g,i)=>{
      const close=gap(s.p,g.p)<3.4;
      const yaw=close?atan2(g.p.x-s.p.x,g.p.z-s.p.z):PI+(i?.35:-.35);
      g.root.rotation.y+=atan2(sin(yaw-g.root.rotation.y),cos(yaw-g.root.rotation.y))*(1-Math.exp(-dt*7));
      g.pose(dt,time+2*i,0,false,false,false,false);
      shadows[i+1].position.copy(g.p);shadows[i+1].position.y=.02;
    });
  }
  function task(){
    const w=plot(),id=w.inside,n=w.node,done=n==='settled';
    const [,goal,detail]=nodes[n];
    if(!room){
      const ready=!s.air&&!s.flight&&!s.duel;
      const dest=ready&&sequence.find((name,i)=>(done||i<=sequence.indexOf(n))&&s.p.distanceTo(doors[name])<2.38);
      return {kind:'door',id:dest,goal,detail,p:doors[n],action:dest?nodes[dest][3]:'',h:2};
    }
    const missed=pending(w,id),review=id==='office'&&!done&&!missed.length;
    const primary=review?'npc1':id===n?missed[0]:'exit';
    const candidates=Object.keys(points[id]).map(k=>({k,d:gap(s.p,spots[k])}))
      .filter(({d,k})=>d<(k.startsWith('npc')?2.06:1.88));
    candidates.sort((a,b)=>a.d-b.d);
    const selected=gap(s.p,exit)<1.32?'exit':
      (candidates.find(o=>o.k===primary)?.k||candidates.find(o=>missed.includes(o.k))?.k||candidates[0]?.k);
    const title=k=>k==='exit'?'回到街上':k==='npc1'&&review?'出示证据':k.startsWith('npc')?'与'+guests[k==='npc1'?0:1].name+'交谈':points[id][k][0];
    const focus=primary==='exit'?exit:spots[primary];
    const mark=primary==='exit'?'出口':primary==='npc1'?guests[0].name:
      ({tea:['碎碗','提货单'],kiln:['竹筐','竹牌'],office:['账册','木箱']})[id][primary==='a'?0:1];
    return {kind:'room',id:selected,mark,goal:review?'跟傅秀才对账':id!==n?goal:goal+'　'+(3-missed.length)+'/3',
      detail:review?'选出两条证据，说明责任在谁':id!==n?done?'工钱已退还，可自由逛街':'出门去'+names[n]:points[id][primary][0],
      action:selected?title(selected):'',p:focus,h:primary.startsWith('npc')?2.13:primary==='exit'?1.6:room.heights[primary]+.28,keepGuide:selected!==primary};
  }
  function record(id,k){
    const w=plot();investigate(w,id+'.'+k);save();
    if(w.node!==id||pending(w,id).length)return;
    if(id==='office'){toast('去找傅秀才，把证据拿给他看。');return}
    const next=id==='tea'?'kiln':'office';advance(next);
    dialog(names[id],id==='tea'?'货是好的，绳子却湿了':'竹筐怎么变成了木箱？',
      id==='tea'?'提货单上写着交货时没有破损。去瓷坊问问吴陶，看他平时用什么捆碗。':'吴陶交出去的是竹筐，碎碗上却有木屑。去顺风船行看看，谁在收货后换过箱子。','直接去下一处',()=>enter(next),'自己出门去找');
  }
  function settle(ruling){
    const w=plot();w.ruling=ruling;advance('settled');play('win');
    dialog(names.office,'洪担',ruling==='pay'?'一文不少。走，我请你和许姑娘吃碗面。她从下船到现在，午饭还没吃呢。':'这回可写清楚了，谁换箱谁当面点数。以后再有碗碎了，照着这张单子就能查。我把它给伙计们也抄一份。','回到南市',leave,'留在账房');
  }
  function act(){
    const t=task();if(!t.action)return;
    if(!room)return enter(t.id);
    s.clear();
    const w=plot(),id=w.inside,k=t.id;
    if(k==='exit')return leave();
    if(k==='npc1'&&id==='office'&&w.node==='office'&&!pending(w,id).length){
      return file.open(w,'review',()=>dialog('顺风船行　·　核账','傅秀才','验收单是我签的，换箱的也是我们的人。这十二只碗该由船行赔，洪担的工钱，我现在就退。','先把工钱还给他',()=>settle('pay'),'再补一条换箱规矩',()=>settle('rule')));
    }
    const tag=id+'.'+k,[title,line,fact]=points[id][k];
    if(w.asked.includes(tag)&&!k.startsWith('npc'))return dialog(names[id],title,fact,'收好');
    if(records[tag]||tag==='kiln.a')return file.open(w,tag,()=>record(id,k));
    const person=k.startsWith('npc')&&guests[k==='npc1'?0:1];
    let text=line;
    if(person&&w.node==='settled'){
      text=({porter:'钱拿回来了，我一会儿给娘买条鱼。',scribe:'那笔扣款我划掉了。这是更正过的账，你要不要再看看？',tea:'许棠饿得不行了，一口气要了两碗面。你也来一碗？',tang:'洪担把面钱先付了，怎么也不让我请。下回你来，我给你煮。',potter:'船行的人来学装筐了。你看，这回连长草都是他们自己带的。'})[person.id];
    }
    const ask={
      tea:['洪担怎么没自己来？','他不识字。方才船行给他一张纸，让他按手印。他看不懂，心里害怕，托我先看看。我一看，是让他认赔的。','我会看仔细'],
      kiln:['长草和短草差在哪儿？','我小徒弟也问过。我让他拿两只碗试，短草刚塞完还挺紧，挑到巷口一颠，就全掉底下了。那两只碗现在还缺着口呢。','我试着装一回'],
      office:['为什么要扣洪担的钱？','下午柜上说，最后一个经手的是洪担。我也信了。可刚才一翻账，午时竟然还有人动过这批货。你帮我核一核。','我去看搬货账']
    };
    const extra=k==='npc1'&&w.node===id?ask[id]:null;
    const ok=()=>record(id,k);
    dialog(names[id],person?person.name:title,text,person?({tang:'我来看看',potter:'我试试',scribe:'我去翻账',tea:'多谢掌柜',porter:'我记住了'})[person.id]:'记下来',ok,
      extra?.[0],()=>dialog(names[id],person.name,extra[1],extra[2],ok));
  }
  return {restore:()=>switchTo(plot().inside),enter,leave,recover,step,task,act,update,blocked,walkable,
    notes:()=>freightNotes(plot()),get paused(){return file.modal.open},get active(){return !!room},
    get scene(){return room?.scene},get title(){return names[plot().inside]},get guests(){return guests}};
}
