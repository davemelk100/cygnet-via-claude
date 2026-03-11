export interface SEOProps {
  title?: string;
  description?: string;
  canonical?: string;
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: string;
  noindex?: boolean;
  schema?: object | object[];
}

const SITE_NAME = 'Cygnet Institute';
const SITE_URL  = 'https://cygnetinstitute.org';
const DEFAULT_OG_IMAGE = `${SITE_URL}/og-default.jpg`;

export function buildSEO(props: SEOProps, path = '') {
  const title       = props.title ? `${props.title} | ${SITE_NAME}` : `${SITE_NAME} | Veteran Financial Advisor Training`;
  const description = props.description ?? 'Cygnet Institute provides veteran-focused financial advisor training, fiduciary education, and civilian career transition support through the LQFM approach.';
  const canonical   = props.canonical ?? `${SITE_URL}${path}`;
  const ogTitle     = props.ogTitle ?? title;
  const ogDesc      = props.ogDescription ?? description;
  const ogImage     = props.ogImage ?? DEFAULT_OG_IMAGE;

  return { title, description, canonical, ogTitle, ogDesc, ogImage, noindex: props.noindex ?? false };
}

export function organizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'EducationalOrganization',
    name: 'Cygnet Institute of Personal Financial Literacy',
    alternateName: 'Cygnet Institute',
    url: SITE_URL,
    logo: `${SITE_URL}/logo.svg`,
    description: 'A 501(c)(3) nonprofit providing financial literacy training, financial advisor training, and veteran career transition education.',
    nonprofitStatus: 'Nonprofit501c3',
    sameAs: [],
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'admissions',
      email: 'info@cygnetinstitute.org',
    },
  };
}

export function websiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE_NAME,
    url: SITE_URL,
    potentialAction: {
      '@type': 'SearchAction',
      target: `${SITE_URL}/resources?q={search_term_string}`,
      'query-input': 'required name=search_term_string',
    },
  };
}

export function faqSchema(faqs: { question: string; answer: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(faq => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

export function breadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: item.url,
    })),
  };
}
