export const chapters=['潮生卷','双塔残影','雨巷寻踪','许棠回城','一箱碎瓷'];
export const nodes={
  tide:[1,'一只碗的出海路'],
  monk:[2,'船册里的图','穿过开元寺山门，请慧觉认一认图上的标记','请慧觉辨图','monk'],
  mason:[2,'找刻碑人','在西塔内侧找石匠林砚','与林砚交谈','mason'],
  rub:[2,'拓下双塔石纹','R 登顶后按 E 拓印，两塔顺序不限','拓下石纹'],
  dial:[2,'对准双塔的影子','绕开香炉，到殿前的铜晷放上拓片','转动铜晷'],
  letter:[2,'图上的针眼','问慧觉那十三个针眼是什么意思','请教慧觉','monk'],
  dye:[3,'雨打青布','到青溪染坊院内，找掌柜阿绫','询问阿绫','dyer'],
  cloth:[3,'洗出暗记','在晾布架下找到木盆，蘸水擦布','浸洗青布'],
  follow:[3,'灯下行人','去寺前街找持灯信使','观察信使'],
  bowl:[3,'瓷坊里的封口碗','去南市瓷坊，看清海生说的暗记','翻看瓷碗'],
  verify:[3,'核对两枚印','请窑工吴陶验看账本与印记','找吴陶对证','potter'],
  decide:[3,'最后一页交给谁','回南市茶坊，和许青蘅商量账页去向','与许青蘅商议'],
  public:[3,'把账贴上街头','找南市的傅秀才誊抄真账','请傅秀才落笔','scribe'],
  quiet:[3,'十三封家书','将账册交给阿绫，分送各家','把账交给阿绫','dyer'],
  both:[3,'一张榜，十三封信','让傅秀才誊一份隐去住址的公榜','请傅秀才誊榜','scribe'],
  end:[3,'茶坊的家书','到茶坊门前读信，继续第四章',''],
  dock:[4,'去接许棠','到刺桐津找水手阿潮，打听许棠的船','问阿潮船到了没有','sailor'],
  porter:[4,'谁搬的货','在南市找挑夫洪担，问清楚扣工钱的事','问洪担怎么回事','porter'],
  tea:[5,'看看碎碗','到春江茶坊楼上找许棠','上茶坊二楼'],
  kiln:[5,'核对装箱方式','从码头西边进南市瓷坊，到院子正厅门前','进瓷坊后屋'],
  office:[5,'谁接过乙箱','去顺风船行的账房，找交货记录','进船行账房'],
  settled:[5,'工钱结清','出门后可以继续逛街，或回茶坊找许棠','']
};
export const endings={
  public:['满街灯火','傅秀才把十三行账贴在茶坊门口。更夫打了第三声锣，几户人家提着旧船牌赶了来。会首连夜退回了钱。','可榜上也写着住址。第二天就有人摸到石家，威胁石婶别再出面作证。'],
  quiet:['灯下家书','阿绫剪了十三块蓝布，每一块里都缝进一张凭单。十三户人家先后领回了钱，谁也没有在街头露面。','第二天，会首仍坐在老位子上。阿绫把一份副本藏在梭子里，等下一艘船回来。'],
  both:['花落有名','小满带着花签跑遍十三户。傅秀才把住址换成花号，榜上写明去向，家书里才有真名。','船行撤了会首的职，十三户也拿回了钱。第三日，茶坊门前摆出十三只小碗，每只碗里都浮着一朵白花。']
};
export const sideText=['在南市长街的锦绣楼附近找小满。','把小满的白花交给开元寺山门东侧的阿蕊。','拿花签回南市长街，交给小满。','小满愿带路送信。已解锁「花落有名」的办法。'];
export const witnesses={
  sailor:['石九是怎么死的？','那天船翻了。我不会水，石九把浮板塞给了我。我再回头找他，人已经不见了。','我肯作证。你要找我，就来这儿。','水手阿潮','阿潮亲眼见到石九落水，愿意到船行作证。'],
  tea:['许棠常来这儿吗？','她每月初一来一趟，总坐靠窗那桌，等那几位船嫂来。','起先我还替她记名字。后来有人来打听她们住哪儿，许棠就把本子收走了。现在送信都靠小满，你找他问问。','叶掌柜','有人打听船工家属的住处。现在由小满替许棠送信。'],
  scribe:['船行的账是你抄的？','是我的字。我刚把名单抄完就收工了。第二天一看，每个名字后头都添了个「讫」字，意思是钱给过了。','你让我认，我认。可要是当街指证，得先让我把家里人接出去。','傅秀才','账上十三个表示付清的「讫」字，是人家事后补的。']
};
export const letters={
  public:'爹，碗收到了。石婶来信说有人上门吓唬她。你明早替我去看看她，好吗？我过几天就回家。',
  quiet:'爹，碗收到了。阿绫捎话说，十三家都领了钱。会首还在管账，你让她把那份副本收好。我明天就上船。',
  both:'爹，碗收到了。小满托我问你，他替十三家人跑了这么多趟腿，能不能去茶坊吃一碟桂花糕？先给他记我账上，我过几天就回家。'
};
export const idle={
  monk:'石阶刚洗过，往边上走，当心脚下打滑。',
  mason:'这凿子用了十年。瞧，柄上这块都叫我磨平了。',
  dyer:'搭把手，别让布角落地。沾了泥，我又得洗一遍。',
  potter:'挑碗先放桌上试试。轻轻一碰就晃的，盛汤容易洒。',
  porter:'借过，扁担长。上回转身没留神，碰掉人家两串糖葫芦。',
  fruit:'船上吃的？挑这几个硬的，多放两天也不坏。',
  child:'你站这儿挡着风啦。让一让，看我这风车能转多快！',
  scribe:'写信还是写收条？信要是长，容我先换支笔。',
  watch:'昨夜有个喝醉的，把我敲的三更听成五更，急着去赶船呢。',
  patrol:'前头刚卸货，靠街边走，给扛箱子的让条道。',
  tea:'这壶刚沏好。你先尝尝，不够浓我给你添点茶叶。',
  silk:'这匹蓝布是阿绫染的。你翻过来看，里外一个色。',
  sailor:'白鹭号出事那天，我也在船上。石九是我同舱的兄弟。',
  flower:'要簪在头上？挑半开的，等你逛完西街，刚好开全。'
};
export function blank(ch=1){
  return {node:['tide','monk','dye','dock','tea'][ch-1],rubs:ch>=3?3:0,side:0,inside:'',packing:[],ruling:'',
    dial:{},tail:{},ending:'',ink:0,promise:'',asked:[]};
}
export function investigate(w,topic){
  if(!w.asked.includes(topic))w.asked.push(topic);
}
export function stamp(w,index){
  if(w.node!=='rub'||![0,1].includes(index))return;
  w.rubs|=1<<index;
  if(w.rubs===3)w.node='dial';
}
export function noteList(w,stage,rubbings){
  const list=[];
  if(stage>=2)list.push(['白鹭印','听潮阁遗下的铜印，系一根红绳，鹭的左爪有缺口。']);
  if(stage===5)list.push(['船册里的图','船册夹页画了两座石塔，背面能摸到十三个针眼。']);
  if(w.asked.includes('tang'))list.push(['许棠','许青蘅的女儿许棠在帮十三户船工家属查账。']);
  for(const key of w.asked)if(Object.hasOwn(witnesses,key))list.push(witnesses[key].slice(3));
  if(w.asked.includes('nine'))list.push(['石九','石匠说，沉舟客的兄长石九死在白鹭号上，船行却说他亲自领过抚恤银。']);
  if(w.rubs&1)list.push(['西塔 · 莲纹',rubbings[0]]);
  if(w.rubs&2)list.push(['东塔 · 潮纹',rubbings[1]]);
  if(w.node==='letter'||nodes[w.node][0]===3)list.push(['夹页暗记','把铜晷转到申时，两道塔影指向青溪染坊。']);
  if(w.promise)list.push(['答应慧觉的话',w.promise==='private'?'先保护报信人，不把住址传出去。':'哪怕有人阻拦，也要让街坊知道实情。']);
  if(['follow','bowl','verify','decide','public','quiet','both','end'].includes(w.node))list.push(['青布夹层','十三户人家都没拿到钱。今晚去寺前街找提灯的海生。']);
  if(['bowl','verify','decide','public','quiet','both','end'].includes(w.node))list.push(['檐下密谈','海生说，瓷坊的碗沿有三道蓝线。真印的白鹭左爪缺趾，会首那枚却是全的。沉舟客为了兄长石九才劫船册。']);
  if(['verify','decide','public','quiet','both','end'].includes(w.node))list.push(['夹底真账','夹层里有十三户家属的欠银簿和一张盖了完整鹭爪印的结清单。']);
  if(w.side===3)list.push(['花号册','让花号代替姓名，在公榜上隐去住址。小满知道每一朵花要送到哪家。']);
  if(w.ending){
    list.push([endings[w.ending][0],endings[w.ending][2]]);
    if(w.asked.includes('reply'))list.push(['许棠的回信',letters[w.ending]]);
  }
  return list;
}
export function archive(storage){
  const prefix='citong.night.27.';
  let volatile=false;
  const memory=new Map();
  const read=key=>{
    try{
      const raw=memory.get(key)??storage?.getItem(prefix+key);
      if(!raw)return null;
      const r=JSON.parse(raw);
      if(r.version!==1||!Object.hasOwn(nodes,r.plot?.node)||!Array.isArray(r.position)||r.position.length!==3||!r.position.every(Number.isFinite)||!Number.isInteger(r.stage)||r.stage<0||r.stage>5)return null;
      const w=r.plot;
      if(![r.yaw,r.pitch,r.sailing].every(Number.isFinite)||!Array.isArray(r.marks)||!Array.isArray(w.asked))return null;
      if(![w.side,w.rubs].every(n=>Number.isInteger(n)&&n>=0&&n<=3)||!w.tail||!Number.isInteger(w.ink))return null;
      if(typeof w.node!=='string'||(w.node!=='tide'&&r.stage!==5))return null;
      if((w.node==='end'||Object.hasOwn(endings,w.node))&&(!Object.hasOwn(endings,w.ending)||typeof w.ending!=='string'))return null;
      if(r.sky&&(!Number.isInteger(r.sky.season)||!Number.isFinite(r.sky.hour)))return null;
      if(w.inside&&(!['tea','kiln','office'].includes(w.inside)||nodes[w.node][0]!==5))return null;
      return r;
    }catch{return null}
  };
  function save(key,record){
    const raw=JSON.stringify(record);
    memory.set(key,raw);
    try{if(!storage)throw Error();storage.setItem(prefix+key,raw)}
    catch{volatile=true}
    return !volatile;
  }
  return {read,save,get temporary(){return volatile||!storage}};
}
