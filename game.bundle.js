(()=>{var ud=0,Sh=1,fd=2;var ks=1,dd=2,Ur=3,mi=0,sn=1,jt=2,Hs=0,Fr=1,zs=2,bh=3,Eh=4,pd=5;var Gs=100,md=101,gd=102,xd=103,_d=104,yd=200,vd=201,Md=202,Sd=203,Th=204,wh=205,bd=206,Ed=207,Td=208,wd=209,Ad=210,Rd=211,Cd=212,Id=213,Pd=214,Ja=0,ja=1,Qa=2,_r=3,ec=4,tc=5,nc=6,ic=7,Rc=0,Ld=1,Dd=2,gi=0,Ah=1,Rh=2,Ch=3,Ko=4,Ih=5,Ph=6,Lh=7,oh="attached",Nd="detached",Dh=300,Vs=301,Or=302,Cc=303,Ic=304,wn=1e3,Gn=1001,yr=1002,Bt=1003,Pc=1004;var Ws=1005;var Mt=1006,Br=1007;var Wt=1008;var Cn=1009,Nh=1010,Uh=1011,kr=1012,Lc=1013,ii=1014,On=1015,si=1016,Dc=1017,Nc=1018,Xs=1020,Fh=35902,Oh=35899,Bh=1021,kh=1022,Xn=1023,Fi=1026,Xi=1027,Hr=1028,Uc=1029,hs=1030,Fc=1031;var Oc=1033,Jo=33776,jo=33777,Qo=33778,ea=33779,Bc=35840,kc=35841,Hc=35842,zc=35843,Gc=36196,Vc=37492,Wc=37496,Xc=37488,qc=37489,ta=37490,$c=37491,Yc=37808,Zc=37809,Kc=37810,Jc=37811,jc=37812,Qc=37813,el=37814,tl=37815,nl=37816,il=37817,sl=37818,rl=37819,ol=37820,al=37821,cl=36492,ll=36494,hl=36495,ul=36283,fl=36284,na=36285,dl=36286;var Ts=2300,ws=2301,Za=2302,ah=2303,ch=2400,lh=2401,hh=2402,Ud=2500;var Hh=0,ia=1,zr=2,Fd=3200;var sa=0,Od=1,qi="",ct="srgb",gn="srgb-linear",go="linear",mt="srgb";var Ka=7680;var Bd=519,kd=512,Hd=513,zd=514,zh=515,Gd=516,Vd=517,Gh=518,Vh=519,Wh=35044;var Xh="300 es",Vn=2e3,vr=2001;function jm(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Qm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Mr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Wd(){let i=Mr("canvas");return i.style.display="block",i}var xf={},Sr=null;function xo(...i){let e="THREE."+i.shift();Sr?Sr("log",e,...i):console.log(e,...i)}function Xd(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Oe(...i){i=Xd(i);let e="THREE."+i.shift();if(Sr)Sr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Xe(...i){i=Xd(i);let e="THREE."+i.shift();if(Sr)Sr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Es(...i){let e=i.join(" ");e in xf||(xf[e]=!0,Oe(...i))}function qd(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var $d={[Ja]:Ja,[Qa]:nc,[ec]:ec,[_r]:tc,[ja]:ja,[nc]:Qa,[ic]:ic,[tc]:_r},ui=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},an=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],_f=1234567,uo=Math.PI/180,As=180/Math.PI;function ri(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(an[i&255]+an[i>>8&255]+an[i>>16&255]+an[i>>24&255]+"-"+an[e&255]+an[e>>8&255]+"-"+an[e>>16&15|64]+an[e>>24&255]+"-"+an[t&63|128]+an[t>>8&255]+"-"+an[t>>16&255]+an[t>>24&255]+an[n&255]+an[n>>8&255]+an[n>>16&255]+an[n>>24&255]).toLowerCase()}function st(i,e,t){return Math.max(e,Math.min(t,i))}function qh(i,e){return(i%e+e)%e}function e0(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function t0(i,e,t){return i!==e?(t-i)/(e-i):0}function fo(i,e,t){return(1-t)*i+t*e}function n0(i,e,t,n){return fo(i,e,1-Math.exp(-t*n))}function i0(i,e=1){return e-Math.abs(qh(i,e*2)-e)}function s0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function r0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function o0(i,e){return i+Math.floor(Math.random()*(e-i+1))}function a0(i,e){return i+Math.random()*(e-i)}function c0(i){return i*(.5-Math.random())}function l0(i){i!==void 0&&(_f=i);let e=_f+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function h0(i){return i*uo}function u0(i){return i*As}function f0(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function d0(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function $h(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function p0(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),h=o((e+n)/2),f=r((e-n)/2),u=o((e-n)/2),d=r((n-e)/2),m=o((n-e)/2);switch(s){case"XYX":i.set(a*h,c*f,c*u,a*l);break;case"YZY":i.set(c*u,a*h,c*f,a*l);break;case"ZXZ":i.set(c*f,c*u,a*h,a*l);break;case"XZX":i.set(a*h,c*m,c*d,a*l);break;case"YXY":i.set(c*d,a*h,c*m,a*l);break;case"ZYZ":i.set(c*m,c*d,a*h,a*l);break;default:Oe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function pl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Yh(i,e){if(e.constructor===Float32Array)return i;let t=pl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Zh(i,e){if(e.constructor===Float32Array)return i;let t=pl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Ft={DEG2RAD:uo,RAD2DEG:As,generateUUID:ri,clamp:st,euclideanModulo:qh,mapLinear:e0,inverseLerp:t0,lerp:fo,damp:n0,pingpong:i0,smoothstep:s0,smootherstep:r0,randInt:o0,randFloat:a0,randFloatSpread:c0,seededRandom:l0,degToRad:h0,radToDeg:u0,isPowerOfTwo:f0,ceilPowerOfTwo:d0,floorPowerOfTwo:$h,setQuaternionFromProperEuler:p0,normalize:Zh,denormalize:Yh},tu=class tu{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(st(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};tu.prototype.isVector2=!0;var de=tu,xn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],f=n[s+3],u=r[o+0],d=r[o+1],m=r[o+2],x=r[o+3];if(f!==x||c!==u||l!==d||h!==m){let p=c*u+l*d+h*m+f*x;p<0&&(u=-u,d=-d,m=-m,x=-x,p=-p);let g=1-a;if(p<.9995){let y=Math.acos(p),v=Math.sin(y);g=Math.sin(g*y)/v,a=Math.sin(a*y)/v,c=c*g+u*a,l=l*g+d*a,h=h*g+m*a,f=f*g+x*a}else{c=c*g+u*a,l=l*g+d*a,h=h*g+m*a,f=f*g+x*a;let y=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=y,l*=y,h*=y,f*=y}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],f=r[o],u=r[o+1],d=r[o+2],m=r[o+3];return e[t]=a*m+h*f+c*d-l*u,e[t+1]=c*m+h*u+l*f-a*d,e[t+2]=l*m+h*d+a*u-c*f,e[t+3]=h*m-a*f-c*u-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),f=a(r/2),u=c(n/2),d=c(s/2),m=c(r/2);switch(o){case"XYZ":this._x=u*h*f+l*d*m,this._y=l*d*f-u*h*m,this._z=l*h*m+u*d*f,this._w=l*h*f-u*d*m;break;case"YXZ":this._x=u*h*f+l*d*m,this._y=l*d*f-u*h*m,this._z=l*h*m-u*d*f,this._w=l*h*f+u*d*m;break;case"ZXY":this._x=u*h*f-l*d*m,this._y=l*d*f+u*h*m,this._z=l*h*m+u*d*f,this._w=l*h*f-u*d*m;break;case"ZYX":this._x=u*h*f-l*d*m,this._y=l*d*f+u*h*m,this._z=l*h*m-u*d*f,this._w=l*h*f+u*d*m;break;case"YZX":this._x=u*h*f+l*d*m,this._y=l*d*f+u*h*m,this._z=l*h*m-u*d*f,this._w=l*h*f-u*d*m;break;case"XZY":this._x=u*h*f-l*d*m,this._y=l*d*f-u*h*m,this._z=l*h*m+u*d*f,this._w=l*h*f+u*d*m;break;default:Oe("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],f=t[10],u=n+a+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>f){let d=2*Math.sqrt(1+n-a-f);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>f){let d=2*Math.sqrt(1+a-n-f);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+f-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(st(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let c=1-t;if(a<.9995){let l=Math.acos(a),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},nu=class nu{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(yf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(yf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),h=2*(a*t-r*s),f=2*(r*n-o*t);return this.x=t+c*l+o*f-a*h,this.y=n+c*h+a*l-r*f,this.z=s+c*f+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ll.copy(this).projectOnVector(e),this.sub(Ll)}reflect(e){return this.sub(Ll.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(st(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};nu.prototype.isVector3=!0;var O=nu,Ll=new O,yf=new xn,iu=class iu{constructor(e,t,n,s,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],f=n[7],u=n[2],d=n[5],m=n[8],x=s[0],p=s[3],g=s[6],y=s[1],v=s[4],M=s[7],b=s[2],E=s[5],_=s[8];return r[0]=o*x+a*y+c*b,r[3]=o*p+a*v+c*E,r[6]=o*g+a*M+c*_,r[1]=l*x+h*y+f*b,r[4]=l*p+h*v+f*E,r[7]=l*g+h*M+f*_,r[2]=u*x+d*y+m*b,r[5]=u*p+d*v+m*E,r[8]=u*g+d*M+m*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],f=h*o-a*l,u=a*c-h*r,d=l*r-o*c,m=t*f+n*u+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return e[0]=f*x,e[1]=(s*l-h*n)*x,e[2]=(a*n-s*o)*x,e[3]=u*x,e[4]=(h*t-s*c)*x,e[5]=(s*r-a*t)*x,e[6]=d*x,e[7]=(n*c-l*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return Es("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Dl.makeScale(e,t)),this}rotate(e){return Es("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Dl.makeRotation(-e)),this}translate(e,t){return Es("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Dl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};iu.prototype.isMatrix3=!0;var $e=iu,Dl=new $e,vf=new $e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Mf=new $e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function m0(){let i={enabled:!0,workingColorSpace:gn,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===mt&&(s.r=Ui(s.r),s.g=Ui(s.g),s.b=Ui(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===mt&&(s.r=xr(s.r),s.g=xr(s.g),s.b=xr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===qi?go:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[gn]:{primaries:e,whitePoint:n,transfer:go,toXYZ:vf,fromXYZ:Mf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:ct},outputColorSpaceConfig:{drawingBufferColorSpace:ct}},[ct]:{primaries:e,whitePoint:n,transfer:mt,toXYZ:vf,fromXYZ:Mf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:ct}}}),i}var it=m0();function Ui(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function xr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Qs,sc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Qs===void 0&&(Qs=Mr("canvas")),Qs.width=e.width,Qs.height=e.height;let s=Qs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Qs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Mr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ui(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ui(t[n]/255)*255):t[n]=Ui(t[n]);return{data:t,width:e.width,height:e.height}}else return Oe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},g0=0,br=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:g0++}),this.uuid=ri(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Nl(s[o].image)):r.push(Nl(s[o]))}else r=Nl(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Nl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?sc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Oe("Texture: Unable to serialize Texture."),{})}var x0=0,Ul=new O,Vt=class i extends ui{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Gn,s=Gn,r=Mt,o=Wt,a=Xn,c=Cn,l=i.DEFAULT_ANISOTROPY,h=qi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:x0++}),this.uuid=ri(),this.name="",this.source=new br(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new de(0,0),this.repeat=new de(1,1),this.center=new de(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $e,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ul).x}get height(){return this.source.getSize(Ul).y}get depth(){return this.source.getSize(Ul).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Oe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Oe(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Dh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case wn:e.x=e.x-Math.floor(e.x);break;case Gn:e.x=e.x<0?0:1;break;case yr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case wn:e.y=e.y-Math.floor(e.y);break;case Gn:e.y=e.y<0?0:1;break;case yr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Vt.DEFAULT_IMAGE=null;Vt.DEFAULT_MAPPING=Dh;Vt.DEFAULT_ANISOTROPY=1;var su=class su{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],f=c[8],u=c[1],d=c[5],m=c[9],x=c[2],p=c[6],g=c[10];if(Math.abs(h-u)<.01&&Math.abs(f-x)<.01&&Math.abs(m-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+x)<.1&&Math.abs(m+p)<.1&&Math.abs(l+d+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(l+1)/2,M=(d+1)/2,b=(g+1)/2,E=(h+u)/4,_=(f+x)/4,S=(m+p)/4;return v>M&&v>b?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=E/n,r=_/n):M>b?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=E/s,r=S/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=_/r,s=S/r),this.set(n,s,r,t),this}let y=Math.sqrt((p-m)*(p-m)+(f-x)*(f-x)+(u-h)*(u-h));return Math.abs(y)<.001&&(y=1),this.x=(p-m)/y,this.y=(f-x)/y,this.z=(u-h)/y,this.w=Math.acos((l+d+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this.w=st(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this.w=st(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};su.prototype.isVector4=!0;var _t=su,rc=class extends ui{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Mt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new _t(0,0,e,t),this.scissorTest=!1,this.viewport=new _t(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Vt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Mt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new br(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Nn=class extends rc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},_o=class extends Vt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Bt,this.minFilter=Bt,this.wrapR=Gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var oc=class extends Vt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Bt,this.minFilter=Bt,this.wrapR=Gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Ac=class Ac{constructor(e,t,n,s,r,o,a,c,l,h,f,u,d,m,x,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,h,f,u,d,m,x,p)}set(e,t,n,s,r,o,a,c,l,h,f,u,d,m,x,p){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=c,g[2]=l,g[6]=h,g[10]=f,g[14]=u,g[3]=d,g[7]=m,g[11]=x,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ac().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/er.setFromMatrixColumn(e,0).length(),r=1/er.setFromMatrixColumn(e,1).length(),o=1/er.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let u=o*h,d=o*f,m=a*h,x=a*f;t[0]=c*h,t[4]=-c*f,t[8]=l,t[1]=d+m*l,t[5]=u-x*l,t[9]=-a*c,t[2]=x-u*l,t[6]=m+d*l,t[10]=o*c}else if(e.order==="YXZ"){let u=c*h,d=c*f,m=l*h,x=l*f;t[0]=u+x*a,t[4]=m*a-d,t[8]=o*l,t[1]=o*f,t[5]=o*h,t[9]=-a,t[2]=d*a-m,t[6]=x+u*a,t[10]=o*c}else if(e.order==="ZXY"){let u=c*h,d=c*f,m=l*h,x=l*f;t[0]=u-x*a,t[4]=-o*f,t[8]=m+d*a,t[1]=d+m*a,t[5]=o*h,t[9]=x-u*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let u=o*h,d=o*f,m=a*h,x=a*f;t[0]=c*h,t[4]=m*l-d,t[8]=u*l+x,t[1]=c*f,t[5]=x*l+u,t[9]=d*l-m,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let u=o*c,d=o*l,m=a*c,x=a*l;t[0]=c*h,t[4]=x-u*f,t[8]=m*f+d,t[1]=f,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=d*f+m,t[10]=u-x*f}else if(e.order==="XZY"){let u=o*c,d=o*l,m=a*c,x=a*l;t[0]=c*h,t[4]=-f,t[8]=l*h,t[1]=u*f+x,t[5]=o*h,t[9]=d*f-m,t[2]=m*f-d,t[6]=a*h,t[10]=x*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(_0,e,y0)}lookAt(e,t,n){let s=this.elements;return Ln.subVectors(e,t),Ln.lengthSq()===0&&(Ln.z=1),Ln.normalize(),Qi.crossVectors(n,Ln),Qi.lengthSq()===0&&(Math.abs(n.z)===1?Ln.x+=1e-4:Ln.z+=1e-4,Ln.normalize(),Qi.crossVectors(n,Ln)),Qi.normalize(),ya.crossVectors(Ln,Qi),s[0]=Qi.x,s[4]=ya.x,s[8]=Ln.x,s[1]=Qi.y,s[5]=ya.y,s[9]=Ln.y,s[2]=Qi.z,s[6]=ya.z,s[10]=Ln.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],f=n[5],u=n[9],d=n[13],m=n[2],x=n[6],p=n[10],g=n[14],y=n[3],v=n[7],M=n[11],b=n[15],E=s[0],_=s[4],S=s[8],C=s[12],T=s[1],I=s[5],L=s[9],B=s[13],A=s[2],N=s[6],P=s[10],U=s[14],H=s[3],F=s[7],V=s[11],X=s[15];return r[0]=o*E+a*T+c*A+l*H,r[4]=o*_+a*I+c*N+l*F,r[8]=o*S+a*L+c*P+l*V,r[12]=o*C+a*B+c*U+l*X,r[1]=h*E+f*T+u*A+d*H,r[5]=h*_+f*I+u*N+d*F,r[9]=h*S+f*L+u*P+d*V,r[13]=h*C+f*B+u*U+d*X,r[2]=m*E+x*T+p*A+g*H,r[6]=m*_+x*I+p*N+g*F,r[10]=m*S+x*L+p*P+g*V,r[14]=m*C+x*B+p*U+g*X,r[3]=y*E+v*T+M*A+b*H,r[7]=y*_+v*I+M*N+b*F,r[11]=y*S+v*L+M*P+b*V,r[15]=y*C+v*B+M*U+b*X,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],f=e[6],u=e[10],d=e[14],m=e[3],x=e[7],p=e[11],g=e[15],y=c*d-l*u,v=a*d-l*f,M=a*u-c*f,b=o*d-l*h,E=o*u-c*h,_=o*f-a*h;return t*(x*y-p*v+g*M)-n*(m*y-p*b+g*E)+s*(m*v-x*b+g*_)-r*(m*M-x*E+p*_)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],c=e[2],l=e[6],h=e[10];return t*(o*h-a*l)-n*(r*h-a*c)+s*(r*l-o*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],f=e[9],u=e[10],d=e[11],m=e[12],x=e[13],p=e[14],g=e[15],y=t*a-n*o,v=t*c-s*o,M=t*l-r*o,b=n*c-s*a,E=n*l-r*a,_=s*l-r*c,S=h*x-f*m,C=h*p-u*m,T=h*g-d*m,I=f*p-u*x,L=f*g-d*x,B=u*g-d*p,A=y*B-v*L+M*I+b*T-E*C+_*S;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/A;return e[0]=(a*B-c*L+l*I)*N,e[1]=(s*L-n*B-r*I)*N,e[2]=(x*_-p*E+g*b)*N,e[3]=(u*E-f*_-d*b)*N,e[4]=(c*T-o*B-l*C)*N,e[5]=(t*B-s*T+r*C)*N,e[6]=(p*M-m*_-g*v)*N,e[7]=(h*_-u*M+d*v)*N,e[8]=(o*L-a*T+l*S)*N,e[9]=(n*T-t*L-r*S)*N,e[10]=(m*E-x*M+g*y)*N,e[11]=(f*M-h*E-d*y)*N,e[12]=(a*C-o*I-c*S)*N,e[13]=(t*I-n*C+s*S)*N,e[14]=(x*v-m*b-p*y)*N,e[15]=(h*b-f*v+u*y)*N,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,f=a+a,u=r*l,d=r*h,m=r*f,x=o*h,p=o*f,g=a*f,y=c*l,v=c*h,M=c*f,b=n.x,E=n.y,_=n.z;return s[0]=(1-(x+g))*b,s[1]=(d+M)*b,s[2]=(m-v)*b,s[3]=0,s[4]=(d-M)*E,s[5]=(1-(u+g))*E,s[6]=(p+y)*E,s[7]=0,s[8]=(m+v)*_,s[9]=(p-y)*_,s[10]=(1-(u+x))*_,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=er.set(s[0],s[1],s[2]).length(),a=er.set(s[4],s[5],s[6]).length(),c=er.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Qn.copy(this);let l=1/o,h=1/a,f=1/c;return Qn.elements[0]*=l,Qn.elements[1]*=l,Qn.elements[2]*=l,Qn.elements[4]*=h,Qn.elements[5]*=h,Qn.elements[6]*=h,Qn.elements[8]*=f,Qn.elements[9]*=f,Qn.elements[10]*=f,t.setFromRotationMatrix(Qn),n.x=o,n.y=a,n.z=c,this}makePerspective(e,t,n,s,r,o,a=Vn,c=!1){let l=this.elements,h=2*r/(t-e),f=2*r/(n-s),u=(t+e)/(t-e),d=(n+s)/(n-s),m,x;if(c)m=r/(o-r),x=o*r/(o-r);else if(a===Vn)m=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===vr)m=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=f,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Vn,c=!1){let l=this.elements,h=2/(t-e),f=2/(n-s),u=-(t+e)/(t-e),d=-(n+s)/(n-s),m,x;if(c)m=1/(o-r),x=o/(o-r);else if(a===Vn)m=-2/(o-r),x=-(o+r)/(o-r);else if(a===vr)m=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=f,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Ac.prototype.isMatrix4=!0;var Ge=Ac,er=new O,Qn=new Ge,_0=new O(0,0,0),y0=new O(1,1,1),Qi=new O,ya=new O,Ln=new O,Sf=new Ge,bf=new xn,fi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(st(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-st(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(st(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-st(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(st(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-st(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Oe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Sf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Sf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return bf.setFromEuler(this),this.setFromQuaternion(bf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};fi.DEFAULT_ORDER="XYZ";var yo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},v0=0,Ef=new O,tr=new xn,Ri=new Ge,va=new O,jr=new O,M0=new O,S0=new xn,Tf=new O(1,0,0),wf=new O(0,1,0),Af=new O(0,0,1),Rf={type:"added"},b0={type:"removed"},nr={type:"childadded",child:null},Fl={type:"childremoved",child:null},gt=class i extends ui{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:v0++}),this.uuid=ri(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new O,t=new fi,n=new xn,s=new O(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ge},normalMatrix:{value:new $e}}),this.matrix=new Ge,this.matrixWorld=new Ge,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new yo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return tr.setFromAxisAngle(e,t),this.quaternion.multiply(tr),this}rotateOnWorldAxis(e,t){return tr.setFromAxisAngle(e,t),this.quaternion.premultiply(tr),this}rotateX(e){return this.rotateOnAxis(Tf,e)}rotateY(e){return this.rotateOnAxis(wf,e)}rotateZ(e){return this.rotateOnAxis(Af,e)}translateOnAxis(e,t){return Ef.copy(e).applyQuaternion(this.quaternion),this.position.add(Ef.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Tf,e)}translateY(e){return this.translateOnAxis(wf,e)}translateZ(e){return this.translateOnAxis(Af,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ri.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?va.copy(e):va.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),jr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ri.lookAt(jr,va,this.up):Ri.lookAt(va,jr,this.up),this.quaternion.setFromRotationMatrix(Ri),s&&(Ri.extractRotation(s.matrixWorld),tr.setFromRotationMatrix(Ri),this.quaternion.premultiply(tr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Xe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Rf),nr.child=e,this.dispatchEvent(nr),nr.child=null):Xe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(b0),Fl.child=e,this.dispatchEvent(Fl),Fl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ri.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ri.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ri),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Rf),nr.child=e,this.dispatchEvent(nr),nr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(jr,e,M0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(jr,S0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let f=c[l];r(e.shapes,f)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),f=o(e.shapes),u=o(e.skeletons),d=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};gt.DEFAULT_UP=new O(0,1,0);gt.DEFAULT_MATRIX_AUTO_UPDATE=!0;gt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ft=class extends gt{constructor(){super(),this.isGroup=!0,this.type="Group"}},E0={type:"move"},Er=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ft,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ft,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ft,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let x of e.hand.values()){let p=t.getJointPose(x,n),g=this._getHandJoint(l,x);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,m=.005;l.inputState.pinching&&u>d+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=d-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(E0)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ft;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Yd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},es={h:0,s:0,l:0},Ma={h:0,s:0,l:0};function Ol(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ie=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ct){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,it.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=it.workingColorSpace){return this.r=e,this.g=t,this.b=n,it.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=it.workingColorSpace){if(e=qh(e,1),t=st(t,0,1),n=st(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Ol(o,r,e+1/3),this.g=Ol(o,r,e),this.b=Ol(o,r,e-1/3)}return it.colorSpaceToWorking(this,s),this}setStyle(e,t=ct){function n(r){r!==void 0&&parseFloat(r)<1&&Oe("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Oe("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Oe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ct){let n=Yd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Oe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ui(e.r),this.g=Ui(e.g),this.b=Ui(e.b),this}copyLinearToSRGB(e){return this.r=xr(e.r),this.g=xr(e.g),this.b=xr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ct){return it.workingToColorSpace(cn.copy(this),e),Math.round(st(cn.r*255,0,255))*65536+Math.round(st(cn.g*255,0,255))*256+Math.round(st(cn.b*255,0,255))}getHexString(e=ct){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=it.workingColorSpace){it.workingToColorSpace(cn.copy(this),t);let n=cn.r,s=cn.g,r=cn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let f=o-a;switch(l=h<=.5?f/(o+a):f/(2-o-a),o){case n:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-n)/f+2;break;case r:c=(n-s)/f+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=it.workingColorSpace){return it.workingToColorSpace(cn.copy(this),t),e.r=cn.r,e.g=cn.g,e.b=cn.b,e}getStyle(e=ct){it.workingToColorSpace(cn.copy(this),e);let t=cn.r,n=cn.g,s=cn.b;return e!==ct?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(es),this.setHSL(es.h+e,es.s+t,es.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(es),e.getHSL(Ma);let n=fo(es.h,Ma.h,t),s=fo(es.s,Ma.s,t),r=fo(es.l,Ma.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},cn=new Ie;Ie.NAMES=Yd;var vo=class extends gt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fi,this.environmentIntensity=1,this.environmentRotation=new fi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ei=new O,Ci=new O,Bl=new O,Ii=new O,ir=new O,sr=new O,Cf=new O,kl=new O,Hl=new O,zl=new O,Gl=new _t,Vl=new _t,Wl=new _t,Ni=class i{constructor(e=new O,t=new O,n=new O){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),ei.subVectors(e,t),s.cross(ei);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){ei.subVectors(s,t),Ci.subVectors(n,t),Bl.subVectors(e,t);let o=ei.dot(ei),a=ei.dot(Ci),c=ei.dot(Bl),l=Ci.dot(Ci),h=Ci.dot(Bl),f=o*l-a*a;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(l*c-a*h)*u,m=(o*h-a*c)*u;return r.set(1-d-m,m,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ii)===null?!1:Ii.x>=0&&Ii.y>=0&&Ii.x+Ii.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,Ii)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ii.x),c.addScaledVector(o,Ii.y),c.addScaledVector(a,Ii.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return Gl.setScalar(0),Vl.setScalar(0),Wl.setScalar(0),Gl.fromBufferAttribute(e,t),Vl.fromBufferAttribute(e,n),Wl.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Gl,r.x),o.addScaledVector(Vl,r.y),o.addScaledVector(Wl,r.z),o}static isFrontFacing(e,t,n,s){return ei.subVectors(n,t),Ci.subVectors(e,t),ei.cross(Ci).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ei.subVectors(this.c,this.b),Ci.subVectors(this.a,this.b),ei.cross(Ci).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;ir.subVectors(s,n),sr.subVectors(r,n),kl.subVectors(e,n);let c=ir.dot(kl),l=sr.dot(kl);if(c<=0&&l<=0)return t.copy(n);Hl.subVectors(e,s);let h=ir.dot(Hl),f=sr.dot(Hl);if(h>=0&&f<=h)return t.copy(s);let u=c*f-h*l;if(u<=0&&c>=0&&h<=0&&c-h>0)return o=c/(c-h),t.copy(n).addScaledVector(ir,o);zl.subVectors(e,r);let d=ir.dot(zl),m=sr.dot(zl);if(m>=0&&d<=m)return t.copy(r);let x=d*l-c*m;if(x<=0&&l>=0&&m<=0)return a=l/(l-m),t.copy(n).addScaledVector(sr,a);let p=h*m-d*f;if(p<=0&&f-h>=0&&d-m>=0)return Cf.subVectors(r,s),a=(f-h)/(f-h+(d-m)),t.copy(s).addScaledVector(Cf,a);let g=1/(p+x+u);return o=x*g,a=u*g,t.copy(n).addScaledVector(ir,o).addScaledVector(sr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},tn=class{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ti.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ti.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ti.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ti):ti.fromBufferAttribute(r,o),ti.applyMatrix4(e.matrixWorld),this.expandByPoint(ti);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Sa.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Sa.copy(n.boundingBox)),Sa.applyMatrix4(e.matrixWorld),this.union(Sa)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ti),ti.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Qr),ba.subVectors(this.max,Qr),rr.subVectors(e.a,Qr),or.subVectors(e.b,Qr),ar.subVectors(e.c,Qr),ts.subVectors(or,rr),ns.subVectors(ar,or),ys.subVectors(rr,ar);let t=[0,-ts.z,ts.y,0,-ns.z,ns.y,0,-ys.z,ys.y,ts.z,0,-ts.x,ns.z,0,-ns.x,ys.z,0,-ys.x,-ts.y,ts.x,0,-ns.y,ns.x,0,-ys.y,ys.x,0];return!Xl(t,rr,or,ar,ba)||(t=[1,0,0,0,1,0,0,0,1],!Xl(t,rr,or,ar,ba))?!1:(Ea.crossVectors(ts,ns),t=[Ea.x,Ea.y,Ea.z],Xl(t,rr,or,ar,ba))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ti).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ti).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Pi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Pi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Pi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Pi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Pi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Pi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Pi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Pi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Pi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Pi=[new O,new O,new O,new O,new O,new O,new O,new O],ti=new O,Sa=new tn,rr=new O,or=new O,ar=new O,ts=new O,ns=new O,ys=new O,Qr=new O,ba=new O,Ea=new O,vs=new O;function Xl(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){vs.fromArray(i,r);let a=s.x*Math.abs(vs.x)+s.y*Math.abs(vs.y)+s.z*Math.abs(vs.z),c=e.dot(vs),l=t.dot(vs),h=n.dot(vs);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Ht=new O,Ta=new de,T0=0,zt=class extends ui{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:T0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Wh,this.updateRanges=[],this.gpuType=On,this.version=0,this._normalizationScale=e!==void 0?pl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ta.fromBufferAttribute(this,t),Ta.applyMatrix3(e),this.setXY(t,Ta.x,Ta.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix3(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix4(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyNormalMatrix(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.transformDirection(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Yh(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Zh(e,this.array)}};var Mo=class extends zt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var So=class extends zt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ve=class extends zt{constructor(e,t,n){super(new Float32Array(e),t,n)}},w0=new tn,eo=new O,ql=new O,ln=class{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):w0.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;eo.subVectors(e,this.center);let t=eo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(eo,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ql.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(eo.copy(e.center).add(ql)),this.expandByPoint(eo.copy(e.center).sub(ql))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},A0=0,zn=new Ge,$l=new gt,cr=new O,Dn=new tn,to=new tn,Kt=new O,ht=class i extends ui{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:A0++}),this.uuid=ri(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(jm(e)?So:Mo)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new $e().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return zn.makeRotationFromQuaternion(e),this.applyMatrix4(zn),this}rotateX(e){return zn.makeRotationX(e),this.applyMatrix4(zn),this}rotateY(e){return zn.makeRotationY(e),this.applyMatrix4(zn),this}rotateZ(e){return zn.makeRotationZ(e),this.applyMatrix4(zn),this}translate(e,t,n){return zn.makeTranslation(e,t,n),this.applyMatrix4(zn),this}scale(e,t,n){return zn.makeScale(e,t,n),this.applyMatrix4(zn),this}lookAt(e){return $l.lookAt(e),$l.updateMatrix(),this.applyMatrix4($l.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(cr).negate(),this.translate(cr.x,cr.y,cr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ve(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Oe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new tn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Xe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Dn.setFromBufferAttribute(r),this.morphTargetsRelative?(Kt.addVectors(this.boundingBox.min,Dn.min),this.boundingBox.expandByPoint(Kt),Kt.addVectors(this.boundingBox.max,Dn.max),this.boundingBox.expandByPoint(Kt)):(this.boundingBox.expandByPoint(Dn.min),this.boundingBox.expandByPoint(Dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Xe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ln);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Xe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){let n=this.boundingSphere.center;if(Dn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];to.setFromBufferAttribute(a),this.morphTargetsRelative?(Kt.addVectors(Dn.min,to.min),Dn.expandByPoint(Kt),Kt.addVectors(Dn.max,to.max),Dn.expandByPoint(Kt)):(Dn.expandByPoint(to.min),Dn.expandByPoint(to.max))}Dn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Kt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Kt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Kt.fromBufferAttribute(a,l),c&&(cr.fromBufferAttribute(e,l),Kt.add(cr)),s=Math.max(s,n.distanceToSquared(Kt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Xe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Xe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new zt(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(n.count);for(let C=0;C<n.count;C++)a[C]=new O,c[C]=new O;let h=new O,f=new O,u=new O,d=new de,m=new de,x=new de,p=new O,g=new O;function y(C,T,I){l[C]=l[T]=l[I]=1,h.fromBufferAttribute(n,C),f.fromBufferAttribute(n,T),u.fromBufferAttribute(n,I),d.fromBufferAttribute(r,C),m.fromBufferAttribute(r,T),x.fromBufferAttribute(r,I),f.sub(h),u.sub(h),m.sub(d),x.sub(d);let L=1/(m.x*x.y-x.x*m.y);isFinite(L)&&(p.copy(f).multiplyScalar(x.y).addScaledVector(u,-m.y).multiplyScalar(L),g.copy(u).multiplyScalar(m.x).addScaledVector(f,-x.x).multiplyScalar(L),a[C].add(p),a[T].add(p),a[I].add(p),c[C].add(g),c[T].add(g),c[I].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let C=0,T=v.length;C<T;++C){let I=v[C],L=I.start,B=I.count;for(let A=L,N=L+B;A<N;A+=3)y(e.getX(A+0),e.getX(A+1),e.getX(A+2))}let M=new O,b=new O,E=new O,_=new O;function S(C){E.fromBufferAttribute(s,C),_.copy(E);let T=a[C];M.copy(T),M.sub(E.multiplyScalar(E.dot(T))).normalize(),b.crossVectors(_,T);let L=b.dot(c[C])<0?-1:1;o.setXYZW(C,M.x,M.y,M.z,L)}for(let C=0,T=n.count;C<T;++C)l[C]&&S(C);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new zt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let s=new O,r=new O,o=new O,a=new O,c=new O,l=new O,h=new O,f=new O;if(e)for(let u=0,d=e.count;u<d;u+=3){let m=e.getX(u+0),x=e.getX(u+1),p=e.getX(u+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,p),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(n,m),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,p),a.add(h),c.add(h),l.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let u=0,d=t.count;u<d;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Kt.fromBufferAttribute(e,t),Kt.normalize(),e.setXYZ(t,Kt.x,Kt.y,Kt.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,f=a.normalized,u=new l.constructor(c.length*h),d=0,m=0;for(let x=0,p=c.length;x<p;x++){a.isInterleavedBufferAttribute?d=c[x]*a.data.stride+a.offset:d=c[x]*h;for(let g=0;g<h;g++)u[m++]=l[d++]}return new zt(u,h,f)}if(this.index===null)return Oe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,f=l.length;h<f;h++){let u=l[h],d=e(u,n);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let f=0,u=l.length;f<u;f++){let d=l[f];h.push(d.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],f=r[l];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Rs=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Wh,this.updateRanges=[],this.version=0,this.uuid=ri()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=If(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=If(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function If(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=ri()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var mn=new O,rs=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?pl(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.applyMatrix4(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.applyNormalMatrix(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.transformDirection(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){xo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new zt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){xo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Yh(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Zh(e,this.data.array)}},Yl=new O,R0=new O,C0=new $e,ni=class{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Yl.subVectors(n,t).cross(R0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Yl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||C0.getNormalMatrix(e),s=this.coplanarPoint(Yl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},I0=0,hn=class extends ui{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:I0++}),this.uuid=ri(),this.name="",this.type="Material",this.blending=Fr,this.side=mi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Th,this.blendDst=wh,this.blendEquation=Gs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ie(0,0,0),this.blendAlpha=0,this.depthFunc=_r,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Bd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ka,this.stencilZFail=Ka,this.stencilZPass=Ka,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Oe(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Oe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ie().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new ni().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new de().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new de().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Tr=class extends hn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ie(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},lr,no=new O,hr=new O,ur=new O,fr=new de,io=new de,Zd=new Ge,wa=new O,so=new O,Aa=new O,Pf=new de,Zl=new de,Lf=new de,bo=class extends gt{constructor(e=new Tr){if(super(),this.isSprite=!0,this.type="Sprite",lr===void 0){lr=new ht;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Rs(t,5);lr.setIndex([0,1,2,0,2,3]),lr.setAttribute("position",new rs(n,3,0,!1)),lr.setAttribute("uv",new rs(n,2,3,!1))}this.geometry=lr,this.material=e,this.center=new de(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Xe('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),hr.setFromMatrixScale(this.matrixWorld),Zd.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ur.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&hr.multiplyScalar(-ur.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Ra(wa.set(-.5,-.5,0),ur,o,hr,s,r),Ra(so.set(.5,-.5,0),ur,o,hr,s,r),Ra(Aa.set(.5,.5,0),ur,o,hr,s,r),Pf.set(0,0),Zl.set(1,0),Lf.set(1,1);let a=e.ray.intersectTriangle(wa,so,Aa,!1,no);if(a===null&&(Ra(so.set(-.5,.5,0),ur,o,hr,s,r),Zl.set(0,1),a=e.ray.intersectTriangle(wa,Aa,so,!1,no),a===null))return;let c=e.ray.origin.distanceTo(no);c<e.near||c>e.far||t.push({distance:c,point:no.clone(),uv:Ni.getInterpolation(no,wa,so,Aa,Pf,Zl,Lf,new de),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function Ra(i,e,t,n,s,r){fr.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(io.x=r*fr.x-s*fr.y,io.y=s*fr.x+r*fr.y):io.copy(fr),i.copy(e),i.x+=io.x,i.y+=io.y,i.applyMatrix4(Zd)}var Li=new O,Kl=new O,Ca=new O,Ia=new O,Cs=class{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Li)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Li.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Li.copy(this.origin).addScaledVector(this.direction,t),Li.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Kl.copy(e).add(t).multiplyScalar(.5),Ca.copy(t).sub(e).normalize(),Ia.copy(this.origin).sub(Kl);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Ca),a=Ia.dot(this.direction),c=-Ia.dot(Ca),l=Ia.lengthSq(),h=Math.abs(1-o*o),f,u,d,m;if(h>0)if(f=o*c-a,u=o*a-c,m=r*h,f>=0)if(u>=-m)if(u<=m){let x=1/h;f*=x,u*=x,d=f*(f+o*u+2*a)+u*(o*f+u+2*c)+l}else u=r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*c)+l;else u=-r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*c)+l;else u<=-m?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-c),r),d=-f*f+u*(u+2*c)+l):u<=m?(f=0,u=Math.min(Math.max(-r,-c),r),d=u*(u+2*c)+l):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-c),r),d=-f*f+u*(u+2*c)+l);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Kl).addScaledVector(Ca,u),d}intersectSphere(e,t){if(e.radius<0)return null;Li.subVectors(e.center,this.origin);let n=Li.dot(this.direction),s=Li.dot(Li)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return l>=0?(n=(e.min.x-u.x)*l,s=(e.max.x-u.x)*l):(n=(e.max.x-u.x)*l,s=(e.min.x-u.x)*l),h>=0?(r=(e.min.y-u.y)*h,o=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,o=(e.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(e.min.z-u.z)*f,c=(e.max.z-u.z)*f):(a=(e.max.z-u.z)*f,c=(e.min.z-u.z)*f),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Li)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,c=a.x,l=a.y,h=a.z,f=e.x-o.x,u=e.y-o.y,d=e.z-o.z,m=t.x-o.x,x=t.y-o.y,p=t.z-o.z,g=n.x-o.x,y=n.y-o.y,v=n.z-o.z,M=Math.abs(c),b=Math.abs(l),E=Math.abs(h),_,S,C,T,I,L,B,A,N,P,U,H;if(M>=b&&M>=E?(C=c,L=f,N=m,H=g,c>=0?(_=l,S=h,T=u,I=d,B=x,A=p,P=y,U=v):(_=h,S=l,T=d,I=u,B=p,A=x,P=v,U=y)):b>=E?(C=l,L=u,N=x,H=y,l>=0?(_=h,S=c,T=d,I=f,B=p,A=m,P=v,U=g):(_=c,S=h,T=f,I=d,B=m,A=p,P=g,U=v)):(C=h,L=d,N=p,H=v,h>=0?(_=c,S=l,T=f,I=u,B=m,A=x,P=g,U=y):(_=l,S=c,T=u,I=f,B=x,A=m,P=y,U=g)),C===0)return null;let F=_/C,V=S/C,X=1/C,Q=T-F*L,le=I-V*L,W=B-F*N,te=A-V*N,K=P-F*H,q=U-V*H,ae=K*te-q*W,_e=Q*q-le*K,tt=W*le-te*Q;if(s){if(ae<0||_e<0||tt<0)return null}else if((ae<0||_e<0||tt<0)&&(ae>0||_e>0||tt>0))return null;let Ne=ae+_e+tt;if(Ne===0)return null;let ue=X*(ae*L+_e*N+tt*H);return(Ne>0?ue<0:ue>0)?null:this.at(ue/Ne,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ut=class extends hn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fi,this.combine=Rc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Df=new Ge,Ms=new Cs,Pa=new ln,Nf=new O,La=new O,Da=new O,Na=new O,Jl=new O,Ua=new O,Uf=new O,Fa=new O,Qe=class extends gt{constructor(e=new ht,t=new Ut){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Ua.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],f=r[c];h!==0&&(Jl.fromBufferAttribute(f,e),o?Ua.addScaledVector(Jl,h):Ua.addScaledVector(Jl.sub(t),h))}t.add(Ua)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Pa.copy(n.boundingSphere),Pa.applyMatrix4(r),Ms.copy(e.ray).recast(e.near),!(Pa.containsPoint(Ms.origin)===!1&&(Ms.intersectSphere(Pa,Nf)===null||Ms.origin.distanceToSquared(Nf)>(e.far-e.near)**2))&&(Df.copy(r).invert(),Ms.copy(e.ray).applyMatrix4(Df),!(n.boundingBox!==null&&Ms.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ms)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=u.length;m<x;m++){let p=u[m],g=o[p.materialIndex],y=Math.max(p.start,d.start),v=Math.min(a.count,Math.min(p.start+p.count,d.start+d.count));for(let M=y,b=v;M<b;M+=3){let E=a.getX(M),_=a.getX(M+1),S=a.getX(M+2);s=Oa(this,g,e,n,l,h,f,E,_,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let p=m,g=x;p<g;p+=3){let y=a.getX(p),v=a.getX(p+1),M=a.getX(p+2);s=Oa(this,o,e,n,l,h,f,y,v,M),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,x=u.length;m<x;m++){let p=u[m],g=o[p.materialIndex],y=Math.max(p.start,d.start),v=Math.min(c.count,Math.min(p.start+p.count,d.start+d.count));for(let M=y,b=v;M<b;M+=3){let E=M,_=M+1,S=M+2;s=Oa(this,g,e,n,l,h,f,E,_,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let p=m,g=x;p<g;p+=3){let y=p,v=p+1,M=p+2;s=Oa(this,o,e,n,l,h,f,y,v,M),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function P0(i,e,t,n,s,r,o,a){let c;if(e.side===sn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===mi,a),c===null)return null;Fa.copy(a),Fa.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Fa);return l<t.near||l>t.far?null:{distance:l,point:Fa.clone(),object:i}}function Oa(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,La),i.getVertexPosition(c,Da),i.getVertexPosition(l,Na);let h=P0(i,e,t,n,La,Da,Na,Uf);if(h){let f=new O;Ni.getBarycoord(Uf,La,Da,Na,f),s&&(h.uv=Ni.getInterpolatedAttribute(s,a,c,l,f,new de)),r&&(h.uv1=Ni.getInterpolatedAttribute(r,a,c,l,f,new de)),o&&(h.normal=Ni.getInterpolatedAttribute(o,a,c,l,f,new O),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:c,c:l,normal:new O,materialIndex:0};Ni.getNormal(La,Da,Na,u.normal),h.face=u,h.barycoord=f}return h}var ro=new _t,Ff=new _t,Of=new _t,L0=new _t,Bf=new Ge,Ba=new O,jl=new ln,kf=new Ge,Ql=new Cs,Is=class extends Qe{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=oh,this.bindMatrix=new Ge,this.bindMatrixInverse=new Ge,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new tn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ba),this.boundingBox.expandByPoint(Ba)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ln),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ba),this.boundingSphere.expandByPoint(Ba)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),jl.copy(this.boundingSphere),jl.applyMatrix4(s),e.ray.intersectsSphere(jl)!==!1&&(kf.copy(s).invert(),Ql.copy(e.ray).applyMatrix4(kf),!(this.boundingBox!==null&&Ql.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Ql)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new _t,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===oh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Nd?this.bindMatrixInverse.copy(this.bindMatrix).invert():Oe("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Ff.fromBufferAttribute(s.attributes.skinIndex,e),Of.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(ro.copy(t),t.set(0,0,0,0)):(ro.set(t.x,t.y,t.z,1),t.set(0,0,0)),ro.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=Of.getComponent(r);if(o!==0){let a=Ff.getComponent(r);Bf.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(L0.copy(ro).applyMatrix4(Bf),o)}}return t.isVector4&&(t.w=ro.w),t.applyMatrix4(this.bindMatrixInverse)}},os=class extends gt{constructor(){super(),this.isBone=!0,this.type="Bone"}},An=class extends Vt{constructor(e=null,t=1,n=1,s,r,o,a,c,l=Bt,h=Bt,f,u){super(null,o,a,c,l,h,s,r,f,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Hf=new Ge,D0=new Ge,Ps=class i{constructor(e=[],t=[]){this.uuid=ri(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Oe("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Ge)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ge;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:D0;Hf.multiplyMatrices(a,t[r]),Hf.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new An(t,e,e,Xn,On);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(Oe("Skeleton: No bone found with UUID:",r),o=new os),this.bones.push(o),this.boneInverses.push(new Ge().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},Oi=class extends zt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},dr=new Ge,zf=new Ge,ka=[],Gf=new tn,N0=new Ge,oo=new Qe,ao=new ln,Un=class extends Qe{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Oi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,N0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new tn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,dr),Gf.copy(e.boundingBox).applyMatrix4(dr),this.boundingBox.union(Gf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ln),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,dr),ao.copy(e.boundingSphere).applyMatrix4(dr),this.boundingSphere.union(ao)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(oo.geometry=this.geometry,oo.material=this.material,oo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ao.copy(this.boundingSphere),ao.applyMatrix4(n),e.ray.intersectsSphere(ao)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,dr),zf.multiplyMatrices(n,dr),oo.matrixWorld=zf,oo.raycast(e,ka);for(let o=0,a=ka.length;o<a;o++){let c=ka[o];c.instanceId=r,c.object=this,t.push(c)}ka.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Oi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new An(new Float32Array(s*this.count),s,this.count,Hr,On));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;return r[c]=a,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ss=new ln,U0=new de(.5,.5),Ha=new O,as=class{constructor(e=new ni,t=new ni,n=new ni,s=new ni,r=new ni,o=new ni){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Vn,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],f=r[5],u=r[6],d=r[7],m=r[8],x=r[9],p=r[10],g=r[11],y=r[12],v=r[13],M=r[14],b=r[15];if(s[0].setComponents(l-o,d-h,g-m,b-y).normalize(),s[1].setComponents(l+o,d+h,g+m,b+y).normalize(),s[2].setComponents(l+a,d+f,g+x,b+v).normalize(),s[3].setComponents(l-a,d-f,g-x,b-v).normalize(),n)s[4].setComponents(c,u,p,M).normalize(),s[5].setComponents(l-c,d-u,g-p,b-M).normalize();else if(s[4].setComponents(l-c,d-u,g-p,b-M).normalize(),t===Vn)s[5].setComponents(l+c,d+u,g+p,b+M).normalize();else if(t===vr)s[5].setComponents(c,u,p,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ss.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ss.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ss)}intersectsSprite(e){Ss.center.set(0,0,0);let t=U0.distanceTo(e.center);return Ss.radius=.7071067811865476+t,Ss.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ss)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Ha.x=s.normal.x>0?e.max.x:e.min.x,Ha.y=s.normal.y>0?e.max.y:e.min.y,Ha.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ha)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Vf=new Ge,ac=class i{constructor(){this.coordinateSystem=Vn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Vf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new as),n[s].setFromProjectionMatrix(Vf,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new as),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var wr=class extends hn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ie(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},cc=new O,lc=new O,Wf=new Ge,co=new Cs,za=new ln,eh=new O,Xf=new O,Ls=class extends gt{constructor(e=new ht,t=new wr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)cc.fromBufferAttribute(t,s-1),lc.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=cc.distanceTo(lc);e.setAttribute("lineDistance",new Ve(n,1))}else Oe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),za.copy(n.boundingSphere),za.applyMatrix4(s),za.radius+=r,e.ray.intersectsSphere(za)===!1)return;Wf.copy(s).invert(),co.copy(e.ray).applyMatrix4(Wf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let x=d,p=m-1;x<p;x+=l){let g=h.getX(x),y=h.getX(x+1),v=Ga(this,e,co,c,g,y,x);v&&t.push(v)}if(this.isLineLoop){let x=h.getX(m-1),p=h.getX(d),g=Ga(this,e,co,c,x,p,m-1);g&&t.push(g)}}else{let d=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let x=d,p=m-1;x<p;x+=l){let g=Ga(this,e,co,c,x,x+1,x);g&&t.push(g)}if(this.isLineLoop){let x=Ga(this,e,co,c,m-1,d,m-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ga(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(cc.fromBufferAttribute(a,s),lc.fromBufferAttribute(a,r),t.distanceSqToSegment(cc,lc,eh,Xf)>n)return;eh.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(eh);if(!(l<e.near||l>e.far))return{distance:l,point:Xf.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var qf=new O,$f=new O,Eo=class extends Ls{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)qf.fromBufferAttribute(t,s),$f.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+qf.distanceTo($f);e.setAttribute("lineDistance",new Ve(n,1))}else Oe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},To=class extends Ls{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Ar=class extends hn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ie(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Yf=new Ge,uh=new Cs,Va=new ln,Wa=new O,wo=class extends gt{constructor(e=new ht,t=new Ar){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Va.copy(n.boundingSphere),Va.applyMatrix4(s),Va.radius+=r,e.ray.intersectsSphere(Va)===!1)return;Yf.copy(s).invert(),uh.copy(e.ray).applyMatrix4(Yf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,f=n.attributes.position;if(l!==null){let u=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let m=u,x=d;m<x;m++){let p=l.getX(m);Wa.fromBufferAttribute(f,p),Zf(Wa,p,c,s,e,t,this)}}else{let u=Math.max(0,o.start),d=Math.min(f.count,o.start+o.count);for(let m=u,x=d;m<x;m++)Wa.fromBufferAttribute(f,m),Zf(Wa,m,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Zf(i,e,t,n,s,r,o){let a=uh.distanceSqToPoint(i);if(a<t){let c=new O;uh.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Ao=class extends Vt{constructor(e=[],t=Vs,n,s,r,o,a,c,l,h){super(e,t,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},nn=class extends Vt{constructor(e,t,n,s,r,o,a,c,l){super(e,t,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Bi=class extends Vt{constructor(e,t,n=ii,s,r,o,a=Bt,c=Bt,l,h=Fi,f=1){if(h!==Fi&&h!==Xi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:f};super(u,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new br(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ro=class extends Bi{constructor(e,t=ii,n=Vs,s,r,o=Bt,a=Bt,c,l=Fi){let h={width:e,height:e,depth:1},f=[h,h,h,h,h,h];super(e,e,t,n,s,r,o,a,c,l),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Co=class extends Vt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},_n=class i extends ht{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],f=[],u=0,d=0;m("z","y","x",-1,-1,n,t,e,o,r,0),m("z","y","x",1,-1,n,t,-e,o,r,1),m("x","z","y",1,1,e,n,t,s,o,2),m("x","z","y",1,-1,e,n,-t,s,o,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Ve(l,3)),this.setAttribute("normal",new Ve(h,3)),this.setAttribute("uv",new Ve(f,2));function m(x,p,g,y,v,M,b,E,_,S,C){let T=M/_,I=b/S,L=M/2,B=b/2,A=E/2,N=_+1,P=S+1,U=0,H=0,F=new O;for(let V=0;V<P;V++){let X=V*I-B;for(let Q=0;Q<N;Q++){let le=Q*T-L;F[x]=le*y,F[p]=X*v,F[g]=A,l.push(F.x,F.y,F.z),F[x]=0,F[p]=0,F[g]=E>0?1:-1,h.push(F.x,F.y,F.z),f.push(Q/_),f.push(1-V/S),U+=1}}for(let V=0;V<S;V++)for(let X=0;X<_;X++){let Q=u+X+N*V,le=u+X+N*(V+1),W=u+(X+1)+N*(V+1),te=u+(X+1)+N*V;c.push(Q,le,te),c.push(le,W,te),H+=6}a.addGroup(d,H,C),d+=H,u+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Rr=class i extends ht{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],c=[],l=[],h=t/2,f=Math.PI/2*e,u=t,d=2*f+u,m=n*2+r,x=s+1,p=new O,g=new O;for(let y=0;y<=m;y++){let v=0,M=0,b=0,E=0;if(y<=n){let C=y/n,T=C*Math.PI/2;M=-h-e*Math.cos(T),b=e*Math.sin(T),E=-e*Math.cos(T),v=C*f}else if(y<=n+r){let C=(y-n)/r;M=-h+C*t,b=e,E=0,v=f+C*u}else{let C=(y-n-r)/n,T=C*Math.PI/2;M=h+e*Math.sin(T),b=e*Math.cos(T),E=e*Math.sin(T),v=f+u+C*f}let _=Math.max(0,Math.min(1,v/d)),S=0;y===0?S=.5/s:y===m&&(S=-.5/s);for(let C=0;C<=s;C++){let T=C/s,I=T*Math.PI*2,L=Math.sin(I),B=Math.cos(I);g.x=-b*B,g.y=M,g.z=b*L,a.push(g.x,g.y,g.z),p.set(-b*B,E,b*L),p.normalize(),c.push(p.x,p.y,p.z),l.push(T+S,_)}if(y>0){let C=(y-1)*x;for(let T=0;T<s;T++){let I=C+T,L=C+T+1,B=y*x+T,A=y*x+T+1;o.push(I,L,B),o.push(L,A,B)}}}this.setIndex(o),this.setAttribute("position",new Ve(a,3)),this.setAttribute("normal",new Ve(c,3)),this.setAttribute("uv",new Ve(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Io=class i extends ht{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],c=[],l=new O,h=new de;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let f=0,u=3;f<=t;f++,u+=3){let d=n+f/t*s;l.x=e*Math.cos(d),l.y=e*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[u]/e+1)/2,h.y=(o[u+1]/e+1)/2,c.push(h.x,h.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Ve(o,3)),this.setAttribute("normal",new Ve(a,3)),this.setAttribute("uv",new Ve(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Jt=class i extends ht{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],d=[],m=0,x=[],p=n/2,g=0;y(),o===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new Ve(f,3)),this.setAttribute("normal",new Ve(u,3)),this.setAttribute("uv",new Ve(d,2));function y(){let M=new O,b=new O,E=0,_=(t-e)/n;for(let S=0;S<=r;S++){let C=[],T=S/r,I=T*(t-e)+e;for(let L=0;L<=s;L++){let B=L/s,A=B*c+a,N=Math.sin(A),P=Math.cos(A);b.x=I*N,b.y=-T*n+p,b.z=I*P,f.push(b.x,b.y,b.z),M.set(N,_,P).normalize(),u.push(M.x,M.y,M.z),d.push(B,1-T),C.push(m++)}x.push(C)}for(let S=0;S<s;S++)for(let C=0;C<r;C++){let T=x[C][S],I=x[C+1][S],L=x[C+1][S+1],B=x[C][S+1];(e>0||C!==0)&&(h.push(T,I,B),E+=3),(t>0||C!==r-1)&&(h.push(I,L,B),E+=3)}l.addGroup(g,E,0),g+=E}function v(M){let b=m,E=new de,_=new O,S=0,C=M===!0?e:t,T=M===!0?1:-1;for(let L=1;L<=s;L++)f.push(0,p*T,0),u.push(0,T,0),d.push(.5,.5),m++;let I=m;for(let L=0;L<=s;L++){let A=L/s*c+a,N=Math.cos(A),P=Math.sin(A);_.x=C*P,_.y=p*T,_.z=C*N,f.push(_.x,_.y,_.z),u.push(0,T,0),E.x=N*.5+.5,E.y=P*.5*T+.5,d.push(E.x,E.y),m++}for(let L=0;L<s;L++){let B=b+L,A=I+L;M===!0?h.push(A,A+1,B):h.push(A+1,A,B),S+=3}l.addGroup(g,S,M===!0?1:2),g+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Po=class i extends ht{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new Ve(r,3)),this.setAttribute("normal",new Ve(r.slice(),3)),this.setAttribute("uv",new Ve(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let v=new O,M=new O,b=new O;for(let E=0;E<t.length;E+=3)d(t[E+0],v),d(t[E+1],M),d(t[E+2],b),c(v,M,b,y)}function c(y,v,M,b){let E=b+1,_=[];for(let S=0;S<=E;S++){_[S]=[];let C=y.clone().lerp(M,S/E),T=v.clone().lerp(M,S/E),I=E-S;for(let L=0;L<=I;L++)L===0&&S===E?_[S][L]=C:_[S][L]=C.clone().lerp(T,L/I)}for(let S=0;S<E;S++)for(let C=0;C<2*(E-S)-1;C++){let T=Math.floor(C/2);C%2===0?(u(_[S][T+1]),u(_[S+1][T]),u(_[S][T])):(u(_[S][T+1]),u(_[S+1][T+1]),u(_[S+1][T]))}}function l(y){let v=new O;for(let M=0;M<r.length;M+=3)v.x=r[M+0],v.y=r[M+1],v.z=r[M+2],v.normalize().multiplyScalar(y),r[M+0]=v.x,r[M+1]=v.y,r[M+2]=v.z}function h(){let y=new O;for(let v=0;v<r.length;v+=3){y.x=r[v+0],y.y=r[v+1],y.z=r[v+2];let M=p(y)/2/Math.PI+.5,b=g(y)/Math.PI+.5;o.push(M,1-b)}m(),f()}function f(){for(let y=0;y<o.length;y+=6){let v=o[y+0],M=o[y+2],b=o[y+4],E=Math.max(v,M,b),_=Math.min(v,M,b);E>.9&&_<.1&&(v<.2&&(o[y+0]+=1),M<.2&&(o[y+2]+=1),b<.2&&(o[y+4]+=1))}}function u(y){r.push(y.x,y.y,y.z)}function d(y,v){let M=y*3;v.x=e[M+0],v.y=e[M+1],v.z=e[M+2]}function m(){let y=new O,v=new O,M=new O,b=new O,E=new de,_=new de,S=new de;for(let C=0,T=0;C<r.length;C+=9,T+=6){y.set(r[C+0],r[C+1],r[C+2]),v.set(r[C+3],r[C+4],r[C+5]),M.set(r[C+6],r[C+7],r[C+8]),E.set(o[T+0],o[T+1]),_.set(o[T+2],o[T+3]),S.set(o[T+4],o[T+5]),b.copy(y).add(v).add(M).divideScalar(3);let I=p(b);x(E,T+0,y,I),x(_,T+2,v,I),x(S,T+4,M,I)}}function x(y,v,M,b){b<0&&y.x===1&&(o[v]=y.x-1),M.x===0&&M.z===0&&(o[v]=b/2/Math.PI+.5)}function p(y){return Math.atan2(y.z,-y.x)}function g(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}},Lo=class i extends Po{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Fn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Oe("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],u=n[s+1]-h,d=(o-h)/u;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new de:new O);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new O,s=[],r=[],o=[],a=new O,c=new Ge;for(let d=0;d<=e;d++){let m=d/e;s[d]=this.getTangentAt(m,new O)}r[0]=new O,o[0]=new O;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),u<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(st(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,m))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(st(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let m=1;m<=e;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],d*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Cr=class extends Fn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new de){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=c-this.aX,d=l-this.aY;c=u*h-d*f+this.aX,l=u*f+d*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},hc=class extends Cr{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Kh(){let i=0,e=0,t=0,n=0;function s(r,o,a,c){i=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,f){let u=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+f)+(c-a)/f;u*=h,d*=h,s(o,a,u,d)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var Kf=new O,Jf=new O,th=new Kh,nh=new Kh,ih=new Kh,uc=class extends Fn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new O){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(Jf.subVectors(s[0],s[1]).add(s[0]),l=Jf);let f=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Kf.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Kf),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(f),d),x=Math.pow(f.distanceToSquared(u),d),p=Math.pow(u.distanceToSquared(h),d);x<1e-4&&(x=1),m<1e-4&&(m=x),p<1e-4&&(p=x),th.initNonuniformCatmullRom(l.x,f.x,u.x,h.x,m,x,p),nh.initNonuniformCatmullRom(l.y,f.y,u.y,h.y,m,x,p),ih.initNonuniformCatmullRom(l.z,f.z,u.z,h.z,m,x,p)}else this.curveType==="catmullrom"&&(th.initCatmullRom(l.x,f.x,u.x,h.x,this.tension),nh.initCatmullRom(l.y,f.y,u.y,h.y,this.tension),ih.initCatmullRom(l.z,f.z,u.z,h.z,this.tension));return n.set(th.calc(c),nh.calc(c),ih.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new O().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function jf(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,c=i*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*i+t}function F0(i,e){let t=1-i;return t*t*e}function O0(i,e){return 2*(1-i)*i*e}function B0(i,e){return i*i*e}function po(i,e,t,n){return F0(i,e)+O0(i,t)+B0(i,n)}function k0(i,e){let t=1-i;return t*t*t*e}function H0(i,e){let t=1-i;return 3*t*t*i*e}function z0(i,e){return 3*(1-i)*i*i*e}function G0(i,e){return i*i*i*e}function mo(i,e,t,n,s){return k0(i,e)+H0(i,t)+z0(i,n)+G0(i,s)}var Do=class extends Fn{constructor(e=new de,t=new de,n=new de,s=new de){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new de){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(mo(e,s.x,r.x,o.x,a.x),mo(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},fc=class extends Fn{constructor(e=new O,t=new O,n=new O,s=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new O){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(mo(e,s.x,r.x,o.x,a.x),mo(e,s.y,r.y,o.y,a.y),mo(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},No=class extends Fn{constructor(e=new de,t=new de){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new de){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new de){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},dc=class extends Fn{constructor(e=new O,t=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new O){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new O){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Uo=class extends Fn{constructor(e=new de,t=new de,n=new de){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new de){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(po(e,s.x,r.x,o.x),po(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},pc=class extends Fn{constructor(e=new O,t=new O,n=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new O){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(po(e,s.x,r.x,o.x),po(e,s.y,r.y,o.y),po(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Fo=class extends Fn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new de){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(jf(a,c.x,l.x,h.x,f.x),jf(a,c.y,l.y,h.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new de().fromArray(s))}return this}},fh=Object.freeze({__proto__:null,ArcCurve:hc,CatmullRomCurve3:uc,CubicBezierCurve:Do,CubicBezierCurve3:fc,EllipseCurve:Cr,LineCurve:No,LineCurve3:dc,QuadraticBezierCurve:Uo,QuadraticBezierCurve3:pc,SplineCurve:Fo}),mc=class extends Fn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new fh[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new fh[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Oo=class extends mc{constructor(e){super(),this.type="Path",this.currentPoint=new de,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new No(this.currentPoint.clone(),new de(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Uo(this.currentPoint.clone(),new de(e,t),new de(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new Do(this.currentPoint.clone(),new de(e,t),new de(n,s),new de(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Fo(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,s,r,o,a,c),this}absellipse(e,t,n,s,r,o,a,c){let l=new Cr(e,t,n,s,r,o,a,c);if(this.curves.length>0){let f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},cs=class extends Oo{constructor(e){super(e),this.uuid=ri(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Oo().fromJSON(s))}return this}};function V0(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Kd(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=Y0(i,e,r,t)),i.length>80*t){a=i[0],c=i[1];let h=a,f=c;for(let u=t;u<s;u+=t){let d=i[u],m=i[u+1];d<a&&(a=d),m<c&&(c=m),d>h&&(h=d),m>f&&(f=m)}l=Math.max(h-a,f-c),l=l!==0?32767/l:0}return Bo(r,o,t,a,c,l,0),o}function Kd(i,e,t,n,s){let r;if(s===rg(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=Qf(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=Qf(o/n|0,i[o],i[o+1],r);return r&&Ir(r,r.next)&&(Ho(r),r=r.next),r}function Ds(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Ir(t,t.next)||It(t.prev,t,t.next)===0)){if(Ho(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Bo(i,e,t,n,s,r,o){if(!i)return;!o&&r&&Q0(i,n,s,r);let a=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?X0(i,n,s,r):W0(i)){e.push(c.i,i.i,l.i),Ho(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=q0(Ds(i),e),Bo(i,e,t,n,s,r,2)):o===2&&$0(i,e,t,n,s,r):Bo(Ds(i),e,t,n,s,r,1);break}}}function W0(i){let e=i.prev,t=i,n=i.next;if(It(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,c=t.y,l=n.y,h=Math.min(s,r,o),f=Math.min(a,c,l),u=Math.max(s,r,o),d=Math.max(a,c,l),m=n.next;for(;m!==e;){if(m.x>=h&&m.x<=u&&m.y>=f&&m.y<=d&&lo(s,a,r,c,o,l,m.x,m.y)&&It(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function X0(i,e,t,n){let s=i.prev,r=i,o=i.next;if(It(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,f=r.y,u=o.y,d=Math.min(a,c,l),m=Math.min(h,f,u),x=Math.max(a,c,l),p=Math.max(h,f,u),g=dh(d,m,e,t,n),y=dh(x,p,e,t,n),v=i.prevZ,M=i.nextZ;for(;v&&v.z>=g&&M&&M.z<=y;){if(v.x>=d&&v.x<=x&&v.y>=m&&v.y<=p&&v!==s&&v!==o&&lo(a,h,c,f,l,u,v.x,v.y)&&It(v.prev,v,v.next)>=0||(v=v.prevZ,M.x>=d&&M.x<=x&&M.y>=m&&M.y<=p&&M!==s&&M!==o&&lo(a,h,c,f,l,u,M.x,M.y)&&It(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;v&&v.z>=g;){if(v.x>=d&&v.x<=x&&v.y>=m&&v.y<=p&&v!==s&&v!==o&&lo(a,h,c,f,l,u,v.x,v.y)&&It(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;M&&M.z<=y;){if(M.x>=d&&M.x<=x&&M.y>=m&&M.y<=p&&M!==s&&M!==o&&lo(a,h,c,f,l,u,M.x,M.y)&&It(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function q0(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Ir(n,s)&&jd(n,t,t.next,s)&&ko(n,s)&&ko(s,n)&&(e.push(n.i,t.i,s.i),Ho(t),Ho(t.next),t=i=s),t=t.next}while(t!==i);return Ds(t)}function $0(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&ng(o,a)){let c=Qd(o,a);o=Ds(o,o.next),c=Ds(c,c.next),Bo(o,e,t,n,s,r,0),Bo(c,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Y0(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,c=r<o-1?e[r+1]*n:i.length,l=Kd(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(tg(l))}s.sort(Z0);for(let r=0;r<s.length;r++)t=K0(s[r],t);return t}function Z0(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function K0(i,e){let t=J0(i,e);if(!t)return e;let n=Qd(t,i);return Ds(n,n.next),Ds(t,t.next)}function J0(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(Ir(i,t))return t;do{if(Ir(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let f=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=n&&f>r&&(r=f,o=t.x<t.next.x?t:t.next,f===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,c=o.x,l=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=c&&n!==t.x&&Jd(s<l?n:r,s,c,l,s<l?r:n,s,t.x,t.y)){let f=Math.abs(s-t.y)/(n-t.x);ko(t,i)&&(f<h||f===h&&(t.x>o.x||t.x===o.x&&j0(o,t)))&&(o=t,h=f)}t=t.next}while(t!==a);return o}function j0(i,e){return It(i.prev,i,e.prev)<0&&It(e.next,i,i.next)<0}function Q0(i,e,t,n){let s=i;do s.z===0&&(s.z=dh(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,eg(s)}function eg(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function dh(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function tg(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Jd(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function lo(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&Jd(i,e,t,n,s,r,o,a)}function ng(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!ig(i,e)&&(ko(i,e)&&ko(e,i)&&sg(i,e)&&(It(i.prev,i,e.prev)||It(i,e.prev,e))||Ir(i,e)&&It(i.prev,i,i.next)>0&&It(e.prev,e,e.next)>0)}function It(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Ir(i,e){return i.x===e.x&&i.y===e.y}function jd(i,e,t,n){let s=qa(It(i,e,t)),r=qa(It(i,e,n)),o=qa(It(t,n,i)),a=qa(It(t,n,e));return!!(s!==r&&o!==a||s===0&&Xa(i,t,e)||r===0&&Xa(i,n,e)||o===0&&Xa(t,i,n)||a===0&&Xa(t,e,n))}function Xa(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function qa(i){return i>0?1:i<0?-1:0}function ig(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&jd(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function ko(i,e){return It(i.prev,i,i.next)<0?It(i,e,i.next)>=0&&It(i,i.prev,e)>=0:It(i,e,i.prev)<0||It(i,i.next,e)<0}function sg(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Qd(i,e){let t=ph(i.i,i.x,i.y),n=ph(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Qf(i,e,t,n){let s=ph(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ho(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function ph(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function rg(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var mh=class{static triangulate(e,t,n=2){return V0(e,t,n)}},bs=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];ed(e),td(n,e);let o=e.length;t.forEach(ed);for(let c=0;c<t.length;c++)s.push(o),o+=t[c].length,td(n,t[c]);let a=mh.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function ed(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function td(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Ns=class i extends ht{constructor(e=new cs([new de(.5,.5),new de(-.5,.5),new de(-.5,-.5),new de(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new Ve(s,3)),this.setAttribute("uv",new Ve(r,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:d-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:og,v,M=!1,b,E,_,S;if(g){v=g.getSpacedPoints(h),M=!0,u=!1;let J=g.isCatmullRomCurve3?g.closed:!1;b=g.computeFrenetFrames(h,J),E=new O,_=new O,S=new O}u||(p=0,d=0,m=0,x=0);let C=a.extractPoints(l),T=C.shape,I=C.holes;if(!bs.isClockWise(T)){T=T.reverse();for(let J=0,oe=I.length;J<oe;J++){let ce=I[J];bs.isClockWise(ce)&&(I[J]=ce.reverse())}}function B(J){let ce=10000000000000001e-36,ge=J[0];for(let me=1;me<=J.length;me++){let We=me%J.length,Ue=J[We],Je=Ue.x-ge.x,Be=Ue.y-ge.y,nt=Je*Je+Be*Be,G=Math.max(Math.abs(Ue.x),Math.abs(Ue.y),Math.abs(ge.x),Math.abs(ge.y)),At=ce*G*G;if(nt<=At){J.splice(We,1),me--;continue}ge=Ue}}B(T),I.forEach(B);let A=I.length,N=T;for(let J=0;J<A;J++){let oe=I[J];T=T.concat(oe)}function P(J,oe,ce){return oe||Xe("ExtrudeGeometry: vec does not exist"),J.clone().addScaledVector(oe,ce)}let U=T.length;function H(J,oe,ce){let ge,me,We,Ue=J.x-oe.x,Je=J.y-oe.y,Be=ce.x-J.x,nt=ce.y-J.y,G=Ue*Ue+Je*Je,At=Ue*nt-Je*Be;if(Math.abs(At)>Number.EPSILON){let Ze=Math.sqrt(G),pt=Math.sqrt(Be*Be+nt*nt),Ee=oe.x-Je/Ze,Nt=oe.y+Ue/Ze,ze=ce.x-nt/pt,qe=ce.y+Be/pt,D=((ze-Ee)*nt-(qe-Nt)*Be)/(Ue*nt-Je*Be);ge=Ee+Ue*D-J.x,me=Nt+Je*D-J.y;let w=ge*ge+me*me;if(w<=2)return new de(ge,me);We=Math.sqrt(w/2)}else{let Ze=!1;Ue>Number.EPSILON?Be>Number.EPSILON&&(Ze=!0):Ue<-Number.EPSILON?Be<-Number.EPSILON&&(Ze=!0):Math.sign(Je)===Math.sign(nt)&&(Ze=!0),Ze?(ge=-Je,me=Ue,We=Math.sqrt(G)):(ge=Ue,me=Je,We=Math.sqrt(G/2))}return new de(ge/We,me/We)}let F=[];for(let J=0,oe=N.length,ce=oe-1,ge=J+1;J<oe;J++,ce++,ge++)ce===oe&&(ce=0),ge===oe&&(ge=0),F[J]=H(N[J],N[ce],N[ge]);let V=[],X,Q=F.concat();for(let J=0,oe=A;J<oe;J++){let ce=I[J];X=[];for(let ge=0,me=ce.length,We=me-1,Ue=ge+1;ge<me;ge++,We++,Ue++)We===me&&(We=0),Ue===me&&(Ue=0),X[ge]=H(ce[ge],ce[We],ce[Ue]);V.push(X),Q=Q.concat(X)}let le;if(p===0)le=bs.triangulateShape(N,I);else{let J=[],oe=[];for(let ce=0;ce<p;ce++){let ge=ce/p,me=d*Math.cos(ge*Math.PI/2),We=m*Math.sin(ge*Math.PI/2)+x;for(let Ue=0,Je=N.length;Ue<Je;Ue++){let Be=P(N[Ue],F[Ue],We);_e(Be.x,Be.y,-me),ge===0&&J.push(Be)}for(let Ue=0,Je=A;Ue<Je;Ue++){let Be=I[Ue];X=V[Ue];let nt=[];for(let G=0,At=Be.length;G<At;G++){let Ze=P(Be[G],X[G],We);_e(Ze.x,Ze.y,-me),ge===0&&nt.push(Ze)}ge===0&&oe.push(nt)}}le=bs.triangulateShape(J,oe)}let W=le.length,te=m+x;for(let J=0;J<U;J++){let oe=u?P(T[J],Q[J],te):T[J];M?(_.copy(b.normals[0]).multiplyScalar(oe.x),E.copy(b.binormals[0]).multiplyScalar(oe.y),S.copy(v[0]).add(_).add(E),_e(S.x,S.y,S.z)):_e(oe.x,oe.y,0)}for(let J=1;J<=h;J++)for(let oe=0;oe<U;oe++){let ce=u?P(T[oe],Q[oe],te):T[oe];M?(_.copy(b.normals[J]).multiplyScalar(ce.x),E.copy(b.binormals[J]).multiplyScalar(ce.y),S.copy(v[J]).add(_).add(E),_e(S.x,S.y,S.z)):_e(ce.x,ce.y,f/h*J)}for(let J=p-1;J>=0;J--){let oe=J/p,ce=d*Math.cos(oe*Math.PI/2),ge=m*Math.sin(oe*Math.PI/2)+x;for(let me=0,We=N.length;me<We;me++){let Ue=P(N[me],F[me],ge);_e(Ue.x,Ue.y,f+ce)}for(let me=0,We=I.length;me<We;me++){let Ue=I[me];X=V[me];for(let Je=0,Be=Ue.length;Je<Be;Je++){let nt=P(Ue[Je],X[Je],ge);M?_e(nt.x,nt.y+v[h-1].y,v[h-1].x+ce):_e(nt.x,nt.y,f+ce)}}}K(),q();function K(){let J=s.length/3;if(u){let oe=0,ce=U*oe;for(let ge=0;ge<W;ge++){let me=le[ge];tt(me[2]+ce,me[1]+ce,me[0]+ce)}oe=h+p*2,ce=U*oe;for(let ge=0;ge<W;ge++){let me=le[ge];tt(me[0]+ce,me[1]+ce,me[2]+ce)}}else{for(let oe=0;oe<W;oe++){let ce=le[oe];tt(ce[2],ce[1],ce[0])}for(let oe=0;oe<W;oe++){let ce=le[oe];tt(ce[0]+U*h,ce[1]+U*h,ce[2]+U*h)}}n.addGroup(J,s.length/3-J,0)}function q(){let J=s.length/3,oe=0;ae(N,oe),oe+=N.length;for(let ce=0,ge=I.length;ce<ge;ce++){let me=I[ce];ae(me,oe),oe+=me.length}n.addGroup(J,s.length/3-J,1)}function ae(J,oe){let ce=J.length;for(;--ce>=0;){let ge=ce,me=ce-1;me<0&&(me=J.length-1);for(let We=0,Ue=h+p*2;We<Ue;We++){let Je=U*We,Be=U*(We+1),nt=oe+ge+Je,G=oe+me+Je,At=oe+me+Be,Ze=oe+ge+Be;Ne(nt,G,At,Ze)}}}function _e(J,oe,ce){c.push(J),c.push(oe),c.push(ce)}function tt(J,oe,ce){ue(J),ue(oe),ue(ce);let ge=s.length/3,me=y.generateTopUV(n,s,ge-3,ge-2,ge-1);he(me[0]),he(me[1]),he(me[2])}function Ne(J,oe,ce,ge){ue(J),ue(oe),ue(ge),ue(oe),ue(ce),ue(ge);let me=s.length/3,We=y.generateSideWallUV(n,s,me-6,me-3,me-2,me-1);he(We[0]),he(We[1]),he(We[3]),he(We[1]),he(We[2]),he(We[3])}function ue(J){s.push(c[J*3+0]),s.push(c[J*3+1]),s.push(c[J*3+2])}function he(J){r.push(J.x),r.push(J.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return ag(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new fh[s.type]().fromJSON(s)),new i(n,e.options)}},og={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[s*3],h=e[s*3+1];return[new de(r,o),new de(a,c),new de(l,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],f=e[n*3+2],u=e[s*3],d=e[s*3+1],m=e[s*3+2],x=e[r*3],p=e[r*3+1],g=e[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new de(o,1-c),new de(l,1-f),new de(u,1-m),new de(x,1-g)]:[new de(a,1-c),new de(h,1-f),new de(d,1-m),new de(p,1-g)]}};function ag(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Pr=class i extends Po{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var un=class i extends ht{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,f=e/a,u=t/c,d=[],m=[],x=[],p=[];for(let g=0;g<h;g++){let y=g*u-o;for(let v=0;v<l;v++){let M=v*f-r;m.push(M,-y,0),x.push(0,0,1),p.push(v/a),p.push(1-g/c)}}for(let g=0;g<c;g++)for(let y=0;y<a;y++){let v=y+l*g,M=y+l*(g+1),b=y+1+l*(g+1),E=y+1+l*g;d.push(v,M,E),d.push(M,b,E)}this.setIndex(d),this.setAttribute("position",new Ve(m,3)),this.setAttribute("normal",new Ve(x,3)),this.setAttribute("uv",new Ve(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},zo=class i extends ht{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],c=[],l=[],h=[],f=e,u=(t-e)/s,d=new O,m=new de;for(let x=0;x<=s;x++){for(let p=0;p<=n;p++){let g=r+p/n*o;d.x=f*Math.cos(g),d.y=f*Math.sin(g),c.push(d.x,d.y,d.z),l.push(0,0,1),m.x=(d.x/t+1)/2,m.y=(d.y/t+1)/2,h.push(m.x,m.y)}f+=u}for(let x=0;x<s;x++){let p=x*(n+1);for(let g=0;g<n;g++){let y=g+p,v=y,M=y+n+1,b=y+n+2,E=y+1;a.push(v,M,E),a.push(M,b,E)}}this.setIndex(a),this.setAttribute("position",new Ve(c,3)),this.setAttribute("normal",new Ve(l,3)),this.setAttribute("uv",new Ve(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var yn=class i extends ht{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],f=new O,u=new O,d=[],m=[],x=[],p=[];for(let g=0;g<=n;g++){let y=[],v=g/n,M=o+v*a,b=e*Math.cos(M),E=Math.sqrt(e*e-b*b),_=0;g===0&&o===0?_=.5/t:g===n&&c===Math.PI&&(_=-.5/t);for(let S=0;S<=t;S++){let C=S/t,T=s+C*r;f.x=-E*Math.cos(T),f.y=b,f.z=E*Math.sin(T),m.push(f.x,f.y,f.z),u.copy(f).normalize(),x.push(u.x,u.y,u.z),p.push(C+_,1-v),y.push(l++)}h.push(y)}for(let g=0;g<n;g++)for(let y=0;y<t;y++){let v=h[g][y+1],M=h[g][y],b=h[g+1][y],E=h[g+1][y+1];(g!==0||o>0)&&d.push(v,M,E),(g!==n-1||c<Math.PI)&&d.push(M,b,E)}this.setIndex(d),this.setAttribute("position",new Ve(m,3)),this.setAttribute("normal",new Ve(x,3)),this.setAttribute("uv",new Ve(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Go=class i extends ht{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let c=[],l=[],h=[],f=[],u=new O,d=new O,m=new O;for(let x=0;x<=n;x++){let p=o+x/n*a;for(let g=0;g<=s;g++){let y=g/s*r;d.x=(e+t*Math.cos(p))*Math.cos(y),d.y=(e+t*Math.cos(p))*Math.sin(y),d.z=t*Math.sin(p),l.push(d.x,d.y,d.z),u.x=e*Math.cos(y),u.y=e*Math.sin(y),m.subVectors(d,u).normalize(),h.push(m.x,m.y,m.z),f.push(g/s),f.push(x/n)}}for(let x=1;x<=n;x++)for(let p=1;p<=s;p++){let g=(s+1)*x+p-1,y=(s+1)*(x-1)+p-1,v=(s+1)*(x-1)+p,M=(s+1)*x+p;c.push(g,y,M),c.push(y,v,M)}this.setIndex(c),this.setAttribute("position",new Ve(l,3)),this.setAttribute("normal",new Ve(h,3)),this.setAttribute("uv",new Ve(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function qs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(nd(s))s.isRenderTargetTexture?(Oe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(nd(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function fn(i){let e={};for(let t=0;t<i.length;t++){let n=qs(i[t]);for(let s in n)e[s]=n[s]}return e}function nd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function cg(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Jh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:it.workingColorSpace}var ep={clone:qs,merge:fn},lg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,hg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Wn=class extends hn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=lg,this.fragmentShader=hg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=qs(e.uniforms),this.uniformsGroups=cg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ie().setHex(s.value);break;case"v2":this.uniforms[n].value=new de().fromArray(s.value);break;case"v3":this.uniforms[n].value=new O().fromArray(s.value);break;case"v4":this.uniforms[n].value=new _t().fromArray(s.value);break;case"m3":this.uniforms[n].value=new $e().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ge().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},gc=class extends Wn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},St=class extends hn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ie(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=sa,this.normalScale=new de(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},vn=class extends St{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new de(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return st(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ie(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ie(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ie(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Es('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Es('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Us=class extends hn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=sa,this.normalScale=new de(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fi,this.combine=Rc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},xc=class extends hn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Fd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},_c=class extends hn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ss(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function ho(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function ug(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function id(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let c=0;c!==e;++c)s[o++]=i[a+c]}return s}function fg(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var di=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},yc=class extends di{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ch,endingEnd:ch}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case lh:r=e,a=2*t-n;break;case hh:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case lh:o=e,c=2*n-t;break;case hh:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,m=(n-t)/(s-t),x=m*m,p=x*m,g=-u*p+2*u*x-u*m,y=(1+u)*p+(-1.5-2*u)*x+(-.5+u)*m+1,v=(-1-d)*p+(1.5+d)*x+.5*m,M=d*p-d*x;for(let b=0;b!==a;++b)r[b]=g*o[h+b]+y*o[l+b]+v*o[c+b]+M*o[f+b];return r}},vc=class extends di{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(s-t),f=1-h;for(let u=0;u!==a;++u)r[u]=o[l+u]*f+o[c+u]*h;return r}},Mc=class extends di{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Sc=class extends di{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this.inTangents,f=this.outTangents;if(!h||!f){let m=(n-t)/(s-t),x=1-m;for(let p=0;p!==a;++p)r[p]=o[l+p]*x+o[c+p]*m;return r}let u=a*2,d=e-1;for(let m=0;m!==a;++m){let x=o[l+m],p=o[c+m],g=d*u+m*2,y=f[g],v=f[g+1],M=e*u+m*2,b=h[M],E=h[M+1],_=pg(n,t,y,b,s);r[m]=tp(_,x,v,E,p)}return r}};function tp(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function dg(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function pg(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=tp(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let c=dg(r,e,t,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}var Rn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ss(t,this.TimeBufferType),this.values=ss(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ss(e.times,Array),values:ss(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),ho(e.settings)&&(n.settings={inTangents:ss(e.settings.inTangents,Array),outTangents:ss(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Mc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new vc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new yc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Sc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ts:t=this.InterpolantFactoryMethodDiscrete;break;case ws:t=this.InterpolantFactoryMethodLinear;break;case Za:t=this.InterpolantFactoryMethodSmooth;break;case ah:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Oe("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ts;case this.InterpolantFactoryMethodLinear:return ws;case this.InterpolantFactoryMethodSmooth:return Za;case this.InterpolantFactoryMethodBezier:return ah}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;ho(this.settings)&&(sd(this.settings.inTangents,e),sd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;ho(this.settings)&&(rd(this.settings.inTangents,e),rd(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Xe("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Xe("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){Xe("KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){Xe("KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&Qm(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){Xe("KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Za,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(s)c=!0;else{let f=a*n,u=f-n,d=f+n;for(let m=0;m!==n;++m){let x=t[f+m];if(x!==t[u+m]||x!==t[d+m]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let f=a*n,u=o*n;for(let d=0;d!==n;++d)t[u+d]=t[f+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,ho(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function sd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function rd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Rn.prototype.ValueTypeName="";Rn.prototype.TimeBufferType=Float32Array;Rn.prototype.ValueBufferType=Float32Array;Rn.prototype.DefaultInterpolation=ws;var ki=class extends Rn{constructor(e,t,n){super(e,t,n)}};ki.prototype.ValueTypeName="bool";ki.prototype.ValueBufferType=Array;ki.prototype.DefaultInterpolation=Ts;ki.prototype.InterpolantFactoryMethodLinear=void 0;ki.prototype.InterpolantFactoryMethodSmooth=void 0;var Vo=class extends Rn{constructor(e,t,n,s){super(e,t,n,s)}};Vo.prototype.ValueTypeName="color";var Hi=class extends Rn{constructor(e,t,n,s){super(e,t,n,s)}};Hi.prototype.ValueTypeName="number";var bc=class extends di{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let h=l+a;l!==h;l+=4)xn.slerpFlat(r,0,o,l-a,o,l,c);return r}},zi=class extends Rn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new bc(this.times,this.values,this.getValueSize(),e)}};zi.prototype.ValueTypeName="quaternion";zi.prototype.InterpolantFactoryMethodSmooth=void 0;var Gi=class extends Rn{constructor(e,t,n){super(e,t,n)}};Gi.prototype.ValueTypeName="string";Gi.prototype.ValueBufferType=Array;Gi.prototype.DefaultInterpolation=Ts;Gi.prototype.InterpolantFactoryMethodLinear=void 0;Gi.prototype.InterpolantFactoryMethodSmooth=void 0;var ls=class extends Rn{constructor(e,t,n,s){super(e,t,n,s)}};ls.prototype.ValueTypeName="vector";var Wo=class{constructor(e="",t=-1,n=[],s=Ud){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=ri(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(gg(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(Rn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let h=ug(c);c=id(c,1,h),l=id(l,1,h),!s&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new Hi(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],h=l.name.match(r);if(h&&h.length>1){let f=h[1],u=s[f];u||(s[f]=u=[]),u.push(l)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function mg(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Hi;case"vector":case"vector2":case"vector3":case"vector4":return ls;case"color":return Vo;case"quaternion":return zi;case"bool":case"boolean":return ki;case"string":return Gi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function gg(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=mg(i.type);if(i.times===void 0){let n=[],s=[];fg(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),ho(i.settings)&&(t.settings={inTangents:ss(i.settings.inTangents,Float32Array),outTangents:ss(i.settings.outTangents,Float32Array)}),t}var hi={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(od(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!od(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function od(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Ec=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){let f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=l.length;f<u;f+=2){let d=l[f],m=l[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},np=new Ec,pi=class{constructor(e){this.manager=e!==void 0?e:np,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};pi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Di={},gh=class extends Error{constructor(e,t){super(e),this.response=t}},Lr=class extends pi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=hi.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Di[e]!==void 0){Di[e].push({onLoad:t,onProgress:n,onError:s});return}Di[e]=[],Di[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&Oe("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=Di[e],f=l.body.getReader(),u=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=u?parseInt(u):0,m=d!==0,x=0,p=new ReadableStream({start(g){y();function y(){f.read().then(({done:v,value:M})=>{if(v)g.close();else{x+=M.byteLength;let b=new ProgressEvent("progress",{lengthComputable:m,loaded:x,total:d});for(let E=0,_=h.length;E<_;E++){let S=h[E];S.onProgress&&S.onProgress(b)}g.enqueue(M),y()}},v=>{g.error(v)})}}});return new Response(p)}else throw new gh(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return l.json();default:if(a==="")return l.text();{let f=/charset="?([^;"\s]*)"?/i.exec(a),u=f&&f[1]?f[1].toLowerCase():void 0,d=new TextDecoder(u);return l.arrayBuffer().then(m=>d.decode(m))}}}).then(l=>{hi.add(`file:${e}`,l);let h=Di[e];delete Di[e];for(let f=0,u=h.length;f<u;f++){let d=h[f];d.onLoad&&d.onLoad(l)}}).catch(l=>{let h=Di[e];if(h===void 0)throw this.manager.itemError(e),l;delete Di[e];for(let f=0,u=h.length;f<u;f++){let d=h[f];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var pr=new WeakMap,Tc=class extends pi{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=hi.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let f=pr.get(o);f===void 0&&(f=[],pr.set(o,f)),f.push({onLoad:t,onError:s})}return o}let a=Mr("img");function c(){h(),t&&t(this);let f=pr.get(this)||[];for(let u=0;u<f.length;u++){let d=f[u];d.onLoad&&d.onLoad(this)}pr.delete(this),r.manager.itemEnd(e)}function l(f){h(),s&&s(f),hi.remove(`image:${e}`);let u=pr.get(this)||[];for(let d=0;d<u.length;d++){let m=u[d];m.onError&&m.onError(f)}pr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),hi.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var Fs=class extends pi{constructor(e){super(e)}load(e,t,n,s){let r=new Vt,o=new Tc(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Os=class extends gt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ie(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Xo=class extends Os{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(gt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ie(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},sh=new Ge,ad=new O,cd=new O,Dr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new de(512,512),this.mapType=Cn,this.map=null,this.mapPass=null,this.matrix=new Ge,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new as,this._frameExtents=new de(1,1),this._viewportCount=1,this._viewports=[new _t(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;ad.setFromMatrixPosition(e.matrixWorld),t.position.copy(ad),cd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(cd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){sh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(sh,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===vr||e.reversedDepth?t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),t.multiply(sh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},$a=new O,Ya=new xn,li=new O,qo=class extends gt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ge,this.projectionMatrix=new Ge,this.projectionMatrixInverse=new Ge,this.coordinateSystem=Vn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose($a,Ya,li),li.x===1&&li.y===1&&li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose($a,Ya,li.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose($a,Ya,li),li.x===1&&li.y===1&&li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose($a,Ya,li.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},is=new O,ld=new de,hd=new de,Ct=class extends qo{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=As*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(uo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return As*2*Math.atan(Math.tan(uo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){is.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(is.x,is.y).multiplyScalar(-e/is.z),is.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(is.x,is.y).multiplyScalar(-e/is.z)}getViewSize(e,t){return this.getViewBounds(e,ld,hd),t.subVectors(hd,ld)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(uo*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},xh=class extends Dr{constructor(){super(new Ct(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=As*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},$o=class extends Os{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(gt.DEFAULT_UP),this.updateMatrix(),this.target=new gt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new xh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},_h=class extends Dr{constructor(){super(new Ct(90,1,.5,500)),this.isPointLightShadow=!0}},Yo=class extends Os{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new _h}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Vi=class extends qo{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},yh=class extends Dr{constructor(){super(new Vi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Bs=class extends Os{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(gt.DEFAULT_UP),this.updateMatrix(),this.target=new gt,this.shadow=new yh}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Wi=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var rh=new WeakMap,Zo=class extends pi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Oe("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Oe("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=hi.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{rh.has(o)===!0?(s&&s(rh.get(o)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(l),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);return}let a={};a.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",a.headers=this.requestHeader,a.priority=this.priority,a.cache=this.cache,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(l){return hi.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),rh.set(c,l),hi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});hi.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var mr=-90,gr=1,Nr=class extends gt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ct(mr,gr,e,t);s.layers=this.layers,this.add(s);let r=new Ct(mr,gr,e,t);r.layers=this.layers,this.add(r);let o=new Ct(mr,gr,e,t);o.layers=this.layers,this.add(o);let a=new Ct(mr,gr,e,t);a.layers=this.layers,this.add(a);let c=new Ct(mr,gr,e,t);c.layers=this.layers,this.add(c);let l=new Ct(mr,gr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===Vn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===vr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(f,u,d),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},wc=class extends Ct{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var jh="\\[\\]\\.:\\/",xg=new RegExp("["+jh+"]","g"),Qh="[^"+jh+"]",_g="[^"+jh.replace("\\.","")+"]",yg=/((?:WC+[\/:])*)/.source.replace("WC",Qh),vg=/(WCOD+)?/.source.replace("WCOD",_g),Mg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Qh),Sg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Qh),bg=new RegExp("^"+yg+vg+Mg+Sg+"$"),Eg=["material","materials","bones","map"],vh=class{constructor(e,t,n){let s=n||vt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},vt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(xg,"")}static parseTrackName(e){let t=bg.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Eg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Oe("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){Xe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Xe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Xe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Xe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Xe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Xe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){Xe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;Xe("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Xe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Xe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};vt.Composite=vh;vt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};vt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};vt.prototype.GetterByBindingType=[vt.prototype._getValue_direct,vt.prototype._getValue_array,vt.prototype._getValue_arrayElement,vt.prototype._getValue_toArray];vt.prototype.SetterByBindingTypeAndVersioning=[[vt.prototype._setValue_direct,vt.prototype._setValue_direct_setNeedsUpdate,vt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_array,vt.prototype._setValue_array_setNeedsUpdate,vt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_arrayElement,vt.prototype._setValue_arrayElement_setNeedsUpdate,vt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_fromArray,vt.prototype._setValue_fromArray_setNeedsUpdate,vt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var GM=new Float32Array(1);var ru=class ru{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};ru.prototype.isMatrix2=!0;var Mh=ru;function eu(i,e,t,n){let s=Tg(n);switch(t){case Bh:return i*e;case Hr:return i*e/s.components*s.byteLength;case Uc:return i*e/s.components*s.byteLength;case hs:return i*e*2/s.components*s.byteLength;case Fc:return i*e*2/s.components*s.byteLength;case kh:return i*e*3/s.components*s.byteLength;case Xn:return i*e*4/s.components*s.byteLength;case Oc:return i*e*4/s.components*s.byteLength;case Jo:case jo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Qo:case ea:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case kc:case zc:return Math.max(i,16)*Math.max(e,8)/4;case Bc:case Hc:return Math.max(i,8)*Math.max(e,8)/2;case Gc:case Vc:case Xc:case qc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Wc:case ta:case $c:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Yc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Zc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Kc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Jc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case jc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Qc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case el:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case tl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case nl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case il:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case sl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case rl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case ol:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case al:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case cl:case ll:case hl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case ul:case fl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case na:case dl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Tg(i){switch(i){case Cn:case Nh:return{byteLength:1,components:1};case kr:case Uh:case si:return{byteLength:2,components:1};case Dc:case Nc:return{byteLength:2,components:4};case ii:case Lc:case On:return{byteLength:4,components:1};case Fh:case Oh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Oe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Ep(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Ag(i){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,f=l.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,c,l){let h=c.array,f=c.updateRanges;if(i.bindBuffer(l,a),f.length===0)i.bufferSubData(l,0,h);else{f.sort((d,m)=>d.start-m.start);let u=0;for(let d=1;d<f.length;d++){let m=f[u],x=f[d];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++u,f[u]=x)}f.length=u+1;for(let d=0,m=f.length;d<m;d++){let x=f[d];i.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Rg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Cg=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Ig=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Pg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Lg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Dg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ng=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Ug=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Fg=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Og=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Bg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,kg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Hg=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,zg=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Gg=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Vg=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Wg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Xg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,qg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,$g=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Yg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Zg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Kg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Jg=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,jg=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,Qg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,e1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,t1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,n1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,i1="gl_FragColor = linearToOutputTexel( gl_FragColor );",s1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,r1=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,o1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,a1=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,c1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,l1=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,h1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,u1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,f1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,d1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,p1=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,m1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,g1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,x1=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,_1=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,y1=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,v1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,M1=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,S1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,b1=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,E1=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,T1=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,w1=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,A1=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,R1=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,C1=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,I1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,P1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,L1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,D1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,N1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,U1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,F1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,O1=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,B1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,k1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,H1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,z1=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,G1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,V1=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,W1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,X1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,q1=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,$1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Y1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Z1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,K1=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,J1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,j1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Q1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ex=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,tx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,nx=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,ix=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,sx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,rx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ox=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ax=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,cx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,lx=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,hx=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,ux=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,fx=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,dx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,px=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,mx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,gx=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,xx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,_x=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,yx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,vx=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Mx=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Sx=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,bx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Ex=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Tx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,wx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ax=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Rx=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ix=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Px=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Lx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dx=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Nx=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Ux=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Fx=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Ox=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Bx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kx=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Hx=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,zx=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Gx=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Vx=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Wx=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Xx=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,qx=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,$x=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Yx=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Zx=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Kx=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Jx=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,jx=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Qx=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,e_=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,t_=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,n_=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,i_=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,s_=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,r_=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,o_=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,et={alphahash_fragment:Rg,alphahash_pars_fragment:Cg,alphamap_fragment:Ig,alphamap_pars_fragment:Pg,alphatest_fragment:Lg,alphatest_pars_fragment:Dg,aomap_fragment:Ng,aomap_pars_fragment:Ug,batching_pars_vertex:Fg,batching_vertex:Og,begin_vertex:Bg,beginnormal_vertex:kg,bsdfs:Hg,iridescence_fragment:zg,bumpmap_pars_fragment:Gg,clipping_planes_fragment:Vg,clipping_planes_pars_fragment:Wg,clipping_planes_pars_vertex:Xg,clipping_planes_vertex:qg,color_fragment:$g,color_pars_fragment:Yg,color_pars_vertex:Zg,color_vertex:Kg,common:Jg,defaultnormal_vertex:jg,displacementmap_pars_vertex:Qg,displacementmap_vertex:e1,emissivemap_fragment:t1,emissivemap_pars_fragment:n1,colorspace_fragment:i1,colorspace_pars_fragment:s1,envmap_fragment:r1,envmap_common_pars_fragment:o1,envmap_pars_fragment:a1,envmap_pars_vertex:c1,envmap_physical_pars_fragment:y1,envmap_vertex:l1,fog_vertex:h1,fog_pars_vertex:u1,fog_fragment:f1,fog_pars_fragment:d1,gradientmap_pars_fragment:p1,lightmap_pars_fragment:m1,lights_lambert_fragment:g1,lights_lambert_pars_fragment:x1,lights_pars_begin:_1,lights_toon_fragment:v1,lights_toon_pars_fragment:M1,lights_phong_fragment:S1,lights_phong_pars_fragment:b1,lights_physical_fragment:E1,lights_physical_pars_fragment:T1,lights_fragment_begin:w1,lights_fragment_maps:A1,lights_fragment_end:R1,lightprobes_pars_fragment:C1,logdepthbuf_fragment:I1,logdepthbuf_pars_fragment:P1,logdepthbuf_pars_vertex:L1,logdepthbuf_vertex:D1,map_fragment:N1,map_pars_fragment:U1,map_particle_fragment:F1,map_particle_pars_fragment:O1,metalnessmap_fragment:B1,metalnessmap_pars_fragment:k1,morphinstance_vertex:H1,morphcolor_vertex:z1,morphnormal_vertex:G1,morphtarget_pars_vertex:V1,morphtarget_vertex:W1,normal_fragment_begin:X1,normal_fragment_maps:q1,normal_pars_fragment:$1,normal_pars_vertex:Y1,normal_vertex:Z1,normalmap_pars_fragment:K1,clearcoat_normal_fragment_begin:J1,clearcoat_normal_fragment_maps:j1,clearcoat_pars_fragment:Q1,iridescence_pars_fragment:ex,opaque_fragment:tx,packing:nx,premultiplied_alpha_fragment:ix,project_vertex:sx,dithering_fragment:rx,dithering_pars_fragment:ox,roughnessmap_fragment:ax,roughnessmap_pars_fragment:cx,shadowmap_pars_fragment:lx,shadowmap_pars_vertex:hx,shadowmap_vertex:ux,shadowmask_pars_fragment:fx,skinbase_vertex:dx,skinning_pars_vertex:px,skinning_vertex:mx,skinnormal_vertex:gx,specularmap_fragment:xx,specularmap_pars_fragment:_x,tonemapping_fragment:yx,tonemapping_pars_fragment:vx,transmission_fragment:Mx,transmission_pars_fragment:Sx,uv_pars_fragment:bx,uv_pars_vertex:Ex,uv_vertex:Tx,worldpos_vertex:wx,background_vert:Ax,background_frag:Rx,backgroundCube_vert:Cx,backgroundCube_frag:Ix,cube_vert:Px,cube_frag:Lx,depth_vert:Dx,depth_frag:Nx,distance_vert:Ux,distance_frag:Fx,equirect_vert:Ox,equirect_frag:Bx,linedashed_vert:kx,linedashed_frag:Hx,meshbasic_vert:zx,meshbasic_frag:Gx,meshlambert_vert:Vx,meshlambert_frag:Wx,meshmatcap_vert:Xx,meshmatcap_frag:qx,meshnormal_vert:$x,meshnormal_frag:Yx,meshphong_vert:Zx,meshphong_frag:Kx,meshphysical_vert:Jx,meshphysical_frag:jx,meshtoon_vert:Qx,meshtoon_frag:e_,points_vert:t_,points_frag:n_,shadow_vert:i_,shadow_frag:s_,sprite_vert:r_,sprite_frag:o_},Re={common:{diffuse:{value:new Ie(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $e}},envmap:{envMap:{value:null},envMapRotation:{value:new $e},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $e},normalScale:{value:new de(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ie(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ie(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0},uvTransform:{value:new $e}},sprite:{diffuse:{value:new Ie(16777215)},opacity:{value:1},center:{value:new de(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}}},_i={basic:{uniforms:fn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.fog]),vertexShader:et.meshbasic_vert,fragmentShader:et.meshbasic_frag},lambert:{uniforms:fn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new Ie(0)},envMapIntensity:{value:1}}]),vertexShader:et.meshlambert_vert,fragmentShader:et.meshlambert_frag},phong:{uniforms:fn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new Ie(0)},specular:{value:new Ie(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:et.meshphong_vert,fragmentShader:et.meshphong_frag},standard:{uniforms:fn([Re.common,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.roughnessmap,Re.metalnessmap,Re.fog,Re.lights,{emissive:{value:new Ie(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag},toon:{uniforms:fn([Re.common,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.gradientmap,Re.fog,Re.lights,{emissive:{value:new Ie(0)}}]),vertexShader:et.meshtoon_vert,fragmentShader:et.meshtoon_frag},matcap:{uniforms:fn([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,{matcap:{value:null}}]),vertexShader:et.meshmatcap_vert,fragmentShader:et.meshmatcap_frag},points:{uniforms:fn([Re.points,Re.fog]),vertexShader:et.points_vert,fragmentShader:et.points_frag},dashed:{uniforms:fn([Re.common,Re.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:et.linedashed_vert,fragmentShader:et.linedashed_frag},depth:{uniforms:fn([Re.common,Re.displacementmap]),vertexShader:et.depth_vert,fragmentShader:et.depth_frag},normal:{uniforms:fn([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,{opacity:{value:1}}]),vertexShader:et.meshnormal_vert,fragmentShader:et.meshnormal_frag},sprite:{uniforms:fn([Re.sprite,Re.fog]),vertexShader:et.sprite_vert,fragmentShader:et.sprite_frag},background:{uniforms:{uvTransform:{value:new $e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:et.background_vert,fragmentShader:et.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $e}},vertexShader:et.backgroundCube_vert,fragmentShader:et.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:et.cube_vert,fragmentShader:et.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:et.equirect_vert,fragmentShader:et.equirect_frag},distance:{uniforms:fn([Re.common,Re.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:et.distance_vert,fragmentShader:et.distance_frag},shadow:{uniforms:fn([Re.lights,Re.fog,{color:{value:new Ie(0)},opacity:{value:1}}]),vertexShader:et.shadow_vert,fragmentShader:et.shadow_frag}};_i.physical={uniforms:fn([_i.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $e},clearcoatNormalScale:{value:new de(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $e},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new $e},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $e},sheen:{value:0},sheenColor:{value:new Ie(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $e},transmissionSamplerSize:{value:new de},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $e},attenuationDistance:{value:0},attenuationColor:{value:new Ie(0)},specularColor:{value:new Ie(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $e},anisotropyVector:{value:new de},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $e}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag};var ml={r:0,b:0,g:0},a_=new Ge,Tp=new $e;Tp.set(-1,0,0,0,1,0,0,0,1);function c_(i,e,t,n,s,r){let o=new Ie(0),a=s===!0?0:1,c,l,h=null,f=0,u=null;function d(y){let v=y.isScene===!0?y.background:null;if(v&&v.isTexture){let M=y.backgroundBlurriness>0;v=e.get(v,M)}return v}function m(y){let v=!1,M=d(y);M===null?p(o,a):M&&M.isColor&&(p(M,1),v=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||v)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(y,v){let M=d(v);M&&M.isCubeTexture?(l===void 0&&(l=new Qe(new _n(1,1,1),new Wn({name:"BackgroundCubeMaterial",uniforms:qs(_i.backgroundCube.uniforms),vertexShader:_i.backgroundCube.vertexShader,fragmentShader:_i.backgroundCube.fragmentShader,side:sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(b,E,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=M,l.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(a_.makeRotationFromEuler(v.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Tp),l.material.toneMapped=it.getTransfer(M.colorSpace)!==mt,(h!==M||f!==M.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=M,f=M.version,u=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new Qe(new un(2,2),new Wn({name:"BackgroundMaterial",uniforms:qs(_i.background.uniforms),vertexShader:_i.background.vertexShader,fragmentShader:_i.background.fragmentShader,side:mi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=it.getTransfer(M.colorSpace)!==mt,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||f!==M.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=M,f=M.version,u=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function p(y,v){y.getRGB(ml,Jh(i)),t.buffers.color.setClear(ml.r,ml.g,ml.b,v,r)}function g(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,v=1){o.set(y),a=v,p(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(y){a=y,p(o,a)},render:m,addToRenderList:x,dispose:g}}function l_(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(I,L,B,A,N){let P=!1,U=f(I,A,B,L);r!==U&&(r=U,l(r.object)),P=d(I,A,B,N),P&&m(I,A,B,N),N!==null&&e.update(N,i.ELEMENT_ARRAY_BUFFER),(P||o)&&(o=!1,M(I,L,B,A),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(N).buffer))}function c(){return i.createVertexArray()}function l(I){return i.bindVertexArray(I)}function h(I){return i.deleteVertexArray(I)}function f(I,L,B,A){let N=A.wireframe===!0,P=n[L.id];P===void 0&&(P={},n[L.id]=P);let U=I.isInstancedMesh===!0?I.id:0,H=P[U];H===void 0&&(H={},P[U]=H);let F=H[B.id];F===void 0&&(F={},H[B.id]=F);let V=F[N];return V===void 0&&(V=u(c()),F[N]=V),V}function u(I){let L=[],B=[],A=[];for(let N=0;N<t;N++)L[N]=0,B[N]=0,A[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:B,attributeDivisors:A,object:I,attributes:{},index:null}}function d(I,L,B,A){let N=r.attributes,P=L.attributes,U=0,H=B.getAttributes();for(let F in H)if(H[F].location>=0){let X=N[F],Q=P[F];if(Q===void 0&&(F==="instanceMatrix"&&I.instanceMatrix&&(Q=I.instanceMatrix),F==="instanceColor"&&I.instanceColor&&(Q=I.instanceColor)),X===void 0||X.attribute!==Q||Q&&X.data!==Q.data)return!0;U++}return r.attributesNum!==U||r.index!==A}function m(I,L,B,A){let N={},P=L.attributes,U=0,H=B.getAttributes();for(let F in H)if(H[F].location>=0){let X=P[F];X===void 0&&(F==="instanceMatrix"&&I.instanceMatrix&&(X=I.instanceMatrix),F==="instanceColor"&&I.instanceColor&&(X=I.instanceColor));let Q={};Q.attribute=X,X&&X.data&&(Q.data=X.data),N[F]=Q,U++}r.attributes=N,r.attributesNum=U,r.index=A}function x(){let I=r.newAttributes;for(let L=0,B=I.length;L<B;L++)I[L]=0}function p(I){g(I,0)}function g(I,L){let B=r.newAttributes,A=r.enabledAttributes,N=r.attributeDivisors;B[I]=1,A[I]===0&&(i.enableVertexAttribArray(I),A[I]=1),N[I]!==L&&(i.vertexAttribDivisor(I,L),N[I]=L)}function y(){let I=r.newAttributes,L=r.enabledAttributes;for(let B=0,A=L.length;B<A;B++)L[B]!==I[B]&&(i.disableVertexAttribArray(B),L[B]=0)}function v(I,L,B,A,N,P,U){U===!0?i.vertexAttribIPointer(I,L,B,N,P):i.vertexAttribPointer(I,L,B,A,N,P)}function M(I,L,B,A){x();let N=A.attributes,P=B.getAttributes(),U=L.defaultAttributeValues;for(let H in P){let F=P[H];if(F.location>=0){let V=N[H];if(V===void 0&&(H==="instanceMatrix"&&I.instanceMatrix&&(V=I.instanceMatrix),H==="instanceColor"&&I.instanceColor&&(V=I.instanceColor)),V!==void 0){let X=V.normalized,Q=V.itemSize,le=e.get(V);if(le===void 0)continue;let W=le.buffer,te=le.type,K=le.bytesPerElement,q=te===i.INT||te===i.UNSIGNED_INT||V.gpuType===Lc;if(V.isInterleavedBufferAttribute){let ae=V.data,_e=ae.isInterleavedBuffer===!0?ae.stride:ae.itemSize,tt=V.offset;if(ae.isInstancedInterleavedBuffer||ae.isInstancedBufferAttribute){for(let Ne=0;Ne<F.locationSize;Ne++)g(F.location+Ne,ae.meshPerAttribute);I.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let Ne=0;Ne<F.locationSize;Ne++)p(F.location+Ne);i.bindBuffer(i.ARRAY_BUFFER,W);for(let Ne=0;Ne<F.locationSize;Ne++)v(F.location+Ne,Q/F.locationSize,te,X,_e*K,(tt+Q/F.locationSize*Ne)*K,q)}else{if(V.isInstancedBufferAttribute){for(let ae=0;ae<F.locationSize;ae++)g(F.location+ae,V.meshPerAttribute);I.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let ae=0;ae<F.locationSize;ae++)p(F.location+ae);i.bindBuffer(i.ARRAY_BUFFER,W);for(let ae=0;ae<F.locationSize;ae++)v(F.location+ae,Q/F.locationSize,te,X,Q*K,Q/F.locationSize*ae*K,q)}}else if(U!==void 0){let X=U[H];if(X!==void 0)switch(X.length){case 2:i.vertexAttrib2fv(F.location,X);break;case 3:i.vertexAttrib3fv(F.location,X);break;case 4:i.vertexAttrib4fv(F.location,X);break;default:i.vertexAttrib1fv(F.location,X)}}}}y()}function b(){C();for(let I in n){let L=n[I];for(let B in L){let A=L[B];for(let N in A){let P=A[N];for(let U in P)h(P[U].object),delete P[U];delete A[N]}}delete n[I]}}function E(I){if(n[I.id]===void 0)return;let L=n[I.id];for(let B in L){let A=L[B];for(let N in A){let P=A[N];for(let U in P)h(P[U].object),delete P[U];delete A[N]}}delete n[I.id]}function _(I){for(let L in n){let B=n[L];for(let A in B){let N=B[A];if(N[I.id]===void 0)continue;let P=N[I.id];for(let U in P)h(P[U].object),delete P[U];delete N[I.id]}}}function S(I){for(let L in n){let B=n[L],A=I.isInstancedMesh===!0?I.id:0,N=B[A];if(N!==void 0){for(let P in N){let U=N[P];for(let H in U)h(U[H].object),delete U[H];delete N[P]}delete B[A],Object.keys(B).length===0&&delete n[L]}}}function C(){T(),o=!0,r!==s&&(r=s,l(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:T,dispose:b,releaseStatesOfGeometry:E,releaseStatesOfObject:S,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:p,disableUnusedAttributes:y}}function h_(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function o(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),t.update(l,n,h))}function a(c,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let u=0;for(let d=0;d<h;d++)u+=l[d];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function u_(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(_){return!(_!==Xn&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){let S=_===si&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==Cn&&_!==On&&!S&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(Oe("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&Oe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&Oe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:y,maxVaryings:v,maxFragmentUniforms:M,maxSamples:b,samples:E}}function f_(i){let e=this,t=null,n=0,s=!1,r=!1,o=new ni,a=new $e,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||n!==0||s;return s=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){t=h(f,u,0)},this.setState=function(f,u,d){let m=f.clippingPlanes,x=f.clipIntersection,p=f.clipShadows,g=i.get(f);if(!s||m===null||m.length===0||r&&!p)r?h(null):l();else{let y=r?0:n,v=y*4,M=g.clippingState||null;c.value=M,M=h(m,u,v,d);for(let b=0;b!==v;++b)M[b]=t[b];g.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(f,u,d,m){let x=f!==null?f.length:0,p=null;if(x!==0){if(p=c.value,m!==!0||p===null){let g=d+x*4,y=u.matrixWorldInverse;a.getNormalMatrix(y),(p===null||p.length<g)&&(p=new Float32Array(g));for(let v=0,M=d;v!==x;++v,M+=4)o.copy(f[v]).applyMatrix4(y,a),o.normal.toArray(p,M),p[M+3]=o.constant}c.value=p,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,p}}var aa=class extends Nn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Ao(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new _n(5,5,5),r=new Wn({name:"CubemapFromEquirect",uniforms:qs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:sn,blending:Hs});r.uniforms.tEquirect.value=t;let o=new Qe(s,r),a=t.minFilter;return t.minFilter===Wt&&(t.minFilter=Mt),new Nr(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},ip=256,d_=3,p_=20,wp=256,Ap=16,m_=3,g_=new O,x_=new Ie,xl=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Nr(1,10,null),this._boxMesh=new Qe(new _n(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=g_}=r,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let f=c.autoClear,u=c.autoClearColor,d=c.autoClearDepth,m=c.autoClearStencil,x=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,x===null&&(e.background=c.getClearColor(x_));let p=new Nr(n,s,h);return p.position.copy(a),p.update(c,e),c.autoClear=f,c.autoClearColor=u,c.autoClearDepth=d,c.autoClearStencil=m,e.background=x,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=op(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=rp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(ip,$h(e))}_fromTexture(e,t){e.mapping===Vs||e.mapping===Or?this._setSize(e.image.length===0?ip:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=sp(e,!1,!1),n=Math.log2(e)-d_;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=sp(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Vs||e.mapping===Or?(this._cubemapMaterial===null&&(this._cubemapMaterial=op()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=rp()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=__(),this._integrationMaterial=y_());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Ap);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-m_)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let c=a>0?Math.log2(t)+.5*Math.log2(6/(wp*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=c,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=v_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function sp(i,e,t){return new aa(i,{minFilter:Wt,generateMipmaps:e,type:si,colorSpace:gn,depthBuffer:t})}function ca(i,e,t){return new Wn({name:i,uniforms:e,vertexShader:et.cube_vert,fragmentShader:t,side:sn,blending:Hs,depthTest:!1,depthWrite:!1})}function __(){return ca("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${wp}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function y_(){return ca("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ap}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function v_(){return ca("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${p_}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function rp(){return ca("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function op(){return ca("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function M_(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,d=!1){return u==null?null:d?o(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===Cc||d===Ic)if(e.has(u)){let m=e.get(u).texture;return a(m,u.mapping)}else{let m=u.image;if(m&&m.height>0){let x=new aa(m.height);return x.fromEquirectangularTexture(i,u),e.set(u,x),u.addEventListener("dispose",l),a(x.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,m=d===Cc||d===Ic,x=d===Vs||d===Or;if(m||x){let p=t.get(u),g=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return n===null&&(n=new xl(i)),p=m?n.fromEquirectangular(u,p):n.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,t.set(u,p),p.texture;if(p!==void 0)return p.texture;{let y=u.image;return m&&y&&y.height>0||x&&y&&c(y)?(n===null&&(n=new xl(i)),p=m?n.fromEquirectangular(u):n.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,t.set(u,p),u.addEventListener("dispose",h),p.texture):null}}}return u}function a(u,d){return d===Cc?u.mapping=Vs:d===Ic&&(u.mapping=Or),u}function c(u){let d=0,m=6;for(let x=0;x<m;x++)u[x]!==void 0&&d++;return d===m}function l(u){let d=u.target;d.removeEventListener("dispose",l);let m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function S_(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Es("WebGLRenderer: "+n+" extension not supported."),s}}}function b_(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(m=>delete s[m]);function a(m){c(m.target)}function c(m){m.index!==null&&e.remove(m.index);for(let p in m.attributes)e.remove(m.attributes[p]);m.removeEventListener("dispose",a),delete s[m.id],o.unregister(m);let x=r.get(m);x&&(e.remove(x),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function l(m,x){return s[x.id]!==void 0||(x.addEventListener("dispose",a),s[x.id]=new WeakRef(x),o.register(x,x.id,x),t.memory.geometries++),x}function h(m){let x=m.attributes;for(let p in x)e.update(x[p],i.ARRAY_BUFFER)}function f(m){let x=m.index,p=m.attributes.position,g=0;if(p===void 0)return;let y=x!==null?x.array.length:p.array.length/3-1,v=p.count>=65535?So:Mo,M=new v(Math.ceil(y/3)*6,1),b=M.array;if(x!==null){let _=x.array;g=x.version;for(let S=0,C=0;S<y;S+=3){let T=_[S+0],I=_[S+1],L=_[S+2];b[C++]=T,b[C++]=I,b[C++]=I,b[C++]=L,b[C++]=L,b[C++]=T}}else{g=p.version;for(let _=0,S=0;_<y;_+=3){let C=_+0,T=_+1,I=_+2;b[S++]=C,b[S++]=T,b[S++]=T,b[S++]=I,b[S++]=I,b[S++]=C}}M.version=g;let E=r.get(m);E&&e.remove(E),r.set(m,M)}function u(m){let x=r.get(m);if(x){let p=m.index;p!==null&&x.version<p.version&&f(m)}else f(m);return r.get(m)}function d(){for(let m in s){let x=s[m].deref();x!==void 0&&c(x)}}return{get:l,update:h,getWireframeAttribute:u,dispose:d}}function E_(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,u){i.drawElements(n,u,r,f*o),t.update(u,n,1)}function l(f,u,d){d!==0&&(i.drawElementsInstanced(n,u,r,f*o,d),t.update(u,n,d))}function h(f,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,d);let x=0;for(let p=0;p<d;p++)x+=u[p];t.update(x,n,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function T_(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:Xe("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function w_(i,e,t){let n=new WeakMap,s=new _t;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==f){let C=function(){_.dispose(),n.delete(a),a.removeEventListener("dispose",C)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],v=0;d===!0&&(v=1),m===!0&&(v=2),x===!0&&(v=3);let M=a.attributes.position.count*v,b=1;M>e.maxTextureSize&&(b=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let E=new Float32Array(M*b*4*f),_=new _o(E,M,b,f);_.type=On,_.needsUpdate=!0;let S=v*4;for(let T=0;T<f;T++){let I=p[T],L=g[T],B=y[T],A=M*b*4*T;for(let N=0;N<I.count;N++){let P=N*S;d===!0&&(s.fromBufferAttribute(I,N),E[A+P+0]=s.x,E[A+P+1]=s.y,E[A+P+2]=s.z,E[A+P+3]=0),m===!0&&(s.fromBufferAttribute(L,N),E[A+P+4]=s.x,E[A+P+5]=s.y,E[A+P+6]=s.z,E[A+P+7]=0),x===!0&&(s.fromBufferAttribute(B,N),E[A+P+8]=s.x,E[A+P+9]=s.y,E[A+P+10]=s.z,E[A+P+11]=B.itemSize===4?s.w:1)}}u={count:f,texture:_,size:new de(M,b)},n.set(a,u),a.addEventListener("dispose",C)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let x=0;x<l.length;x++)d+=l[x];let m=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",m),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function A_(i,e,t,n,s){let r=new WeakMap;function o(l){let h=s.render.frame,f=l.geometry,u=e.get(l,f);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function a(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var R_={[Ah]:"LINEAR_TONE_MAPPING",[Rh]:"REINHARD_TONE_MAPPING",[Ch]:"CINEON_TONE_MAPPING",[Ko]:"ACES_FILMIC_TONE_MAPPING",[Ph]:"AGX_TONE_MAPPING",[Lh]:"NEUTRAL_TONE_MAPPING",[Ih]:"CUSTOM_TONE_MAPPING"};function C_(i,e,t,n,s,r){let o=new Nn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,h=new ht;h.setAttribute("position",new Ve([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ve([0,2,0,0,2,0],2));let f=new gc({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),u=new Qe(h,f),d=new Vi(-1,1,1,-1,0,1),m=null,x=null,p=!1,g,y=null,v=[],M=!1;this.setSize=function(b,E){o.setSize(b,E),a!==null&&a.setSize(b,E),c!==null&&c.setSize(b,E);for(let _=0;_<v.length;_++){let S=v[_];S.setSize&&S.setSize(b,E)}},this.setEffects=function(b){v=b,M=v.length>0&&v[0].isRenderPass===!0;let E=o.width,_=o.height;v.length>0&&a===null&&(a=new Nn(E,_,{type:si,depthBuffer:!1,stencilBuffer:!1}),c=new Nn(E,_,{type:si,depthBuffer:!1,stencilBuffer:!1}));let S=s===!0&&v.some(C=>C.needsDepthTexture===!0);S!==(o.depthTexture!==null)&&(S===!0&&l===null&&(l=new Bi(E,_),r===!0&&(l.format=Xi,l.type=Xs)),o.dispose(),o.depthTexture=S?l:null,o.resolveDepthBuffer=S,o.storeMultisampledDepthBuffer=S);for(let C=0;C<v.length;C++){let T=v[C];T.setSize&&T.setSize(E,_),S&&T.needsDepthTexture===!0&&T.setDepthTexture&&T.setDepthTexture(l)}},this.begin=function(b,E){if(p||b.toneMapping===gi&&v.length===0)return!1;if(y=E,E!==null){let _=E.width,S=E.height;(o.width!==_||o.height!==S)&&this.setSize(_,S)}return M===!1&&b.setRenderTarget(o),g=b.toneMapping,b.toneMapping=gi,!0},this.hasRenderPass=function(){return M},this.end=function(b,E){b.toneMapping=g,p=!0;let _=o,S=a;for(let C=0;C<v.length;C++){let T=v[C];T.enabled!==!1&&(T.render(b,S,_,E),T.needsSwap!==!1&&(_=S,S=S===a?c:a))}if(m!==b.outputColorSpace||x!==b.toneMapping){m=b.outputColorSpace,x=b.toneMapping,f.defines={},it.getTransfer(m)===mt&&(f.defines.SRGB_TRANSFER="");let C=R_[x];C&&(f.defines[C]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=_.texture,b.setRenderTarget(y),b.render(u,d),y=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var Rp=new Vt,Cp=new Bi(1,1),Ip=new Ro(1),Pp=new _o,Lp=new oc,Dp=new Ao,ap=[],cp=[],lp=new Float32Array(16),hp=new Float32Array(9),up=new Float32Array(4);function Vr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=ap[s];if(r===void 0&&(r=new Float32Array(s),ap[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Xt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function qt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function yl(i,e){let t=cp[e];t===void 0&&(t=new Int32Array(e),cp[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function I_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function P_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;i.uniform2fv(this.addr,e),qt(t,e)}}function L_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Xt(t,e))return;i.uniform3fv(this.addr,e),qt(t,e)}}function D_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;i.uniform4fv(this.addr,e),qt(t,e)}}function N_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Xt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),qt(t,e)}else{if(Xt(t,n))return;up.set(n),i.uniformMatrix2fv(this.addr,!1,up),qt(t,n)}}function U_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Xt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),qt(t,e)}else{if(Xt(t,n))return;hp.set(n),i.uniformMatrix3fv(this.addr,!1,hp),qt(t,n)}}function F_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Xt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),qt(t,e)}else{if(Xt(t,n))return;lp.set(n),i.uniformMatrix4fv(this.addr,!1,lp),qt(t,n)}}function O_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function B_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;i.uniform2iv(this.addr,e),qt(t,e)}}function k_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Xt(t,e))return;i.uniform3iv(this.addr,e),qt(t,e)}}function H_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;i.uniform4iv(this.addr,e),qt(t,e)}}function z_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function G_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;i.uniform2uiv(this.addr,e),qt(t,e)}}function V_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Xt(t,e))return;i.uniform3uiv(this.addr,e),qt(t,e)}}function W_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;i.uniform4uiv(this.addr,e),qt(t,e)}}function vl(i){return i.version===0&&(i.compareFunction=Vh,i.needsUpdate=!0),i}function X_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=vl(Cp):r=Rp,t.setTexture2D(e||r,s)}function q_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Lp,s)}function $_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=vl(Ip):r=Dp,t.setTextureCube(e||r,s)}function Y_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Pp,s)}function Z_(i){switch(i){case 5126:return I_;case 35664:return P_;case 35665:return L_;case 35666:return D_;case 35674:return N_;case 35675:return U_;case 35676:return F_;case 5124:case 35670:return O_;case 35667:case 35671:return B_;case 35668:case 35672:return k_;case 35669:case 35673:return H_;case 5125:return z_;case 36294:return G_;case 36295:return V_;case 36296:return W_;case 35678:case 36198:case 36298:case 36306:case 35682:return X_;case 35679:case 36299:case 36307:return q_;case 35680:case 36300:case 36308:case 36293:return $_;case 36289:case 36303:case 36311:case 36292:return Y_}}function K_(i,e){i.uniform1fv(this.addr,e)}function J_(i,e){let t=Vr(e,this.size,2);i.uniform2fv(this.addr,t)}function j_(i,e){let t=Vr(e,this.size,3);i.uniform3fv(this.addr,t)}function Q_(i,e){let t=Vr(e,this.size,4);i.uniform4fv(this.addr,t)}function ey(i,e){let t=Vr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function ty(i,e){let t=Vr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function ny(i,e){let t=Vr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function iy(i,e){i.uniform1iv(this.addr,e)}function sy(i,e){i.uniform2iv(this.addr,e)}function ry(i,e){i.uniform3iv(this.addr,e)}function oy(i,e){i.uniform4iv(this.addr,e)}function ay(i,e){i.uniform1uiv(this.addr,e)}function cy(i,e){i.uniform2uiv(this.addr,e)}function ly(i,e){i.uniform3uiv(this.addr,e)}function hy(i,e){i.uniform4uiv(this.addr,e)}function uy(i,e,t){let n=this.cache,s=e.length,r=yl(t,s);Xt(n,r)||(i.uniform1iv(this.addr,r),qt(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=vl(Cp):o=Rp;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function fy(i,e,t){let n=this.cache,s=e.length,r=yl(t,s);Xt(n,r)||(i.uniform1iv(this.addr,r),qt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Lp,r[o])}function dy(i,e,t){let n=this.cache,s=e.length,r=yl(t,s);Xt(n,r)||(i.uniform1iv(this.addr,r),qt(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=vl(Ip):o=Dp;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function py(i,e,t){let n=this.cache,s=e.length,r=yl(t,s);Xt(n,r)||(i.uniform1iv(this.addr,r),qt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Pp,r[o])}function my(i){switch(i){case 5126:return K_;case 35664:return J_;case 35665:return j_;case 35666:return Q_;case 35674:return ey;case 35675:return ty;case 35676:return ny;case 5124:case 35670:return iy;case 35667:case 35671:return sy;case 35668:case 35672:return ry;case 35669:case 35673:return oy;case 5125:return ay;case 36294:return cy;case 36295:return ly;case 36296:return hy;case 35678:case 36198:case 36298:case 36306:case 35682:return uy;case 35679:case 36299:case 36307:return fy;case 35680:case 36300:case 36308:case 36293:return dy;case 36289:case 36303:case 36311:case 36292:return py}}var cu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Z_(t.type)}},lu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=my(t.type)}},hu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},ou=/(\w+)(\])?(\[|\.)?/g;function fp(i,e){i.seq.push(e),i.map[e.id]=e}function gy(i,e,t){let n=i.name,s=n.length;for(ou.lastIndex=0;;){let r=ou.exec(n),o=ou.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){fp(t,l===void 0?new cu(a,i,e):new lu(a,i,e));break}else{let f=t.map[a];f===void 0&&(f=new hu(a),fp(t,f)),t=f}}}var Gr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),c=e.getUniformLocation(t,a.name);gy(a,c,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function dp(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var xy=37297,_y=0;function yy(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var pp=new $e;function vy(i){it._getMatrix(pp,it.workingColorSpace,i);let e=`mat3( ${pp.elements.map(t=>t.toFixed(4))} )`;switch(it.getTransfer(i)){case go:return[e,"LinearTransferOETF"];case mt:return[e,"sRGBTransferOETF"];default:return Oe("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function mp(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+yy(i.getShaderSource(e),a)}else return r}function My(i,e){let t=vy(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Sy={[Ah]:"Linear",[Rh]:"Reinhard",[Ch]:"Cineon",[Ko]:"ACESFilmic",[Ph]:"AgX",[Lh]:"Neutral",[Ih]:"Custom"};function by(i,e){let t=Sy[e];return t===void 0?(Oe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var gl=new O;function Ey(){it.getLuminanceCoefficients(gl);let i=gl.x.toFixed(4),e=gl.y.toFixed(4),t=gl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ty(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(oa).join(`
`)}function wy(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Ay(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function oa(i){return i!==""}function gp(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function xp(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Ry=/^[ \t]*#include +<([\w\d./]+)>/gm;function uu(i){return i.replace(Ry,Cy)}function Cy(i,e){let t=et[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return uu(t)}var Iy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _p(i){return i.replace(Iy,Py)}function Py(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function yp(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var Ly={[ks]:"SHADOWMAP_TYPE_PCF",[Ur]:"SHADOWMAP_TYPE_VSM"};function Dy(i){return Ly[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Ny={[Or]:"ENVMAP_MODE_REFRACTION"};function Uy(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Ny[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Fy={[Rc]:"ENVMAP_BLENDING_MULTIPLY",[Ld]:"ENVMAP_BLENDING_MIX",[Dd]:"ENVMAP_BLENDING_ADD"};function Oy(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Fy[i.combine]||"ENVMAP_BLENDING_NONE"}function By(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=Dy(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Uy(t),f=Oy(t),u=Ty(t),d=wy(r),m=s.createProgram(),x,p,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(oa).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(oa).join(`
`),p.length>0&&(p+=`
`)):(x=[yp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(oa).join(`
`),p=[yp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==gi?"#define TONE_MAPPING":"",t.toneMapping!==gi?et.tonemapping_pars_fragment:"",t.toneMapping!==gi?by("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",et.colorspace_pars_fragment,My("linearToOutputTexel",t.outputColorSpace),Ey(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(oa).join(`
`)),o=uu(o),o=gp(o,t),o=xp(o,t),a=uu(a),a=gp(a,t),a=xp(a,t),o=_p(o),a=_p(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",t.glslVersion===Xh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Xh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=g+x+o,v=g+p+a,M=dp(s,s.VERTEX_SHADER,y),b=dp(s,s.FRAGMENT_SHADER,v);s.attachShader(m,M),s.attachShader(m,b),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function E(T){if(i.debug.checkShaderErrors){let I=s.getProgramInfoLog(m)||"",L=s.getShaderInfoLog(M)||"",B=s.getShaderInfoLog(b)||"",A=I.trim(),N=L.trim(),P=B.trim(),U=!0,H=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(U=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,M,b);else{let F=mp(s,M,"vertex"),V=mp(s,b,"fragment");Xe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+A+`
`+F+`
`+V)}else A!==""?Oe("WebGLProgram: Program Info Log:",A):(N===""||P==="")&&(H=!1);H&&(T.diagnostics={runnable:U,programLog:A,vertexShader:{log:N,prefix:x},fragmentShader:{log:P,prefix:p}})}s.deleteShader(M),s.deleteShader(b),_=new Gr(s,m),S=Ay(s,m)}let _;this.getUniforms=function(){return _===void 0&&E(this),_};let S;this.getAttributes=function(){return S===void 0&&E(this),S};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(m,xy)),C},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=_y++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=M,this.fragmentShader=b,this}var ky=0,fu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new du(e),t.set(e,n)),n}},du=class{constructor(e){this.id=ky++,this.code=e,this.usedTimes=0}};function Hy(i){return i===hs||i===ta||i===na}function zy(i,e,t,n,s,r){let o=new yo,a=new fu,c=new Set,l=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(_){return c.add(_),_===0?"uv":`uv${_}`}function m(_,S,C,T,I,L){let B=T.fog,A=I.geometry,N=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?T.environment:null,P=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,U=e.get(_.envMap||N,P),H=u[_.type],F=n.precision;_.precision!==null&&(F=n.getMaxPrecision(_.precision),F!==_.precision&&Oe("WebGLProgram.getParameters:",_.precision,"not supported, using",F,"instead."));let V=A.morphAttributes.position||A.morphAttributes.normal||A.morphAttributes.color,X=V!==void 0?V.length:0,Q=0;A.morphAttributes.position!==void 0&&(Q=1),A.morphAttributes.normal!==void 0&&(Q=2),A.morphAttributes.color!==void 0&&(Q=3);let le,W,te,K;if(H){let Ae=_i[H];le=Ae.vertexShader,W=Ae.fragmentShader}else{le=_.vertexShader,W=_.fragmentShader;let Ae=a.getVertexShaderStage(_),xt=a.getFragmentShaderStage(_);a.update(_,Ae,xt),te=Ae.id,K=xt.id}let q=i.getRenderTarget(),ae=i.state.buffers.depth.getReversed(),_e=I.isInstancedMesh===!0,tt=I.isBatchedMesh===!0,Ne=!!_.map,ue=!!_.matcap,he=!!U,J=he&&U.isPMREMTexture===!0,oe=!!_.aoMap,ce=!!_.lightMap,ge=!!_.bumpMap&&_.wireframe===!1,me=!!_.normalMap,We=!!_.displacementMap,Ue=!!_.emissiveMap,Je=!!_.metalnessMap,Be=!!_.roughnessMap,nt=_.anisotropy>0,G=_.clearcoat>0,At=_.diffuseRoughness>0,Ze=_.dispersion>0,pt=_.retroreflectivity>0,Ee=_.iridescence>0,Nt=_.sheen>0,ze=_.transmission>0,qe=nt&&!!_.anisotropyMap,D=G&&!!_.clearcoatMap,w=G&&!!_.clearcoatNormalMap,Y=G&&!!_.clearcoatRoughnessMap,fe=At&&!!_.diffuseRoughnessMap,re=Ee&&!!_.iridescenceMap,ye=Ee&&!!_.iridescenceThicknessMap,Te=Nt&&!!_.sheenColorMap,ne=Nt&&!!_.sheenRoughnessMap,ie=!!_.specularMap,Me=!!_.specularColorMap,k=!!_.specularIntensityMap,se=ze&&!!_.transmissionMap,ee=ze&&!!_.thicknessMap,Se=!!_.gradientMap,xe=!!_.alphaMap,ve=_.alphaTest>0,ke=!!_.alphaHash,je=!!_.extensions,pe=gi;_.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(pe=i.toneMapping);let He=J?U.isCompressedCubeTexture?U.image[0].mipmaps:U.mipmaps:null,Ke={shaderID:H,shaderType:_.type,shaderName:_.name,vertexShader:le,fragmentShader:W,defines:_.defines,customVertexShaderID:te,customFragmentShaderID:K,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:F,batching:tt,batchingColor:tt&&I._colorsTexture!==null,instancing:_e,instancingColor:_e&&I.instanceColor!==null,instancingMorph:_e&&I.morphTexture!==null,outputColorSpace:q===null?i.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:it.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Ne,matcap:ue,envMap:he,envMapMode:he&&U.mapping,envMapPMREM:J,envMapMaxLod:J?He.length-1:null,envMapSize:J?He[0].width:null,aoMap:oe,lightMap:ce,bumpMap:ge,normalMap:me,displacementMap:We,emissiveMap:Ue,normalMapObjectSpace:me&&_.normalMapType===Od,normalMapTangentSpace:me&&_.normalMapType===sa,packedNormalMap:me&&_.normalMapType===sa&&Hy(_.normalMap.format),metalnessMap:Je,roughnessMap:Be,anisotropy:nt,anisotropyMap:qe,clearcoat:G,clearcoatMap:D,clearcoatNormalMap:w,clearcoatRoughnessMap:Y,diffuseRoughness:At,diffuseRoughnessMap:fe,dispersion:Ze,retroreflection:pt,iridescence:Ee,iridescenceMap:re,iridescenceThicknessMap:ye,sheen:Nt,sheenColorMap:Te,sheenRoughnessMap:ne,specularMap:ie,specularColorMap:Me,specularIntensityMap:k,transmission:ze,transmissionMap:se,thicknessMap:ee,gradientMap:Se,opaque:_.transparent===!1&&_.blending===Fr&&_.alphaToCoverage===!1,alphaMap:xe,alphaTest:ve,alphaHash:ke,combine:_.combine,mapUv:Ne&&d(_.map.channel),aoMapUv:oe&&d(_.aoMap.channel),lightMapUv:ce&&d(_.lightMap.channel),bumpMapUv:ge&&d(_.bumpMap.channel),normalMapUv:me&&d(_.normalMap.channel),displacementMapUv:We&&d(_.displacementMap.channel),emissiveMapUv:Ue&&d(_.emissiveMap.channel),metalnessMapUv:Je&&d(_.metalnessMap.channel),roughnessMapUv:Be&&d(_.roughnessMap.channel),anisotropyMapUv:qe&&d(_.anisotropyMap.channel),clearcoatMapUv:D&&d(_.clearcoatMap.channel),clearcoatNormalMapUv:w&&d(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y&&d(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:fe&&d(_.diffuseRoughnessMap.channel),iridescenceMapUv:re&&d(_.iridescenceMap.channel),iridescenceThicknessMapUv:ye&&d(_.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&d(_.sheenColorMap.channel),sheenRoughnessMapUv:ne&&d(_.sheenRoughnessMap.channel),specularMapUv:ie&&d(_.specularMap.channel),specularColorMapUv:Me&&d(_.specularColorMap.channel),specularIntensityMapUv:k&&d(_.specularIntensityMap.channel),transmissionMapUv:se&&d(_.transmissionMap.channel),thicknessMapUv:ee&&d(_.thicknessMap.channel),alphaMapUv:xe&&d(_.alphaMap.channel),vertexTangents:!!A.attributes.tangent&&(me||nt),vertexNormals:!!A.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!A.attributes.color&&A.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!A.attributes.uv&&(Ne||xe),fog:!!B,useFog:_.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||A.attributes.normal===void 0&&me===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ae,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:A.attributes.position!==void 0,morphTargets:A.morphAttributes.position!==void 0,morphNormals:A.morphAttributes.normal!==void 0,morphColors:A.morphAttributes.color!==void 0,morphTargetsCount:X,morphTextureStride:Q,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:L.filter(Ae=>Ae.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:pe,decodeVideoTexture:Ne&&_.map.isVideoTexture===!0&&it.getTransfer(_.map.colorSpace)===mt,decodeVideoTextureEmissive:Ue&&_.emissiveMap.isVideoTexture===!0&&it.getTransfer(_.emissiveMap.colorSpace)===mt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===jt,flipSided:_.side===sn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:je&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(je&&_.extensions.multiDraw===!0||tt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Ke.vertexUv1s=c.has(1),Ke.vertexUv2s=c.has(2),Ke.vertexUv3s=c.has(3),c.clear(),Ke}function x(_){let S=[];if(_.shaderID?S.push(_.shaderID):(S.push(_.customVertexShaderID),S.push(_.customFragmentShaderID)),_.defines!==void 0)for(let C in _.defines)S.push(C),S.push(_.defines[C]);return _.isRawShaderMaterial===!1&&(p(S,_),g(S,_),S.push(i.outputColorSpace)),S.push(_.customProgramCacheKey),S.join()}function p(_,S){_.push(S.precision),_.push(S.outputColorSpace),_.push(S.envMapMode),_.push(S.envMapPMREM),_.push(S.envMapMaxLod),_.push(S.envMapSize),_.push(S.mapUv),_.push(S.alphaMapUv),_.push(S.lightMapUv),_.push(S.aoMapUv),_.push(S.bumpMapUv),_.push(S.normalMapUv),_.push(S.displacementMapUv),_.push(S.emissiveMapUv),_.push(S.metalnessMapUv),_.push(S.roughnessMapUv),_.push(S.anisotropyMapUv),_.push(S.clearcoatMapUv),_.push(S.clearcoatNormalMapUv),_.push(S.clearcoatRoughnessMapUv),_.push(S.diffuseRoughnessMapUv),_.push(S.iridescenceMapUv),_.push(S.iridescenceThicknessMapUv),_.push(S.sheenColorMapUv),_.push(S.sheenRoughnessMapUv),_.push(S.specularMapUv),_.push(S.specularColorMapUv),_.push(S.specularIntensityMapUv),_.push(S.transmissionMapUv),_.push(S.thicknessMapUv),_.push(S.combine),_.push(S.fogExp2),_.push(S.sizeAttenuation),_.push(S.morphTargetsCount),_.push(S.numSunLights),_.push(S.numDirLights),_.push(S.numPointLights),_.push(S.numSpotLights),_.push(S.numSpotLightMaps),_.push(S.numHemiLights),_.push(S.numRectAreaLights),_.push(S.numSunLightShadows),_.push(S.numDirLightShadows),_.push(S.numPointLightShadows),_.push(S.numSpotLightShadows),_.push(S.numSpotLightShadowsWithMaps),_.push(S.numLightProbes),_.push(S.numLightProbeGrids),_.push(S.shadowMapType),_.push(S.toneMapping),_.push(S.numClippingPlanes),_.push(S.numClipIntersection),_.push(S.depthPacking)}function g(_,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function y(_){let S=u[_.type],C;if(S){let T=_i[S];C=ep.clone(T.uniforms)}else C=_.uniforms;return C}function v(_,S){let C=h.get(S);return C!==void 0?++C.usedTimes:(C=new By(i,S,_,s),l.push(C),h.set(S,C)),C}function M(_){if(--_.usedTimes===0){let S=l.indexOf(_);l[S]=l[l.length-1],l.pop(),h.delete(_.cacheKey),_.destroy()}}function b(_){a.remove(_)}function E(){a.dispose()}return{getParameters:m,getProgramCacheKey:x,getUniforms:y,acquireProgram:v,releaseProgram:M,releaseShaderCache:b,programs:l,dispose:E}}function Gy(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Vy(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function vp(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Mp(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function a(u,d,m,x,p,g){let y=i[e];return y===void 0?(y={id:u.id,object:u,geometry:d,material:m,materialVariant:o(u),groupOrder:x,renderOrder:u.renderOrder,z:p,group:g},i[e]=y):(y.id=u.id,y.object=u,y.geometry=d,y.material=m,y.materialVariant=o(u),y.groupOrder=x,y.renderOrder=u.renderOrder,y.z=p,y.group=g),e++,y}function c(u,d,m,x,p,g,y){y.reversedDepth===!0&&(p=-p);let v=a(u,d,m,x,p,g);m.transmission>0?n.push(v):m.transparent===!0?s.push(v):t.push(v)}function l(u,d,m,x,p,g){let y=a(u,d,m,x,p,g);m.transmission>0?n.unshift(y):m.transparent===!0?s.unshift(y):t.unshift(y)}function h(u,d){t.length>1&&t.sort(u||Vy),n.length>1&&n.sort(d||vp),s.length>1&&s.sort(d||vp)}function f(){for(let u=e,d=i.length;u<d;u++){let m=i[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:f,sort:h}}function Wy(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Mp,i.set(n,[o])):s>=r.length?(o=new Mp,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Xy(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new O,color:new Ie};break;case"SpotLight":t={position:new O,direction:new O,color:new Ie,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new Ie,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new Ie,groundColor:new Ie};break;case"RectAreaLight":t={color:new Ie,position:new O,halfWidth:new O,halfHeight:new O};break}return i[e.id]=t,t}}}function qy(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var $y=0;function Yy(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Zy(i){let e=new Xy,t=qy(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new O);let s=new O,r=new Ge,o=new Ge;function a(l){let h=0,f=0,u=0;for(let L=0;L<9;L++)n.probe[L].set(0,0,0);let d=0,m=0,x=0,p=0,g=0,y=0,v=0,M=0,b=0,E=0,_=0,S=0,C=0,T=0;l.sort(Yy);for(let L=0,B=l.length;L<B;L++){let A=l[L],N=A.color,P=A.intensity,U=A.distance,H=null;if(A.shadow&&A.shadow.map&&(A.shadow.map.texture.format===hs?H=A.shadow.map.texture:H=A.shadow.map.depthTexture||A.shadow.map.texture),A.isAmbientLight)h+=N.r*P,f+=N.g*P,u+=N.b*P;else if(A.isLightProbe){for(let F=0;F<9;F++)n.probe[F].addScaledVector(A.sh.coefficients[F],P);T++}else if(A.isSunLight){let F=e.get(A);if(F.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let V=A.shadow,X=t.get(A);X.shadowIntensity=V.intensity,X.shadowBias=V.bias,X.shadowNormalBias=V.normalBias,X.shadowRadius=V.radius,X.shadowMapSize.copy(V.mapSize).multiply(V.getFrameExtents()),n.sunShadow[m]=X,n.sunShadowMap[m]=H;let Q=V.getViewportCount();for(let le=0;le<Q;le++)n.sunShadowMatrix[x+le]=V.getMatrix(le),n.sunShadowCascade[x+le]=V._cascadeData[le];x+=Q,m++}n.sun[d]=F,d++}else if(A.isDirectionalLight){let F=e.get(A);if(F.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let V=A.shadow,X=t.get(A);X.shadowIntensity=V.intensity,X.shadowBias=V.bias,X.shadowNormalBias=V.normalBias,X.shadowRadius=V.radius,X.shadowMapSize=V.mapSize,n.directionalShadow[p]=X,n.directionalShadowMap[p]=H,n.directionalShadowMatrix[p]=A.shadow.matrix,b++}n.directional[p]=F,p++}else if(A.isSpotLight){let F=e.get(A);F.position.setFromMatrixPosition(A.matrixWorld),F.color.copy(N).multiplyScalar(P),F.distance=U,F.coneCos=Math.cos(A.angle),F.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),F.decay=A.decay,n.spot[y]=F;let V=A.shadow;if(A.map&&(n.spotLightMap[S]=A.map,S++,V.updateMatrices(A),A.castShadow&&C++),n.spotLightMatrix[y]=V.matrix,A.castShadow){let X=t.get(A);X.shadowIntensity=V.intensity,X.shadowBias=V.bias,X.shadowNormalBias=V.normalBias,X.shadowRadius=V.radius,X.shadowMapSize=V.mapSize,n.spotShadow[y]=X,n.spotShadowMap[y]=H,_++}y++}else if(A.isRectAreaLight){let F=e.get(A);F.color.copy(N).multiplyScalar(P),F.halfWidth.set(A.width*.5,0,0),F.halfHeight.set(0,A.height*.5,0),n.rectArea[v]=F,v++}else if(A.isPointLight){let F=e.get(A);if(F.color.copy(A.color).multiplyScalar(A.intensity),F.distance=A.distance,F.decay=A.decay,A.castShadow){let V=A.shadow,X=t.get(A);X.shadowIntensity=V.intensity,X.shadowBias=V.bias,X.shadowNormalBias=V.normalBias,X.shadowRadius=V.radius,X.shadowMapSize=V.mapSize,X.shadowCameraNear=V.camera.near,X.shadowCameraFar=V.camera.far,n.pointShadow[g]=X,n.pointShadowMap[g]=H,n.pointShadowMatrix[g]=A.shadow.matrix,E++}n.point[g]=F,g++}else if(A.isHemisphereLight){let F=e.get(A);F.skyColor.copy(A.color).multiplyScalar(P),F.groundColor.copy(A.groundColor).multiplyScalar(P),n.hemi[M]=F,M++}}v>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Re.LTC_FLOAT_1,n.rectAreaLTC2=Re.LTC_FLOAT_2):(n.rectAreaLTC1=Re.LTC_HALF_1,n.rectAreaLTC2=Re.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let I=n.hash;(I.sunLength!==d||I.directionalLength!==p||I.pointLength!==g||I.spotLength!==y||I.rectAreaLength!==v||I.hemiLength!==M||I.numSunShadows!==m||I.numDirectionalShadows!==b||I.numPointShadows!==E||I.numSpotShadows!==_||I.numSpotMaps!==S||I.numLightProbes!==T)&&(n.sun.length=d,n.directional.length=p,n.spot.length=y,n.rectArea.length=v,n.point.length=g,n.hemi.length=M,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.directionalShadowMatrix.length=b,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+S-C,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=T,I.sunLength=d,I.directionalLength=p,I.pointLength=g,I.spotLength=y,I.rectAreaLength=v,I.hemiLength=M,I.numSunShadows=m,I.numDirectionalShadows=b,I.numPointShadows=E,I.numSpotShadows=_,I.numSpotMaps=S,I.numLightProbes=T,n.version=$y++)}function c(l,h){let f=0,u=0,d=0,m=0,x=0,p=0,g=h.matrixWorldInverse;for(let y=0,v=l.length;y<v;y++){let M=l[y];if(M.isSunLight){let b=n.sun[f];b.direction.setFromMatrixPosition(M.matrixWorld),b.direction.transformDirection(g),f++}else if(M.isDirectionalLight){let b=n.directional[u];b.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(g),u++}else if(M.isSpotLight){let b=n.spot[m];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(g),b.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(g),m++}else if(M.isRectAreaLight){let b=n.rectArea[x];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(g),o.identity(),r.copy(M.matrixWorld),r.premultiply(g),o.extractRotation(r),b.halfWidth.set(M.width*.5,0,0),b.halfHeight.set(0,M.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),x++}else if(M.isPointLight){let b=n.point[d];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(g),d++}else if(M.isHemisphereLight){let b=n.hemi[p];b.direction.setFromMatrixPosition(M.matrixWorld),b.direction.transformDirection(g),p++}}}return{setup:a,setupView:c,state:n}}function Sp(i){let e=new Zy(i),t=[],n=[],s=[];function r(f){h.camera=f,t.length=0,n.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):t.push(f)}function a(f){n.push(f)}function c(){e.setup(t),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function l(f){e.setupView(t,f)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function Ky(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Sp(i),e.set(s,[a])):r>=o.length?(a=new Sp(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Jy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,jy=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Qy=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],ev=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],bp=new Ge,ra=new O,au=new O;function tv(i,e,t){let n=new as,s=new de,r=new de,o=new _t,a=new xc,c=new _c,l={},h=t.maxTextureSize,f={[mi]:sn,[sn]:mi,[jt]:jt},u=new Wn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new de},radius:{value:4}},vertexShader:Jy,fragmentShader:jy}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let m=new ht;m.setAttribute("position",new zt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Qe(m,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ks;let g=this.type;this.render=function(E,_,S){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||E.length===0)return;this.type===dd&&(Oe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ks);let C=i.getRenderTarget(),T=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),L=i.state;L.setBlending(Hs),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let B=g!==this.type;B&&_.traverse(function(A){A.material&&(Array.isArray(A.material)?A.material.forEach(N=>N.needsUpdate=!0):A.material.needsUpdate=!0)});for(let A=0,N=E.length;A<N;A++){let P=E[A],U=P.shadow;if(U===void 0){Oe("WebGLShadowMap:",P,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);let H=U.getFrameExtents();s.multiply(H),r.copy(U.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/H.x),s.x=r.x*H.x,U.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/H.y),s.y=r.y*H.y,U.mapSize.y=r.y));let F=i.state.buffers.depth.getReversed();if(U.camera._reversedDepth=F,U.map===null||B===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===Ur){if(P.isPointLight){Oe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new Nn(s.x,s.y,{format:hs,type:si,minFilter:Mt,magFilter:Mt,generateMipmaps:!1}),U.map.texture.name=P.name+".shadowMap",U.map.depthTexture=new Bi(s.x,s.y,On),U.map.depthTexture.name=P.name+".shadowMapDepth",U.map.depthTexture.format=Fi,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=Bt,U.map.depthTexture.magFilter=Bt}else P.isPointLight?(U.map=new aa(s.x),U.map.depthTexture=new Ro(s.x,ii)):(U.map=new Nn(s.x,s.y),U.map.depthTexture=new Bi(s.x,s.y,ii)),U.map.depthTexture.name=P.name+".shadowMap",U.map.depthTexture.format=Fi,this.type===ks?(U.map.depthTexture.compareFunction=F?Gh:zh,U.map.depthTexture.minFilter=Mt,U.map.depthTexture.magFilter=Mt):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=Bt,U.map.depthTexture.magFilter=Bt);U.camera.updateProjectionMatrix()}U.map.isWebGLCubeRenderTarget!==!0&&(U.map.width!==s.x||U.map.height!==s.y)&&U.map.setSize(s.x,s.y);let V=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();P.isPointLight!==!0&&U.updateMatrices(P,S);let X=(U.camera.layers.mask&4294967294)!==0?U.camera.layers:S.layers;for(let Q=0;Q<V;Q++){let le=U.getCamera(Q);if(P.isPointLight){let W=U.camera,te=U.matrix,K=P.distance||W.far;K!==W.far&&(W.far=K,W.updateProjectionMatrix()),ra.setFromMatrixPosition(P.matrixWorld),W.position.copy(ra),au.copy(W.position),au.add(Qy[Q]),W.up.copy(ev[Q]),W.lookAt(au),W.updateMatrixWorld(),te.makeTranslation(-ra.x,-ra.y,-ra.z),bp.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),U._frustum.setFromProjectionMatrix(bp,W.coordinateSystem,W.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)i.setRenderTarget(U.map,Q),i.clear();else{Q===0&&(i.setRenderTarget(U.map),i.clear());let W=U.getViewport(Q);o.set(r.x*W.x,r.y*W.y,r.x*W.z,r.y*W.w),L.viewport(o)}n=U.getFrustum(Q),M(_,S,le,P,X,this.type)}U.isPointLightShadow!==!0&&this.type===Ur&&y(U,S),U.needsUpdate=!1}g=this.type,p.needsUpdate=!1,i.setRenderTarget(C,T,I)};function y(E,_){let S=e.update(x);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null?E.mapPass=new Nn(s.x,s.y,{format:hs,type:si}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),u.uniforms.shadow_pass.value=E.map.depthTexture,u.uniforms.resolution.value.set(E.map.width,E.map.height),u.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(_,null,S,u,x,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(_,null,S,d,x,null)}function v(E,_,S,C){let T=null,I=S.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(I!==void 0)T=I;else if(T=S.isPointLight===!0?c:a,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let L=T.uuid,B=_.uuid,A=l[L];A===void 0&&(A={},l[L]=A);let N=A[B];N===void 0&&(N=T.clone(),A[B]=N,_.addEventListener("dispose",b)),T=N}if(T.visible=_.visible,T.wireframe=_.wireframe,C===Ur?T.side=_.shadowSide!==null?_.shadowSide:_.side:T.side=_.shadowSide!==null?_.shadowSide:f[_.side],T.alphaMap=_.alphaMap,T.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,T.map=_.map,T.clipShadows=_.clipShadows,T.clippingPlanes=_.clippingPlanes,T.clipIntersection=_.clipIntersection,T.displacementMap=_.displacementMap,T.displacementScale=_.displacementScale,T.displacementBias=_.displacementBias,T.wireframeLinewidth=_.wireframeLinewidth,T.linewidth=_.linewidth,S.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let L=i.properties.get(T);L.light=S}return T}function M(E,_,S,C,T,I){if(E.visible===!1)return;if(E.layers.test(T)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&I===Ur)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,E.matrixWorld);let A=e.update(E),N=E.material;if(Array.isArray(N)){let P=A.groups;for(let U=0,H=P.length;U<H;U++){let F=P[U],V=N[F.materialIndex];if(V&&V.visible){let X=v(E,V,C,I);E.onBeforeShadow(i,E,_,S,A,X,F),i.renderBufferDirect(S,null,A,X,E,F),E.onAfterShadow(i,E,_,S,A,X,F)}}}else if(N.visible){let P=v(E,N,C,I);E.onBeforeShadow(i,E,_,S,A,P,null),i.renderBufferDirect(S,null,A,P,E,null),E.onAfterShadow(i,E,_,S,A,P,null)}}let B=E.children;for(let A=0,N=B.length;A<N;A++)M(B[A],_,S,C,T,I)}function b(E){E.target.removeEventListener("dispose",b);for(let S in l){let C=l[S],T=E.target.uuid;T in C&&(C[T].dispose(),delete C[T])}}}function nv(i,e){function t(){let k=!1,se=new _t,ee=null,Se=new _t(0,0,0,0);return{setMask:function(xe){ee!==xe&&!k&&(i.colorMask(xe,xe,xe,xe),ee=xe)},setLocked:function(xe){k=xe},setClear:function(xe,ve,ke,je,pe){pe===!0&&(xe*=je,ve*=je,ke*=je),se.set(xe,ve,ke,je),Se.equals(se)===!1&&(i.clearColor(xe,ve,ke,je),Se.copy(se))},reset:function(){k=!1,ee=null,Se.set(-1,0,0,0)}}}function n(){let k=!1,se=!1,ee=null,Se=null,xe=null;return{setReversed:function(ve){if(se!==ve){let ke=e.get("EXT_clip_control");ve?ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.ZERO_TO_ONE_EXT):ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.NEGATIVE_ONE_TO_ONE_EXT),se=ve;let je=xe;xe=null,this.setClear(je)}},getReversed:function(){return se},setTest:function(ve){ve?ae(i.DEPTH_TEST):_e(i.DEPTH_TEST)},setMask:function(ve){ee!==ve&&!k&&(i.depthMask(ve),ee=ve)},setFunc:function(ve){if(se&&(ve=$d[ve]),Se!==ve){switch(ve){case Ja:i.depthFunc(i.NEVER);break;case ja:i.depthFunc(i.ALWAYS);break;case Qa:i.depthFunc(i.LESS);break;case _r:i.depthFunc(i.LEQUAL);break;case ec:i.depthFunc(i.EQUAL);break;case tc:i.depthFunc(i.GEQUAL);break;case nc:i.depthFunc(i.GREATER);break;case ic:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Se=ve}},setLocked:function(ve){k=ve},setClear:function(ve){xe!==ve&&(xe=ve,se&&(ve=1-ve),i.clearDepth(ve))},reset:function(){k=!1,ee=null,Se=null,xe=null,se=!1}}}function s(){let k=!1,se=null,ee=null,Se=null,xe=null,ve=null,ke=null,je=null,pe=null;return{setTest:function(He){k||(He?ae(i.STENCIL_TEST):_e(i.STENCIL_TEST))},setMask:function(He){se!==He&&!k&&(i.stencilMask(He),se=He)},setFunc:function(He,Ke,Ae){(ee!==He||Se!==Ke||xe!==Ae)&&(i.stencilFunc(He,Ke,Ae),ee=He,Se=Ke,xe=Ae)},setOp:function(He,Ke,Ae){(ve!==He||ke!==Ke||je!==Ae)&&(i.stencilOp(He,Ke,Ae),ve=He,ke=Ke,je=Ae)},setLocked:function(He){k=He},setClear:function(He){pe!==He&&(i.clearStencil(He),pe=He)},reset:function(){k=!1,se=null,ee=null,Se=null,xe=null,ve=null,ke=null,je=null,pe=null}}}let r=new t,o=new n,a=new s,c={},l=new WeakMap,h={},f={},u={},d=new WeakMap,m=[],x=null,p=!1,g=null,y=null,v=null,M=null,b=null,E=null,_=null,S=new Ie(0,0,0),C=0,T=!1,I=null,L=null,B=null,A=null,N=null,P=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,H=0,F=i.getParameter(i.VERSION);F.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(F)[1]),U=H>=1):F.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),U=H>=2);let V=null,X={},Q=i.getParameter(i.SCISSOR_BOX),le=i.getParameter(i.VIEWPORT),W=new _t().fromArray(Q),te=new _t().fromArray(le);function K(k,se,ee,Se){let xe=new Uint8Array(4),ve=i.createTexture();i.bindTexture(k,ve),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ke=0;ke<ee;ke++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(se,0,i.RGBA,1,1,Se,0,i.RGBA,i.UNSIGNED_BYTE,xe):i.texImage2D(se+ke,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,xe);return ve}let q={};q[i.TEXTURE_2D]=K(i.TEXTURE_2D,i.TEXTURE_2D,1),q[i.TEXTURE_CUBE_MAP]=K(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),q[i.TEXTURE_2D_ARRAY]=K(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),q[i.TEXTURE_3D]=K(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ae(i.DEPTH_TEST),o.setFunc(_r),ge(!1),me(Sh),ae(i.CULL_FACE),oe(Hs);function ae(k){h[k]!==!0&&(i.enable(k),h[k]=!0)}function _e(k){h[k]!==!1&&(i.disable(k),h[k]=!1)}function tt(k,se){return u[k]!==se?(i.bindFramebuffer(k,se),u[k]=se,k===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=se),k===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=se),!0):!1}function Ne(k,se){let ee=m,Se=!1;if(k){ee=d.get(se),ee===void 0&&(ee=[],d.set(se,ee));let xe=k.textures;if(ee.length!==xe.length||ee[0]!==i.COLOR_ATTACHMENT0){for(let ve=0,ke=xe.length;ve<ke;ve++)ee[ve]=i.COLOR_ATTACHMENT0+ve;ee.length=xe.length,Se=!0}}else ee[0]!==i.BACK&&(ee[0]=i.BACK,Se=!0);Se&&i.drawBuffers(ee)}function ue(k){return x!==k?(i.useProgram(k),x=k,!0):!1}let he={[Gs]:i.FUNC_ADD,[md]:i.FUNC_SUBTRACT,[gd]:i.FUNC_REVERSE_SUBTRACT};he[xd]=i.MIN,he[_d]=i.MAX;let J={[yd]:i.ZERO,[vd]:i.ONE,[Md]:i.SRC_COLOR,[Th]:i.SRC_ALPHA,[Ad]:i.SRC_ALPHA_SATURATE,[Td]:i.DST_COLOR,[bd]:i.DST_ALPHA,[Sd]:i.ONE_MINUS_SRC_COLOR,[wh]:i.ONE_MINUS_SRC_ALPHA,[wd]:i.ONE_MINUS_DST_COLOR,[Ed]:i.ONE_MINUS_DST_ALPHA,[Rd]:i.CONSTANT_COLOR,[Cd]:i.ONE_MINUS_CONSTANT_COLOR,[Id]:i.CONSTANT_ALPHA,[Pd]:i.ONE_MINUS_CONSTANT_ALPHA};function oe(k,se,ee,Se,xe,ve,ke,je,pe,He){if(k===Hs){p===!0&&(_e(i.BLEND),p=!1);return}if(p===!1&&(ae(i.BLEND),p=!0),k!==pd){if(k!==g||He!==T){if((y!==Gs||b!==Gs)&&(i.blendEquation(i.FUNC_ADD),y=Gs,b=Gs),He)switch(k){case Fr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case zs:i.blendFunc(i.ONE,i.ONE);break;case bh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Eh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Xe("WebGLState: Invalid blending: ",k);break}else switch(k){case Fr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case zs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case bh:Xe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Eh:Xe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Xe("WebGLState: Invalid blending: ",k);break}v=null,M=null,E=null,_=null,S.set(0,0,0),C=0,g=k,T=He}return}xe=xe||se,ve=ve||ee,ke=ke||Se,(se!==y||xe!==b)&&(i.blendEquationSeparate(he[se],he[xe]),y=se,b=xe),(ee!==v||Se!==M||ve!==E||ke!==_)&&(i.blendFuncSeparate(J[ee],J[Se],J[ve],J[ke]),v=ee,M=Se,E=ve,_=ke),(je.equals(S)===!1||pe!==C)&&(i.blendColor(je.r,je.g,je.b,pe),S.copy(je),C=pe),g=k,T=!1}function ce(k,se){k.side===jt?_e(i.CULL_FACE):ae(i.CULL_FACE);let ee=k.side===sn;se&&(ee=!ee),ge(ee),k.blending===Fr&&k.transparent===!1?oe(Hs):oe(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),r.setMask(k.colorWrite);let Se=k.stencilWrite;a.setTest(Se),Se&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),Ue(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?ae(i.SAMPLE_ALPHA_TO_COVERAGE):_e(i.SAMPLE_ALPHA_TO_COVERAGE)}function ge(k){I!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),I=k)}function me(k){k!==ud?(ae(i.CULL_FACE),k!==L&&(k===Sh?i.cullFace(i.BACK):k===fd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):_e(i.CULL_FACE),L=k}function We(k){k!==B&&(U&&i.lineWidth(k),B=k)}function Ue(k,se,ee){k?(ae(i.POLYGON_OFFSET_FILL),(A!==se||N!==ee)&&(A=se,N=ee,o.getReversed()&&(se=-se,ee=-ee),i.polygonOffset(se,ee))):_e(i.POLYGON_OFFSET_FILL)}function Je(k){k?ae(i.SCISSOR_TEST):_e(i.SCISSOR_TEST)}function Be(k){k===void 0&&(k=i.TEXTURE0+P-1),V!==k&&(i.activeTexture(k),V=k)}function nt(k,se,ee){ee===void 0&&(V===null?ee=i.TEXTURE0+P-1:ee=V);let Se=X[ee];Se===void 0&&(Se={type:void 0,texture:void 0},X[ee]=Se),(Se.type!==k||Se.texture!==se)&&(V!==ee&&(i.activeTexture(ee),V=ee),i.bindTexture(k,se||q[k]),Se.type=k,Se.texture=se)}function G(){let k=X[V];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function At(){try{i.compressedTexImage2D(...arguments)}catch(k){Xe("WebGLState:",k)}}function Ze(){try{i.compressedTexImage3D(...arguments)}catch(k){Xe("WebGLState:",k)}}function pt(){try{i.texSubImage2D(...arguments)}catch(k){Xe("WebGLState:",k)}}function Ee(){try{i.texSubImage3D(...arguments)}catch(k){Xe("WebGLState:",k)}}function Nt(){try{i.compressedTexSubImage2D(...arguments)}catch(k){Xe("WebGLState:",k)}}function ze(){try{i.compressedTexSubImage3D(...arguments)}catch(k){Xe("WebGLState:",k)}}function qe(){try{i.texStorage2D(...arguments)}catch(k){Xe("WebGLState:",k)}}function D(){try{i.texStorage3D(...arguments)}catch(k){Xe("WebGLState:",k)}}function w(){try{i.texImage2D(...arguments)}catch(k){Xe("WebGLState:",k)}}function Y(){try{i.texImage3D(...arguments)}catch(k){Xe("WebGLState:",k)}}function fe(k){return f[k]!==void 0?f[k]:i.getParameter(k)}function re(k,se){f[k]!==se&&(i.pixelStorei(k,se),f[k]=se)}function ye(k){W.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),W.copy(k))}function Te(k){te.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),te.copy(k))}function ne(k,se){let ee=l.get(se);ee===void 0&&(ee=new WeakMap,l.set(se,ee));let Se=ee.get(k);Se===void 0&&(Se=i.getUniformBlockIndex(se,k.name),i.uniformBlockBinding(se,Se,Se),ee.set(k,Se))}function ie(k,se,ee){let xe=l.get(se).get(k);c[xe]!==ee&&(i.bindBufferBase(i.UNIFORM_BUFFER,xe,ee),c[xe]=ee)}function Me(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},V=null,X={},u={},c={},d=new WeakMap,m=[],x=null,p=!1,g=null,y=null,v=null,M=null,b=null,E=null,_=null,S=new Ie(0,0,0),C=0,T=!1,I=null,L=null,B=null,A=null,N=null,W.set(0,0,i.canvas.width,i.canvas.height),te.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ae,disable:_e,bindFramebuffer:tt,drawBuffers:Ne,useProgram:ue,setBlending:oe,setMaterial:ce,setFlipSided:ge,setCullFace:me,setLineWidth:We,setPolygonOffset:Ue,setScissorTest:Je,activeTexture:Be,bindTexture:nt,unbindTexture:G,compressedTexImage2D:At,compressedTexImage3D:Ze,texImage2D:w,texImage3D:Y,pixelStorei:re,getParameter:fe,updateUBOMapping:ne,uniformBlockBinding:ie,texStorage2D:qe,texStorage3D:D,texSubImage2D:pt,texSubImage3D:Ee,compressedTexSubImage2D:Nt,compressedTexSubImage3D:ze,scissor:ye,viewport:Te,reset:Me}}function iv(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new de,h=new WeakMap,f=new Set,u,d=new WeakMap,m=new Set,x=new FinalizationRegistry(D=>m.delete(D)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(D,w){return p?new OffscreenCanvas(D,w):Mr("canvas")}function y(D,w,Y){let fe=1,re=qe(D);if((re.width>Y||re.height>Y)&&(fe=Y/Math.max(re.width,re.height)),fe<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let ye=Math.floor(fe*re.width),Te=Math.floor(fe*re.height);u===void 0&&(u=g(ye,Te));let ne=w?g(ye,Te):u;return ne.width=ye,ne.height=Te,ne.getContext("2d").drawImage(D,0,0,ye,Te),Oe("WebGLRenderer: Texture has been resized from ("+re.width+"x"+re.height+") to ("+ye+"x"+Te+")."),ne}else return"data"in D&&Oe("WebGLRenderer: Image in DataTexture is too big ("+re.width+"x"+re.height+")."),D;return D}function v(D){return D.generateMipmaps}function M(D){i.generateMipmap(D)}function b(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(D,w,Y,fe,re,ye=!1){if(D!==null){if(i[D]!==void 0)return i[D];Oe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let Te;fe&&(Te=e.get("EXT_texture_norm16"),Te||Oe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ne=w;if(w===i.RED&&(Y===i.FLOAT&&(ne=i.R32F),Y===i.HALF_FLOAT&&(ne=i.R16F),Y===i.UNSIGNED_BYTE&&(ne=i.R8),Y===i.UNSIGNED_SHORT&&Te&&(ne=Te.R16_EXT),Y===i.SHORT&&Te&&(ne=Te.R16_SNORM_EXT)),w===i.RED_INTEGER&&(Y===i.UNSIGNED_BYTE&&(ne=i.R8UI),Y===i.UNSIGNED_SHORT&&(ne=i.R16UI),Y===i.UNSIGNED_INT&&(ne=i.R32UI),Y===i.BYTE&&(ne=i.R8I),Y===i.SHORT&&(ne=i.R16I),Y===i.INT&&(ne=i.R32I)),w===i.RG&&(Y===i.FLOAT&&(ne=i.RG32F),Y===i.HALF_FLOAT&&(ne=i.RG16F),Y===i.UNSIGNED_BYTE&&(ne=i.RG8),Y===i.UNSIGNED_SHORT&&Te&&(ne=Te.RG16_EXT),Y===i.SHORT&&Te&&(ne=Te.RG16_SNORM_EXT)),w===i.RG_INTEGER&&(Y===i.UNSIGNED_BYTE&&(ne=i.RG8UI),Y===i.UNSIGNED_SHORT&&(ne=i.RG16UI),Y===i.UNSIGNED_INT&&(ne=i.RG32UI),Y===i.BYTE&&(ne=i.RG8I),Y===i.SHORT&&(ne=i.RG16I),Y===i.INT&&(ne=i.RG32I)),w===i.RGB_INTEGER&&(Y===i.UNSIGNED_BYTE&&(ne=i.RGB8UI),Y===i.UNSIGNED_SHORT&&(ne=i.RGB16UI),Y===i.UNSIGNED_INT&&(ne=i.RGB32UI),Y===i.BYTE&&(ne=i.RGB8I),Y===i.SHORT&&(ne=i.RGB16I),Y===i.INT&&(ne=i.RGB32I)),w===i.RGBA_INTEGER&&(Y===i.UNSIGNED_BYTE&&(ne=i.RGBA8UI),Y===i.UNSIGNED_SHORT&&(ne=i.RGBA16UI),Y===i.UNSIGNED_INT&&(ne=i.RGBA32UI),Y===i.BYTE&&(ne=i.RGBA8I),Y===i.SHORT&&(ne=i.RGBA16I),Y===i.INT&&(ne=i.RGBA32I)),w===i.RGB&&(Y===i.UNSIGNED_SHORT&&Te&&(ne=Te.RGB16_EXT),Y===i.SHORT&&Te&&(ne=Te.RGB16_SNORM_EXT),Y===i.UNSIGNED_INT_5_9_9_9_REV&&(ne=i.RGB9_E5),Y===i.UNSIGNED_INT_10F_11F_11F_REV&&(ne=i.R11F_G11F_B10F)),w===i.RGBA){let ie=ye?go:it.getTransfer(re);Y===i.FLOAT&&(ne=i.RGBA32F),Y===i.HALF_FLOAT&&(ne=i.RGBA16F),Y===i.UNSIGNED_BYTE&&(ne=ie===mt?i.SRGB8_ALPHA8:i.RGBA8),Y===i.UNSIGNED_SHORT&&Te&&(ne=Te.RGBA16_EXT),Y===i.SHORT&&Te&&(ne=Te.RGBA16_SNORM_EXT),Y===i.UNSIGNED_SHORT_4_4_4_4&&(ne=i.RGBA4),Y===i.UNSIGNED_SHORT_5_5_5_1&&(ne=i.RGB5_A1)}return(ne===i.R16F||ne===i.R32F||ne===i.RG16F||ne===i.RG32F||ne===i.RGBA16F||ne===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ne}function _(D,w){let Y;return D?w===null||w===ii||w===Xs?Y=i.DEPTH24_STENCIL8:w===On?Y=i.DEPTH32F_STENCIL8:w===kr&&(Y=i.DEPTH24_STENCIL8,Oe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===ii||w===Xs?Y=i.DEPTH_COMPONENT24:w===On?Y=i.DEPTH_COMPONENT32F:w===kr&&(Y=i.DEPTH_COMPONENT16),Y}function S(D,w){return v(D)===!0||D.isFramebufferTexture&&D.minFilter!==Bt&&D.minFilter!==Mt?Math.log2(Math.max(w.width,w.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?w.mipmaps.length:1}function C(D){let w=new WeakRef(D);n.get(D).__ref=w,m.add(w),x.register(D,w,w)}function T(D){let w=n.get(D).__ref;w!==void 0&&(m.delete(w),x.unregister(w))}function I(D){B(D.target)}function L(D){A(D.target)}function B(D){D.removeEventListener("dispose",I),T(D),P(D),D.isVideoTexture&&h.delete(D),D.isHTMLTexture&&f.delete(D)}function A(D){D.removeEventListener("dispose",L),T(D),H(D)}function N(){for(let D of m){let w=D.deref();w!==void 0&&(w.isRenderTarget===!0?A(w):B(w))}m.clear(),f.clear()}function P(D){let w=n.get(D);if(w.__webglInit===void 0)return;let Y=D.source,fe=d.get(Y);if(fe){let re=fe[w.__cacheKey];re.usedTimes--,re.usedTimes===0&&U(D),Object.keys(fe).length===0&&d.delete(Y)}n.remove(D)}function U(D){let w=n.get(D);i.deleteTexture(w.__webglTexture);let Y=D.source,fe=d.get(Y);delete fe[w.__cacheKey],o.memory.textures--}function H(D){let w=n.get(D);w.__depthDisposeCallback&&w.__depthDisposeCallback();let Y=D.depthTexture;if(Y&&Y.renderTarget===D&&B(Y),D.isWebGLCubeRenderTarget)for(let re=0;re<6;re++){if(Array.isArray(w.__webglFramebuffer[re]))for(let ye=0;ye<w.__webglFramebuffer[re].length;ye++)i.deleteFramebuffer(w.__webglFramebuffer[re][ye]);else i.deleteFramebuffer(w.__webglFramebuffer[re]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[re])}else{if(Array.isArray(w.__webglFramebuffer))for(let re=0;re<w.__webglFramebuffer.length;re++)i.deleteFramebuffer(w.__webglFramebuffer[re]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let re=0;re<w.__webglColorRenderbuffer.length;re++)w.__webglColorRenderbuffer[re]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[re]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let fe=D.textures;for(let re=0,ye=fe.length;re<ye;re++){let Te=n.get(fe[re]);Te.__webglTexture&&(i.deleteTexture(Te.__webglTexture),o.memory.textures--),n.remove(fe[re])}n.remove(D)}let F=0;function V(){F=0}function X(){return F}function Q(D){F=D}function le(){let D=F;return D>=s.maxTextures&&Oe("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+s.maxTextures),F+=1,D}function W(D){let w=[];return w.push(D.wrapS),w.push(D.wrapT),w.push(D.wrapR||0),w.push(D.magFilter),w.push(D.minFilter),w.push(D.anisotropy),w.push(D.internalFormat),w.push(D.format),w.push(D.type),w.push(D.generateMipmaps),w.push(D.mipmapsAutoUpdate),w.push(D.premultiplyAlpha),w.push(D.flipY),w.push(D.unpackAlignment),w.push(D.colorSpace),w.join()}function te(D,w){let Y=n.get(D);if(D.isVideoTexture&&Nt(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&Y.__version!==D.version){let fe=D.image;if(fe===null)Oe("WebGLRenderer: Texture marked for update but no image data found.");else if(fe.complete===!1)Oe("WebGLRenderer: Texture marked for update but image is incomplete");else{ce(Y,D,w);return}}else D.isExternalTexture&&(Y.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,Y.__webglTexture,i.TEXTURE0+w)}function K(D,w){let Y=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&Y.__version!==D.version){ce(Y,D,w);return}else D.isExternalTexture&&(Y.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,Y.__webglTexture,i.TEXTURE0+w)}function q(D,w){let Y=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&Y.__version!==D.version){ce(Y,D,w);return}t.bindTexture(i.TEXTURE_3D,Y.__webglTexture,i.TEXTURE0+w)}function ae(D,w){let Y=n.get(D);if(D.version>0&&Y.__version!==D.version){ge(Y,D,w);return}t.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture,i.TEXTURE0+w)}let _e={[wn]:i.REPEAT,[Gn]:i.CLAMP_TO_EDGE,[yr]:i.MIRRORED_REPEAT},tt={[Bt]:i.NEAREST,[Pc]:i.NEAREST_MIPMAP_NEAREST,[Ws]:i.NEAREST_MIPMAP_LINEAR,[Mt]:i.LINEAR,[Br]:i.LINEAR_MIPMAP_NEAREST,[Wt]:i.LINEAR_MIPMAP_LINEAR},Ne={[kd]:i.NEVER,[Vh]:i.ALWAYS,[Hd]:i.LESS,[zh]:i.LEQUAL,[zd]:i.EQUAL,[Gh]:i.GEQUAL,[Gd]:i.GREATER,[Vd]:i.NOTEQUAL};function ue(D,w){if(w.type===On&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===Mt||w.magFilter===Br||w.magFilter===Ws||w.magFilter===Wt||w.minFilter===Mt||w.minFilter===Br||w.minFilter===Ws||w.minFilter===Wt)&&Oe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(D,i.TEXTURE_WRAP_S,_e[w.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,_e[w.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,_e[w.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,tt[w.magFilter]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,tt[w.minFilter]),w.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,Ne[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Bt||w.minFilter!==Ws&&w.minFilter!==Wt||w.type===On&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let Y=e.get("EXT_texture_filter_anisotropic");i.texParameterf(D,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function he(D,w){let Y=!1;D.__webglInit===void 0&&(D.__webglInit=!0,w.addEventListener("dispose",I),C(w));let fe=w.source,re=d.get(fe);re===void 0&&(re={},d.set(fe,re));let ye=W(w);if(ye!==D.__cacheKey){re[ye]===void 0&&(re[ye]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),re[ye].usedTimes++;let Te=re[D.__cacheKey];Te!==void 0&&(re[D.__cacheKey].usedTimes--,Te.usedTimes===0&&U(w)),D.__cacheKey=ye,D.__webglTexture=re[ye].texture}return Y}function J(D,w,Y){return Math.floor(Math.floor(D/Y)/w)}function oe(D,w,Y,fe){let ye=D.updateRanges;if(ye.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,Y,fe,w.data);else{ye.sort((k,se)=>k.start-se.start);let Te=0;for(let k=1;k<ye.length;k++){let se=ye[Te],ee=ye[k],Se=se.start+se.count,xe=J(ee.start,w.width,4),ve=J(se.start,w.width,4);ee.start<=Se+1&&xe===ve&&J(ee.start+ee.count-1,w.width,4)===xe?se.count=Math.max(se.count,ee.start+ee.count-se.start):(++Te,ye[Te]=ee)}ye.length=Te+1;let ne=t.getParameter(i.UNPACK_ROW_LENGTH),ie=t.getParameter(i.UNPACK_SKIP_PIXELS),Me=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let k=0,se=ye.length;k<se;k++){let ee=ye[k],Se=Math.floor(ee.start/4),xe=Math.ceil(ee.count/4),ve=Se%w.width,ke=Math.floor(Se/w.width),je=xe,pe=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,ve),t.pixelStorei(i.UNPACK_SKIP_ROWS,ke),t.texSubImage2D(i.TEXTURE_2D,0,ve,ke,je,pe,Y,fe,w.data)}D.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ne),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ie),t.pixelStorei(i.UNPACK_SKIP_ROWS,Me)}}function ce(D,w,Y){let fe=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(fe=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(fe=i.TEXTURE_3D);let re=he(D,w),ye=w.source;t.bindTexture(fe,D.__webglTexture,i.TEXTURE0+Y);let Te=n.get(ye);if(ye.version!==Te.__version||re===!0){if(t.activeTexture(i.TEXTURE0+Y),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let pe=it.getPrimaries(it.workingColorSpace),He=w.colorSpace===qi?null:it.getPrimaries(w.colorSpace),Ke=w.colorSpace===qi||pe===He?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ke)}t.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment);let ie=y(w.image,!1,s.maxTextureSize);ie=ze(w,ie);let Me=r.convert(w.format,w.colorSpace),k=r.convert(w.type),se=E(w.internalFormat,Me,k,w.normalized,w.colorSpace,w.isVideoTexture);ue(fe,w);let ee,Se=w.mipmaps,xe=w.isVideoTexture!==!0,ve=Te.__version===void 0||re===!0,ke=ye.dataReady,je=S(w,ie);if(w.isDepthTexture)se=_(w.format===Xi,w.type),ve&&(xe?t.texStorage2D(i.TEXTURE_2D,1,se,ie.width,ie.height):t.texImage2D(i.TEXTURE_2D,0,se,ie.width,ie.height,0,Me,k,null));else if(w.isDataTexture)if(Se.length>0){xe&&ve&&t.texStorage2D(i.TEXTURE_2D,je,se,Se[0].width,Se[0].height);for(let pe=0,He=Se.length;pe<He;pe++)ee=Se[pe],xe?ke&&t.texSubImage2D(i.TEXTURE_2D,pe,0,0,ee.width,ee.height,Me,k,ee.data):t.texImage2D(i.TEXTURE_2D,pe,se,ee.width,ee.height,0,Me,k,ee.data);w.generateMipmaps=!1}else xe?(ve&&t.texStorage2D(i.TEXTURE_2D,je,se,ie.width,ie.height),ke&&oe(w,ie,Me,k)):t.texImage2D(i.TEXTURE_2D,0,se,ie.width,ie.height,0,Me,k,ie.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){xe&&ve&&t.texStorage3D(i.TEXTURE_2D_ARRAY,je,se,Se[0].width,Se[0].height,ie.depth);for(let pe=0,He=Se.length;pe<He;pe++)if(ee=Se[pe],w.format!==Xn)if(Me!==null)if(xe){if(ke)if(w.layerUpdates.size>0){let Ke=eu(ee.width,ee.height,w.format,w.type);for(let Ae of w.layerUpdates){let xt=ee.data.subarray(Ae*Ke/ee.data.BYTES_PER_ELEMENT,(Ae+1)*Ke/ee.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pe,0,0,Ae,ee.width,ee.height,1,Me,xt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pe,0,0,0,ee.width,ee.height,ie.depth,Me,ee.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,pe,se,ee.width,ee.height,ie.depth,0,ee.data,0,0);else Oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else xe?ke&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,pe,0,0,0,ee.width,ee.height,ie.depth,Me,k,ee.data):t.texImage3D(i.TEXTURE_2D_ARRAY,pe,se,ee.width,ee.height,ie.depth,0,Me,k,ee.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{xe&&ve&&t.texStorage2D(i.TEXTURE_2D,je,se,Se[0].width,Se[0].height);for(let pe=0,He=Se.length;pe<He;pe++)ee=Se[pe],w.format!==Xn?Me!==null?xe?ke&&t.compressedTexSubImage2D(i.TEXTURE_2D,pe,0,0,ee.width,ee.height,Me,ee.data):t.compressedTexImage2D(i.TEXTURE_2D,pe,se,ee.width,ee.height,0,ee.data):Oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):xe?ke&&t.texSubImage2D(i.TEXTURE_2D,pe,0,0,ee.width,ee.height,Me,k,ee.data):t.texImage2D(i.TEXTURE_2D,pe,se,ee.width,ee.height,0,Me,k,ee.data)}else if(w.isDataArrayTexture)if(xe){if(ve&&t.texStorage3D(i.TEXTURE_2D_ARRAY,je,se,ie.width,ie.height,ie.depth),ke)if(w.layerUpdates.size>0){let pe=eu(ie.width,ie.height,w.format,w.type);for(let He of w.layerUpdates){let Ke=ie.data.subarray(He*pe/ie.data.BYTES_PER_ELEMENT,(He+1)*pe/ie.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,He,ie.width,ie.height,1,Me,k,Ke)}w.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,Me,k,ie.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,se,ie.width,ie.height,ie.depth,0,Me,k,ie.data);else if(w.isData3DTexture)xe?(ve&&t.texStorage3D(i.TEXTURE_3D,je,se,ie.width,ie.height,ie.depth),ke&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,Me,k,ie.data)):t.texImage3D(i.TEXTURE_3D,0,se,ie.width,ie.height,ie.depth,0,Me,k,ie.data);else if(w.isFramebufferTexture){if(ve)if(xe)t.texStorage2D(i.TEXTURE_2D,je,se,ie.width,ie.height);else{let pe=ie.width,He=ie.height;for(let Ke=0;Ke<je;Ke++)t.texImage2D(i.TEXTURE_2D,Ke,se,pe,He,0,Me,k,null),pe>>=1,He>>=1}}else if(w.isHTMLTexture){if("texElementImage2D"in i){let pe=i.canvas;if(pe.hasAttribute("layoutsubtree")||pe.setAttribute("layoutsubtree","true"),ie.parentNode!==pe){pe.appendChild(ie),f.add(w),pe.onpaint=He=>{let Ke=He.changedElements;for(let Ae of f)Ke.includes(Ae.image)&&(Ae.needsUpdate=!0)},pe.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,ie);else{let Ke=i.RGBA,Ae=i.RGBA,xt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Ke,Ae,xt,ie)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Se.length>0){if(xe&&ve){let pe=qe(Se[0]);t.texStorage2D(i.TEXTURE_2D,je,se,pe.width,pe.height)}for(let pe=0,He=Se.length;pe<He;pe++)ee=Se[pe],xe?ke&&t.texSubImage2D(i.TEXTURE_2D,pe,0,0,Me,k,ee):t.texImage2D(i.TEXTURE_2D,pe,se,Me,k,ee);w.generateMipmaps=!1}else if(xe){if(ve){let pe=qe(ie);t.texStorage2D(i.TEXTURE_2D,je,se,pe.width,pe.height)}ke&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Me,k,ie)}else t.texImage2D(i.TEXTURE_2D,0,se,Me,k,ie);v(w)&&w.mipmapsAutoUpdate===!0&&M(fe),Te.__version=ye.version,w.onUpdate&&w.onUpdate(w)}D.__version=w.version}function ge(D,w,Y){if(w.image.length!==6)return;let fe=he(D,w),re=w.source;t.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+Y);let ye=n.get(re);if(re.version!==ye.__version||fe===!0){t.activeTexture(i.TEXTURE0+Y);let Te=it.getPrimaries(it.workingColorSpace),ne=w.colorSpace===qi?null:it.getPrimaries(w.colorSpace),ie=w.colorSpace===qi||Te===ne?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie);let Me=w.isCompressedTexture||w.image[0].isCompressedTexture,k=w.image[0]&&w.image[0].isDataTexture,se=[];for(let Ae=0;Ae<6;Ae++)!Me&&!k?se[Ae]=y(w.image[Ae],!0,s.maxCubemapSize):se[Ae]=k?w.image[Ae].image:w.image[Ae],se[Ae]=ze(w,se[Ae]);let ee=se[0],Se=r.convert(w.format,w.colorSpace),xe=r.convert(w.type),ve=E(w.internalFormat,Se,xe,w.normalized,w.colorSpace),ke=w.isVideoTexture!==!0,je=ye.__version===void 0||fe===!0,pe=re.dataReady,He=S(w,ee);ue(i.TEXTURE_CUBE_MAP,w);let Ke;if(w.isDepthTexture){if(ve=_(w.format===Xi,w.type),je)if(ke)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,ve,ee.width,ee.height);else for(let Ae=0;Ae<6;Ae++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,ve,ee.width,ee.height,0,Se,xe,null)}else if(Me){ke&&je&&t.texStorage2D(i.TEXTURE_CUBE_MAP,He,ve,ee.width,ee.height);for(let Ae=0;Ae<6;Ae++){Ke=se[Ae].mipmaps;for(let xt=0;xt<Ke.length;xt++){let Yt=Ke[xt];w.format!==Xn?Se!==null?ke?pe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,xt,0,0,Yt.width,Yt.height,Se,Yt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,xt,ve,Yt.width,Yt.height,0,Yt.data):Oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ke?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,xt,0,0,Yt.width,Yt.height,Se,xe,Yt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,xt,ve,Yt.width,Yt.height,0,Se,xe,Yt.data)}}}else{if(Ke=w.mipmaps,ke&&je){Ke.length>0&&He++;let Ae=qe(se[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,He,ve,Ae.width,Ae.height)}for(let Ae=0;Ae<6;Ae++)if(k){ke?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,se[Ae].width,se[Ae].height,Se,xe,se[Ae].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,ve,se[Ae].width,se[Ae].height,0,Se,xe,se[Ae].data);for(let xt=0;xt<Ke.length;xt++){let Ji=Ke[xt].image[Ae].image;ke?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,xt+1,0,0,Ji.width,Ji.height,Se,xe,Ji.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,xt+1,ve,Ji.width,Ji.height,0,Se,xe,Ji.data)}}else{ke?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,Se,xe,se[Ae]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,ve,Se,xe,se[Ae]);for(let xt=0;xt<Ke.length;xt++){let Yt=Ke[xt];ke?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,xt+1,0,0,Se,xe,Yt.image[Ae]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,xt+1,ve,Se,xe,Yt.image[Ae])}}}v(w)&&w.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),ye.__version=re.version,w.onUpdate&&w.onUpdate(w)}D.__version=w.version}function me(D,w,Y,fe,re,ye){let Te=r.convert(Y.format,Y.colorSpace),ne=r.convert(Y.type),ie=E(Y.internalFormat,Te,ne,Y.normalized,Y.colorSpace),Me=n.get(w),k=n.get(Y);if(k.__renderTarget=w,!Me.__hasExternalTextures){let se=Math.max(1,w.width>>ye),ee=Math.max(1,w.height>>ye);re===i.TEXTURE_3D||re===i.TEXTURE_2D_ARRAY?t.texImage3D(re,ye,ie,se,ee,w.depth,0,Te,ne,null):t.texImage2D(re,ye,ie,se,ee,0,Te,ne,null)}t.bindFramebuffer(i.FRAMEBUFFER,D),Ee(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,fe,re,k.__webglTexture,0,pt(w)):(re===i.TEXTURE_2D||re>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&re<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,fe,re,k.__webglTexture,ye),t.bindFramebuffer(i.FRAMEBUFFER,null)}function We(D,w,Y){if(i.bindRenderbuffer(i.RENDERBUFFER,D),w.depthBuffer){let fe=w.depthTexture,re=fe&&fe.isDepthTexture?fe.type:null,ye=_(w.stencilBuffer,re),Te=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Ee(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pt(w),ye,w.width,w.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,pt(w),ye,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,ye,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Te,i.RENDERBUFFER,D)}else{let fe=w.textures;for(let re=0;re<fe.length;re++){let ye=fe[re],Te=r.convert(ye.format,ye.colorSpace),ne=r.convert(ye.type),ie=E(ye.internalFormat,Te,ne,ye.normalized,ye.colorSpace);Ee(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pt(w),ie,w.width,w.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,pt(w),ie,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,ie,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ue(D,w,Y){let fe=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,D),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let re=n.get(w.depthTexture);re.__renderTarget=w;let ye=fe?w.depthTexture.image[0]:w.depthTexture.image;(!re.__webglTexture||ye.width!==w.width||ye.height!==w.height)&&(ye.width=w.width,ye.height=w.height,w.depthTexture.needsUpdate=!0),fe?ae(w.depthTexture,0):te(w.depthTexture,0);let Te=re.__webglTexture,ne=pt(w),ie=fe?i.TEXTURE_CUBE_MAP_POSITIVE_X+Y:i.TEXTURE_2D,Me=w.depthTexture.format===Xi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===Fi)Ee(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Me,ie,Te,0,ne):i.framebufferTexture2D(i.FRAMEBUFFER,Me,ie,Te,0);else if(w.depthTexture.format===Xi)Ee(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Me,ie,Te,0,ne):i.framebufferTexture2D(i.FRAMEBUFFER,Me,ie,Te,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Je(D){let w=n.get(D),Y=D.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==D.depthTexture){let fe=D.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),fe){let re=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,fe.removeEventListener("dispose",re)};fe.addEventListener("dispose",re),w.__depthDisposeCallback=re}w.__boundDepthTexture=fe}if(D.depthTexture&&!w.__autoAllocateDepthBuffer)if(Y)for(let fe=0;fe<6;fe++)Ue(w.__webglFramebuffer[fe],D,fe);else D.texture.mipmaps.length>0?Ue(w.__webglFramebuffer[0],D,0):Ue(w.__webglFramebuffer,D,0);else if(Y){w.__webglDepthbuffer=[];for(let fe=0;fe<6;fe++)if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[fe]),w.__webglDepthbuffer[fe]===void 0)w.__webglDepthbuffer[fe]=i.createRenderbuffer(),We(w.__webglDepthbuffer[fe],D,!1);else{let re=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ye=w.__webglDepthbuffer[fe];i.bindRenderbuffer(i.RENDERBUFFER,ye),i.framebufferRenderbuffer(i.FRAMEBUFFER,re,i.RENDERBUFFER,ye)}}else if(D.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),We(w.__webglDepthbuffer,D,!1);else{let re=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ye=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ye),i.framebufferRenderbuffer(i.FRAMEBUFFER,re,i.RENDERBUFFER,ye)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Be(D,w,Y){let fe=n.get(D);w!==void 0&&me(fe.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Y!==void 0&&Je(D)}function nt(D){let w=D.texture,Y=n.get(D),fe=n.get(w);D.addEventListener("dispose",L),C(D);let re=D.textures,ye=D.isWebGLCubeRenderTarget===!0,Te=re.length>1;if(Te||(fe.__webglTexture===void 0&&(fe.__webglTexture=i.createTexture()),fe.__version=w.version,o.memory.textures++),ye){Y.__webglFramebuffer=[];for(let ne=0;ne<6;ne++)if(w.mipmaps.length>0){Y.__webglFramebuffer[ne]=[];for(let ie=0;ie<w.mipmaps.length;ie++)Y.__webglFramebuffer[ne][ie]=i.createFramebuffer()}else Y.__webglFramebuffer[ne]=i.createFramebuffer()}else{if(w.mipmaps.length>0){Y.__webglFramebuffer=[];for(let ne=0;ne<w.mipmaps.length;ne++)Y.__webglFramebuffer[ne]=i.createFramebuffer()}else Y.__webglFramebuffer=i.createFramebuffer();if(Te)for(let ne=0,ie=re.length;ne<ie;ne++){let Me=n.get(re[ne]);Me.__webglTexture===void 0&&(Me.__webglTexture=i.createTexture(),o.memory.textures++)}if(D.samples>0&&Ee(D)===!1){Y.__webglMultisampledFramebuffer=i.createFramebuffer(),Y.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let ne=0;ne<re.length;ne++){let ie=re[ne];Y.__webglColorRenderbuffer[ne]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Y.__webglColorRenderbuffer[ne]);let Me=r.convert(ie.format,ie.colorSpace),k=r.convert(ie.type),se=E(ie.internalFormat,Me,k,ie.normalized,ie.colorSpace,D.isXRRenderTarget===!0),ee=pt(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,ee,se,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ne,i.RENDERBUFFER,Y.__webglColorRenderbuffer[ne])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(Y.__webglDepthRenderbuffer=i.createRenderbuffer(),We(Y.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ye){t.bindTexture(i.TEXTURE_CUBE_MAP,fe.__webglTexture),ue(i.TEXTURE_CUBE_MAP,w);for(let ne=0;ne<6;ne++)if(w.mipmaps.length>0)for(let ie=0;ie<w.mipmaps.length;ie++)me(Y.__webglFramebuffer[ne][ie],D,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,ie);else me(Y.__webglFramebuffer[ne],D,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0);v(w)?M(i.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}else if(Te){for(let ne=0,ie=re.length;ne<ie;ne++){let Me=re[ne],k=n.get(Me),se=i.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(se=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(se,k.__webglTexture),ue(se,Me),me(Y.__webglFramebuffer,D,Me,i.COLOR_ATTACHMENT0+ne,se,0),v(Me)&&M(se)}t.unbindTexture()}else{let ne=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(ne=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ne,fe.__webglTexture),ue(ne,w),w.mipmaps.length>0)for(let ie=0;ie<w.mipmaps.length;ie++)me(Y.__webglFramebuffer[ie],D,w,i.COLOR_ATTACHMENT0,ne,ie);else me(Y.__webglFramebuffer,D,w,i.COLOR_ATTACHMENT0,ne,0);v(w)?M(ne):w.mipmaps.length>0&&i.texParameteri(ne,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}D.depthBuffer&&Je(D)}function G(D){let w=D.textures;for(let Y=0,fe=w.length;Y<fe;Y++){let re=w[Y];if(v(re)&&re.mipmapsAutoUpdate===!0){let ye=b(D),Te=n.get(re).__webglTexture;t.bindTexture(ye,Te),M(ye),t.unbindTexture()}}}let At=[];function Ze(D){if(D.samples>0){if(Ee(D)===!1){let w=D.textures,Y=D.width,fe=D.height,re=i.COLOR_BUFFER_BIT,ye=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Te=n.get(D),ne=w.length>1;if(ne)for(let Me=0;Me<w.length;Me++)t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Te.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let Me=0;Me<w.length;Me++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(re|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(re|=i.STENCIL_BUFFER_BIT)),ne){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Te.__webglColorRenderbuffer[Me]);let k=n.get(w[Me]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,k,0)}i.blitFramebuffer(0,0,Y,fe,0,0,Y,fe,re,i.NEAREST),c===!0&&(At.length=0,At.push(i.COLOR_ATTACHMENT0+Me),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&At.push(ye),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,At))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ne)for(let Me=0;Me<w.length;Me++){t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.RENDERBUFFER,Te.__webglColorRenderbuffer[Me]);let k=n.get(w[Me]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.TEXTURE_2D,k,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&c){let w=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function pt(D){return Math.min(s.maxSamples,D.samples)}function Ee(D){let w=n.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Nt(D){let w=o.render.frame;h.get(D)!==w&&(h.set(D,w),D.update())}function ze(D,w){let Y=D.colorSpace,fe=D.format,re=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||Y!==gn&&Y!==qi&&(it.getTransfer(Y)===mt?(fe!==Xn||re!==Cn)&&Oe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Xe("WebGLTextures: Unsupported texture color space:",Y)),w}function qe(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(l.width=D.naturalWidth||D.width,l.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(l.width=D.displayWidth,l.height=D.displayHeight):(l.width=D.width,l.height=D.height),l}this.allocateTextureUnit=le,this.resetTextureUnits=V,this.getTextureUnits=X,this.setTextureUnits=Q,this.setTexture2D=te,this.setTexture2DArray=K,this.setTexture3D=q,this.setTextureCube=ae,this.rebindTextures=Be,this.setupRenderTarget=nt,this.updateRenderTargetMipmap=G,this.updateMultisampleRenderTarget=Ze,this.setupDepthRenderbuffer=Je,this.setupFrameBufferTexture=me,this.useMultisampledRTT=Ee,this.dispose=N}function sv(i,e){function t(n,s=qi){let r,o=it.getTransfer(s);if(n===Cn)return i.UNSIGNED_BYTE;if(n===Dc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Nc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Fh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Oh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Nh)return i.BYTE;if(n===Uh)return i.SHORT;if(n===kr)return i.UNSIGNED_SHORT;if(n===Lc)return i.INT;if(n===ii)return i.UNSIGNED_INT;if(n===On)return i.FLOAT;if(n===si)return i.HALF_FLOAT;if(n===Bh)return i.ALPHA;if(n===kh)return i.RGB;if(n===Xn)return i.RGBA;if(n===Fi)return i.DEPTH_COMPONENT;if(n===Xi)return i.DEPTH_STENCIL;if(n===Hr)return i.RED;if(n===Uc)return i.RED_INTEGER;if(n===hs)return i.RG;if(n===Fc)return i.RG_INTEGER;if(n===Oc)return i.RGBA_INTEGER;if(n===Jo||n===jo||n===Qo||n===ea)if(o===mt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Jo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===jo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Qo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Jo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===jo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Qo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ea)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Bc||n===kc||n===Hc||n===zc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Bc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===kc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Hc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===zc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Gc||n===Vc||n===Wc||n===Xc||n===qc||n===ta||n===$c)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Gc||n===Vc)return o===mt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Wc)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Xc)return r.COMPRESSED_R11_EAC;if(n===qc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ta)return r.COMPRESSED_RG11_EAC;if(n===$c)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Yc||n===Zc||n===Kc||n===Jc||n===jc||n===Qc||n===el||n===tl||n===nl||n===il||n===sl||n===rl||n===ol||n===al)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Yc)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Zc)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Kc)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Jc)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===jc)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Qc)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===el)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===tl)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===nl)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===il)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===sl)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===rl)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ol)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===al)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===cl||n===ll||n===hl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===cl)return o===mt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ll)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===hl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ul||n===fl||n===na||n===dl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===ul)return r.COMPRESSED_RED_RGTC1_EXT;if(n===fl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===na)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===dl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Xs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var rv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ov=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,pu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Co(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Wn({vertexShader:rv,fragmentShader:ov,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Qe(new un(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},mu=class extends ui{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,f=null,u=null,d=null,m=null,x=typeof XRWebGLBinding<"u",p=new pu,g={},y=t.getContextAttributes(),v=null,M=null,b=[],E=[],_=new de,S=null,C=null,T=new Ct;T.viewport=new _t;let I=new Ct;I.viewport=new _t;let L=[T,I],B=new wc,A=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let te=b[W];return te===void 0&&(te=new Er,b[W]=te),te.getTargetRaySpace()},this.getControllerGrip=function(W){let te=b[W];return te===void 0&&(te=new Er,b[W]=te),te.getGripSpace()},this.getHand=function(W){let te=b[W];return te===void 0&&(te=new Er,b[W]=te),te.getHandSpace()};function P(W){let te=E.indexOf(W.inputSource);if(te===-1)return;let K=b[te];K!==void 0&&(K.update(W.inputSource,W.frame,l||o),K.dispatchEvent({type:W.type,data:W.inputSource}))}function U(){s.removeEventListener("select",P),s.removeEventListener("selectstart",P),s.removeEventListener("selectend",P),s.removeEventListener("squeeze",P),s.removeEventListener("squeezestart",P),s.removeEventListener("squeezeend",P),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",H);for(let W=0;W<b.length;W++){let te=E[W];te!==null&&(E[W]=null,b[W].disconnect(te))}A=null,N=null,p.reset();for(let W in g)delete g[W];if(e.setRenderTarget(v),d=null,u=null,f=null,s=null,M=null,le.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(_.width,_.height,!1),C!==null){let W=C.camera;W.fov=C.fov,W.zoom=C.zoom,W.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,n.isPresenting===!0&&Oe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){a=W,n.isPresenting===!0&&Oe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(W){l=W},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(W){if(s=W,s!==null){if(v=e.getRenderTarget(),s.addEventListener("select",P),s.addEventListener("selectstart",P),s.addEventListener("selectend",P),s.addEventListener("squeeze",P),s.addEventListener("squeezestart",P),s.addEventListener("squeezeend",P),s.addEventListener("end",U),s.addEventListener("inputsourceschange",H),y.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let K=null,q=null,ae=null;y.depth&&(ae=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,K=y.stencil?Xi:Fi,q=y.stencil?Xs:ii);let _e={colorFormat:t.RGBA8,depthFormat:ae,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(_e),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),M=new Nn(u.textureWidth,u.textureHeight,{format:Xn,type:Cn,depthTexture:new Bi(u.textureWidth,u.textureHeight,q,void 0,void 0,void 0,void 0,void 0,void 0,K),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let K={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,K),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new Nn(d.framebufferWidth,d.framebufferHeight,{format:Xn,type:Cn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),le.setContext(s),le.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function H(W){for(let te=0;te<W.removed.length;te++){let K=W.removed[te],q=E.indexOf(K);q>=0&&(E[q]=null,b[q].disconnect(K))}for(let te=0;te<W.added.length;te++){let K=W.added[te],q=E.indexOf(K);if(q===-1){for(let _e=0;_e<b.length;_e++)if(_e>=E.length){E.push(K),q=_e;break}else if(E[_e]===null){E[_e]=K,q=_e;break}if(q===-1)break}let ae=b[q];ae&&ae.connect(K)}}function F(W,te){te===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(te.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(s===null)return;let te=W.near,K=W.far;p.texture!==null&&(p.depthNear>0&&(te=p.depthNear),p.depthFar>0&&(K=p.depthFar)),B.near=I.near=T.near=te,B.far=I.far=T.far=K,(A!==B.near||N!==B.far)&&(s.updateRenderState({depthNear:B.near,depthFar:B.far}),A=B.near,N=B.far),B.layers.mask=W.layers.mask|6,T.layers.mask=B.layers.mask&-5,I.layers.mask=B.layers.mask&-3;let q=W.parent,ae=B.cameras;F(B,q);for(let _e=0;_e<ae.length;_e++)F(ae[_e],q);B.projectionMatrix.copy(T.projectionMatrix),B.projectionMatrixInverse.copy(T.projectionMatrixInverse),C===null&&W.isPerspectiveCamera&&(C={camera:W,fov:W.fov,zoom:W.zoom}),V(W,B,q)};function V(W,te,K){K===null?W.matrix.copy(te.matrixWorld):(W.matrix.copy(K.matrixWorld),W.matrix.invert(),W.matrix.multiply(te.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(te.projectionMatrix),W.projectionMatrixInverse.copy(te.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=As*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(u===null&&d===null))return c},this.setFoveation=function(W){c=W,u!==null&&(u.fixedFoveation=W),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=W)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(B)},this.getCameraTexture=function(W){return g[W]};let X=null;function Q(W,te){if(h=te.getViewerPose(l||o),m=te,h!==null){let K=h.views;d!==null&&(e.setRenderTargetFramebuffer(M,d.framebuffer),e.setRenderTarget(M));let q=!1;K.length!==B.cameras.length&&(B.cameras.length=0,q=!0);for(let Ne=0;Ne<K.length;Ne++){let ue=K[Ne],he=null;if(d!==null)he=d.getViewport(ue);else{let oe=f.getViewSubImage(u,ue);he=oe.viewport,Ne===0&&(e.setRenderTargetTextures(M,oe.colorTexture,oe.depthStencilTexture),e.setRenderTarget(M))}let J=L[Ne];J===void 0&&(J=new Ct,J.layers.enable(Ne),J.viewport=new _t,L[Ne]=J),J.matrix.fromArray(ue.transform.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale),J.projectionMatrix.fromArray(ue.projectionMatrix),J.projectionMatrixInverse.copy(J.projectionMatrix).invert(),J.viewport.set(he.x,he.y,he.width,he.height),Ne===0&&(B.matrix.copy(J.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),q===!0&&B.cameras.push(J)}let ae=s.enabledFeatures;if(ae&&ae.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){f=n.getBinding();let Ne=f.getDepthInformation(K[0]);Ne&&Ne.isValid&&Ne.texture&&p.init(Ne,s.renderState)}if(ae&&ae.includes("camera-access")&&x){e.state.unbindTexture(),f=n.getBinding();for(let Ne=0;Ne<K.length;Ne++){let ue=K[Ne].camera;if(ue){let he=g[ue];he||(he=new Co,g[ue]=he);let J=f.getCameraImage(ue);he.sourceTexture=J}}}}for(let K=0;K<b.length;K++){let q=E[K],ae=b[K];q!==null&&ae!==void 0&&ae.update(q,te,l||o)}X&&X(W,te),te.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:te}),m=null}let le=new Ep;le.setAnimationLoop(Q),this.setAnimationLoop=function(W){X=W},this.dispose=function(){}}},av=new Ge,Np=new $e;Np.set(-1,0,0,0,1,0,0,0,1);function cv(i,e){function t(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,Jh(i)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,y,v,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),f(p,g)):g.isMeshPhongMaterial?(r(p,g),h(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),u(p,g),g.isMeshPhysicalMaterial&&d(p,g,M)):g.isMeshMatcapMaterial?(r(p,g),m(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),x(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(o(p,g),g.isLineDashedMaterial&&a(p,g)):g.isPointsMaterial?c(p,g,y,v):g.isSpriteMaterial?l(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,t(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===sn&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,t(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===sn&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,t(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,t(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let y=e.get(g),v=y.envMap,M=y.envMapRotation;v&&(p.envMap.value=v,p.envMapRotation.value.setFromMatrix4(av.makeRotationFromEuler(M)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Np),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,p.aoMapTransform))}function o(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform))}function a(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function c(p,g,y,v){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*y,p.scale.value=v*.5,g.map&&(p.map.value=g.map,t(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function l(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function f(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function u(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function d(p,g,y){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===sn&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function x(p,g){let y=e.get(g).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function lv(i,e,t,n){let s={},r={};function o(y,v){let M=v.program;n.uniformBlockBinding(y,M,s[y.id])}function a(y,v){let M=s[y.id];M===void 0&&(m(y),M=c(y),s[y.id]=M,y.addEventListener("dispose",p));let b=v.program;n.updateUBOMapping(y,b);let E=e.render.frame;r[y.id]!==E&&(l(y),r[y.id]=E)}function c(y){let v=i.createBuffer(),M=y.__size,b=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,M,b),i.bindBuffer(i.UNIFORM_BUFFER,null),v}function l(y){let v=s[y.id],M=y.uniforms,b=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let E=0,_=M.length;E<_;E++){let S=M[E];if(Array.isArray(S))for(let C=0,T=S.length;C<T;C++)h(S[C],E,C,b);else h(S,E,0,b)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(y,v,M,b){if(u(y,v,M,b)===!0){let E=y.__offset,_=y.value;if(Array.isArray(_)){let S=0;for(let C=0;C<_.length;C++){let T=_[C],I=x(T,!0);f(T,y.__data,S),S+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else f(_,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,E,y.__data)}}function f(y,v,M){typeof y=="number"||typeof y=="boolean"?v[M]=y:y.isMatrix3?(v[M]=y.elements[0],v[M+1]=y.elements[1],v[M+2]=y.elements[2],v[M+3]=0,v[M+4]=y.elements[3],v[M+5]=y.elements[4],v[M+6]=y.elements[5],v[M+7]=0,v[M+8]=y.elements[6],v[M+9]=y.elements[7],v[M+10]=y.elements[8],v[M+11]=0):ArrayBuffer.isView(y)?v.set(y.subarray(0,v.length-M),M):y.toArray(v,M)}function u(y,v,M,b){let E=y.value,_=v+"_"+M;if(Array.isArray(E)){b[_]===void 0&&(b[_]=[]);let S=b[_],C=!1;for(let T=0;T<E.length;T++)d(E[T],S,T)===!0&&(C=!0);return C}return d(E,b,_)}function d(y,v,M){if(v[M]===void 0)return typeof y=="number"||typeof y=="boolean"?v[M]=y:ArrayBuffer.isView(y)?v[M]=y.slice():v[M]=y.clone(),!0;{let b=v[M];if(typeof y=="number"||typeof y=="boolean"){if(b!==y)return v[M]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(b.equals(y)===!1)return b.copy(y),!0}}return!1}function m(y){let v=y.uniforms,M=0,b=16;for(let _=0,S=v.length;_<S;_++){let C=Array.isArray(v[_])?v[_]:[v[_]];for(let T=0,I=C.length;T<I;T++){let L=C[T],B=Array.isArray(L.value)?L.value:[L.value],A=Array.isArray(v[_])||Array.isArray(L.value),N=M;for(let U=0,H=B.length;U<H;U++){let F=B[U],V=x(F,A),X=M%b,Q=X%V.boundary,le=X+Q;M+=Q,le!==0&&b-le<V.storage&&(M+=b-le),U===0&&(N=M),M+=V.storage}let P=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new P((M-N)/Float32Array.BYTES_PER_ELEMENT),L.__offset=N}}let E=M%b;return E>0&&(M+=b-E),y.__size=M,y.__cache={},this}function x(y,v){let M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=16,M.storage=48):y.isMatrix4?(M.boundary=16,M.storage=64):y.isTexture?Oe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(M.boundary=16,M.storage=y.byteLength):Oe("WebGLRenderer: Unsupported uniform value type.",y),v===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function p(y){let v=y.target;v.removeEventListener("dispose",p),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function g(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:o,update:a,dispose:g}}var hv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),xi=null;function uv(){return xi===null&&(xi=new An(hv,16,16,hs,si),xi.name="DFG_LUT",xi.minFilter=Mt,xi.magFilter=Mt,xi.wrapS=Gn,xi.wrapT=Gn,xi.generateMipmaps=!1,xi.needsUpdate=!0),xi}var _l=class{constructor(e={}){let{canvas:t=Wd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=Cn}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let x=d,p=new Set([Oc,Fc,Uc]),g=new Set([Cn,ii,kr,Xs,Dc,Nc]),y=new Uint32Array(4),v=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]},b=null,E=null,_=[],S=[],C=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=gi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,I=!1,L=null,B=null,A=null,N=null;this._outputColorSpace=ct;let P=0,U=0,H=null,F=-1,V=null,X=new _t,Q=new _t,le=null,W=new Ie(0),te=0,K=t.width,q=t.height,ae=1,_e=null,tt=null,Ne=new _t(0,0,K,q),ue=new _t(0,0,K,q),he=!1,J=new as,oe=new ac,ce=!1,ge=!1,me=new Ge,We=new O,Ue=new _t,Je={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Be=!1;function nt(){return H===null?ae:1}let G=n;function At(R,z){return t.getContext(R,z)}let Ze,pt,Ee,Nt,ze,qe,D,w,Y,fe,re,ye,Te,ne,ie,Me,k,se,ee,Se,xe,ve,ke;try{let R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",He,!1),t.addEventListener("webglcontextrestored",Ke,!1),t.addEventListener("webglcontextcreationerror",Ae,!1),G===null){let z="webgl2";if(G=At(z,R),G===null)throw At(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}je()}catch(R){throw t.removeEventListener("webglcontextlost",He,!1),t.removeEventListener("webglcontextrestored",Ke,!1),t.removeEventListener("webglcontextcreationerror",Ae,!1),Xe("WebGLRenderer: "+R.message),R}function je(){Ze=new S_(G),Ze.init(),xe=new sv(G,Ze),pt=new u_(G,Ze,e,xe),Ee=new nv(G,Ze),pt.reversedDepthBuffer&&u&&Ee.buffers.depth.setReversed(!0),B=G.createFramebuffer(),A=G.createFramebuffer(),N=G.createFramebuffer(),Nt=new T_(G),ze=new Gy,qe=new iv(G,Ze,Ee,ze,pt,xe,Nt),D=new M_(T),w=new Ag(G),ve=new l_(G,w),Y=new b_(G,w,Nt,ve),fe=new A_(G,Y,w,ve,Nt),se=new w_(G,pt,qe),ie=new f_(ze),re=new zy(T,D,Ze,pt,ve,ie),ye=new cv(T,ze),Te=new Wy,ne=new Ky(Ze),k=new c_(T,D,Ee,fe,m,c),Me=new tv(T,fe,pt),ke=new lv(G,Nt,pt,Ee),ee=new h_(G,Ze,Nt),Se=new E_(G,Ze,Nt),Nt.programs=re.programs,T.capabilities=pt,T.extensions=Ze,T.properties=ze,T.renderLists=Te,T.shadowMap=Me,T.state=Ee,T.info=Nt}x!==Cn&&(C=new C_(x,t.width,t.height,a,s,r));let pe=new mu(T,G);this.xr=pe,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let R=Ze.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=Ze.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return ae},this.setPixelRatio=function(R){R!==void 0&&(ae=R,this.setSize(K,q,!1))},this.getSize=function(R){return R.set(K,q)},this.setSize=function(R,z,j=!0){if(pe.isPresenting){Oe("WebGLRenderer: Can't change size while VR device is presenting.");return}K=R,q=z,t.width=Math.floor(R*ae),t.height=Math.floor(z*ae),j===!0&&(t.style.width=R+"px",t.style.height=z+"px"),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,R,z)},this.getDrawingBufferSize=function(R){return R.set(K*ae,q*ae).floor()},this.setDrawingBufferSize=function(R,z,j){K=R,q=z,ae=j,t.width=Math.floor(R*j),t.height=Math.floor(z*j),this.setViewport(0,0,R,z)},this.setEffects=function(R){if(x===Cn){Xe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let z=0;z<R.length;z++)if(R[z].isOutputPass===!0){Oe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(X)},this.getViewport=function(R){return R.copy(Ne)},this.setViewport=function(R,z,j,$){R.isVector4?Ne.set(R.x,R.y,R.z,R.w):Ne.set(R,z,j,$),Ee.viewport(X.copy(Ne).multiplyScalar(nt()).round())},this.getScissor=function(R){return R.copy(ue)},this.setScissor=function(R,z,j,$){R.isVector4?ue.set(R.x,R.y,R.z,R.w):ue.set(R,z,j,$),Ee.scissor(Q.copy(ue).multiplyScalar(nt()).round())},this.getScissorTest=function(){return he},this.setScissorTest=function(R){Ee.setScissorTest(he=R)},this.setOpaqueSort=function(R){_e=R},this.setTransparentSort=function(R){tt=R},this.getClearColor=function(R){return R.copy(k.getClearColor())},this.setClearColor=function(){k.setClearColor(...arguments)},this.getClearAlpha=function(){return k.getClearAlpha()},this.setClearAlpha=function(){k.setClearAlpha(...arguments)},this.clear=function(R=!0,z=!0,j=!0){let $=0;if(R){let Z=!1;if(H!==null){let we=H.texture.format;Z=p.has(we)}if(Z){let we=H.texture.type,Pe=g.has(we),be=k.getClearColor(),Ce=k.getClearAlpha(),Fe=be.r,Ye=be.g,ot=be.b;Pe?(y[0]=Fe,y[1]=Ye,y[2]=ot,y[3]=Ce,G.clearBufferuiv(G.COLOR,0,y)):(v[0]=Fe,v[1]=Ye,v[2]=ot,v[3]=Ce,G.clearBufferiv(G.COLOR,0,v))}else $|=G.COLOR_BUFFER_BIT}z&&($|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),j&&($|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),$!==0&&G.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),L=R},this.dispose=function(){t.removeEventListener("webglcontextlost",He,!1),t.removeEventListener("webglcontextrestored",Ke,!1),t.removeEventListener("webglcontextcreationerror",Ae,!1),k.dispose(),Te.dispose(),ne.dispose(),qe.dispose(),ze.dispose(),D.dispose(),fe.dispose(),Y.dispose(),ve.dispose(),ke.dispose(),re.dispose(),pe.dispose(),pe.removeEventListener("sessionstart",af),pe.removeEventListener("sessionend",cf),gs.stop()};function He(R){R.preventDefault(),xo("WebGLRenderer: Context Lost."),I=!0}function Ke(){xo("WebGLRenderer: Context Restored."),I=!1;let R=Nt.autoReset,z=Me.enabled,j=Me.autoUpdate,$=Me.needsUpdate,Z=Me.type;je(),Nt.autoReset=R,Me.enabled=z,Me.autoUpdate=j,Me.needsUpdate=$,Me.type=Z}function Ae(R){Xe("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function xt(R){let z=R.target;z.removeEventListener("dispose",xt),Yt(z)}function Yt(R){Ji(R),ze.remove(R)}function Ji(R){let z=ze.get(R).programs;z!==void 0&&(z.forEach(function(j){re.releaseProgram(j)}),R.isShaderMaterial&&re.releaseShaderCache(R))}this.renderBufferDirect=function(R,z,j,$,Z,we){z===null&&(z=Je);let Pe=Z.isMesh&&Z.matrixWorld.determinantAffine()<0,be=Zm(R,z,j,$,Z);Ee.setMaterial($,Pe);let Ce=j.index,Fe=1;if($.wireframe===!0){if(Ce=Y.getWireframeAttribute(j),Ce===void 0)return;Fe=2}let Ye=j.drawRange,ot=j.attributes.position,Le=Ye.start*Fe,at=(Ye.start+Ye.count)*Fe;we!==null&&(Le=Math.max(Le,we.start*Fe),at=Math.min(at,(we.start+we.count)*Fe)),Ce!==null?(Le=Math.max(Le,0),at=Math.min(at,Ce.count)):ot!=null&&(Le=Math.max(Le,0),at=Math.min(at,ot.count));let kt=at-Le;if(kt<0||kt===1/0)return;ve.setup(Z,$,be,j,Ce);let Et,yt=ee;if(Ce!==null&&(Et=w.get(Ce),yt=Se,yt.setIndex(Et)),Z.isMesh)$.wireframe===!0?(Ee.setLineWidth($.wireframeLinewidth*nt()),yt.setMode(G.LINES)):yt.setMode(G.TRIANGLES);else if(Z.isLine){let rn=$.linewidth;rn===void 0&&(rn=1),Ee.setLineWidth(rn*nt()),Z.isLineSegments?yt.setMode(G.LINES):Z.isLineLoop?yt.setMode(G.LINE_LOOP):yt.setMode(G.LINE_STRIP)}else Z.isPoints?yt.setMode(G.POINTS):Z.isSprite&&yt.setMode(G.TRIANGLES);if(Z.isBatchedMesh)if(Ze.get("WEBGL_multi_draw"))yt.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let rn=Z._multiDrawStarts,De=Z._multiDrawCounts,pn=Z._multiDrawCount,ut=Ce?w.get(Ce).bytesPerElement:1,xs=ze.get($).currentProgram.getUniforms();for(let on=0;on<pn;on++)xs.setValue(G,"_gl_DrawID",on),yt.render(rn[on]/ut,De[on])}else if(Z.isInstancedMesh)yt.renderInstances(Le,kt,Z.count);else if(j.isInstancedBufferGeometry){let rn=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,De=Math.min(j.instanceCount,rn);yt.renderInstances(Le,kt,De)}else yt.render(Le,kt)};function of(R,z,j,$){L!==null&&R.isNodeMaterial&&L.setObject($,R),ce===!0&&ie.setState(R,j,!1),R.transparent===!0&&R.side===jt&&R.forceSinglePass===!1?(R.side=sn,R.needsUpdate=!0,Jr(R,z,$),R.side=mi,R.needsUpdate=!0,Jr(R,z,$),R.side=jt):Jr(R,z,$)}this.compile=function(R,z,j=null){j===null&&(j=R),L!==null&&L.renderStart(R,z,j),E=ne.get(j),E.init(z),S.push(E),j.traverseVisible(function(Z){Z.isLight&&Z.layers.test(z.layers)&&(E.pushLight(Z),Z.castShadow&&E.pushShadow(Z))}),R!==j&&R.traverseVisible(function(Z){Z.isLight&&Z.layers.test(z.layers)&&(E.pushLight(Z),Z.castShadow&&E.pushShadow(Z))}),E.setupLights(),L!==null&&L.updateLights(E.state.lightsArray),ge=this.localClippingEnabled,ce=ie.init(this.clippingPlanes,ge),ce===!0&&ie.setGlobalState(this.clippingPlanes,z),L!==null&&Me.render(E.state.shadowsArray,j,z);let $=new Set;return R.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let we=Z.material;if(we)if(Array.isArray(we))for(let Pe=0;Pe<we.length;Pe++){let be=we[Pe];of(be,j,z,Z),$.add(be)}else of(we,j,z,Z),$.add(we)}),E=S.pop(),L!==null&&L.renderEnd(),$},this.compileAsync=function(R,z,j=null){let $=this.compile(R,z,j);return new Promise(Z=>{function we(){if($.forEach(function(Pe){let Ce=ze.get(Pe).currentProgram;(Ce===void 0||Ce.isReady())&&$.delete(Pe)}),$.size===0){Z(R);return}setTimeout(we,10)}Ze.get("KHR_parallel_shader_compile")!==null?we():setTimeout(we,10)})};let Il=null;function $m(R){Il&&Il(R)}function af(){gs.stop()}function cf(){gs.start()}let gs=new Ep;gs.setAnimationLoop($m),typeof self<"u"&&gs.setContext(self),this.setAnimationLoop=function(R){Il=R,pe.setAnimationLoop(R),R===null?gs.stop():gs.start()},pe.addEventListener("sessionstart",af),pe.addEventListener("sessionend",cf),this.render=function(R,z){if(z!==void 0&&z.isCamera!==!0){Xe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;L!==null&&L.renderStart(R,z);let j=pe.enabled===!0&&pe.isPresenting===!0,$=C!==null&&(H===null||j)&&C.begin(T,H);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),pe.enabled===!0&&pe.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(pe.cameraAutoUpdate===!0&&pe.updateCamera(z),z=pe.getCamera()),R.isScene===!0&&R.onBeforeRender(T,R,z,H),E=ne.get(R,S.length),E.init(z),E.state.textureUnits=qe.getTextureUnits(),S.push(E),me.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?oe.setFromArrayCamera(z):J.setFromProjectionMatrix(me,Vn,z.reversedDepth),ge=this.localClippingEnabled,ce=ie.init(this.clippingPlanes,ge),b=Te.get(R,_.length),b.init(),_.push(b),this.info.render.frame++,pe.enabled===!0&&pe.isPresenting===!0){let Pe=T.xr.getDepthSensingMesh();Pe!==null&&Pl(Pe,z,-1/0,T.sortObjects)}Pl(R,z,0,T.sortObjects),b.finish(),L!==null&&L.updateLights(E.state.lightsArray),T.sortObjects===!0&&b.sort(_e,tt),Be=pe.enabled===!1||pe.isPresenting===!1||pe.hasDepthSensing()===!1,Be&&k.addToRenderList(b,R),this.info.autoReset===!0&&this.info.reset(),ce===!0&&ie.beginShadows();let Z=E.state.shadowsArray;if(Me.render(Z,R,z),ce===!0&&ie.endShadows(),($&&C.hasRenderPass())===!1){let Pe=b.opaque,be=b.transmissive;if(E.setupLights(),z.isArrayCamera){let Ce=z.cameras;if(be.length>0)for(let Fe=0,Ye=Ce.length;Fe<Ye;Fe++){let ot=Ce[Fe];hf(Pe,be,R,ot)}Be&&k.render(R);for(let Fe=0,Ye=Ce.length;Fe<Ye;Fe++){let ot=Ce[Fe];lf(b,R,ot,ot.viewport)}}else be.length>0&&hf(Pe,be,R,z),Be&&k.render(R),lf(b,R,z)}H!==null&&U===0&&(qe.updateMultisampleRenderTarget(H),qe.updateRenderTargetMipmap(H)),$&&C.end(T),R.isScene===!0&&R.onAfterRender(T,R,z),ve.resetDefaultState(),F=-1,V=null,S.pop(),S.length>0?(E=S[S.length-1],qe.setTextureUnits(E.state.textureUnits),ce===!0&&ie.setGlobalState(T.clippingPlanes,E.state.camera)):E=null,_.pop(),_.length>0?b=_[_.length-1]:b=null,L!==null&&L.renderEnd()};function Pl(R,z,j,$){if(R.visible===!1)return;if(R.layers.test(z.layers)){if(R.isGroup)j=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(z);else if(R.isLight)E.pushLight(R),R.castShadow&&E.pushShadow(R);else if(R.isSprite){let Pe=z.isArrayCamera?oe:J;if(!R.frustumCulled||R.intersectsFrustum(Pe)){$&&Ue.setFromMatrixPosition(R.matrixWorld).applyMatrix4(me);let be=fe.update(R),Ce=R.material;Ce.visible&&b.push(R,be,Ce,j,Ue.z,null,z)}}else if(R.isMesh||R.isLine||R.isPoints){let Pe=z.isArrayCamera?oe:J;if(!R.frustumCulled||R.intersectsFrustum(Pe)){let be=fe.update(R),Ce=R.material;if($&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Ue.copy(R.boundingSphere.center)):(be.boundingSphere===null&&be.computeBoundingSphere(),Ue.copy(be.boundingSphere.center)),Ue.applyMatrix4(R.matrixWorld).applyMatrix4(me)),Array.isArray(Ce)){let Fe=be.groups;for(let Ye=0,ot=Fe.length;Ye<ot;Ye++){let Le=Fe[Ye],at=Ce[Le.materialIndex];at&&at.visible&&b.push(R,be,at,j,Ue.z,Le,z)}}else Ce.visible&&b.push(R,be,Ce,j,Ue.z,null,z)}}}let we=R.children;for(let Pe=0,be=we.length;Pe<be;Pe++)Pl(we[Pe],z,j,$)}function lf(R,z,j,$){let{opaque:Z,transmissive:we,transparent:Pe}=R;E.setupLightsView(j),ce===!0&&ie.setGlobalState(T.clippingPlanes,j),$&&Ee.viewport(X.copy($)),Z.length>0&&xa(Z,z,j),we.length>0&&xa(we,z,j),Pe.length>0&&xa(Pe,z,j),Ee.buffers.depth.setTest(!0),Ee.buffers.depth.setMask(!0),Ee.buffers.color.setMask(!0),Ee.setPolygonOffset(!1)}function hf(R,z,j,$){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[$.id]===void 0){let Le=Ze.has("EXT_color_buffer_half_float")||Ze.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[$.id]=new Nn(1,1,{generateMipmaps:!0,type:Le?si:Cn,minFilter:Wt,samples:Math.max(4,pt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:it.workingColorSpace})}let we=E.state.transmissionRenderTarget[$.id],Pe=$.viewport||X;we.setSize(Pe.z*T.transmissionResolutionScale,Pe.w*T.transmissionResolutionScale);let be=T.getRenderTarget(),Ce=T.getActiveCubeFace(),Fe=T.getActiveMipmapLevel();T.setRenderTarget(we),T.getClearColor(W),te=T.getClearAlpha(),te<1&&T.setClearColor(16777215,.5),T.clear(),Be&&k.render(j);let Ye=T.toneMapping;T.toneMapping=gi;let ot=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),E.setupLightsView($),ce===!0&&ie.setGlobalState(T.clippingPlanes,$),xa(R,j,$),qe.updateMultisampleRenderTarget(we),qe.updateRenderTargetMipmap(we),Ze.has("WEBGL_multisampled_render_to_texture")===!1){let Le=!1;for(let at=0,kt=z.length;at<kt;at++){let Et=z[at],{object:yt,geometry:rn,material:De,group:pn}=Et;if(De.side===jt&&yt.layers.test($.layers)){let ut=De.side;De.side=sn,De.needsUpdate=!0,uf(yt,j,$,rn,De,pn),De.side=ut,De.needsUpdate=!0,Le=!0}}Le===!0&&(qe.updateMultisampleRenderTarget(we),qe.updateRenderTargetMipmap(we))}T.setRenderTarget(be,Ce,Fe),T.setClearColor(W,te),ot!==void 0&&($.viewport=ot),T.toneMapping=Ye}function xa(R,z,j){let $=z.isScene===!0?z.overrideMaterial:null;for(let Z=0,we=R.length;Z<we;Z++){let Pe=R[Z],{object:be,geometry:Ce,group:Fe}=Pe,Ye=Pe.material;Ye.allowOverride===!0&&$!==null&&(Ye=$),be.layers.test(j.layers)&&uf(be,z,j,Ce,Ye,Fe)}}function uf(R,z,j,$,Z,we){L!==null&&Z.isNodeMaterial&&L.setObject(R,Z),R.onBeforeRender(T,z,j,$,Z,we),R.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),Z.onBeforeRender(T,z,j,$,R,we),Z.transparent===!0&&Z.side===jt&&Z.forceSinglePass===!1?(Z.side=sn,Z.needsUpdate=!0,T.renderBufferDirect(j,z,$,Z,R,we),Z.side=mi,Z.needsUpdate=!0,T.renderBufferDirect(j,z,$,Z,R,we),Z.side=jt):T.renderBufferDirect(j,z,$,Z,R,we),R.onAfterRender(T,z,j,$,Z,we)}function ff(R){let z=0;for(let j of R)j.texture!==null&&z++;return z}function Jr(R,z,j){z.isScene!==!0&&(z=Je);let $=ze.get(R),Z=E.state.lights,we=E.state.shadowsArray,Pe=Z.state.version,be=re.getParameters(R,Z.state,we,z,j,E.state.lightProbeGridArray),Ce=re.getProgramCacheKey(be),Fe=$.programs;$.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?z.environment:null,$.fog=z.fog;let Ye=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;$.envMap=D.get(R.envMap||$.environment,Ye),$.envMapRotation=$.environment!==null&&R.envMap===null?z.environmentRotation:R.envMapRotation,Fe===void 0&&(R.addEventListener("dispose",xt),Fe=new Map,$.programs=Fe,$.programVariants=new Map);let ot=Fe.get(Ce);if(ot!==void 0){if($.currentProgram===ot&&$.lightsStateVersion===Pe)return pf(R,be),ot}else be.uniforms=re.getUniforms(R),L!==null&&R.isNodeMaterial&&L.build(R,j,be),R.onBeforeCompile(be,T),ot=re.acquireProgram(be,Ce),Fe.set(Ce,ot),$.uniforms=be.uniforms;let Le=$.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Le.clippingPlanes=ie.uniform),pf(R,be),$.needsLights=Jm(R),$.lightsStateVersion=Pe,$.needsLights&&(Le.ambientLightColor.value=Z.state.ambient,Le.lightProbe.value=Z.state.probe,Le.sunLights.value=Z.state.sun,Le.sunLightShadows.value=Z.state.sunShadow,Le.directionalLights.value=Z.state.directional,Le.directionalLightShadows.value=Z.state.directionalShadow,Le.spotLights.value=Z.state.spot,Le.spotLightShadows.value=Z.state.spotShadow,Le.rectAreaLights.value=Z.state.rectArea,Le.ltc_1.value=Z.state.rectAreaLTC1,Le.ltc_2.value=Z.state.rectAreaLTC2,Le.pointLights.value=Z.state.point,Le.pointLightShadows.value=Z.state.pointShadow,Le.hemisphereLights.value=Z.state.hemi,Le.sunShadowMatrix.value=Z.state.sunShadowMatrix,Le.sunShadowCascade.value=Z.state.sunShadowCascade,Le.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Le.spotLightMatrix.value=Z.state.spotLightMatrix,Le.spotLightMap.value=Z.state.spotLightMap,Le.pointShadowMatrix.value=Z.state.pointShadowMatrix),$.numLightProbeGrids=ff(E.state.lightProbeGridArray),$.currentProgram=ot,$.uniformsList=null,ot}function Ym(R,z,j,$,Z){let we=ze.get(R),Pe=we.currentProgram.id+","+$+","+Z,be=we.programVariants.get(Pe);return be===void 0?(be=Jr(R,z,j),we.programVariants.set(Pe,be)):(we.currentProgram=be,we.uniformsList=null,we.outputColorSpace=$,we.toneMapping=Z),be}function df(R){if(R.uniformsList===null){let z=R.currentProgram.getUniforms();R.uniformsList=Gr.seqWithValue(z.seq,R.uniforms)}return R.uniformsList}function pf(R,z){let j=ze.get(R);j.outputColorSpace=z.outputColorSpace,j.batching=z.batching,j.batchingColor=z.batchingColor,j.instancing=z.instancing,j.instancingColor=z.instancingColor,j.instancingMorph=z.instancingMorph,j.skinning=z.skinning,j.morphTargets=z.morphTargets,j.morphNormals=z.morphNormals,j.morphColors=z.morphColors,j.morphTargetsCount=z.morphTargetsCount,j.numClippingPlanes=z.numClippingPlanes,j.numIntersection=z.numClipIntersection,j.vertexAlphas=z.vertexAlphas,j.vertexTangents=z.vertexTangents,j.toneMapping=z.toneMapping}function Zm(R,z,j,$,Z){z.isScene!==!0&&(z=Je),qe.resetTextureUnits();let we=z.fog,Pe=$.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial?z.environment:null,be=H===null?T.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:it.workingColorSpace,Ce=$.isMeshStandardMaterial||$.isMeshLambertMaterial&&!$.envMap||$.isMeshPhongMaterial&&!$.envMap,Fe=D.get($.envMap||Pe,Ce),Ye=$.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,ot=!!j.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Le=!!j.morphAttributes.position,at=!!j.morphAttributes.normal,kt=!!j.morphAttributes.color,Et=gi;$.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(Et=T.toneMapping);let yt=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,rn=yt!==void 0?yt.length:0,De=ze.get($),pn=E.state.lights;if(ce===!0&&(ge===!0||R!==V)){let Rt=R===V&&$.id===F;ie.setState($,R,Rt)}let ut=!1,xs=!1;$.version===De.__version?De.needsLights&&De.lightsStateVersion!==pn.state.version||Z.isBatchedMesh&&De.batching===!1||!Z.isBatchedMesh&&De.batching===!0||Z.isBatchedMesh&&De.batchingColor===!0&&Z._colorsTexture===null||Z.isBatchedMesh&&De.batchingColor===!1&&Z._colorsTexture!==null||Z.isInstancedMesh&&De.instancing===!1||!Z.isInstancedMesh&&De.instancing===!0||Z.isSkinnedMesh&&De.skinning===!1||!Z.isSkinnedMesh&&De.skinning===!0||Z.isInstancedMesh&&De.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&De.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&De.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&De.instancingMorph===!1&&Z.morphTexture!==null||De.envMap!==Fe||$.fog===!0&&De.fog!==we||De.numClippingPlanes!==void 0&&(De.numClippingPlanes!==ie.numPlanes||De.numIntersection!==ie.numIntersection)||De.vertexAlphas!==Ye||De.vertexTangents!==ot||De.morphTargets!==Le||De.morphNormals!==at||De.morphColors!==kt||De.morphTargetsCount!==rn||De.numLightProbeGrids!==ff(E.state.lightProbeGridArray)?ut=!0:(De.outputColorSpace!==be||De.toneMapping!==Et)&&(xs=!0):(ut=!0,De.__version=$.version);let on=De.currentProgram;(ut===!0||xs===!0)&&(on=xs===!0?Ym($,z,Z,be,Et):Jr($,z,Z),L&&$.isNodeMaterial&&L.onUpdateProgram($,on,De));let _a=!1,ji=!1,_s=!1,lt=on.getUniforms(),en=De.uniforms;if(Ee.useProgram(on.program)&&(_a=!0,ji=!0,_s=!0),$.id!==F&&(F=$.id,ji=!0),_a||V!==R){Ee.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),lt.setValue(G,"projectionMatrix",R.projectionMatrix),lt.setValue(G,"viewMatrix",R.matrixWorldInverse);let Zt=lt.map.cameraPosition;Zt!==void 0&&Zt.setValue(G,We.setFromMatrixPosition(R.matrixWorld)),pt.logarithmicDepthBuffer&&lt.setValue(G,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&lt.setValue(G,"isOrthographic",R.isOrthographicCamera===!0),V!==R&&(V=R,ji=!0,_s=!0)}if(De.needsLights&&(pn.state.sunShadowMap.length>0&&lt.setValue(G,"sunShadowMap",pn.state.sunShadowMap,qe),pn.state.directionalShadowMap.length>0&&lt.setValue(G,"directionalShadowMap",pn.state.directionalShadowMap,qe),pn.state.spotShadowMap.length>0&&lt.setValue(G,"spotShadowMap",pn.state.spotShadowMap,qe),pn.state.pointShadowMap.length>0&&lt.setValue(G,"pointShadowMap",pn.state.pointShadowMap,qe)),Z.isSkinnedMesh){lt.setOptional(G,Z,"bindMatrix"),lt.setOptional(G,Z,"bindMatrixInverse");let Rt=Z.skeleton;Rt&&(Rt.boneTexture===null&&Rt.computeBoneTexture(),lt.setValue(G,"boneTexture",Rt.boneTexture,qe))}Z.isBatchedMesh&&(lt.setOptional(G,Z,"batchingTexture"),lt.setValue(G,"batchingTexture",Z._matricesTexture,qe),lt.setOptional(G,Z,"batchingIdTexture"),lt.setValue(G,"batchingIdTexture",Z._indirectTexture,qe),lt.setOptional(G,Z,"batchingColorTexture"),Z._colorsTexture!==null&&lt.setValue(G,"batchingColorTexture",Z._colorsTexture,qe));let jn=j.morphAttributes;if((jn.position!==void 0||jn.normal!==void 0||jn.color!==void 0)&&se.update(Z,j,on),(ji||De.receiveShadow!==Z.receiveShadow)&&(De.receiveShadow=Z.receiveShadow,lt.setValue(G,"receiveShadow",Z.receiveShadow)),($.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial)&&$.envMap===null&&z.environment!==null&&(en.envMapIntensity.value=z.environmentIntensity),en.dfgLUT!==void 0&&(en.dfgLUT.value=uv()),ji){if(lt.setValue(G,"toneMappingExposure",T.toneMappingExposure),De.needsLights&&Km(en,_s),we&&$.fog===!0&&ye.refreshFogUniforms(en,we),ye.refreshMaterialUniforms(en,$,ae,q,E.state.transmissionRenderTarget[R.id]),De.needsLights&&De.numLightProbeGrids>0){let Rt=M,Zt=0;for(let Ai of E.state.lightProbeGridArray)Ai.texture!==null&&(Rt.textures[Zt]=Ai.texture,Rt.min[Zt]=Ai.boundingBox.min,Rt.max[Zt]=Ai.boundingBox.max,Rt.resolution[Zt]=Ai.resolution,Zt++);for(let Ai in Rt)Rt[Ai].length=Zt;en.probesSH.value=Rt.textures,en.probesMin.value=Rt.min,en.probesMax.value=Rt.max,en.probesResolution.value=Rt.resolution}Gr.upload(G,df(De),en,qe)}if($.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(Gr.upload(G,df(De),en,qe),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&lt.setValue(G,"center",Z.center),lt.setValue(G,"modelViewMatrix",Z.modelViewMatrix),lt.setValue(G,"normalMatrix",Z.normalMatrix),lt.setValue(G,"modelMatrix",Z.matrixWorld),$.uniformsGroups!==void 0){let Rt=$.uniformsGroups;for(let Zt=0,Ai=Rt.length;Zt<Ai;Zt++){let gf=Rt[Zt];ke.update(gf,on),ke.bind(gf,on)}}return on}function Km(R,z){R.ambientLightColor.needsUpdate=z,R.lightProbe.needsUpdate=z,R.sunLights.needsUpdate=z,R.sunLightShadows.needsUpdate=z,R.directionalLights.needsUpdate=z,R.directionalLightShadows.needsUpdate=z,R.pointLights.needsUpdate=z,R.pointLightShadows.needsUpdate=z,R.spotLights.needsUpdate=z,R.spotLightShadows.needsUpdate=z,R.rectAreaLights.needsUpdate=z,R.hemisphereLights.needsUpdate=z}function Jm(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(R,z,j){let $=ze.get(R);$.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),ze.get(R.texture).__webglTexture=z,ze.get(R.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:j,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,z){let j=ze.get(R);j.__webglFramebuffer=z,j.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(R,z=0,j=0){H=R,P=z,U=j;let $=null,Z=!1,we=!1;if(R){let be=ze.get(R);if(be.__useDefaultFramebuffer!==void 0){Ee.bindFramebuffer(G.FRAMEBUFFER,be.__webglFramebuffer),X.copy(R.viewport),Q.copy(R.scissor),le=R.scissorTest,Ee.viewport(X),Ee.scissor(Q),Ee.setScissorTest(le),F=-1;return}else if(be.__webglFramebuffer===void 0)qe.setupRenderTarget(R);else if(be.__hasExternalTextures)qe.rebindTextures(R,ze.get(R.texture).__webglTexture,ze.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let Ye=R.depthTexture;if(be.__boundDepthTexture!==Ye){if(Ye!==null&&ze.has(Ye)&&(R.width!==Ye.image.width||R.height!==Ye.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");qe.setupDepthRenderbuffer(R)}}let Ce=R.texture;(Ce.isData3DTexture||Ce.isDataArrayTexture||Ce.isCompressedArrayTexture)&&(we=!0);let Fe=ze.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Fe[z])?$=Fe[z][j]:$=Fe[z],Z=!0):R.samples>0&&qe.useMultisampledRTT(R)===!1?$=ze.get(R).__webglMultisampledFramebuffer:Array.isArray(Fe)?$=Fe[j]:$=Fe,X.copy(R.viewport),Q.copy(R.scissor),le=R.scissorTest}else X.copy(Ne).multiplyScalar(ae).floor(),Q.copy(ue).multiplyScalar(ae).floor(),le=he;if(j!==0&&($=B),Ee.bindFramebuffer(G.FRAMEBUFFER,$)&&Ee.drawBuffers(R,$),Ee.viewport(X),Ee.scissor(Q),Ee.setScissorTest(le),Z){let be=ze.get(R.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+z,be.__webglTexture,j)}else if(we){let be=z;for(let Ce=0;Ce<R.textures.length;Ce++){let Fe=ze.get(R.textures[Ce]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+Ce,Fe.__webglTexture,j,be)}}else if(R!==null&&j!==0){let be=ze.get(R.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,be.__webglTexture,j)}F=-1};function mf(R){let z=ze.get(R);return(z.__readFormat!==R.format||z.__readType!==R.type)&&(z.__readFormat=R.format,z.__readType=R.type,z.__formatReadable=pt.textureFormatReadable(R.format),z.__typeReadable=pt.textureTypeReadable(R.type)),z}this.readRenderTargetPixels=function(R,z,j,$,Z,we,Pe,be=0){if(!(R&&R.isWebGLRenderTarget)){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ce=ze.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Pe!==void 0&&(Ce=Ce[Pe],Array.isArray(Ce)&&(Ce=Ce[0])),Ce){Ee.bindFramebuffer(G.FRAMEBUFFER,Ce);try{let Fe=R.textures[be],Ye=Fe.format,ot=Fe.type;R.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+be);let Le=mf(Fe);if(Le.__formatReadable===!1){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Le.__typeReadable===!1){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=R.width-$&&j>=0&&j<=R.height-Z&&G.readPixels(z,j,$,Z,xe.convert(Ye),xe.convert(ot),we)}finally{let Fe=H!==null?ze.get(H).__webglFramebuffer:null;Ee.bindFramebuffer(G.FRAMEBUFFER,Fe)}}},this.readRenderTargetPixelsAsync=async function(R,z,j,$,Z,we,Pe,be=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ce=ze.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Pe!==void 0&&(Ce=Ce[Pe],Array.isArray(Ce)&&(Ce=Ce[0])),Ce)if(z>=0&&z<=R.width-$&&j>=0&&j<=R.height-Z){Ee.bindFramebuffer(G.FRAMEBUFFER,Ce);let Fe=R.textures[be],Ye=Fe.format,ot=Fe.type;R.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+be);let Le=mf(Fe);if(Le.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Le.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let at=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,at),G.bufferData(G.PIXEL_PACK_BUFFER,we.byteLength,G.STREAM_READ),G.readPixels(z,j,$,Z,xe.convert(Ye),xe.convert(ot),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null);let kt=H!==null?ze.get(H).__webglFramebuffer:null;Ee.bindFramebuffer(G.FRAMEBUFFER,kt);let Et=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await qd(G,Et,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,at),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,we),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(at),G.deleteSync(Et),we}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,z=null,j=0){let $=Math.pow(2,-j),Z=Math.floor(R.image.width*$),we=Math.floor(R.image.height*$),Pe=z!==null?z.x:0,be=z!==null?z.y:0;qe.setTexture2D(R,0),G.copyTexSubImage2D(G.TEXTURE_2D,j,0,0,Pe,be,Z,we),Ee.unbindTexture()},this.copyTextureToTexture=function(R,z,j=null,$=null,Z=0,we=0){let Pe,be,Ce,Fe,Ye,ot,Le,at,kt,Et=R.isCompressedTexture?R.mipmaps[we]:R.image;if(j!==null)Pe=j.max.x-j.min.x,be=j.max.y-j.min.y,Ce=j.isBox3?j.max.z-j.min.z:1,Fe=j.min.x,Ye=j.min.y,ot=j.isBox3?j.min.z:0;else{let lt=Math.pow(2,-Z);Pe=Math.floor(Et.width*lt),be=Math.floor(Et.height*lt),R.isDataArrayTexture?Ce=Et.depth:R.isData3DTexture?Ce=Math.floor(Et.depth*lt):Ce=1,Fe=0,Ye=0,ot=0}$!==null?(Le=$.x,at=$.y,kt=$.z):(Le=0,at=0,kt=0);let yt=xe.convert(z.format),rn=xe.convert(z.type),De;z.isData3DTexture?(qe.setTexture3D(z,0),De=G.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(qe.setTexture2DArray(z,0),De=G.TEXTURE_2D_ARRAY):(qe.setTexture2D(z,0),De=G.TEXTURE_2D),Ee.activeTexture(G.TEXTURE0),Ee.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,z.flipY),Ee.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),Ee.pixelStorei(G.UNPACK_ALIGNMENT,z.unpackAlignment);let pn=Ee.getParameter(G.UNPACK_ROW_LENGTH),ut=Ee.getParameter(G.UNPACK_IMAGE_HEIGHT),xs=Ee.getParameter(G.UNPACK_SKIP_PIXELS),on=Ee.getParameter(G.UNPACK_SKIP_ROWS),_a=Ee.getParameter(G.UNPACK_SKIP_IMAGES);Ee.pixelStorei(G.UNPACK_ROW_LENGTH,Et.width),Ee.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Et.height),Ee.pixelStorei(G.UNPACK_SKIP_PIXELS,Fe),Ee.pixelStorei(G.UNPACK_SKIP_ROWS,Ye),Ee.pixelStorei(G.UNPACK_SKIP_IMAGES,ot);let ji=R.isDataArrayTexture||R.isData3DTexture,_s=z.isDataArrayTexture||z.isData3DTexture;if(R.isDepthTexture){let lt=ze.get(R),en=ze.get(z),jn=ze.get(lt.__renderTarget),Rt=ze.get(en.__renderTarget);Ee.bindFramebuffer(G.READ_FRAMEBUFFER,jn.__webglFramebuffer),Ee.bindFramebuffer(G.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer);for(let Zt=0;Zt<Ce;Zt++)ji&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,ze.get(R).__webglTexture,Z,ot+Zt),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,ze.get(z).__webglTexture,we,kt+Zt)),G.blitFramebuffer(Fe,Ye,Fe+Pe,Ye+be,Le,at,Le+Pe,at+be,G.DEPTH_BUFFER_BIT,G.NEAREST);Ee.bindFramebuffer(G.READ_FRAMEBUFFER,null),Ee.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(Z!==0||R.isRenderTargetTexture||ze.has(R)){let lt=ze.get(R),en=ze.get(z);Ee.bindFramebuffer(G.READ_FRAMEBUFFER,A),Ee.bindFramebuffer(G.DRAW_FRAMEBUFFER,N);for(let jn=0;jn<Ce;jn++)ji?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,lt.__webglTexture,Z,ot+jn):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,lt.__webglTexture,Z),_s?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,en.__webglTexture,we,kt+jn):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,en.__webglTexture,we),Z!==0?G.blitFramebuffer(Fe,Ye,Fe+Pe,Ye+be,Le,at,Le+Pe,at+be,G.COLOR_BUFFER_BIT,G.NEAREST):_s?G.copyTexSubImage3D(De,we,Le,at,kt+jn,Fe,Ye,Pe,be):G.copyTexSubImage2D(De,we,Le,at,Fe,Ye,Pe,be);Ee.bindFramebuffer(G.READ_FRAMEBUFFER,null),Ee.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else _s?R.isDataTexture||R.isData3DTexture?G.texSubImage3D(De,we,Le,at,kt,Pe,be,Ce,yt,rn,Et.data):z.isCompressedArrayTexture?G.compressedTexSubImage3D(De,we,Le,at,kt,Pe,be,Ce,yt,Et.data):G.texSubImage3D(De,we,Le,at,kt,Pe,be,Ce,yt,rn,Et):R.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,we,Le,at,Pe,be,yt,rn,Et.data):R.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,we,Le,at,Et.width,Et.height,yt,Et.data):G.texSubImage2D(G.TEXTURE_2D,we,Le,at,Pe,be,yt,rn,Et);Ee.pixelStorei(G.UNPACK_ROW_LENGTH,pn),Ee.pixelStorei(G.UNPACK_IMAGE_HEIGHT,ut),Ee.pixelStorei(G.UNPACK_SKIP_PIXELS,xs),Ee.pixelStorei(G.UNPACK_SKIP_ROWS,on),Ee.pixelStorei(G.UNPACK_SKIP_IMAGES,_a),we===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&G.generateMipmap(De),Ee.unbindTexture()},this.initRenderTarget=function(R){ze.get(R).__webglFramebuffer===void 0&&qe.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?qe.setTextureCube(R,0):R.isData3DTexture?qe.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?qe.setTexture2DArray(R,0):qe.setTexture2D(R,0),Ee.unbindTexture()},this.resetState=function(){P=0,U=0,H=null,Ee.reset(),ve.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Vn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=it._getDrawingBufferColorSpace(e),t.unpackColorSpace=it._getUnpackColorSpace()}};function gu(i,e){if(e===Hh)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===zr||e===ia){let t=i.getIndex();if(t===null){let r=[],o=i.getAttribute("position");if(o!==void 0){for(let a=0;a<o.count;a++)r.push(a);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===zr)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function Up(i){let e=new Map,t=new Map,n=i.clone();return Fp(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,o=e.get(s),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(c){return t.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Fp(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)Fp(i.children[n],e.children[n],t)}var Ml=class extends pi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new bu(t)}),this.register(function(t){return new Eu(t)}),this.register(function(t){return new Tu(t)}),this.register(function(t){return new Nu(t)}),this.register(function(t){return new Uu(t)}),this.register(function(t){return new Fu(t)}),this.register(function(t){return new Au(t)}),this.register(function(t){return new Ru(t)}),this.register(function(t){return new Cu(t)}),this.register(function(t){return new Iu(t)}),this.register(function(t){return new Su(t)}),this.register(function(t){return new Pu(t)}),this.register(function(t){return new wu(t)}),this.register(function(t){return new Du(t)}),this.register(function(t){return new Lu(t)}),this.register(function(t){return new vu(t)}),this.register(function(t){return new Sl(t,rt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Sl(t,rt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Ou(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=Wi.extractUrlBase(e);o=Wi.resolveURL(l,this.path)}else o=Wi.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new Lr(this.manager);c.setPriority(this.priority),c.setCache(this.cache),c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===zp){try{o[rt.KHR_BINARY_GLTF]=new Bu(e)}catch(f){s&&s(f);return}r=JSON.parse(o[rt.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Xu(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let f=this.pluginCallbacks[h](l);f.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[f.name]=f,o[f.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let f=r.extensionsUsed[h],u=r.extensionsRequired||[];switch(f){case rt.KHR_MATERIALS_UNLIT:o[f]=new Mu;break;case rt.KHR_DRACO_MESH_COMPRESSION:o[f]=new ku(r,this.dracoLoader);break;case rt.KHR_TEXTURE_TRANSFORM:o[f]=new Hu;break;case rt.KHR_MESH_QUANTIZATION:o[f]=new zu;break;default:u.indexOf(f)>=0&&a[f]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+f+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function fv(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function Pt(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var rt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},vu=class{constructor(e){this.parser=e,this.name=rt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,h=new Ie(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],gn);let f=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Bs(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Yo(h),l.distance=f;break;case"spot":l=new $o(h),l.distance=f,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),yi(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}},Mu=class{constructor(){this.name=rt.KHR_MATERIALS_UNLIT}getMaterialType(){return Ut}extendParams(e,t,n){let s=[];e.color=new Ie(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],gn),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,ct))}return Promise.all(s)}},Su=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Pt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},bu=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Pt(this.parser,e,this.name)!==null?vn:null}extendMaterialParams(e,t){let n=Pt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new de(r,r)}return Promise.all(s)}},Eu=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Pt(this.parser,e,this.name)!==null?vn:null}extendMaterialParams(e,t){let n=Pt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}},Tu=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Pt(this.parser,e,this.name)!==null?vn:null}extendMaterialParams(e,t){let n=Pt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},wu=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Pt(this.parser,e,this.name)!==null?vn:null}extendMaterialParams(e,t){let n=Pt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},Au=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_SHEEN}getMaterialType(e){return Pt(this.parser,e,this.name)!==null?vn:null}extendMaterialParams(e,t){let n=Pt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new Ie(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],gn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,ct)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},Ru=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Pt(this.parser,e,this.name)!==null?vn:null}extendMaterialParams(e,t){let n=Pt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},Cu=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_VOLUME}getMaterialType(e){return Pt(this.parser,e,this.name)!==null?vn:null}extendMaterialParams(e,t){let n=Pt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Ie().setRGB(r[0],r[1],r[2],gn),Promise.all(s)}},Iu=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_IOR}getMaterialType(e){return Pt(this.parser,e,this.name)!==null?vn:null}extendMaterialParams(e,t){let n=Pt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Pu=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Pt(this.parser,e,this.name)!==null?vn:null}extendMaterialParams(e,t){let n=Pt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new Ie().setRGB(r[0],r[1],r[2],gn),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,ct)),Promise.all(s)}},Lu=class{constructor(e){this.parser=e,this.name=rt.EXT_MATERIALS_BUMP}getMaterialType(e){return Pt(this.parser,e,this.name)!==null?vn:null}extendMaterialParams(e,t){let n=Pt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},Du=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Pt(this.parser,e,this.name)!==null?vn:null}extendMaterialParams(e,t){let n=Pt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},Nu=class{constructor(e){this.parser=e,this.name=rt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},Uu=class{constructor(e){this.parser=e,this.name=rt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},Fu=class{constructor(e){this.parser=e,this.name=rt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},Sl=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let c=s.byteOffset||0,l=s.byteLength||0,h=s.count,f=s.byteStride,u=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,f,u,s.mode,s.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(h*f);return o.decodeGltfBuffer(new Uint8Array(d),h,f,u,s.mode,s.filter),d})})}else return null}},Ou=class{constructor(e){this.name=rt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let l of s.primitives)if(l.mode!==qn.TRIANGLES&&l.mode!==qn.TRIANGLE_STRIP&&l.mode!==qn.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(h=>(c[l]=h,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let h=l.pop(),f=h.isGroup?h.children:[h],u=l[0].count,d=[];for(let m of f){let x=new Ge,p=new O,g=new xn,y=new O(1,1,1),v=new Un(m.geometry,m.material,u);for(let b=0;b<u;b++)c.TRANSLATION&&p.fromBufferAttribute(c.TRANSLATION,b),c.ROTATION&&g.fromBufferAttribute(c.ROTATION,b),c.SCALE&&y.fromBufferAttribute(c.SCALE,b),v.setMatrixAt(b,x.compose(p,g,y));let M=null;for(let b in c)if(b==="_COLOR_0"){let E=c[b];v.instanceColor=new Oi(E.array,E.itemSize,E.normalized)}else if(b!=="TRANSLATION"&&b!=="ROTATION"&&b!=="SCALE"){if(M===null){let _=v.geometry;M=new ht,M.name=_.name;for(let S in _.attributes)M.setAttribute(S,_.attributes[S]);for(let S in _.morphAttributes)M.morphAttributes[S]=_.morphAttributes[S];_.index!==null&&M.setIndex(_.index),M.morphTargetsRelative=_.morphTargetsRelative;for(let S of _.groups)M.addGroup(S.start,S.count,S.materialIndex);_.boundingBox!==null&&(M.boundingBox=_.boundingBox.clone()),_.boundingSphere!==null&&(M.boundingSphere=_.boundingSphere.clone()),M.drawRange.start=_.drawRange.start,M.drawRange.count=_.drawRange.count,M.userData=Object.assign({},_.userData),v.geometry=M}let E=c[b];M.setAttribute(b,new Oi(E.array,E.itemSize,E.normalized))}gt.prototype.copy.call(v,m),this.parser.assignFinalMaterial(v),d.push(v)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},zp="glTF",la=12,Op={JSON:1313821514,BIN:5130562},Bu=class{constructor(e){this.name=rt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,la),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==zp)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-la,r=new DataView(e,la),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let c=r.getUint32(o,!0);if(o+=4,c===Op.JSON){let l=new Uint8Array(e,la+o,a);this.content=n.decode(l)}else if(c===Op.BIN){let l=la+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},ku=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=rt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(let h in o){let f=Vu[h]||h.toLowerCase();a[f]=o[h]}for(let h in e.attributes){let f=Vu[h]||h.toLowerCase();if(o[h]!==void 0){let u=n.accessors[e.attributes[h]],d=Wr[u.componentType];l[f]=d.name,c[f]=u.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(f,u){s.decodeDracoFile(h,function(d){for(let m in d.attributes){let x=d.attributes[m],p=c[m];p!==void 0&&(x.normalized=p)}f(d)},a,l,gn,u)})})}},Hu=class{constructor(){this.name=rt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},zu=class{constructor(){this.name=rt.KHR_MESH_QUANTIZATION}},bl=class extends di{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,h=s-t,f=(n-t)/h,u=f*f,d=u*f,m=e*l,x=m-l,p=-2*d+3*u,g=d-u,y=1-p,v=g-u+f;for(let M=0;M!==a;M++){let b=o[x+M+a],E=o[x+M+c]*h,_=o[m+M+a],S=o[m+M]*h;r[M]=y*b+v*E+p*_+g*S}return r}},dv=new xn,Gu=class extends bl{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return dv.fromArray(r).normalize().toArray(r),r}},qn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Wr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Bp={9728:Bt,9729:Mt,9984:Pc,9985:Br,9986:Ws,9987:Wt},kp={33071:Gn,33648:yr,10497:wn},xu={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Vu={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},us={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},pv={CUBICSPLINE:void 0,LINEAR:ws,STEP:Ts},_u={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function mv(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new St({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:mi})),i.DefaultMaterial}function $s(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function yi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function gv(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,h=e.length;l<h;l++){let f=e[l];if(f.POSITION!==void 0&&(n=!0),f.NORMAL!==void 0&&(s=!0),f.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],c=[];for(let l=0,h=e.length;l<h;l++){let f=e[l];if(n){let u=f.POSITION!==void 0?t.getDependency("accessor",f.POSITION):i.attributes.position;o.push(u)}if(s){let u=f.NORMAL!==void 0?t.getDependency("accessor",f.NORMAL):i.attributes.normal;a.push(u)}if(r){let u=f.COLOR_0!==void 0?t.getDependency("accessor",f.COLOR_0):i.attributes.color;c.push(u)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let h=l[0],f=l[1],u=l[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=f),r&&(i.morphAttributes.color=u),i.morphTargetsRelative=!0,i})}function xv(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function _v(i){let e,t=i.extensions&&i.extensions[rt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+yu(t.attributes):e=i.indices+":"+yu(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+yu(i.targets[n]);return e}function yu(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Wu(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function yv(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var vv=new Ge,Xu=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new fv,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?(this.textureLoader=new Fs(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Zo(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Lr(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return $s(r,a,s),yi(a,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,h]of o.children.entries())r(h,a.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[rt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(Wi.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=xu[s.type],a=Wr[s.componentType],c=s.normalized===!0,l=new a(s.count*o);return Promise.resolve(new zt(l,o,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],c=xu[s.type],l=Wr[s.componentType],h=l.BYTES_PER_ELEMENT,f=h*c,u=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,m=s.normalized===!0,x,p;if(d&&d!==f){let g=Math.floor(u/d),y="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+g+":"+s.count,v=t.cache.get(y);v||(x=new l(a,g*d,s.count*d/h),v=new Rs(x,d/h),t.cache.add(y,v)),p=new rs(v,c,u%d/h,m)}else a===null?x=new l(s.count*c):x=new l(a,u,s.count*c),p=new zt(x,c,m);if(s.sparse!==void 0){let g=xu.SCALAR,y=Wr[s.sparse.indices.componentType],v=s.sparse.indices.byteOffset||0,M=s.sparse.values.byteOffset||0,b=new y(o[1],v,s.sparse.count*g),E=new l(o[2],M,s.sparse.count*c);a!==null&&(p=new zt(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let _=0,S=b.length;_<S;_++){let C=b[_];if(p.setX(C,E[_*c]),c>=2&&p.setY(C,E[_*c+1]),c>=3&&p.setZ(C,E[_*c+2]),c>=4&&p.setW(C,E[_*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}p.normalized=m}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let u=(r.samplers||{})[o.sampler]||{};return h.magFilter=Bp[u.magFilter]||Mt,h.minFilter=Bp[u.minFilter]||Wt,h.wrapS=kp[u.wrapS]||wn,h.wrapT=kp[u.wrapT]||wn,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Bt&&h.minFilter!==Mt,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let o=s.images[e],a=self.URL||self.webkitURL,c=o.uri||"",l=!1,h;if(t.isKTX2Loader===!0&&o.bufferView!==void 0)h=n.getDependency("bufferView",o.bufferView).then(function(u){return new Promise(function(d,m){t.parse(u,d,m)})});else{if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(u){l=!0;let d=new Blob([u],{type:o.mimeType});return c=a.createObjectURL(d),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");h=Promise.resolve(c).then(function(u){return new Promise(function(d,m){let x=d;t.isImageBitmapLoader===!0&&(x=function(p){let g=new Vt(p);g.needsUpdate=!0,d(g)}),t.load(Wi.resolveURL(u,r.path),x,void 0,m)})})}let f=h.then(function(u){return l===!0&&a.revokeObjectURL(c),yi(u,o),u.userData.mimeType=o.mimeType||yv(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[e]=f,f}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[rt.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[rt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=r.associations.get(o);o=r.extensions[rt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new Ar,hn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new wr,hn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return St}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},c=r.extensions||{},l=[];if(c[rt.KHR_MATERIALS_UNLIT]){let f=s[rt.KHR_MATERIALS_UNLIT];o=f.getMaterialType(),l.push(f.extendParams(a,r,t))}else{let f=r.pbrMetallicRoughness||{};if(a.color=new Ie(1,1,1),a.opacity=1,Array.isArray(f.baseColorFactor)){let u=f.baseColorFactor;a.color.setRGB(u[0],u[1],u[2],gn),a.opacity=u[3]}f.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",f.baseColorTexture,ct)),a.metalness=f.metallicFactor!==void 0?f.metallicFactor:1,a.roughness=f.roughnessFactor!==void 0?f.roughnessFactor:1,f.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",f.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",f.metallicRoughnessTexture))),o=this._invokeOne(function(u){return u.getMaterialType&&u.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(u){return u.extendMaterialParams&&u.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=jt);let h=r.alphaMode||_u.OPAQUE;if(h===_u.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===_u.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Ut&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new de(1,1),r.normalTexture.scale!==void 0)){let f=r.normalTexture.scale;a.normalScale.set(f,f)}if(r.occlusionTexture!==void 0&&o!==Ut&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Ut){let f=r.emissiveFactor;a.emissive=new Ie().setRGB(f[0],f[1],f[2],gn)}return r.emissiveTexture!==void 0&&o!==Ut&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,ct)),Promise.all(l).then(function(){let f=new o(a);return r.name&&(f.name=r.name),yi(f,r),t.associations.set(f,{materials:e}),r.extensions&&$s(s,f,r),f})}createUniqueName(e){let t=vt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[rt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return Hp(c,a,t)})}let o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a],h=_v(l),f=s[h];if(f)o.push(f.promise);else{let u;l.extensions&&l.extensions[rt.KHR_DRACO_MESH_COMPRESSION]?u=r(l):u=Hp(new ht,l,t),l.mode===qn.TRIANGLE_STRIP?u=u.then(d=>gu(d,ia)):l.mode===qn.TRIANGLE_FAN&&(u=u.then(d=>gu(d,zr))),s[h]={primitive:l,promise:u},o.push(u)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let h=o[c].material===void 0?mv(this.cache):this.getDependency("material",o[c].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(async function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],f=[];for(let d=0,m=h.length;d<m;d++){let x=h[d],p=o[d],g,y=l[d];if(p.mode===qn.TRIANGLES||p.mode===qn.TRIANGLE_STRIP||p.mode===qn.TRIANGLE_FAN||p.mode===void 0){let v=r.isSkinnedMesh===!0,M=x.hasAttribute("skinIndex")&&x.hasAttribute("skinWeight");v&&M===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),g=v&&M?new Is(x,y):new Qe(x,y),g.isSkinnedMesh===!0&&g.normalizeSkinWeights()}else if(p.mode===qn.LINES)g=new Eo(x,y);else if(p.mode===qn.LINE_STRIP)g=new Ls(x,y);else if(p.mode===qn.LINE_LOOP)g=new To(x,y);else if(p.mode===qn.POINTS)g=new wo(x,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+p.mode);Object.keys(g.geometry.morphAttributes).length>0&&xv(g,r),g.name=t.createUniqueName(r.name||"mesh_"+e),yi(g,r),p.extensions&&$s(s,g,p),t.assignFinalMaterial(g),f.push(g)}for(let d=0,m=f.length;d<m;d++)t.associations.set(f[d],{meshes:e,primitives:d});if(f.length===1)return r.extensions&&$s(s,f[0],r),f[0];let u=new ft;r.extensions&&$s(s,u,r),t.associations.set(u,{meshes:e});for(let d=0,m=f.length;d<m;d++)u.add(f[d]);return u})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Ct(Ft.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Vi(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),yi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],c=[];for(let l=0,h=o.length;l<h;l++){let f=o[l];if(f){a.push(f);let u=new Ge;r!==null&&u.fromArray(r.array,l*16),c.push(u)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Ps(a,c)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],c=[],l=[],h=[];for(let f=0,u=s.channels.length;f<u;f++){let d=s.channels[f],m=s.samplers[d.sampler],x=d.target,p=x.node,g=s.parameters!==void 0?s.parameters[m.input]:m.input,y=s.parameters!==void 0?s.parameters[m.output]:m.output;x.node!==void 0&&(o.push(this.getDependency("node",p)),a.push(this.getDependency("accessor",g)),c.push(this.getDependency("accessor",y)),l.push(m),h.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(f){let u=f[0],d=f[1],m=f[2],x=f[3],p=f[4],g=[];for(let v=0,M=u.length;v<M;v++){let b=u[v],E=d[v],_=m[v],S=x[v],C=p[v];if(b===void 0)continue;b.updateMatrix&&b.updateMatrix();let T=n._createAnimationTracks(b,E,_,S,C);if(T)for(let I=0;I<T.length;I++)g.push(T[I])}let y=new Wo(r,void 0,g);return yi(y,s),y})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=s.weights.length;c<l;c++)a.morphTargetInfluences[c]=s.weights[c]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let l=0,h=a.length;l<h;l++)o.push(n.getDependency("node",a[l]));let c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){let h=l[0],f=l[1],u=l[2];u!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(u,vv)});for(let d=0,m=f.length;d<m;d++)h.add(f[d]);if(h.userData.pivot!==void 0&&f.length>0){let d=h.userData.pivot,m=f[0];h.pivot=new O().fromArray(d),h.position.x-=d[0],h.position.y-=d[1],h.position.z-=d[2],m.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let h;if(r.isBone===!0?h=new os:l.length>1?h=new ft:l.length===1?h=l[0]:h=new gt,h!==l[0])for(let f=0,u=l.length;f<u;f++)h.add(l[f]);if(r.name&&(h.userData.name=r.name,h.name=o),yi(h,r),r.extensions&&$s(n,h,r),r.matrix!==void 0){let f=new Ge;f.fromArray(r.matrix),h.applyMatrix4(f)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let f=s.associations.get(h);s.associations.set(h,{...f})}return s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new ft;n.name&&(r.name=s.createUniqueName(n.name)),yi(r,n),n.extensions&&$s(t,r,n);let o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(s.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let h=0,f=c.length;h<f;h++){let u=c[h];u.parent!==null?r.add(Up(u)):r.add(u)}let l=h=>{let f=new Map;for(let[u,d]of s.associations)(u instanceof hn||u instanceof Vt)&&f.set(u,d);return h.traverse(u=>{let d=s.associations.get(u);d!=null&&f.set(u,d)}),f};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,c=[];function l(d){d.morphTargetInfluences&&c.push(d.name?d.name:d.uuid)}us[r.path]===us.weights?(l(e),e.isGroup&&e.children.forEach(l)):c.push(a);let h;switch(us[r.path]){case us.weights:h=Hi;break;case us.rotation:h=zi;break;case us.translation:case us.scale:h=ls;break;default:n.itemSize===1?h=Hi:h=ls;break}let f=s.interpolation!==void 0?pv[s.interpolation]:ws,u=this._getArrayFromAccessor(n);for(let d=0,m=c.length;d<m;d++){let x=new h(c[d]+"."+us[r.path],t.array,u,f);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(x),o.push(x)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Wu(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof zi?Gu:bl;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Mv(i,e,t){let n=e.attributes,s=new tn;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(s.set(new O(c[0],c[1],c[2]),new O(l[0],l[1],l[2])),a.normalized){let h=Wu(Wr[a.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new O,c=new O;for(let l=0,h=r.length;l<h;l++){let f=r[l];if(f.POSITION!==void 0){let u=t.json.accessors[f.POSITION],d=u.min,m=u.max;if(d!==void 0&&m!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(m[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(m[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(m[2]))),u.normalized){let x=Wu(Wr[u.componentType]);c.multiplyScalar(x)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new ln;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function Hp(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){i.setAttribute(a,c)})}for(let o in n){let a=Vu[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return it.workingColorSpace!==gn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${it.workingColorSpace}" not supported.`),yi(i,e),Mv(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?gv(i,e.targets,t):i})}var Ot=15126192,$i=11967366,Mn=15972443,$u=11747880,In=7418655,$n=11097386,fs=3742488,Sv=13981483;var ds=2440786,bv=11870752,Yi=Math.PI/2,qu=new Map;function Ev(i){if(qu.has(i))return qu.get(i);let e=256,t=new Uint8Array(e*e*4),n=131;for(let o=0;o<e;++o)for(let a=0;a<e;++a){n=Math.imul(n,1664525)+1013904223>>>0;let c=(a+.5)/e,l=(o+.5)/e,h=n/4294967296-.5,f=c+.013*Math.sin(l*7)+.003*Math.sin(l*39+c*3),u=Math.min(c,l,1-c,1-l)+h*.006,d=.86+.16*h+.036*Math.sin(39*f+6*l)*Math.cos(32*l);if(i==="wood"&&(d+=.066*Math.sin(131*f)+.045*Math.sin(410*f+3*Math.sin(121*f)),d+=.087*Math.sin(l*Math.PI)-.12*(1-l)),i==="wood"||i==="masonry")d-=.46*Math.exp(-u*50)+.14*Math.exp(-u*12),d+=.24*Math.exp(-(((u-.031)*95)**2))*(l+.24);else if(i==="glaze")d=.56+.43*Math.sin(l*Math.PI)+.026*h;else{let x=l*5%1;d+=.1*x-.32*Math.exp(-x*16)}let m=(o*e+a)*4;t[m]=t[m+1]=t[m+2]=Math.min(255,Math.max(0,d*255)),t[m+3]=255}let s=new An(t,e,e);s.generateMipmaps=!0,s.magFilter=Mt,s.minFilter=Wt,s.anisotropy=4,s.needsUpdate=!0;let r=new St({map:s,roughness:i==="glaze"?.36:.84});return r.onBeforeCompile=o=>{let a="#include <lights_fragment_end>";o.fragmentShader=o.fragmentShader.replace(a,a+`
      vec3 fill = normalize(mat3(viewMatrix)*vec3(.85,.63,-.42));
      float key = max(dot(normal,fill),0.);
      reflectedLight.indirectDiffuse += diffuseColor.rgb*vec3(1.,.96,.89)*(.12+.56*key);
      reflectedLight.directSpecular += vec3(1.,.82,.64)*(.32-roughnessFactor*.34)*
        pow(max(dot(normal,normalize(fill+normalize(vViewPosition))),0.),29.);
    `)},qu.set(i,r),r}function Gt(i){let e=new Map,t=new ft,n=new _n,s=new _n,r=new yn(.5,12,8),o=new yn(.5,7,4),a=new Jt(.5,.5,1,12),c=new Jt(.5,.36,1,14),l=new Jt(.5,.5,1,10,1,!1,0,Math.PI),h=new gt;function f(){return i=Math.imul(i,1664525)+1013904223>>>0,i/4294967296}function u(_,S,C,T,I,L,B,A,N=0,P=0,U=0){e.has(_)||e.set(_,[]),h.position.set(C,T,I),h.rotation.set(N,P,U),h.scale.set(L,B,A),h.updateMatrix();let H=new Ie(S).multiplyScalar(.91+.14*f());e.get(_).push([h.matrix.clone(),H])}let d=(_,...S)=>u([In,$n,fs].includes(_)?s:n,_,...S),m=(_,S,C,T,I,L,B,...A)=>u(Math.max(I,L,B)<.19?o:r,_,S,C,T,I,L,B,...A),x=(..._)=>u(a,..._);function p(){for(let[_,S]of e){let C=Ev(_===s?"wood":_===n?"masonry":_===l?"tile":"glaze"),T=new Un(_,C,S.length);S.forEach(([I,L],B)=>{T.setMatrixAt(B,I),T.setColorAt(B,L)}),T.castShadow=T.receiveShadow=!0,t.add(T)}return t}function g(_,S,C,T,I,L){d(11827294,_,S,C,T,I,L-.067);let B=Math.max(1,Math.round(I/.225)),A=I/B,N=T/Math.max(1,Math.round(T/.51));for(let P=0;P<B;P++)for(let U=-(P%2)*N/2;U<T-.01;U+=N){let H=Math.max(U,0),F=Math.min(U+N,T);for(let V of[-1,1])d([13191981,13455411,12075048,13654067,13191467][Math.floor(f()*5)],_-T/2+(H+F)/2,S-I/2+A*(P+.5),C+V*(L/2-.029),F-H-.015,A-.014,.058+f()*.015)}}function y(_,S,C,T,I,L=!0){for(let A of[-1,1])d($n,_+A*(T/2+.045),S,C,.09,I+.18,.12),d($n,_,S+A*(I/2+.045),C,T,.09,.12);if(!L){for(let A=1;A<4;A++)d($n,_+T*(A/4-.5),S,C,.035,I,.05);for(let A=1;A<5;A++)d($n,_,S+I*(A/5-.5),C,T,.035,.05);return}let B=Math.ceil((T+I)/.42);for(let A=1;A<B;A++){let N=(T+I)*A/B,P=Math.max(0,N-I),U=Math.min(T,N);for(let H of[-1,1])d(12745539,_+H*((P+U)/2-T/2),S+N-(P+U)/2-I/2,C+H*.015,(U-P)*Math.SQRT2,.041,.052,0,0,-H*Math.PI/4)}}function v(_,S,C,T,I,L,B){let A=I/2,N=Math.atan2(L,A),P=Math.hypot(A,L),U=Math.round(T/.255),H=T/U;for(let F of[-1,1]){let V=C+F*A/2;d(9844764,_,S-L/2-.08,V,T,.16,P,F*N),d(In,_,S-L-.15,C+F*(A-.08),T,.18,.15),d(14981724,_,S-L-.19,C+F*(A-.008),T,.035,.03);for(let X=0;X<U;X++){let Q=_-T/2+(X+.5)*H;u(l,X%4===0?15164976:Sv,Q,S-L/2,V,H*.91,P+.04,.22,Yi+F*N,Yi,0),x(9778720,Q,S-L-.01,C+F*A,.18,.064,.18,Yi),x(14780236,Q,S-L-.01,C+F*(A+.037),.118,.022,.118,Yi)}for(let X=1;X<Math.ceil(P/.42);X++){let Q=X/Math.ceil(P/.42);d(12011812,_,S-Q*L+.081,C+F*A*Q,T,.048,.036,F*N)}for(let X=0;X<=B;X++){let Q=_+(X/B-.5)*(T-.18);d($i,Q,S-L/2+.046,V,.196,.23,P+.13,F*N),d(Ot,Q,S-L/2+.166,V,.21,.065,P+.15,F*N),d($i,Q,S-L+.09,C+F*A,.22,.39,.21),d(Ot,Q,S-L+.29,C+F*A,.25,.074,.24)}}d(ds,_,S+.085,C,T,.21,.27),d(Ot,_,S+.208,C,T,.091,.32);for(let F=0;F<=B;F++){let V=_+(F/B-.5)*(T-.18);for(let X of[-1,1])F===0&&X<0||F===B&&X>0||d(Ot,V+X*.29,S+.279,C,.64,.094,.3,0,0,-X*.21);d($i,V,S+.29,C,.22,.37,.34),d(Ot,V,S+.48,C,.26,.086,.38),m(Ot,V,S+.579,C,.18,.22,.21)}}function M(_,S,C){x(In,_,S+.45,C,.035,.47,.035),m(14099734,_,S,C,.54,.71,.54);for(let T=-2;T<=2;T++){let I=.55*Math.sqrt(1-(T*.115/.355)**2);x(T===0?15960884:15026204,_,S+T*.115,C,I,.021,I)}for(let T of[-1,1])x(Mn,_,S+T*.327,C,.24,.065,.24),x(In,_,S+T*.373,C,.18,.04,.18);m(Mn,_,S-.43,C,.118,.12,.118),u(c,bv,_,S-.59,C,.08,.24,.08,Math.PI)}function b(_,S,C){let T=C%2?Ot:11823162;u(c,T,_,.48,S,.57,.56,.57),x(C%2?ds:$n,_,.747,S,.62,.083,.62),x(fs,_,.79,S,.54,.02,.54);for(let I=0;I<10;I++){let L=I*2.4,B=.18+f()*.16,A=_+Math.sin(L)*B,N=S+Math.cos(L)*B;m(I%2?5274425:7836981,A,.94+f()*.15,N,.17,.15,.49,-.6,L);let P=1.135+f()*.16,U=C%2?15885689:16759640;for(let H=0;H<5;H++){let F=H*2*Math.PI/5;m(U,A+.066*Math.cos(F),P+.052*Math.sin(F),N-.048*Math.sin(F),.106,.1,.102)}m(16767866,A,P+.029,N+.032,.087,.086,.087)}}function E(_,S,C,T,I){let L=[15321491,15262157,5344127,12343604,14787380][T%5];m(L,_,S+.178*I,C,.315*I,.35*I,.315*I),x(L,_,S+.333*I,C,.18*I,.096*I,.18*I),x(T%2?ds:Mn,_,S+.38*I,C,.233*I,.049*I,.233*I),x(T%2?ds:In,_,S+.015*I,C,.196*I,.05*I,.196*I),x(T%2?ds:Mn,_,S+.19*I,C,.318*I,.035*I,.318*I);for(let B=-2;B<=2;B++){let A=B*.52;m(T%2?ds:In,_+Math.sin(A)*.144*I,S+.246*I,C+Math.cos(A)*.144*I,.037*I,.044*I,.037*I)}m(Mn,_,S+.432*I,C,.08*I,.083*I,.08*I)}return{box:d,round:x,ball:m,brickwork:g,roof:v,lattice:y,flowers:b,lantern:M,jar:E,finish:p}}function Tv(i,e){let t=["\u84B8\u7B3C\u94FA","\u523A\u6850\u8336\u5E84","\u5FB7\u5316\u74F7","\u9999\u94FA","\u6CC9\u5357\u8336\u884C","\u53E4\u65E9\u7CD5\u70B9"],n=document.createElement("canvas");n.width=512,n.height=128*t.length;let s=n.getContext("2d"),r=new St({roughness:.83});t.forEach((o,a)=>{let c=a*128;s.fillStyle=["#22424d","#64281f","#173b42"][a%3],s.fillRect(0,c,512,128),s.strokeStyle="#d29a51",s.lineWidth=3,s.strokeRect(7,c+7,498,114),s.strokeRect(13,c+13,486,102),s.textBaseline="middle",s.textAlign="center",s.font="bold 79px KaiTi, STKaiti, SimSun, serif",s.fillStyle="#ffe3a3",s.fillText(o.split("").join(" "),256,c+68,392);for(let u of[37,475])s.save(),s.translate(u,c+64),s.rotate(Math.PI/4),s.strokeRect(-10,-10,20,20),s.restore();let l=new un(1.82,.455),h=l.attributes.uv;for(let u=0;u<h.count;u++)h.setY(u,(h.getY(u)+t.length-1-a)/t.length);let f=new Qe(l,r);f.position.set(e[a],3.875,3.297),f.receiveShadow=!0,i.add(f)}),r.map=new nn(n),r.map.colorSpace=ct,r.map.anisotropy=4}function wv(){let{box:i,round:e,brickwork:t,roof:n,lattice:s,flowers:r,lantern:o,jar:a,finish:c}=Gt(7);i($i,0,.105,0,20,.21,8.6);for(let u=0;u<32;u++)i(Ot,-10+(u+.5)*.625,.21,3.705,.615,.145,1.18);t(0,3.33,-3,19.78,6.28,2.02),n(0,7.31,-2.87,20,2.8,.96,5);for(let u of[-1,1]){i($u,u*9.765,2.7,-.2,.42,5.36,7.35);for(let d=0;d<19;d++)for(let m=0;m<14;m++){let x=-3.75+.509*m+d%2*.226;i(d%3?13257260:12796197,u*9.984,1.156+d*.222,x,.04,.205,.49)}i(fs,u*10.012,3.19,1.92,.07,1.36,1.44);for(let d of[-1,1]){i(Ot,u*10.04,3.19+d*.72,1.92,.126,.14,1.68),i(Ot,u*10.04,3.19,1.92+d*.77,.126,1.36,.142);for(let m=-1;m<=1;m++){let x=1.34-Math.abs(m)*.67;i($n,u*10.083,3.19+m*.335,1.92+d*m*.335,.06,.063,x*Math.SQRT2,d*Math.PI/4)}}i($i,u*9.77,.56,-.18,.46,.99,7.46),i(Ot,u*9.77,5.4,-.23,.46,.14,7.42),i($u,u*9,2.85,-.79,1.73,5.5,2.64),n(u*9,6.25,-.87,1.95,2.94,.65,1)}for(let u=-2;u<=2;u++){i(fs,u*3.96,4.55,-1.95,1.36,1.55,.1),s(u*3.96,4.55,-1.847,1.35,1.54);let d=u*3.96;i(fs,d,3.166,-4.04,1.76,1.88,.09),s(d,3.166,-4.131,1.66,1.77,u%2===0);for(let m of[-1,1])i(Ot,d+m*.988,3.166,-4.128,.127,2.205,.194),i(Ot,d,3.166+m*1.043,-4.128,1.88,.133,.19)}i(fs,0,2.86,1.34,19.68,5.24,1.38),t(0,4.89,2.46,19.75,1.62,1.05),n(0,6.22,2,20,3.51,.85,6),i(In,0,4.15,3,19.8,.23,.32),i(Mn,0,4.23,3.169,19.8,.04,.041);let l=3.26,h=[];for(let u=0;u<=6;u++){let d=(u-3)*l;if(t(d,2.975,2.72,.39,4.64,1.16),i($i,d,.71,2.83,.45,.85,1.18),i(Ot,d,1.14,2.91,.47,.12,1.06),i(Ot,d,4.24,3.04,.44,.21,.85),i($i,d,5.08,3.27,.34,.54,.66),i(Ot,d,5.21,3.29,.38,.13,.76),u!==0&&r(d,3.79,u),u===6)break;let m=d+l/2;h.push(m);for(let v of[-1,1])i(In,m+v*1.32,2.19,2.71,.17,3.84,.76),i(Mn,m+v*1.32,3.54,2.75,.19,.079,.81),i(fs,m+v*.98,4.75,3,.51,.79,.07),s(m+v*.98,4.75,3.06,.51,.79,!1);i(fs,m,4.75,3,1.08,.79,.07),s(m,4.75,3.06,1.08,.79),i($n,m,3.88,3.16,2.01,.54,.26);let x=[11810613,13912121,12407085,13447477,11413798,13522490][u];i(x,m,3.435,3.56,2.74,.065,1.19,.415);for(let v=0;v<=8;v++){let M=m+(v-4)*.34;if(i(Mn,M,3.472,3.576,.026,.016,1.19,.415),v===8)break;i(x,M+.17,3.148,4.103,.34,.16,.057),e(x,M+.17,3.085,4.103,.34,.056,.166,Yi),i(Mn,M+.17,3.175,4.14,.34,.025,.023)}i(In,d,3.81,3.62,.106,.115,.82),o(d,3.079,3.94);let p=u%2?1:-1,g=m-.89*p,y=m+.346*p;i(In,g,1.8,2.44,.717,3.04,.19),i(4793115,g,2.2,2.545,.596,1.68,.055),s(g,2.2,2.608,.52,1.58,!1),i($n,g,.86,2.56,.58,.82,.09),i(In,g,.86,2.615,.48,.71,.044),e(Mn,g+.18*p,1.31,2.67,.065,.097,.065,Yi),i(4662040,y,1.83,2.13,1.73,3.1,.15);for(let v=0;v<3;v++){let M=1.11+.637*v;i($n,y,M,2.432,1.76,.099,.564),i(Mn,y,M+.037,2.716,1.74,.022,.021);for(let b=0;b<4;b++)a(y+(b-1.5)*.396,M+.06,2.46,u===2?1:(u+v+b)%5,.84+(b+v+u)%3*.148)}i(In,y,.825,3.404,1.7,1,.708),i($n,y,1.341,3.404,1.79,.123,.809);for(let v of[-1,1])i($n,y+.398*v,.848,3.772,.761,.799,.064),i(In,y+.398*v,.848,3.813,.661,.703,.04),e(Mn,y+.1*v,.918,3.853,.087,.06,.087,Yi);for(let v=-1;v<=1;v++){let M=y+v*.51;if(u===0||u===5)for(let b=0;b<2+(v===0);b++)e(15183455,M,1.496+b*.18,3.434,.457,.177,.457),e(9983020,M,1.565+b*.18,3.434,.465,.024,.465);else a(M,1.42,3.46,u===2?1:u+v,1.19+(v===0?.27:0))}}let f=c();return Tv(f,h),f}function Av(){let{box:i,brickwork:e,lattice:t,round:n,roof:s,ball:r,finish:o}=Gt(4),a=11,c=50/a;for(let l=0;l<a;l++){let h=(l-5)*c;i($i,h,.23,0,c-.006,.46,.68);for(let u=-2;u<=2;u++)i(12823187,h+u*c/5,.309,0,c/5-.018,.269,.719);i(Ot,h,.483,0,c-.006,.076,.764);let f=l%2?1.39:1.07;for(let u of[-1,1])e(h+u*(c+f)/4,1.158,0,(c-f)/2,1.295,.57),i(Ot,h+u*(f/2+.043),1.17,0,.121,1.12,.704);e(h,.615,0,f,.21,.57),e(h,1.708,0,f,.206,.57);for(let u of[-1,1])i(Ot,h,1.163+u*.466,0,f+.25,.102,.762);t(h,1.163,0,f-.11,.773),i(ds,h,1.824,0,c-.008,.081,.75)}for(let l=0;l<=a;l++){let h=c*(l-a/2);e(h,1.08,0,.382,1.687,.898),i($i,h,.24,0,.5,.48,1.03),i(Ot,h,.489,0,.478,.105,.983),i(Ot,h,1.79,0,.478,.155,1.05);for(let f of[-1,1]){i(ds,h,1.272,f*.458,.233,.233,.061,0,0,Math.PI/4),n(Mn,h,1.272,f*.487,.086,.049,.086,Yi);for(let u=0;u<6;u++){let d=u*Math.PI/3;r(Ot,h+.078*Math.sin(d),1.272+.078*Math.cos(d),f*.497,.039,.079,.034,0,0,-d)}}}return s(0,2.1,0,50.48,1.18,.198,11),o()}function Vp(i){return i==="A07"?wv():i==="A04c"?Av():null}var Gp={A05:[[-7.628,2.542,3.555,1.12,1.44],[-4.891,2.519,3.589,1.94,1.42],[8.324,2.519,3.148,1.37,1.13]],A05b:[[-5.095,5.375,3.332,1.05,.935],[-2.168,2.537,3.399,.714,1.1],[7.192,2.537,3.22,.914,1.095]]};function Wp(i,e){if(!Gp[i])return null;let{box:t,round:n,lattice:s,finish:r}=Gt(5);for(let[l,h,f,u,d]of Gp[i])t(3676949,l,h,f,u+.133,d+.125,.042),s(l,h,f+.073,u,d),t(In,l,h,f+.141,.277,.277,.061,0,0,Math.PI/4),t(Mn,l,h,f+.177,.219,.219,.025,0,0,Math.PI/4),t($u,l,h,f+.195,.153,.153,.019,0,0,Math.PI/4),n(Mn,l,h,f+.217,.091,.036,.091,Yi);let o=r(),[a,c]=i==="A05"?[22.2,8.1]:[17.5,8];return o.scale.set(e[0]/a,e[2]/8,e[1]/c),o}var Tt=16771790,$t=15060398,Yn=13217163,Sn=2185549,Zn=1326647,vi=13275205,El=16040810,Rv=1649708,Xp=7418655,Pn=Math.PI,Kn=5.2,Tl=i=>(i-3.5)*Kn;function ha(i,e,t,n,s,r,o,a,c=0){let l=new cs,h=(x,p,g)=>[p*Math.sin(x),t+g*Math.cos(x)],f=32;l.moveTo(-e,t);for(let x=1;x<=f;x++)l.lineTo(...h((x/f-.5)*Pn,e,n));if(c)for(let x=f;x>=0;x--)l.lineTo(...h((x/f-.5)*Pn,e+c,n+c));else l.lineTo(Kn/2,t),l.lineTo(Kn/2,s),l.lineTo(-Kn/2,s),l.lineTo(-Kn/2,t);l.closePath();let u=new Ns(l,{depth:o,bevelEnabled:!1}),d=new St({color:a,roughness:.86}),m=new Un(u,d,8);for(let x=0;x<8;x++)m.setMatrixAt(x,new Ge().makeTranslation(Tl(x),0,r));m.castShadow=m.receiveShadow=!0,i.add(m)}function qp(i,e,t,n,s){let{round:r,ball:o}=i;r(vi,e,t,n,s,.064,s,Pn/2),r(Sn,e,t,n+.042,s*.87,.046,s*.87,Pn/2);for(let a=0;a<8;a++){let c=a*Pn/4;o(El,e+Math.sin(c)*s*.216,t+Math.cos(c)*s*.216,n+.062,s*.11,s*.28,.059,0,0,-c)}o(Tt,e,t,n+.086,s*.22,s*.22,.075)}function $p(i,e){let{box:t}=i,n=3.995,s=e?2.39:2.207;for(let r=0;r<8;r++){let o=Tl(r);t(Yn,o,s,-n,3.58,2.612,.146),t(Zn,o,s,-n-.072,3.273,2.37,.087);for(let a=-1;a<=1;a++){let c=o+a*1.084;for(let l=-6;l<=6;l++)t(l%3===0?3370583:Sn,c,s+l*.166,-n-.155,1,.147,.077,.24);for(let l of[-1,1])t(4555116,c+l*.52,s,-n-.148,.052,2.3,.084)}for(let a of[-1,1])t(Tt,o,s+a*1.267,-n-.14,3.698,.153,.214);t($t,o,s+1.456,-n-.077,3.47,.227,.208),t(vi,o,s+1.472,-n-.2,.177,.177,.044,0,0,Pn/4)}for(let r=-4;r<=4;r++){let o=r*Kn;t($t,o,2.287,-n,.583,4.11,.313),t(Tt,o,2.24,-n-.166,.427,3.627,.079);for(let a of[.492,4.045])t(Yn,o,a,-n-.083,.725,.244,.323)}}function Cv(){let i=Gt(803),{box:e,round:t,ball:n,jar:s,finish:r}=i;e(Yn,0,.105,0,43,.21,8.6),e($t,0,2.37,-1.31,42.87,4.4,5.37),$p(i,!1),e(Xp,0,2.15,1.42,41.6,3.9,.18);for(let a=0;a<8;a++){let c=Tl(a);e(15257511,c,.245,2.845,Kn-.014,.09,2.86),e(Rv,c,2.157,1.555,5.13,3.756,.14);let l=a%3===0?3695964:Sn;for(let h of[-1,1]){let f=c+h*.418,u=c+h*1.56;e(Sn,f,1.543,1.73,.814,2.49,.166),e(Zn,f,.734,1.836,.637,.61,.076),e(l,f,.734,1.889,.55,.523,.04),e(a%2?7688763:4674643,f,1.906,1.828,.649,1.54,.049);for(let d=-1;d<=1;d++)e(Sn,f,1.926+d*.4,1.881,.69,.041,.061);e(Zn,f,1.902,1.894,.053,1.58,.041),t(El,c+h*.147,1.42,1.956,.042,.42,.042);for(let d of[-.2,.2])t(vi,c+h*.147,1.42+d,1.908,.058,.135,.058,Pn/2);e(l,u,.59,1.855,1.39,.58,.575),e(Zn,u,.59,2.15,1.22,.4,.043),e(vi,u,.59,2.18,.214,.214,.044,0,0,Pn/4),e(4796710,u,1.762,1.645,1.39,1.804,.065);for(let d=0;d<3;d++){let m=.915+d*.565;e(Xp,u,m,1.869,1.4,.064,.57),e(vi,u,m,2.14,1.407,.053,.056);for(let x=-1;x<=1;x++){let p=u+x*.406;if((a+d+(h>0))%3===0)for(let g=0;g<3;g++)e([10113073,13737050,7900793][(g+d)%3],p,m+.106+g*.135,1.91,.354,.126,.329),e(Tt,p,m+.106+g*.135,2.078,.117,.06,.014);else s(p,m+.04,1.934,(a+d+x+5)%5,.85+(x===0?.165:0))}}for(let d of[-.699,.699])e(Sn,u+d,1.53,2.08,.09,2.49,.165);for(let d of[-.22,.22])e(l,u+d,1.82,2.138,.04,1.8,.054)}e(Zn,c,2.729,1.99,4.72,.148,.449),e(El,c,2.793,2.21,4.66,.025,.028);for(let h=-5;h<=5;h++){let f=c+h*.415;e(a%2?14000741:12418630,f,3.099,1.843,.364,.49,.075);for(let u of[-1,1])e(l,f,3.1,1.905,.401,.035,.067,0,0,u*Pn/4)}e(Sn,c,3.453,1.859,4.816,.225,.372),t(vi,c,3.56,2.86,.053,.871,.053),n(16767890,c,3.054,2.86,.39,.418,.39);for(let h of[-1,1])t(vi,c,3.05+h*.189,2.86,.221,.055,.221);e(Yn,c,3.713,3.889,.533,.649,.634),e(Tt,c,3.736,4.16,.414,.605,.167),qp(i,c,3.74,4.255,.327);for(let h=-2;h<=2;h++)e($t,c+h*1.031,.192,4.12,1.022,.241,.353);e(Zn,c,4.555,3.983,4.23,.377,.089);for(let h of[-1,1])e(vi,c,4.555+h*.163,4.03,4.255,.025,.021);for(let h=-4;h<=4;h++)e(14923642,c+h*.437,4.557,4.045,.155,.155,.037,0,0,Pn/4),e(Sn,c+h*.437,4.557,4.069,.075,.075,.031,0,0,Pn/4)}for(let a=-4;a<=4;a++){let c=a*Kn;e($t,c,2.148,3.56,1.003,3.903,1.068);for(let[l,h,f,u,d]of[[.416,1.39,.427,1.388,Yn],[.684,1.302,.131,1.33,Tt],[.806,1.137,.136,1.232,$t],[2.472,1.093,.128,1.219,Yn],[2.623,1.26,.178,1.335,Tt],[2.759,1.374,.112,1.366,$t],[3.968,1.32,.189,1.34,Tt],[4.116,1.389,.104,1.395,Yn]])e(d,c,l,3.56,h,f,u);for(let l of[-1,0,1])e(14205860,c+l*.282,1.638,4.102,.18,1.368,.041),e(Tt,c+l*.282,1.639,4.129,.112,1.351,.067),e(Tt,c+l*.282,3.335,4.1,.111,.84,.085)}for(let a of[-1,1]){e($t,a*21,2.239,2.325,.82,4.108,2.164);for(let c=0;c<4;c++){let l=-3.134+c*1.919;e(Yn,a*21.438,2.303,l,.094,2.35,1.443),e(Zn,a*21.483,2.303,l,.056,2.15,1.249);for(let h=-6;h<=6;h++)e(Sn,a*21.525,2.308+h*.15,l,.085,.118,1.17,0,0,a*.32);for(let h of[-1,1])e(Tt,a*21.494,2.3+h*1.129,l,.197,.14,1.55)}}for(let[a,c,l,h]of[[4.116,.35,8.38,$t],[4.301,.128,8.52,Tt],[4.556,.425,7.94,$t],[4.819,.119,8.26,Yn],[4.939,.122,8.544,Tt]])e(h,0,a,0,42.986,c,l);let o=r();return ha(o,2.103,2.735,.785,4.09,3.039,.857,$t),ha(o,2.077,2.744,.757,0,3.8,.248,Tt,.173),ha(o,2.251,2.751,.927,0,3.86,.133,Yn,.059),o}function Iv(i,e,t){let{box:n,ball:s}=i;n(Yn,e,1.119,3.759,1.197,.401,.584),n(Tt,e,1.301,3.759,1.289,.101,.633),n(12027988,e,1.089,4.058,.937,.184,.047),n(Zn,e,1.339,3.764,1.058,.027,.468);for(let r=0;r<13;r++){let o=r*2.4+t,a=e+Math.cos(o)*(.31+r*.022),c=3.796+.31*Math.sin(o),l=1.466+.135*Math.cos(o*4);s(r%3?4814130:6917432,a,l-.091,c,.155,.239,.444,-.44,o);let h=[15683435,16750738,12069719,16765849][(r+t)%4];for(let f=0;f<5;f++){let u=2*Pn*f/5;s(h,a+Math.sin(u)*.071,l+Math.cos(u)*.056,c+.055-Math.cos(u)*.042,.111,.119,.11)}if(s(16764765,a,l+.035,c+.1,.079,.087,.074),r%4===0)for(let f=0;f<5;f++)s(f%2?6920246:3498297,a+.048*Math.sin(f*3.45),1.35-f*.122,4.103,.133,.233,.112,.36,0,.41*(f%2?1:-1))}}function Pv(){let i=Gt(804),{box:e,ball:t,round:n,finish:s}=i;e(Tt,0,.132,0,43,.264,8.6),e($t,0,2.413,-1.094,42.872,4.506,5.796),$p(i,!0),e(Zn,0,2.302,1.831,41.59,4.195,.168);for(let o=0;o<8;o++){let a=Tl(o);e(5013617,a,3.503,2.013,4.36,1.038,.193);for(let c=-5;c<=5;c++){let l=c*Pn/12;e(Zn,a+1.002*Math.sin(l),3.09+.477*Math.cos(l),2.13,.064,Math.hypot(2.1*Math.sin(l),1.006*Math.cos(l)),.109,0,0,-Math.atan2(2.1*Math.sin(l),Math.cos(l)))}e(Sn,a,3.148,2.212,4.48,.161,.357);for(let c=-2;c<=2;c++){let l=a+c*.863;e(Sn,l,1.664,2.032,.79,2.667,.203),e(Zn,l,1.888,2.151,.7,2.121,.098);for(let h=0;h<15;h++)e(c%2?3763799:2910296,l,.943+h*.137,2.211,.637,.115,.092,-.365);n(El,l+.29,1.632,2.301,.063,.087,.063,Pn/2)}for(let c=0;c<14;c++){let l=a+(c-6.5)*.324;n(Sn,l,.8,3.526,.074,.988,.074),t(4092247,l,.69,3.526,.142,.38,.142);for(let h of[-1,1])n(vi,l,.75+h*.27,3.526,.132,.068,.132)}e(Sn,a,.342,3.528,Kn,.176,.276),e(Sn,a,1.239,3.528,Kn,.122,.24),e(vi,a,1.322,3.528,Kn,.067,.268);for(let c=-10;c<=10;c++){let l=c*.248,h=Math.exp(-(l*l)*1.11),f=.402+.74*h;e($t,a+l,4.537+f/2,2.573,.25,f,.688),e(Tt,a+l,4.52+f,2.612,.326,.129,.833,0,0,Math.atan(-1.64*l*h))}e($t,a,4.501,2.931,.512,.872,.349),qp(i,a,4.784,3.144,.598)}for(let o=-4;o<=4;o++){let a=o*Kn;e($t,a,2.668,2.416,.82,5.142,1.095),e(Tt,a,2.667,3,.559,3.826,.149),e(Yn,a,2.744,3.083,.285,3.355,.078),e($t,a,3.043,3.092,.211,2.553,.081),e($t,a,.813,3.399,.551,1.211,.738);for(let[c,l,h]of[[.49,1.03,.38],[3.25,1,.17],[4.44,1.06,.21],[5.24,1.041,.14],[5.391,.805,.17]])e(Tt,a,c,2.431,l,h,1.387);t(Tt,a,5.726,2.441,.457,.55,.457),Math.abs(o)<4&&Iv(i,a,o+4),e(Tt,a,4.722,-.78,.189,.264,6.63)}for(let o of[-1,1]){e($t,o*20.98,2.415,1.66,.782,4.31,2.629),e(Tt,o*21.11,4.68,-.63,.559,.416,7.297);for(let a=0;a<3;a++){let c=-2.856+a*2.122;e(Zn,o*21.423,2.374,c,.083,2.457,1.54);for(let l=-7;l<=7;l++)e(Sn,o*21.478,2.367+l*.149,c,.094,.129,1.441,0,0,o*.33);for(let l of[-1,1])e(Tt,o*21.476,2.361+l*1.266,c,.166,.137,1.758)}}e(7768423,0,4.578,-.72,42.465,.137,6.782),e(Tt,0,4.706,-4.091,42.912,.365,.295);for(let o=-64;o<=64;o++)e(8624245,o*.321,4.673,-.709,.062,.074,6.632);let r=s();return ha(r,2.182,3.166,.952,4.62,1.811,1.13,$t),ha(r,2.162,3.163,.93,0,2.83,.303,Tt,.148),r}function Yp(i){return i==="A08"?Cv():i==="A08b"?Pv():null}var Zs=15908709,ps=15323570,Xr=11900799,Ys=7418655,$r=9840929,Lv=2570306,qr=11097386,Dv=3742488,Ks=Math.PI;function Zp(i){if(i!=="A04b")return null;let{box:e,brickwork:t,round:n,ball:s,lantern:r,lattice:o,roof:a,finish:c}=Gt(402),l=2.946;e(Xr,0,.145,0,24.07,.29,6.283),e(ps,0,.305,0,24,.055,6.223),e($r,0,2.24,0,23.72,3.83,3.786),t(0,2.466,0,23.721,2.994,3.966),e(Xr,0,.62,0,23.88,.694,4.046),e(ps,0,.962,0,23.916,.096,4.15),a(0,5.01,0,24.1,6.32,1.193,8);for(let h of[-1,1]){for(let f=0;f<17;f++){let u=1.11+.215*f,d=Math.min(3.974,(4.833-u)*5.226),m=Math.ceil(d/.566);for(let x=0;x<m;x++)e((x+f)%3===0?12206374:13126701,h*11.88,u,((x+.5)/m-.5)*d,.069,.2,d/m-.013)}e(Dv,h*11.93,2.22,0,.087,1.642,1.979);for(let f of[-1,1])e(ps,h*11.965,2.22+f*.833,0,.142,.139,2.129),e(ps,h*11.965,2.22,f*.995,.142,1.62,.142),e(Ys,h*12,2.215,f*.468,.057,1.569,.1);for(let f=-3;f<=3;f++)e(qr,h*12.005,2.22,f*.222,.085,1.588,.046);for(let f=-2;f<=2;f++)e(qr,h*12.005,2.22+f*.266,0,.085,.047,1.965);for(let f=0;f<32;f++){let u=(f-15.5)*.748;e(f%3?13019537:Xr,u,.213,h*2.569,.741,.22,1.16),e(Ys,u,3.603,h*2.488,.102,.117,1.255),e(Zs,u,3.609,h*3.121,.057,.054,.02)}e(Ys,0,3.405,h*2.723,23.981,.307,.292);for(let f of[-1,1])e(qr,0,3.404+f*.138,h*2.723,23.977,.044,.36);for(let f=0;f<=8;f++){let u=(f-4)*l;e(Xr,u,.456,h*2.75,.547,.3,.563),e(ps,u,.641,h*2.75,.567,.103,.592),n(Xr,u,.773,h*2.75,.494,.163,.494),n(ps,u,1.93,h*2.75,.388,2.313,.388),n(Xr,u,2.955,h*2.75,.438,.11,.438);for(let[d,m,x]of[[.47,3.07,$r],[.63,3.175,Ys],[.87,3.265,$r]])e(x,u,m,h*2.75,d,.133,.466),e(Zs,u,m,h*2.99,d*.57,.026,.023);e(qr,u,3.459,h*2.755,.309,.203,.912),e(14919749,u,3.469,h*3.21,.209,.108,.024)}for(let f=0;f<8;f++){let u=(f-3.5)*l,d=h<0&&f%3===1;if(!(h>0&&f===0)){let x=d?1.822:1.518,p=d?1.661:2.018,g=d?2.655:1.523;e(Ys,u,p,h*2.008,x+.203,g+.117,.116);for(let y of[-1,1])e(ps,u+y*(x*.5+.084),p,h*2.076,.119,g+.176,.19),e(ps,u,p+y*(g*.5+.058),h*2.102,x+.319,.118,.208);if(d)for(let y of[-1,1]){let v=u+y*.456;e(qr,v,p,-2.108,.894,g-.016,.108),e(Ys,v,.772,-2.166,.743,.678,.062),e(15445593,v,2.116,-2.166,.691,1.403,.054),o(v,2.125,-2.217,.631,1.308),n(Zs,u+y*.133,1.23,-2.21,.125,.08,.125,Ks/2)}else e(f%3?4725529:6694426,u,p,h*2.097,1.505,1.512,.106),o(u,p,h*2.198,1.364,1.359),e(Ys,u,p,h*2.265,.384,.384,.082,0,0,Ks/4),e(Zs,u,p,h*2.313,.303,.303,.031,0,0,Ks/4),e($r,u,p,h*2.333,.237,.237,.031,0,0,Ks/4),s(Zs,u,p,h*2.365,.123,.123,.078)}e(Lv,u,3.402,h*2.879,1.959,.19,.047);for(let x=-4;x<=4;x++)e(Zs,u+x*.204,3.402,h*2.906,.074,.074,.021,0,0,Ks/4);r(u+(f%2?.916:-.916),2.576,h*2.743)}}return c()}function Kp(i){if(i!=="A04a")return null;let{box:e,ball:t,finish:n}=Gt(401);for(let s of[-1,1])for(let r of[-9,-6.64,-5.45,-3.461,2.724,3.806]){let o=r===-9||r===-3.461,a=o?.395:.552,c=o?.774:.954,l=s===1?o?.196:.282:o?-.297:-.377;e(3415575,r,c,l,a,a,.058);for(let h of[-1,1]){e($r,r,c+h*a*.474,l+s*.042,a+.04,.054,.069),e($r,r+h*a*.474,c,l+s*.042,.054,a,.069);for(let f of[-1,0,1]){let u=(f===0?.924:.462)*a;e(13067318,r+f*a*.231,c+f*h*a*.231,l+s*(.079+h*.006),u*Math.SQRT2,.037,.038,0,0,-h*Ks/4)}}e(qr,r,c,l+s*.1,a*.339,a*.339,.056,0,0,Ks/4),t(Zs,r,c,l+s*.132,a*.146,a*.146,.049)}return n()}function Nv(){let i=document.createElement("canvas");i.width=i.height=768;let e=i.getContext("2d");e.translate(384,384);let t=e.createRadialGradient(-37,-60,32,0,0,382);t.addColorStop(0,"#fff8e0"),t.addColorStop(.82,"#f8e6be"),t.addColorStop(1,"#c39259"),e.fillStyle=t,e.fillRect(-384,-384,768,768);for(let r of[219,225,324,361])e.strokeStyle=r<300?"#c08c56":"#633622",e.lineWidth=r===225?4:2,e.beginPath(),e.arc(0,0,r,0,2*Math.PI),e.stroke();e.fillStyle="#3e221b",e.font="bold 72px Georgia, serif",e.textAlign="center",e.textBaseline="middle";let n=["XII","I","II","III","IV","V","VI","VII","VIII","IX","X","XI"];for(let r=0;r<60;r++)r%5===0?(e.fillText(n[r/5],0,-271,122),e.fillRect(-6,-354,12,26)):e.fillRect(-2,-352,4,17),e.rotate(Math.PI/30);let s=new nn(i);return s.colorSpace=ct,s.anisotropy=8,new St({map:s,roughness:.82})}function Jp(i,e,t,n){let s=new cs;s.moveTo(0,-.14),s.lineTo(-e,.04),s.lineTo(-e*.47,i*.58),s.lineTo(-e*1.2,i*.74),s.lineTo(0,i),s.lineTo(e*1.2,i*.74),s.lineTo(e*.47,i*.58),s.lineTo(e,.04),s.closePath();let r=new Ns(s,{depth:.018,bevelEnabled:!1}),o=new Qe(r,t);return o.position.z=n,o}function jp(i,e){let t=new ft;t.scale.set(e[0]/5,e[2]/17.2,e[1]/5);let n=new St({color:5846564,roughness:.58}),s=new St({color:13998146,roughness:.4}),r=new St({color:3415835,roughness:.46}),o=new Qe(new Jt(1.077,1.077,.236,64),n);o.rotation.x=Math.PI/2;let a=new Qe(new Io(.948,64),Nv());a.position.z=.12;let c=new Qe(new Go(.995,.061,10,64),s);c.position.z=.123;let l=new Qe(new yn(.078,16,10),s);l.position.z=.204;let h=Jp(.598,.057,r,.137),f=Jp(.832,.033,r,.17),u=[];for(let x=0;x<4;x++){let p=new ft,g=new ft;p.rotation.y=x*Math.PI/2,g.position.set(0,10.874,x%2?1.729:1.758);let y=h.clone(),v=f.clone();g.add(o.clone(),a.clone(),c.clone(),l.clone(),y,v),u.push([y,v]),p.add(g),t.add(p)}i.add(t);let d=-1;function m(){let x=Math.floor(Date.now()/6e4);if(x===d)return;d=x;let p=new Date;for(let[g,y]of u)g.rotation.z=-(p.getHours()+p.getMinutes()/60)*Math.PI/6,y.rotation.z=-p.getMinutes()*Math.PI/30}return m(),m}var kn=7418655,Mi=11097386,ua=3742488,Qt=15972443,Zi=11967366,dt=15126192,fa=12536107,Yu=2118469,Hn=Math.PI/2,Uv={A06:{seed:61,width:27,names:["\u5317\u8857\u997C\u94FA","\u7CD6\u574A","\u871C\u996F\u884C","\u9762\u7EBF\u94FA","\u82B1\u751F\u7CD6"],kinds:["cake","box","fruit","pack","cake"],cloth:[13188668,14373953,12728642,13517886,12793653],walls:[0,1.92,1.75,0,0],offset:[0,-1,-1,0,0],ridge:6.34},A06b:{seed:62,width:27,names:["\u7EA2\u7816\u8336\u94FA","\u767D\u74F7\u574A","\u6854\u7EA2\u7CD5","\u56DB\u679C\u94FA"],kinds:["tin","porcelain","cake","fruit"],cloth:[12271680,15837753,14572619,14057882],walls:[2.22,2.22,2.22,2.22],offset:[1,1,1,1],ridge:6.88},A07b:{seed:72,width:23,names:["\u6C38\u6625\u9999","\u6DA6\u997C\u94FA","\u84B8\u70B9\u94FA","\u9C9C\u679C\u884C"],kinds:["incense","pack","steam","fruit"],cloth:[11808552,13451321,11871266,13386288],walls:[2.04,1.81,2.13,1.84],offset:[1,1,1,1],ridge:6.2}};function Fv(i,e,t){let n=document.createElement("canvas");n.width=512,n.height=128*e.length;let s=n.getContext("2d"),r=[],o=[],a=[];e.forEach((f,u)=>{s.save(),s.translate(0,u*128),s.fillStyle=["#50241a","#213f40","#60291a"][u%3],s.fillRect(0,0,512,128),s.strokeStyle="#ca8c44",s.lineWidth=3,s.strokeRect(7,7,498,114),s.strokeRect(14,14,484,100),s.fillStyle="#ffe2a2",s.font="bold 79px KaiTi, STKaiti, SimSun, serif",s.textBaseline="middle",s.textAlign="center",s.fillText(f.split("").join(" "),256,67,382);for(let g of[44,468])s.beginPath(),s.arc(g,64,14,0,Math.PI*2),s.stroke(),s.fillRect(g-5,59,10,10);s.restore();let d=t[u],m=u*4,x=1-(u+1)/e.length,p=1-u/e.length;r.push(d-.99,3.94,3.358,d+.99,3.94,3.358,d+.99,4.435,3.358,d-.99,4.435,3.358),o.push(0,x,1,x,1,p,0,p),a.push(m,m+1,m+2,m,m+2,m+3)});let c=new nn(n);c.colorSpace=ct,c.anisotropy=4;let l=new ht;l.setAttribute("position",new Ve(r,3)),l.setAttribute("uv",new Ve(o,2)),l.setIndex(a),l.computeVertexNormals();let h=new Qe(l,new St({map:c}));h.receiveShadow=!0,i.add(h)}function em(i,e,t,n,s,r){let{box:o,round:a,lattice:c}=i;o(ua,e,t,n,s+.17,r+.17,.077),c(e,t,n+.077,s,r);for(let l of[-1,1])o(dt,e+l*(s/2+.137),t,n+.065,.115,r+.385,.21),o(dt,e,t+l*(r/2+.137),n+.065,s+.16,.115,.21);o(kn,e,t,n+.142,.297,.297,.07,0,0,Math.PI/4),o(Qt,e,t,n+.185,.214,.214,.044,0,0,Math.PI/4),a(11417890,e,t,n+.218,.14,.034,.14,Hn),a(Qt,e,t,n+.24,.065,.027,.065,Hn)}function Ov(i,e,t){let{box:n,round:s,brickwork:r,roof:o}=i,{width:a,ridge:c,names:l}=e,h=l.length,f=(a-.44)/h,u=4.72;n(Zi,0,.1,0,a,.2,8.6);let d=Math.round(a/.59);for(let m=0;m<d;m++)n(dt,((m+.5)/d-.5)*a,.203,3.05,a/d-.012,.137,2.49);n(ua,0,2.42,-1.08,a-.44,4.47,5.28),r(0,2.5,-3.775,a-.5,4.62,.39),n(Zi,0,.59,-3.81,a-.43,.87,.44),n(dt,0,1.01,-3.81,a-.42,.096,.49);for(let m=0;m<=h;m++){let x=(m-h/2)*f;if(n(fa,x,2.533,-3.949,.29,4.21,.236),n(Zi,x,.672,-3.966,.338,.885,.293),n(dt,x,1.133,-3.968,.379,.113,.347),n(dt,x,4.327,-3.969,.38,.117,.317),m===h)break;let p=x+f/2;n(ua,p,2.827,-4.016,1.835,1.43,.107),i.lattice(p,2.827,-4.105,1.709,1.3,m%2===0);for(let g of[-1,1])n(dt,p+g*.989,2.827,-4.08,.132,1.715,.164),n(dt,p,2.827+g*.778,-4.093,1.862,.142,.205)}n(kn,0,4.401,2.205,a-.44,.55,1.945),n(Mi,0,4.537,3.15,a-.42,.11,.19),n(Qt,0,4.449,3.158,a-.41,.036,.159),n(5907225,0,4.695,-.49,a-.44,.19,6.97),o(0,c,-.424,a-.19,7.498,c-u,h);for(let m of[-1,1]){let x=(a/2-.237)*m;n(12023638,x,2.774,-.423,.283,3.64,7.025);let p=18+Math.ceil((c-u)/.202);for(let g=0;g<p;g++){let y=1.049+(g+.5)*.202,v=Math.min(3.51,3.748*(c-y+.08)/(c-u));for(let M=-3.51-g%2*.251;M<v;M+=.502){let b=Math.max(M,-v),E=Math.min(M+.502,v);E-b<.035||n([12928040,13652017,fa][g%3],x+m*.15,y,-.424+(E+b)/2,.047,.19,E-b-.016)}}n(Zi,x,.575,-.42,.344,.89,7.13),n(dt,x,1,-.42,.399,.129,7.16);for(let g=-5;g<=5;g++)n(14006166,x+.17*m,.582,-.42+g*.64,.053,.628,.62);n(ua,x+.177*m,2.927,-.424,.089,1.33,1.33);for(let g of[-1,1]){n(dt,x+.192*m,2.927+g*.73,-.424,.172,.15,1.611),n(dt,x+.192*m,2.927,-.424+g*.73,.172,1.321,.15);for(let v=-2;v<=2;v++){let M=v*.22;n(Mi,x+.237*m,2.927+M,-.424+M*g,.051,.048,Math.SQRT2*(1.325-2*Math.abs(M)),g*Math.PI/4)}let y=Math.hypot(3.74,c-u);n(dt,x+.089*m,(c+u)/2-.13,-.424+g*1.87,.285,.266,y,g*Math.atan2(c-u,3.74))}s(Qt,x+.284*m,2.927,-.424,.205,.07,.205,0,0,Hn)}if(t==="A06"){r(0,6.177,-3.661,a-.89,3.145,.421),n(dt,0,7.705,-3.68,a-.71,.205,.607);for(let m=0;m<=h;m++){let x=(m-h/2)*(a-1.105)/h;n(Zi,x,6.258,-3.685,.355,3.392,.615),n(dt,x,7.8,-3.685,.442,.191,.713),m<h&&em(i,x+(a-1.105)/h/2,7.025,-3.436,.797,.536)}}else if(t==="A06b")for(let m=0;m<h;m++){let x=(m-(h-1)/2)*f;for(let p of[-1,1])for(let g=0;g<6;g++){let y=g/6,v=(g+1)/6,M=.541*(v**4-y**4),b=c+.304+.541*(v**4+y**4)/2,E=x+p*(y+v)*f/4,_=b-c-.144;n(2704218,E,c+.127+_/2,-.424,f/12+.008,_,.215),n(dt,E,b,-.424,Math.hypot(f/12,M)+.044,.131,.289,0,0,p*Math.atan2(M,f/12))}}}function Bv({box:i,round:e,ball:t},n,s){for(let a=0;a<11;a++){let c=s*2*(1-Math.pow(a/11,.81));i(a%2?fa:13455409,n,4.64+a*.19,3.168,c,.195,.341)}let o=2.071;for(let a of[-1,1]){let c=a*Math.atan2(-o,s),l=Math.hypot(o,s);i(12139808,n+a*s/2,5.667,1.44,l,.21,4.142,0,0,c);for(let h=0;h<16;h++)e(h%3?14373155:15296822,n+a*s/2,5.795,-.512+h*.258,.194,l,.215,0,0,c+Hn);i(Zi,n+a*s/2,5.654,3.544,l+.075,.346,.275,0,0,c),i(dt,n+a*s/2,5.826,3.591,l+.134,.128,.31,0,0,c),i(dt,n+a*(s+.027),4.886,3.575,.46,.138,.315,0,0,a*.572),t(dt,n+a*(s+.218),5.058,3.575,.137,.236,.284)}i(dt,n,6.806,1.504,.219,.21,4.42),i(Zi,n,6.838,3.663,.239,.463,.272),i(dt,n,7.042,3.663,.287,.113,.308),t(dt,n,7.184,3.663,.182,.226,.182),i(dt,n,6.196,3.37,.369,.369,.141,0,0,Math.PI/4),e(Qt,n,6.196,3.46,.229,.041,.229,Hn)}function kv({box:i,round:e},t,n,s){let r=Math.ceil(n/.333),o=n/r,a=.412;for(let c=0;c<r;c++){let l=t+(c-(r-1)/2)*o;i(s,l,3.557,3.549,o+.002,.069,1.364,a),i(16764036,l-o/2,3.593,3.566,.023,.012,1.356,a),i(s,l,3.225,4.18,o,.159,.052),e(s,l,3.145,4.18,o,.053,.188,Hn),i(Qt,l,3.254,4.219,o,.024,.019)}for(let c of[-1,1])i(kn,t+c*(n/2-.037),3.435,3.555,.061,.08,1.311,a),e(Qt,t+c*n/2,3.238,4.148,.087,.051,.087,0,0,Hn)}function Hv(i,e,t,n,s,r){let{box:o,round:a,ball:c,jar:l}=i,h=[14981705,16767884,13190702,13998945];if(s==="fruit"){a(Mi,e,t+.043,n,.537,.086,.48);for(let f=0;f<4;f++)c(f===0?15967033:15366177,e+Math.cos(f*Hn)*.131,t+.145,n+Math.sin(f*Hn)*.126,.188,.18,.188);c(16758830,e,t+.286,n,.208,.199,.208),c(Yu,e+.06,t+.38,n,.132,.034,.064,0,0,.57)}else if(s==="steam")for(let f=0;f<2+r%3;f++)a(15972443,e,t+.074+.15*f,n,.496,.15,.496),a(10442282,e,t+.139+.15*f,n,.498,.022,.498);else if(s==="porcelain")l(e,t,n,r%2?1:2,1.207);else if(s==="tin"||s==="incense"){let f=[Yu,10039065,12092990][r%3],u=s==="tin"?.428:.39;if(a(f,e,t+u/2,n,.329,u,.329),a(Qt,e,t+.037,n,.338,.05,.338),a(Qt,e,t+u-.015,n,.346,.068,.346),o(dt,e,t+.196,n+.163,.114,.173,.017),o(fa,e,t+.196,n+.18,.064,.064,.018,0,0,Math.PI/4),s==="incense")for(let d=-3;d<=3;d++)o(d%2?15903574:13526819,e+d*.035,t+.624,n,.025,.556+d%3*.032,.025,0,0,-d*.051)}else for(let f=0;f<2+r%2;f++){let u=t+.096+f*.193,d=s==="cake"?16037705:h[(r+f)%4];o(d,e,u,n,.44,.185,.407),o(11351585,e,u,n,.056,.193,.419),o(11618085,e,u,n,.447,.046,.416),o(dt,e,u,n+.218,.098,.098,.02,0,0,Math.PI/4)}}function Qp(i,e,t,n,s){let{box:r,round:o}=i,a=3.325,c=s==="A06";for(let h of[-1,1])for(let f of[-1,1])r(kn,e+h*(t/2-.119),.77,a+f*.291,.105,1.024,.118),r(Qt,e+h*(t/2-.119),.344,a+f*.291,.114,.043,.127);if(r(Mi,e,1.339,a,t,.13,.849),r(Qt,e,1.346,a+.431,t-.077,.024,.021),r(kn,e,.584,a,t-.162,.1,.657),c)for(let h of[-1,1])r(Mi,e+h*t*.282,.929,a+.284,.079,.868,.085,0,0,h*.693);else{r(kn,e,.868,a,t-.202,.735,.621);let h=t>1.94?3:2,f=(t-.28)/h;for(let u=0;u<h;u++){let d=e+(u-(h-1)/2)*f;r(Mi,d,.893,a+.33,f-.03,.706,.063),r(kn,d,.893,a+.37,f-.127,.585,.036),r(Qt,d,.914,a+.402,.218,.218,.035,0,0,Math.PI/4),o(Mi,d,.914,a+.432,.168,.03,.168,Hn),o(Qt,d,.914,a+.463,.066,.049,.066,Hn)}}let l=Math.floor((t-.039)/.553);for(let h=0;h<l;h++)Hv(i,e+(h-(l-1)/2)*.551,1.408,a,n,h)}function zv(i,e,t,n,s,r,o){let{box:a,round:c,lattice:l,lantern:h}=i,f=n>3.28?.557:.389,u=n-2*(f+.109);for(let d of[-1,1]){let m=t+d*(n/2-f/2-.075);a(kn,m,1.982,2.8,f+.139,3.43,.281),a(6304281,m,2.221,2.957,f,1.839,.066),l(m,2.221,3.01,f-.117,1.71,s%2===0),a(Mi,m,.775,2.99,f-.027,.873,.107),a(kn,m,.777,3.052,f-.117,.754,.059),c(Qt,m,1.127,3.117,.08,.067,.08,Hn);let x=t+d*(n/2-.045);a(kn,x,2.253,2.382,.133,3.96,1.72),a(dt,x,.426,2.907,.198,.326,.715),a(Mi,x,3.845,3.359,.128,.164,.943),(d===-1||e!=="A06"||s===4)&&h(x,3.102,3.728)}a(ua,t,1.991,1.593,n,3.536,.194);for(let d=0;d<3;d++){let m=1.079+d*.69;a(Mi,t,m,1.976,u,.083,.624),a(Qt,t,m+.028,2.291,u,.022,.014);let x=Math.floor(u/.433);for(let p=0;p<x;p++){let g=t+(p-(x-1)/2)*.433,y=[13599036,15321491,Yu,12929074][(d+p+s)%4];(s+d)%2===0?(c(y,g,m+.258,2,.317,.418,.324),c(Qt,g,m+.469,2,.323,.057,.328),a(dt,g,m+.262,2.162,.122,.182,.021)):(a(y,g,m+.22,2.03,.344,.355,.342),a(dt,g,m+.231,2.216,.116,.192,.02),a(12334112,g,m+.232,2.235,.076,.076,.019,0,0,Math.PI/4))}}for(let d of[-1,1])a(kn,t+d*u/2,1.924,1.96,.098,3.277,.643);if(e==="A06b")for(let d of[-1,1]){let m=t+d*n*.226;a(Qt,m,3.228,2.703,.024,.903,.024),a(16765048,m,2.834,2.703,.193,.343,.191);for(let x of[-1,1])a(kn,m,2.834+x*.182,2.703,.242,.048,.242);Qp(i,m,n*.411,r,e)}else Qp(i,t,Math.min(n-.49,2.526),r,e);a(kn,t,4.184,3.207,2.081,.621,.277),kv(i,t,n-.54,o)}function tm(i){let e=Uv[i];if(!e)return null;let t=Gt(e.seed),{box:n,round:s,brickwork:r,flowers:o,jar:a,finish:c}=t,{width:l,names:h,offset:f,walls:u,cloth:d,kinds:m}=e,x=(l-.44)/h.length,p=[];Ov(t,e,i);for(let y=0;y<=h.length;y++){let v=(y-h.length/2)*x;if(r(v,2.767,2.507,.367,3.665,1.155),n(Zi,v,.657,2.668,.422,.821,.927),n(dt,v,.389,2.676,.471,.279,.956),n(dt,v,1.077,2.676,.461,.118,.956),n(dt,v,4.192,3.078,.444,.507,.285),n(fa,v,4.192,3.222,.322,.344,.051),s(Qt,v,4.192,3.263,.19,.045,.19,Hn),y===h.length)break;let M=v+x/2,b=u[y],E=f[y],_=M+E*b/2;if(p.push(_),b){let S=M-E*(x-.361-b)/2;if(r(S,2.692,2.346,b,3.635,1.347),n(Zi,S,.691,2.42,b,.891,1.347),n(dt,S,1.162,2.447,b,.12,1.345),em(t,S,2.524,3.05,Math.min(1.096,b-.576),1.356),i==="A06")for(let C of[-1,1])a(S+.383*C,.287,3.644,3,1.99);else o(S,3.63,1+y*2),i==="A07b"&&(y===0||y===2)&&Bv(t,S,b*.616)}else o(v+.078,3.692,y);zv(t,i,_,x-.44-b,y,m[y],d[y])}i==="A06"&&o((l-.44)/2-.175,3.72,1);let g=c();return Fv(g,h,p),g.name=i,g}var Si=15049543,ai=10836516,nm=3159859,Zu=9183512,Gv=4331284,oi=Math.PI/2;function rm(i,e,t,n,s,r){let{box:o,round:a}=i;o(5381906,0,t,n-.064,s+.104,r+.086,.14);for(let x of[-1,1]){o(ai,0,t+x*(r/2+.009),n+.008,s+.105,.051,.082),o(ai,x*(s/2+.018),t,n+.008,.056,r,.082);for(let p of[-1,1])a(Si,p*(s/2+.018),t+x*r/2,n+.06,.046,.034,.046,oi)}let c=document.createElement("canvas");c.width=768,c.height=Math.round(c.width*r/s);let l=c.width,h=c.height,f=c.getContext("2d");f.fillStyle="#251c18",f.fillRect(0,0,l,h),f.strokeStyle="#cb9544",f.lineWidth=4,f.strokeRect(6,6,l-12,h-12),f.lineWidth=2,f.strokeRect(14,14,l-28,h-28);for(let x of[48,l-48])f.save(),f.translate(x,h/2),f.rotate(Math.PI/4),f.lineWidth=4,f.strokeRect(-12,-12,24,24),f.strokeRect(-7,-7,14,14),f.restore();f.textAlign="center",f.textBaseline="middle",f.font="bold "+Math.min(h*.77,142)+"px KaiTi, STKaiti, SimSun, serif";let u=f.createLinearGradient(0,0,0,h);u.addColorStop(0,"#dc923a"),u.addColorStop(.41,"#ffdf92"),u.addColorStop(1,"#edaa39"),f.fillStyle=u,[...e].forEach((x,p)=>f.fillText(x,87+(p+.5)*(l-174)/e.length,h*.538,(l-186)/e.length));let d=new nn(c);d.colorSpace=ct,d.anisotropy=4;let m=new Qe(new un(s,r),new St({map:d,roughness:.81,emissiveMap:d,emissive:9141348}));return m.position.set(0,t,n+.013),m}function im(i){let e=Gt(i?23:17),{box:t,round:n,ball:s}=e,r=rm(e,i?"\u6D77\u5929\u4F5B\u56FD":"\u5927\u96C4\u5B9D\u6BBF",5.198,3.625,2.095,.675);for(let a of[-5.67,0,5.67]){let c=a===0?4:2,l=a===0?.691:.637,h=a===0?2.628:2.494;t(7346705,a,1.493,h-.079,c*l+.104,.152,.368),t(ai,a,1.555,h+.105,c*l+.107,.027,.024);for(let f=0;f<c;f++){let u=a+(f-(c-1)/2)*l,d=l-.075;t(Zu,u,3.016,h-.154,l-.009,2.96,.31),t(Gv,u,3.694,h+.006,d,1.432,.04),t(a===0?5514262:13597490,u,3.694,h+.03,d-.045,1.363,.017);for(let m of[-1,1]){t(11022624,u+m*(d/2-.004),3.694,h+.05,.052,1.454,.06),t(12074529,u,3.694+m*.709,h+.051,d,.05,.064);for(let x of[-1,1])n(Si,u+m*.17,2.805+x*.027,h+.067,.043,.029,.043,oi)}for(let m=1;m<4;m++)t(9707031,u+(m/4-.5)*d,3.694,h+.052,.031,1.38,.052);for(let m=1;m<9;m++)t(11154204,u,3.694+(m/9-.5)*1.4,h+.053,d,.031,.052);t(6100496,u,2.323,h+.023,d-.031,.796,.067);for(let m of[-1,1])t(ai,u+m*(d/2-.047),2.323,h+.058,.025,.745,.032),t(ai,u,2.323+m*.363,h+.058,d-.09,.023,.032);for(let m=0;m<8;m++){let x=m*Math.PI/4;s(Si,u+.123*Math.sin(x),2.323+.159*Math.cos(x),h+.078,.072,.172,.051,0,0,-x)}n(ai,u,2.323,h+.092,.148,.047,.148,oi),n(Si,u,2.323,h+.121,.106,.031,.106,oi);for(let m of[-1,1])t(ai,u,2.297+m*.515,h+.024,d-.09,.048,.067)}for(let f of[-1,1]){let u=a+f*.109;n(ai,u,2.837,h+.083,.128,.085,.128,oi),s(Si,u,2.837,h+.131,.092,.092,.078)}}for(let a of[-1,1])for(let c of[1.958,4.287,8.196]){let l=a*c,h=i?3.19:3.229;t(12691343,l,1.477,h,.901,.179,.947),t(14993838,l,1.566,h,.925,.061,.959),n(12427140,l,1.65,h,.901,.122,.945),n(14402474,l,1.718,h,.86,.049,.896),n(13480600,l,1.759,h,.811,.051,.83)}for(let a=-15;a<=15;a++){let c=.294*a,l=5.795+.034*(c/4.4)**2;n(9649443,c,l,4.124,.224,.233,.224,oi),n(4347491,c,l,4.247,.193,.042,.193,oi),n(13998418,c,l,4.278,.119,.031,.119,oi),n(8475699,c,l,4.299,.066,.022,.066,oi)}for(let a of[-1,1])for(let c of[2.98,6.804]){for(let l of[5.036,5.3])t(ai,c*a,l,3.33,1.385,.033,.077);for(let l=-2;l<=2;l++)n(Si,a*c+l*.241,5.17,3.388,.066,.128,.066,oi)}if(!i)for(let a of[-1,1]){let c=a*6.48;t(Zu,c,5.389,4.31,.117,.135,2.091),t(Si,c,5.381,5.289,.143,.157,.074),t(7545369,c,5.07,4.063,.098,.091,1.724,-.347),n(8342055,c,4.81,5.23,.034,1.095,.034),s(Si,c,4.294,5.23,.112,.108,.112)}let o=e.finish();return o.add(r),i&&(o.rotation.y=Math.PI),o}function sm(i){let e=Gt(i?19:13),{box:t,round:n,ball:s}=e,r=rm(e,i?"\u5E73\u5B89\u5982\u610F":"\u5F00\u5143\u5BFA",2.648,i?.997:1.115,1.431,.301);for(let a of[-1,1]){let c=i?.965:1.071;t(Zu,a*.947,2.649,c,.404,.19,.112);for(let l of[-1,1])t(Si,a*.948,2.649+l*.085,c+.055,.398,.014,.021),s(Si,a*.95+l*.107,2.649,c+.064,.118,.047,.036,0,0,l*.33);if(t(ai,a*.95,2.649,c+.061,.1,.1,.04,0,0,Math.PI/4),n(16763493,a*.95,2.649,c+.087,.063,.023,.063,oi),!i){for(let l of[.67,.715])n(ai,a*1.419,l,.886,.552,.026,.552);t(11440757,a*1.415,.111,1.313,.436,.108,.032);for(let l=-2;l<=2;l++)t(15388838,a*1.415+.079*l,.111,1.332,.049,.049,.018,0,0,Math.PI/4)}}let o=e.finish();return o.add(r),i&&(o.rotation.y=Math.PI),o}function Vv(i){let{box:e,round:t,ball:n,finish:s}=Gt(i?2:3),r=i?[[4.49,2.215],[7.04,2.092],[9.41,1.926],[11.77,1.75],[13.88,1.617]]:[[4.52,2.207],[6.82,2.074],[8.99,1.93],[11.01,1.768],[12.84,1.562]],o=i?[1.885,1.994,1.877,2.025,1.93,2.046,1.925,2.052]:[1.771,1.826,1.78,1.84,1.756,1.829,1.779,1.844];for(let a=0;a<8;a++){let c=a*Math.PI/4,l=Math.sin(c),h=Math.cos(c),f=o[a],u=1.274,d=(x,p,g,y,v,M,b)=>e(x,l*y+h*p,g,h*y-l*p,v,M,b,0,c);d(12495249,0,u,f-.085,1.085,.691,.194);for(let x of[-1,1])d(14731175,0,u+x*.323,f+.021,1.113,.062,.065),d(14731175,x*.52,u,f+.021,.066,.641,.065),d(10783602,0,u+x*.275,f+.017,.98,.026,.049);let m=i?8:10;for(let x=0;x<m;x++){let p=2*Math.PI*x/m,g=Math.sin(p)*.138,y=f+.051;n(15389877,l*y+h*g,u+Math.cos(p)*.138,h*y-l*g,.082,.187,.082,0,c,-p)}n(10650217,l*(f+.076),u,h*(f+.076),.144,.144,.071,0,c);for(let x of[-1,1]){let p=.356*x,g=f+.049;n(14731180,l*g+h*p,u,h*g-l*p,.151,.091,.078,0,c)}for(let[x,p]of r){let g=c+Math.PI/8,y=Math.sin(g)*p,v=Math.cos(g)*p,M=i?7098930:5071957;t(nm,y,x-.152,v,.026,.427,.026),n(M,y,x-.377,v,.143,.172,.143),t(M,y,x-.437,v,.164,.072,.164),t(11571286,y,x-.473,v,.19,.023,.19),t(nm,y,x-.501,v,.019,.075,.019),n(10057536,y,x-.547,v,.047,.074,.047)}}return s()}function om(i,e){let t=new ft,n,s,r;if(i==="A01")t.add(im(!1),im(!0)),[n,s,r]=[19.8,10.1,12.5];else if(i==="A10")t.add(sm(!1),sm(!0)),[n,s,r]=[5,3.3,4.3];else if(i==="A02"||i==="A03")t.add(Vv(i==="A02")),[n,s,r]=[4.5,4.5,16];else return null;return t.name=i+" \u95E8\u7A97\u4E0E\u6A90\u4E0B\u88C5\u9970",t.scale.set(e[0]/n,e[2]/r,e[1]/s),t}var Wv={A05:{width:22.2,depth:8.1,bays:[[2.35,8.49,4.405,"\u6CC9\u5357\u997C\u94FA","\u6854\u7EA2\u7CD5",12069158,0]],rear:[[.33,13.82,4.956]]},A05b:{width:17.5,depth:8,bays:[[-5.46,5.23,4.24,"\u8309\u8389\u8336\u94FA","\u5B89\u6EAA\u8336\u5E84",15112484,1],[2.63,7.1,4.405,"\u6D77\u4E1D\u9999\u884C","\u523A\u6850\u5E03\u5E84",12793648,2]],rear:[[-3.63,9.19,4.18,"\u5DF7\u53E3\u8336\u70B9","\u56DB\u5B63\u7CD5\u94FA",11089961,0],[5.43,5.309,4.82,"\u6E05\u6E90\u8336\u793E","\u5C71\u95F4\u8336\u820D",13933623,1]]}},dn=7418655,ci=11097386,da=3742488,wt=15642970,Ei=15652266,Ku=2119499,Yr=11218207,bi=Math.PI/2,Ju=new WeakMap;function Xv(i,{bays:e,rear:t}){if(Ju.has(i))return Ju.get(i);let{position:n,normal:s,uv:r}=i.attributes,o=p=>[n.getX(p),n.getY(p),n.getZ(p),s.getX(p),s.getY(p),s.getZ(p),r.getX(p),r.getY(p)],a=i.index.array,c=[],l=[],h=[];function f(p){for(let g=1;g<p.length-1;g++)for(let y of[p[0],p[g],p[g+1]])c.push(y[0],y[1],y[2]),l.push(y[3],y[4],y[5]),h.push(y[6],y[7])}let u=(p,g)=>p.map(([y,v,M])=>[[0,1,g*y-v/2+.075],[0,-1,g*y+v/2-.075],[1,1,.165],[1,-1,M-.058],[2,g,g*1.51]]),d=[...u(e,1),...u(t,-1)];function m(p,g){if(!(p.length<3)){if(g===d.length)return f(p);for(let[y,v,M]of d[g]){let b=[],E=[],_=p[p.length-1],S=(_[y]-M)*v;for(let C of p){let T=(C[y]-M)*v;if(S>=0!=T>=0){let I=_.map((L,B)=>L+(C[B]-L)*S/(S-T));b.push(I),E.push(I)}(T>=0?b:E).push(C),_=C,S=T}if(E.length>=3&&m(E,g+1),b.length<3)break;p=b}}}for(let p=0;p<a.length;p+=3)m([o(a[p]),o(a[p+1]),o(a[p+2])],0);let x=new ht;return x.setAttribute("position",new Ve(c,3)),x.setAttribute("normal",new Ve(l,3)),x.setAttribute("uv",new Ve(h,2)),x.computeBoundingSphere(),Ju.set(i,x),x}function cm(i,e,t){let n=document.createElement("canvas");n.width=768,n.height=128;let s=n.getContext("2d");s.fillStyle=t,s.fillRect(0,0,768,128),s.strokeStyle="#eeb565",s.lineWidth=3,s.strokeRect(6,6,756,116),s.strokeRect(12,12,744,104),s.font="bold 82px KaiTi, STKaiti, SimSun, serif",s.textAlign="center",s.textBaseline="middle",s.fillStyle="#ffdea2",s.shadowColor="#311005",s.shadowOffsetY=3,s.fillText([...i].join("  "),384,66,545);for(let a of[65,703])s.save(),s.translate(a,64),s.rotate(Math.PI/4),s.strokeRect(-18,-18,36,36),s.fillRect(-7,-7,14,14),s.restore();let r=new nn(n);r.colorSpace=ct,r.anisotropy=4;let o=new Qe(new un(e,.49),new St({map:r,roughness:.85}));return o.receiveShadow=!0,o}function am(i,e,t,n,s,r){let[o,a,c,l,h,f,u]=t,{box:d,ball:m,round:x,lattice:p,lantern:g,jar:y}=i,v=o*n,M=a*n,b=3.52*s,E=b+.49,_=u+(r?3:0),S=[Yr,Ku,2642281,13797178,2583656,11351105][_];d(da,v,c/2+.05,1.72*s,M,c-.09,.55*s),d(dn,v,c-.123,2.7*s,M,.31,1.96*s),d(12753021,v,.115,2.82*s,M,.23,2.47*s);let C=Math.ceil(M/.71);for(let ue=0;ue<C;ue++)d(Ei,v-M/2+(ue+.5)*M/C,.246,3.35*s,M/C-.012,.095,1.4*s);for(let ue of[-1,1]){let he=v+ue*(M/2-.14);d(dn,he,c/2,2.63*s,.37,c,2.16*s),d(Yr,he,2.18,b+.045,.356,3.45,.323),d(13809053,he,.455,b+.034,.435,.48,.418);for(let J of[.696,.795,3.68,4.11])d(J===.696?Ei:wt,he,J,b+.041,.392,.067,.364);d(dn,he,3.62,b+.254,.15,.122,.504),g(he,2.945,b+.386)}let T=Math.min(c,4.4)-.324;c>4.53&&(d(dn,v,4.535,3.32*s,M,.34,.662*s),d(wt,v,4.49,3.656*s,M,.043,.029)),d(dn,v,T,3.37*s,M,.684,.626*s),d(ci,v,T-.286,b+.198,M,.064,.096),d(wt,v,T+.253,b+.216,M,.056,.09);let I=r?h:l,L=Math.min(M*.65,3.23);d(da,v,T,b+.246,L+.126,.59,.148);let B=cm(I,L,u===1?"#1b5247":u===2?"#223a49":"#732a22");B.position.set(v,T,b+.326),e.push(B);for(let ue of[-1,1]){let he=M/2-L/2-.44,J=Math.max(1,Math.floor(he/.47));for(let oe=0;oe<J;oe++){let ce=v+ue*(L/2+.165+(oe+.5)*he/J);d(wt,ce,T,b+.202,.188,.188,.045,0,0,Math.PI/4),d(S,ce,T,b+.234,.117,.117,.04,0,0,Math.PI/4)}}let A=.922,N=T-.446-3.19,P=Math.hypot(A,N),U=Math.atan2(N,A),H=M-1.01,F=Math.max(7,Math.round(H/.426)),V=r?[10694948,12470051,3043945][u]:f,X=3.19+N/2,Q=E-A/2;d(V,v,X,Q,H,.064,P,U);for(let ue=0;ue<F;ue++){let he=H/F,J=v-H/2+(ue+.5)*he;for(let oe of[-1,1])d(wt,J+oe*he*.412,X+.04*Math.cos(U),Q+.04*Math.sin(U),.017,.013,P,U);d(V,J,3.132,E,he,.144,.08),x(V,J,3.066,E,he,.079,.132,bi),d(wt,J,3.135,E+.043,he,.025,.025)}d(ci,v,3.07,E-.065,H+.12,.084,.102);for(let ue of[-1,1]){let he=v+ue*H/2;d(dn,he,X-.071,Q,.077,.086,P,U),x(wt,he,3.072,E,.109,.113,.109,bi)}let le=M>6?.827:.622;for(let ue of[-1,1]){let he=v+ue*(M/2-.324-le/2);d(dn,he,1.984,2.526*s,le,3.38,.89*s),d(3676439,he,2.319,3*s,le-.07,1.99,.1),p(he,2.319,3*s+.091,le-.193,1.81,u===2),d(ci,he,.834,3*s,le-.07,.928,.14),d(dn,he,.834,3*s+.077,le-.171,.801,.084),x(wt,he-ue*.128,1.212,3*s+.14,.08,.064,.08,bi)}function W(ue,he,J,oe){let ce=[S,Ei,15052112,Ku,Yr][oe%5];if(_===1||_===4){x(ce,ue,he+.196,J,.343,.387,.343);for(let ge of[.026,.364,.409])x(wt,ue,he+ge,J,.355,.025,.355);d(Ei,ue,he+.196,J+.17,.147,.188,.02),d(Yr,ue,he+.196,J+.19,.071,.071,.024,0,0,Math.PI/4)}else if(_===5)for(let ge=-1;ge<=1;ge++){let me=ue+ge*.098,We=he+(ge===0?.309:.113);x(ge===0?Ei:ce,me,We,J,.207,.42,.207,bi),x(ci,me,We,J+.218,.086,.021,.086,bi)}else if(_===2)if(oe%3!==0)y(ue,he,J,oe%4,1);else{x(Ku,ue,he+.131,J,.256,.253,.256),x(wt,ue,he+.251,J,.28,.043,.28);for(let ge=-2;ge<=2;ge++)d(ci,ue+ge*.043,he+.342,J,.023,.391,.022,0,0,-ge*.069)}else{let ge=oe%3===0?2:1;for(let me=0;me<ge;me++)d(me?ce:14788440,ue,he+.105+me*.204,J,.447,.194,.327),d(Yr,ue,he+.106+me*.204,J,.086,.197,.334),d(wt,ue,he+.106+me*.204,J+.168,.067,.066,.022,0,0,Math.PI/4)}}let te=M-2*le-.609,K=Math.max(2,Math.round(te/1.794)),q=te/K;d(da,v,1.962,2.08*s,te,3.35,.193*s);for(let ue=0;ue<=K;ue++){let he=v-te/2+ue*q;if(d(dn,he,2.242,2.432*s,.113,2.56,.59*s),ue===K)break;let J=Math.max(2,Math.floor((q-.12)/.479));for(let oe=0;oe<3;oe++)for(let ce=0;ce<J;ce++)W(he+.063+(ce+.5)*(q-.126)/J,1.291+oe*.638,2.439*s,ce+ue+oe)}for(let ue=0;ue<3;ue++){let he=1.246+ue*.638;d(ci,v,he,2.42*s,te,.09,.62*s),d(wt,v,he,2.735*s,te,.023,.03)}let ae=te-.138;d(dn,v,.761,3.249*s,ae,.943,.772*s),d(ci,v,1.246,3.249*s,ae+.11,.137,.84*s),d(wt,v,1.201,3.675*s,ae+.093,.018,.016);let _e=Math.max(2,Math.round(ae/1.03)),tt=ae/_e;for(let ue=0;ue<_e;ue++){let he=v-ae/2+(ue+.5)*tt;d(ci,he,.771,3.643*s,tt-.047,.721,.074),d(dn,he,.771,3.684*s,tt-.137,.632,.059),d(wt,he,.788,3.722*s,.234,.234,.047,0,0,Math.PI/4),d(S,he,.788,3.754*s,.176,.176,.038,0,0,Math.PI/4),x(wt,he,.789,3.786*s,.086,.051,.086,bi)}let Ne=Math.floor(ae/.798);for(let ue=0;ue<Ne;ue++){let he=v-ae/2+(ue+.5)*ae/Ne;if((_===0||_===3)&&ue%2===0){let J=_===0?2:1;for(let oe=0;oe<J;oe++){let ce=1.318+oe*.15;x(15116629,he,ce+.071,3.243*s,.6,.15,.6),x(ci,he,ce+.129,3.243*s,.61,.025,.61)}for(let oe=-1;oe<=1;oe++)for(let ce of[-1,1]){let ge=1.344+J*.15;m(_===0?16768926:15963704,he+oe*.163,ge,3.243*s+ce*.095,.168,.125,.17),x(12077085,he+oe*.163,ge+.059,3.243*s+ce*.095,.045,.009,.045)}}else _===1||_===4?(x(13011020,he,1.34,3.251*s,.634,.052,.634),m(S,he,1.49,3.251*s,.369,.265,.369),x(wt,he,1.621,3.251*s,.246,.032,.246),m(wt,he,1.666,3.251*s,.088,.083,.088),x(S,he-.18,1.549,3.251*s,.072,.199,.077,0,0,.802),m(S,he+.18,1.544,3.251*s,.138,.161,.059)):W(he,1.315,3.249*s,ue+1)}}function qv(i,e,[t,n,s],r,o,a){let{box:c,round:l,ball:h,brickwork:f,lattice:u,lantern:d}=i,m=t*r,x=n*r,p=3.02*o;c(12953227,m,.113,2.812*o,x,.226,2.4*o);let g=Math.ceil(x/.73);for(let b=0;b<g;b++)c(Ei,m+(b+.5-g/2)*x/g,.259,3.362*o,x/g-.011,.094,1.314*o);c(12228996,m,.766,2.325*o,x,.935,1.47*o),c(Ei,m,1.207,2.354*o,x,.094,1.475*o),f(m,3.112,2.301*o,x,3.796,1.426*o);let y=2.459;for(let b of[-1,1]){let E=m+b*y/4;c(dn,E,2.13,p+.132,y/2-.012,3.655,.235);for(let C=0;C<5;C++)c(9254178,E+(C-2)*.218,2.08,p+.249,.211,3.242,.041);for(let C of[.512,1.109,2.43,3.651]){c(ci,E,C,p+.291,1.143,.115,.085);for(let T of[-.441,0,.441])l(wt,E+T,C,p+.349,.061,.037,.061,bi)}let _=m+b*.259;c(wt,_,1.913,p+.316,.279,.279,.062,0,0,Math.PI/4),l(dn,_,1.913,p+.352,.204,.053,.204,bi),h(wt,_,1.916,p+.407,.122,.125,.152);for(let C=0;C<12;C++){let T=C*Math.PI/6;c(wt,_+Math.cos(T)*.093,1.828+Math.sin(T)*.093,p+.472,.038,.054,.037,0,0,T)}for(let C of[y/2+.118,x/2-.149]){let T=m+b*C;c(dn,T,s/2,2.49*o,.354,s,1.729*o),c(Yr,T,2.307,p+.315,.269,3.404,.145),c(Ei,T,.554,p+.178,.399,.5,.5),c(wt,T,.852,p+.329,.319,.089,.163),c(dn,T,3.977,p+.482,.123,.124,.525),d(T,3.301,p+.655)}let S=x/2-y/2-.71;for(let C=0;C<2;C++){let T=m+b*(y/2+.355+S*(C+.5)/2),I=S/2-.513;c(da,T,2.583,p+.055,I+.216,1.967,.149);for(let L of[-1,1])c(Ei,T+L*(I/2+.147),2.583,p+.131,.138,2.101,.231),c(Ei,T,2.583+L*1.01,p+.124,I+.412,.113,.262);u(T,2.583,p+.178,I,1.719,C===0),c(ci,T,2.583,p+.236,.097,1.721,.073)}}c(dn,m,4.214,p+.101,x,.533,.703),c(wt,m,4.014,p+.463,x,.046,.042),c(wt,m,4.415,p+.463,x,.046,.042);let v=cm(a?"\u5357\u8857\u5C0F\u9662":"\u6CC9\u5357\u5C0F\u9662",2.739,"#25463f");v.position.set(m,4.222,p+.505),e.push(v),c(11548963,m,4.677,p+.466,x,.138,1.095,.266);let M=Math.ceil(x/.267);for(let b=0;b<M;b++){let E=m+(b+.5-M/2)*x/M;l(13783851,E,4.744,p+.49,.204,1.104,.204,bi+.266),l(10173728,E,4.599,p+1.029,.168,.048,.168,bi)}}function lm(i,e,t,n){let s=Wv[i];if(!s||!n)return null;n.traverse(u=>{u.isMesh&&(u.geometry=Xv(u.geometry,s))});let r=Gt(i==="A05"?51:52),o=[],a=t.endsWith(".02");for(let u of s.bays)am(r,o,u,e[0]/s.width,e[1]/s.depth,a);if(i==="A05b")for(let u of[-8.37,-1.22]){let d=u*e[0]/s.width,m=3.748*e[1]/s.depth;r.box(12293242,d,.093,m,.574,.186,.575),r.round(11031858,d,.383,m,.421,.421,.421),r.round(13465675,d,.582,m,.477,.088,.477),r.round(da,d,.63,m,.41,.018,.41);for(let x=0;x<8;x++){let p=x*2.399,g=d+.161*Math.sin(p),y=m+.161*Math.cos(p);r.ball(x%2?6456624:8624951,g,.765,y,.149,.139,.431,-.766,p),x%2&&r.ball(a?16756564:15492476,g,.908,y,.172,.141,.169)}}let c=r.finish();c.add(...o);let l=Gt(i==="A05"?151:152),h=[];for(let u of s.rear)(i==="A05"?qv:am)(l,h,u,e[0]/s.width,e[1]/s.depth,a);let f=l.finish();return h.length&&f.add(...h),f.rotation.y=Math.PI,c.add(f),c.scale.y=e[2]/8,c}var ju=Math.PI/180;function wl([i,e,t]){return[i,t,-e]}function pa(i,e){let[t,,n]=wl(i.position),s=i.rotation[2]*ju;return{x:t,z:n,yaw:s,halfX:e[0]/2,halfZ:e[1]/2,cos:Math.cos(s),sin:Math.sin(s),assetId:i.assetId}}function hm(i,e){if(i.position[2]>=1||i.assetId.startsWith("D"))return[];let t=pa(i,e);if(i.assetId==="A10"){let n=t.halfX*.54,s=(t.halfX+n)/2;return[-1,1].map(r=>({...t,x:t.x+r*t.cos*s,z:t.z-r*t.sin*s,halfX:(t.halfX-n)/2}))}return i.assetId.startsWith("B")?[{...t,halfX:Math.min(1.2,t.halfX*.24),halfZ:Math.min(1.2,t.halfZ*.24)}]:[t]}function Jn(i,e,t,n){return n.some(s=>{let r=i-s.x,o=e-s.z,a=Math.max(0,Math.abs(s.cos*r-s.sin*o)-s.halfX),c=Math.max(0,Math.abs(s.sin*r+s.cos*o)-s.halfZ);return a*a+c*c<t*t})}function um(i,e,t,n,s,r){let o=Math.max(1,Math.ceil(Math.hypot(e,t)/(n*.55)));for(let a=0;a<o;a++){let c=i.x+e/o,l=i.z+t/o;c-n>=s.minX&&c+n<=s.maxX&&!Jn(c,i.z,n,r)&&(i.x=c),l-n>=s.minZ&&l+n<=s.maxZ&&!Jn(i.x,l,n,r)&&(i.z=l)}}function fm(i,e){return Math.abs(i)<23&&e<7.3&&e>-20?"\u5BFA\u9662\u524D\u5EAD":i<-25?"\u897F\u8857":i>25?"\u4E1C\u8857":e<-20?"\u5317\u8857":e<21.5&&Math.abs(i)<4?"\u5357\u8857 \xB7 \u5BFA\u9662\u5DF7\u53E3":i>17&&e<24?"\u5357\u8857 \xB7 \u949F\u697C\u65C1":"\u5357\u8857 \xB7 \u8857\u53E3"}var dm={x:23.3,z:22.9,range:2.55,place:"\u949F\u697C\u65C1"},mm=[{...dm,action:"\u9886\u53D6\u7A7A\u767D\u5C55\u7B7E"},{x:0,z:3.7,range:1.9,place:"\u724C\u574A\u5185 \xB7 \u4E3B\u6BBF\u524D",action:"\u8FDB\u5165\u300C\u53CC\u5854\u65E7\u7167\u300D"},{x:-28.6,z:18.5,range:2.35,place:"\u7EA2\u7816\u8857 \xB7 \u5C0F\u5403\u644A",action:"\u8FDB\u5165\u300C\u7EA2\u7816\u8857\u9A8C\u8D27\u300D"},{x:31.55,z:-3.2,range:2.4,place:"\u9A91\u697C\u4E0B \xB7 \u5C55\u684C",action:"\u8FDB\u5165\u300C\u62FC\u51FA\u74F7\u7897\u7684\u6D77\u8DEF\u300D"},{...dm,action:"\u4EA4\u8FD8\u5C55\u7B7E\uFF0C\u70B9\u4EAE\u8857\u706F"}];function gm(i,e,t){let s=i.minX+.75,r=i.minZ+.75,o=Math.floor((i.maxX-s-.75)/.5)+1,a=Math.floor((i.maxZ-r-.75)/.5)+1,c=p=>s+p%o*.5,l=p=>r+Math.floor(p/o)*.5,h=new Uint8Array(o*a);for(let p=0;p<h.length;p++)h[p]=!Jn(c(p),l(p),t+.3,e);let f=new Map;function u(p){let g=p.x+","+p.z;if(f.has(g))return f.get(g);let y=new Int32Array(o*a).fill(-1),v=new Int32Array(o*a),M=Math.round((p.x-s)/.5)+Math.round((p.z-r)/.5)*o;v[0]=y[M]=M;let b=1;for(let E=0;E<b;E++){let _=v[E],S=_%o;for(let C=-1;C<=1;C++)for(let T=-1;T<=1;T++){let I=_+T+C*o;S+T<0||S+T>=o||!h[I]||y[I]!==-1||T&&C&&(!h[_+T]||!h[_+C*o])||(v[b++]=I,y[I]=_)}}return f.set(g,y),y}function d(p,g,y,v=.18){let M=g-p.x,b=y-p.z,E=Math.ceil(Math.hypot(M,b)/.18);for(let _=1;_<=E;_++){let S=_/E;if(Jn(p.x+M*S,p.z+b*S,t+v*Math.min(1,_/8),e))return!1}return!0}function m(p,g){if(d(p,g.x,g.z))return g;let y=u(g),v=Math.round((p.x-s)/.5),M=Math.round((p.z-r)/.5),b=-1,E=1/0;for(let S=0;S<=6&&b<0;S++)for(let C=v-S;C<=v+S;C++)for(let T=M-S;T<=M+S;T++){let I=C+T*o;if(C<0||C>=o||!(y[I]>=0))continue;let L=(c(I)-p.x)**2+(l(I)-p.z)**2;L<E&&d(p,c(I),l(I),0)&&(E=L,b=I)}if(b<0)return null;let _=b;for(let S=b;S!==y[S]&&(S=y[S],!!d(p,c(S),l(S)));)_=S;return{x:c(_),z:l(_)}}function x(p,g,y,v){let M=pm(p,g,y,v),b=Math.PI/4,E=Math.round(M/b)*b;function _(C){let T=Math.sin(C-y),I=-Math.cos(C-y);for(let L=1;L<=3;L++){let B=p.x+L*.2*T,A=p.z+L*.2*I;if(B<i.minX+t||B>i.maxX-t||A<i.minZ+t||A>i.maxZ-t||Jn(B,A,t+.02*L,e))return!1}return!0}if(_(E))return M;let S=Math.sign(pm(p,g,y)-E)||1;for(let C of[S,-S,2*S,-2*S,3*S,-3*S])if(_(E+C*b))return E+C*b;return M}return{waypoint:m,steer:x,near:(p,g)=>Math.hypot(p.x-g.x,p.z-g.z)<=g.range&&d(p,g.x,g.z,0)}}function pm(i,e,t,n=1){let s=e.x-i.x,r=e.z-i.z,o=Math.sin(t),a=Math.cos(t);return Math.atan2(s*a-r*o,(-s*o-r*a)*n)}function $v(){let i=[],e=[];function t(y,v){return[...new Ie(y).toArray(),v]}function n(y,v,M,b,E=b,_=b){i.push(...y,...v,...M),e.push(...b,...E,..._)}function s(y,v,M,b=M){y.forEach((E,_)=>{let S=(_+1)%y.length;n(E,y[S],v[S],M,M,b),n(E,v[S],v[_],M,b,b)})}let r=t(16757558,.75),o=t(16769923,.95),a=t(7153422,.69),c=t(16777174,.98),l=(y,v,M,b,E)=>[[0,E,v],[y,E,M],[0,E,b],[-y,E,M]],h=l(.54,-.89,.37,.105,-.035),f=l(.514,-.83,.322,.076,0),u=l(.46,-.71,.256,.033,.007);s(l(.66,-1.06,.48,.185,-.04),h,t(16759856,0),t(16757557,.33)),s(h,f,a,t(11292438,.75)),s(f,u,c,o);let d=[0,.098,-.096];n(u[0],u[1],d,o,t(15354133,.72),t(16750890,.83)),n(d,u[1],u[2],r,t(15488793,.68),t(16758841,.85)),n(u[0],d,u[3],c,o,t(16755487,.64)),n(d,u[2],u[3],o,r,t(16747298,.75)),n(u[0],[.022,.09,-.095],[-.022,.09,-.095],c);function m(y,v,M){for(let b of[-1,1]){let E=b*v,_=[0,.022,y],S=[.345*E,0,y+.17*v],C=[.287*E,0,y+.26*v],T=[0,.022,y+.13*v],I=t(16773805,M),L=t(16757295,M*.68);n(_,S,C,I,L,L),n(_,C,T,I,L,I),n(T,C,[0,-.026,y+.155*v],a)}}m(.25,1,.9),m(.516,.7,.64);let x=new ht;x.setAttribute("position",new Ve(i,3)),x.setAttribute("color",new Ve(e,4));let p=new Ut({vertexColors:!0,transparent:!0,depthTest:!1,depthWrite:!1,side:jt,toneMapped:!1,fog:!1});p.forceSinglePass=!0;let g=new Qe(x,p);return g.renderOrder=1e3,g}function xm(i){let e=new ft,t=$v(),n=window.matchMedia("(prefers-reduced-motion: reduce)");e.name="\u6307\u5357\u9488 \xB7 \u7A7A\u4E2D\u5F15\u8DEF",e.renderOrder=1e3,e.visible=!1,e.add(t),i.add(e);let s=new O;function r(o,a,c,l,h){if(e.visible=Number.isFinite(h),!e.visible)return;let f=n.matches?0:Math.sin(o*.003);if(t.rotation.y=-h,a.isPerspectiveCamera){let d=3.8*Math.tan(Ft.degToRad(a.fov/2)),m=d*Math.min(.122,.215*a.aspect),x=Math.asin(Ft.clamp(a.getWorldDirection(s).y,-1,1));e.quaternion.copy(a.quaternion),e.position.set(0,d*(-.177+.005*f),-1.9).applyQuaternion(e.quaternion).add(a.position),e.rotateX(Ft.clamp(-x,.36,1.05)),t.scale.setScalar(m),t.position.set(0,0,0)}else{let u=Ft.clamp((a.top-a.bottom)*.042,.79,3.6),d=Math.sin(h-l),m=-Math.cos(h-l),x=Math.abs(a.getWorldDirection(s).y),p=Math.hypot(Math.sin(h),Math.cos(h)*x),g=(1.35+u*1.05)/p;e.rotation.set(0,l,0),e.position.set(c.x+d*g,c.y+1.33+.09*f,c.z+m*g),t.scale.setScalar(u),t.position.set(0,0,0)}}return{update:r,hide(){e.visible=!1}}}function Yv(i,e){let{box:t,round:n,jar:s,finish:r}=Gt(1580),o=7418655,a=14789970,c=1463369,l=16574126;for(let f of[-1,1]){for(let u of[-1,1])t(o,f*1.32,.57,u*.39,.14,1.14,.14),t(a,f*1.32,.1,u*.39,.16,.1,.16);t(o,0,.34,f*.39,2.7,.11,.09),t(o,f*1.32,.9,0,.13,.25,.9)}t(o,0,1.12,0,3.15,.15,1.15),t(c,0,1.21,0,2.95,.035,1.17),t(c,0,.97,.59,2.95,.52,.04),t(a,0,.76,.617,2.95,.04,.02);for(let f=-5;f<=5;f++)t(a,f*.25,.98,.622,.09,.09,.02,0,0,Math.PI/4);t(l,0,1.24,0,1.76,.025,.89);for(let f of[-1,1])n(o,f*.86,1.31,0,.08,1.09,.08,Math.PI/2),n(l,f*.86,1.31,0,.14,.92,.14,Math.PI/2);for(let f=-6;f<=6;f++)n(f%3?3048058:12075811,f*.115,1.258,Math.sin(f)*.14,.07,.01,.07);s(1.18,1.23,.05,2,1.55);for(let f=0;f<3;f++)n(12313296,-1.17,1.28+.09*f,.1,.31,.12,.31),n(14940133,-1.17,1.355+.09*f,.1,.44,.06,.44);let h=r();h.name="\u9A91\u697C \xB7 \u6D77\u8DEF\u5C55\u684C",h.position.set(33.36,0,-3.2),h.rotation.y=-Math.PI/2,i.add(h),e.push(pa({position:[33.36,3.2,0],rotation:[0,0,-90],assetId:"table"},[3.15,1.15]))}function Zv(){let i=document.createElement("canvas");i.width=i.height=128;let e=i.getContext("2d"),t=e.createRadialGradient(64,64,0,64,64,64);t.addColorStop(0,"#fff8b7"),t.addColorStop(.1,"#ffbd54ed"),t.addColorStop(.23,"#ff69259d"),t.addColorStop(.5,"#ff340937"),t.addColorStop(1,"#ff2e0000"),e.fillStyle=t,e.fillRect(0,0,128,128);let n=new nn(i);return n.colorSpace=ct,n}function _m(i,e){Yv(i,e);let t=i.children.filter(l=>l.isLight).map(l=>[l,l.intensity]),n=Zv(),s=[];for(let l of["C03.03","C03.02","C03"]){let h=i.children.find(p=>p.name.startsWith(l+" "));if(!h)continue;let f=new tn().setFromObject(h),u=f.getSize(new O),d=f.getCenter(new O),m=[],x=[];h.traverse(p=>{if(!p.isMesh||!p.material?.emissive)return;let g=p.material=p.material.clone();g.emissiveMap=g.map,g.emissive.set(16746296),g.emissiveIntensity=0,x.push(g)});for(let p=0;p<7;p++){let g=new bo(new Tr({map:n,transparent:!0,depthWrite:!1,blending:zs,toneMapped:!1})),y=(3-p)/7;g.position.set(d.x+y*u.x,d.y+u.y*(.65*y*y-.04),f.max.z+.02),g.scale.setScalar(u.y*2.85),g.visible=!1,m.push(g),i.add(g)}s.push({lamps:m,mats:x,center:d,size:u})}let r=new Ct(45,1,.05,180),o=-1;function a(l){if(l===o)return;o=l;let h=Math.min(1,l*4);for(let[f,u]of t)f.intensity=u*(1-h*(f.isHemisphereLight?.12:.45));for(let[f,{lamps:u,mats:d}]of s.entries()){let m=l*s.length-f;for(let x of d)x.emissiveIntensity=Ft.clamp(m*1.65,0,1.3);u.forEach((x,p)=>{let g=Ft.clamp((m*9-p)*1.6,0,1);x.visible=g>0,x.material.opacity=g})}}function c(l,h){let f=l*s.length,u=s[Math.min(Math.floor(f),s.length-1)];if(!u)return;let{center:d,size:m}=u,x=(.5-f%1)*m.x*.24,p=Math.min(9.6,Math.max(4.4,m.x*1.5/h));return r.aspect=h,r.updateProjectionMatrix(),r.position.set(d.x+x,d.y-.52,d.z+p),r.lookAt(d),r}return{illuminate:a,shot:c}}var bn=[{mark:"\u7532",rim:129,lip:94,depth:21,foot:54,heel:8,curve:0,flat:!0,note:"\u7532\u7684\u5E95\u9762\u5E73\u5C55\uFF0C\u6CA1\u6709\u51F8\u8D77\u7684\u4E00\u5708\u8DB3\u5899\u3002",mismatch:"\u7532\u662F\u6D45\u76D8\u3002\u91C9\u8272\u76F8\u8FD1\uFF0C\u4F46\u5668\u8179\u592A\u6D45\uFF0C\u5E95\u4E0B\u4E5F\u6CA1\u6709\u5708\u8DB3\u3002"},{mark:"\u4E59",rim:119,lip:51,depth:26,foot:38,heel:13,curve:1,white:!0,note:"\u4E59\u7684\u8DB3\u5899\u56F4\u6210\u4E00\u5708\uFF0C\u5185\u4FA7\u7684\u91C9\u9762\u50CF\u6E29\u6DA6\u7684\u8C61\u7259\u3002",mismatch:"\u4E59\u7684\u5668\u5F62\u4E0E\u5708\u8DB3\u90FD\u5408\u9002\u3002\u770B\u7897\u53E3\u7684\u79EF\u91C9\uFF0C\u8FD9\u4EF6\u504F\u4E73\u767D\uFF0C\u8D27\u7B7E\u8981\u7684\u662F\u6CDB\u9752\u7684\u91C9\u8272\u3002"},{mark:"\u4E19",rim:119,lip:51,depth:26,foot:38,heel:13,curve:1,note:"\u4E19\u7684\u5E95\u5FC3\u5185\u51F9\uFF0C\u5916\u56F4\u6709\u4E00\u5708\u7A81\u8D77\u7684\u7D20\u80CE\u3002",mismatch:""},{mark:"\u4E01",rim:81,lip:55,depth:21,foot:28,heel:16,curve:2,note:"\u4E01\u7684\u8DB3\u5899\u7EC6\u800C\u9AD8\uFF0C\u7FFB\u56DE\u6B63\u9762\u518D\u770B\u770B\u53E3\u6CBF\u5BBD\u5EA6\u3002",mismatch:"\u4E01\u662F\u5C0F\u76CF\u3002\u5B83\u4E5F\u6709\u5708\u8DB3\uFF0C\u4F46\u53E3\u5F84\u6BD4\u9A8C\u8D27\u57AB\u4E0A\u7684\u655E\u53E3\u7897\u7A84\u4E86\u8BB8\u591A\u3002"}],Kv=0,Jv=["#f3ffef","#d5f2e8","#99d8d1","#76b6b4","#467f84","#325c66"],jv=["#fffef6","#fff8e3","#f6e8ca","#e2ceac","#af9476","#8b7059"];function vm(i){let{rim:e,lip:t,depth:n,foot:s,heel:r,curve:o}=i,a=159-r,[c,l,h]=[[.81,.63,.54],[.92,.49,.83],[.96,.24,.92]][o],f=`M${150-e} ${t} C${150-e*c} ${t+(a-t)*l} ${150-s-21} ${t+(a-t)*h} ${150-s} ${a-3}`,u=`C${150+s+21} ${t+(a-t)*h} ${150+e*c} ${t+(a-t)*l} ${150+e} ${t}`,d=`L${150-s} 155 Q150 168 ${150+s} 155 L${150+s} ${a-3}`,m=`Q150 ${a+8} ${150+s} ${a-3}`,x=`A${e} ${n} 0 0 0 ${150-e} ${t}`;return{b:a,body:f+" "+m+" "+u+" Z",edge:f+" "+d+" "+u+" "+x+" Z"}}function Qv(i,e){let[t,n,s,r,o,a]=e,c=l=>l.map(([h,f])=>`<stop offset="${h}%" stop-color="${f}"/>`).join("");return`<defs>
    <linearGradient id="${i}outer" x2="1" y2=".18">${c([[0,r],[9,n],[21,t],[35,n],[62,s],[85,r],[96,o],[100,s]])}</linearGradient>
    <linearGradient id="${i}wall" x1=".2" y1="0" x2=".4" y2="1"><stop stop-color="${n}" stop-opacity=".1"/><stop offset=".53" stop-color="${s}" stop-opacity=".08"/><stop offset="1" stop-color="${a}" stop-opacity=".57"/></linearGradient>
    <radialGradient id="${i}inner" cx=".67" cy=".8" r=".85">${c([[0,t],[37,n],[70,r],[95,o],[100,r]])}</radialGradient>
    <radialGradient id="${i}base" cx=".39" cy=".29" r=".73">${c([[0,t],[46,n],[75,s],[93,r],[100,o]])}</radialGradient>
    <linearGradient id="${i}bisque" x2=".4" y2="1">${c([[0,"#ffe9bd"],[39,"#ecd3ac"],[80,"#cba578"],[100,"#ad8258"]])}</linearGradient>
  </defs>`}function eM(i,e,t){let{rim:n,lip:s,depth:r,foot:o,curve:a}=i,[c,,l,h,f,u]=t,{body:d,b:m}=vm(i),x=150-n,p=150+n,g=Array.from({length:13},(v,M)=>{let b=(M-6)/6.9,E=150+b*(n-6),_=150+b*(o+4),S=s+Math.sqrt(1-b*b)*r+13,C=(1-.52*Math.abs(b))*(a===2?7:10);return`M${_} ${m} Q${E-C*1.7} ${S+18} ${E} ${S} Q${E+C*1.7} ${S+18} ${_} ${m}`}).join(" "),y=`M${x} ${s+7} A${n} ${r} 0 0 0 ${p} ${s+7}`;return`<clipPath id="${e}shape"><path d="${d}"/></clipPath>
    <g stroke-linejoin="round">
      <path d="M${150-o+1} ${m-6}h${2*o-2}l1 ${159-m+2}Q150 168 ${150-o} 155Z" fill="url(#${e}bisque)" stroke="#8c6848" stroke-width="1.4"/>
      <path d="M${150-o} ${m-6}H${150+o}V153Q150 164 ${150-o} 153Z" fill="url(#${e}outer)" stroke="${f}"/>
      <path d="M${150-o} ${m-2}Q150 ${m+10} ${150+o} ${m-2}" stroke="${u}" stroke-width="5" opacity=".62" fill="none"/>
      <path d="${d}" fill="url(#${e}outer)" stroke="${u}" stroke-width="2"/>
      <g clip-path="url(#${e}shape)">
        <path d="${d}" fill="url(#${e}wall)"/>
        <g fill="none">
          <path d="${y}" stroke="${f}" stroke-width="2" opacity=".55"/>
          <path d="${y}" stroke="${c}" stroke-width="1.6" opacity=".75" transform="translate(0,2)"/>
          ${a?`<path d="${g}" stroke="${f}" opacity=".27" stroke-width="1.5"/>
          <path d="${g}" stroke="${c}" opacity=".51" stroke-width="1.5" transform="translate(0,-1.8)"/>`:""}
        </g>
        <path d="M${x+17} ${s} Q${x+17} ${s+29} ${x+65} ${m-6} Q${x+40} ${s+28} ${x+44} ${s}Z" fill="white" opacity=".32"/>
      </g>
      <ellipse cx="150" cy="${s}" rx="${n}" ry="${r}" fill="${l}" stroke="${u}" stroke-width="1.8"/>
      <ellipse cx="150" cy="${s-1}" rx="${n-3}" ry="${r-2.6}" fill="url(#${e}inner)" stroke="${c}" stroke-width="3.4"/>
      <ellipse cx="150" cy="${s+1}" rx="${n-6}" ry="${r-5}" fill="none" stroke="${h}" opacity=".65"/>
      <path d="M${x+19} ${s-5} Q${x+34} ${s-r+2} 155 ${s-r+5} Q${x+46} ${s-r+9} ${x+19} ${s-5}" fill="#fff" opacity=".64"/>
      <path d="M${p-64} ${s+r-5} Q${p-34} ${s+r-6} ${p-13} ${s+7}" fill="none" stroke="white" opacity=".83" stroke-linecap="round" stroke-width="3.1"/>
    </g>`}function tM(i,e,t){let[n,s,,r,o,a]=t,c=i.curve===2?64:81,l=c*i.foot/i.rim+4,h=(u,d,m,x=1)=>`<circle r="${u}" fill="${d}" stroke="${m}" stroke-width="${x}"/>`,f=Array.from({length:22},(u,d)=>`<path transform="rotate(${d*360/22})" d="M0 ${-l-4} Q-18 ${-c+31} 0 ${-c+11} Q18 ${-c+31} 0 ${-l-4}" stroke="${r}" fill="none" opacity=".46"/>`).join("");return`<g transform="translate(150 87)">
    ${h(c,`url(#${e}base)`,a,1.6)}
    ${h(c-3,"none",n,2)}
    ${h(c-7,"none",r)}
    ${i.flat?"":f}
    <path d="M${-c+29} ${-c*.63} A${c-12} ${c-12} 0 0 1 ${c*.32} ${-c+16}" stroke="white" stroke-width="5" opacity=".66" stroke-linecap="round" fill="none"/>
    <g transform="translate(2 3)" opacity=".44">${h(l+4,o,"none")}</g>
    ${h(l+3,`url(#${e}outer)`,o)}
    ${h(l,`url(#${e}bisque)`,"#ab845c",1.1)}
    ${h(l-2,"none","#fff0ce")}
    ${i.flat?'<path d="M-18 -7q18-4 37 0m-47 6q27 4 55 0m-38 11q13 2 24 0" stroke="#b5946f" fill="none"/>':h(l-8,`url(#${e}inner)`,a,1.9)+h(l-11,"none",s)}
  </g>`}function Al(i,e=!1){let t="cqlot"+ ++Kv,n=i.white?jv:Jv;return`<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" viewBox="0 0 300 180" focusable="false">
    ${Qv(t,n)}
    ${e?tM(i,t,n):eM(i,t,n)}
  </svg>`}function Mm(){return Al(bn[2])}var nM=`<svg width="20" height="16" viewBox="0 0 24 20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">
   <path d="M4 11C-3 4 13 2 19 6l2 2m0-5v5h-5M20 10C27 17 11 19 5 15l-2-2m0 5v-5h5"/>
</svg>`;function iM(){let i=bn[2];return`<svg aria-hidden="true" viewBox="0 0 300 180" class="cq-stencil">
    <g fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="5 4" stroke-linejoin="round">
      <path d="${vm(i).edge}"/>
      <path d="M31 51A119 26 0 0 0 269 51"/>
    </g>
  </svg>`}var ym="\u8F7B\u70B9\u5668\u7269\u7FFB\u9762\uFF0C\u518D\u70B9\u9A8C\u8D27\u57AB\u653E\u5165\u3002\u4E5F\u53EF\u76F4\u63A5\u62D6\u5230\u57AB\u4E0A\u3002";function Sm(i,e,t){e.faces=bn.map((p,g)=>!!e.faces?.[g]),bn[e.pick]||(e.pick=null),bn[e.placed]||(e.placed=null),i.innerHTML=`<section class="cq-room" aria-label="\u74F7\u5668\u9A8C\u8D27\u684C">
    <div class="cq-table">
       ${bn.map((p,g)=>`<button type="button" class="cq-candidate" data-cq-item="${g}">
         <span class="cq-vessel"></span>
         <span class="cq-tag"><b>${p.mark}</b>${nM}<span></span></span>
       </button>`).join("")}
    </div>
    <div class="cq-work">
      <div class="cq-slip">
        <span class="cq-seal">\u8D27\u7B7E</span>
        <div><small>\u6311\u62C5\u5C0F\u8D29\u3000\xB7\u3000\u5FB7\u5316\u7A91\u8D27</small><strong>\u9752\u767D\u91C9\uFF0C\u655E\u53E3\u7897\uFF0C\u5E95\u6709\u5708\u8DB3</strong></div>
      </div>
      <button class="cq-mat" type="button" data-cq-pad>
        <span class="cq-mat-title"></span>
        <span class="cq-test"><span class="cq-copy"></span>${iM()}</span>
        <span class="cq-prompt"></span>
      </button>
      <button class="cq-verify" type="button" data-cq-check>\u6838\u5BF9\u8D27\u7B7E</button>
    </div>
  </section>`;let n=i.querySelector(".cq-room"),s=[...n.querySelectorAll("[data-cq-item]")],r=n.querySelector("[data-cq-pad]"),o=n.querySelector("[data-cq-check]"),a=()=>e.pick!==null&&e.pick!==e.placed;function c(){for(let[b,E]of s.entries()){let _=e.faces[b];E.dataset.face!==String(_)&&(E.dataset.face=String(_),E.querySelector(".cq-vessel").innerHTML=Al(bn[b],_),E.querySelector(".cq-tag span").textContent=_?"\u770B\u6B63\u9762":"\u770B\u5E95\u8DB3"),E.setAttribute("aria-label",bn[b].mark+"\u53F7\uFF0C"+(_?"\u5E95\u9762\uFF0C\u70B9\u51FB\u770B\u6B63\u9762":"\u6B63\u9762\uFF0C\u70B9\u51FB\u770B\u5E95\u8DB3")),E.setAttribute("aria-pressed",String(b===e.pick))}let p=e.placed,g=r.querySelector(".cq-copy"),y=bn[p],v=bn[e.pick],M=e.faces[p];r.querySelector(".cq-mat-title").textContent=y?`\u9A8C\u8D27\u57AB \xB7 ${y.mark}\u53F7${M?"\u5E95\u9762":"\u6B63\u9762"}`:"\u9A8C\u8D27\u57AB",r.querySelector(".cq-prompt").textContent=a()?`\u70B9\u51FB\u653E\u5165${v.mark}\u53F7`:y?"\u8F7B\u70B9\u7FFB\u9762 \xB7 \u53EF\u5BF9\u7167\u53E3\u6CBF\u4E0E\u5E95\u8DB3":"\u5C06\u5668\u7269\u62D6\u5165\u865A\u7EBF\u8F6E\u5ED3",r.classList.toggle("cq-pending",a()),r.classList.toggle("cq-inverted",!!M),g.innerHTML=y?Al(y,M):"",o.disabled=!y||a()}function l(p,g){c(),t.save(),t.hint(p,g)}function h(p){e.placed=e.pick=p,l(e.faces[p]?bn[p].note:"\u7528\u865A\u7EBF\u6BD4\u5BF9\u5668\u5F62\uFF0C\u8F7B\u70B9\u57AB\u4E0A\u7684\u5668\u7269\u53EF\u7FFB\u9762\u770B\u5E95\u8DB3\u3002")}function f(p){e.faces[p]=!e.faces[p],e.pick=p,l(e.faces[p]?bn[p].note:a()?"\u70B9\u4E00\u4E0B\u9A8C\u8D27\u57AB\uFF0C\u628A\u5668\u7269\u653E\u4E0A\u53BB\u6BD4\u4E00\u6BD4\u3002":"\u865A\u7EBF\u662F\u8D27\u7B7E\u6240\u9700\u7684\u7897\u5F62\u3002\u7559\u610F\u91C9\u8272\u548C\u5F00\u53E3\u5BBD\u5EA6\u3002")}let u=null,d=!1;function m(){u&&(u.origin.hasPointerCapture(u.pointer)&&u.origin.releasePointerCapture(u.pointer),u.ghost?.remove(),u=null,r.classList.remove("cq-over"))}function x(p){let g=r.getBoundingClientRect();return p.clientX>=g.left&&p.clientX<=g.right&&p.clientY>=g.top&&p.clientY<=g.bottom}return s.forEach((p,g)=>{p.onpointerdown=y=>{y.button!==0||!y.isPrimary||(m(),d=!1,u={x:y.clientX,y:y.clientY,origin:p,pointer:y.pointerId},p.setPointerCapture(y.pointerId))},p.onpointermove=y=>{if(!(!u||y.pointerId!==u.pointer)&&!(!u.ghost&&Math.hypot(y.clientX-u.x,y.clientY-u.y)<5)){if(!u.ghost){let v=document.createElement("div");v.className="cq-ghost",v.innerHTML=Al(bn[g],e.faces[g]),(n.closest("dialog")||document.body).appendChild(v),u.ghost=v,d=!0}u.ghost.style.left=y.clientX+"px",u.ghost.style.top=y.clientY+"px",r.classList.toggle("cq-over",x(y))}},p.onpointerup=y=>{if(!u||u.pointer!==y.pointerId)return;let v=u.ghost&&x(y);m(),v&&h(g)},p.onpointercancel=p.onlostpointercapture=m,p.onclick=y=>{(y.detail===0||!d)&&f(g),d=!1}}),r.onclick=()=>{a()?h(e.pick):bn[e.placed]?f(e.placed):t.hint(ym)},o.onclick=()=>{let p=bn[e.placed];!p||a()||(p.mismatch?(r.classList.remove("cq-miss"),r.offsetWidth,r.classList.add("cq-miss"),t.hint(p.mismatch,"error")):(o.disabled=!0,t.win()))},c(),t.hint(ym),m}var bm=[["\u53CC\u5854","\u8FA8\u53CC\u5854","\u9762\u5411\u5317\u65B9\u65F6\uFF0C\u5DE6\u624B\u662F\u897F\u3002\u5F00\u5143\u5BFA\u897F\u5854\u540D\u4EC1\u5BFF\uFF0C\u4E1C\u5854\u540D\u9547\u56FD\u3002","\u5728\u65E7\u7167\u91CC\u8BA4\u51FA\u4E24\u5EA7\u5854\u3002"],["\u74F7\u7897","\u9A8C\u74F7\u7897","\u5FB7\u5316\u7A91\u9752\u767D\u74F7\u7897\uFF0C\u655E\u53E3\uFF0C\u5E95\u6709\u5708\u8DB3\u3002","\u4ECE\u56DB\u4EF6\u5668\u7269\u4E2D\u627E\u51FA\u8D27\u7B7E\u4E0A\u7684\u7897\u3002"],["\u6D77\u8DEF","\u62FC\u6D77\u8DEF","\u74F7\u7897\u51FA\u7A91\u540E\uFF0C\u7ECF\u6C34\u9646\u8F6C\u8FD0\u5230\u5916\u6E2F\u88C5\u8239\u3002\u5B8B\u5143\u6CC9\u5DDE\u7684\u5E02\u8236\u53F8\u8D1F\u8D23\u7BA1\u7406\u6D77\u5916\u8D38\u6613\u3002","\u628A\u74F7\u7897\u4ECE\u7A91\u573A\u9001\u4E0A\u6D77\u8239\u3002"]];function sM(){let i=(e,t,n)=>`<g transform="translate(${e} ${t}) scale(${n})">
    <path d="M-2 0 0-20 2 0 10 8H-10Z"/>
    ${[0,1,2,3,4].map(s=>`<g transform="translate(0 ${s*16}) scale(${1+.105*s} 1)">
      <path d="M-11 9H11V25H-11ZM-17 6Q-9 8 0 0Q9 8 17 6L12 11H-12Z"/>
      <path fill="#eac982" d="M-1.6 20v-5q1.6-4 3.2 0v5zM-9 14h2v5h-2zM7 14h2v5H7z"/>
    </g>`).join("")}</g>`;return`<svg viewBox="0 0 440 250" aria-hidden="true" class="q-print">
    <defs>
      <linearGradient id="q-sea" x2="0" y2="1"><stop stop-color="#609480"/><stop offset="1" stop-color="#164942"/></linearGradient>
      <linearGradient id="q-sun" x2="0" y2="1"><stop stop-color="#ec975c"/><stop offset="1" stop-color="#faecaf"/></linearGradient>
    </defs>
    <circle cx="286" cy="97" r="61" fill="url(#q-sun)"/>
    <path fill="#edd9a3" d="M225 64h83l-22 3h-70zm98 23h82l-17 2h-75zM44 93h141l-31 3H18z"/>
    <path fill="#abc0a0" d="M0 93Q53 60 122 125L176 96Q196 90 219 122L242 112Q281 141 345 105L366 109Q405 70 440 78V190H0Z"/>
    <path fill="#70988a" d="M0 129Q76 83 158 143Q224 116 264 150Q309 131 351 139Q408 91 440 102V196H0Z"/>
    <g fill="#315e53">${i(75,52,1.15)}${i(183,81,.84)}
      <path d="M3 183v-28l22-9 14 8 23-7 14 8h17v-17h-9l15-17-4-9q11 12 36 12t37-12l-4 9 15 17h-10v20l32-9 38 13 10 19Z"/>
      <path stroke="#e3c286" stroke-width="3" d="M94 140h74m-61 6v14m11-14v14m27-14v14m11-14v14"/>
    </g>
    <path fill="url(#q-sea)" d="M0 161Q98 151 198 168Q348 179 440 147V250H0Z"/>
    <g fill="none" stroke="#eedca0" stroke-width="1.7" opacity=".62">
      ${Array.from({length:25},(e,t)=>`<path d="M${t*73%382} ${178+t*13%68}q13 -2 32 0t24 0"/>`).join("")}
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
  </svg>`}function Em(i,e){let t=Math.min(3,Math.max(0,i-1)),n=e==="win",s=e==="collect"?"\u9886\u53D6\u5C55\u7B7E":e==="return"?"\u4EA4\u7B7E\u70B9\u706F":e==="confirm"?"\u786E\u8BA4\u91CD\u65B0\u5F00\u59CB":n?"\u7EE7\u7EED\u5BFB\u8FF9":e==="complete"?"\u56DE\u5230\u8857\u4E0A":"\u7EE7\u7EED\u63A2\u7D22",r=e==="confirm"?"\u91CD\u65B0\u5F00\u59CB\u8FD9\u6BB5\u65C5\u7A0B\uFF1F":n?"\u5DF2\u76D6\u4E0A\u300C"+bm[t-1][0]+"\u300D\u5370":i===5?"\u4E00\u53EA\u7897\uFF0C\u5DF2\u626C\u5E06\u51FA\u6D77":i===4?"\u4E09\u5370\u9F50\uFF0C\u5F52\u8FD8\u5C55\u7B7E":i===0?"\u4E00\u53EA\u7897\u7684\u51FA\u6D77\u8DEF":"\u6211\u7684\u5BFB\u8FF9\u624B\u8BB0",o=e==="confirm"?"\u5F53\u524D\u7684\u5C55\u7B7E\u548C\u4E09\u5173\u6446\u653E\u8BB0\u5F55\u4F1A\u6E05\u7A7A\u3002":i===5?"\u8857\u706F\u5DF2\u4EAE\u3002\u4F60\u8BA4\u51FA\u4E86\u5F00\u5143\u5BFA\u53CC\u5854\uFF0C\u9A8C\u8FC7\u4E00\u53EA\u5FB7\u5316\u9752\u767D\u74F7\u7897\uFF0C\u53C8\u628A\u5B83\u9001\u4E0A\u4E86\u8FDC\u822A\u7684\u8239\u3002":i===0?"\u4E00\u53EA\u5FB7\u5316\u74F7\u7897\u8981\u4ECE\u6CC9\u5DDE\u51FA\u6D77\u3002\u8BF7\u66FF\u5B83\u96C6\u9F50\u4E09\u679A\u5370\u8BB0\uFF0C\u518D\u56DE\u6765\u70B9\u706F\u3002":i===4?"\u74F7\u7897\u5DF2\u8FD0\u62B5\u5916\u6E2F\uFF0C\u6D77\u8239\u5373\u5C06\u542F\u822A\u3002\u628A\u8FD9\u5F20\u5C55\u7B7E\u9001\u56DE\u51FA\u53D1\u7684\u5730\u65B9\u5427\u3002":t?"\u65B0\u7EBF\u7D22\u5DF2\u7ECF\u8BB0\u4E0B\u3002\u8DDF\u968F\u6307\u5357\u9488\uFF0C\u53BB\u627E\u4E0B\u4E00\u679A\u5370\u8BB0\u3002":"\u5148\u627E\u4E00\u5F20\u65E7\u7167\uFF0C\u770B\u770B\u955C\u5934\u91CC\u7684\u4E24\u5EA7\u5854\u3002";return`<article class="q-journal">
    <div class="q-cover">
      <span>\u6CC9 \u5DDE\u3000\xB7\u3000\u53E4 \u57CE \u624B \u8BB0</span>
      <strong>\u523A\u6850\u5BFB\u8FF9</strong><p>\u4E00\u53EA\u7897\u7684\u51FA\u6D77\u8DEF</p>
      ${sM()}
    </div>
    <section class="q-sheet">
      <div class="q-counter"><span>${i===0?"\u7A7A\u767D\u5C55\u7B7E":i===5?"\u5C55\u7B7E\u5DF2\u4EA4\u8FD8":"\u6211\u7684\u5C55\u7B7E"}</span><span>${t} / 3 \u679A\u5370\u8BB0</span></div>
      <h3>${r}</h3><p>${o}</p>
      <div class="q-entries">${bm.map(([a,c,l,h],f)=>`<div class="q-entry ${f<t?"earned":""} ${n&&t===f+1?"fresh":""}">
        <span class="q-stamp">${f<t?a:["\u58F9","\u8D30","\u53C1"][f]}</span>
        <div><strong>${c}</strong><p>${f<t?l:h}</p></div>
        ${f===1&&t>=2?'<div class="q-bowl">'+Mm()+"</div>":""}
      </div>`).join("")}</div>
      <div class="q-actions">
        ${i===5?'<button type="button" id="q-restart">'+(e==="confirm"?"\u53D6\u6D88":"\u518D\u73A9\u4E00\u5C40")+"</button>":""}
        <button type="button" id="q-action">${s}\u3000\u203A</button>
      </div>
    </section>
  </article>`}var Qu=[{label:"\u7532",x:139,y:160,offset:85,zoom:1.08},{label:"\u4E59",x:225,y:188,offset:0,zoom:1},{label:"\u4E19",x:310,y:149,offset:-93,zoom:1.13}],Rl=["\u4EC1\u5BFF\u5854","\u9547\u56FD\u5854"],ms=(i,e)=>Array.from({length:i},(t,n)=>e(n)).join("");function rM(){return`<g id="twPagoda" stroke="#443d2d" stroke-width="1.45" stroke-linejoin="round">
    <path d="M-39 294v-15h6v-17h66v17h6v15Z" fill="#9f8966"/>
    <path d="M-40 285h80 M-34 270h68 M-32 274h64" stroke="#e3d1a7" stroke-width="3"/>
    ${ms(5,i=>{let e=229-i*39,t=1-i*.079;return`<g transform="translate(0 ${e}) scale(${t} 1)">
        <path d="M-33 1h66l-2 38h-62Z" fill="#826c4c"/>
        <path d="M-21 1h41v37h-41Z" fill="#d9c49b"/>
        <path d="M-30 4h8v28h-8Z" fill="#ae9975"/>
        <path d="M-17 6v25m33 0V6M-30 35h60" stroke="#766447"/>
        ${ms(3,n=>`<path transform="translate(${(n-1)*13} 0)" d="M-3 26V14Q0 5 3 14V26Z" fill="#4a4536"/>`)}
        <path d="M-46 -8Q-34 -3 -21 -11L0 -20 21 -11Q34 -3 46 -8L35 2H-35Z" fill="#6c6046"/>
        <path d="M-45 -7Q-32 0 0 -6Q30 -1 45 -7 M-29 -7l12 -5M-11 -8l6 -7 M7 -8l-4 -7" stroke="#d9c49a" fill="none"/>
        <path d="M-42 -5v10m84 -10v10" stroke-width="1"/>
        <path d="M-45 7l3 -4 3 4ZM39 7l3 -4 3 4Z" fill="#625037"/>
        <path d="M-33 4H33" stroke="#584932" stroke-width="4"/>
      </g>`})}
    <path d="M-16 62L0 47 16 62Z" fill="#665639"/>
    <path d="M0 51V23 M-4 35h8 M-6 40h12 M-8 45H8 M-9 50H9" stroke-width="2.3"/>
    <circle cy="32" r="2.9" fill="#766046"/>
  </g>`}function oM(){return`<g id="twHall" stroke="#503a29" stroke-linejoin="round" stroke-width="1.5">
    <path d="M-146 308v-16h8v-80h276v80h8v16Z" fill="#7c4029"/>
    <path d="M-138 217h276v9h-276zm0 68h276v14h-276z" fill="#392e20"/>
    ${ms(7,i=>`<g transform="translate(${(i-3)*38} 0)">
      <rect x="-14" y="235" width="28" height="53" fill="${i===3?"#453125":"#bc9055"}"/>
      <path d="M-9 236v38m6-38v38m6-38v38m6-38v38M-14 241h28m-28 7h28m-28 7h28m-28 7h28m-28 7h28" stroke="#59402a"/>
      <path d="M-15 276h30v12h-30Z" fill="#6f3729"/>
    </g>`)}
    <path d="M-151 305v-9h302v9h7v9h-316v-9Z" fill="#b29a75"/>
    <path d="M-50 298h100l20 23H-70Z" fill="#dfcda3"/>
    <path d="M-52 303H52M-56 309H56M-61 315H61M-144 303h78m132 0h78" stroke="#7f6b50"/>
    <path d="M-104 211v-55h208v55Z" fill="#623c29"/>
    <path d="M-90 201v-34h180v34Z" fill="#b7824f"/>
    ${ms(13,i=>`<path d="M${(i-6)*14} 167v32" stroke-width="4"/>`)}
    ${[[164,136],[218,174]].map(([i,e])=>`<g transform="translate(0 ${i})">
      <path d="M${-e} -21 Q${-e+32} -4 -86 -49 C-32 -45 32 -45 86 -49 Q${e-32} -4 ${e} -21 Q${e-7} -6 ${e-25} 0 Q0 11 ${-e+25} 0 Q${-e+7} -6 ${-e} -21Z" fill="#a24e31"/>
      ${ms(31,t=>`<path d="M${(t-15)*5.68} -44L${(t-15)*(e-28)/15} ${-Math.abs(t-15)*.76}" stroke="#d99a5a" stroke-width="1.65"/>`)}
      <path d="M-110 -63Q-98 -43 -75 -47 Q0 -43 75 -47Q98 -43 110 -63Q98 -33 77 -39H-77Q-98 -33 -110 -63Z" fill="#574933"/>
      <path d="M${-e} -21Q${-e+8} 2 0 -4Q${e-8} 2 ${e} -21" fill="none" stroke="#dbb879" stroke-width="4"/>
      <path d="M${-e} -24Q${-e+10} 7 0 1Q${e-10} 7 ${e} -24" stroke-width="3.4" fill="none"/>
    </g>`).join("")}
    <rect x="-29" y="224" width="58" height="14" fill="#362e22" stroke="#bd9154"/>
    <path d="M-17 231h34" stroke="#d6b36f" stroke-width="3"/>
    ${ms(6,i=>`<g transform="translate(${(i-2.5)*42} 225)"><path d="M0 0v28"/><ellipse cy="15" rx="7" ry="8" fill="#a04026"/><path d="M-3 7h6M-3 23h6" stroke="#e4bc78"/></g>`)}
  </g>`}function aM(){return`<defs>
    <linearGradient id="twSky" x2="0" y2="1"><stop stop-color="#e3c995"/><stop offset=".5" stop-color="#f3e4bd"/><stop offset="1" stop-color="#c2ad7e"/></linearGradient>
    <radialGradient id="twAge"><stop offset=".55" stop-color="#603211" stop-opacity="0"/><stop offset="1" stop-color="#622f12" stop-opacity=".21"/></radialGradient>
    <pattern id="twSpeck" width="143" height="97" patternUnits="userSpaceOnUse">
      ${ms(113,i=>`<circle cx="${i*19%143}" cy="${(34*i*i+7*i)%97}" r="${.41+i%5*.18}" fill="${i%2?"#4d3516":"#ffffd8"}" opacity=".24"/>`)}
    </pattern>
    <clipPath id="twTear"><path d="M0 0H522l-8 13 7 3-9 9 5 8-25 25 23-14 5-11 16-5 9-15L577 0h23v340H460l-24-12-19 5-31-6-44 12H179l-16-15-29-1-21-19-24 8-23-11-12 13-23-10-7 3-24-18Z"/></clipPath>
    ${rM()}${oM()}
    <g id="twTree">
      <path d="M-4 0L-11-42-26-57-11-51-4-45 4-77 2-52 19-66 23-62 6-44 2-10 6 0Z" fill="#4e4732"/>
      ${ms(22,i=>`<ellipse cx="${Math.sin(i*2.4)*(6+i*1.55)}" cy="${-61+Math.cos(i*2.4)*(6+i)}" rx="${14+i%4*2}" ry="${11+i%7}" fill="${["#7f8250","#606441","#484d36","#888858"][i%4]}" />`)}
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
      ${[0,28,62,116,493,542,588,608].map((i,e)=>`<use href="#twTree" transform="translate(${i} ${302+e%3*6}) scale(${[1.64,1.42,.78,.66,.7,.96,1.26,1.74][e]})"/>`).join("")}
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
  </defs>`}function cM(){return`<svg viewBox="0 0 450 232" class="tw-plan-art" aria-label="\u4E0A\u5317\u4E0B\u5357\uFF0C\u897F\u5854\u5728\u5DE6\uFF0C\u4E1C\u5854\u5728\u53F3\uFF0C\u4E3B\u6BBF\u5728\u4E2D\u8F74\u7EBF\u4E0A\u3002">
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
    ${[[65,72,17],[67,112,11],[383,65,15],[366,138,13],[301,110,10],[152,105,10],[120,42,10]].map(([e,t,n])=>`<g transform="translate(${e} ${t})" fill="#90a278" stroke="#617e62"><circle r="${n}"/><circle cx="-7" cy="-7" r="${n*.68}" fill="#b2b889"/></g>`).join("")}
    <g stroke="#784430" stroke-width="1.4">
      <path d="M157 43H293V98H157Z" fill="#d29970"/>
      <path d="M151 35H299V88H151Z" fill="#b56143"/>
      <path d="M151 35l18 26-18 27M299 35l-18 26 18 27M169 61h112" fill="none" stroke="#f1bf80" stroke-width="2"/>
      <rect x="195" y="47" width="60" height="29" rx="2" fill="#7d3c29"/>
    </g>
    <g font-size="17" font-weight="700" text-anchor="middle" fill="#2b4a41">
      <text x="225" y="68" fill="#fff0c7">\u4E3B\u6BBF</text>
      ${[111,339].map((e,t)=>`<g transform="translate(${e} 63)">
        <path d="M-24-9l15-15H9L24-9V9L9 24H-9L-24 9Z" fill="#426356" stroke="#234b3e" stroke-width="2"/>
        <path d="M-17-7l10-10H7L17-7V7L7 17H-7L-17 7Z" fill="#a2af84" stroke="#dec88e"/>
        <circle r="8" fill="#33534c"/><text y="44">${t?"\u4E1C":"\u897F"}\u5854</text></g>`).join("")}
      <text x="427" y="27">\u5317</text>
      <path d="M427 33l-10 33 10-8 10 8Z" fill="#a63c28" stroke="#923522"/>
      <path d="M427 35V58L435 64Z" fill="#c68d55"/>
    </g>
    <path data-tw-arrow stroke="#a63628" stroke-width="3" stroke-linecap="round" fill="none"/>
  </svg>`}function Tm(i,e,t){Qu[e.camera]||(e.camera=0),e.aligned??=!1,e.slots??=["",""];let n="",s=!1;i.innerHTML=`<div class="tw-board">
    <section class="tw-keepsake">
      <div class="tw-heading"><strong>\u5F00\u5143\u5BFA\u65E7\u7167</strong><span>\u8FB9\u6CE8 \xB7 \u62CD\u6444\u8005\u9762\u5317 \u2191</span></div>
      <div class="tw-paper">
        <div class="tw-mount">
          <svg viewBox="0 0 600 340" role="img" aria-label="\u6CDB\u9EC4\u7684\u65E7\u7167\u91CC\uFF0C\u4E3B\u6BBF\u5C45\u4E2D\uFF0C\u53CC\u5854\u5206\u7ACB\u4E24\u4FA7">
            ${aM()}
            <g clip-path="url(#twTear)">
              <use href="#twScene"/><rect width="600" height="340" fill="url(#twSpeck)"/>
              <path d="M0 51L194 85 253 84 600 144M56 340L176 201 189 174 221 138 326 0" stroke="#fff5d8" fill="none" opacity=".36" stroke-width="1.8"/>
            </g>
          </svg>
          <div class="tw-slots">${Rl.map((x,p)=>`<button class="tw-slot" data-tw-slot="${p}" style="left:${p?84.5:15.5}%"></button>`).join("")}</div>
        </div>
      </div>
      <div class="tw-action"><div><b></b><p></p></div><button class="tw-check" data-tw-check></button></div>
    </section>
    <section class="tw-tools">
      <div class="tw-heading"><strong>\u9662\u843D\u56FE</strong><span data-tw-legend></span></div>
      <div class="tw-plan">${cM()}${Qu.map(({x,y:p,label:g},y)=>`<button class="tw-camera" aria-label="${g}\u673A\u4F4D" data-tw-camera="${y}" style="left:${x/450*100}%;top:${p/232*100}%">${g}</button>`).join("")}</div>
      <div class="tw-finder"></div>
      <div class="tw-tray">
        <b>\u8FA8\u5854\u7B14\u8BB0</b>
        <p>\u897F\u5854\u540D\u4EC1\u5BFF\uFF0C\u4E1C\u5854\u540D\u9547\u56FD\u3002</p>
        <div>${[...Rl].reverse().map(x=>`<button draggable="true" class="tw-tag" data-tw-tag="${x}">${x}</button>`).join("")}</div>
      </div>
    </section>
  </div>`;let r=x=>i.querySelector(x),o=[...i.querySelectorAll("[data-tw-slot]")],a=[...i.querySelectorAll("[data-tw-tag]")],c=[...i.querySelectorAll("[data-tw-camera]")],l=r(".tw-finder"),h=r("[data-tw-check]");function f(){o.forEach((x,p)=>{let g=e.slots[p];x.textContent=g||"\u586B\u5854\u540D",x.classList.toggle("tw-filled",!!g),x.setAttribute("aria-label",`${p?"\u53F3":"\u5DE6"}\u5854\uFF0C${g||"\u586B\u5854\u540D"}`),x.setAttribute("aria-pressed",String(!!g&&g===n)),x.draggable=!!g}),a.forEach(x=>{x.setAttribute("aria-pressed",String(x.dataset.twTag===n)),x.classList.toggle("tw-used",e.slots.includes(x.dataset.twTag))})}function u(x=!1){let{x:p,y:g,zoom:y,offset:v,label:M}=Qu[e.camera],b=e.aligned;if(r(".tw-slots").hidden=r(".tw-tray").hidden=!b,l.hidden=b,r("[data-tw-legend]").textContent=b?`\u5DF2\u5BF9\u9F50 \xB7 ${M}\u673A\u4F4D`:"\u8F7B\u70B9\u7532\u3001\u4E59\u3001\u4E19\u5207\u6362\u673A\u4F4D",r("[data-tw-arrow]").setAttribute("d",`M${p} ${g-15}v-26m-7 8 7-8 7 8`),c.forEach((C,T)=>{C.setAttribute("aria-pressed",String(T===e.camera)),C.disabled=b}),r(".tw-action b").textContent=b?"\u8D30 \xB7 \u8865\u4E0A\u5854\u540D":"\u58F9 \xB7 \u627E\u5230\u62CD\u6444\u70B9",r(".tw-action p").textContent=b?"\u62D6\u52A8\u540D\u724C\uFF0C\u6216\u5148\u70B9\u540D\u724C\u518D\u70B9\u7167\u7247\u4E2D\u7684\u5854\u3002":"\u5728\u9662\u843D\u56FE\u4E2D\u9009\u4E00\u4E2A\u673A\u4F4D\uFF0C\u8BA9\u9884\u89C8\u4E0E\u65E7\u7167\u91CD\u5408\u3002",h.textContent=b?"\u76D6\u7AE0":"\u5BF9\u9F50\u65E7\u7167",b)return f();let E=C=>`translate(${300+v*C} 295) scale(${1+(y-1)*C}) translate(-300 -295)`,_=E(1),S=E(.36);l.innerHTML=`<svg viewBox="0 0 600 340" role="img" aria-label="${M}\u673A\u4F4D\u9884\u89C8">
      <use href="#twBackdrop"/>
      <use href="#twPair" transform="${S}"/>
      <g transform="${_}"><use href="#twHall" x="300"/></g>
      <use href="#twForeground"/>
      ${x?`<g fill="none" stroke-linejoin="round" stroke-width="4.5">
        <g stroke="#fff09d"><use href="#twPairEdge" transform="${S}"/><use href="#twHallEdge" transform="${_}"/></g>
        <g stroke="#9e3220" stroke-dasharray="11 7"><use href="#twPairEdge"/><use href="#twHallEdge"/></g>
      </g>`:""}
      <g fill="none" stroke="#fff5d0" stroke-width="3"><path d="M19 54V19H54M546 19h35v35M19 286v35h35m492 0h35v-35"/><path d="M300 149v42m-21-21h42" stroke-width="2.5"/></g>
    </svg><span>${M} \xB7 ${x?"\u865A\u7EBF\u4E3A\u65E7\u7167\u8F6E\u5ED3":"\u673A\u4F4D\u9884\u89C8"}</span>`}function d(x){if(!n)return e.slots[x]?(n=e.slots[x],f(),t.hint("\u518D\u70B9\u53E6\u4E00\u5EA7\u5854\uFF0C\u4EA4\u6362\u4E24\u5757\u540D\u724C\u3002")):t.hint("\u5148\u9009\u4E00\u5757\u540D\u724C\uFF0C\u518D\u70B9\u7167\u7247\u4E2D\u7684\u5854\u3002");let p=e.slots.indexOf(n);p!==-1&&(e.slots[p]=e.slots[x]),e.slots[x]=n,n="",t.save(),f(),t.hint(e.slots.every(Boolean)?"\u5854\u540D\u5DF2\u8865\u9F50\uFF0C\u70B9\u51FB\u300C\u76D6\u7AE0\u300D\u6838\u9A8C\u3002":"\u7ED9\u53E6\u4E00\u5EA7\u5854\u4E5F\u8865\u4E0A\u540D\u5B57\u5427\u3002")}function m(){if(!s){if(!e.aligned)return e.camera!==1?(u(!0),t.hint(`\u9884\u89C8\u4E2D\u7684\u4E3B\u6BBF\u504F${e.camera===0?"\u53F3":"\u5DE6"}\u3002\u6CBF\u65E7\u7167\u865A\u7EBF\u6BD4\u4E00\u6BD4\uFF0C\u6362\u4E2A\u673A\u4F4D\u518D\u8BD5\u3002`,"error")):(e.aligned=!0,t.save(),u(),t.hint("\u8F6E\u5ED3\u91CD\u5408\uFF01\u8BFB\u8BFB\u8FA8\u5854\u7B14\u8BB0\uFF0C\u6309\u62CD\u6444\u8005\u7684\u65B9\u5411\u8FA8\u522B\u4E1C\u897F\u3002","ok"));if(!e.slots.every(Boolean))return t.hint("\u8FD8\u6709\u5854\u6CA1\u6709\u540D\u5B57\uFF0C\u5148\u628A\u4E24\u5757\u540D\u724C\u653E\u597D\u3002","error");if(e.slots[0]!==Rl[0]||e.slots[1]!==Rl[1])return t.hint("\u5854\u540D\u653E\u53CD\u4E86\u3002\u9762\u5317\u65F6\u5DE6\u624B\u662F\u897F\uFF0C\u4F9D\u6B21\u70B9\u7167\u7247\u4E0A\u7684\u4E24\u5757\u540D\u724C\u5373\u53EF\u4EA4\u6362\u3002","error");s=!0,t.win()}}c.forEach((x,p)=>x.onclick=()=>{e.camera=p,t.save(),u(),t.hint("\u5BF9\u7167\u4E3B\u6BBF\u548C\u4E24\u5EA7\u5854\u7684\u4F4D\u7F6E\uFF0C\u9009\u597D\u540E\u70B9\u51FB\u300C\u5BF9\u9F50\u65E7\u7167\u300D\u3002")}),a.forEach(x=>x.onclick=()=>{n=x.dataset.twTag===n?"":x.dataset.twTag,f(),t.hint(n?`\u9009\u4E2D\u4E86\u300C${n}\u300D\uFF0C\u70B9\u7167\u7247\u4E2D\u7684\u5854\u653E\u4E0B\u540D\u724C\u3002`:"\u9009\u62E9\u540D\u724C\uFF0C\u8865\u9F50\u5854\u540D\u3002")}),[...a,...o].forEach(x=>{x.ondragstart=p=>{if(n=x.dataset.twTag||e.slots[Number(x.dataset.twSlot)],!n)return p.preventDefault();p.dataTransfer.setData("text/plain",n),p.dataTransfer.effectAllowed="move",f()},x.ondragend=()=>o.forEach(p=>p.classList.remove("tw-over"))}),o.forEach((x,p)=>{x.onclick=()=>d(p),x.ondragover=g=>{n&&(g.preventDefault(),g.dataTransfer.dropEffect="move",x.classList.add("tw-over"))},x.ondragleave=()=>x.classList.remove("tw-over"),x.ondrop=g=>{g.preventDefault(),x.classList.remove("tw-over"),n&&d(p)}}),h.onclick=m,u(),t.hint(e.aligned?"\u65E7\u7167\u5DF2\u7ECF\u5BF9\u9F50\u3002\u8BFB\u8BFB\u8FA8\u5854\u7B14\u8BB0\uFF0C\u7ED9\u4E24\u5EA7\u5854\u8865\u4E0A\u540D\u5B57\u3002":"\u770B\u770B\u65E7\u7167\u91CC\u4E3B\u6BBF\u7684\u4F4D\u7F6E\uFF0C\u518D\u5728\u9662\u843D\u56FE\u4E2D\u8BD5\u8BD5\u4E09\u4E2A\u673A\u4F4D\u3002")}var wm=["kiln","relay","ship","office"],ef=["\u5FB7\u5316\u5C71\u9E93","\u6CC9\u5DDE\u57CE\u53A2","\u77F3\u6E56\u7801\u5934","\u8D38\u6613\u7BA1\u7406"],Js={ship:["\u5916\u6E2F\u88C5\u8239","\u5C06\u8D27\u7BB1\u540A\u4E0A\u6D77\u8239",'<path d="M3 23h30l-6 6H9zM17 3v20M15 7 6 20h9zM20 6l9 14h-9zM4 33q3-3 7 0t7 0t7 0t7 0"/>'],office:["\u5E02\u8236\u53F8","\u638C\u7BA1\u6D77\u5916\u8D38\u6613\u4E8B\u52A1",'<path d="M2 14q8 0 16-10 8 10 16 10l-3 3H5zM8 17v12m20-12v12M4 29h28M2 32h32M14 29v-9h8v9M16 12h4"/>'],kiln:["\u7A91\u53E3\u751F\u4EA7","\u5851\u576F\u3001\u65BD\u91C9\u3001\u5165\u7A91",'<path d="M3 30h30M6 30V19a12 12 0 0 1 24 0v11M11 30v-6a7 7 0 0 1 14 0v6M23 8V3h5v9M17 29q-5-2 1-8 6 7 1 8"/>'],relay:["\u6C34\u9646\u8F6C\u8FD0","\u63A5\u9A73\u8F66\u9A6C\u4E0E\u821F\u696B",'<path d="M3 25h30M5 25Q18 3 31 25M10 25a8 8 0 0 1 16 0M3 13V7h27l-4-4m4 4-4 4M3 31q4-3 8 0t7 0t7 0t8 0"/>']},tf=["M47 231 Q101 254 197 237","M197 237 C311 212 394 270 517 237","M517 237 C644 198 707 276 837 237","M837 237 Q933 247 1016 222"],lM=i=>`<svg aria-hidden="true" viewBox="0 0 36 36" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round">${Js[i][2]}</svg>`,Zr=(i,e)=>Array.from({length:i},(t,n)=>e(n)).join(""),bt=(i,e,t,n=1)=>`<use href="#vq-${i}" transform="translate(${e} ${t}) scale(${n})"/>`;function hM(){let i=(t,n,s,r=1)=>Zr(s,o=>bt("tree",t+o*18*r,n+Math.sin(o*2.3)*5,r*(.73+.33*Math.cos(o*3.7)))),e=(t,n,s,r)=>Zr(s,o=>bt("house",t+o*55*r,n+Math.sin(o*17)*7,r*(.92+.16*Math.sin(o*4))));return`<svg class="voy-paint" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1080 344" preserveAspectRatio="none" role="img" aria-label="\u624B\u7ED8\u6D77\u8DEF\u56FE\u3002\u5C71\u5761\u4E0A\u7089\u706B\u6B63\u65FA\uFF0C\u77F3\u6865\u8DE8\u8FC7\u57CE\u4E2D\u6C34\u9053\uFF0C\u6D77\u8239\u505C\u5728\u6808\u6865\u5916\u3002">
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
      ${bt("sail",-37,1,.65)}${bt("sail",13,0,.98)}${bt("sail",77,-4,.5)}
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
  <g opacity=".5">${bt("hills",-50,-52,1.5)}${bt("hills",402,11,.88)}${bt("hills",882,48,.63)}</g>
  <path d="M0 52Q42 44 84 57T173 54M214 47h131q10 0 4-5-9-4-15 4m-80 8h102M546 68h173q19-5 2-9-10 0-15 8m-51 7 82-1" stroke="#fbf3d2" fill="none" opacity=".85" stroke-width="3"/>
  ${bt("hills",-22,10,.9)}${bt("hills",290,33,.71)}
  ${bt("bird",574,40,.92)}${bt("bird",601,31,.57)}${bt("bird",735,55,.8)}${bt("bird",761,43,.54)}
  <defs><path id="vq-water" d="M0 181 580 151Q805 121 1080 125V344H0Z"/></defs><use href="#vq-water" fill="url(#vq-sea)"/>
  <use href="#vq-water" fill="url(#vq-wave)" style="fill:url(#vq-wave)" opacity=".7"/>
  <path d="M0 133Q44 93 153 107T277 144Q341 158 437 142T638 152L738 170 713 192Q608 176 456 199L322 241Q302 265 461 283L515 344H0Z" fill="url(#vq-land)" stroke="#f4e2b2" stroke-width="4"/>
  <path d="M514 157Q441 174 530 194T601 223Q605 240 503 254L412 238Q547 210 485 201T414 147Z" fill="#6bafa4"/>
  <path d="M314 237Q398 202 507 208" fill="none" stroke="#fff0b7" opacity=".6" stroke-width="8"/>
  <path d="M0 145Q67 120 144 167T271 191L326 222Q139 178 0 221Z" fill="#90a661"/>
  ${i(-1,141,9,.9)}${i(217,165,6,.7)}${i(350,142,15,.78)}
  ${e(359,149,8,.68)}${e(565,164,5,.65)}
  <g transform="translate(478 144)">
    ${Zr(4,t=>`<g transform="translate(0 ${-t*17}) scale(${1-t*.1})"><path d="M-16 2v-20h32V2" fill="#d6b07e" stroke="#745a36"/><path d="M-6 0v-13H6V0" fill="#725236"/><path d="M-29-18Q-25-13-12-24h24q8 9 17 6-9 8-58 0" fill="#345e55" stroke="#39493c"/></g>`)}
    <path d="M-21-69Q0-73 0-93Q0-75 21-69Z" fill="#36554b"/>
  </g>
  ${bt("house",416,164,1.11)}${bt("house",550,155,1.23)}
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
  ${bt("tree",43,198,1.29)}${bt("tree",248,161,1.06)}${bt("house",293,181,.88)}
  ${bt("crate",221,194,.8)}${bt("crate",245,202,.7)}${bt("crate",236,189,.61)}
  <g stroke="#775838" stroke-width="1.65" stroke-linejoin="round">
    <path d="M390 190Q473 141 613 179L608 195Q598 196 580 190Q544 150 520 184Q510 190 471 188Q451 166 419 193L390 202Z" fill="#e4c089"/>
    <path d="M389 187Q473 139 615 175" fill="none" stroke="#f6dfab" stroke-width="5"/>
    ${Zr(13,t=>`<path d="M${397+t*17} ${164+.00145*(t*17-116)**2}v-11"/>`)}
    <path d="M396 171Q480 129 603 159" stroke="#735537" stroke-width="2" fill="none"/>
  </g>
  ${i(322,192,4,.92)}${i(607,164,5,.59)}
  <g stroke="#674224" fill="#a15d36" stroke-width="2">
    ${Zr(7,t=>`<path d="M${651+t*21} 184v25h6v-25Z"/>`)}
    <path d="M639 166 776 172 799 189 641 185Z" fill="#dc9c59"/>
    ${Zr(13,t=>`<path d="M${646+t*11} ${167+t*.51}l14 17" opacity=".62"/>`)}
    <path d="M647 188h151" stroke-width="5"/>
  </g>
  ${bt("crate",657,174,.9)}${bt("crate",683,176,.91)}${bt("crate",672,158,.9)}${bt("crate",738,180,.73)}
  <g class="voy-boat">${bt("junk",866,184,1.03)}</g>
  <path d="M386 190Q406 191 423 187M612 224h50M810 210q74 9 153-2M871 218h36" stroke="#fff8d6" stroke-width="2.5" fill="none" opacity=".88"/>
  <path d="M320 251Q426 264 599 271T1080 252V344H0V270L55 264Z" fill="#fff3cb" opacity=".12"/>
  <rect width="1080" height="344" filter="url(#vq-grain)" opacity=".19" style="mix-blend-mode:multiply"/>
  <g fill="none" stroke-linecap="round">
  <path d="${tf.join(" ")}" stroke="#fef2c3" stroke-width="7" opacity=".82"/>
  ${tf.map(t=>`<path class="voy-leg" d="${t}" stroke="#98452d" stroke-width="3" stroke-dasharray="7 8"/>`).join("")}
  <path class="voy-progress" stroke="#1e655c" stroke-width="4"/>
  </g>
  ${[197,517,837].map(t=>`<g transform="translate(${t} 237)"><path d="M0 8v20" stroke="#89552b" stroke-width="3"/><circle r="9" fill="#f9edbf" stroke="#8d452d" stroke-width="3"/><circle r="4" fill="#a83f25"/></g>`).join("")}
  <path d="m1003 215 20 5-12 15" stroke="#823d24" stroke-width="4" fill="none"/>
  </svg>`}var uM=`<svg viewBox="0 0 64 52" role="img" aria-label="\u9752\u767D\u74F7\u7897">
  <defs><linearGradient id="vq-glaze" x2=".2" y2="1">
    <stop stop-color="#fafff2"/><stop offset=".5" stop-color="#c7f4eb"/><stop offset="1" stop-color="#63aca6"/>
  </linearGradient></defs>
  <g stroke="#20544d" stroke-width="2.3" fill="url(#vq-glaze)">
    <path d="M21 34h22v9q-11 6-22 0Z"/><path d="M4 14q5 26 28 26t28-26Z"/>
    <ellipse cx="32" cy="14" rx="28" ry="8" fill="#fffbe5"/><ellipse cx="32" cy="15" rx="21" ry="4.6" fill="#9dd1c7" stroke="#85c7be" stroke-width="1"/>
    <path d="M12 24q19 9 40 0" stroke="#4a9393" fill="none" stroke-width="1.4"/>
    <path d="M11 14q4-4 20-4M18 29l7 5" stroke="#fff" fill="none" stroke-linecap="round"/>
  </g></svg>`;function Am(i,e){return e?e==="office"?"\u5E02\u8236\u53F8\u8D1F\u8D23\u7BA1\u7406\u6D77\u5916\u8D38\u6613\uFF0C\u74F7\u7897\u4E0D\u5FC5\u8FD0\u8FDB\u8859\u95E8\u3002\u8BD5\u8BD5\u56FE\u4FA7\u7684\u7BA1\u7406\u680F\u3002":i===0?"\u5C71\u91CC\u53EA\u6709\u74F7\u571F\u3002\u5148\u8BA9\u7A91\u706B\u628A\u6CE5\u576F\u70E7\u6210\u7897\uFF0C\u518D\u542F\u7A0B\u3002":i===1?e==="ship"?"\u6D77\u8239\u8FD8\u5728\u5916\u6E2F\u3002\u5C71\u8DEF\u5230\u8FD9\u91CC\u63A5\u4E0A\u6C34\u9053\uFF0C\u8981\u5148\u6362\u6210\u4EC0\u4E48\u6765\u8FD0\u8D27\uFF1F":"\u7897\u5DF2\u70E7\u597D\uFF0C\u57CE\u8FB9\u6709\u8F66\u9A6C\u548C\u5C0F\u821F\uFF0C\u8BE5\u6362\u4E00\u79CD\u8FD0\u6CD5\u4E86\u3002":i===2?"\u5DF2\u7ECF\u5230\u4E86\u77F3\u6E56\u7801\u5934\uFF0C\u8D27\u7BB1\u8FD8\u5728\u5CB8\u4E0A\u3002\u8BE5\u8BA9\u74F7\u7897\u4E0A\u8239\u4E86\u3002":"\u8239\u5728\u7801\u5934\u7B49\u5019\u3002\u7BA1\u7406\u6D77\u5916\u8D38\u6613\u7684\u662F\u5B98\u7F72\uFF0C\u54EA\u5F20\u5361\u4EE3\u8868\u5B83\uFF1F":ef[i]+"\u8FD8\u7F3A\u4E00\u5F20\u5361\uFF0C\u8BF7\u8865\u4E0A\u540E\u518D\u8BD5\u3002"}function Rm(i,e,t){(!Array.isArray(e.slots)||e.slots.length!==4)&&(e.slots=Array(4).fill(null));let n=e.slots,s=null,r=null,o=!1,a=!1,c,l=!1,h=Number.isInteger(e.failed)&&e.failed>=0&&e.failed<4?e.failed:-1,f=Math.max(0,h),u="\u62D6\u52A8\u5361\u7247\uFF0C\u6216\u70B9\u9009\u5361\u7247\u518D\u70B9\u7A7A\u4F4D\u3002\u6392\u597D\u4E09\u7AD9\uFF0C\u53E6\u9009\u4E00\u5F20\u8D1F\u8D23\u8D38\u6613\u7BA1\u7406\u3002";i.innerHTML=`<div class="voy-wrap">
    <div class="voy-chart">
      ${hM()}
      ${ef.map((A,N)=>`<button type="button" class="voy-site" data-voy-slot="${N}">
        <small>${N===3?"\u25C7 ":""}${A}${N===3?" \u25C7":""}</small><strong></strong>
      </button>`).join("")}
      <div class="voy-bowl">${uM}</div>
    </div>
    <div class="voy-shelf">
      ${Object.entries(Js).map(([A,[N,P]])=>`<button type="button" class="voy-card" data-voy-card="${A}">
        ${lM(A)}<span><strong>${N}</strong><small>${P}</small></span>
      </button>`).join("")}
      <div class="voy-choices">
        <button type="button" class="voy-start" data-voy-run><b>\u25B6</b> \u8BD5\u8FD0</button>
        <button type="button" class="voy-reset">\u6536\u56DE\u5361\u7247</button>
      </div>
    </div></div>`;let d=i.querySelector(".voy-wrap"),m=[...d.querySelectorAll(".voy-site")],x=[...d.querySelectorAll(".voy-card")],p=d.querySelector(".voy-bowl"),g=d.querySelector("[data-voy-run]"),y=d.querySelector(".voy-reset"),v=[...d.querySelectorAll(".voy-leg")],M=v.map(A=>A.getTotalLength()),b=d.querySelector(".voy-progress");function E(A,N){let P=v[A].getPointAtLength(M[A]*N);p.style.left=P.x/10.8+"%",p.style.top=P.y/3.44+"%"}function _(){m.forEach((A,N)=>{let P=n[N],U=!!(P&&P===s);A.classList.toggle("voy-placed",!!P),A.classList.toggle("voy-selected",U),A.classList.toggle("voy-error",h===N),A.classList.toggle("voy-pass",N<f),A.setAttribute("aria-pressed",String(U)),A.setAttribute("aria-label",ef[N]+"\uFF0C"+(P?Js[P][0]:"\u5F85\u653E\u7F6E")),A.querySelector("strong").textContent=(N<f?"\u2713 ":h===N?"\xD7 ":"")+(P?Js[P][0]:"\uFF0B"),A.disabled=o}),x.forEach(A=>{let N=A.dataset.voyCard;A.classList.toggle("voy-used",n.includes(N)),A.classList.toggle("voy-selected",s===N),A.setAttribute("aria-pressed",String(N===s)),A.disabled=o}),d.classList.toggle("voy-playing",o),g.disabled=o,g.innerHTML=o?"\u8BD5\u8FD0\u4E2D\u2026":"<b>\u25B6</b> \u8BD5\u8FD0",y.disabled=o||!n.some(Boolean),b.setAttribute("d",tf.slice(0,Math.min(f,3)).join(" ")),o||E(Math.min(2,Math.max(h,0)),h<0?0:1)}function S(A){s=null,e.failed=h=-1,f=0,t.save(),_(),t.hint(A)}function C(A){s=s===A?null:A,_(),t.hint(s?"\u5DF2\u9009\u300C"+Js[A][0]+"\u300D\uFF0C\u70B9\u4E00\u4E0B\u76EE\u7684\u5730\u5373\u53EF\u653E\u7F6E\u6216\u6362\u4F4D\u3002":u)}function T(A,N){let P=n.indexOf(A);if(P===N){s=null,_(),t.hint(u);return}P!==-1&&(n[P]=n[N]),n[N]=A,S(n.every(Boolean)?"\u56DB\u5F20\u5361\u7247\u5747\u5DF2\u5C31\u4F4D\u3002\u70B9\u300C\u8BD5\u8FD0\u300D\uFF0C\u770B\u770B\u74F7\u7897\u80FD\u5426\u987A\u5229\u51FA\u6D77\u3002":"\u5DF2\u653E\u5165\u300C"+Js[A][0]+"\u300D\u3002\u628A\u4E00\u5F20\u5361\u653E\u5230\u53E6\u4E00\u5F20\u4E0A\u53EF\u4EE5\u6362\u4F4D\u3002")}function I(){if(o||a||r)return;o=!0,s=null,h=-1,f=0,_();let A=0,N=performance.now(),P=["\u7A91\u706B\u6B63\u65FA\uFF0C\u51C6\u5907\u542F\u7A0B\u3002","\u74F7\u7897\u5DF2\u51FA\u7A91\uFF0C\u5F80\u57CE\u91CC\u53BB\u3002","\u8D27\u7269\u8F6C\u8FC7\u6C34\u9053\uFF0C\u6B63\u8D76\u5F80\u77F3\u6E56\u7801\u5934\u3002","\u8D27\u7269\u9F50\u5907\uFF0C\u626C\u5E06\u51FA\u6D77\uFF01"];t.hint(P[A]);function U(H){if(a)return;let F=Math.max(0,Math.min(1,(H-N)/[780,1110,1110,940][A]));if(E(A,F*F*(3-2*F)),F>=1){if(A===3){t.win();return}if(f=A,n[A]===wm[A]&&(f++,f===3&&n[3]===wm[3]&&f++),f===A||f===3){o=!1,e.failed=h=f,t.save(),_(),t.hint(Am(h,n[h]),"error");return}A++,N=H,_(),t.hint(P[A],"ok")}c=requestAnimationFrame(U)}c=requestAnimationFrame(U)}d.addEventListener("click",A=>{if(o||a||l&&A.detail)return;let N=A.target.closest("button");if(N){if(N===g)I();else if(N===y)n.fill(null),S(u);else if(N.dataset.voyCard)C(N.dataset.voyCard);else if(N.hasAttribute("data-voy-slot")){let P=+N.dataset.voySlot;s?T(s,P):n[P]?C(n[P]):t.hint("\u5148\u4ECE\u4E0B\u65B9\u9009\u4E00\u5F20\u5361\u7247\uFF0C\u518D\u70B9\u8FD9\u91CC\u3002")}}}),d.addEventListener("pointerdown",A=>{if(!A.isPrimary||A.button!==0||o||r)return;l=!1;let N=A.target.closest(".voy-card,.voy-site");if(!N)return;let P=N.dataset.voyCard||n[+N.dataset.voySlot];P&&(N.setPointerCapture(A.pointerId),r={id:P,x:A.clientX,y:A.clientY,pointer:A.pointerId})});function L(A){let N=document.elementFromPoint(A.clientX,A.clientY)?.closest("[data-voy-slot]");return m.includes(N)?N:null}d.addEventListener("pointermove",A=>{if(!r||r.pointer!==A.pointerId)return;if(!r.ghost){if(Math.hypot(r.x-A.clientX,r.y-A.clientY)<6)return;l=!0,r.ghost=document.createElement("div"),r.ghost.className="voy-ghost",r.ghost.textContent=Js[r.id][0],d.append(r.ghost)}let N=d.getBoundingClientRect();r.ghost.style.left=A.clientX-N.left+"px",r.ghost.style.top=A.clientY-N.top+"px";let P=L(A);m.forEach(U=>U.classList.toggle("voy-hover",U===P))});function B(A){if(!(!r||r.pointer!==A.pointerId)){if(r.ghost){r.ghost.remove(),m.forEach(P=>P.classList.remove("voy-hover"));let N=A.type==="pointerup"&&L(A);N&&T(r.id,+N.dataset.voySlot)}r=null}}for(let A of["pointerup","pointercancel","lostpointercapture"])d.addEventListener(A,B);return _(),h>=0?t.hint(Am(h,n[h]),"error"):t.hint(n.every(Boolean)?"\u56DB\u5F20\u5361\u5DF2\u6446\u597D\uFF0C\u70B9\u300C\u8BD5\u8FD0\u300D\u8BA9\u74F7\u7897\u51FA\u53D1\u3002":u),()=>{a=!0,cancelAnimationFrame(c),d.remove()}}var Lt=i=>document.getElementById(i),Cm="quanzhou.citong.v1",fM=[null,Tm,Sm,Rm],nf=["\u9886\u53D6\u5C55\u7B7E","\u53CC\u5854\u65E7\u7167","\u7EA2\u7816\u8857\u9A8C\u8D27","\u62FC\u51FA\u74F7\u7897\u7684\u6D77\u8DEF","\u4EA4\u8FD8\u5C55\u7B7E","\u6EE1\u57CE\u706F\u706B"],Im=()=>({stage:0,boards:[null,{},{},{}],compass:!1,instructed:!1});function dM(){try{let i=JSON.parse(localStorage.getItem(Cm));if(i&&Number.isInteger(i.stage)&&i.stage>=0&&i.stage<=5&&[1,2,3].every(e=>i.boards?.[e]&&typeof i.boards[e]=="object"))return i}catch{}return Im()}function Pm({scene:i,position:e,limits:t,obstacles:n,radius:s,release:r,reset:o}){let a=_m(i,n),c=gm(t,n,s),l=xm(i),h=Lt("quest"),f=Lt("q-board"),u=Lt("q-notes"),d=Lt("compass"),m=Lt("compass-tip"),x=Lt("interact"),p=Lt("lights-skip"),g=Lt("near-name"),y=Lt("interaction-action"),v=dM(),M=!0,b="",E,_=null,S=!1,C,T,I,L;function B(){try{localStorage.setItem(Cm,JSON.stringify(v))}catch{M=!1}}function A(K,q=""){Lt("q-hint").textContent=K,Lt("q-hint").dataset.tone=q}function N(){let K=mm[v.stage];if(L===K&&e.x===T&&e.z===I)return;L=K,T=e.x,I=e.z,S=!!K&&c.near(e,K),C=v.compass&&K&&!S?c.waypoint(e,K):null,C||l.hide(),x.hidden=!S,g.hidden=!S||!v.compass,S&&y.textContent!==K.action&&(y.textContent=K.action),S&&g.textContent!==K.place&&(g.textContent=K.place);let q="";!S&&v.compass&&!C&&(q=K?"\u6309 R \u56DE\u8857\u53E3\u91CD\u65B0\u5BFB\u8DEF":"\u4E09\u5370\u5DF2\u9F50\uFF0C\u6309 J \u67E5\u770B\u5C55\u7B7E"),!S&&!v.instructed&&v.stage===0&&(q="\u70B9\u5F00\u6307\u5357\u9488\uFF0C\u8DDF\u968F\u91D1\u8272\u7BAD\u5934"),m.textContent!==q&&(m.textContent=q),m.hidden=!q}function P(){Lt("notebook").disabled=d.disabled=!1,d.setAttribute("aria-pressed",String(v.compass)),d.title=v.compass?"\u6536\u8D77\u6307\u5357\u9488\uFF08C\uFF09":"\u6253\u5F00\u6307\u5357\u9488\uFF08C\uFF09",Lt("notebook").title="\u5C55\u7B7E\u548C\u624B\u8BB0\uFF08J\uFF09 \xB7 "+Math.min(3,Math.max(0,v.stage-1))+"/3 \u679A\u5370\u8BB0",T=void 0,N()}function U(){h.open||_!==null||(v.compass=!v.compass,v.instructed=!0,B(),P())}function H(){E?.(),E=null,f.replaceChildren(),f.scrollTop=0}function F(){H(),b="",B(),h.close(),P(),Lt("world").focus({preventScroll:!0})}function V(K,q,ae){H(),b=K,Lt("quest-part").textContent=q,Lt("quest-title").textContent=ae,u.hidden=K!=="play"&&K!=="reference",u.textContent=K==="reference"?"\u56DE\u5230\u5173\u5361":"\u67E5\u9605\u624B\u8BB0",h.open||(r(),h.showModal()),Lt("q-close").focus({preventScroll:!0})}function X(){let K=v.stage;V("play",["","\u7B2C\u4E00\u5173","\u7B2C\u4E8C\u5173","\u7B2C\u4E09\u5173"][K],nf[K]),E=fM[K](f,v.boards[K],{save:B,hint:A,win(){b!=="play"||K!==v.stage||(v.stage++,B(),Q("win"))}})}function Q(K="notes"){let q=v.stage,ae=K==="collect"||K==="return"?"\u949F\u697C":K==="win"?"\u5F97\u5370":q===5?"\u7EC8\u7AE0":"\u624B\u8BB0",_e=K==="collect"||K==="return"||q===5?nf[q]:K==="win"?nf[q-1]:"\u4E00\u53EA\u7897\u7684\u51FA\u6D77\u8DEF";V(K,ae,_e),f.innerHTML=Em(q,K),A(M?K==="collect"?"\u9886\u7B7E\u540E\u8DDF\u968F\u6307\u5357\u9488\u4F9D\u6B21\u5B8C\u6210\u4E09\u5173\uFF0C\u9014\u4E2D\u6309 Esc \u6536\u8D77\uFF0C\u6446\u653E\u8FDB\u5EA6\u4F1A\u4FDD\u7559\u3002":K==="return"?"\u4EA4\u8FD8\u5C55\u7B7E\u540E\uFF0C\u8BF7\u770B\u6CBF\u8857\u7684\u7EA2\u706F\u7B3C\u3002":K==="reference"?"\u70B9\u51FB\u300C\u56DE\u5230\u5173\u5361\u300D\u6216\u6309 J \u7EE7\u7EED\u89E3\u8C1C\u3002":K==="confirm"?"\u786E\u8BA4\u540E\u5C06\u56DE\u5230\u8857\u53E3\u3002":["\u6253\u5F00\u6307\u5357\u9488\uFF0C\u8DDF\u7740\u91D1\u8272\u7BAD\u5934\u8D70\u3002\u5230\u8FBE\u540E\u6309 E \u9886\u53D6\u5C55\u7B7E\u3002","\u6536\u8D77\u624B\u8BB0\uFF0C\u8DDF\u968F\u6307\u5357\u9488\u5BFB\u627E\u65E7\u7167\u3002\u9760\u8FD1\u540E\u6309 E \u8FDB\u5165\u3002","\u6536\u8D77\u624B\u8BB0\uFF0C\u8DDF\u968F\u6307\u5357\u9488\u53BB\u627E\u6311\u62C5\u5C0F\u8D29\u3002","\u6536\u8D77\u624B\u8BB0\uFF0C\u8DDF\u968F\u6307\u5357\u9488\u53BB\u627E\u6D77\u8DEF\u5C55\u684C\u3002","\u56DE\u5230\u8D77\u70B9\uFF0C\u6309 E \u4EA4\u8FD8\u5C55\u7B7E\u3002","\u968F\u65F6\u6309 J \u7FFB\u770B\u5C55\u7B7E\uFF0C\u6216\u7559\u5728\u8857\u4E0A\u7EE7\u7EED\u63A2\u7D22\u3002"][q]:"\u6D4F\u89C8\u5668\u672A\u542F\u7528\u672C\u5730\u5B58\u50A8\uFF0C\u672C\u6B21\u8FDB\u5EA6\u53EA\u4FDD\u7559\u5230\u5173\u95ED\u9875\u9762\u3002");let Ne=Lt("q-restart");Ne&&(Ne.onclick=()=>Q(K==="confirm"?"complete":"confirm"));let ue=Lt("q-action");K==="reference"&&(ue.textContent="\u56DE\u5230\u5173\u5361\u3000\u203A"),ue.onclick=()=>{if(K==="reference")return X();if(K==="collect"&&(v.stage=1,v.instructed=!0),K==="return"){v.stage=5,v.compass=!1,F(),r(),Lt("game").classList.add("lighting"),p.hidden=!1,_=performance.now();return}K==="confirm"&&(v=Im(),a.illuminate(0),o()),F()}}function le(){h.open||_!==null||!S||(v.stage===0?Q("collect"):v.stage===4?Q("return"):X())}function W(){_===null&&(h.open?b==="play"?Q("reference"):b==="reference"?X():F():Q())}function te(){_!==null&&(a.illuminate(1),_=null,Lt("game").classList.remove("lighting"),p.hidden=!0,Q("complete"))}return d.onclick=U,x.onclick=le,Lt("notebook").onclick=u.onclick=W,Lt("q-close").onclick=F,p.onclick=te,h.oncancel=K=>{K.preventDefault(),b==="reference"?X():F()},a.illuminate(v.stage===5?1:0),P(),{get stage(){return v.stage},hideGuide:l.hide,get paused(){return h.open},get cinematic(){return _!==null},handleKey(K){return _!==null?(!K.repeat&&["Escape","KeyE","Space"].includes(K.code)&&te(),K.preventDefault(),!0):K.code==="KeyJ"?(K.repeat||W(),!0):h.open?!0:K.code==="KeyC"||K.code==="KeyE"?(K.repeat||(K.code==="KeyC"?U():le()),!0):!1},update(K,q,ae,_e){if(_!==null){let tt=Math.max(0,(K-_)/6e3);if(tt>=1)te();else return a.illuminate(tt),a.shot(tt,_e)}N(),C&&l.update(K,ae,e,q,c.steer(e,C,q,1))}}}function pM(){let i=new Uint8Array(65536),e=1279;for(let n=0;n<i.length;n++)e=Math.imul(1664525,e)+1013904223>>>0,i[n]=e>>>24;let t=new An(i,256,256,Hr);return t.wrapS=t.wrapT=wn,t.generateMipmaps=!0,t.minFilter=Wt,t.magFilter=Mt,t.needsUpdate=!0,t}function Dm(i,e){e.toneMappingExposure=1.01;let t=new Xo(12633343,16756865,1.24),n=new Bs(16755030,2.16);n.position.set(-84,32,30),n.castShadow=!0,n.shadow.mapSize.set(2048,2048),Object.assign(n.shadow.camera,{left:-59,right:59,top:44,bottom:-37,near:4,far:180}),n.shadow.camera.updateProjectionMatrix(),n.shadow.normalBias=.046,n.shadow.bias=-18e-5,n.shadow.radius=2,i.add(t,n);let s=new Wn({side:sn,depthWrite:!1,toneMapped:!1,uniforms:{sunDir:{value:n.position.clone().normalize()},noiseMap:{value:pM()}},vertexShader:`
      varying vec3 worldRay;
      void main(){
        worldRay=position;
        vec4 p=projectionMatrix*modelViewMatrix*vec4(position,1.);
        gl_Position=p.xyww;
      }`,fragmentShader:`
      varying vec3 worldRay;
      uniform vec3 sunDir;
      uniform sampler2D noiseMap;
      void main(){
        vec3 dir=normalize(worldRay);
        float h=dir.y;
        float r=length(dir-sunDir);
        float west=smoothstep(-.7,.95,dot(dir,sunDir));
        vec3 horizon=mix(vec3(.89,.62,.64),vec3(1.,.79,.55),west);
        vec3 rose=mix(vec3(.66,.51,.67),vec3(.97,.56,.48),west);
        vec3 sky=mix(horizon,rose,smoothstep(.01,.36,h));
        sky=mix(sky,vec3(.34,.36,.58),smoothstep(.28,.82,h));
        sky=mix(sky,vec3(.16,.22,.41),smoothstep(.69,1.,h));
        sky=mix(sky,vec3(.32,.26,.34),smoothstep(.0,.34,-h));
        sky+=vec3(.29,.30,.13)*exp(-r*4.);
        sky+=vec3(.14,.26,.25)*exp(-r*15.);
        sky=mix(sky,vec3(1.,.982,.82),1.-smoothstep(.039,.042,r));
        if(h>.0 && h<.93){
          vec2 p=(dir.xz/max(.14,h+.10))*vec2(.031,.012);
          float n=texture2D(noiseMap,p).r*.54+
                  texture2D(noiseMap,p*2.1).r*.24+
                  texture2D(noiseMap,p*4.8).r*.14+
                  texture2D(noiseMap,p*10.).r*.08;
          float mask=smoothstep(.48,.66,n)*smoothstep(.01,.2,h)*(1.-smoothstep(.52,.93,h));
          vec3 rim=mix(vec3(.94,.69,.67),vec3(1.,.84,.55),west);
          vec3 cloud=mix(rim,vec3(.52,.39,.57)+vec3(.21,.09,.0)*west,smoothstep(.56,.84,n));
          sky=mix(sky,cloud,mask*(.47+.23*west)*smoothstep(.025,.19,r));
        }
        gl_FragColor=sRGBTransferEOTF(vec4(sky,1.));
        #include <colorspace_fragment>
      }`}),r=new Qe(new yn(155,48,32),s);return r.name="\u6CC9\u5DDE \xB7 \u665A\u971E",r.frustumCulled=!1,r.renderOrder=999,i.add(r),r}function mM(i,e,t,n){return i==="A04b"?t===1512&&n===106||t===1403&&n===54:i==="A05"||i==="A05b"?t===1990&&n===100||t===1967&&n===149||n===42&&t>1e3:i==="A06"||i==="A06b"||i==="A07b"?n===77&&t>690||t===1839&&n===66||t===1430&&n===107:i==="A07"?t===790&&n===70||t===1680&&n===55||t===1550&&n===100||t===1880&&n===90:i==="A08"?e===649&&t===1540||e===364&&t===490:i==="A08b"?t===1038&&n===193:!1}function Lm(i){let e=document.createElement("canvas");e.width=e.height=96;let t=e.getContext("2d"),n=t.createRadialGradient(48,42,0,48,48,i?48:72),s=i?[[0,"#ffe8a1"],[.18,"#ffb649c7"],[.5,"#ff812952"],[1,"#f45a1100"]]:[[0,"#ffefba"],[.45,"#ffcc89"],[.86,"#cf6641"],[1,"#753228"]];for(let[o,a]of s)n.addColorStop(o,a);t.fillStyle=n,t.fillRect(0,0,96,96);let r=new nn(e);return r.colorSpace=ct,r}function Nm(i){i.updateMatrixWorld(!0);let e=[],t=[],n=[],s=[],r=new Ge,o=new O;for(let d of i.children){let m=d.name.split(/[. ]/)[0];/^A0[4-8][ab]?$/.test(m)&&d.traverse(x=>{if(!x.isInstancedMesh)return;let p=x.geometry.type==="BoxGeometry";if(!(!p&&x.geometry.type!=="SphereGeometry"))for(let g=0;g<x.count;g++){x.getMatrixAt(g,r);let y=r.elements,v=Math.round(Math.abs(y[0])*1e3),M=Math.round(Math.abs(y[5])*1e3),b=Math.round(Math.abs(y[10])*1e3),E=v===390&&M===418&&b===390;if(!(p?!mM(m,v,M,b):!E&&!(v===540&&M===710&&b===540)))if(r.premultiply(x.matrixWorld),o.setFromMatrixPosition(r),p){let _=Math.sin(3.7*Math.round(o.x/3)+2.14*Math.round(o.z/3)+o.y*.34);if(_<-.83)continue;let S=new Ie(16764041).multiplyScalar(.67+.28*_);e.push([r.clone(),S])}else{t.push([r.clone(),new Ie(E?16774344:16737074)]);let _=o.x,S=o.z;n.push([new Ge().makeRotationX(-Math.PI/2).setPosition(_,.023,S),null]),s.push([new Ge().makeTranslation(_,o.y,S),null])}}})}function a(d,m,x,p){if(!m.length)return;let g=new Un(x,p,m.length);g.name=d,m.forEach(([y,v],M)=>{g.setMatrixAt(M,y),v&&g.setColorAt(M,v)}),i.add(g)}let c=Lm(!1),l=Lm(!0),h={map:c,transparent:!0,depthWrite:!1,toneMapped:!1};a("\u6696\u7A97",e,new _n(.994,.994,1.076),new Ut({...h,opacity:.82})),a("\u6A90\u706F",t,new yn(.506,12,8),new Ut({...h,opacity:.85}));let f={...h,map:l,blending:zs};a("\u77F3\u677F\u6620\u706F",n,new un(4.7,4.7),new Ut({...f,opacity:.32}));let u=new Ut({...f,opacity:.51});u.onBeforeCompile=d=>{d.vertexShader=d.vertexShader.replace("#include <project_vertex>",`
      vec4 mvPosition=modelViewMatrix*instanceMatrix*vec4(0.,0.,0.,1.);
      mvPosition.xyz+=vec3(position.xy,.295);
      gl_Position=projectionMatrix*mvPosition;
    `)},a("\u6A90\u4E0B\u5149\u6655",s,new un(1.93,1.93),u)}var Tn=Math.PI,En=7549987,Um=4465952,Ti=15915439,Kr=12231821,Fm=11087393,ma=15052376,Cl=2249799;function Om(i,e){let n=new Uint8Array(262144),s=Array.from({length:256},()=>e()*.23);for(let o=0;o<256;o++)for(let a=0;a<256;a++){let c=o*(i?10:14)/256,l=Math.floor(c),h=a*(i?29:16)/256+(i?0:.5*(l%2)),f=h%1,u=c%1,d=s[16*l+Math.floor(h)%16],m=Math.min(f,1-f,u*.5,(1-u)*.5),x=i?.76+.22*Math.cos(f*2*Tn)+.09*u-(u<.065?.19:0):m<.046?1.15:.73+d+(u<.13?.09:0);x+=.1*(e()-.5);let p=(o*256+a)*4;n[p]=n[p+1]=n[p+2]=255*Math.min(1,x),!i&&m<.046&&(n[p]=210,n[p+1]=230),n[p+3]=255}let r=new An(n,256,256);return r.wrapS=r.wrapT=wn,r.generateMipmaps=!0,r.magFilter=Mt,r.minFilter=Wt,r.anisotropy=4,r.needsUpdate=!0,r}function gM(){let i=new ht,e=[];for(let n of[-.5,.5])e.push(n,0,-.5,n,0,.5,n,1,0);i.setAttribute("position",new Ve(e,3)),i.setIndex([0,1,2,3,5,4,0,2,5,0,5,3,1,4,5,1,5,2]);let t=i.toNonIndexed();return t.computeVertexNormals(),t}function xM(){let e=new Uint8Array(16384);for(let n=0;n<4096;n++){let s=(n%64+.5)/64-.5,r=(Math.floor(n/64)+.5)/64-.44,o=Math.max(.08,1-2.1*(s*s+r*r));e.set([151+104*o,70+185*o,23+232*o,255],4*n)}let t=new An(e,64,64);return t.magFilter=Mt,t.needsUpdate=!0,new Ut({map:t,toneMapped:!1})}function _M(i,e){let t=new gt,n=new gt,s=[];function r(g,y,v=!0){let M=[];return s.push({geometry:g,material:y,instances:M,shadow:v}),(b,E,_,S,C,T,I,L=0,B=0,A=0)=>{n.position.set(E,_,S),n.rotation.set(L,B,A),n.scale.set(C,T,I),n.updateMatrix(),M.push([new Ge().multiplyMatrices(t.matrix,n.matrix),new Ie(b).multiplyScalar(.92+.14*e())])}}let o=g=>new Us({map:g}),a=new _n,c=o(null),l=new Jt(.5,.5,1,10),h=new Pr(.5,1),f=[],u=h.getAttribute("position");for(let g=0;g<u.count;g++){let y=.76+u.getY(g)*.62+e()*.16;f.push(y,y,y)}h.setAttribute("color",new Ve(f,3));let d=new Uint8Array(16384*4);for(let g=0;g<16384;g++){let y=100+155*e();d.set([y,y,y,255],g*4)}let m=new An(d,128,128);m.generateMipmaps=!0,m.minFilter=Wt,m.magFilter=Mt,m.needsUpdate=!0;let x=new Us({vertexColors:!0,map:m,emissive:1187845}),p=xM();return{at(g,y,v=0){t.position.set(g,0,y),t.rotation.y=v,t.updateMatrix()},box:r(a,c),stonework:r(a,o(Om(!1,e))),tiles:r(a,o(Om(!0,e))),round:r(l,c),leaf:r(h,x),bloom:r(new Pr(.5),c,!1),paper:r(a,p,!1),lantern:r(new yn(.5,14,9),p,!1),gable:r(gM(),c,!1),distant:r(a,c,!1),grove:r(new Lo(.5),c,!1),finish(){for(let{geometry:g,material:y,instances:v,shadow:M}of s){if(!v.length)continue;let b=new Un(g,y,v.length);v.forEach(([E,_],S)=>{b.setMatrixAt(S,E),b.setColorAt(S,_)}),b.castShadow=M,b.receiveShadow=M,i.add(b)}}}}function yM(i){let e=new Qe(new un(210,205),new Us({color:9994603}));e.rotation.x=-Tn/2,e.position.y=-.04,e.receiveShadow=!0,i.add(e);let t=[],n=[],s=[],r=160,o=[[30,-.35,6708312],[72,-.15,5523268],[86,3,4539465],[99,9,6508643],[110,6,8675178],[122,17,10055038],[138,12,12618636],[153,18,13736087],[235,8,14393752]];for(let[c,[l,h,f]]of o.entries())for(let u=0;u<r;u++){let d=2*Tn*u/r,m=.32*Math.sin(d*5+c)+.3*Math.cos(d*9+1.4*c)+.25*Math.sin(d*17+c)+.13*Math.cos(d*39),x=l+m*4,p=h<=0?h:h*(1+m*.64);if(t.push(Math.cos(d)*x,p,Math.sin(d)*x),n.push(...new Ie(f).multiplyScalar(.95+m*.12).toArray()),c){let g=u+r*c,y=(u+1)%r+r*c;s.push(g-r,y-r,g,y-r,y,g)}}let a=new ht;a.setAttribute("position",new Ve(t,3)),a.setAttribute("color",new Ve(n,3)),a.setIndex(s),i.add(new Qe(a,new Ut({vertexColors:!0,side:jt})))}function Bm(i,e,t){let n=new ft;n.name="\u8857\u53E3 \xB7 \u95FD\u5357\u6C11\u5C45\u4E0E\u8FDC\u5C71";let s=817;function r(){return s=Math.imul(s,1664525)+1013904223>>>0,s/4294967296}let o=P=>P[Math.floor(r()*P.length)],{at:a,box:c,round:l,tiles:h,stonework:f,leaf:u,bloom:d,paper:m,lantern:x,gable:p,distant:g,grove:y,finish:v}=_M(n,r),M=[6062395,4353086,7375161,7116617,5338941],b=[12800818,12143657,14575928,10896427,6249561];function E(P,U,H,F=!0){let V=H*.09;l(6110503,P,H*.3,U,V,H*.63,V);for(let Q of[-1,1])l(6964011,P+Q*H*.087,H*.48,U,V*.53,H*.36,V*.53,0,0,-Q*.64);let X=o(M);u(X,P,H*.66,U,H*.84,H*.52,H*.79);for(let Q=0;Q<12;Q++){let le=Q*2.4,W=H*(.4-.023*Q),te=H*(.26+.21*r());(F?u:y)(Q%3?X:o(M),P+W*Math.cos(le),H*(.54+Q*.026+.096*r()),U+W*Math.sin(le),te,te*(.64+r()*.25),te*.92,.12,le)}}function _(P,U){c(Kr,P,.23,.65,U,.46,.62),c(Ti,P,.45,.65,U+.08,.095,.69),c(Um,P,.51,.65,U-.06,.06,.52);let H=o([16759112,15233904,15305641,16427922]);for(let F=0;F<U*4;F++){let V=P+((F+.5)/Math.ceil(U*4)-.5)*(U-.26),X=.68+r()*.195;c(4088618,V,.68,.72,.037,.4,.037),u(o(M),V,X,.69,.62,.53,.56,0,F);for(let Q=0;Q<4;Q++)d(Q===0?16763497:H,V+(r()-.5)*.43,X+.14+r()*.1,.82+r()*.1,.17,.14,.14)}}function S(P,U,H){x(15682849,P,U,H,.57,.66,.57);for(let F=-2;F<=2;F++){let V=.58*Math.sqrt(1-(F*.31)**2);l(ma,P,U+F*.1,H,V,.015,V)}for(let F of[-1,1])l(ma,P,U+F*.31,H,.25,.074,.25);l(En,P,U+.46,H,.03,.27,.03),l(Fm,P,U-.49,H,.061,.36,.061)}function C(P,U,H,F,V,X=!0,Q=0){let le=H/2,W=Math.atan2(F,le),te=Math.hypot(le,F),K=X?c:g;for(let q of[-1,1])if((X?h:g)(V,0,U-F/2,Q+q*le/2,P,.16,te+.06,q*W),K(En,0,U-F-.1,Q+q*(le-.05),P,.14,.13),!!X){K(Ti,0,U-F-.04,Q+q*le,P,.066,.07);for(let ae of[-1,1])c(Kr,ae*(P/2-.082),U-F/2+.08,Q+q*le/2,.18,.22,te+.1,q*W)}if(K(Ti,0,U+.12,Q,P,.19,.22),X){c(Cl,0,U+.19,Q,P,.052,.235);for(let q of[-1,1])c(Ti,q*(P/2-.2),U+.26,Q,.69,.125,.22,0,0,q*.28),c(Ti,q*(P/2+.16),U+.45,Q,.32,.11,.18,0,0,q*.77)}}function T(){for(let P of[-1,1]){let U=P*.67;c(En,U,1.55,.43,1.34,2.95,.23);for(let H=0;H<5;H++){c(Fm,U+(H-2)*.25,1.55,.55,.237,2.81,.06);for(let F of[.55,2.44])l(ma,U+(H-2)*.25,F,.6,.06,.03,.06,Tn/2)}c(ma,P*.26,1.49,.61,.21,.27,.052,0,0,Tn/4),l(Um,P*.26,1.51,.665,.13,.12,.13,Tn/2),l(En,P*1.5,1.65,.49,.29,3.35,.29),l(Kr,P*1.5,.3,.49,.46,.54,.46),S(P*1.65,2.56,1.03)}c(En,0,3.14,.58,3.87,.34,.35),c(Cl,0,3.14,.78,2.54,.22,.085),c(Kr,0,.11,.62,3.33,.23,.8),C(4.06,3.84,1.82,.49,12207911,!0,.48)}function I(P,U){let H=Math.min(U-.54,2.26);c(Ti,P,1.97,.438,H+.24,1.61,.118),c(Cl,P,1.97,.505,H,1.38,.08),m(16038240,P,1.97,.551,H-.13,1.27,.04);for(let V of[-1,1])c(En,P+V*(H/2-.12),1.97,.58,.105,1.34,.095),c(En,P,1.97+V*.568,.58,H,.105,.095);let F=Math.floor(H/.34);for(let V=1;V<F;V++)c(En,P+H*(V/F-.5),1.97,.59,.046,1.11,.08);for(let V of[-1,1])c(En,P,1.97+V*.317,.595,H-.12,.052,.085);c(ma,P,1.97,.637,.36,.36,.067,0,0,Tn/4),c(Cl,P,1.97,.681,.23,.23,.04,0,0,Tn/4)}function L(P,U,H,F,V,X){a(P,U,H),t.push(pa({position:[P,-U,0],rotation:[0,0,H*180/Tn],assetId:"A04-edge"},[F,1.94]));let Q=3.09;f(X,0,Q/2,0,F,Q,.84);for(let te of[-1,1])c(X,te*(F/2+.58),1.54,-.02,1.25,3.08,.72),c(Ti,te*(F/2+.58),3.1,-.02,1.31,.13,.81);c(Kr,0,.39,.01,F,.78,.94),c(Ti,0,.78,.015,F,.115,1),c(En,0,Q-.06,0,F,.15,1),C(F+.1,3.43,1.29,.29,12604464);let le=F>8?3:2,W=F/le;for(let te=0;te<=le;te++){let K=(te-le/2)*W;Math.abs(K)<1.85&&V||(c(Ti,K,1.56,.43,.255,3.12,.23),c(Kr,K,.41,.44,.41,.82,.32),c(En,K,2.92,.48,.43,.22,.21))}for(let te=0;te<le;te++){if(V&&te===1)continue;let K=(te+.5-le/2)*W;I(K,W),_(K,W*.73)}V&&T();for(let te of[-1,1])E(te*F*(.31+r()*.11),-1.32-r(),4.65+r()*1.9)}let B=e.maxX-3.8,A=e.maxZ-2.28;for(let P of[-1,1]){L(P*(B+27)/2,-A,0,B-27+.16,P<0,12998711);let U=P<0?32.45:31.85;L(P*(B+U)/2,A,Tn,B-U+.16,!1,15452834);let H=P<0?23.08:22.07,F=P<0?20.51:20.85;L(P*B,-(A+H)/2,-P*Tn/2,A-H+.15,P>0,15056280),L(P*B,(A+F)/2,-P*Tn/2,A-F+.15,P<0,13194804)}L(0,A,Tn,10.31,!0,13194804);function N(P,U,H,F){let V=F?f:g,X=F?c:g;V(o([14396291,13265223,11883577,14926997,14325619]),0,H/2,0,P,H,U);let Q=U*.23;if(p(11823179,0,H-.04,0,P,Q,U),C(P+.52,H+Q,U+.69,Q+.15,o(b),F),!F)return;let le=U/2,W=Math.max(2,Math.floor(P/3));for(let te=0;te<W;te++){let K=P*((te+.5)/W-.5);c(En,K,H-1.75,le,1.87,1.95,.19),m(r()<.55?16759402:5065278,K,H-1.75,le+.104,1.59,1.64,.056);for(let q of[-1,0,1])c(En,K+q*.43,H-1.75,le+.15,.085,1.76,.076);for(let q of[-1,1])c(En,K,H-1.75+q*.47,le+.16,1.66,.092,.083)}c(Ti,0,H-.54,le,P,.135,.21),c(En,0,H-3.02,le,P,.21,.24)}for(let P=0;P<3;P++){let U=e.maxX+P*11.6,H=e.maxZ+P*11.6;for(let F of[-1,1])for(let V of[!0,!1]){let X=V?U:H+10;for(let Q=-X;Q<X-4;){let le=Math.min(X-Q,7.8+r()*5.65),W=6.9+r()*1.42,te=(V?H:U)+2.85+W*.5+r()*1.2,K=Q+le/2,q=V?F>0?Tn:0:-F*Tn/2;a(V?K:F*te,V?F*te:K,q);let ae=(P===0?4.65:4)+r()*(P===0?2.49:5.8);if(N(le-.46,W,ae,P===0),P===0)E((r()-.5)*le,W/2+1.5,4.6+r()*4.52,!1);else for(let _e=0;_e<4;_e++)y(o(M),_e*1.46-2,3+r()*2,W/2+1.84,4,5.7,4,0,_e);Q+=le+.3+r()*.94}}}a(0,0);for(let P=0;P<176;P++){let U=P*2.4,H=81+r()*12,F=5+r()*7;y(o([4940621,4019525,5398851]),Math.sin(U)*H,F*.29,Math.cos(U)*H,11,F,9,0,U)}yM(n),v(),i.add(n)}var vM={D02:{hip:[-.108,.169],neck:.456,reach:.04,lift:.018,cadence:1.72,radius:1.14,legs:[[-.115,.102,-.139,.036,0,-.06],[-.092,.104,-.077,.036,0,.031]],path:[[-5.8,.5],[-9.5,-.2],[.6,.2]]},D03:{hip:[.012,.308],neck:.597,reach:.099,lift:.047,cadence:1.87,radius:.91,legs:[[.103,.18,.166,.072,0,-.063],[-.103,.208,-.209,.109,-53,.067]],path:[[-1.55,5.9],[-2.35,1.7],[-1.3,-9.7],[.1,-4.75]]},D04:{hip:[.002,.28],neck:.519,reach:.115,lift:.062,cadence:2.48,radius:.79,legs:[[.113,.181,.171,.066,8,-.086],[-.114,.21,-.25,.144,-82,.032]],path:[[7.1,-.5],[11.8,.65],[3.3,.2],[-4.9,-.8]]},D05:{hip:[.016,.215],neck:.602,reach:.048,lift:.022,cadence:1.68,radius:.75,legs:[[.029,.128,.019,.059,0,-.092],[.029,.128,.019,.059,0,.092]],path:[[3.05,1.9],[4.25,-.85],[1.5,-1.2],[0,0]]},D06:{hip:[-.053,.31],neck:.608,reach:.087,lift:.046,cadence:1.79,radius:.9,legs:[[.047,.181,.107,.093,2,-.067],[-.151,.189,-.218,.094,-22,.056]],path:[[-6.9,.85],[-9.9,-.3],[-2.6,.1],[2.55,1.2]]}},{smoothstep:js,clamp:sf,degToRad:MM}=Ft,ga=Math.PI,SM=i=>Math.atan2(Math.sin(i),Math.cos(i));function bM(i,e){let t=e.map((c,l)=>l),n=new Map;function s(c){for(;t[c]!==c;)t[c]=t[t[c]],c=t[c];return c}e.forEach(([c,l,h],f)=>{let u=[c,l,h].map(d=>d.toFixed(5)).join(",");n.has(u)?t[f]=n.get(u):n.set(u,f)});let r=i.index?.array;for(let c=0;c<(r?.length??e.length);c+=3){let l=s(r?r[c]:c);t[s(r?r[c+1]:c+1)]=l,t[s(r?r[c+2]:c+2)]=l}let o=[];return{regions:e.map(([c,l,h],f)=>{let u=o[s(f)]??={minY:1,maxY:0,minF:1,minS:1,maxS:-1};return u.minY=Math.min(u.minY,l),u.maxY=Math.max(u.maxY,l),u.minF=Math.min(u.minF,c),u.minS=Math.min(u.minS,h),u.maxS=Math.max(u.maxS,h),u}),weld:n}}function EM(i,e,t,n,s,r){let o=e.map(()=>new Set),a=e.map(d=>s.get(d.map(m=>m.toFixed(5)).join(","))),c=i.index.array;for(let d=0;d<c.length;d++){let m=a[c[d]],x=a[c[d%3===2?d-2:d+1]];m!==x&&(o[m].add(x),o[x].add(m))}let l=new Float32Array(e.length*r),h=new Float32Array(l.length),f=[];for(let d=0;d<e.length;d++)if(a[d]===d){let m=d*r;for(let y=0;y<4;y++)l[m+t[d*4+y]]+=n[d*4+y];let x=e[d][1];if(x<.09||x>.5||!o[d].size){h.set(l.subarray(m,m+r),m);continue}let p=Array.from(o[d],y=>y*r),g=x>.17&&x<.34?.65:.32;f.push({j:m,adjacent:p,blend:g})}for(let d=0;d<9;d++){for(let{j:m,adjacent:x,blend:p}of f)for(let g=0;g<r;g++){let y=0;for(let v=0;v<x.length;v++)y+=l[x[v]+g];h[m+g]=l[m+g]*(1-p)+y*p/x.length}[l,h]=[h,l]}let u=Array.from({length:r},(d,m)=>m);for(let d=0;d<e.length;d++){let m=a[d]*r;u.sort((p,g)=>l[m+g]-l[m+p]);let x=0;for(let p=0;p<4;p++)x+=l[m+u[p]];for(let p=0;p<4;p++)t[d*4+p]=u[p],n[d*4+p]=l[m+u[p]]/x}}function TM({id:i,fit:e,size:t,pose:n},s){let r;if(e.traverse(I=>{I.isMesh&&!I.isSkinnedMesh&&(r=I)}),!r)return null;let o=r.geometry.clone(),a=o.getAttribute("position");o.computeBoundingBox();let c=o.boundingBox.max.y-o.boundingBox.min.y,l=i!=="D05",h=l?"z":"x",f=l?1:-1,u=Array.from({length:a.count},(I,L)=>{let B=a.getX(L)/c,A=a.getY(L)/c,N=a.getZ(L)/c;return l?[B,A,-N]:[N,A,B]}),{regions:d,weld:m}=bM(o,u),x=[],p=new Is(o,r.material);p.name=i+" \xB7 \u884C\u8D70",p.castShadow=r.castShadow,p.receiveShadow=r.receiveShadow,p.position.copy(r.position),p.quaternion.copy(r.quaternion),p.scale.copy(r.scale);let g=(I,L,B,A,N=0)=>{let P=new os;return P.name=i+"_"+I,P.position.fromArray(l?[B,A,-N]:[N,A,B]).multiplyScalar(c),P.userData.bind=P.position.clone(),L&&P.position.sub(L.userData.bind),(L||p).add(P),P.userData.index=x.push(P)-1,P},[y,v]=s.hip,M=g("Pelvis",null,y,v),b=g("Spine",M,y,v+.04),E=g("Neck",b,y,s.neck),_=[-1,1].map(I=>g(I<0?"Arm_R":"Arm_L",b,y,s.neck-.069,I*.105)),S=s.legs.map(([I,L,B,A,N,P],U)=>{let H=U?"_L":"_R",F=g("Thigh"+H,M,y,v,P),V=g("Shin"+H,F,I,L,P),X=g("Foot"+H,V,B,A,P);return{hip:F,knee:V,ankle:X,kf:I,ky:L,af:B,ay:A,sole:MM(N),soleDepth:0,t0:Math.atan2(I-y,v-L),t1:Math.atan2(B-I,L-A),a:Math.hypot(I-y,v-L),b:Math.hypot(B-I,L-A)}}),C=new Uint16Array(u.length*4),T=new Float32Array(C.length);return u.forEach(([I,L,B],A)=>{let N=d[A],P=0;function U(le,W=1){W<=0||(C[4*A+P]=le.userData.index,T[4*A+P++]=W)}let H=i==="D03"&&N.minF>.145&&N.minY>.195&&N.maxY<.42,F=i==="D06"&&N.minF>.03&&N.minY>.145&&N.maxY<.5;if(H||F)return U(_[1]);if(i==="D03"&&N.minF<-.185&&N.minY>.34&&N.maxY<.61||i==="D02"&&(N.minY>.75||I>-.045&&L>.42))return U(b);if(L>s.neck-.018){let le=js(L,s.neck-.018,s.neck+.032);U(E,le),U(b,1-le);return}let V=i==="D02"||i==="D05",X;if(V?X=N.maxY<v+.043&&(i==="D05"||N.minY<.05)?1:0:(X=1-js(L,v-.067,v+.012),i==="D04"&&B<-.126&&L>.248&&(X=0)),X>0){let le=V?+(N.minS+N.maxS>0||i==="D02"&&N.minF>-.05):+(B-(I-y)*.58+(i==="D04"?.024:0)>0),W=S[le],te=(W.ky-L)*(W.ky-W.ay)+(I-W.kf)*(W.af-W.kf),K=(L-W.ay)*Math.cos(W.sole)-(I-W.af)*Math.sin(W.sole),q=Math.min(1-js(K,-.004,.023),js(te/(W.b*W.b),.52,.8)),ae=(1-q)*js(L,W.ky-.04,W.ky+.045);U(M,1-X),U(W.hip,X*ae),U(W.knee,X*(1-q-ae)),U(W.ankle,X*q),q>.5&&(W.soleDepth=Math.max(W.soleDepth,(W.ay-L)*Math.cos(W.sole)+(I-W.af)*Math.sin(W.sole)));return}let Q=0;i!=="D02"&&L>v-.02&&(Q=js(Math.abs(B),.105,.153)*js(L,v-.02,v+.033),i==="D03"&&I>.15&&L>.36&&(Q=1),i==="D03"&&B>0&&I<-.07&&(Q=0),i==="D04"&&L<.38&&(Q=0),i==="D05"&&L<.28&&(Q=0)),U(_[B<0?0:1],Q),U(b,1-Q)}),EM(o,u,C,T,m,x.length),o.setAttribute("skinIndex",new zt(C,4)),o.setAttribute("skinWeight",new zt(T,4)),r.parent.add(p),r.removeFromParent(),p.updateWorldMatrix(!0,!0),p.bind(new Ps(x)),p.boundingSphere=new ln(new O(0,c*.5,0),c*.81),function(L,B,A,N){let P=1/0;for(let H=0;H<2;H++){let F=S[H],V=(L+H*.5)%1,X=Math.max(0,2*V-1),Q=Math.sin(ga*X);F.reach=s.reach*B*(V<.5?1-4*V:-Math.cos(ga*X)),F.y=F.soleDepth+s.lift*Q*Q*B,F.pitch=-.19*Q*Math.sin(2*ga*X)*B,P=Math.min(P,F.y+Math.sqrt(Math.max(0,((F.a+F.b)*.986)**2-F.reach**2)))}n.position.y=(P-v)*t[2];for(let H of S){let F=P-H.y,V=Math.hypot(F,H.reach),X=Math.atan2(H.reach,F),Q=(te,K)=>Math.acos(sf((te*te+V*V-K*K)/(2*te*V),-1,1)),le=X+Q(H.a,H.b)-H.t0,W=X-Q(H.b,H.a)-H.t1;H.hip.rotation[h]=f*le,H.knee.rotation[h]=f*(W-le),H.ankle.rotation[h]=f*(H.pitch-H.sole-W)}let U=B*Math.cos(2*ga*L);b.rotation.y=.042*U,b.rotation[h]=f*(.014*Math.sin(A*2.5)-.022*B),E.rotation.y=-.027*U+.045*(1-B)*Math.sin(A*.91),E.rotation[h]=f*((N?.052:.014)*Math.sin(A*(N?4.7:2.4))),_[0].rotation[h]=-f*U*(i==="D03"||i==="D06"?.22:.08),_[1].rotation[h]=f*U*.055}}function wM(i,e,t,n){let s=[],r=e.radius,o=i;for(let[a,c]of[...e.path,[0,0]]){let l=i.x+a-o.x,h=i.z+c-o.z,f=Math.max(1,Math.ceil(Math.hypot(l,h)/.12)),u=0;for(let d=1;d<=f;d++){let m=o.x+l*d/f,x=o.z+h*d/f;if(m<t.minX+r||m>t.maxX-r||x<t.minZ+r||x>t.maxZ-r||Jn(m,x,r,n))break;u=d}u*.12<.5||(o={x:o.x+l*u/f,z:o.z+h*u/f},s.push(o))}return s.length&&Math.hypot(o.x-i.x,o.z-i.z)>.01&&s.push(...s.slice(0,-1).reverse(),i),s}function km(i,e,t){let n=i.map(r=>{let{id:o,group:a}=r,c=vM[o],l=c&&TM(r,c),h=l?wM(a.position.clone(),c,e,t):[];return{...r,profile:c,path:h,stride:l,step:0,phase:0,weight:0,nearby:!1,rest:Number(o.slice(1))*.28,offset:c&&o!=="D05"?ga/2:0,homeYaw:a.rotation.y}}),s;return function(o,a,c){let l=s===void 0?0:sf(o-s,0,.1);s=o;for(let h of n){let{id:f,group:u,pose:d,size:m,profile:x,path:p,stride:g}=h,y=u.position,v=f===c,M=a.x-y.x,b=a.z-y.z,E=Math.hypot(M,b);h.nearby=E<(h.nearby?2.95:2.25);let _=v||h.nearby,S=p[h.step],C=_?Math.atan2(M,b)-h.offset:S?Math.atan2(S.x-y.x,S.z-y.z)-h.offset:h.homeYaw,T=SM(C-u.rotation.y),I=(_?5.2:3.4)*l;if(u.rotation.y+=sf(T,-I,I),!g){h.animate(d,o);continue}h.rest=Math.max(0,h.rest-l);let L=S&&!_&&!h.rest&&Math.abs(T)<.13;if(h.weight=Ft.damp(h.weight,L?1:0,13,l),L){let B=Math.hypot(S.x-y.x,S.z-y.z),A=4*x.reach*m[2],N=Math.min(B,A*.5*x.cadence*l*h.weight);B>0&&(y.x+=(S.x-y.x)*N/B,y.z+=(S.z-y.z)*N/B),h.phase=(h.phase+N/A)%1,B<=N+.001&&(h.step=(h.step+1)%p.length,h.rest=1.35+.4*h.step)}g(h.phase,h.weight,o,v)}}}var rf={D01:{name:"\u963F\u6CC9",role:"\u6311\u62C5\u5C0F\u8D29",mark:"\u62C5",hello:"\u5F53\u5FC3\uFF0C\u84B8\u7B3C\u521A\u63ED\u76D6\uFF01\u4F60\u4E5F\u6765\u770B\u90A3\u62C5\u74F7\u5668\uFF1F\u6211\u5F97\u8D76\u5728\u70B9\u706F\u524D\u628A\u8D27\u9A8C\u5B8C\u3002",topics:[["\u4F60\u6311\u7684\u62C5\u5B50\u8FD9\u4E48\u6C89\uFF1F","\u8FD9\u5934\u88C5\u76D8\uFF0C\u90A3\u5934\u88C5\u7897\u3002\u4E2D\u95F4\u9694\u4E00\u5C42\u7A3B\u8349\uFF0C\u8D70\u5F97\u518D\u5FEB\u4E5F\u542C\u4E0D\u89C1\u74F7\u5668\u78B0\u54CD\u3002\u542C\u89C1\u54CD\uFF0C\u6211\u5C31\u5F97\u505C\u55BD\uFF01"],["\u600E\u4E48\u8BA4\u51FA\u9752\u767D\u91C9\uFF1F","\u628A\u7897\u8FCE\u7740\u5929\u5149\u6162\u6162\u8F6C\u3002\u770B\u770B\u53E3\u6CBF\uFF0C\u518D\u770B\u91C9\u79EF\u5F97\u539A\u7684\u5730\u65B9\uFF0C\u6709\u6CA1\u6709\u4E00\u6C6A\u6DE1\u6DE1\u7684\u9752\uFF1F\u522B\u53EA\u770B\u7897\u809A\u7684\u82B1\u3002"]],clue:"\u8D27\u7B7E\u5728\u6211\u8FD9\u513F\u3002\u70B9\u300C\u9053\u522B\u300D\u540E\uFF0C\u5230\u644A\u524D\u6309 E \u9A8C\u8D27\u3002\u7FFB\u4E2A\u5E95\uFF0C\u6478\u6478\u770B\u6709\u6CA1\u6709\u4E00\u5708\u51F8\u8D77\u7684\u8DB3\u3002"},D02:{name:"\u963F\u7EE3",role:"\u6491\u4F1E\u7684\u7EE3\u5A18",mark:"\u7EE3",hello:"\u6211\u5728\u7ED9\u4E00\u65B9\u5E15\u5B50\u7EE3\u6CC9\u5DDE\uFF0C\u5C4B\u810A\u7EE3\u597D\u4E86\uFF0C\u53EF\u8FD9\u4E24\u5EA7\u5854\u2026\u2026\u4F60\u8BF4\u8BE5\u628A\u54EA\u4E00\u5EA7\u7EE3\u5728\u5DE6\u8FB9\uFF1F",topics:[["\u8BA9\u6211\u770B\u770B\u4F60\u7684\u5E15\u5B50\u3002","\u4F60\u77A7\uFF0C\u8FD9\u4E00\u9488\u6311\u8D77\u7684\u4E24\u5934\u662F\u71D5\u5C3E\u810A\u3002\u6211\u60F3\u8BA9\u8D70\u8FDC\u7684\u4EBA\u6253\u5F00\u5E15\u5B50\uFF0C\u5C31\u50CF\u53C8\u7AD9\u5728\u81EA\u5BB6\u5C4B\u6A90\u4E0B\u3002"],["\u4F60\u5728\u7B49\u8C01\uFF1F","\u4E00\u4F4D\u53BB\u7801\u5934\u9001\u8D27\u7684\u670B\u53CB\u3002\u6211\u4EEC\u8BF4\u597D\u4E86\uFF0C\u8857\u706F\u4E00\u4EAE\u5C31\u5728\u949F\u697C\u4E0B\u78B0\u9762\u3002\u4F60\u56DE\u6765\u7684\u65F6\u5019\uFF0C\u4E5F\u8BB8\u5C31\u80FD\u89C1\u5230\u4ED6\u4E86\u3002"]],clue:"\u65E7\u7167\u662F\u9762\u671D\u5317\u62CD\u7684\u3002\u6211\u7EE3\u82B1\u6837\u4E5F\u8981\u5148\u8FA8\u65B9\u5411\uFF0C\u5DE6\u624B\u897F\uFF0C\u53F3\u624B\u4E1C\u3002\u7A7F\u8FC7\u7EA2\u5899\u4E2D\u95F4\u7684\u95E8\u518D\u8BD5\u8BD5\u3002"},D03:{name:"\u963F\u6D77",role:"\u7801\u5934\u9001\u8D27\u4EBA",mark:"\u821F",hello:"\u8D70\u4E86\u4E00\u5929\u6C34\u8DEF\uFF0C\u811A\u4E0B\u660E\u660E\u662F\u77F3\u677F\uFF0C\u6211\u8FD8\u89C9\u5F97\u8239\u5728\u6447\u3002\u8981\u4E0D\u8981\u542C\u542C\u4E00\u53EA\u7897\u662F\u600E\u4E48\u4E0B\u6D77\u7684\uFF1F",topics:[["\u7897\u4E5F\u5F97\u6362\u8239\u5417\uFF1F","\u5C71\u91CC\u7684\u7A91\u53E3\u53EF\u505C\u4E0D\u4E0B\u5927\u6D77\u8239\u3002\u5F97\u5148\u6709\u4EBA\u63A5\u8D27\uFF0C\u628A\u8D27\u9001\u5230\u6C34\u8FB9\uFF0C\u7B49\u5230\u4E86\u5916\u6E2F\u624D\u80FD\u88C5\u4E0A\u6D77\u8239\u3002"],["\u5E02\u8236\u53F8\u4E5F\u6536\u74F7\u7897\uFF1F","\u90A3\u662F\u638C\u7BA1\u6D77\u4E0A\u8D38\u6613\u7684\u5B98\u7F72\u3002\u753B\u8FD0\u8D27\u56FE\u65F6\uFF0C\u628A\u5B83\u8BB0\u5728\u56FE\u65C1\u5C31\u597D\uFF0C\u522B\u8BA9\u6211\u767D\u6311\u7740\u74F7\u7897\u7ED5\u4E00\u5708\u5440\uFF01"]],clue:"\u5C55\u684C\u5728\u4E1C\u8857\u9A91\u697C\u7684\u62F1\u95E8\u4E0B\u3002\u6D77\u56FE\u4E0A\u7684\u77F3\u6E56\u7801\u5934\u662F\u5916\u6E2F\uFF0C\u8239\u8FD8\u5728\u7B49\u4F60\u8FD9\u4E00\u7BB1\u8D27\u5462\u3002"},D04:{name:"\u5C0F\u6EE1",role:"\u5317\u8857\u7684\u5B69\u5B50",mark:"\u98CE",hello:"\u5618\uFF0C\u6211\u5728\u6570\u5C4B\u9876\u4E0A\u7684\u71D5\u5C3E\u3002\u8DD1\u5230\u4E0B\u4E2A\u8DEF\u53E3\u4E00\u56DE\u5934\uFF0C\u521A\u624D\u6570\u8FC7\u7684\u53C8\u8BA4\u4E0D\u51FA\u6765\u4E86\uFF01",topics:[["\u4F60\u6700\u559C\u6B22\u54EA\u76CF\u706F\uFF1F","\u997C\u94FA\u6A90\u4E0B\u6700\u53F3\u8FB9\u90A3\u76CF\uFF01\u5B83\u4E00\u4EAE\uFF0C\u6211\u5C31\u77E5\u9053\u8BE5\u56DE\u5BB6\u5403\u996D\u4E86\u3002\u4ECA\u665A\u4F60\u6765\u70B9\u706F\u5417\uFF1F"],["\u6559\u6211\u8BA4\u8DEF\u5427\u3002","\u6211\u5148\u8BB0\u6700\u9AD8\u7684\u5854\u548C\u767D\u949F\u697C\uFF0C\u518D\u8BB0\u8DEF\u8FB9\u7684\u6811\u3002\u7ED5\u5230\u770B\u4E0D\u89C1\u5854\u7684\u5730\u65B9\uFF0C\u5C31\u6309 C \u770B\u91D1\u7BAD\u5934\u3002"]],clue:"\u6211\u521A\u8DD1\u8FC7\u949F\u697C\uFF01\u96C6\u6EE1\u4E09\u4E2A\u5370\u5C31\u56DE\u53BB\u5427\uFF0C\u6211\u8FD8\u7B49\u7740\u770B\u90A3\u4E32\u7EA2\u706F\u7B3C\u4E00\u8D77\u4EAE\u5462\u3002"},D05:{name:"\u6797\u5148\u751F",role:"\u9662\u4E2D\u7ED8\u56FE\u4EBA",mark:"\u5854",hello:"\u5728\u8FD9\u513F\u7AD9\u4E00\u4F1A\u513F\u3002\u5F80\u5DE6\u632A\u51E0\u6B65\uFF0C\u518D\u770B\u5927\u6BBF\u7684\u5C4B\u810A\uFF0C\u5854\u662F\u4E0D\u662F\u50CF\u8DDF\u7740\u4F60\u8D70\u4E86\uFF1F",topics:[["\u65E7\u7167\u662F\u5728\u54EA\u91CC\u62CD\u7684\uFF1F","\u9000\u5230\u80FD\u770B\u89C1\u4E24\u5EA7\u5854\u7684\u5730\u65B9\uFF0C\u8BA9\u4E3B\u6BBF\u843D\u5728\u7167\u7247\u6B63\u4E2D\u3002\u5148\u5BF9\u5C4B\u810A\uFF0C\u518D\u770B\u4E24\u8FB9\u9732\u51FA\u6765\u7684\u5854\u8EAB\u3002"],["\u4E24\u5EA7\u5854\u5404\u53EB\u4EC0\u4E48\uFF1F","\u897F\u5854\u4EC1\u5BFF\uFF0C\u4E1C\u5854\u9547\u56FD\u3002\u8BB0\u4F4F\u4E86\u540D\u5B57\uFF0C\u8FD8\u5F97\u60F3\u60F3\u62CD\u7167\u65F6\u9762\u5411\u54EA\u4E00\u8FB9\u3002"]],clue:"\u8FDB\u95E8\u540E\u5148\u522B\u6025\u7740\u5F80\u5927\u6BBF\u8D70\u3002\u7AD9\u5728\u724C\u574A\u548C\u9999\u7089\u4E4B\u95F4\uFF0C\u6309 E \u5C55\u5F00\u65E7\u7167\u3002"},D06:{name:"\u7389\u5170\u5A76",role:"\u5357\u8857\u5356\u83DC\u4EBA",mark:"\u83DC",hello:"\u6211\u7ED9\u963F\u6CC9\u9001\u83DC\u53BB\u3002\u4ED6\u644A\u5B50\u65C1\u6446\u4E86\u597D\u4E9B\u74F7\u7897\uFF0C\u65E5\u5934\u4E00\u4E0B\u5C71\uFF0C\u90A3\u91C9\u8272\u5C31\u8DDF\u6DE1\u9752\u7684\u5929\u4E00\u6837\u3002",topics:[["\u76CF\u548C\u7897\u600E\u4E48\u5206\uFF1F","\u5355\u770B\u91C9\u8272\u53EF\u5206\u4E0D\u51FA\u8FD9\u6279\u8D27\u3002\u628A\u76CF\u548C\u7897\u6328\u7740\u6446\uFF0C\u53E3\u5C0F\u7684\u662F\u76CF\uFF0C\u655E\u5F00\u4E86\u53E3\u7684\u624D\u662F\u8D27\u7B7E\u4E0A\u7684\u7897\u3002"],["\u90A3\u4E9B\u7897\u4ECE\u54EA\u91CC\u6765\uFF1F","\u4ECE\u5FB7\u5316\u5C71\u91CC\u6765\u3002\u6253\u7A91\u53E3\u51FA\u6765\uFF0C\u4E00\u53CC\u53CC\u624B\u63A5\u7740\u9001\u3002\u7B49\u5230\u4E86\u7801\u5934\uFF0C\u6700\u76FC\u7684\u5C31\u662F\u5F00\u7BB1\u65F6\u4E00\u4EF6\u90FD\u6CA1\u788E\u3002"]],clue:"\u53BB\u897F\u8FB9\u627E\u963F\u6CC9\uFF0C\u4ED6\u90A3\u628A\u5927\u4F1E\u4E0B\u6709\u4E2A\u5C0F\u5403\u644A\u3002\u89C1\u7740\u4ED6\uFF0C\u66FF\u6211\u634E\u53E5\u8BDD\uFF0C\u8D27\u7B7E\u53EF\u522B\u8BA9\u98CE\u5439\u8D70\u4E86\u3002"}},AM=[["\u6211\u8BE5\u4ECE\u54EA\u513F\u5F00\u59CB\uFF1F","\u5148\u627E\u5357\u8857\u4E1C\u5934\u7684\u767D\u949F\u697C\u3002\u5230\u5B83\u671D\u8857\u7684\u4E00\u9762\u9886\u4E00\u5F20\u7A7A\u767D\u5C55\u7B7E\uFF0C\u6309 C \u53EF\u4EE5\u6253\u5F00\u6307\u5357\u9488\u3002"],["\u54EA\u91CC\u80FD\u770B\u5230\u53CC\u5854\uFF1F","\u4ECE\u5357\u8857\u4E2D\u95F4\u7684\u5DF7\u5B50\u5F80\u5317\u8D70\uFF0C\u7A7F\u8FC7\u7EA2\u5899\u7684\u95E8\u697C\uFF0C\u8FDB\u9662\u5C31\u80FD\u5BF9\u7167\u65E7\u7167\u7247\u3002"],["\u6211\u53BB\u54EA\u513F\u9A8C\u74F7\uFF1F","\u6CBF\u5357\u8857\u5F80\u897F\u53BB\uFF0C\u5728\u8857\u89D2\u7684\u5927\u4F1E\u65C1\u627E\u6311\u62C5\u7684\u5C0F\u8D29\u3002\u4ED6\u624B\u91CC\u6709\u5F20\u8D27\u7B7E\u3002"],["\u8C01\u6709\u51FA\u6D77\u7684\u5730\u56FE\uFF1F","\u4E1C\u8857\u9A91\u697C\u4E0B\u6709\u5F20\u94FA\u7740\u5377\u8F74\u7684\u5C55\u684C\u3002\u628A\u9A8C\u597D\u7684\u7897\u5E26\u8FC7\u53BB\uFF0C\u8BD5\u8BD5\u80FD\u4E0D\u80FD\u4E00\u8DEF\u9001\u4E0A\u8239\u3002"],["\u96C6\u9F50\u4E09\u679A\u5370\u4E86\uFF0C\u63A5\u4E0B\u6765\u5462\uFF1F","\u56DE\u5230\u9886\u5C55\u7B7E\u7684\u767D\u949F\u697C\u524D\uFF0C\u6309 E \u4EA4\u7B7E\u70B9\u706F\u3002\u522B\u6025\u7740\u8D70\uFF0C\u770B\u770B\u6CBF\u8857\u7684\u706F\u7B3C\u3002"],["\u4F60\u4E5F\u770B\u89C1\u706F\u4EAE\u4E86\u5417\uFF1F","\u5F53\u7136\uFF01\u4ECA\u5929\u7684\u8239\u5DF2\u7ECF\u8D77\u822A\u4E86\u3002\u518D\u8D70\u4E00\u5708\u5427\uFF0C\u706F\u4E0B\u770B\u8FD9\u6761\u8001\u8857\uFF0C\u53C8\u662F\u53E6\u4E00\u756A\u5149\u666F\u3002"]],RM=[null,"D05","D01","D03","D04",null],CM={D01:"\u542C\u89C1\u4E86\u5417\uFF1F\u5378\u4E0B\u7A7A\u62C5\u5B50\uFF0C\u811A\u6B65\u90FD\u8F7B\u4E86\u3002\u6765\uFF0C\u7559\u7ED9\u4F60\u7684\u751C\u7CD5\u8FD8\u70ED\u7740\uFF01",D02:"\u6211\u628A\u6700\u540E\u4E00\u9488\u7EE3\u5728\u949F\u697C\u4E0B\u3002\u4F60\u770B\uFF0C\u5C0F\u5C0F\u4E00\u7C92\u91D1\u7EBF\uFF0C\u5C31\u662F\u4F60\u70B9\u4EAE\u7684\u706F\u3002",D03:"\u8239\u5DF2\u7ECF\u8D70\u8FDC\u4E86\u3002\u4F60\u9001\u6765\u7684\u90A3\u53EA\u7897\uFF0C\u660E\u5929\u4E00\u65E9\u5C31\u80FD\u770B\u89C1\u6D77\u4E0A\u7684\u65E5\u51FA\u4E86\u3002",D04:"\u6211\u6CA1\u6570\u9519\uFF01\u6700\u53F3\u8FB9\u7684\u706F\u5148\u4EAE\uFF0C\u63A5\u4E0B\u6765\u4E00\u76CF\u63A5\u4E00\u76CF\u3002\u4ECA\u665A\u6211\u8DD1\u5F97\u8FD8\u6CA1\u706F\u706B\u5FEB\uFF01",D05:"\u65E7\u7167\u4E0A\u7684\u4E24\u5EA7\u5854\u603B\u7B97\u6709\u4E86\u540D\u5B57\u3002\u6539\u5929\uFF0C\u6211\u60F3\u518D\u753B\u4E00\u5E45\u706F\u706B\u91CC\u7684\u6CC9\u5DDE\u3002",D06:"\u8FD9\u4E00\u7BEE\u74F7\u7897\u5E73\u5E73\u5B89\u5B89\u4E0A\u4E86\u8239\u3002\u7B49\u4E0B\u8D9F\u8239\u56DE\u6765\uFF0C\u6211\u5C31\u80FD\u542C\u89C1\u8FDC\u65B9\u7684\u6D88\u606F\u4E86\u3002"};function Hm(i,e,t,n,s){let r=v=>document.getElementById(v),o=r("conversation"),a=r("talk"),c=r("responses"),l=new Ct(49,1,.04,270),h=new O,f=new O,u=null,d=null;function m(v){let M=v.x-t.x,b=v.z-t.z,E=Math.ceil(Math.hypot(M,b)/.18);for(let _=1;_<E;_++)if(Jn(t.x+M*_/E,t.z+b*_/E,.09,e))return!1;return!0}function x(){if(d||n.paused||n.cinematic){a.hidden=!0;return}let v=3.85,M=null;for(let b of i){let E=b.group.position,_=Math.hypot(E.x-t.x,E.z-t.z);rf[b.id]&&_<v&&m(E)&&(M=b,v=_)}M&&u!==M&&(a.querySelector("span").textContent="\u548C"+rf[M.id].name+"\u4EA4\u8C08"),u=M,a.hidden=!M}function p(v){let{group:M,size:b}=d,E=M.position,_=b[2];f.copy(t).sub(E).setY(0),f.lengthSq()<.01&&f.set(0,0,1),f.normalize();let S=_*(v<.85?1.48:1.17);if(d.id==="D02"){let C=f.clone().applyAxisAngle(l.up,.84),T=f.clone().applyAxisAngle(l.up,-.84),I=L=>!Jn(E.x+L.x*S,E.z+L.z*S,.19,e);f.copy(I(C)||!I(T)?C:T)}for(;S>1.25&&Jn(E.x+f.x*S,E.z+f.z*S,.11,e);)S-=.12;return l.position.copy(E).addScaledVector(f,S),l.position.y+=_*.74,h.copy(E).y+=_*(d.id==="D02"?.5:.57),l.aspect=v,l.updateProjectionMatrix(),l.lookAt(h),l}function g(){if(x(),!u||d||n.paused||n.cinematic)return;s(),d=u;let v=rf[d.id],M=n.stage;a.hidden=!0,n.hideGuide(),r("game").classList.add("in-conversation"),r("speaker-name").textContent=v.name,r("speaker-role").textContent=v.role,r("speaker-mark").textContent=v.mark,r("my-question").hidden=!0,r("speech").textContent=M===5?CM[d.id]:v.hello;let[b,E]=AM[M],_=RM[M]===d.id||M===1&&d.id==="D02"||M===2&&d.id==="D06";c.replaceChildren(),[...v.topics,[b,_?v.clue:E]].forEach(([S,C],T)=>{let I=document.createElement("button");I.type="button",I.innerHTML="<kbd>"+(T+1)+"</kbd><span></span>",I.querySelector("span").textContent=S,I.onclick=()=>{r("my-question").textContent="\u6211\u3000"+S,r("my-question").hidden=!1,r("speech").textContent=C;for(let L of c.children)L.setAttribute("aria-pressed",String(L===I))},c.appendChild(I)}),o.showModal(),c.firstChild.focus({preventScroll:!0})}function y(){d=null,o.close(),r("game").classList.remove("in-conversation"),r("world").focus({preventScroll:!0}),x()}return o.oncancel=v=>{v.preventDefault(),y()},a.onclick=g,r("leave").onclick=y,{get id(){return d?.id},portrait:p,scan:x,handleKey(v){return n.paused||n.cinematic?!1:v.code==="KeyT"?(v.preventDefault(),v.repeat||(d?y():g()),!0):d?(!v.repeat&&/^[123]$/.test(v.key)&&c.children[Number(v.key)-1].click(),!0):!1}}}var Dt=i=>document.getElementById(i),zm=new O(0,0,26),IM=new O(0,1,0),Gm=.4,PM=1.97,LM=new Set(["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","ShiftLeft","ShiftRight"]),Vm={},qm=[],Wm={A10:{size:[6.5,3.95,6.6]},D01:{position:[-30.12,-17.25,0],rotation:[0,0,55]},"C03.02":{position:[-11.3,-20.37,2.45],size:[5.8,.45,.68]},"C03.03":{position:[13.88,-20.5,2.45],size:[4.35,.45,.68]}},Xm={A04a:4.05,A04b:6.35,A04c:3.8},DM={D01(i,e){i.rotation.z=Math.sin(e*1.6)*.055},D02(i,e){i.rotation.y=Math.sin(e*.85)*.14,i.rotation.z=Math.sin(e*.85)*.032},D03(i,e){i.rotation.y=Math.sin(e*1.25)*.29},D04(i,e){let t=Math.max(0,Math.sin(e*2.9));i.position.y=t*t*.13,i.rotation.z=t*.055},D05(i,e){let t=Math.max(0,Math.sin(e*1.08));i.rotation.x=t**3*.1},D06(i,e){i.rotation.z=Math.sin(e*1.1)*.043,i.rotation.x=Math.max(0,Math.cos(e*1.1))*.046}};function Ki(i,e,t,n,s,r){Vm[t]??=new St({color:t,roughness:.88});let o=new Qe(e,Vm[t]);return o.position.set(n,s,r),o.castShadow=!0,i.add(o),o}function wi(i,e,t,n,s,r,o,a){let c=Ki(i,new yn(1,16,10),e,t,n,s);return c.scale.set(r,o,a),c}function NM(){let i=new ft,e=new ft;i.add(e);let t=4883067,n=15982257,s=15185030,r=2695463;Ki(e,new Jt(.42,.5,.76,12),t,0,1.05,0),Ki(e,new Jt(.503,.505,.1,12),8014390,0,.8,0),Ki(e,new Jt(.27,.36,.2,12),11488310,0,1.47,0),wi(e,11488310,-.16,1.38,-.3,.18,.11,.17),wi(e,s,0,1.95,.035,.47,.48,.44),wi(e,4074280,0,2.03,-.19,.465,.42,.32);for(let l of[-1,1])wi(e,s,.44*l,1.91,.03,.085,.12,.075),wi(e,r,.156*l,1.97,.437,.055,.076,.026),wi(e,16644063,.145*l,1.99,.458,.016,.016,.008);Ki(e,new Jt(.67,.65,.085,20),12093262,0,2.26,0),Ki(e,new Jt(.115,.67,.36,20),15188602,0,2.43,0),Ki(e,new Jt(.57,.6,.036,20),7428167,0,2.31,0),wi(e,9593665,.02,1.07,-.38,.29,.32,.17),wi(e,14198112,.02,1.12,-.49,.22,.2,.065);let o=[],a=[];for(let l of[-1,1]){let h=new ft,f=new ft;h.position.set(l*.48,1.33,0),h.rotation.z=l*.14,f.position.set(l*.205,.68,0),e.add(h,f),Ki(h,new Rr(.12,.3,4,10),n,0,-.23,0),wi(h,s,0,-.46,0,.108,.12,.1),Ki(f,new Rr(.14,.33,4,10),3750711,0,-.22,0),wi(f,3155492,0,-.57,.085,.165,.11,.232),o.push(h),a.push(f)}let c=new Qe(new zo(.75,.81,40),new Ut({color:16771244,transparent:!0,opacity:.74,depthWrite:!1,side:jt}));return c.rotation.x=-Math.PI/2,c.position.y=.022,i.add(c),{root:i,body:e,arms:o,legs:a}}function UM(i,e,t,n){let[s,r,o]=e.size,[a,c,l]=wl(e.position),h=new Fs().load(t);h.colorSpace=ct,h.wrapS=h.wrapT=wn,h.repeat.set(s/8.8,r/8.8),h.anisotropy=Math.min(8,n.capabilities.getMaxAnisotropy());let f=new St({map:h,roughness:1,color:15393494}),u=new St({color:9273457,roughness:1}),d=new Qe(new _n(s,o+.36,r),[u,u,f,u,u,u]);return d.position.set(a,c+o/2-.18,l),d.receiveShadow=!0,i.add(d),{minX:a-s/2,maxX:a+s/2,minZ:l-r/2,maxZ:l+r/2}}function FM(i,e,t,n,s){let r=i.getContext("2d"),o=i.width,a=i.height,c=Math.min((o-24)/(e.maxX-e.minX),(a-24)/(e.maxZ-e.minZ)),l=(u,d)=>[o/2+u*c,a/2+d*c];r.fillStyle="#1b211a",r.fillRect(0,0,o,a);let[h,f]=l(e.minX,e.minZ);r.fillStyle="#393a2d",r.strokeStyle="#a38c5d",r.lineWidth=1.5,r.fillRect(h,f,(e.maxX-e.minX)*c,(e.maxZ-e.minZ)*c),r.strokeRect(h,f,(e.maxX-e.minX)*c,(e.maxZ-e.minZ)*c);for(let u of t)r.save(),r.translate(...l(u.x,u.z)),r.rotate(-u.yaw),r.fillStyle=u.assetId==="A09"?"#d9c8a3":u.assetId.startsWith("B")?"#7c9067":u.assetId.startsWith("A04")?"#ae795e":"#856957",r.fillRect(-u.halfX*c,-u.halfZ*c,2*u.halfX*c,2*u.halfZ*c),r.restore();r.save(),r.translate(...l(n.x,n.z)),r.strokeStyle="#181e16",r.fillStyle="#fbc763",r.lineWidth=2,r.beginPath(),r.arc(0,0,6,0,Math.PI*2),r.fill(),r.stroke(),r.beginPath(),r.moveTo(Math.sin(s)*5,Math.cos(s)*5),r.lineTo(Math.sin(s)*12,Math.cos(s)*12),r.strokeStyle="#ffe0a2",r.lineWidth=2.5,r.stroke(),r.restore()}function OM(i,e,t,n,s){let r=new ft;r.name=`${e.id} ${e.name}`,r.position.set(...wl(e.position));let[o,a,c]=e.rotation.map(E=>E*ju),l=(E,_)=>new xn().setFromAxisAngle(new O(...E),_);r.quaternion.copy(l([0,1,0],c).multiply(l([0,0,-1],a)).multiply(l([1,0,0],o)));let h=i.scene.clone(!0),f=new tn().setFromObject(h),u=f.getSize(new O);if(Math.min(u.x,u.y,u.z)<1e-4)throw new Error(`${e.id} \u7684\u5305\u56F4\u76D2\u5C3A\u5BF8\u65E0\u6548`);let d=DM[e.assetId],m=t[2]/u.y,x=d?new O().setScalar(m):new O(t[0]/u.x,m,t[1]/u.z),p=f.getCenter(new O);p.y=f.min.y;let g=new ft;if(g.scale.copy(x),g.position.copy(p).multiply(x).negate(),g.add(h),d){let E=new ft;E.add(g),r.add(E),s.push({id:e.assetId,group:r,pose:E,fit:g,size:t,animate:d})}else r.add(g);let y=Wp(e.assetId,t);y&&r.add(y);let v=lm(e.assetId,t,e.id,g);v&&r.add(v);let M=om(e.assetId,t);M&&r.add(M);let b=Kp(e.assetId);b&&(b.scale.y=t[2]/2.7,r.add(b)),e.assetId==="A09"&&qm.push(jp(r,t)),n.add(r)}function BM(i){if(Uint8Array.fromBase64)return Uint8Array.fromBase64(i).buffer;let e=atob(i),t=new Uint8Array(e.length);for(let n=0;n<e.length;n++)t[n]=e.charCodeAt(n);return t.buffer}async function kM(i,e,t,n,s){let r=new Ml,o=Math.min(8,s.capabilities.getMaxAnisotropy()),a=Object.entries(i.models),c=0,l=0,h=0,f=[];Dt("progress").max=a.length;let u=async()=>{for(;c<a.length;){let[d,m]=a[c++];try{let x=Vp(d)??Yp(d)??Zp(d)??tm(d);if(!x&&!m)throw new Error("\u672A\u627E\u5230\u5EFA\u7B51\u6784\u9020\u51FD\u6570 "+d);let p=x?{scene:x}:i.external?await r.loadAsync(m):await r.parseAsync(BM(m),"");p.scene.traverse(g=>{g.isMesh&&(g.castShadow=g.receiveShadow=!0),d.startsWith("A")&&g.material?.map&&(g.material.map.anisotropy=o)});for(let g of i.layout.boxes.filter(y=>y.assetId===d)){let y=Wm[g.id]?{...g,...Wm[g.id]}:g,v=[...i.sizeOverrides[y.id]??y.size];Xm[d]&&(v[2]=Xm[d]),OM(p,y,v,e,n),t.push(...hm(y,v)),h++}}catch(x){console.error(d,x),f.push(d)}Dt("progress").value=++l,Dt("loading-text").textContent=`\u6B63\u5728\u8F7D\u5165\u6CC9\u5DDE\u8857\u533A ${l} / ${a.length}`}};return await Promise.all([u(),u(),u()]),{placed:h,errors:f}}async function HM(){if(window.QUANZHOU_ASSETS)return window.QUANZHOU_ASSETS;if(location.protocol==="file:")throw new Error("\u8BF7\u89E3\u538B\u5B8C\u6574\u7684\u79BB\u7EBF\u6E38\u620F\u5305\uFF0C\u4FDD\u7559 assets.pack.js \u540E\u518D\u6253\u5F00 index.html\u3002");let i=await fetch("./assets/scene.json");if(!i.ok)throw new Error("\u8857\u533A\u7D20\u6750\u76EE\u5F55\u8F7D\u5165\u5931\u8D25\uFF0C\u8BF7\u5237\u65B0\u91CD\u8BD5\u3002");return{...await i.json(),external:!0}}async function zM(){let i=await HM(),e=Dt("world"),t=e.getContext("webgl2",{alpha:!1,antialias:!0});if(!t)throw new Error("\u6B64\u6D4F\u89C8\u5668\u672A\u63D0\u4F9B WebGL 2\uFF0C\u8BF7\u5728\u542F\u7528\u56FE\u5F62\u52A0\u901F\u7684 Edge \u6216 Chrome \u6253\u5F00\u3002");let n=new _l({canvas:e,context:t,antialias:!0});n.setPixelRatio(Math.min(window.devicePixelRatio||1,1.6)),n.outputColorSpace=ct,n.toneMapping=Ko,n.toneMappingExposure=1.09,n.shadowMap.enabled=!0,n.shadowMap.type=ks;let s=new vo;s.background=new Ie(11056543);let r=[],o=[],a=i.layout.boxes.find(q=>q.assetId==="E01"),c=UM(s,a,i.ground,n),l=Dm(s,n),h=NM();h.root.position.copy(zm),h.root.rotation.y=Math.PI,s.add(h.root);let f=new Vi(-1,1,1,-1,.1,270),u=new Ct(65,1,.05,270),d=new O(0,3.2,15),m=new O,x=new O,p=new Set,g=Dt("first-person"),y=0,v=Math.PI/4,M=52,b=!1,E=0,_=!1,S=null,C=!1,T=0,I=Math.PI,L=1,B=performance.now(),A=0,N,P,U;function H(){let q=e.clientWidth,ae=e.clientHeight;!q||!ae||(L=q/ae,n.setSize(q,ae,!1),F(),u.aspect=L,u.updateProjectionMatrix())}function F(){let q=_?Math.max(M,93/L):M;f.left=-q*L/2,f.right=q*L/2,f.top=q/2,f.bottom=-q/2,f.updateProjectionMatrix()}function V(q){_=q,M=_?79:52,Dt("overview").setAttribute("aria-pressed",String(q)),Dt("overview").textContent=_?"\u8DDF\u968F\u89D2\u8272":"\u8857\u533A\u603B\u89C8",F()}function X(q){b=q,h.root.visible=!q,g.setAttribute("aria-pressed",String(q)),Dt("orbit-zoom").hidden=q,q&&_&&V(!1)}function Q(){p.clear(),h.root.position.copy(zm),I=Math.PI,h.root.rotation.y=I,y=0,v=Math.PI/4,E=0,d.set(0,3.2,15),V(!1)}Dt("overview").addEventListener("click",()=>{b&&X(!1),V(!_)}),g.addEventListener("click",()=>X(!b)),Dt("reset").addEventListener("click",Q),window.addEventListener("keydown",q=>{q.ctrlKey||q.metaKey||q.altKey||P?.handleKey(q)||N?.handleKey(q)||(LM.has(q.code)&&(q.preventDefault(),p.add(q.code)),q.code==="KeyR"&&!q.repeat&&Q(),q.code==="KeyF"&&!q.repeat&&X(!b),q.code==="Escape"&&b&&X(!1))}),window.addEventListener("keyup",q=>p.delete(q.code)),window.addEventListener("blur",()=>p.clear()),document.addEventListener("visibilitychange",()=>{document.hidden&&p.clear()}),e.addEventListener("contextmenu",q=>q.preventDefault()),e.addEventListener("pointerdown",q=>{N?.cinematic||q.button!==0&&q.button!==2||S||(e.focus({preventScroll:!0}),e.setPointerCapture(q.pointerId),S={id:q.pointerId,x:q.clientX,y:q.clientY},e.classList.add("is-dragging"))}),e.addEventListener("pointermove",q=>{if(S?.id!==q.pointerId)return;y-=(q.clientX-S.x)*.006;let ae=(q.clientY-S.y)*.005;b?E=Ft.clamp(E-ae,-1.35,1.35):v=Ft.clamp(v+ae,.41,1.24),S.x=q.clientX,S.y=q.clientY});function le(q){S?.id===q.pointerId&&(S=null,e.classList.remove("is-dragging"))}for(let q of["pointerup","pointercancel","lostpointercapture"])e.addEventListener(q,le);e.addEventListener("wheel",q=>{if(q.preventDefault(),b||N?.cinematic)return;let ae=q.deltaY*(q.deltaMode===1?16:q.deltaMode===2?e.clientHeight:1);M=Ft.clamp(M*Math.exp(ae*.0011),15,108),F()},{passive:!1}),new ResizeObserver(H).observe(e),H();function W(q){let ae=Math.min(.05,(q-B)/1e3);if(B=q,N?.paused)return;let _e=h.root.position,tt=(Be,nt)=>Number(p.has(Be)||p.has(nt)),Ne=tt("KeyW","ArrowUp")-tt("KeyS","ArrowDown"),ue=tt("KeyD","ArrowRight")-tt("KeyA","ArrowLeft"),he=C&&!P?.id&&(Ne||ue),J=p.has("ShiftLeft")||p.has("ShiftRight"),oe=!1;if(he){let Be=(J?9.8:5.7)*ae/Math.hypot(Ne,ue),nt=(ue*Math.cos(y)-Ne*Math.sin(y))*Be,G=(-ue*Math.sin(y)-Ne*Math.cos(y))*Be,At=_e.x,Ze=_e.z;um(_e,nt,G,Gm,c,r);let pt=Math.hypot(_e.x-At,_e.z-Ze);oe=pt>1e-4,oe&&(T+=pt*4.3,I=Math.atan2(_e.x-At,_e.z-Ze))}let ce=1-Math.exp(-ae*13),ge=Math.atan2(Math.sin(I-h.root.rotation.y),Math.cos(I-h.root.rotation.y));h.root.rotation.y+=ge*ce;let me=oe?Math.sin(T)*(J?.7:.49):0;for(let Be=0;Be<2;Be++){let nt=me*(Be===0?1:-1);h.legs[Be].rotation.x=Ft.lerp(h.legs[Be].rotation.x,nt,ce),h.arms[Be].rotation.x=Ft.lerp(h.arms[Be].rotation.x,-nt*.72,ce)}if(h.body.position.y=Ft.lerp(h.body.position.y,oe?Math.abs(Math.sin(T))*.09:0,ce),_)x.set(0,2.7,0);else{let Be=Math.min(11,M*.27);x.set(_e.x-Math.sin(y)*Be,3.2,_e.z-Math.cos(y)*Be)}d.lerp(x,1-Math.exp(-ae*5));let We=92*Math.cos(v);if(f.position.set(d.x+Math.sin(y)*We,d.y+92*Math.sin(v),d.z+Math.cos(y)*We),f.up.copy(IM),f.lookAt(d),b){u.position.set(_e.x,_e.y+PM,_e.z);let Be=Math.cos(E);m.set(-Math.sin(y)*Be,Math.sin(E),-Math.cos(y)*Be),u.lookAt(m.add(u.position))}U?.(q/1e3,_e,P?.id);for(let Be of qm)Be();let Ue=b?u:f,Je=P?.id?P.portrait(L):N?.update(q,y,Ue,L)??Ue;h.root.visible=!b&&!P?.id,P?.scan(),l.position.copy(Je.position),n.render(s,Je),q>A&&(FM(Dt("map"),c,r,_e,b?y+Math.PI:h.root.rotation.y),Dt("district").textContent=fm(_e.x,_e.z),Dt("coordinates").textContent=`X ${_e.x.toFixed(1)}\u3000Y ${(-_e.z).toFixed(1)}`,A=q+90)}n.setAnimationLoop(W);let te=await kM(i,s,r,o,n);delete window.QUANZHOU_ASSETS,Bm(s,c,r),Nm(s);function K(){p.clear(),S&&(e.hasPointerCapture(S.id)&&e.releasePointerCapture(S.id),S=null,e.classList.remove("is-dragging"))}N=Pm({scene:s,limits:c,obstacles:r,radius:Gm,position:h.root.position,reset:Q,release:K}),U=km(o,c,r),P=Hm(o,r,h.root.position,N,K),C=!0,e.dataset.instances=String(te.placed),te.errors.length?(Dt("loading-text").textContent=`\u90E8\u5206\u6A21\u578B\u8F7D\u5165\u5931\u8D25\uFF1A${te.errors.join("\u3001")}\u3002\u70B9\u51FB\u6B64\u63D0\u793A\u7EE7\u7EED\u3002`,Dt("progress").hidden=!0,Dt("loading").addEventListener("click",()=>{Dt("loading").hidden=!0},{once:!0})):Dt("loading").hidden=!0,e.addEventListener("webglcontextlost",q=>{q.preventDefault(),p.clear(),Dt("loading-text").textContent="\u56FE\u5F62\u4E0A\u4E0B\u6587\u5DF2\u65AD\u5F00\u3002\u5237\u65B0\u9875\u9762\u53EF\u91CD\u65B0\u52A0\u8F7D\u8857\u533A\u3002",Dt("progress").hidden=!0,Dt("loading").hidden=!1})}zM().catch(i=>{console.error(i),Dt("loading-text").textContent=i.message,Dt("progress").hidden=!0});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
