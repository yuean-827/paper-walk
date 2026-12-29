// 纸间向导「絮」：离线生成式叙事智能体。
// 策略：意图分类 → 上下文片段化 → 模板骨架 × 场景词库 × 可复现伪随机 → 记忆去重。
// 真实模型为可选注入钩子 globalThis.PaperWalkLLM(prompt, context)，约 4 秒超时后一律回退本地生成。

export const GUIDE_NAME = '絮';
export const GUIDE_TITLE = '纸间向导 · 叙事精灵';

const KIND_NAME = {
  meadow: '草甸', path: '小径', hill: '纸山丘', tree: '纸树',
  house: '纸屋', bridge: '纸桥', river: '纸河',
};
const KIND_ORDER = ['meadow', 'path', 'hill', 'tree', 'house', 'bridge', 'river'];

// 场景词库：每格地块的纸艺细节，回复里只取一条，不堆意象。
const KIND_LINE = {
  meadow: ['草甸的纸芯白边露在外头', '浅绿一层压着一层', '风把纸角的毛边吹得发软', '小径还没从草里折出来'],
  path: ['小径是两道压出来的折线', '纸芯白边一路跟着脚步', '折线往北越收越窄', '脚下这张纸比别处薄一点'],
  hill: ['山丘由三层剪纸叠起来', '折脊上留着一道浅浅的白', '坡面被折出两道缓弧', '从侧面看像半页立起来的书'],
  tree: ['纸树的叶子是一片片插进去的', '树冠边缘剪得毛毛的', '风一过，纸叶就轻轻错开', '树影压在书页的折痕上'],
  house: ['纸屋的屋顶只折了一半', '窗洞透出一点暖黄', '门是剪开再翻起的一小片', '屋檐下压着薄薄一层影'],
  bridge: ['纸桥拱起一道软软的弧', '桥面下留着空心的折撑', '白边沿着拱顶走了一圈', '两头的书页被轻轻牵住'],
  river: ['纸河是几条叠起来的蓝纸带', '水纹用压痕代替了笔', '纸带在光里泛着薄薄的毛边', '河面比书页低半指'],
};
const IMG = ['折痕里漏出一点移轴微光', '灯笼把纸边照得暖黄', '层叠剪纸落了层浅影', '书页起伏得很轻', '纸芯白边在暗处发亮'];
const SOFT = ['不急着赶路', '风正翻着页角', '灯笼还没点', '纸边软软的', '脚步可以再轻一点'];
const NO_CARD = ['上一张卡片合上时，纸角轻轻翘了一下。', '书页里还夹着没读完的半句。', '折痕里还留着一点没说出口的话。'];
const NO_HINT = '顺着折线慢慢走';
const SUG_BASE = ['再讲一段', '下一步去哪', '这里是什么', '我走到哪了', '聊聊进度', '给我续写', '歇一会儿'];

// 意图骨架：每条至少 4 种候选，同意图连续出现时轮换起点。
const INTENTS = {
  greet: {
    emotion: 'happy',
    skeletons: [
      '在呢，{name}从折痕里探出头。你在{place}，{facing}，慢慢走就好。',
      '你来啦。{tile}刚被脚步压平，{img}。',
      '嗨，我是{name}。到了{place}，这页刚翻开，先站一会儿再走。',
      '听见脚步声了。{chapter}还长，{soft}。',
      '嗯，{name}在这儿。{facing}的话，前头有{tile}等着折起来。',
    ],
    sug: ['这里是什么', '下一步去哪', '再讲一段'],
  },
  who: {
    emotion: 'calm',
    skeletons: [
      '我是{name}，住在书页折痕里的纸精灵，也算你的纸间向导。',
      '{name}——一枚从折痕里长出来的小纸片，专管讲这书里的旧事。',
      '叫我{name}就好。书页起伏时我就醒着，替你把{tile}的故事捡起来。',
      '纸间向导{name}，没别的本事，只认得每道折痕通向哪儿。',
      '我是{name}。{cardLine}那些没说完的话，我替它们接着说。',
    ],
    sug: ['再讲一段', '这里是什么', '下一步去哪'],
  },
  where: {
    emotion: 'thinking',
    skeletons: [
      '你在{place}，{facing}。脚下是{tile}，{chapter}刚翻到这一页。',
      '{place}，离中缝不算远。{tileLine}。',
      '数着折线看：{place}。{facing}，再走两格就该换景了。',
      '你在{chapter}里，{place}。{tile}这一格还鼓着。',
      '从{place}算起，你{soft}。{tile}就在脚边。',
    ],
    sug: ['下一步去哪', '这里是什么', '聊聊进度'],
  },
  explain: {
    emotion: 'calm',
    skeletons: [
      '脚下这格折的是{tile}，就在{place}。{tileLine}。',
      '{tile}。{cardLine}书页在这里鼓了一下，就成了眼前的小景。',
      '{place}摊着一片{tile}。{tileLine}，{facing}时看得最清楚。',
      '这一块是{tile}，属于{chapter}。{img}。',
      '{tile}——剪开、折起、再压出一道白边，就成了此刻站的地方。{tileLine}。',
    ],
    sug: ['再讲一段', '下一步去哪', '我走到哪了'],
  },
  next: {
    emotion: 'thinking',
    skeletons: [
      '{dir}再走两格吧，让{tile}的折脊慢慢落到身后。{hint}',
      '顺着{tile}的边{dir}挪一格，{soft}。',
      '建议{dir}。{hint}，走到{tile}尽头再回头看。',
      '{facing}就对了，{dir}两格有新的折线等着立起来。',
      '别往{opp}折回去。{dir}两格，{tile}会换成另一叠纸。',
    ],
    sug: ['这里是什么', '聊聊进度', '再讲一段'],
  },
  story: {
    emotion: 'happy',
    skeletons: [
      '那我讲一小段：{tile}刚立起时，{img}。要听长的，说「再讲一段」。',
      '{name}记得，{cardLine}后来{tile}的纸角自己翘了起来。',
      '故事得从{place}说起。{soft}，{name}慢慢讲给你听。',
      '{tile}的折痕里藏过一句没写完的话，{img}。想听就说「再讲一段」。',
      '好，先起个头：{chapter}那页翻开时，{tile}还没剪好。',
    ],
    sug: ['再讲一段', '给我续写', '下一步去哪'],
  },
  continue: {
    emotion: 'thinking',
    skeletons: [
      '续写交给我：{cardLine}{name}会把后半句接在折痕上。',
      '接着写呀。{tile}这边的纸还够长，{soft}。',
      '好，我把那张卡片往后翻半页。{img}。',
      '{cardLine}余下的部分，等{chapter}翻过去再补也行。',
      '续上吧，别换人物。{place}的{tile}还在原处。',
    ],
    sug: ['再讲一段', '这里是什么', '下一步去哪'],
  },
  progress: {
    emotion: 'thinking',
    skeletons: [
      '数了数：{progress}。{chapter}正翻到一半。',
      '{progress}。{cardLine}书页已经比来时厚了一点。',
      '从出发到现在{steps}，{progress}。{soft}。',
      '别急，{progress}；{hint}慢慢收就好。',
      '{chapter}里，{progress}。灯笼亮起来时，纸角会软一点。',
    ],
    sug: ['下一步去哪', '这里是什么', '给我续写'],
  },
  feel: {
    emotion: 'calm',
    skeletons: [
      '那就在这儿坐一会儿。{tile}不催人，{img}。',
      '嗯，我陪你待着。{soft}，风会替我们翻页。',
      '累了就把脚步放轻。到了{place}，脚下很平，适合歇一歇。',
      '没关系的。{name}哪儿也不去，就守着这道折痕。',
      '慢慢来，{chapter}不会自己合上。{tileLine}。',
    ],
    sug: ['再讲一段', '歇一会儿', '下一步去哪'],
  },
  thanks: {
    emotion: 'happy',
    skeletons: [
      '不用谢，{name}只是把折痕里的话递出来。',
      '客气啦。{img}，你肯停下来听就很好。',
      '嗯，那我继续跟着。{facing}，前头还有{tile}。',
      '谢什么呀，{soft}。走吧，我在这儿。',
    ],
    sug: ['下一步去哪', '这里是什么', '再讲一段'],
  },
  default: {
    emotion: 'calm',
    skeletons: [
      '我听见了。{tile}这边风很轻，{soft}。想问「这里是什么」或「下一步去哪」都行。',
      '这话我先收进折痕里。{place}的{tile}还在，慢慢说。',
      '{name}没太听明白，但{chapter}还长。要不要先问问脚下这格？',
      '嗯……{cardLine}你是想听故事，还是想知道该往哪走？',
      '先不急着答。{img}；{facing}的话，我们边走边聊。',
    ],
    sug: ['这里是什么', '下一步去哪', '再讲一段'],
  },
};

// 故事骨架：起承转合的小弧度，含当前地块与向导角色。
const STORIES = [
  '{name}这枚纸精灵从{tile}的折痕里钻出来时，{place}刚被脚步压平。风送来一张没写字的纸条，{name}把它折成小灯笼递给小人，说先别赶路。两人蹲在{img}的地方，看那盏灯把这一页照暖。等真的起身往北，来路的折线还亮着，像谁替他们按住这一页。',
  '起先{tile}只是书页上一道浅压痕，{place}安静得能听见纸芯白边。{name}——这里的纸间向导——掀开折角一条缝，放小人钻进去。{cardLine}半途起了风，层叠剪纸歪了半寸，两人坐下扶正；等风停，书页已翻过一页，远处灯笼亮起，像给这段路留了个句号。',
  '那天{tile}迟迟不肯立起来，{place}的折线软塌塌的。{name}说纸也有想睡一会儿的时候，便讲起{cardWord}的旧事：{img}。讲到一半，折脊自己轻轻挺直了，轻得像翻页。两人相视笑了笑，继续往北，{chapter}在身后合上又展开。',
  '{name}领着小人到{tile}时，{place}正落着一点移轴微光。{tileLine}。{cardLine}心里记着{hint}，却看见折痕下压着半张旧纸条，写着「别忘了回头」。他们真的回头：来路叠成薄薄一叠，页角那行小字才看清。{name}没多说，只把灯笼往前挪一格。',
];

// 续写骨架与余韵：接住卡片正文的人物、场景，收在一点没说完的意味上。
const CONTINUES = [
  '后来，{who}把{cardScene}的纸角又压平了一次。{cardTail}{name}在旁边看着，没催。{soft}，{cardWord}的故事就先停在这道折痕上，等下一阵风来再翻。',
  '那之后，{who}没离开{cardScene}，只把脚下这页往{dir}挪了半格。{cardTail}{img}。{name}想，写到这儿刚好，再多半句都会把纸压皱，于是留了一小截空白给往后的路。',
  '{who}顺着{cardScene}的折线慢慢往里走，{cardTail}身后的{tile}还立着，像替谁守着一句话。{name}把灯笼放低了些，光只照亮半行字，余下的等你自己走到时再读。',
  '再往后，{cardScene}的风小了。{who}把没写完的半句收进书页夹层，回头望了一眼{place}。{cardTail}{name}没说结局，只把纸角轻轻翘起一点——故事还留着一口气，没舍得合上。',
];
const AFTER = ['纸角轻轻翘了一下，没再合上。', '灯笼的光还留在页边。', '折痕里余下半句没念完的话。', '风翻过一页，又悄悄翻了回来。'];

// ---- 小工具：一切输入都容错 ----
const str = (v, d = '') => (typeof v === 'string' ? v : d);
function num(v, d = 0) {
  const n = typeof v === 'number' ? v : Number(v);
  return Number.isFinite(n) ? n : d;
}
function obj(v) {
  try { return v && typeof v === 'object' ? v : {}; } catch { return {}; }
}
function cn(n) {
  const x = Math.max(0, Math.floor(num(n)));
  const d = '零一二三四五六七八九';
  if (x < 10) return d[x];
  if (x < 20) return '十' + (x % 10 ? d[x % 10] : '');
  if (x < 100) return d[Math.floor(x / 10)] + '十' + (x % 10 ? d[x % 10] : '');
  return String(x);
}
function clip(s, max) {
  const t = str(s).trim();
  if (t.length <= max) return t;
  const cut = t.slice(0, max);
  const k = Math.max(cut.lastIndexOf('。'), cut.lastIndexOf('，'), cut.lastIndexOf('；'));
  return (k > max * 0.4 ? cut.slice(0, k) : cut).replace(/[，；、]$/, '');
}
// 可复现伪随机：由文本、上下文与轮次共同定种。
function rng(seedText) {
  let h = 2166136261;
  const s = String(seedText);
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
  let a = h >>> 0;
  const next = () => { a = (a + 0x6d2b79f5) >>> 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t ^= t + Math.imul(t ^ (t >>> 7), 61 | t); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  return { next, pick: (arr) => arr[Math.floor(next() * arr.length) % arr.length], int: (n) => Math.floor(next() * n) % n };
}
function hash(s) { return String(s).replace(/\s+/g, ''); }

// 知识卡模块由主程序通过 deps.knowledge 注入；未注入时回退到本地词库。
// 这里刻意不做运行时动态 import：静态托管下相对路径会指向 assets/ 并产生多余的 404 请求。
const lazyKnowledge = null;
function loadLazyKnowledge() { /* 保留空实现以兼容既有调用点 */ }

// ---- 意图分类：中文关键词 + 正则，容忍口语与简短语 ----
function normalize(t) {
  return str(t).toLowerCase().replace(/[\s\u3000.,!?~、，。！？…：:；;「」『』《》"'"'()（）\-_]/g, '');
}
const RULES = [
  ['continue', /续写|接着写|接着讲|往下写|继续写|再写|补一段|续一段|后文|后来呢|写下去|往下编|再补|接着那段/],
  ['story', /故事|讲一?段|讲个|讲讲|小故事|说个|编个|再来一段|传闻|传说|讲故|说书|再讲/],
  ['next', /下一?步|下步|去哪|去哪儿|往哪|往哪儿|咋走|怎么走|怎么逛|该走|带路|建议|路线|接下来|哪儿走|推荐|指引|去什么地方|怎么过去|该往/],
  ['progress', /碎片|灯笼|进度|收集|集齐|第几章|章节|多少|步数|走了多少|还差|走到哪|攒了|几张卡|几盏|几枚/],
  ['where', /我在哪|我在哪儿|哪格|坐标|位置|方位|走多远|离中缝|这是哪|此处何|我在什么|现在到哪|站哪/],
  ['explain', /这里是?什么|这是什么|这?块|此地|脚下|眼前|是什么地方|啥地方|神马地方|介是哪儿|什么地方|这什么|解释|介绍|说说这|这儿是|啥地儿|哪块地|什么地儿/],
  ['who', /你是谁|你叫|叫什么|名字|谁啊|什么人|你是?什么|精灵|向导|自我介绍|介绍下你自己|^絮$|絮絮|你是哪位/],
  ['feel', /累|困|难过|不开心|孤独|寂寞|害怕|紧张|无聊|烦|emo|心情|放松|安静|治愈|心累|有点丧|不爽|焦虑|舒服|开心|高兴|喜欢|想歇|歇会|慢慢来|陪陪我|好闷/],
  ['thanks', /谢谢|多谢|感谢|谢啦|好贴心|承蒙|感激|^谢$/],
  ['greet', /你好|嗨|哈喽|哈啰|在吗|在不在|早上好|晚上好|午安|hi|hello|来啦|叩叩|有人吗|喂/],
];
function classify(text) {
  const t = normalize(text);
  if (!t) return 'greet';
  for (const [name, re] of RULES) if (re.test(t)) return name;
  // 短句兜底：几个字里带方向/疑问语气也当作建议或解释
  if (t.length <= 6 && /哪|呢|走|去/.test(t)) return 'next';
  return 'default';
}

// ---- 上下文片段化 ----
function cardTitle(card) {
  const c = obj(card);
  if (typeof card === 'string') return clip(card, 12);
  try { return clip(str(c.title) || str(c.name) || str(c.keyword) || (Array.isArray(c.keywords) ? str(c.keywords[0]) : ''), 14); }
  catch { return ''; }
}
function cardBody(card) {
  const c = obj(card);
  try { return str(c.body) || str(c.text) || str(c.content) || str(c.desc) || (typeof card === 'string' ? card : ''); }
  catch { return ''; }
}
function kindOf(ctx) {
  const k = str(ctx.kind) || str(ctx.tileId);
  for (const name of KIND_ORDER) if (k.toLowerCase().startsWith(name)) return name;
  const cnName = Object.keys(KIND_NAME).find((key) => str(ctx.kind).includes(KIND_NAME[key]) || str(ctx.tileId).includes(KIND_NAME[key]));
  return cnName || 'meadow';
}
function dirWord(ctx) {
  const d = obj(ctx.direction);
  let x = num(d.x, NaN), z = num(d.y, NaN);
  if (!Number.isFinite(x) || !Number.isFinite(z)) { x = num(ctx.gx); z = num(ctx.gz); }
  if (Math.abs(x) < 0.15 && Math.abs(z) < 0.15) z = -1; // z 负方向为前进 / 北
  const ew = x > 0.35 ? '东' : x < -0.35 ? '西' : '';
  const ns = z < -0.35 ? '北' : z > 0.35 ? '南' : '';
  const name = (ew && ns) ? ew + ns : (ns || ew || '北');
  return { name, word: '往' + name, opposite: '往' + ({ 北: '南', 南: '北', 东: '西', 西: '东', 东北: '西南', 西北: '东南', 东南: '西北', 西南: '东北' })[name] || '南' };
}
function readSnapshot(progress) {
  try {
    const p = obj(progress);
    const s = typeof p.snapshot === 'function' ? p.snapshot() : p.snapshot;
    return obj(s);
  } catch { return {}; }
}
function safeContext(context, snapshot) {
  let c = {};
  try { c = obj(context); } catch { c = {}; }
  try { return Object.assign({}, obj(snapshot), c); } catch { return c; }
}

// 组装词袋：所有占位符都有兜底，避免空洞或重复标点。
function buildBag(ctx, r, knowledge) {
  const kind = kindOf(ctx);
  const tile = KIND_NAME[kind];
  const gx = Math.round(num(ctx.gx)), gz = Math.round(num(ctx.gz));
  const bits = [];
  if (gz !== 0) bits.push(gz < 0 ? `往北${cn(-gz)}格` : `往南${cn(gz)}格`);
  if (gx !== 0) bits.push(gx > 0 ? `偏东${cn(gx)}格` : `偏西${cn(-gx)}格`);
  const place = bits.length ? `书页中缝${bits.join('、')}` : '书页中缝这一格';
  const dw = dirWord(ctx);
  const chapter = clip(str(obj(ctx.chapter).title) || `第${cn(num(ctx.chapterIndex) + 1)}章`, 20) || '摊开的书页';
  const hintRaw = clip(str(obj(ctx.chapter).hint) || str(obj(ctx.chapter).sub), 18);
  const hint = hintRaw ? hintRaw.replace(/[，。；、]$/, '') : NO_HINT;
  const recent = Array.isArray(ctx.recentCards) ? ctx.recentCards : [];
  const last = ctx.lastCard || recent[0] || (Array.isArray(ctx.cards) ? ctx.cards[ctx.cards.length - 1] : null);
  const title = cardTitle(last);
  const cardLine = title ? r.pick([`刚翻到的《${title}》还留着一点折痕味。`, `《${title}》那句还没散。`, `上一张《${title}》正夹在页角。`]) : r.pick(NO_CARD);
  const frag = num(ctx.fragments), lan = num(ctx.lanterns);
  const cardCount = Array.isArray(ctx.cards) ? ctx.cards.length : num(ctx.cards);
  const progress = (frag || lan || cardCount)
    ? `碎片${cn(frag)}枚、灯笼${cn(lan)}盏${cardCount ? `，卡片攒了${cn(cardCount)}张` : ''}`
    : '碎片还没攒起来，灯笼也还没点';
  let cardWord = r.pick(['纸页', '折痕', '灯笼', '层叠剪纸']);
  try {
    const types = knowledge && knowledge.CARD_TYPES;
    const list = Array.isArray(types) ? types : types && typeof types === 'object' ? Object.values(types) : [];
    const name = list.find((v) => typeof v === 'string') || (list[0] && (list[0].name || list[0].title));
    if (typeof name === 'string' && name) cardWord = clip(name, 8);
  } catch { /* 卡片素材不可用时用本地词库 */ }
  return {
    name: GUIDE_NAME, tile, tileLine: r.pick(KIND_LINE[kind] || KIND_LINE.meadow),
    place, facing: r.pick([`面朝${dw.name}`, `正${dw.word}走`, `脚步朝${dw.name}`]),
    dir: dw.word, opp: dw.opposite, chapter, hint, cardLine, progress,
    steps: `${cn(ctx.steps || 0)}步`, img: r.pick(IMG), soft: r.pick(SOFT), cardWord,
  };
}
function fill(tpl, bag) {
  let s = str(tpl).replace(/\{(\w+)\}/g, (m, k) => str(bag[k]));
  s = s.replace(/\{[a-zA-Z]+\}/g, '').replace(/([。，；、])\1+/g, '$1')
    .replace(/^[\s，。；、]+/, '').replace(/[，；、](?=。|$)/g, '').replace(/\s{2,}/g, '');
  return s.trim();
}
function tidy(s, max = 90) {
  let t = fill(str(s), {});
  if (t.length > max) {
    const cut = t.slice(0, max);
    // 优先在完整句收尾，避免把故事或续写截断在半句
    const stop = cut.lastIndexOf('。');
    const k = stop > max * 0.42 ? stop : Math.max(stop, cut.lastIndexOf('，'), cut.lastIndexOf('；'));
    t = (k > max * 0.42 ? cut.slice(0, k + 1) : cut).trim();
  }
  return t || '我在折痕里愣了一下，再问一次好吗？';
}

// ---- 真实模型钩子：系统提示 + 用户话语 + 上下文摘要，4 秒超时静默回退 ----
const SYS = '你是「絮」，一枚住在纸艺立体书折痕里的小小纸精灵，担任纸间向导。语气松弛温柔、有画面感，不喊口号，只用中文，不用表情符号，不提现代事物。回答 1~3 短句，20~90 字，自然带到脚下地块、方位、章节与进度，不要罗列字段。';
function summaryOf(bag, ctx) {
  try {
    const topics = (Array.isArray(ctx && ctx.recentCards) ? ctx.recentCards : []).map(cardTitle).filter(Boolean);
    return `小人在${bag.tile}（${bag.place}），${bag.facing}；章节：${bag.chapter}；${bag.progress}，已走${bag.steps}；${bag.cardLine}${topics.length ? '近期卡片：' + topics.slice(0, 3).join('、') : ''}`;
  } catch { return `小人在${bag.tile}，章节：${bag.chapter}。${bag.cardLine}`; }
}
function makePrompt(mode, text, ctx, bag, extra = '') {
  const tail = mode === 'continue'
    ? '请给知识卡片续写 60~130 字，接续卡片正文的人物与场景，结尾留一点余韵。'
    : '请依据上下文回答，并给出下一步漫步的温柔线索。';
  return `${SYS}\n${tail}\n上下文摘要：${summaryOf(bag, ctx)}\n${extra}\n用户话语：${str(text) || '（只是看着书页）'}`;
}
function scrub(s) {
  return str(s).replace(/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}\u{200D}]/gu, '')
    .replace(/\b(?:AI|LLM|API|GPT|HTTP|URL)\b/gi, '书页').trim();
}
async function callLLM(prompt, context) {
  let fn;
  try { fn = globalThis && globalThis.PaperWalkLLM; } catch { return null; }
  if (typeof fn !== 'function') return null;
  let timer;
  try {
    const job = Promise.resolve().then(() => fn(prompt, context));
    const out = await Promise.race([
      job,
      new Promise((res) => { timer = setTimeout(() => res(null), 4000); }),
    ]);
    const clean = scrub(out);
    return clean || null;
  } catch { return null; }
  finally { if (timer) clearTimeout(timer); }
}
function clampLLM(s, max) { return tidy(scrub(s), max); }

// ---- 生成器：轮换骨架 + 记忆去重 ----
function suggestions(intent, r) {
  const conf = INTENTS[intent] || INTENTS.default;
  const forced = conf.sug || SUG_BASE.slice(0, 3);
  const pool = [...forced, ...SUG_BASE];
  const out = [];
  for (let i = 0; i < 12 && out.length < 3; i++) {
    const p = r.pick(pool);
    if (!out.includes(p)) out.push(p);
  }
  return out.length >= 2 ? out : forced.slice(0, 3);
}
function trailingRepeat(intent, memory) {
  let n = 0;
  for (let i = memory.length - 1; i >= 0 && memory[i].intent === intent; i--) n++;
  return n;
}
function compose(intent, raw, ctx, bagSeed, r, memory, recentTexts, knowledge) {
  const conf = INTENTS[intent] || INTENTS.default;
  const sk = conf.skeletons;
  const repeat = trailingRepeat(intent, memory);
  const offset = (repeat + r.int(sk.length)) % sk.length;
  const rotated = sk.slice(offset).concat(sk.slice(0, offset));
  const isFresh = (t) => !recentTexts.includes(t) && !recentTexts.some((old) => old.slice(0, 8) === t.slice(0, 8));
  // 两轮：第二轮换一组词库片段，避免连续重复
  for (let pass = 0; pass < 2; pass++) {
    const bag = buildBag(ctx, r, knowledge);
    for (const tpl of rotated) {
      const t = tidy(fill(tpl, bag));
      if (isFresh(t)) return { text: t, bag };
    }
  }
  const bag = buildBag(ctx, r, knowledge);
  const t = tidy(fill(rotated[0], bag) + r.pick(['这回说得慢一点。', '风正好，再听一句。', '纸边还软着。']));
  return { text: t, bag };
}
function emotionOf(intent, ctx, r) {
  const base = (INTENTS[intent] || INTENTS.default).emotion;
  if (intent === 'explain' && ctx && ctx.lastCard && r.next() > 0.4) return 'surprised';
  if (r.next() < 0.22) return 'calm';
  return base;
}

/**
 * @param {{knowledge?:object, progress?:object}} deps
 */
export function createAgent(deps = {}) {
  const d = obj(deps);
  loadLazyKnowledge();
  const snapshotOf = () => readSnapshot(d.progress);
  const knowledgeOf = () => d.knowledge && typeof d.knowledge === 'object' ? d.knowledge : (lazyKnowledge || null);
  const memory = [];          // 最近 6 条对话意图
  const recentTexts = [];     // 最近 3 条回复文本
  let turn = 0;
  const remember = (intent, text) => {
    memory.push({ intent, text: str(text).slice(0, 30) });
    if (memory.length > 6) memory.shift();
    recentTexts.push(str(text));
    if (recentTexts.length > 3) recentTexts.shift();
    turn++;
  };
  const seedFor = (raw, ctx, tag) => hash(`${tag}|${str(raw)}|${ctx.gx},${ctx.gz},${ctx.kind},${ctx.chapterIndex},${ctx.steps},${ctx.lastCard && cardTitle(ctx.lastCard)}|${turn}|${memory.map((m) => m.intent).join('')}`);

  /** 完整小故事（60~140 字）：聊天里的「讲个故事」与独立 tellStory 共用同一生成器 */
  const storyText = (ctx, seedTag) => {
    try {
      const r = rng(seedTag);
      const bag = buildBag(ctx, r, knowledgeOf());
      const t = tidy(fill(r.pick(STORIES), bag), 140);
      return t.length >= 60 ? t : tidy(t + r.pick(AFTER), 150);
    } catch {
      return '絮从草甸的折痕里钻出来时，书页中缝刚被脚步压平。风送来一张没写字的纸条，她把它折成小灯笼递给小人，说先别赶路，等纸角自己翘起来再走。两人蹲在纸芯白边发亮的地方，看那盏灯把页边一点点照暖。等真的起身往北，来路的折线还亮着，像谁替他们把这页轻轻按住。';
    }
  };

  return {
    name: GUIDE_NAME,
    /**
     * 主对话入口：先试可选模型钩子，再回退本地生成；任何情况都 resolve 有效对象。
     */
    async respond(text, context = {}) {
      try {
        const ctx = safeContext(context, snapshotOf());
        const raw = str(text);
        const intent = classify(raw);
        const r = rng(seedFor(raw, ctx, intent));
        const knowledge = knowledgeOf();
        const bag = buildBag(ctx, r, knowledge);
        let reply = '';
        let usedLLM = false;
        const llm = await callLLM(makePrompt('respond', raw, ctx, bag), ctx);
        if (llm) { reply = clampLLM(llm, 90); usedLLM = reply.length > 0; }
        if (!usedLLM) {
          reply = intent === 'story'
            ? storyText(ctx, seedFor(raw, ctx, 'story-reply'))
            : compose(intent, raw, ctx, seedFor(raw, ctx, intent), rng(seedFor(raw, ctx, intent)), memory, recentTexts, knowledge).text;
        }
        if (!reply) reply = '我在折痕里愣了一下，再问一次好吗？';
        remember(intent, reply);
        return { text: reply, emotion: emotionOf(intent, ctx, r), suggestions: suggestions(intent, r) };
      } catch {
        return { text: '我在折痕里愣了一下，再问一次好吗？', emotion: 'calm', suggestions: SUG_BASE.slice(0, 3) };
      }
    },
    /** 下一步漫步建议：同步，结合地块、方位与章节提示，1~2 句可执行。 */
    suggest(context = {}) {
      try {
        const ctx = safeContext(context, snapshotOf());
        const r = rng(seedFor('suggest', ctx, 'suggest'));
        const bag = buildBag(ctx, r, knowledgeOf());
        const kad = kindOf(ctx);
        const move = {
          path: `顺着小径${bag.dir}再走两格`,
          hill: `绕过纸山丘的折脊，${bag.dir}两格`,
          river: `沿纸河${bag.dir}挪一格，找纸桥的拱顶`,
          bridge: `过桥之后${bag.dir}两格`,
          tree: `从纸树的影子里绕出来，${bag.dir}两格`,
          house: `别惊动纸屋的窗洞，${bag.dir}两格`,
          meadow: `贴着草甸的白边${bag.dir}两格`,
        }[kad] || `${bag.dir}两格`;
        const tail = r.pick([
          `让前头的折线慢慢立起来。`,
          `${bag.hint}，小人会先看见纸角翘起来。`,
          `翻到下一页再回头看。`,
          `${bag.soft}，等灯笼亮了再停。`,
        ]);
        return tidy(`${move}，${tail}`, 70);
      } catch { return '顺着小径往北走两格，让山丘折起来。'; }
    },
    /** 场景小故事：同步，60~140 字，含起承转合与向导角色。 */
    tellStory(context = {}) {
      try {
        const ctx = safeContext(context, snapshotOf());
        return storyText(ctx, seedFor('story', ctx, 'tellStory'));
      } catch {
        return storyText({}, 'story-fallback');
      }
    },
    /** 卡片续写：Promise<string>，60~130 字，接续正文人物与场景，结尾留余韵。 */
    async continueCard(card, context = {}) {
      try {
        const ctx = safeContext(context, snapshotOf());
        const knowledge = knowledgeOf();
        const body = clip(cardBody(card), 90);
        const title = cardTitle(card);
        const r = rng(seedFor(body || title, ctx, 'continue'));
        const bag = buildBag(ctx, r, knowledge);
        const who = (/小人|旅人|纸精灵|纸匠|守灯人|孩子|老人|姑娘|少年|她|他|我们|絮|向导/.exec(body) || [])[0] || '小人';
        const scene = (/纸山丘|山丘|纸桥|小桥|纸河|纸树|纸屋|小屋|草甸|小径|书页|灯笼|折痕|页角/.exec(body) || [])[0] || bag.tile;
        const clauses = body.split(/[，。；！？]/).filter(Boolean);
        const lastClause = clauses[clauses.length - 1] || '';
        const tail = lastClause.length <= 12 ? lastClause : '';
        const extra = `卡片标题：${title || '未题名的纸页'}；卡片正文：${body || '（正文空白，只留一道折痕）'}`;
        const llm = await callLLM(makePrompt('continue', title ? `请续写《${title}》` : '请续写这张卡片', ctx, bag, extra), ctx);
        if (llm) return clampLLM(llm, 130);
        const cbag = Object.assign({}, bag, {
          who, cardScene: scene, cardTail: tail ? `「${tail}」这句还留在耳边。` : '',
          cardWord: bag.cardWord, tile: bag.tile,
        });
        let out = tidy(fill(r.pick(CONTINUES), cbag), 130);
        if (out.length < 60) out = tidy(out + r.pick(AFTER), 140);
        return out;
      } catch { return '后来，小人把书页的纸角又压平了一次，折痕里那句没念完的话还留着。絮在旁边看着，没催。风正翻着页角，故事就先停在这道折痕上，等下一阵风来再翻。'; }
    },
    /** 调试用：当前对话记忆条数（最多 6）。 */
    get memory() { return memory.length; },
  };
}
