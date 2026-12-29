/**
 * 《纸间行走》· 波函数坍缩（WFC）地块选择模块
 * ---------------------------------------------------------------------------
 * 纯 JS、零依赖、ESM；稀疏 Map 存储，坐标可为任意整数（含负数），支持无限地图。
 *
 * 边缘匹配规则（唯一硬约束，标签相等即匹配）：
 *   格 (x,y).edges.e === 格 (x+1,y).edges.w
 *   格 (x,y).edges.s === 格 (x,y+1).edges.n
 *
 * 标签只有三种：
 *   'flat'  —— 空白地面边，只与 'flat' 相接（草甸 / 山丘 / 纸树 / 小屋之间任意拼接）
 *   'path'  —— 小径，只与 'path' 相接；桥面两端也标 'path'，因此小径可接桥
 *   'water' —— 河流，只与 'water' 相接；桥下两端标 'water'，因此河流可穿桥
 *
 * 无断头路的结构性保证：
 *   - 所有 path-* 变体至少有 2 条 'path' 边（没有单边"尽头"变体）；
 *   - 所有 river-* 变体至少有 2 条 'water' 边（直行 / 90° 转弯 / 支流汇合的丁字口）；
 *   - bridge-* 变体同时带 2 条 'path' 边与 2 条 'water' 边（小径跨河，二者都不断）。
 *   因此任何小径 / 河流连通块都只能闭合成环或一直延伸到未坍缩的地图前沿，
 *   不会出现孤立碎片或断头路。
 *
 * 算法：
 *   - 域用 N_TILES 位位掩码表示（地块总数 ≤ 31）；坍缩后的约束传播是 AC-3（队列 + 预计算支持表），只访问受影响的邻域；
 *   - 抽样顺序 = 加权不放回随机排列（mulberry32 种子随机数，可复现）；
 *   - 软约束（不影响候选域，只调权重）：山丘 / 纸树 / 小屋不在任意方向（含对角线）连成 3 个，
 *     且 8 邻域内不超过 3 个装饰地块——草甸与装饰地块边标签完全相同，始终可作替代，故不会制造冲突；
 *   - 冲突处理：候选尝试带回滚；目标格所有候选都失败时（随机顺序下极少数死局），
 *     以目标格为中心逐级放大一个方形邻域并"清空重铺"（区域内非强制格复位后逐格重新落子 + 传播），
 *     重铺成功后把区域内的旧格通过 onRevise 回调通知调用方；最后一档（整张已探索地图、忽略强制格）
 *     保证目标格必然能落下，因此任何情况下都不会抛异常、不会返回违反边缘匹配的 id。
 */

// ============================================================================
// 1. 地块定义
// ============================================================================

/** 'NESW' 子序列 → 边标签对象（未列出的方向为 'flat'） */
function mkEdges(dirs, label) {
  const edges = { n: 'flat', e: 'flat', s: 'flat', w: 'flat' };
  for (let i = 0; i < dirs.length; i++) edges[dirs[i].toLowerCase()] = label;
  return edges;
}

// 权重只决定相对比例（实测落成占比约为：草甸 40%、小径 27%、山丘/纸树各 10%、河流 7%、小屋 4%、桥 2%）
// 名称按 N、E、S、W 的固定次序书写，例如 'NS' = 南北直行，'NE' = 北-东转弯，'NES' = 丁字路口
const PATH_VARIANTS = [
  ['NS', 0.42], ['EW', 0.42],                                            // 直行
  ['NE', 0.3], ['NW', 0.3], ['SE', 0.3], ['SW', 0.3],                    // 转弯
  ['NES', 0.09], ['NEW', 0.09], ['NSW', 0.09], ['ESW', 0.09],            // 丁字路口（较少）
  ['NESW', 0.03],                                                        // 十字路口（罕见）
];
const RIVER_VARIANTS = [
  ['NS', 0.072], ['EW', 0.072],                                          // 直行
  ['NE', 0.038], ['NW', 0.038], ['SE', 0.038], ['SW', 0.038],            // 转弯
  ['NES', 0.02], ['NEW', 0.02], ['NSW', 0.02], ['ESW', 0.02],            // 支流汇合（较少）
  ['NESW', 0.006],                                                       // 四向汇合（极罕见）
];
const BRIDGE_VARIANTS = [
  // 桥：小径南北跨河（河水东西流） / 小径东西跨河（河水南北流）
  ['NS', 0.14, { n: 'path', e: 'water', s: 'path', w: 'water' }],
  ['EW', 0.14, { n: 'water', e: 'path', s: 'water', w: 'path' }],
];
const FLAT_VARIANTS = [
  // [id, kind, weight, height]
  ['meadow', 'meadow', 5.4, 0.08],
  ['hill', 'hill', 1.5, 0.85],
  ['tree', 'tree', 1.45, 0.6],
  ['house', 'house', 0.7, 0.42],
];

/**
 * 地块表。每项：{ id, kind, weight, height, edges:{n,e,s,w} }
 *  - kind   ：去掉朝向后缀的地块种类（'path' | 'river' | 'bridge' | 'meadow' | 'hill' | 'tree' | 'house'）
 *  - weight ：抽样权重
 *  - height ：0..1 的相对高度（0 = 贴书页水面/凹槽，1 = 最高的立体纸层），供主程序做垂直偏移
 *  - edges  ：四边标签，取值见 EDGE_LABELS
 */
export const TILES = [];
(function buildTiles() {
  for (const [dirs, weight] of PATH_VARIANTS) {
    TILES.push({ id: `path-${dirs}`, kind: 'path', weight, height: 0.14, edges: mkEdges(dirs, 'path') });
  }
  for (const [dirs, weight] of RIVER_VARIANTS) {
    TILES.push({ id: `river-${dirs}`, kind: 'river', weight, height: 0.02, edges: mkEdges(dirs, 'water') });
  }
  for (const [dirs, weight, edges] of BRIDGE_VARIANTS) {
    TILES.push({ id: `bridge-${dirs}`, kind: 'bridge', weight, height: 0.34, edges });
  }
  for (const [id, kind, weight, height] of FLAT_VARIANTS) {
    TILES.push({ id, kind, weight, height, edges: mkEdges('', 'flat') });
  }
})();

/** 所有合法边标签 */
export const EDGE_LABELS = ['flat', 'path', 'water'];

// ============================================================================
// 2. 预计算表（位掩码，地块数 ≤ 31）
// ============================================================================

const N_TILES = TILES.length; // 23
const ALL = (1 << N_TILES) - 1;
const K = 0x1000000; // key = x * K + y（|x| ≤ 2^28 且 |y| < 2^23 时在 double 中精确）
const DELTA = [-1, K, 1, -K]; // 邻格 key 偏移：N, E, S, W（y 向南增大）
const OPP = [2, 3, 0, 1]; // 对面方向
const DIR_KEYS = ['n', 'e', 's', 'w'];

const WEIGHT = TILES.map((t) => t.weight);
const KIND = TILES.map((t) => t.kind);
const DECOR = TILES.map((t) => t.kind === 'hill' || t.kind === 'tree' || t.kind === 'house');

const TILE_INDEX = new Map(TILES.map((t, i) => [t.id, i]));
/** kind → 该种类的全部地块下标（按权重降序） */
const KIND_INDEX = new Map();
for (let i = 0; i < N_TILES; i++) {
  if (!KIND_INDEX.has(KIND[i])) KIND_INDEX.set(KIND[i], []);
  KIND_INDEX.get(KIND[i]).push(i);
}
for (const arr of KIND_INDEX.values()) arr.sort((a, b) => WEIGHT[b] - WEIGHT[a]);

// 每块地每个方向上的标签位（1 << 标签下标），用于快速计算"某方向域内出现过的标签集合"
const LABEL_BIT = TILES.map((t) => DIR_KEYS.map((d) => 1 << EDGE_LABELS.indexOf(t.edges[d])));
// EDGE_MASK[dir][labelIndex] = 在 dir 边上是该标签的地块位掩码
const EDGE_MASK = [[0, 0, 0], [0, 0, 0], [0, 0, 0], [0, 0, 0]];
for (let t = 0; t < N_TILES; t++) {
  for (let d = 0; d < 4; d++) {
    EDGE_MASK[d][EDGE_LABELS.indexOf(TILES[t].edges[DIR_KEYS[d]])] |= 1 << t;
  }
}
// COMPAT[t][d] = 地块 t 在方向 d 上的邻格所允许的地块集合
const COMPAT = TILES.map((t) => {
  const row = new Int32Array(4);
  for (let d = 0; d < 4; d++) {
    row[d] = EDGE_MASK[OPP[d]][EDGE_LABELS.indexOf(t.edges[DIR_KEYS[d]])];
  }
  return row;
});

// 邻域支持表：support(d, dom) 分两半查表求并集，O(1)
const HI_BITS = N_TILES - 12;
const HI_SIZE = 1 << HI_BITS;
const SUPPORT_LO = [];
const SUPPORT_HI = [];
for (let d = 0; d < 4; d++) {
  const lo = new Int32Array(4096);
  for (let m = 1; m < 4096; m++) {
    const b = m & -m;
    lo[m] = lo[m ^ b] | COMPAT[31 - Math.clz32(b)][d];
  }
  const hi = new Int32Array(HI_SIZE);
  for (let m = 1; m < HI_SIZE; m++) {
    const b = m & -m;
    const t = 12 + (31 - Math.clz32(b));
    hi[m] = hi[m ^ b] | (t < N_TILES ? COMPAT[t][d] : 0);
  }
  SUPPORT_LO.push(lo);
  SUPPORT_HI.push(hi);
}

// 装饰地块（山丘/纸树/小屋）的"节奏规则"邻域偏移
const AXIS_A = [-1, -K, K - 1, -K - 1]; // 竖直 / 水平 / 东北-西南 / 西北-东南
const AXIS_B = [1, K, -K + 1, K + 1];
const NB8 = [-K - 1, -K, -K + 1, -1, 1, K - 1, K, K + 1];

// ============================================================================
// 3. 随机数与种子
// ============================================================================

function mulberry32(a) {
  a = a >>> 0;
  return function next() {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function normalizeSeed(seed) {
  if (typeof seed === 'number' && Number.isFinite(seed)) return Math.floor(seed) >>> 0;
  const s = String(seed);
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function popcount(v) {
  v -= (v >> 1) & 0x55555555;
  v = (v & 0x33333333) + ((v >> 2) & 0x33333333);
  return (((v + (v >> 4)) & 0x0f0f0f0f) * 0x01010101) >> 24;
}

// ============================================================================
// 4. WFC 实例
// ============================================================================

/**
 * @param {{ seed?: number|string, onRevise?: (x:number, y:number, oldId:string|null, newId:string) => void }} [opts]
 */
export function createWFC({ seed = 1, onRevise = null } = {}) {
  const seedNum = normalizeSeed(seed);
  let rng = mulberry32(seedNum);
  let salt = 0;

  let cells = new Map(); // key -> { dom:number(位掩码), tile:number(-1 未坍缩) }
  let history = []; // 成功落子的先后记录 [{ x, y, t, forced, active }]
  let histOf = new Map(); // key -> 该格当前有效的 history 条目
  let recoveryCount = 0;

  const trail = []; // 撤销日志（扁平 [cell, oldDom, ...]）
  const q = []; // AC-3 队列（复用的 key 数组）

  // ---- 撤销 / 约束传播 ------------------------------------------------------

  function rollback(start) {
    for (let j = trail.length - 2; j >= start; j -= 2) trail[j].dom = trail[j + 1];
    trail.length = start;
  }

  /**
   * 弧一致性（AC-3）迭代域缩减：只访问队列中被影响的格，不扫描全图。
   * 返回 0 表示一致；返回 -1 表示出现空域（此时调用方回滚到尝试前的状态）。
   */
  function propagate() {
    let head = 0;
    while (head < q.length) {
      const k = q[head++];
      const d0 = cells.get(k).dom;
      for (let d = 0; d < 4; d++) {
        const nk = k + DELTA[d];
        const sup = SUPPORT_LO[d][d0 & 4095] | SUPPORT_HI[d][d0 >>> 12];
        let n = cells.get(nk);
        if (n === undefined) {
          if (sup === ALL) continue;
          n = { dom: sup, tile: -1 };
          cells.set(nk, n);
          trail.push(n, ALL);
          q.push(nk);
          continue;
        }
        const nd = n.dom & sup;
        if (nd !== n.dom) {
          if (nd === 0) return -1;
          trail.push(n, n.dom);
          n.dom = nd;
          q.push(nk);
        }
      }
    }
    return 0;
  }

  // ---- 装饰地块节奏（软约束，只影响权重，不影响候选域）----------------------

  function decorRun(k, step) {
    let n = 0;
    while (n < 2) {
      const c = cells.get(k);
      if (c === undefined || c.tile < 0 || !DECOR[c.tile]) break;
      n++;
      k += step;
    }
    return n;
  }

  /** 在 key 处放装饰地块是否美观：任一方向（含两条对角线）不出现 3 连，且 8 邻域装饰数 < 4 */
  function decorPlacementOK(k) {
    let adj = 0;
    for (let i = 0; i < 8; i++) {
      const c = cells.get(k + NB8[i]);
      if (c !== undefined && c.tile >= 0 && DECOR[c.tile]) adj++;
    }
    if (adj >= 4) return false;
    for (let a = 0; a < 4; a++) {
      if (1 + decorRun(k + AXIS_A[a], AXIS_A[a]) + decorRun(k + AXIS_B[a], AXIS_B[a]) >= 3) return false;
    }
    return true;
  }

  // ---- 抽样顺序 -------------------------------------------------------------

  /**
   * 返回 dom 中全部地块的一个"加权不放回随机排列"；first 若在 dom 中则固定在首位。
   * 装饰地块在会形成 3 连或过密簇时权重置 0（草甸始终是等价候选，故域永不因此变空）。
   */
  function sampleOrder(key, dom, first) {
    const ids = [];
    const ws = [];
    const decorOK = decorPlacementOK(key);
    let total = 0;
    let m = dom;
    while (m !== 0) {
      const b = m & -m;
      m ^= b;
      const t = 31 - Math.clz32(b);
      let w = WEIGHT[t];
      if (!decorOK && DECOR[t]) w = 0;
      ids.push(t);
      ws.push(w);
      total += w;
    }
    const order = [];
    if (first >= 0 && (dom & (1 << first)) !== 0) {
      order.push(first);
      const i = ids.indexOf(first);
      total -= ws[i];
      const last = ids.length - 1;
      ids[i] = ids[last];
      ws[i] = ws[last];
      ids.pop();
      ws.pop();
    }
    while (ids.length > 0) {
      let pick = -1;
      if (total > 0) {
        let r = rng() * total;
        for (let i = 0; i < ids.length; i++) {
          r -= ws[i];
          if (r < 0) {
            pick = i;
            break;
          }
        }
      }
      if (pick < 0) {
        pick = ids.length - 1;
        for (let i = 0; i < ids.length; i++) {
          if (ws[i] > 0) {
            pick = i;
            break;
          }
        }
      }
      order.push(ids[pick]);
      total -= ws[pick];
      const last = ids.length - 1;
      ids[pick] = ids[last];
      ws[pick] = ws[last];
      ids.pop();
      ws.pop();
    }
    return order;
  }

  // ---- 落子（带回滚的候选尝试）----------------------------------------------

  /**
   * 依次尝试 order 中的地块（仅限当前域内），每次尝试后做完整约束传播；
   * 传播冲突则回滚到尝试前的状态再试下一个。成功返回地块下标，全部失败返回 -1（状态复原）。
   */
  function tryPlace(key, cell, order) {
    const baseDom = cell.dom;
    const start = trail.length;
    for (let i = 0; i < order.length; i++) {
      const t = order[i];
      if ((baseDom & (1 << t)) === 0) continue;
      cell.dom = 1 << t;
      trail.push(cell, baseDom);
      q.length = 0;
      q.push(key);
      if (propagate() === 0) {
        cell.tile = t;
        trail.length = start; // 提交：丢弃撤销日志
        return t;
      }
      rollback(start);
      cell.dom = baseDom;
    }
    return -1;
  }


  /** 对未坍缩格做一次常规坍缩（不写 history）。返回地块下标或 -1。 */
  function attemptCollapse(key, cell) {
    const dom = cell.dom;
    if (dom === 0) return -1;
    if ((dom & (dom - 1)) !== 0) return tryPlace(key, cell, sampleOrder(key, dom, -1));
    // 单例：域已被约束唯一确定，直接提交并验证一次传播
    const t = 31 - Math.clz32(dom);
    const start = trail.length;
    q.length = 0;
    q.push(key);
    if (propagate() !== 0) {
      rollback(start);
      return -1;
    }
    trail.length = start;
    cell.tile = t;
    return t;
  }

  function record(x, y, t, forced) {
    const key = x * K + y;
    const prev = histOf.get(key);
    if (prev !== undefined) prev.active = false;
    const entry = { x, y, t, forced, active: true };
    history.push(entry);
    histOf.set(key, entry);
  }

  // ---- 域计算（用于"抬起"已坍缩格 / 强制指定）--------------------------------

  /** 给定邻格域 nd，本格在方向 d 上可取的（与 nd 相容的）地块集合 */
  function allowedByNeighborDom(d, nd) {
    let labels = 0;
    let m = nd;
    while (m !== 0) {
      const b = m & -m;
      m ^= b;
      labels |= LABEL_BIT[31 - Math.clz32(b)][OPP[d]];
    }
    let allowed = 0;
    for (let l = 0; l < EDGE_LABELS.length; l++) {
      if (labels & (1 << l)) allowed |= EDGE_MASK[d][l];
    }
    return allowed;
  }

  /** 仅由四邻当前域推出的本格候选域 */
  function allowedForCell(k) {
    let dom = ALL;
    for (let d = 0; d < 4; d++) {
      const n = cells.get(k + DELTA[d]);
      if (n !== undefined) dom &= allowedByNeighborDom(d, n.dom);
    }
    return dom;
  }

  /** 抬起已坍缩格：tile 复位为 -1，dom 重算为邻格域允许的候选（不改动邻格域） */
  function liftCell(key, cell) {
    cell.tile = -1;
    cell.dom = allowedForCell(key);
    return cell.dom;
  }

  // ---- 强制指定 -------------------------------------------------------------

  /** 解析请求：精确 id，或种类名（如 'path'）；无法识别返回 null */
  function resolveRequest(id) {
    if (typeof id !== 'string') return null;
    if (TILE_INDEX.has(id)) return { t: TILE_INDEX.get(id), kind: KIND[TILE_INDEX.get(id)] };
    if (KIND_INDEX.has(id)) return { t: -1, kind: id };
    return null;
  }

  function requestSatisfied(cur, req) {
    return req.t >= 0 ? cur === req.t : KIND[cur] === req.kind;
  }

  /** 偏好顺序：指定地块 → 同种类变体 → 其余（同段内加权随机） */
  function buildForceOrder(req, dom, key) {
    const base = sampleOrder(key, dom, req.t);
    if (base.length <= 1 || req.t >= 0) return base;
    const same = [];
    const rest = [];
    for (let i = 0; i < base.length; i++) {
      if (KIND[base[i]] === req.kind) same.push(base[i]);
      else rest.push(base[i]);
    }
    return same.concat(rest);
  }

  // ---- 冲突恢复（空间邻域重建）-----------------------------------------------

  /**
   * 尝试把未坍缩格 cell 坍缩为指定地块 t（须在当前域内）并做完整约束传播。
   * 成功后传播日志保留在 trail 中（调用方可用 rollback 回退，或清空 trail 提交）；失败时状态复原。
   */
  function placeKeep(key, cell, t) {
    const dom = cell.dom;
    if ((dom & (1 << t)) === 0) return false;
    const start = trail.length;
    cell.dom = 1 << t;
    trail.push(cell, dom);
    q.length = 0;
    q.push(key);
    if (propagate() === 0) {
      cell.tile = t;
      return true;
    }
    rollback(start);
    cell.dom = dom;
    cell.tile = -1;
    return false;
  }

  /** 通知调用方：恢复过程中哪些已落子格的 id 变了（含被撤下变为 null 的格） */
  function notifyRevised(before) {
    if (typeof onRevise !== 'function') return;
    const seen = new Set();
    for (let i = 0; i < history.length; i++) {
      const e = history[i];
      if (!e.active) continue;
      const k = e.x * K + e.y;
      seen.add(k);
      const oldT = before.get(k);
      if (oldT !== e.t) {
        try {
          onRevise(e.x, e.y, oldT === undefined ? null : TILES[oldT].id, TILES[e.t].id);
        } catch (_) {
          /* 回调异常不影响内部状态 */
        }
      }
    }
    if (before.size === seen.size) return;
    before.forEach((oldT, k) => {
      if (seen.has(k)) return;
      const bx = Math.floor((k + K / 2) / K);
      const by = k - bx * K;
      try {
        onRevise(bx, by, TILES[oldT].id, null);
      } catch (_) {
        /* ignore */
      }
    });
  }

  // 逐级放大的方形重建半径（切比雪夫距离）；最后一档另行计算，覆盖整张已探索地图
  const REBUILD_RADII = [2, 3, 4, 6, 8, 12, 16, 24, 32];
  const REBUILD_TRIES = 5;
  const HARD_TRIES = 8;

  /**
   * 以 (x,y) 为中心、半径 r 的方形区域内"清空重铺"。
   *
   * 不变量（每次公开 API 返回时都成立）：对任意相邻两格 A、B，A 的候选域里每个地块都在 B 的候选域里有
   * 相容的搭档（已坍缩格候选域 = 它自己的单例）。下面每一步都保持这个不变量：
   *   1) 复位：区域内非强制格置为未坍缩、候选域放宽到 ALL 并撤下旧历史（hard=true 时连强制格一起复位）。
   *   2) 对齐：把区域内的域先从四邻拉取（∩ 支持集）到不动点，再以整个区域为源向外推播到不动点。
   *      两步都只会收紧，而且原铺法本身就是区域外的一个合法补全，所以绝不会出现空域。
   *   3) 落子：目标格先落（候选顺序：优先请求的精确地块/种类，其次加权随机），再把其余格按随机顺序
   *      逐格落子；每次落子都做完整传播，冲突则回滚重试该格别的候选。
   *   4) 提交：目标格一旦落子，当前状态即满足不变量——其余格铺满最好，铺不满就收工，
   *      未落子的格保持未坍缩（候选域已对齐、非空）。
   * 目标格在当前半径下所有候选都失败时撤销复位、返回 false（调用方放大半径重试）。
   */
  function rebuildRegion(x, y, r, req, before, hard, tries) {
    const keyT = x * K + y;
    const items = [];
    let targetItem = null;
    for (let dy = -r; dy <= r; dy++) {
      for (let dx = -r; dx <= r; dx++) {
        const kk = (x + dx) * K + (y + dy);
        let c = cells.get(kk);
        let created = false;
        if (c !== undefined && c.tile >= 0) {
          const e = histOf.get(kk);
          if (!hard && e !== undefined && e.forced) continue; // 强制格保持不动，作为固定边界
        }
        if (c === undefined) {
          c = { dom: ALL, tile: -1 };
          cells.set(kk, c);
          created = true;
        }
        const it = { key: kk, x: x + dx, y: y + dy, cell: c, created, oldT: c.tile, oldEntry: histOf.get(kk) };
        items.push(it);
        if (kk === keyT) targetItem = it;
      }
    }
    if (targetItem === null) return false; // 目标格本身是强制格（正常流程不会出现）

    const mark = trail.length;
    const abort = () => {
      rollback(mark);
      for (let i = 0; i < items.length; i++) {
        const it = items[i];
        if (it.created) {
          cells.delete(it.key);
          continue;
        }
        it.cell.tile = it.oldT;
        if (it.oldEntry !== undefined) {
          it.oldEntry.active = true;
          histOf.set(it.key, it.oldEntry);
        }
      }
      return false;
    };

    // 1) 复位
    for (let i = 0; i < items.length; i++) {
      const it = items[i];
      const c = it.cell;
      if (c.dom !== ALL) {
        trail.push(c, c.dom);
        c.dom = ALL;
      }
      c.tile = -1;
      if (it.oldEntry !== undefined) {
        it.oldEntry.active = false;
        histOf.delete(it.key);
      }
    }

    // 2) 对齐
    if (!hard) {
      const inR = new Set();
      for (let i = 0; i < items.length; i++) inR.add(items[i].key);
      const pq = [];
      for (let i = 0; i < items.length; i++) pq.push(items[i].key);
      let ph = 0;
      while (ph < pq.length) {
        const k = pq[ph++];
        const c = cells.get(k);
        const nd = allowedForCell(k);
        if (nd === 0) return abort();
        if (nd !== c.dom) {
          trail.push(c, c.dom);
          c.dom = nd;
          for (let d = 0; d < 4; d++) {
            const nk = k + DELTA[d];
            if (inR.has(nk)) pq.push(nk);
          }
        }
      }
      q.length = 0;
      for (let i = 0; i < items.length; i++) q.push(items[i].key);
      if (propagate() !== 0) return abort();
    }

    const n = items.length;
    const rest = [];
    for (let i = 0; i < n; i++) if (items[i] !== targetItem) rest.push(items[i]);
    const m = rest.length;
    const restOrd = new Array(m);
    for (let i = 0; i < m; i++) restOrd[i] = i;
    const shuffleRest = () => {
      for (let i = m - 1; i > 0; i--) {
        const j = (rng() * (i + 1)) | 0;
        const t = restOrd[i];
        restOrd[i] = restOrd[j];
        restOrd[j] = t;
      }
    };

    const commit = () => {
      trail.length = 0;
      for (let i = 0; i < n; i++) {
        const it = items[i];
        if (it.cell.tile >= 0) record(it.x, it.y, it.cell.tile, it === targetItem && req !== null);
      }
      notifyRevised(before);
      return true;
    };

    const tc = targetItem.cell;
    const tdom = tc.dom;
    const budget = 10 * n + 100;
    let spent = 0;

    for (let attempt = 0; attempt < tries; attempt++) {
      // 3) 目标格先落子
      const torder = req !== null ? buildForceOrder(req, tdom, keyT) : sampleOrder(keyT, tdom, -1);
      let okT = false;
      for (let k = 0; k < torder.length; k++) {
        const t = torder[k];
        if ((tdom & (1 << t)) === 0) continue;
        if (placeKeep(keyT, tc, t)) {
          okT = true;
          break;
        }
        tc.dom = tdom;
      }
      if (!okT) continue; // 该半径下目标格无解 → 换随机顺序重试，或换更大半径

      // 其余格随机顺序落子；铺不满时回退到"仅目标格落子"再换顺序，最多 3 轮
      const afterTarget = trail.length;
      for (let round = 0; round < 3; round++) {
        if (round > 0) {
          rollback(afterTarget);
          for (let i = 0; i < m; i++) rest[i].cell.tile = -1;
        }
        shuffleRest();
        let failed = false;
        for (let o = 0; o < m; o++) {
          const it = rest[restOrd[o]];
          const c = it.cell;
          const dom = c.dom;
          const seq = sampleOrder(it.key, dom, -1);
          let ok = false;
          for (let k = 0; k < seq.length; k++) {
            const t = seq[k];
            if ((dom & (1 << t)) === 0) continue;
            if (++spent > budget) break;
            if (placeKeep(it.key, c, t)) {
              ok = true;
              break;
            }
            c.dom = dom;
          }
          if (!ok) {
            failed = true;
            break;
          }
        }
        if (!failed || spent > budget) break;
      }
      return commit(); // 目标格已落子：无论铺满与否，当前状态都满足不变量，直接提交
    }
    return abort();
  }

  /**
   * 冲突恢复：collapse / setCollapsed 的目标格所有候选都失败时调用（进入时目标格必须未坍缩）。
   * 死局由目标格附近一小片已坍缩地块互锁造成，因此按"空间邻域"逐级放大重建：
   *   半径 2,3,4,6,8,12,16,24,32 内保留强制格（setCollapsed 指定的格）作为固定边界；
   *   最后一档覆盖整张已探索地图并忽略强制格——此时目标格没有任何外部约束，必然成功，
   *   仅作为终止性兜底，正常流程在前几档就已恢复。
   * 被改动的已落子格（包括 setCollapsed 换掉的格、重铺后不再是旧地块的格）通过
   * onRevise(x, y, oldId, newId) 通知；newId 为 null 表示该格恢复成未坍缩状态。
   */
  function recover(x, y, req, before) {
    recoveryCount++;
    const keyT = x * K + y;
    if (before === undefined) {
      before = new Map();
      for (let i = 0; i < history.length; i++) {
        const e = history[i];
        if (e.active) before.set(e.x * K + e.y, e.t);
      }
    }
    for (let s = 0; s < REBUILD_RADII.length; s++) {
      if (rebuildRegion(x, y, REBUILD_RADII[s], req, before, false, REBUILD_TRIES)) {
        return TILES[cells.get(keyT).tile].id;
      }
    }
    // 终止性兜底：整图复位重铺（忽略强制格）
    let far = 2;
    cells.forEach((c, k) => {
      const cx = Math.floor((k + K / 2) / K);
      const cy = k - cx * K;
      const dx = cx - x < 0 ? x - cx : cx - x;
      const dy = cy - y < 0 ? y - cy : cy - y;
      const d = (dx > dy ? dx : dy) + 1;
      if (d > far) far = d;
    });
    rebuildRegion(x, y, far, req, before, true, HARD_TRIES);
    const cT = cells.get(keyT);
    if (cT !== undefined && cT.tile < 0) {
      // 理论上不可达（整图无约束时目标格第一个候选必然成立）的防御：单独再落一次
      cT.dom = ALL;
      placeKeep(keyT, cT, 0);
      trail.length = 0;
    }
    const tEnd = cT !== undefined && cT.tile >= 0 ? cT.tile : 0;
    return TILES[tEnd].id;
  }

  // ---- 公开 API -------------------------------------------------------------

  function get(x, y) {
    const c = cells.get((x | 0) * K + (y | 0));
    return c !== undefined && c.tile >= 0 ? TILES[c.tile].id : null;
  }

  function isCollapsed(x, y) {
    const c = cells.get((x | 0) * K + (y | 0));
    return c !== undefined && c.tile >= 0;
  }

  function candidates(x, y) {
    const c = cells.get((x | 0) * K + (y | 0));
    const dom = c === undefined ? ALL : c.tile >= 0 ? 1 << c.tile : c.dom;
    const out = [];
    let m = dom;
    while (m !== 0) {
      const b = m & -m;
      m ^= b;
      out.push(TILES[31 - Math.clz32(b)].id);
    }
    return out;
  }

  function entropy(x, y) {
    const key = (x | 0) * K + (y | 0);
    const c = cells.get(key);
    if (c !== undefined && c.tile >= 0) return 0;
    const dom = c === undefined ? ALL : c.dom;
    if (dom === 0 || (dom & (dom - 1)) === 0) return 0;
    const decorOK = decorPlacementOK(key);
    let sum = 0;
    let m = dom;
    while (m !== 0) {
      const b = m & -m;
      m ^= b;
      const t = 31 - Math.clz32(b);
      sum += !decorOK && DECOR[t] ? 0 : WEIGHT[t];
    }
    if (sum <= 0) return 0;
    let acc = 0;
    m = dom;
    while (m !== 0) {
      const b = m & -m;
      m ^= b;
      const t = 31 - Math.clz32(b);
      const w = !decorOK && DECOR[t] ? 0 : WEIGHT[t];
      if (w > 0) acc += w * Math.log2(w);
    }
    return Math.max(0, Math.log2(sum) - acc / sum);
  }

  /** 坍缩 (x,y)（含约束传播）。已坍缩则直接返回当前 id。 */
  function collapse(x, y) {
    x = x | 0;
    y = y | 0;
    const key = x * K + y;
    let cell = cells.get(key);
    if (cell !== undefined && cell.tile >= 0) return TILES[cell.tile].id;
    if (cell === undefined) {
      cell = { dom: ALL, tile: -1 };
      cells.set(key, cell);
    }
    const t = attemptCollapse(key, cell);
    if (t >= 0) {
      record(x, y, t, false);
      return TILES[t].id;
    }
    return recover(x, y, null);
  }

  /**
   * 强制 (x,y) 为指定地块。id 可以是精确地块 id（如 'path-EW'），也可以是种类名（如 'path'）。
   * 若精确 id 与已坍缩邻格不相容，会退而求其次选择同种类的合法变体；仍不行则选其他合法地块。
   * 返回最终实际落在该格的地块 id（永远满足边缘匹配）。
   */
  function setCollapsed(x, y, id) {
    x = x | 0;
    y = y | 0;
    const req = resolveRequest(id);
    if (req === null) return collapse(x, y);
    const key = x * K + y;
    let cell = cells.get(key);
    if (cell !== undefined && cell.tile >= 0) {
      const cur = cell.tile;
      if (requestSatisfied(cur, req)) return TILES[cur].id;
      // 需要更换：先低成本"抬起"本格（邻格域保持收紧）再尝试
      const before = new Map();
      for (let i = 0; i < history.length; i++) {
        const e = history[i];
        if (e.active) before.set(e.x * K + e.y, e.t);
      }
      const prevEntry = histOf.get(key);
      if (prevEntry !== undefined) {
        prevEntry.active = false;
        histOf.delete(key);
      }
      liftCell(key, cell);
      const t = tryPlace(key, cell, buildForceOrder(req, cell.dom, key));
      if (t >= 0) {
        record(x, y, t, true);
        notifyRevised(before);
        return TILES[t].id;
      }
      // 低成本路径不可行：本格旧落子已从历史中撤下，交由恢复流程按时间倒序回溯重填
      return recover(x, y, req, before);
    }
    if (cell === undefined) {
      cell = { dom: ALL, tile: -1 };
      cells.set(key, cell);
    }
    const t = tryPlace(key, cell, buildForceOrder(req, cell.dom, key));
    if (t >= 0) {
      record(x, y, t, true);
      return TILES[t].id;
    }
    return recover(x, y, req);
  }

  return { get, collapse, setCollapsed, isCollapsed, candidates, entropy };
}

/** 便捷函数：取地块 id 的种类前缀（'path-NE' → 'path'，'meadow' → 'meadow'） */
export function tileKind(id) {
  if (typeof id !== 'string') return null;
  const i = id.indexOf('-');
  return i < 0 ? id : id.slice(0, i);
}
