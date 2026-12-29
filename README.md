# 纸间行走 · 立体书地图集

**在线游玩：https://yuean-827.github.io/paper-walk/** ｜ 仓库：https://github.com/yuean-827/paper-walk

一款可在浏览器里漫步探索的 Three.js 3D 互动玩具：小小的纸片旅行者走在一本向前无限延伸的立体书上，前方地块由带折叠转轴的纸片像被弹簧托起一样展开（略微过冲、轻晃几下再停稳），身后地块重新折平贴回书页。地块由波函数坍缩（WFC）选择，相邻边缘标签强制匹配。附带一位**纸艺剪纸风格、可实时面部驱动、可互动聊天的数字人 NPC「小伴」**。

## 运行

需要 Node.js 18+（已在 Node v22.23.4 / npm 10.9.9 验证）。

```bash
npm install
npm run dev          # 开发服务器 http://localhost:5173
```

生产构建与本地预览：

```bash
npm run build        # 产物在 dist/
npm run preview      # 预览构建产物 http://localhost:4173
```

`dist/` 已设置 `base: './'`，可直接放到任意静态服务器/子目录下托管，无需改写资源路径（浏览器安全策略下请用 HTTP 服务打开，不要用 `file://` 直接双击 index.html）。

### 部署到 GitHub Pages
仓库已包含构建产物 `dist/`。推送到 GitHub 后，在仓库 **Settings → Pages → Deploy from a branch** 选择 `main` 分支的 `/dist` 目录即可获得 `https://<用户名>.github.io/<仓库名>/` 的在线链接。也可用 `npm run build && npm run preview` 本地验证。

## 操作

| 操作 | 说明 |
|------|------|
| `W A S D` / 方向键 | 行走（镜头平滑跟随） |
| 点击书页地面 | 自动走向点击处 |
| 点击右下角「聊聊」或书页里的数字人立牌 | 打开与「小伴」的聊天面板 |
| `P` | 显示/隐藏帧率与调试信息 |
| `T` | 开关移轴景深后期（性能回退用） |
| `M` | 静音/取消静音 |

URL 参数：`?chat=1` 直接展开聊天；`?stats=1` 显示性能面板；`?clean=1` 隐藏全部 UI（用于无界面截图对比）。

## 技术要点

- **Vite + Three.js (r171)**，纯前端、无外部素材依赖（概念图为 ImageGen 生成、纸张纹理为 Canvas 程序化烘焙 + 一张 ImageGen 卡纸扫描增强）。
- **WFC**：`src/core/wfc.js`，23 种地块（含路径/河流/桥梁的多种朝向），AC-3 约束传播、位掩码域、稀疏 Map 无限坐标、可复现种子、冲突自动回溯。
- **折叠动画**：`src/world/Tile.js`，平行抬升连杆（转轴 → 支撑纸带 → 反向旋转保持水平的平台），欠阻尼弹簧 ζ≈0.55 产生约 12% 过冲与 2–3 次轻晃；每块展开角由 WFC 的 `height` 决定，形成纸艺地形起伏。
- **纸张质感**：模切纸轮廓（圆角/波浪边）＋白色纸芯侧壁材质＋1024² 纤维噪声/凹凸＋页上虚线小径、等高线、罗盘印刷。
- **光照与后期**：暖主光 + 冷补光 + 灯笼点光，1024² PCFSoft 阴影；自研三趟移轴景深（焦点带 + 上下渐进虚化 + 暗角/颗粒），后期缓冲 0.85× 缩放。
- **音效**：`src/core/audio.js` 纯 Web Audio 程序合成纸片扑动（噪声突发 → 带通/共振 → 快速衰减 → 二次回弹），每次基频随机 ±8%，首次用户手势后解锁。
- **数字人**：形象采用用户指定的纸片旅行者插画（`public/npc/paper-boy.jpg`，裁为 3:4 半身像）；`src/npc/Avatar.js` 用 Canvas 2D 绘制并保留参数化面部驱动 `drive({blink, gazeX, gazeY, smile, mouthOpen, brow, headTilt, happy})`、自动眨眼/视线游移/呼吸/说话口型；`src/npc/Chat.js` 离线中文回复引擎（66 条、关键词上下文、打字延迟与情绪联动）。同一张实时驱动画布也作为书页里的纸片立牌。旧版 Three.js 分层卡纸头像备份于 `docs/Avatar3D-backup.js`。

## 盲评与验证记录

- 两轮独立盲评 A/B（随机顺序并排对比）与迭代记录见 `docs/WORKLOG.md`；参考图在 `references/concepts/`，成品截图在 `captures/`。
- 端到端冒烟测试脚本：`docs/smoke-test.mjs`、`docs/fold-test.mjs`、`docs/raf-test.mjs`（需 Chrome 开启 `--remote-debugging-port=9222`）。已验证 WASD 与点击行走、弹簧过冲、身后折平、聊天回复、镜头跟随。
- 性能预算：像素比 ≤1.5、≤121 活跃地块、单块 <500 三角形、1024² 阴影、3 趟全屏后期（0.85×）。**本环境只有 SwiftShader 软件光栅器、无物理 GPU，无法实测中档笔记本 60fps**；`P` 面板显示真实帧间隔，可在目标机器上核验。

## 已知取舍

- 环境无 Blender CLI，带折叠转轴的地块/旅行者改为 Three.js 程序化生成（等价于 Blender 烘焙后 glTF 的节点转轴结构）；详见 `docs/ASSUMPTIONS.md`。
- WFC 网格地块是用户明确要求的机制，因此保留规则格网（评审曾建议改为连续地形，未采纳）。
- 聊天回复为离线规则引擎（无网络/API 调用），保证工程始终可运行、无密钥依赖。
