import type {Detail} from '@/lib/serviceDetails';
import type {ServicePlaybook} from '@/lib/servicePlaybook';

export const SERVICE_DETAILS: Record<string, Detail> = {
  'google-ads': {
    proposition: 'Aparece justo cuando la gente busca exactamente lo que vendes.',
    intro: 'Una campaña eficaz de Google Ads parte de la intención de búsqueda, no de una lista enorme de palabras clave. Identificamos los servicios con potencial comercial, creamos grupos de anuncios y anuncios relevantes y analizamos el recorrido desde la búsqueda hasta el formulario, la llamada o el pedido. No prometemos un coste fijo por cliente nuevo: la competencia, el presupuesto y la página de destino influyen en los resultados.',
    outcomes: [
      {title: 'Búsquedas con intención', text: 'Campañas de búsqueda organizadas por servicio, localidad y tipo de solicitud. Seguimos las expresiones que atraen clientes, pero también los términos que consumen presupuesto sin aportar nada.'},
      {title: 'Control de la inversión', text: 'Analizamos las pujas, los presupuestos, los dispositivos y la programación de anuncios. Hacemos ajustes según los datos disponibles, sin cambios caóticos cada día.'},
      {title: 'Conversiones y datos', text: 'Configuramos y verificamos eventos útiles, como el envío de formularios o los clics en el teléfono; cuando es posible, conectamos las conversiones relevantes con Google Ads.'},
    ],
    strategy: [
      {title: 'Partimos de la oferta', text: 'Aclaramos los servicios que se van a promocionar, las zonas atendidas, lo que te diferencia y el presupuesto inicial. Elegimos las campañas adecuadas, sin forzar el uso de todos los formatos.'},
      {title: 'Creamos anuncios relevantes', text: 'Redactamos títulos, descripciones y recursos, probamos variantes y los alineamos con el contenido de la página a la que enviamos el tráfico.'},
      {title: 'Aprendemos de los resultados reales', text: 'Analizamos los términos de búsqueda, los costes, las conversiones y la calidad de las solicitudes, y proponemos cambios documentados y nuevas pruebas.'},
    ],
    audience: 'Servicios locales, empresas B2B, cursos y negocios con demanda activa en Google. Para tiendas online valoramos por separado Shopping y Performance Max.',
    report: 'Informes sobre tráfico y costes, términos de búsqueda, conversiones medidas, observaciones y acciones recomendadas para el siguiente periodo.',
    related: ['tracking-conversii', 'creare-site', 'seo-tehnic'],
  },
  'facebook-instagram-ads': {
    proposition: 'Llega al público adecuado con mensajes y creatividades que explican tu oferta.',
    intro: 'Meta Ads permite hacer publicidad en Facebook e Instagram con anuncios que aparecen en los feeds y ubicaciones de los usuarios. Para las empresas, la ventaja es poder probar mensajes, imágenes y audiencias, no solo mostrar un anuncio. Elegimos el objetivo según la necesidad real: formulario, tráfico a la web, visibilidad o ventas.',
    outcomes: [
      {title: 'Contactos mediante formularios', text: 'Cuando conviene, usamos los formularios instantáneos de Meta y trabajamos las preguntas que ayudan a aclarar el interés de la persona antes del contacto.'},
      {title: 'Creatividades adaptadas al público', text: 'Desarrollamos textos y líneas creativas para el servicio promocionado. Probamos distintos mensajes, beneficios y formatos sin tratar a todos los públicos por igual.'},
      {title: 'Medición y remarketing', text: 'Revisamos el Meta Pixel y los eventos relevantes, respetando los requisitos de consentimiento. Las audiencias de remarketing se usan cuando hay base legal y volumen suficiente.'},
    ],
    strategy: [
      {title: 'Definimos el objetivo', text: 'Decidimos si conviene más una campaña de contactos, de tráfico o de ventas y analizamos el tipo de persona que quieres atraer.'},
      {title: 'Probamos las creatividades', text: 'Creamos variantes de texto e imagen, cuidando que la oferta y la acción deseada sean claras. Un anuncio debe prometer exactamente lo que ofrece la página.'},
      {title: 'Optimizamos según la calidad', text: 'El coste por formulario es solo un indicador. Analizamos la calidad de las solicitudes y ajustamos las campañas según los datos reales disponibles.'},
    ],
    audience: 'Cursos, servicios, marcas locales y tiendas que pueden explicar su oferta de forma atractiva con imágenes, vídeo o ejemplos de uso.',
    report: 'Presupuesto invertido, mensajes y anuncios probados, solicitudes o ventas medidas, observaciones sobre las audiencias y recomendaciones para las próximas creatividades.',
    related: ['creare-site', 'tracking-conversii', 'tiktok-ads'],
  },
  'tiktok-ads': {
    proposition: 'Publicidad en vídeo adaptada al ritmo y al comportamiento del público de TikTok.',
    intro: 'En TikTok, el anuncio tiene que encajar de forma natural en la experiencia de ver vídeos. Partimos de la oferta real de la empresa, definimos mensajes cortos y proponemos formatos que se pueden grabar o producir con material existente. Gestionamos las campañas y comprobamos si las visualizaciones se convierten en acciones relevantes.',
    outcomes: [
      {title: 'Un concepto adecuado a la plataforma', text: 'Proponemos guiones cortos, demostraciones, argumentos de compra o presentaciones de servicios, sin obligar al propietario a salir delante de la cámara.'},
      {title: 'Campañas y audiencias', text: 'Elegimos los objetivos, organizamos los anuncios y analizamos la frecuencia, la respuesta del público y los posibles signos de fatiga creativa.'},
      {title: 'Acciones medibles', text: 'Conectamos los anuncios con una página de destino relevante y, cuando procede, configuramos el TikTok Pixel para eventos de contacto y venta.'},
    ],
    strategy: [
      {title: 'La oferta en un mensaje sencillo', text: 'Identificamos qué puede interesar al usuario en los primeros segundos y qué pregunta debe resolver el anuncio.'},
      {title: 'Variantes y pruebas', text: 'Recomendamos varias entradas, planos o llamadas a la acción y evitamos depender de un único vídeo.'},
      {title: 'Afinamos la distribución', text: 'Seguimos los costes, las visualizaciones relevantes y las conversiones disponibles, y probamos optimizaciones de las creatividades y las audiencias.'},
    ],
    audience: 'Marcas, cursos, servicios y tiendas con productos o beneficios que se pueden mostrar visualmente en un formato corto.',
    report: 'Anuncios y conceptos probados, rendimiento por creatividad, costes, conversiones disponibles y recomendaciones de contenido para el siguiente periodo.',
    related: ['facebook-instagram-ads', 'tracking-conversii', 'creare-site'],
  },
  'creare-site': {
    proposition: 'Una web clara, rápida y preparada para el contacto y la publicidad.',
    intro: 'La web es el lugar donde un anuncio debe cumplir lo que promete. Creamos webs corporativas y landing pages que explican el servicio de forma comprensible para el cliente: qué ofreces, a quién te diriges, cómo trabajas y cómo pueden contactarte. Nos centramos en la estructura, la versión móvil y los elementos útiles para el SEO y las conversiones.',
    outcomes: [
      {title: 'Una arquitectura útil', text: 'Planificamos las páginas, los menús y los recorridos de navegación para que el usuario encuentre rápido la información importante.'},
      {title: 'Diseño responsive', text: 'Creamos interfaces que se leen bien en el móvil y en el ordenador, con una jerarquía de títulos correcta, imágenes adecuadas y elementos de contacto visibles.'},
      {title: 'Una base para la publicidad', text: 'Preparamos las páginas para las campañas y para integrar las herramientas de analítica y conversiones; revisamos los metadatos esenciales y la velocidad percibida.'},
    ],
    strategy: [
      {title: 'Estructura basada en los objetivos', text: 'Definimos las páginas necesarias, el contenido prioritario y las acciones que se van a medir: llamadas, formularios o pedidos.'},
      {title: 'Diseño e implementación', text: 'Construimos y adaptamos los componentes, revisamos la navegación y pedimos tu opinión sobre el contenido.'},
      {title: 'Lanzamiento y mantenimiento', text: 'Probamos los formularios, los enlaces, la visualización en el móvil y la indexabilidad, y después podemos ofrecer ajustes y soporte.'},
    ],
    audience: 'Empresas que lanzan su presencia online, modernizan su web o necesitan páginas específicas para sus campañas publicitarias.',
    report: 'Lista de páginas y funcionalidades entregadas, revisiones técnicas, elementos SEO implementados y recomendaciones para ampliar el contenido.',
    related: ['google-ads', 'tracking-conversii', 'seo-tehnic'],
  },
  'magazin-online': {
    proposition: 'Una tienda en la que el comprador encuentra el producto y termina el pedido con más facilidad.',
    intro: 'Una tienda online necesita algo más que imágenes y un carrito. Organizamos el catálogo, la presentación de los productos, la navegación y los pasos del checkout para que la experiencia sea clara. También preparamos lo necesario para la publicidad y la medición de pedidos.',
    outcomes: [
      {title: 'Un catálogo bien organizado', text: 'Categorías y fichas de producto coherentes, información esencial fácil de encontrar y filtros útiles cuando encajan con el tamaño del catálogo.'},
      {title: 'Un pedido más sencillo', text: 'Revisamos el carrito, los formularios del checkout y los métodos de pago y envío para reducir la confusión en el momento de la compra.'},
      {title: 'Datos para las campañas', text: 'Preparamos los eventos de e-commerce y las integraciones necesarias para Google, Meta o TikTok, según la plataforma y los requisitos del proyecto.'},
    ],
    strategy: [
      {title: 'Definimos la estructura de la tienda', text: 'Partimos del tipo de productos, las categorías, los atributos, las variantes y las formas de envío y pago.'},
      {title: 'Implementamos el proceso de compra', text: 'Creamos las páginas, revisamos la experiencia en el móvil y probamos el proceso de pedido de principio a fin.'},
      {title: 'Preparamos el crecimiento', text: 'Hablamos del catálogo, los feeds de productos, el remarketing y los cambios necesarios a medida que crece la oferta.'},
    ],
    audience: 'Tiendas nuevas, negocios que pasan del offline al online y comercios que necesitan modernizar una experiencia de compra existente.',
    report: 'Revisiones del checkout, configuraciones implementadas, eventos de compra probados y pasos de mejora para el catálogo y la publicidad.',
    related: ['tracking-conversii', 'google-ads', 'facebook-instagram-ads'],
  },
  'tracking-conversii': {
    proposition: 'Entiende qué pasa después del clic, no solo cuántas personas vieron el anuncio.',
    intro: 'Unos datos bien configurados ayudan a distinguir entre visitantes y acciones valiosas. Instalamos o revisamos Google Analytics 4 y Google Tag Manager y decidimos qué eventos merece la pena medir. Para las campañas podemos configurar conversiones relevantes, probadas en condiciones reales y respetando la solución de consentimiento de la web.',
    outcomes: [
      {title: 'Plan de medición', text: 'Definimos qué es una solicitud útil para la empresa: un formulario enviado, un clic en el teléfono, una compra u otra acción concreta.'},
      {title: 'Implementaciones probadas', text: 'Comprobamos que los eventos se activan y se envían a las herramientas necesarias, reduciendo el riesgo de duplicar datos.'},
      {title: 'Interpretación correcta', text: 'Explicamos los límites de la medición y la diferencia entre un clic en el número de teléfono y una llamada que realmente se ha producido.'},
    ],
    strategy: [
      {title: 'Auditamos la instalación', text: 'Revisamos las etiquetas, los eventos, las cuentas y la gestión del consentimiento.'},
      {title: 'Configuramos las conversiones', text: 'Implementamos y probamos los eventos, sus nombres y las conexiones con las plataformas publicitarias.'},
      {title: 'Documentamos el resultado', text: 'Preparamos una lista clara de los eventos activos y su significado, para que los informes sirvan para optimizar.'},
    ],
    audience: 'Empresas que invierten en publicidad, webs con formularios y tiendas online que necesitan una medición coherente de las conversiones.',
    report: 'Eventos configurados, verificaciones, posibles límites de atribución y recomendaciones para mejorar la calidad de los datos.',
    related: ['google-ads', 'facebook-instagram-ads', 'tiktok-ads'],
  },
  'seo-tehnic': {
    proposition: 'Ayudamos a los buscadores a rastrear y entender mejor tus páginas.',
    intro: 'El SEO técnico es una base sólida para el contenido y los servicios que presentas. Revisamos la indexación, la estructura de las URL, los metadatos, los enlaces internos y la experiencia en el móvil. Corregimos los bloqueos detectados y priorizamos los cambios que tienen sentido para cada web, sin prometer la primera posición en Google.',
    outcomes: [
      {title: 'Indexación y estructura', text: 'Analizamos Google Search Console, el sitemap XML, robots.txt, las etiquetas canonical y qué páginas deberían o no deberían indexarse.'},
      {title: 'SEO on-page', text: 'Revisamos los títulos, las descripciones, la jerarquía de encabezados, los textos alternativos importantes y los enlaces internos entre páginas.'},
      {title: 'Experiencia y rendimiento', text: 'Buscamos problemas que afectan al móvil, a la velocidad percibida o a la navegación, y proponemos correcciones por orden de impacto.'},
    ],
    strategy: [
      {title: 'Evaluamos la situación actual', text: 'Analizamos las páginas principales, las señales disponibles y los posibles errores de indexación.'},
      {title: 'Fijamos las prioridades', text: 'Separamos los problemas críticos de las optimizaciones útiles y hablamos de lo que se puede implementar de forma realista.'},
      {title: 'Volvemos a comprobar', text: 'Después de los cambios, verificamos el funcionamiento, el acceso de los robots y los datos disponibles en Search Console.'},
    ],
    audience: 'Webs corporativas, empresas con varias páginas de servicios y tiendas online que quieren una base técnica más limpia para la búsqueda orgánica.',
    report: 'Hallazgos técnicos, intervenciones realizadas, páginas afectadas y pasos recomendados para el contenido y el desarrollo posterior.',
    related: ['creare-site', 'tracking-conversii', 'google-ads'],
  },
};

export const SERVICE_PLAYBOOK: Record<string, ServicePlaybook> = {
  'google-ads': {
    heading: '¿Qué optimizamos en una cuenta de Google Ads después del lanzamiento?',
    intro: 'La estructura inicial es solo el punto de partida. Las decisiones posteriores se basan en los términos de búsqueda reales, la relevancia de los anuncios y las solicitudes medidas en la web.',
    decisions: [
      {title: 'Palabras clave y búsquedas', explanation: 'Separamos las expresiones con intención comercial de las búsquedas informativas. Revisamos los informes de términos y añadimos exclusiones para el tráfico no adecuado.'},
      {title: 'Anuncios y páginas', explanation: 'Alineamos los mensajes de los anuncios con el servicio promocionado, la zona atendida y la página de destino. Ajustamos títulos, textos y botones de contacto.'},
      {title: 'Presupuesto y conversiones', explanation: 'Analizamos los costes, el reparto del presupuesto y las acciones medidas. No tratamos un simple clic en el teléfono como un contrato firmado.'},
    ],
    indicators: [
      {name: 'Términos de búsqueda', meaning: 'Lo que buscaron las personas que vieron el anuncio o hicieron clic en él.'},
      {name: 'Coste por conversión medida', meaning: 'La relación entre el presupuesto invertido y las acciones medidas; requiere eventos bien configurados.'},
      {name: 'Calidad de las solicitudes', meaning: 'La valoración de la empresa sobre las llamadas, los formularios y los clientes reales.'},
    ],
    expectation: 'Performance Max, Search, Shopping u otros formatos se eligen según los objetivos y los datos disponibles. No activamos automáticamente todos los tipos de campaña ni garantizamos un coste fijo por cliente.',
  },
  'facebook-instagram-ads': {
    heading: '¿Cómo creamos anuncios de Facebook e Instagram que merezca la pena probar?',
    intro: 'Meta Ads puede generar interés antes de que alguien busque activamente un servicio. Lo que cuenta es la oferta, las creatividades y la forma en que filtramos o verificamos las solicitudes.',
    decisions: [
      {title: 'Objetivo y vía de contacto', explanation: 'Elegimos entre formularios instantáneos, visitas a la web o campañas de ventas según el tipo de negocio y los datos que podemos medir.'},
      {title: 'Creatividades y mensajes', explanation: 'Preparamos variantes de texto y recomendaciones de imagen o vídeo para Feed, Stories o Reels. Probamos una idea clara, sin cambiarlo todo a la vez.'},
      {title: 'Audiencias y verificaciones', explanation: 'Revisamos la relevancia del público, la frecuencia de los anuncios y la valoración de las solicitudes. Solo usamos remarketing cuando hay datos y permisos adecuados.'},
    ],
    indicators: [
      {name: 'Coste por formulario', meaning: 'El presupuesto en relación con los formularios enviados en Meta o en la web.'},
      {name: 'Solicitudes cualificadas', meaning: 'Las solicitudes que encajan con tu oferta, tu zona y tus condiciones, confirmadas por tu equipo.'},
      {name: 'Rendimiento de las creatividades', meaning: 'Las diferencias entre los mensajes y formatos publicitarios probados.'},
    ],
    expectation: 'El Meta Pixel y la API de Conversiones pueden requerir implementaciones y configuraciones adicionales. Las cifras de la plataforma no son automáticamente ventas ni contactos validados.',
  },
  'tiktok-ads': {
    heading: '¿Qué importa en una campaña de TikTok Ads bien preparada?',
    intro: 'Los anuncios de vídeo deben explicar rápidamente lo que ofreces. Probar las creatividades y la página de destino suele ser más importante que elegir una audiencia.',
    decisions: [
      {title: 'Elegir el mensaje del vídeo', explanation: 'Definimos el primer plano, la demostración del producto o servicio y la llamada a la acción. Recomendamos variantes que el público pueda entender sin contexto.'},
      {title: 'Estructura de la campaña', explanation: 'Organizamos las pruebas según el presupuesto, el objetivo y las creatividades disponibles. No recomendamos TikTok a cualquier empresa si la oferta no encaja con la plataforma.'},
      {title: 'La visita y el evento medido', explanation: 'Comprobamos que la página carga rápido en el móvil y que el formulario, el pedido u otra conversión se pueden medir con la configuración técnica existente.'},
    ],
    indicators: [
      {name: 'Respuesta al vídeo', meaning: 'Visualizaciones relevantes e interacciones útiles, interpretadas según el objetivo.'},
      {name: 'Visitas y acciones', meaning: 'Tráfico hacia la página de destino y eventos medidos correctamente.'},
      {name: 'Diferencias entre creatividades', meaning: 'Qué conceptos de vídeo funcionaron mejor en el mismo periodo de prueba.'},
    ],
    expectation: 'La producción de los vídeos y los derechos de uso se acuerdan en la propuesta de colaboración. El número de visualizaciones no garantiza clientes.',
  },
  'creare-site': {
    heading: '¿Cómo preparamos una web útil tanto para los visitantes como para la publicidad?',
    intro: 'Una web corporativa no es solo colores y animaciones. La información debe organizarse para que el cliente encuentre el servicio, entienda la oferta y pueda pedir más detalles.',
    decisions: [
      {title: 'Estructura y contenido', explanation: 'Definimos las páginas importantes, el orden de la información y los enlaces internos. Usamos títulos que describen el servicio de verdad, no frases vacías.'},
      {title: 'Experiencia en el móvil', explanation: 'Probamos el menú, la legibilidad, los botones de llamada y los formularios en distintos tamaños de pantalla. Evitamos elementos visuales que ralentizan la carga o dificultan el contacto.'},
      {title: 'Preparación para el lanzamiento', explanation: 'Antes de publicar revisamos los metadatos, la indexabilidad, la versión HTTPS y los elementos de medición acordados.'},
    ],
    indicators: [
      {name: 'Formularios que funcionan', meaning: 'Las solicitudes de contacto llegan al destino configurado y se pueden verificar.'},
      {name: 'Páginas accesibles', meaning: 'Navegación correcta en móvil y ordenador, sin elementos esenciales bloqueados.'},
      {name: 'Visibilidad técnica', meaning: 'Sitemap, canonical, indexación y rendimiento supervisados tras la publicación.'},
    ],
    expectation: 'El dominio, el alojamiento, los textos, las fotos profesionales, las integraciones especiales y el mantenimiento se aclaran antes del presupuesto. El diseño por sí solo no garantiza posiciones en Google.',
  },
  'magazin-online': {
    heading: '¿Qué revisamos para que una tienda online pueda recibir y medir pedidos?',
    intro: 'Una tienda que funciona debe conectar el catálogo con la navegación, el carrito, el checkout y los eventos de compra. Damos prioridad a la experiencia del comprador y a la exactitud de los datos.',
    decisions: [
      {title: 'Productos y categorías', explanation: 'Definimos los filtros, las categorías y la información que ayuda al comprador: precio, disponibilidad, envío, fotos y opciones relevantes.'},
      {title: 'El proceso de pedido', explanation: 'Probamos el añadir al carrito, los métodos de envío y pago, los mensajes de error y la confirmación del pedido en móvil y ordenador.'},
      {title: 'Datos para las campañas', explanation: 'Si procede, preparamos feeds de productos y eventos de e-commerce, y comprobamos que los importes de los pedidos se envían sin duplicados.'},
    ],
    indicators: [
      {name: 'Pedidos completados', meaning: 'Verificación técnica de los pedidos confirmados y de los problemas del checkout.'},
      {name: 'El evento purchase', meaning: 'Las compras medidas y su valor, solo si la integración está configurada y probada.'},
      {name: 'Catálogo de productos', meaning: 'La exactitud de la información enviada a las integraciones y a las plataformas publicitarias.'},
    ],
    expectation: 'El número de productos, los métodos de pago, el ERP, las empresas de mensajería, las aplicaciones y las suscripciones externas influyen en el presupuesto. Las integraciones se definen antes de la implementación.',
  },
  'tracking-conversii': {
    heading: '¿Cómo distinguimos un evento registrado de un resultado real?',
    intro: 'El plan de medición define exactamente qué llamamos conversión: un formulario enviado, un toque en el número de teléfono o un pedido confirmado. Cada acción tiene un significado diferente.',
    decisions: [
      {title: 'Auditoría de etiquetas', explanation: 'Hacemos inventario de GA4, Google Tag Manager, los eventos existentes y los posibles duplicados. Comprobamos qué se puede medir con la solución técnica actual.'},
      {title: 'Plan de eventos', explanation: 'Definimos nombres y condiciones para form_submit, contact_phone, begin_checkout, purchase y otras acciones relevantes, sin llamar venta a cualquier clic.'},
      {title: 'Pruebas y consentimiento', explanation: 'Validamos los eventos con las herramientas de diagnóstico y revisamos la implementación del consentimiento donde es necesaria.'},
    ],
    indicators: [
      {name: 'Eventos correctos', meaning: 'Acciones que se activan solo cuando se cumplen las condiciones fijadas.'},
      {name: 'Duplicados y errores', meaning: 'Detección y corrección de activaciones múltiples o ausentes.'},
      {name: 'Importación en plataformas', meaning: 'Datos disponibles para optimizar Google Ads u otras campañas tras la configuración.'},
    ],
    expectation: 'La medición se ve afectada por el consentimiento, el navegador, el bloqueo de cookies y las limitaciones de cada plataforma. Un clic en el teléfono no demuestra que la llamada se haya atendido.',
  },
  'seo-tehnic': {
    heading: '¿Qué revisamos en una auditoría SEO técnica orientada a soluciones?',
    intro: 'Analizamos si los buscadores pueden descubrir e interpretar correctamente las páginas importantes. Priorizamos los errores que afectan al rastreo, la indexación y la experiencia de los usuarios.',
    decisions: [
      {title: 'Rastreo e indexación', explanation: 'Revisamos las páginas excluidas, las redirecciones, los códigos HTTP, las reglas de robots y los sitemaps, con Search Console y las inspecciones necesarias.'},
      {title: 'Señales y estructura', explanation: 'Revisamos los títulos únicos, las etiquetas canonical, las migas de pan, los enlaces internos y la estructura de las páginas de servicios.'},
      {title: 'Prioridades de implementación', explanation: 'Separamos los problemas críticos de las recomendaciones secundarias, volvemos a probar las correcciones y seguimos los resultados en el tiempo.'},
    ],
    indicators: [
      {name: 'Indexación y cobertura', meaning: 'Las páginas aptas y los motivos por los que algunas quedan excluidas de Google.'},
      {name: 'Impresiones y clics orgánicos', meaning: 'Tendencias de Search Console, interpretadas por página y por búsqueda.'},
      {name: 'Experiencia y errores', meaning: 'Problemas técnicos detectados y correcciones validadas tras la intervención.'},
    ],
    expectation: 'El SEO técnico es uno de los componentes de la visibilidad orgánica. No garantiza una posición concreta en Google ni sustituye automáticamente la estrategia editorial, el contenido o la autoridad del dominio.',
  },
};
