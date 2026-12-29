import * as THREE from 'three';
import { PALETTE, TILE_SIZE } from '../core/config.js';

const SIZE = 72;       // 书页平面边长（远大于视野，杜绝可见边界）
const PERIOD = 9.6;    // 印刷图案的世界周期 = 4 个地块

// 无限书页：平面按地块网格吸附平移，纹理偏移同步补偿，视觉上无跳变
export function createBookPage(scene, tex) {
  const group = new THREE.Group();
  scene.add(group);

  const paperMat = new THREE.MeshStandardMaterial({
    color: 0xffffff, // 纸纹本身已是暖奶油色，避免二次相乘压暗
    map: tex.paperTexture,
    bumpMap: tex.fiberBump,
    bumpScale: 0.018,
    roughness: 1,
    metalness: 0,
  });
  const pageGeo = new THREE.PlaneGeometry(SIZE, SIZE, 1, 1);
  pageGeo.rotateX(-Math.PI / 2);
  const page = new THREE.Mesh(pageGeo, paperMat);
  page.receiveShadow = true;
  group.add(page);

  // 页上印刷：虚线小径、等高线、罗盘（透明叠加）
  const printMat = new THREE.MeshBasicMaterial({
    map: tex.printTexture,
    transparent: true,
    opacity: 0.85,
    depthWrite: false,
    polygonOffset: true,
    polygonOffsetFactor: -2,
    polygonOffsetUnits: -2,
  });
  const print = new THREE.Mesh(new THREE.PlaneGeometry(SIZE, SIZE), printMat);
  print.rotation.x = -Math.PI / 2;
  print.position.y = 0.004;
  group.add(print);

  // 中缝：暖褐色折痕与浅浅的 V 形阴影
  // 中缝用无厚度平面，避免细长盒体在阴影贴图上产生纵向条纹伪影
  const gutter = new THREE.Mesh(
    new THREE.PlaneGeometry(0.10, SIZE),
    new THREE.MeshBasicMaterial({ color: '#a08a68', transparent: true, opacity: 0.30, depthWrite: false })
  );
  gutter.rotation.x = -Math.PI / 2;
  gutter.position.y = 0.010;
  group.add(gutter);
  for (const s of [-1, 1]) {
    const shade = new THREE.Mesh(
      new THREE.PlaneGeometry(1.1, SIZE),
      new THREE.MeshBasicMaterial({ color: '#6b5336', transparent: true, opacity: 0.055, depthWrite: false })
    );
    shade.rotation.x = -Math.PI / 2;
    shade.position.set(s * 0.62, 0.006, 0);
    group.add(shade);
  }

  // 书本厚度：叠页切边 + 封面（在视线下方，制造"书"的厚度感）
  const book = new THREE.Group();
  const edgeMat = new THREE.MeshStandardMaterial({ color: PALETTE.paperEdge, roughness: 1 });
  const shadowMat = new THREE.MeshStandardMaterial({ color: PALETTE.pageShade, roughness: 1 });
  for (let i = 0; i < 7; i++) {
    const slab = new THREE.Mesh(new THREE.BoxGeometry(SIZE - 0.05, 0.055, SIZE - 0.05), i % 2 ? edgeMat : shadowMat);
    slab.position.y = -0.06 - i * 0.058;
    slab.receiveShadow = true;
    book.add(slab);
  }
  const cover = new THREE.Mesh(
    new THREE.BoxGeometry(SIZE + 0.5, 0.16, SIZE + 0.5),
    new THREE.MeshStandardMaterial({ color: '#8a5b3d', roughness: 1 })
  );
  cover.position.y = -0.52;
  cover.receiveShadow = true;
  book.add(cover);
  group.add(book);

  // 暖色桌面（焦外背景）
  const table = new THREE.Mesh(
    new THREE.PlaneGeometry(260, 260),
    new THREE.MeshStandardMaterial({ color: '#a98c6c', roughness: 1 })
  );
  table.rotation.x = -Math.PI / 2;
  table.position.y = -0.72;
  table.receiveShadow = true;
  scene.add(table);

  // 前景页角（始终位于画面下方焦外，产生明显散景前景）
  const fg = new THREE.Group();
  const fgMat = new THREE.MeshStandardMaterial({ color: PALETTE.cream, roughness: 1, side: THREE.DoubleSide });
  for (let i = 0; i < 5; i++) {
    const strip = new THREE.Mesh(new THREE.BoxGeometry(30, 0.035, 0.55), fgMat);
    strip.position.set(0, -0.02 - i * 0.042, i * 0.24);
    strip.castShadow = false;
    fg.add(strip);
  }
  const corner = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 2.0), fgMat);
  corner.rotation.x = -Math.PI / 2 + 0.19;
  corner.rotation.z = 0.12;
  corner.position.set(-6.6, 0.13, 1.2);
  fg.add(corner);
  scene.add(fg);

  // 纹理平铺
  const repeat = SIZE / PERIOD;
  tex.paperTexture.repeat.set(repeat * 1.6, repeat * 1.6);
  tex.fiberBump.repeat.set(repeat * 1.6, repeat * 1.6);
  tex.printTexture.repeat.set(repeat, repeat);

  let lastX = NaN, lastZ = NaN;

  return {
    group,
    update(x, z) {
      const sx = Math.round(x / TILE_SIZE) * TILE_SIZE;
      const sz = Math.round(z / TILE_SIZE) * TILE_SIZE;
      if (sx !== lastX || sz !== lastZ) {
        group.position.set(sx, 0, sz);
        // 保持纹理图案锚定在世界坐标，避免平移时图案跳动
        tex.paperTexture.offset.set(sx / (PERIOD / 1.6), sz / (PERIOD / 1.6));
        tex.fiberBump.offset.set(sx / (PERIOD / 1.6), sz / (PERIOD / 1.6));
        tex.printTexture.offset.set(sx / PERIOD, sz / PERIOD);
        lastX = sx; lastZ = sz;
      }
      fg.position.set(x, 0, z + 7.6);
    },
    dispose() {
      page.geometry.dispose(); paperMat.dispose(); print.geometry.dispose(); printMat.dispose();
      scene.remove(group); scene.remove(table); scene.remove(fg);
    },
  };
}
