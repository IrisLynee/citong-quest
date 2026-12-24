import * as THREE from 'three';

const { PI, sin, cos, abs, sqrt, pow }=Math;
const tau=PI*2, V=(x,y,z)=>new THREE.Vector3(x,y,z);
const slate=0x4b4640, dark=0x433534, granite=0x989187, pale=0xc3b6a0;
const gold=0xd89644, green=0x214544, jade=0x397376, vermilion=0x973226;
const randGen=initial=>()=>((initial=Math.imul(initial,1664525)+1013904223>>>0)/4294967296);

export function paint(w,h,draw) {
  const canvas=document.createElement('canvas');
  canvas.width=w;canvas.height=h;
  draw(canvas.getContext('2d'),w,h);
  const map=new THREE.CanvasTexture(canvas);
  map.colorSpace=THREE.SRGBColorSpace;
  map.anisotropy=4;
  return map;
}

// Granite flecks, rain stains and powdering on the exposed edges of each block.
function weathered(bark=false) {
  const rand=randGen(56);
  return paint(128,128,(ctx,w,h)=>{
    const pixels=ctx.createImageData(w,h);
    const noise=new Float32Array(w*h);
    for(let k=2;k<=64;k*=2) {
      const ny=bark?Math.max(2,k>>3):k, f=Float32Array.from({length:k*ny},rand);
      for(let i=0;i<noise.length;i++) {
        const x=(i%w)*k/w,y=Math.floor(i/w)*ny/h;
        const a=x|0,b=y|0,u=x-a,v=y-b;
        const at=(dx,dy)=>f[(b+dy)%ny*k+(a+dx)%k];
        const n=(1-v)*((1-u)*at(0,0)+u*at(1,0))+v*((1-u)*at(0,1)+u*at(1,1));
        noise[i]+=(n-.5)*(bark?47:21);
      }
    }
    for(let i=0;i<noise.length;i++) {
      const x=i%w,y=Math.floor(i/w);
      const seam=Math.min(x,w-1-x,y,h-1-y);
      const tone=noise[i]+220+rand()*31-(bark?6:seam<2?32:seam<4?-12:0);
      pixels.data.set([tone,tone,tone,255],i*4);
    }
    ctx.putImageData(pixels,0,0);
  });
}

export function workshop(root) {
  const rand=randGen(209),grain=weathered(),bark=weathered(true);
  const rock=new THREE.MeshStandardMaterial({map:grain,roughness:.77});
  const wood=new THREE.MeshStandardMaterial({map:bark,roughness:.91});
  const stub=new THREE.Object3D(),frame=new THREE.Object3D(),matrix=new THREE.Matrix4();
  const sets=[];
  function batch(shape,mat=rock) {
    const items=[];
    sets.push({items,shape,mat});
    return (c,x,y,z,w,h,d,rx=0,ry=0,rz=0)=>{
      stub.position.set(x,y,z);stub.scale.set(w,h,d);
      if(rx?.isQuaternion)stub.quaternion.copy(rx);
      else stub.rotation.set(rx,ry,rz,'YXZ');
      stub.updateMatrix();matrix.multiplyMatrices(frame.matrix,stub.matrix);
      items.push([matrix.clone(),new THREE.Color(c).multiplyScalar(.88+.21*rand())]);
    };
  }
  function at(x=0,y=0,z=0,angle=0,scale=1){
    frame.position.set(x,y,z);frame.rotation.y=angle;
    frame.scale.setScalar(scale);frame.updateMatrix();
  }
  const box=batch(new THREE.BoxGeometry());
  const bead=batch(new THREE.SphereGeometry(.5,7,4));
  const oct=batch(new THREE.CylinderGeometry(.5,.5,1,8,1,false,PI/8));
  const tube=batch(new THREE.CylinderGeometry(.5,.5,1,7));
  const taper=batch(new THREE.CylinderGeometry(.34,.5,1,8,1,false,PI/8));
  // Ends are buried by the next branch or foliage. Only the bark is visible.
  const limb=batch(new THREE.CylinderGeometry(.37,.5,1,6,1,true),wood);
  const up=V(0,1,0);
  function beam(a,b,size,color,draw=tube){
    const diff=b.clone().sub(a),len=diff.length();
    const q=new THREE.Quaternion().setFromUnitVectors(up,diff.normalize());
    draw(color,(a.x+b.x)*.5,(a.y+b.y)*.5,(a.z+b.z)*.5,size,len+(draw===limb?.24:.025)*size,size,q);
  }
  function flush() {
    for(const {items,shape,mat} of sets){
      if(!items.length)continue;
      const mesh=new THREE.InstancedMesh(shape,mat,items.length);
      mesh.castShadow=mesh.receiveShadow=true;
      items.forEach(([m,c],i)=>{mesh.setMatrixAt(i,m);mesh.setColorAt(i,c)});
      root.add(mesh);
    }
  }
  return {batch,box,oct,bead,tube,taper,beam,limb,at,flush,rand};
}

export function pagoda(a,x,z,R) {
  const {box,oct,bead,taper,tube,beam,at,rand}=a;
  const roof=R===1?0x655b52:0x615c56;
  at(x,0,z,0,R);
  const band=(y,r,h,c)=>oct(c,0,y,0,2*r,h,2*r);
  for(const [y,r,h,c] of [[.12,3.51,.24,slate],[.315,3.39,.15,pale],[.59,3.27,.42,granite],[.86,3.38,.13,pale],[.99,3.3,.13,granite]]) band(y,r,h,c);
  let y=1.05;
  for(let j=0;j<5;j++){
    const r=2.405-j*.188, front=r*cos(PI/8), w=2*r*sin(PI/8);
    const storey=4.1-j*.158, eave=y+storey-.83;
    const brim=r+.91-j*.034;
    at(x,0,z,0,R);
    band((y+eave)*.5,r-.046,eave-y,0x46413e);
    band(y+.13,r+.4,.265,pale);
    band(y+.32,r+.17,.145,granite);
    band(eave-.39,r+.09,.132,granite);
    band(eave-.04,r+.48,.23,slate);
    band(eave+.115,brim-.14,.15,roof);
    // Offset half the width of the diagonal to meet the collar at the next storey.
    for(let k=0;k<5;k++)band(eave+.19+.13*k,brim-.19*k,.135,0x7a7164);
    for(let i=0;i<8;i++){
      at(x,0,z,i*PI/4,R);
      const b=.55-.035*j, solid=(i+j)%2===1;
      const course=(storey-1.65)/7;
      const mid=y+.424+course*3.5;
      for(let k=0;k<7;k++){
        const level=y+.423+course*(k+.5);
        for(const sign of [-1,1]){
          box(k%2?granite:0xa99e8c,(w+b)*sign*.25,level,front-.055,(w-b)*.5-.008,course-.012,.13);
        }
        if(k===6 || (k===0 && solid))box(granite,0,level,front-.045,b+.02,course-.007,.125);
      }
      // Shadowed niches with raised sculptural figures alternate with recessed doors.
      for(const sign of [-1,1]){
        box(pale,(b/2+.062)*sign,mid,front+.04,.109,course*7.05,.154);
        box(0x766e66,(b/2+.041)*sign,mid,front+.126,.033,course*6.5,.036);
        box(granite,sign*.126,mid+course*2.6,front+.07,.418,.125,.162,0,0,-sign*.53);
      }
      if(solid){
        box(0x6c635b,0,mid,front-.02,b,course*5.4,.085);
        bead(pale,0,mid+course*1.24,front+.028,.232,.307,.196);
        taper(0xb1a089,0,mid-course*.38,front+.053,b*.71,course*2.43,.243);
        bead(0x948577,0,mid-course*1.6,front+.063,b*.94,.22,.356);
      }else {
        box(0x2c2726,0,mid-.08,front-.03,b,course*6.4,.068);
        for(let k=-1;k<=1;k++)box(0x503e31,k*b*.265,mid-.12,front+.002,.03,course*5.9,.038);
      }
      box(pale,0,mid+course*3.53,front+.025,w-.03,course*.45,.29);
      const corner=w*.5;
      tube(0xb3ac9f,corner,mid,front,.238,course*7+.12,.238);
      for(const h of [y+.445,eave-.54])box(pale,corner,h,front,.304,.168,.313);
      // Balustrades, bracket clusters and stepped eave ribs.
      for(const f of [0,.5,1]){
        const u=(w+.254)*(f-.5);
        box(granite,u,y+.528,front+.291,.126,.61,.128);
        bead(pale,u,y+.86,front+.291,.151,.15,.151);
        box(0xa59987,w*(f-.5),eave-.243,front+.129,.16,.305,.442);
        box(pale,w*(f-.5),eave-.104,front+.172,.36,.147,.636);
      }
      for(const h of [.451,.733])box(0xc4bcae,0,y+h,front+.294,w+.27,.084,.077);
      const rim=brim*cos(PI/8),len=brim*sin(PI/8);
      const tip=(u)=>V(len*u,eave+.14+.296*pow(abs(u),2.6),rim);
      for(let l=0;l<10;l++){
        const u=l/5-1;
        beam(tip(u),tip(u+.2),.139,0xa79c89,box);
        const v=tip(u);
        beam(v,V((r-.02)*sin(PI/8)*u,eave+.78,front-.011),.088,0x8a8074);
      }
      const p=tip(1);
      beam(p,V(p.x+.081,p.y+.22,p.z+.17),.138,pale);
      tube(dark,p.x,p.y-.218,p.z,.028,.341,.028);
      taper(0x584735,p.x,p.y-.399,p.z,.178,.155,.178);
      bead(gold,p.x,p.y-.5,p.z,.053,.085,.053);
    }
    y+=storey;
  }
  at(x,0,z,0,R);
  taper(roof,0,y+.24,0,3.06,.624,3.06);
  taper(0x796a5e,0,y+.76,0,2.16,.51,2.16);
  band(y+1.032,.91,.115,pale);
  bead(0x7d7565,0,y+1.28,0,1.05,.59,1.05);
  taper(0x584d40,0,y+2.15,0,.53,2.15,.53);
  for(let i=0;i<7;i++){
    const width=1.16-.11*i;
    tube(i%2 ? 0x463d35:0x8d7953,0,y+1.61+i*.231,0,width,.091,width);
  }
  bead(gold,0,y+3.19,0,.354,.442,.354);
  tube(gold,0,y+3.52,0,.076,.44,.076);
  for(let i=0;i<8;i++){
    at(x,0,z,i*PI/4+PI/8,R);
    beam(V(0,y+2.95,0),V(0,y-.217,2.56),.023,0x564b42);
  }
}

function archive(root,a){
  const {at,box,bead,tube,beam,oct,taper,batch}=a;
  const cloud=paint(1024,256,(ctx,w,h)=>{
    ctx.fillStyle='#173130';ctx.fillRect(0,0,w,h);
    ctx.strokeStyle='#d3a550';ctx.lineWidth=5;ctx.strokeRect(12,12,w-24,h-24);
    ctx.lineWidth=1;ctx.strokeRect(21,21,w-42,h-42);
    for(const side of [-1,1])for(const angle of [-1,1]){
      ctx.save();ctx.translate(side<0?0:w,angle<0?0:h);ctx.scale(-side,-angle);
      ctx.lineWidth=8;ctx.beginPath();ctx.moveTo(35,72);ctx.lineTo(35,39);ctx.lineTo(111,39);ctx.lineTo(111,60);ctx.lineTo(77,60);ctx.stroke();ctx.restore();
    }
    ctx.fillStyle='#f8d184';ctx.shadowColor='#381708';ctx.shadowOffsetY=9;ctx.shadowBlur=5;
    ctx.textAlign='center';ctx.textBaseline='middle';ctx.font='bold 182px STKaiti,KaiTi,SimSun,serif';
    [...'刺桐津'].forEach((c,i)=>ctx.fillText(c,266+i*246,135));
  });
  const sign=batch(new THREE.PlaneGeometry(),new THREE.MeshBasicMaterial({map:cloud,toneMapped:false}));
  const light=batch(new THREE.SphereGeometry(.5,18,12),new THREE.MeshStandardMaterial({color:0xffde9b,emissive:0xff5b14,emissiveIntensity:1.8}));
  at(0,0,-7);
  for(const side of [-1,1]){
    const x=side*3.9;
    box(slate,x,.122,0,1.04,.244,1.42);
    box(granite,x,.28,0,.982,.14,1.282);
    box(pale,x,.384,0,.914,.096,1.158);
    box(granite,x,.815,0,.849,.781,.977);
    for(const d of [-1,1]){
      box(0x685f57,x,.829,d*.495,.485,.488,.043,0,0,.785);
      box(0xbeb29f,x,.829,d*.516,.406,.406,.033,0,0,.785);
      for(let i=0;i<8;i++){
        const t=i*PI/4;
        bead(0x9c9180,x+sin(t)*.138,.829+cos(t)*.138,d*.55,.107,.196,.076,0,0,-t);
      }
      bead(pale,x,.829,d*.564,.116,.116,.07);
      // Curled stone buttresses on both sides of the central shaft.
      for(let i=0;i<5;i++){
        const v=i/5;
        box(i===0?slate:granite,x,.216+.248*i,d*(.977-.351*v),.58,.255,.691-.423*v);
      }
      for(let i=0;i<12;i++){
        const t=i*PI/22;
        box(0xb5a990,x,.342+sin(t)*.884,d*(.663+cos(t)*.569),.593,.188,.139,d*(PI*.5-t));
      }
    }
    for(const [y,w,h,c] of [[1.232,.9,.152,pale],[1.381,.742,.153,slate],[1.491,.79,.089,granite],
         [3.002,.718,3.017,0xb6a996],[4.512,.774,.181,pale],[4.668,.959,.138,slate],[4.808,1.129,.21,granite]]){
      oct(c,x,y,0,w,h,w);
    }
    for(const d of [-1,1]){
      const z=d*.335;
      box(0x726154,x,3.015,z,.242,2.68,.018);
      box(0xb3a287,x,3.015,z+d*.012,.216,2.63,.023);
      for(let j=0;j<12;j++){
        const k=1.875+j*.209;
        box(0x665549,x,k,z+d*.031,.122,.122,.027,0,0,PI/4);
        bead(0xb9986d,x,k,z+d*.059,.116,.109,.045);
      }
      for(let i=0;i<4;i++)box(i%2?vermilion:green,x,4.98+.124*i,d*.12,.85+i*.18,.119,1.11+i*.154);
      // Low corner brace, painted ruyi scroll and tassel.
      beam(V(x,3.94,d*.188),V(x-side*1.12,4.992,d*.188),.212,0x773325,box);
      beam(V(x,4.19,d*.304),V(x-side*.85,4.99,d*.304),.057,gold);
      for(let i=0;i<5;i++){
        bead(0x984431,x-side*(.461+.106*i),4.866-.082*i,d*.257,.123,.193,.105,0,0,.54*side);
      }
      const lx=x-side*.526, lz=d*1.043;
      tube(0x35231c,lx,5.073,lz,.029,.979,.029);
      light(0xf17129,lx,4.003,lz,.457,.675,.457);
      for(let k=0;k<10;k++){
        const r=tau*k/10;
        const v=t=>V(lx+.231*sin(t)*cos(r),4.003+.338*cos(t),lz+.231*sin(t)*sin(r));
        for(let j=1;j<=6;j++)beam(v(j*PI/8),v((j+1)*PI/8),.014,0xac351e);
      }
      for(const f of [-1,1]){
        tube(dark,lx,4.003+f*.314,lz,.267,.078,.267);
        tube(gold,lx,4.003+f*.277,lz,.271,.018,.271);
      }
      bead(gold,lx,3.588,lz,.102,.128,.102);
      taper(vermilion,lx,3.382,lz,.125,.359,.125);
    }
  }
  for(const [y,w,h,d,c] of [[4.931,8.49,.266,.554,0x55291e],[5.148,8.64,.198,.663,vermilion],[5.357,8.976,.249,.793,green],
        [5.492,8.965,.083,.938,gold],[5.636,9.109,.189,1.975,0x622619],[5.78,9.263,.149,2.23,0x3f271d]])box(c,0,y,0,w,h,d);
  for(const side of [-1,1]){
    const z=side*.515;
    box(dark,0,5.275,z,3.122,.976,.255);
    box(gold,0,5.275,z+side*.101,3.04,.882,.097);
    sign(0xffffff,0,5.275,z+side*.157,2.948,.781,0,side<0?PI:0);
    for(const d of [-1,1]){
      for(let i=0;i<7;i++) {
        const x=d*(1.753+i*.263);
        box(gold,x,5.289,side*.413,.159,.159,.03,0,0,PI/4);
        box(0xb43f2c,x,5.288,side*.427,.123,.123,.031,0,0,PI/4);
        bead(gold,x,5.292,side*.461,.069,.069,.047);
        box(0xcf893c,x,5.035,side*.348,.212,.052,.034);
      }
      for(let i=0;i<3;i++){
        const x=d*(1.788+i*.791);
        box(0x713121,x,5.55,side*.881,.325,.194,.364);
        for(const t of [-1,1]){
          box(jade,x+t*.132,5.623,side*.848,.285,.145,.607,0,0,t*.508);
          box(gold,x+t*.132,5.616,side*1.156,.173,.072,.025,0,0,t*.508);
        }
      }
    }
  }
  const point=(u,v,d)=>V((4.295+.51*v)*u,
    5.994+.901*pow(1-v,2)+(.306+.423*v)*pow(abs(u),5),d*1.269*v);
  for(const d of [-1,1]) {
    for(let i=0;i<=72;i++){
      const u=i/36-1;
      for(let j=0;j<5;j++) {
        const p=point(u,j/5,d),q=point(u,(j+1)/5,d);
        const c=i%5===0?0xa04530:0xa44e34;
        beam(p,q,.163,c,box);
        beam(p.clone().add(V(.041,.085,0)),q.clone().add(V(.041,.085,0)),.112,i%4===0?0xbd6241:0xc96a43);
      }
      const tip=point(u,1,d);
      tube(0x6f3826,tip.x,tip.y,tip.z,.139,.125,.139,PI/2);
      tube(0xf0be76,tip.x,tip.y,tip.z+d*.061,.072,.03,.072,PI/2);
      if(i===72)continue;
      const q=point((i+1)/36-1,1,d);
      for(const [dy,col,width] of [[-.161,0x4d2321,.212],[-.29,green,.136],[-.388,gold,.045]])
        beam(tip.clone().add(V(0,dy,0)),q.clone().add(V(0,dy,0)),width,col,box);
    }
    // Main ridge rises to a forked swallow's tail at the gable.
    for(let i=0;i<30;i++){
      const u=i/30;
      for(const [dy,col,width] of [[.16,0x743522,.265],[.306,pale,.112],[.402,green,.077]]){
        const ridge=u=>V(d*(4.35*u+.422*pow(u,10)),6.874+dy+.896*pow(u,6),0);
        beam(ridge(u),ridge(u+1/30),width,col,box);
      }
    }
    for(const side of [-1,1]){
      for(let i=0;i<16;i++){
        const start=u=>V(d*(4.2+.675*u),7.122+.658*pow(1-u,4)-.399*sin(PI*u),side*1.401*u);
        beam(start(i/16),start((i+1)/16),.144,0xe7c696);
      }
      bead(gold,d*4.804,6.972,side*1.327,.181,.243,.23);
    }
  }
  for(let i=-3;i<=3;i++) {
    box(green,i*.319,7.29,0,.201,.205,.215,0,0,PI/4);
    bead(gold,i*.319,7.334,0,.182,.142,.271);
  }
}

function botanicalAtlas(flower) {
  const random=randGen(flower?1024:773);
  return paint(384,384,(ctx,w,h)=>{
    ctx.translate(w/2,h*.428);ctx.scale(w/384,h/384);ctx.lineCap='round';
    function blade(x,y,alpha,size,light){
      ctx.save();
      ctx.translate(x,y);ctx.rotate(alpha);ctx.scale(size,size);
      ctx.beginPath();ctx.moveTo(0,0);
      ctx.bezierCurveTo(17,-9,10,-24,0,-35);
      ctx.bezierCurveTo(-9,-22,-15,-8,0,0);
      ctx.fillStyle=light;ctx.fill();
      ctx.strokeStyle='#d4d19c';ctx.lineWidth=.63;
      ctx.beginPath();ctx.moveTo(0,1);ctx.lineTo(0,-28);ctx.stroke();ctx.restore();
    }
    for(let i=0;i<(flower?5:24);i++){
      const theta=random()*tau,l=(flower?91:130)*sqrt(random());
      const x=sin(theta)*l,y=cos(theta)*l;
      ctx.beginPath();ctx.moveTo(0,113);
      ctx.quadraticCurveTo(x*.31,55+y*.5,x,y);
      ctx.lineWidth=1+random()*1.4;ctx.strokeStyle='#71523d';ctx.stroke();
      for(let j=0;j<(flower?12:8);j++){
        const t=flower ? j*.523 : j*.965;
        const r=(flower?14:32)*(1-j/13);
        if(!flower) {
          blade(x+r*sin(t),y+r*cos(t),theta+random()*2-.91,.65+random()*.7,
            ['#769957','#5d8747','#aec46b','#8ea94d','#608448','#3d6338'][Math.floor(6*random())]);
        } else {
          ctx.save();ctx.translate(x+r*sin(t),y+r*cos(t)-j*4);ctx.rotate(sin(t)*.75);
          ctx.fillStyle=['#ff351a','#ffc864','#e02712','#fc5418'][j%4];
          ctx.beginPath();ctx.moveTo(0,4);ctx.bezierCurveTo(8,-13,3,-21,-4,-26);
          ctx.bezierCurveTo(-6,-13,-9,-7,0,4);ctx.fill();ctx.restore();
        }
      }
    }
  });
}

export function trees(a,grove) {
  const {at,beam,limb,rand,batch}=a;
  const foliage=flower=>{
    const m=new THREE.MeshStandardMaterial({map:botanicalAtlas(flower),
      roughness:.8,alphaTest:.42,side:THREE.DoubleSide,emissive:flower?0x87160c:0x0d1507});
    return batch(new THREE.PlaneGeometry(),m);
  };
  const leaf=foliage(false),flower=foliage(true);
  const trees=grove||[[-4.3,23,1,1],[4.35,11,-1,.9],[-4.32,-1.45,1,.8],[-8.2,-16.2,1,1.16],[8.6,-16.5,-1,1.07]];
  for(const [x,z,d,s] of trees) {
    at(x,0,z,0,s);
    function spray(p) {
      const size=.95+rand()*.33;
      for(let i=0;i<3;i++){
        const px=p.x+rand()*.65-.3, py=p.y+rand()*.44-.12, pz=p.z+rand()*.65-.33;
        leaf(i===2?0xc8caa0:0xe2e3c4,px,py,pz,size,size,1,
          -.9+rand()*1.6,i*1.031+rand()*.41,rand()*1.5-.75);
      }
      if(rand()>.68)flower(0xffb67b,p.x,p.y+.35,p.z,.65,.74,1,rand()-.5,rand()*PI,rand()-.5);
    }
    function branch(p,dir,len,r,n){
      const q=p.clone().addScaledVector(dir,len);
      // Train the street trees along the eaves to preserve the view of the plaque.
      if(!grove&&z>-10) {
        q.x=p.x+dir.x*len*(z>20?.61:.51);
        q.y+=len*(z>20?.18:.114);
      }
      const center=p.clone().lerp(q,.55).add(V(rand()*.2-.1,-len*.122,rand()*.2-.1));
      beam(p,center,r,0x514035,limb);
      beam(center,q,r*.82,0x554737,limb);
      if(n<1) {spray(q);return;}
      for(let i=0;i<3;i++){
        const az=rand()*1.42+tau*i/3;
        const off=V(sin(az),rand()*1.135-.48,cos(az));
        const v=dir.clone().multiplyScalar(.76).addScaledVector(off,.965).normalize();
        if(q.y<4.1)v.y=Math.max(v.y,.21);
        branch(q,v.normalize(),len*(.53+rand()*.31),r*(.43+rand()*.28),n-1);
      }
    }
    for(let i=0;i<8;i++) {
      const t=i*PI/4;
      beam(V(.633*cos(t),-.073,.604*sin(t)),V(.24*cos(t),.598,.214*sin(t)),.217,0x493827,limb);
    }
    const lift=grove?-.21:z>20?.85:z>-10?.35:0;
    const p=V(0,-.132,0),q=V(d*.165,1.51,.097),r=V(d*.063,2.84+lift,-.146),u=V(d*.47,3.72+lift,-.176);
    beam(p,q,.824,0x463626,limb);beam(q,r,.685,0x46362b,limb);beam(r,u,.574,0x533f2f,limb);
    // Fissures extend up the trunk, with a few hanging aerial roots.
    for(let i=0;i<16;i++){
      const t=tau*i/16,v=V(cos(t),0,sin(t)),b=V(sin(t)*.09,0,-cos(t)*.09);
      const x=q.clone().addScaledVector(v,.301);
      beam(p.clone().addScaledVector(v,.394).add(b),x,.073,0x332619,limb);
      beam(x,r.clone().addScaledVector(v,.234).add(b),.061,0x37271b,limb);
    }
    branch(r,V(d*.538,.752,.747).normalize(),2.01,.318,3);
    branch(u,V(d*.851,.374,-.282).normalize(),1.95,.389,3);
    branch(u,V(-d*.207,.934,-.356).normalize(),2.24,.327,3);
    branch(u,V(d*.482,.327,-.982).normalize(),2.27,.281,3);
    branch(u,V(d*.002,.739,.549).normalize(),1.83,.298,3);
  }
  return trees;
}

export function createLandmarks(scene) {
  const root=new THREE.Group();
  root.name='刺桐津 · 牌坊与街树';
  const a=workshop(root);
  archive(root,a);
  const origins=trees(a);
  a.flush();
  const petal=new THREE.SphereGeometry(1,5,3);
  const mat=new THREE.MeshStandardMaterial({color:0xeb4115,emissive:0x631307,roughness:.64});
  const drift=new THREE.InstancedMesh(petal,mat,100);
  drift.frustumCulled=false;
  const seed=Array.from({length:drift.count},(_,i)=>{
    const [x,z,d]=origins[i%origins.length];
    return [x+d*(.55+a.rand()*2.5),z+a.rand()*4-2,a.rand(),.07+.115*a.rand(),a.rand()*tau];
  });
  const dummy=new THREE.Object3D();
  root.add(drift);scene.add(root);
  return time=>{
    seed.forEach(([x,z,f,s,w],i)=>{
      const t=(time*s+f)%1;
      dummy.position.set(x+t*.9+sin(w+time*2)*.527,.025+5.94*pow(1-t,1.12),z+sin(w+time)*.293+1.2*t);
      dummy.rotation.set(cos(w+time*2),time*1.58+w,sin(w+time*2.4));
      const k=Math.min(1,(1-t)*13);
      dummy.scale.set(.052*k,.007*k,.023*k);
      dummy.updateMatrix();drift.setMatrixAt(i,dummy.matrix);
    });
    drift.instanceMatrix.needsUpdate=true;
  };
}
