import * as THREE from 'three';

// All dimensions here are in simulator units, with +Z facing the street.
// Batch the small parts by profile so tiled roofs never require a draw per tile.
const chalk = 0xe6ceb0, stone = 0xb69b86, gold = 0xf3b85b, clay = 0xb34228;
const wood = 0x71331f, trim = 0xa9552a, dark = 0x391b18, tile = 0xd5572b;
const jade = 0x265b52, ink = 0x253e52, red = 0xb52220;
const halfPi = Math.PI / 2;

// Paint a small shared surface per profile. Darken joins and add a thin
// highlighted lip without subdividing each individual brick or door panel.
const surfaces = new Map();
function finishMaterial(kind) {
  if (surfaces.has(kind)) return surfaces.get(kind);
  const res = 256;
  const data = new Uint8Array(res * res * 4);
  let seed = 131;
  for (let j = 0; j < res; ++j) for (let i = 0; i < res; ++i) {
    seed = (Math.imul(seed,1664525)+1013904223) >>> 0;
    const x = (i+.5)/res, y = (j+.5)/res;
    const noise = seed / 4294967296 - .5;
    const u = x + .013*Math.sin(y*7) + .003*Math.sin(y*39+x*3);
    const edge = Math.min(x,y,1-x,1-y)+noise*.006;
    let v = .86 + .16*noise + .036*Math.sin(39*u+6*y)*Math.cos(32*y);
    if (kind==='wood') {
      v += .066*Math.sin(131*u) + .045*Math.sin(410*u+3*Math.sin(121*u));
      v += .087*Math.sin(y*Math.PI) - .12*(1-y);
    }
    if (kind==='wood'||kind==='masonry') {
      v -= .46*Math.exp(-edge*50) + .14*Math.exp(-edge*12);
      v += .24*Math.exp(-(((edge-.031)*95)**2))*(y+.24);
    } else if (kind==='glaze') {
      v = .56 + .43*Math.sin(y*Math.PI) + .026*noise;
    } else {
      const seam = (y*5)%1;
      v += .1*seam-.32*Math.exp(-seam*16);
    }
    const k = (j*res+i)*4;
    data[k] = data[k+1] = data[k+2] = Math.min(255,Math.max(0,v*255));
    data[k+3] = 255;
  }
  const grain = new THREE.DataTexture(data,res,res);
  grain.generateMipmaps = true;
  grain.magFilter = THREE.LinearFilter;
  grain.minFilter = THREE.LinearMipmapLinearFilter;
  grain.anisotropy = 4;
  grain.needsUpdate = true;
  const mat = new THREE.MeshStandardMaterial({map:grain,roughness:kind==='glaze' ? .36 : .84});
  // The original GLBs already have painted highlights. Add soft bounce light
  // only to the unbaked geometry on the shadowed west and north elevations.
  mat.onBeforeCompile = shader => {
    const hook = '#include <lights_fragment_end>';
    shader.fragmentShader = shader.fragmentShader.replace(hook,hook + `
      vec3 fill = normalize(mat3(viewMatrix)*vec3(.85,.63,-.42));
      float key = max(dot(normal,fill),0.);
      reflectedLight.indirectDiffuse += diffuseColor.rgb*vec3(1.,.96,.89)*(.12+.56*key);
      reflectedLight.directSpecular += vec3(1.,.82,.64)*(.32-roughnessFactor*.34)*
        pow(max(dot(normal,normalize(fill+normalize(vViewPosition))),0.),29.);
    `);
  };
  surfaces.set(kind,mat);
  return mat;
}

export function kiln(seed) {
  const batches = new Map(), group = new THREE.Group();
  const boxShape = new THREE.BoxGeometry();
  const timber = new THREE.BoxGeometry();
  const bead = new THREE.SphereGeometry(.5, 12, 8);
  const fleck = new THREE.SphereGeometry(.5, 7, 4);
  const tube = new THREE.CylinderGeometry(.5, .5, 1, 12);
  const pot = new THREE.CylinderGeometry(.5, .36, 1, 14);
  const cap = new THREE.CylinderGeometry(.5, .5, 1, 10, 1, false, 0, Math.PI);
  const dummy = new THREE.Object3D();
  function random() {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  }
  function place(shape, color, x,y,z, w,h,d, rx=0,ry=0,rz=0) {
    if (!batches.has(shape)) batches.set(shape, []);
    dummy.position.set(x,y,z);
    dummy.rotation.set(rx,ry,rz);
    dummy.scale.set(w,h,d);
    dummy.updateMatrix();
    const tint = new THREE.Color(color).multiplyScalar(.91 + .14 * random());
    batches.get(shape).push([dummy.matrix.clone(), tint]);
  }
  const box = (color,...args) => place([wood,trim,dark].includes(color)?timber:boxShape,color,...args);
  const ball = (color,x,y,z,w,h,d,...angles) =>
    place(Math.max(w,h,d)<.19 ? fleck : bead,color,x,y,z,w,h,d,...angles);
  const round = (...args) => place(tube, ...args);
  function finish() {
    for (const [shape, items] of batches) {
      const mat = finishMaterial(shape===timber?'wood':shape===boxShape?'masonry':shape===cap?'tile':'glaze');
      const mesh = new THREE.InstancedMesh(shape,mat,items.length);
      items.forEach(([matrix,tint],i) => {
        mesh.setMatrixAt(i,matrix);
        mesh.setColorAt(i,tint);
      });
      mesh.castShadow = mesh.receiveShadow = true;
      group.add(mesh);
    }
    return group;
  }

  function brickwork(x,y,z,w,h,d) {
    box(0xb4785e,x,y,z,w,h,d-.067);
    const rows = Math.max(1,Math.round(h/.225));
    const step = h / rows;
    const len = w / Math.max(1,Math.round(w/.51));
    for (let r=0; r<rows; r++) {
      for (let a=-(r%2)*len/2; a<w-.01; a+=len) {
        const l=Math.max(a,0), u=Math.min(a+len,w);
        for (const side of [-1,1]) {
          box([0xc94b2d,0xcd5033,0xb84028,0xd05833,0xc9492b][Math.floor(random()*5)],
            x-w/2+(l+u)/2,y-h/2+step*(r+.5),z+side*(d/2-.029),
            u-l-.015,step-.014,.058+random()*.015);
        }
      }
    }
  }
  function lattice(x,y,z,w,h,diamond=true) {
    for (const side of [-1,1]) {
      box(trim,x+side*(w/2+.045),y,z,.09,h+.18,.12);
      box(trim,x,y+side*(h/2+.045),z,w,.09,.12);
    }
    if (!diamond) {
      for(let i=1;i<4;i++) box(trim,x+w*(i/4-.5),y,z,.035,h,.05);
      for(let i=1;i<5;i++) box(trim,x,y+h*(i/5-.5),z,w,.035,.05);
      return;
    }
    // Clip each slat to the clear opening. The courtyard remains visible through it.
    const n=Math.ceil((w+h)/.42);
    for (let i=1;i<n;i++) {
      const k=(w+h)*i/n, a=Math.max(0,k-h), b=Math.min(w,k);
      for (const s of [-1,1]) {
        box(0xc27b43,x+s*((a+b)/2-w/2),y+k-(a+b)/2-h/2,z+s*.015,
          (b-a)*Math.SQRT2,.041,.052,0,0,-s*Math.PI/4);
      }
    }
  }

  // Two pitches of pantiles. The semicircular covers and end discs are separate
  // from the roof bed so the ridges cast thin shadows on the valleys.
  function roof(x,y,z,w,depth,rise,bays) {
    const run=depth/2, pitch=Math.atan2(rise,run), len=Math.hypot(run,rise);
    const count=Math.round(w/.255), step=w/count;
    for(const s of [-1,1]) {
      const cz=z+s*run/2;
      box(0x96381c,x,y-rise/2-.08,cz,w,.16,len,s*pitch);
      box(wood,x,y-rise-.15,z+s*(run-.08),w,.18,.15);
      box(0xe49a5c,x,y-rise-.19,z+s*(run-.008),w,.035,.03);
      for(let i=0;i<count;i++) {
        const cx=x-w/2+(i+.5)*step;
        // Local +X half-cylinder rotated into the upward-facing half of the slope.
        place(cap, i%4===0?0xe76630:tile,cx,y-rise/2,cz,step*.91,len+.04,.22,
          halfPi+s*pitch,halfPi,0);
        round(0x953620,cx,y-rise-.01,z+s*run,.18,.064,.18,halfPi);
        round(0xe1874c,cx,y-rise-.01,z+s*(run+.037),.118,.022,.118,halfPi);
      }
      for (let j=1;j<Math.ceil(len/.42);j++) {
        const t=j/Math.ceil(len/.42);
        box(0xb74924,x,y-t*rise+.081,z+s*run*t,w,.048,.036,s*pitch);
      }
      for(let b=0;b<=bays;b++) {
        const cx=x+(b/bays-.5)*(w-.18);
        box(stone,cx,y-rise/2+.046,cz,.196,.23,len+.13,s*pitch);
        box(chalk,cx,y-rise/2+.166,cz,.21,.065,len+.15,s*pitch);
        box(stone,cx,y-rise+.09,z+s*run,.22,.39,.21);
        box(chalk,cx,y-rise+.29,z+s*run,.25,.074,.24);
      }
    }
    box(ink,x,y+.085,z,w,.21,.27);
    box(chalk,x,y+.208,z,w,.091,.32);
    for(let b=0;b<=bays;b++) {
      const cx=x+(b/bays-.5)*(w-.18);
      for(const s of [-1,1]) {
        if ((b===0 && s<0) || (b===bays && s>0)) continue;
        box(chalk,cx+s*.29,y+.279,z,.64,.094,.3,0,0,-s*.21);
      }
      box(stone,cx,y+.29,z,.22,.37,.34);
      box(chalk,cx,y+.48,z,.26,.086,.38);
      ball(chalk,cx,y+.579,z,.18,.22,.21);
    }
  }

  function lantern(x,y,z) {
    round(wood,x,y+.45,z,.035,.47,.035);
    ball(0xd72516,x,y,z,.54,.71,.54);
    for(let j=-2;j<=2;j++) {
      const d=.55*Math.sqrt(1-(j*.115/.355)**2);
      round(j===0?0xf38b34:0xe5481c,x,y+j*.115,z,d,.021,d);
    }
    for(const s of [-1,1]) {
      round(gold,x,y+s*.327,z,.24,.065,.24);
      round(wood,x,y+s*.373,z,.18,.04,.18);
    }
    ball(gold,x,y-.43,z,.118,.12,.118);
    place(pot,red,x,y-.59,z,.08,.24,.08,Math.PI);
  }
  function flowers(x,z,index) {
    const color=index%2?chalk:0xb4683a;
    place(pot,color,x,.48,z,.57,.56,.57);
    round(index%2?ink:trim,x,.747,z,.62,.083,.62);
    round(dark,x,.79,z,.54,.02,.54);
    for(let j=0;j<10;j++) {
      const a=j*2.4, q=.18+random()*.16;
      const u=x+Math.sin(a)*q,v=z+Math.cos(a)*q;
      ball(j%2?0x507b39:0x779535,u,.94+random()*.15,v,.17,.15,.49,-.6,a);
      const h=1.135+random()*.16;
      const petal=index%2?0xf26579:0xffbb58;
      for(let k=0;k<5;k++) {
        const angle=k*2*Math.PI/5;
        ball(petal,u+.066*Math.cos(angle),h+.052*Math.sin(angle),v-.048*Math.sin(angle),.106,.1,.102);
      }
      ball(0xffdb7a,u,h+.029,v+.032,.087,.086,.087);
    }
  }
  function jar(x,y,z,id,s) {
    const glaze=[0xe9c993,0xe8e1cd,0x518b7f,0xbc5934,0xe1a334][id%5];
    ball(glaze,x,y+.178*s,z,.315*s,.35*s,.315*s);
    round(glaze,x,y+.333*s,z,.18*s,.096*s,.18*s);
    round(id%2?ink:gold,x,y+.38*s,z,.233*s,.049*s,.233*s);
    round(id%2?ink:wood,x,y+.015*s,z,.196*s,.05*s,.196*s);
    round(id%2?ink:gold,x,y+.19*s,z,.318*s,.035*s,.318*s);
    for (let i=-2;i<=2;i++) {
      const a=i*.52;
      ball(id%2?ink:wood,x+Math.sin(a)*.144*s,y+.246*s,z+Math.cos(a)*.144*s,.037*s,.044*s,.037*s);
    }
    ball(gold,x,y+.432*s,z,.08*s,.083*s,.08*s);
  }
  return {box,round,ball,brickwork,roof,lattice,flowers,lantern,jar,finish};
}

function signs(group, centers) {
  const labels=['蒸笼铺','刺桐茶庄','德化瓷','香铺','泉南茶行','古早糕点'];
  const canvas=document.createElement('canvas');
  canvas.width=512;
  canvas.height=128*labels.length;
  const ctx=canvas.getContext('2d');
  const material=new THREE.MeshStandardMaterial({roughness:.83});
  labels.forEach((name,i)=>{
    const y=i*128;
    ctx.fillStyle=[ '#22424d','#64281f','#173b42'][i%3];
    ctx.fillRect(0,y,512,128);
    ctx.strokeStyle='#d29a51';
    ctx.lineWidth=3;
    ctx.strokeRect(7,y+7,498,114);
    ctx.strokeRect(13,y+13,486,102);
    ctx.textBaseline='middle';
    ctx.textAlign='center';
    ctx.font='bold 79px KaiTi, STKaiti, SimSun, serif';
    ctx.fillStyle='#ffe3a3';
    ctx.fillText(name.split('').join(' '),256,y+68,392);
    for(const x of [37,475]) {
      ctx.save();
      ctx.translate(x,y+64);ctx.rotate(Math.PI/4);
      ctx.strokeRect(-10,-10,20,20);
      ctx.restore();
    }
    const panel=new THREE.PlaneGeometry(1.82,.455);
    const uv=panel.attributes.uv;
    for(let j=0;j<uv.count;j++) uv.setY(j,(uv.getY(j)+labels.length-1-i)/labels.length);
    const sign=new THREE.Mesh(panel,material);
    sign.position.set(centers[i],3.875,3.297);
    sign.receiveShadow=true;
    group.add(sign);
  });
  material.map=new THREE.CanvasTexture(canvas);
  material.map.colorSpace=THREE.SRGBColorSpace;
  material.map.anisotropy=4;
}

function westMarket() {
  const {box,round,brickwork,roof,lattice,flowers,lantern,jar,finish}=kiln(7);
  // A07 has six contiguous storefronts and a lower, open court behind them.
  box(stone,0,.105,0,20,.21,8.6);
  for(let i=0;i<32;i++) box(chalk,-10+(i+.5)*.625,.21,3.705,.615,.145,1.18);
  brickwork(0,3.33,-3,19.78,6.28,2.02);
  roof(0,7.31,-2.87,20,2.8,.96,5);
  for(const side of [-1,1]) {
    box(clay,side*9.765,2.7,-.2,.42,5.36,7.35);
    for(let j=0;j<19;j++) {
      for(let i=0;i<14;i++) {
        const z=-3.75+.509*i+(j%2)*.226;
        box(j%3?0xca4a2c:0xc34125,side*9.984,1.156+j*.222,z,.04,.205,.49);
      }
    }
    box(dark,side*10.012,3.19,1.92,.07,1.36,1.44);
    for(const s of [-1,1]) {
      box(chalk,side*10.04,3.19+s*.72,1.92,.126,.14,1.68);
      box(chalk,side*10.04,3.19,1.92+s*.77,.126,1.36,.142);
      for(let k=-1;k<=1;k++) {
        const h=1.34-Math.abs(k)*.67;
        box(trim,side*10.083,3.19+k*.335,1.92+s*k*.335,.06,.063,h*Math.SQRT2,s*Math.PI/4);
      }
    }
    box(stone,side*9.77,.56,-.18,.46,.99,7.46);
    box(chalk,side*9.77,5.4,-.23,.46,.14,7.42);
    box(clay,side*9,2.85,-.79,1.73,5.5,2.64);
    roof(side*9,6.25,-.87,1.95,2.94,.65,1);
  }
  for(let i=-2;i<=2;i++) {
    box(dark,i*3.96,4.55,-1.95,1.36,1.55,.1);
    lattice(i*3.96,4.55,-1.847,1.35,1.54);
    const x=i*3.96;
    box(dark,x,3.166,-4.04,1.76,1.88,.09);
    lattice(x,3.166,-4.131,1.66,1.77,i%2===0);
    for(const s of [-1,1]) {
      box(chalk,x+s*.988,3.166,-4.128,.127,2.205,.194);
      box(chalk,x,3.166+s*1.043,-4.128,1.88,.133,.19);
    }
  }
  box(dark,0,2.86,1.34,19.68,5.24,1.38);
  brickwork(0,4.89,2.46,19.75,1.62,1.05);
  roof(0,6.22,2,20,3.51,.85,6);
  box(wood,0,4.15,3,19.8,.23,.32);
  box(gold,0,4.23,3.169,19.8,.04,.041);
  const unit=3.26;
  const centers=[];
  for(let i=0;i<=6;i++) {
    const x=(i-3)*unit;
    brickwork(x,2.975,2.72,.39,4.64,1.16);
    box(stone,x,.71,2.83,.45,.85,1.18);
    box(chalk,x,1.14,2.91,.47,.12,1.06);
    box(chalk,x,4.24,3.04,.44,.21,.85);
    box(stone,x,5.08,3.27,.34,.54,.66);
    box(chalk,x,5.21,3.29,.38,.13,.76);
    if(i!==0) flowers(x,3.79,i);
    if(i===6) break;
    const cx=x+unit/2;
    centers.push(cx);
    for(const s of [-1,1]) {
      box(wood,cx+s*1.32,2.19,2.71,.17,3.84,.76);
      box(gold,cx+s*1.32,3.54,2.75,.19,.079,.81);
      box(dark,cx+s*.98,4.75,3,.51,.79,.07);
      lattice(cx+s*.98,4.75,3.06,.51,.79,false);
    }
    box(dark,cx,4.75,3,1.08,.79,.07);
    lattice(cx,4.75,3.06,1.08,.79);
    box(trim,cx,3.88,3.16,2.01,.54,.26);
    // Fabric canopy, piping, and scalloped hem.
    const fabric=[0xb43735,0xd44839,0xbd512d,0xcd3135,0xae2926,0xce563a][i];
    box(fabric,cx,3.435,3.56,2.74,.065,1.19,.415);
    for(let j=0;j<=8;j++) {
      const xx=cx+(j-4)*.34;
      box(gold,xx,3.472,3.576,.026,.016,1.19,.415);
      if(j===8) break;
      box(fabric,xx+.17,3.148,4.103,.34,.16,.057);
      round(fabric,xx+.17,3.085,4.103,.34,.056,.166,halfPi);
      box(gold,xx+.17,3.175,4.14,.34,.025,.023);
    }
    box(wood,x,3.81,3.62,.106,.115,.82);
    lantern(x,3.079,3.94);
    // Narrow folding door and a shadowed set of shelves receding behind the counter.
    const hand=i%2?1:-1, door=cx-.89*hand, shop=cx+.346*hand;
    box(wood,door,1.8,2.44,.717,3.04,.19);
    box(0x49231b,door,2.2,2.545,.596,1.68,.055);
    lattice(door,2.2,2.608,.52,1.58,false);
    box(trim,door,.86,2.56,.58,.82,.09);
    box(wood,door,.86,2.615,.48,.71,.044);
    round(gold,door+.18*hand,1.31,2.67,.065,.097,.065,halfPi);
    box(0x472318,shop,1.83,2.13,1.73,3.1,.15);
    for(let r=0;r<3;r++) {
      const y=1.11+.637*r;
      box(trim,shop,y,2.432,1.76,.099,.564);
      box(gold,shop,y+.037,2.716,1.74,.022,.021);
      for(let j=0;j<4;j++) jar(shop+(j-1.5)*.396,y+.06,2.46,
        i===2?1:(i+r+j)%5,.84+((j+r+i)%3)*.148);
    }
    box(wood,shop,.825,3.404,1.7,1,.708);
    box(trim,shop,1.341,3.404,1.79,.123,.809);
    for(const s of [-1,1]) {
      box(trim,shop+.398*s,.848,3.772,.761,.799,.064);
      box(wood,shop+.398*s,.848,3.813,.661,.703,.04);
      round(gold,shop+.1*s,.918,3.853,.087,.06,.087,halfPi);
    }
    for(let j=-1;j<=1;j++) {
      const xx=shop+j*.51;
      if(i===0 || i===5) {
        for(let l=0;l<2+(j===0);l++) {
          round(0xe7ae5f,xx,1.496+l*.18,3.434,.457,.177,.457);
          round(0x98542c,xx,1.565+l*.18,3.434,.465,.024,.465);
        }
      } else jar(xx,1.42,3.46,i===2?1:i+j,1.19+(j===0?.27:0));
    }
  }
  const group=finish();
  signs(group,centers);
  return group;
}

function northWall() {
  const {box,brickwork,lattice,round,roof,ball,finish}=kiln(4);
  const count=11, step=50/count;
  for(let i=0;i<count;i++) {
    const x=(i-5)*step;
    box(stone,x,.23,0,step-.006,.46,.68);
    for (let j=-2;j<=2;j++) box(0xc3aa93,x+j*step/5,.309,0,step/5-.018,.269,.719);
    box(chalk,x,.483,0,step-.006,.076,.764);
    const w=i%2?1.39:1.07;
    for(const s of [-1,1]) {
      brickwork(x+s*(step+w)/4,1.158,0,(step-w)/2,1.295,.57);
      box(chalk,x+s*(w/2+.043),1.17,0,.121,1.12,.704);
    }
    brickwork(x,.615,0,w,.21,.57);
    brickwork(x,1.708,0,w,.206,.57);
    for (const s of [-1,1]) box(chalk,x,1.163+s*.466,0,w+.25,.102,.762);
    lattice(x,1.163,0,w-.11,.773);
    box(ink,x,1.824,0,step-.008,.081,.75);
  }
  for(let i=0;i<=count;i++) {
    const x=step*(i-count/2);
    brickwork(x,1.08,0,.382,1.687,.898);
    box(stone,x,.24,0,.5,.48,1.03);
    box(chalk,x,.489,0,.478,.105,.983);
    box(chalk,x,1.79,0,.478,.155,1.05);
    for(const s of [-1,1]) {
      box(ink,x,1.272,s*.458,.233,.233,.061,0,0,Math.PI/4);
      round(gold,x,1.272,s*.487,.086,.049,.086,halfPi);
      for(let j=0;j<6;j++) {
        const a=j*Math.PI/3;
        ball(chalk,x+.078*Math.sin(a),1.272+.078*Math.cos(a),s*.497,.039,.079,.034,0,0,-a);
      }
    }
  }
  roof(0,2.1,0,50.48,1.18,.198,11);
  return finish();
}

export function rebuiltAsset(id) {
  if(id==='A07') return westMarket();
  if(id==='A04c') return northWall();
  return null;
}

// Locations measured inside the stone surrounds of the two original facades.
// Each repeated shop uses the local frame, including the opposite row at 180°.
const windows = {
  A05: [
    [-7.628,2.542,3.555,1.12,1.44],
    [-4.891,2.519,3.589,1.94,1.42],
    [ 8.324,2.519,3.148,1.37,1.13],
  ],
  A05b: [
    [-5.095,5.375,3.332,1.05,.935],
    [-2.168,2.537,3.399,.714,1.10],
    [ 7.192,2.537,3.22,.914,1.095],
  ],
};

export function windowInserts(id,size) {
  if (!windows[id]) return null;
  const {box,round,lattice,finish}=kiln(5);
  for(const [x,y,z,w,h] of windows[id]) {
    box(0x381b15,x,y,z,w+.133,h+.125,.042);
    lattice(x,y,z+.073,w,h);
    box(wood,x,y,z+.141,.277,.277,.061,0,0,Math.PI/4);
    box(gold,x,y,z+.177,.219,.219,.025,0,0,Math.PI/4);
    box(clay,x,y,z+.195,.153,.153,.019,0,0,Math.PI/4);
    round(gold,x,y,z+.217,.091,.036,.091,halfPi);
  }
  const result=finish();
  const [w,d]=id==='A05'?[22.2,8.1]:[17.5,8];
  result.scale.set(size[0]/w,size[2]/8,size[1]/d);
  return result;
}

