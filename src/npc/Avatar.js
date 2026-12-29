/**
 * 纸艺剪纸风数字人「小伴」—— 以用户指定的纸片旅行者插画为形象。
 * 保留原有参数化实时面部驱动接口：drive() 的 8 个参数全部真实作用于画面，
 * 叠加自动眨眼、视线游移、呼吸起伏与说话口型。
 * 用 Canvas 2D 绘制，输出画布同时被聊天面板与书页里的纸片立牌复用。
 */

const IMG_SRC = (import.meta.env.BASE_URL || './') + 'npc/paper-boy.jpg';

// 原图为 1:1 方形全身构图；裁出 3:4 半身像（含发光贝壳与斗篷）
const CROP = { x: 0.26, y: 0.065, w: 0.48, h: 0.64 };
const N = (nx, ny) => [(nx - CROP.x) / CROP.w, (ny - CROP.y) / CROP.h]; // 图坐标 → 画布归一化坐标

// 五官位置（按原图归一化坐标标定）
const EYES = [N(0.446, 0.256), N(0.556, 0.256)];
const EYE_RX = 0.019 / CROP.w, EYE_RY = 0.024 / CROP.h;
const MOUTH = N(0.500, 0.315);
const CHEEKS = [N(0.415, 0.298), N(0.587, 0.298)];

const EMOTIONS = {
  calm:      { smile: 0.22, brow: 0.06, happy: 0.10, mouthOpen: 0, gazeY: 0 },
  happy:     { smile: 0.72, brow: 0.20, happy: 0.70, mouthOpen: 0, gazeY: 0 },
  thinking:  { smile: 0.06, brow: 0.38, happy: 0.04, mouthOpen: 0, gazeY: -0.22, gazeX: 0.32 },
  surprised: { smile: 0.00, brow: 0.82, happy: 0.14, mouthOpen: 0.44, gazeY: 0.10 },
};

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

export function createAvatar(canvas) {
  const ctx = canvas.getContext('2d');
  const image = new Image();
  let loaded = false;
  image.onload = () => { loaded = true; draw(); };
  image.onerror = () => { loaded = false; };
  image.src = IMG_SRC;

  const target = { blink: 0, gazeX: 0, gazeY: 0, smile: 0, mouthOpen: 0, brow: 0, headTilt: 0, happy: 0 };
  const cur = { ...target };
  let emotion = 'calm';
  let t = 0, blinkAt = 3 + Math.random() * 3, blinkT = -1;
  let wander = Math.random() * 10;
  let speakLeft = 0, syllable = 0, syllableF = 3.6;
  let disposed = false;
  let dpr = 1, cw = 132, ch = 176;

  function resize() {
    if (disposed) return;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    cw = Math.max(1, canvas.clientWidth || 132);
    ch = Math.max(1, canvas.clientHeight || 176);
    canvas.width = Math.round(cw * dpr);
    canvas.height = Math.round(ch * dpr);
    draw();
  }

  function ellipse(x, y, rx, ry, fill, alpha = 1) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.beginPath();
    ctx.ellipse(x, y, Math.max(0.5, rx), Math.max(0.5, ry), 0, 0, Math.PI * 2);
    ctx.fillStyle = fill;
    ctx.fill();
    ctx.restore();
  }

  function draw() {
    if (disposed) return;
    const W = canvas.width, H = canvas.height;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, W, H);
    if (!loaded) return;

    const breath = Math.sin(t * 1.05) * 0.004;
    const tilt = cur.headTilt * 0.035;
    ctx.save();
    ctx.translate(W / 2, H * 0.86);
    ctx.rotate(tilt);
    ctx.scale(1 + breath, 1 - breath * 0.6);
    ctx.translate(-W / 2, -H * 0.86);
    ctx.drawImage(image,
      CROP.x * image.width, CROP.y * image.height, CROP.w * image.width, CROP.h * image.height,
      0, 0, W, H);
    ctx.restore();

    // --- 实时面部驱动叠加（保持极轻，不破坏原插画） ---
    const px = (v) => v * W, py = (v) => v * H;
    const rx = EYE_RX * W * 1.08, ry = EYE_RY * H * 1.10;

    // 眨眼：肤色眼睑覆盖 + 下缘睫毛线
    const blink = clamp(cur.blink, 0, 1);
    if (blink > 0.01) {
      for (const [ex, ey] of EYES) {
        ellipse(px(ex), py(ey), rx * 1.02, ry * 1.02, '#F6E3CC', blink * 0.94);
      }
      ctx.save();
      ctx.globalAlpha = blink * 0.55;
      ctx.strokeStyle = '#8B6A56';
      ctx.lineWidth = Math.max(1, W * 0.011);
      for (const [ex, ey] of EYES) {
        ctx.beginPath();
        ctx.moveTo(px(ex) - rx * 0.85, py(ey) + ry * 0.15);
        ctx.quadraticCurveTo(px(ex), py(ey) + ry * 0.75, px(ex) + rx * 0.85, py(ey) + ry * 0.15);
        ctx.stroke();
      }
      ctx.restore();
    }

    // 视线：虹膜内高光微移
    const gx = clamp(cur.gazeX, -1, 1), gy = clamp(cur.gazeY, -1, 1);
    if (Math.abs(gx) + Math.abs(gy) > 0.02 && blink < 0.4) {
      for (const [ex, ey] of EYES) {
        ellipse(px(ex + gx * 0.008), py(ey + gy * 0.006), rx * 0.16, ry * 0.16, '#FFFFFF', 0.55);
      }
    }

    // 腮红：happy 提升羽化浓度
    const happy = clamp(cur.happy, 0, 1);
    if (happy > 0.05) {
      for (const [bx, by] of CHEEKS) {
        const g = ctx.createRadialGradient(px(bx), py(by), 0, px(bx), py(by), W * 0.075);
        g.addColorStop(0, `rgba(240,155,145,${0.10 + happy * 0.20})`);
        g.addColorStop(1, 'rgba(240,155,145,0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.ellipse(px(bx), py(by), W * 0.075, H * 0.038, 0, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // 说话口型：原图已张嘴微笑，叠加极淡的玫瑰色开合
    const mo = clamp(cur.mouthOpen + (cur.smile > 0.6 ? 0.04 : 0), 0, 1);
    if (mo > 0.03) {
      ellipse(px(MOUTH[0]), py(MOUTH[1]) + H * 0.004,
        W * (0.012 + mo * 0.016), H * (0.006 + mo * 0.014), 'rgba(168,92,84,0.55)', 0.55);
    }

    // 眉毛上扬：极淡的弧线
    if (cur.brow > 0.35) {
      ctx.save();
      ctx.globalAlpha = (cur.brow - 0.35) * 0.22;
      ctx.strokeStyle = '#7C6047';
      ctx.lineWidth = Math.max(1, W * 0.008);
      for (const [ex, ey] of EYES) {
        ctx.beginPath();
        ctx.moveTo(px(ex) - rx * 0.8, py(ey) - ry * 2.0);
        ctx.quadraticCurveTo(px(ex), py(ey) - ry * (2.2 + cur.brow * 0.5), px(ex) + rx * 0.8, py(ey) - ry * 2.0);
        ctx.stroke();
      }
      ctx.restore();
    }
  }

  function drive(params = {}) {
    if (disposed) return;
    const p = params || {};
    for (const k of Object.keys(target)) {
      if (p[k] != null) target[k] = clamp(Number(p[k]) || 0, -1, 1);
    }
  }

  function say(text = '') {
    if (disposed) return;
    speakLeft = clamp(0.55 + String(text).length * 0.13, 0.55, 4.2);
    syllableF = 3.2 + Math.random() * 2.2;
    syllable = 0;
  }

  function setEmotion(name) {
    if (disposed) return;
    emotion = EMOTIONS[name] ? name : 'calm';
  }

  function update(dt) {
    if (disposed) return;
    const d = clamp(dt || 0, 0, 0.1);
    t += d;
    const emo = EMOTIONS[emotion];
    const k = 1 - Math.exp(-9 * d);
    for (const key of Object.keys(cur)) {
      const goal = (target[key] || 0) + (emo[key] || 0);
      cur[key] += (clamp(goal, -1, 1) - cur[key]) * k;
    }

    // 自动眨眼 3~6s 一次，持续约 120ms
    blinkAt -= d;
    if (blinkAt <= 0) { blinkT = 0; blinkAt = 3 + Math.random() * 3; }
    let autoBlink = 0;
    if (blinkT >= 0) {
      blinkT += d;
      autoBlink = blinkT < 0.12 ? Math.sin((blinkT / 0.12) * Math.PI) : 0;
      if (blinkT > 0.14) blinkT = -1;
    }
    // 视线缓慢游移
    wander += d;
    const wanderX = Math.sin(wander * 0.47) * 0.12 + Math.sin(wander * 0.19) * 0.06;
    const wanderY = Math.sin(wander * 0.31) * 0.05;
    // 说话口型 2~6Hz，结束后归零
    let speakMo = 0;
    if (speakLeft > 0) {
      speakLeft -= d;
      syllable += d * syllableF;
      speakMo = clamp((Math.sin(syllable * Math.PI * 2) * 0.5 + 0.5) * 0.55, 0, 1);
    }
    const finalBlink = Math.max(cur.blink, autoBlink);
    const finalGazeX = clamp(cur.gazeX + wanderX, -1, 1);
    const finalGazeY = clamp(cur.gazeY + wanderY, -1, 1);
    const finalMo = Math.max(cur.mouthOpen, speakMo);
    const snapshot = { ...cur };
    Object.assign(cur, { blink: finalBlink, gazeX: finalGazeX, gazeY: finalGazeY, mouthOpen: finalMo });
    draw();
    Object.assign(cur, snapshot);
  }

  function dispose() {
    if (disposed) return;
    disposed = true;
    image.onload = image.onerror = null;
  }

  resize();
  const api = { drive, say, setEmotion, update, resize, dispose };
  Object.defineProperty(api, 'canvas', { value: canvas, enumerable: false });
  return api;
}
