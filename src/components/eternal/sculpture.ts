import * as THREE from "three";

/**
 * The Eternal Form: Shasvada's sculpture, built in three.js.
 *
 * Art direction ("Shasvada website redesign", page "The Eternal Form"):
 *  - Möbius band, chrome: a figure-eight with a half twist, one continuous surface.
 *  - Inner loop, dark metal, weaving under where the band passes over.
 *  - Mast, champagne, rising from the crossing to the tallest crown peak.
 *  - Three crowns cut at 45°: brushed silver in front, dark reflective metal
 *    (90%) and champagne (80%) behind, stepped in depth.
 *  - Idle: a slow full turn every 32 s; drag to spin it, with momentum; tilts toward the cursor.
 *  - Scroll: over the first screen the crowns step apart and rise, and the
 *    band tips 52° into a plinth.
 *  - Mobile: lighter mesh, pixel ratio 1.5. Reduced motion: holds the
 *    three-quarter pose.
 */

export type SculptureOptions = {
  /** Lighter geometry and a lower pixel ratio. */
  mobile?: boolean;
  /** Called once the first frame has rendered. */
  onReady?: () => void;
};

const DEG = Math.PI / 180;
const POSE_Y = 30 * DEG;
const POSE_X = 6 * DEG;
/** One full turn every SPIN_PERIOD seconds; drag adds to it and coasts back. */
const SPIN_PERIOD = 32;
const TILT = 7 * DEG;
const BAND_Y = -1.3;

/* ── geometry ─────────────────────────────────────────────────────────── */

type Curve = (t: number) => THREE.Vector3;

/**
 * Sweeps a rectangle (width along U, thickness along V) along a closed curve.
 * `twist(t)` turns the rectangle around the tangent; a total of π over the
 * loop gives a Möbius band, and the last ring joins the first with its
 * corners swapped.
 */
function sweepRibbon(curve: Curve, samples: number, width: number, thickness: number, twist: (t: number) => number) {
  const Z = new THREE.Vector3(0, 0, 1);
  const positions: number[] = [];
  const normals: number[] = [];
  const indices: number[] = [];
  const hw = width / 2;
  const ht = thickness / 2;
  const eps = 1e-4;

  for (let i = 0; i < samples; i++) {
    const t = (i / samples) * Math.PI * 2;
    const p = curve(t);
    const tangent = curve(t + eps).sub(curve(t - eps)).normalize();
    const m = new THREE.Vector3().crossVectors(Z, tangent).normalize();
    const n = new THREE.Vector3().crossVectors(tangent, m).normalize();
    const phi = twist(t);
    const u = m.clone().multiplyScalar(Math.cos(phi)).addScaledVector(n, Math.sin(phi));
    const v = m.clone().multiplyScalar(-Math.sin(phi)).addScaledVector(n, Math.cos(phi));

    // corners in (u, v): c0 (+,+) c1 (-,+) c2 (-,-) c3 (+,-)
    const corner = (su: number, sv: number) => p.clone().addScaledVector(u, su * hw).addScaledVector(v, sv * ht);
    const c = [corner(1, 1), corner(-1, 1), corner(-1, -1), corner(1, -1)];
    const sideNormals = [v, u.clone().negate(), v.clone().negate(), u];
    for (let s = 0; s < 4; s++) {
      const a = c[s];
      const b = c[(s + 1) % 4];
      const nn = sideNormals[s];
      positions.push(a.x, a.y, a.z, b.x, b.y, b.z);
      normals.push(nn.x, nn.y, nn.z, nn.x, nn.y, nn.z);
    }
  }

  const idx = (ring: number, side: number, j: number) => ring * 8 + side * 2 + j;
  // A half twist ends the loop rotated by π, so side s meets side s + 2.
  const totalTwist = twist(Math.PI * 2) - twist(0);
  const flipped = Math.abs(Math.round(totalTwist / Math.PI)) % 2 === 1;
  for (let i = 0; i < samples; i++) {
    const next = (i + 1) % samples;
    for (let s = 0; s < 4; s++) {
      const s2 = next === 0 && flipped ? (s + 2) % 4 : s;
      const a = idx(i, s, 0);
      const b = idx(i, s, 1);
      const cc = idx(next, s2, 1);
      const d = idx(next, s2, 0);
      indices.push(a, b, cc, a, cc, d);
    }
  }

  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  g.setAttribute("normal", new THREE.Float32BufferAttribute(normals, 3));
  g.setIndex(indices);
  return g;
}

/** Figure-eight (lemniscate of Gerono) in the XY plane, lifted in Z at one crossing pass. */
function figureEight(a: number, b: number, lift: number): Curve {
  return (t) => new THREE.Vector3(a * Math.cos(t), (b / 2) * Math.sin(2 * t), lift * Math.sin(t));
}

/** The 45° zigzag from the brand mark: tallest peak at x = 0. */
const CROWN_POINTS: [number, number][] = [
  [-2.25, 0],
  [-1.45, 0.8],
  [-0.85, 0.2],
  [0, 1.05],
  [0.75, 0.3],
  [1.2, 0.75],
  [1.9, 0.05],
];
const CROWN_PEAK = 1.05;

function crownGeometry(bar: number, depth: number) {
  const parts: THREE.BufferGeometry[] = [];
  for (let i = 0; i < CROWN_POINTS.length - 1; i++) {
    const [x1, y1] = CROWN_POINTS[i];
    const [x2, y2] = CROWN_POINTS[i + 1];
    const len = Math.hypot(x2 - x1, y2 - y1);
    // Segments meet at right angles, so extending each by half the bar width squares off the corners.
    const box = new THREE.BoxGeometry(len + bar, bar, depth);
    box.rotateZ(Math.atan2(y2 - y1, x2 - x1));
    box.translate((x1 + x2) / 2, (y1 + y2) / 2, 0);
    parts.push(box);
  }
  return mergeGeometries(parts);
}

/** Merges indexed geometries (the crown boxes) into one, without pulling in BufferGeometryUtils. */
function mergeGeometries(parts: THREE.BufferGeometry[]) {
  const positions: number[] = [];
  const normals: number[] = [];
  const indices: number[] = [];
  let offset = 0;
  for (const g of parts) {
    const pos = g.getAttribute("position");
    const nor = g.getAttribute("normal");
    for (let i = 0; i < pos.count; i++) {
      positions.push(pos.getX(i), pos.getY(i), pos.getZ(i));
      normals.push(nor.getX(i), nor.getY(i), nor.getZ(i));
    }
    const index = g.getIndex();
    if (index) for (let i = 0; i < index.count; i++) indices.push(index.getX(i) + offset);
    offset += pos.count;
    g.dispose();
  }
  const merged = new THREE.BufferGeometry();
  merged.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  merged.setAttribute("normal", new THREE.Float32BufferAttribute(normals, 3));
  merged.setIndex(indices);
  return merged;
}

/* ── lighting ─────────────────────────────────────────────────────────── */

/**
 * Environment for the reflections: a navy dome fading to obsidian, a soft
 * white key top left in front, an ice-blue rim strip behind right and a faint
 * champagne bounce low left. Light panels are brighter than 1 so chrome
 * picks up crisp streaks.
 */
function buildEnvironment(renderer: THREE.WebGLRenderer) {
  const env = new THREE.Scene();
  const disposables: { dispose(): void }[] = [];

  const dome = new THREE.SphereGeometry(40, 48, 24);
  const colors: number[] = [];
  const top = new THREE.Color("#1A2B47");
  const mid = new THREE.Color("#101D32");
  const bottom = new THREE.Color("#05080F");
  const pos = dome.getAttribute("position");
  for (let i = 0; i < pos.count; i++) {
    const k = (pos.getY(i) / 40 + 1) / 2; // 0 bottom .. 1 top
    const c = k > 0.5 ? mid.clone().lerp(top, (k - 0.5) * 2) : bottom.clone().lerp(mid, k * 2);
    colors.push(c.r, c.g, c.b);
  }
  dome.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));
  const domeMat = new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide });
  env.add(new THREE.Mesh(dome, domeMat));
  disposables.push(dome, domeMat);

  const panel = (w: number, h: number, color: THREE.Color, at: [number, number, number]) => {
    const g = new THREE.PlaneGeometry(w, h);
    const m = new THREE.MeshBasicMaterial({ color, side: THREE.DoubleSide });
    const mesh = new THREE.Mesh(g, m);
    mesh.position.set(...at);
    mesh.lookAt(0, 0, 0);
    env.add(mesh);
    disposables.push(g, m);
  };
  panel(16, 11, new THREE.Color(1, 1, 1).multiplyScalar(5), [-16, 15, 16]); // key softbox
  panel(2.2, 22, new THREE.Color(0.66, 0.78, 0.95).multiplyScalar(4.5), [17, 3, -15]); // ice-blue rim
  panel(14, 4, new THREE.Color(0.85, 0.66, 0.4).multiplyScalar(0.9), [-15, -13, 6]); // champagne bounce
  panel(1.6, 24, new THREE.Color(1, 1, 1).multiplyScalar(2.4), [9, 1, 19]); // front strip for chrome streaks

  const pmrem = new THREE.PMREMGenerator(renderer);
  const target = pmrem.fromScene(env, 0.02);
  pmrem.dispose();
  disposables.forEach((d) => d.dispose());
  return target;
}

/* ── mount ────────────────────────────────────────────────────────────── */

/** Renders the sculpture into `el` (which should be positioned). Returns a cleanup function. */
export function mountSculpture(el: HTMLElement, options: SculptureOptions = {}): () => void {
  const mobile = !!options.mobile;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
  } catch {
    return () => {}; // No WebGL: the poster image stays.
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, mobile ? 1.5 : 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.setClearColor(0x000000, 0);
  const canvas = renderer.domElement;
  canvas.setAttribute("aria-hidden", "true");
  Object.assign(canvas.style, {
    position: "absolute",
    inset: "0",
    width: "100%",
    height: "100%",
    opacity: "0",
    transition: "opacity 1.2s ease",
  });
  el.appendChild(canvas);

  const scene = new THREE.Scene();
  const envTarget = buildEnvironment(renderer);
  scene.environment = envTarget.texture;

  const key = new THREE.DirectionalLight(0xffffff, 1.4);
  key.position.set(-5, 6, 6);
  const rim = new THREE.DirectionalLight(0xa8c4e8, 2.0);
  rim.position.set(6, 2, -6);
  const bounce = new THREE.DirectionalLight(0xd9b07a, 0.3);
  bounce.position.set(-4, -5, 3);
  scene.add(key, rim, bounce);

  const chrome = new THREE.MeshStandardMaterial({ color: 0xdfe4ea, metalness: 1, roughness: 0.1, side: THREE.DoubleSide });
  const brushed = new THREE.MeshPhysicalMaterial({
    color: 0xc9ced6,
    metalness: 1,
    roughness: 0.34,
    anisotropy: 0.6,
    side: THREE.DoubleSide,
  });
  const darkMetal = new THREE.MeshStandardMaterial({ color: 0x3a4252, metalness: 1, roughness: 0.2, side: THREE.DoubleSide });
  const champagne = new THREE.MeshStandardMaterial({ color: 0xc8a66e, metalness: 1, roughness: 0.22, side: THREE.DoubleSide });
  const materials = [chrome, brushed, darkMetal, champagne];

  const samples = mobile ? 220 : 420;
  const bandGeo = sweepRibbon(figureEight(2.2, 1.9, 0.42), samples, 0.62, 0.07, (t) => t / 2 - Math.PI / 2);
  const loopGeo = sweepRibbon(figureEight(1.5, 1.1, -0.13), Math.round(samples * 0.75), 0.16, 0.12, () => 0);
  const mastHeight = 0.9 + CROWN_PEAK - BAND_Y;
  const mastGeo = new THREE.BoxGeometry(0.09, mastHeight, 0.09);
  const crownGeo = crownGeometry(0.2, 0.2);
  const geometries = [bandGeo, loopGeo, mastGeo, crownGeo];

  const root = new THREE.Group();
  root.rotation.set(POSE_X, POSE_Y, 0);
  scene.add(root);

  const plinth = new THREE.Group(); // the band and inner loop, pivoting at the crossing
  plinth.position.y = BAND_Y;
  plinth.add(new THREE.Mesh(bandGeo, chrome), new THREE.Mesh(loopGeo, darkMetal));
  root.add(plinth);

  const mast = new THREE.Mesh(mastGeo, champagne);
  mast.position.y = BAND_Y + mastHeight / 2;
  root.add(mast);

  type Crown = { mesh: THREE.Mesh; base: THREE.Vector3; scale: number; rise: number };
  const crownSpec: [THREE.Material, number, [number, number, number], number][] = [
    [champagne, 0.8, [0.34, 0.86, -0.62], 0.75], // back
    [darkMetal, 0.9, [0.17, 0.88, -0.31], 0.5], // middle
    [brushed, 1, [0, 0.9, 0], 0.25], // front
  ];
  const crowns: Crown[] = crownSpec.map(([mat, scale, at, rise]) => {
    const mesh = new THREE.Mesh(crownGeo, mat);
    mesh.scale.setScalar(scale);
    mesh.position.set(...at);
    root.add(mesh);
    return { mesh, base: new THREE.Vector3(...at), scale, rise };
  });

  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100);
  camera.position.set(0, 0.25, 12);
  camera.lookAt(0, 0.25, 0);

  const resize = () => {
    const w = el.clientWidth || 1;
    const h = el.clientHeight || 1;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    // Keep the whole sculpture in frame on tall (mobile) stages.
    camera.position.z = w / h < 0.9 ? 12 / Math.max(w / h, 0.6) * 0.9 : 12;
    camera.updateProjectionMatrix();
  };
  resize();

  /* ── motion ── */
  let scrollTarget = 0;
  let scroll = 0;
  const onScroll = () => {
    scrollTarget = Math.min(Math.max(window.scrollY / Math.max(window.innerHeight, 1), 0), 1);
  };
  if (!reduce) {
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    scroll = scrollTarget;
  }

  /* Drag to spin (mouse, pen or touch) and a slight tilt toward the cursor. The stage
     itself ignores the pointer so it never blocks the headline it overlaps; drags are
     picked up on the window when they start inside the stage, away from links and fields. */
  const spinSpeed = reduce ? 0 : (Math.PI * 2) / SPIN_PERIOD;
  let angle = POSE_Y;
  let fling = 0; // extra rad/s from a drag, decaying back to the idle spin
  let dragging = false;
  let dragX = 0;
  let dragT = 0;
  let tiltTarget = 0;
  let tilt = 0;
  const interactive = "a,button,input,textarea,select,label,[role='button']";
  const inside = (e: PointerEvent) => {
    const r = el.getBoundingClientRect();
    return e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
  };
  const grabbable = (e: PointerEvent) =>
    inside(e) && !(e.target instanceof Element && e.target.closest(interactive));
  const setCursor = (c: string) => {
    document.documentElement.style.cursor = c;
  };
  const onDown = (e: PointerEvent) => {
    if (e.button !== 0 || !grabbable(e)) return;
    dragging = true;
    dragX = e.clientX;
    dragT = performance.now();
    fling = 0;
    if (e.pointerType === "mouse") e.preventDefault(); // no text selection while dragging
    setCursor("grabbing");
    schedule();
  };
  const onMove = (e: PointerEvent) => {
    if (dragging) {
      const now = performance.now();
      const step = (e.clientX - dragX) * 0.009;
      angle += step;
      const dt = Math.max((now - dragT) / 1000, 1 / 240);
      fling = fling * 0.5 + (step / dt) * 0.5;
      dragX = e.clientX;
      dragT = now;
      schedule();
      return;
    }
    if (e.pointerType !== "mouse") return;
    const r = el.getBoundingClientRect();
    tiltTarget = reduce ? 0 : Math.max(-1, Math.min(1, (e.clientY - (r.top + r.height / 2)) / (r.height / 2)));
    setCursor(grabbable(e) ? "grab" : "");
  };
  const onUp = () => {
    if (!dragging) return;
    dragging = false;
    if (performance.now() - dragT > 90) fling = 0; // held still before letting go
    fling = Math.max(-12, Math.min(12, fling));
    setCursor("");
    schedule();
  };
  window.addEventListener("pointerdown", onDown);
  window.addEventListener("pointermove", onMove, { passive: true });
  window.addEventListener("pointerup", onUp);
  window.addEventListener("pointercancel", onUp);

  const ease = (x: number) => x * x * (3 - 2 * x);
  /** Advances the motion by dt seconds; returns true while anything is still moving. */
  const apply = (dt: number) => {
    scroll += (scrollTarget - scroll) * 0.08;
    tilt += (tiltTarget - tilt) * 0.06;
    if (!dragging) {
      angle += (spinSpeed + fling) * dt;
      fling *= Math.exp(-dt * 2.2);
      if (Math.abs(fling) < 1e-3) fling = 0;
    }
    angle %= Math.PI * 2;
    root.rotation.y = angle;
    root.rotation.x = POSE_X + tilt * TILT;
    const p = ease(scroll);
    plinth.rotation.x = -52 * DEG * p;
    for (const c of crowns) {
      c.mesh.position.set(c.base.x * (1 + p), c.base.y + c.rise * p * 1.2, c.base.z * (1 + 1.6 * p));
    }
    return dragging || fling !== 0 || Math.abs(scrollTarget - scroll) > 1e-4 || Math.abs(tiltTarget - tilt) > 1e-4;
  };

  let visible = true;
  let pageVisible = !document.hidden;
  let raf = 0;
  let ready = false;
  let last = performance.now();
  const frame = () => {
    raf = 0;
    const now = performance.now();
    const moving = apply(Math.min((now - last) / 1000, 0.1));
    last = now;
    renderer.render(scene, camera);
    if (!ready) {
      ready = true;
      canvas.style.opacity = "1";
      options.onReady?.();
    }
    // Reduced motion: no idle spin, so frames are drawn only while dragging or settling.
    if (!reduce || moving) schedule();
  };
  function schedule() {
    if (raf || !visible || !pageVisible) return;
    last = Math.max(last, performance.now() - 100);
    raf = requestAnimationFrame(frame);
  }

  const io = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    schedule();
  });
  io.observe(el);
  const onVisibility = () => {
    pageVisible = !document.hidden;
    schedule();
  };
  document.addEventListener("visibilitychange", onVisibility);
  const ro = new ResizeObserver(() => {
    resize();
    schedule();
  });
  ro.observe(el);
  schedule();

  return () => {
    if (raf) cancelAnimationFrame(raf);
    io.disconnect();
    ro.disconnect();
    document.removeEventListener("visibilitychange", onVisibility);
    window.removeEventListener("scroll", onScroll);
    window.removeEventListener("pointerdown", onDown);
    window.removeEventListener("pointermove", onMove);
    window.removeEventListener("pointerup", onUp);
    window.removeEventListener("pointercancel", onUp);
    setCursor("");
    geometries.forEach((g) => g.dispose());
    materials.forEach((m) => m.dispose());
    envTarget.dispose();
    renderer.dispose();
    renderer.forceContextLoss();
    canvas.remove();
  };
}
