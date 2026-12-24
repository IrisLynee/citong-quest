import * as T from 'three';

function token(scroll){
  const group=new T.Group();
  function add(geo,tint,x,y,z){
    const mesh=new T.Mesh(geo,new T.MeshStandardMaterial({color:tint,metalness:.32,roughness:.42,emissive:0x723307,emissiveIntensity:.54}));
    mesh.position.set(x,y,z);group.add(mesh);
    return mesh;
  }
  if(scroll){
    add(new T.CylinderGeometry(.087,.087,.52,20),0xffdc90,0,0,0).rotation.z=Math.PI/2;
    for(const d of [-1,1]){
      add(new T.CylinderGeometry(.049,.049,.084,20),0x693f1d,d*.3,0,0).rotation.z=Math.PI/2;
      add(new T.CylinderGeometry(.089,.089,.026,20),0xaf2411,d*.066,0,0).rotation.z=Math.PI/2;
    }
  }else{
    add(new T.BoxGeometry(.279,.105,.279),0xe8a441,0,0,0);
    add(new T.BoxGeometry(.275,.026,.275),0xad3111,0,-.06,0);
    add(new T.TorusGeometry(.073,.03,9,22),0xffc543,0,.115,0);
    const cord=new T.CatmullRomCurve3([[0,.14,0],[.12,.22,.07],[.2,.17,.12],[.18,.06,.11],[.19,-.09,.1]].map(x=>new T.Vector3(...x)));
    add(new T.TubeGeometry(cord,18,.014,6),0xc4341a,0,0,0);
    add(new T.CylinderGeometry(.02,.046,.158,10),0xe53214,.19,-.151,.1);
  }
  const c=document.createElement('canvas');c.width=c.height=96;
  const ctx=c.getContext('2d'),g=ctx.createRadialGradient(48,48,0,48,48,48);
  g.addColorStop(0,'#fff098e8');g.addColorStop(.35,'#ffbf5090');g.addColorStop(1,'#ffb92100');
  ctx.fillStyle=g;ctx.fillRect(0,0,96,96);
  const glow=new T.Sprite(new T.SpriteMaterial({map:new T.CanvasTexture(c),depthWrite:false,blending:T.AdditiveBlending,opacity:.76}));
  glow.scale.set(1.23,1.23,1);group.add(glow);return group;
}
function ribbon(scene,actor,color){
  const n=11,geo=new T.BufferGeometry(),positions=new T.BufferAttribute(new Float32Array(n*6),3);
  geo.setAttribute('position',positions);
  const index=[],colors=[];
  for(let i=0;i<n;i++){
    const c=new T.Color(color).multiplyScalar((1-i/n)**2);
    colors.push(c.r*.26,c.g*.26,c.b*.26,c.r,c.g,c.b);
    const j=i*2;
    if(i)index.push(j-2,j-1,j,j,j-1,j+1);
  }
  geo.setAttribute('color',new T.Float32BufferAttribute(colors,3));geo.setIndex(index);
  const trail=new T.Mesh(geo,new T.MeshBasicMaterial({vertexColors:true,transparent:true,opacity:.67,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending}));
  scene.add(trail);trail.frustumCulled=false;trail.visible=false;
  const a=new T.Vector3(),b=a.clone();
  return progress=>{
    if(progress<.18||progress>.87){trail.visible=false;return}
    actor.bladeTip.getWorldPosition(b);actor.bladeBase.getWorldPosition(a);a.lerp(b,.36);
    positions.array.copyWithin(6,0);
    for(let i=0;i<(trail.visible?1:n);i++){
      positions.setXYZ(2*i,a.x,a.y,a.z);positions.setXYZ(2*i+1,b.x,b.y,b.z);
    }
    positions.needsUpdate=true;trail.visible=true;
    trail.material.opacity=Math.min(.65,Math.max(0,(.87-progress)*3));
  }
}
export function effects(scene,hero,rival){
  const rope=new T.Mesh(new T.CylinderGeometry(.015,.014,1,6),new T.MeshStandardMaterial({color:0xf3c67c,emissive:0x6f4325}));
  const hook=new T.Mesh(new T.OctahedronGeometry(.087),new T.MeshBasicMaterial({color:0xffe0a0}));
  const from=new T.Vector3(),line=new T.Vector3(),up=new T.Vector3(0,1,0);
  const spray=Array.from({length:4},()=>{
    const mesh=new T.Mesh(new T.RingGeometry(.93,1,48),new T.MeshBasicMaterial({color:0xd4fffa,transparent:true,depthWrite:false,side:T.DoubleSide}));
    mesh.rotation.x=-Math.PI/2;mesh.visible=false;scene.add(mesh);
    return mesh;
  });
  scene.add(rope,hook);let ripple=0,contact=false;
  const seal=token(false),scroll=token(true);
  const strips=[ribbon(scene,hero,0xbafff5),ribbon(scene,rival,0xff741a)];
  const sparksMesh=new T.InstancedMesh(new T.OctahedronGeometry(1),new T.MeshBasicMaterial({color:0xffd477,transparent:true,blending:T.AdditiveBlending,depthWrite:false}),42);
  sparksMesh.frustumCulled=false;sparksMesh.count=0;
  const glint=new T.Mesh(new T.OctahedronGeometry(.088),new T.MeshBasicMaterial({color:0xfff2ce}));
  const flare=new T.PointLight(0xff6633,0,3.5);
  const charm=new T.PointLight(0xffb741,0,2.24);
  scene.add(seal,scroll,sparksMesh,glint,flare,charm);
  const particles=[],dummy=new T.Object3D(),z=new T.Vector3(0,0,1);
  function sparks(point,strong){
    for(let i=0;i<(strong?28:14);i++){
      const velocity=new T.Vector3(Math.random()-.5,Math.random()-.23,Math.random()-.5).multiplyScalar(7.8);
      particles.push({p:point.clone().add(new T.Vector3(0,1.08,0)),velocity,t:.2+Math.random()*.26});
    }
    if(particles.length>42)particles.splice(0,particles.length-42);
  }
  function update(s,time,dt){
    rope.visible=hook.visible=s.flight?.kind==='rope'&&s.flight.t<.81;
    if(rope.visible){
      hero.hand.getWorldPosition(from);
      hook.position.lerpVectors(from,s.flight.to,Math.min(1,s.flight.t*8));hook.position.y+=.06;
      rope.position.lerpVectors(from,hook.position,.5);
      line.subVectors(hook.position,from);rope.scale.y=line.length();
      rope.quaternion.setFromUnitVectors(up,line.normalize());
    }
    if(s.onWater>0&&!contact){
      for(let i=0;i<2;i++){
        const ring=spray[ripple++%spray.length];ring.userData.time=time+i*.12;
        ring.position.set(s.p.x,-.989,s.p.z);
      }
    }
    contact=s.onWater>0;
    for(const ring of spray){
      const t=time-ring.userData.time;
      ring.visible=t>=0&&t<1;
      if(ring.visible){ring.scale.setScalar(.27+t);ring.material.opacity=.72*(1-t)}
    }
    strips[0](s.attack);strips[1](s.enemyAttack);
    seal.visible=s.stage===1;scroll.visible=s.stage===3;
    charm.intensity=0;
    if(seal.visible||scroll.visible){
      const obj=seal.visible?seal:scroll;
      obj.position.copy(s.target);obj.position.y+=.58+.081*Math.sin(time*3);
      obj.rotation.y=time*1.54;
      charm.position.copy(obj.position);charm.intensity=1.8;
    }
    glint.visible=s.duel&&s.phase==='warn'&&s.enemyAttack>.14;
    flare.intensity=0;
    if(glint.visible){
      rival.bladeTip.getWorldPosition(glint.position);
      glint.scale.set(1,2.1,1);glint.rotation.z=time*4;
      flare.position.copy(glint.position);flare.intensity=6;
    }
    for(let i=particles.length-1;i>=0;i--){
      const q=particles[i];q.t-=dt;
      if(q.t<=0){particles.splice(i,1);continue}
      q.velocity.y-=11*dt;q.p.addScaledVector(q.velocity,dt);
    }
    sparksMesh.count=particles.length;
    particles.forEach(({p,velocity,t},i)=>{
      dummy.position.copy(p);dummy.quaternion.setFromUnitVectors(z,velocity.clone().normalize());
      dummy.scale.set(.012,.013,.36*t);dummy.updateMatrix();sparksMesh.setMatrixAt(i,dummy.matrix);
    });
    sparksMesh.instanceMatrix.needsUpdate=true;
  }
  return {sparks,update};
}
