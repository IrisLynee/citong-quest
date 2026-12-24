import {test} from 'node:test';
import assert from 'node:assert/strict';
import {Scene} from 'three';
import {archive,blank,stamp,investigate,noteList,endings} from './casebook.mjs';
import {createQuest} from './quest.mjs';
import {createTail,whispers} from './tail.mjs';
import {createCrowd} from './crowd.mjs';
import {tryPack,enough,freightNotes,pending,sequence,points} from './freight.mjs';
import {rubbings} from './dial.mjs';
import {templeSolids} from './temple.mjs';
import {homeSolids} from './courtyards.mjs';

function setup(){
  const s=createQuest([-9,9].map(x=>({x,z:4,w:8,d:8.6,top:X=>3.698+2.06*Math.max(0,1-Math.abs(X-x)/4.8)**1.45})),
    {play(){},stage(){},toast(){},sparks(){}},[...templeSolids,...homeSolids]);
  s.reset(5);s.relocate(11.53,38,Math.PI/2);
  const log={caught:[],changes:[],done:0};
  const scene=new Scene();
  const tail=createTail(scene,s,{play(){},toast(){},onChange:v=>log.changes.push(v),onCaught:t=>log.caught.push(t),onFinish:()=>log.done++});
  return {s,tail,log,scene};
}
test('拓片可任意顺序，同一座塔不能代替另一座。支线、问话和后记单独入册',()=>{
  for(const i of [0,1]){
    const w=blank(2);w.node='rub';
    stamp(w,i);stamp(w,i);
    assert.equal(w.node,'rub');assert.equal(w.rubs,1<<i);
    stamp(w,1-i);assert.equal(w.node,'dial');
    investigate(w,'nine');investigate(w,'nine');assert.deepEqual(w.asked,['nine']);
    for(const ending of Object.keys(endings)){
      const notes=noteList({...w,node:'end',side:3,ending},5,rubbings);
      assert.equal(notes.at(-1)[0],endings[ending][0]);
      assert.ok(notes.some(n=>n[0]==='花号册'));
      assert.ok(rubbings.every(r=>notes.some(n=>n[1]===r)));
    }
  }
});
test('存档彼此独立，页面重开保留线索，损坏数据与禁用存储可恢复',()=>{
  const storage={store:new Map(),getItem(k){return this.store.get(k)},setItem(k,v){this.store.set(k,v)}};
  const rec={version:1,plot:blank(3),position:[0,0,4],stage:5,marks:[4],yaw:0,pitch:.216,sailing:105};
  const disk=archive(storage);
  rec.plot.tail={leg:3,line:1};rec.plot.node='follow';rec.plot.ink=0xffffff;
  assert.ok(disk.save('one',rec));
  rec.plot.tail.line=3;disk.save('auto',rec);
  assert.equal(archive(storage).read('one').plot.tail.line,1);
  assert.equal(archive(storage).read('auto').plot.tail.line,3);
  disk.save('two',{...rec,position:[0,null,0]});assert.equal(disk.read('two'),null);
  storage.store.set('citong.night.27.auto','{');assert.equal(archive(storage).read('auto'),null);
  const temp=archive({setItem(){throw Error('blocked')}});
  assert.equal(temp.save('one',rec),false);assert.ok(temp.temporary);
  assert.deepEqual(temp.read('one'),rec);
});
test('海生会认出贴身跟踪，跟丢也要从上一个拐角续走',()=>{
  const {s,tail,log}=setup();
  tail.start();assert.ok(tail.use());
  for(let i=0;i<120;i++){s.p.copy(tail.target);tail.update(.05,i*.05)}
  assert.equal(log.caught.length,1);
  tail.start({leg:1});assert.equal(s.p.z,33.5);s.p.z=48;
  for(let i=0;i<110;i++)tail.update(.05,i*.05);
  assert.equal(log.caught.length,2);assert.match(log.caught[1],/跟丢/);
  tail.start({leg:2});assert.equal(s.p.z,22.3);
  tail.stop();assert.equal(tail.target,null);
});
test('穿过两处回望，以飞索到达屋檐，听到一半存档，继续听完只结算一次',()=>{
  const {s,tail,log}=setup();
  tail.start();assert.ok(tail.use());
  for(let i=0;i<2400&&log.changes.at(-1).leg<3;i++){
    const dt=.025,d=s.p.distanceTo(tail.target);
    if(d>9)s.p.lerp(tail.target,Math.min(4*dt,d-9)/d);
    tail.update(dt,i*dt);
  }
  assert.deepEqual(log.caught,[]);
  assert.deepEqual(log.changes.map(n=>n.leg),[0,1,2,3]);
  const ascend=()=>{
    assert.ok(tail.use());assert.ok(s.hook());
    for(let i=0;i<154;i++)s.step(1/90);
    assert.ok(s.p.distanceTo(tail.target)<1);
  };
  tail.start(log.changes.at(-1));ascend();
  tail.use();tail.use();assert.equal(log.changes.at(-1).line,2);
  tail.stop();tail.start(log.changes.at(-1));ascend();
  for(let i=2;i<whispers.length;i++)tail.use();
  assert.equal(log.done,0);tail.use();tail.use();assert.equal(log.done,1);assert.equal(s.listenSpot,null);
});
test('十四位街坊随时辰换班，雨天撑伞，任务交谈时停步',()=>{
  const {s,scene}=setup();
  const crowd=createCrowd(scene,s),{people}=crowd;
  assert.equal(new Set(people.map(n=>n.id)).size,14);
  const monk=people.find(n=>n.id==='monk'),home=monk.p.clone();
  s.relocate(home.x,home.z-1);
  for(let i=0;i<60;i++)crowd.update(.05,i*.05,{rain:1},22,'monk');
  assert.equal(monk.p.distanceTo(home),0);
  assert.ok(people.some(n=>n.activity.includes('撑伞')));
  s.relocate(0,12);
  for(let i=0;i<100;i++)crowd.update(.05,i*.05,{rain:0},8);
  assert.ok(monk.p.distanceTo(home)>1);
  assert.ok(people.every(n=>n.p.toArray().every(Number.isFinite)&&!n.activity.includes('撑伞')));
});
test('第四章接船与第五章室内调查有独立的入口，三间房可自由选择调查顺序',()=>{
  assert.equal(blank(4).node,'dock');
  const w=blank(5);assert.equal(w.node,'tea');
  for(const id of sequence){
    assert.equal(pending(w,id).length,3);
    for(const k of ['b','npc1','b','a']){
      assert.ok(points[id][k][2]);investigate(w,id+'.'+k);
    }
    assert.deepEqual(pending(w,id),[]);
  }
  assert.equal(freightNotes(w).length,9);
  w.ruling='rule';assert.match(freightNotes(w)[0][1],/重新验货/);
});
test('瓷坊装筐中途保存后可恢复，湿草和错误顺序不能推进',()=>{
  const w=blank(5),a=archive();
  w.node='kiln';w.inside='kiln';
  assert.equal(tryPack(w,1),false);assert.equal(tryPack(w,3),true);
  a.save('one',{version:1,stage:5,plot:w,position:[0,0,2],yaw:0,pitch:.14,sailing:120,marks:[]});
  const data=a.read('one').plot;
  assert.equal(data.inside,'kiln');assert.equal(tryPack(data,2),false);
  assert.equal(tryPack(data,0),true);assert.equal(tryPack(data,1),true);
  assert.equal(tryPack(data,0),false);
  assert.deepEqual(data.packing,[3,0,1]);
});
test('核账要把验收时间和换箱经过对上，先后任选',()=>{
  for(let i=0;i<4;i++)for(let j=0;j<4;j++)assert.equal(enough([i,j]),i===0&&j===2||i===2&&j===0);
  assert.equal(enough([0]),false);
});
