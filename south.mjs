import * as THREE from 'three';
import { kiln } from './architecture.mjs';

// Coordinates are in the original A05 / A05b local frame, before the second
// row of shops is widened and turned. Keep the carved gables and brick wings.
const designs = {
  A05: { width:22.2, depth:8.1, bays:[
    [2.35,8.49,4.405,'泉南饼铺','桔红糕',0xb82926,0],
  ], rear:[
    [.33,13.82,4.956],
  ] },
  A05b: { width:17.5, depth:8, bays:[
    [-5.46,5.23,4.24,'茉莉茶铺','安溪茶庄',0xe69924,1],
    [2.63,7.10,4.405,'海丝香行','刺桐布庄',0xc33730,2],
  ], rear:[
    [-3.63,9.19,4.18,'巷口茶点','四季糕铺',0xa93829,0],
    [5.43,5.309,4.82,'清源茶社','山间茶舍',0xd49c37,1],
  ] },
};
const wood=0x71331f, trim=0xa9552a, dark=0x391b18, gilt=0xeeb15a;
const ivory=0xeed5aa, jade=0x20574b, red=0xab2d1f;
const half=Math.PI/2;
const cutGeometry=new WeakMap();

// Cut out only the old warped display bays. A triangle spanning an opening
// is split at the jamb, with normals and UVs interpolated along the edge.
function carve(source,{bays,rear}) {
  if(cutGeometry.has(source)) return cutGeometry.get(source);
  const {position,normal,uv}=source.attributes;
  const vertex=i=>[position.getX(i),position.getY(i),position.getZ(i),
    normal.getX(i),normal.getY(i),normal.getZ(i),uv.getX(i),uv.getY(i)];
  const indices=source.index.array, positions=[], normals=[], tex=[];
  function emit(poly) {
    for(let i=1;i<poly.length-1;i++) {
      for(const p of [poly[0],poly[i],poly[i+1]]) {
        positions.push(p[0],p[1],p[2]);
        normals.push(p[3],p[4],p[5]);
        tex.push(p[6],p[7]);
      }
    }
  }
  // A back-facing bay has both X and Z reversed in the source mesh.
  const opening=(list,side)=>list.map(([cx,w,top])=>[
    [0,1,side*cx-w/2+.075],[0,-1,side*cx+w/2-.075],
    [1,1,.165],[1,-1,top-.058],[2,side,side*1.51],
  ]);
  const cuts=[...opening(bays,1),...opening(rear,-1)];
  function subtract(poly,cut) {
    if(poly.length<3) return;
    if(cut===cuts.length) return emit(poly);
    for(const [axis,sign,edge] of cuts[cut]) {
      const inside=[], outside=[];
      let a=poly[poly.length-1], u=(a[axis]-edge)*sign;
      for(const b of poly) {
        const v=(b[axis]-edge)*sign;
        if((u>=0)!==(v>=0)) {
          const p=a.map((x,j)=>x+(b[j]-x)*u/(u-v));
          inside.push(p);
          outside.push(p);
        }
        (v>=0?inside:outside).push(b);
        a=b; u=v;
      }
      if(outside.length>=3) subtract(outside,cut+1);
      if(inside.length<3) break;
      poly=inside;
    }
  }
  for(let i=0;i<indices.length;i+=3) {
    subtract([vertex(indices[i]),vertex(indices[i+1]),vertex(indices[i+2])],0);
  }
  const result=new THREE.BufferGeometry();
  result.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));
  result.setAttribute('normal',new THREE.Float32BufferAttribute(normals,3));
  result.setAttribute('uv',new THREE.Float32BufferAttribute(tex,2));
  result.computeBoundingSphere();
  cutGeometry.set(source,result);
  return result;
}

function plaque(name,w,color) {
  const canvas=document.createElement('canvas');
  canvas.width=768; canvas.height=128;
  const ctx=canvas.getContext('2d');
  ctx.fillStyle=color; ctx.fillRect(0,0,768,128);
  ctx.strokeStyle='#eeb565'; ctx.lineWidth=3;
  ctx.strokeRect(6,6,756,116); ctx.strokeRect(12,12,744,104);
  ctx.font='bold 82px KaiTi, STKaiti, SimSun, serif';
  ctx.textAlign='center'; ctx.textBaseline='middle';
  ctx.fillStyle='#ffdea2'; ctx.shadowColor='#311005'; ctx.shadowOffsetY=3;
  ctx.fillText([...name].join('  '),384,66,545);
  for(const x of [65,703]) {
    ctx.save(); ctx.translate(x,64); ctx.rotate(Math.PI/4);
    ctx.strokeRect(-18,-18,36,36); ctx.fillRect(-7,-7,14,14); ctx.restore();
  }
  const map=new THREE.CanvasTexture(canvas);
  map.colorSpace=THREE.SRGBColorSpace; map.anisotropy=4;
  const panel=new THREE.Mesh(new THREE.PlaneGeometry(w,.49),
    new THREE.MeshStandardMaterial({map,roughness:.85}));
  panel.receiveShadow=true;
  return panel;
}

function storefront(k,panels,bay,sx,sz,reverse) {
  const [center,width,top,frontName,backName,cloth,kind]=bay;
  const {box,ball,round,lattice,lantern,jar}=k;
  const c=center*sx, w=width*sx, z=3.52*sz, end=z+.49;
  const style=kind+(reverse?3:0);
  const tone=[red,jade,0x285169,0xd2873a,0x276c68,0xad3441][style];
  // Stone threshold, recessed side returns and layered timber lintel.
  box(dark,c,top/2+.05,1.72*sz,w,top-.09,.55*sz);
  box(wood,c,top-.123,2.7*sz,w,.31,1.96*sz);
  box(0xc2987d,c,.115,2.82*sz,w,.23,2.47*sz);
  const n=Math.ceil(w/.71);
  for(let i=0;i<n;i++) box(ivory,c-w/2+(i+.5)*w/n,.246,3.35*sz,w/n-.012,.095,1.4*sz);
  for(const s of [-1,1]) {
    const x=c+s*(w/2-.14);
    box(wood,x,top/2,2.63*sz,.37,top,2.16*sz);
    box(red,x,2.18,z+.045,.356,3.45,.323);
    box(0xd2b59d,x,.455,z+.034,.435,.48,.418);
    for(const y of [.696,.795,3.68,4.11]) box(y===.696?ivory:gilt,x,y,z+.041,.392,.067,.364);
    box(wood,x,3.62,z+.254,.15,.122,.504);
    lantern(x,2.945,z+.386);
  }
  const head=Math.min(top,4.4)-.324;
  if(top>4.53) {
    box(wood,c,4.535,3.32*sz,w,.34,.662*sz);
    box(gilt,c,4.49,3.656*sz,w,.043,.029);
  }
  box(wood,c,head,3.37*sz,w,.684,.626*sz);
  box(trim,c,head-.286,z+.198,w,.064,.096);
  box(gilt,c,head+.253,z+.216,w,.056,.09);
  const name=reverse?backName:frontName;
  const signWidth=Math.min(w*.65,3.23);
  box(dark,c,head,z+.246,signWidth+.126,.59,.148);
  const sign=plaque(name,signWidth,kind===1?'#1b5247':kind===2?'#223a49':'#732a22');
  sign.position.set(c,head,z+.326);
  panels.push(sign);
  for(const s of [-1,1]) {
    const span=w/2-signWidth/2-.44;
    const count=Math.max(1,Math.floor(span/.47));
    for(let i=0;i<count;i++) {
      const x=c+s*(signWidth/2+.165+(i+.5)*span/count);
      box(gilt,x,head,z+.202,.188,.188,.045,0,0,Math.PI/4);
      box(tone,x,head,z+.234,.117,.117,.04,0,0,Math.PI/4);
    }
  }

  // Fabric striped awning. The front rail aligns with the retained C03 string.
  const run=.922, rise=head-.446-3.19;
  const length=Math.hypot(run,rise), slope=Math.atan2(rise,run);
  const aw=w-1.01, stripes=Math.max(7,Math.round(aw/.426));
  const fabric=reverse?[0xa33124,0xbe4723,0x2e7269][kind]:cloth;
  const cy=3.19+rise/2, cz=end-run/2;
  box(fabric,c,cy,cz,aw,.064,length,slope);
  for(let i=0;i<stripes;i++) {
    const step=aw/stripes, x=c-aw/2+(i+.5)*step;
    for(const side of [-1,1]) box(gilt,x+side*step*.412,cy+.04*Math.cos(slope),cz+.04*Math.sin(slope),
      .017,.013,length,slope);
    box(fabric,x,3.132,end,step,.144,.08);
    round(fabric,x,3.066,end,step,.079,.132,half);
    box(gilt,x,3.135,end+.043,step,.025,.025);
  }
  box(trim,c,3.07,end-.065,aw+.12,.084,.102);
  for(const s of [-1,1]) {
    const x=c+s*aw/2;
    box(wood,x,cy-.071,cz,.077,.086,length,slope);
    round(gilt,x,3.072,end,.109,.113,.109,half);
  }
  // Sliding door leaves frame the open counter.
  const leaf=w>6?.827:.622;
  for(const s of [-1,1]) {
    const x=c+s*(w/2-.324-leaf/2);
    box(wood,x,1.984,2.526*sz,leaf,3.38,.89*sz);
    box(0x381917,x,2.319,3*sz,leaf-.07,1.99,.1);
    lattice(x,2.319,3*sz+.091,leaf-.193,1.81,kind===2);
    box(trim,x,.834,3*sz,leaf-.07,.928,.14);
    box(wood,x,.834,3*sz+.077,leaf-.171,.801,.084);
    round(gilt,x-s*.128,1.212,3*sz+.14,.08,.064,.08,half);
  }

  function goods(x,y,depth,i) {
    const color=[tone,ivory,0xe5ad50,jade,red][i%5];
    if(style===1 || style===4) {
      // Lidded tea cannisters with an inset paper label.
      round(color,x,y+.196,depth,.343,.387,.343);
      for(const h of [.026,.364,.409]) round(gilt,x,y+h,depth,.355,.025,.355);
      box(ivory,x,y+.196,depth+.17,.147,.188,.02);
      box(red,x,y+.196,depth+.19,.071,.071,.024,0,0,Math.PI/4);
    } else if(style===5) {
      for(let j=-1;j<=1;j++) {
        const xx=x+j*.098, yy=y+(j===0?.309:.113);
        round(j===0?ivory:color,xx,yy,depth,.207,.42,.207,half);
        round(trim,xx,yy,depth+.218,.086,.021,.086,half);
      }
    } else if(style===2) {
      if(i%3!==0) jar(x,y,depth,i%4,1);
      else {
        round(jade,x,y+.131,depth,.256,.253,.256);
        round(gilt,x,y+.251,depth,.28,.043,.28);
        for(let j=-2;j<=2;j++) box(trim,x+j*.043,y+.342,depth,.023,.391,.022,0,0,-j*.069);
      }
    } else {
      const rows=i%3===0?2:1;
      for(let j=0;j<rows;j++) {
        box(j?color:0xe1a758,x,y+.105+j*.204,depth,.447,.194,.327);
        box(red,x,y+.106+j*.204,depth,.086,.197,.334);
        box(gilt,x,y+.106+j*.204,depth+.168,.067,.066,.022,0,0,Math.PI/4);
      }
    }
  }
  const shelves=w-2*leaf-.609;
  const bays=Math.max(2,Math.round(shelves/1.794));
  const spacing=shelves/bays;
  box(dark,c,1.962,2.08*sz,shelves,3.35,.193*sz);
  for(let i=0;i<=bays;i++) {
    const x=c-shelves/2+i*spacing;
    box(wood,x,2.242,2.432*sz,.113,2.56,.59*sz);
    if(i===bays) break;
    const cells=Math.max(2,Math.floor((spacing-.12)/.479));
    for(let r=0;r<3;r++) for(let j=0;j<cells;j++) {
      goods(x+.063+(j+.5)*(spacing-.126)/cells,1.291+r*.638,2.439*sz,j+i+r);
    }
  }
  for(let r=0;r<3;r++) {
    const y=1.246+r*.638;
    box(trim,c,y,2.42*sz,shelves,.09,.62*sz);
    box(gilt,c,y,2.735*sz,shelves,.023,.03);
  }

  // Framed cabinet faces and brass pulls.
  const counter=shelves-.138;
  box(wood,c,.761,3.249*sz,counter,.943,.772*sz);
  box(trim,c,1.246,3.249*sz,counter+.11,.137,.84*sz);
  box(gilt,c,1.201,3.675*sz,counter+.093,.018,.016);
  const panelsCount=Math.max(2,Math.round(counter/1.03)), face=counter/panelsCount;
  for(let i=0;i<panelsCount;i++) {
    const x=c-counter/2+(i+.5)*face;
    box(trim,x,.771,3.643*sz,face-.047,.721,.074);
    box(wood,x,.771,3.684*sz,face-.137,.632,.059);
    box(gilt,x,.788,3.722*sz,.234,.234,.047,0,0,Math.PI/4);
    box(tone,x,.788,3.754*sz,.176,.176,.038,0,0,Math.PI/4);
    round(gilt,x,.789,3.786*sz,.086,.051,.086,half);
  }
  const groups=Math.floor(counter/.798);
  for(let i=0;i<groups;i++) {
    const x=c-counter/2+(i+.5)*counter/groups;
    if((style===0||style===3) && i%2===0) {
      const count=style===0?2:1;
      for(let n=0;n<count;n++) {
        const h=1.318+n*.15;
        round(0xe6a955,x,h+.071,3.243*sz,.6,.15,.6);
        round(trim,x,h+.129,3.243*sz,.61,.025,.61);
      }
      for(let j=-1;j<=1;j++) for(const s of [-1,1]) {
        const h=1.344+count*.15;
        ball(style===0?0xffdf9e:0xf39638,x+j*.163,h,3.243*sz+s*.095,.168,.125,.17);
        round(0xb8481d,x+j*.163,h+.059,3.243*sz+s*.095,.045,.009,.045);
      }
    } else if(style===1 || style===4) {
      round(0xc6884c,x,1.34,3.251*sz,.634,.052,.634);
      ball(tone,x,1.49,3.251*sz,.369,.265,.369);
      round(gilt,x,1.621,3.251*sz,.246,.032,.246);
      ball(gilt,x,1.666,3.251*sz,.088,.083,.088);
      round(tone,x-.18,1.549,3.251*sz,.072,.199,.077,0,0,.802);
      ball(tone,x+.18,1.544,3.251*sz,.138,.161,.059);
    } else goods(x,1.315,3.249*sz,i+1);
  }
}

// A narrow service lane faces the courtyard wall. Keep its wider double
// doors and raised sills distinct from the open counters along the street.
function serviceCourt(k,signs,[cx,width,top],sx,sz,reverse) {
  const {box,round,ball,brickwork,lattice,lantern}=k;
  const x=cx*sx, w=width*sx, z=3.02*sz;
  box(0xc5a68b,x,.113,2.812*sz,w,.226,2.4*sz);
  const slabs=Math.ceil(w/.73);
  for(let i=0;i<slabs;i++) {
    box(ivory,x+(i+.5-slabs/2)*w/slabs,.259,3.362*sz,w/slabs-.011,.094,1.314*sz);
  }
  box(0xba9984,x,.766,2.325*sz,w,.935,1.47*sz);
  box(ivory,x,1.207,2.354*sz,w,.094,1.475*sz);
  brickwork(x,3.112,2.301*sz,w,3.796,1.426*sz);
  const door=2.459;
  for(const s of [-1,1]) {
    const center=x+s*door/4;
    box(wood,center,2.13,z+.132,door/2-.012,3.655,.235);
    for(let i=0;i<5;i++) box(0x8d3522,center+(i-2)*.218,2.08,z+.249,.211,3.242,.041);
    for(const h of [.512,1.109,2.43,3.651]) {
      box(trim,center,h,z+.291,1.143,.115,.085);
      for(const u of [-.441,0,.441]) round(gilt,center+u,h,z+.349,.061,.037,.061,half);
    }
    const pull=x+s*.259;
    box(gilt,pull,1.913,z+.316,.279,.279,.062,0,0,Math.PI/4);
    round(wood,pull,1.913,z+.352,.204,.053,.204,half);
    ball(gilt,pull,1.916,z+.407,.122,.125,.152);
    for(let i=0;i<12;i++) {
      const a=i*Math.PI/6;
      box(gilt,pull+Math.cos(a)*.093,1.828+Math.sin(a)*.093,z+.472,.038,.054,.037,0,0,a);
    }
    for(const offset of [door/2+.118,w/2-.149]){
      const p=x+s*offset;
      box(wood,p,top/2,2.49*sz,.354,top,1.729*sz);
      box(red,p,2.307,z+.315,.269,3.404,.145);
      box(ivory,p,.554,z+.178,.399,.5,.5);
      box(gilt,p,.852,z+.329,.319,.089,.163);
      box(wood,p,3.977,z+.482,.123,.124,.525);
      lantern(p,3.301,z+.655);
    }
    const span=w/2-door/2-.71;
    for(let j=0;j<2;j++) {
      const p=x+s*(door/2+.355+span*(j+.5)/2);
      const clear=span/2-.513;
      box(dark,p,2.583,z+.055,clear+.216,1.967,.149);
      for (const t of [-1,1]) {
        box(ivory,p+t*(clear/2+.147),2.583,z+.131,.138,2.101,.231);
        box(ivory,p,2.583+t*1.01,z+.124,clear+.412,.113,.262);
      }
      lattice(p,2.583,z+.178,clear,1.719,j===0);
      box(trim,p,2.583,z+.236,.097,1.721,.073);
    }
  }
  box(wood,x,4.214,z+.101,w,.533,.703);
  box(gilt,x,4.014,z+.463,w,.046,.042);
  box(gilt,x,4.415,z+.463,w,.046,.042);
  const sign=plaque(reverse?'南街小院':'泉南小院',2.739,'#25463f');
  sign.position.set(x,4.222,z+.505);
  signs.push(sign);
  // Shallow projection of terracotta drip tiles below the original gable.
  box(0xb03923,x,4.677,z+.466,w,.138,1.095,.266);
  const tiles=Math.ceil(w/.267);
  for(let i=0;i<tiles;i++) {
    const p=x+(i+.5-tiles/2)*w/tiles;
    round(0xd2532b,p,4.744,z+.49,.204,1.104,.204,half+.266);
    round(0x9b3d20,p,4.599,z+1.029,.168,.048,.168,half);
  }
}

// The original roof and masonry remain the structural base.
export function southDetail(id,size,placementId,fit) {
  const design=designs[id];
  if(!design || !fit) return null;
  fit.traverse(obj=>{
    if(obj.isMesh) obj.geometry=carve(obj.geometry,design);
  });
  const k=kiln(id==='A05'?51:52), panels=[];
  const reverse=placementId.endsWith('.02');
  for(const bay of design.bays) {
    storefront(k,panels,bay,size[0]/design.width,size[1]/design.depth,reverse);
  }
  if(id==='A05b') {
    // The old pots were partly inside the openings. Reconnect the remaining
    // foliage to a planter at each newly fitted jamb.
    for(const u of [-8.37,-1.22]) {
      const x=u*size[0]/design.width, z=3.748*size[1]/design.depth;
      k.box(0xbb947a,x,.093,z,.574,.186,.575);
      k.round(0xa85532,x,.383,z,.421,.421,.421);
      k.round(0xcd784b,x,.582,z,.477,.088,.477);
      k.round(dark,x,.63,z,.41,.018,.41);
      for(let j=0;j<8;j++) {
        const a=j*2.399, xx=x+.161*Math.sin(a), zz=z+.161*Math.cos(a);
        k.ball(j%2?0x628530:0x839b37,xx,.765,zz,.149,.139,.431,-.766,a);
        if(j%2) k.ball(reverse?0xffaf54:0xec657c,xx,.908,zz,.172,.141,.169);
      }
    }
  }
  const group=k.finish();
  group.add(...panels);
  const rear=kiln(id==='A05'?151:152), signs=[];
  for(const bay of design.rear) {
    const build=id==='A05'?serviceCourt:storefront;
    build(rear,signs,bay,size[0]/design.width,size[1]/design.depth,reverse);
  }
  const alley=rear.finish();
  if(signs.length) alley.add(...signs);
  alley.rotation.y=Math.PI;
  group.add(alley);
  group.scale.y=size[2]/8;
  return group;
}
