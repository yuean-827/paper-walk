import * as THREE from 'three';

/**
 * 纸艺剪纸风数字人半身像（正交相机 / 分层卡纸 / 全参数化面部驱动）
 * 只在传入的 canvas 上绘制，帧更新由外部统一调用 update(dt)。
 */

const PALETTE = {
  cream: '#FBE7D6',        // 脸 / 脖子
  creamLight: '#FDF1E2',   // 衬衫 / 领子
  creamShade: '#F3D8C3',  // 脸部柔和阴影
  peach: '#F0BFB2',       // 腮红
  rose: '#C9857C',        // 嘴
  roseDeep: '#A96560',
  hair: '#BB9A80',        // 主流发型（奶油棕）
  hairLight: '#CBA98E',
  hairDark: '#A5826C',
  hairShadow: '#9B7B66',
  line: '#8B6A56',        // 眉 / 睫毛
  mint: '#BADBC9',        // 开衫薄荷绿
  mintDark: '#A5CCB8',
  ivory: '#F8F0DE',       // 衬衫
  lilac: '#CDBBE2',       // 蝴蝶结灰紫
  lilacLight: '#DCCDEB',
  butter: '#F0D89B',      // 小纸花 / 纽扣
  butterDeep: '#E5C77F',
  leaf: '#A9CFB4',
  amber: '#C89A59',       // 虹膜
  amberDark: '#A27842',
  pupil: '#5A4235',
  white: '#FFFCF4',       // 纸芯切边 / 眼白
};

const VIEW_H = 10.6;      // 世界可视高度；角色约占 78%
const HEAD_PIVOT_Y = -1.0; // 转头 / 歪头支点（颈部）

/* ---------------- 基础形状工具 ---------------- */

function ellipse(cx, cy, rx, ry) {
  const s = new THREE.Shape();
  s.absellipse(cx, cy, rx, ry, 0, Math.PI * 2, false, 0);
  return s;
}

function eyeShape(cx, cy, w, h) {
  const s = new THREE.Shape();
  s.moveTo(cx - w / 2, cy);
  s.bezierCurveTo(cx - w * 0.34, cy + h * 0.66, cx + w * 0.34, cy + h * 0.66, cx + w / 2, cy);
  s.bezierCurveTo(cx + w * 0.30, cy - h * 0.50, cx - w * 0.30, cy - h * 0.50, cx - w / 2, cy);
  return s;
}

function petal(cx, cy, r) {
  const s = new THREE.Shape();
  s.moveTo(cx, cy);
  s.bezierCurveTo(cx - r, cy + r * 0.35, cx - r * 0.72, cy + r * 1.5, cx, cy + r * 1.55);
  s.bezierCurveTo(cx + r * 0.72, cy + r * 1.5, cx + r, cy + r * 0.35, cx, cy);
  return s;
}

function bbox(shape) {
  const pts = shape.getPoints(20);
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  for (const p of pts) {
    if (p.x < x0) x0 = p.x;
    if (p.y < y0) y0 = p.y;
    if (p.x > x1) x1 = p.x;
    if (p.y > y1) y1 = p.y;
  }
  return { cx: (x0 + x1) / 2, cy: (y0 + y1) / 2, w: x1 - x0, h: y1 - y0 };
}

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

/* ---------------- 主入口 ---------------- */

export function createAvatar(canvas) {
  const renderer = new THREE.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: true,
    powerPreference: 'low-power',
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setClearColor(0x000000, 0);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.NoToneMapping;

  const scene = new THREE.Scene();
  scene.background = null;

  const camera = new THREE.OrthographicCamera(-4, 4, VIEW_H / 2, -VIEW_H / 2, 0.1, 100);
  camera.position.set(0, -0.5, 24);
  camera.lookAt(0, -0.5, 0);

  // 柔和均匀的光线：强环境光 + 左右对称柔光，无金属高光、无发光
  scene.add(new THREE.AmbientLight(0xffffff, 2.2));
  const keyL = new THREE.DirectionalLight(0xfff4e8, 0.75);
  keyL.position.set(-7, 6, 12);
  const keyR = new THREE.DirectionalLight(0xf0f6ff, 0.62);
  keyR.position.set(7, 5, 12);
  scene.add(keyL, keyR);

  /* ---- 纸纤维噪声：极淡， multiplies 到面材质上 ---- */
  const fiber = (() => {
    const c = document.createElement('canvas');
    c.width = c.height = 256;
    const g = c.getContext('2d');
    g.fillStyle = '#ffffff';
    g.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 1900; i++) {
      const x = Math.random() * 256, y = Math.random() * 256, l = 4 + Math.random() * 26;
      g.strokeStyle = `rgba(126,108,88,${0.020 + Math.random() * 0.045})`;
      g.lineWidth = 0.5 + Math.random() * 1.1;
      g.beginPath();
      g.moveTo(x, y);
      g.lineTo(x + l, y + (Math.random() - 0.5) * 2.8);
      g.stroke();
    }
    for (let i = 0; i < 4200; i++) {
      g.fillStyle = `rgba(140,122,102,${0.014 + Math.random() * 0.045})`;
      g.fillRect(Math.random() * 256, Math.random() * 256, 1, 1);
    }
    const t = new THREE.CanvasTexture(c);
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(0.36, 0.36);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  })();

  const matCache = new Map();
  const owned = { geometries: new Set(), materials: new Set() };
  const trackGeo = (g) => { owned.geometries.add(g); return g; };
  const trackMat = (m) => { owned.materials.add(m); return m; };

  function faceMat(color) {
    if (!matCache.has(color)) {
      const m = trackMat(new THREE.MeshStandardMaterial({
        color, roughness: 1, metalness: 0, side: THREE.DoubleSide, map: fiber,
      }));
      matCache.set(color, m);
    }
    return matCache.get(color);
  }

  const edgeMat = trackMat(new THREE.MeshStandardMaterial({
    color: PALETTE.white, roughness: 1, metalness: 0, side: THREE.DoubleSide,
  }));
  const rimMat = trackMat(new THREE.MeshBasicMaterial({ color: PALETTE.white, side: THREE.DoubleSide }));
  // 多层半透明轮廓叠加成柔焦薄纸投影（左上 45° 受光，无硬边）
  const shadowMats = [0.055, 0.042, 0.030, 0.018].map((o) => trackMat(new THREE.MeshBasicMaterial({
    color: '#6B5744', transparent: true, opacity: o,
    side: THREE.DoubleSide, depthWrite: false,
  })));

  /**
   * 生成一片剪纸：白色纸芯放大底片（清晰切边）+ 可选薄纸投影 + ExtrudeGeometry 主体
   * 材质数组 [面材质, 白色纸芯边材质]
   */
  function piece(parent, shape, color, z, opts = {}) {
    const g = new THREE.Group();
    g.position.z = z;
    parent.add(g);
    const b = bbox(shape);
    const size = Math.max(b.w, b.h, 0.14);

    let shadow = null;
    if (opts.shadow) {
      const sg = trackGeo(new THREE.ShapeGeometry(shape, 16));
      shadowMats.forEach((m, i) => {
        const ss = 1.004 + i * 0.006;
        const sm = new THREE.Mesh(sg, m);
        sm.scale.set(ss, ss, 1);
        sm.position.set(b.cx * (1 - ss) + 0.045 + i * 0.035,
          b.cy * (1 - ss) - 0.055 - i * 0.035, -0.075 - i * 0.001);
        g.add(sm);
      });
      shadow = g;
    }

    if (opts.rim !== 0) {
      // 白芯切边：受光侧（左上）较厚、背光侧较薄，不是等粗矢量描边
      const s = 1 + (2 * (opts.rim ?? 0.052)) / size;
      const bm = new THREE.Mesh(trackGeo(new THREE.ShapeGeometry(shape, 16)), rimMat);
      bm.scale.set(s, s, 1);
      bm.position.set(b.cx * (1 - s) - 0.018, b.cy * (1 - s) + 0.022, -0.03);
      g.add(bm);
      const dark = new THREE.Mesh(trackGeo(new THREE.ShapeGeometry(shape, 16)),
        trackMat(new THREE.MeshBasicMaterial({ color: '#E0D0B6', transparent: true, opacity: 0.5, side: THREE.DoubleSide, depthWrite: false })));
      dark.scale.set(s * 0.995, s * 0.995, 1);
      dark.position.set(b.cx * (1 - s * 0.995) + 0.012, b.cy * (1 - s * 0.995) - 0.014, -0.028);
      g.add(dark);
    }

    let mat = faceMat(color);
    if (opts.alpha != null && opts.alpha < 1) {
      mat = trackMat(new THREE.MeshStandardMaterial({
        color, roughness: 1, metalness: 0, side: THREE.DoubleSide, map: fiber,
        transparent: true, opacity: opts.alpha, depthWrite: false,
      }));
    }
    const geo = trackGeo(new THREE.ExtrudeGeometry(shape, {
      depth: opts.depth ?? 0.035, bevelEnabled: false, steps: 1,
      curveSegments: opts.segments ?? 16,
    }));
    const mesh = new THREE.Mesh(geo, [mat, edgeMat]);
    g.add(mesh);
    return { group: g, mesh, mat, shadow };
  }

  /* ---------------- 层级装配 ---------------- */

  const root = new THREE.Group();
  scene.add(root);
  const head = new THREE.Group();               // 头部支点（转头/歪头）
  head.position.set(0, HEAD_PIVOT_Y, 0);
  root.add(head);
  const headContent = new THREE.Group();        // 形状仍使用全局绝对坐标
  headContent.position.set(0, -HEAD_PIVOT_Y, 0);
  head.add(headContent);

  // ---- 肩部 / 上身（薄荷开衫，圆肩纸片）----
  const shoulders = new THREE.Shape();
  shoulders.moveTo(-2.95, -4.62);
  shoulders.bezierCurveTo(-2.98, -3.35, -2.55, -2.28, -1.72, -1.82);
  shoulders.bezierCurveTo(-1.05, -1.46, -0.55, -1.38, 0, -1.38);
  shoulders.bezierCurveTo(0.55, -1.38, 1.05, -1.46, 1.72, -1.82);
  shoulders.bezierCurveTo(2.55, -2.28, 2.98, -3.35, 2.95, -4.62);
  shoulders.closePath();
  piece(root, shoulders, PALETTE.mint, -1.40, { shadow: true, depth: 0.05 });

  // 开衫两侧的折痕（极淡）
  for (const sx of [-1, 1]) {
    const crease = new THREE.Shape();
    crease.moveTo(sx * 2.18, -2.02);
    crease.quadraticCurveTo(sx * 2.02, -3.20, sx * 2.25, -4.55);
    crease.quadraticCurveTo(sx * 2.10, -3.18, sx * 2.10, -2.02);
    crease.closePath();
    piece(root, crease, PALETTE.mintDark, -1.32, { rim: 0, alpha: 0.35, depth: 0.02 });
  }

  // ---- 衬衫（奶油色，居中）----
  const blouse = new THREE.Shape();
  blouse.moveTo(-1.42, -4.62);
  blouse.bezierCurveTo(-1.48, -3.05, -1.22, -2.00, -0.62, -1.55);
  blouse.lineTo(0.62, -1.55);
  blouse.bezierCurveTo(1.22, -2.00, 1.48, -3.05, 1.42, -4.62);
  blouse.closePath();
  piece(root, blouse, PALETTE.ivory, -1.22, { depth: 0.04 });

  // 纽扣
  for (const by of [-2.86, -3.56, -4.26]) {
    piece(root, ellipse(0, by, 0.115, 0.115), PALETTE.butter, -1.12, { rim: 0.026, depth: 0.025 });
  }

  // ---- 衣领（两片圆润纸片）----
  for (const sx of [-1, 1]) {
    const collar = new THREE.Shape();
    collar.moveTo(sx * 0.10, -1.32);
    collar.bezierCurveTo(sx * 0.48, -1.30, sx * 1.10, -1.54, sx * 1.30, -1.94);
    collar.bezierCurveTo(sx * 1.42, -2.24, sx * 1.16, -2.42, sx * 0.92, -2.34);
    collar.bezierCurveTo(sx * 0.66, -2.26, sx * 0.52, -2.00, sx * 0.36, -1.86);
    collar.bezierCurveTo(sx * 0.22, -1.72, sx * 0.12, -1.52, sx * 0.10, -1.32);
    collar.closePath();
    piece(root, collar, PALETTE.creamLight, -1.02, { shadow: true, depth: 0.04 });
  }

  // ---- 蝴蝶结（灰紫，两片飘带 + 结）----
  const bowKnot = ellipse(0, -2.28, 0.26, 0.24);
  for (const sx of [-1, 1]) {
    const tail = new THREE.Shape();
    tail.moveTo(sx * 0.10, -2.36);
    tail.bezierCurveTo(sx * 0.55, -2.48, sx * 0.80, -2.94, sx * 0.74, -3.52);
    tail.bezierCurveTo(sx * 0.68, -3.66, sx * 0.42, -3.60, sx * 0.36, -3.42);
    tail.bezierCurveTo(sx * 0.24, -3.02, sx * 0.12, -2.62, sx * 0.10, -2.36);
    tail.closePath();
    piece(root, tail, PALETTE.lilac, -0.90, { shadow: true, depth: 0.035 });
    const plaid = ellipse(sx * 0.55, -3.02, 0.15, 0.19);
    piece(root, plaid, PALETTE.lilacLight, -0.86, { rim: 0, alpha: 0.55, depth: 0.02 });
  }
  piece(root, bowKnot, PALETTE.lilac, -0.78, { depth: 0.045 });

  // 手工感细节：开衫竖向针织压纹、领口虚线针脚、领巾格纹
  // 不规则手工压纹：间距、长度、倾斜都带抖动，避免等频网格感
  const jitter = (() => { let s = 20261229; return () => ((s = (Math.imul(s, 1664525) + 1013904223) >>> 0) / 4294967296); })();
  for (const sx of [-1, 1]) {
    for (let i = 0; i < 6; i++) {
      const x = sx * (1.60 + i * 0.225 + (jitter() - 0.5) * 0.09);
      const y0 = -2.20 - jitter() * 0.22;
      const y1 = -4.30 - jitter() * 0.24;
      const lean = (jitter() - 0.5) * 0.055;
      const line = new THREE.Shape();
      line.moveTo(x - 0.010 + lean, y0);
      line.lineTo(x + 0.010 + lean, y0);
      line.lineTo(x + 0.010 - lean, y1);
      line.lineTo(x - 0.010 - lean, y1);
      line.closePath();
      piece(root, line, PALETTE.mintDark, -1.30, { rim: 0, alpha: 0.16 + jitter() * 0.14, depth: 0.012 });
    }
    // 领口针脚：不等距、略有角度
    for (let i = 0; i < 7; i++) {
      const t = (i + jitter() * 0.55) / 7.6;
      const x = sx * (0.30 + t * 0.86);
      const y = -1.48 - t * 0.66;
      const d = ellipse(x, y, 0.024 + jitter() * 0.014, 0.010);
      piece(root, d, PALETTE.hairDark, -0.96, { rim: 0, alpha: 0.38 + jitter() * 0.22, depth: 0.012 });
    }
    // 领巾格纹：两三条不等距横带
    for (let i = 0; i < 3; i++) {
      const y = -2.58 - i * 0.27 - jitter() * 0.06;
      const band = new THREE.Shape();
      band.moveTo(sx * 0.26, y);
      band.lineTo(sx * (0.66 + jitter() * 0.08), y);
      band.lineTo(sx * (0.66 + jitter() * 0.08), y + 0.022);
      band.lineTo(sx * 0.26, y + 0.022);
      band.closePath();
      piece(root, band, PALETTE.lilacLight, -0.84, { rim: 0, alpha: 0.55 + jitter() * 0.2, depth: 0.012 });
    }
  }
  // ---- 脖子 ----
  const neck = new THREE.Shape();
  neck.moveTo(-0.62, -2.02);
  neck.bezierCurveTo(-0.58, -1.30, -0.56, -0.98, -0.52, -0.72);
  neck.lineTo(0.52, -0.72);
  neck.bezierCurveTo(0.56, -0.98, 0.58, -1.30, 0.62, -2.02);
  neck.closePath();
  piece(root, neck, PALETTE.cream, -0.76, { depth: 0.035 });

  // ---- 后层头发（大纸片 + 稍深色背层，做分层卡纸）----
  const hairBack = new THREE.Shape();
  hairBack.moveTo(0, 3.62);
  hairBack.bezierCurveTo(-1.30, 3.60, -2.20, 3.02, -2.46, 1.86);
  hairBack.bezierCurveTo(-2.68, 0.62, -2.60, -0.72, -2.72, -1.72);
  hairBack.bezierCurveTo(-2.82, -2.36, -2.42, -2.78, -2.60, -2.92);
  hairBack.bezierCurveTo(-2.22, -2.72, -2.10, -2.42, -1.94, -2.30);
  hairBack.bezierCurveTo(-1.98, -2.68, -1.66, -2.92, -1.72, -3.02);
  hairBack.bezierCurveTo(-1.34, -2.72, -1.20, -2.34, -1.02, -2.08);
  hairBack.lineTo(1.02, -2.08);
  hairBack.bezierCurveTo(1.20, -2.34, 1.34, -2.72, 1.72, -3.02);
  hairBack.bezierCurveTo(1.66, -2.92, 1.98, -2.68, 1.94, -2.30);
  hairBack.bezierCurveTo(2.10, -2.42, 2.22, -2.72, 2.60, -2.92);
  hairBack.bezierCurveTo(2.42, -2.78, 2.82, -2.36, 2.72, -1.72);
  hairBack.bezierCurveTo(2.60, -0.72, 2.68, 0.62, 2.46, 1.86);
  hairBack.bezierCurveTo(2.20, 3.02, 1.30, 3.60, 0, 3.62);
  hairBack.closePath();
  // 后层头发压在开衫/衬衫之上、但在领子/脖子/蝴蝶结之后
  piece(headContent, hairBack, PALETTE.hairShadow, -1.25, { shadow: true, depth: 0.05, rim: 0.062 });
  piece(headContent, hairBack, PALETTE.hair, -1.18, { depth: 0.045, rim: 0.048 });

  // 发丝分层纸片（左右各两条弧片）
  for (const sx of [-1, 1]) {
    const strand = new THREE.Shape();
    strand.moveTo(sx * 0.32, 3.34);
    strand.bezierCurveTo(sx * 1.50, 3.10, sx * 2.22, 2.18, sx * 2.30, 0.86);
    strand.bezierCurveTo(sx * 2.36, -0.20, sx * 2.18, -1.30, sx * 2.36, -2.18);
    strand.bezierCurveTo(sx * 2.20, -1.24, sx * 2.06, -0.20, sx * 2.10, 0.86);
    strand.bezierCurveTo(sx * 2.00, 2.00, sx * 1.32, 2.94, sx * 0.32, 3.34);
    strand.closePath();
    piece(headContent, strand, PALETTE.hairDark, -1.10, { rim: 0, alpha: 0.42, depth: 0.022 });
    const curl = new THREE.Shape();
    curl.moveTo(sx * 2.24, -0.30);
    curl.bezierCurveTo(sx * 2.52, -1.28, sx * 2.32, -2.20, sx * 2.58, -2.86);
    curl.bezierCurveTo(sx * 2.44, -2.18, sx * 2.26, -1.24, sx * 2.24, -0.30);
    curl.closePath();
    piece(headContent, curl, PALETTE.hairLight, -1.08, { rim: 0, alpha: 0.8, depth: 0.024 });
  }

  // 多片弧形发缕叠压：分刘海/侧发/后发三层，带白芯切边与薄纸投影
  const hairTones = [PALETTE.hair, PALETTE.hairLight, PALETTE.hairDark, PALETTE.hairShadow];
  for (let i = 0; i < 12; i++) {
    const t = i / 11;
    const sx = i % 2 ? 1 : -1;
    const spread = 0.30 + t * 1.95;
    const strand = new THREE.Shape();
    strand.moveTo(sx * spread, 3.48 - t * 0.30);
    strand.bezierCurveTo(sx * (spread + 0.42), 2.62 - t * 0.35, sx * (spread + 0.60), 1.30 - t * 0.55,
      sx * (spread + 0.34), -1.70 - t * 0.55);
    strand.bezierCurveTo(sx * (spread + 0.16), 0.20 - t * 0.4, sx * (spread + 0.20), 1.90 - t * 0.3,
      sx * spread, 3.48 - t * 0.30);
    strand.closePath();
    piece(headContent, strand, hairTones[i % 4], -1.06 + i * 0.004,
      { rim: 0.022, shadow: i % 3 === 0, alpha: 0.55 + (i % 3) * 0.12, depth: 0.02 });
  }

  // ---- 耳朵 ----
  for (const sx of [-1, 1]) {
    const ear = ellipse(sx * 1.72, 0.46, 0.28, 0.42);
    piece(headContent, ear, PALETTE.cream, -0.40, { depth: 0.03 });
    piece(headContent, ellipse(sx * 1.76, 0.24, 0.10, 0.11), PALETTE.creamShade, -0.36, { rim: 0, alpha: 0.7, depth: 0.02 });
  }

  // ---- 圆润脸型 ----
  const face = new THREE.Shape();
  face.moveTo(0, -1.08);
  face.bezierCurveTo(-0.74, -1.06, -1.50, -0.56, -1.70, 0.34);
  face.bezierCurveTo(-1.86, 1.10, -1.62, 2.06, -1.02, 2.44);
  face.bezierCurveTo(-0.52, 2.74, 0.52, 2.74, 1.02, 2.44);
  face.bezierCurveTo(1.62, 2.06, 1.86, 1.10, 1.70, 0.34);
  face.bezierCurveTo(1.50, -0.56, 0.74, -1.06, 0, -1.08);
  face.closePath();
  piece(headContent, face, PALETTE.cream, -0.30, { shadow: true, depth: 0.045 });
  // 下巴处极淡的纸面折痕阴影
  piece(headContent, ellipse(0, -0.78, 0.52, 0.16), PALETTE.creamShade, -0.22, { rim: 0, alpha: 0.30, depth: 0.018 });

  // ---- 腮红（happy 驱动透明度）----
  const blush = [];
  for (const sx of [-1, 1]) {
    const b = piece(headContent, ellipse(sx * 1.12, 0.02, 0.40, 0.22), PALETTE.peach, -0.14,
      { rim: 0, alpha: 0.38, depth: 0.018 });
    blush.push(b);
    // 径向羽化：外圈更淡更大，避免硬边圆
    piece(headContent, ellipse(sx * 1.12, 0.02, 0.52, 0.30), PALETTE.peach, -0.145,
      { rim: 0, alpha: 0.13, depth: 0.014 });
    piece(headContent, ellipse(sx * 1.12, 0.02, 0.28, 0.15), PALETTE.peach, -0.135,
      { rim: 0, alpha: 0.20, depth: 0.014 });
  }

  // ---- 小鼻子 ----
  const nose = new THREE.Shape();
  nose.moveTo(-0.075, 0.10);
  nose.quadraticCurveTo(-0.11, -0.02, 0, -0.06);
  nose.quadraticCurveTo(0.09, -0.02, 0.075, 0.10);
  nose.closePath();
  piece(headContent, nose, PALETTE.creamShade, -0.08, { rim: 0, alpha: 0.85, depth: 0.02 });

  /* ---- 眼睛（每只眼一个局部 Group，形状用相对坐标）---- */
  const eyes = [];
  for (const sx of [-1, 1]) {
    const eg = new THREE.Group();
    eg.position.set(sx * 0.79, 0.60, 0);
    headContent.add(eg);
    const EW = 1.02, EH = 0.72;

    piece(eg, eyeShape(0, 0, EW, EH), PALETTE.white, -0.14, { rim: 0.026, depth: 0.025 });

    const iris = new THREE.Group();
    eg.add(iris);
    piece(iris, ellipse(0, -0.01, 0.345, 0.355), PALETTE.amberDark, -0.02, { rim: 0, depth: 0.022 });
    piece(iris, ellipse(0, 0, 0.315, 0.325), PALETTE.amber, 0.02, { rim: 0, depth: 0.022 });
    piece(iris, ellipse(0, -0.01, 0.165, 0.205), PALETTE.pupil, 0.06, { rim: 0, depth: 0.022 });
    piece(iris, ellipse(-0.11, 0.13, 0.082, 0.090), PALETTE.white, 0.10, { rim: 0, depth: 0.02 });
    piece(iris, ellipse(0.11, -0.12, 0.045, 0.048), PALETTE.white, 0.11, { rim: 0, alpha: 0.85, depth: 0.02 });

    // 上眼睑：以眼睛上缘为支点向下 scale.y，实现眨眼
    const lid = new THREE.Group();
    lid.position.set(0, EH * 0.70, 0);
    eg.add(lid);
    const lidShape = eyeShape(0, -EH * 0.58, EW * 1.08, EH * 1.30);
    piece(lid, lidShape, PALETTE.cream, 0.16, { rim: 0, depth: 0.028 });
    const lash = new THREE.Shape();
    lash.moveTo(-EW * 0.50, -EH * 0.58);
    lash.bezierCurveTo(-EW * 0.28, -EH * 1.02, EW * 0.28, -EH * 1.02, EW * 0.50, -EH * 0.58);
    lash.bezierCurveTo(EW * 0.28, -EH * 0.94, -EW * 0.28, -EH * 0.94, -EW * 0.50, -EH * 0.58);
    lash.closePath();
    piece(lid, lash, PALETTE.line, 0.19, { rim: 0, depth: 0.024 });

    // 眉
    const brow = new THREE.Group();
    eg.add(brow);
    const bs = new THREE.Shape();
    bs.moveTo(-0.46, 0.64);
    bs.quadraticCurveTo(0.02, 0.82, 0.46, 0.60);
    bs.quadraticCurveTo(0.06, 0.70, -0.46, 0.64);
    bs.closePath();
    piece(brow, bs, PALETTE.line, 0.20, { rim: 0, alpha: 0.88, depth: 0.022 });
    if (sx < 0) brow.scale.x = 1; // 左右眉形一致，靠位移表达情绪

    eyes.push({ group: eg, iris, lid, brow, side: sx });
  }

  /* ---- 嘴：三种纸片口型，用 visible / 缩放混合 ---- */
  const mouth = new THREE.Group();
  mouth.position.set(0, -0.46, 0);
  headContent.add(mouth);

  const smileGroup = new THREE.Group();
  const openGroup = new THREE.Group();
  const purseGroup = new THREE.Group();
  mouth.add(smileGroup, openGroup, purseGroup);

  const smileShape = new THREE.Shape();
  smileShape.moveTo(-0.33, 0.07);
  smileShape.quadraticCurveTo(0, -0.27, 0.33, 0.07);
  smileShape.quadraticCurveTo(0, -0.11, -0.33, 0.07);
  smileShape.closePath();
  piece(smileGroup, smileShape, PALETTE.rose, -0.08, { rim: 0, depth: 0.022 });
  // 嘴角小点上扬（happy 时可微移）
  const corners = [];
  for (const sx of [-1, 1]) {
    corners.push(piece(smileGroup, ellipse(sx * 0.33, 0.07, 0.045, 0.045), PALETTE.rose, -0.07,
      { rim: 0, depth: 0.02 }));
  }
  piece(openGroup, ellipse(0, 0, 0.19, 0.25), PALETTE.roseDeep, -0.08, { rim: 0, depth: 0.024 });
  piece(openGroup, ellipse(0, -0.10, 0.13, 0.10), PALETTE.peach, -0.06, { rim: 0, alpha: 0.9, depth: 0.02 });
  piece(purseGroup, ellipse(0, 0, 0.20, 0.038), PALETTE.rose, -0.08, { rim: 0, depth: 0.02 });

  /* ---- 刘海 + 两侧发片（在脸之上，纸片裁切感）---- */
  const bangs = [];
  const bangDefs = [
    [-1.62, 1.62, -1.20, 1.18, PALETTE.hair],
    [-1.12, 2.52, -0.72, 1.34, PALETTE.hairLight],
    [-0.52, 3.22, -0.24, 1.48, PALETTE.hair],
    [0.10, 3.42, 0.34, 1.44, PALETTE.hairLight],
    [0.72, 3.20, 0.92, 1.34, PALETTE.hair],
    [1.34, 2.62, 1.48, 1.26, PALETTE.hairLight],
  ];
  for (const [x0, y0, x1, y1, col] of bangDefs) {
    const s = new THREE.Shape();
    s.moveTo(x0 - 0.30, y0);
    s.bezierCurveTo(x0 - 0.06, y0 + 0.16, (x0 + x1) / 2, (y0 + y1) / 2 + 0.30, x1, y1);
    s.bezierCurveTo(x1 + 0.16, (y0 + y1) / 2 - 0.02, x0 + 0.10, y0 - 0.36, x0 - 0.30, y0);
    s.closePath();
    bangs.push(piece(headContent, s, col, 0.30, { shadow: true, depth: 0.035, rim: 0.036 }));
  }
  for (const sx of [-1, 1]) {
    const lock = new THREE.Shape();
    lock.moveTo(sx * 1.58, 2.36);
    lock.bezierCurveTo(sx * 2.06, 1.86, sx * 2.10, 0.86, sx * 1.96, 0.20);
    lock.bezierCurveTo(sx * 2.02, -0.62, sx * 1.84, -1.52, sx * 2.10, -2.26);
    lock.bezierCurveTo(sx * 1.66, -1.66, sx * 1.62, -0.68, sx * 1.62, 0.22);
    lock.bezierCurveTo(sx * 1.62, 1.30, sx * 1.44, 1.96, sx * 1.58, 2.36);
    lock.closePath();
    piece(headContent, lock, PALETTE.hairLight, 0.32, { shadow: true, depth: 0.035, rim: 0.036 });
  }

  /* ---- 1~2 个极简装饰：小纸花 + 薄荷叶 ---- */
  const deco = new THREE.Group();
  deco.position.set(1.42, 2.08, 0);
  headContent.add(deco);
  for (const sx of [-1, 1]) {
    const leaf = new THREE.Shape();
    leaf.moveTo(0.06, 0.02);
    leaf.quadraticCurveTo(sx * 0.34, 0.38, sx * 0.36, 0.62);
    leaf.quadraticCurveTo(sx * 0.10, 0.50, 0.06, 0.02);
    leaf.closePath();
    piece(deco, leaf, PALETTE.leaf, 0.38, { rim: 0.028, depth: 0.026 });
  }
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2 + 0.3;
    const p = petal(Math.cos(a) * 0.07, Math.sin(a) * 0.07, 0.18);
    piece(deco, p, PALETTE.butter, 0.42, { rim: 0.022, depth: 0.026 });
  }
  piece(deco, ellipse(0, 0, 0.10, 0.10), PALETTE.butterDeep, 0.47, { rim: 0, depth: 0.028 });

  /* ---------------- 驱动状态 ---------------- */

  const target = { blink: 0, gazeX: 0, gazeY: 0, smile: 0, mouthOpen: 0, brow: 0, headTilt: 0, happy: 0 };
  const cur = { ...target };
  const EMOTIONS = {
    calm:      { smile: 0.22, brow: 0.06, happy: 0.10, mouthOpen: 0, gazeY: 0 },
    happy:     { smile: 0.72, brow: 0.20, happy: 0.70, mouthOpen: 0, gazeY: 0 },
    thinking:  { smile: 0.06, brow: 0.38, happy: 0.04, mouthOpen: 0, gazeY: -0.22, gazeX: 0.32 },
    surprised: { smile: 0.00, brow: 0.82, happy: 0.14, mouthOpen: 0.44, gazeY: 0.10 },
  };
  let emotion = 'calm';
  let emo = { ...EMOTIONS.calm };

  let t = 0;
  let blinkAt = 3 + Math.random() * 3;   // 3~6 秒随机眨眼
  let blinkT = -1;
  let wanderPhase = Math.random() * 10;
  let speakLeft = 0;
  let speakTotal = 0;
  let syllableF = 3.6;
  let syllableAt = 0;
  let disposed = false;

  function drive(params = {}) {
    if (disposed) return;
    const p = params || {};
    target.blink = clamp(Number(p.blink) || 0, 0, 1);
    target.gazeX = clamp(Number(p.gazeX) || 0, -1, 1);
    target.gazeY = clamp(Number(p.gazeY) || 0, -1, 1);
    target.smile = clamp(Number(p.smile) || 0, 0, 1);
    target.mouthOpen = clamp(Number(p.mouthOpen) || 0, 0, 1);
    target.brow = clamp(Number(p.brow) || 0, 0, 1);
    target.headTilt = clamp(Number(p.headTilt) || 0, -1, 1);
    target.happy = clamp(Number(p.happy) || 0, 0, 1);
  }

  function say(text) {
    if (disposed) return;
    const len = String(text ?? '').replace(/\s/g, '').length;
    speakTotal = clamp(0.9 + len * 0.16, 1.1, 6.5);
    speakLeft = speakTotal;
    syllableAt = 0;
    syllableF = 2 + Math.random() * 4;
  }

  function setEmotion(name) {
    if (disposed || !EMOTIONS[name]) return;
    emotion = name;
    emo = { ...EMOTIONS[name] };
  }

  function speakingMouth(now) {
    if (speakLeft <= 0) return 0;
    const elapsed = speakTotal - speakLeft;
    const env = Math.min(1, elapsed / 0.18) * Math.min(1, speakLeft / 0.28);
    const s = 0.5 + 0.5 * Math.sin(Math.PI * 2 * syllableF * elapsed);
    return clamp(env * (0.18 + 0.72 * Math.pow(s, 1.4)), 0, 1);
  }

  function update(dt) {
    if (disposed) return;
    const d = clamp(Number(dt) || 0, 0, 0.1);
    t += d;

    // 外部驱动平滑跟随
    const k = 1 - Math.exp(-16 * d);
    for (const key of Object.keys(cur)) cur[key] += (target[key] - cur[key]) * k;

    // 自动眨眼（约 3~6 秒一次，持续 120ms）
    blinkAt -= d;
    if (blinkAt <= 0 && blinkT < 0) {
      blinkT = 0;
      blinkAt = 3 + Math.random() * 3;
    }
    let autoBlink = 0;
    if (blinkT >= 0) {
      blinkT += d;
      autoBlink = Math.sin(Math.PI * clamp(blinkT / 0.12, 0, 1));
      if (blinkT >= 0.12) blinkT = -1;
    }

    // 缓慢视线游移（外部视线明确时自动成分减弱，避免打架）
    wanderPhase += d * 0.42;
    const fade = 1 - 0.82 * Math.min(1, Math.abs(cur.gazeX) + Math.abs(cur.gazeY));
    const autoGX = Math.sin(wanderPhase) * 0.16 * fade + Math.sin(wanderPhase * 0.37) * 0.06 * fade;
    const autoGY = Math.cos(wanderPhase * 0.63) * 0.10 * fade;

    // 说话口型 & 轻微点头
    let speakOpen = 0;
    if (speakLeft > 0) {
      speakLeft = Math.max(0, speakLeft - d);
      syllableAt += d;
      if (syllableAt > 0.22) { syllableAt = 0; syllableF = 2 + Math.random() * 4; }
      speakOpen = speakingMouth(speakTotal - speakLeft);
      if (speakLeft === 0) speakOpen = 0;
    }

    // ---- 叠加合成 ----
    const blink = Math.max(cur.blink, autoBlink);
    const gazeX = clamp(cur.gazeX + autoGX + (emo.gazeX || 0), -1, 1);
    const gazeY = clamp(cur.gazeY + autoGY + emo.gazeY, -1, 1);
    const smile = clamp(cur.smile + emo.smile, 0, 1);
    const mouthOpen = clamp(Math.max(cur.mouthOpen, speakOpen) + emo.mouthOpen, 0, 1);
    const brow = clamp(cur.brow + emo.brow, 0, 1);
    const happy = clamp(cur.happy + emo.happy, 0, 1);

    // 眼睑：scale.y 由眨眼驱动（0.02 张开 → 1 闭合）
    for (const e of eyes) {
      e.lid.scale.y = 0.02 + blink * 1.23;
      e.iris.position.x = gazeX * 0.16;
      e.iris.position.y = gazeY * 0.105;
      e.brow.position.y = brow * 0.14 + (emotion === 'surprised' ? 0.06 : 0);
      e.brow.rotation.z = (e.side > 0 ? -1 : 1) * brow * 0.10;
    }

    // 口型混合
    const isOpen = mouthOpen > 0.14;
    openGroup.visible = isOpen;
    openGroup.scale.set(0.9 + mouthOpen * 0.22, 0.16 + mouthOpen * 1.05, 1);
    smileGroup.visible = !isOpen && smile > 0.12;
    purseGroup.visible = !isOpen && smile <= 0.12;
    smileGroup.scale.set(0.86 + smile * 0.24 + happy * 0.10, 0.5 + smile * 0.95, 1);
    for (let i = 0; i < corners.length; i++) {
      corners[i].group.position.y = happy * 0.055;
    }

    // 腮红：happy 提升浓度与范围
    for (const b of blush) {
      b.mat.opacity = 0.20 + happy * 0.50;
      b.group.scale.setScalar(0.9 + happy * 0.22);
    }

    // 呼吸 + 歪头 + 说话点头
    const breath = Math.sin(t * 1.15);
    root.position.y = breath * 0.018;
    root.scale.x = 1 + breath * 0.004;
    head.rotation.z = cur.headTilt * 0.17 + Math.sin(t * 0.53) * 0.008
      + (emotion === 'thinking' ? 0.045 : 0);
    head.rotation.x = speakLeft > 0 ? Math.sin(t * 9) * 0.018 : 0;
    head.rotation.y = gazeX * 0.055;
    deco.rotation.z = Math.sin(t * 0.8) * 0.03;

    renderer.render(scene, camera);
  }

  function resize() {
    if (disposed) return;
    const w = Math.max(1, canvas.clientWidth || 132);
    const h = Math.max(1, canvas.clientHeight || 176);
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    renderer.setPixelRatio(dpr);
    renderer.setSize(w, h, false);
    const halfH = VIEW_H / 2;
    const halfW = halfH * (w / h);
    camera.left = -halfW;
    camera.right = halfW;
    camera.top = halfH;
    camera.bottom = -halfH;
    camera.updateProjectionMatrix();
    renderer.render(scene, camera);
  }

  function dispose() {
    if (disposed) return;
    disposed = true;
    for (const g of owned.geometries) g.dispose();
    for (const m of owned.materials) m.dispose();
    matCache.clear();
    fiber.dispose();
    scene.clear();
    renderer.dispose();
  }

  resize();
  update(0);

  const api = { drive, say, setEmotion, update, resize, dispose };
  // 附加：方便聊天面板取回承载画布（不改变约定的六个接口）
  Object.defineProperty(api, 'canvas', { value: canvas, enumerable: false });
  return api;
}
