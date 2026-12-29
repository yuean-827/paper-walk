// 纸间行走 · 程序合成纸张音效（纯 Web Audio，无外部音频文件 / 采样 / 网络请求，无依赖）
//
// 单次 flutter 的合成链路：
//   共享 1 s 白噪声 AudioBuffer（随机偏移截取，不重复分配）
//     ├─ 主扑动层：噪声 → 带通(f0, Q) → 4–7 ms 起音 + 指数衰减（总长 55–90 ms）──┐
//     ├─ 纸边高频层：噪声 → 带通(≈2×f0, Q≈0.9) → 稍慢起音的快衰减（干脆"纸边"）  │
//     ├─ 落纸低频层：噪声 → 低通(360–700 Hz) → 快衰减；叠一层短促正弦"轻落"       ├→ 声部 bus
//     ├─ 空腔共鸣层：仅 bridge / house，噪声 → 高 Q 带通(610 / 430 Hz)             │      │
//     └─ 二次回弹层 ×1–2：间隔 25–45 ms 的更短、更轻、略高的小扑动（纸片回弹颤动）┘      ▼
//        voices → masterGain(0.35) → 高通(60 Hz 防隆隆) → DynamicsCompressor → destination
//
// 生命周期：每次触发只创建一次性短节点（源 / 滤波器 / 包络），最后一个源 onended 时整条链
// disconnect（另有定时器兜底），因此连续 40 次快速触发也不会累积节点。unlock() 之前不创建
// AudioContext；无 Web Audio 时所有方法静默降级、不抛异常。

const MASTER_GAIN = 0.35;  // 总输出增益
const NOISE_SECONDS = 1.0; // 共享白噪声缓冲时长（秒）
const PITCH_JITTER = 0.08; // 基频 / 滤波中心频率随机偏移 ±8%
const MAX_LEVEL = 1.5;     // intensity 上限
const MAX_VOICES = 64;     // 同时存活的声部硬上限（仅防失控循环；正常的 40 连点全部可发声）
const CROWD_KNEE = 3;      // 超过该并发声部数后，新声部按 CROWD_STEP 线性压低音量，避免叠加过响/削波
const CROWD_STEP = 0.10;

// 每种地块的扑动"音色配方"（叠加 ±8% 随机偏移与 intensity 调节之前的基准值）
// freq 主带通中心 Hz · q 主共振 · dur 主噪声突发 s · attack 起音 s
// hi / hiMul 纸边高频层（相对增益 / 中心频率相对 f0 的倍数）
// low / lowFreq 落纸低频层（相对增益 / 低通截止 Hz）
// thump / thumpFreq 落纸正弦层（相对增益 / 起始 Hz，0 表示不用）
// cav / cavFreq / cavQ 空腔共鸣层 · sec / secN 二次回弹（相对增益 / 个数）
// decay 衰减时长倍数 · gain 该 kind 的总增益
const KINDS = {
  path:   { freq: 1550, q: 1.00, dur: 0.070, attack: 0.0050, hi: 0.30, hiMul: 2.15, low: 0.30, lowFreq: 480, thump: 0.14, thumpFreq: 150, cav: 0.00, cavFreq: 0,   cavQ: 1.0, sec: 0.26, secN: 2, decay: 1.00, gain: 0.92 },
  hill:   { freq: 980,  q: 0.85, dur: 0.078, attack: 0.0060, hi: 0.16, hiMul: 1.90, low: 0.52, lowFreq: 360, thump: 0.26, thumpFreq: 112, cav: 0.00, cavFreq: 0,   cavQ: 1.0, sec: 0.22, secN: 1, decay: 1.10, gain: 1.00 },
  tree:   { freq: 2750, q: 1.35, dur: 0.064, attack: 0.0035, hi: 0.42, hiMul: 1.75, low: 0.12, lowFreq: 700, thump: 0.04, thumpFreq: 190, cav: 0.00, cavFreq: 0,   cavQ: 1.0, sec: 0.34, secN: 2, decay: 0.88, gain: 0.86 },
  house:  { freq: 1750, q: 1.15, dur: 0.070, attack: 0.0050, hi: 0.24, hiMul: 2.05, low: 0.40, lowFreq: 420, thump: 0.22, thumpFreq: 132, cav: 0.14, cavFreq: 430, cavQ: 4.5, sec: 0.24, secN: 2, decay: 1.00, gain: 0.95 },
  bridge: { freq: 1320, q: 1.45, dur: 0.074, attack: 0.0060, hi: 0.22, hiMul: 2.10, low: 0.26, lowFreq: 500, thump: 0.12, thumpFreq: 140, cav: 0.34, cavFreq: 610, cavQ: 7.0, sec: 0.26, secN: 2, decay: 1.06, gain: 0.98 },
  river:  { freq: 1120, q: 0.62, dur: 0.080, attack: 0.0110, hi: 0.10, hiMul: 1.80, low: 0.34, lowFreq: 400, thump: 0.07, thumpFreq: 120, cav: 0.00, cavFreq: 0,   cavQ: 1.0, sec: 0.20, secN: 2, decay: 1.04, gain: 0.84 },
  meadow: { freq: 2050, q: 0.95, dur: 0.072, attack: 0.0070, hi: 0.34, hiMul: 2.25, low: 0.20, lowFreq: 520, thump: 0.09, thumpFreq: 165, cav: 0.00, cavFreq: 0,   cavQ: 1.0, sec: 0.30, secN: 2, decay: 0.96, gain: 0.88 },
};

const clamp = (v, lo, hi) => (v < lo ? lo : v > hi ? hi : v);
const rnd = () => Math.random();

// 仅在真正需要时读取宿主环境的 AudioContext 构造器（含 Safari 旧前缀）
function getAudioContextCtor() {
  const g = typeof window !== 'undefined' ? window : (typeof globalThis !== 'undefined' ? globalThis : null);
  if (!g) return null;
  return g.AudioContext || g.webkitAudioContext || null;
}

export function createPaperAudio() {
  let ctx = null;         // 懒创建：unlock() 之前保持 null
  let noiseBuf = null;    // 共享 1 s 白噪声
  let masterGain = null;  // 总增益 0.35
  let hp = null;          // 60 Hz 高通，去掉次声/隆隆
  let compressor = null;  // 总线压缩器，防止多次叠加削波
  let muted = false;
  let disposed = false;
  let activeVoices = 0;   // 正在发声（尚未 cleanup）的声部数
  let lastPitch = 0;      // 上一次的音高随机因子，用于保证逐次不同

  // ±8% 随机音高因子；若与上一次几乎相同则重掷，保证"每次都不一样"
  function nextPitchRand() {
    let r = 1;
    for (let i = 0; i < 6; i++) {
      r = 1 + (rnd() * 2 - 1) * PITCH_JITTER;
      if (Math.abs(r - lastPitch) > 0.012) break;
    }
    lastPitch = r;
    return r;
  }

  // 建立主输出链路与共享噪声缓冲（不创建 AudioContext 本身）
  function buildGraph() {
    // 共享 1 s 单声道白噪声：每次触发按随机偏移截取几十毫秒，避免重复分配大 buffer
    const len = Math.max(256, Math.floor(ctx.sampleRate * NOISE_SECONDS));
    noiseBuf = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = noiseBuf.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = rnd() * 2 - 1;

    // 主链路：声部 bus → masterGain(0.35) → 高通(60 Hz) → 压缩器（末级限幅）→ destination
    masterGain = ctx.createGain();
    masterGain.gain.value = muted ? 0 : MASTER_GAIN;

    hp = ctx.createBiquadFilter();
    hp.type = 'highpass';
    hp.frequency.value = 60;
    hp.Q.value = 0.7;

    compressor = ctx.createDynamicsCompressor();
    compressor.threshold.value = -10; // dB：单声部峰值（约 -16 dBFS）基本不触发，保持轻柔动态
    compressor.knee.value = 10;
    compressor.ratio.value = 12;      // 接近限幅：压住多次连点叠加时的峰值，输出不削波
    compressor.attack.value = 0.002;
    compressor.release.value = 0.12;

    masterGain.connect(hp);
    hp.connect(compressor);
    compressor.connect(ctx.destination);
  }

  // 首次用户手势中调用：懒创建 AudioContext 并 resume；可重复调用且幂等
  function unlock() {
    if (disposed) return false;
    if (!ctx) {
      const AC = getAudioContextCtor();
      if (!AC) return false; // 无 Web Audio：静默降级
      try {
        ctx = new AC({ latencyHint: 'interactive' });
      } catch (e1) {
        try { ctx = new AC(); } catch (e2) { ctx = null; return false; }
      }
      try {
        buildGraph();
      } catch (e) {
        try { if (ctx && ctx.close) ctx.close(); } catch (e3) { /* 忽略 */ }
        ctx = null; noiseBuf = null; masterGain = null; hp = null; compressor = null;
        return false;
      }
    }
    if (ctx.state !== 'running' && ctx.state !== 'closed' && typeof ctx.resume === 'function') {
      try {
        const p = ctx.resume();
        if (p && typeof p.catch === 'function') p.catch(() => {});
      } catch (e) { /* 非手势环境中可能被拒绝：忽略，等待下一次 unlock */ }
    }
    return true;
  }

  // 能否发声：未销毁、未静音、上下文已解锁且正在运行、声部数未超限
  function canPlay() {
    return !disposed && !muted && !!ctx && ctx.state === 'running' && !!noiseBuf && !!masterGain && activeVoices < MAX_VOICES;
  }

  // 为一次触发创建声部 bus 与节点清单
  function beginVoice() {
    const bus = ctx.createGain();
    bus.gain.value = 1;
    bus.connect(masterGain);
    activeVoices++;
    // tr 记录"最晚结束的源"，用于挂 onended 做整链回收
    return { bus, nodes: [], tr: { src: null, end: 0 } };
  }

  // 注册回收：最后一个源 onended 时断开整条链；若上下文被挂起导致 onended 不触发，由定时器兜底
  function finishVoice(voice, t0) {
    const { bus, nodes, tr } = voice;
    let done = false;
    let timer = 0;
    const cleanup = () => {
      if (done) return;
      done = true;
      if (timer && typeof clearTimeout === 'function') { clearTimeout(timer); timer = 0; }
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        try { n.onended = null; } catch (e) { /* 忽略 */ }
        try { n.disconnect(); } catch (e) { /* 已断开 */ }
      }
      nodes.length = 0;
      try { bus.disconnect(); } catch (e) { /* 已断开 */ }
      activeVoices = activeVoices > 0 ? activeVoices - 1 : 0;
    };
    if (tr.src) {
      tr.src.onended = cleanup;
      const ms = Math.max(150, (tr.end - t0 + 0.35) * 1000);
      try { timer = setTimeout(cleanup, ms); } catch (e) { timer = 0; }
    } else {
      cleanup(); // 没有任何层被建出来（例如调度中途异常）
    }
  }

  // 一条"噪声 → 双二阶滤波 → 指数衰减包络"支路，接到声部 bus 上
  // o: { t 起始时刻, dur 包络总长 s, attack 起音 s, peak 包络峰值, type 滤波类型, freq Hz, q, rate 播放速率 }
  function noiseChain(tr, nodes, bus, o) {
    const { t, dur, attack, peak, type, freq, q, rate } = o;
    const r = rate === undefined ? 1 : rate;

    const src = ctx.createBufferSource();
    src.buffer = noiseBuf;
    src.loop = false;
    src.playbackRate.value = r;

    const flt = ctx.createBiquadFilter();
    flt.type = type;
    flt.frequency.value = clamp(freq, 40, Math.min(16000, ctx.sampleRate * 0.45));
    flt.Q.value = q;

    // 包络：0 → 线性快起音到 peak → 指数衰减到 0.0001（指数衰减听感最接近纸片能量耗散）
    const env = ctx.createGain();
    const g = env.gain;
    g.setValueAtTime(0.0001, t);
    g.linearRampToValueAtTime(Math.max(0.0002, peak), t + attack);
    g.exponentialRampToValueAtTime(0.0001, t + dur);

    src.connect(flt);
    flt.connect(env);
    env.connect(bus);

    // 从 1 s 噪声缓冲前 0.6 s 内随机取起点：每声噪声纹理不同，且任何层（≤0.17 s）都不会越界
    const offset = rnd() * 0.6;
    const endT = t + dur + 0.02;
    src.start(t, offset, dur + 0.02);
    src.stop(endT);

    nodes.push(src, flt, env);
    if (endT >= tr.end) { tr.end = endT; tr.src = src; }
  }

  // 落纸"轻落"正弦层：频率快速下滑 + 60–85 ms 紧促指数衰减，只给一点点纸板落地的实体感，不做低频轰鸣
  function thumpChain(tr, nodes, bus, t, freq, peak, dur) {
    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, t);
    osc.frequency.exponentialRampToValueAtTime(Math.max(50, freq * 0.68), t + dur);

    const env = ctx.createGain();
    const g = env.gain;
    g.setValueAtTime(0.0001, t);
    g.linearRampToValueAtTime(Math.max(0.001, peak), t + 0.007);
    g.exponentialRampToValueAtTime(0.0001, t + dur);

    osc.connect(env);
    env.connect(bus);
    const endT = t + dur + 0.02;
    osc.start(t);
    osc.stop(endT);

    nodes.push(osc, env);
    if (endT >= tr.end) { tr.end = endT; tr.src = osc; }
  }

  // 一次折叠扑动：intensity 0..1.5 控制音量与亮度；kind ∈ path/hill/tree/house/bridge/river/meadow
  function flutter(intensity = 1, kind = 'hill') {
    if (!canPlay()) return;

    const raw = Number(intensity);
    const lvl = clamp(Number.isFinite(raw) ? raw : 1, 0, MAX_LEVEL);
    if (lvl < 0.02) return; // intensity≈0：视为静音

    const cfg = Object.prototype.hasOwnProperty.call(KINDS, kind) ? KINDS[kind] : KINDS.hill;
    const t0 = ctx.currentTime + 0.002;

    // 逐次随机的音高：严格落在基准 f0 的 ±8% 内，且与上一次不同
    const f0 = cfg.freq * nextPitchRand();
    // 音量：0.08 → 1.01 倍（lvl 0 → 1.5），再乘以并发衰减系数（声部越多越轻，叠加不爆音）
    // 亮度：高频层与二次回弹的增益随 lvl 上升；f0 本身不受 lvl 影响，严格保持在 ±8% 内
    const crowd = 1 / (1 + CROWD_STEP * Math.max(0, activeVoices - CROWD_KNEE));
    const amp = cfg.gain * (0.08 + 0.62 * lvl) * crowd;
    const tone = 0.78 + 0.2 * lvl;

    let voice = null;
    try {
      voice = beginVoice();
      const { bus, nodes, tr } = voice;

      // 1) 主扑动层：噪声 → 带通(f0, Q) → 起音 4–7 ms → 指数衰减；突发总长钳制在 55–90 ms
      const dur = clamp(cfg.dur * (0.88 + rnd() * 0.24), 0.055, 0.090);
      const attack = cfg.attack * (0.8 + rnd() * 0.4);
      noiseChain(tr, nodes, bus, {
        t: t0, dur, attack,
        peak: amp,
        type: 'bandpass',
        freq: f0,
        q: cfg.q * (0.9 + rnd() * 0.2),
        rate: 1 + (rnd() - 0.5) * 0.06,
      });

      // 2) 纸边高频层：更高的带通（≈2×f0），稍慢起音 → 干燥的"嚓"声，让质感更像干纸而非闷响
      noiseChain(tr, nodes, bus, {
        t: t0 + 0.001,
        dur: dur * 0.92,
        attack: attack * 1.6,
        peak: Math.max(0.005, amp * cfg.hi * tone * (0.85 + rnd() * 0.3)),
        type: 'bandpass',
        freq: f0 * cfg.hiMul * (1 + (rnd() - 0.5) * 0.08),
        q: 0.9,
        rate: 1 + rnd() * 0.1,
      });

      // 3) 落纸低频层：噪声 → 低通(低截止) → 快衰减（≤100 ms），给出纸片拍在书页上的"厚度"
      noiseChain(tr, nodes, bus, {
        t: t0 + 0.001,
        dur: clamp(dur * cfg.decay, 0.050, 0.100),
        attack: 0.008 + rnd() * 0.004,
        peak: Math.max(0.005, amp * cfg.low * (0.85 + rnd() * 0.3)),
        type: 'lowpass',
        freq: cfg.lowFreq * (0.9 + rnd() * 0.2),
        q: 0.7,
        rate: 0.9 + rnd() * 0.15,
      });

      // 3b) 落纸正弦"轻落"层：60–85 ms 内快速下滑衰减，只留一点点实体感
      if (cfg.thump > 0.02) {
        const tf = cfg.thumpFreq * (1 + (rnd() - 0.5) * 0.10);
        const tdur = 0.060 + rnd() * 0.025;
        thumpChain(tr, nodes, bus, t0 + 0.002, tf, amp * cfg.thump * (0.85 + rnd() * 0.3), tdur);
      }

      // 4) 空腔共鸣层（bridge 明显、house 轻微）：噪声直接激励高 Q 带通，带一点"空箱/桥洞"的共鸣尾音
      if (cfg.cav > 0.02) {
        noiseChain(tr, nodes, bus, {
          t: t0,
          dur: clamp(dur * 1.3, 0.070, 0.105),
          attack: 0.006 + rnd() * 0.004,
          peak: Math.max(0.004, amp * cfg.cav),
          type: 'bandpass',
          freq: cfg.cavFreq * (1 + (rnd() - 0.5) * 0.10),
          q: cfg.cavQ,
        });
      }

      // 5) 二次回弹层：主突发后 25–45 ms 起再叠 1–2 个更短、更轻、中心频率略高的小扑动，模拟纸片回弹颤动
      let secN = cfg.secN;
      if (lvl < 0.4) secN = Math.min(secN, 1);          // 轻触时只回弹一次
      if (activeVoices >= 14) secN = Math.min(secN, 1); // 多声部叠加时减负（节点数与能量都更省）
      if (activeVoices >= 24) secN = 0;
      let gap = 0;
      for (let i = 0; i < secN; i++) {
        gap += 0.025 + rnd() * 0.020; // 与上一声的间隔 25–45 ms
        const sdur = clamp(cfg.dur * (0.40 + rnd() * 0.18), 0.026, 0.050);
        const speak = amp * cfg.sec * (0.8 - 0.3 * i) * (0.8 + rnd() * 0.4) * tone;
        noiseChain(tr, nodes, bus, {
          t: t0 + gap,
          dur: sdur,
          attack: 0.002 + rnd() * 0.002,
          peak: Math.max(0.004, speak),
          type: 'bandpass',
          freq: f0 * (1.16 + 0.26 * i + rnd() * 0.12),
          q: cfg.q * 1.1,
          rate: 1 + rnd() * 0.12,
        });
      }
    } catch (e) {
      // 任何调度异常都只影响本次触发，静默忽略
    } finally {
      if (voice) finishVoice(voice, t0);
    }
  }

  // 极轻的脚步 / 鞋底蹭过纸面的摩擦声：一次 20–32 ms 的低声压带通噪声，约 60% 概率带一个更轻的拖尾
  function step() {
    if (!canPlay()) return;
    const t0 = ctx.currentTime + 0.002;
    const f = 1850 * nextPitchRand() * (0.9 + rnd() * 0.2); // 同样 ±8% 基准抖动
    let voice = null;
    try {
      voice = beginVoice();
      const { bus, nodes, tr } = voice;

      noiseChain(tr, nodes, bus, {
        t: t0,
        dur: 0.020 + rnd() * 0.012,
        attack: 0.004 + rnd() * 0.003,
        peak: 0.055 + rnd() * 0.035,
        type: 'bandpass',
        freq: f,
        q: 0.8,
        rate: 0.95 + rnd() * 0.15,
      });

      if (rnd() < 0.6) {
        noiseChain(tr, nodes, bus, {
          t: t0 + 0.016 + rnd() * 0.012,
          dur: 0.016 + rnd() * 0.010,
          attack: 0.003 + rnd() * 0.002,
          peak: 0.025 + rnd() * 0.022,
          type: 'bandpass',
          freq: f * (1.2 + rnd() * 0.35),
          q: 1.0,
          rate: 1 + rnd() * 0.12,
        });
      }
    } catch (e) {
      // 静默忽略
    } finally {
      if (voice) finishVoice(voice, t0);
    }
  }

  // 静音开关：同时让正在发声的尾音在 ~40 ms 内淡出 / 淡入
  function setMuted(v) {
    muted = !!v;
    if (ctx && masterGain) {
      const t = ctx.currentTime;
      try {
        masterGain.gain.cancelScheduledValues(t);
        masterGain.gain.setTargetAtTime(muted ? 0 : MASTER_GAIN, t, 0.015);
      } catch (e) {
        try { masterGain.gain.value = muted ? 0 : MASTER_GAIN; } catch (e2) { /* 忽略 */ }
      }
    }
  }

  // 彻底释放：停止所有声音、关闭上下文；之后所有方法均为空操作
  function dispose() {
    if (disposed) return;
    disposed = true;
    muted = true;
    if (ctx) {
      try { if (masterGain) masterGain.gain.value = 0; } catch (e) { /* 忽略 */ }
      try {
        if (typeof ctx.close === 'function' && ctx.state !== 'closed') {
          const p = ctx.close();
          if (p && typeof p.catch === 'function') p.catch(() => {});
        }
      } catch (e) { /* 忽略 */ }
    }
    ctx = null;
    noiseBuf = null;
    masterGain = null;
    hp = null;
    compressor = null;
  }

  return {
    unlock,
    flutter,
    step,
    setMuted,
    get muted() { return muted; },
    dispose,
  };
}
