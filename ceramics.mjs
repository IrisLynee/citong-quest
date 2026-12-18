// The lot numbers belong to this fictitious consignment. The foot and the
// profile are independent visual clues, painted at a common scale.
const lots = [
  {mark:'甲', rim:129, lip:94, depth:21, foot:54, heel:8, curve:0, flat:true,
   note:'甲的底面平展，没有凸起的一圈足墙。',
   mismatch:'甲是浅盘。釉色相近，但器腹太浅，底下也没有圈足。'},
  {mark:'乙', rim:119, lip:51, depth:26, foot:38, heel:13, curve:1, white:true,
   note:'乙的足墙围成一圈，内侧的釉面像温润的象牙。',
   mismatch:'乙的器形与圈足都合适。看碗口的积釉，这件偏乳白，货签要的是泛青的釉色。'},
  {mark:'丙', rim:119, lip:51, depth:26, foot:38, heel:13, curve:1,
   note:'丙的底心内凹，外围有一圈突起的素胎。',
   mismatch:''},
  {mark:'丁', rim:81, lip:55, depth:21, foot:28, heel:16, curve:2,
   note:'丁的足墙细而高，翻回正面再看看口沿宽度。',
   mismatch:'丁是小盏。它也有圈足，但口径比验货垫上的敞口碗窄了许多。'},
];
let sequence=0;
const celadon=['#f3ffef','#d5f2e8','#99d8d1','#76b6b4','#467f84','#325c66'];
const ivory=['#fffef6','#fff8e3','#f6e8ca','#e2ceac','#af9476','#8b7059'];

function profile(lot) {
  const {rim:r,lip:y,depth,foot:f,heel,curve}=lot;
  const b=159-heel;
  const [w,h,v]=[[.81,.63,.54],[.92,.49,.83],[.96,.24,.92]][curve];
  const left=`M${150-r} ${y} C${150-r*w} ${y+(b-y)*h} ${150-f-21} ${y+(b-y)*v} ${150-f} ${b-3}`;
  const right=`C${150+f+21} ${y+(b-y)*v} ${150+r*w} ${y+(b-y)*h} ${150+r} ${y}`;
  const foot=`L${150-f} 155 Q150 168 ${150+f} 155 L${150+f} ${b-3}`;
  const bottom=`Q150 ${b+8} ${150+f} ${b-3}`;
  const arc=`A${r} ${depth} 0 0 0 ${150-r} ${y}`;
  return {b,body:left+' '+bottom+' '+right+' Z',edge:left+' '+foot+' '+right+' '+arc+' Z'};
}

function paintDefs(id,colors) {
  const [shine,light,base,shade,deep,ink]=colors;
  const stops=entries=>entries.map(([at,c])=>`<stop offset="${at}%" stop-color="${c}"/>`).join('');
  return `<defs>
    <linearGradient id="${id}outer" x2="1" y2=".18">${stops([[0,shade],[9,light],[21,shine],[35,light],[62,base],[85,shade],[96,deep],[100,base]])}</linearGradient>
    <linearGradient id="${id}wall" x1=".2" y1="0" x2=".4" y2="1"><stop stop-color="${light}" stop-opacity=".1"/><stop offset=".53" stop-color="${base}" stop-opacity=".08"/><stop offset="1" stop-color="${ink}" stop-opacity=".57"/></linearGradient>
    <radialGradient id="${id}inner" cx=".67" cy=".8" r=".85">${stops([[0,shine],[37,light],[70,shade],[95,deep],[100,shade]])}</radialGradient>
    <radialGradient id="${id}base" cx=".39" cy=".29" r=".73">${stops([[0,shine],[46,light],[75,base],[93,shade],[100,deep]])}</radialGradient>
    <linearGradient id="${id}bisque" x2=".4" y2="1">${stops([[0,'#ffe9bd'],[39,'#ecd3ac'],[80,'#cba578'],[100,'#ad8258']])}</linearGradient>
  </defs>`;
}

function side(lot,id,colors) {
  const {rim:r,lip:y,depth:d,foot:f,curve}=lot;
  const [shine,,base,shade,deep,ink]=colors;
  const {body,b}=profile(lot);
  const left=150-r,right=150+r;
  const petals=Array.from({length:13},(_,i)=>{
    const t=(i-6)/6.9;
    const x=150+t*(r-6), x2=150+t*(f+4);
    const tip=y+Math.sqrt(1-t*t)*d+13;
    const half=(1-.52*Math.abs(t))*(curve===2?7:10);
    return `M${x2} ${b} Q${x-half*1.7} ${tip+18} ${x} ${tip} Q${x+half*1.7} ${tip+18} ${x2} ${b}`;
  }).join(' ');
  const score=`M${left} ${y+7} A${r} ${d} 0 0 0 ${right} ${y+7}`;
  return `<clipPath id="${id}shape"><path d="${body}"/></clipPath>
    <g stroke-linejoin="round">
      <path d="M${150-f+1} ${b-6}h${2*f-2}l1 ${159-b+2}Q150 168 ${150-f} 155Z" fill="url(#${id}bisque)" stroke="#8c6848" stroke-width="1.4"/>
      <path d="M${150-f} ${b-6}H${150+f}V153Q150 164 ${150-f} 153Z" fill="url(#${id}outer)" stroke="${deep}"/>
      <path d="M${150-f} ${b-2}Q150 ${b+10} ${150+f} ${b-2}" stroke="${ink}" stroke-width="5" opacity=".62" fill="none"/>
      <path d="${body}" fill="url(#${id}outer)" stroke="${ink}" stroke-width="2"/>
      <g clip-path="url(#${id}shape)">
        <path d="${body}" fill="url(#${id}wall)"/>
        <g fill="none">
          <path d="${score}" stroke="${deep}" stroke-width="2" opacity=".55"/>
          <path d="${score}" stroke="${shine}" stroke-width="1.6" opacity=".75" transform="translate(0,2)"/>
          ${curve?`<path d="${petals}" stroke="${deep}" opacity=".27" stroke-width="1.5"/>
          <path d="${petals}" stroke="${shine}" opacity=".51" stroke-width="1.5" transform="translate(0,-1.8)"/>`:''}
        </g>
        <path d="M${left+17} ${y} Q${left+17} ${y+29} ${left+65} ${b-6} Q${left+40} ${y+28} ${left+44} ${y}Z" fill="white" opacity=".32"/>
      </g>
      <ellipse cx="150" cy="${y}" rx="${r}" ry="${d}" fill="${base}" stroke="${ink}" stroke-width="1.8"/>
      <ellipse cx="150" cy="${y-1}" rx="${r-3}" ry="${d-2.6}" fill="url(#${id}inner)" stroke="${shine}" stroke-width="3.4"/>
      <ellipse cx="150" cy="${y+1}" rx="${r-6}" ry="${d-5}" fill="none" stroke="${shade}" opacity=".65"/>
      <path d="M${left+19} ${y-5} Q${left+34} ${y-d+2} 155 ${y-d+5} Q${left+46} ${y-d+9} ${left+19} ${y-5}" fill="#fff" opacity=".64"/>
      <path d="M${right-64} ${y+d-5} Q${right-34} ${y+d-6} ${right-13} ${y+7}" fill="none" stroke="white" opacity=".83" stroke-linecap="round" stroke-width="3.1"/>
    </g>`;
}

function underside(lot,id,colors) {
  const [shine,light,,shade,deep,ink]=colors;
  const r=lot.curve===2?64:81, f=r*lot.foot/lot.rim+4;
  const circle=(radius,fill,stroke,sw=1)=>`<circle r="${radius}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`;
  const carving=Array.from({length:22},(_,j)=>
    `<path transform="rotate(${j*360/22})" d="M0 ${-f-4} Q-18 ${-r+31} 0 ${-r+11} Q18 ${-r+31} 0 ${-f-4}" stroke="${shade}" fill="none" opacity=".46"/>`).join('');
  return `<g transform="translate(150 87)">
    ${circle(r,`url(#${id}base)`,ink,1.6)}
    ${circle(r-3,'none',shine,2)}
    ${circle(r-7,'none',shade)}
    ${lot.flat?'':carving}
    <path d="M${-r+29} ${-r*.63} A${r-12} ${r-12} 0 0 1 ${r*.32} ${-r+16}" stroke="white" stroke-width="5" opacity=".66" stroke-linecap="round" fill="none"/>
    <g transform="translate(2 3)" opacity=".44">${circle(f+4,deep,'none')}</g>
    ${circle(f+3,`url(#${id}outer)`,deep)}
    ${circle(f,`url(#${id}bisque)`,'#ab845c',1.1)}
    ${circle(f-2,'none','#fff0ce')}
    ${lot.flat?`<path d="M-18 -7q18-4 37 0m-47 6q27 4 55 0m-38 11q13 2 24 0" stroke="#b5946f" fill="none"/>`:
      circle(f-8,`url(#${id}inner)`,ink,1.9)+circle(f-11,'none',light)}
  </g>`;
}

function illustration(lot,flipped=false) {
  const id='cqlot'+(++sequence);
  const colors=lot.white?ivory:celadon;
  return `<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" viewBox="0 0 300 180" focusable="false">
    ${paintDefs(id,colors)}
    ${flipped?underside(lot,id,colors):side(lot,id,colors)}
  </svg>`;
}

export function ceramicIllustration() {
  return illustration(lots[2]);
}

const turnIcon=`<svg width="20" height="16" viewBox="0 0 24 20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">
   <path d="M4 11C-3 4 13 2 19 6l2 2m0-5v5h-5M20 10C27 17 11 19 5 15l-2-2m0 5v-5h5"/>
</svg>`;

function matStencil() {
  const lot=lots[2];
  return `<svg aria-hidden="true" viewBox="0 0 300 180" class="cq-stencil">
    <g fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="5 4" stroke-linejoin="round">
      <path d="${profile(lot).edge}"/>
      <path d="M31 51A119 26 0 0 0 269 51"/>
    </g>
  </svg>`;
}

const guide='轻点器物翻面，再点验货垫放入。也可直接拖到垫上。';

export function mount(root,state,api) {
  state.faces=lots.map((_,i)=>!!state.faces?.[i]);
  if(!lots[state.pick]) state.pick=null;
  if(!lots[state.placed]) state.placed=null;
  root.innerHTML=`<section class="cq-room" aria-label="瓷器验货桌">
    <div class="cq-table">
       ${lots.map((lot,i)=>`<button type="button" class="cq-candidate" data-cq-item="${i}">
         <span class="cq-vessel"></span>
         <span class="cq-tag"><b>${lot.mark}</b>${turnIcon}<span></span></span>
       </button>`).join('')}
    </div>
    <div class="cq-work">
      <div class="cq-slip">
        <span class="cq-seal">货签</span>
        <div><small>挑担小贩　·　德化窑货</small><strong>青白釉，敞口碗，底有圈足</strong></div>
      </div>
      <button class="cq-mat" type="button" data-cq-pad>
        <span class="cq-mat-title"></span>
        <span class="cq-test"><span class="cq-copy"></span>${matStencil()}</span>
        <span class="cq-prompt"></span>
      </button>
      <button class="cq-verify" type="button" data-cq-check>核对货签</button>
    </div>
  </section>`;
  const room=root.querySelector('.cq-room');
  const choices=[...room.querySelectorAll('[data-cq-item]')];
  const mat=room.querySelector('[data-cq-pad]');
  const check=room.querySelector('[data-cq-check]');
  const active=()=>state.pick!==null && state.pick!==state.placed;
  function show() {
    for(const [i,button] of choices.entries()) {
      const face=state.faces[i];
      if(button.dataset.face!==String(face)) {
        button.dataset.face=String(face);
        button.querySelector('.cq-vessel').innerHTML=illustration(lots[i],face);
        button.querySelector('.cq-tag span').textContent=face?'看正面':'看底足';
      }
      button.setAttribute('aria-label',lots[i].mark+'号，'+(face?'底面，点击看正面':'正面，点击看底足'));
      button.setAttribute('aria-pressed',String(i===state.pick));
    }
    const index=state.placed;
    const copy=mat.querySelector('.cq-copy');
    const current=lots[index], pick=lots[state.pick];
    const back=state.faces[index];
    mat.querySelector('.cq-mat-title').textContent=current?`验货垫 · ${current.mark}号${back?'底面':'正面'}`:'验货垫';
    mat.querySelector('.cq-prompt').textContent=active()?`点击放入${pick.mark}号`:current?'轻点翻面 · 可对照口沿与底足':'将器物拖入虚线轮廓';
    mat.classList.toggle('cq-pending',active());
    mat.classList.toggle('cq-inverted',!!back);
    copy.innerHTML=current?illustration(current,back):'';
    check.disabled=!current || active();
  }
  function update(message,type) {
    show();
    api.save();
    api.hint(message,type);
  }
  function place(index) {
    state.placed=state.pick=index;
    update(state.faces[index]?lots[index].note:'用虚线比对器形，轻点垫上的器物可翻面看底足。');
  }
  function flip(i) {
    state.faces[i]=!state.faces[i];
    state.pick=i;
    update(state.faces[i]?lots[i].note:active()?'点一下验货垫，把器物放上去比一比。':'虚线是货签所需的碗形。留意釉色和开口宽度。');
  }
  let drag=null;
  let consumed=false;
  function cancel() {
    if(!drag) return;
    if(drag.origin.hasPointerCapture(drag.pointer)) drag.origin.releasePointerCapture(drag.pointer);
    drag.ghost?.remove();
    drag=null;
    mat.classList.remove('cq-over');
  }
  function overMat(event) {
    const r=mat.getBoundingClientRect();
    return event.clientX>=r.left && event.clientX<=r.right && event.clientY>=r.top && event.clientY<=r.bottom;
  }
  choices.forEach((button,i)=>{
    button.onpointerdown=e=>{
      if(e.button!==0 || !e.isPrimary) return;
      cancel();
      consumed=false;
      drag={x:e.clientX,y:e.clientY,origin:button,pointer:e.pointerId};
      button.setPointerCapture(e.pointerId);
    };
    button.onpointermove=e=>{
      if(!drag || e.pointerId!==drag.pointer) return;
      if(!drag.ghost && Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<5) return;
      if(!drag.ghost) {
        const ghost=document.createElement('div');
        ghost.className='cq-ghost';
        ghost.innerHTML=illustration(lots[i],state.faces[i]);
        // A modal dialog sits above the document, including fixed body children.
        (room.closest('dialog') || document.body).appendChild(ghost);
        drag.ghost=ghost;
        consumed=true;
      }
      drag.ghost.style.left=e.clientX+'px';
      drag.ghost.style.top=e.clientY+'px';
      mat.classList.toggle('cq-over',overMat(e));
    };
    button.onpointerup=e=>{
      if(!drag||drag.pointer!==e.pointerId) return;
      const dropped=drag.ghost && overMat(e);
      cancel();
      if(dropped) place(i);
    };
    button.onpointercancel=button.onlostpointercapture=cancel;
    button.onclick=e=>{
      if(e.detail===0 || !consumed) flip(i);
      consumed=false;
    };
  });
  mat.onclick=()=>{
    if(active()) place(state.pick);
    else if(lots[state.placed]) flip(state.placed);
    else api.hint(guide);
  };
  check.onclick=()=>{
    const lot=lots[state.placed];
    if(!lot || active()) return;
    if(lot.mismatch) {
      mat.classList.remove('cq-miss');
      void mat.offsetWidth;
      mat.classList.add('cq-miss');
      api.hint(lot.mismatch,'error');
    } else {
      check.disabled=true;
      api.win();
    }
  };
  show();
  api.hint(guide);
  return cancel;
}
