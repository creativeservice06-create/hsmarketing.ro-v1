import type {Detail} from '@/lib/serviceDetails';
import type {ServicePlaybook} from '@/lib/servicePlaybook';

export const SERVICE_DETAILS: Record<string, Detail> = {
  'google-ads': {
    proposition: 'Be there when people search for exactly what you sell.',
    intro: 'An effective Google Ads campaign starts from search intent, not from a long list of keywords. We identify the services with commercial potential, build relevant ad groups and ads, and analyse the journey from search to form, call or order. We don’t promise a fixed cost per new customer: competition, budget and the landing page all influence results.',
    outcomes: [
      {title: 'Searches with intent', text: 'Search campaigns organised by service, location and type of enquiry. We track the phrases that attract customers, as well as the terms that waste budget.'},
      {title: 'Control over your investment', text: 'We analyse bids, budgets, devices and ad scheduling. We make adjustments based on the available data, without chaotic daily changes.'},
      {title: 'Conversions and data', text: 'We set up and verify useful events, such as form submissions or phone clicks; where possible, we connect relevant conversions to Google Ads.'},
    ],
    strategy: [
      {title: 'We start from your offer', text: 'We clarify the services to promote, the areas served, what sets you apart and the initial budget. We choose suitable campaigns without forcing every format.'},
      {title: 'We build relevant ads', text: 'We write headlines, descriptions and assets, test variations and align them with the content of the page we send traffic to.'},
      {title: 'We learn from real results', text: 'We analyse search terms, costs, conversions and enquiry quality, then propose documented changes and new tests.'},
    ],
    audience: 'Local services, B2B companies, courses and businesses with active demand on Google. For online stores we evaluate Shopping and Performance Max separately.',
    report: 'Reports on traffic and costs, search terms, tracked conversions, observations and recommended actions for the next period.',
    related: ['tracking-conversii', 'creare-site', 'seo-tehnic'],
  },
  'facebook-instagram-ads': {
    proposition: 'Reach the right audience with messages and visuals that explain your offer.',
    intro: 'Meta Ads lets you advertise on Facebook and Instagram with ads that appear in users’ feeds and placements. For businesses, the advantage is the ability to test messages, images and audiences, not just to display an ad. We choose the objective based on the real need: a form, website traffic, awareness or sales.',
    outcomes: [
      {title: 'Leads through forms', text: 'When appropriate, we use Meta’s instant forms and work on questions that clarify a person’s interest before contact.'},
      {title: 'Content tailored to the audience', text: 'We develop copy and creative directions for the promoted service. We test different messages, benefits and formats without treating every audience the same way.'},
      {title: 'Measurement and remarketing', text: 'We check the Meta Pixel and relevant events, in line with consent requirements. Remarketing audiences are used where there is a legal basis and sufficient volume.'},
    ],
    strategy: [
      {title: 'We define the objective', text: 'We decide whether a lead, traffic or sales campaign is more suitable and analyse the kind of person you want to attract.'},
      {title: 'We test the creative', text: 'We build copy and visual variations, focusing on a clear offer and the desired action. An ad must promise exactly what the page delivers.'},
      {title: 'We optimise for quality', text: 'Cost per form is only one indicator. We discuss the quality of the enquiries and adjust campaigns based on the real data available.'},
    ],
    audience: 'Courses, services, local brands and stores that can present their offer attractively through images, video or usage examples.',
    report: 'Budget spent, messages and ads tested, measured enquiries or sales, observations about audiences and recommendations for upcoming content.',
    related: ['creare-site', 'tracking-conversii', 'tiktok-ads'],
  },
  'tiktok-ads': {
    proposition: 'Video advertising adapted to the pace and behaviour of the TikTok audience.',
    intro: 'On TikTok, an ad has to fit naturally into the video viewing experience. We start from the company’s real offer, define short messages and propose formats that can be filmed or produced from existing footage. We manage the campaigns and check whether views turn into relevant actions.',
    outcomes: [
      {title: 'A concept that suits the platform', text: 'We propose short scripts, demonstrations, buying arguments or service presentations, without requiring the owner to appear on camera.'},
      {title: 'Campaigns and audiences', text: 'We select objectives, organise the ads and analyse frequency, audience response and any signs of creative fatigue.'},
      {title: 'Measurable actions', text: 'We connect the ads to a relevant landing page and, where appropriate, set up the TikTok Pixel for contact and sales events.'},
    ],
    strategy: [
      {title: 'Your offer in a simple message', text: 'We identify what would interest the user in the first few seconds and which question the ad needs to answer.'},
      {title: 'Variations and tests', text: 'We recommend several intros, shots or calls to action and avoid relying on a single video.'},
      {title: 'We refine delivery', text: 'We track costs, relevant views and available conversions, then test optimisations of the creative and the audiences.'},
    ],
    audience: 'Brands, courses, services and stores with products or benefits that can be shown visually in a short format.',
    report: 'Ads and concepts tested, performance by creative, costs, available conversions and content recommendations for the next period.',
    related: ['facebook-instagram-ads', 'tracking-conversii', 'creare-site'],
  },
  'creare-site': {
    proposition: 'A clear, fast website, ready for enquiries and advertising.',
    intro: 'The website is where an ad has to keep its promise. We build business websites and landing pages that explain the service in the customer’s terms: what you offer, who it is for, how you work and how you can be contacted. We focus on structure, the mobile version and the elements that matter for SEO and conversions.',
    outcomes: [
      {title: 'Useful architecture', text: 'We plan the pages, menus and navigation paths so that users quickly find the important information.'},
      {title: 'Responsive design', text: 'We build interfaces that stay readable on phone and desktop, with a correct heading hierarchy, suitable images and visible contact elements.'},
      {title: 'A foundation for advertising', text: 'We prepare the pages for campaigns and for analytics and conversion tools; we check the essential metadata and perceived speed.'},
    ],
    strategy: [
      {title: 'Structure based on goals', text: 'We define the pages needed, the priority content and the actions to track: calls, forms or orders.'},
      {title: 'Design and implementation', text: 'We build and adapt the components, check the navigation and ask for feedback on the content.'},
      {title: 'Launch and maintenance', text: 'We test forms, links, mobile display and indexability, and can then provide adjustments and ongoing support.'},
    ],
    audience: 'Companies launching their online presence, modernising their website or needing separate pages for their ad campaigns.',
    report: 'List of pages and features delivered, technical checks, SEO elements implemented and recommendations for expanding the content.',
    related: ['google-ads', 'tracking-conversii', 'seo-tehnic'],
  },
  'magazin-online': {
    proposition: 'A store where shoppers find the product and complete their order more easily.',
    intro: 'An online store needs more than images and a shopping cart. We organise the catalogue, product presentation, navigation and checkout steps so the experience is clear. We also prepare what is needed for advertising and order tracking.',
    outcomes: [
      {title: 'A well-organised catalogue', text: 'Consistent categories and product pages, essential information that is easy to find and useful filters where they suit the size of the catalogue.'},
      {title: 'A simpler checkout', text: 'We review the cart, checkout forms, payment and delivery methods to reduce confusion at the moment of purchase.'},
      {title: 'Data for campaigns', text: 'We prepare the e-commerce events and integrations needed for Google, Meta or TikTok, depending on the platform and the project requirements.'},
    ],
    strategy: [
      {title: 'We define the store structure', text: 'We start from the type of products, categories, attributes, variations and the delivery and payment methods.'},
      {title: 'We implement the purchase flow', text: 'We build the pages, check the mobile experience and test the ordering process from start to confirmation.'},
      {title: 'We prepare for growth', text: 'We discuss the catalogue, product feeds, remarketing and the changes needed as your offer grows.'},
    ],
    audience: 'New stores, businesses moving from offline to online and retailers who need to modernise an existing shopping experience.',
    report: 'Checkout checks, configurations implemented, purchase events tested and improvement steps for the catalogue and advertising.',
    related: ['tracking-conversii', 'google-ads', 'facebook-instagram-ads'],
  },
  'tracking-conversii': {
    proposition: 'Understand what happens after the click, not just how many people saw the ad.',
    intro: 'Well-configured data helps you tell visitors apart from valuable actions. We install or review Google Analytics 4 and Google Tag Manager and decide which events are worth tracking. For campaigns we can set up relevant conversions, tested in real conditions and respecting the website’s consent solution.',
    outcomes: [
      {title: 'Measurement plan', text: 'We define what a useful enquiry means for the business: a submitted form, a phone click, a purchase or another specific action.'},
      {title: 'Tested implementations', text: 'We check that events fire and are sent to the right tools, reducing the risk of double reporting.'},
      {title: 'Correct interpretation', text: 'We explain the limits of measurement and the difference between a click on the phone number and a call that actually took place.'},
    ],
    strategy: [
      {title: 'We audit the setup', text: 'We review the tags, events, accounts and the way consent is handled.'},
      {title: 'We configure conversions', text: 'We implement and test the events, their names and the connections with the advertising platforms.'},
      {title: 'We document the result', text: 'We prepare a clear list of active events and what they mean, so that reports can be used for optimisation.'},
    ],
    audience: 'Companies investing in ads, websites with forms and online stores that need consistent conversion measurement.',
    report: 'Events configured, checks performed, potential attribution limits and recommendations to improve data quality.',
    related: ['google-ads', 'facebook-instagram-ads', 'tiktok-ads'],
  },
  'seo-tehnic': {
    proposition: 'We help search engines crawl and understand your pages better.',
    intro: 'Technical SEO means a solid foundation for the content and services you present. We check indexing, URL structure, metadata, internal links and the mobile experience. We fix the issues we find and prioritise the changes that make sense for that particular site, without promising the top position on Google.',
    outcomes: [
      {title: 'Indexing and structure', text: 'We analyse Google Search Console, the XML sitemap, robots.txt, canonical tags and which pages should or should not be indexed.'},
      {title: 'On-page SEO', text: 'We check titles, descriptions, heading hierarchy, important alt texts and the internal links between pages.'},
      {title: 'Experience and performance', text: 'We look for issues affecting mobile, perceived speed or navigation, then propose fixes in order of impact.'},
    ],
    strategy: [
      {title: 'We assess the current state', text: 'We analyse the main pages, the available signals and any indexing errors.'},
      {title: 'We set priorities', text: 'We separate critical issues from useful optimisations and discuss what can realistically be implemented.'},
      {title: 'We re-check', text: 'After the changes, we verify functionality, crawler access and the data available in Search Console.'},
    ],
    audience: 'Business websites, companies with several service pages and online stores that want a cleaner technical base for organic search.',
    report: 'Technical findings, work carried out, pages affected and recommended next steps for content and further development.',
    related: ['creare-site', 'tracking-conversii', 'google-ads'],
  },
};

export const SERVICE_PLAYBOOK: Record<string, ServicePlaybook> = {
  'google-ads': {
    heading: 'What do we optimise in a Google Ads account after launch?',
    intro: 'The initial structure is only the starting point. Later decisions are based on real search terms, ad relevance and the enquiries tracked on the website.',
    decisions: [
      {title: 'Keywords and searches', explanation: 'We separate commercial-intent phrases from informational searches. We review search term reports and add exclusions for irrelevant traffic.'},
      {title: 'Ads and pages', explanation: 'We align ad messages with the promoted service, the area served and the landing page. We adjust headlines, copy and contact buttons.'},
      {title: 'Budget and conversions', explanation: 'We analyse costs, budget distribution and measured actions. We don’t treat a simple phone click as a signed contract.'},
    ],
    indicators: [
      {name: 'Search terms', meaning: 'What the people who saw or clicked the ad actually searched for.'},
      {name: 'Cost per measured conversion', meaning: 'Budget spent divided by tracked actions; it requires correctly configured events.'},
      {name: 'Enquiry quality', meaning: 'Feedback from the business about calls, forms and real customers.'},
    ],
    expectation: 'Performance Max, Search, Shopping or other formats are chosen based on goals and available data. We don’t automatically enable every campaign type and we don’t guarantee a fixed cost per customer.',
  },
  'facebook-instagram-ads': {
    heading: 'How do we build Facebook and Instagram ads worth testing?',
    intro: 'Meta Ads can create interest before someone actively searches for a service. What matters is the offer, the visuals and the way we filter or verify enquiries.',
    decisions: [
      {title: 'Objective and contact path', explanation: 'We choose between instant forms, website visits or sales campaigns based on the type of business and the data we can measure.'},
      {title: 'Creatives and messages', explanation: 'We prepare copy variations and image or video recommendations for Feed, Stories or Reels. We test one clear idea instead of changing everything at once.'},
      {title: 'Audiences and checks', explanation: 'We review audience relevance, ad frequency and feedback on enquiries. We only use remarketing when the data and permissions are in place.'},
    ],
    indicators: [
      {name: 'Cost per form', meaning: 'Budget compared with the forms submitted in Meta or on the website.'},
      {name: 'Qualified enquiries', meaning: 'Enquiries that match your offer, area and conditions, confirmed by your team.'},
      {name: 'Creative performance', meaning: 'The differences between the messages and ad formats tested.'},
    ],
    expectation: 'The Meta Pixel and the Conversions API may require additional implementation and configuration. Platform figures are not automatically sales or validated leads.',
  },
  'tiktok-ads': {
    heading: 'What matters in a well-prepared TikTok Ads campaign?',
    intro: 'Video ads need to explain quickly what you offer. Testing the creatives and the landing page is often more important than simply choosing an audience.',
    decisions: [
      {title: 'Choosing the video message', explanation: 'We define the opening shot, the product or service demo and the call to action. We recommend variations the audience can understand without context.'},
      {title: 'Campaign structure', explanation: 'We organise the tests by budget, objective and available creatives. We don’t recommend TikTok for every business if the offer doesn’t suit the platform.'},
      {title: 'The visit and the tracked event', explanation: 'We check that the page loads quickly on mobile and that the form, order or other conversion can be measured with the existing technical setup.'},
    ],
    indicators: [
      {name: 'Video response', meaning: 'Relevant views and useful interactions, interpreted in the context of the objective.'},
      {name: 'Visits and actions', meaning: 'Traffic to the landing page and correctly tracked events.'},
      {name: 'Differences between creatives', meaning: 'Which video concepts performed better during the same test period.'},
    ],
    expectation: 'The actual production of video content and usage rights are agreed in the collaboration offer. The number of views does not guarantee customers.',
  },
  'creare-site': {
    heading: 'How do we prepare a website that works for both visitors and advertising?',
    intro: 'A business website is not just colours and animations. Information must be organised so that customers find the service, understand the offer and can ask for details.',
    decisions: [
      {title: 'Structure and content', explanation: 'We define the important pages, the order of information and the internal links. We use headings that actually describe the service, not empty slogans.'},
      {title: 'Mobile experience', explanation: 'We test the menu, readability, call buttons and forms on different screen sizes. We avoid visual elements that slow down loading or make contact harder.'},
      {title: 'Getting ready for launch', explanation: 'Before publishing, we check the metadata, indexability, the HTTPS version and the agreed measurement elements.'},
    ],
    indicators: [
      {name: 'Working forms', meaning: 'Contact requests reach the configured destination and can be verified.'},
      {name: 'Accessible pages', meaning: 'Correct navigation on mobile and desktop, with no essential elements blocked.'},
      {name: 'Technical visibility', meaning: 'Sitemap, canonical tags, indexing and performance monitored after launch.'},
    ],
    expectation: 'Domain, hosting, copywriting, professional photos, special integrations and maintenance are clarified before the quote. Design alone does not guarantee Google rankings.',
  },
  'magazin-online': {
    heading: 'What do we check so an online store can receive and measure orders?',
    intro: 'A working store must connect the catalogue with navigation, cart, checkout and purchase events. We prioritise the shopper’s experience and the accuracy of the data.',
    decisions: [
      {title: 'Products and categories', explanation: 'We define the filters, categories and information that help shoppers: price, availability, delivery, photos and relevant options.'},
      {title: 'The order flow', explanation: 'We test add-to-cart, delivery and payment methods, error messages and order confirmation on mobile and desktop.'},
      {title: 'Data for campaigns', explanation: 'Where needed, we prepare product feeds and e-commerce events, then check that order values are sent without duplicates.'},
    ],
    indicators: [
      {name: 'Completed orders', meaning: 'Technical verification of confirmed orders and of checkout issues.'},
      {name: 'The purchase event', meaning: 'Tracked purchases and their value, only if the integration is configured and tested.'},
      {name: 'Product catalogue', meaning: 'The accuracy of the information sent to integrations and advertising platforms.'},
    ],
    expectation: 'The number of products, payment methods, ERP, couriers, apps and external subscriptions influence the quote. Integrations are defined before implementation.',
  },
  'tracking-conversii': {
    heading: 'How do we tell a recorded event from a real result?',
    intro: 'The measurement plan defines exactly what we call a conversion: a submitted form, a tap on the phone number or a confirmed order. Each action has a different meaning.',
    decisions: [
      {title: 'Tag audit', explanation: 'We inventory GA4, Google Tag Manager, existing events and any duplicates. We check what can be measured with the current technical setup.'},
      {title: 'Event plan', explanation: 'We define names and conditions for form_submit, contact_phone, begin_checkout, purchase and other relevant actions, without calling every click a sale.'},
      {title: 'Testing and consent', explanation: 'We validate events with diagnostic tools and check the consent implementation where required.'},
    ],
    indicators: [
      {name: 'Correct events', meaning: 'Actions that fire only when the defined conditions are met.'},
      {name: 'Duplicates and errors', meaning: 'Identifying and fixing multiple or missing triggers.'},
      {name: 'Import into platforms', meaning: 'Data available for optimising Google Ads or other campaigns after setup.'},
    ],
    expectation: 'Measurement is affected by consent, browsers, cookie blocking and each platform’s limitations. A phone click does not prove that the call was answered.',
  },
  'seo-tehnic': {
    heading: 'What do we check in a solution-focused technical SEO audit?',
    intro: 'We analyse whether search engines can discover and correctly interpret the important pages. We prioritise errors that affect crawling, indexing and the user experience.',
    decisions: [
      {title: 'Crawling and indexing', explanation: 'We check excluded pages, redirects, HTTP status codes, robots rules and sitemaps, using Search Console and the necessary inspections.'},
      {title: 'Signals and structure', explanation: 'We review unique titles, canonical tags, breadcrumbs, internal links and the structure of the service pages.'},
      {title: 'Implementation priorities', explanation: 'We separate critical issues from secondary recommendations, then re-test the fixes and monitor the results over time.'},
    ],
    indicators: [
      {name: 'Indexing and coverage', meaning: 'The eligible pages and the reasons why some are excluded from Google.'},
      {name: 'Organic impressions and clicks', meaning: 'Search Console trends, interpreted by page and by query.'},
      {name: 'Experience and errors', meaning: 'Technical issues found and fixes validated after the work.'},
    ],
    expectation: 'Technical SEO is one of the components of organic visibility. It does not guarantee a specific position on Google and does not automatically replace content strategy, content or domain authority.',
  },
};
