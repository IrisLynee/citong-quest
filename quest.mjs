import { makeGuide, stops } from './route.mjs';
import { createDirectionMarker } from './direction.mjs';
import { dressStreet } from './quest-scene.mjs';
import { journal } from './journal.mjs';
import { mount as photo } from './towers.mjs';
import { mount as cargo } from './ceramics.mjs';
import { mount as voyage } from './voyage.mjs';

const $=id=>document.getElementById(id);
const key='quanzhou.citong.v1';
const levels=[null,photo,cargo,voyage];
const titles=['领取展签','双塔旧照','红砖街验货','拼出瓷碗的海路','交还展签','满城灯火'];
const blank=()=>({stage:0, boards:[null,{},{},{}], compass:false, instructed:false});
function restore() {
  try {
    const s=JSON.parse(localStorage.getItem(key));
    if (s && Number.isInteger(s.stage) && s.stage>=0 && s.stage<=5 &&
        [1,2,3].every(i=>s.boards?.[i] && typeof s.boards[i]==='object')) return s;
  } catch { /* Local file storage may be turned off. */ }
  return blank();
}

export function createQuest({scene,position,limits,obstacles,radius,release,reset}) {
  const street=dressStreet(scene,obstacles);
  const guide=makeGuide(limits,obstacles,radius);
  const marker=createDirectionMarker(scene);
  const dialog=$('quest'), board=$('q-board'), notes=$('q-notes'), compass=$('compass');
  const tip=$('compass-tip'), interact=$('interact'), skip=$('lights-skip');
  const name=$('near-name'), action=$('interaction-action');
  let state=restore(), persistent=true, mode='', cleanup, lightStart=null, near=false;
  let aim, originX, originZ, target;
  function save() {
    try { localStorage.setItem(key,JSON.stringify(state)); }
    catch { persistent=false; }
  }
  function hint(text,tone='') {
    $('q-hint').textContent=text;
    $('q-hint').dataset.tone=tone;
  }
  function refreshTarget() {
    const stop=stops[state.stage];
    if (target===stop && position.x===originX && position.z===originZ) return;
    target=stop;
    originX=position.x;
    originZ=position.z;
    near=!!stop && guide.near(position,stop);
    aim=state.compass && stop && !near ? guide.waypoint(position,stop) : null;
    if (!aim) marker.hide();
    interact.hidden=!near;
    name.hidden=!near || !state.compass;
    if (near && action.textContent!==stop.action) action.textContent=stop.action;
    if (near && name.textContent!==stop.place) name.textContent=stop.place;
    let message='';
    if (!near && state.compass && !aim) message=stop?'按 R 回街口重新寻路':'三印已齐，按 J 查看展签';
    if (!near && !state.instructed && state.stage===0) message='点开指南针，跟随金色箭头';
    if (tip.textContent!==message) tip.textContent=message;
    tip.hidden=!message;
  }
  function sync() {
    $('notebook').disabled=compass.disabled=false;
    compass.setAttribute('aria-pressed',String(state.compass));
    compass.title=state.compass?'收起指南针（C）':'打开指南针（C）';
    $('notebook').title='展签和手记（J） · '+Math.min(3,Math.max(0,state.stage-1))+'/3 枚印记';
    originX=undefined;
    refreshTarget();
  }
  function toggleCompass() {
    if (dialog.open || lightStart!==null) return;
    state.compass=!state.compass;
    state.instructed=true;
    save();
    sync();
  }
  function clear() {
    cleanup?.();
    cleanup=null;
    board.replaceChildren();
    board.scrollTop=0;
  }
  function close() {
    clear();
    mode='';
    save();
    dialog.close();
    sync();
    $('world').focus({preventScroll:true});
  }
  function panel(next,part,title) {
    clear();
    mode=next;
    $('quest-part').textContent=part;
    $('quest-title').textContent=title;
    notes.hidden=next!=='play' && next!=='reference';
    notes.textContent=next==='reference'?'回到关卡':'查阅手记';
    if (!dialog.open) {
      release();
      dialog.showModal();
    }
    $('q-close').focus({preventScroll:true});
  }
  function openLevel() {
    const stage=state.stage;
    panel('play',['','第一关','第二关','第三关'][stage],titles[stage]);
    cleanup=levels[stage](board,state.boards[stage],{
      save,hint,win(){
        if (mode!=='play' || stage!==state.stage) return;
        state.stage++;
        save();
        showBook('win');
      }
    });
  }
  function showBook(next='notes') {
    const stage=state.stage;
    const part=next==='collect'||next==='return'?'钟楼':next==='win'?'得印':stage===5?'终章':'手记';
    const title=next==='collect'||next==='return'||stage===5?titles[stage]:next==='win'?titles[stage-1]:'一只碗的出海路';
    panel(next,part,title);
    board.innerHTML=journal(stage,next);
    const messages=[
      '打开指南针，跟着金色箭头走。到达后按 E 领取展签。',
      '收起手记，跟随指南针寻找旧照。靠近后按 E 进入。',
      '收起手记，跟随指南针去找挑担小贩。',
      '收起手记，跟随指南针去找海路展桌。',
      '回到起点，按 E 交还展签。','随时按 J 翻看展签，或留在街上继续探索。'
    ];
    hint(!persistent?'浏览器未启用本地存储，本次进度只保留到关闭页面。':
      next==='collect'?'领签后跟随指南针依次完成三关，途中按 Esc 收起，摆放进度会保留。':
      next==='return'?'交还展签后，请看沿街的红灯笼。':
      next==='reference'?'点击「回到关卡」或按 J 继续解谜。':
      next==='confirm'?'确认后将回到街口。':messages[stage]);
    const restart=$('q-restart');
    if (restart) restart.onclick=()=>showBook(next==='confirm'?'complete':'confirm');
    const action=$('q-action');
    if (next==='reference') action.textContent='回到关卡　›';
    action.onclick=()=>{
      if (next==='reference') return openLevel();
      if (next==='collect') {
        state.stage=1;
        state.instructed=true;
      }
      if (next==='return') {
        state.stage=5;
        state.compass=false;
        close();
        release();
        $('game').classList.add('lighting');
        skip.hidden=false;
        lightStart=performance.now();
        return;
      }
      if (next==='confirm') {
        state=blank();
        street.illuminate(0);
        reset();
      }
      close();
    };
  }
  function enter() {
    if (dialog.open || lightStart!==null || !near) return;
    if (state.stage===0) showBook('collect');
    else if(state.stage===4) showBook('return');
    else openLevel();
  }
  function book() {
    if (lightStart!==null) return;
    if (!dialog.open) showBook();
    else if (mode==='play') showBook('reference');
    else if (mode==='reference') openLevel();
    else close();
  }
  function finishLights() {
    if (lightStart===null) return;
    street.illuminate(1);
    lightStart=null;
    $('game').classList.remove('lighting');
    skip.hidden=true;
    showBook('complete');
  }
  compass.onclick=toggleCompass;
  interact.onclick=enter;
  $('notebook').onclick=notes.onclick=book;
  $('q-close').onclick=close;
  skip.onclick=finishLights;
  dialog.oncancel=e=>{ e.preventDefault(); if (mode==='reference') openLevel(); else close(); };
  street.illuminate(state.stage===5?1:0);
  sync();
  return {
    get stage(){ return state.stage; },
    hideGuide:marker.hide,
    get paused(){ return dialog.open; },
    get cinematic(){ return lightStart!==null; },
    handleKey(e) {
      if (lightStart!==null) {
        if (!e.repeat && ['Escape','KeyE','Space'].includes(e.code)) finishLights();
        e.preventDefault();
        return true;
      }
      if (e.code==='KeyJ') { if (!e.repeat) book(); return true; }
      if (dialog.open) return true;
      if (e.code==='KeyC' || e.code==='KeyE') {
        if (!e.repeat) e.code==='KeyC'?toggleCompass():enter();
        return true;
      }
      return false;
    },
    update(now,azimuth,camera,aspect) {
      if (lightStart!==null) {
        const progress=Math.max(0,(now-lightStart)/6000);
        if (progress>=1) finishLights();
        else {
          street.illuminate(progress);
          return street.shot(progress,aspect);
        }
      }
      refreshTarget();
      if (aim) marker.update(now,camera,position,azimuth,guide.steer(position,aim,azimuth,1));
    }
  };
}
