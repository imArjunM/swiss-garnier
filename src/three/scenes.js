/* eslint-disable */
// Imperative Three.js scenes. Loaded lazily by <Scene>; never part of the initial bundle.
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import gsap from 'gsap';
import { GEO } from './geoData';
/* =====================================================================
   3D LAYER — isolated from content. Each scene renders only while
   visible, respects reduced motion, and degrades to a static fallback.
   ===================================================================== */

  const C = { graphite: 0x0C0B22, white: 0xF7F6FB, green: 0xD91182, blue: 0x1B1899, blueL: 0x5A56E6, steel: 0x8A8CB4 };
  const mobile = matchMedia('(max-width: 800px)').matches;
  const RM = () => document.documentElement.classList.contains('rm');
  let webglAvailable = true;
  try { const c = document.createElement('canvas'); webglAvailable = !!(c.getContext('webgl2') || c.getContext('webgl')); } catch (e) { webglAvailable = false; }

  const stages = new Set();
  let raf = 0, last = performance.now();
  function loop(t) {
    raf = requestAnimationFrame(loop);
    const dt = Math.min(.05, (t - last) / 1000); last = t;
    stages.forEach(s => { if (s.visible && !document.hidden) { s.update && s.update(dt, t / 1000); s.render(); } });
  }
  function start() { if (!raf) { last = performance.now(); raf = requestAnimationFrame(loop); } }

  let pmremEnv = null;
  class Stage {
    constructor(host, { alpha = true, fov = 40, near = .1, far = 200, dpr = 1.75 } = {}) {
      this.host = host;
      this.renderer = new THREE.WebGLRenderer({ antialias: !mobile, alpha, powerPreference: 'high-performance' });
      this.renderer.setPixelRatio(Math.min(devicePixelRatio, mobile ? 1.25 : dpr));
      this.renderer.outputColorSpace = THREE.SRGBColorSpace;
      this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
      this.renderer.toneMappingExposure = 1;
      host.appendChild(this.renderer.domElement);
      this.scene = new THREE.Scene();
      this.camera = new THREE.PerspectiveCamera(fov, 1, near, far);
      this.visible = false;
      this.ro = new ResizeObserver(() => this.resize()); this.ro.observe(host);
      this.io = new IntersectionObserver(es => { this.visible = es[0].isIntersecting; if (this.visible && RM()) this.render(); }, { rootMargin: '100px' }); this.io.observe(host);
      this.resize();
      stages.add(this); start();
    }
    env(intensity = 1) {
      const pm = new THREE.PMREMGenerator(this.renderer);
      this.envTex = pm.fromScene(new RoomEnvironment(), .04).texture;
      this.scene.environment = this.envTex; this.scene.environmentIntensity = intensity; pm.dispose();
    }
    resize() {
      const w = this.host.clientWidth || 1, h = this.host.clientHeight || 1;
      this.w = w; this.h = h;
      this.renderer.setSize(w, h, false);
      this.camera.aspect = w / h; this.camera.updateProjectionMatrix();
      this.onResize && this.onResize(w, h);
      this.render();
    }
    render() { this.renderer.render(this.scene, this.camera); }
    dispose() {
      stages.delete(this); this.ro.disconnect(); this.io.disconnect();
      this.scene.traverse(o => { o.geometry && o.geometry.dispose(); if (o.material) [].concat(o.material).forEach(m => { m.map && m.map.dispose(); m.dispose(); }); });
      this.envTex && this.envTex.dispose();
      this.renderer.dispose(); this.renderer.forceContextLoss && this.renderer.forceContextLoss();
      this.renderer.domElement.remove();
      this.cleanup && this.cleanup();
    }
  }

  const metal = (c = 0xc9d1d3, r = .28) => new THREE.MeshStandardMaterial({ color: c, metalness: 1, roughness: r });
  const matte = (c, r = .6, m = 0) => new THREE.MeshStandardMaterial({ color: c, roughness: r, metalness: m });
  const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const lerp = (a, b, t) => a + (b - a) * t;

  function tabletGeo(r = 1, h = .42, dome = .16, seg = 64) {
    const pts = [], n = 14;
    for (let i = 0; i <= n; i++) { const t = i / n, x = t * r * .86; pts.push(new THREE.Vector2(x, h / 2 + dome * (1 - t * t))); }
    pts.push(new THREE.Vector2(r * .97, h / 2 - .01), new THREE.Vector2(r, h / 2 - .06), new THREE.Vector2(r, -h / 2 + .06), new THREE.Vector2(r * .97, -h / 2 + .01));
    for (let i = n; i >= 0; i--) { const t = i / n, x = t * r * .86; pts.push(new THREE.Vector2(x, -h / 2 - dome * (1 - t * t))); }
    return new THREE.LatheGeometry(pts.reverse(), seg);
  }
  function halfCapsuleGeo(r, len, seg = 48) {
    const pts = [];
    for (let i = 0; i <= 12; i++) { const a = i / 12 * Math.PI / 2; pts.push(new THREE.Vector2(Math.sin(a) * r, len + Math.cos(a) * r)); }
    pts.push(new THREE.Vector2(r, 0));
    return new THREE.LatheGeometry(pts.reverse(), seg);
  }
  function circleTex() {
    const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d');
    const g = x.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(.55, 'rgba(255,255,255,1)'); g.addColorStop(.7, 'rgba(255,255,255,0)');
    x.fillStyle = g; x.fillRect(0, 0, 64, 64); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
  }
  function shadowTex() {
    const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d');
    const g = x.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, 'rgba(12,11,34,.35)'); g.addColorStop(1, 'rgba(12,11,34,0)');
    x.fillStyle = g; x.fillRect(0, 0, 128, 128); return new THREE.CanvasTexture(c);
  }

  /* ---------------------------- HERO ---------------------------- */
  function hero(host, { getProgress, huds = [] }) {
    const S = new Stage(host, { alpha: false, fov: 44, far: 90 });
    const { scene, camera } = S;
    scene.background = new THREE.Color(C.graphite);
    scene.fog = new THREE.Fog(C.graphite, 10, 52);
    S.env(.55);
    scene.add(new THREE.HemisphereLight(0xdde7e9, 0x08071a, .5));
    const key = new THREE.DirectionalLight(0xffffff, 1.1); key.position.set(6, 12, 8); scene.add(key);
    const gl = new THREE.PointLight(C.green, 30, 22, 1.6); gl.position.set(0, 4, -14); scene.add(gl); const bl = new THREE.PointLight(C.blueL, 40, 26, 1.6); bl.position.set(-4, 5, -26); scene.add(bl);

    const floor = new THREE.Mesh(new THREE.PlaneGeometry(60, 120), new THREE.MeshStandardMaterial({ color: 0x16153a, roughness: .32, metalness: .5 }));
    floor.rotation.x = -Math.PI / 2; floor.position.z = -30; scene.add(floor);
    const grid = new THREE.GridHelper(120, 60, 0x3b3a72, 0x22214e); grid.position.set(0, .01, -30); grid.material.transparent = true; grid.material.opacity = .55; scene.add(grid);
    [-2.3, 2.3].forEach(x => { const l = new THREE.Mesh(new THREE.PlaneGeometry(.06, 110), new THREE.MeshBasicMaterial({ color: x < 0 ? C.green : C.blueL })); l.rotation.x = -Math.PI / 2; l.position.set(x, .02, -30); scene.add(l); });

    const steel = metal(0xcdd4d6, .26), dark = metal(0x6f7b7f, .4);
    const tankGeo = new THREE.CylinderGeometry(1.25, 1.25, 4, 48, 1, true);
    const domeGeo = new THREE.SphereGeometry(1.25, 48, 16, 0, Math.PI * 2, 0, Math.PI / 2);
    const bandGeo = new THREE.TorusGeometry(1.27, .05, 8, 64);
    const legGeo = new THREE.CylinderGeometry(.07, .07, 1.6, 8);
    const anchors = [];
    for (let side of [-1, 1]) for (let i = 0; i < 7; i++) {
      const g = new THREE.Group(); g.position.set(side * 5.4, 1.6, 2 - i * 7.5);
      const body = new THREE.Mesh(tankGeo, steel); body.position.y = 2; g.add(body);
      const top = new THREE.Mesh(domeGeo, steel); top.position.y = 4; top.scale.y = .45; g.add(top);
      const bot = new THREE.Mesh(domeGeo, steel); bot.rotation.x = Math.PI; bot.scale.y = .35; g.add(bot);
      [.6, 3.4].forEach(y => { const b = new THREE.Mesh(bandGeo, dark); b.rotation.x = Math.PI / 2; b.position.y = y; g.add(b); });
      for (let k = 0; k < 4; k++) { const l = new THREE.Mesh(legGeo, dark); const a = k / 4 * Math.PI * 2 + .78; l.position.set(Math.cos(a), -.8 + .2, Math.sin(a)); g.add(l); }
      const pipe = new THREE.Mesh(new THREE.CylinderGeometry(.09, .09, 3.6, 10), steel); pipe.position.set(-side * .2, 6.3, 0); g.add(pipe);
      scene.add(g);
      if (side === 1 && i === 2) anchors.unshift(new THREE.Vector3(side * 5.4, 6.6, 2 - i * 7.5));
    }
    [-3.6, 3.6].forEach(x => { const p = new THREE.Mesh(new THREE.CylinderGeometry(.16, .16, 110, 12), steel); p.rotation.x = Math.PI / 2; p.position.set(x * 1.5, 8.1, -30); scene.add(p); const p2 = p.clone(); p2.position.y = 7.6; p2.scale.set(.6, 1, .6); scene.add(p2); });
    const lightMat = new THREE.MeshBasicMaterial({ color: 0xf4f7f2 });
    for (let i = 0; i < 14; i++) [-2.6, 2.6].forEach(x => { const s = new THREE.Mesh(new THREE.BoxGeometry(.18, .05, 3.2), lightMat); s.position.set(x, 9.6, 4 - i * 7.5); scene.add(s); });
    const glass = new THREE.MeshStandardMaterial({ color: 0xc9c8ea, transparent: true, opacity: .07, roughness: .05, metalness: .2, side: THREE.DoubleSide, depthWrite: false });
    const frameMat = new THREE.LineBasicMaterial({ color: 0x56588e, transparent: true, opacity: .8 });
    for (let side of [-1, 1]) for (let i = 0; i < 10; i++) {
      const pane = new THREE.Mesh(new THREE.PlaneGeometry(5.8, 7), glass); pane.rotation.y = Math.PI / 2; pane.position.set(side * 8.6, 3.5, 2 - i * 6); scene.add(pane);
      const e = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(.01, 7, 5.8)), frameMat); e.position.copy(pane.position); scene.add(e);
    }
    const belt = new THREE.Mesh(new THREE.BoxGeometry(1.3, .14, 70), new THREE.MeshStandardMaterial({ color: 0x1d1c45, roughness: .5, metalness: .4 })); belt.position.set(0, .9, -26); scene.add(belt);
    [-0.7, .7].forEach(x => { const r = new THREE.Mesh(new THREE.BoxGeometry(.06, .22, 70), steel); r.position.set(x, .98, -26); scene.add(r); });
    for (let i = 0; i < 18; i++) { const s = new THREE.Mesh(new THREE.BoxGeometry(1.5, .9, .08), dark); s.position.set(0, .4, 6 - i * 4); scene.add(s); }
    const press = new THREE.Group(); press.position.set(0, 0, -36);
    const pBody = new THREE.Mesh(new THREE.BoxGeometry(2.6, 2.8, 2.2), matte(0x2e2d63, .45, .3)); pBody.position.y = 1.4 + .9; press.add(pBody); const pE = new THREE.LineSegments(new THREE.EdgesGeometry(pBody.geometry), new THREE.LineBasicMaterial({ color: 0x8A8CB4 })); pE.position.copy(pBody.position); press.add(pE);
    const pTop = new THREE.Mesh(new THREE.CylinderGeometry(.8, .8, .9, 32), steel); pTop.position.y = 4.1; press.add(pTop);
    const hopper = new THREE.Mesh(new THREE.CylinderGeometry(.6, .2, 1, 24), steel); hopper.position.y = 5; press.add(hopper);
    const win = new THREE.Mesh(new THREE.PlaneGeometry(1.8, 1), new THREE.MeshBasicMaterial({ color: C.green, transparent: true, opacity: .35 })); win.position.set(0, 2.6, 1.11); press.add(win);
    scene.add(press); anchors.push(new THREE.Vector3(0, 5.6, -36));
    anchors.push(new THREE.Vector3(-1.5, 1.2, -4));

    const N = mobile ? 40 : 90;
    const tabs = new THREE.InstancedMesh(tabletGeo(.16, .08, .03, 20), matte(0xf3f3ee, .5), N); scene.add(tabs);
    const dummy = new THREE.Object3D(); const offs = [...Array(N)].map((_, i) => i / N * 70 + Math.random() * .4); const lanes = [...Array(N)].map(() => (Math.random() - .5) * .9);

    const intro = { t: RM() ? 1 : 0 };
    if (!RM()) gsap.to(intro, { t: 1, duration: 3.2, ease: 'power3.out', delay: .2 });
    let mx = 0, my = 0, tx = 0, ty = 0;
    const pm = e => { tx = (e.clientX / innerWidth - .5); ty = (e.clientY / innerHeight - .5); };
    addEventListener('pointermove', pm);
    S.cleanup = () => removeEventListener('pointermove', pm);
    let time = 0;
    const look = new THREE.Vector3(), v = new THREE.Vector3();
    S.update = (dt) => {
      if (!RM()) time += dt;
      const p = getProgress();
      mx += (tx - mx) * .04; my += (ty - my) * .04;
      const it = ease(intro.t);
      const z = lerp(26, 11, it) - p * 30 - (RM() ? 0 : Math.sin(time * .12) * .8);
      camera.position.set(Math.sin(time * .1) * .6 + mx * 1.4 + Math.sin(p * 3) * 1.2, lerp(10, 3.4, it) - p * .8 - my * .6, z);
      look.set(mx * 2 + Math.sin(p * 3) * .4, lerp(1, 2.6, it) - p * .4, z - 12);
      camera.lookAt(look);
      for (let i = 0; i < N; i++) {
        const zz = 8 - ((offs[i] + time * 1.6) % 70);
        dummy.position.set(lanes[i], 1.03, zz); dummy.rotation.set(0, i, 0); dummy.updateMatrix(); tabs.setMatrixAt(i, dummy.matrix);
      }
      tabs.instanceMatrix.needsUpdate = true;
      gl.intensity = 26 + Math.sin(time * 1.3) * 6;
      huds.forEach((el, i) => {
        const a = anchors[i]; if (!a || !el) return;
        v.copy(a).project(camera);
        const vis = v.z < 1 && Math.abs(v.x) < 1.1 && Math.abs(v.y) < 1.1;
        el.style.transform = `translate(${(v.x * .5 + .5) * S.w}px, ${(-v.y * .5 + .5) * S.h}px)`;
        el.style.left = '0'; el.style.top = '0';
        el.style.opacity = vis ? clamp(1 - p * 2.2) * it : 0;
      });
    };
    return S;
  }

  /* --------------------------- DOSAGE --------------------------- */
  function dosage(host) {
    const S = new Stage(host, { fov: 30 });
    const { scene, camera } = S;
    S.env(1.05);
    scene.add(new THREE.HemisphereLight(0xffffff, 0xd9dcd3, .6));
    const k = new THREE.DirectionalLight(0xffffff, 1.4); k.position.set(4, 6, 5); scene.add(k);
    camera.position.set(0, .4, 10.5); camera.lookAt(0, 0, 0);
    const sh = new THREE.Mesh(new THREE.PlaneGeometry(7, 7), new THREE.MeshBasicMaterial({ map: shadowTex(), transparent: true, depthWrite: false }));
    sh.rotation.x = -Math.PI / 2; sh.position.y = -2.1; scene.add(sh);
    const white = matte(0xf6f6f1, .45), green = new THREE.MeshStandardMaterial({ color: C.green, roughness: .25, metalness: 0 }), gfx = new THREE.MeshPhysicalMaterial({ color: C.green, roughness: .15, clearcoat: 1, clearcoatRoughness: .1 });
    const models = [];
    // tablet
    { const g = new THREE.Group(); const t = new THREE.Mesh(tabletGeo(1.5, .62, .24), white); t.rotation.x = 1.1; g.add(t);
      const sc = new THREE.Mesh(new THREE.BoxGeometry(2.4, .03, .06), matte(0xd2d4cd, .7)); sc.position.y = .55; t.add(sc);
      const t2 = new THREE.Mesh(tabletGeo(1.5, .62, .24), white); t2.position.set(1.9, -1.2, -1.8); t2.rotation.set(.3, 0, .6); g.add(t2);
      const t3 = new THREE.Mesh(tabletGeo(1.5, .62, .24), new THREE.MeshStandardMaterial({ color: 0xf3c9df, roughness: .4 })); t3.position.set(-2, 1, -2.4); t3.rotation.set(1.6, 0, -.4); g.add(t3);
      models.push(g); }
    // capsule (exploded)
    { const g = new THREE.Group(); const cap = new THREE.Mesh(halfCapsuleGeo(.62, 1.1), gfx), body = new THREE.Mesh(halfCapsuleGeo(.6, 1.3), new THREE.MeshPhysicalMaterial({ color: C.blue, roughness: .2, clearcoat: 1 }));
      body.rotation.z = Math.PI; const inner = new THREE.Group(); inner.add(cap, body); inner.rotation.z = -.7; g.add(inner);
      const gr = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(.07, 1), matte(0xece7d8, .8), 160); const d = new THREE.Object3D();
      for (let i = 0; i < 160; i++) { d.position.set((Math.random() - .5) * .9, (Math.random() - .5) * 1.1, (Math.random() - .5) * .9); d.updateMatrix(); gr.setMatrixAt(i, d.matrix); } inner.add(gr);
      g.userData.explode = (e) => { cap.position.y = .15 + e * 1.2; body.position.y = -.15 - e * 1.2; gr.scale.setScalar(.2 + e * .8); };
      g.userData.explode(0); models.push(g); }
    // powder
    { const g = new THREE.Group(); const n = mobile ? 900 : 1800; const m = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(.055, 0), matte(0xf1efe6, .9), n); const d = new THREE.Object3D();
      for (let i = 0; i < n; i++) { const r = Math.pow(Math.random(), .7) * 2.2, a = Math.random() * Math.PI * 2, h = (1 - r / 2.2) * 1.6 * Math.random() * 0 + Math.max(0, (1 - r / 2.2)) * 1.6; d.position.set(Math.cos(a) * r, -1.6 + Math.random() * h, Math.sin(a) * r); d.rotation.set(Math.random() * 3, Math.random() * 3, 0); d.updateMatrix(); m.setMatrixAt(i, d.matrix); }
      g.add(m); const scoop = new THREE.Mesh(new THREE.SphereGeometry(.55, 32, 16, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), new THREE.MeshStandardMaterial({ color: C.green, roughness: .3, side: THREE.DoubleSide })); scoop.position.set(1.3, .6, .6); scoop.rotation.z = .5; g.add(scoop);
      const handle = new THREE.Mesh(new THREE.CylinderGeometry(.06, .06, 1.8, 12), scoop.material); handle.position.set(2.2, 1.2, .6); handle.rotation.z = -1; g.add(handle); models.push(g); }
    // liquid bottle
    { const g = new THREE.Group(); const prof = [[0, -1.9], [.95, -1.9], [1, -1.8], [1, .7], [.9, 1.05], [.45, 1.35], [.42, 1.8], [0, 1.8]].map(p => new THREE.Vector2(p[0], p[1]));
      const bottle = new THREE.Mesh(new THREE.LatheGeometry(prof, 64), new THREE.MeshPhysicalMaterial({ color: 0x9a5a1c, roughness: .08, metalness: 0, transparent: true, opacity: .55, clearcoat: 1 })); g.add(bottle);
      const liq = new THREE.Mesh(new THREE.CylinderGeometry(.93, .93, 2.3, 48), new THREE.MeshStandardMaterial({ color: 0x5b2d0c, roughness: .2, transparent: true, opacity: .8 })); liq.position.y = -.72; g.add(liq);
      const capm = new THREE.Mesh(new THREE.CylinderGeometry(.5, .5, .6, 48), white); capm.position.y = 2.05; g.add(capm);
      for (let i = 0; i < 24; i++) { const r = new THREE.Mesh(new THREE.BoxGeometry(.04, .55, .06), white); const a = i / 24 * Math.PI * 2; r.position.set(Math.cos(a) * .51, 2.05, Math.sin(a) * .51); r.rotation.y = -a; g.add(r); }
      const lbl = new THREE.Mesh(new THREE.CylinderGeometry(1.01, 1.01, 1.2, 64, 1, true), new THREE.MeshStandardMaterial({ color: 0xF7F6FB, roughness: .7, side: THREE.DoubleSide })); lbl.position.y = -.5; g.add(lbl);
      const band = new THREE.Mesh(new THREE.CylinderGeometry(1.015, 1.015, .18, 64, 1, true), green); band.position.y = -.2; g.add(band);
      g.rotation.z = .12; g.scale.setScalar(.95); models.push(g); }
    // sachet
    { const g = new THREE.Group(); const sh2 = new THREE.Shape(); const w = 1.5, h = 2.1, r = .12; sh2.moveTo(-w + r, -h); sh2.lineTo(w - r, -h); sh2.quadraticCurveTo(w, -h, w, -h + r); sh2.lineTo(w, h - r); sh2.quadraticCurveTo(w, h, w - r, h); sh2.lineTo(-w + r, h); sh2.quadraticCurveTo(-w, h, -w, h - r); sh2.lineTo(-w, -h + r); sh2.quadraticCurveTo(-w, -h, -w + r, -h);
      const geo = new THREE.ExtrudeGeometry(sh2, { depth: .12, bevelEnabled: true, bevelThickness: .14, bevelSize: .06, bevelSegments: 6, curveSegments: 12 }); geo.center();
      const pos = geo.attributes.position; for (let i = 0; i < pos.count; i++) { const y = pos.getY(i), z = pos.getZ(i); const f = Math.max(0, 1 - Math.pow(Math.abs(y) / 2.1, 6)); pos.setZ(i, z * (0.25 + f * 1.4)); } geo.computeVertexNormals();
      const s = new THREE.Mesh(geo, new THREE.MeshPhysicalMaterial({ color: 0xf2f2ec, roughness: .35, metalness: .15, clearcoat: .6 })); g.add(s);
      const stripe = new THREE.Mesh(new THREE.PlaneGeometry(3, .5), green); stripe.position.set(0, .3, .32); g.add(stripe);
      const stripe2 = new THREE.Mesh(new THREE.PlaneGeometry(3, .32), matte(C.blue, .4)); stripe2.position.set(0, -.15, .3); g.add(stripe2);
      for (let i = 0; i < 2; i++) for (let k = 0; k < 30; k++) { const c = new THREE.Mesh(new THREE.BoxGeometry(.05, .3, .05), matte(0xdcdcd5, .5)); c.position.set(-1.45 + k * .1, i ? 1.92 : -1.92, .02); g.add(c); }
      g.rotation.set(-.25, .4, -.15); models.push(g); }
    // ointment tube
    { const g = new THREE.Group(); const geo = new THREE.CylinderGeometry(.75, .75, 3.6, 64, 40, true); const pos = geo.attributes.position;
      for (let i = 0; i < pos.count; i++) { const t = (pos.getY(i) + 1.8) / 3.6; const f = THREE.MathUtils.smoothstep(t, .45, 1); pos.setX(i, pos.getX(i) * (1 + f * .45)); pos.setZ(i, pos.getZ(i) * (1 - f * .93)); } geo.computeVertexNormals();
      const tube = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: 0xdfe3e2, metalness: .85, roughness: .32, side: THREE.DoubleSide })); g.add(tube);
      const crimp = new THREE.Mesh(new THREE.BoxGeometry(2.2, .3, .12), tube.material); crimp.position.y = 1.9; g.add(crimp);
      const band = new THREE.Mesh(new THREE.CylinderGeometry(.77, .77, .5, 64, 1, true), green); band.position.y = -.7; g.add(band);
      const shoulder = new THREE.Mesh(new THREE.CylinderGeometry(.35, .75, .3, 48), tube.material); shoulder.position.y = -1.95; g.add(shoulder);
      const capm = new THREE.Mesh(new THREE.CylinderGeometry(.38, .42, .7, 32), new THREE.MeshStandardMaterial({ color: C.graphite, roughness: .5 })); capm.position.y = -2.45; g.add(capm);
      g.rotation.z = -.9; g.rotation.x = .3; models.push(g); }
    // effervescent
    { const g = new THREE.Group(); const t = new THREE.Mesh(tabletGeo(1.25, .4, .05), matte(0xf7f6ef, .85)); t.rotation.x = .55; t.position.y = -.9; g.add(t);
      const n = 70; const b = new THREE.InstancedMesh(new THREE.SphereGeometry(.07, 16, 8), new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0, transmission: 0, transparent: true, opacity: .55, clearcoat: 1 }), n); g.add(b);
      const seeds = [...Array(n)].map(() => [(Math.random() - .5) * 2.2, Math.random() * 4, (Math.random() - .5) * 1.4, .4 + Math.random()]); const d = new THREE.Object3D();
      g.userData.tick = (time) => { for (let i = 0; i < n; i++) { const s = seeds[i]; const y = ((s[1] + time * s[3] * .8) % 4); d.position.set(s[0] + Math.sin(time * 2 + i) * .05, -.4 + y, s[2]); d.scale.setScalar(.5 + y * .35); d.updateMatrix(); b.setMatrixAt(i, d.matrix); } b.instanceMatrix.needsUpdate = true; };
      g.userData.tick(0); models.push(g); }

    const root = new THREE.Group(); scene.add(root);
    models.forEach((m, i) => { const w = new THREE.Group(); w.add(m); w.visible = i === 0; w.scale.setScalar(i === 0 ? 1 : .001); root.add(w); m.userData.wrap = w; });
    let cur = 0, rx = 0, ry = 0, trx = 0, try_ = 0, drag = null, spin = 0, time = 0, explode = { v: 0 };
    S.show = (i) => {
      if (i === cur) return; const a = models[cur].userData.wrap, b = models[i].userData.wrap; cur = i;
      gsap.to(a.scale, { x: .001, y: .001, z: .001, duration: .5, ease: 'power3.in', onComplete: () => a.visible = false });
      gsap.to(a.rotation, { y: a.rotation.y + 1.2, duration: .5, ease: 'power3.in' });
      b.visible = true; b.rotation.y = -1.4;
      gsap.to(b.scale, { x: 1, y: 1, z: 1, duration: .9, delay: .35, ease: 'power3.out' });
      gsap.to(b.rotation, { y: 0, duration: 1.2, delay: .35, ease: 'power3.out' });
      if (i === 1) { explode.v = 0; gsap.to(explode, { v: 1, duration: 1.4, delay: .9, ease: 'power2.inOut' }); }
      if (RM()) setTimeout(() => S.render(), 1500);
    };
    const el = S.renderer.domElement; el.style.touchAction = 'pan-y'; el.style.pointerEvents = 'auto';
    const pm = e => { const r = host.getBoundingClientRect(); const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5; if (drag) { spin += (e.clientX - drag) * .01; drag = e.clientX; } else { try_ = x * .9; trx = y * .5; } };
    host.addEventListener('pointermove', pm);
    el.addEventListener('pointerdown', e => { if (e.pointerType === 'mouse') drag = e.clientX; });
    const pu = () => (drag = null); addEventListener('pointerup', pu); S.cleanup = () => { removeEventListener('pointerup', pu); host.removeEventListener('pointermove', pm); };
    S.onResize = (w) => { const narrow = w < 900; root.position.set(narrow ? 0 : 1.0, 0, 0); root.scale.setScalar(narrow ? .95 : .6); };
    S.onResize(S.w);
    S.update = (dt) => {
      if (!RM()) { time += dt; spin += dt * .25; }
      rx += (trx - rx) * .06; ry += (try_ - ry) * .06;
      root.rotation.set(rx, ry + spin, 0);
      root.position.y = Math.sin(time * .8) * .08;
      const m = models[cur]; m.userData.explode && m.userData.explode(explode.v); m.userData.tick && m.userData.tick(time);
    };
    return S;
  }

  /* -------------------------- MOLECULE -------------------------- */
  function molecule(host, { getProgress, pctEl }) {
    const S = new Stage(host, { fov: 34 });
    const { scene, camera } = S;
    S.env(.8);
    scene.add(new THREE.HemisphereLight(0xe8eef0, 0x0C0B22, .7));
    const d = new THREE.DirectionalLight(0xffffff, 1.2); d.position.set(3, 5, 6); scene.add(d);
    const gl = new THREE.PointLight(C.green, 18, 14); gl.position.set(-3, -2, 3); scene.add(gl); const bl = new THREE.PointLight(C.blueL, 22, 14); bl.position.set(3, 2, 2); scene.add(bl);
    camera.position.set(0, -0.4, 15.5);
    // Paracetamol-like skeleton (illustrative)
    const A = []; const B = [];
    const ring = []; for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2 + Math.PI / 2; ring.push([Math.cos(a) * 1.4, Math.sin(a) * 1.4, 0]); }
    ring.forEach(p => A.push({ p, e: 'C' })); for (let i = 0; i < 6; i++) B.push([i, (i + 1) % 6, i % 2 ? 1 : 2]);
    const add = (p, e, from, order = 1) => { A.push({ p, e }); B.push([from, A.length - 1, order]); return A.length - 1; };
    const o1 = add([0, 2.8 + .1, .2], 'O', 0); add([.8, 3.4, .3], 'H', o1);
    const n = add([0, -2.85, -.1], 'N', 3); add([-.85, -3.35, -.2], 'H', n);
    const c7 = add([1.2, -3.6, 0], 'C', n); const o2 = add([2.35, -3.0, .15], 'O', c7, 2); const c8 = add([1.2, -5.0, -.2], 'C', c7);
    add([.25, -5.45, -.5], 'H', c8); add([1.9, -5.4, .5], 'H', c8); add([1.6, -5.35, -1], 'H', c8);
    [1, 2, 4, 5].forEach(i => { const p = ring[i]; const m = Math.hypot(p[0], p[1]); add([p[0] / m * 2.45, p[1] / m * 2.45, 0], 'H', i); });
    const cy = 1.1; A.forEach(a => a.p[1] += cy);
    const col = { C: 0x9a9cc0, O: C.green, N: C.blueL, H: 0xeceaf4 }, rad = { C: .42, O: .46, N: .44, H: .24 };
    const mats = {}; Object.keys(col).forEach(k => mats[k] = new THREE.MeshPhysicalMaterial({ color: col[k], roughness: k === 'C' ? .25 : .3, metalness: k === 'C' ? .6 : 0, clearcoat: .8 }));
    const g = new THREE.Group(); scene.add(g);
    const sg = new THREE.SphereGeometry(1, 40, 24);
    const atoms = A.map((a, i) => { const m = new THREE.Mesh(sg, mats[a.e]); m.scale.setScalar(rad[a.e]); const target = new THREE.Vector3(...a.p); const from = new THREE.Vector3((Math.random() - .5) * 18, (Math.random() - .5) * 12, (Math.random() - .5) * 10 - 4); m.userData = { target, from, delay: i / A.length * .45 }; g.add(m); return m; });
    const bm = new THREE.MeshStandardMaterial({ color: 0xc7cfd1, roughness: .35, metalness: .5 });
    const cg = new THREE.CylinderGeometry(.07, .07, 1, 12);
    const bonds = []; B.forEach(([a, b, o]) => { for (let k = 0; k < o; k++) { const m = new THREE.Mesh(cg, bm); m.userData = { a, b, off: o === 2 ? (k ? .11 : -.11) : 0 }; g.add(m); bonds.push(m); } });
    const ringLine = new THREE.Mesh(new THREE.TorusGeometry(5.6, .008, 6, 200), new THREE.MeshBasicMaterial({ color: C.steel, transparent: true, opacity: .4 })); ringLine.rotation.x = 1.2; scene.add(ringLine);
    const ring2 = new THREE.Mesh(new THREE.TorusGeometry(6.4, .006, 6, 200), new THREE.MeshBasicMaterial({ color: C.blueL, transparent: true, opacity: .35 })); ring2.rotation.set(1.4, .5, 0); scene.add(ring2);
    const up = new THREE.Vector3(0, 1, 0), tmp = new THREE.Vector3(), q = new THREE.Quaternion();
    let time = 0, sp = 0;
    S.update = (dt) => {
      if (!RM()) time += dt;
      const p = RM() ? 1 : clamp(getProgress());
      sp += (p - sp) * .08;
      atoms.forEach(m => { const u = m.userData; const t = ease(clamp((sp - u.delay) / .5)); m.position.lerpVectors(u.from, u.target, t); m.visible = t > .001; });
      bonds.forEach(m => { const u = m.userData, pa = atoms[u.a].position, pb = atoms[u.b].position; tmp.subVectors(pb, pa); const len = tmp.length(); const ta = clamp((sp - atoms[u.b].userData.delay - .45) / .1);
        m.position.addVectors(pa, pb).multiplyScalar(.5); q.setFromUnitVectors(up, tmp.clone().normalize()); m.quaternion.copy(q);
        if (u.off) { const side = new THREE.Vector3(0, 0, 1).cross(tmp).normalize().multiplyScalar(u.off); m.position.add(side); }
        m.scale.set(1, Math.max(.001, len * ta), 1); m.visible = ta > 0; });
      g.rotation.y = time * .25 + sp * 2.2; g.rotation.x = Math.sin(time * .3) * .2;
      ringLine.rotation.z = time * .05; ring2.rotation.z = -time * .04;
      if (pctEl) pctEl.textContent = Math.round(sp * 100);
    };
    return S;
  }

  /* ---------------------------- GLOBE ---------------------------- */
  function decodeMask(b64) { const s = atob(b64); const u = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) u[i] = s.charCodeAt(i); return (i) => (u[i >> 3] >> (i & 7)) & 1; }
  function ll2v(lat, lon, r = 1) { const phi = (90 - lat) * Math.PI / 180, th = (lon + 180) * Math.PI / 180; return new THREE.Vector3(-Math.sin(phi) * Math.cos(th) * r, Math.cos(phi) * r, Math.sin(phi) * Math.sin(th) * r); }
  function globe(host, { regions, origins }) {
    const S = new Stage(host, { fov: 30 });
    const { scene, camera } = S;
    camera.position.set(0, 0, 11);
    const g = new THREE.Group(); scene.add(g);
    const isLand = decodeMask(GEO.world);
    const N = mobile ? 26000 : 52000, pos = [], cols = [];
    const ga = Math.PI * (3 - Math.sqrt(5)); const c1 = new THREE.Color(0x8e90b8), c2 = new THREE.Color(C.green);
    for (let i = 0; i < N; i++) {
      const y = 1 - (i / (N - 1)) * 2, r = Math.sqrt(1 - y * y), th = ga * i;
      const x = Math.cos(th) * r, z = Math.sin(th) * r;
      const lat = Math.asin(y) * 180 / Math.PI; let lon = Math.atan2(z, -x) * 180 / Math.PI - 180; if (lon < -180) lon += 360;
      const row = Math.min(179, Math.floor(90 - lat)), col = Math.min(359, Math.floor(lon + 180));
      if (isLand(row * 360 + col)) { const v = ll2v(lat, lon, 2.5); pos.push(v.x, v.y, v.z); const india = lat > 7 && lat < 36 && lon > 68 && lon < 97; const c = india ? c2 : c1; cols.push(c.r, c.g, c.b); }
    }
    const pg = new THREE.BufferGeometry(); pg.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); pg.setAttribute('color', new THREE.Float32BufferAttribute(cols, 3));
    g.add(new THREE.Points(pg, new THREE.PointsMaterial({ size: mobile ? .085 : .062, map: circleTex(), vertexColors: true, transparent: true, alphaTest: .4, depthWrite: true })));
    g.add(new THREE.Mesh(new THREE.SphereGeometry(2.48, 64, 48), new THREE.MeshBasicMaterial({ color: 0x100f2c })));
    const atm = new THREE.Mesh(new THREE.SphereGeometry(2.5, 64, 48), new THREE.ShaderMaterial({ transparent: true, side: THREE.BackSide, depthWrite: false, uniforms: { c: { value: new THREE.Color(C.blueL) } },
      vertexShader: 'varying vec3 n;varying vec3 vp;void main(){n=normalize(normalMatrix*normal);vec4 mv=modelViewMatrix*vec4(position,1.);vp=mv.xyz;gl_Position=projectionMatrix*mv;}',
      fragmentShader: 'uniform vec3 c;varying vec3 n;varying vec3 vp;void main(){float f=pow(1.-abs(dot(n,normalize(-vp))),3.);gl_FragColor=vec4(c,f*.5);}' }));
    atm.scale.setScalar(1.08); scene.add(atm);
    const grat = new THREE.Group(); const lm = new THREE.LineBasicMaterial({ color: 0x3a3970, transparent: true, opacity: .35 });
    for (let lat = -60; lat <= 60; lat += 30) { const pts = []; for (let lo = -180; lo <= 180; lo += 4) pts.push(ll2v(lat, lo, 2.51)); grat.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), lm)); }
    g.add(grat);
    const orig = origins.map(o => ll2v(o[0], o[1], 2.52));
    orig.forEach(o => { const m = new THREE.Mesh(new THREE.SphereGeometry(.045, 16, 8), new THREE.MeshBasicMaterial({ color: C.green })); m.position.copy(o); g.add(m); });
    const arcs = [], markers = [];
    regions.forEach((r, ri) => {
      const end = ll2v(r.lat, r.lon, 2.52);
      const mk = new THREE.Mesh(new THREE.RingGeometry(.06, .085, 32), new THREE.MeshBasicMaterial({ color: C.white, side: THREE.DoubleSide, transparent: true })); mk.position.copy(end); mk.lookAt(end.clone().multiplyScalar(2)); g.add(mk); markers.push(mk);
      if (r.k === 'india') return;
      orig.forEach((o, oi) => {
        const mid = o.clone().add(end).multiplyScalar(.5); const dist = o.distanceTo(end); mid.normalize().multiplyScalar(2.5 + dist * .32);
        const curve = new THREE.QuadraticBezierCurve3(o, mid, end); const pts = curve.getPoints(80);
        const geo = new THREE.BufferGeometry().setFromPoints(pts); geo.setDrawRange(0, 0);
        const line = new THREE.Line(geo, new THREE.LineBasicMaterial({ color: C.green, transparent: true, opacity: .75 })); g.add(line);
        const dot = new THREE.Mesh(new THREE.SphereGeometry(.03, 10, 6), new THREE.MeshBasicMaterial({ color: 0xffffff })); g.add(dot);
        arcs.push({ ri, line, geo, curve, dot, prog: { v: 0 }, off: oi * .5 + ri * .3 });
      });
    });
    g.rotation.set(.35, 0, 0);
    const rot = { x: .35, y: 0 }; let auto = true, drag = null, vel = 0, sel = -1, time = 0;
    function face(lat, lon) { const v = ll2v(lat, lon); let ty = -Math.atan2(v.x, v.z); const cy = rot.y; ty = cy + ((ty - cy + Math.PI * 3) % (Math.PI * 2) - Math.PI); gsap.to(rot, { y: ty, x: lat * Math.PI / 180 * .85, duration: 1.6, ease: 'power3.inOut' }); }
    S.select = (i) => {
      sel = i; auto = false; const r = regions[i]; face(r.lat, r.lon);
      arcs.forEach(a => { const on = a.ri === i || regions[i].k === 'india'; gsap.to(a.prog, { v: on ? 1 : (regions[i].k === 'india' ? 1 : .0), duration: on ? 1.6 : .6, ease: 'power2.inOut', delay: on ? .3 + a.off * .2 : 0 }); a.line.material.opacity = (a.ri === i) ? .95 : .4; });
      markers.forEach((m, k) => m.material.color.set(k === i ? C.green : C.white));
      if (RM()) setTimeout(() => S.render(), 1800);
    };
    const el = S.renderer.domElement; el.style.touchAction = 'pan-y'; el.style.cursor = 'grab';
    el.addEventListener('pointerdown', e => { drag = e.clientX; vel = 0; auto = false; el.style.cursor = 'grabbing'; el.setPointerCapture(e.pointerId); });
    el.addEventListener('pointermove', e => { if (drag === null) return; const d = (e.clientX - drag) * .006; rot.y += d; vel = d; drag = e.clientX; if (RM()) S.render(); });
    const up = () => { drag = null; el.style.cursor = 'grab'; }; el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
    S.update = (dt) => {
      if (!RM()) time += dt;
      if (drag === null) { rot.y += vel; vel *= .94; if (auto && !RM()) rot.y += dt * .08; }
      g.rotation.y = rot.y; g.rotation.x = rot.x;
      arcs.forEach(a => { const n = Math.floor(a.prog.v * 81); a.geo.setDrawRange(0, n); const t = ((time * .35 + a.off) % 1); a.dot.visible = a.prog.v > .98; a.dot.position.copy(a.curve.getPoint(t)); });
      markers.forEach((m, k) => { const s = 1 + (k === sel ? Math.sin(time * 4) * .25 + .3 : 0); m.scale.setScalar(s); });
    };
    S.onResize = (w) => { camera.position.z = w < 700 ? 14.5 : 13; };
    S.onResize(S.w);
    return S;
  }

  /* ---------------------------- CAMPUS ---------------------------- */
  function campus(host, { zones, onSelect }) {
    const S = new Stage(host, { fov: 32 });
    const { scene, camera } = S;
    S.env(.5);
    scene.add(new THREE.HemisphereLight(0xeef2f0, 0x0C0B22, .8));
    const d = new THREE.DirectionalLight(0xffffff, 1.6); d.position.set(10, 18, 8); scene.add(d);
    camera.position.set(22, 20, 24);
    const controls = new OrbitControls(camera, S.renderer.domElement);
    controls.enableDamping = true; controls.enableZoom = false; controls.enablePan = false; controls.minPolarAngle = .4; controls.maxPolarAngle = 1.2; controls.target.set(0, 0, 0); controls.autoRotate = !RM(); controls.autoRotateSpeed = .4;
    S.renderer.domElement.style.touchAction = 'pan-y';
    const ground = new THREE.Mesh(new THREE.BoxGeometry(34, .4, 26), matte(0x17163d, .9)); ground.position.y = -.2; scene.add(ground);
    const grid = new THREE.GridHelper(34, 34, 0x33326a, 0x26254f); grid.position.y = .01; scene.add(grid);
    const road = matte(0x24234e, .8);
    [[0, 0, 34, 1.6], [-4, 0, 1.6, 26], [8, 0, 1.6, 26]].forEach(([x, z, w, h]) => { const r = new THREE.Mesh(new THREE.BoxGeometry(w, .05, h), road); r.position.set(x, .03, z); scene.add(r); });
    const bMat = () => new THREE.MeshStandardMaterial({ color: 0xe9ece7, roughness: .55, metalness: .05, emissive: C.green, emissiveIntensity: 0 });
    const edgeM = new THREE.LineBasicMaterial({ color: 0x56588e });
    const meshes = [];
    zones.forEach((z, i) => {
      const [x, zz, w, dd, h] = z.box;
      const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, dd), bMat()); m.position.set(x, h / 2, zz); m.userData.i = i; scene.add(m); meshes.push(m);
      const e = new THREE.LineSegments(new THREE.EdgesGeometry(m.geometry), edgeM); e.position.copy(m.position); scene.add(e);
      for (let k = 1; k < Math.floor(h / 1.4); k++) { const band = new THREE.Mesh(new THREE.BoxGeometry(w + .02, .05, dd + .02), matte(0xbfc0dc, .5)); band.position.set(x, k * 1.4, zz); scene.add(band); }
      if (z.stack) { const s = new THREE.Mesh(new THREE.CylinderGeometry(.3, .35, 6, 16), metal()); s.position.set(x + w / 2 - .6, 3, zz - dd / 2 + .6); scene.add(s); }
      if (z.tanks) for (let k = 0; k < 3; k++) { const t = new THREE.Mesh(new THREE.CylinderGeometry(.7, .7, 2.2, 24), metal()); t.position.set(x - w / 2 + 1 + k * 1.7, h + 1.1, zz); scene.add(t); }
    });
    const tree = new THREE.ConeGeometry(.5, 1.6, 8), treeM = matte(0x4d6b5a, .8);
    for (let i = 0; i < 46; i++) { const t = new THREE.Mesh(tree, treeM); const edge = i % 4; const u = Math.random(); t.position.set(edge === 0 ? -16 : edge === 1 ? 16 : -16 + u * 32, .8, edge === 2 ? -12.3 : edge === 3 ? 12.3 : -12 + u * 24); scene.add(t); }
    const ray = new THREE.Raycaster(), mp = new THREE.Vector2(); let hover = -1, sel = -1, downAt = null;
    const el = S.renderer.domElement;
    const pick = e => { const r = el.getBoundingClientRect(); mp.set((e.clientX - r.left) / r.width * 2 - 1, -(e.clientY - r.top) / r.height * 2 + 1); ray.setFromCamera(mp, camera); const h = ray.intersectObjects(meshes)[0]; return h ? h.object.userData.i : -1; };
    el.addEventListener('pointermove', e => { hover = pick(e); el.style.cursor = hover >= 0 ? 'pointer' : 'grab'; });
    el.addEventListener('pointerdown', e => downAt = [e.clientX, e.clientY]);
    el.addEventListener('pointerup', e => { if (downAt && Math.hypot(e.clientX - downAt[0], e.clientY - downAt[1]) < 6) { const i = pick(e); if (i >= 0) S.select(i); } downAt = null; });
    S.select = (i) => { sel = i; controls.autoRotate = false; const m = meshes[i]; gsap.to(controls.target, { x: m.position.x * .6, z: m.position.z * .6, duration: 1.2, ease: 'power3.inOut' }); onSelect && onSelect(i); if (RM()) setTimeout(() => S.render(), 1300); };
    S.update = () => { controls.update(); meshes.forEach((m, i) => { const tgt = i === sel ? .35 : i === hover ? .15 : 0; m.material.emissiveIntensity += (tgt - m.material.emissiveIntensity) * .15; }); };
    S.onResize = (w) => { const f = w < 700 ? 1.5 : 1; camera.position.setLength(38 * f); };
    S.onResize(S.w);
    S.cleanup = () => controls.dispose();
    return S;
  }

  /* -------------------------- PAGE BACKDROP -------------------------- */
  function pagebg(host, { seed = 0, light = false }) {
    const S = new Stage(host, { fov: 42 });
    const { scene, camera } = S;
    const col = light ? 0x0C0B22 : 0x8A8CB4;
    scene.fog = new THREE.Fog(light ? C.white : C.graphite, 8, 30);
    const W = mobile ? 50 : 80, H = 40, sx = 40 / W;
    const lines = new THREE.Group(); scene.add(lines);
    const geoms = [];
    for (let j = 0; j < H; j++) { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(new Float32Array(W * 3), 3)); geoms.push(g); const l = new THREE.Line(g, new THREE.LineBasicMaterial({ color: j % 8 === 0 ? C.green : col, transparent: true, opacity: j % 8 === 0 ? .7 : .35 })); lines.add(l); }
    camera.position.set(0, 4.5, 14); camera.lookAt(0, 0, -6);
    lines.rotation.y = (seed % 5 - 2) * .12;
    let time = seed * 7;
    S.update = (dt) => {
      if (!RM()) time += dt * .5;
      geoms.forEach((g, j) => { const a = g.attributes.position.array; const z = -j * .8 + 8; for (let i = 0; i < W; i++) { const x = -20 + i * sx; const y = Math.sin(x * .25 + time + seed) * .6 + Math.cos(z * .3 + time * .7) * .5 + Math.sin((x + z) * .12 - time * .4) * .8; a[i * 3] = x; a[i * 3 + 1] = y - 2; a[i * 3 + 2] = z; } g.attributes.position.needsUpdate = true; });
    };
    S.update(0);
    return S;
  }

  /* ---------------------- 2D REGION DOT MAP ---------------------- */
  function regionMap(canvas, pins, plants) {
    const R = GEO.region; const isLand = decodeMask(R.data);
    const lon1 = R.lon0 + R.cols * R.step, lat0 = R.lat1 - R.rows * R.step;
    const view = { lon0: 72, lon1: 92, lat0: 20, lat1: 36 };
    function draw() {
      const r = canvas.parentElement.getBoundingClientRect(); const dpr = Math.min(2, devicePixelRatio);
      canvas.width = r.width * dpr; canvas.height = r.height * dpr; const x = canvas.getContext('2d'); x.scale(dpr, dpr);
      const sx = r.width / (view.lon1 - view.lon0), sy = r.height / (view.lat1 - view.lat0); const s = Math.min(sx, sy);
      const ox = (r.width - (view.lon1 - view.lon0) * s) / 2, oy = (r.height - (view.lat1 - view.lat0) * s) / 2;
      const P = (lat, lon) => [ox + (lon - view.lon0) * s, oy + (view.lat1 - lat) * s];
      for (let row = 0; row < R.rows; row++) for (let c = 0; c < R.cols; c++) {
        const lat = R.lat1 - row * R.step, lon = R.lon0 + c * R.step;
        if (lon < view.lon0 - 1 || lon > view.lon1 + 1 || lat < view.lat0 - 1 || lat > view.lat1 + 1) continue;
        if (!isLand(row * R.cols + c)) continue;
        const [px, py] = P(lat, lon); x.fillStyle = 'rgba(138,140,180,.42)'; x.beginPath(); x.arc(px, py, Math.max(1, s * .09), 0, 7); x.fill();
      }
      x.strokeStyle = 'rgba(240,80,159,.6)'; x.setLineDash([3, 5]); x.lineWidth = 1;
      const a = P(plants[1].lat, plants[1].lon), b = P(plants[2].lat, plants[2].lon); x.beginPath(); x.moveTo(a[0], a[1]); x.quadraticCurveTo((a[0] + b[0]) / 2, Math.min(a[1], b[1]) - 60, b[0], b[1]); x.stroke(); x.setLineDash([]);
      x.fillStyle = 'rgba(196,197,224,.7)'; x.font = '10px JetBrains Mono, monospace';
      [['HIMACHAL PRADESH', 32.2, 75.6], ['SIKKIM', 28.05, 87.6]].forEach(([t, la, lo]) => { const p = P(la, lo); x.fillText(t, p[0], p[1]); });
      x.strokeStyle = 'rgba(247,246,251,.07)'; for (let lo = Math.ceil(view.lon0); lo <= view.lon1; lo += 2) { const p = P(0, lo); x.beginPath(); x.moveTo(p[0], 0); x.lineTo(p[0], r.height); x.stroke(); }
      for (let la = Math.ceil(view.lat0); la <= view.lat1; la += 2) { const p = P(la, 0); x.beginPath(); x.moveTo(0, p[1]); x.lineTo(r.width, p[1]); x.stroke(); }
      const spread = [[-26, -14], [26, 16], [-24, 18], [26, -18]];
      pins.forEach((pin, i) => { const p = P(plants[i].lat, plants[i].lon); pin.style.left = (p[0] + spread[i][0] * .0) + 'px'; pin.style.top = (p[1] + spread[i][1]) + 'px'; });
    }
    draw(); const ro = new ResizeObserver(draw); ro.observe(canvas.parentElement);
    return { dispose: () => ro.disconnect() };
  }

  export { hero, dosage, molecule, globe, campus, pagebg, regionMap };
export const webglOK = () => webglAvailable