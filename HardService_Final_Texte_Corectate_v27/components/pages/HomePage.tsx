import Link from 'next/link';
import type {ReactNode} from 'react';
import {ArrowRight,ArrowUpRight,BarChart3,CheckCircle2,ClipboardList,Globe2,MousePointer2,Phone,SearchCheck,Settings2,ShieldCheck,UsersRound,Wallet} from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ContactForm from '@/components/ContactForm';
import ProjectLogoGrid from '@/components/ProjectLogoGrid';
import ProjectLogoStrip from '@/components/ProjectLogoStrip';
import {getStudioText} from '@/lib/ui/studio';
import {WhatsAppIcon, whatsappHref} from '@/components/WhatsApp';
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
  const contactIcons=[SearchCheck,ClipboardList,Settings2];
  const st=getStudioText(locale);
  const wa=whatsappHref(t.dock.whatsappMessage);
  const shopHref=locale==='ro'?'/magazin-online-la-cheie/':servicePath(locale,'magazin-online');
  const Arrow=({size=16}:{size?:number})=><span className="st-arr" aria-hidden="true"><ArrowUpRight size={size}/></span>;
  const Head=({over,title,text,children}:{over:string;title:string;text?:string;children?:ReactNode})=><div className="st-head"><div><span className="st-mark" aria-hidden="true"/><span className="st-over">{over}</span><h2>{title}</h2></div>{(text||children)&&<div className="st-head-side">{text&&<p>{text}</p>}{children}</div>}</div>;
  return <><Header locale={locale}/><main id="top" className="st-main">
  <section className="st-hero" aria-labelledby="hero-title"><div className="container">
    <h1 id="hero-title" className="st-hero-title"><span>{st.heroL1}</span> <span className="st-accent">{st.heroL2}</span> <em>{st.heroL3}</em></h1>
    <p className="st-hero-sub">{st.heroSub}</p>
    <div className="st-hero-cta"><Link href={`${contact}#formular`} className="st-btn st-btn-primary">{h.heroCta} <Arrow/></Link><Link href={homePath(locale,'#proiecte')} className="st-btn st-btn-ghost">{h.heroPortfolio} <Arrow/></Link></div>
    <div className="st-proof">
      <div><img src="/badges/google-premier-partner-2026.png" width="138" height="74" alt="Google Premier Partner 2026"/><span>Google Premier Partner</span></div>
      <div><img src="/badges/meta-business-partner.png" width="160" height="74" alt="Meta Business Partner"/><span>Meta Business Partner</span></div>
      <div><strong>50+</strong><span>{st.proofAccounts}</span></div>
      <div><strong>20+</strong><span>{st.proofProjects}</span></div>
    </div>
  </div></section>
  <ProjectLogoStrip locale={locale}/>

  <section className="st-section" id="rezultate"><div className="container">
    <Head over={st.resultsOverline} title={st.sh.results} text={st.resultsIntro}/>
    <div className="st-cards2">{st.cases2.map((cs,i)=>{const href=locale==='ro'&&cs.id==='magazin-online'?'/magazin-online-la-cheie/':servicePath(locale,cs.id);return <Link key={cs.title} href={href} className={`st-case2 is-${cs.kind} st-reveal`} style={{transitionDelay:`${i*80}ms`}}>
      <div className="st-case2-top"><span className="st-case2-niche">{cs.niche}</span><span className="st-case2-plat">{cs.platform}</span>{cs.demo&&<span className="st-case2-demo">{st.demoLabel}</span>}</div>
      <h3>{cs.title}</h3>
      <div className="st-case2-main"><div className="st-case2-big"><b>{cs.big}</b><small>{cs.bigLabel}</small></div>
        {cs.img?<img src={cs.img} alt="" width={660} height={1354} loading="lazy" decoding="async"/>:<svg className="st-case2-bars" viewBox="0 0 120 60" aria-hidden="true">{[18,24,22,31,29,38,36,46,44,55].map((h,j)=><rect key={j} x={j*12} y={60-h} width="8" height={h} rx="2"/>)}</svg>}
      </div>
      <dl className="st-case2-stats">{cs.stats.map(([k,v])=><div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
      <span className="st-case2-cta">{st.casesCta} <span className="st-arr" aria-hidden="true"><ArrowUpRight size={15}/></span></span>
    </Link>})}</div>
    <p className="st-note">{st.casesNote}</p>
  </div></section>

  <section className="st-section" id="proiecte"><div className="container"><div className="st-panel st-portfolio">
    <div className="st-portfolio-card"><span className="st-mark st-mark-light" aria-hidden="true"/><h2>{st.portfolioCard}</h2><p>{h.portfolioIntro}</p></div>
    <ProjectLogoGrid locale={locale}/>
  </div></div></section>

  <section id="servicii" className="st-section"><div className="container">
    <Head over={h.servicesOverline} title={st.sh.services} text={h.servicesIntro}/>
    <div className="st-services">
      <ol className="st-service-list">{c.services.map((sv,i)=><li key={sv.slug}><Link href={servicePath(locale,sv.slug)}><span className="st-num">{String(i+1).padStart(2,'0')}</span><strong>{sv.name}</strong><small>{sv.short}</small><Arrow/></Link></li>)}</ol>
      <Link href={shopHref} className="st-side-card"><span className="st-side-label">{st.servicesSideLabel}</span><strong>{st.servicesSideTitle}</strong><img src="/chimag/mobil-produs.webp" width={660} height={1354} alt="chimag.ro" loading="lazy" decoding="async"/><span className="st-side-cta">{st.servicesSideCta} <Arrow/></span></Link>
    </div>
  </div></section>

  <section className="st-section"><div className="container">
    <Head over={st.whyOverline} title={st.sh.why} text={st.whyText}/>
    <div className="st-panel st-bento">{st.whyCards.map((w,i)=><article key={w.kicker} className={`st-bento-card ${i===0?'is-accent':''}`}><small>{w.kicker}</small><b>{w.value}</b><p>{w.text}</p></article>)}</div>
  </div></section>

  <section id="probleme" className="st-section"><div className="container">
    <Head over={h.problemsOverline} title={st.sh.problems} text={h.problemsIntro}/>
    <div className="st-problems">{problems.map((item,i)=>{const Icon=item.icon;return <Link className="st-problem" href={servicePath(locale,item.link)} key={item.title}><span className="st-problem-icon"><Icon size={22} strokeWidth={1.9}/></span><h3>{item.title}</h3><p>{item.text}</p><span className="st-link">{h.howWeHelp} <ArrowUpRight size={16}/></span></Link>})}</div>
  </div></section>

  <section className="st-section" id="mod-de-lucru"><div className="container">
    <Head over={h.processOverline} title={st.sh.process} text={h.processIntro}/>
    <div className="st-steps">{process.map(p=><article key={p.n}><span>{p.n}</span><h3>{p.title}</h3><p>{p.text}</p></article>)}</div>
    <div className="st-talk"><div><strong>{st.talkTitle}</strong><span>{st.talkText}</span></div><div className="st-talk-actions"><a href={wa} target="_blank" rel="noopener" className="st-btn st-btn-wa"><WhatsAppIcon size={18}/> WhatsApp <Arrow/></a><a href={SITE.phoneHref} className="st-btn st-btn-light">{st.talkCall}: {t.common.phoneDisplay} <Arrow/></a></div></div>
  </div></section>

  <section className="st-section" id="preturi"><div className="container">
    <Head over={h.pricingOverline} title={st.sh.pricing} text={h.pricingIntro}/>
    <div className="st-prices">{c.packages.map(pkg=><article className={`st-price ${pkg.featured?'is-featured':''}`} key={pkg.name}>
      <div className="st-price-head"><h3>{pkg.name}</h3>{pkg.featured&&<span>{h.recommended}</span>}</div>
      <div className="st-price-cost"><b>{t.common.currencyBefore?<>{t.common.currency}{pkg.price}</>:<>{pkg.price} <small>{t.common.currency}</small></>}</b><small>{t.common.perWeek}</small></div>
      <p>{pkg.intro}</p>
      <ul>{pkg.items.map(item=><li key={item}><CheckCircle2 size={17}/><span>{item}</span></li>)}</ul>
      <Link href={contact} className={`st-btn ${pkg.featured?'st-btn-primary':'st-btn-ghost'}`}>{h.requestOffer} <Arrow/></Link>
    </article>)}</div>
    <article className="st-custom"><div><span className="st-over st-over-light">{h.customEyebrow}</span><h3>{h.customTitleLine1} {h.customTitleLine2}</h3><p>{h.customText}</p></div><div><strong>{h.customPrice}</strong><ul>{h.customItems.map(item=><li key={item}><CheckCircle2 size={17}/> {item}</li>)}</ul><Link href={contact} className="st-btn st-btn-light">{h.customCta} <Arrow/></Link></div></article>
    <p className="st-note">{h.pricingNote}</p>
  </div></section>

  <section className="st-section" id="faq"><div className="container st-faq"><div><span className="st-mark" aria-hidden="true"/><span className="st-over">{h.faqOverline}</span><h2>{st.sh.faq}</h2><p>{h.faqIntro}</p><Link href={contact} className="st-btn st-btn-ghost">{h.faqLink} <Arrow/></Link></div><div className="st-faq-items">{c.faq.map((item,i)=><details key={item.question}><summary><span>{String(i+1).padStart(2,'0')}</span>{item.question}<i aria-hidden="true">+</i></summary><p>{item.answer}</p></details>)}</div></div></section>

  <section className="st-section st-section-last" id="contact"><div className="container"><div className="st-contact">
    <div className="st-contact-copy"><span className="st-mark st-mark-light" aria-hidden="true"/><h2>{st.sh.contact}</h2><p>{h.contactText}</p>
      <ul>{h.contactPoints.map(point=><li key={point}><CheckCircle2 size={18}/> {point}</li>)}</ul>
      <div className="st-contact-actions"><a href={wa} target="_blank" rel="noopener" className="st-btn st-btn-wa"><WhatsAppIcon size={18}/> WhatsApp <Arrow/></a><a href={SITE.phoneHref} className="st-btn st-btn-light"><Phone size={17}/> {t.common.phoneDisplay}</a></div>
    </div>
    <div className="st-form" id="formular"><span className="st-over">{h.formOverline}</span><h3>{h.formTitle}</h3><p>{h.formText}</p><ContactForm locale={locale}/></div>
  </div></div></section>
</main><Footer locale={locale}/></>;
}
