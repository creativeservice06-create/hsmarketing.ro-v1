'use client';
import {useEffect} from 'react';
import {usePathname} from 'next/navigation';
import {localeFromPath} from '@/lib/i18n';

/** Ține atributul <html lang> sincronizat cu limba paginii (ro, en, es, it). */
export default function HtmlLang(){
  const pathname=usePathname();
  useEffect(()=>{document.documentElement.lang=localeFromPath(pathname);},[pathname]);
  return null;
}
