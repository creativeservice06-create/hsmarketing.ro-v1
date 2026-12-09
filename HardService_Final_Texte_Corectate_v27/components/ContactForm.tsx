'use client';
import {FormEvent, useState} from 'react';
import Link from 'next/link';
import {ArrowUpRight, Loader2, CheckCircle2, AlertCircle} from 'lucide-react';
import {SITE} from '@/lib/site';
import {serviceList} from '@/lib/serviceNames';
import {getUI} from '@/lib/ui';
import {pagePath, type Locale} from '@/lib/i18n';
import {getStudioText} from '@/lib/ui/studio';

export default function ContactForm({initialService='',locale='ro'}:{initialService?:string;locale?:Locale}){
  const [busy,setBusy]=useState(false);
  const [result,setResult]=useState<{ok:boolean;message:string}|null>(null);
  const t=getUI(locale).form;
  const phone=getUI(locale).common.phoneDisplay;
  const services=serviceList(locale);
  const st=getStudioText(locale);
  const sr=(x:string)=><span className="sr-only">{x}</span>;
  async function send(e:FormEvent<HTMLFormElement>){
    e.preventDefault(); if(busy)return;
    const form=e.currentTarget;
    const data=Object.fromEntries(new FormData(form).entries());
    if(data.consent!=='on')return setResult({ok:false,message:t.consentRequired});
    setBusy(true);setResult(null);
    try{
      const resp=await fetch('/api/contact',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...data,limba:locale})});
      const json=await resp.json().catch(()=>({}));
      if(!resp.ok)throw new Error(json.error||t.sendFailed);
      setResult({ok:true,message:t.success});form.reset();
    }catch(err){setResult({ok:false,message:err instanceof Error?err.message:t.genericError});}
    finally{setBusy(false);}
  }
  return <form className="contact-form st-cform" onSubmit={send} noValidate={false}>
    <div className="form-grid"><label>{sr(t.lastName)}<input name="nume" required maxLength={100} autoComplete="family-name" placeholder={t.lastName}/></label><label>{sr(t.firstName)}<input name="prenume" required maxLength={100} autoComplete="given-name" placeholder={t.firstName}/></label></div>
    <label>{sr(t.phone)}<input name="telefon" required type="tel" maxLength={50} autoComplete="tel" placeholder={`${t.phone} (${t.phonePlaceholder})`}/></label>
    <label>{sr(t.email)}<input name="email" required type="email" maxLength={200} autoComplete="email" placeholder={`${t.email} (${t.emailPlaceholder})`}/></label>
    <fieldset className="st-chips"><legend>{st.formServicesLabel}</legend>{services.map(s=><label key={s.slug} className="st-chip"><input type="radio" name="serviciu" value={s.name} defaultChecked={initialService===s.name}/><span>{s.name}</span></label>)}<label className="st-chip"><input type="radio" name="serviciu" value={t.multipleServices} defaultChecked={initialService===t.multipleServices}/><span>{t.multipleServices}</span></label></fieldset>
    <label>{sr(t.message)}<textarea name="mesaj" required minLength={10} maxLength={5000} rows={4} placeholder={t.message}/></label>
    <div className="honeypot" aria-hidden="true"><label>Website <input name="website" tabIndex={-1} autoComplete="off"/></label></div>
    <label className="form-consent"><input type="checkbox" name="consent" required/><span>{t.consentBefore}<Link href={pagePath(locale,'privacy')} target="_blank">{t.consentLink}</Link>{t.consentAfter}</span></label>
    <button className="st-btn st-btn-primary st-submit" type="submit" disabled={busy}>{busy?<><Loader2 className="spin" size={18}/> {t.sending}</>:<><span>{t.submit}</span><span className="st-arr" aria-hidden="true"><ArrowUpRight size={17}/></span></>}</button>
    <p className="st-form-free">{st.formFree}</p>
    {result&&<div role="status" className={`form-result ${result.ok?'form-ok':'form-error'}`}>{result.ok?<CheckCircle2 size={19}/>:<AlertCircle size={19}/>}<span>{result.message} {!result.ok&&<a href={SITE.phoneHref}>{t.callLabel} {phone}</a>}</span></div>}
  </form>
}
