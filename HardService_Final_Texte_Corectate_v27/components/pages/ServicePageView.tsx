import type {Metadata} from 'next';
import Link from 'next/link';
import {ARTICLES} from '@/lib/articles';
import {notFound} from 'next/navigation';
import {ArrowRight,ArrowUpRight,CheckCircle2,ChevronRight,Phone,ShieldCheck,Store} from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import BrandMark from '@/components/BrandMark';
import {ServiceVisual} from '@/components/Visuals';
import ContactForm from '@/components/ContactForm';
import FaqChat from '@/components/FaqChat';
import {WhatsAppIcon, whatsappHref} from '@/components/WhatsApp';
import {getStudioText} from '@/lib/ui/studio';
import {SITE} from '@/lib/site';
import {getContent} from '@/lib/content';
import {getUI,fill} from '@/lib/ui';
import {LOCALE_META,homePath,languageAlternates,localizedMetadata,servicePath,serviceIdFromSlug,type Locale} from '@/lib/i18n';

export function serviceMetadata(locale:Locale,slug:string):Metadata{
  const id=serviceIdFromSlug(locale,slug);
  const s=id?getContent(locale).services.find(v=>v.slug===id):undefined;if(!id||!s)return {};
  const info=getContent(locale).seo[id]||{title:s.name,description:s.description};
  const title=`${info.title} | Hard Service`;
  if(locale!=='ro')return localizedMetadata({locale,ref:{kind:'service',id},title,description:info.description,image:'/og-hard-service.png',imageAlt:`Hard Service — ${s.name}`});
  return {title:{absolute:title},description:info.description,alternates:{canonical:`/${slug}/`,languages:languageAlternates({kind:'service',id})},openGraph:{title,description:info.description,url:`${SITE.url}/${slug}/`,images:[{url:'/og-hard-service.png',width:1200,height:630,alt:`Hard Service — ${s.name}`}]},twitter:{card:'summary_large_image',images:['/og-hard-service.png']}};
}

export default function ServicePageView({locale,slug}:{locale:Locale;slug:string}){
  const id=serviceIdFromSlug(locale,slug);
  const content=getContent(locale),t=getUI(locale),u=t.service;
  const s=id?content.services.find(v=>v.slug===id):undefined;if(!id||!s)notFound();
  const extra=content.details[id],guide=content.guides[id],playbook=content.playbook[id];
  const questions=[...s.faq,...(guide?.questions||[])].slice(0,7);
  const url=`${SITE.url}${servicePath(locale,id)}`;
  const inLanguage=LOCALE_META[locale].schema;
  const schemas=[
    {'@context':'https://schema.org','@type':'WebPage','@id':`${url}#webpage`,url,name:s.title,description:s.description,inLanguage,isPartOf:{'@id':`${SITE.url}/#website`},about:{'@id':`${url}#service`}},
    {'@context':'https://schema.org','@type':'Service','@id':`${url}#service`,serviceType:s.name,name:s.title,description:s.description,url,provider:{'@id':`${SITE.url}/#organization`},areaServed:{'@type':'Country',name:t.common.countryServed}},
    {'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:u.home,item:locale==='ro'?SITE.url:`${SITE.url}${homePath(locale)}`},{'@type':'ListItem',position:2,name:s.name,item:url}]},
    {'@context':'https://schema.org','@type':'FAQPage',mainEntity:questions.map(q=>({'@type':'Question',name:q.question,acceptedAnswer:{'@type':'Answer',text:q.answer}}))},
  ];
  const st=getStudioText(locale);
  const wa=whatsappHref(t.dock.whatsappMessage);
  const Arrow=()=> <span className="st-arr" aria-hidden="true"><ArrowUpRight size={16}/></span>;
  const indicators=playbook?.indicators.slice(0,6)||[];
  return <><Header locale={locale}/><main className="hs-service-page st-sv">
    {schemas.map((schema,i)=><script key={i} type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema)}}/>)}
    <section className="st-sv-hero"><div className="container">
      <nav className="st-crumbs" aria-label={u.breadcrumbAria}><Link href={homePath(locale)}>{u.home}</Link><ChevronRight size={14}/><Link href={homePath(locale,'#servicii')}>{u.services}</Link><ChevronRight size={14}/><span>{s.name}</span></nav>
      <span className="st-over">{s.eyebrow}</span>
      <h1 className={`st-sv-title ${s.name.length>16?"is-long":""}`}>{(()=>{const nm=id==="facebook-instagram-ads"?s.name.replace(/\s+Ads$/,""):s.name;if(!nm.includes(" ")&&nm.includes("-")){const i=nm.indexOf("-")+1;return <><span className="st-sv-title-a">{nm.slice(0,i)}</span><span className="st-sv-title-b">{nm.slice(i)}</span></>}const w=nm.split(" ");let k=w.length>=4?2:1;if(["și","and","&","y","e","и"].includes(w[w.length-k]))k++;return <><span className="st-sv-title-a">{w.slice(0,w.length-k).join(" ")}</span> <span className="st-sv-title-b">{w.slice(w.length-k).join(" ")}</span></>})()}</h1>
      <p className="st-sv-lead"><strong>{s.title}.</strong> {s.description}</p>
      <div className="st-hero-cta"><Link href="#cerere-oferta" className="st-btn st-btn-primary">{u.requestOffer} <Arrow/></Link><Link href="#ce-include" className="st-btn st-btn-ghost">{u.whatIncluded} <Arrow/></Link></div>
      <div className="st-sv-visual st-reveal" aria-hidden="true"><ServiceVisual locale={locale} id={id}/></div>
      {locale==='ro'&&id==='magazin-online'&&<div className="hs-turnkey-banner"><Store size={26}/><div><strong>Vrei un magazin complet, automatizat, ca chimag.ro?</strong><p>AWB automat, depozit, facturi automate și pixeli pentru reclame – de la 2.000 lei.</p></div><Link href="/magazin-online-la-cheie/">Magazin online la cheie <ArrowUpRight size={17}/></Link></div>}
    </div></section>

    {extra&&<section className="st-section"><div className="container">
      <div className="st-head st-head-center"><div><span className="st-mark" aria-hidden="true"/><span className="st-over">{u.outcomesOverline}</span><h2>{extra.proposition}</h2></div><div className="st-head-side"><p>{extra.intro}</p></div></div>
      <div className="st-panel st-sv-cards">{extra.outcomes.map((item,i)=><article key={item.title} className="st-reveal" style={{transitionDelay:`${i*90}ms`}}><span className="st-sv-icon">{String(i+1).padStart(2,'0')}</span><h3>{item.title}</h3><p>{item.text}</p></article>)}</div>
    </div></section>}

    <section className="st-section" id="ce-include"><div className="container">
      <div className="st-head"><div><span className="st-mark" aria-hidden="true"/><span className="st-over">{u.whatYouGet}</span><h2>{u.whatIncluded}</h2></div><div className="st-head-side"><p>{s.priceNote}</p></div></div>
      <div className="st-sv-include">{[...s.deliverables,...s.points].slice(0,8).map((item,i)=><div key={item} className="st-reveal" style={{transitionDelay:`${(i%4)*70}ms`}}><CheckCircle2 size={20}/><span>{item}</span></div>)}</div>
      <div className="st-center"><Link href="#cerere-oferta" className="st-btn st-btn-primary">{u.requestOffer} <Arrow/></Link></div>
    </div></section>

    {extra&&<section className="st-section"><div className="container">
      <div className="st-head"><div><span className="st-mark" aria-hidden="true"/><span className="st-over">{u.stepsOverline}</span><h2>{st.sh.process}</h2></div><div className="st-head-side"><p>{u.stepsIntro}</p></div></div>
      <ol className="st-timeline">{extra.strategy.map((item,i)=><li key={item.title} className="st-reveal" style={{transitionDelay:`${i*110}ms`}}><span className="st-dot">{String(i+1).padStart(2,'0')}</span><h3>{item.title}</h3><p>{item.text}</p></li>)}</ol>
    </div></section>}

    {extra&&<section className="st-section"><div className="container st-sv-split">
      <article className="st-sv-box st-reveal"><span className="st-over">{u.fitOverline}</span><h3>{fill(u.fitTitle,s.name)}</h3><p>{extra.audience}</p></article>
      <article className="st-sv-box is-dark st-reveal"><span className="st-over st-over-light">{u.reportOverline}</span><h3>{u.reportTitle}</h3><p>{extra.report}</p>
        {indicators.length>0&&<div className="st-sv-chips">{indicators.map(ind=><span key={ind.name}>{ind.name}</span>)}</div>}</article>
    </div></section>}

    {guide&&<section className="st-section"><div className="container"><div className="st-sv-example st-reveal">
      <div><span className="st-over st-over-light">{u.exampleOverline}</span><h3>{guide.exampleTitle}</h3><p>{guide.example}</p></div>
      <div className="st-sv-example-side"><strong>{u.beforeTitle}</strong><ul>{guide.prerequisites.slice(0,4).map(item=><li key={item}><CheckCircle2 size={17}/>{item}</li>)}</ul></div>
    </div></div></section>}

    <section className="st-section" id="intrebari"><div className="container">
      <div className="st-head st-head-center"><div><span className="st-mark" aria-hidden="true"/><span className="st-over">{u.faqOverline}</span><h2>{st.sh.faq}</h2></div></div>
      <FaqChat items={questions} pickLabel={st.faqPick}/>
    </div></section>

    {extra&&<section className="st-section"><div className="container">
      <div className="st-head"><div><span className="st-mark" aria-hidden="true"/><span className="st-over">{u.relatedOverline}</span><h2>{st.sh.services}</h2></div></div>
      {locale==='ro'&&(()=>{const g=ARTICLES.find(x=>x.service===id);return g?<Link href={`/ghiduri/${g.slug}/`} className="st-guide-card st-sv-guide st-reveal"><span className="st-guide-tag">Ghid gratuit</span><h3>{g.title}</h3><p>{g.excerpt}</p><span className="st-guide-meta">{g.readMin} min de citit <Arrow/></span></Link>:null})()}
      <div className="st-sv-related">{extra.related.map(link=>{const v=content.services.find(p=>p.slug===link);return v?<Link key={v.slug} href={servicePath(locale,v.slug)} className="st-reveal"><BrandMark kind={v.brand} size={v.brand==='google'?44:40}/><div><strong>{v.name}</strong><small>{v.short}</small></div><Arrow/></Link>:null})}</div>
    </div></section>}

    <section className="st-section st-section-last" id="cerere-oferta"><div className="container"><div className="st-contact">
      <div className="st-contact-copy"><span className="st-mark st-mark-light" aria-hidden="true"/><h2>{fill(u.contactTitle,s.name)}</h2><p>{u.contactText}</p>
        <ul>{u.contactPoints.map(point=><li key={point}><CheckCircle2 size={18}/> {point}</li>)}</ul>
        <div className="st-contact-actions"><a href={wa} target="_blank" rel="noopener" className="st-btn st-btn-wa"><WhatsAppIcon size={18}/> WhatsApp <Arrow/></a><a href={SITE.phoneHref} className="st-btn st-btn-light"><Phone size={17}/> {t.common.phoneDisplay}</a></div>
      </div>
      <div className="st-form" id="formular"><span className="st-over">{u.formOverline}</span><h3>{u.formTitle}</h3><p>{u.formText}</p><ContactForm initialService={s.name} locale={locale}/></div>
    </div></div></section>
  </main><Footer locale={locale}/></>;
}
