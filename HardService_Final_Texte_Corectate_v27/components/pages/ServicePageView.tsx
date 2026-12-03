import type {Metadata} from 'next';
import Link from 'next/link';
import {notFound} from 'next/navigation';
import {ArrowRight,ArrowUpRight,CheckCircle2,ChevronRight,Phone,ShieldCheck,Store} from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import PartnerBadges from '@/components/PartnerBadges';
import BrandMark from '@/components/BrandMark';
import {ServiceVisual} from '@/components/Visuals';
import ContactForm from '@/components/ContactForm';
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
  return <><Header locale={locale}/><main className="hs-service-page">
    {schemas.map((schema,i)=><script key={i} type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema)}}/>)}
    <section className="hs-service-hero"><div className="container">
      <nav className="hs-breadcrumbs" aria-label={u.breadcrumbAria}><Link href={homePath(locale)}>{u.home}</Link><ChevronRight size={15}/><Link href={homePath(locale,'#servicii')}>{u.services}</Link><ChevronRight size={15}/><span>{s.name}</span></nav>
      <div className="hs-service-hero-grid"><div className="hs-service-intro"><span className="hs-overline">{s.eyebrow}</span><h1>{s.title}</h1><p>{s.description}</p><div className="hs-service-cta"><Link href="#cerere-oferta" className="hs-btn hs-btn-primary">{u.requestOffer} <ArrowUpRight size={18}/></Link><Link href="#ce-facem" className="hs-btn hs-btn-outline">{u.whatIncluded} <ArrowRight size={17}/></Link></div><div className="hs-service-deliverables"><span>{u.whatYouGet}</span><ul>{s.deliverables.slice(0,3).map(i=><li key={i}><CheckCircle2 size={17}/>{i}</li>)}</ul></div><span className="hs-service-note">{s.priceNote}</span></div>
      <aside className="hs-service-visual" aria-hidden="true"><ServiceVisual locale={locale} id={id}/></aside></div>
      <div className="hs-service-partners"><PartnerBadges small locale={locale}/><span>{u.partnersText}</span></div>
      {locale==='ro'&&id==='magazin-online'&&<div className="hs-turnkey-banner"><Store size={26}/><div><strong>Vrei un magazin complet, automatizat, ca chimag.ro?</strong><p>AWB automat, depozit, facturi automate și pixeli pentru reclame – de la 2.000 lei.</p></div><Link href="/magazin-online-la-cheie/">Magazin online la cheie <ArrowUpRight size={17}/></Link></div>}
    </div></section>

    {extra&&<>
      <section className="hs-section hs-service-outcomes"><div className="container"><div className="hs-section-heading hs-heading-row"><div><span className="hs-overline">{u.outcomesOverline}</span><h2>{extra.proposition}</h2></div><p>{extra.intro}</p></div><div className="hs-outcomes-grid">{extra.outcomes.map((item,i)=><article key={item.title}><span className="hs-card-index">0{i+1} / 03</span><h3>{item.title}</h3><p>{item.text}</p></article>)}</div></div></section>
      <section className="hs-section hs-service-steps" id="ce-facem"><div className="container"><div className="hs-section-heading"><span className="hs-overline">{u.stepsOverline}</span><h2>{fill(u.stepsTitle,s.name)}</h2><p>{u.stepsIntro}</p></div><div className="hs-process-grid">{extra.strategy.map((item,i)=><article className="hs-process-card" key={item.title}><span>0{i+1}</span><h3>{item.title}</h3><p>{item.text}</p></article>)}</div></div></section>
    </>}

    {extra&&<section className="hs-section hs-service-fit"><div className="container hs-service-fit-grid"><div><span className="hs-overline">{u.fitOverline}</span><h2>{fill(u.fitTitle,s.name)}</h2><p>{extra.audience}</p></div><div><span className="hs-overline">{u.reportOverline}</span><h2>{u.reportTitle}</h2><p>{extra.report}</p></div></div></section>}

    {(guide||playbook)&&<section className="hs-more-section" aria-label={u.moreTitle}><details className="hs-more"><summary className="container"><span className="hs-more-icon" aria-hidden="true">+</span><span><strong>{u.moreTitle}</strong><small>{u.moreText}</small></span></summary>
    {guide&&<section className="hs-section hs-service-details"><div className="container"><div className="hs-section-heading hs-heading-row"><div><span className="hs-overline">{u.detailsOverline}</span><h2>{guide.focusTitle}</h2></div><p>{guide.focusIntro}</p></div><div className="hs-guide-grid">{guide.pillars.map((item,i)=><article key={item.title}><span className="hs-card-index">0{i+1} / 03</span><h3>{item.title}</h3><p>{item.text}</p><ul>{item.points.slice(0,2).map(point=><li key={point}><CheckCircle2 size={17}/>{point}</li>)}</ul></article>)}</div></div></section>}
    {guide&&<section className="hs-section hs-service-practical"><div className="container hs-practical-grid"><article><span className="hs-overline">{u.exampleOverline}</span><h2>{guide.exampleTitle}</h2><p>{guide.example}</p></article><article><span className="hs-overline">{u.beforeOverline}</span><h2>{u.beforeTitle}</h2><ul>{guide.prerequisites.slice(0,4).map(item=><li key={item}><CheckCircle2 size={18}/>{item}</li>)}</ul></article></div><div className="container hs-transparency"><ShieldCheck size={21}/><p><strong>{guide.caveatTitle}.</strong> {guide.caveat}</p></div></section>}
    {playbook&&<section className="hs-section hs-service-playbook" aria-labelledby="service-playbook-title"><div className="container">
      <div className="hs-section-heading hs-heading-row"><div><span className="hs-overline">{u.practiceOverline}</span><h2 id="service-playbook-title">{playbook.heading}</h2></div><p>{playbook.intro}</p></div>
      <div className="hs-playbook-layout"><div className="hs-playbook-actions"><h3>{u.checkTitle}</h3>{playbook.decisions.map((item,i)=><article key={item.title}><span>{String(i+1).padStart(2,'0')}</span><div><h4>{item.title}</h4><p>{item.explanation}</p></div></article>)}</div>
      <aside className="hs-playbook-measure"><span className="hs-overline">{u.evaluateOverline}</span><h3>{u.evaluateTitle}</h3><dl>{playbook.indicators.map(item=><div key={item.name}><dt>{item.name}</dt><dd>{item.meaning}</dd></div>)}</dl></aside></div>
      <p className="hs-playbook-disclaimer"><ShieldCheck size={21}/><span><strong>{u.importantLabel}</strong> {playbook.expectation}</span></p>
    </div></section>}
    </details></section>}

    <section className="hs-section hs-faq-section hs-service-faq" id="intrebari"><div className="container hs-faq-grid"><div><span className="hs-overline">{u.faqOverline}</span><h2>{fill(u.faqTitle,s.name)}</h2><p>{u.faqIntro}</p><Link href="#cerere-oferta" className="hs-text-link">{u.faqLink} <ArrowUpRight size={18}/></Link></div><div className="hs-faq-items">{questions.map((q,i)=><details key={q.question}><summary><span className="hs-faq-num">{String(i+1).padStart(2,'0')}</span>{q.question}<span className="hs-faq-plus">+</span></summary><p>{q.answer}</p></details>)}</div></div></section>

    {extra&&<section className="hs-section hs-related-section"><div className="container"><div className="hs-section-heading"><span className="hs-overline">{u.relatedOverline}</span><h2>{fill(u.relatedTitle,s.name)}</h2></div><div className="hs-related-grid">{extra.related.map(link=>{const v=content.services.find(p=>p.slug===link);return v?<Link key={v.slug} href={servicePath(locale,v.slug)}><BrandMark kind={v.brand} size={v.brand==='google'?48:44}/><strong>{v.name}</strong><ArrowUpRight size={20}/></Link>:null})}</div></div></section>}

    <section className="hs-contact-section" id="cerere-oferta"><div className="container hs-contact-grid"><div className="hs-contact-lead"><span className="hs-overline">{u.contactOverline}</span><h2>{fill(u.contactTitle,s.name)}</h2><p>{u.contactText}</p><div className="hs-contact-points">{u.contactPoints.map(point=><span key={point}><CheckCircle2 size={19}/> {point}</span>)}</div><a className="hs-contact-phone" href={SITE.phoneHref}><Phone size={19}/>{t.common.phoneDisplay}</a></div><div className="hs-contact-form-wrap"><div className="hs-form-heading"><span>{u.formOverline}</span><h3>{u.formTitle}</h3><p>{u.formText}</p></div><ContactForm initialService={s.name} locale={locale}/></div></div></section>
  </main><Footer locale={locale}/></>;
}
