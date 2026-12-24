import * as T from 'three';
import {chapters,nodes,blank,stamp,noteList,sideText,idle,endings,investigate,witnesses,letters} from './casebook.mjs';
import {createAfterword} from './afterword.mjs';
import {createDial,rubbings} from './dial.mjs';
import {createTail,whispers} from './tail.mjs';
import {scenery,createInspection} from './evidence.mjs';
import {createCrowd} from './crowd.mjs';
import {createInteriors} from './indoors.mjs';
import {intentions,range} from './quest.mjs';

export function createStory(scene,s,io){
  const {play,toast,dialog,save,atlas,setTime}=io;
  const crowd=createCrowd(scene,s),people=crowd.people;
  const folk=Object.fromEntries(people.map(n=>[n.id,n]));
  folk.bard={id:'bard',name:'许青蘅',job:'笛客',activity:'吹笛',p:s.bard};
  const props=scenery(scene),afterword=createAfterword(scene);
  const towers=s.map.towers.map(b=>new T.Vector3(b.x,b.h,b.z));
  const targets={...props,decide:s.bard};
  let plot=blank(),tracking=false,nearest=null;
  const rooms=createInteriors(s,io,()=>plot,advance);
  const close=()=>{s.clear();document.querySelector('#world').focus()};
  const inspect=createInspection({close,progress:save,play});
  const dial=createDial({play,onClose:close,onChange(state){plot.dial=state;save()},onSolve(){
    close();setTime(16.5);advance('letter');
    dialog('第二章　·　双塔残影','青溪染坊','两道影子都对上了，图上露出「青溪染坊」四个字。把纸翻过来，还能数出十三个针眼。','回去问问慧觉');
  }});
  const tail=createTail(scene,s,{toast,play,
    onChange(data){plot.tail=data;save()},
    onCaught(reason){
      const retry=()=>tail.start(plot.tail);
      dialog('第三章　·　雨巷寻踪','失了踪影',reason+'\n可以从上一个街角再跟一次。','从最近街角重试',retry,'回到起点',()=>{plot.tail={};s.relocate(11.2,38,Math.PI/2);tail.start();save()},false,true);
    },
    onFinish(){
      advance('bowl');
      dialog('听潮阁　·　暗语','去找那只碗','海生把收条收回怀里，先走了。沉舟客等他走远，才从另一头离开。\n去南市瓷坊，找碗口有三道蓝线的碗。','去瓷坊');
    }
  });
  function advance(node){
    plot.node=node;atlas.reset();tracking=false;
    afterword(node==='end'?plot.ending:null);
    if(node==='follow'){
      setTime(21.5,true);tail.start(plot.tail);
    }
    save();
  }
  function load(data){
    tail.stop();tracking=false;nearest=null;atlas.reset();
    plot=structuredClone(data);rooms.restore();if(plot.node==='follow')tail.start(plot.tail);
    afterword(plot.node==='end'?plot.ending:null);
  }
  function chapter(){return nodes[plot.node][0]}
  function title(){const i=chapter();return '第'+['一','二','三','四','五'][i-1]+'章　'+chapters[i-1]}
  function sideId(){return ['child','flower','child'][plot.side]}
  function task(){
    const n=plot.node;
    if(chapter()===5)return rooms.task();
    let [,goal,detail,action,focus]=nodes[n],p=targets[n]||folk[focus]?.p,kind='plot',h=focus?2.45:1.75;
    if(n==='tide'){
      [,goal,detail,action]=intentions[s.stage];kind='tide';p=s.target;
      h=[2.64,1.43,2.61,1.33,1.49,1][s.stage];if(!s.actionable())action='';
      if(s.duel){goal='夺回船册';detail=s.broken?'按住 J 连击，Q 闪避':'剑光亮起时按住 K 格挡'}
      if(s.stage===1&&action)detail='铜印就在脚边';
    }else if(n==='follow'){
      return {goal:tail.goal,detail:tail.detail,action:tail.action,p:tail.target,h:2,kind:'tail'};
    }else if(n==='rub'){
      const i=plot.rubs===1?1:plot.rubs===2?0:+(s.p.x>0);
      p=towers[i];h=1.08;
      goal=(i?'东 · 镇国塔':'西 · 仁寿塔')+'　'+(plot.rubs?1:0)+' / 2';
      detail='在塔下朝塔身按 R，逐层登顶拓印';
      action=s.p.distanceTo(p)<1.32?'拓下'+(i?'潮纹':'莲纹'):'';
    }else if(n==='end'){
      goal=endings[plot.ending][0];p=s.bard;focus='bard';
      action=s.p.distanceTo(p)<3.05?'读许棠的回信':'';
    }else if(!p||s.p.distanceTo(p)>(focus?2.85:2.28))action='';
    if(tracking&&sideId()&&!action&&chapter()<4){
      focus=sideId();p=folk[focus].p;h=2.3;kind='side';
      goal='花签寄信　·　'+folk[focus].name;detail=sideText[plot.side];
      action=s.p.distanceTo(p)<2.55?'与'+folk[focus].name+'交谈':'';
    }
    if(s.air||s.flight||s.failed||s.duel)action='';
    return {goal,detail,action,focus,p,h,kind};
  }
  function getPrompt(){
    const t=task();
    if(!rooms.active&&!t.action&&!s.air&&!s.flight&&!s.duel&&!s.failed&&plot.node!=='follow'&&nearest&&nearest.p.distanceTo(s.p)<2.12){
      return {...t,citizen:nearest,action:'与'+nearest.name+'交谈'};
    }
    return t;
  }
  function sideTalk(person){
    const parts=[
      ['你能帮我跑一趟吗？把这朵白花给寺门口的阿蕊。告诉她，是石婶家要送信。','我去找阿蕊'],
      ['小满叫你来的吧？我给十三家各做了一根签，石家刻的是白花。信封上画朵花，他就知道送哪家了。麻烦你把这些签带给他。','把花签带回去'],
      ['一、二……十三，齐了！以后街上贴告示，用这上头的花就行。住在哪儿、姓什么，咱都不用写。','好，送信就靠你了']
    ];
    const [line,label]=parts[plot.side];
    dialog('支线　·　花签寄信',person.name,line,label,()=>{
      plot.side++;tracking=plot.side<3;atlas.reset();save();play('pickup');toast(sideText[plot.side],3.5);
    },'稍后再来');
  }
  function chat(person){
    if(person.id===sideId()&&chapter()<=3&&plot.node!=='end')return sideTalk(person);
    const testimony=witnesses[person.id];
    if(testimony&&chapter()>=2&&chapter()<=3&&plot.node!=='end'&&!plot.asked.includes(person.id)){
      const [topic,first,line]=testimony;
      return dialog(person.job+'　·　街谈',person.name,idle[person.id],topic,()=>{
        investigate(plot,person.id);save();
        dialog('人证　·　'+person.job,person.name,first+'\n'+line,'记在手记里');
      },'先告辞了');
    }
    let words=idle[person.id]||'棠儿小时候跟我学笛，三天就嫌累，倒是算盘打得比我快。';
    if(plot.ending){
      if(person.id==='monk')words=plot.ending==='public'?'榜前挤满了看热闹的人。石家大娘来过两回，都没敢过去。':'石家大娘托我告诉你，钱领到了。她总算能睡个好觉了。';
      if(person.id==='mason')words='我娘一早就出去买鱼了。她说你帮了这么大的忙，得请你到家里吃顿饭。';
      if(person.id==='child')words=plot.ending==='both'?'十三封信，全送到啦！石婶还塞给我两个橘子。':'我哥说，明年可以重新坐船去看海了。';
    }
    if(chapter()>=4&&person.id==='porter')words=plot.node==='settled'?'工钱拿回来了。来，拿个橘子路上吃！':'许姑娘说会帮我弄清楚。就怕船行不肯把账本拿出来。';
    const n=plot.node;
    const tips={tide:'茶坊门口吹笛子那位就是许青蘅。',rub:'打开舆图就能去塔下。左边是仁寿塔，右边是镇国塔。',dye:'从开元寺山门往东走。看见门里挂着蓝布，就是阿绫家。',bowl:'码头西边有条巷子，沿着走就能进瓷坊。',tea:'春江茶坊就在长街西边，听见笛声就到了。',office:'面朝码头走，过牌坊之前，右手边就是顺风船行。'};
    dialog(person.job+'　·　街谈',person.name,words,'我先走了',null,
      tips[n]?'问路':null,()=>dialog(person.job+'　·　问路',person.name,tips[n],'多谢'));
  }
  function promise(value){plot.promise=value;setTime(19,true);advance('dye');play('pickup');toast('第三章　·　雨巷寻踪',3)}
  function choose(which){
    plot.ending=which;
    advance(which);
    toast(which==='quiet'?'阿绫会在染坊等你':'去南市找傅秀才');
  }
  function choice(){
    const text=(plot.promise==='private'?'慧觉说你担心船行报复。':plot.promise==='open'?'听说你想把账贴出来。我也想过。':'')+'账上写着各家的住址。把原账贴出去，街坊能帮咱们讨个公道，可船行也能照着找上门。\n要是只把凭单送到各家，钱能要回来，会首恐怕还得接着管账。你看怎么办？';
    const two=()=>dialog('春江茶坊　·　抉择','许青蘅',text,'公布原账',()=>choose('public'),'只送凭单',()=>choose('quiet'));
    if(plot.side===3)dialog('春江茶坊　·　花签寄信','许青蘅','小满把花签给我看了。咱们把账抄一遍，姓名和住址都换成花，再让小满挨家送信。这样街坊能看到账，外人却找不着他们。','用花号公示',()=>choose('both'),'还有别的办法吗？',two);
    else two();
  }
  function act(){
    const task=getPrompt();
    if(task.citizen)return chat(task.citizen);
    if(chapter()===5)return rooms.act();
    if(!task.action)return;
    if(task.kind==='tide')return s.use();
    if(task.kind==='tail')return tail.use();
    if(task.kind==='side')return sideTalk(folk[sideId()]);
    s.clear();
    switch(plot.node){
      case 'monk':
        dialog('开元寺　·　夹页','慧觉','画这张图的姑娘来过。她说，谁带着白鹭印来，就请他去西塔下找石匠林砚。你认得他吗？手里拿凿子的那个。','我去找他',()=>advance('mason'),'她也来过寺里？',()=>{
          investigate(plot,'tang');save();
          dialog('开元寺　·　旧事','慧觉','许棠嘛，茶坊许家的女儿。上个月她带了几位船嫂来，借我这儿的桌子对账。几个人一算，才知道十三家都没领到钱。','我明白了',()=>advance('mason'));
        });break;
      case 'mason':{
        const next=()=>{advance('rub');play('pickup');toast('拿到拓纸和墨包了，先登哪座塔都行')};
        dialog('西塔下　·　石匠','林砚','两座塔顶各有一块刻了花样的石板。拿这包纸和墨，把两块都拓下来，再放到大殿前的铜晷上。\n等等，你这枚印，是从一个戴斗笠的人手里拿的？','屋顶捡的。谢了！',next,'你认识他？',()=>{
          investigate(plot,'nine');save();
          dialog('西塔下　·　石匠','林砚','他是我二哥，外头叫他沉舟客。我们大哥石九两年前就没了，船行却说上个月他亲自来领过钱。\n二哥去问了三趟，没人肯把账给他看。','我再去查查',next);
        });break;
      }
      case 'rub':{
        const i=+(s.p.x>0);
        dialog('拓印　·　'+(i?'镇国塔':'仁寿塔'),i?'潮纹拓片':'莲纹拓片','拓片下方有一行小字。\n'+rubbings[i],'收好拓片',()=>{
          stamp(plot,i);advance(plot.node);play('pickup');toast(plot.rubs===3?'拓片已齐，回大殿前找铜晷':'还差一张，去另一座塔');
        });break;
      }
      case 'dial':dial.open(plot.dial);break;
      case 'letter':
        dialog('开元寺　·　针眼','慧觉','许棠每问过一家，就在图上扎个眼。你数数，十三个。船行说抚恤银已经发完了，这十三家却连一文都没拿到。\n万一查出是谁拿了钱，你打算怎么办？','先顾着家属的安全',()=>promise('private'),'让街坊都知道',()=>promise('open'));break;
      case 'dye':
        dialog('青溪染坊　·　掌柜','阿绫','你是照着塔上的图找来的？那就对了。许棠把字写在这块蓝布上了。\n木盆就在晾布架底下。蘸点水，轻轻擦几下，别扯断了线。','我去试试',()=>advance('cloth'));break;
      case 'cloth':
        inspect.open('cloth',plot,()=>{
          advance('follow');
          dialog('青溪染坊　·　掌柜','阿绫','海生就是替船行送收条的伙计。今晚他提着盏黄灯笼去寺前街见人。\n出了门往西走。你跟着他，别喊他名字，省得他吓跑了。','去寺前街',()=>{s.yaw=Math.PI;s.pitch=.16});
        });break;
      case 'bowl':
        inspect.open('bowl',plot,()=>{
          advance('verify');dialog('南市瓷坊　·　碗底','两本账对不上','油布里有两张纸。一张列着船行欠十三家的钱，另一张写着「全部结清」，还盖了白鹭印。\n窑工吴陶说他修过那枚印，可以找他辨认。','找吴陶');
        });break;
      case 'verify':
        inspect.open('proof',plot,()=>{
          advance('decide');dialog('南市瓷坊　·　窑工','吴陶','对，左爪少一趾的才是真的。两年前我给那枚铜印补了个柄，缺的那一趾可没补。\n这张结清单是上个月开的，印上的爪子倒是齐的。有人刻了枚假印。','回去告诉许青蘅');
        });break;
      case 'decide':choice();break;
      case 'end':{
        const next=()=>{setTime(9.5);advance('dock');recover();save();toast('第四章　·　许棠回城')};
        investigate(plot,'reply');save();
        dialog('春江茶坊　·　许棠的回信','许棠写给父亲的信',letters[plot.ending],'几天后，去接船',next,'再逛一会儿');
        break;
      }
      case 'dock':
        dialog('刺桐津　·　水手','阿潮','你来接许棠？她早下船了。原本说好一起吃碗面，结果船行抬来一箱碎碗，她连筷子都没动。\n他们要扣洪担半个月工钱。你去问问他，他刚往南市去了。','去找洪担',()=>advance('porter'),'你看见那箱货了？',()=>{
          investigate(plot,'drip');save();
          dialog('刺桐津　·　水手','阿潮','我还帮忙抬了一把。木箱底下一直滴水，弄湿了我一只鞋。洪担送货那会儿，雨还没下呢。','记下这个细节',()=>advance('porter'));
        });break;
      case 'porter':
        dialog('南市　·　挑夫','洪担','我从瓷坊挑了两筐碗到船行。他们当面点过数，签了字我才走的。下午他们说乙筐里碎了十二只，非要我赔。\n许棠把提货单拿到春江茶坊楼上了。你们帮我看看，纸上到底写的啥？','去茶坊找许棠',()=>{advance('tea');toast('第五章　·　一箱碎瓷')});break;
      case 'public':case 'quiet':case 'both':{
        const e=endings[plot.ending];
        const witness=plot.asked.includes('sailor')?(plot.ending==='quiet'?'阿潮偷偷把证词缝进了石家的信封。':'阿潮第一个走出来，当众说起了石九的最后一趟船。'):'';
        dialog('雨巷寻踪　·　终章',e[0],e[1]+witness+'\n\n'+e[2],'回茶坊看后记',()=>{
          setTime(7.25);advance('end');recover();save();play('win');toast('茶坊门前有一封回信',4);
        });break;
      }
    }
  }
  function update(dt,time,weather,hour){
    if(rooms.active){nearest=null;rooms.update(dt,time);return}
    const focus=task().focus;
    crowd.update(dt,time,weather,hour,focus);
    if(plot.node==='follow')tail.update(dt,time);
    nearest=null;
    let d=2.12;
    for(const person of people){
      const r=person.p.distanceTo(s.p);
      if(r<d){nearest=person;d=r}
    }
  }
  function notes(){
    const entries=noteList(plot,s.stage,rubbings);
    if(plot.node==='follow'&&plot.tail.line)entries.push(...whispers.slice(0,plot.tail.line));
    return [...rooms.notes(),...entries];
  }
  function recover(){
    if(chapter()===5){rooms.recover();return}
    if(plot.node==='tide'){s.reset(s.stage);return}
    if(plot.node==='follow'){
      if(!Number.isInteger(plot.tail.leg))s.relocate(11.2,38,Math.PI/2);
      tail.start(plot.tail);return;
    }
    const q=task(),toward=q.p;
    const start=tracking?sideId()==='child'?[0,26]:[4,36]:
      {monk:[0,51],letter:[0,51],mason:[-8,53],rub:[Math.sign(toward?.x||1)*11.5,54],
       dial:[-2.1,63],dye:[20.8,23.5],cloth:[20.8,24],bowl:[-20.8,8],verify:[-20.8,6.6],
       decide:[0,13.6],quiet:[20.8,23.5],both:[0,10],public:[0,10],end:[.3,12.1],dock:[-2.1,-12.5],porter:[0,10]}[plot.node];
    const [x,z]=start;
    s.relocate(x,z,toward?Math.atan2(x-toward.x,z-toward.z):0);
    if(plot.node==='end'){s.yaw=s.heading=Math.PI/2;s.pitch=.102;s.zoom=3.45}
    atlas.reset();
  }
  return {load,advance,act,update,notes,task,getPrompt,title,chapter,rooms,crowd,tail,folk,recover,
    get plot(){return plot},get tracking(){return tracking},get locked(){return plot.node==='follow'},
    track(){if(chapter()>=4||plot.node==='follow'||s.stage>=2&&s.stage<5||plot.node==='end')return;tracking=!tracking&&plot.side<3;atlas.reset()},
    get paused(){return rooms.paused||dial.modal.open||inspect.modal.open}};
}
