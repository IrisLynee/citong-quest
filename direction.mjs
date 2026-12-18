import * as THREE from 'three';

// Local -Z points along the route. A raised fold and an inset rim keep the
// translucent head legible against both sunlit paving and dark shop fronts.
function foldedArrow() {
  const points=[], colors=[];
  function tint(hex,opacity) {
    return [...new THREE.Color(hex).toArray(),opacity];
  }
  function triangle(a,b,c,ca,cb=ca,cc=ca) {
    points.push(...a,...b,...c);
    colors.push(...ca,...cb,...cc);
  }
  function band(outer,inner,a,b=a) {
    outer.forEach((v,i)=>{
      const j=(i+1)%outer.length;
      triangle(v,outer[j],inner[j],a,a,b);
      triangle(v,inner[j],inner[i],a,b,b);
    });
  }
  const amber=tint(0xffb336,.75), gold=tint(0xffe383,.95);
  const edge=tint(0x6d270e,.69), lit=tint(0xffffd6,.98);
  const contour=(w,nose,tail,notch,y)=>[[0,y,nose],[w,y,tail],[0,y,notch],[-w,y,tail]];
  const outline=contour(.54,-.89,.37,.105,-.035);
  const lip=contour(.514,-.83,.322,.076,0);
  const face=contour(.46,-.71,.256,.033,.007);
  band(contour(.66,-1.06,.48,.185,-.04),outline,tint(0xffbc30,0),tint(0xffb335,.33));
  band(outline,lip,edge,tint(0xac4f16,.75));
  band(lip,face,lit,gold);
  const ridge=[0,.098,-.096];
  triangle(face[0],face[1],ridge,gold,tint(0xea4915,.72),tint(0xff992a,.83));
  triangle(ridge,face[1],face[2],amber,tint(0xec5719,.68),tint(0xffb839,.85));
  triangle(face[0],ridge,face[3],lit,gold,tint(0xffab1f,.64));
  triangle(ridge,face[2],face[3],gold,amber,tint(0xff8b22,.75));
  triangle(face[0],[.022,.09,-.095],[-.022,.09,-.095],lit);
  // Two tapered feathers mark the trailing end, also when facing the player.
  function feather(z,s,opacity) {
    for (const side of [-1,1]) {
      const x=side*s;
      const a=[0,.022,z], b=[.345*x,0,z+.17*s];
      const c=[.287*x,0,z+.26*s], d=[0,.022,z+.13*s];
      const base=tint(0xfff2ad,opacity), end=tint(0xffb22f,opacity*.68);
      triangle(a,b,c,base,end,end);
      triangle(a,c,d,base,end,base);
      triangle(d,c,[0,-.026,z+.155*s],edge);
    }
  }
  feather(.25,1,.9);
  feather(.516,.7,.64);
  const geometry=new THREE.BufferGeometry();
  geometry.setAttribute('position',new THREE.Float32BufferAttribute(points,3));
  geometry.setAttribute('color',new THREE.Float32BufferAttribute(colors,4));
  const material=new THREE.MeshBasicMaterial({
    vertexColors:true, transparent:true, depthTest:false, depthWrite:false,
    side:THREE.DoubleSide, toneMapped:false, fog:false,
  });
  material.forceSinglePass=true;
  const mesh=new THREE.Mesh(geometry,material);
  mesh.renderOrder=1000;
  return mesh;
}

export function createDirectionMarker(scene) {
  const plane=new THREE.Group(), arrow=foldedArrow();
  const reduceMotion=window.matchMedia('(prefers-reduced-motion: reduce)');
  plane.name='指南针 · 空中引路';
  plane.renderOrder=1000;
  plane.visible=false;
  plane.add(arrow);
  scene.add(plane);
  const forward=new THREE.Vector3();
  function update(now,camera,player,azimuth,heading) {
    plane.visible=Number.isFinite(heading);
    if (!plane.visible) return;
    const hover=reduceMotion.matches?0:Math.sin(now*.003);
    // Heading is camera-relative in the horizontal plane. Let the active
    // camera project the geometry, so we never foreshorten the bearing twice.
    arrow.rotation.y=-heading;
    if (camera.isPerspectiveCamera) {
      const distance=1.9;
      const height=2*distance*Math.tan(THREE.MathUtils.degToRad(camera.fov/2));
      const size=height*Math.min(.122,.215*camera.aspect);
      const pitch=Math.asin(THREE.MathUtils.clamp(camera.getWorldDirection(forward).y,-1,1));
      plane.quaternion.copy(camera.quaternion);
      plane.position.set(0,height*(-.177+.005*hover),-distance)
        .applyQuaternion(plane.quaternion).add(camera.position);
      // A shallow tilt keeps the fold visible at eye level. Looking down
      // brings the marker parallel to the street, without flipping overhead.
      plane.rotateX(THREE.MathUtils.clamp(-pitch,.36,1.05));
      arrow.scale.setScalar(size);
      arrow.position.set(0,0,0);
    } else {
      const size=THREE.MathUtils.clamp((camera.top-camera.bottom)*.042,.79,3.6);
      const x=Math.sin(heading-azimuth), z=-Math.cos(heading-azimuth);
      const down=Math.abs(camera.getWorldDirection(forward).y);
      const projected=Math.hypot(Math.sin(heading),Math.cos(heading)*down);
      const offset=(1.35+size*1.05)/projected;
      plane.rotation.set(0,azimuth,0);
      plane.position.set(player.x+x*offset,player.y+1.33+.09*hover,player.z+z*offset);
      arrow.scale.setScalar(size);
      arrow.position.set(0,0,0);
    }
  }
  return { update, hide(){ plane.visible=false; } };
}
