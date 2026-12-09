'use client';
import type {ReactNode, MouseEvent} from 'react';

/** Duce la formularul din pagina curentă; dacă pagina nu are formular, deschide pagina de contact. */
export default function OfferLink({href, className, children, onClick, tabIndex, ariaLabel, service}:{href:string;className?:string;children:ReactNode;onClick?:()=>void;tabIndex?:number;ariaLabel?:string;service?:string}){
  const go=(e:MouseEvent<HTMLAnchorElement>)=>{
    onClick?.();
    if(e.metaKey||e.ctrlKey||e.shiftKey||e.button!==0)return;
    const el=document.getElementById('formular')||document.getElementById('cerere-oferta');
    if(!el)return;
    e.preventDefault();
    const target=()=>{const h=document.querySelector('.hs-header') as HTMLElement|null;const off=(h?h.getBoundingClientRect().height:70)+12;return Math.max(0,Math.round(el.getBoundingClientRect().top+window.scrollY-off));};
    window.scrollTo({top:target(),behavior:'smooth'});
    // corecție după animație (iOS / imagini încărcate între timp)
    let tries=0,stop=false;const cancel=()=>{stop=true};window.addEventListener('touchstart',cancel,{once:true,passive:true});window.addEventListener('wheel',cancel,{once:true,passive:true});const fix=()=>{if(stop)return;const t=target();if(Math.abs(window.scrollY-t)>30){window.scrollTo({top:t,behavior:tries<2?'smooth':'auto'});}if(++tries<4)setTimeout(fix,450);};
    setTimeout(fix,650);
    if(service){const r=el.querySelector<HTMLInputElement>(`input[name="serviciu"][value="${CSS.escape(service)}"]`);if(r)r.checked=true;}
    if(history.replaceState)history.replaceState(null,'','#formular');
  };
  return <a href={href} className={className} onClick={go} tabIndex={tabIndex} aria-label={ariaLabel}>{children}</a>;
}

export function BackToTop({label,className}:{label:string;className?:string}){
  return <button type="button" className={className} onClick={()=>{window.scrollTo({top:0,behavior:'smooth'});if(location.hash&&history.replaceState)history.replaceState(null,'',location.pathname+location.search)}}>{label}<span className="st-ft-up" aria-hidden="true"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="m18 15-6-6-6 6"/></svg></span></button>;
}
