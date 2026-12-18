import * as THREE from 'three';

function dialMaterial() {
  const panel=document.createElement('canvas');
  panel.width=panel.height=768;
  const ctx=panel.getContext('2d');
  ctx.translate(384,384);
  const tint=ctx.createRadialGradient(-37,-60,32,0,0,382);
  tint.addColorStop(0,'#fff8e0');
  tint.addColorStop(.82,'#f8e6be');
  tint.addColorStop(1,'#c39259');
  ctx.fillStyle=tint;
  ctx.fillRect(-384,-384,768,768);
  for(const r of [219,225,324,361]){
    ctx.strokeStyle=r<300?'#c08c56':'#633622';
    ctx.lineWidth=r===225?4:2;
    ctx.beginPath();ctx.arc(0,0,r,0,2*Math.PI);ctx.stroke();
  }
  ctx.fillStyle='#3e221b';
  ctx.font='bold 72px Georgia, serif';
  ctx.textAlign='center';
  ctx.textBaseline='middle';
  const hours=['XII','I','II','III','IV','V','VI','VII','VIII','IX','X','XI'];
  for(let i=0;i<60;i++) {
    if(i%5===0) {
      ctx.fillText(hours[i/5],0,-271,122);
      ctx.fillRect(-6,-354,12,26);
    } else ctx.fillRect(-2,-352,4,17);
    ctx.rotate(Math.PI/30);
  }
  const map=new THREE.CanvasTexture(panel);
  map.colorSpace=THREE.SRGBColorSpace;
  map.anisotropy=8;
  return new THREE.MeshStandardMaterial({map,roughness:.82});
}

function pointer(length,w,material,z) {
  const outline=new THREE.Shape();
  outline.moveTo(0,-.14);
  outline.lineTo(-w,.04);
  outline.lineTo(-w*.47,length*.58);
  outline.lineTo(-w*1.2,length*.74);
  outline.lineTo(0,length);
  outline.lineTo(w*1.2,length*.74);
  outline.lineTo(w*.47,length*.58);
  outline.lineTo(w,.04);
  outline.closePath();
  const shape=new THREE.ExtrudeGeometry(outline,{depth:.018,bevelEnabled:false});
  const needle=new THREE.Mesh(shape,material);
  needle.position.z=z;
  return needle;
}

// The original tower is retained. The four dials have a shared local-time
// movement, and are mounted at the measured depth of each side.
export function addDials(group,size) {
  const dial=new THREE.Group();
  dial.scale.set(size[0]/5,size[2]/17.2,size[1]/5);
  const bronze=new THREE.MeshStandardMaterial({color:0x593624,roughness:.58});
  const gold=new THREE.MeshStandardMaterial({color:0xd59842,roughness:.4});
  const hands=new THREE.MeshStandardMaterial({color:0x341f1b,roughness:.46});
  const inset=new THREE.Mesh(new THREE.CylinderGeometry(1.077,1.077,.236,64),bronze);
  inset.rotation.x=Math.PI/2;
  const face=new THREE.Mesh(new THREE.CircleGeometry(.948,64),dialMaterial());
  face.position.z=.12;
  const bezel=new THREE.Mesh(new THREE.TorusGeometry(.995,.061,10,64),gold);
  bezel.position.z=.123;
  const hub=new THREE.Mesh(new THREE.SphereGeometry(.078,16,10),gold);
  hub.position.z=.204;
  const hour=pointer(.598,.057,hands,.137), minute=pointer(.832,.033,hands,.17);
  const dials=[];
  for(let i=0;i<4;i++) {
    const axis=new THREE.Group(), plate=new THREE.Group();
    axis.rotation.y=i*Math.PI/2;
    plate.position.set(0,10.874,i%2?1.729:1.758);
    const h=hour.clone(),m=minute.clone();
    plate.add(inset.clone(),face.clone(),bezel.clone(),hub.clone(),h,m);
    dials.push([h,m]);
    axis.add(plate);
    dial.add(axis);
  }
  group.add(dial);
  let lastMinute=-1;
  function sync(){
    const stamp=Math.floor(Date.now()/60000);
    if(stamp===lastMinute) return;
    lastMinute=stamp;
    const local=new Date();
    for(const [h,m] of dials){
      h.rotation.z=-(local.getHours()+local.getMinutes()/60)*Math.PI/6;
      m.rotation.z=-local.getMinutes()*Math.PI/30;
    }
  }
  sync();
  return sync;
}
