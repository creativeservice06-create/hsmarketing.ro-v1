'use client';
import {useEffect} from 'react';
import {usePathname} from 'next/navigation';

/** La schimbarea paginii: sus, fără animație. Plus apariția treptată a elementelor .st-reveal. */
export default function SiteEffects() {
  const path = usePathname();
  useEffect(() => {
    if (!window.location.hash) {
      const root = document.documentElement, prev = root.style.scrollBehavior;
      const top = () => { root.style.scrollBehavior = 'auto'; window.scrollTo(0, 0); root.style.scrollBehavior = prev; };
      // Next.js mai derulează o dată spre conținut (lin, din cauza scroll-behavior); îl suprascriem.
      let userMoved = false;
      const stop = () => { userMoved = true; };
      window.addEventListener('wheel', stop, {passive: true, once: true});
      window.addEventListener('touchstart', stop, {passive: true, once: true});
      const safeTop = () => { if (!userMoved) top(); };
      top(); requestAnimationFrame(safeTop);
      [80, 200, 400, 700].forEach(ms => window.setTimeout(safeTop, ms));
      window.setTimeout(() => { window.removeEventListener('wheel', stop); window.removeEventListener('touchstart', stop); }, 800);
    }
    document.documentElement.classList.add('st-js');
    const els = Array.from(document.querySelectorAll('.st-reveal:not(.is-in)'));
    if (!('IntersectionObserver' in window)) { els.forEach(e => e.classList.add('is-in')); return; }
    const io = new IntersectionObserver(entries => entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } }), {rootMargin: '0px 0px -8% 0px'});
    els.forEach(e => io.observe(e));
    return () => io.disconnect();
  }, [path]);
  return null;
}
