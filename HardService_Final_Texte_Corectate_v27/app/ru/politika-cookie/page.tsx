import CookiePolicy,{cookieMetadata} from '@/components/legal/CookiePolicy';
export const metadata=cookieMetadata('ru');
export default function Page(){return <CookiePolicy locale="ru"/>}
