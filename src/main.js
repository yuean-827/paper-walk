import * as THREE from 'three';
import { CAMERA, VIEW_RADIUS, WALK_SPEED, MAX_PIXEL_RATIO, TILE_SIZE } from './core/config.js';
import { createWFC, TILES as WFC_TILES } from './core/wfc.js';
import { createPaperAudio } from './core/audio.js';
import { createPaperTextures } from './core/textures.js';
import { createLighting } from './render/lighting.js';
import { createTiltShift } from './render/tiltshift.js';
import { createInput } from './controls/Input.js';
import { createBookPage } from './world/BookPage.js';
import { createMaterialLibrary } from './world/TileFactory.js';
import { Tile, PLATFORM_HEIGHT } from './world/Tile.js';
import { createTraveler } from './world/Traveler.js';
import { createAvatar } from './npc/Avatar.js';
import { createChat } from './npc/Chat.js';

const canvas = document.getElementById('scene');
const hintEl = document.getElementById('hint');
const loadingEl = document.getElementById('loading');
const statsEl = document.getElementById('stats');

const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, MAX_PIXEL_RATIO));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.44;

const scene = new THREE.Scene();
scene.background = new THREE.Color('#6b5540');
scene.fog = new THREE.Fog('#6b5540', 30, 60);

const camera = new THREE.PerspectiveCamera(CAMERA.fov, window.innerWidth / window.innerHeight, 0.1, 160);
camera.position.set(0, CAMERA.height, CAMERA.back);

const tex = createPaperTextures();
const lib = createMaterialLibrary(tex);
const audio = createPaperAudio();
const wfc = createWFC({ seed: 20261229 });
const lights = createLighting(scene);
const book = createBookPage(scene, tex);
const traveler = createTraveler(scene);
const tilt = createTiltShift(renderer, scene, camera, { scale: 0.85 });
const input = createInput(canvas, camera, { planeY: PLATFORM_HEIGHT + 0.045 });

// ---- 纸艺剪纸数字人「小伴」：可实时面部驱动 + 互动聊天 ----
const avatarCanvas = document.createElement('canvas');
avatarCanvas.id = 'pw-avatar-canvas';
const avatar = createAvatar(avatarCanvas);
const chat = createChat({
  avatar,
  onGesture: () => {
    audio.unlock();
    hintEl.classList.add('dim');
    audio.flutter(0.35, 'path');
  },
});
avatar.resize();
const qs = new URLSearchParams(location.search);
if (qs.has('chat')) chat.open();
if (qs.has('stats')) statsEl?.classList.add('on');
if (qs.has('clean')) {
  // 无 UI 交付截图（供盲评并排对比）
  hintEl.style.display = 'none';
  statsEl?.classList.remove('on');
  const chatRoot = document.getElementById('pw-chat');
  if (chatRoot) chatRoot.style.display = 'none';
}

// 把同一张实时驱动的头像作为纸片立牌放进立体书世界（点它即可聊天）
const standeeTex = new THREE.CanvasTexture(avatarCanvas);
standeeTex.colorSpace = THREE.SRGBColorSpace;
const standee = new THREE.Group();
const standeeCard = new THREE.Mesh(
  new THREE.PlaneGeometry(1.30, 1.74),
  new THREE.MeshStandardMaterial({ color: '#fbf3e4', roughness: 1, side: THREE.DoubleSide })
);
standeeCard.castShadow = true;
standee.add(standeeCard);
const standeeFace = new THREE.Mesh(
  new THREE.PlaneGeometry(1.20, 1.62),
  new THREE.MeshBasicMaterial({ map: standeeTex, transparent: true, side: THREE.DoubleSide, depthWrite: false })
);
standeeFace.position.z = 0.012;
standee.add(standeeFace);
const standeeFoot = new THREE.Mesh(
  new THREE.BoxGeometry(0.72, 0.045, 0.34),
  new THREE.MeshStandardMaterial({ color: '#fbf3e4', roughness: 1 })
);
standeeFoot.position.y = -0.89;
standeeFoot.castShadow = true;
standee.add(standeeFoot);
const STANDEE_POS = new THREE.Vector3(-TILE_SIZE * 1.15, PLATFORM_HEIGHT + 0.92, -TILE_SIZE * 1.6);
standee.position.copy(STANDEE_POS);
scene.add(standee);

const tiles = new Map();          // "gx,gz" -> Tile
const pending = [];               // 待展开队列（分帧创建，避免卡顿与音效堆叠）
const pendingSet = new Set();
const key = (x, y) => `${x},${y}`;
let cx = 0, cz = 0, frames = 0, startTime = performance.now();
let clickTarget = null;
const dir = new THREE.Vector2(0, -1);
const camTarget = new THREE.Vector3(0, 0, 0);
let travelerY = PLATFORM_HEIGHT + 0.045;

function kindOf(id) {
  const s = String(id || '');
  for (const k of ['path', 'river', 'bridge', 'hill', 'tree', 'house', 'meadow']) {
    if (s.startsWith(k)) return k;
  }
  return 'meadow';
}

const DECOR_BIAS = ['hill', 'tree', 'house', 'meadow', 'meadow', 'hill', 'tree'];

function collapseAt(gx, gz) {
  // 旅行者脚下与正前方保持一条连贯的南北小径（WFC 会保证边缘标签匹配）
  if (gx === cx && gz <= cz + 2) {
    try { return wfc.setCollapsed(gx, gz, 'path-NS'); } catch { /* 回退到普通坍缩 */ }
  }
  // 其余格子带一点装饰偏置，使山丘/纸树/小屋有节奏地出现，而不是整片小径
  if (Math.random() < 0.46) {
    const pick = DECOR_BIAS[Math.floor(Math.random() * DECOR_BIAS.length)];
    try { return wfc.setCollapsed(gx, gz, pick); } catch { /* 回退到普通坍缩 */ }
  }
  try { return wfc.collapse(gx, gz); } catch { return 'meadow'; }
}

const HEIGHT_OF = new Map(WFC_TILES.map((t) => [t.id, t.height ?? 0.3]));

function createTile(gx, gz, withSound) {
  const id = collapseAt(gx, gz);
  const kind = kindOf(id);
  const seed = (gx * 73856093) ^ (gz * 19349663) ^ 0x9e3779b9;
  const t = new Tile(scene, gx, gz, kind, (seed >>> 0) % 100000, lib,
    withSound ? audio : null, HEIGHT_OF.get(String(id)) ?? 0.3);
  tiles.set(key(gx, gz), t);
}

function refreshWindow() {
  const R = VIEW_RADIUS;
  for (let x = cx - R; x <= cx + R; x++) {
    for (let z = cz - R; z <= cz + R; z++) {
      const k = key(x, z);
      if (!tiles.has(k) && !pendingSet.has(k)) {
        pending.push({ gx: x, gz: z });
        pendingSet.add(k);
      }
    }
  }
  // 前方优先展开
  pending.sort((a, b) => {
    const da = Math.hypot(a.gx - cx, a.gz - cz) - (cz - a.gz) * 0.35;
    const db = Math.hypot(b.gx - cx, b.gz - cz) - (cz - b.gz) * 0.35;
    return da - db;
  });
  for (const [k, t] of tiles) {
    const [x, z] = k.split(',').map(Number);
    if (Math.abs(x - cx) > R || Math.abs(z - cz) > R) {
      t.dispose(scene);
      tiles.delete(k);
    } else if (z > cz + 2) {
      t.foldDown();   // 身后的地块重新折平，贴回书页
    }
  }
}

function stepQueue() {
  const elapsed = (performance.now() - startTime) / 1000;
  let budget = 4;
  while (budget-- > 0 && pending.length) {
    const { gx, gz } = pending.shift();
    pendingSet.delete(key(gx, gz));
    if (Math.abs(gx - cx) > VIEW_RADIUS || Math.abs(gz - cz) > VIEW_RADIUS) continue;
    const d = Math.hypot(gx - cx, gz - cz);
    createTile(gx, gz, d <= 2.2 || elapsed > 1.1);
  }
}

input.on('gesture', () => {
  audio.unlock();
  hintEl.classList.add('dim');
  loadingEl.classList.add('done');
});
input.on('target', (p) => {
  // 点到书页里的数字人立牌 → 打开聊天；否则走向点击处
  if (Math.hypot(p.x - STANDEE_POS.x, p.z - STANDEE_POS.z) < 1.5) {
    chat.open();
    clickTarget = null;
  } else {
    clickTarget = p;
  }
});
input.on('toggle', (what) => {
  if (what === 'stats') statsEl?.classList.toggle('on');
  if (what === 'tilt') tilt.enabled = !tilt.enabled;
  if (what === 'mute') audio.setMuted(!audio.muted);
});

window.addEventListener('resize', () => {
  const w = window.innerWidth, h = window.innerHeight;
  renderer.setSize(w, h);
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
  tilt.setSize(w, h, renderer.getPixelRatio());
});

// 帧统计（用于性能核验与回退判断）
const perf = { fps: 60, ms: 16.7, worst: 16.7, tiles: 0, calls: 0 };
window.__paperWalkStats = perf;
window.__paperWalk = {
  get position() { return { x: traveler.position.x, y: travelerY, z: traveler.position.z }; },
  get tiles() { return tiles.size; },
  get tileStates() {
    const out = {};
    for (const [k, t] of tiles) out[k] = { kind: t.kind, f: +t.f.toFixed(3), target: t.target, height: +t.height.toFixed(3) };
    return out;
  },
  chat, avatar, tilt, audio,
};
let statAcc = 0, statFrames = 0;

const clock = new THREE.Clock();
let lastFrameMs = performance.now();
function loop() {
  requestAnimationFrame(loop);
  const now = performance.now();
  const frameMs = now - lastFrameMs;   // 真实帧间隔（不受 dt 上限钳制影响）
  lastFrameMs = now;
  const dt = Math.min(clock.getDelta(), 0.05);
  frames++;

  // ---- 行走 ----
  const axis = input.axis();
  let speed = 0;
  if (axis.lengthSq() > 0) {
    clickTarget = null;
    dir.copy(axis).normalize();
    speed = WALK_SPEED;
  } else if (clickTarget) {
    const dx = clickTarget.x - traveler.position.x;
    const dz = clickTarget.z - traveler.position.z;
    const d = Math.hypot(dx, dz);
    if (d < 0.14) clickTarget = null;
    else { dir.set(dx / d, dz / d); speed = Math.min(WALK_SPEED, d * 3.0); }
  }
  const p = traveler.position;
  p.x += dir.x * speed * dt;
  p.z += dir.y * speed * dt;

  cx = Math.round(p.x / TILE_SIZE);
  cz = Math.round(p.z / TILE_SIZE);

  if (frames % 6 === 1) refreshWindow();
  stepQueue();

  // 站在当前地块上：随地块抬升/折平自然升降
  const here = tiles.get(key(cx, cz));
  const wantY = (here ? here.height : 0) + 0.045;
  travelerY += (wantY - travelerY) * (1 - Math.exp(-11 * dt));
  traveler.setPosition(p.x, travelerY, p.z);
  traveler.update(dt, speed, dir);

  for (const t of tiles.values()) t.update(dt);

  // ---- 镜头平滑跟随 ----
  const k = 1 - Math.exp(-4.4 * dt);
  camTarget.x += (p.x - camTarget.x) * k;
  camTarget.z += (p.z - camTarget.z) * k;
  camera.position.set(camTarget.x, CAMERA.height, camTarget.z + CAMERA.back);
  camera.lookAt(camTarget.x, 0.55, camTarget.z - CAMERA.lookAhead);

  lights.update(p.x, travelerY, p.z);
  book.update(p.x, p.z);

  // 实时面部驱动：视线随行走方向、聊天状态改变表情与歪头
  avatar.drive({
    gazeX: THREE.MathUtils.clamp(dir.x * 0.55, -1, 1),
    gazeY: THREE.MathUtils.clamp(-dir.y * 0.28 - 0.08, -1, 1),
    smile: chat.isOpen ? 0.72 : 0.38,
    brow: chat.isOpen ? 0.18 : 0,
    headTilt: Math.sin(now * 0.00042) * 0.07,
    happy: chat.isOpen ? 0.6 : 0.22,
  });
  avatar.update(dt);
  standeeTex.needsUpdate = true;
  standee.position.set(STANDEE_POS.x, STANDEE_POS.y, STANDEE_POS.z);
  standee.rotation.y = Math.sin(now * 0.0006) * 0.05;

  tilt.render(now * 0.001);

  // ---- 统计 ----
  statAcc += frameMs; statFrames++;
  perf.worst = Math.max(perf.worst * 0.995, frameMs);
  if (statAcc > 400) {
    perf.ms = statAcc / statFrames;
    perf.fps = 1000 / perf.ms;
    perf.tiles = tiles.size;
    perf.calls = renderer.info.render.calls;
    statAcc = 0; statFrames = 0;
    if (statsEl?.classList.contains('on')) {
      statsEl.textContent =
        `fps      ${perf.fps.toFixed(1)}\n` +
        `frame    ${perf.ms.toFixed(2)} ms\n` +
        `worst    ${perf.worst.toFixed(2)} ms\n` +
        `tiles    ${perf.tiles}\n` +
        `calls    ${perf.calls}\n` +
        `tilt     ${tilt.enabled ? 'on' : 'off'}\n` +
        `muted    ${audio.muted}`;
    }
  }
}

loadingEl.classList.add('done');
loop();
