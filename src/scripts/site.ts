/* KeTu Playhouse: menu, game select, options, sounds and achievements. */
import { place } from '../lib/carousel';

type Prefs = { theme: '' | 'light' | 'dark'; snd: boolean; calm: boolean };
type Achievement = 'all' | 'over';

const $ = <T extends Element = HTMLElement>(s: string) => document.querySelector<T>(s);
const $$ = <T extends Element = HTMLElement>(s: string) => [...document.querySelectorAll<T>(s)];
const root = document.documentElement;

const store = {
  get<T>(k: string, d: T): T {
    try { return JSON.parse(localStorage.getItem('ketu-' + k) ?? 'null') ?? d; } catch { return d; }
  },
  set(k: string, v: unknown) {
    try { localStorage.setItem('ketu-' + k, JSON.stringify(v)); } catch { /* private mode */ }
  },
};

let prefs: Prefs = { theme: '', snd: true, calm: false, ...store.get<Partial<Prefs>>('prefs', {}) };
const reduced = () => prefs.calm || matchMedia('(prefers-reduced-motion: reduce)').matches;

function apply() {
  if (prefs.theme) root.dataset.theme = prefs.theme; else delete root.dataset.theme;
  root.classList.toggle('calm', prefs.calm);
}

/* ---------- sounds: soft modern UI clicks, synthesized, on unless turned off in Options ---------- */
let ac: AudioContext | null = null;
function ctx(): AudioContext | null {
  if (!prefs.snd) return null;
  try {
    const AC = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AC) return null;
    ac = ac || new AC();
    if (ac.state === 'suspended') ac.resume();
    return ac;
  } catch { return null; }
}
function tone(c: AudioContext, t: number, f1: number, f2: number, dur: number, vol: number, type: OscillatorType = 'sine') {
  const o = c.createOscillator(), g = c.createGain();
  o.type = type;
  o.frequency.setValueAtTime(f1, t);
  o.frequency.exponentialRampToValueAtTime(f2, t + dur * 0.6);
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(vol, t + 0.005);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(c.destination);
  o.start(t); o.stop(t + dur + 0.02);
}
function tick() {
  const c = ctx(); if (!c) return;
  const t = c.currentTime, src = c.createBufferSource();
  const b = c.createBuffer(1, Math.floor(c.sampleRate * 0.015), c.sampleRate), d = b.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length) ** 3;
  src.buffer = b;
  const fl = c.createBiquadFilter(); fl.type = 'bandpass'; fl.frequency.value = 3200; fl.Q.value = 1.2;
  const g = c.createGain(); g.gain.value = 0.12;
  src.connect(fl).connect(g).connect(c.destination);
  src.start(t);
}
function pop() { const c = ctx(); if (!c) return; const t = c.currentTime; tone(c, t, 420, 780, 0.09, 0.09); tone(c, t, 840, 1560, 0.06, 0.025, 'triangle'); }
function chime() { const c = ctx(); if (!c) return; const t = c.currentTime; tone(c, t, 880, 880, 0.25, 0.06); tone(c, t + 0.08, 1320, 1320, 0.35, 0.05); }

/* ---------- achievements ---------- */
const got = new Set<Achievement>(store.get<Achievement[]>('logros', []));
const toast = $('#toast');
let toastTimer = 0;
function showToast(k: Achievement) {
  if (!toast) return;
  const label = $('#toastT');
  if (label) label.textContent = toast.dataset[k] ?? '';
  toast.classList.add('show');
  chime();
  clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove('show'), 3200);
}
function unlock(k: Achievement, later = false) {
  if (got.has(k)) return;
  got.add(k);
  store.set('logros', [...got]);
  if (later) store.set('toast', k); else showToast(k);
}
const pending = store.get<Achievement | null>('toast', null);
if (pending && toast) { store.set('toast', null); setTimeout(() => showToast(pending), 600); }

/* ---------- smooth, quick scroll for in-page links ---------- */
let anim = 0;
function scrollToEl(el: Element) {
  cancelAnimationFrame(anim);
  // On tablets and phones the menu row stays stuck to the top: stop just below it.
  const side = $('.side');
  const bar = side && matchMedia('(max-width: 860px), (max-height: 499px)').matches ? side.offsetHeight + (parseFloat(getComputedStyle(side).top) || 0) : 0;
  const y0 = scrollY, y1 = Math.max(0, el.getBoundingClientRect().top + scrollY - bar), dy = y1 - y0;
  if (reduced() || Math.abs(dy) < 2) { scrollTo(0, y1); return; }
  const dur = Math.min(520, 260 + Math.abs(dy) * 0.12), t0 = performance.now();
  const step = (now: number) => {
    const p = Math.min(1, (now - t0) / dur), e = 1 - (1 - p) ** 4;
    scrollTo(0, y0 + dy * e);
    if (p < 1) anim = requestAnimationFrame(step);
  };
  anim = requestAnimationFrame(step);
}
$$<HTMLAnchorElement>('a[data-go]').forEach((a) => a.addEventListener('click', (e) => {
  const href = a.getAttribute('href') ?? '';
  if (!href.startsWith('#')) return;
  const el = document.getElementById(href.slice(1));
  if (!el) return;
  e.preventDefault();
  history.replaceState(null, '', href);
  scrollToEl(el);
  pop();
}));

/* ---------- menu cursor and scroll spy ---------- */
const cursor = $<SVGElement>('#cursor');
const items = $$('#menu a');
const links = $$<HTMLAnchorElement>('#menu a');
function point(el?: HTMLElement) {
  if (cursor && el) cursor.style.transform = `translateY(${el.offsetTop + el.offsetHeight / 2 - 13}px)`;
}
const here = () => $('#menu a[aria-current=true]') ?? items[0];
items.forEach((el, i) => {
  el.addEventListener('mouseenter', () => { point(el); tick(); });
  el.addEventListener('focus', () => point(el));
  el.addEventListener('keydown', (e) => {
    const d = e.key === 'ArrowDown' ? 1 : e.key === 'ArrowUp' ? -1 : 0;
    if (d) { e.preventDefault(); items[(i + d + items.length) % items.length].focus(); tick(); }
  });
});
$('#menu')?.addEventListener('mouseleave', () => point(here()));
const sectionIds = links.map((a) => a.getAttribute('href') ?? '').filter((h) => h.startsWith('#')).map((h) => h.slice(1));
const watched = sectionIds.map((id) => document.getElementById(id)).filter((el): el is HTMLElement => !!el);
if (watched.length && 'IntersectionObserver' in window) {
  // The last section may be too short to reach the reading line: at the end of the page, it is the current one.
  const last = watched[watched.length - 1].id;
  const atEnd = () => innerHeight + scrollY >= document.documentElement.scrollHeight - 4;
  const mark = (id: string) => links.forEach((a) => a.setAttribute('aria-current', String(a.getAttribute('href') === '#' + id)));
  const spy = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      mark(atEnd() ? last : e.target.id);
      // Narrow phones: the menu is a strip that scrolls sideways; keep the current section in view.
      const cur = here(), strip = $('#menu');
      if (strip && cur && strip.scrollWidth > strip.clientWidth) {
        strip.scrollTo({ left: cur.offsetLeft - 12, behavior: reduced() ? 'auto' : 'smooth' });
      }
      if (!$('#menu:hover')) point(here());
    });
  }, { rootMargin: '-35% 0px -60% 0px' });
  watched.forEach((el) => spy.observe(el));
  addEventListener('scroll', () => { if (atEnd()) { mark(last); if (!$('#menu:hover')) point(here()); } }, { passive: true });
}
point(here());
addEventListener('resize', () => point(here()));
document.fonts?.ready.then(() => point(here()));

/* ---------- game select (coverflow) ---------- */
const flow = $('#flow');
const stage = $('#games');
if (flow && stage) {
  const cards = $$('.gc');
  const stars = $$<HTMLButtonElement>('#stars button');
  const panes = $$('.stack > *');
  const n = cards.length;
  let i0 = 0;
  const seen = new Set<number>([0]);

  const layout = () => cards.forEach((c, j) => {
    const { selected, vars } = place(j, i0, n);
    Object.entries(vars).forEach(([k, v]) => c.style.setProperty(k, String(v)));
    c.classList.toggle('on', selected);
    c.setAttribute('aria-hidden', String(!selected));
  });

  const show = (i: number, quiet = false) => {
    i0 = ((i % n) + n) % n;
    layout();
    const c = cards[i0];
    stage.style.setProperty('--g', c.dataset.g ?? '');
    panes.forEach((el) => {
      const on = el.parentElement?.children[i0] === el;
      el.classList.toggle('cur', on);
      el.inert = !on;
    });
    stars.forEach((b, j) => b.setAttribute('aria-current', String(j === i0)));
    if (!quiet) {
      c.classList.remove('flash');
      void c.offsetWidth;
      c.classList.add('flash');
      pop();
    }
    seen.add(i0);
    if (seen.size === n) unlock('all');
    // remember the game for this tab: a reload, or Android restoring a closed tab, keeps it
    try { sessionStorage.setItem('ketu-game', String(i0)); } catch { /* private mode */ }
  };

  let dragged = false; // a drag ends with a click on the card under the mouse: that click must not pick a game
  cards.forEach((c, j) => c.addEventListener('click', () => { if (!dragged && j !== i0) show(j); }));
  $('#prev')?.addEventListener('click', () => show(i0 - 1));
  $('#next')?.addEventListener('click', () => show(i0 + 1));
  stars.forEach((b, j) => { b.addEventListener('click', () => show(j)); b.addEventListener('mouseenter', tick); });
  // Left and right work from anywhere on the page while the game select is on screen.
  document.addEventListener('keydown', (e) => {
    if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
    if ((e.target as Element).closest?.('dialog, input, select, textarea') || flow.getBoundingClientRect().bottom < 0) return;
    if (e.key === 'ArrowRight') { e.preventDefault(); show(i0 + 1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); show(i0 - 1); }
  });
  let px: number | null = null, py = 0;
  flow.addEventListener('pointerdown', (e) => { dragged = false; if ((e.target as Element).closest('button')) return; px = e.clientX; py = e.clientY; });
  flow.addEventListener('pointerup', (e) => {
    if (px === null) return;
    const dx = e.clientX - px, dy = e.clientY - py;
    px = null;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) { dragged = true; show(i0 + (dx < 0 ? 1 : -1)); }
  });
  flow.addEventListener('pointercancel', () => { px = null; });
  let saved = 0;
  try { saved = Number(sessionStorage.getItem('ketu-game')) || 0; } catch { /* private mode */ }
  show(Number.isInteger(saved) && saved >= 0 && saved < n ? saved : 0, true);
}

/* ---------- trailers ---------- */
/* The YouTube player is created only when the dialog opens and removed when it closes,
   so the page loads nothing from YouTube until someone asks for the trailer. */
$$<HTMLAnchorElement>('a[data-trailer]').forEach((b) => {
  const dlg = document.getElementById(`trailer-${b.dataset.trailer}`) as HTMLDialogElement | null;
  const box = dlg?.querySelector<HTMLElement>('.yt');
  if (!dlg || !box || typeof dlg.showModal !== 'function') return; // no dialog support: the link opens YouTube
  b.addEventListener('click', (e) => {
    e.preventDefault();
    const f = document.createElement('iframe');
    f.src = `https://www.youtube-nocookie.com/embed/${box.dataset.yt}?autoplay=1&rel=0&playsinline=1`;
    f.title = box.dataset.title ?? 'Trailer';
    f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    f.allowFullscreen = true;
    f.referrerPolicy = 'strict-origin-when-cross-origin';
    box.replaceChildren(f);
    dlg.showModal();
    pop();
  });
  dlg.addEventListener('close', () => box.replaceChildren());
  dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });
});

/* ---------- options ---------- */
const opts = $<HTMLDialogElement>('#opts');
const form = opts?.querySelector('form');
if (opts && form && typeof opts.showModal === 'function') {
  const field = (name: string) => form.elements.namedItem(name);
  const fill = () => {
    const theme = field('theme') as RadioNodeList | null;
    if (theme) theme.value = prefs.theme;
    (field('snd') as HTMLInputElement).checked = prefs.snd;
    (field('calm') as HTMLInputElement).checked = prefs.calm;
  };
  $('#openOpts')?.addEventListener('click', () => { fill(); opts.showModal(); pop(); });
  form.addEventListener('change', () => {
    const theme = ((field('theme') as RadioNodeList).value || '') as Prefs['theme'];
    prefs = { theme, snd: (field('snd') as HTMLInputElement).checked, calm: (field('calm') as HTMLInputElement).checked };
    store.set('prefs', prefs);
    apply();
    tick();
  });
  opts.addEventListener('click', (e) => { if (e.target === opts) opts.close(); });
} else {
  $('#openOpts')?.setAttribute('hidden', '');
}

/* ---------- language: suggest the other version once, never redirect (the <head> script decides whether to show it) ---------- */
$$('[data-lang-link]').forEach((a) => a.addEventListener('click', () => store.set('langbar', 'off')));
$('#langbarX')?.addEventListener('click', () => { root.classList.remove('other-lang'); store.set('langbar', 'off'); });

/* ---------- 404: game over with a countdown ---------- */
// Only the 404 page has #game-over. Never select by [data-over]: the achievement toast on every page carries that attribute.
const over = $('#game-over');
if (over) {
  const cont = over.querySelector<HTMLAnchorElement>('a.btn');
  const count = over.querySelector('.count');
  const ask = over.querySelector<HTMLElement>('.ask');
  cont?.focus();
  cont?.addEventListener('click', () => unlock('over', true));
  // Like an arcade continue screen: count down, then offer to start again. It never leaves on its own.
  let k = 10;
  if (count) count.textContent = String(k);
  const timer = setInterval(() => {
    k--;
    if (count) count.textContent = String(k);
    if (k > 0) return;
    clearInterval(timer);
    if (ask) ask.hidden = true;
    if (cont) cont.textContent = cont.dataset.again ?? '';
  }, 1000);
}

apply();
