import Link from 'next/link';
import {ArrowRight,ArrowUpRight,BarChart3,CheckCircle2,ClipboardList,Globe2,MousePointer2,Phone,SearchCheck,Settings2,ShieldCheck,UsersRound,Wallet} from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import BrandMark from '@/components/BrandMark';
import ContactForm from '@/components/ContactForm';
import ProjectLogoGrid from '@/components/ProjectLogoGrid';
import ProjectLogoStrip from '@/components/ProjectLogoStrip';
import TrustMetrics from '@/components/TrustMetrics';
import {HeroVisual} from '@/components/Visuals';
import {SITE} from '@/lib/site';
import {getContent} from '@/lib/content';
import {getUI} from '@/lib/ui';
import {homePath,pagePath,servicePath,type Locale} from '@/lib/i18n';

/** Elementele vizuale și legăturile secțiunilor; textele vin din dicționarul fiecărei limbi. */
const problemMeta=[
  {icon:MousePointer2,link:'google-ads'},
  {icon:UsersRound,link:'facebook-instagram-ads'},
  {icon:BarChart3,link:'tracking-conversii'},
  {icon:Globe2,link:'creare-site'},
];
const cardMeta=[
  {link:'google-ads',brand:'google' as const},
  {link:'facebook-instagram-ads',brand:'meta' as const},
  {link:'tiktok-ads',brand:'tiktok' as const},
  {link:'creare-site',brand:'web' as const},
  {link:'tracking-conversii',brand:'analytics' as const},
  {link:'seo-tehnic',brand:'seo' as const},
];

export default function HomePage({locale}:{locale:Locale}){
  const t=getUI(locale),h=t.home,c=getContent(locale);
  const contact=pagePath(locale,'contact');
  const problems=h.problems.map((p,i)=>({...p,...problemMeta[i]}));
  const cards=h.cards.map((card,i)=>({...card,...cardMeta[i]}));
  const process=h.process.map((p,i)=>({...p,n:String(i+1).padStart(2,'0')}));
  const detailIcons=[CheckCircle2,CheckCircle2,CheckCircle2];
  const contactIcons=[SearchCheck,ClipboardList,Settings2];
  return <><Header locale={locale}/><main id="top">
  <section className="hs24-hero" aria-labelledby="hero-title"><div className="container hs24-hero-inner">
    <div className="hs-hero-top"><div className="hs24-hero-copy">
      <div className="hs24-eyebrow"><span className="hs24-eyebrow-dot"/> {h.eyebrow}</div>
      <h1 id="hero-title">{h.heroTitle} <span>{h.heroTitleAccent}</span></h1>
      <p className="hs24-lead">{h.heroLead}</p>
      <div className="hs24-hero-actions"><Link href={`${contact}#formular`} className="hs-btn hs-btn-primary">{h.heroCta} <ArrowUpRight size={20}/></Link><Link href={homePath(locale,'#proiecte')} className="hs-btn hs-btn-outline">{h.heroPortfolio} <ArrowRight size={18}/></Link></div>
      <div className="hs24-hero-details">{h.heroDetails.map((d,i)=>{const Icon=detailIcons[i]||CheckCircle2;return <span key={d}><Icon size={18}/> {d}</span>})}</div>
    </div>
    <div className="hs-hero-visual-wrap" aria-hidden="true"><HeroVisual locale={locale}/></div></div>
    <TrustMetrics locale={locale}/>
  </div></section>
  <ProjectLogoStrip locale={locale}/>

  <section id="probleme" className="hs-section hs-problem-section"><div className="container">
    <div className="hs-section-heading hs-heading-row"><div><span className="hs-overline">{h.problemsOverline}</span><h2>{h.problemsTitle}</h2></div><p>{h.problemsIntro}</p></div>
    <div className="hs-problem-grid">{problems.map((item,i)=>{const Icon=item.icon;return <Link className="hs-problem-card" href={servicePath(locale,item.link)} key={item.title}><span className="hs-card-index">0{i+1} / 04</span><Icon size={27} strokeWidth={1.8}/><h3>{item.title}</h3><p>{item.text}</p><span className="hs-inline-link">{h.howWeHelp} <ArrowUpRight size={17}/></span></Link>})}</div>
  </div></section>

  <section className="hs-section hs-audience-section"><div className="container hs-audience-grid">
    <div className="hs-audience-copy"><span className="hs-overline">{h.audienceOverline}</span><h2>{h.audienceTitle}</h2><p>{h.audienceIntro}</p></div>
    <Link href={servicePath(locale,'google-ads')} className="hs-audience-card"><span className="hs-audience-symbol"><Phone size={25}/></span><strong>{h.audienceServicesTitle}</strong><p>{h.audienceServicesText}</p><span>{h.audienceServicesLink} <ArrowUpRight size={17}/></span></Link>
    <Link href={locale==='ro'?'/magazin-online-la-cheie/':servicePath(locale,'magazin-online')} className="hs-audience-card"><span className="hs-audience-symbol"><Wallet size={25}/></span><strong>{h.audienceShopsTitle}</strong><p>{h.audienceShopsText}</p><span>{h.audienceShopsLink} <ArrowUpRight size={17}/></span></Link>
  </div></section>

  <section className="hs-section hs-portfolio-section" id="proiecte"><div className="container"><div className="hs-section-heading hs-section-heading-v23"><span className="hs-overline">{h.portfolioOverline}</span><h2>{h.portfolioTitle}</h2><p>{h.portfolioIntro}</p></div><ProjectLogoGrid locale={locale}/></div></section>

  <section id="servicii" className="hs-section hs-services-section"><div className="container">
    <div className="hs-section-heading hs-heading-row"><div><span className="hs-overline">{h.servicesOverline}</span><h2>{h.servicesTitle}</h2></div><p>{h.servicesIntro}</p></div>
    <div className="hs-services-grid">{cards.map((card,i)=><Link href={servicePath(locale,card.link)} className="hs-service-card" key={card.link}><div className="hs-service-top"><span className="hs-card-index">0{i+1} / 06</span><BrandMark kind={card.brand} size={card.brand==='google'?56:card.brand==='tiktok'?55:46}/></div><span className="hs-service-tag">{card.tag}</span><h3>{card.label}</h3><p>{card.summary}</p><div className="hs-service-bottom"><small>{card.features}</small><ArrowUpRight size={20}/></div></Link>)}</div>
    <div className="hs-service-footnote hs25-service-note">
      <span className="hs25-note-icon"><CheckCircle2 size={21}/></span>
      <div><strong>{h.serviceNoteTitle}</strong><p>{h.serviceNoteText}</p></div>
      <Link href={`${contact}#formular`} className="hs25-note-cta">{h.serviceNoteCta} <ArrowUpRight size={19}/></Link>
    </div>
  </div></section>

  <section className="hs-section hs-clarity-section" aria-labelledby="hs-clarity-title"><div className="container hs-clarity-grid">
    <div className="hs-clarity-intro"><span className="hs-overline">{h.clarityOverline}</span><h2 id="hs-clarity-title">{h.clarityTitle}</h2><p>{h.clarityIntro}</p><Link href={contact} className="hs-text-link">{h.clarityLink} <ArrowUpRight size={18}/></Link></div>
    <div className="hs-clarity-list">{h.clarityItems.map((item,i)=><article key={item.title}><span>{String(i+1).padStart(2,'0')}</span><div><h3>{item.title}</h3><p>{item.text}</p></div></article>)}</div>
  </div></section>

  <section className="hs-section hs-work-section" id="mod-de-lucru"><div className="container">
    <div className="hs-section-heading"><span className="hs-overline">{h.processOverline}</span><h2>{h.processTitle}</h2><p>{h.processIntro}</p></div>
    <div className="hs-process-grid">{process.map(p=><article className="hs-process-card" key={p.n}><span>{p.n}</span><h3>{p.title}</h3><p>{p.text}</p></article>)}</div>
    <div className="hs-work-statement"><ShieldCheck size={22}/><span>{h.workStatement}</span></div>
  </div></section>

  <section className="hs-section hs-pricing-section" id="preturi"><div className="container"><div className="hs-section-heading hs-section-heading-v23"><span className="hs-overline">{h.pricingOverline}</span><h2>{h.pricingTitle}</h2><p>{h.pricingIntro}</p></div>
  <div className="hs-pricing-grid hs-pricing-grid-v23">{c.packages.map(pkg=><article className={`hs-price-card hs-price-card-v23 ${pkg.featured?'is-featured':''}`} key={pkg.name}>
    <div className="hs-price-v23-head"><h3>{pkg.name}</h3>{pkg.featured&&<span className="hs-recommended">{h.recommended}</span>}</div>
    <div className="hs-price-v23-cost"><span className="hs-price-amount">{t.common.currencyBefore?<><small>{t.common.currency}</small>{pkg.price}</>:<>{pkg.price} <small>{t.common.currency}</small></>}</span><span className="hs-price-period">{t.common.perWeek}</span></div>
    <p className="hs-price-v23-intro">{pkg.intro}</p>
    <div className="hs-price-v23-contents"><span>{h.includes}</span><ul>{pkg.items.map(item=><li key={item}><CheckCircle2 size={17}/><span>{item}</span></li>)}</ul></div>
    <Link href={contact} className={`hs-btn ${pkg.featured?'hs-btn-primary':'hs-btn-outline'}`}>{h.requestOffer} <ArrowRight size={17}/></Link>
  </article>)}</div>
  <article className="hs-custom-package-v23"><div><span className="hs-custom-eyebrow">{h.customEyebrow}</span><h3>{h.customTitleLine1}<br/>{h.customTitleLine2}</h3><p>{h.customText}</p></div><div className="hs-custom-package-details"><strong>{h.customPrice}</strong><ul>{h.customItems.map(item=><li key={item}><CheckCircle2 size={17}/> {item}</li>)}</ul><Link href={contact} className="hs-btn hs-btn-primary">{h.customCta} <ArrowUpRight size={17}/></Link></div></article>
  <p className="hs-pricing-note">{h.pricingNote}</p>
  </div></section>

  <section className="hs-section hs-faq-section" id="faq"><div className="container hs-faq-grid"><div><span className="hs-overline">{h.faqOverline}</span><h2>{h.faqTitle}</h2><p>{h.faqIntro}</p><Link href={contact} className="hs-text-link">{h.faqLink} <ArrowUpRight size={18}/></Link></div><div className="hs-faq-items">{c.faq.map((item,i)=><details key={item.question}><summary><span className="hs-faq-num">{String(i+1).padStart(2,'0')}</span>{item.question}<span className="hs-faq-plus">+</span></summary><p>{item.answer}</p></details>)}</div></div></section>

  <section className="hs-contact-section" id="contact"><div className="container hs-contact-grid"><div className="hs-contact-lead"><span className="hs-overline">{h.contactOverline}</span><h2>{h.contactTitle}</h2><p>{h.contactText}</p><div className="hs-contact-points">{h.contactPoints.map((point,i)=>{const Icon=contactIcons[i]||CheckCircle2;return <span key={point}><Icon size={19}/> {point}</span>})}</div><a className="hs-contact-phone" href={SITE.phoneHref}><Phone size={19}/> {t.common.phoneDisplay}</a></div><div className="hs-contact-form-wrap"><div className="hs-form-heading"><span>{h.formOverline}</span><h3>{h.formTitle}</h3><p>{h.formText}</p></div><ContactForm locale={locale}/></div></div></section>
</main><Footer locale={locale}/></>;
}
