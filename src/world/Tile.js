import * as THREE from 'three';
import { TILE_SIZE } from '../core/config.js';
import { makeGround, makeRiser, makeHingeBar, makeScenery } from './TileFactory.js';

export const RISER_LEN = 1.18;
export const FOLD_ANGLE = 42 * Math.PI / 180;   // 基准展开角
export const PLATFORM_Z_OFFSET = TILE_SIZE / 2 - RISER_LEN * Math.cos(FOLD_ANGLE); // 平台中心相对格心的固定 z 偏移
const TO_HINGE = TILE_SIZE / 2 - PLATFORM_Z_OFFSET; // 铰点到平台中心的水平距离
export const PLATFORM_HEIGHT = TO_HINGE * Math.tan(FOLD_ANGLE); // 基准抬升高度 ≈0.79

const SPRING_K = 50;      // 刚度
const SPRING_C = 7.8;     // 阻尼（ζ≈0.55，过冲约 12%，2–3 次轻晃）
const MAX_DT = 1 / 30;

// 一块"带折叠转轴的纸制地块"：
// root(书页后缘铰链) → hinge(支撑纸带抬升) → platform(反向旋转保持水平) → 地面纸板 + 剪纸装饰
// 每块的展开角由 WFC 的 height 决定：山丘折得更高、水面折得更低，形成真正的纸艺地形起伏。
export class Tile {
  constructor(scene, gx, gz, kind, seed, lib, audio, height = 0.3) {
    this.gx = gx; this.gz = gz; this.kind = kind;
    this.f = 0; this.v = 0; this.target = 1; this.settled = false;
    this.dead = false; this.audio = audio;
    this.angle = THREE.MathUtils.clamp(FOLD_ANGLE * (0.8 + height * 0.7), 0.42, 0.95);

    const wx = gx * TILE_SIZE;
    const wz = gz * TILE_SIZE;

    this.root = new THREE.Group();
    this.root.position.set(wx, 0, wz + TILE_SIZE / 2);
    scene.add(this.root);

    this.hinge = new THREE.Group();
    this.root.add(this.hinge);

    this.riser = makeRiser(RISER_LEN, lib);
    this.hinge.add(this.riser);

    // 转轴条：始终留在书页上，明确"折叠转轴"的存在
    const bar = makeHingeBar(lib);
    this.root.add(bar);

    this.platform = new THREE.Group();
    this.hinge.add(this.platform);

    this.platform.add(makeGround(kind, lib));
    const scenery = makeScenery(kind, seed, lib);
    this.platform.add(scenery.group);
    this.sceneryHinge = scenery.hinge;

    this.apply(0);
    this.audio?.flutter(0.85 + Math.random() * 0.3, kind);
  }

  apply(f) {
    const theta = this.angle * f;
    this.hinge.rotation.x = theta;
    this.platform.rotation.x = -theta;         // 平行抬升：地面纸板始终水平
    const d = TO_HINGE / Math.max(0.35, Math.cos(theta));
    this.platform.position.z = -d;
    this.riser.scale.z = d / RISER_LEN;
    this.riser.position.z = -d / 2;
    const c = Math.max(0, Math.min(1, f));
    this.sceneryHinge.rotation.x = -(1 - c) * Math.PI / 2; // 站立纸片由平躺折起
  }

  // 旅行者走过之后：折平贴回书页
  foldDown() {
    if (this.target === 0) return;
    this.target = 0;
    this.settled = false;
    this.audio?.flutter(0.6 + Math.random() * 0.25, this.kind);
  }

  update(dt) {
    const h = Math.min(dt, MAX_DT);
    if (!this.settled) {
      // 欠阻尼弹簧：过冲 → 回弹 → 轻晃 → 停稳
      this.v += ((this.target - this.f) * SPRING_K - this.v * SPRING_C) * h;
      this.f += this.v * h;
      if (this.f < -0.16) { this.f = -0.16; this.v = Math.max(0, this.v); }
      if (this.f > 1.26) { this.f = 1.26; this.v = Math.min(0, this.v); }
      if (Math.abs(this.target - this.f) < 0.0012 && Math.abs(this.v) < 0.005) {
        this.f = this.target; this.v = 0; this.settled = true;
      }
      this.apply(this.f);
    }
  }

  get height() { return Math.max(0, TO_HINGE * Math.tan(this.angle * this.f)); }

  dispose(scene) {
    if (this.dead) return;
    this.dead = true;
    scene.remove(this.root);
    // 几何与材质由工厂共享缓存管理，此处仅断开场景引用
  }
}
