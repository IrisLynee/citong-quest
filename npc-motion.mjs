import * as THREE from 'three';
import { intersects } from './navigation.mjs';

// Joint landmarks in each GLB's original stride, measured in fractions of
// standing height. Each leg stores [knee forward, y, ankle forward, y,
// sole angle, lateral centre]. All the walkers except D05 face local +X.
const profiles = {
  D02: { hip:[-.108,.169], neck:.456, reach:.04, lift:.018, cadence:1.72, radius:1.14,
    legs:[[-.115,.102,-.139,.036,0,-.06],[-.092,.104,-.077,.036,0,.031]],
    path:[[-5.8,.5],[-9.5,-.2],[.6,.2]] },
  D03: { hip:[.012,.308], neck:.597, reach:.099, lift:.047, cadence:1.87, radius:.91,
    legs:[[.103,.18,.166,.072,0,-.063],[-.103,.208,-.209,.109,-53,.067]],
    path:[[-1.55,5.9],[-2.35,1.7],[-1.3,-9.7],[.1,-4.75]] },
  D04: { hip:[.002,.28], neck:.519, reach:.115, lift:.062, cadence:2.48, radius:.79,
    legs:[[.113,.181,.171,.066,8,-.086],[-.114,.21,-.25,.144,-82,.032]],
    path:[[7.1,-.5],[11.8,.65],[3.3,.2],[-4.9,-.8]] },
  D05: { hip:[.016,.215], neck:.602, reach:.048, lift:.022, cadence:1.68, radius:.75,
    legs:[[.029,.128,.019,.059,0,-.092],[.029,.128,.019,.059,0,.092]],
    path:[[3.05,1.9],[4.25,-.85],[1.5,-1.2],[0,0]] },
  D06: { hip:[-.053,.31], neck:.608, reach:.087, lift:.046, cadence:1.79, radius:.9,
    legs:[[.047,.181,.107,.093,2,-.067],[-.151,.189,-.218,.094,-22,.056]],
    path:[[-6.9,.85],[-9.9,-.3],[-2.6,.1],[2.55,1.2]] },
};
const {smoothstep,clamp,degToRad}=THREE.MathUtils;
const pi=Math.PI;
const wrap=angle=>Math.atan2(Math.sin(angle),Math.cos(angle));

// UV seams split vertices, so weld positions for the island calculation
// alone. Geometry, normals, texture coordinates and material stay untouched.
function islands(geometry,points) {
  const parent=points.map((_,i)=>i), weld=new Map();
  function find(i) {
    while(parent[i]!==i) { parent[i]=parent[parent[i]]; i=parent[i]; }
    return i;
  }
  points.forEach(([f,y,s],i)=>{
    const key=[f,y,s].map(n=>n.toFixed(5)).join(',');
    if(weld.has(key)) parent[i]=weld.get(key);
    else weld.set(key,i);
  });
  const ix=geometry.index?.array;
  for(let i=0;i<(ix?.length??points.length);i+=3) {
    const a=find(ix?ix[i]:i);
    parent[find(ix?ix[i+1]:i+1)]=a;
    parent[find(ix?ix[i+2]:i+2)]=a;
  }
  const parts=[];
  const regions=points.map(([f,y,s],i)=>{
    const part=parts[find(i)]??={minY:1,maxY:0,minF:1,minS:1,maxS:-1};
    part.minY=Math.min(part.minY,y);
    part.maxY=Math.max(part.maxY,y);
    part.minF=Math.min(part.minF,f);
    part.minS=Math.min(part.minS,s);
    part.maxS=Math.max(part.maxS,s);
    return part;
  });
  return {regions,weld};
}

// Heat diffusion across triangle neighbours softens the transitions at the
// hips, knees and shoulders. Welded UVs receive identical weights without
// bleeding across the empty space between the basket and the trousers.
function smoothWeights(geometry,points,indices,weights,weld,nBones) {
  const links=points.map(()=>new Set()), map=points.map(p=>weld.get(p.map(n=>n.toFixed(5)).join(',')));
  const ix=geometry.index.array;
  for(let i=0;i<ix.length;i++){
    const a=map[ix[i]], b=map[ix[i%3===2?i-2:i+1]];
    if(a===b) continue;
    links[a].add(b); links[b].add(a);
  }
  let src=new Float32Array(points.length*nBones), dst=new Float32Array(src.length);
  const nodes=[];
  for(let i=0;i<points.length;i++) if(map[i]===i) {
    const j=i*nBones;
    for(let k=0;k<4;k++) src[j+indices[i*4+k]]+=weights[i*4+k];
    const y=points[i][1];
    if(y<.09 || y>.5 || !links[i].size) { dst.set(src.subarray(j,j+nBones),j); continue; }
    const adjacent=Array.from(links[i],m=>m*nBones);
    const blend=y>.17 && y<.34 ? .65 : .32;
    nodes.push({j,adjacent,blend});
  }
  for(let pass=0;pass<9;pass++){
    for(const {j,adjacent,blend} of nodes) {
      for(let k=0;k<nBones;k++) {
        let total=0;
        for(let i=0;i<adjacent.length;i++) total+=src[adjacent[i]+k];
        dst[j+k]=src[j+k]*(1-blend)+total*blend/adjacent.length;
      }
    }
    [src,dst]=[dst,src];
  }
  const rank=Array.from({length:nBones},(_,i)=>i);
  for(let i=0;i<points.length;i++) {
    const j=map[i]*nBones;
    rank.sort((a,b)=>src[j+b]-src[j+a]);
    let sum=0;
    for(let k=0;k<4;k++) sum+=src[j+rank[k]];
    for(let k=0;k<4;k++){
      indices[i*4+k]=rank[k];
      weights[i*4+k]=src[j+rank[k]]/sum;
    }
  }
}

function bindWalker({id,fit,size,pose},profile) {
  let source;
  fit.traverse(o=>{ if(o.isMesh && !o.isSkinnedMesh) source=o; });
  if(!source) return null;

  const geometry=source.geometry.clone(), position=geometry.getAttribute('position');
  geometry.computeBoundingBox();
  const height=geometry.boundingBox.max.y-geometry.boundingBox.min.y;
  const facingX=id!=='D05';
  const axis=facingX?'z':'x', sign=facingX?1:-1;
  const points=Array.from({length:position.count},(_,i)=>{
    const x=position.getX(i)/height,y=position.getY(i)/height,z=position.getZ(i)/height;
    return facingX?[x,y,-z]:[z,y,x];
  });
  const {regions:parts,weld}=islands(geometry,points), bones=[];
  const skin=new THREE.SkinnedMesh(geometry,source.material);
  skin.name=id+' · 行走';
  skin.castShadow=source.castShadow;
  skin.receiveShadow=source.receiveShadow;
  skin.position.copy(source.position);
  skin.quaternion.copy(source.quaternion);
  skin.scale.copy(source.scale);
  const bone=(name,parent,f,y,s=0)=>{
    const joint=new THREE.Bone();
    joint.name=id+'_'+name;
    joint.position.fromArray(facingX?[f,y,-s]:[s,y,f]).multiplyScalar(height);
    joint.userData.bind=joint.position.clone();
    if(parent) joint.position.sub(parent.userData.bind);
    (parent||skin).add(joint);
    joint.userData.index=bones.push(joint)-1;
    return joint;
  };
  const [hf,hy]=profile.hip;
  const pelvis=bone('Pelvis',null,hf,hy);
  const spine=bone('Spine',pelvis,hf,hy+.04);
  const neck=bone('Neck',spine,hf,profile.neck);
  const arms=[-1,1].map(s=>bone(s<0?'Arm_R':'Arm_L',spine,hf,profile.neck-.069,s*.105));
  const legs=profile.legs.map(([kf,ky,af,ay,sole,s],i)=>{
    const side=i?'_L':'_R';
    const hip=bone('Thigh'+side,pelvis,hf,hy,s);
    const knee=bone('Shin'+side,hip,kf,ky,s);
    const ankle=bone('Foot'+side,knee,af,ay,s);
    return {hip,knee,ankle,kf,ky,af,ay,sole:degToRad(sole), soleDepth:0,
      t0:Math.atan2(kf-hf,hy-ky), t1:Math.atan2(af-kf,ky-ay),
      a:Math.hypot(kf-hf,hy-ky), b:Math.hypot(af-kf,ky-ay)};
  });
  const joints=new Uint16Array(points.length*4), weights=new Float32Array(joints.length);
  points.forEach(([f,y,s],i)=>{
    const part=parts[i];
    let count=0;
    function add(joint,weight=1) {
      if(weight<=0) return;
      joints[4*i+count]=joint.userData.index;
      weights[4*i+count++]=weight;
    }
    // The parcel, basket and umbrella remain attached to their handles.
    const parcel=id==='D03' && part.minF>.145 && part.minY>.195 && part.maxY<.42;
    const basket=id==='D06' && part.minF>.03 && part.minY>.145 && part.maxY<.5;
    if(parcel || basket) return add(arms[1]);
    if(id==='D03' && part.minF<-.185 && part.minY>.34 && part.maxY<.61) return add(spine);
    if(id==='D02' && (part.minY>.75 || (f>-.045 && y>.42))) return add(spine);
    if(y>profile.neck-.018) {
      const w=smoothstep(y,profile.neck-.018,profile.neck+.032);
      add(neck,w); add(spine,1-w); return;
    }
    // Hidden legs below long robes are distinct islands. For trousered
    // walkers, separate the two legs by the diagonal of the source stride.
    const robe=id==='D02'||id==='D05';
    let legWeight;
    if(robe) {
      legWeight=part.maxY<hy+.043 && (id==='D05'||part.minY<.05) ? 1 : 0;
    } else {
      legWeight=1-smoothstep(y,hy-.067,hy+.012);
      if(id==='D04' && s<-.126 && y>.248) legWeight=0;
    }
    if(legWeight>0) {
      const idx=robe?Number(part.minS+part.maxS>0||(id==='D02'&&part.minF>-.05)):
        Number(s-(f-hf)*.58+(id==='D04' ? .024 : 0)>0);
      const l=legs[idx];
      const shin=(l.ky-y)*(l.ky-l.ay)+(f-l.kf)*(l.af-l.kf);
      const level=(y-l.ay)*Math.cos(l.sole)-(f-l.af)*Math.sin(l.sole);
      const footWeight=Math.min(1-smoothstep(level,-.004,.023),smoothstep(shin/(l.b*l.b),.52,.8));
      const thighWeight=(1-footWeight)*smoothstep(y,l.ky-.04,l.ky+.045);
      add(pelvis,1-legWeight);
      add(l.hip,legWeight*thighWeight);
      add(l.knee,legWeight*(1-footWeight-thighWeight));
      add(l.ankle,legWeight*footWeight);
      if(footWeight>.5) l.soleDepth=Math.max(l.soleDepth,(l.ay-y)*Math.cos(l.sole)+(f-l.af)*Math.sin(l.sole));
      return;
    }
    let armWeight=0;
    if(id!=='D02' && y>hy-.02) {
      armWeight=smoothstep(Math.abs(s),.105,.153)*smoothstep(y,hy-.02,hy+.033);
      if(id==='D03' && f>.15 && y>.36) armWeight=1;
      if(id==='D03' && s>0 && f<-.07) armWeight=0;
      if(id==='D04' && y<.38) armWeight=0;
      if(id==='D05' && y<.28) armWeight=0;
    }
    add(arms[s<0?0:1],armWeight);
    add(spine,1-armWeight);
  });
  smoothWeights(geometry,points,joints,weights,weld,bones.length);
  geometry.setAttribute('skinIndex',new THREE.BufferAttribute(joints,4));
  geometry.setAttribute('skinWeight',new THREE.BufferAttribute(weights,4));
  source.parent.add(skin);
  source.removeFromParent();
  skin.updateWorldMatrix(true,true);
  skin.bind(new THREE.Skeleton(bones));
  // Account for arm swing and the straightened hip height in culling.
  skin.boundingSphere=new THREE.Sphere(new THREE.Vector3(0,height*.5,0),height*.81);

  // The foot on the ground travels backwards at exactly the speed of the
  // group. The other foot follows a lifted arc. Solve the hip and knee as
  // two rigid links, cancelling the bend already baked into the source GLB.
  return function stride(phase,weight,time,talking) {
    let hipHeight=Infinity;
    for(let i=0;i<2;i++) {
      const l=legs[i], u=(phase+i*.5)%1;
      const swing=Math.max(0,2*u-1);
      const wave=Math.sin(pi*swing);
      l.reach=profile.reach*weight*(u<.5?1-4*u:-Math.cos(pi*swing));
      l.y=l.soleDepth+profile.lift*wave*wave*weight;
      l.pitch=-.19*wave*Math.sin(2*pi*swing)*weight;
      hipHeight=Math.min(hipHeight,l.y+Math.sqrt(Math.max(0,((l.a+l.b)*.986)**2-l.reach**2)));
    }
    pose.position.y=(hipHeight-hy)*size[2];
    for(const l of legs) {
      const drop=hipHeight-l.y;
      const r=Math.hypot(drop,l.reach);
      const direction=Math.atan2(l.reach,drop);
      const joint=(a,b)=>Math.acos(clamp((a*a+r*r-b*b)/(2*a*r),-1,1));
      const thigh=direction+joint(l.a,l.b)-l.t0;
      const shin=direction-joint(l.b,l.a)-l.t1;
      l.hip.rotation[axis]=sign*thigh;
      l.knee.rotation[axis]=sign*(shin-thigh);
      l.ankle.rotation[axis]=sign*(l.pitch-l.sole-shin);
    }
    const sway=weight*Math.cos(2*pi*phase);
    spine.rotation.y=.042*sway;
    spine.rotation[axis]=sign*(.014*Math.sin(time*2.5)-.022*weight);
    neck.rotation.y=-.027*sway+.045*(1-weight)*Math.sin(time*.91);
    neck.rotation[axis]=sign*((talking ? .052 : .014)*Math.sin(time*(talking?4.7:2.4)));
    arms[0].rotation[axis]=-sign*sway*(id==='D03'||id==='D06' ? .22 : .08);
    arms[1].rotation[axis]=sign*sway*.055;
  };
}

// Each route is local to the saved starting placement. Trim any leg that a
// later layout edit has blocked, with clearance for the widest accessory.
function patrol(origin,profile,limits,obstacles) {
  const points=[],r=profile.radius;
  let from=origin;
  for(const [x,z] of [...profile.path,[0,0]]) {
    const dx=origin.x+x-from.x, dz=origin.z+z-from.z;
    const count=Math.max(1,Math.ceil(Math.hypot(dx,dz)/.12));
    let step=0;
    for(let i=1;i<=count;i++) {
      const x=from.x+dx*i/count, z=from.z+dz*i/count;
      if(x<limits.minX+r||x>limits.maxX-r||z<limits.minZ+r||z>limits.maxZ-r||intersects(x,z,r,obstacles)) break;
      step=i;
    }
    if(step*.12<.5) continue;
    from={x:from.x+dx*step/count,z:from.z+dz*step/count};
    points.push(from);
  }
  if(points.length && Math.hypot(from.x-origin.x,from.z-origin.z)>.01) {
    points.push(...points.slice(0,-1).reverse(),origin);
  }
  return points;
}

export function createNpcMotion(npcs,limits,obstacles) {
  const actors=npcs.map(npc=>{
    const {id,group}=npc, profile=profiles[id];
    const stride=profile && bindWalker(npc,profile);
    const path=stride?patrol(group.position.clone(),profile,limits,obstacles):[];
    return {...npc,profile,path,stride,step:0,phase:0,weight:0,nearby:false,rest:Number(id.slice(1))*.28,
      offset:profile && id!=='D05'?pi/2:0,homeYaw:group.rotation.y};
  });
  let previous;
  return function tick(nowSeconds,playerPosition,talkingId) {
    const dt=previous===undefined?0:clamp(nowSeconds-previous,0,.1);
    previous=nowSeconds;
    for(const actor of actors) {
      const {id,group,pose,size,profile,path,stride}=actor;
      const p=group.position, talking=id===talkingId;
      const dx=playerPosition.x-p.x,dz=playerPosition.z-p.z;
      const distance=Math.hypot(dx,dz);
      actor.nearby=distance<(actor.nearby?2.95:2.25);
      const facing=talking||actor.nearby;
      const dest=path[actor.step];
      const bearing=facing?Math.atan2(dx,dz)-actor.offset:
        dest?Math.atan2(dest.x-p.x,dest.z-p.z)-actor.offset:actor.homeYaw;
      const turn=wrap(bearing-group.rotation.y);
      const limit=(facing?5.2:3.4)*dt;
      group.rotation.y+=clamp(turn,-limit,limit);
      if(!stride) { actor.animate(pose,nowSeconds); continue; }
      actor.rest=Math.max(0,actor.rest-dt);
      const walking=dest&&!facing&&!actor.rest&&Math.abs(turn)<.13;
      actor.weight=THREE.MathUtils.damp(actor.weight,walking?1:0,13,dt);
      if(walking) {
        const length=Math.hypot(dest.x-p.x,dest.z-p.z);
        const cycle=4*profile.reach*size[2];
        const distance=Math.min(length,cycle*.5*profile.cadence*dt*actor.weight);
        if(length>0) {
          p.x+=(dest.x-p.x)*distance/length;
          p.z+=(dest.z-p.z)*distance/length;
        }
        actor.phase=(actor.phase+distance/cycle)%1;
        if(length<=distance+.001) {
          actor.step=(actor.step+1)%path.length;
          actor.rest=1.35+.4*actor.step;
        }
      }
      stride(actor.phase,actor.weight,nowSeconds,talking);
    }
  };
}
