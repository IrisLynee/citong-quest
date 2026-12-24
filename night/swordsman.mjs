import * as THREE from 'three';

const {sin,cos,abs,min,max,pow,PI}=Math;
const TAU=PI*2, V=THREE.Vector3;
const clamp=(a,l=0,h=1)=>min(h,max(l,a));
const mix=(a,b,t)=>a+(b-a)*t;
const ease=t=>{t=clamp(t);return t*t*(3-2*t)};
const forward=new V(0,0,-1);

function joint(parent,x,y,z,name) {
  const n=new THREE.Group();
  n.position.set(x,y,z);
  n.name=name;
  parent.add(n);
  return n;
}

// Bake the cloth, cords, stitching and fittings belonging to each rigid part
// into a single coloured geometry. Sections run upwards from the hem.
function tailoring() {
  const batches=new Map();
  const mat=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.67,metalness:.09,side:THREE.DoubleSide});
  function batch(node){
    if(!batches.has(node)) batches.set(node,{v:[],f:[],c:[],seams:[]});
    return batches.get(node);
  }
  function grid(node,color,rows,cols,fn) {
    const {v,f,c,seams}=batch(node), start=v.length/3, tint=new THREE.Color(color);
    for(let i=0;i<=rows;i++) for(let j=0;j<=cols;j++) {
      const [x,y,z,k=1,g=k,bv=k]=fn(i,j/cols);
      v.push(x,y,z);
      c.push(tint.r*k,tint.g*g,tint.b*bv);
      if(j===cols){
        const end=v.length-3,start=end-cols*3;
        if(abs(x-v[start])+abs(y-v[start+1])+abs(z-v[start+2])<.000001)seams.push([start,end]);
      }
      if(i<rows&&j<cols) {
        const a=start+i*(cols+1)+j, b=a+cols+1;
        f.push(a,b,a+1,a+1,b,b+1);
      }
    }
  }
  function loft(node,col,sections,pleat=0,count=24,shape=null){
    grid(node,col,sections.length-1,count,(i,s)=>{
      const [y,w,d=w,dx=0,dz=0]=sections[i],a=s*TAU;
      const fold=sin(a*10+y*3.5)+.35*sin(a*17-y*4), r=1+fold*pleat;
      const p=[dx+w*r*sin(a),y,dz-d*r*cos(a),1+fold*pleat*2];
      return shape?shape(p,a,i):p;
    });
  }
  function ell(node,col,x,y,z,w,h,d,ang=0,count=14) {
    const n=max(6,Math.round(count*.5));
    grid(node,col,n,count,(i,s)=>{
      const b=PI*(i/n-.5), xx=w*sin(s*TAU)*cos(b), yy=h*sin(b);
      return [x+xx*cos(ang)-yy*sin(ang),y+xx*sin(ang)+yy*cos(ang),z-d*cos(s*TAU)*cos(b)];
    });
  }
  function cord(node,col,r,path,n=0,sides=6) {
    const line=path.map(p=>new V(...p));
    const pts=n && line.length>2 ? new THREE.CatmullRomCurve3(line).getPoints(n):line;
    let up=new V(1,0,0);
    const frames=pts.map((p,i)=>{
      const d=pts[min(i+1,pts.length-1)].clone().sub(pts[max(0,i-1)]).normalize();
      if(abs(up.dot(d))>.98) up.set(0,0,1);
      const w=new V().crossVectors(d,up).normalize();
      up=new V().crossVectors(w,d).normalize();
      return [up,w];
    });
    grid(node,col,pts.length-1,sides,(i,s)=>{
      const [u,w]=frames[i],rad=typeof r==='number'?r:r(i/(pts.length-1));
      return pts[i].clone().addScaledVector(u,rad*cos(s*TAU)).addScaledVector(w,-rad*sin(s*TAU)).toArray();
    });
  }
  function finish(){
    for(const [node,{v,c,f,seams}] of batches) {
      const geo=new THREE.BufferGeometry();
      geo.setAttribute('position',new THREE.Float32BufferAttribute(v,3));
      geo.setAttribute('color',new THREE.Float32BufferAttribute(c,3));
      geo.setIndex(f);
      geo.computeVertexNormals();
      // Continuity across each closed tube or loft's angular seam.
      const n=geo.attributes.normal.array;
      for(const [a,b] of seams){
        const x=n[a]+n[b],y=n[a+1]+n[b+1],z=n[a+2]+n[b+2];
        const len=Math.hypot(x,y,z)||1;
        n[a]=n[b]=x/len;n[a+1]=n[b+1]=y/len;n[a+2]=n[b+2]=z/len;
      }
      const mesh=new THREE.Mesh(geo,mat);
      mesh.name=node.name+' · 衣饰';
      mesh.castShadow=true;
      mesh.receiveShadow=true;
      node.add(mesh);
    }
  }
  return {grid,loft,ell,cord,finish};
}

export function makeFighter(role='hero'){
  const hero=role==='hero', mask=role==='rival', musician=role==='witness', captain=role==='captain';
  const armed=!musician&&!captain;
  const silk=hero?0x264259:mask?0x651f28:captain?0x9d4f29:0x90c9bd;
  const shadow=hero?0x122135:mask?0x331826:captain?0x4d3027:0x357470;
  const lining=hero?0x39637c:mask?0x972e29:captain?0xe0b177:0xc8e8d9;
  const braid=hero?0xe04324:mask?0xb97a40:captain?0x416264:0x265456;
  const gold=captain?0xaf8047:0xd69d50,bright=captain?0xd9be92:0xf6d78a,leather=0x36201b,boot=0x241d21,metal=0x354054;
  const ink=0x17111e,hair=captain?0x534432:musician?0x29212a:0x1d1b29,lock=captain?0x978372:musician?0x88766e:0x413542;
  const skin=captain?0xc78a65:hero?0xedb28d:musician?0xe0a07b:0xce885e,lips=captain?0x8e503b:0xad5648;
  const root=new THREE.Group();
  root.name=hero?'游侠':mask?'蓑衣客':captain?'船主':'吹笛人';
  const pelvis=joint(root,0,.935,0,'腰胯');
  const back=joint(pelvis,0,.073,0,'胸脊');
  const head=joint(back,0,.524,-.017,'头颈');
  const skirt=joint(pelvis,0,0,0,'袍摆');
  const {grid,loft,ell,cord,finish}=tailoring();
  const nodes=[];
  const trim=(p,y,r,z,th=.008,col=gold)=>loft(p,col,[[y,r,z],[y+th,r,z]]);
  // The outer lapel wraps right over left, with soft gathers above the sash.
  const cut=hero?1:captain?1.01:musician?.89:1.035;
  const chest=[[-.03,.156,.112],[.056,.145,.109],[.097,.155,.126],[.11,.169,.127],
    [.126,.158,.125],[.152,.16,.116],[.176,.151,.115],[.202,.154,.116],
    [.232,.163,.121],[.269,.172,.128],[.307,.185,.135],[.344,.193,.136],
    [.389,.198,.125],[.418,.204,.116],[.46,.168,.101],[.49,.067,.076]];
  function fit(y,a){
    let i=1;
    while(i<chest.length-1&&chest[i][0]<y)i++;
    const [ya,w0,d0]=chest[i-1],[yb,w1,d1]=chest[i],t=clamp((y-ya)/(yb-ya));
    const folds=.036*sin(a*7+y*8)+.017*sin(13*a-y*16)+.015*sin(5*a+y*57);
    const tension=sin(a*3+y*97)*.035*ease((.279-y)/.131);
    const r=folds+tension;
    return [mix(w0,w1,t)*cut*sin(a)*(1+r),y,-mix(d0,d1,t)*cos(a)*(1+r),1+r*3.7];
  }
  loft(back,silk,chest,0,44,([,y],a)=>fit(y,a));
  loft(back,skin,[[.43,.062,.061,0,-.014],[.515,.059,.062,0,-.009],
    [.564,.051,.058,0,-.006],[.603,.049,.043,0,-.012],[.625,.012,.015,0,-.023]],0,28,
    (p,a,i)=>{p[3]=[.6,.76,.84,.93,1][i]+.05*sin(a*3);return p});
  for(const side of [-1,1]){
    const crossing=side===1;
    const wrap=(t,u,r)=>{
      const y=.47-t*(crossing?.375:.124),a=side*(.75-(crossing?2.175:.78)*t+u*(.191+.043*t));
      const p=fit(y,a),width=(crossing?.011:.0065-.015*ease((t-.79)/.21))+.006*cos(1.5*u)+r;
      p[0]+=width*sin(a);p[2]-=width*cos(a);return p;
    };
    grid(back,crossing?shadow:lining,22,8,(i,s)=>wrap(i/22,2*s-1,0));
    for(const edge of [-1,1])grid(back,edge===1?gold:lining,22,2,(i,s)=>wrap(i/22,edge*(.845+s*.12),.0018));
    if(!captain)for(let j=3;j<15;j++){
      const x=(j+.5)/16;
      grid(back,musician?lining:gold,2,2,(i,s)=>wrap(x+.022*(i-1),(.17-abs(i-1)*.13)*(s*2-1),.0013));
    }
    const w=side*cut;
    ell(back,musician?silk:shadow,.152*w,.426,0,.099,.055,.102,-.23*side,20);
    if(armed)for(let i=0;i<3;i++){
      const x=(.166+i*.026)*w,y=.464-i*.01;
      const arch=[[x,y-.074,-.104],[x,y-.01,-.065],[x,y+.015,0],[x,y-.01,.07],[x,y-.074,.106]];
      cord(back,i===2?gold:metal,t=>.011*sin(t*PI)**.44,arch,14);
      if(i===2)ell(back,bright,x,y-.041,-.094,.007,.007,.006,0,8);
    }
    const fold=[[.125*w,.455,.069],[.166*w,.391,.078],[.139*w,.288,.085],[.126*w,.213,.076],[.071*w,.126,.11]];
    cord(back,lining,.011,fold,12);
    cord(back,gold,.0028,fold.map(([x,y,z])=>[x-.013*side,y,z+.006]),12);
    if(!captain)for(let i=0;i<6;i++){
      const t=.155+i*.034;
      cord(back,gold,.002,[[w*.029,t,.131],[w*.083,t+.02,.114],[w*.095,t+.041,.108]],5,4);
    }
  }
  const collar=hero?[0x781e22,0xb63123,0xb8281b]:mask?[shadow,0x7d3731,0xab6644]:captain?[shadow,braid,0x486667]:[shadow,0x42857e,lining];
  loft(back,collar[2],[[.395,.127,.115],[.436,.128,.118],[.486,.092,.096],[.52,.076,.081],[.523,.053,.051]],.004,40);
  for(let k=0;k<3;k++){
    const y=.436+.026*k;
    const line=(p,a)=>{p[1]+=.012*sin(a+k*.72)-.029*cos(a)+.005*sin(2*a-k);return p;};
    loft(back,collar[k],[[y-.018,.143-.013*k,.131-.008*k],[y,.148-.012*k,.135-.008*k],[y+.022,.136-.011*k,.124-.008*k],[y+.037,.088-.012*k,.089-.008*k]],.003,44,line);
    loft(back,k===2?gold:collar[k],[[y+.02,.14-.011*k,.127-.008*k],[y+.023,.138-.011*k,.126-.008*k]],0,44,line);
  }
  loft(back,musician?braid:leather,[[-.026,.187,.139],[.021,.173,.135],[.099,.165,.13]]);
  trim(back,.076,.171,.136,.014,gold);
  trim(back,-.018,.19,.141,.008,bright);
  trim(back,.021,.18,.14,.034,shadow);
  if(captain){
    // A coil of working rope tucked under a tied woven sash.
    for(let i=0;i<4;i++){
      const loop=Array.from({length:25},(_,j)=>{
        const a=j*TAU/24;
        return [-.162+.064*sin(a),-.038+.092*cos(a),-.115-.01*i-.018*sin(a)];
      });
      cord(back,i%2?gold:bright,.008,loop);
    }
    cord(back,braid,.016,[[-.16,.095,-.084],[-.168,.065,-.172],[-.175,.037,-.171],[-.163,.012,-.093]],9);
    ell(back,braid,0,.035,-.149,.047,.038,.022);
    for(const s of [-1,1])cord(back,braid,t=>.018-.009*t,[[0,.034,-.152],[s*.048,-.022,-.166],[s*.071,-.107+s*.028,-.173]],8);
  }else for(let i=0;i<20;i++){
    const t=TAU*i/20;
    ell(back,i%2?gold:bright,.181*sin(t),.04,.141*cos(t),.009,.011,.009,0,8);
  }
  if(!captain)for(const s of [-1,1]) {
    ell(back,metal,0,.037,s*.14,.065,.05,.019);
    ell(back,gold,0,.037,s*.154,.049,.041,.011);
    ell(back,0x237469,0,.037,s*.162,.022,.025,.012);
  }
  // Project eyelids, cheek shading and lips onto the same sculpted face.
  // Values are in metres in head-local space. Avoid a raised centre seam.
  const older=captain||musician;
  const eyeR=hero?.021:mask?.020:.0195, eyeY=.121, mouthY=.065;
  const profile=[
    [.012,.001,.008,-.061],[.015,.017,.023,-.059],[.02,.028,.035,-.052],
    [.032,.041,.049,-.043],[.051,.056,.066,-.032],[.078,.07,.081,-.0195],
    [.101,.078,.092,-.008],[.131,.08,.096,-.002],[.161,.081,.099,-.002],
    [.192,.081,.097,.002],[.217,.075,.088,.009],[.241,.059,.069,.014],
    [.254,.038,.05,.016],[.263,.001,.001,.019]
  ];
  function section(y){
    let i=1;
    while(i<profile.length-1&&profile[i][0]<y)i++;
    const a=profile[i-1],b=profile[i],u=clamp((y-a[0])/(b[0]-a[0]));
    const jaw=1+ease((.102-y)/.081)*(captain?.18:mask?.12:musician?.082:0);
    return [mix(a[1],b[1],u)*jaw,mix(a[2],b[2],u),mix(a[3],b[3],u)];
  }
  const hill=(x,y)=>Math.exp(-x*x-y*y);
  function sculpt(x,y,surface){
    const u=abs(x);
    const brow=hill((u-.032)/.029,(y-.145)/.0115);
    const socket=hill((u-.034)/.024,(y-.122)/.012);
    const cheek=hill((u-.05)/.021,(y-.099)/.016);
    const nose=hill(x/(captain?.012:.009),(y-.11)/.033);
    const tip=hill(x/.010,(y-.094)/.0091);
    const wing=hill((u-.0115)/.0058,(y-.089)/.0051);
    const lip=hill(x/.021,(y-.065)/.01);
    const chin=hill(x/.026,(y-.032)/.012);
    const ridge=.0034*brow-.0041*socket+.004*cheek+.015*nose+.013*tip+.0072*wing+.004*lip+.004*chin;
    if(!surface)return ridge;
    const tint=(1-.105*socket-.11*nose-.137*wing-.08*lip-.199*hill(x/.014,(y-.084)/.0039)
      -.096*hill(x/.03,(y-.051)/.005)+.10*cheek+.095*tip+.04*brow);
    const flush=cheek*.14+socket*.13+wing*.102+lip*.19;
    return [ridge,tint,tint*(1-flush),tint*(1-flush*.65)];
  }
  function faceZ(x,y){
    const [w,d,o]=section(y);
    return o-d*pow(max(0,1-(x/w)**2),.383)-sculpt(x,y);
  }
  const ys=[.012,.015,.02,.024,.028,.032,.038,.044,.05,.055,.059,.062,.065,.068,.072,.077,.081,.084,.086,.088,.09,.092,.094,.096,.099,.103,.107,.111,.115,.119,.123,.127,.131,.135,.14,.145,.15,.156,.163,.172,.185,.2,.22,.237,.245,.254,.263];
  grid(head,skin,ys.length-1,84,(i,s)=>{
    const y=ys[i],[w,d,o]=section(y);
    const t=s*2-1, a=PI*(.56*t+.44*t**3),x=w*sin(a),c=cos(a);
    if(c<=0)return [x,y,o-d*c,.76+.2*ease((y-.03)/.105)];
    const [height,r,g,b]=sculpt(x,y,true);
    const value=(.82+.18*ease((y-.026)/.065))*(1-.94*ease((y-.184)/.009));
    return [x,y,o-d*pow(c,.766)-height,r*value,g*value,b*value];
  });
  if(hero){
    // A faint scratch under one eye and a swept fringe.
    cord(head,0xc68167,t=>.00112*sin(t*PI),[[.047,.112],[.051,.1],[.055,.091]].map(([x,y])=>[x,y,faceZ(x,y)-.00063]),10,4);
    for(let k=0;k<4;k++){
      const u=k*.0037;
      const lockPath=[[.017+u,.226,-.04],[.021+u,.205,-.087],[.011+u,.186,-.103],[-.012+u*.53,.172+u*.27,-.111],[-.024+u,.154+u*.5,-.109]];
      cord(head,k===1?lock:hair,t=>.0048*(1-t*t),lockPath,15,6);
    }
  }
  const eyes=joint(head,0,eyeY,0,'眼睑');
  const faceLine=(col,rad,xy,z=.0015,n=9)=>cord(head,col,rad,xy.map(([x,y])=>[x,y,faceZ(x,y)-z]),n,5);
  const iris=hero?0x775037:musician?0x705338:captain?0x513325:0x64332b;
  for(const s of [-1,1]){
    ell(head,skin,s*.079,.105,.0005,.013,.028,.016,.15*s,16);
    ell(head,captain?0x9a5437:0xc17a5d,s*.086,.108,-.006,.007,.0175,.011,.18*s);
    cord(head,skin,t=>.0033*(1-.72*t),[[s*.085,.095,-.013],[s*.084,.114,-.017],[s*.09,.123,-.01],[s*.092,.105,-.01]],8);
    const eyePoint=(u,v,depth=0)=>{
      const x=s*(.034+eyeR*u), shape=max(0,1-u*u),lift=hero?.003:mask?.004:captain?-.001:.001;
      const cy=eyeY+u*lift;
      const y=cy+(v<0?.0053:hero?.0079:mask?.005:.0065)*v*shape**.78;
      return [x,y-eyeY,faceZ(x,y)-.0012-.0034*shape*(1-.49*v*v)-depth];
    };
    grid(eyes,0xfff0de,6,18,(i,t)=>[...eyePoint(t*2-1,i/3-1),1-.36*(i/6)**2-.17*abs(t*2-1)]);
    // Clip iris and pupil inside the almond of the eye, even in profile.
    for(const [size,color,offset] of [[.0081,0x261a22,.00031],[.0068,iris,.00053],[.0047,ink,.00076]]){
      grid(eyes,color,6,14,(i,t)=>{
        const u=(size*(t*2-1)-.0012)/eyeR;
        const half=size*Math.sqrt(max(0,1-(t*2-1)**2));
        const v=clamp((.0002+half*(i/3-1))/(i>3?.0073:.005),-.984,.98);
        return [...eyePoint(u,v,offset),1.33-(i/6)*.89];
      });
    }
    for(const [u,v,size] of [[-.064+.142*s,.405,.00165],[-.035-.21*s,-.54,.00074]]){
      const [x,y,z]=eyePoint(u,v,.00126);
      ell(eyes,0xfff8e6,x,y,z,size,size,size*.55,0,8);
    }
    const lid=(v,z,n)=>Array.from({length:n},(_,i)=>eyePoint(i/(n-1)*2-1,v,z));
    cord(eyes,hair,t=>.00046+.00137*sin(t*2.8),lid(1,.00089,18),0,5);
    cord(eyes,0x764238,t=>.00028+.00054*t,lid(-1,.00059,14),0,4);
    faceLine(captain?0x814934:0xab624b,t=>.00089*sin(.1+t*2.99),[[.017*s,.124],[.028*s,.132],[.042*s,.1335],[.057*s,.126]],.0009,13);
    if(older)for(let k=0;k<2;k++){
      faceLine(captain?0x8c5036:0xae7059,t=>.00075*sin(t*PI),[[.049*s,.117-k*.004],[.058*s,.116-k*.005],[.066*s,.112-k*.005]],.0008);
    }
    const start=captain?.141:musician?.145:mask?.135:.139;
    const crest=hero?.152:mask?.151:.149;
    grid(head,hair,3,19,(i,t)=>{
      const x=s*(.012+t*.053),y=start+(crest-start)*sin(t*2.31)-.005*ease((t-.62)/.38);
      const h=(.0032+.0016*sin(t*PI))*(1-.89*t**2.1),Y=y+(i/1.5-1)*h;
      return [x,Y,faceZ(x,Y)-.00128-.0016*sin(i/3*PI),.66+.48*i/3];
    });
    for(let j=0;j<2;j++){
      const path=[[.013,start+j*.002],[.028,mix(start,crest,.6)+j*.002],[.048,crest+j*.0018],[.064,(start+crest)*.5-.001]];
      faceLine(older?lock:0x42313a,t=>.00063*sin(PI*t),path.map(([x,y])=>[x*s,y]),.00329,16);
    }
    faceLine(captain?0x703a2c:0x99513e,t=>.00121*sin(.13+t*2.87),[[s*.005,.086],[s*.009,.0864],[s*.013,.087]],.00081);
  }
  const mouth=joint(head,0,mouthY,0,'唇');
  if(!mask){
    const lipsAt=(u,h,depth)=>{
      const x=u*(musician?.024:.022),corners=musician?.002:captain?-.001:.0007;
      const y=mouthY+u*u*corners+.00074*sin(abs(u)*PI*1.3);
      return [x,y-mouthY+h*(1-u*u),faceZ(x,y)-depth-.0009*(1-u*u)];
    };
    grid(mouth,0x552525,2,22,(i,t)=>lipsAt(t*2-1,(i-1)*.00118,.0015));
    for(const side of [-1,1])grid(mouth,side>0?lips:captain?0xab6050:0xce7963,4,22,(i,t)=>{
      const u=t*2-1;
      return [...lipsAt(u,side*(.00097+i*(side>0?.0006+.00029*sin(abs(u)*3.9):.00089)),.00139+.00109*sin(PI*i/4)),.93+.095*sin(i)];
    });
  }else{
    const wrap=(p,a)=>{p[1]+=.011*cos(a)+.004*sin(2*a);p[2]-=.009*cos(a)**5;return p};
    loft(head,0x211e2a,[[.002,.058,.066,0,-.02],[.023,.072,.088,0,-.02],[.064,.082,.102,0,-.021],[.098,.086,.108,0,-.017]],.016,40,wrap);
    for(let i=0;i<3;i++)loft(head,i===2?0x56434a:0x312633,[[.067+i*.014,.084,.107,0,-.02],[.07+i*.014,.085,.108,0,-.02]],.011,40,wrap);
  }
  // A shaped hairline with a widow's peak, temple locks and a swept crown.
  const crown=(a,t,offset=0)=>{
    const c=cos(a),sx=sin(a);
    const hem=.064+.116*ease((c+.19)/1.13)+.018*abs(sx)**2-(hero?.013:.008)*hill((a-.1)/.28,0);
    const ang=Math.asin(clamp((hem-.163)/.128,-1,1));
    const b=mix(ang,PI*.499,t);
    const s=a-(hero?.81:.33)*sin(PI*t)*.44;
    return [(.095+offset)*sin(s)*cos(b),.163+.125*sin(b),.013+.027*t-(.12+offset)*cos(s)*cos(b)];
  };
  grid(head,hair,13,52,(i,t)=>[...crown((t-.5)*TAU,i/13),.76+.47*sin(i/13*PI)]);
  for(const s of [-1,1]){
    const strand=[[s*.074,.175,-.052],[s*.08,.137,-.047],[s*.076,.09,-.042],[s*.068,.059,-.052]];
    cord(head,hair,t=>.009*(1-.93*t),strand,13);
    if(!captain){
      const wisps=hero?(s===1?4:2):musician?1:2;
      for(let i=0;i<wisps;i++){
        const u=i*.0037;
        const arc=[[s*(.017+u),.23,-.048],[s*(.04+u),.201,-.085],[s*(.058+u),.184,-.083],[s*(.067+u),.139,-.059],[s*(.066+u),.096,-.067],[s*(.073+u),.046+i*.015,-.065]];
        cord(head,i%2?hair:ink,t=>(i===0?.006:.0039)*(1-t**1.64),arc,14);
        if(!i)cord(head,lock,t=>.00116*sin(PI*t),arc.map(([x,y,z])=>[x,y,z-.0055]),12,4);
      }
    }
  }
  if(captain){
    // Faded linen head wrap, tied behind one ear. The moustache follows
    // the cheeks, with silver strands over a darker, tapered chin beard.
    loft(head,braid,[[.155,.094,.116,0,.014],[.207,.105,.13,0,.015],[.253,.098,.117,0,.02],[.285,.067,.076,0,.015],[.298,.001,.001]],.017,36);
    for(let i=0;i<3;i++)loft(head,i===0?shadow:braid,[[.151+i*.023,.103,.127,0,.012],[.156+i*.023,.113,.14,0,.012],[.175+i*.023,.115,.141,0,.012],[.186+i*.023,.104,.131,0,.012]],.007,40,
      (p,a)=>{p[1]+=.017*sin(a+i*.38);return p;});
    ell(head,braid,-.085,.162,.108,.043,.036,.038);
    for(const s of [-1,1]){
      cord(head,braid,t=>.021-.011*t,[[-.085,.163,.108],[-.12+s*.017,.102,.127],[-.14+s*.034,.021+s*.032,.14]],9);
      cord(head,lock,t=>.014-.01*t,[[s*.082,.168,-.047],[s*.081,.097,-.034],[s*.06,.058,-.057],[s*.026,.027,-.093]],10);
      cord(head,hair,t=>.011-.004*t,[[s*.002,.08,-.104],[s*.027,.074,-.101],[s*.045,.05,-.093]],8);
      cord(head,lock,t=>.005-.003*t,[[s*.002,.083,-.113],[s*.028,.078,-.109],[s*.046,.054,-.099]],8);
      cord(head,lock,.0023,[[s*.014,.146,-.104],[s*.039,.151,-.097],[s*.061,.153,-.079]],6);
    }
    loft(head,hair,[[-.023,.012,.011,0,-.095],[.009,.043,.027,0,-.082],[.047,.057,.028,0,-.077],[.055,.035,.018,0,-.088]],.035);
    for(let i=-4;i<=4;i++)cord(head,i%3?lock:hair,t=>.004-.003*t,[[i*.009,.049,-.108+abs(i)*.002],[i*.008,.017,-.114+abs(i)*.002],[i*.004,-.024+abs(i)*.006,-.109]],6);
  }else{
    for(let i=0;i<36;i++){
      const a=(i/36-.5)*TAU,d=.0032+.0011*sin(i*5);
      let points=Array.from({length:14},(_,j)=>crown(a,.025+.8*j/13,d*.22));
      cord(head,i%7?hair:lock,t=>d*sin(t*PI)**.42,points,0,4);
    }
    if(!mask){
      const bun=joint(head,0,musician?.25:.291,musician?.123:.065,'髻');
      ell(bun,hair,0,0,0,.052,.047,.064,0,24);
      for(let i=0;i<6;i++){
        const u=(i-2.5)*.014;
        const loop=Array.from({length:19},(_,j)=>{
          const a=TAU*j/18;
          return [u,.048*sin(a)*cos(u*16),.064*cos(a)*cos(u*16)];
        });
        cord(bun,i%2?hair:lock,.0023,loop,0,4);
      }
      loft(bun,braid,[[-.041,.05,.051],[-.033,.055,.061],[-.02,.054,.058]],0,28);
      trim(bun,-.033,.055,.062,.004,gold);
      cord(bun,gold,.0039,[[-.081,.005,0],[.095,.023,.012]]);
      ell(bun,bright,.094,.023,.012,.012,.01,.009);
      ell(bun,0x318675,.105,.025,.012,.007,.007,.007);
      if(hero){
        for(let j=0;j<2;j++){
          const x=.078+j*.014;
          cord(bun,gold,.0015,[[x,.018,.014],[x+.002,-.032,.015],[x-.004,-.072+j*.012,.021]],7,4);
          ell(bun,0x459389,x-.004,-.073+j*.012,.021,.005,.009,.005);
        }
      }
      if(musician)for(const side of [-1,1]){
        // Fine silver swept into a low knot distinguishes the older flautist.
        for(let i=1;i<6;i++){
          const a=side*(1.04+.064*i);
          cord(head,lock,t=>.00131*sin(PI*t),Array.from({length:14},(_,j)=>crown(a+side*j*.067,j/22,.003)),0,4);
        }
      }
    }
  }
  if(mask){
    loft(head,0x9c7543,[[.176,.368,.368],[.185,.372,.372],[.348,.111,.111],[.369,.015,.015]],0,84);
    for(let i=0;i<9;i++){
      const y=.191+i*.019,r=.375-(y-.185)*.261/.163;
      loft(head,leather,[[y,r,r],[y+.0028,r-.00445,r-.00445]],0,84);
    }
    loft(head,ink,[[.176,.357,.357],[.176,.377,.377],[.188,.376,.376],[.19,.363,.363]],0,84);
    for(let i=0;i<28;i++)cord(head,leather,.002,[[sin(i*TAU/28)*.367,.19,cos(i*TAU/28)*.367],[sin(i*TAU/28)*.114,.348,cos(i*TAU/28)*.114]]);
  }

  // Tapered boots and braced sleeves pivot at the actual joints.
  for(const s of [-1,1]){
    const thigh=joint(pelvis,s*.093,0,0,'股');
    const calf=joint(thigh,0,-.434,0,'膝');
    const foot=joint(calf,0,-.412,0,'踝');
    loft(thigh,shadow,[[-.492,.051,.054],[-.428,.071,.073],[-.39,.077,.081],[-.302,.082,.094],[-.125,.089,.109],[.018,.089,.102]],.034);
    loft(calf,boot,[[-.426,.047,.057],[-.349,.049,.056],[-.28,.051,.065],[-.137,.065,.078],[-.082,.072,.075],[.02,.061,.065]],.021);
    for(let i=0;i<6;i++)trim(calf,i<4?-.316+i*.04:-.1+(i-4)*.035,.055+.004*i,.068+.003*i,i===5?.014:.009,i===5?gold:leather);
    ell(foot,boot,0,-.025,-.049,.061,.062,.132,0,20);
    ell(foot,ink,0,-.067,-.052,.061,.022,.135);
    ell(foot,leather,0,-.032,-.14,.056,.035,.061);
    const arm=joint(back,s*.205*cut,.392,.006,'肩');
    const fore=joint(arm,0,-.299,0,'肘');
    const hand=joint(fore,0,-.298,0,'腕');
    const sleeve=(p,a,i)=>{
      const fold=.032*sin(a*4+i*.78)+.024*sin(a*3-i*1.83);
      p[0]*=1+fold;p[2]*=1+fold;p[1]+=.009*sin(a*2+i*.81);p[3]+=3.4*fold;return p;
    };
    loft(arm,silk,[[-.355,.036,.046],[-.318,.072,.073],[-.299,.079,.078],[-.275,.072,.074],
      [-.243,.078,.086],[-.212,.071,.076],[-.193,.073,.081],[-.16,.069,.076],[-.123,.073,.078],
      [-.088,.076,.087],[-.047,.082,.094],[-.018,.082,.083],[.021,.072,.075],[.054,.045,.052],[.059,.012,.012]],.023,28,sleeve);
    if(musician)ell(arm,silk,0,-.297,.001,.077,.072,.081,0,16);
    if(armed){
      // Articulated lacquer shoulder with a gilt hem and a river-wave motif.
      const plate=(t,u,off=0)=>{
        const a=(u-.5)*PI*1.47,M=1+.081*sin(t*PI);
        const r=(.091-.017*cos(PI*t*.5)+off)*M;
        return [s*r*cos(a),.032-t*(.124+.03*cos(a)),(.099+off)*M*sin(a),.87+.18*cos(a)+.04*cos(8*a)];
      };
      grid(arm,mask?leather:metal,6,22,(i,t)=>plate(i/6,t));
      for(let layer=0;layer<2;layer++)grid(arm,layer?gold:shadow,1,22,(i,t)=>plate(.98-layer*.093-i*(layer?.022:.066),t,.0022));
      for(let k=0;k<3;k++)grid(arm,k===1?gold:lining,1,25,(i,t)=>plate(.34+k*.102+.07*sin(t*TAU*3)+.021*i,.18+t*.64,.002));
      ell(arm,bright,s*.099,-.07,0,.005,.009,.009,0,8);
    }
    trim(arm,-.186,.078,.09,.013,lining);
    trim(arm,-.18,.08,.09,.005,bright);
    loft(fore,silk,captain?[[-.14,.052,.055],[-.083,.069,.071],[.026,.062,.064]]:
      [[-.271,.041,.045],[-.18,.049,.053],[-.114,.061,.067],[-.086,.078,.078],[-.059,.082,.079],[-.031,.079,.076],[.026,.062,.064]],.033,28,sleeve);
    if(captain){
      loft(fore,skin,[[-.309,.031,.033],[-.251,.038,.041],[-.196,.053,.052],[-.134,.059,.068]],0,20);
      loft(fore,lining,[[-.177,.065,.077],[-.162,.08,.079],[-.14,.072,.073],[-.123,.082,.081],[-.098,.076,.076]],.035);
    }else if(musician){
      loft(fore,skin,[[-.318,.025,.029],[-.293,.029,.031],[-.213,.045,.047]],0,18);
      loft(fore,silk,[[-.254,.041,.047],[-.236,.05,.057],[-.203,.066,.069],[-.166,.079,.087],[-.121,.082,.089],[-.044,.08,.079]],.038,28,sleeve);
      loft(fore,shadow,[[-.256,.042,.044],[-.248,.055,.059],[-.198,.068,.071]],0,24);
      trim(fore,-.253,.055,.058,.009,gold);
      trim(fore,-.211,.069,.073,.006,lining);
    }else{
      loft(fore,leather,[[-.298,.038,.04],[-.282,.044,.049],[-.164,.06,.062],[-.103,.068,.074]]);
      for(let i=0;i<5;i++){
        const r=.046+i*.00565;
        trim(fore,-.277+i*.037,r,r+.006,i===0||i===4?.015:.024,i===0||i===4?gold:metal);
        ell(fore,bright,r*s,-.27+i*.037,0,.004,.006,.006,0,8);
      }
    }
    // Separate thumb and four curled fingers. Knuckles taper into the wrist.
    loft(hand,skin,[[-.088,.011,.022,0,-.003],[-.076,.022,.04],[-.053,.024,.043],[-.022,.025,.039],
      [.012,.026,.031],[.022,.023,.025],[.028,.001,.001]],0,16);
    const grip=joint(hand,0,-.068,0,'指节');
    for(let i=0;i<4;i++){
      const z=(i-1.5)*.0195,r=.0109-.00052*abs(i-1),l=[.069,.077,.071,.053][i],d=1-.035*i;
      const joints=[[s*.011,.008,z],[s*.012,-l*.29,z],[-s*.002,-l*.66,z*d],[-s*.023,-l*.8,z*d],[-s*.032,-l*.7,z*d]];
      cord(grip,skin,t=>r*(1-.23*t),joints,8,7);
      ell(grip,skin,...joints[4],.008,.009,.008,0,8);
    }
    cord(hand,skin,t=>.0153-.005*t,[[-s*.004,-.022,-.023],[-s*.019,-.041,-.042],[-s*.033,-.064,-.04],[-s*.04,-.081,-.023]],9,7);
    ell(hand,skin,-s*.04,-.081,-.023,.011,.011,.01,0,8);
    nodes.push({s,thigh,calf,foot,arm,fore,hand,grip});
  }
  // Split mantle panels have individual folded seams and gold piping.
  for(let j=0;j<9;j++){
    const centre=(j+1)*PI/5, width=j===4?.40:.359;
    const shade=j%2&&!captain?(musician?0x639e95:shadow):silk;
    const panel=(row,s)=>{
      const t=1-row/10, a=centre+(s*2-1)*width*(1.064-.064*t)+sin(t*5+j)*.026*t;
      const r=1+.026*sin(a*17+t*2)+.016*cos(a*23-t*4)+(j%2)*.058-.054*ease((s-.76)/.24);
      const length=captain?.332-.014*cos(s*TAU):musician?.692+.074*(1-cos(centre))*.5-.021*cos(s*TAU):.471+.22*(1-cos(centre))*.5-.048*cos(s*TAU)+.038*sin(j*2);
      return [( .166+(captain?.071:.098)*t)*r*sin(a),.068-t*length, -(.128+(captain?.087:.141)*t)*r*cos(a)+.034*t,1+(r-1)*3];
    };
    grid(skirt,shade,10,14,panel);
    for(const t of [.14,.38])grid(skirt,t<.2?lining:gold,1,14,(i,s)=>{
      const p=panel(t+i*(t<.2?.28:.056),s);p[0]*=1.014;p[2]*=1.014;return p;
    });
    if(!captain)grid(skirt,j%2?lining:gold,10,1,(i,s)=>{
      const p=panel(i,.014+s*.022);p[0]*=1.018;p[2]*=1.018;return p;
    });
  }
  const pony=joint(head,0,.298,.082,'发尾');
  if(hero)for(let i=0;i<13;i++) {
    const a=i*TAU/13,d=cos(a),x=sin(a);
    cord(pony,i%4?hair:lock,t=>.018*(1-pow(t,2.6))+.002,[
      [x*.018,0,d*.02],[x*.033,.006,.086+d*.04],[x*.04,-.09,.132+d*.025],
      [x*.043,-.254,.148+d*.028],[x*.048-.018,-.366,.175+d*.031],
      [x*.034-.045,-.474+d*.036,.205+d*.03]],15);
  }
  const scarves=[];
  if(!mask&&!captain)for(let j=0;j<3;j++){
    const fabric=joint(j===0?back:head,j===0?-.05:.01,j===0?.46:musician?.242:.303,j===0?.102:musician?.16:.111,'飘带');
    scarves.push(fabric);
    const width=j===0?.109:.022,length=j===0?(hero?1.04:.61):j===1?.45:.31;
    const make=(i,s)=>{
      const t=1-i/24;
      return [-t*(j===0?.42:j===1?.25:.15)+(s-.5)*width,.01-t*(length*.73)+.02*t*s,.055+length*.57*t+sin(s*PI)*.012];
    };
    grid(fabric,j===2?gold:braid,24,5,make);
    if(!j)grid(fabric,bright,24,1,(i,s)=>{const p=make(i,.078+s*.032);p[2]+=.002;return p;});
  }
  const sheath=joint(back,.263,.53,.161,'剑鞘');
  sheath.quaternion.setFromUnitVectors(forward,new V(.65,.76,-.083).normalize());
  const sword=joint(sheath,0,0,-.121,'剑');
  const bladeBase=joint(sword,0,0,-.117,'剑格');
  const bladeTip=joint(sword,0,0,-1.118,'剑尖');
  const blade=joint(sword,0,0,0,'剑锋');
  if(armed){
    cord(sheath,0x142539,.033,[[0,0,0],[0,0,1.03]],0,10);
    for(const z of [0,.055,.27,.73,.94,.999]){
      cord(sheath,gold,.037,[[0,0,z],[0,0,z+.026]],0,10);
    }
    for(const s of [-1,1])cord(sheath,bright,.003,[[s*.027,.02,0],[s*.027,.02,1]]);
    // Tip points along local -Z, the hilt stays visible above the shoulder.
    cord(sword,boot,.021,[[0,0,-.108],[0,0,.175]]);
    for(let i=0;i<11;i++)cord(sword,i%5?leather:gold,.023,[[0,0,-.106+i*.024],[0,0,-.095+i*.024]],0,10);
    ell(sword,gold,0,0,.183,.031,.034,.048);
    ell(sword,gold,0,0,-.106,.049,.037,.027);
    cord(sword,bright,.014,[[-.104,0,-.151],[-.066,0,-.118],[0,0,-.107],[.066,0,-.118],[.104,0,-.151]],12);
    for(const s of [-1,1])cord(blade,s<0?0xa0c8db:0xf7ffff,t=>.023*(1-pow(t,10)),Array.from({length:12},(_,i)=>[s*.006,0,-.115-i*.091]),0,4);
  }
  const flute=joint(head,0,.064,-.135,'竹笛');
  if(musician){
    cord(flute,0x995324,.012,[[-.118,.008,0],[.479,-.052,.031]],0,14);
    for(let i=0;i<9;i++)ell(flute,i%4===0?gold:ink,.055*i,-.006-.005*i,-.006+.003*i,.008,.008,.006);
    cord(flute,0xb2291e,.004,[[.411,-.045,.031],[.411,-.192,.036]]);
    ell(flute,braid,.411,-.202,.032,.011,.044,.011);
  }
  finish();
  const cloth=[skirt,...scarves].map(n=>{
    const attr=n.children[0].geometry.attributes.position;
    attr.setUsage(THREE.DynamicDrawUsage);
    return {attr,rest:attr.array.slice()};
  });
  let phase=0,pace=0,float=0,block=0,cushion=0,wasAir=false,soar=0,reach=0,dodge=0,wall=0;
  const yaw=new V();
  const down=new V(0,-1,0),goal=new V(),elbowPoint=new V(),axis=new V(),inverse=new THREE.Quaternion();
  const wristTurn=new THREE.Quaternion(),palmAngles=new THREE.Euler();
  function fingerFlute(s,arm,fore,hand){
    const x=s>0?.319:.09;
    goal.set(x,.024-x*.089,-.19+x*.047).applyQuaternion(head.quaternion).add(head.position).sub(arm.position);
    const length=goal.length();
    axis.copy(goal).normalize();
    elbowPoint.set(s*.47,-1,-.43);
    elbowPoint.addScaledVector(axis,-axis.dot(elbowPoint)).normalize();
    elbowPoint.multiplyScalar(Math.sqrt(max(0,.299**2-length**2/4))).addScaledVector(goal,.5);
    arm.quaternion.setFromUnitVectors(down,elbowPoint.clone().normalize());
    fore.quaternion.setFromUnitVectors(down,goal.sub(elbowPoint).normalize()).premultiply(inverse.copy(arm.quaternion).invert());
    hand.quaternion.copy(arm.quaternion).multiply(fore.quaternion).invert().multiply(wristTurn.setFromEuler(palmAngles.set(-2.23,-s*PI/2,-.1)));
  }
  function animate(dt,time,state={}){
    const {speed=0,air=false,vertical=0,attack=-1,combo=0,guard=false,hit=0,dead=0,drawn=false}=state;
    const attacking=attack>=0&&attack<=1;
    const ready=armed&&(drawn||attacking||guard);
    const playing=musician && state.flute!==false && !state.talking;
    const line=state.talking?1:0;
    const syllable=line*ease(.48+.33*sin(time*19)+.29*sin(time*31)+.15*sin(time*5));
    mouth.scale.y=1+syllable*.85;
    const cycle=(time+(captain?.66:mask?.31:hero?0:1.33))%(hero?3.71:4.3);
    eyes.scale.y=1-.945*ease(1-abs(cycle-1.44)/.103);
    flute.visible=playing;
    const damp=1-Math.exp(-dt*13);
    pace=mix(pace,clamp(speed/2.7),damp);
    float=mix(float,+air,damp);
    block=mix(block,+guard,damp);
    soar=mix(soar,state.glide?1:0,damp);
    reach=mix(reach,state.move==='rope'?1:0,damp);
    dodge=mix(dodge,state.dash>0?1:0,damp);
    wall=mix(wall,state.move==='climb'?1:0,damp);
    phase+=dt*mix(8,18,clamp(speed/7.5));
    if(!air&&wasAir)cushion=.104;
    cushion*=Math.exp(-dt*9);wasAir=air;
    const run=clamp((speed-2)/5),walk=pace*(1-float);
    const swing=sin(phase), lift=cos(phase), breath=sin(time*(captain?1.75:2.67));
    const fall=ease(dead);
    const a=attacking?attack:0, prep=ease(a/.24),cut=ease((a-.20)/.40), end=ease((a-.6)/.4);
    const force=prep-end, direction=combo%2===0?1:-1;
    const arc=(cut*2-1)*force*direction;
    pelvis.position.y=.935+.004*breath-walk*(.03+.026*cos(2*phase))-float*.04-cushion-fall*.775;
    pelvis.rotation.x=fall*1.48;
    pelvis.rotation.z=-swing*walk*.031;
    back.rotation.x=-walk*(.085+.13*run)-float*.19+.27*hit-.18*block+.026*breath-.17*force;
    back.rotation.y=-swing*walk*.124+.64*arc+.25*block;
    back.rotation.z=.036*lift*walk-.17*arc;
    head.rotation.x=.062*walk-.024*breath+.16*playing+.121*hit;
    head.rotation.y=-back.rotation.y*.52+.081*sin(time*.87);
    head.rotation.z=.021*breath+.023*line*sin(time*2.9);
    head.rotation.x+=line*.045*sin(time*4.6)-syllable*.026;
    head.rotation.y+=line*.044*sin(time*2);
    back.rotation.x-=.52*soar+.48*dodge+.12*wall;
    head.rotation.x+=.34*soar+.25*dodge;
    back.rotation.y-=.3*reach;
    if(captain){
      back.rotation.x-=.072;
      back.scale.set(1.106,1+.009*breath,1.132+.019*breath);
      head.rotation.x+=.064+.025*sin(time*1.17);
      head.scale.set(.955,1,.932);
    }
    pony.rotation.x=.11-.57*pace-.55*float+.059*sin(time*4);
    pony.rotation.z=.118*sin(time*3)-.21*arc;
    for(const {s,thigh,calf,foot,arm,fore,hand,grip} of nodes){
      const bend=max(0,s*lift), drive=s*swing;
      const hip=(drive*(.53+.34*run)+.19*bend+.07)*walk+.09;
      thigh.rotation.x=mix(hip,s>0?1.16:.037,float)+force*(s>0?.45:-.32)+.26*block+.28*hit;
      thigh.rotation.z=s*(.083+.173*force+.173*block+.135*fall);
      calf.rotation.x=-.18-walk*(bend*(.63+.74*run)+.13)-float*(s>0?1.13:.79)-.23*force-.22*block;
      thigh.rotation.x-=soar*(s>0?1.18:.42)+.31*reach;
      thigh.rotation.x+=wall*(.65+.59*s*sin(time*16));
      calf.rotation.x+=soar*(s>0?.97:.36)-.27*wall;
      foot.rotation.x=-(thigh.rotation.x+calf.rotation.x)*(.74-.53*bend)-.32*float;
      let upper=-.23-drive*walk*.6, elbow=.41+walk*.47, spread=s*(.155+.091*walk);
      if(s>0 && ready){
        upper=-.09-drive*walk*.23+.43*force+.48*block+.29*arc;
        elbow=.57+.36*force+.34*block-.41*cut*(1-end);
        spread=.29+.58*force-.45*arc-.31*block;
      }else{
        spread+=s*(.92*float+.67*force);
        upper-=.73*arc;
      }
      arm.rotation.set(upper,0,spread);
      fore.rotation.set(elbow,0,-.075*s);
      if(hero&&!attacking){
        arm.rotation.x+=s>0?2.68*reach:0;
        arm.rotation.x+=wall*(2.28+.36*s*sin(time*16))-.47*dodge;
        arm.rotation.z+=s*(.56*soar-.96*reach-.85*wall);
        fore.rotation.x-=.24*soar+.28*reach;
      }
      if(captain&&!walk){
        arm.rotation.set(-.16+.028*breath,0,s*(.238+.015*breath));
        fore.rotation.set(s>0?.87:.42,0,s>0?-.79:.146);
      }
      if(line&&!ready&&s<0){
        arm.rotation.x+=.39+.045*sin(time*3.4);
        fore.rotation.x+=.57+.153*sin(time*3.7);
        fore.rotation.z+=.38;
      }
      grip.rotation.z=-s*(playing?.21:s>0&&ready?1.19:line&&s<0?-.22:.15);
      if(playing)fingerFlute(s,arm,fore,hand);
      else hand.rotation.set(.072*sin(time*3.8),0,0);
    }
    let ground=0;
    for(const {thigh,calf} of nodes)ground=max(ground,cos(thigh.rotation.z)*(.434*cos(thigh.rotation.x)+.412*cos(thigh.rotation.x+calf.rotation.x)));
    pelvis.position.y=mix(max(.787,.093+ground)-cushion,pelvis.position.y,clamp(float+fall));
    if(armed){
      const parent=ready?nodes[1].hand:sheath;
      if(sword.parent!==parent)parent.add(sword);
      blade.visible=ready;
      if(ready){
        sword.position.set(0,-.048,-.019);
        const az=1.12*arc+1.15*block-.34*(1-force-block);
        const el=combo===2&&attacking?(.93-1.5*cut)*force:mix(-.46+.28*walk,.88-.92*cut,force)+1.34*block;
        yaw.set(-sin(az)*cos(el),sin(el),-cos(az)*cos(el));
        sword.quaternion.setFromUnitVectors(forward,yaw);
        const {arm,fore,hand}=nodes[1];
        for(const joint of [back,arm,fore,hand])sword.quaternion.premultiply(joint.quaternion.clone().invert());
      }else{
        sword.position.set(0,0,-.121);
        sword.rotation.set(0,PI,0);
      }
    }
    cloth.forEach(({attr,rest},index)=>{
      const dst=attr.array;
      for(let i=0;i<rest.length;i+=3){
        const x=rest[i],y=rest[i+1],z=rest[i+2];
        const t=clamp(-y/(index===0?.6:.72));
        const wind=sin(time*4.4+y*13-index*.72);
        if(!index){
          const leg=nodes[x>0?1:0].thigh.rotation.x;
          dst[i]=x*(1+t*(.12+pace*.22+.25*float));
          dst[i+1]=y+t*(.035*wind+.084*pace+.18*float)+max(0,-z)*t*clamp(leg);
          dst[i+2]=z+t*(.023*wind+.14*pace+.22*float-.43*sin(leg)*clamp(.7-z*3.15));
        }else{
          dst[i]=x+t*(wind*.18-.13-.19*arc);
          dst[i+1]=y+t*(.1+pace*.31+float*.24+.085*cos(time*4+y*11-index));
          dst[i+2]=z+t*(.1+pace*.23+float*.27)+wind*t*.058;
        }
      }
      attr.needsUpdate=true;
    });
  }
  animate(0,0);
  return {root,animate,bladeTip,bladeBase,hand:nodes[1].hand};
}
