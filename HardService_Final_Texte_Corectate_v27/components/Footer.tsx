import Link from 'next/link';
import {Phone} from 'lucide-react';
import {getStudioText} from '@/lib/ui/studio';
import {serviceList} from '@/lib/serviceNames';
import PartnerBadges from '@/components/PartnerBadges';
import {WhatsAppIcon, whatsappHref} from '@/components/WhatsApp';
import {SITE} from '@/lib/site';
import { CookiePreferencesButton } from '@/components/CookieConsent';
import {getUI} from '@/lib/ui';
import {homePath, pagePath, servicePath, type Locale} from '@/lib/i18n';

export default function Footer({locale='ro'}:{locale?:Locale}){const t=getUI(locale),f=t.footer;const wa=whatsappHref(t.dock.whatsappMessage);const st=getStudioText(locale);const services=serviceList(locale);return <footer className="hs-footer st-footer">
  <div className="container"><div className="st-footer-card">
    <div className="st-footer-top">
      <div className="st-footer-brand">
        <Link href={homePath(locale)} className="hs-wordmark hs-wordmark-footer" aria-label={f.homeAria}><span>HARD <span>SERVICE</span></span><small>{t.header.tagline}</small></Link>
        <p>{f.about}</p>
        <PartnerBadges small locale={locale}/>
      </div>
      <nav className="st-footer-links" aria-label={st.servicesBar}><span className="st-footer-label">{st.servicesBar}</span>{services.map(sv=><Link key={sv.slug} href={servicePath(locale,sv.slug)}>{sv.name}</Link>)}{locale==='ro'&&<Link href="/magazin-online-la-cheie/">Magazin online la cheie</Link>}</nav>
      <div className="st-footer-contact">
        <a href={SITE.phoneHref} className="st-footer-pill"><Phone size={18}/>{t.common.phoneDisplay}</a>
        <a href={wa} target="_blank" rel="noopener" className="st-footer-pill is-wa"><WhatsAppIcon size={18}/>WhatsApp</a>
        <div className="st-footer-company"><strong>{SITE.legalName}</strong><span>{locale==='ro'?'CUI':t.contact.companyId} {SITE.cui}</span><span>{f.availability}</span></div>
      </div>
    </div>
    <div className="st-footer-bottom"><span>© {new Date().getFullYear()} {SITE.legalName}. {f.rights}</span><div><Link href={pagePath(locale,'privacy')}>{f.privacy}</Link><Link href={pagePath(locale,'cookies')}>{f.cookies}</Link><CookiePreferencesButton label={t.cookie.settingsButton} /></div></div>
  </div></div>
</footer>}
