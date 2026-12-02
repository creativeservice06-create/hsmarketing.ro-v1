import type {ReactNode} from 'react';

/** Versiunea RU a site-ului: setează <html lang="ru"> încă de la prima încărcare. */
export default function LocaleLayout({children}:{children:ReactNode}){
  return <>
    <script dangerouslySetInnerHTML={{__html:"document.documentElement.lang='ru'"}}/>
    <div lang="ru">{children}</div>
  </>;
}
