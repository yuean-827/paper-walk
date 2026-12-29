// 全局常量：暖色限定调色板、地块尺寸、相机与性能参数
export const PALETTE = {
  page:      '#f2e7cf', // 书页奶油色
  pageShade: '#e6d7b8', // 书页阴影/书脊
  paperEdge: '#fffaf0', // 卡纸切边（白色纸芯）
  cream:     '#f0e2c3',
  terracotta:'#d0805f',
  mustard:   '#e3b55c',
  sage:      '#a9bd93',
  teal:      '#79a1a0',
  slate:     '#8fa9bb', // 冷色补光下的水面
  ink:       '#9a7d58', // 印刷虚线
  lantern:   '#ffd79a',
};

export const TILE_SIZE = 2.4;      // 单块地块边长（世界单位）
export const VIEW_RADIUS = 5;      // 以旅行者为中心的展开半径（格）
export const FOLD_DURATION = 1.05; // 展开动画基准时长（秒）
export const WALK_SPEED = 2.35;    // 行走速度（单位/秒）
export const MAX_PIXEL_RATIO = 1.5;

export const CAMERA = {
  height: 9.0,
  back: 9.0,
  fov: 34,
  lookAhead: 2.2,
};
