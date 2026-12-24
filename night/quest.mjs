import {terrain,travel} from './traversal.mjs';
import {Vector3 as V, MathUtils} from 'three';

const {abs,sin,cos,atan2,hypot,PI,min,max}=Math;
const {clamp,lerp}=MathUtils;
export const diff=a=>atan2(sin(a),cos(a));
export const bearing=(a,b)=>atan2(a.x-b.x,a.z-b.z);
export const range=(a,b)=>hypot(a.x-b.x,a.z-b.z);
export const columns=[[-3.9,-7,.63],[3.9,-7,.63],[-4.3,23,.52],[4.35,11,.48],[-4.32,-1.45,.42],[-8.2,-16.2,.5],[8.6,-16.5,.49]];
export const intentions=[
  ['一　雨巷闻笛','循笛声找人','走近茶坊左侧的吹笛人','与吹笛人交谈'],
  ['二　檐上遗印','取回失落的铜印','按 R 抛索，飞上左侧听潮阁','拾起铜印'],
  ['三　津前问剑','追至刺桐津','穿过牌坊，拦下红衣剑客','拦下沉舟客'],
  ['四　孤帆待发','取回船册','靠近遗落的船册，按 E 拾取','拾取船册'],
  ['终　潮起刺桐','将船册送上栈桥','前往栈桥尽头，赶在落潮前交册','交还船册'],
  ['后记　顺风满帆','海舶启航','自由游历　·　Tab 翻阅手记','']
];
export function createQuest(buildings,io,extra=[]){
  const map=terrain(buildings,extra,columns),roof=map.ground;
  const seal=new V(-6.5,roof(-6.5,4),4),bard=new V(-2.05,0,13.55),delivery=new V(-1.06,0,-32.52);
  const p=new V(),enemy=new V(),scroll=new V(),v=new V();
  const s={p,enemy,bard,seal,scroll,delivery,keys:new Set(),roof,map};
  const motion=travel(s,map,v,io);
  let cutEnd,cutLength,contact,guardAt,enemyHit,phaseTime,stumble;
  function go(n){
    s.stage=n;s.target=[bard,seal,enemy,scroll,delivery,null][n];
    io.stage(n);
  }
  function reset(n=0){
    p.set(0,0,n>=3?-14:n===2?-8.85:n===1?11:26);
    v.set(0,0,0);
    enemy.set(.45,0,-15.3);scroll.copy(enemy);
    Object.assign(s,{time:0,hp:100,stamina:100,foe:100,yaw:0,pitch:.216,heading:0,enemyHeading:PI,
      jump:0,flight:null,guard:false,duel:false,drawn:0,attack:-1,combo:0,hit:0,death:0,phase:'wait',
      enemyHit:0,enemyAttack:-1,enemySpeed:0,speed:0,zoom:4.27,air:false,dash:0,shake:0,counter:0,
      stepTime:0,nextDash:0,dashYaw:0,airDash:false,glide:false,onWater:0,safe:p.clone(),vertical:0,remaining:180,failed:false,guardTimer:0,broken:false,sailing:0});
    if(n>=3){s.death=1;s.foe=0}
    s.keys.clear();
    cutEnd=guardAt=-10;cutLength=.43;enemyHit=false;phaseTime=stumble=0;
    go(n);
  }
  function clear(){s.keys.clear();s.guard=false;}
  function actionable(){
    return !!(!s.duel&&!s.flight&&!s.failed&&s.target&&abs(p.y-s.target.y)<1.28&&range(p,s.target)<[2.7,1.85,3.65,2.45,2.7][s.stage]);
  }
  function use(){
    if(!actionable())return;
    switch(s.stage){
      case 0:
        io.dialog('春江茶坊　·　吹笛人','许青蘅','劳驾，帮我追个人！刚才有个戴斗笠的抢走了船册。船上几十号人都等着那本册子出港呢。\n他翻过听潮阁，掉了枚系红绳的铜印。你上屋去看看，兴许能找着他。','我去看看',()=>{
          go(1);io.toast('按 R 牵索上檐');
        });break;
      case 1:
        io.play('pickup');
        io.dialog('听潮阁　·　铜印','白鹭铜印','印上的白鹭，左爪少了一趾。\n瓦上还有一串泥脚印，一直通到码头那头的屋檐。穿过石牌坊，去刺桐津找人。','下檐追赶',()=>{
          go(2);s.yaw=0;motion.start(motion.flight(new V(0,0,.8),'return',2.02),0);io.toast('潮转前还有三分钟');
        });break;
      case 2:
        io.dialog('刺桐津　·　拦路人','沉舟客','你替船行来拿册子？我哥死了两年，账上却写着他上个月还来领过钱！\n想拿走它，先过我这关。\n剑光亮起时按住 K 格挡，弹开后松开 K，按住 J 连击。','拔剑迎战',()=>{
          s.duel=true;s.drawn=Infinity;phase('approach');s.yaw=bearing(p,enemy);s.heading=s.yaw;
        });break;
      case 3:
        io.play('pickup');go(4);s.yaw=0;io.toast('船册在手，栈桥还有人等你');break;
      case 4:
        go(5);s.hp=100;s.yaw=-.61;s.heading=-.82;s.pitch=.048;io.play('win');
        io.nextChapter?.();
        io.dialog('第一章　·　船主','船主','赶上了！许青蘅托我给他闺女捎只碗，再晚一步，就得等下个月了。\n你手里是白鹭印吧？他闺女许棠在船册里夹了张图，交代我把它给拿印的人。图上画的是双塔，去开元寺问问慧觉师父。','赴开元寺',()=>{s.relocate(0,37,PI);s.pitch=-.06},'留在渡口',()=>io.toast('第二章　·　双塔残影'),false);
    }
  }
  function fail(text){
    if(s.failed)return;
    s.failed=true;clear();
    io.dialog('潮生卷　·　再会','再试一次',text,'从渡口重试',()=>reset(2),'回到长街',()=>reset(),false);
  }
  function relocate(x,z,yaw=0){
    if(s.duel||s.failed||s.stage>=2&&s.stage<5)return false;
    s.flight=null;s.air=false;s.onWater=0;s.airDash=false;s.jump=0;s.glide=false;
    s.dash=0;s.speed=0;s.yaw=yaw;s.heading=yaw;s.pitch=.216;s.zoom=4.27;s.stamina=100;
    v.set(0,0,0);p.set(x,0,z);s.safe.copy(p);s.clear();return true;
  }
  function slash(){
    if(s.time<cutEnd||s.flight||s.guard||s.failed||stumble>0||s.stamina<8)return;
    s.stamina-=8;
    s.combo=s.time-cutEnd<.45?(s.combo+1)%3:0;
    cutLength=s.combo===2?.58:.43;
    cutEnd=s.time+cutLength;s.attack=0;contact=false;
    s.drawn=s.time+2.1;io.play('cut');
  }
  function guard(){
    if(s.flight||s.failed||s.guard||s.time<s.guardTimer)return;
    s.guardTimer=s.time+.25;guardAt=s.time;s.guard=true;s.drawn=s.time+1.25;
    cutEnd=s.time;s.attack=-1;
  }
  function phase(name){
    s.phase=name;phaseTime=0;enemyHit=false;
    if(name==='warn')io.play('warn');
  }
  function hitEnemy(){
    if(!s.duel||p.y>1.45||range(p,enemy)>2.62)return;
    if(!s.broken){
      io.sparks(enemy,false);io.play('parry');s.shake=.045;
      io.toast('剑围未破　·　先用 K 弹开来剑',1.2);return;
    }
    const riposte=s.counter>0;
    const damage=riposte?36:s.combo===2?20:14;
    s.foe=max(0,s.foe-damage);s.enemyHit=1;s.counter=0;s.shake=riposte?.16:.072;
    io.sparks(enemy,riposte);io.play('hit');
    if(riposte)io.toast('回锋　·　破势',.8);
    if(!s.foe){
      s.duel=false;s.enemyAttack=-1;s.enemySpeed=0;s.drawn=s.time+1.8;
      scroll.copy(enemy);scroll.x+=enemy.x>.3?-.67:.67;scroll.z+=.34;
      go(3);io.toast('沉舟客落败　·　船册掉在脚边');
    }
  }
  function fight(dt){
    phaseTime+=dt;
    const d=range(p,enemy),a=bearing(enemy,p);
    s.enemyHeading+=diff(a-s.enemyHeading)*min(1,dt*12);
    s.yaw+=diff(bearing(p,enemy)-s.yaw)*min(1,dt*5);
    s.heading+=diff(bearing(p,enemy)-s.heading)*min(1,dt*20);
    s.enemySpeed=0;s.enemyAttack=-1;
    switch(s.phase){
      case 'approach':
        if(d<2.04)phase('warn');
        else {
          s.enemySpeed=3.5;
          enemy.z-=cos(a)*dt*s.enemySpeed;enemy.x-=sin(a)*dt*s.enemySpeed;
        }
        break;
      case 'warn':
        s.enemyAttack=clamp(phaseTime*.24,0,.21);
        if(phaseTime>.98)phase('strike');break;
      case 'strike':
        s.enemyAttack=min(1,.21+phaseTime*1.62);
        if(!enemyHit&&phaseTime>.12){
          enemyHit=true;
          if(d<2.84&&p.y<1.52&&s.dash<=0){
            if(s.guard&&s.time-guardAt<.65){
              s.counter=1.65;s.broken=true;s.stamina=min(100,s.stamina+30);phase('stun');
              s.shake=.12;io.sparks(p,true);io.play('parry');io.toast('弹反成功　·　J 反击',1.25);
            }else{
              const block=s.guard&&s.stamina>=12;
              if(block)s.stamina-=12;
              s.hp=max(0,s.hp-(block?5:26));s.hit=block?.32:1;stumble=block?.05:.24;
              s.shake=block?.063:.175;
              io.sparks(p,block);io.play(block?'parry':'hurt');
              if(!s.hp)fail('尽量等到对方的剑锋亮起，再按 K 格挡。弹开后立刻按 J，能打出强力反击。');
            }
          }
        }
        if(phaseTime>.54)phase('recover');break;
      case 'stun':if(phaseTime>1.84)phase('approach');break;
      case 'recover':if(phaseTime>.84)phase('approach');break;
    }
    if(d<1.26){p.x-=sin(a)*(1.26-d);p.z-=cos(a)*(1.26-d)}
  }
  function personalSpace(){
    function repel(x,z,r){
      const d=hypot(p.x-x,p.z-z);
      if(d<r+.31){
        const a=atan2(p.x-x,p.z-z);
        p.x=x+sin(a)*(r+.31);p.z=z+cos(a)*(r+.31);
      }
    }
    if(p.y<1.65){repel(bard.x,bard.z,.27);if(s.stage<5)repel(delivery.x,delivery.z,.31);if(s.stage<=2&&!s.duel)repel(enemy.x,enemy.z,.33)}
  }
  function step(dt){
    if(s.failed)return;
    s.time+=dt;
    if(s.stage>=2&&s.stage<5){
      s.remaining-=dt;
      if(s.remaining<=0){fail('潮向已转，船队错过了出港的时辰。再赶一次，时间还来得及。');return}
    }
    stumble=max(0,stumble-dt);
    s.dash=max(0,s.dash-dt);s.counter=max(0,s.counter-dt);
    s.hit=max(0,s.hit-dt*2.85);s.enemyHit=max(0,s.enemyHit-dt*3.4);s.shake*=Math.exp(-dt*12);
    if(s.stage>=3)s.death=min(1,s.death+dt*1.52);
    if(s.stage===5)s.sailing+=dt;
    if(s.keys.has('KeyK'))guard();else if(s.counter>0||s.time-guardAt>.57)s.guard=false;
    if(s.keys.has('KeyJ'))slash();
    s.attack=s.time>=cutEnd?-1:1-(cutEnd-s.time)/cutLength;
    if(s.attack>.38&&!contact){contact=true;hitEnemy()}
    if(s.flight)motion.updateFlight(dt);
    else{
      if(s.duel)fight(dt);
      motion.move(dt,stumble);personalSpace();
    }
    s.vertical=v.y;
  }
  return Object.assign(s,{reset,step,leap:motion.leap,vault:motion.dash,hook:motion.hook,findHook:motion.findHook,relocate,block:guard,slash,use,clear,actionable});
}
