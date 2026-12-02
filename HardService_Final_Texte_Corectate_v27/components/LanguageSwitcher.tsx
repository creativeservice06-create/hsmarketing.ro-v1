'use client';
import {useEffect, useRef, useState} from 'react';
import {usePathname} from 'next/navigation';
import {Check, ChevronDown} from 'lucide-react';
import {LOCALES, LOCALE_META, switchLocalePath, type Locale} from '@/lib/i18n';

/** Steaguri desenate în SVG (emoji-urile cu steaguri nu apar pe Windows). */
export function Flag({locale, size = 22}: {locale: Locale; size?: number}) {
  const common = {width: size, height: Math.round(size * 2 / 3), className: 'hs-flag', 'aria-hidden': true} as const;
  if (locale === 'ro') return <svg {...common} viewBox="0 0 3 2"><rect width="1" height="2" fill="#002B7F"/><rect x="1" width="1" height="2" fill="#FCD116"/><rect x="2" width="1" height="2" fill="#CE1126"/></svg>;
  if (locale === 'it') return <svg {...common} viewBox="0 0 3 2"><rect width="1" height="2" fill="#009246"/><rect x="1" width="1" height="2" fill="#fff"/><rect x="2" width="1" height="2" fill="#CE2B37"/></svg>;
  if (locale === 'ru') return <svg {...common} viewBox="0 0 3 2"><rect width="3" height="2" fill="#fff"/><rect y=".667" width="3" height=".667" fill="#0039A6"/><rect y="1.333" width="3" height=".667" fill="#D52B1E"/></svg>;
  if (locale === 'es') return <svg {...common} viewBox="0 0 3 2"><rect width="3" height="2" fill="#AA151B"/><rect y=".5" width="3" height="1" fill="#F1BF00"/></svg>;
  return <svg {...common} viewBox="0 0 60 40" preserveAspectRatio="none">
    <clipPath id="hs-uk-clip"><path d="M0,0 v40 h60 v-40 z"/></clipPath>
    <clipPath id="hs-uk-diag"><path d="M30,20 h30 v20 z v20 h-30 z h-30 v-20 z v-20 h30 z"/></clipPath>
    <g clipPath="url(#hs-uk-clip)">
      <path d="M0,0 v40 h60 v-40 z" fill="#012169"/>
      <path d="M0,0 L60,40 M60,0 L0,40" stroke="#fff" strokeWidth="8"/>
      <path d="M0,0 L60,40 M60,0 L0,40" clipPath="url(#hs-uk-diag)" stroke="#C8102E" strokeWidth="5"/>
      <path d="M30,0 v40 M0,20 h60" stroke="#fff" strokeWidth="13"/>
      <path d="M30,0 v40 M0,20 h60" stroke="#C8102E" strokeWidth="8"/>
    </g>
  </svg>;
}

export default function LanguageSwitcher({locale, label}: {locale: Locale; label: string}) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onClick = (event: MouseEvent) => {
      if (ref.current && !ref.current.contains(event.target as Node)) setOpen(false);
    };
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') setOpen(false); };
    document.addEventListener('mousedown', onClick);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onClick);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return <div className={`hs-lang ${open ? 'is-open' : ''}`} ref={ref}>
    <button type="button" className="hs-lang-button" aria-haspopup="true" aria-expanded={open} aria-controls="hs-lang-menu" aria-label={`${label}: ${LOCALE_META[locale].name}`} onClick={() => setOpen(!open)}>
      <Flag locale={locale}/>
      <span className="hs-lang-code">{LOCALE_META[locale].label}</span>
      <ChevronDown size={15} className="hs-lang-chevron"/>
    </button>
    {open && <ul className="hs-lang-menu" id="hs-lang-menu" aria-label={label}>
      {LOCALES.map(l => <li key={l}>
        <a href={switchLocalePath(pathname, l)} hrefLang={l} lang={l} aria-current={l === locale ? 'true' : undefined} className={l === locale ? 'is-active' : undefined}>
          <Flag locale={l}/>
          <span>{LOCALE_META[l].name}</span>
          {l === locale && <Check size={16} className="hs-lang-check"/>}
        </a>
      </li>)}
    </ul>}
  </div>;
}
