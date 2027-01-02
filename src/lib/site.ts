import services from '../data/services.json';
import texts from '../data/pages.json';
import leadnest from '../data/leadnest.json';
import weftora from '../data/weftora.json';
import home from '../data/home.json';

export type Lang = 'es' | 'en';
export const BASE = 'https://www.grownest.pro';
export const PHONE = '+44 7429 917026';
export const EMAIL = 'hello@grownest.pro';
export const LINKEDIN = 'https://www.linkedin.com/in/ghulam-muhammad-ads/';
// The agency's own accounts: footer links and sameAs of the organization.
export const SOCIAL: [string, string][] = [
  ['Instagram', 'https://www.instagram.com/grownest.pro/'],
  ['Facebook', 'https://www.facebook.com/profile.php?id=61579765244808'],
  ['LinkedIn', 'https://www.linkedin.com/company/grownest-pro/'],
];
export const pages = { ...texts, leadnest, weftora };
export { services, home };

export const PATHS: Record<string, Record<Lang, string>> = {
  home: { es: '/', en: '/en/' },
  google: { es: '/agencia-google-ads/', en: '/en/google-ads-agency/' },
  meta: { es: '/agencia-meta-ads/', en: '/en/meta-ads-agency/' },
  shopify: { es: '/agencia-shopify/', en: '/en/shopify-agency/' },
  b2b: { es: '/shopify-b2b-mayoristas/', en: '/en/shopify-b2b-wholesale/' },
  apps: { es: '/desarrollo-a-medida/', en: '/en/custom-apps/' },
  tiktok: { es: '/integracion-tiktok-shop/', en: '/en/tiktok-shop-integration/' },
  audit: { es: '/auditoria-meta-ads/', en: '/en/meta-ads-audit/' },
  leadnest: { es: '/leadnest/', en: '/en/leadnest/' },
  weftora: { es: '/tema-shopify-weftora/', en: '/en/weftora-shopify-theme/' },
  about: { es: '/sobre-nosotros/', en: '/en/about/' },
  contact: { es: '/contacto/', en: '/en/contact/' },
  privacy: { es: '/politica-de-privacidad/', en: '/en/privacy-policy/' },
};
export const GUIDES: Record<Lang, string> = { es: '/guias/', en: '/en/guides/' };

export const UI = {
  es: {
    htmlLang: 'es-ES', locale: 'es_ES', altLocale: 'en_GB', skip: 'Saltar al contenido', home: 'Inicio', main: 'Principal', menu: 'Menú',
    language: 'Idioma', services: 'Servicios', guides: 'Guías', team: 'Equipo', contact: 'Contacto', how: 'Cómo trabajamos', faq: 'Preguntas frecuentes',
    privacy: 'Política de privacidad', wa: 'Escríbenos por WhatsApp', waText: 'Hola%20Grow%20Nest%2C%20me%20gustar%C3%ADa%20hablar%20de%20mi%20tienda.',
    auditCta: 'Pide tu auditoría gratis', crumb: 'Ruta de navegación', related: 'También te puede interesar', guidesFor: 'Guías para entenderlo mejor',
    blurb: 'Google Ads, Meta Ads, Shopify, apps a medida y TikTok Shop para tiendas online. En español y en inglés.', address: '18 Albert Road, Ilford IG1 1HN, Reino Unido',
    rights: `© ${new Date().getFullYear()} Grow Nest`, bandP: 'Te respondemos por WhatsApp o por email con los siguientes pasos.', phoneLabel: 'WhatsApp / teléfono', addressLabel: 'Dirección',
    photoAlt: 'Ghulam Muhammad, fundador de Grow Nest', ogAlt: 'Grow Nest, agencia de Meta Ads, Google Ads y Shopify para tiendas online',
    form: { aria: 'Formulario de contacto', name: 'Nombre', email: 'Email', wa: 'WhatsApp', opt: '(opcional)', web: 'Web de tu tienda', webPh: 'tutienda.com', need: '¿Qué necesitas?', msg: 'Mensaje', msgPh: 'Qué vendes, en qué países y qué quieres mejorar primero.', hp: 'No rellenar', send: 'Enviar mensaje', note: 'Usamos tus datos solo para responderte. Más información en la', noteLink: 'política de privacidad',
      options: ['Auditoría gratis', 'Google Ads', 'Meta Ads', 'Shopify D2C', 'Shopify B2B', 'Apps a medida', 'TikTok Shop'] },
  },
  en: {
    htmlLang: 'en', locale: 'en_GB', altLocale: 'es_ES', skip: 'Skip to content', home: 'Home', main: 'Main', menu: 'Menu',
    language: 'Language', services: 'Services', guides: 'Guides', team: 'Team', contact: 'Contact', how: 'How we work', faq: 'Frequently asked questions',
    privacy: 'Privacy policy', wa: 'Message us on WhatsApp', waText: 'Hi%20Grow%20Nest%2C%20I%27d%20like%20to%20talk%20about%20my%20store.',
    auditCta: 'Get your free audit', crumb: 'Breadcrumb', related: 'You may also like', guidesFor: 'Guides on this topic',
    blurb: 'Google Ads, Meta Ads, Shopify, custom apps and TikTok Shop for online stores. In Spanish and English.', address: '18 Albert Road, Ilford IG1 1HN, United Kingdom',
    rights: `© ${new Date().getFullYear()} Grow Nest`, bandP: 'We reply on WhatsApp or by email with the next steps.', phoneLabel: 'WhatsApp / phone', addressLabel: 'Address',
    photoAlt: 'Ghulam Muhammad, founder of Grow Nest', ogAlt: 'Grow Nest, Meta Ads, Google Ads and Shopify agency for online stores',
    form: { aria: 'Contact form', name: 'Name', email: 'Email', wa: 'WhatsApp', opt: '(optional)', web: "Your store's website", webPh: 'yourstore.com', need: 'What do you need?', msg: 'Message', msgPh: 'What you sell, in which countries, and what you want to fix first.', hp: 'Do not fill', send: 'Send message', note: 'We only use your details to reply to you. More in our', noteLink: 'privacy policy',
      options: ['Free audit', 'Google Ads', 'Meta Ads', 'Shopify D2C', 'Shopify B2B', 'Custom apps', 'TikTok Shop'] },
  },
} as const;

export const wa = (lang: Lang) => `https://wa.me/447429917026?text=${UI[lang].waText}`;

const AREA = ['ES', 'GB', 'DE', 'FR', 'NL', 'IT', 'PT', 'US', 'AE', 'SA', 'AU'];
const PERSON = { '@type': 'Person', '@id': `${BASE}/#ghulam`, name: 'Ghulam Muhammad', jobTitle: 'Founder', url: `${BASE}/sobre-nosotros/`, sameAs: [LINKEDIN], worksFor: { '@id': `${BASE}/#org` } };
const ORG = {
  '@type': 'Organization', '@id': `${BASE}/#org`, name: 'Grow Nest', alternateName: 'Grownest', url: `${BASE}/`, logo: `${BASE}/assets/img/grownest-logo.png`, sameAs: SOCIAL.map(([, h]) => h), email: EMAIL, telephone: '+447429917026',
  slogan: 'Donde el crecimiento digital despega', description: 'Agencia para tiendas online: Google Ads, Meta Ads, tiendas Shopify D2C y B2B, apps a medida e integración de TikTok Shop en un solo equipo.',
  founder: { '@id': `${BASE}/#ghulam` }, address: { '@type': 'PostalAddress', streetAddress: '18 Albert Road', addressLocality: 'Ilford', postalCode: 'IG1 1HN', addressCountry: 'GB' },
  areaServed: AREA, knowsLanguage: ['es', 'en'],
  contactPoint: { '@type': 'ContactPoint', contactType: 'sales', telephone: '+447429917026', email: EMAIL, availableLanguage: ['es', 'en'] },
};
const WEBSITE = { '@type': 'WebSite', '@id': `${BASE}/#website`, url: `${BASE}/`, name: 'Grow Nest', alternateName: ['Grownest', 'grownest.pro'], inLanguage: ['es-ES', 'en'], publisher: { '@id': `${BASE}/#org` } };

export interface Seo {
  lang: Lang; path: string; title: string; desc: string; type?: string; crumbs?: [string, string | null][];
  service?: string; app?: string; faq?: string[][]; article?: { date: Date; updated?: Date };
}
export function jsonLd(s: Seo) {
  const me = BASE + s.path;
  const page: Record<string, unknown> = { '@type': s.type ?? 'WebPage', '@id': `${me}#webpage`, url: me, name: s.title, description: s.desc, inLanguage: UI[s.lang].htmlLang, isPartOf: { '@id': `${BASE}/#website` }, about: { '@id': `${BASE}/#org` } };
  const graph: unknown[] = [ORG, PERSON, WEBSITE, page];
  if (s.crumbs) {
    page.breadcrumb = { '@id': `${me}#breadcrumb` };
    graph.push({ '@type': 'BreadcrumbList', '@id': `${me}#breadcrumb`, itemListElement: s.crumbs.map(([name, href], i) => ({ '@type': 'ListItem', position: i + 1, name, item: href ? BASE + href : me })) });
  }
  if (s.service) graph.push({ '@type': 'Service', '@id': `${me}#service`, name: s.service, serviceType: s.service, description: s.desc, url: me, provider: { '@id': `${BASE}/#org` }, areaServed: AREA, availableLanguage: ['es', 'en'] });
  if (s.app) graph.push({ '@type': 'SoftwareApplication', '@id': `${me}#app`, name: s.app, description: s.desc, url: me, applicationCategory: 'BusinessApplication', operatingSystem: 'Web', publisher: { '@id': `${BASE}/#org` } });
  if (s.faq) graph.push({ '@type': 'FAQPage', '@id': `${me}#faq`, mainEntity: s.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) });
  if (s.article) graph.push({ '@type': 'Article', '@id': `${me}#article`, headline: s.title, description: s.desc, inLanguage: UI[s.lang].htmlLang, datePublished: s.article.date.toISOString().slice(0, 10), dateModified: (s.article.updated ?? s.article.date).toISOString().slice(0, 10), author: { '@id': `${BASE}/#ghulam` }, publisher: { '@id': `${BASE}/#org` }, mainEntityOfPage: { '@id': `${me}#webpage` }, image: `${BASE}/assets/img/og-image.png` });
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c');
}
