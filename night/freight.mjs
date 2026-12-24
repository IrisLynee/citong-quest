export const names={tea:'春江茶坊 · 二楼',kiln:'南市瓷坊 · 作坊',office:'顺风船行 · 账房'};
export const cast={tea:['tang','tea'],kiln:['potter','tang'],office:['scribe','porter']};
export const points={
  tea:{
    npc1:['问许棠出了什么事','我叫许棠。你就是帮我爹追回船册的那位吧？\n船行说洪担摔了十二只碗，要扣他半个月工钱。你看，这桌上是碎碗和绳子，对面那桌放着提货单。咱们先查查他交货时，碗碎了没有。','船行要洪担赔十二只碗。他说交货时碗都好好的。'],
    npc2:['问叶掌柜','什么时候下的雨？正午。我刚把桌子搬出去，斗大的雨点就砸下来了。你说我这不白忙活吗？','正午开始下雨。'],
    a:['检查碎碗和绳子','绳子里面也是湿的。夹在绳股里的几根稻草又短又硬，碎瓷上还沾着木屑。','碎碗上有木屑，绳子里夹着短湿草。'],
    b:['看提货单','','巳时，船行开箱清点，甲乙各四十八只，验收时没有破损。']
  },
  kiln:{
    npc1:['请吴陶演示装箱','看筐边那捆草，跟胳膊一样长。先在筐底垫一层，碗摞好了，再拿长草把四周塞紧。\n我们用的是竹筐。谁给换成木箱的，你得问船行。','瓷坊用竹筐和干长草，发货时没有木箱。'],
    npc2:['问许棠查到了什么','我问了看门的大爷。他说船行每到雨天就忙着把货往里搬。要是换过箱子，账房那边会有记录。','若换过箱子，去看船行的搬货记录。'],
    a:['试着装一筐碗','','干草垫底，放碗，再用长草塞住四周。装好后碗碰不到筐壁。'],
    b:['翻看乙号竹牌','竹牌背面刻着「乙 · 四十八」。孔上还留着剪断的红麻绳，和架上其他竹筐用的绳子一样。','乙筐原先系红绳，竹牌是被剪下来的。']
  },
  office:{
    npc1:['问傅秀才谁收的货','提货单上是我签的字。巳时我和洪担一只只点过，两筐都好好的。\n午后我去送账，回来时就听见有人喊碗碎了。搬货的事在桌上那本账里，你自己翻吧。','傅秀才当面验过货，午后才听说碗碎了。'],
    npc2:['问洪担','短草？我从来不用。挑担子最怕两边晃，草塞不紧，走不了半里地，肩膀就磨破了。','洪担平时只用长草固定瓷碗。'],
    a:['翻搬货账','','午时库房漏雨，船行把乙筐的碗搬进木箱。未时抬箱上船，开箱发现碎了十二只。'],
    b:['查看乙号木箱','箱底有一圈水印。绳结底下压着半截红绳，箱缝里全是短湿草。推一推剩下的碗，碗沿正好碰在木板上。','木箱里是短湿草，碗能直接撞上木板。乙号牌上还留着竹筐的红绳。']
  }
};
export const sequence=['tea','kiln','office'];
export const required=['npc1','a','b'];
export function pending(w,id){
  return required.filter(k=>!w.asked.includes(id+'.'+k));
}
export function freightNotes(w){
  const list=[];
  if(w.asked.includes('drip'))list.push(['阿潮看到的箱子','交货时没下雨。后来阿潮碰到这箱货时，箱底一直在滴水。']);
  for(const id of sequence)for(const [k,[label,,fact]] of Object.entries(points[id])){
    if(w.asked.includes(id+'.'+k))list.push([label,fact]);
  }
  if(w.ruling)list.push(['洪担的工钱',w.ruling==='pay'?'船行退还了工钱，自己承担碎碗的损失。':'船行退还了工钱，也答应往后换箱必须重新验货、签字。']);
  return list.reverse();
}
export const layers=['把碗放稳','把长草塞紧四周','用短湿草填缝','用干长草垫底'];
export function tryPack(w,i){
  if(i!==[3,0,1][w.packing.length])return false;
  w.packing.push(i);return true;
}
export const records={
  'tea.b':['提货单','巳时　·　南市瓷坊致顺风船行',['甲筐　青白碗四十八只','乙筐　青白碗四十八只','开筐点验，数齐，无损。','交货　洪担　　　收货　傅文清'],'洪担交货时，谁验过碗？',['瓷坊吴陶','船行傅文清','挑夫洪担'],1,'看最下方的「收货」一栏。'],
  'office.a':['搬货账','顺风船行　·　当日经手记录',['巳时　甲乙两筐验收，入东库。','午时　东库漏雨，乙筐浸水。','午时　库工换木箱，取短草两把。','未时　抬至船边，乙箱碎碗十二只。'],'哪一步换掉了瓷坊的包装？',['库工避雨换箱','洪担送货','船边点数'],0,'找一找第一次出现木箱的那一行。']
};
const facts=['傅秀才签字时，两筐碗都完好','洪担常年在南市挑担','收货后库工换木箱，用了短湿草','乙筐原来装了四十八只碗'];
export const enough=flags=>flags.length===2&&flags.includes(0)&&flags.includes(2);
export function createFreightPanel({save,play}){
  const modal=document.createElement('dialog');modal.id='freight';document.body.append(modal);
  let done,key,w,picks;
  function hide(){modal.close();document.querySelector('#world').focus()}
  function finish(){hide();play('pickup');done()}
  function draw(hint=''){
    let title,info,body;
    if(key==='kiln.a'){
      title='试装一筐碗';info='吴陶把空筐推过来。照他教的顺序试一次。';
      const n=w.packing.length;
      body='<div class="pack n'+n+'"><div class="straw"></div><div class="cups"><i></i><i></i><i></i></div><div class="basket"></div></div>'+
        '<div class="paperStep">'+(n?w.packing.map(i=>layers[i]).join('　→　'):'先想想，碗底能不能直接碰竹筐？')+'</div>'+
        (n===3?'<button data-accept>摇一摇，检查稳不稳</button>':layers.map((t,i)=>'<button data-layer="'+i+'" '+(w.packing.includes(i)?'disabled':'')+'>'+t+'</button>').join(''));
    }else if(key==='review'){
      title='跟傅秀才对账';info='挑出两条证据，说明洪担把碗交给船行之后，又发生了什么。';
      body='<div class="evidenceList">'+facts.map((t,i)=>'<button data-fact="'+i+'" aria-pressed="'+picks.includes(i)+'">'+(picks.includes(i)?'✓　':'○　')+t+'</button>').join('')+'</div><button data-accept>交给傅秀才</button>';
    }else{
      const [name,caption,rows,question,answers]=records[key];
      title=name;info=caption;
      body='<div class="folio">'+rows.map(t=>'<div>'+t+'</div>').join('')+'<i>顺风</i></div><p>'+question+'</p>'+answers.map((t,i)=>'<button data-answer="'+i+'">'+t+'</button>').join('');
    }
    modal.innerHTML='<button data-exit aria-label="收起">×</button><small>第五章　/　'+names[w.inside]+'</small><h2>'+title+'</h2><p>'+info+'</p>'+body+'<p class="reason" role="status">'+hint+'</p>';
  }
  modal.oncancel=e=>{e.preventDefault();hide()};
  modal.onclick=e=>{
    const b=e.target.closest('button');if(!b)return;const d=b.dataset;
    if('exit' in d)return hide();
    if('layer' in d){
      if(!tryPack(w,+d.layer))return draw(+d.layer===2?'湿草一压就扁，垫不住碗。':['先找干长草，把筐底铺满。','筐底铺好了，现在可以放碗。','还有空隙，要用长草把碗固定好。'][w.packing.length]);
      save();play('foot');return draw();
    }
    if('fact' in d){
      const i=+d.fact;
      if(picks.includes(i))picks=picks.filter(v=>v!==i);
      else if(picks.length<2)picks.push(i);
      else return draw('已选两条。点一下已选的证据就能换。');
      return draw();
    }
    if('answer' in d)return +d.answer===records[key][5]?finish():draw(records[key][6]);
    if('accept' in d){
      if(key==='review'&&!enough(picks))return draw(!picks.includes(0)?'得先证明洪担交货时碗还完好。':'哪条记录说明船行换过包装？');
      finish();
    }
  };
  return {modal,open(state,id,callback){w=state;key=id;done=callback;picks=[];draw();modal.showModal()}};
}
