import type {Metadata} from 'next';
import HomePage from '@/components/pages/HomePage';
import {getUI} from '@/lib/ui';
import {languageAlternates} from '@/lib/i18n';

const t=getUI('ro').home;

export const metadata:Metadata={
  title:{absolute:t.metaTitle},
  description:t.metaDescription,
  alternates:{canonical:'/',languages:languageAlternates({kind:'page',key:'home'})}
};

export default function Home(){return <HomePage locale="ro"/>}
