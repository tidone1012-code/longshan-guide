/* 3D 互動導覽地圖 — 載入 Blender 匯出的龍山寺模型（model.glb，meshopt 壓縮） */
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { CSS2DRenderer, CSS2DObject } from 'three/addons/renderers/CSS2DRenderer.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const L = window.LS;
const stage = document.getElementById('stage');
const msg = document.getElementById('stageMsg');
const pct = document.getElementById('stagePct');
const fail = () => { msg.hidden = false; msg.innerHTML = '<span>' + (window.__lsT ? window.__lsT('mapFail') : '') + '</span>'; };

// Blender (X 東, Y 北, Z 上) → three (x, y 上, z = -Y)
const V3 = (p, h = 0) => new THREE.Vector3(p[0], h, -p[1]);

let renderer;
try {
  renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
} catch (e) { fail(); throw e; }
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.NoToneMapping;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
stage.prepend(renderer.domElement);

const labels = new CSS2DRenderer();
labels.domElement.className = 'labels';
stage.appendChild(labels.domElement);

const scene = new THREE.Scene();
const pm = new THREE.PMREMGenerator(renderer);
scene.environment = pm.fromScene(new RoomEnvironment(renderer), 0.04).texture;
scene.environmentIntensity = 0.35;

const persp = new THREE.PerspectiveCamera(38, 1, 0.5, 900);
const ortho = new THREE.OrthographicCamera(-50, 50, 50, -50, 1, 900);
let cam = persp, vmode = 'overview', lastFocus = null, spin = false;
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const MODES = {
  overview: { cam: persp, home: { t: V(0, 1, -28), off: V(46, 56, 44) }, focus: V(30, 44, 34), polar: [0, Math.PI * 0.46] },
  tilt:     { cam: persp, home: { t: V(0, 3, -30), off: V(-30, 26, 56) }, focus: V(4, 16, 40), polar: [Math.PI * 0.3, Math.PI * 0.47] },
  top:      { cam: ortho, home: { t: V(0, 0, -26), off: V(0, 220, 0.01) }, focus: V(0, 220, 0.01), polar: [0, 0], zoom: [1.25, 2.3] }
};
persp.position.copy(MODES.overview.home.t).add(MODES.overview.home.off);

const controls = new OrbitControls(persp, renderer.domElement);
controls.target.copy(MODES.overview.home.t);
controls.enableDamping = true;
controls.maxPolarAngle = Math.PI * 0.46;
controls.minDistance = 18;
controls.maxDistance = 240;
controls.minZoom = 0.6; controls.maxZoom = 6;
controls.autoRotateSpeed = 0.35;

const hemi = new THREE.HemisphereLight(0xfff3df, 0x6b5844, 0.9); scene.add(hemi);
const sun = new THREE.DirectionalLight(0xfff1d6, 2.0);
sun.position.set(45, 90, 35);
sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
Object.assign(sun.shadow.camera, { left: -70, right: 70, top: 70, bottom: -70, near: 10, far: 260 });
sun.shadow.camera.updateProjectionMatrix();
sun.shadow.bias = -0.0005; sun.shadow.normalBias = 0.06;
sun.target.position.set(0, 0, -27);
scene.add(sun, sun.target);

const paperColor = () => {
  return 0xF3EDE2;
};
scene.fog = new THREE.Fog(paperColor(), 280, 560);

/* ---------- base plate: the temple sits on a warm stone tile ---------- */
{
  const w = 78, d = 112, r = 7, sh = new THREE.Shape();
  sh.moveTo(-w / 2 + r, -d / 2); sh.lineTo(w / 2 - r, -d / 2); sh.quadraticCurveTo(w / 2, -d / 2, w / 2, -d / 2 + r);
  sh.lineTo(w / 2, d / 2 - r); sh.quadraticCurveTo(w / 2, d / 2, w / 2 - r, d / 2); sh.lineTo(-w / 2 + r, d / 2);
  sh.quadraticCurveTo(-w / 2, d / 2, -w / 2, d / 2 - r); sh.lineTo(-w / 2, -d / 2 + r); sh.quadraticCurveTo(-w / 2, -d / 2, -w / 2 + r, -d / 2);
  const g = new THREE.ExtrudeGeometry(sh, { depth: 1.6, bevelEnabled: true, bevelSize: 0.5, bevelThickness: 0.4, bevelSegments: 2, curveSegments: 10 });
  g.rotateX(-Math.PI / 2); g.translate(0, -2.05, -26);
  const plate = new THREE.Mesh(g, [new THREE.MeshStandardMaterial({ color: '#7D876A', roughness: 1, envMapIntensity: 0.15 }), new THREE.MeshStandardMaterial({ color: '#5B4A35', roughness: 1, envMapIntensity: 0.15 })]);
  plate.receiveShadow = true; scene.add(plate);
}

/* ---------- day / night ---------- */
const glowMats = new Set();
let light = 'day';
const lamps = [[0, 8], [0, 21.5], [0, 40], [0, 63], [16, 30], [-16, 30], [16, 63], [-16, 63], [18.8, 20], [-18.8, 20], [0, -16]].map(p => {
  const l = new THREE.PointLight(0xffa24a, 0, 30, 1.4); l.position.copy(V3(p, 6)); scene.add(l); return l; });
/* ---------- daytime: swallows gliding over the roofs, drifting plum petals ---------- */
const dayFx = [];
{
  // swallow: body + forked tail + two-segment wings (inner/outer) for a natural flap
  const tri = pts => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3)); g.computeVertexNormals(); return g; };
  const innerGeo = tri([0, 0, -0.18, 0, 0, 0.22, 0.62, 0.02, 0.12, 0, 0, -0.18, 0.62, 0.02, 0.12, 0.62, 0.02, -0.08]);
  const outerGeo = tri([0, 0, -0.08, 0, 0, 0.12, 0.78, 0, 0.62, 0, 0, -0.08, 0.78, 0, 0.62, 0.42, 0, 0.12]);
  const tailGeo = tri([-0.07, 0, 0.32, 0.07, 0, 0.32, 0.2, 0, 0.95, -0.07, 0, 0.32, 0.07, 0, 0.32, -0.2, 0, 0.95]);
  const bodyGeo = new THREE.SphereGeometry(1, 12, 8); bodyGeo.scale(0.1, 0.085, 0.3); bodyGeo.translate(0, 0, -0.02);
  const bellyGeo = new THREE.SphereGeometry(1, 10, 6); bellyGeo.scale(0.075, 0.05, 0.2); bellyGeo.translate(0, -0.045, 0);
  const topMat = new THREE.MeshStandardMaterial({ color: 0x23283a, roughness: 0.7, side: THREE.DoubleSide });
  const bellyMat = new THREE.MeshStandardMaterial({ color: 0xEDE3D4, roughness: 0.9 });
  const flock = [];
  for (let i = 0; i < 11; i++) {
    const b = new THREE.Group(), bank = new THREE.Group(); b.add(bank);
    const body = new THREE.Mesh(bodyGeo, topMat), belly = new THREE.Mesh(bellyGeo, bellyMat), tail = new THREE.Mesh(tailGeo, topMat);
    const throat = new THREE.Mesh(new THREE.SphereGeometry(0.06, 8, 6), new THREE.MeshStandardMaterial({ color: 0x9C3A22, roughness: 0.8 })); throat.position.set(0, -0.015, -0.24);
    const wing = s => { const root = new THREE.Group(), tip = new THREE.Group(); root.scale.x = s; root.add(new THREE.Mesh(innerGeo, topMat)); tip.position.x = 0.6; tip.add(new THREE.Mesh(outerGeo, topMat)); root.add(tip); bank.add(root); return { root, tip }; };
    bank.add(body, belly, tail, throat);
    const L_ = wing(1), R_ = wing(-1);
    const k = 1.05 + (i % 4) * 0.1; b.scale.setScalar(k);
    b.userData = { bird: true, bank, L: L_, R: R_, ph: i * 0.9 + Math.random(), lag: i * 0.55, off: V((Math.random() - .5) * 7, (Math.random() - .5) * 2.5, (Math.random() - .5) * 7), fp: Math.random() * 6, prev: null };
    scene.add(b); dayFx.push(b); flock.push(b);
  }
  // plum petals: textured double-sided planes that tumble as they fall
  const pc = document.createElement('canvas'); pc.width = pc.height = 64; const pg = pc.getContext('2d');
  const grd = pg.createRadialGradient(32, 52, 2, 32, 30, 30); grd.addColorStop(0, '#E98FA0'); grd.addColorStop(0.45, '#F7C9CF'); grd.addColorStop(1, '#FFF3F1');
  pg.fillStyle = grd; pg.beginPath(); pg.moveTo(32, 60); pg.bezierCurveTo(6, 46, 4, 14, 22, 6); pg.quadraticCurveTo(32, 12, 42, 6); pg.bezierCurveTo(60, 14, 58, 46, 32, 60); pg.fill();
  pg.strokeStyle = 'rgba(214,120,138,.35)'; pg.lineWidth = 1; pg.beginPath(); pg.moveTo(32, 58); pg.lineTo(32, 18); pg.moveTo(32, 46); pg.lineTo(22, 22); pg.moveTo(32, 46); pg.lineTo(42, 22); pg.stroke();
  const ptex = new THREE.CanvasTexture(pc); ptex.colorSpace = THREE.SRGBColorSpace;
  const pgeo = new THREE.PlaneGeometry(0.55, 0.55);
  for (let i = 0; i < 46; i++) {
    const m = new THREE.MeshBasicMaterial({ map: ptex, transparent: true, side: THREE.DoubleSide, depthWrite: false, alphaTest: 0.05 });
    const p = new THREE.Mesh(pgeo, m); p.scale.setScalar(0.75 + Math.random() * 0.6);
    p.userData = { petal: true, x: (Math.random() - .5) * 70, z: -Math.random() * 100 + 20, ph: Math.random(), sp: 0.55 + Math.random() * 0.6, rx: 1 + Math.random() * 2, ry: 0.6 + Math.random() * 1.5, h: 18 + Math.random() * 14 };
    scene.add(p); dayFx.push(p);
  }
}
/* flock leader: a slow figure-eight loop over the temple courtyard */
const flockAt = (t, out) => out.set(Math.sin(t * 0.09) * 30, 21 + Math.sin(t * 0.21) * 3, -28 + Math.sin(t * 0.18) * 26);
const _a = new THREE.Vector3(), _b = new THREE.Vector3(), _f = new THREE.Vector3();
function birdTick(o, tt) {
  const u = o.userData, t = tt - u.lag;
  flockAt(t, _a).add(u.off); flockAt(t + 0.25, _b).add(u.off);
  _f.subVectors(_b, _a);
  o.position.copy(_a);
  const yaw = Math.atan2(-_f.x, -_f.z);
  // bank into turns from the change of heading
  let d = u.prevYaw == null ? 0 : yaw - u.prevYaw; if (d > Math.PI) d -= Math.PI * 2; if (d < -Math.PI) d += Math.PI * 2;
  u.prevYaw = yaw; u.roll = (u.roll || 0) * 0.92 + d * 6;
  o.rotation.set(0, yaw, 0); u.bank.rotation.z = THREE.MathUtils.clamp(-u.roll, -0.9, 0.9); u.bank.rotation.x = -_f.y * 0.6;
  // bursts of flapping, then gliding with wings slightly raised
  const burst = Math.sin(tt * 0.55 + u.ph); const amp = burst > -0.1 ? 0.75 : 0.08;
  u.fp += (burst > -0.1 ? 0.25 : 0.05);
  const w = Math.sin(u.fp) * amp + (burst > -0.1 ? 0.05 : 0.12), w2 = Math.sin(u.fp - 0.9) * amp * 0.8;
  u.L.root.rotation.z = w; u.R.root.rotation.z = -w; u.L.tip.rotation.z = w2; u.R.tip.rotation.z = -w2;
}
/* ---------- fish pond (west of the forecourt, in front of the Tiger Gate exit) ---------- */
const pond = { koi: [], ripple: null };
{
  const outline = (window.LS.pondOutline || []).map(p => new THREE.Vector2(p[0], p[1]));
  if (outline.length) {
    const c = new THREE.Vector2(-19.4, -10.6), scaled = k => outline.map(p => p.clone().sub(c).multiplyScalar(k).add(c));
    const outer = new THREE.Shape(outline), inner = scaled(0.86);
    outer.holes.push(new THREE.Path(inner.slice().reverse()));
    const rimGeo = new THREE.ExtrudeGeometry(outer, { depth: 0.36, bevelEnabled: true, bevelThickness: 0.06, bevelSize: 0.08, bevelSegments: 2, curveSegments: 4 });
    rimGeo.rotateX(-Math.PI / 2); rimGeo.translate(0, 0.1, 0);
    const rim = new THREE.Mesh(rimGeo, new THREE.MeshStandardMaterial({ color: 0xA79A84, roughness: 0.95 })); rim.castShadow = rim.receiveShadow = true; scene.add(rim);
    const flat = (pts, y, mat) => { const g = new THREE.ShapeGeometry(new THREE.Shape(pts)); g.rotateX(-Math.PI / 2); g.translate(0, y, 0); const m = new THREE.Mesh(g, mat); scene.add(m); return m; };
    flat(scaled(0.88), 0.12, new THREE.MeshStandardMaterial({ color: 0x1F4A45, roughness: 1 }));
    // ripple texture scrolls over the water
    const rc = document.createElement('canvas'); rc.width = rc.height = 128; const rg = rc.getContext('2d');
    rg.strokeStyle = 'rgba(255,255,255,.55)'; rg.lineWidth = 1.4;
    for (let i = 0; i < 26; i++) { const x = Math.random() * 128, y = Math.random() * 128, r = 4 + Math.random() * 10; rg.beginPath(); rg.arc(x, y, r, Math.PI * 1.1, Math.PI * 1.9); rg.stroke(); }
    const rtex = new THREE.CanvasTexture(rc); rtex.wrapS = rtex.wrapT = THREE.RepeatWrapping; rtex.repeat.set(0.35, 0.35);
    const water = flat(scaled(0.88), 0.34, new THREE.MeshStandardMaterial({ color: 0x5FAFA5, roughness: 0.08, metalness: 0.2, transparent: true, opacity: 0.42, depthWrite: false }));
    water.renderOrder = 3;
    pond.ripple = flat(scaled(0.88), 0.345, new THREE.MeshBasicMaterial({ map: rtex, transparent: true, opacity: 0.35, depthWrite: false }));
    pond.ripple.renderOrder = 4;
    // koi drawn from above
    const koiTex = (pal) => {
      const k = document.createElement('canvas'); k.width = 64; k.height = 128; const g = k.getContext('2d');
      g.fillStyle = pal[0]; g.beginPath(); g.ellipse(32, 52, 13, 34, 0, 0, Math.PI * 2); g.fill();
      g.beginPath(); g.moveTo(32, 80); g.quadraticCurveTo(14, 118, 22, 124); g.quadraticCurveTo(32, 106, 42, 124); g.quadraticCurveTo(50, 118, 32, 80); g.fill();
      g.beginPath(); g.ellipse(16, 46, 9, 4, -0.6, 0, Math.PI * 2); g.ellipse(48, 46, 9, 4, 0.6, 0, Math.PI * 2); g.fill();
      g.fillStyle = pal[1]; [[30, 36, 9, 12], [36, 62, 8, 10], [27, 70, 6, 7]].forEach(([x, y, a, b]) => { g.beginPath(); g.ellipse(x, y, a, b, 0.3, 0, Math.PI * 2); g.fill(); });
      const t = new THREE.CanvasTexture(k); t.colorSpace = THREE.SRGBColorSpace; return t;
    };
    const pals = [['#F7F1E6', '#E2502A'], ['#EE7A2A', '#FFF4E4'], ['#F7F1E6', '#1F1A18'], ['#E9A23B', '#F7F1E6'], ['#D93C26', '#F7F1E6'], ['#F7F1E6', '#E2502A'], ['#F2C14E', '#F7F1E6']];
    pals.forEach((pal, i) => {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(0.85, 1.7), new THREE.MeshBasicMaterial({ map: koiTex(pal), transparent: true, depthWrite: false }));
      m.rotation.x = -Math.PI / 2; m.renderOrder = 2;
      m.userData = { a: Math.random() * 6.3, sp: (0.12 + Math.random() * 0.12) * (i % 2 ? 1 : -1), rx: 1.1 + Math.random() * 1.5, rz: 1.3 + Math.random() * 1.6, ph: Math.random() * 6 };
      scene.add(m); pond.koi.push(m);
    });
    // lily pads + a lotus
    const padMat = new THREE.MeshStandardMaterial({ color: 0x4E8A3A, roughness: 0.8, side: THREE.DoubleSide });
    [[-16.9, -11.2, .7], [-21.9, -8.4, .6], [-20.8, -13.6, .5]].forEach(([x, y, r]) => { const g = new THREE.CircleGeometry(r, 18, 0.25, Math.PI * 2 - 0.5); g.rotateX(-Math.PI / 2); const p = new THREE.Mesh(g, padMat); p.position.set(x, 0.36, -y); p.rotation.y = Math.random() * 6; scene.add(p); });
    const lotus = new THREE.Group(); const pm = new THREE.MeshStandardMaterial({ color: 0xF4A7B9, roughness: 0.6 });
    for (let i = 0; i < 6; i++) { const pt = new THREE.Mesh(new THREE.SphereGeometry(0.16, 8, 6), pm); pt.scale.set(0.5, 0.35, 1); pt.position.set(Math.cos(i) * 0.12, 0.08, Math.sin(i) * 0.12); pt.rotation.y = -i; lotus.add(pt); }
    lotus.position.set(-16.9, 0.4, 11.2); scene.add(lotus);
    // rocks on the rim
    const rockMat = new THREE.MeshStandardMaterial({ color: 0x8F8576, roughness: 1, flatShading: true });
    [0.3, 1.4, 2.6, 3.5, 4.6, 5.5].forEach((a, i) => { const p = outline[Math.floor(a / 6.283 * outline.length) % outline.length]; const r = new THREE.Mesh(new THREE.DodecahedronGeometry(0.42 + (i % 3) * 0.14), rockMat); r.position.set(p.x, 0.38, -p.y); r.scale.y = 0.6; r.rotation.set(i, i * 2, 0); r.castShadow = true; scene.add(r); });
  }
}
function pondTick(now) {
  const t = now / 1000;
  for (const k of pond.koi) {
    const u = k.userData, a = u.a + t * u.sp;
    const x = -19.4 + Math.cos(a) * u.rx + Math.sin(t * 0.3 + u.ph) * 0.3, y = -10.6 + Math.sin(a) * u.rz;
    k.position.set(x, 0.26, -y);
    const dx = -Math.sin(a) * u.rx * u.sp, dz = -Math.cos(a) * u.rz * u.sp;
    k.rotation.z = Math.atan2(dx, dz) + Math.PI + Math.sin(t * 6 + u.ph) * 0.12;
  }
  if (pond.ripple) { pond.ripple.material.map.offset.set(t * 0.012, t * 0.008); }
}

function applyLight() {
  const n = light === 'night';
  hemi.color.set(n ? 0x8a9cd0 : 0xfff3df); hemi.groundColor.set(n ? 0x1a1f30 : 0x6b5844); hemi.intensity = n ? 0.35 : 0.9;
  sun.color.set(n ? 0xa8b8ff : 0xfff1d6); sun.intensity = n ? 0.45 : 2.0;
  lamps.forEach(l => { l.intensity = n ? 90 : 0; });
  glowMats.forEach(m => { m.emissive = new THREE.Color(n ? 0xff7a1a : 0x000000); m.emissiveIntensity = n ? 2.2 : 0; });
  scene.fog.color.set(n ? 0x161c2c : paperColor());
  smoke.forEach(sp => { sp.material.color.set(n ? 0xc9c3b8 : 0xffffff); });
  haloSprites.forEach(sp => { sp.visible = n; });
  dayFx.forEach(o => { o.visible = !n; });
  skyLanterns.forEach(g => { g.visible = n; });
}
const halos = [], haloSprites = [], skyLanterns = [];
let glowTex = null;
function glowTexture() {
  if (glowTex) return glowTex;
  const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d');
  const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, 'rgba(255,220,150,1)'); gr.addColorStop(.25, 'rgba(255,150,60,.55)'); gr.addColorStop(1, 'rgba(255,120,30,0)');
  g.fillStyle = gr; g.fillRect(0, 0, 64, 64); glowTex = new THREE.CanvasTexture(c); return glowTex;
}
function buildHalos() {
  const tex = glowTexture();
  halos.forEach((p, i) => { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0 }));
    sp.position.copy(p); sp.scale.setScalar(2.6); sp.userData.ph = i * 1.7; sp.visible = false; scene.add(sp); haloSprites.push(sp); });
  for (let i = 0; i < 9; i++) {
    const g = new THREE.Group();
    const body = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.32, 0.9, 10, 1, true), new THREE.MeshBasicMaterial({ color: 0xffb35c, transparent: true, opacity: 0.95, side: THREE.DoubleSide }));
    const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0.9 })); glow.scale.setScalar(3.2);
    g.add(body, glow); g.userData = { x: (Math.random() - .5) * 40, z: -Math.random() * 60, ph: Math.random(), sp: 0.55 + Math.random() * 0.4 };
    g.visible = false; scene.add(g); skyLanterns.push(g);
  }
}
function setLight(mode) { light = mode === 'night' ? 'night' : 'day'; applyLight(); }

/* ---------- incense smoke above the Guanyin censer ---------- */
const smoke = [];
{
  const c = document.createElement('canvas'); c.width = c.height = 64;
  const g = c.getContext('2d'); const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  gr.addColorStop(0, 'rgba(255,255,255,.75)'); gr.addColorStop(.5, 'rgba(255,255,255,.25)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = gr; g.fillRect(0, 0, 64, 64);
  const tex = new THREE.CanvasTexture(c);
  for (let i = 0; i < 22; i++) {
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false, opacity: 0 }));
    sp.userData.ph = i / 22; scene.add(sp); smoke.push(sp);
  }
}
const SMOKE0 = V3([0, 21.5], 4.6);

/* ---------- model ---------- */
const loader = new GLTFLoader();
loader.setMeshoptDecoder(MeshoptDecoder);
const onModel = gltf => {
  const root = gltf.scene;
  root.traverse(o => {
    if (!o.isMesh) return;
    const n = (o.material && o.material.name) || '';
    o.castShadow = !/Ground|Pond|Paving|Plaza|Grout/.test(n);
    o.receiveShadow = true;
    if (/Ground/.test(n)) { o.material = new THREE.ShadowMaterial({ opacity: 0.18, color: 0x3a2410 }); o.castShadow = false; o.position.y -= 0.08; }
    if (/Waterfall/.test(n)) { o.material.transparent = true; o.material.opacity = 0.75; }
    if (/Pond/.test(n)) { o.material.color.set(0x1f5a52); o.material.roughness = 0.1; }
    const tint = { Tile_Red: '#963A22', Grout: '#7E776C', Slab: '#7E776C', Paving: '#776F64', Granite: '#8A8378', Tile_Green: '#2F7A55', Ridge_Body: '#5A3A2C' };
    for (const k in tint) if (n.includes(k)) { o.material.color.set(tint[k]); }
    if (/Grout|Slab|Paving|Granite/.test(n)) { o.material.roughness = 1; o.material.metalness = 0; o.material.flatShading = false; o.material.needsUpdate = true; }
    if ('envMapIntensity' in o.material) o.material.envMapIntensity = /Grout|Slab|Paving|Granite/.test(n) ? 0.08 : 0.3;
    if (/Gold|Brass/.test(n)) { o.material.metalness = 0.6; o.material.roughness = 0.35; o.material.envMapIntensity = 0.8; }
  });
  root.traverse(o => {
    if (!o.isMesh || !/Lantern/.test(o.material.name)) return;
    glowMats.add(o.material);
    // find lantern centres: bucket vertices on a 1.5 m grid
    const pos = o.geometry.attributes.position, v = new THREE.Vector3(), cells = new Map();
    o.updateWorldMatrix(true, false);
    for (let i = 0; i < pos.count; i += 3) {
      v.fromBufferAttribute(pos, i).applyMatrix4(o.matrixWorld);
      const key = Math.round(v.x / 1.5) + ',' + Math.round(v.y / 1.5) + ',' + Math.round(v.z / 1.5);
      const c = cells.get(key) || { x: 0, y: 0, z: 0, n: 0 }; c.x += v.x; c.y += v.y; c.z += v.z; c.n++; cells.set(key, c);
    }
    [...cells.values()].filter(c => c.n > 6).slice(0, 80).forEach(c => halos.push(new THREE.Vector3(c.x / c.n, c.y / c.n, c.z / c.n)));
  });
  root.traverse(o => { if (o.isMesh && /Pearl_Red/.test(o.material.name)) glowMats.add(o.material); });
  buildHalos();
  scene.add(root);
  applyLight();
  msg.hidden = true;
  dispatchEvent(new Event('ls-map-ready'));
};
(async () => {
  try {
    const res = await fetch('model.json');
    const total = +res.headers.get('content-length') || 0;
    let text;
    if (res.body && total) {
      const reader = res.body.getReader(); const chunks = []; let got = 0;
      for (;;) { const { done, value } = await reader.read(); if (done) break; chunks.push(value); got += value.length; pct.textContent = Math.round(got / total * 100) + '%'; }
      text = new TextDecoder().decode(await new Blob(chunks).arrayBuffer());
    } else text = await res.text();
    const bin = atob(JSON.parse(text).glb);
    const buf = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) buf[i] = bin.charCodeAt(i);
    loader.parse(buf.buffer, '', onModel, () => fail());
  } catch (e) { console.error(e); fail(); }
})();

/* ---------- graph for walking paths ---------- */
const adj = {};
for (const [a, b] of L.edges) { (adj[a] ||= []).push(b); (adj[b] ||= []).push(a); }
const dist = (a, b) => Math.hypot(L.nodes[a][0] - L.nodes[b][0], L.nodes[a][1] - L.nodes[b][1]);
function route(a, b) {
  const d = { [a]: 0 }, prev = {}, todo = new Set(Object.keys(L.nodes));
  while (todo.size) {
    let u = null; for (const n of todo) if (d[n] !== undefined && (u === null || d[n] < d[u])) u = n;
    if (u === null || u === b) break;
    todo.delete(u);
    for (const v of adj[u] || []) { const nd = d[u] + dist(u, v); if (d[v] === undefined || nd < d[v]) { d[v] = nd; prev[v] = u; } }
  }
  const out = [b]; let c = b; while (c !== a && prev[c]) { c = prev[c]; out.unshift(c); }
  return out[0] === a ? out : [a, b];
}

/* ---------- overlays ---------- */
const overlay = new THREE.Group(); scene.add(overlay);
const hallGroup = new THREE.Group(); scene.add(hallGroup);
let dots = null, pathCurve = null, beam = null, ring = null, lastLang = null, hereGlow = null, _glow = null;
function hereTex() {
  if (_glow) return _glow;
  const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d');
  const r = g.createRadialGradient(64, 64, 0, 64, 64, 64); r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(.25, 'rgba(255,220,150,.9)'); r.addColorStop(.6, 'rgba(255,170,60,.35)'); r.addColorStop(1, 'rgba(255,150,40,0)');
  g.fillStyle = r; g.fillRect(0, 0, 128, 128); _glow = new THREE.CanvasTexture(c); return _glow;
}

function clearGroup(g) { while (g.children.length) { const c = g.children.pop(); c.traverse(o => { if (o.element) o.element.remove(); if (o.geometry) o.geometry.dispose(); }); } }

function buildHalls(lang) {
  clearGroup(hallGroup);
  for (const h of L.halls) {
    const el = document.createElement('div'); el.className = 'hall'; el.textContent = h.name[lang] || h.name.zh;
    const i = L.halls.indexOf(h); el.dataset.i = i;
    el.addEventListener('click', ev => { ev.stopPropagation(); pick('hall', i, h.pos); });
    const o = new CSS2DObject(el); o.position.copy(V3(h.pos, h.h)); hallGroup.add(o);
  }
}

function set(ctx) {
  if (!ctx) return;
  if (ctx.lang !== lastLang) { buildHalls(ctx.lang); lastLang = ctx.lang; }
  stage.classList.toggle('busy', ctx.markers.length > 2);
  clearGroup(overlay); dots = null; pathCurve = null; beam = null; ring = null;
  const color = new THREE.Color(ctx.color);
  stage.style.setProperty('--route', ctx.color);

  for (const m of ctx.markers) {
    const el = document.createElement('div');
    el.className = 'mk ' + m.state;
    const face = m.state.includes('done') ? m.seal : m.num;
    el.innerHTML = `<span class="tag">${m.label}</span><span class="stem"></span><span class="dot">${face}</span>`;
    el.style.flexDirection = 'column';
    el.addEventListener('click', ev => { ev.stopPropagation(); pick(m.kind || 'marker', m.id, m.pos); });
    const o = new CSS2DObject(el);
    o.position.copy(V3(m.pos, 2.2));
    o.center.set(0.5, 1);
    overlay.add(o);
    if (m.state.includes('next')) {
      beam = new THREE.Mesh(new THREE.CylinderGeometry(0.9, 0.9, 16, 24, 1, true),
        new THREE.MeshBasicMaterial({ color: 0xE2A72E, transparent: true, opacity: 0.28, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
      beam.position.copy(V3(m.pos, 8)); overlay.add(beam);
      ring = new THREE.Mesh(new THREE.RingGeometry(1.4, 2, 48),
        new THREE.MeshBasicMaterial({ color: 0xE2A72E, transparent: true, opacity: 0.9, depthTest: false, side: THREE.DoubleSide }));
      ring.rotation.x = -Math.PI / 2; ring.position.copy(V3(m.pos, 0.9)); ring.renderOrder = 10; overlay.add(ring);
    }
  }

  hereGlow = null;
  if (ctx.here) {
    const el = document.createElement('div');
    el.className = 'mk-here' + (ctx.here.flash ? ' flash' : '');
    el.innerHTML = `<span class="hr"></span><span class="hr d2"></span><span class="hd"></span><span class="hl">${ctx.here.label}</span>`;
    const o = new CSS2DObject(el); o.position.copy(V3(ctx.here.pos, 1.2)); o.center.set(0.5, 0.5); overlay.add(o);
    hereGlow = new THREE.Mesh(new THREE.PlaneGeometry(9, 9), new THREE.MeshBasicMaterial({ map: hereTex(), color: 0xFFB43C, transparent: true, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending }));
    hereGlow.rotation.x = -Math.PI / 2; hereGlow.position.copy(V3(ctx.here.pos, 0.95)); hereGlow.renderOrder = 8; hereGlow.userData.t0 = performance.now(); hereGlow.userData.flash = !!ctx.here.flash; overlay.add(hereGlow);
  }
  if (ctx.path && ctx.path.length > 1) {
    let ids = [ctx.path[0]];
    for (let i = 1; i < ctx.path.length; i++) ids = ids.concat(route(ctx.path[i - 1], ctx.path[i]).slice(1));
    ids = ids.filter((id, i) => i === 0 || id !== ids[i - 1]);
    if (ids.length < 2) { ctx.path = null; }
  }
  if (ctx.path && ctx.path.length > 1) {
    let ids = [ctx.path[0]];
    for (let i = 1; i < ctx.path.length; i++) ids = ids.concat(route(ctx.path[i - 1], ctx.path[i]).slice(1));
    ids = ids.filter((id, i) => i === 0 || id !== ids[i - 1]);
    const pts = ids.map(id => V3(L.nodes[id], 0.9));
    const curve = new THREE.CurvePath();
    for (let i = 1; i < pts.length; i++) curve.add(new THREE.LineCurve3(pts[i - 1], pts[i]));
    pathCurve = curve;
    const tube = new THREE.Mesh(new THREE.TubeGeometry(curve, Math.max(24, pts.length * 12), 0.28, 6, false),
      new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.85, depthTest: false }));
    tube.renderOrder = 9; overlay.add(tube);
    const n = Math.max(6, Math.round(curve.getLength() / 6));
    dots = new THREE.InstancedMesh(new THREE.SphereGeometry(0.55, 12, 8), new THREE.MeshBasicMaterial({ color: 0xFFF4E2, depthTest: false }), n);
    dots.renderOrder = 11; overlay.add(dots);
  }

  spin = !!ctx.spin;
  const tf = !!ctx.topFit;
  const modeChanged = tf !== topFit;
  if (modeChanged) { topFit = tf; applyMode(tf ? 'top' : homeMode); }
  lastFocus = (!topFit && ctx.focus) ? V3(ctx.focus, 2) : null;
  goPose(modeChanged || topFit || lastFocus || !flying);
}

function pick(kind, id, pos) {
  dispatchEvent(new CustomEvent('ls-pick', { detail: { kind, id } }));
  if (topFit) return;
  stopTour(false);
  const M = MODES[vmode], t = V3(pos, 2);
  controls.minPolarAngle = 0; controls.maxPolarAngle = Math.PI * 0.5;
  const dir = (cam === persp ? controls.object.position.clone().sub(controls.target).setY(0).normalize().multiplyScalar(0.8).add(V(0, 0.62, 0)).normalize() : M.focus.clone().normalize());
  const dist = cam === persp ? (persp.aspect < 0.9 ? 58 : 44) : 1;
  flying = { from: { p: cam.position.clone(), t: controls.target.clone(), z: cam.zoom }, toP: cam === persp ? t.clone().add(dir.multiplyScalar(dist)) : t.clone().add(M.focus), toT: t, toZ: M.zoom ? 2.6 : null, t0: performance.now(), dur: 1400, polar: M.polar };
  controls.autoRotate = false;
}

/* route preview: fly stop to stop */
let tourQ = null, tourWait = 0, tourDone = null;
function tour(list, done) {
  tourQ = list.map(p => V3(p, 2)); tourDone = done; tourWait = 0; controls.autoRotate = false; nextTour();
}
function nextTour() {
  if (!tourQ || !tourQ.length) { const d = tourDone; tourQ = null; tourDone = null; if (d) d(); goPose(true); return; }
  const t = tourQ.shift(), M = MODES[vmode];
  controls.minPolarAngle = 0; controls.maxPolarAngle = Math.PI * 0.5;
  flying = { from: { p: cam.position.clone(), t: controls.target.clone(), z: cam.zoom }, toP: t.clone().add(M.focus.clone().multiplyScalar(0.75)), toT: t, toZ: M.zoom ? 2.8 : null, t0: performance.now(), dur: 1500, polar: M.polar, tour: true };
}
function stopTour(back = true) { if (!tourQ) return; tourQ = null; const d = tourDone; tourDone = null; if (d) d(); if (back) goPose(true); }

/* ---------- camera modes + tween ---------- */
let flying = null;
function goPose(force = true) {
  if (!force) return;
  const M = MODES[vmode];
  controls.autoRotate = spin && vmode !== 'top' && !topFit;
  const t = lastFocus ? lastFocus.clone() : M.home.t.clone();
  const portrait = cam === persp && persp.aspect < 0.9;
  const k = (portrait ? (lastFocus ? 1.25 : Math.min(1.2, Math.max(0.95, 0.54 / persp.aspect))) : 1) * (cam === persp ? distK : 1);
  // on a phone (portrait) the overview looks at the temple from the front, turned a little to the south-east
  const off = lastFocus ? M.focus : (portrait && vmode === 'overview' ? V(20, 60, 76) : M.home.off);
  if (portrait && vmode === 'overview' && !lastFocus) t.set(0, 1, -23);
  const p = t.clone().add(off.clone().multiplyScalar(k));
  const z = M.zoom ? (topFit ? 1 : M.zoom[lastFocus ? 1 : 0] / (lastFocus ? 1 : distK)) : null;
  controls.minPolarAngle = 0; controls.maxPolarAngle = Math.PI * 0.5;
  flying = { from: { p: cam.position.clone(), t: controls.target.clone(), z: cam.zoom }, toP: p, toT: t, toZ: z, t0: performance.now(), dur: 1300, polar: M.polar };
}
let topFit = false, homeMode = 'overview';
function applyMode(mode) {
  const next = MODES[mode].cam;
  if (next !== cam) { next.position.copy(cam.position); next.zoom = 1; next.updateProjectionMatrix(); cam = next; controls.object = cam; resize(); }
  vmode = mode;
}
function setView(mode, fly = true) {
  if (!MODES[mode]) return;
  homeMode = mode;
  if (topFit) return;
  applyMode(mode);
  if (fly) goPose(true); else { flying = null; goPose(true); flying.dur = 1; }
}
let distK = 1;
function setDist(d) { distK = { near: 0.78, mid: 1, far: 1.4 }[d] || 1; goPose(true); }
function zoomBy(f) {
  stopTour(false); flying = null;
  if (cam === ortho) { cam.zoom = Math.min(6, Math.max(0.5, cam.zoom * f)); cam.updateProjectionMatrix(); return; }
  const off = cam.position.clone().sub(controls.target); const len = off.length() / f;
  off.setLength(Math.min(controls.maxDistance, Math.max(controls.minDistance, len)));
  const from = cam.position.clone(), to = controls.target.clone().add(off), t0 = performance.now();
  flying = { from: { p: from, t: controls.target.clone(), z: cam.zoom }, toP: to, toT: controls.target.clone(), toZ: null, t0, dur: 350, polar: [controls.minPolarAngle, controls.maxPolarAngle] };
}
let paused = false;
const ease = x => x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;

/* ---------- loop ---------- */
const m4 = new THREE.Matrix4();
function resize() {
  const w = stage.clientWidth, h = stage.clientHeight;
  if (!w || !h) return;
  renderer.setSize(w, h, false); labels.setSize(w, h);
  const a = w / h;
  persp.aspect = a; persp.fov = w < 600 ? 50 : 38; persp.updateProjectionMatrix();
  const H = Math.max(54, 38 / a);
  Object.assign(ortho, { left: -H * a, right: H * a, top: H, bottom: -H }); ortho.updateProjectionMatrix();
}
const ro = new ResizeObserver(resize); ro.observe(stage); resize();

function tick(now) {
  requestAnimationFrame(tick);
  if (stage.clientHeight < 8 || paused) return;
  if (flying) {
    const k = Math.max(0, Math.min(1, (now - flying.t0) / flying.dur)), e = ease(k);
    if (flying.curveP) { flying.curveP.getPoint(e, cam.position); flying.curveT.getPoint(e, controls.target); }
    else { cam.position.lerpVectors(flying.from.p, flying.toP, e); controls.target.lerpVectors(flying.from.t, flying.toT, e); }
    if (flying.toZ != null) { cam.zoom = flying.from.z + (flying.toZ - flying.from.z) * e; cam.updateProjectionMatrix(); }
    if (k >= 1) { const wasTour = flying.tour; controls.minPolarAngle = flying.polar[0]; controls.maxPolarAngle = flying.polar[1]; flying = null; if (wasTour && tourQ) tourWait = now + 900; }
  }
  if (tourWait && now > tourWait) { tourWait = 0; nextTour(); }
  controls.update();
  if (rose) rose.style.transform = `rotate(${controls.getAzimuthalAngle()}rad)`;
  for (const sp of smoke) {
    const u = (sp.userData.ph + now / 7000) % 1;
    sp.position.set(SMOKE0.x + Math.sin(u * 9 + sp.userData.ph * 20) * (0.3 + u * 1.2), SMOKE0.y + u * 9, SMOKE0.z + Math.cos(u * 7 + sp.userData.ph * 11) * 0.4 * u);
    const sc = 0.8 + u * 2.6; sp.scale.set(sc, sc, sc);
    sp.material.opacity = vmode === 'top' ? 0 : Math.sin(u * Math.PI) * 0.35;
  }
  pondTick(now);
  if (light === 'day') {
    const tt = now / 1000;
    for (const o of dayFx) {
      const u = o.userData;
      if (u.bird) birdTick(o, tt);
      else if (u.petal) {
        const k = (u.ph + tt * 0.022 * u.sp) % 1, wind = Math.sin(tt * 0.15) * 4;
        o.position.set(u.x + k * 9 + wind * k + Math.sin(k * 14 + u.ph * 9) * 1.6, u.h * (1 - k) - 0.6, u.z + Math.cos(k * 11 + u.ph * 5) * 1.4);
        o.rotation.set(tt * u.rx + u.ph * 9, tt * u.ry, Math.sin(tt * 1.3 + u.ph * 7) * 0.8);
        o.material.opacity = Math.min(1, k * 8) * Math.min(1, (1 - k) * 6) * 0.95;
      }
    }
  }
  if (light === 'night') {
    for (const sp of haloSprites) sp.material.opacity = 0.55 + 0.25 * Math.sin(now / 260 + sp.userData.ph) * Math.sin(now / 410 + sp.userData.ph * 2);
    for (const g of skyLanterns) {
      const u = (g.userData.ph + now / 60000 * g.userData.sp) % 1;
      g.position.set(g.userData.x + Math.sin(u * 6 + g.userData.ph * 9) * 2, 6 + u * 46, g.userData.z + Math.cos(u * 5) * 1.5);
      const a = Math.min(1, u * 6) * (1 - Math.max(0, (u - 0.75) / 0.25));
      g.children[0].material.opacity = 0.9 * a; g.children[1].material.opacity = 0.85 * a;
    }
  }
  const s = (now % 1600) / 1600;
  if (ring) { const k = 1 + s * 1.4; ring.scale.set(k, k, k); ring.material.opacity = 0.9 * (1 - s); }
  if (beam) beam.material.opacity = 0.18 + 0.12 * Math.sin(now / 300);
  if (hereGlow) { const age = (now - hereGlow.userData.t0) / 1000, burst = hereGlow.userData.flash ? Math.max(0, 1 - age / 2.4) : 0; const k = 1 + 0.18 * Math.sin(now / 420) + burst * 1.6; hereGlow.scale.set(k, k, k); hereGlow.material.opacity = 0.75 + 0.2 * Math.sin(now / 420) + burst * 0.25; }
  if (dots && pathCurve) {
    const n = dots.count;
    for (let i = 0; i < n; i++) {
      const u = ((i / n) + now / 9000) % 1;
      m4.makeTranslation(pathCurve.getPointAt(u));
      dots.setMatrixAt(i, m4);
    }
    dots.instanceMatrix.needsUpdate = true;
  }
  renderer.render(scene, cam);
  labels.render(scene, cam);
}
requestAnimationFrame(tick);

controls.addEventListener('start', () => { stopTour(false); if (flying) { controls.minPolarAngle = flying.polar[0]; controls.maxPolarAngle = flying.polar[1]; } flying = null; });
matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => { scene.fog.color.set(paperColor()); });

const rose = document.getElementById('compassRose');
function intro() {
  stopTour(false); topFit = false; applyMode('overview'); lastFocus = null;
  // start right in front of the 山門 (matching the zoomed-in gate illustration), then crane up and over into the overview
  const p0 = V(0, 3.4, 42), t0 = V(0, 4.6, 18);
  cam.position.copy(p0); controls.target.copy(t0); controls.update();
  goPose(true);
  const P = flying.toP.clone(), T = flying.toT.clone();
  flying.curveP = new THREE.CatmullRomCurve3([p0, V(P.x * 0.12, 9, 45), V(P.x * 0.55, P.y * 0.62, (p0.z + P.z) / 2 + 4), P], false, 'centripetal');
  flying.curveT = new THREE.CatmullRomCurve3([t0, V(0, 3.6, 4), V(T.x, T.y + 1, T.z + 4), T], false, 'centripetal');
  flying.dur = 3400; flying.t0 = performance.now();
  controls.autoRotate = false; setTimeout(() => { controls.autoRotate = spin; }, 3600);
}
function setSpin(on) { spin = !!on; controls.autoRotate = spin && vmode !== 'top' && !topFit; }
window.LSMap = { set, intro, setSpin, setView, setLight, tour, stopTour, setDist, zoom: zoomBy, pause: p => { paused = !!p; }, fit: () => { stopTour(false); lastFocus = null; goPose(true); }, overview: () => { stopTour(false); lastFocus = null; goPose(true); }, north: () => { stopTour(false); lastFocus = null; goPose(true); } };
if (window.__lsCtx) set(window.__lsCtx);
