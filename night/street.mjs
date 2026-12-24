import * as T from 'three';

// Clusters under the canopies, with fewer petals in the wheel tracks.
export function street(scene,buildings){
  let seed=538617;
  const random=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296);
  const trees=[[-4.3,23],[4.35,11],[-4.32,-1.45],[-8.2,-16.2],[8.6,-16.5],
    [-15.3,50.8],[15.9,51.3],[-15.27,71.8],[15.53,72.9]];
  const dummy=new T.Object3D(),geometry=new T.BufferGeometry();
  geometry.setAttribute('position',new T.Float32BufferAttribute([-.5,.022,0,-.12,0,-.22,.17,.01,-.14,.5,.04,0,.07,.01,.18,-.29,.003,.165,0,.035,0],3));
  geometry.setIndex([0,6,1,1,6,2,2,6,3,3,6,4,4,6,5,5,6,0]);
  geometry.computeVertexNormals();
  const mat=new T.MeshStandardMaterial({side:T.DoubleSide,roughness:.75});
  const leaves=new T.InstancedMesh(geometry,mat,trees.length*98);
  const colors=[0x872618,0xd95225,0x954326,0xc74922,0xea6721,0x77703c,0x765427];
  for(let i=0;i<leaves.count;i++){
    const [x,z]=trees[i%trees.length],angle=random()*Math.PI*2;
    const radius=.35+random()**1.62*4.8;
    dummy.position.set(x+Math.sin(angle)*radius,.015+random()*.012,Math.max(-19.3,z+Math.cos(angle)*radius));
    dummy.scale.setScalar(.07+.116*random());dummy.rotation.y=random()*6.28;
    dummy.updateMatrix();leaves.setMatrixAt(i,dummy.matrix);leaves.setColorAt(i,new T.Color(colors[Math.floor(random()*colors.length)]));
  }
  leaves.receiveShadow=true;scene.add(leaves);

  // Accelerating drips leave the actual tiles at irregular intervals.
  const positions=[],cycles=[];
  function eave(x,y,z){
    const phase=random(),rate=.62+random()*.76;
    positions.push(x,y,z,x,y,z);cycles.push(phase,rate,0,phase,rate,1);
  }
  for(const b of buildings){
    for(let i=0;i<30;i++){
      const x=b.x-Math.sign(b.x)*4.88,z=b.z+(random()-.5)*b.d;
      eave(x,b.top(x,z)-.12,z);
    }
  }
  for(const [z,w,y] of [[42,15.4,5.67],[48,15.4,5.67],[66.2,21.5,6.71],[79.8,21.5,6.71]]){
    for(let i=0;i<54;i++)eave((random()-.5)*w,y,z);
  }
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(positions,3));
  g.setAttribute('cycle',new T.Float32BufferAttribute(cycles,3));
  const uniforms={rain:{value:0},time:{value:0}};
  const drips=new T.LineSegments(g,new T.ShaderMaterial({
    uniforms,transparent:true,depthWrite:false,blending:T.AdditiveBlending,
    vertexShader:`attribute vec3 cycle;
    uniform float time,rain;
    varying float strength;
    void main(){
      float u=fract(time*cycle.y+cycle.x);
      vec3 p=position;
      p.x+=.14*u*u;
      p.y*=1.-u*u;
      p.y+=cycle.z*(.042+.27*u);
      strength=(.065+rain*.42)*(1.-.78*cycle.z)*(1.-smoothstep(5.,16.,distance(cameraPosition,p)));
      gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
    }`,
    fragmentShader:`varying float strength;
    void main(){gl_FragColor=vec4(.65,.84,1.,strength);}`
  }));
  scene.add(drips);
  return (time,weather)=>{
    uniforms.time.value=time;uniforms.rain.value=weather.rain;
    drips.visible=weather.rain>.01;
  };
}
