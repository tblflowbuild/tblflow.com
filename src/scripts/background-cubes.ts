/**
 * Fixed isometric 3D background of the home page (Three.js, only the classes
 * below are imported so the bundler keeps the chunk small). It reuses the
 * cubes of the hero's mark, reacts to the pointer and to the scroll, and
 * degrades to the existing CSS cubes when WebGL is not available.
 */
import {
  AmbientLight,
  BoxGeometry,
  Color,
  DirectionalLight,
  Group,
  MathUtils,
  Mesh,
  MeshLambertMaterial,
  OrthographicCamera,
  Scene,
  Vector3,
  WebGLRenderer,
} from 'three';

const FRUSTUM_HEIGHT = 11;
const MAX_PIXEL_RATIO = 2;
const FOLLOW = 0.07;
const POINTER_FOLLOW = 0.05;
/** The hero group sits in the empty left margin, no longer behind text. */
const HERO_OPACITY = 0.95;
/** Same breakpoint as the hero layout (`lg:ml-[25%]` in Hero.astro): the margin exists only from here. */
const MARGIN_QUERY = '(min-width: 1024px)';
/** Narrowest margin (px) that still holds the group without touching the text. */
const MIN_MARGIN_PX = 200;
/** Half the width of the group on screen, in world units at scale 1. */
const GROUP_HALF_EXTENT = 6.4;
const HERO_SCALE = 0.82;
const COLORS = [0x6366f1, 0x7c3aed, 0x0ea5e9, 0x06b6d4, 0x4f46e5];
/** x, y, z, size */
const CUBES: ReadonlyArray<readonly [number, number, number, number]> = [
  [0, 0, 0, 2.6],
  [-3.4, -0.9, 1.6, 2.1],
  [2.9, -1.2, 2.2, 1.9],
  [-1.2, -1.3, -3.2, 2.2],
  [3.6, -0.6, -2.6, 1.7],
  [0.6, 2.9, 1.2, 1.4],
  [-4.4, 1.6, -1.4, 1.2],
  [1.6, -2.3, 4.2, 1.1],
];

const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const smooth = (x: number) => x * x * (3 - 2 * x);

function start(canvas: HTMLCanvasElement): void {
  let renderer: WebGLRenderer;
  try {
    renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'low-power' });
  } catch {
    document.documentElement.classList.add('no-webgl');
    return;
  }
  renderer.setClearColor(0x000000, 0);
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const scene = new Scene();
  const camera = new OrthographicCamera(-1, 1, 1, -1, -50, 100);
  camera.position.set(10, 10, 10);
  camera.lookAt(0, 0, 0);

  scene.add(new AmbientLight(0xffffff, 0.62));
  const key = new DirectionalLight(0xffffff, 1.35);
  key.position.set(4, 10, 6);
  const fill = new DirectionalLight(0xa5b4fc, 0.35);
  fill.position.set(-8, 3, -5);
  scene.add(key, fill);

  const group = new Group();
  scene.add(group);
  const cubes = CUBES.map(([x, y, z, size], i) => {
    const mesh = new Mesh(
      new BoxGeometry(size, size, size),
      new MeshLambertMaterial({ color: new Color(COLORS[i % COLORS.length]), transparent: true }),
    );
    group.add(mesh);
    return { mesh, home: new Vector3(x, y, z), phase: i * 1.7 };
  });

  // Screen-aligned axes of the isometric view, to move the group right/up on screen.
  const right = new Vector3(1, 0, -1).normalize();
  const up = new Vector3(-1, 2, -1).normalize();
  const state = { ox: 0, oy: 0, rot: 0, spread: 0, scale: 1, opacity: 1, px: 0, py: 0 };
  const pointer = { x: 0, y: 0 };
  let first = true;
  /** Width in px of the empty band left of the hero title (0 when unknown). */
  let heroMargin = 0;

  function resize(): void {
    const w = innerWidth;
    const h = innerHeight;
    renderer.setPixelRatio(Math.min(devicePixelRatio || 1, MAX_PIXEL_RATIO));
    renderer.setSize(w, h, false);
    const aspect = w / h;
    camera.left = (-FRUSTUM_HEIGHT * aspect) / 2;
    camera.right = (FRUSTUM_HEIGHT * aspect) / 2;
    camera.top = FRUSTUM_HEIGHT / 2;
    camera.bottom = -FRUSTUM_HEIGHT / 2;
    camera.updateProjectionMatrix();
    const title = document.querySelector('.intro-dark h1');
    heroMargin = title ? Math.max(0, title.getBoundingClientRect().left) : 0;
  }

  /** Where the group wants to be for the current scroll position. */
  function targets() {
    const h = innerHeight;
    const total = Math.max(1, document.documentElement.scrollHeight - h);
    const progress = MathUtils.clamp(scrollY / total, 0, 1);
    const hero = smooth(MathUtils.clamp(scrollY / (h * 0.9), 0, 1));
    const narrow = !matchMedia(MARGIN_QUERY).matches || heroMargin < MIN_MARGIN_PX;
    // Hero: centre the group in the left margin and shrink it to fit inside.
    const pxPerUnit = h / FRUSTUM_HEIGHT;
    const heroX = (heroMargin / 2 - innerWidth / 2) / pxPerUnit;
    const heroScale = Math.min(HERO_SCALE, (heroMargin * 0.46) / (pxPerUnit * GROUP_HALF_EXTENT));
    const side = Math.sin(progress * Math.PI * 5); // alternates left/right edge
    return {
      ox: narrow ? 0 : lerp(heroX, side * 5.2, hero),
      oy: narrow ? lerp(3.6, 4.2, hero) : lerp(-0.2, 0.4, hero),
      rot: progress * Math.PI * 2.5,
      spread: lerp(0, 0.55, hero) + Math.abs(Math.sin(progress * Math.PI * 7)) * 0.25,
      scale: narrow ? 0.4 : lerp(heroScale, 0.68, hero),
      opacity: narrow ? lerp(0.3, 0.14, hero) : lerp(HERO_OPACITY, 0.5, hero),
    };
  }

  function draw(ms: number, snap: boolean): void {
    const g = targets();
    const k = snap || first || reduceMotion ? 1 : FOLLOW;
    first = false;
    for (const name of ['ox', 'oy', 'rot', 'spread', 'scale', 'opacity'] as const) {
      state[name] = lerp(state[name], g[name], k);
    }
    state.px = lerp(state.px, reduceMotion ? 0 : pointer.x, POINTER_FOLLOW);
    state.py = lerp(state.py, reduceMotion ? 0 : pointer.y, POINTER_FOLLOW);

    group.position.copy(right).multiplyScalar(state.ox).addScaledVector(up, state.oy);
    group.rotation.y = state.rot + state.px * 0.18;
    group.rotation.x = state.py * 0.06;
    group.scale.setScalar(state.scale);

    const t = reduceMotion ? 0 : ms / 1000;
    for (const { mesh, home, phase } of cubes) {
      mesh.position.set(
        home.x * (1 + state.spread),
        home.y * (1 + state.spread * 0.4) + Math.sin(t * 0.8 + phase) * 0.28,
        home.z * (1 + state.spread),
      );
      mesh.rotation.y = Math.sin(t * 0.3 + phase) * 0.12;
      mesh.material.opacity = state.opacity;
    }
    renderer.render(scene, camera);
  }

  resize();
  addEventListener('resize', () => {
    resize();
    draw(performance.now(), true);
  });

  if (reduceMotion) {
    draw(0, true);
    addEventListener('scroll', () => draw(0, true), { passive: true });
  } else {
    addEventListener(
      'pointermove',
      (e) => {
        pointer.x = (e.clientX / innerWidth) * 2 - 1;
        pointer.y = (e.clientY / innerHeight) * 2 - 1;
      },
      { passive: true },
    );
    let raf = 0;
    const loop = (ms: number) => {
      draw(ms, false);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    document.addEventListener('visibilitychange', () => {
      cancelAnimationFrame(raf);
      if (!document.hidden) raf = requestAnimationFrame(loop);
    });
  }
  document.documentElement.classList.add('webgl');
}

const canvas = document.getElementById('scene');
if (canvas instanceof HTMLCanvasElement) start(canvas);
