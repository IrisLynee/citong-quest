import * as T from 'three';

const $=sel=>document.querySelector(sel);
const pi=Math.PI;
const X=x=>158+x*3.75,Z=z=>188+z*3.75;
const list=[
  ['南市长街','茶坊门前有人吹笛。登上听潮阁，可以远眺港湾。',0,26,0,0,0,26],
  ['刺桐津','沿栈桥向北走至尽头，连续跳起，可以短暂踏水。',0,-14,0,0,0,-11.5],
  ['南市瓷坊','西巷藏着一座小瓷坊，从临街门洞进院，找一枚浮在空中的铜钱。',-20.8,7,0,pi,-20.8,-10.95],
  ['青溪染坊','沿横街向东走，穿过染坊的门洞，在晾布间寻印。',20.8,19,0,0,20.8,37.7],
  ['开元寺','进山门，走过两排石灯，绕开香炉，走上大殿前的石阶。',0,65.88,.96,pi,0,37.2],
  ['仁寿塔','西塔檐下，面向石塔反复按 R 逐层向上。到顶后长按空格，向另一座塔滑翔。',-13,60,0,pi,-11.5,54],
  ['镇国塔','东塔顶的风最大。面向塔身连续抛索攀登，落脚后稍候可恢复气力。',13,60,0,pi,11.5,54]
];
function drawMap(s){
  let body='<rect width="316" height="524" fill="#aec4ad"/>';
  for(let i=0;i<10;i++){
    body+='<path stroke="#699591" opacity=".65" fill="none" d="M-10 '+(8+i*10)+' q9 -4 18 0 t18 0'.concat(' t18 0'.repeat(18), '"/>');
  }
  body+='<path fill="#e9d7ad" stroke="#887953" stroke-width="2" d="M0 113h146V53h24v60h146v420H0z"/>';
  body+='<path d="M43 115V500H273V115M43 332H273M158 115V360" fill="none" stroke="#fff2d4" stroke-width="14"/>';
  body+='<rect x="72" y="357" width="172" height="137" fill="#ddc496" stroke="#94663d" stroke-width="2"/>';
  for(const b of s.map.solids){
    if(b.tower){
      for(const r of [16,12,8])body+='<circle cx="'+X(b.x)+'" cy="'+Z(b.z)+'" r="'+r+'" fill="#98846a" stroke="#fff4d3" stroke-width="1.1"/>';
    }else if(b.w&&b.h>1.55){
      const w=b.w*3.75,d=b.d*3.75,x=X(b.x)-w*.5,z=Z(b.z)-d*.5;
      body+='<rect x="'+x+'" y="'+z+'" width="'+w+'" height="'+d+'" rx=".9" fill="'+(b.base?'#98664a':b.h<3?'#b59a6c':'#b67650')+'" stroke="#845c41" stroke-width=".75"/>';
      if(d>10&&w>10)body+='<path fill="none" stroke="#efc197" stroke-width="1.2" d="M'+(x+2)+' '+(z+2)+'h'+(w-4)+'v'+(d-4)+'h-'+(w-4)+'z"/>';
    }else if(b.r&&b.h>3&&b.r>.3)body+='<circle cx="'+X(b.x)+'" cy="'+Z(b.z)+'" r="7" fill="#719474" stroke="#536f56"/>';
  }
  body+='<g fill="#665535" font-size="13" text-anchor="middle"><text x="90" y="64" letter-spacing="4">刺桐港</text><text x="158" y="347" letter-spacing="4">寺前街</text><text x="158" y="513" letter-spacing="4">开元寺</text></g><path d="M276 39l6-19 6 19-6-4z" fill="#403e32"/><text x="276" y="55" font-size="12" fill="#403e32">北</text>';
  return body;
}
function coin(){
  const shape=new T.Shape();
  shape.absarc(0,0,.232,0,pi*2,false);
  const hole=new T.Path();
  hole.moveTo(-.073,-.073);hole.lineTo(-.073,.073);hole.lineTo(.073,.073);hole.lineTo(.073,-.073);hole.closePath();
  shape.holes.push(hole);
  const base=new T.Mesh(new T.ExtrudeGeometry(shape,{depth:.035,bevelThickness:.009,bevelSize:.01,bevelSegments:1}),new T.MeshStandardMaterial({color:0xf9c16a,roughness:.36,metalness:.45,emissive:0x773700}));
  const trim=new T.Mesh(new T.TorusGeometry(.217,.014,6,32),new T.MeshBasicMaterial({color:0xffe194}));
  trim.position.z=.04;base.add(trim);
  const points=[];
  for(let i=0;i<16;i++)points.push(Math.cos(i*1.26)*.36,Math.sin(i*7.32)*.49,Math.sin(i*1.26)*.36);
  base.add(new T.Points(new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(points,3)),new T.PointsMaterial({size:.036,color:0xffdf96})));
  return base;
}

export function createAtlas(scene,s,toast,play){
  const modal=$('#map'),points=list.map(([name,note,x,z,y,yaw,tx,tz],i)=>{
    if(i>=5)y=s.map.towers[i-5].h;
    const item=i>1?coin():null;
    if(item)scene.add(item);
    return {name,note,i,p:new T.Vector3(x,y,z),tx,tz,yaw,item,done:false};
  });
  let selected=4,active=null;
  const html=drawMap(s);
  function select(i){
    selected=i;
    const q=points[i];
    for(const n of modal.querySelectorAll('[data-place]'))n.classList.toggle('chosen',+n.dataset.place===i);
    $('#note').textContent=q.note;
    const locked=s.tailLocked||s.stage>=2&&s.stage<5;
    $('#arrive').disabled=locked;$('#track').disabled=locked;
    if(locked)$('#note').textContent=s.tailLocked?'雨中跟踪期间不能移步。听完屋檐下的密谈，可继续游览。':'潮时将至。交还船册后，可继续标记方向或移步游览。';
  }
  function close(){
    modal.close();$('#world').focus();
  }
  function guide(q){
    active=q;close();
    if(q)q.arrived=false;
    if(q){
      s.yaw=Math.atan2(s.p.x-q.p.x,s.p.z-q.p.z);
      s.pitch=q.i>4?-.115:q.i===4?-.078:.2;toast('已标记　·　'+q.name);
    }
  }
  function open(){
    if(modal.open){close();return}
    if(s.flight){toast('落地后再展开舆图');return}
    s.clear();
    let marks='',items='';
    for(const q of points){
      const x=X(q.p.x),y=Z(q.p.z),i=q.i;
      marks+='<g data-place="'+i+'" transform="translate('+x+' '+y+')"><circle r="11"/><text y="4">'+(q.done?'✓':i+1)+'</text></g>';
      items+='<button data-place="'+i+'"><b>'+(i+1)+'</b>'+q.name+'<span>'+(q.done?'已访':i>1?'寻印':'')+'</span></button>';
    }
    const arrow='<path fill="#006a63" stroke="#fff6d1" stroke-width="1.5" d="M0 -11 7 8 0 5 -7 8z" transform="translate('+X(s.p.x)+' '+Z(s.p.z)+') rotate('+(-s.yaw*180/pi)+')" pointer-events="none"/>';
    $('#chart').innerHTML='<svg viewBox="0 0 316 524">'+html+marks+arrow+'</svg>';
    $('#choices').innerHTML=items;
    $('#progress').textContent='五处寻印　'+points.filter(q=>q.done).length+' / 5　·　青色箭头为朝向';
    select(active?.i??selected);
    modal.showModal();$('#mapClose').focus({preventScroll:true});
  }
  modal.onclick=e=>{
    const n=e.target.closest('[data-place]');
    if(n)select(+n.dataset.place);
  };
  modal.oncancel=e=>{e.preventDefault();close()};
  $('#atlas').onclick=open;$('#mapClose').onclick=close;
  $('#returnQuest').onclick=()=>guide(null);
  $('#track').onclick=()=>guide(points[selected]);
  $('#arrive').onclick=()=>{
    const q=points[selected];
    if(s.relocate(q.tx,q.tz,q.yaw)){
      guide(q);
      if(q.i===0){s.yaw=0;active=null}
      if(q.i>=4)s.zoom=5.7;
      s.heading=s.yaw;
    }
  };
  function update(t){
    if(s.stage>=2&&s.stage<5)active=null;
    for(const q of points){
      if(q.done||!q.item)continue;
      q.item.position.copy(q.p);q.item.position.y+=1+.12*Math.sin(t*3);
      q.item.rotation.y=t*2.7;
      if(!s.flight&&q.p.distanceTo(s.p)<(q.i>4?.95:1.65)){
        q.done=true;q.item.visible=false;
        const n=points.filter(q=>q.done).length;
        play(n===5?'win':'pickup');
        toast(n===5?'五印齐集　·　刺桐行旅圆满':q.name+'　·　寻印 '+n+' / 5',3);
      }
    }
    if(active&&!s.flight&&s.p.distanceTo(active.p)<(active.i>4?.95:1.65))active.arrived=true;
    if(active&&s.actionable())active=null;
  }
  return {open,close,update,modal,get active(){return active},reset(){active=null},
    get marks(){return points.filter(q=>q.done).map(q=>q.i)},
    restore(ids){for(const q of points)if(q.item){q.done=ids.includes(q.i);q.item.visible=!q.done}}};
}
