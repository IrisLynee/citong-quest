// The two paper views share the same architectural silhouettes. The camera
// moves west or east on the plan while its optical axis always points north.
const stations = [
  { label:'甲', x:139, y:160, offset:85, zoom:1.08 },
  { label:'乙', x:225, y:188, offset:0, zoom:1 },
  { label:'丙', x:310, y:149, offset:-93, zoom:1.13 },
];
const names = ['仁寿塔','镇国塔'];
const repeat = (n, render) => Array.from({length:n}, (_,i)=>render(i)).join('');

function tower() {
  return `<g id="twPagoda" stroke="#443d2d" stroke-width="1.45" stroke-linejoin="round">
    <path d="M-39 294v-15h6v-17h66v17h6v15Z" fill="#9f8966"/>
    <path d="M-40 285h80 M-34 270h68 M-32 274h64" stroke="#e3d1a7" stroke-width="3"/>
    ${repeat(5,i=>{
      const y=229-i*39,s=1-i*.079;
      return `<g transform="translate(0 ${y}) scale(${s} 1)">
        <path d="M-33 1h66l-2 38h-62Z" fill="#826c4c"/>
        <path d="M-21 1h41v37h-41Z" fill="#d9c49b"/>
        <path d="M-30 4h8v28h-8Z" fill="#ae9975"/>
        <path d="M-17 6v25m33 0V6M-30 35h60" stroke="#766447"/>
        ${repeat(3,j=>`<path transform="translate(${(j-1)*13} 0)" d="M-3 26V14Q0 5 3 14V26Z" fill="#4a4536"/>`)}
        <path d="M-46 -8Q-34 -3 -21 -11L0 -20 21 -11Q34 -3 46 -8L35 2H-35Z" fill="#6c6046"/>
        <path d="M-45 -7Q-32 0 0 -6Q30 -1 45 -7 M-29 -7l12 -5M-11 -8l6 -7 M7 -8l-4 -7" stroke="#d9c49a" fill="none"/>
        <path d="M-42 -5v10m84 -10v10" stroke-width="1"/>
        <path d="M-45 7l3 -4 3 4ZM39 7l3 -4 3 4Z" fill="#625037"/>
        <path d="M-33 4H33" stroke="#584932" stroke-width="4"/>
      </g>`;
    })}
    <path d="M-16 62L0 47 16 62Z" fill="#665639"/>
    <path d="M0 51V23 M-4 35h8 M-6 40h12 M-8 45H8 M-9 50H9" stroke-width="2.3"/>
    <circle cy="32" r="2.9" fill="#766046"/>
  </g>`;
}

function hall() {
  return `<g id="twHall" stroke="#503a29" stroke-linejoin="round" stroke-width="1.5">
    <path d="M-146 308v-16h8v-80h276v80h8v16Z" fill="#7c4029"/>
    <path d="M-138 217h276v9h-276zm0 68h276v14h-276z" fill="#392e20"/>
    ${repeat(7,i=>`<g transform="translate(${(i-3)*38} 0)">
      <rect x="-14" y="235" width="28" height="53" fill="${i===3?'#453125':'#bc9055'}"/>
      <path d="M-9 236v38m6-38v38m6-38v38m6-38v38M-14 241h28m-28 7h28m-28 7h28m-28 7h28m-28 7h28" stroke="#59402a"/>
      <path d="M-15 276h30v12h-30Z" fill="#6f3729"/>
    </g>`)}
    <path d="M-151 305v-9h302v9h7v9h-316v-9Z" fill="#b29a75"/>
    <path d="M-50 298h100l20 23H-70Z" fill="#dfcda3"/>
    <path d="M-52 303H52M-56 309H56M-61 315H61M-144 303h78m132 0h78" stroke="#7f6b50"/>
    <path d="M-104 211v-55h208v55Z" fill="#623c29"/>
    <path d="M-90 201v-34h180v34Z" fill="#b7824f"/>
    ${repeat(13,i=>`<path d="M${(i-6)*14} 167v32" stroke-width="4"/>`)}
    ${[ [164,136], [218,174] ].map(([y,w])=>`<g transform="translate(0 ${y})">
      <path d="M${-w} -21 Q${-w+32} -4 -86 -49 C-32 -45 32 -45 86 -49 Q${w-32} -4 ${w} -21 Q${w-7} -6 ${w-25} 0 Q0 11 ${-w+25} 0 Q${-w+7} -6 ${-w} -21Z" fill="#a24e31"/>
      ${repeat(31,i=>`<path d="M${(i-15)*5.68} -44L${(i-15)*(w-28)/15} ${-Math.abs(i-15)*.76}" stroke="#d99a5a" stroke-width="1.65"/>`)}
      <path d="M-110 -63Q-98 -43 -75 -47 Q0 -43 75 -47Q98 -43 110 -63Q98 -33 77 -39H-77Q-98 -33 -110 -63Z" fill="#574933"/>
      <path d="M${-w} -21Q${-w+8} 2 0 -4Q${w-8} 2 ${w} -21" fill="none" stroke="#dbb879" stroke-width="4"/>
      <path d="M${-w} -24Q${-w+10} 7 0 1Q${w-10} 7 ${w} -24" stroke-width="3.4" fill="none"/>
    </g>`).join('')}
    <rect x="-29" y="224" width="58" height="14" fill="#362e22" stroke="#bd9154"/>
    <path d="M-17 231h34" stroke="#d6b36f" stroke-width="3"/>
    ${repeat(6,i=>`<g transform="translate(${(i-2.5)*42} 225)"><path d="M0 0v28"/><ellipse cy="15" rx="7" ry="8" fill="#a04026"/><path d="M-3 7h6M-3 23h6" stroke="#e4bc78"/></g>`)}
  </g>`;
}

function landscape() {
  return `<defs>
    <linearGradient id="twSky" x2="0" y2="1"><stop stop-color="#e3c995"/><stop offset=".5" stop-color="#f3e4bd"/><stop offset="1" stop-color="#c2ad7e"/></linearGradient>
    <radialGradient id="twAge"><stop offset=".55" stop-color="#603211" stop-opacity="0"/><stop offset="1" stop-color="#622f12" stop-opacity=".21"/></radialGradient>
    <pattern id="twSpeck" width="143" height="97" patternUnits="userSpaceOnUse">
      ${repeat(113,i=>`<circle cx="${i*19%143}" cy="${(34*i*i+7*i)%97}" r="${.41+(i%5)*.18}" fill="${i%2?'#4d3516':'#ffffd8'}" opacity=".24"/>`)}
    </pattern>
    <clipPath id="twTear"><path d="M0 0H522l-8 13 7 3-9 9 5 8-25 25 23-14 5-11 16-5 9-15L577 0h23v340H460l-24-12-19 5-31-6-44 12H179l-16-15-29-1-21-19-24 8-23-11-12 13-23-10-7 3-24-18Z"/></clipPath>
    ${tower()}${hall()}
    <g id="twTree">
      <path d="M-4 0L-11-42-26-57-11-51-4-45 4-77 2-52 19-66 23-62 6-44 2-10 6 0Z" fill="#4e4732"/>
      ${repeat(22,i=>`<ellipse cx="${Math.sin(i*2.4)*(6+i*1.55)}" cy="${-61+Math.cos(i*2.4)*(6+i)}" rx="${14+i%4*2}" ry="${11+i%7}" fill="${['#7f8250','#606441','#484d36','#888858'][i%4]}" />`)}
    </g>
    <g id="twBackdrop">
      <rect width="600" height="340" fill="url(#twSky)"/>
      <circle cx="384" cy="73" r="38" fill="#bd5d37" opacity=".68"/>
      <g fill="none" stroke="#f2e5b9" stroke-width="4" stroke-linecap="round">
        <path d="M182 74h92m-58-8h33m125 22h93m-58-10h37M15 113h83"/>
      </g>
      <path d="M0 113L64 145 146 97 217 144 306 95 395 146 456 93 558 144 600 106V284H0Z" fill="#948b63" opacity=".4"/>
      <path d="M0 160Q86 105 198 186Q285 105 352 163Q442 209 508 139L600 111V309H0Z" fill="#7b815c" opacity=".44"/>
      <path d="M0 204L66 167 125 203 219 170 373 220 532 157 600 208V304H0Z" fill="#5e644b" opacity=".66"/>
      <path d="M210 82q8-2 13 4 3-8 12-11M249 58q6-1 9 3 2-6 9-7M228 49q6-1 9 3 2-6 9-7" fill="none" stroke="#493d2b" stroke-width="2"/>
      <path d="M0 291H600V340H0Z" fill="#c8b081"/>
      <path d="M0 308H600M0 331H600M60 340L179 298M138 340l73-42M462 340l-73-42M540 340l-119-42" fill="none" stroke="#705530" stroke-opacity=".46"/>
    </g>
    <g id="twPair">
      <use href="#twPagoda" x="93"/><use href="#twPagoda" x="507"/>
    </g>
    <g id="twForeground">
      ${[0,28,62,116,493,542,588,608].map((x,i)=>`<use href="#twTree" transform="translate(${x} ${302+i%3*6}) scale(${[1.64,1.42,.78,.66,.7,.96,1.26,1.74][i]})"/>`).join('')}
      <path d="M0 285h138v28H0m600-28H462v28h138" fill="#a35136" stroke="#503927" stroke-width="3"/>
      <path d="M0 284h143m314 0h143M0 311h145m310 0h145" stroke="#79573b" stroke-width="7"/>
      <rect width="600" height="340" fill="url(#twAge)"/>
    </g>
    <g id="twScene">
      <use href="#twBackdrop"/><use href="#twPair"/>
      <use href="#twHall" x="300"/><use href="#twForeground"/>
    </g>
    <path id="twPairEdge" d="M53 278L68 82l25-59 24 59 16 196M468 278l15-196 24-59 25 59 15 196"/>
    <path id="twHallEdge" d="M126 196q47 18 86-23l-43-27 22-45q12 22 33 17h152q21 5 33-17l22 45-43 27q39 41 86 23l-29 28H155Z"/>
  </defs>`;
}

function plan() {
  const trees=[[65,72,17],[67,112,11],[383,65,15],[366,138,13],[301,110,10],[152,105,10],[120,42,10]];
  return `<svg viewBox="0 0 450 232" class="tw-plan-art" aria-label="上北下南，西塔在左，东塔在右，主殿在中轴线上。">
    <defs>
      <pattern id="twGrid" width="17" height="17" patternUnits="userSpaceOnUse">
        <path d="M0 17V0H17" fill="none" stroke="#b08d51" stroke-width=".72" opacity=".38"/>
      </pattern>
    </defs>
    <rect width="450" height="232" fill="url(#twGrid)"/>
    <g fill="none" stroke="#9a6f47">
      <path d="M199 210H39V26H402V210H251" stroke-width="5"/>
      <path d="M199 204H46V32H395V204H251" stroke-width="1.5"/>
      <path d="M208 83V205M242 83V205M46 132H208M242 132H395" stroke-width="3" stroke="#d9be92"/>
    </g>
    <rect x="199" y="203" width="52" height="14" rx="2" fill="#9f4533"/>
    ${trees.map(([x,y,r])=>`<g transform="translate(${x} ${y})" fill="#90a278" stroke="#617e62"><circle r="${r}"/><circle cx="-7" cy="-7" r="${r*.68}" fill="#b2b889"/></g>`).join('')}
    <g stroke="#784430" stroke-width="1.4">
      <path d="M157 43H293V98H157Z" fill="#d29970"/>
      <path d="M151 35H299V88H151Z" fill="#b56143"/>
      <path d="M151 35l18 26-18 27M299 35l-18 26 18 27M169 61h112" fill="none" stroke="#f1bf80" stroke-width="2"/>
      <rect x="195" y="47" width="60" height="29" rx="2" fill="#7d3c29"/>
    </g>
    <g font-size="17" font-weight="700" text-anchor="middle" fill="#2b4a41">
      <text x="225" y="68" fill="#fff0c7">主殿</text>
      ${[111,339].map((x,i)=>`<g transform="translate(${x} 63)">
        <path d="M-24-9l15-15H9L24-9V9L9 24H-9L-24 9Z" fill="#426356" stroke="#234b3e" stroke-width="2"/>
        <path d="M-17-7l10-10H7L17-7V7L7 17H-7L-17 7Z" fill="#a2af84" stroke="#dec88e"/>
        <circle r="8" fill="#33534c"/><text y="44">${i?'东':'西'}塔</text></g>`).join('')}
      <text x="427" y="27">北</text>
      <path d="M427 33l-10 33 10-8 10 8Z" fill="#a63c28" stroke="#923522"/>
      <path d="M427 35V58L435 64Z" fill="#c68d55"/>
    </g>
    <path data-tw-arrow stroke="#a63628" stroke-width="3" stroke-linecap="round" fill="none"/>
  </svg>`;
}

export function mount(root,state,api) {
  if (!stations[state.camera]) state.camera = 0;
  state.aligned ??= false;
  state.slots ??= ['',''];
  let selected = '', won = false;
  root.innerHTML = `<div class="tw-board">
    <section class="tw-keepsake">
      <div class="tw-heading"><strong>开元寺旧照</strong><span>边注 · 拍摄者面北 ↑</span></div>
      <div class="tw-paper">
        <div class="tw-mount">
          <svg viewBox="0 0 600 340" role="img" aria-label="泛黄的旧照里，主殿居中，双塔分立两侧">
            ${landscape()}
            <g clip-path="url(#twTear)">
              <use href="#twScene"/><rect width="600" height="340" fill="url(#twSpeck)"/>
              <path d="M0 51L194 85 253 84 600 144M56 340L176 201 189 174 221 138 326 0" stroke="#fff5d8" fill="none" opacity=".36" stroke-width="1.8"/>
            </g>
          </svg>
          <div class="tw-slots">${names.map((_,i)=>`<button class="tw-slot" data-tw-slot="${i}" style="left:${i?84.5:15.5}%"></button>`).join('')}</div>
        </div>
      </div>
      <div class="tw-action"><div><b></b><p></p></div><button class="tw-check" data-tw-check></button></div>
    </section>
    <section class="tw-tools">
      <div class="tw-heading"><strong>院落图</strong><span data-tw-legend></span></div>
      <div class="tw-plan">${plan()}${stations.map(({x,y,label},i)=>`<button class="tw-camera" aria-label="${label}机位" data-tw-camera="${i}" style="left:${x/450*100}%;top:${y/232*100}%">${label}</button>`).join('')}</div>
      <div class="tw-finder"></div>
      <div class="tw-tray">
        <b>辨塔笔记</b>
        <p>西塔名仁寿，东塔名镇国。</p>
        <div>${[...names].reverse().map(name=>`<button draggable="true" class="tw-tag" data-tw-tag="${name}">${name}</button>`).join('')}</div>
      </div>
    </section>
  </div>`;
  const get = selector=>root.querySelector(selector);
  const slots = [...root.querySelectorAll('[data-tw-slot]')];
  const tags = [...root.querySelectorAll('[data-tw-tag]')];
  const cameras = [...root.querySelectorAll('[data-tw-camera]')];
  const finder = get('.tw-finder');
  const check = get('[data-tw-check]');
  function renderTags() {
    slots.forEach((button,i)=>{
      const label = state.slots[i];
      button.textContent = label || '填塔名';
      button.classList.toggle('tw-filled', !!label);
      button.setAttribute('aria-label',`${i?'右':'左'}塔，${label || '填塔名'}`);
      button.setAttribute('aria-pressed',String(!!label && label === selected));
      button.draggable = !!label;
    });
    tags.forEach(button=>{
      button.setAttribute('aria-pressed',String(button.dataset.twTag === selected));
      button.classList.toggle('tw-used',state.slots.includes(button.dataset.twTag));
    });
  }
  function render(compare=false) {
    const {x,y,zoom,offset,label} = stations[state.camera];
    const aligned = state.aligned;
    get('.tw-slots').hidden = get('.tw-tray').hidden = !aligned;
    finder.hidden = aligned;
    get('[data-tw-legend]').textContent = aligned ? `已对齐 · ${label}机位` : '轻点甲、乙、丙切换机位';
    get('[data-tw-arrow]').setAttribute('d',`M${x} ${y-15}v-26m-7 8 7-8 7 8`);
    cameras.forEach((button,i)=>{
      button.setAttribute('aria-pressed',String(i === state.camera));
      button.disabled = aligned;
    });
    get('.tw-action b').textContent = aligned ? '贰 · 补上塔名' : '壹 · 找到拍摄点';
    get('.tw-action p').textContent = aligned ? '拖动名牌，或先点名牌再点照片中的塔。' : '在院落图中选一个机位，让预览与旧照重合。';
    check.textContent = aligned ? '盖章' : '对齐旧照';
    if (aligned) return renderTags();
    // Distant towers move more slowly than the hall, so an off-axis
    // photograph shows one tower receding behind an eave.
    const projection = depth => `translate(${300+offset*depth} 295) scale(${1+(zoom-1)*depth}) translate(-300 -295)`;
    const near = projection(1), far = projection(.36);
    finder.innerHTML = `<svg viewBox="0 0 600 340" role="img" aria-label="${label}机位预览">
      <use href="#twBackdrop"/>
      <use href="#twPair" transform="${far}"/>
      <g transform="${near}"><use href="#twHall" x="300"/></g>
      <use href="#twForeground"/>
      ${compare?`<g fill="none" stroke-linejoin="round" stroke-width="4.5">
        <g stroke="#fff09d"><use href="#twPairEdge" transform="${far}"/><use href="#twHallEdge" transform="${near}"/></g>
        <g stroke="#9e3220" stroke-dasharray="11 7"><use href="#twPairEdge"/><use href="#twHallEdge"/></g>
      </g>`:''}
      <g fill="none" stroke="#fff5d0" stroke-width="3"><path d="M19 54V19H54M546 19h35v35M19 286v35h35m492 0h35v-35"/><path d="M300 149v42m-21-21h42" stroke-width="2.5"/></g>
    </svg><span>${label} · ${compare?'虚线为旧照轮廓':'机位预览'}</span>`;
  }
  function place(i) {
    if (!selected) {
      if (!state.slots[i]) return api.hint('先选一块名牌，再点照片中的塔。');
      selected = state.slots[i];
      renderTags();
      return api.hint('再点另一座塔，交换两块名牌。');
    }
    const old = state.slots.indexOf(selected);
    if (old !== -1) state.slots[old] = state.slots[i];
    state.slots[i] = selected;
    selected = '';
    api.save();
    renderTags();
    api.hint(state.slots.every(Boolean)?'塔名已补齐，点击「盖章」核验。':'给另一座塔也补上名字吧。');
  }
  function confirm() {
    if (won) return;
    if (!state.aligned) {
      if (state.camera !== 1) {
        render(true);
        return api.hint(`预览中的主殿偏${state.camera===0?'右':'左'}。沿旧照虚线比一比，换个机位再试。`,'error');
      }
      state.aligned = true;
      api.save();
      render();
      return api.hint('轮廓重合！读读辨塔笔记，按拍摄者的方向辨别东西。','ok');
    }
    if (!state.slots.every(Boolean)) return api.hint('还有塔没有名字，先把两块名牌放好。','error');
    if (state.slots[0] !== names[0] || state.slots[1] !== names[1]) {
      return api.hint('塔名放反了。面北时左手是西，依次点照片上的两块名牌即可交换。','error');
    }
    won = true;
    api.win();
  }
  cameras.forEach((button,i)=>button.onclick=()=>{
    state.camera=i;
    api.save();
    render();
    api.hint('对照主殿和两座塔的位置，选好后点击「对齐旧照」。');
  });
  tags.forEach(button=>button.onclick=()=>{
    selected = button.dataset.twTag === selected ? '' : button.dataset.twTag;
    renderTags();
    api.hint(selected?`选中了「${selected}」，点照片中的塔放下名牌。`:'选择名牌，补齐塔名。');
  });
  [...tags,...slots].forEach(button=>{
    button.ondragstart=e=>{
      selected = button.dataset.twTag || state.slots[Number(button.dataset.twSlot)];
      if (!selected) return e.preventDefault();
      e.dataTransfer.setData('text/plain',selected);
      e.dataTransfer.effectAllowed='move';
      renderTags();
    };
    button.ondragend=()=>slots.forEach(s=>s.classList.remove('tw-over'));
  });
  slots.forEach((button,i)=>{
    button.onclick=()=>place(i);
    button.ondragover=e=>{
      if (!selected) return;
      e.preventDefault();
      e.dataTransfer.dropEffect='move';
      button.classList.add('tw-over');
    };
    button.ondragleave=()=>button.classList.remove('tw-over');
    button.ondrop=e=>{
      e.preventDefault();
      button.classList.remove('tw-over');
      if (selected) place(i);
    };
  });
  check.onclick = confirm;
  render();
  api.hint(state.aligned?'旧照已经对齐。读读辨塔笔记，给两座塔补上名字。':'看看旧照里主殿的位置，再在院落图中试试三个机位。');
}
