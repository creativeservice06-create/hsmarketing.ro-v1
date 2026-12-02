import type {Metadata} from 'next';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import {CookiePreferencesButton} from '@/components/CookieConsent';
import {SITE} from '@/lib/site';
import {getUI} from '@/lib/ui';
import {localizedMetadata, pagePath, type Locale} from '@/lib/i18n';

type ForeignLocale = Exclude<Locale, 'ro'>;

const META: Record<ForeignLocale, {title: string; description: string}> = {
  en: {title: 'Cookie Policy | Hard Service', description: 'Information about the cookies used on hsmarketing.ro and how to manage your preferences for statistics and marketing.'},
  es: {title: 'Política de cookies | Hard Service', description: 'Información sobre las cookies utilizadas en hsmarketing.ro y sobre cómo gestionar tus preferencias de estadísticas y marketing.'},
  ru: {title: 'Политика использования файлов cookie | Hard Service', description: 'Информация о файлах cookie на hsmarketing.ro и о том, как управлять настройками статистики и маркетинга.'},
  it: {title: 'Informativa sui cookie | Hard Service', description: 'Informazioni sui cookie utilizzati su hsmarketing.ro e sulla gestione delle preferenze per statistiche e marketing.'},
};

export function cookieMetadata(locale: ForeignLocale): Metadata {
  return localizedMetadata({locale, ref: {kind: 'page', key: 'cookies'}, ...META[locale]});
}

export default function CookiePolicy({locale}: {locale: ForeignLocale}) {
  const t = getUI(locale);
  const contact = pagePath(locale, 'contact');
  const privacy = pagePath(locale, 'privacy');
  const phone = <a href={SITE.phoneHref}>{t.common.phoneDisplay}</a>;
  const button = <div className="legal-note"><CookiePreferencesButton label={t.cookie.settingsButton}/></div>;

  const body = {
    en: <>
      <h1>Cookie Policy</h1>
      <p>At Hard Service we respect the privacy of our visitors. This page explains how the hsmarketing.ro website uses cookies and other storage or measurement technologies.</p>
      <p><strong>Last updated:</strong> 19 October 2026</p>
      <p className="legal-note">This is a translation of the Romanian version of the policy. If there is any discrepancy, the Romanian version prevails.</p>
      <h2>1. What are cookies?</h2>
      <p>Cookies are small files saved by the browser on the user’s device. They can support the operation of a website, remember certain preferences or allow page usage to be measured.</p>
      <p>Websites can also use similar technologies, such as localStorage, which keeps information directly in the browser.</p>
      <h2>2. Which categories do we use?</h2>
      <h3>Necessary cookies and technologies</h3>
      <p>These are used for the operation of the website, security and remembering consent preferences.</p>
      <p>The visitor’s cookie choice is saved locally in the browser under the key <strong>hs-cookie-preferences-v1</strong>, using localStorage.</p>
      <p>The preference is valid for a maximum of 180 days, after which the visitor may be asked to choose again.</p>
      <h3>Statistics and analytics</h3>
      <p>With the visitor’s consent, we may use analytics tools to understand how the website is used: pages visited, interactions and overall performance.</p>
      <p>Depending on the actual configuration, these tools may include Google Analytics 4, through Google Tag Manager, and Vercel Analytics.</p>
      <h3>Marketing and advertising</h3>
      <p>With the visitor’s consent, technologies that help measure conversions and evaluate the effectiveness of advertising campaigns may be enabled.</p>
      <p>Depending on the tags installed, the providers may include Google Ads, Meta or TikTok. These integrations are not considered active merely because they are mentioned in this policy.</p>
      <h2>3. How does consent work?</h2>
      <p>On the first visit, the website shows a banner that lets you accept, reject or customise the use of optional technologies.</p>
      <ul>
        <li><strong>Essential only:</strong> does not enable the optional categories.</li>
        <li><strong>Accept all:</strong> allows the statistics and marketing categories.</li>
        <li><strong>Customise:</strong> lets you choose each optional category separately.</li>
      </ul>
      <p>Refusing optional technologies does not prevent you from accessing the pages or sending a request through the contact form.</p>
      <h2>4. How do you change your preferences?</h2>
      <p>You can change your initial choice at any time. Press the button below to reopen the consent settings.</p>
      {button}
      <p>Withdrawing consent stops the further loading of optional technologies controlled through the site’s consent system.</p>
      <p>Cookies already stored may need to be deleted from your browser settings. Withdrawing consent does not affect the lawfulness of processing carried out before the withdrawal.</p>
      <h2>5. Which external services may be involved?</h2>
      <p>Depending on the active configuration and the visitor’s preferences, the website may use services such as:</p>
      <ul>
        <li><strong>Vercel:</strong> hosting, technical operation and possibly statistics.</li>
        <li><strong>Google Tag Manager:</strong> managing analytics and marketing integrations.</li>
        <li><strong>Google Analytics:</strong> traffic analysis, if enabled.</li>
        <li><strong>Google Ads:</strong> conversion measurement, if configured.</li>
        <li><strong>Meta and TikTok:</strong> campaign measurement, only if the corresponding integrations are installed.</li>
      </ul>
      <p>Cookies, identifiers and retention periods may differ depending on the services actually enabled and the providers’ settings.</p>
      <h2>6. How do you control cookies in your browser?</h2>
      <p>Most browsers let you view, block or delete cookies and locally stored information.</p>
      <p>These options are usually found in the “Privacy”, “Security” or “Site data” sections of the browser settings.</p>
      <p>Disabling some necessary technologies may affect certain features of the website.</p>
      <h2>7. Personal data protection</h2>
      <p>Information collected through analytics and marketing tools may constitute personal data within the meaning of applicable law.</p>
      <p>For details about the controller, the legal bases for processing, the recipients of the data and your rights, see the <Link href={privacy}>Privacy Policy</Link>.</p>
      <h2>8. Contact</h2>
      <p>For questions about the use of cookies, you can contact <strong>{SITE.legalName}</strong> through the <Link href={contact}>contact form</Link> or by phone at {phone}.</p>
      <h2>9. Updates to this policy</h2>
      <p>This policy may be changed when there are changes to the technologies used, the website configuration or the applicable legislation.</p>
    </>,
    es: <>
      <h1>Política de cookies</h1>
      <p>En Hard Service respetamos la privacidad de los visitantes. Esta página explica cómo el sitio web hsmarketing.ro utiliza cookies y otras tecnologías de almacenamiento o medición.</p>
      <p><strong>Última actualización:</strong> 19 de octubre de 2026</p>
      <p className="legal-note">Esta es una traducción de la versión en rumano de la política. En caso de discrepancia, prevalece la versión en rumano.</p>
      <h2>1. ¿Qué son las cookies?</h2>
      <p>Las cookies son pequeños archivos que el navegador guarda en el dispositivo del usuario. Pueden contribuir al funcionamiento de un sitio web, recordar determinadas preferencias o permitir medir el uso de las páginas.</p>
      <p>Los sitios web también pueden utilizar tecnologías similares, como localStorage, que guarda información directamente en el navegador.</p>
      <h2>2. ¿Qué categorías utilizamos?</h2>
      <h3>Cookies y tecnologías necesarias</h3>
      <p>Se utilizan para el funcionamiento del sitio web, la seguridad y la conservación de las preferencias de consentimiento.</p>
      <p>La elección del visitante sobre las cookies se guarda localmente en el navegador con la clave <strong>hs-cookie-preferences-v1</strong>, mediante localStorage.</p>
      <p>La preferencia es válida durante un máximo de 180 días; después, se puede volver a pedir al visitante que elija.</p>
      <h3>Estadísticas y análisis</h3>
      <p>Con el consentimiento del visitante, podemos utilizar herramientas de análisis para entender cómo se usa el sitio web: páginas visitadas, interacciones y rendimiento general.</p>
      <p>Según la configuración efectiva, estas herramientas pueden incluir Google Analytics 4, a través de Google Tag Manager, y Vercel Analytics.</p>
      <h3>Marketing y publicidad</h3>
      <p>Con el consentimiento del visitante, pueden activarse tecnologías que ayudan a medir las conversiones y evaluar la eficacia de las campañas publicitarias.</p>
      <p>Según las etiquetas instaladas, los proveedores pueden incluir Google Ads, Meta o TikTok. Estas integraciones no se consideran activas solo por mencionarse en esta política.</p>
      <h2>3. ¿Cómo funciona el consentimiento?</h2>
      <p>En la primera visita, el sitio web muestra un banner con el que puedes aceptar, rechazar o personalizar el uso de las tecnologías opcionales.</p>
      <ul>
        <li><strong>Solo esenciales:</strong> no activa las categorías opcionales.</li>
        <li><strong>Aceptar todas:</strong> permite las categorías de estadísticas y marketing.</li>
        <li><strong>Personalizar:</strong> permite elegir por separado las categorías opcionales.</li>
      </ul>
      <p>Rechazar las tecnologías opcionales no impide acceder a las páginas ni enviar una solicitud mediante el formulario de contacto.</p>
      <h2>4. ¿Cómo modificas tus preferencias?</h2>
      <p>Puedes modificar tu elección inicial en cualquier momento. Pulsa el botón de abajo para volver a abrir la configuración del consentimiento.</p>
      {button}
      <p>La retirada del consentimiento detiene la carga posterior de las tecnologías opcionales controladas mediante el sistema de consentimiento del sitio.</p>
      <p>Puede que sea necesario eliminar las cookies ya almacenadas desde la configuración del navegador. La retirada del consentimiento no afecta a la licitud de los tratamientos realizados antes de dicha retirada.</p>
      <h2>5. ¿Qué servicios externos pueden intervenir?</h2>
      <p>Según la configuración activa y las preferencias del visitante, el sitio web puede utilizar servicios como:</p>
      <ul>
        <li><strong>Vercel:</strong> alojamiento, funcionamiento técnico y posibles estadísticas.</li>
        <li><strong>Google Tag Manager:</strong> gestión de las integraciones de análisis y marketing.</li>
        <li><strong>Google Analytics:</strong> análisis del tráfico, si está activado.</li>
        <li><strong>Google Ads:</strong> medición de conversiones, si está configurada.</li>
        <li><strong>Meta y TikTok:</strong> medición de campañas, solo si están instaladas las integraciones correspondientes.</li>
      </ul>
      <p>Las cookies, los identificadores y los plazos de conservación pueden variar según los servicios efectivamente activados y la configuración de los proveedores.</p>
      <h2>6. ¿Cómo controlas las cookies desde el navegador?</h2>
      <p>La mayoría de los navegadores permiten ver, bloquear o eliminar las cookies y la información almacenada localmente.</p>
      <p>Estas opciones suelen encontrarse en los apartados «Privacidad», «Seguridad» o «Datos de sitios» de la configuración del navegador.</p>
      <p>Desactivar algunas tecnologías necesarias puede afectar a determinadas funciones del sitio web.</p>
      <h2>7. Protección de datos personales</h2>
      <p>La información recogida mediante las herramientas de análisis y marketing puede constituir datos personales en el sentido de la legislación aplicable.</p>
      <p>Para más detalles sobre el responsable, las bases jurídicas del tratamiento, los destinatarios de los datos y tus derechos, consulta la <Link href={privacy}>Política de privacidad</Link>.</p>
      <h2>8. Contacto</h2>
      <p>Si tienes preguntas sobre el uso de cookies, puedes contactar con <strong>{SITE.legalName}</strong> mediante el <Link href={contact}>formulario de contacto</Link> o por teléfono en el {phone}.</p>
      <h2>9. Actualización de la política</h2>
      <p>Esta política puede modificarse cuando cambien las tecnologías utilizadas, la configuración del sitio web o la legislación aplicable.</p>
    </>,
    it: <>
      <h1>Informativa sui cookie</h1>
      <p>Hard Service rispetta la privacy dei visitatori. Questa pagina spiega come il sito web hsmarketing.ro utilizza i cookie e altre tecnologie di memorizzazione o misurazione.</p>
      <p><strong>Ultimo aggiornamento:</strong> 19 ottobre 2026</p>
      <p className="legal-note">Questa è una traduzione della versione in lingua romena dell’informativa. In caso di discrepanze, prevale la versione romena.</p>
      <h2>1. Cosa sono i cookie?</h2>
      <p>I cookie sono piccoli file salvati dal browser sul dispositivo dell’utente. Possono supportare il funzionamento di un sito, ricordare alcune preferenze o consentire la misurazione dell’utilizzo delle pagine.</p>
      <p>I siti web possono utilizzare anche tecnologie simili, come il localStorage, che conserva le informazioni direttamente nel browser.</p>
      <h2>2. Quali categorie utilizziamo?</h2>
      <h3>Cookie e tecnologie necessari</h3>
      <p>Sono utilizzati per il funzionamento del sito, la sicurezza e la conservazione delle preferenze sul consenso.</p>
      <p>La scelta del visitatore sui cookie viene salvata localmente nel browser con la chiave <strong>hs-cookie-preferences-v1</strong>, tramite localStorage.</p>
      <p>La preferenza è valida per un massimo di 180 giorni, dopodiché al visitatore può essere chiesto di scegliere di nuovo.</p>
      <h3>Statistiche e analisi</h3>
      <p>Con il consenso del visitatore, possiamo utilizzare strumenti di analisi per capire come viene usato il sito: pagine visitate, interazioni e prestazioni generali.</p>
      <p>A seconda della configurazione effettiva, questi strumenti possono includere Google Analytics 4, tramite Google Tag Manager, e Vercel Analytics.</p>
      <h3>Marketing e pubblicità</h3>
      <p>Con il consenso del visitatore, possono essere attivate tecnologie che aiutano a misurare le conversioni e a valutare l’efficacia delle campagne pubblicitarie.</p>
      <p>A seconda dei tag installati, i fornitori possono includere Google Ads, Meta o TikTok. Queste integrazioni non sono considerate attive solo perché sono menzionate in questa informativa.</p>
      <h2>3. Come funziona il consenso?</h2>
      <p>Alla prima visita, il sito mostra un banner con cui puoi accettare, rifiutare o personalizzare l’utilizzo delle tecnologie facoltative.</p>
      <ul>
        <li><strong>Solo essenziali:</strong> non attiva le categorie facoltative.</li>
        <li><strong>Accetta tutti:</strong> consente le categorie statistiche e marketing.</li>
        <li><strong>Personalizza:</strong> consente di scegliere separatamente le categorie facoltative.</li>
      </ul>
      <p>Il rifiuto delle tecnologie facoltative non impedisce di accedere alle pagine né di inviare una richiesta tramite il modulo di contatto.</p>
      <h2>4. Come modifichi le preferenze?</h2>
      <p>Puoi modificare in qualsiasi momento la scelta iniziale. Premi il pulsante qui sotto per riaprire le impostazioni del consenso.</p>
      {button}
      <p>La revoca del consenso interrompe il successivo caricamento delle tecnologie facoltative controllate tramite il sistema di consenso del sito.</p>
      <p>I cookie già memorizzati potrebbero dover essere eliminati dalle impostazioni del browser. La revoca del consenso non pregiudica la liceità dei trattamenti effettuati prima della revoca.</p>
      <h2>5. Quali servizi esterni possono essere coinvolti?</h2>
      <p>A seconda della configurazione attiva e delle preferenze del visitatore, il sito può utilizzare servizi come:</p>
      <ul>
        <li><strong>Vercel:</strong> hosting, funzionamento tecnico ed eventuali statistiche.</li>
        <li><strong>Google Tag Manager:</strong> gestione delle integrazioni di analisi e marketing.</li>
        <li><strong>Google Analytics:</strong> analisi del traffico, se attivato.</li>
        <li><strong>Google Ads:</strong> misurazione delle conversioni, se configurata.</li>
        <li><strong>Meta e TikTok:</strong> misurazione delle campagne, solo se sono installate le relative integrazioni.</li>
      </ul>
      <p>Cookie, identificatori e periodi di conservazione possono variare in base ai servizi effettivamente attivati e alle impostazioni dei fornitori.</p>
      <h2>6. Come controlli i cookie dal browser?</h2>
      <p>La maggior parte dei browser consente di visualizzare, bloccare o eliminare i cookie e le informazioni memorizzate localmente.</p>
      <p>Queste opzioni si trovano di solito nelle sezioni «Privacy», «Sicurezza» o «Dati dei siti» delle impostazioni del browser.</p>
      <p>La disattivazione di alcune tecnologie necessarie può compromettere determinate funzionalità del sito.</p>
      <h2>7. Protezione dei dati personali</h2>
      <p>Le informazioni raccolte tramite gli strumenti di analisi e marketing possono costituire dati personali ai sensi della normativa applicabile.</p>
      <p>Per i dettagli su titolare, basi giuridiche del trattamento, destinatari dei dati e diritti, consulta l’<Link href={privacy}>Informativa sulla privacy</Link>.</p>
      <h2>8. Contatti</h2>
      <p>Per domande sull’utilizzo dei cookie puoi contattare <strong>{SITE.legalName}</strong> tramite il <Link href={contact}>modulo di contatto</Link> oppure telefonicamente al numero {phone}.</p>
      <h2>9. Aggiornamento dell’informativa</h2>
      <p>Questa informativa può essere modificata in caso di cambiamenti nelle tecnologie utilizzate, nella configurazione del sito o nella normativa applicabile.</p>
    </>,
    ru: <>
      <h1>Политика использования файлов cookie</h1>
      <p>Hard Service уважает конфиденциальность посетителей. На этой странице объясняется, как сайт hsmarketing.ro использует файлы cookie и другие технологии хранения и измерения.</p>
      <p><strong>Последнее обновление:</strong> 19 октября 2026 г.</p>
      <p className="legal-note">Это перевод румынской версии политики. В случае расхождений преимущественную силу имеет румынская версия.</p>
      <h2>1. Что такое файлы cookie?</h2>
      <p>Файлы cookie — это небольшие файлы, которые браузер сохраняет на устройстве пользователя. Они могут обеспечивать работу сайта, запоминать некоторые настройки или позволять измерять использование страниц.</p>
      <p>Сайты также могут использовать похожие технологии, например localStorage, которая хранит информацию прямо в браузере.</p>
      <h2>2. Какие категории мы используем?</h2>
      <h3>Необходимые файлы cookie и технологии</h3>
      <p>Они используются для работы сайта, безопасности и сохранения выбора, связанного с согласием.</p>
      <p>Выбор посетителя в отношении cookie сохраняется локально в браузере под ключом <strong>hs-cookie-preferences-v1</strong> с помощью localStorage.</p>
      <p>Выбор действует не более 180 дней, после чего посетителю может быть предложено выбрать снова.</p>
      <h3>Статистика и аналитика</h3>
      <p>С согласия посетителя мы можем использовать инструменты аналитики, чтобы понимать, как используется сайт: посещённые страницы, взаимодействия и общая производительность.</p>
      <p>В зависимости от фактической настройки к этим инструментам могут относиться Google Analytics 4 через Google Tag Manager и Vercel Analytics.</p>
      <h3>Маркетинг и реклама</h3>
      <p>С согласия посетителя могут включаться технологии, которые помогают измерять конверсии и оценивать эффективность рекламных кампаний.</p>
      <p>В зависимости от установленных тегов поставщиками могут быть Google Ads, Meta или TikTok. Упоминание этих интеграций в политике не означает, что они активны.</p>
      <h2>3. Как работает согласие?</h2>
      <p>При первом посещении сайт показывает баннер, где можно принять, отклонить или настроить использование дополнительных технологий.</p>
      <ul>
        <li><strong>Только необходимые:</strong> дополнительные категории не включаются.</li>
        <li><strong>Принять все:</strong> разрешаются категории статистики и маркетинга.</li>
        <li><strong>Настроить:</strong> можно выбрать дополнительные категории по отдельности.</li>
      </ul>
      <p>Отказ от дополнительных технологий не мешает просматривать страницы или отправлять заявку через форму обратной связи.</p>
      <h2>4. Как изменить настройки?</h2>
      <p>Вы можете изменить свой выбор в любое время. Нажмите кнопку ниже, чтобы снова открыть настройки согласия.</p>
      {button}
      <p>Отзыв согласия останавливает дальнейшую загрузку дополнительных технологий, управляемых системой согласия сайта.</p>
      <p>Уже сохранённые файлы cookie может потребоваться удалить в настройках браузера. Отзыв согласия не влияет на законность обработки, выполненной до отзыва.</p>
      <h2>5. Какие внешние сервисы могут использоваться?</h2>
      <p>В зависимости от активной настройки и выбора посетителя сайт может использовать такие сервисы, как:</p>
      <ul>
        <li><strong>Vercel:</strong> хостинг, техническая работа и, возможно, статистика.</li>
        <li><strong>Google Tag Manager:</strong> управление интеграциями аналитики и маркетинга.</li>
        <li><strong>Google Analytics:</strong> анализ трафика, если включён.</li>
        <li><strong>Google Ads:</strong> измерение конверсий, если настроено.</li>
        <li><strong>Meta и TikTok:</strong> измерение кампаний, только если установлены соответствующие интеграции.</li>
      </ul>
      <p>Файлы cookie, идентификаторы и сроки хранения могут различаться в зависимости от фактически включённых сервисов и настроек поставщиков.</p>
      <h2>6. Как управлять cookie в браузере?</h2>
      <p>Большинство браузеров позволяют просматривать, блокировать или удалять файлы cookie и локально сохранённую информацию.</p>
      <p>Обычно эти параметры находятся в разделах «Конфиденциальность», «Безопасность» или «Данные сайтов» в настройках браузера.</p>
      <p>Отключение некоторых необходимых технологий может повлиять на отдельные функции сайта.</p>
      <h2>7. Защита персональных данных</h2>
      <p>Информация, собранная с помощью инструментов аналитики и маркетинга, может являться персональными данными в смысле применимого законодательства.</p>
      <p>Подробнее об операторе, правовых основаниях обработки, получателях данных и ваших правах — в <Link href={privacy}>Политике конфиденциальности</Link>.</p>
      <h2>8. Контакты</h2>
      <p>По вопросам использования файлов cookie вы можете связаться с <strong>{SITE.legalName}</strong> через <Link href={contact}>форму обратной связи</Link> или по телефону {phone}.</p>
      <h2>9. Обновление политики</h2>
      <p>Эта политика может изменяться при изменении используемых технологий, настроек сайта или применимого законодательства.</p>
    </>,
  }[locale];

  return <>
    <Header locale={locale}/>
    <main className="legal-page"><div className="container legal-body">{body}</div></main>
    <Footer locale={locale}/>
  </>;
}
