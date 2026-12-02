import type {Metadata} from 'next';
import HomePage from '@/components/pages/HomePage';
import {getUI} from '@/lib/ui';
import {localizedMetadata} from '@/lib/i18n';

const t=getUI('it').home;
export const metadata:Metadata=localizedMetadata({locale:'it',ref:{kind:'page',key:'home'},title:t.metaTitle,description:t.metaDescription});
export default function Home(){return <HomePage locale="it"/>}
