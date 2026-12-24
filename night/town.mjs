import * as THREE from 'three';
import {eavesProfile,paintCourtyards} from './courtyards.mjs';
export {homeSolids} from './courtyards.mjs';

const pi=Math.PI,tau=pi*2,{sin,cos,abs,pow}=Math;
const wood=0x633323,dark=0x361d1b,red=0x8c3020,ink=0x213838,brass=0xe2a64e;
const cream=0xeed8b5,stone=0x92887b,clay=0xac4929;
const stalls=[
  [-1,29.45,9,2,'万泉酒肆','酒',0x8c362a],
  [-1,20.38,8.8,1,'同福瓷行','瓷',0x266056],
  [-1,12.35,6.5,2,'春江茶坊','茶',0x723f2a],
  [-1,4,8.6,1,'听潮阁','笛',0x276969],
  [-1,-5.85,7.42,1,'南海客栈','宿',0x7d2524],
  [ 1,30.2,7.5,1,'锦绣楼','绸',0x30565b],
  [ 1,21.4,9.4,2,'海丝香行','香',0x91442b],
  [ 1,13,6.9,1,'闽南古玩','玉',0x48664a],
  [ 1,4.87,7.96,2,'醉月楼','酒',0x97372a],
  [ 1,-4.2,9,1,'顺风船行','舟',0x294958],
];

function surface(size,draw) {
  const canvas=document.createElement('canvas');
  canvas.width=canvas.height=size;
  draw(canvas.getContext('2d'),size);
  const map=new THREE.CanvasTexture(canvas);
  map.wrapS=map.wrapT=THREE.RepeatWrapping;
  map.colorSpace=THREE.SRGBColorSpace;
  map.anisotropy=4;
  return map;
}
function materials(rand) {
  const grain=(c,n,power)=>{
    const pic=c.getImageData(0,0,n,n);
    const q=pic.data;
    for(let y=0;y<n;y++) for(let x=0;x<n;x++){
      const k=4*(x+n*y);
      const f=power*(rand()-.5+.12*sin(x*.11+sin(y*.07))+.08*sin(y*.077+x*.025));
      for(let i=0;i<3;i++) q[k+i]+=f;
    }
    c.putImageData(pic,0,0);
  };
  const brick=surface(512,(c,n)=>{
    c.fillStyle='#ac8065';c.fillRect(0,0,n,n);
    const pitch=n/10;
    for(let y=0;y<n;y+=16) for(let x=(y/16%2)*pitch/2-pitch;x<n;x+=pitch){
      c.fillStyle=['#b04b33','#a4432c','#c05b39','#ac5135','#873e32','#b95b3f'][Math.floor(rand()*6)];
      c.fillRect(x+.5,y+.5,pitch-.94,15);
      c.fillStyle='#42161372'; c.fillRect(x+.4,y+1,pitch-.88,1.8);
      c.fillStyle='#fbb9826b'; c.fillRect(x+1,y+14,pitch-1.9,1);
      if(rand()<.45){
        c.strokeStyle='#edbf8a59';
        c.beginPath();
        for(let i=0;i<3;i++) { c.moveTo(x+4+i*13,y+13); c.lineTo(x+13+i*13,y+3); }
        c.stroke();
      }
    }
    // Kiln bloom, chipped mortar and the occasional salt stain.
    for(let i=0;i<130;i++){
      const x=n*rand(),y=n*rand(),r=1.8+rand()*42;
      const g=c.createRadialGradient(x,y,0,x,y,r);
      g.addColorStop(0,rand()<.38?'#fee1ac38':'#3c282739');g.addColorStop(1,'#64332000');
      c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r);
    }
    for(let i=0;i<600;i++){
      c.fillStyle=i%3?'#f7d5b95d':'#38140780';
      c.fillRect(n*rand(),16*Math.floor(rand()*32)+rand()*2.4-1.2,.6+3*rand(),.9+rand());
    }
    grain(c,n,46);
  });
  const tile=surface(512,(c,n)=>{
    for(let i=0;i<8;i++) for(let j=0;j<12;j++){
      const x=i*n/8,y=j*n/12;
      c.save(); c.translate(x,y);
      const g=c.createLinearGradient(0,0,n/8,0);
      for(const [t,hex] of [[0,'#452e28'],[.07,'#a74f37'],[.19,'#eb9066'],[.32,'#cd7551'],[.4,'#873c29'],[.45,'#4e2d24'],[.66,'#a6573d'],[.96,'#9c5238'],[1,'#4c2823']])g.addColorStop(t,hex);
      c.fillStyle=g;c.fillRect(0,0,n/8,n/12+1);
      c.fillStyle='rgba(24,15,10,'+(.24*rand())+')';c.fillRect(0,0,n/8,n/12+1);
      c.fillStyle='#42231ff2';c.fillRect(0,0,64,4);
      c.fillStyle='#ffceb588';c.fillRect(0,4,64,2);
      c.restore();
    }
    grain(c,n,34);
  });
  const timber=surface(256,(c,n)=>{
    c.fillStyle='#d9bd9e';c.fillRect(0,0,n,n);
    for(let i=0;i<220;i++){
      const y=n*rand();c.strokeStyle=rand()>.7?'#fee3b443':'#260f041a';c.lineWidth=.2+rand()*1.8;
      c.beginPath();c.moveTo(0,y);c.bezierCurveTo(105,y-5,160,y+6,n,y);c.stroke();
    }
    const g=c.createLinearGradient(0,0,0,n);
    g.addColorStop(0,'#39170973');g.addColorStop(.065,'#edc89433');g.addColorStop(.88,'#4b382515');g.addColorStop(1,'#21141092');
    c.fillStyle=g;c.fillRect(0,0,n,n);
    grain(c,n,27);
  });
  const paper=surface(128,(c,n)=>{
    const g=c.createRadialGradient(64,38,9,64,45,80);
    g.addColorStop(0,'#ffedbd');g.addColorStop(.64,'#ffbb6c');g.addColorStop(1,'#9f4626');
    c.fillStyle=g;c.fillRect(0,0,n,n);
    grain(c,n,20);
  });
  const std=(map,roughness,strength)=>new THREE.MeshStandardMaterial({map,roughness,bumpMap:map,bumpScale:strength});
  return {
    grain,
    wall:std(brick,.78,.025),tile:std(tile,.55,.059),wood:std(timber,.64,.008),
    flat:new THREE.MeshStandardMaterial({roughness:.71}),
    window:new THREE.MeshBasicMaterial({map:paper,toneMapped:false}),
  };
}

export function createTown(scene) {
  let seed=1528;
  const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  const pick=a=>a[Math.floor(a.length*rand())];
  const group=new THREE.Group(),buildings=[],lamps=[],mats=materials(rand);
  const frame=new THREE.Object3D(),local=new THREE.Object3D();
  function locate(x,z,yaw){frame.position.set(x,0,z);frame.rotation.y=yaw;frame.updateMatrix();}
  function toWorld(x,y,z){return new THREE.Vector3(x,y,z).applyMatrix4(frame.matrix);}
  const batches=[];
  function batch(geo,mat,shadow=true){
    const rows=[];
    batches.push(()=>{if(!rows.length)return;
      const mesh=new THREE.InstancedMesh(geo,mat,rows.length);
      rows.forEach(([m,col],i)=>{mesh.setMatrixAt(i,m);mesh.setColorAt(i,col);});
      mesh.castShadow=shadow;mesh.receiveShadow=true;
      group.add(mesh);
    });
    return (color,x,y,z,w,h,d,rx=0,ry=0,rz=0)=>{
      local.position.set(x,y,z);local.scale.set(w,h,d);local.rotation.set(rx,ry,rz);
      local.updateMatrix();
      rows.push([new THREE.Matrix4().multiplyMatrices(frame.matrix,local.matrix),
        new THREE.Color(color).multiplyScalar(.91+rand()*.15)]);
    };
  }
  // Ridges and ceramic roof surfaces share one indexed collection per material.
  const breeze={value:0},wetness={value:0};
  function tiles(material,cloth=false) {
    const xyz=[],uv=[],col=[],indices=[];
    const mat=material.clone();mat.vertexColors=true;mat.side=THREE.DoubleSide;
    if(cloth)mat.onBeforeCompile=s=>{
      s.uniforms.breeze=breeze;
      s.vertexShader='uniform float breeze;\n'+s.vertexShader.replace('#include <begin_vertex>',`
        #include <begin_vertex>
        float wave=sin(position.x*2.7+position.z*.35+breeze*2.9+uv.y*.9);
        transformed.z+=wave*.163*uv.y;
        transformed.y+=wave*.046*uv.y;
      `);
    };
    if(material===mats.tile||material===mats.wall)mat.onBeforeCompile=s=>{
      s.uniforms.wetness=wetness;
      s.vertexShader='varying float facadeHeight;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nfacadeHeight=position.y;');
      s.fragmentShader='uniform float wetness;varying float facadeHeight;\n'+s.fragmentShader.replace('#include <roughnessmap_fragment>',`
        #include <roughnessmap_fragment>
        roughnessFactor*=1.0-.45*wetness;
        diffuseColor.rgb*=1.0-.15*wetness;
        float stains=1.0-smoothstep(.32,1.32,facadeHeight+.22*sin(vMapUv.x*59.0));
        diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.37,.72,.49),stains*.68);
      `);
    };
    batches.push(()=>{
      const geo=new THREE.BufferGeometry();
      for(const [key,array,size] of [['position',xyz,3],['color',col,3],['uv',uv,2]])
        geo.setAttribute(key,new THREE.Float32BufferAttribute(array,size));
      geo.setIndex(indices);geo.computeVertexNormals();
      const mesh=new THREE.Mesh(geo,mat);mesh.receiveShadow=mesh.castShadow=true;group.add(mesh);
    });
    return (c,a,b,d,e,u0=0,v0=0,u1=1,v1=1)=>{
      const start=xyz.length/3,tone=new THREE.Color(c);
      for(const p of [a,b,d,e]){xyz.push(...toWorld(...p).toArray());col.push(...tone.toArray());}
      uv.push(u0,v0,u1,v0,u1,v1,u0,v1);
      indices.push(start,start+1,start+2,start,start+2,start+3);
    }
  }
  const cube=new THREE.BoxGeometry();
  const box=batch(cube,mats.flat),beam=batch(cube,mats.wood),lit=batch(cube,mats.window,false);
  const rod=batch(new THREE.CylinderGeometry(.5,.5,1,9),mats.wood);
  const dot=batch(new THREE.SphereGeometry(.5,8,5),mats.flat,false);
  const pot=batch(new THREE.CylinderGeometry(.5,.325,1,12),mats.flat);
  const wall=tiles(mats.wall),shingle=tiles(mats.tile),panel=tiles(mats.flat),linen=tiles(mats.flat,true);
  const vertical=(mat,c,x,y,z,w,h,repeat=.27)=>mat(c,[x-w/2,y-h/2,z],[x+w/2,y-h/2,z],[x+w/2,y+h/2,z],[x-w/2,y+h/2,z],0,0,w*repeat,h*repeat);
  const hanging=[];
  // A shallow ceramic disk and a small four-sided boss at each tile end.
  // Their underside is buried in the eaves, so it needs no end cap.
  const rim=batch(new THREE.CircleGeometry(.5,8),mats.flat,false);
  const boss=batch(new THREE.CircleGeometry(.5,4),mats.flat,false);
  function bar(c,x,y,z,X,Y,Z,h,d) {
    const dx=X-x,dy=Y-y,dz=Z-z;
    beam(c,(x+X)/2,(y+Y)/2,(z+Z)/2,Math.hypot(dx,dy,dz)+.01,h,d,0,-Math.atan2(dz,dx),Math.atan2(dy,Math.hypot(dx,dz)));
  }
  function roof(w,d,h,accent,near,rise=2.06){
    const {span,depth,y}=eavesProfile(w,d,h,near,rise);
    const columns=near?18:4, rows=near?9:3;
    for (const s of [-1,1]) {
      for(let i=0;i<columns;i++){
        const x=span*(2*i/columns-1), X=x+2*span/columns;
        for(let j=0;j<rows;j++){
          const z=s*depth*j/rows, Z=s*depth*(j+1)/rows;
          shingle(accent,[x,y(x,z),z],[X,y(X,z),z],[X,y(X,Z),Z],[x,y(x,Z),Z],x/.99,abs(z)/1.94,X/.99,abs(Z)/1.94);
        }
        const f=s*depth;
        bar(wood,x,y(x,f)-.095,f-.05*s,X,y(X,f)-.095,f-.05*s,.174,.167);
        if(near) {
          bar(ink,x,y(x,f)-.195,f-.077*s,X,y(X,f)-.195,f-.077*s,.066,.118);
          bar(cream,x,y(x,f)-.16,f+.027*s,X,y(X,f)-.16,f+.027*s,.033,.024);
        }
      }
      if(near){
        const n=Math.round(2*span/.129);
        for(let i=0;i<n;i++){
          const x=(i+.5)*2*span/n-span;
          const facing=s>0?0:pi,level=y(x,s*depth)-.046;
          rim(clay,x,level,s*(depth+.046),.119,.117,1,0,facing);
          boss(0xf5a675,x,level,s*(depth+.052),.063,.063,1,0,facing);
        }
      }
      for(let j=-rows;j<rows;j++){
        const z=depth*j/rows,Z=depth*(j+1)/rows;
        const x=s*(span-.13), Y=y(x,z),H=y(x,Z);
        wall(0xeee7dc,[x,h-.36,z],[x,h-.36,Z],[x,H,Z],[x,Y,z],z*.28,0,Z*.28,(Y+.4-h)*.28);
        bar(cream,x,Y+.013,z,x,H+.013,Z,.157,.172);
        if (near) bar(ink,x+s*.065,Y-.125,z,x+s*.065,H-.125,Z,.085,.104);
      }
    }
    // The raised, split ends of a Minnan swallowtail ridge.
    const cap=x=>h+rise+.07+.84*pow(abs(x)/(span+.12),9);
    for(let i=0;i<columns;i++){
      const x=(span+.12)*(2*i/columns-1), X=x+2*(span+.12)/columns;
      const Y=cap(x), H=cap(X);
      for(const s of [-1,1]){
        panel(ink,[x,h+rise-.04,s*.092],[X,h+rise-.04,s*.092],[X,H,s*.092],[x,Y,s*.092]);
        if(near) bar(clay,x,Y-.015,s*.086,X,H-.015,s*.086,.048,.12);
      }
      bar(cream,x,Y+.064,0,X,H+.064,0,.113,.245);
    }
    return (x,v)=>y(x,v)+.038;
  }
  function plaque(text,x,y,z,w,h,hung,color){
    const map=surface(256,(c,n)=>{
      c.fillStyle='#'+color.toString(16).padStart(6,'0'); c.fillRect(0,0,n,n);
      c.strokeStyle='#e9c089'; c.lineWidth=4;
      c.strokeRect(6,8,244,240);c.strokeRect(11,16,234,224);
      c.translate(128,128); c.scale(1,w/h);
      c.fillStyle='#ffe4aa';c.textAlign='center';c.textBaseline='middle';
      c.font='bold '+(hung?138:Math.floor(204/text.length))+'px KaiTi,STKaiti,SimSun,serif';
      c.fillText(text,0,3); c.fillStyle='#df693b';c.fillRect(101,1,10,12);
      c.resetTransform(); mats.grain(c,n,21);
    });
    const mat=new THREE.MeshStandardMaterial({map,emissiveMap:map,emissive:0x735334});
    // Two outward-facing sheets keep the written character legible on both sides.
    const p=new THREE.Mesh(hung?new THREE.BoxGeometry(w,h,.008):new THREE.PlaneGeometry(w,h),mat);
    p.position.copy(toWorld(x,y,z));
    p.rotation.y=frame.rotation.y+(hung?pi/2:0);
    group.add(p);
    if(hung) {
      beam(wood,x,y+h*.5+.069,z-.35,.09,.095,w+.84);
      beam(brass,x,y-h*.5,z,.068,.052,w+.072);
      hanging.push([p,rand()*tau]);
    } else beam(dark,x,y,z-.067,w+.1,h+.095,.12);
  }

  // A common rig for lantern tassels, paper, gold rails and halo.
  const glow=surface(96,(c,n)=>{
    const g=c.createRadialGradient(48,48,0,48,48,48);
    g.addColorStop(0,'#ffcc84');g.addColorStop(.16,'#ff9229ac');g.addColorStop(.45,'#ff5e1542');g.addColorStop(1,'#fc651800');
    c.fillStyle=g;c.fillRect(0,0,n,n);
  });
  const lanternMap=surface(256,(c,n)=>{
    const g=c.createRadialGradient(128,112,2,128,120,152);
    g.addColorStop(0,'#ffe18b');g.addColorStop(.6,'#ff8126');g.addColorStop(1,'#cd2509');
    c.fillStyle=g;c.fillRect(0,0,n,n);
    for(let i=0;i<32;i++){
      c.fillStyle='#9d140252';c.fillRect(0,8*i,n,1.8);
      if(i%3===0)c.fillRect(i*8,0,1.5,n);
    }
    mats.grain(c,n,11);
  });
  const spots=[];
  function lantern(x,y,z,lower){
    const point=toWorld(x,y,z);
    if(Math.abs(point.x)<4.9&&[23,11,-1.45,-7].some(k=>Math.abs(point.z-k)<.8))return;
    spots.push(point);
    if(lower) lamps.push({x:point.x,y:point.y-.51,z:point.z});
  }
  function animateLanterns(){
    const stamp=new THREE.Object3D(), pivot=new THREE.Object3D();
    const parts=[];
    function add(geo,mat,rows){
      const mesh=new THREE.InstancedMesh(geo,mat,rows.length*spots.length);
      group.add(mesh);
      mesh.frustumCulled=false;
      parts.push({mesh,matrices:rows.map(([y,w,h])=>{
        stamp.position.set(0,y,0);stamp.scale.set(w,h,w);stamp.updateMatrix();return stamp.matrix.clone();
      })});
    }
    add(new THREE.SphereGeometry(.5,14,10),new THREE.MeshBasicMaterial({map:lanternMap,toneMapped:false}),[[-.51,.464,.565]]);
    add(new THREE.CylinderGeometry(.5,.5,1,8),new THREE.MeshStandardMaterial({color:0x8f2313,emissive:0x4f180e}),
      [[-.134,.017,.268],[-.256,.253,.094],[-.768,.245,.084],[-.951,.038,.294]]);
    add(new THREE.CylinderGeometry(.5,.5,1,9),new THREE.MeshBasicMaterial({color:0xffbe5c,toneMapped:false}),
      [[-.257,.27,.022],[-.753,.263,.02],[-.824,.105,.061]]);
    const spot=new THREE.MeshBasicMaterial({map:glow,blending:THREE.AdditiveBlending,transparent:true,opacity:.77,toneMapped:false,depthWrite:false});
    spot.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace('#include <project_vertex>',`
      vec4 mvPosition=modelViewMatrix*instanceMatrix*vec4(0.,0.,0.,1.);
      mvPosition.xyz+=vec3(position.xy,.256);
      gl_Position=projectionMatrix*mvPosition;
    `)};
    add(new THREE.PlaneGeometry(2.45,2.45),spot,[[-.51,1,1]]);
    const temp=new THREE.Matrix4();
    return (time,weather={})=>{
      const {day=0,night=0,rain=0}=weather;
      breeze.value=time;wetness.value=rain;
      spot.opacity=.73+.16*night-.58*day;
      mats.window.color.setScalar(1+.176*night-.324*day);
      parts[0].mesh.material.color.setScalar(1+.34*night-.49*day);
      for(let i=0;i<spots.length;i++){
        const p=spots[i];
        pivot.position.copy(p);
        pivot.rotation.set(.128*sin(time*1.77+p.z*.38)+.035*cos(3.51*time+i),0,.071*cos(time*2.04+i));
        pivot.updateMatrix();
        for(const {mesh,matrices} of parts) for(let k=0;k<matrices.length;k++)
          mesh.setMatrixAt(i*matrices.length+k,temp.multiplyMatrices(pivot.matrix,matrices[k]));
      }
      for(const part of parts) part.mesh.instanceMatrix.needsUpdate=true;
      for(const [p,a] of hanging)p.rotation.x=.037*sin(2*time+a);
    }
  }
  function lattice(x,y,z,w,h,shade){
    lit(shade,x,y,z,w,h,.052);
    for(const s of [-1,1]){
      beam(wood,x+s*w*.5,y,z+.028,.082,h+.09,.1);
      beam(wood,x,y+s*h*.5,z+.028,w,.085,.1);
      beam(dark,x,y+s*h*.31,z+.045,w,.056,.087);
    }
    for(let i=-3;i<=3;i++)beam(dark,x+i*w*.125,y,z+.049,.028,h,.056);
    for(const i of [-1,0,1]) beam(wood,x,y+i*h*.185,z+.059,w,.037,.052);
    for(const s of [-1,1])for(const j of [-1,1])
      beam(red,x+j*w*.23,y+s*h*.409,z+.062,.16,.16,.059,0,0,pi/4);
  }
  function merchant(x,z,w,wares){
    beam(dark,x,.63,z,w,.82,.62);
    beam(wood,x,1.071,z,w+.08,.086,.68);
    for(let k=0;k<9;k++)beam(wood,x+(k-4)*w/9,.635,z+.317,w/9-.009,.75,.046);
    for(let k=-2;k<=2;k++){
      const u=x+k*w*.174;
      const h=.185+rand()*.23;
      const m=pick([0x607870,0xdaaf73,0xd2caa4,0x3e5448,0x82422b]);
      if(wares) {
        dot(m,u,1.109+.5*h,z,.91*h,h,.91*h);
        pot(m,u,1.11+h,z,h*.416,h*.256,h*.416);
        pot(brass,u,1.124+h*1.09,z,h*.526,.042,h*.526);
        rod(m,u,1.132,z,h*.54,.053,h*.54);
      } else {
        pot(0xaa632f,u,1.183,z,.38,.162,.38);
        for(let i=0;i<7;i++)
          dot(pick([0xe58319,0xffb13e,0xb12f1d]),u+.108*sin(i),1.269+(i===6?.083:0),z+.116*cos(i),.124,.123,.122);
      }
    }
  }
  function shop(side,z,w,stories,title,symbol,color){
    const retreat=z<-3?1.02:0;
    const x=side*(9+retreat),d=8,f=4;
    const h=stories===1?3.66:6.55;
    locate(x,z,-side*pi/2);
    const top=roof(w,d,h,pick([0xffce9d,0xf4be99,0xceae8e,0x706961]),true);
    buildings.push({x,z,w:d,d:w,h,top:(X,Z)=>top(side*(Z-z),-side*(X-x))});
    box(0x753629,0,h*.5-.17,0,w-.075,h-.25,d-.04);
    for(const s of [-1,1]){
      const edge=s*(w/2-.013);
      vertical(wall,0xffffff,0,h*.5,s*f,w-.019,h);
      wall(0xffebe0,[edge,0,-4],[edge,0,4],[edge,h,4],[edge,h,-4],0,0,1.98,h*.26);
      box(stone,0,.11,s*f,w,.22,.74);
      box(cream,0,.235,s*f,w,.041,.64);
      beam(dark,0,h-.39,s*f,w,.36,.3);
      beam(brass,0,h-.62,s*f,w,.047,.31);
      for(let i=0;i<Math.floor(w/.21);i++){
        const a=(i+.5)*w/Math.floor(w/.21)-w/2;
        beam(wood,a,h-.178,s*(f+.319),.09,.113,.845);
      }
    }
    const span=(w-.585)/3;
    // Back lanes have their own service doors and small paper windows.
    for(const side of [-1,1]){
      const x=span*side;
      beam(wood,.349*side,1.36,-f-.032,.686,2.376,.121);
      dot(brass,.098*side,1.319,-f-.121,.126,.126,.057);
      lit(0x9b623c,x,1.71,-f-.055,1.384,1.36,.068);
      for(let j=-3;j<=3;j++)beam(wood,x+.221*j,1.71,-f-.098,.042,1.41,.073);
      for(const t of [-1,1])beam(ink,x,1.71+t*.681,-f-.111,1.593,.092,.118);
      if(stories===2)beam(cream,x,4.7,-f-.028,1.591,.99,.076);
    }
    beam(cream,0,2.584,-f-.06,1.693,.145,.357);
    if(z>0)lantern(-1,3.05,-f-.383,true);
    if(stories===2){
      beam(wood,0,3.34,f+.39,w,.25,1.21);
      beam(ink,0,3.284,f+.944,w,.17,.19);
      for(let i=0;i<32;i++)beam(wood,w*((i+.5)/32-.5),3.8,f+.99,.06,.79,.07);
      beam(red,0,4.221,f+.99,w,.085,.119);
      beam(brass,0,4.256,f+.966,w,.024,.155);
      for(let i=-1;i<=1;i++)for(const s of [-1,1])
        lattice((i+s*.23)*span,4.96,f+.045,span*.435,1.744,rand()<.2?0x563436:0xcf954e);
    }
    for(let i=0;i<4;i++){
      const u=(i-1.5)*span;
      box(stone,u,.425,f+.201,.367,.38,.432);
      rod(cream,u,.623,f+.201,.352,.076,.352);
      rod(red,u,1.818,f+.201,.261,2.53,.261);
      for(const j of [-1,1])rod(brass,u,1.8+1.06*j,f+.201,.267,.045,.267);
      for(let k=0;k<3;k++)box(k%2?red:dark,u,2.898+k*.122,f+.2,.318+.15*k,.128,.397+k*.18);
      if(stories===2)rod(red,u,4.8,f+.284,.241,2.94,.241);
      if(i===0||i===3)lantern(u,3.086,f+.69,true);
    }
    beam(wood,0,3.003,f+.22,w,.271,.425);
    for(const s of [-1,1]){
      beam(brass,0,3.002+s*.115,f+.436,w,.021,.04);
      const c=pick([0xffd596,0xffcc73,0xb79979,0xdb9974]);
      for(const j of [-1,1]) {
        lattice((s+j*.23)*span,1.854,f+.03,span*.425,1.71,c);
        if(s<0)continue;
        const u=j*span*.205;
        for(let k=-2;k<=2;k++)beam(k%2?red:wood,u+k*span*.0765,1.475,4.03,span*.074,2.39,.092);
        box(ink,u,1.471,f+.089,span*.316,2.21,.034);
        lattice(u,1.934,f+.124,span*.304,1.18,0x866142);
        box(wood,u,.859,f+.12,span*.262,.608,.052);
        dot(brass,u*.305,1.224,f+.162,.093,.102,.076);
      }
      if(stories===2)lantern(span*s,6.091,4.69,false);
    }
    plaque(title,0,2.861,f+.534,span*1.05,.621,false,ink);
    const a=(side>0?1:-1)*span*1.164;
    if(z>-1) plaque(symbol,a,stories===1?2.39:3.36,4.834,.67,1.49,true,color);
    merchant(span*(z>8?-1:1),4.39,span*.78,'瓷酒玉香茶'.includes(symbol));
    if(stories===2){
      for(const s of [-1,1]) {
        const u=s*span, g=span*.5;
        panel(color,[u-g,3.33,4.29],[u+g,3.33,4.29],[u+g,2.778,5.16],[u-g,2.778,5.16]);
        beam(brass,u,2.766,5.16,g*2,.034,.043);
        for(let k=0;k<6;k++) {
          const xc=u+g*((k+.5)/3-1);
          box(color,xc,2.663,5.16,g*.325,.21,.024);
          box(brass,xc,2.583,5.18,g*.324,.018,.014);
        }
      }
    }
  }
  for(const item of stalls)shop(...item);
  paintCourtyards({locate,wall,vertical,shingle,panel,beam,box,rod,pot,dot,
    lattice,roof,bar,lantern,plaque,rand,pick,linen});
  function backdrop(x,z,yaw,w,d,h,close=false) {
    locate(x,z,yaw);
    box(pick([0x9d5036,0xc59772,0x7e432e]),0,h*.5,0,w,h,d);
    roof(w,d,h,pick([0xc98565,0x686662,0xcfc0ac]),false);
    if(close){
      vertical(wall,pick([0xffeee3,0xe7d9c5,0xe7cda6]),0,h*.5,d/2+.011,w,h);
      box(stone,0,.253,d/2,w,.505,.136);
      doorFront(w,d,h);
    }
    for(let i=-1;i<=1;i++){
      const u=i*w*.303;
      if(close&&h>5.98)lattice(u,h-1.73,d*.5+.05,w*.235,1.83,0x9a6549);
      else if(!close||h>5.2)lit(rand()>.56?0xbd8245:0x382321,u,h-1.6,d*.5,w*.197,1.52,.088);
    }
    beam(dark,0,h-.322,d/2,w,.412,.253);
  }
  function doorFront(w,d,h){
    const f=d/2+.091;
    for(const t of [-1,1]){
      beam(wood,t*.519,1.3,f,.99,2.47,.132);
      beam(cream,t*1.133,1.416,f,.18,2.798,.185);
      dot(brass,t*.202,1.302,f+.079,.135,.138,.066);
      beam(ink,t*w*.326,1.669,f,w*.223,1.46,.126);
      lit(pick([0x6e4135,0xbc8044,0xf1bc6a]),t*w*.326,1.669,f+.059,w*.197,1.284,.057);
      for(let n=-2;n<=2;n++)beam(wood,t*w*.326+n*.249,1.646,f+.086,.048,1.391,.058);
    }
    beam(wood,0,2.81,f,2.612,.175,.395);
    if(h>5.24)beam(cream,0,3.212,f,w,.111,.327);
    if(rand()<.52)lantern(1.55,3.083,f+.114,true);
  }
  for(const s of [-1,1]){
    for(let i=0;i<11;i++){
      const z=9.5*i-12;
      backdrop(s*36.83,z,-s*pi/2,9.443,8.25,4.17+rand()*3.48,true);
      backdrop(s*45.56,z-2,-s*pi/2,9.54,8.64,6.9+rand()*4.36);
    }
  }
  for(let i=-4;i<=4;i++)backdrop(i*9.36,90.86,pi,9.282,8.49,4.76+rand()*3.27,true);
  for(let i=-5;i<=5;i++)backdrop(i*9+2.4,99.79,pi,9.022,8.88,8.56+rand()*4.3);
  const update=animateLanterns();
  for(const build of batches) build();
  update(0);
  group.name='刺桐长街';
  scene.add(group);
  return {buildings,lamps,update};
}
