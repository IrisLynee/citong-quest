import * as T from 'three';

// x, z are local to each shop. The open aisle on the centreline connects the
// threshold to a pair of investigation points, even with both actors present.
const plans={
  tea:{npc1:[-1.35,-2.3],npc2:[1.45,-2.35],a:[-2.25,-.7],b:[2.25,-.55]},
  kiln:{npc1:[-2.65,-2.23],npc2:[1.18,-2.75],a:[-2.38,-.55],b:[3.35,-2.82]},
  office:{npc1:[-1.62,-2.85],npc2:[1.1,-1.6],a:[-1.55,-1.38],b:[4.1,-2.5]}
};
const {PI,sin,cos}=Math, TAU=2*PI,H=PI/2;
const wood=0x94512c, dark=0x522825, gold=0xe4ad5b, paper=0xffe0a7;
const jade=0x156862,blue=0x265374,china=0xc6e6df,red=0xb23322;
function paint(w,h,draw){
  const el=document.createElement('canvas');
  el.width=w;el.height=h;
  draw(el.getContext('2d'),w,h);
  const map=new T.CanvasTexture(el);
  map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;
  return map;
}
function rect(c,x,y,w,h,color){c.fillStyle=color;c.fillRect(x,y,w,h)}
function stroke(c,points,color,size=1){
  c.strokeStyle=color;c.lineWidth=size;c.beginPath();c.moveTo(...points[0]);
  for(const p of points.slice(1))c.lineTo(...p);
  c.stroke();
}
function polygon(c,points,color){
  c.fillStyle=color;c.beginPath();c.moveTo(...points[0]);
  for(const p of points.slice(1))c.lineTo(...p);
  c.closePath();c.fill();
}
function write(c,s,x,y,size,color){
  c.font='bold '+size+'px "KaiTi","STKaiti","SimSun",serif';c.fillStyle=color;
  c.textAlign='center';c.textBaseline='middle';c.fillText(s,x,y);
}
function disc(c,x,y,r,col){
  c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,TAU);c.fill();
}
function wash(c,x,y,r,col){
  const g=c.createRadialGradient(x,y,0,x,y,r);
  g.addColorStop(0,col);g.addColorStop(1,col.slice(0,7)+'00');
  rect(c,x-r,y-r,2*r,2*r,g);
}
function noise(c,w,h,rng,n=20){
  const data=c.getImageData(0,0,w,h),a=data.data;
  for(let k=0;k<a.length;k+=4){
    const v=(rng()-.5)*n;
    a[k]+=v;a[k+1]+=v;a[k+2]+=v;
  }
  c.putImageData(data,0,0);
}
function timber(c,w,h,rng){
  rect(c,0,0,w,h,'#ffefdd');
  for(let i=0;i<170;i++){
    const y=rng()*h;
    c.strokeStyle=i%3?'#45170315':'#fff4d870';c.lineWidth=.5+rng()*2;
    c.beginPath();c.moveTo(0,y);c.bezierCurveTo(135,y+4,180,y-7,w,y);c.stroke();
  }
  for(let i=0;i<17;i++){
    rect(c,0,i,w,1,'rgba(67,20,9,'+(.1*(1-i/17))+')');
    rect(c,0,h-i,w,1,'rgba(67,20,9,'+(.22*(1-i/17))+')');
  }
  noise(c,w,h,rng);
}
// Layers of roofs, river water, boats and mountains beyond the shutters.
function landscape(c,w,h,rng,night){
  c.scale(w/1024,h/512);
  const sky=c.createLinearGradient(0,0,0,512);
  const tones=night?['#213450','#598ca0','#97b8bc','#346671']:['#7fbdc5','#ffebba','#f6bc79','#86a49a'];
  tones.forEach((s,i)=>sky.addColorStop([0,.36,.58,1][i],s));rect(c,0,0,1024,512,sky);
  if(night)for(let i=0;i<125;i++)disc(c,rng()*1024,170*rng(),rng()*1.8,'#eaf2d4');
  wash(c,672,135,162,night?'#ffffff73':'#fff8bcff');
  disc(c,672,135,36,'#fffbd1');
  for(let i=0;i<100;i++){
    const x=rng()*1024,y=125+rng()*140;
    rect(c,x,y,rng()*166,rng()*5,'#ffffed1e');
  }
  for(let k=0;k<3;k++){
    const a=[[0,360]];
    for(let i=0;i<=1024;i+=5)a.push([i,215+38*k+36*sin(i*.011+4*k)+22*sin(i*.03+k)+7*sin(i*.09+k)+rng()*7]);
    a.push([1024,360]);polygon(c,a,['#77909566','#567979a8','#355961bd'][k]);
  }
  const water=c.createLinearGradient(0,340,0,512);water.addColorStop(0,night?'#48818d':'#d8b882');water.addColorStop(1,'#506f77');
  rect(c,0,340,1024,172,water);
  for(let j=0;j<600;j++){
    const x=rng()*1024;rect(c,x,340+rng()*172,rng()*54,1+rng()*3,Math.abs(x-654)<63?'#ffdb8488':'#d4ebd62d');
  }
  const ink='#264853';
  for(const x of [310,413]){
    const y=x===310?141:173;
    stroke(c,[[x,y-36],[x,y+175]],ink,4);
    for(let i=0;i<5;i++){
      const r=22+i*2.3,t=y+i*32;
      rect(c,x-r*.58,t,r*1.16,32,ink);
      polygon(c,[[x-r,t+2],[x,t-13],[x+r,t+2],[x+r+10,t-2],[x+r-6,t+9],[x-r+6,t+9],[x-r-10,t-2]],ink);
      for(const a of [-9,0,9])rect(c,x+a-1,t+16,3,9,'#ffd497');
    }
  }
  for(let i=0;i<29;i++){
    const x=36*i,y=294+rng()*24;
    rect(c,x,y,40,340-y,'#466065');
    for(let j=6;j<39;j+=9)rect(c,x+j,y+13,4,9,'#f6bd77');
    polygon(c,[[x-7,y+5],[x+12,y-9],[x+37,y-8],[x+48,y+5]],ink);
  }
  for(const [x,y,r] of [[658,413,1.19],[795,375,.72],[156,402,.86]]){
    c.save();c.translate(x,y);c.scale(r,r);
    polygon(c,[[-69,-13],[-15,-4],[65,-12],[55,4],[-50,5]],ink);
    for(const [u,l] of [[-21,103],[24,75]]){
      stroke(c,[[u,0],[u,-l]],ink,3);
      polygon(c,[[u,-l+7],[u+25,-l+1],[u+35,-23],[u,-16]],'#9a4a33');
      for(let j=0;j<6;j++)stroke(c,[[u,-18-j*(l-25)/6],[u+34-j*1.6,-23-j*(l-25)/6]],'#78412e',2);
    }
    c.restore();
  }
  for(const [x,y] of [[168,134],[372,84],[402,107],[426,89],[741,181],[766,177]])stroke(c,[[x-10,y-4],[x,y+1],[x+8,y-6]],ink,2.6);
  for(let i=0;i<410;i++){
    const x=rng()**2*223,y=rng()*276-x*.81;
    disc(c,x,y,5+rng()*31,i%6?'#274738dd':i%7?'#46705ccc':'#c7442e');
  }
  for(let i=0;i<4;i++){
    const x=i*331-56,y=442+32*sin(i*7);
    polygon(c,[[x-70,526],[x+10,y],[x+115,y+7],[x+176,y-18],[x+406,526]],'#2b4145');
    stroke(c,[[x-88,y-39],[x-41,y-6],[x+51,y],[x+122,y-4],[x+167,y-27]],'#85432b',13);
  }
}
function floorTexture(rng,solids,tea,kiln){
  return paint(1536,1280,(c,w,h)=>{
    rect(c,0,0,w,h,'#372720');
    const pw=kiln?128:378,ph=kiln?128:48;
    const palette=tea?['#a65732','#8e492f','#945238','#844433']:kiln?['#a85b42','#ac6050','#ba6449','#aa5441']:['#684235','#8b5132','#784233','#714333'];
    for(let j=0;j<h/ph;j++)for(let i=kiln?0:-1;i<w/pw;i++){
      const x=i*pw+(kiln?0:(j%3)*126),y=j*ph;
      rect(c,x+1,y+1,pw-2,ph-2,palette[Math.floor(rng()*4)]);
      rect(c,x+1,y+1,pw-2,1.55,'#ffd19442');
      if(!kiln){
        for(let n=0;n<18;n++){
          const v=y+3+rng()*(ph-6);
          stroke(c,[[x,v],[x+176,v+rng()*3-1.5],[x+pw-1,v]],n%4?'#2a130e20':'#f9d6841f',rng()*2);
        }
        for(const v of [x+10,x+pw-10])for(const z of [y+7,y+ph-7])disc(c,v,z,1.4,'#24130f88');
      }else for(let k=0;k<11;k++)wash(c,x+pw*rng(),y+ph*rng(),60*rng(),k%2?'#42190d26':'#ffdcb423');
    }
    // Light passing through the wooden lattice onto the old floor.
    c.save();
    c.translate(kiln?136:tea?82:1256,kiln?100:tea?180:90);
    c.transform(tea?.94:1,tea?.1:.12,tea?.61:kiln?.51:-.72,1,0,0);
    const grad=c.createLinearGradient(0,0,0,1260);
    const tint=tea?'#ffbe6f':kiln?'#ffc980':'#78caff';
    grad.addColorStop(0,tint+'15');grad.addColorStop(.3,tint+'85');grad.addColorStop(1,tint+'00');
    c.globalCompositeOperation='screen';c.shadowColor=tint+'45';c.shadowBlur=9;
    for(let i=0;i<10;i++)for(let j=0;j<13;j++)rect(c,i*74,j*94,i%5===4?48:67,86,grad);
    c.restore();
    const edge=c.createLinearGradient(0,0,0,250);
    edge.addColorStop(0,'#1e0904b2');edge.addColorStop(1,'#19090800');
    c.save();c.translate(w*.5,h*.5);
    for(let i=0;i<4;i++){
      const ww=i%2?h:w,hh=i%2?w:h;
      c.save();c.translate(-ww/2,-hh/2);rect(c,0,0,ww,250,edge);c.restore();c.rotate(H);
    }
    c.restore();
    for(const q of solids){
      c.save();c.translate((q.x+6)*128,(q.z+5)*128);
      c.shadowColor='#240909ae';c.shadowBlur=45; c.shadowOffsetX=24;c.shadowOffsetY=22;
      rect(c,-q.w*58,-q.d*58,q.w*116,q.d*116,'#240e066d');
      c.shadowColor='transparent';
      if(q.w>.82&&q.d<1.35&&q.h<1){
        for(const a of [-1,1])for(const b of [-1,1])wash(c,a*(q.w/2-.123)*128,b*(q.d/2-.116)*128,46,'#160603ae');
      }else if(q.h>1)rect(c,-q.w*63,-q.d*63,q.w*126,q.d*126,'#1a0c0968');
      c.restore();
    }
    noise(c,w,h,rng,kiln?29:15);
  });
}
export function createRoom(id){
  const spots=plans[id];
  if(!spots)throw new Error('未知室内场景 '+id);
  let seed=1674;
  const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
  const tea=id==='tea',kiln=id==='kiln',office=id==='office';
  const color=tea?0x982e1f:kiln?0x965329:0x245659;
  const scene=new T.Scene(),solids=[],resources=new Set(),heights={a:kiln?1.2:1,b:kiln?1.45:office?1.38:1};
  const own=obj=>{resources.add(obj);return obj};
  const block=(x,z,w,d,h)=>solids.push({x,z,w,d,h});
  scene.background=new T.Color(office?0x233e50:0xf1c88d);
  scene.fog=new T.FogExp2(office?0x43576a:0xc29974,.021);
  scene.add(new T.HemisphereLight(office?0x96bced:0xffedde,office?0x90655a:0xf7bf86,office?1.02:1.34));
  const sun=new T.DirectionalLight(office?0x93cafa:0xffdd99,office?1.32:1.92);
  sun.position.set(office?5:-5,6,-3);
  scene.add(sun);
  const fill=new T.DirectionalLight(0xffe6ca,.62);fill.position.set(1,.4,4);scene.add(fill);
  const fires=[];
  function light(x,y,z,intensity){
    const lamp=new T.PointLight(0xffae55,intensity,6.8,1.72);
    lamp.position.set(x,y,z);scene.add(lamp);fires.push([lamp,intensity]);
  }
  const raw=new T.Object3D(), frame=new T.Object3D(),batches=[];
  function origin(x=0,z=0,yaw=0,y=0){frame.position.set(x,y,z);frame.rotation.y=yaw;frame.updateMatrix()}
  function world(matrix){return new T.Matrix4().multiplyMatrices(frame.matrix,matrix)}
  function batch(geo,mat){
    own(mat);own(geo);
    const entries=[];
    batches.push(()=>{
      if(!entries.length)return;
      const m=own(new T.InstancedMesh(geo,mat,entries.length));m.receiveShadow=true;
      entries.forEach(([mat,col],i)=>{m.setMatrixAt(i,mat);m.setColorAt(i,new T.Color(col))});
      scene.add(m);
      entries.length=0;
    });
    return (c,x,y,z,w=1,h=1,d=1,rx=0,ry=0,rz=0)=>{
      raw.position.set(x,y,z);raw.scale.set(w,h,d);
      raw.rotation.set(rx,ry,rz);raw.updateMatrix();
      entries.push([world(raw.matrix),c]);
    };
  }
  const simple=new T.MeshStandardMaterial({roughness:.8});
  const gloss=new T.MeshStandardMaterial({roughness:.26,side:T.DoubleSide});
  const cube=new T.BoxGeometry(),box=batch(cube,simple);
  const beam=batch(cube,new T.MeshStandardMaterial({map:own(paint(256,96,(c,w,h)=>timber(c,w,h,rand))),roughness:.66}));
  const brass=batch(cube,new T.MeshStandardMaterial({roughness:.31,metalness:.22}));
  const glow=new T.MeshBasicMaterial({toneMapped:false}),bulb=batch(new T.SphereGeometry(.5,16,10),glow);
  const cyl=batch(new T.CylinderGeometry(.5,.5,1,14),simple);
  const dot=batch(new T.SphereGeometry(.5,9,6),simple);
  const ring=batch(new T.TorusGeometry(.5,.022,6,32),gloss);
  const loop=batch(new T.TorusGeometry(.5,.009,6,40),gloss);
  const lathe=profile=>batch(new T.LatheGeometry(profile.map(p=>new T.Vector2(...p)),22),gloss);
  const jar=lathe([[0,0],[.246,0],[.28,.058],[.25,.14],[.37,.24],[.475,.47],[.43,.68],[.24,.81],[.18,.96],[.23,1],[.15,1],[.155,.88]]);
  const bowl=lathe([[.18,0],[.22,.02],[.22,.22],[.32,.34],[.439,.68],[.5,.97],[.499,1],[.46,1],[.404,.7],[.287,.396],[.184,.316],[0,.316]]);
  const picGeo=own(new T.PlaneGeometry());
  function image(map,x,y,z,w,h,rx=0,ry=0,rz=0,bright=false){
    const opts={map:own(map),side:T.DoubleSide};
    const m=own(bright?new T.MeshBasicMaterial({...opts,toneMapped:false}):new T.MeshStandardMaterial(opts));
    const obj=new T.Mesh(picGeo,m);
    obj.position.set(x,y,z);obj.rotation.set(rx,ry,rz);obj.scale.set(w,h,1);obj.updateMatrix();
    obj.applyMatrix4(frame.matrix);scene.add(obj);return obj;
  }
  function sign(s,x,y,z,w,h,bg='#123934',fg='#ffe1a0',angle=0){
    image(paint(512,Math.min(768,Math.round(512*h/w)),(c,W,D)=>{
      rect(c,0,0,W,D,bg);c.strokeStyle=fg;c.lineWidth=4;c.strokeRect(7,7,W-14,D-14);
      if(angle===PI/4){c.translate(W/2,D/2);c.rotate(angle);c.translate(-W/2,-D/2)}
      for(let i=0;i<s.length;i++)write(c,s[i],(i+.5)*W/s.length,D*.526,Math.min(D*(angle===PI/4?.685:.8),W/s.length*.9),fg);
      noise(c,W,D,rand);
    }),x,y,z,w,h,0,0,angle);
  }
  function bar(c,x,y,z,a,b,d,r=.04){
    const dx=a-x,dy=b-y,dz=d-z,l=Math.hypot(dx,dy,dz);
    beam(c,(x+a)/2,(y+b)/2,(z+d)/2,l,r,r,0,-Math.atan2(dz,dx),Math.asin(dy/l));
  }
  function bowlSet(x,y,z,r=.32,n=1,col=china){
    const h=r*.49;
    for(let j=0;j<n;j++){
      bowl(col,x,y+j*.049,z,r,h,r);ring(blue,x,y+j*.049+h*.96,z,r*.978,r*.978,r*.978,H);
    }
    loop(blue,x,y+(n-1)*.049+h*.76,z,r*.918,r*.918,r*.918,H);
  }
  function vase(x,y,z,w,h,c=china){
    jar(c,x,y,z,w,h,w);
    for(const v of [.078,.127,.462,.966])loop(c===china?blue:gold,x,y+h*v,z,w*(v>.9?.39:v>.4?.952:.56),w*(v>.9?.39:v>.4?.952:.56),w*.95,H);
    cyl(0x291c1b,x,y+h*.923,z,w*.38,.009,w*.38);
  }
  function green(x,z,flower=false){
    vase(x,0,z,.71,.695,flower?china:0x316450);block(x,z,.68,.66,.72);
    for(let j=0;j<9;j++){
      const a=j*2.378,r=.31+.36*rand(),u=x+cos(a)*r,b=z+sin(a)*r,y=1.15+rand()*.94;
      bar(0x3b6435,x,.6,z,u,y,b,.026);
      for(let i=0;i<4;i++){
        const s=.56+i*.12;
        dot(i%2?0x557a33:0x2c5729,x+(u-x)*s,.6+(y-.6)*s,z+(b-z)*s,.13,.032,.39,.59,a+i*2);
      }
      if(flower&&j%3)for(let i=0;i<5;i++)dot(0xce4333,u+.06*cos(i*1.26),y+.03*sin(i*1.26),b+.04*sin(i*1.26),.107,.145,.069,0,a,i*1.26);
    }
  }
  function table(x,z,w,d,h=.82,tone=dark){
    block(x,z,w,d,h);
    beam(tone,x,h-.058,z,w,.116,d);
    for(const s of [-1,1]){
      const v=z+s*(d/2-.116);
      beam(tone,x,h-.169,v,w-.17,.144,.075);
      beam(tone,x,.216,v,w-.28,.054,.068);
      brass(gold,x,h-.16,v+s*.04,w-.23,.013,.013);
      for(const e of [-1,1]){
        const u=x+e*(w/2-.123);
        beam(tone,u,(h-.09)*.5,v,.099,h-.09,.105);
        beam(tone,u,.07,v,.123,.132,.129);
        brass(gold,u,.13,v,.126,.024,.132);
        bar(tone,u,.44,v,u-e*.254,h-.2,v,.065);
      }
    }
  }
  function pendant(x,y,z,round=true){
    cyl(dark,x,(4.6+y)/2,z,.019,4.6-y,.019);
    const rad=round?.57:.37,hei=round?.58:.72;
    if(round)bulb(tea?0xff9645:0xffb854,x,y,z,rad,hei,rad);
    else{
      bulb(0xffdc86,x,y,z,.39,.8,.39);
      const shape=own(new T.CylinderGeometry(.215,.215,.68,6));
      const shade=new T.Mesh(shape,own(new T.MeshBasicMaterial({color:0xffd985,toneMapped:false,side:T.DoubleSide})));
      shade.position.set(x,y,z);scene.add(shade);
    }
    for(let j=0;j<12;j++){
      const a=j*TAU/12,u=sin(a),v=cos(a);
      if(round){
        for(let i=0;i<6;i++){
          const b=.26+i*.431,t=b+.431;
          bar(0xa04323,x+rad*.501*u*sin(b),y+hei*.501*cos(b),z+rad*.501*v*sin(b),x+rad*.501*u*sin(t),y+hei*.501*cos(t),z+rad*.501*v*sin(t),.012);
        }
      }else if(j%2===0)cyl(dark,x+u*.215,y,z+v*.215,.024,.736,.024);
    }
    for(const s of [-1,1]){
      cyl(dark,x,y+s*(hei/2-.018),z,round?.346:.489,.078,round?.346:.489);
      cyl(gold,x,y+s*(hei/2+.009),z,round?.354:.491,.018,round?.354:.491);
    }
    cyl(red,x,y-hei*.5-.182,z,.044,.34,.044);
    dot(gold,x,y-hei*.5-.088,z,.099,.104,.099);
  }
  const windowView=own(paint(1024,512,(c,w,h)=>landscape(c,w,h,rand,office)));
  // Adjacent shutters reveal different parts of one panorama. Keep distant
  // landmarks in the main view and the nearby canopy around the edges.
  function crop(sx,sy,sw,sh,branch){
    return paint(384,384,(c,w,h)=>{
      c.drawImage(windowView.image,sx,sy,sw,sh,0,0,w,h);
      if(!branch)return;
      if(branch<0){c.translate(384,0);c.scale(-1,1)}
      const leaf=office?'#142937':'#274835';
      stroke(c,[[-10,264],[68,162],[83,44],[168,-4]],leaf,18);
      stroke(c,[[56,166],[155,153],[262,91],[369,70]],leaf,8);
      for(let i=0;i<186;i++){
        const x=rand()*400,y=rand()*245-x*.27;
        if(y>112&&x>138&&rand()>.38)continue;
        c.save();c.translate(x,y);c.rotate(rand()*6.2);c.scale(1,.56);
        disc(c,0,0,6+rand()*18,i%6?leaf:i%5?'#55733d':'#d55836');c.restore();
      }
    });
  }
  const sideViews=[crop(27,129,248,310,1),crop(755,119,263,325,-1),crop(489,210,261,269,-1),crop(15,210,282,257,1)];
  const wall=paint(768,320,(c,w,h)=>{
    rect(c,0,0,w,h,kiln?'#ceb293':office?'#98977c':'#f1d29a');
    for(let j=0;j<h/9;j++){
      if(!kiln&&j<25)continue;
      for(let i=0;i<34;i++){
        const x=(i-.5*(j%2))*24,y=j*9;
        rect(c,x,y,23,8,['#a85538','#8a3e2c','#aa573b','#ab5236'][Math.floor(rand()*4)]);
        rect(c,x,y,23,2,'#370e0d44');
        if(i%3)for(let k=0;k<3;k++)stroke(c,[[x+6*k,y+7],[x+6*k+5,y+2]],'#e998633a');
      }
    }
    for(let k=0;k<280;k++)wash(c,w*rand(),h*rand(),11+rand()*38,k%2?'#fff9d615':'#53261712');
    noise(c,w,h,rand,34);
  });
  for(const [x,z,turn,width] of [[0,-5,0,12],[0,5,PI,12],[-6,0,H,10],[6,0,-H,10]]){
    origin(x,z,turn);
    image(wall,0,2.4,0,width,4.8);
    beam(dark,0,.11,.072,width,.22,.14);
    if(tea&&z===-5){
      for(const e of [-1,1])beam(color,e*3.71,1.18,.072,4.58,.09,.13);
    }else beam(color,0,1.18,.072,width,.09,.13);
    for(const [y,h,d,t] of [[3.86,.21,.158,color],[4.01,.055,.17,gold],[4.275,.474,.214,dark],[4.56,.067,.23,color]]){
      beam(t,0,y,.1,width,h,d);
    }
    for(let i=0;i<width*1.5;i++){
      const u=(i+.5)/1.5-width/2;
      box(kiln?wood:jade,u,4.26,.228,.55,.291,.054);
      box(color,u,4.26,.26,.207,.207,.044,0,0,PI/4);
      box(gold,u,4.26,.285,.116,.116,.033,0,0,PI/4);
    }
    for(let j=0;j<=4;j++){
      const u=width/4*(j-2);
      if((z===-5||z===5)&&j===2)continue;
      beam(color,u,2.3,.109,.203,4.6,.239);
      beam(dark,u,.22,.123,.291,.44,.25);
      beam(gold,u,.435,.126,.303,.045,.257);
      for(let k=0;k<3;k++)beam(k===1?gold:color,u,3.576+.116*k,.134,.26+.218*k,.123,.285+k*.071);
    }
    if(x!==0){
      for(const u of [-1.23,1.23]){
        image(sideViews[(x>0?2:0)+(u>0?1:0)],u,2.418,.037,2.18,2.4);
        for(const e of [-1,1]){
          beam(dark,u+1.13*e,2.418,.096,.106,2.5,.12);
          beam(dark,u,2.418+e*1.19,.096,2.32,.099,.15);
          for(let j=0;j<6;j++)beam(color,u+e*(.098+.192*j),2.407,.1,.025,2.36,.031);
        }
        for(const y of [1.52,1.69,2.49,3.12,3.28])beam(dark,u,y,.112,2.25,.033,.041);
      }
      beam(dark,0,1.18,.166,4.94,.133,.281);
    }
    if(z===5){
      beam(dark,0,1.553,.09,2.433,3.09,.082);
      for(const e of [-1,1]){
        const u=e*.537;
        beam(color,u,1.51,.165,1.024,2.871,.08);
        for(const y of [.74,2.166]){
          box(dark,u,y,.211,.827,1.127,.021);
          box(color,u,y,.229,.781,1.086,.019);
        }
        for(let j=0;j<5;j++)for(const y of [.13,1.452,2.825])dot(gold,u+(j-2)*.173,y,.221,.058,.058,.04);
        ring(gold,e*.23,1.36,.288,.233,.233,.31);
        dot(gold,e*.23,1.47,.255,.098,.084,.098);
      }
      sign('出门',0,3.38,.153,1.05,.405);
    }
  }
  origin();
  beam(0x492522,0,4.78,0,12,.12,10);
  for(let i=-8;i<=8;i++)beam(wood,i*.71,4.65,0,.084,.141,10);
  for(const z of [-4.5,-1.5,1.5,4.5]){
    beam(color,0,4.451,z,12,.28,.23);
    beam(gold,0,4.34,z,12,.027,.24);
    for(const e of [-1,1])bar(dark,e*5.85,3.26,z,e*4.64,4.38,z,.162);
  }
  function backWindow(x,w){
    const map=tea?x<0?crop(0,3,268,389,1):crop(750,3,271,389,-1):
      x<0?crop(0,0,512,512,0):crop(512,0,512,512,0);
    image(map,x,2.346,-4.948,w,2.517);
    for(const v of [-1,1]){
      beam(dark,x+v*w*.5,2.346,-4.892,.082,2.655,.177);
      beam(dark,x,2.346+v*1.269,-4.877,w+.17,.108,.198);
      for(let i=1;i<=3;i++){
        beam(color,x+v*(w/2-.138*i),2.346,-4.833,.032,2.54,.028);
        beam(color,x,2.346+v*(1.27-i*.117),-4.847,w,.028,.025);
      }
    }
  }
  if(tea){
    const r=1.556;
    backWindow(-4.48,2.64);backWindow(4.48,2.64);
    const view=own(new T.CircleGeometry(r,72));
    const circle=new T.Mesh(view,own(new T.MeshBasicMaterial({map:own(paint(768,768,(c,w,h)=>{
      c.drawImage(windowView.image,242,0,512,512,0,0,w,h);
    })),toneMapped:false})));
    circle.position.set(0,2.11,-4.92);scene.add(circle);
    for(const [rad,t,z] of [[3.12,dark,-4.849],[3.28,color,-4.866],[3.235,gold,-4.79]])ring(t,0,2.11,z,rad,rad,1.62);
    for(const e of [-1,1]){
      const x=e*2.28;
      beam(dark,x,2.155,-4.93,.877,2.85,.067);
      sign('茶',x,2.187,-4.859,.636,.636,'#932a1b','#fae2a2',PI/4);
      for(const side of [-1,1]){
        for(let j=0;j<3;j++)beam(j===1?gold:color,x+(j-1)*.177,2.18+side*.922,-4.87,.035,.794,.04);
      }
    }
    // Silk curtain scallops above the circular opening.
    for(const e of [-1,1]){
      for(let i=0;i<28;i++){
        const t=i/27,u=.09+t*2.96,y=3.97-.64*sin(PI*t)-.2*t;
        const col=i%2?0x277967:0x30705f;
        dot(col,e*u,(4.17+y)*.5,-4.63,.25,4.22-y,.267);
        dot(gold,e*u,y,-4.513,.135,.047,.087);
      }
    }
    sign('春江茶坊',0,3.849,-4.391,2.32,.563);
  }else if(kiln){
    backWindow(-1.64,2.34);backWindow(1.64,2.34);
    beam(wood,0,2.09,-4.93,.998,3.15,.175);
    sign('南市瓷坊',0,3.745,-4.678,2.61,.676,'#60311e','#ffd68b');
    for(const e of [-1,1])for(let j=0;j<7;j++)beam(wood,e*(.627+j*.326),2.37,-4.771,.033,2.418,.054);
  }else{
    for(const e of [-1,1])backWindow(e*4.45,2.62);
    image(paint(960,520,(c,w,h)=>{
      rect(c,0,0,w,h,'#ebcb8e');
      for(let j=0;j<24;j++){
        rect(c,j*48,0,1,h,'#b58f5d8a');rect(c,0,j*48,w,1,'#b58f5d8a');
      }
      const land=[[0,0],[332,0],[343,49],[476,68],[360,108],[249,120],[245,160],[286,177],[332,142],[397,162],[301,240],[377,265],[276,286],[257,412],[158,451],[181,520],[0,520]];
      polygon(c,land,'#9f9a62');stroke(c,land,'#584321',5);
      for(let j=0;j<78;j++){
        const x=rand()*191,y=rand()*518;
        stroke(c,[[x-11,y+8],[x,y-6],[x+14,y+8]],'#686332',3);
      }
      for(let j=0;j<23;j++){
        const x=410+rand()*437,y=104+rand()*375;
        stroke(c,[[x-13,y+7],[x,y-2],[x+17,y+7]],'#367078',3);
      }
      const route=[[259,159],[422,95],[591,196],[712,270],[623,410],[377,431],[268,369]];
      c.setLineDash([9,5]);stroke(c,route,'#a13c22',4);c.setLineDash([]);
      for(const [x,y] of route)disc(c,x,y,9,'#a43d1e');
      write(c,'泉州',212,157,35,'#3d281b');write(c,'海 路 图',823,59,48,'#3d281b');
      for(const r of [64,53,22]){c.strokeStyle='#694827';c.lineWidth=2;c.beginPath();c.arc(827,381,r,0,TAU);c.stroke()}
      for(let i=0;i<8;i++)polygon(c,[[819,381],[837,381],[827+sin(H*i/2)*61,381+cos(H*i/2)*61]],'#694827');
      noise(c,w,h,rand,29);
    }),0,2.318,-4.9,4.36,2.36);
    for(const y of [1.12,3.5])beam(wood,0,y,-4.82,4.694,.108,.099);
    sign('顺风船行',0,3.911,-4.602,2.61,.594,'#152e31');
  }
  function shelf(x,z,w,kind,high=3.16){
    block(x,z,w,.66,high);
    beam(dark,x,high/2,z-.301,w,high,.06);
    for(let i=0;i<=3;i++)beam(kind==='porcelain'?wood:dark,x+(i/3-.5)*w,high/2,z,.081,high,.628);
    for(let i=0;i<=4;i++){
      const y=.18+(high-.22)*i/4;
      beam(kind==='porcelain'?wood:dark,x,y,z,w+.12,.073,.704);
      brass(gold,x,y+.018,z+.356,w+.094,.008,.014);
      if(i===4)continue;
      for(let j=-1;j<=1;j++){
        const u=x+w*j/3;
        if(kind==='books'){
          const n=3+Math.floor(rand()*3);
          for(let q=0;q<n;q++){
            const t=u+rand()*.06-.03;
            const c=[blue,0x304443,0x581912,0x1e403e][Math.floor(rand()*4)];
            beam(paper,t,y+.084+q*.097,z,.581,.084,.432);
            box(c,t,y+.126+q*.097,z,.59,.018,.45);
            box(c,t-.228,y+.087+q*.097,z+.222,.039,.109,.01);
          }
        }else if(kind==='tea'){
          for(const s of [-1,1]){
            const t=u+s*.19;
            cyl(j===0?0x5b2f23:0x38695d,t,y+.261,z,.329,.456,.329);
            cyl(gold,t,y+.478,z,.337,.043,.337);
            box(paper,t,y+.268,z+.165,.112,.168,.012);
            box(red,t,y+.269,z+.173,.044,.088,.008);
          }
        }else if((i+j)%2===0){
          for(const s of [-1,1])bowlSet(u+s*.199,y+.037,z,.36,3+Math.floor(rand()*4));
        }else vase(u,y+.037,z,.47,.61);
      }
    }
  }
  function sheet(x,y,z,heading,turn=0){
    image(paint(384,512,(c,w,h)=>{
      rect(c,0,0,w,h,'#f5d79d');
      write(c,heading,w/2,55,64,'#422314');
      for(let i=0;i<=6;i++)rect(c,24+i*56,104,2,366,'#a84930');
      for(let i=0;i<11;i++){
        rect(c,24,104+i*36,336,1,'#9b5a39');
        for(let j=0;j<6;j++){
          const x=33+j*56,y=122+i*36;
          for(let k=0;k<5;k++)stroke(c,[[x+rand()*30,y-11],[x+rand()*36,y],[x+rand()*39,y+12]],'#26170f',2.8);
        }
      }
      rect(c,253,361,78,79,'#ab220e');write(c,'验',292,403,53,'#f2b878');
      noise(c,w,h,rand,28);
    }),x,y,z,.493,.66,-H,0,turn);
  }
  function knot(x,y,z,r,c=0x81653b){
    for(let j=0;j<3;j++)ring(c,x,y+j*.024,z,r,r,.418,H,.1*j,0);
    for(let i=0;i<56;i++){
      const t=i*TAU/56;
      dot(c,x+.5*r*cos(t),y+.041,z+.5*r*sin(t),.068,.086,.061,t,.44+t);
    }
    for(let i=0;i<3;i++)bar(c,x-r*.65,y+.03,z-.04+i*.041,x+r*.65,y+.038,z+.05+i*.035,.027);
  }
  function crate(x,z,y,w,wet=false){
    const h=w*.875;
    for(let j=0;j<6;j++)beam(wet&&j<3?0x613f27:0xad6b37,x,y+(j+.5)*h/6,z,w,h/6-.009,w*.84);
    for(const e of [-1,1]){
      for(const s of [-1,1])beam(dark,x+e*w*.46,y+h/2,z+s*w*.412,w*.087,h,.103);
      beam(wood,x,y+h/2+e*(h/2-.085),z,w+.03,.126,w*.949);
      box(wet?0x554c2e:0xc5a35d,x+e*w*.27,y+h/2,z,.052,h+.052,w*.956);
    }
    if(wet){
      sign('乙',x,y+h*.584,z+w*.436,.334,.37,'#ecc087','#29180f',-.073);
      knot(x,y+h+.046,z,.49,0x655232);
      for(let i=0;i<50;i++){
        const u=x+(rand()-.5)*w*.84;
        const hh=.18+rand()*.3*(1+.48*cos(u*23));
        box(0x4f3123,u,y+hh*.5,z+w*.4215,.028,hh,.005);
      }
    }
  }
  const [ax,az]=spots.a,[bx,bz]=spots.b;
  const wisps=[];
  if(tea){
    table(ax,az,2.35,1.15);table(bx,bz,2.42,1.14);
    for(const e of [-1,1]){
      shelf(e*4.47,-4.53,2.55,'tea',2.19);
      table(e*4.9,2.71,1.56,1.048);
      vase(e*4.78,.82,2.73,.34,.446);
      bowlSet(e*4.33,.821,2.74,.197);
      green(e*5.32,-2.15,true);green(e*2.295,4.38);
      pendant(e*2.388,2.917,-.57);pendant(e*4.74,3.296,2.79);
      light(e*2.388,2.571,-.57,6.8);
      for(const z of [-2.61,.91]){
        const x=e*3.58;
        table(x,z,.623,.58,.438);box(jade,x,.475,z,.563,.096,.536);
      }
    }
    beam(0x70432b,ax-.234,.845,az,.962,.056,.812);
    const shard=batch(new T.LatheGeometry([[.081,.026],[.19,.105],[.228,.186],[.219,.189],[.181,.111],[.07,.038]].map(p=>new T.Vector2(...p)),9,0,1.36),gloss);
    for(let j=0;j<4;j++){
      const a=j*1.57;
      shard(china,ax-.256+.082*cos(a),.88,az+.079*sin(a),1,1,1,0,H-a-.68);
    }
    cyl(blue,ax-.268,.911,az,.168,.064,.168);cyl(china,ax-.268,.947,az,.181,.012,.181);
    knot(ax+.66,.855,az,.514,0x655035);
    bowlSet(ax-.9,.821,az-.105,.297,2);
    box(jade,bx+.41,.828,bz,.925,.015,1.122);
    sheet(bx-.452,.84,bz,'提货单',-.22);
    const u=bx+.502;
    dot(0x8c3f29,u,.993,bz-.066,.423,.301,.419);
    cyl(dark,u,1.133,bz-.066,.288,.043,.288);dot(gold,u,1.18,bz-.066,.068,.07,.069);
    bar(wood,u-.104,.976,bz-.066,u-.36,1.128,bz-.066,.076);
    ring(wood,u+.235,1.014,bz-.066,.236,.26,.579);
    for(const s of [-1,1]){
      const x=u+s*.244,z=bz+.296;
      bowlSet(x,.843,z,.183);cyl(0xb56828,x,.912,z,.134,.006,.134);
      wisps.push([x,.939,z]);
    }
  }else if(kiln){
    table(ax,az,2.39,1.24,.668,wood);
    shelf(bx,bz,2.827,'porcelain',3.013);
    bar(0x543311,bx,1.68,bz+.359,bx+.03,1.83,bz+.36,.018);
    sign('乙',bx,1.495,bz+.373,.267,.425,'#e6b262','#352410',-.118);
    cyl(0xba7834,ax,.863,az,.927,.365,.927);
    for(let j=0;j<13;j++){
      const y=.696+j*.031;
      ring(j%5===1?0x805227:0xe4a355,ax,y,az,.953,.953,.722,H);
    }
    for(let i=0;i<48;i++){
      const a=i*TAU/48,x=ax+.483*sin(a),z=az+.483*cos(a);
      box(i%4?0xd09749:0x4c5539,x,.89,z,.022,.425,.029,0,a);
      const b=a+TAU/48;
      bar(0x603920,x,i%2?.945:.811,z,ax+.498*sin(b),i%2?.811:.945,az+.498*cos(b),.024);
    }
    bowlSet(ax-.198,1.045,az,.36,5);bowlSet(ax+.18,1.045,az,.345,4);
    for(let j=0;j<145;j++){
      const t=rand()*TAU,r=.28+rand()*.164,u=ax+r*cos(t),z=az+r*sin(t);
      bar(j%2?0xffcb51:0xe3b566,u,1.05,z,u+(rand()-.5)*.298,1.062+rand()*.176,z+(rand()-.5)*.23,.01);
    }
    for(let i=0;i<50;i++){
      const y=.707+rand()*.14;
      bar(0xfed878,ax+.635+rand()*.18,y,az-.42,ax+.725+rand()*.14,y+rand()*.079,az+.437,.013);
    }
    light(-2.435,2.838,-.73,5.4);light(3.43,2.789,-1.612,6.34);
    pendant(-2.462,3.316,-.67,false);pendant(3.46,3.398,-1.56,false);
    shelf(-4.48,-4.48,2.61,'porcelain');
    table(-.755,-4.414,4.34,.809,.756,wood);
    for(let i=0;i<9;i++)vase(-2.52+i*.438,.756,-4.394,.379,.51+rand()*.31,i%3?china:0x9c5b34);
    for(const e of [-1,1]){
      for(let i=0;i<3;i++){
        const x=e*5.248,z=1.711-i*1.354;
        vase(x,0,z,.957,1.05+rand()*.416,e===1?0x628473:0xa2542f);
        block(x,z,.954,.95,1.27);
      }
      block(e*4.139,3.68,2.41,1.38,1.822);
      for(let j=0;j<2;j++)crate(e*(3.623+j*1.157),3.68,0,1.088);
      crate(e*4.49,3.659,.972,.946);
    }
    for(let i=0;i<115;i++){
      const x=-2.233+(rand()-.5)*3.452,z=-.59+(rand()-.5)*2.96;
      bar(i%2?0xd09037:0xf0ce75,x,.016,z,x+rand()*.321-.16,.015,z+rand()*.421-.2,.009);
    }
  }else{
    table(ax,az,3.03,1.344,.894,dark);
    box(0x194638,ax,.906,az,2.732,.021,1.105);
    const u=ax-.533;
    sheet(u,.923,az,'运 账',.08);
    for(let i=0;i<5;i++){
      const x=ax-1.075+rand()*.054;
      beam(paper,x,.959+.083*i,az,.381,.072,.591);
      box(blue,x,1+.083*i,az,.398,.018,.598);
    }
    beam(dark,ax+.49,.955,az,.948,.051,.612);
    for(const z of [-.279,.073,.276])beam(wood,ax+.49,1,az+z,.958,.057,.043);
    for(let i=0;i<11;i++){
      const x=ax+.104+i*.077;
      brass(gold,x,1,az,.012,.012,.546);
      for(let j=0;j<7;j++)dot(j%2?0xd08135:0xe3b461,x,1.019,az+(j<5?-.229+j*.054+.037*(i%2):.127+(j-5)*.068),.061,.066,.046);
    }
    cyl(jade,ax+1.222,1.046,az-.27,.176,.272,.176);
    for(let j=0;j<6;j++)bar(j%2?gold:wood,ax+1.22,1.068,az-.26,ax+1.22+rand()*.29-.15,1.43+rand()*.16,az-.312+rand()*.166,.017);
    crate(bx,bz,0,1.41,true);block(bx,bz,1.446,1.345,1.39);
    for(const x of [3.44,4.795]){
      crate(x,-3.987,0,1.21);block(x,-3.987,1.23,1.21,1.15);
    }
    crate(4.755,-3.93,1.077,1.006);
    shelf(-4.522,-4.473,2.714,'books');
    for(const e of [-1,1]){
      shelf(e*4.187,3.789,2.766,'books');
      green(e*5.254,.492);
      pendant(e*3.752,2.96,.95,false);pendant(e*2.34,3.263,-2.673,false);
    }
    for(let i=0;i<2;i++){
      const x=-4.882,z=-1.313-1.397*i;
      crate(x,z,0,1.28);block(x,z,1.311,1.243,1.184);
    }
    light(ax,2.625,az,11);light(bx-.97,2.02,bz+.755,8.7);
  }
  image(floorTexture(rand,solids,tea,kiln),0,0,0,12.048,10.048,-H);
  for(const build of batches)build();
  const count=122+wisps.length*27;
  const spots3d=new T.BufferAttribute(new Float32Array(count*3),3);
  const particles=own(new T.BufferGeometry());particles.setAttribute('position',spots3d);
  const dust=new T.Points(particles,own(new T.PointsMaterial({color:0xffe8b1,transparent:true,depthWrite:false,opacity:.46,size:.022,blending:T.AdditiveBlending})));
  dust.frustumCulled=false;scene.add(dust);
  function update(dt,time=0){
    for(let j=0;j<fires.length;j++){
      const [l,f]=fires[j];l.intensity=f*(1+.02*cos(time*4+j)+.015*cos(time*13+j));
    }
    for(let i=0;i<count;i++){
      if(i<122)spots3d.setXYZ(i,5.48*sin(i*5.347)+.13*sin(i+time),.115+((i*.31+time*.079)%3.846),4.21*cos(i*13.87)+.11*sin(i*.681+time*.54));
      else{
        const [x,y,z]=wisps[Math.floor((i-122)/27)],q=(time*.731+i*.411)%1;
        spots3d.setXYZ(i,x+.054*sin(9*q+time)+.024*sin(i*31),y+.484*q,z+.018*sin(i*3.73));
      }
    }
    spots3d.needsUpdate=true;
  }
  update(0,0);
  function dispose(){
    // Actors are supplied and reused by the game. Dispose room-owned assets only.
    for(const obj of resources)obj.dispose();
    resources.clear();scene.clear();
  }
  return {scene,solids,spots,heights,update,dispose};
}

