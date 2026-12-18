import * as THREE from 'three';
import { footprint } from './navigation.mjs';

// Extend the city beyond the playable paving. Coordinates of the street ends
// follow the A05–A08 frontages in the packaged Quanzhou layout.
const pi=Math.PI, wood=0x733423, timber=0x442520, cream=0xf2d9af, stone=0xbaa48d;
const lacquer=0xa92e21, bronze=0xe5ae58, jade=0x225447;

function surface(tiles,random) {
  const n=256, data=new Uint8Array(n*n*4);
  const shade=Array.from({length:256},()=>random()*.23);
  for(let y=0;y<n;y++) for(let x=0;x<n;x++) {
    const v=y*(tiles?10:14)/n, row=Math.floor(v), u=x*(tiles?29:16)/n+(tiles?0:.5*(row%2));
    const a=u%1,b=v%1, tint=shade[16*row+Math.floor(u)%16];
    const m=Math.min(a,1-a,b*.5,(1-b)*.5);
    let value=tiles ? .76+.22*Math.cos(a*2*pi)+.09*b-(b<.065?.19:0)
      : m<.046 ? 1.15 : .73+tint+(b<.13?.09:0);
    value+=.10*(random()-.5);
    const i=(y*n+x)*4;
    data[i]=data[i+1]=data[i+2]=255*Math.min(1,value);
    if (!tiles && m<.046) {
      data[i]=210;
      data[i+1]=230;
    }
    data[i+3]=255;
  }
  const map=new THREE.DataTexture(data,n,n);
  map.wrapS=map.wrapT=THREE.RepeatWrapping;
  map.generateMipmaps=true;
  map.magFilter=THREE.LinearFilter;
  map.minFilter=THREE.LinearMipmapLinearFilter;
  map.anisotropy=4;
  map.needsUpdate=true;
  return map;
}

// A triangular gable, so no horizontal surfaces poke through the roof tiles.
function gableGeometry() {
  const geo=new THREE.BufferGeometry();
  const v=[];
  for (const x of [-.5,.5]) v.push(x,0,-.5,x,0,.5,x,1,0);
  geo.setAttribute('position',new THREE.Float32BufferAttribute(v,3));
  geo.setIndex([0,1,2,3,5,4,0,2,5,0,5,3,1,4,5,1,5,2]);
  const flat=geo.toNonIndexed();
  flat.computeVertexNormals();
  return flat;
}

function ricePaper() {
  const n=64, data=new Uint8Array(n*n*4);
  for(let i=0;i<n*n;i++){
    const x=(i%n+.5)/n-.5,y=(Math.floor(i/n)+.5)/n-.44;
    const f=Math.max(.08,1-2.1*(x*x+y*y));
    data.set([151+104*f,70+185*f,23+232*f,255],4*i);
  }
  const map=new THREE.DataTexture(data,n,n);
  map.magFilter=THREE.LinearFilter;
  map.needsUpdate=true;
  return new THREE.MeshBasicMaterial({map,toneMapped:false});
}

// One draw per profile across all four streets. The distant district receives
// light, but its roofs and trees don't need to be in the street shadow atlas.
function builder(parent,random) {
  const frame=new THREE.Object3D(), part=new THREE.Object3D();
  const batches=[];
  function shape(geometry,material,shadow=true) {
    const instances=[];
    batches.push({geometry,material,instances,shadow});
    return (color,x,y,z,w,h,d,rx=0,ry=0,rz=0)=>{
      part.position.set(x,y,z);
      part.rotation.set(rx,ry,rz);
      part.scale.set(w,h,d);
      part.updateMatrix();
      instances.push([new THREE.Matrix4().multiplyMatrices(frame.matrix,part.matrix),
        new THREE.Color(color).multiplyScalar(.92+.14*random())]);
    };
  }
  const matte=map=>new THREE.MeshLambertMaterial({map});
  const cube=new THREE.BoxGeometry(), plain=matte(null);
  const roundShape=new THREE.CylinderGeometry(.5,.5,1,10);
  const leafShape=new THREE.IcosahedronGeometry(.5,1);
  const leafColors=[];
  const positions=leafShape.getAttribute('position');
  for(let i=0;i<positions.count;i++) {
    const v=.76+positions.getY(i)*.62+random()*.16;
    leafColors.push(v,v,v);
  }
  leafShape.setAttribute('color',new THREE.Float32BufferAttribute(leafColors,3));
  const grain=new Uint8Array(128*128*4);
  for(let i=0;i<128*128;i++){
    const g=100+155*random();
    grain.set([g,g,g,255],i*4);
  }
  const mottling=new THREE.DataTexture(grain,128,128);
  mottling.generateMipmaps=true;
  mottling.minFilter=THREE.LinearMipmapLinearFilter;
  mottling.magFilter=THREE.LinearFilter;
  mottling.needsUpdate=true;
  const leaves=new THREE.MeshLambertMaterial({vertexColors:true,map:mottling,emissive:0x122005});
  const glowing=ricePaper();
  return {
    at(x,z,yaw=0) {
      frame.position.set(x,0,z);
      frame.rotation.y=yaw;
      frame.updateMatrix();
    },
    box:shape(cube,plain), stonework:shape(cube,matte(surface(false,random))),
    tiles:shape(cube,matte(surface(true,random))), round:shape(roundShape,plain),
    leaf:shape(leafShape,leaves), bloom:shape(new THREE.IcosahedronGeometry(.5),plain,false),
    paper:shape(cube,glowing,false), lantern:shape(new THREE.SphereGeometry(.5,14,9),glowing,false),
    gable:shape(gableGeometry(),plain,false),distant:shape(cube,plain,false),
    grove:shape(new THREE.DodecahedronGeometry(.5),plain,false),
    finish() {
      for(const {geometry,material,instances,shadow} of batches) {
        if (!instances.length) continue;
        const mesh=new THREE.InstancedMesh(geometry,material,instances.length);
        instances.forEach(([matrix,color],i)=>{mesh.setMatrixAt(i,matrix);mesh.setColorAt(i,color)});
        mesh.castShadow=shadow;
        mesh.receiveShadow=shadow;
        parent.add(mesh);
      }
    }
  };
}

function landscape(parent) {
  // Cover the underside of the stone streets all the way into the hills.
  const paving=new THREE.Mesh(new THREE.PlaneGeometry(210,205),
    new THREE.MeshLambertMaterial({color:0x98816b}));
  paving.rotation.x=-pi/2;
  paving.position.y=-.04;
  paving.receiveShadow=true;
  parent.add(paving);
  // A continuous rolling silhouette also covers the corners in a wide overview.
  const position=[], colors=[], index=[], n=160;
  const rows=[[30,-.35,0x665c58],[72,-.15,0x544744],[86,3,0x454449],[99,9,0x635063],
    [110,6,0x845f6a],[122,17,0x996d7e],[138,12,0xc08b8c],[153,18,0xd19897],[235,8,0xdba198]];
  for(const [j,[radius,height,tint]] of rows.entries()) for(let i=0;i<n;i++){
    const a=2*pi*i/n;
    const ridge=.32*Math.sin(a*5+j)+.3*Math.cos(a*9+1.4*j)+.25*Math.sin(a*17+j)+.13*Math.cos(a*39);
    const r=radius+ridge*4;
    const h=height<=0?height:height*(1+ridge*.64);
    position.push(Math.cos(a)*r,h,Math.sin(a)*r);
    colors.push(...new THREE.Color(tint).multiplyScalar(.95+ridge*.12).toArray());
    if(j) {
      const k=i+n*j,l=(i+1)%n+n*j;
      index.push(k-n,l-n,k,l-n,l,k);
    }
  }
  const hills=new THREE.BufferGeometry();
  hills.setAttribute('position',new THREE.Float32BufferAttribute(position,3));
  hills.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));
  hills.setIndex(index);
  parent.add(new THREE.Mesh(hills,new THREE.MeshBasicMaterial({vertexColors:true,side:THREE.DoubleSide})));
}

export function addPerimeter(scene,limits,obstacles) {
  const group=new THREE.Group();
  group.name='街口 · 闽南民居与远山';
  let seed=817;
  function random(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
  const pick=values=>values[Math.floor(random()*values.length)];
  const {at,box,round,tiles,stonework,leaf,bloom,paper,lantern,gable,distant,grove,finish}=builder(group,random);
  const greens=[0x5c813b,0x426c3e,0x708939,0x6c9749,0x51773d];
  const roofs=[0xc35332,0xb94c29,0xde6938,0xa6442b,0x5f5c59];
  function tree(x,z,h,near=true) {
    const d=h*.09;
    round(0x5d3d27,x,h*.30,z,d,h*.63,d);
    for(const s of [-1,1]){
      round(0x6a432b,x+s*h*.087,h*.48,z,d*.53,h*.36,d*.53,0,0,-s*.64);
    }
    const foliage=pick(greens);
    leaf(foliage,x,h*.66,z,h*.84,h*.52,h*.79);
    for(let j=0;j<12;j++) {
      const a=j*2.4, r=h*(.4-.023*j), w=h*(.26+.21*random());
      (near?leaf:grove)(j%3?foliage:pick(greens),x+r*Math.cos(a),h*(.54+j*.026+.096*random()),z+r*Math.sin(a),
        w,w*(.64+random()*.25),w*.92,.12,a);
    }
  }
  function planter(x,w) {
    box(stone,x,.23,.65,w,.46,.62);
    box(cream,x,.45,.65,w+.08,.095,.69);
    box(timber,x,.51,.65,w-.06,.06,.52);
    const flowers=pick([0xffb948,0xe87370,0xe98ba9,0xfaab92]);
    for(let j=0;j<w*4;j++){
      const fx=x+((j+.5)/Math.ceil(w*4)-.5)*(w-.26),y=.68+random()*.195;
      box(0x3e632a,fx,.68,.72,.037,.4,.037);
      leaf(pick(greens),fx,y,.69,.62,.53,.56,0,j);
      for(let i=0;i<4;i++) bloom(i===0?0xffca69:flowers,fx+(random()-.5)*.43,y+.14+random()*.1,.82+random()*.1,.17,.14,.14);
    }
  }
  function hang(x,y,z) {
    lantern(0xef4d21,x,y,z,.57,.66,.57);
    for(let j=-2;j<=2;j++) {
      const d=.58*Math.sqrt(1-(j*.31)**2);
      round(bronze,x,y+j*.1,z,d,.015,d);
    }
    for(const s of [-1,1]) round(bronze,x,y+s*.31,z,.25,.074,.25);
    round(wood,x,y+.46,z,.03,.27,.03);
    round(lacquer,x,y-.49,z,.061,.36,.061);
  }
  // All eaves run along local X. Positive Z faces the street.
  function roof(width,ridge,depth,rise,tint,near=true,z=0) {
    const span=depth/2, pitch=Math.atan2(rise,span), len=Math.hypot(span,rise);
    const beam=near?box:distant;
    for(const s of [-1,1]){
      (near?tiles:distant)(tint,0,ridge-rise/2,z+s*span/2,width,.16,len+.06,s*pitch);
      beam(wood,0,ridge-rise-.1,z+s*(span-.05),width,.14,.13);
      if (!near) continue;
      beam(cream,0,ridge-rise-.04,z+s*span,width,.066,.07);
      for(const end of [-1,1]){
        box(stone,end*(width/2-.082),ridge-rise/2+.08,z+s*span/2,.18,.22,len+.1,s*pitch);
      }
    }
    beam(cream,0,ridge+.12,z,width,.19,.22);
    if (near) {
      box(jade,0,ridge+.19,z,width,.052,.235);
      for(const s of [-1,1]){
        box(cream,s*(width/2-.20),ridge+.26,z,.69,.125,.22,0,0,s*.28);
        box(cream,s*(width/2+.16),ridge+.45,z,.32,.11,.18,0,0,s*.77);
      }
    }
  }
  function doorway() {
    for(const s of [-1,1]) {
      const x=s*.67;
      box(wood,x,1.55,.43,1.34,2.95,.23);
      for(let i=0;i<5;i++){
        box(lacquer,x+(i-2)*.25,1.55,.55,.237,2.81,.06);
        for(const y of [.55,2.44]) round(bronze,x+(i-2)*.25,y,.6,.06,.03,.06,pi/2);
      }
      box(bronze,s*.26,1.49,.61,.21,.27,.052,0,0,pi/4);
      round(timber,s*.26,1.51,.665,.13,.12,.13,pi/2);
      round(wood,s*1.50,1.65,.49,.29,3.35,.29);
      round(stone,s*1.50,.3,.49,.46,.54,.46);
      hang(s*1.65,2.56,1.03);
    }
    box(wood,0,3.14,.58,3.87,.34,.35);
    box(jade,0,3.14,.78,2.54,.22,.085);
    box(stone,0,.11,.62,3.33,.23,.8);
    roof(4.06,3.84,1.82,.49,0xba4727,true,.48);
  }
  function screen(x,w) {
    const width=Math.min(w-.54,2.26);
    box(cream,x,1.97,.438,width+.24,1.61,.118);
    box(jade,x,1.97,.505,width,1.38,.08);
    paper(0xf4b960,x,1.97,.551,width-.13,1.27,.04);
    for(const s of [-1,1]){
      box(wood,x+s*(width/2-.12),1.97,.58,.105,1.34,.095);
      box(wood,x,1.97+s*.568,.58,width,.105,.095);
    }
    const count=Math.floor(width/.34);
    for(let i=1;i<count;i++) box(wood,x+width*(i/count-.5),1.97,.59,.046,1.11,.08);
    for(const s of [-1,1]) box(wood,x,1.97+s*.317,.595,width-.12,.052,.085);
    box(bronze,x,1.97,.637,.36,.36,.067,0,0,pi/4);
    box(jade,x,1.97,.681,.23,.23,.04,0,0,pi/4);
  }
  function closeStreet(x,z,yaw,width,door,wallColor) {
    at(x,z,yaw);
    obstacles.push(footprint({position:[x,-z,0],rotation:[0,0,yaw*180/pi],assetId:'A04-edge'},[width,1.94]));
    const h=3.09;
    stonework(wallColor,0,h/2,0,width,h,.84);
    for(const s of [-1,1]) {
      box(wallColor,s*(width/2+.58),1.54,-.02,1.25,3.08,.72);
      box(cream,s*(width/2+.58),3.1,-.02,1.31,.13,.81);
    }
    box(stone,0,.39,.01,width,.78,.94);
    box(cream,0,.78,.015,width,.115,1);
    box(wood,0,h-.06,0,width,.15,1);
    roof(width+.1,3.43,1.29,.29,0xc05430);
    const bays=width>8?3:2, bay=width/bays;
    for(let i=0;i<=bays;i++){
      const dx=(i-bays/2)*bay;
      if (Math.abs(dx)<1.85 && door) continue;
      box(cream,dx,1.56,.43,.255,3.12,.23);
      box(stone,dx,.41,.44,.41,.82,.32);
      box(wood,dx,2.92,.48,.43,.22,.21);
    }
    for (let i=0;i<bays;i++) {
      if (door && i===1) continue;
      const dx=(i+.5-bays/2)*bay;
      screen(dx,bay);
      planter(dx,bay*.73);
    }
    if (door) doorway();
    for(const s of [-1,1]) tree(s*width*(.31+random()*.11),-1.32-random(),4.65+random()*1.9);
  }

  const X=limits.maxX-3.8,Z=limits.maxZ-2.28;
  // Short returns on the four corners close only the unused space beyond
  // the last storefront. The north/south through streets remain continuous.
  for(const side of [-1,1]){
    closeStreet(side*(X+27)/2,-Z,0,X-27+.16,side<0,0xc65837);
    const end=side<0?32.45:31.85;
    closeStreet(side*(X+end)/2,Z,pi,X-end+.16,false,0xebcaa2);
    const north=side<0?23.08:22.07, south=side<0?20.51:20.85;
    closeStreet(side*X,-(Z+north)/2,-side*pi/2,Z-north+.15,side>0,0xe5bd98);
    closeStreet(side*X,(Z+south)/2,-side*pi/2,Z-south+.15,side<0,0xc95634);
  }
  closeStreet(0,Z,pi,10.31,true,0xc95634);

  function house(width,depth,h,near) {
    const masonry=near?stonework:distant, beam=near?box:distant;
    masonry(pick([0xdbab83,0xca6947,0xb55439,0xe3c495,0xda9773]),0,h/2,0,width,h,depth);
    const rise=depth*.23;
    gable(0xb4684b,0,h-.04,0,width,rise,depth);
    roof(width+.52,h+rise,depth+.69,rise+.15,pick(roofs),near);
    if (!near) return;
    const f=depth/2;
    const bays=Math.max(2,Math.floor(width/3));
    for(let i=0;i<bays;i++){
      const x=width*((i+.5)/bays-.5);
      box(wood,x,h-1.75,f,1.87,1.95,.19);
      paper(random()<.55?0xffba6a:0x4d4a3e,x,h-1.75,f+.104,1.59,1.64,.056);
      for(const s of [-1,0,1]) box(wood,x+s*.43,h-1.75,f+.15,.085,1.76,.076);
      for(const s of [-1,1]) box(wood,x,h-1.75+s*.47,f+.16,1.66,.092,.083);
    }
    box(cream,0,h-.54,f,width,.135,.21);
    box(wood,0,h-3.02,f,width,.21,.24);
  }
  // Staggered roofs and flowering hedges make adjacent lanes visible from
  // above without extending the player's walkable rectangle.
  for(let row=0;row<3;row++) {
    const dx=limits.maxX+row*11.6, dz=limits.maxZ+row*11.6;
    for(const side of [-1,1]) for(const horizontal of [true,false]){
      const span=horizontal?dx:dz+10;
      for(let start=-span;start<span-4;){
        const width=Math.min(span-start,7.8+random()*5.65);
        const depth=6.9+random()*1.42;
        const d=(horizontal?dz:dx)+2.85+depth*.5+random()*1.2;
        const center=start+width/2;
        const yaw=horizontal?(side>0?pi:0):-side*pi/2;
        at(horizontal?center:side*d,horizontal?side*d:center,yaw);
        const h=(row===0?4.65:4)+random()*(row===0?2.49:5.8);
        house(width-.46,depth,h,row===0);
        if (row===0) tree((random()-.5)*width,depth/2+1.5,4.6+random()*4.52,false);
        else for(let t=0;t<4;t++){
          grove(pick(greens),t*1.46-2,3+random()*2,depth/2+1.84,4,5.7,4,0,t);
        }
        start+=width+.3+random()*.94;
      }
    }
  }
  at(0,0);
  for(let i=0;i<176;i++) {
    const a=i*2.4,r=81+random()*12,h=5+random()*7;
    grove(pick([0x4b634d,0x3d5545,0x526143]),Math.sin(a)*r,h*.29,Math.cos(a)*r,11,h,9,0,a);
  }
  landscape(group);
  finish();
  scene.add(group);
}
