import { intersects } from './navigation.mjs';

const clock = { x:23.3, z:22.9, range:2.55, place:'钟楼旁' };
export const stops = [
  { ...clock, action:'领取空白展签' },
  { x:0, z:3.7, range:1.9, place:'牌坊内 · 主殿前', action:'进入「双塔旧照」' },
  { x:-28.6, z:18.5, range:2.35, place:'红砖街 · 小吃摊', action:'进入「红砖街验货」' },
  { x:31.55, z:-3.2, range:2.4, place:'骑楼下 · 展桌', action:'进入「拼出瓷碗的海路」' },
  { ...clock, action:'交还展签，点亮街灯' },
];

// Work in the same X/Z plane as moveCircle. Bake a reverse flood from each
// destination only once. Extra clearance keeps the pointer away from lintels.
export function makeGuide(bounds, obstacles, radius) {
  const step = .5;
  const left = bounds.minX + .75, top = bounds.minZ + .75;
  const w = Math.floor((bounds.maxX-left-.75)/step)+1;
  const h = Math.floor((bounds.maxZ-top-.75)/step)+1;
  const X = i => left + i%w*step;
  const Z = i => top + Math.floor(i/w)*step;
  const valid = new Uint8Array(w*h);
  for (let i=0; i<valid.length; i++) valid[i] = !intersects(X(i),Z(i),radius+.3,obstacles);
  const routes = new Map();
  function field(goal) {
    const key = goal.x+','+goal.z;
    if (routes.has(key)) return routes.get(key);
    const next = new Int32Array(w*h).fill(-1);
    const queue = new Int32Array(w*h);
    const origin = Math.round((goal.x-left)/step) + Math.round((goal.z-top)/step)*w;
    queue[0] = next[origin] = origin;
    let last = 1;
    for (let j=0; j<last; j++) {
      const i=queue[j], col=i%w;
      for (let v=-1; v<=1; v++) for (let u=-1; u<=1; u++) {
        const n=i+u+v*w;
        if (col+u<0 || col+u>=w || !valid[n] || next[n]!==-1) continue;
        if (u && v && (!valid[i+u] || !valid[i+v*w])) continue;
        queue[last++] = n;
        next[n] = i;
      }
    }
    routes.set(key,next);
    return next;
  }

  function clear(from, x, z, margin=.18) {
    const dx=x-from.x, dz=z-from.z;
    const count=Math.ceil(Math.hypot(dx,dz)/.18);
    for (let j=1; j<=count; j++) {
      const t=j/count;
      if (intersects(from.x+dx*t,from.z+dz*t,radius+margin*Math.min(1,j/8),obstacles)) return false;
    }
    return true;
  }
  function waypoint(from, goal) {
    if (clear(from,goal.x,goal.z)) return goal;
    const next=field(goal);
    const col=Math.round((from.x-left)/step), row=Math.round((from.z-top)/step);
    let start=-1, dist=Infinity;
    // A player can hug a wall more closely than the grid allows.
    for(let r=0; r<=6 && start<0; r++) {
      for(let x=col-r; x<=col+r; x++) for(let y=row-r; y<=row+r; y++) {
        const i=x+y*w;
        if (x<0 || x>=w || !(next[i]>=0)) continue;
        const d=(X(i)-from.x)**2+(Z(i)-from.z)**2;
        if (d<dist && clear(from,X(i),Z(i),0)) { dist=d; start=i; }
      }
    }
    if(start<0) return null;
    // Pull the path taut only up to the first blocked bend. This also avoids
    // sending the player diagonally through the two pillars of the gate.
    let aim=start;
    for(let i=start; i!==next[i]; ) {
      i=next[i];
      if (!clear(from,X(i),Z(i))) break;
      aim=i;
    }
    return { x:X(aim), z:Z(aim) };
  }
  // The displayed direction can be safe while its nearest WASD combination
  // walks into a corner. Check one short stride in camera-relative space.
  function steer(from,aim,azimuth,projection) {
    const angle=bearing(from,aim,azimuth,projection);
    const eighth=Math.PI/4;
    const nearest=Math.round(angle/eighth)*eighth;
    function open(d) {
      const dx=Math.sin(d-azimuth), dz=-Math.cos(d-azimuth);
      for(let i=1;i<=3;i++){
        const x=from.x+i*.2*dx, z=from.z+i*.2*dz;
        if(x<bounds.minX+radius || x>bounds.maxX-radius || z<bounds.minZ+radius ||
           z>bounds.maxZ-radius || intersects(x,z,radius+.02*i,obstacles)) return false;
      }
      return true;
    }
    if (open(nearest)) return angle;
    const side=Math.sign(bearing(from,aim,azimuth)-nearest)||1;
    for(const delta of [side,-side,2*side,-2*side,3*side,-3*side]){
      if(open(nearest+delta*eighth)) return nearest+delta*eighth;
    }
    return angle;
  }
  return { waypoint, steer, near:(p,g)=>Math.hypot(p.x-g.x,p.z-g.z)<=g.range && clear(p,g.x,g.z,0) };
}

export function bearing(position, target, azimuth, projection=1) {
  const dx=target.x-position.x, dz=target.z-position.z;
  const s=Math.sin(azimuth), c=Math.cos(azimuth);
  return Math.atan2(dx*c-dz*s,(-dx*s-dz*c)*projection);
}
