import type {ReactNode} from 'react';

/** Versiunea EN a site-ului: setează <html lang="en"> încă de la prima încărcare. */
export default function LocaleLayout({children}:{children:ReactNode}){
  return <>
    <script dangerouslySetInnerHTML={{__html:"document.documentElement.lang='en'"}}/>
    <div lang="en">{children}</div>
  </>;
}
