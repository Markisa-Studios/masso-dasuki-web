/**
 * Centralised brand, contact and navigation configuration.
 *
 * Secrets and environment-specific values are read from `import.meta.env`
 * (see `.env.example`). Never hardcode API keys or unverified contact channels.
 */

export interface SocialChannel {
  label: string;
  href: string;
  handle?: string;
}

export interface SiteConfig {
  name: string;
  legalName: string;
  url: string;
  tagline: string;
  positioning: string;
  promise: string;
  description: string;
  locale: string;
  contactEmail: string;
  formEndpoint?: string;
  linkedin?: SocialChannel;
  whatsapp?: SocialChannel;
  nav: ReadonlyArray<{ label: string; href: string }>;
  footerNav: ReadonlyArray<{ heading: string; links: ReadonlyArray<{ label: string; href: string }> }>;
}

const env = import.meta.env;

const rawUrl = (env.PUBLIC_SITE_URL as string | undefined)?.replace(/\/$/, '') || 'https://massodasuki.com';
const contactEmail = (env.PUBLIC_CONTACT_EMAIL as string | undefined)?.trim() || 'masso@markisa.app';
const linkedinUrl =
  (env.PUBLIC_LINKEDIN_URL as string | undefined)?.trim() || 'https://www.linkedin.com/in/massodasuki';
const whatsappNumber = (env.PUBLIC_WHATSAPP_NUMBER as string | undefined)?.replace(/[^\d]/g, '');

/** Only render social channels that have been explicitly verified via environment config. */
const linkedin: SocialChannel | undefined = linkedinUrl
  ? { label: 'LinkedIn', href: linkedinUrl }
  : undefined;

const whatsapp: SocialChannel | undefined = whatsappNumber
  ? {
      label: 'WhatsApp',
      href: `https://wa.me/${whatsappNumber}`,
      handle: `+${whatsappNumber}`,
    }
  : undefined;

export const site: SiteConfig = {
  name: 'MASSODASUKI',
  legalName: 'Massolihen Dasuki',
  url: rawUrl,
  tagline: 'Building intelligent digital solutions.',
  positioning: 'Independent Technology Consultant | Software Engineering | AI Automation | Business Systems',
  promise: 'Building intelligent digital solutions that help businesses operate, modernise and scale.',
  description:
    'MASSODASUKI is an independent technology consultancy led by Massolihen Dasuki — delivering backend engineering, AI automation, business systems, legacy modernisation, API integration and custom software for businesses in Malaysia and beyond.',
  locale: 'en_MY',
  contactEmail,
  formEndpoint: (env.PUBLIC_FORM_ENDPOINT as string | undefined)?.trim() || undefined,
  linkedin,
  whatsapp,
  nav: [
    { label: 'About', href: '/about/' },
    { label: 'Experience', href: '/experience/' },
    { label: 'Services', href: '/services/' },
    { label: 'Projects', href: '/projects/' },
    { label: 'Pricing', href: '/pricing/' },
    { label: 'Writing', href: '/writing/' },
  ],
  footerNav: [
    {
      heading: 'Capabilities',
      links: [
        { label: 'Backend Engineering', href: '/services/backend-engineering/' },
        { label: 'AI Automation', href: '/services/ai-automation/' },
        { label: 'Business Systems', href: '/services/business-systems/' },
        { label: 'Legacy Modernisation', href: '/services/legacy-modernisation/' },
        { label: 'API & Integration', href: '/services/api-development-integration/' },
        { label: 'Custom Software', href: '/services/custom-software-engineering/' },
      ],
    },
    {
      heading: 'Studio',
      links: [
        { label: 'About', href: '/about/' },
        { label: 'Experience', href: '/experience/' },
        { label: 'Projects', href: '/projects/' },
        { label: 'Case Studies', href: '/case-studies/' },
        { label: 'Pricing', href: '/pricing/' },
        { label: 'Writing', href: '/writing/' },
      ],
    },
  ],
};

export const absoluteUrl = (path: string): string => new URL(path, `${site.url}/`).href;
