import * as THREE from 'three';
import {disc} from './weather.mjs';

const V=THREE.Vector3, PI=Math.PI, TAU=PI*2, seaY=-1.1;
const {sin,cos,abs,pow,sqrt}=Math;
let seed=1157;
const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);

// Render only the waterfront into a small mirror, keeping city geometry out
// of the second draw list. Reproject from the last successful update.
function ocean(scene,harbor){
  const target=new THREE.WebGLRenderTarget(640,360,{depthBuffer:true});
  const view=new THREE.PerspectiveCamera(), projection=new THREE.Matrix4();
  const uniforms={t:{value:0},mirror:{value:target.texture},vp:{value:projection},
    noon:{value:0},midnight:{value:0},rain:{value:0},haze:{value:new THREE.Color(0xe1b397)},
    light:{value:new V(.34,.19,-1).normalize()},reflected:{value:0}};
  const surface=new THREE.PlaneGeometry(590,330,165,150);
  surface.rotateX(-PI/2);
  const pos=surface.attributes.position;
  for(let i=0;i<pos.count;i++){
    const x=pos.getX(i),z=pos.getZ(i);
    pos.setXYZ(i,x*(.16+.84*pow(x/295,2)),seaY,-19.65-330*pow((165-z)/330,2));
  }
  const shader=new THREE.ShaderMaterial({
    uniforms,
    vertexShader:`
      varying vec3 wp;
      uniform float t;
      void main(){
        wp=position;
        float h=sin(wp.x*.81+wp.z*.48+t*1.15)*.043+sin(wp.z*1.22-wp.x*.32+t*.96)*.039+
                sin(wp.x*.26-wp.z*2.1-t*1.51)*.025;
        wp.y+=h*(1.-smoothstep(55.,104.,length(wp.xz)));
        gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
      }`,
    fragmentShader:`
      varying vec3 wp;
      uniform float t, reflected,noon,midnight,rain;
      uniform vec3 haze;
      uniform vec3 light;
      uniform mat4 vp;
      uniform sampler2D mirror;
      vec2 ripple(vec2 p){
        vec2 a=vec2(sin(p.y*2.3+t*1.21+p.x+.58*sin(p.x*2.8-t)),
                    sin(p.x*.84-p.y*4.46+.7*sin(p.y*2.64+t)+1.52*t));
        return a+vec2(.8*sin(5.2*p.x+p.y*2.1+t*1.83+a.y),sin(p.y*7.31+t*1.6+a.x));
      }
      void main(){
        vec3 v=normalize(cameraPosition-wp);
        float dist=distance(wp,cameraPosition);
        vec2 p=wp.xz;
        vec2 r=ripple(p*.72)+ripple(p*1.96)*.53+ripple(p*4.92)*.22;
        float dusk=max(0.,1.-noon-midnight);
        if(rain>.01)r+=ripple(p*11.7+vec2(.51*t,-.78*t))*.18*rain;
        vec3 n=normalize(vec3(r.x*.044,1.,r.y*.056));
        vec3 d=reflect(-v,n);
        float edge=pow(1.-clamp(dot(v,n),0.,1.),3.);
        float west=max(0.,dot(normalize(d.xz),normalize(light.xz)));
        vec3 sky=mix(vec3(.32,.32,.42),vec3(.93,.49,.245),pow(west,5.));
        sky=mix(sky,vec3(.20,.23,.35),clamp(d.y*1.3,0.,1.));
        sky=dusk*sky+noon*mix(vec3(.46,.70,.87),vec3(.089,.352,.683),clamp(d.y*1.5,0.,1.))
          +midnight*mix(vec3(.012,.028,.077),vec3(.064,.128,.219),pow(west,5.));
        sky=mix(sky,vec3(.097,.16,.25)*(1.-midnight*.65),rain*.64);
        vec4 coords=vp*vec4(wp,1.);
        vec2 uv=coords.xy/(max(.001,coords.w))*.5+.5+r*vec2(.004,.016);
        vec4 boat=texture2D(mirror,uv);
        float inside=smoothstep(0.,.035,min(min(uv.x,uv.y),min(1.-uv.x,1.-uv.y)));
        float mask=clamp(boat.a*reflected*inside,0.,1.);
        float depth=smoothstep(19.,45.,-wp.z);
        vec3 base=mix(vec3(.022,.172,.173),vec3(.012,.058,.085),depth);
        base*=dusk+noon*vec3(1.43,1.3,1.54)+midnight*vec3(.28,.17,.34);
        base*=.85+.15*sin(.38*wp.z+wp.x*.22+r.y*.5);
        vec3 col=mix(base,mix(sky,boat.rgb,mask),(.24+.65*edge));
        float q=1.-max(0.,dot(d,light));
        float glint=exp(-q*85.)*.34+exp(-q*590.)*2.4+exp(-q*4700.)*4.;
        vec3 glintTint=dusk*vec3(1.,.62,.22)+noon*vec3(1.,.93,.81)+midnight*vec3(.35,.59,.95);
        col+=glintTint*glint*(1.-mask)*(1.-.64*rain);
        float foam=1.-smoothstep(.0,.26,abs(-wp.z-20.03+.065*r.y));
        col+=vec3(.26,.26,.21)*foam*(1.-midnight*.65);
        col=mix(col,sky,.65*smoothstep(70.,185.,dist));
        gl_FragColor=vec4(col,1.);
        #include <tonemapping_fragment>
        gl_FragColor.rgb=mix(gl_FragColor.rgb,haze,smoothstep(61.-rain*36.,184.-rain*81.,dist)*.82);
        #include <colorspace_fragment>
      }`,
  });
  const mesh=new THREE.Mesh(surface,shader);
  mesh.name='海面 · 落日与帆影';scene.add(mesh);
  const mirrorScene=new THREE.Scene();
  const forward=new V(), reflectedCamera=new V();
  let last=-Infinity;
  mesh.onBeforeRender=(renderer,_,camera)=>{
    const elapsed=uniforms.t.value-last;
    if(!camera.isPerspectiveCamera || renderer.getRenderTarget() || (elapsed>=0 && elapsed<.068)) return;
    camera.getWorldDirection(forward);
    if(forward.z>.77 || camera.position.z>11) {uniforms.reflected.value=0;return;}
    last=uniforms.t.value;
    reflectedCamera.copy(camera.position);
    reflectedCamera.y=seaY*2-reflectedCamera.y;
    view.position.copy(reflectedCamera);
    forward.y*=-1;
    view.lookAt(forward.add(reflectedCamera));
    view.projectionMatrix.copy(camera.projectionMatrix);
    view.updateMatrixWorld();
    projection.multiplyMatrices(view.projectionMatrix,view.matrixWorldInverse);
    const clear=renderer.getClearColor(new THREE.Color()),alpha=renderer.getClearAlpha();
    const auto=renderer.shadowMap.autoUpdate;
    try{
      renderer.shadowMap.autoUpdate=false;
      renderer.setRenderTarget(target);renderer.setClearColor(0x000000,0);
      renderer.clear();
      renderer.render(mirrorScene,view);
      uniforms.reflected.value=1;
    }finally{
      renderer.setRenderTarget(null);renderer.setClearColor(clear,alpha);
      renderer.shadowMap.autoUpdate=auto;
    }
  };
  const clones=[];
  // Include the warm lamplight in the planar reflection while leaving
  // sail cloth and timber in the same blue shadows as the night sky.
  const mirrorTint=new THREE.Color(0xa78972),duskTint=mirrorTint.clone(),
    dayTint=new THREE.Color(0xb6c3cf),nightTint=new THREE.Color(0x425584);
  const lightMaterial=new THREE.MeshBasicMaterial({color:0xff8f24});
  for(const ship of harbor.children){
    if(!ship.isMesh)continue;
    const clone=new THREE.Mesh(ship.geometry,new THREE.MeshBasicMaterial({vertexColors:true,
      color:0xa78972,side:THREE.DoubleSide}));
    for(const obj of ship.children){
      if(!obj.isInstancedMesh)continue;
      const bulbs=obj.clone();bulbs.material=lightMaterial;
      bulbs.scale.setScalar(1.02);
      clone.add(bulbs);
    }
    mirrorScene.add(clone);
    clones.push([ship,clone]);
  }
  return (time,{day=0,night=0,rain=0}={})=>{
    uniforms.t.value=time;
    uniforms.noon.value=day;uniforms.midnight.value=night;uniforms.rain.value=rain;
    if(scene.fog)uniforms.haze.value.copy(scene.fog.color);
    disc(uniforms.light.value,day,night);
    mirrorTint.copy(duskTint).lerp(dayTint,day).lerp(nightTint,night);
    for(const [ship,clone] of clones){
      clone.material.color.copy(mirrorTint);
      clone.position.copy(ship.position);
      clone.quaternion.copy(ship.quaternion);
      clone.scale.copy(ship.scale);
    }
  };
}

const rod=new THREE.CylinderGeometry(1,1,1,7,1,true);
const block=new THREE.BoxGeometry();
const up=new V(0,1,0);
const vec=(x,y,z)=>new V(x,y,z);
function batch(){
  const xyz=[],colors=[];
  function tri(a,b,c,tint){
    xyz.push(a.x,a.y,a.z,b.x,b.y,b.z,c.x,c.y,c.z);
    const {r,g,b:blue}=new THREE.Color(tint);
    for(let j=0;j<3;j++)colors.push(r,g,blue);
  }
  function quad(a,b,c,d,color){tri(a,b,c,color);tri(a,c,d,color);}
  function stamp(geometry,center,scale,q,color){
    const p=geometry.attributes.position,ix=geometry.index.array;
    const vertices=[];
    for(let i=0;i<p.count;i++) vertices.push(new V().fromBufferAttribute(p,i).multiply(scale).applyQuaternion(q).add(center));
    for(let i=0;i<ix.length;i+=3)tri(vertices[ix[i]],vertices[ix[i+1]],vertices[ix[i+2]],color);
  }
  function beam(a,b,r,color){
    const d=b.clone().sub(a);
    if(d.lengthSq()<1e-7)return;
    stamp(rod,a.clone().lerp(b,.5),vec(r,d.length(),r),new THREE.Quaternion().setFromUnitVectors(up,d.normalize()),color);
  }
  function box(x,y,z,w,h,d,color){
    stamp(block,vec(x,y,z),vec(w,h,d),new THREE.Quaternion(),color);
  }
  function finish(name,lit=true){
    const g=new THREE.BufferGeometry();
    g.setAttribute('position',new THREE.Float32BufferAttribute(xyz,3));
    g.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));
    g.computeVertexNormals();
    const opts={vertexColors:true,side:THREE.DoubleSide};
    const obj=new THREE.Mesh(g,lit?new THREE.MeshStandardMaterial({...opts,roughness:.91}):new THREE.MeshBasicMaterial(opts));
    obj.name=name;
    return obj;
  }
  return {tri,quad,beam,box,finish};
}

// The hull runs from the square stern (-Z) to the high narrow bow (+Z).
const oak=0x76412b, dark=0x321e1b, cable=0x40271b, brass=0xc38a42;
const lacquer=0x932d1a, black=0x271a19;
const variety=(color,depth=.22)=>new THREE.Color(color).multiplyScalar(1-depth*random());
function junk(tier,silk){
  const {tri,quad,beam,box,finish}=batch();
  const lamps=[];
  const near=tier===0, far=tier>=2;
  const stations=near?32:far?14:20;
  const levels=near?13:7;
  function rail(x,u,h=1){
    const tip=pow(Math.max(0,u),3);
    const stern=pow(Math.max(0,-u),3);
    const breadth=3.1-2.96*tip-1.08*stern;
    return vec(x*breadth*(.22+.78*pow(h,.6)), -1.02+h*(2.74+.97*tip+1.22*stern),u*(8.44+.87*h));
  }
  for(let i=0;i<stations;i++){
    const u=i*2/stations-1,v=(i+1)*2/stations-1;
    const a=rail(-1,u),b=rail(1,u),c=rail(1,v),d=rail(-1,v);
    quad(a,b,c,d,variety(0xa5764d,.14));
    if(!far) beam(a,b,.018,dark);
    for(const side of [-1,1]){
      const p=rail(side,u),q=rail(side,v);
      for(let k=0;k<levels;k++){
        const lo=k/levels,hi=(k+1)/levels;
        const tint=k===levels-1?lacquer:k===levels-2?0x34221c:k===levels-3?0xb87a3c:
          lo<.27?0x281818:k%2?0x60321f:oak;
        const p0=rail(side,u,lo),p1=rail(side,v,lo);
        quad(p0,p1,rail(side,v,hi),rail(side,u,hi),variety(tint,.25));
        if(near && k>3)beam(p0,p1,.012,dark);
      }
      const hi=p.clone().add(vec(0,.75,0)),hj=q.clone().add(vec(0,.75,0));
      beam(p,q,.11,black);beam(hi,hj,.075,oak);
      if(!far){
        const sill=p.clone().add(vec(0,.32,0)), lintel=q.clone().add(vec(0,.32,0));
        beam(sill,lintel,.038,brass);
        if(i%2===0)beam(rail(side,u,.35),p,.068,dark);
        if(near && i%3===0)beam(p,hj,.038,oak);
      }
      if(!far || i%2===0)beam(p,hi,.071,dark);
      if(near && i%2===0)beam(hi,hi.clone().add(vec(0,.105,0)),.085,brass);
    }
  }
  for(const end of [-1,1]) {
    for(let i=0;i<levels;i++) {
      const u=i/levels,v=(i+1)/levels;
      quad(rail(-1,end,u),rail(1,end,u),rail(1,end,v),rail(-1,end,v),i%2?dark:oak);
    }
    beam(rail(-1,end),rail(1,end),.12,brass);
  }
  // Stem, carved eye and side ornaments.
  beam(vec(0,-.37,8.7),vec(0,3.75,9.58),.172,black);
  beam(vec(0,2.34,8.42),vec(0,4.22,11.4),.11,oak);
  for(const s of [-1,1]) {
    const dir=vec(s*.78,0,.73);
    const iris=rail(s,.859,.812).add(dir.clone().multiplyScalar(.02));
    const plate=(r,z,clr)=>beam(iris.clone().addScaledVector(dir,z),iris.clone().addScaledVector(dir,z+.062),r,clr);
    // Rounded medallion discs use a short filled cylinder.
    for(const [r,z,clr] of [[.395,0,dark],[.333,.056,brass],[.305,.108,0xffebbe],[.182,.16,black],[.069,.212,0xffffcd]]){
      plate(r,z,clr);
      const center=iris.clone().addScaledVector(dir,z+.062);
      const h=vec(.73,0,-s*.78).normalize();
      const ring=k=>center.clone().addScaledVector(h,cos(k*TAU/16)*r).addScaledVector(up,sin(k*TAU/16)*r);
      for(let k=0;k<16;k++)tri(center,ring(k),ring(k+1),clr);
    }
    beam(vec(0,4.21,11.4),rail(s,.65),.028,cable);
    if(!far)for(let k=0;k<5;k++){
      const i=k*.053+.53;
      beam(rail(s,i,.87).add(vec(s*.04,0,0)),rail(s,i+.045,.73).add(vec(s*.04,0,0)),.043,brass);
    }
  }
  // Transom, steering oar and aft wheelhouse.
  beam(vec(.3,-.63,-10.1),vec(.3,4,-9.14),.123,oak);
  box(.3,.53,-9.964,.28,2.81,1.01,dark);
  beam(vec(.3,3.82,-9.17),vec(.3,3.95,-7.22),.1,oak);
  box(0,2.49,-6.33,4.64,.21,4.59,dark);
  box(0,3.4,-6.44,3.89,1.87,3.2,oak);
  box(0,3.51,-6.44,3.96,.91,3.23,0xdaad60);
  for(const s of [-1,1]){
    const x=s*2.03;
    for(const y of [2.83,3.11,3.94,4.21])box(x,y,-6.44,.14,.117,3.55,dark);
    for(let i=-5;i<=5;i++){
      const z=-6.44+i*.304;
      box(x,3.48,z,.104,i%5?1:1.9,i%5?.063:.174,dark);
      box(i*.375,3.52,-4.806,.055,.91,.127,dark);
    }
    for(const y of [3.12,3.88])box(0,y,-6.773+s*2,4.11,.09,.12,dark);
    if(near)for(let i=-4;i<=4;i++)beam(vec(x,3.13,-6.52+i*.315),vec(x,3.91,-6.21+i*.315),.023,oak);
  }
  // Barrel-vaulted reed canopy over the cabin.
  const roof=(j,z)=>vec(j*2.34,4.94-.73*j*j,z);
  for(let i=-9;i<9;i++){
    const a=i/9,b=(i+1)/9;
    quad(roof(a,-8.55),roof(b,-8.55),roof(b,-4.24),roof(a,-4.24),variety(i%2?0x6b4f38:0x72523a));
    for(const z of [-8.55,-7.13,-5.72,-4.24])beam(roof(a,z),roof(b,z),.063,dark);
    if(!far)beam(roof(a,-8.54),roof(a,-4.23),.041,0x956b42);
  }
  const hang=(x,y,z)=>{
    const a=vec(x,y,z);
    lamps.push(a);
    beam(a.clone().add(vec(0,-.28,0)),a.clone().add(vec(0,.67,0)),.018,black);
    for(const dy of [-.24,.24])beam(vec(x,y+dy-.026,z),vec(x,y+dy+.026,z),.135,brass);
  };
  for(const s of [-1,1]){
    hang(2.16*s,3.76,-4.29);hang(2.16*s,3.71,-8.43);
    beam(rail(s,.69),rail(s,.69).add(vec(0,1.89,0)),.061,dark);
    const lamp=rail(s,.69).add(vec(0,1.4,0));hang(lamp.x,lamp.y,lamp.z);
    for(let j=0;j<3;j++){
      const pos=rail(s,-.24+j*.23);
      const aft=pos.clone().add(vec(-s*.5,.8,-.6));
      beam(pos,aft,.05,dark);
      if(near){
        const center=vec(s*3.14,1.27,pos.z-.43);
        const ring=t=>center.clone().add(vec(0,.346*cos(t),.346*sin(t)));
        for(let k=0;k<12;k++)beam(ring(k*TAU/12),ring((k+1)*TAU/12),.054,0xa47b52);
        beam(pos,ring(PI/2),.034,cable);
      }
    }
  }
  function mast(z,top,width,height,angle,color){
    const origin=vec(0,1.64,z),peak=vec(0,top,z);
    beam(origin,peak,.143,oak);
    beam(vec(0,1.64,z),vec(0,4.2,z),.207,dark);
    const bands=far?6:9,columns=far?3:10;
    function sail(x,f){
      const reach=width*(.97-.27*f+.105*sin(f*PI));
      const ax=reach*(x-.56)+width*.14*f;
      const belly=width*.114*sin(PI*x)*sin(.48+f*2.16);
      return vec(ax*cos(angle)-belly*sin(angle),top-.64-height*(1-f)+
        (x-.5)*(.78+1.26*f)-.134*sin(PI*x),z+ax*sin(angle)+belly);
    }
    for(let j=0;j<bands;j++){
      const f=j/bands,g=(j+1)/bands;
      const row=variety(j===bands-1?0x8d2816:color,.18);
      for(let i=0;i<columns;i++){
        const a=i/columns,b=(i+1)/columns;
        const p=sail(a,f),q=sail(b,f),r=sail(b,g),s=sail(a,g);
        if(far)quad(p,q,r,s,row);
        else {
          const m=sail(a,(f+g)/2),n=sail(b,(f+g)/2);
          m.z+=sin(a*PI)*.092;n.z+=sin(b*PI)*.092;
          quad(p,q,n,m,row);quad(m,n,r,s,variety(row,.065));
          if(i%2===0)beam(p,s,.009,0x9a5736);
        }
        beam(p,q,j?.032:.063,j?0x764631:dark);
        if(j===bands-1)beam(s,r,.073,dark);
      }
      for(const side of [0,1]){
        const p=sail(side,f),q=sail(side,g);
        beam(p,q,.04,dark);
        if(!far && !(j%2))beam(p,vec(0,top-.26,z),.012,cable);
      }
    }
    for(const s of [-1,1]){
      beam(peak,rail(s,(z-2.7)/9.31),.032,cable);
      beam(peak,rail(s,(z+2.7)/9.31),.028,cable);
      const root=rail(s,(z-.55)/9.31);
      beam(sail(s<0?0:1,0),root,.031,cable);
      if(near){
        const low=rail(s,(z-2.7)/9.31),high=rail(s,(z-1.31)/9.31);
        beam(peak,high,.023,cable);
        for(let j=1;j<24;j++){
          const t=j*.031;
          beam(low.clone().lerp(peak,t),high.clone().lerp(peak,t),.014,0xa78357);
        }
      }
    }
    for(let i=0;i<6;i++)beam(vec(0,top-.35-i*.17,z),vec(0,top-.41-i*.17,z),.163,brass);
    // Long tapered silk streamer.
    const pennon=(u,v)=>vec(-u*width*.44,top-.16+.16*sin(u*6)-u*.18-v*(.47-.37*u),z+.19*sin(u*TAU));
    for(let j=0;j<10;j++){
      const a=j/10,b=(j+1)/10;
      quad(pennon(a,0),pennon(b,0),pennon(b,1),pennon(a,1),0xb92714);
    }
    return peak;
  }
  const main=mast(-.61,15.42,7.42,10.76,.27,silk);
  const fore=mast(5.46,10.42,4.82,5.86,.68,silk===0xd89d57?0xbb482b:0xdba459);
  beam(main,fore,.026,cable);
  beam(fore,vec(0,4.22,11.4),.025,cable);
  beam(main,vec(.12,4.61,-8.43),.031,cable);
  if(!far){
    for(let j=0;j<6;j++){
      const x=-1.63+j%3*.858,z=1.2+Math.floor(j/3)*.812;
      box(x,2.166,z,.781,.79,.745,variety(0xa37345));
      for(const s of [-1,1]){
        box(x+s*.277,2.163,z,.046,.835,.802,dark);
        box(x,2.142+s*.299,z,.825,.046,.802,oak);
      }
    }
    for(let j=0;j<4;j++){
      const z=-3.53+.871*j;
      beam(vec(1.68,1.8,z),vec(1.68,2.773,z),.378,oak);
      for(let i=0;i<3;i++)beam(vec(1.68,1.93+i*.361,z),vec(1.68,1.985+i*.361,z),.398,brass);
      for(let i=0;i<7;i++){
        const ring=t=>vec(1.68+.377*cos(t),2.776,z+.377*sin(t));
        tri(vec(1.68,2.776,z),ring(i*TAU/7),ring((i+1)*TAU/7),0xbd8b54);
      }
    }
  }
  const ship=finish('海商帆船');
  ship.castShadow=near;
  ship.receiveShadow=near;
  ship.userData.lamps=lamps;
  return ship;
}

function islands(scene){
  const {tri,box,beam,finish}=batch();
  const hill=(cx,cz,rx,rz,h,rings,shade)=>{
    const n=95;
    const contours=[];
    for(let j=0;j<=rings;j++){
      const line=[],u=j/rings;
      for(let k=0;k<n;k++){
        const a=k*TAU/n;
        const r=u*(1+.098*sin(5*a+cx)+.084*sin(8*a+cz)+.059*sin(14*a)+.028*sin(33*a));
        const x=r*cos(a), z=r*sin(a);
        const ridge=.75+.28*sin(6*x+2.4*z+cx)+.078*sin(9*z+17*x)+.038*sin(21*z-25*x)+.058*random();
        const y=h*(1-u*u)*ridge;
        line.push(vec(cx+rx*x,y-1.47,cz+rz*z));
      }
      contours.push(line);
    }
    for(let j=0;j<rings;j++){
      for(let k=0;k<n;k++){
        const v=(k+1)%n;
        const a=contours[j][k],b=contours[j][v],c=contours[j+1][v],d=contours[j+1][k];
        const c1=variety(shade,.21);
        tri(a,b,c,c1);tri(a,c,d,c1);
        if(j>3 && j<rings-1 && random()<.45){
          const top=a.clone().add(vec(.12,.57+random()*1.62,0));
          tri(a.clone().add(vec(-.64,-.7,0)),top,a.clone().add(vec(.64,-.7,0)),variety(shade,.31));
        }
      }
    }
  };
  // Leave an open channel aligned with the setting sun.
  for(const [x,z,w,d,h,c] of [
    [-136,-98,80,30,37,0x5b5d69],[-59,-144,66,31,33,0x655f70],[11,-149,46,21,14,0x695c66],
    [128,-139,76,22,33,0x675365],[157,-55,59,41,30,0x514658],
    [-79,-83,47,21,24,0x303a44],[-26,-113,36,17,17,0x39414d],
    [86,-92,55,17,20,0x42444b],[78,-57,22,13,10,0x2e3841],
    [-45,-63,20,11,8,0x1f3335],[-78,-33,34,12,12,0x233534],
  ])hill(x,z,w,d,h,11,c);
  // A distant pagoda watches over the mouth of the channel.
  const x=-37,z=-61;
  for(let k=0;k<5;k++){
    const y=3.1+k*1.055;
    const r=1.54-k*.115;
    box(x,y,z,r,.952,r,0x79604c);
    for(let j=0;j<8;j++){
      const e=n=>vec(x+cos(TAU*n/8)*r,y+.36,z+sin(TAU*n/8)*r);
      tri(e(j),e(j+1),vec(x,y+.98,z),0x39282a);
    }
  }
  beam(vec(x,8,z),vec(x,9.82,z),.095,dark);
  scene.add(finish('远屿与岸塔'));
}

function birds(scene){
  const group=new THREE.BufferGeometry(), count=11;
  const pts=new THREE.Float32BufferAttribute(new Float32Array(18*count*3),3);
  pts.setUsage(THREE.DynamicDrawUsage);
  group.setAttribute('position',pts);
  const bird=new THREE.Mesh(group,new THREE.MeshBasicMaterial({color:0x332226,side:THREE.DoubleSide}));
  bird.name='港湾 · 翔鸥';bird.frustumCulled=false;scene.add(bird);
  return t=>{
    let n=0;
    for(let j=0;j<count;j++){
      const a=t*(.097+j*.002)+j*1.78;
      const x=sin(a)*26-4,y=9+j*.704+1.28*sin(t*.41+j),z=-45+12*cos(a)-j;
      const beat=sin(5.78*t+j)*pow(.5+.5*sin(.97*t+2.5*j),3);
      const side=sin(a),along=cos(a);
      function put(u,v,w){
        pts.setXYZ(n++,x+u*side+w*along,y+v,z+u*along-w*side);
      }
      for(const s of [-1,1]){
        put(0,0,.154);put(.38*s,.157+beat*.15,.09);put(0,0,-.331);
        put(.38*s,.157+beat*.15,.09);put(.41*s,.121+beat*.15,-.151);put(0,0,-.331);
        put(.38*s,.157+beat*.15,.09);put(.41*s,.121+beat*.15,-.151);put(.886*s,-.03+beat*.475,-.194);
      }
    }
    pts.needsUpdate=true;
  };
}

function lamplight(ship){
  const lights=ship.userData.lamps;
  const shells=new THREE.InstancedMesh(new THREE.SphereGeometry(.212,12,8),
    new THREE.MeshBasicMaterial({color:0xff8f2a,toneMapped:false}),lights.length);
  const data=new Uint8Array(64*64*4);
  for(let i=0;i<4096;i++){
    const r=Math.hypot(i%64-31.5,Math.floor(i/64)-31.5)/32;
    data.set([255,152,51,Math.round(242*pow(Math.max(0,1-r),3))],4*i);
  }
  const map=new THREE.DataTexture(data,64,64);
  map.needsUpdate=true;
  map.magFilter=THREE.LinearFilter;
  const glow=new THREE.SpriteMaterial({map,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,toneMapped:false});
  lights.forEach((v,i)=>{
    shells.setMatrixAt(i,new THREE.Matrix4().makeScale(1,1.28,1).setPosition(v));
    const sprite=new THREE.Sprite(glow);
    sprite.position.copy(v);sprite.scale.setScalar(2.15);ship.add(sprite);
  });
  ship.add(shells);
}

// One shared material for all surfaces on a vessel. The folds of the sails
// catch transmitted sunlight even when their shaded side faces the quay.
function surfaceDetail(material,sailLight) {
  material.onBeforeCompile=shader=>{
    shader.uniforms.sailLight=sailLight;
    shader.vertexShader='varying vec3 plank;\n'+shader.vertexShader.replace('#include <begin_vertex>',
      '#include <begin_vertex>\n plank=position;');
    shader.fragmentShader='uniform vec3 sailLight;varying vec3 plank;\n'+shader.fragmentShader.replace('#include <color_fragment>',`
      #include <color_fragment>
      float grain=plank.y*117.+3.*sin(plank.z*1.84+plank.y*9.4)+sin(plank.x*4.91);
      float timber=1.+.066*sin(grain)+.037*cos(grain*1.77+plank.z*1.98);
      float cloth=smoothstep(4.,5.9,plank.y)*smoothstep(.27,.46,diffuseColor.r);
      diffuseColor.rgb*=mix(timber,.96+.038*sin(plank.y*69.+plank.x*3.),cloth);
      totalEmissiveRadiance+=diffuseColor.rgb*sailLight*cloth;
    `);
  };
}

export function createHarbor(scene){
  seed=1157;
  islands(scene);
  const harbor=new THREE.Group();
  harbor.name='刺桐港 · 海商船队';
  const hull=junk(0,0xe0a259),mid=junk(1,0xc74420),small=junk(2,0xeaba78);
  const sailLight={value:new V(.54,.32,.14)};
  for(const model of [hull,mid,small])surfaceDetail(model.material,sailLight);
  const waves=[];
  function sail(model,x,z,size,heading,stationary=false){
    const ship=new THREE.Mesh(model.geometry,model.material);
    ship.name=model.name;
    ship.position.set(x,seaY,z);
    ship.scale.setScalar(size);
    ship.rotation.order='YXZ';
    ship.rotation.y=heading;
    ship.castShadow=model.castShadow;
    ship.receiveShadow=model.receiveShadow;
    ship.userData.lamps=model.userData.lamps;
    if(size>.58)lamplight(ship);
    harbor.add(ship);
    waves.push({ship,x,z,heading,stationary,phase:random()*TAU});
  }
  sail(hull,8,-30,1,.044,true);
  sail(mid,-15,-43,.83,1.04);
  sail(mid,33,-61,.69,-.21);
  sail(small,-26,-32,.37,.64,true);
  sail(small,-4,-70,.51,1.32);
  sail(small,12,-91,.41,-.61);
  sail(small,-21,-66,.37,1.8);
  sail(small,27,-42,.43,.95);
  sail(small,50,-70,.29,1.42);
  // Fishing skiffs, one with a reed sunshade and a single sculling oar.
  for(const [x,z,a] of [[-7,-29,.44],[-13,-25,-.68],[18,-25,1.6]]){
    const {box,beam,quad,finish}=batch();
    for(let j=0;j<13;j++){
      const point=(k,s)=>vec(s*(.92-.89*pow(abs(k/6.5-1),3)),.49+.32*pow(abs(k/6.5-1),3),(k-6.5)*.42);
      for(const s of [-1,1]){
        const p=point(j,s),q=point(j+1,s);
        quad(p,q,vec(q.x*.51,-.19,q.z),vec(p.x*.51,-.19,p.z),variety(oak));
        beam(p,q,.056,brass);
        if(j%3===0)beam(p,point(j,-s),.058,oak);
      }
      quad(point(j,-1),point(j,1),point(j+1,1),point(j+1,-1),variety(0x65422a));
    }
    for(let k=0;k<12;k++){
      const pt=(n,d)=>vec(cos(n*PI/12)*.96,.75+sin(n*PI/12),d);
      quad(pt(k,-1.72),pt(k+1,-1.72),pt(k+1,.16),pt(k,.16),variety(0xc29a68));
      beam(pt(k,.16),pt(k+1,.16),.037,dark);
    }
    box(0,.6,1.34,1.43,.13,.43,oak);
    beam(vec(-1.68,-.14,3.1),vec(.31,1.1,1.4),.053,dark);
    const boat=finish('乌篷小舟');
    boat.position.set(x,seaY,z);boat.rotation.order='YXZ';boat.rotation.y=a;
    harbor.add(boat);
    waves.push({ship:boat,x,z,heading:a,stationary:true,phase:random()*TAU});
  }
  scene.add(harbor);
  const sea=ocean(scene,harbor),flock=birds(scene);
  // Clear the jetty stern-first, turn into the channel and sail offshore.
  return (time,sailing=0,weather={})=>{
    const {day=0,night=0,rain=0}=weather;
    sailLight.value.set(.54-.21*day-.44*night,.32-.05*day-.17*night,.14+.06*day+.10*night)
      .multiplyScalar(1-.46*rain);
    for(const {ship,x,z,heading,stationary,phase} of waves){
      const a=.81*time+phase;
      ship.rotation.x=.012*sin(a);
      ship.rotation.z=.023*cos(a*.86);
      ship.position.y=seaY+.064*sin(a*1.53);
      if(ship===waves[0].ship){
        const t=Math.min(1,sailing/11),turn=t*t*(3-2*t);
        const run=63*(1-Math.exp(-Math.max(0,sailing-8)/26));
        ship.rotation.y=heading+2.84*turn;
        ship.position.x=x+8.3*turn+run*.245;
        ship.position.z=z-12*t-run;
      }else if(!stationary){
        ship.position.x=x+sin(time*.037+phase)*3.2;
        ship.position.z=z+cos(time*.054+phase)*1.92;
        ship.rotation.y=heading+.039*cos(time*.12+phase);
      }
    }
    sea(time,weather);flock(time);
  };
}
