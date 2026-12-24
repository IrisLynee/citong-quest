import {nodes,chapters,blank,archive,sideText} from './casebook.mjs';
import {intentions} from './quest.mjs';

const $=s=>document.querySelector(s);
const chapterNames=['壹','贰','叁','肆','伍'];
const introductions=[
  '去春江茶坊找许青蘅。',
  '船主把许棠留下的图交给了你。图上画着开元寺双塔，纸背有十三个针眼。先问问寺里的慧觉师父。',
  '铜晷上的线索指向青溪染坊。许棠在替十三户船工家属查账，掌柜阿绫知道内情。',
  '十三家都领到了抚恤银。几天后，许棠的船回到了刺桐津。许青蘅请你去码头接她。'
];
export function createLedger(s,story,atlas,io){
  let store;
  try{store=window.localStorage}catch{}
  const vault=archive(store),modal=$('#journal'),entry=$('#entry');
  let opened=false,age=0,lastStage=-1,lastMark='',lastPos=null,lastNode='';
  const hide=()=>{if(modal.open)modal.close();$('#world').focus()};
  const format=r=>r?chapters[nodes[r.plot.node][0]-1]+'　·　'+(r.stage<5?intentions[r.stage][1]:nodes[r.plot.node][1]):'空白';
  function snag(){
    if(!s.flight&&!s.air&&!s.onWater&&!s.failed&&!s.duel)lastPos=s.p.toArray();
  }
  function write(slot='auto'){
    if(!opened)return;
    snag();
    const place=lastPos||s.safe.toArray();
    const rec={version:1,plot:story.plot,stage:s.stage,position:place,yaw:s.yaw,pitch:s.pitch,
      marks:atlas.marks,sky:io.sky(),saved:Date.now(),sailing:s.sailing};
    const ok=vault.save(slot,rec);
    if(slot==='auto'){
      lastStage=s.stage;lastMark=atlas.marks.join();lastNode=story.plot.node;age=0;
      $('#saved').textContent=ok?'已存档':'本次会话';
    }
    return ok;
  }
  function resume(record,from=0){
    if(!opened){
      const previous=vault.read('auto');
      if(previous&&previous.saved!==record?.saved)vault.save('back',previous);
    }
    hide();entry.hidden=true;$('#hud').hidden=false;s.clear();atlas.reset();
    const w=record?.plot||blank(from);
    const n=record?.stage??(from===1?0:5);
    s.reset(n);
    atlas.restore(record?.marks||[]);
    if(record){
      io.changeSky(record.sky);
      if(n<2||n===5){
        s.p.fromArray(record.position);s.yaw=s.heading=record.yaw;s.pitch=record.pitch;
        s.sailing=record.sailing;
        if(s.p.y<.05)s.safe.copy(s.p);
      }
    }else{
      io.setTime(from===3?19.2:from===2?14:17.6,from===3);
      if(from===2)s.relocate(0,47.9,Math.PI);
      if(from===3)s.relocate(20.8,29,0);
      if(from>1)s.sailing=105;
    }
    if(n===5&&!record)s.pitch=.082;
    if(w.node==='tide'&&n===5)w.node='monk';
    opened=true;lastPos=null;story.load(w);
    if(from===4)story.recover();
    if(from===5){io.setTime(16);story.rooms.enter('tea');write();return}
    write();
    if(from>1)io.dialog('前情　·　'+chapters[from-2],chapters[from-1],introductions[from-1],'入城',null,null,null,true);
    else if(record)io.toast('续行　·　'+format(record));
  }
  function start(){
    s.clear();$('#hud').hidden=true;
    const recent=vault.read('auto');
    $('#continue').hidden=!recent;
    if(recent)$('#continue span').textContent=format(recent);
    entry.hidden=false;
    s.reset(5);s.relocate(0,35,Math.PI);s.pitch=-.125;s.zoom=6.9;
    $('#continue').onclick=()=>resume(recent);
    $('#begin').onclick=()=>resume(null,1);
    $('#second').onclick=()=>resume(null,2);
    $('#third').onclick=()=>resume(null,3);
    $('#fourth').onclick=()=>resume(null,4);
    $('#fifth').onclick=()=>resume(null,5);
    $('#readFiles').onclick=()=>show('saves');
  }
  const buttons=['行程','线索','存档','操作'];
  function show(tab='road'){
    s.clear();
    const pages=['road','clues','saves','controls'];
    const nav=pages.map((t,i)=>!opened&&i<2?'':'<button data-tab="'+t+'" class="'+(tab===t?'here':'')+'">'+buttons[i]+'</button>').join('');
    const node=story.plot.node;
    const locked=story.locked||s.stage>=2&&s.stage<5;
    let html='';
    if(tab==='road'){
      const t=story.task();
      html='<h3>'+story.title()+'</h3><h2>'+t.goal+'</h2><p>'+t.detail+'</p>'+
        (story.chapter()>=4?'<div class="leaf"><h3>一箱碎瓷</h3><p>靠近人或物件按 E。进屋后按 G 回街上。线索会记在手记里。</p></div>':'<div class="leaf"><h3>支线　·　花签寄信</h3><p>'+sideText[story.plot.side]+'</p>'+
        (story.plot.side<3&&node!=='end'?'<button data-do="side" '+(locked?'disabled':'')+'>'+(story.tracking?'追踪主线':'追踪支线')+'</button>':'')+'</div>')+
        '<h3>章节重游</h3><div class="again">'+chapters.map((str,i)=>'<button data-new="'+(i+1)+'">'+chapterNames[i]+'　'+str+'</button>').join('')+'</div>'+
        '<p class="fine">重游前将自动保存一份回退档。追踪与交锋按最近的安全节点恢复。</p>'+
        '<button data-do="safe">回到当前任务附近</button>';
    }else if(tab==='clues'){
      html='<h2>随身线索</h2>'+story.notes().map(([name,text])=>'<div class="leaf"><h3>'+name+'</h3><p>'+text+'</p></div>').join('');
      if(!story.notes().length)html+='<p>向茶坊门前的吹笛人问话，沿途证物会记在这里。</p>';
      html+='<h3>街坊名录　·　交谈时按 E</h3><p class="neighbors">'+story.crowd.people.map(n=>'<span>'+n.name+'　'+n.activity+'</span>').join('')+'</p>';
    }else if(tab==='saves'){
      html='<h2>存档</h2><p class="fine">'+(vault.temporary?'浏览器未开放本地存储，本次进度只在当前页面内有效。':'存档保存在当前浏览器中。请用同一浏览器打开同一文件。')+'</p>';
      for(const [key,name] of [['auto','自动存档'],['one','手动一'],['two','手动二'],['back','回退档']]){
        const r=vault.read(key);
        html+='<div class="slot"><div><h3>'+name+'</h3>'+format(r)+'<small>'+(r?new Date(r.saved).toLocaleString('zh-CN'):'')+'</small></div>'+
         (opened&&['one','two'].includes(key)?'<button data-save="'+key+'">存入</button>':'')+
         (r?'<button data-load="'+key+'">读取</button>':'')+'</div>';
      }
    }else{
      html='<h2>游侠行囊</h2><p>WASD 移动，Shift 疾行，左键拖动环视，滚轮缩放。E 交谈、确认或拾取，分支用鼠标选择。</p>'+
        '<p>R 抛索登檐，面向塔身，落稳后再按。空格可连跳、攀墙、踏水，按住滑翔。空中 Shift 冲刺。</p>'+
        '<p>Q 闪避。对手剑光亮起时按 K 或鼠标右键格挡，弹开后松手，按住 J 连击。</p>'+
        '<p>在室内用 WASD 行走，E 调查或交谈，G 回街上。在街上按 G 打开舆图。T 切换天色，流时模式中街坊会随时辰换班。跟踪时天色固定为雨夜。M 声音，H 隐藏界面。</p>'+
        '<p>Tab 或 Esc 暂停，手记里可以查线索、存档和选章。跟踪时保持六至十三米，见他回头，退至八米以外。</p>';
    }
    modal.innerHTML='<header><strong>行旅手记</strong><button data-do="close" aria-label="关闭手记">×</button></header><div class="jnav">'+nav+'</div><section>'+html+'</section><footer><button data-do="close">'+(opened?'继续游历':'返回卷首')+'</button></footer>';
    if(!modal.open)modal.showModal();
    modal.scrollTop=0;modal.querySelector('section').scrollTop=0;
  }
  modal.onclick=e=>{
    const b=e.target.closest('button');if(!b)return;
    const d=b.dataset;
    if(d.tab){if(!opened&&d.tab!=='saves'&&d.tab!=='controls')return;show(d.tab)}
    if(d.do==='close')hide();
    if(d.do==='side'){story.track();hide()}
    if(d.do==='safe'){hide();story.recover();write()}
    if(d.save){
      if(vault.read(d.save)&&!b.hasAttribute('data-confirm')){b.textContent='确认覆盖';b.dataset.confirm='yes';return}
      write(d.save);show('saves');
    }
    if(d.load||d.new){
      const data=d.load&&vault.read(d.load);
      if(opened)write('back');
      resume(data,Number(d.new)||0);
    }
  };
  modal.oncancel=e=>{e.preventDefault();hide()};
  function tick(dt){
    if(!opened)return;
    snag();age+=dt;
    const fresh=s.stage!==lastStage||atlas.marks.join()!==lastMark||lastNode!==story.plot.node;
    if(fresh||age>=12)write();
    $('#saved').hidden=age>1.45;
  }
  window.addEventListener('pagehide',()=>write());
  document.addEventListener('visibilitychange',()=>{if(document.hidden)write()});
  function key(e){
    if(modal.open){
      if(e.code==='Tab'){e.preventDefault();hide()}
      return true;
    }
    if(opened)return false;
    if(e.code==='Enter'&&e.target.tagName!=='BUTTON')($('#continue').hidden?$('#fifth'):$('#continue')).click();
    if(['Digit1','Digit2','Digit3','Digit4','Digit5'].includes(e.code))resume(null,Number(e.code.at(-1)));
    return true;
  }
  return {show,start,write,tick,key,modal,get opened(){return opened}};
}
