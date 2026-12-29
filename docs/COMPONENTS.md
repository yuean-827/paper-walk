# 纸间行走 · 组件清单与可衡量目标

参考基准：
- `references/concepts/*.png`（5 张 ImageGen 概念图，移轴纸艺微缩场景）
- `searched-images/*.jpg`（真实立体书实拍：折叠结构、书脊、印刷页）
- 视觉目标：暖奶油书页、层叠剪纸白色切边、赭石/芥末/鼠尾草/灰蓝少量暖色、虚线地图印刷、灯笼暖主光 + 冷色补光、高处俯拍移轴景深。

| # | 组件 | 负责人 | 文件 | 可衡量目标 |
|---|------|--------|------|-----------|
| C1 | 波函数坍缩地块选择 | 子代理 wfc-dev | `src/core/wfc.js` | 任意时刻相邻地块边缘标签 100% 匹配；坍缩无矛盾（冲突时自动回溯/重采样）；单次坍缩 < 1.5 ms；提供可复现种子；相邻路径/河流/桥梁不构成断头路 |
| C2 | 纸张音效合成 | 子代理 audio-dev | `src/core/audio.js` | 纯 Web Audio 程序合成，无外部音频文件；每次折叠触发 ≤ 90 ms 的纸片扑动；基频随机 ±8% 且每次不同；连续 40 次触发无爆音/削波；首次用户手势后才出声 |
| C3 | 纸张纹理与印刷细节 | 子代理 texture-dev | `src/core/textures.js` | 512² 以上可平铺哑光纤维纹理；无明显接缝；白色纸芯切边由几何边材质表现；页印刷虚线/等高线纹理透明可叠加；纹理生成 < 120 ms |
| C4 | 书页与无限地图 | 主程序 | `src/world/BookPage.js` | 书页随旅行者循环平移，无可见边界/跳变；书脊与页边始终存在；印刷纹理随页面滚动 |
| C5 | 带转轴折叠地块 | 主程序 | `src/world/Tile.js`, `TileFactory.js` | 每块有可见折叠转轴与折痕；展开为弹簧过冲（>100% 目标位）后 2–3 次衰减晃动并停稳，误差 < 0.5%；身后地块折平贴回书页；切边为白色纸芯、双面哑光；单块 < 500 三角形 |
| C6 | 纸片旅行者 | 主程序 | `src/world/Traveler.js` | 剪纸轮廓（含背包/帽子/灯笼）；行走时腿部与身体轻微摆动并带落地小跳；朝向随移动方向平滑插值；始终站在路径面上 |
| C7 | 光照与材质 | 主程序 | `src/render/lighting.js` | 暖色主光 (#ffcf82) + 冷色补光 (#9db8d0)；柔和接触阴影（1024² 阴影贴图，PCFSoft）；层叠纸轮廓之间可见柔和阴影；无镜面高光（roughness=1） |
| C8 | 移轴景深后期 | 主程序 | `src/render/tiltshift.js` | 焦点带位于画面中下部旅行者所在平面；上下两端明显虚化（散景）；单帧额外开销 < 3 ms @1080p；可关闭以便性能回退 |
| C9 | 输入与镜头 | 主程序 | `src/controls/Input.js`, `src/main.js` | WASD/方向键与点击地面（射线拾取）均可行走；镜头平滑跟随（临界阻尼，无抖动/穿越）；点击后自动走向目标点 |
| C10 | 工程与交付 | 主程序 | `package.json`, `vite.config.js`, `README.md` | `npm run dev` / `npm run build` 全程可运行；`dist/` 可直接静态托管；中档笔记本 60 fps（像素比上限 1.5，视口内 ≤ 121 活跃地块） |
| C11 | 纸艺数字人 NPC | 子代理 npc-dev | `src/npc/Avatar.js`, `Chat.js`, `chat.css` | 分层卡纸半身像、白色纸芯切边、马卡龙低饱和配色；`drive()` 8 个参数全部真实驱动部件；自动眨眼 3–6s、说话口型 2–6Hz；离线回复 ≥60 条且不连续重复；聊天面板极简非拟物 |

## 补充接口（C11，主程序集成用）
```js
createAvatar(canvas) -> { drive(params), say(text), setEmotion(name), update(dt), resize(), dispose(), canvas }
createChat({ avatar, onGesture }) -> { open(), close(), toggle(), dispose(), isOpen }
```
数字人画布同时被用作书页里的纸片立牌纹理（`CanvasTexture` 每帧更新），点击立牌附近即打开聊天。

## 接口契约（子代理必须严格遵守，不得修改其他文件）

### A. `src/core/wfc.js`
```js
export const TILES;        // [{ id, weight, edges:{n,e,s,w}, height? }]，edges 值为字符串标签
export const EDGE_LABELS;  // 所有合法标签数组
export function createWFC({ seed = 1 } = {}) -> {
  get(x, y),                    // 返回已坍缩 id 或 null（整数坐标，可为负）
  collapse(x, y),               // 坍缩该格（含约束传播），返回 id
  setCollapsed(x, y, id),       // 强制指定（用于保证旅行者脚下为 path）
  isCollapsed(x, y) -> boolean,
  candidates(x, y) -> string[], // 当前候选 id 列表
  entropy(x, y) -> number,
}
```
坐标可为任意整数（含负数），实现内部用 Map 稀疏存储。边缘标签匹配规则：格 (x,y) 的 `e` 必须等于 (x+1,y) 的 `w`，`s` 必须等于 (x,y+1) 的 `n`。

### B. `src/core/audio.js`
```js
export function createPaperAudio() -> {
  unlock(),                          // 在首次用户手势中调用，resume AudioContext
  flutter(intensity = 1, kind = 'hill'), // 一次折叠扑动；kind ∈ path/hill/tree/house/bridge/river/meadow
  step(),                            // 极轻的脚步/纸摩擦
  setMuted(bool),
  get muted(),
  dispose(),
}
```

### C. `src/core/textures.js`
```js
import * as THREE from 'three';
export function createPaperTextures() -> {
  paperTexture,   // THREE.Texture，可平铺哑光纤维底色（暖奶油），wrapS/T = RepeatWrapping
  fiberBump,      // THREE.Texture，灰度纤维噪声，作 bumpMap
  printTexture,   // THREE.Texture，透明背景上的虚线/等高线/罗盘印刷，作叠加
  dispose(),
}
```

## 工作方式
- 每个组件只管理自己的文件；主程序保证任何阶段 `npm run build` 通过。
- 盲评：独立严格评审者以随机顺序并排 A/B 对比成品截图与参考图，指出具体修改点；迭代直到难以稳定辨认且惊艳。
- 任何使效果变差的改动一律回退。工作日志只追加。用户明确指示优先于评审意见。

## 追加组件（AI 驱动的互动叙事扩展）

| 编号 | 组件 | 文件 | 可衡量目标 |
|------|------|------|-----------|
| C12 | 叙事知识库 | `src/narrative/Knowledge.js` | ≥ 60 张卡片、7 种地块 × 4 类齐备、抽取可复现且避开近期重复 |
| C13 | AI 向导智能体 | `src/narrative/Agent.js` | ≥ 10 类意图、回答嵌入位置/地块/章节/卡片、故事 60–140 字、续写 60–130 字、可选 LLM 钩子 4s 回退 |
| C14 | 探索进度 | `src/narrative/Progress.js` | 碎片→灯笼→五章阈值可复现、localStorage 容错、快照不可变 |
| C15 | 叙事浮层 | `src/narrative/Overlay.js` + `overlay.css` | HUD / 卡片 / 提示三层、纯 DOM 无 three 依赖、与纸艺暖光一致 |

### D. `src/narrative/Knowledge.js`
```js
export const CARD_TYPES = { knowledge:{label,stamp}, culture:{...}, plot:{...}, emotion:{...} };
export const CARD_COUNT;
export function drawCard({kind,gx,gz,chapter,steps,seed?,exclude?}) -> {
  id, type, typeLabel, stamp, kind, title, body, tags[], chapter, coord };
export function getCardById(id) -> card | null;
```

### E. `src/narrative/Agent.js`
```js
export const GUIDE_NAME, GUIDE_TITLE;
export function createAgent({knowledge?, progress?}) -> {
  name,
  respond(text, context) -> Promise<{text, emotion?, suggestions?}>,
  suggest(context) -> string,
  tellStory(context) -> string,
  continueCard(card, context) -> Promise<string>,
  get memory,
};
```
可选真实模型钩子：`globalThis.PaperWalkLLM(prompt, context) -> string | Promise<string>`；超时/异常静默回退本地生成引擎。
`context` 契约：`{gx,gz,kind,tileId,steps,fragments,lanterns,chapterIndex,chapter,lastCard,recentCards,direction:{x,y},cards}`。

### F. `src/narrative/Progress.js`
```js
export const CHAPTERS;  // 5 章，at = 0/3/6/9/12
export function createProgress({storageKey?, onChange?}) -> {
  visit({gx,gz,kind?}) -> {isNew,coord,gainedFragment,gainedLantern,chapterUp,chapter,fragments,lanterns,steps},
  collectCard(card) -> boolean,
  get snapshot(),   // {steps,visited,fragments,lanterns,chapterIndex,chapter,cards,cardIds,lastCard}
  on(fn), off(fn), reset(), dispose(),
};
```

### G. `src/narrative/Overlay.js`
```js
export function createOverlay({onContinue,onAsk,onView}) -> {
  setProgress(snap), setGuide(text), offerCard(card), openCard(card),
  appendContinuation(text), setThinking(bool), toast(text, warm?),
  closeCard(), setVisible(bool), dispose(),
  get currentCard, get isOpen, get isExpanded,
};
```

### H. `src/npc/Chat.js`（扩展后）
```js
export function createChat({avatar, onGesture, responder?, getContext?, quickActions?}) -> {
  open, close, toggle, ask(text), push(text, who?, extraClass?), submit(text),
  setResponder(fn), dispose, get isOpen,
};
```
`responder(text, context)` 返回 `string | Promise<string | {text, emotion, suggestions}>`；未注入时回退内置离线短句库。
