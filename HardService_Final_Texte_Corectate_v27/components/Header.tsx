'use client';
import {useEffect,useState} from 'react';
import Link from 'next/link';
import {ArrowUpRight, Menu, Phone, X, ChevronDown} from 'lucide-react';
import {SITE} from '@/lib/site';
import {serviceList} from '@/lib/serviceNames';
import {getUI} from '@/lib/ui';
import {homePath, pagePath, servicePath, type Locale} from '@/lib/i18n';
import LanguageSwitcher from '@/components/LanguageSwitcher';
import {getStudioText} from '@/lib/ui/studio';
import OfferLink from '@/components/OfferLink';
import {WhatsAppIcon, whatsappHref} from '@/components/WhatsApp';

export default function Header({locale='ro'}:{locale?:Locale}){
  const [menuOpen,setMenuOpen]=useState(false);
  const [servicesOpen,setServicesOpen]=useState(false);
  const t=getUI(locale);
  const services=serviceList(locale);
  const st=getStudioText(locale);
  const close=()=>{setMenuOpen(false);setServicesOpen(false)};
  const [top,setTop]=useState(68);
  useEffect(()=>{
    const root=document.documentElement;
    if(!menuOpen){root.classList.remove('hs-menu-lock');return;}
    const h=document.getElementById('site-header');const hh=h?Math.round(h.getBoundingClientRect().height):68;setTop(hh);root.style.setProperty('--hs-hh',hh+'px');
    root.classList.add('hs-menu-lock');
    const onKey=(e:KeyboardEvent)=>{if(e.key==='Escape')close()};window.addEventListener('keydown',onKey);
    return ()=>{root.classList.remove('hs-menu-lock');window.removeEventListener('keydown',onKey)};
  },[menuOpen]);
  return <>  <header className={`hs-header ${menuOpen?'is-menu-open':''}`} id="site-header">
    <div className="container hs-header-inner">
      <Link href={homePath(locale)} className="hs-wordmark" aria-label={t.header.homeAria} onClick={close}>
        <span>HARD <span>SERVICE</span></span><small>{t.header.tagline}</small>
      </Link>
      <nav id="hs-main-menu" className={`hs-nav ${menuOpen?'hs-nav-open':''} ${servicesOpen?'has-sub':''}`} style={{['--hs-menu-top' as string]:`${top}px`}} aria-label={t.header.navAria}>
        <Link href={homePath(locale)} onClick={close}>{t.header.home}</Link>
        <div className="hs-nav-drop">
          <button type="button" onClick={()=>setServicesOpen(!servicesOpen)} aria-expanded={servicesOpen} aria-controls="hs-services-menu">{t.header.services} <ChevronDown size={15}/></button>
          <div className={`hs-nav-menu ${servicesOpen?'is-open':''}`} id="hs-services-menu">
            {services.map(s=><Link key={s.slug} href={servicePath(locale,s.slug)} onClick={close}>{s.name}</Link>)}
          </div>
        </div>
        {locale==='ro'&&<Link href="/magazin-online-la-cheie/" onClick={close}>Exemplu magazin</Link>}
        <Link href={homePath(locale,'#proiecte')} onClick={close}>{t.header.projects}</Link>
        <Link href={homePath(locale,'#preturi')} onClick={close}>{t.header.pricing}</Link>
        <Link href={homePath(locale,'#mod-de-lucru')} onClick={close}>{t.header.process}</Link>
        <Link href={homePath(locale,'#faq')} onClick={close}>{t.header.faq}</Link>
        <div className="hs-nav-extra">
          <a href={SITE.phoneHref} className="hs-nav-pill"><Phone size={18}/>{t.common.phoneDisplay}</a>
          <a href={whatsappHref(t.dock.whatsappMessage)} target="_blank" rel="noopener" className="hs-nav-pill is-wa"><WhatsAppIcon size={18}/>WhatsApp</a>
        </div>
      </nav>
      <div className="hs-header-actions">
        <LanguageSwitcher locale={locale} label={t.header.languageAria}/>
        <a href={SITE.phoneHref} className="hs-header-call" aria-label={`${t.header.callAria} ${t.common.phoneDisplay}`}><Phone size={17}/><span>{t.common.phoneDisplay}</span></a>
        <OfferLink href={pagePath(locale,'contact','#formular')} className="st-btn st-btn-primary st-btn-sm" onClick={close}>{t.header.offer} <span className="st-arr" aria-hidden="true"><ArrowUpRight size={15}/></span></OfferLink>
      </div>
      <button type="button" className="hs-nav-toggle" aria-label={menuOpen?t.header.menuClose:t.header.menuOpen} aria-expanded={menuOpen} aria-controls="hs-main-menu" onClick={()=>setMenuOpen(!menuOpen)}>{menuOpen?<X size={23}/>:<Menu size={23}/>}</button>
    </div>
    <div className="container st-servbar-wrap"><nav className="st-servbar" aria-label={st.servicesBar}><span className="st-servbar-label"><i aria-hidden="true">//</i>{st.servicesBar}</span>{services.map(s=><Link key={s.slug} href={servicePath(locale,s.slug)}>{s.name}</Link>)}</nav></div>
  </header></>;
}
