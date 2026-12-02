'use client';
import {useState} from 'react';
import Link from 'next/link';
import {usePathname} from 'next/navigation';
import {ArrowUpRight, Menu, Phone, X, ChevronDown} from 'lucide-react';
import {SITE} from '@/lib/site';
import {serviceList} from '@/lib/serviceNames';
import {getUI} from '@/lib/ui';
import {LOCALES, LOCALE_META, homePath, pagePath, servicePath, switchLocalePath, type Locale} from '@/lib/i18n';

export default function Header({locale='ro'}:{locale?:Locale}){
  const [menuOpen,setMenuOpen]=useState(false);
  const [servicesOpen,setServicesOpen]=useState(false);
  const pathname=usePathname();
  const t=getUI(locale);
  const services=serviceList(locale);
  const close=()=>{setMenuOpen(false);setServicesOpen(false)};
  return <header className="hs-header" id="site-header">
    <div className="container hs-header-inner">
      <Link href={homePath(locale)} className="hs-wordmark" aria-label={t.header.homeAria} onClick={close}>
        <span>HARD <span>SERVICE</span></span><small>{t.header.tagline}</small>
      </Link>
      <nav id="hs-main-menu" className={`hs-nav ${menuOpen?'hs-nav-open':''}`} aria-label={t.header.navAria}>
        <Link href={homePath(locale)} onClick={close}>{t.header.home}</Link>
        <div className="hs-nav-drop">
          <button type="button" onClick={()=>setServicesOpen(!servicesOpen)} aria-expanded={servicesOpen} aria-controls="hs-services-menu">{t.header.services} <ChevronDown size={15}/></button>
          <div className={`hs-nav-menu ${servicesOpen?'is-open':''}`} id="hs-services-menu">
            {services.map(s=><Link key={s.slug} href={servicePath(locale,s.slug)} onClick={close}>{s.name}</Link>)}
          </div>
        </div>
        <Link href={homePath(locale,'#proiecte')} onClick={close}>{t.header.projects}</Link>
        <Link href={homePath(locale,'#preturi')} onClick={close}>{t.header.pricing}</Link>
        <Link href={homePath(locale,'#mod-de-lucru')} onClick={close}>{t.header.process}</Link>
        <Link href={homePath(locale,'#faq')} onClick={close}>{t.header.faq}</Link>
        <div className="hs-lang-switch hs-lang-switch-mobile" role="group" aria-label={t.header.languageAria}>
          {LOCALES.map(l=><a key={l} href={switchLocalePath(pathname,l)} hrefLang={l} lang={l} title={LOCALE_META[l].name} aria-current={l===locale?'true':undefined} className={l===locale?'is-active':undefined}>{LOCALE_META[l].label}</a>)}
        </div>
      </nav>
      <div className="hs-header-actions">
        <div className="hs-lang-switch hs-lang-switch-desktop" role="group" aria-label={t.header.languageAria}>
          {LOCALES.map(l=><a key={l} href={switchLocalePath(pathname,l)} hrefLang={l} lang={l} title={LOCALE_META[l].name} aria-current={l===locale?'true':undefined} className={l===locale?'is-active':undefined}>{LOCALE_META[l].label}</a>)}
        </div>
        <a href={SITE.phoneHref} className="hs-header-call" aria-label={`${t.header.callAria} ${t.common.phoneDisplay}`}><Phone size={17}/><span>{t.common.phoneDisplay}</span></a>
        <Link href={pagePath(locale,'contact')} className="hs-btn hs-btn-primary hs-btn-small" onClick={close}>{t.header.offer} <ArrowUpRight size={17}/></Link>
      </div>
      <button type="button" className="hs-nav-toggle" aria-label={menuOpen?t.header.menuClose:t.header.menuOpen} aria-expanded={menuOpen} aria-controls="hs-main-menu" onClick={()=>setMenuOpen(!menuOpen)}>{menuOpen?<X size={23}/>:<Menu size={23}/>}</button>
    </div>
  </header>;
}
