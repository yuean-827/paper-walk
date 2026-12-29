// ============================================================================
// 纸间行走 · 纸张纹理与纸面印刷细节（组件 C3）
//
// 导出：createPaperTextures() -> { paperTexture, fiberBump, printTexture, dispose() }
//
// 三张 1024² 纹理全部由 Canvas 2D 程序化绘制（固定种子、无外部依赖、四边可无缝平铺）：
//   paperTexture  暖奶油哑光纸底：大尺度色晕 + 细密纤维短线 + 极淡斑点
//   fiberBump     中灰纤维噪声：柔和纸面"牙口" + 明暗纤维短线 + 细小凹坑（作 bumpMap）
//   printTexture  透明底古地图印刷：双线虚线小径、闭合等高线、罗盘玫瑰、指北箭、测绘点
// 另：异步加载 public/textures/paper-grain.png（真实卡纸扫描），成功后以 0.55 透明度
//     与程序化纸底混合并回补暖调，替换 paperTexture 的贴图源；失败则静默保留程序化版本。
// ============================================================================
import * as THREE from 'three';

const TEX_SIZE = 1024;          // 纹理边长（2 的幂 → 可生成 mipmap）
const SEED = 0x5eed2026;        // 固定随机种子：每次启动得到同一套纸纹
const TAU = Math.PI * 2;
const INK_RGB = '138,111,78';   // 暖褐印刷墨（与 config.PALETTE.ink 一致）

// ----------------------------------------------------------------------------
// 基础工具：随机数 / 画布 / 周期值噪声
// ----------------------------------------------------------------------------
function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function createCanvas(w, h) {
  if (typeof document !== 'undefined' && typeof document.createElement === 'function') {
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    return c;
  }
  if (typeof OffscreenCanvas !== 'undefined') {
    return new OffscreenCanvas(w, h);
  }
  throw new Error('textures: 2D canvas is not available in this environment');
}

/**
 * 周期值噪声（四边可平铺）：cells×cells 格点随机值，平滑插值采样到 size×size。
 * 返回 Float32Array(size*size)，值域 [0,1)。
 */
function valueNoise(size, cells, rng) {
  const grid = new Float32Array(cells * cells);
  for (let i = 0; i < grid.length; i++) grid[i] = rng();
  const out = new Float32Array(size * size);
  const scale = cells / size;
  for (let y = 0; y < size; y++) {
    const fy = y * scale;
    const y0 = Math.floor(fy);
    const ty = fy - y0;
    const sy = ty * ty * (3 - 2 * ty);
    const r0 = (y0 % cells) * cells;
    const r1 = ((y0 + 1) % cells) * cells;
    for (let x = 0; x < size; x++) {
      const fx = x * scale;
      const x0 = Math.floor(fx);
      const tx = fx - x0;
      const sx = tx * tx * (3 - 2 * tx);
      const c0 = x0 % cells;
      const c1 = (x0 + 1) % cells;
      const a = grid[r0 + c0];
      const b = grid[r0 + c1];
      const c = grid[r1 + c0];
      const d = grid[r1 + c1];
      const top = a + (b - a) * sx;
      const bot = c + (d - c) * sx;
      out[y * size + x] = top + (bot - top) * sy;
    }
  }
  return out;
}

/**
 * 把小图 src（srcSize²）整周期放大到 outSize² 并画入 ctx。
 * 用 pattern 平铺 + 变换缩放：采样跨格时自动落到相邻平铺副本上（真正的环绕采样），
 * 避免浏览器 drawImage 放大在边缘 clamp 造成放大后的图出现接缝。
 */
function drawScaledTile(ctx, src, srcSize, outSize) {
  const k = outSize / srcSize;
  ctx.save();
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  ctx.setTransform(k, 0, 0, k, 0, 0);
  ctx.fillStyle = ctx.createPattern(src, 'repeat');
  ctx.fillRect(0, 0, srcSize, srcSize);
  ctx.restore();
}

/** 细粒度灰度噪点小图（无缝：作为 createPattern('repeat') 平铺） */
function makeGrainTile(size, rng) {
  const c = createCanvas(size, size);
  const ctx = c.getContext('2d');
  const img = ctx.createImageData(size, size);
  const d = img.data;
  for (let p = 0; p < d.length; p += 4) {
    // 三次均匀和 → 近似三角分布，围绕中灰 ±35 左右
    const v = 128 + (rng() + rng() + rng() - 1.5) * 68;
    d[p] = d[p + 1] = d[p + 2] = v;
    d[p + 3] = 255;
  }
  ctx.putImageData(img, 0, 0);
  return c;
}

// ----------------------------------------------------------------------------
// 环绕平铺绘制：路径按 (dx,dy) ∈ {-S,0,S}² 平移重描，跨边缘的笔画在对面接续
// ----------------------------------------------------------------------------
function strokeTiled(ctx, path, x0, y0, x1, y1, S) {
  for (let i = -1; i <= 1; i++) {
    const dx = i * S;
    if (x1 + dx < 0 || x0 + dx > S) continue;
    for (let j = -1; j <= 1; j++) {
      const dy = j * S;
      if (y1 + dy < 0 || y0 + dy > S) continue;
      if (dx === 0 && dy === 0) {
        ctx.stroke(path);
      } else {
        ctx.save();
        ctx.translate(dx, dy);
        ctx.stroke(path);
        ctx.restore();
      }
    }
  }
}

function fillTiled(ctx, path, x0, y0, x1, y1, S) {
  for (let i = -1; i <= 1; i++) {
    const dx = i * S;
    if (x1 + dx < 0 || x0 + dx > S) continue;
    for (let j = -1; j <= 1; j++) {
      const dy = j * S;
      if (y1 + dy < 0 || y0 + dy > S) continue;
      if (dx === 0 && dy === 0) {
        ctx.fill(path);
      } else {
        ctx.save();
        ctx.translate(dx, dy);
        ctx.fill(path);
        ctx.restore();
      }
    }
  }
}

function pickTone(tones, r) {
  let acc = 0;
  for (let i = 0; i < tones.length; i++) {
    acc += tones[i].weight;
    if (r <= acc) return i;
  }
  return tones.length - 1;
}

// ----------------------------------------------------------------------------
// 纤维短线：按（色相 × 线宽 × 透明度）分桶批量描边，每条按环绕规则跨界续接
// 单条为一段轻微弯曲的二次贝塞尔；bend 为控制点相对弦长的侧偏比例
// ----------------------------------------------------------------------------
function paintFibers(ctx, rng, S, cfg) {
  const { tones, widths, alphas, count } = cfg;
  const buckets = new Map();
  const lenMin = cfg.len[0];
  const lenMax = cfg.len[1];
  const lenPow = cfg.lenPow || 1.5;
  const bendMax = cfg.bend || 0.1;

  for (let n = 0; n < count; n++) {
    const x = rng() * S;
    const y = rng() * S;
    const angle = cfg.angleFn ? cfg.angleFn(rng) : rng() * TAU;
    const len = lenMin + (lenMax - lenMin) * Math.pow(rng(), lenPow);
    const half = len * 0.5;
    const ux = Math.cos(angle);
    const uy = Math.sin(angle);
    const ax = x - ux * half;
    const ay = y - uy * half;
    const bx = x + ux * half;
    const by = y + uy * half;
    const bend = (rng() - 0.5) * 2 * bendMax * len;
    const cx = x - uy * bend;
    const cy = y + ux * bend;

    const toneIdx = pickTone(tones, rng());
    const wIdx = (rng() * widths.length) | 0;
    const aIdx = (rng() * alphas.length) | 0;
    const key = toneIdx * 100 + wIdx * 10 + aIdx;
    let b = buckets.get(key);
    if (!b) {
      b = {
        path: new Path2D(),
        x0: Infinity, y0: Infinity, x1: -Infinity, y1: -Infinity,
        toneIdx, width: widths[wIdx], alpha: alphas[aIdx],
      };
      buckets.set(key, b);
    }
    b.path.moveTo(ax, ay);
    b.path.quadraticCurveTo(cx, cy, bx, by);

    const pad = 2 + Math.abs(bend);
    const qx0 = (ax < bx ? ax : bx) - pad;
    const qx1 = (ax > bx ? ax : bx) + pad;
    const qy0 = (ay < by ? ay : by) - pad;
    const qy1 = (ay > by ? ay : by) + pad;
    if (qx0 < b.x0) b.x0 = qx0;
    if (qx1 > b.x1) b.x1 = qx1;
    if (qy0 < b.y0) b.y0 = qy0;
    if (qy1 > b.y1) b.y1 = qy1;
  }

  ctx.lineCap = 'round';
  buckets.forEach((b) => {
    const t = tones[b.toneIdx];
    ctx.lineWidth = b.width;
    ctx.strokeStyle = 'rgba(' + t.rgb + ',' + b.alpha + ')';
    strokeTiled(ctx, b.path, b.x0, b.y0, b.x1, b.y1, S);
  });
}

// ----------------------------------------------------------------------------
// 细小斑点：按（色相 × 透明度）分桶，圆点批量填充，同样跨界环绕
// ----------------------------------------------------------------------------
function paintSpecks(ctx, rng, S, cfg) {
  const { tones, alphas, radii, count } = cfg;
  const buckets = new Map();
  for (let n = 0; n < count; n++) {
    const x = rng() * S;
    const y = rng() * S;
    const r = radii[0] + (radii[1] - radii[0]) * Math.pow(rng(), cfg.radPow || 2);
    const toneIdx = pickTone(tones, rng());
    const aIdx = (rng() * alphas.length) | 0;
    const key = toneIdx * 10 + aIdx;
    let b = buckets.get(key);
    if (!b) {
      b = {
        path: new Path2D(),
        x0: Infinity, y0: Infinity, x1: -Infinity, y1: -Infinity,
        toneIdx, alpha: alphas[aIdx],
      };
      buckets.set(key, b);
    }
    b.path.moveTo(x + r, y);
    b.path.arc(x, y, r, 0, TAU);
    const pad = r + 1.5;
    if (x - pad < b.x0) b.x0 = x - pad;
    if (x + pad > b.x1) b.x1 = x + pad;
    if (y - pad < b.y0) b.y0 = y - pad;
    if (y + pad > b.y1) b.y1 = y + pad;
  }
  buckets.forEach((b) => {
    ctx.fillStyle = 'rgba(' + tones[b.toneIdx].rgb + ',' + b.alpha + ')';
    fillTiled(ctx, b.path, b.x0, b.y0, b.x1, b.y1, S);
  });
}

// ----------------------------------------------------------------------------
// paperTexture：暖奶油哑光纸底
// ----------------------------------------------------------------------------
function radialTint(ctx, S, x, y, r, rgb, alpha) {
  const g = ctx.createRadialGradient(0, 0, 0, 0, 0, r);
  g.addColorStop(0, 'rgba(' + rgb + ',' + alpha + ')');
  g.addColorStop(0.5, 'rgba(' + rgb + ',' + (alpha * 0.58).toFixed(4) + ')');
  g.addColorStop(1, 'rgba(' + rgb + ',0)');
  const xs = x - r < 0 ? [0, S] : x + r > S ? [0, -S] : [0];
  const ys = y - r < 0 ? [0, S] : y + r > S ? [0, -S] : [0];
  ctx.fillStyle = g;
  for (let i = 0; i < xs.length; i++) {
    for (let j = 0; j < ys.length; j++) {
      ctx.save();
      ctx.translate(x + xs[i], y + ys[j]);
      ctx.beginPath();
      ctx.arc(0, 0, r, 0, TAU);
      ctx.fill();
      ctx.restore();
    }
  }
}

function generatePaperCanvas() {
  const S = TEX_SIZE;
  const rng = mulberry32(SEED);
  const canvas = createCanvas(S, S);
  const ctx = canvas.getContext('2d');

  // 1) 暖奶油底色（取 #efe3c8 → #e8d7b0 的中段）
  ctx.fillStyle = '#ecdfc3';
  ctx.fillRect(0, 0, S, S);

  // 2) 大尺度浓淡：低分辨率周期噪声放大 16 倍 → 柔和的暖/深色晕，天然可平铺
  const mottle = createCanvas(64, 64);
  {
    const mctx = mottle.getContext('2d');
    const na = valueNoise(64, 3, rng);
    const nb = valueNoise(64, 7, rng);
    const img = mctx.createImageData(64, 64);
    const d = img.data;
    const light = [250, 243, 226];
    const dark = [214, 190, 148];
    for (let i = 0, p = 0; i < na.length; i++, p += 4) {
      const k = na[i] * 0.5 + nb[i] * 0.5 - 0.5; // 明暗方向与强度
      const col = k >= 0 ? light : dark;
      d[p] = col[0];
      d[p + 1] = col[1];
      d[p + 2] = col[2];
      d[p + 3] = Math.round(Math.min(1, Math.abs(k) * 2 * 0.85) * 255);
    }
    mctx.putImageData(img, 0, 0);
  }
  // drawScaledTile 内部自设 imageSmoothing；globalAlpha 作用于随后的 fillRect
  ctx.globalAlpha = 0.62;
  drawScaledTile(ctx, mottle, 64, S);
  ctx.globalAlpha = 1;

  // 3) 数团柔和径向色晕，打破噪声的均匀感（越界时补画环绕副本）
  const lights = [[252, 246, 231], [250, 242, 224], [253, 248, 236]];
  const darks = [[215, 191, 151], [212, 186, 144]];
  for (let i = 0; i < 11; i++) {
    const light = i % 2 === 0;
    const pal = light ? lights[(i >> 1) % lights.length] : darks[(i >> 1) % darks.length];
    const r = 140 + rng() * 170;
    const a = light ? 0.10 + rng() * 0.09 : 0.07 + rng() * 0.07;
    radialTint(ctx, S, rng() * S, rng() * S, r, pal.join(','), Number(a.toFixed(3)));
  }

  // 4) 极细纸面颗粒：128² 噪点 tile 以 overlay 低透明平铺（整周期重复，无接缝）
  const grainTile = makeGrainTile(128, rng);
  ctx.save();
  ctx.globalCompositeOperation = 'overlay';
  ctx.globalAlpha = 0.09;
  ctx.fillStyle = ctx.createPattern(grainTile, 'repeat');
  ctx.fillRect(0, 0, S, S);
  ctx.restore();

  // 5) 细密纤维短线（浅色棉絮纤维多于深色草浆纤维）
  paintFibers(ctx, rng, S, {
    count: 2500,
    len: [5, 23],
    lenPow: 1.6,
    bend: 0.11,
    widths: [0.7, 0.9, 1.15],
    alphas: [0.07, 0.11, 0.16],
    tones: [
      { rgb: '250,244,228', weight: 0.46 },
      { rgb: '214,190,150', weight: 0.40 },
      { rgb: '168,138,98', weight: 0.14 },
    ],
  });

  // 6) 少量较长的草浆纤维（制造真实卡纸的"絮感"）
  paintFibers(ctx, rng, S, {
    count: 70,
    len: [26, 62],
    lenPow: 1.8,
    bend: 0.16,
    widths: [0.9, 1.1, 1.35],
    alphas: [0.08, 0.11, 0.14],
    tones: [
      { rgb: '150,122,84', weight: 0.55 },
      { rgb: '252,246,232', weight: 0.45 },
    ],
  });

  // 7) 极淡斑点：细小深色浆点 + 少量浅色亮点
  paintSpecks(ctx, rng, S, {
    count: 520,
    radii: [0.35, 1.25],
    radPow: 2.2,
    alphas: [0.055, 0.09, 0.14],
    tones: [
      { rgb: '156,128,88', weight: 0.68 },
      { rgb: '252,247,235', weight: 0.32 },
    ],
  });

  // 8) 极少量的"岁月斑"：稍大而极淡的褐色晕点
  paintSpecks(ctx, rng, S, {
    count: 34,
    radii: [1.4, 3.0],
    radPow: 1.6,
    alphas: [0.035, 0.05],
    tones: [{ rgb: '150,120,82', weight: 1 }],
  });

  return canvas;
}

// ----------------------------------------------------------------------------
// fiberBump：灰度纤维噪声（中灰为主，作 bumpMap；保持线性色彩空间）
// ----------------------------------------------------------------------------
function generateBumpCanvas() {
  const S = TEX_SIZE;
  const rng = mulberry32((SEED ^ 0x9e3779b9) >>> 0);
  const canvas = createCanvas(S, S);
  const ctx = canvas.getContext('2d');

  // 1) 中灰底
  ctx.fillStyle = '#808080';
  ctx.fillRect(0, 0, S, S);

  // 2) 柔和的纸面"牙口"：256² 双倍频周期值噪声放大 4 倍（均值 128，对比克制，
  //    让纤维短线而不是逐像素噪点成为凹凸主体，避免远景闪烁）
  const n = 256;
  const na = valueNoise(n, 120, rng);
  const nb = valueNoise(n, 30, rng);
  const nc = createCanvas(n, n);
  {
    const nctx = nc.getContext('2d');
    const img = nctx.createImageData(n, n);
    const d = img.data;
    for (let i = 0, p = 0; i < na.length; i++, p += 4) {
      const v = (na[i] - 0.5) * 0.55 + (nb[i] - 0.5) * 0.45;
      const g = Math.max(0, Math.min(255, Math.round(128 + v * 98)));
      d[p] = d[p + 1] = d[p + 2] = g;
      d[p + 3] = 255;
    }
    nctx.putImageData(img, 0, 0);
  }
  drawScaledTile(ctx, nc, n, S);

  // 3) 细颗粒叠加（overlay 极低透明），补足 1–2 px 级的纸面粗糙
  const grainTile = makeGrainTile(128, rng);
  ctx.save();
  ctx.globalCompositeOperation = 'overlay';
  ctx.globalAlpha = 0.19;
  ctx.fillStyle = ctx.createPattern(grainTile, 'repeat');
  ctx.fillRect(0, 0, S, S);
  ctx.restore();

  // 4) 纤维：明/暗短线各半（凸起的浅纤维 / 凹陷的深纤维）—— bump 的主体
  paintFibers(ctx, rng, S, {
    count: 3400,
    len: [5, 26],
    lenPow: 1.55,
    bend: 0.11,
    widths: [0.8, 1.0, 1.3],
    alphas: [0.11, 0.17, 0.25],
    tones: [
      { rgb: '255,255,255', weight: 0.5 },
      { rgb: '0,0,0', weight: 0.5 },
    ],
  });

  // 5) 较长的草浆纤维
  paintFibers(ctx, rng, S, {
    count: 95,
    len: [26, 68],
    lenPow: 1.8,
    bend: 0.17,
    widths: [0.9, 1.2, 1.45],
    alphas: [0.15, 0.22, 0.30],
    tones: [
      { rgb: '255,255,255', weight: 0.42 },
      { rgb: '0,0,0', weight: 0.58 },
    ],
  });

  // 6) 细小凹坑与凸点
  paintSpecks(ctx, rng, S, {
    count: 420,
    radii: [0.4, 1.5],
    radPow: 2.2,
    alphas: [0.12, 0.19, 0.27],
    tones: [
      { rgb: '0,0,0', weight: 0.6 },
      { rgb: '255,255,255', weight: 0.4 },
    ],
  });

  return canvas;
}

// ----------------------------------------------------------------------------
// printTexture：透明底上的古旧地图印刷
// ----------------------------------------------------------------------------
function polylineLength(pts) {
  let L = 0;
  for (let i = 2; i < pts.length; i += 2) {
    const dx = pts[i] - pts[i - 2];
    const dy = pts[i + 1] - pts[i - 1];
    L += Math.hypot(dx, dy);
  }
  return L;
}

/**
 * 横向周期曲线采样：y(x) = y0 + Σ amp·sin(2π·k·x/S + ph)，k 为整数
 * → x=0 与 x=S 处函数值与斜率一致，跨越左右边缘无缝衔接。
 * 返回扁平点列 [x0,y0,x1,y1,...]，x 由 0 到 S。
 */
function periodicHSamples(S, spec, step) {
  const pts = [];
  for (let x = 0; x <= S; x += step) {
    let y = spec.y0;
    for (let i = 0; i < spec.waves.length; i++) {
      const w = spec.waves[i];
      y += w[0] * Math.sin((TAU * w[1] * x) / S + w[2]);
    }
    pts.push(x, y);
  }
  return pts;
}

/** 纵向周期曲线采样：x(y) = x0 + Σ amp·sin(2π·k·y/S + ph)，y 由 0 到 S */
function periodicVSamples(S, spec, step) {
  const pts = [];
  for (let y = 0; y <= S; y += step) {
    let x = spec.x0;
    for (let i = 0; i < spec.waves.length; i++) {
      const w = spec.waves[i];
      x += w[0] * Math.sin((TAU * w[1] * y) / S + w[2]);
    }
    pts.push(x, y);
  }
  return pts;
}

/**
 * 描边一条周期折线。虚线时按实测弧长微调节距，使虚线恰好整周期收尾
 * → 跨越边缘时"划—空"相位连续，不会出现半截虚线。
 * vertical=true 表示点列沿 y 方向展开（x 为周期方向）。
 */
function strokePeriodic(ctx, S, pts, style, vertical) {
  const path = new Path2D();
  path.moveTo(pts[0], pts[1]);
  for (let i = 2; i < pts.length; i += 2) path.lineTo(pts[i], pts[i + 1]);

  let lo = Infinity;
  let hi = -Infinity;
  for (let i = 1; i < pts.length; i += 2) {
    const v = vertical ? pts[i - 1] : pts[i];
    if (v < lo) lo = v;
    if (v > hi) hi = v;
  }

  ctx.strokeStyle = 'rgba(' + INK_RGB + ',' + style.alpha + ')';
  ctx.lineWidth = style.width;
  ctx.lineCap = style.cap || 'butt';
  ctx.lineJoin = 'round';
  if (style.dash) {
    const L = polylineLength(pts);
    const unit = style.dash[0] + style.dash[1];
    const n = Math.max(1, Math.round(L / unit));
    const k = L / (n * unit);
    ctx.setLineDash([style.dash[0] * k, style.dash[1] * k]);
    ctx.lineDashOffset = 0;
  } else {
    ctx.setLineDash([]);
  }

  const pad = style.width + 1.5;
  const shifts = [0];
  if (lo < pad) shifts.push(S);
  if (hi > S - pad) shifts.push(-S);
  for (let i = 0; i < shifts.length; i++) {
    const d = shifts[i];
    if (d === 0) {
      ctx.stroke(path);
    } else {
      ctx.save();
      if (vertical) ctx.translate(d, 0);
      else ctx.translate(0, d);
      ctx.stroke(path);
      ctx.restore();
    }
  }
  ctx.setLineDash([]);
}

/** 沿折线在给定弧长比例处绘制前进方向的小箭头（"V" 形雪佛龙） */
function drawChevrons(ctx, pts, fractions, size, alpha) {
  const n = pts.length / 2;
  const acc = new Float64Array(n);
  for (let i = 1; i < n; i++) {
    acc[i] = acc[i - 1] + Math.hypot(pts[i * 2] - pts[i * 2 - 2], pts[i * 2 + 1] - pts[i * 2 - 1]);
  }
  const total = acc[n - 1];
  ctx.strokeStyle = 'rgba(' + INK_RGB + ',' + alpha + ')';
  ctx.lineWidth = 1.7;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.setLineDash([]);
  for (let f = 0; f < fractions.length; f++) {
    const target = total * fractions[f];
    let i = 1;
    while (i < n - 1 && acc[i] < target) i++;
    const seg = acc[i] - acc[i - 1] || 1;
    const t = (target - acc[i - 1]) / seg;
    const x = pts[i * 2 - 2] + (pts[i * 2] - pts[i * 2 - 2]) * t;
    const y = pts[i * 2 - 1] + (pts[i * 2 + 1] - pts[i * 2 - 1]) * t;
    let tx = pts[i * 2] - pts[i * 2 - 2];
    let ty = pts[i * 2 + 1] - pts[i * 2 - 1];
    const m = Math.hypot(tx, ty) || 1;
    tx /= m;
    ty /= m;
    const nx = -ty;
    const ny = tx;
    const tipX = x + tx * size * 0.55;
    const tipY = y + ty * size * 0.55;
    const bx = x - tx * size * 0.45;
    const by = y - ty * size * 0.45;
    ctx.beginPath();
    ctx.moveTo(bx + nx * size * 0.55, by + ny * size * 0.55);
    ctx.lineTo(tipX, tipY);
    ctx.lineTo(bx - nx * size * 0.55, by - ny * size * 0.55);
    ctx.stroke();
  }
}

/**
 * 闭合等高线簇：同一"有机团块"形状按 ring.s 缩放成多层同心闭合线，
 * 每层用 wob(θ)=1+a2·sin(2θ+p2)+a3·sin(3θ+p3)+a4·sin(4θ+p4) 做不规则起伏。
 */
function drawContourHill(ctx, S, cfg) {
  const { cx, cy, rx, ry, rot, shape, rings } = cfg;
  const cr = Math.cos(rot);
  const sr = Math.sin(rot);
  const steps = 96;
  for (let r = 0; r < rings.length; r++) {
    const ring = rings[r];
    const path = new Path2D();
    let x0 = Infinity;
    let y0 = Infinity;
    let x1 = -Infinity;
    let y1 = -Infinity;
    for (let i = 0; i <= steps; i++) {
      const th = (i / steps) * TAU;
      const wob =
        1 +
        shape.a2 * Math.sin(2 * th + shape.p2) +
        shape.a3 * Math.sin(3 * th + shape.p3) +
        shape.a4 * Math.sin(4 * th + shape.p4);
      const lx = rx * ring.s * wob * Math.cos(th);
      const ly = ry * ring.s * wob * Math.sin(th);
      const px = cx + lx * cr - ly * sr;
      const py = cy + lx * sr + ly * cr;
      if (i === 0) path.moveTo(px, py);
      else path.lineTo(px, py);
      if (px < x0) x0 = px;
      if (px > x1) x1 = px;
      if (py < y0) y0 = py;
      if (py > y1) y1 = py;
    }
    path.closePath();
    ctx.strokeStyle = 'rgba(' + INK_RGB + ',' + ring.alpha + ')';
    ctx.lineWidth = ring.width;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.setLineDash(ring.dash || []);
    strokeTiled(ctx, path, x0 - 2, y0 - 2, x1 + 2, y1 + 2, S);
  }
  ctx.setLineDash([]);
}

/** 罗盘玫瑰：双圈 + 刻度 + 八角星（每瓣沿中轴分为墨面/留白两半，形成折面感） */
function drawCompassRose(ctx, cx, cy, R) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  // 外圈与内圈
  ctx.strokeStyle = 'rgba(' + INK_RGB + ',0.40)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(0, 0, R, 0, TAU);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(' + INK_RGB + ',0.27)';
  ctx.lineWidth = 0.95;
  ctx.beginPath();
  ctx.arc(0, 0, R * 0.86, 0, TAU);
  ctx.stroke();

  // 刻度：每 10° 一格，30° 处加长
  ctx.strokeStyle = 'rgba(' + INK_RGB + ',0.32)';
  ctx.lineWidth = 1.05;
  ctx.beginPath();
  for (let d = 0; d < 360; d += 10) {
    const a = (d * Math.PI) / 180;
    const r0 = d % 30 === 0 ? R * 0.875 : R * 0.925;
    ctx.moveTo(Math.cos(a) * r0, Math.sin(a) * r0);
    ctx.lineTo(Math.cos(a) * R * 0.98, Math.sin(a) * R * 0.98);
  }
  ctx.stroke();

  // 八角罗盘星
  const valley = R * 0.215;
  for (let i = 0; i < 8; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 4; // 从正北开始顺时针
    const cardinal = i % 2 === 0;
    const len = R * (cardinal ? 0.76 : 0.48);
    const am = a - Math.PI / 8;
    const ap = a + Math.PI / 8;
    const tx = Math.cos(a) * len;
    const ty = Math.sin(a) * len;
    const lx = Math.cos(am) * valley;
    const ly = Math.sin(am) * valley;
    const rx2 = Math.cos(ap) * valley;
    const ry2 = Math.sin(ap) * valley;

    // 暗面（顺时针一侧）
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(tx, ty);
    ctx.lineTo(rx2, ry2);
    ctx.closePath();
    ctx.fillStyle = 'rgba(' + INK_RGB + ',' + (cardinal ? 0.44 : 0.30) + ')';
    ctx.fill();
    // 亮面（留白，仅极淡着色）
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(lx, ly);
    ctx.lineTo(tx, ty);
    ctx.closePath();
    ctx.fillStyle = 'rgba(' + INK_RGB + ',0.075)';
    ctx.fill();
    // 轮廓
    ctx.beginPath();
    ctx.moveTo(lx, ly);
    ctx.lineTo(tx, ty);
    ctx.lineTo(rx2, ry2);
    ctx.strokeStyle = 'rgba(' + INK_RGB + ',0.38)';
    ctx.lineWidth = 1.05;
    ctx.stroke();
  }

  // 中心轴点
  ctx.fillStyle = 'rgba(' + INK_RGB + ',0.42)';
  ctx.beginPath();
  ctx.arc(0, 0, R * 0.065, 0, TAU);
  ctx.fill();
  ctx.strokeStyle = 'rgba(' + INK_RGB + ',0.30)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.arc(0, 0, R * 0.135, 0, TAU);
  ctx.stroke();
  ctx.restore();
}

/** 小型指北箭：箭杆 + 双翼箭头 + 尾羽横杠（局部 -y 为箭头方向） */
function drawNorthArrow(ctx, x, y, len, angle) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.strokeStyle = 'rgba(' + INK_RGB + ',0.36)';

  ctx.lineWidth = 1.55;
  ctx.beginPath();
  ctx.moveTo(0, len * 0.5);
  ctx.lineTo(0, -len * 0.5);
  ctx.stroke();

  ctx.lineWidth = 1.35;
  ctx.beginPath();
  ctx.moveTo(-len * 0.16, -len * 0.5 + len * 0.27);
  ctx.lineTo(0, -len * 0.5);
  ctx.lineTo(len * 0.16, -len * 0.5 + len * 0.27);
  ctx.stroke();

  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(-len * 0.16, len * 0.36);
  ctx.lineTo(len * 0.16, len * 0.36);
  ctx.moveTo(-len * 0.1, len * 0.26);
  ctx.lineTo(len * 0.1, len * 0.26);
  ctx.stroke();
  ctx.restore();
}

/** 测绘点缀：点簇、零星小点（环绕）、空心站圈、小叉与小十字 */
function drawSurveyMarks(ctx, S, rng) {
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  // 点簇：成小团分布，像测绘点或沙砾（位置远离边缘，无需环绕）
  const clusters = [
    [84, 322, 15], [468, 108, 17], [588, 228, 12],
    [318, 726, 17], [884, 930, 13], [452, 900, 11],
  ];
  for (let c = 0; c < clusters.length; c++) {
    const cx = clusters[c][0];
    const cy = clusters[c][1];
    const spread = clusters[c][2];
    const n = 6 + ((rng() * 6) | 0);
    ctx.beginPath();
    for (let i = 0; i < n; i++) {
      // 三次均匀和 → 近高斯聚拢
      const ox = ((rng() + rng() + rng()) / 3 - 0.5) * 2 * spread * 0.75;
      const oy = ((rng() + rng() + rng()) / 3 - 0.5) * 2 * spread * 0.75;
      const r = 0.7 + rng() * 1.15;
      const x = cx + ox;
      const y = cy + oy;
      ctx.moveTo(x + r, y);
      ctx.arc(x, y, r, 0, TAU);
    }
    ctx.fillStyle = 'rgba(' + INK_RGB + ',' + (0.28 + rng() * 0.12).toFixed(3) + ')';
    ctx.fill();
  }

  // 零星单点：全画布随机，越界时补画环绕副本
  for (let i = 0; i < 26; i++) {
    const x = rng() * S;
    const y = rng() * S;
    const r = 0.7 + rng() * 1.1;
    ctx.fillStyle = 'rgba(' + INK_RGB + ',' + (0.22 + rng() * 0.16).toFixed(3) + ')';
    const xs = x < r + 1 ? [0, S] : x > S - r - 1 ? [0, -S] : [0];
    const ys = y < r + 1 ? [0, S] : y > S - r - 1 ? [0, -S] : [0];
    for (let a = 0; a < xs.length; a++) {
      for (let b = 0; b < ys.length; b++) {
        ctx.beginPath();
        ctx.arc(x + xs[a], y + ys[b], r, 0, TAU);
        ctx.fill();
      }
    }
  }

  // 空心小圆圈：测绘站（圈心一点）
  const stations = [[72, 522], [528, 486], [952, 492], [292, 852], [560, 700]];
  for (let i = 0; i < stations.length; i++) {
    const x = stations[i][0];
    const y = stations[i][1];
    ctx.strokeStyle = 'rgba(' + INK_RGB + ',0.36)';
    ctx.lineWidth = 1.15;
    ctx.beginPath();
    ctx.arc(x, y, 3.4, 0, TAU);
    ctx.stroke();
    ctx.fillStyle = 'rgba(' + INK_RGB + ',0.38)';
    ctx.beginPath();
    ctx.arc(x, y, 0.95, 0, TAU);
    ctx.fill();
  }

  // 小叉 "×"
  const crosses = [[620, 486], [112, 700], [520, 168], [946, 668]];
  ctx.strokeStyle = 'rgba(' + INK_RGB + ',0.34)';
  ctx.lineWidth = 1.15;
  for (let i = 0; i < crosses.length; i++) {
    const x = crosses[i][0];
    const y = crosses[i][1];
    const d = 3.6;
    ctx.beginPath();
    ctx.moveTo(x - d, y - d);
    ctx.lineTo(x + d, y + d);
    ctx.moveTo(x + d, y - d);
    ctx.lineTo(x - d, y + d);
    ctx.stroke();
  }

  // 小十字 "+"
  const pluses = [[250, 540], [836, 330], [400, 770]];
  for (let i = 0; i < pluses.length; i++) {
    const x = pluses[i][0];
    const y = pluses[i][1];
    const d = 3.8;
    ctx.beginPath();
    ctx.moveTo(x - d, y);
    ctx.lineTo(x + d, y);
    ctx.moveTo(x, y - d);
    ctx.lineTo(x, y + d);
    ctx.stroke();
  }
}

function generatePrintCanvas() {
  const S = TEX_SIZE;
  const rng = mulberry32((SEED ^ 0x2545f491) >>> 0);
  const canvas = createCanvas(S, S);
  const ctx = canvas.getContext('2d');
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  // ---- 1) 双线虚线小径：横贯左右边缘，y(x) 关于 x 周期 → 跨边缘无缝 ----
  const laneSpec = { y0: 598, waves: [[24, 1, 0.62], [11, 2, 2.05], [4.5, 3, 0.4]] };
  const lanePts = periodicHSamples(S, laneSpec, 4);
  strokePeriodic(ctx, S, lanePts, { alpha: 0.38, width: 1.8, dash: [11, 8], cap: 'butt' }, false);

  // 下侧平行线：整体下移 13px，线略细、墨略淡
  const laneCenter = new Array(lanePts.length);
  const laneLow = new Array(lanePts.length);
  for (let i = 0; i < lanePts.length; i += 2) {
    laneCenter[i] = lanePts[i];
    laneCenter[i + 1] = lanePts[i + 1] + 6.5;
    laneLow[i] = lanePts[i];
    laneLow[i + 1] = lanePts[i + 1] + 13;
  }
  strokePeriodic(ctx, S, laneLow, { alpha: 0.32, width: 1.6, dash: [11, 8], cap: 'butt' }, false);

  // 小径中央的前进方向小箭头（3 处，沿弧长均分）
  drawChevrons(ctx, laneCenter, [0.13, 0.45, 0.79], 9, 0.42);

  // ---- 2) 纵向虚线小径：x(y) 关于 y 周期 → 贯穿上下边缘无缝 ----
  const trailSpec = { x0: 922, waves: [[22, 1, 1.2], [9, 2, 0.3], [4, 3, 1.7]] };
  const trailPts = periodicVSamples(S, trailSpec, 4);
  strokePeriodic(ctx, S, trailPts, { alpha: 0.36, width: 1.7, dash: [9, 8], cap: 'butt' }, true);

  // ---- 3) 闭合等高线簇（三处，疏朗分布） ----
  // 右上圆丘
  drawContourHill(ctx, S, {
    cx: 808, cy: 190, rx: 86, ry: 78, rot: 0.35,
    shape: { a2: 0.10, p2: 0.7, a3: 0.09, p3: 1.9, a4: 0.04, p4: 0.3 },
    rings: [
      { s: 1.0, alpha: 0.26, width: 1.1 },
      { s: 0.78, alpha: 0.30, width: 1.1 },
      { s: 0.57, alpha: 0.33, width: 1.15 },
      { s: 0.37, alpha: 0.36, width: 1.15 },
      { s: 0.18, alpha: 0.38, width: 1.2 },
    ],
  });
  // 左中横向长脊
  drawContourHill(ctx, S, {
    cx: 322, cy: 410, rx: 236, ry: 50, rot: -0.08,
    shape: { a2: 0.07, p2: 0.3, a3: 0.10, p3: 2.2, a4: 0.05, p4: 0.9 },
    rings: [
      { s: 1.0, alpha: 0.25, width: 1.05 },
      { s: 0.80, alpha: 0.29, width: 1.1 },
      { s: 0.61, alpha: 0.32, width: 1.1 },
      { s: 0.43, alpha: 0.35, width: 1.15 },
      { s: 0.26, alpha: 0.36, width: 1.1 },
    ],
  });
  // 右下小丘
  drawContourHill(ctx, S, {
    cx: 698, cy: 822, rx: 76, ry: 66, rot: -0.3,
    shape: { a2: -0.08, p2: 1.1, a3: 0.11, p3: 0.4, a4: 0.05, p4: 2.2 },
    rings: [
      { s: 1.0, alpha: 0.26, width: 1.05 },
      { s: 0.74, alpha: 0.30, width: 1.1 },
      { s: 0.48, alpha: 0.34, width: 1.15 },
      { s: 0.24, alpha: 0.36, width: 1.1 },
    ],
  });

  // ---- 4) 罗盘玫瑰（左上） ----
  drawCompassRose(ctx, 168, 168, 60);

  // ---- 5) 小型指北箭（右中偏下，避开纵向小径与小径车道） ----
  drawNorthArrow(ctx, 864, 708, 44, 0.34);

  // ---- 6) 测绘点缀 ----
  drawSurveyMarks(ctx, S, rng);

  return canvas;
}

// ----------------------------------------------------------------------------
// Three.js 纹理配置
// ----------------------------------------------------------------------------
function configureColorTexture(tex) {
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.magFilter = THREE.LinearFilter;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.generateMipmaps = true;
  tex.needsUpdate = true;
  return tex;
}

function configureDataTexture(tex) {
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.NoColorSpace; // bumpMap 为线性数据，不做 sRGB 解码
  tex.anisotropy = 4;
  tex.magFilter = THREE.LinearFilter;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.generateMipmaps = true;
  tex.needsUpdate = true;
  return tex;
}

// ----------------------------------------------------------------------------
// 真实卡纸扫描叠加（异步、可失败、绝不抛异常）
// ----------------------------------------------------------------------------
/**
 * 把真实扫描纸纹裁成四边无缝的 S×S 方块：
 *   A = 缩放后的扫描图；B = A 半幅循环平移 (S/2, S/2) 后的副本；
 *   在距边缘 band 宽的过渡带内按权重 w(x,y) = wx(x)·wy(y) 交叉淡化：C = w·A + (1-w)·B。
 * w 在四条边上恰为 0 → C 的左/右、上/下边缘都取自 B 的同一段内部纹理，接缝消失；
 * 同时扫描件自带的浅色边框也被过渡带排除在外，四边色调与中心一致。
 */
function healScanTile(img, S, band) {
  // A) 扫描图缩放为 S×S
  const tileA = createCanvas(S, S);
  const ca = tileA.getContext('2d');
  ca.imageSmoothingEnabled = true;
  ca.imageSmoothingQuality = 'high';
  ca.drawImage(img, 0, 0, S, S);

  // B) 半幅循环平移（四象限各画一次，越界部分由画布自动裁剪）
  const tileB = createCanvas(S, S);
  const cb = tileB.getContext('2d');
  const half = S >> 1;
  cb.drawImage(tileA, -half, -half);
  cb.drawImage(tileA, half, -half);
  cb.drawImage(tileA, -half, half);
  cb.drawImage(tileA, half, half);

  // 权重蒙版 W = w、Winv = 1-w：64² 逐像素 smoothstep，放大时双线性平滑
  const M = 64;
  const maskW = createCanvas(M, M);
  const maskI = createCanvas(M, M);
  const mw = maskW.getContext('2d');
  const mi = maskI.getContext('2d');
  const imgW = mw.createImageData(M, M);
  const imgI = mi.createImageData(M, M);
  const smooth = (t) => {
    const c = t < 0 ? 0 : t > 1 ? 1 : t;
    return c * c * (3 - 2 * c);
  };
  for (let y = 0; y < M; y++) {
    const py = ((y + 0.5) * S) / M;
    const wy = smooth(Math.min(py, S - py) / band);
    for (let x = 0; x < M; x++) {
      const px = ((x + 0.5) * S) / M;
      const wx = smooth(Math.min(px, S - px) / band);
      const w = wx * wy;
      const p = (y * M + x) * 4;
      imgW.data[p] = imgW.data[p + 1] = imgW.data[p + 2] = 255;
      imgW.data[p + 3] = Math.round(w * 255);
      imgI.data[p] = imgI.data[p + 1] = imgI.data[p + 2] = 255;
      imgI.data[p + 3] = Math.round((1 - w) * 255);
    }
  }
  mw.putImageData(imgW, 0, 0);
  mi.putImageData(imgI, 0, 0);

  // C = A·W + B·(1-W)：destination-in 乘权重（保留预乘色），再以 lighter 相加
  const out = createCanvas(S, S);
  const co = out.getContext('2d');
  co.imageSmoothingEnabled = true;
  co.imageSmoothingQuality = 'high';
  co.drawImage(tileA, 0, 0);
  co.globalCompositeOperation = 'destination-in';
  co.drawImage(maskW, 0, 0, S, S);
  cb.globalCompositeOperation = 'destination-in';
  cb.drawImage(maskI, 0, 0, S, S);
  co.globalCompositeOperation = 'lighter';
  co.drawImage(tileB, 0, 0);
  co.globalCompositeOperation = 'source-over';
  return out;
}

/**
 * 把程序化纸底与真实扫描图混合：
 *   1) 画程序化暖奶油底
 *   2) 扫描图先"治愈"为无缝方块，再以 0.55 透明度叠上 → 真实纤维、杂质点与细微起伏
 *   3) 扫描图底色偏灰（均值约 #dcd4bf），用 screen 回补暖奶油、再用 multiply 轻压蓝通道，
 *      把整体拉回约 #eadfc6 的暖奶油（落在 #efe3c8 → #e8d7b0 之间）
 */
function compositeGrainOverlay(proceduralCanvas, img, S) {
  const canvas = createCanvas(S, S);
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';

  ctx.drawImage(proceduralCanvas, 0, 0, S, S);

  const grain = healScanTile(img, S, S >> 2);
  ctx.globalAlpha = 0.55;
  ctx.drawImage(grain, 0, 0, S, S);
  ctx.globalAlpha = 1;

  ctx.globalCompositeOperation = 'screen';
  ctx.fillStyle = 'rgba(247,229,188,0.23)';
  ctx.fillRect(0, 0, S, S);

  ctx.globalCompositeOperation = 'multiply';
  ctx.fillStyle = 'rgba(255,244,222,0.22)';
  ctx.fillRect(0, 0, S, S);

  ctx.globalCompositeOperation = 'source-over';
  return canvas;
}

function resolveGrainUrl() {
  let base = './';
  try {
    // 直接写 import.meta.env.BASE_URL：Vite 构建时会把它静态替换为 base 常量（本项目为 './'）；
    // 裸 ESM（未经 Vite 处理）下 import.meta.env 为 undefined，取属性抛错后回退 './'
    const b = import.meta.env.BASE_URL;
    if (typeof b === 'string' && b) base = b;
  } catch (e) {
    base = './';
  }
  if (base.charAt(base.length - 1) !== '/') base += '/';
  return base + 'textures/' + encodeURIComponent('paper-grain.png');
}

function requestGrainOverlay(state) {
  if (typeof Image === 'undefined' || typeof THREE.TextureLoader !== 'function') return;
  let url;
  try {
    url = resolveGrainUrl();
  } catch (e) {
    return;
  }
  let loader;
  try {
    loader = new THREE.TextureLoader();
  } catch (e) {
    return;
  }
  const onLoad = (tex) => {
    try {
      if (state.disposed || !state.paperTexture || !state.proceduralCanvas) return;
      const img = tex && tex.image;
      const iw = img && (img.naturalWidth || img.width || 0);
      const ih = img && (img.naturalHeight || img.height || 0);
      if (!iw || !ih) return;
      const enhanced = compositeGrainOverlay(state.proceduralCanvas, img, TEX_SIZE);
      if (!enhanced) return;
      state.paperCanvas = enhanced;
      state.paperTexture.image = enhanced;
      state.paperTexture.needsUpdate = true; // 触发重新上传与 mipmap 重建
    } catch (e) {
      // 静默：保留程序化版本
    } finally {
      try {
        if (tex && typeof tex.dispose === 'function') tex.dispose();
      } catch (e) {
        /* ignore */
      }
    }
  };
  const onError = () => {
    // 静默：加载失败保留程序化版本
  };
  try {
    loader.load(url, onLoad, undefined, onError);
  } catch (e) {
    /* ignore */
  }
}

// ----------------------------------------------------------------------------
// 对外接口（契约 C3）
// ----------------------------------------------------------------------------
export function createPaperTextures() {
  const procedural = generatePaperCanvas();
  const bumpCanvas = generateBumpCanvas();
  const printCanvas = generatePrintCanvas();

  const paperTexture = configureColorTexture(new THREE.Texture(procedural));
  const fiberBump = configureDataTexture(new THREE.Texture(bumpCanvas));
  const printTexture = configureColorTexture(new THREE.Texture(printCanvas));

  const state = {
    disposed: false,
    proceduralCanvas: procedural, // 程序化纸底（增强叠加以此为基底）
    paperCanvas: procedural,      // 当前生效的纸底画布
    bumpCanvas,
    printCanvas,
    paperTexture,
    fiberBump,
    printTexture,
  };

  // 异步加载真实卡纸扫描做增强；不阻塞、不抛错
  requestGrainOverlay(state);

  return {
    paperTexture,
    fiberBump,
    printTexture,
    dispose() {
      if (state.disposed) return;
      state.disposed = true;
      paperTexture.dispose();
      fiberBump.dispose();
      printTexture.dispose();
      paperTexture.image = null;
      fiberBump.image = null;
      printTexture.image = null;
      state.proceduralCanvas = null;
      state.paperCanvas = null;
      state.bumpCanvas = null;
      state.printCanvas = null;
    },
  };
}
