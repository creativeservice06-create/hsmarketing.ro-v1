import type {Metadata} from 'next';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import {SITE} from '@/lib/site';
import {getUI} from '@/lib/ui';
import {localizedMetadata, pagePath, type Locale} from '@/lib/i18n';

type ForeignLocale = Exclude<Locale, 'ro'>;

const META: Record<ForeignLocale, {title: string; description: string}> = {
  en: {title: 'Privacy Policy | Hard Service', description: 'How Hard Service collects, uses and protects the personal data submitted through the hsmarketing.ro website.'},
  es: {title: 'Política de privacidad | Hard Service', description: 'Cómo Hard Service recoge, utiliza y protege los datos personales enviados a través del sitio web hsmarketing.ro.'},
  ru: {title: 'Политика конфиденциальности | Hard Service', description: 'Как Hard Service собирает, использует и защищает персональные данные, переданные через сайт hsmarketing.ro.'},
  it: {title: 'Informativa sulla privacy | Hard Service', description: 'Come Hard Service raccoglie, utilizza e protegge i dati personali trasmessi tramite il sito web hsmarketing.ro.'},
};

export function privacyMetadata(locale: ForeignLocale): Metadata {
  return localizedMetadata({locale, ref: {kind: 'page', key: 'privacy'}, ...META[locale]});
}

export default function PrivacyPolicy({locale}: {locale: ForeignLocale}) {
  const contact = pagePath(locale, 'contact');
  const cookies = pagePath(locale, 'cookies');
  const phone = <a href={SITE.phoneHref}>{getUI(locale).common.phoneDisplay}</a>;
  const anspdcp = (label: string) => <a href="https://www.dataprotection.ro/" target="_blank" rel="noopener noreferrer">{label}</a>;

  const body = {
    en: <>
      <h1>Privacy Policy</h1>
      <p>Protecting your personal data matters to Hard Service. This policy explains how we collect and process the information submitted through the hsmarketing.ro website and the rights you have under Regulation (EU) 2016/679 (GDPR).</p>
      <p><strong>Last updated:</strong> 19 October 2026</p>
      <p className="legal-note">This is a translation of the Romanian version of the policy. If there is any discrepancy, the Romanian version prevails.</p>
      <h2>1. Who processes the personal data?</h2>
      <p>The data controller is <strong>{SITE.legalName}</strong>, tax ID (CUI) {SITE.cui}, which operates the hsmarketing.ro website under the trade name Hard Service.</p>
      <p>For questions about the processing of personal data, you can contact us through the <Link href={contact}>contact form</Link> or by phone at {phone}.</p>
      <h2>2. What data do we collect?</h2>
      <p>When you fill in the contact form or request a quote, we may process the following information:</p>
      <ul>
        <li>First name and last name.</li>
        <li>Email address.</li>
        <li>Phone number.</li>
        <li>The service you are asking about.</li>
        <li>Your message and any other information you provide voluntarily.</li>
      </ul>
      <p>While you use the website, technical providers may also process information such as your IP address, browser type, time of access or data needed for the security and operation of the site.</p>
      <p>Please do not include in the form any sensitive information that is not necessary for your request.</p>
      <h2>3. Why do we use this data?</h2>
      <p>The data submitted is used to:</p>
      <ul>
        <li>Receive and review quote requests.</li>
        <li>Contact the people who ask us for services.</li>
        <li>Prepare quotes and commercial proposals.</li>
        <li>Manage communication with potential clients.</li>
        <li>Protect the website against abuse and unauthorised access.</li>
        <li>Analyse traffic and measure campaigns, when these technologies are enabled on the basis of consent.</li>
      </ul>
      <h2>4. Legal basis for processing</h2>
      <p>Depending on the purpose, the processing may rely on the following legal bases:</p>
      <ul>
        <li><strong>Art. 6(1)(b) GDPR:</strong> taking steps at your request before entering into a contract, such as preparing a quote.</li>
        <li><strong>Art. 6(1)(f) GDPR:</strong> our legitimate interest in website security, preventing abuse and managing communications, under the conditions laid down by law.</li>
        <li><strong>Art. 6(1)(a) GDPR:</strong> consent for optional analytics and marketing technologies.</li>
      </ul>
      <h2>5. Who may the data be shared with?</h2>
      <p>The data may be processed by the technical providers used for running the website, hosting, sending emails and security.</p>
      <p>The website is hosted on Vercel infrastructure, and requests submitted through the form are sent via the email service configured for Hard Service.</p>
      <p>If the visitor accepts the optional technologies, data about the use of the site may also be processed by the analytics or advertising providers actually configured, such as Google services.</p>
      <p>Depending on the providers, some processing may involve data transfers outside the European Economic Area, under the conditions and with the safeguards provided by applicable law.</p>
      <h2>6. How long do we keep the data?</h2>
      <p>Data from quote requests is kept for the period needed to review and resolve the request. After that, some information may be kept where this is necessary to comply with legal obligations or to defend legal rights.</p>
      <p>The actual period depends on the purpose of the processing, whether there is a contractual relationship and the applicable legal obligations. Data that is no longer needed must be deleted or anonymised.</p>
      <h2>7. How do we protect the data?</h2>
      <p>We use HTTPS connections and technical and organisational measures designed to protect data. Access to the information submitted through the form must be limited to authorised persons and to the providers involved in delivering the services.</p>
      <h2>8. What are your rights?</h2>
      <p>Under the GDPR, you may have the following rights:</p>
      <ul>
        <li>The right of access to your personal data.</li>
        <li>The right to have inaccurate data rectified.</li>
        <li>The right to erasure, where applicable.</li>
        <li>The right to restriction of processing.</li>
        <li>The right to object, under the conditions laid down by law.</li>
        <li>The right to data portability, where applicable.</li>
        <li>The right to withdraw consent.</li>
        <li>The right to lodge a complaint with the competent data protection authority.</li>
      </ul>
      <p>To exercise these rights, send us a request through the <Link href={contact}>contact page</Link>.</p>
      <p>You can also contact the Romanian National Supervisory Authority for Personal Data Processing (ANSPDCP) through its {anspdcp('official website')}.</p>
      <h2>9. Cookies and analytics technologies</h2>
      <p>The website may use technologies necessary for its operation and, with the visitor’s consent, tools for traffic analysis and measuring the effectiveness of ads.</p>
      <p>Details about the categories, purposes and how to change your preferences are available in the <Link href={cookies}>Cookie Policy</Link>.</p>
      <h2>10. Updates to this policy</h2>
      <p>This policy may be updated if the website, the services used or the legal requirements change. The updated version will be published on this page.</p>
    </>,
    es: <>
      <h1>Política de privacidad</h1>
      <p>La protección de tus datos personales es importante para Hard Service. Esta política explica cómo recogemos y tratamos la información enviada a través del sitio web hsmarketing.ro, así como los derechos que tienes conforme al Reglamento (UE) 2016/679 (RGPD).</p>
      <p><strong>Última actualización:</strong> 19 de octubre de 2026</p>
      <p className="legal-note">Esta es una traducción de la versión en rumano de la política. En caso de discrepancia, prevalece la versión en rumano.</p>
      <h2>1. ¿Quién trata los datos personales?</h2>
      <p>El responsable del tratamiento es <strong>{SITE.legalName}</strong>, código fiscal (CUI) {SITE.cui}, que gestiona el sitio web hsmarketing.ro bajo el nombre comercial Hard Service.</p>
      <p>Si tienes preguntas sobre el tratamiento de los datos personales, puedes contactarnos mediante el <Link href={contact}>formulario de contacto</Link> o por teléfono en el {phone}.</p>
      <h2>2. ¿Qué datos recogemos?</h2>
      <p>Cuando rellenas el formulario de contacto o solicitas un presupuesto, podemos tratar la siguiente información:</p>
      <ul>
        <li>Nombre y apellidos.</li>
        <li>Dirección de correo electrónico.</li>
        <li>Número de teléfono.</li>
        <li>El servicio sobre el que solicitas información.</li>
        <li>Tu mensaje y cualquier otra información que facilites voluntariamente.</li>
      </ul>
      <p>Durante el uso del sitio web, los proveedores técnicos también pueden tratar información como la dirección IP, el tipo de navegador, el momento de acceso o datos necesarios para la seguridad y el funcionamiento del sitio.</p>
      <p>Te rogamos que no incluyas en el formulario información sensible que no sea necesaria para tu solicitud.</p>
      <h2>3. ¿Para qué utilizamos estos datos?</h2>
      <p>Los datos enviados se utilizan para:</p>
      <ul>
        <li>Recibir y analizar las solicitudes de presupuesto.</li>
        <li>Contactar con las personas que nos solicitan servicios.</li>
        <li>Preparar presupuestos y propuestas comerciales.</li>
        <li>Gestionar la comunicación con posibles clientes.</li>
        <li>Proteger el sitio web contra el uso abusivo y el acceso no autorizado.</li>
        <li>Analizar el tráfico y medir las campañas, cuando estas tecnologías se activan con tu consentimiento.</li>
      </ul>
      <h2>4. Base jurídica del tratamiento</h2>
      <p>Según la finalidad, el tratamiento puede basarse en las siguientes bases jurídicas:</p>
      <ul>
        <li><strong>Art. 6.1.b) RGPD:</strong> la aplicación, a petición tuya, de medidas precontractuales, como la preparación de un presupuesto.</li>
        <li><strong>Art. 6.1.f) RGPD:</strong> el interés legítimo en la seguridad del sitio web, la prevención de abusos y la gestión de las comunicaciones, en las condiciones previstas por la ley.</li>
        <li><strong>Art. 6.1.a) RGPD:</strong> el consentimiento para las tecnologías opcionales de análisis y marketing.</li>
      </ul>
      <h2>5. ¿A quién pueden comunicarse los datos?</h2>
      <p>Los datos pueden ser tratados por los proveedores técnicos utilizados para el funcionamiento del sitio web, el alojamiento, el envío de correos electrónicos y la seguridad.</p>
      <p>El sitio web está alojado en la infraestructura de Vercel, y las solicitudes enviadas mediante el formulario se remiten a través del servicio de correo configurado para Hard Service.</p>
      <p>Si el visitante acepta las tecnologías opcionales, los datos sobre el uso del sitio también pueden ser tratados por los proveedores de análisis o publicidad efectivamente configurados, como los servicios de Google.</p>
      <p>Según los proveedores, algunos tratamientos pueden implicar transferencias de datos fuera del Espacio Económico Europeo, en las condiciones y con las garantías previstas por la legislación aplicable.</p>
      <h2>6. ¿Cuánto tiempo conservamos los datos?</h2>
      <p>Los datos de las solicitudes de presupuesto se conservan durante el tiempo necesario para analizar y resolver la solicitud. Después, parte de la información puede conservarse cuando sea necesario para cumplir obligaciones legales o para la defensa de derechos.</p>
      <p>El plazo concreto depende de la finalidad del tratamiento, de la existencia de una relación contractual y de las obligaciones legales aplicables. Los datos que ya no sean necesarios deben suprimirse o anonimizarse.</p>
      <h2>7. ¿Cómo protegemos los datos?</h2>
      <p>Utilizamos conexiones HTTPS y medidas técnicas y organizativas destinadas a proteger los datos. El acceso a la información enviada mediante el formulario debe limitarse a las personas autorizadas y a los proveedores que participan en la prestación de los servicios.</p>
      <h2>8. ¿Qué derechos tienes?</h2>
      <p>Conforme al RGPD, puedes ejercer los siguientes derechos:</p>
      <ul>
        <li>Derecho de acceso a tus datos personales.</li>
        <li>Derecho de rectificación de los datos inexactos.</li>
        <li>Derecho de supresión de los datos, cuando proceda.</li>
        <li>Derecho a la limitación del tratamiento.</li>
        <li>Derecho de oposición, en las condiciones previstas por la ley.</li>
        <li>Derecho a la portabilidad de los datos, cuando proceda.</li>
        <li>Derecho a retirar el consentimiento.</li>
        <li>Derecho a presentar una reclamación ante la autoridad de protección de datos competente.</li>
      </ul>
      <p>Para ejercer estos derechos, envíanos una solicitud a través de la <Link href={contact}>página de contacto</Link>.</p>
      <p>También puedes dirigirte a la Autoridad Nacional de Supervisión del Tratamiento de Datos Personales de Rumanía (ANSPDCP) a través de su {anspdcp('sitio web oficial')}.</p>
      <h2>9. Cookies y tecnologías de análisis</h2>
      <p>El sitio web puede utilizar tecnologías necesarias para su funcionamiento y, con el consentimiento del visitante, herramientas para analizar el tráfico y medir la eficacia de los anuncios.</p>
      <p>Los detalles sobre las categorías, las finalidades y cómo modificar tus preferencias están disponibles en la <Link href={cookies}>Política de cookies</Link>.</p>
      <h2>10. Actualización de la política</h2>
      <p>Esta política puede actualizarse si cambian el sitio web, los servicios utilizados o los requisitos legales. La versión actualizada se publicará en esta página.</p>
    </>,
    it: <>
      <h1>Informativa sulla privacy</h1>
      <p>La protezione dei tuoi dati personali è importante per Hard Service. Questa informativa spiega come raccogliamo e trattiamo le informazioni trasmesse tramite il sito web hsmarketing.ro e quali diritti hai ai sensi del Regolamento (UE) 2016/679 (GDPR).</p>
      <p><strong>Ultimo aggiornamento:</strong> 19 ottobre 2026</p>
      <p className="legal-note">Questa è una traduzione della versione in lingua romena dell’informativa. In caso di discrepanze, prevale la versione romena.</p>
      <h2>1. Chi tratta i dati personali?</h2>
      <p>Il titolare del trattamento è <strong>{SITE.legalName}</strong>, codice fiscale (CUI) {SITE.cui}, che gestisce il sito web hsmarketing.ro con il nome commerciale Hard Service.</p>
      <p>Per domande sul trattamento dei dati personali puoi contattarci tramite il <Link href={contact}>modulo di contatto</Link> oppure telefonicamente al numero {phone}.</p>
      <h2>2. Quali dati raccogliamo?</h2>
      <p>Quando compili il modulo di contatto o richiedi un preventivo, possiamo trattare le seguenti informazioni:</p>
      <ul>
        <li>Nome e cognome.</li>
        <li>Indirizzo email.</li>
        <li>Numero di telefono.</li>
        <li>Il servizio per cui richiedi informazioni.</li>
        <li>Il messaggio e altre informazioni fornite volontariamente.</li>
      </ul>
      <p>Durante l’utilizzo del sito, i fornitori tecnici possono trattare anche informazioni come l’indirizzo IP, il tipo di browser, il momento dell’accesso o dati necessari alla sicurezza e al funzionamento del sito.</p>
      <p>Ti chiediamo di non inserire nel modulo informazioni sensibili non necessarie per la tua richiesta.</p>
      <h2>3. Perché utilizziamo questi dati?</h2>
      <p>I dati trasmessi sono utilizzati per:</p>
      <ul>
        <li>Ricevere e analizzare le richieste di preventivo.</li>
        <li>Contattare le persone che ci richiedono servizi.</li>
        <li>Preparare preventivi e proposte commerciali.</li>
        <li>Gestire la comunicazione con i potenziali clienti.</li>
        <li>Proteggere il sito web da usi abusivi e accessi non autorizzati.</li>
        <li>Analizzare il traffico e misurare le campagne, quando queste tecnologie sono attivate sulla base del consenso.</li>
      </ul>
      <h2>4. Base giuridica del trattamento</h2>
      <p>A seconda della finalità, il trattamento può basarsi sulle seguenti basi giuridiche:</p>
      <ul>
        <li><strong>Art. 6, par. 1, lett. b) GDPR:</strong> l’esecuzione di misure precontrattuali adottate su tua richiesta, come la preparazione di un preventivo.</li>
        <li><strong>Art. 6, par. 1, lett. f) GDPR:</strong> il legittimo interesse alla sicurezza del sito, alla prevenzione degli abusi e alla gestione delle comunicazioni, nei limiti previsti dalla legge.</li>
        <li><strong>Art. 6, par. 1, lett. a) GDPR:</strong> il consenso per le tecnologie facoltative di analisi e marketing.</li>
      </ul>
      <h2>5. A chi possono essere comunicati i dati?</h2>
      <p>I dati possono essere trattati dai fornitori tecnici utilizzati per il funzionamento del sito, l’hosting, l’invio delle email e la sicurezza.</p>
      <p>Il sito è ospitato sull’infrastruttura Vercel e le richieste inviate tramite il modulo sono trasmesse attraverso il servizio email configurato per Hard Service.</p>
      <p>Se il visitatore accetta le tecnologie facoltative, i dati sull’utilizzo del sito possono essere trattati anche dai fornitori di analisi o pubblicità effettivamente configurati, come i servizi Google.</p>
      <p>A seconda dei fornitori, alcuni trattamenti possono comportare trasferimenti di dati al di fuori dello Spazio economico europeo, alle condizioni e con le garanzie previste dalla normativa applicabile.</p>
      <h2>6. Per quanto tempo conserviamo i dati?</h2>
      <p>I dati delle richieste di preventivo sono conservati per il tempo necessario ad analizzare e gestire la richiesta. Successivamente, alcune informazioni possono essere conservate quando ciò è necessario per adempiere a obblighi di legge o per la tutela di diritti.</p>
      <p>La durata concreta dipende dalla finalità del trattamento, dall’esistenza di un rapporto contrattuale e dagli obblighi di legge applicabili. I dati non più necessari devono essere cancellati o resi anonimi.</p>
      <h2>7. Come proteggiamo i dati?</h2>
      <p>Utilizziamo connessioni HTTPS e misure tecniche e organizzative volte a proteggere i dati. L’accesso alle informazioni trasmesse tramite il modulo deve essere limitato alle persone autorizzate e ai fornitori coinvolti nella prestazione dei servizi.</p>
      <h2>8. Quali sono i tuoi diritti?</h2>
      <p>Ai sensi del GDPR puoi esercitare i seguenti diritti:</p>
      <ul>
        <li>Diritto di accesso ai dati personali.</li>
        <li>Diritto di rettifica dei dati inesatti.</li>
        <li>Diritto alla cancellazione dei dati, ove applicabile.</li>
        <li>Diritto di limitazione del trattamento.</li>
        <li>Diritto di opposizione, nei limiti previsti dalla legge.</li>
        <li>Diritto alla portabilità dei dati, ove applicabile.</li>
        <li>Diritto di revocare il consenso.</li>
        <li>Diritto di proporre reclamo all’autorità competente per la protezione dei dati.</li>
      </ul>
      <p>Per esercitare questi diritti, inviaci una richiesta tramite la <Link href={contact}>pagina dei contatti</Link>.</p>
      <p>Puoi anche rivolgerti all’Autorità nazionale romena di vigilanza sul trattamento dei dati personali (ANSPDCP) tramite il suo {anspdcp('sito ufficiale')}.</p>
      <h2>9. Cookie e tecnologie di analisi</h2>
      <p>Il sito può utilizzare tecnologie necessarie al suo funzionamento e, con il consenso del visitatore, strumenti per l’analisi del traffico e la misurazione dell’efficacia degli annunci.</p>
      <p>I dettagli su categorie, finalità e modifica delle preferenze sono disponibili nell’<Link href={cookies}>Informativa sui cookie</Link>.</p>
      <h2>10. Aggiornamento dell’informativa</h2>
      <p>Questa informativa può essere aggiornata in caso di modifiche al sito, ai servizi utilizzati o ai requisiti di legge. La versione aggiornata sarà pubblicata su questa pagina.</p>
    </>,
    ru: <>
      <h1>Политика конфиденциальности</h1>
      <p>Защита ваших персональных данных важна для Hard Service. Эта политика объясняет, как мы собираем и обрабатываем информацию, переданную через сайт hsmarketing.ro, и какие права у вас есть согласно Регламенту (ЕС) 2016/679 (GDPR).</p>
      <p><strong>Последнее обновление:</strong> 19 октября 2026 г.</p>
      <p className="legal-note">Это перевод румынской версии политики. В случае расхождений преимущественную силу имеет румынская версия.</p>
      <h2>1. Кто обрабатывает персональные данные?</h2>
      <p>Оператором персональных данных является <strong>{SITE.legalName}</strong>, налоговый код (CUI) {SITE.cui}, которая управляет сайтом hsmarketing.ro под торговым наименованием Hard Service.</p>
      <p>По вопросам обработки персональных данных вы можете связаться с нами через <Link href={contact}>форму обратной связи</Link> или по телефону {phone}.</p>
      <h2>2. Какие данные мы собираем?</h2>
      <p>Когда вы заполняете форму обратной связи или запрашиваете предложение, мы можем обрабатывать следующую информацию:</p>
      <ul>
        <li>Имя и фамилия.</li>
        <li>Адрес электронной почты.</li>
        <li>Номер телефона.</li>
        <li>Услуга, о которой вы запрашиваете информацию.</li>
        <li>Ваше сообщение и другая информация, предоставленная добровольно.</li>
      </ul>
      <p>Во время использования сайта технические провайдеры также могут обрабатывать такую информацию, как IP-адрес, тип браузера, время доступа или данные, необходимые для безопасности и работы сайта.</p>
      <p>Пожалуйста, не указывайте в форме конфиденциальную информацию, которая не нужна для вашей заявки.</p>
      <h2>3. Зачем мы используем эти данные?</h2>
      <p>Переданные данные используются для того, чтобы:</p>
      <ul>
        <li>Получать и рассматривать запросы предложений.</li>
        <li>Связываться с людьми, которые обращаются к нам за услугами.</li>
        <li>Готовить предложения и коммерческие условия.</li>
        <li>Вести переписку с потенциальными клиентами.</li>
        <li>Защищать сайт от злоупотреблений и несанкционированного доступа.</li>
        <li>Анализировать трафик и измерять эффективность кампаний, если эти технологии включены на основании согласия.</li>
      </ul>
      <h2>4. Правовые основания обработки</h2>
      <p>В зависимости от цели обработка может основываться на следующих правовых основаниях:</p>
      <ul>
        <li><strong>Ст. 6(1)(b) GDPR:</strong> принятие мер по вашему запросу до заключения договора, например подготовка предложения.</li>
        <li><strong>Ст. 6(1)(f) GDPR:</strong> законный интерес в безопасности сайта, предотвращении злоупотреблений и управлении коммуникациями в пределах, установленных законом.</li>
        <li><strong>Ст. 6(1)(a) GDPR:</strong> согласие на использование дополнительных технологий аналитики и маркетинга.</li>
      </ul>
      <h2>5. Кому могут передаваться данные?</h2>
      <p>Данные могут обрабатываться техническими провайдерами, которые обеспечивают работу сайта, хостинг, отправку электронной почты и безопасность.</p>
      <p>Сайт размещён на инфраструктуре Vercel, а заявки из формы отправляются через почтовый сервис, настроенный для Hard Service.</p>
      <p>Если посетитель принимает дополнительные технологии, данные об использовании сайта могут обрабатываться также фактически подключёнными поставщиками аналитики или рекламы, например сервисами Google.</p>
      <p>В зависимости от поставщиков некоторые операции могут включать передачу данных за пределы Европейской экономической зоны на условиях и с гарантиями, предусмотренными применимым законодательством.</p>
      <h2>6. Как долго мы храним данные?</h2>
      <p>Данные из запросов предложений хранятся столько, сколько нужно для рассмотрения и решения вопроса. После этого часть информации может храниться, если это необходимо для выполнения юридических обязательств или защиты прав.</p>
      <p>Конкретный срок зависит от цели обработки, наличия договорных отношений и применимых юридических обязательств. Данные, которые больше не нужны, должны быть удалены или обезличены.</p>
      <h2>7. Как мы защищаем данные?</h2>
      <p>Мы используем HTTPS-соединение, а также технические и организационные меры для защиты данных. Доступ к информации из формы должен быть ограничен уполномоченными лицами и поставщиками, участвующими в оказании услуг.</p>
      <h2>8. Какие у вас права?</h2>
      <p>Согласно GDPR вы можете воспользоваться следующими правами:</p>
      <ul>
        <li>Право на доступ к своим персональным данным.</li>
        <li>Право на исправление неточных данных.</li>
        <li>Право на удаление данных, если применимо.</li>
        <li>Право на ограничение обработки.</li>
        <li>Право на возражение в предусмотренных законом случаях.</li>
        <li>Право на переносимость данных, если применимо.</li>
        <li>Право отозвать согласие.</li>
        <li>Право подать жалобу в компетентный орган по защите данных.</li>
      </ul>
      <p>Чтобы воспользоваться этими правами, отправьте нам запрос через <Link href={contact}>страницу контактов</Link>.</p>
      <p>Вы также можете обратиться в Национальный орган Румынии по надзору за обработкой персональных данных (ANSPDCP) через его {anspdcp('официальный сайт')}.</p>
      <h2>9. Файлы cookie и технологии аналитики</h2>
      <p>Сайт может использовать технологии, необходимые для его работы, а с согласия посетителя — инструменты для анализа трафика и оценки эффективности рекламы.</p>
      <p>Подробности о категориях, целях и изменении настроек приведены в <Link href={cookies}>Политике использования файлов cookie</Link>.</p>
      <h2>10. Обновление политики</h2>
      <p>Эта политика может обновляться при изменении сайта, используемых сервисов или требований законодательства. Актуальная версия будет опубликована на этой странице.</p>
    </>,
  }[locale];

  return <>
    <Header locale={locale}/>
    <main className="legal-page"><div className="container legal-body">{body}</div></main>
    <Footer locale={locale}/>
  </>;
}
