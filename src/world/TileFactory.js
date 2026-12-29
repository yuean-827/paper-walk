import * as THREE from 'three';
import { PALETTE, TILE_SIZE } from '../core/config.js';

// 纸艺几何工厂：所有剪纸件都是"薄挤出 2D 轮廓"，白色纸芯切边由多材质侧壁实现。
const CUT = 0.045;
const geoCache = new Map();
let LIB = null;

export function createMaterialLibrary(tex) {
  if (LIB) return LIB;
  // 纸纹贴图本身偏暖奶油（线性约 0.83/0.73/0.54），这里做反照率补偿，
  // 使每种马卡龙色真正显示为设定的颜色，而不会被贴图统一压暗。
  const compensate = new THREE.Color(1.20, 1.36, 1.82);
  const paper = (color, extra = {}) => new THREE.MeshStandardMaterial({
    color: new THREE.Color(color).multiply(compensate), map: tex.paperTexture,
    bumpMap: tex.fiberBump, bumpScale: 0.012,
    roughness: 1, metalness: 0, side: THREE.DoubleSide, ...extra,
  });
  LIB = {
    edge: new THREE.MeshStandardMaterial({ color: PALETTE.paperEdge, roughness: 1 }),
    ink: new THREE.MeshBasicMaterial({ color: PALETTE.ink, transparent: true, opacity: 0.55, side: THREE.DoubleSide, depthWrite: false }),
    glow: new THREE.MeshBasicMaterial({ color: PALETTE.lantern }),
    tops: {
      path:     paper('#ead6b0'),
      meadow:   paper('#d6d6ae'),
      hill:     paper('#e8d4ac'),
      tree:     paper('#d2d6ac'),
      house:    paper('#e6d6b2'),
      river:    paper('#9db8c4'),
      bridge:   paper('#e6d4ae'),
    },
    cream:   paper(PALETTE.cream),
    terra:   paper(PALETTE.terracotta),
    mustard: paper(PALETTE.mustard),
    sage:    paper(PALETTE.sage),
    teal:    paper(PALETTE.teal),
    slate:   paper(PALETTE.slate),
    brown:   paper('#9c6f4b'),
    roof:    paper('#c08a6f'),
  };
  return LIB;
}

function cached(key, make) {
  if (!geoCache.has(key)) geoCache.set(key, make());
  return geoCache.get(key);
}

function shapeFrom(points) {
  const s = new THREE.Shape();
  s.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) s.lineTo(points[i][0], points[i][1]);
  s.closePath();
  return s;
}

function extrude(shape, depth = CUT) {
  const g = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: false, curveSegments: 2, steps: 1 });
  g.translate(0, 0, -depth / 2);
  return g;
}

// 立于平台上的剪纸轮廓（底部为转轴），closed 时向前折平贴回书页
function standing(shape, mat, lib, depth = CUT) {
  const mesh = new THREE.Mesh(cached('ex:' + shape.uuid, () => extrude(shape, depth)), [mat, lib.edge]);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}

// 平铺在平台上的纸层（等高线/水面/路径虚线），天生贴合书页
function flatLayer(shape, mat, lib, y, depth = CUT) {
  const m = new THREE.Mesh(cached('fl:' + shape.uuid, () => extrude(shape, depth)), [mat, lib.edge]);
  m.rotation.x = -Math.PI / 2;
  m.position.y = y;
  m.castShadow = true;
  m.receiveShadow = true;
  return m;
}

function blob(w, h, seed) {
  const r = mulberry(seed);
  const pts = [];
  const N = 11;
  for (let i = 0; i < N; i++) {
    const a = (i / N) * Math.PI * 2;
    const k = 0.78 + r() * 0.34;
    pts.push([Math.cos(a) * w * 0.5 * k, Math.sin(a) * h * 0.5 * k]);
  }
  return shapeFrom(pts);
}

function mulberry(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const pine = shapeFrom([
  [0, 0], [0.09, 0], [0.09, 0.13], [0.30, 0.13], [0.10, 0.46],
  [0.27, 0.46], [0, 0.92], [-0.27, 0.46], [-0.10, 0.46],
  [-0.30, 0.13], [-0.09, 0.13], [-0.09, 0],
]);
const roundTree = shapeFrom([
  [0, 0], [0.06, 0], [0.06, 0.34], [-0.10, 0.44], [-0.30, 0.48],
  [-0.40, 0.62], [-0.34, 0.82], [-0.14, 0.94], [0, 0.98],
  [0.14, 0.94], [0.34, 0.82], [0.40, 0.62], [0.30, 0.48],
  [0.10, 0.44], [0.06, 0.34],
]);
const houseBody = shapeFrom([
  [-0.62, 0], [0.62, 0], [0.62, 0.80], [0, 1.24], [-0.62, 0.80],
]);
const roof = shapeFrom([[-0.70, 0.74], [0, 1.34], [0.70, 0.74]]);
const arch = shapeFrom([
  [-0.86, 0], [-0.86, 0.20], [-0.70, 0.34],
  [-0.42, 0.48], [0, 0.54], [0.42, 0.48], [0.70, 0.34],
  [0.86, 0.20], [0.86, 0], [0.66, 0], [0.66, 0.14],
  [0.52, 0.25], [0.30, 0.36], [0, 0.41], [-0.30, 0.36],
  [-0.52, 0.25], [-0.66, 0.14], [-0.66, 0],
]);
const tuft = shapeFrom([
  [-0.16, 0], [-0.13, 0.20], [-0.06, 0.10], [0, 0.28], [0.07, 0.11], [0.14, 0.21], [0.16, 0],
]);
const dash = shapeFrom([[-0.10, -0.022], [0.10, -0.022], [0.10, 0.022], [-0.10, 0.022]]);
const wave = shapeFrom([
  [-1.05, -0.30], [-0.62, -0.22], [-0.20, -0.31], [0.24, -0.21],
  [0.66, -0.30], [1.05, -0.22], [1.05, 0.30], [0.60, 0.23],
  [0.18, 0.32], [-0.26, 0.22], [-0.68, 0.31], [-1.05, 0.24],
]);

// 生成单块地块的装饰内容；返回 { group, hinge }，hinge 为站立纸片的总转轴
export function makeScenery(kind, seed, lib) {
  const group = new THREE.Group();
  const hinge = new THREE.Group();     // 站立纸片：closed 时 rotation.x = -PI/2
  group.add(hinge);
  const r = mulberry(seed);
  const add = (shape, mat, x, z, s = 1, depth = CUT) => {
    const m = standing(shape, mat, lib, depth);
    m.position.set(x, 0, z);
    m.scale.set(s, s, s);
    hinge.add(m);
    return m;
  };
  const layer = (shape, mat, y, s = 1) => {
    const m = flatLayer(shape, mat, lib, y);
    m.scale.set(s, s, s);
    group.add(m);
    return m;
  };

  if (kind === 'hill') {
    // 6 层等高线剪纸，由暖棕到奶油再到鼠尾草顶，层距约 0.075
    const colors = [lib.brown, lib.mustard, lib.terra, lib.cream, lib.mustard, lib.sage];
    for (let i = 0; i < 6; i++) {
      const s = 1 - i * 0.125;
      const sh = blob(1.98, 1.72, seed + i * 13);
      layer(sh, colors[i], 0.052 + i * 0.078, s);
    }
    add(pine, lib.teal, (r() - 0.5) * 0.6, -0.15, 0.55);
    for (let i = 0; i < 3; i++) add(tuft, lib.sage, (r() - 0.5) * 1.7, (r() - 0.5) * 1.6, 0.42);
  } else if (kind === 'tree') {
    const n = 2 + Math.floor(r() * 2);
    for (let i = 0; i < n; i++) {
      const p = r() < 0.65 ? pine : roundTree;
      const m = add(p, i % 2 ? lib.sage : lib.teal, (r() - 0.5) * 1.5, (r() - 0.5) * 1.4, 0.72 + r() * 0.42);
      m.rotation.y = (r() - 0.5) * 0.3;
    }
    for (let i = 0; i < 8; i++) add(tuft, i % 3 ? lib.sage : lib.mustard, (r() - 0.5) * 1.8, (r() - 0.5) * 1.8, 0.38 + r() * 0.32);
  } else if (kind === 'house') {
    const body = add(houseBody, lib.cream, 0, -0.12, 0.95);
    const rf = add(roof, lib.roof, 0, -0.10, 0.95);
    rf.position.z += 0.03;
    // 门与小窗
    const door = shapeFrom([[-0.13, 0], [0.13, 0], [0.13, 0.34], [-0.13, 0.34]]);
    const d = add(door, lib.brown, 0, -0.06, 1);
    d.position.z += 0.04;
    const win = shapeFrom([[-0.09, 0], [0.09, 0], [0.09, 0.14], [-0.09, 0.14]]);
    const w = add(win, lib.slate, -0.36, -0.06, 1);
    w.position.set(-0.36, 0.52, -0.06);
    // 栅栏
    for (let i = 0; i < 4; i++) {
      const f = shapeFrom([[-0.035, 0], [0.035, 0], [0.035, 0.26], [0, 0.31], [-0.035, 0.26]]);
      add(f, lib.cream, -0.95 + i * 0.5, 0.72, 0.9);
    }
  } else if (kind === 'bridge') {
    const a = add(arch, lib.cream, 0, 0, 1.05);
    a.rotation.x = -0.06;
    const rail = shapeFrom([
      [-0.88, 0.30], [0.88, 0.30], [0.88, 0.36], [0.60, 0.40],
      [0.24, 0.47], [0, 0.50], [-0.24, 0.47], [-0.60, 0.40], [-0.88, 0.36],
    ]);
    add(rail, lib.mustard, 0, 0.10, 1.0);
    layer(wave, lib.slate, 0.042, 1.0);
  } else if (kind === 'river') {
    layer(wave, lib.slate, 0.045, 1.12);
    for (let i = 0; i < 5; i++) {
      const d = flatLayer(dash, lib.cream, lib, 0.085);
      d.position.set((r() - 0.5) * 1.4, 0.085, (r() - 0.5) * 1.1);
      d.scale.set(0.7, 1, 1);
      group.add(d);
    }
    for (let i = 0; i < 2; i++) add(tuft, lib.sage, (r() - 0.5) * 1.8, (r() - 0.5) * 1.6, 0.55);
  } else if (kind === 'path') {
    for (let i = 0; i < 8; i++) {
      const d = flatLayer(dash, lib.ink, lib, 0.052);
      d.position.set((r() - 0.5) * 0.35, 0.052, -0.95 + i * 0.27);
      d.scale.set(0.6, 1, 1);
      group.add(d);
    }
    for (let i = 0; i < 6; i++) add(tuft, i % 3 ? lib.sage : lib.mustard, (r() - 0.5) * 1.9, (r() - 0.5) * 1.8, 0.34 + r() * 0.3);
  } else { // meadow
    for (let i = 0; i < 12; i++) {
      add(tuft, i % 4 ? lib.sage : lib.mustard, (r() - 0.5) * 1.9, (r() - 0.5) * 1.9, 0.3 + r() * 0.45);
    }
  }
  return { group, hinge };
}

// 地块水平纸板：模切纸轮廓（圆角 + 极轻波浪边），侧壁为白色纸芯切边
export function makeGround(kind, lib) {
  const top = lib.tops[kind] || lib.tops.meadow;
  const geo = cached('ground', () => {
    const h = TILE_SIZE * 0.475;
    const r = 0.20;
    const s = new THREE.Shape();
    s.moveTo(-h + r, -h);
    s.lineTo(h - r, -h);
    s.quadraticCurveTo(h, -h, h, -h + r);
    s.quadraticCurveTo(h + 0.035, -0.10, h, 0.12);
    s.quadraticCurveTo(h + 0.03, h - r, h, h - r);
    s.quadraticCurveTo(h, h, h - r, h);
    s.quadraticCurveTo(0.10, h - 0.03, -0.12, h);
    s.lineTo(-h + r, h);
    s.quadraticCurveTo(-h, h, -h, h - r);
    s.quadraticCurveTo(-h - 0.03, 0.10, -h, -0.12);
    s.lineTo(-h, -h + r);
    s.quadraticCurveTo(-h, -h, -h + r, -h);
    const g = new THREE.ExtrudeGeometry(s, { depth: 0.075, bevelEnabled: false, curveSegments: 5, steps: 1 });
    g.translate(0, 0, -0.0375);
    g.rotateX(-Math.PI / 2);
    return g;
  });
  const mesh = new THREE.Mesh(geo, [top, lib.edge]);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}

// 折叠支撑纸带（可见折痕与转轴）
export function makeRiser(L, lib) {
  const geo = cached('riser:' + L.toFixed(3), () => new THREE.BoxGeometry(TILE_SIZE * 0.76, 0.038, L));
  const m = new THREE.Mesh(geo, [lib.edge, lib.edge, lib.cream, lib.cream, lib.edge, lib.edge]);
  m.castShadow = true;
  m.receiveShadow = true;
  return m;
}

export function makeHingeBar(lib) {
  const geo = cached('hingebar', () => new THREE.BoxGeometry(TILE_SIZE * 0.78, 0.055, 0.075));
  const m = new THREE.Mesh(geo, lib.mustard);
  m.castShadow = true;
  return m;
}

export function disposeFactoryCache() {
  for (const g of geoCache.values()) g.dispose();
  geoCache.clear();
}
