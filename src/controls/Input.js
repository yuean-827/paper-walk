import * as THREE from 'three';

// WASD / 方向键 / 点击地面行走；点击用射线拾取到行走平面
export function createInput(canvas, camera, opts = {}) {
  const keys = new Set();
  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  const plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), -(opts.planeY ?? 1.0));
  const hit = new THREE.Vector3();
  const listeners = { gesture: [], target: [], toggle: [] };

  const emit = (name, ...args) => listeners[name].forEach((fn) => fn(...args));

  const onKeyDown = (e) => {
    const k = e.key.toLowerCase();
    if (['w', 'a', 's', 'd', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright', ' '].includes(k)) e.preventDefault();
    emit('gesture');
    if (k === 'p') emit('toggle', 'stats');
    else if (k === 't') emit('toggle', 'tilt');
    else if (k === 'm') emit('toggle', 'mute');
    keys.add(k);
  };
  const onKeyUp = (e) => keys.delete(e.key.toLowerCase());
  const onBlur = () => keys.clear();

  const onPointerDown = (e) => {
    if (e.button !== 0) return;
    emit('gesture');
    const rect = canvas.getBoundingClientRect();
    pointer.set(((e.clientX - rect.left) / rect.width) * 2 - 1, -((e.clientY - rect.top) / rect.height) * 2 + 1);
    raycaster.setFromCamera(pointer, camera);
    if (raycaster.ray.intersectPlane(plane, hit)) emit('target', hit.clone());
  };

  window.addEventListener('keydown', onKeyDown);
  window.addEventListener('keyup', onKeyUp);
  window.addEventListener('blur', onBlur);
  canvas.addEventListener('pointerdown', onPointerDown);

  return {
    axis() {
      const x = (keys.has('d') || keys.has('arrowright') ? 1 : 0) - (keys.has('a') || keys.has('arrowleft') ? 1 : 0);
      const z = (keys.has('s') || keys.has('arrowdown') ? 1 : 0) - (keys.has('w') || keys.has('arrowup') ? 1 : 0);
      const v = new THREE.Vector2(x, z);
      if (v.lengthSq() > 1) v.normalize();
      return v;
    },
    hasKey() { return keys.size > 0; },
    on(name, fn) { if (listeners[name]) listeners[name].push(fn); },
    setPlaneY(y) { plane.constant = -y; },
    dispose() {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      window.removeEventListener('blur', onBlur);
      canvas.removeEventListener('pointerdown', onPointerDown);
    },
  };
}
