import * as THREE from 'three';
import { intersects } from './navigation.mjs';

// The six speakers are fictional residents. Their hints follow the current
// exhibition label, while their personal stories can be heard in any order.
const people={
  D01:{
    name:'阿泉',role:'挑担小贩',mark:'担',
    hello:'当心，蒸笼刚揭盖！你也来看那担瓷器？我得赶在点灯前把货验完。',
    topics:[
      ['你挑的担子这么沉？','这头装盘，那头装碗。中间隔一层稻草，走得再快也听不见瓷器碰响。听见响，我就得停喽！'],
      ['怎么认出青白釉？','把碗迎着天光慢慢转。看看口沿，再看釉积得厚的地方，有没有一汪淡淡的青？别只看碗肚的花。'],
    ],
    clue:'货签在我这儿。点「道别」后，到摊前按 E 验货。翻个底，摸摸看有没有一圈凸起的足。'
  },
  D02:{
    name:'阿绣',role:'撑伞的绣娘',mark:'绣',
    hello:'我在给一方帕子绣泉州，屋脊绣好了，可这两座塔……你说该把哪一座绣在左边？',
    topics:[
      ['让我看看你的帕子。','你瞧，这一针挑起的两头是燕尾脊。我想让走远的人打开帕子，就像又站在自家屋檐下。'],
      ['你在等谁？','一位去码头送货的朋友。我们说好了，街灯一亮就在钟楼下碰面。你回来的时候，也许就能见到他了。'],
    ],
    clue:'旧照是面朝北拍的。我绣花样也要先辨方向，左手西，右手东。穿过红墙中间的门再试试。'
  },
  D03:{
    name:'阿海',role:'码头送货人',mark:'舟',
    hello:'走了一天水路，脚下明明是石板，我还觉得船在摇。要不要听听一只碗是怎么下海的？',
    topics:[
      ['碗也得换船吗？','山里的窑口可停不下大海船。得先有人接货，把货送到水边，等到了外港才能装上海船。'],
      ['市舶司也收瓷碗？','那是掌管海上贸易的官署。画运货图时，把它记在图旁就好，别让我白挑着瓷碗绕一圈呀！'],
    ],
    clue:'展桌在东街骑楼的拱门下。海图上的石湖码头是外港，船还在等你这一箱货呢。'
  },
  D04:{
    name:'小满',role:'北街的孩子',mark:'风',
    hello:'嘘，我在数屋顶上的燕尾。跑到下个路口一回头，刚才数过的又认不出来了！',
    topics:[
      ['你最喜欢哪盏灯？','饼铺檐下最右边那盏！它一亮，我就知道该回家吃饭了。今晚你来点灯吗？'],
      ['教我认路吧。','我先记最高的塔和白钟楼，再记路边的树。绕到看不见塔的地方，就按 C 看金箭头。'],
    ],
    clue:'我刚跑过钟楼！集满三个印就回去吧，我还等着看那串红灯笼一起亮呢。'
  },
  D05:{
    name:'林先生',role:'院中绘图人',mark:'塔',
    hello:'在这儿站一会儿。往左挪几步，再看大殿的屋脊，塔是不是像跟着你走了？',
    topics:[
      ['旧照是在哪里拍的？','退到能看见两座塔的地方，让主殿落在照片正中。先对屋脊，再看两边露出来的塔身。'],
      ['两座塔各叫什么？','西塔仁寿，东塔镇国。记住了名字，还得想想拍照时面向哪一边。'],
    ],
    clue:'进门后先别急着往大殿走。站在牌坊和香炉之间，按 E 展开旧照。'
  },
  D06:{
    name:'玉兰婶',role:'南街卖菜人',mark:'菜',
    hello:'我给阿泉送菜去。他摊子旁摆了好些瓷碗，日头一下山，那釉色就跟淡青的天一样。',
    topics:[
      ['盏和碗怎么分？','单看釉色可分不出这批货。把盏和碗挨着摆，口小的是盏，敞开了口的才是货签上的碗。'],
      ['那些碗从哪里来？','从德化山里来。打窑口出来，一双双手接着送。等到了码头，最盼的就是开箱时一件都没碎。'],
    ],
    clue:'去西边找阿泉，他那把大伞下有个小吃摊。见着他，替我捎句话，货签可别让风吹走了。'
  },
};
const routeHints=[
  ['我该从哪儿开始？','先找南街东头的白钟楼。到它朝街的一面领一张空白展签，按 C 可以打开指南针。'],
  ['哪里能看到双塔？','从南街中间的巷子往北走，穿过红墙的门楼，进院就能对照旧照片。'],
  ['我去哪儿验瓷？','沿南街往西去，在街角的大伞旁找挑担的小贩。他手里有张货签。'],
  ['谁有出海的地图？','东街骑楼下有张铺着卷轴的展桌。把验好的碗带过去，试试能不能一路送上船。'],
  ['集齐三枚印了，接下来呢？','回到领展签的白钟楼前，按 E 交签点灯。别急着走，看看沿街的灯笼。'],
  ['你也看见灯亮了吗？','当然！今天的船已经起航了。再走一圈吧，灯下看这条老街，又是另一番光景。'],
];
const localGuide=[null,'D05','D01','D03','D04',null];
const endings={
  D01:'听见了吗？卸下空担子，脚步都轻了。来，留给你的甜糕还热着！',
  D02:'我把最后一针绣在钟楼下。你看，小小一粒金线，就是你点亮的灯。',
  D03:'船已经走远了。你送来的那只碗，明天一早就能看见海上的日出了。',
  D04:'我没数错！最右边的灯先亮，接下来一盏接一盏。今晚我跑得还没灯火快！',
  D05:'旧照上的两座塔总算有了名字。改天，我想再画一幅灯火里的泉州。',
  D06:'这一篮瓷碗平平安安上了船。等下趟船回来，我就能听见远方的消息了。',
};

export function createDialogue(npcs,obstacles,player,quest,release) {
  const $=id=>document.getElementById(id);
  const panel=$('conversation'), talk=$('talk'), options=$('responses');
  const camera=new THREE.PerspectiveCamera(49,1,.04,270);
  const eye=new THREE.Vector3(), offset=new THREE.Vector3();
  let nearby=null, speaker=null;
  function accessible(person){
    const dx=person.x-player.x, dz=person.z-player.z;
    const n=Math.ceil(Math.hypot(dx,dz)/.18);
    for(let i=1;i<n;i++){
      if (intersects(player.x+dx*i/n,player.z+dz*i/n,.09,obstacles)) return false;
    }
    return true;
  }
  function scan(){
    if (speaker || quest.paused || quest.cinematic) { talk.hidden=true; return; }
    let distance=3.85, candidate=null;
    for (const npc of npcs) {
      const p=npc.group.position;
      const d=Math.hypot(p.x-player.x,p.z-player.z);
      if (people[npc.id] && d<distance && accessible(p)) {
        candidate=npc;
        distance=d;
      }
    }
    if (candidate && nearby!==candidate) talk.querySelector('span').textContent='和'+people[candidate.id].name+'交谈';
    nearby=candidate;
    talk.hidden=!candidate;
  }
  function portrait(aspect){
    const {group,size}=speaker;
    const p=group.position, height=size[2];
    offset.copy(player).sub(p).setY(0);
    if (offset.lengthSq()<.01) offset.set(0,0,1);
    offset.normalize();
    let dist=height*(aspect<.85 ? 1.48:1.17);
    // Look past the umbrella shaft, choosing the roomier side of the street.
    if (speaker.id==='D02') {
      const left=offset.clone().applyAxisAngle(camera.up,.84);
      const right=offset.clone().applyAxisAngle(camera.up,-.84);
      const free=v=>!intersects(p.x+v.x*dist,p.z+v.z*dist,.19,obstacles);
      offset.copy(free(left)||!free(right) ? left : right);
    }
    // Keep the camera on the player's side of the character. Pull it closer
    // if a street corner lies immediately behind the player.
    while(dist>1.25 && intersects(p.x+offset.x*dist,p.z+offset.z*dist,.11,obstacles)) dist-=.12;
    camera.position.copy(p).addScaledVector(offset,dist);
    camera.position.y+=height*.74;
    eye.copy(p).y+=height*(speaker.id==='D02' ? .50 : .57);
    camera.aspect=aspect;
    camera.updateProjectionMatrix();
    camera.lookAt(eye);
    return camera;
  }
  function start(){
    scan();
    if(!nearby || speaker || quest.paused || quest.cinematic) return;
    release();
    speaker=nearby;
    const person=people[speaker.id], stage=quest.stage;
    talk.hidden=true;
    quest.hideGuide();
    $('game').classList.add('in-conversation');
    $('speaker-name').textContent=person.name;
    $('speaker-role').textContent=person.role;
    $('speaker-mark').textContent=person.mark;
    $('my-question').hidden=true;
    $('speech').textContent=stage===5 ? endings[speaker.id] : person.hello;
    const [ask,reply]=routeHints[stage];
    const local=localGuide[stage]===speaker.id || (stage===1 && speaker.id==='D02') || (stage===2 && speaker.id==='D06');
    options.replaceChildren();
    [...person.topics,[ask,local ? person.clue : reply]].forEach(([question,answer],i)=>{
      const button=document.createElement('button');
      button.type='button';
      button.innerHTML='<kbd>'+(i+1)+'</kbd><span></span>';
      button.querySelector('span').textContent=question;
      button.onclick=()=>{
        $('my-question').textContent='我　'+question;
        $('my-question').hidden=false;
        $('speech').textContent=answer;
        for(const b of options.children) b.setAttribute('aria-pressed',String(b===button));
      };
      options.appendChild(button);
    });
    panel.showModal();
    options.firstChild.focus({preventScroll:true});
  }
  function end(){
    speaker=null;
    panel.close();
    $('game').classList.remove('in-conversation');
    $('world').focus({preventScroll:true});
    scan();
  }
  panel.oncancel=e=>{e.preventDefault(); end();};
  talk.onclick=start;
  $('leave').onclick=end;
  return {
    get id(){return speaker?.id;}, portrait, scan,
    handleKey(e){
      if (quest.paused || quest.cinematic) return false;
      if(e.code==='KeyT'){
        e.preventDefault();
        if(!e.repeat) speaker?end():start();
        return true;
      }
      if(!speaker) return false;
      if (!e.repeat && /^[123]$/.test(e.key)) options.children[Number(e.key)-1].click();
      return true;
    },
  };
}
