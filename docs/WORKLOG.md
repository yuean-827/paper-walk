# 工作日志（只追加，不修改旧记录）

## 2026-12-29 12:53 — 启动
- 环境：Node v22.23.4 / npm 10.9.9 / Python 3.13；无 Blender。
- 检索真实立体书实拍 2 张（站酷/哔哩哔哩来源，折叠山体、隧道与书脊结构），存于 `searched-images/`。
- ImageGen 生成 5 张概念图，存于 `references/concepts/`：书页旅行者、折起山地、纸屋村落、折叠转轴、无限书页。
- 视觉基准提炼：奶油书页 + 层叠剪纸白芯切边 + 赭石/芥末/鼠尾草/灰蓝 + 虚线地图印刷 + 灯笼暖主光/冷补光 + 高处俯拍移轴虚化。
- 建立 10 个组件及可衡量目标、3 份子代理接口契约，见 `docs/COMPONENTS.md`；假设见 `docs/ASSUMPTIONS.md`。

## 2026-12-29 13:00 — 骨架与子代理组件
- 建立 Vite + Three.js 工程（base './'），占位模块保证全程 `npm run build` 通过；`npm install` 完成。
- 三个子代理分别交付：WFC（23 种地块、AC-3 传播、稀疏无限坐标、冲突回溯）、Web Audio 纸片扑动合成、纸张纤维/印刷纹理（含 ImageGen 卡纸扫描异步增强）。
- 主程序交付书页、平行抬升折叠地块、旅行者、光照、移轴后期、输入与镜头跟随。

## 2026-12-29 13:10 — 追加需求：纸艺数字人
- ImageGen 生成《纸艺数字人半身像》概念图；新增子代理交付 `src/npc/Avatar.js`（参数化面部驱动）与 `Chat.js`（66 条离线回复）。
- 主程序集成：聊天面板 + 书页里的实时驱动纸片立牌（点击可聊天）、`?chat=1`/`?stats=1`/`?clean=1` 参数。
- 修复真实 bug：`index.html` 缺少 `#stats` 导致每帧统计分支抛异常。

## 2026-12-29 13:20 — 第一轮盲评 A/B
- 场景：评审者以 99% 认出参考图，指出棋盘格、纸芯切边、移轴光影、书本形态与细节密度差距。
- 数字人：评审者以 93% 认出参考图，指出纯色平涂、等粗白边、无投影/折痕、发片层叠不足。
- 迭代（采纳）：反照率补偿提亮、模切纸圆角波浪边、6 层等高线剪纸山、细节密度提升、柔和分层投影、纤维噪声增强、白芯切边受光侧偏移、后期缓冲 0.85×、无 UI 截图模式。
- 保留（用户明确指示优先）：WFC 规则网格地块机制、暖主光/冷补光、程序合成音效。

## 2026-12-29 13:26 — 第二轮盲评 A/B 与核验
- 场景：仍以 97% 认出参考图；发现并修复中缝细长盒体在阴影贴图上的纵向条纹伪影，压低灯笼光斑。
- 数字人：仍以 94% 认出参考图；指出"等频竖条/规则虚线网格"过度程序化 → 回退为不规则手工压纹（抖动间距/长度/透明度），新增 12 片弧形发缕叠压与径向羽化腮红。
- 端到端冒烟（CDP）：WASD 与点击行走生效；弹簧过冲 16 块、maxF=1.088；后退后 33 块 target=0、36 块已折平；聊天「今天有点累」→「把背包放下来，我替你看着风景。」；活跃地块上限 121。
- 性能：修正 fps 统计为真实帧间隔；本环境仅 SwiftShader 软件光栅器（约 0.5 s/帧），无物理 GPU，60 fps 目标以静态预算保证，实机需核验。
- 组件 `general-purpose-1`（WFC 自测阶段）因 429 额度用尽失败；文件已落盘并由主程序侧独立验证，未引用其自测结论。
- 交付：`npm run build` 通过，`dist/` 可用；README、组件清单、假设与测试脚本归档。

## 2026-12-29 13:39 — 换用指定数字人形象 + GitHub 准备
- 用户提供纸片旅行者插画（1280×1280），复制为 `public/npc/paper-boy.jpg`；用坐标网格标定五官后裁出 3:4 半身像（含发光贝壳、斗篷）。
- 重写 `src/npc/Avatar.js` 为 Canvas 2D 形象 + 参数化实时面部驱动叠加（眨眼眼睑/睫毛线、视线高光、羽化腮红、说话口型、眉弧、呼吸与歪头），接口与旧版完全一致，`Chat.js`/`main.js` 无需改动；旧 3D 实现备份 `docs/Avatar3D-backup.js`。
- 生产构建通过，`dist/npc/paper-boy.jpg` 已包含；截图确认聊天面板头像与书页立牌均换成新形象。
- 本地 Git 仓库初始化并提交（47 个文件，含 `dist/`），`.gitignore` 排除 `node_modules/`、`.workbuddy/`、`captures/`。
- GitHub 推送受阻：环境无 `gh`、无 git 凭据/令牌，匿名创建仓库与 gist 均返回 401；已展示 GitHub 连接器授权卡片，等待用户授权或提供 PAT 后即可建仓推送并开启 Pages。

## 2026-12-29 13:50 — GitHub 上传成功
- 连接器连上后 `git credential fill` 已能取到 GitHub OAuth 凭据（`yuean-827`）；REST API 认证通过。
- `git push` 两次失败：代理 `CONNECT tunnel failed 502` / `curl 55 Connection was reset`，而 `api.github.com` 可直连 → 改用 GitHub Git Data API 逐文件建 blob、建树、建提交并强制更新 `refs/heads/main`（40 个文件，提交 `443c70f`）。脚本 `docs/github-api-upload.py`。
- Pages 只允许 `/` 或 `/docs`，因此把 `dist/` 内容作为 `gh-pages` 分支根发布（提交 `609b0b3`），开启 Pages `gh-pages /`。脚本 `docs/github-pages-setup.py`。
- 线上验证：`https://yuean-827.github.io/paper-walk/` 返回 200、标题正确；`npc/paper-boy.jpg`、`textures/paper-grain.png`、JS/CSS 资源均 200。仓库 `https://github.com/yuean-827/paper-walk`。
- 非运行必需的大型概念图（约 30MB）留在本地 `references/concepts/`，未纳入版本库以减小仓库体积。

## 2026-12-29 14:10 — AI 驱动的互动叙事扩展
- 按「每个组件由一个子代理负责、各自管理自己的文件」并行交付三个自包含组件：`src/narrative/Knowledge.js`（84 张卡，7 地块 × 4 类，mulberry32 加权抽样）、`Agent.js`（11 类意图、上下文生成、故事与续写、可选 `PaperWalkLLM` 钩子 4s 回退）、`Progress.js`（碎片→灯笼→五章、localStorage 容错）。三个文件均通过 `node --check` 与独立动态 import 自检。
- 集成层自写：`src/narrative/Overlay.js` + `overlay.css`（主标题/副标题/完整题名/核心立意与关键词 HUD、章节进度条、8 盏灯笼、絮说建议、折角提示与纸页卡片、顶部短提示）；`src/npc/Chat.js` 扩展异步 `responder` / `getContext` / 快捷提问 / 追问建议 / `ask` / `push`；`main.js` 监听跨格触发卡片、进度订阅、章节聊天播报、AI 续写与 `?clean=1` 隐藏叙事 UI；`index.html` 换主标题/副标题/描述/关键词与内联 SVG favicon。
- 修复：初始化期 `liveContext()` 早于坐标变量声明的 TDZ 报错；`Agent.js` 惰性动态 import 在构建产物里变成 `/assets/Knowledge.js` 的 404 请求（改为依赖注入）；「讲个故事」回答过短（`respond` 复用 `tellStory` 生成器，现 120–140 字）；续写模板把完整章节名塞进「回头望了一眼」的位置；顶部提示并发叠加上限 3 条。
- CDP 端到端核验（`captures/narrative-check.mjs`、`final-check.mjs`）：首格必出卡片、查看后收入卡片册并刷新 HUD、AI 续写同时进卡片与聊天、四类上下文问答与追问建议、行走触发碎片提示、直接推进 16 格后 10 碎片/2 灯笼/第四章且 HUD 与聊天同步、故事 120 字、运行时零异常。截图 `captures/final-narrative.png` 与 `final-narrative-progress.png` 确认纸艺暖光一致性。
- README 改为新主标题/副标题/核心立意/关键词，补叙事机制、操作表、LLM 钩子与组件接口；`docs/COMPONENTS.md` 追加 C12–C15 与 D–H 接口契约，`docs/ASSUMPTIONS.md` 追加 11–12 条。
