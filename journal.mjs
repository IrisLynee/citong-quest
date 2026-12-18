import { ceramicIllustration } from './ceramics.mjs';

const entries=[
  ['双塔','辨双塔','面向北方时，左手是西。开元寺西塔名仁寿，东塔名镇国。','在旧照里认出两座塔。'],
  ['瓷碗','验瓷碗','德化窑青白瓷碗，敞口，底有圈足。','从四件器物中找出货签上的碗。'],
  ['海路','拼海路','瓷碗出窑后，经水陆转运到外港装船。宋元泉州的市舶司负责管理海外贸易。','把瓷碗从窑场送上海船。'],
];

// A woodcut of the two pagodas, swallows' tails and a junk under sail.
function waterfront() {
  const tower=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M-2 0 0-20 2 0 10 8H-10Z"/>
    ${[0,1,2,3,4].map(i=>`<g transform="translate(0 ${i*16}) scale(${1+.105*i} 1)">
      <path d="M-11 9H11V25H-11ZM-17 6Q-9 8 0 0Q9 8 17 6L12 11H-12Z"/>
      <path fill="#eac982" d="M-1.6 20v-5q1.6-4 3.2 0v5zM-9 14h2v5h-2zM7 14h2v5H7z"/>
    </g>`).join('')}</g>`;
  return `<svg viewBox="0 0 440 250" aria-hidden="true" class="q-print">
    <defs>
      <linearGradient id="q-sea" x2="0" y2="1"><stop stop-color="#609480"/><stop offset="1" stop-color="#164942"/></linearGradient>
      <linearGradient id="q-sun" x2="0" y2="1"><stop stop-color="#ec975c"/><stop offset="1" stop-color="#faecaf"/></linearGradient>
    </defs>
    <circle cx="286" cy="97" r="61" fill="url(#q-sun)"/>
    <path fill="#edd9a3" d="M225 64h83l-22 3h-70zm98 23h82l-17 2h-75zM44 93h141l-31 3H18z"/>
    <path fill="#abc0a0" d="M0 93Q53 60 122 125L176 96Q196 90 219 122L242 112Q281 141 345 105L366 109Q405 70 440 78V190H0Z"/>
    <path fill="#70988a" d="M0 129Q76 83 158 143Q224 116 264 150Q309 131 351 139Q408 91 440 102V196H0Z"/>
    <g fill="#315e53">${tower(75,52,1.15)}${tower(183,81,.84)}
      <path d="M3 183v-28l22-9 14 8 23-7 14 8h17v-17h-9l15-17-4-9q11 12 36 12t37-12l-4 9 15 17h-10v20l32-9 38 13 10 19Z"/>
      <path stroke="#e3c286" stroke-width="3" d="M94 140h74m-61 6v14m11-14v14m27-14v14m11-14v14"/>
    </g>
    <path fill="url(#q-sea)" d="M0 161Q98 151 198 168Q348 179 440 147V250H0Z"/>
    <g fill="none" stroke="#eedca0" stroke-width="1.7" opacity=".62">
      ${Array.from({length:25},(_,i)=>`<path d="M${i*73%382} ${178+(i*13)%68}q13 -2 32 0t24 0"/>`).join('')}
    </g>
    <g fill="#263f37" stroke="#263f37" stroke-linejoin="round">
      <path d="M250 175q47 14 127-2l-18 21h-83zM264 172v-12h21v15z"/>
      <path stroke-width="3" d="M314 185V66M273 183v-72M348 180v-70"/>
      <path fill="#b65232" d="M314 70l-30 10 30 2zM289 95l33-14q24 29 13 73l-47 8q9-31 1-67ZM253 122l24-9q10 15 4 40l-29 3q8-22 1-34Z"/>
      <path stroke="#edb866" stroke-width="2" d="M292 105l36-12m-34 25 39-12m-39 24 43-10m-44 24 44-9m-80-4 23-7m-23 17 24-5m-25 13 25-4"/>
      <path fill="#edd49a" d="M349 116l21 42-19 5Z"/>
      <path fill="none" stroke-width="2" d="M172 36q10-2 14 5 6-9 14-9m6 18q6-1 9 4 5-7 11-7M371 42q7-4 12 3 4-9 12-9"/>
    </g>
    <path stroke="#e3c88a" fill="none" stroke-width="2" d="M201 192q45 7 66 0m-91 7q59 11 150 0m-65 10h40"/>
  </svg>`;
}

export function journal(stage, mode) {
  const earned=Math.min(3,Math.max(0,stage-1));
  const receipt=mode==='win';
  const action=mode==='collect'?'领取展签':mode==='return'?'交签点灯':mode==='confirm'?'确认重新开始':receipt?'继续寻迹':mode==='complete'?'回到街上':'继续探索';
  const title=mode==='confirm'?'重新开始这段旅程？':receipt?'已盖上「'+entries[earned-1][0]+'」印':stage===5?'一只碗，已扬帆出海':stage===4?'三印齐，归还展签':stage===0?'一只碗的出海路':'我的寻迹手记';
  const detail=mode==='confirm'?'当前的展签和三关摆放记录会清空。':stage===5?'街灯已亮。你认出了开元寺双塔，验过一只德化青白瓷碗，又把它送上了远航的船。':stage===0?'一只德化瓷碗要从泉州出海。请替它集齐三枚印记，再回来点灯。':stage===4?'瓷碗已运抵外港，海船即将启航。把这张展签送回出发的地方吧。':earned?'新线索已经记下。跟随指南针，去找下一枚印记。':'先找一张旧照，看看镜头里的两座塔。';
  return `<article class="q-journal">
    <div class="q-cover">
      <span>泉 州　·　古 城 手 记</span>
      <strong>刺桐寻迹</strong><p>一只碗的出海路</p>
      ${waterfront()}
    </div>
    <section class="q-sheet">
      <div class="q-counter"><span>${stage===0?'空白展签':stage===5?'展签已交还':'我的展签'}</span><span>${earned} / 3 枚印记</span></div>
      <h3>${title}</h3><p>${detail}</p>
      <div class="q-entries">${entries.map(([seal,name,note,task],i)=>`<div class="q-entry ${i<earned?'earned':''} ${receipt && earned===i+1?'fresh':''}">
        <span class="q-stamp">${i<earned?seal:['壹','贰','叁'][i]}</span>
        <div><strong>${name}</strong><p>${i<earned?note:task}</p></div>
        ${i===1 && earned>=2?'<div class="q-bowl">'+ceramicIllustration()+'</div>':''}
      </div>`).join('')}</div>
      <div class="q-actions">
        ${stage===5?'<button type="button" id="q-restart">'+(mode==='confirm'?'取消':'再玩一局')+'</button>':''}
        <button type="button" id="q-action">${action}　›</button>
      </div>
    </section>
  </article>`;
}
