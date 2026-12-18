// The map is an illustrated route diagram. The office stays off the cargo path.
const order = ['kiln', 'relay', 'ship', 'office'];
const sites = ['德化山麓', '泉州城厢', '石湖码头', '贸易管理'];
const cards = {
  ship: ['外港装船', '将货箱吊上海船', '<path d="M3 23h30l-6 6H9zM17 3v20M15 7 6 20h9zM20 6l9 14h-9zM4 33q3-3 7 0t7 0t7 0t7 0"/>'],
  office: ['市舶司', '掌管海外贸易事务', '<path d="M2 14q8 0 16-10 8 10 16 10l-3 3H5zM8 17v12m20-12v12M4 29h28M2 32h32M14 29v-9h8v9M16 12h4"/>'],
  kiln: ['窑口生产', '塑坯、施釉、入窑', '<path d="M3 30h30M6 30V19a12 12 0 0 1 24 0v11M11 30v-6a7 7 0 0 1 14 0v6M23 8V3h5v9M17 29q-5-2 1-8 6 7 1 8"/>'],
  relay: ['水陆转运', '接驳车马与舟楫', '<path d="M3 25h30M5 25Q18 3 31 25M10 25a8 8 0 0 1 16 0M3 13V7h27l-4-4m4 4-4 4M3 31q4-3 8 0t7 0t7 0t8 0"/>'],
};
const legs = [
  'M47 231 Q101 254 197 237',
  'M197 237 C311 212 394 270 517 237',
  'M517 237 C644 198 707 276 837 237',
  'M837 237 Q933 247 1016 222',
];
const stamp = id => `<svg aria-hidden="true" viewBox="0 0 36 36" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round">${cards[id][2]}</svg>`;
const repeat = (n, fn) => Array.from({length:n}, (_, i)=>fn(i)).join('');
const use = (id, x, y, scale=1) => `<use href="#vq-${id}" transform="translate(${x} ${y}) scale(${scale})"/>`;

function landscape() {
  const treeLine = (x, y, n, scale=1) => repeat(n, i => use('tree', x+i*18*scale, y+Math.sin(i*2.3)*5, scale*(.73+.33*Math.cos(i*3.7))));
  const houseLine = (x,y,n,s) => repeat(n,i=>use('house',x+i*55*s,y+Math.sin(i*17)*7,s*(.92+.16*Math.sin(i*4))));
  return `<svg class="voy-paint" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1080 344" preserveAspectRatio="none" role="img" aria-label="手绘海路图。山坡上炉火正旺，石桥跨过城中水道，海船停在栈桥外。">
  <defs>
    <linearGradient id="vq-sky" x2="0" y2="1">
      <stop stop-color="#b2d3c2"/><stop offset=".3" stop-color="#f9e9be"/><stop offset="1" stop-color="#f2cca0"/>
    </linearGradient>
    <linearGradient id="vq-mountain" x2="0" y2="1">
      <stop stop-color="#3a776f"/><stop offset="1" stop-color="#b2c690" stop-opacity=".22"/>
    </linearGradient>
    <linearGradient id="vq-sea" x2=".45" y2="1">
      <stop stop-color="#a0cebf"/><stop offset=".52" stop-color="#71b6ad"/><stop offset="1" stop-color="#338693"/>
    </linearGradient>
    <linearGradient id="vq-land" x2=".35" y2="1">
      <stop stop-color="#79995d"/><stop offset=".52" stop-color="#e6cc87"/><stop offset="1" stop-color="#e6c18a"/>
    </linearGradient>
    <pattern id="vq-brick" width="20" height="15" patternUnits="userSpaceOnUse">
      <rect width="20" height="15" fill="#b25d39"/><path d="M0 0h20M0 7.5h20M10 0v7.5M0 7.5V15" stroke="#713b24" opacity=".65" fill="none"/>
    </pattern>
    <pattern id="vq-wave" width="92" height="29" patternUnits="userSpaceOnUse">
      <path d="M0 20q12-4 19 0t21 0M45 7l18-1 12 1M26 24h10M3 4h7" fill="none" stroke="#fffee1" stroke-width="1.6" opacity=".54"/>
    </pattern>
    <g id="vq-house" stroke="#664128" stroke-width="1.55" stroke-linejoin="round">
      <path d="M-27 0v-30h51V0" fill="#c4774c"/><path d="M-23 0v-24h43V0" fill="#f6dba0"/>
      <path d="M-17 0v-16h11V0M6-6v-10h9v10z" fill="#543523"/><path d="M10-16v10" stroke="#ffe298"/>
      <path d="M-36-26Q-30-21-21-39 0-36 21-39 27-25 36-26 25-21-36-26Z" fill="#ad4930"/>
      <path d="M-27-43Q-24-34 0-38T27-43M-35-26Q-10-23 35-26" fill="none" stroke="#efb36f" stroke-width="3"/>
      <path d="M-26-41Q-23-37 0-38T26-41M-36-27Q-13-22 36-27" fill="none"/>
      <path d="M-18-35l-5 9m12-9-3 9m10-9-2 10m11-10 1 10m9-10 3 10" stroke="#f8b37a" opacity=".7"/>
    </g>
    <g id="vq-tree">
      <path d="M-3 0l2-31 5 31" fill="#60482c"/>
      <path d="M-5-13Q-24-14-15-28Q-19-41-5-41Q1-57 13-42Q29-38 18-27Q31-21 15-14L3-18Z" fill="#417358"/>
      <path d="M-14-24Q-19-31-14-35L-5-42Q1-55 12-42L20-37Q7-41 4-33Q-9-35-14-24" fill="#8ba053"/>
      <path d="M0-7l2-26m-1 13-9-7m9 4 13-9" stroke="#375c45" stroke-width="2"/>
      <path d="M-4-41l6-4m-12 11 5-3m13 13 6-3" stroke="#c2bc66" stroke-width="3"/>
    </g>
    <g id="vq-hills">
      <path d="M-20 117L34 93 66 54 92 38 111 49 134 34 156 49 171 44 213 72 234 63 257 67 306 100 338 80 367 97 395 121V197H-20Z" fill="url(#vq-mountain)"/>
      <path d="M-5 129Q72 74 92 38L101 70 110 58 123 90 156 51 146 86 177 71 196 108 242 83 255 108 284 124V157H-5Z" fill="#d6dba6" opacity=".29"/>
    </g>
    <g id="vq-crate" stroke="#6d4728" stroke-width="1.4">
      <path d="M0 0v-18l14-5 16 4v18L16 3Z" fill="#d69c53"/><path d="M0-18l16 4 14-5v18L16 3v-17" fill="#a36739"/><path d="M1-16 15 0M2-1l12-11m7-3V1" stroke="#ffe1a3"/>
    </g>
    <g id="vq-bird"><path d="M-10 0q7-2 10 5 6-8 13-7" fill="none" stroke="#4f6354" stroke-width="2" stroke-linecap="round"/></g>
    <g id="vq-sail" stroke="#693b24" stroke-width="1.7">
      <path d="M0 0V-127" stroke-width="4"/><path d="M0-126q17-12 33-3l-6 7 7 5q-20-4-34 4Z" fill="#a33c2a"/>
      <path d="M-20-107L46-115Q30-65 59-23L-27-14Q-10-55-20-107Z" fill="#c55936"/>
      <path d="M-13-103l51-6q-14 37 4 82l-59 6q14-32 4-82" fill="#e89657"/>
      <path d="M-19-92l62-8m-60 23 58-7m-60 21 60-6m-62 21 65-8m-67 23 72-8M0-109v93" fill="none" stroke="#773d26" stroke-width="2.1"/>
      <path d="M-20-108 0-123l47 7m-72 99L-56 0M56-24 88-1" fill="none" stroke-width="1.4"/>
    </g>
    <g id="vq-junk" stroke-linejoin="round">
      <path d="M-100 15q105 15 215-5-22 22-170 18Z" fill="#306e70" opacity=".61"/>
      ${use('sail',-37,1,.65)}${use('sail',13,0,.98)}${use('sail',77,-4,.5)}
      <g stroke="#653924" stroke-width="2">
        <path d="M-82-9v-23h38V0" fill="#b75532"/><path d="M-88-33l18-9 33 6 3 6Z" fill="#554331"/>
        <path d="M-79-22h31m-24-8v18m11-18v18" stroke="#f5c06d"/>
        <path d="M-101-19Q-20 8 116-18L87 9Q64 24-74 16Z" fill="#7e4327"/>
        <path d="M-98-15Q-12 12 111-14M-87-4Q-10 20 98-5" fill="none" stroke="#e59949" stroke-width="4"/>
        <path d="M-77 7Q-16 20 86 5" fill="none" stroke="#c75332" stroke-width="4"/>
        <circle cx="91" cy="-5" r="5" fill="#ffe7aa"/><circle cx="93" cy="-5" r="2"/>
      </g>
    </g>
    <filter id="vq-grain" x="0" y="0" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency=".62" numOctaves="3" stitchTiles="stitch"/>
    </filter>
  </defs>
  <rect width="1080" height="344" fill="url(#vq-sky)"/>
  <circle cx="669" cy="65" r="46" fill="#ffe4ab" opacity=".55"/><circle cx="669" cy="65" r="36" fill="#e79957"/>
  <g opacity=".5">${use('hills',-50,-52,1.5)}${use('hills',402,11,.88)}${use('hills',882,48,.63)}</g>
  <path d="M0 52Q42 44 84 57T173 54M214 47h131q10 0 4-5-9-4-15 4m-80 8h102M546 68h173q19-5 2-9-10 0-15 8m-51 7 82-1" stroke="#fbf3d2" fill="none" opacity=".85" stroke-width="3"/>
  ${use('hills',-22,10,.9)}${use('hills',290,33,.71)}
  ${use('bird',574,40,.92)}${use('bird',601,31,.57)}${use('bird',735,55,.8)}${use('bird',761,43,.54)}
  <defs><path id="vq-water" d="M0 181 580 151Q805 121 1080 125V344H0Z"/></defs><use href="#vq-water" fill="url(#vq-sea)"/>
  <use href="#vq-water" fill="url(#vq-wave)" style="fill:url(#vq-wave)" opacity=".7"/>
  <path d="M0 133Q44 93 153 107T277 144Q341 158 437 142T638 152L738 170 713 192Q608 176 456 199L322 241Q302 265 461 283L515 344H0Z" fill="url(#vq-land)" stroke="#f4e2b2" stroke-width="4"/>
  <path d="M514 157Q441 174 530 194T601 223Q605 240 503 254L412 238Q547 210 485 201T414 147Z" fill="#6bafa4"/>
  <path d="M314 237Q398 202 507 208" fill="none" stroke="#fff0b7" opacity=".6" stroke-width="8"/>
  <path d="M0 145Q67 120 144 167T271 191L326 222Q139 178 0 221Z" fill="#90a661"/>
  ${treeLine(-1,141,9,.9)}${treeLine(217,165,6,.7)}${treeLine(350,142,15,.78)}
  ${houseLine(359,149,8,.68)}${houseLine(565,164,5,.65)}
  <g transform="translate(478 144)">
    ${repeat(4,i=>`<g transform="translate(0 ${-i*17}) scale(${1-i*.1})"><path d="M-16 2v-20h32V2" fill="#d6b07e" stroke="#745a36"/><path d="M-6 0v-13H6V0" fill="#725236"/><path d="M-29-18Q-25-13-12-24h24q8 9 17 6-9 8-58 0" fill="#345e55" stroke="#39493c"/></g>`)}
    <path d="M-21-69Q0-73 0-93Q0-75 21-69Z" fill="#36554b"/>
  </g>
  ${use('house',416,164,1.11)}${use('house',550,155,1.23)}
  <g stroke-linejoin="round" stroke="#634326" stroke-width="1.6">
    <path d="M90 147V73h28v69" fill="url(#vq-brick)"/>
    <path d="M87 79h34v-8H86Z" fill="#753d2b"/>
    <path d="M65 142Q75 103 100 113L209 150 167 199 58 169Z" fill="url(#vq-brick)"/>
    <path d="M58 152Q61 103 101 111L211 147" stroke="#713924" stroke-width="8" fill="none"/>
    <path d="M60 148Q69 104 101 110L211 146" stroke="#e69252" stroke-width="4" fill="none"/>
    <path d="M139 195Q139 142 180 141Q222 139 224 195Z" fill="url(#vq-brick)"/>
    <path d="M153 195Q154 155 181 155Q208 155 210 195Z" fill="#743322" stroke="#e3ac6c" stroke-width="4"/>
    <path d="M164 195Q159 180 172 171L174 183Q188 173 183 162Q206 181 197 195Z" stroke="none" fill="#ff9736"/>
    <path d="M172 195Q173 186 184 181L192 195Z" fill="#fff29c" stroke="none"/>
  </g>
  <path d="M105 64Q77 41 109 32T81 4M111 66Q133 52 115 41" stroke="#fff8dc" opacity=".7" stroke-width="10" stroke-linecap="round" fill="none"/>
  ${use('tree',43,198,1.29)}${use('tree',248,161,1.06)}${use('house',293,181,.88)}
  ${use('crate',221,194,.8)}${use('crate',245,202,.7)}${use('crate',236,189,.61)}
  <g stroke="#775838" stroke-width="1.65" stroke-linejoin="round">
    <path d="M390 190Q473 141 613 179L608 195Q598 196 580 190Q544 150 520 184Q510 190 471 188Q451 166 419 193L390 202Z" fill="#e4c089"/>
    <path d="M389 187Q473 139 615 175" fill="none" stroke="#f6dfab" stroke-width="5"/>
    ${repeat(13,i=>`<path d="M${397+i*17} ${164+.00145*(i*17-116)**2}v-11"/>`)}
    <path d="M396 171Q480 129 603 159" stroke="#735537" stroke-width="2" fill="none"/>
  </g>
  ${treeLine(322,192,4,.92)}${treeLine(607,164,5,.59)}
  <g stroke="#674224" fill="#a15d36" stroke-width="2">
    ${repeat(7,i=>`<path d="M${651+i*21} 184v25h6v-25Z"/>`)}
    <path d="M639 166 776 172 799 189 641 185Z" fill="#dc9c59"/>
    ${repeat(13,i=>`<path d="M${646+i*11} ${167+i*.51}l14 17" opacity=".62"/>`)}
    <path d="M647 188h151" stroke-width="5"/>
  </g>
  ${use('crate',657,174,.9)}${use('crate',683,176,.91)}${use('crate',672,158,.9)}${use('crate',738,180,.73)}
  <g class="voy-boat">${use('junk',866,184,1.03)}</g>
  <path d="M386 190Q406 191 423 187M612 224h50M810 210q74 9 153-2M871 218h36" stroke="#fff8d6" stroke-width="2.5" fill="none" opacity=".88"/>
  <path d="M320 251Q426 264 599 271T1080 252V344H0V270L55 264Z" fill="#fff3cb" opacity=".12"/>
  <rect width="1080" height="344" filter="url(#vq-grain)" opacity=".19" style="mix-blend-mode:multiply"/>
  <g fill="none" stroke-linecap="round">
  <path d="${legs.join(' ')}" stroke="#fef2c3" stroke-width="7" opacity=".82"/>
  ${legs.map(d=>`<path class="voy-leg" d="${d}" stroke="#98452d" stroke-width="3" stroke-dasharray="7 8"/>`).join('')}
  <path class="voy-progress" stroke="#1e655c" stroke-width="4"/>
  </g>
  ${[197,517,837].map(x=>`<g transform="translate(${x} 237)"><path d="M0 8v20" stroke="#89552b" stroke-width="3"/><circle r="9" fill="#f9edbf" stroke="#8d452d" stroke-width="3"/><circle r="4" fill="#a83f25"/></g>`).join('')}
  <path d="m1003 215 20 5-12 15" stroke="#823d24" stroke-width="4" fill="none"/>
  </svg>`;
}

const bowl = `<svg viewBox="0 0 64 52" role="img" aria-label="青白瓷碗">
  <defs><linearGradient id="vq-glaze" x2=".2" y2="1">
    <stop stop-color="#fafff2"/><stop offset=".5" stop-color="#c7f4eb"/><stop offset="1" stop-color="#63aca6"/>
  </linearGradient></defs>
  <g stroke="#20544d" stroke-width="2.3" fill="url(#vq-glaze)">
    <path d="M21 34h22v9q-11 6-22 0Z"/><path d="M4 14q5 26 28 26t28-26Z"/>
    <ellipse cx="32" cy="14" rx="28" ry="8" fill="#fffbe5"/><ellipse cx="32" cy="15" rx="21" ry="4.6" fill="#9dd1c7" stroke="#85c7be" stroke-width="1"/>
    <path d="M12 24q19 9 40 0" stroke="#4a9393" fill="none" stroke-width="1.4"/>
    <path d="M11 14q4-4 20-4M18 29l7 5" stroke="#fff" fill="none" stroke-linecap="round"/>
  </g></svg>`;

function wrong(i, card) {
  if (!card) return sites[i] + '还缺一张卡，请补上后再试。';
  if (card === 'office') return '市舶司负责管理海外贸易，瓷碗不必运进衙门。试试图侧的管理栏。';
  if (i === 0) return '山里只有瓷土。先让窑火把泥坯烧成碗，再启程。';
  if (i === 1) return card === 'ship' ? '海船还在外港。山路到这里接上水道，要先换成什么来运货？' : '碗已烧好，城边有车马和小舟，该换一种运法了。';
  if (i === 2) return '已经到了石湖码头，货箱还在岸上。该让瓷碗上船了。';
  return '船在码头等候。管理海外贸易的是官署，哪张卡代表它？';
}

export function mount(root, state, api) {
  if (!Array.isArray(state.slots) || state.slots.length !== 4) state.slots = Array(4).fill(null);
  const slots = state.slots;
  let selected = null, dragging = null, playing = false, closed = false, frame, suppress = false;
  let fault = Number.isInteger(state.failed) && state.failed >= 0 && state.failed < 4 ? state.failed : -1;
  let passed = Math.max(0, fault);
  const prompt = '拖动卡片，或点选卡片再点空位。排好三站，另选一张负责贸易管理。';
  root.innerHTML = `<div class="voy-wrap">
    <div class="voy-chart">
      ${landscape()}
      ${sites.map((name,i)=>`<button type="button" class="voy-site" data-voy-slot="${i}">
        <small>${i===3?'◇ ':''}${name}${i===3?' ◇':''}</small><strong></strong>
      </button>`).join('')}
      <div class="voy-bowl">${bowl}</div>
    </div>
    <div class="voy-shelf">
      ${Object.entries(cards).map(([id,[name,desc]])=>`<button type="button" class="voy-card" data-voy-card="${id}">
        ${stamp(id)}<span><strong>${name}</strong><small>${desc}</small></span>
      </button>`).join('')}
      <div class="voy-choices">
        <button type="button" class="voy-start" data-voy-run><b>▶</b> 试运</button>
        <button type="button" class="voy-reset">收回卡片</button>
      </div>
    </div></div>`;
  const panel = root.querySelector('.voy-wrap');
  const stations = [...panel.querySelectorAll('.voy-site')];
  const hand = [...panel.querySelectorAll('.voy-card')];
  const shipBowl = panel.querySelector('.voy-bowl');
  const runBtn = panel.querySelector('[data-voy-run]');
  const resetBtn = panel.querySelector('.voy-reset');
  const paths = [...panel.querySelectorAll('.voy-leg')];
  const lengths = paths.map(p => p.getTotalLength());
  const trail = panel.querySelector('.voy-progress');

  function moveBowl(i, t) {
    const pt = paths[i].getPointAtLength(lengths[i] * t);
    shipBowl.style.left = pt.x / 10.8 + '%';
    shipBowl.style.top = pt.y / 3.44 + '%';
  }

  function draw() {
    stations.forEach((node,i)=>{
      const id = slots[i];
      const active = Boolean(id && id === selected);
      node.classList.toggle('voy-placed', !!id);
      node.classList.toggle('voy-selected', active);
      node.classList.toggle('voy-error', fault === i);
      node.classList.toggle('voy-pass', i < passed);
      node.setAttribute('aria-pressed', String(active));
      node.setAttribute('aria-label',sites[i] + '，' + (id ? cards[id][0] : '待放置'));
      node.querySelector('strong').textContent = (i < passed ? '✓ ' : fault === i ? '× ' : '') + (id ? cards[id][0] : '＋');
      node.disabled = playing;
    });
    hand.forEach(node=>{
      const id = node.dataset.voyCard;
      node.classList.toggle('voy-used', slots.includes(id));
      node.classList.toggle('voy-selected', selected === id);
      node.setAttribute('aria-pressed', String(id === selected));
      node.disabled = playing;
    });
    panel.classList.toggle('voy-playing', playing);
    runBtn.disabled = playing;
    runBtn.innerHTML = playing ? '试运中…' : '<b>▶</b> 试运';
    resetBtn.disabled = playing || !slots.some(Boolean);
    trail.setAttribute('d', legs.slice(0,Math.min(passed,3)).join(' '));
    if (!playing) moveBowl(Math.min(2, Math.max(fault, 0)), fault < 0 ? 0 : 1);
  }

  function commit(message) {
    selected = null;
    state.failed = fault = -1;
    passed = 0;
    api.save();
    draw();
    api.hint(message);
  }
  function select(id) {
    selected = selected === id ? null : id;
    draw();
    api.hint(selected ? '已选「' + cards[id][0] + '」，点一下目的地即可放置或换位。' : prompt);
  }
  function place(id, pos) {
    const old = slots.indexOf(id);
    if (old === pos) {
      selected = null;
      draw();
      api.hint(prompt);
      return;
    }
    if (old !== -1) slots[old] = slots[pos];
    slots[pos] = id;
    commit(slots.every(Boolean) ? '四张卡片均已就位。点「试运」，看看瓷碗能否顺利出海。' : '已放入「' + cards[id][0] + '」。把一张卡放到另一张上可以换位。');
  }

  function play() {
    if (playing || closed || dragging) return;
    playing = true;
    selected = null;
    fault = -1;
    passed = 0;
    draw();
    let leg = 0;
    let start = performance.now();
    const messages = ['窑火正旺，准备启程。','瓷碗已出窑，往城里去。','货物转过水道，正赶往石湖码头。','货物齐备，扬帆出海！'];
    api.hint(messages[leg]);
    function step(now) {
      if (closed) return;
      const t = Math.max(0, Math.min(1, (now-start) / [780,1110,1110,940][leg]));
      moveBowl(leg, t*t*(3-2*t));
      if (t >= 1) {
        if (leg === 3) {
          api.win();
          return;
        }
        passed = leg;
        if (slots[leg] === order[leg]) {
          passed++;
          if (passed === 3 && slots[3] === order[3]) passed++;
        }
        if (passed === leg || passed === 3) {
          playing = false;
          state.failed = fault = passed;
          api.save();
          draw();
          api.hint(wrong(fault, slots[fault]), 'error');
          return;
        }
        leg++;
        start = now;
        draw();
        api.hint(messages[leg], 'ok');
      }
      frame = requestAnimationFrame(step);
    }
    frame = requestAnimationFrame(step);
  }

  panel.addEventListener('click', e=>{
    if (playing || closed || (suppress && e.detail)) return;
    const btn = e.target.closest('button');
    if (!btn) return;
    if (btn === runBtn) play();
    else if (btn === resetBtn) {
      slots.fill(null);
      commit(prompt);
    } else if (btn.dataset.voyCard) select(btn.dataset.voyCard);
    else if (btn.hasAttribute('data-voy-slot')) {
      const pos = +btn.dataset.voySlot;
      if (selected) place(selected, pos);
      else if (slots[pos]) select(slots[pos]);
      else api.hint('先从下方选一张卡片，再点这里。');
    }
  });
  // Capture on the originating button so a short tap remains a normal click.
  panel.addEventListener('pointerdown',e=>{
    if (!e.isPrimary || e.button !== 0 || playing || dragging) return;
    suppress = false;
    const btn = e.target.closest('.voy-card,.voy-site');
    if (!btn) return;
    const id = btn.dataset.voyCard || slots[+btn.dataset.voySlot];
    if (!id) return;
    btn.setPointerCapture(e.pointerId);
    dragging = {id, x:e.clientX, y:e.clientY, pointer:e.pointerId};
  });
  function under(e) {
    const node = document.elementFromPoint(e.clientX,e.clientY)?.closest('[data-voy-slot]');
    return stations.includes(node) ? node : null;
  }
  panel.addEventListener('pointermove',e=>{
    if (!dragging || dragging.pointer !== e.pointerId) return;
    if (!dragging.ghost) {
      if (Math.hypot(dragging.x-e.clientX,dragging.y-e.clientY) < 6) return;
      suppress = true;
      dragging.ghost = document.createElement('div');
      dragging.ghost.className = 'voy-ghost';
      dragging.ghost.textContent = cards[dragging.id][0];
      panel.append(dragging.ghost);
    }
    const rect = panel.getBoundingClientRect();
    dragging.ghost.style.left = e.clientX - rect.left + 'px';
    dragging.ghost.style.top = e.clientY - rect.top + 'px';
    const node = under(e);
    stations.forEach(el => el.classList.toggle('voy-hover',el === node));
  });
  function finishDrag(e) {
    if (!dragging || dragging.pointer !== e.pointerId) return;
    if (dragging.ghost) {
      dragging.ghost.remove();
      stations.forEach(el=>el.classList.remove('voy-hover'));
      const target = e.type === 'pointerup' && under(e);
      if (target) place(dragging.id, +target.dataset.voySlot);
    }
    dragging = null;
  }
  for (const kind of ['pointerup','pointercancel','lostpointercapture']) panel.addEventListener(kind,finishDrag);
  draw();
  if (fault >= 0) api.hint(wrong(fault,slots[fault]),'error');
  else api.hint(slots.every(Boolean) ? '四张卡已摆好，点「试运」让瓷碗出发。' : prompt);
  return () => {
    closed = true;
    cancelAnimationFrame(frame);
    panel.remove();
  };
}
