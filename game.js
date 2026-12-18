import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { rebuiltAsset, windowInserts } from './architecture.mjs';
import { arcadeAsset } from './arcade.mjs';
import { cloister, wallFretwork } from './courtyard.mjs';
import { addDials } from './clocktower.mjs';
import { marketAsset } from './market.mjs';
import { templeDetail } from './temple.mjs';
import { southDetail } from './south.mjs';
import { createQuest } from './quest.mjs';
import { addDusk, lightStreet } from './dusk.mjs';
import { addPerimeter } from './perimeter.mjs';
import { createNpcMotion } from './npc-motion.mjs';
import { createDialogue } from './dialogue.mjs';
import { degToRad, mapPosition, walkingObstacles, moveCircle, districtAt } from './navigation.mjs';

const $ = id => document.getElementById(id);
const spawn = new THREE.Vector3(0, 0, 26);
const up = new THREE.Vector3(0, 1, 0);
const radius = .40;
const eyeHeight = 1.97;
const movementKeys = new Set(['KeyW', 'KeyA', 'KeyS', 'KeyD', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ShiftLeft', 'ShiftRight']);
const materials = {};
const clocks = [];
// Hang the garlands at the new lintels and move the vendor beside the stall.
const streetPlacements = {
  'A10': { size:[6.5,3.95,6.6] },
  'D01': { position: [-30.12,-17.25,0], rotation: [0,0,55] },
  'C03.02': { position: [-11.30,-20.37,2.45], size: [5.8,.45,.68] },
  'C03.03': { position: [13.88,-20.50,2.45], size: [4.35,.45,.68] },
};
const courtyardHeights={A04a:4.05, A04b:6.35, A04c:3.8};

const npcActions = {
  D01(pose, time) {
    pose.rotation.z = Math.sin(time * 1.6) * .055;
  },
  D02(pose, time) {
    pose.rotation.y = Math.sin(time * .85) * .14;
    pose.rotation.z = Math.sin(time * .85) * .032;
  },
  D03(pose, time) {
    pose.rotation.y = Math.sin(time * 1.25) * .29;
  },
  D04(pose, time) {
    const jump = Math.max(0, Math.sin(time * 2.9));
    pose.position.y = jump * jump * .13;
    pose.rotation.z = jump * .055;
  },
  D05(pose, time) {
    const bow = Math.max(0, Math.sin(time * 1.08));
    pose.rotation.x = bow ** 3 * .10;
  },
  D06(pose, time) {
    pose.rotation.z = Math.sin(time * 1.1) * .043;
    pose.rotation.x = Math.max(0, Math.cos(time * 1.1)) * .046;
  },
};

function mesh(parent, geometry, color, x, y, z) {
  materials[color] ??= new THREE.MeshStandardMaterial({ color, roughness: .88 });
  const object = new THREE.Mesh(geometry, materials[color]);
  object.position.set(x, y, z);
  object.castShadow = true;
  parent.add(object);
  return object;
}

function sphere(parent, color, x, y, z, sx, sy, sz) {
  const part = mesh(parent, new THREE.SphereGeometry(1, 16, 10), color, x, y, z);
  part.scale.set(sx, sy, sz);
  return part;
}

function makeTraveler() {
  const root = new THREE.Group();
  const body = new THREE.Group();
  root.add(body);
  const teal = 0x4a827b, cream = 0xf3deb1, tan = 0xe7b486, dark = 0x292127;
  mesh(body, new THREE.CylinderGeometry(.42, .5, .76, 12), teal, 0, 1.05, 0);
  mesh(body, new THREE.CylinderGeometry(.503, .505, .1, 12), 0x7a4a36, 0, .80, 0);
  mesh(body, new THREE.CylinderGeometry(.27, .36, .20, 12), 0xaf4c36, 0, 1.47, 0);
  sphere(body, 0xaf4c36, -.16, 1.38, -.30, .18, .11, .17);
  sphere(body, tan, 0, 1.95, .035, .47, .48, .44);
  sphere(body, 0x3e2b28, 0, 2.03, -.19, .465, .42, .32);
  for (const side of [-1, 1]) {
    sphere(body, tan, .44 * side, 1.91, .03, .085, .12, .075);
    sphere(body, dark, .156 * side, 1.97, .437, .055, .076, .026);
    sphere(body, 0xfdf7df, .145 * side, 1.99, .458, .016, .016, .008);
  }
  mesh(body, new THREE.CylinderGeometry(.67, .65, .085, 20), 0xb8874e, 0, 2.26, 0);
  mesh(body, new THREE.CylinderGeometry(.115, .67, .36, 20), 0xe7c27a, 0, 2.43, 0);
  mesh(body, new THREE.CylinderGeometry(.57, .60, .036, 20), 0x715847, 0, 2.31, 0);
  sphere(body, 0x926341, .02, 1.07, -.38, .29, .32, .17);
  sphere(body, 0xd8a560, .02, 1.12, -.49, .22, .20, .065);

  const arms = [], legs = [];
  for (const side of [-1, 1]) {
    const arm = new THREE.Group(), leg = new THREE.Group();
    arm.position.set(side * .48, 1.33, 0);
    arm.rotation.z = side * .14;
    leg.position.set(side * .205, .68, 0);
    body.add(arm, leg);
    mesh(arm, new THREE.CapsuleGeometry(.12, .30, 4, 10), cream, 0, -.23, 0);
    sphere(arm, tan, 0, -.46, 0, .108, .12, .10);
    mesh(leg, new THREE.CapsuleGeometry(.14, .33, 4, 10), 0x393b37, 0, -.22, 0);
    sphere(leg, 0x302624, 0, -.57, .085, .165, .11, .232);
    arms.push(arm);
    legs.push(leg);
  }
  const ring = new THREE.Mesh(new THREE.RingGeometry(.75, .81, 40), new THREE.MeshBasicMaterial({
    color: 0xffe8ac, transparent: true, opacity: .74, depthWrite: false, side: THREE.DoubleSide,
  }));
  ring.rotation.x = -Math.PI / 2;
  ring.position.y = .022;
  root.add(ring);
  return { root, body, arms, legs };
}

function makePaving(scene, ground, textureUrl, renderer) {
  const [width, depth, thickness] = ground.size;
  const [x, y, z] = mapPosition(ground.position);
  const texture = new THREE.TextureLoader().load(textureUrl);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(width / 8.8, depth / 8.8);
  texture.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  // Use the actual top face, avoiding depth conflicts with a separate paving plane.
  const paving = new THREE.MeshStandardMaterial({map: texture, roughness: 1, color: 0xeae2d6});
  const edge = new THREE.MeshStandardMaterial({color: 0x8d8071, roughness: 1});
  const base = new THREE.Mesh(new THREE.BoxGeometry(width, thickness + .36, depth),
    [edge, edge, paving, edge, edge, edge]);
  base.position.set(x, y + thickness / 2 - .18, z);
  base.receiveShadow = true;
  scene.add(base);
  return { minX: x - width / 2, maxX: x + width / 2, minZ: z - depth / 2, maxZ: z + depth / 2 };
}


function plotDistrict(map, limits, obstacles, position, heading) {
  const ctx = map.getContext('2d');
  const w = map.width, h = map.height;
  const factor = Math.min((w - 24) / (limits.maxX - limits.minX), (h - 24) / (limits.maxZ - limits.minZ));
  const toPoint = (x, z) => [w / 2 + x * factor, h / 2 + z * factor];
  ctx.fillStyle = '#1b211a';
  ctx.fillRect(0, 0, w, h);
  const [left, top] = toPoint(limits.minX, limits.minZ);
  ctx.fillStyle = '#393a2d';
  ctx.strokeStyle = '#a38c5d';
  ctx.lineWidth = 1.5;
  ctx.fillRect(left, top, (limits.maxX - limits.minX) * factor, (limits.maxZ - limits.minZ) * factor);
  ctx.strokeRect(left, top, (limits.maxX - limits.minX) * factor, (limits.maxZ - limits.minZ) * factor);
  for (const box of obstacles) {
    ctx.save();
    ctx.translate(...toPoint(box.x, box.z));
    ctx.rotate(-box.yaw);
    ctx.fillStyle = box.assetId === 'A09' ? '#d9c8a3'
      : box.assetId.startsWith('B') ? '#7c9067' : box.assetId.startsWith('A04') ? '#ae795e' : '#856957';
    ctx.fillRect(-box.halfX * factor, -box.halfZ * factor, 2 * box.halfX * factor, 2 * box.halfZ * factor);
    ctx.restore();
  }
  ctx.save();
  ctx.translate(...toPoint(position.x, position.z));
  ctx.strokeStyle = '#181e16';
  ctx.fillStyle = '#fbc763';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(0, 0, 6, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(Math.sin(heading) * 5, Math.cos(heading) * 5);
  ctx.lineTo(Math.sin(heading) * 12, Math.cos(heading) * 12);
  ctx.strokeStyle = '#ffe0a2';
  ctx.lineWidth = 2.5;
  ctx.stroke();
  ctx.restore();
}

function applyPlacement(template, placement, size, scene, npcs) {
  const group = new THREE.Group();
  group.name = `${placement.id} ${placement.name}`;
  group.position.set(...mapPosition(placement.position));
  const [roll, pitch, yaw] = placement.rotation.map(value => value * degToRad);
  const q = (axis, angle) => new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(...axis), angle);
  group.quaternion.copy(q([0, 1, 0], yaw).multiply(q([0, 0, -1], pitch)).multiply(q([1, 0, 0], roll)));
  const model = template.scene.clone(true);
  const bounds = new THREE.Box3().setFromObject(model);
  const measured = bounds.getSize(new THREE.Vector3());
  if (Math.min(measured.x, measured.y, measured.z) < .0001) throw new Error(`${placement.id} 的包围盒尺寸无效`);
  const animate = npcActions[placement.assetId];
  const heightScale = size[2] / measured.y;
  const scale = animate ? new THREE.Vector3().setScalar(heightScale)
    : new THREE.Vector3(size[0] / measured.x, heightScale, size[1] / measured.z);
  const pivot = bounds.getCenter(new THREE.Vector3());
  pivot.y = bounds.min.y;
  const fit = new THREE.Group();
  fit.scale.copy(scale);
  fit.position.copy(pivot).multiply(scale).negate();
  fit.add(model);
  if (animate) {
    const pose = new THREE.Group();
    pose.add(fit);
    group.add(pose);
    npcs.push({ id:placement.assetId, group, pose, fit, size, animate });
  } else {
    group.add(fit);
  }
  const inserts = windowInserts(placement.assetId, size);
  if (inserts) group.add(inserts);
  const store = southDetail(placement.assetId, size, placement.id, fit);
  if (store) group.add(store);
  const carving = templeDetail(placement.assetId, size);
  if (carving) group.add(carving);
  const tracery = wallFretwork(placement.assetId);
  if (tracery) {
    tracery.scale.y=size[2]/2.7;
    group.add(tracery);
  }
  if (placement.assetId === 'A09') clocks.push(addDials(group, size));
  scene.add(group);
}

function decodeGlb(base64) {
  if (Uint8Array.fromBase64) return Uint8Array.fromBase64(base64).buffer;
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
  return bytes.buffer;
}

async function loadModels(assets, scene, obstacles, npcs, renderer) {
  const loader = new GLTFLoader();
  const anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  const models = Object.entries(assets.models);
  let index = 0, loaded = 0, placed = 0;
  const errors = [];
  $('progress').max = models.length;
  const worker = async () => {
    while (index < models.length) {
      const [id, content] = models[index++];
      try {
        const rebuilt = rebuiltAsset(id) ?? arcadeAsset(id) ?? cloister(id) ?? marketAsset(id);
        if (!rebuilt && !content) throw new Error('未找到建筑构造函数 ' + id);
        const model = rebuilt ? { scene: rebuilt } : assets.external
          ? await loader.loadAsync(content) : await loader.parseAsync(decodeGlb(content), '');
        model.scene.traverse(object => {
          if (object.isMesh) object.castShadow = object.receiveShadow = true;
          if (id.startsWith('A') && object.material?.map) object.material.map.anisotropy = anisotropy;
        });
        for (const box of assets.layout.boxes.filter(box => box.assetId === id)) {
          const placement = streetPlacements[box.id] ? { ...box, ...streetPlacements[box.id] } : box;
          const size = [...(assets.sizeOverrides[placement.id] ?? placement.size)];
          if (courtyardHeights[id]) size[2]=courtyardHeights[id];
          applyPlacement(model, placement, size, scene, npcs);
          obstacles.push(...walkingObstacles(placement, size));
          placed++;
        }
      } catch (error) {
        console.error(id, error);
        errors.push(id);
      }
      $('progress').value = ++loaded;
      $('loading-text').textContent = `正在载入泉州街区 ${loaded} / ${models.length}`;
    }
  };
  await Promise.all([worker(), worker(), worker()]);
  return { placed, errors };
}

async function loadSceneData() {
  if (window.QUANZHOU_ASSETS) return window.QUANZHOU_ASSETS;
  if (location.protocol==='file:') throw new Error('请解压完整的离线游戏包，保留 assets.pack.js 后再打开 index.html。');
  const response=await fetch('./assets/scene.json');
  if (!response.ok) throw new Error('街区素材目录载入失败，请刷新重试。');
  return {...await response.json(),external:true};
}

async function start() {
  const assets = await loadSceneData();
  const world = $('world');
  const gl = world.getContext('webgl2', { alpha: false, antialias: true });
  if (!gl) throw new Error('此浏览器未提供 WebGL 2，请在启用图形加速的 Edge 或 Chrome 打开。');
  const renderer = new THREE.WebGLRenderer({ canvas: world, context: gl, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.6));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.09;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0xa8b59f);
  const obstacles = [];
  const npcs = [];
  const ground = assets.layout.boxes.find(box => box.assetId === 'E01');
  const limits = makePaving(scene, ground, assets.ground, renderer);
  const sky = addDusk(scene,renderer);
  const avatar = makeTraveler();
  avatar.root.position.copy(spawn);
  avatar.root.rotation.y = Math.PI;
  scene.add(avatar.root);
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, .1, 270);
  const eyeCamera = new THREE.PerspectiveCamera(65, 1, .05, 270);
  const cameraTarget = new THREE.Vector3(0, 3.2, 15);
  const eyeTarget = new THREE.Vector3();
  const goal = new THREE.Vector3();
  const keys = new Set();
  const firstPersonButton = $('first-person');
  let azimuth = 0, elevation = Math.PI / 4, span = 52;
  let firstPerson = false, eyePitch = 0;
  let overview = false, pointer = null, ready = false, walkCycle = 0;
  let cameraHeading = Math.PI, aspect = 1;
  let previous = performance.now(), nextMap = 0;
  let quest, chat, tickNpcs;

  function sizeWindow() {
    const width = world.clientWidth, height = world.clientHeight;
    if (!width || !height) return;
    aspect = width / height;
    renderer.setSize(width, height, false);
    cameraFrustum();
    eyeCamera.aspect = aspect;
    eyeCamera.updateProjectionMatrix();
  }
  function cameraFrustum() {
    const h = overview ? Math.max(span, 93 / aspect) : span;
    camera.left = -h * aspect / 2;
    camera.right = h * aspect / 2;
    camera.top = h / 2;
    camera.bottom = -h / 2;
    camera.updateProjectionMatrix();
  }
  function setOverview(value) {
    overview = value;
    span = overview ? 79 : 52;
    $('overview').setAttribute('aria-pressed', String(value));
    $('overview').textContent = overview ? '跟随角色' : '街区总览';
    cameraFrustum();
  }
  function setFirstPerson(value) {
    firstPerson = value;
    avatar.root.visible = !value;
    firstPersonButton.setAttribute('aria-pressed', String(value));
    $('orbit-zoom').hidden = value;
    if (value && overview) setOverview(false);
  }
  function reset() {
    keys.clear();
    avatar.root.position.copy(spawn);
    cameraHeading = Math.PI;
    avatar.root.rotation.y = cameraHeading;
    azimuth = 0;
    elevation = Math.PI / 4;
    eyePitch = 0;
    cameraTarget.set(0, 3.2, 15);
    setOverview(false);
  }
  $('overview').addEventListener('click', () => {
    if (firstPerson) setFirstPerson(false);
    setOverview(!overview);
  });
  firstPersonButton.addEventListener('click', () => setFirstPerson(!firstPerson));
  $('reset').addEventListener('click', reset);
  window.addEventListener('keydown', event => {
    if (event.ctrlKey || event.metaKey || event.altKey) return;
    if (chat?.handleKey(event)) return;
    if (quest?.handleKey(event)) return;
    if (movementKeys.has(event.code)) {
      event.preventDefault();
      keys.add(event.code);
    }
    if (event.code === 'KeyR' && !event.repeat) reset();
    if (event.code === 'KeyF' && !event.repeat) setFirstPerson(!firstPerson);
    if (event.code === 'Escape' && firstPerson) setFirstPerson(false);
  });
  window.addEventListener('keyup', event => keys.delete(event.code));
  window.addEventListener('blur', () => keys.clear());
  document.addEventListener('visibilitychange', () => { if (document.hidden) keys.clear(); });
  world.addEventListener('contextmenu', event => event.preventDefault());
  world.addEventListener('pointerdown', event => {
    if (quest?.cinematic) return;
    if ((event.button !== 0 && event.button !== 2) || pointer) return;
    world.focus({ preventScroll: true });
    world.setPointerCapture(event.pointerId);
    pointer = { id: event.pointerId, x: event.clientX, y: event.clientY };
    world.classList.add('is-dragging');
  });
  world.addEventListener('pointermove', event => {
    if (pointer?.id !== event.pointerId) return;
    azimuth -= (event.clientX - pointer.x) * .006;
    const pitchChange = (event.clientY - pointer.y) * .005;
    if (firstPerson) eyePitch = THREE.MathUtils.clamp(eyePitch - pitchChange, -1.35, 1.35);
    else elevation = THREE.MathUtils.clamp(elevation + pitchChange, .41, 1.24);
    pointer.x = event.clientX;
    pointer.y = event.clientY;
  });
  function releasePointer(event) {
    if (pointer?.id !== event.pointerId) return;
    pointer = null;
    world.classList.remove('is-dragging');
  }
  for (const name of ['pointerup', 'pointercancel', 'lostpointercapture']) world.addEventListener(name, releasePointer);
  world.addEventListener('wheel', event => {
    event.preventDefault();
    if (firstPerson || quest?.cinematic) return;
    const pixels = event.deltaY * (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? world.clientHeight : 1);
    span = THREE.MathUtils.clamp(span * Math.exp(pixels * .0011), 15, 108);
    cameraFrustum();
  }, { passive: false });
  new ResizeObserver(sizeWindow).observe(world);
  sizeWindow();

  function frame(now) {
    const dt = Math.min(.05, (now - previous) / 1000);
    previous = now;
    if (quest?.paused) return;
    const position = avatar.root.position;
    const pressed = (key, arrow) => Number(keys.has(key) || keys.has(arrow));
    const fb = pressed('KeyW', 'ArrowUp') - pressed('KeyS', 'ArrowDown');
    const lr = pressed('KeyD', 'ArrowRight') - pressed('KeyA', 'ArrowLeft');
    const moving = ready && !chat?.id && (fb || lr);
    const sprint = keys.has('ShiftLeft') || keys.has('ShiftRight');
    let walking = false;
    if (moving) {
      const speed = (sprint ? 9.8 : 5.7) * dt / Math.hypot(fb, lr);
      const dx = (lr * Math.cos(azimuth) - fb * Math.sin(azimuth)) * speed;
      const dz = (-lr * Math.sin(azimuth) - fb * Math.cos(azimuth)) * speed;
      const startX = position.x, startZ = position.z;
      moveCircle(position, dx, dz, radius, limits, obstacles);
      const moved = Math.hypot(position.x - startX, position.z - startZ);
      walking = moved > .0001;
      if (walking) {
        walkCycle += moved * 4.3;
        cameraHeading = Math.atan2(position.x - startX, position.z - startZ);
      }
    }
    const transition = 1 - Math.exp(-dt * 13);
    const turn = Math.atan2(Math.sin(cameraHeading - avatar.root.rotation.y), Math.cos(cameraHeading - avatar.root.rotation.y));
    avatar.root.rotation.y += turn * transition;
    const stride = walking ? Math.sin(walkCycle) * (sprint ? .70 : .49) : 0;
    for (let i = 0; i < 2; i++) {
      const step = stride * (i === 0 ? 1 : -1);
      avatar.legs[i].rotation.x = THREE.MathUtils.lerp(avatar.legs[i].rotation.x, step, transition);
      avatar.arms[i].rotation.x = THREE.MathUtils.lerp(avatar.arms[i].rotation.x, -step * .72, transition);
    }
    avatar.body.position.y = THREE.MathUtils.lerp(avatar.body.position.y, walking ? Math.abs(Math.sin(walkCycle)) * .09 : 0, transition);

    if (overview) goal.set(0, 2.7, 0);
    else {
      const lead = Math.min(11,span*.27);
      goal.set(position.x - Math.sin(azimuth) * lead, 3.2, position.z - Math.cos(azimuth) * lead);
    }
    cameraTarget.lerp(goal, 1 - Math.exp(-dt * 5));
    const flat = 92 * Math.cos(elevation);
    camera.position.set(cameraTarget.x + Math.sin(azimuth) * flat,
      cameraTarget.y + 92 * Math.sin(elevation), cameraTarget.z + Math.cos(azimuth) * flat);
    camera.up.copy(up);
    camera.lookAt(cameraTarget);
    if (firstPerson) {
      eyeCamera.position.set(position.x, position.y + eyeHeight, position.z);
      const forward = Math.cos(eyePitch);
      eyeTarget.set(-Math.sin(azimuth) * forward, Math.sin(eyePitch), -Math.cos(azimuth) * forward);
      eyeCamera.lookAt(eyeTarget.add(eyeCamera.position));
    }
    tickNpcs?.(now/1000,position,chat?.id);
    for (const sync of clocks) sync();
    const viewCamera = firstPerson ? eyeCamera : camera;
    const activeCamera = chat?.id ? chat.portrait(aspect) : (quest?.update(now,azimuth,viewCamera,aspect) ?? viewCamera);
    avatar.root.visible = !firstPerson && !chat?.id;
    chat?.scan();
    sky.position.copy(activeCamera.position);
    renderer.render(scene, activeCamera);

    if (now > nextMap) {
      plotDistrict($('map'), limits, obstacles, position, firstPerson ? azimuth + Math.PI : avatar.root.rotation.y);
      $('district').textContent = districtAt(position.x, position.z);
      $('coordinates').textContent = `X ${position.x.toFixed(1)}　Y ${(-position.z).toFixed(1)}`;
      nextMap = now + 90;
    }
  }

  renderer.setAnimationLoop(frame);
  const result = await loadModels(assets, scene, obstacles, npcs, renderer);
  delete window.QUANZHOU_ASSETS;
  addPerimeter(scene,limits,obstacles);
  lightStreet(scene);
  function release(){
    keys.clear();
    if (pointer) {
      if (world.hasPointerCapture(pointer.id)) world.releasePointerCapture(pointer.id);
      pointer=null;
      world.classList.remove('is-dragging');
    }
  }
  quest=createQuest({scene,limits,obstacles,radius,position:avatar.root.position,reset,release});
  tickNpcs=createNpcMotion(npcs,limits,obstacles);
  chat=createDialogue(npcs,obstacles,avatar.root.position,quest,release);
  ready = true;
  world.dataset.instances = String(result.placed);
  if (result.errors.length) {
    $('loading-text').textContent = `部分模型载入失败：${result.errors.join('、')}。点击此提示继续。`;
    $('progress').hidden = true;
    $('loading').addEventListener('click', () => { $('loading').hidden = true; }, { once: true });
  } else {
    $('loading').hidden = true;
  }
  world.addEventListener('webglcontextlost', event => {
    event.preventDefault();
    keys.clear();
    $('loading-text').textContent = '图形上下文已断开。刷新页面可重新加载街区。';
    $('progress').hidden = true;
    $('loading').hidden = false;
  });
}

start().catch(error => {
  console.error(error);
  $('loading-text').textContent = error.message;
  $('progress').hidden = true;
});
