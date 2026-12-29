import './chat.css';

/**
 * 极简纸艺风聊天面板。
 * 挂在 #app 下，默认收起为极小的「聊聊」入口。
 *
 * 对话引擎可插拔：
 *   - 传入 responder(text, context) -> string | Promise<string | {text, emotion, suggestions}>
 *     即由「纸间向导 / 叙事精灵」智能体作答（主程序注入 getContext() 提供位置、地块、进度等实时上下文）；
 *   - 未传入时回退到本文件内置的离线温柔短句库，保证纯静态托管也能聊。
 */

/* ---------------- 离线回复库 ---------------- */
// 每组：{ key, keys:[关键词], replies:[温柔治愈短句] }
const BANK = [
  {
    key: '你好', keys: ['你好', '嗨', '哈喽', '在吗', 'hi', '哈啰'],
    replies: [
      '嗨，旅人，慢慢走也没关系。',
      '你来啦，这里的风刚刚好。',
      '你好呀，我在这一页等你很久了。',
    ],
  },
  {
    key: '累', keys: ['累', '疲惫', '辛苦', '困', '撑不住'],
    replies: [
      '累了就坐一会儿吧，书页不会催你。',
      '歇一歇，旅人，路明天还在。',
      '把背包放下来，我替你看着风景。',
    ],
  },
  {
    key: '难过', keys: ['难过', '伤心', '委屈', '想哭', '低落', '不开心'],
    replies: [
      '难过的时候，不用急着好起来。',
      '我在这儿陪你，慢慢把心摊平。',
      '眼泪也是小小的雨，下过就晴了。',
    ],
  },
  {
    key: '开心', keys: ['开心', '高兴', '快乐', '好棒', '惊喜', '喜欢'],
    replies: [
      '真好呀，这份开心我想折进书里。',
      '看你高兴，连纸页都轻轻翘起来了。',
      '把这一刻夹成书签吧，旅人。',
    ],
  },
  {
    key: '谢谢', keys: ['谢谢', '感谢', '多谢'],
    replies: [
      '不客气，能陪你说说话就很好。',
      '谢谢你也愿意停下来，旅人。',
    ],
  },
  {
    key: '风景', keys: ['风景', '好看', '云', '花', '山', '海', '月亮'],
    replies: [
      '这边的云很慢，适合发一会儿呆。',
      '风景不用赶，它会自己走到你面前。',
      '我见过一片很轻的纸花，比真花还安静。',
    ],
  },
  {
    key: '书', keys: ['书', '读', '页', '故事', '文字', '写'],
    replies: [
      '每一页都是一小段可以停下来的路。',
      '翻开书的时候，时间会变得软一点。',
      '故事不急着读完，旅人，慢慢翻。',
    ],
  },
  {
    key: '走', keys: ['走', '路', '散步', '方向', '迷路', '往哪'],
    replies: [
      '走慢一点，脚印也会好看些。',
      '没有方向也没关系，书页会自己展开。',
      '迷路的时候，往往能遇见没见过的风景。',
    ],
  },
  {
    key: '名字', keys: ['名字', '叫什么', '是谁', '你叫', '介绍'],
    replies: [
      '我是纸间的小伴，一枚被剪出来的小影子。',
      '没有正式名字，你叫我「小伴」就好，旅人。',
      '我是这页书里负责听你说话的那一小片纸。',
    ],
  },
  {
    key: '无聊', keys: ['无聊', '闷', '没事做', '发呆'],
    replies: [
      '那我们一起数数纸上的折痕吧。',
      '无聊也挺好的，是留给发呆的空地。',
      '要不要听我讲一朵小纸花的事？',
    ],
  },
  {
    key: '晚安', keys: ['晚安', '睡', '夜', '梦', '困了'],
    replies: [
      '晚安，旅人，愿你梦见软软的纸云。',
      '把这一页轻轻合上，明天见。',
      '夜里风小，安心睡吧。',
    ],
  },
  {
    key: '加油', keys: ['加油', '努力', '坚持', '放弃', '做不到'],
    replies: [
      '已经走了很远了，不用一直用力。',
      '慢慢来，纸片也能折成很远的地方。',
      '累了就先停下，勇气会自己长回来。',
    ],
  },
  {
    key: '天气', keys: ['天气', '雨', '晴', '风', '雪', '冷', '热'],
    replies: [
      '今天的风是薄荷味的，轻轻的。',
      '下雨也好，纸屋檐会替我们唱歌。',
      '天凉了，记得给自己留一点暖。',
    ],
  },
  {
    key: '纸', keys: ['纸', '折', '剪', '手工', '卡纸'],
    replies: [
      '纸很轻，却能装下很长很长的路。',
      '我身上的边是白白的纸芯，摸起来该是暖的。',
      '一刀一刀慢慢剪，就有了一个能聊天的小伴。',
    ],
  },
  {
    key: '旅行', keys: ['旅行', '远方', '出发', '出走', '下一站'],
    replies: [
      '远方不用急，翻过这页就到了。',
      '带上一颗松松的心，比行李重要。',
      '旅人，去哪都好，回来讲给我听。',
    ],
  },
  {
    key: '害怕', keys: ['害怕', '紧张', '不安', '慌', '担心', '焦虑'],
    replies: [
      '不怕，我陪你在这里站一会儿。',
      '先深呼吸，书页会跟着一起慢慢起伏。',
      '慌的时候，就看看眼前这一小片光。',
    ],
  },
  {
    key: '想家', keys: ['想家', '家', '思念', '想念', '回家'],
    replies: [
      '想家的时候，说明心里有个暖的地方。',
      '把想念折成小纸船，它会慢慢漂回去。',
      '这里也可以暂时当作歇脚的家，旅人。',
    ],
  },
  {
    key: '慢慢', keys: ['慢慢', '安静', '静一静', '等', '别急'],
    replies: [
      '好，我们就慢慢坐着，什么也不说。',
      '安静也是一起走过的一段路。',
    ],
  },
  {
    key: '吃', keys: ['吃', '饿', '饭', '点心', '茶'],
    replies: [
      '想象一块奶油色的小饼干，先垫垫心。',
      '喝口温水吧，旅人，别太赶。',
    ],
  },
  {
    key: '孤单', keys: ['孤单', '一个人', '朋友', '陪'],
    replies: [
      '这一页上有两个影子了，不算一个人。',
      '我话不多，但会一直在这儿听。',
    ],
  },
];

const FALLBACK = [
  '嗯，我听着呢，旅人。',
  '这句话软软的，我把它收进书页里了。',
  '不急着找答案，先在这儿坐一会儿。',
  '风把你的话吹得轻轻的，刚刚好。',
  '旅人，今天的你也很认真地走过了这一页。',
  '我点点头，虽然我是纸做的，点头很小。',
  '要不要看看窗外？云刚飘过去一朵。',
  '慢慢说，我不赶时间。',
  '这一页留给你，写什么都可以。',
  '听见了，心里那点小声音也听见了。',
];

const WELCOME = '嗨，旅人，我是纸间的小伴。走累了就在这儿歇一会儿，随便聊聊吧。';

const rand = (arr) => arr[Math.floor(Math.random() * arr.length)];

function emotionFor(text) {
  if (/[！!]|真好|太好了|真好呀|开心|喜欢|真好呢/.test(text)) return 'happy';
  if (/吗|呢|猜|要不要|愿/.test(text)) return 'surprised';
  return 'calm';
}

/* ---------------- 面板 ---------------- */

export function createChat({ avatar, onGesture, responder = null, getContext = null, quickActions = null } = {}) {
  const host = document.getElementById('app') || document.body;
  const api = avatar && typeof avatar.say === 'function' ? avatar : null;

  let canvasEl = null;
  const CanvasCtor = typeof HTMLCanvasElement !== 'undefined' ? HTMLCanvasElement : null;
  if (CanvasCtor && avatar instanceof CanvasCtor) canvasEl = avatar;
  if (!canvasEl && CanvasCtor && avatar && avatar.canvas instanceof CanvasCtor) canvasEl = avatar.canvas;
  if (!canvasEl) canvasEl = document.getElementById('pw-avatar-canvas');
  if (!canvasEl) {
    const other = document.querySelector('canvas:not(#scene)');
    if (other) canvasEl = other;
  }
  if (!canvasEl) {
    canvasEl = document.createElement('canvas');
    canvasEl.id = 'pw-avatar-canvas';
  }

  const rootEl = document.createElement('div');
  rootEl.id = 'pw-chat';
  rootEl.className = 'pw-chat';
  rootEl.innerHTML = `
    <button class="pw-launcher" type="button" aria-label="展开聊天">聊聊</button>
    <section class="pw-panel" aria-label="和小伴聊天">
      <div class="pw-portrait"><div class="pw-avatar"></div><div class="pw-portrait-cap">纸间向导 · 絮</div></div>
      <div class="pw-log" role="log" aria-live="polite"></div>
      <div class="pw-sugs" aria-label="继续追问"></div>
      <div class="pw-quick" aria-label="快捷提问"></div>
      <form class="pw-row" autocomplete="off">
        <input class="pw-input" type="text" maxlength="160" placeholder="想说点什么…" aria-label="输入消息" />
        <button class="pw-send" type="submit">发送</button>
      </form>
      <button class="pw-close" type="button" aria-label="收起聊天">收起</button>
    </section>`;
  host.appendChild(rootEl);

  const launcher = rootEl.querySelector('.pw-launcher');
  const panel = rootEl.querySelector('.pw-panel');
  const portrait = rootEl.querySelector('.pw-avatar');
  const log = rootEl.querySelector('.pw-log');
  const form = rootEl.querySelector('.pw-row');
  const input = rootEl.querySelector('.pw-input');
  const send = rootEl.querySelector('.pw-send');
  const closeBtn = rootEl.querySelector('.pw-close');
  const quickEl = rootEl.querySelector('.pw-quick');
  const sugsEl = rootEl.querySelector('.pw-sugs');
  portrait.appendChild(canvasEl);

  let open = false;
  let disposed = false;
  let timer = null;
  let thinking = false;
  let lastReply = '';
  let lastKey = '';
  let activeResponder = typeof responder === 'function' ? responder : null;
  const recentKeys = [];

  const DEFAULT_QUICK = ['下一步去哪', '讲个故事', '这里是什么', '我走到哪了'];
  const quickList = Array.isArray(quickActions) && quickActions.length ? quickActions.slice(0, 5) : DEFAULT_QUICK;
  for (const label of quickList) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'pw-chip';
    b.textContent = label;
    b.addEventListener('click', () => { setOpen(true); submit(label); });
    quickEl.appendChild(b);
  }

  const gesture = () => {
    if (typeof onGesture === 'function') {
      try { onGesture(); } catch { /* 主程序回调不应影响面板 */ }
    }
  };
  const emo = (name) => { try { api?.setEmotion(name); } catch { /* noop */ } };
  const speak = (text) => { try { api?.say(text); } catch { /* noop */ } };

  function bubble(text, who, extraClass = '') {
    const el = document.createElement('div');
    el.className = `pw-msg ${who} ${extraClass}`.trim();
    el.textContent = text;
    log.appendChild(el);
    log.scrollTop = log.scrollHeight;
    return el;
  }

  function pickReply(text) {
    const scored = [];
    for (const g of BANK) {
      let score = 0;
      for (const k of g.keys) if (text.includes(k)) score += k.length + 1;
      if (score > 0) scored.push({ g, score });
    }
    scored.sort((a, b) => b.score - a.score);

    let group = null;
    if (scored.length) {
      // 上下文：尽量不重复刚刚聊过的关键词类别
      const fresh = scored.filter((s) => s.g.key !== lastKey);
      group = (fresh.length ? fresh : scored)[0].g;
      lastKey = group.key;
      recentKeys.push(group.key);
      if (recentKeys.length > 2) recentKeys.shift();
    }

    const pool = group ? group.replies.slice() : FALLBACK.slice();
    // 避免连续重复
    let reply = rand(pool);
    if (reply === lastReply) {
      const alt = pool.filter((r) => r !== lastReply);
      if (alt.length) reply = rand(alt);
    }
    if (reply === lastReply && group) {
      const alt = FALLBACK.filter((r) => r !== lastReply);
      if (alt.length) reply = rand(alt);
    }

    // 一点上下文：记得最近 1~2 个关键词，也记得称呼「旅人」
    if (recentKeys.includes('累') && !/累|歇|停下/.test(reply) && Math.random() < 0.32) {
      reply += '刚才说累了吧，先歇一会儿。';
    }
    if (!reply.includes('旅人') && Math.random() < 0.26) reply = `旅人，${reply}`;
    lastReply = reply;
    return reply;
  }

  function finish(result) {
    const reply = typeof result === 'string'
      ? result
      : String((result && result.text) || '嗯，我听着呢，旅人。');
    const emotion = (result && typeof result === 'object' && result.emotion) || emotionFor(reply);
    const suggestions = (result && typeof result === 'object' && Array.isArray(result.suggestions))
      ? result.suggestions.filter((s) => typeof s === 'string' && s.trim()).slice(0, 3)
      : [];
    thinking = false;
    input.disabled = false;
    send.disabled = false;
    const typing = log.querySelector('.pw-typing');
    if (typing) typing.remove();
    bubble(reply, 'npc');
    emo(emotion);
    speak(reply);
    renderSuggestions(suggestions);
  }

  function renderSuggestions(list) {
    sugsEl.innerHTML = '';
    for (const label of list) {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'pw-chip';
      b.textContent = label;
      b.addEventListener('click', () => submit(label));
      sugsEl.appendChild(b);
    }
  }

  /** 外部注入一条消息（章节解锁、卡片续写等），不触发智能体 */
  function push(text, who = 'npc', extraClass = '') {
    if (disposed) return;
    sugsEl.innerHTML = '';
    const el = bubble(String(text || ''), who, extraClass);
    if (who === 'npc' && typeof text === 'string') { emo(emotionFor(text)); speak(text); }
    return el;
  }

  /** 打开面板并直接提问（供纸页卡片「去问问絮」使用） */
  function ask(text) {
    setOpen(true);
    submit(text);
  }

  /** 提交一句提问：优先走异步智能体，失败或未注入时回退离线短句库 */
  function submit(text) {
    const value = String(text || '').trim();
    if (!value || thinking || disposed) return;
    gesture();
    sugsEl.innerHTML = '';
    bubble(value, 'me');
    input.value = '';
    thinking = true;
    input.disabled = true;
    send.disabled = true;
    emo('thinking');
    bubble('…', 'npc', 'pw-typing');

    const delay = new Promise((res) => {
      timer = window.setTimeout(() => { timer = null; res(); }, 460 + Math.random() * 520);
    });
    let job;
    try {
      const ctx = typeof getContext === 'function' ? (getContext() || {}) : {};
      job = activeResponder ? Promise.resolve(activeResponder(value, ctx)) : Promise.resolve(null);
    } catch {
      job = Promise.resolve(null);
    }
    Promise.all([job.catch(() => null), delay])
      .then(([result]) => {
        if (disposed) return;
        finish(result && (typeof result === 'string' ? result.trim() : String(result.text || '').trim())
          ? result
          : pickReply(value.toLowerCase()));
      })
      .catch(() => { if (!disposed) finish(pickReply(value.toLowerCase())); });
  }

  function setOpen(next) {
    if (disposed || open === next) return;
    open = next;
    rootEl.classList.toggle('is-open', open);
    if (open) {
      gesture();
      try { api?.resize?.(); } catch { /* noop */ }
      log.scrollTop = log.scrollHeight;
      if (!thinking) input.focus({ preventScroll: true });
    }
  }

  const onLauncher = () => setOpen(true);
  const onClose = () => { gesture(); setOpen(false); };
  const onForm = (e) => { e.preventDefault(); submit(input.value); };
  const onFocus = () => gesture();
  const onKeyDown = () => gesture();

  launcher.addEventListener('click', onLauncher);
  closeBtn.addEventListener('click', onClose);
  form.addEventListener('submit', onForm);
  input.addEventListener('focus', onFocus);
  input.addEventListener('keydown', onKeyDown);
  panel.addEventListener('pointerdown', onFocus);

  bubble(WELCOME, 'npc');

  function dispose() {
    if (disposed) return;
    disposed = true;
    if (timer) window.clearTimeout(timer);
    launcher.removeEventListener('click', onLauncher);
    closeBtn.removeEventListener('click', onClose);
    form.removeEventListener('submit', onForm);
    input.removeEventListener('focus', onFocus);
    input.removeEventListener('keydown', onKeyDown);
    panel.removeEventListener('pointerdown', onFocus);
    rootEl.remove();
  }

  return {
    open: () => setOpen(true),
    close: () => setOpen(false),
    toggle: () => setOpen(!open),
    ask, push, submit,
    setResponder(fn) { activeResponder = typeof fn === 'function' ? fn : null; },
    dispose,
    get isOpen() { return open; },
  };
}
