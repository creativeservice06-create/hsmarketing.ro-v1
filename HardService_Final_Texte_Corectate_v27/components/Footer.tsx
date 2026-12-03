import Link from 'next/link';
import {ArrowUpRight, Phone} from 'lucide-react';
import PartnerBadges from '@/components/PartnerBadges';
import {WhatsAppIcon, whatsappHref} from '@/components/WhatsApp';
import {SITE} from '@/lib/site';
import { CookiePreferencesButton } from '@/components/CookieConsent';
import {getUI} from '@/lib/ui';
import {homePath, pagePath, servicePath, type Locale} from '@/lib/i18n';

export default function Footer({locale='ro'}:{locale?:Locale}){const t=getUI(locale),f=t.footer;return <footer className="hs-footer">
  <div className="container hs-footer-main">
    <div className="hs-footer-about">
      <Link href={homePath(locale)} className="hs-wordmark hs-wordmark-footer" aria-label={f.homeAria}><span>HARD <span>SERVICE</span></span><small>{t.header.tagline}</small></Link>
      <p>{f.about}</p>
      <PartnerBadges small locale={locale}/>
    </div>
    <div className="hs-footer-col"><h3>{f.promotion}</h3><Link href={servicePath(locale,'google-ads')}>Google Ads</Link><Link href={servicePath(locale,'facebook-instagram-ads')}>{f.facebookInstagram}</Link><Link href={servicePath(locale,'tiktok-ads')}>TikTok Ads</Link><Link href={servicePath(locale,'tracking-conversii')}>{f.ga4}</Link></div>
    <div className="hs-footer-col"><h3>{f.websiteCompany}</h3><Link href={servicePath(locale,'creare-site')}>{f.website}</Link><Link href={servicePath(locale,'magazin-online')}>{f.store}</Link>{locale==='ro'&&<Link href="/magazin-online-la-cheie/">Magazin online la cheie</Link>}<Link href={servicePath(locale,'seo-tehnic')}>{f.seo}</Link><Link href={homePath(locale,'#proiecte')}>{f.portfolio}</Link><Link href={homePath(locale,'#faq')}>{f.faq}</Link></div>
    <div className="hs-footer-col hs-footer-contact"><h3>{f.talk}</h3><a href={SITE.phoneHref}><Phone size={17}/>{t.common.phoneDisplay}</a><a href={whatsappHref(t.dock.whatsappMessage)} target="_blank" rel="noopener" className="hs-footer-wa"><WhatsAppIcon size={17}/>WhatsApp</a><Link href={pagePath(locale,'contact')} className="hs-footer-offer">{f.offer} <ArrowUpRight size={17}/></Link><span>{SITE.legalName}</span><span>{locale==='ro'?'CUI':t.contact.companyId} {SITE.cui}</span><span>{f.availability}</span></div>
  </div>
  <div className="container hs-footer-bottom"><span>© {new Date().getFullYear()} {SITE.legalName}. {f.rights}</span><div><Link href={pagePath(locale,'privacy')}>{f.privacy}</Link><Link href={pagePath(locale,'cookies')}>{f.cookies}</Link><CookiePreferencesButton label={t.cookie.settingsButton} /><Link href={homePath(locale,'#top')}>{f.backTop}</Link></div></div>
</footer>}
