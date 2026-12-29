import * as THREE from 'three';
import { createMaterialLibrary } from './TileFactory.js';

function shape(points) {
  const s = new THREE.Shape();
  s.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) s.lineTo(points[i][0], points[i][1]);
  s.closePath();
  return s;
}
function cut(s, depth = 0.04) {
  const g = new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: false, curveSegments: 8, steps: 1 });
  g.translate(0, 0, -depth / 2);
  return g;
}
function piece(s, face, edge, z = 0) {
  const m = new THREE.Mesh(cut(s), [face, edge]);
  m.position.z = z;
  m.castShadow = true;
  return m;
}

const S = {
  coat: shape([[-0.20, 0.36], [0.19, 0.36], [0.24, 0.86], [0.13, 0.98], [-0.14, 0.98], [-0.25, 0.86]]),
  head: shape([[-0.135, 0], [0.135, 0], [0.15, 0.10], [0.13, 0.22], [0.06, 0.29], [-0.07, 0.29], [-0.14, 0.22], [-0.15, 0.10]]),
  hatBrim: shape([[-0.24, 0], [0.24, 0], [0.21, 0.045], [-0.21, 0.045]]),
  hatTop: shape([[-0.15, 0], [0.15, 0], [0.12, 0.16], [0.05, 0.20], [-0.06, 0.20], [-0.13, 0.16]]),
  leg: shape([[-0.048, -0.36], [0.048, -0.36], [0.055, 0], [-0.055, 0]]),
  arm: shape([[-0.045, -0.30], [0.045, -0.30], [0.05, 0], [-0.05, 0]]),
  pack: shape([[-0.16, 0], [0.16, 0], [0.18, 0.30], [0.12, 0.38], [-0.12, 0.38], [-0.18, 0.30]]),
  lamp: shape([[-0.075, 0], [0.075, 0], [0.075, 0.13], [0.045, 0.17], [-0.045, 0.17], [-0.075, 0.13]]),
  lampGlow: shape([[-0.05, 0.015], [0.05, 0.015], [0.05, 0.115], [-0.05, 0.115]]),
};

// 小小的纸片旅行者：全部为带白色纸芯切边的薄剪影，含背包、帽子与灯笼
export function createTraveler(scene) {
  const lib = createMaterialLibrary();
  const root = new THREE.Group();
  root.scale.setScalar(0.80); // 小小纸片旅行者，约为画面高度的 1/16
  scene.add(root);

  const body = new THREE.Group();
  root.add(body);

  // 背包在身后
  const pack = piece(S.pack, lib.terra, lib.edge, -0.055);
  pack.position.set(0.02, 0.52, -0.055);
  pack.rotation.z = -0.09;
  body.add(pack);

  // 两条腿以髋部为轴摆动
  const legs = [];
  for (const sign of [-1, 1]) {
    const pivot = new THREE.Group();
    pivot.position.set(sign * 0.095, 0.40, sign * 0.012);
    const m = piece(S.leg, lib.brown, lib.edge);
    pivot.add(m);
    body.add(pivot);
    legs.push(pivot);
  }

  const coat = piece(S.coat, lib.mustard, lib.edge, 0.02);
  body.add(coat);

  const arm = piece(S.arm, lib.brown, lib.edge, 0.055);
  arm.position.set(0.21, 0.82, 0.055);
  arm.rotation.z = 0.42;
  body.add(arm);

  const head = piece(S.head, lib.cream, lib.edge, 0.025);
  head.position.set(0, 0.98, 0.025);
  body.add(head);
  const brim = piece(S.hatBrim, lib.brown, lib.edge, 0.03);
  brim.position.set(0, 1.24, 0.03);
  body.add(brim);
  const top = piece(S.hatTop, lib.brown, lib.edge, 0.03);
  top.position.set(0, 1.28, 0.03);
  body.add(top);

  // 手中灯笼
  const lamp = piece(S.lamp, lib.mustard, lib.edge, 0.075);
  lamp.position.set(0.34, 0.55, 0.075);
  body.add(lamp);
  const glow = new THREE.Mesh(cut(S.lampGlow, 0.012), lib.glow);
  glow.position.set(0.34, 0.565, 0.088);
  body.add(glow);

  // 接触阴影（软纸片感）
  const contact = new THREE.Mesh(
    new THREE.CircleGeometry(0.30, 20),
    new THREE.MeshBasicMaterial({ color: '#5b432b', transparent: true, opacity: 0.20, depthWrite: false })
  );
  contact.rotation.x = -Math.PI / 2;
  contact.position.y = 0.006;
  root.add(contact);

  let phase = 0;
  let yaw = 0;
  const pos = new THREE.Vector3(0, 0, 0);

  return {
    root,
    get position() { return pos; },
    setPosition(x, y, z) {
      pos.set(x, y, z);
      root.position.set(x, y, z);
    },
    update(dt, speed, dir) {
      const moving = speed > 0.05;
      phase += dt * (moving ? 7.5 + speed * 1.6 : 1.2);
      const swing = moving ? Math.sin(phase) * 0.42 : Math.sin(phase) * 0.02;
      legs[0].rotation.x = swing;
      legs[1].rotation.x = -swing;
      const bob = moving ? Math.abs(Math.sin(phase)) * 0.028 : Math.sin(phase) * 0.006;
      body.position.y = bob;
      body.rotation.z = moving ? Math.sin(phase) * 0.038 : 0;
      const want = THREE.MathUtils.clamp(Math.atan2(dir.x, -dir.y) * 0.30, -0.42, 0.42);
      yaw += (want - yaw) * (1 - Math.exp(-6 * dt));
      root.rotation.y = yaw;
    },
  };
}
