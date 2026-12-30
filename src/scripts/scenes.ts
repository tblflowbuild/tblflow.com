/**
 * Plays the product scenes of the home journey.
 *
 * Without this script (or with reduced motion) every scene shows its finished
 * state, which is the markup as written. With it:
 * - each scene is "armed" (reset to its first frame) and plays once when it
 *   scrolls into view; CSS owns the choreography through `[data-play]`;
 * - `[data-replay]` replays a scene, `[data-count-to]` counts a figure up
 *   inside `data-count-template` (e.g. `# € / mois`),
 *   `[data-tab]` switches a view, `[data-approve]` approves a draft.
 */
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const scenes = Array.from(document.querySelectorAll<HTMLElement>('[data-scene]'));

const COUNT_MS = 900;

function countUp(el: HTMLElement): void {
  const target = Number(el.dataset.countTo);
  const delay = Number(el.dataset.countDelay ?? 0);
  const format = new Intl.NumberFormat(document.documentElement.lang || undefined, {
    maximumFractionDigits: 0,
  });
  // The finished text is in the markup; `#` in the template marks the figure.
  const template = el.dataset.countTemplate ?? '#';
  const render = (value: number) => {
    el.textContent = template.replace('#', format.format(value));
  };
  render(0);
  window.setTimeout(() => {
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / COUNT_MS);
      const eased = 1 - Math.pow(1 - t, 3);
      render(Math.round(target * eased));
      if (t < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, delay);
}

const PLAY_TIMEOUT_MS = 9000;

/** Starts the choreography; resolves when the scene has settled on its final frame. */
async function play(scene: HTMLElement): Promise<void> {
  scene.removeAttribute('data-play');
  scene.removeAttribute('data-approved');
  // Reading layout restarts the CSS animations on the next attribute change.
  void scene.offsetWidth;
  scene.setAttribute('data-play', '');
  if (reduced) return;
  const counters = Array.from(scene.querySelectorAll<HTMLElement>('[data-count-to]'));
  counters.forEach(countUp);
  const countMs = Math.max(0, ...counters.map((el) => Number(el.dataset.countDelay ?? 0) + COUNT_MS));
  // Looping animations (the spinner) never finish: only finite ones count.
  const finite = scene
    .getAnimations({ subtree: true })
    .filter((animation) => Number.isFinite(animation.effect?.getComputedTiming().endTime ?? Infinity))
    .map((animation) => animation.finished.catch(() => undefined));
  const settled = Promise.all([...finite, new Promise((done) => window.setTimeout(done, countMs))]);
  const timeout = new Promise((done) => window.setTimeout(done, PLAY_TIMEOUT_MS));
  await Promise.race([settled, timeout]);
}

/**
 * One scene animates at a time. A scene that enters the screen while another
 * plays waits its turn; if it has left the screen by then, it simply shows its
 * finished frame. "Replay" goes through the same queue.
 */
const queue: Array<{ scene: HTMLElement; replay: boolean }> = [];
const onScreen = new Set<HTMLElement>();
const seen = new WeakSet<HTMLElement>();
let active: HTMLElement | null = null;

function settle(scene: HTMLElement): void {
  scene.removeAttribute('data-armed');
  scene.removeAttribute('data-play');
}

function next(): void {
  if (active) return;
  const item = queue.shift();
  if (!item) return;
  const { scene, replay } = item;
  if (!replay && !onScreen.has(scene)) {
    settle(scene);
    next();
    return;
  }
  active = scene;
  scene.setAttribute('data-playing', '');
  void play(scene).then(() => {
    scene.removeAttribute('data-playing');
    active = null;
    next();
  });
}

function enqueue(scene: HTMLElement, replay: boolean): void {
  if (scene === active || queue.some((item) => item.scene === scene)) return;
  scene.setAttribute('data-armed', '');
  queue.push({ scene, replay });
  next();
}

for (const scene of scenes) {
  const replayButton = scene.querySelector<HTMLElement>('[data-replay]');
  if (reduced) {
    // Nothing to replay: the finished frame is already on screen.
    replayButton?.remove();
  } else {
    replayButton?.addEventListener('click', () => enqueue(scene, true));
  }

  scene.querySelectorAll<HTMLButtonElement>('[data-tab]').forEach((tab) => {
    tab.addEventListener('click', () => {
      scene.dataset.view = tab.dataset.tab;
      scene.querySelectorAll<HTMLButtonElement>('[data-tab]').forEach((other) => {
        other.setAttribute('aria-pressed', String(other === tab));
      });
    });
  });

  scene.querySelector('[data-approve]')?.addEventListener('click', () => {
    scene.setAttribute('data-approved', '');
  });
}

if (!reduced && 'IntersectionObserver' in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        const scene = entry.target as HTMLElement;
        if (!entry.isIntersecting) {
          onScreen.delete(scene);
          continue;
        }
        onScreen.add(scene);
        if (seen.has(scene)) continue;
        seen.add(scene);
        enqueue(scene, false);
      }
    },
    { threshold: 0.35 }
  );
  for (const scene of scenes) {
    scene.setAttribute('data-armed', '');
    observer.observe(scene);
  }
}

/**
 * Home journey steps: each step's text rises and its thread is drawn the first
 * time it scrolls into view. Without the script the text is simply there.
 */
const reveals = document.querySelectorAll<HTMLElement>('[data-reveal]');
if (reveals.length && !reduced && 'IntersectionObserver' in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        observer.unobserve(entry.target);
        entry.target.setAttribute('data-revealed', '');
      }
    },
    { rootMargin: '0px 0px -15% 0px' }
  );
  for (const el of reveals) {
    el.setAttribute('data-reveal-armed', '');
    observer.observe(el);
  }
}
