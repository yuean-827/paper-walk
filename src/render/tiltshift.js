import * as THREE from 'three';

// 移轴摄影效果：焦点带（画面中下部）清晰，上下两端明显虚化。
// 场景渲染到 rtScene，两趟可分离高斯模糊到 rtBlurA/rtBlurB，最后合成（含暗角与颗粒）。
const VERT = /* glsl */ `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`;

const COC = /* glsl */ `
uniform float uFocusY;
uniform float uFocusHalf;
uniform float uFade;
float coc(vec2 uv) {
  float d = uv.y - uFocusY;
  float asym = d < 0.0 ? 1.18 : 0.92;
  return clamp(smoothstep(uFocusHalf, uFocusHalf + uFade, abs(d) * asym), 0.0, 1.0);
}
`;

const BLUR_FRAG = /* glsl */ `
precision highp float;
varying vec2 vUv;
uniform sampler2D tDiffuse;
uniform vec2 uDir;
uniform vec2 uResolution;
uniform float uMaxRadius;
${COC}

void main() {
  float c = coc(vUv);
  vec2 st = uDir / uResolution * (0.35 + c * uMaxRadius);
  vec4 sum = vec4(0.0);
  sum += texture2D(tDiffuse, vUv) * 0.227027;
  sum += texture2D(tDiffuse, vUv + st * 1.3846) * 0.316216;
  sum += texture2D(tDiffuse, vUv - st * 1.3846) * 0.316216;
  sum += texture2D(tDiffuse, vUv + st * 3.2308) * 0.070270;
  sum += texture2D(tDiffuse, vUv - st * 3.2308) * 0.070270;
  gl_FragColor = sum;
}
`;

const FINAL_FRAG = /* glsl */ `
precision highp float;
varying vec2 vUv;
uniform sampler2D tScene;
uniform sampler2D tBlur;
uniform float uTime;
${COC}

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}

void main() {
  vec3 sharp = texture2D(tScene, vUv).rgb;
  vec3 soft  = texture2D(tBlur, vUv).rgb;
  float c = coc(vUv);
  vec3 col = mix(sharp, soft, c * 0.97);
  col += soft * c * 0.05;                 // 焦外轻微提亮，散景感
  vec2 q = vUv - 0.5;
  col *= 1.0 - dot(q, q) * 0.40;          // 暖色暗角
  col += (hash(vUv * 997.0 + uTime) - 0.5) * 0.011; // 极细纸张颗粒
  gl_FragColor = vec4(col, 1.0);
}
`;

export function createTiltShift(renderer, scene, camera, opts = {}) {
  const size = new THREE.Vector2();
  renderer.getSize(size);
  const pr = renderer.getPixelRatio();
  const scale = opts.scale ?? 1;   // 后期缓冲缩放：模糊本身会掩盖降采样，换取帧率

  const makeRT = (w, h, depth = false) => new THREE.WebGLRenderTarget(
    Math.max(2, Math.floor(w)), Math.max(2, Math.floor(h)),
    { minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, format: THREE.RGBAFormat, depthBuffer: depth }
  );

  let rtScene = makeRT(size.x * pr * scale, size.y * pr * scale, true);
  let rtBlurA = makeRT(size.x * pr * scale, size.y * pr * scale);
  let rtBlurB = makeRT(size.x * pr * scale, size.y * pr * scale);

  const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), null);
  const quadScene = new THREE.Scene();
  quadScene.add(quad);
  const quadCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

  const common = {
    uFocusY:    { value: opts.focusY ?? 0.47 },
    uFocusHalf: { value: opts.focusHalf ?? 0.115 },
    uFade:      { value: opts.fade ?? 0.30 },
    uTime:      { value: 0 },
    uResolution:{ value: new THREE.Vector2(rtScene.width, rtScene.height) },
    uMaxRadius: { value: opts.maxRadius ?? 5.4 },
    uDir:       { value: new THREE.Vector2(1, 0) },
  };

  const blurMat = new THREE.ShaderMaterial({
    vertexShader: VERT, fragmentShader: BLUR_FRAG,
    uniforms: {
      tDiffuse: { value: null }, uDir: common.uDir, uResolution: common.uResolution,
      uFocusY: common.uFocusY, uFocusHalf: common.uFocusHalf, uFade: common.uFade,
      uMaxRadius: common.uMaxRadius,
    },
    depthTest: false, depthWrite: false,
  });

  const finalMat = new THREE.ShaderMaterial({
    vertexShader: VERT, fragmentShader: FINAL_FRAG,
    uniforms: {
      tScene: { value: rtScene.texture }, tBlur: { value: rtBlurB.texture },
      uFocusY: common.uFocusY, uFocusHalf: common.uFocusHalf, uFade: common.uFade,
      uTime: common.uTime,
    },
    depthTest: false, depthWrite: false,
  });

  let enabled = true;
  const draw = (material, target) => {
    quad.material = material;
    renderer.setRenderTarget(target);
    renderer.render(quadScene, quadCam);
  };

  return {
    get enabled() { return enabled; },
    set enabled(v) { enabled = v; },
    setSize(w, h, pixelRatio) {
      const pw = Math.max(2, Math.floor(w * pixelRatio * scale));
      const ph = Math.max(2, Math.floor(h * pixelRatio * scale));
      rtScene.setSize(pw, ph); rtBlurA.setSize(pw, ph); rtBlurB.setSize(pw, ph);
      common.uResolution.value.set(pw, ph);
      finalMat.uniforms.tScene.value = rtScene.texture;
      finalMat.uniforms.tBlur.value = rtBlurB.texture;
    },
    render(time) {
      if (!enabled) {
        renderer.setRenderTarget(null);
        renderer.render(scene, camera);
        return;
      }
      common.uTime.value = time;
      renderer.setRenderTarget(rtScene);
      renderer.clear();
      renderer.render(scene, camera);

      blurMat.uniforms.tDiffuse.value = rtScene.texture;
      common.uDir.value.set(1, 0);
      draw(blurMat, rtBlurA);

      blurMat.uniforms.tDiffuse.value = rtBlurA.texture;
      common.uDir.value.set(0, 1);
      draw(blurMat, rtBlurB);

      draw(finalMat, null);
    },
    dispose() {
      rtScene.dispose(); rtBlurA.dispose(); rtBlurB.dispose();
      blurMat.dispose(); finalMat.dispose(); quad.geometry.dispose();
    },
  };
}
