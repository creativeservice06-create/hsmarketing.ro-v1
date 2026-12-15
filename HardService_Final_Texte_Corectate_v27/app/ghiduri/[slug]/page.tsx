import type {Metadata} from 'next';
import Link from 'next/link';
import {notFound} from 'next/navigation';
import {ArrowUpRight, CheckCircle2, Clock, Phone} from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ContactForm from '@/components/ContactForm';
import {WhatsAppIcon, whatsappHref} from '@/components/WhatsApp';
import {ARTICLES, articleBySlug} from '@/lib/articles';
import {SITE, SERVICES} from '@/lib/site';

export function generateStaticParams() { return ARTICLES.map(a => ({slug: a.slug})); }
export const dynamicParams = false;

export async function generateMetadata({params}: {params: Promise<{slug: string}>}): Promise<Metadata> {
  const {slug} = await params; const a = articleBySlug(slug); if (!a) return {};
  const url = `/ghiduri/${a.slug}/`;
  return {title: {absolute: a.seoTitle.length > 48 ? a.seoTitle : `${a.seoTitle} | Hard Service`}, description: a.description, alternates: {canonical: url},
    openGraph: {type: 'article', title: a.seoTitle, description: a.description, url: `${SITE.url}${url}`, images: [{url: '/og-hard-service-v4.jpg', width: 1200, height: 630}]}};
}

const fmt = (d: string) => new Date(d).toLocaleDateString('ro-RO', {day: 'numeric', month: 'long', year: 'numeric'});

export default async function ArticlePage({params}: {params: Promise<{slug: string}>}) {
  const {slug} = await params; const a = articleBySlug(slug); if (!a) notFound();
  const url = `${SITE.url}/ghiduri/${a.slug}/`;
  const svc = SERVICES.find(s => s.slug === a.service);
  const others = ARTICLES.filter(x => x.slug !== a.slug);
  const Arrow = () => <span className="st-arr" aria-hidden="true"><ArrowUpRight size={16}/></span>;
  const schema = [
    {'@context': 'https://schema.org', '@type': 'Article', headline: a.title, description: a.description, datePublished: a.date, dateModified: a.date, inLanguage: 'ro-RO', mainEntityOfPage: url,
      author: {'@type': 'Organization', name: 'Hard Service', url: SITE.url}, publisher: {'@id': `${SITE.url}/#organization`}, image: `${SITE.url}/og-hard-service-v4.jpg`},
    {'@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: a.faq.map(f => ({'@type': 'Question', name: f.q, acceptedAnswer: {'@type': 'Answer', text: f.a}}))},
    {'@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      {'@type': 'ListItem', position: 1, name: 'Acasă', item: `${SITE.url}/`},
      {'@type': 'ListItem', position: 2, name: 'Ghiduri', item: `${SITE.url}/ghiduri/`},
      {'@type': 'ListItem', position: 3, name: a.title, item: url}]},
  ];
  return <><Header/><main className="st-sv st-article">
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(schema)}}/>
    <section className="st-sv-hero st-article-hero"><div className="container st-article-wrap">
      <nav className="st-crumbs" aria-label="Navigare"><Link href="/">Acasă</Link><span aria-hidden="true">›</span><Link href="/ghiduri/">Ghiduri</Link></nav>
      <span className="st-over">{a.serviceLabel.toUpperCase()}</span>
      <h1 className="st-article-title">{a.title}</h1>
      <p className="st-article-meta"><Clock size={15}/> {a.readMin} min de citit · {fmt(a.date)}</p>
      <p className="st-article-intro">{a.intro}</p>
    </div></section>
    <section className="st-section"><div className="container st-article-wrap st-article-body">
      {a.blocks.map(b => <div key={b.h2} className="st-article-block">
        <h2>{b.h2}</h2>
        {b.p?.map((t, i) => <p key={i}>{t}</p>)}
        {b.list && <ul>{b.list.map(t => <li key={t}><CheckCircle2 size={18}/><span>{t}</span></li>)}</ul>}
      </div>)}
      {svc && <aside className="st-article-cta">
        <div><span className="st-over st-over-light">VREI SĂ NE OCUPĂM NOI?</span><strong>{svc.short}</strong><p>{svc.priceNote}</p></div>
        <div className="st-article-cta-actions"><Link href={`/${svc.slug}/`} className="st-btn st-btn-light">Servicii {svc.name} <Arrow/></Link><a href="#formular" className="st-btn st-btn-ghost-light">Cere ofertă <Arrow/></a></div>
      </aside>}
      <div className="st-article-block"><h2>Întrebări frecvente</h2>
        <div className="st-faq-items">{a.faq.map((f, i) => <details key={f.q}><summary><span>{String(i + 1).padStart(2, '0')}</span>{f.q}<i aria-hidden="true">+</i></summary><p>{f.a}</p></details>)}</div>
      </div>
      <div className="st-article-block"><h2>Alte ghiduri</h2>
        <div className="st-guide-list st-guide-list-sm">{others.map(o => <Link key={o.slug} href={`/ghiduri/${o.slug}/`} className="st-guide-card"><span className="st-guide-tag">{o.serviceLabel}</span><h3>{o.title}</h3><span className="st-guide-meta"><Clock size={15}/> {o.readMin} min <Arrow/></span></Link>)}</div>
      </div>
    </div></section>
    <section className="st-section st-section-last" id="cerere-oferta"><div className="container"><div className="st-contact">
      <div className="st-contact-copy"><span className="st-mark st-mark-light" aria-hidden="true"/><h2>Ai o întrebare despre afacerea ta?</h2><p>Spune-ne pe scurt ce vinzi și ce vrei să obții. Te sunăm noi, fără obligații.</p>
        <div className="st-contact-actions"><a href={whatsappHref('Bună ziua! Am citit un ghid pe hsmarketing.ro și aș dori o ofertă.')} target="_blank" rel="noopener" className="st-btn st-btn-wa"><WhatsAppIcon size={18}/> WhatsApp <Arrow/></a><a href={SITE.phoneHref} className="st-btn st-btn-light"><Phone size={17}/> {SITE.phone}</a></div>
      </div>
      <div className="st-form" id="formular"><span className="st-over">FORMULAR DE OFERTĂ</span><h3>Cere o ofertă gratuită</h3><p>Completează datele și o scurtă descriere.</p><ContactForm initialService={svc?.name}/></div>
    </div></div></section>
  </main><Footer/></>;
}
