/**
 * 纸间行走 · 叙事进度
 * 收集纸页碎片、点亮纸灯笼、解锁章节；本地存储不可用时静默退化为内存态。
 * 纯 ESM，零依赖。
 */

/** 章节表：按累计碎片数阈值 at 升序，五章构成一次慢慢翻页的漫步 */
export const CHAPTERS = [
  {
    id: 'c1',
    title: '第一章 · 摊开的书页',
    sub: '一片尚未落墨的白',
    at: 0,
    hint: '沿着书页的边慢慢走，先让风把空白处吹暖。',
  },
  {
    id: 'c2',
    title: '第二章 · 折起的山丘',
    sub: '折痕里长出了坡',
    at: 3,
    hint: '往有折痕的高处走一走，听听纸与纸相叠的轻响。',
  },
  {
    id: 'c3',
    title: '第三章 · 灯笼与纸屋',
    sub: '窗里亮起暖黄的光',
    at: 6,
    hint: '去纸屋门前停一停，等灯笼一盏盏亮起来再上路。',
  },
  {
    id: 'c4',
    title: '第四章 · 河流与桥',
    sub: '水声把纸页分开',
    at: 9,
    hint: '顺着水边寻一座小桥，慢慢跨到对岸去。',
  },
  {
    id: 'c5',
    title: '第五章 · 无尽的下一页',
    sub: '故事总留着下一页',
    at: 12,
    hint: '不必急着走完，随便挑一个方向，再翻一页就好。',
  },
];

const RARE_KINDS = new Set(['hill', 'house', 'bridge']);
const MAX_CARDS = 30;
const MAX_CARD_IDS = 500;
const MAX_LANTERNS = 8;
const COORD_RE = /^-?\d+,-?\d+$/;

function safeInt(v) {
  const n = Number(v);
  if (!Number.isFinite(n) || n < 0) return 0;
  return Math.min(Math.floor(n), 1e9);
}

/** 由碎片数派生的灯笼数，避免与持久化数据不一致 */
function lanternOf(f) {
  return Math.min(MAX_LANTERNS, Math.floor(safeInt(f) / 4));
}

/** 取满足 at <= 碎片数的最后一章 */
function chapterOf(f) {
  const n = safeInt(f);
  let idx = 0;
  for (let i = 0; i < CHAPTERS.length; i++) {
    if (n >= CHAPTERS[i].at) idx = i;
    else break;
  }
  return idx;
}

/** 以坐标与新格序号混合的可复现伪随机，返回 0~1 */
function hash01(gx, gz, n) {
  let h = (Math.imul(gx | 0, 374761393) + Math.imul(gz | 0, 668265263) + Math.imul(n | 0, 1442695041)) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  h = (h ^ (h >>> 16)) >>> 0;
  return (h % 10000) / 10000;
}

function normCoord(p) {
  try {
    if (!p || typeof p !== 'object') return null;
    const gx = Number(p.gx);
    const gz = Number(p.gz);
    if (!Number.isFinite(gx) || !Number.isFinite(gz)) return null;
    const x = Math.trunc(gx);
    const z = Math.trunc(gz);
    return { gx: x, gz: z, coord: x + ',' + z };
  } catch {
    return null;
  }
}

export function createProgress({ storageKey = 'paperwalk.progress.v1', onChange = null } = {}) {
  const key = (() => {
    try { return String(storageKey || 'paperwalk.progress.v1'); } catch { return 'paperwalk.progress.v1'; }
  })();
  const listeners = new Set();

  let steps = 0;
  let visited = new Set();      // 不重复格子，key 为 "gx,gz"
  let fragments = 0;
  let cards = [];               // 最近 30 张卡片
  let cardIds = new Set();      // 独立的去重集合，不随 cards 裁剪而丢失

  /** 取存储对象：隐私模式或禁用存储时返回 null */
  function store() {
    try {
      const ls = typeof globalThis !== 'undefined' ? globalThis.localStorage : null;
      return ls || null;
    } catch {
      return null;
    }
  }

  /** 只在 visit / collectCard / reset 等变更点写入，等价于写入节流 */
  function save() {
    try {
      const ls = store();
      if (!ls) return;
      ls.setItem(key, JSON.stringify({
        v: 1,
        steps,
        visited: Array.from(visited),
        fragments,
        cards,
        cardIds: Array.from(cardIds),
      }));
    } catch {
      // 配额用尽或被禁用：保持内存态
    }
  }

  /** 读取并校验，任何异常都静默忽略 */
  function load() {
    try {
      const ls = store();
      if (!ls) return;
      const raw = ls.getItem(key);
      if (!raw) return;
      const d = JSON.parse(raw);
      if (!d || typeof d !== 'object') return;
      steps = safeInt(d.steps);
      fragments = safeInt(d.fragments);
      visited = new Set(Array.isArray(d.visited) ? d.visited.filter((s) => typeof s === 'string' && COORD_RE.test(s)) : []);
      cards = (Array.isArray(d.cards) ? d.cards : []).filter((c) => c && typeof c === 'object').slice(-MAX_CARDS);
      const ids = Array.isArray(d.cardIds) ? d.cardIds : cards.map((c) => c.id);
      cardIds = new Set();
      for (const id of ids) {
        if (id == null) continue;
        try { cardIds.add(String(id)); } catch { /* 跳过异常 id */ }
      }
    } catch {
      // 解析失败或存储不可用：回到内存初始态
    }
  }

  /** 快照不暴露内部可变引用 */
  function makeSnapshot() {
    const list = cards.map((c) => ({ ...c }));
    return {
      steps,
      visited: visited.size,
      fragments,
      lanterns: lanternOf(fragments),
      chapterIndex: chapterOf(fragments),
      chapter: CHAPTERS[chapterOf(fragments)],
      cards: list,
      cardIds: Array.from(cardIds),
      lastCard: list.length ? list[list.length - 1] : null,
    };
  }

  /** 订阅者异常一律吞掉，不影响主流程 */
  function emit(type, extra) {
    if (!listeners.size) return;
    const snap = makeSnapshot();
    const event = { type, ...extra };
    for (const fn of Array.from(listeners)) {
      try { fn(snap, event); } catch { /* 静默 */ }
    }
  }

  function visit(p) {
    const pos = normCoord(p);
    if (!pos) {
      // 异常输入：不计数、不产出，仍返回完整结构
      return {
        isNew: false, coord: '', gainedFragment: false, gainedLantern: false,
        chapterUp: null, chapter: CHAPTERS[chapterOf(fragments)],
        fragments, lanterns: lanternOf(fragments), steps,
      };
    }

    const beforeLanterns = lanternOf(fragments);
    const beforeChapter = chapterOf(fragments);
    steps += 1;

    const isNew = !visited.has(pos.coord);
    let gainedCount = 0;
    if (isNew) {
      visited.add(pos.coord);
      const n = visited.size;
      if (n % 3 === 0) gainedCount += 1; // 每 3 个新格必得一枚
      let kind = '';
      try { kind = p.kind; } catch { /* 忽略 */ }
      if (typeof kind === 'string' && RARE_KINDS.has(kind) && hash01(pos.gx, pos.gz, n) < 0.35) {
        gainedCount += 1; // 稀有地块首次到访的额外机缘
      }
      fragments += gainedCount;
    }

    const gainedFragment = gainedCount > 0;
    const lanterns = lanternOf(fragments);
    const gainedLantern = lanterns > beforeLanterns;
    const chapterIndex = chapterOf(fragments);
    const chapterUp = chapterIndex > beforeChapter ? CHAPTERS[chapterIndex] : null;
    const result = {
      isNew, coord: pos.coord, gainedFragment, gainedLantern, chapterUp,
      chapter: CHAPTERS[chapterIndex], fragments, lanterns, steps,
    };

    save();
    emit('visit', { coord: pos.coord, isNew, steps, fragments, lanterns, chapterIndex });
    if (gainedFragment) emit('fragment', { count: gainedCount, coord: pos.coord, fragments });
    if (gainedLantern) emit('lantern', { lanterns });
    if (chapterUp) emit('chapter', { chapter: chapterUp, chapterIndex, from: beforeChapter });
    return result;
  }

  function collectCard(card) {
    let id = null;
    try {
      if (!card || typeof card !== 'object' || card.id == null) return false;
      id = String(card.id);
    } catch {
      return false;
    }
    if (cardIds.has(id)) return false;

    cardIds.add(id);
    if (cardIds.size > MAX_CARD_IDS) {
      const oldest = cardIds.values().next().value;
      cardIds.delete(oldest);
    }
    let entry;
    try { entry = { ...card }; } catch { entry = { id: card.id }; }
    cards.push(entry);
    if (cards.length > MAX_CARDS) cards = cards.slice(-MAX_CARDS);

    save();
    emit('card', { id, card: entry });
    return true;
  }

  function on(fn) {
    if (typeof fn !== 'function') return () => {};
    listeners.add(fn);
    return () => listeners.delete(fn);
  }

  function off(fn) {
    listeners.delete(fn);
  }

  /** 清空并回到初始状态，保留订阅 */
  function reset() {
    steps = 0;
    visited = new Set();
    fragments = 0;
    cards = [];
    cardIds = new Set();
    try {
      const ls = store();
      if (ls) ls.removeItem(key);
    } catch { /* 静默 */ }
    emit('reset', {});
  }

  /** 落盘后释放订阅，不改动状态与方法可用性 */
  function dispose() {
    save();
    listeners.clear();
  }

  load();
  if (typeof onChange === 'function') listeners.add(onChange);

  return { visit, collectCard, get snapshot() { return makeSnapshot(); }, on, off, reset, dispose };
}
