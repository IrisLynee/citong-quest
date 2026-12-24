import * as T from 'three';
import {makeCitizen} from './npc-tailor.mjs';

const {PI,hypot,atan2,sin,cos,min,max}=Math;
const HALF=PI/2;
const entries=[
  // Each shift supplies a home position, resting orientation and a local task.
  // Routes are kept within a single unobstructed aisle; a change of weather
  // never teleports the character to the next station.
  ['monk','慧觉','寺僧',0xcf802d,0x8d2d1d,0xf4c66f,1.01,
    [[-3.4,53,-HALF,'迎香客'],[2.4,56,.7,'领诵'],[1.9,53,.15,'诵晚课'],[-2.4,55,-.4,'巡殿']]],
  ['mason','林砚','石匠',0x7d8b8e,0x2d4c59,0xb59a70,1.04,
    [[-8.75,57,HALF,'查看塔基'],[-7.1,54.4,-.6,'磨凿'],[-8.6,56.8,1.95,'核对石样'],[-7.35,55.7,-.7,'收拾石锤']]],
  ['dyer','阿绫','染坊掌柜',0x357289,0x32305e,0xe0d897,.965,
    [[20.75,17.3,2.44,'验色'],[20.4,20.7,1.25,'理染布'],[21.6,17.45,PI,'清点布样'],[20.38,18.31,PI,'收布']]],
  ['potter','吴陶','窑工',0x99704c,0x44484b,0x93a697,.99,
    [[-20.18,5.42,-1.44,'挑拣瓷坯'],[-21.42,7.32,-.78,'看釉色'],[-20.09,9.71,-.12,'点货'],[-21.56,9.29,-.6,'守窑']]],
  ['porter','洪担','挑夫',0x485f75,0x344259,0xb97d46,1.025,
    [[-1.02,-5,PI,'接货'],[-.92,20.5,HALF,'送货'],[-1.06,8.5,HALF,'歇肩'],[-2.74,-3.7,HALF,'扎担']],1.18],
  ['fruit','陈娘','果贩',0xa44f38,0x582b22,0xe0ac52,.974,
    [[-3.35,2.4,-1.9,'摆果篮'],[-3.45,-3.88,-1.55,'叫卖'],[-3.14,.6,-1.4,'挑果'],[-3.02,3.5,-1.65,'收摊']]],
  ['child','小满','孩童',0xbd4829,0x424e66,0xfbc36f,.732,
    [[1.52,27.17,-1.87,'转风车'],[2.2,20.8,HALF,'追风'],[1.43,23.2,PI,'玩风车'],[2.33,30.2,-.2,'等家人']],1.86],
  ['scribe','傅秀才','抄书人',0x77948b,0x233c44,0xe9c686,1,
    [[2.92,4.33,-1.44,'对账'],[2.41,13.7,-1.61,'看旧书'],[2.22,9.3,.97,'读信'],[3.14,6.09,-.98,'校书']]],
  ['watch','许更夫','更夫',0x816655,0x303a4d,0xc49761,.965,
    [[6.6,-13.8,HALF,'交更'],[3.4,-12.2,.22,'歇脚'],[11,-14.3,PI,'点灯'],[24.6,-13.16,HALF,'提灯报时']],1.03],
  ['patrol','郑巡丁','巡丁',0x87282b,0x262835,0xcfa353,1.055,
    [[-.33,35.35,-HALF,'巡街'],[-13.6,37.35,-1.2,'查验行商'],[-7.22,38.1,1,'巡视横街'],[16.4,36.6,.2,'提灯夜巡']],1.24],
  ['tea','叶掌柜','茶商',0x386b58,0x334244,0xe2b674,1.006,
    [[-3.25,10.7,-1.2,'煮茶'],[-3.34,15.53,-1.35,'试新茶'],[-3.15,11.44,-1.12,'招呼茶客'],[-3.21,9.32,-1.35,'擦茶盏']]],
  ['silk','玉娘','绸商',0xc4838d,0x642840,0xe8bb8d,.975,
    [[3.2,26.5,HALF,'开铺'],[3.27,32.3,1.82,'看绸色'],[3.31,28.58,1.74,'收货'],[3.35,32.42,-.41,'叠绸']]],
  ['sailor','阿潮','水手',0x42597b,0x353444,0xbab2a2,1.016,
    [[-10.85,-13.78,-2.2,'捆扎货箱'],[-5.28,-15.8,-.24,'整缆'],[-5.16,-12.7,-1.3,'等风'],[-11.64,-13.4,-2.37,'值夜']]],
  ['flower','阿蕊','卖花女',0xe5a258,0x8e4d59,0xe8c4a7,.952,
    [[4.33,38.78,1.55,'结花环'],[8.74,37.53,-1.33,'卖花'],[5.73,37.3,.65,'分花'],[11.22,38.71,.94,'收花篮']]]
];
const walkNames=['赶早市','走街','归家','夜行'];
const activeHours=h=>h>=5&&h<10?0:h>=10&&h<16?1:h>=16&&h<20?2:3;
const gap=(a,b)=>hypot(a.x-b.x,a.z-b.z);
function angle(a){return atan2(sin(a),cos(a))}

function shadows(scene){
  const mesh=new T.InstancedMesh(new T.PlaneGeometry(1.06,.84),new T.ShaderMaterial({
    vertexShader:`varying vec2 st;
    void main(){st=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}`,
    fragmentShader:`varying vec2 st;
    void main(){gl_FragColor=vec4(.041,.026,.023,.52*(1.-smoothstep(.15,1.,length(st))));}`,
    transparent:true,depthWrite:false
  }),entries.length);
  mesh.frustumCulled=false;mesh.renderOrder=2;scene.add(mesh);return mesh;
}
export function createCrowd(scene,s){
  const people=entries.map(([id,name,job,robe,sash,accent,size,route,pace],i)=>{
    const {root,pose}=makeCitizen({id,name,robe,sash,accent,size});
    const [x,z,yaw,activity]=route[2];
    root.position.set(x,0,z);root.rotation.y=yaw;scene.add(root);
    return {id,name,job,root,p:root.position,activity,pose,route,pace:pace||.91,
      destination:2,shift:-1,timer:1.2+(i*2.37)%5,seed:i*4.158,size};
  });
  const shadow=shadows(scene),dummy=new T.Object3D();
  dummy.rotation.x=-HALF;
  const probes=[new T.Vector3(),new T.Vector3(),new T.Vector3()];
  function update(dt,time,weather={},hour=17,focusId='',freezeId=''){
    const shift=activeHours(hour),rain=weather.rain>.34,night=hour>=18||hour<5||weather.night>.4;
    let visible=0;
    for(const npc of people){
      const {id,root,p,route,pace,seed,size}=npc;
      const focus=focusId===id,frozen=freezeId===id,patrol=['porter','patrol','child'].includes(id)||id==='watch'&&night;
      if(npc.shift!==shift&&!frozen){
        if(npc.shift===-1){
          const [x,z,yaw]=route[shift];
          p.set(x,0,z);root.rotation.y=yaw;
        }
        npc.shift=shift;npc.destination=shift;npc.timer=1.2+(seed%4);
      }
      const d=gap(p,s.p),near=d<2.9&&s.p.y<2.35,conversation=frozen||focus&&near;
      const afraid=!conversation&&!focus&&s.p.y<2.25&&d<3.4&&(s.attack>=0||s.drawn>s.time||s.duel);
      if(!conversation&&!afraid){
        npc.timer-=dt;
        if(npc.timer<=0&&patrol&&(!rain||id!=='child')&&(shift!==3||id!=='child')){
          npc.destination=npc.destination===shift?(shift+2)%4:shift;
          npc.timer=1.8+seed%3;
        }
      }
      const [tx,tz,face,task]=route[npc.destination];
      const [before,vel,next]=probes;
      before.copy(p);vel.set(0,0,0);
      let yaw=face,run=0;
      if(conversation){
        yaw=atan2(p.x-s.p.x,p.z-s.p.z);
      }else if(afraid){
        yaw=atan2(s.p.x-p.x,s.p.z-p.z);
        run=1.95;
      }else{
        const travel=hypot(tx-p.x,tz-p.z);
        if(travel>.075){
          yaw=atan2(p.x-tx,p.z-tz);
          run=min(pace,travel/max(.001,dt));
          npc.timer=max(npc.timer,1.4);
        }else if(near)yaw=atan2(p.x-s.p.x,p.z-s.p.z);
      }
      if(run>0)vel.set(-sin(yaw)*run,0,-cos(yaw)*run);
      if(!conversation){
        // Yield to pedestrians and to the player. Do not budge the player or block
        // combat; small local deviations return to the assigned route afterwards.
        const avoid=(q,r)=>{
          const dist=gap(p,q);
          if(dist>=r)return;
          const a=atan2(p.x-q.x,p.z-q.z);
          const impulse=min(2.6,(r-dist)*6);
          vel.x+=sin(a)*impulse;vel.z+=cos(a)*impulse;
        };
        if(near)avoid(s.p,.85);
        if(s.bard)avoid(s.bard,1.01);
        if(s.stage<=2&&s.enemy)avoid(s.enemy,2.25);
        for(const other of people)if(other!==npc)avoid(other.p,.76);
        next.copy(p).addScaledVector(vel,dt);
        // Constrain feet to a padded envelope around the daily route.
        let x0=Infinity,x1=-Infinity,z0=Infinity,z1=-Infinity;
        for(const [x,z] of route){x0=min(x0,x);x1=max(x1,x);z0=min(z0,z);z1=max(z1,z)}
        const pad=id==='mason'||id==='dyer'||id==='potter'?.35:.77;
        next.x=max(x0-pad,min(x1+pad,next.x));next.z=max(z0-pad,min(z1+pad,next.z));
        s.map?.resolve?.(next,vel,before,false,false);
        p.copy(next);
      }
      const speed=gap(p,before)/max(.001,dt);
      root.rotation.y+=angle(yaw-root.rotation.y)*(1-Math.exp(-dt*7.7));
      npc.activity=afraid?'避让兵刃':speed>.13?(patrol?task:walkNames[shift]):task;
      if(rain&&id!=='porter'&&!afraid)npc.activity='撑伞'+npc.activity;
      root.visible=d<40||focus||frozen;
      if(root.visible){
        root.castShadow=d<19;
        npc.pose(dt,time+seed,speed,rain,night,conversation,afraid);
        dummy.position.set(p.x,.038,p.z);dummy.scale.setScalar(size);dummy.updateMatrix();
        shadow.setMatrixAt(visible++,dummy.matrix);
      }
    }
    shadow.count=visible;shadow.instanceMatrix.needsUpdate=true;
  }
  update(0,0,{},17);
  return {people,update};
}
