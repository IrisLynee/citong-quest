import * as T from 'three';
import {precipitation,disc} from './weather.mjs';

let seed=384;
function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
function tex(canvas,srgb=true){
  const t=new T.CanvasTexture(canvas);
  if(srgb)t.colorSpace=T.SRGBColorSpace;
  t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=4;return t;
}
function ctx(n){
  const c=document.createElement('canvas');c.height=c.width=n;
  return c.getContext('2d',{willReadFrequently:true});
}
function noise(n){
  const c=ctx(n);
  for(let m=8;m<=n;m*=2){
    const a=ctx(m),im=a.createImageData(m,m),d=im.data;
    for(let i=0;i<d.length;i+=4){
      d[i]=d[i+1]=d[i+2]=Math.floor(rand()*256);d[i+3]=255;
    }
    a.putImageData(im,0,0);
    c.globalAlpha=m===8?1:.32;
    for(const x of [-1,0,1])for(const y of [-1,0,1])
      c.drawImage(a.canvas,(x-.5/m)*n,(y-.5/m)*n,n,n);
  }
  return c.canvas;
}
export function skies(scene){
  scene.background=new T.Color(0xe7a680);
  scene.fog=new T.FogExp2(0xe1b397,.0178);
  const hemi=new T.HemisphereLight(0xc2d8ff,0xf6b58e,1.35);
  const sun=new T.DirectionalLight(0xffbe78,3.35);
  sun.position.set(34,23,-100);
  sun.target.position.set(0,0,2);
  sun.castShadow=true;
  Object.assign(sun.shadow.camera,{left:-31,right:31,top:24,bottom:-21,near:22,far:193});
  sun.shadow.mapSize.set(2048,1536);sun.shadow.bias=-.00022;sun.shadow.normalBias=.031;
  sun.shadow.camera.updateProjectionMatrix();
  const fill=new T.DirectionalLight(0xb9ccea,.63);fill.position.set(-23,19,12);
  scene.add(hemi,sun,sun.target,fill);
  const weatherFX=precipitation(scene),direction=new T.Vector3();
  const u={cloud:{value:tex(noise(512),false)},clock:{value:0},day:{value:0},night:{value:0},
    rain:{value:0},sun:{value:direction}};
  const mat=new T.ShaderMaterial({uniforms:u,
    side:T.BackSide,depthWrite:false,toneMapped:false,
    vertexShader:`varying vec3 ray;
    void main(){ray=position; gl_Position=(projectionMatrix*viewMatrix*vec4(cameraPosition+position,1.)).xyww;}`,
    fragmentShader:`
    varying vec3 ray;uniform sampler2D cloud;uniform float clock,day,night,rain;uniform vec3 sun;
    float field(vec2 p){return texture2D(cloud,p).x;}
    float hash(vec2 p){
      vec3 q=fract(vec3(p.xyx)*.1031);
      q+=dot(q,q.yzx+33.33);
      return fract((q.x+q.y)*q.z);
    }
    float stars(vec3 v){
      vec2 p=v.xz/(max(0.,v.y)+1.)*118.;
      vec2 key=floor(p);
      float l=hash(key);
      vec2 off=vec2(hash(key+73.),hash(key+2.5))*.61+.195;
      float d=length(fract(p)-off);
      float flare=1.-smoothstep(.01,.115,d);
      return step(.955,l)*flare*(.6+.4*sin(clock*1.7+key.x+key.y))*smoothstep(.04,.29,v.y);
    }
    void main(){
      vec3 v=normalize(ray);
      float y=max(.001,v.y),s=length(v-sun),align=max(0.,dot(v,sun));
      float h=pow(min(1.,y*1.3),.7);
      float dusk=max(0.,1.-day-night);
      vec3 horizon=mix(vec3(.92,.51,.43),vec3(1.,.69,.37),align*align);
      horizon=dusk*horizon+day*vec3(.633,.827,.97)+night*vec3(.049,.097,.185);
      vec3 high=dusk*vec3(.067,.15,.26)+day*vec3(.052,.27,.62)+night*vec3(.003,.009,.04);
      vec3 sky=mix(horizon,high,smoothstep(.075,.97,h));
      vec2 p=v.xz*vec2(.15,.33)/(y+.085)+vec2(clock*.0018,0.);
      float clouds=field(p+field(p*.49)*.025)*.67+field(p*2.1)*.24+field(p*5.)*.09;
      float density=smoothstep(.455-rain*.092,.637,clouds)*smoothstep(.012,.22,y);
      vec3 tint=mix(vec3(.98,.57,.34),vec3(.228,.16,.24),smoothstep(.17,.61,y+.23*(clouds-.42)));
      tint=tint*dusk+day*mix(vec3(.64,.77,.86),vec3(1.,.99,.93),clouds)+night*vec3(.052,.099,.184);
      float flood=exp(-s*5.5),halo=exp(-s*18.);
      vec3 glow=dusk*vec3(.7,.336,.119)+day*vec3(.7,.68,.62)+night*vec3(.055,.117,.24);
      sky+=glow*flood;
      if(night>.01)sky+=stars(v)*night*(1.-rain)*vec3(.54,.76,1.);
      sky=mix(sky,tint+flood*glow*.38,density*(.8-.27*night));
      sky+=halo*(dusk*vec3(.53,.47,.23)+day*vec3(.95)+night*vec3(.23,.33,.48));
      float disc=1.-smoothstep(.032,.034,s);
      vec3 body=mix(vec3(1.,.93,.65),vec3(.8,.92,1.),night+day);
      if(night>.01&&s<.04)body*=1.-night*(.08+.25*smoothstep(.43,.61,field((v.xy-sun.xy)*3.)));
      sky+=body*disc*(1.-.32*density);
      vec3 mist=dusk*vec3(.67,.42,.30)+day*vec3(.58,.78,.91)+night*vec3(.044,.082,.15);
      vec3 overcast=mix(vec3(.19,.265,.36),vec3(.024,.051,.102),night);
      sky=mix(sky,overcast*(.63+clouds*.57),rain*(.56+.28*density));
      sky=mix(mix(mist,overcast,rain*.57),sky,smoothstep(-.06,.04,v.y));
      gl_FragColor=vec4(sky,1.);
      #include <colorspace_fragment>
    }`});
  const dome=new T.Mesh(new T.SphereGeometry(200,40,26),mat);
  dome.frustumCulled=false;dome.renderOrder=11;scene.add(dome);
  // Keep the fill light cool after nightfall so warm pools of lantern light
  // separate from the blue-grey stone and the character stays legible.
  const palette=(dusk,noon,moon,wet)=>{
    const a=new T.Color(dusk),b=new T.Color(noon),c=new T.Color(moon),d=new T.Color(wet);
    return (out,x,y,z)=>out.setRGB(
      a.r*(1-x-y)+b.r*x+c.r*y,
      a.g*(1-x-y)+b.g*x+c.g*y,
      a.b*(1-x-y)+b.b*x+c.b*y
    ).lerp(d,z);
  };
  const haze=palette(0xe1b397,0xc2deef,0x3a5375,0x324969);
  const top=palette(0xc2d8ff,0xd3ecff,0x93b9ec,0x86abd4);
  const ground=palette(0xf6b58e,0xe6cfac,0x936d6a,0x635c6b);
  const key=palette(0xffbe78,0xfff1cc,0xa0d9ff,0xafd8fb);
  const bounce=palette(0xb9ccea,0xddebff,0x7eaeef,0x8aa8ca);
  return (time,weather={})=>{
    const {day=0,night=0,rain=0,player}=weather;
    u.clock.value=time;u.day.value=day;u.night.value=night;u.rain.value=rain;
    weatherFX(time,weather);
    disc(direction,day,night);
    const wet=rain*(.14+.72*night);
    haze(scene.fog.color,day,night,wet);
    scene.fog.density=.0178-.0043*day+.0013*night+.0068*rain;
    scene.background.copy(scene.fog.color);
    top(hemi.color,day,night,wet);
    ground(hemi.groundColor,day,night,wet);
    key(sun.color,day,night,wet);
    bounce(fill.color,day,night,wet);
    hemi.intensity=1.35+.2*day-.45*night;
    sun.intensity=(3.35+.59*day-2.12*night)*(1.-.49*rain);
    fill.intensity=.63+.055*day+.085*night;
    if(player){
      const snap=n=>Math.round(n*2)*.5;
      sun.target.position.set(snap(player.x),4+snap(Math.max(0,player.y-7)*.7),snap(player.z));
    }
    sun.position.copy(sun.target.position).addScaledVector(direction,106);
  };
}

// Pavers are painted once with offset courses, chipped joints and mineral grain.
// Gaps, height and roughness are derived from the same tile edges.
function pavers(){
  const n=1024,c=ctx(n),height=ctx(n),grain=ctx(n);
  grain.drawImage(noise(n),0,0);
  height.fillStyle='#242424';height.fillRect(0,0,n,n);
  c.fillStyle='#302f31';c.fillRect(0,0,n,n);
  for(let j=0;j<16;j++) {
    const y=j*64;let x=-Math.floor(rand()*150);
    const w=[128,128,170.67,204.8][Math.floor(rand()*4)];
    for(let k=0;k<Math.round(n/w);k++){
      let t=80+rand()*30,stroke=1.2+rand()*1.85;
      for(const X of [x,x+n]){
        const gradient=c.createLinearGradient(X,y,X+w,y+64);
        gradient.addColorStop(0,'rgb('+t+','+(t+2)+','+(t+4)+')');
        gradient.addColorStop(1,'rgb('+(t-14)+','+(t-12)+','+(t-8)+')');
        c.fillStyle=gradient; height.fillStyle='rgb(196,196,196)';
        for(const pen of [c,height]){
          pen.beginPath();pen.roundRect(X+stroke*.5,y+stroke*.5,w-stroke,64-stroke,3.5);pen.fill();
          pen.strokeStyle=pen===c?'#b2aaa076':'#868686';pen.lineWidth=1.15;pen.stroke();
        }
      }
      x+=w;
    }
  }
  // Low-pass the same mineral field so slick, shallow puddles span several
  // pavers. The low spots get a smoother normal, dark damp edges and moss
  // only in the mortar seams. No extra surface meshes or texture fetches.
  const low=ctx(42),broad=ctx(n);
  low.drawImage(grain.canvas,0,0,42,42);
  for(const x of [-1,0,1])for(const y of [-1,0,1])
    broad.drawImage(low.canvas,x*n,y*n,n,n);
  const sediment=broad.getImageData(0,0,n,n).data;
  const rgb=c.getImageData(0,0,n,n),bump=height.getImageData(0,0,n,n),rough=grain.getImageData(0,0,n,n);
  for(let i=0;i<rgb.data.length;i+=4){
    const x=rough.data[i]-128, k=rand()-.5;
    const wet=T.MathUtils.smoothstep(128-sediment[i],6,22);
    const seam=bump.data[i]<151;
    const pool=seam?0:wet;
    const v=x*.61+k*31-pool*6;
    for(let m=0;m<3;m++)rgb.data[i+m]+=v;
    if(seam){
      const moss=wet*(.91+k*.5);
      rgb.data[i]-=moss*11;rgb.data[i+1]+=moss*7;rgb.data[i+2]-=moss*16;
      if(k> .32)bump.data[i]-=26;
    }
    bump.data[i]+=(x*.42+k*18)*(1-.72*pool);
    rough.data[i+1]=Math.max(37,Math.min(247,102+x*1.68+k*43-pool*43+(seam?105:0)));
  }
  c.putImageData(rgb,0,0);height.putImageData(bump,0,0);grain.putImageData(rough,0,0);
  const map=tex(c.canvas),bumpMap=tex(height.canvas,false),roughnessMap=tex(grain.canvas,false);
  for(const t of [map,bumpMap,roughnessMap])t.repeat.set(20,140/8.4);
  return {map,bumpMap,roughnessMap,bumpScale:.038};
}

export function stones(scene,renderer){
  const mat=new T.MeshStandardMaterial({...pavers(),roughness:1,metalness:.11});
  const surface=new T.Mesh(new T.PlaneGeometry(168,140),mat);
  surface.rotation.x=-Math.PI/2;surface.position.z=50;surface.receiveShadow=true;scene.add(surface);
  const mirror=new T.WebGLRenderTarget(640,360,{type:T.HalfFloatType});
  const reflection=new T.PerspectiveCamera(), project=new T.Matrix4();
  const u={reflectionMap:{value:mirror.texture},mirrorView:{value:project},amount:{value:0},damp:{value:1},shower:{value:0}};
  mat.onBeforeCompile=s=>{
    Object.assign(s.uniforms,u);
    s.vertexShader='varying vec3 stoneWorld;\n'+s.vertexShader.replace('#include <worldpos_vertex>',
       '#include <worldpos_vertex>\nstoneWorld=(modelMatrix*vec4(transformed,1.)).xyz;');
    s.fragmentShader='uniform sampler2D reflectionMap;uniform mat4 mirrorView;uniform float amount,damp,shower;varying vec3 stoneWorld;\n'+
      s.fragmentShader.replace('#include <opaque_fragment>',`
      vec4 ref=mirrorView*vec4(stoneWorld,1.);
      vec2 uv=ref.xy/max(.001,ref.w)*.5+.5;
      float wet=clamp(damp*(1.-smoothstep(.22,.65,roughnessFactor))+.12*shower,0.,1.);
      vec2 distort=(normal.xy - mat3(viewMatrix)[1].xy)*(.08+.018*shower);
      uv+=distort+sin(stoneWorld.xz*70.)*.0018;
      vec3 sheen=texture2D(reflectionMap,uv).rgb*.56+texture2D(reflectionMap,uv+vec2(.001,.004)).rgb*.22+texture2D(reflectionMap,uv-vec2(.001,.004)).rgb*.22;
      float slope=1.-max(0.,normalize(cameraPosition-stoneWorld).y);
      float mixIn=(.57+.16*shower)*wet*pow(slope,1.85-shower*.29)*amount*smoothstep(.0,.06,min(min(uv.x,uv.y),min(1.-uv.x,1.-uv.y)));
      outgoingLight=mix(outgoingLight*(1.-wet*.20),min(vec3(3.),sheen),mixIn);
      #include <opaque_fragment>`);
  };
  const v=new T.Vector3();
  let last=-1;
  return (camera,time,enabled,{day=0,night=0,rain=0}={})=>{
    u.damp.value=1-day-.33*night+rain*.73;
    u.shower.value=rain;
    mat.roughness=1+.35*day-.067*rain;
    if(!enabled || camera.position.z< -23 || camera.position.y>10 || day>.995&&rain<.01){u.amount.value=0;return;}
    if(time-last<.048 && u.amount.value) return;
    last=time;
    reflection.position.copy(camera.position);reflection.position.y*=-1;
    camera.getWorldDirection(v);v.y*=-1;reflection.lookAt(v.add(reflection.position));
    reflection.projectionMatrix.copy(camera.projectionMatrix);reflection.updateMatrixWorld(true);
    project.multiplyMatrices(reflection.projectionMatrix,reflection.matrixWorldInverse);
    surface.visible=false;
    const before=renderer.shadowMap.autoUpdate;
    renderer.shadowMap.autoUpdate=false;
    try{
      renderer.setRenderTarget(mirror);renderer.render(scene,reflection);
      u.amount.value=1;
    }finally{surface.visible=true;renderer.setRenderTarget(null);renderer.shadowMap.autoUpdate=before}
  };
}

export function pier(scene){
  const box=new T.BoxGeometry(),pole=new T.CylinderGeometry(1,1,1,14);
  const batches=new Map(),dummy=new T.Object3D();
  function part(geo,tint,x,y,z,w,h,d,rx=0,ry=0,rz=0){
    if(!batches.has(geo))batches.set(geo,[]);
    dummy.position.set(x,y,z);dummy.scale.set(w,h,d);dummy.rotation.set(rx,ry,rz);dummy.updateMatrix();
    batches.get(geo).push([dummy.matrix.clone(),new T.Color(tint).multiplyScalar(.78+rand()*.37)]);
  }
  // Granite sea wall with separate capstones, ropes, mooring stakes and bollards.
  for(let k=-46;k<=46;k++){
    part(box,0x73685f,1.6*k,-1.28,-19.79,1.593,2.5,.71);
    part(box,0x9c9280,1.6*k,-.138,-19.78,1.587,.3,.82);
  }
  for(let i=0;i<51;i++){
    const z=-20.19-i*.315;
    part(box,0x765039,.01,-.075,z,6.04+rand()*.1,.147,.302);
    for(const s of [-1,1]){
      part(pole,0x402e24,2.61*s,0,z,.026,.009,.026);
      if(i%10===0){
        part(pole,0x402b1f,2.88*s,-.72,z,.138,2.83,.138);
        for(let r=0;r<5;r++)part(pole,0xb58655,2.88*s,.31+.046*r,z,.156,.044,.156);
        if(i>0)for(let n=0;n<8;n++){
          const f=n/8;
          part(pole,0xb79b6e,2.88*s,.393-.26*Math.sin((f+.0625)*Math.PI),z+(f+.0625)*3.15,.027,.415,.027,Math.PI/2+.26*Math.cos(Math.PI*f));
        }
      }
    }
  }
  for(const side of [-1,1]){
    part(box,0x513523,side*2.62,-.24,-28,.31,.31,16.1);
    for(let k=0;k<13;k++){
      const x=side*(4.2+k*1.48);
      part(pole,0x686052,x,.4,-19.67,.108,.81,.108);
      part(box,0x97877a,x,.8,-19.67,.28,.14,.28);
      if(k<12)for(const h of [.31,.65])part(box,0x553527,x+side*.74,h,-19.67,1.48,.109,.106);
    }
  }
  for(const [geo,data] of batches){
    const mat=new T.MeshStandardMaterial({roughness:.71});
    const mesh=new T.InstancedMesh(geo,mat,data.length);
    data.forEach(([m,c],i)=>{mesh.setMatrixAt(i,m);mesh.setColorAt(i,c)});
    mesh.castShadow=mesh.receiveShadow=true;scene.add(mesh);
  }
}
export function shadow(scene,actor){
  const c=ctx(96),g=c.createRadialGradient(48,48,0,48,48,48);
  g.addColorStop(0,'#1b1114bf');g.addColorStop(.42,'#1c152080');g.addColorStop(1,'#1e181500');
  c.fillStyle=g;c.fillRect(0,0,96,96);
  const shade=new T.Mesh(new T.PlaneGeometry(1.34,1.05),new T.MeshBasicMaterial({map:tex(c.canvas),transparent:true,depthWrite:false}));
  shade.rotation.x=-Math.PI/2;
  scene.add(shade);return ground=>{
    shade.visible=actor.visible;
    shade.position.copy(actor.position);shade.position.y=ground+.022;
    shade.material.opacity=1/(1+Math.abs(actor.position.y-ground)*1.8);
  };
}
