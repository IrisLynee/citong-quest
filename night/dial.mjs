// The incisions encode a time on a shipwright's cipher, not a solar ephemeris.
export const rubbings=['莲纹放在仁寿塔。从午时往后数两格。','潮纹放在镇国塔。两道影子都朝东北。'];
const hours=[...'卯辰巳午未申酉'];
const emblems=['莲纹','潮纹'];
const towers=['仁寿塔','镇国塔'];
const cx=260, cy=260, feet=[177,343], base=270;
const icon=[
  '<path d="M0 9C-9 5-11-6 0-17C11-6 9 5 0 9ZM0 9C-10 10-17 2-16-10C-11-8-8-6-6-4M0 9C10 10 17 2 16-10C11-8 8-6 6-4M-19 0Q-17 14 0 12Q17 14 19 0M-12 17Q0 14 12 17"/>',
  '<path d="M-19 6Q-9 5-4-8Q0-17 11-13Q16-11 17-5Q13-9 9-7Q3-4 8 1Q11 5 18 4M-17 10Q-4 9 0-3Q5 10 18 9M-17 15Q-6 15 0 9Q8 15 17 15M-11-4Q-16-8-12-11Q-8-13-7-8"/>'
];
const pct=n=>(n/5.2)+'%';
const point=(r,deg)=>{
  const a=deg*Math.PI/180;
  return [cx+Math.cos(a)*r,cy+Math.sin(a)*r];
};
function scales(){
  return Array.from({length:120},(_,i)=>{
    const [x,y]=point(233,i*3),[X,Y]=point(i%10===0?217:i%5===0?222:227,i*3);
    return '<path d="M'+x+' '+y+'L'+X+' '+Y+'" opacity="'+(i%5===0?1:.58)+'"/>';
  }).join('');
}
// Each rubbing has a slightly different piercing, cast from the corresponding tower.
function tip(i,hour){
  const a=hour*Math.PI/6;
  return [-Math.cos(a)*(i?73:62),-22-Math.sin(a)*(i?138:116)];
}
function readState(raw){
  const clean=(n,max,def)=>Number.isInteger(n)&&n>=0&&n<=max?n:def;
  const slots=[0,1].map(i=>clean(raw?.slots?.[i],1,-1));
  if(slots[0]===slots[1])slots[1]=-1;
  return {hour:clean(raw?.hour,6,3),slots,hint:clean(raw?.hint,3,0)};
}
function aligned(state,side){
  return state.hour===5&&state.slots[side]===side;
}
function finished(state){
  return aligned(state,0)&&aligned(state,1);
}
function place(slots,side,card){
  const here=slots[side],there=1-side;
  if(slots[there]===card)slots[there]=here;
  slots[side]=card;
}
function tower(i){
  const floors=Array.from({length:5},(_,j)=>{
    const w=23-j*2;
    return `<g transform="translate(0 ${-13-j*14})">
      <path fill="url(#cdWall)" d="M${4-w} 1h${2*w-8}v-14h-${2*w-8}Z"/>
      <path stroke="#433423" stroke-width="1.3" d="M-3-1v-5q3-7 6 0v5m-12 0v-8M9-1v-8"/>
      <path fill="url(#cdTile)" d="M${-w-4}-14q${w*.33} 5 ${w-2}-3h12q${w*.67-2} 8 ${w-2} 3l-5 5h-${2*w-2}Z"/>
    </g>`;
  }).join('');
  return `<g transform="translate(${feet[i]} ${base})" stroke="#694128" stroke-width=".95">
    <ellipse rx="33" ry="5.5" fill="#38271a" opacity=".35" stroke="none"/>
    <path d="M-29 0h58v-5h-5v-5h-4v-4h-40v4h-4v5h-5Z" fill="url(#cdWall)"/>
    <path d="M-25-5h50m-45-5h40"/>${floors}
    <path d="M-6-85l6-18 6 18zM-5-89H5m-9-4h8m-7-4h6" fill="#e2c586"/>
    <circle cy="-103" r="2.5" fill="#ffdea3"/>
  </g>`;
}
function paper(i){
  const x=feet[i];
  return `<g transform="translate(${x} ${base})">
    <rect x="-78" y="-124" width="156" height="170" rx="4" fill="#1a2321" stroke="#eac287" stroke-dasharray="5 5" opacity=".76"/>
    <g class="cd-print">
      <path fill="url(#cdPaper)" d="M-75-120l31 1 9-2 41 2 5-1 55 1 9-2-1 38 2 17-1 28 1 37-2 26 1 17-23-2-17 1-23-2-13 2-34-1-12 1-28-2 1-39-2-12 2-22-1-42 2-20Z"/>
      <path stroke="#866239" fill="none" stroke-width=".8" d="M-69-114H69V36H-69Z M-65-110H65V32H-65Z"/>
      <g class="cd-pattern" transform="translate(-48 -90) scale(.71)" fill="none" stroke="#7c3929" stroke-width="2.2"></g>
      <path d="M-73-11q11 7 21 0t21 0m54-7q10 7 21 0t21 0M-66-7q9 7 18 0t18 0m60-7q10 7 20 0t20 0" stroke="#9f7b49" fill="none"/>
      <g class="cd-hole">
        <circle r="8" fill="#182f30" stroke="#a36935" stroke-width="2"/>
        <circle r="12" stroke="#9e683e" stroke-width="1" fill="none"/>
        <path stroke="#f7d89a" d="M0-4v8M-4 0h8"/>
      </g>
    </g>
  </g>`;
}
function engraving(){
  return `<svg viewBox="0 0 520 520" aria-hidden="true">
    <defs>
      <radialGradient id="cdMetal" cx=".36" cy=".24" r=".81"><stop stop-color="#4c7062"/><stop offset=".61" stop-color="#23423c"/><stop offset="1" stop-color="#12201f"/></radialGradient>
      <linearGradient id="cdRim" x1="0" y1="0" x2=".71" y2=".92"><stop stop-color="#7f5730"/><stop offset=".22" stop-color="#ffda8e"/><stop offset=".47" stop-color="#74461c"/><stop offset=".7" stop-color="#e2b879"/><stop offset="1" stop-color="#7d552d"/></linearGradient>
      <linearGradient id="cdPaper" x2=".12" y2="1"><stop stop-color="#f8deb0"/><stop offset="1" stop-color="#b8915e"/></linearGradient>
      <linearGradient id="cdTile" x2="0" y2="1"><stop stop-color="#d6af72"/><stop offset=".35" stop-color="#4a6656"/><stop offset="1" stop-color="#132d2f"/></linearGradient>
      <linearGradient id="cdWall"><stop stop-color="#946339"/><stop offset=".45" stop-color="#ffdda0"/><stop offset="1" stop-color="#996638"/></linearGradient>
      <filter id="cdPatina"><feTurbulence type="fractalNoise" baseFrequency=".67" numOctaves="3" stitchTiles="stitch"/></filter>
      <clipPath id="cdRound"><circle cx="260" cy="260" r="246"/></clipPath>
    </defs>
    <circle cx="260" cy="260" r="247" stroke="url(#cdRim)" stroke-width="12" fill="url(#cdMetal)"/>
    <g transform="translate(260 260)" stroke="#cea362" fill="none">
      <circle r="238" stroke-width="2"/><circle r="223" stroke-width="1" opacity=".58"/>
      <circle r="181" stroke-width="1"/><circle r="178" stroke-width=".6"/>
      <path d="M-146-111Q0-182 146-111M-153-99Q0-171 153-99M-123 126Q0 61 123 126M-97 144Q0 87 97 144" opacity=".42"/>
      <path d="M0-213l-8 24 8-5 8 5z" fill="#e7bc76"/>
      <g fill="#ffe1a3">${[210,240,300,330].map(a=>'<circle cx="201" r="3.7" transform="rotate('+a+')"/>').join('')}</g>
    </g>
    <g stroke="#dfb46d" stroke-width="1.3">${scales()}</g>
    <g stroke="#d6b372" stroke-width="1" fill="none" opacity=".62">
      ${[-1,1].map(d=>`<g transform="translate(260 260) scale(${d} 1)">
        <path d="M41-173H87q22 0 5-14q-8-6-13 2q-5 8 6 8M60-167h50q16 0 12-10m-48 15h67M19-177h26l6-4h18"/>
        <path d="M0 58Q55 30 92 65T159 52M0 67Q58 38 92 72T153 65M0 77Q55 51 92 81T147 77"/>
      </g>`).join('')}
    </g>
    <text x="260" y="88" fill="#f1d8a4" font-size="20" text-anchor="middle">北</text>
    <text x="260" y="397" fill="#ffdf9d" font-size="28" class="cd-hourText" text-anchor="middle"/>
    <g class="cd-arm" transform="rotate(90 260 260)">
      <path d="M443 260h44" fill="none" stroke="#f3ca7a" opacity=".83" stroke-width="2"/>
      <path d="M438 260l11-5v10zM499 260l-10-4v8z" fill="#ffe8af"/>
    </g>
    ${paper(0)+paper(1)}
    <g class="cd-shadows">${feet.map(x=>`<g transform="translate(${x} ${base})"><g class="cd-shadow">
      <path d="M0-20L.16-16 .25-28 .32-14 .4-25 .47-12 .54-22 .61-10 .68-18 .75-8 .82-13 .89-3 1 0 .89 3 .82 13 .75 8 .68 18 .61 10 .54 22 .47 12 .4 25 .32 14 .25 28 .16 16 0 20Z" fill="#161f1e" opacity=".54"/>
      <path d="M0 0H1" stroke="#f0bf72" stroke-width="1.5" stroke-dasharray="4 3" vector-effect="non-scaling-stroke"/>
    </g><circle class="cd-point" r="4.7" fill="#ffcb6e" stroke="#71472c" stroke-width="1.5"/></g>`).join('')}</g>
    ${tower(0)+tower(1)}
    <g class="cd-reveal">
      <path fill="#efd49b" stroke="#b07a3f" stroke-width="2" d="M170 102h180l-6 15 6 15H170l6-15Z"/>
      <text x="260" y="124" font-size="20" font-weight="bold" fill="#763321" text-anchor="middle">青 溪 染 坊</text>
    </g>
    <g clip-path="url(#cdRound)" opacity=".14" pointer-events="none"><rect width="520" height="520" filter="url(#cdPatina)"/></g>
  </svg>`;
}
function buttonFace(){
  return hours.map((h,i)=>{
    const [x,y]=point(202,i*30);
    return `<button class="cd-hour" data-hour="${i}" style="left:${pct(x)};top:${pct(y)}" aria-label="${h}时">${h}</button>`;
  }).join('')+feet.map((x,i)=>`<button data-slot="${i}" class="cd-slot" style="left:${pct(x)}"><span>${i?'东':'西'} · ${towers[i]}</span></button>`).join('');
}
function page(){
  return `<div class="cd-plate">
    <div class="cd-disc">${engraving()}${buttonFace()}</div>
    <div class="cd-knob"><button data-turn="-1" aria-label="早一格">‹</button><span>拖动日轮，或点选时辰</span><button data-turn="1" aria-label="晚一格">›</button></div>
  </div>
  <div class="cd-journal">
    <div class="cd-index">卷二　·　开元寺</div>
    <button class="cd-x" aria-label="收起铜晷">×</button>
    <h2 id="cdTitle">双塔残影</h2>
    <p class="cd-intro">把两张拓片覆在塔座上，转动铜晷，让两道影尖同时落进纸孔。</p>
    <div class="cd-rubbings">${[1,0].map(i=>`<button data-paper="${i}" aria-pressed="false">
      <svg viewBox="-23 -23 46 46" aria-hidden="true">${icon[i]}</svg>
      <span><b>${emblems[i]}拓片</b><small></small><br>${rubbings[i]}</span>
    </button>`).join('')}</div>
    <div class="cd-progress" role="status"></div>
    <div class="cd-actions">
      <button class="cd-hint">看提示</button>
      <button id="dialDone">收起铜晷</button>
    </div>
  </div>`;
}
const tips=[
  '先看两张拓片各自提到的塔名。点一张拓片，再点相应塔座。',
  '莲纹覆在西侧仁寿塔，潮纹覆在东侧镇国塔。换位时可直接拖动拓片。',
  '从午往未移一格，再往申移一格。调到申时，让双影斜向东北。'
];
export function createDial({onSolve,onChange,onClose,play}={}){
  const modal=document.createElement('dialog');
  modal.id='dial';modal.setAttribute('aria-labelledby','cdTitle');modal.innerHTML=page();
  document.body.append(modal);
  const one=sel=>modal.querySelector(sel),all=sel=>Array.from(modal.querySelectorAll(sel));
  const sheets=all('.cd-print'),points=all('.cd-point'),arms=all('.cd-shadow');
  const disc=one('.cd-disc'),done=one('#dialDone'),hint=one('.cd-hint'),status=one('.cd-progress');
  const slots=all('[data-slot]'),cards=all('[data-paper]'),ticks=all('[data-hour]');
  let state=readState(),picked=-1,pointer=null,showTip=false,skipClick=false;

  function render(){
    const solved=finished(state);
    modal.classList.toggle('cd-solved',solved);
    one('.cd-hourText').textContent=hours[state.hour]+' 时';
    one('.cd-arm').setAttribute('transform','rotate('+state.hour*30+' 260 260)');
    ticks.forEach((b,i)=>b.setAttribute('aria-pressed',String(state.hour===i)));
    slots.forEach((button,i)=>{
      const item=state.slots[i],has=item!==-1;
      const [dx,dy]=tip(i,state.hour);
      const angle=Math.atan2(dy,dx)*180/Math.PI;
      arms[i].setAttribute('transform','rotate('+angle+') scale('+Math.hypot(dx,dy)+' 1)');
      points[i].setAttribute('cx',dx);points[i].setAttribute('cy',dy);
      points[i].classList.toggle('cd-lit',aligned(state,i));
      sheets[i].style.display=has?'':'none';
      if(has){
        const [x,y]=tip(item,5);
        sheets[i].querySelector('.cd-hole').setAttribute('transform','translate('+x+' '+y+')');
        const pattern=sheets[i].querySelector('.cd-pattern');
        if(pattern.dataset.item!==String(item)){pattern.innerHTML=icon[item];pattern.dataset.item=item}
      }
      button.setAttribute('aria-label',towers[i]+(has?'，已覆'+emblems[item]:'，待覆拓片'));
      button.classList.toggle('cd-full',has);
      button.classList.toggle('cd-aim',picked>=0&&item!==picked);
    });
    cards.forEach(b=>{
      const card=+b.dataset.paper,at=state.slots.indexOf(card);
      b.setAttribute('aria-pressed',String(picked===card));
      b.querySelector('small').textContent=at<0?'待覆':at?'已覆东塔':'已覆西塔';
    });
    done.textContent=solved?'记下暗记':'收起铜晷';
    hint.disabled=solved;
    hint.textContent=state.hint>0&&state.hint<3?'再看一条':'看提示';
    const count=state.slots.filter(i=>i>=0).length;
    if(solved)status.textContent='双影穿孔，海图折缝里浮出四个字。下一站，青溪染坊。';
    else if(showTip)status.textContent=tips[state.hint-1];
    else if(picked!==-1)status.textContent='已选'+emblems[picked]+'拓片。点左侧塔座覆上，点原位可取下。';
    else if(!count)status.textContent='把拓片拖到塔座，也可先点拓片再点塔。';
    else if(count===1)status.textContent='再覆一张拓片。金点是影尖，暗色圆孔是目标。';
    else if(state.hour===5)status.textContent='时辰已对，可孔位相差一线。试着把两张拓片交换。';
    else if(state.slots[0]===1)status.textContent='纹样与塔名没有对上。选一张拓片，放到另一座塔上。';
    else status.textContent='拓片已合。看金点和纸孔的距离，试着转动下方日轮。';
  }
  function changed(){
    picked=-1;showTip=false;
    play?.(finished(state)?'pickup':'foot');render();
    onChange?.(readState(state));
  }
  function setTime(i){
    if(finished(state)||i<0||i>=hours.length||state.hour===i)return;
    state.hour=i;changed();
  }
  function drop(side,card){
    if(finished(state))return;
    if(card<0||state.slots[side]===card){
      if(state.slots[side]<0){
        status.textContent='先选中一张拓片，再点这里。';return;
      }
      state.slots[side]=-1;
    }else place(state.slots,side,card);
    changed();
  }
  function cleanup(){
    pointer?.ghost?.remove();pointer=null;
    slots.forEach(b=>b.classList.remove('cd-hover'));
    disc.classList.remove('cd-drag');
  }
  function close(success=false){
    if(!modal.open)return;
    cleanup();modal.close();
    if(success===true&&finished(state))onSolve?.();else onClose?.();
  }
  function open(data){
    cleanup();picked=-1;showTip=false;skipClick=false;
    state=readState(data);render();
    if(!modal.open)modal.showModal();
    modal.scrollTop=0;
    ticks[state.hour].focus({preventScroll:true});
  }
  done.onclick=()=>close(finished(state));
  one('.cd-x').onclick=()=>close();
  modal.oncancel=e=>{e.preventDefault();close()};
  modal.onkeydown=e=>{
    e.stopPropagation();
    if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
      e.preventDefault();setTime(state.hour+(e.key==='ArrowRight'?1:-1));
    }
    if(e.code==='KeyE'&&finished(state)&&!e.repeat){e.preventDefault();close(true)}
  };
  hint.onclick=()=>{
    state.hint=state.hint%3+1;picked=-1;showTip=true;
    render();onChange?.(readState(state));
  };
  modal.addEventListener('click',e=>{
    if(skipClick&&e.detail!==0){skipClick=false;return}
    const el=e.target.closest('button');
    if(!el||finished(state))return;
    const {turn,hour,paper,slot}=el.dataset;
    if(turn!==undefined)setTime(state.hour+Number(turn));
    if(hour!==undefined)setTime(Number(hour));
    if(paper!==undefined){
      picked=picked===+paper?-1:+paper;showTip=false;render();
    }
    if(slot!==undefined)drop(+slot,picked);
  });

  function hoverSlot(e){
    const el=document.elementFromPoint(e.clientX,e.clientY)?.closest('[data-slot]');
    return slots.indexOf(el);
  }
  function pointerHour(e){
    const box=disc.getBoundingClientRect();
    const x=e.clientX-box.left-box.width*.5,y=e.clientY-box.top-box.height*.5;
    if(y<-.09*box.height||Math.hypot(x,y)<box.width*.14)return;
    setTime(Math.round(Math.atan2(Math.max(0,y),x)*6/Math.PI));
  }
  modal.onpointerdown=e=>{
    if(e.button!==0||pointer||finished(state))return;
    skipClick=false;
    const paper=e.target.closest('[data-paper]');
    const tile=e.target.closest('[data-slot]');
    const onDial=disc.contains(e.target);
    if(!paper&&!onDial)return;
    const card=paper?+paper.dataset.paper:tile?state.slots[+tile.dataset.slot]:-1;
    if(tile&&card<0)return;
    const source=paper||tile||e.target.closest('[data-hour]')||disc;
    const rect=disc.getBoundingClientRect();
    if(card<0&&e.clientY<rect.top+rect.height*.41)return;
    pointer={x:e.clientX,y:e.clientY,id:e.pointerId,card,source,dragging:false};
    source.setPointerCapture(e.pointerId);
  };
  modal.onpointermove=e=>{
    if(!pointer||pointer.id!==e.pointerId)return;
    const {card,x,y}=pointer;
    if(!pointer.dragging){
      if(Math.hypot(e.clientX-x,e.clientY-y)<5)return;
      pointer.dragging=true;disc.classList.add('cd-drag');
      if(card>=0){
        const ghost=document.createElement('div');
        ghost.className='cd-ghost';ghost.textContent=emblems[card];
        ghost.setAttribute('aria-hidden','true');modal.append(ghost);
        pointer.ghost=ghost;
      }
    }
    if(card<0){pointerHour(e);return}
    const rect=modal.getBoundingClientRect();
    pointer.ghost.style.left=(e.clientX-rect.left+modal.scrollLeft)+'px';
    pointer.ghost.style.top=(e.clientY-rect.top+modal.scrollTop)+'px';
    const target=hoverSlot(e);
    slots.forEach((slot,i)=>slot.classList.toggle('cd-hover',i===target));
  };
  modal.onpointerup=e=>{
    if(!pointer||pointer.id!==e.pointerId)return;
    const {card,dragging}=pointer;
    if(dragging){
      skipClick=true;
      const side=hoverSlot(e);
      if(card>=0&&side>=0&&state.slots[side]!==card)drop(side,card);
    }
    cleanup();
  };
  modal.onpointercancel=cleanup;
  return {modal,open,close};
}
