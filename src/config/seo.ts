import { absoluteUrl, site } from './site';

export interface SeoInput {
  title: string;
  description: string;
  canonical?: string;
  image?: string;
  type?: 'website' | 'article' | 'profile';
  publishedTime?: string;
  noindex?: boolean;
}

const personProfiles = [site.linkedin?.href, site.medium?.href].filter(
  (href): href is string => Boolean(href),
);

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

/** Personal profile graph for Masso Dasuki. */
export const personSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  '@id': absoluteUrl('/#person'),
  name: site.legalName,
  alternateName: site.name,
  url: site.url,
  image: absoluteUrl('/masso-dasuki.jpg'),
  description: site.description,
  jobTitle: 'Software Engineer, Technology Practitioner & Entrepreneur',
  worksFor: { '@id': absoluteUrl('/#organization') },
  founder: { '@id': absoluteUrl('/#organization') },
  email: `mailto:${site.contactEmail}`,
  address: {
    '@type': 'PostalAddress',
    addressCountry: 'MY',
  },
  knowsAbout: [
    'Software Engineering',
    'Artificial Intelligence',
    'AI Automation',
    'Backend Engineering',
    'API Integration',
    'Business Systems',
    'Entrepreneurship',
    'Digital Transformation',
    'Product Development',
    'SaaS',
    'PostgreSQL',
    'Node.js',
    'Java',
    'Spring Boot',
  ],
  ...(personProfiles.length ? { sameAs: personProfiles } : {}),
};

/** Business brand founded by Masso Dasuki. */
export const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': absoluteUrl('/#organization'),
  name: site.studio.name,
  url: site.studio.url,
  description: site.studio.positioning,
  slogan: site.studio.tagline,
  founder: { '@id': absoluteUrl('/#person') },
  ...(site.linkedin ? { sameAs: [site.linkedin.href] } : {}),
};

export const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': absoluteUrl('/#website'),
  name: `${site.name} — Personal Website`,
  url: site.url,
  description: site.description,
  inLanguage: ['ms', 'en'],
  author: { '@id': absoluteUrl('/#person') },
  publisher: { '@id': absoluteUrl('/#person') },
};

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
  inLanguage?: string;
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
    inLanguage: input.inLanguage ?? 'ms',
  };
}
