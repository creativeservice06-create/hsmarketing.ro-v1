import type {Metadata} from 'next';
import Link from 'next/link';
import {ArrowUpRight, Clock} from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import {ARTICLES} from '@/lib/articles';

export const metadata: Metadata = {
  title: 'Ghiduri de marketing online pentru firme',
  description: 'Ghiduri simple despre reclame pe Google, Facebook, Instagram și TikTok, magazine online și site-uri: cât costă, cum funcționează și ce greșeli să eviți.',
  alternates: {canonical: '/ghiduri/'},
};

export default function GuidesPage() {
  return <><Header/><main className="st-sv st-guides">
    <section className="st-sv-hero"><div className="container">
      <nav className="st-crumbs" aria-label="Navigare"><Link href="/">Acasă</Link><span aria-hidden="true">›</span><span>Ghiduri</span></nav>
      <span className="st-over">GHIDURI PENTRU ANTREPRENORI</span>
      <h1 className="st-sv-title st-guides-title"><span className="st-sv-title-a">Marketing online,</span> <span className="st-sv-title-b">explicat simplu.</span></h1>
      <p className="st-sv-lead">Cât costă reclamele, cum funcționează și ce greșeli să eviți. Fără termeni complicați.</p>
    </div></section>
    <section className="st-section st-section-last"><div className="container">
      <div className="st-guide-list">
        {ARTICLES.map(a => <Link key={a.slug} href={`/ghiduri/${a.slug}/`} className="st-guide-card st-reveal">
          <span className="st-guide-tag">{a.serviceLabel}</span>
          <h2>{a.title}</h2>
          <p>{a.excerpt}</p>
          <span className="st-guide-meta"><Clock size={15}/> {a.readMin} min de citit <span className="st-arr" aria-hidden="true"><ArrowUpRight size={16}/></span></span>
        </Link>)}
      </div>
    </div></section>
  </main><Footer/></>;
}
