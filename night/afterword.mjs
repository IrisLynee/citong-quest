import * as T from 'three';

// A physical epilogue under the awning of the existing 春江茶坊.
export function createAfterword(scene){
  const root=new T.Group();
  root.name='春江茶坊 · 回信';root.position.set(-4.16,0,12.35);
  root.rotation.y=Math.PI/2;scene.add(root);root.visible=false;
  const mat=(color,opts={})=>new T.MeshStandardMaterial({color,...opts});
  const cedar=mat(0x602d20),gold=mat(0xe5a255),tie=mat(0xa32114);
  function add(g,m,x,y,z){
    const ob=new T.Mesh(g,m);ob.position.set(x,y,z);root.add(ob);
    ob.castShadow=true;ob.receiveShadow=true;return ob;
  }
  const box=(x,y,z,w,h,d,m)=>add(new T.BoxGeometry(w,h,d),m,x,y,z);
  box(0,.84,0,3.26,.1,.76,cedar);box(0,.805,.386,3.24,.018,.012,gold);
  for(const x of [-1.48,1.48]){
    for(const z of [-.26,.26])box(x,.39,z,.09,.78,.09,cedar);
    box(x,1.62,-.38,.08,1.64,.08,cedar);
    add(new T.SphereGeometry(.073,12,8),gold,x,2.44,-.38);
  }
  box(0,2.32,-.38,3.17,.085,.09,cedar);
  const canvas=document.createElement('canvas');canvas.width=1120;canvas.height=402;
  const paper=new T.CanvasTexture(canvas);paper.colorSpace=T.SRGBColorSpace;paper.anisotropy=4;
  add(new T.PlaneGeometry(2.86,1.03),mat(0xfff5e2,{map:paper,side:T.DoubleSide}),0,1.76,-.35);
  const pots=[],letters=[];
  const cup=new T.LatheGeometry([[.04,0],[.064,.022],[.098,.047],[.135,.101],[.139,.129],[.128,.129],[.114,.09],[.06,.04],[0,.04]].map(v=>new T.Vector2(...v)),24);
  const glaze=mat(0xbfe5db,{roughness:.23}),blue=mat(0x194c77);
  const rim=new T.TorusGeometry(.137,.004,5,24);
  const flower=new T.SphereGeometry(1,8,5),white=mat(0xfff9db,{emissive:0x594427});
  const letter=mat(0xf4d8a4),blues=mat(0x205373);
  for(let i=0;i<13;i++){
    const x=(i%7-(i<7?3:2.5))*.431,z=i<7?-.145:.173;
    pots.push(add(cup,glaze,x,.9,z));
    const band=add(rim,blue,x,1.017,z);band.rotation.x=Math.PI/2;pots.push(band);
    for(let j=0;j<6;j++){
      const a=i+.4+j*Math.PI/3;
      const petal=add(flower,white,x+Math.sin(a)*.04,1.023,z+Math.cos(a)*.04);
      petal.scale.set(.025,.018,.045);petal.rotation.y=a;pots.push(petal);
    }
    pots.push(add(new T.SphereGeometry(.024,8,6),gold,x,1.04,z));
    letters.push(box(x,.93,z,.325,.06,.204,blues),box(x,.967,z,.288,.02,.16,letter),
      box(x,.982,z,.018,.017,.166,tie));
  }
  const light=new T.PointLight(0xffcc72,4.4,3.55);
  light.position.set(0,2.48,.89);root.add(light);
  function draw(kind){
    const ctx=canvas.getContext('2d');
    const names=['石九','林有福','王舟','吴海平','陈添','李青','周盛','谢小六','叶帆','郑松','庄万','蒋满','洪根'];
    const flowers=[...'梅兰竹菊莲桂桃杏榴棠葵茉梨'];
    const labels=kind==='public'?names:kind==='both'?flowers:flowers.map(()=> '封');
    ctx.fillStyle='#f0d7a0';ctx.fillRect(0,0,1120,402);
    ctx.lineWidth=5;ctx.strokeStyle='#9d6340';ctx.strokeRect(13,12,1094,378);
    ctx.textAlign='center';ctx.font='bold 59px KaiTi,serif';ctx.fillStyle='#532f22';
    ctx.fillText({both:'花 号 榜　·　十 三 户',public:'白 鹭 号　·　公 示',quiet:'春 江 茶 坊　·　家 书'}[kind],560,87);
    ctx.font='bold 35px KaiTi,serif';
    for(let i=0;i<13;i++){
      const x=91+i*78;
      ctx.strokeStyle='#a66e52';ctx.lineWidth=2;ctx.strokeRect(x-31,122,62,240);
      ctx.fillStyle='#402819';[...labels[i]].forEach((c,j)=>ctx.fillText(c,x,170+j*43));
      ctx.fillStyle='#a12d1d';ctx.fillText(kind==='quiet'?'寄':'讫',x,334);
    }
    paper.needsUpdate=true;
  }
  let displayed;
  return kind=>{
    if(kind===displayed)return;
    displayed=kind;root.visible=!!kind;
    if(!kind)return;
    draw(kind);
    pots.forEach(o=>o.visible=kind==='both');
    letters.forEach(o=>o.visible=kind!=='both');
  };
}
