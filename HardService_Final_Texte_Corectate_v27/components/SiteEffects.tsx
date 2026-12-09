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
      top(); requestAnimationFrame(top); window.setTimeout(top, 60);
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
