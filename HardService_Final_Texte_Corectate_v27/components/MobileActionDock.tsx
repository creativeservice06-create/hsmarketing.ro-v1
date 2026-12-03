'use client';
import {useEffect,useState} from 'react';
import Link from 'next/link';
import {usePathname} from 'next/navigation';
import {FileText,Phone} from 'lucide-react';
import {SITE} from '@/lib/site';
import {getUI} from '@/lib/ui';
import {localeFromPath,pagePath} from '@/lib/i18n';
import {WhatsAppIcon,whatsappHref} from '@/components/WhatsApp';

/** Bara de jos pe mobil (Sună · WhatsApp · Ofertă) + butonul WhatsApp plutitor pe calculator. */
export default function MobileActionDock(){
  const [visible,setVisible]=useState(false);
  const locale=localeFromPath(usePathname());
  const t=getUI(locale);
  const wa=whatsappHref(t.dock.whatsappMessage);
  useEffect(()=>{
    const update=()=>setVisible(window.scrollY>170);
    update();
    window.addEventListener('scroll',update,{passive:true});
    return ()=>window.removeEventListener('scroll',update);
  },[]);
  return <>
    <nav className={`hs-dock ${visible?'is-visible':''}`} aria-label={t.dock.aria} aria-hidden={!visible}>
      <a href={SITE.phoneHref} className="hs-dock-item" tabIndex={visible?0:-1} aria-label={`${t.dock.call} ${t.common.phoneDisplay}`}><span className="hs-dock-icon"><Phone size={20}/></span><span>{t.dock.callShort}</span></a>
      <a href={wa} target="_blank" rel="noopener" className="hs-dock-item hs-dock-wa" tabIndex={visible?0:-1} aria-label={t.dock.whatsappAria}><span className="hs-dock-icon"><WhatsAppIcon size={21}/></span><span>{t.dock.whatsapp}</span></a>
      <Link href={pagePath(locale,'contact','#formular')} className="hs-dock-item hs-dock-offer" tabIndex={visible?0:-1}><span className="hs-dock-icon"><FileText size={20}/></span><span>{t.dock.offerShort}</span></Link>
    </nav>
    <a href={wa} target="_blank" rel="noopener" className="hs-wa-float" aria-label={t.dock.whatsappAria}><WhatsAppIcon size={28}/><span className="hs-wa-float-label">{t.dock.whatsappAria}</span></a>
  </>;
}
