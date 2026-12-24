import * as T from 'three';

// All directions are world-space, shared by sky, key light and sea reflection.
export function disc(out,day=0,night=0){
  return out.set(.34-.49*day-.47*night,.19+.64*day+.087*night,-1).normalize();
}

// A small fixed height field keeps falling drops above the tiled roofs.
// Sample only a few rows per frame so entering the city doesn't stall input.
function coverage(){
  const w=192,h=288,data=new Uint8Array(w*h);
  const tex=new T.DataTexture(data,w,h,T.RedFormat);
  tex.magFilter=tex.minFilter=T.NearestFilter;
  tex.needsUpdate=true;
  let row=0;
  return {tex,bake(roof){
    if(row>=h||typeof roof!=='function')return;
    const next=Math.min(h,row+8);
    for(;row<next;row++){
      for(let col=0;col<w;col++){
        const y=roof((col+.5)*.5-48,(row+.5)*.5-44);
        data[row*w+col]=Math.round(T.MathUtils.clamp(y*6,0,255));
      }
    }
    tex.needsUpdate=true;
  }};
}

const frame=`
uniform float clock, rain, night;
uniform vec3 focus;
uniform sampler2D canopy;
float ground(vec2 p) {
  if (p.y< -20. && (abs(p.x)>3. || p.y< -36.))return -1.1;
  return texture2D(canopy,(p+vec2(48.,44.))/vec2(96.,144.)).x*42.5;
}
vec3 loopBox(vec3 p,vec3 volume){
  return mod(p-focus+volume*.5,volume)+focus-volume*.5;
}
`;
export function precipitation(scene){
  const map=coverage();
  const u={clock:{value:0},focus:{value:new T.Vector3()},night:{value:0},rain:{value:0},canopy:{value:map.tex}};
  let seed=1681;
  function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
  function material(vertexShader,fragmentShader){
    return new T.ShaderMaterial({uniforms:u,transparent:true,depthWrite:false,blending:T.AdditiveBlending,
      vertexShader:frame+vertexShader,fragmentShader,toneMapped:false});
  }
  function add(mesh,name){
    mesh.frustumCulled=false;mesh.name=name;mesh.visible=false;mesh.renderOrder=15;scene.add(mesh);
    return mesh;
  }
  const geo=new T.BufferGeometry(),pos=[],aux=[];
  for(let i=0;i<9200;i++){
    const x=rand()*34,y=rand()*21,z=rand()*34,speed=rand(),b=rand();
    pos.push(x,y,z,x,y,z);aux.push(0,speed,b,1,speed,b);
  }
  geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));
  geo.setAttribute('streak',new T.Float32BufferAttribute(aux,3));
  const falling=add(new T.LineSegments(geo,material(`
    attribute vec3 streak;
    varying float opacity;
    void main(){
      float fall=clock*(9.+streak.y*5.);
      vec3 slope=vec3(.14+.045*sin(clock*.59),-1.,.037);
      vec3 p=loopBox(position+vec3(fall*.14+.47*sin(clock*.59),-fall,fall*.037),vec3(34.,21.,34.));
      p-=slope*streak.x*(.13+.22*streak.y);
      float d=distance(p,cameraPosition);
      opacity=rain*(.069+.165*streak.z)*(1.-.84*streak.x);
      opacity*=smoothstep(.64,2.4,d)*(1.-smoothstep(9.,16.8,d));
      opacity*=smoothstep(0.,.18,p.y-ground(p.xz))*step(0.,cameraPosition.y);
      gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
    }`,`
    varying float opacity;
    void main(){gl_FragColor=vec4(.68,.81,1.,opacity);}`)),'暮雨 · 斜风');

  // Each splash repeats at a different rate, without a CPU particle loop.
  const rings=new T.InstancedBufferGeometry();
  rings.setAttribute('position',new T.Float32BufferAttribute([-1,0,-1,-1,0,1,1,0,-1,1,0,1],3));
  rings.setIndex([0,1,2,1,3,2]);
  const seedData=[];
  for(let j=0;j<1152;j++)seedData.push(rand()*28,rand()*28,rand(),rand());
  rings.setAttribute('spray',new T.InstancedBufferAttribute(new Float32Array(seedData),4));
  rings.instanceCount=seedData.length/4;
  const splashes=add(new T.Mesh(rings,material(`
    attribute vec4 spray;
    varying float age,opacity;
    varying vec2 coord;
    void main(){
      float cycle=clock*(.79+.73*spray.z)+spray.w;
      vec2 shift=fract(floor(cycle)*vec2(.618,.476)+spray.zw)*1.8;
      vec2 origin=mod(spray.xy+shift-focus.xz+14.,28.)+focus.xz-14.;
      float y=ground(origin);
      vec3 p=vec3(origin.x,y+.014,origin.y);
      age=min(fract(cycle)*1.58,1.);
      coord=position.xz;
      float d=distance(p,cameraPosition);
      opacity=(1.-smoothstep(8.,14.,d))*(1.-age)*rain*.38;
      opacity*=step(abs(y),.012)*step(0.,cameraPosition.y);
      p+=position*(.107+spray.w*.161);
      gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
    }`,`
    varying float age,opacity;
    varying vec2 coord;
    void main(){
      float radius=length(coord);
      float w=min(.17,.027+fwidth(radius)*.6);
      float ds=radius-(.075+age*.84);
      float a=1.-smoothstep(0.,w,abs(ds));
      a+=.32*(1.-smoothstep(.0,w,abs(ds+.21)));
      gl_FragColor=vec4(.72,.88,1.,opacity*a);
    }`)),'暮雨 · 水纹');

  const dust=new T.BufferGeometry(),mot=[];
  for(let i=0;i<310;i++)mot.push(rand()*22,rand()*12,rand()*22);
  dust.setAttribute('position',new T.Float32BufferAttribute(mot,3));
  const motes=add(new T.Points(dust,material(`
    varying float opacity;
    void main(){
      float t=clock*.65+position.z;
      vec3 p=loopBox(position+vec3(clock*.28+.4*sin(t),.31*sin(t*.8),cos(t)*.25),vec3(22.,12.,22.));
      float d=distance(p,cameraPosition);
      opacity=(.20+.15*sin(t))*(1.-rain)*smoothstep(.5,1.,p.y);
      opacity*=smoothstep(1.,2.6,d)*(1.-smoothstep(6.,11.,d))*step(0.,cameraPosition.y);
      gl_PointSize=clamp((14.+13.*night)/max(1.,d),1.,7.);
      gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
    }`,`
    varying float opacity;
    void main(){
      float d=distance(gl_PointCoord,vec2(.5));
      gl_FragColor=vec4(1.,.77,.32,opacity*(1.-smoothstep(.07,.5,d)));
    }`)),'晚风 · 流萤');
  return (time,{rain=0,night=0,player,roof}={})=>{
    map.bake(roof);
    u.clock.value=time;u.rain.value=rain;u.night.value=night;
    if(player)u.focus.value.copy(player);
    falling.visible=splashes.visible=rain>.002;
    motes.visible=rain<.98;
  };
}
