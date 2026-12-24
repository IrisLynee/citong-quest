import * as T from 'three';

const {sin,cos,PI,abs,exp,max,min,sqrt}=Math;
const TAU=PI*2,up=new T.Vector3(0,1,0),mix=T.MathUtils.lerp;
const clamp=T.MathUtils.clamp;
const shadeTint=(tint,n)=>new T.Color(tint).multiplyScalar(n);
const cream=0xffe1a4,brass=0xd09b4f,umber=0x5f3421,boot=0x302222,hair=0x1c1416;
const shared=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.76});
// Bind the cloth, face and occupational props to a single skin per citizen.
// Pieces are modelled in the rest space of their individual joints.
function tailor(){
  const joints=[],offset=[],positions=[],colors=[],weights=[],indices=[],faces=[];
  function joint(parent,name,x,y,z){
    const bone=new T.Bone();
    bone.name=name;bone.position.set(x,y,z);
    if(parent)parent.add(bone);
    const origin=bone.position.clone();
    if(parent)origin.add(offset[parent.slot]);
    bone.slot=joints.length;joints.push(bone);offset.push(origin);
    return bone;
  }
  function vertex(bone,tint,x,y,z,f=1,color=tint){
    const o=offset[bone.slot];
    positions.push(x+o.x,y+o.y,z+o.z);
    colors.push(color.r*f,color.g*f,color.b*f);
    indices.push(bone.slot,0,0,0);weights.push(1,0,0,0);
  }
  function grid(bone,tint,rows,n,point){
    const base=positions.length/3,c=new T.Color(tint);
    for(let j=0;j<=rows;j++)for(let i=0;i<n;i++){
      vertex(bone,c,...point(j,TAU*i/n,i));
      if(j){
        const a=base+(j-1)*n+i,b=base+(j-1)*n+(i+1)%n;
        faces.push(a,a+n,b,b,a+n,b+n);
      }
    }
  }
  // Open strips of triangles for ribbons, edges of eyelids and draped fabric.
  function strip(bone,tint,columns,rows,p){
    const base=positions.length/3,c=new T.Color(tint);
    for(let j=0;j<=rows;j++)for(let i=0;i<=columns;i++){
      vertex(bone,c,...p(i/columns,j/rows));
      if(i&&j){
        const a=base+(j-1)*(columns+1)+i-1,b=a+columns+1;
        faces.push(a,b,a+1,a+1,b,b+1);
      }
    }
  }
  // Continuous tapered sweep. All control points share the same bone.
  function twist(bone,tint,points,n=5,flat=1){
    const P=points.map(p=>new T.Vector3(...p));
    let side=new T.Vector3(0,0,-1);
    grid(bone,tint,points.length-1,n,(j,a)=>{
      const t=P[min(j+1,P.length-1)].clone().sub(P[max(0,j-1)]).normalize();
      if(abs(t.dot(side))>.98)side.set(0,1,0);
      const u=side.clone().cross(t).normalize();
      side=t.clone().cross(u);
      const r=points[j][3];
      return P[j].clone().addScaledVector(u,r*cos(a)).addScaledVector(side,r*sin(a)*flat).toArray();
    });
  }
  // [height, half width, half depth, centre x, centre z]. Narrow end
  // rings close the visible faces without separate cap meshes.
  function cloth(bone,tint,levels,n=12,pleat=0){
    grid(bone,tint,levels.length-1,n,(j,a,i)=>{
      const [y,w,d=w,x=0,z=0,f=1]=levels[j];
      const r=1+(i%2?1:-1)*pleat;
      return [x+w*sin(a)*r,y,z-d*cos(a)*r,f*(1+(r-1)*2.2)];
    });
  }
  function oval(bone,tint,x,y,z,w,h,d,n=8){
    const rows=Math.ceil(n*.57);
    grid(bone,tint,rows,n,(j,a)=>{
      const b=PI*(j/rows-.5),s=cos(b);
      return [x+w*s*sin(a),y+h*sin(b),z-d*s*cos(a)];
    });
  }
  function rod(bone,tint,a,b,r,top=r,n=6){
    const A=new T.Vector3(...a),B=new T.Vector3(...b),dir=B.clone().sub(A).normalize();
    const q=new T.Quaternion().setFromUnitVectors(up,dir);
    grid(bone,tint,1,n,(i,t)=>{
      const w=i?top:r;
      return new T.Vector3(w*sin(t),0,-w*cos(t)).applyQuaternion(q).add(i?B:A).toArray();
    });
  }
  function path(bone,tint,r,...points){
    for(let i=1;i<points.length;i++)rod(bone,tint,points[i-1],points[i],r);
  }
  function box(bone,tint,x,y,z,w,h,d){
    const c=new T.Color(tint),a=positions.length/3;
    for(const i of [-1,1])for(const j of [-1,1])for(const k of [-1,1])vertex(bone,c,x+i*w*.5,y+j*h*.5,z+k*d*.5);
    for(const i of [0,1,2,2,1,3,4,6,5,6,7,5,1,5,3,3,5,7,0,2,4,2,6,4,2,3,6,3,7,6,0,4,1,4,5,1])faces.push(a+i);
  }
  function bake(){
    const g=new T.BufferGeometry();
    g.setAttribute('position',new T.Float32BufferAttribute(positions,3));
    g.setAttribute('color',new T.Float32BufferAttribute(colors,3));
    g.setAttribute('skinIndex',new T.Uint16BufferAttribute(indices,4));
    g.setAttribute('skinWeight',new T.Float32BufferAttribute(weights,4));
    g.setIndex(faces);g.computeVertexNormals();
    const mesh=new T.SkinnedMesh(g,shared);
    mesh.add(joints[0]);mesh.bind(new T.Skeleton(joints));
    mesh.boundingSphere=new T.Sphere(new T.Vector3(0,1.17,0),1.73);
    mesh.castShadow=mesh.receiveShadow=true;
    return mesh;
  }
  return {joint,cloth,oval,rod,path,box,bake,grid,strip,twist};
}


// Keep the eyes and lips on the same curved surface as the face, including
// at three-quarter angles. The cheeks, bridge and jaw are one continuous mesh.
function portrait(kit,head,{id,skin,lock,accent,child,elder,woman,cowl}){
  const {joint,grid,strip,oval,twist,rod}=kit;
  const tang=id==='tang',solid=id==='mason'||id==='porter',old=elder&&!cowl;
  const eyeY=child?.116:.121,chin=child?.016:.012,eyeW=child?.0235:woman?.021:solid?.02:.019;
  const half=child?.094:woman?.085:solid?.093:.089;
  const jaw=child?.78:woman?.66:solid?.85:.77;
  const profile=[
    [chin,.04,.017,-.051],[.018,.265,.034,-.042],[.024,.405,.048,-.036],
    [.035,jaw*.84,.063,-.029],[.047,jaw,.075,-.024],
    [.056,mix(jaw,.89,.29),.083,-.019],[.067,mix(jaw,.89,.52),.09,-.014],
    [.077,mix(jaw,.92,.76),.095,-.01],[.086,.934,.099,-.006],
    [.092,.956,.102,-.004],[.097,.973,.103,-.003],[.104,.99,.104,-.002],
    [.113,1,.103,-.001],[eyeY,1,.102,-.001],[.133,.99,.105,.001],
    [.144,.982,.107,.002],[.157,.979,.107,.004],[.173,.982,.108,.006],
    [.19,.977,.106,.009],[.21,.928,.101,.012],[.226,.85,.094,.012],
    [.242,.707,.079,.013],[.254,.536,.062,.013],[.264,.285,.035,.013],[.268,.002,.001,.013]
  ];
  function section(y){
    for(let i=1;i<profile.length;i++){
      const a=profile[i-1],b=profile[i];
      if(y<=b[0]){
        const p=(y-a[0])/(b[0]-a[0]);
        return [half*mix(a[1],b[1],p),mix(a[2],b[2],p),mix(a[3],b[3],p)];
      }
    }
    return [0,0,.013];
  }
  const bell=(x,h)=>exp(-(x*x)/(h*h));
  function shape(x,y){
    const a=abs(x),nose=child?.64:woman?.8:.9;
    return nose*(.0095*bell(x,.010)*bell(y-.114,.029)+.013*bell(x,.011)*bell(y-.094,.009)
      +.0072*bell(a-.010,.006)*bell(y-.091,.006))
      +.0035*bell(a-.049,.021)*bell(y-.095,.019)
      +.0021*bell(x,.016)*bell(y-.065,.008)
      -.0027*bell(a-.036,.019)*bell(y-eyeY,.01);
  }
  function faceZ(x,y){
    const [w,d,z]=section(y);
    return z-d*max(0,1-(x/w)**2)**.39-shape(x,y);
  }
  const flesh=new T.Color(skin),flush=new T.Color(woman?0xe56f66:0xb8573d),shadeEye=new T.Color(0xa75340);
  const n=48;
  grid(head,skin,profile.length-1,n,(j,t)=>{
    const [y,width,d,z]=profile[j],w=width*half;
    // Concentrate samples near the nose, rather than at the nape.
    const a=t-.52*sin(t),x=w*sin(a),c=cos(a);
    if(c<=0)return [x,y,z-d*c,.83];
    const ax=abs(x),rosy=(child||woman?.56:.33)*bell(ax-.051,.019)*bell(y-.094,.014);
    const eyes=bell(ax-.034,.025)*bell(y-eyeY,.016);
    const f=.93+.1*c-.22*bell(y-.023,.014)-.095*bell(y-.052,.004);
    const tone=flesh.clone().lerp(flush,rosy+.17*bell(x,.017)*bell(y-.094,.011)).lerp(shadeEye,eyes*.37);
    return [x,y,z-d*c**.78-shape(x,y)*c,f,tone];
  });
  const lids=joint(head,'眼睑',0,eyeY,0),lip=joint(head,'下唇',0,.064,0);
  const x0=child?.039:.035,irisR=child?.0105:woman?.009:.0082;
  const h=child?.012:woman?.0089:elder?.007:.0081;
  const slant=tang?.0026:cowl?-.001:woman?.0022:.001;
  const brow=old?0x615049:cowl?0x685042:lock;
  for(const s of [-1,1]){
    const center=s*x0;
    // The iris is clipped to the opening between two curved eyelid lines.
    function point(q,v,inset=0){
      const r=Math.sqrt(max(0,1-q*q)),x=center+s*eyeW*q;
      const y=h*r*v+q*slant;
      const z=faceZ(x,eyeY+y)-.0019-.0035*r*(1-v*v*.66)-inset;
      return [x,y,z];
    }
    strip(lids,0xfff2de,14,4,(u,v)=>{
      const q=2*u-1;
      return [...point(q,(v-.43)*1.67),1.18-v*.5];
    });
    function pupil(r,depth,color,start,end){
      strip(lids,color,10,4,(u,v)=>{
        const px=(2*u-1)*r,dx=px-.0017,q=dx/eyeW;
        const reach=h*sqrt(1-q*q),dy=sqrt(max(0,r*r-px*px));
        const y=mix(max(-reach*.71,-dy+.0005),min(reach*.948,dy+.0005),v);
        return [...point(q,y/reach,depth),mix(start,end,v)];
      });
    }
    pupil(irisR,.0008,0x28181a,2.4,.6);
    pupil(irisR*.77,.00122,tang?0x614531:0x774225,1.58,.26);
    pupil(irisR*.52,.00167,0x180f13,1,.65);
    const [cx,cy,cz]=point(s*.153-.08,.32,.00185);
    oval(lids,new T.Color(1.8,1.76,1.56),cx,cy,cz,.00188,.00177,.00125,6);
    const liner=old?0x5a382b:0x301b1a;
    strip(lids,liner,16,1,(u,v)=>{
      const q=u*(woman?2.23:2.09)-1;
      const [x,y,z]=point(q,.82,.002);
      const lift=max(0,q-1);
      return [x,y+lift*.014+v*(.001+sin(PI*u)*(woman?.0036:.0026)),z];
    });
    strip(lids,0x8a4535,12,1,(u,v)=>{
      const [x,y,z]=point(u*2-1,-.73,.0005);
      return [x,y-v*.00135,z];
    });
    function line(tint,height,thick,width,arc,slope,at=x0){
      strip(head,tint,12,1,(u,v)=>{
        const x=s*(at+width*(u-.5)),y=height+arc*sin(PI*u)+u*slope+v*thick*(.26+.86*sin(PI*u)**.65);
        return [x,y,faceZ(x,y)-.00155];
      });
    }
    line(0xb56c50,eyeY+.005,.0016,.041,h*.94,.0035);
    line(brow,solid?.135:.139,woman?.0046:solid?.0084:.006,.052,child?.006:.0055,solid?.0075:elder?-.005:.002,.038);
    if(elder){
      line(0xad7253,.112,.0016,.038,-.0046,-.001,.039);
      line(0xae7959,.109,.0014,.025,.0009,-.005,.055);
    }
    if(child){
      for(let j=0;j<3;j++){
        const x=s*(.044+j*.006),y=.090+.004*(j%2);
        oval(head,0xa15841,x,y,faceZ(x,y)-.0006,.0014,.0012,.001,5);
      }
    }
    const nx=s*.009,nz=faceZ(nx,.089);
    oval(head,0x9a4d38,nx,.088,nz-.0008,.0034,.0014,.002,6);
    oval(head,skin,s*(half-.001),.108,.002,.014,.029,.016,10);
    oval(head,shadeTint(skin,.54),s*(half+.008),.111,-.003,.006,.017,.011);
    oval(head,skin,s*(half+.010),.102,-.009,.004,.009,.005,6);
    if(woman){
      const x=s*(half+.005);
      oval(head,brass,x,.085,0,.005,.006,.005,6);
      rod(head,brass,[x,.085,0],[x,.054,.002],.0018);
      oval(head,tang?0x92e6cd:accent,x,.047,.002,.005,.011,.005,8);
    }
    if(old){
      twist(head,lock,[[s*.001,.079,-.110,.002],[s*.013,.077,-.111,.006],
        [s*.023,.070,-.104,.005],[s*.032,.057,-.096,.0005]],6,.46);
    }
  }
  const lipW=child?.019:woman?.0195:.021;
  function lips(u){
    const x=(2*u-1)*lipW,q=abs(2*u-1);
    const y=.065+(child?.005:elder?.0008:.0025)*q**2;
    return [x,y,faceZ(x,y)-.0019,(1-q*q)**.68];
  }
  strip(head,woman?0xaf4745:0x954738,16,1,(u,v)=>{
    const [x,y,z,r]=lips(u);
    return [x,y+r*v*(.0038+.0014*sin(PI*u*3)),z-.0005*r];
  });
  strip(head,0x6b3227,16,1,(u,v)=>{
    const [x,y,z,r]=lips(u);return [x,y+r*(.0004-v*.0054),z-.00065];
  });
  strip(lip,woman?0xdf7069:0xb7624c,16,2,(u,v)=>{
    const [x,y,z,r]=lips(u);return [x,y-.064-r*(.001+v*.0041),z-r*(.0013+.0006*sin(PI*v))];
  });
  if(old){
    if(id!=='tea')twist(head,lock,[[0,.046,-.089,.022],[0,.024,-.089,.031],[0,-.027,-.098,.021],[.004,-.069,-.117,.001]],10,.54);
    if(id!=='tea')for(let i=-2;i<=2;i++){
      const x=i*.008;
      twist(head,i%2?0x806d5e:0x423733,[[x,.042,-.101,.0002],[x,.019,-.104,.003],[x*.66,-.025,-.113,.0018],[x*.45,-.05,-.115,.0003]],4,.34);
    }
  }
  return {lids,lip};
}

export function makeCitizen({id,name,robe,sash,accent,size=1,indoor=false}){
  const kit=tailor(),{joint,cloth,oval,rod,path,box,bake,grid,strip,twist}=kit;
  const tang=id==='tang',woman=['dyer','fruit','silk','flower','tang'].includes(id);
  const child=id==='child',cowl=id==='monk',guard=id==='patrol'||id==='watch';
  const elder=['watch','potter','tea','monk'].includes(id),carrier=id==='porter'&&!indoor;
  const unladen=id==='porter'&&indoor;
  const turban=unladen||['sailor','mason','potter'].includes(id);
  const skin=({tang:0xffd1ac,dyer:0xf2b494,child:0xf8ba8d,mason:0xe4a270,
    monk:0xe4af82,potter:0xd19870,sailor:0xd98e61,flower:0xfcc4a1})[id]||
    (woman?0xefaf8c:elder?0xd49873:0xe1a079);
  const lock=({tang:0x1b1723,potter:0x514a46,monk:0x645348,watch:0x504646})[id]||(elder?0x453735:hair);
  const pelvis=joint(null,'腰',0,.888,0),body=joint(pelvis,'胸',0,.04,0),head=joint(body,'颈',0,.493,-.012);
  const arms=[],legs=[];
  // The collar panels follow the cross-section of the robe, one lying
  // on top of the other rather than two solid cords that cross in mid-air.
  const broad=id==='mason'||id==='porter'||id==='potter',slender=woman||id==='scribe';
  const waist=slender?.144:.160,shoulder=slender?.173:broad?.211:.193;
  const bust=slender?.172:broad?.203:.19;
  const mantle=[[-.025,.184,.14,0,0,.74],[.061,waist,.119,0,0,.88],
    [.083,waist+.006,.125],[.123,waist+.005,.122,0,0,.88],
    [.237,bust-.011,.133],[.311,bust,.138],[.389,shoulder,.117],
    [.422,shoulder-.021,.109],[.445,.131,.095],[.466,.073,.079]];
  cloth(body,robe,mantle,24,.012);
  cloth(body,skin,[[.394,.066],[.455,.054],[.53,.051],[.553,.06]],14);
  function panel(color,x0,y0,x1,y1,w1,w2,depth=0,bow=0){
    strip(body,color,4,abs(y0-y1)<.02?1:16,(u,v)=>{
      const y=mix(y0,y1,v);
      const x=mix(x0,x1,v)+bow*sin(PI*v)+(u-.5)*mix(w1,w2,v);
      let i=1;
      while(i<mantle.length-1&&y>mantle[i][0])i++;
      const a=mantle[i-1],b=mantle[i],t=(y-a[0])/(b[0]-a[0]);
      const z=-sqrt(max(.01,1-(x/mix(a[1],b[1],t))**2))*mix(a[2],b[2],t);
      return [x,y,z-depth-.005-.001*cos(TAU*u),.9+.10*sin(PI*u)];
    });
  }
  const piping=tang?0xffedcf:cream;
  for(const s of [-1,1]){
    const y=s<0?.313:.094,x=s<0?.012:-waist*.76,bow=s*.011;
    panel(piping,.060*s,.453,x,y,.045,.050,.002,bow);
    panel(sash,.075*s,.451,x+.004*s,y,.048,.063,.007,bow);
    panel(accent,.085*s,.451,x+.016*s,y,.004,.006,.012,bow);
    if((woman||id==='scribe')&&s===1){
      for(let i=0;i<5;i++){
        const h=.395-i*.026,l=mix(.074,x,(.451-h)/(.451-y))+.007;
        panel(accent,l+.004,h,l-.002,h-.006,.0008,.007,.013);
        panel(accent,l-.002,h-.006,l-.005,h-.012,.007,.0008,.013);
      }
    }
    path(body,sash,.009,[s*.07,.451,.068],[s*.133,.377,.092],[s*.13,.208,.096],[s*.104,.074,.089]);
  }
  cloth(body,sash,[[.443,.109,.113],[.456,.102,.107],[.473,.073,.084]],24);
  cloth(body,piping,[[.466,.089,.098],[.479,.064,.075]],24);
  if(id==='dyer'||id==='potter'||id==='mason'){
    const apron=id==='dyer'?0x184866:id==='mason'?0x604337:0x634738;
    panel(apron,0,.303,0,.074,.202,.226,.018);
    panel(shadeTint(apron,1.64),0,.301,0,.293,.204,.208,.021);
    for(const s of [-1,1]){
      panel(apron,s*.125,.443,s*.083,.3,.023,.024,.016);
      oval(body,brass,s*.079,.285,-.149,.007,.007,.005,6);
    }
  }
  const hem=child?-.244:tang?-.612:woman||cowl||id==='scribe'?-.55:-.307;
  const pleat=slender?.036:.019;
  const skirt=tang?shadeTint(sash,1.22):robe;
  const w=child?.224:slender?.255:.256,d=child?.194:slender?.222:.214;
  cloth(pelvis,skirt,[[hem,w,d,0,0,.86],[hem+.082,w-.009,d-.011,0,0,1.04],
    [hem*.5,child?.214:.224,.18],[hem*.26,child?.201:.213,.166],[.025,.176,.137,0,0,.8],[.060,.161,.129]],32,pleat);
  cloth(pelvis,accent,[[hem-.006,w+.002,d+.002],[hem+.012,w+.002,d+.002]],32,pleat);
  cloth(pelvis,shadeTint(sash,1.16),[[hem+.018,w+.002,d+.001],[hem+.042,w,d]],32,pleat);
  if(child){
    // Small silk bib with a stitched edge.
    panel(0xac3228,0,.358,0,.106,.246,.156,.024);
    for(const s of [-1,1])panel(cream,s*.119,.358,s*.076,.106,.008,.006,.028);
    oval(body,accent,0,.259,-.165,.041,.039,.007,12);
    oval(body,sash,0,.258,-.169,.028,.026,.005,12);
    oval(body,cream,0,.259,-.172,.011,.011,.004,8);
  }
  const apron=id==='mason'||id==='potter'||id==='dyer';
  if(apron||tang||cowl){
    const outer=tang?robe:cowl?shadeTint(robe,.84):id==='dyer'?0x184866:id==='mason'?0x604337:0x634738;
    const length=apron?-.376:tang?-.507:hem+.089;
    function fold(tint,from,to,lo,hi,bias=0){
      strip(pelvis,tint,12,6,(u,v)=>{
        const f=mix(lo,hi,v),a=mix(from,to,u)+.066*f;
        const radius=.192+.064*f,tilt=.009*sin(3*a+f*2);
        return [radius*sin(a),.01+length*f+tilt,
          -(.159+.086*f+bias)*cos(a)-.003*cos(12*a),.94+.08*cos(12*a)];
      });
    }
    fold(outer,-.68,.68,0,1);
    for(const s of [-1,1])fold(accent,s*.64-.014,s*.64+.014,.04,.968,.002);
    fold(accent,-.658,.658,.948,.969,.003);
  }
  cloth(pelvis,sash,[[.005,.194,.153,0,0,.78],[.044,.184,.144],[.097,.174,.139],[.126,.18,.143]],24);
  for(const h of [.02,.108])cloth(pelvis,accent,[[h,.197-.134*h,.156-.088*h],[h+.008,.196-.134*h,.156-.088*h]],24);
  cloth(pelvis,shadeTint(sash,1.35),[[.048,.191,.151],[.079,.185,.15]],24);
  const pendant=tang?0xa0ebc5:child?0x70c0b5:accent;
  oval(pelvis,brass,.045,.068,-.151,.035,.035,.012,12);
  oval(pelvis,pendant,.045,.068,-.158,.026,.026,.009,12);
  oval(pelvis,brass,.045,.068,-.166,.008,.008,.004,6);
  for(const s of [-1,1]){
    const x=.072+s*.017;
    twist(pelvis,accent,[[x,.042,-.154,.0036],[x+.011,-.012,-.182,.0033],[x+.026,-.122,-.192,.003]],5);
    oval(pelvis,brass,x+.026,-.122,-.192,.008,.011,.007,6);
    rod(pelvis,pendant,[x+.026,-.129,-.192],[x+.036,-.205,-.21],.006,.012);
  }
  if(tang){
    // Folding account pouch with a stitched binding, paper slips and a brush.
    const book=joint(pelvis,'账袋',-.17,-.048,-.091);
    box(book,0x193433,0,0,0,.151,.185,.063);
    box(book,0x785136,0,.023,-.035,.157,.112,.014);
    box(book,0x354444,0,.03,-.044,.147,.086,.006);
    box(book,cream,-.039,.029,-.049,.026,.062,.005);
    box(book,0xeed3a4,-.006,.094,.002,.111,.016,.037);
    for(let i=0;i<4;i++)box(book,0x865c35,-.04,.047-i*.012,-.052,.012,.004,.002);
    for(const s of [-1,1])rod(book,umber,[s*.052,.038,0],[s*.047,.134,.015],.009);
    rod(book,brass,[.058,-.066,-.044],[.085,.129,-.013],.006);
    rod(book,hair,[.085,.129,-.013],[.09,.17,-.009],.008,.001);
    oval(book,brass,.004,-.02,-.05,.012,.012,.005);
  }else{
    oval(pelvis,sash,-.185,-.026,.025,.052,.079,.061,10);
    oval(pelvis,brass,-.184,.024,.025,.054,.009,.064,10);
  }
  const {lids,lip}=portrait(kit,head,{id,skin,lock,accent,child,elder,woman,cowl});
  if(cowl){
    // The beads hang along the front of the stole, following its curvature.
    panel(sash,.126,.435,-.106,.109,.102,.103,.017,.008);
    for(const s of [-1,1])panel(accent,.126+.038*s,.435,-.106+.038*s,.109,.005,.005,.022,.008);
    const previous=[];
    for(let i=0;i<25;i++){
      const a=i/24*PI,x=.122*cos(a),y=.453-.246*sin(a),z=-.059-.117*sin(a);
      if(previous.length)rod(body,umber,previous,[x,y,z],.0038);
      previous.splice(0,3,x,y,z);
      oval(body,i%6===0?brass:0x562914,x,y,z,.012,.0135,.012,6);
    }
    oval(body,brass,0,.175,-.176,.011,.017,.011);
    rod(body,0x89281b,[0,.161,-.175],[0,.12,-.17],.004,.012);
    for(let i=0;i<9;i++){
      const x=(i%3-1)*.022,z=(Math.floor(i/3)-1)*.022;
      oval(head,0xb47f61,x,.267-5.1*(x*x+z*z),z+.013,.0036,.002,.0036,6);
    }
  }else{
    const hairHi=shadeTint(lock,2.28);
    grid(head,lock,8,32,(j,a)=>{
      const front=max(0,cos(a)),sweep=sin(a);
      const f=1-j/8;
      const arc=f*(2.04-.9*front**1.38+(tang?.19:.025)*sweep*front+.075*sin(3*a));
      const x=(child?.102:.098)*sin(arc)*sweep;
      const z=.011-.116*sin(arc)*cos(a);
      return [x,.163+.118*cos(arc),z,.9+.18*cos(22*a-.4*j)];
    });
    for(const s of [-1,1]){
      twist(head,lock,[[s*.062,.211,-.068,.02],[s*.077,.166,-.05,.018],
        [s*.082,.127,-.035,.012],[s*.078,.086,-.039,.003]],6,.7);
      if(elder){
        for(let j=0;j<3;j++)twist(head,0x968979,[[s*(.077+j*.003),.189,-.058+j*.008,.002],[s*.086,.144,-.041+.007*j,.003],[s*.081,.103,-.039+j*.005,.001]],4);
      }
    }
    if(woman||child){
      const plum=(x,y,z,r)=>{
        for(let i=0;i<5;i++){
          const a=TAU*i/5;
          oval(head,tang?0xafebd7:i%2?accent:0xdc5146,x+r*sin(a),y+r*cos(a),z,.71*r,.83*r,.53*r,6);
        }
        oval(head,brass,x,y,z-.004,r*.55,r*.55,r*.5,6);
      };
      for(const s of [-1,1]){
        const start=tang?.029:0;
        for(let j=0;j<3;j++){
          const k=j*.01;
          twist(head,j===1?hairHi:lock,[[start,.221-k*.43,-.084,.012],
            [s*(.053-k*.2),.21-k,-.081-k*.48,.016-j*.002],
            [s*.083,.183-k,-.052,.013],[s*.088,.156-k,.002,.013],[s*.065,.192,.096,.011]],7,.64);
        }
        twist(head,lock,[[s*.078,.185,-.055,.007],[s*.084,.131,-.043,.006],
          [s*.079,.082,-.043,.003],[s*.074,(tang?.038:.062),-.037,.0002]],6);
      }
      if(child){
        for(const s of [-1,1]){
          oval(head,sash,s*.076,.224,.038,.041,.036,.046,10);
          oval(head,lock,s*.093,.252,.041,.043,.045,.049,10);
          oval(head,accent,s*.095,.234,-.003,.013,.014,.009,6);
        }
        for(let k=-3;k<=3;k++){
          const x=.018*k,z=.0025*k*k;
          twist(head,lock,[[x,.221,z-.078,.016],[x-.01,.19,z-.098,.015],[x-.004,.159+.007*abs(k),z-.11,.001]],6,.64);
        }
      }else if(tang){
        oval(head,lock,-.014,.232,.096,.062,.084,.061,14);
        oval(head,lock,.015,.279,.068,.052,.038,.05,12);
        for(let i=0;i<5;i++){
          const x=-.049+i*.018;
          twist(head,i%2?hairHi:lock,[[x,.223,.075,.007],[x-.022,.287,.053,.011],[x+.008,.306,.083,.012],[x+.025,.264,.137,.009],[x-.01,.222,.13,.004]],6);
        }
        rod(head,brass,[-.139,.281,.08],[.11,.244,.062],.004);
        rod(head,0x70b8a6,[-.153,.283,.08],[-.097,.274,.077],.008,.006);
        plum(-.102,.251,.01,.015);plum(-.083,.267,.032,.009);
        for(let k=0;k<2;k++){
          const x=-.121+k*.012,h=.142-.028*k;
          rod(head,brass,[x,.276,.065],[x,h,.062],.0018);
          oval(head,brass,x,h,.062,.005,.004,.005,6);
          oval(head,0x83d4b7,x,h-.015,.062,.007,.013,.007,8);
        }
      }else{
        const high=id==='dyer'||id==='silk';
        oval(head,lock,0,high?.254:.222,.095,.074,.059,.066,14);
        rod(head,brass,[-.14,.223,.094],[.122,.278,.1],.004);
        for(let j=0;j<(id==='flower'?7:3);j++){
          const a=j*.51;
          plum(.098*cos(a),.222+.02*sin(a),.044-.106*sin(a),j===1?.016:.012);
        }
        twist(head,lock,[[0,.221,.105,.056],[-.013,.156,.108,.058],[.015,.079,.114,.046],[.01,-.03,.131,.052],[-.015,-.127,.146,.034]],10,.72);
        rod(head,accent,[0,.035,.119],[0,.049,.116],.058,.054,10);
      }
    }else if(turban){
      const wrap=id==='potter'?sash:accent;
      cloth(head,wrap,[[.164,.107,.124,0,.009],[.199,.111,.128,0,.012],[.234,.109,.126,0,.014],[.274,.085,.096,0,.02],[.293,.001,.001,0,.024]],24,.008);
      for(let i=0;i<3;i++){
        grid(head,i===1?shadeTint(wrap,.69):shadeTint(wrap,1.13),2,24,(j,a)=>{
          const r=1+.029*sin(j*PI/2);
          return [.111*sin(a)*r,.17+.022*i+.011*j+.013*sin(a+i*.38),.011-.128*cos(a)*r,1-.18*j];
        });
      }
      cloth(head,id==='potter'?accent:sash,[[.168,.115,.134,0,.012],[.179,.116,.135,0,.012]],24);
      oval(head,wrap,.061,.231,.122,.037,.039,.038,8);
      twist(head,wrap,[[.057,.226,.119,.023],[.079,.198,.152,.022],[.093,.084,.149,.021],[.112,.037,.136,.013]],6,.65);
    }else if(carrier){
      cloth(head,0xc99e67,[[.171,.347],[.19,.348],[.275,.166],[.345,.002]],24,.018);
      cloth(head,umber,[[.169,.352],[.182,.352]],24);
      for(let i=0;i<12;i++)rod(head,0x88613e,[0,.346,0],[.348*sin(i*TAU/12),.191,.348*cos(i*TAU/12)],.004);
    }else{
      cloth(head,sash,[[.16,.105,.123],[.202,.108,.12],[.316,.086,.099],[.324,.001]],16);
      cloth(head,accent,[[.177,.108,.124],[.19,.111,.124]],16);
      if(id==='tea'){
        cloth(head,0x1e3540,[[.194,.109,.128],[.229,.117,.141],[.286,.101,.117],[.334,.023,.027],[.34,.001,.001]],16,.009);
        oval(head,brass,0,.214,-.137,.006,.011,.004,6);
        oval(head,0x395a52,0,.325,.003,.039,.024,.039);
      }
      if(guard)oval(head,brass,0,.216,-.121,.017,.027,.008);
    }
  }
  for(const s of [-1,1]){
    const thigh=joint(pelvis,'股',.088*s,0,0),shin=joint(thigh,'膝',0,-.405,0),foot=joint(shin,'踝',0,-.395,0);
    cloth(thigh,sash,[[-.441,.066],[-.33,.079],[-.191,.086],[-.058,.093],[.021,.084]],12,.021);
    cloth(shin,sash,[[-.375,.043],[-.22,.062],[-.195,.079],[-.136,.073],[-.099,.082],[.05,.064]],12,.021);
    cloth(shin,boot,[[-.422,.047],[-.359,.052],[-.286,.063],[-.168,.072],[-.154,.078]],12);
    cloth(shin,accent,[[-.182,.076],[-.169,.078]],12);
    for(let i=0;i<2;i++){
      const y=-.242-i*.061;
      cloth(shin,shadeTint(boot,1.52),[[y,.072-.004*i],[y+.016,.074-.004*i]],12,.013);
    }
    cloth(foot,boot,[[-.079,.064,.127,0,-.055],[-.055,.065,.128,0,-.055],[-.026,.057,.117,0,-.046],[.006,.046,.065,0,-.018],[.017,.044]],16);
    cloth(foot,0x957354,[[-.093,.061,.123,0,-.055],[-.087,.065,.129,0,-.055],[-.076,.065,.129,0,-.055]],16);
    legs.push({s,thigh,shin,foot});
    const arm=joint(body,'肩',s*(shoulder-.008),.386,0),elbow=joint(arm,'肘',0,-.288,0),hand=joint(elbow,'手',0,-.26,0);
    const cuff=slender?.088:.083;
    const radius=slender?.073:.084;
    cloth(arm,robe,[[-.336,.035],[-.309,.067],[-.267,.076],[-.241,.079],[-.211,.073],
      [-.143,radius],[-.073,radius+.002],[-.032,radius+.005,.087],[.008,radius,.083],
      [.031,radius*.79,.064],[.051,radius*.47,.041],[.06,.004]],16,.013);
    if(broad||id==='patrol'){
      cloth(arm,sash,[[-.198,radius,.081],[-.176,radius+.004,.085]],16);
      cloth(arm,accent,[[-.192,radius+.003,.084],[-.186,radius+.005,.086]],16);
    }
    cloth(elbow,robe,[[-.234,cuff],[-.153,cuff-.008],[-.132,.082],[-.074,.075],[-.042,.081],[.039,.069]],14,.024);
    cloth(elbow,sash,[[-.25,.046],[-.243,cuff+.009],[-.194,cuff+.004]],16);
    for(const y of [-.241,-.204])cloth(elbow,accent,[[y,cuff+.011],[y+.008,cuff+.011]],16);
    cloth(elbow,piping,[[-.255,.033],[-.247,.058],[-.238,.055]],12);
    // The four bent fingers wrap around tools. A bare hand has a relaxed
    // curve and a distinct thumb rather than a smooth ball at the cuff.
    const hold=s===1&&!tang&&!cowl&&!unladen;
    oval(elbow,skin,0,-.26,0,.031,.039,.033,8);
    oval(hand,skin,.012*s,-.034,.002,.027,.048,.043,10);
    for(let j=0;j<4;j++){
      const l=[.048,.056,.05,.038][j],z=(j-1.5)*.018,r=.0104-.0005*j;
      if(hold){
        const y=-.015-.016*j;
        twist(hand,skin,[[s*.021,y,.016,r],[s*.022,y,-.014,r],[0,y,-.029,r*.9],[-s*.017,y,-.021,r*.8],[-s*.021,y,-.005,.003]],6);
      }else{
        twist(hand,skin,[[s*.011,-.051,z,r],[s*.01,-.066,z,r],[s*.004,-.065-l*.56,z,r*.91],
          [-s*.011,-.062-l,z,r*.84],[-s*.018,-.066-l,z,.002]],6);
      }
    }
    twist(hand,skin,[[s*.007,-.016,-.019,.018],[-s*.008,-.034,-.038,.016],[-s*.021,-.05,-.04,.011],[-s*.026,-.057,-.032,.005]],7);
    arms.push({s,arm,elbow,hand});
  }
  const left=arms[0].hand,right=arms[1].hand;
  let lamp,umbrella,spinner,yoke;
  if(!carrier&&!indoor){
    // Oil-paper umbrella travels with the off hand.
    umbrella=joint(left,'油纸伞',0,-.04,0);
    rod(umbrella,umber,[0,-.085,0],[0,1.16,0],.013);
    const paper=woman||id==='watch'?0xad3c2d:child||cowl?0xe0ad5e:0x497877;
    cloth(umbrella,paper,[[.795,.695],[.97,.43],[1.064,.16],[1.088,.004]],24,.012);
    cloth(umbrella,cream,[[.797,.695],[.812,.681]],24);
    for(let i=0;i<12;i++){
      const a=TAU*i/12;
      path(umbrella,umber,.004,[0,.776,0],[.337*cos(a),.982,.337*sin(a)],[.695*cos(a),.795,.695*sin(a)]);
    }
    oval(umbrella,brass,0,1.1,0,.028,.036,.028);
  }
  if(guard){
    lamp=joint(right,'巡灯',0,-.052,-.015);
    rod(lamp,umber,[0,.02,.035],[0,.02,-.32],.013);
    rod(lamp,brass,[0,.025,-.28],[0,-.158,-.28],.005);
    cloth(lamp,new T.Color(4.9,1.84,.31),[[-.42,.077,.077,0,-.28],[-.36,.119,.119,0,-.28],[-.226,.119,.119,0,-.28],[-.159,.077,.077,0,-.28]],12);
    for(const y of [-.426,-.16])rod(lamp,0x8f2b1e,[0,y,-.28],[0,y+.023,-.28],.095,.095,12);
    rod(lamp,0xb3381c,[0,-.4,-.28],[0,-.58,-.28],.012,.031);
    for(let i=0;i<6;i++)rod(lamp,umber,[.12*cos(i*PI/3),-.37,-.28+.12*sin(i*PI/3)],[.12*cos(i*PI/3),-.226,-.28+.12*sin(i*PI/3)],.004);
  }else if(carrier){
    yoke=joint(body,'扁担',.161,.449,0);
    rod(yoke,0xbe8c51,[0,0,-.902],[0,0,.902],.023);
    for(const q of [-.75,.75]){
      for(const j of [-1,1])rod(yoke,umber,[0,.01,q],[.199*j,-.702,q],.009);
      cloth(yoke,0xb17642,[[-1.004,.11,.11,0,q],[-.713,.207,.207,0,q],[-.691,.208,.208,0,q]],12);
      for(let i=0;i<6;i++)rod(yoke,umber,[0,-.984+i*.052,q],[0,-.973+i*.052,q],.127+.0176*i,.129+.0176*i,12);
      for(let i=0;i<9;i++)oval(yoke,i%2?0xb84024:0xe88b20,.122*sin(.79*i),-.702+.068*(i===8),q+.122*cos(.79*i),.069,.069,.065,6);
    }
  }else if(id==='mason'){
    rod(right,umber,[0,-.174,0],[0,.265,0],.019);
    box(right,0x4b4b51,0,.23,0,.087,.095,.216);
    box(right,0xacadb1,0,.23,-.114,.091,.101,.028);
  }else if(child){
    rod(right,brass,[0,-.056,0],[0,.514,-.076],.009);
    spinner=joint(right,'风车',0,.507,-.087);
    for(let i=0;i<4;i++){
      const a=PI*.5*i;
      rod(spinner,[0xdd4a25,0xefa53c,0x5ba6aa,0xf6cd8e][i],[0,0,0],[.117*cos(a),.117*sin(a),0],.012,.056,4);
    }
    oval(spinner,brass,0,0,-.017,.029,.029,.03);
  }else if(id==='tea'){
    cloth(right,umber,[[.006,.013],[.017,.084],[.021,.092],[.03,.095],[.029,.012]],20);
    cloth(right,0xb9ddc9,[[.03,.031],[.043,.031],[.054,.053],[.084,.064],[.103,.068],[.102,.062]],20);
    cloth(right,0x266074,[[.088,.066],[.094,.068]],20);
    cloth(right,0x91582b,[[.096,.064],[.095,.001]],20);
  }else if(id==='potter'){
    cloth(right,0x94b8b6,[[.012,.038],[.07,.074],[.106,.084],[.132,.079],[.174,.059],[.195,.084],[.194,.077],[.174,.053]],20);
    cloth(right,0x475978,[[.163,.067],[.168,.066]],20);
    rod(right,0xedda9a,[0,.19,0],[0,.201,0],.087,.087,20);
  }else if(id==='flower'||id==='fruit'){
    cloth(right,0xb7793d,[[-.224,.114],[-.099,.179],[-.083,.181]],12);
    for(const side of [-1,1])rod(right,brass,[0,.01,0],[side*.169,-.089,0],.008);
    for(let i=0;i<10;i++){
      const a=.7*i,h=i===9?.048:0;
      oval(right,id==='flower'?(i%2?0xfda18e:0xc52644):(i%2?0xffc13d:0xea6124),.104*sin(a),-.084+h,.104*cos(a),.052,.05,.052,6);
    }
  }else if(id==='silk'||id==='dyer'){
    for(let i=0;i<3;i++)box(right,[0x284977,cream,sash][i],0,.015+i*.062,0,.299,.066,.197);
  }else if(id==='scribe'){
    box(right,cream,-.081,.052,0,.159,.22,.03);
    for(const z of [-.018,.018])box(right,0x2e4563,-.081,.052,z,.166,.226,.006);
    box(right,cream,-.124,.102,-.022,.033,.096,.003);
    for(let i=0;i<5;i++){
      box(right,0x604834,-.124,.13-i*.015,-.024,.016,.006,.002);
      box(right,cream,-.013,.142-i*.038,-.022,.022,.003,.002);
    }
    rod(right,cream,[-.021,-.012,-.024],[-.021,.144,-.024],.0018);
  }else if(id==='sailor'){
    for(let j=0;j<3;j++)for(let i=0;i<12;i++){
      const p=k=>[sin(k*TAU/12)*.111,cos(k*TAU/12)*.142-.176,.024*j];
      rod(right,0xc3905b,p(i),p(i+1),.013);
    }
  }
  const root=bake();root.name=name;root.scale.setScalar(size);
  if(child)head.scale.setScalar(1.17);
  const blinkPhase=id.charCodeAt(id.length-1)*.147;
  let swing=0,stride=0,shade=0;
  function pose(dt,t,speed=0,raining=false,night=false,talking=false,afraid=false){
    const k=1-exp(-12*dt);
    stride=mix(stride,Math.min(1,speed/1.04),k);
    swing+=dt*(2.8+speed*4.31)/size;
    shade=mix(shade,raining&&!carrier?1:0,k);
    const step=sin(swing)*stride,bob=cos(swing*2)*stride,hands=sin(t*2.31);
    const idle=(1-stride)*(!afraid&&!talking);
    const lean=afraid?.23:(carrier?.112:.022)+.055*stride;
    body.rotation.x=-lean-(talking?.04*hands:0)+(id==='mason'?-.06*idle*(1+hands):0);
    body.rotation.z=.034*step;
    body.position.y=.04+.0034*sin(t*2.71);
    head.rotation.y=(talking?.06:.17)*sin(t*1.26);
    head.rotation.x=.04+lean*.7+.045*sin(t*(talking?5.2:1.77));
    const cycle=(t+blinkPhase)%(3.24+.3*cos(blinkPhase));
    lids.scale.y=1-.94*clamp(1-abs(cycle-.102)/.098,0,1);
    lip.position.y=.064-(talking?.0028*(.5+.5*sin(t*22+sin(t*10))):0);
    let height=0;
    for(const {s,thigh,shin,foot} of legs){
      const fold=max(0,s*cos(swing));
      thigh.rotation.x=.073+s*step*.44+fold*stride*.194;
      shin.rotation.x=-.146-fold*stride*.65;
      foot.rotation.x=-(thigh.rotation.x+shin.rotation.x)*.82;
      height=max(height,.405*cos(thigh.rotation.x)+.395*cos(thigh.rotation.x+shin.rotation.x));
    }
    pelvis.position.y=.088+height+.002*bob;
    for(const {s,arm,elbow,hand} of arms){
      let lift=-.137-step*s*.39+.036*hands*idle,bend=.37,spread=.15*s;
      if(cowl){lift=.245;bend=1.92+.027*hands;spread=s*.078}
      if(carrier&&s===1){lift=1.41;bend=1.39;spread=-.07}
      if(s===1&&!carrier&&!cowl){
        lift=.14+.054*hands*idle; bend=1.23;
        if(tang||unladen){lift=-.18+.067*step;bend=.55+.43*talking;spread=unladen?.19:.105}
        if(id==='mason'){lift+=idle*.102*hands;bend+=.3*hands*idle}
        if(child){lift=.091;bend=1.19;spread=.38}
        if(id==='dyer'||id==='silk'||id==='scribe'){lift=.31;bend=1.44;spread=-.22}
        if(id==='tea'||id==='potter')bend+=idle*.36*(1+hands);
        if(id==='sailor'||id==='fruit'||id==='flower'){lift=.05-.23*step;bend=.64;spread=.34}
      }else if(s===-1){
        if(talking&&!cowl){lift=.24+.34*hands;bend=1.52}
        lift=mix(lift,.18,shade);bend=mix(bend,1.55,shade);spread=mix(spread,-.052,shade);
      }
      arm.rotation.set(lift,cowl?s*.61*(s===-1?1-shade:1):0,spread,'ZXY');elbow.rotation.x=bend;
      hand.rotation.set(-lift-bend-body.rotation.x+(id==='mason'&&s===1?.44*hands*idle:0),0,-spread,'XYZ');
      if(cowl)hand.rotateX((PI-.16)*(s===-1?1-shade:1));
      else if(s===-1&&talking)hand.rotateX((1.58+.29*hands)*(1-shade));
    }
    if(umbrella)umbrella.scale.setScalar(max(.0001,shade));
    if(lamp){lamp.scale.setScalar(night?1:.0001);lamp.rotation.x=.14*step+.043*sin(t*3)}
    if(spinner)spinner.rotation.z=t*3+swing*1.2;
    if(yoke)yoke.rotation.x=-body.rotation.x+.049*step;
  }
  return {root,pose};
}
