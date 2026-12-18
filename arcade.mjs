import * as THREE from 'three';
import { kiln } from './architecture.mjs';

const ivory=0xffeace, plaster=0xe5cdae, sand=0xc9ad8b, jade=0x21594d, pine=0x143e37;
const ochre=0xca9045, brass=0xf4c36a, dark=0x192c2c, wood=0x71331f;
const pi=Math.PI, step=5.2, bay=i=>(i-3.5)*step;

// A continuous spandrel over an elliptical arcade. Build the reveals in
// cross-section so even the underside and the ends of the arches have depth.
function archProfile(group, radius, spring, height, yTop, z, depth, color, trim=0) {
  const shape=new THREE.Shape();
  const arc=(t,r,h)=>[r*Math.sin(t),spring+h*Math.cos(t)];
  const pieces=32;
  shape.moveTo(-radius,spring);
  for(let i=1;i<=pieces;i++) shape.lineTo(...arc((i/pieces-.5)*pi,radius,height));
  if(trim) {
    for(let i=pieces;i>=0;i--) shape.lineTo(...arc((i/pieces-.5)*pi,radius+trim,height+trim));
  } else {
    shape.lineTo(step/2,spring);
    shape.lineTo(step/2,yTop);
    shape.lineTo(-step/2,yTop);
    shape.lineTo(-step/2,spring);
  }
  shape.closePath();
  const geometry=new THREE.ExtrudeGeometry(shape,{depth,bevelEnabled:false});
  const material=new THREE.MeshStandardMaterial({color,roughness:.86});
  const instances=new THREE.InstancedMesh(geometry,material,8);
  for(let i=0;i<8;i++) instances.setMatrixAt(i,new THREE.Matrix4().makeTranslation(bay(i),0,z));
  instances.castShadow=instances.receiveShadow=true;
  group.add(instances);
}

function rosette(k,x,y,z,s) {
  const {round,ball}=k;
  round(ochre,x,y,z,s,.064,s,pi/2);
  round(jade,x,y,z+.042,s*.87,.046,s*.87,pi/2);
  for(let i=0;i<8;i++) {
    const a=i*pi/4;
    ball(brass,x+Math.sin(a)*s*.216,y+Math.cos(a)*s*.216,z+.062,s*.11,s*.28,.059,0,0,-a);
  }
  ball(ivory,x,y,z+.086,s*.22,s*.22,.075);
}

// The rear elevation is visible from the orbit camera. Keep its windows and
// pilasters aligned with the eight main bays, including the two corner returns.
function rear(k,upper) {
  const {box}=k;
  const base=3.995;
  const y=upper?2.39:2.207;
  for(let i=0;i<8;i++) {
    const x=bay(i);
    box(sand,x,y,-base,3.58,2.612,.146);
    box(pine,x,y,-base-.072,3.273,2.37,.087);
    for(let j=-1;j<=1;j++) {
      const u=x+j*1.084;
      for(let n=-6;n<=6;n++) box(n%3===0?0x336e57:jade,u,y+n*.166,-base-.155,1,.147,.077,.24);
      for(const s of [-1,1]) box(0x45816c,u+s*.52,y,-base-.148,.052,2.3,.084);
    }
    for(const s of [-1,1]) box(ivory,x,y+s*1.267,-base-.14,3.698,.153,.214);
    box(plaster,x,y+1.456,-base-.077,3.47,.227,.208);
    box(ochre,x,y+1.472,-base-.2,.177,.177,.044,0,0,pi/4);
  }
  for(let i=-4;i<=4;i++) {
    const x=i*step;
    box(plaster,x,2.287,-base,.583,4.11,.313);
    box(ivory,x,2.24,-base-.166,.427,3.627,.079);
    for(const h of [.492,4.045]) box(sand,x,h,-base-.083,.725,.244,.323);
  }
}

// A08 — a deep loggia, not a picture of windows on the street plane.
function arcade() {
  const k=kiln(803), {box,round,ball,jar,finish}=k;
  box(sand,0,.105,0,43,.21,8.6);
  box(plaster,0,2.37,-1.31,42.87,4.4,5.37);
  rear(k,false);
  box(wood,0,2.15,1.42,41.6,3.9,.18);
  for(let i=0;i<8;i++) {
    const x=bay(i);
    box(0xe8cfa7,x,.245,2.845,step-.014,.09,2.86);
    box(dark,x,2.157,1.555,5.13,3.756,.14);
    const enamel=i%3===0?0x38655c:jade;
    // Recessed glass doors with brass pull handles. Display cases either side.
    for(const side of [-1,1]) {
      const u=x+side*.418, v=x+side*1.56;
      box(jade,u,1.543,1.73,.814,2.49,.166);
      box(pine,u,.734,1.836,.637,.61,.076);
      box(enamel,u,.734,1.889,.55,.523,.04);
      box(i%2?0x75523b:0x475453,u,1.906,1.828,.649,1.54,.049);
      for(let j=-1;j<=1;j++) box(jade,u,1.926+j*.4,1.881,.69,.041,.061);
      box(pine,u,1.902,1.894,.053,1.58,.041);
      round(brass,x+side*.147,1.42,1.956,.042,.42,.042);
      for(const dy of [-.2,.2]) round(ochre,x+side*.147,1.42+dy,1.908,.058,.135,.058,pi/2);
      box(enamel,v,.59,1.855,1.39,.58,.575);
      box(pine,v,.59,2.15,1.22,.4,.043);
      box(ochre,v,.59,2.18,.214,.214,.044,0,0,pi/4);
      box(0x493126,v,1.762,1.645,1.39,1.804,.065);
      for(let row=0;row<3;row++) {
        const y=.915+row*.565;
        box(wood,v,y,1.869,1.4,.064,.57);
        box(ochre,v,y,2.14,1.407,.053,.056);
        for(let j=-1;j<=1;j++) {
          const pos=v+j*.406;
          if((i+row+(side>0))%3===0) {
            for(let b=0;b<3;b++) {
              box([0x9a5031,0xd19c5a,0x788e79][(b+row)%3],pos,y+.106+b*.135,1.91,.354,.126,.329);
              box(ivory,pos,y+.106+b*.135,2.078,.117,.06,.014);
            }
          } else jar(pos,y+.04,1.934,(i+row+j+5)%5,.85+(j===0?.165:0));
        }
      }
      for(const delta of [-.699,.699]) box(jade,v+delta,1.53,2.08,.09,2.49,.165);
      for(const delta of [-.22,.22]) box(enamel,v+delta,1.82,2.138,.04,1.8,.054);
    }
    box(pine,x,2.729,1.99,4.72,.148,.449);
    box(brass,x,2.793,2.21,4.66,.025,.028);
    for(let j=-5;j<=5;j++) {
      const u=x+j*.415;
      box(i%2?0xd5a265:0xbd7e46,u,3.099,1.843,.364,.49,.075);
      for (const s of [-1,1]) box(enamel,u,3.1,1.905,.401,.035,.067,0,0,s*pi/4);
    }
    box(jade,x,3.453,1.859,4.816,.225,.372);
    // Ceiling pendant and a stepped, carved keystone.
    round(ochre,x,3.56,2.86,.053,.871,.053);
    ball(0xffdb92,x,3.054,2.86,.39,.418,.39);
    for(const side of [-1,1]) round(ochre,x,3.05+side*.189,2.86,.221,.055,.221);
    box(sand,x,3.713,3.889,.533,.649,.634);
    box(ivory,x,3.736,4.16,.414,.605,.167);
    rosette(k,x,3.74,4.255,.327);
    for(let j=-2;j<=2;j++) box(plaster,x+j*1.031,.192,4.12,1.022,.241,.353);
    box(pine,x,4.555,3.983,4.23,.377,.089);
    for(const s of [-1,1]) box(ochre,x,4.555+s*.163,4.03,4.255,.025,.021);
    for(let j=-4;j<=4;j++) {
      box(0xe3b77a,x+j*.437,4.557,4.045,.155,.155,.037,0,0,pi/4);
      box(jade,x+j*.437,4.557,4.069,.075,.075,.031,0,0,pi/4);
    }
  }
  for(let i=-4;i<=4;i++) {
    const x=i*step;
    box(plaster,x,2.148,3.56,1.003,3.903,1.068);
    for(const [y,w,h,d,col] of [
      [.416,1.39,.427,1.388,sand],[.684,1.302,.131,1.33,ivory],
      [.806,1.137,.136,1.232,plaster],[2.472,1.093,.128,1.219,sand],
      [2.623,1.26,.178,1.335,ivory],[2.759,1.374,.112,1.366,plaster],
      [3.968,1.32,.189,1.34,ivory],[4.116,1.389,.104,1.395,sand],
    ]) box(col,x,y,3.56,w,h,d);
    for(const s of [-1,0,1]){
      box(0xd8c3a4,x+s*.282,1.638,4.102,.18,1.368,.041);
      box(ivory,x+s*.282,1.639,4.129,.112,1.351,.067);
      box(ivory,x+s*.282,3.335,4.1,.111,.84,.085);
    }
  }
  for(const s of [-1,1]) {
    box(plaster,s*21,2.239,2.325,.82,4.108,2.164);
    for(let j=0;j<4;j++) {
      const z=-3.134+j*1.919;
      box(sand,s*21.438,2.303,z,.094,2.35,1.443);
      box(pine,s*21.483,2.303,z,.056,2.15,1.249);
      for(let l=-6;l<=6;l++) box(jade,s*21.525,2.308+l*.15,z,.085,.118,1.17,0,0,s*.32);
      for(const d of [-1,1]) box(ivory,s*21.494,2.3+d*1.129,z,.197,.14,1.55);
    }
  }
  for(const [y,h,d,col] of [[4.116,.35,8.38,plaster],[4.301,.128,8.52,ivory],
    [4.556,.425,7.94,plaster],[4.819,.119,8.26,sand],[4.939,.122,8.544,ivory]]) {
    box(col,0,y,0,42.986,h,d);
  }
  const group=finish();
  archProfile(group,2.103,2.735,.785,4.09,3.039,.857,plaster);
  archProfile(group,2.077,2.744,.757,0,3.8,.248,ivory,.173);
  archProfile(group,2.251,2.751,.927,0,3.86,.133,sand,.059);
  return group;
}

function planter(k,x,index) {
  const {box,ball}=k;
  box(sand,x,1.119,3.759,1.197,.401,.584);
  box(ivory,x,1.301,3.759,1.289,.101,.633);
  box(0xb78854,x,1.089,4.058,.937,.184,.047);
  box(pine,x,1.339,3.764,1.058,.027,.468);
  for(let j=0;j<13;j++) {
    const a=j*2.4+index, u=x+Math.cos(a)*(.31+j*.022), v=3.796+.31*Math.sin(a);
    const h=1.466+.135*Math.cos(a*4);
    ball(j%3?0x497532:0x698d38,u,h-.091,v,.155,.239,.444,-.44,a);
    const color=[0xef4f6b,0xff9892,0xb82b57,0xffd399][(j+index)%4];
    for(let m=0;m<5;m++) {
      const b=2*pi*m/5;
      ball(color,u+Math.sin(b)*.071,h+Math.cos(b)*.056,v+.055-Math.cos(b)*.042,.111,.119,.11);
    }
    ball(0xffcf5d,u,h+.035,v+.1,.079,.087,.074);
    if(j%4===0) {
      for(let n=0;n<5;n++) ball(n%2?0x699836:0x356139,u+.048*Math.sin(n*3.45),
        1.35-n*.122,4.103,.133,.233,.112,.36,0,.41*(n%2?1:-1));
    }
  }
}

function balcony() {
  const k=kiln(804),{box,ball,round,finish}=k;
  box(ivory,0,.132,0,43,.264,8.6);
  box(plaster,0,2.413,-1.094,42.872,4.506,5.796);
  rear(k,true);
  box(pine,0,2.302,1.831,41.59,4.195,.168);
  for(let i=0;i<8;i++) {
    const x=bay(i);
    // Fanlights above paired louvered shutters.
    box(0x4c8071,x,3.503,2.013,4.36,1.038,.193);
    for(let j=-5;j<=5;j++) {
      const a=j*pi/12;
      box(pine,x+1.002*Math.sin(a),3.09+.477*Math.cos(a),2.13,.064,
        Math.hypot(2.1*Math.sin(a),1.006*Math.cos(a)),.109,0,0,-Math.atan2(2.1*Math.sin(a),Math.cos(a)));
    }
    box(jade,x,3.148,2.212,4.48,.161,.357);
    for(let j=-2;j<=2;j++) {
      const u=x+j*.863;
      box(jade,u,1.664,2.032,.79,2.667,.203);
      box(pine,u,1.888,2.151,.7,2.121,.098);
      for(let n=0;n<15;n++) box(j%2?0x396e57:0x2c6858,u,.943+n*.137,2.211,.637,.115,.092,-.365);
      round(brass,u+.29,1.632,2.301,.063,.087,.063,pi/2);
    }
    // Turned balcony balusters and flowers, separated from the shutters.
    for(let j=0;j<14;j++) {
      const u=x+(j-6.5)*.324;
      round(jade,u,.8,3.526,.074,.988,.074);
      ball(0x3e7157,u,.69,3.526,.142,.38,.142);
      for(const s of [-1,1]) round(ochre,u,.75+s*.27,3.526,.132,.068,.132);
    }
    box(jade,x,.342,3.528,step,.176,.276);
    box(jade,x,1.239,3.528,step,.122,.24);
    box(ochre,x,1.322,3.528,step,.067,.268);
    // The parapet curves upwards in the middle of each bay.
    for(let j=-10;j<=10;j++) {
      const dx=j*.248, f=Math.exp(-(dx*dx)*1.11);
      const h=.402+.74*f;
      box(plaster,x+dx,4.537+h/2,2.573,.25,h,.688);
      box(ivory,x+dx,4.52+h,2.612,.326,.129,.833,0,0,Math.atan(-1.64*dx*f));
    }
    box(plaster,x,4.501,2.931,.512,.872,.349);
    rosette(k,x,4.784,3.144,.598);
  }
  for(let j=-4;j<=4;j++) {
    const x=j*step;
    box(plaster,x,2.668,2.416,.82,5.142,1.095);
    box(ivory,x,2.667,3,.559,3.826,.149);
    box(sand,x,2.744,3.083,.285,3.355,.078);
    box(plaster,x,3.043,3.092,.211,2.553,.081);
    box(plaster,x,.813,3.399,.551,1.211,.738);
    for(const [y,w,h] of [[.49,1.03,.38],[3.25,1,.17],[4.44,1.06,.21],[5.24,1.041,.14],[5.391,.805,.17]]) {
      box(ivory,x,y,2.431,w,h,1.387);
    }
    ball(ivory,x,5.726,2.441,.457,.55,.457);
    if (Math.abs(j)<4) planter(k,x,j+4);
    box(ivory,x,4.722,-.78,.189,.264,6.63);
  }
  for(const s of [-1,1]) {
    box(plaster,s*20.98,2.415,1.66,.782,4.31,2.629);
    box(ivory,s*21.11,4.68,-.63,.559,.416,7.297);
    for(let j=0;j<3;j++) {
      const z=-2.856+j*2.122;
      box(pine,s*21.423,2.374,z,.083,2.457,1.54);
      for(let l=-7;l<=7;l++) box(jade,s*21.478,2.367+l*.149,z,.094,.129,1.441,0,0,s*.33);
      for(const d of [-1,1]) box(ivory,s*21.476,2.361+d*1.266,z,.166,.137,1.758);
    }
  }
  box(0x768967,0,4.578,-.72,42.465,.137,6.782);
  box(ivory,0,4.706,-4.091,42.912,.365,.295);
  for(let i=-64;i<=64;i++) box(0x839875,i*.321,4.673,-.709,.062,.074,6.632);
  const group=finish();
  archProfile(group,2.182,3.166,.952,4.62,1.811,1.13,plaster);
  archProfile(group,2.162,3.163,.93,0,2.83,.303,ivory,.148);
  return group;
}

export function arcadeAsset(id) {
  if(id==='A08') return arcade();
  if(id==='A08b') return balcony();
  return null;
}
