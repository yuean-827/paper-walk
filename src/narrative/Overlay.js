/**
 * 纸间行走 · 叙事浮层
 * ---------------------------------------------------------------------------
 * 负责四块纯 DOM UI，不依赖 three.js，也不改动主程序状态：
 *   1) 左上 HUD：主标题 / 副标题 / 完整题名 / 核心立意与关键词 / 章节进度 / 碎片与灯笼 / 向导提示
 *   2) 左下纸页卡片：先以「折角提示」出现，点「查看」展开正文；「让 AI 续写」把生成段落追加进卡片
 *   3) 「去问问絮」：把当前卡片转成一句提问，交给聊天面板
 *   4) 顶部短提示：碎片、灯笼、章节解锁的即时反馈
 *
 * 所有回调由主程序注入，本模块只管自己的 DOM 与样式。
 */
import './overlay.css';
import { CHAPTERS } from './Progress.js';

const FULL_TITLE = '纸间行走·PaperWalk：AI驱动的立体书地图漫游与互动叙事网页';
const SUBTITLE = '把平面阅读变成可走进去的立体书世界';
const CORE = '针对 Z 世代注意力碎片化、传统阅读与知识传播枯燥平面的痛点，'
  + '用纸艺立体书空间 + 角色行走 + 地块触发叙事 + AI 对话智能体，'
  + '探索 AIGC 时代「空间化、游戏化、陪伴式」的互动传播新形态。';
const KEYWORDS = '立体书地图、纸板拼贴地面、折纸小人、暖光灯笼、微缩纸艺景观、'
  + 'WASD / 方向键 / 点击行走、右下角「聊聊」按钮、纸间漫步氛围。';

const safe = (v) => (v == null ? '' : String(v));

export function createOverlay({ onContinue, onAsk, onView } = {}) {
  const host = document.getElementById('app') || document.body;
  const call = (fn, ...args) => { if (typeof fn === 'function') { try { fn(...args); } catch { /* 外部回调异常不影响 UI */ } } };

  const hud = document.createElement('div');
  hud.id = 'pw-hud';
  hud.innerHTML = `
    <div class="pw-eyebrow">PAPERWALK · 立体书地图集</div>
    <div class="pw-title">纸间行走 <small>· PaperWalk</small></div>
    <div class="pw-sub">${SUBTITLE}</div>
    <div class="pw-fulltitle">${FULL_TITLE}</div>
    <div class="pw-rule"></div>
    <div class="pw-chapter">
      <span class="pw-chapter-name">第一章 · 摊开的书页</span>
      <span class="pw-chapter-sub">一片尚未落墨的白</span>
    </div>
    <div class="pw-bar"><i></i></div>
    <div class="pw-tallies">
      <span>纸页碎片 <b>0</b></span>
      <span>灯笼 <span class="pw-lamps"></span></span>
      <span>卡片 <b class="pw-card-count">0</b></span>
    </div>
    <div class="pw-guide"><em>絮说</em>　沿着书页的边慢慢走，先让风把空白处吹暖。</div>
    <div class="pw-about-row">
      <button class="pw-about-btn" type="button" aria-expanded="false">关于本页 ＋</button>
      <div class="pw-about">
        <strong>核心立意</strong>　${CORE}
        <div class="pw-keywords"><strong>视觉与体验</strong>　${KEYWORDS}</div>
      </div>
    </div>`;
  host.appendChild(hud);

  const card = document.createElement('div');
  card.id = 'pw-card';
  card.innerHTML = `
    <div class="pw-card-head">
      <div class="pw-stamp">知</div>
      <div class="pw-card-meta">
        <div class="pw-card-type">知识卡片</div>
        <div class="pw-card-title">纸页一角</div>
      </div>
    </div>
    <span class="pw-offer-line">脚下这格纸页里夹着一点东西，要不要翻开看看？</span>
    <div class="pw-card-body"></div>
    <div class="pw-tags"></div>
    <div class="pw-card-foot"></div>`;
  host.appendChild(card);

  const toastEl = document.createElement('div');
  toastEl.id = 'pw-toast';
  host.appendChild(toastEl);

  const q = (sel) => card.querySelector(sel);
  const chapName = hud.querySelector('.pw-chapter-name');
  const chapSub = hud.querySelector('.pw-chapter-sub');
  const bar = hud.querySelector('.pw-bar > i');
  const fragEl = hud.querySelector('.pw-tallies b');
  const lampsEl = hud.querySelector('.pw-lamps');
  const cardCountEl = hud.querySelector('.pw-card-count');
  const guideEl = hud.querySelector('.pw-guide');
  const aboutBtn = hud.querySelector('.pw-about-btn');
  const bodyEl = q('.pw-card-body');
  const footEl = q('.pw-card-foot');
  const tagsEl = q('.pw-tags');

  // 8 盏灯笼位，按进度点亮
  for (let i = 0; i < 8; i++) lampsEl.appendChild(document.createElement('i'));

  let current = null;      // 当前卡片
  let expanded = false;    // 是否已展开正文
  let busy = false;
  let disposed = false;
  let visible = true;

  function renderFoot() {
    footEl.innerHTML = '';
    const mk = (label, cls, fn) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = `pw-btn ${cls || ''}`.trim();
      b.textContent = label;
      b.addEventListener('click', fn);
      footEl.appendChild(b);
      return b;
    };
    if (!expanded) {
      mk('查看', 'primary', () => openCard(current));
      mk('稍后再看', '', () => closeCard());
    } else {
      const cont = mk('让 AI 续写', 'primary', () => { call(onContinue, current); });
      cont.dataset.role = 'continue';
      cont.disabled = busy;
      if (busy) cont.textContent = '絮在想…';
      mk('去问问絮', '', () => {
        const title = current?.title || '这张纸页';
        call(onAsk, `关于《${title}》，再多讲一点好吗？`);
      });
      mk('继续漫步', '', () => closeCard());
    }
  }

  function fillCard(c) {
    if (!c) return;
    current = c;
    q('.pw-stamp').textContent = safe(c.stamp) || '知';
    q('.pw-card-type').textContent = safe(c.typeLabel) || '纸页碎片';
    q('.pw-card-title').textContent = safe(c.title) || '无题的纸页';
    bodyEl.innerHTML = '';
    const p = document.createElement('div');
    p.textContent = safe(c.body);
    bodyEl.appendChild(p);
    tagsEl.innerHTML = '';
    for (const tag of Array.isArray(c.tags) ? c.tags : []) {
      const s = document.createElement('span');
      s.textContent = tag;
      tagsEl.appendChild(s);
    }
  }

  function offerCard(c) {
    if (!c || disposed || !visible) return;
    fillCard(c);
    expanded = false;
    busy = false;
    card.classList.remove('is-on');
    card.classList.add('is-offer');
    renderFoot();
    // 强制一次重排，保证连读两张卡也有滑入动画
    void card.offsetWidth;
    card.classList.add('is-on');
  }

  function openCard(c) {
    if (!c && !current) return;
    if (c) fillCard(c);
    expanded = true;
    card.classList.remove('is-offer');
    card.classList.add('is-on');
    renderFoot();
    call(onView, current);
  }

  function closeCard() {
    card.classList.remove('is-on');
    expanded = false;
    busy = false;
    window.setTimeout(() => {
      if (card.classList.contains('is-on')) return;
      card.classList.remove('is-offer');
      bodyEl.querySelector('.pw-continuation')?.remove();
      current = null;
      renderFoot();
    }, 460);
  }

  function appendContinuation(text) {
    const t = safe(text).trim();
    if (!t || disposed) return;
    expanded = true;
    card.classList.remove('is-offer');
    card.classList.add('is-on');
    bodyEl.querySelector('.pw-continuation')?.remove();
    const box = document.createElement('div');
    box.className = 'pw-continuation';
    const cap = document.createElement('span');
    cap.className = 'pw-cap';
    cap.textContent = '絮 · 续写';
    box.appendChild(cap);
    box.appendChild(document.createTextNode(t));
    bodyEl.appendChild(box);
    bodyEl.scrollTop = bodyEl.scrollHeight;
    busy = false;
    renderFoot();
  }

  function setThinking(v) { busy = !!v; if (expanded) renderFoot(); }

  function toast(text, warm = false) {
    if (!text || disposed || !visible) return;
    // 连走几格时最多叠三条，避免遮住书页
    while (toastEl.children.length >= 3) toastEl.firstElementChild.remove();
    const el = document.createElement('div');
    el.className = `pw-note${warm ? ' warm' : ''}`.trim();
    el.textContent = text;
    toastEl.appendChild(el);
    window.setTimeout(() => el.remove(), 3700);
  }

  function setProgress(snap) {
    if (!snap || disposed) return;
    const s = snap;
    const idx = Math.max(0, Math.min(CHAPTERS.length - 1, Number(s.chapterIndex) || 0));
    const ch = s.chapter || CHAPTERS[idx];
    const frag = Math.max(0, Number(s.fragments) || 0);
    const lan = Math.max(0, Number(s.lanterns) || 0);
    const next = CHAPTERS[idx + 1];
    const from = CHAPTERS[idx]?.at ?? 0;
    const span = next ? Math.max(1, next.at - from) : 1;
    const pct = next ? Math.max(0, Math.min(100, ((frag - from) / span) * 100)) : 100;
    chapName.textContent = safe(ch.title) || '第一章 · 摊开的书页';
    chapSub.textContent = safe(ch.sub) || '';
    bar.style.width = `${pct}%`;
    fragEl.textContent = String(frag);
    cardCountEl.textContent = String(Array.isArray(s.cardIds) ? s.cardIds.length : 0);
    const dots = lampsEl.children;
    for (let i = 0; i < dots.length; i++) dots[i].classList.toggle('on', i < lan);
  }

  function setGuide(text) {
    if (!text || disposed) return;
    guideEl.innerHTML = '';
    const em = document.createElement('em');
    em.textContent = '絮说';
    guideEl.appendChild(em);
    guideEl.appendChild(document.createTextNode('　' + text));
  }

  const onAbout = () => {
    const on = hud.classList.toggle('is-about');
    aboutBtn.textContent = on ? '关于本页 －' : '关于本页 ＋';
    aboutBtn.setAttribute('aria-expanded', on ? 'true' : 'false');
  };
  aboutBtn.addEventListener('click', onAbout);

  function setVisible(v) {
    visible = !!v;
    hud.style.display = visible ? '' : 'none';
    toastEl.style.display = visible ? '' : 'none';
    if (!visible) {
      card.classList.remove('is-on');
      card.style.display = 'none';
    } else {
      card.style.display = '';
    }
  }

  function dispose() {
    if (disposed) return;
    disposed = true;
    aboutBtn.removeEventListener('click', onAbout);
    hud.remove(); card.remove(); toastEl.remove();
  }

  renderFoot();
  return {
    setProgress, setGuide, offerCard, openCard, appendContinuation,
    setThinking, toast, closeCard, setVisible, dispose,
    get currentCard() { return current; },
    get isOpen() { return card.classList.contains('is-on'); },
    get isExpanded() { return expanded; },
  };
}
