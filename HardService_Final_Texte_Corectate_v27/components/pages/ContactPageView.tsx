import {CheckCircle2,Phone} from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ContactForm from '@/components/ContactForm';
import {WhatsAppIcon, whatsappHref} from '@/components/WhatsApp';
import {SITE} from '@/lib/site';
import {getUI} from '@/lib/ui';
import type {Locale} from '@/lib/i18n';

export default function ContactPageView({locale}:{locale:Locale}){
  const t=getUI(locale),c=t.contact;
  return <><Header locale={locale}/><main><section className="hs-contact-section hs-contact-page"><div className="container hs-contact-grid"><div className="hs-contact-lead"><span className="hs-overline">{c.overline}</span><h1>{c.title}</h1><p>{c.text}</p><div className="hs-contact-points">{c.points.map(point=><span key={point}><CheckCircle2 size={19}/> {point}</span>)}</div><div className="hs-contact-quick"><a className="hs-contact-phone" href={SITE.phoneHref}><Phone size={19}/>{t.common.phoneDisplay}</a><a className="hs-contact-wa" href={whatsappHref(t.dock.whatsappMessage)} target="_blank" rel="noopener"><WhatsAppIcon size={19}/>{t.dock.whatsappAria}</a></div><p className="hs-contact-company">{SITE.legalName} · {c.companyId} {SITE.cui}</p></div><div className="hs-contact-form-wrap" id="formular"><div className="hs-form-heading"><span>{c.formOverline}</span><h2>{c.formTitle}</h2><p>{c.formText}</p></div><ContactForm locale={locale}/></div></div></section></main><Footer locale={locale}/></>;
}
