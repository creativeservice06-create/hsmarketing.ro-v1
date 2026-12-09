'use client';
import {useEffect} from 'react';
import {usePathname} from 'next/navigation';

/**
 * Derulare:
 *  - link nou în site → pagina începe de sus;
 *  - Înapoi / Înainte în browser sau refresh → revii exact unde erai.
 * Plus apariția treptată a elementelor .st-reveal.
 */
const KEY = 'hs-scroll-v1';
let lastPop = 0;
let popMap: Record<string, number> | null = null;
let firstRun = true;

function readMap(): Record<string, number> {
  try { return JSON.parse(sessionStorage.getItem(KEY) || '{}'); } catch { return {}; }
}
function save(path: string) {
  try { const m = readMap(); m[path] = Math.round(window.scrollY); sessionStorage.setItem(KEY, JSON.stringify(m)); } catch { /* stocare indisponibilă */ }
}
function jump(y: number) {
  const root = document.documentElement, prev = root.style.scrollBehavior;
  root.style.scrollBehavior = 'auto'; window.scrollTo(0, y); root.style.scrollBehavior = prev;
}
/** Repetă derularea câteva sute de ms (Next.js și imaginile pot muta pagina), până mișcă utilizatorul. */
function hold(y: number) {
  let moved = false;
  const stop = () => { moved = true; };
  const opts = {passive: true, once: true} as const;
  window.addEventListener('wheel', stop, opts);
  window.addEventListener('touchstart', stop, opts);
  window.addEventListener('keydown', stop, {once: true});
  const go = () => { if (!moved && Math.abs(window.scrollY - y) > 2) jump(y); };
  go(); requestAnimationFrame(go);
  [80, 200, 400, 700, 1100].forEach(ms => window.setTimeout(go, ms));
  window.setTimeout(() => { window.removeEventListener('wheel', stop); window.removeEventListener('touchstart', stop); window.removeEventListener('keydown', stop); }, 1300);
}

export default function SiteEffects() {
  const path = usePathname();

  // o singură dată: preluăm noi controlul derulării și salvăm poziția continuu
  useEffect(() => {
    try { history.scrollRestoration = 'manual'; } catch { /* vechi */ }
    const onPop = () => { lastPop = Date.now(); popMap = readMap(); };
    let t = 0;
    const onScroll = () => { window.clearTimeout(t); t = window.setTimeout(() => save(window.location.pathname), 120); };
    const onHide = () => save(window.location.pathname);
    window.addEventListener('popstate', onPop);
    window.addEventListener('scroll', onScroll, {passive: true});
    window.addEventListener('pagehide', onHide);
    return () => { window.removeEventListener('popstate', onPop); window.removeEventListener('scroll', onScroll); window.removeEventListener('pagehide', onHide); };
  }, []);

  useEffect(() => {
    const saved = (popMap && Date.now() - lastPop < 1500 ? popMap : readMap())[path];
    popMap = null;
    let restore = false;
    if (firstRun) {
      firstRun = false;
      const nav = performance.getEntriesByType?.('navigation')[0] as PerformanceNavigationTiming | undefined;
      restore = !!nav && (nav.type === 'reload' || nav.type === 'back_forward');
    } else {
      restore = Date.now() - lastPop < 1500;
    }
    if (restore && typeof saved === 'number') hold(saved);
    else if (!window.location.hash) hold(0);
    else { const el = document.getElementById(decodeURIComponent(window.location.hash.slice(1))); if (el) window.setTimeout(() => el.scrollIntoView(), 60); }

    document.documentElement.classList.add('st-js');
    const els = Array.from(document.querySelectorAll('.st-reveal:not(.is-in)'));
    if (!('IntersectionObserver' in window)) { els.forEach(e => e.classList.add('is-in')); return; }
    // întârziere mică doar între elementele care apar în același moment, nu după poziția din listă
    const io = new IntersectionObserver(entries => {
      let k = 0;
      entries.forEach(en => { if (!en.isIntersecting) return; const el = en.target as HTMLElement; el.style.transitionDelay = `${Math.min(k++, 4) * 45}ms`; el.classList.add('is-in'); io.unobserve(el); });
    }, {rootMargin: '0px 0px 4% 0px'});
    els.forEach(e => io.observe(e));
    return () => io.disconnect();
  }, [path]);
  return null;
}
