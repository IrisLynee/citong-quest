import * as THREE from 'three';
import { kiln } from './architecture.mjs';

// Dimensions use the same frontage (+Z), foot level and brick scale as A07.
// The bay counts, side windows, colour sequences and roof silhouettes follow
// the project's front / plan / profile drawings. Shop names are fictional.
const brown = 0x71331f, edge = 0xa9552a, black = 0x391b18, brass = 0xf3b85b;
const stone = 0xb69b86, white = 0xe6ceb0, brick = 0xbf492b, jade = 0x205345;
const half = Math.PI / 2;
const rows = {
  A06: { seed:61, width:27, names:['北街饼铺','糖坊','蜜饯行','面线铺','花生糖'],
    kinds:['cake','box','fruit','pack','cake'], cloth:[0xc93e3c,0xdb5441,0xc23942,0xce443e,0xc33735],
    walls:[0,1.92,1.75,0,0], offset:[0,-1,-1,0,0], ridge:6.34 },
  A06b: { seed:62, width:27, names:['红砖茶铺','白瓷坊','桔红糕','四果铺'],
    kinds:['tin','porcelain','cake','fruit'], cloth:[0xbb4040,0xf1aa39,0xde5c4b,0xd6819a],
    walls:[2.22,2.22,2.22,2.22], offset:[1,1,1,1], ridge:6.88 },
  A07b: { seed:72, width:23, names:['永春香','润饼铺','蒸点铺','鲜果行'],
    kinds:['incense','pack','steam','fruit'], cloth:[0xb42f28,0xcd4039,0xb52422,0xcc4230],
    walls:[2.04,1.81,2.13,1.84], offset:[1,1,1,1], ridge:6.2 },
};

// Draw all four/five inset, gilt-lettered tablets on a single texture.
function tablets(root, names, positions) {
  const canvas=document.createElement('canvas');
  canvas.width=512;
  canvas.height=128*names.length;
  const c=canvas.getContext('2d');
  const vertices=[], uv=[], triangles=[];
  names.forEach((name,i)=>{
    c.save();
    c.translate(0,i*128);
    c.fillStyle=['#50241a','#213f40','#60291a'][i%3];
    c.fillRect(0,0,512,128);
    c.strokeStyle='#ca8c44';
    c.lineWidth=3;
    c.strokeRect(7,7,498,114);
    c.strokeRect(14,14,484,100);
    c.fillStyle='#ffe2a2';
    c.font='bold 79px KaiTi, STKaiti, SimSun, serif';
    c.textBaseline='middle';
    c.textAlign='center';
    c.fillText(name.split('').join(' '),256,67,382);
    for(const x of [44,468]) {
      c.beginPath();
      c.arc(x,64,14,0,Math.PI*2);
      c.stroke();
      c.fillRect(x-5,59,10,10);
    }
    c.restore();
    const x=positions[i], j=i*4;
    const v0=1-(i+1)/names.length, v1=1-i/names.length;
    vertices.push(x-.99,3.94,3.358, x+.99,3.94,3.358, x+.99,4.435,3.358, x-.99,4.435,3.358);
    uv.push(0,v0,1,v0,1,v1,0,v1);
    triangles.push(j,j+1,j+2,j,j+2,j+3);
  });
  const map=new THREE.CanvasTexture(canvas);
  map.colorSpace=THREE.SRGBColorSpace;
  map.anisotropy=4;
  const geometry=new THREE.BufferGeometry();
  geometry.setAttribute('position',new THREE.Float32BufferAttribute(vertices,3));
  geometry.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));
  geometry.setIndex(triangles);
  geometry.computeVertexNormals();
  const mesh=new THREE.Mesh(geometry,new THREE.MeshStandardMaterial({map}));
  mesh.receiveShadow=true;
  root.add(mesh);
}

// Finely stepped foundations, stone lintels and ochre latticework.
function facadeWindow(k, x,y,z,w,h) {
  const {box,round,lattice}=k;
  box(black,x,y,z,w+.17,h+.17,.077);
  lattice(x,y,z+.077,w,h);
  for(const sign of [-1,1]) {
    box(white,x+sign*(w/2+.137),y,z+.065,.115,h+.385,.21);
    box(white,x,y+sign*(h/2+.137),z+.065,w+.16,.115,.21);
  }
  box(brown,x,y,z+.142,.297,.297,.07,0,0,Math.PI/4);
  box(brass,x,y,z+.185,.214,.214,.044,0,0,Math.PI/4);
  round(0xae3922,x,y,z+.218,.14,.034,.14,half);
  round(brass,x,y,z+.24,.065,.027,.065,half);
}

function shell(k, config, id) {
  const {box,round,brickwork,roof}=k;
  const {width:w,ridge, names}=config;
  const bays=names.length, span=(w-.44)/bays;
  const eave=4.72;
  box(stone,0,.1,0,w,.2,8.6);
  const blocks=Math.round(w/.59);
  for(let j=0;j<blocks;j++) box(white,((j+.5)/blocks-.5)*w,.203,3.05,w/blocks-.012,.137,2.49);
  box(black,0,2.42,-1.08,w-.44,4.47,5.28);
  brickwork(0,2.5,-3.775,w-.5,4.62,.39);
  box(stone,0,.59,-3.81,w-.43,.87,.44);
  box(white,0,1.01,-3.81,w-.42,.096,.49);
  // Return the brick storefront's stone piers and ventilation windows
  // along the rear boundary visible when looking down over the district.
  for(let j=0;j<=bays;j++) {
    const x=(j-bays/2)*span;
    box(brick,x,2.533,-3.949,.29,4.21,.236);
    box(stone,x,.672,-3.966,.338,.885,.293);
    box(white,x,1.133,-3.968,.379,.113,.347);
    box(white,x,4.327,-3.969,.38,.117,.317);
    if(j===bays) break;
    const u=x+span/2;
    box(black,u,2.827,-4.016,1.835,1.43,.107);
    k.lattice(u,2.827,-4.105,1.709,1.3,j%2===0);
    for(const s of [-1,1]) {
      box(white,u+s*.989,2.827,-4.08,.132,1.715,.164);
      box(white,u,2.827+s*.778,-4.093,1.862,.142,.205);
    }
  }
  box(brown,0,4.401,2.205,w-.44,.55,1.945);
  box(edge,0,4.537,3.15,w-.42,.11,.19);
  box(brass,0,4.449,3.158,w-.41,.036,.159);
  box(0x5a2319,0,4.695,-.49,w-.44,.19,6.97);
  roof(0,ridge,-.424,w-.19,7.498,ridge-eave,bays);
  // Masonry gables close the triangular ends of the roof. The brick faces
  // are rotated here so running joints also continue along the side streets.
  for(const s of [-1,1]) {
    const x=(w/2-.237)*s;
    box(0xb77756,x,2.774,-.423,.283,3.64,7.025);
    const total=18+Math.ceil((ridge-eave)/.202);
    for(let j=0;j<total;j++) {
      const y=1.049+(j+.5)*.202;
      const extent=Math.min(3.51,3.748*(ridge-y+.08)/(ridge-eave));
      for(let p=-3.51-(j%2)*.251;p<extent;p+=.502) {
        const l=Math.max(p,-extent), r=Math.min(p+.502,extent);
        if(r-l<.035) continue;
        box([0xc54428,0xd05031,brick][j%3],x+s*.15,y,-.424+(r+l)/2,.047,.19,r-l-.016);
      }
    }
    box(stone,x,.575,-.42,.344,.89,7.13);
    box(white,x,1,-.42,.399,.129,7.16);
    for(let j=-5;j<=5;j++) box(0xd5b796,x+.17*s,.582,-.42+j*.64,.053,.628,.62);
    box(black,x+.177*s,2.927,-.424,.089,1.33,1.33);
    for(const side of [-1,1]) {
      box(white,x+.192*s,2.927+side*.73,-.424,.172,.15,1.611);
      box(white,x+.192*s,2.927,-.424+side*.73,.172,1.321,.15);
      for(let j=-2;j<=2;j++) {
        const a=j*.22;
        box(edge,x+.237*s,2.927+a,-.424+a*side,.051,.048,Math.SQRT2*(1.325-2*Math.abs(a)),side*Math.PI/4);
      }
      const len=Math.hypot(3.74,ridge-eave);
      box(white,x+.089*s,(ridge+eave)/2-.13,-.424+side*1.87,.285,.266,len,side*Math.atan2(ridge-eave,3.74));
    }
    round(brass,x+.284*s,2.927,-.424,.205,.07,.205,0,0,half);
  }
  if(id==='A06') {
    // The raised rear wall and its five small vents are visible over the ridge.
    brickwork(0,6.177,-3.661,w-.89,3.145,.421);
    box(white,0,7.705,-3.68,w-.71,.205,.607);
    for(let i=0;i<=bays;i++) {
      const x=(i-bays/2)*(w-1.105)/bays;
      box(stone,x,6.258,-3.685,.355,3.392,.615);
      box(white,x,7.8,-3.685,.442,.191,.713);
      if(i<bays) facadeWindow(k,x+(w-1.105)/bays/2,7.025,-3.436,.797,.536);
    }
  } else if(id==='A06b') {
    // Contrasting stone caps on the four independent store bays.
    for(let i=0;i<bays;i++) {
      const x=(i-(bays-1)/2)*span;
      for(const s of [-1,1]) {
        for(let j=0;j<6;j++) {
          const a=j/6,b=(j+1)/6;
          const slope=.541*(b**4-a**4);
          const y=ridge+.304+.541*(b**4+a**4)/2;
          const xx=x+s*(a+b)*span/4;
          const dy=y-ridge-.144;
          box(0x29435a,xx,ridge+.127+dy/2,-.424,span/12+.008,dy,.215);
          box(white,xx,y,-.424,Math.hypot(span/12,slope)+.044,.131,.289,0,0,s*Math.atan2(slope,span/12));
        }
      }
    }
  }
}

// Two projecting cross-gables break up the long A07b facade. Tapered brick
// courses support a pair of upswept, terracotta-tiled pitches on each gable.
function crossGable({box,round,ball},x,r) {
  const z=3.168;
  for(let j=0;j<11;j++) {
    const w=r*2*(1-Math.pow(j/11,.81));
    box(j%2?brick:0xcd5031,x,4.64+j*.19,z,w,.195,.341);
  }
  const rise=2.071;
  for(const side of [-1,1]) {
    const angle=side*Math.atan2(-rise,r);
    const length=Math.hypot(rise,r);
    box(0xb93d20,x+side*r/2,5.667,1.44,length,.21,4.142,0,0,angle);
    for(let j=0;j<16;j++) {
      round(j%3?0xdb5123:0xe96936,x+side*r/2,5.795,-.512+j*.258,.194,length,.215,0,0,angle+half);
    }
    box(stone,x+side*r/2,5.654,3.544,length+.075,.346,.275,0,0,angle);
    box(white,x+side*r/2,5.826,3.591,length+.134,.128,.31,0,0,angle);
    box(white,x+side*(r+.027),4.886,3.575,.46,.138,.315,0,0,side*.572);
    ball(white,x+side*(r+.218),5.058,3.575,.137,.236,.284);
  }
  box(white,x,6.806,1.504,.219,.21,4.42);
  box(stone,x,6.838,3.663,.239,.463,.272);
  box(white,x,7.042,3.663,.287,.113,.308);
  ball(white,x,7.184,3.663,.182,.226,.182);
  box(white,x,6.196,3.37,.369,.369,.141,0,0,Math.PI/4);
  round(brass,x,6.196,3.46,.229,.041,.229,half);
}

function canopy({box,round},x,w,cloth) {
  const count=Math.ceil(w/.333), width=w/count;
  const pitch=.412;
  for(let j=0;j<count;j++) {
    const u=x+(j-(count-1)/2)*width;
    box(cloth,u,3.557,3.549,width+.002,.069,1.364,pitch);
    box(0xffcc84,u-width/2,3.593,3.566,.023,.012,1.356,pitch);
    box(cloth,u,3.225,4.18,width,.159,.052);
    round(cloth,u,3.145,4.18,width,.053,.188,half);
    box(brass,u,3.254,4.219,width,.024,.019);
  }
  for(const side of [-1,1]) {
    box(brown,x+side*(w/2-.037),3.435,3.555,.061,.08,1.311,pitch);
    round(brass,x+side*w/2,3.238,4.148,.087,.051,.087,0,0,half);
  }
}

function merchandise(k,x,y,z,kind,i) {
  const {box,round,ball,jar}=k;
  const paper=[0xe49a49,0xffdb8c,0xc9462e,0xd59b61];
  if(kind==='fruit') {
    round(edge,x,y+.043,z,.537,.086,.48);
    for(let j=0;j<4;j++) ball(j===0?0xf3a339:0xea7821,x+Math.cos(j*half)*.131,y+.145,z+Math.sin(j*half)*.126,.188,.18,.188);
    ball(0xffb82e,x,y+.286,z,.208,.199,.208);
    ball(jade,x+.06,y+.38,z,.132,.034,.064,0,0,.57);
  } else if(kind==='steam') {
    for(let j=0;j<2+i%3;j++) {
      round(0xf3b85b,x,y+.074+.15*j,z,.496,.15,.496);
      round(0x9f562a,x,y+.139+.15*j,z,.498,.022,.498);
    }
  } else if(kind==='porcelain') {
    jar(x,y,z,i%2?1:2,1.207);
  } else if(kind==='tin'||kind==='incense') {
    const body=[jade,0x992f19,0xb8863e][i%3];
    const h=kind==='tin'?.428:.39;
    round(body,x,y+h/2,z,.329,h,.329);
    round(brass,x,y+.037,z,.338,.05,.338);
    round(brass,x,y+h-.015,z,.346,.068,.346);
    box(white,x,y+.196,z+.163,.114,.173,.017);
    box(brick,x,y+.196,z+.18,.064,.064,.018,0,0,Math.PI/4);
    if(kind==='incense') for(let j=-3;j<=3;j++) {
      box(j%2?0xf2ab56:0xce6723,x+j*.035,y+.624,z,.025,.556+(j%3)*.032,.025,0,0,-j*.051);
    }
  } else {
    for(let j=0;j<2+(i%2);j++) {
      const v=y+.096+j*.193;
      const color=kind==='cake'?0xf4b749:paper[(i+j)%4];
      box(color,x,v,z,.44,.185,.407);
      box(0xad3621,x,v,z,.056,.193,.419);
      box(0xb14725,x,v,z,.447,.046,.416);
      box(white,x,v,z+.218,.098,.098,.02,0,0,Math.PI/4);
    }
  }
}

function counter(k,x,w,kind,id) {
  const {box,round}=k;
  const z=3.325;
  const open=id==='A06';
  // Four legs, a recessed shelf, and either an open trestle or a gilt cabinet.
  for(const side of [-1,1]) for(const front of [-1,1]) {
    box(brown,x+side*(w/2-.119),.77,z+front*.291,.105,1.024,.118);
    box(brass,x+side*(w/2-.119),.344,z+front*.291,.114,.043,.127);
  }
  box(edge,x,1.339,z,w,.13,.849);
  box(brass,x,1.346,z+.431,w-.077,.024,.021);
  box(brown,x,.584,z,w-.162,.1,.657);
  if(!open) {
    box(brown,x,.868,z,w-.202,.735,.621);
    const panels=w>1.94?3:2, unit=(w-.28)/panels;
    for(let i=0;i<panels;i++) {
      const u=x+(i-(panels-1)/2)*unit;
      box(edge,u,.893,z+.33,unit-.03,.706,.063);
      box(brown,u,.893,z+.37,unit-.127,.585,.036);
      box(brass,u,.914,z+.402,.218,.218,.035,0,0,Math.PI/4);
      round(edge,u,.914,z+.432,.168,.03,.168,half);
      round(brass,u,.914,z+.463,.066,.049,.066,half);
    }
  } else {
    for(const s of [-1,1]) box(edge,x+s*w*.282,.929,z+.284,.079,.868,.085,0,0,s*.693);
  }
  const n=Math.floor((w-.039)/.553);
  for(let j=0;j<n;j++) merchandise(k,x+(j-(n-1)/2)*.551,1.408,z,kind,j);
}

function shop(k,id,x,w,i,kind,cloth) {
  const {box,round,lattice,lantern}=k;
  const doorWidth=w>3.28?.557:.389;
  const clear=w-2*(doorWidth+.109);
  for(const s of [-1,1]) {
    const door=x+s*(w/2-doorWidth/2-.075);
    box(brown,door,1.982,2.8,doorWidth+.139,3.43,.281);
    box(0x603219,door,2.221,2.957,doorWidth,1.839,.066);
    lattice(door,2.221,3.01,doorWidth-.117,1.71,i%2===0);
    box(edge,door,.775,2.99,doorWidth-.027,.873,.107);
    box(brown,door,.777,3.052,doorWidth-.117,.754,.059);
    round(brass,door,1.127,3.117,.08,.067,.08,half);
    const xx=x+s*(w/2-.045);
    box(brown,xx,2.253,2.382,.133,3.96,1.72);
    box(white,xx,.426,2.907,.198,.326,.715);
    box(edge,xx,3.845,3.359,.128,.164,.943);
    if(s===-1||id!=='A06') lantern(xx,3.102,3.728);
    else if(i===4) lantern(xx,3.102,3.728);
  }
  box(black,x,1.991,1.593,w,3.536,.194);
  for(let j=0;j<3;j++) {
    const y=1.079+j*.69;
    box(edge,x,y,1.976,clear,.083,.624);
    box(brass,x,y+.028,2.291,clear,.022,.014);
    const n=Math.floor(clear/.433);
    for(let h=0;h<n;h++) {
      const xx=x+(h-(n-1)/2)*.433;
      const hue=[0xcf813c,0xe9c993,jade,0xc54832][(j+h+i)%4];
      if((i+j)%2===0) {
        round(hue,xx,y+.258,2,.317,.418,.324);
        round(brass,xx,y+.469,2,.323,.057,.328);
        box(white,xx,y+.262,2.162,.122,.182,.021);
      } else {
        box(hue,xx,y+.22,2.03,.344,.355,.342);
        box(white,xx,y+.231,2.216,.116,.192,.02);
        box(0xbc3420,xx,y+.232,2.235,.076,.076,.019,0,0,Math.PI/4);
      }
    }
  }
  for(const s of [-1,1]) box(brown,x+s*clear/2,1.924,1.96,.098,3.277,.643);
  if (id==='A06b') {
    for(const s of [-1,1]) {
      const xx=x+s*w*.226;
      box(brass,xx,3.228,2.703,.024,.903,.024);
      box(0xffd078,xx,2.834,2.703,.193,.343,.191);
      for(const end of [-1,1]) box(brown,xx,2.834+end*.182,2.703,.242,.048,.242);
      counter(k,xx,w*.411,kind,id);
    }
  } else counter(k,x,Math.min(w-.49,2.526),kind,id);
  box(brown,x,4.184,3.207,2.081,.621,.277);
  canopy(k,x,w-.54,cloth);
}

export function marketAsset(id) {
  const config=rows[id];
  if(!config) return null;
  const k=kiln(config.seed);
  const {box,round,brickwork,flowers,jar,finish}=k;
  const {width,names,offset,walls,cloth,kinds}=config;
  const unit=(width-.44)/names.length, positions=[];
  shell(k,config,id);
  for(let i=0;i<=names.length;i++) {
    const x=(i-names.length/2)*unit;
    brickwork(x,2.767,2.507,.367,3.665,1.155);
    box(stone,x,.657,2.668,.422,.821,.927);
    box(white,x,.389,2.676,.471,.279,.956);
    box(white,x,1.077,2.676,.461,.118,.956);
    box(white,x,4.192,3.078,.444,.507,.285);
    box(brick,x,4.192,3.222,.322,.344,.051);
    round(brass,x,4.192,3.263,.19,.045,.19,half);
    if(i===names.length) break;
    const middle=x+unit/2, panel=walls[i], side=offset[i];
    const center=middle+side*panel/2;
    positions.push(center);
    if(panel) {
      const pier=middle-side*(unit-.361-panel)/2;
      brickwork(pier,2.692,2.346,panel,3.635,1.347);
      box(stone,pier,.691,2.42,panel,.891,1.347);
      box(white,pier,1.162,2.447,panel,.12,1.345);
      facadeWindow(k,pier,2.524,3.05,Math.min(1.096,panel-.576),1.356);
      if(id==='A06') {
        for(const s of [-1,1]) jar(pier+.383*s,.287,3.644,3,1.99);
      } else {
        flowers(pier,3.63,1+i*2);
        if (id==='A07b' && (i===0 || i===2)) crossGable(k,pier,panel*.616);
      }
    } else flowers(x+.078,3.692,i);
    shop(k,id,center,unit-.44-panel,i,kinds[i],cloth[i]);
  }
  if(id==='A06') flowers((width-.44)/2-.175,3.72,1);
  const group=finish();
  tablets(group,names,positions);
  group.name=id;
  return group;
}
