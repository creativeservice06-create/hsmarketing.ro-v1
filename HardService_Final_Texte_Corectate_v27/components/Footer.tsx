import Link from 'next/link';
import {ArrowUpRight, Clock3, Mail, Phone} from 'lucide-react';
import PartnerBadges from '@/components/PartnerBadges';
import {WhatsAppIcon, whatsappHref} from '@/components/WhatsApp';
import {SITE} from '@/lib/site';
import { CookiePreferencesButton } from '@/components/CookieConsent';
import {getUI} from '@/lib/ui';
import {homePath, pagePath, servicePath, type Locale} from '@/lib/i18n';

export default function Footer({locale='ro'}:{locale?:Locale}){const t=getUI(locale),f=t.footer;const wa=whatsappHref(t.dock.whatsappMessage);return <footer className="hs-footer hs-footer-v2">
  <div className="container hs-footer-cta">
    <div className="hs-footer-cta-copy"><h2>{f.ctaTitle}</h2><p>{f.ctaText}</p><span className="hs-footer-cta-reply"><Clock3 size={16}/>{f.ctaReply}</span></div>
    <div className="hs-footer-cta-actions">
      <Link href={pagePath(locale,'contact')} className="hs-fcta hs-fcta-offer"><Mail size={18}/><span>{f.offer}</span><ArrowUpRight size={17}/></Link>
      <a href={wa} target="_blank" rel="noopener" className="hs-fcta hs-fcta-wa"><WhatsAppIcon size={18}/><span>WhatsApp</span></a>
      <a href={SITE.phoneHref} className="hs-fcta hs-fcta-call"><Phone size={18}/><span>{t.common.phoneDisplay}</span></a>
    </div>
  </div>
  <div className="container hs-footer-main">
    <div className="hs-footer-about">
      <Link href={homePath(locale)} className="hs-wordmark hs-wordmark-footer" aria-label={f.homeAria}><span>HARD <span>SERVICE</span></span><small>{t.header.tagline}</small></Link>
      <p>{f.about}</p>
      <PartnerBadges small locale={locale}/>
    </div>
    <nav className="hs-footer-col" aria-label={f.promotion}><h3>{f.promotion}</h3><Link href={servicePath(locale,'google-ads')}>Google Ads</Link><Link href={servicePath(locale,'facebook-instagram-ads')}>{f.facebookInstagram}</Link><Link href={servicePath(locale,'tiktok-ads')}>TikTok Ads</Link><Link href={servicePath(locale,'tracking-conversii')}>{f.ga4}</Link></nav>
    <nav className="hs-footer-col" aria-label={f.websiteCompany}><h3>{f.websiteCompany}</h3><Link href={servicePath(locale,'creare-site')}>{f.website}</Link><Link href={servicePath(locale,'magazin-online')}>{f.store}</Link>{locale==='ro'&&<Link href="/magazin-online-la-cheie/">Magazin online la cheie</Link>}<Link href={servicePath(locale,'seo-tehnic')}>{f.seo}</Link><Link href={homePath(locale,'#proiecte')}>{f.portfolio}</Link><Link href={homePath(locale,'#faq')}>{f.faq}</Link></nav>
    <div className="hs-footer-col hs-footer-contact"><h3>{f.talk}</h3><a href={SITE.phoneHref}><Phone size={16}/>{t.common.phoneDisplay}</a><a href={wa} target="_blank" rel="noopener" className="hs-footer-wa"><WhatsAppIcon size={16}/>WhatsApp</a><div className="hs-footer-company"><strong>{SITE.legalName}</strong><span>{locale==='ro'?'CUI':t.contact.companyId} {SITE.cui}</span><span>{f.availability}</span></div></div>
  </div>
  <div className="hs-footer-bottom-wrap"><div className="container hs-footer-bottom"><span>© {new Date().getFullYear()} {SITE.legalName}. {f.rights}</span><div><Link href={pagePath(locale,'privacy')}>{f.privacy}</Link><Link href={pagePath(locale,'cookies')}>{f.cookies}</Link><CookiePreferencesButton label={t.cookie.settingsButton} /><Link href={homePath(locale,'#top')}>{f.backTop}</Link></div></div></div>
</footer>}
