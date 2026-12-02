import type {ReactNode} from 'react';

/** Versiunea IT a site-ului: setează <html lang="it"> încă de la prima încărcare. */
export default function LocaleLayout({children}:{children:ReactNode}){
  return <>
    <script dangerouslySetInnerHTML={{__html:"document.documentElement.lang='it'"}}/>
    <div lang="it">{children}</div>
  </>;
}
