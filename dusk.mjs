import * as THREE from 'three';

// A fixed seed keeps the evening cloud bands in the same place on reload.
function cloudNoise() {
  const data=new Uint8Array(256*256);
  let seed=1279;
  for(let i=0;i<data.length;i++) {
    seed=(Math.imul(1664525,seed)+1013904223)>>>0;
    data[i]=seed>>>24;
  }
  const map=new THREE.DataTexture(data,256,256,THREE.RedFormat);
  map.wrapS=map.wrapT=THREE.RepeatWrapping;
  map.generateMipmaps=true;
  map.minFilter=THREE.LinearMipmapLinearFilter;
  map.magFilter=THREE.LinearFilter;
  map.needsUpdate=true;
  return map;
}

export function addDusk(scene,renderer) {
  renderer.toneMappingExposure=1.01;
  const bounce=new THREE.HemisphereLight(0xc0c4ff,0xffb081,1.24);
  const sun=new THREE.DirectionalLight(0xffa956,2.16);
  sun.position.set(-84,32,30);
  sun.castShadow=true;
  sun.shadow.mapSize.set(2048,2048);
  Object.assign(sun.shadow.camera,{left:-59,right:59,top:44,bottom:-37,near:4,far:180});
  sun.shadow.camera.updateProjectionMatrix();
  sun.shadow.normalBias=.046;
  sun.shadow.bias=-.00018;
  sun.shadow.radius=2;
  scene.add(bounce,sun);

  // Render behind opaque geometry. The sun disc and long street shadows
  // share a direction. No static background image or per-frame cloud baking.
  const material=new THREE.ShaderMaterial({
    side:THREE.BackSide,depthWrite:false,toneMapped:false,
    uniforms:{sunDir:{value:sun.position.clone().normalize()},noiseMap:{value:cloudNoise()}},
    vertexShader:`
      varying vec3 worldRay;
      void main(){
        worldRay=position;
        vec4 p=projectionMatrix*modelViewMatrix*vec4(position,1.);
        gl_Position=p.xyww;
      }`,
    fragmentShader:`
      varying vec3 worldRay;
      uniform vec3 sunDir;
      uniform sampler2D noiseMap;
      void main(){
        vec3 dir=normalize(worldRay);
        float h=dir.y;
        float r=length(dir-sunDir);
        float west=smoothstep(-.7,.95,dot(dir,sunDir));
        vec3 horizon=mix(vec3(.89,.62,.64),vec3(1.,.79,.55),west);
        vec3 rose=mix(vec3(.66,.51,.67),vec3(.97,.56,.48),west);
        vec3 sky=mix(horizon,rose,smoothstep(.01,.36,h));
        sky=mix(sky,vec3(.34,.36,.58),smoothstep(.28,.82,h));
        sky=mix(sky,vec3(.16,.22,.41),smoothstep(.69,1.,h));
        sky=mix(sky,vec3(.32,.26,.34),smoothstep(.0,.34,-h));
        sky+=vec3(.29,.30,.13)*exp(-r*4.);
        sky+=vec3(.14,.26,.25)*exp(-r*15.);
        sky=mix(sky,vec3(1.,.982,.82),1.-smoothstep(.039,.042,r));
        if(h>.0 && h<.93){
          vec2 p=(dir.xz/max(.14,h+.10))*vec2(.031,.012);
          float n=texture2D(noiseMap,p).r*.54+
                  texture2D(noiseMap,p*2.1).r*.24+
                  texture2D(noiseMap,p*4.8).r*.14+
                  texture2D(noiseMap,p*10.).r*.08;
          float mask=smoothstep(.48,.66,n)*smoothstep(.01,.2,h)*(1.-smoothstep(.52,.93,h));
          vec3 rim=mix(vec3(.94,.69,.67),vec3(1.,.84,.55),west);
          vec3 cloud=mix(rim,vec3(.52,.39,.57)+vec3(.21,.09,.0)*west,smoothstep(.56,.84,n));
          sky=mix(sky,cloud,mask*(.47+.23*west)*smoothstep(.025,.19,r));
        }
        gl_FragColor=sRGBTransferEOTF(vec4(sky,1.));
        #include <colorspace_fragment>
      }`,
  });
  const sky=new THREE.Mesh(new THREE.SphereGeometry(155,48,32),material);
  sky.name='泉州 · 晚霞';
  sky.frustumCulled=false;
  sky.renderOrder=999;
  scene.add(sky);
  return sky;
}

// Procedural storefronts batch hundreds of parts by geometry. Match only the
// measured thin window backings and bellies of the existing individual lights.
// Dimensions here are local, before the scene's placement scale or rotation.
function pane(id,w,h,d) {
  if(id==='A04b') return h===1512 && d===106 || h===1403 && d===54;
  if(id==='A05'||id==='A05b') return h===1990 && d===100 || h===1967 && d===149 || d===42 && h>1000;
  if(id==='A06'||id==='A06b'||id==='A07b') return d===77 && h>690 || h===1839 && d===66 || h===1430 && d===107;
  if(id==='A07') return h===790 && d===70 || h===1680 && d===55 || h===1550 && d===100 || h===1880 && d===90;
  if(id==='A08') return w===649 && h===1540 || w===364 && h===490;
  if(id==='A08b') return h===1038 && d===193;
  return false;
}

function gradientTexture(radial) {
  const canvas=document.createElement('canvas');
  canvas.width=canvas.height=96;
  const ctx=canvas.getContext('2d');
  const grad=ctx.createRadialGradient(48,42,0,48,48,radial?48:72);
  const stops=radial ? [[0,'#ffe8a1'],[.18,'#ffb649c7'],[.5,'#ff812952'],[1,'#f45a1100']]
                     : [[0,'#ffefba'],[.45,'#ffcc89'],[.86,'#cf6641'],[1,'#753228']];
  for(const [pos,color] of stops) grad.addColorStop(pos,color);
  ctx.fillStyle=grad;ctx.fillRect(0,0,96,96);
  const map=new THREE.CanvasTexture(canvas);
  map.colorSpace=THREE.SRGBColorSpace;
  return map;
}

export function lightStreet(scene) {
  scene.updateMatrixWorld(true);
  const windows=[],lamps=[],pools=[],halos=[];
  const matrix=new THREE.Matrix4(), pos=new THREE.Vector3();
  for(const group of scene.children) {
    const id=group.name.split(/[. ]/)[0];
    if(!/^A0[4-8][ab]?$/.test(id)) continue;
    group.traverse(part=>{
      if(!part.isInstancedMesh) return;
      const box=part.geometry.type==='BoxGeometry';
      if(!box && part.geometry.type!=='SphereGeometry') return;
      for(let i=0;i<part.count;i++) {
        part.getMatrixAt(i,matrix);
        const m=matrix.elements;
        const w=Math.round(Math.abs(m[0])*1000), h=Math.round(Math.abs(m[5])*1000), d=Math.round(Math.abs(m[10])*1000);
        const pendant=w===390 && h===418 && d===390;
        if(box ? !pane(id,w,h,d) : !pendant && !(w===540 && h===710 && d===540)) continue;
        matrix.premultiply(part.matrixWorld);
        pos.setFromMatrixPosition(matrix);
        if(box) {
          // Vary light by room instead of assigning a uniform colour per facade.
          const phase=Math.sin(3.7*Math.round(pos.x/3)+2.14*Math.round(pos.z/3)+pos.y*.34);
          if(phase<-.83) continue;
          const tint=new THREE.Color(0xffcc89).multiplyScalar(.67+.28*phase);
          windows.push([matrix.clone(),tint]);
        } else {
          lamps.push([matrix.clone(),new THREE.Color(pendant?0xfff4c8:0xff6332)]);
          const x=pos.x, z=pos.z;
          pools.push([new THREE.Matrix4().makeRotationX(-Math.PI/2).setPosition(x,.023,z),null]);
          halos.push([new THREE.Matrix4().makeTranslation(x,pos.y,z),null]);
        }
      }
    });
  }
  // Four instanced batches for the entire district. No per-lantern point lights.
  function batch(name,items,geometry,material) {
    if(!items.length) return;
    const mesh=new THREE.InstancedMesh(geometry,material,items.length);
    mesh.name=name;
    items.forEach(([transform,color],index)=>{
      mesh.setMatrixAt(index,transform);
      if(color) mesh.setColorAt(index,color);
    });
    scene.add(mesh);
  }
  const paper=gradientTexture(false),glow=gradientTexture(true);
  const soft={map:paper,transparent:true,depthWrite:false,toneMapped:false};
  batch('暖窗',windows,new THREE.BoxGeometry(.994,.994,1.076),
    new THREE.MeshBasicMaterial({...soft,opacity:.82}));
  batch('檐灯',lamps,new THREE.SphereGeometry(.506,12,8),
    new THREE.MeshBasicMaterial({...soft,opacity:.85}));
  const spill={...soft,map:glow,blending:THREE.AdditiveBlending};
  batch('石板映灯',pools,new THREE.PlaneGeometry(4.7,4.7),
    new THREE.MeshBasicMaterial({...spill,opacity:.32}));
  const halo=new THREE.MeshBasicMaterial({...spill,opacity:.51});
  halo.onBeforeCompile=shader=>{
    shader.vertexShader=shader.vertexShader.replace('#include <project_vertex>',`
      vec4 mvPosition=modelViewMatrix*instanceMatrix*vec4(0.,0.,0.,1.);
      mvPosition.xyz+=vec3(position.xy,.295);
      gl_Position=projectionMatrix*mvPosition;
    `);
  };
  batch('檐下光晕',halos,new THREE.PlaneGeometry(1.93,1.93),halo);
}
