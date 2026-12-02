'use client';
import {useEffect,useState} from 'react';
import Link from 'next/link';
import {usePathname} from 'next/navigation';
import {ArrowUpRight,PhoneCall} from 'lucide-react';
import {SITE} from '@/lib/site';
import {getUI} from '@/lib/ui';
import {localeFromPath,pagePath} from '@/lib/i18n';

/** Appears after users begin scrolling, only on mobile viewport sizes. */
export default function MobileActionDock(){
  const [visible,setVisible]=useState(false);
  const locale=localeFromPath(usePathname());
  const t=getUI(locale);
  useEffect(()=>{
    const update=()=>setVisible(window.scrollY>170);
    update();
    window.addEventListener('scroll',update,{passive:true});
    return ()=>window.removeEventListener('scroll',update);
  },[]);
  return <div className={`hs24-mobile-actions ${visible?'is-visible':''}`} aria-label={t.dock.aria} aria-hidden={!visible}>
    <a href={SITE.phoneHref} className="hs24-dock-call" tabIndex={visible?0:-1}><PhoneCall size={20}/> {t.dock.call} {t.common.phoneDisplay}</a>
    <Link href={pagePath(locale,'contact','#formular')} className="hs24-dock-offer" tabIndex={visible?0:-1}>{t.dock.offer} <ArrowUpRight size={20}/></Link>
  </div>;
}
