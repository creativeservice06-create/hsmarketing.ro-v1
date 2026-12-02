import type {Service} from '@/lib/site';

export const SERVICES: Service[] = [
  {
    slug: 'google-ads', name: 'Google Ads', eyebrow: 'PUBLICIDAD EN GOOGLE',
    title: 'Gestión de Google Ads para empresas: campañas PPC y optimización',
    short: 'Campañas de búsqueda y otros formatos elegidos según tus objetivos, optimizados para contactos y ventas.',
    description: 'Ayudamos a las empresas a llegar a personas que buscan activamente sus productos o servicios. Creamos y optimizamos campañas, páginas de destino y la medición de las solicitudes.',
    points: ['Campañas de búsqueda, Performance Max u otros formatos adecuados', 'Palabras clave y términos de búsqueda revisados', 'Control del presupuesto y optimización continua', 'Medición de formularios, llamadas y pedidos'],
    deliverables: ['Análisis de los objetivos y de los servicios promocionados', 'Estructura de campañas y anuncios', 'Configuración y verificación de conversiones', 'Optimización e informes periódicos'],
    priceNote: 'La gestión puede empezar desde 200 RON / semana con el paquete START; el presupuesto publicitario se paga aparte.',
    brand: 'google',
    faq: [
      {question: '¿El presupuesto de Google Ads está incluido en la tarifa?', answer: 'No. La tarifa de Hard Service cubre la gestión; el presupuesto de los anuncios se paga directamente a Google.'},
      {question: '¿Cuánto tardan en llegar los primeros resultados?', answer: 'Depende del sector, la competencia y el presupuesto. Las campañas pueden generar tráfico rápidamente, pero optimizarlas para obtener solicitudes relevantes requiere datos y ajustes.'},
      {question: '¿Puedo empezar con un presupuesto pequeño?', answer: 'Sí. Acordamos un presupuesto de prueba realista para el servicio promocionado, sin garantizar un número fijo de contactos.'},
    ],
  },
  {
    slug: 'facebook-instagram-ads', name: 'Facebook & Instagram Ads', eyebrow: 'META ADS',
    title: 'Publicidad en Facebook e Instagram para empresas y tiendas online',
    short: 'Lead Ads, tráfico y campañas de venta, con creatividades adecuadas para tu público.',
    description: 'Gestionamos anuncios de Facebook e Instagram orientados a la visibilidad, las solicitudes o las ventas, según el tipo de negocio.',
    points: ['Campañas de Lead Ads, tráfico y conversiones', 'Textos, variantes de anuncios y pruebas', 'Audiencias y remarketing cuando es relevante', 'Meta Pixel y eventos de conversión'],
    deliverables: ['Estrategia de campaña', 'Configuración y gestión de anuncios', 'Pruebas de variantes de mensajes', 'Informes y optimización'],
    priceNote: 'Disponible en los paquetes de gestión; el presupuesto de Meta es independiente de la tarifa de Hard Service.',
    brand: 'meta',
    faq: [
      {question: '¿Necesitáis acceso a mi página de Facebook?', answer: 'Sí. Para gestionar los anuncios se necesitan los permisos correspondientes en Meta Business Suite.'},
      {question: '¿Se puede hacer publicidad sin sitio web?', answer: 'Para algunos objetivos podemos usar los formularios instantáneos de Meta, aunque una web o una landing page puede ser útil.'},
    ],
  },
  {
    slug: 'tiktok-ads', name: 'TikTok Ads', eyebrow: 'PUBLICIDAD EN VÍDEO',
    title: 'Publicidad en TikTok Ads: anuncios de vídeo para empresas',
    short: 'Campañas de vídeo y pruebas de mensajes para el público adecuado.',
    description: 'Creamos campañas de TikTok conectadas con tu oferta, tus páginas de destino y la medición de las acciones importantes.',
    points: ['Estrategia y estructura de campañas', 'Recomendaciones para los vídeos', 'Segmentación y optimización', 'TikTok Pixel y conversiones'],
    deliverables: ['Plan de publicidad', 'Configuración de anuncios', 'Implementación de la medición si procede', 'Informes de campaña'],
    priceNote: 'El precio se fija según el número de campañas y el volumen de trabajo.',
    brand: 'tiktok',
    faq: [{question: '¿Tengo que salir yo en los vídeos?', answer: 'No necesariamente. Podemos plantear anuncios con demostraciones de producto, vídeos ya existentes u otros formatos adecuados.'}],
  },
  {
    slug: 'creare-site', name: 'Diseño web', eyebrow: 'WEB Y LANDING PAGES',
    title: 'Diseño de webs corporativas y landing pages profesionales',
    short: 'Webs responsive, claras y rápidas que presentan bien la oferta de tu empresa.',
    description: 'Creamos y optimizamos webs corporativas y landing pages para empresas que quieren un proceso de contacto sencillo.',
    points: ['Estructura clara y diseño responsive', 'Botones de llamada y formularios', 'SEO técnico básico', 'Integración de la medición de conversiones'],
    deliverables: ['Análisis y estructura de páginas', 'Diseño e implementación', 'Formularios y accesibilidad', 'Revisión técnica antes del lanzamiento'],
    priceNote: 'Los proyectos de diseño web tienen un presupuesto individual; no se incluyen automáticamente en todos los planes.',
    brand: 'web',
    faq: [{question: '¿Están incluidos el dominio y el alojamiento?', answer: 'El dominio, el alojamiento y los demás costes externos se tratan por separado antes de empezar el proyecto.'}],
  },
  {
    slug: 'magazin-online', name: 'Tiendas online', eyebrow: 'E-COMMERCE',
    title: 'Creación de tiendas online con páginas optimizadas para vender',
    short: 'Catálogo, carrito y checkout, conectados con la medición de tus campañas.',
    description: 'Desarrollamos tiendas online con una estructura fácil de usar y los elementos necesarios para Google Ads, Meta Ads y la medición de pedidos.',
    points: ['Fichas de producto y categorías', 'Carrito, checkout y organización del catálogo', 'Integración de la medición de e-commerce', 'Base técnica para campañas de productos'],
    deliverables: ['Arquitectura de la tienda', 'Implementación de funcionalidades', 'Verificación del proceso de pedido', 'Integración con las herramientas que necesites'],
    priceNote: 'Presupuesto personalizado según el número de productos y las integraciones.',
    brand: 'shop',
    faq: [{question: '¿Puedo promocionar la tienda en Google y Meta?', answer: 'Sí, una vez configurados y validados los componentes necesarios, incluidos el catálogo y la medición de los eventos relevantes.'}],
  },
  {
    slug: 'tracking-conversii', name: 'Seguimiento de conversiones', eyebrow: 'ANALYTICS Y GTM',
    title: 'Configuración de GA4, GTM y seguimiento de conversiones para webs',
    short: 'GA4, Google Tag Manager y eventos medidos correctamente.',
    description: 'Revisamos e implementamos la medición de las acciones importantes para que puedas tomar decisiones basadas en datos.',
    points: ['GA4 y Google Tag Manager', 'Eventos y conversiones de formularios', 'Seguimiento de clics en el número de teléfono', 'Medición de pedidos para e-commerce'],
    deliverables: ['Auditoría de la implementación existente', 'Plan de medición', 'Configuración de eventos', 'Pruebas y documentación'],
    priceNote: 'El precio depende de la complejidad y de las herramientas que ya utilizas.',
    brand: 'analytics',
    faq: [{question: '¿Un clic en el botón de llamada equivale a una llamada real?', answer: 'No. El clic es un evento distinto; las llamadas reales requieren soluciones de medición adicionales, cuando están disponibles.'}],
  },
  {
    slug: 'seo-tehnic', name: 'SEO técnico', eyebrow: 'SEO Y ESTRUCTURA',
    title: 'Optimización SEO técnica: indexación, estructura y rendimiento web',
    short: 'Indexación, estructura, rendimiento y elementos técnicos esenciales.',
    description: 'Corregimos los problemas de estructura e indexación y revisamos las señales técnicas del sitio web.',
    points: ['Indexación y rastreo', 'Canonical, sitemap y robots', 'Estructura semántica y enlaces internos', 'Rendimiento y experiencia en el móvil'],
    deliverables: ['Auditoría técnica', 'Lista de prioridades', 'Implementaciones acordadas', 'Verificación en Search Console'],
    priceNote: 'El SEO técnico se presupuesta según el número de páginas y la complejidad.',
    brand: 'seo',
    faq: [{question: '¿El SEO técnico garantiza la primera página de Google?', answer: 'No. El SEO técnico es una parte del proceso; el posicionamiento depende también de la relevancia, la competencia, el contenido y otras señales.'}],
  },
];

export const PACKAGES = [
  {name: 'START', price: '200', intro: 'Para tener presencia online y lanzar las primeras campañas', featured: false, items: ['Gestión de Google Ads o Facebook Ads', 'Configuración de la estructura de campaña y las audiencias', 'Optimización semanal y seguimiento', 'Informe mensual con explicaciones claras', 'Soporte para pequeños ajustes de página o mensaje']},
  {name: 'SILVER', price: '350', intro: 'Para empresas que quieren más contactos', featured: true, items: ['Gestión de Google Ads y/o Facebook Ads', 'Actualizaciones y mantenimiento de la web', 'Seguimiento de conversiones y revisiones en GA4 / GTM', 'Optimización de páginas de destino y formularios', 'Recomendaciones mensuales para campañas y contenido']},
  {name: 'PROFESIONAL', price: '400', intro: 'Para una gestión amplia y soporte continuo', featured: false, items: ['Gestión de Google Ads + Facebook Ads', 'Cambios y optimización de la web', 'Medición avanzada y verificación de conversiones', 'Estrategia, soporte telefónico e ideas nuevas', 'Preparación de informes y prioridades de trabajo']},
];

export const FAQ = [
  {question: '¿Qué incluye el plan de gestión?', answer: 'Incluye las actividades indicadas en el paquete elegido. Al principio fijamos con exactitud el número de campañas y el volumen de trabajo.'},
  {question: '¿El presupuesto de los anuncios está incluido en el precio?', answer: 'No. La tarifa indicada corresponde a la gestión; el presupuesto de Google, Meta o TikTok se paga por separado a las plataformas.'},
  {question: '¿Cuándo aparecen los primeros resultados?', answer: 'Depende del sector, la competencia, el presupuesto y la oferta. Algunas campañas traen tráfico de inmediato, pero conseguir y optimizar las solicitudes requiere tiempo y datos.'},
  {question: '¿Puedo empezar con un solo servicio?', answer: 'Sí. Puedes empezar con Google Ads, Facebook Ads u otro servicio, según tus objetivos y el paquete.'},
  {question: '¿Se puede cambiar el paquete más adelante?', answer: 'Sí. Los cambios se hablan antes y se acuerdan según el volumen de trabajo.'},
  {question: '¿Cómo medís los resultados?', answer: 'Siempre que es posible, configuramos eventos para formularios, clics en el teléfono y pedidos, y luego analizamos el rendimiento en las plataformas correspondientes.'},
  {question: '¿Es obligatorio tener ya una web?', answer: 'No. Podemos valorar la creación de una web o de una página de destino antes de empezar con la publicidad.'},
];

export const SERVICE_SEO: Record<string, {title: string; description: string}> = {
  'google-ads': {title: 'Gestión de Google Ads y campañas PPC', description: 'Gestión de Google Ads para empresas: campañas de búsqueda, palabras clave, medición de conversiones, optimización del presupuesto e informes. Pide presupuesto a Hard Service.'},
  'facebook-instagram-ads': {title: 'Publicidad en Facebook e Instagram Ads', description: 'Gestión de Meta Ads: anuncios en Facebook e Instagram, Lead Ads, pruebas creativas, Pixel, remarketing e informes para empresas.'},
  'tiktok-ads': {title: 'Gestión de TikTok Ads para empresas', description: 'Publicidad en TikTok Ads con anuncios de vídeo, configuración de campañas, TikTok Pixel, pruebas de creatividades y optimización según los resultados.'},
  'creare-site': {title: 'Diseño de webs corporativas y landing pages', description: 'Diseño de webs profesionales responsive, páginas de servicios, landing pages, SEO técnico básico, formularios y seguimiento de conversiones.'},
  'magazin-online': {title: 'Creación de tiendas online y e-commerce', description: 'Creación de tiendas online: categorías, fichas de producto, carrito, checkout, integraciones, SEO técnico y medición de pedidos con analytics.'},
  'tracking-conversii': {title: 'Configuración de GA4, GTM y seguimiento de conversiones', description: 'Seguimiento de conversiones con Google Analytics 4 y Tag Manager: formularios, clics en el teléfono, eventos de e-commerce, pruebas e informes.'},
  'seo-tehnic': {title: 'Servicios de SEO técnico: auditoría e indexación', description: 'Auditoría SEO técnica: sitemap, indexación en Google, canonical, enlaces internos, títulos SEO, estructura semántica y rendimiento en móvil.'},
};
