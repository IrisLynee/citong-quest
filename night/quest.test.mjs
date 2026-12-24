import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createQuest} from './quest.mjs';
import {templeSolids,towers} from './temple.mjs';
import {homeSolids} from './courtyards.mjs';

function fixture(stage=0,extra=[]){
  let confirm=null;
  const game=createQuest([-9,9].map(x=>({x,z:4,w:8,d:8.6,top:X=>3.698+2.06*Math.max(0,1-Math.abs(X-x)/4.8)**1.45})),{
    play(){},stage(){},sparks(){},toast(){},dialog(k,t,b,label,accept){game.clear();confirm=accept}
  },extra);
  game.reset(stage);
  function tick(seconds){
    for(let i=0;i<Math.round(seconds*90);i++)game.step(1/90);
  }
  function hold(key,seconds){
    game.keys.add(key);tick(seconds);game.keys.delete(key);
  }
  function walk(t){hold('KeyW',t);tick(.25)}
  function use(){assert.ok(game.actionable());game.use();if(confirm)accept()}
  function accept(){const cb=confirm;confirm=null;cb()}
  return {g:game,tick,walk,hold,use,accept};
}
test('Full route with one timed parry, collection and ship departure',()=>{
  const {g,tick,walk,use,hold}=fixture();
  walk(2.94);use();assert.equal(g.stage,1);
  g.hook();tick(1.7);assert.ok(g.p.y>4);
  use();tick(1.5);assert.equal(g.stage,2);assert.equal(g.p.y,0);
  walk(3.15);use();tick(1.12);
  assert.equal(g.phase,'warn');
  g.block();tick(.62);
  assert.ok(g.counter>0);assert.equal(g.hp,100);
  hold('KeyJ',4);assert.equal(g.stage,3);
  use();walk(4.25);use();
  assert.equal(g.stage,5);tick(3);assert.ok(g.sailing>2);
  g.reset();assert.equal(g.hp,100);assert.equal(g.sailing,0);assert.equal(g.stage,0);
});
test('Guarded enemy, defeat, checkpoint and tide expiry',()=>{
  const {g,tick,walk,use,accept,hold}=fixture(2);
  walk(.94);use();hold('KeyJ',2.7);
  assert.equal(g.foe,100);assert.ok(g.hp<100);
  tick(14);assert.ok(g.failed);accept();assert.ok(!g.duel&&!g.failed&&g.hp===100);
  tick(181);assert.ok(g.failed);accept();assert.equal(g.stage,2);assert.equal(g.remaining,180);
});
test('Double jump cap, directed grapple, roof return, water recovery',()=>{
  const {g,tick,walk,hold}=fixture();
  g.leap();tick(.31);g.leap();g.leap();assert.equal(g.jump,2);tick(1.5);
  assert.ok(!g.air&&g.p.y===0);
  g.relocate(0,4,Math.PI/2);g.hook();tick(1.7);assert.ok(g.p.y>4);
  hold('KeyS',1.62);tick(1);assert.equal(g.p.y,0);
  g.relocate(0,-33);walk(.86);assert.ok(g.onWater>0);
  g.leap();tick(.39);assert.ok(g.air&&g.p.y>0);tick(2);
  assert.ok(!g.air&&g.p.z>=-35.5&&g.p.y===0);
});
test('Free climbing, dash, glide and gate clearance',()=>{
  const {g,tick,walk}=fixture();
  g.relocate(-3.72,4,Math.PI/2);g.leap();tick(1);
  assert.ok(g.p.y>3.6);
  g.yaw=-Math.PI/2;g.leap();g.vault(true);tick(.33);
  assert.ok(g.air&&g.airDash&&g.p.x>-.99);
  g.keys.add('Space');tick(.33);assert.ok(g.glide&&g.vertical>=-2.45);
  g.keys.clear();tick(1.5);g.relocate(0,-4);walk(1.45);
  assert.ok(g.p.z< -9&&g.p.y===0);
});
test('Walk through the entrance gates of both courtyard houses and Kaiyuan Temple',()=>{
  const {g,walk}=fixture(0,[...homeSolids,...templeSolids]);
  for(const [x,z,angle,target] of [[-20.8,-10.95,Math.PI,7],[20.8,37.7,0,19],[0,37.2,Math.PI,54]]){
    g.relocate(x,z,angle);walk(Math.abs(target-z)/4.21);
    assert.ok(Math.abs(g.p.z-target)<.22);assert.equal(g.p.y,0);
  }
  g.relocate(2.5,55,Math.PI);walk(2.8);assert.equal(g.p.y,.97);
});
test('Ascend each real pagoda, check every rest ledge and glide away',()=>{
  const {g,tick}=fixture(0,templeSolids);
  for(const b of towers){
    const x=Math.sign(b.x)*11.5;
    g.relocate(x,54,Math.atan2(x-b.x,-6));
    for(const level of b.tiers){
      g.hook();tick(1.31);
      assert.ok(Math.abs(g.p.y-level.y)<.02);assert.ok(!g.air);
    }
    g.yaw=Math.sign(b.x)*Math.PI/2;g.keys.add('Space');g.leap();tick(1.25);
    assert.ok(g.glide);assert.ok(g.p.y>b.h-1.6);
  }
});
