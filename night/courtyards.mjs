// The kiln yard and the dyeworkers' home use the same local plan facing
// opposite ends of a narrow lane. All dimensions below are in metres.
const {PI,sin,cos,abs,pow}=Math;
const tau=2*PI;
const plans=[{x:-20.8,z:7,dir:1,name:'南市瓷坊'},{x:20.8,z:19,dir:-1,name:'青溪染坊'}];
const halls=[
  {x:0,z:7.7,w:8.65,d:5.8,h:4.13,yaw:PI,rise:1.83},
  {x:-3.06,z:-8.81,w:7.59,d:2.52,h:3.17,yaw:PI/2,rise:.98},
  {x:3.04,z:-1.61,w:6.51,d:2.53,h:3.31,yaw:-PI/2,rise:1.03},
  {x:0,z:19.08,w:8.48,d:7.12,h:5.89,yaw:0,rise:2.02}
];
const gates=[
  {x:0,z:-14.65,yaw:PI,span:8.86},
  {x:-4.27,z:0,yaw:-PI/2,span:9.31},
  {x:4.27,z:-7.77,yaw:PI/2,span:6.02}
];
// Rectangles that connect the side entrances to the brick houses.
const walls=[
  {x:-4.27,z:-13.60,yaw:-PI/2,span:2.17},
  {x:4.27,z:-12.74,yaw:PI/2,span:3.93},
  {x:4.27,z:3.18,yaw:PI/2,span:3.45}
];
const planters=[[-2.88,2.93,.44,3.92],[3.76,-12.65,.35,1.42],[-2.8,-3.84,.36,1.46],[2.88,2.5,.29,1.23],[-3.53,23.33,.34,1.43]];
const gateWidth=3.04;
export function eavesProfile(w,d,h,near,rise=2.06){
  const span=w/2+.22,depth=d/2+(near?.8:.42);
  const y=(x,v)=>h+rise*pow(Math.max(0,1-abs(v)/depth),1.45)
    +pow(Math.min(abs(x)/span,1),7)*(.27+.24*pow(abs(v)/depth,3));
  return {span,depth,y};
}
function coordinates(plan,x,z,yaw=0){
  return {x:plan.x+x*plan.dir,z:plan.z+z*plan.dir,yaw:yaw+(plan.dir===1?0:PI)};
}
// No canvas required. The same declarations drive both the collision
// shapes and the rendered roofs, including the raised corner tiles.
export const homeSolids=[];
for(const plan of plans){
  const localRect=(item,u,w,d,h,base=0)=>{
    const {x,z,yaw}=coordinates(plan,item.x,item.z,item.yaw);
    const c=Math.round(cos(yaw)),s=Math.round(sin(yaw));
    const rect={x:x+c*u,z:z-s*u,w:s?d:w,d:s?w:d,h};
    if(base)rect.base=base;
    homeSolids.push(rect);
    return rect;
  };
  for(const hall of halls){
    const {w,d,h,rise}=hall,profile=eavesProfile(w,d,h,false,rise);
    const b=localRect(hall,0,w,d,h);
    const {yaw}=coordinates(plan,hall.x,hall.z,hall.yaw);
    const c=Math.round(cos(yaw)),s=Math.round(sin(yaw));
    b.top=(X,Z)=>profile.y(c*(X-b.x)-s*(Z-b.z),s*(X-b.x)+c*(Z-b.z))+.055;
  }
  for(const gate of gates){
    const {span}=gate;
    for(const s of [-1,1]){
      localRect(gate,s*(span+gateWidth)/4,(span-gateWidth)/2,.39,2.69);
      localRect(gate,s*1.7,.36,.66,3.55);
    }
    localRect(gate,0,3.87,1.23,3.91,3.02);
  }
  for(const wall of walls)localRect(wall,0,wall.span,.39,2.69);
  for(const [X,Z,r,h] of planters){
    const {x,z}=coordinates(plan,X,Z);
    homeSolids.push({x,z,r,h});
  }
}

export function paintCourtyards({locate,wall,vertical,shingle,panel,beam,box,rod,pot,dot,
  lattice,roof,bar,lantern,plaque,rand,pick,linen}){
  const red=0x963522,wood=0x572b1a,dark=0x362421,ink=0x32443e,brass=0xd49953;
  const clay=0xb74721,cream=0xe8dfc3,grey=0x8f867d,white=0xffeed1;
  const celadons=[0xc9dfe1,0xb7dbce,0xdfd5b3,0x92b4a8,0xb07a46];
  const dyes=[0x233a55,0x325b7b,0x854026,0x829c9a,0xd8ac67];
  function skin(w,d,h){
    for(const s of [-1,1]){
      const edge=(w/2+.005)*s,f=d/2+.005;
      vertical(wall,0xfff4e9,0,h/2,s*f,w,h,.27);
      wall(0xfff3e4,[edge,0,-f],[edge,0,f],[edge,h,f],[edge,h,-f],0,0,d*.27,h*.27);
      box(0x948374,0,.257,s*f,w,.514,.094);
      box(0x5f5b59,0,.071,s*f,w,.142,.171);
      box(0xcbb395,0,.52,s*f,w,.076,.131);
      beam(dark,0,h-.26,s*f,w,.313,.223);
      beam(cream,0,h-.409,s*f,w,.038,.238);
      box(0x928b80,s*w/2,.256,0,.056,.51,d);
      box(0xb6a992,s*w/2,.524,0,.102,.066,d);
      // Carved dress stones on the corners.
      for(const t of [-1,1]){
        box(cream,s*(w/2-.071),h*.5,t*f,.182,h,.146);
        for(let j=0;j<5;j++)box(j%2?grey:0xa79c8d,s*(w/2-.068),.466+j*.421,t*f,.204,.105,.188);
      }
    }
  }
  function door(w,f,v){
    box(0x372820,0,1.48,f+.057,w,2.57,.193);
    for(const t of [-1,1]){
      beam(red,t*(w*.5-.063),1.56,f+.24,.127,2.69,.177);
      for(let j=0;j<5;j++)beam(j%2?wood:0x7e4025,t*(j+.5)*(w-.32)/10,1.54,f+.162,(w-.32)*.098,2.398,.088);
      box(ink,t*w*.245,.801,f+.221,w*.358,.723,.061);
      box(v,t*w*.245,.806,f+.257,w*.291,.59,.024);
      box(brass,t*.139,1.329,f+.235,.175,.175,.041,0,0,PI/4);
      dot(0xd3a15e,t*.139,1.313,f+.299,.114,.138,.071);
      lattice(t*w*.228,1.983,f+.23,w*.374,1.127,0xad7146);
    }
    beam(wood,0,2.79,f+.261,w+.24,.184,.242);
    for(let k=0;k<2;k++)box(k?0xbfb199:grey,0,.052+k*.095,f+.27-k*.091,w+.28-.124*k,.101,.69-.181*k);
  }
  function house(hall,i,dye){
    const {w,d,h,rise}=hall,f=d/2;
    const accent=dye?0x94afa6:0xf7bd89;
    roof(w,d,h,accent,false,rise);
    skin(w,d,h);
    const wide=i===0||i===3;
    const tint=pick([0xeeb572,0xc58c54,0xa36e40]);
    for(let j=0;j<Math.floor(w/.2);j++){
      const x=(j+.5)*w/Math.floor(w/.2)-w/2;
      beam(wood,x,h-.111,f+.156,.078,.095,.452);
    }
    // A pair of shaded paper windows in each of the two flanking bays.
    for(const s of [-1,1]){
      if(wide){
        for(const u of [-1,1])lattice(s*w*.306+u*.57,1.786,f+.057,1.041,1.524,tint);
        beam(wood,s*w*.306,.931,f+.045,2.372,.099,.214);
      }else lattice(s*w*.305,1.81,f+.057,w*.228,1.303,tint);
      // Vents in the rear face keep the narrow lane from becoming a blank wall.
      for(let j=-3;j<=3;j++)beam(wood,s*w*.274+j*.163,2.14,-f-.109,.034,1.1,.061);
      box(ink,s*w*.274,2.14,-f-.051,1.198,1.137,.073);
      beam(cream,s*w*.274,2.721,-f-.081,1.385,.107,.197);
      for(const u of [.177,.465]){
        const x=s*w*u;
        box(grey,x,.233,f+.267,.326,.466,.332);
        rod(red,x,(h+.122)/2,f+.267,.186,h-.644,.186);
        for(const t of [-1,1])rod(brass,x,(h+.122)/2+t*(h-.946)*.5,f+.267,.207,.052,.207);
        for(let l=0;l<3;l++)box(l===1?red:wood,x,h-.598+.122*l,f+.216,.258+.132*l,.13,.28+l*.09);
      }
      if(wide)lantern(s*w*.186,h>5?3.512:h-.255,f+.471,true);
      if(h>5){
        for(const k of [0,1,2])lattice(s*(.684+1.37*k),4.504,f+.049,1.222,1.58,tint);
        beam(ink,0,3.6,f+.189,w,.171,.509);
      }
    }
    if(wide){
      door(w*.24,f,dye?0x63552d:0x76432f);
      if(i===0)plaque(dye?'青溪染坊':'南市瓷坊',0,3.216,f+.256,2.27,.538,false,ink);
    }else{
      // Small open work bench with ceramic jars or rolls of freshly dyed silk.
      beam(wood,0,.93,f+.325,1.98,.138,.567);
      for(const t of [-1,1])beam(wood,t*.75,.444,f+.32,.094,.883,.227);
      for(let j=0;j<5;j++){
        const a=(j-2)*.346;
        if(dye){
          rod(dyes[j],a,1.137,f+.328,.251,.58,.251,PI/2);
          rod(0xb28855,a,1.137,f+.328,.089,.634,.089,PI/2);
        }else vase(a,1,f+.32,.302+rand()*.13);
      }
    }
  }
  function divider(x,w){
    if(w<=0)return;
    for(const t of [-1,1]){
      vertical(wall,0xfde5d7,x,1.218,t*.179,w,2.436,.29);
      box(0xa59b8c,x,.249,t*.172,w,.493,.069);
      box(0xb7ac96,x,.491,t*.171,w,.071,.114);
      beam(cream,x,2.17,t*.188,w,.068,.105);
      beam(ink,x,2.326,t*.192,w,.142,.139);
      const l=x-w*.5,r=x+w*.5;
      shingle(0xf3c199,[l,2.666,0],[r,2.666,0],[r,2.428,.33*t],[l,2.428,.33*t],0,0,w,.25);
      beam(wood,x,2.412,t*.301,w,.072,.089);
    }
    box(0xb97e5c,x,1.219,0,w,2.438,.351);
    box(0xaf5637,x,2.684,0,w,.087,.138);
    if(w>2.25){
      const n=Math.floor(w/1.5);
      for(let j=0;j<n;j++){
        const q=x+((j+.5)/n-.5)*w;
        box(cream,q,1.501,0,.781,.781,.416,0,0,PI/4);
        box(ink,q,1.501,0,.692,.692,.434,0,0,PI/4);
        box(0xab6842,q,1.501,0,.524,.524,.442,0,0,PI/4);
        box(brass,q,1.501,0,.4,.4,.449,0,0,PI/4);
        box(ink,q,1.501,0,.182,.182,.467);
      }
    }
  }
  function entrance({span},name){
    const half=gateWidth/2;
    for(const s of [-1,1]){
      divider(s*(span+gateWidth)/4,(span-gateWidth)/2);
      box(cream,s*(half+.18),1.651,0,.361,3.302,.566);
      box(0x998879,s*(half+.18),.253,0,.481,.506,.682);
      box(0xb8a798,s*(half+.18),.51,0,.454,.072,.613);
      for(const t of [-1,1]){
        beam(wood,s*(half+.014),1.62,t*.24,.105,3.03,.114);
        beam(red,s*(half+.18),1.767,t*.289,.224,2.251,.036);
        for(let i=0;i<6;i++)beam(brass,s*(half+.18),1.053+i*.276,t*.309,.096,.096,.029,0,0,PI/4);
      }
      for(const t of [-1,1]){
        beam(wood,s*1.7,2.989,t*.241,.521,.132,.223);
        beam(red,s*1.7,3.129,t*.241,.667,.142,.38);
      }
      if(name)lantern(s*1.735,3.283,.614,true);
    }
    box(cream,0,3.243,0,3.76,.413,.467);
    beam(ink,0,3.055,0,3.813,.09,.502);
    beam(wood,0,3.478,0,4.21,.09,.603);
    for(const t of [-1,1]){
      for(let k=0;k<10;k++){
        const x=(k-5)*.432,b=x+.432;
        const up=u=>.287*pow(abs(u)/2.16,5);
        shingle(0xfcc08a,[x,3.862+up(x),0],[b,3.862+up(b),0],[b,3.454+up(b),t*.765],[x,3.454+up(x),t*.765],x,0,b,.47);
        bar(cream,x,3.447+up(x),t*.76,b,3.447+up(b),t*.76,.105,.09);
        if(t===1)bar(clay,x,3.882+up(x),0,b,3.882+up(b),0,.106,.143);
      }
    }
    if(name)plaque(name,0,3.254,.309,1.485,.405,false,ink);
  }
  function vase(x,y,z,h){
    const color=pick(celadons);
    dot(color,x,y+h*.427,z,h*.691,h*.805,h*.691);
    pot(color,x,y+h*.794,z,h*.325,h*.32,h*.325);
    rod(cream,x,y+h*.966,z,h*.441,h*.07,h*.441);
    rod(0x2d231e,x,y+h*.998,z,h*.319,h*.023,h*.319);
    rod(0x476874,x,y+h*.57,z,h*.686,h*.041,h*.686);
  }

  function shrub(X,Z,R,h){
    const tall=h>2;
    if(!tall){
      pot(0x985031,X,.227,Z,R*1.62,.454,R*1.62);
      rod(0xbc7448,X,.422,Z,R*1.71,.08,R*1.71);
      rod(0x483020,X,.469,Z,R*1.46,.022,R*1.46);
      for(let j=0;j<28;j++){
        const a=j*2.401,h1=(h-.46)*(.56+.44*rand()),l=.18+.42*(j/28);
        const leaf=(t,s)=>[X+cos(a)*l*t+.085*s*sin(a),.46+h1*(1.94*t-(.94+.68*j/28)*t*t),Z+sin(a)*l*t-.085*s*cos(a)];
        const c=pick([0x617835,0x314c25,0x899446,0x456536]);
        panel(c,leaf(0,0),leaf(.5,1),leaf(1,0),leaf(.5,-1));
      }
      return;
    }
    rod(0x7c7265,X,.127,Z,1.52,.254,1.52);
    rod(0x5b4732,X,.264,Z,1.31,.037,1.31);
    bar(wood,X,.28,Z,X+.128,1.85,Z+.179,.314,.312);
    bar(wood,X+.128,1.85,Z+.179,X-.108,3.34,Z,.194,.184);
    for(let j=0;j<17;j++){
      const a=j*2.3997,r=.431+1.065*rand(),x=X+r*cos(a),z=Z+r*sin(a);
      const y=h+rand()*.8-.876*r;
      bar(wood,X+.104,1.67+j*.077,Z,x,y,z,.086,.079);
      for(let k=0;k<42;k++){
        const xx=x+rand()*1.34-.67,zz=z+rand()*1.24-.62,yy=y+rand()*.77-.297;
        const size=.178+rand()*.25;
        const color=pick([0x384522,0x394c28,0x425737,0x66792d,0x8e9a3f,0x557134,0x986132]);
        const v=rand()*tau;
        panel(color,[xx-size,yy,zz],[xx,yy+size*.55,zz+.71*size],[xx+size,yy+cos(v)*.23,zz],[xx,yy+.182*sin(v),zz-.89*size]);
        if(k%8===0)panel(0xf06230,[xx-.1,yy,zz],[xx,yy+.14,zz+.041],[xx+.079,yy,zz],[xx,yy-.116,zz-.048]);
      }
    }
  }
  function dryingLine(z,dye){
    const cord=x=>3.385-.331*(1-(x/4.28)**2);
    const depth=x=>z+.128*sin(.76*x);
    for(let i=-11;i<11;i++){
      const x=i*.395,X=x+.395;
      bar(0xce9d5a,x,cord(x),depth(x),X,cord(X),depth(X),.024,.024);
    }
    for(let k=-3;k<=3;k++){
      const width=.281+rand()*.11,x=k*.979,length=(dye?.882:.492)+rand()*.21;
      const shade=pick(dye?dyes:[cream,0x665957,0xba855a,0xa6997b]);
      const p=(u,t)=>{
        const a=x+width*u;
        return [a+sin(2*u+z)*.054*t,cord(a)-length*t,depth(a)+sin(7*u+k)*.05-.16*t];
      };
      for(let j=-4;j<4;j++)for(const [t,T,c] of [[0,.848,shade],[.848,.894,white],[.894,1,shade]]){
        linen(c,p(j/4,t),p((j+1)/4,t),p((j+1)/4,T),p(j/4,T),0,t,1,T);
      }
    }
  }
  for(const plan of plans){
    const dye=plan.dir<0;
    function move({x=0,z=0,yaw=0}={}){
      const q=coordinates(plan,x,z,yaw);
      locate(q.x,q.z,q.yaw);
    }
    halls.forEach((hall,i)=>{move(hall);house(hall,i,dye)});
    gates.forEach((g,i)=>{move(g);entrance(g,!i?plan.name:'')});
    for(const w of walls){move(w);divider(0,w.span)}
    move();
    for(const shrubPos of planters)shrub(...shrubPos);
    dryingLine(-10.892,dye);
    if(dye)dryingLine(-5.491,true);
    else for(let i=-2;i<=2;i++)vase(-1.48,0,-11.39+i*.553,.465+.297*rand());
    // Inlaid courtyard border, central folded lozenge and drainage slots.
    for(const s of [-1,1]){
      for(let j=0;j<20;j++){
        const z=-14.245+j*.929,c=j%2?0xa2654e:0xb58a72;
        box(c,1.194*s,.009,z,.165,.016,.916);
        if(j%3===1)box(0x49302b,1.193*s,.023,z,.126,.016,.126,0,PI/4,0);
        box(0x634330,1.315*s,.011,z,.039,.021,.91);
      }
      for(let k=0;k<9;k++)box(0x4d433b,s*1.497,.013,3.983-k*.1,.191,.021,.046);
    }
    for(let i=0;i<4;i++)box([grey,cream,ink,0xa76640][i],0,.007+i*.005,0,1.31-i*.218,.014,1.31-i*.218,0,PI/4,0);
  }
}
