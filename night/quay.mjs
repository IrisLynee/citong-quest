import * as T from 'three';

// All dimensions are in metres. Bake the static cargo into one mesh per finish.
export function createQuay(scene) {
  const root=new T.Group(), columns=[];
  root.name='海埠货栈';
  const wood=0x8c5735, walnut=0x4b2b1d, fibre=0xc4975f, red=0x86281c;
  const {sin,cos,PI}=Math, tau=2*PI;
  const rough=new T.MeshStandardMaterial({vertexColors:true,roughness:.87});
  const glaze=new T.MeshStandardMaterial({vertexColors:true,roughness:.24});
  const lamp=new T.MeshBasicMaterial({vertexColors:true,toneMapped:false});
  const batches=new Map(),pose=new T.Object3D(),p=new T.Vector3(),n=new T.Vector3();
  const normal=new T.Matrix3(),tint=new T.Color();
  function add(geo,c,x,y,z,w,h,d,ry=0,rz=0,mat=rough) {
    if(!batches.has(mat)) batches.set(mat,{xyz:[],norm:[],rgb:[],faces:[]});
    const {xyz,norm,rgb,faces}=batches.get(mat);
    pose.position.set(x,y,z);
    pose.scale.set(w,h,d);
    pose.rotation.set(0,ry,rz);
    pose.updateMatrix();
    normal.getNormalMatrix(pose.matrix);
    const base=xyz.length/3, a=geo.attributes;
    tint.set(c).multiplyScalar(.95+.08*cos(x*537+y*108+z*65));
    for(let i=0;i<a.position.count;i++){
      p.fromBufferAttribute(a.position,i).applyMatrix4(pose.matrix);
      n.fromBufferAttribute(a.normal,i).applyNormalMatrix(normal);
      xyz.push(p.x,p.y,p.z); norm.push(n.x,n.y,n.z);
      const light=1+.08*sin(p.y*37+p.x*29+p.z*22);
      rgb.push(tint.r*light,tint.g*light,tint.b*light);
    }
    for(const ix of geo.index.array) faces.push(base+ix);
  }
  const box=new T.BoxGeometry(), rod=new T.CylinderGeometry(1,1,1,12);
  const ring=new T.TorusGeometry(1,.049,4,20).rotateX(PI/2);
  const lathe=(points,k=18)=>new T.LatheGeometry(points.map(([r,y])=>new T.Vector2(r,y)),k);
  function crate(x,y,z,a) {
    const beam=(c,u,v,t,w,h,d)=>add(box,c,x+u*cos(a)+t*sin(a),y+v,z+t*cos(a)-u*sin(a),w,h,d,a);
    beam(walnut,0,.333,0,.95,.655,.775);
    for(let i=-2;i<=2;i++){
      beam(i%2?0x9a653a:wood,0,.336,i*.151,.965,.675,.147);
      for(const s of [-1,1]) beam(i%2?wood:0x765034,0,.335+i*.126,.386*s,.96,.121,.023);
    }
    for(const s of [-1,1]){
      beam(walnut,0,.348+s*.276,0,1.001,.082,.838);
      beam(0xb47f49,.443*s,.341,0,.073,.672,.845);
      for(let i=-1;i<=1;i++) beam(fibre,s*.28+i*.024,.342,0,.021,.709,.872);
    }
    beam(0xe1c48d,0,.35,.401,.133,.335,.007);
    beam(red,0,.245,.407,.071,.069,.006);
    for(let j=0;j<4;j++) beam(walnut,0,.342+j*.039,.409,.051,.019,.006);
  }
  const jarShape=lathe([[0,0],[.16,0],[.175,.06],[.252,.27],[.267,.427],[.25,.484],[.142,.564],[.135,.608],[.16,.613],[.16,.65],[0,.65]]);
  function jar(x,y,z,s,c){
    add(jarShape,c,x,y,z,s,s,s,0,0,glaze);
    add(rod,red,x,y+.648*s,z,.167*s,.055*s,.167*s);
    for(const k of [.597,.631]) add(ring,fibre,x,y+k*s,z,.162*s,.19*s,.162*s);
    for(const k of [.43,.468]) add(ring,0x967a49,x,y+k*s,z,(.267-(k-.43)*.25)*s,.11*s,(.267-(k-.43)*.25)*s);
  }
  const sack=lathe([[0,0],[.24,0],[.286,.09],[.32,.29],[.296,.45],[.238,.55],[.064,.613],[.087,.71],[0,.707]],24);
  const cloth=sack.attributes.position;
  for(let i=0;i<cloth.count;i++){
    const x=cloth.getX(i),y=cloth.getY(i),z=cloth.getZ(i),a=Math.atan2(z,x);
    const fold=1+(.023+.14*y*y)*sin(9*a+y*3)+.035*sin(5*a-y*11);
    cloth.setXYZ(i,x*fold+.085*y,y,z*fold);
  }
  sack.computeVertexNormals();
  function bundle(x,y,z,s){
    add(sack,0xc3a371,x,y,z,s,s,s*.86);
    for(let i=0;i<3;i++)add(ring,walnut,x+.055*s,y+(.618+i*.012)*s,z,.08*s,.17*s,.077*s);
  }
  function basket(x,z){
    add(rod,0x78502d,x,.23,z,.303,.433,.303);
    for(let i=0;i<16;i++)add(ring,i%3?0xbb8046:0x916338,x,.024+i*.028,z,.307,.365,.307);
    for(let i=0;i<16;i++){
      const a=i*tau/16;
      add(box,fibre,x+.312*sin(a),.225,z+.312*cos(a),.022,.445,.021,a);
    }
    add(ring,fibre,x,.462,z,.313,.421,.313);
    for(let i=0;i<8;i++){
      const a=i*tau/7,r=i===7?0:.165;
      add(rod,0xddcfae,x+sin(a)*r,.455+(r?0:.037),z+cos(a)*r,.073,.096,.073);
    }
  }
  const silk=lathe([[0,0],[.135,.016],[.208,.113],[.224,.258],[.208,.414],[.135,.515],[0,.53]]);
  function mast(s){
    const x=s*4.86,z=-18.92,h=s>0?3.04:3.53,b=x-s*.51;
    add(rod,walnut,x,h*.5,z,.081,h,.081);
    add(rod,wood,x-.196*s,h-.215,z,.047,.987,.047,0,PI/2);
    add(box,wood,x-.181*s,h-.427,z,.56,.054,.067,0,-s*.79);
    add(rod,walnut,b,h-.394,z,.013,.356,.013);
    for(const y of [.241,.592,h-.236]) for(let j=-2;j<=2;j++)
      add(rod,fibre,x,y+.031*j,z,.095,.029,.095);
    add(silk,0xff8f32,b,h-1.088,z,1,1,1,0,0,lamp);
    for(let i=-1;i<=1;i++){
      const r=i?.215:.226;
      add(ring,0xffbc5f,b,h-.823+i*.134,z,r,.097,r,0,0,lamp);
    }
    for(const y of [h-1.09,h-.565])add(rod,red,b,y,z,.129,.064,.129);
    add(rod,red,b,h-1.21,z,.031,.202,.031);
    columns.push([x,z,.135]);
  }
  for(const s of [-1,1]){
    mast(s);
    const x=6.534*s,z=-18.725;
    for(const i of [-1,0,1])add(box,walnut,x+i*.892,.072,z,.138,.144,1.102);
    for(let i=-3;i<=3;i++)add(box,wood,x,.181,z+i*.159,2.321,.074,.152);
    columns.push([x-.58,z,.683],[x+.58,z,.683]);
  }
  crate(-6.99,.218,-18.704,-.053);
  crate(-5.929,.218,-18.781,.109);
  crate(-6.714,.915,-18.741,.064);
  jar(-5.934,.915,-18.76,.92,0x5b9290);
  basket(-5.097,-18.218);
  columns.push([-5.097,-18.218,.324]);
  crate(6.013,.218,-18.692,-.064);
  bundle(6.868,.218,-18.596,1);
  bundle(7.403,.218,-18.804,.846);
  jar(5.789,.915,-18.735,.97,0xcad4b6);
  jar(6.217,.915,-18.629,.668,0x466258);
  basket(5.124,-18.27);
  columns.push([5.124,-18.27,.324]);
  for(const [material,data] of batches){
    const geo=new T.BufferGeometry();
    for(const [key,arr] of [['position',data.xyz],['normal',data.norm],['color',data.rgb]])
      geo.setAttribute(key,new T.Float32BufferAttribute(arr,3));
    geo.setIndex(data.faces);
    const mesh=new T.Mesh(geo,material);
    mesh.castShadow=mesh.receiveShadow=material!==lamp;
    root.add(mesh);
  }
  scene.add(root);
  return columns;
}
