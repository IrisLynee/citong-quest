import * as T from 'three';
const $=s=>document.querySelector(s);
// The investigation points are placed on the existing hall steps, dye rail
// and pottery workbench. They share their positions with the objective arrow.
export function scenery(scene){
  const brass=new T.MeshStandardMaterial({color:0xb5883f,roughness:.36,metalness:.46});
  const ink=new T.MeshStandardMaterial({color:0x253833,roughness:.58});
  const clay=new T.MeshStandardMaterial({color:0xbed7ce,roughness:.3,side:T.DoubleSide});
  const wood=new T.MeshStandardMaterial({color:0x582e1c});
  const blue=new T.MeshStandardMaterial({color:0x234f86,side:T.DoubleSide});
  const make=(x,y,z)=>{const g=new T.Group();g.position.set(x,y,z);scene.add(g);return g};
  const disk=make(-2.75,.97,66.74),bowl=make(-20.83,0,11.13),cloth=make(19.72,0,21.9);
  function part(g,geo,mat,x,y,z){
    const m=new T.Mesh(geo,mat);m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;
    g.add(m);return m;
  }
  for(const [y,r,h] of [[.09,.48,.18],[.45,.23,.73],[.83,.53,.14],[.92,.49,.06]]){
    part(disk,new T.CylinderGeometry(r,r*.95,h,32),y===.92?brass:ink,0,y,0);
  }
  for(let i=0;i<24;i++){
    const t=i*Math.PI/12;
    part(disk,new T.BoxGeometry(.019,.016,i%3?.058:.13),ink,.39*Math.sin(t),.954,.39*Math.cos(t)).rotation.y=t;
  }
  part(disk,new T.ConeGeometry(.046,.58,8),ink,0,1.18,0).rotation.x=-.46;
  for(const group of [bowl,cloth]){
    part(group,new T.BoxGeometry(1.68,.108,.68),wood,0,.76,0);
    for(const x of [-.69,.69])for(const z of [-.23,.23])
      part(group,new T.BoxGeometry(.086,.76,.086),wood,x,.38,z);
  }
  for(const [i,n] of [2,1,3].entries()){
    const x=(i-1)*.52;
    part(bowl,new T.LatheGeometry([[.048,0],[.062,.04],[.112,.061],[.17,.12],[.209,.2],[.212,.211]].map(a=>new T.Vector2(...a)),28),clay,x,.814,0);
    for(let k=0;k<n;k++)part(bowl,new T.TorusGeometry(.212-.008*k,.004,6,32),blue,x,1.018-k*.016,0).rotation.x=Math.PI*.5;
  }
  part(cloth,new T.CylinderGeometry(.3,.25,.23,24),wood,.32,.922,0);
  part(cloth,new T.CylinderGeometry(.274,.28,.008,24),blue,.32,1.04,0);
  for(let j=0;j<3;j++)part(cloth,new T.BoxGeometry(.55,.046,.36),j%2?clay:blue,-.35,.849+j*.05,0);
  return {dial:disk.position,bowl:bowl.position,cloth:cloth.position};
}

function dish(lines,i){
  const color=lines===4?'#98452e':'#2b6091';
  return '<button class="dish" data-dish="'+i+'"><svg viewBox="0 0 180 152" aria-hidden="true">'+
    '<defs><linearGradient id="glaze'+i+'"><stop stop-color="#88b2ad"/><stop offset=".3" stop-color="#fffced"/><stop offset=".68" stop-color="#d3e6dc"/><stop offset="1" stop-color="#8ba8a7"/></linearGradient></defs>'+
    '<ellipse cx="90" cy="127" rx="49" ry="7" fill="#04181766"/><path fill="url(#glaze'+i+')" d="M12 47Q19 96 66 112L66 123Q91 131 114 123L114 112Q161 96 168 47Z"/>'+
    '<ellipse cx="90" cy="47" rx="78" ry="21" fill="#80a19b" stroke="#e1efe2" stroke-width="6"/><ellipse cx="90" cy="53" rx="55" ry="12" fill="#c5ded6"/>'+
    Array.from({length:lines===4?3:lines},(_,j)=>'<path d="M'+(17+j*3)+' '+(63+j*6)+' Q90 '+(93+j*6)+' '+(163-j*3)+' '+(63+j*6)+'" stroke="'+color+'" stroke-width="3" fill="none"/>').join('')+'</svg><span>'+['甲','乙','丙'][i]+'</span></button>';
}
export function createInspection({close,progress,play}){
  const modal=document.createElement('dialog');modal.id='inspect';
  document.body.append(modal);
  let picked=-1,kind='',finish,plot;
  function exit(){modal.close();close()}
  modal.oncancel=e=>{e.preventDefault();exit()};
  function open(k,w,onSuccess){
    plot=w;kind=k;finish=onSuccess;picked=-1;
    const cloth=k==='cloth',proof=k==='proof';
    modal.innerHTML='<button class="xout" aria-label="收起">×</button><small>第三章　/　雨巷寻踪</small><h2>'+
      (cloth?'水显密信':proof?'比印断真伪':'挑出夹底碗')+'</h2>'+
      (cloth?'<p>阿绫递来一瓢清水。在蓝布上来回擦拭，洗掉浮色。</p><canvas id="swatch" width="660" height="222" aria-label="擦洗显字的青布"></canvas>':
      proof?'<p>左边是听潮阁留下的印样，右边是结清单。比一比两只白鹭的左爪。</p><div id="prints">'+[true,false].map((broken,i)=>'<div><svg viewBox="0 0 140 130"><rect x="8" y="6" width="124" height="118" rx="11" stroke-width="5"/><path d="M114 33 88 27Q72 26 71 36Q71 44 83 50Q97 61 79 73Q52 88 23 61Q46 67 58 53Q70 44 78 55M33 60 19 45 44 53M60 77 49 102M76 76 86 102M49 102l-16 4m16-4 0 9m37-9 15 4m-15-4v9m0-9-13 6'+(broken?'':'M49 102 62 108')+'M81 33h1"/></svg><strong>'+['红绳印样','结清单'][i]+'</strong></div>').join('')+'</div>':
      '<p>海生说账藏在碗底。看清碗口的线条再选。</p><div id="dishes">'+[2,4,3].map(dish).join('')+'</div>')+
      '<p id="verdict" aria-live="polite"></p><div class="eBtns">'+
      (proof?'<button data-proof="0">完整鹭爪是真印</button><button data-proof="1">结清单用了假印</button>':'<button id="assist">'+(cloth?'泼一次水':'回想密语')+'</button><button id="resolve" disabled>'+(cloth?'收起布条':'揭开碗底')+'</button>')+'</div>';
    modal.showModal();
    if(cloth)wash();
  }
  function wash(){
    const c=$('#swatch'),ctx=c.getContext('2d');
    const clothText=['白 鹭 号　·　十 三 户 人 家','未 领 一 文','今 晚 寺 前 街　找 海 生'];
    function paint(){
      ctx.fillStyle='#c6dace';ctx.fillRect(0,0,660,222);
      ctx.textAlign='center';ctx.fillStyle='#172f43';
      clothText.forEach((v,i)=>{ctx.font='bold '+(i===1?45:26)+'px KaiTi, serif';ctx.fillText(v,330,57+i*60)});
      const g=ctx.createLinearGradient(0,0,560,140);g.addColorStop(0,'#1e5270');g.addColorStop(1,'#153645');
      ctx.fillStyle=g;
      for(let i=0;i<24;i++)if(!(plot.ink&(1<<i)))ctx.fillRect(i%8*82.5,Math.floor(i/8)*74,83,74);
      if(count()>=20){
        if(plot.ink!==0xffffff){plot.ink=0xffffff;paint();play('pickup')}
        $('#resolve').disabled=false;$('#verdict').textContent='雨夜，寺前横街。提琥珀灯的人就是海生。';
      }else $('#verdict').textContent='字迹显现　'+Math.round(100*count()/24)+'%';
      for(let j=0;j<222;j+=4){ctx.fillStyle='#c7eeff18';ctx.fillRect(0,j,660,1)}
    }
    const count=()=>plot.ink.toString(2).split('1').length-1;
    function wipe(e){
      const b=c.getBoundingClientRect(),x=Math.floor(8*(e.clientX-b.left)/b.width),y=Math.floor(3*(e.clientY-b.top)/b.height);
      if(x<0||y<0||x>=8||y>=3)return;
      const before=plot.ink;
      for(let i=Math.max(0,x-1);i<=Math.min(7,x+1);i++)plot.ink|=1<<(8*y+i);
      if(before!==plot.ink){paint();progress()}
    }
    c.onpointerdown=e=>{c.setPointerCapture(e.pointerId);wipe(e)};
    c.onpointermove=e=>{if(e.buttons)wipe(e)};
    $('#assist').onclick=()=>{
      for(let i=0;i<3;i++)if(((plot.ink>>8*i)&255)!==255){plot.ink|=255<<(8*i);break}
      paint();progress();
    };
    paint();
  }
  modal.onclick=e=>{
    const btn=e.target.closest('button');if(!btn)return;
    if(btn.classList.contains('xout')){exit();return}
    if(btn.dataset.dish!=null){
      picked=+btn.dataset.dish;
      for(const el of modal.querySelectorAll('.dish'))el.classList.toggle('lit',el===btn);
      $('#verdict').textContent=['两道蓝线，足圈很薄。','三道赭线，底部有火痕。','三道蓝线，叩底时有两重回声。'][picked];
      $('#resolve').disabled=false;
    }
    if(kind==='bowl'&&btn.id==='assist')$('#verdict').textContent='海生说，碗口有三道蓝线。';
    if(btn.id==='resolve'||btn.dataset.proof!=null){
      if(kind==='bowl'&&picked!==2){$('#verdict').textContent='碗底实心。留意线的数目和颜色。';return}
      if(kind==='proof'&&btn.dataset.proof!=='1'){$('#verdict').textContent='石九的弟弟说过，真印摔过，左爪少了一趾。';return}
      play('pickup');exit();finish();
    }
  };
  return {open,modal};
}
