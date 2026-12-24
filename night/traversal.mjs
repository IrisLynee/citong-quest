import {Vector3, MathUtils} from 'three';
const {abs,min,max,hypot,sin,cos,atan2,PI}=Math;
const {lerp,clamp,smoothstep}=MathUtils;
const dist=(a,b)=>hypot(a.x-b.x,a.z-b.z);
const within=(b,x,z,r=0)=>b.r!=null?(x-b.x)**2+(z-b.z)**2<=(b.r+r)**2:
  abs(x-b.x)<=b.w*.5+r&&abs(z-b.z)<=b.d*.5+r;
const cap=(b,x,z)=>b.top?b.top(x,z):b.h;
const empty=[];
const water=(x,z)=>z< -19.94&&(abs(x)>2.96||z< -36);
const tile=(x,z)=>Math.floor(x/6)+Math.floor(z/6)*64;

// Players, rain, camera and anchors use the same surfaces. Door lintels
// have a bottom elevation and pagoda eaves are separate annular ledges.
export function terrain(buildings,extra=[],columns=[]){
  const solids=[
    ...buildings.map(b=>({...b,w:b.w+1.65,d:b.d+.39,shop:true})),
    ...extra,
    {x:0,z:-7,w:10.05,d:2.51,base:4.48,h:7.06,top:(x,z)=>7.15-abs(z+7)*1.1+.55*(abs(x)/5)**6},
    ...columns.map(([x,z,r])=>({x,z,r,h:z===-7?4.65:z< -17?1.45:5.1,noHook:true}))
  ];
  const towers=solids.filter(b=>b.tower),hash=new Map();
  for(const b of solids){
    const a=(b.r??b.w*.5)+2,c=(b.r??b.d*.5)+2;
    for(let x=Math.floor((b.x-a)/6);x<=Math.floor((b.x+a)/6);x++)
      for(let z=Math.floor((b.z-c)/6);z<=Math.floor((b.z+c)/6);z++){
        const k=x+z*64;if(!hash.has(k))hash.set(k,[]);
        hash.get(k).push(b);
      }
  }
  const around=(x,z)=>hash.get(tile(x,z))||empty;
  function ground(x,z,y=Infinity){
    let h=water(x,z)?-1.06:0;
    for(const b of around(x,z)){
      if(b.tower){
        const d=hypot(x-b.x,z-b.z);
        if(d<3.26&&y>=.9)h=max(h,1.06);
        for(const t of b.tiers)if(d<t.r+.53&&t.y<=y)h=max(h,t.y);
      }else if(within(b,x,z)){
        const u=cap(b,x,z);
        if(u<=y)h=max(h,u);
      }
    }
    return h;
  }
  function obscures(x,y,z){
    if(y<(water(x,z)?-.9:.18))return true;
    for(const b of around(x,z)){
      if(b.tower){
        const d=hypot(x-b.x,z-b.z);
        if(d<max(.27,b.r+.14-y*.054)&&y<b.h)return true;
        for(const t of b.tiers)if(abs(y-t.y)<.55&&d<t.r+.55)return true;
      }else if(within(b,x,z,.12)&&y>(b.base||0)-.06&&y<cap(b,x,z)+.13)return true;
    }
    return false;
  }
  function resolve(p,v,from,duel,isAir){
    p.x=clamp(p.x,duel?-7:-32,duel?7:32);
    p.z=clamp(p.z,duel?-18.97:-50,duel?-9.95:85.8);
    // Open water beyond the pier, with a protected strip by moored vessels.
    if(p.z< -19.28&&abs(p.x)>2.53&&from.y<.06&&from.z>=-19.28)p.z=-19.28;
    if(p.z< -20&&abs(p.x)>4.65){
      if(from.z>=-20)p.z=-20;
      else p.x=clamp(p.x,-4.65,4.65);
    }
    if(from.y<-.43&&(abs(p.x)<=3&&p.z>=-36||p.z>=-20)){
      if(abs(from.x)>2.96&&p.z< -20&&from.z>=-36)p.x=Math.sign(from.x)*3.01;
      else p.z=from.z< -36?-36.04:-20.06;
    }
    for(const b of around(p.x,p.z)){
      let r=b.r, margin=b.shop?.36:.23;
      if(b.tower){
        r=from.y<.77?3.17:b.r;
        for(const t of b.tiers)if(t.y<=from.y+.35)r=max(.02,t.r-.57);
        if(from.y>=b.h-.35)continue;
        margin=.16;
      }else{
        if(!within(b,p.x,p.z,margin))continue;
        if(b.base!=null&&from.y+1.62<b.base){
          if(p.y>b.base-1.78){p.y=b.base-1.78;v.y=min(0,v.y)}
          continue;
        }
        const h=cap(b,p.x,p.z);
        if(from.y+(isAir?.095:.44)>=h||p.y>=h)continue;
      }
      const x=p.x-b.x,z=p.z-b.z;
      if(r!=null){
        const d=hypot(x,z);
        if(d<r+margin){
          const t=atan2(x,z);
          p.x=b.x+sin(t)*(r+margin);p.z=b.z+cos(t)*(r+margin);
        }
      }else{
        const w=b.w/2+margin,d=b.d/2+margin;
        if(w-abs(x)<d-abs(z))p.x=b.x+(x<0?-w:w);
        else p.z=b.z+(z<0?-d:d);
      }
    }
    p.x=clamp(p.x,-32,32);p.z=clamp(p.z,-50,85.8);
  }
  return {ground,obscures,resolve,towers,solids,around};
}
function pose(f,u,out){
  const up=f.to.y>f.from.y;
  const horiz=up?Math.pow(smoothstep(u,0,1),f.kind==='climb'?2.45:1.55):smoothstep(u,0,.82);
  out.lerpVectors(f.from,f.to,horiz);
  out.y=lerp(f.from.y,f.to.y,smoothstep(u,0,1))+sin(PI*u)*f.lift;
  return out;
}
export function travel(s,map,v,io){
  const p=s.p,prev=new Vector3(),probe=new Vector3();
  function flight(to,kind,lift){
    const d=dist(to,p),rise=to.y-p.y;
    return {from:p.clone(),to,t:0,kind,lift:lift??clamp(1.1+rise*.38,1.24,4.65),
      duration:clamp(.26+hypot(d,rise)*.069,.38,1.36)};
  }
  function start(f,cost){
    if(s.stamina<cost){io.toast('气力不足，落地后稍作调息');return false}
    s.stamina-=cost;
    s.heading=atan2(p.x-f.to.x,p.z-f.to.z);
    s.flight=f;v.set(0,0,0);s.guard=false;s.glide=false;s.air=true;s.dash=0;s.onWater=0;
    io.play(f.kind==='rope'?'rope':'vault');return true;
  }
  function canFly(f,ignore){
    for(let k=1;k<14;k++){
      const {x,y,z}=pose(f,k/14,probe);
      for(const b of map.around(x,z)){
        if(b===ignore||b.tower&&dist(b,f.to)<3.7)continue;
        if(within(b,x,z,-.04)&&y+.24<cap(b,x,z)&&y+1.58>(b.base||0))return false;
      }
    }
    return true;
  }
  function towerTarget(maxDistance,a,climb){
    for(const b of map.towers){
      const d=dist(b,p);
      if(d>maxDistance||d<.08)continue;
      const dx=(p.x-b.x)/d,dz=(p.z-b.z)/d;
      if(d>3.75&&dx*sin(a)+dz*cos(a)<.55)continue;
      for(const t of b.tiers){
        if(t.y<p.y+.56||t.y-p.y>(climb?5.5:7))continue;
        const next=new Vector3(b.x+dx*t.r,t.y,b.z+dz*t.r);
        const f=flight(next,climb?'climb':'rope');
        if(canFly(f,b))return f;
      }
    }
  }
  function findHook(){
    if(s.duel||s.failed||s.flight)return null;
    const tower=towerTarget(11,s.yaw,false);
    if(tower)return tower;
    if(s.listenSpot&&p.y<1&&dist(p,s.listenSpot)<12){
      const {x,z}=s.listenSpot;
      if(cos(atan2(p.x-x,p.z-z)-s.yaw)>.84){
        const direct=flight(s.listenSpot.clone(),'rope',4.1);
        if(canFly(direct))return direct;
      }
    }
    if(s.stage===1&&s.p.distanceTo(s.seal)<14.6&&abs(p.y-s.seal.y)>1.15){
      const to=new Vector3(-5.64,0,4.68);to.y=map.ground(to.x,to.z);
      const direct=flight(to,'rope',4.7);
      if(canFly(direct))return direct;
    }
    let best=Infinity,candidate=null;
    for(const b of map.solids){
      if(b.noHook||b.r||b.h<2||b.h<p.y-2.6||b.h>p.y+10||abs(b.x-p.x)>b.w/2+13||abs(b.z-p.z)>b.d/2+13)continue;
      if(within(b,p.x,p.z))continue;
      const reach=min(10,dist(p,b));
      const x=b.x+clamp(p.x-b.x-sin(s.yaw)*reach,-b.w*.34,b.w*.34);
      const z=b.z+clamp(p.z-b.z-cos(s.yaw)*reach,-b.d*.34,b.d*.34);
      const y=cap(b,x,z),d=hypot(p.x-x,p.z-z);
      if(d>13||y<p.y-2.4||y>p.y+10.1)continue;
      const facing=((p.x-x)*sin(s.yaw)+(p.z-z)*cos(s.yaw))/d;
      if(facing<.36)continue;
      const score=d+12*(1-facing)+abs(y-p.y-4)*.32;
      if(score>=best||map.ground(x,z)>y+.18)continue;
      const f=flight(new Vector3(x,y,z),'rope');
      if(canFly(f,b)){best=score;candidate=f}
    }
    return candidate;
  }
  function hook(){
    const f=findHook();
    if(!f){if(!s.flight&&!s.duel)io.toast('转向近处的屋檐或石塔再抛索');return}
    return start(f,18);
  }
  function direction(){
    const x=+s.keys.has('KeyD')-s.keys.has('KeyA'),z=+s.keys.has('KeyW')-s.keys.has('KeyS');
    return x||z?s.yaw+atan2(-x,z):s.yaw;
  }
  function climb(a,d,edge=false){
    if(s.duel||s.stamina<10)return false;
    const t=towerTarget(3.95,a,true);
    if(t&&!edge)return start(t,11);
    for(let i=.21;i<d;i+=.17){
      const x=p.x-sin(a)*i,z=p.z-cos(a)*i;
      for(const b of map.around(x,z)){
        if(b.r||!within(b,x,z)||b.base&&p.y+1.9<b.base&&edge)continue;
        const h=cap(b,x,z);
        if(h<p.y+.39||h-p.y>(edge?1.32:5.35))continue;
        const tx=b.x+clamp(x-b.x,-b.w*.5+min(.63,b.w*.37),b.w*.5-min(.63,b.w*.37));
        const tz=b.z+clamp(z-b.z,-b.d*.5+min(.63,b.d*.37),b.d*.5-min(.63,b.d*.37));
        const to=new Vector3(tx,cap(b,tx,tz),tz);
        if(map.ground(tx,tz)>to.y+.1)continue;
        const f=flight(to,'climb',edge?.78:1.7);
        if(canFly(f,b))return start(f,edge?6:10);
      }
    }
    return false;
  }
  function leap(){
    if(s.flight||s.failed||s.stamina<10)return;
    const a=direction();
    if(climb(a,1.36))return;
    if(s.onWater>0){s.onWater=0;s.jump=0;io.play('splash')}
    if(s.jump>=2)return;
    let wall=false;
    if(!s.duel&&s.air){
      for(const b of map.around(p.x,p.z)){
        if(within(b,p.x-sin(a)*.66,p.z-cos(a)*.66)&&cap(b,p.x,p.z)>p.y+1.25){wall=true;break}
      }
    }
    v.y=wall?10.5:s.jump?8.9:8.62;
    s.jump++;s.air=true;s.stamina-=10;io.play('jump');
  }
  function dash(shift=false){
    if(s.flight||s.failed||s.dash>0||s.time<s.nextDash||shift&&!s.air)return;
    if(s.stamina<15||s.air&&s.airDash)return;
    const a=direction();
    if(s.air)s.airDash=true;
    s.dash=s.air?.245:.215;s.nextDash=s.time+.49;
    s.dashYaw=a;s.stamina-=15;
    if(s.air)v.y=max(v.y,1.75);
    io.play('vault');
  }
  function updateFlight(dt){
    const f=s.flight;f.t=min(1,f.t+dt/f.duration);
    pose(f,f.t,p);s.speed=6.8;
    if(f.t>=1){
      s.flight=null;s.air=false;s.jump=0;s.airDash=false;s.stamina=min(100,s.stamina+3);
      io.play('foot');
    }
  }
  function move(dt,stumble){
    prev.copy(p);
    const moving=['KeyW','KeyS','KeyD','KeyA'].some(k=>s.keys.has(k));
    const fast=s.keys.has('ShiftLeft')||s.keys.has('ShiftRight');
    const sprint=fast&&s.stamina>1&&moving&&!s.guard;
    const dash=s.dash>0,a=dash?s.dashYaw:direction();
    s.glide=s.air&&!s.duel&&!dash&&v.y<0&&s.stamina>1&&s.keys.has('Space');
    if(s.glide)s.stamina=max(0,s.stamina-dt*12);
    else if(sprint&&!s.air)s.stamina=max(0,s.stamina-dt*10);
    else if(!s.air&&!s.onWater&&s.attack<0&&!dash)s.stamina=min(100,s.stamina+dt*(s.guard?8:24));
    const speed=stumble>0?0:dash?(s.air?16:11):s.guard?2.16:s.attack>=0?2.64:s.glide?7.65:sprint?7.85:4.21;
    const k=dash?1:1-Math.exp(-dt*(s.air?7:19)),go=moving||dash||s.glide;
    if(go&&!s.duel)s.heading+=atan2(sin(a-s.heading),cos(a-s.heading))*min(1,dt*16);
    v.x=lerp(v.x,go?-sin(a)*speed:0,k);v.z=lerp(v.z,go?-cos(a)*speed:0,k);
    if(s.attack>=.18&&s.attack<.55&&(!s.duel||dist(p,s.enemy)>1.52)){
      p.x-=sin(s.heading)*dt*2.48;p.z-=cos(s.heading)*dt*2.48;
    }
    if(s.air&&moving&&v.y<3&&climb(a,.72,true))return;
    p.x+=v.x*dt;p.z+=v.z*dt;
    v.y-=20*dt;if(s.glide)v.y=max(-2.45,v.y);p.y+=v.y*dt;
    map.resolve(p,v,prev,s.duel,s.air);
    const floor=map.ground(p.x,p.z,max(p.y,prev.y)+(s.air?.1:.45));
    if(floor<0&&p.y<-.92&&v.y<=0){
      if(!s.onWater){io.play('splash');s.onWater=.75;s.stamina=max(0,s.stamina-7)}
      p.y=floor;v.y=0;s.air=false;s.jump=0;s.airDash=false;s.onWater-=dt;
      if(s.onWater<=0||s.stamina<10){
        p.copy(s.safe);s.onWater=0;s.stamina=100;v.set(0,0,0);io.toast('潮浪漫过鞋面，已返回岸上');
      }
    }else if(floor>=0&&p.y<=floor+(!s.air?.45:0)&&v.y<=0){
      if(s.air&&v.y< -5)io.play('foot');
      p.y=floor;s.air=false;s.jump=0;v.y=0;s.airDash=false;s.glide=false;s.onWater=0;
      if(floor===0&&abs(p.x)<2.4&&p.z> -35.4)s.safe.copy(p);
    }else s.air=true;
    s.speed=dist(p,prev)/dt;
    if(!s.air&&s.speed>1.2&&s.time>s.stepTime){io.play(s.onWater?'splash':'foot');s.stepTime=s.time+(s.speed>5?.19:.29)}
  }
  return {leap,hook,findHook,dash,move,updateFlight,start,flight};
}
