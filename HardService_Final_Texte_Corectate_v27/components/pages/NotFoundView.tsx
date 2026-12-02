'use client';
import Link from 'next/link';
import {usePathname} from 'next/navigation';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import {getUI} from '@/lib/ui';
import {homePath,localeFromPath} from '@/lib/i18n';

/** Pagina 404 afișată în limba din adresă (/en/..., /es/..., /it/... sau română). */
export default function NotFoundView(){
  const locale=localeFromPath(usePathname());
  const t=getUI(locale).notFound;
  return <><Header locale={locale}/><main className="container notfound"><h1>{t.title}</h1><p>{t.text}</p><Link className="btn btn-blue" href={homePath(locale)}>{t.back}</Link></main><Footer locale={locale}/></>;
}
