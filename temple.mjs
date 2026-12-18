import * as THREE from 'three';
import { kiln } from './architecture.mjs';

const gold=0xe5a347, ochre=0xa55a24, iron=0x303733, red=0x8c2118, dark=0x421714;
const angle=Math.PI/2;

// Plaques and carved work sit in local facade coordinates so the text on
// the reverse of the hall is never mirrored by the building's placement.
function plaque(parts, text, y, z, width, height) {
  const {box,round}=parts;
  box(0x521f12,0,y,z-.064,width+.104,height+.086,.14);
  for (const side of [-1,1]) {
    box(ochre,0,y+side*(height/2+.009),z+.008,width+.105,.051,.082);
    box(ochre,side*(width/2+.018),y,z+.008,.056,height,.082);
    for (const edge of [-1,1]) {
      round(gold,edge*(width/2+.018),y+side*height/2,z+.06,.046,.034,.046,angle);
    }
  }
  const canvas = document.createElement('canvas');
  canvas.width=768;
  canvas.height=Math.round(canvas.width*height/width);
  const w=canvas.width,h=canvas.height,c=canvas.getContext('2d');
  c.fillStyle='#251c18';
  c.fillRect(0,0,w,h);
  c.strokeStyle='#cb9544';
  c.lineWidth=4;
  c.strokeRect(6,6,w-12,h-12);
  c.lineWidth=2;
  c.strokeRect(14,14,w-28,h-28);
  for(const cx of [48,w-48]) {
    c.save();
    c.translate(cx,h/2);
    c.rotate(Math.PI/4);
    c.lineWidth=4;
    c.strokeRect(-12,-12,24,24);
    c.strokeRect(-7,-7,14,14);
    c.restore();
  }
  c.textAlign='center';
  c.textBaseline='middle';
  c.font='bold '+Math.min(h*.77,142)+'px KaiTi, STKaiti, SimSun, serif';
  const ink=c.createLinearGradient(0,0,0,h);
  ink.addColorStop(0,'#dc923a');
  ink.addColorStop(.41,'#ffdf92');
  ink.addColorStop(1,'#edaa39');
  c.fillStyle=ink;
  [...text].forEach((letter,i)=>c.fillText(letter,87+(i+.5)*(w-174)/text.length,h*.538,(w-186)/text.length));
  const texture=new THREE.CanvasTexture(canvas);
  texture.colorSpace=THREE.SRGBColorSpace;
  texture.anisotropy=4;
  const face=new THREE.Mesh(new THREE.PlaneGeometry(width,height),new THREE.MeshStandardMaterial({
    map:texture,roughness:.81,emissiveMap:texture,emissive:0x8b7c64,
  }));
  face.position.set(0,y,z+.013);
  return face;
}

function hall(reverse) {
  const p=kiln(reverse?23:17);
  const {box,round,ball}=p;
  const sign=plaque(p,reverse?'海天佛国':'大雄宝殿',5.198,3.625,2.095,.675);
  // Match the four central leaves and the two smaller side entrances.
  for(const mid of [-5.67,0,5.67]) {
    const count=mid===0?4:2;
    const step=mid===0 ? .691 : .637;
    const z=mid===0?2.628:2.494;
    box(0x701a11,mid,1.493,z-.079,count*step+.104,.152,.368);
    box(ochre,mid,1.555,z+.105,count*step+.107,.027,.024);
    for(let i=0;i<count;i++) {
      const x=mid+(i-(count-1)/2)*step, w=step-.075;
      box(red,x,3.016,z-.154,step-.009,2.96,.31);
      box(dark,x,3.694,z+.006,w,1.432,.04);
      box(mid===0?0x542416:0xcf7b32,x,3.694,z+.03,w-.045,1.363,.017);
      for(const s of [-1,1]) {
        box(0xa83120,x+s*(w/2-.004),3.694,z+.05,.052,1.454,.06);
        box(0xb83e21,x,3.694+s*.709,z+.051,w,.05,.064);
        for (const t of [-1,1]) {
          round(gold,x+s*.17,2.805+t*.027,z+.067,.043,.029,.043,angle);
        }
      }
      for(let n=1;n<4;n++) box(0x941e17,x+(n/4-.5)*w,3.694,z+.052,.031,1.38,.052);
      for(let n=1;n<9;n++) box(0xaa331c,x,3.694+(n/9-.5)*1.4,z+.053,w,.031,.052);
      box(0x5d1610,x,2.323,z+.023,w-.031,.796,.067);
      for(const s of [-1,1]) {
        box(ochre,x+s*(w/2-.047),2.323,z+.058,.025,.745,.032);
        box(ochre,x,2.323+s*.363,z+.058,w-.09,.023,.032);
      }
      for(let n=0;n<8;n++) {
        const a=n*Math.PI/4;
        ball(gold,x+.123*Math.sin(a),2.323+.159*Math.cos(a),z+.078,.072,.172,.051,0,0,-a);
      }
      round(ochre,x,2.323,z+.092,.148,.047,.148,angle);
      round(gold,x,2.323,z+.121,.106,.031,.106,angle);
      for(const s of [-1,1]) box(ochre,x,2.297+s*.515,z+.024,w-.09,.048,.067);
    }
    for (const side of [-1,1]) {
      const cx=mid+side*.109;
      round(ochre,cx,2.837,z+.083,.128,.085,.128,angle);
      ball(gold,cx,2.837,z+.131,.092,.092,.078);
    }
  }
  // Matching, stepped stone shoes hide the broken lower facets of the
  // generated octagonal columns without replacing the column shafts.
  for (const side of [-1,1]) for (const cx of [1.958,4.287,8.196]) {
    const x=side*cx,z=reverse?3.19:3.229;
    box(0xc1a78f,x,1.477,z,.901,.179,.947);
    box(0xe4c9ae,x,1.566,z,.925,.061,.959);
    round(0xbd9f84,x,1.65,z,.901,.122,.945);
    round(0xdbc3aa,x,1.718,z,.86,.049,.896);
    round(0xcdb298,x,1.759,z,.811,.051,.83);
  }
  // Carved ceramic end caps follow the straight run only, leaving the
  // original swallowtail ends, ridge sculptures and ornaments intact.
  for(let i=-15;i<=15;i++) {
    const x=.294*i;
    const y=5.795+.034*(x/4.4)**2;
    round(0x933d23,x,y,4.124,.224,.233,.224,angle);
    round(0x425663,x,y,4.247,.193,.042,.193,angle);
    round(0xd59952,x,y,4.278,.119,.031,.119,angle);
    round(0x815433,x,y,4.299,.066,.022,.066,angle);
  }
  // Small bronze studs between the gate and the two projecting side bays.
  for(const s of [-1,1]) for(const x of [2.98,6.804]) {
    for(const h of [5.036,5.30]) box(ochre,x*s,h,3.33,1.385,.033,.077);
    for(let n=-2;n<=2;n++) round(gold,s*x+n*.241,5.17,3.388,.066,.128,.066,angle);
  }
  // The central C03 garland sits just ahead of the tile drip line.
  // Brace its two ends to the fascia; leave the lintel inscription clear.
  if(!reverse) for(const side of [-1,1]) {
    const x=side*6.48;
    box(red,x,5.389,4.31,.117,.135,2.091);
    box(gold,x,5.381,5.289,.143,.157,.074);
    box(0x732219,x,5.07,4.063,.098,.091,1.724,-.347);
    round(0x7f4a27,x,4.81,5.23,.034,1.095,.034);
    ball(gold,x,4.294,5.23,.112,.108,.112);
  }
  const group=p.finish();
  group.add(sign);
  if(reverse)group.rotation.y=Math.PI;
  return group;
}

function gateway(reverse) {
  const p=kiln(reverse?19:13);
  const {box,round,ball}=p;
  const sign=plaque(p,reverse?'平安如意':'开元寺',2.648,reverse ? .997 : 1.115,1.431,.301);
  for(const s of [-1,1]) {
    const z=reverse ? .965 : 1.071;
    box(red,s*.947,2.649,z,.404,.19,.112);
    for(const t of [-1,1]) {
      box(gold,s*.948,2.649+t*.085,z+.055,.398,.014,.021);
      ball(gold,s*.95+t*.107,2.649,z+.064,.118,.047,.036,0,0,t*.33);
    }
    box(ochre,s*.95,2.649,z+.061,.1,.1,.04,0,0,Math.PI/4);
    round(0xffca65,s*.95,2.649,z+.087,.063,.023,.063,angle);
    if (!reverse) {
      for(const h of [.67,.715]) round(ochre,s*1.419,h,.886,.552,.026,.552);
      box(0xae9275,s*1.415,.111,1.313,.436,.108,.032);
      for(let j=-2;j<=2;j++) box(0xead0a6,s*1.415+.079*j,.111,1.332,.049,.049,.018,0,0,Math.PI/4);
    }
  }
  const group=p.finish();
  group.add(sign);
  if(reverse) group.rotation.y=Math.PI;
  return group;
}

// Each tower's five eaves sit at different heights. Keep the bells under
// the stone corners and the reliefs in the previously blank base panels.
function pagoda(west) {
  const {box,round,ball,finish}=kiln(west?2:3);
  const levels=west
    ? [[4.49,2.215],[7.04,2.092],[9.41,1.926],[11.77,1.75],[13.88,1.617]]
    : [[4.52,2.207],[6.82,2.074],[8.99,1.93],[11.01,1.768],[12.84,1.562]];
  const depth=west?[1.885,1.994,1.877,2.025,1.93,2.046,1.925,2.052]
                  :[1.771,1.826,1.78,1.84,1.756,1.829,1.779,1.844];
  for(let k=0;k<8;k++) {
    const a=k*Math.PI/4, sa=Math.sin(a), ca=Math.cos(a);
    const r=depth[k], y=1.274;
    const slab=(col,u,v,w,b,h,d)=>box(col,sa*w+ca*u,v,ca*w-sa*u,b,h,d,0,a);
    slab(0xbea991,0,y,r-.085,1.085,.691,.194);
    for(const side of [-1,1]) {
      slab(0xe0c7a7,0,y+side*.323,r+.021,1.113,.062,.065);
      slab(0xe0c7a7,side*.52,y,r+.021,.066,.641,.065);
      slab(0xa48b72,0,y+side*.275,r+.017,.98,.026,.049);
    }
    // Low relief lotus / sun wheels, all in the same stone as the plinth.
    const petals=west?8:10;
    for(let j=0;j<petals;j++) {
      const t=2*Math.PI*j/petals, u=Math.sin(t)*.138, z=r+.051;
      ball(0xead4b5,sa*z+ca*u,y+Math.cos(t)*.138,ca*z-sa*u,.082,.187,.082,0,a,-t);
    }
    ball(0xa28269,sa*(r+.076),y,ca*(r+.076),.144,.144,.071,0,a);
    for (const side of [-1,1]) {
      const u=.356*side, z=r+.049;
      ball(0xe0c7ac,sa*z+ca*u,y,ca*z-sa*u,.151,.091,.078,0,a);
    }
    for (const [height,radius] of levels) {
      const b=a+Math.PI/8;
      const x=Math.sin(b)*radius,z=Math.cos(b)*radius;
      const metal=west?0x6c5232:0x4d6455;
      round(iron,x,height-.152,z,.026,.427,.026);
      ball(metal,x,height-.377,z,.143,.172,.143);
      round(metal,x,height-.437,z,.164,.072,.164);
      round(0xb09056,x,height-.473,z,.19,.023,.19);
      round(iron,x,height-.501,z,.019,.075,.019);
      ball(0x997740,x,height-.547,z,.047,.074,.047);
    }
  }
  return finish();
}

export function templeDetail(id,size) {
  const group=new THREE.Group();
  let w,d,h;
  if(id==='A01') {
    group.add(hall(false),hall(true));
    [w,d,h]=[19.8,10.1,12.5];
  } else if(id==='A10') {
    group.add(gateway(false),gateway(true));
    [w,d,h]=[5,3.3,4.3];
  } else if(id==='A02'||id==='A03') {
    group.add(pagoda(id==='A02'));
    [w,d,h]=[4.5,4.5,16];
  } else return null;
  group.name=id+' 门窗与檐下装饰';
  group.scale.set(size[0]/w,size[2]/h,size[1]/d);
  return group;
}
