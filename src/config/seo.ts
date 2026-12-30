import { absoluteUrl, site } from './site';
import type { Service } from './services';

export interface SeoInput {
  title: string;
  description: string;
  canonical?: string;
  image?: string;
  type?: 'website' | 'article' | 'profile';
  publishedTime?: string;
  noindex?: boolean;
}

export interface SeoOutput {
  title: string;
  description: string;
  canonical: string;
  ogTitle: string;
  ogDescription: string;
  ogImage: string;
  ogType: 'website' | 'article' | 'profile';
  twitterTitle: string;
  twitterDescription: string;
  twitterImage: string;
  noindex: boolean;
  publishedTime?: string;
}

export function buildSeo(input: SeoInput, currentUrl: string): SeoOutput {
  const canonical = input.canonical ?? currentUrl;
  const ogImage = absoluteUrl(input.image ?? '/og-image.png');
  return {
    title: input.title,
    description: input.description,
    canonical,
    ogTitle: input.title,
    ogDescription: input.description,
    ogImage,
    ogType: input.type ?? 'website',
    twitterTitle: input.title,
    twitterDescription: input.description,
    twitterImage: ogImage,
    noindex: input.noindex ?? false,
    publishedTime: input.publishedTime,
  };
}

/** Default organisation/person graph included on every page. */
export const personSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  '@id': absoluteUrl('/#person'),
  name: site.legalName,
  alternateName: site.name,
  url: site.url,
  description: site.promise,
  jobTitle: 'Independent Technology Consultant & Software Engineer',
  email: `mailto:${site.contactEmail}`,
  address: {
    '@type': 'PostalAddress',
    addressCountry: 'MY',
  },
  knowsAbout: [
    'Backend Engineering',
    'Software Engineering',
    'REST API Development',
    'API Integration',
    'AI Automation',
    'Business Systems Development',
    'Legacy System Modernisation',
    'Custom Software Development',
    'PostgreSQL',
    'Node.js',
    'Java',
    'Spring Boot',
  ],
  ...(site.linkedin ? { sameAs: [site.linkedin.href] } : {}),
};

export const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': absoluteUrl('/#website'),
  name: site.name,
  url: site.url,
  description: site.description,
  inLanguage: 'en',
  publisher: { '@id': absoluteUrl('/#person') },
};

/** Service schema with an explicit starting-from offer (no maximum price). */
export function serviceSchema(service: Service) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.name,
    description: service.description,
    url: absoluteUrl(`/services/${service.slug}/`),
    provider: { '@id': absoluteUrl('/#person') },
    areaServed: [
      { '@type': 'Country', name: 'Malaysia' },
      { '@type': 'Place', name: 'Worldwide' },
    ],
    serviceType: service.name,
    offers: {
      '@type': 'Offer',
      priceCurrency: 'MYR',
      priceSpecification: {
        '@type': 'PriceSpecification',
        priceCurrency: 'MYR',
        minPrice: service.startingAmountMYR,
      },
      description: `${service.startingPrice} — entry-point price only; final quotation is scoped individually with no upper limit.`,
      availability: 'https://schema.org/InStock',
      url: absoluteUrl(`/services/${service.slug}/`),
    },
  };
}

export function breadcrumbSchema(items: ReadonlyArray<{ name: string; path: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function articleSchema(input: {
  headline: string;
  description: string;
  path: string;
  datePublished: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: input.headline,
    description: input.description,
    url: absoluteUrl(input.path),
    datePublished: input.datePublished,
    author: { '@id': absoluteUrl('/#person') },
    publisher: { '@id': absoluteUrl('/#person') },
    inLanguage: 'en',
  };
}
