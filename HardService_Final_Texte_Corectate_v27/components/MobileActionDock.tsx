'use client';
import {useEffect,useState} from 'react';
import {usePathname} from 'next/navigation';
import {ArrowUpRight,Phone} from 'lucide-react';
import {SITE} from '@/lib/site';
import {getUI} from '@/lib/ui';
import {localeFromPath,pagePath} from '@/lib/i18n';
import {WhatsAppIcon,whatsappHref} from '@/components/WhatsApp';
import OfferLink from '@/components/OfferLink';

/** Bara de jos pe mobil (Sună · WhatsApp · Ofertă) + butonul WhatsApp plutitor pe calculator. */
export default function MobileActionDock(){
  const [visible,setVisible]=useState(false);
  const path=usePathname();
  const locale=localeFromPath(path);
  const t=getUI(locale);
  const wa=whatsappHref(t.dock.whatsappMessage);
  useEffect(()=>{
    const seen=new Set<Element>();
    const update=()=>setVisible(window.scrollY>170&&seen.size===0);
    const io='IntersectionObserver' in window?new IntersectionObserver(entries=>{entries.forEach(e=>{if(e.isIntersecting)seen.add(e.target);else seen.delete(e.target);});update();}):null;
    const watch=()=>{io?.disconnect();document.querySelectorAll('.contact-form,#formular,.st-contact,.hs-contact-section').forEach(el=>io?.observe(el));};
    watch();update();
    window.addEventListener('scroll',update,{passive:true});
    return ()=>{window.removeEventListener('scroll',update);io?.disconnect();};
  },[path]);
  return <>
    <nav className={`st-dock ${visible?'is-visible':''}`} aria-label={t.dock.aria} aria-hidden={!visible}>
      <OfferLink href={pagePath(locale,'contact','#formular')} className="st-dock-offer" tabIndex={visible?0:-1}><span>{t.header.offer}</span><span className="st-arr" aria-hidden="true"><ArrowUpRight size={18}/></span></OfferLink>
      <a href={wa} target="_blank" rel="noopener" className="st-dock-round st-dock-wa" tabIndex={visible?0:-1} aria-label={t.dock.whatsappAria}><WhatsAppIcon size={26}/></a>
      <a href={SITE.phoneHref} className="st-dock-round st-dock-call" tabIndex={visible?0:-1} aria-label={`${t.dock.call} ${t.common.phoneDisplay}`}><Phone size={22}/></a>
    </nav>
    <a href={wa} target="_blank" rel="noopener" className="hs-wa-float" aria-label={t.dock.whatsappAria}><WhatsAppIcon size={28}/><span className="hs-wa-float-label">{t.dock.whatsappAria}</span></a>
  </>;
}
