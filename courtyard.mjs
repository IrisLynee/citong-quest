import { kiln } from './architecture.mjs';

const gold=0xf2bf65, cream=0xe9d1b2, stone=0xb5977f, wood=0x71331f;
const ruby=0x962921, ink=0x273842, trim=0xa9552a, dark=0x391b18;
const pi=Math.PI;

// A04b: both elevations are visible. The courtyard side has doors,
// the outer alley has windows and a blind bay at the south end.
export function cloister(id) {
  if(id!=='A04b') return null;
  const {box,brickwork,round,ball,lantern,lattice,roof,finish}=kiln(402);
  const span=2.946;
  box(stone,0,.145,0,24.07,.29,6.283);
  box(cream,0,.305,0,24,.055,6.223);
  box(ruby,0,2.24,0,23.72,3.83,3.786);
  brickwork(0,2.466,0,23.721,2.994,3.966);
  box(stone,0,.62,0,23.88,.694,4.046);
  box(cream,0,.962,0,23.916,.096,4.15);
  roof(0,5.01,0,24.1,6.32,1.193,8);
  for(const sign of [-1,1]) {
    // Step the gable infill up to the roof and return the masonry around the end.
    for(let i=0;i<17;i++) {
      const y=1.11+.215*i;
      const width=Math.min(3.974,(4.833-y)*5.226);
      const pieces=Math.ceil(width/.566);
      for(let j=0;j<pieces;j++) {
        box((j+i)%3===0?0xba4126:0xc84c2d,sign*11.88,y,((j+.5)/pieces-.5)*width,
          .069,.2,width/pieces-.013);
      }
    }
    box(dark,sign*11.93,2.22,0,.087,1.642,1.979);
    for(const s of [-1,1]) {
      box(cream,sign*11.965,2.22+s*.833,0,.142,.139,2.129);
      box(cream,sign*11.965,2.22,s*.995,.142,1.62,.142);
      box(wood,sign*12,2.215,s*.468,.057,1.569,.1);
    }
    for(let j=-3;j<=3;j++) box(trim,sign*12.005,2.22,j*.222,.085,1.588,.046);
    for(let j=-2;j<=2;j++) box(trim,sign*12.005,2.22+j*.266,0,.085,.047,1.965);
    // Separate the brick elevation, colonnade, rafters, and eave rail.
    for(let i=0;i<32;i++) {
      const x=(i-15.5)*.748;
      box(i%3?0xc6a991:stone,x,.213,sign*2.569,.741,.22,1.16);
      box(wood,x,3.603,sign*2.488,.102,.117,1.255);
      box(gold,x,3.609,sign*3.121,.057,.054,.02);
    }
    box(wood,0,3.405,sign*2.723,23.981,.307,.292);
    for(const s of [-1,1]) box(trim,0,3.404+s*.138,sign*2.723,23.977,.044,.36);
    for(let j=0;j<=8;j++) {
      const x=(j-4)*span;
      box(stone,x,.456,sign*2.75,.547,.3,.563);
      box(cream,x,.641,sign*2.75,.567,.103,.592);
      round(stone,x,.773,sign*2.75,.494,.163,.494);
      round(cream,x,1.93,sign*2.75,.388,2.313,.388);
      round(stone,x,2.955,sign*2.75,.438,.11,.438);
      for(const [w,y,col] of [[.47,3.07,ruby],[.63,3.175,wood],[.87,3.265,ruby]]) {
        box(col,x,y,sign*2.75,w,.133,.466);
        box(gold,x,y,sign*2.99,w*.57,.026,.023);
      }
      box(trim,x,3.459,sign*2.755,.309,.203,.912);
      box(0xe3a845,x,3.469,sign*3.21,.209,.108,.024);
    }
    for(let i=0;i<8;i++) {
      const x=(i-3.5)*span;
      const door=sign<0 && i%3===1;
      const blank=sign>0 && i===0;
      if(!blank) {
        const width=door?1.822:1.518;
        const centerY=door?1.661:2.018;
        const h=door?2.655:1.523;
        box(wood,x,centerY,sign*2.008,width+.203,h+.117,.116);
        for(const s of [-1,1]) {
          box(cream,x+s*(width*.5+.084),centerY,sign*2.076,.119,h+.176,.19);
          box(cream,x,centerY+s*(h*.5+.058),sign*2.102,width+.319,.118,.208);
        }
        if(door) {
          for(const s of [-1,1]) {
            const u=x+s*.456;
            box(trim,u,centerY,-2.108,.894,h-.016,.108);
            box(wood,u,.772,-2.166,.743,.678,.062);
            box(0xebae59,u,2.116,-2.166,.691,1.403,.054);
            lattice(u,2.125,-2.217,.631,1.308);
            round(gold,x+s*.133,1.23,-2.21,.125,.08,.125,pi/2);
          }
        } else {
          box(i%3?0x481b19:0x66261a,x,centerY,sign*2.097,1.505,1.512,.106);
          lattice(x,centerY,sign*2.198,1.364,1.359);
          box(wood,x,centerY,sign*2.265,.384,.384,.082,0,0,pi/4);
          box(gold,x,centerY,sign*2.313,.303,.303,.031,0,0,pi/4);
          box(ruby,x,centerY,sign*2.333,.237,.237,.031,0,0,pi/4);
          ball(gold,x,centerY,sign*2.365,.123,.123,.078);
        }
      }
      box(ink,x,3.402,sign*2.879,1.959,.19,.047);
      for(let n=-4;n<=4;n++) box(gold,x+n*.204,3.402,sign*2.906,.074,.074,.021,0,0,pi/4);
      lantern(x+(i%2 ? .916:-.916),2.576,sign*2.743);
    }
  }
  return finish();
}

// A04a already has individually modelled tile ends. Keep them and replace
// just the soft lattice infill on each side of the two gate walls.
export function wallFretwork(id) {
  if(id!=='A04a') return null;
  const {box,ball,finish}=kiln(401);
  for(const side of [-1,1]) for(const x of [-9,-6.64,-5.45,-3.461,2.724,3.806]) {
    const small=x===-9 || x===-3.461;
    const s=small ? .395:.552, y=small ? .774:.954;
    const z=side===1?(small ? .196:.282):(small?-.297:-.377);
    box(0x341e17,x,y,z,s,s,.058);
    for(const d of [-1,1]) {
      box(ruby,x,y+d*s*.474,z+side*.042,s+.04,.054,.069);
      box(ruby,x+d*s*.474,y,z+side*.042,.054,s,.069);
      for(const j of [-1,0,1]) {
        const len=(j===0?.924:.462)*s;
        box(0xc76436,x+j*s*.231,y+j*d*s*.231,z+side*(.079+d*.006),
          len*Math.SQRT2,.037,.038,0,0,-d*pi/4);
      }
    }
    box(trim,x,y,z+side*.1,s*.339,s*.339,.056,0,0,pi/4);
    ball(gold,x,y,z+side*.132,s*.146,s*.146,.049);
  }
  return finish();
}
