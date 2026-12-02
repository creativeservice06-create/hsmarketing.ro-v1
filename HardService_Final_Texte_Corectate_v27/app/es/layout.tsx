import type {ReactNode} from 'react';

/** Versiunea ES a site-ului: setează <html lang="es"> încă de la prima încărcare. */
export default function LocaleLayout({children}:{children:ReactNode}){
  return <>
    <script dangerouslySetInnerHTML={{__html:"document.documentElement.lang='es'"}}/>
    <div lang="es">{children}</div>
  </>;
}
