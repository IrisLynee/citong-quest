import * as T from 'three';
import {pagoda,trees,workshop,paint} from './landmarks.mjs';

const {abs,sin,cos,PI,max,min,pow}=Math;
const tau=2*PI, V=(x,y,z)=>new T.Vector3(x,y,z);
const stone=0xb5aa93,edge=0xe1d5b7,granite=0x93887a,slate=0x5c5750,wood=0x49241e;
const red=0xa22821,lacquer=0x671d18,gold=0xecac53,blue=0x1e555b,jade=0x388a83,ink=0x213131;
const tiles=0xb3522c,cream=0xe6d9b7;
const signs=[-1,1];

function tower(x,scale,name){
  // Same five courses as the sculpted octagonal stone towers in landmarks.
  let y=1.05;
  const tiers=[];
  for(let j=0;j<5;j++){
    y+=4.1-j*.158;
    tiers.push({r:(2.75-.21*j)*scale,y:(y-.095)*scale});
  }
  tiers.push({r:0,y:(y+3.74)*scale});
  return {name,x,z:60,r:2.46*scale,h:(y+3.74)*scale,scale,tower:true,tiers};
}
export const towers=[tower(-13,.931,'仁寿塔'),tower(13,1,'镇国塔')];

// The same field describes walkable tiles and the vertices of each curved roof.
function roof(x,z,w,d,h,rise,lift,hip=.66,base=0,side=false){
  const W=(side?d:w)/2,D=(side?w:d)/2;
  function top(X,Z){
    const u=min(1,abs(side?Z-z:X-x)/W),v=min(1,abs(side?X-x:Z-z)/D);
    const span=max(v,(u-hip)/(1-hip));
    return h+rise*pow(1-span,1.54)+lift*pow(u,5)*(.34+.66*pow(v,3))+.06;
  }
  return {x,z,w,d,h,top,base,W,D,hip,side,rise,lift};
}
function ceremonialRoof(...config){
  const result=roof(...config),surface=result.top;
  result.surface=surface;
  result.top=(x,z)=>{
    const ridge=max(0,1-abs(z-result.z)/.27);
    const pearl=max(0,1-abs(x-result.x)/.65)*max(0,1-abs(z-result.z)/.5);
    return surface(x,z)+.29*ridge+1.09*pearl;
  };
  return result;
}
const hall=ceremonialRoof(0,73,21.6,13.4,6.82,4.08,1.55,.65,5.1);
const gate=ceremonialRoof(0,45,15.7,5.82,5.88,2.24,1.15,.71,4.27);
const arcades=signs.map(s=>roof(21.45*s,63.15,3.94,33.7,3.48,1.29,.39,.936,2.91,true));
const grove=[[-15.3,50.8,1,1.19],[15.9,51.3,-1,1.06],[-15.27,71.8,1,1.51],[15.53,72.9,-1,1.45]];
const lanterns=signs.flatMap(s=>[[s*5.93,51.88],[s*5.93,56.04],[s*5.93,60.2],[s*5.93,64.36]]);
const rect=(x,z,w,d,h,base=0)=>({x,z,w,d,h,base});
const drum=(x,z,r,h)=>({x,z,r,h});
const steps=Array.from({length:6},(_,i)=>rect(0,63.93+.395*i,7.6,.395,.16*(i+1)));
const wings=signs.map(s=>rect(s*4.96,45,3.53,3.66,5.2));
const pillars=signs.flatMap(s=>[-7.77,-4.72,-1.67,1.67,4.72,7.77].map(x=>drum(x,73+s*4.79,.32,6.45)));
const aislePillars=signs.flatMap(s=>Array.from({length:9},(_,i)=>drum(20.1*s,47.8+i*3.84,.183,3.34)));
const walls=[rect(0,81.44,46.72,.46,3.22),
  ...signs.flatMap(s=>[rect(23*s,63.15,.44,36.47,3.36),rect(14.94*s,45,16.28,.49,3)])];
export const templeSolids=[
  ...towers,gate,hall,...arcades,...walls,...wings,...steps,
  rect(0,73.11,20.24,14,.97),rect(0,73,16.47,7.82,6.61),
  ...pillars,...aislePillars,
  ...grove.map(([x,z,_s,sz])=>drum(x,z,.49*sz,4.3*sz)),
  ...lanterns.map(([x,z])=>drum(x,z,.37,1.83)),
  ...signs.flatMap(s=>[drum(4.78*s,41.98,.71,2.04),rect(3.88*s,64.91,.27,2.4,1.28),
    ...signs.map(k=>drum(3.07*s,45+1.5*k,.34,5.21))]),
  drum(0,60.3,1.016,2.39)
];

function tileMap(){
  return paint(512,512,(ctx,w,h)=>{
    let seed=61;
    const r=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
    ctx.fillStyle='#612413';ctx.fillRect(0,0,w,h);
    for(let i=0;i<8;i++)for(let j=0;j<8;j++){
      const x=i*64,y=j*64;
      const g=ctx.createLinearGradient(x,0,x+64,0);
      for(const [t,c] of [[0,'#683026'],[.15,'#fba45a'],[.27,'#c56639'],[.38,'#662813'],[.42,'#8e361e'],[.82,'#ae4824'],[1,'#772910']])g.addColorStop(t,c);
      ctx.fillStyle=g;ctx.fillRect(x,y,64,61);
      ctx.fillStyle='#fccc7956';ctx.fillRect(x,y+59,64,2);
      ctx.fillStyle='#6c2013';ctx.globalAlpha=r()*.27;ctx.fillRect(x,y,64,61);ctx.globalAlpha=1;
    }
    const pixels=ctx.getImageData(0,0,w,h);
    for(let i=0;i<pixels.data.length;i+=4){
      const v=(r()-.5)*34;
      for(let q=0;q<3;q++)pixels.data[i+q]+=v;
    }
    ctx.putImageData(pixels,0,0);
  });
}

function buildRoofs(root,a){
  const {beam,box,tube,bead,at}=a;
  const map=tileMap();map.wrapS=map.wrapT=T.RepeatWrapping;
  const mat=new T.MeshStandardMaterial({map,roughness:.49,side:T.DoubleSide});
  const faces=[],uv=[],pos=[];
  for(const b of [hall,gate,...arcades]){
    const {x,z,W,D,hip,side}=b;
    const point=(u,v)=>{
      const X=x+(side?v*D:u*W), Z=z+(side?u*W:v*D);
      return V(X,(b.surface||b.top)(X,Z)-.04,Z);
    };
    at();
    for(const d of signs){
      const ridge=u=>hip+u*(1-hip);
      function panel(short){
        const seg=short?12:42,steps=11,start=pos.length/3;
        const P=(u,v)=>short?point(d*ridge(v),u*v):point(u*ridge(v),d*v);
        for(let j=0;j<=steps;j++)for(let i=0;i<=seg;i++){
          const u=2*i/seg-1,v=j/steps,p=P(u,v);
          pos.push(p.x,p.y,p.z);
          uv.push((u+1)*(short?D:W)/1.52, v*D/2.1);
          if(i&&j){
            const k=start+j*(seg+1)+i;
            faces.push(k-seg-2,k-seg-1,k,k-seg-2,k,k-1);
          }
        }
        function fascia(u,dy){
          const p=P(u,1);p.y+=dy;return p;
        }
        for(let i=0;i<seg;i++){
          const u=2*i/seg-1,v=u+2/seg;
          for(const [dy,col,size] of [[-.093,wood,.216],[-.207,blue,.145],[-.293,gold,.052]])
            beam(fascia(u,dy),fascia(v,dy),size,col,box);
        }
        const n=Math.round((short?D:W)*9.9);
        for(let i=0;i<=n;i++){
          const p=fascia(2*i/n-1,-.008);
          const alongX=short!==side;
          tube(i%3?tiles:0xc06132,p.x,p.y,p.z,.157,.216,.157,alongX?0:PI/2,0,alongX?PI/2:0);
          if(side||i%2!==0)continue;
          const t=d*.114;
          bead(gold,p.x+(alongX?t:0),p.y,p.z+(alongX?0:t),.078,.078,.078);
        }
      }
      panel(false);panel(true);
      // Half-round hip mouldings, cream borders and small brass wind chimes.
      for(const f of signs){
        for(let i=0;i<16;i++){
          const hipLine=(t,dy)=>{
            const p=point(f*ridge(t),d*t);p.y+=dy;return p;
          };
          beam(hipLine(i/16,.045),hipLine((i+1)/16,.045),.16,cream,box);
          beam(hipLine(i/16,.145),hipLine((i+1)/16,.145),.113,blue);
        }
        const q=point(f,d);
        tube(ink,q.x,q.y-.415,q.z,.032,.512,.032);
        a.taper(gold,q.x,q.y-.68,q.z,.229,.213,.229);
        bead(gold,q.x,q.y-.854,q.z,.071,.128,.071);
      }
      const span=W*hip,flare=side?.55:b===hall?1.75:1.36;
      const cusp=(t,dy)=>{
        const p=point(d*hip*t,0),wing=pow(t,6);
        p.y+=dy+flare*wing;
        p[side?'z':'x']+=d*wing*1.03;
        return p;
      };
      for(let i=0;i<20;i++)for(const [dy,c,s] of [[.04,wood,.34],[.195,cream,.238],[.32,jade,.131]])
        beam(cusp(i/20,dy),cusp((i+1)/20,dy),s,c,box);
      if(side)continue;
      for(const k of signs){
        const fork=t=>V(d*(span+.18+1.61*t),b.h+b.rise+.17+flare*(.138+pow(t,3)*.772)-.423*sin(PI*t),z+k*1.1*t);
        for(let i=0;i<11;i++)beam(fork(i/11),fork((i+1)/11),.149,cream);
      }
      const Y=b.h+b.rise+.43;
      const length=b===hall?4.81:3.63;
      const curve=t=>V(d*(.99+t*length),Y+.38+.48*sin(t*PI*2+.83)+.94*pow(t,6),z);
      for(let i=0;i<22;i++){
        const p=curve(i/22),q=curve((i+1)/22);
        beam(p,q,.286-.117*i/22,i%3===2?jade:blue);
        bead(gold,p.x,p.y+.131,p.z,.144,.197,.137);
        if(i%4===0)bead(cream,p.x,p.y,p.z,.229,.224,.281);
      }
      const head=curve(0);
      bead(jade,head.x,head.y,head.z,.633,.486,.53);
      bead(cream,head.x-d*.298,head.y-.063,z,.446,.214,.467);
      for(const f of signs){
        bead(gold,head.x-d*.1,head.y+.066,z+f*.23,.14,.141,.107);
        beam(V(head.x,head.y+.13,z+f*.153),V(head.x+d*.45,head.y+.556,z+f*.278),.079,gold);
      }
    }
    if(!side){
      const y=b.h+b.rise+.4;
      tube(blue,0,y+.187,z,.732,.473,.732);
      bead(gold,0,y+.696,z,.736,.802,.736);
      a.taper(gold,0,y+1.112,z,.144,.441,.144);
    }
  }
  const geo=new T.BufferGeometry();
  geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));
  geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
  geo.setIndex(faces);geo.computeVertexNormals();
  const roofMesh=new T.Mesh(geo,mat);
  roofMesh.castShadow=roofMesh.receiveShadow=true;root.add(roofMesh);
}

function buildings(root,a,fixtures){
  const {at,box,tube,beam,bead,oct,batch,taper}=a;
  const {lamp,glow}=fixtures;
  function sign(text,x,y,z,width,height,flip=PI){
    const map=paint(1024,256,(ctx,w,h)=>{
      ctx.fillStyle='#20322d';ctx.fillRect(0,0,w,h);
      ctx.strokeStyle='#dcaa65';ctx.lineWidth=7;ctx.strokeRect(6,6,w-12,h-12);
      ctx.lineWidth=2;ctx.strokeRect(21,21,w-42,h-42);
      ctx.fillStyle='#f8d88a';ctx.shadowBlur=6;ctx.shadowColor='#2d1415';ctx.shadowOffsetY=7;
      ctx.textAlign='center';ctx.textBaseline='middle';ctx.font='bold 178px STKaiti,KaiTi,SimSun,serif';
      [...text].forEach((c,i)=>ctx.fillText(c,79+866*(i+.5)/text.length,132));
      ctx.fillStyle='#cb4b31';ctx.fillRect(46,125,26,67);
    });
    box(gold,x,y,z+.091,width+.117,height+.129,.195);
    const glyph=batch(new T.PlaneGeometry(),new T.MeshBasicMaterial({map,toneMapped:false}));
    glyph(0xffffff,x,y,z-.012,width,height,0.01,0,flip);
  }
  function post(x,z,y,h,d){
    oct(slate,x,y+.102,z,d*1.79,.201,d*1.79);
    oct(stone,x,y+.257,z,d*1.51,.128,d*1.51);
    tube(red,x,y+(h+.26)/2,z,d,h-.26,d);
    for(const t of [.378,h-.739,h-.193]){
      tube(gold,x,y+t,z,d*1.08,.049,d*1.08);
      tube(lacquer,x,y+t-.079,z,d*1.12,.106,d*1.12);
    }
  }
  function bracket(x,y,z,sz=1){
    for(let i=0;i<3;i++){
      const b=sz*(.55+i*.275);
      box([lacquer,jade,wood][i],x,y+sz*(i*.174),z,b,sz*.154,b*.94);
      for(const d of signs){
        box(gold,x+d*b*.39,y+sz*(i*.174+.082),z,.097*sz,sz*.15,b+.071);
        box(blue,x+d*b*.397,y+sz*(i*.174+.071),z,.149*sz,sz*.169,b+.03);
      }
    }
  }
  function border(x,y,z,w,d){
    for(const f of signs){
      for(const [dy,h,c] of [[0,.41,blue],[.267,.118,lacquer],[.391,.096,gold]]){
        box(c,x,y+dy,z+d*f*.5,w,.003+h,.234);
        box(c,x+w*f*.5,y+dy,z,.234,h,d);
      }
      const n=Math.round(w/.43);
      for(let i=1;i<n;i++){
        const X=x+w*(i/n-.5);
        box(gold,X,y,z+d*f*.5,.219,.219,.257,0,0,PI/4);
        box(red,X,y,z+d*f*.5,.148,.148,.269,0,0,PI/4);
      }
    }
  }

  // Entrance hall with carved paired braces and open, studded gate leaves.
  at();
  const doorRing=batch(new T.TorusGeometry(.171,.024,5,16));
  for(const b of wings){
    box(0xaf5b3d,b.x,b.h/2,b.z,b.w,b.h,b.d);
    box(slate,b.x,.23,b.z,b.w+.03,.46,b.d+.09);
    for(const s of signs){
      const z=b.z+s*1.91;
      for(let i=-1;i<=1;i++)post(b.x+1.57*i,z,0,5.01,.451);
      for(const k of signs){
        const x=b.x+k*.784;
        box(0xe5c9a2,x,2.428,z-.041*s,1.1,3.803,.095);
        box(ink,x,2.654,z+.02*s,.908,2.073,.068);
        glow(0xffdda2,x,2.65,z+.049*s,.813,1.893,.03);
        for(let n=-2;n<=2;n++)box(wood,x+.151*n,2.65,z+.081*s,.035,1.909,.035);
        for(let n=-3;n<=3;n++)box(wood,x,2.65+n*.277,z+.081*s,.815,.035,.035);
        box(blue,x,1.055,z+.017*s,.575,.575,.116,0,0,PI/4);
        box(gold,x,1.055,z+.029*s,.385,.385,.121,0,0,PI/4);
      }
      for(const x of [b.x-1.56,b.x,b.x+1.56])bracket(x,4.71,z);
      lamp(b.x-s*.282,3.51,z+s*.612,5.368);
      const f=Math.sign(b.x);
      post(3.07*f,45+1.5*s,0,4.92,.504);
      beam(V(3.07*f,3.55,45+1.5*s),V(1.995*f,4.606,45+1.5*s),.181,wood,box);
      beam(V(2.905*f,3.94,45+1.5*s),V(2.199*f,4.621,45+1.5*s),.054,gold,box);
    }
    const x=Math.sign(b.x)*3.094;
    box(lacquer,x,2.09,45,.218,4.109,2.739);
    for(let j=0;j<8;j++)for(let k=0;k<5;k++)
      bead(gold,x-Math.sign(b.x)*.114,.438+j*.476,43.99+k*.5,.084,.083,.083);
    doorRing(gold,x-Math.sign(x)*.164,1.863,45.64,1,1,1,0,PI/2);
  }
  border(0,4.666,45,13.68,4.11);
  box(wood,0,5.173,45,14.61,.592,4.71);
  box(lacquer,0,5.589,45,15.01,.243,5.595);
  for(let i=-18;i<=18;i++) box(i%2?gold:wood,i*.4,5.469,45,.136,.166,5.697);
  sign('开元寺',0,4.997,42.49,3.907,1.027);

  // Granite podium, six real treads, stone handrails and the timber cloister.
  for(const b of steps){
    box(stone,0,b.h/2,b.z,b.w,b.h,b.d);
    box(edge,0,b.h-.019,b.z-.148,b.w+.063,.045,.126);
  }
  box(granite,0,.429,73.11,20.12,.858,13.91);
  for(const s of signs){
    const x=s*3.88;
    beam(V(x,.042,63.69),V(x,.914,66.15),.296,granite,box);
    beam(V(x,.648,63.69),V(x,1.52,66.15),.135,edge,box);
    for(let i=0;i<6;i++){
      const z=63.76+i*.455;
      box(stone,x,.34+i*.152,z,.145,.674,.145);
    }
    for(let i=0;i<14;i++){
      box(granite,s*10.033,.409,66.65+i*.98,.173,.74,.96);
      box(stone,s*10.086,.83,66.65+i*.98,.206,.154,.969);
    }
    for(let i=0;i<20;i++)
      box(stone,i*1.01-9.595,.418,73.11+s*6.927,.996,.698,.185);
  }
  for(let i=0;i<12;i++)for(let k=0;k<18;k++)
    box(i%3===1?stone:0xb9ac94,1.124*(k-8.5),.908,73.11+(i-5.5)*1.167,1.118,.121,1.163);
  box(0xa64c2e,0,3.579,73,16.47,5.218,7.82);
  for(const s of signs){
    const z=73+3.939*s;
    box(wood,0,3.153,z,16.12,4.255,.087);
    for(let i=0;i<14;i++){
      const x=(i-6.5)*1.125;
      const door=abs(x)<2.31;
      box(door?0x811e18:0x71332a,x,3.163,z+s*.06,1.081,4.169,.115);
      box(wood,x,3.58,z+s*.142,.957,2.676,.066);
      glow(i%4?0xffe4b3:0xffbd66,x,3.58,z+s*.178,.831,2.565,.025);
      for(let k=-2;k<=2;k++)box(lacquer,x+k*.156,3.58,z+s*.218,.045,2.58,.045);
      for(let k=-2;k<=2;k++)box(lacquer,x,3.58+k*.433,z+s*.216,.871,.052,.05);
      for(const r of [-1,0,1]){
        box(wood,x,3.58+r*.855,z+s*.241,.399,.399,.036,0,0,PI/4);
        box(gold,x,3.58+r*.855,z+s*.245,.303,.303,.048,0,0,PI/4);
        box(red,x,3.58+r*.855,z+s*.261,.225,.225,.023,0,0,PI/4);
      }
      box(gold,x,1.668,z+s*.125,.816,.906,.064);
      box(lacquer,x,1.668,z+s*.137,.75,.837,.069);
      box(jade,x,1.668,z+s*.188,.387,.387,.06,0,0,PI/4);
      if(door)bead(gold,x+.382*(i%2?-1:1),2.112,z+s*.283,.125,.125,.125);
    }
    for(const dy of [1.11,4.92])box(stone,8.271*s,dy,73,.109,.198,7.83);
    for(let i=-2;i<=2;i++){
      const z=73+i*1.476;
      box(cream,8.239*s,3.04,z,.147,3.468,1.349);
      box(wood,8.34*s,3.297,z,.094,2.43,1.144);
      glow(0xffd886,8.4*s,3.297,z,.045,2.25,1.06);
      for(let k=-3;k<=3;k++) box(wood,8.45*s,3.297,z+k*.156,.051,2.34,.046);
      for(let k=-2;k<=2;k++) box(wood,8.45*s,3.297+k*.416,z,.051,.049,1.064);
    }
    for(const x of [-6.21,-3.145,3.145,6.21])lamp(x,4.04,73+s*5.565,5.989);
  }
  for(const p of pillars){
    post(p.x,p.z,.97,5.105,.494);
    bracket(p.x,5.386,p.z,1.31);
    for(const s of signs){
      beam(V(p.x,4.515,p.z),V(p.x+s*.978,5.504,p.z),.181,wood,box);
      beam(V(p.x+s*.125,4.835,p.z),V(p.x+s*.742,5.509,p.z),.082,gold,box);
    }
  }
  border(0,5.509,73,17.74,10.89);
  box(wood,0,5.981,73,19.15,.441,11.759);
  box(lacquer,0,6.302,73,20.54,.225,12.687);
  for(let i=-27;i<=27;i++)box(i%3?0x883326:gold,i*.368,6.29,73,.127,.172,13.184);
  sign('大雄宝殿',0,5.434,67.151,4.183,1.132);
  for(const b of walls){
    const east=b.d>b.w;
    box(0xdcc5a5,b.x,b.h/2,b.z,b.w,b.h-.254,b.d);
    for(const [dy,c,t] of [[.147,slate,.135],[.358,granite,.075],[b.h-.429,wood,.067],[b.h-.275,tiles,.29],[b.h-.083,blue,.118]])
      box(c,b.x,dy,b.z,b.w+(east?t:0),.198,b.d+(east?0:t));
    const n=Math.floor(max(b.w,b.d)/3.13);
    for(let i=0;i<=n;i++){
      const q=(i/n-.5);
      box(0xa0422a,b.x+(east?0:q*b.w),b.h*.476,b.z+(east?q*b.d:0),.623,b.h*.974,.624);
    }
    if(b.z===45)for(let i=0;i<n;i++){
      const x=b.x+((i+.5)/n-.5)*b.w;
      for(const s of signs){
        const z=b.z+s*.26;
        box(red,x,1.574,z,1.15,1.15,.115,0,0,PI/4);
        box(wood,x,1.574,z+s*.056,.987,.987,.116,0,0,PI/4);
        for(let k=-2;k<=2;k++)box(cream,x+k*.16,1.574,z+s*.136,.055,1.3-.321*abs(k),.056);
      }
    }
  }
  for(const p of aislePillars){
    post(p.x,p.z,0,3.17,.281);
    bracket(p.x,2.93,p.z,.704);
    if(p.z>49&&p.z<78)lamp(p.x-Math.sign(p.x)*.21,2.229,p.z,3.091,.62);
  }
  for(const b of arcades){
    box(wood,b.x,3.252,b.z,b.w-.3,.332,b.d-.327);
    box(gold,b.x,3.1,b.z,b.w-.28,.038,b.d-.312);
  }
}

function court(root,a,{glow,lamp,lamps}){
  const {at,box,oct,tube,taper,bead,beam,limb}=a;
  // Carved stone lions facing outwards beside the entrance.
  for(const s of signs){
    at(s*4.78,0,41.98,-.189*s);
    box(slate,0,.091,0,1.38,.183,1.254);
    box(stone,0,.332,0,1.244,.302,1.129);
    box(edge,0,.535,0,1.387,.127,1.238);
    box(granite,0,.627,0,1.301,.081,1.16);
    bead(granite,0,1.108,.131,.85,.995,1.001);
    bead(stone,0,1.363,-.119,.803,.825,.819);
    for(const d of signs){
      bead(stone,d*.319,.949,.293,.427,.618,.556);
      bead(edge,d*.279,1.074,-.265,.246,.784,.289,0,0,.213*d);
      bead(stone,d*.308,.769,-.419,.344,.206,.406);
      bead(granite,d*.305,1.935,-.079,.315,.349,.292);
      bead(slate,d*.146,1.796,-.541,.188,.153,.105);
      bead(cream,d*.149,1.806,-.578,.104,.099,.074);
      bead(slate,d*.151,1.81,-.607,.047,.061,.046);
    }
    bead(stone,0,1.755,-.238,.75,.694,.704);
    for(let i=0;i<12;i++){
      const t=tau*i/12;
      bead(i%2?stone:granite,.386*cos(t),1.757+.374*sin(t),-.297,.222,.221,.219);
    }
    bead(edge,0,1.675,-.577,.445,.226,.245);
    bead(granite,0,1.71,-.66,.217,.14,.136);
    bead(slate,0,1.54,-.559,.323,.114,.149);
    bead(stone,0,1.468,-.448,.441,.152,.32);
  }
  at();
  for(const [x,z] of lanterns){
    for(const [c,y,w,h] of [[slate,.098,.761,.186],[stone,.23,.631,.12],[granite,.58,.36,.647],[stone,.98,.623,.174],
        [slate,1.102,.756,.079],[slate,1.595,.871,.126],[edge,1.771,.128,.219]])oct(c,x,y,z,w,h,w);
    glow(0xffc666,x,1.319,z,.406,.371,.406);
    for(const d of signs)for(const f of signs)box(wood,x+d*.221,1.329,z+f*.221,.058,.404,.058);
    taper(stone,x,1.696,z,.814,.157,.814);
    bead(gold,x,1.922,z,.156,.211,.156);
    lamps.push({x,y:1.267,z});
  }
  // Bronze tripod censer and openwork lid.
  at(0,0,60.3);
  oct(slate,0,.082,0,2.21,.161,2.21);oct(stone,0,.174,0,2.04,.047,2.04);
  const bronze=0x695133,bronzePatina=0x456355;
  for(let i=0;i<3;i++){
    const t=tau*i/3;
    beam(V(.59*sin(t),.203,.59*cos(t)),V(.428*sin(t),.96,.428*cos(t)),.155,bronze);
    bead(bronzePatina,.596*sin(t),.28,.596*cos(t),.289,.133,.254);
  }
  bead(bronzePatina,0,1.121,0,1.509,.918,1.509);
  for(const h of [1.037,1.197,1.41])tube(bronze,0,h,0,1.513,.064,1.513);
  tube(ink,0,1.571,0,1.33,.073,1.33);
  for(let i=0;i<21;i++){
    const t=tau*i/21;
    box(gold,.752*cos(t),1.126,.752*sin(t),.087,.087,.085,0,-t,PI/4);
    tube(red,.294*cos(t),1.94,.294*sin(t),.025,.739,.025);
    glow(0xff6120,.294*cos(t),2.315,.294*sin(t),.026,.051,.026);
  }
  for(const d of signs){
    const p=t=>V(d*(.634+.332*sin(t*PI)),1.155+.561*t,0);
    for(let i=0;i<9;i++)beam(p(i/9),p((i+1)/9),.097,bronze);
  }
  for(const [x,z,d,scale] of grove){
    at(x,0,z,0,scale);
    for(let i=0;i<13;i++){
      const t=i*tau/13,r=.83+.24*sin(i*2.13);
      const end=V(r*cos(t),-.02,r*sin(t));
      beam(end,V(.244*cos(t),.8,.247*sin(t)),.156,0x48352a,limb);
    }
  }
}

function lighting(a){
  const {box,bead,tube,taper,batch}=a,lamps=[];
  const mat=new T.MeshStandardMaterial({emissive:0xff9636,emissiveIntensity:.27,roughness:.65});
  const glow=batch(new T.BoxGeometry(),mat);
  const bulb=batch(new T.SphereGeometry(.5,12,8),mat);
  const lamp=(x,y,z,cap,size=1)=>{
    tube(wood,x,(y+cap)/2,z,.025,cap-y,.025);
    bulb(0xff802d,x,y,z,.563*size,.739*size,.563*size);
    for(const f of signs){
      tube(lacquer,x,y+.324*f*size,z,.313*size,.084*size,.313*size);
      tube(gold,x,y+.296*f*size,z,.366*size,.043*size,.366*size);
    }
    bead(gold,x,y-.408*size,z,.109*size,.109*size,.109*size);
    taper(red,x,y-.624*size,z,.106*size,.295*size,.106*size);
    lamps.push({x,y:y-.13,z});
  };
  return {lamp,glow,lamps,mat};
}

function incense(root){
  const tex=paint(64,64,c=>{
    const g=c.createRadialGradient(32,32,0,32,32,32);
    g.addColorStop(0,'rgba(246,231,206,.8)');
    g.addColorStop(.32,'rgba(244,226,202,.48)');
    g.addColorStop(1,'rgba(226,208,188,0)');
    c.fillStyle=g;c.fillRect(0,0,64,64);
  });
  const smoke=new T.InstancedMesh(new T.PlaneGeometry(),new T.MeshBasicMaterial({
    map:tex,transparent:true,depthWrite:false,side:T.DoubleSide,opacity:.16
  }),48);
  smoke.frustumCulled=false;
  root.add(smoke);
  const dummy=new T.Object3D();
  return time=>{
    for(let i=0;i<48;i++){
      const f=(i/48+time*.231)%1,k=i%3;
      dummy.position.set(.156*cos(k*2)+f*(.29*sin(7*f+time)+.681*f),2.3+f*2.91,60.3+.186*sin(k*2)+.216*f*cos(6*f-time));
      dummy.rotation.y=PI*k/3;
      dummy.scale.setScalar((.149+f*.867)*min(1,4*(1-f)));
      dummy.updateMatrix();smoke.setMatrixAt(i,dummy.matrix);
    }
    smoke.instanceMatrix.needsUpdate=true;
  };
}

export function createTemple(scene){
  const root=new T.Group();
  root.name='开元寺 · 双塔与大雄宝殿';
  const a=workshop(root),fixtures=lighting(a);
  for(const b of towers)pagoda(a,b.x,b.z,b.scale);
  a.at();
  buildRoofs(root,a);buildings(root,a,fixtures);court(root,a,fixtures);
  trees(a,grove);
  a.flush();
  const drift=incense(root);
  scene.add(root);
  const update=(time,{day=0,night=0}={})=>{
    fixtures.mat.emissiveIntensity=.54-.471*day+.755*night;
    drift(time);
  };
  update(0);
  return {lamps:fixtures.lamps,update};
}
