import type {Service} from '@/lib/site';

export const SERVICES: Service[] = [
  {
    slug: 'google-ads', name: 'Google Ads', eyebrow: 'GOOGLE ADVERTISING',
    title: 'Google Ads management for businesses: PPC campaigns and optimisation',
    short: 'Search campaigns and other formats chosen to fit your goals, optimised for leads and sales.',
    description: 'We help businesses reach people who are actively searching for their products or services. We build and optimise campaigns, landing pages and enquiry tracking.',
    points: ['Search, Performance Max or other suitable campaign types', 'Reviewed keywords and search terms', 'Budget monitoring and ongoing optimisation', 'Tracking of forms, calls and orders'],
    deliverables: ['Analysis of your goals and the services promoted', 'Campaign and ad structure', 'Conversion setup and verification', 'Regular optimisation and reporting'],
    priceNote: 'Management can start from 200 RON / week with the START package; the ad budget is paid separately.',
    brand: 'google',
    faq: [
      {question: 'Is the Google Ads budget included in the plan?', answer: 'No. The Hard Service fee covers management, while the ad budget is paid directly to Google.'},
      {question: 'How long until we see the first results?', answer: 'It depends on the industry, competition and budget. Campaigns can generate traffic quickly, but optimising for relevant enquiries takes data and adjustments.'},
      {question: 'Can I start with a small budget?', answer: 'Yes. We agree on a realistic test budget for the service you promote, without guaranteeing a fixed number of leads.'},
    ],
  },
  {
    slug: 'facebook-instagram-ads', name: 'Facebook & Instagram Ads', eyebrow: 'META ADS',
    title: 'Facebook and Instagram advertising for businesses and online stores',
    short: 'Lead Ads, traffic and sales campaigns, with visuals that suit your audience.',
    description: 'We manage Facebook and Instagram ads focused on awareness, enquiries or sales, depending on the type of business.',
    points: ['Lead Ads, traffic and conversion campaigns', 'Copy, ad variations and testing', 'Audiences and remarketing where relevant', 'Meta Pixel and conversion events'],
    deliverables: ['Campaign strategy', 'Ad setup and management', 'Testing of message variations', 'Reporting and optimisation'],
    priceNote: 'Available in the management packages; the Meta budget is separate from the Hard Service fee.',
    brand: 'meta',
    faq: [
      {question: 'Do you need access to my Facebook page?', answer: 'Yes. Managing the ads requires the appropriate permissions in Meta Business Suite.'},
      {question: 'Can I advertise without a website?', answer: 'For some objectives we can use Meta’s instant forms, but a website or landing page can be useful.'},
    ],
  },
  {
    slug: 'tiktok-ads', name: 'TikTok Ads', eyebrow: 'VIDEO ADVERTISING',
    title: 'TikTok Ads advertising: video ads for businesses',
    short: 'Video campaigns and message testing for the right audience.',
    description: 'We build TikTok campaigns connected to your offer, your landing pages and the measurement of key actions.',
    points: ['Campaign strategy and structure', 'Recommendations for video content', 'Targeting and optimisation', 'TikTok Pixel and conversions'],
    deliverables: ['Advertising plan', 'Ad setup', 'Tracking implementation where needed', 'Campaign reporting'],
    priceNote: 'The price depends on the number of campaigns and the workload.',
    brand: 'tiktok',
    faq: [{question: 'Do I have to appear in the videos myself?', answer: 'Not necessarily. We can plan ads using product demos, existing video footage or other suitable formats.'}],
  },
  {
    slug: 'creare-site', name: 'Website design', eyebrow: 'WEBSITES & LANDING PAGES',
    title: 'Business website and professional landing page design',
    short: 'Responsive, clear and fast websites that present your company’s offer well.',
    description: 'We build and optimise business websites and landing pages for companies that want a simple contact process.',
    points: ['Clear structure and responsive design', 'Call buttons and forms', 'Basic technical SEO', 'Conversion tracking integration'],
    deliverables: ['Analysis and page structure', 'Design and implementation', 'Forms and accessibility', 'Technical check before launch'],
    priceNote: 'Website projects receive an individual quote; they are not automatically included in every plan.',
    brand: 'web',
    faq: [{question: 'Are the domain and hosting included?', answer: 'We discuss the domain, hosting and other external costs separately, before the project starts.'}],
  },
  {
    slug: 'magazin-online', name: 'Online stores', eyebrow: 'E-COMMERCE',
    title: 'Online store development with pages optimised for sales',
    short: 'Catalogue, cart and checkout, connected to your campaign tracking.',
    description: 'We develop online stores with an easy-to-use structure and the elements needed for Google Ads, Meta Ads and order tracking.',
    points: ['Product and category pages', 'Cart, checkout and catalogue organisation', 'E-commerce tracking integration', 'Technical foundation for product campaigns'],
    deliverables: ['Store architecture', 'Feature implementation', 'Order process verification', 'Integration with the tools you need'],
    priceNote: 'Custom quote based on the number of products and integrations.',
    brand: 'shop',
    faq: [{question: 'Can I advertise the store on Google and Meta?', answer: 'Yes, once the necessary components are set up and validated, including the catalogue and the measurement of relevant events.'}],
  },
  {
    slug: 'tracking-conversii', name: 'Conversion tracking', eyebrow: 'ANALYTICS & GTM',
    title: 'GA4, GTM and conversion tracking setup for websites',
    short: 'GA4, Google Tag Manager and correctly measured events.',
    description: 'We review and implement the measurement of key actions so you can make decisions based on data.',
    points: ['GA4 and Google Tag Manager', 'Events and conversions for forms', 'Tracking of clicks on your phone number', 'Order tracking for e-commerce'],
    deliverables: ['Audit of the existing setup', 'Measurement plan', 'Event configuration', 'Testing and documentation'],
    priceNote: 'The price depends on complexity and the tools already in use.',
    brand: 'analytics',
    faq: [{question: 'Is a click on the call button the same as an actual call?', answer: 'No. The click is a separate event; actual calls require additional measurement solutions, where available.'}],
  },
  {
    slug: 'seo-tehnic', name: 'Technical SEO', eyebrow: 'SEO & STRUCTURE',
    title: 'Technical SEO optimisation: indexing, structure and web performance',
    short: 'Indexing, structure, performance and the essential technical elements.',
    description: 'We fix structure and indexing problems and check the website’s technical signals.',
    points: ['Indexing and crawling', 'Canonical tags, sitemap and robots', 'Semantic structure and internal links', 'Performance and mobile experience'],
    deliverables: ['Technical audit', 'List of priorities', 'Agreed implementations', 'Search Console verification'],
    priceNote: 'Technical SEO is quoted based on the number of pages and complexity.',
    brand: 'seo',
    faq: [{question: 'Does technical SEO guarantee the first page on Google?', answer: 'No. Technical SEO is one part of the process; rankings also depend on relevance, competition, content and other signals.'}],
  },
];

export const PACKAGES = [
  {name: 'START', price: '200', intro: 'For an online presence and your first campaigns', featured: false, items: ['Google Ads or Facebook Ads management', 'Campaign structure and audience setup', 'Weekly optimisation and monitoring', 'Monthly report with clear explanations', 'Support for small page or message adjustments']},
  {name: 'SILVER', price: '350', intro: 'For businesses that want more leads', featured: true, items: ['Google Ads and/or Facebook Ads management', 'Website updates and maintenance', 'Conversion tracking and checks in GA4 / GTM', 'Landing page and form optimisation', 'Monthly recommendations for campaigns and content']},
  {name: 'PROFESSIONAL', price: '400', intro: 'For extended management and ongoing support', featured: false, items: ['Google Ads + Facebook Ads management', 'Website changes and optimisation', 'Advanced tracking and conversion checks', 'Strategy, phone support and new ideas', 'Reports and work priorities prepared for you']},
];

export const FAQ = [
  {question: 'What does the management plan include?', answer: 'It includes the activities listed in the selected package. At the start we agree on the exact number of campaigns and the workload.'},
  {question: 'Is the ad budget included in the price?', answer: 'No. The price shown is for management; the Google, Meta or TikTok budget is paid separately to the platforms.'},
  {question: 'How soon will the first results appear?', answer: 'It depends on the industry, competition, budget and offer. Some campaigns bring traffic right away, but generating and optimising enquiries takes time and data.'},
  {question: 'Can I start with just one service?', answer: 'Yes. You can start with Google Ads, Facebook Ads or another service, depending on your goals and package.'},
  {question: 'Can the package be changed later?', answer: 'Yes. Changes are discussed in advance and agreed based on the workload.'},
  {question: 'How do you measure results?', answer: 'Where possible, we set up events for forms, phone clicks and orders, then analyse performance in the relevant platforms.'},
  {question: 'Do I need to have a website already?', answer: 'No. We can discuss building a website or a landing page before starting the advertising.'},
];

export const SERVICE_SEO: Record<string, {title: string; description: string}> = {
  'google-ads': {title: 'Google Ads Management and PPC Campaigns', description: 'Google Ads management for businesses: Search campaigns, keywords, conversion tracking, budget optimisation and reporting. Request a quote from Hard Service.'},
  'facebook-instagram-ads': {title: 'Facebook and Instagram Ads Management', description: 'Meta Ads management: Facebook and Instagram ads, Lead Ads, creative testing, Pixel, remarketing and reporting for businesses.'},
  'tiktok-ads': {title: 'TikTok Ads Management for Businesses', description: 'TikTok Ads advertising through video ads, campaign setup, TikTok Pixel, creative testing and results-based optimisation.'},
  'creare-site': {title: 'Business Website and Landing Page Design', description: 'Professional responsive websites, service pages, landing pages, basic technical SEO, forms and conversion tracking.'},
  'magazin-online': {title: 'Online Store and E-commerce Development', description: 'Online store development: categories, product pages, cart, checkout, integrations, technical SEO and order tracking with analytics.'},
  'tracking-conversii': {title: 'GA4, GTM and Conversion Tracking Setup', description: 'Conversion tracking with Google Analytics 4 and Tag Manager: forms, phone-number clicks, e-commerce events, testing and reporting.'},
  'seo-tehnic': {title: 'Technical SEO Services: Audit and Indexing', description: 'Technical SEO audit: sitemap, Google indexing, canonical tags, internal links, SEO titles, semantic structure and mobile performance.'},
};
