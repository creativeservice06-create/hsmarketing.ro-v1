'use client';
import {useState} from 'react';
import {PROJECTS} from '@/lib/projects';
import {getUI} from '@/lib/ui';
import type {Locale} from '@/lib/i18n';

export default function ProjectLogoGrid({locale='ro'}:{locale?:Locale}){
 const t=getUI(locale).projects;
 const [errors,setErrors]=useState<Record<string,number>>({});
 return <div className="portfolio-wall-v10" aria-label={t.gridAria}>
  {PROJECTS.map(p=>{
    const attempt=errors[p.domain]||0;
    const logo=p.logo || (attempt===0?`https://www.google.com/s2/favicons?domain=${encodeURIComponent(p.domain)}&sz=256`:attempt===1?`https://${p.domain}/favicon.ico`:null);
    return <a href={p.url} key={p.domain} className={`portfolio-logo-v10 ${p.featured?'is-featured':''} ${p.logoClass||''}`} target="_blank" rel="noopener noreferrer" title={`${p.name} — ${p.domain}`} aria-label={`${t.openSite} ${p.name}: ${p.domain}`}>
      {logo?<img src={logo} alt={`${t.logoAlt} ${p.name}`} loading="lazy" decoding="async" onError={()=>setErrors(prev=>({...prev,[p.domain]:attempt+1}))}/>:<strong className="portfolio-fallback-v10">{p.name}</strong>}
      <span className="sr-only">{p.name}</span>
    </a>;
  })}
 </div>;
}
