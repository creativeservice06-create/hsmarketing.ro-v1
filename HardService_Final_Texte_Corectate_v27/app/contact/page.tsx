import type {Metadata} from 'next';
import ContactPageView from '@/components/pages/ContactPageView';
import {getUI} from '@/lib/ui';
import {languageAlternates} from '@/lib/i18n';
const t=getUI('ro').contact;
export const metadata:Metadata={title:{absolute:t.metaTitle},description:t.metaDescription,alternates:{canonical:'/contact/',languages:languageAlternates({kind:'page',key:'contact'})}};
export default function ContactPage(){return <ContactPageView locale="ro"/>}
