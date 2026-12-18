import * as THREE from 'three';
import { kiln } from './architecture.mjs';
import { footprint } from './navigation.mjs';

function addChartTable(scene, obstacles) {
  const {box,round,jar,finish}=kiln(1580);
  const wood=0x71331f, gilt=0xe1ad52, green=0x165449, paper=0xfce6ae;
  for(const s of [-1,1]){
    for(const t of [-1,1]){
      box(wood,s*1.32,.57,t*.39,.14,1.14,.14);
      box(gilt,s*1.32,.1,t*.39,.16,.1,.16);
    }
    box(wood,0,.34,s*.39,2.7,.11,.09);
    box(wood,s*1.32,.9,0,.13,.25,.9);
  }
  box(wood,0,1.12,0,3.15,.15,1.15);
  box(green,0,1.21,0,2.95,.035,1.17);
  box(green,0,.97,.59,2.95,.52,.04);
  box(gilt,0,.76,.617,2.95,.04,.02);
  for(let i=-5;i<=5;i++) box(gilt,i*.25,.98,.622,.09,.09,.02,0,0,Math.PI/4);
  box(paper,0,1.24,0,1.76,.025,.89);
  for (const s of [-1,1]) {
    round(wood,s*.86,1.31,0,.08,1.09,.08,Math.PI/2);
    round(paper,s*.86,1.31,0,.14,.92,.14,Math.PI/2);
  }
  for(let i=-6;i<=6;i++) round(i%3 ? 0x2e827a:0xb84323,i*.115,1.258,Math.sin(i)*.14,.07,.01,.07);
  jar(1.18,1.23,.05,2,1.55);
  for(let i=0;i<3;i++) {
    round(0xbbe2d0,-1.17,1.28+.09*i,.1,.31,.12,.31);
    round(0xe3f7e5,-1.17,1.355+.09*i,.1,.44,.06,.44);
  }
  const table=finish();
  table.name='骑楼 · 海路展桌';
  table.position.set(33.36,0,-3.2);
  table.rotation.y=-Math.PI/2;
  scene.add(table);
  obstacles.push(footprint({position:[33.36,3.2,0],rotation:[0,0,-90],assetId:'table'},[3.15,1.15]));
}

function haloTexture() {
  const canvas=document.createElement('canvas');
  canvas.width=canvas.height=128;
  const ctx=canvas.getContext('2d');
  const g=ctx.createRadialGradient(64,64,0,64,64,64);
  g.addColorStop(0,'#fff8b7'); g.addColorStop(.10,'#ffbd54ed');
  g.addColorStop(.23,'#ff69259d'); g.addColorStop(.5,'#ff340937'); g.addColorStop(1,'#ff2e0000');
  ctx.fillStyle=g; ctx.fillRect(0,0,128,128);
  const texture=new THREE.CanvasTexture(canvas);
  texture.colorSpace=THREE.SRGBColorSpace;
  return texture;
}

// Each row in the original model is one textured mesh. Light it in place
// from the clock end, across the shops, then inside the courtyard.
export function dressStreet(scene, obstacles) {
  addChartTable(scene, obstacles);
  const lights=scene.children.filter(c=>c.isLight).map(light=>[light,light.intensity]);
  const map=haloTexture(), rows=[];
  for(const id of ['C03.03','C03.02','C03']){
    const model=scene.children.find(c=>c.name.startsWith(id+' '));
    if (!model) continue;
    const b=new THREE.Box3().setFromObject(model);
    const size=b.getSize(new THREE.Vector3()), center=b.getCenter(new THREE.Vector3());
    const lamps=[],mats=[];
    model.traverse(o=>{
      if(!o.isMesh || !o.material?.emissive) return;
      const material=o.material=o.material.clone();
      material.emissiveMap=material.map;
      material.emissive.set(0xff8738);
      material.emissiveIntensity=0;
      mats.push(material);
    });
    for(let i=0;i<7;i++){
      const glow=new THREE.Sprite(new THREE.SpriteMaterial({map,transparent:true,depthWrite:false,
        blending:THREE.AdditiveBlending,toneMapped:false}));
      const t=(3-i)/7;
      glow.position.set(center.x+t*size.x,center.y+size.y*(.65*t*t-.04),b.max.z+.02);
      glow.scale.setScalar(size.y*2.85);
      glow.visible=false;
      lamps.push(glow);
      scene.add(glow);
    }
    rows.push({lamps,mats,center,size});
  }
  const camera=new THREE.PerspectiveCamera(45,1,.05,180);
  let last=-1;
  function illuminate(progress) {
    if (progress===last) return;
    last=progress;
    const dusk=Math.min(1,progress*4);
    for (const [light,power] of lights) light.intensity=power*(1-dusk*(light.isHemisphereLight ? .12 : .45));
    for (const [index,{lamps,mats}] of rows.entries()) {
      const t=progress*rows.length-index;
      for(const mat of mats) mat.emissiveIntensity=THREE.MathUtils.clamp(t*1.65,0,1.3);
      lamps.forEach((lamp,i)=>{
        const opacity=THREE.MathUtils.clamp((t*9-i)*1.6,0,1);
        lamp.visible=opacity>0;
        lamp.material.opacity=opacity;
      });
    }
  }
  function shot(progress, aspect) {
    const t=progress*rows.length;
    const row=rows[Math.min(Math.floor(t),rows.length-1)];
    if (!row) return;
    const {center,size}=row;
    const dx=(.5-t%1)*size.x*.24;
    const distance=Math.min(9.6,Math.max(4.4,size.x*1.5/aspect));
    camera.aspect=aspect;
    camera.updateProjectionMatrix();
    camera.position.set(center.x+dx,center.y-.52,center.z+distance);
    camera.lookAt(center);
    return camera;
  }
  return {illuminate,shot};
}
