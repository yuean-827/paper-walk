import * as THREE from 'three';

// 暖色主光 + 冷色补光；柔和接触阴影；无镜面高光材质由材质侧保证 roughness=1
export function createLighting(scene) {
  const ambient = new THREE.HemisphereLight(0xfff4e2, 0x9fb3c6, 1.22);
  scene.add(ambient);

  const key = new THREE.DirectionalLight(0xffe9cf, 1.38);
  key.position.set(7.5, 13, 7);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  key.shadow.camera.left = -15;
  key.shadow.camera.right = 15;
  key.shadow.camera.top = 15;
  key.shadow.camera.bottom = -15;
  key.shadow.camera.near = 1;
  key.shadow.camera.far = 45;
  key.shadow.bias = -0.0007;
  key.shadow.normalBias = 0.022;
  key.shadow.radius = 4;
  scene.add(key);
  scene.add(key.target);

  const fill = new THREE.DirectionalLight(0xa9c4dd, 1.05);
  fill.position.set(-9, 7, -8);
  scene.add(fill);

  // 旅行者手中的小灯笼：暖色点光，跟随移动
  const lantern = new THREE.PointLight(0xffd7a6, 0.52, 5.5, 2);
  lantern.position.set(0, 1.6, 0);
  scene.add(lantern);

  return {
    key,
    lantern,
    update(x, y, z) {
      // 阴影相机跟随旅行者，保证 1024² 贴图始终覆盖可见区域
      key.position.set(x + 7.5, 13, z + 7);
      key.target.position.set(x, 0, z - 2);
      key.target.updateMatrixWorld();
      lantern.position.set(x, y + 0.95, z + 0.15);
    },
  };
}
